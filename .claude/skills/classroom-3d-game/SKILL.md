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
2. **Grey boxes.** The shared parts are already in `public/reviews/_3d/lib/`, the libraries in `_3d/vendor/` and the unit
   list in `_3d/units.js`. Make a folder `_3d/<game>/` beside `lava-climb/`, write its `rules.js` first, and make the whole game work with plain shapes: start,
   question, right, wrong, time up, end, play again, solo and teams. If it is not fun with boxes, art will not save it.
3. **Do not hand over grey boxes as the game.** Shown plain shapes, the user answered: "everything is drawn with so
   little details. I want like disney style animations". Show boxes only if you say it is a rules test; finish to the
   standard in "The finish this user expects" below.
4. **Art, then motion, then sound**, one at a time, checking speed after each. Judge motion from a strip of pictures
   taken 0.1 to 0.2 seconds apart, never from one picture.
5. **Test** (`references/sound-speed-testing.md`) and look at the screenshots yourself: passing tests did not notice a
   team hidden behind the question card; a picture did.
6. **Link it** from the unit pages only when the user agrees.

## Lava Climb, the finished example

`public/reviews/_3d/lava-climb/`: `rules.js` (no 3D), `world.js` (rock, ledges, lava, meadow, sky), `powers.js` (power-ups: shapes, names, bubbles), `climber.js` (fur,
face, springs, every acted scene), `shading.js` (lava light and air for any material), `game.js` (card, menu, camera,
which rule event plays which scene), `style.css`, `art/`. `?unit=<unit folder>` starts on a unit, `?quality=0` (best) to
`3` (lightest) fixes the picture. Tests, about a minute side by side:

```bash
for part in rules solo powers lose teams wide small units; do node scripts/test-lava-climb.cjs <repo-root> $part & done; wait
```

`UNIT=<unit folder>` makes `wide` and `small` check another unit. When a unit gets a `review-games-data.js`, add it to
`_3d/units.js`; the `rules` test fails until it is there.

## The finish this user expects

- **Characters with a face, fur and weight**, not capsules. `art/build-climbers.py` sculpts them (see `references/art.md`).
- **Every jump has four parts:** gather (squash), launch (stretch), air (tuck, a somersault when it is big), landing
  (deep squash, then a bounce back and a cheer). The ground answers too: the ledge dips, dust flies, pebbles fall.
- **Every rule event is a little scene:** wrong = the ledge bursts into its own pillars and the climber falls to the next
  one; caught by lava = the lava climbs over the rock as a wave, up to the chest, one last wave of the hand, gone; win = party, confetti, a low camera.
- **Power-ups are seen, then used:** they float on the same ledges for every team, the bubble pops on landing, and the
  icon flies to the team's bag. The icon is a photograph of the 3D shape (`art/build-icons.cjs`), so both look the same.
  The rules give it at once; the picture shows it on landing. Undoing a mark must give it back.
- **Danger must do what it looks like.** The first version had three lives and threw the climber clear of the lava. The
  user: "as long as lava engulf the character that character loses". So one touch and you are out, and you see it happen.
  The end card waits until the scene is over (`fin` in `game.js`). With teams the others go on; the last one left wins.
- **A target never moves:** let the icon inside a button pulse, not the button.
- **The place acts:** lava heaves, spits and climbs the cracks in the wall; the picture warms as danger grows.
- **The camera acts:** it dives in from the sky at the start, leans in on a leap, follows whoever is moving.

Learned while building it, true for the next game too:

- **Play thousands of games in code before drawing anything.** At first the risky leap was always the best choice and
  the lava caught nobody. Simulate players who are right 40, 55, 70 and 85 % of the time and tune until risk is a choice.
- **Measure every real question on every screen of the game** (question, answers up, marking), not one at random.
- **Look at the extremes:** one team far ahead on a phone sent the camera into the fog; a climber on the last step had
  its head under the rim.
- **Some questions need their picture** ("What sport is this?"). `needsPicture()` finds them and the game holds them back
  until the picture is a real one.
- **Two events can come in the same moment** (time up and lava arrives). The second scene must not cancel the first one's
  flight, or the climber stays where the rules say it is not. The `lose` test caught this.
- **Handheld sway is an angle:** right on a wide screen, it hid a head on a phone. Look at settled phone pictures.
- **Keep shouts off the action:** they sit at the bottom of the picture, because everything exciting goes up.
- When the card is too full: smaller picture, then slightly smaller words, then answers side by side. Never smaller buttons.

## Starter code

`starter/` holds the same parts with a small test bench. After changing one in `_3d/lib/`, copy it here and run both tests.

Every file was run in Chromium with the library's real questions. They are parts, not a game.

| File | Gives you |
|---|---|
| `starter/questions.js` | any unit's questions in one shape; no repeats; missed ones come back |
| `starter/rules.js` | phases, clock, pause, speeds, teams, catch-up; no 3D inside, so easy to test |
| `starter/stage.js` | renderer, light, loop, resize, clean-up; `film: true` adds real shadows, glow and four levels of detail that drop by themselves on a slow computer; `freeze`, `advance`, `draw` for tests |
| `starter/film.js` | the film look: true brightness, glow, heat haze, danger mood (used by `stage.js`) |
| `starter/particles.js` | sparks, lava drops, dust, smoke, confetti in one draw |
| `starter/motion.js` | tweens, an exact jump, a camera that keeps every team in the free part of the screen, plus staged shots, lens kicks, sway |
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
