// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { lastWords, startup, today } from '../../content/startup.js';

const FIRST = 500; // milliseconds
const EACH = 420;
const BEFORE_TODAY = 900;

/**
 * The lines that the machine shows before the opening, each with how long to wait before showing it.
 * This only says what and when: tools/play.js shows them in a terminal, and the arcade on our site on
 * its glass. Whoever shows them lets any key skip the rest, and shows them all at once to somebody who
 * has asked for less motion. The plain page doesn't use them, because it's for reading.
 *
 * `pick` is from 0 to 1, and chooses the line that is different each time.
 */
export function startupLines(pick = Math.random()) {
  const last = lastWords[Math.min(lastWords.length - 1, Math.floor(pick * lastWords.length))];
  return [...startup, last, today].map((text, index, all) => ({
    text,
    wait: index === 0 ? FIRST : index === all.length - 1 ? BEFORE_TODAY : EACH,
  }));
}
