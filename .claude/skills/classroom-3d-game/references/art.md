# 3D art

## A look that works on a projector
Chunky, simple shapes; few colours; one strong silhouette for each thing. Projectors wash out dark scenes and close
colours, so keep a clear light–dark difference between character, ground and sky, and check a screenshot in greyscale.
- **Palette:** sky, ground, danger, reward, plus team colours that appear nowhere else in the world.
- **Characters:** big head, big eyes, short body. Readable at 40 pixels tall. Different shapes, not only colours.
- **Depth:** fog in the sky's colour, large things far away, small things near, slow drifting background.
- **Light:** one warm sun, one sky/ground light. Rounded edges catch it; perfect sharp boxes look unfinished.
- **Rich first, lighter by itself:** build for a good computer and let `stage.js` step down (pixels, fur layers, shadow
  size) when frames come slowly. Do not flatten the art for everyone because one school computer is slow.
- **Make the danger the light.** Lava lights everything from below, fading with height (`lava-climb/shading.js`). It ties
  the scene together more than any lamp. Keep it orange: too much brightness turns lava pale yellow and washes faces out.

## Where models come from
1. **Sculpted here with code.** For creatures, shells, corals, rocks: `art/sculpt.py` (soft shapes blended together, with colour,
   shade and glow in the corners of the mesh, each moving part its own node; `build-sea.py` is the example, about a minute a
   thing). Look at it with `scripts/look.cjs` from the front, side and three-quarters before it goes into a game. For
   characters with bones see "A game's own cast" below. `art/build-textures.py` paints seamless rock and lava. First choice for heroes: original and ours.
   Rocks, platforms, plants: shapes in code, with a rock picture, bumps, uneven sizes and colours on top.
2. **CC0 packs:** Kenney (kenney.nl), Quaternius (quaternius.com), KayKit (kaylousberg.itch.io). Kenney's support page
   and KayKit's pages state CC0; Quaternius is listed as CC0 by others, so check its page. Use one family per game or
   it looks like a jumble. This session's network may not reach these sites: ask the user to download the pack and add it.
3. **Made by the user with an image or 3D generator:** write the prompt for them, as `ART-PROMPTS.md` does for pictures.
   State size, facing, style, palette, "one object, plain background, no text".

Write each one in `public/reviews/_3d/CREDITS.md`: name, author, link, licence, date, changes. No licence, no use.
No models of real people, and no characters from films, games or brands.

## A game's own cast
Every game has its own four, one for each team colour (blue, red, yellow, green), taken from the review units.
1. **Look at the reviews first:** unit names, `ART-PROMPTS.md` (guides and places), the words in `review-games-data.js`. Take an
   idea, not a drawing: Deep Dive's penguin comes from Zoo Watch, the crab with a sun hat from Crab Club Beach, the starfish from
   Star Forecast, the snorkelling turtle from Adventure Games. Animals that fit the place, and words the children know.
   The textbook's own people and mascots stay in the textbook.
2. **Four silhouettes:** tall, wide, pointed, round. Cover the colours: can you still tell who is who? One thing each wears.
3. **Write `art/build-<cast>.py`:** copy `build-divers.py`. `workshop.py` blends the shapes, makes the mesh, colours, fur
   length, soft shadows, shine and bones. Useful: `m.both` (left and right), `paddle` (flippers), `ring`, `dots` (bumps),
   `m.paint` (patterns), `m.crisp` (clean colours), `hard=True` (hats, shells, goggles), `m.meta` (`fur`, `arm`, `elbow`, `wear`).
   `uv venv v && uv pip install --python v/bin/python bpy scipy scikit-image`, then about 20 seconds for four, 250 to 530 KB each.
4. **Look:** `node scripts/cast.cjs <repo-root> <folder> out.png cheer,shock,brave,sad`. Do raised arms hide the face? Lower
   `m.meta["arm"]`. Is the hat visible from the front? Do the claws reach the floor? Turn it round (last number 2.6) too.
   Also `build-detectives.py` (The Forger: owl, robot, giraffe, frog, fox) and `build-museum.py` (a marble statue, painted pictures);
   `node art/bake-gallery.cjs <repo-root>` photographs the cast as funny portraits.
5. **Use it:** files in the game's own `art/`; `castFiles(new URL("./art/", import.meta.url))` in the world file. Give the
   characters' names in the menu (`picks.who`): Penguin, Crab, Starfish, Turtle. The tests need no change.

## What makes a character feel alive
- **Fur** is 10 to 20 see-through copies of the skin, each a little further out; thin tips, dark roots, bends with speed.
- **Eyes:** big, wet, two highlights, coloured rings, a lid that follows the mood. Clamp how far they turn: eyes rolled out
  of sight look broken. Half-closed lids look bored, so rest with the lids up.
- **Every joint is a spring.** A pose only sets where the springs want to go, so ears, arms and belly overlap by
  themselves. Squash keeps the volume: shorter means wider. Stretch over about 1.35 stops looking like the same animal.
- **Between events** they blink, look about, look down at the lava, shiver when it is near.

## Bringing in a .glb
- Budget: under 1 MB a file, under 5 MB for a game. Whole scenes so far: 0.3 to 0.8 million triangles alone at the lightest level,
  up to 1.9 million with four teams; `stage.js` lowers detail by itself. Not yet measured on a school computer.
- Measure it with `Box3`; scale to a known height; feet at y = 0; turn it to face the camera. Then look at a picture.
- Copy a moving character with `cloneSkinned` (SkeletonUtils), not `.clone()`, or it freezes in a T shape.
- Print the animation names; they differ in every pack. Fade between them, and update the mixer every frame.
- Many copies of one thing: `InstancedMesh`, one draw instead of hundreds.

## Colours in three.js
Give colours as `"#rrggbb"`. A picture used for colour needs `texture.colorSpace = SRGBColorSpace`, or it looks washed out.
`MeshLambertMaterial` is the cheap default; `MeshStandardMaterial` for a few hero objects.
