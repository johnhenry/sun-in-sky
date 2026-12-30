/** Maths for the AR Sun Finder: the real sun, and device orientation. */
import { Euler, Quaternion, Vector3 } from 'three';
import { altAz, earthEcliptic, rightAscension, wrap360, sinDeg, EARTH_TILT } from './solar.js';

/** True azimuth and altitude of the sun for a real instant and place. */
export function realSun(date, latitude, longitude) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545;
  const { longitude: lambda } = earthEcliptic(d);
  const declination = (Math.asin(sinDeg(EARTH_TILT) * sinDeg(lambda)) * 180) / Math.PI;
  const siderealTime = wrap360(280.46061837 + 360.98564736629 * d);
  const hourAngle = wrap360(siderealTime + longitude - rightAscension(lambda, EARTH_TILT));
  return altAz(latitude, declination, hourAngle);
}

const RAD = Math.PI / 180;

/**
 * Orientation of the back camera in a world where +X is east, +Y is up and -Z
 * is north, from DeviceOrientationEvent angles and the screen rotation.
 */
export function cameraQuaternion(alpha, beta, gamma, screenAngle = 0) {
  return new Quaternion()
    .setFromEuler(new Euler(beta * RAD, alpha * RAD, -gamma * RAD, 'YXZ'))
    // The camera looks out of the back of the device, not along its top edge.
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2))
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -screenAngle * RAD));
}

/** iOS reports a compass heading (clockwise); alpha runs anticlockwise. */
export const headingToAlpha = (heading) => wrap360(360 - heading);

/**
 * Where the sun falls on screen.
 * x and y run from -1 (left/bottom) to 1 (right/top) when in view. bearing is the
 * on-screen direction to turn toward, in degrees clockwise from up.
 */
export function locateSun(camera, azimuth, altitude, { verticalFov = 65, aspect = 0.5 } = {}) {
  const local = new Vector3(
    Math.cos(altitude * RAD) * Math.sin(azimuth * RAD),
    Math.sin(altitude * RAD),
    -Math.cos(altitude * RAD) * Math.cos(azimuth * RAD),
  ).applyQuaternion(camera.clone().invert());

  const offset = Math.acos(Math.max(-1, Math.min(1, -local.z))) / RAD;
  const tan = Math.tan((verticalFov / 2) * RAD);
  const x = local.x / (-local.z * tan * aspect);
  const y = local.y / (-local.z * tan);
  return {
    offset,
    inView: local.z < 0 && Math.abs(x) <= 1 && Math.abs(y) <= 1,
    x,
    y,
    bearing: wrap360(Math.atan2(local.x, local.y) / RAD),
  };
}
