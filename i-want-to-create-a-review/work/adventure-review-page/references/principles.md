# Design principles

Every review page keeps these. Everything not listed here is the unit's own choice.

## Contents
1. Must have
2. Must work
3. Free to design
4. The contract that lets the checks run

## 1. Must have

| Part | What it needs | Landmark |
| --- | --- | --- |
| **Landing** | Fills the first screen (100svh, with 100vh fallback): the unit's best wide picture edge to edge, the unit title big, one line of what the child will do (English + Vietnamese), one clear start button. No cards or menus on it. Scrolling or the button leads straight into the first lesson. | `data-pea="landing"` |
| **Lessons** | One place per lesson of the book unit, in the book's order, reachable in one tap from anywhere. | `data-pea="lesson"` |
| **Vocabulary** | Every word with its picture, the English word, the Vietnamese meaning, and sound on tap. A way to see which words the child has heard. | `data-pea="vocab"` |
| **Grammar** | Each grammar point explained step by step: a general structure labelled "General structure / Cấu trúc chung" with its numbered arrows (this → that, why in Vietnamese; `arrows` in `content.md`), a pattern drawn as coloured blocks (the kit's `ask be who key plain` roles), a picture, one short sentence in English and Vietnamese, examples the child can hear. Optional extras: a sentence builder, a watch-out (wrong → right). | `data-pea="grammar"` |
| **Grammar slides** | Every grammar step opens its own step-by-step slides: one small idea per slide, a few words each, the sentence built one piece at a time (the new piece lit, with its Vietnamese meaning) and then shown whole, ending on a Your turn question with the answer on tap. Listen on every slide, Back and Next, arrow keys and swipes. Content in `grammar.slides` (`content.md`); logic from `PeaKit.slides`; the look is the unit's own. | `PeaPage.deck` |
| **Practice** | A few questions inside each lesson, answered on the page, with feedback (a hint after the first miss, the answer after the second). | `data-pea="practice"` |
| **Big review** | One place that goes over the whole unit: words, patterns, the story, and an ending the child can finish (collect, rescue, fill in, unlock). | `data-pea="review"` |
| **Question bank** | All questions, filterable by lesson, most of the screen for the questions, options behind one control. | `data-pea="bank"` |
| **Presentation mode** | `present.html` for the class screen, linked from the page (a Present button): every word (each lesson brought in its own way: acted out, heard first, spelled, zoomed, revealed), the book's reading, song, chant, listening and writing on slides of their own, exercises and at least one game per lesson that differ from lesson to lesson and from other units, games where the teacher's tap decides what happens, the grammar step by step in a way that suits the lesson (built block by block, as a pattern table, or whole sentences) with questions after each step, a big review. Teacher-driven (keys, clicks, taps), big readable type, Vietnamese on a toggle, Listen on every step. Slides, running order and controls from `_kit/present-kit.js` and `_kit/present-base.css`; the unit's own look in `assets/css/present.css` (`references/present.md`). | `present.html` |
| **Review games** | The shared games from `_final-review/games.js`, mounted with `PeaKit.games.mount` in the unit's colours. | `data-pea="games"` |
| **Story** (when the unit has one) | The unit's story in panels with lines the child can hear. | `data-pea="story"` |

Pages may name these anything and draw them any way ("Day 1", "Mission 2", "Field test", "Camp games").

## 2. Must work

- **Bilingual.** Every English instruction or explanation has Vietnamese next to it or behind a toggle that
  remembers its state (`PeaKit.store`). Content words stay English; meanings are Vietnamese.
- **Phones first, class screens too.** No sideways scrolling at 360px. Targets at least 48px. Reading text at
  least 18px; display text scales with `clamp()`.
- **Readable.** Text contrast 4.5 or more (large display text 3 or more). Never text on a busy picture without
  a scrim or a solid panel.
- **Keyboard and screen reader.** Real buttons and links, visible focus, a skip link, `alt` on content pictures,
  `aria-live` on feedback.
- **Motion.** One orchestrated moment beats many effects. Everything that moves on its own stops under
  `prefers-reduced-motion: reduce` (check-page looks for the media query).
- **Calm motion.** The teacher found flashing slides hard on the eyes. Things fade in, or slide in gently once;
  the item being called gets a coloured outline. Nothing blinks, pulses, bounces, glows or loops forever, on the
  page or in the presentation (`calm: true` in `PeaPresent.start`). check-page warns on `infinite` animations and
  on a presentation without `calm: true`.
- **Offline and self-contained.** Fonts in `assets/fonts/` (Vietnamese subsets included), pictures in
  `assets/img/`, no CDN or web fonts, no trackers. The page links back to the Review Library at https://pea-review-library.phuthanhtg1202.workers.dev/.
- **Remembers.** Heard words, finished practice and the big-review progress survive a reload (`PeaKit.store`).

## 3. Free to design

Concept and story frame; landing composition; navigation (tabs, map, book pages, stops on a route, a dial, a
deck); layout and grid; typefaces; palette (from the unit's theme, unlike the others); motifs and textures;
how word cards, grammar, practice and the big review are drawn; the signature idea; micro-copy voice; which
optional blocks the unit uses; extra unit-specific activities (bring back an old page's special game when the
unit's story deserves it, as unit code, not in the kit).

Free does not mean any default look. The teacher has turned down designs that "look too AI". The one named so
far: a thick coloured stripe down one edge of a card, tab or note (`border-left: 6px solid …`, or a coloured
`border-top` band). Show colour with the whole surface, a tint, a sticker, a picture or a shape instead.
`check-page.mjs` warns when it finds such a stripe.

## 4. The contract that lets the checks run

The unit's design script sets `window.PeaPage = { views(), render(view), question(q), show(view, opts), deck }`
(`references/kit.md`), and its `assets/js/present.js` calls `PeaPresent.start({ … })`
(`references/present.md`). The smoke test renders every view, every question and every grammar slide through it in a
stub DOM, walks every presentation slide at every step, and looks for the landmarks above, so a design can be anything as long as it keeps the contract.
