// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The box says that the words are the original's, except the ones about the snail. This is the proof.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { commentary, fixes } from '../content/remaster.js';
import { Game } from '../src/engine/game.js';
import { median } from '../src/median/index.js';
import { places } from '../src/median/map.js';
import { nouns } from '../src/median/vocabulary.js';
import { formatEnhancedPatience, nextRemark, RemasteredGame } from '../src/remaster/index.js';
import { PERFECT_GAME } from './helpers.js';

const isAboutTheSnail = ({ text }) => /snail/i.test(text);

/** Sends one line to both games, and fails if they differ in anything but the snail. */
function compare(original, remaster, line) {
  const before = original.send(line);
  const after = remaster.send(line);
  const expected = before.flatMap(({ text, kind }) =>
    (fixes.get(text) ?? [text]).map((each) => ({ text: each, kind })),
  );
  assert.deepEqual(after, expected, line);
  assert.deepEqual(remaster.state, original.state, line);
  return { before, after };
}

test('the walkthrough goes the same way in both, to the last point', () => {
  const guide = readFileSync(new URL('../docs/walkthrough.txt', import.meta.url), 'utf8');
  const lines = [...guide.matchAll(/^\s*> (.+)$/gm)].map(([, line]) => line.trim());
  assert.ok(lines.length > 20);
  for (const script of [PERFECT_GAME, lines]) {
    const [original, remaster] = [new Game(median), new RemasteredGame()];
    assert.deepEqual(remaster.begin(), original.begin());
    for (const line of script) compare(original, remaster, line);
  }
});

test('there is no snail anywhere, until the end', () => {
  const game = new RemasteredGame();
  const said = PERFECT_GAME.map((line) => game.send(line));
  assert.ok(!said.slice(0, -1).flat().some(isAboutTheSnail));
  assert.equal(said.at(-1).filter(isAboutTheSnail).length, 2, 'the snail, and its ticket');
});

test('every verb on every noun, in every place, is the same in both', () => {
  const verbs = 'look at,take,open,ask,talk to,attack,give,find,read,use,go to,move,feed,complain';
  const things = ['', ...nouns.map(([noun]) => noun)];
  for (const place of Object.keys(places)) {
    for (const verb of verbs.split(',')) {
      for (const thing of things) {
        const state = () => ({ ...median.newState(), place });
        const games = [new Game(median, state()), new RemasteredGame(state())];
        const { before, after } = compare(...games, `${verb} ${thing}`);
        // Some of its answers don't say what they're about ("It is busy."), so the line counts too.
        const isChangeAllowed = thing === 'snail' || before.some(isAboutTheSnail);
        if (!isChangeAllowed) assert.deepEqual(after, before, `${place}: ${verb} ${thing}`);
      }
    }
  }
});

test('Trent says each thing once, and gets to the end', () => {
  const game = new RemasteredGame();
  const heard = [];
  const remarks = [nextRemark(game, heard)];
  for (const line of PERFECT_GAME) {
    game.send(line);
    remarks.push(nextRemark(game, heard));
  }
  const said = remarks.filter(Boolean);
  assert.equal(new Set(said).size, said.length);
  assert.equal(remarks.at(-1), `TRENT: ${commentary.deeds.ended}`);
  assert.deepEqual(Object.keys(commentary.places).sort(), Object.keys(places).sort());
});

test('Patience has been enhanced', () => {
  assert.equal(formatEnhancedPatience(475), '4.7500');
});
