/* Passport Gates: this unit's own design.
   An airport departure hall. A departure board at the top is the menu (one row per gate, its status changes as the child
   listens and answers), words are luggage tags, grammar is printed on boarding passes, and the big review stamps eight
   countries into a passport. Every picture and icon is a file in assets/img/ (placeholders: see ART-PROMPTS.md); the
   page draws none. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the checks' contract. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const ICO = (name, cls = "ico") => `<img class="${cls}" src="assets/img/icon-${name}.webp" alt="">`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ICO("speaker")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s*→\s*/).map((part) => part.split(/\s\+\s/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>')).join('<span class="then">→</span>')}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b>${vi(why)}</li>`).join("")}</ol>` : "");
  const panel = (cls, pea, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${pea ? ` data-pea="${pea}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  const dot = (s) => (s.endsWith(".") ? s : `${s}.`); /* "the U.S.A." already ends with a full stop */

  /* ---------- progress: a gate is stamped when its words are heard and its practice is right ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  const rightIn = (L) => [...store.ticked("right")].filter((k) => k.startsWith(`${L.id}:`)).length;
  const NEED = 3;
  const stamped = (L) => heardIn(L) >= L.words.length && rightIn(L) >= NEED;
  const statusOf = (L) => (stamped(L) ? ["Stamped", "Đã đóng dấu", "is-done"] : heardIn(L) >= L.words.length ? ["Checked in", "Đã làm thủ tục", "is-in"] : ["Boarding", "Đang lên máy bay", ""]);

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${ICO("plane")}<span>${esc(H.start)}${vi("Đến cổng 1")}</span></button>
      </div>`;
  }

  /* ---------- the departure board ---------- */
  function renderNav() {
    const rows = LESSONS.map((L) => {
      const [s, sv, cls] = statusOf(L);
      return `<li><button type="button" class="row ${cls}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="row-gate">Gate ${esc(L.id)}</span><span class="row-name">${esc(nice(L.title))}</span><span class="row-status">${s}${vi(sv)}</span></button></li>`;
    }).join("");
    const extra = [["review", "Passport control", "Ôn tập cả bài"], ["bank", "Information desk", "Ngân hàng câu hỏi"], ["games", "Play lounge", "Trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="desk" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span>${vi(tv)}</button></li>`).join("");
    return `<div class="board"><p class="board-title">${ICO("plane")} Departures${vi("Chuyến bay")}</p><ol class="rows" aria-label="Lessons">${rows}</ol></div><ul class="desks">${extra}</ul>`;
  }

  /* ---------- luggage tags (words) ---------- */
  function tag(w, L) {
    const heard = store.ticked("heard").has(`${L.id}:${w.word}`);
    return `<li class="tag${heard ? " is-heard" : ""}"><button type="button" class="tag-btn" data-say="${esc(K.plain(w.say || w.word))}" data-heard="${esc(`${L.id}:${w.word}`)}">
      <span class="tag-hole" aria-hidden="true"></span><img src="${w.image}" alt="" loading="lazy">
      <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span></button></li>`;
  }
  const vocab = (L) => panel("vocab", "vocab", "Words", "Từ vựng",
    `<p class="how">Tap a tag to hear it. <b data-count="${L.id}">${heardIn(L)}</b> of ${L.words.length} heard.${vi("Chạm vào thẻ để nghe.")}</p>
     <ul class="tags cols-${L.cols || 4}">${L.words.map((w) => tag(w, L)).join("")}</ul>`);

  /* ---------- grammar: boarding passes ---------- */
  function pass(s, i, L) {
    const pics = s.images || (s.image ? [s.image] : []);
    return `<li class="pass"><div class="pass-head"><span>${esc(s.step.split(" · ").slice(0, 2).join(" · "))}</span><span class="pass-to">${ICO("plane")}</span></div>
      <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
      <div class="pass-pics">${pics.map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
      <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
      <p class="rule">${esc(nice(s.en))}${vi(s.vi)}</p>
      <div class="pass-ex">${(s.examples || []).map(([en, v]) => listen(en, v, "say say-ex")).join("")}</div>
      ${K.slides.of(L.id).length ? `<button type="button" class="step-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</li>`;
  }
  const oops = (o) => `<aside class="watch"><h4>${o.wrong ? "Watch out" : "Remember"}${vi(o.wrong ? "Cẩn thận" : "Ghi nhớ")}</h4>${o.wrong ? `<p class="wrong">${ICO("cross")} <s>${esc(nice(o.wrong))}</s></p>` : ""}
    <p class="right">${ICO("check")} ${esc(nice(o.right))}${vi(o.rightVi)}</p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></aside>`;
  function grammar(L) {
    const g = L.grammar, talk = g.kind === "talk";
    return panel("grammar", "grammar", g.title || (talk ? "Useful language" : "Grammar"), g.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="passes">${g.steps.map((s, i) => pass(s, i, L)).join("")}</ol>${L.oops ? oops(L.oops) : ""}`);
  }

  /* ---------- sentence builder ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const shot = (i) => (B.pickers[i].options[p[i]] || {}).image;
    return panel("maker", "", "Flight desk", "Quầy ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p>${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="picks">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="maker-out"><div class="maker-pics">${B.pickers.map((_, i) => `<img src="${shot(i)}" alt="">`).join("")}</div>
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, profiles, song, chant, reading, listening, writing ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title, st.titleVi,
      `<ol class="frames">${st.panels.map((p, i) => `<li><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption><span class="frame-no">${i + 1}</span>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">${esc(st.source || "")}</p>`);
  }
  function profiles(list) {
    return panel("profiles", "", "Who is who?", "Ai là ai?",
      `<p class="how">Look, ask and answer. Tap a sentence to hear it.${vi("Nhìn, hỏi và trả lời. Chạm câu để nghe.")}</p>
       <ul class="cards">${list.map((p) => `<li class="card"><img src="${p.image}" alt="" loading="lazy"><h4>${esc(p.name)}</h4>
         ${listen(`${p.she ? "She" : "He"}’s ${p.age}.`, "", "say say-mini")}${listen(dot(`${p.she ? "She" : "He"}’s from ${p.country}`), "", "say say-mini")}</li>`).join("")}</ul>`);
  }
  const songBlock = (S, kind) => panel(kind, "", S.title, S.titleVi,
    `<div class="sheet"><img src="${S.image}" alt="" loading="lazy"><ol class="lines">${S.lines.map(([en, v]) => `<li>${listen(en, v, "say say-line")}</li>`).join("")}</ol></div>
     <button type="button" class="step-btn" data-say-all="${esc(S.lines.map(([en]) => K.plain(en)).join("|"))}">${ICO("speaker")} Hear it all${vi("Nghe cả bài")}</button>
     ${S.actions ? `<ul class="actions">${S.actions.map(([en, v]) => `<li>${esc(en)}${vi(v)}</li>`).join("")}</ul>` : ""}
     ${S.words ? `<p class="how">Words in it: ${S.words.join(", ")}.${vi("Các từ có trong bài.")}</p>` : ""}
     <p class="source">${esc(S.note)}${vi(S.noteVi)}</p>`);

  let readAt = 0, readPool = null, readMiss = "";
  function readingBlock(R) {
    if (!readPool) readPool = K.shuffle(R.paras.map((_, i) => i));
    const done = readAt >= R.paras.length;
    return panel("reading", "", R.title, R.titleVi,
      `<ol class="paras">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>
       <div class="order" data-read-board><h4>Put the story in order${vi("Sắp xếp truyện")}</h4>
         <ol class="order-done">${R.paras.slice(0, readAt).map((p, i) => `<li><span class="frame-no">${i + 1}</span>${esc(p.order)}</li>`).join("")}</ol>
         ${done ? `<p class="got">${ICO("check")} You put it in order!${vi("Đúng thứ tự rồi!")} <button type="button" class="link" data-read-reset>Again${vi("Làm lại")}</button></p>`
           : `<p>What comes ${readAt ? "next" : "first"}?${vi(readAt ? "Câu nào tiếp theo?" : "Câu nào đầu tiên?")}</p>
              <ul class="order-pool">${readPool.filter((i) => i >= readAt).map((i) => `<li><button type="button" class="choice${readMiss === String(i) ? " is-wrong" : ""}" data-read="${i}">${esc(R.paras[i].order)}</button></li>`).join("")}</ul>`}
       </div>`);
  }

  const listenPick = {};
  function listeningBlock(N) {
    return panel("listening", "", N.title, N.titleVi,
      `<div class="radio"><img src="${N.image}" alt="" loading="lazy"><button type="button" class="step-btn" data-say="${esc(K.plain(N.text))}">${ICO("speaker")} Play${vi("Nghe")}</button></div>
       <ol class="rounds">${N.rounds.map((r, i) => `<li><p class="q-en">${esc(r.q)}${vi(r.qVi)}</p><ul class="pick-pics">${r.options.map((o) => {
         const chosen = listenPick[i] === o.label, right = o.label === r.answer;
         return `<li><button type="button" class="picbtn${chosen ? (right ? " is-right" : " is-wrong") : ""}" data-listen="${i}" data-val="${esc(o.label)}"><img src="${o.image}" alt="" loading="lazy"><span>${esc(o.label)}</span>${chosen ? ICO(right ? "check" : "cross", "mark") : ""}</button></li>`;
       }).join("")}</ul></li>`).join("")}</ol>
       <p class="source">${esc(N.source)}</p>`, " data-listen-board");
  }

  const capsDone = {};
  const about = {};
  function capsLine(s, i) {
    const done = capsDone[i] || (capsDone[i] = new Set());
    const need = capsNeeded(s);
    const parts = s.split(" ").map((w, k) => {
      const low = w.toLowerCase();
      return need.has(k) && done.has(k) ? `<b class="capped">${esc(nice(w))}</b>`
        : `<button type="button" class="cap" data-cap="${i}" data-at="${k}">${esc(nice(low))}</button>`;
    }).join(" ");
    const all = [...need].every((k) => done.has(k));
    return `<li class="${all ? "is-done" : ""}"><p>${parts}</p>${all ? `<p class="got">${ICO("check")} ${listen(s, "", "say say-mini")}</p>` : ""}</li>`;
  }
  /* the word positions that start with a capital letter in the right sentence */
  const capsNeeded = (s) => new Set(s.split(" ").map((w, k) => (/^[A-Z]/.test(w) ? k : -1)).filter((k) => k >= 0));
  function writingBlock(W) {
    const opts = W.choices;
    const value = (key) => about[key] || (key === "name" ? "" : opts[key][0]);
    const sent = W.frame.map(([start, key]) => `${start} ${value(key) || "___"}${key === "age" ? " years old" : ""}.`);
    return panel("writing", "", W.title, W.titleVi,
      `<p class="how">Tap the words that need a capital letter.${vi("Chạm vào các từ cần viết hoa.")}</p>
       <ol class="caps">${W.capitals.map(capsLine).join("")}</ol>
       <div class="mine"><img src="${W.image}" alt="" loading="lazy"><div>
         <label>Your name${vi("Tên em")} <input type="text" data-about="name" value="${esc(about.name || "")}" maxlength="24"></label>
         ${["age", "country", "season"].map((k) => `<p class="chips" role="group" aria-label="${k}">${opts[k].map((o) => `<button type="button" class="choice${value(k) === o ? " is-on" : ""}" data-about-pick="${k}" data-val="${esc(o)}" aria-pressed="${value(k) === o}">${esc(o)}</button>`).join("")}</p>`).join("")}
         <p class="my-text" data-mytext>${sent.map((s) => esc(nice(s))).join(" ")}</p>
         <button type="button" class="step-btn" data-say="${esc(K.plain(sent.join(" ").replace(/___/g, "blank")))}" data-mine>${ICO("speaker")} Read it${vi("Đọc bài của em")}</button></div></div>`, " data-write-board");
  }

  /* ---------- practice ---------- */
  const missed = new Map();
  function question(q) {
    const p = K.prepare(q), n = esc(q.id);
    const body = p.choices ? p.choices.map((c) => `<button type="button" class="choice" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")
      : p.tiles ? `<div class="built" data-built aria-live="polite"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" class="choice" data-tile="${esc(t)}">${esc(nice(t))}</button>`).join("")}</div>
         <button type="button" class="step-btn" data-check>Check${vi("Kiểm tra")}</button> <button type="button" class="link" data-reset>Clear${vi("Xoá")}</button>`
      : `<p class="typed"><input type="text" aria-label="Your answer" data-type autocomplete="off"><button type="button" class="step-btn" data-check>Check${vi("Kiểm tra")}</button></p>`;
    return `<div class="q" data-q="${n}">${q.image ? `<img src="${q.image}" alt="" loading="lazy">` : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-en">${esc(nice(q.prompt))}</p><div class="answers">${body}</div><p class="feedback" aria-live="polite"></p></div>`;
  }
  const practiceSets = {};
  const practice = (L) => {
    const set = practiceSets[L.id] || (practiceSets[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: NEED + 1 }));
    return panel("practice", "practice", "Check in", "Làm thủ tục",
      `<p class="how">Answer ${NEED} and hear all the words to stamp Gate ${L.id}.${vi("Trả lời đúng 3 câu và nghe hết từ để đóng dấu.")}</p><div class="qs">${set.map(question).join("")}</div>`);
  };

  /* ---------- lessons ---------- */
  function renderLesson(L) {
    const i = LESSONS.indexOf(L), next = LESSONS[i + 1];
    return `<section class="gate" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="gate-head"><img class="stamp${stamped(L) ? " is-got" : ""}" src="assets/img/stamp-${L.id}.webp" alt="${stamped(L) ? `Gate ${L.id} stamp` : ""}">
        <div><h2 id="h-${L.id}">Gate ${L.id}: ${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${grammar(L)}
      ${L.builder ? builder(L) : ""}${L.profiles ? profiles(L.profiles) : ""}${L.song ? songBlock(L.song, "song") : ""}${L.chant ? songBlock(L.chant, "chant") : ""}
      ${L.reading ? readingBlock(L.reading) : ""}${L.listening ? listeningBlock(L.listening) : ""}${L.writing ? writingBlock(L.writing) : ""}
      ${practice(L)}
      <p class="onward"><button type="button" class="step-btn" data-go="${next ? `lesson-${next.id}` : "review"}">${next ? `Fly to Gate ${next.id}` : "Go to passport control"} ${ICO("next")}</button></p></section>`;
  }

  /* ---------- passport control: the big review ---------- */
  const FLY = () => K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => q.lesson !== "mix"))).slice(0, (U.collect.items || []).length);
  let flight = null, flyAt = 0;
  const got = () => store.ticked("stamps");
  function passport() {
    const items = U.collect.items, have = got();
    return `<div class="passport"><p class="pp-head">${esc(U.collect.board.replace("{n}", have.size).replace("{total}", items.length))}${vi(U.collect.boardVi.replace("{n}", have.size).replace("{total}", items.length))}</p>
      <ol class="pp-grid">${items.map((w) => `<li class="${have.has(w.word) ? "is-got" : ""}">${have.has(w.word) ? `<img src="${w.image}" alt="${esc(w.word)}"><span>${esc(nice(w.word))}</span>` : '<span aria-label="Empty stamp">?</span>'}</li>`).join("")}</ol></div>`;
  }
  function flyBox() {
    const items = U.collect.items;
    if (flyAt >= items.length) {
      const all = got().size >= items.length;
      return `<div class="fly-end"><img src="assets/img/${all ? "takeoff" : "holly"}.webp" alt=""><p class="big-cheer">${esc(all ? U.collect.cheerAll : U.collect.cheerSome)}</p><p>${esc(all ? U.collect.all : U.collect.some)}${vi(all ? U.collect.allVi : U.collect.someVi)}</p>
        <button type="button" class="step-btn" data-fly-again>${esc(U.collect.again)}${vi(U.collect.againVi)}</button></div>`;
    }
    if (!flight) flight = FLY();
    return `<div class="fly" data-fly><p class="how">Question ${flyAt + 1} of ${items.length}.${vi(U.collect.how)}</p>${question(flight[flyAt])}</div>`;
  }
  function renderReview() {
    const F = U.final, words = K.words().filter((w) => w.image);
    return `<section data-pea="review" class="review"><h2>Passport control${vi("Ôn tập cả bài")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p>
      ${panel("sum", "", "Six gates, six patterns", "Sáu cổng, sáu mẫu câu", `<ul class="sums">${F.summary.map((s, i) => `<li><img src="assets/img/stamp-${i + 1}.webp" alt=""><div><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi, "say say-mini")}${listen(s.reply, s.replyVi, "say say-mini")}<p>${esc(nice(s.key))}${vi(s.keyVi)}</p></div></li>`).join("")}</ul>`)}
      ${panel("flip", "", "Luggage check", "Ôn từ", `<p class="how">Say the word, then tap to check.${vi("Nói từ tiếng Anh, rồi chạm để kiểm tra.")}</p>
        <ul class="flips">${words.map((w) => `<li><button type="button" class="flip" aria-pressed="false" data-say="${esc(K.plain(w.say || w.word))}"><img src="${w.image}" alt="" loading="lazy"><span class="back">${esc(nice(w.word))}${vi(w.vi)}<small>${esc(nice(w.model || ""))}</small></span><span class="front">?</span></button></li>`).join("")}</ul>`)}
      ${panel("mission", "", "Final flight", "Chuyến bay cuối", `<div data-passport>${passport()}</div><div data-flybox>${flyBox()}</div>`)}
    </section>`;
  }

  /* ---------- question bank ---------- */
  let bankLesson = "all";
  function renderBank() {
    const list = K.questions({ lesson: bankLesson });
    return `<section data-pea="bank" class="bank"><h2>Information desk${vi("Ngân hàng câu hỏi")}</h2>
      <p class="filter"><label>Gate${vi("Cổng")} <select data-bank>${[["all", "All gates"], ...LESSONS.map((L) => [L.id, `Gate ${L.id}: ${L.title}`])].map(([v, t]) => `<option value="${v}"${v === bankLesson ? " selected" : ""}>${esc(nice(t))}</option>`).join("")}</select></label> <span>${list.length} questions</span></p>
      <div class="qs">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section data-pea="games" class="games"><h2>Play lounge${vi("Trò chơi")}</h2><div id="gamesHost"></div></section>`;

  /* the shared games draw some art of their own (knights, castle, team signs): swap in this unit's pictures */
  const CREST_MARKS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  const swapArt = (host) => {
    host.querySelectorAll("img").forEach((im) => {
      const m = /(knight-player|knight-rival|castle-goal)\.png/.exec(im.getAttribute("src") || "");
      if (m) im.setAttribute("src", `assets/img/${m[1] === "castle-goal" ? "game-castle" : m[1] === "knight-player" ? "game-knight-1" : "game-knight-2"}.webp`);
    });
    host.querySelectorAll(".frg-crest, .frg-lane-flag").forEach((el) => {
      const k = CREST_MARKS.indexOf(el.textContent.trim());
      if (k >= 0) el.innerHTML = `<img src="assets/img/crest-${k + 1}.webp" alt="">`;
    });
    host.querySelectorAll("[data-frg-back], [data-frg-j-back]").forEach((b) => { if (b.innerHTML.includes("←")) b.innerHTML = b.innerHTML.replace("←", ICO("back")); });
    host.querySelectorAll(".frg-trail li:last-child").forEach((li) => { if (li.textContent.trim() === "⚑") li.innerHTML = ICO("trail-flag"); });
    host.querySelectorAll('[aria-label="Matched"]').forEach((el) => { if (el.textContent.trim() === "✓") el.innerHTML = ICO("check"); });
  };
  let watcher = null;
  function mountGames() {
    const host = $("#gamesHost");
    if (!host) return;
    K.games.mount(host, { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, good: "#1f7a4d", bad: C.accent2, cool: C.accent4 },
      covers: { match: `<img src="assets/img/game-match.webp" alt="">`, fill: `<img src="assets/img/game-fill.webp" alt="">`, trail: `<img src="assets/img/game-trail.webp" alt="">`, joust: `<img src="assets/img/game-joust.webp" alt="">` } });
    if (watcher) watcher.disconnect();
    if (window.MutationObserver) { watcher = new MutationObserver(() => swapArt(host)); watcher.observe(host, { childList: true, subtree: true }); swapArt(host); }
  }

  /* ---------- render and show ---------- */
  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(view.replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function paintNav() { $("#nav").innerHTML = renderNav(); }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    paintNav();
    $("#page").innerHTML = render(current);
    if (current === "games") mountGames();
    try { history.replaceState(null, "", `#${current}`); } catch { /* file:// */ }
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" }); $("#page").focus({ preventScroll: true }); }
  }
  /* redraw one block of the current lesson without moving the page */
  function redraw(selector, html) { const el = $(selector); if (el) el.outerHTML = html; }

  /* ---------- grammar slides: a boarding pass, one piece at a time ---------- */
  const line = (src, sl) => `<p class="sl-line">${K.slides.marked(src, sl && sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><div class="sl-head"><span>Gate ${esc(v.lesson)} · Step ${esc(sl.step || 1)}</span><button type="button" class="sl-x" data-deck="close" aria-label="Close">${ICO("close")}</button></div>
      <div class="sl-body">${pics.length ? `<div class="sl-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}<div class="sl-words">
      ${sl.top ? `<p class="sl-top">${esc(nice(sl.top))}</p>` : ""}
      ${sl.pair ? `<p class="sl-pair">${esc(nice(sl.pair[0]))} <span>=</span> ${esc(nice(sl.pair[1]))}</p>` : ""}
      ${sl.bad ? `<p class="sl-bad">${ICO("cross")} <s>${esc(nice(sl.bad))}</s></p>` : ""}
      ${sl.line ? line(sl.line, sl.slot === "line" ? sl : null) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : null) : ""}
      ${sl.hot ? `<p class="sl-piece"><b>${esc(nice(sl.piece))}</b>${vi(sl.means)}</p>` : ""}
      ${sl.ask ? `<p class="sl-turn">Your turn${vi("Đến lượt em")}</p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}<p>${vi(sl.aVi)}</p>` : `<button type="button" class="step-btn" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
      ${!sl.hot && sl.vi ? `<p class="sl-vi" lang="vi">${esc(sl.vi)}</p>` : ""}</div></div>
      <p class="sl-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""} aria-label="Back">${ICO("back")}</button>
        <button type="button" data-deck="say">${ICO("speaker")} Listen${vi("Nghe")}</button><span>${v.at + 1} / ${v.total}</span>
        <button type="button" data-deck="next" aria-label="${v.last ? "Done" : "Next"}">${ICO(v.last ? "check" : "next")}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar slides" });

  /* ---------- events ---------- */
  function saveProgress(q) {
    const L = K.lesson(q.lesson);
    if (!L) return;
    const was = stamped(L);
    store.tick("right", `${L.id}:${q.id}`);
    paintNav();
    if (!was && stamped(L)) { const s = $(`.gate-head .stamp`); if (s) s.classList.add("is-got"); }
  }
  function feedback(box, q, ok) {
    const out = box.querySelector(".feedback");
    if (ok) {
      out.innerHTML = `${ICO("check")} Yes! Well done.${vi("Đúng rồi!")}`;
      box.classList.add("is-right");
      K.say(K.spoken(q) || "Yes!");
      saveProgress(q);
      if (box.closest("[data-fly]")) {
        const item = U.collect.items[flyAt];
        store.tick("stamps", item.word);
        $("[data-passport]").innerHTML = passport();
        out.innerHTML += ` <b>${esc(U.collect.got.replace("{word}", item.word))}</b>`;
        setTimeout(() => { flyAt += 1; const f = $("[data-flybox]"); if (f) f.innerHTML = flyBox(); }, 1400);
      }
    } else {
      const n = (missed.get(q.id) || 0) + 1;
      missed.set(q.id, n);
      out.innerHTML = `${ICO("cross")} ${n < 2 ? `${esc(q.hint || "Try again.")}${vi("Thử lại nhé.")}` : `The answer is <b>${esc(nice(q.answer))}</b>.${vi("Đáp án ở trên.")}`}`;
      if (n >= 2 && box.closest("[data-fly]")) setTimeout(() => { flyAt += 1; const f = $("[data-flybox]"); if (f) f.innerHTML = flyBox(); }, 2200);
    }
  }
  const findQ = (box) => K.questions().find((x) => x.id === box.dataset.q);
  document.addEventListener("click", (e) => {
    const t = (s) => e.target.closest(s);
    let el;
    if ((el = t("[data-slides]"))) { deck.open(el.dataset.slides, { step: el.dataset.step, from: el }); return; }
    if ((el = t("[data-go]"))) { show(el.dataset.go); return; }
    if ((el = t("[data-say-all]"))) { K.say(el.dataset.sayAll.split("|")); return; }
    if ((el = t("[data-heard]"))) {
      const [id] = el.dataset.heard.split(":"), L = K.lesson(id), was = stamped(L);
      store.tick("heard", el.dataset.heard);
      el.parentElement.classList.add("is-heard");
      const c = $(`[data-count="${id}"]`); if (c) c.textContent = heardIn(L);
      paintNav();
      if (!was && stamped(L)) { const s = $(".gate-head .stamp"); if (s) s.classList.add("is-got"); }
      return;
    }
    if ((el = t(".flip"))) { el.setAttribute("aria-pressed", String(el.getAttribute("aria-pressed") !== "true")); return; }
    if ((el = t("[data-pick]"))) {
      const L = K.lesson(el.dataset.lesson);
      picks[L.id][Number(el.dataset.pick)] = Number(el.dataset.opt);
      redraw(`[data-maker="${L.id}"]`, builder(L));
      return;
    }
    if ((el = t("[data-read]"))) {
      const L = LESSONS.find((x) => x.reading), i = Number(el.dataset.read);
      if (i === readAt) { readAt += 1; readMiss = ""; K.say(L.reading.paras[i].order); } else readMiss = String(i);
      redraw("[data-read-board]", readingBlock(L.reading).match(/<div class="order" data-read-board>[\s\S]*<\/div>/)[0]);
      return;
    }
    if (t("[data-read-reset]")) { const L = LESSONS.find((x) => x.reading); readAt = 0; readPool = null; redraw("section.reading", readingBlock(L.reading)); return; }
    if ((el = t("[data-listen]"))) {
      const L = LESSONS.find((x) => x.listening), i = Number(el.dataset.listen);
      listenPick[i] = el.dataset.val;
      K.say(el.dataset.val);
      redraw("[data-listen-board]", listeningBlock(L.listening));
      return;
    }
    if ((el = t("[data-cap]"))) {
      const L = LESSONS.find((x) => x.writing), i = Number(el.dataset.cap), k = Number(el.dataset.at), s = L.writing.capitals[i];
      if (capsNeeded(s).has(k)) { capsDone[i].add(k); redraw("[data-write-board]", writingBlock(L.writing)); }
      else { el.classList.add("is-wrong"); setTimeout(() => el.classList.remove("is-wrong"), 900); }
      return;
    }
    if ((el = t("[data-about-pick]"))) {
      const L = LESSONS.find((x) => x.writing);
      about[el.dataset.aboutPick] = el.dataset.val;
      redraw("[data-write-board]", writingBlock(L.writing));
      return;
    }
    if (t("[data-fly-again]")) { flyAt = 0; flight = null; store.set("stamps", []); $("[data-passport]").innerHTML = passport(); $("[data-flybox]").innerHTML = flyBox(); return; }
    if ((el = t("[data-answer]"))) {
      const box = el.closest("[data-q]"), q = findQ(box), ok = K.judge(q, el.dataset.answer);
      el.classList.add(ok ? "is-right" : "is-wrong");
      feedback(box, q, ok);
      return;
    }
    if ((el = t("[data-tile]"))) {
      const box = el.closest("[data-q]"), out = box.querySelector("[data-built]");
      if (el.disabled) return;
      el.disabled = true;
      out.insertAdjacentHTML("beforeend", `<span class="fchip" data-word="${esc(el.dataset.tile)}">${esc(nice(el.dataset.tile))}</span>`);
      return;
    }
    if ((el = t("[data-reset]"))) {
      const box = el.closest("[data-q]");
      box.querySelector("[data-built]").innerHTML = "";
      box.querySelectorAll("[data-tile]").forEach((b) => { b.disabled = false; });
      return;
    }
    if ((el = t("[data-check]"))) {
      const box = el.closest("[data-q]"), q = findQ(box);
      const input = box.querySelector("[data-type]");
      const given = input ? input.value : [...box.querySelectorAll("[data-word]")].map((s) => s.dataset.word);
      if (input ? !input.value.trim() : !given.length) return;
      feedback(box, q, K.judge(q, given));
    }
  });
  document.addEventListener("input", (e) => {
    if (!e.target.matches("[data-about]")) return;
    about.name = e.target.value;
    const L = LESSONS.find((x) => x.writing), box = $("[data-mytext]"), W = L.writing;
    const value = (k) => about[k] || (k === "name" ? "" : W.choices[k][0]);
    const sent = W.frame.map(([start, key]) => `${start} ${value(key) || "___"}${key === "age" ? " years old" : ""}.`).join(" ");
    box.textContent = nice(sent);
    $("[data-mine]").dataset.say = K.plain(sent.replace(/___/g, "blank"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-type]")) e.target.closest("[data-q]").querySelector("[data-check]").click();
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-bank]")) { bankLesson = e.target.value; $("#page").innerHTML = renderBank(); }
  });

  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const fromHash = (location.hash || "").slice(1);
  show(VIEWS.includes(fromHash) ? fromHash : VIEWS[0], { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
