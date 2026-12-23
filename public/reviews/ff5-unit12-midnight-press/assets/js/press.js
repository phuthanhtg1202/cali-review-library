/* The Midnight Press: this unit's own screens.
   An old clockwork printing house at midnight. The menu is a composing stick of wooden type blocks, one per page of
   tomorrow's paper; each block inks darker for every word heard. Each lesson is a broadsheet page: words are pinned
   clippings that get a red HEARD stamp, grammar is set on proof sheets (the general structure as type sorts, the arrows
   as numbered proof marks), Lesson 3's builder is the passive press (an active sentence goes between two rollers and
   comes out in the past passive), the forum is a letters page, the radio interview has a notes table, the opinion text
   is laid out as an opinion column, and the Midnight Edition sets the missing headline as the child answers.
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
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/>', "ic-gear"),
    radio: svg('<rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="8.5" cy="14" r="2.6"/><path d="M14 12.5h4M14 15.5h4M7 8l9-4.5"/>'),
    reset: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>'),
    play: svg('<path d="M8 5.5v13l10.5-6.5z"/>'),
  };
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${IC.ear}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const hear = (text, label = "Listen", cls = "hear") => `<button type="button" class="${cls}" data-say="${esc(K.plain(text))}">${IC.ear}<span>${esc(label)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure set in type: one line per rule; " + " splits a sort, " → " and " · " are signs */
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→|↔|·)\s+/).map((part) => (part === "→" ? `<span class="sign" aria-label="becomes">→</span>`
    : part === "↔" ? `<span class="sign" aria-label="opposite">↔</span>` : part === "·" ? `<span class="gap" aria-hidden="true">/</span>`
      : part.split(/\s+\+\s+/).map((c) => `<span class="sort">${esc(nice(c.trim()))}</span>`).join(`<span class="plus" aria-hidden="true">+</span>`))).join("")}</p>`).join("");
  /* one column of the broadsheet: a small-caps rule head, then its body */
  const column = (cls, land, title, titleVi, body, extra = "") => `<section class="col ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
      <h3 class="col-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");
  const heardSet = () => store.ticked("heard");
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-date">${esc(U.meta.course)} · Be a part of history! · 12:00 a.m.</p>
        <h1 class="landing-title"><small>The</small> ${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${IC.gear}<span>${esc(H.start)} <span lang="vi">Chạy máy in</span></span></button>
      </div>`;
  }

  /* ---------- the composing stick (menu) ---------- */
  function renderNav(view) {
    const heard = heardSet();
    const sorts = LESSONS.map((L) => {
      const n = L.words.filter((w) => heard.has(`${L.id}:${w.word}`)).length, inked = Math.round((n / L.words.length) * 100);
      const here = view === `lesson-${L.id}`;
      return `<li><button type="button" class="sortblock${here ? " is-here" : ""}${inked >= 100 ? " is-inked" : ""}" data-go="lesson-${L.id}" style="--ink:${inked}%"${here ? ' aria-current="page"' : ""}>
        <span class="sb-page">P${L.id}</span><img src="${L.stop}" alt=""><span class="sb-name">${esc(nice(L.title))}</span>
        <span class="sb-meter" role="img" aria-label="${n} of ${L.words.length} words heard"><i></i></span></button></li>`;
    }).join("");
    const key = (v, label, labelVi) => `<li><button type="button" class="sortkey${view === v ? " is-here" : ""}" data-go="${v}"${view === v ? ' aria-current="page"' : ""}>${esc(label)}${vi(labelVi)}</button></li>`;
    return `<ol class="stick">${sorts}</ol>
      <ul class="stick-keys">${key("review", "Midnight Edition", "Số báo Nửa Đêm")}${key("bank", "Archive", "Kho câu hỏi")}${key("games", "Puzzle page", "Trang trò chơi")}</ul>`;
  }

  /* ---------- words: clippings pinned to the board ---------- */
  function clipping(L, w, i) {
    const key = `${L.id}:${w.word}`, heard = heardSet().has(key);
    return `<li class="clip${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="clip-face" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="Hear ${esc(w.word)}">
        <span class="clip-pic"><img src="${esc(w.image)}" alt="${esc(w.word)}"></span>
        <span class="clip-fig">Fig. ${esc(L.id)}-${pad(i + 1)}</span>
        <span class="clip-word">${esc(nice(w.word))}</span>${vi(w.vi)}
        <span class="clip-stamp" aria-hidden="true">Heard</span></button>
      ${w.model ? listen(w.model, w.modelVi, "clip-say") : ""}
    </li>`;
  }
  const talkOf = (L) => L.grammar && L.grammar.kind === "talk";
  const words = (L) => column("vocab", "vocab", talkOf(L) ? "Key lines" : "New words", talkOf(L) ? "Câu then chốt" : "Từ mới",
    `<p class="how">Tap a clipping to hear it. Every clipping you hear gets a red stamp. ${vi("Chạm vào mẩu báo để nghe. Mẩu nào đã nghe sẽ được đóng dấu đỏ.")}</p>
    <ul class="clips" style="--cols:${L.cols || 4}">${L.words.map((w, i) => clipping(L, w, i)).join("")}</ul>`);

  /* ---------- grammar: proof sheets ---------- */
  const arrows = (rows) => (rows && rows.length ? `<div class="struct"><p class="struct-h">General structure ${vi("Cấu trúc chung")}</p><ol>${rows.map(([a, b, why], i) =>
    `<li><span class="pm-n">${i + 1}</span><span class="pm-from">${esc(nice(a))}</span><span class="sign" aria-label="becomes">→</span><span class="pm-to">${esc(nice(b))}</span><span class="pm-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  function grammar(L) {
    const g = L.grammar, steps = (g && g.steps) || [];
    if (!steps.length) return "";
    const talk = talkOf(L);
    const body = steps.map((s, i) => `<article class="proof">
      <header class="proof-top"><span class="proof-no">Proof ${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></header>
      <div class="proof-type">${formula(s.formula)}</div>
      ${arrows(s.arrows)}
      <div class="proof-body">
        <div class="proof-pics">${(s.images || (s.image ? [s.image] : [])).map((src) => `<img src="${src}" alt="">`).join("")}</div>
        <div><p class="proof-en">${esc(nice(s.en))}</p><p class="proof-vi" lang="vi">${esc(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ul></div>
      </div>
      <button type="button" class="run" data-deck-open="${L.id}" data-step="${i + 1}">${IC.play}<span>Step by step ${vi("Xem từng bước")}</span></button>
    </article>`).join("");
    return column("grammar", "grammar", talk ? "Useful language" : g.title || "Grammar", talk ? "Mẫu câu hữu ích" : g.titleVi || "Ngữ pháp", `<div class="proofs">${body}</div>${L.oops ? oops(L.oops) : ""}`);
  }
  const oops = (o) => `<div class="erratum"><p class="erratum-h">Correction ${vi("Đính chính")}</p><p class="erratum-wrong">${IC.cross}<s>${esc(nice(o.wrong))}</s></p><p class="erratum-right">${IC.check}<b>${esc(nice(o.right))}</b></p><p class="erratum-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`;

  /* ---------- the passive press (Lesson 3's builder) ---------- */
  const picks = {};
  function pressPart(L) {
    const B = L.builder;
    if (!B) return "";
    const p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const r = K.row(B, p) || B.rows[0];
    const pickers = B.pickers.map((pk, i) => `<fieldset class="pick"><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) =>
      `<button type="button" data-pick="${L.id}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("");
    return column("press", "", "The passive press", "Máy in câu bị động", `<p class="how">${esc(nice(B.how))}${vi(B.howVi)}</p>${pickers}
      <div class="press-run">
        <div class="press-in"><p class="press-label">${esc(B.askLabel)}${vi(B.askLabelVi)}</p>
          <button type="button" class="press-line" data-say="${esc(K.sentence(r.q))}">${blocks(r.q)}</button><p class="press-vi" lang="vi">${esc(r.qVi)}</p></div>
        <div class="rollers" aria-hidden="true"><span></span><span></span></div>
        <div class="press-out"><p class="press-label">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</p>
          <button type="button" class="press-line" data-say="${esc(K.sentence(r.a))}">${blocks(r.a)}</button><p class="press-vi" lang="vi">${esc(r.aVi)}</p>
          <p class="press-tag">${esc(r.tag || "")} + past participle</p></div>
      </div>
      <ul class="legend">${B.legend.map(([role, t]) => `<li><span class="r-${role}">${esc(nice(t))}</span></li>`).join("")}</ul>`, ` id="press-${L.id}"`);
  }

  /* ---------- the book's own parts ---------- */
  function storyPart(L) {
    const S = L.story;
    if (!S) return "";
    const all = S.panels.flatMap((p) => p.lines.map((l) => l[1]));
    return column("story", "story", S.title, S.titleVi, `${source(S)}
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(all.map(K.plain)))}">${IC.ear}<span>Hear the whole story</span></button>
      <ol class="photostory">${S.panels.map((p, k) => `<li><figure><img src="${p.image}" alt="${esc(p.alt)}"><figcaption>Photo ${k + 1}</figcaption></figure>
        <ul>${p.lines.map(([who, en, v]) => `<li class="${S.right.includes(who) ? "is-press" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></li>`).join("")}</ol>`);
  }
  function forumPart(L) {
    const F = L.forum;
    if (!F) return "";
    return column("letters", "", F.title, F.titleVi, `${source(F)}
      <p class="topic">${esc(nice(F.topic))}${vi(F.topicVi)}</p>
      <h4>Before you read: which job deserves the most? ${vi("Trước khi đọc: nghề nào xứng đáng nhất?")}</h4>
      <ul class="ideas">${F.ideas.map(([t, src]) => `<li><button type="button" class="idea" data-show data-say="${esc(t)}"><img src="${src}" alt=""><span>${esc(t)}</span></button></li>`).join("")}</ul>
      <ol class="posts">${F.posts.map((p) => `<li class="post"><header><img src="${p.image}" alt=""><b>${esc(p.who)}, ${p.age}</b>${p.to ? `<span class="post-to">to ${esc(p.to)}</span>` : ""}</header>
        <p class="para">${esc(nice(p.en)).replace(esc(nice(p.key)), `<mark>${esc(nice(p.key))}</mark>`)}</p><p class="para-vi" lang="vi">${esc(p.vi)}</p>${hear(p.en)}</li>`).join("")}</ol>
      <h4>Who thinks so? ${vi("Ai nghĩ như vậy?")}</h4>
      <ul class="whothinks">${F.who.map((d) => `<li><p>${esc(nice(d.line))}${vi(d.vi)}</p><div class="two">${F.posts.map((p) =>
        `<button type="button" class="chip" data-try="${p.who === d.answer ? 1 : 0}">${esc(p.who)}</button>`).join("")}</div></li>`).join("")}</ul>`);
  }
  function listeningPart(L) {
    const S = L.listening;
    if (!S) return "";
    return column("radio", "", S.title, S.titleVi, `${source(S)}
      <button type="button" class="hear big" data-say-all="${esc(JSON.stringify(S.script.map((l) => K.plain(l[1]))))}">${IC.radio}<span>Play the interview ${vi("Nghe bài phỏng vấn")}</span></button>
      <p class="how">Listen. Who would like to be famous? Tap the picture. ${vi("Nghe nhé. Bạn nào muốn nổi tiếng? Chạm vào tranh.")}</p>
      <ul class="what">${S.pictures.map((p) => `<li><button type="button" data-try="${p.right ? 1 : 0}"><img src="${p.image}" alt="${esc(p.en)}"><b>${p.id}</b></button></li>`).join("")}</ul>
      <h4>Interview notes ${vi("Ghi chép phỏng vấn")}</h4>
      <table class="notes"><tbody>${S.record.map(([label, labelVi, answer, choices], i) => `<tr><th scope="row">${esc(nice(label))}${vi(labelVi)}</th>
        <td><div class="two">${(i % 2 ? [...choices].reverse() : choices).map((c) => `<button type="button" class="chip" data-try="${c === answer ? 1 : 0}">${esc(nice(c))}</button>`).join("")}</div></td></tr>`).join("")}</tbody></table>
      <details class="script"><summary>Read the interview ${vi("Đọc lời bài phỏng vấn")}</summary><ul>${S.script.map(([who, en, v]) => `<li class="${who === "Host" ? "is-press" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></details>
      <p class="how">Now ask a friend: Would you like to be famous? What would you like to be? ${vi("Giờ hỏi bạn: Bạn có muốn nổi tiếng không? Bạn muốn làm nghề gì?")}</p>`);
  }
  function writingPart(L) {
    const W = L.writing;
    if (!W) return "";
    return `${column("opinion", "", W.title, W.titleVi, `${source(W)}<p class="how">${esc(nice(W.note))}${vi(W.noteVi)}</p>
      <div class="opcol">${W.parts.map((p, i) => `<div class="op-part p-${i}"><span class="op-tag">${esc(p.name)}${vi(p.nameVi)}</span>
        <p class="${i === 0 ? "op-head" : "op-text"}">${esc(nice(p.en))}</p>${hear(p.en, "Listen", "hear small")}</div>`).join("")}</div>`)}
      ${column("plan", "", "Plan your opinion", "Lên dàn ý bài của em", `<p class="how">Pick one line for each part. Then copy your text into your notebook. ${vi("Chọn một câu cho mỗi phần, rồi chép bài của em vào vở.")}</p>
      <div class="frames-pick">${W.frames.map((f, i) => `<fieldset class="pick"><legend>${esc(nice(f.ask))}${vi(f.askVi)}</legend>${f.options.map((o) =>
        `<button type="button" data-frame="${i}" data-value="${esc(o)}" aria-pressed="false">${esc(nice(o))}</button>`).join("")}</fieldset>`).join("")}</div>
      <p class="draft" id="draft"><b class="draft-title">${esc(nice(W.parts[0].en))}</b> ${W.frames.map((_, i) => `<span data-slot="${i}">______</span>`).join(" ")}</p>
      <button type="button" class="hear" data-say-draft>${IC.ear}<span>Read my text</span></button>`)}`;
  }
  function songPart(L) {
    const S = L.song;
    if (!S) return "";
    return column("song", "", S.title, S.titleVi, `${source(S)}<p class="how">${esc(nice(S.note))}${vi(S.noteVi)}</p>
      <h4>Before you sing: true or false? ${vi("Trước khi hát: đúng hay sai?")}</h4>
      <ul class="facts">${S.facts.map(([en, v, pic, ok]) => `<li><img src="assets/img/${pic}.webp" alt=""><p>${esc(nice(en))}${vi(v)}</p><div class="two">
        <button type="button" class="chip" data-try="${ok ? 1 : 0}">True</button><button type="button" class="chip" data-try="${ok ? 0 : 1}">False</button></div></li>`).join("")}</ul>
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
    else body = `<p class="built-line" aria-live="polite"></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="chip tile" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <button type="button" class="chip undo" data-undo>${IC.back}<span>Undo</span></button>`;
    return `<div class="q${p.image ? " has-pic" : ""}" data-q="${esc(p.id)}">${picture}<div class="q-body">${passage}<p class="q-prompt">${esc(nice(p.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  function practice(L) {
    const list = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 6 }).map(K.prepare);
    return column("practice", "practice", "Reader’s quiz", "Câu đố bạn đọc", `<div class="qlist">${list.map(question).join("")}</div>`);
  }

  /* ---------- a lesson: one page of tomorrow's paper ---------- */
  function renderLesson(L) {
    const n = LESSONS.indexOf(L);
    const next = LESSONS[n + 1] ? [`lesson-${LESSONS[n + 1].id}`, `Turn to page ${LESSONS[n + 1].id}: ${LESSONS[n + 1].title}`, "Sang trang tiếp theo"] : ["review", "Print the Midnight Edition", "In số báo Nửa Đêm"];
    return `<div class="sheet" data-pea="lesson">
      <header class="folio"><span>The Midnight Press</span><span>Page ${esc(L.id)}</span><span>Student Book page ${L.page}</span></header>
      <div class="lead"><img src="${L.stop}" alt=""><div>
        <h2>${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="standfirst">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></div>
      ${storyPart(L)}${words(L)}${forumPart(L)}${listeningPart(L)}${grammar(L)}${pressPart(L)}${writingPart(L)}${songPart(L)}${practice(L)}
      <button type="button" class="turn" data-go="${next[0]}"><span>${esc(nice(next[1]))} ${vi(next[2])}</span>${IC.next}</button>
    </div>`;
  }

  /* ---------- the Midnight Edition: set the missing headline ---------- */
  const items = U.collect.items, HEAD = U.collect.headline || "THE PAPER IS OUT";
  const setCount = () => Math.min(store.get("blocks", 0), items.length);
  let pool = null;
  function nextQuestion() {
    if (!pool || !pool.length) pool = K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => !(U.final.skip || []).includes(q.id))));
    return K.prepare(pool.shift());
  }
  function headline(n) {
    const letters = [...HEAD].filter((c) => c !== " ").length, shown = Math.round((n / items.length) * letters);
    let k = 0;
    return `<p class="masthead-slot" aria-label="${n >= items.length ? esc(HEAD) : `${n} of ${items.length} blocks set`}">${[...HEAD].map((c) => {
      if (c === " ") return '<span class="sp"></span>';
      k++;
      return `<span class="type${k <= shown ? " is-set" : ""}">${k <= shown ? esc(c) : ""}</span>`;
    }).join("")}</p>`;
  }
  function frontpage(n) {
    return `<ol class="frontpage" aria-label="Photos on the front page">${items.map((it, i) => `<li class="${i < n ? "is-set" : ""}">${i < n
      ? `<button type="button" data-say="${esc(it.word)}"><img src="${it.image}" alt=""><span>${esc(nice(it.word))}</span></button>`
      : `<span class="empty"><span>${i + 1}</span></span>`}</li>`).join("")}</ol>`;
  }
  function edition() {
    const n = setCount(), T = U.collect, done = n >= items.length;
    return `${headline(n)}
      <p class="board-count">${esc(K.fill(T.board, { n, total: items.length }))}${vi(K.fill(T.boardVi, { n, total: items.length }))}</p>
      ${frontpage(n)}
      ${done ? `<div class="solved"><p class="solved-line">${esc(T.cheerAll)}</p><p>${esc(T.all)}${vi(T.allVi)}</p>${hear(T.cheerAll, "Read the headline")}
        <button type="button" class="chip" data-reset>${IC.reset}<span>${esc(T.again)}</span>${vi(T.againVi)}</button></div>`
      : `<p class="how">${esc(T.how)}${vi(T.howVi)}</p><div class="edition-q" data-edition>${question(nextQuestion())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    const deck = K.words().filter((w, i, all) => !w.scene && all.findIndex((x) => x.word === w.word) === i);
    return `<div class="sheet is-edition" data-pea="review">
      <header class="folio"><span>The Midnight Press</span><span>Midnight Edition</span><span>Pages 1–8</span></header>
      <div class="lead"><img src="${F.stop}" alt=""><div><h2>Print the missing headline ${vi("In tiêu đề còn thiếu")}</h2><p class="standfirst">${esc(F.intro)}${vi(F.introVi)}</p></div></div>
      ${column("edition", "", "Set the type", "Xếp chữ in", `<div id="edition">${edition()}</div>`)}
      ${column("recap", "", "Every page in one line", "Mỗi trang một mẫu câu", `<ol class="recap">${F.summary.map((s, i) => `<li><span class="rc-page">Page ${i + 1}</span><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}${s.key ? `<p class="key-rule">${esc(nice(s.key))}${vi(s.keyVi)}</p>` : ""}</li>`).join("")}</ol>`)}
      ${column("flips", "", "Say it in English", "Nói bằng tiếng Anh", `<p class="how">Read the Vietnamese, say the English, then tap to check. ${vi("Đọc tiếng Việt, nói tiếng Anh, rồi chạm để kiểm tra.")}</p>
        <ul class="flipcards">${deck.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}" data-show><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><span class="hid">${esc(nice(w.word))}</span></button></li>`).join("")}</ul>`)}
      ${column("retell", "", "Tell the story again", "Kể lại câu chuyện", F.stories.map((s) => `<h4>${esc(s.title)}${vi(s.titleVi)}</h4><ul class="retold">${s.lines.map(([who, en, v]) =>
        `<li class="${s.right.includes(who) ? "is-press" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul>`).join(""))}
    </div>`;
  }

  /* ---------- the archive and the puzzle page ---------- */
  function renderBank() {
    const tabs = [["all", "All", "Tất cả"], ...LESSONS.map((L) => [L.id, `Page ${L.id}`, `Bài ${L.id}`]), ["mix", "Mixed", "Trộn"]];
    const list = K.questions({ lesson: bankFilter, shuffle: false }).map(K.prepare);
    return `<div class="sheet is-archive" data-pea="bank">
      <details class="filter"><summary>Choose a page ${vi("Chọn bài")}</summary>
        <div class="filter-row">${tabs.map(([k, en, v]) => `<button type="button" class="chip" data-bank="${k}" aria-pressed="${bankFilter === k}">${en}${vi(v)}</button>`).join("")}</div></details>
      <p class="bank-count">${list.length} questions ${vi(`${list.length} câu hỏi`)}</p>
      <div class="qlist bank">${list.map(question).join("")}</div></div>`;
  }
  const renderGames = () => `<div class="sheet is-puzzles" data-pea="games"><header class="folio"><span>The Midnight Press</span><span>Puzzle page</span><span lang="vi">Trang trò chơi</span></header><div id="gamehost"></div></div>`;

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
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: C.brass, good: "#3d6b3a", bad: C.accent2, cool: C.accent4, line: "#d8c9ab", wood: "#6b4a2b", sky: "#ece2cc", display: "Old Standard TT", read: "Encode Sans" },
    });
  }

  /* ---------- grammar slides: a galley proof, one line at a time ---------- */
  const deck = K.slides.deck({
    el: $("#slides"),
    draw: (v) => {
      const s = v.slide;
      const pics = s.images || (s.image ? [s.image] : []);
      const art = pics.length ? `<div class="gp-pics${pics.length > 1 ? " is-many" : ""}">${pics.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : "";
      const line = (key) => (s[key] ? `<p class="gp-line">${s.hot && s.slot === key
        ? `<span class="blocks">${K.slides.marked(s[key], { from: s.from, hot: true }).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
          : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</span>`
        : blocks(s[key])}</p>` : "");
      const mark = s.mark === "→" ? "→" : s.mark === "↔" ? "↔" : s.mark === "·" ? "/" : "=";
      return `<div class="gp">
        <header class="gp-head"><span class="gp-no">Galley proof · Page ${esc(v.L ? v.L.id : "")}</span>
          <ol class="gp-ticks">${v.list.map((_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}" class="${i <= v.at ? "is-on" : ""}"${i === v.at ? ' aria-current="step"' : ""}></button></li>`).join("")}</ol>
          <button type="button" class="gp-close" data-deck="close" aria-label="Close">${IC.close}</button></header>
        <div class="gp-body${art ? "" : " is-words"}">${art}<div class="gp-text">
          ${s.top ? `<p class="gp-top">${esc(nice(s.top))}</p>` : ""}
          ${s.bad ? `<p class="gp-bad">${IC.cross}<s>${esc(nice(s.bad))}</s></p>` : ""}
          ${s.pair ? `<p class="gp-pair"><b>${esc(nice(s.pair[0]))}</b><span class="sign">${mark}</span><b>${esc(nice(s.pair[1]))}</b></p>` : ""}
          ${line("line")}${line("line2")}
          ${s.piece ? `<p class="gp-piece">${esc(nice(s.piece))} <span lang="vi">${esc(s.means)}</span></p>` : ""}
          ${s.ask ? `<p class="gp-your">Your turn ${vi("Đến lượt em")}</p><p class="gp-line">${blocks(s.ask.q)}</p>${v.shown ? `<p class="gp-line gp-answer">${blocks(s.ask.a)}</p><p class="gp-vi" lang="vi">${esc(s.aVi || "")}</p>` : `<button type="button" class="chip" data-deck="reveal">${IC.eye}<span>Show the answer</span></button>`}` : ""}
          ${s.vi ? `<p class="gp-vi" lang="vi">${esc(s.vi)}</p>` : ""}
        </div></div>
        <footer class="gp-foot"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${IC.back}<span>Back</span></button>
          <button type="button" class="gp-say" data-deck="say">${IC.ear}<span>Listen</span></button>
          <button type="button" data-deck="next"><span>${v.last ? "Send to print" : "Next"}</span>${IC.next}</button></footer></div>`;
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
    const inEdition = box.closest && box.closest("[data-edition]");
    if (right && inEdition) {
      const n = setCount();
      store.set("blocks", n + 1);
      K.say(items[n].word);
      setTimeout(() => { const el = $("#edition"); if (el) el.innerHTML = edition(); }, 900);
    } else if (inEdition && st.tries >= 2 && !right) {
      setTimeout(() => { const el = $("#edition"); if (el) el.innerHTML = edition(); }, 2400);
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
      const li = t.closest(".clip"); if (li) li.classList.add("is-heard");
      $("#nav").innerHTML = renderNav(current);
    }
    if ("show" in d) t.classList.add("is-open");
    if (d.pick) {
      const L = K.lesson(d.pick);
      picks[L.id][Number(d.i)] = Number(d.j);
      $(`#press-${L.id}`).outerHTML = pressPart(L);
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
      return;
    }
    if (d.bank) { bankFilter = d.bank; show("bank", { scroll: false }); return; }
    if ("reset" in d) { store.set("blocks", 0); pool = null; $("#edition").innerHTML = edition(); return; }

    const box = t.closest(".q");
    if (!box) return;
    const st = qState[box.dataset.q];
    if (!st || box.classList.contains("is-done") || box.classList.contains("is-shown")) return;
    if (d.answer !== undefined) {
      const right = K.judge(st.q, d.answer);
      t.classList.add(right ? "is-right" : "is-wrong");
      mark(box, right, st);
    } else if ("check" in d) {
      const val = $("input", box).value;
      if (val.trim()) mark(box, K.judge(st.q, val), st);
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
    const setOn = (on) => { b.setAttribute("aria-pressed", String(on)); store.set(key, on); apply(on); };
    setOn(store.get(key, start));
    if (b.addEventListener) b.addEventListener("click", () => setOn(!store.get(key, start)));
  };
  toggle("#viToggle", "vi", true, (on) => document.body.classList.toggle("no-vi", !on));
  toggle("#autoToggle", "auto", false, () => {});
  if (window.addEventListener) window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== current) show(h); });
})();
