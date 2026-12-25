// Copyright 2026 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Three for each step, each plainer than the last. The third is the answer. */
export const hints = {
  envelope: [
    'It was in your hand, and then you were hungry.',
    'You put it down when you picked something else up, in your kitchen, and it was cold.',
    'It’s in your refrigerator. Type LOOK IN FRIDGE until you find it. It takes three looks.',
  ],
  pockets: [
    'You can’t go out without all three.',
    'You have your phone and your wallet. When did you last use your keys?',
    'Type LOOK FOR KEYS, and then GO OUT.',
  ],
  coupon: [
    'Has anybody written to you today, other than them?',
    'You have a mailbox of your own, outside the Fourplex.',
    'Go outside your building and type OPEN MAILBOX.',
  ],
  box7: [
    'Box 7 makes no sense. There’s somebody in town who is good with forms.',
    'Miss Ruiz, at the Library, has seen four hundred of these.',
    'Go to the Library, east of the Square, and type ASK MISS RUIZ ABOUT BOX 7.',
  ],
  mother: [
    'Is there anybody whom you’ve been meaning to call?',
    'Dot will want to know how your mother is, and she can tell if you don’t know.',
    'Type CALL MOTHER. It works anywhere.',
  ],
  pen: [
    'The pens where pens are kept don’t work. Look for one that isn’t being used.',
    'There’s a pen at Dot’s that has never written down a single order.',
    'Go to Dot’s, west of the Square, and type ASK DOT FOR PEN.',
  ],
  stamps: [
    'The coupon says where.',
    'Nobody in Bargain Cavern will come when you want them. They come when you’re about to do something that you shouldn’t.',
    'In Bargain Cavern, north of Dot’s, type PICK UP KAYAK, and then BUY STAMPS.',
  ],
  signed: [
    'You have a pen, and you know about Box 7. You’re nearly somebody who has filled in a form.',
    'You need a table. There’s one in your kitchen, one in the Library, and a counter at Dot’s.',
    'At Dot’s, in the Library or in your kitchen, type FILL IN FORM.',
  ],
  sealed: [
    'The form isn’t in the envelope yet, or the envelope isn’t ready.',
    'It has to be closed, and it has to have a stamp on it.',
    'Type SEAL ENVELOPE, and then STAMP ENVELOPE.',
  ],
  mailed: [
    'It’s ready! It only has to be somewhere else.',
    'The mailbox that takes mail is on the corner of the Square.',
    'Go to the Square and type MAIL ENVELOPE.',
  ],
  checked: ['Did it go down?', 'You’d feel better if you looked.', 'Type OPEN MAILBOX.'],
};

export const hintNumber = (number) => `That was hint ${number} of 3 for this. They cost nothing.`;
export const lastHint = 'That was the last hint for this, and the plainest.';
