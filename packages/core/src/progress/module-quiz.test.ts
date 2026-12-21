import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { module01, validateContent } from '@nms/content';
import { moduleAttemptRow, moduleQuizPassed, moduleQuizXp, scoreQuestions, XP } from '../index.js';

const quiz = module01.quiz!;
const AT = new Date('2026-12-21T12:00:00Z');

/** Answers the first `right` questions correctly and the rest wrongly. */
function answers(right: number) {
  return quiz.questions.map((q, i) => ({
    questionId: q.id,
    optionId: q.options.find((o) => (i < right ? o.correct : !o.correct))!.id,
  }));
}

describe('Module 1 quiz content', () => {
  test('exists, and passes structural validation', () => {
    assert.ok(quiz, 'module01.quiz is missing');
    assert.deepEqual(validateContent(), []);
  });

  test('the pass mark is the module’s 85%', () => {
    assert.equal(quiz.passingScore, 85);
    assert.equal(quiz.passingScore, module01.passingScore);
  });

  test('covers every content section, 1.1 to 1.7', () => {
    const covered = new Set(quiz.questions.map((q) => q.source));
    for (const n of ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7']) {
      assert.ok(covered.has(n), `no question on ${n}`);
    }
  });

  test('tests transfer, not recall of the section quizzes', () => {
    // A module quiz that reuses section-quiz stems is a memory test of the
    // section quizzes. Every stem here is its own.
    const sectionStems = new Set(module01.sections.flatMap((s) => s.quiz.map((q) => q.stem)));
    for (const q of quiz.questions) {
      assert.equal(sectionStems.has(q.stem), false, `${q.id} repeats a section-quiz question`);
    }
  });

  test('the right answer is not parked in one position', () => {
    // If one letter is right most of the time, "always pick B" passes the
    // quiz without reading it. No position may hold more than 40%.
    const fourWay = quiz.questions.filter((q) => q.options.length === 4);
    const counts = new Map<number, number>();
    for (const q of fourWay) {
      const at = q.options.findIndex((o) => o.correct);
      counts.set(at, (counts.get(at) ?? 0) + 1);
    }
    for (const [at, n] of counts) {
      assert.ok(n / fourWay.length <= 0.4, `option ${'ABCD'[at]} is right in ${n} of ${fourWay.length}`);
    }
  });

  test('uses no framework vocabulary and no em dashes', () => {
    const text = JSON.stringify(quiz).toLowerCase();
    for (const term of ['readiness dial', 'level 1', 'level 2', 'level 3', 'level 4', 'situational leadership']) {
      assert.equal(text.includes(term), false, term);
    }
    assert.equal(text.includes('—'), false, 'em dash in quiz copy');
  });
});

describe('Module 1 quiz scoring', () => {
  test('13 of 15 passes and 12 of 15 does not', () => {
    // 85% of 15 is 12.75. The decision is made on the rounded percentage the
    // learner sees, so what they are shown and what is decided agree.
    const thirteen = scoreQuestions(quiz.questions, answers(13));
    const twelve = scoreQuestions(quiz.questions, answers(12));
    assert.equal(thirteen.scorePct, 87);
    assert.equal(twelve.scorePct, 80);
    assert.equal(moduleQuizPassed(quiz, thirteen.scorePct), true);
    assert.equal(moduleQuizPassed(quiz, twelve.scorePct), false);
  });

  test('the module award is paid once, on the first pass only', () => {
    assert.equal(moduleQuizXp(true, false), XP.moduleCompleted);
    assert.equal(moduleQuizXp(true, true), 0, 'a second pass earns nothing');
    assert.equal(moduleQuizXp(false, false), 0, 'a failed attempt earns nothing');
  });

  test('an attempt is recorded at module scope, with its verdict', () => {
    assert.deepEqual(moduleAttemptRow(quiz, 87, 2, AT), {
      scope: 'module',
      module_id: 1,
      section_id: '',
      quiz_id: 'm1-quiz',
      score_pct: 87,
      attempt_number: 2,
      passed: true,
      at: AT.toISOString(),
    });
  });
});
