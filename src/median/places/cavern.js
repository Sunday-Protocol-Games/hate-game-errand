// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/cavern.js';
import { answers, rule } from '../../engine/rules.js';
import { changePatience, spendMinutes } from '../day.js';

// Nobody who works here can be found by looking for them. They come when you touch a kayak.
const foundTamsin = (game) => game.is('tamsin');

function searchAislesForStamps(game) {
  const aisles = game.count('aisles');
  if (aisles === 1) {
    game.say(words.aisleKayaks);
  } else if (aisles === 2) {
    game.say(words.aisleFrog);
    changePatience(game, -25);
  } else {
    game.say(words.aisleKayaksAgain);
  }
  spendMinutes(game, 10);
}

function buyStamps(game) {
  if (game.is('stamps')) {
    game.say(words.stampsHave);
  } else if (!foundTamsin(game)) {
    searchAislesForStamps(game);
  } else if (!game.is('coupon')) {
    game.say(words.stampsNoCoupon);
  } else {
    game.set('stamps');
    game.say(words.stampsBought);
    game.award('stamps');
  }
}

function findHelp(game) {
  if (foundTamsin(game)) {
    game.say(words.helpHere);
    return;
  }
  game.say(words.helpGone);
  if (game.count('vest') === 1) changePatience(game, -25);
}

function moveKayak(game) {
  game.say(foundTamsin(game) ? words.kayakAgain : words.kayakFirst);
  game.set('tamsin');
}

function talk(game, command) {
  if (!foundTamsin(game)) {
    game.say(words.talkNobody);
  } else if (command.nouns.includes('coupon')) {
    game.say(words.talkCoupon);
  } else if (game.state.scored.includes('tamsin')) {
    game.say(words.talkAgain);
  } else {
    game.say(words.talkNews);
    game.award('tamsin');
  }
}

export const cavern = [
  rule('buy/ask/search/take stamps', buyStamps),
  rule('search/ask/talk help/vest', findHelp),
  rule('take/move/buy/climb kayak', moveKayak),
  rule('ask/talk *', talk),
  ...answers(words.answers),
];
