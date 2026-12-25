// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/**
 * Commands to tap instead of typing, for this moment. Everything the game needs is always among
 * them, so it can be won on a phone without the keyboard. A good deal it doesn't need is too, so
 * the list doesn't give the answer away.
 */
export function suggest(game) {
  if (game.is('ended')) return ['Restart'];
  if (game.is('asked')) return ['Give stamp', 'No'];
  if (game.is('snapped')) return ['Complain'];
  if (game.is('mailed')) return ['Open mailbox', 'Go north'];

  const { place } = game.state;
  const canCallMother = !game.is('called') && place !== 'kitchen';
  return [
    ...suggestPaperwork(game),
    ...SUGGESTIONS[place](game),
    'Read form',
    canCallMother && 'Call mother',
    'Look at snail',
  ].filter(Boolean);
}

function suggestPaperwork(game) {
  const hasEnvelope = game.is('envelope');
  return [
    game.is('pen') && game.is('box7') && !game.is('signed') && 'Fill in form',
    hasEnvelope && game.is('signed') && !game.is('sealed') && 'Seal envelope',
    hasEnvelope && game.is('stamps') && !game.is('stamped') && 'Stamp envelope',
  ];
}

// An entry that comes out false is left out.
const SUGGESTIONS = {
  kitchen: (game) => [
    'Look in fridge',
    'Open drawer',
    'Try pens',
    game.is('patted') && !game.is('keys') && 'Look for keys',
    'Clean kitchen',
    'Talk to wall',
    'Go out',
  ],
  front: () => ['Open mailbox', 'Go in', 'Go south', 'Go west'],
  pond: (game) => [
    'Talk to goose',
    'Long way',
    'Short way',
    game.state.from === 'cavern' ? 'Go west' : 'Go east',
  ],
  townhall: () => [
    'Talk to Hal',
    'Look at Hal',
    'Call him Mr. Mayor',
    'Ask for pen',
    'Go north',
    'Go south',
    'Go east',
  ],
  branch: () => ['Take pen', 'Take number', 'Talk to Walter', 'Wait', 'Go west', 'Go south'],
  square: () => [
    'Mail envelope',
    'Sit on bench',
    'Climb cannon',
    'Look at fountain',
    'Go north',
    'Go east',
    'Go west',
  ],
  library: () => [
    'Ask Miss Ruiz about Box 7',
    'Ask Miss Ruiz for pen',
    'Take book',
    'Go west',
    'Go north',
  ],
  dots: (game) => [
    'Eat pie',
    'Ask Dot for pen',
    game.is('signed') && !game.is('returned') && 'Give pen to Dot',
    'Talk to old men',
    'Go east',
    'Go north',
  ],
  cavern: (game) => [
    ...(game.is('tamsin')
      ? ['Buy stamps', 'Ask Tamsin how she is']
      : ['Find stamps', 'Find somebody', 'Pick up kayak']),
    'Look at televisions',
    'Go south',
    'Go east',
  ],
};
