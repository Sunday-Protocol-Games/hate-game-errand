// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The two things that run out: the afternoon, and your Patience.

const ONE_O_CLOCK = 13 * 60;
const FIVE_O_CLOCK = 17 * 60;

// Patience has two decimals on screen and is a whole number of hundredths in here. Holding the line
// takes 5% of it at a time, and in floating point those fractions would drift from the printed rules.
const FULL_PATIENCE = 500;
const ONE_WHOLE_PATIENCE = 100;

export function newDay(tuesdays = 1) {
  return {
    place: 'kitchen',
    from: null,
    minutes: ONE_O_CLOCK,
    patience: FULL_PATIENCE,
    tuesdays,
    scored: [],
    flags: {},
    counts: {},
  };
}

export const isOver = (game) => game.state.minutes >= FIVE_O_CLOCK;
export const isOutOfPatience = (game) => game.state.patience <= 0;
export const isShortOfPatience = (game) => game.state.patience < ONE_WHOLE_PATIENCE;

// Once the form is in the mail, nothing can go wrong anymore.

export function spendMinutes(game, minutes) {
  if (!game.is('mailed')) game.state.minutes += minutes;
}

/** Never to before one o'clock, which is when you came in and forgot why. */
export function takeBackAnHour(game) {
  game.state.minutes = Math.max(ONE_O_CLOCK, game.state.minutes - 60);
}

export function changePatience(game, hundredths) {
  if (game.is('mailed')) return;
  const changed = game.state.patience + hundredths;
  game.state.patience = Math.max(0, Math.min(FULL_PATIENCE, changed));
  if (!isShortOfPatience(game)) game.set('vented', false);
}

export function restorePatience(game) {
  changePatience(game, FULL_PATIENCE);
}

/** Being kept waiting costs a share of what's left, so it never quite takes the last of it. */
export function beKeptWaiting(game, minutes) {
  spendMinutes(game, minutes);
  const left = Math.round((game.state.patience * 95) / 100);
  changePatience(game, left - game.state.patience);
}

/** 785 becomes "1:05". */
export function formatTime(minutes) {
  const hour = ((Math.floor(minutes / 60) + 11) % 12) + 1;
  return `${hour}:${String(minutes % 60).padStart(2, '0')}`;
}

/** 475 becomes "4.75". */
export function formatPatience(hundredths) {
  return (hundredths / 100).toFixed(2);
}
