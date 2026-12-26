// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import hatWorld from '../examples/lost-hat/world.js';
import { Game } from '../src/engine/game.js';
import { normalize, parse } from '../src/engine/parser.js';
import { answers, at, findRule, rule } from '../src/engine/rules.js';
import { play } from './helpers.js';

const vocabulary = {
  verbs: [
    ['search', /^look for\b/],
    ['look', /^look\b/],
    ['water', /^water\b/],
  ],
  nouns: [
    ['plant', /\bplant\b/],
    ['water', /\bwater\b/],
    ['cat', /\bcat\b/],
  ],
};

const game = { state: { place: 'here' } };
const answer = (rules, line) => findRule(rules, game, parse(line, vocabulary))?.response;

test('a line loses its case, punctuation, articles and spare spaces', () => {
  assert.equal(normalize('  Look at THE   cat, please! '), 'look at cat');
  assert.equal(normalize('Dot’s'), "dot's");
});

test('the first verb that fits wins', () => {
  assert.equal(parse('look for the cat', vocabulary).verb, 'search');
  assert.equal(parse('look at the cat', vocabulary).verb, 'look');
});

test('a verb is not also read as a noun', () => {
  assert.deepEqual(parse('water the plant', vocabulary).nouns, ['plant']);
});

test('a line can name several things, in any order', () => {
  assert.deepEqual(parse('look cat plant', vocabulary).nouns, ['plant', 'cat']);
});

test('a pattern can want one noun, any noun, or none', () => {
  const rules = answers({ 'look cat': 'the cat', look: 'the room', 'look *': 'anything else' });
  assert.equal(answer(rules, 'look at the cat'), 'the cat');
  assert.equal(answer(rules, 'look'), 'the room');
  assert.equal(answer(rules, 'look at the plant'), 'anything else');
  // "Gerald" isn't in the vocabulary, but the player did say something.
  assert.equal(answer(rules, 'look at Gerald'), 'anything else');
});

test('a rule can depend on the place and on a condition', () => {
  const rules = [
    ...at('elsewhere', [rule('look', 'wrong place')]),
    rule('look', 'not now', () => false),
    ...at('here', [rule('look', 'right')]),
  ];
  assert.equal(answer(rules, 'look'), 'right');
});

test('an achievement scores once', () => {
  const hat = new Game(hatWorld);
  hat.award('hat');
  hat.award('hat');
  assert.equal(hat.score, 1);
});

test('the example can be won', () => {
  const hat = new Game(hatWorld);
  hat.begin();
  assert.match(play(hat, ['north', 'take hat']), /can’t reach/);
  assert.match(play(hat, ['shake tree', 'shake tree', 'take hat']), /You have won/);
});
