/* Rosy’s Tidy Room: this unit's own design (Family and Friends 1 Unit 13 "Clean up!").
   Rosy’s bedroom on a Saturday morning. The menu is a wooden chest of drawers (one drawer per lesson, its brass knob turns
   gold once every word is heard); words lie tipped over on the striped rug and stand up straight with a gold star once heard;
   grammar is printed on label-maker tape; the big review is the messy room itself, and every right answer puts one thing
   back in its place until the room is clean.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const WOODS = ["oak", "pine", "cherry", "walnut", "maple", "teak"];
  const wood = (i) => WOODS[i % WOODS.length];
  const TILT = [-7, 5, -4, 8, -6, 4, -3, 6, -8, 3];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure printed on label-maker tape: one strip per slot */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="tape">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const formula = (src) => String(src || "").split("\n").map(formula1).join("");
  /* numbered arrows: from → to, the reason in English and Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why, whyEn, kind]) => `<li class="arrow${kind === "fix" ? " is-fix" : ""}">
      <p class="arrow-row">${kind === "fix" ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${kind === "fix" ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why">${whyEn ? esc(nice(whyEn)) : ""}${vi(why)}</p></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const knob = '<svg class="knob" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><circle class="knob-shine" cx="7.5" cy="7.2" r="2.6"/></svg>';

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tape">${esc(U.meta.course)}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Dọn phòng thôi</span></button>
      </div>`;
  }

  /* ---------- the chest of drawers (lesson menu) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const drawers = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="drawer w-${wood(i)}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Drawer ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="drawer-card"><img src="${L.stop}" alt=""><span class="drawer-no" aria-hidden="true">${esc(L.id)}</span></span>
        <span class="drawer-name" aria-hidden="true">${esc(nice(L.title))}</span>${knob}</button></li>`;
    }).join("");
    const extra = [["review", "Tidy-up chart", "Bảng dọn phòng"], ["bank", "Toy box", "Hộp câu hỏi"], ["games", "Play rug", "Thảm trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="drawer-tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="chest" aria-label="Lessons">${drawers}${extra}</ol>`;
  }

  /* ---------- the rug (words) ---------- */
  function thing(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="thing${heard ? " is-heard" : ""}" style="--tilt:${TILT[i % TILT.length]}deg">
      <button type="button" class="thing-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="thing-pic${w.fit ? " is-fit" : ""}"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="thing-word">${esc(nice(w.word))}</span><span class="thing-vi" lang="vi">${esc(w.vi)}</span>
        <span class="thing-star">${STAR}</span>
      </button>
      ${w.model ? `<button type="button" class="thing-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("rug", "vocab", "Pick them up off the rug", "Nhặt đồ trên thảm lên",
      `<p class="how">Tap a thing to hear it. It stands up and gets a gold star.${vi("Chạm vào đồ vật để nghe. Đồ vật sẽ đứng thẳng và được một ngôi sao vàng.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} put up <span lang="vi">đã nhặt lên</span></p>
       <ul class="things" style="--cols:${L.cols || 3}">${L.words.map((w, i) => thing(w, L, i)).join("")}</ul>`);
  }

  /* ---------- label-maker grammar ---------- */
  function labels(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("labels", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="label-list">${G.steps.map((s, i) => `<li class="label-step">
          <div class="label-body"><h4><span class="label-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="label-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="label-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="label-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div>
          <div class="label-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the counting box (builder) ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return panel("counter", "", "Count and say", "Đếm và nói",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="count-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="count-out"><img src="${pic}" alt="">
         <div class="count-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="count-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-counter="${esc(L.id)}"`);
  }

  /* ---------- story, reading, song, chant, two bedrooms ---------- */
  function storyBlock(st) {
    return panel("frames", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frame-wall">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return panel("letter", "", R.title, R.titleVi,
      `<p class="how">${esc(R.how || "Tap a part to hear it.")}${vi(R.howVi || "Chạm vào từng đoạn để nghe.")}</p>
       <div class="letter-sheet"><p class="letter-star">${STAR}<span>STAR LETTER</span>${STAR}</p>
       <ol class="letter-parts">${R.paras.map(([en, v], i) => `<li>${(R.images || [])[i] ? `<img src="${R.images[i]}" alt="" loading="lazy">` : ""}${listen(en, v, "say say-para")}</li>`).join("")}</ol></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], got = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase()), 2)]);
         const full = l.line.replace("___", l.answer), ok = got[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function quiz(Q) {
    return panel("cards", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open the card to check.${vi("Nói câu trả lời trước, rồi mở thẻ để kiểm tra.")}</p>
       <ol class="card-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="card-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-card")}</details></li>`).join("")}</ol>`);
  }
  function pictures(P) {
    return panel("rooms", "", P.title, P.titleVi,
      `<p class="how">${esc(P.how)}${vi(P.howVi)}</p>
       <div class="room-pair">${P.items.map((it) => `<figure class="room-pic"><span class="room-tag" aria-hidden="true">${esc(it.label)}</span><img src="${it.image}" alt="${esc(it.alt)}" loading="lazy"></figure>`).join("")}</div>`);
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
    return panel("note", "practice", "Grandma’s question", "Câu hỏi của bà",
      `<p class="note-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="note-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="note-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", "Oops! Fix it", "Ối! Sửa lại nào",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson w-${wood(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="drawer-head"><span class="drawer-head-no" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="drawer-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="drawer-meta">Drawer ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Ngăn ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.pictures ? pictures(L.pictures) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.quiz ? quiz(L.quiz) : ""}
      ${labels(L)}${L.builder ? counter(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-drawer"><button type="button" data-go="${next}">${next === "review" ? "Tidy the whole room" : `Open drawer ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Dọn cả căn phòng" : `Mở ngăn ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the messy room (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const away = () => store.ticked("tidy");
  function roomQ() { return POOL[store.get("tidyAt", 0) % POOL.length]; }
  function room() {
    const f = away(), full = f.size >= ITEMS.length;
    return `<div class="tidy${full ? " is-clean" : ""}" id="tidy">
      <div class="tidy-room">
        <div class="tidy-shelf"><p class="tidy-label">Put away <span lang="vi">Đã cất</span></p>
          <ol class="shelf-slots">${ITEMS.map((w, i) => { const on = f.has(String(i));
            return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="sr">Space ${i + 1}, empty</span>`}</li>`; }).join("")}</ol></div>
        <div class="tidy-floor"><p class="tidy-label">On the floor <span lang="vi">Còn dưới sàn</span></p>
          <ul class="floor-things">${ITEMS.map((w, i) => (f.has(String(i)) ? "" : `<li style="--tilt:${TILT[i % TILT.length] * 2}deg"><img src="${w.image}" alt="${esc(nice(w.word))}"></li>`)).join("")}</ul></div>
        <div class="tidy-meter" role="img" aria-label="${f.size} of ${ITEMS.length} put away"><span style="width:${Math.round((f.size / ITEMS.length) * 100)}%"></span></div>
      </div>
      <div class="tidy-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="tidy-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="tidy-done">${STAR}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-tidy-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="note-card tidy-q" data-flow="tidy"><p class="how">${esc(COL.how)}</p>${question(roomQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="drawer-head is-room"><div><h2 id="h-review">Tidy-up chart${vi("Bảng dọn phòng")}</h2><p class="drawer-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("room-board", "", "Clean up the room", "Dọn sạch căn phòng", room())}
      ${panel("recap", "", "One line from every drawer", "Mỗi ngăn kéo một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card w-${wood(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the toy box (bank) and the play rug (games) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Toy box of questions${vi("Hộp đồ chơi câu hỏi")}</h2>
      <label>Drawer <span lang="vi">Ngăn</span> <select id="bankFilter">${[["all", "All drawers"], ...LESSONS.map((L) => [L.id, `Drawer ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="note-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play rug${vi("Thảm trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#e08a3a", cool: C.accent2, good: C.deep, bad: C.accent4, display: "Fraunces", read: "Lexend" } });
    /* bring the open drawer into view along the chest only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .chest"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the toy shelf deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, w = wood(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="shelfdeck w-${w}" data-dir="${v.dir || ""}">
      <header class="shelfdeck-top"><p>Drawer ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="shelfdeck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="shelfdeck-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="shelfdeck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="shelfdeck-text">${sl.top ? `<p class="shelfdeck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="shelfdeck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="shelfdeck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="shelfdeck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="block-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Toy shelf" });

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
    if (kind === "tidy") {
      if (ok) {
        const f = away(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("tidy", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (away().size >= ITEMS.length) { $("#tidy").outerHTML = room(); return; }
        }
      }
      store.set("tidyAt", store.get("tidyAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-tidy-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".thing");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-up");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-counter]").outerHTML = counter(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".note").outerHTML = practice(L); return; }
    if (d.tidyNext != null || d.tidyReset != null) { if (d.tidyReset != null) { store.set("tidy", []); store.set("tidyAt", 0); } $("#tidy").outerHTML = room(); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = LESSONS.find((x) => x.song).song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const got = store.get("song", {}); got[i] = true; store.set("song", got); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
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
