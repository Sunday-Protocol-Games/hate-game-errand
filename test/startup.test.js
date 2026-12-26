// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lastWords } from '../content/startup.js';
import { startupLines } from '../src/median/startup.js';
import { newGame, play } from './helpers.js';

const said = (pick) => startupLines(pick).map(({ text }) => text);

test('the machine is ready in less than six seconds', () => {
  const total = startupLines(0).reduce((sum, { wait }) => sum + wait, 0);
  assert.ok(total < 6000, `${total}`);
});

test('every line fits in 52 letters', () => {
  for (const text of [...said(0), ...lastWords]) assert.ok(text.length <= 52, text);
});

test('one line is different each time, and each of them can come up', () => {
  const picked = lastWords.map((_, index) => said((index + 0.5) / lastWords.length).at(-2));
  assert.deepEqual(picked, lastWords);
  assert.equal(said(1).at(-2), lastWords.at(-1));
});

test('its hints are true', () => {
  const game = newGame();
  play(game, ['look in fridge', 'look in fridge']);
  assert.ok(!game.is('envelope'));
  play(game, ['look in fridge']);
  assert.ok(game.is('envelope'), 'three looks in the fridge find the envelope');
});
