# Presentation mode (present.html)

Every review page has a second page for the teacher: `present.html`, put on the class screen. It walks the
whole unit one small step at a time: each lesson's words, exercises and games, the story, the grammar step by step
with questions after each step, then a big review. **Every presentation is its own:** how the words come in, how the
grammar is shown, the exercises and the games change from lesson to lesson and from unit to unit (section 3). The teacher drives it with arrow
keys, clicks or taps; the children watch, say, point and answer.

The slides themselves are shared: `public/reviews/_kit/present-kit.js` builds and runs them from
`assets/js/unit.js`, and `public/reviews/_kit/present-base.css` lays them out with no look of its own. **The look is
the unit's own**, in `assets/css/present.css`: the review page's fonts, palette and motifs on every slide, so the
presentation feels like the same place as the page. A unit writes no slide code.

Examples on the kit: Monster Lab (`eu2-unit1-monster-lab`, a lab monitor where every experiment runs in its own
order and layout, with an "opposites" slide of its own: **the model for running order**), Dino Discovery
(`eu1-unit5-dino-discovery`, Niko's field journal: ruled paper, taped-in photos, handwriting for Vietnamese) and
Pip's Food Festival (`eu1-unit4-pips-food-festival`, a festival menu). Dino and Pip still use the plain order.
Star Forecast (`ff4-unit7-star-forecast`) is **the model for the book's own parts**: a forum reading taught post by post,
a song, a mission plan, a listening, notes to write from, all as its own `kinds`.
Zoo Rescue's presentation was built before the shared slideshow and runs its own code; take the feel from it only.

## Contents
1. Files and load order
2. Options (assets/js/present.js)
3. The running order: each lesson its own shape
4. Controls
5. The look (assets/css/present.css)
6. Checks

## 1. Files and load order

```
present.html               start screen and the show's frame: the kit fills the elements with the pv… ids
assets/js/present.js       window.PeaPresent.start({ … }): chapter name, lesson tints, questions, closing line
assets/css/present.css     the theme's variables and its own surfaces
```

`new-page.mjs` writes all three from `assets/starter/` (`--present-only` adds just these to a page already on the
kit). In `present.html` keep the markup and every id (`pvStart pvShow pvStage pvWhere pvTrail pvCount pvPrev
pvNext pvVi pvAuto pvMapBtn pvFull pvExit pvMap pvMapBody pvMissions pvResume`, and the slide-bar ones
`pvBarBtn pvBarShow pvMini`); change only the start photo (`assets/img/HERO.webp` in the starter: use the unit's
hero picture), the title and its second line (the course and unit, e.g. "Everybody Up 2 · Unit 6"), the one
Vietnamese line, the back link's words and "Start from Lesson 1" (the chapter word you chose).

**The start screen stays tidy.** The starter's layout is the one to keep: the back link at the top; at the bottom
one title card (`.pv-start-card`: title, second line, one short Vietnamese line, the start buttons) over the hero
photo; the chapter cards under it in even rows (three across for five lessons and the big review, two on a tablet);
the keyboard shortcuts folded into `<details class="pv-keys-box">`. Don't add paragraphs, lists of what the show
does, or a second row of buttons: the teacher picks a chapter and starts. `check-page` warns on the older layout
(title and keys loose on the photo). Order:

```html
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="../_kit/present-base.css">
<link rel="stylesheet" href="assets/css/present.css">
…
<script src="assets/js/unit.js"></script>
<script src="../_kit/review-kit.js"></script>
<script src="../_kit/present-kit.js"></script>
<script src="assets/js/present.js"></script>
```

Link it from the review page: a Present button in the top bar (`<a href="present.html">Present <span
lang="vi">Trình chiếu</span></a>`), styled like the page's other top-bar buttons.

## 2. Options (assets/js/present.js)

```js
window.PeaPresent.start({
  chapter: "Trail", chapterVi: "Chặng",       // one lesson, in the story's words (default Lesson / Bài)
  big: "Big review", bigVi: "Ôn tập cả bài",  // the last chapter
  tints: ["amber", "fern", "volcano", "lake"],// a [data-tint] name per lesson, in order (repeats if short)
  bigTint: "olive",                           // the big review's tint
  asks: { 1: ["What can you see?", "Em nhìn thấy gì?"] },  // the question on a lesson's word slides
  end: "Great work, explorers!", endVi: "Các nhà thám hiểm làm tốt lắm!",
  home: "Dino Discovery",                     // "Back to …" on the last slide (default: the unit's title)
  rate: 0.78,                                 // reading-aloud speed
  scene: ["Scan the lab", "Quét phòng thí nghiệm"], // the label on scene slides (default Look and ask)
  flow: { 1: [...], 2: [...], big: [...] },   // the running order per lesson (section 3)
  layouts: { 2: { word: "stack" } },          // a slide layout per lesson and slide kind (section 3)
  kinds: { opposites(P, ch) { … } },          // the unit's own slides (section 3)
  calm: true,                                 // fades only (always)
  immersive: true,                            // big pictures: full height beside the words (always; see Big pictures)
  covers: { 1: { image, title: "Oh no! Where’s Billy’s sandwich?", titleVi, at: "50% 55%" }, big: { … } }, // full-screen openings
  goals: { 1: [["I can name six picnic foods.", "Em gọi tên được sáu món ăn."]] }, // can-do lines, ticked in the reviews
  review: { title: [en, vi], prompt: ["Name them!", "Gọi tên nào!"], cando: [en, vi], done: [en, vi], doneImage }, // the end-of-unit review
  teams: [["Red", "Đội Đỏ"], ["Blue", "Đội Xanh"]], // the two teams of the teams game
  intro: { title: ["Tonight’s star chart", "Hôm nay mình học gì"],   // today's plan ("intro" in a flow)
    names: { scope: ["Question telescope", "Kính đặt câu hỏi"] },    // what the plan calls the unit's own games
    book: { forum: "reading", song: "song", notes: "writing", radio: "listen", chant: "chant" } }, // kinds that are the book's parts
});
```

Without `asks`, a talk lesson asks "What do they say?" and other lessons "What's this?". Pick a question the
words answer: things to see, actions, places, food.

## 3. The running order: each lesson its own shape

The kit can run every lesson the same way (cover, half the words, a check, the other half, a memory game, story,
grammar). **Don't leave it there.** A class that meets the words the same way, does the same exercise and plays the
same game four lessons in a row is bored by the third. Each presentation should feel made for its unit, and each
lesson inside it should feel made for that lesson: how the words come in, how the grammar is shown, what the
children do to practise and which game they play all change with the lesson's content and the unit's theme.

### How to plan it (before writing present.js)

For each lesson, decide five things and write them in the comment at the top of `present.js` (Monster Lab's shows
the form):

1. **How the words come in.** What suits these words? Feelings and actions want acting out (`words:act`), sounds and
   animals want listening first (`words:listen`), things with a telling detail want a close-up (`words:zoom`) or a
   peek, short spellable words want `words:spell`, a set seen together (a family, a room) wants `board`, a mystery
   theme wants `words:reveal`.
2. **How the grammar is shown.** A new pattern with several parts is built block by block (`grammar`). A pattern the
   class half knows, or one with clear slots (I'm + not + sad), reads best as a table with examples (`grammar:table`).
   A conversation lesson or a review lesson goes faster with whole sentences only (`grammar:quick`). Questions and
   answers can also be practised as a chat (`chat`). The order changes too: grammar first and words after, or story
   first and its phrases pulled out after.
3. **How they practise.** Pick exercises that fit the lesson, and not the ones the last lesson used: `yesno`,
   `odd`, `match`, `order`, `chat`, `find`, `recall`, `scene`, `checks` (the bank's questions).
4. **Which game.** At least one game per lesson, a different one each time, ideally one that fits the theme (a
   wheel for a fair or a show, mystery boxes for a lab or a treasure hunt, teams for a sports unit): `flash`,
   `mystery`, `guess`, `spin`, `teams`, `missing`, `peek`.

Then give the unit **one slide kind of its own** (`kinds`, below) that only this theme would have, and vary the
layouts (`layouts`). Before calling it done, read every unit's `present.js` comment and make sure no lesson repeats
another lesson's plan, in this unit or another (`check-page` warns on the same order, on too few ways to show
words, on fewer than two games and on a missing `kinds`).

5. **Which of the book's parts it has.** Give each one its slides (next section).

**Keep the lesson whole.** The class goes over the same sentences several times on purpose: as words, as a structure,
block by block, in a game. Don't trim a lesson for length or because two slides teach the same thing; the teacher had
a shortened one put back. If a lesson really seems too long, say which slides you would drop and what still covers
them, and change nothing until the teacher agrees. The slide counts are in `check-show.cjs`.

Every lesson still needs words, a check, grammar with its questions and a game somewhere, because the review's
principles need them; only the way and the order change.

### Big pictures

The teacher wants the pictures as large as the screen allows. Three things do it, and every new unit has all three:

1. **`immersive: true`.** On every slide led by a picture (words, story, grammar, questions, games, the unit's own
   kinds) the picture stands at the full height of the slide on the left, uncropped, and the words fill the rest over
   the same picture blurred and dark. The kit does it for any slide whose `<article>` has the picture as a direct
   child: `P.pic(image)` first, then `<div class="pv-text">…</div>`. A kind that wraps its picture in another box gets a
   small picture.
2. **`covers`.** One full-screen picture per lesson and for the big review, with a short exciting title from the
   lesson (a question or a surprise: "Bananas on a pizza?!"), not the lesson's name. `at` is the part of the picture to
   keep in view ("50% 40%"); keep faces clear of the title at the bottom left.
3. **Pictures large enough.** On a 1920 px screen a word picture is drawn about 900 px high and a cover 1920 px wide.
   Word, story and grammar pictures: 1200 × 900 or more. Covers and the hero: 1600 × 900 or more. Saved as WebP, usually
   under 250 KB each. Never enlarge a small file; it only gets blurry. If the unit's pictures are smaller (800 × 600 in
   an old unit), tell the user which ones, and ask for larger originals. `check-page` lists them.

What stands on the dark side is white; whatever stands on a white card inside it needs `color: var(--ink);
text-shadow: none`. Games with several pictures (story in order, guesses, pictures to tap) use the whole width instead:
no `P.pic`, and pictures as large as fit, about 20–26vh high in two rows of three. A long paragraph needs a narrower
picture (`.pv-slide.is-imm.pv-read > .pv-pic img { max-width: 44vw }`). Look at every kind with `check-show.cjs --shots`:
is the picture big, is every face in view, is the text clear of it?

### The book's own parts

A reading, song, chant, listening or writing in `unit.js` needs slides in that lesson's `flow`. The Show passage button
(P) only lets the class look back at a text; it does not teach it. The kit has no pieces for these, so write them as
`kinds` and name them in `intro.book`, so today's plan promises exactly what the slides hold. How Star Forecast
does it (read its `present.js` before writing yours):

- **Reading:** before (the topic question and the ideas as pictures: which will really happen?); one post or paragraph
  a slide, large, with its picture, a Hear button and the Vietnamese on the next step; then the whole text on one slide;
  then "Who thinks so?": the same ideas **in other words**, the class picks who, and the words that prove it are shown;
  then the class votes with their hands and writes a line of their own.
- **Listening:** the class hears it and picks a picture **before** any question about it. Never ask about something
  that has not been played.
- **Song:** the book has the words and the audio. Show the title, the page and a few words to tap when they are heard.
- **Writing:** notes first, then the notes become a sentence.
- **Sounds:** hear a word, pick its spelling.

More ways that worked, in Book 2 (`ff2-unit4-milkshake-diner`, `ff2-unit5-school-gates`; use another shape in the next unit):

- **Story, afterwards:** its pictures out of order, tapped back into order and then retold; a line and four names
  (who says it?); yes or no about the story, with the line that proves it.
- **Song:** tap each number or word when it is sung; the missing word of each line, two choices that rhyme; verses
  sung with one line from memory; the whole song with its action words marked.
- **Chant:** tap every word with the sound; tap the picture that ends the line; two teams say it in turns.
- **Reading for young ones:** tap what you guess the text will say, read one part at a time with one thing to find, see
  the whole text, then check each guess against the sentence that says so.
- **Writing:** tap the words that need a capital letter; `?` or `.`; choices that build the child's own sentences, then
  the same sentences with blanks to write. A picture that changes with the choices (a self-portrait) makes them want to.

Then check that later questions match: no question before its text, and not the same questions twice in a lesson.

### Calm motion

Every new unit sets `calm: true` in `PeaPresent.start`: the kit's springy pop-ins, slide-ins and the listening
pulse become a plain fade. A unit's own kinds follow the same rule: fade in, or slide once; outline the item
being called; no blinking, bouncing, glowing or looping. The teacher asked for this after slides flashed too much.

### Pieces

`flow` is `{ "1": [...], "2": [...], big: [...], default: [...] }` (by lesson id) or `(lesson, chapter) => [...]`.
Each item is a piece name, optionally with a variant after a colon.

**Opening and closing a lesson** (every lesson starts with `cover`, `intro` and ends with `lesson-review`)

| piece | |
|---|---|
| `cover` | the lesson's opening; with `covers` a full-screen picture and an exciting title |
| `intro` | today's plan: four picture quarters (words, story, grammar, the book's part, games), opened one by one |
| `goals` | "Today I can …": the lesson's can-do lines |
| `lesson-review` | the lesson's pictures to name, then its key lines |

**Closing the unit** (`big: ["cover", "review-map", "review", …games, "checks", "cando", "end"]`)

| piece | |
|---|---|
| `review-map` | every lesson on one slide, a picture each |
| `review` | one slide per lesson: name the pictures, the key lines, the can-do lines ticked |
| `cando` | the whole unit's can-do list, ticked lesson by lesson, then the badge (`review.done`, `review.doneImage`) |

**Words**

| piece | what the class sees |
|---|---|
| `words`, `words-a`, `words-b` | each word on its own slide (all, first half, second half): picture, word, meaning, model |
| `…:reveal` | the picture starts blurred and comes clear with the word |
| `…:listen` | a listening ear first while the word is read aloud; then the picture and the word; then the meaning |
| `…:act` | the Vietnamese first: "Show me! Act it out."; then the picture and the English |
| `…:spell` | the picture with letter gaps (h _ _ _ _); then the word; then the meaning |
| `…:zoom` | an extreme close-up of the picture; it zooms out as the word comes |
| `board` | every word of the lesson on one slide, named one by one |
| `peek`, `peek-a` | guess the word from a small spotlight on its picture, then it opens (up to 4 words) |

**Grammar**

| piece | |
|---|---|
| `grammar` | the intro, each step's sentences built block by block, two or so questions after each step, the mistake |
| `grammar:table` | the intro, each step as a pattern (the formula in coloured blocks) with its examples row by row, the questions, the mistake |
| `grammar:quick` | the intro and the whole sentences only (no block-by-block building), the questions, the mistake |
| `grammar-intro`, `grammar-steps` (`:table`, `:quick`) | the intro alone; the steps and the mistake without the questions |
| `structure` | each grammar step's general structure: the formula in coloured blocks, then its `arrows` one per step, then an example. Put it in every lesson's flow, usually just before the grammar piece; a unit's own `kinds.structure` replaces the kit's drawing |

**Exercises**

| piece | |
|---|---|
| `yesno` | a picture and a word: yes or no? (up to 5) |
| `odd` | odd one out: three of this lesson's pictures and one from another lesson (up to 3 rounds) |
| `match` | pictures lettered A–E, words numbered; each step joins one pair |
| `order` | the grammar's example sentences mixed up; next step puts them in order (up to 4) |
| `chat` | the grammar's questions as a chat: the question, then the answer (up to 5) |
| `find`, `find-a` | point to it |
| `recall`, `recall-a` | say it in English from the Vietnamese |
| `scene` | point and ask in the lesson's `builder.scene` (needs pickers with `spot`; an option's `pick: [i, j]` picks the sentence rows) |
| `checks` | the lesson's bank questions together (in the big review: five mixed ones) |

**Games**

| piece | |
|---|---|
| `flash` | a picture shows for a blink: what did you see? (up to 6) |
| `mystery` | numbered boxes; each opens on a picture, then its name (up to 9) |
| `guess` | letter boxes fill one by one until someone guesses, then the picture (up to 3 words) |
| `spin` | a wheel of the lesson's pictures spins and stops on one: say it! (up to 4 spins) |
| `teams` | two teams take turns naming pictures; the teacher taps +1 (`teams: [["Red", "Đội Đỏ"], ["Blue", "Đội Xanh"]]` names them) |
| `missing` | what's missing? (look, say the names, one goes) |

**The teacher chooses.** On every game and exercise a tap picks what happens, and Next still plays the slide in its
own order. A tapped mystery box is the box that opens (it can be tapped again for its name); a tap on the wheel spins
it, and where it stops is chance; in `missing` the teacher taps the picture to hide; `board`, `recall` and `story-all`
open whichever item is tapped; `match` joins a tapped word and picture; `order` and word-order questions build the
sentence word by word; `yesno`, `odd`, `find` and choice questions take the class's answer, and a wrong one goes grey so
they can try again. A unit's own slide gets the same with `P.tap(fn)`: `const t = P.tap((arg) => …)`, then
`<li${t(k)}>` in the markup; `P.redraw()` draws the step again, `P.bring(order, k, n)` moves an item to the next place,
and `data-hold` on a wrapper makes the gaps between tappable things do nothing. Every new game follows this: a tap on
something must never just mean Next.

**Story and the big review:** `story`, `story-a` (first panel), `story-b` (the rest), `cover`, `recap`, `end`.
In the big review the word games and exercises use every lesson's words, and `order` and `chat` every lesson's
grammar.

A piece with nothing to show (no story, no scene, too few pictures) is skipped. A lesson that ends up empty still
gets a cover, and an end slide is added when no chapter has one. Without `flow` a unit gets the plain order above.

### Layouts

`layouts` puts `data-layout` on a lesson's slides by kind (`cover word board peek scenes check quiz story gram
gintro recap yesno flash guess pattern teams spin odd match order chat mystery`): `{ default: {...}, big: {...},
"3": { word: "stack", story: "flip" } }`. The kit draws `flip` (picture on the other side) and `stack` (picture
above the words, centred); the unit's `present.css` can add its own names with `[data-layout="…"]`. Change at
least the word slides from lesson to lesson.

### The unit's own slides

`kinds: { name(P, chapter, variant) { … } }` adds a piece only this unit has; use its name in `flow`. Call
`P.add(chapter, part, label, steps, render(ctx), speak(f))`: `part` is one of cover, words, check, story, grammar,
recap, end (it drives the slide map and the trail), `render` returns `<article class="pv-slide pv-yourkind">…`
for step `ctx.f` (`ctx.fresh` is true on the first draw of a step), and `speak` what is read aloud. `P` also has the
kit's helpers (`pic pics vi kicker chips esc nice cap shuffle rand gridOpen tileCls wordsOf`) and every slide maker
(`wordSlide findSlide quizSlide storySlides grammarIntro patternSlide yesnoSlide spinSlide …`), so a kind can also
rearrange the usual slides. Ideas: Monster Lab's `opposites` (two specimens side by side, "happy or sad?"); a recipe
lesson's "what goes in the pot?"; a zoo's "which cage?"; a space unit's countdown; a shop's "how much?". One such
slide per unit, tied to its theme, does more for variety than any colour change.

Style each new kind and each game in `present.css` in the theme's look too: the wheel, the boxes, the letter
boxes, the score are drawn plainly by the kit and should look like the unit's world.

### Monster Lab, as an example

```js
/* 1 Feelings       specimens come out of the fog, opposites, the grammar as a pattern table, a flash game, what's missing
   2 More feelings  all four specimens on one shelf, grammar first, scan the lab, questions, mystery boxes
   3 Are you OK?    the race story first, act the phrases out, ask and answer, quick grammar, make a sentence
   4 My senses      a microscope peek, hear each word first, guess the word, grammar, the sense stations
   Big review       spin the wheel, recaps, a team challenge, mixed questions */
flow: {
  1: ["cover", "words-a:reveal", "opposites", "words-b:reveal", "grammar:table", "flash", "missing"],
  2: ["cover", "board", "grammar-intro", "grammar-steps", "scene", "checks", "mystery"],
  3: ["cover", "story", "words:act", "chat", "grammar:quick", "order"],
  4: ["cover", "peek", "words:listen", "guess", "grammar", "scene"],
  big: ["cover", "spin", "recap", "teams", "checks", "end"],
},
layouts: { 2: { gram: "flip", quiz: "flip" }, 3: { word: "stack", story: "flip", gram: "flip" }, 4: { word: "flip", quiz: "stack" } },
```

The questions are fixed per unit (a seeded shuffle), so a class sees the same show each time; only the wheel is left to chance.

## 4. Controls

Next: →, Space, Enter, click or tap on Next. Back: ←. Home/End, 1–9 jump to a chapter, F full screen, V
Vietnamese on/off, A read aloud on/off, S say it again, M the slide map, H hide or show the slide bar, Esc closes.
The tools fade while the teacher talks and come back on a mouse move. The slide number is in the address
(`present.html#42`), and the start screen offers to continue where the class stopped.

**The slide bar** (the trail along the bottom) is a scrubber: drag along it with a mouse or a finger and the slides
follow, with a tip showing the slide number, the chapter and the slide's name; a tap anywhere on a stretch jumps
there; a tap on a chapter picture still opens that chapter. Each chapter's stretch covers its own slides. Reading
aloud waits until the drag ends. The bar button in the tools (`pvBarBtn`) or H hides the whole bar; a small "Show
slide bar" button (`pvBarShow`) and a thin progress line (`pvMini`) along the very bottom stay. The choice is kept
per unit with the other preferences. All of this is the kit's (`present-kit.js`, `present-base.css`): a unit only
colours it.

**Every slide fits the screen.** After each draw the kit measures the slide and, when it is taller or wider than
the stage (a six-tile memory grid, a board, a long story page on a 1366×768 classroom screen), shrinks it to fit
(CSS `zoom`, `scale` where zoom is missing; the slide gets `is-fitted`). It measures again when pictures load, the
window changes or the bar is hidden. This is a safety net, not a licence: size a unit's own slides (`kinds`) with
`vh`/`vmin` caps so they fit a short screen without shrinking, and check a few tall slides on a short window.

## 5. The look (assets/css/present.css)

Set the variables first (the starter lists them all), then dress the slides:

- `--display --read`: the page's own fonts (from `assets/fonts/fonts.css`). Add a third, like a hand font, when
  the theme has one.
- `--bg --ink --ink-2 --card --edge`, `--bar --bar-ink`, `--main --main-edge --main-ink`, `--good --good-edge
  --good-pale --bad`, `--focus`.
- `--c-ask --c-be --c-who --c-key`: the sentence colours, the same as the page's grammar slides, so a chip means the
  same thing in both places (`--c-*-ink` for dark ones).
- One `[data-tint="name"]` block per tint in `present.js`, plus `bigTint`: `--tint --tint-mid --tint-pale
  --tint-edge --tint-ink` (`--tint-ink` is the text on `--tint`; check contrast).

Then give the theme its own surfaces on the kit's classes: `.pv-show` (the stage's background), `.pv-start-bg`,
`.pv-start-shade`, `.pv-mission` (the chapter cards on the start screen), `.pv-pic.is-photo` / `.is-fit`,
`.pv-cover-num`, `.pv-thumbs`, `.pv-example`, `.pv-kicker`, `.pv-chip`, `.pv-bubble`, `.pv-tile`, `.pv-where-chapter`,
`.pv-trail`, `.pv-guide` (the guide walking the trail), `.pv-end`, and the tidy start screen's `.pv-start-card`
(its card colour and title font) and the bar's `.pv-scrub-tip`, `.pv-bar-show` and `.pv-mini span`. Dino's `present.css` shows how far a theme goes:
ruled journal paper on `.pv-show`, taped photos via `.pv-pic.is-photo::before`, Vietnamese in the hand font.

Keep it readable from the back of the room: leave the type scale (`--t-*`) alone or make it bigger, keep strong
contrast on `--tint` and the chips, keep motion to the kit's own and respect reduced motion. Don't hide or reorder
the kit's elements with CSS; if the show needs something the kit can't do, change the kit (below).

**Mistakes that got through before.** Look for these in any new look:

- Text in the ink colour on a dark picture or panel (`.pv-mark`, `.pv-means`, `.pv-how`, the Vietnamese line), or white
  text on a pale tint. A rule that fixes this in one unit can break another: chat bubbles are white in some units and
  dark in others, so bubble colours belong in the unit's `present.css`, not in the kit.
- An `=` between two things that are not equal ("People travel." and "People will travel."): `mark: "→"` (`content.md`).
- Long phrases as picture labels touching each other, the last row of a review grid under the slide bar, the third
  grammar rule missing from today's plan. The kit now handles these; a unit's own sizes can bring them back.
- Two rules in one step (`formula: "do + not → don’t\ndoes + not → doesn’t"`): put a line break between them, and the kit
  draws one line for each rule. Without it the end of one rule and the start of the next share a block.
- A small word lost in a made-up question ("Where can you find field?"): read every sentence a kind builds from the word
  list, with every word.
- `[style*="--n:3"]` as a selector: browsers rewrite inline styles, so it stops matching. Use a `data-` attribute.

## 6. Checks

Before calling a presentation done, read its running order slide by slide (the smoke output or a quick dump) and
ask: does any lesson bring its words in, show its grammar, practise or play the same way as another lesson, here or
in another unit? Does any slide layout repeat in every lesson? Fix that.

`check-page.mjs` checks present.html's load order, ids, start button, local files, `PeaPresent.start(`, the
variables, a `[data-tint]` palette for every tint named, and leftover starter placeholders; it warns while
`present.css` still has the starter's plain surfaces. `smoke-page.cjs` draws every slide at every step with what it
reads aloud and fails on `undefined`, `NaN` and missing pictures. `check-show.cjs` opens the show in a real browser
at two screen sizes: text cut off, labels touching, low contrast, book parts with no slide, and taps through every
game (`verification.md` section 5). `stage-preview.py` stages present.html beside
index.html. Look at it on a big screen before calling it done, and on a short one (1366×768, or a laptop
window): nothing may run under the slide bar, and a slide the kit had to shrink a lot should be made smaller in
its own CSS.

Changing the shared slideshow (`_kit/present-kit.js`, `_kit/present-base.css`) changes every unit's presentation:
keep `start()` options and the ids backward compatible, then run `check-page`, `smoke-page` and
`check-show` on every page that loads it, and compare with the results from before the change: `grep -l "_kit/present-kit.js" public/reviews/*/present.html`.
