# How it works

A text adventure looks as if it understands English. It doesn't, and this guide shows what it does instead.
We'll follow one command, `Look in the fridge!`, from the keyboard to the answer.

## 1. A line becomes a command

[`src/engine/parser.js`](../src/engine/parser.js) first makes the line boring: lowercase, no punctuation, no
"the". That leaves `look in fridge`.

Then it looks for one verb and any number of nouns, using the lists in
[`vocabulary.js`](../src/median/vocabulary.js). Each entry is an id and a regular expression:

```js
['look', /^(look at|look in|look inside|…)\b/][('fridge', /\b(fridge|refrigerator|icebox)\b/)];
```

The result is a small object:

```js
{ text: 'look in fridge', verb: 'look', rest: 'fridge', nouns: ['fridge'] }
```

There is no grammar. "Ask Dot for the pen" and "pen, ask Dot" name the same things, and for a game this size
that's enough. What it can't do is tell "put the hat on the cat" from "put the cat on the hat". If your game
needs that, this is the file to change.

**Order matters for verbs.** The first match wins, so "look for" has to be tried before "look".

## 2. A command finds a rule

Everything that can happen is a rule: a pattern, and a response.

```js
rule('look/open/search fridge', lookInFridge);
rule('sit *', 'You sit down for a moment. You make the noise.');
```

[`src/engine/rules.js`](../src/engine/rules.js) tries the rules in order and uses the first one that fits. That
single decision does a lot of work:

- **A place can override the world.** Sitting in the Square is a rule of the Square. Sitting anywhere else falls
  through to the general rule at the end of the list.
- **There are no special cases in the engine.** A locked door, a joke and a cheat code are all rules.
- **It has a price.** A general rule put too early hides everything after it, and nothing warns you. The order
  is therefore in one place, at the bottom of [`src/median/index.js`](../src/median/index.js).

The game has a few hundred rules, and searching a list of that length takes far less time than a key press.
A cleverer lookup would be more code, and nobody could feel the difference.

## 3. A rule changes the state

`lookInFridge` lives in [`src/median/places/kitchen.js`](../src/median/places/kitchen.js). It counts how often
you've looked, because the third time is different:

```js
const looks = game.count('fridge');
```

All the game remembers is one plain object:

```js
{ place: 'kitchen', minutes: 780, patience: 500, flags: { keys: true }, counts: { fridge: 2 }, … }
```

Since it's only data, saving a game is `JSON.stringify`, and a test can start in the middle of the story by
writing down the state it wants.

Patience shows as `4.75` and is stored as `475`. Money is usually handled the same way, and for the same reason:
0.1 + 0.2 is not quite 0.3 in floating point, and small errors add up.

## 4. The answer goes back

A rule never touches the screen. It calls `game.say(…)`, which adds to a list, and `game.send(line)` returns
that list to whoever asked. The caller can be:

- the web page, [`src/page/play.js`](../src/page/play.js)
- the terminal, [`tools/play.js`](../tools/play.js)
- a test

The terminal also shows a machine starting up, before the opening. [`startup.js`](../src/median/startup.js) only says what
to show and how long to wait, for the same reason: a glass, a terminal and a test can each do it their own way.

This is the most useful idea in the repository. The rules don't know about the screen, so the whole game can be
played thousands of times in a second, without a browser.

The [HD Remaster](../src/remaster/index.js) is built on the same idea. It's the whole of the original game, with a different
`say`: a sentence about the snail comes out as something else, and every other one goes straight through. No rule was
copied, so a correction to the original is a correction to both.

## Why the words are in another folder

`content/` has the writing and `src/` has the logic. So a sentence can be corrected by somebody who doesn't
write code, and the logic can be read without scrolling past the jokes. It also keeps the license simple: the
code is free to use, and the writing isn't.

## How it's tested

| File                                           | What it asks                                                                      |
| ---------------------------------------------- | --------------------------------------------------------------------------------- |
| [`engine.test.js`](../test/engine.test.js)     | Do the parser and the rules work, with a tiny vocabulary of their own?            |
| [`town.test.js`](../test/town.test.js)         | Can the game be won, by typing and by tapping? Can anything be done out of order? |
| [`typing.test.js`](../test/typing.test.js)     | Does every verb, on every noun, in every place, get a real answer?                |
| [`remaster.test.js`](../test/remaster.test.js) | Is the HD Remaster the same game, apart from the snail?                           |

`typing.test.js` is worth copying. The mistakes in a text adventure hide in combinations that nobody thought of, and
there are few enough combinations to try them all.

## Things to try

1. Give the kitchen something new to look at. You only need a line in `content/places/kitchen.js`.
2. Add a third room to the [example](../examples/lost-hat/world.js).
3. Teach the parser "it", so that "take coat" can be followed by "look at it". Where would you remember the last
   noun, and what should happen when there isn't one?
