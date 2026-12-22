/* Float Parade: this unit's own design.
   A street parade for “The best party ever!”. A road runs along the bottom of the screen with one decorated float per
   lesson (each float fills with confetti as its words are heard); words are round pin badges on ribbons; grammar is
   a row of parade signs held up on poles, each with its general structure; Lesson 3 has a comparing machine (a red float
   and a blue float), Lesson 4 a too-or-enough meter; the grand finale rolls ten floats onto the road, one per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["pink", "violet", "lime", "blue", "pink", "violet"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([a, b, why], i) => `<li><span class="arr-no" aria-hidden="true">${i + 1}</span>
      <span class="arr-from">${esc(nice(a))}</span><span class="arr-to" aria-hidden="true">→</span><span class="arr-res">${esc(nice(b))}</span><span class="arr-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
    <h3 class="panel-h"><span class="panel-flag" aria-hidden="true"></span>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const bunting = (n = 14) => `<ul class="bunting" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<li class="b-${i % 4}"></li>`).join("")}</ul>`;
  const floatSvg = (c, fill = 0) => `<svg class="float-svg" viewBox="0 0 96 56" aria-hidden="true">
      <path class="fl-body f-${c}" d="M6 36h84l-6-18H14z"/><path class="fl-skirt" d="M6 36h84v6H6z"/>
      <path class="fl-top f-${c}" d="M30 18l6-12h24l6 12z"/>
      ${Array.from({ length: 8 }, (_, i) => `<circle class="fl-dot${i < Math.round(fill * 8) ? " is-on" : ""}" cx="${20 + i * 8}" cy="${27 + (i % 2) * 4}" r="2.4"/>`).join("")}
      <circle class="fl-wheel" cx="24" cy="46" r="7"/><circle class="fl-wheel" cx="72" cy="46" r="7"/>
      <circle class="fl-hub" cx="24" cy="46" r="2.5"/><circle class="fl-hub" cx="72" cy="46" r="2.5"/></svg>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      ${bunting(18)}
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} · The best party ever!</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Tham gia diễu hành</span></button>
      </div>`;
  }

  /* ---------- the parade road (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const floats = LESSONS.map((L, i) => {
      const n = heardIn(L), fill = n / L.words.length;
      return `<li><button type="button" class="nav-float${fill >= 1 ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Float ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${floatSvg(hue(i), fill)}
        <span class="nav-no" aria-hidden="true">${esc(L.id)}</span><span class="nav-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Grand finale", "Màn kết"], ["bank", "Ticket booth", "Quầy câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="nav-sign" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="road"><ol class="convoy" aria-label="Lessons">${floats}${extra}</ol></div>`;
  }

  /* ---------- pin badges (words) ---------- */
  function badge(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="badge c-${hue(i + Number(L.id))}${heard ? " is-heard" : ""}">
      <button type="button" class="badge-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="badge-disc"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="badge-ribbon"><span class="badge-word">${esc(nice(w.word))}</span><span class="badge-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="badge-star" aria-hidden="true">★</span>
      </button>
      ${w.model ? `<button type="button" class="badge-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("badges", "vocab", "Collect the badges", "Sưu tầm huy hiệu",
      `<p class="how">Tap a badge to hear it. Every badge you hear adds confetti to this float.${vi("Chạm vào huy hiệu để nghe. Mỗi huy hiệu đã nghe sẽ thêm kim tuyến cho xe diễu hành này.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} badges heard <span lang="vi">huy hiệu đã nghe</span></p>
       <ul class="badge-grid">${L.words.map((w, i) => badge(w, L, i)).join("")}</ul>`);
  }

  /* ---------- parade signs (grammar) ---------- */
  function signs(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("signs", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sign-row">${G.steps.map((s, i) => `<li class="sign">
          <div class="sign-board">
            <p class="sign-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
            <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <div class="sign-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="sign-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="sign-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="sign-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button>
          </div><span class="sign-pole" aria-hidden="true"></span></li>`).join("")}</ol>`);
  }

  /* ---------- the comparing machine / the meter (builder) ---------- */
  const picks = {};
  function machine(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const pick = (pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-opts${B.meter && i === 1 ? " is-meter" : ""}">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}${B.meter && i === 1 ? ` lv-${j}` : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`;
    const meter = B.meter ? `<div class="meter" aria-hidden="true"><span class="meter-track"><i class="z0"></i><i class="z1"></i><i class="z2"></i></span><span class="meter-needle" style="--at:${p[1]}"></span></div>` : "";
    return panel(B.meter ? "meter-box" : "machine", "", B.meter ? "Too or enough? The meter" : "The comparing machine", B.meter ? "Quá hay đủ? Đồng hồ đo" : "Máy so sánh",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="machine-pick">${B.pickers.map(pick).join("")}</div>
       <div class="machine-out">${B.meter ? `<img src="${pic}" alt="">${meter}` : `<div class="two-floats"><span class="tf-red"><img src="${pic}" alt=""></span><span class="tf-blue"><img src="${pic}" alt=""></span></div>`}
         <div class="machine-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="machine-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}
         ${r.tag ? `<p class="machine-tag">${esc(r.tag)}</p>` : ""}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, writing ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-route">${st.panels.map((p, i) => `<li class="stop"><figure><span class="stop-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}${who === "Narrator" ? " is-narrator" : ""}">${who === "Narrator" ? "" : `<b>${esc(who)}</b>`}${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">A short retelling of the Student Book reading, pages 32–33. <span lang="vi">Kể lại ngắn gọn bài đọc trong sách, trang 32–33.</span></p>`);
  }
  const sorted = {};
  function writing(T) {
    return panel("writing", "", T.title, T.titleVi,
      `<ol class="three-part">${T.parts.map((p, i) => `<li class="part p-${i}"><p class="part-kind">${esc(p.kind)}${vi(p.kindVi)}</p><img src="${p.image}" alt="" loading="lazy">${listen(p.text, p.vi, "say say-para")}</li>`).join("")}</ol>
       <div class="sorter" data-sorter>
         <h4>Beginning or ending?${vi("Mở đầu hay kết thúc?")}</h4>
         <p class="how">Read each sentence. Is it a story beginning (B) or an ending (E)?${vi("Đọc từng câu. Đó là phần mở đầu (B) hay kết thúc (E)?")}</p>
         <ol class="sort-list">${T.sort.map(([s, ans], i) => {
           const got = sorted[i];
           return `<li class="sort-item${got ? (got === ans ? " is-right" : " is-wrong") : ""}"><p>${esc(nice(s))}</p><div class="sort-btns">${["B", "E"].map((k) => `<button type="button" data-sort="${i}" data-val="${k}"${got ? " disabled" : ""}${got === k ? ` data-state="${k === ans ? "right" : "wrong"}"` : ""}>${k === "B" ? "Beginning" : "Ending"}</button>`).join("")}</div>
             ${got ? `<p class="feedback">${got === ans ? "Yes!" : `It’s ${ans === "B" ? "a beginning" : "an ending"}.`}${vi(ans === "B" ? "Đây là phần mở đầu." : "Đây là phần kết thúc.")}</p>` : ""}</li>`;
         }).join("")}</ol>
         ${Object.keys(sorted).length ? `<button type="button" class="link-btn" data-sort-reset>Try again <span lang="vi">Làm lại</span></button>` : ""}
       </div>`);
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
    return panel("crowd-quiz", "practice", "Crowd quiz", "Đố vui cùng khán giả",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="claps" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="quiz-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head">${bunting(12)}
        <div class="lesson-sign"><span class="lesson-no" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="lesson-kicker">Float ${esc(L.id)} <span lang="vi">Xe số ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="lesson-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
          <img class="lesson-pic" src="${L.stop}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}
      ${vocab(L)}${signs(L)}${L.builder ? machine(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-float"><button type="button" data-go="${next}">${next === "review" ? "Go to the grand finale" : `Ride float ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến màn kết" : `Lên xe số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the grand finale (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const rolled = () => store.ticked("finale");
  function finaleQ() { return POOL[store.get("finaleAt", 0) % POOL.length]; }
  function finale() {
    const f = rolled(), full = f.size >= ITEMS.length;
    return `<div class="finale${full ? " is-full" : ""}" id="finale">
      <div class="finale-street"><img class="finale-bg" src="${U.final.stop}" alt="">
        <ol class="finale-road">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="slot${on ? " is-on" : ""} c-${hue(i)}"><span class="slot-float">${on ? `<img src="${w.image}" alt="">` : ""}</span><span class="slot-word">${on ? esc(nice(w.word)) : `<span class="sr">Float ${i + 1}, still waiting</span>`}</span></li>`;
        }).join("")}</ol>
        ${full ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 70}%;--r:${(i * 41) % 180}deg" class="cf-${i % 4}"></i>`).join("")}</div>` : ""}</div>
      <div class="finale-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="finale-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="finale-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-finale-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="quiz-card finale-q" data-flow="finale"><p class="how">${esc(COL.how)}</p>${question(finaleQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-finale">${bunting(12)}<div class="lesson-sign"><div><p class="lesson-kicker">The best party ever! <span lang="vi">Bữa tiệc tuyệt nhất!</span></p><h2 id="h-review">Grand finale${vi("Màn kết")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${panel("finale-panel", "", "Build the parade", "Dựng đoàn diễu hành", finale())}
      ${panel("recap", "", "One line from every float", "Mỗi xe một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read “Lost at the parade” again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(K.lesson("5").story)}</details>
    </section>`;
  }

  /* ---------- the ticket booth (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Ticket booth${vi("Quầy câu hỏi")}</h2>
      <label>Float <span lang="vi">Xe</span> <select id="bankFilter">${[["all", "All floats"], ...LESSONS.map((L) => [L.id, `Float ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="quiz-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Parade games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d0558f", cool: C.accent4, good: C.accent2, bad: "#c2410c", display: "Sigmar", read: "Baloo Bhaijaan 2" } });
    /* bring the current float into view along the road only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .convoy"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#page").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the parade sign deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck d-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Float ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-sign${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <span class="deck-pole" aria-hidden="true"></span>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="deck-flags" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="b-${i % 4}${i <= v.at ? " is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Parade signs" });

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
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "finale") {
      if (ok) {
        const f = rolled(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("finale", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (rolled().size >= ITEMS.length) { $("#finale").outerHTML = finale(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".slot-float").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".slot-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".finale-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: rolled().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: rolled().size, total: ITEMS.length }))}`;
        }
      }
      store.set("finaleAt", store.get("finaleAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-finale-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".badge");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = machine(K.lesson(d.lesson)); const b = $(`[data-lesson="${d.lesson}"][data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".crowd-quiz").outerHTML = practice(L); return; }
    if (d.finaleNext != null || d.finaleReset != null) { if (d.finaleReset != null) { store.set("finale", []); store.set("finaleAt", 0); } $("#finale").outerHTML = finale(); return; }
    if (d.sort != null) {
      const T = LESSONS.find((L) => L.writing).writing, ans = T.sort[+d.sort][1];
      sorted[d.sort] = d.val; if (d.val === ans) autoSay(K.plain(T.sort[+d.sort][0]));
      t.closest(".writing").outerHTML = writing(T); return;
    }
    if (d.sortReset != null) { Object.keys(sorted).forEach((k) => delete sorted[k]); t.closest(".writing").outerHTML = writing(LESSONS.find((L) => L.writing).writing); }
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
