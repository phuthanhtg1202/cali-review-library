/* The Fossil Dig: this unit's own screens.
   A sandpit dig room at the back of the dinosaur museum. The backbone under the top bar is the menu (one vertebra per
   lesson, then the skull, the tail and a footprint), every word is a museum label pinned to a sand tray, grammar is
   worked in the brush tray (a verb under sand: the brush shows its past form, didn’t pours the sand back), and the big
   review lifts twelve sand squares off a whole skeleton, one square per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use.
   Icons are small inline drawings; every picture is a file under assets/img/ with its prompt in ART-PROMPTS.md. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => (r.querySelectorAll ? [...r.querySelectorAll(s)] : []);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];
  let bankFilter = "all";

  /* ---------- small pieces ---------- */
  const PATHS = {
    listen: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none"/>',
    next: '<path d="M5 12h13M13 6l6 6-6 6" fill="none"/>',
    back: '<path d="M19 12H6M11 6l-6 6 6 6" fill="none"/>',
    arrow: '<path d="M4 12h14M13 7l5 5-5 5" fill="none"/>',
    check: '<path d="M4 12.5l5 5L20 6.5" fill="none"/>',
    cross: '<path d="M6 6l12 12M18 6L6 18" fill="none"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" fill="none"/>',
    brush: '<path d="M14 4l6 6-7 7-6-6z"/><path d="M7 11l-3 5 4 4 5-3" fill="none"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none"/><circle cx="12" cy="12" r="3"/>',
    bone: '<path d="M7 9.5a2.5 2.5 0 1 1 2.5-4L14.5 10.5a2.5 2.5 0 1 1 4 2.5 2.5 2.5 0 1 1-2.5 4L11 12a2.5 2.5 0 1 1-4-2.5z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/>',
    reset: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5" fill="none"/>',
    fold: '<path d="M4 7h16M4 12h16M4 17h10" fill="none"/>',
  };
  const ic = (name, alt = "") => `<svg class="ic ic-${name}" viewBox="0 0 24 24"${alt ? ` role="img" aria-label="${esc(alt)}"` : ' aria-hidden="true"'}>${PATHS[name] || ""}</svg>`;
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const hear = (text, label = "Listen") => `<button type="button" class="hear" data-say="${esc(K.plain(text))}">${ic("listen")}<span>${esc(label)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula as a row of museum tags: " + " splits tags, " → " and " ↔ " become arrows */
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|↔)\s+/).map((part) => (part === "→" ? ic("arrow", "becomes") : part === "↔" ? `<span class="plus">↔</span>`
    : part.split(/\s+\+\s+/).map((c) => `<span class="ftag">${esc(nice(c.trim()))}</span>`).join(`<span class="plus" aria-hidden="true">+</span>`))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="tray ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="tray-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const note = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-text">
        <p class="landing-label">Dig room · Family and Friends 4, Unit 3</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${ic("brush")}<span>${esc(H.start)} <span lang="vi">Bắt đầu đào</span></span></button>
      </div>`;
  }

  /* ---------- the backbone (menu) ---------- */
  function renderNav(view) {
    const heard = store.ticked("heard");
    const bone = (v, cls, label, labelVi, extra = "", art = "") => `<li class="${cls}"><button type="button" class="vert${view === v ? " is-here" : ""}" data-go="${v}"${view === v ? ' aria-current="page"' : ""}>
      ${art}<span class="vert-name">${esc(nice(label))}${vi(labelVi)}</span>${extra}</button></li>`;
    return `<ol class="spine">${LESSONS.map((L) => {
      const n = L.words.filter((w) => heard.has(`${L.id}:${w.word}`)).length, all = n === L.words.length;
      return bone(`lesson-${L.id}`, `is-lesson${all ? " is-clean" : ""}`, `Lesson ${L.id}`, L.titleVi,
        `<span class="vert-count">${n} / ${L.words.length}</span>`,
        `<span class="vert-disc" style="--clean:${Math.round((n / L.words.length) * 100)}%"><img src="${L.stop}" alt=""></span>`);
    }).join("")}
      ${bone("review", "is-skull", "Big dig", "Đào lớn", "", `<span class="vert-disc"><img src="${U.final.stop}" alt=""></span>`)}
      ${bone("bank", "is-tail", "All questions", "Kho câu hỏi", "", `<span class="vert-mark">?</span>`)}
      ${bone("games", "is-foot", "Games", "Trò chơi", "", `<span class="vert-mark">${ic("bone")}</span>`)}
    </ol>`;
  }

  /* ---------- words: museum labels pinned to the tray ---------- */
  function plaque(L, w) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="plaque${heard ? " is-heard" : ""}${w.sound ? ` s-${w.sound}` : ""}">
      <button type="button" class="plaque-face" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || (w.base ? `${w.base}. ${w.word}` : w.word)))}" aria-label="Hear ${esc(w.word)}">
        <span class="plaque-pic"><img src="${esc(w.image)}" alt="${esc(w.word)}"></span>
        <span class="plaque-label">${w.base ? `<span class="plaque-base">${esc(w.base)} ${ic("arrow")}</span>` : ""}<span class="plaque-word">${esc(nice(w.word))}</span>${vi(w.vi)}</span>
        <span class="plaque-tick">${ic("bone", heard ? "heard" : "")}</span></button>
      ${w.model ? listen(w.model, w.modelVi, "plaque-say") : ""}
    </li>`;
  }
  const words = (L) => panel("vocab", "vocab", "New words", "Từ mới", `<p class="how">Tap a label to hear it. A bone means you heard it. ${vi("Chạm nhãn để nghe. Có hình khúc xương là em đã nghe rồi.")}</p><ul class="plaques" style="--cols:${L.cols || 4}">${L.words.map((w) => plaque(L, w)).join("")}</ul>`);

  /* ---------- grammar: dig notes ---------- */
  const arrows = (rows) => `<div class="struct"><p class="struct-h">General structure ${vi("Cấu trúc chung")}</p><ol>${rows.map(([a, b, why], i) =>
    `<li><span class="s-n">${i + 1}</span><span class="s-from">${esc(nice(a))}</span>${ic("arrow", "becomes")}<span class="s-to">${esc(nice(b))}</span><span class="s-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>`;
  function grammar(L) {
    const g = L.grammar, steps = (g && g.steps) || [];
    if (!steps.length) return "";
    const body = steps.map((s, i) => `<article class="step">
      <p class="step-num">${esc(nice(s.step.split(" · ")[0]))}</p>
      <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
      ${formula(s.formula)}
      ${arrows(s.arrows || [])}
      <div class="step-body">
        <div class="step-pics">${(s.images || (s.image ? [s.image] : [])).map((src) => `<img src="${src}" alt="">`).join("")}</div>
        <div><p class="step-en">${esc(nice(s.en))}</p><p class="step-vi" lang="vi">${esc(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ul></div>
      </div>
      <button type="button" class="slides-open" data-deck-open="${L.id}" data-step="${i + 1}">${ic("eye")}<span>Step by step ${vi("Xem từng bước")}</span></button>
    </article>`).join("");
    return panel("grammar", "grammar", g.title || "Grammar", g.titleVi || "Ngữ pháp", `<div class="steps">${body}</div>${L.oops ? oops(L.oops) : ""}`);
  }
  const oops = (o) => `<div class="oops"><p class="oops-wrong">${ic("cross", "wrong")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ic("check", "right")}<b>${esc(nice(o.right))}</b></p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`;

  /* ---------- the brush tray: pick a verb and did / didn’t, the brush shows the past ---------- */
  const PAST = {};
  K.words().forEach((w) => { if (w.base) PAST[w.base] = w.word; });
  const picks = {};
  function brushTray(L) {
    const B = L.builder;
    if (!B) return "";
    const p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const r = K.row(B, p) || B.rows[0];
    const pickers = B.pickers.map((pk, i) => `<fieldset class="pick"><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) =>
      `<button type="button" data-pick="${L.id}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("");
    const first = B.pickers[0].options[p[0]], picture = first.image;
    const base = first.label, past = PAST[base], no = /n’t|n't/.test(B.pickers[1] ? B.pickers[1].options[p[1]].label : "");
    const sand = past ? `<p class="sand-line" aria-label="${esc(no ? `didn’t ${base}` : `${base} becomes ${past}`)}">
        <span class="sand ${no ? "is-covered" : "is-brushed"}"><s>${esc(base)}</s>${ic("arrow")}<b>${esc(past)}</b></span>
        <span class="sand-note">${no ? `didn’t + ${esc(base)} ${vi("cát phủ lại: dùng động từ nguyên mẫu")}` : `${esc(base)} → ${esc(past)} ${vi("phủi cát: thấy dạng quá khứ")}`}</span></p>` : "";
    return panel("brush", "", "The brush tray", "Khay phủi cát", `<p class="how">${esc(nice(B.how))}${vi(B.howVi)}</p>${pickers}
      <div class="tray-stage">${picture ? `<img src="${picture}" alt="">` : ""}<div>${sand}<p class="built">${blocks(r.q)}</p><p class="built-vi" lang="vi">${esc(r.qVi)}</p>
        ${r.a ? `<p class="built is-answer">${blocks(r.a)}</p><p class="built-vi" lang="vi">${esc(r.aVi || "")}</p>` : ""}
        ${hear([K.sentence(r.q), r.a ? K.sentence(r.a) : ""].join(" ").trim())}</div></div>`, ` id="tray-${L.id}"`);
  }

  /* ---------- the book's own parts ---------- */
  function storyPart(L) {
    const S = L.story;
    if (!S) return "";
    return panel("story", "story", S.title, S.titleVi, `${note(S)}<ol class="panels">${S.panels.map((p, i) => `<li><figure><img src="${p.image}" alt="${esc(p.alt)}"><figcaption>${i + 1}</figcaption></figure><ul>${p.lines.map(([who, en, v]) =>
      `<li class="${S.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></li>`).join("")}</ol>`);
  }
  function songPart(L) {
    const S = L.song;
    if (!S) return "";
    const all = S.lines.map((l) => l[0]);
    return panel("song", "", S.title, S.titleVi, `${note(S)}<p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(all.map(K.plain)))}">${ic("listen")}<span>Hear it all</span></button>
      <ol class="verse">${S.lines.map(([en, v]) => `<li>${listen(en, v, "line")}</li>`).join("")}</ol>
      <h4>Which word is it? ${vi("Từ còn thiếu là gì?")}</h4>
      <ol class="gaps">${S.gaps.map((g, i) => {
        const two = i % 2 ? [g.other, g.answer] : [g.answer, g.other];
        return `<li><p>${esc(nice(g.line))}</p><div class="two">${two.map((t) => `<button type="button" class="chip" data-try="${t === g.answer ? 1 : 0}">${esc(nice(t))}</button>`).join("")}</div></li>`;
      }).join("")}</ol>`);
  }
  const SOUNDS = ["f", "ph"];
  function chantPart(L) {
    const S = L.chant;
    if (!S) return "";
    return panel("chant", "", S.title, S.titleVi, `${note(S)}
      <button type="button" class="hear" data-say-all="${esc(JSON.stringify(S.lines.map((l) => K.plain(l[0]))))}">${ic("listen")}<span>Hear the chant</span></button>
      <ol class="verse">${S.lines.map(([en, v]) => `<li>${listen(en, v, "line")}</li>`).join("")}</ol>
      <h4>f or ph? ${vi("Từ này viết bằng f hay ph?")}</h4>
      <ul class="sort">${L.words.map((w) => `<li><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><div class="two">${SOUNDS.map((s) =>
        `<button type="button" class="chip" data-try="${s === w.sound ? 1 : 0}" data-say="${s === w.sound ? esc(w.word) : ""}" aria-label="${esc(w.vi)}: ${s}">${s}</button>`).join("")}</div></li>`).join("")}</ul>`);
  }
  function readingPart(L) {
    const R = L.reading;
    if (!R) return "";
    return panel("reading", "", R.title, R.titleVi, `${note(R)}
      <h4>Before you read: true or false? ${vi("Đoán trước khi đọc: đúng hay sai?")}</h4>
      <ul class="guesses">${R.ideas.map((d) => `<li><p>${esc(d.line)}${vi(d.vi)}</p><div class="two">${[true, false].map((v) =>
        `<button type="button" class="chip" data-try="${v === d.yes ? 1 : 0}">${v ? "True" : "False"}</button>`).join("")}</div></li>`).join("")}</ul>
      <div class="paras">${R.parts.map((p) => `<article><img src="${p.image}" alt=""><h4>${esc(p.heading)}${vi(p.headingVi)}</h4><p class="para">${esc(p.en)}</p><p class="para-vi" lang="vi">${esc(p.vi)}</p>${hear(p.en)}</article>`).join("")}</div>
      <h4>Match the halves ${vi("Nối hai nửa câu")}</h4>
      <ol class="halves">${R.halves.map((h, i) => {
        const three = [h.end, ...h.others], order = [i % 3, (i + 1) % 3, (i + 2) % 3].map((k) => three[k]);
        return `<li><p>${esc(h.start)} …</p><div class="two">${order.map((t) => `<button type="button" class="chip" data-try="${t === h.end ? 1 : 0}" data-say="${t === h.end ? esc(`${h.start} ${h.end}`) : ""}">${esc(t)}</button>`).join("")}</div></li>`;
      }).join("")}</ol>`);
  }
  function listeningPart(L) {
    const S = L.listening;
    if (!S) return "";
    return `${panel("listening", "", S.title, S.titleVi, `${note(S)}
      <button type="button" class="hear big" data-say-all="${esc(JSON.stringify(S.script.map((l) => K.plain(l.replace(/^\w+: /, "")))))}">${ic("listen")}<span>Play the children</span></button>
      <p class="how">Tap the pictures in the order you hear them. ${vi("Chạm vào tranh theo đúng thứ tự em nghe.")}</p>
      <ul class="order" data-order>${S.pictures.map((p) => `<li><button type="button" data-ordinal="${p.order}" data-say="${esc(p.en)}"><img src="${p.image}" alt="${esc(p.alt)}"><b class="order-letter">${p.id}</b><span class="order-num"></span></button></li>`).join("")}</ul>
      <p class="feedback" aria-live="polite"></p>`)}
      ${panel("speaking", "", "Who went where?", "Bạn nào đi đâu?", `<p class="how">Ask a friend: Where did Jane go? What did she like? Tap a picture to check. ${vi("Hỏi bạn: Jane đã đi đâu? Bạn ấy thích gì? Chạm tranh để kiểm tra.")}</p>
      <ul class="daypics">${S.speaking.map((p) => `<li><button type="button" data-say="${esc(p.en)}" data-show><img src="${p.image}" alt="${esc(p.alt)}"><span class="hid">${esc(p.en)}${vi(p.vi)}</span></button></li>`).join("")}</ul>`)}`;
  }
  function writingPart(L) {
    const W = L.writing;
    if (!W) return "";
    return `${panel("bangs", "", "Feelings or instructions?", "Cảm xúc hay lời nhắc?", `<p class="how">Every sentence ends with ! Is it a feeling (F) or an instruction (I)? ${vi("Câu nào cũng có dấu ! Đó là cảm xúc (F) hay lời ra lệnh, nhắc nhở (I)?")}</p>
      <ol class="bangs">${W.bangs.map((b) => `<li><p>${esc(nice(b.line))}</p><div class="two">${["F", "I"].map((k) =>
        `<button type="button" class="chip" data-try="${k === b.kind ? 1 : 0}" aria-label="${esc(b.line)}: ${k === "F" ? "feeling" : "instruction"}">${k}</button>`).join("")}</div></li>`).join("")}</ol>`)}
      ${panel("writing", "", W.title, W.titleVi, `<p class="how">${esc(W.note)}${vi(W.noteVi)}</p>
      <div class="frames">${W.frames.map((f, i) => `<fieldset class="pick"><legend>${esc(nice(f.before))} … </legend>${f.options.map((o) =>
        `<button type="button" data-frame="${i}" data-value="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}</fieldset>`).join("")}</div>
      <p class="notebook" id="notebook" data-frames="${W.frames.length}">${W.frames.map((f, i) => `<span data-slot="${i}">${esc(nice(f.before))} <b>______</b>${esc(f.after)}</span>`).join(" ")}</p>
      <button type="button" class="hear" data-say-notebook>${ic("listen")}<span>Read my trip</span></button>`)}`;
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
    else if (p.mode === "blank") body = `<div class="blank"><input type="text" autocomplete="off" autocapitalize="off" aria-label="Your answer"><button type="button" class="chip" data-check>${ic("check")}<span>Check</span></button></div>`;
    else body = `<p class="built-line" aria-live="polite"></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="chip" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <button type="button" class="chip undo" data-undo>${ic("back")}<span>Undo</span></button>`;
    return `<div class="q" data-q="${esc(p.id)}">${passage}${picture}<p class="q-prompt">${esc(nice(p.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div>`;
  }
  function practice(L) {
    const list = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 6 }).map(K.prepare);
    return panel("practice", "practice", "Try it", "Luyện tập", `<div class="qlist">${list.map(question).join("")}</div>`);
  }

  /* ---------- lessons ---------- */
  function renderLesson(L) {
    const n = LESSONS.indexOf(L);
    const next = LESSONS[n + 1] ? [`lesson-${LESSONS[n + 1].id}`, `Next dig: ${LESSONS[n + 1].title}`, "Ô đào tiếp theo"] : ["review", "Go to the big dig", "Đến buổi đào lớn"];
    return `<div class="square" data-pea="lesson">
      <header class="square-head"><img src="${L.stop}" alt=""><div><p class="square-num">Dig square ${L.id}</p><h2>${esc(nice(L.title))}${vi(L.titleVi)}</h2>
        <p>${esc(nice(L.sub))}${vi(L.subVi)}</p><p class="page-ref">Lesson ${L.id}, Student Book page ${L.page}</p></div></header>
      ${words(L)}${storyPart(L)}${grammar(L)}${brushTray(L)}${songPart(L)}${chantPart(L)}${readingPart(L)}${listeningPart(L)}${writingPart(L)}${practice(L)}
      <button type="button" class="turn" data-go="${next[0]}"><span>${esc(nice(next[1]))} ${vi(next[2])}</span>${ic("next")}</button>
    </div>`;
  }

  /* ---------- the big dig: twelve squares of sand over the skeleton ---------- */
  const items = U.collect.items;
  const dug = () => Math.min(store.get("dug", 0), items.length);
  let pool = null;
  function nextQuestion() {
    if (!pool || !pool.length) pool = K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => !(U.final.skip || []).includes(q.id))));
    return K.prepare(pool.shift());
  }
  function digBoard(n) {
    return `<div class="pit"><img class="pit-pic" src="${U.final.stop}" alt="A whole dinosaur skeleton lying in the sand">
      <ol class="pit-grid" aria-label="Sand squares">${items.map((it, i) => `<li class="${i < n ? "is-dug" : ""}">${i < n
        ? `<button type="button" data-say="${esc(it.word)}"><span>${esc(it.word)}</span></button>`
        : `<span class="sandsq">${ic("lock", "still under sand")}<span>${i + 1}</span></span>`}</li>`).join("")}</ol></div>`;
  }
  function quest() {
    const n = dug(), T = U.collect, done = n >= items.length;
    return `${digBoard(n)}
      <p class="board-count">${esc(K.fill(T.board, { n, total: items.length }))}${vi(K.fill(T.boardVi, { n, total: items.length }))}</p>
      ${done ? `<div class="solved"><p class="solved-line">${esc(T.cheerAll)}</p><p>${esc(T.all)}${vi(T.allVi)}</p>${hear(T.cheerAll, "Hear it")}
        <button type="button" class="chip" data-reset>${ic("reset")}<span>${esc(T.again)}</span></button></div>`
      : `<p class="how">${esc(T.how)}${vi("Mỗi câu trả lời đúng nhấc một ô cát.")}</p><div class="quest-q" data-quest>${question(nextQuestion())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    const deck = K.words().filter((w, i, all) => all.findIndex((x) => x.word === w.word) === i);
    return `<div class="square" data-pea="review">
      <header class="square-head"><img src="${F.stop}" alt=""><div><p class="square-num">The big dig</p><h2>Rebuild the dinosaur ${vi("Ghép lại con khủng long")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("quest", "", "Lift the sand", "Nhấc lớp cát", `<div id="quest">${quest()}</div>`)}
      ${panel("recap", "", "What we can say", "Mẫu câu cả bài", `<ul class="recap">${F.summary.map((s) => `<li><h4>${esc(s.lesson)}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}</li>`).join("")}</ul>`)}
      ${panel("cards", "", "Say the word", "Nói từ tiếng Anh", `<p class="how">Say it in English, then tap to check. ${vi("Nói bằng tiếng Anh rồi chạm để kiểm tra.")}</p>
        <ul class="flips">${deck.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}" data-show><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><span class="hid">${esc(nice(w.word))}</span></button></li>`).join("")}</ul>`)}
      ${panel("retell", "", "Tell the story again", "Kể lại truyện", F.stories.map((s) => `<h4>${esc(s.title)}${vi(s.titleVi)}</h4><ul class="retold">${s.lines.map(([who, en, v]) =>
        `<li class="${s.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul>`).join(""))}
    </div>`;
  }

  /* ---------- questions and games ---------- */
  function renderBank() {
    const tabs = [["all", "All", "Tất cả"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}`, `Bài ${L.id}`]), ["mix", "Mixed", "Trộn"]];
    const list = K.questions({ lesson: bankFilter, shuffle: false }).map(K.prepare);
    return `<div class="square" data-pea="bank">
      <details class="filter"><summary>${ic("fold")}<span>Choose a lesson ${vi("Chọn bài")}</span></summary>
        <div class="filter-row">${tabs.map(([k, en, v]) => `<button type="button" class="chip" data-bank="${k}" aria-pressed="${bankFilter === k}">${en}${vi(v)}</button>`).join("")}</div></details>
      <p class="bank-count">${list.length} questions ${vi(`${list.length} câu hỏi`)}</p>
      <div class="qlist bank">${list.map(question).join("")}</div></div>`;
  }
  const renderGames = () => `<div class="square" data-pea="games"><header class="square-head"><img src="${U.hero.image}" alt=""><div><p class="square-num">Rest stop</p><h2>Games ${vi("Trò chơi")}</h2></div></header><div id="gamehost"></div></div>`;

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
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#a8681c", good: C.good, bad: "#b8402a", cool: C.accent2, line: "#d9ccb2", wood: "#9a6a3a", sky: "#dbe7ef", display: "Bevan", read: "Readex Pro" },
    });
  }

  /* ---------- grammar slides: a specimen drawer pulled out one label at a time ---------- */
  const deck = K.slides.deck({
    el: $("#slides"),
    draw: (v) => {
      const s = v.slide;
      const art = s.images ? `<div class="sl-pics">${s.images.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : s.image ? `<div class="sl-pics"><img src="${s.image}" alt=""></div>` : "";
      const line = (key) => (s[key] ? `<p class="sl-line">${s.hot && s.slot === key
        ? `<span class="blocks">${K.slides.marked(s[key], { from: s.from, hot: true }).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
          : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</span>`
        : blocks(s[key])}</p>` : "");
      const mark = s.mark === "→" ? ic("arrow", "becomes") : s.mark === "↔" ? `<span class="mk">↔</span>` : `<span class="mk">=</span>`;
      return `<div class="drawer">
        <header><ol class="sl-steps">${v.list.map((_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""}>${i < v.at ? ic("bone") : ""}</button></li>`).join("")}</ol>
          <button type="button" class="sl-close" data-deck="close" aria-label="Close">${ic("close")}</button></header>
        <div class="sl-body">${art}<div class="sl-text">
          ${s.top ? `<p class="sl-top">${esc(nice(s.top))}</p>` : ""}
          ${s.bad ? `<p class="sl-bad">${ic("cross", "wrong")}<s>${esc(nice(s.bad))}</s></p>` : ""}
          ${s.pair ? `<p class="sl-pair"><b>${esc(nice(s.pair[0]))}</b>${mark}<b>${esc(nice(s.pair[1]))}</b></p>` : ""}
          ${line("line")}${line("line2")}
          ${s.piece ? `<p class="sl-piece">${esc(nice(s.piece))} <span lang="vi">${esc(s.means)}</span></p>` : ""}
          ${s.ask ? `<p class="sl-line">${blocks(s.ask.q)}</p>${v.shown ? `<p class="sl-line sl-answer">${blocks(s.ask.a)}</p><p class="sl-vi" lang="vi">${esc(s.aVi || "")}</p>` : `<button type="button" class="chip" data-deck="reveal">${ic("brush")}<span>Brush off the answer</span></button>`}` : ""}
          ${s.vi ? `<p class="sl-vi" lang="vi">${esc(s.vi)}</p>` : ""}
        </div></div>
        <footer><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}<span>Back</span></button>
          <button type="button" class="sl-say" data-deck="say">${ic("listen")}<span>Listen</span></button>
          <button type="button" data-deck="next"><span>${v.last ? "Done" : "Next"}</span>${ic("next")}</button></footer></div>`;
    },
  });

  /* ---------- show a view ---------- */
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    const main = $("#page");
    main.innerHTML = render(current);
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
      fb.innerHTML = `${ic("check")}<span>Yes! ${vi("Đúng rồi!")}</span>`;
    } else {
      const give = st.tries >= 2;
      fb.innerHTML = `${ic("cross")}<span>${give ? `The answer is <b>${esc(nice(st.q.answer))}</b>. ${vi("Đây là đáp án.")}` : `${st.q.hint ? esc(nice(st.q.hint)) : "Try again."} ${vi("Thử lại nhé.")}`}</span>`;
      if (give) box.classList.add("is-shown");
    }
    if (right && store.get("auto", false) && K.spoken(st.q)) K.say(K.spoken(st.q));
    if (right && box.closest && box.closest("[data-quest]")) {
      const n = dug();
      store.set("dug", n + 1);
      K.say(items[n].word);
      setTimeout(() => { const q = $("#quest"); if (q) q.innerHTML = quest(); }, 900);
    } else if (st.tries >= 2 && !right && box.closest && box.closest("[data-quest]")) {
      setTimeout(() => { const q = $("#quest"); if (q) q.innerHTML = quest(); }, 2400);
    }
  }

  function onClick(e) {
    const t = e.target.closest && e.target.closest("button, summary");
    if (!t) return;
    const d = t.dataset;
    if (d.go) { show(d.go); return; }
    if (d.deckOpen) { deck.open(d.deckOpen, { step: Number(d.step), from: t }); return; }
    if (d.sayAll) { K.say(JSON.parse(d.sayAll)); return; }
    if ("sayNotebook" in d) { K.say($("#notebook").textContent.replace(/_+/g, "")); return; }
    if (d.word) {
      store.tick("heard", d.word);
      const li = t.closest(".plaque"); if (li) li.classList.add("is-heard");
      $("#nav").innerHTML = renderNav(current);
    }
    if ("show" in d) t.classList.add("is-open");
    if (d.pick) {
      const L = K.lesson(d.pick);
      picks[L.id][Number(d.i)] = Number(d.j);
      $(`#tray-${L.id}`).outerHTML = brushTray(L);
      const r = K.row(L.builder, picks[L.id]); if (r) K.say(r.a ? [K.sentence(r.q), K.sentence(r.a)] : K.sentence(r.q));
      return;
    }
    if (d.try !== undefined) {
      const ok = d.try === "1";
      t.classList.add(ok ? "is-right" : "is-wrong");
      t.setAttribute("aria-label", `${t.textContent}: ${ok ? "right" : "try again"}`);
      return;
    }
    if (d.ordinal) {
      const list = t.closest("[data-order]"), fb = list.parentNode.querySelector(".feedback");
      const done = $$("button.is-right", list).length;
      if (Number(d.ordinal) === done + 1) {
        t.classList.remove("is-wrong"); t.classList.add("is-right"); $(".order-num", t).textContent = String(done + 1);
        fb.innerHTML = done + 1 === $$("button", list).length ? `${ic("check")}<span>All in order! ${vi("Đúng hết thứ tự rồi!")}</span>` : "";
      } else if (!t.classList.contains("is-right")) {
        fb.innerHTML = `${ic("cross")}<span>Listen again. Who comes next? ${vi("Nghe lại nhé. Bạn nào nói tiếp theo?")}</span>`;
      }
      return;
    }
    if (d.frame !== undefined) {
      const book = $("#notebook"), slot = $(`[data-slot="${d.frame}"] b`, book);
      $$("button", t.parentNode).forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      if (slot) slot.textContent = d.value;
      return;
    }
    if (d.bank) { bankFilter = d.bank; show("bank", { scroll: false }); return; }
    if ("reset" in d) { store.set("dug", 0); pool = null; $("#quest").innerHTML = quest(); return; }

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
