// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { Game } from '../src/engine/game.js';
import { median } from '../src/median/index.js';

/** Every step that scores, in one afternoon. */
export const PERFECT_GAME = [
  'open drawer',
  'look in fridge',
  'look in fridge',
  'look in fridge',
  'go out',
  'look for keys',
  'go out',
  'open mailbox',
  'south',
  'call him Mr. Mayor',
  'south',
  'sit on bench',
  'east',
  'ask miss ruiz about box 7',
  'west',
  'call mother',
  'west',
  'ask dot for pen',
  'fill in form',
  'give pen to dot',
  'north',
  'find stamps',
  'pick up kayak',
  'buy stamps',
  'ask tamsin how she is',
  'seal envelope',
  'stamp envelope',
  'south',
  'east',
  'mail envelope',
  'open mailbox',
  'give stamp',
];

/** Sends each line, and returns what the last one printed. */
export function play(game, lines) {
  let output = [];
  for (const line of lines) output = game.send(line);
  return textOf(output);
}

export const textOf = (output) => output.map(({ text }) => text).join('\n');

/** A game that is already under way: in this place, with these flags set. */
export function gameAt(place, flags = [], from = null) {
  return new Game(median, {
    ...median.newState(),
    place,
    from,
    flags: Object.fromEntries(flags.map((flag) => [flag, true])),
  });
}

export const newGame = () => new Game(median);
