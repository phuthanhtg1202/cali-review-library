/* Compass Quest: this unit's own design.
   An explorers' field day on an old expedition map. A brass compass rose is the way round the unit: its eight points
   (N, NE, E … NW) are the eight lessons, the treasure chest in its middle is the big review, and the needle turns to the
   open lesson. Words are torn map scraps that get a red map pin once heard, grammar steps are wooden signposts with
   numbered route legs, the grammar slides are pages of a ship's logbook with a knotted rope, and the big review plants
   ten flags along the trail on Fin's treasure map until the chest opens.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const POINT_VI = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  const pointOf = (L) => POINTS[LESSONS.indexOf(L) % 8];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PIN = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a6 6 0 0 1 6 6c0 4.5-6 12-6 12S6 12.5 6 8a6 6 0 0 1 6-6z"/><circle cx="12" cy="8" r="2.2"/></svg>';
  const STEP = '<svg class="boot" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h5v8l7 3c2 .8 3 2 3 4v1H5z"/><path d="M5 17h15"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: " + " splits the chips, " → " and " · " join parts; slot words look like blanks on a form */
  const SLOT = /^(verb|verb-ing|noun|a noun|a person|a thing|a place|a job|person|thing|place|day|year|who|where|subject|reason|result|example|picture 1|picture 2|picture 3|something|someone|word|ship|time|job|verb with e|a word|a thing|the)$/i;
  const KEYW = /^(who|which|where|that|who \/ that|which \/ that|which \/ who|that \(not what\)|er|ist|r|so|, so|such as|, such as|such as \/ like|because|first,|then,|at last,|could you|could i|is it ok if i|do you mind if i|need to|looks like|i thought|did|sank|sank \(past\)|for|north \/ south \/ east \/ west|to be)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!]+$/, "").toLowerCase();
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}${KEYW.test(bare) ? " key" : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the route legs under the general structure: numbered, this → that, why in Vietnamese */
  const arrows = (rows) => (rows && rows.length ? `<ol class="legs">${rows.map(([a, b, why], k) => `<li><span class="leg-n" aria-hidden="true">${k + 1}</span>
      <span class="leg-row"><span class="leg-from">${esc(nice(a))}</span><span class="leg-arrow" aria-label="becomes">→</span><b class="leg-to">${esc(nice(b))}</b></span>
      <span class="leg-why" lang="vi">${esc(nice(why || ""))}</span></li>`).join("")}</ol>` : "");
  /* one panel of the expedition page: a parchment sheet with a small hand-lettered label */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Explorers for a day! <span lang="vi">Làm nhà thám hiểm một ngày!</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${STEP}<span>${esc(H.start)} <span lang="vi">Bắt đầu</span></span></button>
      </div>`;
  }

  /* ---------- the compass rose (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const open = LESSONS.find((L) => current === `lesson-${L.id}`), k = open ? LESSONS.indexOf(open) : -1;
    const pts = LESSONS.map((L, i) => {
      const a = (i * 45 * Math.PI) / 180, x = 50 + 39 * Math.sin(a), y = 50 - 39 * Math.cos(a), n = heardIn(L), all = n === L.words.length;
      return `<li class="pt" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%"><button type="button" class="pt-btn${all ? " is-done" : ""}" data-go="lesson-${L.id}"${i === k ? ' aria-current="page"' : ""}
        aria-label="${POINTS[i]}, lesson ${L.id}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words pinned"><b>${POINTS[i]}</b><small>${L.id}</small></button></li>`;
    }).join("");
    const turn = k >= 0 ? k * 45 : 0;
    const here = open ? `<p class="rose-here"><b>${POINTS[k]} · Lesson ${esc(open.id)}</b> ${esc(nice(open.title))}${vi(`Hướng ${POINT_VI[k]} · ${open.titleVi}`)}</p>`
      : current === "review" ? `<p class="rose-here"><b>The treasure map</b>${vi("Bản đồ kho báu")}</p>`
      : current === "bank" ? `<p class="rose-here"><b>Explorer’s logbook</b>${vi("Sổ câu hỏi")}</p>` : `<p class="rose-here"><b>Camp games</b>${vi("Trò chơi ở trại")}</p>`;
    return `<div class="rose-wrap"><div class="rose">
        <svg class="rose-art" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="96" class="ring-outer"/><circle cx="100" cy="100" r="84" class="ring-inner"/>
          ${Array.from({ length: 32 }, (_, i) => { const a = (i * 11.25 * Math.PI) / 180, r1 = i % 4 ? 89 : 85; return `<path class="tick" d="M${(100 + r1 * Math.sin(a)).toFixed(1)} ${(100 - r1 * Math.cos(a)).toFixed(1)}L${(100 + 94 * Math.sin(a)).toFixed(1)} ${(100 - 94 * Math.cos(a)).toFixed(1)}"/>`; }).join("")}
          <path class="star star-b" d="M100 34l8 58 58 8-58 8-8 58-8-58-58-8 58-8z" transform="rotate(45 100 100)"/>
          <path class="star" d="M100 26l10 64 64 10-64 10-10 64-10-64-64-10 64-10z"/>
          <g class="needle" style="transform:rotate(${turn}deg)"><path class="needle-n" d="M100 44l7 56h-14z"/><path class="needle-s" d="M93 100h14l-7 56z"/></g>
        </svg>
        <ol class="pts" aria-label="Lessons on the compass">${pts}</ol>
        <button type="button" class="chest-btn" data-go="review"${current === "review" ? ' aria-current="page"' : ""} aria-label="The treasure map: big review">
          <svg viewBox="0 0 48 40" aria-hidden="true"><path class="chest-lid" d="M4 18c0-8 9-14 20-14s20 6 20 14z"/><rect class="chest-box" x="4" y="18" width="40" height="18" rx="3"/><rect class="chest-lock" x="20" y="15" width="8" height="9" rx="2"/></svg></button>
      </div>
      <div class="rose-side">${here}
        <p class="rose-more"><button type="button" class="tag-btn" data-go="review"${current === "review" ? ' aria-current="page"' : ""}>Treasure map <span lang="vi">Bản đồ kho báu</span></button>
        <button type="button" class="tag-btn" data-go="bank"${current === "bank" ? ' aria-current="page"' : ""}>Explorer’s logbook <span lang="vi">Sổ câu hỏi</span></button>
        <button type="button" class="tag-btn" data-go="games"${current === "games" ? ' aria-current="page"' : ""}>Camp games <span lang="vi">Trò chơi</span></button></p>
      </div></div>`;
  }

  /* ---------- map scraps (vocabulary) ---------- */
  function scrap(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key), pt = pointOf(L);
    return `<li class="scrap${done ? " is-pinned" : ""}" style="--i:${i}">
      <button type="button" class="scrap-in" data-scrap="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and pin it on the map">
        <span class="scrap-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="scrap-grid" aria-hidden="true">${pt}·${i + 1}</span>${PIN}
        <span class="scrap-word">${esc(nice(w.word))}</span><span class="scrap-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="scrap-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("scraps", "vocab", "Map scraps", "Từ vựng",
      `<p class="how">Tap a scrap to hear the word. A red pin marks every word you hear.${vi("Chạm vào mảnh bản đồ để nghe từ. Từ đã nghe được ghim kim đỏ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words pinned <span lang="vi">từ đã ghim</span></p>
       <ul class="scrap-list" style="--cols:${cols}">${L.words.map((w, i) => scrap(w, L, i)).join("")}</ul>`);
  }

  /* ---------- signposts (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("posts", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="post-list">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="post">
          <p class="post-sign"><span class="post-step">${esc(nice(s.step || `Step ${i + 1}`))}</span><span class="post-title">${esc(nice(s.title))}${vi(s.titleVi)}</span></p>
          <div class="post-body">
            <div class="post-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <div class="post-text">
              <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
              <p class="post-why">${esc(nice(s.en))}${vi(s.vi)}</p>
              <div class="post-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
              <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${STEP}<span>Step by step <span lang="vi">Xem từng bước</span></span></button>
            </div></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- field notebook (the builder) ---------- */
  const picks = {};
  function notebook(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const opt = B.pickers[0].options[p[0]] || {}, pic = r.image || opt.image;
    return panel("notebook", "", "Field notebook: who, which or where?", "Sổ thực địa: who, which hay where?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       ${B.pickers.map((pk, i) => `<div class="nb-pick" role="group" aria-label="${esc(pk.label)}"><p class="nb-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="nb-keys">${pk.options.map((o, j) => `<button type="button" class="nb-key" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="nb-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div>${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="nb-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-notebook="${esc(L.id)}"`);
  }

  /* ---------- the story, texts, letters, the reading, the writing and the dialogues ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no" aria-hidden="true">${i + 1}</span></li>`).join("")}</ol>${source(st)}`);
  }
  function textBlock(T, cls) {
    return panel(cls, "", T.title, T.titleVi,
      `<div class="txt"><img src="${T.image}" alt="" loading="lazy"><div class="txt-lines">${T.lines.map(([en, v]) => listen(en, v, "say say-para")).join("")}
       <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(T.lines.map((l) => l[0]).join(" ")))}">${EAR}<span>Hear it all <span lang="vi">Nghe cả bài</span></span></button></div></div>${source(T)}`);
  }
  function letter(T, kind) {
    return panel(`letter is-${kind}`, "", T.title, T.titleVi,
      `<div class="letter-card"><img src="${T.image}" alt="" loading="lazy"><div class="letter-paper">
        <p class="letter-head"><span>From: ${esc(T.from)}</span><span>To: ${esc(T.to)}</span></p>
        ${T.lines.map(([en, v]) => listen(en, v, "say say-para")).join("")}</div></div>${source(T)}`);
  }
  const whoOpen = {};
  function reading(L) {
    const R = L.reading;
    return panel("entry", "", R.title, R.titleVi,
      `<p class="lead">${esc(nice(R.topic))}${vi(R.topicVi)}</p>
       <ul class="ideas">${R.ideas.map(([t, im]) => `<li><img src="${im}" alt=""><span>${esc(t)}</span></li>`).join("")}</ul>
       <ol class="entry-parts">${R.parts.map((f) => `<li class="entry-part"><img src="${f.image}" alt="" loading="lazy"><div><h4>${esc(f.name)}${vi(f.nameVi)}</h4>${listen(f.en, f.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="which-h">Which ship? <span lang="vi">Tàu nào?</span></h4>
       <p class="how">Read each sentence. Is it about the Atocha or the Titanic?${vi("Đọc từng câu. Câu đó nói về tàu Atocha hay tàu Titanic?")}</p>
       <ol class="which-list">${R.who.map((c, k) => {
         const got = whoOpen[k];
         return `<li class="which${got ? " is-open" : ""}"><p>${esc(nice(c.line))}${vi(c.vi)}</p>
           ${got ? `<p class="which-a"><b>${esc(c.answer)}</b> · “${esc(nice(c.proof))}”</p>`
           : `<p class="which-btns">${["The Atocha", "The Titanic"].map((s) => `<button type="button" class="chip-btn" data-which="${k}" data-ship="${esc(s)}">${esc(s)}</button>`).join("")}</p>`}</li>`;
       }).join("")}</ol>${source(R)}`, ' id="entryPanel"');
  }
  function writingBlock(L) {
    const Wt = L.writing, mine = store.get("story7", ""), n = mine.trim() ? mine.trim().split(/\s+/).length : 0, shown = store.ticked("model7");
    return panel("writing", "", `Writing: ${Wt.title}`, `Viết: ${Wt.titleVi}`,
      `<p class="how">${esc(Wt.how)}${vi(Wt.howVi)}</p>
       <ol class="wr-pics">${Wt.pictures.map((p, i) => `<li><img src="${p.image}" alt="${esc(p.alt)}" loading="lazy"><p class="wr-note"><b>${i + 1}</b> ${esc(p.note)}${vi(p.noteVi)}</p>
         ${shown.has(String(i)) ? listen(p.line, p.lineVi, "say say-para") : `<button type="button" class="btn btn-quiet" data-model="${i}">Show a model sentence <span lang="vi">Xem câu mẫu</span></button>`}</li>`).join("")}</ol>
       <p class="wr-useful">Useful words <span lang="vi">Từ gợi ý</span>: ${Wt.useful.map((u) => `<span class="chip">${esc(u)}</span>`).join(" ")}</p>
       <label class="wr-label" for="myStory">My story <span lang="vi">Câu chuyện của em</span></label>
       <textarea id="myStory" class="wr-box" rows="5" data-mystory>${esc(mine)}</textarea>
       <p class="wr-count" aria-live="polite"><b data-count>${n}</b> words <span lang="vi">từ</span> · Write 20 or more. <span lang="vi">Viết từ 20 từ trở lên.</span></p>${source(Wt)}`, ' id="writingPanel"');
  }
  function dialogues(D) {
    return panel("talk", "", D.title, D.titleVi,
      `<ol class="talk-list">${D.scenes.map((s) => `<li class="talk-scene"><img src="${s.image}" alt="" loading="lazy"><div>${s.lines.map(([who, en, v]) => `<p class="bubble${(D.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</div></li>`).join("")}</ol>${source(D)}`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((x) => { byId[x.id] = x; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("checkpoint", "practice", "Checkpoint", "Trạm kiểm tra",
      `<p class="steps-count">Question ${i + 1} of ${list.length}<span class="dots" aria-hidden="true">${list.map((x, k) => `<i class="${store.ticked("done").has(x.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function watchOut(o) {
    return panel("watch", "", o.wrong ? "Watch out!" : "Remember", o.wrong ? "Cẩn thận!" : "Ghi nhớ",
      `<div class="wo">${o.wrong ? `<p class="wo-wrong"><span class="x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="wo-right">${o.wrong ? '<span class="ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="wo-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-point" aria-hidden="true">${POINTS[n]}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="lh-meta">Lesson ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Bài ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L) : ""}
      ${vocab(L)}${L.treasure ? textBlock(L.treasure, "game-text") : ""}${L.email ? letter(L.email, "email") : ""}${L.postcard ? letter(L.postcard, "postcard") : ""}
      ${L.dialogues ? dialogues(L.dialogues) : ""}
      ${grammar(L)}${L.builder ? notebook(L) : ""}${L.writing ? writingBlock(L) : ""}${L.oops ? watchOut(L.oops) : ""}${practice(L)}
      <p class="next-leg"><button type="button" class="btn btn-main" data-go="${next}">${STEP}<span>${next === "review" ? "To the treasure map" : `Next: ${POINTS[n + 1]} · ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến bản đồ kho báu" : `Tiếp: bài ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the treasure map (the big review) ----------
     A dashed trail with ten flag spots runs across Fin's map from the camp to the chest. Each right answer plants the
     next flag; when all ten are planted the chest's lid is drawn open (no motion of its own). */
  const SPOTS = [[46, 330], [112, 292], [160, 236], [118, 178], [182, 130], [262, 150], [318, 210], [392, 238], [440, 170], [404, 96]];
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const planted = () => store.ticked("flags");
  const mapQ = () => POOL[store.get("flagAt", 0) % POOL.length];
  function mapArt(f) {
    const full = f.size >= ITEMS.length;
    const trail = SPOTS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
    return `<svg class="tmap" viewBox="0 0 520 380" role="img" aria-label="Treasure map: ${f.size} of ${ITEMS.length} flags planted">
      <rect class="tm-paper" x="6" y="6" width="508" height="368" rx="18"/>
      <path class="tm-sea" d="M380 300c40-20 90-10 128 10v58H330c10-30 22-56 50-68z"/>
      <path class="tm-lake" d="M210 300c18-14 54-12 66 4 10 14-6 30-34 30s-48-20-32-34z"/>
      <path class="tm-river" d="M20 120c60 10 80 60 140 60s70-40 120-30"/>
      <g class="tm-trees">${[[60, 60], [90, 84], [64, 104], [300, 60], [328, 82], [470, 300], [250, 250], [36, 220]].map(([x, y]) => `<path d="M${x} ${y - 16}l12 22h-24z"/>`).join("")}</g>
      <g class="tm-hills"><path d="M200 70l30-34 30 34z"/><path d="M240 70l24-26 24 26z"/></g>
      <path class="tm-trail" d="${trail}L440 64"/>
      ${SPOTS.map(([x, y], i) => (f.has(String(i))
        ? `<g class="tm-flag is-planted"><path class="tm-pole" d="M${x} ${y}v-30"/><path class="tm-cloth" d="M${x} ${y - 30}l20 7-20 7z"/><circle class="tm-dot" cx="${x}" cy="${y}" r="5"/></g>`
        : `<g class="tm-flag"><circle class="tm-spot" cx="${x}" cy="${y}" r="10"/><text class="tm-n" x="${x}" y="${y + 4}">${i + 1}</text></g>`)).join("")}
      <g class="tm-chest${full ? " is-open" : ""}" transform="translate(420 30)">
        ${full ? '<path class="chest-lid" d="M2 22l6-20h32l6 20z"/><path class="tm-gold" d="M8 24h32l-4-6H12z"/>' : '<path class="chest-lid" d="M2 22c0-10 10-16 22-16s22 6 22 16z"/>'}
        <rect class="chest-box" x="2" y="22" width="44" height="22" rx="3"/><rect class="chest-lock" x="20" y="18" width="8" height="10" rx="2"/></g>
      <g class="tm-rose" transform="translate(470 336)"><circle r="20"/><path d="M0-18l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/></g>
    </svg>`;
  }
  function treasureMap() {
    const f = planted(), full = f.size >= ITEMS.length;
    return `<div class="hunt" id="hunt"><div class="hunt-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="hunt-say">${esc(nice(U.guide.hello))}${vi(U.guide.helloVi)}</p>
        <p class="hunt-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="hunt-main"><figure class="hunt-fig">${mapArt(f)}</figure>
      <ol class="finds">${ITEMS.map((w, i) => `<li class="find${f.has(String(i)) ? " is-planted" : ""}"><img src="${w.image}" alt=""><span class="find-n" aria-hidden="true">${i + 1}</span><span class="find-name">${esc(nice(w.word))}${vi(w.vi)}</span></li>`).join("")}</ol></div>
      ${full ? `<div class="hunt-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-hunt-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card hunt-q" data-flow="hunt"><p class="how">${esc(COL.how)} <span lang="vi">Trả lời đúng để cắm lá cờ tiếp theo.</span></p>${question(mapQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-point" aria-hidden="true">★</span><div><h2 id="h-review">The treasure map${vi("Bản đồ kho báu")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("hunt-panel", "", "Plant the ten flags", "Cắm mười lá cờ", treasureMap())}
      ${panel("recap", "", "One line from every point of the compass", "Mỗi hướng một mẫu câu", `<ol class="recap-list">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-pt">${POINTS[i]}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the explorer's logbook (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((x) => f === "all" || x.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Explorer’s logbook${vi("Sổ câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L, i) => [L.id, `${POINTS[i]} · ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((x) => `<li class="q-card">${question(x)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Camp games${vi("Trò chơi ở trại")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#b97f00", cool: C.accent2, good: "#2f7d4f", bad: C.accent4, display: "Alfa Slab One", read: "Literata" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the logbook deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="lb-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    const k = Math.max(0, LESSONS.findIndex((x) => x.id === L.id));
    return `<div class="logbook" data-dir="${v.dir || ""}">
      <header class="lb-top"><p>Logbook · ${POINTS[k]} · Lesson ${esc(L.id || "")} <span lang="vi">Nhật ký hành trình</span></p><button type="button" class="lb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="lb-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="lb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="lb-text">${sl.top ? `<p class="lb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="lb-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="lb-bad"><span class="x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="lb-ok"><span class="ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="lb-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="lb-ask"><p class="lb-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="lb-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="rope" aria-label="Page ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Page ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Logbook" });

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
    if (kind === "hunt") {
      if (ok) {
        const f = planted(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("flags", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("flagAt", store.get("flagAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-hunt-next>${ok ? "Next flag" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function pin(btn) {
    const key = btn.dataset.scrap, li = btn.closest(".scrap");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-pinned");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.scrap) { pin(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-notebook]").outerHTML = notebook(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".checkpoint").outerHTML = practice(L); return; }
    if (d.huntNext != null || d.huntReset != null) { if (d.huntReset != null) { store.set("flags", []); store.set("flagAt", 0); } $("#hunt").outerHTML = treasureMap(); return; }
    if (d.which != null) {
      const L = LESSONS.find((x) => x.reading), c = L.reading.who[+d.which];
      if (d.ship === c.answer) { whoOpen[+d.which] = true; K.say(K.plain(`${c.answer}. ${c.proof}`)); $("#entryPanel").outerHTML = reading(L); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.model != null) {
      const box = $("#myStory"); if (box) store.set("story7", box.value);
      store.tick("model7", d.model); const L = LESSONS.find((x) => x.writing), p = L.writing.pictures[+d.model];
      K.say(K.plain(p.line)); $("#writingPanel").outerHTML = writingBlock(L);
    }
  });
  document.addEventListener("input", (e) => {
    if (!e.target.matches || !e.target.matches("[data-mystory]")) return;
    const txt = e.target.value, n = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    store.set("story7", txt);
    const c = $("[data-count]"); if (c) c.textContent = n;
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
