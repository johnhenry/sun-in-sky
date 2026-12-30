/** Decides which badges have been earned. */
import { BADGES } from '../data/badges';
import { ALL_LESSON_IDS, LESSON_IDS } from '../data/lessonIds';

const LATITUDE_IDS = ['south-pole', 'antarctic', 'capricorn', 'equator', 'cancer', 'mid', 'arctic', 'north-pole'];
export const SEASON_IDS = ['mar', 'jun', 'sep', 'dec'];

const completed = (progress, ids) => ids.filter((id) => progress[id]?.completed).length;
const hasAll = (seen = [], wanted) => wanted.every((item) => seen.includes(item));

/** Longest run of consecutive calendar days, given 'YYYY-MM-DD' strings. */
export function longestDayStreak(days = []) {
  const numbers = [...new Set(days)].map((d) => Date.parse(`${d}T00:00:00Z`) / 86400000).sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  numbers.forEach((n, i) => {
    run = i > 0 && n - numbers[i - 1] === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

const CHECKS = {
  lessons_completed: (r, s) => completed(s.lessonProgress, ALL_LESSON_IDS) >= r.count,
  grade_complete: (r, s) => completed(s.lessonProgress, LESSON_IDS[r.grade]) === LESSON_IDS[r.grade].length,
  all_lessons: (r, s) => completed(s.lessonProgress, ALL_LESSON_IDS) === ALL_LESSON_IDS.length,
  lesson_time: (r, s) =>
    Object.values(s.lessonProgress).some(
      (l) => l.completed && l.timeSpent >= r.minSeconds && l.timeSpent <= r.maxSeconds,
    ),
  correct_answers: (r, s) => s.quizState.correctAnswers >= r.count,
  streak: (r, s) => s.quizState.streaks.longest >= r.count,
  no_mistakes: (r, s) => s.quizState.incorrectAnswers === 0 && s.quizState.correctAnswers >= r.count,
  high_accuracy: (r, { quizState: q }) =>
    q.correctAnswers >= r.minCorrect && q.correctAnswers / (q.correctAnswers + q.incorrectAnswers) >= r.accuracy,
  explore_poles: (r, s) => hasAll(s.exploration.latitudes, ['north-pole', 'south-pole']),
  explore_latitude: (r, s) => hasAll(s.exploration.latitudes, ['equator']),
  midnight_sun: (r, s) => hasAll(s.exploration.phenomena, ['midnight-sun']),
  polar_night: (r, s) => hasAll(s.exploration.phenomena, ['polar-night']),
  four_seasons: (r, s) => hasAll(s.exploration.seasons, SEASON_IDS),
  all_latitudes: (r, s) => hasAll(s.exploration.latitudes, LATITUDE_IDS),
  planets: (r, s) => (s.exploration.planets?.length ?? 0) >= r.count,
  expert_combo: (r, s) => CHECKS.all_lessons(r, s) && s.quizState.correctAnswers >= r.correctAnswers,
  daily_streak: (r, s) => longestDayStreak(s.visits) >= r.days,
};

/**
 * @param {{lessonProgress:object, quizState:object, exploration:object, visits:string[]}} state
 * @param {Array<{id:string}>} earned badges already held
 */
export function checkForNewBadges(state, earned = []) {
  const held = new Set(earned.map((b) => b.id));
  return BADGES.filter((b) => !held.has(b.id) && CHECKS[b.requirement.type](b.requirement, state));
}

export function calculateTotalPoints(earned) {
  const held = new Set(earned.map((b) => b.id));
  return BADGES.reduce((total, b) => total + (held.has(b.id) ? b.points : 0), 0);
}
