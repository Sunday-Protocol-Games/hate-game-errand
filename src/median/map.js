// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import kitchen from '../../content/places/kitchen.js';
import front from '../../content/places/front.js';
import pond from '../../content/places/pond.js';
import townhall from '../../content/places/townhall.js';
import branch from '../../content/places/branch.js';
import square from '../../content/places/square.js';
import library from '../../content/places/library.js';
import dots from '../../content/places/dots.js';
import cavern from '../../content/places/cavern.js';

/** Every place: its words, the ways out of it, and its label on the map. */
export const places = {
  kitchen: { ...kitchen, label: 'Fourplex', exits: { south: 'front', out: 'front' } },
  front: {
    ...front,
    label: 'Fourplex',
    exits: { north: 'kitchen', in: 'kitchen', south: 'townhall', west: 'pond' },
  },
  pond: { ...pond, label: 'Pond', exits: { east: 'front', west: 'cavern' } },
  townhall: {
    ...townhall,
    label: 'Town Hall',
    exits: { north: 'front', south: 'square', east: 'branch' },
  },
  branch: {
    ...branch,
    label: 'Branch 9',
    exits: { west: 'townhall', south: 'library', out: 'townhall' },
  },
  square: {
    ...square,
    label: 'Square',
    exits: { north: 'townhall', east: 'library', west: 'dots' },
  },
  library: {
    ...library,
    label: 'Library',
    exits: { west: 'square', north: 'branch', out: 'square' },
  },
  dots: { ...dots, label: 'Dot’s', exits: { east: 'square', north: 'cavern', out: 'square' } },
  cavern: { ...cavern, label: 'Cavern', exits: { south: 'dots', east: 'pond' } },
};

const MAP = `
[Cavern]---[Pond]---[Fourplex]
    |                    |
    |               [Town Hall]-[Branch 9]
    |                    |          |
 [Dot’s]-------------[Square]--[Library]`.slice(1);

/** The town, with stars around the place where you are. */
export function drawMap(place) {
  const { label } = places[place];
  return MAP.replace(`[${label}]`, `*${label}*`);
}

/** The same map in words, for a screen reader. */
export function describeMap(place) {
  return (
    'A map of Median. The Fourplex is north of Town Hall, which is north of the Square. ' +
    'West of the Square is Dot’s, and north of Dot’s is Bargain Cavern. ' +
    'The pond is between Bargain Cavern and the Fourplex. ' +
    'East of the Square is the Library, and north of the Library is Branch Nine, east of Town Hall. ' +
    `You are at this place: ${places[place].name}.`
  );
}
