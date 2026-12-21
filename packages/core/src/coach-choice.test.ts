import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_COACH,
  effectiveCoach,
  module01,
  offersCoachChoice,
  selectableCoaches,
  type Section,
} from '@nms/content';

/**
 * Which coaches the picker offers.
 *
 * A coach is offered only once they are filmed for every section that has
 * film. A choice needs two. Below that, the picker is skipped and everyone
 * gets the default coach.
 */

const base = module01.sections[0]!;
const url = (s: string) => `https://example.test/${s}.mp4`;

/** A section stripped of film, with whatever film the test gives it. */
function section(id: string, film: Partial<Section>): Section {
  return { ...base, id, videoUrl: undefined, videoParts: undefined, videos: undefined, ...film };
}

const keys = (sections: Section[]) => selectableCoaches(sections).map((c) => c.key);

describe('selectable coaches', () => {
  test('a coach filmed for only part of the module is not offered', () => {
    const sections = [
      section('a', { videos: { alex: url('a-steve'), riley: url('a-riley') } }),
      section('b', { videos: { alex: url('b-steve') } }),
    ];
    assert.deepEqual(keys(sections), ['alex']);
    assert.equal(offersCoachChoice(sections), false);
  });

  test('a section with single-cut film counts against every coach', () => {
    const sections = [
      section('a', { videos: { alex: url('a-steve'), riley: url('a-riley') } }),
      section('b', { videoUrl: url('b-old') }),
    ];
    assert.deepEqual(keys(sections), []);
  });

  test('a section with no film yet counts against nobody', () => {
    const sections = [
      section('a', { videos: { alex: url('a-steve'), riley: url('a-riley') } }),
      section('b', {}),
    ];
    assert.deepEqual(keys(sections), ['alex', 'riley']);
    assert.equal(offersCoachChoice(sections), true);
  });
});

describe('the coach a learner gets', () => {
  const oneCoach = [section('a', { videos: { alex: url('a-steve') } })];
  const twoCoaches = [section('a', { videos: { alex: url('a-steve'), riley: url('a-riley') } })];

  test('with no choice, everyone gets the default, whatever they stored', () => {
    assert.equal(effectiveCoach(null, oneCoach), DEFAULT_COACH);
    assert.equal(effectiveCoach('riley', oneCoach), DEFAULT_COACH);
  });

  test('with a choice, a stored pick that is still offered stands', () => {
    assert.equal(effectiveCoach('riley', twoCoaches), 'riley');
  });

  test('with a choice, no pick or a pick no longer offered goes to the picker', () => {
    assert.equal(effectiveCoach(null, twoCoaches), null);
    assert.equal(effectiveCoach('elena', twoCoaches), null);
  });

  test('the default coach is Steve', () => {
    assert.equal(DEFAULT_COACH, 'alex');
  });
});

describe('Module 1 as filmed today', () => {
  test('offers no choice, so nobody is asked to pick', () => {
    // Only 1.1 has been filmed with four coaches; 1.2 to 1.5 are single
    // cuts. Flip this test when a second coach's set is complete.
    assert.equal(offersCoachChoice(), false);
    assert.equal(effectiveCoach('jordan'), DEFAULT_COACH);
  });
});
