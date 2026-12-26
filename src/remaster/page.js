// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The remaster's page: the same game, on the same page code, among its improvements. See hd/index.html.

import { compared, labels } from '../../content/remaster.js';
import { playOnPage } from '../page/play.js';
import { load, save } from '../page/storage.js';
import { formatEnhancedPatience, nextRemark, RemasteredGame } from './index.js';

const KEY = 'errand-in-median-hd'; // not the original's: neither game disturbs the other
const INSTALL_TIME = 5000; // milliseconds, as long as the bar in remaster.css

const find = (selector) => document.querySelector(selector);
const log = find('[data-log]');

const saved = load(KEY);
const game = new RemasteredGame(saved?.state);
/** The remarks that Trent has made already. */
const heard = saved?.heard ?? [];
const settings = { words: 3, blur: 0, commentary: true, ...saved?.settings };

const keep = () => save(KEY, game.state, { heard, settings });

function applySettings() {
  for (const name of ['words', 'blur']) {
    const input = find(`#${name}`);
    const label = labels[name][settings[name]];
    input.value = settings[name];
    input.setAttribute('aria-valuetext', label);
    find(`output[data-${name}]`).textContent = label;
    log.dataset[name] = settings[name];
  }
  find('[data-commentary]').checked = settings.commentary;
}

function setPhotoMode(isOn) {
  log.toggleAttribute('data-photo', isOn);
  find('[data-photo][aria-pressed]').setAttribute('aria-pressed', isOn);
  find('[data-photo][aria-pressed]').textContent = isOn ? labels.photoOn : labels.photoOff;
}

function setUpImprovements() {
  for (const name of ['words', 'blur']) {
    find(`#${name}`).addEventListener('input', (event) => {
      settings[name] = Number(event.target.value);
      applySettings();
      keep();
    });
  }
  find('[data-commentary]').addEventListener('change', (event) => {
    settings.commentary = event.target.checked;
    // Whoever turns it on again wants to hear it again. We checked, and nobody has.
    if (settings.commentary) heard.length = 0;
    keep();
  });
  find('button[data-photo]').addEventListener('click', () => {
    setPhotoMode(!log.hasAttribute('data-photo'));
  });
  find('[data-reset]').addEventListener('click', () => {
    Object.assign(settings, { words: 0, blur: 0, commentary: false });
    applySettings();
    setPhotoMode(false);
    keep();
  });

  find('[data-original]').textContent = compared;
  find('[data-remastered]').textContent = compared;
  find('#split').addEventListener('input', (event) => {
    find('[data-compare]').style.setProperty('--split', `${event.target.value}%`);
    find('[data-compare]').style.setProperty('--at', event.target.value / 100);
  });
  applySettings();
}

function start() {
  find('[data-install]').hidden = true;
  find('[data-main]').hidden = false;
  setUpImprovements();
  playOnPage(game, {
    isSaved: Boolean(saved),
    save: keep,
    showPatience: formatEnhancedPatience,
    afterTurn() {
      const remark = settings.commentary && nextRemark(game, heard);
      return remark ? [{ text: remark, kind: 'commentary' }] : [];
    },
  });
  keep();
}

/** The day-one patch. It installs nothing, and takes five seconds to do it. */
function install() {
  const button = find('[data-play]');
  const timer = setTimeout(() => {
    find('[data-installing]').textContent = labels.installed;
    button.textContent = labels.play;
  }, INSTALL_TIME);

  function finish(next) {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    start();
    find(next).focus({ preventScroll: true });
  }
  function onKey(event) {
    // Tab and the rest are how somebody gets around, and a shortcut belongs to the browser.
    const isForUs = event.key.length === 1 || ['Enter', 'Escape'].includes(event.key);
    if (!isForUs || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    finish('#line');
  }
  document.addEventListener('keydown', onKey);
  // Not the input: on a phone that would open the keyboard over the story.
  button.addEventListener('click', () => finish('[data-log]'), { once: true });
  find('[data-install]').hidden = false;
  button.focus();
}

const wantsStillness = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (saved || wantsStillness) start();
else install();
