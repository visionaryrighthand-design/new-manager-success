import type { Page } from '@playwright/test';
import type { ModuleQuiz } from '@nms/content';
import { test, expect, completeSection, fetchSection, readStore } from './support';

/**
 * The Module 1 quiz: an assessment, not practice.
 *
 * The property everything else rests on is the second test. Answers are
 * withheld until the attempt is submitted; if they leaked as the learner
 * went, a retake would score 100% on memory and the pass would mean nothing.
 */

async function quizOf(page: Page): Promise<ModuleQuiz> {
  const response = await page.request.get('/api/quiz/m1');
  expect(response.ok()).toBe(true);
  return (await response.json()) as ModuleQuiz;
}

async function answerAll(page: Page, pick: (i: number) => 'right' | 'wrong') {
  const quiz = await quizOf(page);
  for (const [i, question] of quiz.questions.entries()) {
    const card = page.locator('[data-card="exam"]').nth(i);
    await card.scrollIntoViewIfNeeded();
    const optionId = pick(i) === 'right'
      ? question.options.find((o) => o.correct)!.id
      : question.options.find((o) => !o.correct)!.id;
    const index = question.options.findIndex((o) => o.id === optionId);
    await card.locator('button').nth(index).click();
    await expect(card).toContainText(/locked in/i);
  }
  return quiz;
}

test('the end of 1.8 sends the learner to the module quiz', async ({ lessonPage: page }) => {
  const section = await fetchSection(page, 'm1-s8');
  await page.goto('/learn/m1-s8');
  await completeSection(page, section);
  const next = page.locator('[data-card="next"]');
  await next.scrollIntoViewIfNeeded();
  const link = next.getByRole('link', { name: /take the module 1 quiz/i });
  await expect(link).toHaveAttribute('href', '/quiz/m1');
  await link.click();
  await expect(page).toHaveURL(/\/quiz\/m1$/);
  await expect(page.locator('[data-card="exam-open"]')).toContainText(/85%/);
});

test('answers stay hidden until the attempt is submitted', async ({ lessonPage: page }) => {
  const quiz = await quizOf(page);
  const question = quiz.questions[0]!;
  await page.goto('/quiz/m1');
  const first = page.locator('[data-card="exam"]').first();
  await first.scrollIntoViewIfNeeded();
  await first.locator('button').first().click();
  await expect(first).toContainText(/locked in/i);
  // Nothing says right or wrong: no marked option, no feedback, no result.
  await expect(page.locator('[class*="optionCorrect"], [class*="optionWrong"]')).toHaveCount(0);
  for (const option of question.options) {
    await expect(page.getByText(option.feedback, { exact: false })).toHaveCount(0);
  }
  await expect(page.locator('[data-card="exam-result"]')).toHaveCount(0);
});

test('a failing attempt says "not yet", shows every miss with the answer, and records it', async ({ lessonPage: page }) => {
  await page.goto('/quiz/m1');
  const quiz = await answerAll(page, () => 'wrong');

  const result = page.locator('[data-card="exam-result"]');
  await result.scrollIntoViewIfNeeded();
  await expect(result).toContainText('0%');
  await expect(result).toContainText(/not yet/i);
  await expect(result).not.toContainText(/\+\d+ XP/);
  // Every missed question is reviewed, with the right answer.
  await expect(result.locator('[data-review]')).toHaveCount(quiz.questions.length);
  const firstRight = quiz.questions[0]!.options.find((o) => o.correct)!.text;
  await expect(result.locator('[data-review]').first()).toContainText(firstRight);

  const attempts = await readStore<{ scope: string; passed?: boolean; attempt_number: number }>(page, 'nms.quiz_attempts');
  expect(attempts).toHaveLength(1);
  expect(attempts[0]).toMatchObject({ scope: 'module', passed: false, attempt_number: 1 });
});

test('a retake can pass, pays the module award once, and never again', async ({ lessonPage: page }) => {
  await page.goto('/quiz/m1');
  await answerAll(page, () => 'wrong');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('[data-card="exam-result"]')).toHaveCount(0);

  await answerAll(page, () => 'right');
  const result = page.locator('[data-card="exam-result"]');
  await result.scrollIntoViewIfNeeded();
  await expect(result).toContainText('100%');
  await expect(result).toContainText(/module 1 complete/i);
  await expect(result).toContainText('+250 XP');
  await expect(result.locator('[data-review]')).toHaveCount(0);

  await page.getByRole('button', { name: 'Try again' }).click();
  await answerAll(page, () => 'right');
  const again = page.locator('[data-card="exam-result"]');
  await again.scrollIntoViewIfNeeded();
  await expect(again).toContainText(/module 1 complete/i);
  await expect(again).not.toContainText(/\+\d+ XP/);

  const attempts = await readStore<{ passed?: boolean; attempt_number: number }>(page, 'nms.quiz_attempts');
  expect(attempts.map((a) => [a.attempt_number, a.passed])).toEqual([[1, false], [2, true], [3, true]]);
});

test('the module page links to the quiz', async ({ lessonPage: page }) => {
  await page.goto('/learn');
  await expect(page.locator('[data-module-quiz]')).toHaveAttribute('href', '/quiz/m1');
});
