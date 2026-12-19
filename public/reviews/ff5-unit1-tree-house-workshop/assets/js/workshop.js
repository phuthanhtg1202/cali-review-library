/* Tree House Workshop: this unit's own design.
   Libby's workshop under a big tree. A yellow tape measure pulled across the top is the lesson menu (each lesson is a
   numbered mark that gets a pencil tick when its words are heard), the words are tool tags hanging on a pegboard, the
   grammar is drawn as white-line blueprints, practice comes as job tickets, and the big review builds a tree house one
   part per right answer, from a dashed blueprint outline to real wood.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const label = (L) => (L.id === "1" ? "1–2" : L.id);
  const lessonWord = (L) => (L.id === "1" ? "Lessons" : "Lesson");
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  /* the general structure, drawn as parts on a blueprint */
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="part">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="dims">${rows.map(([a, b, why], k) => `<li><span class="dim-n" aria-hidden="true">${k + 1}</span>
    <span class="dim-from">${esc(nice(a))}</span><span class="dim-arrow" aria-label="becomes">→</span><b class="dim-to">${esc(nice(b))}</b><span class="dim-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const sheet = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="plank-sign">${U.meta.titleWords.map((t, i) => `<span class="plank plank-${i + 1}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở xưởng</span></button>
        <p class="landing-course">${esc(U.meta.course)} · You can build it!</p>
      </div>`;
  }

  /* ---------- the tape measure ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const marks = LESSONS.map((L) => {
      const n = heardIn(L), done = n >= L.words.length;
      return `<li><button type="button" class="mark${done ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${lessonWord(L)} ${label(L)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="mark-no" aria-hidden="true">${label(L)}</span><span class="mark-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="mark-tick" aria-hidden="true">${done ? TICK : `${n}/${L.words.length}`}</span></button></li>`;
    }).join("");
    const extra = [["review", "Build it!", "Xây nhà"], ["bank", "Job board", "Bảng việc"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="mark mark-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="mark-name">${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="tape-case" aria-hidden="true"><span class="tape-hook"></span></div><ol class="tape" aria-label="Lessons">${marks}${extra}</ol>`;
  }

  /* ---------- the pegboard (words) ---------- */
  function tag(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    const extraLine = w.use ? `<span class="tag-use">${esc(w.use)}${vi(w.useVi)}</span>`
      : w.part ? `<span class="tag-use">Have you ever <b>${esc(w.part)}</b> …?</span>`
      : w.base ? `<span class="tag-use">${esc(w.base)} → <b>${esc(nice(w.word))}</b></span>`
      : w.kind ? `<span class="tag-use kind-${esc(w.kind)}">${w.kind === "since" ? "a point in time" : "how long"}${vi(w.kind === "since" ? "mốc thời gian" : "khoảng thời gian")}</span>` : "";
    return `<li class="tag${heard ? " is-heard" : ""}" style="--swing:${[-1.4, 1, -0.5, 1.6, -1, 0.6][i % 6]}deg">
      <span class="peg" aria-hidden="true"></span>
      <button type="button" class="tag-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tag-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>${extraLine}
        <span class="tag-tick" aria-hidden="true">${TICK}</span>
      </button>
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return sheet("pegboard", "vocab", "Tools on the pegboard", "Từ vựng trên bảng treo dụng cụ",
      `<p class="how">Tap a tag to hear it. A pencil tick shows the words you have heard.${vi("Chạm vào thẻ để nghe. Dấu bút chì cho biết từ em đã nghe.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="tags" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => tag(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the blueprint (grammar) ---------- */
  function blueprint(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return sheet("blueprint", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<p class="bp-note">${talk ? "Useful language" : "Grammar"} <span lang="vi">${talk ? "Mẫu câu hữu ích" : "Ngữ pháp"}</span></p>
       <ol class="bp-steps">${G.steps.map((s, i) => `<li class="bp-step">
          <div class="bp-head"><span class="bp-no" aria-hidden="true">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></div>
          <div class="bp-body">
            <p class="bp-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="bp-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="bp-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="bp-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Build it step by step <span lang="vi">Xem từng bước</span></button></div>
          <div class="bp-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- poems ---------- */
  function poemPanels(st) {
    return sheet("poem", "story", st.title || "Poem", st.titleVi || "Bài thơ",
      `<p class="how">Tap a line to hear it.${vi("Chạm vào từng dòng để nghe.")}</p>
       <ol class="clips">${st.panels.map((p, i) => `<li class="clip"><figure><span class="clip-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <figcaption>${p.lines.map(([, en, v]) => listen(en, v, "say say-verse")).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Only the verses the scan shows clearly are here.${vi("Chỉ có các khổ thơ đọc rõ được trong bản quét.")}</p>`);
  }
  const beatOpen = new Set();
  function kitePoem(P) {
    return sheet("kite-poem", "", P.title, P.titleVi,
      `<ol class="verses">${P.verses.map((v) => `<li class="verse"><img src="${v.image}" alt="" loading="lazy"><div class="verse-lines">${v.lines.map(([en, t]) => listen(en, t, "say say-verse")).join("")}</div></li>`).join("")}</ol>
       <div class="beats">
         <h4>Clap the beats${vi("Vỗ tay theo nhịp")}</h4>
         <p class="how">Read the line and clap once for each syllable. Clap harder on the big ones. Then open it to check.${vi("Đọc dòng thơ, vỗ tay mỗi âm tiết một lần, vỗ mạnh ở âm tiết to. Rồi mở ra để kiểm tra.")}</p>
         <ol class="beat-rows">${P.beats.map(([text, syl], i) => { const open = beatOpen.has(i); return `<li class="beat-row">
           ${listen(text, "", "say say-beat")}
           ${open ? `<p class="beat-syl">${syl.map((s) => `<span class="${s === s.toUpperCase() ? "is-strong" : ""}">${esc(s.toLowerCase())}</span>`).join("")}<b>${syl.length} syllables <span lang="vi">${syl.length} âm tiết</span></b></p>`
             : `<button type="button" class="beat-open" data-beat="${i}">Show the beats <span lang="vi">Xem nhịp</span></button>`}</li>`; }).join("")}</ol></div>`);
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
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return sheet("jobs", "practice", "Job tickets", "Phiếu công việc",
      `<p class="job-count">Job ${i + 1} of ${list.length} <span lang="vi">Việc ${i + 1}/${list.length}</span><span class="job-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="ticket" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return sheet("fixit", "", "Fix it!", "Sửa lỗi",
      `<div class="fix-note"><p class="fix-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say fix-right")}<p class="fix-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="plan-head"><span class="plan-no" aria-hidden="true">${label(L)}</span><div>
        <p class="plan-kicker">${lessonWord(L)} ${label(L)} <span lang="vi">Bài ${label(L)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="plan-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        <p class="plan-meta">Student Book page${L.pages.includes("–") ? "s" : ""} ${esc(L.pages)} <span lang="vi">Sách học sinh trang ${esc(L.pages)}</span></p></div>
        <img class="plan-pic" src="${L.stop}" alt=""></header>
      ${L.story ? poemPanels(L.story) : ""}${L.poem ? kitePoem(L.poem) : ""}
      ${vocab(L)}${blueprint(L)}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-mark"><button type="button" data-go="${next}">${next === "review" ? "Go and build the tree house" : `On to ${lessonWord(LESSONS[n + 1]).toLowerCase()} ${label(LESSONS[n + 1])}`} <span lang="vi">${next === "review" ? "Đi xây ngôi nhà trên cây" : `Sang bài ${label(LESSONS[n + 1])}`}</span></button></p>
    </section>`;
  }

  /* ---------- Build it! (the big review): ten parts, from blueprint outline to wood ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const built = () => store.ticked("built");
  const nextQ = () => POOL[store.get("buildAt", 0) % POOL.length];
  /* the parts in building order: [name, Vietnamese, svg shape] */
  const PARTS = [
    ["the floor", "sàn nhà", '<rect x="96" y="214" width="208" height="16" rx="3"/>'],
    ["the left wall", "tường trái", '<rect x="108" y="138" width="16" height="76"/>'],
    ["the right wall", "tường phải", '<rect x="276" y="138" width="16" height="76"/>'],
    ["the front wall", "tường trước", '<rect x="124" y="138" width="152" height="76"/>'],
    ["the door", "cửa ra vào", '<path d="M182 214v-50a18 18 0 0 1 36 0v50z"/>'],
    ["a small window", "cửa sổ nhỏ", '<rect x="140" y="156" width="26" height="24" rx="2"/>'],
    ["a big window", "cửa sổ lớn", '<rect x="230" y="150" width="36" height="36" rx="2"/>'],
    ["the roof", "mái nhà", '<path d="M92 142L200 78l108 64z"/>'],
    ["the ladder", "cái thang", '<path d="M236 230l20 118M262 230l20 118M240 254h22M244 278h22M248 302h22M252 326h22"/>'],
    ["the rope", "dây thừng", '<path d="M318 120c10 40 4 90 12 130"/><circle cx="330" cy="254" r="6"/>'],
  ];
  let fresh = -1;
  function house() {
    const b = built(), full = b.size >= ITEMS.length;
    return `<svg class="house${full ? " is-full" : ""}" viewBox="0 0 400 360" role="img" aria-label="The tree house: ${b.size} of ${ITEMS.length} parts built">
      <g class="tree"><path class="trunk" d="M178 360c8-50 10-90 6-130h40c-6 40-2 80 8 130z"/>
        <path class="branch" d="M190 240c-30-10-60-6-96-16M214 236c30-8 62-4 98-16"/>
        <circle class="leaf l1" cx="70" cy="90" r="56"/><circle class="leaf l2" cx="330" cy="86" r="60"/><circle class="leaf l3" cx="200" cy="40" r="52"/><circle class="leaf l4" cx="364" cy="190" r="34"/><circle class="leaf l1" cx="34" cy="186" r="30"/></g>
      ${PARTS.map(([name, , shape], i) => `<g class="bit b-${i}${b.has(String(i)) ? " is-on" : ""}${i === fresh ? " is-new" : ""}">${shape}<title>${esc(name)}</title></g>`).join("")}
    </svg>`;
  }
  function site() {
    const b = built(), full = b.size >= ITEMS.length;
    return `<div class="site${full ? " is-full" : ""}" id="site">
      <div class="site-plan">${house()}
        <ol class="belt" aria-label="Tools used">${ITEMS.map((w, i) => `<li class="${b.has(String(i)) ? "is-on" : ""}"><img src="${w.image}" alt=""><span>${b.has(String(i)) ? esc(nice(w.word)) : '<span class="sr">Not used yet</span>'}</span></li>`).join("")}</ol></div>
      <div class="site-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="site-count" aria-live="polite">${esc(K.fill(COL.board, { n: b.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: b.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="site-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-build-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="ticket site-q" data-flow="build"><p class="how">${esc(COL.how)}${vi("Trả lời câu hỏi. Đúng thì lắp thêm phần tiếp theo.")}</p>${question(nextQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="plan-head is-build"><div><p class="plan-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">Build it!${vi("Xây ngôi nhà trên cây")}</h2><p class="plan-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${sheet("build", "", "The tree house", "Ngôi nhà trên cây", site())}
      ${sheet("recap", "", "One plan from every lesson", "Mỗi bài một bản thiết kế", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${label(LESSONS[i])}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the tree house poem again <span lang="vi">Đọc lại bài thơ</span></summary>${poemPanels(K.lesson("5").story)}</details>
    </section>`;
  }

  /* ---------- the job board (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Job board${vi("Bảng công việc")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `${lessonWord(L)} ${label(L)}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ticket">${question(q)}</li>`).join("")}</ol></section>`;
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
    fresh = -1;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b97d10", cool: C.accent4, good: "#2f6b3c", bad: C.accent2, display: "Paytone One", read: "Signika" } });
    /* bring the current mark into view along the tape only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .tape"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the blueprint roll (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="roll" data-dir="${v.dir || ""}">
      <header class="roll-top"><p>${L.id ? `${lessonWord(L)} ${label(L)}: ` : ""}${esc(nice(L.title || ""))}</p><button type="button" class="roll-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="roll-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="roll-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="roll-text">${sl.top ? `<p class="roll-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="roll-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="roll-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="roll-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="ruler" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Blueprint" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const b = box.querySelector(".built");
    if (b) return [...b.querySelectorAll("button")].map((x) => x.textContent);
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
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "build") {
      if (ok) {
        const b = built(), k = ITEMS.findIndex((_, i) => !b.has(String(i)));
        if (k >= 0) {
          store.tick("built", String(k)); fresh = k;
          msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))} ${esc(PARTS[k][0])} is up.${vi(`${K.fill(COL.gotVi, { vi: ITEMS[k].vi })} Đã lắp ${PARTS[k][1]}.`)}`;
          if (built().size >= ITEMS.length) { $("#site").outerHTML = site(); return; }
          const svg = $(".house"); if (svg) svg.outerHTML = house();
          const li = document.querySelectorAll(".belt li")[k]; if (li) { li.classList.add("is-on"); li.querySelector("span").textContent = nice(ITEMS[k].word); }
          const cnt = $(".site-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: built().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: built().size, total: ITEMS.length }))}`;
        }
      }
      store.set("buildAt", store.get("buildAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-build-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next job" : "Start again"} <span lang="vi">${at + 1 < n ? "Việc tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".tag");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".jobs").outerHTML = practice(L); return; }
    if (d.buildNext != null || d.buildReset != null) { if (d.buildReset != null) { store.set("built", []); store.set("buildAt", 0); } fresh = -1; $("#site").outerHTML = site(); return; }
    if (d.beat != null) { beatOpen.add(+d.beat); t.closest(".kite-poem").outerHTML = kitePoem(K.lesson("7").poem); }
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
