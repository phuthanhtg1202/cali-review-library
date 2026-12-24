# Sound, speed, testing

## Sound
- Off at first. A browser only allows sound after a click, so the sound button is also what wakes it.
- Right goes up, wrong goes down, softly. Danger is low and grows. A quiet tick in the last five seconds only.
- `PeaKit.say()` reads English aloud. Lower everything else while it speaks.
- Music, if any: quiet, over 30 seconds before it repeats, and it stops while the teacher explains.
- Effects made in code need no licence. Downloaded sounds go in `CREDITS.md`. Avoid Strudel here: it is AGPL.

## Speed
Aim at an old school laptop with built-in graphics.
- `stage.js` measures itself and steps down through four levels: fewer pixels, thinner fur, smaller shadows. Build for level 1,
  check that level 3 still looks good.
- Draw calls: under about 100 alone, 180 with four teams. Many copies of one thing = one `InstancedMesh`.
- Go easy on real shadows, glass, blur and many lights: these cost most on weak graphics.
- A browser without a screen draws on the processor, so its speed says nothing about a real computer. Report draw calls and
  triangles, say that real speed is not checked, and ask the user to try the slowest computer they have.

## Testing
```bash
sh scripts/run-tests.sh <repo-root> <game> /tmp/shots                  # all parts, three at a time
sh scripts/run-tests.sh <repo-root> <game> /tmp/shots rules solo       # some parts
```
| Part | Asks |
|---|---|
| `rules` | no browser: every rule, thousands of random games, how hard it is |
| `solo`, `powers`, `lose`, `teams` | every scene, by mouse and keys; everyone ends exactly where the rules say; three restarts leak nothing |
| `wide`, `small` | eight screens, alone and four teams: every question fits, nobody behind a panel or in the fog, chips do not overlap |
| `units`, `cards` | all units and lessons start; every question of the library fits (in thirds: `units-1of3`) |

`harness.cjs` moves time itself, so tests are quick and the same everywhere. Then:
1. **Flashing:** `scripts/flash.cjs` through the opening, the scariest scene and the longest camera move, alone and with four teams.
   At most two flashes a second over a quarter of the picture (the safety rule allows three). If it says TOO MUCH, look at the
   moment in a film strip and change the game: slower camera, softer light. Do not change the limit.
2. **Film strips** of every scene: does it spring, is the friend in the picture, are the words covering the action?
3. **Look at the screenshots** at each size, above all the extremes: one team far ahead, everyone with a power-up, a small phone.
   Tests did not notice power-ups lying over the scores or a team hidden in the fog; pictures did. Then teach the test.
4. **A person plays it.** Say plainly that fun, real speed and sound were not checked by you.

Headless Chromium: `require("playwright")` and `chromium.launch()` work with WebGL here with no extra options.
