# The game kit (`public/reviews/_3d/lib/`)

A game is five small files on top of the kit: `rules.js` (no 3D), `world.js` (the place), `scenes.js` (acting), `game.js`
(which event plays what) and `powers.js` (its power-ups). The template has the first four.

| File | Gives you |
|---|---|
| `shell.js` | the whole page: menu, units, card, clock, team chips, marking, power-up buttons, keys, saved choices, end screen |
| `game.css` | its look at every screen size; a game's `style.css` only sets colours (and its own small extras) |
| `friends.js` | moves any cast from `art/workshop.py`: every joint is a spring; poses, jumps, swims, faces. `castFiles(folder)` |
| `luck.js` | who gets a power-up, which one and where: dealt anew for every game, with surprises. No 3D, used by `rules.js` |
| `powers.js` | power-ups in bubbles and their shapes: `ice shield rocket clue tank fins lamp lucky safe glass magnet` |
| `questions.js` | any unit's questions in one shape; no repeats; missed ones come back after four others |
| `stage.js`, `film.js` | drawing, light, shadows, glow, four levels of detail that drop by themselves on a slow computer |
| `motion.js` | camera: `frame` everyone in the free part, `shot` for staged pictures, `kick`, `bump`, `speed.rate`, `speed.max` |
| `particles.js` | one draw for all: 0 sparks, 1 drops, 2 dust, 3 paper, 4 air bubbles |
| `debris.js` | tumbling pieces, for show only |
| `sound.js` | every sound, made in the browser |

## Rules a game must have
`createX({ deck, players, on, ... })` gives `state, next, answer, hold, reveal, mark, pause, tick, ready, use, ranking, winners`.
`state` needs `phase, solo, speed, paused, round, q, picked, left, total, gone, missed, end, teams[]`; a team needs
`right, out, result`, and `item, armed, boost` when there are power-ups. `phase`: ready, question, hold, reveal, over, plus your own.
Events go out through `on({ type, state, team })`: always `question, hold, reveal, over, pause`; `item` and `use` for power-ups; the
rest are yours. **Results count only on `next()`**, so the teacher can undo a wrong tap, power-up and all.

## Power-ups that are easy to use
The child has a question to read, so using a power-up may not need good timing. Both games do it like this; keep it so:
- `ready(i)` is true at any time, also while the answer is shown. What cannot help now goes into `team.armed` and starts with the next
  question (`wake()`); `use` then comes twice: first with `later: true`, then with `armed: true`.
- A boost stays on after a wrong answer, until a right one has used it. A clue waits for a question with enough answers.
- What saves you (ice, tank) works by itself in the last moment: `use` with `auto: true`.
- In `powers.js` each one has `en, vi, color, say, viet` (the list before the game), `tip` (on the button), `on` (after the tap),
  `wait` (why not now), `auto` (no button). The shell draws the button: wide beside the chip for one player, one in every team's chip.

## Power-ups that come by luck
- `rules.js`: `const luck = createLuck(s, { first, last, kinds, at: (t) => t.steps })`. It fills `state.items`, one `{ ledge: kind }` for
  each team. `luck.surprise()` with every new question gives `{ team, item, ledge }` or null: send it as a `drop` event. `luck.again(i)`
  deals one team anew.
- The world makes `createPowers(root, { places, use, ... })` with every place there could ever be; the game calls
  `world.powers.deal(state.items)` in `create`, `put(team, ledge, kind)` on `drop`, and `sync(team, taken, items)` after an undo.
- A surprise nobody sees is no surprise: `peek` in `game.js` keeps it in the picture for four seconds, away from the words.
- Luck may be wild but not cruel: nobody is more than two ahead in what luck gave. Change the chances in `LUCK`, then simulate.
- Tests switch luck off: `begin()` calls `__game.deal(places)`, so give the harness `places`. `state.luck = 1` makes a surprise certain.

## Hooks (`createShell({ hooks })`)
- Must: `build(again)`, `aim(now)`, `create({ deck, on })`, `opening()` → `{ seconds, script: [[seconds left, job]] }`,
  `chip(t, i)` → `[label, number, more html]`, `ending(s, winners)` → `{ head: [en, vi], more }`.
- May: `heard(e)` plays the scene for an event; `phase(s)` → `{ body, foot, next, small }` for your own cards or buttons;
  `act(cmd, n)` hears your buttons (`data-do="home-2"` → `"home", 2`); `waiting()` holds the end card back until the scene is
  over; `over()`, `mark`, `chips`, `bar`, `menu`, `late` (last five seconds), `intro`, `detail`.
- `phase(s)` may also give `untimed: true` (no time bar). `intro()` may give `how: [en, vi]`, one sentence on the ready card.
- A game whose questions are not A, B, C, D: `createShell({ read, clocked, ownVoice, words: { count } })` (The Forger). `read(data, { lessons })`
  makes its own questions, `clocked` lists the phases with a clock, `ownVoice` means the game says the answer itself, when the scene is ready.
- Its test gives the harness `enter` (walks to the first question), `dress(s, q, phase)` (puts any question on the card) and `cardPhases`.
- Helpers on `ui`: `shout(en, vi, { seconds, high })`; `together(what, i, job)` makes one shout for several teams;
  `arrive(i, pop)` sends a power-up's icon to the bag; `teamRow(cmd, on, lit, small, off)`; `best(key, me, better)`; `free()`.
- Keys come free: A–D, Enter, P, 1–4 for `teamRow` buttons, S or QWER for power-ups.
- Call `ui.tick(real)` first in your own tick. Everything a test needs is in `window.__game`; add yours in `ui.open({ ... })`.

## Acting
A scene is a generator: set where the springs want to go, then `yield` seconds or a test.
```js
*hop(to) { goTo("crouch", 1.3); yield 0.27; goTo("fly", 2.2); S.squash.v += 7; leap(to, { over: 0.95 }); yield () => !m.flight;
           goTo("land", 1.6); S.squash.v -= 7; say("land"); yield 0.15; goTo("cheer"); yield 0.75; goTo("stand"); m.idle = true; }
```
`goTo(pose, how much)`: stand crouch fly float fall land cheer tada shock scared brave sad phew. `S.<joint>.v +=` kicks a joint.
`leap` is an exact arc, `swim` an exact curve (`water: true` friends hang and kick). `say(x)` reaches `friend.on(x, ...)` in
`game.js`, which adds sound, dust and camera. `friend.play(scene, home)`; `taken(scene)` for someone who is lost; `vanish()`.

## Traps we fell into
- `paint(material, more, key)` must pass `more` on to `material.onBeforeCompile`: it draws the fur and the irises. Forget it
  and the eyes are white balls. Two materials with different shaders need different keys.
- Two events can come in the same moment (time up and lava arrives). The second scene must not cut the first one's flight.
- A scene cut short, a restart in mid-air and reduced motion must all end at `spot(team, n)`.
- Mark shared geometry, textures and materials `keep`, or the second game starts with broken friends.
- Shouts sit at the bottom of the free part. When the action is at the bottom, use `high: true` and leave headroom in `aim`.
- What must still happen when the class taps Next early (a power-up on its way) is marked `keep` in The Forger's `after()`.
- Tests may not wait for luck: solo games go on by themselves after a right answer unless the clock is off.
- Fog starts behind the friends, however far back the camera goes: with four teams far apart on a phone it is very far.
- The camera must not race past light and dark things: `rig.speed.max`.
