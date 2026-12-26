/* Welcome Back Bus, Family and Friends 4 Starter: this unit's own design ("busroute").
   The yellow school bus on the first morning back. The road strip under the landing is the navigation: four
   octagon bus-stop signs (one per lesson), then the school gate (big review), the ticket office (question bank)
   and the playground (games); a little bus parks at the stop you are on.
   Words are window seats (tap to hear; a heard seat gets a passenger tick), each grammar step is a paper bus ticket
   that gets punched when its step-by-step slides are opened, Lesson 2 has a clock the child sets, Lesson 3 Leo's
   timetable to tap, and the big review seats one passenger per right answer until the bus reaches school.
   Content comes from window.PEA_UNIT through window.PeaKit; the look is assets/css/busroute.css. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t) => (t ? ` <span lang="vi">${esc(nice(t))}</span>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const STOP = { review: ["School", "Trường học"], bank: ["Questions", "Câu hỏi"], games: ["Schoolyard", "Sân trường"] };
  const ALL = K.questions({ shuffle: false });
  let current = VIEWS[0], filter = "all", bankAt = 0, practiceAt = 0, clockAt = 0;

  const say = (en, label = en, extra = "") => `<button type="button" class="say ${extra}" data-say="${esc(K.plain(en))}">${esc(nice(label))}</button>`;
  const busIcon = `<svg class="bus-icon" viewBox="0 0 64 40" aria-hidden="true"><rect x="2" y="4" width="56" height="26" rx="7" fill="#ffc72c" stroke="#15233b" stroke-width="3"/><rect x="8" y="9" width="10" height="9" rx="2" fill="#bfe3ff"/><rect x="21" y="9" width="10" height="9" rx="2" fill="#bfe3ff"/><rect x="34" y="9" width="10" height="9" rx="2" fill="#bfe3ff"/><rect x="47" y="9" width="8" height="15" rx="2" fill="#bfe3ff"/><circle cx="16" cy="32" r="5" fill="#15233b"/><circle cx="46" cy="32" r="5" fill="#15233b"/></svg>`;

  /* ---------- the landing: the bus at the stop, full screen ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-route">${busIcon}<span>Route 4 · Family and Friends 4 · Starter</span></p>
        <h1><span>${esc(U.meta.titleWords[0])}</span><span class="hl">${esc(U.meta.titleWords[1])}</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="${VIEWS[0]}">${esc(H.start)} <span lang="vi">Lên xe nào!</span></button>
      </div>
      <div class="landing-road" aria-hidden="true"></div>`;
  }

  /* ---------- the road strip ---------- */
  function navHtml() {
    const heard = store.ticked("heard");
    return `<ol class="road">${VIEWS.map((v) => {
      const L = v.startsWith("lesson-") && K.lesson(v.slice(7));
      const done = L && L.words.every((w) => heard.has(w.word));
      const name = L ? [`Stop ${L.id}`, nice(L.title)] : STOP[v];
      return `<li class="${L ? "is-stop" : `is-${v}`}${v === current ? " is-here" : ""}${done ? " is-done" : ""}">
        <button type="button" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>
          <span class="sign" aria-hidden="true">${L ? L.id : v === "review" ? "★" : v === "bank" ? "?" : "♪"}</span>
          <span class="sign-name"><b>${esc(name[0])}</b><small>${esc(L ? name[1] : name[1])}</small></span>
        </button>${v === current ? busIcon : ""}</li>`; }).join("")}</ol>`;
  }

  /* ---------- questions: one at a time, a hint after the first miss, the answer after the second ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t, i) => `<button type="button" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<input type="text" data-type autocomplete="off" aria-label="Your answer" placeholder="Type here"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="Question picture">` : ""}
      <div class="q-body">${K.passage(q.lesson)}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  function ticketQuiz(kind, list, at) {
    if (!list.length) return `<p>No questions here yet. <span lang="vi">Chưa có câu hỏi.</span></p>`;
    return `<div class="quiz" data-kind="${kind}"><p class="quiz-count"><span>Ticket ${at + 1} / ${list.length}</span>
      <button type="button" data-step="-1" aria-label="Previous question"${at ? "" : " disabled"}>‹</button><button type="button" data-step="1" aria-label="Next question"${at + 1 < list.length ? "" : " disabled"}>›</button></p>${question(list[at])}</div>`;
  }

  /* ---------- grammar: the general structure as chips, the arrows, the ticket ---------- */
  const SLOT = /^(adjective|place|past verb|verb|verb \+ s|time|number|subject|day|month|order word|name|the rest|family word)s?$/i;
  const ROLE = [[/^(what|where|who|when|what time|when’s|what’s)\b/i, "ask"], [/^(is|are|am|was|were|do|does|did|have|has)$/i, "be"], [/^(i|you|he|she|it|we|they|it’s|my|your)$/i, "who"]];
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="answer">→</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, ""), alts = bare.split(/\s*\/\s*/);
      const r = (ROLE.find(([re]) => alts.every((x) => re.test(x))) || [0, ""])[1];
      return `<span class="chip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`; }).join('<span class="plus">+</span>'))).join("")}</p>`).join("");
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  function ticket(L, s, i) {
    const punched = store.ticked("punched").has(`${L.id}-${i + 1}`), pics = s.images || [s.image];
    return `<article class="ticket${punched ? " is-punched" : ""}">
      <div class="ticket-stub"><span>No.</span><b>${L.id}.${i + 1}</b><i class="hole" aria-hidden="true"></i></div>
      <div class="ticket-main">
        <p class="ticket-step">${esc(nice(s.step || ""))}</p>
        <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
        <div class="ticket-pics${s.fit ? " fit" : ""}">${pics.filter(Boolean).map((p) => `<img src="${p}" alt="">`).join("")}</div>
        <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
        <p class="ticket-why">${esc(nice(s.en))}${vi(s.vi)}</p>
        <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${say(en)}${vi(v)}</li>`).join("")}</ul>
        <button type="button" class="punch" data-slides="${L.id}" data-step="${i + 1}">${punched ? "Ride again" : "Punch the ticket"} ▶${vi("Xem từng bước")}</button>
      </div></article>`;
  }

  /* ---------- lesson extras ---------- */
  const TIMES = K.lesson("2").words.filter((w) => w.time);
  const handDeg = (time) => { const [h, m] = time.split(":").map(Number); return { h: ((h % 12) + m / 60) * 30, m: m * 6 }; };
  const sayTime = (time) => { const [h, m] = time.split(":").map(Number); const N = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
    return m === 0 ? `${N[h]} o’clock` : m === 30 ? `half past ${N[h]}` : `${N[h]} fifteen`; };
  function clockBox() {
    const w = TIMES[clockAt], d = handDeg(w.time), line = `I ${w.word} at ${sayTime(w.time)}.`;
    return `<section class="clock-box" id="clockBox"><h3>Set the clock${vi("Chỉnh đồng hồ")}</h3>
      <div class="clock-wrap"><div class="clock" role="img" aria-label="${esc(w.time)}">${Array.from({ length: 12 }, (_, k) => `<span class="num" style="--a:${(k + 1) * 30}deg"><i>${k + 1}</i></span>`).join("")}
        <span class="hand h" style="--deg:${d.h}deg"></span><span class="hand m" style="--deg:${d.m}deg"></span><span class="pin"></span></div>
        <div class="clock-say"><img src="${w.image}" alt=""><p class="clock-time">${esc(w.time)}</p>${say(line)}${vi(w.modelVi)}</div></div>
      <div class="clock-picks">${TIMES.map((t, k) => `<button type="button" data-clock="${k}" aria-pressed="${k === clockAt}">${esc(t.time)} <small>${esc(t.word)}</small></button>`).join("")}</div></section>`;
  }
  function chantBox(C) {
    return `<section class="chant"><h3>${esc(nice(C.title))}${vi(C.titleVi)}</h3><p class="source">${esc(nice(C.source))}${vi(C.sourceVi)}</p>
      <ol>${C.lines.map(([en, v]) => `<li>${say(en)}${vi(v)}</li>`).join("")}</ol>${say(C.lines.map((l) => l[0]).join(" "), "▶ Say the whole chant", "whole")}</section>`;
  }
  function timetableBox(T) {
    return `<section class="timetable"><h3>${esc(nice(T.title))}${vi(T.titleVi)}</h3><p class="source">${esc(nice(T.source))}${vi(T.sourceVi)}</p>
      <div class="tt-scroll"><table><thead><tr><th scope="col"><span class="sr">Time</span></th>${T.days.map(([d, v]) => `<th scope="col">${esc(d)}${vi(v)}</th>`).join("")}</tr></thead>
      <tbody>${T.rows.map((row, r) => `<tr><th scope="row">${r ? "Afternoon" : "Morning"}${vi(r ? "Buổi chiều" : "Buổi sáng")}</th>${row.map((s, d) => { const w = K.lesson("3").words.find((x) => x.word === s);
        return `<td><button type="button" data-say="${esc(K.plain(`We have ${w.say || s} on ${T.days[d][0]}.`))}"><img src="${w.image}" alt=""><b>${esc(s)}</b></button></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="tip">Tap a lesson: “We have … on …” <span lang="vi">Chạm vào một ô để nghe câu.</span></p></section>`;
  }
  function storyBox(st) {
    return `<section data-pea="story" class="story"><h3>${esc(nice(st.title))}${vi(st.titleVi)}</h3><div class="windows">${st.panels.map((p, k) => `<figure><span class="win-num">${k + 1}</span><img src="${p.image}" alt="${esc(p.alt)}">
      <figcaption>${p.lines.map(([who, en, v]) => `<p class="${(st.right || []).includes(who) ? "right" : ""}"><b>${esc(who)}</b>${say(en)}${vi(v)}</p>`).join("")}</figcaption></figure>`).join("")}</div></section>`;
  }

  /* ---------- a lesson: one bus stop ---------- */
  function renderLesson(L) {
    const heard = store.ticked("heard"), steps = L.grammar.steps, mine = ALL.filter((q) => q.lesson === L.id && ["mc", "tf"].includes(q.mode));
    const next = VIEWS[VIEWS.indexOf(`lesson-${L.id}`) + 1];
    return `<section data-pea="lesson" class="stop" aria-labelledby="h${L.id}">
      <header class="stop-head"><span class="octagon" aria-hidden="true">${L.id}</span><div><p class="board">STOP ${L.id} · STUDENT BOOK PAGE ${L.page}</p>
        <h2 id="h${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="stop-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <img class="stop-pic" src="${L.stop}" alt=""></header>
      ${L.story ? storyBox(L.story) : ""}
      <section data-pea="vocab" class="seats"><h3>Window seats: tap to hear${vi("Chạm vào ô cửa sổ để nghe")}</h3>
        <p class="seat-count">${L.words.filter((w) => heard.has(w.word)).length} / ${L.words.length} heard <span lang="vi">đã nghe</span></p>
        <ul>${L.words.map((w) => `<li class="${heard.has(w.word) ? "is-heard" : ""}"><button type="button" class="seat" data-word="${esc(w.word)}" data-say="${esc(K.plain(w.say || w.word))}">
          <span class="pane${w.fit ? " fit" : ""}"><img src="${w.image}" alt=""></span><b>${esc(nice(w.word))}</b>${vi(w.vi)}<i class="tick" aria-hidden="true">${heard.has(w.word) ? "✓" : "▶"}</i></button>
          ${w.model ? `<p class="model">${say(w.model)}${vi(w.modelVi)}</p>` : ""}</li>`).join("")}</ul></section>
      ${L.chant ? chantBox(L.chant) : ""}
      ${L.id === "2" ? clockBox() : ""}
      ${L.timetable ? timetableBox(L.timetable) : ""}
      <section data-pea="grammar" class="tickets"><h3>${esc(nice(L.grammar.title))}${vi(L.grammar.titleVi)}</h3><div class="ticket-row">${steps.map((s, i) => ticket(L, s, i)).join("")}</div></section>
      ${L.oops ? `<aside class="watch"><span class="warn" aria-hidden="true">!</span><p><s>${esc(nice(L.oops.wrong))}</s> <b>${esc(nice(L.oops.right))}</b> ${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></aside>` : ""}
      <section data-pea="practice" class="practice"><h3>Your tickets, please${vi("Đến lượt em trả lời")}</h3><div id="quizHost">${ticketQuiz("practice", mine, Math.min(practiceAt, mine.length - 1))}</div></section>
      <p class="next-stop"><button type="button" class="go" data-go="${next}">${next.startsWith("lesson-") ? `Next stop: ${esc(nice(K.lesson(next.slice(7)).title))}` : "Drive to school"} →</button></p></section>`;
  }

  /* ---------- the big review: seat every passenger ---------- */
  const ITEMS = U.collect.items, RIDE = K.interleave(ALL.filter((q) => ["mc", "tf"].includes(q.mode))).slice(0, ITEMS.length);
  function busSeats() {
    const got = store.ticked("seats"), n = got.size, k = ITEMS.findIndex((_, i) => !got.has(String(i)));
    return `<div class="bus-ride" id="busRide"><p class="ride-board">${esc(K.fill(U.collect.board, { n, total: ITEMS.length }))}${vi(K.fill(U.collect.boardVi, { n, total: ITEMS.length }))}</p>
      <div class="bus-body"><ol class="bus-seats">${ITEMS.map((w, i) => `<li class="${got.has(String(i)) ? "is-in" : ""}"><img src="${w.image}" alt="${got.has(String(i)) ? esc(w.word) : "empty seat"}"><span>${got.has(String(i)) ? esc(nice(w.word)) : i + 1}</span></li>`).join("")}</ol><span class="wheel a"></span><span class="wheel b"></span></div>
      ${k < 0 ? `<p class="ride-done">${esc(U.collect.all)}${vi(U.collect.allVi)}</p><button type="button" class="go" data-reseat>${esc(U.collect.again)}${vi(U.collect.againVi)}</button>`
        : `<div class="ride-q" data-seat="${k}">${question(RIDE[k % RIDE.length])}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section data-pea="review" class="school"><header class="stop-head"><span class="octagon star" aria-hidden="true">★</span><div><p class="board">LAST STOP · SCHOOL</p><h2>Next stop: school!${vi("Trạm cuối: trường học!")}</h2>
      <p class="stop-sub">${esc(F.intro)}${vi(F.introVi)}</p></div><img class="stop-pic" src="${F.stop}" alt=""></header>
      ${busSeats()}
      <section class="summary"><h3>On every ticket${vi("Mẫu câu của từng trạm")}</h3><div class="ticket-row">${F.summary.map((s, i) => `<article class="mini-ticket"><b>Stop ${i + 1} · ${esc(nice(s.lesson))}</b>${vi(s.lessonVi)}
        <p>${say(s.cue)}${vi(s.cueVi)}</p><p>${say(s.reply)}${vi(s.replyVi)}</p><small>${esc(nice(s.key))}${vi(s.keyVi)}</small></article>`).join("")}</div></section>
      <details class="again"><summary>The story again${vi("Đọc lại truyện")}</summary>${storyBox(K.lesson("1").story)}</details>
      <details class="again"><summary>Every word${vi("Tất cả từ vựng")}</summary><ul class="all-words">${K.words().map((w) => `<li>${say(w.say || w.word, w.word)}${vi(w.vi)}</li>`).join("")}</ul></details></section>`;
  }
  const bankList = () => (filter === "all" ? ALL : ALL.filter((q) => q.lesson === filter));
  const renderBank = () => `<section data-pea="bank" class="office"><h2>Question kiosk${vi("Quầy câu hỏi: ngân hàng câu hỏi")}</h2>
    <label class="filter">Which stop? <span lang="vi">Trạm nào?</span> <select id="filter">${["all", ...K.lessons.map((L) => L.id), "mix"].map((id) => `<option value="${id}"${filter === id ? " selected" : ""}>${id === "all" ? `All stops · ${ALL.length}` : id === "mix" ? `Mixed · ${ALL.filter((q) => q.lesson === "mix").length}` : `Stop ${id} · ${nice(K.lesson(id).title)} · ${ALL.filter((q) => q.lesson === id).length}`}</option>`).join("")}</select></label>
    <div id="quizHost">${ticketQuiz("bank", bankList(), bankAt)}</div></section>`;
  const renderGames = () => `<section data-pea="games" class="playground"><h2>Schoolyard games${vi("Sân trường: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    current = VIEWS.includes(view) ? view : VIEWS[0]; practiceAt = 0;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = navHtml();
    const c = U.theme.colors;
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: c.deep, ink: c.ink, paper: c.paper, accent: c.accent1, accentEdge: "#c99700", cool: c.accent4, good: c.accent2, bad: "#c0392b", display: "Prompt", read: "Livvic" } });
    if (scroll) { $("#page").focus({ preventScroll: true }); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); }
  }

  /* ---------- grammar slides: a ticket that slides out of the machine ---------- */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => esc(nice(p.text))).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><div class="sl-top"><span class="sl-stop">Stop ${esc(v.lesson)} · ticket ${esc(sl.step)}</span><button type="button" data-deck="close" aria-label="Close">×</button></div>
      <div class="sl-body${pics.length ? "" : " no-pic"}">${pics.length ? `<div class="sl-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
      <div class="sl-text">${sl.top ? `<p class="sl-head">${esc(nice(sl.top))}</p>` : ""}
      ${sl.pair ? `<p class="sl-line pair"><span>${esc(nice(sl.pair[0]))}</span><span class="mk">${esc(sl.mark || "=")}</span><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
      ${sl.bad ? `<p class="sl-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
      ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
      ${sl.hot ? `<p class="sl-means"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means)}</span></p>` : ""}
      ${sl.ask ? `<p class="sl-head">Your turn${vi("Đến lượt em")}</p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" class="go" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
      ${!sl.hot && sl.vi ? `<p class="sl-vi" lang="vi">${esc(sl.vi)}</p>` : ""}</div></div>
      <p class="sl-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>‹ Back</button><button type="button" data-deck="say">Listen</button><span class="sl-dots">${v.at + 1} / ${v.total}</span><button type="button" data-deck="next">${v.last ? "Done ✓" : "Next ›"}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar tickets" });

  /* ---------- answering ---------- */
  function judge(el) {
    const box = el.closest("[data-q]"), q = ALL.find((x) => x.id === box.dataset.q), fb = box.querySelector(".feedback");
    if (box.dataset.done) return;
    const given = el.dataset.answer != null ? el.dataset.answer : box.querySelector("[data-type]") ? box.querySelector("[data-type]").value : [...box.querySelectorAll(".built button")].map((b) => b.textContent);
    if (!String(given).trim()) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, given), tries = Number(box.dataset.tries || 0) + 1; box.dataset.tries = tries;
    if (el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `✗ ${esc(nice(q.hint || "Try again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = "1";
    box.querySelectorAll("[data-answer]").forEach((b) => { b.disabled = true; if (K.judge(q, b.dataset.answer)) b.dataset.state = "right"; });
    K.say(K.spoken(q));
    if (ok) store.tick("done", q.id);
    const seat = box.closest("[data-seat]");
    if (seat) {
      if (ok) store.tick("seats", seat.dataset.seat);
      fb.innerHTML = `${ok ? `✓ ${esc(K.fill(U.collect.got, { word: ITEMS[seat.dataset.seat].word }))}${vi(K.fill(U.collect.gotVi, { vi: ITEMS[seat.dataset.seat].vi }))}` : `✗ ${esc(nice(q.answer))}`} <button type="button" class="go" data-ride>${ok ? "Drive on →" : "Try another"}</button>`;
      if (!ok) RIDE.push(RIDE.splice(Number(seat.dataset.seat) % RIDE.length, 1)[0]);
      return;
    }
    fb.innerHTML = ok ? `✓ Well done!${vi("Giỏi lắm!")}` : `✗ ${esc(nice(q.answer))}`;
  }
  function moveQuiz(d) {
    const bank = current === "bank";
    const list = bank ? bankList() : ALL.filter((q) => q.lesson === current.slice(7) && ["mc", "tf"].includes(q.mode));
    const at = Math.max(0, Math.min(list.length - 1, (bank ? bankAt : practiceAt) + d));
    if (bank) bankAt = at; else practiceAt = at;
    $("#quizHost").innerHTML = ticketQuiz(bank ? "bank" : "practice", list, at);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { store.tick("punched", `${d.slides}-${d.step}`); deck.open(d.slides, { step: d.step, from: t }); t.closest(".ticket").classList.add("is-punched"); return; }
    if (d.go) { show(d.go); if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${d.go}`); return; }
    if (d.word) { store.tick("heard", d.word); t.closest("li").classList.add("is-heard"); t.querySelector(".tick").textContent = "✓"; $("#nav").innerHTML = navHtml(); }
    if (d.clock) { clockAt = Number(d.clock); $("#clockBox").outerHTML = clockBox(); const b = $("#clockBox .say"); if (b) K.say(b.dataset.say); }
    if (d.step && !d.slides) moveQuiz(Number(d.step));
    if (d.tile != null) { const box = t.closest(".q"); box.querySelector(t.parentNode.classList.contains("built") ? ".tiles" : ".built").appendChild(t); }
    if (d.answer != null || d.check != null) judge(t);
    if (d.ride != null) $("#busRide").outerHTML = busSeats();
    if (d.reseat != null) { store.set("seats", []); $("#busRide").outerHTML = busSeats(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) judge(e.target.closest(".q").querySelector("[data-check]")); });
  document.addEventListener("change", (e) => { if (e.target.id === "filter") { filter = e.target.value; bankAt = 0; moveQuiz(0); } });

  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const first = typeof location === "undefined" ? "" : (location.hash || "").slice(1);
  show(VIEWS.includes(first) ? first : VIEWS[0], { scroll: VIEWS.includes(first) });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
