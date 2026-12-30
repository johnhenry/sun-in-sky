/**
 * Planet presets. dayLength is the solar day (noon to noon) in Earth hours, and
 * yearLength is the year counted in those local solar days. tilt is the
 * obliquity: above 90° the planet spins backwards and the sun rises in the west.
 */
export const PLANETS = [
  { name: 'Mercury', tilt: 0.034, dayLength: 4222.6, yearLength: 0.5, orbit: 'circular' },
  { name: 'Venus', tilt: 177.4, dayLength: 2802, yearLength: 1.92, orbit: 'circular' },
  { name: 'Earth', tilt: 23.44, dayLength: 24, yearLength: 365, orbit: 'earth' },
  { name: 'Mars', tilt: 25.19, dayLength: 24.66, yearLength: 668.6, orbit: 'circular' },
  { name: 'Jupiter', tilt: 3.13, dayLength: 9.93, yearLength: 10476, orbit: 'circular' },
  { name: 'Saturn', tilt: 26.73, dayLength: 10.7, yearLength: 24132, orbit: 'circular' },
  { name: 'Uranus', tilt: 97.77, dayLength: 17.24, yearLength: 42718, orbit: 'circular' },
  { name: 'Neptune', tilt: 28.32, dayLength: 16.11, yearLength: 89666, orbit: 'circular' },
];

export const EARTH = PLANETS[2];

export const PLANET_NOTES = {
  Mercury: 'One solar day on Mercury lasts two of its years. Its real orbit is so elliptical that the sun even backs up in the sky for a while; this model uses a circular orbit, so that is not shown.',
  Venus: 'Venus spins backwards, so the sun rises in the west. One day (noon to noon) lasts about 117 Earth days. Thick cloud means you would never actually see the sun from the ground.',
  Uranus: 'Uranus is tipped past 90°, so it spins backwards relative to its orbit and each pole gets about 42 years of sunlight, then 42 years of dark.',
};

export const matchPlanet = ({ tilt, dayLength, yearLength, orbit }) =>
  PLANETS.find(
    (p) => p.tilt === tilt && p.dayLength === dayLength && p.yearLength === yearLength && p.orbit === orbit,
  )?.name ?? null;
