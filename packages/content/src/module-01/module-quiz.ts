import type { ModuleQuiz } from '../types.js';

/**
 * The Module 1 quiz — the assessment the 1.8 closing card points to.
 *
 * Ours, written against the Nov 2026 clean-build script. The approved quiz
 * document covers the 1.1 and 1.2 section quizzes only and ends "More quizzes
 * will be added as Module 1 develops"; the locked quiz file that holds the
 * real module quiz was not available. When it arrives, it replaces this
 * wholesale.
 *
 * Shape: two questions per content section, 1.1 to 1.7, in course order, then
 * one that ties the module together. Mostly scenarios. The section quizzes
 * already test recall; this tests whether a manager can use the ideas on a
 * situation they have not seen, which is the point of passing a module.
 *
 * No question uses framework vocabulary in 1.6 territory — no levels, no
 * named styles — per the clean build and pending IP sign-off.
 */
export const module01Quiz: ModuleQuiz = {
  id: 'm1-quiz',
  moduleNumber: 1,
  title: 'Module 1 Quiz',
  passingScore: 85,
  questions: [
    /* ---- 1.1 The Invisible Promotion ---- */
    {
      id: 'm1-mq1',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.1',
      stem: 'A newly promoted manager says she is running her team exactly the way her old boss ran hers, because it worked on her. What does Module 1 say?',
      options: [
        { id: 'a', text: 'It is the safest approach until she develops a style of her own', correct: false, feedback: 'Module 1 names this as one of the three myths that get new managers in trouble.' },
        { id: 'b', text: 'Her old manager’s style was built for their context, not hers', correct: true, feedback: 'Myth #1. What worked for someone else, with a different team, is not a plan for hers.' },
        { id: 'c', text: 'It works as long as the team is the one she used to be part of', correct: false, feedback: 'A familiar team does not make someone else’s style fit. The relationships have changed too.' },
        { id: 'd', text: 'It is fine provided she asks the team for feedback on it', correct: false, feedback: 'Feedback helps, but it does not fix the underlying myth: copying a style built for another context.' },
      ],
    },
    {
      id: 'm1-mq2',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.1',
      stem: 'Module 1 calls being promoted because you were great at your job a starting point. What is it not?',
      options: [
        { id: 'a', text: 'A reason to be proud', correct: false, feedback: 'The module says the promotion is real and it matters. It is not asking you to discount it.' },
        { id: 'b', text: 'A step up in responsibility', correct: false, feedback: 'It is exactly that. The point is that the new responsibility needs new skills.' },
        { id: 'c', text: 'A sign that leadership trusts you', correct: false, feedback: 'Someone noticed your work. The module does not dispute that.' },
        { id: 'd', text: 'A finish line', correct: true, feedback: 'The skills that made you an exceptional doer are different from the ones that make an exceptional manager.' },
      ],
    },

    /* ---- 1.2 Why Being Great at Your Job Isn't Enough Anymore ---- */
    {
      id: 'm1-mq3',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.2',
      stem: 'Your team has been stuck on a problem for a day. You could solve it in ten minutes. What is the risk of just doing it?',
      options: [
        { id: 'a', text: 'You become the bottleneck, they miss the chance to learn by doing, and it signals you do not trust them', correct: true, feedback: 'The three problems of the doer trap, all at once.' },
        { id: 'b', text: 'None, as long as you explain what you did afterwards', correct: false, feedback: 'Explaining after the fact still means they watched instead of doing, and the work still ran through you.' },
        { id: 'c', text: 'It takes ten minutes away from your own work', correct: false, feedback: 'The cost the module cares about is to the team, not to your calendar.' },
        { id: 'd', text: 'The team may become too comfortable', correct: false, feedback: 'Not the risk Module 1 names. It names a bottleneck, stunted growth and a signal of distrust.' },
      ],
    },
    {
      id: 'm1-mq4',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.2',
      stem: 'In people leadership, what are you measured by?',
      options: [
        { id: 'a', text: 'What you personally produce', correct: false, feedback: 'That is task leadership, which is what you were measured by before the promotion.' },
        { id: 'b', text: 'What your team produces', correct: true, feedback: 'Your value is in what you help your team produce, not in what you produce yourself.' },
        { id: 'c', text: 'How many hours you put in', correct: false, feedback: 'Effort is not the measure Module 1 uses.' },
        { id: 'd', text: 'How much your team likes you', correct: false, feedback: 'Module 1 is clear that being liked is not the goal.' },
      ],
    },

    /* ---- 1.3 The Relationship Reset ---- */
    {
      id: 'm1-mq5',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.3',
      stem: 'You notice you go easier on one person because you used to be close friends. Which cost of approval-seeking is this?',
      options: [
        { id: 'a', text: 'Inconsistent standards: different rules for different people', correct: true, feedback: 'And favouritism is always visible, even when you think it is not.' },
        { id: 'b', text: 'The doer trap', correct: false, feedback: 'Nothing is being taken back off the team here. This is about standards.' },
        { id: 'c', text: 'Emotional contagion', correct: false, feedback: 'That is about your energy spreading to the team. This is about uneven rules.' },
        { id: 'd', text: 'No cost, if the friendship is a strong one', correct: false, feedback: 'Module 1 says the opposite: the rest of the team notices, and your credibility pays for it.' },
      ],
    },
    {
      id: 'm1-mq6',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.3',
      stem: 'According to Module 1, how is respect built?',
      options: [
        { id: 'a', text: 'By being liked first, so respect follows', correct: false, feedback: 'Liked and respected are built very differently. The goal is trusted and respected.' },
        { id: 'b', text: 'Through one strong decision early on', correct: false, feedback: 'Not one moment. Many small ones.' },
        { id: 'c', text: 'In small, repeated moments: every time you follow through, that is a deposit', correct: true, feedback: 'And every time you do not, a withdrawal. The balance is your credibility.' },
        { id: 'd', text: 'By keeping some distance from the team', correct: false, feedback: 'Module 1 says you can be warm and approachable while still holding the line.' },
      ],
    },

    /* ---- 1.4 Your Energy Sets the Tone ---- */
    {
      id: 'm1-mq7',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.4',
      stem: 'You have just had a bruising call with your own manager, and your team stand-up starts in five minutes. What does Module 1 suggest?',
      options: [
        { id: 'a', text: 'Tell the team you are in a bad mood so they do not take it personally', correct: false, feedback: 'Honest, but now they are carrying it too. Your team is not responsible for your emotional state.' },
        { id: 'b', text: 'Push through and hope it does not show', correct: false, feedback: 'It shows. Your team reads you before you say a word.' },
        { id: 'c', text: 'Run your two-minute reset: pause, name what you are carrying, decide what stays outside, set your intention', correct: true, feedback: 'Two minutes, and it changes how you show up.' },
        { id: 'd', text: 'Cancel the stand-up until you feel better', correct: false, feedback: 'Module 1 offers a two-minute reset, not avoidance.' },
      ],
    },
    {
      id: 'm1-mq8',
      kind: 'recall',
      format: 'true_false',
      source: '1.4',
      stem: 'Managing your energy means putting on a positive face even when things are not going well.',
      options: [
        { id: 'true', text: 'True', correct: false, feedback: 'Module 1 rejects this: inauthenticity erodes trust just as fast as negativity does.' },
        { id: 'false', text: 'False', correct: true, feedback: 'The ask is to be intentional, not to perform. Decide what you bring into the room.' },
      ],
    },

    /* ---- 1.5 Emotional Intelligence for New Managers ---- */
    {
      id: 'm1-mq9',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.5',
      stem: 'An employee makes a costly mistake and you feel your temper rising. What is the first thing Module 1 suggests?',
      options: [
        { id: 'a', text: 'Deal with it straight away, while it is fresh', correct: false, feedback: 'Speed is not the point. Responding rather than reacting is.' },
        { id: 'b', text: 'Ask the rest of the team who knew', correct: false, feedback: 'Not what the module suggests, and likely to spread the tension.' },
        { id: 'c', text: 'Put it in writing so it is on record', correct: false, feedback: 'That may come later. It is not the self-regulation step Module 1 starts with.' },
        { id: 'd', text: 'Create space between the moment and your response, even a few seconds', correct: true, feedback: 'Then name the emotion to yourself, and choose the response the situation needs.' },
      ],
    },
    {
      id: 'm1-mq10',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.5',
      stem: 'A team member pushes back hard on your feedback. What does empathy look like here?',
      options: [
        { id: 'a', text: 'Softening the feedback so they accept it', correct: false, feedback: 'Empathy does not change the feedback. It changes the conversation.' },
        { id: 'b', text: 'Agreeing with them to avoid conflict', correct: false, feedback: 'Module 1 is explicit that empathy is not agreeing with everyone.' },
        { id: 'c', text: 'Getting curious about what is driving their reaction, without changing the feedback', correct: true, feedback: 'What might this person be dealing with that you are not seeing?' },
        { id: 'd', text: 'Ending the conversation until they calm down', correct: false, feedback: 'Curiosity, not withdrawal, is what Module 1 describes.' },
      ],
    },

    /* ---- 1.6 Managing in the Moment ---- */
    {
      id: 'm1-mq11',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'A new hire says they are confident they can handle a client presentation they have never done before. What does Module 1 suggest?',
      options: [
        { id: 'a', text: 'Take them at their word and step back', correct: false, feedback: 'Confidence is not the same as skill. Eager but untested needs more of you, not less.' },
        { id: 'b', text: 'Give the presentation to someone more experienced', correct: false, feedback: 'Module 1 does not suggest taking the work away. It suggests adjusting how much support you give.' },
        { id: 'c', text: 'Keep the dial up until the work proves it', correct: true, feedback: 'More direction and closer check-ins for now. Turn it down once they are delivering without you.' },
        { id: 'd', text: 'Tell them specifically what is already working', correct: false, feedback: 'That is the move for good work held back by low confidence. Here the confidence is high and the skill is untested.' },
      ],
    },
    {
      id: 'm1-mq12',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.6',
      stem: 'Why does Module 1 say reading the dial is not a permanent setting?',
      options: [
        { id: 'a', text: 'Because skill and confidence move by task, so one person needs different amounts of you on different work', correct: true, feedback: 'You are managing this person, on this task, right now.' },
        { id: 'b', text: 'Because people’s personalities change over time', correct: false, feedback: 'The module is not about personality. It is about skill and confidence on a particular task.' },
        { id: 'c', text: 'Because a fair manager rotates their approach for everyone', correct: false, feedback: 'Treating everyone the same, or on a rota, is easy rather than fair.' },
        { id: 'd', text: 'Because it is reset at every performance review', correct: false, feedback: 'It is not tied to reviews. It is a read on right now, every time you hand off work.' },
      ],
    },

    /* ---- 1.7 Leading by Example and Acting Like an Owner ---- */
    {
      id: 'm1-mq13',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.7',
      stem: 'You ask everyone to follow the new handover process, then skip it yourself one busy afternoon. What does Module 1 say happens?',
      options: [
        { id: 'a', text: 'Nothing, provided you explain why', correct: false, feedback: 'Module 1 does not offer an explanation as the fix. Your team follows what you do.' },
        { id: 'b', text: 'It only matters if it becomes a habit', correct: false, feedback: 'The module gives this exact kind of example as something the team notices the first time.' },
        { id: 'c', text: 'The team assumes you had a good reason', correct: false, feedback: 'Module 1 says they notice, not that they excuse it.' },
        { id: 'd', text: 'They notice, and they follow what you do rather than what you said', correct: true, feedback: 'Credibility comes from what you say and what you do matching, and it is lost fast when they do not.' },
      ],
    },
    {
      id: 'm1-mq14',
      kind: 'recall',
      format: 'multiple_choice',
      source: '1.7',
      stem: 'Which of these is Servant Leadership as Module 1 describes it?',
      options: [
        { id: 'a', text: 'Now that you have been promoted, the team’s job is to support you', correct: false, feedback: 'Module 1 raises that instinct and reverses it.' },
        { id: 'b', text: 'Your job is to clear the path, not stand in it', correct: true, feedback: 'Remove the obstacles and give the team what they need to do their best work.' },
        { id: 'c', text: 'Protect your authority so your decisions stick', correct: false, feedback: 'Managers who spend their energy protecting authority are the ones whose teams underperform.' },
        { id: 'd', text: 'Keep information close until decisions are final', correct: false, feedback: 'Hoarding information is one of the habits Module 1 says leads to underperforming teams.' },
      ],
    },

    /* ---- The whole module ---- */
    {
      id: 'm1-mq15',
      kind: 'scenario',
      format: 'multiple_choice',
      source: '1.8',
      stem: 'A new manager is well liked, works the longest hours on the team, and personally solves every hard problem. By Module 1’s standards, what is going on?',
      options: [
        { id: 'a', text: 'They are stuck in the doer trap and managing to be liked rather than trusted', correct: true, feedback: 'Two of Module 1’s shifts missed at once, and the team pays for both.' },
        { id: 'b', text: 'They are doing well: the team likes them and the work gets done', correct: false, feedback: 'The work getting done through one person is the problem, not the proof.' },
        { id: 'c', text: 'They need better time management', correct: false, feedback: 'The hours are a symptom. The cause is doing the team’s work instead of enabling it.' },
        { id: 'd', text: 'They should ask for a bigger team', correct: false, feedback: 'More people running through one bottleneck makes it worse, not better.' },
      ],
    },
  ],
};
