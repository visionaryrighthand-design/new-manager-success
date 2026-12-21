import type { Section } from '../types.js';

/**
 * 1.8 — Module 1 Review
 *
 * A short recap film, then three Curveballs, per the Nov 2026 clean build.
 * Both are generated from docs/scripts/module-01-clean-build.md.
 *
 * Practice here is the Curveballs, not a quiz: each is a real situation with
 * four moves and what every move costs, the best one marked and none simply
 * wrong. Nothing is scored. The module quiz the closing card points to is a
 * separate assessment and is not part of this section.
 */
export const section08: Section = {
  id: 'm1-s8',
  moduleNumber: 1,
  index: 8,
  number: '1.8',
  title: 'Module 1 Review',
  durationMinutes: 2,
  spokenWordCount: 246,
  scriptStatus: 'approved-locked',
  hook: 'Seven sections. Three scenarios. Let’s see what stuck.',
  keyIdea:
    'The best managers don’t just watch and move on. They reflect, connect the dots, and make it stick.',
  topics: ['module 1 review', 'applying the mindset shift'],

  /*
   * Apply: the real workplace task for this section.
   *
   * One task, not a menu. Nothing here is marked — the app cannot see whether
   * this actually happened — so it states the task precisely, says what doing
   * it well looks like, and comes back to ask.
   */
  apply: {
    id: 'm1-s8-apply',
    title: 'Decide the one thing, and put it in the calendar',
    task:
      'Write the single sentence you would want your team to say about how you manage, six months from now. Then pick the one change from Module 1 that gets you closest, and put it in your calendar as a recurring commitment.',
    lookFor: [
      'One sentence, in your words, about how you manage rather than what you achieve',
      'One change chosen — not a list of all seven sections',
      'A recurring slot in the calendar, with a start date that has already passed or is this week',
    ],
    withinDays: 5,
    managerPrompt:
      'What is the one thing you decided to change, and has it actually happened yet?',
  },

  // Generated from docs/scripts/module-01-clean-build.md by
  // packages/content/scripts/import-clean-build.mjs. Do not edit by hand:
  // change the script and re-run the importer.
  beats: [
    {
      id: "b1",
      type: "avatar",
      direction: "full screen, direct to camera",
      speech:
        "You've just completed Module 1. Seven sections covering the most important mindset shifts a new manager needs to make before anything else.\n\nLet's take a few minutes to pull the key ideas together — because the best managers don't just watch and move on. They reflect, connect the dots, and make it stick.",
    },
    {
      id: "b2",
      type: "overlay",
      text: "Module 1 Review — The Mindset Shift",
    },
    {
      id: "b3",
      type: "avatar",
      direction: "full screen",
      speech:
        "Here's what you covered in this module.",
    },
    {
      id: "b4",
      type: "buildList",
      direction: "avatar steps back, items build on screen",
      items: [
        "Section 1: The Invisible Promotion — most managers are promoted without preparation. That gap is real, and it's fixable.",
        "Section 2: The Doer Trap — your value as a manager is measured by your team's output, not your own.",
        "Section 3: The Relationship Reset — the goal is not to be liked. It's to be trusted and respected.",
        "Section 4: Your Energy Sets the Tone — emotional contagion is real. What you project, your team absorbs.",
        "Section 5: Emotional Intelligence — self-awareness and self-regulation are the foundation of effective leadership.",
        "Section 6: Managing in the Moment — skill and confidence shift by task, not by person. Read the dial in front of you; don't apply a fixed label.",
        "Section 7: Leading by Example — your team will not do what you say. They will do what you do.",
      ],
    },
    {
      id: "b5",
      type: "hold",
      text: "all seven visible briefly",
    },
    {
      id: "b6",
      type: "avatar",
      direction: "full screen, direct close",
      speech:
        "Next, three real situations. Nobody's going to tell you the answer first. Pick what you'd actually do — then see what each move costs.\n\nThose are the moments that define what kind of manager you're becoming. Not the easy days — the ones that test what you've learned.",
    },
  ],

  nextUp: "Complete your Module 1 quiz to lock in what you've learned — then on to Module 2.",
  // Generated from docs/scripts/module-01-clean-build.md by
  // packages/content/scripts/import-clean-build.mjs. Do not edit by hand:
  // change the script and re-run the importer.
  curveballs: [
    {
      id: "m1-s8-cb1",
      title: "The Friend on Your Team",
      source: "1.3",
      scenario:
        "You've just been promoted to manage your former team. One of your closest friends on the team keeps treating you exactly the way he always has — joking around, venting about the company, expecting the same dynamic you had as peers. What do you do?",
      moves: [
        {
          id: "a",
          text:
            "Play along for now. The dynamic will shift on its own once he sees you in the role.",
          cost:
            "It won't. Every week you wait, the reset gets harder — and when it finally comes, it looks like a reaction to something.",
          best: false,
        },
        {
          id: "b",
          text:
            "Pull back quietly. Stop the jokes, skip the lunches, and let him figure it out.",
          cost:
            "He feels dropped without knowing why, and the rest of the team watches it happen.",
          best: false,
        },
        {
          id: "c",
          text:
            "Have the conversation now, privately. Name the friendship, and be clear about what has to change at work and why.",
          cost:
            "One awkward conversation — but you have it on your terms, early, instead of after something forces it.",
          best: true,
        },
        {
          id: "d",
          text:
            "Wait until he crosses a line, then use that moment to reset things.",
          cost:
            "Your first real conversation about the new relationship becomes a correction — the hardest possible version of it.",
          best: false,
        },
      ],
    },
    {
      id: "m1-s8-cb2",
      title: "The Terrible Morning",
      source: "1.4",
      scenario:
        "You walk into work after a genuinely terrible morning. You're stressed, distracted, and already running late. Your team is at their desks. What do you do before you engage anyone?",
      moves: [
        {
          id: "a",
          text:
            "Walk straight in and get to work. Staying busy will settle you.",
          cost:
            "Your team reads you before you say a word. They'll spend the morning managing your mood instead of their work.",
          best: false,
        },
        {
          id: "b",
          text:
            "Tell the team you're having a rough morning so they don't take it personally.",
          cost:
            "Honest, but now they're carrying it too. \"Running behind — give me five\" is fine. The whole story isn't.",
          best: false,
        },
        {
          id: "c",
          text:
            "Take your two-minute reset first. Name what you're carrying, decide what stays outside, set one intention.",
          cost:
            "You're two minutes later than you already are. Nobody notices those two minutes. They'd notice the version of you that skipped them.",
          best: true,
        },
        {
          id: "d",
          text:
            "Put on a big smile and act like everything's great.",
          cost:
            "People spot performed cheerfulness fast — and it costs trust the same way visible stress does.",
          best: false,
        },
      ],
    },
    {
      id: "m1-s8-cb3",
      title: "\"Just Take a Quick Look\"",
      source: "1.6",
      scenario:
        "Your most reliable person turns in strong work — but keeps asking you to \"just take a quick look before it goes out.\" This is the third time this week. What do you do?",
      moves: [
        {
          id: "a",
          text:
            "Keep reviewing. It's quick, and it catches mistakes.",
          cost:
            "You become the bottleneck — and every review quietly confirms her doubt.",
          best: false,
        },
        {
          id: "b",
          text:
            "Tell her, \"You don't need me to check this anymore.\"",
          cost:
            "Kind, but generic. Reassurance without evidence doesn't stick — she'll be back next week.",
          best: false,
        },
        {
          id: "c",
          text:
            "Review it once more, tell her exactly what's already strong, and agree the next one goes out without you.",
          cost:
            "One more review — but it's the last one. Skill was never the problem; confidence was, and specifics build it.",
          best: true,
        },
        {
          id: "d",
          text:
            "Stop answering so she's forced to trust herself.",
          cost:
            "It feels like abandonment, and her confidence drops further.",
          best: false,
        },
      ],
    },
  ],

  scriptDeviations: [
    {
      ref: 'D7',
      original: 'Em dashes throughout the approved script, e.g. "your old manager\u2019s style was built for their context \u2014 not yours."',
      shipped: 'The same words with the dash replaced by a comma, colon, or full stop as the sentence requires.',
      reason:
        'The em dash now reads as a marker of machine-written copy, and this product is sold on a human having done the job. Punctuation only: not one word changed, so the recorded voiceover still matches every card.',
      severity: 'editorial',
      needsSignoffFrom: 'Course author',
    },
  ],

  /* No section quiz: the Curveballs above are this section’s practice. */
  quiz: [],
};
