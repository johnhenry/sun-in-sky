import { useEffect } from 'react';
import { timelineDays } from './solar.js';

const Y_MODES = ['dynamic', 'fixed', 'wide'];

/** The app's only keyboard shortcut listener. */
export function useKeyboard({ disabled, viewMode, setViewMode, setYAxisMode, setIsPlaying, setMinute, setLatitude }) {
  useEffect(() => {
    if (disabled) return undefined;
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      // Sliders, menus and fields have their own arrow-key behaviour.
      if (e.target.closest?.('input, textarea, select')) return;
      // Space on a button or disclosure already activates it.
      if (e.key === ' ' && (e.repeat || e.target.closest?.('button, summary, a'))) return;

      const step = (direction) =>
        setMinute((minute, world) => {
          const perDay = world.dayLength * 60;
          if (viewMode === 'day') return minute + direction * (perDay / (e.shiftKey ? 24 : 96));
          return minute + direction * perDay * (e.shiftKey ? Math.max(1, Math.round(timelineDays(world.yearLength) / 12)) : 1);
        });
      const nudge = (direction) =>
        setLatitude((lat) => Math.max(-90, Math.min(90, lat + direction * (e.shiftKey ? 10 : 1))));

      const actions = {
        ' ': () => setIsPlaying((p) => !p),
        ArrowLeft: () => step(-1),
        ArrowRight: () => step(1),
        ArrowUp: () => nudge(1),
        ArrowDown: () => nudge(-1),
        d: () => setViewMode((m) => (m === 'day' ? 'year' : 'day')),
        y: () => setYAxisMode((m) => Y_MODES[(Y_MODES.indexOf(m) + 1) % Y_MODES.length]),
      };
      const action = actions[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!action) return;
      e.preventDefault();
      action();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disabled, viewMode, setViewMode, setYAxisMode, setIsPlaying, setMinute, setLatitude]);
}
