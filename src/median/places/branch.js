// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/branch.js';
import { answers, rule } from '../../engine/rules.js';
import { beKeptWaiting, changePatience, spendMinutes } from '../day.js';

function tryPen(game) {
  const tries = game.count('chained');
  game.say(words.pens[tries - 1] ?? words.pensAgain);
  if (tries === 1) changePatience(game, -25);
}

function talkToWalter(game) {
  const talks = game.count('walter');
  if (talks === 1) {
    game.say(words.walterFirst);
    spendMinutes(game, 40);
    changePatience(game, 50);
  } else if (talks === 2) {
    game.say(words.walterMore);
    spendMinutes(game, 20);
  } else {
    game.say(words.walterDone);
  }
}

export const branch = [
  rule('take/try/look/borrow/search pen', tryPen, (game) => !game.is('pen')),
  rule('wait *', (game) => {
    game.say(words.wait);
    beKeptWaiting(game, 15);
  }),
  rule('sit *', (game) => {
    game.say(words.sit);
    beKeptWaiting(game, 15);
  }),
  // "What is the boat called?" names the boat too, so this has to be asked first.
  rule('ask/talk name', words.boatName, (game, command) => !command.nouns.includes('number')),
  rule('talk/ask walter/boat', talkToWalter),
  ...answers(words.answers),
];
