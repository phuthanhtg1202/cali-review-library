/* Hello Balloons: this unit's own design.
   A first-day welcome party. Each lesson is one big balloon on the garland at the top; it fills with colour from the
   bottom up as its words are heard. Every word is a balloon card tied on with a string; hearing it ties a ribbon bow on
   for good. Grammar sits in round speech bubbles, lesson 1 has a sticker name badge (Hello! I'm …), and the big review
   ties twelve balloons onto the welcome arch.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["red", "yellow", "blue", "green", "purple", "pink", "orange"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  /* a balloon drawn in SVG; fill (0–1) colours it from the bottom up */
  let uid = 0;
  const BALLOON = (fill = 1, hue = "red") => {
    const id = `bf${++uid}`, top = 4 + 40 * (1 - Math.max(0, Math.min(1, fill)));
    return `<svg class="bal-art h-${hue}" viewBox="0 0 40 60" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="${top.toFixed(1)}" width="40" height="60"/></clipPath></defs>
      <ellipse class="bal-empty" cx="20" cy="22" rx="16" ry="19"/><ellipse class="bal-fill" cx="20" cy="22" rx="16" ry="19" clip-path="url(#${id})"/>
      <ellipse class="bal-shine" cx="14" cy="14" rx="4" ry="6"/><path class="bal-knot" d="M17 41h6l-3 4z"/><path class="bal-string" d="M20 45c-3 4 3 7 0 11"/></svg>`;
  };
  const BOW = '<svg class="bow" viewBox="0 0 32 20" aria-hidden="true"><path d="M16 10C10 2 3 3 3 9s7 7 13 1c6 6 13 5 13-1s-7-7-13 1z"/><path d="M14 11l-4 8M18 11l4 8"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as party tags: slot words are dashed (fill them in), fixed words are solid */
  const SLOT = /^(name|number|colour|age|action|a|balloons|up \/ down|open \/ close|your book|action \+ up \/ down|, please\.)$/i;
  const formula = (src) => String(src || "").split("\n").map((form) => `<p class="formula">${form.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()); return `<span class="fchip${SLOT.test(t.replace(/[?.!]+$/, "")) ? " slot" : ""}">${esc(t)}</span>`; })
      .join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  /* the arrows under the general structure: [from, to, why in Vietnamese, why in English, kind] ("fix" = a common mistake) */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a party card: one section of a lesson, a card with a scalloped top and a gift tag label */
  const card = (cls, land, title, titleVi, body, extra = "") => `<section class="pcard ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="pcard-tag"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Family and Friends 1 · Starter <span lang="vi">Bài mở đầu</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${BALLOON(1, "yellow")}<span>${esc(H.start)} <span lang="vi">Vào bữa tiệc</span></span></button>
      </div>`;
  }

  /* ---------- the balloon garland (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const stops = LESSONS.map((L, i) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="stop${all ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        ${BALLOON(n / L.words.length, HUES[i % HUES.length])}<span class="stop-no">Bunch ${esc(L.id)}</span><span class="stop-name">${esc(nice(L.title))}</span>
        <span class="stop-got" aria-label="${n} of ${L.words.length} balloons tied">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "The arch", "Cổng bóng bay", "arch"], ["bank", "Question jar", "Ngân hàng câu hỏi", "jar"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="stop stop-tag stop-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="tag-hole" aria-hidden="true"></span><span class="stop-name">${t}</span><span class="stop-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="garland"><ol class="stops" aria-label="Party balloons">${stops}${extra}</ol></div>`;
  }

  /* ---------- balloon word cards (vocabulary) ---------- */
  function wordCard(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="wb h-${HUES[(i + Number(L.id)) % HUES.length]}${done ? " is-tied" : ""}${w.fit ? " is-fit" : ""}" style="--i:${i}">
      <button type="button" class="wb-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and tie the balloon">
        <span class="wb-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="wb-word">${esc(nice(w.word))}</span><span class="wb-vi" lang="vi">${esc(w.vi)}</span>
        <span class="wb-tag" aria-hidden="true">${done ? `${BOW}Tied` : "Tap me"}</span>
      </button>
      ${w.model ? `<button type="button" class="wb-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return card("words", "vocab", "Word balloons", "Từ vựng",
      `<p class="how">Tap a balloon to hear the word. Each word you hear gets a bow.${vi("Chạm vào quả bóng để nghe từ. Từ nào đã nghe sẽ được thắt nơ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} balloons tied <span lang="vi">quả bóng đã buộc</span></p>
       <ul class="wb-grid" style="--cols:${cols}">${L.words.map((w, i) => wordCard(w, L, i)).join("")}</ul>`);
  }

  /* ---------- speech bubbles (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return card("bubbles", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="bubble-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="bubble h-${HUES[i % HUES.length]}">
          <div class="bubble-pics n-${Math.min(pics.length, 3)}">${pics.slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="bubble-body">
          <h4><span class="bubble-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="bubble-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="bubble-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${BALLOON(1, "blue")}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the builder: a sticker name badge in lesson 1, a party sign in the others ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    const badge = L.id === "1";
    const lines = [[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi || "Hỏi"], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi || "Đáp"]].filter(([s]) => s)
      .map(([s, v, lab, labVi]) => `<button type="button" class="build-line" data-say="${esc(K.plain(K.sentence(s)))}"><small>${esc(lab)} <span lang="vi">${esc(labVi)}</span></small>${blocks(s)}${vi(v)}</button>`).join("");
    const name = (B.pickers[0].options[p[0]] || {}).label || "";
    return card(badge ? "badge-maker" : "builder", "", badge ? "Hello! name badge" : "Party sign", badge ? "Thẻ tên Hello!" : "Bảng ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="build-out">${badge ? `<div class="name-badge" aria-label="Name badge: Hello! I’m ${esc(name)}"><p class="nb-top">HELLO!</p><p class="nb-sub">my name is</p>
           <div class="nb-name">${pic ? `<img src="${pic}" alt="">` : ""}<b>${esc(name)}</b></div></div>` : pic ? `<img class="build-pic" src="${pic}" alt="">` : ""}
         <div class="build-lines">${lines}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-builder="${esc(L.id)}"`);
  }

  /* ---------- story, chant and song ---------- */
  function storyBlock(st) {
    return card("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Read and listen. Who is speaking?${vi("Đọc và nghe. Ai đang nói?")}</p>
       <ol class="frames">${st.panels.map((p) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="say-bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function rhyme(R, kind) {
    const isSong = kind === "song";
    return card(isSong ? "song" : "chant", "", `${isSong ? "Song" : "Chant"}: ${R.title}`, `${isSong ? "Bài hát" : "Bài vè"}: ${R.titleVi}`,
      `<p class="how">${isSong ? "Tap a line to hear it, then sing along and point to the balloons." : "Tap a line to hear it, then say it and count on your fingers."}${vi(isSong ? "Chạm vào từng dòng để nghe, rồi hát theo và chỉ vào quả bóng." : "Chạm vào từng dòng để nghe, rồi đọc theo và đếm bằng ngón tay.")}</p>
       <ol class="verses">${R.lines.map(([en, v, extra], i) => `<li class="verse h-${HUES[i % HUES.length]}"><span class="verse-art">${typeof extra === "number" ? `<b>${extra}</b>` : BALLOON(1, extra || HUES[i % HUES.length])}</span>${listen(en, v, "say say-sing")}</li>`).join("")}</ol>
       <button type="button" class="btn btn-main" data-say="${esc(K.plain(R.lines.map((l) => l[0]).join(" ")))}">${EAR}<span>Hear it all <span lang="vi">Nghe cả bài</span></span></button>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson, "btn btn-quiet") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return card("practice", "practice", "Party quiz", "Đố vui",
      `<p class="dots-count">Question ${i + 1} of ${list.length}<span class="dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function watchOut(o) {
    return card("oops", "", o.wrong ? "Pop! Watch out" : "Remember", o.wrong ? "Cẩn thận nhé" : "Ghi nhớ",
      `<div class="oo">${o.wrong ? `<p class="oo-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="oo-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="oo-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${HUES[n % HUES.length]}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-bal">${BALLOON(heardIn(L) / L.words.length, HUES[n % HUES.length])}<b>${esc(L.id)}</b></span><div>
        <p class="lh-no">Balloon bunch ${esc(L.id)} <span lang="vi">Chùm bóng ${esc(L.id)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${vocab(L)}${L.story ? storyBlock(L.story) : ""}${L.chant ? rhyme(L.chant, "chant") : ""}${L.song ? rhyme(L.song, "song") : ""}
      ${grammar(L)}${L.builder ? builder(L) : ""}${L.oops ? watchOut(L.oops) : ""}${practice(L)}
      <p class="next-bunch"><button type="button" class="btn btn-main" data-go="${next}">${BALLOON(1, HUES[(n + 1) % HUES.length])}<span>${next === "review" ? "Tie the balloons on the arch" : `Bunch ${esc(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Buộc bóng lên cổng chào" : `Sang chùm bóng ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the welcome arch (the big review) ----------
     Twelve strings hang from the arch. An empty string is a dashed outline; a right answer ties on the next balloon with
     its picture. No motion beyond one fade. */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const tiedSet = () => store.ticked("arch");
  const archQ = () => POOL[store.get("archAt", 0) % POOL.length];
  function arch() {
    const f = tiedSet(), full = f.size >= ITEMS.length;
    return `<div class="tie" id="arch"><div class="tie-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="tie-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="tie-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="arch" aria-label="The welcome arch: ${f.size} of ${ITEMS.length} balloons tied on">${ITEMS.map((w, i) => `<li class="ab h-${HUES[i % HUES.length]}${f.has(String(i)) ? " is-tied" : ""}" style="--k:${i}">
        ${f.has(String(i)) ? `<span class="ab-pic"><img src="${w.image}" alt=""></span><span class="ab-word">${esc(nice(w.word))}</span>` : `<span class="ab-empty" aria-hidden="true">${i + 1}</span><span class="sr">String ${i + 1}, no balloon yet</span>`}</li>`).join("")}</ol>
      ${full ? `<div class="tie-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-arch-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card tie-q" data-flow="arch"><p class="how">${esc(COL.how)}</p>${question(archQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-bal">${BALLOON(1, "yellow")}<b>★</b></span><div><p class="lh-no">The whole party <span lang="vi">Cả bữa tiệc</span></p><h2 id="h-review">The welcome arch${vi("Cổng chào bóng bay")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${card("arch-card", "", "Tie on the balloons", "Buộc bóng lên cổng", arch())}
      ${card("recap", "", "One line from every bunch", "Mẫu câu của từng chùm bóng", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card h-${HUES[i % HUES.length]}"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="pcard again"><summary>Read the welcome party again <span lang="vi">Đọc lại bữa tiệc chào mừng</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question jar (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question jar${vi("Ngân hàng câu hỏi")}</h2>
      <label>Bunch <span lang="vi">Chùm bóng</span> <select id="bankFilter">${[["all", "All bunches"], ...LESSONS.map((L) => [L.id, `Bunch ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9a100", cool: C.accent4, good: "#2f9e44", bad: "#c92a2a", display: "Pattaya", read: "Mitr" } });
    /* bring the open balloon into view along the garland only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .stops"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the speech bubble deck (grammar slides) ----------
     Each slide is one big round speech bubble; the new piece of a sentence is outlined in yellow, and the trail at the
     bottom is a row of small balloons that fill in as the class moves on. */
  const line = (src, sl = {}) => `<p class="h-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="sb-deck" data-dir="${v.dir || ""}">
      <header class="sb-top"><p>Speech bubbles · Bunch ${esc(L.id || "")} <span lang="vi">Bong bóng lời nói</span></p><button type="button" class="sb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sb-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sb-text">${sl.top ? `<p class="sb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="h-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="h-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="h-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="h-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="h-ask"><p class="h-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main h-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sb-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="sb-trail" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-done" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Speech bubble slides" });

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
    if (kind === "arch") {
      if (ok) {
        const f = tiedSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("arch", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("archAt", store.get("archAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-arch-next>${ok ? "Next balloon" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function tie(btn) {
    const key = btn.dataset.word, li = btn.closest(".wb");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-tied");
    const tag = li.querySelector(".wb-tag"); if (tag) tag.innerHTML = `${BOW}Tied`;
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { tie(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-builder]"); box.outerHTML = builder(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.archNext != null || d.archReset != null) { if (d.archReset != null) { store.set("arch", []); store.set("archAt", 0); } $("#arch").outerHTML = arch(); }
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
