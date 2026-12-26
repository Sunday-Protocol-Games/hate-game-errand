// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Plays a game in the terminal: node tools/play.js [world]
//
// With no world it's the town of Median. `npm run example` gives it the one in examples/ instead.
// The engine is the same as on the page, and that's the reason this file can be so short.

import { resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { Game } from '../src/engine/game.js';
import { median } from '../src/median/index.js';
import { startupLines } from '../src/median/startup.js';

const path = process.argv[2];
const world = path ? (await import(pathToFileURL(resolve(path)))).default : median;

/** Shows the machine starting up. Any key shows the rest of it at once. */
async function startUp() {
  const { stdin, stdout } = process;
  const hurry = new AbortController();
  const onKey = (key) => {
    if (key[0] === 3) process.exit(); // Ctrl+C, which nobody else hears while the keys are ours
    hurry.abort();
  };
  stdin.setRawMode(true).on('data', onKey);
  for (const { text, wait } of startupLines()) {
    await sleep(wait, null, { signal: hurry.signal }).catch(() => {});
    stdout.write(`${text}\n`);
  }
  stdin.off('data', onKey).setRawMode(false).pause();
}

// Only for a person at a terminal. A script that sends lines to the game doesn't want to wait.
if (!path && process.stdin.isTTY && process.stdout.isTTY) await startUp();

const game = new Game(world);
const print = (output) => output.forEach(({ text }) => console.log(`\n${text}`));
const terminal = createInterface({ input: process.stdin, output: process.stdout, prompt: '\n> ' });

print(game.begin());
terminal.prompt();
for await (const line of terminal) {
  print(game.send(line));
  terminal.prompt();
}
