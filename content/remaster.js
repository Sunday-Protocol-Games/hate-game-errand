// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

// An Errand in Median: HD Remaster. It's the same game, and every word of it is still in the other files
// here. These are the improvements.

import anywhere from './anywhere.js';
import branch from './places/branch.js';
import cavern from './places/cavern.js';
import dots from './places/dots.js';
import front from './places/front.js';
import kitchen from './places/kitchen.js';
import library from './places/library.js';
import pond from './places/pond.js';
import square from './places/square.js';
import townhall from './places/townhall.js';
import story from './story.js';

const everyPlace = [kitchen, front, pond, townhall, branch, square, library, dots, cavern];

/**
 * The bug that everybody asked us to keep, fixed. Each sentence of the original is paired with what is said
 * in its place. Nothing else in the game is different, and test/remaster.test.js makes sure of it.
 */
export const fixes = new Map([
  ...everyPlace.map(({ snail }) => [snail, []]),
  [
    anywhere.answers['look snail'],
    [
      'TICKET 1. “There is a snail.” Status: fixed. Note from the engineer: “A snail isn’t a bug. It’s a mollusk.” Closed.',
    ],
  ],
  [anywhere.answers['talk snail'], ['You say hello to where the snail was.']],
  [anywhere.answers['ask snail'], ['“What snail?” For the first time, that’s a fair question.']],
  [anywhere.answers['take/feed/move/give snail'], ['It was busy. Now it’s fixed.']],
  [anywhere.answers['attack snail'], ['You wouldn’t. They did.']],
  [dots.answers['ask/talk snail'], ['“What snail?” says Dot. She’s looking right at the napkin.']],
  [anywhere.complaints.elsewhere, ['You tell the place where the snail was.']],
  [story.lastSnail, [story.lastSnail, 'TICKET 2. “There is a snail.” Status: we don’t know.']],
]);

/** By Trent, of Community Engagement, who wasn't there. Each is heard once: in a place, or after a deed. */
export const commentary = {
  speaker: 'TRENT',
  places: {
    kitchen:
      'Hi! Trent, Community Engagement. I wasn’t here when this was made, so I’m coming to it fresh, the same as you. This is the kitchen. We talked about cutting it.',
    front:
      'This mailbox took sixty people eleven months. I’ve been told that it didn’t, but that’s how it feels to me.',
    pond: 'And here’s the duck! Everybody loves the duck. We’re doing a lot with the duck.',
    townhall:
      'People ask who does Hal’s voice. Nobody does. There are no voices. In the remaster there are still no voices, at a much higher quality.',
    branch:
      'We asked whether one of these pens could work, for accessibility. The designer went for a walk, and that was a year ago.',
    square: 'This is our open world.',
    library:
      'Miss Ruiz is a fan favorite. I wrote to tell her so. She corrected it, and sent it back.',
    dots: 'We remastered the pie. I’m not allowed to say which slice.',
    cavern:
      'Bargain Cavern is four times as large in the remaster. It’s the same words, so you’ll have to feel it.',
  },
  // The latest comes first, so that nobody misses the end because Trent was behind.
  deeds: {
    ended: 'I’ve just seen a snail. I’m being told that there’s no snail.',
    mailed: 'And that’s the ending! There’s a bit more, I think, but this is where I stopped.',
    envelope:
      'In an early version, the envelope was in the oven. That isn’t true, but it’s the kind of thing that people like to hear in a commentary.',
    called:
      'I got a bit emotional here, and called my own mother. She asked what it is that I do. I’m still on that call.',
    stamps: 'I’m told that the stamps are a metaphor. I asked whether they could also be a hat.',
  },
};

export const labels = {
  words: ['Original', 'High', 'Ultra', 'As Intended'],
  blur: ['Off', 'Nearly 1983', '1983', 'Authentic'],
  photoOn: 'Leave Photo Mode',
  photoOff: 'Photo Mode',
  installed: 'Installed. You already had them.',
  play: 'Play',
};

/** What the two halves of the comparison say. They have to be the same, and they are the same. */
export const compared = story.opening;
