/* Hooray Sports Day: this unit's own design.
   A school sports day on a sunny red running track: the track is the lesson menu (a little runner stands at the open
   lesson, a flag goes up when all its words are heard), words are runner bibs, grammar is the stadium scoreboard, the
   sounds run in two relay lanes, and the big review wins twelve medals before the podium.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const LANES = ["coral", "blue", "green", "gold"];
  const lane = (i) => LANES[i % LANES.length];
  const TAG = { one: "blue", many: "coral", yes: "green", no: "coral", place: "blue", gold: "gold", silver: "silver", bronze: "bronze", ng: "green", nk: "coral", do: "blue", feel: "gold" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const RUNNER = '<svg class="runner" viewBox="0 0 48 48" aria-hidden="true"><circle cx="30" cy="8" r="6"/><path d="M27 15l-10 4-4 9 5 2 4-7 5-1-5 12-11 3 2 6 15-4 4-6 7 6-3 11 6 2 5-15-9-8 3-6 3 5 9 1 1-5-7-1-5-8z"/></svg>';
  const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3h2v19z"/><path class="cloth" d="M7 4h12l-3 4 3 4H7z"/></svg>';
  const medal = (metal, inner = "") => `<span class="medal m-${metal}" aria-hidden="true"><i class="ribbon"></i><b>${inner}</b></span>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as scoreboard tiles */
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : `<span class="flip-row">${part.split(/\s+\+\s+/).map((t) => `<span class="flip">${esc(nice(t))}</span>`).join('<span class="plus" aria-hidden="true">+</span>')}</span>`)).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">➜</span><b>${esc(nice(b))}</b><span lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const board = (cls, pea, title, titleVi, body, attr = "") => `<section class="board ${cls}"${pea ? ` data-pea="${pea}"` : ""}${attr}><h3 class="board-title">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the finish tape ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="bunting" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i class="f-${lane(i)}"></i>`).join("")}</div>
      <div class="landing-text">
        <h1 class="tape">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào đường chạy</span></button>
      </div>`;
  }

  /* ---------- the track (lesson menu) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const stations = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length, here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="station${full ? " is-full" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="st-top" aria-hidden="true">${here ? RUNNER : full ? FLAG : ""}</span><span class="st-no" aria-hidden="true">${esc(L.id)}</span>
        <span class="st-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Podium", "Bục huy chương"], ["bank", "Questions", "Câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="post" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="track" aria-label="Lessons">${stations}${extra}</ol>`;
  }

  /* ---------- runner bibs (words) ---------- */
  function bib(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || lane(i);
    return `<li class="bib b-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="bib-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pin p1" aria-hidden="true"></span><span class="pin p2" aria-hidden="true"></span>
        <span class="bib-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="bib-word">${esc(nice(w.word))}</span><span class="bib-vi" lang="vi">${esc(w.vi)}</span>
        <span class="bib-medal">${medal("gold", "✓")}</span>
      </button>
      ${w.model ? `<button type="button" class="bib-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return board("kit", "vocab", "Words", "Từ vựng",
      `<p class="how">Tap a bib to hear it. Hear them all to put up a flag.${vi("Chạm vào số áo để nghe. Nghe đủ thì cắm được cờ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="bibs" style="--cols:${L.cols || 3}">${L.words.map((w, i) => bib(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the scoreboard (grammar) ---------- */
  function scoreboard(L) {
    const G = L.grammar;
    return board("score", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="rows">${G.steps.map((s, i) => `<li class="row">
          <div class="row-head"><span class="row-no" aria-hidden="true">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></div>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <div class="row-body"><div class="row-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <div><p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="exs">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div></div>
          <button type="button" class="act" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the team maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return board("maker", "", "Make a sentence", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="picks">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(nice(pk.label))}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, chant, writing, relay ---------- */
  function storyBlock(st) {
    return board("album", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="photos">${st.panels.map((p, i) => `<li class="photo"><figure><span class="photo-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return board("news", "", R.title, R.titleVi,
      `<div class="paper"><img src="${R.image}" alt="" loading="lazy">
         <div class="paper-lines">${R.lines.map(([en, v]) => listen(en, v, "say say-para")).join("")}</div></div>
       <h4>Say the answer, then check${vi("Nói câu trả lời rồi kiểm tra")}</h4>
       <ol class="checks">${R.check.map(([q, a]) => `<li><details><summary>${esc(nice(q))}</summary>${listen(a, "", "say say-answer")}</details></li>`).join("")}</ol>`);
  }
  /* a gap line per row: the chant (Lesson 3) and the writing (Lesson 6) share it */
  const gapOpts = {};
  function gaps(kind, L) {
    const S = L[kind], done = store.get(kind, {});
    const opts = gapOpts[kind] || (gapOpts[kind] = S.lines.map((l) => K.shuffle(l.options)));
    return board(kind, "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="gap-lines">${S.lines.map((l, i) => {
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="gap-line${ok ? " is-done" : ""}" data-gap="${i}" data-kind="${kind}" data-lesson="${esc(L.id)}"><img src="${l.image}" alt="" loading="lazy">
           <p class="gap-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="gap-opts">${ok ? listen(full, "", "say say-gap") : opts[i].map((o) => `<button type="button" data-gap-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>`, ` data-gaps="${kind}"`);
  }
  let sortWords = null;
  function relay(L) {
    const S = L.sort, done = store.ticked("sort");
    if (!sortWords) sortWords = K.shuffle(L.words.map((w) => w.word));
    const wordOf = (word) => L.words.find((w) => w.word === word);
    const left = sortWords.filter((w) => !done.has(w));
    return board("relay", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <div class="lanes">${["ng", "nk"].map((tag) => `<div class="lane l-${tag}"><p class="lane-name">${tag}</p><ul>${sortWords.filter((word) => done.has(word) && wordOf(word).tag === tag)
         .map((word) => `<li><button type="button" data-say="${esc(word)}"><img src="${wordOf(word).image}" alt=""><span>${esc(word)}</span></button></li>`).join("")}</ul></div>`).join("")}</div>
       ${left.length ? `<ul class="waiting">${left.map((word) => `<li data-sort-word="${esc(word)}"><img src="${wordOf(word).image}" alt=""><button type="button" class="sort-hear" data-say="${esc(word)}">${EAR}<span>${esc(word)}</span></button>
          <span class="sort-btns"><button type="button" data-sort="ng">ng</button><button type="button" data-sort="nk">nk</button></span></li>`).join("")}</ul>`
         : `<p class="sort-done">All the runners are in their lanes!${vi("Từ nào cũng vào đúng làn!")} <button type="button" class="link-btn" data-sort-reset>Run again <span lang="vi">Chạy lại</span></button></p>`}`, " data-relay");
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
    return board("sprint", "practice", "Quick sprint", "Chạy nước rút",
      `<p class="sprint-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="sprint-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="qcard" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return board("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${lane(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="event-head"><span class="event-no" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="event-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="event-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.song ? gaps("song", L) : ""}${L.sort ? relay(L) : ""}
      ${scoreboard(L)}${L.builder ? maker(L) : ""}${L.writing ? gaps("writing", L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-event"><button type="button" data-go="${next}">${next === "review" ? "To the podium" : `Run to lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Lên bục huy chương" : `Đến bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the podium (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const won = () => store.ticked("medals");
  const metalOf = (i) => ["gold", "silver", "bronze"][i % 3];
  function podiumQ() { return POOL[store.get("medalAt", 0) % POOL.length]; }
  const medalSlot = (w, i, on, fresh = false) => `<li class="slot${on ? " is-on" : ""}${fresh ? " just-on" : ""}">${medal(on ? metalOf(i) : "empty", on ? `<img src="${w.image}" alt="">` : String(i + 1))}
    <span class="slot-word">${on ? esc(nice(w.word)) : `<span class="sr">Medal ${i + 1}, not won yet</span>`}</span></li>`;
  function podium() {
    const f = won(), full = f.size >= ITEMS.length;
    return `<div class="podium${full ? " is-full" : ""}" id="podium">
      ${full ? `<figure class="winner"><img src="${U.final.stop}" alt="Children stand on the podium with a trophy"><figcaption>${esc(COL.all)}${vi(COL.allVi)}</figcaption></figure>` : ""}
      <ol class="rack">${ITEMS.map((w, i) => medalSlot(w, i, f.has(String(i)))).join("")}</ol>
      <div class="coach">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="medal-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<p class="again-row"><button type="button" data-medal-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></p>`
        : `<div class="qcard medal-q" data-flow="medal"><p class="how">${esc(COL.how)}</p>${question(podiumQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="event-head is-final">${medal("gold", "★")}<div><h2 id="h-review">The medal podium${vi("Bục huy chương")}</h2><p class="event-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${board("podium-board", "", "Win the medals", "Giành huy chương", podium())}
      ${board("recap", "", "One line from every lesson", "Mỗi bài một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${lane(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="board replay"><summary>Read the stories again <span lang="vi">Đọc lại truyện</span></summary>${F.stories.map(storyBlock).join("")}</details>
    </section>`;
  }

  /* ---------- the question bank and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Questions${vi("Ngân hàng câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="qcard">${question(q)}</li>`).join("")}</ol></section>`;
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
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c99a00", cool: C.accent4, good: C.accent2, bad: "#c2462a", display: "Paytone One", read: "Nunito" } });
    /* bring the open station into view along the track only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .track"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the big screen (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="screen" data-dir="${v.dir || ""}">
      <header class="screen-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="screen-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="screen-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="screen-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="screen-text">${sl.top ? `<p class="screen-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="dash" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="screen-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="screen-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="screen-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Scoreboard" });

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
    let msg = ok ? `Good job! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "medal") {
      if (ok) {
        const f = won(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("medals", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (won().size >= ITEMS.length) { $("#podium").outerHTML = podium(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) li.outerHTML = medalSlot(ITEMS[k], k, true, true);
          const cnt = $(".medal-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: won().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: won().size, total: ITEMS.length }))}`;
        }
      }
      store.set("medalAt", store.get("medalAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-medal-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".bib");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const relayLesson = () => LESSONS.find((L) => L.sort);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".sprint").outerHTML = practice(L); return; }
    if (d.medalNext != null || d.medalReset != null) { if (d.medalReset != null) { store.set("medals", []); store.set("medalAt", 0); } $("#podium").outerHTML = podium(); return; }
    if (d.sort) {
      const li = t.closest("[data-sort-word]"), word = li.dataset.sortWord, L = relayLesson(), w = L.words.find((x) => x.word === word);
      if (w.tag === d.sort) { store.tick("sort", word); autoSay(word); $("[data-relay]").outerHTML = relay(L); const nx = $("[data-sort]"); if (nx) nx.focus(); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.sortReset != null) { store.set("sort", []); sortWords = null; $("[data-relay]").outerHTML = relay(relayLesson()); return; }
    if (d.gapPick != null) {
      const li = t.closest("[data-gap]"), i = +li.dataset.gap, kind = li.dataset.kind, L = K.lesson(li.dataset.lesson), l = L[kind].lines[i];
      if (d.gapPick === l.answer) { const done = store.get(kind, {}); done[i] = true; store.set(kind, done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest("[data-gaps]").outerHTML = gaps(kind, L); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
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
