// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  name: 'The Square',
  description:
    'You are in the Square. There are four benches in memory of four people, a cannon that was captured from somebody, and a fountain that a committee has been deciding about since 1988. On the corner is the mailbox, with a sign on it that says that the mail is collected at five. Town Hall is to the north, the Library is to the east, and Dot’s is to the west.',
  snail: 'There is a snail on the cannon.',

  benchFirst:
    'You sit for ten minutes. A man sits down at the other end, and says that it’s supposed to rain, and you say that you heard that. Then neither of you says anything, and it’s the best conversation either of you has had all week.',
  benchAgain: 'You sit for another ten minutes. It hasn’t rained.',

  mailNoEnvelope:
    'You get as far as opening the mailbox. The envelope was in your hand a moment ago.',
  mailNoForm:
    'It’s an envelope with nothing in it. You have done this once before, and they wrote to you about it.',
  mailNoStamp:
    'You have it halfway in when you see the corner where the stamp goes. You take it back out very slowly, as if it might go off.',
  mailNotSealed: 'The flap is open, and the form is looking out at you. You ought to seal it.',
  mailed:
    'You put it in, and let go, which takes a little longer than it should, and close the mailbox.',

  answers: {
    'look/read sign':
      'The mail is collected at five. Somebody has written “ish” after it, and somebody else has crossed that out.',
    'drink *': 'It isn’t running. It hasn’t been running since before you were thirsty.',
    'climb/sit cannon': 'You are a grown adult. You look around first.',
    'look cannon':
      'It was captured from somebody. The plaque says who, but it’s been read so often that it doesn’t anymore.',
    'look/take fountain/coins':
      'It isn’t running. There are coins in it all the same, and nobody has taken them.',
    'look/read bench': '“In memory of Ed, who hated this bench.”',
    'open/look mailbox':
      'It’s empty, as far as you can tell, which is as far as your elbow. The mail is collected at five.',
  },
};
