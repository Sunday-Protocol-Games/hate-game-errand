// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  name: 'The Library',
  description:
    'You are in the Library, where a human may sit all day in winter without buying anything, and we checked this twice because we thought that we had misunderstood. Miss Ruiz is at the desk. There is a table, a printer that works, and somebody asleep in Biography. The Square is to the west, and Branch Nine is to the north.',
  snail: 'There is a snail in Large Print.',

  pencils: 'She has pencils. The form says ink. She’s sorry about the form.',
  box7: 'She puts her glasses on and looks at it for a moment. “Leave that one blank,” she says. “Everybody does. They only get upset if you put something.” She has done this for four hundred people and doesn’t sigh once.',
  box7Again: '“Blank,” says Miss Ruiz. She says it as though it were the first time.',

  answers: {
    'talk/ask *':
      'You say hello, quietly. She says hello, quietly. She asks whether there’s anything you’d like help with, and she means it, and there’s a form in your hand.',
    'take/borrow/read/look book':
      'You take out a book about a man who sails around the world alone. It’s due on the eighth. You will renew it four times.',
    'shout/sing *':
      'You open your mouth, and find that you can’t, and nobody has told you not to. We would like to know who installed this.',
    'look/try printer':
      'It prints a page. It simply prints it. Two people have come over to watch.',
    'look/attack sleeper': 'There’s a coat over him that isn’t his. It’s Miss Ruiz’s.',
    'look ruiz': 'She has a stack of other people’s envelopes, and she’s opening them first.',
  },
};
