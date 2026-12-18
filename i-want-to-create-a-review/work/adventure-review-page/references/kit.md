# The shared kit

`public/reviews/_kit/review-kit.js` sets `window.PeaKit`. It has no look: it never writes to the page except
`games.mount`. `_kit/games-theme.css` only lets a page's palette reach the shared review games.

## Load order (index.html)

```html
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="../_final-review/games.css">
<link rel="stylesheet" href="../_kit/games-theme.css">
<link rel="stylesheet" href="assets/css/<design>.css">
…
<script src="assets/js/unit.js"></script>             <!-- window.PEA_UNIT -->
<script src="review-games-data.js"></script>          <!-- window.PEA_REVIEW_GAMES -->
<script src="../_final-review/games.js"></script>     <!-- window.PeaFinalReview -->
<script src="../_kit/review-kit.js"></script>         <!-- window.PeaKit -->
<script src="assets/js/<design>.js"></script>         <!-- the unit's screens; window.PeaPage -->
```

The presentation mode has its own page with a shorter order (`references/present.md`):
`assets/js/unit.js`, `../_kit/review-kit.js`, `../_kit/present-kit.js`, `assets/js/present.js`, with the styles
`assets/fonts/fonts.css`, `../_kit/present-base.css`, `assets/css/present.css`. `present-kit.js` sets
`window.PeaPresent.start(options)`, which builds and runs the slides; `present-base.css` is layout only, so the
look comes from the variables the unit's `present.css` sets.

`tools/build-review-games.mjs` reads the scripts before the kit for content and recognises a kit page, so it
does not inject the old `auto.js`.

## PeaKit

| Area | API |
| --- | --- |
| Content | `data` (the whole PEA_UNIT), `meta`, `lessons` (ids as strings, each word tagged with `lesson`), `lesson(id)`, `words(id?)`, `questions({ lesson, modes, count, shuffle, withMix })` |
| Text | `esc(s)` HTML-escape, `nice(s)` typographic apostrophe, `plain(s)` straight apostrophe, `norm(s)` for comparing, `fill(tpl, vars)` for `{n}`-style templates |
| Random | `shuffle(list)`, `sample(list, n)`, `interleave(list, key?)` (spread over lessons) |
| Questions | `prepare(q)` adds `choices` (mc shuffled, tf True/False) and `tiles` (scramble, never already in order); `judge(q, given)` (blank uses `accept`, scramble takes an array or string); `spoken(q)` what to read aloud after answering |
| Sentence blocks | `ROLES` (`ask be who key plain`), `parse(src)` to blocks, `sentence(src)` plain text, `blocks(src, (block, text) => html)` to draw them your way, `row(builder, picks)` the builder row for the picked options |
| Speech | `say(text \| [lines], { rate, onEnd })`, `quiet()`, `wireSpeech(root)` (one listener for every `[data-say]`), `speech` (true when the browser can speak) |
| Saving | `store.get(k, fallback)`, `store.set(k, v)`, `store.tick(name, key)` returns the count, `store.ticked(name)` a Set, `store.clear()`; saved under `pea.<meta.id>.v1` |
| Grammar slides | `slides.of(lessonId)` the lesson's slides with every `build` expanded; `slides.expand(list)`; `slides.marked(src, { from, hot })` a line's blocks with `old` / `hot` flags (draw old pieces quiet, the hot one lit); `slides.steps(list)` the slide indexes of each grammar step; `slides.spoken(slide, shown)` what Listen reads; `slides.deck({ el, draw, label })` (below) |
| Motion | `still()` true when the user prefers reduced motion |
| Games | `games.sets()`, `games.mount(host, { colors, hideHeader = true, covers })`: colours are any of `deep ink paper card accent accentEdge good bad cool line wood sky display read`; `covers` maps a game id to your own SVG cover |

Block markup: `[role:text]` is one block; `[r1:It|r2:'s]` is one block in two colours; text outside brackets
(`?`, `.`, `→`) is a mark. A block's `parts` carry `role` and `text`; a mark has `mark`.

### The slide deck

`PeaKit.slides.deck({ el, draw, label })` returns `{ el, open, close, move, reveal, state, view }`. `el` is a
`<dialog>` (one is made if you leave it out); `draw(v)` returns the whole dialog's HTML from
`v = { slide, at, total, first, last, shown, dir, groups, L, lesson, list }`. The kit opens it as a modal,
closes it on Escape or a backdrop tap and gives focus back, moves on arrow keys and swipes, stops speech when
the slide changes, and answers any button inside with `data-deck`:

| `data-deck` | Does |
| --- | --- |
| `next`, `back` | next or previous slide; `next` on the last slide closes the deck |
| `go` + `data-i` | jump to slide i (for a progress trail) |
| `say` | read the slide aloud |
| `reveal` | show a Your turn answer (`v.shown` becomes true) and read it |
| `close` | close |

Open it from the grammar step with `deck.open(lessonId, { step, from: theButton })`. Draw a `slide.hot` slide
with `slides.marked(slide[slide.slot], { from: slide.from, hot: true })`: earlier pieces quiet, the new piece lit,
and `slide.piece` = `slide.means` under it. Everything about the look (frame, progress, motion) is the unit's.

## PeaPage (the unit's side)

```js
window.PeaPage = {
  views: () => ["landing", "lesson-1", …, "review", "bank", "games"],   // every screen the page can show
  render: (view) => html,        // the HTML of that view (pure: no side effects needed to read it)
  question: (q) => html,         // how one question is drawn (prepared with PeaKit.prepare)
  show: (view, { scroll = true } = {}) => {},   // put the view on the page and wire it
  deck,                          // the grammar slides: PeaKit.slides.deck({ el, draw })
};
```

The landing may be static HTML in index.html; it still needs `data-pea="landing"`. Every landmark in
`principles.md` must appear in the rendered views (or index.html). Name views however the design likes.

## When to change the kit

Only for logic that more than one unit needs (a new question mode, a better voice picker). Keep it free of
looks and keep the API backward compatible (the same holds for `present-kit.js`); then run `check-unit`,
`check-page` and `smoke-page` on every kit page: `grep -l "_kit/review-kit.js" public/reviews/*/index.html`.
