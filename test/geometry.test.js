import { describe, expect, it } from 'vitest';
import { markerAltitude, sceneFrame } from '../src/apps/sun-in-sky/earthGeometry.js';
import { sunAt } from '../src/apps/sun-in-sky/solar.js';
import { PLANETS, EARTH } from '../src/apps/sun-in-sky/planets.js';

describe('3D view agrees with the graph', () => {
  for (const frame of ['sun-fixed', 'earth-fixed']) {
    it(`${frame}: marker altitude equals graph altitude`, () => {
      for (const planet of [EARTH, PLANETS[1], PLANETS[6]]) {
        for (const latitude of [-80, -30, 0, 45, 90]) {
          for (const fraction of [0.05, 0.22, 0.47, 0.73, 0.97]) {
            const world = { ...planet, latitude };
            const minute = fraction * planet.yearLength * planet.dayLength * 60;
            const sun = sunAt(minute, world);
            const scene = sceneFrame({ tilt: planet.tilt, ...sun }, frame);
            expect(markerAltitude(scene, latitude)).toBeCloseTo(sun.altitude, 4);
          }
        }
      }
    });
  }
  it('keeps the sun still when the sun is fixed', () => {
    for (const hourAngle of [-90, 0, 135]) {
      const { sun } = sceneFrame({ tilt: 23.44, longitude: 57, hourAngle }, 'sun-fixed');
      expect(sun[0]).toBeCloseTo(1, 9);
      expect(sun[1]).toBeCloseTo(0, 9);
      expect(sun[2]).toBeCloseTo(0, 9);
    }
  });
  it('turns the planet west to east', () => {
    const at = (hourAngle) => sceneFrame({ tilt: 0, longitude: 0, hourAngle }, 'sun-fixed').x;
    // Counter-clockwise seen from the north: +X heads toward -Z.
    expect(at(10)[2]).toBeLessThan(at(0)[2]);
  });
});
