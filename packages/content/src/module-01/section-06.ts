import type { Section } from '../types.js';

/**
 * 1.6 — Managing in the Moment
 *
 * Rebuilt in full from the Nov 2026 clean-build script, which replaced the
 * April version outright rather than patching it. No levels, no grid, no
 * named styles: the idea in plain terms — read skill and confidence, on this
 * task, right now. Don't reintroduce a framework's vocabulary here without
 * IP sign-off (see MODULE_1_CHANGE_PUNCH_LIST.md, item 17).
 */
export const section06: Section = {
  id: 'm1-s6',
  moduleNumber: 1,
  index: 6,
  number: '1.6',
  title: 'Managing in the Moment',
  subtitle: 'One style doesn’t fit all',
  durationMinutes: 4,
  spokenWordCount: 588,
  scriptStatus: 'approved-locked',
  hook: 'Treating everyone the same isn’t fair. It’s just easy.',
  keyIdea:
    'Skill and confidence shift by task, not by person. Read the dial in front of you; don’t apply a fixed label.',
  topics: ['reading the moment', 'skill vs confidence', 'task-specific support', 'autonomy vs direction'],

  /*
   * Apply: the real workplace task for this section.
   *
   * One task, not a menu. Nothing here is marked — the app cannot see whether
   * this actually happened — so it states the task precisely, says what doing
   * it well looks like, and comes back to ask.
   */
  apply: {
    id: 'm1-s6-apply',
    title: 'Read the dial for one person, on one task',
    task:
      'Pick one person and one piece of work they are doing now. Before your next check-in, answer the two questions honestly: can they do this, and do they believe they can? Then set the dial to match. Turn it up, turn it down, or, if the work is good but they keep asking, tell them specifically what is already working.',
    lookFor: [
      'The person and the task both named, because the read changes with the task',
      'Skill and confidence answered separately, not as one judgement',
      'What you changed about how you showed up, and how they responded',
    ],
    withinDays: 10,
    managerPrompt:
      'Who on your team needs a different amount of you right now than they did six months ago?',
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
        "One of the most common mistakes new managers make — and it's a costly one — is treating everyone on their team exactly the same way.\n\nSame instructions. Same amount of check-ins. Same level of independence, no matter who they're talking to or what they've asked them to do.\n\nOn the surface, that feels fair. Consistent. But it's not actually fair — it's just easy.",
    },
    {
      id: "b2",
      type: "overlay",
      text: "Managing in the Moment",
    },
    {
      id: "b3",
      type: "avatar",
      direction: "full screen",
      speech:
        "Here's what most new managers don't figure out until they've made a few costly mistakes: there's no fixed way to manage someone. It changes — task by task, week by week, sometimes conversation by conversation.\n\nThe managers who are good at this aren't running a formula. They're reading the moment in front of them and adjusting to what they see.",
    },
    {
      id: "b4",
      type: "avatar",
      direction: "full screen",
      speech:
        "So what are you actually reading? Two things, every time you hand someone work or check in on it.",
    },
    {
      id: "b5",
      type: "buildList",
      direction: "avatar steps back, items build on screen",
      items: [
        "Can they do this? — their actual skill on this specific task, right now.",
        "Do they believe they can? — their confidence, which is not the same thing as their skill.",
      ],
    },
    {
      id: "b6",
      type: "hold",
      text: "both visible briefly",
    },
    {
      id: "b7",
      type: "avatar",
      direction: "full screen",
      speech:
        "Those two questions matter more than tenure, title, or how long someone's been on your team. Skill and confidence move independently of each other — and they move by task, not by person.",
    },
    {
      id: "b8",
      type: "moment",
      text: "You're not managing a person. You're managing this person, on this task, right now.",
    },
    {
      id: "b9",
      type: "avatar",
      direction: "full screen",
      speech:
        "Picture it as a dial, not a label. On one end, someone needs a lot from you — clear direction, close check-ins, more of your time. On the other end, someone needs almost nothing from you — a clear goal and the room to run with it.\n\nMost people, on most tasks, land somewhere in the middle. And here's the part that trips people up: the same person can sit at completely different points on that dial depending on what you've just handed them.",
    },
    {
      id: "b10",
      type: "avatar",
      direction: "full screen",
      speech:
        "Let me give you a real example.\n\nMaria has been in her role for three years. She knows the process inside out. You hand her a goal and she runs — she's all the way at the autonomy end of the dial. Minimal check-ins, high trust, get out of her way.\n\nThen you ask Maria to take on a brand-new responsibility she's never touched before. Suddenly she's asking more questions, double-checking her own instincts, wanting more time with you. She didn't get worse at her job. The dial moved — because the task changed, not because Maria changed.\n\nManage her the same way you did yesterday — hands-off, high autonomy — and you'd be leaving her without something she genuinely needs right now.",
    },
    {
      id: "b11",
      type: "avatar",
      direction: "full screen",
      speech:
        "Here's what reading the dial actually looks like in the moment.",
    },
    {
      id: "b12",
      type: "buildList",
      direction: "avatar steps back, items build on screen",
      items: [
        "Turn it up — when they're new to the task, guessing, or stalling. More direction, more check-ins. Show them what good looks like.",
        "Turn it down — when they're delivering without you. A clear goal, then get out of the way.",
        "The one most managers miss — the work is good, but they keep asking you to double-check it. That's not a skill problem. Don't add instruction. Tell them specifically what's already working.",
      ],
    },
    {
      id: "b13",
      type: "hold",
      text: "all three visible briefly",
    },
    {
      id: "b14",
      type: "avatar",
      direction: "full screen",
      speech:
        "And watch for the one who's eager but untested. Confidence isn't the same as skill. Keep the dial up until the work proves it.\n\nNotice none of that is a permanent setting. It's a read on right now — for this task, with this person, today. Next month, on a different task, the dial might sit somewhere completely different.",
    },
    {
      id: "b15",
      type: "moment",
      text: "Managing well isn't picking a style. It's paying attention.",
    },
    {
      id: "b16",
      type: "avatar",
      direction: "full screen",
      speech:
        "The question to ask yourself, every time you hand off work or check in on it, is simple:",
    },
    {
      id: "b17",
      type: "overlay",
      text: "For this task, right now — what does this person actually need from me?",
      speech:
        "Answer that honestly, and you'll almost always know how to show up.",
    },
  ],

  /*
   * Section quiz, ten questions built from the Nov 2026 clean-build script
   * only, as its build rules require: no levels, no grid, no style labels.
   *
   * Ours, not the locked quiz file's — that file was not available when these
   * were written. If its revised 1.6 quiz differs, it wins and these are
   * replaced wholesale.
   */
  quiz: [
    {
      id: 'm1-s6-q1',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'Why does the section say treating everyone on your team exactly the same is a mistake?',
      options: [
        { id: 'a', text: 'It feels fair and consistent, but it is not actually fair. It is just easy.', correct: true, feedback: 'Same instructions, same check-ins and same independence for everyone ignores what each person needs on each task.' },
        { id: 'b', text: 'It makes the team too dependent on you', correct: false, feedback: 'The section does not make that argument. Its point is that identical treatment is easy rather than fair.' },
        { id: 'c', text: 'It is against most company policy', correct: false, feedback: 'Policy is not mentioned. The argument is about what each person needs.' },
        { id: 'd', text: 'It only works for very small teams', correct: false, feedback: 'Team size is not part of the argument.' },
      ],
    },
    {
      id: 'm1-s6-q2',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'According to the section, how fixed is the right way to manage someone?',
      options: [
        { id: 'a', text: 'Fixed once you have worked out their personality', correct: false, feedback: 'The section says there is no fixed way to manage someone.' },
        { id: 'b', text: 'It changes task by task, week by week, sometimes conversation by conversation', correct: true, feedback: 'Good managers are not running a formula. They read the moment in front of them and adjust.' },
        { id: 'c', text: 'It is set by their role and seniority', correct: false, feedback: 'The section says tenure and title matter less than the two things you read each time.' },
        { id: 'd', text: 'It is agreed with them in their first week', correct: false, feedback: 'Nothing is agreed once and kept. It is read again each time.' },
      ],
    },
    {
      id: 'm1-s6-q3',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'What are the two things the section says to read every time you hand someone work or check in on it?',
      options: [
        { id: 'a', text: 'Their workload and their deadline', correct: false, feedback: 'Useful, but not the two the section names.' },
        { id: 'b', text: 'Their tenure and their title', correct: false, feedback: 'The section says these matter less than the two things it names.' },
        { id: 'c', text: 'Whether they can do this task, and whether they believe they can', correct: true, feedback: 'Their actual skill on this task right now, and their confidence, which is not the same thing.' },
        { id: 'd', text: 'Their mood and their motivation', correct: false, feedback: 'Not the two the section asks you to read.' },
      ],
    },
    {
      id: 'm1-s6-q4',
      kind: 'recall',
      format: 'true_false',
      source: '1.6',
      stem: 'Someone who is confident about a task can be assumed to be skilled at it.',
      options: [
        { id: 'true', text: 'True', correct: false, feedback: 'Confidence is not the same as skill, and the two move independently of each other.' },
        { id: 'false', text: 'False', correct: true, feedback: 'Confidence is not the same as skill. Keep the dial up for someone eager but untested until the work proves it.' },
      ],
    },
    {
      id: 'm1-s6-q5',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'Complete the section’s line: “You’re not managing a person. You’re managing ___.”',
      options: [
        { id: 'a', text: 'their potential', correct: false, feedback: 'Not the line. The section ties it to the task and the moment.' },
        { id: 'b', text: 'this person, on this task, right now', correct: true, feedback: 'Skill and confidence move by task, not by person, so the read is always for this task, now.' },
        { id: 'c', text: 'a team of individuals', correct: false, feedback: 'True enough, but not the line, which is narrower: one person, one task, now.' },
        { id: 'd', text: 'the results they produce', correct: false, feedback: 'Not the line.' },
      ],
    },
    {
      id: 'm1-s6-q6',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'The section describes how much a person needs from you as a dial. What sits at each end?',
      options: [
        { id: 'a', text: 'Junior staff at one end, senior staff at the other', correct: false, feedback: 'The dial is about what someone needs on a task, not their seniority.' },
        { id: 'b', text: 'Clear direction and close check-ins at one end; a clear goal and room to run at the other', correct: true, feedback: 'Most people, on most tasks, land somewhere in the middle.' },
        { id: 'c', text: 'Praise at one end, criticism at the other', correct: false, feedback: 'The dial is about direction and independence, not feedback tone.' },
        { id: 'd', text: 'Strong performers at one end, weak performers at the other', correct: false, feedback: 'The dial is not a ranking of people. The same person can sit at either end.' },
      ],
    },
    {
      id: 'm1-s6-q7',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'Maria has run her process confidently for three years. You give her a brand-new responsibility and she starts asking more questions and double-checking her instincts. What happened?',
      options: [
        { id: 'a', text: 'She has got worse at her job', correct: false, feedback: 'The section is explicit: she did not get worse at her job.' },
        { id: 'b', text: 'The dial moved because the task changed, not because Maria changed', correct: true, feedback: 'Managing her hands-off as you did yesterday would leave her without something she needs right now.' },
        { id: 'c', text: 'She needs to be left alone until her confidence returns', correct: false, feedback: 'The section says hands-off would leave her without something she genuinely needs.' },
        { id: 'd', text: 'She was never as capable as she seemed', correct: false, feedback: 'She is still at the autonomy end on the work she has done for three years.' },
      ],
    },
    {
      id: 'm1-s6-q8',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'Someone on your team is new to a task and keeps stalling. What does the section say to do?',
      options: [
        { id: 'a', text: 'Turn the dial up: more direction, more check-ins, and show them what good looks like', correct: true, feedback: 'New to the task, guessing or stalling is when they need more from you, not less.' },
        { id: 'b', text: 'Turn the dial down and give them room to work it out', correct: false, feedback: 'That is for someone already delivering without you.' },
        { id: 'c', text: 'Tell them specifically what is already working', correct: false, feedback: 'That is the move for someone whose work is good but who lacks confidence, not someone stalling.' },
        { id: 'd', text: 'Reassign the task to someone more experienced', correct: false, feedback: 'The section does not suggest taking the work away.' },
      ],
    },
    {
      id: 'm1-s6-q9',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'The work is good, but the person keeps asking you to double-check it. What does the section call this, and what should you do?',
      options: [
        { id: 'a', text: 'A skill problem: give them more instruction', correct: false, feedback: 'The section says plainly that this is not a skill problem. More instruction is the wrong fix.' },
        { id: 'b', text: 'A confidence problem: tell them specifically what is already working', correct: true, feedback: 'The one most managers miss. Do not add instruction. Name what is already working.' },
        { id: 'c', text: 'A trust problem: stop reviewing their work entirely', correct: false, feedback: 'Withdrawing abruptly is not what the section suggests. Specific reassurance is.' },
        { id: 'd', text: 'A workload problem: give them less to do', correct: false, feedback: 'Nothing in the section points to workload here.' },
      ],
    },
    {
      id: 'm1-s6-q10',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'What question does the section say to ask yourself every time you hand off work or check in on it?',
      options: [
        { id: 'a', text: 'Has this person earned more independence yet?', correct: false, feedback: 'Close, but the section frames it around this task and right now, not what someone has earned.' },
        { id: 'b', text: 'For this task, right now, what does this person actually need from me?', correct: true, feedback: 'Answer that honestly and you will almost always know how to show up. Managing well is paying attention.' },
        { id: 'c', text: 'Am I treating everyone the same?', correct: false, feedback: 'Treating everyone the same is exactly what the section argues against.' },
        { id: 'd', text: 'Which management style is this person?', correct: false, feedback: 'The section says managing well is not picking a style. It is paying attention.' },
      ],
    },
  ],
};
