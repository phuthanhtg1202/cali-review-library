/* The Secret Maya Book: this unit's own screens.
   A folding book: the zigzag strip under the top bar is the menu (one folded page per lesson), every word is a carved
   square stone, grammar is built on the carving bench where the small -ed stone joins a verb or drops off after didn’t,
   and the big review uncovers a twelve-stone secret message, one stone per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use.
   No picture or icon is drawn in code: every one is a file under assets/img/ with its prompt in ART-PROMPTS.md. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => (r.querySelectorAll ? [...r.querySelectorAll(s)] : []);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];
  let bankFilter = "all";

  /* ---------- small pieces ---------- */
  const IMG = "assets/img/";
  const ic = (name, alt = "") => `<img class="ic ic-${name}" src="${IMG}icons/ic-${name}.webp" alt="${esc(alt)}">`;
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const hear = (text, label = "Listen") => `<button type="button" class="hear" data-say="${esc(K.plain(text))}">${ic("listen")}<span>${esc(label)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula in stone blocks: " + " splits blocks, " → " and " ↔ " are icons */
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|↔)\s+/).map((part) => (part === "→" ? ic("arrow", "becomes") : part === "↔" ? ic("swap", "and the opposite")
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join(`<span class="plus" aria-hidden="true">+</span>`))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="leaf ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="leaf-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const note = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");
  const tried = () => store.ticked("done");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-text">
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span>${esc(H.start)} <span lang="vi">Mở sách</span></span>${ic("next")}</button>
      </div>`;
  }

  /* ---------- the folded book (menu) ---------- */
  function renderNav(view) {
    const heard = store.ticked("heard");
    const page = (v, image, num, title, titleVi, extra = "") => `<li><button type="button" class="fold${view === v ? " is-here" : ""}" data-go="${v}"${view === v ? ' aria-current="page"' : ""}>
      <img src="${image}" alt=""><span class="fold-num">${num}</span><span class="fold-name">${esc(nice(title))}${vi(titleVi)}</span>${extra}</button></li>`;
    return `<ol class="folds">${LESSONS.map((L) => {
      const n = L.words.filter((w) => heard.has(`${L.id}:${w.word}`)).length;
      return page(`lesson-${L.id}`, L.stop, L.id, L.title, L.titleVi, `<span class="fold-count">${n} of ${L.words.length} heard</span>`);
    }).join("")}
      ${page("review", `${IMG}icons/ic-review.webp`, "", "Secret message", "Lời nhắn bí mật")}
      ${page("bank", `${IMG}icons/ic-question.webp`, "", "Question stones", "Kho câu hỏi")}
      ${page("games", `${IMG}icons/ic-games.webp`, "", "Games", "Trò chơi")}
    </ol>`;
  }

  /* ---------- words ---------- */
  function wordStone(L, w) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="stone${heard ? " is-heard" : ""}${w.sound ? ` s-${w.sound}` : ""}">
      <button type="button" class="stone-face" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="Hear ${esc(w.word)}">
        <span class="stone-pic"><img src="${esc(w.image)}" alt="${esc(w.word)}"></span>
        <span class="stone-word">${esc(nice(w.word))}</span>${vi(w.vi)}
        ${ic("seal", heard ? "heard" : "")}</button>
      ${w.model ? listen(w.model, w.modelVi, "stone-say") : ""}
    </li>`;
  }
  const words = (L) => panel("vocab", "vocab", "New words", "Từ mới", `<ul class="stones" style="--cols:${L.cols || 4}">${L.words.map((w) => wordStone(L, w)).join("")}</ul>`);

  /* ---------- grammar: the carving bench ---------- */
  const arrows = (rows) => `<div class="struct"><p class="struct-h">General structure ${vi("Cấu trúc chung")}</p><ol>${rows.map(([a, b, why], i) =>
    `<li><span class="s-n">${i + 1}</span><span class="s-from">${esc(nice(a))}</span>${ic("arrow", "becomes")}<span class="s-to">${esc(nice(b))}</span><span class="s-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>`;
  function grammar(L) {
    const g = L.grammar, steps = (g && g.steps) || [];
    if (!steps.length) return "";
    const body = steps.map((s, i) => `<article class="step">
      <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
      ${formula(s.formula)}
      ${arrows(s.arrows || [])}
      <div class="step-body">
        <div class="step-pics">${(s.images || (s.image ? [s.image] : [])).map((src) => `<img src="${src}" alt="">`).join("")}</div>
        <div><p class="step-en">${esc(nice(s.en))}</p><p class="step-vi" lang="vi">${esc(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ul></div>
      </div>
      <button type="button" class="carve" data-deck-open="${L.id}" data-step="${i + 1}">${ic("eye")}<span>Step by step ${vi("Xem từng bước")}</span></button>
    </article>`).join("");
    return panel("grammar", "grammar", g.title || "Grammar", g.titleVi || "Ngữ pháp", `<div class="steps">${body}</div>${L.oops ? oops(L.oops) : ""}`);
  }
  const oops = (o) => `<div class="oops"><p class="oops-wrong">${ic("cross", "wrong")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ic("check", "right")}<b>${esc(nice(o.right))}</b></p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`;

  /* ---------- the bench: verb stone + did / didn’t ---------- */
  const picks = {};
  function bench(L) {
    const B = L.builder;
    if (!B) return "";
    const p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const r = K.row(B, p) || B.rows[0];
    const pickers = B.pickers.map((pk, i) => `<fieldset class="pick"><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) =>
      `<button type="button" data-pick="${L.id}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("");
    const picture = B.pickers[0].options[p[0]].image;
    return panel("bench", "", "The carving bench", "Bàn khắc đá", `<p class="how">${esc(nice(B.how))}${vi(B.howVi)}</p>${pickers}
      <div class="bench-stage">${picture ? `<img src="${picture}" alt="">` : ""}<div><p class="built">${blocks(r.q)}</p><p class="built-vi" lang="vi">${esc(r.qVi)}</p>${hear(K.sentence(r.q))}</div></div>`, ` id="bench-${L.id}"`);
  }

  /* ---------- the book's own parts ---------- */
  function storyPart(L) {
    const S = L.story;
    if (!S) return "";
    return panel("story", "story", S.title, S.titleVi, `${note(S)}<ol class="panels">${S.panels.map((p) => {
      return `<li><img src="${p.image}" alt="${esc(p.alt)}"><ul>${p.lines.map(([who, en, v]) => `<li class="${S.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></li>`;
    }).join("")}</ol>`);
  }
  function songPart(L) {
    const S = L.song;
    if (!S) return "";
    const all = S.lines.map((l) => l[0]);
    return panel("song", "", S.title, S.titleVi, `${note(S)}<p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(all.map(K.plain)))}">${ic("listen")}<span>Hear it all</span></button>
      <ol class="verse">${S.lines.map(([en, v]) => `<li>${listen(en, v, "line")}</li>`).join("")}</ol>
      <h4>Which word is it? ${vi("Từ còn thiếu là gì?")}</h4>
      <ol class="gaps">${S.gaps.map((g, i) => {
        const two = i % 2 ? [g.other, g.answer] : [g.answer, g.other];
        return `<li><p>${esc(nice(g.line))}</p><div class="two">${two.map((t) => `<button type="button" class="chip" data-try="${t === g.answer ? 1 : 0}">${esc(nice(t))}</button>`).join("")}</div></li>`;
      }).join("")}</ol>`);
  }
  const SOUNDS = ["ow", "oa", "o_e"];
  function chantPart(L) {
    const S = L.chant;
    if (!S) return "";
    return panel("chant", "", S.title, S.titleVi, `${note(S)}
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(S.lines.map((l) => K.plain(l[0]))))}">${ic("listen")}<span>Hear the chant</span></button>
      <ol class="verse">${S.lines.map(([en, v]) => `<li>${listen(en, v, "line")}</li>`).join("")}</ol>
      <h4>Which spelling? ${vi("Từ này viết bằng vần nào?")}</h4>
      <ul class="sort">${L.words.map((w) => `<li><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><div class="two">${SOUNDS.map((s) =>
        `<button type="button" class="chip" data-try="${s === w.sound ? 1 : 0}" data-say="${s === w.sound ? esc(w.word) : ""}" aria-label="${esc(w.vi)}: ${s}">${s}</button>`).join("")}</div></li>`).join("")}</ul>`);
  }
  function readingPart(L) {
    const R = L.reading;
    if (!R) return "";
    return panel("reading", "", R.title, R.titleVi, `${note(R)}
      <h4>Before you read: true or false? ${vi("Đoán trước khi đọc: đúng hay sai?")}</h4>
      <ul class="guesses">${R.ideas.map((d) => `<li><p>${esc(d.line)}${vi(d.vi)}</p><div class="two">${[true, false].map((v) =>
        `<button type="button" class="chip" data-try="${v === d.yes ? 1 : 0}">${v ? "True" : "False"}</button>`).join("")}</div></li>`).join("")}</ul>
      <div class="paras">${R.parts.map((p) => `<article><img src="${p.image}" alt=""><h4>${esc(p.heading)}${vi(p.headingVi)}</h4><p class="para">${esc(p.en)}</p><p class="para-vi" lang="vi">${esc(p.vi)}</p>${hear(p.en)}</article>`).join("")}</div>`);
  }
  function listeningPart(L) {
    const S = L.listening;
    if (!S) return "";
    return `${panel("listening", "", S.title, S.titleVi, `${note(S)}
      <button type="button" class="hear big" data-say-all="${esc(JSON.stringify(S.script.map(K.plain)))}">${ic("listen")}<span>Play the story</span></button>
      <p class="how">Tap the pictures in the order you hear them. ${vi("Chạm vào tranh theo đúng thứ tự em nghe.")}</p>
      <ul class="order" data-order>${S.pictures.map((p) => `<li><button type="button" data-ordinal="${p.order}" data-say="${esc(p.en)}"><img src="${p.image}" alt="${esc(p.alt)}"><b class="order-letter">${p.id}</b><span class="order-num"></span></button></li>`).join("")}</ul>
      <p class="feedback" aria-live="polite"></p>`)}
      ${panel("speaking", "", "Tom’s day", "Một ngày của Tom", `<p class="how">Say what Tom did. Your friend points to the picture. Tap a picture to check. ${vi("Nói việc Tom đã làm, bạn chỉ vào tranh. Chạm tranh để kiểm tra.")}</p>
      <ul class="daypics">${S.speaking.map((p) => `<li><button type="button" data-say="${esc(p.en)}" data-show><img src="${p.image}" alt="${esc(p.alt)}"><span class="hid">${esc(p.en)}${vi(p.vi)}</span></button></li>`).join("")}</ul>`)}`;
  }
  function writingPart(L) {
    const W = L.writing;
    if (!W) return "";
    const R = LESSONS.find((x) => x.reading), parts = R ? R.reading.parts : [];
    const heads = parts.map((p) => p.heading);
    const rotate = (i) => heads.slice(i).concat(heads.slice(0, i));
    return `${panel("headings", "", "Match the headings", "Nối tiêu đề với đoạn văn", `<p class="how">What is each paragraph about? ${vi("Mỗi đoạn nói về điều gì?")}</p>
      <ol class="match-heads">${[2, 0, 3, 1].filter((k) => parts[k]).map((k) => `<li><p>${esc(parts[k].en)}</p><div class="two">${rotate((k + 1) % heads.length).map((h) =>
        `<button type="button" class="chip" data-try="${h === parts[k].heading ? 1 : 0}">${esc(h)}</button>`).join("")}</div></li>`).join("")}</ol>`)}
      ${panel("writing", "", W.title, W.titleVi, `<p class="how">${esc(W.note)}${vi(W.noteVi)}</p>
      <div class="frames">${W.frames.map((f, i) => `<fieldset class="pick"><legend>${esc(f.before)} … </legend>${f.options.map((o) =>
        `<button type="button" data-frame="${i}" data-value="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}</fieldset>`).join("")}</div>
      <p class="notebook" id="notebook" data-frames="${W.frames.length}">${W.frames.map((f, i) => `<span data-slot="${i}">${esc(f.before)} <b>______</b>${esc(f.after)}</span>`).join(" ")}</p>
      <button type="button" class="hear" data-say-notebook>${ic("listen")}<span>Read my paragraph</span></button>`)}`;
  }

  /* ---------- questions ---------- */
  const qState = {};
  function question(q) {
    const p = q.tiles || q.choices ? q : K.prepare(q);
    qState[p.id] = { q: p, tries: 0, built: [] };
    const picture = p.image ? `<img class="q-pic" src="${p.image}" alt="">` : "";
    const passage = p.passage ? `<blockquote>${esc(nice(p.passage))}</blockquote>` : "";
    let body = "";
    if (p.mode === "mc" || p.mode === "tf") body = `<div class="opts">${p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.mode === "blank") body = `<div class="blank"><input type="text" autocomplete="off" autocapitalize="off" aria-label="Your answer"><button type="button" class="chip" data-check>${ic("check")}<span>Check</span></button></div>`;
    else body = `<p class="built-line" aria-live="polite"></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="chip" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <button type="button" class="chip undo" data-undo>${ic("back")}<span>Undo</span></button>`;
    return `<div class="q" data-q="${esc(p.id)}">${passage}${picture}<p class="q-prompt">${esc(nice(p.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div>`;
  }
  function practice(L) {
    const list = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 6 }).map(K.prepare);
    return panel("practice", "practice", "Try it", "Luyện tập", `<div class="qlist">${list.map(question).join("")}</div>`);
  }

  /* ---------- lessons ---------- */
  function renderLesson(L) {
    const n = LESSONS.indexOf(L);
    const next = LESSONS[n + 1] ? [`lesson-${LESSONS[n + 1].id}`, `Next: ${LESSONS[n + 1].title}`, "Trang tiếp theo"] : ["review", "Open the secret message", "Mở lời nhắn bí mật"];
    return `<div class="spread" data-pea="lesson">
      <header class="spread-head"><img src="${L.stop}" alt=""><div><h2>${esc(nice(L.title))}${vi(L.titleVi)}</h2>
        <p>${esc(nice(L.sub))}${vi(L.subVi)}</p><p class="page-ref">Lesson ${L.id}, Student Book page ${L.page}</p></div></header>
      ${words(L)}${storyPart(L)}${grammar(L)}${bench(L)}${songPart(L)}${chantPart(L)}${readingPart(L)}${listeningPart(L)}${writingPart(L)}${practice(L)}
      <button type="button" class="turn" data-go="${next[0]}"><span>${esc(nice(next[1]))} ${vi(next[2])}</span>${ic("next")}</button>
    </div>`;
  }

  /* ---------- the secret message ---------- */
  const items = U.collect.items;
  const opened = () => Math.min(store.get("stones", 0), items.length);
  let pool = null;
  function nextQuestion() {
    if (!pool || !pool.length) pool = K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => !(U.final.skip || []).includes(q.id))));
    return K.prepare(pool.shift());
  }
  function messageBoard(n) {
    return `<ol class="message" aria-label="The secret message">${items.map((it, i) => `<li class="${i < n ? "is-open" : ""}">${i < n
      ? `<button type="button" data-say="${esc(it.word)}"><img src="${it.image}" alt=""><span>${esc(it.word)}</span></button>`
      : `<span class="closed">${ic("lock", "closed stone")}<span>${i + 1}</span></span>`}</li>`).join("")}</ol>`;
  }
  function quest() {
    const n = opened(), T = U.collect, done = n >= items.length;
    return `${messageBoard(n)}
      <p class="board-count">${esc(K.fill(T.board, { n, total: items.length }))}${vi(K.fill(T.boardVi, { n, total: items.length }))}</p>
      ${done ? `<div class="solved"><p class="solved-line">${esc(T.cheerAll)}</p><p>${esc(T.all)}${vi(T.allVi)}</p>${hear(T.cheerAll, "Read the message")}
        <button type="button" class="chip" data-reset>${ic("reset")}<span>${esc(T.again)}</span></button></div>`
      : `<p class="how">${esc(T.how)}${vi("Mỗi câu trả lời đúng mở một viên đá.")}</p><div class="quest-q" data-quest>${question(nextQuestion())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    const deck = K.words().filter((w, i, all) => all.findIndex((x) => x.word === w.word) === i);
    return `<div class="spread" data-pea="review">
      <header class="spread-head"><img src="${F.stop}" alt=""><div><h2>The secret message ${vi("Lời nhắn bí mật")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("quest", "", "Open the stones", "Mở các viên đá", `<div id="quest">${quest()}</div>`)}
      ${panel("recap", "", "What we can say", "Mẫu câu cả bài", `<ul class="recap">${F.summary.map((s) => `<li><h4>${esc(s.lesson)}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}</li>`).join("")}</ul>`)}
      ${panel("cards", "", "Say the word", "Nói từ tiếng Anh", `<p class="how">Say it in English, then tap to check. ${vi("Nói bằng tiếng Anh rồi chạm để kiểm tra.")}</p>
        <ul class="flips">${deck.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}" data-show><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><span class="hid">${esc(nice(w.word))}</span></button></li>`).join("")}</ul>`)}
      ${panel("retell", "", "Tell the story again", "Kể lại truyện", F.stories.map((s) => `<h4>${esc(s.title)}${vi(s.titleVi)}</h4><ul class="retold">${s.lines.map(([who, en, v]) =>
        `<li class="${s.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul>`).join(""))}
    </div>`;
  }

  /* ---------- question stones and games ---------- */
  function renderBank() {
    const tabs = [["all", "All", "Tất cả"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}`, `Bài ${L.id}`]), ["mix", "Mixed", "Trộn"]];
    const list = K.questions({ lesson: bankFilter, shuffle: false }).map(K.prepare);
    return `<div class="spread" data-pea="bank">
      <details class="filter"><summary>${ic("fold")}<span>Choose a lesson ${vi("Chọn bài")}</span></summary>
        <div class="filter-row">${tabs.map(([k, en, v]) => `<button type="button" class="chip" data-bank="${k}" aria-pressed="${bankFilter === k}">${en}${vi(v)}</button>`).join("")}</div></details>
      <p class="bank-count">${list.length} questions ${vi(`${list.length} câu hỏi`)}</p>
      <div class="qlist bank">${list.map(question).join("")}</div></div>`;
  }
  const renderGames = () => `<div class="spread" data-pea="games"><header class="spread-head"><img src="${IMG}icons/ic-games.webp" alt=""><div><h2>Games ${vi("Trò chơi")}</h2></div></header><div id="gamehost"></div></div>`;

  function render(view) {
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = LESSONS.find((x) => `lesson-${x.id}` === view) || LESSONS[0];
    return renderLesson(L);
  }

  /* ---------- the shared games draw some icons themselves: swap them for this unit's pictures ---------- */
  const GLYPHS = { "✓": "check", "✔": "check", "✕": "cross", "⚑": "goal", "★": "star" };
  const CRESTS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  const SWAP = { "knight-player": "game-runner-1", "knight-rival": "game-runner-2", "castle-goal": "game-goal" };
  function reskin(host) {
    $$(".frg-crest, .frg-lane-flag", host).forEach((el) => {
      const i = CRESTS.indexOf((el.textContent || "").trim());
      if (i >= 0) el.innerHTML = `<img class="ic" src="${IMG}icons/crest-${i + 1}.webp" alt="">`;
    });
    $$("img", host).forEach((el) => {
      const src = el.getAttribute("src") || "";
      for (const [from, to] of Object.entries(SWAP)) if (src.includes(from)) el.setAttribute("src", `${IMG}${to}.webp`);
    });
    if (typeof document.createTreeWalker !== "function") return;
    const walker = document.createTreeWalker(host, 4), found = [];
    while (walker.nextNode()) if (/[✓✔✕⚑★]/.test(walker.currentNode.nodeValue)) found.push(walker.currentNode);
    found.forEach((node) => {
      const span = document.createElement("span");
      span.innerHTML = esc(node.nodeValue).replace(/[✓✔✕⚑★]/g, (g) => ic(GLYPHS[g], GLYPHS[g]));
      node.parentNode.replaceChild(span, node);
    });
  }
  let gameWatch = null;
  function mountGames() {
    const host = $("#gamehost");
    if (!host) return;
    const cover = (name) => `<img class="game-cover" src="${IMG}${name}.webp" alt="">`;
    K.games.mount(host, {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fbfcf8", accent: C.accent1, accentEdge: "#b9860e", good: C.accent2, bad: "#b3361f", cool: C.accent4, line: "#c3cabb", wood: "#8a5a3b", sky: "#cfe6e3", display: "Bricolage Grotesque", read: "Andika" },
      covers: { match: cover("game-match"), fill: cover("game-fill"), trail: cover("game-trail"), joust: cover("game-race") },
    });
    reskin(host);
    if (window.MutationObserver) {
      if (gameWatch) gameWatch.disconnect();
      gameWatch = new MutationObserver(() => { gameWatch.disconnect(); reskin(host); gameWatch.observe(host, { childList: true, subtree: true }); });
      gameWatch.observe(host, { childList: true, subtree: true });
    }
  }

  /* ---------- grammar slides: a stone tablet turned one face at a time ---------- */
  const deck = K.slides.deck({
    el: $("#slides"),
    draw: (v) => {
      const s = v.slide;
      const art = s.images ? `<div class="sl-pics">${s.images.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : s.image ? `<div class="sl-pics"><img src="${s.image}" alt=""></div>` : "";
      const line = (key) => (s[key] ? `<p class="sl-line">${s.hot && s.slot === key
        ? `<span class="blocks">${K.slides.marked(s[key], { from: s.from, hot: true }).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
          : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</span>`
        : blocks(s[key])}</p>` : "");
      const mark = s.mark === "→" ? ic("arrow", "becomes") : s.mark === "↔" ? ic("swap", "opposite of") : `<span class="mk">=</span>`;
      return `<div class="tablet">
        <header><ol class="sl-dots">${v.list.map((_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""}></button></li>`).join("")}</ol>
          <button type="button" class="sl-close" data-deck="close" aria-label="Close">${ic("close")}</button></header>
        <div class="sl-body">${art}<div class="sl-text">
          ${s.top ? `<p class="sl-top">${esc(nice(s.top))}</p>` : ""}
          ${s.bad ? `<p class="sl-bad">${ic("cross", "wrong")}<s>${esc(nice(s.bad))}</s></p>` : ""}
          ${s.pair ? `<p class="sl-pair"><b>${esc(nice(s.pair[0]))}</b>${mark}<b>${esc(nice(s.pair[1]))}</b></p>` : ""}
          ${line("line")}${line("line2")}
          ${s.piece ? `<p class="sl-piece">${esc(nice(s.piece))} <span lang="vi">${esc(s.means)}</span></p>` : ""}
          ${s.ask ? `<p class="sl-line">${blocks(s.ask.q)}</p>${v.shown ? `<p class="sl-line sl-answer">${blocks(s.ask.a)}</p><p class="sl-vi" lang="vi">${esc(s.aVi || "")}</p>` : `<button type="button" class="chip" data-deck="reveal">${ic("eye")}<span>Show the answer</span></button>`}` : ""}
          ${s.vi ? `<p class="sl-vi" lang="vi">${esc(s.vi)}</p>` : ""}
        </div></div>
        <footer><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}<span>Back</span></button>
          <button type="button" class="sl-say" data-deck="say">${ic("listen")}<span>Listen</span></button>
          <button type="button" data-deck="next"><span>${v.last ? "Done" : "Next"}</span>${ic("next")}</button></footer></div>`;
    },
  });

  /* ---------- show a view ---------- */
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    const main = $("#page");
    main.innerHTML = render(current);
    $("#nav").innerHTML = renderNav(current);
    if (current === "games") mountGames();
    if (window.history && history.replaceState && scroll) history.replaceState(null, "", `#${current}`);
    if (scroll && $("#nav").scrollIntoView) $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" });
  }

  /* ---------- answering ---------- */
  function mark(box, right, st) {
    const fb = $(".feedback", box);
    st.tries++;
    if (right) {
      box.classList.add("is-done");
      store.tick("done", st.q.id);
      fb.innerHTML = `${ic("check")}<span>Yes! ${vi("Đúng rồi!")}</span>`;
    } else {
      const give = st.tries >= 2;
      fb.innerHTML = `${ic("cross")}<span>${give ? `The answer is <b>${esc(nice(st.q.answer))}</b>. ${vi("Đây là đáp án.")}` : `${st.q.hint ? esc(nice(st.q.hint)) : "Try again."} ${vi("Thử lại nhé.")}`}</span>`;
      if (give) box.classList.add("is-shown");
    }
    if (right && store.get("auto", false) && K.spoken(st.q)) K.say(K.spoken(st.q));
    if (right && box.closest && box.closest("[data-quest]")) {
      const n = opened();
      store.set("stones", n + 1);
      K.say(items[n].word);
      setTimeout(() => { const q = $("#quest"); if (q) q.innerHTML = quest(); }, 900);
    } else if (st.tries >= 2 && !right && box.closest && box.closest("[data-quest]")) {
      setTimeout(() => { const q = $("#quest"); if (q) q.innerHTML = quest(); }, 2400);
    }
  }

  function onClick(e) {
    const t = e.target.closest && e.target.closest("button, summary");
    if (!t) return;
    const d = t.dataset;
    if (d.go) { show(d.go); return; }
    if (d.deckOpen) { deck.open(d.deckOpen, { step: Number(d.step), from: t }); return; }
    if (d.sayAll) { K.say(JSON.parse(d.sayAll)); return; }
    if ("sayNotebook" in d) { K.say($("#notebook").textContent.replace(/_+/g, "")); return; }
    if (d.word) {
      store.tick("heard", d.word);
      const li = t.closest(".stone"); if (li) li.classList.add("is-heard");
      $("#nav").innerHTML = renderNav(current);
    }
    if ("show" in d) t.classList.add("is-open");
    if (d.pick) {
      const L = K.lesson(d.pick);
      picks[L.id][Number(d.i)] = Number(d.j);
      $(`#bench-${L.id}`).outerHTML = bench(L);
      const r = K.row(L.builder, picks[L.id]); if (r) K.say(K.sentence(r.q));
      return;
    }
    if (d.try !== undefined) {
      const ok = d.try === "1";
      t.classList.add(ok ? "is-right" : "is-wrong");
      t.setAttribute("aria-label", `${t.textContent}: ${ok ? "right" : "try again"}`);
      return;
    }
    if (d.ordinal) {
      const list = t.closest("[data-order]"), fb = list.parentNode.querySelector(".feedback");
      const done = $$("button.is-right", list).length;
      if (Number(d.ordinal) === done + 1) {
        t.classList.remove("is-wrong"); t.classList.add("is-right"); $(".order-num", t).textContent = String(done + 1);
        fb.innerHTML = done + 1 === $$("button", list).length ? `${ic("check")}<span>All in order! ${vi("Đúng hết thứ tự rồi!")}</span>` : "";
      } else if (!t.classList.contains("is-right")) {
        fb.innerHTML = `${ic("cross")}<span>Listen again. What comes next? ${vi("Nghe lại nhé. Việc gì tiếp theo?")}</span>`;
      }
      return;
    }
    if (d.frame !== undefined) {
      const book = $("#notebook"), slot = $(`[data-slot="${d.frame}"] b`, book);
      $$("button", t.parentNode).forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      if (slot) slot.textContent = d.value;
      return;
    }
    if (d.bank) { bankFilter = d.bank; show("bank", { scroll: false }); return; }
    if ("reset" in d) { store.set("stones", 0); pool = null; $("#quest").innerHTML = quest(); return; }

    const box = t.closest(".q");
    if (!box) return;
    const st = qState[box.dataset.q];
    if (!st || box.classList.contains("is-done") || box.classList.contains("is-shown")) return;
    if (d.answer !== undefined) {
      const right = K.judge(st.q, d.answer);
      t.classList.add(right ? "is-right" : "is-wrong");
      mark(box, right, st);
    } else if ("check" in d) {
      const v = $("input", box).value;
      if (v.trim()) mark(box, K.judge(st.q, v), st);
    } else if (d.tile !== undefined) {
      st.built.push(Number(d.tile)); t.disabled = true;
      $(".built-line", box).textContent = st.built.map((i) => st.q.tiles[i]).join(" ");
      if (st.built.length === st.q.tiles.length) {
        const right = K.judge(st.q, st.built.map((i) => st.q.tiles[i]));
        mark(box, right, st);
        if (!right && !box.classList.contains("is-shown")) { st.built = []; $$("[data-tile]", box).forEach((b) => { b.disabled = false; }); $(".built-line", box).textContent = ""; }
      }
    } else if ("undo" in d && st.built.length) {
      const i = st.built.pop();
      const b = $(`[data-tile="${i}"]`, box); if (b) b.disabled = false;
      $(".built-line", box).textContent = st.built.map((k) => st.q.tiles[k]).join(" ");
    }
  }

  window.PeaPage = { views: () => ["landing", ...VIEWS], render: (view) => (view === "landing" ? renderLanding() : render(view)), question, show, deck };

  /* arrows typed in the content (grammar slides, questions) show as this unit's icon pictures */
  const ARROWS = { "←": ["back", "back"], "→": ["arrow", "becomes"], "↔": ["swap", "and the opposite"], "↓": ["down", "then"] };
  function swapArrows() {
    if (typeof document.createTreeWalker !== "function" || !document.body) return;
    const walker = document.createTreeWalker(document.body, 4), found = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (/[←→↔↓]/.test(node.nodeValue) && !/^(SCRIPT|STYLE|OPTION|TITLE)$/.test(node.parentNode.nodeName)) found.push(node);
    }
    found.forEach((node) => {
      const span = document.createElement("span");
      span.innerHTML = esc(node.nodeValue).replace(/[←→↔↓]/g, (g) => ic(...ARROWS[g]));
      node.parentNode.replaceChild(span, node);
    });
  }
  if (window.MutationObserver && document.body) {
    const watched = { childList: true, subtree: true, characterData: true };
    const arrowWatch = new MutationObserver(() => { arrowWatch.disconnect(); swapArrows(); arrowWatch.observe(document.body, watched); });
    swapArrows();
    arrowWatch.observe(document.body, watched);
  }

  /* ---------- start ---------- */
  $("#landing").innerHTML = renderLanding();
  const main = $("#page");
  const hash = (location.hash || "").slice(1);
  show(VIEWS.includes(hash) ? hash : "lesson-1", { scroll: false });
  K.wireSpeech(document);
  [$("#landing"), $("#nav"), main].forEach((el) => el && el.addEventListener && el.addEventListener("click", onClick));
  if (main && main.addEventListener) main.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT") { const b = e.target.parentNode.querySelector("[data-check]"); if (b) b.click(); }
  });
  const toggle = (id, key, start, apply) => {
    const b = $(id);
    if (!b) return;
    const set = (on) => { b.setAttribute("aria-pressed", String(on)); store.set(key, on); apply(on); };
    set(store.get(key, start));
    if (b.addEventListener) b.addEventListener("click", () => set(!store.get(key, start)));
  };
  toggle("#viToggle", "vi", true, (on) => document.body.classList.toggle("no-vi", !on));
  toggle("#autoToggle", "auto", false, () => {});
  if (window.addEventListener) window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== current) show(h); });
})();
