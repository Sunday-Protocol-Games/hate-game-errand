// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hints } from '../content/hints.js';
import { formatPatience, formatTime, beKeptWaiting } from '../src/median/day.js';
import { nextStep } from '../src/median/hints.js';
import { drawMap, places } from '../src/median/map.js';
import { points } from '../src/median/points.js';
import { suggest } from '../src/median/suggestions.js';
import { Game } from '../src/engine/game.js';
import { median } from '../src/median/index.js';
import { gameAt, newGame, PERFECT_GAME, play } from './helpers.js';

test('the points add up to 1,040', () => {
  const total = Object.values(points).reduce((sum, value) => sum + value, 0);
  assert.equal(total, 1040);
});

test('every point can be had in one Tuesday', () => {
  const game = newGame();
  const ending = play(game, PERFECT_GAME);
  assert.ok(game.is('ended'));
  assert.equal(game.score, 1040);
  assert.match(ending, /1,040 out of a possible 1,040, in 1 Tuesday\./);
});

test('without the kindnesses it is 990, and the game mentions it', () => {
  const game = newGame();
  const ending = play(
    game,
    PERFECT_GAME.filter((line) => !/mayor|bench|tamsin/i.test(line)),
  );
  assert.equal(game.score, 990);
  assert.match(ending, /There were 50 more\./);
});

test('it can be won by tapping alone', () => {
  const game = newGame();
  const simplify = (line) => line.toLowerCase().replace(/^go /, '');
  for (const line of PERFECT_GAME) {
    const offered = suggest(game).map(simplify);
    assert.ok(offered.includes(simplify(line)), `"${line}" isn't among: ${offered}`);
    game.send(line);
  }
  assert.ok(game.is('ended'));
});

test('every step on the way has its three hints', () => {
  const game = newGame();
  for (const line of PERFECT_GAME) {
    assert.equal(hints[nextStep(game)]?.length, 3, nextStep(game));
    game.send(line);
  }
});

test('nothing can be done out of order', () => {
  const game = newGame();
  play(game, ['look for keys', 'out', 'south', 'south', 'mail envelope']);
  assert.ok(!game.is('mailed'));

  play(game, ['west', 'ask dot for pen']);
  assert.ok(!game.is('pen'), 'Dot wants to hear about your mother first');

  play(game, ['fill in form', 'seal envelope', 'stamp envelope']);
  assert.ok(!game.is('signed') && !game.is('sealed') && !game.is('stamped'));

  assert.match(play(game, ['north', 'pick up kayak', 'buy stamps']), /coupon/);
  assert.ok(!game.is('stamps'));
});

test('being kept waiting costs what the rulebook says it does', () => {
  const game = newGame();
  const patience = Array.from({ length: 6 }, () => {
    beKeptWaiting(game, 0);
    return formatPatience(game.state.patience);
  });
  assert.deepEqual(patience, ['4.75', '4.51', '4.28', '4.07', '3.87', '3.68']);
});

test('at five o’clock it is Tuesday again', () => {
  const game = newGame();
  assert.match(play(game, ['sleep', 'sleep']), /woman in shorts/);
  assert.equal(game.state.tuesdays, 2);
  assert.equal(formatTime(game.state.minutes), '1:00');
  assert.equal(game.score, 0);
});

test('with less than one Patience left you Snap, and can only complain', () => {
  const game = gameAt('pond', ['keys', 'form'], 'front');
  game.state.patience = 120;
  play(game, ['short way']);
  assert.ok(game.is('snapped'));

  assert.match(play(game, ['south']), /COMPLAIN/);
  assert.equal(game.state.place, 'cavern', 'you stay where you are');

  play(game, ['complain']);
  assert.ok(!game.is('snapped'));
});

test('with no Patience left it is Tuesday again', () => {
  const game = gameAt('pond', ['keys', 'form'], 'front');
  game.state.patience = 100;
  play(game, ['short way']);
  assert.equal(game.state.tuesdays, 2);
  assert.equal(game.state.place, 'kitchen');
});

test('there are three ways past the Goose, and one way back', () => {
  const ways = [
    { line: 'long way', minutes: 20, patience: 500 },
    { line: 'short way', minutes: 10, patience: 400 },
    { line: 'apologize to goose', minutes: 10, patience: 500 },
  ];
  for (const { line, minutes, patience } of ways) {
    const game = gameAt('pond', ['keys', 'form'], 'front');
    const start = game.state.minutes;
    play(game, [line]);
    assert.equal(game.state.place, 'cavern', line);
    assert.equal(game.state.minutes - start, minutes, line);
    assert.equal(game.state.patience, patience, line);
  }

  const turningBack = gameAt('pond', ['keys', 'form'], 'front');
  play(turningBack, ['east']);
  assert.equal(turningBack.state.place, 'front');
});

test('every way back leads back', () => {
  const opposite = { north: 'south', south: 'north', east: 'west', west: 'east' };
  for (const [id, { exits }] of Object.entries(places)) {
    for (const [direction, destination] of Object.entries(exits)) {
      if (!opposite[direction]) continue; // "in" and "out" are other names for a direction
      assert.equal(places[destination].exits[opposite[direction]], id, `${direction} of ${id}`);
    }
  }
});

test('every place is on the map, and has a snail', () => {
  for (const [id, place] of Object.entries(places)) {
    assert.match(drawMap(id), /\*.+\*/, id);
    assert.match(place.snail, /There is a snail/, id);
  }
});

test('a saved game goes on where it was', () => {
  const before = newGame();
  play(before, PERFECT_GAME.slice(0, 15));
  const after = new Game(median, JSON.parse(JSON.stringify(before.state)));
  play(after, PERFECT_GAME.slice(15));
  assert.equal(after.score, 1040);
});

test('an extension gives back an hour, once, and never before one o’clock', () => {
  const game = newGame();
  play(game, ['sleep', 'extension']);
  assert.equal(formatTime(game.state.minutes), '2:00');
  play(game, ['extension']);
  assert.equal(formatTime(game.state.minutes), '2:00');

  const early = newGame();
  play(early, ['extension']);
  assert.equal(formatTime(early.state.minutes), '1:00');
});

test('the other cheats do what they say, for no points', () => {
  const game = newGame();
  game.state.patience = 150;
  play(game, ['sick day', 'infinite stamps', 'invincible', 'teleport']);
  assert.equal(formatPatience(game.state.patience), '5.00');
  assert.ok(game.is('stamps'));
  assert.equal(game.state.place, 'kitchen');
  assert.equal(game.score, 0);
});

test('a cheat is noted on your file', () => {
  assert.doesNotMatch(play(newGame(), PERFECT_GAME), /noted on your file/);
  assert.match(play(newGame(), ['teleport', ...PERFECT_GAME]), /noted on your file/);
});
