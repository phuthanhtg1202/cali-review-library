/* Gallery Night, Family and Friends 6 Unit 1: this unit's own design.
   The art club's opening night. The page is a gallery after dark: a floor plan of eight rooms, words hung as framed
   paintings with museum labels (a red dot goes on each one the child has heard, like a sold painting), curator's
   notes for the grammar, and a big review in which every right answer hangs one panel of the club's mural.
   Content comes from window.PEA_UNIT through window.PeaKit; the look is assets/css/gallery.css. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  let current = VIEWS[0];

  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (en, viText = "", cls = "hear") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span class="hear-en">${esc(nice(en))}</span>${vi(viText)}</button>`;
  /* the general structure: slot words as chips, arrows between them; a line break starts a second rule */
  const formula = (src) => String(src || "").split("\n").map((rule) => `<p class="formula">${rule.split(/\s+(\+|→|·)\s+/).map((part) => (part === "+" ? '<span class="plus" aria-hidden="true">+</span>'
    : part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : `<span class="slot">${esc(nice(part))}</span>`)).join("")}</p>`).join("");
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body) => `<section class="wing ${cls}"${land ? ` data-pea="${land}"` : ""}><h3 class="wing-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (s, sVi) => (s ? `<p class="source">${esc(nice(s))}${vi(sVi)}</p>` : "");
  const room = (i) => `Room ${i + 1}`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero, [a, b] = U.meta.titleWords;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-kicker">${esc(U.meta.course)} · Art project!</p>
        <h1><span>${esc(a)}</span> <span class="accent">${esc(b)}</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="${VIEWS[0]}">${esc(H.start)} <span lang="vi">Vào phòng tranh</span></button>
      </div>`;
  }

  /* ---------- the floor plan ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const rooms = LESSONS.map((L, i) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<button type="button" class="plan-room${all ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <img src="${L.stop || L.words[0].image}" alt=""><span class="plan-no">${room(i)}</span><span class="plan-name">${esc(nice(L.title))}${vi(L.titleVi)}</span>
        <span class="plan-dots" aria-label="${n} of ${L.words.length} words heard">${L.words.map((w, k) => `<i${k < n ? ' class="on"' : ""}></i>`).join("")}</span></button>`;
    }).join("");
    const hall = [["review", "Opening hall", "Sảnh khai mạc"], ["bank", "Question desk", "Quầy câu hỏi"], ["games", "Games room", "Phòng trò chơi"]]
      .map(([v, en, v2]) => `<button type="button" class="plan-hall" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${esc(en)}${vi(v2)}</button>`).join("");
    return `<p class="plan-title">Gallery map <span lang="vi">Sơ đồ phòng tranh</span></p><div class="plan-rooms">${rooms}</div><div class="plan-halls">${hall}</div>`;
  }

  /* ---------- words: framed paintings with museum labels ---------- */
  function frame(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="art${w.scene ? " is-wide" : ""}"><button type="button" class="art-btn" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(w.word)}${done ? ", heard" : ""}">
      <span class="art-frame"><img src="${w.image}" alt="" loading="lazy">${done ? '<span class="dot" aria-hidden="true"></span>' : ""}</span>
      <span class="label"><span class="label-no">No. ${L.id}.${i + 1}</span><b>${esc(nice(w.word))}</b>${vi(w.vi)}${w.model ? `<span class="label-line">${esc(nice(w.model))}</span>` : ""}</span></button></li>`;
  }
  function vocab(L) {
    const n = heardIn(L);
    return panel("wall", "vocab", "On the wall", "Tranh trên tường",
      `<p class="wall-note">Tap a painting to hear its word. A red dot means you have heard it. <span lang="vi">Chạm vào tranh để nghe từ. Chấm đỏ là em đã nghe rồi.</span></p>
       <p class="wall-count">${n} / ${L.words.length} <span lang="vi">đã nghe</span></p>
       <ul class="wall-grid" style="--cols:${L.cols || (L.words.length > 4 ? 3 : L.words.length)}">${L.words.map((w, i) => frame(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: the curator's notes ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    const steps = G.steps.map((s, i) => `<li class="note">
      <span class="note-pic"><img src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></span>
      <div class="note-body"><p class="note-step">${esc(nice(s.step))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
        <p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
        <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
        <div class="note-ex">${(s.examples || []).map(([en, v]) => hear(en, v)).join("")}</div>
        <button type="button" class="easel-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("");
    const oops = L.oops ? `<div class="oops">${L.oops.wrong ? `<p class="oops-wrong"><s>${esc(nice(L.oops.wrong))}</s></p>` : ""}<p class="oops-right">${esc(nice(L.oops.right))}${vi(L.oops.rightVi)}</p><p class="oops-tip">${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></div>` : "";
    return panel("notes", "grammar", talk ? "Useful language" : "Curator’s notes", talk ? "Mẫu câu" : "Ngữ pháp",
      `<p class="notes-title">${esc(nice(G.title))}${vi(G.titleVi)}</p><ol class="notes">${steps}</ol>${oops}`);
  }

  /* ---------- the book's parts ---------- */
  function storyBlock(st) {
    const right = new Set(st.right || []);
    return panel("triptych", "story", st.title || "Story", st.titleVi || "Câu chuyện",
      `<div class="trip">${st.panels.map((p, i) => `<figure class="trip-panel"><span class="trip-no">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
        <figcaption>${p.lines.map(([who, en, v]) => `<p class="line${right.has(who) ? " is-right" : ""}"><b>${esc(who)}</b>${hear(en, v, "hear line-say")}</p>`).join("")}</figcaption></figure>`).join("")}</div>
       <button type="button" class="hear-all" data-say-all="${esc(st.panels.flatMap((p) => p.lines.map((l) => K.plain(l[1]))).join("|"))}">${EAR} Hear the whole story <span lang="vi">Nghe cả câu chuyện</span></button>${source(st.source)}`);
  }
  function reading(R) {
    const done = store.get("who", {});
    return panel("reading", "reading", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="before">${esc(nice(R.intro[0]))}${vi(R.intro[1])}</p>
       <ol class="read-parts">${R.parts.map((p, i) => `<li><img src="${p.image}" alt="" loading="lazy"><div><h4><span class="trip-no">${i + 1}</span>${esc(nice(p.name))}${vi(p.nameVi)}</h4>${hear(p.en, p.vi, "hear para")}</div></li>`).join("")}</ol>
       <h4 class="who-h">Which part says so? <span lang="vi">Đoạn nào nói điều này?</span></h4>
       <ul class="who">${R.who.map((w, k) => `<li><p>${esc(nice(w.line))}${vi(w.vi)}</p><div class="who-btns">${R.parts.map((p) => {
         const solved = !!done[k], isAns = p.name === w.answer;
         return `<button type="button" data-who="${k}" data-name="${esc(p.name)}" class="${solved && isAns ? "is-right" : ""}"${solved && !isAns ? " disabled" : ""}>${esc(nice(p.name))}</button>`; }).join("")}</div>
         ${done[k] ? `<p class="proof">“…${esc(nice(w.proof))}…”</p>` : ""}</li>`).join("")}</ul>${source(R.source, R.sourceVi)}`);
  }
  function listening(Li) {
    const picked = store.get("listenPick", "");
    const right = Li.choices[0], order = [Li.choices[1], Li.choices[0], Li.choices[2]];
    return panel("listening", "listening", `Listening: ${Li.title}`, `Bài nghe: ${Li.titleVi}`,
      `<p class="before">${esc(nice(Li.intro[0]))}${vi(Li.intro[1])}</p>
       <button type="button" class="hear-all" data-say-all="${esc(K.plain(Li.text))}">${EAR} Play the guide <span lang="vi">Nghe người hướng dẫn</span></button>
       <div class="pick3">${order.map((c, k) => `<button type="button" data-listen="${esc(c)}" aria-label="Painting ${k + 1}" class="${picked ? (c === right ? "is-right" : c === picked ? "is-wrong" : "") : ""}"><img src="${c}" alt=""></button>`).join("")}</div>
       ${picked === right ? `<p class="script">${esc(nice(Li.text))}${vi(Li.textVi)}</p>` : picked ? '<p class="try">Listen again and try another painting. <span lang="vi">Nghe lại và chọn bức khác.</span></p>' : ""}${source(Li.source, Li.sourceVi)}`);
  }
  function writing(Wr) {
    const mine = store.get("draft", "");
    return panel("writing", "writing", `Writing: ${Wr.title}`, `Bài viết: ${Wr.titleVi}`,
      `<div class="write-model"><img src="${Wr.image}" alt="" loading="lazy"><div>${Wr.model.map(([en, v]) => `<p>${esc(nice(en))}${vi(v)}</p>`).join("")}</div></div>
       <ul class="write-rules">${Wr.rules.map(([en, v], k) => `<li><span class="a-n">${k + 1}</span>${esc(nice(en))}${vi(v)}</li>`).join("")}</ul>
       <label class="write-task" for="draft">${esc(nice(Wr.task[0]))}${vi(Wr.task[1])}</label>
       <textarea id="draft" rows="4" data-draft placeholder="“Can we go home?” asked Harry.">${esc(mine)}</textarea>
       <details class="sample"><summary>See an example <span lang="vi">Xem bài mẫu</span></summary>${Wr.sample.map(([en, v]) => `<p>${esc(nice(en))}${vi(v)}</p>`).join("")}</details>${source(Wr.source, Wr.sourceVi)}`);
  }
  function song(S) {
    const got = store.get("song", {});
    return panel("song", "song", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-row"><img src="${S.image}" alt="" loading="lazy"><div><p class="before">${esc(nice(S.note))}${vi(S.noteVi)}</p><p class="song-page">Student Book page ${S.page}</p>
       <div class="song-words">${S.listenFor.map((w) => `<button type="button" data-song="${esc(w)}">${esc(w)} <b>${got[w] || 0}</b></button>`).join("")}</div>
       <button type="button" class="song-clear" data-song-clear>Start again <span lang="vi">Đếm lại</span></button></div></div>${source(S.source)}`);
  }

  /* ---------- questions ---------- */
  const tries = {};
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="tiles">${p.tiles.map((t, k) => `<button type="button" data-tile="${k}">${esc(nice(t))}</button>`).join("")}</div><p class="built" aria-live="polite"></p><button type="button" class="check" data-check-tiles>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="type"><input type="text" aria-label="Your answer" data-type autocomplete="off"><button type="button" class="check" data-check-type>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img src="${q.image}" alt="">` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}${body}<p class="feedback" aria-live="polite"></p></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((x) => { byId[x.id] = x; });
  function practice(L) {
    return panel("desk", "practice", "Your turn", "Đến lượt em",
      `<div class="qs">${K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 4 }).map(question).join("")}</div>`);
  }

  function renderLesson(L) {
    const i = LESSONS.indexOf(L), next = VIEWS[i + 1];
    return `<section class="room" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="room-head"><img src="${L.stop || L.words[0].image}" alt=""><div><p class="room-no">${room(i)} · Student Book page ${L.page}</p>
        <h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="room-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${L.story ? storyBlock(L.story) : ""}
      ${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}
      ${L.listening ? listening(L.listening) : ""}
      ${grammar(L)}
      ${L.writing ? writing(L.writing) : ""}
      ${L.song ? song(L.song) : ""}
      ${practice(L)}
      <p class="room-next"><button type="button" data-go="${next}">${next === "review" ? "To the opening hall" : `Next: ${room(i + 1)}`} →</button></p></section>`;
  }

  /* ---------- the opening hall: hang the mural ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf"], shuffle: false }));
  const hung = () => store.ticked("hung");
  const hallQ = () => POOL[store.get("hallAt", 0) % POOL.length];
  function mural() {
    const h = hung(), full = h.size >= ITEMS.length;
    return `<div class="mural${full ? " is-full" : ""}">${ITEMS.map((it, k) => `<figure class="panel${h.has(String(k)) ? " is-hung" : ""}">${h.has(String(k)) ? `<img src="${it.image}" alt=""><figcaption>${esc(it.word)}${vi(it.vi)}</figcaption>` : `<span class="hook" aria-hidden="true"></span><figcaption>?</figcaption>`}</figure>`).join("")}</div>
      <p class="mural-count">${esc(K.fill(COL.board, { n: h.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: h.size, total: ITEMS.length }))}</p>
      ${full ? `<p class="cheer">${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="hang-again" data-hang-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button>`
        : `<div class="hall-q">${question(hallQ())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="hall" data-pea="review"><header class="room-head"><img src="${F.stop}" alt=""><div><p class="room-no">Opening hall</p><h2>Big review <span lang="vi">Ôn tập cả bài</span></h2><p class="room-sub">${esc(nice(F.intro))}${vi(F.introVi)}</p></div></header>
      <ul class="recap">${F.summary.map((s, i) => `<li><button type="button" data-go="lesson-${LESSONS[i].id}" class="recap-room">${room(i)}</button><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>${hear(s.cue, s.cueVi)}${s.reply ? hear(s.reply, s.replyVi, "hear reply") : ""}<p class="recap-key">${esc(nice(s.key))}</p></li>`).join("")}</ul>
      <section class="wing hang"><h3 class="wing-h"><span>Hang the club’s mural</span> <span lang="vi">Treo tranh tường của câu lạc bộ</span></h3><p class="hang-how">${esc(COL.how)} <span lang="vi">Trả lời đúng để treo một mảng tranh.</span></p><div id="mural">${mural()}</div></section></section>`;
  }
  let bankFilter = "all";
  function renderBank() {
    const list = K.questions({ shuffle: false }).filter((x) => bankFilter === "all" || x.lesson === bankFilter);
    return `<section class="bank" data-pea="bank"><h2>Question desk <span lang="vi">Quầy câu hỏi</span></h2>
      <label class="bank-filter">Room <span lang="vi">Phòng</span> <select data-bank><option value="all">All rooms</option>${LESSONS.map((L, i) => `<option value="${L.id}"${bankFilter === L.id ? " selected" : ""}>${room(i)} · ${esc(nice(L.title))}</option>`).join("")}<option value="mix"${bankFilter === "mix" ? " selected" : ""}>Mixed</option></select></label>
      <p class="bank-n">${list.length} questions</p><div class="qs">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games"><h2>Games room <span lang="vi">Phòng trò chơi</span></h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") {
      const C = U.theme.colors;
      K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent3, accentEdge: C.gilt, good: "#2e7d4f", bad: C.accent2, cool: C.accent4, display: "Arima", read: "Alegreya Sans" } });
    }
    store.set("view", current);
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* ---------- grammar slides: a canvas on an easel, paint dabs for progress ---------- */
  const line = (src, sl) => `<p class="cv-line">${K.slides.marked(src, sl && sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    const dabs = v.list.map((_, k) => `<button type="button" class="dab${k === v.at ? " is-on" : k < v.at ? " is-past" : ""}" data-deck="go" data-i="${k}" aria-label="Slide ${k + 1}"></button>`).join("");
    return `<div class="easel"><div class="canvas${pics.length ? "" : " is-text"}">
      <button type="button" class="cv-close" data-deck="close" aria-label="Close">×</button>
      <p class="cv-room">${esc(nice(v.L ? v.L.title : ""))}</p>
      ${pics.length ? `<div class="cv-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
      <div class="cv-words">${sl.top ? `<p class="cv-top">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="cv-pair"><span>${esc(nice(sl.pair[0]))}</span><span class="then">${esc(sl.mark || "=")}</span><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="cv-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : null) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : null) : ""}
        ${sl.hot ? `<p class="cv-means"><b>${esc(nice(sl.piece))}</b>${vi(sl.means)}</p>` : ""}
        ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="cv-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}` : ""}
        ${!sl.hot && sl.vi ? vi(sl.vi, "p") : ""}</div></div>
      <div class="cv-bar"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>← Back</button><button type="button" data-deck="say">${EAR} Listen</button><span class="dabs">${dabs}</span><span class="cv-n">${v.at + 1} / ${v.total}</span><button type="button" class="cv-next" data-deck="next">${v.last ? "Done" : "Next →"}</button></div></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Step-by-step grammar" });

  /* ---------- wiring ---------- */
  const feedback = (box, ok, q) => {
    const id = box.dataset.q, t = (tries[id] = (tries[id] || 0) + (ok ? 0 : 1));
    const fb = box.querySelector(".feedback");
    if (ok) { fb.textContent = "Yes! Well done."; fb.className = "feedback is-ok"; K.say(K.spoken(q)); }
    else { fb.textContent = t >= 2 ? `The answer: ${nice(q.answer)}` : (q.hint ? `Hint: ${nice(q.hint)}` : "Try again."); fb.className = "feedback is-no"; }
    return ok;
  };
  function hallAnswered(ok) {
    if (!ok) return;
    const h = hung(), next = ITEMS.findIndex((_, k) => !h.has(String(k)));
    if (next >= 0) store.tick("hung", String(next));
    store.set("hallAt", store.get("hallAt", 0) + 1);
    setTimeout(() => { const m = $("#mural"); if (m) m.innerHTML = mural(); }, 900);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const sb = t.closest("[data-slides]");
    if (sb) { deck.open(sb.dataset.slides, { step: Number(sb.dataset.step), from: sb }); return; }
    const go = t.closest("[data-go]");
    if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); return; }
    const wd = t.closest("[data-word]");
    if (wd) { store.tick("heard", wd.dataset.word); const f = wd.querySelector(".art-frame"); if (f && !f.querySelector(".dot")) f.insertAdjacentHTML("beforeend", '<span class="dot" aria-hidden="true"></span>'); $("#nav").innerHTML = renderNav(); return; }
    const all = t.closest("[data-say-all]");
    if (all) { K.say(all.dataset.sayAll.split("|")); return; }
    const a = t.closest("[data-answer]");
    if (a) {
      const box = a.closest("[data-q]"), q = byId[box.dataset.q], ok = K.judge(q, a.dataset.answer);
      a.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) a.disabled = true;
      feedback(box, ok, q); if (box.closest("#mural")) hallAnswered(ok); return;
    }
    const tile = t.closest("[data-tile]");
    if (tile) { const box = tile.closest("[data-q]"), built = box.querySelector(".built"); built.textContent = `${built.textContent} ${tile.textContent}`.trim(); tile.disabled = true; return; }
    const ct = t.closest("[data-check-tiles]");
    if (ct) {
      const box = ct.closest("[data-q]"), q = byId[box.dataset.q], built = box.querySelector(".built");
      const ok = feedback(box, K.judge(q, built.textContent), q);
      if (!ok) { built.textContent = ""; box.querySelectorAll("[data-tile]").forEach((b) => { b.disabled = false; }); }
      return;
    }
    const cy = t.closest("[data-check-type]");
    if (cy) { const box = cy.closest("[data-q]"), q = byId[box.dataset.q]; feedback(box, K.judge(q, box.querySelector("[data-type]").value), q); return; }
    const who = t.closest("[data-who]");
    if (who) {
      const L = LESSONS.find((x) => x.reading), w = L.reading.who[Number(who.dataset.who)];
      if (who.dataset.name === w.answer) { const d = store.get("who", {}); d[who.dataset.who] = w.answer; store.set("who", d); show(current, { scroll: false }); }
      else { who.disabled = true; who.classList.add("is-wrong"); }
      return;
    }
    const li = t.closest("[data-listen]");
    if (li) { store.set("listenPick", li.dataset.listen); show(current, { scroll: false }); return; }
    const sg = t.closest("[data-song]");
    if (sg) { const g = store.get("song", {}); g[sg.dataset.song] = (g[sg.dataset.song] || 0) + 1; store.set("song", g); sg.querySelector("b").textContent = g[sg.dataset.song]; return; }
    if (t.closest("[data-song-clear]")) { store.set("song", {}); show(current, { scroll: false }); return; }
    if (t.closest("[data-hang-reset]")) { store.set("hung", []); store.set("hallAt", 0); show(current, { scroll: false }); }
  });
  document.addEventListener("input", (e) => { if (e.target.matches && e.target.matches("[data-draft]")) store.set("draft", e.target.value); });
  document.addEventListener("change", (e) => { if (e.target.matches && e.target.matches("[data-bank]")) { bankFilter = e.target.value; show("bank", { scroll: false }); } });

  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const saved = store.get("view", "");
  show(VIEWS.includes(saved) ? saved : VIEWS[0], { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
