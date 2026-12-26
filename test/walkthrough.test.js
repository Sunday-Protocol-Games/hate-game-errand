// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// A guide that is wrong is worse than none, so this plays the game exactly as docs/walkthrough.txt
// says, and compares the clock, the Patience and the score that it promises after every line.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { formatPatience, formatTime } from '../src/median/day.js';
import { newGame } from './helpers.js';

const guide = readFileSync(new URL('../docs/walkthrough.txt', import.meta.url), 'utf8');
const STEP = /^ +> (?<line>.+?) {2,}(?<time>\d:\d\d) +(?<patience>\d\.\d\d) +(?<score>\d+)$/;

test('the walkthrough is right about every step, and wins with every point', () => {
  const game = newGame();
  const lines = guide.split('\n').filter((line) => /^ +> /.test(line));
  for (const line of lines) {
    const step = line.match(STEP)?.groups;
    assert.ok(step, `can't be read: ${line}`);
    game.send(step.line);
    const { minutes, patience } = game.state;
    assert.deepEqual(
      [formatTime(minutes), formatPatience(patience), String(game.score)],
      [step.time, step.patience, step.score],
      step.line,
    );
  }
  game.send('yes');
  assert.ok(game.is('ended'));
  assert.equal(game.score, 1040);
});

test('the walkthrough is plain text, 79 columns wide', () => {
  for (const line of guide.split('\n')) {
    assert.ok(line.length <= 79, line);
    assert.match(line, /^[ -~]*$/);
  }
});
