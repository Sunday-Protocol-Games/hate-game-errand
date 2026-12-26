// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { Game } from '../engine/game.js';
import { median } from '../median/index.js';
import { playOnPage } from './play.js';
import { loadGame, saveGame } from './storage.js';

const savedState = loadGame();
const game = new Game(median, savedState);

playOnPage(game, { isSaved: Boolean(savedState), save: () => saveGame(game.state) });
