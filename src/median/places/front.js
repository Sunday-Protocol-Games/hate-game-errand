// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../../content/places/front.js';
import { answers, rule } from '../../engine/rules.js';

function checkMailbox(game) {
  if (game.is('coupon')) {
    game.say(words.mailboxEmpty);
    return;
  }
  game.set('coupon');
  game.say(words.mailboxCoupon);
  game.award('coupon');
}

export const front = [
  rule('open/look/take/read/search mailbox', checkMailbox),
  ...answers(words.answers),
];
