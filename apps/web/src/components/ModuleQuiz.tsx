'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { CourseModule, ModuleQuiz as ModuleQuizContent, QuizQuestion } from '@nms/content';
import { moduleAttemptRow, moduleQuizPassed, moduleQuizXp, scoreQuestions } from '@nms/core';
import { attemptsForModuleQuiz, browserSink } from '@/lib/section-quiz-store';
import { SwipeCue } from './SectionLesson';
import styles from './SectionLesson.module.css';

/**
 * The module quiz, as a feed.
 *
 * Same gesture as a lesson — one question per card, snapped, the next card
 * appearing once this one is answered — but a different instrument. A section
 * quiz is practice and teaches as it goes. This is the assessment: a pass
 * mark, unlimited retakes, and **answers withheld until the end**. Revealing
 * each one as it was given would let a second attempt score 100% on memory,
 * and the pass would stop meaning anything.
 *
 * What the learner loses by not seeing answers as they go, they get back at
 * the end: every question they missed, with their answer, the right one, and
 * why.
 */
export function ModuleQuiz({ module, quiz }: { module: CourseModule; quiz: ModuleQuizContent }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [xp, setXp] = useState(0);
  const prior = useRef<{ attempts: number; passedBefore: boolean }>({ attempts: 0, passedBefore: false });
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rows = attemptsForModuleQuiz(quiz.id);
    prior.current = { attempts: rows.length, passedBefore: rows.some((r) => r.passed) };
  }, [quiz.id]);

  const score = useMemo(
    () =>
      scoreQuestions(
        quiz.questions,
        Object.entries(answers).map(([questionId, optionId]) => ({ questionId, optionId })),
      ),
    [quiz.questions, answers],
  );
  const passed = moduleQuizPassed(quiz, score.scorePct);
  const answeredAll = quiz.questions.every((q) => answers[q.id]);

  // Submits itself on the last answer, as the section quizzes do.
  useEffect(() => {
    if (!answeredAll || submitted) return;
    const at = new Date();
    const attemptNumber = prior.current.attempts + 1;
    browserSink.recordAttempt(moduleAttemptRow(quiz, score.scorePct, attemptNumber, at));
    browserSink.recordEvent({
      type: 'quiz_submit',
      module_id: quiz.moduleNumber,
      section_id: '',
      score_pct: score.scorePct,
      at: at.toISOString(),
    });
    setXp(moduleQuizXp(passed, prior.current.passedBefore));
    prior.current = {
      attempts: attemptNumber,
      passedBefore: prior.current.passedBefore || passed,
    };
    setSubmitted(true);
  }, [answeredAll, submitted, quiz, score.scorePct, passed]);

  const choose = useCallback(
    (question: QuizQuestion, optionId: string) => {
      setAnswers((prev) => (prev[question.id] ? prev : { ...prev, [question.id]: optionId }));
      // Correctness is recorded even though it is not shown: the review and
      // any later analysis need it; the learner does not, yet.
      browserSink.recordEvent({
        type: 'answer_submit',
        module_id: quiz.moduleNumber,
        section_id: '',
        question_id: question.id,
        correct: question.options.find((o) => o.id === optionId)?.correct === true,
        at: new Date().toISOString(),
      });
    },
    [quiz.moduleNumber],
  );

  const tryAgain = useCallback(() => {
    setAnswers({});
    setSubmitted(false);
    setXp(0);
    feedRef.current?.querySelector('[data-card="exam"]')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // The feed ends at the first unanswered question, as in a lesson.
  const firstOpen = quiz.questions.findIndex((q) => !answers[q.id]);
  const visible = firstOpen === -1 ? quiz.questions : quiz.questions.slice(0, firstOpen + 1);
  const answeredCount = quiz.questions.filter((q) => answers[q.id]).length;

  return (
    <div className={styles.feed} ref={feedRef} data-surface="feed">
      <div className={styles.chrome}>
        <div className={styles.chromeRow}>
          <span className={styles.chromeTag}>Module {module.number} quiz</span>
          <span className={styles.chromeCount}>
            {answeredCount}/{quiz.questions.length}
          </span>
        </div>
        <div className={styles.track} aria-hidden>
          {quiz.questions.map((q) => (
            <span key={q.id} className={answers[q.id] ? styles.segDone : styles.seg} />
          ))}
        </div>
      </div>

      <section className={styles.card} data-index={0} data-card="exam-open">
        <div className={styles.openInner}>
          <p className={styles.openEyebrow}>Module {module.number} · Quiz</p>
          <h1 className={styles.openTitle}>{module.title}</h1>
          <p className={styles.openHook}>
            {quiz.questions.length} questions across the whole module. Answers are revealed when you
            finish, along with why.
          </p>
          <ul className={styles.openMeta}>
            <li>
              <strong>{quiz.questions.length}</strong>
              <span>questions</span>
            </li>
            <li>
              <strong>{quiz.passingScore}%</strong>
              <span>to pass</span>
            </li>
            <li>
              <strong>∞</strong>
              <span>retakes</span>
            </li>
          </ul>
        </div>
        <SwipeCue loud>Swipe up</SwipeCue>
      </section>

      {visible.map((question, i) => (
        <ExamCard
          key={question.id}
          index={i + 1}
          question={question}
          position={i + 1}
          total={quiz.questions.length}
          chosen={answers[question.id]}
          onChoose={choose}
        />
      ))}

      {submitted ? (
        <ExamResult
          module={module}
          quiz={quiz}
          answers={answers}
          score={score}
          passed={passed}
          xp={xp}
          onTryAgain={tryAgain}
        />
      ) : null}
    </div>
  );
}

/**
 * One question, answered without being marked. The pick is shown as locked
 * in, in the neutral accent, so the learner knows it registered without
 * learning whether it was right.
 */
function ExamCard({
  index,
  question,
  position,
  total,
  chosen,
  onChoose,
}: {
  index: number;
  question: QuizQuestion;
  position: number;
  total: number;
  chosen?: string;
  onChoose: (question: QuizQuestion, optionId: string) => void;
}) {
  const answered = chosen != null;
  return (
    <section className={styles.card} data-index={index} data-card="exam" data-tint={position % 4}>
      <div className={styles.quizInner}>
        <p className={styles.quizLabel}>
          Question {position} of {total}
        </p>
        <p className={styles.stem}>{question.stem}</p>
        <div className={question.format === 'true_false' ? styles.optionsTf : styles.options}>
          {question.options.map((option, i) => {
            const mine = chosen === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={[
                  styles.option,
                  mine ? styles.moveMine : '',
                  answered && !mine ? styles.optionMuted : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => onChoose(question, option.id)}
                disabled={answered}
                aria-pressed={mine}
              >
                {question.format === 'true_false' ? null : (
                  <span className={styles.optionKey}>{String.fromCharCode(65 + i)}</span>
                )}
                <span className={styles.optionText}>{option.text}</span>
              </button>
            );
          })}
        </div>
        {answered ? (
          <p className={styles.examLocked} role="status">
            Locked in. Answers are revealed at the end.
          </p>
        ) : null}
      </div>
      {answered ? (
        <SwipeCue>{position === total ? 'See your result' : 'Next question'}</SwipeCue>
      ) : null}
    </section>
  );
}

function ExamResult({
  module,
  quiz,
  answers,
  score,
  passed,
  xp,
  onTryAgain,
}: {
  module: CourseModule;
  quiz: ModuleQuizContent;
  answers: Record<string, string>;
  score: { scorePct: number; correctCount: number; questionCount: number };
  passed: boolean;
  xp: number;
  onTryAgain: () => void;
}) {
  const missed = quiz.questions.filter(
    (q) => !q.options.find((o) => o.id === answers[q.id])?.correct,
  );

  return (
    <section
      className={styles.card}
      data-index={quiz.questions.length + 1}
      data-card="exam-result"
      data-passed={passed || undefined}
    >
      <div className={styles.resultInner}>
        <p className={styles.resultScore}>{score.scorePct}%</p>
        <p className={styles.resultDetail}>
          {score.correctCount} of {score.questionCount} correct · {quiz.passingScore}% to pass
        </p>
        <p className={passed ? styles.examPass : styles.examNotYet}>
          {passed ? `Module ${module.number} complete` : 'Not yet. Retake it as often as you like.'}
        </p>
        {xp > 0 ? <p className={styles.resultXp}>+{xp} XP</p> : null}

        <div className={styles.resultActions}>
          {passed ? (
            <Link href="/learn" className="nms-btn nms-btn--bright">
              Back to Module {module.number}
            </Link>
          ) : null}
          <button
            type="button"
            className={passed ? 'nms-btn nms-btn--ghost' : 'nms-btn nms-btn--bright'}
            onClick={onTryAgain}
          >
            Try again
          </button>
        </div>
      </div>

      {missed.length > 0 ? (
        <div className={styles.examReview}>
          <p className={styles.applyLookForHead}>What you missed</p>
          <ol>
            {missed.map((q) => {
              const mine = q.options.find((o) => o.id === answers[q.id]);
              const right = q.options.find((o) => o.correct)!;
              return (
                <li key={q.id} data-review={q.id}>
                  <p className={styles.examReviewStem}>{q.stem}</p>
                  <p className={styles.examReviewMine}>You said: {mine?.text}</p>
                  <p className={styles.examReviewRight}>Answer: {right.text}</p>
                  <p className={styles.examReviewWhy}>{right.feedback}</p>
                  <p className={styles.examReviewSource}>From section {q.source}</p>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
