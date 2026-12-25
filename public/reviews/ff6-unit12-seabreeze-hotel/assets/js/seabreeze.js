/* Seabreeze Hotel: this unit's own design.
   The last day of summer vacation at a seaside hotel: each lesson is one room, opened with its brass key from the
   reception key board. Every word is a luggage tag that gets a PACKED stamp once heard, grammar is spelled out on
   felt letter boards, and the big review packs one souvenir after another into the suitcase before the taxi comes.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const roomOf = (L) => L.id;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const KEY = '<svg class="key-svg" viewBox="0 0 64 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" class="key-hole"/><path d="M21 10h38v4h-4v5h-4v-5h-4v4h-4v-4H21z"/></svg>';
  const SHELL = '<svg class="shell" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-5 0-9 4-9 9 0 3 2 6 4 7h10c2-1 4-4 4-7 0-5-4-9-9-9z"/><path d="M12 19V5M8 18.5 9 6M16 18.5 15 6M5 16l2-9M19 16l-2-9"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as felt letters: slot words are drawn on a cream card, the rest as white letters */
  const SLOT = /^(something|sentence|sentence with is \/ are \/ was|sentence with not|tag\?|verb|place|the|adjective|opposite|someone|past verb|…|reason|result|example|opinion|feeling|thing \/ place|a place|it \/ there\?|you\?|is \/ do \/ can \/ have|was \/ were|it|i|you)$/i;
  const formula = (src) => String(src || "").split("\n").map((rule) => `<p class="formula">${rule.split(/\s+(→|↔)\s+/).map((part) => (part === "→" || part === "↔" ? `<span class="then" aria-label="${part === "→" ? "then" : "opposite"}">${part}</span>`
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!]+$/, "").toLowerCase();
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  /* the arrows under the general structure: [from, to, why in Vietnamese], numbered like hotel floors */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${esc(nice(a))}</span><span class="a-arrow" aria-label="becomes">→</span><b class="a-to">${esc(nice(b))}</b></span>
      <span class="a-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol>` : "");
  /* a room section: a framed panel with a small brass plate as its label */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="plate"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (t, tv) => (t ? `<p class="source">${esc(nice(t))}${vi(tv)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag"><span class="script">Welcome</span> · Last day of summer <span lang="vi">Ngày cuối của mùa hè</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${KEY}<span>${esc(H.start)} <span lang="vi">Nhận chìa khóa</span></span></button>
      </div>`;
  }

  /* ---------- the reception key board (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const hooks = LESSONS.map((L) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="hook${all ? " is-out" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="hook-key">${KEY}</span><span class="hook-tag"><b>${esc(roomOf(L))}</b><span class="hook-name">${esc(nice(L.title))}</span>
        <span class="hook-got" aria-label="${n} of ${L.words.length} words heard">${n}/${L.words.length}</span></span></button></li>`;
    }).join("");
    const extra = [["review", "Suitcase", "Va li", "case"], ["bank", "Lost luggage", "Hành lý thất lạc", "lost"], ["games", "Games room", "Phòng trò chơi", "play"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="hook hook-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="hook-tag"><b>${t}</b><span class="hook-name" lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="keyboard-wrap"><p class="keyboard-sign">Reception <span lang="vi">Lễ tân</span></p><ol class="keyboard" aria-label="Rooms">${hooks}${extra}</ol></div>`;
  }

  /* ---------- luggage tags (vocabulary) ---------- */
  function tag(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="tag${done ? " is-packed" : ""}${w.scene ? " is-scene" : ""}" style="--i:${i}">
      <button type="button" class="tag-in" data-tag-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and pack it">
        <span class="tag-hole" aria-hidden="true"></span>
        <span class="tag-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
        <span class="stamp" aria-hidden="true">${done ? "Packed" : roomOf(L)}</span>
      </button>
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.words.every((w) => w.scene);
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("tags", "vocab", talk ? "Phrases to pack" : "Words to pack", talk ? "Mẫu câu" : "Từ vựng",
      `<p class="how">Tap a luggage tag to hear it. Every tag you hear gets packed.${vi("Chạm vào thẻ hành lý để nghe. Thẻ nào đã nghe sẽ được đóng dấu PACKED.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} packed <span lang="vi">đã xếp</span></p>
       <ul class="tag-grid" style="--cols:${cols}">${L.words.map((w, i) => tag(w, L, i)).join("")}</ul>`);
  }
  /* Working with words: silent letters, the letter we don't say drawn pale */
  function silent(S) {
    const shown = (s) => [...s.word].map((ch, k) => (k === s.at ? `<span class="quiet" aria-hidden="true">${esc(ch)}</span>` : esc(ch))).join("");
    return panel("silent", "", S.title, S.titleVi,
      `<p class="how">Tap a word to hear it. The pale letter is silent.${vi("Chạm để nghe. Chữ màu nhạt là chữ câm.")}</p>
       <div class="silent-cols">${["w", "h"].map((lt) => `<div class="silent-col"><p class="silent-h">silent <b>${lt}</b> <span lang="vi">${lt} câm</span></p><ul>${S.words.filter((s) => s.letter === lt).map((s) => `<li>
         <button type="button" class="silent-word" data-say="${esc(s.word)}" aria-label="${esc(s.word)}, silent ${lt}"><img src="${s.image}" alt="" loading="lazy"><span class="sw">${shown(s)}</span>${vi(s.vi)}</button></li>`).join("")}</ul></div>`).join("")}</div>
       ${source(S.source)}`);
  }

  /* ---------- felt letter boards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("boards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="board-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="board">
          <div class="board-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="board-felt">
            <p class="board-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
            <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}
          </div>
          <div class="board-body">${arrows(s.arrows)}
            <p class="board-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="board-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${SHELL}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the front desk (the builder): pick, then see now and the wish, or the tag and the answer ---------- */
  const picks = {};
  function desk(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    const head = L.id === "3" ? ["The wishing fountain", "Đài phun nước ước nguyện"] : ["The tag machine", "Máy câu hỏi đuôi"];
    return panel("desk", "", head[0], head[1],
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="desk-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="desk-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="desk-lines">${[[r.q, r.qVi, B.askLabel, B.askLabelVi], [r.a, r.aVi, B.answerLabel, B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<p class="desk-lab">${esc(lab || "")}${vi(labVi)}</p><button type="button" class="desk-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-desk="${esc(L.id)}"`);
  }

  /* ---------- story postcards, the blog, the radio interview, the essay ---------- */
  function storyBlock(st) {
    return panel("postcards", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="cards">${st.panels.map((p, i) => `<li class="card"><figure><span class="card-front"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="card-no">${i + 1}</span></span><figcaption class="card-back">
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${source(st.source)}`);
  }
  function blogBlock(R) {
    const open = store.ticked("blogcheck");
    return panel("blog", "", R.title, R.titleVi,
      `<div class="browser"><p class="browser-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="url">mias-year.blog</span></p>
        <div class="blog-head"><img src="${R.image}" alt="${esc(R.alt)}" loading="lazy"><div><p class="blog-who">${esc(R.who)}</p>${listen(R.intro[0], R.intro[1], "say say-para")}</div></div>
        <ol class="posts">${R.parts.map((p) => `<li class="post"><img src="${p.image}" alt="" loading="lazy"><div><h4>${esc(nice(p.name))}${vi(p.nameVi)}</h4>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol></div>
       <h4 class="sub-h">Which week says so? <span lang="vi">Tuần nào nói điều này?</span></h4>
       <p class="how">Say the week, then tap to check.${vi("Nói tuần nào, rồi chạm để kiểm tra.")}</p>
       <ol class="weeks">${R.checks.map((c, k) => `<li><p>${esc(nice(c.line))}${vi(c.vi)}</p>${open.has(String(k))
         ? `<p class="week-ok"><b>${esc(c.answer)}</b> · “${esc(nice(c.proof))}”</p>`
         : `<button type="button" class="btn btn-quiet" data-blogcheck="${k}">Check <span lang="vi">Kiểm tra</span></button>`}</li>`).join("")}</ol>
       ${source(R.source, R.sourceVi)}`, ' id="blogPanel"');
  }
  function radio(Li) {
    const all = Li.lines.map((l) => l[1]).join(" ");
    return panel("radio", "", Li.title, Li.titleVi,
      `<div class="radio-card"><img src="${Li.image}" alt="${esc(Li.alt || "")}" loading="lazy">
        <div><p class="onair">On air <span lang="vi">Đang phát sóng</span></p>
        <button type="button" class="btn btn-main" data-say="${esc(K.plain(all))}">${EAR}<span>Play the interview <span lang="vi">Nghe cả bài phỏng vấn</span></span></button>
        <details class="transcript"><summary>Read the script <span lang="vi">Xem lời thoại</span></summary>${Li.lines.map(([who, en, v]) => `<p class="bubble${who === "Sam" ? "" : " is-right"}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</details></div></div>
       <h4 class="sub-h">True or false? <span lang="vi">Đúng hay sai?</span></h4>
       <ol class="tf-sheet">${Li.checks.map(([c, a, v]) => `<li>${listen(c, v, "say say-fact")}<button type="button" class="btn btn-quiet tf-show" data-reveal="${esc(a)}">Show <span lang="vi">Xem</span></button></li>`).join("")}</ol>
       ${source(Li.source, Li.sourceVi)}`);
  }
  const essayPick = {};
  function essayBlock(E) {
    const sel = E.plan.map((_, i) => essayPick[i] || 0);
    const mine = `${E.plan[0].lead} ${E.plan[0].options[sel[0]][0]}. ${E.plan[1].lead} ${E.plan[1].options[sel[1]][0]}. ${E.plan[2].lead} ${E.plan[2].options[sel[2]][0]}.`;
    return panel("essay", "", E.title, E.titleVi,
      `<p class="essay-q">${esc(nice(E.question))}${vi(E.questionVi)}</p>
       <ol class="paper">${E.paras.map((p) => `<li><span class="para-tag">${esc(p.tag)}${vi(p.tagVi)}</span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <h4 class="sub-h">Your plan <span lang="vi">Dàn ý của em</span></h4>
       <div class="plan">${E.plan.map((row, i) => `<div class="pick-row" role="group" aria-label="${esc(row.label)}"><p class="pick-label">${esc(row.label)}${vi(row.labelVi)}</p>
         <div class="pick-keys">${row.options.map(([o, ov], j) => `<button type="button" class="pick" data-essay="${i}" data-opt="${j}" aria-pressed="${sel[i] === j}"><span>${esc(o)}</span>${vi(ov)}</button>`).join("")}</div></div>`).join("")}
         <div class="mine">${listen(mine, "", "say say-para")}<p class="how">Now write it in your notebook, and add a conclusion.${vi("Giờ hãy viết vào vở và thêm câu kết luận.")}</p></div></div>
       <ul class="tips">${E.tips.map(([en, v]) => `<li>${listen(en, v, "say say-note")}</li>`).join("")}</ul>
       ${source(E.source, E.sourceVi)}`, ' id="essayPanel"');
  }

  /* ---------- questions: room-service order cards ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Room service", "Phục vụ phòng",
      `<p class="ticks-count">Order ${i + 1} of ${list.length}<span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function note(o) {
    return panel("note", "", o.wrong ? "Note from reception: fix it" : "Note from reception", o.wrong ? "Lời nhắn của lễ tân: sửa lỗi" : "Lời nhắn của lễ tân",
      `<div class="note-card">${o.wrong ? `<p class="note-wrong"><span class="x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="note-right">${o.wrong ? '<span class="ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="note-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson room" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="door-no"><small>Room</small>${esc(roomOf(L))}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? blogBlock(L.reading) : ""}
      ${vocab(L)}${L.silent ? silent(L.silent) : ""}${L.listening ? radio(L.listening) : ""}${L.writing ? essayBlock(L.writing) : ""}
      ${grammar(L)}${L.builder ? desk(L) : ""}${L.oops ? note(L.oops) : ""}${practice(L)}
      <p class="next-room"><button type="button" class="btn btn-main" data-go="${next}">${KEY}<span>${next === "review" ? "Pack the suitcase" : `Room ${esc(roomOf(LESSONS[n + 1]))}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Xếp va li" : `Sang phòng ${esc(roomOf(LESSONS[n + 1]))}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the suitcase (the big review) ----------
     An open suitcase with ten spaces. A souvenir not yet packed is a dashed outline; a right answer packs it and sticks a
     travel sticker on the lid. When all ten are in, the lid closes once (no motion when motion is reduced). */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packedSet = () => store.ticked("packed");
  const packQ = () => POOL[store.get("packAt", 0) % POOL.length];
  const STICKERS = ["DELHI", "BANGKOK", "BORNEO", "SYDNEY", "TOKYO", "SEABREEZE", "FLORIDA", "MEXICO", "NEW YORK", "HOME"];
  function suitcase() {
    const f = packedSet(), full = f.size >= ITEMS.length;
    return `<div class="pack" id="suitcase"><div class="pack-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="pack-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="pack-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="case${full ? " is-shut" : ""}" role="img" aria-label="The suitcase: ${f.size} of ${ITEMS.length} souvenirs packed">
        <div class="case-lid">${STICKERS.map((s, i) => `<span class="sticker s-${i % 5}${f.has(String(i)) ? " is-on" : ""}">${s}</span>`).join("")}<span class="case-handle" aria-hidden="true"></span></div>
        <ol class="case-base">${ITEMS.map((w, i) => `<li class="slot${f.has(String(i)) ? " is-packed" : ""}"><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span></li>`).join("")}</ol></div>
      ${full ? `<div class="pack-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-pack-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card pack-q" data-flow="pack"><p class="how">${esc(COL.how)}${vi("Trả lời câu hỏi. Trả lời đúng thì xếp được món tiếp theo.")}</p>${question(packQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="door-no"><small>Check-out</small>12:00</span><div><h2 id="h-review">Pack the suitcase${vi("Xếp va li")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("pack-panel", "", "Souvenirs to pack", "Quà lưu niệm cần xếp", suitcase())}
      ${panel("recap", "", "One line from every room", "Một mẫu câu của mỗi phòng", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${esc(roomOf(LESSONS[i]))}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the lost-luggage office (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Lost luggage${vi("Hành lý thất lạc (ngân hàng câu hỏi)")}</h2>
      <label>Room <span lang="vi">Phòng</span> <select id="bankFilter">${[["all", "All rooms"], ...LESSONS.map((L) => [L.id, `Room ${roomOf(L)}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games room${vi("Phòng trò chơi")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b8860b", cool: C.accent4, good: "#1d7a4f", bad: "#b3261e", display: "Chonburi", read: "Montserrat" } });
    /* bring the open key into view along the key board only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .keyboard"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the letter board deck (grammar slides): white felt letters, the new piece in yellow ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="lb-deck" data-dir="${v.dir || ""}">
      <header class="lb-top"><p>Letter board · Room ${esc(roomOf(L))} <span lang="vi">Bảng chữ</span></p><button type="button" class="lb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="lb-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="lb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="lb-felt">${sl.top ? `<p class="lb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="d-ok-mark"><span class="ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="lb-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="lb-shells" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Letter board" });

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
    if (kind === "pack") {
      if (ok) {
        const f = packedSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("packed", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("packAt", store.get("packAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-pack-next>${ok ? "Next souvenir" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next order" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function pack(btn) {
    const key = btn.dataset.tagWord, li = btn.closest(".tag");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-packed");
    const st = li.querySelector(".stamp"); if (st) st.textContent = "Packed";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.tagWord) { pack(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-desk]"); box.outerHTML = desk(K.lesson(d.lesson)); return; }
    if (d.essay != null) { essayPick[+d.essay] = +d.opt; $("#essayPanel").outerHTML = essayBlock(LESSONS.find((x) => x.writing).writing); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.packNext != null || d.packReset != null) { if (d.packReset != null) { store.set("packed", []); store.set("packAt", 0); } $("#suitcase").outerHTML = suitcase(); return; }
    if (d.blogcheck != null) {
      store.tick("blogcheck", d.blogcheck); const R = LESSONS.find((x) => x.reading).reading, c = R.checks[+d.blogcheck];
      K.say(K.plain(`${c.answer}. ${c.proof}.`)); $("#blogPanel").outerHTML = blogBlock(R); return;
    }
    if (d.reveal != null) { t.outerHTML = `<b class="tf-a${d.reveal === "True" ? " is-true" : " is-false"}">${esc(d.reveal)} <span lang="vi">${d.reveal === "True" ? "Đúng" : "Sai"}</span></b>`; K.say(d.reveal); }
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
