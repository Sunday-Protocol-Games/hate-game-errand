// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { commentary, fixes } from '../../content/remaster.js';
import { Game } from '../engine/game.js';
import { median } from '../median/index.js';

/**
 * The same game, with one thing fixed. It plays the original, rules and all, and only listens to what it
 * says: a sentence about the snail comes out as something else, or not at all.
 */
export class RemasteredGame extends Game {
  constructor(state) {
    super(median, state);
  }

  say(text, kind) {
    for (const each of fixes.get(text) ?? [text]) super.say(each, kind);
  }
}

/** Every remark that Trent could make now, by id. A deed comes before the place where it was done. */
function remarksFor(game) {
  const deeds = Object.keys(commentary.deeds).filter((flag) => game.is(flag));
  return [...deeds.map((id) => [id, commentary.deeds[id]]), placeRemark(game.state.place)];
}

const placeRemark = (place) => [place, commentary.places[place]];

/** The next remark that hasn't been heard, which is then added to `heard`, or null. */
export function nextRemark(game, heard) {
  const remark = remarksFor(game).find(([id]) => !heard.includes(id));
  if (!remark) return null;
  heard.push(remark[0]);
  return `${commentary.speaker}: ${remark[1]}`;
}

/** 475 becomes "4.7500". There is nothing in the last two decimals, and now you can see it. */
export function formatEnhancedPatience(hundredths) {
  return (hundredths / 100).toFixed(4);
}
