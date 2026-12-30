/**
 * Geometry for the 3D view. Vectors are [x, y, z] in a frame whose XZ plane is
 * the planet's orbit. The body frame has +Y on the north pole and +X through the
 * observer's meridian; 90° east of the observer is -Z (as in three.js spheres).
 */
import { cosDeg, sinDeg, effectiveTilt, isRetrograde } from './solar.js';

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const combine = (a, s, b, t) => [a[0] * s + b[0] * t, a[1] * s + b[1] * t, a[2] * s + b[2] * t];
const normalize = (a) => {
  const length = Math.hypot(...a);
  return a.map((v) => v / length);
};
const rotateY = ([x, y, z], degrees) => [
  x * cosDeg(degrees) + z * sinDeg(degrees),
  y,
  -x * sinDeg(degrees) + z * cosDeg(degrees),
];

export const observerInBody = (latitude) => [cosDeg(latitude), sinDeg(latitude), 0];

/** Body axes and sun direction in the orbit frame. */
export function orbitFrame({ tilt, longitude, hourAngle }) {
  const epsilon = effectiveTilt(tilt);
  const sun = [cosDeg(longitude), 0, -sinDeg(longitude)];
  const y = [0, cosDeg(epsilon), -sinDeg(epsilon)];
  const noon = normalize(combine(sun, 1, y, -dot(sun, y)));
  const east = cross(y, noon);
  const spin = isRetrograde(tilt) ? -1 : 1;
  const x = combine(noon, cosDeg(hourAngle), east, spin * sinDeg(hourAngle));
  return { x, y, z: cross(x, y), sun };
}

/**
 * Body axes and sun direction for a reference frame.
 * 'sun-fixed': the sun stays on +X and the planet turns.
 * 'earth-fixed': the planet stays put and the sun moves.
 */
export function sceneFrame(state, referenceFrame) {
  const { x, y, z, sun } = orbitFrame(state);
  if (referenceFrame === 'earth-fixed') {
    return { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], sun: [dot(sun, x), dot(sun, y), dot(sun, z)] };
  }
  const turn = (v) => rotateY(v, -state.longitude);
  return { x: turn(x), y: turn(y), z: turn(z), sun: turn(sun) };
}

/** Sun altitude in degrees at the observer marker; matches the graph. */
export function markerAltitude(frame, latitude) {
  const [ox, oy] = observerInBody(latitude);
  const normal = combine(frame.x, ox, frame.y, oy);
  return (Math.asin(Math.max(-1, Math.min(1, dot(normal, frame.sun)))) * 180) / Math.PI;
}
