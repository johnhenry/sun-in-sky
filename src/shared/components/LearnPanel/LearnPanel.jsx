import { useCallback, useEffect, useRef, useState } from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Panel, { isNarrow } from '../Panel/Panel';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { getStorageKeys } from '../../utils/localStorage';
import { LESSONS, parseAction } from './lessons';
import './LearnPanel.css';

const KEYS = getStorageKeys('sun-in-sky');
const EMPTY = Object.freeze({});

const keepAppLinks = (url) => (url.startsWith('app:') ? url : defaultUrlTransform(url));

export default function LearnPanel({ isOpen, onClose, onAppControl }) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useLocalStorage(KEYS.LESSON_PROGRESS, EMPTY);
  const lesson = LESSONS[index];
  const openedAt = useRef(null);

  /** Adds the time since the last call to the lesson being read. */
  const takeTime = useCallback(() => {
    const now = Date.now();
    const seconds = openedAt.current === null ? 0 : (now - openedAt.current) / 1000;
    openedAt.current = now;
    return seconds;
  }, []);

  // Mark as viewed when the lesson changes, and time how long it stays open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const save = (extra) =>
      setProgress((prev) => ({ ...prev, [lesson.id]: { ...prev[lesson.id], ...extra(prev[lesson.id]) } }));
    takeTime();
    save(() => ({ viewed: true, lastVisited: new Date().toISOString() }));
    return () => {
      const seconds = takeTime();
      openedAt.current = null;
      save((entry) => (entry?.completed ? {} : { timeSpent: (entry?.timeSpent ?? 0) + seconds }));
    };
  }, [lesson.id, isOpen, setProgress, takeTime]);

  const markComplete = () => {
    const seconds = takeTime();
    setProgress((prev) => ({
      ...prev,
      [lesson.id]: {
        ...prev[lesson.id],
        completed: true,
        completedAt: new Date().toISOString(),
        timeSpent: (prev[lesson.id]?.timeSpent ?? 0) + seconds,
      },
    }));
  };

  const run = (settings) => {
    onAppControl(settings);
    // The panel covers the app on a phone; get out of the way to show the result.
    if (isNarrow()) onClose();
  };

  const isDone = (id) => Boolean(progress[id]?.completed);

  return (
    <Panel side="left" isOpen={isOpen} onClose={onClose} title="Learn" icon="📚" accentColor="#8c7ae6">
      <div className="lesson-navigator">
        <label className="panel-section-title" htmlFor="lesson-picker">
          Lessons ({LESSONS.filter((l) => isDone(l.id)).length}/{LESSONS.length} completed)
        </label>
        <select id="lesson-picker" className="field" value={index} onChange={(e) => setIndex(Number(e.target.value))}>
          {LESSONS.map((l, i) => (
            <option key={l.id} value={i}>
              {isDone(l.id) ? '✓ ' : ''}{l.number}. {l.title} ({l.difficulty})
            </option>
          ))}
        </select>
      </div>

      <div className="lesson-content">
        <div className="lesson-header">
          <div>
            <h3>Lesson {lesson.number}: {lesson.title}</h3>
            <span className="lesson-difficulty-badge">{lesson.difficulty}</span>
          </div>
          {isDone(lesson.id) ? (
            <span className="completed-badge">✓ Completed</span>
          ) : (
            <button className="mark-complete-btn" onClick={markComplete}>Mark Complete</button>
          )}
        </div>

        <div className="lesson-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            urlTransform={keepAppLinks}
            components={{
              a: ({ href, children }) =>
                href?.startsWith('app:') ? (
                  <button type="button" className="app-action" onClick={() => run(parseAction(href))}>
                    <span aria-hidden="true">▸</span> <span>{children}</span>
                  </button>
                ) : (
                  <a href={href}>{children}</a>
                ),
            }}
          >
            {lesson.body}
          </ReactMarkdown>
        </div>

        <div className="lesson-navigation">
          <button className="nav-button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            ← Previous Lesson
          </button>
          <button className="nav-button" disabled={index === LESSONS.length - 1} onClick={() => setIndex(index + 1)}>
            Next Lesson →
          </button>
        </div>
      </div>
    </Panel>
  );
}
