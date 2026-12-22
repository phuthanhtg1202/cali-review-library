/* Dino Bike Park: this unit's own design.
   A dinosaur park in daylight: the lesson menu is a bike path with one wheel badge per stop (each wheel fills as its words are heard),
   every lesson opens with a road sign, words are stickers, grammar is a set of signposts, and in the big review each right
   answer rides the bike to the next flag until the finish line.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["red", "sun", "green", "blue"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { move: "blue", sport: "green", place: "sun", ask: "blue", sad: "red", a: "red", e: "green", i: "blue", o: "sun", u: "red" };
  const badge = (L) => (L.extra ? "★" : L.id);
  const stopName = (L) => (L.extra ? "Extra stop" : `Stop ${L.id}`);
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say", spoken = "") => `<button type="button" class="${cls}" data-say="${esc(K.plain(spoken || en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const board = (cls, land, title, titleVi, body, extra = "") => `<section class="board ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="board-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const wheelSvg = () => `<svg class="wheel-svg" viewBox="0 0 48 48" aria-hidden="true"><circle class="w-fill" cx="24" cy="24" r="17"/><circle class="w-tyre" cx="24" cy="24" r="20"/>
    <path class="w-spoke" d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36"/><circle class="w-hub" cx="24" cy="24" r="12"/></svg>`;
  const BIKE = `<svg class="bike-svg" viewBox="0 0 96 64" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="b-wheel" stroke-width="5"><circle cx="20" cy="45" r="15"/><circle cx="76" cy="45" r="15"/></g>
    <path class="b-frame" stroke-width="5" d="M20 45 36 24h28l12 21M36 24l12 21H20M48 45 64 24"/>
    <path class="b-part" stroke-width="5" d="M30 16h13M36 17v7M64 24 60 10h10"/></g></svg>`;
  const flagSvg = (n) => `<svg class="flag-svg" viewBox="0 0 40 48" aria-hidden="true"><path class="f-pole" d="M7 4v42"/><path class="f-cloth" d="M9 6h27l-7 9 7 9H9z"/><text x="19" y="20">${n}</text></svg>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-card">
        <h1>${U.meta.titleWords.map((t, i) => `<span class="t-${hue(i)}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-unit">${esc(U.meta.course)}: I can ride a bike!</p>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Đến trạm 1</span></button>
      </div>`;
  }

  /* ---------- the bike path (lesson menu) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const stops = LESSONS.map((L, i) => {
      const n = heardIn(L), done = n / L.words.length;
      return `<li><button type="button" class="stop c-${hue(i)}${done >= 1 ? " is-full" : ""}" style="--done:${done.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(stopName(L))}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="wheel">${wheelSvg()}<span class="stop-badge" aria-hidden="true">${esc(badge(L))}</span></span>
        <span class="stop-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Bike ride", "Đua xe ôn tập"], ["bank", "Question box", "Hộp câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="way" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="road" aria-label="Lessons">${stops}${extra}</ol>`;
  }

  /* ---------- word stickers ---------- */
  function sticker(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="sticker c-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}" style="--tilt:${[-1.4, 1.1, -0.5, 1.5, -1.1, 0.7][i % 6]}deg">
      <button type="button" class="sticker-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="sticker-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="sticker-word">${esc(nice(w.word))}</span>${w.scene ? "" : `<span class="sticker-vi" lang="vi">${esc(w.vi)}</span>`}
        <span class="tick" aria-hidden="true">✓</span>
      </button>
      ${w.model ? `<button type="button" class="sticker-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.scene ? w.vi : w.model))}${w.scene ? "" : vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return board("words", "vocab", "Park stickers", "Từ vựng",
      `<p class="how">Tap a sticker to hear it. Hear them all to fill the wheel.${vi("Chạm vào hình để nghe. Nghe hết để tô đầy bánh xe.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stickers heard <span lang="vi">hình đã nghe</span></p>
       <ul class="stickers" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => sticker(w, L, i)).join("")}</ul>`);
  }

  /* ---------- signposts (grammar) ---------- */
  function signposts(L) {
    const G = L.grammar;
    return board("signposts", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="acts">${G.steps.map((s, i) => `<li class="act c-${hue(i)}">
          <span class="act-no" aria-hidden="true">${i + 1}</span>
          <div class="act-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}
            <p class="act-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="act-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="act-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div>
          <img class="act-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></li>`).join("")}</ol>`);
  }

  /* ---------- the sentence maker ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return board("maker", "", "Sentence maker", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, chart, gap game, quiz ---------- */
  function storyBlock(st) {
    return board("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><figure><span class="panel-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return board("reading", "", R.title, R.titleVi,
      `<p class="how">${esc(R.how)}${vi(R.howVi)}</p>
       <ol class="toy-cards">${R.paras.map((p, i) => `<li class="toy-card c-${hue(i)}"><span class="toy-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const chartOpen = new Set();
  function chart(L) {
    const T = L.chart, pre = `${L.id}:`, opened = [...chartOpen].filter((k) => k.startsWith(pre)).length;
    return board("chart", "", T.title, T.titleVi,
      `<p class="how">${esc(T.how)}${vi(T.howVi)}</p>
       <div class="chart-scroll"><table class="fchart"><thead><tr><th scope="col"><span class="sr">Question</span></th>${T.cols.map(([n, nv, pic]) => `<th scope="col"><img src="assets/img/${pic}.webp" alt="">${esc(n)}${vi(nv)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([q, qv, cells, says], r) => `<tr><th scope="row">${esc(nice(q))}${vi(qv)}</th>${cells.map((c, k) => {
         const id = `${pre}${r}:${k}`, open = chartOpen.has(id), no = /^no/i.test(c);
         return `<td><button type="button" class="cell${open ? ` is-open ${no ? "is-no" : "is-yes"}` : ""}" data-chart="${id}" data-say="${esc(K.plain(says ? `${says[k]} ${c}` : `${T.cols[k][0]}. ${q} ${c}.`))}" aria-label="${esc(`${T.cols[k][0]}, ${nice(q)}${open ? `: ${nice(c)}` : ""}`)}">${open ? `<b aria-hidden="true">${no ? "✗" : "✓"}</b><span>${esc(nice(c))}</span>` : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="got">${opened} of ${T.rows.length * T.cols.length} open <span lang="vi">ô đã mở</span>${opened ? ` <button type="button" class="link-btn" data-chart-reset="${esc(L.id)}">Close them all <span lang="vi">Đóng hết</span></button>` : ""}</p>`, ` data-chart-board="${esc(L.id)}"`);
  }
  const gapOpts = {};
  function gaps(L) {
    const S = L.song, done = store.get("gaps", {}), bank = S.bank || [...new Set(S.lines.map((l) => l.answer))];
    const opts = gapOpts[L.id] || (gapOpts[L.id] = S.lines.map((l) => K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)])));
    return board("gaps", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="gap-lines">${S.lines.map((l, i) => {
         const full = l.line.replace("___", l.answer), ok = done[`${L.id}:${i}`];
         return `<li class="gap-line${ok ? " is-done" : ""}" data-gap="${i}"><img src="${l.image}" alt="" loading="lazy">
           <p class="gap-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">___</span>')}</p>
           <div class="gap-opts">${ok ? listen(l.say || full, "", "say say-gap") : (S.bank ? S.bank : opts[i]).map((o) => `<button type="button" data-gap-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`, ` data-gaps="${esc(L.id)}"`);
  }
  function quiz(Q) {
    return board("quiz", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open to check.${vi("Nói câu trả lời trước, rồi mở ra để kiểm tra.")}</p>
       <ol class="quiz-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="quiz-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return board("practice", "practice", "Quick game", "Trò chơi nhanh",
      `<p class="practice-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return board("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], N = LESSONS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="stop-head"><div class="road-sign"><span class="stop-no" aria-hidden="true">${esc(badge(L))}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="stop-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="stop-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.chart ? chart(L) : ""}
      ${vocab(L)}${L.song ? gaps(L) : ""}${L.quiz ? quiz(L.quiz) : ""}
      ${signposts(L)}${L.builder ? maker(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${N ? `Ride to ${stopName(N).toLowerCase()}` : "Start the bike ride"} <span lang="vi">${N ? `Đến trạm ${N.extra ? "mở rộng" : N.id}` : "Bắt đầu đua ôn tập"}</span></button></p>
    </section>`;
  }

  /* ---------- the bike ride (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const got = () => store.ticked("ride");
  const rideQ = () => POOL[store.get("rideAt", 0) % POOL.length];
  let party = false;
  function ride() {
    const f = got(), full = f.size >= ITEMS.length;
    return `<div class="ride${full ? " is-full" : ""}${full && party ? " is-party" : ""}" id="ride">
      <div class="ride-view"><img class="ride-bg" src="${U.final.stop}" alt="">
        ${full ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
        <div class="track" aria-hidden="true"><div class="track-road"></div><span class="finish"></span><span class="rider" style="--at:${(f.size / ITEMS.length).toFixed(3)}">${BIKE}</span></div></div>
      <ol class="flags">${ITEMS.map((w, i) => {
        const on = f.has(String(i)), c = TAG[w.tag] || hue(i);
        return `<li class="flag c-${c}${on ? " is-on" : ""}"><span class="flag-face">${on ? `<img src="${w.image}" alt="">` : flagSvg(i + 1)}</span><span class="flag-word">${on ? esc(nice(w.word)) : `<span class="sr">Flag ${i + 1}, not reached yet</span>`}</span></li>`;
      }).join("")}</ol>
      <div class="ride-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="ride-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="ride-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-ride-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card ride-q" data-flow="ride"><p class="how">${esc(COL.how)}</p>${question(rideQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="stop-head"><div class="road-sign"><span class="stop-no" aria-hidden="true">🏁</span><div><h2 id="h-review">The bike ride${vi("Đua xe ôn tập")}</h2><p class="stop-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${board("ride-board", "", "Ride to the finish line", "Đạp xe về đích", ride())}
      ${board("recap", "", "One line from every stop", "Mỗi trạm một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${esc(badge(LESSONS[i]))}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="board again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question box (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question box${vi("Hộp câu hỏi")}</h2>
      <label>Stop <span lang="vi">Trạm</span> <select id="bankFilter">${[["all", "All stops"], ...LESSONS.map((L) => [L.id, `${stopName(L)}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    party = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c98a00", cool: C.accent4, good: C.accent2, bad: C.accent3, display: "Baloo 2", read: "Lexend" } });
    /* bring the open stop into view along the path only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .road"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.findIndex((x) => x.id === L.id)));
    return `<div class="slide s-${c}" data-dir="${v.dir || ""}">
      <header class="slide-top"><p>${esc(L.id ? stopName(L) : "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="slide-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="slide-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="slide-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="slide-text">${sl.top ? `<p class="slide-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="slide-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="slide-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="slide-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="mini" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar signs" });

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
    if (kind === "ride") {
      let k = -1;
      if (ok) {
        const f = got(); k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("ride", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("rideAt", store.get("rideAt", 0) + 1);
      if (k >= 0) {
        if (got().size >= ITEMS.length) { party = true; $("#ride").outerHTML = ride(); return; }
        const li = document.querySelectorAll(".flag")[k];
        if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".flag-face").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".flag-word").textContent = nice(ITEMS[k].word); }
        const bike = $(".rider"); if (bike) bike.style.setProperty("--at", (got().size / ITEMS.length).toFixed(3));
        const cnt = $(".ride-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: got().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: got().size, total: ITEMS.length }))}`;
      }
      msg += ` <button type="button" class="go-on" data-ride-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".sticker");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), count = $(`[data-got="${L.id}"]`); if (count) count.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); const b = $(`[data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus({ preventScroll: true }); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".board").outerHTML = practice(L); return; }
    if (d.rideNext != null || d.rideReset != null) { if (d.rideReset != null) { store.set("ride", []); store.set("rideAt", 0); } party = false; $("#ride").outerHTML = ride(); return; }
    if (d.chart) { const id = d.chart.split(":")[0]; chartOpen.add(d.chart); reboard(`[data-chart-board="${id}"]`, chart(K.lesson(id))); const b = $(`[data-chart="${d.chart}"]`); if (b) b.focus({ preventScroll: true }); return; }
    if (d.chartReset != null) { [...chartOpen].filter((k) => k.startsWith(`${d.chartReset}:`)).forEach((k) => chartOpen.delete(k)); reboard(`[data-chart-board="${d.chartReset}"]`, chart(K.lesson(d.chartReset))); return; }
    if (d.gapPick != null) {
      const li = t.closest("[data-gap]"), i = +li.dataset.gap, id = t.closest("[data-gaps]").dataset.gaps, L = K.lesson(id), l = L.song.lines[i];
      if (d.gapPick === l.answer) { const done = store.get("gaps", {}); done[`${id}:${i}`] = true; store.set("gaps", done); autoSay(l.say || l.line.replace("___", l.answer)); reboard(`[data-gaps="${id}"]`, gaps(L)); }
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
