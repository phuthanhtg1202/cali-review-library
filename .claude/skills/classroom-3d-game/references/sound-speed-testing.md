# Sound, speed, testing

## Sound
- Off at first. A browser only allows sound after a click, so the sound button is also what wakes it.
- Right goes up, wrong goes down, softly. Danger is low and grows. A quiet tick in the last five seconds only.
- `PeaKit.say()` reads English aloud. Lower everything else while it speaks.
- Music, if any: quiet, over 30 seconds before it repeats, and it stops while the teacher explains.
- Effects made in code need no licence. Downloaded sounds go in `CREDITS.md`. Avoid Strudel here: it is AGPL.

## Speed
Aim at an old school laptop with built-in graphics.
- Under about 100 draw calls and 100,000 triangles (the bench uses 5 and about 9,000).
- `stage.js` measures itself and lowers the resolution when it falls under about 36 pictures a second.
- Go easy on real shadows, glass, blur, bloom and many lights: these cost most on weak graphics.
- three.js is about 209 KB zipped, cannon-es 36 KB. Load models before play starts, and show progress.
- A browser without a screen draws on the processor, so its speed says nothing about a real computer. Report draw calls
  and triangles, and ask the user to try the slowest computer they have.

## Testing
Split the checks so they run at the same time, each under a minute.
1. **Rules, no browser:** no repeats, missed questions return, marking order changes nothing, every unit loads.
2. **Alone:** right, wrong, time up, pause, end, play again three times with no growth in `renderer.info.memory`.
3. **Teams:** marking, catch-up, every character in view at every screen size.
4. **All units** open with no message in the console.
5. **Look at screenshots** at each size, and in the middle of the action. Tests miss ugly, tiny and hidden.
6. **A person plays it.** Say plainly that fun, real speed and sound were not checked by you.

Headless Chromium: `require("playwright")` and `chromium.launch()` work with WebGL here with no extra options.
