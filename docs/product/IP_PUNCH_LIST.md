# IP punch list

**Status: needs legal review before public launch. Not blocking the pilot.**

This tracks third-party marks and frameworks that appear — or nearly appear —
in course content. Items D4 and D5 were raised by the August 2026 Expanded
Module & Section Outline. D6 is new, found while building Module 1, and is the
only one that affects content shipping today.

Nothing here is legal advice. It is a build-side inventory so counsel can make
decisions quickly instead of reading twelve modules cold.

---

## D6, D6a–D6f — framework terms in Module 1.6 · **RETIRED · superseded by the Nov 2026 clean build**

The April 2026 script named section 1.6 after a trademarked situational
framework and taught it as four numbered levels with four named response
styles. D6 through D6f recorded the stopgap: a retitle, an original model
name, and the knock-on edits in 1.5's teaser and 1.8's recap.

The Nov 2026 clean-build script (`docs/scripts/module-01-clean-build.md`)
replaces 1.6 in full. It has no levels, no grid and no named styles — just
the idea in plain terms: read skill and confidence, on this task, right now.
The 1.5 teaser and the old 1.8 recap line are gone from the script too. So
there is nothing left for these deviations to describe, and their records
are removed from the section files rather than kept as history. The
analysis that led here is in git, at any commit before this one.

**Still open, and not ours to close:** IP counsel sign-off on Module 1 as
shipped, before public launch — item 17 in `MODULE_1_CHANGE_PUNCH_LIST.md`.
**Standing rule:** don't reintroduce a framework's vocabulary into 1.6 —
levels, quadrants, named styles — without that sign-off.

## D5 — The feedback model in Module 4 · **OPEN · not yet scripted**

Raised in the outline. The core model — describe the situation, the specific
observed behaviour, and its impact — must be built and named originally. Do not
use "SBI" or "Situation-Behavior-Impact" on screen; it is a trademark of the
Center for Creative Leadership.

The underlying three-part structure is not protectable and is widely taught. It
is the *name and the acronym* that need to be original. Name it before drafting
4.2 — retrofitting a name into locked scripts is what created D6.

**Suggested approach:** name it in plain, original terms, the way the Nov 2026
1.6 describes "the dial" without a branded model behind it, so the course's own
vocabulary compounds. Module 3.2 already cross-references the dial;
a consistent naming system makes the whole programme feel authored rather than
assembled.

---

## D4 — "Radical Candor" framing in Module 9 · **OPEN · not yet scripted**

Raised in the outline. Module 9 is the likely home for "care personally /
challenge directly" tone framing. Radical Candor® is a registered trademark
(Kim Scott / Radical Candor, Inc.). Build under an original name before
drafting.

Note the same distinction as D5: the *idea* that good feedback requires both
genuine care and real directness is not owned by anyone. The two-axis framing
and the phrase are. Teach the idea, name it yourself, and do not reproduce the
quadrant diagram.

---

## Cleared — reviewed, no action

**"Emotional Intelligence" and its four components (Section 1.5).** Descriptive
term in general use. The four components named are the widely published Goleman
groupings, described here in original wording rather than quoted, with no
framework diagram or proprietary assessment reproduced. Ships as written.

**"Servant Leadership" (Section 1.7).** Descriptive concept in general use
(Greenleaf, 1970). Ships as written.

**"Emotional contagion" (Section 1.4).** Scientific term of art, not a brand.

---

## Standing rules for scripts 2–12

1. **Name frameworks before drafting, not after.** D6 exists only because a
   framework got named in a locked script and the name had to come back out.
2. **On-screen text is the highest-exposure surface.** A term spoken once in
   narration is a smaller problem than the same term set 200px tall in a
   `[TEXT OVERLAY]`. Check overlays first.
3. **Teach the idea, own the name.** Frameworks in this field are almost never
   protectable as ideas. What is protected is the branded name, the acronym,
   and the diagram. All three are avoidable without losing any teaching value.
4. **Record every deviation.** If content has to change after a script locks,
   add a `ScriptDeviation` entry. "Locked" means nothing if changes are silent.

---

## How to check the current state

```bash
npm run report:ip -w @nms/content        # every deviation, with sign-off owner
npm test --workspace=@nms/core           # asserts flagged terms are absent
```


---

## Content additions

The counterpart to the deviations above: copy that is **in the product but not
in the approved April script**. Nothing reaches a learner that is not in one
list or the other.

All of these ship as `proposed`. A test asserts that — approving one should be
a deliberate edit, not a default.

| Ref | Section | Where | What | Why |
|---|---|---|---|---|
| A1 | 1.1 | after b2 | Gut Check: *"How much management training did you get before your first day?"* | Four passive cards before the first input. Also makes the learner state the Section's premise before the script argues it |
| A2 | 1.1 | after b9 | Gut Check: *"Think of a manager you left, or nearly left. What tipped it?"* | Six passive cards in the back half. Turns "employees quit managers" into the learner's own memory rather than an assertion |
| A3 | 1.5 | after b3 | Gut Check: *"How long between feeling frustration and showing it?"* | Nine passive cards and 2m25 before the Curveball — the worst stretch in Module 1 |
| A4 | 1.5 | after b6 | Gut Check: *"Which of the four is hardest for you right now?"* | Makes b7 land as an answer: the script says focus on self-regulation, and this is where the learner has just said whether they agree |

```bash
npm run report:cadence -w @nms/content   # what these are fixing, measured
```

**Still to do.** Sections 1.2, 1.3, 1.4, 1.6 and 1.7 each still run over ninety
seconds with no input; 1.3 is the worst at 2m36. That list is pinned in the
test suite, so a Section cannot quietly join it and fixing one forces the list to
be updated.


---

## Quiz coverage

The approved quiz document (`SSMT Quizzes – Module 1`) specifies **ten
four-option questions per section**, and from 1.2 onward two of them are review
from earlier sections. Sections **1.1 and 1.2 are written**; the document ends
"More quizzes will be added as Module 1 develops."

| Section | Status |
|---|---|
| 1.1 | Ten approved questions, shipped verbatim |
| 1.2 | Ten approved questions, shipped verbatim |
| 1.3 – 1.8 | Placeholder questions written for the build. Replace when the document is extended |

### D8 — the five-question form for 1.1 · **CLOSED · ten governs**

A five-question quiz for 1.1 — three multiple choice then two true/false — was
supplied as "the locked quiz standard" alongside the final video, and shipped
briefly in place of the approved ten. It has been **withdrawn**: ten
four-option questions per section is the standard, and 1.1 carries the
approved ten again.

What the episode left behind, deliberately:

- The schema still understands `format: 'true_false'`, and the validator
  expects two options for it rather than four. Nothing in Module 1 uses it.
  A test keeps the path honest so it does not rot before the next quiz needs
  it.
- Section quizzes are **ungated practice** — no pass mark, no lockout,
  unlimited retakes — which came from the same hand-off and is unaffected by
  the question count. The 85% bar remains the module quiz's alone.

One thing worth knowing if a short quiz is ever revisited: the question it
asked about why employees leave was answerable only from the full-screen
moment at beat b9, *"Employees don't quit companies. They quit managers."* —
not from the spoken transcript. Questions drawn from on-screen text rather
than narration break silently when a cut changes.

The stems and options are the document's. The per-option **feedback is ours** —
the document specifies only which letter is correct, and a quiz with no
explanation of a wrong answer tests rather than teaches. A test asserts every
option has feedback.

**One thing to check with the author.** Section 1.2, question 8 is labelled
"From Section 1.1: What is emotional contagion?" — emotional contagion is
section **1.4**, not 1.1. The question ships as written and is tagged to 1.4 so
the review-question logic is right; the label in the source document is what
needs correcting.

A test pins the list of sections still on placeholders, so one cannot quietly
join it and filling one in forces the list to be edited.
