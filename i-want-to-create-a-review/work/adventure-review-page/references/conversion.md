# Converting an old page

Read this after `read-old-page.mjs` has shown you what the old page holds, and before writing `unit.js`.

## Contents
1. Where old pages keep their content
2. Mapping old content to the new fields
3. Choosing lesson kinds
4. Theme, hero and guide
5. The final mission
6. What gets left out
7. A plan, written before the code

## 1. Where old pages keep their content

The ≈60 units were built at different times, so there are several families. `read-old-page.mjs` runs the page's
own local scripts in a sandbox and prints the globals they create; that tells you which family you are in.

| Family | Typical globals | Where the content is |
| --- | --- | --- |
| Data + questions files | `EU4_DATA`, `EU4_QUESTIONS`, `DINO_DATA`, `DINO_QUESTIONS` | `*_DATA.lessons[]` with words, grammar, story; questions with `format`/`mode`, `options`, `answer`, `art` |
| Question bank only | `QUESTION_BANK` (main-street-makers style) | one array; `lesson_page` ("Lesson 1 / p.12"), `prompt`, `support_vi`, `controls`, `correct`, `accepted`, `distractors` (a note string), `hint`; words and grammar are in `app.js` or the HTML |
| Themed worlds | `SKYLINE_DATA`, `CHRONO_DATA` + `CHRONO_QUESTIONS`, `SUNSTONE_LESSONS` + `SUNSTONE_GRAMMAR_MAP` + `SUNSTONE_ORIGINAL_STORY`, `PRISMVERSE` (`lessons`, `storyA`, `questions`, `flipCards`) | lessons, grammar maps and a story in separate globals |
| App-only pages | nothing readable (jade-harbor and other Phaser pages, lumenvail, compass) | read `app.js` and `index.html` by hand; word lists are usually arrays near the top of `app.js`, grammar in the HTML |

Some scripts stop early in the sandbox (missing `structuredClone`, `scrollTo`, canvas). The data files run before
the app script, so the globals you need are usually already there; the script lists which files ran.

Also read the unit folder's `README.md`, `QA*.md` or `notes*.md` when present: they often name the book pages,
the target grammar and the story's moral, which the data alone does not.

## 2. Mapping old content to the new fields

See `content.md` for every field. The common translations:

| Old | New |
| --- | --- |
| a lesson's word list (`word`, `vi`, `img`/`art`) | `lessons[i].words[]` with `word`, `vi`, `img` (path under `assets/img/`) |
| a word picture "art kind" `single` | one `img` |
| "art kind" `count` / plural / `duo` | `images: [..]` on the grammar step, or `row.count` on the builder so the stage shows several copies |
| grammar rule text | `grammar.title` + one child-level sentence `say` / `vi`; steps with an example each |
| example sentences with Q/A | `builder` rows: question markup and answer markup per choice |
| a story (`storySteps`, `storyA`, `ORIGINAL_STORY`) | `story.panels[]` (picture + one or two lines each, 3 to 6 panels) and a `story` lesson kind |
| a moral / value line | `remember` box on the story lesson |
| common mistakes in QA notes | `oops` (wrong → right, with a short why) |
| question bank | `questions[]` via `read-old-page.mjs --questions` |

### Questions

`read-old-page.mjs <unit> --questions <GLOBAL.path> --out /tmp/q.json` maps many shapes to the four modes:

- `mc` when there are options (or `correct` + `distractors`), `tf` when the options are True/False,
- `blank` when a typed answer is expected (`accepted` becomes `accept`),
- `scramble` for order/build formats (tokens become `words`).

It is a draft. It prints counts per lesson and mode and lists ids to **check by hand**: options longer than
40 characters usually mean a distractor note was split badly ("Reject bookstore: …"), and a missing answer
means the old item was open-ended. Fix or drop those. Questions that depended on a picture the new page does not
show (for example "Tap the picture") need the picture in `image`, or a prompt rewritten to stand on its own.
Open-ended speaking items ("Tell your partner…") have no checkable answer; drop them, or turn the target line into
a `scramble`.

Aim for 40 to 70 questions, spread over every lesson, with no lesson below 8.

## 3. Choosing lesson kinds

- **Pattern lesson**: the lesson teaches a question and answer about a word set ("Can you…? Yes, I can.",
  "Is it a…?", "There are…"). Give it words, grammar steps and a `builder`. The builder's `pick` is the word set,
  its `choices` the answer forms (Yes/No, one/many, he/she…). Every pick × choice combination needs a row; `check-unit`
  reports missing ones.
- **Story lesson**: the lesson is a picture story with useful phrases. Give it phrase `words` with scene pictures,
  `grammar.kind: "talk"` ("Useful language", 3 to 5 steps), `story.panels`, and a `remember` value box.
  No builder.
- **Mixed / review lesson** (phonics, numbers, a song): words and a short grammar block, no builder unless a real
  pattern exists. Leaving a block out is better than inventing a pattern the unit did not teach.

Keep the old lesson order and count. Use the old page's lesson titles, shortened to two or three words.

## 4. Theme, hero and guide

**Colours: every review gets its own palette that matches its theme.** Children should feel they have walked
into a different world on each unit, so two pages should never share a main colour. Work it out in this order:

1. Run `python3 -I scripts/palette.py public/reviews/<unit>`. It reads the hero picture's main colours,
   suggests a full `theme.colors`, and lists the palettes other new-style units already use, marking any
   that are too close.
2. Adjust the suggestion to the unit's theme, using the old page's `:root` colours where they fit. Some
   starting moods:

   | Theme | deep | accents lean toward |
   | --- | --- | --- |
   | zoo, farm, garden | forest or leaf green | sunflower, leaf, flamingo pink, pond blue |
   | dinosaurs, jungle, safari | olive or khaki brown | fossil amber, fern, volcano orange, lake blue |
   | ocean, harbour, pirates | navy or deep teal | sand gold, sea green, coral, wave blue |
   | space, robots, future city | indigo or steel blue | star yellow, lime, magenta, sky cyan |
   | food, kitchen, festival | tomato red or warm brown | butter yellow, herb green, berry pink, plum |
   | castle, fairy tale, magic | royal purple or wine | gold, mint, rose, lavender blue |
   | weather, seasons, sports | slate blue | sun orange, grass green, red, ice blue |

3. Keep the roles readable: `deep` carries white text (aim for contrast 7 or more), `accent1` and `accent3`
   carry dark text, `accent2` and `accent4` carry white text. Pass the palette to the shared review games with
   `PeaKit.games.mount(host, { colors })` so their wood, parchment and race track match the page.
4. `check-unit.mjs` warns when a colour is hard to read, when `deep` looks like another unit's, or when three
   of the four accents do. "Slightly different" is enough: the same family of greens is fine for two nature
   units as long as the main colour and most accents are clearly their own.

Dino Discovery: olive jungle `#3a4415`, fossil amber, fern, volcano orange, lake blue, where Zoo Rescue is
forest green with sunflower, leaf, flamingo and lagoon.

**Hero.** The best hero is a wide scene (about 16:9 or wider) with room for the title, ideally the unit's own
world picture (valley, zoo, town, castle). Check sizes with Pillow; avoid a portrait image or a single character
for the hero. Put the title in `titleWords` as one to three words, and make sure the longest one fits a 360px screen.

**Guide.** One friendly character from the unit, trimmed to its visible pixels with
`python3 scripts/trim-cutout.py <in.png> <out.webp>`, plus a face crop if the design shows a small portrait. If the unit only has the
character inside a scene, crop by hand with Pillow and say so in the report. The guide's lines (`guide.hello`,
lesson intros, mission texts) are short and in the character's voice.


## 5. The big review's ending

The big review ends with something the child finishes by answering questions, usually 8 to 12 of the unit's
best pictures. Pick an ending from the unit's story and draw it the design's way: something trapped is freed
(Zoo: animals in cages), something hidden is found (Dino: silhouettes in the field guide fill in), something is
built, baked, launched or unlocked. Write the `collect` texts so they tell that story, using `{n}`, `{total}`,
`{word}`, `{vi}`; `lock` is only a hint to the design.

## 6. What gets left out

Old pages sometimes had special activities: a binocular expedition, a sports timing game, a flipbook, a map
quest, a Phaser mini-world, a recording tool, a printable sheet. The new page does not copy them, but its
design may reuse an idea when it fits (Dino's binocular viewfinder became the sentence lab). List every old
activity in your report to the user with what replaces it (a part of the new design, the shared review games,
the question bank), and keep the old page in git history (or with `new-page.mjs --keep` as `index-old.html`
if the user wants it kept live).

If the user wants one back, build it as part of this unit's design (unit code, using the kit for speech,
saving and judging). Move logic into the kit only when another unit needs it too.

## 7. A plan, written before the code

Write these lines in your working notes first; it keeps `unit.js` and the design consistent:

```
Unit: eu1-unit5-dino-discovery, "Dino Discovery", Everybody Up 1 Unit 5
L1 Nature: pattern, 6 words, builder thing × one/many ("Is it a…? / Are they…?")
L2 Activities: pattern, 4 words, builder activity × Yes/No ("Can you…?")
L3 My kite!: story, 6 phrases, 4 panels, remember "Be helpful."
L4 Animals: pattern, 4 words, builder animal × Yes/No ("Can you see…?")
Hero dino-wilderness.webp (1600×900); guide Niko (crop of niko-walk.png)
Theme deep #3a4415 (olive jungle, apart from Zoo's forest green); accents #f6b93b #5a8a28 #e2673a #2f80b5
Design: Niko's field journal (not Zoo's map); index tabs; Baloo 2 + Patrick Hand + Lexend;
  signature: polaroid specimens, binocular sentence lab, film-strip story; ending: field guide fills in (10 items)
64 questions from DINO_QUESTIONS
Left out: Dino Dome sports game, Lesson 3 flipbook (shared games instead); binocular expedition → sentence lab
```
