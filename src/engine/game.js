// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { parse } from './parser.js';
import { findRule } from './rules.js';

/**
 * Plays any world that provides:
 *
 *   verbs, nouns   the vocabulary, for the parser
 *   rules          what happens (see rules.js)
 *   points         how much each achievement is worth, by its id
 *   silence        the answer to an empty line
 *   newState()     a fresh { place, flags, counts, scored }, and whatever else the world needs
 *   begin(game)    prints the opening
 *   before(game, command)   runs ahead of the rules; returns true if it dealt with the command
 *   after(game)             runs once the command is done
 *   unknown(game, command)  answers a command that no rule fits
 *
 * `state` is plain data, so saving a game is JSON.stringify(game.state).
 */
export class Game {
  constructor(world, state = world.newState()) {
    this.world = world;
    this.state = state;
    this.output = [];
  }

  begin() {
    this.output = [];
    this.world.begin(this);
    return this.output;
  }

  /** Takes a line from the player, and returns everything the game says back. */
  send(line) {
    this.output = [];
    const command = parse(line, this.world);

    if (command.text === '') {
      this.say(this.world.silence);
      return this.output;
    }
    if (!this.world.before(this, command)) this.run(command);
    this.world.after(this);
    return this.output;
  }

  run(command) {
    const rule = findRule(this.world.rules, this, command);

    if (!rule) this.world.unknown(this, command);
    else if (typeof rule.response === 'string') this.say(rule.response);
    else rule.response(this, command);
  }

  // The rest is for a world's rules to use.

  /** Carries on as if the player had typed something else. */
  runInstead(line) {
    this.run(parse(line, this.world));
  }

  /** `kind` tells the page how to style the text. The engine doesn't care what it is. */
  say(text, kind = 'text') {
    this.output.push({ kind, text });
  }

  is(flag) {
    return Boolean(this.state.flags[flag]);
  }

  set(flag, value = true) {
    this.state.flags[flag] = value;
  }

  /** Counts one more of something, and returns how many that makes. The first time returns 1. */
  count(key) {
    this.state.counts[key] = (this.state.counts[key] ?? 0) + 1;
    return this.state.counts[key];
  }

  /** Scores an achievement, once. */
  award(id) {
    if (this.state.scored.includes(id)) return;
    this.state.scored.push(id);
    const points = this.world.points[id];
    this.say(points === 1 ? '1 point.' : `${points} points.`, 'note');
  }

  get score() {
    return this.state.scored.reduce((total, id) => total + this.world.points[id], 0);
  }
}
