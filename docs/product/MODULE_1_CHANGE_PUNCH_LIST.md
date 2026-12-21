# New Manager Success — Module 1 Change Punch List (Nov 2026)

Nov 11, 2026 · @Tom

The app runs the April 2026 Module 1 content. These 17 changes bring it in line with the clean build script. Four filmed sections need a re-shoot, four unfilmed ones get replaced, and 1.6 must be swapped in full.

## Tracker

| # | Section | Type | Change | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | 1.6 | Replace in full | Swap in the new 1.6 script. Remove every trace of "Readiness Dial", Level 1–4 and Direct / Coach / Support / Delegate. Don't patch the old text. | Justin | Done in app. Not yet filmed. |
| 2 | 1.5 | Re-shoot | New opening line (no "strongest predictor" claim). New bridge line before the self-regulation list. Cut the closing teaser, which also removes the spoken "Situational Leadership". | Justin | Done in app. **Re-shoot pending:** the live rev78 film still opens on "strongest predictor" and ends on the teaser that names the trademarked framework. |
| 3 | 1.8 | Replace | Short recap video (\~2 min) plus three Curveball cards: scenario, four moves, cost of each, best move marked, link back to the source section. | Justin | Done in app: recap script + three Curveball cards. Recap not yet filmed; its script shows meanwhile. |
| 4 | 1.6 | Quiz | Regenerate the 10 practice questions from the new 1.6 script. Use the revised 1.6 section quiz from the locked quiz file. | Justin | Done: 10 questions written from the new script. The locked quiz file was not provided; if its revised 1.6 quiz differs, it replaces these. |
| 5 | Module quiz | Quiz | Update Q6, Q9 and Q12 to the revised versions (no Level 1–4). | Justin | **Stand-in built, pending Tom's file.** `SSMT_Module_01_Quiz_LOCKED.md` has still not been provided (the quizzes doc we have covers section quizzes only). We wrote a 15-question Module 1 quiz from the clean-build content so the module has an end: 85% to pass, unlimited retakes, answers held back until the attempt is submitted, then a review of every miss. It has no Level 1–4 language anywhere, so the Q6/Q9/Q12 concern does not apply to it. When the locked file arrives it replaces `packages/content/src/module-01/module-quiz.ts` wholesale. |
| 6 | 1.1 | Re-shoot | Cut the closing teaser. Ends: "…now you know the rules are different. / Let's keep going." | Justin | **Done.** Steve re-filmed (rev73, Dec 2026) and live for every learner. Jordan, Riley and Elena's 1.1 cuts still have the teaser; they are not played while the coach picker is off, and need re-filming before it comes back. |
| 7 | 1.2 | Re-shoot | Cut the closing teaser. Ends on "That's the shift. That's the job." | Justin | **Done.** Steve re-filmed (rev107, Dec 2026) and live for every learner. |
| 8 | 1.4 | Re-shoot | Add "Call it your two-minute reset." after the pre-game routine intro. Cut the closing teaser. | Justin | Done in app. **Re-shoot pending** (rev34). |
| 9 | 1.3 | Replace | Closing build list and culture paragraph cut; teaser cut. Ends on "…you do have to be deliberate." Re-shoot if already filmed. | Justin | Done in app. **Re-shoot pending:** filmed in two parts (rev19, rev25). |
| 10 | 1.7 | Replace | "Let's close Module 1 with this" becomes "Here's where it all comes together." "First ninety days" becomes "first few months"; "early weeks" becomes "early months". Teaser cut. | Justin | Done in app. Not yet filmed. |
| 11 | 1.5 | Text | Card subtitle becomes: "It's not IQ, expertise, or experience. It's how you handle emotions — yours and theirs." | Justin | Done. Shown as "…emotions: yours and theirs." under the em-dash rule (D7). |
| 12 | 1.6 | Text | Card subtitle becomes: "Treating everyone the same isn't fair. It's just easy." | Justin | Done. |
| 13 | All | Text | Update section durations to the real lengths (\~3–4 min; 1.8 \~2 min + cards). | Justin | Done. Durations now come from the script itself. |
| 14 | All | Text | Retire the in-app change log entries D6 and D6a–D6f; this build supersedes them. | Justin | Done. Removed from the section files; D6 marked retired in IP_PUNCH_LIST.md. |
| 15 | All | Platform | Add a "Next up" card after the Apply step. It replaces the "In our next section…" teasers cut from every script. | Justin | Done. |
| 16 | All | Platform | Transcripts must include on-screen text (build lists, overlays, full-screen moments). Today some are dropped, e.g. the question at the end of 1.6. | Justin | Done. On-screen text is set apart from narration in the transcript. |
| 17 | Module 1 | Legal | IP counsel sign-off on Module 1 as shipped, before public launch. | Tom | Not started |

Full text for every change is in the clean build script doc and the locked source files.

## How the app stays in line with the script

The script is in the repo at `docs/scripts/module-01-clean-build.md`. Every
section's beats, durations, word counts and the 1.8 Curveballs are generated
from it:

```
npm run build --workspace=@nms/content
node packages/content/scripts/import-clean-build.mjs
```

A test parses the same document and fails, naming the section, if the app and
the script ever disagree. When the script changes, replace that file and run
the importer; the test is what tells you if someone forgets.
