# makefun-double-take

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xiaoyingbuddy-pixel/makefun-double-take/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xiaoyingbuddy-pixel/makefun-double-take/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Double Take is an original spot-the-difference game in plain HTML canvas: five hand-drawn picture
sets (The Collector's Desk, The Night Bazaar, The Greenhouse at Dawn, The Observatory at Midnight,
The Coral Tidepool) with 41 differences between them, each set drawn twice side by side so the
second copy carries the changes you have to catch.

- **41 differences in five sets**, 7 to 9 per set, each set with its own palette, props and pace.
- **Chain bonus**: find two differences within six seconds of each other and the next find pays
  +50, then +100, then +150, with a chain meter in the header.
- **Three hints per set**: a dashed ring pulses over an unfound difference for a moment, at the
  cost of ten seconds on the clock.
- **Pressure you can see**: a draining timer bar that runs mint to amber to rose, a wrong click
  costs four seconds and breaks the chain.
- **Mouse and keyboard**: click a difference in either picture, or move the jade reticle with the
  arrows or WASD and press Space to find it; Tab hops the reticle to the other picture.
- **Sound**: short synthesized Web Audio chimes — a rising two-note chime per find that climbs with
  the chain, a dull thud for a miss, a sweep for a hint, a fanfare for a cleared set. `M` mutes.
- **Offline**: static files under `game/`, no build step, no network request, no library.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

Or play it locally with `node --experimental-strip-types serve.ts` and open http://localhost:8080 —
`game/index.html` plays straight from the folder in desktop Chrome.

### Source map

| file | job |
| --- | --- |
| `game/index.html` | the page: one canvas, one module script |
| `game/src/main.js` | boot, the frame loop, the screenshot staging |
| `game/src/layout.js` | stage geometry, palette, scoring rules |
| `game/src/paintkit.js` | canvas primitives (shapes, gradients, colour mixing) |
| `game/src/backdrops.js` | the five painted backdrops |
| `game/src/props.js` | painters for the props of the first three sets |
| `game/src/props-new.js` | painters for the props of the last two sets |
| `game/src/scenes.js` | the picture sets: props, differences, clickable hotspots |
| `game/src/world.js` | the rules: finds, misses, hints, chain, clock, score |
| `game/src/controls.js` | mouse, keyboard, reticle |
| `game/src/sound.js` | synthesized sound effects |
| `game/src/painter.js` | draws the HUD, both pictures, markers and overlay cards |
| `game/src/shots.js` | deterministic frames for the screenshots |

---

<sub>Entered on [make.fun](https://make.fun/?ref=h8951z3x&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
