import { useCallback, useState } from 'react';
import { EARTH } from './planets.js';
import { realMinuteOfYear, seasonFractions, timelineDays, timezoneLongitude } from './solar.js';

const { name: _name, ...EARTH_WORLD } = EARTH;

const minutesIn = (world) => timelineDays(world.yearLength) * world.dayLength * 60;

/**
 * The planet and the moment being shown. Changing the planet keeps the day
 * number and the time of day.
 */
export function useSimulation() {
  const [state, setState] = useState({ world: EARTH_WORLD, minute: (171 * 24 + 12) * 60 });

  const setMinute = useCallback((next) => {
    setState(({ world, minute }) => {
      const total = minutesIn(world);
      const value = next instanceof Function ? next(minute, world) : next;
      // Wrap at both ends of the timeline.
      return { world, minute: ((value % total) + total) % total };
    });
  }, []);

  const setWorld = useCallback((changes) => {
    setState(({ world, minute }) => {
      const next = { ...world, ...changes };
      const day = Math.floor(minute / (world.dayLength * 60));
      const fraction = minute / (world.dayLength * 60) - day;
      return { world: next, minute: (Math.min(day, timelineDays(next.yearLength) - 1) + fraction) * next.dayLength * 60 };
    });
  }, []);

  /** Jump to an equinox or solstice (0 to 3), keeping the time of day. */
  const setSeason = useCallback((index) => {
    setState(({ world, minute }) => ({ world, minute: seasonMinute(index, world, minute) }));
  }, []);

  const setTimeOfDay = useCallback((fraction) => {
    setState(({ world, minute }) => {
      const perDay = world.dayLength * 60;
      return { world, minute: (Math.floor(minute / perDay) + fraction) * perDay };
    });
  }, []);

  /** Show the real sun over Earth at this instant. */
  const setNow = useCallback((longitude) => {
    setState({ world: EARTH_WORLD, minute: realMinuteOfYear(new Date(), longitude ?? timezoneLongitude()) });
  }, []);

  return { ...state, setMinute, setWorld, setSeason, setTimeOfDay, setNow };
}

export function seasonMinute(index, world, minute) {
  const perDay = world.dayLength * 60;
  const moment = seasonFractions(world.orbit)[index] * world.yearLength;
  // With very short years a whole day would skip past the date.
  if (world.yearLength < 10) return moment * perDay;
  const timeOfDay = minute - Math.floor(minute / perDay) * perDay;
  return Math.floor(moment) * perDay + timeOfDay;
}
