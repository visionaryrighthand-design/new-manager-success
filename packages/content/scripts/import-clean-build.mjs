#!/usr/bin/env node
/**
 * Regenerates each Module 1 section's beats from the clean-build script.
 *
 *   npm run build --workspace=@nms/content
 *   node packages/content/scripts/import-clean-build.mjs
 *
 * Writes, per section file: `beats`, `durationMinutes`, `spokenWordCount`,
 * and — for a section whose script has them — `curveballs` and `nextUp`.
 * Everything else in a section file (quiz, Apply task, films, hooks) is ours
 * and is left alone.
 *
 * Run it whenever the script changes. The content tests parse the same
 * document and fail if the section files disagree with it, so forgetting to
 * run this is caught rather than shipped.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCleanBuild } from '../dist/clean-build.js';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../..');
const scriptPath = resolve(repo, 'docs/scripts/module-01-clean-build.md');
const sections = parseCleanBuild(readFileSync(scriptPath, 'utf8'));

const q = (value) => JSON.stringify(value);

function beatLiteral(beat) {
  const lines = [`    {`, `      id: ${q(beat.id)},`, `      type: ${q(beat.type)},`];
  if (beat.direction) lines.push(`      direction: ${q(beat.direction)},`);
  if (beat.text) lines.push(`      text: ${q(beat.text)},`);
  if (beat.speech) lines.push(`      speech:`, `        ${q(beat.speech)},`);
  if (beat.items) {
    lines.push(`      items: [`);
    for (const item of beat.items) lines.push(`        ${q(item)},`);
    lines.push(`      ],`);
  }
  lines.push(`    },`);
  return lines.join('\n');
}

function curveballLiteral(cb) {
  const moves = cb.moves
    .map(
      (m) =>
        `        {\n          id: ${q(m.id)},\n          text:\n            ${q(m.text)},\n          cost:\n            ${q(m.cost)},\n          best: ${m.best},\n        },`,
    )
    .join('\n');
  return [
    `    {`,
    `      id: ${q(cb.id)},`,
    `      title: ${q(cb.title)},`,
    `      source: ${q(cb.source)},`,
    `      scenario:`,
    `        ${q(cb.scenario)},`,
    `      moves: [`,
    moves,
    `      ],`,
    `    },`,
  ].join('\n');
}

const GENERATED =
  '  // Generated from docs/scripts/module-01-clean-build.md by\n' +
  '  // packages/content/scripts/import-clean-build.mjs. Do not edit by hand:\n' +
  '  // change the script and re-run the importer.';

/** Replaces the 2-space-indented array property `name: [ ... ],`. */
function replaceArray(source, name, body) {
  const lines = source.split('\n');
  const start = lines.findIndex((l) => l === `  ${name}: [`);
  if (start === -1) return undefined;
  let end = start + 1;
  while (end < lines.length && lines[end] !== '  ],') end += 1;
  if (end >= lines.length) throw new Error(`unterminated ${name} array`);
  // Drop a generated-marker comment directly above, so re-runs do not stack them.
  let from = start;
  while (from > 0 && lines[from - 1].startsWith('  // ')) from -= 1;
  return [...lines.slice(0, from), GENERATED, `  ${name}: [`, body, '  ],', ...lines.slice(end + 1)].join('\n');
}

/** Removes a 2-space-indented property, its doc comment, and a template literal value. */
function removeTemplateProperty(source, name) {
  const lines = source.split('\n');
  const start = lines.findIndex((l) => l.startsWith(`  ${name}: \``));
  if (start === -1) return source;
  let end = start;
  while (end < lines.length && !lines[end].endsWith('`,')) end += 1;
  let from = start;
  if (lines[from - 1]?.trim() === '*/') {
    while (from > 0 && !lines[from - 1].trim().startsWith('/**')) from -= 1;
    from -= 1;
  }
  return [...lines.slice(0, from), ...lines.slice(end + 1)].join('\n');
}

for (const section of sections) {
  const [, index] = section.number.split('.');
  const file = resolve(repo, `packages/content/src/module-01/section-0${index}.ts`);
  let source = readFileSync(file, 'utf8');

  source = source.replace(/^ {2}durationMinutes: \d+,$/m, `  durationMinutes: ${section.minutes},`);
  source = source.replace(/^ {2}spokenWordCount: \d+,$/m, `  spokenWordCount: ${section.spokenWords},`);

  const replaced = replaceArray(source, 'beats', section.beats.map(beatLiteral).join('\n'));
  if (!replaced) throw new Error(`${section.number}: no beats array found in ${file}`);
  source = replaced;

  // The stored transcript is retired: it is assembled from the beats now.
  source = removeTemplateProperty(source, 'transcript');

  if (section.curveballs.length > 0) {
    const body = section.curveballs.map(curveballLiteral).join('\n');
    const withCurveballs = replaceArray(source, 'curveballs', body);
    if (withCurveballs) {
      source = withCurveballs;
    } else {
      // First import: place them straight after the beats.
      const marker = '\n  ],\n';
      const beatsAt = source.indexOf('  beats: [');
      const afterBeats = source.indexOf(marker, beatsAt) + marker.length;
      source = `${source.slice(0, afterBeats)}\n${GENERATED}\n  curveballs: [\n${body}\n  ],\n${source.slice(afterBeats)}`;
    }
  }

  if (section.closingCard) {
    const literal = `  nextUp: ${q(section.closingCard)},`;
    source = /^ {2}nextUp: .*,$/m.test(source)
      ? source.replace(/^ {2}nextUp: .*,$/m, literal)
      : // Above the generated marker, so re-runs find the marker directly
        // over `curveballs` and replace it instead of stacking another.
        source.replace(`${GENERATED}\n  curveballs: [`, `${literal}\n${GENERATED}\n  curveballs: [`);
  }

  writeFileSync(file, source);
  console.log(
    `${section.number}: ${section.beats.length} beats, ${section.minutes} min, ${section.spokenWords} words` +
      (section.curveballs.length ? `, ${section.curveballs.length} curveballs` : ''),
  );
}
