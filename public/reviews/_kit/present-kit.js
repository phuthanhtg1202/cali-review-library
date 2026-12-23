/* PEA presentation kit: the class-screen slideshow behind each unit's present.html, with no look of its own.
   A teacher drives the class through the unit one small step at a time: new words, quick checks, the story,
   grammar step by step, then a big review. Each unit draws it with its own assets/css/present.css.

   Load order in present.html:
     assets/js/unit.js        window.PEA_UNIT (the same content as the review page)
     ../_kit/review-kit.js    window.PeaKit
     ../_kit/present-kit.js   this file: window.PeaPresent
     assets/js/present.js     PeaPresent.start({ ... }) with the unit's own words

   The page markup (ids pvStart, pvShow, pvStage, pvWhere, pvTrail, pvCount, pvPrev, pvNext, pvVi, pvAuto,
   pvMapBtn, pvFull, pvExit, pvMap, pvMapBody, pvMissions, pvResume) is the same in every unit. pvBarBtn,
   pvBarShow and pvMini (hide the slide bar, show it again, the thin line while it is hidden) are optional:
   the kit makes them when a page has none.

   Options for start():
     chapter    what a lesson is called on the screen, e.g. "Trail" gives "Trail 1"   (default "Lesson")
     chapterVi  the same in Vietnamese, e.g. "Chặng"                                   (default "Bài")
     big, bigVi the name of the big review                                             (default "Big review")
     tints      one tint name per lesson for data-tint, and bigTint for the big review (CSS draws them)
     asks       { lessonId: [en, vi] } the question on a new word's first step
     end, endVi the line on the last slide
     home       the review page's name, for the back button                            (default meta.title)
     rate       speech rate                                                            (default .78)
     flow       the running order, so each unit (and each lesson) has its own shape:
                { default: [...], big: [...], "1": [...] } or (lesson, chapter) => [...]
                pieces: cover, words, words-a, words-b (first or second half), board (all words on one slide),
                find, find-a, missing, recall, recall-a, peek (guess from a small spotlight), scene (point and ask
                in the lesson's builder.scene), story, story-a (first panel only), story-b (the rest), story-all (the
                whole story on one slide, every panel with its lines, for after the parts), grammar
                (intro, steps with their checks, the mistake), grammar-intro, grammar-steps (steps and the mistake,
                no checks), checks (the lesson's checks together), and for the big review: cover, recap, checks, end.
                Ways to show words (words, words-a, words-b take any): words:reveal (picture starts blurred),
                words:listen (hear it first, then see it), words:act (Vietnamese first, the class acts it out),
                words:spell (letter gaps, then the word), words:zoom (a close-up, then the whole picture; a word's zoom: [x %, y %, scale] aims it).
                Grammar (grammar, grammar-steps take any): grammar (built block by block), grammar:table (each step as
                a pattern with its examples row by row), grammar:quick (the whole sentences only).
                Exercises: yesno, odd (odd one out), match (pictures to words), order (put the words in order),
                chat (ask and answer). Games: flash, mystery (open the boxes), guess (letters one by one;
                guess:pick lets the teacher choose which letters to show, from a letter row or by tapping a box),
                spin (the wheel picks), teams (two teams and a score). In the big review these use every word.
                Closing a lesson: lesson-review (name its pictures, then its key lines).
                Opening a lesson: intro (today's plan: each part of the lesson, opened one by one), goals (Today I can …).
                Closing the unit (big): review-map (every lesson on one slide), review (one slide per lesson: name the
                pictures, the key lines, the can-do ticks), cando (the whole unit's can-do list, ticked, then a badge).
                A name in `kinds` runs the unit's own slide.
     layouts    { default: { word: "flip" }, "2": { word: "stack", gram: "flip" } }: data-layout on a slide,
                by its kind (cover word board peek scenes check quiz story gram gintro recap). The kit draws
                flip (picture on the right) and stack (picture above the words); a unit's CSS can add its own.
     kinds      { name: (P, chapter, variant) => { P.add(...) } } the unit's own slides; P holds the kit's helpers.
     scene      [en, vi] the label on scene slides                                     (default Look and ask)
     covers     { lessonId | "big": { image, title, titleVi, at } } a full-screen picture cover with an exciting title
     immersive  true: every slide led by a picture shows it full height beside its words, over the same picture blurred
     goals      { lessonId: [[en, vi], …] } the can-do lines for goals, review and cando (made from the lesson without it)
     intro      { title: [en, vi], names: { kindName: [en, vi] }, words: [kindName] } the plan's heading, the names of the
                unit's own slides, and which of them bring in the lesson's words
     review     { title, prompt, cando, done: [en, vi], doneImage } the end-of-unit review's headings and its badge picture
     icons      { name: picture path or HTML } in place of the kit's drawn marks: cross check star ear hand box,
                the plan's words phrases story grammar talk song chant reading listen writing goals play (or plan-words …),
                passage close (the reading passage), bar up (or barShow), arrow down
     eyebrows   true draws the small label above each slide's text; by default it goes in the top bar  (default false)
   Read aloud starts off; the teacher turns it on with the button or A, and the choice is kept. */
(() => {
  const K = window.PeaKit;
  if (!K) return;
  const U = K.data, META = K.meta || {};
  const { esc, nice } = K;

  function start(opts = {}) {
    const o = Object.assign({
      chapter: "Lesson", chapterVi: "Bài", big: "Big review", bigVi: "Ôn tập cả bài",
      tints: ["t1", "t2", "t3", "t4", "t5", "t6"], bigTint: "big", asks: {}, eyebrows: false,
      end: "Great work, everyone!", endVi: "Các em làm tốt lắm!", home: META.title || "the review", rate: 0.78,
    }, opts);
    if (o.calm) document.documentElement.setAttribute("data-calm", "");
    if (o.immersive) document.documentElement.setAttribute("data-immersive", ""); /* word and story pictures fill the screen, the words sit on them */ /* calm motion: fades only, nothing springs, pulses or flashes */
    const STORE = `pea-present:${META.id || location.pathname}`;
    const prefs = Object.assign({ vi: true, auto: false, bar: true, at: 0 }, readStore()); /* read aloud starts off: the teacher turns it on (A) */
    function readStore() { try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch { return {}; } }
    function save() { try { localStorage.setItem(STORE, JSON.stringify(prefs)); } catch { /* private mode */ } }

    /* a fixed shuffle, so a class gets the same checks every time the page opens */
    let seed = 7;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

    const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
    const ICON = {
      cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
      check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
      star: svg('<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>'),
      ear: svg('<path d="M7 9.5a5 5 0 0 1 10 0c0 2.6-1.6 3.6-2.6 4.6-.9.9-.9 2.3-1.6 3.4A3 3 0 0 1 7.5 16"/><path d="M10 10a2 2 0 0 1 4 0"/>'),
      hand: svg('<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10M11 9.5V4a1.5 1.5 0 0 1 3 0v6M14 9.5V5.5a1.5 1.5 0 0 1 3 0V13c0 4-2.5 7-6 7-2.6 0-4-1.4-5.5-4L4 12.6a1.5 1.5 0 0 1 2.5-1.6L8 13"/>'),
      box: svg('<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>'),
    };
    /* a unit's own icons: each is HTML (starts with "<") or the path of a picture file */
    const OWN = {};
    for (const [k, v] of Object.entries(o.icons || {})) {
      if (!v) continue;
      OWN[k] = String(v).trim().startsWith("<") ? v : `<img class="pv-ico pv-ic pv-ico-${k}" src="${esc(v)}" alt="">`;
    }
    for (const k of Object.keys(ICON)) if (OWN[k]) ICON[k] = OWN[k];
    const MARK = { arrow: OWN.arrow || "→", down: OWN.down || "↓" };
    const GUIDE = U.guide || {};
    const SUMMARY = (U.final && U.final.summary) || [];

    /* ---------- pictures ---------- */
    /* a cutout (fit, or a png) sits on the slide as it is; a photo gets a frame */
    const isFit = (src, flag) => !!flag || /\.png$/i.test(String(src));
    const pic = (src, fit, extra = "") => (src ? `<figure class="pv-pic${isFit(src, fit) ? " is-fit" : " is-photo"}${extra}"><img src="${esc(src)}" alt=""></figure>` : "");
    const pics = (list) => `<div class="pv-pics">${list.map((src) => `<figure class="pv-pic pv-pic-small${isFit(src) ? " is-fit" : " is-photo"}"><img src="${esc(src)}" alt=""></figure>`).join("")}</div>`;
    const vi = (text, cls = "pv-vi") => (text ? `<p class="${cls}" lang="vi">${esc(text)}</p>` : "");
    /* a slide's small label: with eyebrows off (the default) it is not drawn above the slide's text but goes in the top bar */
    let KICK = null;
    const kicker = (en, viText) => { if (!o.eyebrows) { KICK = [en, viText]; return ""; } return `<p class="pv-kicker">${esc(en)} <span lang="vi">${esc(viText)}</span></p>`; };
    /* a piece that arrives on step k: hidden before it, marked new on the step it arrives */
    const at = (ctx, k, html) => (ctx.f < k ? "" : ctx.f === k && ctx.fresh ? html.replace(/^<(\w+)( class=")?/, (m, tag, c) => (c ? `<${tag} class="is-new ` : `<${tag} class="is-new"`)) : html);
    const sizeOf = (text) => { const n = String(text).length; return n > 22 ? " is-long" : n > 12 ? " is-mid" : ""; };

    /* sentence blocks, drawn as chips: blocks before `from` were on the last slide already, the new ones are lit */
    const chips = (src, mark = {}) => `<p class="pv-line">${K.slides.marked(src, mark).map((b) => {
      const cls = b.old ? " is-old" : b.hot ? " is-hot" : "";
      if (b.mark) return `<span class="pv-mark${cls}">${esc(nice(b.mark))}</span>`;
      if (b.parts.length === 1) return `<span class="pv-chip b-${b.parts[0].role}${cls}">${esc(nice(b.parts[0].text))}</span>`;
      return `<span class="pv-chip pv-split${cls}">${b.parts.map((p) => `<span class="b-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`;
    }).join("")}</p>`;

    /* ---------- chapters: one per lesson, then the big review ---------- */
    const CHAPTERS = K.lessons.map((L, n) => ({
      L, n, id: L.id, tint: o.tints[n % o.tints.length], title: L.title, titleVi: L.titleVi,
      talk: (L.grammar && L.grammar.kind === "talk") || L.words.some((w) => w.scene),
      words: L.words, stop: L.stop || (L.words[0] && L.words[0].image) || "",
      ask: o.asks[L.id] || ((L.grammar && L.grammar.kind === "talk") ? ["What do they say?", "Các bạn nói gì?"] : ["What’s this?", "Đây là gì?"]),
      sum: SUMMARY[n] || null,
    }));
    CHAPTERS.push({ big: true, id: "big", n: CHAPTERS.length, tint: o.bigTint, title: o.big, titleVi: o.bigVi, stop: (U.hero && U.hero.image) || "" });
    const chapterName = (ch) => (ch.big ? o.big : `${o.chapter} ${ch.id}`);

    /* ---------- quick checks: the lesson's own sentence questions, each placed after the grammar step it needs ---------- */
    const toks = (s) => K.plain(String(s || "")).toLowerCase().split(/[^a-z']+/).filter((t) => t.length > 1 || t === "i");
    const META_WORDS = new Set(["choose", "complete", "build", "the", "correct", "picture", "sentence", "true", "or", "false", "word", "words", "which", "fits", "write", "one", "two", "answer", "question", "for", "this", "matches", "full", "short", "student's", "about", "is"]);
    const isWordQ = (q, L) => L.words.some((w) => K.norm(w.word) === K.norm(q.answer));
    const used = new Set();
    function checksFor(ch) {
      const L = ch.L, steps = (L.grammar && L.grammar.steps) || [], deck = K.slides.of(L.id);
      const S = Math.max(1, steps.length);
      const stepToks = Array.from({ length: S }, (_, k) => {
        const g = steps[k] || {};
        const text = [g.formula, ...(g.examples || []).map((e) => e[0]),
          ...deck.filter((sl) => (sl.step || 1) === k + 1).map((sl) => [sl.line, sl.line2, sl.ask && sl.ask.q, sl.ask && sl.ask.a].filter(Boolean).map(K.sentence).join(" "))].join(" ");
        return new Set(toks(text));
      });
      const spread = (t) => stepToks.filter((s) => s.has(t)).length;
      const pool = shuffle(K.questions({ lesson: L.id, shuffle: false }).filter((q) => !isWordQ(q, L)));
      const byStep = Array.from({ length: S }, () => []);
      pool.forEach((q) => {
        const qt = new Set(toks([q.prompt, q.answer, q.passage].join(" ")).filter((t) => !META_WORDS.has(t)));
        let best = S - 1, bestScore = 0;
        stepToks.forEach((s, k) => {
          let score = 0;
          qt.forEach((t) => { const n = spread(t); if (s.has(t) && n < S) score += 1 / n; });
          if (score >= bestScore && score > 0) { best = k; bestScore = score; }
        });
        byStep[best].push(q);
      });
      /* one per step first, then a second where there is one, at most one more than the steps */
      const out = byStep.map(() => []), cap = S + 1;
      for (let round = 0, n = 0; round < 2 && n < cap; round++) byStep.forEach((list, k) => { if (n < cap && list[round]) { out[k].push(list[round]); used.add(list[round].id); n++; } });
      return out;
    }
    function bigChecks() {
      const mix = K.questions({ lesson: "mix", shuffle: false });
      const rest = K.interleave(shuffle(K.questions({ shuffle: false }).filter((q) => q.lesson !== "mix" && !used.has(q.id) && !isWordQ(q, K.lesson(q.lesson) || { words: [] }))));
      return [...shuffle(mix), ...rest].slice(0, 5);
    }

    /* ---------- slide kinds ---------- */
    const SLIDES = [];
    const LAYOUTS = o.layouts || {};
    const layoutOf = (ch, kind) => ((LAYOUTS[ch.id] || {})[kind]) || ((ch.big ? LAYOUTS.big : LAYOUTS.default) || {})[kind] || "";
    const add = (ch, part, label, steps, render, speak) => SLIDES.push({ ch: ch.n, part, label, steps, speak: speak || (() => ""),
      render: (ctx) => render(ctx).replace(/^(\s*)<article class="pv-slide pv-([\w-]+)/, (m, sp, kind) => {
        const lay = layoutOf(ch, kind);
        return `${sp}<article${lay ? ` data-layout="${esc(lay)}"` : ""} class="pv-slide pv-${kind}`;
      }) });

    /* a lesson's opening as one full-screen picture with an exciting title over it: covers { lessonId | "big": { image,
       title, titleVi, at } } (at: the picture's focus, as CSS object-position). Without one, the plain cover below. */
    function fullCover(ch, C) {
      const W = (ch.words || []).filter((w) => !w.extra);
      const count = ch.big ? "" : W.length ? `${W.length} ${isPhrases(W) ? "new phrases" : "new words"}` : "";
      add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-cover pv-cover-full">
          <img class="pv-cover-bg" src="${esc(C.image || ch.stop)}" alt=""${C.at ? ` style="object-position:${esc(C.at)}"` : ""}>
          <div class="pv-cover-over">
            <p class="pv-cover-chip"><span class="pv-cover-num">${ch.big ? ICON.star : esc(ch.id)}</span>${esc(ch.big ? o.big : `${o.chapter} ${ch.id} · ${nice(ch.title)}`)}</p>
            <h2 class="pv-cover-hero">${esc(nice(C.title || ch.title))}</h2>${vi(C.titleVi || ch.titleVi, "pv-cover-vi")}
            ${count ? `<p class="pv-cover-count">${esc(count)}</p>` : ""}
          </div>
        </article>`, () => C.title || (ch.big ? o.big : `${o.chapter} ${ch.id}. ${ch.title}`));
    }
    function coverSlide(ch) {
      const C = (o.covers || {})[ch.big ? "big" : ch.id];
      if (C) return fullCover(ch, C);
      const thumbs = ch.big ? CHAPTERS.filter((c) => !c.big).map((c) => c.stop) : [...new Set(ch.words.map((w) => w.image))].slice(0, 6);
      add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-cover">
          <div class="pv-cover-head"><span class="pv-cover-num">${ch.big ? ICON.star : esc(ch.id)}</span>
            <div>${o.eyebrows ? `<p class="pv-cover-kicker">${ch.big ? esc(META.title || "") : esc(`${o.chapter} ${ch.id}`)}</p>` : ""}
            <h2 class="pv-cover-title">${esc(nice(ch.title))}</h2>${vi(ch.titleVi, "pv-cover-vi")}</div></div>
          <ul class="pv-thumbs" aria-hidden="true">${thumbs.map((src, i) => `<li style="--i:${i}"><img src="${esc(src)}" alt=""></li>`).join("")}</ul>
          ${ch.big ? "" : `<p class="pv-cover-count">${ch.words.length} ${ch.talk ? "new phrases" : "new words"} <span lang="vi">${ch.words.length} ${ch.talk ? "câu mới" : "từ mới"}</span></p>`}
        </article>`, () => (ch.big ? o.big : `${o.chapter} ${ch.id}. ${ch.title}`));
    }

    /* one word, several ways in: plain (picture, word, meaning), reveal, listen, act, spell, zoom */
    const gapsOf = (word) => String(nice(word)).split(" ").map((t) => t.replace(/[A-Za-z]/g, (c, k) => (k === 0 ? c : "_"))).join("   ");
    function wordSlide(ch, w, i, variant) {
      const more = !!w.model, v = variant || "";
      const n = v === "listen" || v === "spell" ? 3 : more ? 3 : 2;
      const meaningAt = v === "listen" || v === "spell" ? 2 : more ? 2 : 1;
      /* zoom: a close-up the class can guess from, then the whole picture. The word's own zoom [x %, y %, scale] says where
         the telling part is (its face, its shape); without one it zooms gently into the middle. The two rand() calls
         stay so every other shuffle in the deck keeps its order. */
      const zoom = v === "zoom" ? ((r) => (Array.isArray(w.zoom) ? [w.zoom[0], w.zoom[1], w.zoom[2] || 2.2] : [50, 45, 1.8]))([rand(), rand()]) : null;
      add(ch, "words", w.word, n, (ctx) => {
        const f = ctx.f;
        let picHtml, head = "";
        if (v === "listen" && f === 0) {
          picHtml = `<figure class="pv-pic pv-listen" aria-hidden="true">${ICON.ear}</figure>`;
          head = `<p class="pv-ask">Listen. What is it?</p>${vi("Nghe nhé. Đó là gì?")}`;
        } else if (v === "act" && f === 0) {
          picHtml = `<figure class="pv-pic pv-act" aria-hidden="true">${ICON.hand}</figure>`;
          head = `<p class="pv-big pv-act-vi" lang="vi">${esc(w.vi)}</p><p class="pv-ask">Show me! Act it out.</p>${vi("Làm động tác cho cả lớp xem!")}`;
        } else {
          const extra = v === "reveal" && f === 0 ? " is-veiled" : v === "zoom" ? (f === 0 ? " is-zoomed" : " is-unzoomed") : "";
          picHtml = pic(w.image, w.fit, extra);
          if (zoom) picHtml = picHtml.replace("<figure ", `<figure style="--zx:${zoom[0]}%;--zy:${zoom[1]}%;--zs:${zoom[2]}" `);
          if (f === 0 && v !== "spell") head = `<p class="pv-ask">${esc(nice(ch.ask[0]))}</p>${vi(ch.ask[1])}`;
          if (f === 0 && v === "spell") head = `<p class="pv-ask">Spell it!</p>${vi("Đánh vần nào!")}<p class="pv-big pv-gaps${sizeOf(w.word)}">${esc(gapsOf(w.word))}</p>`;
        }
        const big = at(ctx, 1, `<p class="pv-big${sizeOf(w.word)}">${esc(nice(w.word))}</p>`);
        const meaning = v === "act"
          ? (more ? at(ctx, 2, `<div class="pv-more"><p class="pv-example">${esc(nice(w.model))}</p>${vi(w.modelVi)}</div>`) : "")
          : at(ctx, meaningAt, `<div class="pv-more">${vi(w.vi, "pv-vi pv-vi-big")}${more ? `<p class="pv-example">${esc(nice(w.model))}</p>${vi(w.modelVi)}` : ""}</div>`);
        return `<article class="pv-slide pv-word${v ? ` is-${esc(v)}` : ""}">
          ${picHtml}
          <div class="pv-text">
            <p class="pv-counter">${i + 1} <span>/ ${ch.words.length}</span></p>
            ${head}${big}${meaning}
          </div></article>`;
      }, (f) => (f === 0 ? (v === "listen" ? w.word : "") : f === 1 ? w.word : f === 2 && more ? w.model : ""));
    }

    const gridOpen = (list, wide) => {
      const n = list.length, cols = wide || (n <= 4 ? n : 3), pcols = Math.min(n, n === 4 ? 2 : 3);
      return `<ul class="pv-grid" style="--cols:${cols};--rows:${Math.ceil(n / cols)};--pcols:${pcols};--prows:${Math.ceil(n / pcols)}">`;
    };
    const tileCls = (w) => `pv-tile${isFit(w.image, w.fit) ? " is-fit" : ""}`;

    /* ---------- taps: the teacher (or a child) chooses what happens next ----------
       tap(fn) gives a function that makes one thing on a slide tappable: `<li${t(3)}>` calls fn("3") when it is tapped.
       Next still works on every slide; a tap only changes which picture, box or answer comes next. */
    const TAPS = [];
    const tap = (fn) => { const id = TAPS.push(fn) - 1; return (arg, label) => ` data-tap="${id}" data-arg="${esc(arg)}" role="button" tabindex="0"${label ? ` aria-label="${esc(label)}"` : ""}`; };
    const redraw = (f) => { if (f != null) pos.f = f; draw(0); };
    /* a tap between two tappable pictures does nothing, so a near miss does not open something else */
    const hold = (html) => html.replace(/^<(\w+)/, "<$1 data-hold");
    /* bring item k to place n of a running order (places before n are already played) */
    const bring = (order, k, n) => { const i = order.indexOf(k); if (i > n) { order.splice(i, 1); order.splice(n, 0, k); } return i >= n; };
    /* wrong taps of one round: they go grey and the class tries again */
    const misses = () => { const M = {}; return { of: (k) => M[k] || (M[k] = new Set()), add: (k, v) => { (M[k] || (M[k] = new Set())).add(v); redraw(); }, clear: (k) => { delete M[k]; } }; };
    const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];

    /* words to put in order: tap them one by one; a right word joins the sentence, the last one opens the answer */
    function wordTiles() {
      const st = {};
      let cur = null;
      const t = tap((arg) => {
        const { key, mixed, built } = cur, x = st[key], j = Number(arg);
        if (mixed[j] === built[x.used.length]) { x.used.push(j); x.miss = -1; if (x.used.length === built.length) { delete st[key]; next(); return; } } else x.miss = j;
        redraw();
      });
      return (key, mixed, built, deg) => {
        const x = st[key] || (st[key] = { used: [], miss: -1 });
        cur = { key, mixed, built };
        return `${x.used.length ? `<p class="pv-line pv-built is-part">${x.used.map((j) => `<span class="pv-chip b-plain">${esc(nice(mixed[j]))}</span>`).join("")}<span class="pv-part-gap" aria-hidden="true"></span></p>` : ""}
          <p class="pv-line pv-mixed" data-hold>${mixed.map((w, j) => (x.used.includes(j) ? "" : `<span class="pv-chip b-plain${x.miss === j ? " is-miss" : ""}" style="--r:${j % 2 ? deg : -deg}deg"${t(j)}>${esc(nice(w))}</span>`)).join("")}</p>`;
      };
    }

    /* point to the picture: the teacher calls a word, a child points, Next shows it */
    function findSlide(ch, list) {
      if (!list.length) return;   /* a lesson with no words of its own has nothing to point to */
      const tiles = list.filter((w, k) => list.findIndex((x) => x.image === w.image) === k);
      const order = shuffle(tiles);
      const call = (w) => [`Point to “${nice(w.word)}”!`, `Chỉ vào hình “${w.vi}”!`];
      const M = misses(), t = tap((arg) => { const k = Math.floor(pos.f / 2); if (tiles[arg] === order[k]) { M.clear(k); next(); } else M.add(k, arg); });
      add(ch, "check", "Point to it", order.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, w = order[k], [en, viText] = call(w);
        return `<article class="pv-slide pv-check">
          <div class="pv-check-head">${kicker("Quick check", "Kiểm tra nhanh")}<p class="pv-call${ctx.fresh ? " is-new" : ""}">${esc(en)}</p>${!shown && M.of(k).size ? vi(TRY[1]) : vi(viText)}</div>
          ${shown ? gridOpen(tiles) : hold(gridOpen(tiles))}${tiles.map((p, j) => {
            const lit = shown && p === w, done = order.indexOf(p) < k || lit;
            return `<li class="${tileCls(p)}${lit ? " is-lit" : ""}${done && !lit ? " is-done" : ""}${!shown && M.of(k).has(String(j)) ? " is-miss" : ""}"${shown || M.of(k).has(String(j)) ? "" : t(j)}><img src="${esc(p.image)}" alt="">${done ? `<span class="pv-tile-name">${esc(nice(p.word))}</span>` : ""}</li>`;
          }).join("")}</ul></article>`;
      }, (f) => { const w = order[Math.floor(f / 2)]; return f % 2 ? w.word : call(w)[0]; });
    }

    /* what's missing: look, say the names, one picture goes, who remembers it */
    function missingSlide(ch) {
      const list = ch.words;
      let gone = Math.floor(rand() * list.length), g = list[gone];
      /* tap the picture to hide (the class has its eyes closed); after the answer, tap another to play again */
      const t = tap((arg) => { gone = Number(arg); g = list[gone]; redraw(2); });
      const stepOf = () => [["Look and remember.", "Nhìn và nhớ nhé."], ["Say the names.", "Em hãy nói tên từng hình."], ["Close your eyes! What’s missing?", "Nhắm mắt lại! Hình nào bị mất?"], [`${cap(nice(g.word))}!`, `${cap(g.vi)}!`]];
      add(ch, "check", "What’s missing?", 4, (ctx) => { const step = stepOf(); return `<article class="pv-slide pv-check">
          <div class="pv-check-head">${kicker("Memory game", "Trò chơi trí nhớ")}<p class="pv-call${ctx.fresh ? " is-new" : ""}">${esc(step[ctx.f][0])}</p>${vi(step[ctx.f][1])}${ctx.f === 1 || ctx.f === 3 ? `<p class="pv-tapnote">Teacher: tap a picture to hide it. <span lang="vi">Chạm vào hình muốn giấu.</span></p>` : ""}</div>
          ${ctx.f === 1 || ctx.f === 3 ? hold(gridOpen(list)) : gridOpen(list)}${list.map((p, k) => {
            if (k === gone && ctx.f === 2) return `<li class="${tileCls(p)} is-gone" aria-label="missing picture"><span>?</span></li>`;
            const lit = k === gone && ctx.f === 3;
            return `<li class="${tileCls(p)}${lit ? " is-lit" : ""}"${ctx.f === 1 || ctx.f === 3 ? t(k) : ""}><img src="${esc(p.image)}" alt="">${ctx.f === 0 || lit ? `<span class="pv-tile-name">${esc(nice(p.word))}</span>` : ""}</li>`;
          }).join("")}</ul></article>`; }, (f) => (f === 3 ? g.word : ""));
    }

    /* say it in English: Vietnamese on the left, the English arrives line by line */
    function recallSlide(ch, list) {
      const order = shuffle(list), rows = [...order];
      const t = tap((arg) => { if (bring(order, rows[arg], pos.f)) next(); });
      add(ch, "check", "Say it in English", order.length + 1, (ctx) => `<article class="pv-slide pv-check">
          <div class="pv-check-head">${kicker("Quick check", "Kiểm tra nhanh")}<p class="pv-call">How do you say it in English?</p>${vi("Nói bằng tiếng Anh thế nào?")}</div>
          <ol class="pv-recall" data-hold>${rows.map((w, r) => { const k = order.indexOf(w); return `<li class="${k + 1 === ctx.f ? "is-now" : ""}"${ctx.f > k ? "" : t(r)}><span class="pv-recall-vi" lang="vi">${esc(w.vi)}</span>
            ${ctx.f > k ? `<span class="pv-recall-en${k + 1 === ctx.f && ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</span>` : `<span class="pv-recall-gap" aria-hidden="true"></span>`}</li>`; }).join("")}</ol>
        </article>`, (f) => (f > 0 ? order[f - 1].word : ""));
    }

    /* the story, one picture at a time; each step adds the next line */
    function storySlides(ch, from = 0, to = Infinity) {
      const panels = (ch.L.story && ch.L.story.panels) || [];
      const right = new Set((ch.L.story && ch.L.story.right) || []);
      panels.forEach((p, k) => {
        if (k < from || k >= to) return;
        const lines = p.lines || [];
        add(ch, "story", `Story ${k + 1}`, Math.max(1, lines.length), (ctx) => `<article class="pv-slide pv-story">
            ${pic(p.image, false, " pv-story-pic")}
            <div class="pv-text">${kicker(`Story ${k + 1} / ${panels.length}`, "Truyện")}
              <ol class="pv-said">${lines.map(([who, en, viText], j) => (j > ctx.f ? "" : `<li class="${right.has(who) ? "is-right" : ""}${j === ctx.f && ctx.fresh ? " is-new" : ""}">
                <span class="pv-who">${esc(who)}</span><span class="pv-bubble">${esc(nice(en))}</span>${vi(viText)}</li>`)).join("")}</ol></div>
          </article>`, (f) => (lines[f] ? lines[f][1] : ""));
      });
    }

    /* the whole story on one slide, once its parts are done: every panel with its lines on the picture.
       Step 0 shows it all; each next step lights one panel and reads it. */
    function storyAllSlide(ch) {
      const S = ch.L && ch.L.story, panels = (S && S.panels) || [];
      if (panels.length < 2) return;
      const right = new Set(S.right || []);
      const t = tap((arg) => { redraw(Number(arg)); });
      add(ch, "story", "The whole story", panels.length + 1, (ctx) => `<article class="pv-slide pv-storyall" data-n="${panels.length}">
          <ol class="pv-storyall-grid">${panels.map((p, k) => `<li class="${ctx.f === k + 1 ? "is-here" : ctx.f > 0 ? "is-dim" : ""}${ctx.f === k + 1 && ctx.fresh ? " is-new" : ""}"${ctx.f === k + 1 ? "" : t(k + 1)}>
            ${p.image ? `<img src="${esc(p.image)}" alt="">` : ""}<span class="pv-storyall-num">${k + 1}</span>
            <ol class="pv-storyall-lines">${(p.lines || []).map(([who, en]) => `<li class="${right.has(who) ? "is-right" : ""}"><b>${esc(who)}</b> ${esc(nice(en))}</li>`).join("")}</ol></li>`).join("")}</ol>
        </article>`, (f) => (f === 0 ? S.title || "" : ((panels[f - 1] && panels[f - 1].lines) || []).map((l) => l[1]).join(" ")));
    }

    function grammarIntro(ch) {
      const steps = (ch.L.grammar && ch.L.grammar.steps) || [];
      const sum = ch.sum;
      add(ch, "grammar", "Grammar", 1, () => `<article class="pv-slide pv-gintro">
          ${kicker("Grammar", "Ngữ pháp")}
          ${sum ? `<p class="pv-gintro-key">${esc(nice(sum.cue))} <span>${esc(nice(sum.reply))}</span></p>` : ""}
          <ol class="pv-gsteps">${steps.map((g) => `<li><b>${esc(nice(g.title))}</b>${vi(g.titleVi, "pv-gsteps-vi")}</li>`).join("")}</ol>
        </article>`, () => (sum ? `${sum.cue} ${sum.reply}` : ""));
    }

    function grammarSlide(ch, sl, stepNo, of) {
      const isAsk = !!sl.ask;
      const name = `Step ${stepNo}`;
      const label = sl.hot ? `${name}: ${sl.piece}` : sl.whole ? `${name}: whole sentence` : isAsk ? `${name}: your turn` : name;
      add(ch, "grammar", label, isAsk ? 2 : 1, (ctx) => {
        const art = sl.images && sl.images.length ? pics(sl.images) : sl.image ? pic(sl.image, sl.fit) : "";
        const words = [
          isAsk ? kicker("Your turn", "Đến lượt em") : "",
          sl.top ? `<p class="pv-topline">${esc(nice(sl.top))}</p>` : "",
          sl.pair ? `<p class="pv-line pv-pair"><span class="pv-chip b-who">${esc(nice(sl.pair[0]))}</span><span class="pv-mark">${sl.mark === "→" ? MARK.arrow : esc(sl.mark || "=")}</span><span class="pv-chip b-plain">${esc(nice(sl.pair[1]))}</span></p>` : "",
          sl.line ? chips(sl.line, sl.slot === "line2" && sl.hot ? { from: 999 } : sl.hot ? { from: sl.from, hot: true } : {}) : "",
          sl.line2 ? chips(sl.line2, sl.slot === "line2" && sl.hot ? { from: sl.from, hot: true } : {}) : "",
          sl.hot && sl.means ? `<p class="pv-means"><b>${esc(nice(sl.piece))}</b><span class="pv-mark">=</span><span lang="vi">${esc(sl.means)}</span></p>` : "",
          sl.bad ? `<p class="pv-bad"><span class="pv-no">${ICON.cross}</span><s>${esc(nice(sl.bad))}</s></p>` : "",
          isAsk ? chips(sl.ask.q) : "",
          sl.vi ? vi(sl.vi) : "",
          isAsk ? at(ctx, 1, `<div class="pv-answer">${chips(sl.ask.a)}${vi(sl.aVi)}</div>`) : "",
        ].join("");
        return `<article class="pv-slide pv-gram${art ? "" : " no-pic"}${sl.hot ? " is-build" : ""}" data-step="${stepNo}/${of}">${art}<div class="pv-text">${words}</div></article>`;
      }, (f) => K.slides.spoken(sl, isAsk && f === 1));
    }

    function oopsSlide(ch) {
      const oo = ch.L.oops;
      if (!oo || !oo.right) return;
      if (!oo.wrong) {
        const panels = (ch.L.story && ch.L.story.panels) || [];
        const img = oo.image || (panels.length ? panels[panels.length - 1].image : "");
        add(ch, "grammar", "Remember", 2, (ctx) => `<article class="pv-slide pv-gram${img ? "" : " no-pic"}">${pic(img)}<div class="pv-text">${kicker("Remember", "Ghi nhớ")}
            <p class="pv-right">${esc(nice(oo.right))}</p>${vi(oo.rightVi)}
            ${at(ctx, 1, `<div class="pv-more"><p class="pv-tip">${esc(nice(oo.tip))}</p>${vi(oo.tipVi)}</div>`)}</div></article>`,
        (f) => (f === 1 ? oo.tip : oo.right));
        return;
      }
      add(ch, "grammar", "Watch out", 2, (ctx) => `<article class="pv-slide pv-gram no-pic"><div class="pv-text">${kicker("Watch out", "Cẩn thận")}
          <p class="pv-bad pv-bad-big"><span class="pv-no">${ICON.cross}</span><s>${esc(nice(oo.wrong))}</s></p>
          ${at(ctx, 1, `<div class="pv-more"><p class="pv-right"><span class="pv-yes">${ICON.check}</span>${esc(nice(oo.right))}</p><p class="pv-tip">${esc(nice(oo.tip))}</p>${vi(oo.tipVi)}</div>`)}</div></article>`,
      (f) => (f === 1 ? oo.right : ""));
    }

    /* a question from the bank, asked to the class: the answer shows on the next step */
    const GAP = /_{2,}(?:\s+_{2,})*/;
    function quizSlide(ch, q) {
      if (!q) return;
      let prompt = String(q.prompt || ""), how = "", howVi = "";
      if (q.mode === "tf") { prompt = prompt.replace(/^True or False:\s*/i, ""); how = "True or false?"; howVi = "Đúng hay sai?"; }
      else if (q.mode === "scramble") { how = prompt; howVi = "Sắp xếp các từ thành câu."; prompt = ""; }
      else {
        const m = /^((?:Complete|Write|Reply to)[^:.?]*)[:.]\s*(\S.*)$/i.exec(prompt);
        if (m) { how = `${m[1]}:`; howVi = "Hoàn thành câu."; prompt = m[2]; }
      }
      const tiles = q.mode === "mc" ? shuffle(q.options || [q.answer]) : q.mode === "tf" ? ["True", "False"] : null;
      let mixed = q.mode === "scramble" ? shuffle(q.words || String(q.answer).split(" ")) : null;
      const built = q.words || String(q.answer).split(" ");
      if (mixed && mixed.join(" ") === built.join(" ")) mixed = [...built].reverse();
      const hasGap = q.mode === "blank" && GAP.test(prompt);
      const missed = new Set(), answer = tiles && tap((arg) => { if (K.norm(tiles[arg]) === K.norm(q.answer)) { missed.clear(); next(); } else { missed.add(Number(arg)); redraw(); } });
      const words = mixed && wordTiles();
      add(ch, "check", "Quick check", 2, (ctx) => {
        const open = ctx.f >= 1, fresh = open && ctx.fresh ? " is-new" : "";
        let body = "";
        if (tiles) {
          body = `<ol class="pv-options${tiles.length > 3 ? " is-four" : ""}"${open ? "" : " data-hold"}>${tiles.map((t, k) => {
            const right = K.norm(t) === K.norm(q.answer);
            return `<li class="${open ? (right ? `is-right${fresh}` : "is-dim") : missed.has(k) ? "is-miss" : ""}"${open || missed.has(k) ? "" : answer(k)}><span class="pv-letter">${"ABCD"[k] || ""}</span><span>${esc(nice(t))}</span>${open && right ? `<span class="pv-tick">${ICON.check}</span>` : ""}</li>`;
          }).join("")}</ol>`;
        } else if (mixed) {
          body = open
            ? `<p class="pv-line pv-built${fresh}">${built.map((w) => `<span class="pv-chip b-plain">${esc(nice(w))}</span>`).join("")}</p>`
            : words("q", mixed, built, 3);
        } else if (!hasGap && open) body = `<p class="pv-reply${fresh}">${esc(nice(q.answer))}</p>`;
        const shown = hasGap
          ? esc(nice(prompt)).replace(GAP, open ? `<span class="pv-fill${fresh}">${esc(nice(q.answer))}</span>` : `<span class="pv-gap" aria-label="blank"></span>`)
          : esc(nice(prompt));
        return `<article class="pv-slide pv-quiz${q.image ? "" : " no-pic"}">${q.image ? pic(q.image) : ""}
          <div class="pv-text">${kicker("Quick check", "Kiểm tra nhanh")}
            ${how ? `<p class="pv-how">${esc(nice(how))} <span lang="vi">${esc(howVi)}</span></p>` : ""}
            ${q.passage ? `<p class="pv-passage">${esc(nice(q.passage))}</p>` : ""}
            ${prompt ? `<p class="pv-prompt">${shown}</p>` : ""}
            ${body}
          </div></article>`;
      }, (f) => (f === 1 ? (q.mode === "tf" ? q.answer : K.spoken(q)) : ""));
    }

    function recapSlide(ch, s, k) {
      const c = CHAPTERS[k];
      add(ch, "recap", chapterName(c), 3, (ctx) => `<article class="pv-slide pv-recap" data-tint="${esc(c.tint)}">
          <div class="pv-recap-head"><span class="pv-cover-num">${k + 1}</span><div><p class="pv-recap-name">${esc(nice(c.title))}</p>${vi(s.lessonVi)}</div></div>
          <div class="pv-talk">
            <p class="pv-bubble pv-bubble-q">${esc(nice(s.cue))}</p>${vi(s.cueVi)}
            ${at(ctx, 1, `<div class="pv-bubble-wrap"><p class="pv-bubble pv-bubble-a">${esc(nice(s.reply))}</p>${vi(s.replyVi)}</div>`)}
          </div>
          ${at(ctx, 2, `<div class="pv-more pv-key"><p>${esc(nice(s.key))}</p>${vi(s.keyVi)}</div>`)}
        </article>`, (f) => (f === 0 ? s.cue : f === 1 ? s.reply : ""));
    }

    function endSlide(ch) {
      add(ch, "end", "The end", 1, () => `<article class="pv-slide pv-end">
          ${GUIDE.image ? `<img class="pv-end-guide" src="${esc(GUIDE.image)}" alt="${esc(GUIDE.alt || GUIDE.name || "")}">` : ""}
          <div class="pv-text"><p class="pv-big">${esc(nice(o.end))}</p>${vi(o.endVi, "pv-vi pv-vi-big")}
            <div class="pv-end-go"><button class="pv-btn pv-btn-main" type="button" data-go="0">Start again</button>
              <a class="pv-btn pv-btn-plain" href="index.html#games">Play the review games</a>
              <a class="pv-btn pv-btn-plain" href="index.html">Back to ${esc(nice(o.home))}</a></div></div>
        </article>`, () => o.end);
    }

    /* all the words on one slide: each step lights the next one and names it */
    function boardSlide(ch, list) {
      const pics = list.filter((w) => w.image);
      if (!pics.length) return;
      const wide = pics.length <= 3 ? pics.length : pics.length <= 4 ? 2 : 3;
      const order = pics.map((_, j) => j), look = { f: -1, j: 0 };
      const t = tap((arg) => { const j = Number(arg); if (bring(order, j, pos.f)) next(); else { look.f = pos.f; look.j = j; redraw(); } });
      add(ch, "words", "All the words", pics.length + 1, (ctx) => {
        if (look.f !== ctx.f) look.f = -1;
        const k = ctx.f - 1, now = look.f >= 0 ? look.j : order[k], w = pics[now];
        return `<article class="pv-slide pv-board">
          ${hold(gridOpen(pics, wide))}${pics.map((p, j) => `<li class="${tileCls(p)}${ctx.f && j === now ? " is-lit" : ""}${order.indexOf(j) <= k && j !== now ? " is-done" : ""}"${ctx.f && j === now ? "" : t(j)}><img src="${esc(p.image)}" alt="">${order.indexOf(j) <= k ? `<span class="pv-tile-name">${esc(nice(p.word))}</span>` : ""}</li>`).join("")}</ul>
          <div class="pv-text">${ctx.f === 0
            ? `<p class="pv-counter">${pics.length} <span>${unitWord(pics, pics.length)}</span></p><p class="pv-ask">${esc(nice(ch.ask[0]))}</p>${vi(ch.ask[1])}`
            : `<p class="pv-counter">${k + 1} <span>/ ${pics.length}</span></p><p class="pv-big${sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</p>${vi(w.vi, "pv-vi pv-vi-big")}${w.model ? `<p class="pv-example">${esc(nice(w.model))}</p>` : ""}`}</div>
        </article>`;
      }, (f) => { const w = f > 0 && pics[look.f === f ? look.j : order[f - 1]]; return w ? [w.word, w.model].filter(Boolean).join(". ") : ""; });
    }

    /* guess from a peek: a small spotlight on the picture, then the whole picture and its name */
    function peekSlide(ch, list) {
      const order = shuffle(list.filter((w) => w.image)).slice(0, 4);
      if (!order.length) return;
      const spots = order.map(() => [30 + Math.round(rand() * 40), 28 + Math.round(rand() * 40)]);
      add(ch, "check", "Peek", order.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = order[k], [x, y] = spots[k];
        return `<article class="pv-slide pv-peek">
          <figure class="pv-peek-pic${open ? " is-open" : ""}" style="--x:${x}%;--y:${y}%"><img src="${esc(w.image)}" alt=""></figure>
          <div class="pv-text">${kicker(`Peek ${k + 1} / ${order.length}`, "Nhìn hé")}
            ${open ? `<p class="pv-big${sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</p>${vi(w.vi, "pv-vi pv-vi-big")}`
              : `<p class="pv-ask">${esc(nice(ch.ask[0]))}</p>${vi(ch.ask[1])}`}</div>
        </article>`;
      }, (f) => (f % 2 ? order[Math.floor(f / 2)].word : ""));
    }

    /* point and ask in the lesson's own scene (builder.scene, options with spot [x, y, w, h] in %):
       a ring lands on one place, the class asks, the next step answers */
    function sceneSlide(ch) {
      const B = ch.L && ch.L.builder;
      if (!B || !B.scene || !B.pickers || !B.pickers[0]) return;
      const rows = B.rows || [];
      const list = B.pickers[0].options.map((p, i) => {
        const pick = p.pick || [i];
        const row = rows.find((r) => r.pick && pick.every((v, j) => r.pick[j] === v) && r.pick.slice(pick.length).every((v) => v === 0));
        return { p, row };
      }).filter((x) => x.p.spot && x.row);
      if (!list.length) return;
      const order = shuffle(list).slice(0, 6), label = o.scene || ["Look and ask", "Nhìn và hỏi"];
      add(ch, "check", label[0], order.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, x = order[k];
        return `<article class="pv-slide pv-scenes">
          <figure class="pv-scene"><img src="${esc(B.scene)}" alt="">${order.map((y, j) => { const [cx, cy, w, h] = y.p.spot;
            return `<span class="pv-spot${j === k ? " is-on" : ""}${j < k ? " is-done" : ""}" style="left:${cx - w / 2}%;top:${cy - h / 2}%;width:${w}%;height:${h}%"></span>`; }).join("")}</figure>
          <div class="pv-text">${kicker(`${label[0]} ${k + 1} / ${order.length}`, label[1])}
            ${chips(x.row.q)}${vi(x.row.qVi)}
            ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${chips(x.row.a)}${vi(x.row.aVi)}</div>` : ""}</div>
        </article>`;
      }, (f) => { const x = order[Math.floor(f / 2)]; return K.sentence(f % 2 ? x.row.a : x.row.q); });
    }

    /* ---------- more ways to practise and play: every unit picks its own mix ---------- */
    /* the words a piece works on: the lesson's own, or every lesson's in the big review */
    const wordsOf = (ch) => (ch.big ? CHAPTERS.filter((c) => !c.big).flatMap((c) => c.words) : ch.words || []).filter((w) => w.image);
    const uniq = (list) => list.filter((w, k) => list.findIndex((x) => x.image === w.image) === k);
    const otherWords = (ch) => uniq(CHAPTERS.filter((c) => !c.big && c !== ch).flatMap((c) => c.words || []).filter((w) => w.image));
    const nameTag = (w, fresh) => `<span class="pv-tile-name${sizeOf(w.word)}${fresh ? " is-new" : ""}">${esc(nice(w.word))}</span>`;
    const roundHead = (en, viText, k, n, call, callVi, fresh) => `<div class="pv-check-head">${kicker(n > 1 ? `${en} ${k + 1} / ${n}` : en, viText)}
      ${call ? `<p class="pv-call${fresh ? " is-new" : ""}">${esc(call)}</p>${vi(callVi)}` : ""}</div>`;

    /* yes or no: a picture and a word; is it the right word? */
    function yesnoSlide(ch) {
      const list = uniq(wordsOf(ch));
      if (list.length < 2) return;
      const order = shuffle(list).slice(0, 5);
      const rounds = order.map((w, k) => {
        const right = k % 2 === 0 ? rand() < 0.6 : rand() < 0.4;
        const other = shuffle(list.filter((x) => x !== w))[0];
        return { w, said: right ? w : other, right };
      });
      const M = misses(), t = tap((arg) => { const k = Math.floor(pos.f / 2); if ((arg === "yes") === rounds[k].right) { M.clear(k); next(); } else M.add(k, arg); });
      add(ch, "check", "Yes or no?", rounds.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
        return `<article class="pv-slide pv-yesno">
          ${pic(r.w.image, r.w.fit)}
          <div class="pv-text">${kicker(`Yes or no? ${k + 1} / ${rounds.length}`, "Đúng hay sai?")}
            <p class="pv-big${sizeOf(r.said.word)}">${esc(cap(nice(r.said.word)))}?</p>
            ${open ? `<p class="pv-verdict ${r.right ? "is-yes" : "is-no"}${ctx.fresh ? " is-new" : ""}"><span>${r.right ? ICON.check : ICON.cross}</span>${r.right ? "Yes!" : `No! ${esc(cap(nice(r.w.word)))}.`}</p>${vi(r.right ? "Đúng rồi!" : `Sai! Đây là “${r.w.vi}”.`)}` : `<div class="pv-yn" data-hold>${[["yes", "Yes", ICON.check], ["no", "No", ICON.cross]].map(([v, en, ic]) => `<span class="pv-yn-b is-${v}${M.of(k).has(v) ? " is-miss" : ""}"${M.of(k).has(v) ? "" : t(v)}>${ic}${en}</span>`).join("")}</div>${vi(M.of(k).size ? TRY[1] : "Đúng hay sai?")}`}</div>
        </article>`;
      }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? (r.right ? `Yes! ${r.w.word}.` : `No! ${r.w.word}.`) : `${r.said.word}? Yes or no?`; });
    }

    /* odd one out: three from this lesson and one from another */
    function oddSlide(ch) {
      const mine = uniq(wordsOf(ch)), others = otherWords(ch);
      if (ch.big || mine.length < 3 || !others.length) return;
      const rounds = Array.from({ length: Math.min(3, Math.floor(mine.length / 3) + 1) }, () => {
        const odd = shuffle(others)[0];
        return shuffle([...shuffle(mine).slice(0, 3), odd]).map((w) => ({ w, odd: w === odd }));
      });
      const M = misses(), t = tap((arg) => { const k = Math.floor(pos.f / 2); if (rounds[k][arg].odd) { M.clear(k); next(); } else M.add(k, arg); });
      add(ch, "check", "Odd one out", rounds.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
        return `<article class="pv-slide pv-odd">
          ${roundHead("Odd one out", "Hình nào khác nhóm?", k, rounds.length, !open && M.of(k).size ? TRY[0] : "Which one is different?", !open && M.of(k).size ? TRY[1] : "Hình nào không cùng nhóm?", false)}
          ${open ? gridOpen(r.map((x) => x.w), 4) : hold(gridOpen(r.map((x) => x.w), 4))}${r.map((x, j) => `<li class="${tileCls(x.w)}${open ? (x.odd ? " is-odd" : " is-done") : M.of(k).has(String(j)) ? " is-miss" : ""}"${open || M.of(k).has(String(j)) ? "" : t(j)}><img src="${esc(x.w.image)}" alt="">${open ? nameTag(x.w, x.odd && ctx.fresh) : ""}${open && x.odd ? `<span class="pv-odd-mark">${ICON.cross}</span>` : ""}</li>`).join("")}</ul>
        </article>`;
      }, (f) => (f % 2 ? rounds[Math.floor(f / 2)].find((x) => x.odd).w.word : "Which one is different?"));
    }

    /* match: pictures with letters, words with numbers; each step joins one pair */
    function matchSlide(ch) {
      const list = shuffle(uniq(wordsOf(ch))).slice(0, 5);
      if (list.length < 3) return;
      const words = shuffle(list), rows = [...words], L = "ABCDE";   /* words: the order they are joined; rows: how they stand */
      const sel = { word: -1, pic: -1, bad: false };
      const t = tap((arg) => {
        const [side, j] = arg.split(":");
        sel[side] = sel[side] === Number(j) ? -1 : Number(j); sel.bad = false;
        if (sel.word < 0 || sel.pic < 0) { redraw(); return; }
        const w = rows[sel.word], ok = list[sel.pic] === w;
        sel.word = sel.pic = -1;
        if (ok) { bring(words, w, pos.f); next(); } else { sel.bad = true; redraw(); }
      });
      add(ch, "check", "Match", list.length + 1, (ctx) => `<article class="pv-slide pv-match">
          ${roundHead("Match", "Nối hình với từ", 0, 1, sel.bad ? TRY[0] : "Which picture?", sel.bad ? TRY[1] : "Từ nào đi với hình nào?", false)}
          ${hold(gridOpen(list, list.length))}${list.map((w, k) => { const done = words.indexOf(w) < ctx.f, lit = words.indexOf(w) === ctx.f - 1;
            return `<li class="${tileCls(w)}${lit ? " is-lit" : ""}${done && !lit ? " is-done" : ""}${!done && sel.pic === k ? " is-sel" : ""}"${done ? "" : t(`pic:${k}`)}><span class="pv-letter">${L[k]}</span><img src="${esc(w.image)}" alt=""></li>`; }).join("")}</ul>
          <ol class="pv-match-words" data-hold>${rows.map((w, r) => { const j = words.indexOf(w); return `<li class="${j < ctx.f ? "is-done" : ""}${j === ctx.f - 1 ? " is-now" : ""}${sel.word === r ? " is-sel" : ""}"${j < ctx.f ? "" : t(`word:${r}`)}><span class="pv-num">${r + 1}</span>${esc(nice(w.word))}${j < ctx.f ? `<b class="pv-letter${j === ctx.f - 1 && ctx.fresh ? " is-new" : ""}">${L[list.indexOf(w)]}</b>` : ""}</li>`; }).join("")}</ol>
        </article>`, (f) => (f > 0 ? words[f - 1].word : ""));
    }

    /* put the words in order: the grammar's own example sentences, mixed up */
    function orderSlide(ch) {
      const steps = (ch.L && ch.L.grammar && ch.L.grammar.steps) || [];
      const all = (ch.big ? CHAPTERS.filter((c) => !c.big).flatMap((c) => (c.L.grammar && c.L.grammar.steps) || []) : steps).flatMap((g) => g.examples || []);
      const pool = shuffle(all.filter(([en]) => String(en).split(" ").length >= 3)).slice(0, 4);
      if (!pool.length) return;
      const rounds = pool.map(([en, viText]) => { const built = String(en).split(" "); let mixed = shuffle(built); if (mixed.join(" ") === built.join(" ")) mixed = [...built].reverse(); return { built, mixed, en, viText }; });
      const words = wordTiles();
      add(ch, "check", "Make a sentence", rounds.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
        return `<article class="pv-slide pv-order no-pic"><div class="pv-text">
          ${kicker(`Make a sentence ${k + 1} / ${rounds.length}`, "Sắp xếp thành câu")}
          ${open ? `<p class="pv-line pv-built${ctx.fresh ? " is-new" : ""}">${r.built.map((w) => `<span class="pv-chip b-plain">${esc(nice(w))}</span>`).join("")}</p>${vi(r.viText)}`
            : `<div class="pv-build">${words(k, r.mixed, r.built, 4)}</div>`}
        </div></article>`;
      }, (f) => (f % 2 ? rounds[Math.floor(f / 2)].en : ""));
    }

    /* ask and answer: the grammar's questions as a chat, the answer on the next step */
    function chatSlide(ch) {
      const lessons = ch.big ? CHAPTERS.filter((c) => !c.big).map((c) => c.L) : [ch.L];
      const pairs = shuffle(lessons.flatMap((L) => K.slides.of(L.id).filter((sl) => sl.ask && !sl.hot))).slice(0, 5);
      if (!pairs.length) return;
      add(ch, "check", "Ask and answer", pairs.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1;
        const shown = pairs.slice(Math.max(0, k - 1), k + 1);
        return `<article class="pv-slide pv-chat no-pic"><div class="pv-text">
          ${kicker(`Ask and answer ${k + 1} / ${pairs.length}`, "Hỏi và trả lời")}
          <ol class="pv-chat-list">${shown.map((sl, j) => { const now = j === shown.length - 1, img = sl.image || (sl.images && sl.images[0]);
            return `<li class="${now ? "is-now" : "is-old"}">${img ? `<img class="pv-chat-pic" src="${esc(img)}" alt="">` : ""}
              <div class="pv-bubble pv-bubble-q${now && ctx.f % 2 === 0 && ctx.fresh ? " is-new" : ""}">${chips(sl.ask.q)}</div>
              ${!now || open ? `<div class="pv-bubble pv-bubble-a${now && ctx.fresh ? " is-new" : ""}">${chips(sl.ask.a)}${now ? vi(sl.aVi) : ""}</div>` : ""}</li>`; }).join("")}</ol>
        </div></article>`;
      }, (f) => { const sl = pairs[Math.floor(f / 2)]; return K.sentence(f % 2 ? sl.ask.a : sl.ask.q); });
    }

    /* flash: the picture shows for a blink, who saw it? */
    function flashSlide(ch) {
      const order = shuffle(uniq(wordsOf(ch))).slice(0, 6);
      if (!order.length) return;
      let again = false;
      const t = tap(() => { again = true; redraw(); again = false; });
      add(ch, "check", "Flash", order.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = order[k];
        return `<article class="pv-slide pv-flash">
          ${pic(w.image, w.fit, open ? "" : ctx.fresh || again || ctx.f === 0 ? " is-flash" : " is-flashed")}
          <div class="pv-text">${kicker(`Flash ${k + 1} / ${order.length}`, "Nhìn nhanh")}
            ${open ? `<p class="pv-big${sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</p>${vi(w.vi, "pv-vi pv-vi-big")}`
              : `<p class="pv-ask">Quick! What did you see?</p>${vi("Nhanh nào! Em vừa thấy gì?")}<span class="pv-btn pv-btn-main"${t("")}>Show it again <span lang="vi">Xem lại</span></span>`}</div>
        </article>`;
      }, (f) => (f % 2 ? order[Math.floor(f / 2)].word : ""));
    }

    /* mystery boxes: numbered boxes, each opens on a picture, then its name */
    function mysterySlide(ch) {
      const list = shuffle(uniq(wordsOf(ch))).slice(0, 9);
      if (list.length < 2) return;
      const order = shuffle(list.map((_, k) => k));
      /* a tap opens that very box; with a box still open, it gets its name first. A tap on the open box names it. */
      const t = tap((arg) => {
        const k = Number(arg), opened = Math.ceil(pos.f / 2);
        if (k === order[opened - 1]) { next(); return; }
        if (!bring(order, k, opened)) return;
        if (pos.f % 2) pos.f += 1;
        next();
      });
      add(ch, "check", "Mystery boxes", list.length * 2 + 1, (ctx) => {
        const opened = Math.ceil(ctx.f / 2), named = Math.floor(ctx.f / 2), now = ctx.f > 0 ? order[opened - 1] : -1;
        return `<article class="pv-slide pv-mystery">
          ${roundHead("Mystery boxes", "Hộp bí ẩn", 0, 1, ctx.f === 0 ? "Pick a box!" : ctx.f % 2 ? "What’s in the box?" : "Pick a box!", ctx.f === 0 || ctx.f % 2 === 0 ? "Chọn một hộp!" : "Trong hộp có gì?", ctx.fresh)}
          ${ctx.f < list.length * 2 ? hold(gridOpen(list, list.length <= 4 ? list.length : 3)) : gridOpen(list, list.length <= 4 ? list.length : 3)}${list.map((w, k) => { const at0 = order.indexOf(k), open = at0 < opened, isNow = k === now, hasName = at0 < named;
            return `<li class="${tileCls(w)} pv-box${open ? " is-open" : ""}${isNow ? " is-lit" : ""}"${!open || (isNow && !hasName) ? t(k, open ? "Name it" : `Open box ${k + 1}`) : ""}>${open ? `<img src="${esc(w.image)}" alt="">` : `<span class="pv-box-lid">${ICON.box}<b>${k + 1}</b></span>`}${hasName ? nameTag(w, isNow && ctx.fresh) : ""}</li>`; }).join("")}</ul>
        </article>`;
      }, (f) => (f > 0 && f % 2 === 0 ? list[order[f / 2 - 1]].word : ""));
    }

    /* guess the word: the letters come one by one, then the picture */
    function guessSlide(ch, variant) {
      const order = shuffle(uniq(wordsOf(ch)).filter((w) => /^[A-Za-z’' ]{3,}$/.test(nice(w.word)))).slice(0, 3);
      if (!order.length) return;
      const plan = order.map((w) => { const t = String(nice(w.word)); const idx = shuffle([...t].map((c, j) => (/[A-Za-z]/.test(c) && j > 0 ? j : -1)).filter((j) => j >= 0)); return { w, t, idx }; });
      if (variant === "pick") { guessPick(ch, plan); return; }
      add(ch, "check", "Guess the word", plan.length * 4, (ctx) => {
        const k = Math.floor(ctx.f / 4), s = ctx.f % 4, r = plan[k];
        const id = `${ch.id}-step-${k}`, st = GUESS[id] || (GUESS[id] = { boxes: new Set(), keys: new Set() });
        const show = new Set(s === 0 ? [] : s === 1 ? [0] : s === 2 ? [0, ...r.idx.slice(0, Math.ceil(r.idx.length / 2))] : [...r.t].map((_, j) => j));
        st.boxes.forEach((j) => show.add(j));
        return `<article class="pv-slide pv-guess" data-guess="${esc(id)}">
          ${s === 3 ? pic(r.w.image, r.w.fit) : `<figure class="pv-pic pv-guess-q" aria-hidden="true"><span>?</span></figure>`}
          <div class="pv-text">${kicker(`Guess the word ${k + 1} / ${plan.length}`, "Đoán từ")}
            <p class="pv-letters">${[...r.t].map((c, j) => (c === " " ? `<span class="pv-space"></span>` : show.has(j) ? `<span class="pv-letterbox is-shown">${esc(c)}</span>`
              : `<button type="button" class="pv-letterbox" data-guess-box="${j}" data-c="${esc(c)}" aria-label="Show letter ${j + 1}"></button>`)).join("")}</p>
            ${s === 3 ? vi(r.w.vi, "pv-vi pv-vi-big") : `<p class="pv-ask">${r.t.replace(/ /g, "").length} letters. Guess!</p>${vi("Đoán xem là từ gì!")}`}</div>
        </article>`;
      }, (f) => (f % 4 === 3 ? plan[Math.floor(f / 4)].w.word : ""));
    }

    /* guess:pick, the teacher's own way: the class calls out letters, the teacher taps them on the keyboard row
       (or taps a box) and only those letters appear; Next shows the whole word and its picture */
    const GUESS = {};
    function guessPick(ch, plan) {
      const keyOf = (c) => c.toLowerCase();
      const ABC = "abcdefghijklmnopqrstuvwxyz";
      add(ch, "check", "Guess the word", plan.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = plan[k], id = `${ch.id}-${k}`;
        const st = GUESS[id] || (GUESS[id] = { boxes: new Set(), keys: new Set() });
        const letters = new Set([...r.t].filter((c) => /[A-Za-z]/.test(c)).map(keyOf));
        const shown = (j) => open || st.boxes.has(j) || st.keys.has(keyOf(r.t[j]));
        return `<article class="pv-slide pv-guess is-pick" data-guess="${esc(id)}">
          ${open ? pic(r.w.image, r.w.fit) : `<figure class="pv-pic pv-guess-q" aria-hidden="true"><span>?</span></figure>`}
          <div class="pv-text">${kicker(`Guess the word ${k + 1} / ${plan.length}`, "Đoán từ")}
            <p class="pv-letters">${[...r.t].map((c, j) => (c === " " ? `<span class="pv-space"></span>`
              : open ? `<span class="pv-letterbox is-shown">${esc(c)}</span>`
              : `<button type="button" class="pv-letterbox${shown(j) ? " is-shown" : ""}" data-guess-box="${j}" data-c="${esc(c)}" aria-label="Show letter ${j + 1}">${shown(j) ? esc(c) : ""}</button>`)).join("")}</p>
            ${open ? vi(r.w.vi, "pv-vi pv-vi-big") : `<p class="pv-ask">${r.t.replace(/ /g, "").length} letters. Which letter?</p>${vi("Các em đoán chữ cái nào?")}
            <div class="pv-abc" role="group" aria-label="Show a letter">${[...ABC].map((c) => `<button type="button" data-guess-key="${c}" class="${st.keys.has(c) ? (letters.has(c) ? "is-hit" : "is-miss") : ""}"${st.keys.has(c) ? " disabled" : ""}>${c}</button>`).join("")}</div>`}</div>
        </article>`;
      }, (f) => (f % 2 ? plan[Math.floor(f / 2)].w.word : ""));
    }
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-guess-box], [data-guess-key]"), art = b && b.closest("[data-guess]");
      if (!art) return;
      const st = GUESS[art.dataset.guess];
      if (!st) return;
      const fill = (box) => { box.classList.add("is-shown"); box.textContent = box.dataset.c; };
      if (b.dataset.guessBox != null) { st.boxes.add(Number(b.dataset.guessBox)); fill(b); return; }
      const c = b.dataset.guessKey, hits = [...art.querySelectorAll("[data-guess-box]")].filter((x) => x.dataset.c.toLowerCase() === c);
      st.keys.add(c); b.disabled = true; b.classList.add(hits.length ? "is-hit" : "is-miss");
      hits.forEach(fill);
    });

    /* spin the wheel: it stops on a picture, the class says it */
    function spinSlide(ch) {
      const list = shuffle(uniq(wordsOf(ch))).slice(0, 8);
      if (list.length < 3) return;
      const n = list.length, seg = 360 / n, first = shuffle(list.map((_, k) => k)).slice(0, Math.min(4, n));
      /* where it stops is left to chance each time (the deck's own shuffle is the same every day); a tap on the wheel spins again */
      const picks = first.map(() => -1);
      const spinTo = (k) => {
        const was = picks[k], rest = list.map((_, j) => j).filter((j) => j !== was), fresh = rest.filter((j) => !picks.slice(0, k).includes(j)), free = fresh.length ? fresh : rest;
        picks[k] = free[Math.floor(Math.random() * free.length)];
        if (k + 1 < picks.length) spinTo(k + 1);
      };
      spinTo(0);
      const t = tap(() => { const k = Math.floor(pos.f / 2); if (pos.f % 2 && k < picks.length - 1) { next(); return; } spinTo(k); redraw(k * 2); });
      const turn = (k) => 1440 + (360 - picks[k] * seg);
      add(ch, "check", "Spin the wheel", picks.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[picks[k]], spin = ctx.f % 2 === 0;
        return `<article class="pv-slide pv-spin">
          <div class="pv-wheel-wrap"${t("", "Spin the wheel")}><span class="pv-wheel-pin" aria-hidden="true"></span>
            <ol class="pv-wheel${spin ? " is-spinning" : ""}" style="--n:${n};--turn:${turn(k)}deg">${list.map((x, j) => `<li style="--j:${j}" class="${j === picks[k] ? "is-pick" : ""}"><img src="${esc(x.image)}" alt=""></li>`).join("")}</ol></div>
          <div class="pv-text">${kicker(`Spin ${k + 1} / ${picks.length}`, "Vòng quay")}
            ${open ? `<p class="pv-big${sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</p>${vi(w.vi, "pv-vi pv-vi-big")}` : `<p class="pv-ask">Say it!</p>${vi("Nói tên hình được chọn!")}`}
            <p class="pv-tapnote">Tap the wheel to spin again. <span lang="vi">Chạm vòng quay để quay lại.</span></p></div>
        </article>`;
      }, (f) => (f % 2 ? list[picks[Math.floor(f / 2)]].word : ""));
    }

    /* two teams take turns; the teacher taps + for a right answer (the score lasts the whole show) */
    const SCORE = [0, 0];
    const TEAMS = o.teams || [["Team A", "Đội A"], ["Team B", "Đội B"]];
    const scoreBar = () => `<div class="pv-score">${TEAMS.map((t, j) => `<span class="pv-team" data-team="${j}"><b>${esc(t[0])}</b><span class="pv-points" data-points="${j}">${SCORE[j]}</span><button class="pv-plus is-less" type="button" data-score="${j}" data-by="-1" aria-label="Take one point from ${esc(t[0])}">−1</button><button class="pv-plus" type="button" data-score="${j}" aria-label="One point for ${esc(t[0])}">+1</button></span>`).join("")}</div>`;
    function teamsSlide(ch) {
      const order = shuffle(uniq(wordsOf(ch))).slice(0, 6);
      if (order.length < 2) return;
      add(ch, "check", "Team challenge", order.length * 2, (ctx) => {
        const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = order[k], t = TEAMS[k % 2];
        return `<article class="pv-slide pv-teams" data-turn="${k % 2}">
          ${scoreBar()}
          ${pic(w.image, w.fit)}
          <div class="pv-text">${kicker(`Team challenge ${k + 1} / ${order.length}`, "Thi đấu đội")}
            <p class="pv-call">${esc(t[0])}, ${esc(nice(ch.big ? "what’s this?" : ch.ask[0]).replace(/^./, (c) => c.toLowerCase()))}</p>${vi(`${t[1]} trả lời!`)}
            ${open ? `<p class="pv-big${sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${esc(nice(w.word))}</p>` : ""}</div>
        </article>`;
      }, (f) => (f % 2 ? order[Math.floor(f / 2)].word : ""));
    }

    /* grammar as a pattern: the formula on top, its examples row by row */
    const roleOf = (x) => { const t = K.plain(String(x)).toLowerCase().replace(/[.?!,]/g, "").trim();
      if (/^(what|where|who|how|when|why|which)\b/.test(t)) return "ask";
      if (/^(am|is|are|was|were|do|does|can|isn’t|isn't|aren’t|aren't|not)$/.test(t)) return "be";
      if (/^(i|you|he|she|it|we|they|my|your|his|her|yes|no)\b/.test(t)) return "who";
      return "key"; };
    /* the formula in coloured blocks. One rule: "this → that" stands on two lines with `then` between them.
       Several rules (a formula with line breaks): one line for each rule, with its arrow inside the line. */
    function formulaHtml(g, then) {
      const f = String(g.formula || "").trim(), many = /\n/.test(f);
      const blocks = (text) => text.split(/\s*\+\s*/).map((x, j) => `${j ? `<span class="pv-mark">+</span>` : ""}<span class="pv-chip b-${roleOf(x)}">${esc(nice(x))}</span>`).join("");
      return f.split(many ? /\s*\n\s*/ : /\s*→\s*/).map((l) => `<p class="pv-line pv-formula${many ? " is-rule" : ""}">${l.split(/\s*→\s*/).map(blocks).join(`<span class="pv-mark">→</span>`)}</p>`).join(many ? "" : then);
    }
    function patternSlide(ch, g, stepNo, of) {
      const ex = g.examples || [];
      const img = g.image || (g.images && g.images[0]) || "";
      add(ch, "grammar", `Step ${stepNo}: pattern`, ex.length + 1, (ctx) => `<article class="pv-slide pv-pattern${img ? "" : " no-pic"}" data-step="${stepNo}/${of}">
          ${img ? pic(img) : ""}
          <div class="pv-text">${kicker(`Step ${stepNo}`, g.titleVi || "Ngữ pháp")}
            <p class="pv-pattern-title">${esc(nice(g.title || ""))}</p>
            ${formulaHtml(g, "")}
            ${vi(g.vi)}
            <ol class="pv-examples">${ex.map(([en, viText], j) => (j < ctx.f ? `<li class="${j === ctx.f - 1 && ctx.fresh ? "is-new" : ""}"><span>${esc(nice(en))}</span>${vi(viText)}</li>` : "")).join("")}</ol>
          </div></article>`, (f) => (f === 0 ? "" : ex[f - 1][0]));
    }

    /* the general structure of each grammar step: the pattern in coloured blocks, then its arrows one per step
       (this → that, and why in Vietnamese), then a real sentence made with it. Content: grammar.steps[].arrows */
    function structureSlides(ch) {
      const steps = (ch.L && ch.L.grammar && ch.L.grammar.steps) || [];
      steps.forEach((g, k) => {
        const rows = g.arrows || [], ex = (g.examples || [])[0];
        if (!rows.length) return;
        add(ch, "grammar", `Step ${k + 1}: structure`, rows.length + 2, (ctx) => `<article class="pv-slide pv-struct" data-step="${k + 1}/${steps.length}">
            <div class="pv-text">${kicker(`Step ${k + 1} · General structure`, "Cấu trúc chung")}
              <p class="pv-pattern-title">${esc(nice(g.title || ""))}</p>${vi(g.titleVi)}
              ${formulaHtml(g, `<p class="ps-then" aria-hidden="true">${MARK.down}</p>`)}
              <ol class="ps-rows">${rows.map(([a, b, why], j) => (j < ctx.f ? `<li class="${j === ctx.f - 1 && ctx.fresh ? "is-new" : ""}">
                <span class="ps-n">${j + 1}</span><span class="ps-from">${esc(nice(a))}</span><span class="ps-arrow" aria-label="becomes">${MARK.arrow}</span><span class="ps-to">${esc(nice(b))}</span>
                <span class="ps-why" lang="vi">${esc(why || "")}</span></li>` : "")).join("")}</ol>
              ${ex ? at(ctx, rows.length + 1, `<p class="ps-example"><b>${esc(nice(ex[0]))}</b>${vi(ex[1])}</p>`) : ""}
            </div></article>`, (f) => (f === 0 ? g.title || "" : f <= rows.length ? rows[f - 1][1] : ex ? ex[0] : ""));
      });
    }

    function grammarSteps(ch, withChecks, style) {
      const steps = (ch.L.grammar && ch.L.grammar.steps) || [];
      const deck = K.slides.of(ch.L.id);
      const checks = withChecks ? lessonChecks(ch) : [];
      const S = Math.max(1, steps.length);
      for (let k = 0; k < S; k++) {
        if (style === "table" && steps[k]) patternSlide(ch, steps[k], k + 1, S);
        else deck.filter((sl) => (sl.step || 1) === k + 1 && (style !== "quick" || !sl.hot)).forEach((sl) => grammarSlide(ch, sl, k + 1, S));
        if (k === S - 1) oopsSlide(ch);
        (checks[k] || []).forEach((q) => quizSlide(ch, q));
      }
    }
    const lessonChecks = (ch) => (ch.checks || (ch.checks = checksFor(ch)));

    /* ---------- the running order: the unit's own (flow), or the plain one ---------- */
    const plainFlow = (ch) => (ch.big ? ["cover", "recap", "checks", "end"]
      : ch.talk ? ["cover", "words-a", "recall-a", "words-b", "recall", "story", "grammar"]
      : ["cover", "words-a", "find-a", "words-b", "missing", "story", "grammar"]);
    function flowFor(ch) {
      const f = o.flow;
      let list = null;
      if (typeof f === "function") list = f(ch.L || null, ch);
      else if (f) list = f[ch.id] || (ch.big ? f.big : f.default);
      return Array.isArray(list) && list.length ? list : plainFlow(ch);
    }
    /* ---------- the lesson's opening: what it covers (intro) and what the class will be able to do (goals) ----------
       intro   one slide: the first step names every part of the lesson in running order (words, story, grammar,
               the song or reading from the book, the games); each next step opens one part with its pictures.
               The parts come from the lesson's flow and its data, so a unit only adds "intro" to a flow.
               Option intro: { title: [en, vi], names: { kindName: [en, vi] } } names the unit's own slide kinds;
               book: { kindName: "song" | "chant" | "reading" | "listen" | "writing" } says which of the book's parts a kind
               shows, so the plan lists it where the flow runs it.
       goals   "Today I can …": the lesson's can-do lines, one per step, with empty checks that the unit review ticks.
               Option goals: { lessonId: [[en, vi], …] }; without it the lines come from the words and the grammar. */
    const PLAN_ICON = {
      words: svg('<rect x="3.5" y="5" width="11" height="14" rx="2"/><path d="M8 5V3.8a1.3 1.3 0 0 1 1.3-1.3h9.4a1.3 1.3 0 0 1 1.3 1.3v12.4a1.3 1.3 0 0 1-1.3 1.3H14.5"/><path d="M6.5 10h5M6.5 13.5h3.5"/>'),
      story: svg('<path d="M4 5.5h16v10H10l-4.5 3.5V15.5H4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
      grammar: svg('<rect x="2.5" y="8" width="6" height="8" rx="1.5"/><rect x="9.5" y="8" width="5" height="8" rx="1.5"/><rect x="15.5" y="8" width="6" height="8" rx="1.5"/>'),
      song: svg('<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),
      reading: svg('<path d="M12 6.5C9.5 4.8 6.5 4.5 3 5v13c3.5-.5 6.5-.2 9 1.5 2.5-1.7 5.5-2 9-1.5V5c-3.5-.5-6.5-.2-9 1.5z"/><path d="M12 6.5v13"/>'),
      listen: svg('<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="13" width="4.5" height="6.5" rx="1.5"/>'),
      writing: svg('<path d="M4 20l1.2-4.6L16.6 4a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M14.5 6l3.5 3.5"/>'),
      goals: svg('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.8 2.8L16.5 9"/>'),
      play: svg('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4"/><circle cx="16" cy="8" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="8" cy="16" r="1.4"/><circle cx="16" cy="16" r="1.4"/>'),
    };
    for (const k of Object.keys(PLAN_ICON)) if (OWN[`plan-${k}`] || OWN[k]) PLAN_ICON[k] = OWN[`plan-${k}`] || OWN[k];
    const PLAN_LABEL = {
      words: ["New words", "Từ mới"], phrases: ["New phrases", "Câu mới"], story: ["Story", "Truyện"], grammar: ["Grammar", "Ngữ pháp"],
      talk: ["Useful language", "Mẫu câu"], song: ["Song", "Bài hát"], chant: ["Chant", "Bài vè"], reading: ["Reading", "Bài đọc"],
      listen: ["Listening", "Bài nghe"], writing: ["Writing", "Bài viết"], play: ["Games", "Trò chơi"], goals: ["Today I can", "Hôm nay em sẽ"],
    };
    const GAME_NAME = {
      flash: ["Flash cards", "Thẻ chớp"], mystery: ["Mystery boxes", "Hộp bí ẩn"], spin: ["Spin the wheel", "Vòng quay"], teams: ["Team game", "Thi đấu đội"],
      guess: ["Guess the word", "Đoán từ"], odd: ["Odd one out", "Tìm từ khác loại"], match: ["Match", "Nối hình"], order: ["Put it in order", "Sắp xếp"],
      yesno: ["Yes or no?", "Có hay không?"], chat: ["Ask and answer", "Hỏi và đáp"], missing: ["What’s missing?", "Thiếu hình nào?"],
      recall: ["Remember the words", "Nhớ lại từ"], "recall-a": ["Remember the words", "Nhớ lại từ"], find: ["Find it", "Tìm hình"], "find-a": ["Find it", "Tìm hình"],
      checks: ["Quick questions", "Câu hỏi nhanh"], scene: ["Look and ask", "Nhìn và hỏi"],
    };
    const WORD_PIECES = new Set(["words", "words-a", "words-b", "board", "peek", "peek-a"]);
    const GRAMMAR_PIECES = new Set(["structure", "grammar", "grammar-intro", "grammar-steps"]);
    const INTRO = Object.assign({ title: ["Today’s plan", "Hôm nay mình học gì"], names: {} }, o.intro || {});
    const titleOf = (x) => (x && (x.title || x.name)) || "";
    /* words or phrases: by what the cards hold, not by the kind of lesson */
    const isPhrases = (W) => W.some((w) => String(w.word).length > 18 || (/[.?!]$/.test(String(w.word)) && !/^([A-Z]\.)+$/.test(String(w.word)))); /* P.E. is a word */
    const unitWord = (W, n) => (isPhrases(W) ? (n === 1 ? "phrase" : "phrases") : (n === 1 ? "word" : "words"));
    function planFor(ch) {
      const L = ch.L, items = [], seen = new Set();
      const push = (kind, item) => { if (!seen.has(kind)) { seen.add(kind); items.push(Object.assign({ kind }, item)); } };
      const W = (ch.words || []).filter((w) => !w.extra);
      const games = [];
      /* fromBook("song") adds that one part (a flow piece named in intro.book); fromBook() adds all the lesson has */
      const fromBook = (only) => {
        const push1 = (kind, item) => { if (!only || only === kind) push(kind, item); };
        if (L.song) push1("song", { label: PLAN_LABEL.song, main: titleOf(L.song), mainVi: L.song.titleVi, icon: "song" });
        else if (L.chant) push1("chant", { label: PLAN_LABEL.chant, main: L.chant.title || L.chant.en || "", mainVi: L.chant.titleVi || "", icon: "song", small: !L.chant.title });
        const read = L.reading || L.forum || L.letter || L.report;
        if (read) push1("reading", { label: PLAN_LABEL.reading, main: titleOf(read), mainVi: read.titleVi, icon: "reading" });
        const heard = L.listening || L.listen;
        if (heard) push1("listen", { label: PLAN_LABEL.listen, main: titleOf(heard), mainVi: heard.titleVi || "", image: (Array.isArray(heard) ? heard[0] && heard[0].image : heard.image) || "", icon: "listen" });
        if (L.writing) push1("writing", { label: PLAN_LABEL.writing, main: titleOf(L.writing), mainVi: L.writing.titleVi, icon: "writing" });
      };
      flowFor(ch).forEach((item) => {
        const name = String(item).split(":")[0];
        if ((WORD_PIECES.has(name) || (INTRO.words || []).includes(name)) && W.length) {
          const long = isPhrases(W);
          push("words", { label: long ? PLAN_LABEL.phrases : PLAN_LABEL.words, count: W.length, words: W.map((w) => w.word), long, icon: "words" });
        } else if (/^story/.test(name) && L.story) {
          const p = (L.story.panels || [])[0];
          push("story", { label: PLAN_LABEL.story, main: L.story.title || "", mainVi: L.story.titleVi || "", image: p && p.image, icon: "story" });
        } else if (GRAMMAR_PIECES.has(name) && L.grammar) {
          const G = L.grammar, steps = G.steps || [], g0 = steps[0] || {};
          const talk = G.kind === "talk";
          push("grammar", { label: talk ? PLAN_LABEL.talk : PLAN_LABEL.grammar, main: talk && /useful language/i.test(G.title || "") ? "" : G.title || "", mainVi: talk && /useful language/i.test(G.title || "") ? "" : G.titleVi || "",
            steps: steps.slice(0, 3).map((g) => [g.title, g.titleVi]), image: g0.image || (g0.images && g0.images[0]) || "", icon: "grammar" });
          fromBook();
        } else if (INTRO.book && INTRO.book[name]) {
          fromBook(INTRO.book[name]);
        } else if (GAME_NAME[name] || INTRO.names[name]) {
          games.push(INTRO.names[name] || GAME_NAME[name]);
        }
      });
      fromBook();
      const uniq = []; games.forEach((g) => { if (!uniq.some((u) => u[0] === g[0])) uniq.push(g); });
      if (uniq.length) items.push({ kind: "play", label: PLAN_LABEL.play, games: uniq.slice(0, 3), icon: "play" });
      /* five parts at most: the words, story, grammar and games stay; the book's extras give way */
      /* four parts at most, one per quarter of the screen: the book's extras give way first; with three, the last runs the full width */
      while (items.length > 4) { const k = items.findIndex((it) => ["writing", "listen", "reading", "chant", "song"].includes(it.kind)); if (k < 0) break; items.splice(k, 1); }
      while (items.length > 4) items.splice(items.length - 2, 1);
      /* one big picture for each quarter, none used twice */
      const used = new Set(), words = W.map((w) => w.image).filter(Boolean);
      const steps = (L.grammar && L.grammar.steps) || [], gslides = (L.grammar && L.grammar.slides) || [];
      const gPics = [...steps.flatMap((g) => [g.image, ...(g.images || [])]), ...gslides.flatMap((s) => [s.image, ...(s.images || [])])];
      const read = L.reading || L.forum || L.letter || L.report || {}, heard = L.listening || L.listen || [];
      const want = {
        words: [ch.stop, ...words], story: ((L.story && L.story.panels) || []).map((p) => p.image), grammar: gPics,
        reading: [read.image, ...((read.posts || []).map((p) => p.image))], listen: (Array.isArray(heard) ? heard : [heard]).map((h) => h && h.image),
        play: [...words].reverse(), goals: [GUIDE.image, U.hero && U.hero.image],
      };
      items.forEach((it) => {
        const list = [...(want[it.kind] || []), ...words, ch.stop, U.hero && U.hero.image].filter(Boolean);
        it.image = list.find((src) => !used.has(src)) || list[0] || "";
        used.add(it.image);
      });
      return items;
    }
    function planCard(it, k, ctx) {
      const open = ctx.f > k, isNew = open && ctx.f === k + 1 && ctx.fresh;
      const body = !open ? "" : [
        it.count ? `<p class="pv-quad-count"><b>${it.count}</b> ${esc(it.label[0].replace(/^New /, "").toLowerCase())}</p>` : "",
        it.words ? `<ul class="pv-quad-chips${it.long ? " is-long" : ""}${it.words.length > 8 ? " is-many" : ""}${it.long && it.words.length > 4 ? " is-pairs" : ""}">${it.words.map((w) => `<li>${esc(nice(w))}</li>`).join("")}</ul>` : "",
        it.main ? `<p class="pv-quad-main${it.small || String(it.main).length > 30 ? " is-long" : ""}">${esc(nice(it.main))}</p>${vi(it.mainVi, "pv-vi pv-quad-vi")}` : "",
        it.steps && it.steps.length ? `<ol class="pv-quad-steps${it.steps.length > 2 ? " is-run" : ""}">${it.steps.map(([en, v]) => `<li>${esc(nice(en))}${vi(v, "pv-quad-vi")}</li>`).join("")}</ol>` : "",
        it.games ? `<ul class="pv-quad-chips">${it.games.map(([en, v]) => `<li>${esc(en)} <span lang="vi">${esc(v)}</span></li>`).join("")}</ul>` : "",
        it.goals ? `<ul class="pv-quad-steps is-goals">${it.goals.map(([en, v]) => `<li>${esc(nice(en))}${vi(v, "pv-quad-vi")}</li>`).join("")}</ul>` : "",
      ].join("");
      return `<li class="pv-quad is-${esc(it.kind)}${open ? " is-open" : " is-shut"}${isNew ? " is-new" : ""}${ctx.f === k + 1 ? " is-here" : ""}" style="--i:${k}">
          ${it.image ? `<img class="pv-quad-pic" src="${esc(it.image)}" alt="">` : ""}<span class="pv-quad-shade" aria-hidden="true"></span>
          <div class="pv-quad-text"><p class="pv-quad-label"><span class="pv-plan-num">${k + 1}</span><span class="pv-plan-icon">${PLAN_ICON[it.icon] || ""}</span>
            <span>${esc(it.label[0])} <span lang="vi">${esc(it.label[1])}</span></span></p>${body}</div>
        </li>`;
    }
    /* the plan fills the screen: four quarters, each a picture with its part of the lesson written on it,
       and the lesson's name in the middle where they meet. Step 0 shows the four names; each Next opens one quarter. */
    function introSlide(ch) {
      if (ch.big) return;
      const items = planFor(ch);
      if (!items.length) return;
      add(ch, "intro", "Today’s plan", items.length + 1, (ctx) => `<article class="pv-slide pv-intro" data-n="${items.length}">
          <ol class="pv-quads">${items.map((it, k) => planCard(it, k, ctx)).join("")}</ol>
          <div class="pv-intro-badge"><span class="pv-intro-num">${esc(ch.id)}</span>
            <p class="pv-intro-title">${esc(INTRO.title[0])}</p>${vi(INTRO.title[1], "pv-intro-vi")}
            <p class="pv-intro-lesson">${esc(nice(ch.title))}</p></div>
        </article>`, (f) => {
        if (f === 0) return `${INTRO.title[0]}. ${nice(ch.title)}. ${items.map((it) => it.label[0]).join(", ")}.`;
        const it = items[f - 1];
        return [it.label[0], it.count ? `${it.count}` : "", it.words ? it.words.join(", ") : "", it.main || "", it.games ? it.games.map((g) => g[0]).join(", ") : "", it.goals ? it.goals.map((g) => g[0]).join(" ") : ""].filter(Boolean).join(". ");
      });
    }

    const GOALS_TITLE = o.goalsTitle || ["Today I can …", "Hôm nay em sẽ làm được …"];
    function goalsOf(c) {
      if (!c || c.big) return [];
      const own = o.goals && o.goals[c.id];
      if (Array.isArray(own) && own.length) return own;
      const W = (c.words || []).filter((w) => !w.extra), G = (c.L && c.L.grammar) || {};
      const out = [];
      if (W.length) out.push(isPhrases(W) ? [`I can say ${W.length} new phrases.`, `Em nói được ${W.length} câu mới.`] : [`I know ${W.length} new words.`, `Em biết ${W.length} từ mới.`]);
      /* a step titled like a skill ("Ask about a birthday") reads as a can-do line; otherwise name the grammar */
      const low = (t) => `${String(t).charAt(0).toLowerCase()}${String(t).slice(1)}`;
      const g = (G.steps || []).find((x) => /^(ask|say|give|tell|make|talk|describe|compare|read|write|explain|find|count|order|imagine|suggest|show|turn|add|put|use|answer|help|start|finish|plan)\b/i.test(x.title || ""));
      if (g) out.push([`I can ${low(g.title)}.`, g.titleVi ? `Em ${low(g.titleVi)}.` : ""]);
      else if (G.title && !/useful language/i.test(G.title)) out.push([`I can use ${/^[A-Z][a-z]/.test(G.title) ? low(nice(G.title)) : nice(G.title)}.`, G.titleVi ? `Em dùng được ${/^\S+\s\p{Ll}/u.test(G.titleVi) ? low(G.titleVi) : G.titleVi}.` : ""]);
      return out;
    }
    const goalList = (list, done, ctx = null) => `<ul class="pv-goal-list${done ? " is-done" : ""}">${list.map(([en, v], j) => (ctx && j > ctx.f ? "" : `<li class="${ctx && j === ctx.f && ctx.fresh ? "is-new" : ""}">
        <span class="pv-goal-check">${done ? ICON.check : ""}</span><span class="pv-goal-text">${esc(nice(en))}${vi(v)}</span></li>`)).join("")}</ul>`;
    function goalsSlide(ch) {
      const list = goalsOf(ch);
      if (!list.length) return;
      add(ch, "goals", "Today I can", list.length, (ctx) => `<article class="pv-slide pv-goals">
          <div class="pv-intro-head"><span class="pv-cover-num">${esc(ch.id)}</span>
            <div><h2 class="pv-intro-title">${esc(GOALS_TITLE[0])}</h2>${vi(GOALS_TITLE[1], "pv-intro-vi")}</div></div>
          ${goalList(list, false, ctx)}
        </article>`, (f) => (list[f] ? list[f][0] : ""));
    }

    /* ---------- the end-of-unit review: what we learned, one lesson at a time, then the can-do checklist ----------
       review-map  the whole unit on one slide: every lesson's picture, title and what it taught
       review      one slide per lesson: name the pictures, then the names, then the lesson's key lines
                   (final.summary), then its can-do lines get their ticks
       cando       every lesson's can-do lines; each step ticks one lesson, the last shows the finish badge
       Option review: { title: [en, vi], prompt: [en, vi], cando: [en, vi], done: [en, vi], doneImage } */
    const REVIEW = Object.assign({
      title: ["What we learned", "Những gì chúng mình đã học"], prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["I can …", "Em làm được …"], done: ["Unit complete!", "Hoàn thành cả bài!"], doneImage: "",
    }, o.review || {});
    const LESSONS = () => CHAPTERS.filter((c) => !c.big);
    function reviewMapSlide(ch) {
      const list = LESSONS();
      add(ch, "review", "The whole unit", 1, () => `<article class="pv-slide pv-review-map">
          <div class="pv-intro-head"><span class="pv-cover-num">${ICON.star}</span>
            <div><h2 class="pv-intro-title">${esc(REVIEW.title[0])}</h2>${vi(REVIEW.title[1], "pv-intro-vi")}</div></div>
          <ol class="pv-rmap" style="--cols:${list.length <= 4 ? list.length : list.length <= 6 ? 3 : 4}">${list.map((c, k) => {
            const G = (c.L && c.L.grammar) || {}, W = (c.words || []).filter((w) => !w.extra);
            const what = [W.length ? `${W.length} ${unitWord(W, W.length)}` : "", G.kind === "talk" && /useful language/i.test(G.title || "") ? "" : nice(G.title || "")].filter(Boolean).join(" · ");
            return `<li data-tint="${esc(c.tint)}" style="--i:${k}"><img src="${esc(c.stop)}" alt="">
              <p class="pv-rmap-name"><span>${esc(chapterName(c))}</span>${esc(nice(c.title))}</p>${what ? `<p class="pv-rmap-what">${esc(what)}</p>` : ""}</li>`;
          }).join("")}</ol>
        </article>`, () => `${REVIEW.title[0]}. ${list.map((c) => c.title).join(". ")}.`);
    }
    /* lesson-review runs the same slide for one lesson at its end, without the can-do ticks */
    function reviewSlides(ch, only = null) {
      LESSONS().forEach((c, k) => {
        if (only && c !== only) return;
        const W = (c.words || []).filter((w) => !w.extra && w.image).slice(0, 10);
        const s = SUMMARY[k] || null, goals = only ? [] : goalsOf(c);
        const STEP_NAMES = 1, STEP_TALK = s ? 2 : -1, STEP_GOALS = goals.length ? (s ? 3 : 2) : -1;
        const steps = 1 + (W.length ? 1 : 0) + (s ? 1 : 0) + (goals.length ? 1 : 0);
        const cols = W.length <= 4 ? 2 : W.length <= 6 ? 3 : W.length <= 8 ? 4 : 5;
        add(ch, only ? "lessonreview" : "review", only ? "Lesson review" : chapterName(c), steps, (ctx) => {
          const f = W.length ? ctx.f : ctx.f + 1;
          const fresh = (n) => (f === n && ctx.fresh ? " is-new" : "");
          return `<article class="pv-slide pv-review" data-tint="${esc(c.tint)}">
          <div class="pv-review-head"><span class="pv-cover-num">${esc(c.id)}</span>
            <div>${only ? `<p class="pv-review-tag">Lesson review <span lang="vi">Ôn tập bài học</span></p>` : ""}<p class="pv-review-name">${esc(nice(c.title))}</p>${vi(c.titleVi)}</div></div>
          ${W.length ? `<ul class="pv-review-grid" style="--cols:${cols};--rows:${Math.ceil(W.length / cols)}">${W.map((w) => `<li><img src="${esc(w.image)}" alt="">${f >= STEP_NAMES ? `<span class="pv-review-word${sizeOf(w.word)}${fresh(STEP_NAMES)}">${esc(nice(w.word))}</span>` : ""}</li>`).join("")}</ul>` : ""}
          <div class="pv-review-side">
            ${f < STEP_NAMES && W.length ? `<p class="pv-ask">${esc(REVIEW.prompt[0])}</p>${vi(REVIEW.prompt[1])}` : ""}
            ${s && f >= STEP_TALK ? `<div class="pv-review-talk${fresh(STEP_TALK)}"><p class="pv-bubble pv-bubble-q">${esc(nice(s.cue))}</p>${s.reply ? `<p class="pv-bubble pv-bubble-a">${esc(nice(s.reply))}</p>` : ""}
              ${s.key ? `<p class="pv-review-key">${esc(nice(s.key))}</p>` : ""}</div>` : ""}
            ${STEP_GOALS >= 0 && f >= STEP_GOALS ? `<div class="${fresh(STEP_GOALS).trim()}">${goalList(goals, true)}</div>` : ""}
            ${f >= STEP_NAMES && f < STEP_TALK && W.length ? `<p class="pv-review-count">${W.length} <span>${unitWord(W, W.length)}</span></p>` : ""}
          </div>
        </article>`;
        }, (fRaw) => {
          const f = W.length ? fRaw : fRaw + 1;
          if (f === STEP_NAMES) return W.map((w) => w.word).join(", ");
          if (f === STEP_TALK) return [s.cue, s.reply].filter(Boolean).join(" ");
          if (f === STEP_GOALS) return goals.map((g) => g[0]).join(" ");
          return `${chapterName(c)}. ${c.title}. ${REVIEW.prompt[0]}`;
        });
      });
    }
    function candoSlide(ch) {
      const list = LESSONS().map((c) => ({ c, goals: goalsOf(c) })).filter((x) => x.goals.length);
      if (!list.length) return;
      add(ch, "cando", "I can", list.length + 1, (ctx) => {
        const all = ctx.f >= list.length;
        return `<article class="pv-slide pv-cando${all ? " is-all" : ""}">
          <div class="pv-intro-head"><span class="pv-cover-num">${ICON.star}</span>
            <div><h2 class="pv-intro-title">${esc(REVIEW.cando[0])}</h2>${vi(REVIEW.cando[1], "pv-intro-vi")}</div></div>
          <ol class="pv-cando-list" style="--rows:${Math.ceil(list.length / 2)}">${list.map(({ c, goals }, k) => `<li data-tint="${esc(c.tint)}" class="${ctx.f > k ? "is-ticked" : ""}${ctx.f === k + 1 && ctx.fresh ? " is-new" : ""}">
            <p class="pv-cando-name"><span class="pv-cando-num">${esc(c.id)}</span>${esc(nice(c.title))}</p>${goalList(goals, ctx.f > k)}</li>`).join("")}</ol>
          ${all ? `<div class="pv-cando-done${ctx.fresh ? " is-new" : ""}">${REVIEW.doneImage ? `<img src="${esc(REVIEW.doneImage)}" alt="">` : `<span class="pv-cando-star">${ICON.star}</span>`}
            <p class="pv-big is-mid">${esc(REVIEW.done[0])}</p>${vi(REVIEW.done[1], "pv-vi pv-vi-big")}</div>` : ""}
        </article>`;
      }, (f) => (f >= list.length ? REVIEW.done[0] : list[f - 1] ? list[f - 1].goals.map((g) => g[0]).join(" ") : REVIEW.cando[0]));
    }

    const P = { tap, hold, redraw, bring, misses, add, pic, pics, vi, kicker, chips, at, sizeOf, gridOpen, tileCls, shuffle, rand, cap, ICON, esc, nice, K, o, CHAPTERS, SUMMARY, GUIDE,
      wordSlide, boardSlide, peekSlide, sceneSlide, findSlide, missingSlide, recallSlide, storySlides, storyAllSlide, grammarIntro, grammarSlide, oopsSlide, quizSlide, lessonChecks,
      wordsOf, structureSlides, yesnoSlide, oddSlide, matchSlide, orderSlide, chatSlide, flashSlide, mysterySlide, guessSlide, spinSlide, teamsSlide, patternSlide,
      introSlide, goalsSlide, goalsOf, reviewMapSlide, reviewSlides, candoSlide };
    function piece(ch, item) {
      const [name, variant] = String(item).split(":");
      const W = ch.words || [], half = Math.ceil(W.length / 2), A = W.slice(0, half), Bw = W.slice(half);
      const panels = (ch.L && ch.L.story && ch.L.story.panels) || [];
      switch (name) {
        case "cover": coverSlide(ch); break;
        case "words": W.forEach((w, i) => wordSlide(ch, w, i, variant)); break;
        case "words-a": A.forEach((w, i) => wordSlide(ch, w, i, variant)); break;
        case "words-b": Bw.forEach((w, i) => wordSlide(ch, w, half + i, variant)); break;
        case "board": boardSlide(ch, W); break;
        case "find": findSlide(ch, W); break;
        case "find-a": if (W.length > 2) findSlide(ch, A); break;
        case "missing": if (W.length) missingSlide(ch); break;
        case "recall": if (W.length) recallSlide(ch, W); break;
        case "recall-a": if (W.length > 2) recallSlide(ch, A); break;
        case "peek": peekSlide(ch, W); break;
        case "peek-a": peekSlide(ch, A); break;
        case "scene": sceneSlide(ch); break;
        case "story": storySlides(ch); break;
        case "story-a": storySlides(ch, 0, 1); break;
        case "story-b": storySlides(ch, 1, panels.length); break;
        case "story-all": storyAllSlide(ch); break;
        case "grammar": grammarIntro(ch); grammarSteps(ch, true, variant); break;
        case "grammar-intro": grammarIntro(ch); break;
        case "grammar-steps": grammarSteps(ch, false, variant); break;
        case "yesno": yesnoSlide(ch); break;
        case "odd": oddSlide(ch); break;
        case "match": matchSlide(ch); break;
        case "order": orderSlide(ch); break;
        case "chat": chatSlide(ch); break;
        case "flash": flashSlide(ch); break;
        case "mystery": mysterySlide(ch); break;
        case "guess": guessSlide(ch, variant); break;
        case "spin": spinSlide(ch); break;
        case "teams": teamsSlide(ch); break;
        case "checks": if (ch.big) bigChecks().forEach((q) => quizSlide(ch, q)); else lessonChecks(ch).flat().forEach((q) => quizSlide(ch, q)); break;
        case "recap": SUMMARY.forEach((s, k) => { if (CHAPTERS[k] && !CHAPTERS[k].big) recapSlide(ch, s, k); }); break;
        case "end": endSlide(ch); break;
        case "intro": introSlide(ch); break;
        case "goals": goalsSlide(ch); break;
        case "review-map": reviewMapSlide(ch); break;
        case "review": reviewSlides(ch); break;
        case "lesson-review": if (!ch.big) reviewSlides(ch, ch); break;
        case "cando": candoSlide(ch); break;
        case "structure": if (o.kinds && typeof o.kinds.structure === "function") o.kinds.structure(P, ch, variant); else structureSlides(ch); break;
        default:
          if (o.kinds && typeof o.kinds[name] === "function") o.kinds[name](P, ch, variant);
          else if (window.console) console.warn(`present: no slide kind "${name}" in the flow`);
      }
    }
    CHAPTERS.forEach((ch) => {
      ch.first = SLIDES.length;
      flowFor(ch).forEach((item) => piece(ch, item));
      if (SLIDES.length === ch.first) coverSlide(ch);
    });
    if (!SLIDES.some((sl) => sl.part === "end")) endSlide(CHAPTERS[CHAPTERS.length - 1]);

    /* ---------- the show ---------- */
    const $ = (id) => document.getElementById(id);
    const stage = $("pvStage"), show = $("pvShow"), startEl = $("pvStart");
    const pos = { i: 0, f: 0 };
    const PART = { cover: ["", ""], words: ["New words", "Từ mới"], check: ["Quick check", "Kiểm tra nhanh"], story: ["Story", "Truyện"], grammar: ["Grammar", "Ngữ pháp"], recap: ["Remember", "Ghi nhớ"], intro: ["Today’s plan", "Hôm nay học gì"], goals: ["Today I can", "Hôm nay em sẽ"], review: ["Unit review", "Ôn tập cả bài"], lessonreview: ["Lesson review", "Ôn tập bài học"], cando: ["I can", "Em làm được"], end: ["", ""] };

    const say = (text) => { if (text) K.say(text, { rate: o.rate }); };
    const sayNow = () => say(SLIDES[pos.i].speak(pos.f));

    function where(sl) {
      const ch = CHAPTERS[sl.ch];
      const head = ch.big ? o.big : `${chapterName(ch)}: ${nice(ch.title)}`;
      let [en, viText] = PART[sl.part] || ["", ""];
      let extra = "";
      if (KICK) return `<span class="pv-where-chapter" data-tint="${esc(ch.tint)}">${esc(head)}</span><span class="pv-where-part">${esc(KICK[0])} <span lang="vi">${esc(KICK[1])}</span></span>`;
      const wi = sl.part === "words" ? ch.words.findIndex((w) => w.word === sl.label) : -1;
      if (wi >= 0) extra = ` ${wi + 1} of ${ch.words.length}`;
      if (sl.part === "grammar" && /^Step \d/.test(sl.label)) extra = `, ${sl.label.split(":")[0].toLowerCase()} of ${((ch.L.grammar && ch.L.grammar.steps) || []).length}`;
      return `<span class="pv-where-chapter" data-tint="${esc(ch.tint)}">${esc(head)}</span>${en ? `<span class="pv-where-part">${esc(en + extra)} <span lang="vi">${esc(viText)}</span></span>` : ""}`;
    }

    function trail() {
      const total = SLIDES.length;
      return CHAPTERS.map((ch, n) => {
        const end = n + 1 < CHAPTERS.length ? CHAPTERS[n + 1].first : total, size = end - ch.first;
        const done = Math.max(0, Math.min(size, pos.i - ch.first + (pos.f + 1) / SLIDES[pos.i].steps));
        const here = SLIDES[pos.i].ch === n, p = (done / size).toFixed(3);
        return `<li style="--w:${size};--p:${p}" data-tint="${esc(ch.tint)}" class="${here ? "is-here" : ""}">
          <button type="button" data-go="${ch.first}" aria-label="${esc(chapterName(ch))}"${here ? ' aria-current="step"' : ""}><img src="${esc(ch.stop)}" alt=""></button>
          <span class="pv-track" aria-hidden="true"><span class="pv-fill-bar"></span></span>${here && (GUIDE.face || GUIDE.image) ? `<img class="pv-guide" src="${esc(GUIDE.face || GUIDE.image)}" alt="" style="--p:${p}">` : ""}</li>`;
      }).join("");
    }

    function draw(dir = 0) {
      const sl = SLIDES[pos.i];
      const ch = CHAPTERS[sl.ch];
      show.dataset.tint = ch.tint;
      show.dataset.part = sl.part;
      stage.dataset.dir = String(dir);
      const fresh = dir > 0 && pos.f > 0;
      KICK = null;
      stage.innerHTML = sl.render({ f: pos.f, fresh });
      if (o.immersive) { /* a slide led by one picture (or a pair) puts it full height beside its words, with the same picture,
                             blurred and dark, behind both, so no part of the screen is empty */
        const art = stage.querySelector(".pv-slide");
        const lead = art && typeof art.matches === "function" && !art.matches(".pv-teams, .pv-cover-full, .pv-intro, .pv-storyall")
          && art.querySelector(":scope > .pv-pic:not(.pv-listen):not(.pv-act), :scope > .pv-pics, :scope > .pv-peek-pic, :scope > .pv-lens");
        if (art && typeof art.matches === "function" && (lead || art.matches(".pv-word, .pv-story"))) {
          art.classList.add("is-imm");
          const im = lead && lead.querySelector("img");
          if (im) { const bg = document.createElement("img"); bg.className = "pv-backdrop"; bg.alt = ""; bg.setAttribute("aria-hidden", "true"); bg.src = im.getAttribute("src"); art.prepend(bg); }
        }
      }
      if (dir !== 0 && pos.f === 0 && !scrub.on) { const a = stage.querySelector(".pv-slide"); if (a) a.classList.add(dir > 0 ? "enter-fwd" : "enter-back"); }
      fitSoon();
      $("pvWhere").innerHTML = where(sl);
      syncPassage();
      $("pvTrail").innerHTML = trail();
      const left = sl.steps - pos.f - 1;
      $("pvCount").innerHTML = `${pos.i + 1}<span> / ${SLIDES.length}</span>${sl.steps > 1 ? `<span class="pv-steps" aria-label="${left} more steps on this slide">${Array.from({ length: sl.steps }, (_, k) => `<i class="${k <= pos.f ? "on" : ""}"></i>`).join("")}</span>` : ""}`;
      $("pvPrev").disabled = pos.i === 0 && pos.f === 0;
      $("pvNext").disabled = pos.i === SLIDES.length - 1 && pos.f === sl.steps - 1;
      prefs.at = pos.i; save();
      try { if (history.replaceState) history.replaceState(null, "", `#${pos.i + 1}`); } catch { /* a sandboxed frame may refuse it */ }
      const mini = $("pvMini");
      if (mini) mini.style.width = `${((pos.i + 1) / SLIDES.length) * 100}%`;
      if (prefs.auto && dir >= 0 && !scrub.on) sayNow(); else K.quiet();
    }

    function next() {
      const sl = SLIDES[pos.i];
      if (pos.f < sl.steps - 1) { pos.f += 1; draw(1); return; }
      if (pos.i < SLIDES.length - 1) { pos.i += 1; pos.f = 0; draw(1); }
    }
    function back() {
      if (pos.f > 0) { pos.f -= 1; draw(-1); return; }
      if (pos.i > 0) { pos.i -= 1; pos.f = SLIDES[pos.i].steps - 1; draw(-1); }
    }
    function go(i, f = 0) {
      pos.i = Math.max(0, Math.min(SLIDES.length - 1, i)); pos.f = Math.min(f, SLIDES[pos.i].steps - 1);
      if (startEl.hidden === false) { startEl.hidden = true; show.hidden = false; }
      setMap(false);
      draw(1);
      $("pvNext").focus({ preventScroll: true });
    }
    function close() {
      K.quiet();
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      show.hidden = true; startEl.hidden = false;
      try { if (history.replaceState) history.replaceState(null, "", location.pathname + location.search); } catch { /* a sandboxed frame may refuse it */ }
      drawStart();
    }

    /* ---------- slide map ---------- */
    const map = $("pvMap");
    function drawMap() {
      $("pvMapBody").innerHTML = CHAPTERS.map((ch, n) => `<section class="pv-map-col" data-tint="${esc(ch.tint)}">
          <h3><img src="${esc(ch.stop)}" alt="">${esc(chapterName(ch))}<span>${esc(nice(ch.title))}</span></h3>
          <ol>${SLIDES.map((s, i) => (s.ch === n ? `<li><button type="button" data-go="${i}" class="pv-map-${s.part}${i === pos.i ? " is-here" : ""}"${i === pos.i ? ' aria-current="true"' : ""}><span class="pv-map-n">${i + 1}</span>${esc(nice(s.label))}</button></li>` : "")).join("")}</ol></section>`).join("");
    }
    function setMap(open) {
      if (open) { drawMap(); map.hidden = false; const here = map.querySelector(".is-here"); if (here) { here.focus(); if (here.scrollIntoView) here.scrollIntoView({ block: "center" }); } }
      else if (!map.hidden) { map.hidden = true; $("pvMapBtn").focus({ preventScroll: true }); }
    }

    /* ---------- controls ---------- */
    function applyPrefs() {
      document.body.classList.toggle("no-vi", !prefs.vi);
      $("pvVi").setAttribute("aria-pressed", String(prefs.vi));
      $("pvAuto").setAttribute("aria-pressed", String(prefs.auto));
    }
    function toggleFull() {
      if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen().catch(() => {}); }
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    }
    $("pvVi").addEventListener("click", () => { prefs.vi = !prefs.vi; save(); applyPrefs(); });
    $("pvAuto").addEventListener("click", () => { prefs.auto = !prefs.auto; save(); applyPrefs(); if (prefs.auto) sayNow(); else K.quiet(); });
    $("pvFull").addEventListener("click", toggleFull);
    $("pvMapBtn").addEventListener("click", () => setMap(map.hidden));
    $("pvExit").addEventListener("click", close);
    $("pvNext").addEventListener("click", next);
    $("pvPrev").addEventListener("click", back);
    map.addEventListener("click", (e) => { if (e.target === map || e.target.closest("[data-map-close]")) setMap(false); });

    /* ---------- the reading passage ----------
       In a lesson that has a reading text, a Show passage button stays on screen (it is not in the option bar that
       hides) and opens the whole text over the slide, in big type. P or Escape closes it. */
    const passBtn = document.createElement("button");
    passBtn.type = "button"; passBtn.id = "pvPassageBtn"; passBtn.className = "pv-tool pv-readbtn"; passBtn.hidden = true;
    passBtn.setAttribute("aria-expanded", "false"); passBtn.title = "Show the reading passage (P)";
    passBtn.innerHTML = (OWN.passage || '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h5M9 13h5"/></svg>') + '<span>Show passage <span lang="vi">Hiện bài đọc</span></span>';
    const passView = document.createElement("div");
    passView.id = "pvPassage"; passView.className = "pv-readview"; passView.hidden = true;
    passView.setAttribute("role", "dialog"); passView.setAttribute("aria-modal", "true"); passView.setAttribute("aria-label", "Reading passage");
    show.appendChild(passBtn); show.appendChild(passView);
    function setPassage(open) {
      if (open) {
        const ch = CHAPTERS[SLIDES[pos.i].ch], P = ch && ch.L && K.passageRows ? K.passageRows(ch.L.id) : null;
        if (!P) return;
        passView.innerHTML = `<div class="pv-readview-in"><div class="pv-readview-head"><h2>${esc(nice(P.title))}${P.titleVi ? ` <span lang="vi">${esc(nice(P.titleVi))}</span>` : ""}</h2>
          <button class="pv-tool pv-icon" type="button" data-passage-close aria-label="Close the passage (P)">${OWN.close || OWN.cross || '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>'}</button></div>
          <div class="pv-readview-body">${P.rows.map((r) => `<p>${r.name ? `<b>${esc(nice(r.name))}. </b>` : ""}${esc(nice(r.en))}${r.vi ? ` <span lang="vi">${esc(nice(r.vi))}</span>` : ""}</p>`).join("")}</div></div>`;
        passView.hidden = false; passBtn.setAttribute("aria-expanded", "true");
        const x = passView.querySelector("[data-passage-close]"); if (x) x.focus({ preventScroll: true });
      } else if (!passView.hidden) { passView.hidden = true; passBtn.setAttribute("aria-expanded", "false"); passBtn.focus({ preventScroll: true }); }
    }
    function syncPassage() {
      const ch = CHAPTERS[SLIDES[pos.i].ch], has = !["cover", "intro"].includes(SLIDES[pos.i].part) /* the plan has its words in that corner */ && !!(ch && ch.L && K.passageRows && K.passageRows(ch.L.id));
      passBtn.hidden = !has;
      if (!has && !passView.hidden) setPassage(false);
    }
    passBtn.addEventListener("click", () => setPassage(passView.hidden));
    passView.addEventListener("click", (e) => { if (e.target === passView || e.target.closest("[data-passage-close]")) setPassage(false); });
    document.addEventListener("click", (e) => {
      const sc = e.target.closest("[data-score]");
      if (sc) { const j = Number(sc.dataset.score); SCORE[j] = Math.max(0, SCORE[j] + Number(sc.dataset.by || 1)); document.querySelectorAll(`[data-points="${j}"]`).forEach((el) => { el.textContent = String(SCORE[j]); el.classList.remove("is-new"); void el.offsetWidth; el.classList.add("is-new"); }); return; }
      const g = e.target.closest("[data-go]");
      if (g) { go(Number(g.dataset.go)); return; }
      const s = e.target.closest("[data-start]");
      if (s) go(Number(s.dataset.start));
    });
    /* a click on the slide moves on; the left quarter goes back. A tappable thing does its own job instead. */
    stage.addEventListener("click", (e) => {
      const t = e.target.closest("[data-tap]");
      if (t) { TAPS[Number(t.dataset.tap)](t.dataset.arg); return; }
      if (e.target.closest("button, a, [data-hold]")) return;
      const r = stage.getBoundingClientRect();
      if (e.clientX - r.left < r.width * 0.25) back(); else next();
    });
    let x0 = null;
    stage.addEventListener("pointerdown", (e) => { x0 = e.isPrimary && e.pointerType !== "mouse" ? e.clientX : null; });
    stage.addEventListener("pointerup", (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) { e.preventDefault(); if (dx < 0) next(); else back(); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key;
      const typing = !!(e.target.closest && e.target.closest("input, textarea, select, [contenteditable]"));
      const tapped = e.target.closest && e.target.closest("[data-tap]");
      const onButton = !!(e.target.closest && e.target.closest("button, a, [data-tap]"));
      /* on the start screen, Space, Enter or the right arrow starts the show (a focused button keeps its own press) */
      if (show.hidden) {
        if (!typing && !onButton && [" ", "Enter", "ArrowRight", "PageDown"].includes(k)) { e.preventDefault(); go(0); }
        return;
      }
      if (!map.hidden) { if (k === "Escape" || k === "m" || k === "M") { e.preventDefault(); setMap(false); } return; }
      if (!passView.hidden) { if (k === "Escape" || k === "p" || k === "P") { e.preventDefault(); setPassage(false); } return; }
      if ((k === "p" || k === "P") && !passBtn.hidden) { e.preventDefault(); setPassage(true); return; }
      /* Space always moves on, even when a tool button kept the focus after a click (it used to press that button
         again, so nothing seemed to happen); Enter on a focused button presses that button, as usual */
      if (typing) return;
      if (k === "Enter" && tapped) { e.preventDefault(); tapped.click(); return; }
      if (k === "Enter" && onButton) return;
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); next(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); back(); }
      else if (k === "Home") { e.preventDefault(); go(0); }
      else if (k === "End") { e.preventDefault(); go(SLIDES.length - 1); }
      else if (k === "f" || k === "F") toggleFull();
      else if (k === "v" || k === "V") $("pvVi").click();
      else if (k === "a" || k === "A") $("pvAuto").click();
      else if (k === "s" || k === "S") sayNow();
      else if (k === "m" || k === "M") setMap(true);
      else if (k === "h" || k === "H") setBar(!prefs.bar);
      else if (/^[1-9]$/.test(k) && CHAPTERS[Number(k) - 1]) go(CHAPTERS[Number(k) - 1].first);
      else if (k === "Escape" && !document.fullscreenElement) close();
    });
    /* the buttons fade away while the teacher talks; moving the mouse brings them back */
    let idle = 0;
    const wake = () => { document.body.classList.remove("pv-idle"); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add("pv-idle"), 3200); };
    ["pointermove", "keydown", "focusin"].forEach((t) => document.addEventListener(t, wake, { passive: true }));

    /* ---------- every slide fits the screen ----------
       A slide taller or wider than the stage (a memory grid, a board, a long story page on a short classroom
       screen) would run under the slide bar. After each draw it is measured and shrunk to fit, and measured again
       when its pictures load, the window changes or the bar is hidden. */
    const canZoom = !!(window.CSS && CSS.supports && CSS.supports("zoom", "0.5"));
    let fitFrame = 0;
    function fit() {
      const sl = stage.querySelector(".pv-slide");
      if (!sl || !stage.clientHeight || !window.getComputedStyle) return;
      sl.style.zoom = ""; sl.style.scale = ""; sl.style.maxHeight = "none";
      /* today's plan: the words of each quarter stay inside it, on a darker picture when they fill it */
      sl.querySelectorAll(".pv-quad.is-open").forEach((q) => {
        const t = q.querySelector(".pv-quad-text"), H = q.clientHeight;
        if (!t || !H || !canZoom) return;
        t.style.zoom = "";
        let z = 1;
        const tall = () => t.getBoundingClientRect().height;
        for (let n = 0; n < 6 && z > 0.6 && tall() > H; n++) { z = Math.max(0.6, z * Math.min(0.97, H / tall())); t.style.zoom = String(z); }
        q.classList.toggle("is-tall", tall() > H * 0.8);
      });
      const cs = getComputedStyle(stage), px = (v) => parseFloat(v) || 0;
      const h = stage.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
      const w = stage.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight);
      /* the blurred backdrop is drawn larger than the slide on purpose: it must not count as content */
      const bg = sl.querySelector(".pv-backdrop");
      if (bg) bg.style.display = "none";
      let k = Math.min(1, h / Math.max(1, sl.scrollHeight), w / Math.max(1, sl.scrollWidth));
      if (k < 0.995) {
        k = Math.max(0.4, k * 0.98);
        const prop = canZoom ? "zoom" : "scale";
        sl.style[prop] = String(k);
        /* a zoomed slide is laid out again in a wider box, so pictures that follow its width grow taller:
           measure again until it really fits */
        for (let n = 0; canZoom && n < 6 && k > 0.4 && sl.scrollHeight * k > h + 2; n++) {
          k = Math.max(0.4, k * Math.min(0.98, h / (sl.scrollHeight * k)));
          sl.style[prop] = String(k);
        }
        sl.classList.add("is-fitted");
      } else sl.classList.remove("is-fitted");
      if (bg) bg.style.display = "";
    }
    function fitSoon() {
      if (typeof requestAnimationFrame !== "function") return;
      cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(fit);
    }
    if (window.ResizeObserver) new ResizeObserver(fitSoon).observe(stage);
    stage.addEventListener("load", fitSoon, true);
    window.addEventListener("resize", fitSoon);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSoon);

    /* ---------- the slide bar: drag or tap along it to move, H or a button hides it ---------- */
    const trailEl = $("pvTrail");
    const foot = (trailEl && trailEl.parentNode) || document.querySelector(".pv-foot");
    const make = (tag, cls, html) => { const el = document.createElement(tag); el.className = cls; if (html) el.innerHTML = html; return el; };
    let barBtn = $("pvBarBtn"), barShow = $("pvBarShow");
    if (!barBtn) {
      const tools = document.querySelector(".pv-tools"), before = $("pvMapBtn");
      barBtn = make("button", "pv-tool pv-icon", OWN.bar || `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="15" width="18" height="5" rx="1.6"/><path d="M8 10l4-4 4 4"/></svg>`);
      barBtn.type = "button"; barBtn.id = "pvBarBtn";
      barBtn.setAttribute("aria-label", "Slide bar (H)"); barBtn.title = "Hide or show the slide bar (H)";
      if (tools && tools.insertBefore && before && before.parentNode === tools) tools.insertBefore(barBtn, before); else if (tools && tools.appendChild) tools.appendChild(barBtn);
    }
    if (!barShow) {
      barShow = make("button", "pv-bar-show", `${OWN.up || OWN.barShow || '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5"/></svg>'}Show slide bar <span lang="vi">Hiện thanh slide</span>`);
      barShow.type = "button"; barShow.id = "pvBarShow"; barShow.hidden = true;
      if (show.appendChild) show.appendChild(barShow);
    }
    if (!$("pvMini") && show.appendChild) { const m = make("div", "pv-mini", `<span id="pvMini"></span>`); m.setAttribute("aria-hidden", "true"); show.appendChild(m); }
    function setBar(on) {
      prefs.bar = on; save();
      show.classList.toggle("is-bar-hidden", !on);
      barBtn.setAttribute("aria-pressed", String(on));
      barShow.hidden = on;
      fitSoon();
    }
    barBtn.addEventListener("click", () => setBar(!prefs.bar));
    barShow.addEventListener("click", () => { setBar(true); if (barBtn.focus) barBtn.focus({ preventScroll: true }); });

    const scrub = { on: false, id: null, x: 0, pic: false, moved: false, frame: 0 };
    const tip = make("p", "pv-scrub-tip");
    tip.hidden = true; tip.setAttribute("aria-hidden", "true");
    if (foot && foot.appendChild) foot.appendChild(tip);
    const chapterEnd = (n) => (n + 1 < CHAPTERS.length ? CHAPTERS[n + 1].first : SLIDES.length);
    /* the trail is one stretch per chapter; each stretch covers that chapter's slides */
    function slideAt(x) {
      const items = [...trailEl.children];
      if (!items.length) return pos.i;
      let n = items.findIndex((li) => x < li.getBoundingClientRect().right + 3);
      if (n < 0) n = items.length - 1;
      const r = items[n].getBoundingClientRect(), b = items[n].querySelector("button");
      const left = b ? b.getBoundingClientRect().left : r.left;
      const frac = Math.max(0, Math.min(0.999, (x - left) / Math.max(1, r.right - left)));
      const a = CHAPTERS[n].first, z = chapterEnd(n);
      return Math.min(z - 1, a + Math.floor(frac * (z - a)));
    }
    function scrubTo(x) {
      const i = slideAt(x), sl = SLIDES[i], ch = CHAPTERS[sl.ch];
      tip.innerHTML = `<b>${i + 1}</b> / ${SLIDES.length} · ${esc(ch.big ? o.big : chapterName(ch))} · ${esc(nice(sl.label))}`;
      tip.hidden = false;
      if (foot && foot.getBoundingClientRect) { const fr = foot.getBoundingClientRect(); tip.style.left = `${Math.max(100, Math.min(fr.width - 100, x - fr.left))}px`; }
      if (i !== pos.i) go(i);
    }
    if (trailEl) {
      trailEl.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return;
        scrub.id = e.pointerId; scrub.x = e.clientX; scrub.moved = false;
        scrub.pic = !!(e.target.closest && e.target.closest("button"));
      });
      trailEl.addEventListener("pointermove", (e) => {
        if (scrub.id !== e.pointerId) return;
        if (!scrub.moved && Math.abs(e.clientX - scrub.x) < 6) return;
        if (!scrub.moved) {
          scrub.moved = true; scrub.on = true; show.classList.add("is-scrubbing"); K.quiet();
          try { trailEl.setPointerCapture(e.pointerId); } catch { /* the pointer is gone */ }
        }
        const x = e.clientX;
        cancelAnimationFrame(scrub.frame); scrub.frame = requestAnimationFrame(() => scrubTo(x));
      });
      const end = (e) => {
        if (scrub.id !== e.pointerId) return;
        const moved = scrub.moved, pic = scrub.pic, x = e.clientX;
        scrub.id = null; scrub.on = false;
        cancelAnimationFrame(scrub.frame);
        tip.hidden = true; show.classList.remove("is-scrubbing");
        if (e.type === "pointercancel") return;
        if (moved || !pic) go(slideAt(x)); /* drawn once more, now read aloud */
        if (moved) setTimeout(() => { scrub.moved = false; }, 80);
      };
      trailEl.addEventListener("pointerup", end);
      trailEl.addEventListener("pointercancel", end);
      /* the click that ends a drag must not also jump to a chapter's first slide */
      trailEl.addEventListener("click", (e) => { if (scrub.moved) { e.stopPropagation(); e.preventDefault(); scrub.moved = false; } }, true);
    }
    setBar(prefs.bar !== false);

    /* ---------- start screen ---------- */
    function drawStart() {
      $("pvMissions").innerHTML = CHAPTERS.map((ch) => `<li><button type="button" class="pv-mission" data-tint="${esc(ch.tint)}" data-start="${ch.first}">
          <span class="pv-mission-pic"><img src="${esc(ch.stop)}" alt=""></span>
          <span class="pv-mission-text"><b>${esc(chapterName(ch))}</b><span>${esc(nice(ch.title))}</span><span lang="vi">${esc(ch.titleVi || "")}</span></span></button></li>`).join("");
      const r = $("pvResume");
      const at0 = Number(prefs.at) || 0;
      r.hidden = !(at0 > 0 && at0 < SLIDES.length);
      r.dataset.start = String(at0);
      r.textContent = `Continue at slide ${at0 + 1}`;
    }

    applyPrefs();
    drawStart();
    const fromHash = /^#(\d+)$/.exec(location.hash);
    if (fromHash) go(Number(fromHash[1]) - 1);

    const api = { slides: SLIDES, chapters: CHAPTERS, pos, go, next, back }; /* for testing */
    window.PeaPresent.show = api;
    return api;
  }

  window.PeaPresent = { start };
})();
