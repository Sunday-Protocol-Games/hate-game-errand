// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Plays a game in the terminal: node tools/play.js [world]
//
// With no world it's the town of Median. `npm run example` gives it the one in examples/ instead.
// The engine is the same as on the page, and that's the reason this file can be so short.

import { resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { pathToFileURL } from 'node:url';
import { Game } from '../src/engine/game.js';
import { median } from '../src/median/index.js';

const path = process.argv[2];
const world = path ? (await import(pathToFileURL(resolve(path)))).default : median;

const game = new Game(world);
const print = (output) => output.forEach(({ text }) => console.log(`\n${text}`));
const terminal = createInterface({ input: process.stdin, output: process.stdout, prompt: '\n> ' });

print(game.begin());
terminal.prompt();
for await (const line of terminal) {
  print(game.send(line));
  terminal.prompt();
}
