/* Rosy’s Milkshake Diner: this unit's own design.
   A little retro diner by the sea. The lesson menu is the jukebox selector (one song key per lesson, A1 to F6),
   words are round paper coasters that get a cherry stamp once heard, grammar is spelled out on a black felt letter
   board, the builder is the order counter with a ticket, stories are printed on paper placemats, and the big review
   fills a tall sundae glass, one scoop per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const KEYS = ["A1", "B2", "C3", "D4", "E5", "F6", "G7", "H8"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span class="say-en">${esc(nice(en))}</span>${vi(viText)}</button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((form) => `<p class="formula">${form.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="felt">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n">${k + 1}</span>
      <span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b>
      <span class="a-why">${esc(nice(whyEn || ""))}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const record = (pic) => `<span class="rec" aria-hidden="true"><span class="rec-label"><img src="${pic}" alt=""></span></span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero, G = U.guide;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="neon">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Chọn bài hát</span></button>
      </div>
      ${G ? `<img class="landing-guide" src="${G.image}" alt="${esc(G.alt)}">` : ""}`;
  }

  /* ---------- the jukebox selector ---------- */
  const heardSet = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heardSet().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const keys = LESSONS.map((L, i) => {
      const n = heardIn(L), here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="jkey${here ? " is-down" : ""}${n >= L.words.length ? " is-played" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Song ${KEYS[i]}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${record(L.stop || L.words[0].image)}
        <span class="jkey-code" aria-hidden="true">${KEYS[i]}</span><span class="jkey-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Sundae", "Ly kem", "★"], ["bank", "Order pad", "Sổ gọi món", "✎"], ["games", "Arcade", "Trò chơi", "♪"]]
      .map(([v, t, tv, ic]) => `<li class="is-extra"><button type="button" class="jtab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="jtab-ic" aria-hidden="true">${ic}</span><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="juke"><p class="juke-top" aria-hidden="true"><span>Select a song</span></p><ol class="juke-keys">${keys}${extra}</ol></div>`;
  }

  /* ---------- coasters (words) ---------- */
  function coaster(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = heardSet().has(key);
    return `<li class="coaster c${i % 4}${heard ? " is-heard" : ""}">
      <button type="button" class="coaster-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="coaster-pic${w.fit ? " is-fit" : ""}"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="coaster-word">${esc(nice(w.word))}</span><span class="coaster-vi" lang="vi">${esc(w.vi)}</span>
        <span class="stamp" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="11" cy="21" r="7"/><circle cx="21" cy="23" r="6"/><path d="M11 14C12 8 16 5 22 4M21 17c0-5 1-9 1-13"/></svg></span>
      </button>
      ${w.model ? `<button type="button" class="coaster-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("coasters-wrap", "vocab", L.grammar && L.grammar.kind === "talk" ? "Food on the coasters" : "On the coasters", "Từ vựng trên lót ly",
      `<p class="how">Tap a coaster to hear it. Each one you hear gets a cherry stamp.${vi("Chạm vào lót ly để nghe. Lót ly nào đã nghe sẽ được đóng dấu quả anh đào.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stamped <span lang="vi">đã đóng dấu</span></p>
       <ul class="coasters" style="--cols:${L.cols || 3}">${L.words.map((w, i) => coaster(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the felt letter board (grammar) ---------- */
  function letterBoard(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("board", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="steps">${G.steps.map((s, i) => `<li class="step">
          <div class="step-board">
            <h4><span class="step-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">General structure${vi("Cấu trúc chung")}</p>
            ${formula(s.formula)}
          </div>
          <div class="step-body">
            <div class="step-pics">${(s.images || [s.image]).filter(Boolean).slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            ${arrows(s.arrows)}
            <p class="step-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="step-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button>
          </div></li>`).join("")}</ol>`);
  }

  /* ---------- the order counter (builder) ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean) || L.stop;
    return panel("counter", "", "At the counter", "Ở quầy gọi món",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="counter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="ticket"><img src="${pic}" alt="">
         <div class="ticket-lines">${[[r.q, r.qVi, B.askLabel, B.askLabelVi], [r.a, r.aVi, B.answerLabel, B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<p class="ticket-lab">${esc(lab || "")}${vi(labVi)}</p><button type="button" class="ticket-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-counter="${esc(L.id)}"`);
  }

  /* ---------- placemat story, song sheet, chant, watch-out ---------- */
  function placemat(st) {
    return panel("placemat", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="line${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function songSheet(S) {
    return panel("songsheet", "", S.title, S.titleVi,
      `<div class="sheet"><img src="${S.image}" alt="" loading="lazy">
        <div class="verses">${S.verses.map((v) => `<div class="verse">${listen(v.join(" "), "", "say say-verse")}${v.map((l) => `<p>${esc(nice(l))}</p>`).join("")}</div>`).join("")}</div></div>`);
  }
  function chant(T) {
    const mark = (l) => esc(nice(l)).replace(/\b(gr|br|fr)(?=[a-z])/gi, '<b class="blend">$1</b>');
    return panel("chantcard", "", T.title, T.titleVi,
      `<div class="sheet"><img src="${T.image}" alt="" loading="lazy"><div class="chant-lines">${listen(T.lines.join(" "), "", "say say-verse")}${T.lines.map((l) => `<p>${mark(l)}</p>`).join("")}</div></div>`);
  }
  const napkin = (O) => (O ? `<aside class="napkin" aria-label="Watch out">${O.wrong ? `<p class="nap-wrong"><span aria-hidden="true">✗</span><span class="sr">Not: </span>${esc(nice(O.wrong))}</p>` : ""}
      <p class="nap-right"><span aria-hidden="true">✓</span>${listen(O.right, O.rightVi, "say say-plain")}</p><p class="nap-tip">${esc(nice(O.tip))}${vi(O.tipVi)}</p></aside>` : "");

  /* ---------- questions ---------- */
  const tries = {};
  function question(q) {
    const p = K.prepare(q), done = store.ticked("done").has(q.id);
    let body;
    if (p.choices) body = `<div class="opts">${p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.tiles) body = `<p class="built" aria-live="polite" data-built></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="tile" data-tile="${esc(t)}" data-ti="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <p class="q-tools"><button type="button" class="q-btn" data-undo>Undo <span lang="vi">Xóa</span></button><button type="button" class="q-btn is-main" data-check>Check <span lang="vi">Kiểm tra</span></button></p>`;
    else body = `<p class="typed"><input type="text" autocomplete="off" spellcheck="false" aria-label="Your answer" data-type><button type="button" class="q-btn is-main" data-check>Check <span lang="vi">Kiểm tra</span></button></p>`;
    return `<div class="q${done ? " is-done" : ""}" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="" loading="lazy">` : ""}
      <div class="q-main"><p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote class="q-passage">${esc(nice(q.passage))}</blockquote>` : ""}${body}
      <p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const qById = (id) => K.questions().find((x) => x.id === id);
  function answer(box, given) {
    const q = qById(box.dataset.q), ok = K.judge(q, given), fb = $(".feedback", box);
    tries[q.id] = (tries[q.id] || 0) + (ok ? 0 : 1);
    box.classList.toggle("is-right", ok); box.classList.toggle("is-wrong", !ok);
    if (ok) {
      fb.textContent = "Yes! Well done."; store.tick("done", q.id); box.classList.add("is-done"); if (store.get("auto", false)) K.say(K.spoken(q));
      if (box.closest("[data-sundae]")) scoop();
    } else fb.textContent = tries[q.id] >= 2 ? `The answer: ${nice(q.answer)}` : (q.hint ? nice(q.hint) : "Not yet. Try again!");
    return ok;
  }

  /* ---------- the sundae (big review) ---------- */
  const ITEMS = (U.collect.items || []).slice(0, 12);
  const POOL = K.interleave(K.questions().filter((q) => q.lesson !== "mix" && ["mc", "tf"].includes(q.mode))).slice(0, ITEMS.length);
  const scoops = () => Math.min(store.get("scoops", 0), ITEMS.length);
  function scoop() { store.set("scoops", scoops() + 1); setTimeout(() => show("review", { scroll: false }), 900); }
  function renderReview() {
    const F = U.final, n = scoops(), total = ITEMS.length, q = POOL[n];
    const glass = ITEMS.map((it, i) => `<li class="scoop s${i % 4}${i < n ? " is-in" : ""}"><img src="${it.image}" alt=""><span>${esc(nice(it.word))}${i < n ? "" : '<span class="sr"> (not yet)</span>'}</span></li>`).join("");
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="song-head"><span class="song-code">★</span><div><h2 id="h-review">The big sundae${vi("Ly kem khổng lồ")}</h2><p>${esc(nice(F.intro))}${vi(F.introVi)}</p></div></header>
      <div class="sundae-wrap">
        <div class="sundae"><p class="sundae-count">${esc(K.fill(U.collect.board, { n, total }))}${vi(K.fill(U.collect.boardVi, { n, total }))}</p>
          <ol class="glass" aria-label="Sundae glass">${glass}</ol><span class="glass-foot" aria-hidden="true"></span></div>
        <div class="sundae-q" data-sundae>${n >= total ? `<p class="cheer">${esc(U.collect.all)}${vi(U.collect.allVi)}</p><img class="cheer-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}"><button type="button" class="q-btn is-main" data-reset-sundae>${esc(U.collect.again)} <span lang="vi">${esc(U.collect.againVi)}</span></button>`
          : `<p class="how">${esc(U.collect.how)}${vi("Trả lời một câu để thêm một viên kem.")}</p>${question(q)}`}</div>
      </div>
      ${panel("recap", "", "Today’s menu", "Thực đơn hôm nay", `<ol class="menu">${F.summary.map((s, i) => `<li><span class="menu-code">${KEYS[i]}</span><div><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-plain")}${s.reply ? listen(s.reply, s.replyVi, "say say-plain") : ""}<p class="menu-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></div></li>`).join("")}</ol>`)}
    </section>`;
  }

  /* ---------- order pad (question bank) and arcade (games) ---------- */
  let bankLesson = "all";
  function renderBank() {
    const list = K.questions().filter((q) => bankLesson === "all" || q.lesson === bankLesson);
    const chips = [["all", "All"], ...LESSONS.map((L, i) => [L.id, KEYS[i]]), ["mix", "Mix"]]
      .map(([id, t]) => `<button type="button" class="chip" data-bank="${id}" aria-pressed="${bankLesson === id}">${esc(t)}</button>`).join("");
    return `<section class="pad" data-pea="bank" aria-labelledby="h-bank"><header class="song-head"><span class="song-code">✎</span><div><h2 id="h-bank">The order pad${vi("Sổ gọi món")}</h2>
      <p>Every question in the unit. ${store.ticked("done").size} done.${vi("Tất cả câu hỏi của bài.")}</p></div></header>
      <details class="pad-filter"><summary>Pick a song <span lang="vi">Chọn bài</span></summary><div class="chips" role="group" aria-label="Lesson">${chips}</div></details>
      <div class="pad-list">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section class="arcade" data-pea="games" aria-labelledby="h-games"><header class="song-head"><span class="song-code">♪</span><div><h2 id="h-games">The arcade${vi("Góc trò chơi")}</h2>
    <p>Play the review games with everything from this unit.${vi("Chơi trò chơi ôn tập với cả bài.")}</p></div></header><div id="gamesHost" class="games-host"></div></section>`;

  /* ---------- a lesson ---------- */
  function renderLesson(L) {
    const i = LESSONS.indexOf(L);
    const practice = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 3 });
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="song-head"><span class="song-code">${KEYS[i]}</span><div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${vocab(L)}
      ${L.story && i === 0 ? placemat(L.story) : ""}
      ${L.song ? songSheet(L.song) : ""}
      ${L.chant ? chant(L.chant) : ""}
      ${L.story && i !== 0 ? placemat(L.story) : ""}
      ${letterBoard(L)}
      ${L.builder ? counter(L) : ""}
      ${napkin(L.oops)}
      ${panel("practice", "practice", "Your turn", "Đến lượt em", practice.map(question).join(""))}
      <p class="next">${i < LESSONS.length - 1 ? `<button type="button" class="q-btn is-main" data-go="lesson-${LESSONS[i + 1].id}">Next song: ${KEYS[i + 1]} <span lang="vi">Bài tiếp theo</span></button>`
        : '<button type="button" class="q-btn is-main" data-go="review">Make the sundae <span lang="vi">Làm ly kem</span></button>'}</p>
    </section>`;
  }

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    K.quiet();
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    document.body.dataset.view = current;
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: "#ffcf5a", accentEdge: "#d9a32c", good: "#13706c", bad: C.accent2, cool: C.accent4, line: "#e7cdb8", display: "Lobster", read: "'Baloo 2'" } });
    if (location.hash.slice(1) !== current) history.replaceState(null, "", `#${current}`);
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* ---------- grammar slides: a letter board on a stand ---------- */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    const dots = v.list.map((_, i) => `<button type="button" class="sl-dot${i === v.at ? " is-on" : ""}" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join("");
    return `<div class="sl" data-dir="${v.dir || ""}"><button type="button" class="sl-x" data-deck="close" aria-label="Close">×</button>
      <div class="sl-board">
        ${sl.top ? `<p class="sl-top">${esc(nice(sl.top))}</p>` : ""}
        ${pics.length ? `<div class="sl-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        ${sl.pair ? `<p class="sl-pair"><span>${esc(nice(sl.pair[0]))}</span> = <span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="sl-bad"><span aria-hidden="true">✗</span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="sl-means"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="q-btn is-main" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}` : ""}
        ${!sl.hot && sl.vi ? vi(sl.vi, "p") : ""}
      </div>
      <p class="sl-nav"><button type="button" class="q-btn" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="q-btn" data-deck="say">${EAR} Listen</button>
        <button type="button" class="q-btn is-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></p>
      <p class="sl-dots">${dots}</p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Letter board" });

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const sb = t.closest("[data-slides]");
    if (sb) { deck.open(sb.dataset.slides, { step: sb.dataset.step, from: sb }); return; }
    const go = t.closest("[data-go]");
    if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); return; }
    const wd = t.closest("[data-word]");
    if (wd) {
      const [id] = wd.dataset.word.split(":"), L = K.lesson(id);
      store.tick("heard", wd.dataset.word); wd.closest(".coaster").classList.add("is-heard");
      const got = $(`[data-got="${CSS.escape(id)}"]`); if (got) got.textContent = heardIn(L);
      $("#nav").innerHTML = renderNav();
      return;
    }
    const pk = t.closest("[data-pick]");
    if (pk) { const L = pk.dataset.lesson; picks[L][+pk.dataset.pick] = +pk.dataset.opt; const sec = pk.closest("[data-counter]"); sec.outerHTML = counter(K.lesson(L)); return; }
    const box = t.closest("[data-q]");
    if (box) {
      const a = t.closest("[data-answer]");
      if (a) { if (answer(box, a.dataset.answer)) box.querySelectorAll("[data-answer]").forEach((b) => b.classList.toggle("is-picked", b === a)); else a.classList.add("is-no"); return; }
      const tile = t.closest("[data-tile]");
      if (tile && !tile.disabled) { tile.disabled = true; const out = $("[data-built]", box); out.dataset.list = JSON.stringify([...JSON.parse(out.dataset.list || "[]"), tile.dataset.tile]); out.textContent = nice(JSON.parse(out.dataset.list).join(" ")); return; }
      if (t.closest("[data-undo]")) { const out = $("[data-built]", box), list = JSON.parse(out.dataset.list || "[]"), last = list.pop(); out.dataset.list = JSON.stringify(list); out.textContent = nice(list.join(" ")); const back = [...box.querySelectorAll("[data-tile]")].reverse().find((b) => b.disabled && b.dataset.tile === last); if (back) back.disabled = false; return; }
      if (t.closest("[data-check]")) { const out = $("[data-built]", box); if (out) answer(box, JSON.parse(out.dataset.list || "[]")); else answer(box, $("[data-type]", box).value); return; }
    }
    const bk = t.closest("[data-bank]");
    if (bk) { bankLesson = bk.dataset.bank; show("bank", { scroll: false }); $(".pad-filter").open = true; return; }
    if (t.closest("[data-reset-sundae]")) { store.set("scoops", 0); show("review", { scroll: false }); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) { const box = e.target.closest("[data-q]"); answer(box, e.target.value); }
  });
  /* reading answers aloud on its own starts off; every listen button still speaks when tapped */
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
  const start = location.hash.slice(1);
  show(VIEWS.includes(start) ? start : VIEWS[0], { scroll: false });
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== current) show(h); });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
