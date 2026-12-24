/* Zoo Watch: this unit's own design.
   A keeper's watch round: a painted timetable is the menu, every picture sits in a window, wooden shutters hide what the
   child has to guess, and the big review opens a wall of twelve windows. Every picture and icon is a file in assets/img/
   (see ART-PROMPTS.md): the page draws none of its own.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TINTS = ["leaf", "lagoon", "coral", "banana", "leaf", "lagoon"];
  const tint = (i) => TINTS[i % TINTS.length];
  const TIMES = ["8:00", "9:00", "10:00", "11:00", "1:00", "2:00"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const ui = (n) => `assets/img/ui/${n}.webp`;
  const ico = (n, cls = "") => `<img class="ico${cls ? ` ${cls}` : ""}" src="${ui(n)}" alt="">`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? `<img class="ico then" src="${ui("arrow")}" alt="then">`
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus">+</span>'))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const shutters = () => `<span class="shut" aria-hidden="true"><img class="shut-l" src="assets/img/shutter-left.webp" alt=""><img class="shut-r" src="assets/img/shutter-right.webp" alt=""></span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="btn btn-banana landing-go" type="button" data-go="lesson-1">${ico("window-open")}<span>${esc(H.start)} <span lang="vi">Bắt đầu</span></span></button>
      </div>`;
  }

  /* ---------- the keeper's timetable ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const items = LESSONS.map((L, i) => {
      const n = heardIn(L), on = current === `lesson-${L.id}`;
      return `<li><button type="button" class="slot t-${tint(i)}${n >= L.words.length ? " is-full" : ""}" data-go="lesson-${L.id}"${on ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words watched">
        <span class="slot-time">${TIMES[i]}</span><span class="slot-name">${esc(nice(L.title))}</span><span class="slot-n">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Open all windows", "Ôn tập cả bài"], ["bank", "Question basket", "Giỏ câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="slot is-plain" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="slot-name">${t}</span><span class="slot-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<p class="nav-h">Keeper’s round <span lang="vi">Lịch quan sát</span></p><ol class="round">${items}${extra}</ol>`;
  }

  /* ---------- word windows ---------- */
  const hidden = new Set(); /* lessons in hide-and-guess mode */
  function wordWindow(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), hide = hidden.has(L.id);
    return `<li class="win${heard ? " is-heard" : ""}${hide ? " is-shut" : ""}">
      <button type="button" class="win-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${hide ? "Open this window and hear the word" : `${esc(nice(w.word))}: tap to hear it`}">
        <span class="win-pic"><img src="${w.image}" alt="" loading="lazy">${shutters()}</span>
        <span class="win-word">${esc(nice(w.word))}</span><span class="win-vi" lang="vi">${esc(w.vi)}</span>
        ${ico("check", "win-seen")}
      </button>
      ${w.model ? `<button type="button" class="win-line" data-say="${esc(K.plain(w.model))}">${ico("listen")}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const hide = hidden.has(L.id);
    return panel("vocab", "vocab", "Words in the windows", "Từ vựng trong ô cửa",
      `<p class="how">Tap a window to hear the word.${vi("Chạm vào ô cửa để nghe từ.")}</p>
       <div class="vocab-bar"><p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} watched <span lang="vi">ô đã xem</span></p>
         <button type="button" class="btn btn-plain" data-hide="${esc(L.id)}" aria-pressed="${hide}">${ico(hide ? "window-open" : "window-shut")}<span>${hide ? "Open all shutters" : "Hide and guess"} <span lang="vi">${hide ? "Mở hết cửa" : "Đóng cửa và đoán"}</span></span></button></div>
       <ul class="wins" style="--cols:${L.cols || 3}">${L.words.map((w) => wordWindow(w, L)).join("")}</ul>`, ` data-vocab="${esc(L.id)}"`);
  }

  /* ---------- grammar: general structure, arrows, examples ---------- */
  function grammar(L) {
    const G = L.grammar;
    return panel("grammar", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="steps">${G.steps.map((s, i) => `<li class="step">
          <div class="step-body"><h4><span class="step-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <div class="struct"><p class="struct-h">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
              <ol class="arrows">${(s.arrows || []).map(([a, b, why]) => `<li><span class="from">${esc(nice(a))}</span><img class="ico" src="${ui("arrow")}" alt="becomes"><span class="to">${esc(nice(b))}</span><span class="why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol></div>
            <p class="step-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="step-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn btn-deep" data-slides="${esc(L.id)}" data-step="${i + 1}">${ico("next")}<span>Watch it step by step <span lang="vi">Xem từng bước</span></span></button></div>
          <div class="step-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the sentence window (builder) ---------- */
  const picks = {}, opened = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0], open = !!opened[L.id];
    return panel("maker", "", "Guess behind the shutters", "Đoán sau cánh cửa",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${esc(nice(o.label))}</button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out">
         <div class="maker-win${open ? "" : " is-shut"}"><img src="${r.image}" alt="${open ? esc(`the ${B.pickers[0].options[p[0]].label}`) : "closed shutters"}">${shutters()}</div>
         <div class="maker-lines"><button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(r.q)))}">${ico("listen")}${blocks(r.q)}${vi(r.qVi)}</button>
           ${open ? `<button type="button" class="maker-line is-answer" data-say="${esc(K.plain(K.sentence(r.a)))}">${ico("listen")}${blocks(r.a)}${vi(r.aVi)}</button>`
             : `<button type="button" class="btn btn-banana" data-open="${esc(L.id)}">${ico("window-open")}<span>Open the shutters <span lang="vi">Mở cửa xem</span></span></button>`}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the book's parts ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption><span class="num">${i + 1}</span>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">${esc(st.source || "")}${vi(st.sourceVi)}</p>`);
  }
  function reading(R) {
    const done = store.get("who", {});
    return panel("reading", "", R.title, R.titleVi,
      `<p class="topic">${esc(R.topic)}${vi(R.topicVi)}</p>
       <p class="how">Read one part at a time. Tap a sentence to hear it.${vi("Đọc từng đoạn. Chạm vào câu để nghe.")}</p>
       <ol class="read-row">${R.paras.map((p, i) => `<li><img src="${p.image}" alt="" loading="lazy"><span class="num">${i + 1}</span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>
       <h4 class="sub-h">Who says it?${vi("Ai nói câu này?")}</h4>
       <ol class="who-list">${R.who.map((w, i) => `<li class="who${done[i] ? " is-done" : ""}" data-who="${i}"><p class="who-line">“${esc(nice(w.line))}”${vi(w.vi)}</p>
         <div class="who-opts">${["the lion", "the mouse"].map((n) => `<button type="button" data-who-pick="${n}"${done[i] ? " disabled" : ""}${done[i] && n === w.answer ? ' data-state="right"' : ""}>${n}</button>`).join("")}</div>
         ${done[i] ? `<p class="proof">${ico("check")}<span>Part ${w.part}: ${esc(nice(w.proof))}</span></p>` : ""}</li>`).join("")}</ol>`, ' data-reading');
  }
  function song(S) {
    const bank = S.lines.map((l) => l.answer), done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const others = bank.filter((b) => b !== l.answer), opts = [others[i % 3], others[(i + 1) % 3]];
         opts.splice(i % 3, 0, l.answer);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}${vi(l.vi)}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`, ' data-song-board');
  }
  function chant(T) {
    return panel("chant", "", T.title, T.titleVi,
      `<p class="how">Say it with a clap on every or and aw.${vi("Đọc và vỗ tay ở mỗi âm or, aw.")}</p>
       <button type="button" class="btn btn-banana" data-say="${esc(K.plain(T.lines.map((l) => l[0]).join(" ")))}">${ico("listen")}<span>Hear the whole chant <span lang="vi">Nghe cả bài</span></span></button>
       <ol class="chant-lines">${T.lines.map(([en, v]) => `<li>${listen(en, v, "say say-para")}</li>`).join("")}</ol><p class="source">${esc(T.source)}${vi(T.sourceVi)}</p>`);
  }
  const sorted = new Set();
  function sounds(L) {
    const list = [0, 3, 1, 4, 2, 5].map((i) => L.words[i]);
    return panel("sounds", "", "Sort the sounds", "Xếp theo âm",
      `<p class="how">Which letters does the word have? Tap or, or aw.${vi("Từ này có chữ nào? Chạm or hoặc aw.")}</p>
       <ul class="sort">${list.map((w) => {
         const key = L.sounds.find((s) => s.words.includes(w.word)).key, ok = sorted.has(w.word);
         return `<li class="sort-item${ok ? " is-done" : ""}" data-sound="${esc(w.word)}" data-key="${key}"><img src="${w.image}" alt="">
           <p>${ok ? esc(w.word).replace(key, `<mark>${key}</mark>`) : esc(w.word).replace(key, "__")}<span lang="vi">${esc(w.vi)}</span></p>
           <div>${L.sounds.map((s) => `<button type="button" data-sort="${s.key}"${ok ? " disabled" : ""}${ok && s.key === key ? ' data-state="right"' : ""}>${s.key}</button>`).join("")}</div></li>`;
       }).join("")}</ul>`, ' data-sounds');
  }
  let frameAt = 0, frameDone = false;
  function listening(N) {
    const at = frameAt % N.frames.length, f = N.frames[at];
    return panel("listening", "", N.title, N.titleVi,
      `<p class="how">${esc(N.note)}${vi(N.noteVi)}</p>
       <button type="button" class="btn btn-banana" data-say="${esc(K.plain(f.en))}">${ico("listen")}<span>Listen to clue ${at + 1} <span lang="vi">Nghe câu ${at + 1}</span></span></button>
       <ul class="frames">${N.frames.map((x, i) => `<li><button type="button" class="frame" data-frame="${i}"${frameDone && i === at ? ' data-state="right"' : ""}${frameDone ? " disabled" : ""} aria-label="Picture ${i + 1}"><img src="${x.image}" alt="" loading="lazy"><span class="num">${i + 1}</span></button></li>`).join("")}</ul>
       <div class="frame-after" aria-live="polite">${frameDone ? `<p class="proof">${ico("check")}<span>${esc(nice(f.en))}${vi(f.vi)}</span></p><button type="button" class="btn btn-deep" data-frame-next>${ico("next")}<span>Next clue <span lang="vi">Câu tiếp</span></span></button>` : ""}</div>
       <p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`, ' data-listening');
  }
  const card = [];
  function writing(Wr) {
    const lines = Wr.slots.map((s, i) => (card[i] ? s.frame.replace("___", card[i]) : s.frame));
    return panel("writing", "", Wr.title, Wr.titleVi,
      `<p class="how">${esc(Wr.note)}${vi(Wr.noteVi)}</p>
       <div class="write"><img src="${Wr.image}" alt="" loading="lazy"><div>
         ${Wr.slots.map((s, i) => `<div class="pick-row" role="group" aria-label="${esc(s.frame)}"><p class="pick-label">${esc(s.frame)}${vi(s.vi)}</p><div class="pick-opts">${s.choices.map((c) => `<button type="button" class="pick" data-card="${i}" data-value="${esc(c)}" aria-pressed="${card[i] === c}">${esc(c)}</button>`).join("")}</div></div>`).join("")}
         <div class="fact"><p class="fact-h">My animal card <span lang="vi">Thẻ của em</span></p>${lines.map((l) => `<p>${esc(nice(l))}</p>`).join("")}
           ${card.filter(Boolean).length === Wr.slots.length ? `<button type="button" class="say" data-say="${esc(K.plain(lines.join(" ")))}">${ico("listen")}<span>Read my card <span lang="vi">Đọc thẻ</span></span></button>` : ""}</div></div></div>`, ' data-writing');
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const check = `<button type="button" class="btn btn-deep" data-check>${ico("check")}<span>Check <span lang="vi">Kiểm tra</span></span></button>`;
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div>${check}`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer">${check}</div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Watcher’s check", "Câu hỏi nhanh",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    if (!o.wrong) return panel("oops", "", "Remember", "Ghi nhớ",
      `<div class="oops-card">${o.image ? `<img src="${o.image}" alt="" loading="lazy">` : ""}<div>${listen(o.right, o.rightVi || "", "say say-para")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div></div>`);
    return panel("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><div><p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ico("check")}${listen(o.right, o.rightVi || "")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson t-${tint(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><img src="assets/img/cover-${esc(L.id)}.webp" alt="">
        <div class="lesson-title"><p class="lesson-time">${TIMES[n]}</p><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2>
          <p>${esc(nice(L.sub))}${vi(L.subVi)}</p><p class="lesson-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.sounds ? sounds(L) : ""}${L.chant ? chant(L.chant) : ""}${L.listening ? listening(L.listening) : ""}
      ${grammar(L)}${L.builder ? maker(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-slot"><button type="button" class="btn btn-deep" data-go="${next}">${ico("next")}<span>${next === "review" ? "Open all the windows" : `Next watch: ${TIMES[n + 1]}`} <span lang="vi">${next === "review" ? "Ôn tập cả bài" : "Bài tiếp theo"}</span></span></button></p>
    </section>`;
  }

  /* ---------- the window wall (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const found = () => store.ticked("wall");
  const wallQ = () => POOL[store.get("wallAt", 0) % POOL.length];
  const counted = (n) => `${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}`;
  const wallItem = (w, i, on) => `<li class="hole${on ? "" : " is-shut"}" data-hole="${i}"><span class="hole-pic">${`<img src="${w.image}" alt="">`}${shutters()}</span><span class="hole-word">${on ? esc(nice(w.word)) : `<span class="sr">Window ${i + 1}, still closed</span>`}</span></li>`;
  function wall() {
    const f = found(), full = f.size >= ITEMS.length;
    return `<div class="wall${full ? " is-full" : ""}" id="wall">
      <ol class="holes">${ITEMS.map((w, i) => wallItem(w, i, f.has(String(i)))).join("")}</ol>
      <div class="wall-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="wall-count" aria-live="polite">${counted(f.size)}</p></div></div>
      ${full ? `<div class="wall-done">${ico("star", "big")}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-plain" data-wall-reset>${ico("window-shut")}<span>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></span></button></div>`
        : `<div class="q-card" data-flow="wall"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(wallQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-big"><img src="assets/img/cover-big.webp" alt="">
        <div class="lesson-title"><h2 id="h-review">Open all windows${vi("Mở hết các ô cửa")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("wall-panel", "", "The window wall", "Bức tường ô cửa", wall())}
      ${panel("recap", "", "One line from every watch", "Mỗi bài một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card t-${tint(i)}"><h4><span class="recap-time">${TIMES[i]}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say")}${listen(s.reply, s.replyVi, "say")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>${ico("menu-open", "fold")}Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question basket ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question basket${vi("Giỏ câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
  const GAME_ART = {
    crests: [1, 2, 3, 4, 5, 6].map((n) => ui(`crest-${n}`)), knights: [ui("knight-1"), ui("knight-2")], castle: ui("castle"),
    check: ui("check"), flag: ui("flag"), back: ui("back"), star: ui("star"),
  };
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b98400", cool: C.accent4, good: C.accent2, bad: "#b0362a", wood: "#8a4b26", display: "Coiny", read: "Andika" },
      covers: Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, `<img class="cover-pic" src="${ui(`game-${g}`)}" alt="">`])),
      art: GAME_ART,
    });
    /* bring the open slot into view along the timetable only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .round"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#layout").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the watch window (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = tint(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="watch t-${c}" data-dir="${v.dir || ""}">
      <header class="watch-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="watch-x" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <article class="watch-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="watch-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="watch-text">${sl.top ? `<p class="watch-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${sl.mark === "→" ? `<img class="ico" src="${ui("arrow")}" alt="becomes">` : "="}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot && sl.means ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means)}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-banana" data-deck="reveal">${ico("window-open")}<span>Show the answer <span lang="vi">Xem đáp án</span></span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="watch-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="watch-nav"><button type="button" class="btn btn-plain" data-deck="back"${v.first ? " disabled" : ""}>${ico("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" class="btn btn-banana" data-deck="say">${ico("listen")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-deep" data-deck="next">${ico(v.last ? "check" : "next")}<span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Watch window" });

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
    if (!ok && tries < 2) { fb.innerHTML = `${ico("cross")} Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `${ico("check")} Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "wall") {
      if (ok) {
        const f = found(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("wall", String(k)); msg = `${ico("check")} ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (found().size >= ITEMS.length) { store.set("wallAt", store.get("wallAt", 0) + 1); $("#wall").outerHTML = wall(); return; }
          const li = $(`[data-hole="${k}"]`);
          if (li) { li.classList.remove("is-shut"); li.querySelector(".hole-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".wall-count"); if (cnt) cnt.innerHTML = counted(found().size);
        }
      }
      store.set("wallAt", store.get("wallAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-deep" data-wall-next>${ico("next")}<span>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-deep" data-practice="${esc(L.id)}">${ico("next")}<span>${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".win");
    li.classList.remove("is-shut");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const swap = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((L) => L[k]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.hide) { if (hidden.has(d.hide)) hidden.delete(d.hide); else hidden.add(d.hide); swap(`[data-vocab="${d.hide}"]`, vocab(K.lesson(d.hide))); const b = $(`[data-hide="${d.hide}"]`); if (b) b.focus(); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; opened[d.lesson] = false; swap(`[data-maker="${d.lesson}"]`, maker(K.lesson(d.lesson))); const b = $(`[data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.open) { opened[d.open] = true; const box = $(`[data-maker="${d.open}"]`); box.querySelector(".maker-win").classList.remove("is-shut");
      const L = K.lesson(d.open), r = K.row(L.builder, picks[L.id]);
      box.querySelector("[data-open]").outerHTML = `<button type="button" class="maker-line is-answer" data-say="${esc(K.plain(K.sentence(r.a)))}">${ico("listen")}${blocks(r.a)}${vi(r.aVi)}</button>`;
      autoSay(K.sentence(r.a)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.wallNext != null || d.wallReset != null) { if (d.wallReset != null) { store.set("wall", []); store.set("wallAt", 0); } $("#wall").outerHTML = wall(); return; }
    if (d.whoPick != null) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, L = lessonWith("reading");
      if (d.whoPick === L.reading.who[i].answer) { const done = store.get("who", {}); done[i] = true; store.set("who", done); swap("[data-reading]", reading(L.reading)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = lessonWith("song").song, l = S.lines[i];
      if (d.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); swap("[data-song-board]", song(S)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.sort) {
      const li = t.closest("[data-sound]");
      if (d.sort === li.dataset.key) { sorted.add(li.dataset.sound); autoSay(li.dataset.sound); swap("[data-sounds]", sounds(lessonWith("sounds"))); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.frame != null) {
      const N = lessonWith("listening").listening;
      if (+d.frame === frameAt % N.frames.length) { frameDone = true; swap("[data-listening]", listening(N)); const b = $("[data-frame-next]"); if (b) b.focus(); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.frameNext != null) { frameAt += 1; frameDone = false; swap("[data-listening]", listening(lessonWith("listening").listening)); return; }
    if (d.card != null) { card[+d.card] = d.value; swap("[data-writing]", writing(lessonWith("writing").writing)); const b = $(`[data-card="${d.card}"][data-value="${d.value}"]`); if (b) b.focus(); }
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
