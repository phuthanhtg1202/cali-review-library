# Verifying a page

There is usually no browser in this environment, so checks are in layers: syntax, content, page rules, a
stub-DOM render of every view, and a preview the user looks at. Run them all; none replaces the others.
`S=.claude/skills/adventure-review-page/scripts` below.

## 1. Syntax

```
node --check public/reviews/<unit>/assets/js/unit.js
node --check public/reviews/<unit>/assets/js/<design>.js
node --check public/reviews/<unit>/assets/js/present.js
node --check public/reviews/_kit/review-kit.js          # after any kit change
node --check public/reviews/_kit/present-kit.js         # after any change to the presentation kit
```

## 2. Content: `check-unit.mjs`

```
node $S/check-unit.mjs public/reviews/<unit>
```

It loads `unit.js` (window.PEA_UNIT) and checks: required fields; every picture exists inside the unit folder;
ids are unique; builder rows cover every pick × choice and their markup parses; grammar and story steps have
text; every question has a lesson that exists, and the kit's own `judge` accepts its answer (mc options contain
it, scramble words rebuild it); collect items have a word and a picture; every grammar step has slides whose markup parses, whose pictures
exist, and that stay short (`grammar.slides`); the `design` record is filled in; the
palette is readable and not another unit's. It ends with `✓ unit.js checks passed (…)`.

## 3. Page rules: `check-page.mjs`

```
node $S/check-page.mjs public/reviews/<unit>
node $S/check-page.mjs --list                          # every kit unit's design record, to compare
```

It reads `index.html` and the unit's CSS and JS and checks the principles that code can see: viewport meta,
scripts in the kit's load order, no web fonts or CDN links, fonts present in `assets/fonts/`, a full-height
landing (100svh / 100dvh / 100vh) and a `data-pea="landing"`, a `prefers-reduced-motion` rule, a skip link,
a link back to the Review Library, `window.PeaPage` in the design script, and the presentation mode:
`present.html` with its load order (scripts, then `present-base.css` before `present.css`), the slideshow's ids,
local files, no starter placeholders, `PeaPresent.start(` in `assets/js/present.js`, the theme variables and a
`[data-tint]` palette for every tint it names, and a Present link on the review page. It warns when this unit's design
record repeats another unit's display font, navigation or concept words.

## 4. Every view: `smoke-page.cjs`

```
node $S/smoke-page.cjs public/reviews/<unit>
```

It loads the page's scripts in index.html order into a permissive stub DOM, renders every view in
`PeaPage.views()`, calls `PeaPage.show` on each, draws every question with `PeaPage.question`, opens every
lesson's grammar slides through `PeaPage.deck` and draws each slide and each answer, and checks the kit judges
each answer right. It then loads `present.html` the same way and draws every presentation slide at every step
with what it reads aloud, then moves through the show. A page that still runs its own slideshow (Zoo Rescue) gets
a note and is not walked. It fails on a thrown error, on `undefined`/`NaN`/`[object`/`{placeholder}` in
the HTML, on a picture path with no file, and on a missing landmark (`data-pea` list in `principles.md`). It
ends with `✓ smoke passed: N views, N questions, N slides, presentation N slides / N steps, N pictures, landmarks …`. After a kit change, run it on every kit
unit:

```
for d in $(grep -l "_kit/review-kit.js" public/reviews/*/index.html | xargs -n1 dirname); do
  node $S/smoke-page.cjs "$d" || echo "FAILED $d"; done
```

The stub DOM cannot click; behaviour behind clicks (flipping cards, picking builder options, finishing the
mission) is only checked as far as the render of each view shows it. Test unit code that holds state (a quiz
engine, a mission counter) with a small node script against the same stub when it is new.

## 5. Games data

```
node tools/build-review-games.mjs <unit>
```

Run it for the one unit. Every lesson should have match pairs and trail questions; `match 0` usually means its
`words` lack `word`/`vi`. If `git status` shows other units' `review-games-data.js` changed, revert them: that
drift is not part of this job. The tool must not add an `auto.js` line to a kit page's `index.html`.

## 6. Preview the user can open

```
python3 -I $S/stage-preview.py public/reviews/<unit> /tmp/preview-<unit>
```

Publish every file in that folder as a claude.ai artifact (entry `index.html`), and republish to the same
artifact for later changes. The presentation is in the same folder: give the user the artifact link and say that
the Present button (or `present.html` in the address) opens it. The script copies the unit (no notes or backups), copies each shared `../_name/`
folder the page uses as `name/` and rewrites the references (folders starting with `_` are reserved in
artifacts), keeps fonts local, and fails if anything still points outside the folder.

## 7. What stays unchecked

Say this plainly in the report: how the page **looks** on a real phone, tablet and laptop (crops, type size,
colour contrast, spacing, the landing), sound and speech, and touch feel were not seen. The user or a teacher
should open the preview on a phone and a laptop and try one lesson, the grammar, the big review and one game,
and the presentation on a projector or a large screen: is the type big enough from the back of the room.
