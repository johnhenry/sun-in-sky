import { useState } from 'react';
import Panel from '../Panel/Panel';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { getStorageKeys } from '../../utils/localStorage';
import { BADGES, getBadgeTier } from '../../data/badges';
import { QUESTIONS, EMPTY_QUIZ, recordAnswer } from '../../data/quiz';
import { calculateTotalPoints } from '../../utils/badgeLogic';
import './ChallengePanel.css';

const KEYS = getStorageKeys('sun-in-sky');
const NO_BADGES = Object.freeze({ earned: [] });
const EMPTY = Object.freeze({});

/** Random option order, so the answer's position gives nothing away. */
function shuffle(options) {
  // Yes/No and True/False read better in their usual order.
  if (options.length < 3) return options;
  const result = [...options];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function ChallengePanel({ isOpen, onClose }) {
  const [quizState, setQuizState] = useLocalStorage(KEYS.QUIZ_STATE, EMPTY_QUIZ);
  const [badges, setBadges] = useLocalStorage(KEYS.BADGES, NO_BADGES);
  const [, setLessonProgress] = useLocalStorage(KEYS.LESSON_PROGRESS, EMPTY);
  const [, setExploration] = useLocalStorage(KEYS.EXPLORATION, EMPTY);

  const [options] = useState(() => Object.fromEntries(QUESTIONS.map((q) => [q.id, shuffle(q.options)])));
  const [heldId, setHeldId] = useState(null); // keeps an answered question on screen
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null); // 'correct' | 'incorrect' | null
  const [showBadges, setShowBadges] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const unanswered = QUESTIONS.filter((q) => !quizState.answeredQuestions[q.id]);
  const question = QUESTIONS.find((q) => q.id === heldId) ?? unanswered[0];
  const number = Math.min(QUESTIONS.length - unanswered.length + (result === 'correct' ? 0 : 1), QUESTIONS.length);

  const submit = () => {
    if (!selected || !question) return;
    setHeldId(question.id);
    setResult(selected === question.correctAnswer ? 'correct' : 'incorrect');
    setQuizState((prev) => recordAnswer(prev, question, selected));
  };

  const clearAnswer = () => {
    setSelected(null);
    setResult(null);
  };

  const next = () => {
    clearAnswer();
    setHeldId(null);
  };

  const reset = () => {
    setQuizState(EMPTY_QUIZ);
    setBadges(NO_BADGES);
    setLessonProgress({});
    setExploration({});
    setConfirmReset(false);
    next();
  };

  const earned = new Set(badges.earned.map((b) => b.id));
  const points = calculateTotalPoints(badges.earned);
  const tier = getBadgeTier(points);
  const attempts = quizState.correctAnswers + quizState.incorrectAnswers;
  const accuracy = attempts ? Math.round((quizState.correctAnswers / attempts) * 100) : 0;

  return (
    <Panel side="right" isOpen={isOpen} onClose={onClose} title="Challenge" icon="🏆" accentColor="#e67e22">
      <div className="quiz-stats">
        {[
          [quizState.correctAnswers, 'Correct'],
          [`${accuracy}%`, 'Accuracy'],
          [quizState.streaks.longest, 'Best Streak'],
          [points, 'Points'],
        ].map(([value, label]) => (
          <div className="stat-card" key={label}>
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="tier-badge" style={{ borderColor: tier.color }}>
        <span className="tier-icon" aria-hidden="true">{tier.icon}</span>
        <span className="tier-name">{tier.name}</span>
      </div>

      <div className="panel-divider" />

      <div className="view-toggle">
        <button className={`toggle-btn ${!showBadges ? 'active' : ''}`} aria-pressed={!showBadges} onClick={() => setShowBadges(false)}>
          Quiz Questions
        </button>
        <button className={`toggle-btn ${showBadges ? 'active' : ''}`} aria-pressed={showBadges} onClick={() => setShowBadges(true)}>
          Badges ({earned.size}/{BADGES.length})
        </button>
      </div>

      {!showBadges && (question ? (
        <div className="quiz-container">
          <div className="question-header">
            <span className="question-number">Question {number} of {QUESTIONS.length}</span>
            {quizState.streaks.current > 0 && (
              <span className="current-streak">🔥 {quizState.streaks.current} streak</span>
            )}
          </div>

          <div className="question-text">{question.question}</div>

          <div className="answer-options">
            {options[question.id].map((option, i) => {
              const isSelected = selected === option.id;
              const mark = isSelected && result;
              return (
                <button
                  key={option.id}
                  className={`answer-option ${isSelected ? 'selected' : ''} ${mark || ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelected(option.id)}
                  disabled={result !== null}
                >
                  <span className="option-letter">{'ABCD'[i]}</span>
                  <span className="option-text">{option.text}</span>
                  {mark && <span className="option-icon">{mark === 'correct' ? '✓' : '✗'}</span>}
                </button>
              );
            })}
          </div>

          <div role="status">
            {result === 'correct' && (
              <>
                <div className="feedback correct">
                  <span className="feedback-icon" aria-hidden="true">🎉</span>
                  <span>Correct!</span>
                </div>
                <p className="explanation">{question.explanation}</p>
              </>
            )}
            {result === 'incorrect' && (
              <div className="feedback incorrect">
                <span className="feedback-icon" aria-hidden="true">💭</span>
                <span>Not quite. Try again!</span>
              </div>
            )}
          </div>

          {result === null && (
            <button className="submit-btn" onClick={submit} disabled={!selected}>Submit Answer</button>
          )}
          {result === 'incorrect' && <button className="next-btn" onClick={clearAnswer}>Try Again</button>}
          {result === 'correct' && (
            <button className="next-btn" onClick={next}>{unanswered.length ? 'Next Question' : 'Finish'}</button>
          )}
        </div>
      ) : (
        <div className="panel-empty">
          <div className="panel-empty-icon" aria-hidden="true">🎊</div>
          <p>You&apos;ve answered all {QUESTIONS.length} questions!</p>
          <p>Reset your progress to play again.</p>
        </div>
      ))}

      {showBadges && (
        <div className="badges-container">
          <div className="badges-grid">
            {BADGES.map((badge) => (
              <div key={badge.id} className={`badge-card ${earned.has(badge.id) ? 'earned' : 'locked'}`}>
                <div className="badge-icon" aria-hidden="true">{badge.icon}</div>
                <div className="badge-name">{badge.name}</div>
                <div className="badge-description">{badge.description}</div>
                <div className="badge-points">{earned.has(badge.id) ? `Earned, +${badge.points} points` : `${badge.points} points`}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="panel-divider" />

      {confirmReset ? (
        <div className="reset-confirm" role="alertdialog" aria-label="Confirm reset">
          <p>Erase quiz answers, badges, lesson progress and exploration history? This cannot be undone.</p>
          <button className="toggle-btn" onClick={() => setConfirmReset(false)}>Cancel</button>
          <button className="reset-btn" onClick={reset}>Erase everything</button>
        </div>
      ) : (
        <button className="reset-btn" onClick={() => setConfirmReset(true)}>Reset All Progress</button>
      )}
    </Panel>
  );
}
