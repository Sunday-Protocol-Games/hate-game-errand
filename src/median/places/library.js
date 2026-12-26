// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/library.js';
import { answers, rule } from '../../engine/rules.js';

export const library = [
  rule('ask/talk pen', words.pencils),
  rule('take/borrow pen', words.pencils, (game) => !game.is('pen')),
  rule('ask/talk box7/form/help', (game) => {
    game.say(game.is('box7') ? words.box7Again : words.box7);
    game.set('box7');
    game.award('box7');
  }),
  ...answers(words.answers),
];
