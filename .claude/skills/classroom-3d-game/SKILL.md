---
name: classroom-3d-game
description: "Design, build and test 3D review games for the PEA Review Library: games one child plays alone or a class plays in teams on one screen, with a clock, using any unit's questions. Holds a command that makes a new working game, the shared game kit, sculpting tools, film-strip and test tools, and three finished examples (Lava Climb, Deep Dive, The Forger). Use it whenever the user asks for a 3D game, an immersive or team review game, Lava Climb, Deep Dive, The Forger, Runaway Train, Meteor Defence, Pass the Bomb or Wake the Giant, or wants to change the art, physics, timing, teams, power-ups, layout or sound of one. For a unit's review page or its presentation use adventure-review-page instead."
---

# Classroom 3D review games

One game, every unit: a game reads `public/reviews/<unit>/review-games-data.js`, so a new unit needs no new code.
The 3D world is the reward and the tension; the English question is always the thing the class is looking at.

## Start a new game

```bash
node .claude/skills/classroom-3d-game/scripts/new-game.mjs . runaway-train "Runaway Train" "Tàu lao dốc"
```

This makes `public/reviews/_3d/runaway-train/` and `scripts/test-runaway-train.cjs`: a whole small game that already
works, in boxes, with the menu, all units, one to four teams, clock, marking, end screen, characters (Lava Climb's, only until the new game has its own) and tests.
Then change it piece by piece, and never leave it broken.

| Step | Do | Read |
|---|---|---|
| 1. Plan | Fill in the one-page design; tell the user in a few lines | `references/game-design.md`, `references/games.md` |
| 2. Rules | Rewrite `rules.js`, simulate children until the risk is a real choice | `references/game-design.md` |
| 3. World and scenes | `world.js`, `scenes.js`: every rule event becomes a little scene | `references/kit.md`, `references/physics-and-motion.md` |
| 4. Art | Sculpt this game's own four characters, the danger, the ground and the prizes; light them | `references/art.md` |
| 5. Power-ups, sound, opening, ending | `powers.js`, icons, `opening()`, `ending()` | `references/kit.md` |
| 6. Test | Every screen, every unit, no flashing, then look at pictures yourself | `references/sound-speed-testing.md`, `references/layout.md` |
| 7. Show | A private preview. When the user agrees, add it to the review games: one entry in `GAMES` and one cover picture (640 x 480, taken from the game) in `public/reviews/_final-review/`, then `scripts/test-menu.cjs` | |

Where the advice came from: `references/sources.md`.

## Rules that do not bend

1. **The words are HTML, never 3D.** Sharp at any distance, right Vietnamese accents, readable by a screen reader.
2. **Physics never decides a result.** Rules decide; scenes end exactly where the rules say; physics is for debris.
3. **Everyone plays every question.** Teams answer the same question at once (cards, hands, mini whiteboards); the
   teacher marks who was right.
4. **The teacher can always pause**, choose slow / normal / fast, and play with the clock stopped.
5. **Exciting, not flashing.** The teacher finds flashing slides hard on the eyes. Tension comes from things getting
   closer, height, speed and sound. No strobes, no full-screen flashes, no blinking; shake is small and short, and off
   under `prefers-reduced-motion`. `scripts/flash.cjs` measures it.
6. **Sound starts off**, with a button to turn it on.
7. **No CDN, no accounts, no trackers, no ads or payments.** Everything is served from `public/`.
8. **Never ask the user to paste an API key in chat**, and never add a model without its source and licence in
   `_3d/CREDITS.md`. Original characters only.

## The finish this user expects

The user's own words, about the first versions:
- *"everything is drawn with so little details. I want like disney style animations and physics"*, *"a jump must feel the
  spring, the bounciness, game must be more dramatic"*. So boxes are for you, not for showing.
- *"there must be powerup icons, lava must rise faster, rocks must break when answers are wrong"*.
- *"as long as lava engulf the character that character loses"*. So no lives: one touch, you see it happen, you are out.
- *"Powerups are a bit hard to use, and I want you to design new characters (take inspiration from the review) for each game"*.
- *"I want the powerups to be more random and not all team gets them"*.

What that means each time:
- **Every game has its own four characters, taken from the review units** (a unit's place, words or guide), each with a face, a
  silhouette you know from far away and one thing it wears. How: `references/art.md`. The game's own creature (a monster, a
  giant, a dragon) is sculpted with a face too.
- **Every move has four parts:** gather (squash), launch (stretch), air, landing (deep squash, bounce, joy). The place
  answers: ledges dip, dust flies, bubbles rise.
- **Wrong is a scene, not a buzzer:** the rock bursts, the clam bites and spits you out.
- **Danger does what it looks like**, fast. The end card waits until the scene is over. With teams the others go on; the
  last one left wins.
- **Power-ups are seen, then used:** they wait in bubbles, the bubble pops when the
  friend arrives, the icon flies to the team's bag. The icon is a photograph of the 3D shape.
- **Power-ups come by luck** (`lib/luck.js`): other places for every team and every game, never one place where all teams get
  something, and surprises that pop up during play, in sight, with the team's name.
- **Power-ups are easy:** a big button with the name and what it does; it works whenever it is tapped, stays on until it has
  helped, and what could save you works by itself at the last moment. A child must never need the right second.
- **The place acts:** it changes as danger grows and as the game goes on (Deep Dive's sun sets with the last question).
- **The camera acts:** an opening flight that shows the goal and the danger, a lean in on a leap, a low shot for the winner.

Judge movement from strips of pictures 0.1 to 0.2 seconds apart (`scripts/film.cjs`), never from one picture or a passing test.

## What is where

| Place | What |
|---|---|
| `public/reviews/_3d/lib/` | the shared kit, the only copy: a fix here reaches every game. List in `references/kit.md` |
| `public/reviews/_3d/lava-climb/`, `deep-dive/`, `the-forger/` | the finished games; copy ideas and scenes from them. The Forger shows how to leave A, B, C, D behind |
| `_3d/units.js` | the unit list. After adding a unit: `node scripts/build-units.mjs <repo-root>` |
| `_3d/vendor/` | three.js and cannon-es, made by `scripts/build-vendor.sh` |
| `template/` | what `new-game.mjs` copies |
| `art/workshop.py` | makes characters with bones, faces and fur or smooth skin. A cast is one small file: `build-climbers.py`, `build-divers.py` |
| `art/sculpt.py` | clay for everything else: soft shapes in code become a `.glb`. `build-sea.py` shows how |
| `art/build-icons.cjs` | photographs a game's power-ups for its buttons |
| `scripts/cast.cjs` | shows a cast as the game does, with eyes, mouth and fur, in any poses |
| `scripts/look.cjs` | looks at a `.glb` from several sides |
| `scripts/film.cjs` | film strips of any moment of a game |
| `scripts/flash.cjs` | measures flashing |
| `scripts/run-tests.sh` | runs a game's tests, three parts at a time |
| `scripts/test-menu.cjs` | the review games menu on every unit page |
| `scripts/harness.cjs` | the checks that are the same for every game |

## In the library

Every unit's games screen shows the same three review games, and only these (the user's choice, December 2026): Team Joust,
Lava Climb and Deep Dive. The Forger is finished but not in the menu; ask first. The menu is `_final-review/games.js`; Team Joust is played there, the 3D games are links.
To check the menu, the links and Team Joust on every unit page (three parts, about a minute together):

```bash
for i in 1 2 3; do node scripts/test-menu.cjs <repo-root> ${i}of3 & done; wait
```

`?unit=<unit folder>` starts a game on a unit and gives its start screen a way back to that unit's games; `&lesson=<id>` picks a lesson; `?quality=0` (best) to `3` (lightest) fixes the picture.

## After changing the kit

A change in `_3d/lib/` can break every game, so run them all (each command takes one to three minutes):

```bash
sh scripts/test-template.sh <repo-root>
```
```bash
sh scripts/run-tests.sh <repo-root> lava-climb
```
```bash
sh scripts/run-tests.sh <repo-root> deep-dive
```
```bash
sh scripts/run-tests.sh <repo-root> the-forger
```

## House facts

- Static site on Cloudflare, no build step: ES modules plus an import map. Modules do not load from a double-clicked
  file, so these games need the website or a local server.
- Data: `window.PEA_REVIEW_GAMES = { unit, lessons: [{ id, label, match, fill, trail }] }`. `trail` is `mc` and `tf`;
  `fill` has options too.
- Many unit pictures are still blank placeholders: a game must work with words alone. The shell shows a picture only when
  it is a real one, and holds back questions that need theirs ("What sport is this?").
- For Book 3 units the user asked for no drawn pictures or icons on the review pages. Ask before adding art tied to a unit.
