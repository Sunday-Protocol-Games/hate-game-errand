// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/**
 * A rule pairs a pattern with a response. The pattern is one or more verbs, and then the nouns:
 *
 *   'look/open fridge'    either verb, with the fridge
 *   'talk/ask *'          either verb, with anything or nothing
 *   'sit'                 the verb by itself: "sit", but not "sit on the cannon"
 *
 * @param {string} pattern
 * @param {string | ((game, command) => void)} response Text to print, or a function that decides.
 * @param {(game, command) => boolean} [when] The rule is skipped while this is false.
 */
export function rule(pattern, response, when = () => true) {
  const [verbs, nouns] = pattern.split(' ');
  return { verbs: verbs.split('/'), nouns: nouns?.split('/') ?? [], response, when, place: null };
}

/** Rules for things that always get the same answer, from an object of pattern: answer. */
export function answers(table) {
  return Object.entries(table).map(([pattern, text]) => rule(pattern, text));
}

/** Limits rules to one place. A rule without a place works everywhere. */
export function at(place, rules) {
  return rules.map((each) => ({ ...each, place }));
}

function matchesNouns(rule, command) {
  if (rule.nouns.includes('*')) return true;
  // `rest` still holds words that aren't in the vocabulary. "Sit" must not answer "sit on Gerald".
  if (rule.nouns.length === 0) return command.rest === '';
  return rule.nouns.some((noun) => command.nouns.includes(noun));
}

/** The first rule that fits wins, so particular rules have to come before general ones. */
export function findRule(rules, game, command) {
  return rules.find(
    (rule) =>
      (rule.place === null || rule.place === game.state.place) &&
      rule.verbs.includes(command.verb) &&
      matchesNouns(rule, command) &&
      rule.when(game, command),
  );
}
