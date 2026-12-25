// Copyright 2026 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  opening:
    'It is Tuesday, and it is one o’clock, and you are standing in your own kitchen with no memory of what you came in for, which is how all of the great ones begin.',
  letter:
    'There is a letter on the counter, and you have already opened it, which puts you ahead of nearly everybody! It says that they have not received your Form RL-2, “Confirmation That You Have Received Our Letters,” and that if it isn’t in the mail by five o’clock today they will be obliged to write to you about it. The form is here, and so was the envelope, which was in your hand a moment ago.',

  snapped:
    'That was the last whole piece of your Patience. You have Snapped, and there is something that you need to say, out loud. (COMPLAIN)',
  mustComplain:
    'You were going to, but there’s something that you need to say first, out loud, to somebody who can’t help. (COMPLAIN)',

  outOfPatience:
    'That’s all of it. You go home, lie down with your shoes on, and look at the ceiling, which has a stain on it in the shape of a slightly different ceiling. You’ll do it tomorrow.',
  fiveOClock:
    'It’s five o’clock. Across the Square, a woman in shorts unlocks the mailbox, empties it into a bag, and drives away, and she waves at everybody. You’ll do it tomorrow.',
  tuesdayAgain: (tuesdays) => (tuesdays > 2 ? 'Tuesday, again' : 'Tuesday'),
  sameKitchen: (tuesdays) =>
    'It is Tuesday, and it is one o’clock, and you are standing in your own kitchen.' +
    (tuesdays === 4 ? ' Tuesday again! We do love this one.' : ''),

  fourSteps: 'You get about four steps, and you’re wondering whether it went down.',
  checked: 'You open it again, to see that it went down. It went down.',
  theyAllDoThis: 'They all do this. In nine thousand years we have not seen one who didn’t.',
  ending: (calledMother) => [
    'It is Tuesday, and you have mailed a form.',
    'Nobody saw it, or so you believe. You stand there a moment longer than you need to, with your hand on the mailbox, and then you walk home the long way, on purpose, and the porch lights are coming on.',
    `We have been in this town for some time. We were sent to find out what you are for, and the report was due in the spring of 2009. We had the last page nearly written this afternoon, and then you ${calledMother ? 'called your mother' : 'went back to look'}, and we have had to start it again.`,
    'We have asked for an extension, and there’s a form for it, which has to be mailed, and we were wondering whether you would lend us a stamp.',
  ],

  gaveStamp: 'You have eighteen.',
  keptStamp: 'Of course. You’ll want to keep a few.',
  lastSnail: 'There is a snail on the mailbox.',
  finalScore: (points, tuesdays) =>
    `You have scored ${points.toLocaleString('en-US')} out of a possible 1,040, in ${tuesdays} ${tuesdays === 1 ? 'Tuesday' : 'Tuesdays'}.`,
  missed: (points) => `There were ${points} more. They were not on the form.`,
  nothingLeft:
    'You’ve mailed it. There’s nothing else to do today, and we have checked. (RESTART begins another Tuesday.)',

  noSuchThing: 'There isn’t one of those here, that we can see.',
  nothingSpecial: 'You look at it. It’s about what you expected.',
  notHere: 'It isn’t here. You check your pockets, where it also isn’t.',
  cannotGo:
    'You could, but you’d have to park. NORTH, SOUTH, EAST and WEST all work, and there’s a MAP.',
  shrugs: [
    'We don’t know that one, and have written it down.',
    'You start to, and then you wonder whether you left something on.',
    'A human might do that, but not on a Tuesday.',
    'You think about how you would even begin.',
    'You were about to, and then you walked into another room, in your mind, and forgot why.',
    'We looked for that in the manual. There’s a manual.',
    'You mean to. You’ve meant to for years.',
    'There’s probably a video about how to do that.',
    'Not today. Today has a form in it.',
    'You look around for somebody who would know.',
    'We asked a colleague what that means. He’s asked for an extension.',
    'You’d need the other shoes.',
  ],
};
