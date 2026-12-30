import { effectiveTilt } from './solar.js';

/** Latitude bookmarks; the tropics and polar circles follow the tilt. */
export function latitudePresets(tilt) {
  const tropic = Math.round(effectiveTilt(tilt) * 10) / 10;
  const circle = Math.round((90 - tropic) * 10) / 10;
  return [
    { id: 'north-pole', value: 90, label: '90° North Pole' },
    { id: 'arctic', value: circle, label: `${circle}° Arctic Circle` },
    { id: 'mid', value: 45, label: '45° Mid-Latitudes' },
    { id: 'cancer', value: tropic, label: `${tropic}° Tropic of Cancer` },
    { id: 'equator', value: 0, label: '0° Equator' },
    { id: 'capricorn', value: -tropic, label: `${-tropic}° Tropic of Capricorn` },
    { id: 'antarctic', value: -circle, label: `${-circle}° Antarctic Circle` },
    { id: 'south-pole', value: -90, label: '-90° South Pole' },
  ];
}

/** Ids of the bookmarks within half a degree of a latitude. */
export const latitudeIds = (latitude, tilt) =>
  latitudePresets(tilt)
    .filter((p) => Math.abs(latitude - p.value) <= 0.5)
    .map((p) => p.id);
