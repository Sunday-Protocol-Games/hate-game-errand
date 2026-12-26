// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

export default {
  name: 'Dot’s',
  description:
    'You are in Dot’s, where there are nine stools and a pie, and where the four old men are in the corner booth, which is theirs. Dot is behind the counter with a pot in one hand and a pen behind her ear, and she hasn’t written down an order in thirty-one years. The Square is to the east, and Bargain Cavern is to the north.',
  snail: 'There is a snail on the ninth stool. Dot has given it a napkin.',

  pieFirst:
    'It’s the pie. You don’t say anything for a while. Your card has nine holes in it, and Dot punches the tenth, and says that that one’s on the house, and you walk around for the rest of the day like a person who has won something.',
  pieAgain: 'You couldn’t. You look at it, though.',

  penHave: 'You have it. It’s in your shirt pocket, and you’ve checked on it twice.',
  penTake: 'You would sooner take the building. You could ask for it.',
  penRefused:
    '“How’s your mother?” says Dot. You say that she’s good, she’s fine. Dot looks at you, and fills your cup, and the pen stays where it is.',
  penLent:
    '“How’s your mother?” says Dot. You tell her about the knee, and the neighbor’s fence, and the thing with the casserole dish. It takes a while. Dot takes the pen from behind her ear and holds it out. “Never used it,” she says. “Bring it back.” It writes the first time! It writes like a river!',
  returnNoPen: 'You haven’t got it. She has.',
  returnTooSoon: 'You haven’t used it yet. She waves you off with the pot.',
  returned:
    'You bring it back! She puts it behind her ear without looking, as if it had never left.',

  dotBeforeCall:
    '“How’s your mother?” says Dot. You say that she’s good, she’s fine. Dot looks at you, and fills your cup.',
  dotAfterCall:
    '“How’s your mother?” says Dot, and this time you tell her. She nods the whole way through.',

  answers: {
    'order/drink/take/buy coffee': 'It was already in front of you.',
    'talk/ask oldmen':
      'You ask how they are. Walt says that he can’t complain, and Ernie says that he does, though, and Sid laughs, and the other Walt has heard it before and laughs anyway. There’s room in the booth for a fifth.',
    'sit oldmen':
      'It’s theirs. You stand beside it for a moment, and Sid moves over about an inch.',
    'sit *':
      'You sit at the counter. There’s a coffee in front of you. There may always have been.',
    'ask/talk pie':
      '“It’s pie,” says Dot. You ask what kind, and she tells you that it’s the kind that they have.',
    'ask/talk snail': '“What snail?” says Dot. She’s looking right at it.',
    'look dot':
      'She’s seventy-four, and has a hip. The pen behind her ear has been there for thirty-one years, and it looks new.',
  },
};
