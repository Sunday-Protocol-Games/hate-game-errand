// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../content/paperwork.js';
import { answers, rule } from '../engine/rules.js';
import { spendMinutes } from './day.js';

const PLACES_WITH_A_TABLE = ['kitchen', 'library', 'dots'];

function fillInForm(game) {
  const { place, counts } = game.state;
  // Until you've tried the pens in the drawer, you still believe in them.
  const trustsTheDrawer = place === 'kitchen' && !counts.pens;

  if (game.is('signed')) {
    game.say(words.fillDone);
  } else if (!game.is('form')) {
    game.say(words.fillNoForm);
  } else if (!game.is('pen')) {
    game.say(trustsTheDrawer ? words.fillPensInDrawer : words.fillNoPen);
  } else if (!PLACES_WITH_A_TABLE.includes(place)) {
    game.say(words.fillNoTable);
  } else if (!game.is('box7')) {
    game.say(words.fillBox7);
  } else {
    game.set('signed');
    spendMinutes(game, 5);
    game.say(words.filled);
    game.award('signed');
  }
}

function sealEnvelope(game) {
  if (game.is('sealed')) {
    game.say(words.sealDone);
  } else if (!game.is('envelope')) {
    game.say(words.sealNoEnvelope);
  } else if (!game.is('signed')) {
    game.say(words.sealTooSoon);
  } else {
    game.set('sealed');
    game.say(words.sealed);
    awardIfReady(game);
  }
}

function stampEnvelope(game) {
  if (game.is('stamped')) {
    game.say(words.stampDone);
  } else if (!game.is('stamps')) {
    game.say(words.stampNoStamps);
  } else if (!game.is('envelope')) {
    game.say(words.stampNoEnvelope);
  } else {
    game.set('stamped');
    game.say(words.stamped);
    awardIfReady(game);
  }
}

/** Sealing and stamping can be done in either order. */
function awardIfReady(game) {
  if (game.is('sealed') && game.is('stamped')) game.award('sealed');
}

function lookAtEnvelope(game) {
  if (!game.is('envelope')) game.say(words.envelopeMissing);
  else if (!game.is('sealed')) game.say(words.envelopeOpen);
  else game.say(game.is('stamped') ? words.envelopeReady : words.envelopeSealed);
}

export const paperwork = [
  rule('search envelope', (game) => {
    game.say(game.is('envelope') ? words.envelopeInHand : words.envelopeNotFound);
  }),
  rule('take envelope', (game) => {
    game.say(game.is('envelope') ? words.envelopeHave : words.envelopeNotInHand);
  }),
  rule('read/look box7', words.box7),
  rule('read/look letter', words.letter),
  rule('read/look form', (game) => game.say(game.is('signed') ? words.formSigned : words.form)),
  rule('read/look envelope', lookAtEnvelope),
  rule('read/look coupon', (game) => game.say(game.is('coupon') ? words.coupon : words.noCoupon)),
  ...answers(words.answers),
  rule('fill *', fillInForm),
  rule('seal *', sealEnvelope),
  rule('stamp *', stampEnvelope),
];
