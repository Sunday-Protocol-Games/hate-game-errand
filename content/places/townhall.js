// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  name: 'Town Hall',
  description:
    'You are in Town Hall, at a counter that has a bell on it and a sign that says not to ring the bell. Hal Bixby, who is the mayor and also sells insurance, is eating a sandwich under a painting of a different mayor. The Fourplex is to the north, the Square is to the south, and Branch Nine is to the east.',
  snail: 'There is a snail on the frame of the painting.',

  mayorFirst:
    'You say, “Good afternoon, Mr. Mayor.” He puts down the sandwich. He asks what he can do for you, and it turns out that there isn’t anything, and he walks you to the door himself and tells you about the drains. He is taller than he was.',
  mayorAgain: 'You say it again. He was hoping that you would.',
  halFirst:
    'He asks whether you’re happy with your coverage. You say that you’d have to look. You will never look.',
  halAgain:
    'He tells you about a policy. He’s the mayor, and nobody has called him that since the spring.',

  answers: {
    'look/read sign': '“DO NOT RING BELL.” Under it, in another hand: “for bell, ring bell.”',
    'ring/attack bell':
      'You look at the bell, and you look at the sign, and you cough. Somebody comes.',
    'talk/ask/take/borrow pen':
      'They have pens! They’re for permits. You could apply for a permit.',
    'apply/ask permit': 'They’d need you to fill it in. In pen.',
    apply: 'They’d need you to fill it in. In pen.',
    'look hal':
      'He has a pin on that says MAYOR, and he has turned it so that it can be read from where you’re standing.',
    'look painting': 'He was the mayor for thirty years. Everybody still says so.',
    'take/eat/look sandwich': 'It’s egg. It’s his.',
  },
};
