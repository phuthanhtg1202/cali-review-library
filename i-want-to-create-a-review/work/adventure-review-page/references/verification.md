# Verifying a page

Checks are in layers: syntax, content, page rules, a stub-DOM render of every view, the presentation in a real
browser, and a preview the user looks at. Run them all; none replaces the others.
`S=i-want-to-create-a-review/work/adventure-review-page/scripts` below (from the repo's root).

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

## 5. The presentation in a browser: `check-show.cjs`

```
node $S/check-show.cjs public/reviews/<unit>                       # both checks, 1366x768 and 1920x1080 (about 30 s)
node $S/check-show.cjs public/reviews/<unit> --shots 37:4,79       # pictures of slide 37 step 4 and slide 79, to look at
```

It needs Playwright and Chromium, which the cloud sessions have; without them it says so and exits 2, and the
report must say this check was not run. It opens every slide at every step and reports text outside its place (✗), then
as warnings: labels touching, low contrast, slides shrunk below 80%, and a reading, song, chant, listening or writing
that no slide shows. It taps through every kit game and question: the tapped box opens, wrong answers can be tried
again, exactly one option is right, Next still works. It also prints each lesson's slides and clicks.

It does not know a unit's own `kinds`: test those by hand (wrong tap, right tap, Next, Back). Contrast is an estimate,
so look at a slide before changing its colours. It does not judge picture size either: in the pictures from
`--shots`, a slide led by a picture should have it at full height (`present.md`, Big pictures). The measuring runs leave out the blurred picture behind a slide
(`--shots` keeps it). Always look at the slides you changed: a measured slide can
still be ugly. After a kit change run it on every kit unit, two at a time, and compare with the run before the change:

```
grep -l "_kit/present-kit.js" public/reviews/*/present.html | xargs -n1 dirname | xargs -P 2 -I{} node $S/check-show.cjs {} --size 1366x768
```

## 6. Games data

```
node tools/build-review-games.mjs <unit>
```

Run it for the one unit. Every lesson should have match pairs and trail questions; `match 0` usually means its
`words` lack `word`/`vi`. If `git status` shows other units' `review-games-data.js` changed, revert them: that
drift is not part of this job. The tool must not add an `auto.js` line to a kit page's `index.html`.

## 7. Preview the user can open

```
python3 -I $S/stage-preview.py public/reviews/<unit> /tmp/preview-<unit>
```

Publish every file in that folder as a claude.ai artifact (entry `index.html`), and republish to the same
artifact for later changes. The presentation is in the same folder: give the user the artifact link and say that
the Present button (or `present.html` in the address) opens it. The script copies the unit (no notes or backups), copies each shared `../_name/`
folder the page uses as `name/` and rewrites the references (folders starting with `_` are reserved in
artifacts), keeps fonts local, and fails if anything still points outside the folder.

## 8. On main

Main is the live site: Cloudflare serves `public/` from it. Merge only when the user says so for this work, and only
this work (`git diff --stat origin/main` first: a branch can carry another unit that was never published). Then check
the build, because a push is not yet a live page:

```
gh api repos/<owner>/<repo>/commits/<sha>/check-runs --jq '.check_runs[]|[.name,.status,.conclusion]|@tsv'
```

`Workers Builds` has failed on and off for files that built fine before. The log is only in the Cloudflare dashboard,
so give the user the check's `details_url` and ask them to retry it or paste the last lines. Never say a page is live
when its build failed. A number the user can see (the slide count, "1 / 232") tells them which version they have.

## 9. What stays unchecked

Say this plainly in the report: the review page itself was only drawn in a stub (its look on a real phone, tablet and
laptop was not seen unless you opened it), and sound, speech and touch feel were not tried. The presentation was
measured on a computer's browser, not on the classroom's projector. The user or a teacher should open the preview on a
phone and a laptop and try one lesson, the grammar, the big review and one game, and the presentation on a
large screen: is the type big enough from the back of the room.
