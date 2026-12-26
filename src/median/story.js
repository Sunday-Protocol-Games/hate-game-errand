// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The parts that don't depend on where you are: how a Tuesday starts, starts again, and ends.

import cheats from '../../content/cheats.js';
import words from '../../content/story.js';
import { isOutOfPatience, isOver, isShortOfPatience, newDay } from './day.js';
import { places } from './map.js';
import { points } from './points.js';

/** The kindnesses. The game can be won without them, and mentions it. */
const OPTIONAL = ['bench', 'mayor', 'tamsin'];

/** These work even when you've Snapped, or have just mailed the form. */
const ALWAYS_ALLOWED = ['help', 'hint', 'map', 'score', 'inventory', 'look'];

export function begin(game) {
  game.say(words.opening);
  game.say(words.letter);
}

export function before(game, command) {
  if (command.verb === 'restart') {
    game.state = newDay(game.is('ended') ? 1 : game.state.tuesdays);
    begin(game);
    return true;
  }
  if (game.is('ended')) {
    game.say(words.nothingLeft);
    return true;
  }
  if (game.is('asked')) {
    finish(game, command.verb !== 'no');
    return true;
  }
  if (game.is('mailed')) return walkAway(game, command);
  if (game.is('snapped') && ![...ALWAYS_ALLOWED, 'complain'].includes(command.verb)) {
    game.say(words.mustComplain);
    return true;
  }
  return false;
}

/** The form is in the mailbox. The only thing left to do is open it again and look. */
function walkAway(game, { verb, nouns }) {
  const looksInMailbox = verb === 'look' && nouns.includes('mailbox');
  if (ALWAYS_ALLOWED.includes(verb) && !looksInMailbox) return false;

  const checksOnIt =
    ['open', 'look', 'search'].includes(verb) &&
    (nouns.includes('mailbox') || nouns.includes('envelope'));

  if (checksOnIt) {
    game.say(words.checked);
    game.award('checked');
    game.say(words.theyAllDoThis);
    askForStamp(game);
  } else if (game.count('leaving') === 1) {
    game.say(words.fourSteps);
  } else {
    askForStamp(game);
  }
  return true;
}

function askForStamp(game) {
  game.set('asked');
  for (const paragraph of words.ending(game.is('called'))) game.say(paragraph);
}

function finish(game, gaveStamp) {
  game.set('ended');
  game.say(gaveStamp ? words.gaveStamp : words.keptStamp);
  game.say(words.lastSnail);
  game.say(words.finalScore(game.score, game.state.tuesdays), 'place');

  const missed = OPTIONAL.filter((id) => !game.state.scored.includes(id)).reduce(
    (total, id) => total + points[id],
    0,
  );
  if (missed > 0) game.say(words.missed(missed));
  if (game.is('cheated')) game.say(cheats.noted);
}

export function after(game) {
  if (game.is('mailed')) return;

  if (isOutOfPatience(game)) {
    startOver(game, words.outOfPatience);
  } else if (isOver(game)) {
    startOver(game, words.fiveOClock);
  } else if (isShortOfPatience(game) && !game.is('snapped') && !game.is('vented')) {
    game.set('snapped');
    game.say(words.snapped);
  }
}

function startOver(game, reason) {
  game.say(reason);
  game.state = newDay(game.state.tuesdays + 1);
  game.say(words.tuesdayAgain(game.state.tuesdays), 'place');
  game.say(words.sameKitchen(game.state.tuesdays));
  game.say(places.kitchen.snail);
}

/** A shrug that admits what was understood, where something was. */
export function unknown(game, { verb, nouns, rest }) {
  const lookedForSomething = ['look', 'take', 'open', 'search', 'read'].includes(verb);

  if (lookedForSomething && nouns.length === 0 && rest) {
    game.say(words.noSuchThing);
  } else if (verb === 'look') {
    game.say(words.nothingSpecial);
  } else if (verb === 'search') {
    game.say(words.notHere);
  } else if (verb === 'go') {
    game.say(words.cannotGo);
  } else {
    const shrugs = words.shrugs;
    game.say(shrugs[(game.count('dunno') - 1) % shrugs.length]);
  }
}
