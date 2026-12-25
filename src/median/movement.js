// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import words from '../../content/movement.js';
import { rule } from '../engine/rules.js';
import { isOver, spendMinutes } from './day.js';
import { places } from './map.js';

const MINUTES_BETWEEN_PLACES = 10;

/** Where a name leads, for "go to the library". */
const DESTINATIONS = {
  kitchen: 'kitchen',
  townhall: 'townhall',
  branch: 'branch',
  square: 'square',
  mailbox: 'square',
  library: 'library',
  dots: 'dots',
  dot: 'dots',
  cavern: 'cavern',
  pond: 'pond',
};

export function look(game) {
  const { place } = game.state;
  game.say(places[place].name, 'place');
  game.say(places[place].description);
  if (place === 'kitchen' && !game.is('form')) game.say(places.kitchen.formOnCounter);
  game.say(places[place].snail);
}

export function go(game, direction) {
  const { place, from } = game.state;
  const destination = places[place].exits[direction];

  if (!destination) {
    game.say(game.count('nowhere') === 1 ? words.nothingThatWay : words.stillNothingThatWay);
    return;
  }
  if (place === 'kitchen' && !readyToLeave(game)) return;

  // The pond has two paths across it. Turning back the way you came needs no decision.
  if (place === 'pond' && destination !== from) {
    game.say(places.pond.whichPath);
    return;
  }
  const isYourOwnDoor = place === 'kitchen' || destination === 'kitchen';
  arrive(game, destination, isYourOwnDoor ? 0 : MINUTES_BETWEEN_PLACES);
}

function readyToLeave(game) {
  if (!game.is('keys')) {
    game.set('patted');
    game.say(words.noKeys);
    return false;
  }
  if (!game.is('form')) {
    game.set('form');
    game.say(words.takeForm);
  }
  return true;
}

export function arrive(game, destination, minutes) {
  // There's no door at the pond, so nobody pats their pockets on the way out of it.
  if (game.state.place !== 'pond') patPockets(game);

  game.state.from = game.state.place;
  game.state.place = destination;
  spendMinutes(game, minutes);
  // At five o'clock the day starts over, and describing where you had got to would only confuse.
  if (!isOver(game)) look(game);
}

function patPockets(game) {
  const doors = game.count('doors');
  if (doors === 1) {
    game.say(words.firstPat);
    game.award('pockets');
  } else {
    game.say(doors < 8 ? words.laterPat : words.tiredPat);
  }
}

function goTo(game, command) {
  const { place } = game.state;
  const destination = DESTINATIONS[command.nouns.find((noun) => noun in DESTINATIONS)];
  if (destination === place) {
    game.say(words.alreadyThere);
    return;
  }

  // "Home" is the kitchen, which from most of the town is by way of the front door.
  const leadsThere = (exit) =>
    exit === destination || (destination === 'kitchen' && exit === 'front');
  const way = Object.entries(places[place].exits).find(([, exit]) => leadsThere(exit));
  if (way) go(game, way[0]);
  else game.say(words.notNextDoor);
}

export const movement = [
  ...['north', 'south', 'east', 'west', 'in', 'out'].map((direction) =>
    rule(`${direction} *`, (game) => go(game, direction)),
  ),
  rule(`go ${Object.keys(DESTINATIONS).join('/')}`, goTo),
];
