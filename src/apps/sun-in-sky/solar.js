/**
 * Solar geometry. Pure functions, no React.
 *
 * Declination comes from the sun's ecliptic longitude: sin δ = sin ε · sin λ.
 * For Earth, λ follows the Astronomical Almanac low-precision formula (includes
 * the elliptical orbit, good to about 0.01°). Other planets use a circular orbit.
 *
 * Not modelled: atmospheric refraction, the width of the solar disk, parallax,
 * and (for planets other than Earth) orbital eccentricity.
 */

export const EARTH_TILT = 23.44;

/** Calendar year used for Earth dates. It is not a leap year. */
export const REFERENCE_YEAR = 2025;
/** Days from J2000.0 to 00:00 on 1 January of REFERENCE_YEAR. */
const REFERENCE_DAYS = 9131.5;
/** Position of the March equinox in the year, as a fraction, for circular orbits. */
const EQUINOX_FRACTION = 78.4 / 365;

const RAD = Math.PI / 180;
export const sinDeg = (a) => Math.sin(a * RAD);
export const cosDeg = (a) => Math.cos(a * RAD);
const asinDeg = (x) => Math.asin(Math.max(-1, Math.min(1, x))) / RAD;
const acosDeg = (x) => Math.acos(Math.max(-1, Math.min(1, x))) / RAD;

export const wrap360 = (a) => ((a % 360) + 360) % 360;
export const wrap180 = (a) => wrap360(a + 180) - 180;

/** A tilt above 90° means the planet spins backwards relative to its orbit. */
export const isRetrograde = (tilt) => tilt > 90;
/** Tilt of the pole on the north side of the orbit, 0 to 90°. */
export const effectiveTilt = (tilt) => (tilt > 90 ? 180 - tilt : tilt);

/** Almanac formula; d is days since J2000.0 (noon, 1 Jan 2000). */
export function earthEcliptic(d) {
  const meanLongitude = wrap360(280.46 + 0.9856474 * d);
  const g = wrap360(357.528 + 0.9856003 * d);
  const longitude = wrap360(meanLongitude + 1.915 * sinDeg(g) + 0.02 * sinDeg(2 * g));
  return { longitude, meanLongitude };
}

export function rightAscension(longitude, obliquity) {
  return wrap360(Math.atan2(cosDeg(obliquity) * sinDeg(longitude), cosDeg(longitude)) / RAD);
}

/**
 * Where the sun is on the celestial sphere.
 * @param {number} fraction years since the start of the year (any real number)
 * @returns {{longitude:number, declination:number, eot:number}} degrees; eot is
 *   the equation of time (sundial minus mean clock) expressed as an angle.
 */
export function solarCoordinates(fraction, { tilt, orbit = 'earth' }) {
  const epsilon = effectiveTilt(tilt);
  let longitude;
  let meanLongitude;
  if (orbit === 'earth') {
    const inYear = fraction - Math.floor(fraction);
    ({ longitude, meanLongitude } = earthEcliptic(REFERENCE_DAYS + inYear * 365));
  } else {
    longitude = wrap360((fraction - EQUINOX_FRACTION) * 360);
    meanLongitude = longitude;
  }
  return {
    longitude,
    declination: asinDeg(sinDeg(epsilon) * sinDeg(longitude)),
    eot: wrap180(meanLongitude - rightAscension(longitude, epsilon)),
  };
}

/** Altitude and azimuth (from north, clockwise) for an hour angle in degrees. */
export function altAz(latitude, declination, hourAngle, retrograde = false) {
  const sinAlt =
    sinDeg(latitude) * sinDeg(declination) +
    cosDeg(latitude) * cosDeg(declination) * cosDeg(hourAngle);
  const east = -cosDeg(declination) * sinDeg(hourAngle);
  const north =
    sinDeg(declination) * cosDeg(latitude) -
    cosDeg(declination) * cosDeg(hourAngle) * sinDeg(latitude);
  const azimuth = wrap360(Math.atan2(east, north) / RAD);
  return {
    altitude: asinDeg(sinAlt),
    azimuth: retrograde ? wrap360(360 - azimuth) : azimuth,
  };
}

/** Exact sunrise, sunset and day length for a fixed declination. */
export function sunTimes(latitude, declination, dayLength = 24) {
  const numerator = -sinDeg(latitude) * sinDeg(declination);
  const denominator = cosDeg(latitude) * cosDeg(declination);
  const cosH = Math.abs(denominator) < 1e-12 ? (numerator < 0 ? -2 : 2) : numerator / denominator;
  if (cosH <= -1) return { type: 'midnight-sun', daylight: dayLength, sunrise: null, sunset: null };
  if (cosH >= 1) return { type: 'polar-night', daylight: 0, sunrise: null, sunset: null };
  const half = (acosDeg(cosH) / 360) * dayLength;
  return { type: 'normal', daylight: 2 * half, sunrise: dayLength / 2 - half, sunset: dayLength / 2 + half };
}

/** Days shown on the timeline: whole local days covering at least one orbit. */
export const timelineDays = (yearLength) => Math.max(1, Math.ceil(yearLength - 1e-9));

/**
 * The sun as seen by an observer at a moment.
 * @param {number} minute minutes of local time since the start of the year
 * @param {object} world { latitude, tilt, dayLength, yearLength, orbit, meanTime }
 */
export function sunAt(minute, world) {
  const { latitude, tilt, dayLength, yearLength, orbit, meanTime = false } = world;
  const hours = minute / 60;
  const coords = solarCoordinates(hours / (yearLength * dayLength), { tilt, orbit });
  const hourOfDay = hours - Math.floor(hours / dayLength) * dayLength;
  const clockShift = meanTime ? coords.eot : 0;
  const hourAngle = wrap180((hourOfDay / dayLength - 0.5) * 360 + clockShift);
  return {
    ...coords,
    hourOfDay,
    hourAngle,
    ...altAz(latitude, coords.declination, hourAngle, isRetrograde(tilt)),
  };
}

/**
 * Sunrise, sunset and daylight for one local day (0-based), allowing for the
 * declination changing during the day.
 */
export function dayInfo(dayIndex, world) {
  const { latitude, dayLength, meanTime = false } = world;
  const at = (hour) => sunAt((dayIndex * dayLength + hour) * 60, world);
  const noon = at(dayLength / 2);
  const shift = meanTime ? (noon.eot / 360) * dayLength : 0;
  const fixed = sunTimes(latitude, noon.declination, dayLength);
  if (fixed.type !== 'normal') return { ...fixed, noon };

  const refine = (key) => {
    let time = fixed[key] - shift;
    for (let i = 0; i < 3; i++) {
      const then = at(time);
      const next = sunTimes(latitude, then.declination, dayLength)[key];
      if (next === null) break;
      time = next - (meanTime ? (then.eot / 360) * dayLength : 0);
    }
    return time;
  };
  const sunrise = refine('sunrise');
  const sunset = refine('sunset');
  return { type: 'normal', sunrise, sunset, daylight: sunset - sunrise, noon };
}

/** Highest (noon) and lowest (midnight) altitude for a declination. */
export const altitudeRange = (latitude, declination) => ({
  max: 90 - Math.abs(latitude - declination),
  min: Math.abs(latitude + declination) - 90,
});

/** Daily altitude envelope along the whole timeline, for the year view. */
export function yearEnvelope(world, samples = 720) {
  const { latitude, tilt, orbit, yearLength } = world;
  const days = timelineDays(yearLength);
  return Array.from({ length: samples + 1 }, (_, i) => {
    const position = i / samples;
    const { declination } = solarCoordinates(
      (position * days) / yearLength - (i === samples ? 1e-9 : 0),
      { tilt, orbit },
    );
    return { position, ...altitudeRange(latitude, declination) };
  });
}

/**
 * Equinoxes and solstices as fractions of the year, in calendar order for Earth:
 * March equinox, June solstice, September equinox, December solstice.
 */
export function seasonFractions(orbit) {
  return [0, 90, 180, 270].map((target) => {
    let low = 0;
    let best = Infinity;
    for (let i = 0; i < 1460; i++) {
      const { longitude } = solarCoordinates(i / 1460, { tilt: EARTH_TILT, orbit });
      const error = Math.abs(wrap180(longitude - target));
      if (error < best) {
        best = error;
        low = i / 1460;
      }
    }
    return low;
  });
}

/** True when day numbers can be shown as calendar dates. */
export const usesCalendar = (yearLength) => yearLength === 365;

export function formatDay(day, yearLength) {
  if (!usesCalendar(yearLength)) return `Day ${day}`;
  return new Date(Date.UTC(REFERENCE_YEAR, 0, day)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatHour(hour) {
  const total = Math.round(hour * 60);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

const DIRECTIONS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
export const cardinal = (azimuth) => DIRECTIONS[Math.round(wrap360(azimuth) / 22.5) % 16];

export function skyPhase(altitude) {
  if (altitude >= 0) return 'Daylight';
  if (altitude >= -6) return 'Civil twilight';
  if (altitude >= -12) return 'Nautical twilight';
  if (altitude >= -18) return 'Astronomical twilight';
  return 'Night';
}

/**
 * Time of year and local sundial time for a real instant at a longitude
 * (degrees east), expressed in this app's Earth timeline.
 * @returns {number} minutes since the start of the year
 */
export function realMinuteOfYear(date, longitude) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545;
  const { longitude: lambda, meanLongitude } = earthEcliptic(d);
  const eot = wrap180(meanLongitude - rightAscension(lambda, EARTH_TILT));
  // 4 minutes of time per degree.
  const local = new Date(date.getTime() + (longitude + eot) * 4 * 60000);
  const start = Date.UTC(local.getUTCFullYear(), 0, 1);
  const minutes = (local.getTime() - start) / 60000;
  return Math.min(Math.floor(minutes), 365 * 1440 - 1);
}

/** Best guess at longitude from the time zone's standard (non-DST) offset. */
export function timezoneLongitude(date = new Date()) {
  const january = new Date(date.getFullYear(), 0, 1).getTimezoneOffset();
  const july = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
  return -Math.max(january, july) / 4;
}
