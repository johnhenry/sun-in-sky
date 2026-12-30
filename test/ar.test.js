import { describe, expect, it } from 'vitest';
import { cameraQuaternion, headingToAlpha, locateSun, realSun } from '../src/apps/sun-in-sky/arMath.js';

describe('real sun position', () => {
  it('is due south at London noon on the June solstice', () => {
    const { altitude, azimuth } = realSun(new Date(Date.UTC(2025, 5, 21, 12, 2)), 51.5, 0);
    expect(altitude).toBeCloseTo(61.9, 0);
    expect(azimuth).toBeCloseTo(180, 0);
  });
  it('uses longitude', () => {
    const { altitude } = realSun(new Date(Date.UTC(2025, 5, 21, 12)), 35, 139.7);
    expect(altitude).toBeLessThan(0); // 21:00 in Tokyo
  });
});

describe('device orientation', () => {
  // Phone held upright in portrait, back camera facing the horizon.
  const upright = (alpha) => cameraQuaternion(alpha, 90, 0);

  it('looks north when alpha is 0 and south when 180', () => {
    expect(locateSun(upright(0), 0, 0).offset).toBeCloseTo(0, 4);
    expect(locateSun(upright(180), 180, 0).offset).toBeCloseTo(0, 4);
  });
  it('treats alpha as anticlockwise', () => {
    expect(locateSun(upright(90), 270, 0).offset).toBeCloseTo(0, 4); // facing west
    expect(headingToAlpha(90)).toBe(270); // compass east
    expect(locateSun(upright(headingToAlpha(90)), 90, 0).offset).toBeCloseTo(0, 4);
  });
  it('looks at the ground when lying flat', () => {
    expect(locateSun(cameraQuaternion(0, 0, 0), 0, -90).offset).toBeCloseTo(0, 4);
  });
  it('places the sun on screen and points toward it', () => {
    const above = locateSun(upright(0), 0, 20);
    expect(above.inView).toBe(true);
    expect(above.y).toBeGreaterThan(0);
    const right = locateSun(upright(0), 90, 0);
    expect(right.inView).toBe(false);
    expect(right.bearing).toBeCloseTo(90, 4);
    expect(locateSun(upright(0), 180, 0).inView).toBe(false); // behind
  });
  it('corrects for a rotated screen', () => {
    // Landscape, top of the device to the left: the sun overhead stays "up".
    const camera = cameraQuaternion(90, 0, -90, 90);
    expect(locateSun(camera, 0, 0, { aspect: 2 }).offset).toBeCloseTo(0, 4);
    expect(locateSun(camera, 0, 10, { aspect: 2 }).bearing).toBeCloseTo(0, 4);
  });
});
