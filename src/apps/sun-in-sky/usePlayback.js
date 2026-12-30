import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Advances time while playing. With reduced motion the animation stops when the
 * setting is switched on, and if started again moves in one step per second.
 */
export function usePlayback({ isPlaying, setIsPlaying, viewMode, days, setMinute }) {
  const [reduced, setReduced] = useState(() => window.matchMedia?.(QUERY).matches ?? false);

  useEffect(() => {
    const media = window.matchMedia?.(QUERY);
    if (!media) return undefined;
    const onChange = (e) => {
      setReduced(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [setIsPlaying]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setMinute((minute, world) => {
        const perDay = world.dayLength * 60;
        if (viewMode === 'day') return minute + perDay / (reduced ? 24 : 96);
        if (reduced) return minute + perDay * Math.max(1, Math.round(days / 12));
        // Two hours a tick on Earth, sweeping the sun up and down through the year.
        // Longer years run faster, so that any year takes about as long as Earth's.
        return minute + Math.max(120, (days * perDay) / (365 * 12));
      });
    }, reduced ? 1000 : 50);
    return () => clearInterval(timer);
  }, [isPlaying, viewMode, days, reduced, setMinute]);
}
