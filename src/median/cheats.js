// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../content/cheats.js';
import { rule } from '../engine/rules.js';
import { restorePatience, takeBackAnHour } from './day.js';

// A cheat is a rule like any other. What makes it a cheat is that no suggestion or hint mentions it.

function cheat(phrase, effect) {
  return rule(phrase, (game) => {
    game.set('cheated');
    effect(game);
  });
}

export const cheats = [
  cheat('extension', (game) => {
    if (game.count('extension') === 1) {
      game.say(words.extension);
      takeBackAnHour(game);
    } else {
      game.say(words.extensionAgain);
    }
  }),
  cheat('sickday', (game) => {
    game.say(words.sickDay);
    restorePatience(game);
  }),
  // No points for these stamps. Points are for the ones you stood in an aisle for.
  cheat('infinitestamps', (game) => {
    game.say(words.infiniteStamps);
    game.set('stamps');
  }),
  cheat('invincible', (game) => game.say(words.invincible)),
  cheat('teleport', (game) => game.say(words.teleport)),
  rule('cheat *', words.cheat),
];
