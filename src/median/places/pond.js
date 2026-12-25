// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/pond.js';
import { answers, rule } from '../../engine/rules.js';
import { changePatience, isOutOfPatience } from '../day.js';
import { arrive } from '../movement.js';

const otherSide = (game) => (game.state.from === 'cavern' ? 'front' : 'cavern');

function takeShortWay(game) {
  game.say(words.shortWay);
  changePatience(game, -100);
  if (!isOutOfPatience(game)) arrive(game, otherSide(game), 10);
}

export const pond = [
  rule('longway *', (game) => {
    game.say(words.longWay);
    arrive(game, otherSide(game), 20);
  }),
  rule('shortway *', takeShortWay),
  rule('go goose', takeShortWay),
  // As quick as the short way, and free. No hint mentions it.
  rule('apologize *', (game) => {
    game.say(words.apology);
    arrive(game, otherSide(game), 10);
  }),
  rule('feed/give *', (game) => {
    game.say(game.is('coupon') ? words.feedCoupon : words.feedNothing);
  }),
  ...answers(words.answers),
];
