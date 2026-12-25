// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { silence } from '../../content/anywhere.js';
import { at } from '../engine/rules.js';
import { anywhere } from './anywhere.js';
import { cheats } from './cheats.js';
import { newDay } from './day.js';
import { movement } from './movement.js';
import { paperwork } from './paperwork.js';
import { branch } from './places/branch.js';
import { cavern } from './places/cavern.js';
import { dots } from './places/dots.js';
import { front } from './places/front.js';
import { kitchen } from './places/kitchen.js';
import { library } from './places/library.js';
import { pond } from './places/pond.js';
import { square } from './places/square.js';
import { townhall } from './places/townhall.js';
import { points } from './points.js';
import { after, before, begin, unknown } from './story.js';
import { nouns, verbs } from './vocabulary.js';

/** The town of Median, as the engine wants it. */
export const median = {
  verbs,
  nouns,
  points,
  silence,
  newState: () => newDay(),
  begin,
  before,
  after,
  unknown,

  // The first rule that fits wins, so what belongs to one place comes before what works anywhere.
  rules: [
    ...at('kitchen', kitchen),
    ...at('front', front),
    ...at('pond', pond),
    ...at('townhall', townhall),
    ...at('branch', branch),
    ...at('square', square),
    ...at('library', library),
    ...at('dots', dots),
    ...at('cavern', cavern),
    ...movement,
    ...cheats,
    ...paperwork,
    ...anywhere,
  ],
};
