// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/townhall.js';
import { answers, rule } from '../../engine/rules.js';

export const townhall = [
  rule('mayor *', (game) => {
    game.say(game.count('mayor') === 1 ? words.mayorFirst : words.mayorAgain);
    game.award('mayor');
  }),
  ...answers(words.answers),
  rule('talk/ask *', (game) => {
    game.say(game.count('hal') === 1 ? words.halFirst : words.halAgain);
  }),
];
