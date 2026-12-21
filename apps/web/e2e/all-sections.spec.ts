import {
  test,
  expect,
  fetchSection,
  correctIndex,
  answerCard,
  checksOf,
  videoUrlsOf,
  readStore,
  completeSection,
} from './support';

/**
 * Every section of Module 1, played start to finish.
 *
 * Breadth rather than depth. The other suites go deep on 1.1; this one
 * asserts that the other seven are not quietly broken — which is the failure
 * mode of a product where one section gets all the attention. A section with
 * no film must still be a usable lesson, and a section nobody has looked at
 * in weeks must still reach its result card.
 */

const SECTION_IDS = ['m1-s1', 'm1-s2', 'm1-s3', 'm1-s4', 'm1-s5', 'm1-s6', 'm1-s7', 'm1-s8'];

for (const sectionId of SECTION_IDS) {
  test(`${sectionId} plays end to end`, async ({ lessonPage }) => {
    const pageErrors: string[] = [];
    lessonPage.on('pageerror', (error) => pageErrors.push(String(error)));

    const section = await fetchSection(lessonPage, sectionId);
    const response = await lessonPage.goto(`/learn/${sectionId}`);
    expect(response?.status()).toBe(200);

    /* Cold open: populated, and honest about what it is asking for. */
    const open = lessonPage.locator('[data-card="open"]');
    await expect(open).toBeVisible();
    await expect(open).toContainText(/swipe up/i);
    await expect(open).toContainText(/\d+\s*min/i);
    const practice = section.quiz.length + (section.curveballs?.length ?? 0);
    await expect(open).toContainText(String(practice));
    // A section that is filmed, in one file or several, says so. Read from
    // the label itself: card text concatenates with no spaces between nodes.
    const minutesLabel = open.locator('ul').first().locator('li span').first();
    await expect(minutesLabel).toHaveText(videoUrlsOf(section).length > 0 ? 'watch' : 'read');

    /* Watch: a film, or the script in its place. Never an empty frame. */
    const videos = videoUrlsOf(section);
    const videoCard = lessonPage.locator('[data-card="video"]').first();
    if (videos.length > 0) {
      await expect(lessonPage.locator('video').first()).toHaveAttribute('src', videos[0]!);
      await expect(lessonPage.getByRole('button', { name: /^transcript/i }).first()).toBeVisible();
    } else {
      await expect(lessonPage.locator('video')).toHaveCount(0);
      await expect(videoCard).toContainText(/not filmed yet/i);
      // The fallback has to be the lesson, not an apology.
      const text = await videoCard.innerText();
      expect(text.replace(/\s+/g, ' ').length).toBeGreaterThan(400);
    }

    /* Practice: checks gate the parts behind them, then the quiz or the Curveballs. */
    await completeSection(lessonPage, section);
    if (checksOf(section).length > 0) {
      await expect(lessonPage.locator('[data-card="video"]')).toHaveCount(videos.length);
    }
    await expect(lessonPage.locator('[data-card="quiz"]')).toHaveCount(section.quiz.length);
    await expect(lessonPage.locator('[data-card="curveball"]')).toHaveCount(section.curveballs?.length ?? 0);

    const attempts = await readStore<{ scope: string; section_id: string }>(
      lessonPage,
      'nms.quiz_attempts',
    );
    if (section.quiz.length > 0) {
      /* Result: a perfect run scores 100 and records exactly one attempt. */
      const result = lessonPage.locator('[data-card="result"]');
      await result.scrollIntoViewIfNeeded();
      await expect(result).toContainText('100%');
      await expect(result).toContainText('+50 XP');
      expect(attempts).toHaveLength(1);
      expect(attempts[0]).toMatchObject({ scope: 'section', section_id: sectionId });
    } else {
      // Curveballs are never scored, so there is no result card and no attempt.
      await expect(lessonPage.locator('[data-card="result"]')).toHaveCount(0);
      expect(attempts).toHaveLength(0);
    }

    /* Apply, Reinforce, then Next up — the only card that leaves the lesson. */
    await expect(lessonPage.locator('[data-card="apply"]')).toHaveCount(1);
    await expect(lessonPage.locator('[data-card="reinforce"]')).toHaveCount(1);
    await expect(lessonPage.locator('[data-card="reinforce"] a')).toHaveCount(0);
    const nextCard = lessonPage.locator('[data-card="next"]');
    await nextCard.scrollIntoViewIfNeeded();
    const index = SECTION_IDS.indexOf(sectionId);
    const following = SECTION_IDS[index + 1];
    const link = nextCard.getByRole('link');
    await expect(link).toHaveAttribute('href', following ? `/learn/${following}` : '/learn');

    expect(pageErrors, `console errors on ${sectionId}`).toEqual([]);
  });
}

test('every section carries its practice and an Apply task', async ({ lessonPage }) => {
  // Cheap, and it fails loudly the moment a section is published short.
  for (const sectionId of SECTION_IDS) {
    const section = await fetchSection(lessonPage, sectionId);
    if (section.curveballs?.length) {
      expect(section.curveballs, `${sectionId} curveballs`).toHaveLength(3);
    } else {
      expect(section.quiz, `${sectionId} quiz length`).toHaveLength(10);
    }
    expect(section.apply, `${sectionId} apply task`).toBeTruthy();
  }
});
