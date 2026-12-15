# TWINLIGHT ARCHIVE

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Gading123-alt/twinlight-archive-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Gading123-alt/twinlight-archive-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Lantern oil is time, hints and score.** Two near-identical procedural paintings hang side by side; the twin carries forgeries from 9 mutation kinds. Oil drains with time, a wrong tap burns 7, a hint burns 10, every find pours oil back with combo interest. 60 campaign cases (12 painted scenes × 5 acts, 5→12 forgeries, 510 total), Blitz and Zen modes, a synchronised magnifier, keyboard reticle, procedural audio, and Madame Vellum — an archivist who remembers every miss and hint per scene and says so in the case file.

## How to play

- **Click** a difference in either painting. Found forgeries get a gilt marker in both panels; the big counter shows how many are **LEFT**.
- **H** hint (shrinking ring, −10 oil) · **M** or **right-click** magnifier lens, mirrored in both panels · **Arrow keys + Enter** keyboard reticle · **P** pause · **R** restart · **N** next case · **A** autopilot demo · **Esc** menu.
- **Campaign**: 60 cases, stars and progress saved locally. **Blitz**: 90-second chained cases. **Zen**: no oil drain.
- The case file names every forgery you find ("The forger stole the lantern of the lantern stall…").

## Run it

Static files, no build step, no network:

```sh
node serve.ts --port 8080   # then open http://localhost:8080
# or serve game/ with any static HTTP server
```

Deterministic screenshot states: `?shot=cover|atlas|blitz|complete&seed=7`. Autopilot: `?auto=1` or press **A** — it plays whole cases hands-free.

## Module map

| Path | Role |
| --- | --- |
| `game/src/main.js` | Game state, oil/combo economy, input, autopilot, screenshot states |
| `game/src/core/cases.js` | 60 cases = 12 scenes × 5 acts, 5→12 forgeries (510 total) |
| `game/src/core/mutations.js` | The forger's 9 tricks, fair-spacing target selection |
| `game/src/core/paint.js` | Panel painter: sky, bands, elements, grain, vignette |
| `game/src/core/kinds-*.js` | 76 element painters (architecture, nature, props, extras) |
| `game/src/core/render.js` | Archive room, HUD, markers, lens, archivist desk, case file |
| `game/src/core/audio.js` | Procedural WebAudio: chime, thud, ambience, fanfare |
| `game/src/core/storage.js` | Stars, archivist memory, best blitz (localStorage, try/catch) |
| `game/src/scenes/*.js` | One file per painted scene (harbor … clock tower) |
| `game/src/data/*.js` | Archivist lines, case notes, mutation descriptions |
| `main.ts` / `vendor/makefun-game.ts` | make.fun dossier handoff (starter pattern) |

Everything is original: names, art (procedural canvas), sounds (oscillators) and writing were made for this entry. No external assets, fonts or libraries.

---

Built for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) — *Make the best spot the difference game*.
