export * from './types.js';
export * from './coaches.js';
export { course, exams } from './course.js';
export { module01 } from './module-01/index.js';
export { parseCleanBuild, type CleanBuildSection } from './clean-build.js';

import { course } from './course.js';
import { COACHES, type Coach, type CoachKey } from './coaches.js';
import type {
  Beat,
  ContentAddition,
  CourseModule,
  QuizQuestion,
  Section,
  VideoPart,
  ScriptDeviation,
} from './types.js';

/** Words per minute used to estimate how long an avatar beat runs on screen. */
const SPEAKING_WPM = 150;
/**
 * Silent reading runs faster than narration, but not as fast as leisure
 * reading — this is instructional copy someone is meant to absorb, often on a
 * phone between other things. 190 is the conservative end of the range.
 */
const READING_WPM = 190;
/** Fixed on-screen time for non-narrated beats, in seconds. */
const FIXED_BEAT_SECONDS: Record<Beat['type'], number> = {
  avatar: 0, // computed from word count
  overlay: 0, // computed from word count; overlays carry narration
  reading: 0, // computed from word count, at reading speed rather than speech
  buildList: 8,
  moment: 3,
  hold: 2,
};

export function estimateBeatSeconds(beat: Beat): number {
  if (beat.estimatedSeconds != null) return beat.estimatedSeconds;
  if (beat.speech) {
    const words = beat.speech.trim().split(/\s+/).length;
    const wpm = beat.type === 'reading' ? READING_WPM : SPEAKING_WPM;
    return Math.max(3, Math.round((words / wpm) * 60));
  }
  if (beat.items?.length) {
    return FIXED_BEAT_SECONDS.buildList + beat.items.length * 3;
  }
  return FIXED_BEAT_SECONDS[beat.type];
}

/** Narration + on-screen beats only. What a straight video edit would run. */
export function estimateSectionSeconds(section: Section): number {
  return section.beats.reduce((total, beat) => total + estimateBeatSeconds(beat), 0);
}

/** Median observed interaction costs, in seconds. Revisit with pilot telemetry. */
const INTERACTION_SECONDS = {
  /** Per multiple-choice question, including reading the feedback. */
  quizQuestion: 30,
} as const;

/**
 * What a Section actually costs a learner in the app: narration plus every
 * interaction. This — not the narration alone — is the number to check the
 * "7-minute lesson" promise against.
 */
export function estimateSectionTotalSeconds(section: Section): number {
  return estimateSectionSeconds(section) + section.quiz.length * INTERACTION_SECONDS.quizQuestion;
}

/* ------------------------------------------------------------------------ *
 * Presentation helpers
 *
 * Build-list items and full-screen moments are written as plain strings in
 * the locked scripts, but they carry structure the scripts express with
 * punctuation: a colon marks a label, quotation marks mark something someone
 * says to themselves, a sentence break marks the punchline. Web and native
 * both need that structure to typeset the card, so it is parsed here once
 * rather than twice — the scripts stay verbatim and the renderers stay dumb.
 * ------------------------------------------------------------------------ */

export interface ListItemParts {
  /** A short prefix the author marked with a colon — "Myth #1", "Level 2". */
  label?: string;
  /** Everything after the label, or the whole item when there is no label. */
  body: string;
  /** True when `body` was wrapped in quotation marks that have been removed. */
  quoted: boolean;
}

/**
 * Splits on a colon only. The scripts also use em dashes heavily, but as prose
 * punctuation — "In a small business — every single one of these hits harder"
 * has no label in it, and splitting there would invent one. A colon is the one
 * mark the author only ever uses to introduce something.
 */
const LABELLED = /^([^:]{1,24}):\s+(\S[\s\S]*)$/;

const QUOTE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['“', '”'], // “ ”
  ['"', '"'],
];

/**
 * Removes quotation marks wrapping the whole string, so the renderer can hang
 * them in the accent colour instead of setting them as body text. Returns
 * undefined when the string is not a single self-contained quotation.
 */
function stripOuterQuotes(text: string): string | undefined {
  for (const [open, close] of QUOTE_PAIRS) {
    if (text.length > 2 && text.startsWith(open) && text.endsWith(close)) {
      const inner = text.slice(1, -1);
      // Two quotations in one item are not one quotation. Leave them alone.
      if (!inner.includes(open) && !inner.includes(close)) return inner;
    }
  }
  return undefined;
}

export function splitListItem(item: string): ListItemParts {
  const raw = item.trim();
  const match = LABELLED.exec(raw);
  const prefix = match?.[1]?.trim();
  const remainder = match?.[2]?.trim();
  // A prefix containing a full stop is a sentence, not a label.
  const labelled = prefix !== undefined && remainder !== undefined && !prefix.includes('.');

  const label = labelled ? prefix : undefined;
  const rest = labelled ? remainder : raw;
  const unquoted = stripOuterQuotes(rest);
  return { label, body: unquoted ?? rest, quoted: unquoted !== undefined };
}

/**
 * Splits a full-screen moment into its sentences. Every moment in Module 1 is
 * written as a setup and a payoff — "Employees don't quit companies. They quit
 * managers." — and the payoff lands harder arriving on its own. One-sentence
 * moments come back as a single line and render unchanged.
 */
export function splitMomentLines(text: string): string[] {
  const parts = text.trim().match(/[^.!?]+[.!?]+["'’”]?\s*/g);
  if (!parts || parts.length < 2) return [text.trim()];
  return parts.map((p) => p.trim()).filter(Boolean);
}

/**
 * The section's film, as a list of files in running order.
 *
 * The one read path for video. A section may store a single `videoUrl` or a
 * list of `videoParts`, and nothing downstream should care which: this
 * returns `[]` for an unfilmed section, one entry for a single-file one, and
 * the parts in order for a split one.
 */
/**
 * The file a given learner should see for a given section.
 *
 * videos[coach] → videoUrl → undefined, in that order. Undefined means the
 * section has no film for this learner and the lesson shows its script
 * instead, which is the same fallback an entirely unfilmed section uses.
 *
 * Takes the coach key rather than reading it from anywhere, so this stays a
 * pure function and the one place that knows about stored choices is the web
 * app.
 */
export function sectionVideoFor(section: Section, coach?: CoachKey | null): string | undefined {
  if (coach && section.videos?.[coach]) return section.videos[coach];
  return section.videoUrl;
}

/** True when the section has been shot with more than one coach. */
export function hasCoachVideos(section: Section): boolean {
  return Object.keys(section.videos ?? {}).length > 0;
}

export function sectionVideoParts(section: Section): VideoPart[] {
  if (section.videoParts?.length) return section.videoParts;
  return section.videoUrl ? [{ url: section.videoUrl }] : [];
}

export function sectionVideos(section: Section): string[] {
  return sectionVideoParts(section).map((part) => part.url);
}

/** Every mid-film knowledge-check question in the section, in running order. */
export function sectionChecks(section: Section): QuizQuestion[] {
  return sectionVideoParts(section).flatMap((part) => part.check ?? []);
}

/** Whether the section has any film at all. */
export function isFilmed(section: Section): boolean {
  return sectionVideos(section).length > 0;
}

/**
 * The coach every learner gets when there is no choice to offer: Steve.
 *
 * Also the coach the picker is measured against. Every section gets filmed
 * with this coach first, so it is always the most complete.
 */
export const DEFAULT_COACH: CoachKey = 'alex';

/**
 * The coaches worth offering: those filmed for every section that has film.
 *
 * A coach who covers only part of the module is not a real choice. Pick Riley
 * for 1.1 and the next section would be somebody else, which reads as broken.
 * So a coach appears on the picker only once their set is complete, and
 * sections with no film yet (the script shows instead) do not count against
 * anyone.
 */
export function selectableCoaches(sections: readonly Section[] = allSections()): Coach[] {
  const filmed = sections.filter((s) => isFilmed(s) || hasCoachVideos(s));
  if (filmed.length === 0) return [];
  return COACHES.filter((coach) => filmed.every((s) => Boolean(s.videos?.[coach.key])));
}

/** A choice needs two options. With one or none, the picker is skipped. */
export function offersCoachChoice(sections?: readonly Section[]): boolean {
  return selectableCoaches(sections).length >= 2;
}

/**
 * The coach a learner actually gets.
 *
 * - No choice on offer: the default coach, whatever was stored before. A
 *   learner who picked Riley back when four were listed gets Steve, because
 *   Riley's set is not complete.
 * - A choice on offer: their stored pick if it is still offered, otherwise
 *   null, which sends them to the picker.
 */
export function effectiveCoach(
  stored: CoachKey | null | undefined,
  sections?: readonly Section[],
): CoachKey | null {
  const offered = selectableCoaches(sections);
  if (offered.length < 2) return DEFAULT_COACH;
  return stored && offered.some((c) => c.key === stored) ? stored : null;
}

/**
 * How long the lesson runs, in whole minutes, for the cold open.
 *
 * The script's own figure, from the "~N minutes" line under each heading of
 * the clean build. It used to be estimated from word count because
 * `durationMinutes` held a planning target (7 for every section) rather than
 * a runtime; the clean build replaced those with the real lengths.
 */
export function sectionMinutes(section: Section): number {
  return Math.max(1, Math.round(section.durationMinutes));
}

/**
 * The house rule on em dashes, applied wherever script text is displayed.
 *
 * The clean-build script is stored verbatim, dashes and all, so it stays
 * diffable against the document it came from. On screen, the dash becomes
 * the punctuation the sentence needs — the rule recorded as deviation D7.
 * Doing it here, once, keeps the stored copy honest and the shown copy
 * consistent; removing the rule is deleting one call.
 *
 * - "Label — rest" with a short label and no colon reads as a label: colon.
 * - "Question? — rest" keeps the question mark and starts a new sentence.
 * - Every other dash, paired or single, becomes a comma.
 */
export function displayText(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      let out = line;
      const first = out.indexOf(' — ');
      // A label reading needs exactly one dash: two make a parenthetical
      // ("the culture you build — or allow — in those early months"), and a
      // colon there would break the sentence in half.
      const single = first > 0 && out.indexOf(' — ', first + 3) === -1;
      if (single) {
        const head = out.slice(0, first);
        const tail = out.slice(first + 3);
        const words = head.trim().split(/\s+/).length;
        // "Set clear expectations — and hold them" continues the sentence;
        // a conjunction after the dash means comma, not label.
        const continues = /^(and|but|or|so|then|because|which|while|yet)\b/i.test(tail);
        if (!head.includes(':') && !/[.?!]$/.test(head) && words <= 5 && !continues) {
          out = `${head}: ${tail}`;
        }
      }
      out = out.replace(/([?!.]) — (\S)/g, (_m, mark: string, next: string) => `${mark} ${next.toUpperCase()}`);
      out = out.replace(/ — (?=\S)/g, ', ');
      out = out.replace(/ —$/g, ',');
      return out;
    })
    .join('\n');
}

export interface TranscriptBlock {
  /**
   * `speech` is what is said. `screen` is what is shown — overlays, list
   * items, full-screen moments — which the build rules require in the
   * transcript too, and which the UI sets apart so a reader can tell them
   * from narration.
   */
  kind: 'speech' | 'screen';
  text: string;
}

/**
 * The lesson's words, in order: everything said and everything shown.
 *
 * Built from the beats, which are generated from the locked clean-build
 * script. Holds are stage directions and are left out; every other beat
 * contributes what it puts in front of the learner. Script text passes
 * through `displayText()` here, so callers get it ready to render.
 */
export function sectionTranscript(section: Section): { blocks: TranscriptBlock[]; text: string } {
  const blocks: TranscriptBlock[] = [];
  const speech = (value?: string) => {
    for (const para of (value ?? '').split(/\n\n+/)) {
      const t = para.trim();
      if (t) blocks.push({ kind: 'speech', text: displayText(t) });
    }
  };
  for (const beat of section.beats) {
    switch (beat.type) {
      case 'overlay':
      case 'moment':
        if (beat.text) blocks.push({ kind: 'screen', text: displayText(beat.text) });
        speech(beat.speech);
        break;
      case 'buildList':
        for (const item of beat.items ?? []) blocks.push({ kind: 'screen', text: displayText(item) });
        break;
      case 'hold':
        break;
      default:
        speech(beat.speech);
    }
  }
  return { blocks, text: blocks.map((b) => b.text).join('\n\n') };
}

/**
 * Whether this beat needs a voiceover recorded for it.
 *
 * `speech` is the signal — except on a `reading` beat, where the same field
 * holds copy the learner is meant to read in silence. The narration list and
 * the players both ask this rather than testing `speech` themselves, so a
 * beat can be switched to reading in one place and drop out of production
 * everywhere.
 */
export function beatNeedsVoiceover(beat: Beat): boolean {
  return beat.type !== 'reading' && Boolean(beat.speech);
}

export function allSections(): Section[] {
  return course.modules.flatMap((m) => m.sections);
}

export function findSection(sectionId: string): Section | undefined {
  return allSections().find((r) => r.id === sectionId);
}

export function findModule(moduleId: string): CourseModule | undefined {
  return course.modules.find((m) => m.id === moduleId);
}

/** The Section that follows `sectionId` in course order, or undefined at the end. */
export function nextSection(sectionId: string): Section | undefined {
  const sections = allSections();
  const i = sections.findIndex((r) => r.id === sectionId);
  return i >= 0 ? sections[i + 1] : undefined;
}

/** Everything in the product that the approved scripts do not contain. */
export function contentAdditions(): Array<ContentAddition & { sectionId: string; sectionNumber: string }> {
  return allSections().flatMap((section) =>
    (section.contentAdditions ?? []).map((a) => ({ ...a, sectionId: section.id, sectionNumber: section.number })),
  );
}

/**
 * The cards a learner swipes through in one lesson.
 *
 * A lesson is a video and then its quiz. That is the whole shape: the section
 * script is shot as one continuous two-to-three minute piece, the learner
 * watches it, answers the ten questions, and moves to the next section.
 *
 * The beats are still in the content — they are the script, and the shot list
 * is built from them — but the feed no longer renders one card per beat. The
 * video is the beats.
 *
 * Both players render this directly, so the order lives in one place.
 */
export type FeedCard =
  /** Cold open. Section number, hook, title, full bleed. */
  | { kind: 'sectionIntro'; key: string; section: Section; seconds: number }
  /** The lesson itself. Falls back to the script as text until the film exists. */
  | { kind: 'video'; key: string; section: Section; seconds: number }
  | { kind: 'quiz'; key: string; question: QuizQuestion; index: number; total: number; seconds: number }
  | { kind: 'summary'; key: string; seconds: number };

/** A card the learner must act on. */
export function isInteractive(card: FeedCard): boolean {
  return card.kind === 'quiz';
}

export function feedCards(section: Section): FeedCard[] {
  const cards: FeedCard[] = [
    { kind: 'sectionIntro', key: `intro-${section.id}`, section, seconds: 4 },
    { kind: 'video', key: `video-${section.id}`, section, seconds: estimateSectionSeconds(section) },
  ];
  section.quiz.forEach((question, i) =>
    cards.push({
      kind: 'quiz',
      key: `q-${question.id}`,
      question,
      index: i,
      total: section.quiz.length,
      seconds: INTERACTION_SECONDS.quizQuestion,
    }),
  );
  cards.push({ kind: 'summary', key: `summary-${section.id}`, seconds: 0 });
  return cards;
}

/** Every recorded difference between the approved scripts and what ships. */
export function scriptDeviations(): Array<ScriptDeviation & { sectionId: string; sectionNumber: string }> {
  return allSections().flatMap((section) =>
    (section.scriptDeviations ?? []).map((d) => ({ ...d, sectionId: section.id, sectionNumber: section.number })),
  );
}

/**
 * Validates the content set against the rules the product depends on.
 * Returns a list of problems; empty means the content is shippable.
 *
 * These are not style opinions — each one breaks a downstream feature:
 *  - a Section with no Field Note breaks Level 3 digests
 *  - a quiz question with zero or multiple correct answers breaks scoring
 *  - a Curveball pointing at a missing beat never fires
 *  - a Curveball with no "best" choice has nothing to teach
 */
export function validateContent(): string[] {
  const problems: string[] = [];

  /*
   * Two lessons pointing at one video file. Nothing errors — the feed plays
   * the same film twice and the only symptom is a learner watching a repeat,
   * so this is caught here rather than by anyone noticing.
   */
  const seenVideos = new Map<string, string>();
  for (const section of allSections()) {
    if (section.videoUrl && section.videoParts?.length) {
      problems.push(
        `${section.number}: sets both videoUrl and videoParts — one of them is being ignored`,
      );
    }
    // Checks every part, not just the first: two halves of one section
    // pointing at the same export is the mistake this is here to catch.
    for (const url of sectionVideos(section)) {
      const first = seenVideos.get(url);
      if (first) {
        problems.push(`${section.number}: shares a video file with ${first}`);
      } else {
        seenVideos.set(url, section.number);
      }
    }
  }

  for (const section of allSections()) {
    const curveballs = section.curveballs ?? [];
    if (section.quiz.length === 0 && curveballs.length === 0) {
      problems.push(`${section.number}: has no practice — neither a quiz nor Curveballs`);
    }
    for (const cb of curveballs) {
      // Four moves, one best, every move costed: the reveal is the lesson, and
      // a move with no cost shown is a move the learner learns nothing from.
      if (cb.moves.length !== 4) problems.push(`${section.number}/${cb.id}: ${cb.moves.length} moves, expected 4`);
      const best = cb.moves.filter((m) => m.best).length;
      if (best !== 1) problems.push(`${section.number}/${cb.id}: ${best} best moves, expected exactly 1`);
      for (const m of cb.moves) {
        if (!m.cost) problems.push(`${section.number}/${cb.id}/${m.id}: move has no cost`);
      }
      if (!cb.scenario) problems.push(`${section.number}/${cb.id}: no scenario`);
      if (!allSections().some((other) => other.number === cb.source)) {
        problems.push(`${section.number}/${cb.id}: links to ${cb.source}, which does not exist`);
      }
    }

    // Every section ends on an Apply step before the Next up card, per the
    // clean-build script. A section without one is missing that step.
    if (!section.apply) {
      problems.push(`${section.number}: has no Apply task — the lesson stops at Practice`);
    } else {
      if (section.apply.lookFor.length < 2) {
        problems.push(`${section.number}: the Apply task needs at least two markers of done`);
      }
      if (section.apply.withinDays < 1) {
        problems.push(`${section.number}: the Apply task has no window to be done in`);
      }
    }

    const seenBeatIds = new Set<string>();
    for (const beat of section.beats) {
      if (seenBeatIds.has(beat.id)) problems.push(`${section.number}: duplicate beat id "${beat.id}"`);
      seenBeatIds.add(beat.id);
      if (beat.type === 'buildList' && !beat.items?.length) {
        problems.push(`${section.number}/${beat.id}: buildList beat has no items`);
      }
      if (beat.type === 'moment' && !beat.text) {
        problems.push(`${section.number}/${beat.id}: moment beat has no text`);
      }
    }

    const seenQuizIds = new Set<string>();
    for (const q of section.quiz) {
      if (seenQuizIds.has(q.id)) problems.push(`${section.number}: duplicate question id "${q.id}"`);
      seenQuizIds.add(q.id);

      const correct = q.options.filter((o) => o.correct).length;
      if (correct !== 1) {
        problems.push(`${section.number}/${q.id}: expected exactly 1 correct option, found ${correct}`);
      }
      // Four options for multiple choice, two for true/false. Checked rather
      // than assumed: a true/false question that has somehow acquired a third
      // option is a content bug that renders without complaint.
      const expectedOptions = q.format === 'true_false' ? 2 : 4;
      if (q.options.length !== expectedOptions) {
        problems.push(
          `${section.number}/${q.id}: a ${q.format} question takes ${expectedOptions} options, found ${q.options.length}`,
        );
      }
      for (const o of q.options) {
        if (!o.feedback) problems.push(`${section.number}/${q.id}/${o.id}: option has no feedback`);
      }
    }
  }

  /*
   * Module quizzes: the same rules as any question, plus a pass mark that
   * means something and sources that point at real sections.
   */
  for (const mod of course.modules) {
    const quiz = mod.quiz;
    if (!quiz) continue;
    if (quiz.passingScore <= 0 || quiz.passingScore > 100) {
      problems.push(`${quiz.id}: pass mark ${quiz.passingScore} is not a percentage`);
    }
    if (quiz.passingScore !== mod.passingScore) {
      problems.push(`${quiz.id}: pass mark ${quiz.passingScore} disagrees with the module's ${mod.passingScore}`);
    }
    const ids = new Set<string>();
    for (const q of quiz.questions) {
      if (ids.has(q.id)) problems.push(`${quiz.id}: duplicate question id "${q.id}"`);
      ids.add(q.id);
      const correct = q.options.filter((o) => o.correct).length;
      if (correct !== 1) problems.push(`${quiz.id}/${q.id}: expected exactly 1 correct option, found ${correct}`);
      const expected = q.format === 'true_false' ? 2 : 4;
      if (q.options.length !== expected) {
        problems.push(`${quiz.id}/${q.id}: a ${q.format ?? 'multiple_choice'} question takes ${expected} options`);
      }
      for (const o of q.options) if (!o.feedback) problems.push(`${quiz.id}/${q.id}/${o.id}: no feedback`);
      if (!mod.sections.some((s) => s.number === q.source)) {
        problems.push(`${quiz.id}/${q.id}: source ${q.source} is not a section of this module`);
      }
    }
  }

  return problems;
}
