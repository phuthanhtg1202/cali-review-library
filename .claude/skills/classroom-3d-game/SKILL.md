---
name: classroom-3d-game
description: "Design, build and test 3D review games for the PEA Review Library: games one child plays alone or a class plays in teams on one screen, with a clock, using any unit's questions. Covers game design, 3D art, physics and movement, screen layout, sound, speed on school computers and testing, with tested starter code. Use it whenever the user asks for a 3D game, an immersive or team review game, Lava Climb, Deep Dive, Runaway Train, Meteor Defence, Pass the Bomb or Wake the Giant, or wants to change the art, physics, timing, teams, layout or sound of one. For a unit's review page or its presentation use adventure-review-page instead."
---

# Classroom 3D review games

One game, every unit: the game reads `public/reviews/<unit>/review-games-data.js`, so a new unit needs no new code.
The 3D world is the reward and the tension; the English question is always the thing the class is looking at.

## Read what the step needs

| Step | Read |
|---|---|
| Choosing or shaping the game, teams, clock, difficulty | `references/game-design.md` |
| Models, colour, light, characters, asset licences | `references/art.md` |
| Jumping, falling, cameras, crumbling, collisions | `references/physics-and-motion.md` |
| Question card, team bar, class screen, phone, Vietnamese | `references/layout.md` |
| Sound, speed on slow computers, testing | `references/sound-speed-testing.md` |
| Where this advice came from, plugins, what was left out | `references/sources.md` |

## Rules that do not bend

1. **The words are HTML, never 3D.** Questions, answers and team names stay in the page over the canvas: sharp at any
   distance, right Vietnamese accents, readable by a screen reader.
2. **Physics never decides a result.** Rules decide; tweens move things exactly where the rules say; physics is for
   debris. A team must never lose because a box bounced badly.
3. **Everyone plays every question.** Teams answer the same question at once (cards, hands, mini whiteboards); the
   teacher marks who was right. No team sits waiting.
4. **The teacher can always pause**, choose slow / normal / fast, and play with the clock stopped.
5. **Exciting, not flashing.** The teacher finds flashing slides hard on the eyes. Tension comes from things getting
   closer, height, speed and sound. No strobes, no full-screen flashes, no blinking; shake is small and short, and off
   under `prefers-reduced-motion`.
6. **Sound starts off**, with a button to turn it on, like the rest of the library.
7. **No CDN, no accounts, no trackers, no ads or payments.** Libraries, models and fonts are served from `public/`.
8. **Never ask the user to paste an API key in chat**, and never add a model without writing down its source and licence.

## Workflow

1. **One-page design first.** Fill in the template at the end of `game-design.md` and show it to the user.
2. **Grey boxes.** Copy `starter/` to `public/reviews/_3d/<game>/`, build the libraries once with
   `bash scripts/build-vendor.sh public/reviews/_3d/vendor`, and make the whole game work with plain shapes: start,
   question, right, wrong, time up, end, play again, solo and teams. If it is not fun with boxes, art will not save it.
3. **Let the user play it** before any art. Ask what felt slow, unfair or confusing.
4. **Art, then motion, then sound**, one at a time, checking speed after each.
5. **Test** (`references/sound-speed-testing.md`) and look at the screenshots yourself: passing tests did not notice a
   team hidden behind the question card; a picture did.
6. **Link it** from the unit pages only when the user agrees.

## Starter code

Every file was run in Chromium with the library's real questions. They are parts, not a game.

| File | Gives you |
|---|---|
| `starter/questions.js` | any unit's questions in one shape; no repeats; missed ones come back |
| `starter/rules.js` | phases, clock, pause, speeds, teams, catch-up; no 3D inside, so easy to test |
| `starter/stage.js` | renderer, light, loop, resize, lower resolution on slow computers, clean-up |
| `starter/motion.js` | tweens, an exact jump, a camera that keeps every team in the free part of the screen |
| `starter/debris.js` | pooled physics pieces for show |
| `starter/sound.js` | sounds made in the browser, no files |
| `starter/index.html`, `layout.css`, `bench.js` | a bench that uses all of them once |

```bash
bash scripts/build-vendor.sh /tmp/vendor
for part in rules solo teams units; do node scripts/test-starter.cjs <repo-root> /tmp/vendor $part /tmp/shots & done; wait
```

## House facts

- Static site on Cloudflare, no build step: ES modules plus an import map. Modules do not load from a double-clicked
  file, so these games need the website (or a local server), unlike pages made of plain scripts.
- Data: `window.PEA_REVIEW_GAMES = { unit, lessons: [{ id, label, match, fill, trail }] }`. `trail` is `mc` and `tf`;
  `fill` has options too. The three units checked gave 98, 113 and 115 usable questions.
- Many unit pictures are still blank placeholders: a game must work with words alone and treat pictures as a bonus.
- For Book 3 units the user asked for no drawn pictures or icons, only prompts. Ask before adding art tied to a unit.
