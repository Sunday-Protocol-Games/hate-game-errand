// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export const silence = 'You say nothing, and it goes very well.';

export default {
  phone:
    'You look at your phone. You put it away. You take it out, because you hadn’t looked at the time. Five minutes have gone by.',
  map: 'You are where the stars are. Everything is ten minutes away.',
  sleep:
    'You lie down for twenty minutes. It’s two hours later, and there’s a pattern on your face.',
  wait: 'Ten minutes go by. You were going to do something with them.',
  time: 'You look at your phone, and see a message, and read it, and put the phone away. Then you look at the time.',
  tryPen: 'It writes. You draw a small circle, and then another, just because you can.',
  callNobody:
    'You scroll past eleven people whom you’ve been meaning to call. One of them is your mother.',

  score: (points, patience, hasStamps) =>
    `You have ${points} points out of a possible 1,040, and ${patience} Patience.` +
    (hasStamps ? ' You also have stamps.' : ''),

  complaints: {
    square:
      'You tell the mailbox that you only wanted to do one thing today. It has heard this before, and takes it well.',
    pond: 'You tell the Goose about your week. It listens to the end. This is the most frightening thing that it has done.',
    branch:
      'You tell Walter. “Well,” says Walter, “there it is.” You feel understood, and couldn’t say by what.',
    elsewhere: 'You tell the snail.',
  },
  complained: 'It gives nothing back. The rules are clear on this, and humans do it anyway.',

  inventory: {
    sentence: (items) => `You have ${items}.`,
    items: {
      pockets: 'your keys, your phone and your wallet',
      pocketsNoKeys: 'your phone and your wallet, and not your keys',
      coupon: 'a coupon',
      form: 'the form',
      formSigned: 'the form, filled in',
      envelope: 'the envelope',
      envelopeStamped: 'the envelope, with a stamp on it',
      envelopeSealed: 'the envelope, sealed, with the form in it',
      envelopeReady: 'the envelope, sealed and stamped, with the form in it',
      pen: 'Dot’s pen',
      stamps: 'twenty stamps',
      stampsLeft: 'nineteen stamps',
    },
  },

  answers: {
    'shortway/longway *': 'There’s only the one way here, and you’re on it.',
    'look tower':
      'It says MEDIAN, and there’s a heart under it, and “Linda.” You’ve lived here for six years and have never asked.',
    'look snail': 'It is a snail.',
    'talk snail': 'You say hello to the snail.',
    'ask snail': '“What snail?”',
    'take/feed/move/give snail': 'It is busy.',
    'attack snail': 'You wouldn’t.',
    'look keys/wallet': 'Keys, phone, wallet. You look at all three, since you’re there.',
    'throw *': 'You might need it. You’ve needed things before.',
    'attack *': 'You don’t. You think of something to say, and will have it ready by Thursday.',
    'swear *': 'We didn’t know that one! How do you spell it?',
    'sing *': 'You sing the part that you know. It’s four words, and you do them again.',
    'dance *': 'You check that you’re alone. You aren’t, but we would never say.',
    'quit *': 'You may stop whenever you like. It’ll be Tuesday when you come back.',
    'apologize *': 'You’re sorry. Nobody was upset, and now everybody says that it’s fine.',
    'yes *': 'Yes! We think so too.',
    'who *': 'We’re nobody. Please go on. You’re doing wonderfully.',
    'pray *': 'You close your eyes for a moment. We looked away, out of politeness.',
    'pet *': 'You pat it, once. It’s hard to say which of you that was for.',
    'no *': 'No. That’s fair.',
    'think *': 'You think about it, and then about something that you said in 2011.',
    'shout *': 'You say it a bit louder than you meant to, and pretend to have been on the phone.',
    'mail *': 'There’s a mailbox for that. It’s in the Square, on the corner.',
    'talk/ask *': 'You say it out loud. Nobody was there. You nod, as if they had been.',
    'sit *': 'You sit down for a moment. You make the noise.',
    'stand *': 'You stand up. You make the noise.',
    'help *':
      'Try saying what a person would do: LOOK, GO SOUTH, OPEN THE DRAWER, ASK DOT ABOUT THE PIE. MAP shows the town, INVENTORY shows what you have, and HINT gives a hint. RESTART starts again. Nobody can get hurt, and you can’t break it.',
  },
};
