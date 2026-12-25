# An Errand in Median

A text adventure of ordinary difficulty. It is Tuesday, and you have to mail one form before five o'clock.

It takes about fifteen minutes, and there is nobody to fight. For mature audiences, 13 and up.

It's set in a town from the tabletop roleplaying game
[Humans & Tax Evasion](https://humansandtaxevasion.com)™, in which demons play humans. This page gives
nothing away. The files in `content/` give away everything.

## Run it

You need [Node.js](https://nodejs.org) 22 or later. There is nothing to install.

```shell
npm run dev      # in a browser, at http://localhost:4340/
npm run play     # in the terminal
npm run example  # a much smaller game, on the same engine
npm test
npm run build    # writes dist/, which any web server can serve
```

## Read it

The code is meant to be read, and it's small enough to finish. It's plain JavaScript, with no framework, no
packages and no build step to see past. [How it works](docs/how-it-works.md) follows one command from the
keyboard to the answer, and explains the decisions along the way.

| Folder               | What's in it                                                                   |
| -------------------- | ------------------------------------------------------------------------------ |
| `src/engine/`        | Understands a line and finds the rule for it. It knows nothing about this game |
| `src/median/`        | The town: its map, its clock, and what happens in each place                   |
| `src/page/`          | The web page around the game                                                   |
| `content/`           | Every word the game says                                                       |
| `examples/lost-hat/` | A complete game in one file                                                    |
| `test/`              | Plays the game to the end, and tries every verb on every noun in every place   |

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
[OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Sunday-Protocol-Games/hate-errand) for this
repository is public. To report a problem, see the
[security policy](https://github.com/Sunday-Protocol-Games/.github/blob/main/SECURITY.md).

## License

The code is under the [Apache License 2.0](LICENSE-APACHE-2.0.txt). The writing, names and characters are not
licensed, and the font has its own license. [LICENSE.md](LICENSE.md) says which files are which.

AI tools helped to write the code, under a human's direction.
