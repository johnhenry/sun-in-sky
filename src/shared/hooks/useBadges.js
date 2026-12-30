import { useCallback, useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getStorageKeys } from '../utils/localStorage';
import { checkForNewBadges } from '../utils/badgeLogic';
import { EMPTY_QUIZ } from '../data/quiz';

const KEYS = getStorageKeys('sun-in-sky');
const NONE = Object.freeze({});
const NO_BADGES = Object.freeze({ earned: [] });

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/**
 * Awards badges whenever progress changes, wherever the change came from.
 * @returns toast, the badge to announce (or null), and explore(kind, ids).
 */
export function useBadges() {
  const [lessonProgress] = useLocalStorage(KEYS.LESSON_PROGRESS, NONE);
  const [quizState] = useLocalStorage(KEYS.QUIZ_STATE, EMPTY_QUIZ);
  const [exploration, setExploration] = useLocalStorage(KEYS.EXPLORATION, NONE);
  const [preferences, setPreferences] = useLocalStorage(KEYS.PREFERENCES, NONE);
  const [badges, setBadges] = useLocalStorage(KEYS.BADGES, NO_BADGES);
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    setPreferences((prev) =>
      prev.visits?.includes(today()) ? prev : { ...prev, visits: [...(prev.visits ?? []), today()].slice(-60) },
    );
  }, [setPreferences]);

  useEffect(() => {
    const fresh = checkForNewBadges(
      { lessonProgress, quizState, exploration, visits: preferences.visits },
      badges.earned,
    );
    if (fresh.length === 0) return;
    const earnedAt = new Date().toISOString();
    setBadges((prev) => ({ ...prev, earned: [...prev.earned, ...fresh.map((b) => ({ id: b.id, earnedAt }))] }));
    setQueue((q) => [...q, ...fresh]);
  }, [lessonProgress, quizState, exploration, preferences, badges, setBadges]);

  useEffect(() => {
    if (queue.length === 0) return undefined;
    const timer = setTimeout(() => setQueue((q) => q.slice(1)), 3000);
    return () => clearTimeout(timer);
  }, [queue]);

  const explore = useCallback(
    (kind, ids) => {
      setExploration((prev) => {
        const seen = prev[kind] ?? [];
        const added = ids.filter((id) => !seen.includes(id));
        return added.length ? { ...prev, [kind]: [...seen, ...added] } : prev;
      });
    },
    [setExploration],
  );

  return { toast: queue[0] ?? null, explore };
}
