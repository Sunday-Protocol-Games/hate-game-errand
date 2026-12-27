// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { page as words } from '../../content/page.js';
import { formatPatience, formatTime } from '../median/day.js';
import { describeMap, drawMap } from '../median/map.js';
import { look } from '../median/movement.js';
import { suggest } from '../median/suggestions.js';

const LONGEST_LOG = 400;

const find = (selector) => document.querySelector(selector);
const log = find('[data-log]');
const input = find('#line');
const suggestions = find('[data-suggestions]');

/**
 * Plays a game on a page that has the parts for it: index.html, or the remaster's.
 *
 *   isSaved         the game was under way already
 *   save()          keeps it, after each turn
 *   showPatience    how to write it down
 *   afterTurn()     returns anything else to print, in the same form as the game's own output
 */
export function playOnPage(
  game,
  { isSaved, save, showPatience = formatPatience, afterTurn = () => [] },
) {
  // On the publisher's sites, the tests' copies included, these links stay on the same site.
  if (`.${location.hostname}`.endsWith('.humansandtaxevasion.com')) {
    find('[data-home]').href = '/';
    find('[data-book]').href = '/book/';
  }

  // What has been typed, for the up and down arrows. `recalled` is where in it we are.
  const typed = [];
  let recalled = 0;

  function addToLog(text, kind) {
    const element = document.createElement(kind === 'map' ? 'pre' : 'p');
    element.className = kind;
    // Never innerHTML: the player's own line goes through here too.
    element.textContent = text;
    if (kind === 'map') {
      element.setAttribute('role', 'img');
      element.setAttribute('aria-label', describeMap(game.state.place));
    }
    log.append(element);
    return element;
  }

  function print(output) {
    for (const { text, kind } of output) addToLog(text, kind);
  }

  function refresh() {
    const { minutes, patience, place } = game.state;
    find('[data-time]').textContent = formatTime(minutes);
    find('[data-patience]').textContent = showPatience(patience);
    find('[data-score]').textContent = game.score.toLocaleString('en-US');
    find('[data-map]').textContent = drawMap(place);
    find('[data-map]').setAttribute('aria-label', describeMap(place));
    find('[data-end]').hidden = !game.is('ended');
    suggestions.replaceChildren(...suggest(game).map(createSuggestion));
  }

  function createSuggestion(text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    return button;
  }

  function submit(line) {
    const text = line.trim();
    if (!text) return;

    const echo = addToLog(text, 'you');
    print(game.send(text));
    print(afterTurn());
    while (log.children.length > LONGEST_LOG) log.firstChild.remove();
    // Show the answer from its first line. Scrolling to the end would hide the start of a long one.
    log.scrollTop = echo.offsetTop - log.offsetTop - 8;

    if (typed.at(-1) !== text) typed.push(text);
    recalled = typed.length;
    refresh();
    save();
  }

  find('[data-form]').addEventListener('submit', (event) => {
    event.preventDefault();
    const line = input.value;
    input.value = '';
    submit(line);
    input.focus();
  });

  suggestions.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    submit(button.textContent);
    // The button that had the focus is gone now, and a keyboard player would be back at the top of the
    // page. Not the input: on a phone that would open the keyboard over the answer.
    suggestions.firstChild?.focus({ preventScroll: true });
  });

  input.addEventListener('keydown', (event) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    recalled = Math.max(0, Math.min(typed.length, recalled + step));
    input.value = typed[recalled] ?? '';
  });

  find('[data-restart]').addEventListener('click', () => {
    submit('Restart');
    input.focus();
  });

  find('#who').addEventListener('input', (event) => {
    find('[data-who]').textContent = event.target.value.trim() || words.blankName;
  });
  find('[data-print]').addEventListener('click', () => window.print());

  if (isSaved) {
    addToLog(words.welcomeBack, 'note');
    if (game.is('mailed')) game.say(words.alreadyMailed);
    else look(game);
    print(game.output);
  } else {
    print(game.begin());
  }
  print(afterTurn());
  refresh();

  // The input starts out disabled in the HTML. A line typed before this point would have been lost.
  input.disabled = false;
  find('[data-submit]').disabled = false;
}
