export const LESSON_IDS = Object.fromEntries(
  ['elementary', 'middle-school', 'high-school'].map((grade) => [
    grade,
    [1, 2, 3, 4].map((n) => `${grade}-lesson-${n}`),
  ]),
);
export const ALL_LESSON_IDS = Object.values(LESSON_IDS).flat();
