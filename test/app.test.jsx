// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import SunInSkyApp from '../src/apps/sun-in-sky/SunInSkyApp.jsx';
import { LESSONS, parseAction } from '../src/shared/components/LearnPanel/lessons.js';
import { initializeStorage } from '../src/shared/utils/localStorage.js';
import { PLANETS } from '../src/apps/sun-in-sky/planets.js';

// The app loads its panels on demand. Transform them up front so that a slow
// machine does not run into the one second findBy timeout.
beforeAll(async () => {
  await Promise.all([
    import('../src/shared/components/LearnPanel/LearnPanel.jsx'),
    import('../src/shared/components/ChallengePanel/ChallengePanel.jsx'),
  ]);
}, 60000);

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const press = (key, extra) => act(() => void fireEvent.keyDown(document.body, { key, ...extra }));
const timeLabel = () => document.querySelector('.time-label').textContent;

describe('keyboard', () => {
  it('toggles playing once with Space', () => {
    render(<SunInSkyApp />);
    press(' ');
    expect(screen.getByLabelText('Pause animation')).toBeTruthy();
    press(' ');
    expect(screen.getByLabelText('Play animation')).toBeTruthy();
  });

  it('steps once per arrow press', () => {
    render(<SunInSkyApp />);
    expect(timeLabel()).toBe('Jun 21, 12:00');
    press('ArrowRight');
    expect(timeLabel()).toBe('Jun 21, 12:15');
    press('ArrowRight', { shiftKey: true });
    expect(timeLabel()).toBe('Jun 21, 13:15');
    press('ArrowUp');
    expect(screen.getByLabelText('Latitude slider').value).toBe('46');
  });
});

describe('panels', () => {
  it('writes lesson progress once, not in a loop', async () => {
    render(<SunInSkyApp />);
    fireEvent.click(screen.getByRole('button', { name: 'Learn' }));
    await screen.findByLabelText('Close Learn');
    const writes = vi.spyOn(Storage.prototype, 'setItem');
    await act(() => new Promise((resolve) => setTimeout(resolve, 200)));
    expect(writes.mock.calls.length).toBeLessThan(3);
  });

  it('awards a badge for completing a lesson and lets the lesson drive the app', async () => {
    render(<SunInSkyApp />);
    fireEvent.click(screen.getByRole('button', { name: 'Learn' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Mark Complete' }));
    expect(await screen.findByText('Getting Started')).toBeTruthy();
    const panel = screen.getByRole('complementary', { name: 'Learn' });
    fireEvent.click(within(panel).getByRole('button', { name: /Look at midnight/ }));
    expect(timeLabel()).toBe('Jun 21, 0:00');
  });

  it('keeps a closed panel inert and returns focus', async () => {
    render(<SunInSkyApp />);
    const opener = screen.getByRole('button', { name: 'Challenge' });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.click(await screen.findByLabelText('Close Challenge'));
    expect(document.querySelector('aside').hasAttribute('inert')).toBe(true);
    expect(document.activeElement).toBe(opener);
  });

  it('does not reveal the answer after a wrong attempt', async () => {
    render(<SunInSkyApp />);
    fireEvent.click(screen.getByRole('button', { name: 'Challenge' }));
    await screen.findByText('Why do we have seasons?');
    fireEvent.click(screen.getByRole('button', { name: /Clouds block/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Submit Answer' }));
    expect(screen.getByText(/Not quite/)).toBeTruthy();
    expect(document.querySelector('.answer-option.correct')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
    fireEvent.click(screen.getByRole('button', { name: /Earth's tilt changes/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Submit Answer' }));
    expect(screen.getByText(/Tilt changes how high/)).toBeTruthy();
  });
});

describe('lessons', () => {
  it('only uses settings the app understands', () => {
    expect(LESSONS).toHaveLength(12);
    const allowed = {
      planet: PLANETS.map((p) => p.name), date: ['mar', 'jun', 'sep', 'dec'], view: ['day', 'year'],
      time: ['midnight', 'morning', 'noon', 'evening'], frame: ['sun-fixed', 'earth-fixed'], clock: ['mean'], play: ['1'],
    };
    for (const lesson of LESSONS) {
      for (const [, href] of lesson.body.matchAll(/\((app:[^)]*)\)/g)) {
        for (const [key, value] of Object.entries(parseAction(href))) {
          if (key === 'latitude') expect(Math.abs(value)).toBeLessThanOrEqual(90);
          else if (key === 'tilt') expect(value).toBeGreaterThanOrEqual(0);
          else expect(allowed[key], `${lesson.id} ${href}`).toContain(value);
        }
      }
    }
  });
});

describe('storage', () => {
  it('moves badges from the old shared key', () => {
    localStorage.setItem('shared:badges', JSON.stringify({ earned: [{ id: 'first-lesson' }] }));
    initializeStorage();
    expect(JSON.parse(localStorage.getItem('sun-in-sky:badges')).earned).toHaveLength(1);
    expect(localStorage.getItem('shared:badges')).toBeNull();
  });
});
