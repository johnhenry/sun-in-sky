/**
 * Student lessons, written in Markdown. The first line is the title. A link to
 * app:key=value&... becomes a button that sets up the app.
 */
import { LESSON_IDS } from '../../data/lessonIds';

const files = import.meta.glob('../../../apps/sun-in-sky/data/lessons/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const DIFFICULTY = { elementary: 'Beginner', 'middle-school': 'Intermediate', 'high-school': 'Advanced' };

export const LESSONS = Object.entries(LESSON_IDS)
  .flatMap(([grade, ids]) => ids.map((id) => ({ id, grade })))
  .map(({ id, grade }, i) => {
    const source = files[`../../../apps/sun-in-sky/data/lessons/${id}.md`];
    const [heading, ...rest] = source.split('\n');
    return {
      id,
      number: i + 1,
      difficulty: DIFFICULTY[grade],
      title: heading.replace(/^#\s*/, ''),
      body: rest.join('\n').trim(),
    };
  });

const NUMBERS = ['latitude', 'tilt'];

export function parseAction(href) {
  const params = new URLSearchParams(href.slice('app:'.length));
  return Object.fromEntries(
    [...params].map(([key, value]) => [key, NUMBERS.includes(key) ? Number(value) : value]),
  );
}
