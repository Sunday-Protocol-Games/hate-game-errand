// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

const KEY = 'errand-in-median';

/** Raise this when an older saved state would no longer work, and old games are quietly dropped. */
const VERSION = 1;

// Storage can be switched off, full, or forbidden in a private window. The game is short, so then
// it simply isn't kept.

export function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const isUsable = saved?.version === VERSION && saved.state?.flags && saved.state?.counts;
    return isUsable ? saved.state : undefined;
  } catch {
    return undefined;
  }
}

export function saveGame(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, state }));
  } catch {
    // See above.
  }
}
