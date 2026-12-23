/* Holly’s Teddy Hospital, Family and Friends 4 Unit 12: this unit's own screens.
   Max is ill in bed, so Holly turns his room into a teddy hospital. Each lesson is a bed on the ward (a patient chart
   on a clipboard), word cards are toy patients that get a plaster once heard, the should / shouldn't builder is a
   prescription pad, and the big review heals twelve teddies one by one. Content comes from window.PEA_UNIT through
   window.PeaKit; this file keeps the PeaPage contract (references/kit.md). */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t) => (t ? ` <span lang="vi">${esc(nice(t))}</span>` : "");
  const say = (t, label) => `<button type="button" class="hear" data-say="${esc(K.plain(t))}" aria-label="Listen: ${esc(K.plain(t))}">${label || "▶"}</button>`;
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const PLACES = { review: ["Get-well ward", "Phòng hồi phục"], bank: ["Chart rack", "Kệ hồ sơ"], games: ["Playroom", "Phòng chơi"] };
  let current = VIEWS[0];

  /* sentence blocks: each role a coloured plaster strip */
  const blocks = (src) => K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`));
  const steps = (L) => (Array.isArray(L.grammar) ? L.grammar : L.grammar?.steps || []);
  const heard = () => K.store.ticked("heard");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero || {}, G = U.guide || {};
    const [a, b] = U.meta.titleWords || [U.meta.title, ""];
    return `<img class="land-pic" src="${H.image}" alt="${esc(H.alt || "")}" style="object-position:${H.focus || "50% 50%"}">
      <div class="land-scrim" aria-hidden="true"></div>
      <div class="land-text">
        <p class="land-kicker">Holly’s${vi("Của Holly")}</p>
        <h1><span>${esc(a)}</span> <span class="l2">${esc(b)}</span></h1>
        <p class="land-line">${esc(nice(H.line || ""))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="${VIEWS[0]}">${esc(H.start || "Start")} <span lang="vi">Vào bệnh viện</span></button>
      </div>
      ${G.image ? `<img class="land-guide" src="${G.image}" alt="${esc(G.alt || "")}">` : ""}`;
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    let body;
    if (p.choices) body = `<div class="ans">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.tiles) body = `<p class="built" data-built aria-live="polite"></p><div class="ans tiles">${p.tiles.map((t, i) => `<button type="button" data-tile="${esc(t)}" data-i="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <p class="q-tools"><button type="button" data-check-tiles>Check${vi("Kiểm tra")}</button> <button type="button" data-clear>Clear${vi("Xóa")}</button></p>`;
    else body = `<p class="type"><input type="text" autocomplete="off" aria-label="Your answer" data-type> <button type="button" data-check-type>Check${vi("Kiểm tra")}</button></p>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img src="${q.image}" alt="">` : ""}
      <div class="q-main"><p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<details class="q-pass"><summary>Read the text${vi("Đọc bài")}</summary><p>${esc(nice(q.passage))}</p></details>` : ""}${body}
      <p class="fb" aria-live="polite"></p></div></div>`;
  }

  /* ---------- a lesson: one bed on the ward, its patient chart ---------- */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const chips = (formula) => `<p class="formula">${String(formula || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? `<span class="f-to">→</span>` : part.split(" + ").map((c) => `<span class="chip">${esc(nice(c))}</span>`).join(`<span class="f-plus">+</span>`))).join("")}</p>`;

  function vocab(L) {
    const h = heard();
    return `<section class="sec vocab" data-pea="vocab" aria-labelledby="v-${L.id}"><header class="sec-head"><h3 id="v-${L.id}">Toy patients${vi("Các bệnh nhân gấu bông")}</h3>
      <p class="tally"><span data-tally="${L.id}">${L.words.filter((w) => h.has(w.word)).length}</span> / ${L.words.length} plasters${vi("miếng băng")}</p></header>
      <p class="how">Tap a patient to hear the word. A plaster means you heard it.${vi("Chạm vào bệnh nhân để nghe từ. Có băng dán nghĩa là em đã nghe.")}</p>
      <ul class="patients" style="--cols:${L.cols || 3}">${L.words.map((w) => `<li><button type="button" class="patient${h.has(w.word) ? " is-heard" : ""}" data-word="${esc(w.word)}" data-say="${esc(K.plain(w.say || w.word))}">
        <span class="p-pic"><img src="${w.image}" alt=""></span><span class="plaster" aria-hidden="true"></span>
        <b>${esc(nice(w.word))}</b>${vi(w.vi)}${w.model ? `<small>${esc(nice(w.model))}</small>` : ""}</button></li>`).join("")}</ul></section>`;
  }
  function storySec(L) {
    const S = L.story; if (!S) return "";
    return `<section class="sec story" data-pea="story" aria-labelledby="s-${L.id}"><header class="sec-head"><h3 id="s-${L.id}">${esc(nice(S.title))}${vi(S.titleVi)}</h3>
      <button type="button" class="hear wide" data-say-story="${L.id}">Hear the whole story${vi("Nghe cả câu chuyện")}</button></header>
      <ol class="panels">${S.panels.map((p, i) => `<li><figure><span class="pn">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}"><figcaption>${p.lines.map(([who, en, v]) => `<p class="${(S.right || []).includes(who) ? "r" : "l"}"><b>${esc(who)}</b> <button type="button" class="line" data-say="${esc(K.plain(en))}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol></section>`;
  }
  function grammarSec(L) {
    const st = steps(L); if (!st.length) return "";
    const talk = L.grammar?.kind === "talk", hasSl = K.slides.of(L.id).length;
    return `<section class="sec grammar" data-pea="grammar" aria-labelledby="g-${L.id}"><header class="sec-head"><h3 id="g-${L.id}">${esc(nice(L.grammar?.title || (talk ? "Useful language" : "Grammar")))}${vi(L.grammar?.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"))}</h3></header>
      <ol class="notes">${st.map((s, i) => `<li class="note"><p class="n-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
        <div class="n-pics">${(s.images || [s.image]).filter(Boolean).slice(0, 3).map((p) => `<img src="${p}" alt="">`).join("")}</div>
        <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
        <p class="gen">General structure${vi("Cấu trúc chung")}</p>${chips(s.formula)}${arrows(s.arrows)}
        <p class="why">${esc(nice(s.en || ""))}${vi(s.vi)}</p>
        <ul class="ex">${(s.examples || []).map(([en, v]) => `<li>${say(en)} <span>${esc(nice(en))}</span>${vi(v)}</li>`).join("")}</ul>
        ${hasSl ? `<button type="button" class="steps-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</li>`).join("")}</ol>
      ${L.oops ? `<div class="oops">${L.oops.wrong ? `<p class="bad"><s>${esc(nice(L.oops.wrong))}</s></p>` : ""}<p class="good">${say(L.oops.right)} ${esc(nice(L.oops.right))}</p><p>${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></div>` : ""}</section>`;
  }
  /* the prescription pad: pick, then the patient's line and the doctor's advice */
  function builderSec(L) {
    const B = L.builder; if (!B) return "";
    const pick = K.store.get(`pick-${L.id}`, B.pickers.map(() => 0));
    const row = K.row(B, pick) || B.rows[0];
    return `<section class="sec pad" aria-labelledby="b-${L.id}"><header class="sec-head"><h3 id="b-${L.id}">Prescription pad${vi("Đơn thuốc")}</h3></header>
      <p class="how">${esc(nice(B.how || ""))}${vi(B.howVi)}</p>
      <div class="pad-grid"><div class="pickers">${B.pickers.map((pk, i) => `<fieldset><legend>${esc(nice(pk.label))}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) => `<button type="button" class="pick${pick[i] === j ? " on" : ""}" aria-pressed="${pick[i] === j}" data-pick="${L.id}" data-pi="${i}" data-pj="${j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("")}</div>
      <div class="rx" data-rx="${L.id}">${rx(B, row)}</div></div>
      ${B.legend ? `<ul class="legend">${B.legend.map(([r, t]) => `<li><span class="r-${r}">${esc(t)}</span></li>`).join("")}</ul>` : ""}</section>`;
  }
  function rx(B, row) {
    return `<img src="${row.image || ""}" alt=""><p class="rx-who">${esc(nice(B.askLabel || "Ask"))}${vi(B.askLabelVi)}</p>
      <p class="rx-line"><button type="button" data-say="${esc(K.sentence(row.q))}">${blocks(row.q)}</button>${vi(row.qVi)}</p>
      ${row.a ? `<p class="rx-who">${esc(nice(B.answerLabel || "Answer"))}${vi(B.answerLabelVi)}</p><p class="rx-line ans-line"><button type="button" data-say="${esc(K.sentence(row.a))}">${blocks(row.a)}</button>${vi(row.aVi)}</p>` : ""}`;
  }
  /* the book's own parts on the page: song, sounds, leaflet, listening, writing */
  function bookSec(L) {
    let h = "";
    if (L.song) h += `<section class="sec song"><header class="sec-head"><h3>Song: ${esc(nice(L.song.title))}${vi(L.song.titleVi)}</h3></header>
      <p>${esc(nice(L.song.note))}${vi(L.song.noteVi)}</p><p class="listen-for">Listen for${vi("Lắng nghe")}: ${(L.song.listenFor || []).map((x) => `<button type="button" class="tag" data-say="${esc(K.plain(x))}">${esc(nice(x))}</button>`).join(" ")}</p><p class="page-ref">Student Book page ${L.song.page}${vi(`Sách học sinh trang ${L.song.page}`)}</p></section>`;
    if (L.phonics) h += `<section class="sec sounds"><header class="sec-head"><h3>Sounds: le and al${vi("Âm: le và al")}</h3></header>
      <div class="jars">${L.phonics.sets.map(([end, list]) => `<div class="jar"><b class="end">-${end}</b>${list.split(" ").map((x) => `<button type="button" class="tag" data-say="${x}">${esc(x.slice(0, -2))}<u>${end}</u></button>`).join("")}</div>`).join("")}</div>
      <ul class="ex">${L.phonics.lines.map(([en, v]) => `<li>${say(en)} <span>${esc(nice(en))}</span>${vi(v)}</li>`).join("")}</ul><p class="src">${esc(L.phonics.source)}${vi(L.phonics.sourceVi)}</p></section>`;
    if (L.reading) {
      const R = L.reading;
      h += `<section class="sec leaflet" aria-labelledby="r-${L.id}"><header class="sec-head"><h3 id="r-${L.id}">${esc(nice(R.title))}${vi(R.titleVi)}</h3>${say([R.intro[0], ...R.paras.map((p) => p.en)].join(" "), `Hear it all${vi("Nghe cả bài")}`)}</header>
        <div class="fold">${R.image ? `<img class="nurse" src="${R.image}" alt="The school nurse holding the leaflet">` : ""}<p class="intro">${esc(nice(R.intro[0]))}${vi(R.intro[1])}</p><ol class="tips">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><div><b>${esc(p.name)}</b> ${say(p.en)}<p>${esc(nice(p.en))}</p>${vi(p.vi)}</div></li>`).join("")}</ol></div><p class="src">${esc(R.source)}${vi(R.sourceVi)}</p></section>`;
    }
    if (L.listen) h += `<section class="sec radio"><header class="sec-head"><h3>Listen: What exercise do you do?${vi("Nghe: Bạn tập môn thể dục gì?")}</h3></header>
      <ul class="callers">${L.listen.map((p) => `<li><img src="${p.image}" alt=""><b>${esc(p.who)}</b><button type="button" class="hear wide" data-say="${esc(K.plain(p.line))}">Hear ${esc(p.who)}${vi(`Nghe ${p.vi}`)}</button><details><summary>What does ${p.he.toLowerCase()} say?${vi("Bạn ấy nói gì?")}</summary><p>${esc(nice(p.line))}</p>${vi(p.lineVi)}</details></li>`).join("")}</ul></section>`;
    if (L.writing) h += `<section class="sec writing"><header class="sec-head"><h3>Write: ${esc(nice(L.writing.title))}${vi(L.writing.titleVi)}</h3></header>
      <p class="how">Join the two notes with because or so.${vi("Nối hai ghi chú bằng because hoặc so.")}</p>
      <ol class="memos">${L.writing.notes.map((n, i) => `<li data-memo="${i}"><img src="${n.image}" alt=""><p class="m-notes"><span>${esc(nice(n.a))}</span><span>${esc(nice(n.b))}</span></p>
        <p class="m-pick"><button type="button" data-join="because">because</button><button type="button" data-join="so">so</button></p><p class="m-out" aria-live="polite"></p></li>`).join("")}</ol><p class="src">${esc(L.writing.source)}${vi(L.writing.sourceVi)}</p></section>`;
    return h;
  }
  const joined = (n) => (n.join === "so" ? `${n.a}, so ${n.b}.` : `${n.a} because ${n.b}.`);

  function renderLesson(L) {
    const n = K.lessons.indexOf(L) + 1;
    return `<section class="chart" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="chart-head"><span class="clip" aria-hidden="true"></span><p class="bed-no">Bed ${n}${vi(`Giường ${n}`)} · Student Book page ${L.page}</p>
        <h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="sub">${esc(nice(L.sub || ""))}${vi(L.subVi)}</p>
        ${L.stop ? `<img class="chart-pic" src="${L.stop}" alt="">` : ""}</header>
      ${vocab(L)}${storySec(L)}${grammarSec(L)}${builderSec(L)}${bookSec(L)}
      <section class="sec practice" data-pea="practice" aria-labelledby="p-${L.id}"><header class="sec-head"><h3 id="p-${L.id}">Check-up${vi("Khám lại")}</h3></header>
        ${K.passage(L.id)}${K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 4 }).map(question).join("")}</section>
      ${n < K.lessons.length ? `<p class="next"><button type="button" class="go" data-go="${VIEWS[n]}">Next bed${vi("Giường tiếp theo")} →</button></p>` : `<p class="next"><button type="button" class="go" data-go="review">To the get-well ward${vi("Đến phòng hồi phục")} →</button></p>`}
    </section>`;
  }

  /* ---------- the big review: twelve teddies to make well ---------- */
  const items = () => (U.collect?.items || []).slice(0, 12);
  const healed = () => K.store.ticked("healed");
  let pool = null;
  function nextQ() {
    if (!pool) pool = K.interleave(K.questions({ shuffle: true }).filter((q) => q.mode === "mc" || q.mode === "tf" || q.mode === "blank"));
    return pool.shift() || null;
  }
  function wardHTML() {
    const H = healed(), C = U.collect, its = items(), done = its.filter((x) => H.has(x.word)).length;
    return `<p class="board">${esc(K.fill(C.board, { n: done, total: its.length }))}${vi(K.fill(C.boardVi, { n: done, total: its.length }))}</p>
      <ol class="beds">${its.map((x) => `<li class="bedcell${H.has(x.word) ? " is-well" : ""}"><span class="b-pic"><img src="${x.image}" alt=""></span><span class="plaster" aria-hidden="true"></span><b>${esc(nice(x.word))}</b>${vi(x.vi)}</li>`).join("")}</ol>`;
  }
  function renderReview() {
    const F = U.final, C = U.collect, its = items(), all = its.every((x) => healed().has(x.word));
    return `<section class="ward" data-pea="review" aria-labelledby="h-review">
      <header class="ward-head"><h2 id="h-review">${esc(PLACES.review[0])}${vi(PLACES.review[1])}</h2><p>${esc(nice(F.intro))}${vi(F.introVi)}</p></header>
      <div class="ward-room" data-ward>${wardHTML()}</div>
      <div class="ward-q" data-ward-q aria-live="polite">${all ? wardDone() : `<p class="how">${esc(C.how)}${vi(C.howVi)}</p>${(() => { const q = nextQ(); return q ? question(q) : ""; })()}`}</div>
      <section class="sec recap"><header class="sec-head"><h3>Every bed in one look${vi("Tóm tắt từng giường")}</h3></header>
        <ol class="recap-list">${F.summary.map((s, i) => `<li><p class="bed-no">Bed ${i + 1} · ${esc(nice(s.lesson))}${vi(s.lessonVi)}</p><p>${say(s.cue)} ${esc(nice(s.cue))}${vi(s.cueVi)}</p>${s.reply ? `<p class="reply">${say(s.reply)} ${esc(nice(s.reply))}${vi(s.replyVi)}</p>` : ""}<p class="key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol></section>
      ${(F.stories || []).map((S) => `<section class="sec"><header class="sec-head"><h3>${esc(nice(S.title))}${vi(S.titleVi)}</h3></header><ul class="ex">${S.lines.map(([w, en, v]) => `<li><b>${esc(w)}:</b> ${say(en)} <span>${esc(nice(en))}</span>${vi(v)}</li>`).join("")}</ul></section>`).join("")}
    </section>`;
  }
  const wardDone = () => `<div class="well-done"><p class="cheer">${esc(U.collect.all)}${vi(U.collect.allVi)}</p><button type="button" class="go" data-ward-again>${esc(U.collect.again)}${vi(U.collect.againVi)}</button></div>`;

  /* ---------- the chart rack (question bank) and the playroom (games) ---------- */
  let bankLesson = "all";
  function renderBank() {
    const list = K.questions({ lesson: bankLesson, shuffle: false });
    return `<section class="rack" data-pea="bank" aria-labelledby="h-bank"><header class="ward-head"><h2 id="h-bank">${esc(PLACES.bank[0])}${vi(PLACES.bank[1])}</h2>
      <details class="rack-filter"><summary>Which bed? <span lang="vi">Giường nào?</span> <b>${bankLesson === "all" ? "All" : `Bed ${bankLesson}`}</b></summary>
      <p>${["all", ...K.lessons.map((L) => L.id), "mix"].map((id) => `<button type="button" data-bank="${id}" aria-pressed="${bankLesson === id}">${id === "all" ? "All" : id === "mix" ? "Mixed" : `Bed ${id}`}</button>`).join("")}</p></details></header>
      <div class="rack-list">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section class="play" data-pea="games" aria-labelledby="h-games"><header class="ward-head"><h2 id="h-games">${esc(PLACES.games[0])}${vi(PLACES.games[1])}</h2></header><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(view.replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function navHTML() {
    return `<ol class="bedrow">${K.lessons.map((L, i) => `<li><button type="button" class="bed" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
      <span class="bed-pic"><img src="${L.stop || L.words[0]?.image}" alt=""></span><span class="blanket"><b>${i + 1}</b><span>${esc(nice(L.title))}</span></span></button></li>`).join("")}
      ${["review", "bank", "games"].map((v) => `<li><button type="button" class="bed room room-${v}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="blanket"><b>${v === "review" ? "+" : v === "bank" ? "≡" : "★"}</b><span>${esc(PLACES[v][0])}</span></span></button></li>`).join("")}</ol>`;
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    const page = $("#page");
    page.innerHTML = render(current);
    $("#nav").innerHTML = navHTML();
    if (current === "games") {
      const C = U.theme.colors;
      K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, accent: C.accent1, accentEdge: C.accent2, good: "#2f8a4a", bad: C.accent2, cool: C.accent4, display: "'Baloo Thambi 2', sans-serif", read: "Nunito, sans-serif" } });
    }
    if (current.startsWith("lesson-")) K.store.set("last", current);
    if (scroll && page.focus) page.focus({ preventScroll: true });
  }

  /* ---------- grammar slides: a patient chart on a clipboard, a thermometer that rises with each slide ---------- */
  const line = (src, sl = {}, cls = "") => `<p class="sl-line ${cls}">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), pct = Math.round(((v.at + 1) / v.total) * 100);
    return `<div class="sl" data-dir="${v.dir || ""}"><header class="sl-top"><span class="clip" aria-hidden="true"></span><p>${esc(nice(v.L?.title || ""))} · Step ${sl.step}</p>
        <button type="button" class="sl-x" data-deck="close" aria-label="Close">×</button></header>
      <div class="sl-body">${pics.length ? `<div class="sl-pics n${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sl-words">${sl.top ? `<p class="sl-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="sl-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="sl-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}, sl.bad ? "fix" : "") : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="sl-means"><b>${esc(nice(sl.piece))}</b>${vi(sl.means)}</p>` : ""}
        ${sl.ask ? `<p class="sl-turn">Your turn${vi("Đến lượt em")}</p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a, {}, "answer")}${vi(sl.aVi)}` : `<button type="button" class="reveal" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
        ${!sl.hot && sl.vi ? `<p class="sl-vi" lang="vi">${esc(nice(sl.vi))}</p>` : ""}</div></div>
      <footer class="sl-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>← Back</button><button type="button" data-deck="say">Listen${vi("Nghe")}</button>
        <span class="thermo" role="img" aria-label="Slide ${v.at + 1} of ${v.total}"><span style="width:${pct}%"></span></span><span class="sl-count">${v.at + 1} / ${v.total}</span>
        <button type="button" class="sl-next" data-deck="next">${v.last ? "Done" : "Next →"}</button></footer></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar slides" });

  /* ---------- answering ---------- */
  const tries = new WeakMap();
  function answer(box, given) {
    const q = K.questions({ shuffle: false }).find((x) => x.id === box.dataset.q); if (!q) return;
    const ok = K.judge(q, given), fb = $(".fb", box), n = (tries.get(box) || 0) + 1;
    tries.set(box, n);
    box.classList.toggle("is-right", ok);
    if (ok) {
      fb.innerHTML = `Well done, doctor!${vi("Giỏi lắm, bác sĩ!")}`;
      box.querySelectorAll("button[data-answer],button[data-tile]").forEach((b) => (b.disabled = true));
      K.say(K.spoken(q));
      if (box.closest("[data-ward-q]")) healNext(box);
    } else {
      fb.innerHTML = n === 1 ? `${esc(nice(q.hint || "Not yet. Try again."))}${vi("Chưa đúng. Thử lại nhé.")}` : `The answer: <b>${esc(nice(q.answer))}</b>${vi("Đáp án")}`;
    }
    return ok;
  }
  function healNext(box) {
    const H = healed(), x = items().find((it) => !H.has(it.word));
    if (x) K.store.tick("healed", x.word);
    const room = $("[data-ward]"); if (room) room.innerHTML = wardHTML();
    setTimeout(() => {
      const zone = $("[data-ward-q]"); if (!zone) return;
      const left = items().some((it) => !healed().has(it.word));
      if (!left) { zone.innerHTML = wardDone(); K.say(U.collect.all); return; }
      const q = nextQ(); zone.innerHTML = `<p class="how">${esc(K.fill(U.collect.got, { word: x?.word || "", vi: x?.vi || "" }))}${vi(K.fill(U.collect.gotVi, { word: x?.word || "", vi: x?.vi || "" }))}</p>${q ? question(q) : ""}`;
    }, K.still() ? 300 : 1100);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    if (t.dataset.slides) { deck.open(t.dataset.slides, { step: t.dataset.step, from: t }); return; }
    if (t.dataset.go) { show(t.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" }); return; }
    if (t.dataset.word) {
      const n = K.store.tick("heard", t.dataset.word); t.classList.add("is-heard");
      const L = K.lessons.find((x) => x.words.some((w) => w.word === t.dataset.word)), tal = L && $(`[data-tally="${L.id}"]`);
      if (tal) tal.textContent = L.words.filter((w) => heard().has(w.word)).length;
      return n;
    }
    if (t.dataset.sayStory) { const L = K.lesson(t.dataset.sayStory); K.say(L.story.panels.flatMap((p) => p.lines.map((l) => l[1]))); return; }
    if (t.dataset.pick) {
      const L = K.lesson(t.dataset.pick), B = L.builder, pick = K.store.get(`pick-${L.id}`, B.pickers.map(() => 0));
      pick[+t.dataset.pi] = +t.dataset.pj; K.store.set(`pick-${L.id}`, pick);
      t.closest("fieldset").querySelectorAll(".pick").forEach((b, j) => { b.classList.toggle("on", j === +t.dataset.pj); b.setAttribute("aria-pressed", String(j === +t.dataset.pj)); });
      const row = K.row(B, pick); if (row) { $(`[data-rx="${L.id}"]`).innerHTML = rx(B, row); K.say([K.sentence(row.q), row.a ? K.sentence(row.a) : ""].filter(Boolean)); }
      return;
    }
    if (t.dataset.answer != null) { answer(t.closest("[data-q]"), t.dataset.answer); return; }
    if (t.dataset.tile != null) { const box = t.closest("[data-q]"), b = $("[data-built]", box); t.disabled = true; b.dataset.words = [...(b.dataset.words ? b.dataset.words.split("\u0001") : []), t.dataset.tile].join("\u0001"); b.textContent = nice(b.dataset.words.split("\u0001").join(" ")); return; }
    if (t.hasAttribute("data-clear")) { const box = t.closest("[data-q]"), b = $("[data-built]", box); b.dataset.words = ""; b.textContent = ""; box.querySelectorAll("[data-tile]").forEach((x) => (x.disabled = false)); return; }
    if (t.hasAttribute("data-check-tiles")) { const box = t.closest("[data-q]"), b = $("[data-built]", box); if (!answer(box, (b.dataset.words || "").split("\u0001").filter(Boolean))) { b.dataset.words = ""; b.textContent = ""; box.querySelectorAll("[data-tile]").forEach((x) => (x.disabled = false)); } return; }
    if (t.hasAttribute("data-check-type")) { const box = t.closest("[data-q]"); answer(box, $("[data-type]", box).value); return; }
    if (t.dataset.join) {
      const li = t.closest("[data-memo]"), L = K.lessons.find((x) => x.writing), n = L.writing.notes[+li.dataset.memo], out = $(".m-out", li);
      if (t.dataset.join === n.join) { out.innerHTML = `${esc(nice(joined(n)))}${vi(n.vi)}`; li.classList.add("is-done"); K.say(joined(n)); }
      else out.innerHTML = `Not quite. Is it the reason or the result?${vi("Chưa đúng. Đó là lý do hay kết quả?")}`;
      return;
    }
    if (t.dataset.bank) { bankLesson = t.dataset.bank; show("bank", { scroll: false }); return; }
    if (t.hasAttribute("data-ward-again")) { K.store.set("healed", []); pool = null; show("review", { scroll: false }); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest("[data-q]"), e.target.value); });

  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); K.store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(K.store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  show(location.hash.match(/^#(lesson-\d+|review|bank|games)$/) ? location.hash.slice(1) : VIEWS[0], { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
