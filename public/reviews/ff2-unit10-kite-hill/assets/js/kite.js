/* Kite Hill Weather: this unit's own design.
   A little weather station on a windy hill: a seven-day forecast strip is the lesson menu, and each day has its own sky.
   Words are windows that open onto the weather, grammar is the station's weather board, the builder is a weather machine,
   and the big review flies a kite one bow higher for every right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- weather drawings (inline, so they stay sharp at any size) ---------- */
  const CLOUD = (x = 0, y = 0, fill = "#fff") => `<path transform="translate(${x} ${y})" d="M14 38a10 10 0 0 1 1-20 14 14 0 0 1 27-3 11.5 11.5 0 0 1 2 23z" fill="${fill}" stroke="#353a86" stroke-width="2.4" stroke-linejoin="round"/>`;
  const SUN = (cx, cy, r) => `<g stroke="#353a86" stroke-width="2.4" stroke-linecap="round"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffc531"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M${cx} ${cy - r - 4}v-5" transform="rotate(${a} ${cx} ${cy})"/>`).join("")}</g>`;
  const ICONS = {
    sun: SUN(28, 28, 12),
    rain: `${CLOUD(0, -4, "#d8e6f7")}<g stroke="#1c69b0" stroke-width="3.2" stroke-linecap="round"><path d="M19 41l-3 7M29 41l-3 7M39 41l-3 7"/></g>`,
    snow: `${CLOUD(0, -4)}<g fill="#fff" stroke="#353a86" stroke-width="1.8"><circle cx="18" cy="43" r="3"/><circle cx="29" cy="49" r="3"/><circle cx="40" cy="43" r="3"/></g>`,
    wind: `<g fill="none" stroke="#353a86" stroke-width="3.2" stroke-linecap="round"><path d="M6 20h28a6 6 0 1 0-6-7"/><path d="M6 30h38a6 6 0 1 1-6 7"/><path d="M10 40h14"/></g>`,
    night: `<path d="M34 10a19 19 0 1 0 12 30 16 16 0 0 1-12-30z" fill="#ffe28a" stroke="#353a86" stroke-width="2.4" stroke-linejoin="round"/><g fill="#353a86"><circle cx="45" cy="14" r="2"/><circle cx="50" cy="26" r="1.6"/></g>`,
    cloud: `${SUN(37, 18, 8)}${CLOUD(-4, 6)}`,
    sunset: `<g stroke="#353a86" stroke-width="2.4" stroke-linecap="round"><path d="M13 38a15 15 0 0 1 30 0z" fill="#ff8a5c"/><path d="M28 14v-6M10 22l5 4M46 22l-5 4M5 38h46M12 46h32" fill="none"/></g>`,
  };
  const icon = (sky, cls = "wx") => `<svg class="${cls}" viewBox="0 0 56 56" aria-hidden="true">${ICONS[sky] || ICONS.sun}</svg>`;
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BOW = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M20 12L4 3v18zM20 12l16-9v18z" fill="currentColor" stroke="#353a86" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="12" r="4" fill="#fff" stroke="#353a86" stroke-width="2"/></svg>';
  const KITE = '<svg viewBox="0 0 80 100" aria-hidden="true"><path d="M40 4l34 36-34 56L6 40z" fill="#d9442f" stroke="#353a86" stroke-width="3" stroke-linejoin="round"/><path d="M40 4v92M6 40h68" stroke="#353a86" stroke-width="2"/><path d="M40 4l34 36H40zM40 40v56L6 40z" fill="#ffc531" opacity=".9"/></svg>';

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(" + ").map((t) => `<span class="slot">${esc(nice(t))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="general"><p class="general-label">General structure <span lang="vi">Cấu trúc chung</span></p>
    <ol class="arrows">${list.map(([from, to, why], i) => `<li><span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(from))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-new">${esc(nice(to))}</span><span class="ar-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol></div>` : "");
  const card = (cls, pea, title, titleVi, body, attr = "") => `<section class="card ${cls}"${pea ? ` data-pea="${pea}"` : ""}${attr}><h3>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Xem dự báo</span></button>
      </div>`;
  }

  /* ---------- the forecast strip ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const days = LESSONS.map((L) => {
      const n = heardIn(L);
      return `<li><button type="button" class="day sky-${L.sky}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(L.day)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} windows opened">
        <span class="day-name" aria-hidden="true">${esc(L.day.slice(0, 3))}</span>${icon(L.sky)}<span class="day-title" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="day-meter" aria-hidden="true"><i style="width:${Math.round((n / L.words.length) * 100)}%"></i></span></button></li>`;
    }).join("");
    const extra = [["review", "Fly the kite", "Thả diều"], ["bank", "Questions", "Câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="forecast" aria-label="The week">${days}</ol><ul class="tabs">${extra}</ul>`;
  }

  /* ---------- windows (words) ---------- */
  function windowCard(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="win${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="win-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="win-pane"><img src="${w.image}" alt="" loading="lazy">${icon("sun", "win-star")}</span>
        <span class="win-sill"><span class="win-word">${esc(nice(w.word))}</span><span class="win-vi" lang="vi">${esc(w.vi)}</span></span>
      </button>
      ${w.model ? `<button type="button" class="win-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return card("windows", "vocab", talk ? "Words for making plans" : "Look out of the window", talk ? "Từ để hẹn đi chơi" : "Nhìn ra cửa sổ",
      `<p class="how">Tap a window to hear the word.${vi("Chạm vào cửa sổ để nghe từ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} windows opened <span lang="vi">cửa sổ đã mở</span></p>
       <ul class="win-grid" style="--cols:${L.cols || 3}">${L.words.map((w) => windowCard(w, L)).join("")}</ul>`);
  }

  /* ---------- the weather board (grammar) ---------- */
  function boardBlock(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return card("weatherboard", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || "Ngữ pháp",
      `<ol class="steps">${G.steps.map((s, i) => `<li class="step">
          <div class="step-top"><span class="step-no" aria-hidden="true">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4><img class="step-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></div>
          ${formula(s.formula)}${arrows(s.arrows)}
          <p class="step-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="step-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the weather machine (builder) ---------- */
  const picks = {};
  function machine(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const weather = (B.pickers[0].options[p[0]] || {}).image;
    return card("machine", "", "Weather machine", "Máy thời tiết",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="dials">${B.pickers.map((pk, i) => `<div class="dial" role="group" aria-label="${esc(pk.label)}"><p class="dial-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="dial-opts">${pk.options.map((o, j) => `<button type="button" class="knob${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="machine-screen"><figure class="screen-now"><img src="${weather}" alt=""></figure><figure class="screen-do"><img src="${pic}" alt=""></figure>
         <div class="screen-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="screen-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story and watch-out ---------- */
  function storyBlock(st) {
    return card("news", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        <span class="frame-no" aria-hidden="true">${i + 1}</span>${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function oops(o) {
    return card("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-row"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}</div><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceAt = {};
  const practiceOf = (L) => K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false });
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return card("quizcard", "practice", "Your forecast", "Đến lượt em",
      `<p class="q-count">${i + 1} / ${list.length}<span class="q-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="paper" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], after = LESSONS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="sky-head sky-${L.sky}">${icon(L.sky, "wx-big")}<div>
        <p class="sky-day">${esc(L.day)}${vi(L.dayVi)}</p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="sky-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="sky-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${boardBlock(L)}${L.builder ? machine(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-day"><button type="button" data-go="${next}">${after ? `On to ${esc(after.day)}` : "Fly the kite"} <span lang="vi">${after ? esc(after.dayVi) : "Thả diều"}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: fly the kite ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const bows = () => store.ticked("kite");
  const flyQ = () => POOL[store.get("kiteAt", 0) % POOL.length];
  const countText = () => `${esc(K.fill(COL.board, { n: bows().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: bows().size, total: ITEMS.length }))}`;
  function flight() {
    const f = bows(), full = f.size >= ITEMS.length;
    return `<div class="flight${full ? " is-full" : ""}" id="flight">
      <div class="air" style="--up:${(f.size / ITEMS.length).toFixed(3)}">
        ${full ? '<svg class="rainbow" viewBox="0 0 200 100" aria-hidden="true">' + ["#d9442f", "#ff8a5c", "#ffc531", "#1b744d", "#1c69b0"].map((c, i) => `<path d="M${10 + i * 8} 100a${90 - i * 8} ${90 - i * 8} 0 0 1 ${180 - i * 16} 0" fill="none" stroke="${c}" stroke-width="8"/>`).join("") + "</svg>" : ""}
        <div class="kite-rig">${KITE}<ol class="tail">${ITEMS.map((w, i) => (f.has(String(i))
          ? `<li class="bow is-on b-${i % 4}">${BOW}<span>${esc(nice(w.word))}</span></li>`
          : `<li class="bow">${BOW}<span class="sr">Bow ${i + 1}, not tied yet</span></li>`)).join("")}</ol></div>
      </div>
      <div class="ground">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="bow-count" aria-live="polite">${countText()}</p></div></div>
      ${full ? `<div class="flight-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-kite-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="paper" data-flow="kite"><p class="how">${esc(COL.how)}</p>${question(flyQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="sky-head sky-wind">${icon("wind", "wx-big")}<div><h2 id="h-review">Fly the kite${vi("Thả diều")}</h2><p class="sky-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${card("kite-card", "", "The big kite", "Con diều to", flight())}
      ${card("recap", "", "One line from every day", "Mỗi ngày một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card">${icon(LESSONS[i].sky)}<h4>${esc(LESSONS[i].day)}: ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="card again"><summary>Read the stories again <span lang="vi">Đọc lại truyện</span></summary>${LESSONS.filter((L) => L.story).map((L) => storyBlock(L.story)).join("")}</details>
    </section>`;
  }

  /* ---------- the question bank ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Questions${vi("Câu hỏi")}</h2>
      <label>Day <span lang="vi">Ngày</span> <select id="bankFilter">${[["all", "All days"], ...LESSONS.map((L) => [L.id, `${L.day}: ${nice(L.title)}`])]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="paper">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    const L = K.lesson(current.replace("lesson-", ""));
    if (document.body) document.body.dataset.sky = L ? L.sky : "wind";
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c58f00", cool: C.accent2, good: C.accent4, bad: "#c23a26", display: "Paytone One", read: "Quicksand" } });
    /* bring the open day into view along the strip only: never scroll the page itself */
    const cur = $("#nav .day[aria-current]"), rail = $("#nav .forecast"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: the station screen ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="station sky-${L.sky || "sun"}" data-dir="${v.dir || ""}">
      <header class="station-top">${icon(L.sky)}<p>${esc(L.day || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="station-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="screen${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="screen-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="screen-text">${sl.top ? `<p class="screen-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="puffs" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="station-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="station-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="station-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Weather board" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(box, el) {
    if (!box || box.dataset.done) return;
    const q = byId[box.dataset.q], fb = box.querySelector(".feedback"), g = given(box, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(box.dataset.tries || 0) + 1;
    box.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đây là đáp án đúng.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "kite") {
      store.set("kiteAt", store.get("kiteAt", 0) + 1);
      if (ok) {
        const f = bows(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("kite", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (bows().size >= ITEMS.length) { $("#flight").outerHTML = flight(); return; }
          const li = document.querySelectorAll(".bow")[k];
          if (li) { li.classList.add("is-on", "just-on", `b-${k % 4}`); li.innerHTML = `${BOW}<span>${esc(nice(ITEMS[k].word))}</span>`; }
          const air = $(".air"); if (air) air.style.setProperty("--up", (bows().size / ITEMS.length).toFixed(3));
          const cnt = $(".bow-count"); if (cnt) cnt.innerHTML = countText();
        }
      }
      msg += ` <button type="button" class="go-on" data-kite-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".win");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-open");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) {
      picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = machine(K.lesson(d.lesson));
      const again = $(`[data-maker="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (again) again.focus({ preventScroll: true });
      return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quizcard").outerHTML = practice(L); return; }
    if (d.kiteNext != null || d.kiteReset != null) { if (d.kiteReset != null) { store.set("kite", []); store.set("kiteAt", 0); } $("#flight").outerHTML = flight(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

  /* reading aloud on its own (after an answer) starts off; every listen button still speaks when tapped */
  const autoBtn = $("#autoToggle");
  const setAuto = (on) => { autoBtn.setAttribute("aria-pressed", String(on)); store.set("auto", on); if (!on) K.quiet(); };
  autoBtn.addEventListener("click", () => setAuto(autoBtn.getAttribute("aria-pressed") !== "true"));
  setAuto(store.get("auto", false));
  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const first = typeof location !== "undefined" ? decodeURIComponent((location.hash || "").slice(1)) : "";
  show(VIEWS.includes(first) ? first : VIEWS[0], { scroll: VIEWS.includes(first) });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
