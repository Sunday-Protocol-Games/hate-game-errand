// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/** "Open the drawer" and "open drawer" are the same command, so these are dropped. */
const FILLER_WORDS = /\b(the|a|an|my|your|some|please|that|this|those|these)\b/g;

export function normalize(line) {
  return line
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(FILLER_WORDS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Works out which verb a line uses and which things it names.
 *
 * There is no grammar. "Ask Dot for the pen" and "pen, Dot, ask" come out nearly the same, which is
 * the point: a player should never lose to word order.
 *
 * @param {string} line What the player typed.
 * @param {{ verbs: [string, RegExp][], nouns: [string, RegExp][] }} vocabulary
 */
export function parse(line, { verbs, nouns }) {
  const text = normalize(line);
  const [verb, verbPattern] = verbs.find(([, pattern]) => pattern.test(text)) ?? [null, ''];

  // The verb is cut out before looking for nouns. Otherwise "water plant" would also name the water.
  const rest = text.replace(verbPattern, ' ').trim();
  const named = nouns.filter(([, pattern]) => pattern.test(rest)).map(([noun]) => noun);

  return { text, verb, rest, nouns: named };
}
