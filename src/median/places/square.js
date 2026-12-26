// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/square.js';
import { answers, rule } from '../../engine/rules.js';
import { changePatience, spendMinutes } from '../day.js';

function sitOnBench(game) {
  if (game.count('bench') === 1) {
    game.say(words.benchFirst);
    changePatience(game, 50);
    game.award('bench');
  } else {
    game.say(words.benchAgain);
  }
  spendMinutes(game, 10);
}

function mailForm(game) {
  if (!game.is('envelope')) {
    game.say(words.mailNoEnvelope);
  } else if (!game.is('signed')) {
    game.say(words.mailNoForm);
  } else if (!game.is('stamped')) {
    game.say(words.mailNoStamp);
  } else if (!game.is('sealed')) {
    game.say(words.mailNotSealed);
  } else {
    game.set('mailed');
    game.say(words.mailed);
    game.award('mailed');
  }
}

export const square = [
  rule('sit *', sitOnBench),
  rule('mail *', mailForm),
  ...answers(words.answers),
];
