# 3D art

## A look that works on a projector
Chunky, simple shapes; few colours; one strong silhouette for each thing. Projectors wash out dark scenes and close
colours, so keep a clear light–dark difference between character, ground and sky, and check a screenshot in greyscale.
- **Palette:** sky, ground, danger, reward, plus team colours that appear nowhere else in the world.
- **Characters:** big head, big eyes, short body. Readable at 40 pixels tall. Different shapes, not only colours.
- **Depth:** fog in the sky's colour, large things far away, small things near, slow drifting background.
- **Light:** one warm sun, one sky/ground light. Rounded edges catch it; perfect sharp boxes look unfinished.
- **Fake the costly things:** a dark blob under a character for a shadow, a bright flat material for lava. Real shadows
  only if the slowest school computer copes.

## Where models come from
1. **Built from shapes in code:** rocks, platforms, submarine, bomb. Free, tiny, matches the palette. First choice.
2. **CC0 packs:** Kenney (kenney.nl), Quaternius (quaternius.com), KayKit (kaylousberg.itch.io). Kenney's support page
   and KayKit's pages state CC0; Quaternius is listed as CC0 by others, so check its page. Use one family per game or
   it looks like a jumble. This session's network may not reach these sites: ask the user to download the pack and add it.
3. **Made by the user with an image or 3D generator:** write the prompt for them, as `ART-PROMPTS.md` does for pictures.
   State size, facing, style, palette, "one object, plain background, no text".

Write each one in `public/reviews/_3d/CREDITS.md`: name, author, link, licence, date, changes. No licence, no use.
No models of real people, and no characters from films, games or brands.

## Bringing in a .glb
- Budget: about 5,000 triangles for a character, 500–1,500 for a prop, under 1 MB each, under 5 MB for a game.
- Measure it with `Box3`; scale to a known height; feet at y = 0; turn it to face the camera. Then look at a picture.
- Copy a moving character with `cloneSkinned` (SkeletonUtils), not `.clone()`, or it freezes in a T shape.
- Print the animation names; they differ in every pack. Fade between them, and update the mixer every frame.
- Many copies of one thing: `InstancedMesh`, one draw instead of hundreds.

## Colours in three.js
Give colours as `"#rrggbb"`. A picture used for colour needs `texture.colorSpace = SRGBColorSpace`, or it looks washed out.
`MeshLambertMaterial` is the cheap default; `MeshStandardMaterial` for a few hero objects.
