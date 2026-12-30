import elementary from '../../apps/sun-in-sky/data/lessons/elementary-quiz.json';
import middleSchool from '../../apps/sun-in-sky/data/lessons/middle-school-quiz.json';
import highSchool from '../../apps/sun-in-sky/data/lessons/high-school-quiz.json';

export const QUESTIONS = [...elementary.questions, ...middleSchool.questions, ...highSchool.questions];

export const EMPTY_QUIZ = Object.freeze({
  totalQuestions: 0,
  correctAnswers: 0,
  incorrectAnswers: 0,
  answeredQuestions: {},
  streaks: { current: 0, longest: 0 },
});

/** The quiz state after one attempt. Only correct answers retire a question. */
export function recordAnswer(state, question, optionId) {
  const correct = optionId === question.correctAnswer;
  const current = correct ? state.streaks.current + 1 : 0;
  return {
    ...state,
    totalQuestions: state.totalQuestions + 1,
    correctAnswers: state.correctAnswers + (correct ? 1 : 0),
    incorrectAnswers: state.incorrectAnswers + (correct ? 0 : 1),
    answeredQuestions: correct
      ? { ...state.answeredQuestions, [question.id]: { selectedAnswer: optionId, correct, timestamp: new Date().toISOString() } }
      : state.answeredQuestions,
    streaks: { current, longest: Math.max(state.streaks.longest, current) },
  };
}
