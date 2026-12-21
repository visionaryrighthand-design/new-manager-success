import type { Beat, Curveball, CurveballMove } from './types.js';

/**
 * Reads the clean-build script (docs/scripts/module-01-clean-build.md).
 *
 * The script is the authority on what each section says — its own first
 * rule is "where this doc and the current app disagree, this doc wins". The
 * section files' `beats` are generated from it by
 * `scripts/import-clean-build.mjs`, and a test parses the doc again and
 * fails if the two have drifted. That test is the point: "the doc wins" is
 * a promise only if something notices when it stops being true.
 *
 * The markup it understands is the one the script defines in its own legend:
 *
 *   *[AVATAR — direction]*          an avatar beat; paragraphs below are speech
 *   *[TEXT OVERLAY: "text"]*        on-screen text; paragraphs below are speech
 *   *[BUILD LIST — direction]*      a list; `- ` lines below are its items
 *   *[HOLD — description]*          a pause with the content still on screen
 *   *[FULL SCREEN MOMENT: "text"]*  a full-screen statement
 *
 * plus, for a review section, `**Curveball N — Title** (links to X.Y)`
 * blocks with a scenario paragraph and a four-row moves table, and a
 * `**Closing card:**` line.
 *
 * Pure: takes the markdown as a string. No filesystem, so it runs anywhere
 * the content package does.
 */

export interface CleanBuildSection {
  /** Display number, e.g. '1.3'. */
  number: string;
  title: string;
  /** From the "~N minutes" line under the heading. */
  minutes: number;
  /** From the "~N spoken words" line under the heading. */
  spokenWords: number;
  beats: Beat[];
  curveballs: Curveball[];
  /** The `**Closing card:**` copy, where a section has one. */
  closingCard?: string;
}

/** The export escapes these three. Nothing else in the script is escaped. */
function unescape(line: string): string {
  return line.replace(/\\([[\]~])/g, '$1');
}

/** Drops one pair of wrapping straight or curly double quotes. */
function unquote(text: string): string {
  const t = text.trim();
  const pairs: Array<[string, string]> = [
    ['"', '"'],
    ['“', '”'],
  ];
  for (const [open, close] of pairs) {
    if (t.length >= 2 && t.startsWith(open) && t.endsWith(close)) return t.slice(1, -1);
  }
  return t;
}

const CUE = /^\*\[(.+)\]\*$/;
const SECTION = /^##\s+(\d+\.\d+)\s+(.+?)\s*$/;
const META = /~(\d+)\s*minutes?.*?\|\s*~(\d+)\s*spoken words/i;
const CURVEBALL = /^\*\*Curveball\s+(\d+)\s+—\s+(.+?)\*\*\s*\(links to\s+(\d+\.\d+)\)\s*$/;
const CLOSING = /^\*\*Closing card:\*\*\s*(.+)$/;
const MOVE_ROW = /^\|\s*([A-D])\.\s+(.+?)\s*\|\s*(.+?)\s*\|\s*(.*?)\s*\|\s*$/;

export function parseCleanBuild(markdown: string): CleanBuildSection[] {
  const sections: CleanBuildSection[] = [];
  let section: CleanBuildSection | undefined;
  let beat: Beat | undefined;
  let curveball: Curveball | undefined;
  let inCurveballs = false;
  /** Paragraph lines for the current beat or curveball, joined on flush. */
  let paragraphs: string[] = [];

  const nextBeatId = () => `b${(section?.beats.length ?? 0) + 1}`;

  const flushSpeech = () => {
    if (!section || paragraphs.length === 0) return;
    const text = paragraphs.join('\n\n');
    paragraphs = [];
    if (inCurveballs) {
      // The first paragraph after a curveball heading is its scenario. Prose
      // before the first heading is a note to the builder, not content.
      if (curveball && !curveball.scenario) curveball.scenario = text;
      return;
    }
    // Speech belongs to an avatar or an overlay. Anything else that is
    // followed by prose gets an implicit avatar beat rather than losing it.
    if (!beat || (beat.type !== 'avatar' && beat.type !== 'overlay')) {
      beat = { id: nextBeatId(), type: 'avatar' };
      section.beats.push(beat);
    }
    beat.speech = beat.speech ? `${beat.speech}\n\n${text}` : text;
  };

  const startBeat = (next: Beat) => {
    flushSpeech();
    beat = next;
    section!.beats.push(next);
  };

  const lines = markdown.split(/\r?\n/).map(unescape);

  for (const raw of lines) {
    const line = raw.trim();

    const heading = SECTION.exec(line);
    if (heading) {
      flushSpeech();
      section = {
        number: heading[1]!,
        title: heading[2]!,
        minutes: 0,
        spokenWords: 0,
        beats: [],
        curveballs: [],
      };
      sections.push(section);
      beat = undefined;
      curveball = undefined;
      inCurveballs = false;
      continue;
    }
    if (!section) continue;

    if (!line) {
      // A blank line ends a paragraph but not a beat.
      continue;
    }

    const meta = META.exec(line);
    if (meta && section.minutes === 0 && line.startsWith('*')) {
      section.minutes = Number(meta[1]);
      section.spokenWords = Number(meta[2]);
      continue;
    }

    if (line.startsWith('### ')) {
      flushSpeech();
      inCurveballs = /curveball/i.test(line);
      beat = undefined;
      continue;
    }

    const cue = CUE.exec(line);
    if (cue && !inCurveballs) {
      const body = cue[1]!.trim();
      // Split on the FIRST separator only. Overlay text can contain its own
      // colon or dash, and splitting on all of them would rewrite it.
      const split = /^([A-Z][A-Z ]*?)(?:\s+—\s+|:\s+)([\s\S]*)$/.exec(body);
      const label = (split ? split[1]! : body).trim().toUpperCase();
      const detail = (split ? split[2]! : '').trim();
      if (label === 'AVATAR') startBeat({ id: nextBeatId(), type: 'avatar', direction: detail || undefined });
      else if (label === 'TEXT OVERLAY') startBeat({ id: nextBeatId(), type: 'overlay', text: unquote(detail) });
      else if (label === 'BUILD LIST') startBeat({ id: nextBeatId(), type: 'buildList', direction: detail || undefined, items: [] });
      else if (label === 'HOLD') startBeat({ id: nextBeatId(), type: 'hold', text: detail || undefined });
      else if (label === 'FULL SCREEN MOMENT') startBeat({ id: nextBeatId(), type: 'moment', text: unquote(detail) });
      else throw new Error(`${section.number}: unknown cue "${body}"`);
      continue;
    }

    if (line.startsWith('- ') && !inCurveballs) {
      if (beat?.type !== 'buildList') {
        throw new Error(`${section.number}: list item outside a BUILD LIST: "${line}"`);
      }
      beat.items!.push(line.slice(2).trim());
      continue;
    }

    if (inCurveballs) {
      const head = CURVEBALL.exec(line);
      if (head) {
        flushSpeech();
        curveball = {
          id: `m${section.number.split('.')[0]}-s${section.number.split('.')[1]}-cb${head[1]}`,
          title: head[2]!.trim(),
          scenario: '',
          source: head[3]!,
          moves: [],
        };
        section.curveballs.push(curveball);
        continue;
      }
      const closing = CLOSING.exec(line);
      if (closing) {
        flushSpeech();
        section.closingCard = unquote(closing[1]!);
        continue;
      }
      if (line.startsWith('|')) {
        flushSpeech();
        const row = MOVE_ROW.exec(line);
        // Header and separator rows do not match; they carry no move.
        if (row && curveball) {
          const move: CurveballMove = {
            id: row[1]!.toLowerCase(),
            text: row[2]!.trim(),
            cost: row[3]!.trim(),
            best: row[4]!.includes('✓'),
          };
          curveball.moves.push(move);
        }
        continue;
      }
      paragraphs.push(line);
      continue;
    }

    // Plain prose: one line per paragraph in this export.
    paragraphs.push(line);
  }
  flushSpeech();
  return sections;
}
