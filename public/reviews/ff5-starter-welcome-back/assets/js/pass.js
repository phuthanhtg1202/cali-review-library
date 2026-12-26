/* The Club Pass: this unit's own design.
   First day back at the Kids' Club. The page is a member's club pass: a laminated card on an indigo lanyard.
   The lessons hang as name badges on a hook rail at the top; a badge's punch hole gets a coloured eyelet once every
   word on it has been heard. Inside a lesson every word is a die-cut sticker on a sticker sheet: tap it to hear it and
   it sticks down (its peeled corner lies flat). Grammar runs through a card reader, one swipe per step, and the big
   review sticks twelve stickers onto the club pass itself.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TONES = ["sun", "berry", "mint", "teal"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const CLIP = '<svg class="clip" viewBox="0 0 24 30" aria-hidden="true"><rect x="7" y="1" width="10" height="9" rx="3"/><path d="M12 10v6"/><rect x="5" y="15" width="14" height="6" rx="2"/></svg>';
  const BARS = (n = 18) => `<span class="bars" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--w:${[2, 1, 3, 1, 2, 1, 1, 3][i % 8]}"></i>`).join("")}</span>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as key tags: slot words (fill them in) are dashed, fixed words are solid */
  const SLOT = /^(verb|verb \+ s|verb \+ ing|verb \+ ed|place|time|subject|he \/ she|i \/ you \/ we \/ they|you \/ we \/ they|i \/ you \/ he \/ she \/ we \/ they|a place|ed|s|ing|d|verb \(ends in e\)|past verb …|past verb|i \+ past verb …)$/i;
  const formula = (src) => String(src || "").split("\n").map((form) => `<p class="formula">${form.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()); return `<span class="fk${SLOT.test(t.replace(/[?.!]+$/, "")) ? " slot" : ""}">${esc(t)}</span>`; })
      .join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  /* the arrows under the general structure: [from, to, why in Vietnamese, why in English, kind]. A "fix" row is a common mistake. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}${esc(nice(a))}</span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `${esc(nice(whyEn))}` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a pocket: one section of a pass page, with a punched label tab */
  const pocket = (cls, land, title, titleVi, body, extra = "") => `<section class="pocket ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="tab"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-card">
        <span class="landing-strap" aria-hidden="true"></span>
        <p class="landing-tag">Family and Friends 5 · Starter <span lang="vi">Bài mở đầu</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${CLIP}<span>${esc(H.start)} <span lang="vi">Mở thẻ thành viên</span></span></button>
        ${BARS(26)}
      </div>`;
  }

  /* ---------- the hook rail of name badges (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const badges = LESSONS.map((L, i) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li class="hang t-${TONES[i % TONES.length]}"><button type="button" class="badge${all ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="punch${all ? " is-eyelet" : ""}" aria-hidden="true"></span>
        <img class="badge-pic" src="${L.stop || L.words[0].image}" alt="">
        <span class="badge-no">Page ${esc(L.id)}</span><span class="badge-name">${esc(nice(L.title))}</span>
        <span class="badge-got" aria-label="${n} of ${L.words.length} stickers stuck">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Members’ wall", "Bức tường thành viên", "wall"], ["bank", "Quiz kiosk", "Ngân hàng câu hỏi", "kiosk"], ["games", "Games room", "Phòng trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li class="hang t-ink"><button type="button" class="badge badge-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="punch" aria-hidden="true"></span><span class="badge-name">${t}</span><span class="badge-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail"><ol class="hooks" aria-label="Pass pages">${badges}${extra}</ol></div>`;
  }

  /* ---------- the sticker sheet (vocabulary) ---------- */
  function sticker(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="st t-${TONES[(i + Number(L.id)) % TONES.length]}${done ? " is-stuck" : ""}" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.2][i % 8]}deg">
      <button type="button" class="st-in" data-stick="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and stick the sticker">
        <span class="st-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="st-word">${esc(nice(w.word))}</span><span class="st-vi" lang="vi">${esc(w.vi)}</span>
        <span class="st-state" aria-hidden="true">${done ? "Stuck" : "Peel"}</span>
      </button>
      ${w.model ? `<button type="button" class="st-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return pocket("sheet", "vocab", "Sticker sheet", "Từ vựng",
      `<p class="how">Tap a sticker to hear it. Every sticker you hear sticks down on the page.${vi("Chạm vào nhãn dán để nghe. Nhãn nào đã nghe sẽ được dán xuống trang.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stickers stuck <span lang="vi">nhãn đã dán</span></p>
       <ul class="st-grid" style="--cols:${cols}">${L.words.map((w, i) => sticker(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the club members (lesson 1): every day and today ---------- */
  function members(L) {
    return pocket("members", "", "Club members", "Thành viên câu lạc bộ",
      `<p class="how">Every member has a pass. Tap the lines: what do they usually do, and what are they doing today?${vi("Mỗi thành viên có một thẻ. Chạm vào câu: bạn ấy thường làm gì, hôm nay đang làm gì?")}</p>
       <ul class="mem-row">${L.members.map((m, i) => `<li class="mem t-${TONES[i % TONES.length]}"><span class="mem-strap" aria-hidden="true"></span><img src="${m.image}" alt=""><b class="mem-name">${esc(m.name)}</b>
         <p class="mem-lab">Usually <span lang="vi">Thường</span></p>${listen(m.usually, m.usuallyVi, "say say-mem")}
         <p class="mem-lab is-now">Today <span lang="vi">Hôm nay</span></p>${listen(m.now, m.nowVi, "say say-mem")}${BARS(12)}</li>`).join("")}</ul>`);
  }

  /* ---------- the card reader (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar;
    return pocket("reader", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="swipes">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="swipe t-${TONES[i % TONES.length]}">
          <div class="swipe-slot" aria-hidden="true"><span></span></div>
          <div class="swipe-card"><img class="swipe-pic" src="${pics[0]}" alt="" loading="lazy">
          <div class="swipe-body">
          <h4><span class="swipe-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="swipe-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="swipe-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${CLIP}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the story: a strip of club photos ---------- */
  function storyBlock(st) {
    return pocket("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Read and listen. Who is speaking?${vi("Đọc và nghe. Ai đang nói?")}</p>
       <ol class="snaps">${st.panels.map((p, i) => `<li class="snap"><figure><span class="snap-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="opt" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return pocket("practice", "practice", "Quick quiz", "Câu hỏi nhanh",
      `<p class="q-count">Question ${i + 1} of ${list.length}<span class="dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function check(o) {
    return pocket("check", "", o.wrong ? "Pass check" : "Remember", o.wrong ? "Kiểm tra thẻ" : "Ghi nhớ",
      `<div class="ck">${o.wrong ? `<p class="ck-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="ck-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="ck-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], tone = TONES[n % TONES.length];
    return `<section class="page-card t-${tone}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="pc-head"><span class="pc-hole" aria-hidden="true"></span><img class="pc-pic" src="${L.stop || L.words[0].image}" alt=""><div>
        <p class="pc-no">Pass page ${esc(L.id)} <span lang="vi">Trang ${esc(L.id)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="pc-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="pc-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>${BARS(20)}</header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.members ? members(L) : ""}
      ${grammar(L)}${L.oops ? check(L.oops) : ""}${practice(L)}
      <p class="next-page"><button type="button" class="btn btn-main" data-go="${next}">${CLIP}<span>${next === "review" ? "Go to the members’ wall" : `Page ${esc(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến bức tường thành viên" : `Sang trang ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the members' wall (the big review) ----------
     The club pass with twelve sticker spaces. An empty space is a dashed outline; a right answer sticks the next
     sticker on with its picture. No motion of its own beyond one fade. */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const stuckSet = () => store.ticked("pass");
  const passQ = () => POOL[store.get("passAt", 0) % POOL.length];
  function clubPass() {
    const f = stuckSet(), full = f.size >= ITEMS.length;
    return `<div class="cp" id="clubPass"><div class="cp-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="cp-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="cp-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="cp-card"><span class="cp-strap" aria-hidden="true"></span><p class="cp-title">Kids’ Club · Member <span lang="vi">Thành viên</span></p>
      <ol class="cp-grid" aria-label="Your club pass: ${f.size} of ${ITEMS.length} stickers stuck">${ITEMS.map((w, i) => `<li class="cps t-${TONES[i % TONES.length]}${f.has(String(i)) ? " is-stuck" : ""}">
        ${f.has(String(i)) ? `<img src="${w.image}" alt=""><span class="cps-word">${esc(nice(w.word))}</span>` : `<span class="cps-empty" aria-hidden="true">${i + 1}</span><span class="sr">Space ${i + 1}, empty</span>`}</li>`).join("")}</ol>${BARS(30)}</div>
      ${full ? `<div class="cp-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-pass-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card cp-q" data-flow="pass"><p class="how">${esc(COL.how)}</p>${question(passQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="page-card t-ink review" data-pea="review" aria-labelledby="h-review">
      <header class="pc-head"><span class="pc-hole" aria-hidden="true"></span><img class="pc-pic" src="${F.stop}" alt=""><div><p class="pc-no">The whole pass <span lang="vi">Cả tấm thẻ</span></p><h2 id="h-review">The members’ wall${vi("Bức tường thành viên")}</h2><p class="pc-sub">${esc(F.intro)}${vi(F.introVi)}</p></div>${BARS(20)}</header>
      ${pocket("pass-pocket", "", "Fill your club pass", "Dán đầy thẻ thành viên", clubPass())}
      ${pocket("recap", "", "One line from every page", "Mẫu câu của từng trang", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card t-${TONES[i % TONES.length]}"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="pocket again"><summary>Read “Welcome back!” again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the quiz kiosk (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="kiosk" data-pea="bank" aria-labelledby="h-bank"><div class="kiosk-bar"><h2 id="h-bank">Quiz kiosk${vi("Ngân hàng câu hỏi")}</h2>
      <label>Page <span lang="vi">Trang</span> <select id="bankFilter">${[["all", "All pages"], ...LESSONS.map((L) => [L.id, `Page ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games-room" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games room${vi("Phòng trò chơi")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9a21c", cool: C.accent4, good: "#1f7a54", bad: C.accent2, display: "Mitr", read: "Work Sans" } });
    const cur = $("#nav [aria-current]"), row = $("#nav .hooks"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the card reader deck (grammar slides) ----------
     Each slide is a pass in the reader's window; the new piece of a sentence is the one under the green scan line,
     and the trail at the bottom is a barcode whose stripes go dark as the class moves on. */
  const line = (src, sl = {}) => `<p class="r-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="rd-deck" data-dir="${v.dir || ""}">
      <header class="rd-top"><p>Card reader · Page ${esc(L.id || "")} <span lang="vi">Máy đọc thẻ</span></p><button type="button" class="rd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="rd-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="rd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="rd-text">${sl.top ? `<p class="rd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="r-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="r-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="r-ok"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="r-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="rd-ask"><p class="r-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main r-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="rd-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="rd-code" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-read" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Card reader" });

  /* ---------- answering ---------- */
  const autoSay = (text) => { if (store.get("auto", false)) K.say(text); };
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
    if (!ok && tries < 2) { fb.innerHTML = `<span class="fb-no">✗</span> Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "pass") {
      if (ok) {
        const f = stuckSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("pass", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("passAt", store.get("passAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-pass-next>${ok ? "Next sticker" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function stick(btn) {
    const key = btn.dataset.stick, li = btn.closest(".st");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-stuck");
    const tag = li.querySelector(".st-state"); if (tag) tag.textContent = "Stuck";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.stick) { stick(t); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.passNext != null || d.passReset != null) { if (d.passReset != null) { store.set("pass", []); store.set("passAt", 0); } $("#clubPass").outerHTML = clubPass(); }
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
