# The Clockwork Greenhouse — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/skhalimon/makefun-spot-difference-round2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/skhalimon/makefun-spot-difference-round2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game in three hand-drawn scenes: a clockwork
greenhouse of brass gears and lanterns, a coral post office where a turtle
carries the mail, and a sky balloon fair over the rooftops. Every picture
is flat vector art drawn on canvas from data — no images, no fonts, no
network. The right-hand picture quietly disagrees with the left: things
change colour, move, shrink, flip, vanish, or arrive uninvited.

## How to play

- **Mouse:** click either picture where the two disagree. A find rings
  both pictures and ticks the counter down; a miss costs 25 points.
- **Keyboard:** arrow keys or WASD move the ring (mirrored on both
  pictures, Shift for bigger steps), Enter or Space marks it.
  `H` hint (3 per level, −40), `P` pause, `R` restart, `M` mute,
  `1`–`3` jump between levels.
- Quick consecutive finds build a combo worth extra points. Finishing
  under par earns a time bonus and up to three stars. Sound is a tiny
  WebAudio synth — chimes, buzzes and a fanfare, nothing loaded.

Levels: The Clockwork Greenhouse (7 differences), The Coral Post Office
(8), The Sky Balloon Fair (9).

## Run it

Open `game/index.html` in desktop Chrome — it plays offline from its own
files. (ES modules need a server in some browsers; `npx serve game` or
any static server works too.)

To build the entry dossier (Node 22.18 or later):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` with the vendored make.fun library.

Screenshot poses are reproducible: `game/index.html?shot=play&level=2&found=3`
pins a mid-game moment, `?shot=complete&level=1` the settlement card.

## Structure

- `game/index.html` — page, HUD (counter, pips, timer, score), styling
- `game/src/levels.js` — the three scenes as data: objects, differences,
  and the hit-test both pictures share
- `game/src/art.js` — every painter: backdrops and ~30 object types
- `game/src/game.js` — state, input (mouse + keyboard), markers, hints,
  combo scoring, settlement
- `game/src/audio.js` — WebAudio sound effects, synthesized live
- `main.ts` — hands the game in: copies `game/` + `screenshots/`, writes
  `dossier.json`
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged
- `screenshots/` — real Chrome renders of the game

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
