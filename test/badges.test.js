import { describe, expect, it } from 'vitest';
import { BADGES } from '../src/shared/data/badges.js';
import { ALL_LESSON_IDS } from '../src/shared/data/lessonIds.js';
import { EMPTY_QUIZ, QUESTIONS, recordAnswer } from '../src/shared/data/quiz.js';
import { calculateTotalPoints, checkForNewBadges, longestDayStreak } from '../src/shared/utils/badgeLogic.js';
import { latitudeIds, latitudePresets } from '../src/apps/sun-in-sky/exploration.js';

const nothing = { lessonProgress: {}, quizState: EMPTY_QUIZ, exploration: {}, visits: [] };

describe('badges', () => {
  it('gives none for doing nothing', () => expect(checkForNewBadges(nothing)).toEqual([]));

  it('can all be earned', () => {
    const state = {
      lessonProgress: Object.fromEntries(ALL_LESSON_IDS.map((id) => [id, { completed: true, timeSpent: 120 }])),
      quizState: QUESTIONS.reduce((s, q) => recordAnswer(s, q, q.correctAnswer), EMPTY_QUIZ),
      exploration: {
        latitudes: latitudePresets(23.44).flatMap((p) => latitudeIds(p.value, 23.44)),
        phenomena: ['midnight-sun', 'polar-night'],
        seasons: ['mar', 'jun', 'sep', 'dec'],
        planets: ['Earth', 'Mars', 'Venus'],
      },
      visits: Array.from({ length: 7 }, (_, i) => `2026-03-0${i + 1}`),
    };
    const earned = checkForNewBadges(state);
    expect(earned.map((b) => b.id).sort()).toEqual(BADGES.map((b) => b.id).sort());
    expect(calculateTotalPoints(earned)).toBe(BADGES.reduce((sum, b) => sum + b.points, 0));
  });

  it('completes a grade only when all four lessons are done', () => {
    const progress = { 'elementary-lesson-1': { completed: true } };
    const ids = checkForNewBadges({ ...nothing, lessonProgress: progress }).map((b) => b.id);
    expect(ids).toEqual(['first-lesson']);
  });

  it('denies Perfectionist after a mistake', () => {
    let quiz = recordAnswer(EMPTY_QUIZ, QUESTIONS[0], 'nope');
    quiz = QUESTIONS.slice(0, 20).reduce((s, q) => recordAnswer(s, q, q.correctAnswer), quiz);
    const ids = checkForNewBadges({ ...nothing, quizState: quiz }).map((b) => b.id);
    expect(ids).toContain('streak-10');
    expect(ids).not.toContain('no-mistakes');
  });

  it('counts consecutive days across a month end', () => {
    expect(longestDayStreak(['2026-02-28', '2026-03-01', '2026-03-02', '2026-03-05'])).toBe(3);
  });
});

describe('quiz content', () => {
  it('has 30 explained questions with exactly one right answer', () => {
    expect(QUESTIONS).toHaveLength(30);
    for (const q of QUESTIONS) {
      expect(q.explanation, q.id).toBeTruthy();
      expect(q.options.filter((o) => o.correct).map((o) => o.id), q.id).toEqual([q.correctAnswer]);
    }
  });
});
