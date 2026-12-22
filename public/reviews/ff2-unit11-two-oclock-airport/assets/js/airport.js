/* Two O’Clock Airport: this unit's own design.
   A small airport. A split-flap departures board is the lesson menu (each lesson is a flight with a time and a gate),
   words are luggage tags, grammar is on boarding passes, practice is passport control, and the big review packs a suitcase.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["coral", "sun", "teal", "violet"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PLANE = '<svg class="plane-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0-.8-.7-1.4-1.6-1.4H15L10 3H8l2.4 7.6H6L4.2 8.4H2.8L4 12l-1.2 3.6h1.4L6 13.4h4.4L8 21h2l5-7.6h4.4c.9 0 1.6-.6 1.6-1.4z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure${vi("Cấu trúc chung")}</p><ol>${list.map(([a, b, why]) =>
    `<li><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><span class="a-new">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const flaps = (text) => `<span class="flaps" aria-label="${esc(text)}">${[...String(text)].map((c) => `<i class="${c === ":" ? "colon" : ""}" aria-hidden="true">${esc(c)}</i>`).join("")}</span>`;

  /* ---------- landing: a boarding pass over the airport hall ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-pass">
        <div class="pass-main">
          <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
          <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        </div>
        <div class="pass-stub">${flaps("2:00")}<button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)}${vi("Đến cổng số 1")}</button></div>
      </div>`;
  }

  /* ---------- the departures board ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const flights = LESSONS.map((L) => {
      const n = heardIn(L);
      return `<li><button type="button" class="flight" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""} aria-label="Gate ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        ${flaps(L.time)}<span class="f-title">${esc(nice(L.title))}</span><span class="f-gate">Gate ${esc(L.id)}</span>
        <span class="f-bar" aria-hidden="true"><i style="width:${Math.round((n / L.words.length) * 100)}%"></i></span></button></li>`;
    }).join("");
    const extra = [["review", "Suitcase", "Va li"], ["bank", "Questions", "Câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="desk" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="board-title">${PLANE}<span>Departures${vi("Giờ khởi hành")}</span></div><ol class="flights">${flights}${extra}</ol>`;
  }

  /* ---------- luggage tags (words) ---------- */
  function tag(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="tag t-${hue(i)}${heard ? " is-heard" : ""}">
      <button type="button" class="tag-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tag-hole" aria-hidden="true"></span>
        <span class="tag-pic${w.fit ? " is-fit" : ""}"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
        <span class="tag-stamp" aria-hidden="true">Heard ✓</span>
      </button>
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("belt", "vocab", "Luggage tags", "Thẻ từ vựng",
      `<p class="how">Tap a tag to hear it.${vi("Chạm vào thẻ để nghe.")} <b class="got" data-got="${esc(L.id)}">${heardIn(L)}</b> / ${L.words.length}</p>
       <ul class="tags" style="--cols:${L.cols || 3}">${L.words.map((w, i) => tag(w, L, i)).join("")}</ul>`);
  }

  /* ---------- boarding passes (grammar) ---------- */
  function passes(L) {
    const G = L.grammar;
    return panel("grammar", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="passes">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="bp">
          <div class="bp-main"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}${arrows(s.arrows)}
            <p class="bp-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="bp-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
          <div class="bp-stub"><div class="bp-pics n-${pics.length}${s.fit ? " is-fit" : ""}">${pics.map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <p class="bp-no">Step ${i + 1}</p>
            <button type="button" class="bp-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the fitting room / the clock (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const isClock = L.id === "3";
    return panel(`maker${isClock ? " is-clock" : ""}`, "", isClock ? "Set the clock" : "Fitting room", isClock ? "Chỉnh đồng hồ" : "Phòng thử đồ",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-grid"><div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
         <div class="mirror"><img src="${r.image || L.stop}" alt=""></div></div>
       <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, chant, magic e, poem, who is it ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title, st.titleVi,
      `<ol class="windows">${st.panels.map((p, i) => `<li class="window"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="seat" aria-hidden="true">${i + 1}</span><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function chant(S) {
    const bank = S.lines.map((l) => l.answer).filter(Boolean), done = store.get("chant", {});
    return panel("chant", "", S.title, S.titleVi,
      `<p class="how">Choose the clothes word, then say the chant.${vi("Chọn từ chỉ quần áo rồi đọc theo nhịp.")}</p>
       <ol class="chant-lines">${S.lines.map((l, i) => {
         if (!l.answer) return `<li class="chant-line is-intro">${listen(l.line, l.vi, "say")}</li>`;
         const full = l.line.replace("___", l.answer), ok = done[i];
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         return `<li class="chant-line${ok ? " is-done" : ""}" data-chant="${i}"><img src="${l.image}" alt="">
           <p class="chant-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}${vi(l.vi)}</p>
           <div class="chant-opts">${ok ? listen(full, "", "say") : opts.map((o) => `<button type="button" data-chant-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>`);
  }
  const magicOn = new Set();
  function magicBox(pairs) {
    return panel("magic", "", "Magic e machine", "Máy chữ e thần kỳ",
      `<p class="how">Tap “+ e” and listen. What happens to the o?${vi("Chạm “+ e” rồi nghe. Chữ o đọc khác đi thế nào?")}</p>
       <ul class="magic-row">${pairs.map(([a, b], i) => {
         const on = magicOn.has(i);
         return `<li class="magic-card${on ? " is-on" : ""}">
           <button type="button" class="magic-word" data-say="${esc(on ? b : a)}" aria-label="Hear ${on ? b : a}">${[...a].map((c) => `<i class="${c === "o" ? "is-o" : ""}">${c}</i>`).join("")}${on ? '<i class="is-e">e</i>' : ""}</button>
           <button type="button" class="magic-btn" data-magic="${i}" aria-pressed="${on}">${on ? "Take the e away" : "+ e"}${vi(on ? "Bỏ e" : "Thêm e")}</button></li>`;
       }).join("")}</ul>`);
  }
  function poemBlock(P) {
    return panel("poem", "", `Poem: ${P.title}`, `Bài thơ: ${P.titleVi}`,
      `<p class="how">Listen to each verse. Who is wearing what?${vi("Nghe từng khổ thơ. Ai đang mặc gì?")}</p>
       <ol class="cards">${P.verses.map((v) => `<li class="postcard"><img src="${v.image}" alt="" loading="lazy">${listen(v.en, v.vi, "say say-verse")}</li>`).join("")}</ol>
       <button type="button" class="act-go" data-say="${esc(P.verses.map((v) => K.plain(v.en)).join(" "))}">${EAR} Hear the whole poem${vi("Nghe cả bài")}</button>`);
  }
  const who = { order: null, at: 0, miss: -1, hit: false };
  function guessBlock(list) {
    if (!who.order) who.order = K.shuffle(list.map((_, i) => i));
    const done = who.at >= who.order.length, t = done ? null : list[who.order[who.at]];
    return panel("who", "", "Who is it?", "Đó là ai?",
      done ? `<p class="who-done">You found all eight travellers!${vi("Em đã tìm đủ tám hành khách!")} <button type="button" class="link-btn" data-who-reset>Play again${vi("Chơi lại")}</button></p>`
        : `<p class="who-clue">${listen(t.clue, t.vi, "say say-clue")}<span class="who-n">${who.at + 1} / ${who.order.length}</span></p>
           <ul class="who-grid">${list.map((x, i) => `<li><button type="button" class="who-pic${who.miss === i ? " is-miss" : ""}${who.hit && who.order[who.at] === i ? " is-hit" : ""}" data-who="${i}" aria-label="Traveller ${i + 1}: ${esc(x.name)}"><img src="${x.image}" alt="" loading="lazy"></button></li>`).join("")}</ul>
           <p class="feedback" aria-live="polite">${who.hit ? `Yes, it’s ${esc(t.name)}!${vi("Đúng rồi!")} <button type="button" class="go-on" data-who-next>Next${vi("Tiếp")}</button>` : who.miss >= 0 ? `Not that one. Listen again.${vi("Chưa đúng. Nghe lại nhé.")}` : ""}</p>`);
  }

  /* ---------- passport control (questions) ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check${vi("Kiểm tra")}</button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check${vi("Kiểm tra")}</button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf", "blank"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0, done = store.ticked("done");
    return panel("passport", "practice", "Passport control", "Kiểm tra hộ chiếu",
      `<p class="p-count">Question ${i + 1} of ${list.length}${vi(`Câu ${i + 1}/${list.length}`)}<span class="stamps" aria-hidden="true">${list.map((q, k) => `<i class="${done.has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="page-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", "Watch out", "Cẩn thận",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="gate-sign"><span class="gate-no" aria-hidden="true">${esc(L.id)}</span>
        <div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <span class="gate-time">${flaps(L.time)}<small>Book p. ${esc(L.page)}</small></span></header>
      ${L.story ? storyBlock(L.story) : ""}${L.chant ? chant(L.chant) : ""}${L.magic ? magicBox(L.magic) : ""}${L.poem ? poemBlock(L.poem) : ""}${L.guess ? guessBlock(L.guess) : ""}
      ${vocab(L)}${L.builder ? maker(L) : ""}${passes(L)}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-gate"><button type="button" data-go="${next}">${next === "review" ? "Pack the suitcase" : `Go to Gate ${LESSONS[n + 1].id}`}${vi(next === "review" ? "Xếp va li" : `Đến cổng ${LESSONS[n + 1].id}`)} ${PLANE}</button></p>
    </section>`;
  }

  /* ---------- the suitcase (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packed = () => store.ticked("case");
  const caseQ = () => POOL[store.get("caseAt", 0) % POOL.length];
  let fly = false;
  function suitcase() {
    const f = packed(), full = f.size >= ITEMS.length;
    return `<div class="trip${full ? " is-full" : ""}${full && fly ? " is-fly" : ""}" id="trip">
      ${full ? `<div class="flyover" aria-hidden="true">${PLANE}</div>` : ""}
      <div class="case"><span class="case-handle" aria-hidden="true"></span>
        <ol class="case-in">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="sr">Space ${i + 1}, empty</span><b aria-hidden="true">${i + 1}</b>`}</li>`;
        }).join("")}</ol></div>
      <div class="trip-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="case-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="trip-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-case-reset>${esc(COL.again)}${vi(COL.againVi)}</button></div>`
        : `<div class="page-card" data-flow="case"><p class="how">${esc(COL.how)}</p>${question(caseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="gate-sign is-final"><span class="gate-no" aria-hidden="true">${PLANE}</span><div><h2 id="h-review">Pack the suitcase${vi("Xếp va li")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("packing", "", "Your suitcase", "Va li của em", suitcase())}
      ${panel("recap", "", "One line from every gate", "Mỗi cổng một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span>${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story and the poem again${vi("Đọc lại truyện và thơ")}</summary>${storyBlock(LESSONS[0].story)}${poemBlock(LESSONS[4].poem)}</details>
    </section>`;
  }

  /* ---------- question desk ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question desk${vi("Quầy câu hỏi")}</h2>
      <label>Gate${vi("Cổng")} <select id="bankFilter">${[["all", "All gates"], ...LESSONS.map((L) => [L.id, `Gate ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="page-card">${question(q)}</li>`).join("")}</ol></section>`;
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
    fly = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99a00", cool: C.accent2, good: "#1f7a4d", bad: "#c2452d", display: "Paytone One", read: "Signika" } });
    /* bring the open flight into view along the board only: never scroll the page sideways */
    const cur = $("#nav [aria-current]"), rail = $("#nav .flights"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: the view from a plane window ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    const pos = v.total > 1 ? (v.at / (v.total - 1)) * 100 : 100;
    return `<div class="cabin" data-dir="${v.dir || ""}">
      <header class="cabin-top"><p>Gate ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="cabin-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="porthole${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="d-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="d-text">${sl.top ? `<p class="d-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <div class="route" aria-hidden="true"><span class="route-plane" style="left:${pos}%">${PLANE}</span></div>
      <ol class="route-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="cabin-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back${vi("Lùi")}</button>
        <button type="button" class="cabin-say" data-deck="say">Listen${vi("Nghe")}</button>
        <button type="button" class="cabin-next" data-deck="next">${v.last ? "Done" : "Next"}${vi(v.last ? "Xong" : "Tiếp")}</button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Step by step" });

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
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đây là đáp án đúng.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "case") {
      if (ok) {
        const f = packed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("case", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (packed().size >= ITEMS.length) { fly = true; $("#trip").outerHTML = suitcase(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) { li.classList.add("is-on", "just-in"); li.innerHTML = `<img src="${ITEMS[k].image}" alt=""><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".case-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: packed().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: packed().size, total: ITEMS.length }))}`;
        }
      }
      store.set("caseAt", store.get("caseAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-case-next>${ok ? "Next question" : "Try another"}${vi("Câu tiếp")}</button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next" : "Start again"}${vi(at + 1 < n ? "Câu tiếp" : "Làm lại")}</button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".tag");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); const b = $(`[data-pick="${d.pick}"][data-opt="${d.opt}"][data-lesson="${d.lesson}"]`); if (b) b.focus({ preventScroll: true }); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".passport").outerHTML = practice(L); return; }
    if (d.caseNext != null || d.caseReset != null) { if (d.caseReset != null) { store.set("case", []); store.set("caseAt", 0); } fly = false; $("#trip").outerHTML = suitcase(); return; }
    if (d.magic != null) { const i = +d.magic; magicOn.has(i) ? magicOn.delete(i) : magicOn.add(i); autoSay(K.lesson("4").magic[i][magicOn.has(i) ? 1 : 0]); t.closest(".magic").outerHTML = magicBox(K.lesson("4").magic); const b = $(`[data-magic="${i}"]`); if (b) b.focus({ preventScroll: true }); return; }
    if (d.who != null) {
      const list = K.lesson("6").guess;
      if (who.hit) return;
      if (+d.who === who.order[who.at]) { who.hit = true; who.miss = -1; } else who.miss = +d.who;
      redraw(".panel.who", guessBlock(list)); return;
    }
    if (d.whoNext != null) { who.at += 1; who.hit = false; who.miss = -1; redraw(".panel.who", guessBlock(K.lesson("6").guess)); return; }
    if (d.whoReset != null) { who.order = null; who.at = 0; who.hit = false; who.miss = -1; redraw(".panel.who", guessBlock(K.lesson("6").guess)); return; }
    if (d.chantPick != null) {
      const li = t.closest("[data-chant]"), i = +li.dataset.chant, S = K.lesson("3").chant, l = S.lines[i];
      if (t.dataset.chantPick === l.answer) { const done = store.get("chant", {}); done[i] = true; store.set("chant", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".chant").outerHTML = chant(S); }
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
