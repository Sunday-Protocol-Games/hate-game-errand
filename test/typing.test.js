// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// People don't type what you expect. These are the lines that keep the game polite about it.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { places } from '../src/median/map.js';
import { nouns } from '../src/median/vocabulary.js';
import { gameAt, newGame, play, textOf } from './helpers.js';

const MOST_OF_THE_WAY = ['keys', 'form', 'coupon', 'envelope', 'called', 'box7'];

test('there is more than one way to say most things', () => {
  const lines = [
    { at: 'kitchen', says: 'Where are my keys?', gets: /keys are in the door/ },
    { at: 'kitchen', says: 'check the refrigerator', gets: /mustard/ },
    { at: 'front', says: 'get the mail', gets: /It is a coupon/ },
    { at: 'library', says: 'What is Box 7?', gets: /Leave that one blank/ },
    { at: 'dots', has: MOST_OF_THE_WAY, says: 'Can I borrow your pen?', gets: /like a river/ },
    { at: 'dots', says: 'phone my mom', gets: /What’s wrong/ },
    { at: 'cavern', has: ['tamsin'], says: 'How are you, Tamsin?', gets: /she got in/ },
    { at: 'pond', says: 'say sorry to the goose', gets: /You are sorry/ },
    { at: 'pond', says: 'walk past the goose', gets: /a whole thing/ },
    { at: 'branch', says: 'ask Walter what the boat is called', gets: /it’s his/ },
    { at: 'townhall', says: 'Good afternoon, Mr. Mayor!', gets: /taller than he was/ },
    {
      at: 'square',
      has: [...MOST_OF_THE_WAY, 'stamps'],
      says: 'affix the stamp',
      gets: /a little crooked/,
    },
    {
      at: 'square',
      has: [...MOST_OF_THE_WAY, 'signed', 'sealed', 'stamped'],
      says: 'put the letter in the mailbox',
      gets: /let go/,
    },
  ];
  for (const { at, has = [], says, gets } of lines) {
    assert.match(play(gameAt(at, has, 'front'), [says]), gets, says);
  }
});

test('odd lines do no harm', () => {
  const lines = ['', '   ', '!!!', '<b>hi</b>', 'x'.repeat(5000), 'constructor', '__proto__', '7'];
  for (const line of lines) assert.ok(newGame().send(line).length > 0, line.slice(0, 20));
});

// A forgotten case in a text adventure shows up as "undefined" in the middle of a sentence. Trying
// everything on everything takes a second or two, and finds them all.
test('every verb on every noun, in every place, gets a real answer', () => {
  const verbs =
    'look at,look in,take,open,close,ask,talk to,attack,eat,give,buy,find,read,climb,throw,use,' +
    'clean,call,sit on,go to,move,fill in,mail,feed,drink,thank,frobnicate';
  // Where a noun's id isn't a word that anybody would type.
  const spelledOut = {
    box7: 'box 7',
    townhall: 'town hall',
    branch: 'branch nine',
    ruiz: 'miss ruiz',
    dots: "dot's",
    oldmen: 'old men',
    tvs: 'televisions',
    help: 'somebody',
    sleeper: 'person',
  };
  const things = nouns.map(([noun]) => spelledOut[noun] ?? noun);

  for (const place of Object.keys(places)) {
    for (const flags of [[], [...MOST_OF_THE_WAY, 'pen', 'tamsin']]) {
      for (const verb of verbs.split(',')) {
        for (const thing of ['', ...things]) {
          const answer = textOf(gameAt(place, flags).send(`${verb} ${thing}`));
          assert.ok(answer, `${place}: ${verb} ${thing}`);
          assert.doesNotMatch(answer, /undefined|NaN|null|\[object/, `${place}: ${verb} ${thing}`);
        }
      }
    }
  }
});
