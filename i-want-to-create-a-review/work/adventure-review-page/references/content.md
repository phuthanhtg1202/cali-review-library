# `window.PEA_UNIT` content format

`assets/js/unit.js` sets one global. Plain data, plus small helpers inside the file if they save repetition
(Dino's file builds its word lists with `map`). It is content only: the unit's own design script decides how
each part is drawn, and may leave an optional part out or show it in its own way. Use typographic apostrophes
(’) in display text; `PeaKit.plain` turns them back into ' for speech and answer checking.

## Contents
1. meta, design, theme, hero, guide
2. lessons (words, grammar, builder, story, oops)
3. final and collect
4. questions
5. what the kit derives

## 1. meta, design, theme, hero, guide

```js
meta: {
  id: "eu1-unit5-dino-discovery",      // unique; used for the progress save key
  title: "Dino Discovery",
  titleWords: ["Dino", "Discovery"],    // one hero line per word; the second line is drawn in accent1
  course: "Everybody Up 1, Unit 5",     // shown in the top bar
  home: "https://…",                    // optional; the back link (defaults to the Review Library)
},
/* this unit's design, recorded so the next unit can choose something different (check-page --list prints them) */
design: {
  concept: "Niko's field journal: the valley photo fills the screen, then a ruled notebook slides up over it",
  navigation: "notebook index tabs, one per expedition day, plus field review, practice trail and camp games",
  signature: "polaroid word specimens, a binocular sentence lab, a film-strip story, a field guide that fills in",
  fonts: ["Baloo 2", "Patrick Hand", "Lexend"],          // the families the page loads, display first
  palette: ["#3a4415", "#f6b93b", "#5a8a28", "#e2673a", "#2f80b5", "#fbf3e1"],  // main colours as used
  motifs: ["ruled paper", "washi tape", "footprints", "rubber stamps"],
},
theme: {
  colors: {
    /* a shared vocabulary for the palette, so the checks and the games can read it; the design may add more */
    deep: "#3a4415",                     // the darkest brand colour; white text must read on it (contrast 7+)
    accent1: "#f6b93b",                  // bright, carries dark text (buttons, highlights)
    accent2: "#5a8a28",                  // carries white text
    accent3: "#e2673a",                  // carries dark text
    accent4: "#2f80b5",                  // carries white text
    // optional: sky, paper, ground, groundEdge, path, ink …
    // every unit needs its own palette: check-unit warns when deep or most accents match another unit's
  },
},
hero: { image, alt, line, lineVi, start: "Open the journal", focus: "50% 40%" /* optional object-position */ },
guide: { name, image /* trimmed transparent cutout */, face /* optional, for the round toast picture */, alt, hello },
```

Leave `guide` out if the unit has no character.

## 2. lessons

Any number (4 is usual, the book unit's own count and order).

```js
{
  id: "1",                     // letters, digits, - _ ; page address #lesson1; questions point at it
  title, titleVi, sub, subVi,
  stop: "assets/img/…",        // optional picture that stands for the lesson (tabs, map stops); defaults to the first word's
  cols: 3,                     // optional word grid columns (defaults by word count)
  words: [{ word, vi, image, say?, scene?, fit?, model?, modelVi? }],
  grammar: { kind?: "talk", title?, titleVi?, steps: [...] },
  builder: { ... },            // optional
  story: { ... },              // optional
  oops: { ... },               // optional
}
```

**words**: `say` is what the voice reads if not the word; `scene: true` marks a wide scene picture; `fit: true`
asks the design to show the whole picture without cropping. `model`/`modelVi` is a sentence that uses the word:
designs show it on review cards, and it feeds the generated games.

**grammar.steps** (3 or 4 read best; 4 lay out in four columns, 1–2 in two):

```js
{ step: "Step 2 · One · Một vật",       // "label · English · Vietnamese"
  title, titleVi,
  formula: "I can see + a + noun",      // the general structure in slot words; " + " splits chips, " → " joins question → answer
  arrows: [                              // 2-4 rows, one change each: [from, to, why in Vietnamese]
    ["tree", "a tree", "Một vật → thêm a phía trước."],
    ["apple", "an apple", "Từ bắt đầu bằng a, e, i, o, u → dùng an."] ],
  en: "Put a before one thing.",        // one short reason
  vi: "Dùng “a” trước một danh từ số ít.",
  image: "…" | images: ["…", "…", "…"], // several pictures for counting, contrast, before/after
  fit: true,                             // for transparent character pictures
  examples: [["I can see a tree.", "Tôi có thể nhìn thấy một cái cây."]] }
```

**General structure (every step).** The teacher asked for each step to be explained with a general structure and
arrows, on the page and on the class screen. So `formula` uses slot words a child can read (`the + job`, `place`,
`price`, `verb + s`, `verb + ing`, `he / she`), not one example sentence, and `arrows` walks through the step in
2–4 numbered changes, each one small: a word becomes another (`work` → `works`, `he` → `him`, `this sweater` →
`It’s`), a statement becomes a question (`He fights fires.` → `Does he fight fires?`), or a slot is filled (`job` →
`the cashier`). The third item says why, in short Vietnamese ("Một người → động từ thêm s."). The page draws
them under the formula with a "General structure / Cấu trúc chung" label; the presentation's `structure` piece shows
them one per step (`present.md`). check-unit warns on a step without arrows (not for `kind: "talk"`).

`grammar.kind: "talk"` means "Useful language" (story and conversation lessons) rather than a grammar rule.
A bare array is accepted in place of `{ steps }`.

**builder** (optional): pick pictures, see and hear the question and answer as coloured blocks. `PeaKit.row`
finds the row for the picked options; the design draws the pickers and blocks (Zoo: chips and a stage; Dino:
luggage tags and a binocular viewfinder).

```js
builder: {
  how: "Pick an animal and yes or no, then tap a coloured block to hear it.",
  pickers: [
    { label: "Pick an animal", labelVi: "Chọn con vật", options: [{ label: "turtle", image: "…" }, …] },
    { label: "Can you see it?", labelVi: "Em có thấy không?", options: [{ label: "Yes" }, { label: "No" }] },
  ],
  rows: [   // one row for EVERY combination of picker options (check-unit lists missing ones)
    { pick: [0, 0], q: "[be:Can] [who:you] [key:see] [plain:a turtle]?", a: "[plain:Yes,] [who:I] [be:can].",
      qVi, aVi, image?: "…", tag?: "can’t", count?: 3 },
  ],
  legend: [["be", "can / can’t"], ["who", "who"], ["key", "see"], ["plain", "the animal"]],
  askLabel?: "Ask", askLabelVi?: "Hỏi", answerLabel?: "Answer", answerLabelVi?: "Đáp", stageCount?: 1,
}
```

Block markup: `[role:text]` is one block; `[r1:It|r2:'s]` is one block in two colours (contractions); anything
outside brackets (`?`, `.`) is a small mark. Roles and their colours: `ask` (question word), `be` (verb or
auxiliary), `who` (subject), `key` (the lesson's target word; place words get a little picture: in, on, under,
by, next to, behind, in front of), `plain` (everything else). Pick roles by what the lesson teaches, and say
what each colour means in `legend`. The design chooses the five colours (keep them distinct and readable).

`row.image` is the picture for that row (else the first picked option's); `count` (or `stageCount`) asks for it
2–3 times for plurals; `tag` is a small label. `a` is optional (a one-line builder).

**slides** (required for every lesson with grammar steps): the step-by-step grammar slides, in
`grammar.slides`. One small idea per slide, very few words; the children are 6 to 10. Each slide:

| Field | What it shows |
| --- | --- |
| `step` | which grammar step it explains (1, 2, 3…). Every step needs at least one slide; the step's button opens the deck there |
| `image` or `images` | the picture (1–3); leave both out for a words-only slide |
| `top` | a 1–4 word heading in plain English ("One thing", "Ask nicely") |
| `line`, `line2` | block markup, one sentence each (`line2` for a second sentence or a comparison) |
| `build` | `[[markup, "nghĩa"], …]`: the sentence one piece a slide, the new piece lit with its meaning, then the whole sentence (`vi` shows there). With `line`, the build goes in the second line |
| `pair` | `["short", "long"]`, for contractions ("can’t" = "cannot") |
| `mark` | what the slideshow draws between the two halves of `pair`: `=` if not given. Use `"→"` when the second is not the same as the first ("People travel." → "People will travel.") |
| `bad` | the mistake, crossed out; `line` then holds the right sentence |
| `ask` | `{ q, a }` in block markup: a Your turn question, the answer shown on tap; `aVi` is its Vietnamese |
| `vi` | one short Vietnamese line |
| `say` | what Listen reads, when the default (the English shown) is not right |

A good set per lesson: for each step, the idea in one word or pair, one sentence built piece by piece, the
common mistake if there is one, and one or two Your turn slides at the end. Pieces are what a child would
point at: "What / can / you / see?", "I / can’t / fly a kite.", not single letters. 6 to 20 slides a lesson
after building. `check-unit.mjs` checks every step has slides, the markup, the pictures, and slides that grow
past 12 words.

```js
slides: [
  { step: 1, image: img("niko-binoculars.png"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:can]", "có thể"], ["[who:you]", "bạn"], ["[key:see]?", "nhìn thấy"]], vi: "Bạn có thể nhìn thấy gì?" },
  { step: 2, pair: ["can’t", "cannot"], vi: "can’t là cách viết ngắn của cannot", say: "can’t. cannot." },
  { step: 3, bad: "I can see a flowers.", line: "[who:I] [be:can] [key:see] [plain:flower|key:s].", vi: "Nhiều vật thì bỏ a." },
  { step: 3, image: img("nature-rock.webp"), ask: { q: "[ask:What] [be:can] [who:you] [key:see]?", a: "[who:I] [be:can] [key:see] [plain:a rock]." }, vi: "Bạn có thể nhìn thấy gì?", aVi: "Tôi có thể nhìn thấy một hòn đá." },
],
```

**story**: `{ title?, titleVi?, right: ["Dad"], panels: [{ image, alt, lines: [[speaker, en, vi], …]}] }`.
Speakers in `right` are the second voice (right-hand bubbles, another colour).

**The book's parts** (optional, on the lesson): `reading`, `letter`, `report`, `forum`, `song`, `chant`, `listen` or
`listening`, `writing`. Each one also needs slides (`present.md`, The book's own parts). A text we wrote ourselves says so in
`source`. A forum, as in Star Forecast:

```js
forum: { title, titleVi, topic, topicVi,
  posts: [{ who: "Ben", age: 9, image, en, vi, to: "Lan",          // to: whose post it answers
            key: "robots will clean our houses" }],                // the words to light up
  ideas: [["robots at home", "assets/img/…"]],                     // before reading: the ideas as pictures
  who: [{ line: "Robots will do the housework.", vi, answer: "Ben", // the idea in other words
          proof: "robots will clean our houses" }],                // the words in the post that prove it
  source, sourceVi },
song: { title, titleVi, page, note, noteVi, listenFor: ["will", "tomorrow"] },  // words to tap when heard
```

`PeaKit.passageRows(lessonId)` turns a `reading` or a `forum` into the text behind Show passage.

**oops**: `{ wrong, right, tip, tipVi }` is a watch-out (wrong crossed, right ticked). Without `wrong` it is a
"remember" box (a value or rule): `{ right, rightVi, tip, tipVi }`.

Each lesson's practice comes from its questions (`PeaKit.questions({ lesson, modes: ["mc", "tf"], count })`).

## 3. final and collect

```js
final: {
  intro, introVi,
  deck?: [{ word, vi, image, model?, modelVi? }],  // flip cards; default = every pictured lesson word, no repeats
  summary: [{ lesson, lessonVi, cue, cueVi, reply?, replyVi?, cueLabel?, replyLabel?, key?, keyVi? }], // one per lesson
  stories: [{ title, titleVi, right: [speakers], lines: [[speaker, en, vi], …] }],
  skip: ["q58"],              // question ids never used in the final mission
  stop: "assets/img/…",       // optional picture that stands for the big review (default: hero image)
},
collect: {
  lock: "bars" | "fog" | …,             // optional hint for the design: rescue from cages, find in mist, or the unit's own
  items: [{ word, vi, image }],          // 8–12; default = first ten pictured lesson words
  board, boardVi,                         // "Found {n} of {total}"
  got, gotVi,                             // after a right answer; {word} {vi} = the item just collected
  all, allVi, some, someVi, again, againVi, how, finish, cheerAll, cheerSome,
}
```

The big review's ending usually asks one question per item, spread across the lessons (`PeaKit.interleave`),
with few typed answers. Write the texts so they tell the unit's story.

## 4. questions

```js
{ id: "l1-v01", lesson: "1" | "mix", mode: "mc", prompt, answer, options: [...], image?, passage?, hint?, speak? }
{ mode: "tf", answer: "True" | "False", prompt: "True or False: …" }
{ mode: "blank", answer: "can’t", accept: ["can't", "can’t", "cannot"] }   // typed; case and punctuation ignored
{ mode: "scramble", answer: "I can ride a bike.", words: ["I", "can", "ride", "a", "bike."] }
```

**One right answer.** Read every option in the sentence: "I think robots ___ help us" with *will* and *won't* has two
right answers, so use options that are wrong as grammar (*will / is / are*) or add a clue ("It's too hot!"). Ask about
a text or a recording only in the lesson that has it. Answers are compared without case or punctuation, except an
answer that is only a mark ("." or "?"), which must match exactly.

`lesson` must be a lesson id or `"mix"`. 12–20 per lesson works well. The question bank shows them all with
filters per lesson; in-lesson practice usually uses only mc and tf.

## 5. what the kit derives

Lesson ids as strings, words tagged with their lesson, question ids (`q1`, `q2`… when missing) and lessons
(`"mix"` when missing), shuffled choices and scramble tiles (`prepare`), answer checking (`judge`), and the
saved progress key `pea.<meta.id>.v1`. Shades, tints and layout are the design's job.
