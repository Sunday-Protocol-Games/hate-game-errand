// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// A whole game in one file: two rooms and a hat. Play it with `npm run example`.
//
// Copy this file to start a game of your own. It has everything the engine needs and nothing else.
// Unlike the town of Median, all of it is under the Apache License, words included.

import { answers, at, rule } from '../../src/engine/rules.js';

const rooms = {
  hall: 'You are in the hall. There is a coat stand here, and a door north to the garden.',
  garden: 'You are in the garden, under a tall pear tree. The hall is south.',
};

const look = (game) => game.say(rooms[game.state.place]);

function walkTo(place) {
  return (game) => {
    game.state.place = place;
    look(game);
  };
}

const hall = [
  rule('north *', walkTo('garden')),
  ...answers({
    'look stand': 'One coat, no hat. It was windy this morning.',
    'take coat': 'It isn’t cold. It’s your head that feels strange.',
  }),
];

const garden = [
  rule('south *', walkTo('hall')),

  // Three rules for one command. The first one whose condition holds is the one that answers.
  rule('take hat', 'You’re wearing it.', (game) => game.is('hat')),
  rule('take hat', 'You can see it now, but you can’t reach it.', (game) => !game.is('shaken')),
  rule('take hat', (game) => {
    game.set('hat');
    game.say('You pick it up off the grass and put it on. That’s better.');
    game.award('hat');
    game.say('You have won. It was a small game.');
  }),

  rule('shake tree', (game) => {
    if (game.count('shakes') === 1) {
      game.say('A pear falls on you. Something up there moved, though.');
    } else if (game.is('shaken')) {
      game.say('Leave it alone. It has done its part.');
    } else {
      game.set('shaken');
      game.say('Down comes the hat.');
    }
  }),
  ...answers({
    'look tree': 'It’s full of pears, and one hat.',
  }),
];

export default {
  verbs: [
    ['take', /^(take|get|pick up|wear)\b/],
    ['shake', /^(shake|kick|push)\b/],
    ['look', /^(look at|look|examine)\b/],
    ['north', /^(go )?(north|n)$/],
    ['south', /^(go )?(south|s)$/],
  ],
  nouns: [
    ['hat', /\bhat\b/],
    ['coat', /\bcoat\b/],
    ['stand', /\bstand\b/],
    ['tree', /\btree\b/],
  ],
  points: { hat: 1 },
  rules: [...at('hall', hall), ...at('garden', garden), rule('look', look)],
  silence: 'Say something. LOOK is a good start.',

  newState: () => ({ place: 'hall', flags: {}, counts: {}, scored: [] }),
  begin(game) {
    game.say('Your hat is gone.');
    look(game);
  },
  before: () => false,
  after: () => {},
  unknown: (game) => game.say('That doesn’t work here.'),
};
