# Concepts, fonts and keeping units apart

Use this when choosing a unit's design. It is a starting point, not a menu to copy: the best concept comes from
the unit's own story, pictures and characters.

## Contents
1. Units so far
2. How to find a concept
3. Idea bank by theme
4. Vietnamese-ready typefaces
5. Repetition checklist

## 1. Units so far

`node scripts/check-page.mjs --list` prints every kit unit's `design` record; keep this table in step.

| Unit | Concept | Navigation | Signature | Type | Palette |
| --- | --- | --- | --- | --- | --- |
| Zoo Rescue (EU1 U6) | dive into a sunny zoo, missions to rescue animals | one-row mission map with picture stops | colour-block sentence builder; grammar slides as full-screen cards with coloured blocks and dots; cages that open in the final mission | Grandstander + Andika | forest green, sunflower, leaf, flamingo, lagoon |
| Dino Discovery (EU1 U5) | Niko's field journal over the valley photo | notebook index tabs (days, field review, practice trail, camp games) | polaroid specimens stamped SPOTTED; binocular sentence lab; film-strip story; field guide that fills in; grammar slides as a pocket notebook spread, new piece swept with highlighter, footprint trail | Baloo 2 + Patrick Hand + Lexend | olive, fossil amber, fern, volcano orange, lake blue |
| Kite Hill Weather (FF2 U10) | a weather station on a windy hill: seven days of weather, then fly the big kite | seven-day forecast strip, each day turns the page into its own sky | word windows with a wooden sill; weather-machine sentence builder; kite that climbs one bow higher per right answer; grammar slides as a station screen with sun dots | Paytone One + Quicksand | twilight indigo, sun yellow, rain blue, coral, leaf green |

## 2. How to find a concept

Ask three questions of the unit:

1. **Where are we?** (a zoo, a park, a town, a kitchen, space) → the frame: the object or place the page *is*.
2. **Who is with us and what are they doing?** (a zookeeper rescuing, an explorer noting, a chef cooking)
   → the verbs of the page: rescue, spot, collect, cook, build, deliver, repair.
3. **What does finishing feel like?** → the big-review ending: all animals free, the field guide full, the
   cake baked, the rocket launched, the map complete.

Then pick an *object* that can hold four lessons and a review: a journal, a cookbook, a passport, a comic,
a board game, a radio, a train line, a calendar, a toolbox, a museum, a postcard rack, a scrapbook. The object
gives the navigation (pages, stamps, stops, drawers, channels) and the textures, and keeps the design coherent.

## 3. Idea bank by theme

| Theme | Frames that fit | Navigation ideas | Signature ideas |
| --- | --- | --- | --- |
| School, classroom, stationery | a pencil case, a sticker album, a timetable | timetable periods, ring-binder tabs | stickers peel and stick onto the page; a chalkboard grammar wall |
| Family, home, rooms | a doll's house cut-away, a family photo album | rooms of the house, album pages | doors that open on words; a family tree that grows |
| Food, kitchen, shopping | a cookbook, a market stall, a lunchbox | recipe steps, aisles, shelves | sentences built as recipe ingredients; a receipt that prints the score |
| Town, places, directions | a bus or train line, a city map, a postcard rack | stops on a line, neighbourhoods | a bus that drives to the next stop; postcards with stamps |
| Body, clothes, weather | a wardrobe, a weather station, a dress-up doll | drawers, a forecast week | dress-up builder (pick clothes → sentence); weather dial |
| Animals, nature, farm | a field guide, a nature trail, a barn | trail markers, barn doors | footprints, collecting stamps, a habitat that fills in |
| Sports, hobbies, abilities | a sports day, a trophy cabinet, a skills badge book | events on a scoreboard, badge pages | medals for each lesson; an "I can / I can't" scoreboard |
| Toys, games, birthdays | a toy box, a board game, a party invitation | board-game squares, gift boxes | a dice-roll practice; presents that unwrap words |
| Space, robots, future | a rocket control panel, a robot repair shop | mission control screens, planets | a countdown launch for the big review; robot parts as sentence blocks |
| Sea, pirates, travel | a treasure map, a submarine logbook, a passport | islands, logbook entries, passport stamps | a treasure chest that unlocks; a sonar that finds words |
| Fairy tale, castle, magic | a storybook, a spell book, a castle with towers | chapters, tower floors | spell ingredients build the sentence; a door that opens when the review is done |
| Time, daily routine, seasons | a clock, a calendar, a diary | hours on a clock face, months | a clock hand that moves through the day's lessons |

Mix a frame from one row with a signature from another when the unit's story calls for it.

Grammar slide decks follow the frame too: recipe cards turned one by one, a train's carriages, a comic strip
frame by frame, a robot screen that boots up, flash cards on a ring, a storybook page turn. The progress
marker can be the unit's motif (footprints, stamps, carriages, stars on a map).

## 4. Vietnamese-ready typefaces

Checked on Google Fonts for a Vietnamese subset (2026-12). `get-fonts.py` refuses a family without one.

| Mood | Display | Reading text |
| --- | --- | --- |
| Rounded, friendly | Baloo 2, Grandstander, Coiny, Paytone One, Calistoga | Andika, Nunito, Lexend, Quicksand |
| Hand-drawn, notebook | Patrick Hand, Mali, Itim, Pangolin, Shantell Sans, Playpen Sans, Gluten | Andika, Lexend |
| Comic, loud | Bangers, Sigmar One, Rowdies, Bungee | Nunito, Be Vietnam Pro |
| Tech, space, robots | Chakra Petch, Exo 2, Saira, Space Grotesk, Dela Gothic One | Be Vietnam Pro, Lexend |
| Storybook, magic, history | Fraunces, Yeseva One, Philosopher, Lora | Merriweather, Alegreya Sans |
| Signs, maps, travel | Barlow Condensed, Kanit, Josefin Sans, Montserrat Alternates | Signika, Be Vietnam Pro |
| Brush, script (titles only) | Sriracha, Pacifico, Mansalva, Arima | — |

No Vietnamese subset (avoid): Fredoka, Lilita One, Chewy, Bree Serif, Sora, Rubik, Spline Sans, Cabin Sketch,
Bagel Fat One. Reading text stays simple and wide for young readers; spend the personality on display type.

## 5. Repetition checklist

Before building, compare the plan with every row of section 1 and `check-page --list`:

- [ ] A different frame (object or place) and a different verb for the child.
- [ ] A different navigation pattern (not a second mission map, not a second set of notebook tabs).
- [ ] A different display typeface (reading text may repeat if it is the best for children).
- [ ] A palette from this unit's theme whose main colour is not close to another unit's (`palette.py`).
- [ ] Word cards drawn a different way (stickers, polaroids, cards in a drawer, items on a shelf…).
- [ ] A different big-review ending (rescue, fill the guide, launch, unlock, bake…).
- [ ] The signature idea belongs to this unit's story.
- [ ] Grammar slides drawn a different way (frame, progress marker, how the new piece is lit).
- [ ] Each lesson's presentation has its own structure (words, grammar, exercises and game in a different way and
      order from the other lessons and from every earlier unit): read every unit's `present.js` first.
- [ ] No coloured stripe along one edge of cards, tabs or notes (the teacher reads it as an AI look).

Two "yes, it repeats" answers are fine when the unit's story makes them right; more means start again.
