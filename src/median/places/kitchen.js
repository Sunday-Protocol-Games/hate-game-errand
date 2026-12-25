// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/kitchen.js';
import { answers, rule } from '../../engine/rules.js';
import { changePatience, spendMinutes } from '../day.js';
import { go } from '../movement.js';

function lookInFridge(game) {
  const looks = game.count('fridge');
  if (looks === 1) {
    game.say(words.fridgeFirst);
  } else if (looks === 2) {
    game.say(words.fridgeAgain);
    changePatience(game, -25);
  } else if (looks === 3) {
    game.say(words.fridgeEnvelope);
    game.set('envelope');
    game.award('envelope');
  } else {
    game.say(words.fridgeAfter);
  }
}

function tryPens(game) {
  game.say(words.pens);
  if (game.count('pens') === 1) changePatience(game, -25);
}

function clean(game) {
  if (game.count('clean') === 1) {
    game.say(words.cleanFirst);
    changePatience(game, 25);
  } else {
    game.say(words.cleanAgain);
  }
  spendMinutes(game, 10);
}

function findKeys(game) {
  game.say(game.is('keys') ? words.keysInPocket : words.keysFound);
  game.set('keys');
}

const withoutDotsPen = (game) => !game.is('pen');

export const kitchen = [
  rule('look/open/search fridge', lookInFridge),
  rule('try/take/look/search/borrow pen', tryPens, withoutDotsPen),
  rule('throw pen', words.throwPens, withoutDotsPen),
  rule('search/look/take keys', findKeys),
  rule('open door', (game) => go(game, 'south')),
  // The keys are in the door. Somebody who thinks of looking there has earned them.
  rule('look door', (game) => {
    if (game.is('keys')) game.say(words.door);
    else findKeys(game);
  }),
  rule('take form', (game) => {
    game.say(game.is('form') ? words.formAlready : words.formTaken);
    game.set('form');
  }),
  ...answers(words.answers),
  rule('clean *', clean),
];
