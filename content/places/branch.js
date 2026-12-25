// Copyright 2026 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  name: 'Branch Nine',
  description:
    'You are in Branch Nine of the Department of Motor Vehicles, among forty-one chairs, a poster of a lighthouse, a plant that nobody waters and that is thriving, and a machine that gives you a number, although the number on the wall is 11, and has been for some time. At the counter are four pens, each on a little chain, and at window four is Walter, who is registering a boat. Town Hall is to the west, and the Library is to the south.',
  snail: 'There is a snail in chair nineteen. It has a number.',

  // One for each pen at the counter, in the order that people try them.
  pens: [
    'It is on a chain. You put it back. It was dry.',
    'You pull the second one, which works, for as long as it takes to make you happy. It was the last of it.',
    'The third one is only a chain.',
    'The fourth one is a pencil. Somebody has painted it.',
  ],
  pensAgain:
    'You’ve met all four. You try the first one again, because it’s had a rest. It was dry.',
  wait: 'Fifteen minutes go by. The number on the wall is 11.',
  sit: 'You sit down, and a man asks whether anyone’s sitting there, and you say that you are. Fifteen minutes go by. The number on the wall is 11.',
  boatName:
    'He hasn’t told anybody yet. He looks at the window, and at you, and he says it quietly. You tell him that it’s perfect, and it is, and we have left the name out of this report because it’s his.',
  walterFirst: 'Walter tells you about his boat. It takes forty minutes. It is a good boat.',
  walterMore: 'There is more! There is a trailer. It takes twenty minutes.',
  walterDone:
    'He hasn’t thought of anything else about the boat since the last time, but he’s glad that you asked, and he’ll keep thinking.',

  answers: {
    'take number':
      'You are 74! You don’t need anything from the window, but it’s nice to have a place in the world.',
    'look number': 'It’s 11.',
    'look walter/boat':
      'He has the title for a different boat with him. He’s been here since the morning, and he’s having a very nice day.',
    'look/read lighthouse':
      'Under the lighthouse, in capitals, it says PATIENCE. You feel for yours. It’s there.',
    'look/water/take plant':
      'Nobody has ever watered it. It’s enormous. We’ve asked for a cutting.',
  },
};
