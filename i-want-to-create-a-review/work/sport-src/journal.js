/* Dino Discovery: Niko's field journal.
   This unit's own design. The valley photo fills the screen; scrolling slides a field journal up over it.
   The journal has one tab per expedition day (lesson), a field review, a practice trail and camp games.
   Signature pieces: polaroid specimen cards that get a SPOTTED stamp, a binocular viewfinder in the
   sentence lab, a film-strip story and a field guide to fill in.

   Content comes from assets/js/unit.js (window.PEA_UNIT); shared logic from ../_kit/review-kit.js (window.PeaKit).
   Every screen is drawn by a render function that returns HTML, exposed as window.PeaPage for the smoke test. */
(() => {
  const K = window.PeaKit;
  if (!K || !K.lessons.length) {
    const p = document.getElementById("page");
    if (p) p.innerHTML = '<p class="missing">This page has no lesson data. Please reload. <span lang="vi">Trang chưa có dữ liệu bài học. Hãy tải lại trang.</span></p>';
    return;
  }
  const D = K.data, E = K.esc, N = K.nice, LESSONS = K.lessons;
  const COLLECT = D.collect || {};
  const FINAL = D.final || {};
  const INK = ["amber", "fern", "volcano", "lake"];
  const inkOf = (i) => INK[i % INK.length];
  const VIEWS = [...LESSONS.map((L) => `day-${L.id}`), "review", "practice", "games"];
  const vi = (s, tag = "span", cls = "") => (s ? `<${tag} lang="vi"${cls ? ` class="${cls}"` : ""}>${E(s)}</${tag}>` : "");

  /* ---------- little drawings ---------- */
  const svg = (body, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${body}</svg>`;
  const ICON = {
    speaker: svg('<path class="f" d="M3.5 9h4l5.5-4.5v15L7.5 15h-4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
    print: svg('<path class="f" d="M12 21c-2.6 0-4.2-1.7-4.2-3.9 0-2.6 2.3-4.4 4.2-4.4s4.2 1.8 4.2 4.4c0 2.2-1.6 3.9-4.2 3.9z"/><path class="f" d="M5.6 11.6c-1.3.2-2.4-.9-2.6-2.4s.6-2.7 1.9-2.9 2.3.9 2.5 2.4-.5 2.7-1.8 2.9zM12 9.2c-1.4 0-2.3-1.3-2.3-2.9S10.6 3.4 12 3.4s2.3 1.3 2.3 2.9-.9 2.9-2.3 2.9zM18.4 11.6c-1.3-.2-2-1.4-1.8-2.9s1.2-2.6 2.5-2.4 2.1 1.4 1.9 2.9-1.3 2.6-2.6 2.4z"/>'),
    binos: svg('<circle cx="6.5" cy="15" r="4"/><circle cx="17.5" cy="15" r="4"/><path d="M10.5 15h3M4 11.5l2-6h3l1 6M20 11.5l-2-6h-3l-1 6"/>'),
    note: svg('<path d="M5 3.5h10l4 4v13H5z"/><path d="M15 3.5v4h4M8 11h8M8 14.5h8M8 18h5"/>'),
    lab: svg('<path d="M9 3.5h6M10 3.5v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5v-6"/><path d="M7 15h10"/>'),
    film: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>'),
    alert: svg('<path d="M12 3.2l9.6 16.6H2.4z"/><path d="M12 9.8v4.6M12 17.2v.2"/>'),
    flag: svg('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>'),
    book: svg('<path d="M4 4.5h6.5a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4zM20 4.5h-6.5a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z"/>'),
    trail: svg('<path d="M4 20c4-1 3-6 8-7s5-6 8-8"/><circle class="f" cx="4" cy="20" r="1.6"/><circle class="f" cx="20" cy="5" r="1.6"/>'),
    tent: svg('<path d="M2.5 20L12 4l9.5 16zM12 4v16M9 20l3-5 3 5"/>'),
    play: svg('<path class="f" d="M8 5.5v13l10.5-6.5z"/>'),
    flip: svg('<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4z"/><path d="M12.5 7.5c1.5-2 4-3 7.5-2v12.5c-3.5-1-6 0-7.5 2"/><path d="M15 9.5l2 1.5-2 1.5"/>'),
    left: svg('<path d="M14.5 5.5L8 12l6.5 6.5"/>'),
    right: svg('<path d="M9.5 5.5L16 12l-6.5 6.5"/>'),
    turn: svg('<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18.5 3v4h-4M5.5 21v-4h4"/>'),
  };
  /* a trail of footprints, filled up to n */
  const prints = (n, total) => `<span class="prints" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i < n ? "on" : ""}">${ICON.print}</i>`).join("")}</span>`;

  /* ---------- state ---------- */
  const S = K.store;
  const firstView = () => {
    const h = (location.hash || "").slice(1);
    if (VIEWS.includes(h)) return h;
    const v = S.get("view");
    return VIEWS.includes(v) ? v : VIEWS[0];
  };
  const state = { view: firstView(), picks: {}, quiz: {}, flipped: new Set() };
  const done = () => K.store.ticked("days");
  const heard = (id) => K.store.ticked(`heard-${id}`);

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = D.hero || {}, G = D.guide, M = D.meta || {};
    const words = M.titleWords || String(M.title || "").split(/\s+/);
    return `
      <img class="landing-photo" src="${E(H.image)}" alt="${E(H.alt)}" style="object-position:${E(H.focus || "50% 45%")}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-tag">
        <span class="tag-hole" aria-hidden="true"></span>
        <p class="tag-course">${E(M.course)}</p>
        <h1 class="tag-title">${words.map((w, i) => `<span class="w${i}">${E(N(w))}</span>`).join(" ")}</h1>
        <p class="tag-line">${E(N(H.line))}</p>
        ${vi(H.lineVi, "p", "tag-vi")}
        <a class="btn btn-open" href="#journal" data-act="open">${ICON.book}<span>${E(H.start || "Open the journal")}</span></a>
      </div>
      ${G ? `<figure class="landing-guide"><img src="${E(G.image)}" alt="${E(G.alt || G.name)}"><figcaption class="scribble">${E(N(G.hello))}</figcaption></figure>` : ""}
      <a class="landing-down" href="#journal" data-act="open"><span>Scroll down</span>${prints(3, 3)}</a>`;
  }

  /* ---------- tabs ---------- */
  function renderTabs() {
    const d = done();
    const tab = (view, small, name, ink, icon) => `<a class="tab ink-${ink}${state.view === view ? " is-open" : ""}" href="#${view}" data-view="${view}"${state.view === view ? ' aria-current="page"' : ""}>
        <span class="tab-small">${small}</span><span class="tab-name">${name}</span>${icon ? `<span class="tab-mark">${icon}</span>` : ""}</a>`;
    return `<p class="tabs-title">Expedition <span lang="vi">Hành trình</span></p>
      ${LESSONS.map((L, i) => tab(`day-${L.id}`, `Day ${i + 1}`, E(N(L.title)), inkOf(i), d.has(L.id) ? ICON.check : "")).join("")}
      ${tab("review", "All days", "Field review", "olive", ICON.flag)}
      ${tab("practice", "Questions", "Practice trail", "lake", ICON.trail)}
      ${tab("games", "Play", "Camp games", "volcano", ICON.tent)}`;
  }

  /* ---------- a day (lesson) ---------- */
  const secTitle = (icon, en, viText, hint, hintVi) => `<header class="sec-head"><span class="sec-icon">${ICON[icon]}</span>
      <div><h3>${en} ${vi(viText)}</h3>${hint ? `<p class="sec-hint">${E(hint)} ${vi(hintVi)}</p>` : ""}</div></header>`;

  function renderDay(L) {
    const i = LESSONS.indexOf(L);
    const next = LESSONS[i + 1];
    return `<article class="day ink-${inkOf(i)}" data-pea="lesson" data-lesson="${E(L.id)}">
      <header class="day-head">
        <div>
          <p class="day-no">Day ${i + 1} <span lang="vi">· Ngày ${i + 1}</span></p>
          <h2 id="title-${E(L.id)}">${E(N(L.title))}</h2>
          ${vi(L.titleVi, "p", "day-vi")}
          ${L.sub ? `<p class="day-sub">${E(N(L.sub))} ${vi(L.subVi)}</p>` : ""}
        </div>
        ${L.stop ? `<figure class="snap day-snap"><img src="${E(L.stop)}" alt=""><figcaption>Day ${i + 1}</figcaption></figure>` : ""}
      </header>
      ${vocabBlock(L)}
      ${grammarBlock(L)}
      ${L.builder ? labBlock(L) : ""}
      ${L.story ? storyBlock(L) : ""}
      ${L.oops ? oopsBlock(L) : ""}
      ${testBlock(L)}
      <nav class="day-next">${next
        ? `<a class="btn btn-next" href="#day-${E(next.id)}" data-view="day-${E(next.id)}"><span>Next: Day ${i + 2}</span>${prints(3, 3)}</a>`
        : `<a class="btn btn-next" href="#review" data-view="review"><span>Go to the field review</span>${prints(3, 3)}</a>`}</nav>
    </article>`;
  }

  function vocabBlock(L) {
    const h = heard(L.id);
    const cards = L.words.map((w, k) => `<li class="spec-wrap">
        <button class="spec${h.has(w.word) ? " is-heard" : ""}${w.scene ? " is-scene" : ""}" type="button" data-act="word" data-lesson="${E(L.id)}" data-word="${E(w.word)}" style="--tilt:${[-2.5, 1.8, -1.2, 2.6, -2, 1.2][k % 6]}deg">
          <span class="spec-photo"><img src="${E(w.image)}" alt=""></span>
          <span class="spec-word">${E(N(w.word))}</span>
          ${vi(w.vi, "span", "spec-vi")}
          <span class="spec-stamp" aria-hidden="true">Spotted!</span>
        </button>
        ${w.model ? `<button class="say-line" type="button" data-say="${E(w.model)}">${ICON.speaker}<span>${E(N(w.model))}</span></button>` : ""}
      </li>`).join("");
    return `<section class="sec vocab" data-pea="vocab" aria-labelledby="vocab-${E(L.id)}">
      ${secTitle("binos", `<span id="vocab-${E(L.id)}">Spotted words</span>`, "Từ vựng", "Tap a photo to hear the word.", "Chạm vào ảnh để nghe từ.")}
      <ul class="specs" style="--cols:${Math.min(L.cols || 4, 4)}">${cards}</ul>
      <p class="tally" id="tally-${E(L.id)}">${tally(L)}</p>
    </section>`;
  }
  const tally = (L) => { const n = [...heard(L.id)].filter((w) => L.words.some((x) => x.word === w)).length; return `${prints(n, L.words.length)} <b>${n}</b> of ${L.words.length} spotted <span lang="vi">· đã nghe ${n}/${L.words.length}</span>`; };

  /* "What + can + you + see?" → highlighted parts */
  function formula(f) {
    if (!f) return "";
    const parts = String(f).split(/\s*(\+|→)\s*/);
    let n = 0;
    return `<p class="formula">${parts.map((p) => (p === "+" ? '<span class="plus">+</span>' : p === "→" ? '<span class="plus">→</span>' : `<mark class="hl hl-${n++ % 4}">${E(N(p))}</mark>`)).join("")}</p>`;
  }
  function grammarBlock(L) {
    const G = L.grammar;
    if (!G || !G.steps || !G.steps.length) return "";
    const talk = G.kind === "talk";
    const hasSlides = K.slides.of(L.id).length > 0;
    const notes = G.steps.map((s, k) => {
      const pics = s.images || (s.image ? [s.image] : []);
      return `<article class="note${k % 2 ? " flip" : ""}">
        <figure class="note-pics${pics.length > 1 ? " many" : ""}${s.fit ? " fit" : ""}">${pics.map((p) => `<span class="snap"><img src="${E(p)}" alt=""></span>`).join("")}</figure>
        <div class="note-body">
          <p class="note-step"><span class="note-num">${k + 1}</span>${E(N(s.step || `Step ${k + 1}`))}</p>
          <h4>${E(N(s.title))} ${vi(s.titleVi)}</h4>
          ${formula(s.formula)}
          ${s.en ? `<p class="note-en">${E(N(s.en))}</p>` : ""}
          ${vi(s.vi, "p", "note-vi")}
          ${(s.examples || []).length ? `<ul class="examples">${s.examples.map(([en, v]) => `<li><button type="button" class="say-line" data-say="${E(en)}">${ICON.speaker}<span>${E(N(en))}</span></button>${vi(v)}</li>`).join("")}</ul>` : ""}
          ${hasSlides ? `<button type="button" class="btn btn-small note-flip" data-act="slides" data-lesson="${E(L.id)}" data-step="${k + 1}">${ICON.flip}<span>Step by step</span><span lang="vi">Xem từng bước</span></button>` : ""}
        </div>
      </article>`;
    }).join("");
    return `<section class="sec grammar" data-pea="grammar">
      ${secTitle("note", talk ? "Useful language" : "Field notes", talk ? "Câu giao tiếp" : "Ngữ pháp", talk ? "Read each step and say it aloud." : "Read one note at a time, then say the examples.", talk ? "Đọc từng bước và nói to." : "Đọc từng ghi chú, rồi nói to các câu ví dụ.")}
      <div class="notes">${notes}</div>
    </section>`;
  }

  /* ---------- sentence lab (builder) through binoculars ---------- */
  const blockHtml = (src) => K.blocks(src, (b, text) => (b.mark
    ? `<span class="mk">${E(N(b.mark))}</span>`
    : `<button type="button" class="hl-word${b.parts.length > 1 ? " split" : ` r-${b.parts[0].role}`}" data-say="${E(text)}">${b.parts.map((p) => `<span class="r-${p.role}">${E(N(p.text))}</span>`).join("")}</button>`));
  function labInner(L) {
    const B = L.builder;
    const picks = state.picks[L.id] || (state.picks[L.id] = (B.pickers || []).map(() => 0));
    const r = K.row(B, picks) || B.rows[0];
    const P0 = (B.pickers || [])[0];
    const picked = P0 && P0.options[picks[0]];
    const pic = r.image || (picked && picked.image) || L.stop;
    const count = Math.max(1, Math.min(r.count || 1, 4));
    const pickers = (B.pickers || []).map((P, k) => `<div class="lab-pick">
        <p class="lab-label">${E(P.label || "Pick one")} ${vi(P.labelVi)}</p>
        <div class="lab-opts">${P.options.map((o, j) => `<button type="button" class="lab-opt${o.image ? " has-pic" : ""}" data-act="pick" data-lesson="${E(L.id)}" data-k="${k}" data-j="${j}" aria-pressed="${picks[k] === j}">${o.image ? `<img src="${E(o.image)}" alt="">` : ""}<span>${E(N(o.label))}</span></button>`).join("")}</div>
      </div>`).join("");
    const legend = (B.legend || []).map(([role, label]) => `<span class="key"><i class="r-${E(role)}"></i>${E(label)}</span>`).join("");
    return `<div class="lab-view">
        <div class="binos${count > 1 ? " many" : ""}" role="img" aria-label="${E(picked ? picked.label : "the picture")}">
          <div class="binos-glass">${Array.from({ length: count }, () => `<img src="${E(pic)}" alt="">`).join("")}</div>
        </div>
        ${r.tag ? `<span class="lab-tag">${E(N(r.tag))}</span>` : ""}
      </div>
      <div class="lab-side">
        ${pickers}
        <div class="pad">
          <p class="pad-line"><span class="pad-who">Q</span><span class="pad-text">${blockHtml(r.q)}</span></p>
          ${vi(r.qVi, "p", "pad-vi")}
          <p class="pad-line"><span class="pad-who">A</span><span class="pad-text">${blockHtml(r.a)}</span></p>
          ${vi(r.aVi, "p", "pad-vi")}
          <button type="button" class="btn btn-small" data-act="hear-pair" data-lesson="${E(L.id)}">${ICON.speaker}<span>Hear both</span></button>
        </div>
        ${legend ? `<p class="legend">${legend}</p>` : ""}
      </div>`;
  }
  function labBlock(L) {
    return `<section class="sec lab-sec" data-pea="practice">
      ${secTitle("lab", "Sentence lab", "Ghép câu", L.builder.how || "Pick, look through the binoculars, then tap each coloured word.", "Chọn, nhìn qua ống nhòm, rồi chạm vào từng từ màu.")}
      <div class="lab" id="lab-${E(L.id)}">${labInner(L)}</div>
    </section>`;
  }

  /* ---------- film-strip story ---------- */
  function storyBlock(L) {
    const St = L.story, right = St.right || [];
    const frames = (St.panels || []).map((p, k) => `<figure class="frame">
        <span class="frame-photo"><img src="${E(p.image)}" alt="${E(p.alt || "")}"></span>
        <figcaption>${(p.lines || []).map(([who, en, v]) => `<p class="bubble${right.includes(who) ? " right" : ""}"><button type="button" data-say="${E(en)}"><b>${E(who)}</b> ${E(N(en))}</button>${vi(v)}</p>`).join("")}</figcaption>
        <span class="frame-no" aria-hidden="true">${k + 1}</span>
      </figure>`).join("");
    return `<section class="sec story-sec" data-pea="story">
      ${secTitle("film", "Photo story", "Truyện tranh", "Tap a line to hear it, or play the whole story.", "Chạm vào câu để nghe, hoặc nghe cả truyện.")}
      <div class="film">${frames}</div>
      <button type="button" class="btn btn-small" data-act="read-story" data-lesson="${E(L.id)}">${ICON.play}<span>Play the story</span></button>
    </section>`;
  }

  /* ---------- correction / rule ---------- */
  function oopsBlock(L) {
    const O = L.oops;
    if (!O.wrong) {
      return `<section class="sec rule"><div class="rule-stamp" aria-hidden="true">Explorer’s rule</div>
        <div><button type="button" class="rule-text" data-say="${E(O.right)}">${E(N(O.right))}</button>${vi(O.rightVi, "p", "rule-vi")}
        ${O.tip ? `<p class="rule-tip">${E(N(O.tip))} ${vi(O.tipVi)}</p>` : ""}</div></section>`;
    }
    return `<section class="sec fix">
      ${secTitle("alert", "Careful!", "Chú ý", "", "")}
      <div class="fix-card">
        <p class="fix-wrong"><s>${E(N(O.wrong))}</s></p>
        <p class="fix-right"><button type="button" data-say="${E(O.right)}">${ICON.speaker}<span>${E(N(O.right))}</span></button></p>
        <p class="fix-tip">${E(N(O.tip))} ${vi(O.tipVi)}</p>
      </div>
    </section>`;
  }

  /* ---------- quizzes (field test, practice trail, field guide mission) ---------- */
  function testBlock(L) {
    const n = Math.min(3, K.questions({ lesson: L.id }).length);
    if (!n) return "";
    return `<section class="sec test" data-pea="check">
      ${secTitle("check", "Field test", "Kiểm tra nhanh", `${n} quick questions about Day ${LESSONS.indexOf(L) + 1}.`, `${n} câu hỏi nhanh.`)}
      <div class="quiz" id="q-test-${E(L.id)}">${state.quiz[`test-${L.id}`] ? quizHtml(`test-${L.id}`) : `<button type="button" class="btn" data-act="start-test" data-lesson="${E(L.id)}">${ICON.play}<span>Start the field test</span></button>`}</div>
    </section>`;
  }
  function startQuiz(key, list, opts = {}) {
    state.quiz[key] = { list: list.map(K.prepare), at: 0, tries: 0, right: 0, built: [], locked: false, results: [], ...opts };
    drawQuiz(key);
  }
  const lessonName = (id) => { const i = LESSONS.findIndex((L) => L.id === id); return i < 0 ? "Mixed" : `Day ${i + 1}`; };
  function questionHtml(key, z, q) {
    const ans = (() => {
      if (q.mode === "mc" || q.mode === "tf") return `<div class="opts${q.mode === "tf" ? " tf" : ""}">${q.choices.map((c) => `<button type="button" class="opt" data-act="answer" data-key="${key}" data-v="${E(c)}">${E(N(c))}</button>`).join("")}</div>`;
      if (q.mode === "blank") return `<form class="typed" data-act="typed" data-key="${key}"><label class="sr" for="in-${key}">Your answer</label><input id="in-${key}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here"><button class="btn btn-small" type="submit">Check</button></form>`;
      const built = z.built.map((t, k) => `<button type="button" class="tile placed" data-act="unplace" data-key="${key}" data-k="${k}">${E(N(q.tiles[t]))}</button>`).join("");
      return `<div class="built" aria-live="polite">${built || '<span class="built-empty">Tap the words in order <span lang="vi">Chạm các từ theo thứ tự</span></span>'}</div>
        <div class="tiles">${q.tiles.map((w, t) => (z.built.includes(t) ? `<span class="tile gone" aria-hidden="true">${E(N(w))}</span>` : `<button type="button" class="tile" data-act="place" data-key="${key}" data-t="${t}">${E(N(w))}</button>`)).join("")}</div>
        <div class="tile-row"><button type="button" class="btn btn-small" data-act="check-tiles" data-key="${key}"${z.built.length !== q.tiles.length ? " disabled" : ""}>Check</button><button type="button" class="btn btn-ghost" data-act="clear-tiles" data-key="${key}">Clear</button></div>`;
    })();
    return `<div class="qcard mode-${q.mode}">
      <p class="q-meta"><span>Question ${z.at + 1} of ${z.list.length}</span><span class="q-lesson">${lessonName(q.lesson)}</span></p>
      <div class="q-main${q.image ? " has-pic" : ""}">
        ${q.image ? `<span class="snap q-pic"><img src="${E(q.image)}" alt=""></span>` : ""}
        <div class="q-body">
          ${q.passage ? `<p class="q-passage">${E(N(q.passage))}</p>` : ""}
          <p class="q-prompt"><button type="button" class="q-say" data-say="${E(q.prompt)}" aria-label="Hear the question">${ICON.speaker}</button><span>${E(N(q.prompt))}</span></p>
          ${ans}
          <p class="q-fb" id="fb-${key}" aria-live="polite"></p>
          <div class="q-after" id="after-${key}"></div>
        </div>
      </div>
    </div>`;
  }
  function endHtml(key, z) {
    const n = z.list.length, r = z.right;
    const msg = r === n ? "Perfect field work!" : r >= n / 2 ? "Good exploring!" : "Keep exploring!";
    const msgVi = r === n ? "Tuyệt vời!" : r >= n / 2 ? "Làm tốt lắm!" : "Cố gắng thêm nhé!";
    return `<div class="qdone"><p class="qdone-score">${prints(r, n)}<b>${r}</b> of ${n}</p><p class="qdone-msg">${msg} ${vi(msgVi)}</p>
      <button type="button" class="btn" data-act="again" data-key="${key}">${ICON.turn}<span>Try again</span></button></div>`;
  }
  const quizHtml = (key) => { const z = state.quiz[key]; return z.at >= z.list.length ? endHtml(key, z) : questionHtml(key, z, z.list[z.at]); };
  function drawQuiz(key) {
    const host = document.getElementById(`q-${key}`);
    if (host) host.innerHTML = quizHtml(key);
    if (key === "mission") drawGuidebook();
  }
  function feedback(key, html, cls) { const f = document.getElementById(`fb-${key}`); if (f) { f.className = `q-fb ${cls}`; f.innerHTML = html; } }
  function after(key, html) { const a = document.getElementById(`after-${key}`); if (a) a.innerHTML = html; }
  function settle(key, right, btn) {
    const z = state.quiz[key], q = z.list[z.at];
    if (z.locked) return;
    if (right) {
      z.locked = true; z.right++; z.results.push(true);
      if (btn) btn.classList.add("is-right");
      feedback(key, `${ICON.check} ${z.tries ? "Yes, that’s it!" : "Great job!"} ${vi(z.tries ? "Đúng rồi!" : "Giỏi lắm!")}`, "ok");
      K.say(K.spoken(q) || "Great job!");
      if (key === "practice") { const b = S.get("bank", {}); b[q.id] = z.tries ? "close" : "ok"; S.set("bank", b); }
      if (key === "mission") reveal();
      if (key.startsWith("test-") && z.right >= Math.ceil(z.list.length * 0.6)) { K.store.tick("days", key.slice(5)); refreshTabs(); }
      after(key, nextButton(key));
      return;
    }
    z.tries++;
    if (btn) { btn.classList.add("is-wrong"); btn.disabled = true; }
    if (z.tries === 1) {
      feedback(key, `Not yet. ${q.hint ? E(N(q.hint)) : "Try again!"} ${vi("Thử lại nhé!")}`, "try");
    } else {
      z.locked = true; z.results.push(false);
      feedback(key, `The answer is <b>${E(N(q.answer))}</b>. ${vi("Đáp án đúng ở trên.")}`, "miss");
      if (key === "practice") { const b = S.get("bank", {}); b[q.id] = "miss"; S.set("bank", b); }
      after(key, nextButton(key));
    }
  }
  const nextButton = (key) => `<button type="button" class="btn btn-small" data-act="next" data-key="${key}"><span>Next</span>${ICON.print}</button>`;

  /* ---------- field review ---------- */
  function renderReview() {
    const cards = K.words().filter((w) => !w.scene).map((w) => `<li><button type="button" class="flash${state.flipped.has(w.word) ? " is-flipped" : ""}" data-act="flip" data-word="${E(w.word)}">
        <span class="flash-front"><img src="${E(w.image)}" alt="${E(w.word)}"></span>
        <span class="flash-back"><b>${E(N(w.word))}</b>${vi(w.vi)}</span>
      </button></li>`).join("");
    const sums = (FINAL.summary || []).map((s, k) => `<article class="index-card ink-${inkOf(k)}">
        <p class="ic-day">Day ${k + 1} · ${E(N(s.lesson))}</p>
        <p class="ic-line"><span class="ic-tag">${E(s.cueLabel || "Ask")}</span><button type="button" data-say="${E(s.cue)}">${E(N(s.cue))}</button>${vi(s.cueVi)}</p>
        <p class="ic-line"><span class="ic-tag">${E(s.replyLabel || "Say")}</span><button type="button" data-say="${E(s.reply)}">${E(N(s.reply))}</button>${vi(s.replyVi)}</p>
        ${s.key ? `<p class="ic-key">${E(N(s.key))} ${vi(s.keyVi)}</p>` : ""}
      </article>`).join("");
    const stories = (FINAL.stories || []).map((st, k) => `<article class="script">
        <h4>${E(N(st.title))} ${vi(st.titleVi)}</h4>
        <ol>${st.lines.map(([who, en, v]) => `<li class="${(st.right || []).includes(who) ? "right" : ""}"><button type="button" data-say="${E(en)}"><b>${E(who)}:</b> ${E(N(en))}</button>${vi(v)}</li>`).join("")}</ol>
        <button type="button" class="btn btn-small" data-act="read-script" data-k="${k}">${ICON.play}<span>Play</span></button>
      </article>`).join("");
    return `<article class="day ink-olive" data-pea="review">
      <header class="day-head"><div>
        <p class="day-no">All days <span lang="vi">· Tất cả các ngày</span></p>
        <h2>Field review</h2>${vi("Ôn tập cả bài", "p", "day-vi")}
        ${FINAL.intro ? `<p class="day-sub">${E(N(FINAL.intro))} ${vi(FINAL.introVi)}</p>` : ""}
      </div><figure class="snap day-snap"><img src="${E((D.hero || {}).image)}" alt=""><figcaption>Review</figcaption></figure></header>
      <section class="sec" data-pea="vocab">${secTitle("binos", "All my specimens", "Tất cả từ vựng", "Tap a photo to turn it over and hear the word.", "Chạm vào ảnh để lật thẻ và nghe từ.")}
        <ul class="flashes">${cards}</ul></section>
      ${sums ? `<section class="sec" data-pea="grammar">${secTitle("note", "Notes from every day", "Ghi chú mỗi ngày", "", "")}<div class="index-cards">${sums}</div></section>` : ""}
      ${stories ? `<section class="sec">${secTitle("film", "The story again", "Đọc lại truyện", "", "")}<div class="scripts">${stories}</div></section>` : ""}
      ${missionBlock()}
    </article>`;
  }
  const items = () => (COLLECT.items && COLLECT.items.length ? COLLECT.items : K.words().filter((w) => w.image && !w.scene).slice(0, 10));
  function missionBlock() {
    const total = items().length;
    return `<section class="sec mission" data-pea="check">
      ${secTitle("flag", "Fill the field guide", "Hoàn thành sổ tay", K.fill(COLLECT.how || "{total} questions from every day. Each right answer adds one more page to the guide.", { total }), "Mỗi câu đúng thêm một trang vào sổ tay.")}
      <div class="guidebook" id="guidebook">${guidebookHtml()}</div>
      <div class="quiz" id="q-mission">${state.quiz.mission ? quizHtml("mission") : `<button type="button" class="btn" data-act="start-mission">${ICON.play}<span>Start the mission</span></button>`}</div>
    </section>`;
  }
  function guidebookHtml() {
    const found = new Set(state.found || []);
    const list = items(), total = list.length;
    return `<p class="board">${K.fill(COLLECT.board || "Found {n} of {total}", { n: found.size, total })} ${vi(K.fill(COLLECT.boardVi || "", { n: found.size, total }))}</p>
      <ul class="slots">${list.map((it, k) => `<li class="slot${found.has(k) ? " found" : ""}${state.lastFound === k ? " just" : ""}"><span class="slot-photo"><img src="${E(it.image)}" alt="${found.has(k) ? E(it.word) : ""}"></span><span class="slot-name">${found.has(k) ? E(N(it.word)) : "?"}</span></li>`).join("")}</ul>`;
  }
  function drawGuidebook() { const g = document.getElementById("guidebook"); if (g) g.innerHTML = guidebookHtml(); }
  function reveal() {
    const list = items(), found = new Set(state.found || []);
    const left = list.map((_, k) => k).filter((k) => !found.has(k));
    if (!left.length) return;
    const k = left[Math.floor(Math.random() * left.length)];
    found.add(k); state.found = [...found]; state.lastFound = k;
    drawGuidebook();
    const it = list[k];
    cheer(K.fill(COLLECT.got || "You found the {word}!", { word: N(it.word), vi: it.vi || "" }));
  }

  /* ---------- practice trail (question bank) ---------- */
  const MODES = [["mc", "Choose", "Chọn đáp án"], ["tf", "True or false", "Đúng hay sai"], ["blank", "Type", "Điền từ"], ["scramble", "Order words", "Sắp xếp từ"]];
  function renderPractice() {
    const opt = S.get("trail", { lesson: "all", modes: MODES.map((m) => m[0]), count: 10 });
    const bank = S.get("bank", {});
    const okCount = Object.values(bank).filter((v) => v === "ok").length;
    return `<article class="day ink-lake trail-page" data-pea="bank">
      <header class="trail-bar">
        <div><h2>Practice trail ${vi("Luyện tập")}</h2><p class="trail-score">${prints(Math.min(okCount, 10), 10)} ${okCount} of ${K.questions().length} right first time</p></div>
        <button type="button" class="btn btn-ghost" data-act="trail-options" aria-expanded="false" aria-controls="trail-options">${ICON.gear}<span>Options</span></button>
      </header>
      <form class="trail-options" id="trail-options" hidden data-act="trail-start">
        <label>Day <span lang="vi">Ngày</span>
          <select name="lesson"><option value="all"${opt.lesson === "all" ? " selected" : ""}>All days</option>${LESSONS.map((L, i) => `<option value="${E(L.id)}"${opt.lesson === L.id ? " selected" : ""}>Day ${i + 1}: ${E(N(L.title))}</option>`).join("")}</select></label>
        <fieldset><legend>Question types <span lang="vi">Dạng câu hỏi</span></legend>${MODES.map(([m, en, v]) => `<label class="check"><input type="checkbox" name="mode" value="${m}"${opt.modes.includes(m) ? " checked" : ""}> ${en} ${vi(v)}</label>`).join("")}</fieldset>
        <label>How many <span lang="vi">Số câu</span>
          <select name="count">${[10, 20, 0].map((c) => `<option value="${c}"${opt.count === c ? " selected" : ""}>${c || "All"}</option>`).join("")}</select></label>
        <button class="btn" type="submit">${ICON.play}<span>Start a new trail</span></button>
      </form>
      <div class="quiz quiz-big" id="q-practice">${state.quiz.practice ? quizHtml("practice") : ""}</div>
    </article>`;
  }
  function startPractice() {
    const opt = S.get("trail", { lesson: "all", modes: MODES.map((m) => m[0]), count: 10 });
    let list = K.questions({ lesson: opt.lesson, modes: opt.modes, shuffle: true });
    if (opt.lesson === "all") list = K.interleave(list);
    if (opt.count) list = list.slice(0, opt.count);
    if (!list.length) list = K.questions({ count: 10 });
    startQuiz("practice", list);
  }

  /* ---------- camp games ---------- */
  function renderGames() {
    return `<article class="day ink-volcano" data-pea="games">
      <header class="day-head"><div><p class="day-no">Play <span lang="vi">· Chơi</span></p><h2>Camp games</h2>${vi("Trò chơi ôn tập", "p", "day-vi")}
        <p class="day-sub">Choose the whole unit or one day, then pick a game. ${vi("Chọn cả bài hoặc một ngày, rồi chọn trò chơi.")}</p></div></header>
      <div class="games-host" id="games-host"></div>
    </article>`;
  }

  /* ---------- drawing a view ---------- */
  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "tabs") return renderTabs();
    if (view === "review") return renderReview();
    if (view === "practice") return renderPractice();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace(/^day-/, ""));
    return L ? renderDay(L) : renderDay(LESSONS[0]);
  }
  const page = document.getElementById("page");
  const tabs = document.getElementById("tabs");
  const refreshTabs = () => { if (tabs) tabs.innerHTML = renderTabs(); };
  function show(view, { scroll = true } = {}) {
    if (!VIEWS.includes(view)) view = VIEWS[0];
    K.quiet();
    state.view = view; S.set("view", view);
    if (location.hash.slice(1) !== view && history.replaceState) history.replaceState(null, "", `#${view}`);
    refreshTabs();
    if (!page) return;
    page.innerHTML = render(view);
    if (view === "games") {
      K.games.mount(document.getElementById("games-host"), { colors: {
        deep: "#3a4415", ink: "#2b2a1c", muted: "#5d5a45", paper: "#f7efd9", card: "#fffdf6", line: "#e2d3a8",
        accent: "#f6b93b", accentEdge: "#c98a12", good: "#5a8a28", bad: "#c94a26", cool: "#2f80b5", wood: "#7a5a2e", sky: "#8cc3e3",
        display: '"Baloo 2", system-ui, sans-serif', read: '"Lexend", system-ui, sans-serif' } });
    }
    if (view === "practice" && !state.quiz.practice) startPractice();
    if (scroll) {
      const j = document.getElementById("journal");
      if (j) j.scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" });
      page.focus({ preventScroll: true });
    }
  }

  /* ---------- the guide's little note ---------- */
  const toast = document.getElementById("toast");
  let toastTimer = 0;
  function cheer(text) {
    if (!toast || !text) return;
    const G = D.guide;
    toast.innerHTML = `${G && G.face ? `<img src="${E(G.face)}" alt="">` : ""}<p>${E(N(text))}</p>`;
    toast.hidden = false; toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove("on"); toast.hidden = true; }, 2600);
  }

  /* ---------- one listener for everything ---------- */
  function onClick(e) {
    const t = e.target.closest("[data-act],[data-view]");
    if (!t) return;
    if (t.dataset.view && !t.dataset.act) { e.preventDefault(); show(t.dataset.view); return; }
    const act = t.dataset.act, key = t.dataset.key;
    const L = t.dataset.lesson ? K.lesson(t.dataset.lesson) : null;
    switch (act) {
      case "open": e.preventDefault(); document.getElementById("journal").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" }); break;
      case "word": {
        const w = L.words.find((x) => x.word === t.dataset.word);
        K.say(w.word);
        const n = K.store.tick(`heard-${L.id}`, w.word);
        t.classList.add("is-heard");
        const tl = document.getElementById(`tally-${L.id}`); if (tl) tl.innerHTML = tally(L);
        if (n === L.words.length) cheer(`You spotted all ${n} words!`);
        break;
      }
      case "pick": {
        const picks = state.picks[L.id];
        picks[Number(t.dataset.k)] = Number(t.dataset.j);
        const lab = document.getElementById(`lab-${L.id}`); if (lab) lab.innerHTML = labInner(L);
        const r = K.row(L.builder, picks); if (r) K.say([K.sentence(r.q), K.sentence(r.a)]);
        break;
      }
      case "hear-pair": { const r = K.row(L.builder, state.picks[L.id]); if (r) K.say([K.sentence(r.q), K.sentence(r.a)]); break; }
      case "read-story": K.say((L.story.panels || []).flatMap((p) => (p.lines || []).map((l) => l[1]))); break;
      case "read-script": K.say(((FINAL.stories || [])[Number(t.dataset.k)] || { lines: [] }).lines.map((l) => l[1])); break;
      case "start-test": startQuiz(`test-${L.id}`, K.questions({ lesson: L.id, count: 3 })); break;
      case "start-mission": state.found = []; state.lastFound = null; startQuiz("mission", K.interleave(K.questions({ shuffle: true })).slice(0, items().length)); break;
      case "answer": settle(key, K.judge(state.quiz[key].list[state.quiz[key].at], t.dataset.v), t); break;
      case "place": { const z = state.quiz[key]; if (!z.locked) { z.built.push(Number(t.dataset.t)); drawQuiz(key); } break; }
      case "unplace": { const z = state.quiz[key]; if (!z.locked) { z.built.splice(Number(t.dataset.k), 1); drawQuiz(key); } break; }
      case "clear-tiles": { const z = state.quiz[key]; if (!z.locked) { z.built = []; drawQuiz(key); } break; }
      case "check-tiles": {
        const z = state.quiz[key], q = z.list[z.at];
        const right = K.judge(q, z.built.map((i) => q.tiles[i]));
        if (!right && z.tries === 0) { z.built = []; drawQuiz(key); }
        settle(key, right);
        break;
      }
      case "next": { const z = state.quiz[key]; z.at++; z.tries = 0; z.built = []; z.locked = false; drawQuiz(key); const h = document.getElementById(`q-${key}`); if (h) h.scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "nearest" }); break; }
      case "again": {
        if (key === "practice") startPractice();
        else if (key === "mission") { state.found = []; state.lastFound = null; startQuiz("mission", K.interleave(K.questions({ shuffle: true })).slice(0, items().length)); }
        else startQuiz(key, K.questions({ lesson: key.slice(5), count: 3 }));
        break;
      }
      case "slides": deck.open(L.id, { step: t.dataset.step, from: t }); break;
      case "flip": { const w = t.dataset.word; t.classList.toggle("is-flipped"); if (state.flipped.has(w)) state.flipped.delete(w); else { state.flipped.add(w); K.say(w); } break; }
      case "trail-options": { const f = document.getElementById("trail-options"); f.hidden = !f.hidden; t.setAttribute("aria-expanded", String(!f.hidden)); break; }
      default: break;
    }
  }
  function onSubmit(e) {
    const f = e.target;
    if (f.dataset.act === "typed") {
      e.preventDefault();
      const key = f.dataset.key, input = f.querySelector("input");
      if (!input.value.trim()) return;
      const right = K.judge(state.quiz[key].list[state.quiz[key].at], input.value);
      if (!right) input.select();
      settle(key, right);
    } else if (f.dataset.act === "trail-start") {
      e.preventDefault();
      const fd = new FormData(f);
      const modes = fd.getAll("mode");
      S.set("trail", { lesson: fd.get("lesson"), modes: modes.length ? modes : MODES.map((m) => m[0]), count: Number(fd.get("count")) });
      f.hidden = true;
      startPractice();
    }
  }

  /* ---------- grammar slides: a pocket notebook that flips one page at a time ----------
     Logic (opening, keys, swipes, answers, speech) is the kit's; this is only how Dino draws a page.
     The left page holds the taped photo, the right page the handwritten idea; a footprint trail shows the way. */
  const word = (b, { dim = false, hot = false } = {}, i = 0) => b.mark
    ? `<span class="fn-mark${dim ? " fn-old" : ""}">${E(N(b.mark))}</span>`
    : `<button type="button" class="hl-word${b.parts.length > 1 ? " split" : ` r-${b.parts[0].role}`}${dim ? " fn-old" : ""}${hot ? " fn-hot" : ""}" style="--i:${i}" data-say="${E(b.text)}">${b.parts.map((p) => `<span class="r-${p.role}">${E(N(p.text))}</span>`).join("")}</button>`;
  const fnLine = (src, sl, which) => {
    const live = sl.hot && sl.slot === which, known = sl.slot === "line2" && which === "line";
    let n = 0;
    return `<p class="fn-line">${K.slides.marked(src, live ? { from: sl.from, hot: true } : { from: known ? 99 : 0 }).map((b) => word(b, { dim: b.old && (live || known), hot: b.hot }, b.old ? 0 : n++)).join(" ")}</p>`;
  };
  function slidePage(v) {
    const sl = v.slide, L = v.L, steps = (L.grammar && L.grammar.steps) || [];
    const pics = sl.images || (sl.image ? [sl.image] : []);
    const left = pics.length ? `<div class="fn-left${pics.length > 1 ? " many" : ""}">${pics.map((p) => `<span class="snap"><img src="${E(p)}" alt=""></span>`).join("")}</div>` : "";
    const ask = sl.ask ? `<p class="fn-turn">Your turn <span lang="vi">Đến lượt em</span></p>${fnLine(sl.ask.q, {}, "q")}${v.shown
      ? `<div class="fn-answer">${fnLine(sl.ask.a, {}, "a")}${vi(sl.aVi, "p", "fn-vi")}</div>`
      : `<button type="button" class="btn btn-small fn-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}` : "";
    const right = [
      sl.top ? `<p class="fn-top">${E(N(sl.top))}</p>` : "",
      sl.pair ? `<p class="fn-line fn-pair">${word({ parts: [{ role: "be", text: sl.pair[0] }], text: sl.pair[0] })}<span class="fn-eq">=</span>${word({ parts: [{ role: "plain", text: sl.pair[1] }], text: sl.pair[1] })}</p>` : "",
      sl.bad ? `<p class="fn-bad"><span class="fn-x">${ICON.cross}</span><s>${E(N(sl.bad))}</s></p>` : "",
      sl.line ? `${sl.bad ? `<span class="fn-ok">${ICON.check}</span>` : ""}${fnLine(sl.line, sl, "line")}` : "",
      sl.line2 ? fnLine(sl.line2, sl, "line2") : "",
      sl.hot ? `<p class="fn-means"><b>${E(N(sl.piece))}</b> = ${vi(sl.means)}</p>` : "",
      ask,
      !sl.hot && sl.vi ? vi(sl.vi, "p", "fn-vi") : "",
    ].join("");
    const trail = v.groups.map((g) => {
      const name = String((steps[g.step - 1] || {}).step || `Step ${g.step}`).split(" · ")[1] || `Step ${g.step}`;
      return `<li class="${g.idx.includes(v.at) ? "here" : ""}"><span class="fn-step">${E(N(name))}</span><span class="fn-prints">${g.idx.map((j) => `<button type="button" data-deck="go" data-i="${j}" class="${j === v.at ? "now" : j < v.at ? "seen" : ""}" aria-label="Page ${j + 1}"${j === v.at ? ' aria-current="step"' : ""}>${ICON.print}</button>`).join("")}</span></li>`;
    }).join("");
    const day = LESSONS.findIndex((x) => x.id === L.id) + 1;
    return `<div class="fn ink-${inkOf(day - 1)}" data-dir="${v.dir}">
      <header class="fn-head"><p class="fn-title" id="fnTitle">Day ${day}: ${E(N(L.title))} ${vi(L.titleVi)}</p>
        <button type="button" class="fn-close" data-deck="close" aria-label="Close the notebook">${ICON.cross}</button></header>
      <article class="fn-spread${left ? "" : " no-pic"}${sl.whole ? " is-whole" : ""}${sl.ask ? " is-ask" : ""}" aria-live="polite">
        ${left}<div class="fn-right">${right}<button type="button" class="fn-say" data-deck="say" aria-label="Listen">${ICON.speaker}</button></div>
      </article>
      <footer class="fn-foot">
        <button type="button" class="fn-nav" data-deck="back" aria-label="Back"${v.first ? " disabled" : ""}>${ICON.left}</button>
        <ol class="fn-trail" aria-label="Page ${v.at + 1} of ${v.total}">${trail}</ol>
        <button type="button" class="btn fn-next" data-deck="next">${v.last ? `<span>Close the notebook</span>${ICON.check}` : `<span>Next</span>${ICON.right}`}</button>
      </footer>
    </div>`;
  }
  const deck = K.slides.deck({ el: document.getElementById("slides"), draw: slidePage, label: "Grammar, step by step" });
  if (deck.el && deck.el.setAttribute) deck.el.setAttribute("aria-labelledby", "fnTitle");

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question: (q) => questionHtml("smoke", { at: 0, list: [q], built: [] }, K.prepare(q)), show, deck };

  /* ---------- start ---------- */
  const landing = document.getElementById("landing");
  if (landing) landing.innerHTML = renderLanding();
  document.addEventListener("click", onClick);
  document.addEventListener("submit", onSubmit);
  K.wireSpeech(document);
  /* Vietnamese on or off, remembered */
  const viBtn = document.getElementById("viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); if (viBtn) viBtn.setAttribute("aria-pressed", String(on)); S.set("vi", on); };
  setVi(S.get("vi", true) !== false);
  if (viBtn) viBtn.addEventListener("click", () => setVi(document.body.classList.contains("no-vi")));
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== state.view) show(h); });
  show(state.view, { scroll: VIEWS.includes((location.hash || "").slice(1)) });
})();
