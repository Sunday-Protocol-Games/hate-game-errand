// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/dots.js';
import { answers, rule } from '../../engine/rules.js';
import { changePatience, spendMinutes } from '../day.js';

function eatPie(game) {
  if (game.count('pie') === 1) {
    game.say(words.pieFirst);
    changePatience(game, 50);
  } else {
    game.say(words.pieAgain);
  }
}

function askForPen(game, command) {
  // "Can I take the pen?" is a question, and gets the answer to one.
  const isGrabbing = command.verb === 'take' && !/borrow|ask/.test(command.text);

  if (game.is('pen')) {
    game.say(words.penHave);
  } else if (isGrabbing) {
    game.say(words.penTake);
  } else if (!game.is('called')) {
    game.set('refused');
    game.say(words.penRefused);
  } else {
    game.set('pen');
    game.say(words.penLent);
    spendMinutes(game, 5);
    game.award('pen');
  }
}

function returnPen(game) {
  if (!game.is('pen')) {
    game.say(words.returnNoPen);
  } else if (!game.is('signed')) {
    game.say(words.returnTooSoon);
  } else {
    game.set('pen', false);
    game.set('returned');
    game.say(words.returned);
  }
}

export const dots = [
  rule('eat/order/buy/take pie', eatPie),
  rule('ask/borrow/take/search/buy pen', askForPen),
  rule('give pen', returnPen),
  ...answers(words.answers),
  rule('talk/ask *', (game) => {
    game.say(game.is('called') ? words.dotAfterCall : words.dotBeforeCall);
  }),
];
