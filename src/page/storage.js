// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

const KEY = 'errand-in-median';

/** Raise this when an older saved state would no longer work, and old games are quietly dropped. */
const VERSION = 1;

// Storage can be switched off, full, or forbidden in a private window. The game is short, so then
// it simply isn't kept.

/** What was kept under `key`, or undefined: `state`, and whatever else was given to `save`. */
export function load(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const isUsable = saved?.version === VERSION && saved.state?.flags && saved.state?.counts;
    return isUsable ? saved : undefined;
  } catch {
    return undefined;
  }
}

export function save(key, state, more = {}) {
  try {
    localStorage.setItem(key, JSON.stringify({ ...more, version: VERSION, state }));
  } catch {
    // See above.
  }
}

export const loadGame = () => load(KEY)?.state;
export const saveGame = (state) => save(KEY, state);
