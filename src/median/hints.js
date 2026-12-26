// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { hints, hintNumber, lastHint } from '../../content/hints.js';

/** What there is to do next. The first thing on this list that isn't done yet. */
export function nextStep(game) {
  const todo = (flag) => !game.is(flag);

  if (game.is('mailed')) return 'checked';
  if (todo('envelope') && game.state.place === 'kitchen') return 'envelope';
  if (todo('keys')) return 'pockets';
  if (todo('coupon') && todo('stamps')) return 'coupon';
  if (todo('signed')) {
    if (todo('box7')) return 'box7';
    if (todo('called')) return 'mother';
    if (todo('pen')) return 'pen';
  }
  if (todo('stamps')) return 'stamps';
  if (todo('signed')) return 'signed';
  // Whoever left home without the envelope hears about it once everything else is done.
  if (todo('envelope')) return 'envelope';
  if (todo('sealed') || todo('stamped')) return 'sealed';
  return 'mailed';
}

/** Each step has three hints, and the third is the answer. After that it repeats. */
export function giveHint(game) {
  const step = nextStep(game);
  const number = Math.min(game.count(`hint-${step}`), 3);
  game.say(hints[step][number - 1]);
  game.say(number < 3 ? hintNumber(number) : lastHint, 'note');
}
