<p align="center">
  <img src="art/banner.jpg" alt="A rendering made to look like a photograph: the box of An Errand in Median, a Humans &amp; Tax Evasion adventure, stands on a wooden desk beside an old monitor that is running the game. On its cover, somebody in a red coat holds up a glowing envelope before a mailbox the size of a mountain." width="960">
  <br><sub>There is no box. The game is real, and it is free.</sub>
</p>

# An Errand in Median

**A Humans & Tax Evasion Adventure**

It is Tuesday, and you have to mail one form before five o'clock.

This is a text adventure of ordinary difficulty. You type what a person would do, or tap a suggestion. It takes
about fifteen minutes, and there is nobody to fight, though there is a goose.

For mature audiences, 18 and up.\*<br>
<sub>\*There is nothing in here that would harm a 13-year-old. They just have not suffered enough to enjoy it.</sub>

It's set in a town from the tabletop roleplaying game
[Humans & Tax Evasion](https://humansandtaxevasion.com)™, in which demons play humans.

<p align="center">
  <img src="art/tube-kitchen.jpg" alt="The start of the game in amber letters on a curved glass screen: a kitchen, a letter, and a fridge with half an onion in it" width="480">
  <img src="art/tube-pond.jpg" alt="The retention pond on the same screen. You say okay four times to the goose, which does not agree" width="480">
</p>

That is the machine in the arcade on our site. The same game also runs as a plain page of text, with a map, for anyone who
would rather read than squint. The plain page is what's in this repository:

<p align="center">
  <img src="art/page-kitchen.png" alt="The plain page: the story on paper, a line to type on, suggestions to tap, and a map of the town" width="480">
  <img src="art/page-pond.png" alt="The plain page at the retention pond, with the goose" width="480">
</p>

## The HD Remaster

It's a text adventure, so there was nothing to remaster, and it has been remastered. _An Errand in Median: HD Remaster_ is
the same game on a black screen, as if you had called it up with a modem (or in amber, or in the Director's Beige), with sharper words, Period-Accurate Blur, four decimals of Patience, and a commentary by a developer who
wasn't there. It's free too, and it's in [`hd/`](hd/index.html).

<p align="center">
  <img src="art/cover-hd.jpg" alt="The cover of An Errand in Median, in which the same scene is nearly a photograph, with a gold frame and a gold band across it that says HD Remaster" width="300">
  <img src="art/page-hd.png" alt="The remaster's page: gray, green and yellow letters on a black console, sliders for the words and the blur, and a comparison of two identical paragraphs" width="560">
</p>

It uses the original's words, rules and page. A [test](test/remaster.test.js) plays both, and fails if anything differs but the
snail, which was a bug.

## The manual

There's a [manual](manual/an-errand-in-median-manual.pdf), as there used to be one in the box, with a
[booklet](manual/an-errand-in-median-manual-booklet.pdf) to print, fold and staple. Most of its pictures have nothing to
do with the game. What it says about playing is right.

This page gives nothing away. The [walkthrough](docs/walkthrough.txt) and the files in `content/` give away everything.

## Run it

You need [Node.js](https://nodejs.org) 22 or later. There is nothing to install.

```shell
npm run dev      # in a browser, at http://localhost:4340/ and http://localhost:4340/hd/
npm run play     # in the terminal, where the machine starts up first
npm run example  # a much smaller game, on the same engine
npm test
npm run build    # writes dist/, which any web server can serve
```

## Read it

The code is meant to be read, and it's small enough to finish. It's plain JavaScript, with no framework, no
packages and no build step to see past. [How it works](docs/how-it-works.md) follows one command from the
keyboard to the answer, and explains the decisions along the way.

| Folder                 | What's in it                                                                   |
| ---------------------- | ------------------------------------------------------------------------------ |
| `src/engine/`          | Understands a line and finds the rule for it. It knows nothing about this game |
| `src/median/`          | The town: its map, its clock, and what happens in each place                   |
| `src/page/`            | The web page around the game                                                   |
| `src/remaster/`, `hd/` | The HD Remaster: what it changes, and its page                                 |
| `content/`             | Every word the game says                                                       |
| `art/`                 | The box, the logos and the screenshots                                         |
| `manual/`              | The printed manual, to read or to fold                                         |
| `examples/lost-hat/`   | A complete game in one file                                                    |
| `test/`                | Plays the game to the end, and tries every verb on every noun in every place   |

## Make your own

Copy `examples/lost-hat/world.js`, change it, and play it:

```shell
node tools/play.js path/to/your/world.js
```

The engine and the example are yours to use, commercially too. Our town and our writing are not: see below.

## Privacy and security

The game has no accounts, no server and no trackers. A game in progress is kept in your own browser and sent
nowhere. Every answer was written beforehand, so no AI makes anything up while you play.

Each change is tested and scanned, and the scans run again every week. The
[OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Sunday-Protocol-Games/hate-game-errand) for this
repository is public. To report a problem, see the
[security policy](https://github.com/Sunday-Protocol-Games/.github/blob/main/SECURITY.md).

## License

The code is under the [Apache License 2.0](LICENSE-APACHE-2.0.txt). The writing, names and characters are not
licensed, and the fonts have their own license. [LICENSE.md](LICENSE.md) says which files are which.

AI tools helped to make the code and the pictures, under a human's direction.

---

<p align="center">
  <a href="https://humansandtaxevasion.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/hte-initials-on-dark.svg">
    <img src="art/hte-initials-on-light.svg" alt="Humans &amp; Tax Evasion" height="90">
  </picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://github.com/Sunday-Protocol-Games"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/spg-full-light-ink.svg">
    <img src="art/spg-full-dark-ink.svg" alt="Sunday Protocol Games" height="90">
  </picture></a>
</p>

<p align="center"><sub>Sunday Protocol Games™ and Humans &amp; Tax Evasion™ are trademarks of their owner.</sub></p>
