# The games: three finished, four waiting

## Lava Climb (`_3d/lava-climb/`)
- **Goal:** Get out before the lava gets you.
- **Cast:** four furry climbers: a round bear, a horned bull, a tufted bird, a spiky lizard.
- **Right / wrong:** climb a step / the rock breaks and you fall one.
- **Clock:** the lava. It rises 1.4 to 2.1 steps in a full question. One touch and you are out.
- **Risky choice:** every third question is a big leap: up 3 or down 3.
- **Power-ups:** ice (lava stops; freezes by itself when the lava touches you), rocket (+2 on the next right answer), shield (saves
  you once, by itself), clue (alone).
- **Ends:** at the top, or when one team is left. 8, 12 or 16 steps.
- **Worth copying:** breaking ledges, lava that climbs over the rock and swallows, the leap in slow motion.

## Deep Dive (`_3d/deep-dive/`)
- **Goal:** Bring the most treasure home before sunset.
- **Cast:** penguin with goggles (Zoo Watch), crab with a sun hat (Crab Club Beach), starfish with a treasure hunter's scarf (Star
  Forecast), turtle with a snorkel (Adventure Games).
- **Right / wrong:** dive one clam deeper and take its treasure (clam 1 = 1, clam 8 = 8) / the clam bites and air is lost.
- **Clock:** your air bubble, faster when deeper. No air: the Gulper rises from the dark and swallows you and your bag.
- **Risky choice:** treasure counts only on the boat. Swim home, or go deeper? Alone after every question, teams every second one.
- **Power-ups:** clue, air tank (opens by itself when the air is gone), flippers (two clams on the next right answer), lamp (scares the monster away once, by itself).
- **Ends:** at sunset (10, 15 or 20 questions), or when one team is left.
- **What the simulation said** (alone, 15 questions): never going home is eaten in 86 to 95 % of games. Going home after every treasure
  is safe but brings only 8 to 13 treasures. Going home when the red warning shows is best: 24 to 64 treasures, never eaten. So the
  warning makes it fair for children and rewards those who listen. To make it more daring, warn later or less exactly.
- **Worth copying:** a creature with a queue of victims, the acted home trip, coins that fly to the chest, a day that ends.

## The Forger (`_3d/the-forger/`) · finished, not in the review games menu yet
- **Goal:** the most coins. Not a race and no A, B, C: teams lie, look closely and bet.
- **Cast:** owl with a monocle (Tick Tock Day), robot with a bow tie (Clockwork Archive), giraffe with a beret (Zoo Watch), frog with a
  detective hat (River Rangers), and a fox in a top hat who sells the paintings.
- **Teams:** one team is the forger. The others close their eyes; it sees the true sentence and keeps it or swaps in a fake. Then the
  others show thumbs (real or fake) and fingers (1 to 3 coins). Right: the museum pays. Wrong: the forger gets the coins. Everyone
  forges equally often, and nobody is ever out, also with no coins.
- **Alone:** the fox forges. "It's real", or tap the wrong word. The right word pays the bet, another word one coin.
- **Clock:** a candle on the fox's desk. **Risky choice:** how many coins; the last round is golden (double).
- **Power-ups:** lucky coin (next win double), safe (saves the coins once, by itself), magnifier (alone), magnet (teams, takes two coins).
- **The truth:** drums and dark, the hammer, and only then the paint melts and shows the forger's face, or the painting wakes up.
- **Fakes** (`paintings.js`): 5,466 paintings from 87 units. A fake must be wrong for everyone: broken grammar, a wrong answer about a
  text on the card, a wrong word for a Vietnamese meaning. "She" for "He" is only another sentence, so it is never used.
- **What the simulation said** (alone, 15 paintings, 2 coins when sure and 1 when not): right 40 / 55 / 70 / 85 % of the time wins about
  8 / 50 / 94 / 100 %. The same bet every time wins only 59 % at 70 %: the game rewards knowing what you know.
- **Worth copying:** the melting picture (`uMelt` in `world.js`), the cloth (`cloth.js`), coins that fly from pile to pile, a secret phase.

## Waiting
- **Runaway Train:** switch the points before the junction; right = the safe track. Danger: the broken bridge. Risk: a faster track.
  Cast ideas: Zoo Train, Gate 8, Two O'Clock Airport.
- **Meteor Defence:** teams charge one shield together; the whole class wins or loses. Risk: save the city's left or right side.
  Cast ideas: Robot Routes, City Heroes, Star Forecast.
- **Pass the Bomb:** a friendly fizzing parcel jumps to the next team after a right answer. Risk: hold it for double points.
  Cast ideas: Toyworks, Present Shop, Milkshake Diner.
- **Wake the Giant:** creep past a sleeping giant; wrong answers make noise. Risk: tiptoe or run.
  Cast ideas: Dino Bike Park, Dragon First Day, Chippy's Closet.
A new one should differ from the finished ones in its movement and in its choice, not only in its picture, and brings its own cast (`art.md`).
