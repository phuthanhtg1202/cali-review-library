/* Look How We've Grown, Family and Friends 4 Starter: this unit's own design ("growchart").
   The first day of a new school year, when the class measures how much everyone has grown over the summer.
   The navigation is a wooden ruler lying across the top: four pencil height marks (one per lesson), each with a
   name tag, then the class photo (big review), the quiz cards (question bank) and recess (games); a red pencil
   points at the mark you are on, and a finished mark gets a star sticker.
   Words are height tags pinned to graph paper (tap to hear; a heard tag gets a star), each grammar step is a
   measuring card with a ruler edge that gets a pencil line when its step-by-step slides are opened, Lesson 2 has a
   clock the child sets, Lesson 3 Leo's timetable to tap, and in the big review every right answer grows the
   class sunflower one leaf up the height chart until it flowers at the top.
   Content comes from window.PEA_UNIT through window.PeaKit; the look is assets/css/growchart.css. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t) => (t ? ` <span lang="vi">${esc(nice(t))}</span>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const SPOT = { review: ["Class photo", "Ảnh cả lớp"], bank: ["Quiz cards", "Thẻ câu hỏi"], games: ["Recess", "Giờ ra chơi"] };
  const KIDS = ["Holly", "Max", "Amy", "Leo"];
  const ALL = K.questions({ shuffle: false });
  let current = VIEWS[0], filter = "all", bankAt = 0, practiceAt = 0, clockAt = 0;

  const say = (en, label = en, extra = "") => `<button type="button" class="say ${extra}" data-say="${esc(K.plain(en))}">${esc(nice(label))}</button>`;
  const pencil = `<svg class="pencil" viewBox="0 0 80 22" aria-hidden="true"><path d="M2 11 16 3h52v16H16z" fill="#c2410c" stroke="#241a2e" stroke-width="2.5" stroke-linejoin="round"/><path d="M2 11 16 3v16z" fill="#f5d8a8" stroke="#241a2e" stroke-width="2.5" stroke-linejoin="round"/><path d="M2 11l5-3v6z" fill="#241a2e"/><rect x="66" y="3" width="12" height="16" rx="3" fill="#ffc4d6" stroke="#241a2e" stroke-width="2.5"/><path d="M18 9h48" stroke="#ffd23f" stroke-width="3"/></svg>`;
  const flower = `<svg class="flower" viewBox="0 0 60 60" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<ellipse cx="30" cy="12" rx="7" ry="12" fill="#ffd23f" stroke="#241a2e" stroke-width="2" transform="rotate(${k * 36} 30 30)"/>`).join("")}<circle cx="30" cy="30" r="11" fill="#6b3b1f" stroke="#241a2e" stroke-width="2"/></svg>`;

  /* ---------- the landing: the class at the height chart, full screen ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag"><span class="tag-hole" aria-hidden="true"></span><span>Family and Friends 4 · Starter · a new school year</span></p>
        <h1><span>${esc(U.meta.titleWords[0])}</span><span class="hl">${esc(U.meta.titleWords[1])}</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="${VIEWS[0]}">${esc(H.start)} <span lang="vi">Cùng đo nào!</span></button>
      </div>
      <div class="landing-ruler" aria-hidden="true"></div>`;
  }

  /* ---------- the ruler: one pencil height mark per lesson, then the class photo, the quiz cards and recess ---------- */
  function navHtml() {
    const heard = store.ticked("heard");
    return `<ol class="ruler">${VIEWS.map((v, k) => {
      const L = v.startsWith("lesson-") && K.lesson(v.slice(7));
      const done = L && L.words.every((w) => heard.has(w.word));
      const name = L ? [`${KIDS[k] || "Mark"} · ${nice(L.title)}`, L.titleVi] : SPOT[v];
      return `<li class="${L ? "is-mark" : `is-${v}`}${v === current ? " is-here" : ""}${done ? " is-done" : ""}" style="--h:${L ? 34 + k * 16 : 22}%">
        <button type="button" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>
          <span class="notch" aria-hidden="true"><i></i></span>
          <span class="mark-tag"><b>${L ? `${L.id}` : v === "review" ? "✿" : v === "bank" ? "?" : "♪"}</b><span><strong>${esc(name[0])}</strong><small>${esc(nice(name[1] || ""))}</small></span></span>
        </button>${v === current ? pencil : ""}${done ? '<span class="sticker" aria-hidden="true">★</span>' : ""}</li>`; }).join("")}</ol>`;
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
  function cardQuiz(kind, list, at) {
    if (!list.length) return `<p>No questions here yet. <span lang="vi">Chưa có câu hỏi.</span></p>`;
    return `<div class="quiz" data-kind="${kind}"><p class="quiz-count"><span>Card ${at + 1} / ${list.length}</span>
      <button type="button" data-step="-1" aria-label="Previous question"${at ? "" : " disabled"}>‹</button><button type="button" data-step="1" aria-label="Next question"${at + 1 < list.length ? "" : " disabled"}>›</button></p>${question(list[at])}</div>`;
  }

  /* ---------- grammar: the general structure as chips, the arrows, the measuring card ---------- */
  const SLOT = /^(adjective|place|past verb|verb|verb \+ s|time|number|subject|day|month|order word|name|the rest|family word)s?$/i;
  const ROLE = [[/^(what|where|who|when|what time|when’s|what’s)\b/i, "ask"], [/^(is|are|am|was|were|do|does|did|have|has)$/i, "be"], [/^(i|you|he|she|it|we|they|it’s|my|your)$/i, "who"]];
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="answer">→</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, ""), alts = bare.split(/\s*\/\s*/);
      const r = (ROLE.find(([re]) => alts.every((x) => re.test(x))) || [0, ""])[1];
      return `<span class="chip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`; }).join('<span class="plus">+</span>'))).join("")}</p>`).join("");
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  function measureCard(L, s, i) {
    const lined = store.ticked("measured").has(`${L.id}-${i + 1}`), pics = s.images || [s.image];
    return `<article class="mcard${lined ? " is-lined" : ""}">
      <div class="mcard-edge" aria-hidden="true"><b>${L.id}.${i + 1}</b></div>
      <div class="mcard-main">
        <p class="mcard-step">${esc(nice(s.step || ""))}</p>
        <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
        <div class="mcard-pics${s.fit ? " fit" : ""}">${pics.filter(Boolean).map((p) => `<img src="${p}" alt="">`).join("")}</div>
        <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
        <p class="mcard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
        <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${say(en)}${vi(v)}</li>`).join("")}</ul>
        <button type="button" class="measure" data-slides="${L.id}" data-step="${i + 1}">${lined ? "Measure again" : "Measure it step by step"} ▶${vi("Xem từng bước")}</button>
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
    return `<section data-pea="story" class="story"><h3>${esc(nice(st.title))}${vi(st.titleVi)}</h3><div class="snaps">${st.panels.map((p, k) => `<figure><span class="snap-num">${k + 1}</span><img src="${p.image}" alt="${esc(p.alt)}">
      <figcaption>${p.lines.map(([who, en, v]) => `<p class="${(st.right || []).includes(who) ? "right" : ""}"><b>${esc(who)}</b>${say(en)}${vi(v)}</p>`).join("")}</figcaption></figure>`).join("")}</div></section>`;
  }

  /* ---------- a lesson: one height mark ---------- */
  function renderLesson(L) {
    const heard = store.ticked("heard"), steps = L.grammar.steps, mine = ALL.filter((q) => q.lesson === L.id && ["mc", "tf"].includes(q.mode));
    const next = VIEWS[VIEWS.indexOf(`lesson-${L.id}`) + 1];
    return `<section data-pea="lesson" class="mark" aria-labelledby="h${L.id}">
      <header class="mark-head"><span class="big-mark" aria-hidden="true"><b>${L.id}</b><small>${esc(KIDS[Number(L.id) - 1] || "")}</small></span><div><p class="date-line">Mark ${L.id} · Student Book page ${L.page}</p>
        <h2 id="h${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="mark-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <img class="mark-pic" src="${L.stop}" alt=""></header>
      ${L.story ? storyBox(L.story) : ""}
      <section data-pea="vocab" class="tags"><h3>Height tags: tap to hear${vi("Chạm vào từng thẻ để nghe")}</h3>
        <p class="tag-count">${L.words.filter((w) => heard.has(w.word)).length} / ${L.words.length} heard <span lang="vi">đã nghe</span></p>
        <ul>${L.words.map((w) => `<li class="${heard.has(w.word) ? "is-heard" : ""}"><button type="button" class="htag" data-word="${esc(w.word)}" data-say="${esc(K.plain(w.say || w.word))}">
          <span class="tape" aria-hidden="true"></span><span class="frame${w.fit ? " fit" : ""}"><img src="${w.image}" alt=""></span><b>${esc(nice(w.word))}</b>${vi(w.vi)}<i class="tick" aria-hidden="true">${heard.has(w.word) ? "★" : "▶"}</i></button>
          ${w.model ? `<p class="model">${say(w.model)}${vi(w.modelVi)}</p>` : ""}</li>`).join("")}</ul></section>
      ${L.chant ? chantBox(L.chant) : ""}
      ${L.id === "2" ? clockBox() : ""}
      ${L.timetable ? timetableBox(L.timetable) : ""}
      <section data-pea="grammar" class="cards"><h3>${esc(nice(L.grammar.title))}${vi(L.grammar.titleVi)}</h3><div class="card-row">${steps.map((s, i) => measureCard(L, s, i)).join("")}</div></section>
      ${L.oops ? `<aside class="watch"><span class="warn" aria-hidden="true">!</span><p><s>${esc(nice(L.oops.wrong))}</s> <b>${esc(nice(L.oops.right))}</b> ${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></aside>` : ""}
      <section data-pea="practice" class="practice"><h3>Measure up${vi("Đến lượt em trả lời")}</h3><div id="quizHost">${cardQuiz("practice", mine, Math.min(practiceAt, mine.length - 1))}</div></section>
      <p class="next-mark"><button type="button" class="go" data-go="${next}">${next.startsWith("lesson-") ? `Next mark: ${esc(nice(K.lesson(next.slice(7)).title))}` : "Take the class photo"} →</button></p></section>`;
  }

  /* ---------- the big review: grow the class sunflower up the height chart ---------- */
  const ITEMS = U.collect.items, ROUND = K.interleave(ALL.filter((q) => ["mc", "tf"].includes(q.mode))).slice(0, ITEMS.length);
  function sunflower() {
    const got = store.ticked("grown"), n = got.size, k = ITEMS.findIndex((_, i) => !got.has(String(i)));
    return `<div class="grow" id="grow"><p class="grow-board">${esc(K.fill(U.collect.board, { n, total: ITEMS.length }))}${vi(K.fill(U.collect.boardVi, { n, total: ITEMS.length }))}</p>
      <div class="chart"><ol class="chart-scale" aria-hidden="true">${[150, 140, 130, 120, 110, 100].map((c) => `<li>${c}</li>`).join("")}</ol>
        <div class="stalk" style="--grown:${n / ITEMS.length}">${k < 0 ? flower : ""}<ol class="leaves">${ITEMS.map((w, i) => `<li class="${got.has(String(i)) ? "is-grown" : ""} ${i % 2 ? "r" : "l"}"><img src="${w.image}" alt="${got.has(String(i)) ? esc(w.word) : "a leaf still to grow"}"><span>${got.has(String(i)) ? esc(nice(w.word)) : i + 1}</span></li>`).join("")}</ol></div></div>
      ${k < 0 ? `<p class="grow-done">${esc(U.collect.all)}${vi(U.collect.allVi)}</p><button type="button" class="go" data-regrow>${esc(U.collect.again)}${vi(U.collect.againVi)}</button>`
        : `<div class="grow-q" data-leaf="${k}">${question(ROUND[k % ROUND.length])}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section data-pea="review" class="photo-day"><header class="mark-head"><span class="big-mark star" aria-hidden="true"><b>✿</b><small>Class 4</small></span><div><p class="date-line">The top of the chart · class photo</p><h2>Look how we've grown!${vi("Nhìn xem bọn mình lớn thế nào!")}</h2>
      <p class="mark-sub">${esc(F.intro)}${vi(F.introVi)}</p></div><img class="mark-pic" src="${F.stop}" alt=""></header>
      ${sunflower()}
      <section class="summary"><h3>On every measuring card${vi("Mẫu câu của từng vạch")}</h3><div class="card-row">${F.summary.map((s, i) => `<article class="mini-card"><b>Mark ${i + 1} · ${esc(nice(s.lesson))}</b>${vi(s.lessonVi)}
        <p>${say(s.cue)}${vi(s.cueVi)}</p><p>${say(s.reply)}${vi(s.replyVi)}</p><small>${esc(nice(s.key))}${vi(s.keyVi)}</small></article>`).join("")}</div></section>
      <details class="again"><summary>The story again${vi("Đọc lại truyện")}</summary>${storyBox(K.lesson("1").story)}</details>
      <details class="again"><summary>Every word${vi("Tất cả từ vựng")}</summary><ul class="all-words">${K.words().map((w) => `<li>${say(w.say || w.word, w.word)}${vi(w.vi)}</li>`).join("")}</ul></details></section>`;
  }
  const bankList = () => (filter === "all" ? ALL : ALL.filter((q) => q.lesson === filter));
  const renderBank = () => `<section data-pea="bank" class="quizbox"><h2>Quiz cards${vi("Thẻ câu hỏi: ngân hàng câu hỏi")}</h2>
    <label class="filter">Which mark? <span lang="vi">Vạch nào?</span> <select id="filter">${["all", ...K.lessons.map((L) => L.id), "mix"].map((id) => `<option value="${id}"${filter === id ? " selected" : ""}>${id === "all" ? `All marks · ${ALL.length}` : id === "mix" ? `Mixed · ${ALL.filter((q) => q.lesson === "mix").length}` : `Mark ${id} · ${nice(K.lesson(id).title)} · ${ALL.filter((q) => q.lesson === id).length}`}</option>`).join("")}</select></label>
    <div id="quizHost">${cardQuiz("bank", bankList(), bankAt)}</div></section>`;
  const renderGames = () => `<section data-pea="games" class="recess"><h2>Recess games${vi("Giờ ra chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: c.deep, ink: c.ink, paper: c.paper, accent: c.accent1, accentEdge: "#b8920a", cool: c.accent4, good: c.accent2, bad: "#c0392b", display: "Mitr", read: "Plus Jakarta Sans" } });
    if (scroll) { $("#page").focus({ preventScroll: true }); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); }
  }

  /* ---------- grammar slides: a page of the class measuring notebook ---------- */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => esc(nice(p.text))).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><div class="sl-top"><span class="sl-where">Mark ${esc(v.lesson)} · card ${esc(sl.step)}</span><button type="button" data-deck="close" aria-label="Close">×</button></div>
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
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Measuring cards" });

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
    const leaf = box.closest("[data-leaf]");
    if (leaf) {
      if (ok) store.tick("grown", leaf.dataset.leaf);
      fb.innerHTML = `${ok ? `✓ ${esc(K.fill(U.collect.got, { word: ITEMS[leaf.dataset.leaf].word }))}${vi(K.fill(U.collect.gotVi, { vi: ITEMS[leaf.dataset.leaf].vi }))}` : `✗ ${esc(nice(q.answer))}`} <button type="button" class="go" data-grow>${ok ? "Grow on →" : "Try another"}</button>`;
      if (!ok) ROUND.push(ROUND.splice(Number(leaf.dataset.leaf) % ROUND.length, 1)[0]);
      return;
    }
    fb.innerHTML = ok ? `✓ Well done!${vi("Giỏi lắm!")}` : `✗ ${esc(nice(q.answer))}`;
  }
  function moveQuiz(d) {
    const bank = current === "bank";
    const list = bank ? bankList() : ALL.filter((q) => q.lesson === current.slice(7) && ["mc", "tf"].includes(q.mode));
    const at = Math.max(0, Math.min(list.length - 1, (bank ? bankAt : practiceAt) + d));
    if (bank) bankAt = at; else practiceAt = at;
    $("#quizHost").innerHTML = cardQuiz(bank ? "bank" : "practice", list, at);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { store.tick("measured", `${d.slides}-${d.step}`); deck.open(d.slides, { step: d.step, from: t }); t.closest(".mcard").classList.add("is-lined"); return; }
    if (d.go) { show(d.go); if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${d.go}`); return; }
    if (d.word) { store.tick("heard", d.word); t.closest("li").classList.add("is-heard"); t.querySelector(".tick").textContent = "★"; $("#nav").innerHTML = navHtml(); }
    if (d.clock) { clockAt = Number(d.clock); $("#clockBox").outerHTML = clockBox(); const b = $("#clockBox .say"); if (b) K.say(b.dataset.say); }
    if (d.step && !d.slides) moveQuiz(Number(d.step));
    if (d.tile != null) { const box = t.closest(".q"); box.querySelector(t.parentNode.classList.contains("built") ? ".tiles" : ".built").appendChild(t); }
    if (d.answer != null || d.check != null) judge(t);
    if (d.grow != null) $("#grow").outerHTML = sunflower();
    if (d.regrow != null) { store.set("grown", []); $("#grow").outerHTML = sunflower(); }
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
