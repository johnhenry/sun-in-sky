import { describe, expect, it } from 'vitest';
import {
  altAz, cardinal, dayInfo, formatDay, formatHour, realMinuteOfYear, seasonFractions,
  solarCoordinates, sunAt, sunTimes, timelineDays, yearEnvelope,
} from '../src/apps/sun-in-sky/solar.js';
import { PLANETS, EARTH } from '../src/apps/sun-in-sky/planets.js';

const earth = (latitude) => ({ ...EARTH, latitude });
const noonOfDay = (day) => ((day - 1) * 24 + 12) * 60;

describe('altitude and azimuth', () => {
  it('matches the reference values at 45°N on the June solstice', () => {
    expect(altAz(45, 23.45, 0).altitude).toBeCloseTo(68.45, 2);
    expect(altAz(45, 23.45, -90).azimuth).toBeCloseTo(72.9, 1);
    expect(altAz(45, 23.45, 0).azimuth).toBeCloseTo(180, 6);
    expect(altAz(45, 23.45, 90).azimuth).toBeCloseTo(287.1, 1);
  });
  it('puts the noon sun in the north at 45°S', () => {
    expect(cardinal(altAz(-45, 23.45, 0).azimuth)).toBe('N');
  });
  it('mirrors the azimuth on a backwards-spinning planet', () => {
    expect(altAz(45, 0, -90, true).azimuth).toBeCloseTo(270, 6);
  });
});

describe('declination', () => {
  // Published values for 2025, degrees, at 12:00 UTC.
  it.each([
    [1, -22.97], [79, -0.05], [172, 23.44], [265, 0.3], [282, -6.4], [355, -23.44],
  ])('day %i is close to %f', (day, expected) => {
    expect(Math.abs(sunAt(noonOfDay(day), earth(0)).declination - expected)).toBeLessThan(0.35);
  });
  it('changes continuously within a day', () => {
    const start = sunAt(noonOfDay(80) - 720, earth(0)).declination;
    const end = sunAt(noonOfDay(80) + 719, earth(0)).declination;
    expect(end - start).toBeGreaterThan(0.3);
  });
  it('gives the equation of time', () => {
    // Early November: sundial about 16 minutes ahead. Mid February: about 14 behind.
    expect(sunAt(noonOfDay(307), earth(0)).eot * 4).toBeCloseTo(16.4, 0);
    expect(sunAt(noonOfDay(42), earth(0)).eot * 4).toBeCloseTo(-14.2, 0);
  });
  it('never exceeds the tilt, including past 90°', () => {
    for (let f = 0; f < 1; f += 0.01) {
      expect(Math.abs(solarCoordinates(f, { tilt: 177.4, orbit: 'circular' }).declination)).toBeLessThanOrEqual(2.601);
    }
  });
});

describe('day length', () => {
  it('is analytic, not sampled', () => {
    expect(sunTimes(45, -23.45).daylight).toBeCloseTo(8.57, 2);
    expect(sunTimes(0, 23.45).daylight).toBeCloseTo(12, 10);
    expect(sunTimes(0, 0).sunrise).toBeCloseTo(6, 10);
  });
  it('detects midnight sun, polar night and the poles', () => {
    expect(sunTimes(80, 23).type).toBe('midnight-sun');
    expect(sunTimes(-80, 23).type).toBe('polar-night');
    expect(sunTimes(90, 10).daylight).toBe(24);
    expect(sunTimes(90, -10).daylight).toBe(0);
  });
  it('agrees with the curve at sunrise and sunset', () => {
    for (const meanTime of [false, true]) {
      const world = { ...earth(55), meanTime };
      const info = dayInfo(79, world);
      expect(sunAt((79 * 24 + info.sunrise) * 60, world).altitude).toBeCloseTo(0, 2);
      expect(sunAt((79 * 24 + info.sunset) * 60, world).altitude).toBeCloseTo(0, 2);
    }
  });
});

describe('dates', () => {
  it('uses a non-leap calendar', () => {
    expect(formatDay(60, 365)).toBe('Mar 1');
    expect(formatDay(172, 365)).toBe('Jun 21');
    expect(formatDay(365, 365)).toBe('Dec 31');
    expect(formatDay(400, 668.6)).toBe('Day 400');
  });
  it('never prints :60', () => expect(formatHour(5.9999)).toBe('6:00'));
  it('finds the equinoxes and solstices', () => {
    const days = seasonFractions('earth').map((f) => formatDay(Math.floor(f * 365) + 1, 365));
    expect(days).toEqual(['Mar 20', 'Jun 21', 'Sep 22', 'Dec 21']);
  });
  it('places a real instant in local sundial time', () => {
    // 12:00 UTC on 3 Nov at 15°E is about 13:16 sundial time.
    const minute = realMinuteOfYear(new Date(Date.UTC(2025, 10, 3, 12)), 15);
    expect((minute % 1440) / 60).toBeCloseTo(13.27, 1);
  });
});

describe('planets', () => {
  it('counts the year in local solar days', () => {
    const earthDays = Object.fromEntries(PLANETS.map((p) => [p.name, (p.yearLength * p.dayLength) / 24]));
    const real = { Mercury: 88, Venus: 225, Earth: 365, Mars: 687, Jupiter: 4333, Saturn: 10759, Uranus: 30687, Neptune: 60190 };
    for (const [name, days] of Object.entries(real)) {
      expect(Math.abs(earthDays[name] - days) / days).toBeLessThan(0.01);
    }
  });
  it('handles years shorter than a day', () => {
    expect(timelineDays(0.5)).toBe(1);
    expect(timelineDays(1.92)).toBe(2);
  });
  it('covers long years without aliasing', () => {
    const neptune = PLANETS.find((p) => p.name === 'Neptune');
    const envelope = yearEnvelope({ ...neptune, latitude: 0 });
    const steps = envelope.slice(1).map((p, i) => Math.abs(p.max - envelope[i].max));
    expect(Math.max(...steps)).toBeLessThan(1);
  });
});
