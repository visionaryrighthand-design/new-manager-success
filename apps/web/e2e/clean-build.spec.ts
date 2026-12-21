import {
  test,
  expect,
  fetchSection,
  completeSection,
  pickMove,
  bestMove,
  readStore,
} from './support';

/**
 * The Nov 2026 clean build, as a learner meets it.
 *
 * What changed for the learner: 1.8 practises through Curveballs instead of a
 * quiz, every lesson hands off through a Next up card instead of a teaser in
 * the film, and transcripts carry what was on screen as well as what was said.
 */

test.describe('Curveballs', () => {
  test('commit first, then every move shows its cost, best marked', async ({ lessonPage }) => {
    const section = await fetchSection(lessonPage, 'm1-s8');
    const first = section.curveballs![0]!;
    const notBest = first.moves.find((m) => !m.best)!;

    await lessonPage.goto('/learn/m1-s8');
    const card = lessonPage.locator('[data-card="curveball"]').first();
    await card.scrollIntoViewIfNeeded();
    await expect(card).toContainText(/curveball · 1 of 3/i);
    await expect(card).toContainText(first.title.replace(/"/g, ''));

    // Nothing is revealed before the learner commits.
    await expect(card.locator('[class*="moveCost"]')).toHaveCount(0);

    // Pick a move that is not the best one, on purpose.
    await pickMove(lessonPage, 0, notBest.id);
    await expect(card.locator('[class*="moveCost"]')).toHaveCount(4);
    await expect(card).toContainText(/best move/i);
    await expect(card).toContainText(/your move/i);
    // No move is simply wrong, so nothing is styled as one.
    await expect(card.locator('[class*="optionWrong"]')).toHaveCount(0);

    // The reveal links back to the section it came from.
    const source = card.getByRole('link', { name: /from 1\.3/i });
    await expect(source).toHaveAttribute('href', '/learn/m1-s3');

    // Logged, with whether it was the best move, and never scored.
    const events = await readStore<{ type: string; question_id?: string; move_id?: string; best?: boolean }>(
      lessonPage,
      'nms.activity_events',
    );
    const pick = events.find((e) => e.type === 'curveball_select');
    expect(pick).toMatchObject({ question_id: first.id, move_id: notBest.id, best: false });
    expect(await readStore(lessonPage, 'nms.quiz_attempts')).toHaveLength(0);

    // House rule: the script's em dashes never reach the screen.
    expect(await card.innerText()).not.toContain('—');
  });

  test('after the reveal, nothing on the card is clipped', async ({ lessonPage }) => {
    // Cards used to be pinned to one screen with overflow hidden. A revealed
    // Curveball is taller than that, and its last move, cost and source link
    // disappeared under the swipe cue. Every Curveball, every move.
    const section = await fetchSection(lessonPage, 'm1-s8');
    await lessonPage.goto('/learn/m1-s8');
    for (const [i, cb] of section.curveballs!.entries()) {
      await pickMove(lessonPage, i, cb.moves[0]!.id);
      const card = lessonPage.locator('[data-card="curveball"]').nth(i);
      const fit = await card.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const inside = [...el.querySelectorAll('button, p, a')].every((child) => {
          const r = child.getBoundingClientRect();
          return r.top >= box.top - 1 && r.bottom <= box.bottom + 1;
        });
        return { inside, overflow: el.scrollHeight - el.clientHeight };
      });
      expect(fit.inside, `curveball ${i + 1}: content outside its card`).toBe(true);
      expect(fit.overflow, `curveball ${i + 1}: content clipped`).toBeLessThanOrEqual(1);
    }
  });

  test('the next Curveball only appears once this one is answered', async ({ lessonPage }) => {
    const section = await fetchSection(lessonPage, 'm1-s8');
    await lessonPage.goto('/learn/m1-s8');
    await expect(lessonPage.locator('[data-card="curveball"]')).toHaveCount(1);
    await pickMove(lessonPage, 0, bestMove(section.curveballs![0]!));
    await expect(lessonPage.locator('[data-card="curveball"]')).toHaveCount(2);
  });

  test('a Curveball section promises scenarios, not questions or XP', async ({ lessonPage }) => {
    await lessonPage.goto('/learn/m1-s8');
    const open = lessonPage.locator('[data-card="open"]');
    await expect(open.locator('[data-stage="practice"]')).toContainText(/3 real situations/i);
    await expect(open).not.toContainText('+50');
    await expect(open).not.toContainText(/questions/i);
  });
});

test.describe('Next up', () => {
  test('the end of the module says what comes next, without a dead link', async ({ lessonPage }) => {
    const section = await fetchSection(lessonPage, 'm1-s8');
    await lessonPage.goto('/learn/m1-s8');
    await completeSection(lessonPage, section);

    const next = lessonPage.locator('[data-card="next"]');
    await next.scrollIntoViewIfNeeded();
    await expect(next).toContainText(/complete your module 1 quiz/i);
    expect(await next.innerText()).not.toContain('—');
    // The closing card's quiz now exists, so the button goes to it.
    await expect(next.getByRole('link', { name: /take the module 1 quiz/i })).toHaveAttribute('href', '/quiz/m1');
  });
});

test.describe('transcripts carry what was on screen', () => {
  test('1.1: overlays and the full-screen moment, and no teaser at the end', async ({ lessonPage }) => {
    await lessonPage.goto('/learn/m1-s1');
    await lessonPage.getByRole('button', { name: /^transcript/i }).first().click();
    const panel = lessonPage.locator('[id^="transcript-"]').first();
    await expect(panel).toBeVisible();

    const text = (await panel.innerText()).replace(/\s+/g, ' ');
    expect(text).toContain('The Invisible Promotion');
    expect(text).toContain("Employees don't quit companies. They quit managers.");
    expect(text).toContain('Myth #1');
    expect(text.trim().endsWith("Let's keep going.")).toBe(true);
    expect(text.toLowerCase()).not.toContain('in the next section');
    expect(text).not.toContain('—');
  });

  test('1.6: the closing question shown on screen is in its script', async ({ lessonPage }) => {
    // The example the punch list gives of on-screen text being dropped.
    await lessonPage.goto('/learn/m1-s6');
    const video = lessonPage.locator('[data-card="video"]').first();
    await expect(video).toContainText(/for this task, right now/i);
    // And none of the retired framework vocabulary.
    const text = await video.innerText();
    expect(text).not.toMatch(/level [1-4]|readiness dial/i);
  });
});

test('a section filmed in parts says "watch", not "read"', async ({ lessonPage }) => {
  // It tested section.videoUrl, which a multi-part section does not have.
  await lessonPage.goto('/learn/m1-s3');
  const first = lessonPage.locator('[data-card="open"] [data-stage]').first();
  await expect(first).toHaveAttribute('data-stage', 'watch');
  await expect(first).toContainText(/\d+-minute video/);
});
