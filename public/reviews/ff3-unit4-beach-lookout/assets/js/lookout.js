/* Lifeguard Lookout: this unit's own design.
   A junior lifeguard's first day at Coral Bay. A rack of surfboards is the lesson menu, words are round spyglass views,
   grammar is the lifeguard's whiteboard, and the big review puts twelve buoys out in the bay, one per right answer.
   Nothing is drawn in code: every picture and icon is a file in assets/img/ (prompts in ART-PROMPTS.md).
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const pic = (name) => `assets/img/${name}.webp`;
  const ic = (name, cls = "") => `<img class="ic${cls ? ` ${cls}` : ""}" src="${pic(`icon-${name}`)}" alt="">`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus">+</span>'))).join("")}</p>`).join("");
  const arrows = (rows) => (rows && rows.length ? `<div class="gen"><p class="gen-h">General structure${vi("Cấu trúc chung")}</p><ol class="arrows">${rows.map(([a, b, why], k) =>
    `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (s) => (s && s.source ? `<p class="source">${esc(s.source)}${vi(s.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade"></div>
      <div class="landing-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span>${esc(H.start)} <span lang="vi">Lên tháp canh</span></span>${ic("next")}</button>
      </div>`;
  }

  /* ---------- the surfboard rack ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const boards = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length, on = current === `lesson-${L.id}`;
      return `<li><button type="button" class="board${full ? " is-full" : ""}" data-go="lesson-${L.id}"${on ? ' aria-current="page"' : ""}
        aria-label="Watch ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="board-pic"><img src="${pic(`board-${L.id}`)}" alt="">${full ? ic("star", "board-star") : ""}</span>
        <span class="board-no">${esc(L.id)}</span><span class="board-name">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "review", "Splash report", "Tổng ôn"], ["bank", "radio", "Radio questions", "Câu hỏi"], ["games", "games", "Games", "Trò chơi"]]
      .map(([v, icon, t, tv]) => `<li class="is-extra"><button type="button" class="tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ic(icon)}<span>${t}<span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<ol class="rack" aria-label="Lessons">${boards}${extra}</ol>`;
  }

  /* ---------- spyglass words ---------- */
  function glass(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="glass${heard ? " is-heard" : ""}">
      <button type="button" class="glass-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="glass-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="glass-word">${esc(nice(w.word))}</span><span class="glass-vi" lang="vi">${esc(w.vi)}</span>
        ${ic("check", "glass-tick")}
      </button>
      ${w.model ? listen(w.model, w.modelVi, "say glass-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("views", "vocab", "Spyglass words", "Từ vựng qua ống nhòm",
      `${how("Tap a round view to hear the word.", "Chạm vào hình tròn để nghe từ.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} spotted <span lang="vi">từ đã nghe</span></p>
       <ul class="glasses" style="--cols:${L.cols || 3}">${L.words.map((w) => glass(w, L)).join("")}</ul>`);
  }

  /* ---------- the lifeguard whiteboard (grammar) ---------- */
  function whiteboard(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("whiteboard", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="notes">${G.steps.map((s, i) => `<li class="note">
          <img class="note-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy">
          <div class="note-body"><h4><span class="note-no">${i + 1}</span> ${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}${arrows(s.arrows)}
            <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="note-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the report maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    return panel("maker", "", "Lookout report", "Báo cáo từ tháp canh",
      `${how(B.how, B.howVi)}
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${r.image || L.stop}" alt="">
         <button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(r.q)))}">${ic("listen")}<span>${blocks(r.q)}${vi(r.qVi)}</span></button></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, pictures A/B, song, chant, reading, listening, writing ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="strip">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>${source(st)}`);
  }
  function lookout(T) {
    const done = store.get("lookout", {});
    return panel("lookout", "", T.title, T.titleVi,
      `${how("Read the sentence. Which picture is it?", "Đọc câu. Đó là tranh nào?")}
       <div class="ab">${T.pics.map(([k, src, alt]) => `<figure><img src="${src}" alt="${esc(alt)}"><figcaption>${k}</figcaption></figure>`).join("")}</div>
       <ol class="ab-lines">${T.lines.map(([en, v, ans], i) => `<li class="${done[i] ? "is-done" : ""}" data-ab="${i}">${listen(en, v)}
         <span class="ab-opts">${T.pics.map(([k]) => `<button type="button" data-ab-pick="${k}"${done[i] && k === ans ? ' data-state="right"' : ""}${done[i] ? " disabled" : ""} aria-label="Picture ${k}">${k}</button>`).join("")}</span></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `${how("Choose the word for each line, then sing it.", "Chọn từ đúng cho mỗi dòng rồi hát theo.")}
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, l.vi) : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>${source(S)}`);
  }
  const chantFound = new Set();
  const HAS_ALL = /^[^a-z]*[a-z]*all[^a-z]*$/i;
  const chantTotal = (S) => S.lines.reduce((n, [en]) => n + en.split(/\s+/).filter((t) => HAS_ALL.test(t)).length, 0);
  function chant(S) {
    return panel("chant", "", `Chant: ${S.title}`, `Bài chant: ${S.titleVi}`,
      `${how("Say the chant. Then tap every word with -all.", "Đọc chant. Rồi chạm vào mọi từ có đuôi -all.")}
       <div class="chant-box"><img src="${S.image}" alt="">
         <ol class="chant-lines">${S.lines.map(([en, v], i) => `<li><p>${en.split(/\s+/).map((t, j) => {
           const id = `${i}:${j}`;
           return `<button type="button" class="chant-w${chantFound.has(id) ? " is-found" : ""}" data-chant="${id}"${HAS_ALL.test(t) ? " data-all" : ""}>${esc(nice(t))}</button>`;
         }).join(" ")}</p>${listen(en, v, "say say-small")}</li>`).join("")}</ol></div>
       <p class="got" aria-live="polite"><b>${chantFound.size}</b> of ${chantTotal(S)} -all words found <span lang="vi">từ -all đã tìm được</span></p>${source(S)}`, " data-chant-board");
  }
  const gapDone = new Set();
  function reading(R) {
    const bank = R.gaps.map((g) => g[1]);
    return panel("reading", "", R.title, R.titleVi,
      `<p class="before">${esc(R.before[0])}${vi(R.before[1])}</p>
       <ul class="guesses">${R.guesses.map(([en, v, src]) => `<li><img src="${src}" alt=""><p>${esc(en)}${vi(v)}</p></li>`).join("")}</ul>
       <ol class="brochure">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <h4>Read again and finish the sentences${vi("Đọc lại và hoàn thành câu")}</h4>
       <ol class="gaps">${R.gaps.map(([line, ans], i) => {
         const ok = gapDone.has(i);
         return `<li class="${ok ? "is-done" : ""}" data-gap="${i}"><p>${ok ? esc(nice(line.replace("___", ans))) : esc(nice(line)).replace("___", '<span class="gap">_____</span>')}</p>
           ${ok ? ic("check") : `<span class="gap-opts">${bank.map((o) => `<button type="button" data-gap-pick="${esc(o)}">${esc(o)}</button>`).join("")}</span>`}</li>`;
       }).join("")}</ol>${source(R)}`, " data-reading-board");
  }
  const heardPick = {};
  function listening(N) {
    return panel("listening", "", N.title, N.titleVi,
      `${how(N.task, N.taskVi)}
       <ul class="pics5">${N.pics.map(([k, t, src]) => `<li><img src="${src}" alt=""><p><b>${k}</b> ${esc(t)}</p></li>`).join("")}</ul>
       <ol class="clips">${N.clips.map((c, i) => `<li class="${heardPick[i] === c.answer ? "is-done" : ""}" data-clip="${i}">
         <button type="button" class="btn" data-say="${esc(K.plain(c.en))}">${ic("listen")}Speaker ${i + 1} <span lang="vi">Người nói ${i + 1}</span></button>
         <span class="clip-opts">${N.pics.map(([k]) => `<button type="button" data-clip-pick="${k}" aria-label="Picture ${k}"${heardPick[i] === c.answer ? " disabled" : ""}${heardPick[i] === c.answer && k === c.answer ? ' data-state="right"' : ""}>${k}</button>`).join("")}</span>
         ${heardPick[i] === c.answer ? `<p class="clip-text">${esc(nice(c.en))}</p>` : ""}</li>`).join("")}</ol>${source(N)}`, " data-listen-board");
  }
  function writing(W) {
    return panel("writing", "", W.title, W.titleVi,
      `${how("Type the -ing word, then check.", "Gõ từ có đuôi -ing rồi kiểm tra.")}
       <ul class="verbs">${W.verbs.map(([base, ing, p]) => `<li data-verb="${esc(ing)}"><img src="${pic(p)}" alt=""><p><b>${esc(base)}</b> →</p>
         <input type="text" autocomplete="off" spellcheck="false" aria-label="${esc(base)} plus ing"><button type="button" class="btn" data-verb-check>Check <span lang="vi">Kiểm tra</span></button><p class="feedback" aria-live="polite"></p></li>`).join("")}</ul>
       <h4>Write a postcard in your notebook${vi("Viết bưu thiếp vào vở")}</h4>
       <div class="postcard"><img src="${W.postcard.image}" alt=""><p>${W.postcard.lines.map((l) => esc(nice(l))).join("<br>")}<span lang="vi">${esc(W.postcard.vi)}</span></p></div>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("radio", "practice", "Radio check", "Kiểm tra bộ đàm",
      `<p class="count">Call ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", "Watch out!", "Cẩn thận!",
      `<div class="oops-card"><p class="oops-wrong">${ic("cross")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ic("check")}${listen(o.right, "", "say")}</p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="post"><img src="${pic(`cover-${L.id}`)}" alt="">
        <div class="post-sign"><p class="post-no">Watch ${esc(L.id)} <span lang="vi">Ca trực ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="post-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}
      ${vocab(L)}${L.lookout ? lookout(L.lookout) : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}
      ${whiteboard(L)}${L.builder ? maker(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" class="btn btn-big" data-go="${next}">${next === "review" ? "Go to the splash report" : `Start watch ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Sang phần tổng ôn" : `Sang ca trực ${LESSONS[n + 1].id}`}</span>${ic("next")}</button></p>
    </section>`;
  }

  /* ---------- Splash report (the big review): twelve buoys ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const out = () => store.ticked("buoys");
  const bayQ = () => POOL[store.get("bayAt", 0) % POOL.length];
  const buoy = (w, i, on) => `<li class="buoy${on ? " is-on" : ""}" data-buoy="${i}"><span class="buoy-pic">${on ? `<img src="${w.image}" alt="">` : `<img src="${pic("buoy")}" alt="">`}</span><span class="buoy-word">${on ? esc(nice(w.word)) : `<span class="sr">Buoy ${i + 1}, not out yet</span>${i + 1}`}</span></li>`;
  function bay() {
    const f = out(), full = f.size >= ITEMS.length;
    return `<div class="bay" id="bay">
      <ol class="buoys">${ITEMS.map((w, i) => buoy(w, i, f.has(String(i)))).join("")}</ol>
      <div class="desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p>${esc(nice(U.guide.hello))}${vi(U.guide.helloVi)}</p><p class="count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="bay-done"><img src="${COL.badge}" alt="Junior Lifeguard badge"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn" data-bay-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card" data-flow="bay">${how(COL.how, "Trả lời đúng mỗi câu để thả một phao xuống vịnh.")}${question(bayQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="post"><img src="${F.stop}" alt=""><div class="post-sign"><h2 id="h-review">Splash report${vi("Tổng ôn")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("bay-board", "", "Fill the bay", "Thả phao trên vịnh", bay())}
      ${panel("recap", "", "One call from every watch", "Mỗi ca trực một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li><h4><span class="note-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- radio questions (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Radio questions${vi("Ngân hàng câu hỏi")}</h2>
      <label>Watch <span lang="vi">Ca trực</span> <select id="bankFilter">${[["all", "All watches"], ...LESSONS.map((L) => [L.id, `Watch ${L.id}: ${nice(L.title)}`])]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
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
    if (current === "games") mountGames($("#gamesHost"));
    const cur = $("#nav [aria-current]"), rail = $("#nav .rack"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the shared games, with this unit's own placeholder pictures ---------- */
  const CRESTS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  let watching = null;
  /* swap the games' shared pictures and symbols for this unit's files */
  function dress(host) {
    host.querySelectorAll(".frg-crest, .frg-lane-flag").forEach((el) => {
      const k = CRESTS.indexOf(el.textContent.trim());
      if (k >= 0) el.innerHTML = `<img class="crest-img" src="${pic(`crest-${k + 1}`)}" alt="">`;
    });
    host.querySelectorAll(".frg-lane-knight img").forEach((el) => {
      const rival = /knight-rival|joust-rider-2/.test(el.getAttribute("src") || "");
      const want = pic(`joust-rider-${rival ? 2 : 1}`);
      if (el.getAttribute("src") !== want) el.setAttribute("src", want);
    });
    host.querySelectorAll(".frg-lane-castle img").forEach((el) => { if (el.getAttribute("src") !== pic("joust-goal")) el.setAttribute("src", pic("joust-goal")); });
    host.querySelectorAll(".frg-trail li:last-child").forEach((el) => { if (el.textContent.trim() === "⚑") el.innerHTML = ic("flag"); });
  }
  function mountGames(host) {
    const covers = Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, `<img src="${pic(`game-${g}`)}" alt="">`]));
    K.games.mount(host, { covers, colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#3fb3a2", cool: C.accent2, good: C.accent2, bad: "#b8232f", wood: "#8a5a2b", display: "Rowdies", read: "Signika" } });
    if (watching) watching.disconnect();
    if (typeof MutationObserver === "function" && host && host.nodeType === 1) {
      watching = new MutationObserver(() => dress(host));
      watching.observe(host, { childList: true, subtree: true });
      dress(host);
    }
  }

  /* ---------- the whiteboard pages (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="wb" data-dir="${v.dir || ""}">
      <header class="wb-top"><p>Watch ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="wb-x" data-deck="close" aria-label="Close">${ic("close")}</button></header>
      <article class="wb-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="wb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="wb-text">${sl.top ? `<p class="wb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ic("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="wb-nav"><button type="button" class="btn" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn" data-deck="say">${ic("listen")}Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span>${ic("next")}</button></nav>
      <ol class="wb-flags" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Lifeguard whiteboard" });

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
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "bay") {
      if (ok) {
        const f = out(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("buoys", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (out().size >= ITEMS.length) { $("#bay").outerHTML = bay(); return; }
          const li = $(`[data-buoy="${k}"]`); if (li) li.outerHTML = buoy(ITEMS[k], k, true);
          const cnt = $(".bay .desk .count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: out().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: out().size, total: ITEMS.length }))}`;
        }
      }
      store.set("bayAt", store.get("bayAt", 0) + 1);
      msg += ` <button type="button" class="btn" data-bay-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn" data-practice="${esc(L.id)}">${at + 1 < n ? "Next call" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".glass");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const wrong = (btn) => { btn.dataset.state = "wrong"; btn.disabled = true; };
  const lessonWith = (key) => LESSONS.find((L) => L[key]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".radio").outerHTML = practice(L); return; }
    if (d.bayNext != null || d.bayReset != null) { if (d.bayReset != null) { store.set("buoys", []); store.set("bayAt", 0); } $("#bay").outerHTML = bay(); return; }
    if (d.abPick != null) {
      const li = t.closest("[data-ab]"), i = +li.dataset.ab, l = lessonWith("lookout").lookout.lines[i];
      if (d.abPick === l[2]) { const done = store.get("lookout", {}); done[i] = true; store.set("lookout", done); li.classList.add("is-done"); li.querySelectorAll("[data-ab-pick]").forEach((b) => { b.disabled = true; }); t.dataset.state = "right"; }
      else wrong(t);
      return;
    }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = lessonWith("song").song, l = S.lines[i];
      if (d.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else wrong(t);
      return;
    }
    if (d.chant) {
      if (t.hasAttribute("data-all")) { chantFound.add(d.chant); reboard("[data-chant-board]", chant(lessonWith("chant").chant)); const b = $(`[data-chant="${d.chant}"]`); if (b) b.focus(); K.say(K.plain(t.textContent.replace(/[.,!?]/g, ""))); }
      else t.classList.add("is-no");
      return;
    }
    if (d.gapPick != null) {
      const i = +t.closest("[data-gap]").dataset.gap, R = lessonWith("reading").reading;
      if (d.gapPick === R.gaps[i][1]) { gapDone.add(i); reboard("[data-reading-board]", reading(R)); } else wrong(t);
      return;
    }
    if (d.clipPick != null) {
      const i = +t.closest("[data-clip]").dataset.clip, N = lessonWith("listening").listening;
      if (d.clipPick === N.clips[i].answer) { heardPick[i] = d.clipPick; reboard("[data-listen-board]", listening(N)); } else wrong(t);
      return;
    }
    if (d.verbCheck != null) {
      const li = t.closest("[data-verb]"), inp = li.querySelector("input"), fb = li.querySelector(".feedback");
      if (K.norm(inp.value) === K.norm(li.dataset.verb)) { fb.innerHTML = `${ic("check")} Yes!${vi("Đúng rồi!")}`; inp.disabled = true; t.disabled = true; autoSay(li.dataset.verb); }
      else fb.innerHTML = `Not yet. Check the spelling.${vi("Chưa đúng. Xem lại chính tả.")}`;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.matches) return;
    if (e.target.matches("[data-type]")) answer(e.target.closest(".q"));
    else if (e.target.matches("[data-verb] input")) e.target.parentNode.querySelector("[data-verb-check]").click();
  });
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
