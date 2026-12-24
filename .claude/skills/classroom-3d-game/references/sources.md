# Where this came from

Collected December 2026. Rewritten for this library, not copied; the kit was written for it and tested. The user's own corrections
while Lava Climb and Deep Dive were built count for more than any of it.

- **OpusGameLabs/game-creator** (github.com/OpusGameLabs/game-creator, commit 53676bd; its README and skill files say
  MIT; there is no separate licence file). Read in full or in part: threejs-game, threejs-perf, game-designer,
  game-architecture, game-audio, game-qa, game-3d-assets. Kept: core loop before polish, one place for state, clean
  restarts, instancing, capped `dt`, made-in-code sound, checks after loading a model, looking at screenshots.
- **Left out of it on purpose:** "viral" design (constant motion, a shake every two seconds, colour cycling), which goes
  against calm motion here; Play.fun payments and widgets; asking for API keys in chat; models of real politicians;
  `THREE.Clock`, now retired; a rule against title screens, since a teacher needs one to choose teams.
- **three.js 0.188.0 and cannon-es 0.20.0** package source: Timer, retired features, sizes.
- **adventure-review-page** skill and the teacher's rules in it: calm motion, bilingual text, offline, big targets.
- Asset licences: kenney.nl/support, kaylousberg.itch.io.

Not read: `majidmanzarpour/threejs-game-skills` and `cloudai-x/threejs-skills` look relevant (game UI, 3D models, shaders,
animation) but were not opened, so nothing here comes from them.
