// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../content/anywhere.js';
import mother from '../../content/mother.js';
import { answers, rule } from '../engine/rules.js';
import { changePatience, formatPatience, restorePatience, spendMinutes } from './day.js';
import { giveHint } from './hints.js';
import { drawMap } from './map.js';
import { look } from './movement.js';

const OUTDOORS = ['front', 'pond', 'square'];

function callMother(game) {
  const isFirstCall = !game.is('called');
  if (!OUTDOORS.includes(game.state.place)) game.say(mother.goOutside);
  game.say(mother.answer);
  game.say(mother.talk);
  game.say(mother.goodbye);

  game.set('called');
  spendMinutes(game, 20);
  restorePatience(game);
  if (isFirstCall) {
    game.say(mother.restored);
    game.award('mother');
  }
}

function complain(game) {
  game.say(words.complaints[game.state.place] ?? words.complaints.elsewhere);
  if (!game.is('snapped')) return;
  game.set('snapped', false);
  // Complaining restores nothing. Without this you would Snap again on the very next command.
  game.set('vented');
  game.say(words.complained);
}

function takeInventory(game) {
  const { items: names } = words.inventory;
  const has = (flag) => game.is(flag);
  const items = [has('keys') ? names.pockets : names.pocketsNoKeys];

  if (has('coupon') && !has('stamps')) items.push(names.coupon);
  if (has('form') && !has('sealed')) items.push(has('signed') ? names.formSigned : names.form);
  if (has('envelope') && !has('mailed')) items.push(describeEnvelope(has));
  if (has('pen')) items.push(names.pen);
  if (has('stamps')) items.push(has('stamped') ? names.stampsLeft : names.stamps);
  game.say(words.inventory.sentence(items.join('; ')));
}

function describeEnvelope(has) {
  const { items: names } = words.inventory;
  if (has('sealed')) return has('stamped') ? names.envelopeReady : names.envelopeSealed;
  return has('stamped') ? names.envelopeStamped : names.envelope;
}

/** What works in every place. These come last, so a place can have its own answer first. */
export const anywhere = [
  rule('call/talk mother', callMother),
  rule('think/look mother', mother.think),
  rule('call *', words.callNobody),

  rule('look/open/read phone', (game) => {
    game.say(words.phone);
    spendMinutes(game, 5);
  }),
  rule('look around', look),
  rule('look', look),
  rule('map *', (game) => {
    game.say(drawMap(game.state.place), 'map');
    game.say(words.map);
  }),
  rule('score *', (game) => {
    const patience = formatPatience(game.state.patience);
    game.say(words.score(game.score, patience, game.is('stamps')));
  }),
  rule('inventory *', takeInventory),
  rule('hint *', giveHint),
  rule('complain *', complain),
  rule('sleep *', (game) => {
    game.say(words.sleep);
    spendMinutes(game, 120);
    changePatience(game, 100);
  }),
  rule('wait *', (game) => {
    game.say(words.wait);
    spendMinutes(game, 10);
  }),
  rule('time *', (game) => {
    game.say(words.time);
    spendMinutes(game, 1);
  }),
  rule('try pen', words.tryPen, (game) => game.is('pen')),
  ...answers(words.answers),
];
