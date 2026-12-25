/* Firefly Dispatch: this unit's own screens.
   The night desk of a small hillside town's emergency call centre, where fireflies carry the messages.
   The switchboard under the top bar is the menu: one call line per lesson, each with a glass jar that gets one
   firefly for every word heard (its lamp comes on when the jar is full), then desk keys for the night shift (big review),
   the call log (questions) and the break room (games). Words are call cards clipped to a board, grammar is read off the
   radio screen, Lesson 3's builder is the message relay (a quote hops along the fireflies and arrives as reported speech),
   and the night shift lights one window of the dark town for every call answered.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? [...r.querySelectorAll(s)] : []);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];
  let bankFilter = "all";

  /* ---------- small pieces ---------- */
  const svg = (d, cls = "") => `<svg class="ic${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = {
    ear: svg('<path d="M7 9.5a5 5 0 0 1 10 0c0 3-3 3.6-3 6.5a2.6 2.6 0 0 1-4.6 1.6"/><path d="M10 10a2 2 0 0 1 4 0"/>'),
    next: svg('<path d="M9 5l7 7-7 7"/>'), back: svg('<path d="M15 5l-7 7 7 7"/>'),
    close: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'), check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), cross: svg('<path d="M7 7l10 10M17 7L7 17"/>'),
    eye: svg('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    phone: svg('<path d="M6.6 3.5h2.6l1.5 4-2 1.4a11 11 0 0 0 6.4 6.4l1.4-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>'),
    fly: svg('<ellipse cx="12" cy="13.5" rx="3" ry="5"/><path d="M12 8.5c-3-4-7-3-7-.5s3.5 3 7 2.5M12 8.5c3-4 7-3 7-.5s-3.5 3-7 2.5"/>', "ic-fly"),
    reset: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>'),
    play: svg('<path d="M8 5.5v13l10.5-6.5z"/>'),
  };
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${IC.ear}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const hear = (text, label = "Listen", cls = "hear") => `<button type="button" class="${cls}" data-say="${esc(K.plain(text))}">${IC.ear}<span>${esc(label)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure on the radio screen: one line per rule; " + " splits a slot, " → " and " ↔ " are signs */
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→|↔|·)\s+/).map((part) => (part === "→" ? `<span class="sign" aria-label="becomes">→</span>`
    : part === "↔" ? `<span class="sign" aria-label="opposite">↔</span>` : part === "·" ? `<span class="gap" aria-hidden="true"></span>`
      : part.split(/\s+\+\s+/).map((c) => `<span class="slot">${esc(nice(c.trim()))}</span>`).join(`<span class="plus" aria-hidden="true">+</span>`))).join("")}</p>`).join("");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="desk ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
      <h3 class="desk-h"><span class="desk-tab">${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");
  const heardSet = () => store.ticked("heard");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} · Call an ambulance!</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${IC.phone}<span>${esc(H.start)} <span lang="vi">Bắt đầu ca trực</span></span></button>
      </div>`;
  }

  /* ---------- the switchboard (menu) ---------- */
  function renderNav(view) {
    const heard = heardSet();
    const lines = LESSONS.map((L) => {
      const n = L.words.filter((w) => heard.has(`${L.id}:${w.word}`)).length, full = n >= L.words.length;
      const flies = L.words.map((_, i) => `<i class="${i < n ? "is-on" : ""}"></i>`).join("");
      return `<li><button type="button" class="callline${view === `lesson-${L.id}` ? " is-here" : ""}${full ? " is-lit" : ""}" data-go="lesson-${L.id}"${view === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="line-no">LINE ${L.id}</span><span class="line-lamp" aria-hidden="true"></span>
        <img src="${L.stop}" alt=""><span class="line-name">${esc(nice(L.title))}</span>
        <span class="jar" role="img" aria-label="${n} of ${L.words.length} heard">${flies}</span></button></li>`;
    }).join("");
    const key = (v, label, labelVi) => `<li><button type="button" class="key${view === v ? " is-here" : ""}" data-go="${v}"${view === v ? ' aria-current="page"' : ""}>${esc(label)}${vi(labelVi)}</button></li>`;
    return `<ol class="board">${lines}</ol>
      <ul class="keys">${key("review", "Night shift", "Ca trực đêm")}${key("bank", "Call log", "Nhật ký câu hỏi")}${key("games", "Break room", "Phòng giải lao")}</ul>`;
  }

  /* ---------- words: call cards on the clipboard ---------- */
  function callCard(L, w, i) {
    const key = `${L.id}:${w.word}`, heard = heardSet().has(key);
    return `<li class="card${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <span class="card-no">${String(L.id).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}</span>
      <button type="button" class="card-face" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="Hear ${esc(w.word)}">
        <span class="card-pic"><img src="${esc(w.image)}" alt="${esc(w.word)}"></span>
        <span class="card-word">${esc(nice(w.word))}</span>${vi(w.vi)}
        <span class="card-fly" aria-hidden="true">${IC.fly}</span></button>
      ${w.model ? listen(w.model, w.modelVi, "card-say") : ""}
    </li>`;
  }
  const talkOf = (L) => L.grammar && L.grammar.kind === "talk";
  const words = (L) => section("vocab", "vocab", talkOf(L) ? "Key lines" : "New words", talkOf(L) ? "Câu then chốt" : "Từ mới",
    `<p class="how">Tap a card to hear it. A firefly lands on every card you hear. ${vi("Chạm vào thẻ để nghe. Mỗi thẻ đã nghe có một chú đom đóm.")}</p>
    <ul class="cards" style="--cols:${L.cols || 4}">${L.words.map((w, i) => callCard(L, w, i)).join("")}</ul>`);

  /* ---------- grammar: read off the radio screen ---------- */
  const arrows = (rows) => (rows && rows.length ? `<div class="struct"><p class="struct-h">General structure ${vi("Cấu trúc chung")}</p><ol>${rows.map(([a, b, why], i) =>
    `<li><span class="s-n">${i + 1}</span><span class="s-from">${esc(nice(a))}</span><span class="sign" aria-label="becomes">→</span><span class="s-to">${esc(nice(b))}</span><span class="s-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  function grammar(L) {
    const g = L.grammar, steps = (g && g.steps) || [];
    if (!steps.length) return "";
    const talk = talkOf(L);
    const body = steps.map((s, i) => `<article class="radio">
      <header class="radio-top"><span class="radio-ch">CH ${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></header>
      <div class="radio-screen">${formula(s.formula)}</div>
      ${arrows(s.arrows)}
      <div class="radio-body">
        <div class="radio-pics">${(s.images || (s.image ? [s.image] : [])).map((src) => `<img src="${src}" alt="">`).join("")}</div>
        <div><p class="radio-en">${esc(nice(s.en))}</p><p class="radio-vi" lang="vi">${esc(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ul></div>
      </div>
      <button type="button" class="tune" data-deck-open="${L.id}" data-step="${i + 1}">${IC.play}<span>Step by step ${vi("Xem từng bước")}</span></button>
    </article>`).join("");
    return section("grammar", "grammar", talk ? "Useful language" : g.title || "Grammar", talk ? "Mẫu câu hữu ích" : g.titleVi || "Ngữ pháp", `<div class="radios">${body}</div>${L.oops ? oops(L.oops) : ""}`);
  }
  const oops = (o) => `<div class="oops"><p class="oops-h">Watch out! ${vi("Cẩn thận!")}</p><p class="oops-wrong">${IC.cross}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${IC.check}<b>${esc(nice(o.right))}</b></p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`;

  /* ---------- the message relay (Lesson 3's builder) ---------- */
  const picks = {};
  function relay(L) {
    const B = L.builder;
    if (!B) return "";
    const p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const r = K.row(B, p) || B.rows[0];
    const pickers = B.pickers.map((pk, i) => `<fieldset class="pick"><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) =>
      `<button type="button" data-pick="${L.id}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("");
    const who = B.pickers[0].options[p[0]], he = (r.a.match(/\[who:([^\]]+)\]/) || ["", "he"])[1];
    return section("relay", "", "The message relay", "Chuyền lời nhắn", `<p class="how">${esc(nice(B.how))}${vi(B.howVi)}</p>${pickers}
      <div class="relay-run">
        <div class="relay-end is-caller"><img src="${who.image}" alt="${esc(who.label)}"><div><p class="relay-label">${esc(B.askLabel)}${vi(B.askLabelVi)}</p>
          <button type="button" class="relay-line" data-say="${esc(K.sentence(r.q))}">${blocks(r.q)}</button><p class="relay-vi" lang="vi">${esc(r.qVi)}</p></div></div>
        <ol class="relay-flies" aria-label="The message passes from firefly to firefly">
          <li>${IC.fly}<span>Quote marks go</span></li><li>${IC.fly}<span>I → ${esc(he)}</span></li><li>${IC.fly}<span>The verb steps back</span></li></ol>
        <div class="relay-end is-desk"><div><p class="relay-label">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</p>
          <button type="button" class="relay-line" data-say="${esc(K.sentence(r.a))}">${blocks(r.a)}</button><p class="relay-vi" lang="vi">${esc(r.aVi)}</p></div></div>
      </div>
      <ul class="legend">${B.legend.map(([role, t]) => `<li><span class="r-${role}">${esc(nice(t))}</span></li>`).join("")}</ul>`, ` id="relay-${L.id}"`);
  }

  /* ---------- the book's own parts ---------- */
  function storyPart(L) {
    const S = L.story;
    if (!S) return "";
    const all = S.panels.flatMap((p) => p.lines.map((l) => l[1]));
    return section("story", "story", S.title, S.titleVi, `${source(S)}
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(all.map(K.plain)))}">${IC.ear}<span>Hear the whole story</span></button>
      <ol class="frames">${S.panels.map((p, k) => `<li><figure><img src="${p.image}" alt="${esc(p.alt)}"><figcaption>${k + 1}</figcaption></figure>
        <ul>${p.lines.map(([who, en, v]) => `<li class="${S.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></li>`).join("")}</ol>`);
  }
  function readingPart(L) {
    const R = L.reading;
    if (!R) return "";
    return section("reading", "", R.title, R.titleVi, `${source(R)}
      <h4>Before you read: true or false? ${vi("Đoán trước khi đọc: đúng hay sai?")}</h4>
      <ul class="guesses">${R.ideas.map((d) => `<li><p>${esc(nice(d.line))}${vi(d.vi)}</p><div class="two">${[true, false].map((v) =>
        `<button type="button" class="chip" data-try="${v === d.yes ? 1 : 0}">${v ? "True" : "False"}</button>`).join("")}</div></li>`).join("")}</ul>
      <ol class="shift">${R.parts.map((p) => `<li><time>${esc(p.name)}</time><article><img src="${p.image}" alt=""><div><h4>${esc(p.heading)}${vi(p.headingVi)}</h4>
        <p class="para">${esc(nice(p.en))}</p><p class="para-vi" lang="vi">${esc(p.vi)}</p>${hear(p.en)}</div></article></li>`).join("")}</ol>
      <h4>Now check your guesses. ${vi("Giờ kiểm tra lại dự đoán của em.")}</h4>
      <ul class="guesses is-check">${R.ideas.map((d) => `<li><p>${esc(nice(d.line))} <b class="verdict">${d.yes ? "True" : "False"}</b></p><blockquote>${esc(nice(R.parts[d.proof].en))}</blockquote></li>`).join("")}</ul>`);
  }
  function listeningPart(L) {
    const S = L.listening;
    if (!S) return "";
    return section("listening", "", S.title, S.titleVi, `${source(S)}
      <button type="button" class="hear big" data-say-all="${esc(JSON.stringify(S.script.map((l) => K.plain(l[1]))))}">${IC.phone}<span>Play the call ${vi("Nghe cuộc gọi")}</span></button>
      <p class="how">Listen. What happened? Tap the picture. ${vi("Nghe nhé. Chuyện gì đã xảy ra? Chạm vào tranh.")}</p>
      <ul class="what">${S.pictures.map((p) => `<li><button type="button" data-try="${p.right ? 1 : 0}"><img src="${p.image}" alt="${esc(p.en)}"><b>${p.id}</b></button></li>`).join("")}</ul>
      <h4>The call record ${vi("Phiếu ghi cuộc gọi")}</h4>
      <table class="record"><tbody>${S.record.map(([label, labelVi, answer, choices], i) => `<tr><th scope="row">${esc(label)}${vi(labelVi)}</th>
        <td><div class="two">${(i % 2 ? [...choices].reverse() : choices).map((c) => `<button type="button" class="chip" data-try="${c === answer ? 1 : 0}">${esc(nice(c))}</button>`).join("")}</div></td></tr>`).join("")}</tbody></table>
      <details class="script"><summary>Read the call ${vi("Đọc lời cuộc gọi")}</summary><ul>${S.script.map(([who, en, v]) => `<li class="${who === "Operator" ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></details>
      <p class="how">Now role-play the call with a friend: one of you is the operator. ${vi("Giờ đóng vai cuộc gọi với bạn: một bạn làm nhân viên tổng đài.")}</p>`);
  }
  function writingPart(L) {
    const W = L.writing;
    if (!W) return "";
    return `${section("news", "", W.title, W.titleVi, `${source(W)}<p class="how">${esc(nice(W.note))}${vi(W.noteVi)}</p>
      <div class="paper"><p class="paper-mast">The Hillside Times</p>${W.parts.map((p, i) => `<div class="paper-part p-${i}"><span class="paper-tag">${esc(p.name)}${vi(p.nameVi)}</span>
        <p class="${i === 0 ? "paper-head" : "paper-text"}">${esc(nice(p.en))}</p>${hear(p.en, "Listen", "hear small")}</div>`).join("")}</div>`)}
      ${section("plan", "", "Plan your news report", "Lên dàn ý bản tin của em", `<p class="how">Pick an answer for each question. Then write your report. ${vi("Chọn một ý cho mỗi câu hỏi, rồi viết bản tin của em.")}</p>
      <div class="frames-pick">${W.frames.map((f, i) => `<fieldset class="pick"><legend>${esc(f.ask)}${vi(f.askVi)}</legend>${f.options.map((o) =>
        `<button type="button" data-frame="${i}" data-value="${esc(o)}" aria-pressed="false">${esc(nice(o))}</button>`).join("")}</fieldset>`).join("")}</div>
      <p class="draft" id="draft"><span data-slot="3">______</span>, <span data-slot="0">______</span> <span data-slot="1">______</span> <span data-slot="2">______</span>. <span data-slot="4">______</span> <span data-said>______ said.</span></p>
      <button type="button" class="hear" data-say-draft>${IC.ear}<span>Read my report</span></button>`)}`;
  }
  function songPart(L) {
    const S = L.song;
    if (!S) return "";
    return section("song", "", S.title, S.titleVi, `${source(S)}<p class="how">${esc(nice(S.note))}${vi(S.noteVi)}</p>
      <h4>Before you sing: safe or not safe? ${vi("Trước khi hát: an toàn hay không?")}</h4>
      <ul class="safety">${S.safety.map(([en, v, pic, ok]) => `<li><img src="assets/img/${pic}.webp" alt=""><p>${esc(nice(en))}${vi(v)}</p><div class="two">
        <button type="button" class="chip" data-try="${ok ? 1 : 0}">Safe</button><button type="button" class="chip" data-try="${ok ? 0 : 1}">Not safe</button></div></li>`).join("")}</ul>
      <h4>Sing and listen for these words ${vi("Hát và lắng nghe những từ này")}</h4>
      <ul class="listenfor">${S.listenFor.map((t) => `<li><button type="button" data-show data-say="${esc(t)}">${IC.ear}<b>${esc(t)}</b></button></li>`).join("")}</ul>
      <p class="page-ref">Student Book page ${S.page}</p>`);
  }

  /* ---------- questions ---------- */
  const qState = {};
  function question(q) {
    const p = q.tiles || q.choices ? q : K.prepare(q);
    qState[p.id] = { q: p, tries: 0, built: [] };
    const picture = p.image ? `<img class="q-pic" src="${p.image}" alt="">` : "";
    const passage = p.passage ? `<blockquote>${esc(nice(p.passage))}</blockquote>` : "";
    let body = "";
    if (p.mode === "mc" || p.mode === "tf") body = `<div class="opts">${p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.mode === "blank") body = `<div class="blank"><input type="text" autocomplete="off" autocapitalize="off" aria-label="Your answer"><button type="button" class="chip" data-check>${IC.check}<span>Check</span></button></div>`;
    else body = `<p class="built-line" aria-live="polite"></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="chip" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <button type="button" class="chip undo" data-undo>${IC.back}<span>Undo</span></button>`;
    return `<div class="q${p.image ? " has-pic" : ""}" data-q="${esc(p.id)}">${picture}<div class="q-body">${passage}<p class="q-prompt">${esc(nice(p.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  function practice(L) {
    const list = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 6 }).map(K.prepare);
    return section("practice", "practice", "Take the calls", "Luyện tập", `<div class="qlist">${list.map(question).join("")}</div>`);
  }

  /* ---------- lessons ---------- */
  function renderLesson(L) {
    const n = LESSONS.indexOf(L);
    const next = LESSONS[n + 1] ? [`lesson-${LESSONS[n + 1].id}`, `Next call: Line ${LESSONS[n + 1].id}, ${LESSONS[n + 1].title}`, "Cuộc gọi tiếp theo"] : ["review", "Start the night shift", "Bắt đầu ca trực đêm"];
    return `<div class="case" data-pea="lesson">
      <header class="case-head"><img src="${L.stop}" alt=""><div>
        <p class="case-no">Case 07-${String(L.id).padStart(2, "0")} · Student Book page ${L.page}</p>
        <h2>${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="case-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${storyPart(L)}${words(L)}${readingPart(L)}${listeningPart(L)}${grammar(L)}${relay(L)}${writingPart(L)}${songPart(L)}${practice(L)}
      <button type="button" class="onward" data-go="${next[0]}"><span>${esc(nice(next[1]))} ${vi(next[2])}</span>${IC.next}</button>
    </div>`;
  }

  /* ---------- the night shift: light every window of the town ---------- */
  const items = U.collect.items;
  const lit = () => Math.min(store.get("windows", 0), items.length);
  let pool = null;
  function nextQuestion() {
    if (!pool || !pool.length) pool = K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => !(U.final.skip || []).includes(q.id))));
    return K.prepare(pool.shift());
  }
  function town(n) {
    return `<ol class="town" aria-label="The town at night">${items.map((it, i) => `<li class="${i < n ? "is-lit" : ""}">${i < n
      ? `<button type="button" data-say="${esc(it.word)}"><img src="${it.image}" alt=""><span>${esc(nice(it.word))}</span></button>`
      : `<span class="dark"><span class="dark-no">${i + 1}</span></span>`}</li>`).join("")}</ol>`;
  }
  function shift() {
    const n = lit(), T = U.collect, done = n >= items.length;
    return `${town(n)}
      <p class="board-count">${esc(K.fill(T.board, { n, total: items.length }))}${vi(K.fill(T.boardVi, { n, total: items.length }))}</p>
      ${done ? `<div class="solved"><p class="solved-line">${esc(T.cheerAll)}</p><p>${esc(T.all)}${vi(T.allVi)}</p>${hear(T.cheerAll, "Read the message")}
        <button type="button" class="chip" data-reset>${IC.reset}<span>${esc(T.again)}</span>${vi(T.againVi)}</button></div>`
      : `<p class="how">${esc(T.how)}${vi(T.howVi)}</p><div class="shift-q" data-shift>${question(nextQuestion())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    const deck = K.words().filter((w, i, all) => !w.scene && all.findIndex((x) => x.word === w.word) === i);
    return `<div class="case" data-pea="review">
      <header class="case-head is-night"><img src="${F.stop}" alt=""><div><p class="case-no">Night shift</p><h2>Light up the town ${vi("Thắp sáng thị trấn")}</h2><p class="case-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${section("night", "", "Answer the calls", "Trả lời cuộc gọi", `<div id="shift">${shift()}</div>`)}
      ${section("recap", "", "Every line in one sentence", "Mỗi đường dây một mẫu câu", `<ol class="recap">${F.summary.map((s, i) => `<li><span class="line-no">LINE ${i + 1}</span><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}${s.key ? `<p class="key-rule">${esc(nice(s.key))}${vi(s.keyVi)}</p>` : ""}</li>`).join("")}</ol>`)}
      ${section("flips", "", "Say it in English", "Nói bằng tiếng Anh", `<p class="how">Read the Vietnamese, say the English, then tap to check. ${vi("Đọc tiếng Việt, nói tiếng Anh, rồi chạm để kiểm tra.")}</p>
        <ul class="flipcards">${deck.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}" data-show><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><span class="hid">${esc(nice(w.word))}</span></button></li>`).join("")}</ul>`)}
      ${section("retell", "", "Tell the story again", "Kể lại câu chuyện", F.stories.map((s) => `<h4>${esc(s.title)}${vi(s.titleVi)}</h4><ul class="retold">${s.lines.map(([who, en, v]) =>
        `<li class="${s.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul>`).join(""))}
    </div>`;
  }

  /* ---------- call log and break room ---------- */
  function renderBank() {
    const tabs = [["all", "All", "Tất cả"], ...LESSONS.map((L) => [L.id, `Line ${L.id}`, `Bài ${L.id}`]), ["mix", "Mixed", "Trộn"]];
    const list = K.questions({ lesson: bankFilter, shuffle: false }).map(K.prepare);
    return `<div class="case" data-pea="bank">
      <details class="filter"><summary>Choose a line ${vi("Chọn bài")}</summary>
        <div class="filter-row">${tabs.map(([k, en, v]) => `<button type="button" class="chip" data-bank="${k}" aria-pressed="${bankFilter === k}">${en}${vi(v)}</button>`).join("")}</div></details>
      <p class="bank-count">${list.length} questions ${vi(`${list.length} câu hỏi`)}</p>
      <div class="qlist bank">${list.map(question).join("")}</div></div>`;
  }
  const renderGames = () => `<div class="case" data-pea="games"><header class="case-head is-night"><div><p class="case-no">Break room</p><h2>Games ${vi("Trò chơi")}</h2></div></header><div id="gamehost"></div></div>`;

  function render(view) {
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = LESSONS.find((x) => `lesson-${x.id}` === view) || LESSONS[0];
    return renderLesson(L);
  }
  function mountGames() {
    const host = $("#gamehost");
    if (!host) return;
    K.games.mount(host, {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b8a92a", good: "#2f7d4f", bad: C.accent2, cool: C.accent4, line: "#c8d3dc", wood: "#5a4632", sky: "#d7e6f0", display: "Oswald", read: "Lexend" },
    });
  }

  /* ---------- grammar slides: the radio screen, one transmission at a time ---------- */
  const deck = K.slides.deck({
    el: $("#slides"),
    draw: (v) => {
      const s = v.slide;
      const pics = s.images || (s.image ? [s.image] : []);
      const art = pics.length ? `<div class="tx-pics${pics.length > 1 ? " is-many" : ""}">${pics.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : "";
      const line = (key) => (s[key] ? `<p class="tx-line">${s.hot && s.slot === key
        ? `<span class="blocks">${K.slides.marked(s[key], { from: s.from, hot: true }).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
          : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</span>`
        : blocks(s[key])}</p>` : "");
      const mark = s.mark === "→" ? "→" : s.mark === "↔" ? "↔" : "=";
      return `<div class="tx">
        <header class="tx-head"><span class="tx-ch">Radio · Line ${esc(v.L ? v.L.id : "")}</span>
          <ol class="tx-flies">${v.list.map((_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}" class="${i <= v.at ? "is-on" : ""}"${i === v.at ? ' aria-current="step"' : ""}></button></li>`).join("")}</ol>
          <button type="button" class="tx-close" data-deck="close" aria-label="Close">${IC.close}</button></header>
        <div class="tx-body${art ? "" : " is-words"}">${art}<div class="tx-text">
          ${s.top ? `<p class="tx-top">${esc(nice(s.top))}</p>` : ""}
          ${s.bad ? `<p class="tx-bad">${IC.cross}<s>${esc(nice(s.bad))}</s></p>` : ""}
          ${s.pair ? `<p class="tx-pair"><b>${esc(nice(s.pair[0]))}</b><span class="sign">${mark}</span><b>${esc(nice(s.pair[1]))}</b></p>` : ""}
          ${line("line")}${line("line2")}
          ${s.piece ? `<p class="tx-piece">${esc(nice(s.piece))} <span lang="vi">${esc(s.means)}</span></p>` : ""}
          ${s.ask ? `<p class="tx-your">Your turn ${vi("Đến lượt em")}</p><p class="tx-line">${blocks(s.ask.q)}</p>${v.shown ? `<p class="tx-line tx-answer">${blocks(s.ask.a)}</p><p class="tx-vi" lang="vi">${esc(s.aVi || "")}</p>` : `<button type="button" class="chip" data-deck="reveal">${IC.eye}<span>Show the answer</span></button>`}` : ""}
          ${s.vi ? `<p class="tx-vi" lang="vi">${esc(s.vi)}</p>` : ""}
        </div></div>
        <footer class="tx-foot"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${IC.back}<span>Back</span></button>
          <button type="button" class="tx-say" data-deck="say">${IC.ear}<span>Listen</span></button>
          <button type="button" data-deck="next"><span>${v.last ? "Over and out" : "Next"}</span>${IC.next}</button></footer></div>`;
    },
  });

  /* ---------- show a view ---------- */
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav(current);
    if (current === "games") mountGames();
    if (window.history && history.replaceState && scroll) history.replaceState(null, "", `#${current}`);
    if (scroll && $("#nav").scrollIntoView) $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" });
  }

  /* ---------- answering ---------- */
  function mark(box, right, st) {
    const fb = $(".feedback", box);
    st.tries++;
    if (right) {
      box.classList.add("is-done");
      store.tick("done", st.q.id);
      fb.innerHTML = `${IC.check}<span>Yes! ${vi("Đúng rồi!")}</span>`;
    } else {
      const give = st.tries >= 2;
      fb.innerHTML = `${IC.cross}<span>${give ? `The answer is <b>${esc(nice(st.q.answer))}</b>. ${vi("Đây là đáp án.")}` : `${st.q.hint ? esc(nice(st.q.hint)) : "Try again."} ${vi("Thử lại nhé.")}`}</span>`;
      if (give) box.classList.add("is-shown");
    }
    if (right && store.get("auto", false) && K.spoken(st.q)) K.say(K.spoken(st.q));
    const inShift = box.closest && box.closest("[data-shift]");
    if (right && inShift) {
      const n = lit();
      store.set("windows", n + 1);
      K.say(items[n].word);
      setTimeout(() => { const el = $("#shift"); if (el) el.innerHTML = shift(); }, 900);
    } else if (inShift && st.tries >= 2 && !right) {
      setTimeout(() => { const el = $("#shift"); if (el) el.innerHTML = shift(); }, 2400);
    }
  }
  const DRAFT = {};
  function onClick(e) {
    const t = e.target.closest && e.target.closest("button, summary");
    if (!t) return;
    const d = t.dataset;
    if (d.go) { show(d.go); return; }
    if (d.deckOpen) { deck.open(d.deckOpen, { step: Number(d.step), from: t }); return; }
    if (d.sayAll) { K.say(JSON.parse(d.sayAll)); return; }
    if ("sayDraft" in d) { K.say($("#draft").textContent.replace(/_+/g, "")); return; }
    if (d.word) {
      store.tick("heard", d.word);
      const li = t.closest(".card"); if (li) li.classList.add("is-heard");
      $("#nav").innerHTML = renderNav(current);
    }
    if ("show" in d) t.classList.add("is-open");
    if (d.pick) {
      const L = K.lesson(d.pick);
      picks[L.id][Number(d.i)] = Number(d.j);
      $(`#relay-${L.id}`).outerHTML = relay(L);
      const r = K.row(L.builder, picks[L.id]); if (r) K.say([K.sentence(r.q), K.sentence(r.a)]);
      return;
    }
    if (d.try !== undefined) {
      const ok = d.try === "1";
      t.classList.add(ok ? "is-right" : "is-wrong");
      t.setAttribute("aria-label", `${t.textContent}: ${ok ? "right" : "try again"}`);
      return;
    }
    if (d.frame !== undefined) {
      DRAFT[d.frame] = d.value;
      $$("button", t.parentNode).forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const slot = $(`#draft [data-slot="${d.frame}"]`); if (slot) slot.textContent = d.value;
      const said = $("#draft [data-said]"); if (said) said.textContent = DRAFT[0] ? `${DRAFT[0].replace(/^A /, "the ").replace(/^Our /, "our ")} said.` : "______ said.";
      return;
    }
    if (d.bank) { bankFilter = d.bank; show("bank", { scroll: false }); return; }
    if ("reset" in d) { store.set("windows", 0); pool = null; $("#shift").innerHTML = shift(); return; }

    const box = t.closest(".q");
    if (!box) return;
    const st = qState[box.dataset.q];
    if (!st || box.classList.contains("is-done") || box.classList.contains("is-shown")) return;
    if (d.answer !== undefined) {
      const right = K.judge(st.q, d.answer);
      t.classList.add(right ? "is-right" : "is-wrong");
      mark(box, right, st);
    } else if ("check" in d) {
      const v = $("input", box).value;
      if (v.trim()) mark(box, K.judge(st.q, v), st);
    } else if (d.tile !== undefined) {
      st.built.push(Number(d.tile)); t.disabled = true;
      $(".built-line", box).textContent = st.built.map((i) => st.q.tiles[i]).join(" ");
      if (st.built.length === st.q.tiles.length) {
        const right = K.judge(st.q, st.built.map((i) => st.q.tiles[i]));
        mark(box, right, st);
        if (!right && !box.classList.contains("is-shown")) { st.built = []; $$("[data-tile]", box).forEach((b) => { b.disabled = false; }); $(".built-line", box).textContent = ""; }
      }
    } else if ("undo" in d && st.built.length) {
      const i = st.built.pop();
      const b = $(`[data-tile="${i}"]`, box); if (b) b.disabled = false;
      $(".built-line", box).textContent = st.built.map((k) => st.q.tiles[k]).join(" ");
    }
  }

  window.PeaPage = { views: () => ["landing", ...VIEWS], render: (view) => (view === "landing" ? renderLanding() : render(view)), question, show, deck };

  /* ---------- start ---------- */
  $("#landing").innerHTML = renderLanding();
  const main = $("#page");
  const hash = (location.hash || "").slice(1);
  show(VIEWS.includes(hash) ? hash : "lesson-1", { scroll: false });
  K.wireSpeech(document);
  [$("#landing"), $("#nav"), main].forEach((el) => el && el.addEventListener && el.addEventListener("click", onClick));
  if (main && main.addEventListener) main.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT") { const b = e.target.parentNode.querySelector("[data-check]"); if (b) b.click(); }
  });
  const toggle = (id, key, start, apply) => {
    const b = $(id);
    if (!b) return;
    const set = (on) => { b.setAttribute("aria-pressed", String(on)); store.set(key, on); apply(on); };
    set(store.get(key, start));
    if (b.addEventListener) b.addEventListener("click", () => set(!store.get(key, start)));
  };
  toggle("#viToggle", "vi", true, (on) => document.body.classList.toggle("no-vi", !on));
  toggle("#autoToggle", "auto", false, () => {});
  if (window.addEventListener) window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== current) show(h); });
})();
