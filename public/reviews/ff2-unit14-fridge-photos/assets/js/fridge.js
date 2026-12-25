/* The Photo Fridge: this unit's own design.
   A family kitchen: the fridge door is covered with photos held by magnets. Seven fruit magnets on the door's chrome rail
   are the lesson menu (a magnet gets its tick once its words are heard), word photos are faded until they are heard,
   grammar is written on the magnet board, "turn the photo over" shows yesterday on the front and today on the back,
   and the big review puts twelve photos back on an empty door.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const src = (name) => `assets/img/${name}.webp`;
  let current = VIEWS[0];

  /* ---------- drawn magnets ---------- */
  const SHINE = '<path class="m-shine" d="M15 22q3-9 11-11"/>';
  const FRUIT = {
    strawberry: `<path class="m-red" d="M32 58C18 52 8 38 9 25c1-8 9-12 23-9 14-3 22 1 23 9 1 13-9 27-23 33z"/><path class="m-leaf" d="M32 18L20 9l10 2 2-8 2 8 10-2z"/><path class="m-seed" d="M22 29h.1M32 34h.1M43 28h.1M25 42h.1M39 43h.1M32 50h.1"/>`,
    lemon: `<path class="m-yellow" d="M6 33c1-4 4-4 6-6 4-10 14-15 25-13 8 1 13 6 16 12 2 2 5 3 5 6s-3 4-5 6c-4 10-13 15-24 14-9-1-15-6-18-13-2-2-6-2-5-6z"/>`,
    apple: `<path class="m-green" d="M32 19c6-5 22-4 22 14 0 16-10 27-16 25-3-1-9-1-12 0-6 2-16-9-16-25 0-18 16-19 22-14z"/><path class="m-stem" d="M32 19c0-6 2-10 6-13"/><path class="m-leaf" d="M34 10c4-6 12-7 16-4-3 6-10 8-16 4z"/>`,
    star: `<path class="m-orange" d="M32 5l8 17 19 3-14 13 4 19-17-10-17 10 4-19L5 25l19-3z"/>`,
    grape: `<g class="m-grape">${[[20, 24], [32, 22], [44, 24], [26, 35], [39, 35], [32, 47]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g><path class="m-stem" d="M32 14V5"/><path class="m-leaf" d="M34 10c5-6 12-5 14-1-4 5-10 6-14 1z"/>`,
    plum: `<circle class="m-blue" cx="32" cy="36" r="23"/><path class="m-stem" d="M32 13c0-4 1-6 4-9"/><path class="m-leaf" d="M34 11c5-6 13-6 16-2-4 5-11 7-16 2z"/>`,
    leaf: `<path class="m-leaf" d="M9 54C7 27 25 8 56 9c2 28-16 47-42 44l-6 6z"/><path class="m-vein" d="M13 52C24 36 36 26 46 19"/>`,
  };
  const magnet = (name, cls = "") => `<svg class="fruit ${cls}" viewBox="0 0 64 64" aria-hidden="true">${FRUIT[name] || FRUIT.plum}${SHINE}</svg>`;
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19 7"/></svg>';
  /* letters of the title as alphabet magnets */
  const letters = (words) => { let k = 0; return words.map((w) => `<span class="abc-word">${[...w].map((ch) => `<span class="abc abc-${k++ % 5}">${esc(ch)}</span>`).join("")}</span>`).join(" "); };

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (s) => `<span class="blocks">${K.blocks(s, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (s) => String(s || "").split("\n").map((line) => `<p class="formula">${line.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([a, b, why]) => `<li><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span><span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (s) => (s.source ? `<p class="source">${esc(nice(s.source))}${vi(s.sourceVi)}</p>` : "");
  /* a photo print held by a magnet */
  const print = (image, alt = "", cls = "") => `<span class="print ${cls}"><img src="${image}" alt="${esc(alt)}" loading="lazy"></span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-door">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1 aria-label="${esc(U.meta.title)}"><span aria-hidden="true">${letters(U.meta.titleWords)}</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở tủ lạnh</span></button>
      </div>`;
  }

  /* ---------- the fridge rail (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((x) => h.has(`${L.id}:${x.word}`)).length; };
  function renderNav() {
    const items = LESSONS.map((L) => {
      const got = heardIn(L), all = got >= L.words.length;
      return `<li><button type="button" class="pin${all ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard">${magnet(L.magnet)}<span class="pin-tick" aria-hidden="true">${TICK}</span>
        <span class="pin-no" aria-hidden="true">Lesson ${esc(L.id)}</span><span class="pin-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "The empty door", "Ôn cả bài"], ["bank", "Question tin", "Kho câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail-wrap"><ol class="rail" aria-label="Lessons">${items}${extra}</ol></div>`;
  }

  /* ---------- words: photo prints that develop once heard ---------- */
  function card(x, L) {
    const key = `${L.id}:${x.word}`, heard = store.ticked("heard").has(key);
    return `<li class="word${heard ? " is-heard" : ""}">
      <button type="button" class="word-in" data-word="${esc(key)}" data-say="${esc(K.plain(x.say || x.word))}" aria-label="${esc(nice(x.word))}: tap to hear it">
        <img src="${x.image}" alt="" loading="lazy"><span class="word-en">${esc(nice(x.word))}</span><span class="word-vi" lang="vi">${esc(x.vi)}</span>
      </button>
      ${x.model ? listen(x.model, x.modelVi, "word-line") : ""}
    </li>`;
  }
  const vocab = (L) => panel("words", "vocab", "Words", "Từ vựng",
    `${how("Tap a photo to hear the word. The photo gets its colours back.", "Chạm vào ảnh để nghe từ. Ảnh sẽ rực rỡ trở lại.")}
     <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
     <ul class="word-grid" style="--cols:${L.cols || 3}">${L.words.map((x) => card(x, L)).join("")}</ul>`);

  /* ---------- grammar on the magnet board ---------- */
  function grammar(L) {
    const G = L.grammar;
    return panel("board", "grammar", G.title || "Grammar", G.titleVi || "Ngữ pháp",
      `<ol class="notes">${G.steps.map((s, i) => `<li class="note">
          <p class="note-step">${esc(nice(s.step))}</p>
          <div class="note-row"><div class="note-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="note-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="note-pics">${(s.images || [s.image]).map((p) => print(p)).join("")}</div></div>
          <button type="button" class="note-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- turn the photo over: yesterday, then today ---------- */
  const flips = (L) => panel("flips", "", "Turn the photo over", "Lật mặt sau bức ảnh",
    `${how("The front is yesterday. Say it, then tap the photo to see today.", "Mặt trước là hôm qua. Nói câu đó, rồi chạm vào ảnh để xem hôm nay.")}
     <ol class="flip-list">${L.flips.map(([a, en, v, b, en2, v2], i) => `<li class="flip">
       <button type="button" class="flip-card" data-flip="${i}" aria-pressed="false" aria-label="Turn the photo over">
         <span class="flip-face is-front"><img src="${src(a)}" alt="" loading="lazy"><b>Yesterday <span lang="vi">Hôm qua</span></b></span>
         <span class="flip-face is-back"><img src="${src(b)}" alt="" loading="lazy"><b>Today <span lang="vi">Hôm nay</span></b></span></button>
       <div class="flip-say">${listen(en, v, "say say-then")}${listen(en2, v2, "say say-now")}</div></li>`).join("")}</ol>`);

  /* ---------- the sentence builder ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    return panel("maker", "", "Ask and answer", "Hỏi và đáp",
      `${how(B.how, B.howVi)}
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-set">${print(r.image, "", "maker-pic")}
         <div class="maker-say">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, song, chant, magic e, listening, writing, project ---------- */
  const story = (st) => panel("story", "story", st.title, st.titleVi,
    `${how("Tap a line to hear it.", "Chạm vào câu để nghe.")}
     <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="print frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></span><figcaption>
      ${p.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</div>`).join("")}</figcaption></figure></li>`).join("")}</ol>${source(st)}`);
  const reading = (R) => panel("reading", "", R.title, R.titleVi,
    `<p class="topic">${esc(nice(R.topic || ""))}${vi(R.topicVi)}</p>
     <ol class="paras">${R.paras.map((p) => `<li class="para">${print(p.image)}${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>${source(R)}`);
  const found = new Set();
  const songPanel = (S) => panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
    `${how(S.note, S.noteVi)}<p class="listen-for">${S.listenFor.map((x) => `<button type="button" data-song="${esc(x)}" data-say="${esc(x)}" aria-pressed="${found.has(x)}">${esc(x)}</button>`).join("")}</p>
     <p class="source">Student Book page ${esc(S.page)}.${vi(`Sách học sinh trang ${S.page}.`)}</p>`);
  const chant = (S) => panel("chant", "", S.title, S.titleVi,
    `${how("Say it and clap on the long sound.", "Đọc to và vỗ tay ở âm dài.")}
     <ol class="chant-list">${S.lines.map(([en, v, pic]) => `<li>${print(src(pic))}${listen(en, v)}</li>`).join("")}</ol>${source(S)}`);
  const withE = new Set();
  const magicE = (L) => panel("magic", "", "Put the magnet e on", "Dán thêm chữ e",
    `${how("Read the short word. Tap the e magnet and read again.", "Đọc từ ngắn. Chạm vào nam châm e rồi đọc lại.")}
     <ol class="magic-list">${L.pairs.map(([a, b, va, vb], i) => {
       const on = withE.has(i), word = on ? b : a;
       return `<li class="magic-item${on ? " has-e" : ""}">${print(src(word), word)}
         <button type="button" class="magic-word" data-say="${esc(word)}" aria-label="Hear ${esc(word)}">${[...a].map((ch, k) => `<span class="abc abc-${k % 3}">${esc(ch)}</span>`).join("")}<span class="magic-slot${on ? " abc abc-3" : ""}">${on ? "e" : ""}</span></button>
         <p class="magic-vi" lang="vi">${esc(on ? vb : va)}</p>
         <button type="button" class="magic-go" data-magic="${i}" aria-pressed="${on}">${on ? "Take the e off" : "Add the e"} <span lang="vi">${on ? "Gỡ chữ e" : "Thêm chữ e"}</span></button></li>`;
     }).join("")}</ol>`, " data-magic-box");
  const heardAt = {};
  const listening = (S, L) => panel("hearing", "", S.title, S.titleVi,
    `${how("Press Listen, then tap the right costume.", "Bấm Listen rồi chạm đúng bộ trang phục.")}
     <ol class="hear-list">${S.items.map((it, i) => {
       const st = heardAt[i] || {};
       const show = [...S.choices.slice(i % S.choices.length), ...S.choices.slice(0, i % S.choices.length)];
       return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><button type="button" class="hear-go" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen ${i + 1}</span></button>
         <div class="hear-opts">${show.map((c) => `<button type="button" data-hear-pick="${esc(c)}"${st.ok && c === it.answer ? ' data-state="right"' : (st.miss || []).includes(c) ? ' data-state="wrong" disabled' : ""}><img src="${src(c)}" alt=""><span>${esc(c)}</span></button>`).join("")}</div>
         ${st.ok ? `<p class="hear-text">${esc(nice(it.say))}${vi(it.vi)}</p>` : ""}</li>`;
     }).join("")}</ol>${source(S)}`, " data-hearing");
  function writing(L) {
    const W = L.writing, kept = store.get("writing", {});
    const text = W.lines.map((l, i) => l.en.replace("___", l.options[kept[i] || 0])).join(" ");
    return panel("writing", "", W.title, W.titleVi,
      `${how(W.how, W.howVi)}
       <ol class="write-list">${W.lines.map((l, i) => { const [a, b] = l.en.split("___"), at = kept[i] || 0;
         return `<li><p>${esc(nice(a))}<b>${esc(nice(l.options[at]))}</b>${esc(nice(b))}</p><div class="write-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${at === j}">${esc(nice(o))}</button>`).join("")}</div></li>`; }).join("")}</ol>
       ${listen(text, "", "say write-read")}`, " data-writing");
  }
  const project = (P) => panel("project", "", P.title, P.titleVi,
    `<div class="project-row">${print(P.image)}<ol>${P.steps.map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ol></div>`);

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    const art = q.image ? `<img class="q-pic" src="${q.image}" alt="">` : "";
    return `<div class="q${art ? "" : " no-pic"}" data-q="${esc(q.id)}">${art}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("turn", "practice", "Your turn", "Đến lượt em",
      `<p class="turn-count">${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="turn-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       ${L.reading ? K.passage(L.id) : ""}<div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>
       <p class="turn-skip"><button type="button" data-practice="${esc(L.id)}">Next question <span lang="vi">Câu khác</span></button></p>`);
  }
  const oops = (o) => panel("oops", "", "Watch out", "Cẩn thận",
    `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="head-text"><p class="head-kicker">${magnet(L.magnet)} Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="head-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        ${print(L.stop || L.words[0].image, "", "head-pic")}</header>
      ${L.reading ? reading(L.reading) : ""}${L.song ? songPanel(L.song) : ""}${L.pairs ? magicE(L) : ""}
      ${vocab(L)}${L.story ? story(L.story) : ""}${L.chant ? chant(L.chant) : ""}
      ${L.listening ? listening(L.listening, L) : ""}${grammar(L)}${L.builder ? builder(L) : ""}${L.flips ? flips(L) : ""}${L.writing ? writing(L) : ""}${L.project ? project(L.project) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the big review" : `Next: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến phần ôn cả bài" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: put the photos back on the empty door ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const stuck = () => store.ticked("door");
  const doorQ = () => POOL[store.get("doorAt", 0) % POOL.length];
  const PINS = ["strawberry", "lemon", "apple", "star", "grape", "plum", "leaf"];
  function door() {
    const f = stuck(), full = f.size >= ITEMS.length;
    return `<div class="door${full ? " is-full" : ""}" id="door">
      <ol class="slots" aria-label="The fridge door">${ITEMS.map((x, i) => {
        const on = f.has(String(i));
        return `<li class="slot${on ? " is-on" : ""}">${on ? `${magnet(PINS[i % PINS.length])}<img src="${x.image}" alt=""><span>${esc(nice(x.word))}</span>` : '<span class="slot-dot" aria-hidden="true">?</span>'}</li>`;
      }).join("")}</ol>
      <div class="door-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="door-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="door-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-door-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card" data-flow="door"><p class="how">${esc(COL.how)}</p>${question(doorQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="head is-wide"><div class="head-text"><p class="head-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The empty door${vi("Cánh tủ lạnh trống")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("door-panel", "", "Put the photos back", "Dán ảnh trở lại", door())}
      ${panel("recap", "", "One thing from every lesson", "Mỗi bài một ý", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4>${magnet(LESSONS[i] ? LESSONS[i].magnet : "plum")} ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${story(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question tin and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question tin${vi("Kho câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99a0b", cool: C.accent2, good: C.accent2, bad: "#b3263a", wood: "#7a5540", sky: C.sky, display: "Cherry Bomb One", read: "Nunito" } });
    /* bring the open magnet into view along the rail only */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail-wrap"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: the magnet board ---------- */
  const line = (s, sl = {}) => `<p class="d-line">${K.slides.marked(s, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="mb">
      <header class="mb-top">${magnet(L.magnet)}<p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="mb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="mb-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="mb-pics">${pics.map((p) => print(p)).join("")}</div>` : ""}
        <div class="mb-text">${sl.top ? `<p class="mb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="mb-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="mb-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="mb-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Magnet board" });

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
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "door") {
      if (ok) {
        const f = stuck(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("door", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          autoSay(ITEMS[k].line);
          if (stuck().size >= ITEMS.length) { store.set("doorAt", store.get("doorAt", 0) + 1); $("#door").outerHTML = door(); return; }
        }
      }
      store.set("doorAt", store.get("doorAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-door-next>${ok ? "Next photo" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), count = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < count ? "Next one" : "Start again"} <span lang="vi">${at + 1 < count ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".word");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (key) => LESSONS.find((x) => x[key]);
  const redraw = (sel, html, focus) => { $(sel).outerHTML = html; const b = focus && $(focus); if (b) b.focus({ preventScroll: true }); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw("[data-maker]", builder(K.lesson(d.lesson)), `[data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.flip != null) { const on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(on)); return; }
    if (d.song) { found.add(d.song); t.setAttribute("aria-pressed", "true"); return; }
    if (d.magic != null) {
      const i = +d.magic, L = lessonWith("pairs");
      if (withE.has(i)) withE.delete(i); else withE.add(i);
      K.say(L.pairs[i][withE.has(i) ? 1 : 0]);
      redraw("[data-magic-box]", magicE(L), `[data-magic="${i}"]`); return;
    }
    if (d.hearPick) {
      const i = +t.closest("[data-hear]").dataset.hear, L = lessonWith("listening"), st = heardAt[i] || (heardAt[i] = { miss: [] });
      if (d.hearPick === L.listening.items[i].answer) { st.ok = true; autoSay(K.plain(L.listening.items[i].say)); } else st.miss.push(d.hearPick);
      redraw("[data-hearing]", listening(L.listening, L)); return;
    }
    if (d.write != null) { const kept = store.get("writing", {}); kept[d.write] = +d.opt; store.set("writing", kept); redraw("[data-writing]", writing(lessonWith("writing")), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), count = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % count; t.closest(".turn").outerHTML = practice(L); return; }
    if (d.doorNext != null || d.doorReset != null) { if (d.doorReset != null) { store.set("door", []); store.set("doorAt", 0); } $("#door").outerHTML = door(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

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
