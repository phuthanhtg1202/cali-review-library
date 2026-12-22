/* Farm Show: this unit's own design.
   A village farm show in plasticine. The lessons are prize rosettes tied along a split-rail fence (a finished one
   turns gold in the middle), words stand in show pens, grammar is written on the judge's clipboard, two animals go
   on a wooden seesaw to see who is bigger, and the big review pins a rosette on every winner. Rosettes, fence,
   seesaw and door are drawn here; the pictures are in assets/img/.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors, SIZE = U.sizes || {};
  const SHORT = { 1: "Animals", 2: "Bigger", 3: "Loud, quiet", 4: "ee sound", 5: "Farm trip", 6: "Feelings", 7: "Party" };
  const RIBBON = { 1: "#14679f", 2: "#b8322a", 3: "#2b7a2f", 4: "#7a3f9d", 5: "#c2621c", 6: "#c23b6a", 7: "#1f7a7a" };
  const cut = (a) => `assets/img/cut-${a}.webp`;
  let current = VIEWS[0];

  /* ---------- the rosette ---------- */
  const petals = (n, r, size) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2;
    return `<circle cx="${(50 + r * Math.cos(a)).toFixed(1)}" cy="${(46 + r * Math.sin(a)).toFixed(1)}" r="${size}"/>`; }).join("");
  const rosette = (label, color, { gold = false, cls = "" } = {}) => `<svg class="rosette ${cls}" viewBox="0 0 100 130" aria-hidden="true" focusable="false">
    <g fill="${color}"><path d="M34 70L18 122l16-8 10 14 10-50z"/><path d="M66 70l16 52-16-8-10 14-10-50z"/>${petals(16, 36, 10)}<circle cx="50" cy="46" r="36"/></g>
    <circle cx="50" cy="46" r="31" fill="#fff"/><circle cx="50" cy="46" r="26" fill="${gold ? C.accent1 : "#fff6d6"}" stroke="${gold ? "#c98f00" : color}" stroke-width="3"/>
    ${label === "" ? "" : `<text x="50" y="46" dy=".36em" text-anchor="middle" font-size="${String(label).length > 1 ? 24 : 32}">${esc(label)}</text>`}</svg>`;

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((line) => `<p class="formula">${line.split(/\s+(→|\/)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>' : part === "/" ? '<span class="then">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-label="becomes">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (s) => (s.source ? `<p class="source">${esc(nice(s.source))}${vi(s.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-board">
        <div class="landing-rosette">${rosette("★", "#b8322a", { gold: true })}</div>
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <p class="landing-course">${esc(U.meta.course)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở cổng nào!</span></button>
      </div>`;
  }

  /* ---------- the fence of rosettes (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((x) => h.has(`${L.id}:${x.word}`)).length; };
  const EXTRA = [["review", "Big review", "Ôn tập", '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3v1a4 4 0 0 0 4 4M17 6h4v1a4 4 0 0 1-4 4M12 14v4M8 20h8"/>'],
    ["bank", "Questions", "Câu hỏi", '<path d="M8 4h8v3H8zM6 5H5v15h14V5h-1M8 11h8M8 15h5"/>'],
    ["games", "Games", "Trò chơi", '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>']];
  function renderNav() {
    const rosettes = LESSONS.map((L) => {
      const got = heardIn(L), all = got >= L.words.length;
      return `<li><button type="button" class="post${all ? " is-gold" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard">${rosette(L.id, RIBBON[L.id], { gold: all })}
        <span class="tag" aria-hidden="true">${esc(SHORT[L.id] || nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = EXTRA.map(([v, t, tv, icon]) => `<li class="is-extra"><button type="button" class="post stand" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span class="tag"><span>${t}</span><span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="fence-wrap"><ol class="fence" aria-label="Lessons">${rosettes}${extra}</ol></div>`;
  }

  /* ---------- words: one show pen each ---------- */
  function card(x, L) {
    const key = `${L.id}:${x.word}`, heard = store.ticked("heard").has(key);
    return `<li class="pen${heard ? " is-heard" : ""}">
      <button type="button" class="pen-in" data-word="${esc(key)}" data-say="${esc(K.plain(x.say || x.word))}" aria-label="${esc(nice(x.word))}: tap to hear it">
        <span class="pen-pic"><img src="${x.image}" alt="" loading="lazy"><span class="pen-rail" aria-hidden="true"></span></span>
        <span class="pen-tag"><span class="pen-en">${esc(nice(x.word))}</span><span class="pen-vi" lang="vi">${esc(x.vi)}</span></span>
        <span class="pen-win">${rosette("", "#b8322a", { gold: true })}</span>
      </button>
      ${x.model && x.model !== x.word ? listen(x.model, x.modelVi, "pen-line") : ""}
    </li>`;
  }
  const vocab = (L) => panel("words", "vocab", "Words", "Từ vựng",
    `${how("Tap a pen to hear the word. Every word you hear wins a rosette.", "Chạm vào chuồng để nghe. Mỗi từ đã nghe được gắn một chiếc nơ.")}
     <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
     <ul class="pens${L.id === "7" ? " is-talk" : ""}" style="--cols:${L.cols || 3}">${L.words.map((x) => card(x, L)).join("")}</ul>`);

  /* ---------- grammar on the judge's clipboard ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("notes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="boards">${G.steps.map((s, i) => `<li class="clipboard">
          <span class="clip" aria-hidden="true"></span>
          <div class="sheet">
            <h4><span class="step-no" aria-hidden="true">${i + 1}</span><span>${esc(nice(s.title))}${vi(s.titleVi)}</span></h4>
            <div class="sheet-row"><div class="sheet-body">
              <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
              <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
              <div class="ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
              <div class="sheet-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the builders: the counting pen, the seesaw, the barn door ---------- */
  const picks = {}, opened = {};
  const lines = (r) => `<div class="maker-say">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div>`;
  const pickers = (L, B, p) => `<div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>`;
  const legend = (B) => `<p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`;
  /* one end of the plank: the animal stands on it, taller if it is bigger */
  const rider = (a, side) => `<span class="rider is-${side}" style="--h:${(SIZE[a] || 3) / 6}"><img src="${cut(a)}" alt="${esc(a)}"></span>`;
  const seesaw = (a, b) => {
    const tilt = Math.sign((SIZE[b] || 0) - (SIZE[a] || 0)) * 9;
    return `<div class="seesaw" style="--tilt:${tilt}deg" role="img" aria-label="The ${a} and the ${b} on a seesaw. The ${tilt > 0 ? b : a} goes down.">
      <div class="plank">${rider(a, "a")}${rider(b, "b")}</div><div class="pivot" aria-hidden="true"></div><div class="ground" aria-hidden="true"></div>
      <p class="seesaw-names" aria-hidden="true"><span>${esc(a)}</span><span>${esc(b)}</span></p></div>`;
  };
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    if (r.pair) return panel("maker is-seesaw", "", "The seesaw", "Bập bênh",
      `${how(B.how, B.howVi)}${pickers(L, B, p)}${seesaw(r.pair[0], r.pair[1])}${lines(r)}${legend(B)}`, ` data-maker="${esc(L.id)}"`);
    if (r.count) return panel("maker", "", "Ask and answer", "Hỏi và đáp",
      `${how(B.how, B.howVi)}${pickers(L, B, p)}
       <div class="maker-set"><div class="countpen is-${r.count}">${Array.from({ length: r.count }, () => `<img src="${r.image}" alt="">`).join("")}</div>${lines(r)}</div>${legend(B)}`, ` data-maker="${esc(L.id)}"`);
    const animal = String(r.a).replace(/.*the (\w+).*/, "$1"), open = opened[L.id] === p[0];
    return panel("maker is-door", "", "Who is behind the door?", "Ai ở sau cánh cửa?",
      `${how(B.how, B.howVi)}${pickers(L, B, p)}
       <div class="maker-set"><div class="barn${open ? " is-open" : ""}">
          <img class="barn-in" src="assets/img/${animal}.webp" alt="${open ? esc(animal) : ""}"${open ? "" : ' aria-hidden="true"'}>
          <span class="barn-door is-l" aria-hidden="true"></span><span class="barn-door is-r" aria-hidden="true"></span>
          ${open ? "" : `<button type="button" class="barn-open" data-door="${esc(L.id)}">Open the door <span lang="vi">Mở cửa</span></button>`}</div>
          <div class="maker-say">${[[r.q, r.qVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}
            ${open ? `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(r.a)))}">${blocks(r.a)}${vi(r.aVi)}</button>` : ""}</div></div>${legend(B)}`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the story, the song, the chant, the letter, listening, writing ---------- */
  const story = (st) => panel("story", "story", st.title, st.titleVi,
    `${how("Tap a line to hear it.", "Chạm vào câu để nghe.")}
     <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><span class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></span>
      <div class="talk">${p.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say bubble")}</div>`).join("")}</div></li>`).join("")}</ol>${source(st)}`);
  const songPanel = (S) => panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
    `<div class="song-row"><svg class="horn" viewBox="0 0 120 100" aria-hidden="true"><path d="M8 40h18l46-28v76L26 60H8z"/><path d="M84 32c8 10 8 26 0 36M96 22c14 16 14 40 0 56"/></svg>
     <div>${how(S.note, S.noteVi)}<p class="listen-for">${S.listenFor.map((x) => `<button type="button" data-say="${esc(x)}">${esc(x)}</button>`).join("")}</p></div></div>
     <p class="source">Student Book page ${esc(S.page)}.${vi(`Sách học sinh trang ${S.page}.`)}</p>`);
  const chant = (S) => panel("chant", "", S.title, S.titleVi,
    `${how("Read it loud. Make the long eee sound last.", "Đọc to. Kéo dài âm i trong các từ có ee.")}
     <img class="chant-pic" src="${S.image}" alt="" loading="lazy">
     <ol class="chant-lines">${S.lines.map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ol>${source(S)}`);
  const said = { ideas: new Set(), checks: {} };
  function reading(R) {
    const B = R.before;
    return panel("reading", "", R.title, R.titleVi,
      `<div class="before"><p class="before-q">${esc(nice(B.q))}${vi(B.vi)}</p>
         <div class="ideas">${B.ideas.map(([name, image, ok], i) => `<button type="button" data-idea="${i}" aria-pressed="${said.ideas.has(i)}"${said.ideas.has(i) ? ` data-state="${ok ? "right" : "wrong"}"` : ""}><img src="assets/img/${image}.webp" alt=""><span>${esc(nice(name))}</span></button>`).join("")}</div></div>
       <div class="letter">${R.paras.map((p) => `<div class="para">${listen(p.en, p.vi, "say para-text")}<img src="${p.image}" alt="" loading="lazy"></div>`).join("")}</div>
       <div class="checks"><p class="checks-h">Yes or no? <span lang="vi">Đúng hay sai?</span></p><ol>${R.checks.map((c, i) => {
         const g = said.checks[i];
         return `<li class="chk${g != null ? (g === c.yes ? " is-right" : " is-wrong") : ""}" data-chk="${i}"><p>${esc(nice(c.s))}${vi(c.vi)}</p>
           <div class="chk-btns"><button type="button" data-yes="1" aria-pressed="${g === true}">yes</button><button type="button" data-yes="0" aria-pressed="${g === false}">no</button></div>
           ${g != null ? `<p class="proof">${g === c.yes ? "Right. " : "Read again. "}<q>${esc(nice(c.proof))}</q></p>` : ""}</li>`;
       }).join("")}</ol></div>${source(R)}`, " data-reading");
  }
  const heardAt = {};
  const listening = (S) => panel("hearing", "", S.title, S.titleVi,
    `${how("Press Listen, then tap the right animal.", "Bấm Listen rồi chạm đúng con vật.")}
     <ol class="hear-list">${S.items.map((it, i) => {
       const st = heardAt[i] || {};
       return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><button type="button" class="hear-go" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen ${i + 1}</span></button>
         <div class="hear-opts">${it.options.map((a) => `<button type="button" data-hear-pick="${a}"${st.ok && a === it.answer ? ' data-state="right"' : (st.miss || []).includes(a) ? ' data-state="wrong" disabled' : ""}><img src="assets/img/${a}.webp" alt=""><span>${a}</span></button>`).join("")}</div>
         ${st.ok ? `<p class="hear-text">${esc(nice(it.say))}${vi(it.vi)}</p>` : ""}</li>`;
     }).join("")}</ol>${source(S)}`, " data-hearing");
  function writing(L) {
    const W = L.writing, kept = store.get("writing", {});
    const text = W.lines.map((l, i) => l.en.replace("___", l.options[kept[i] || 0])).join(" ");
    return panel("writing", "", W.title, W.titleVi,
      `${how(W.how || "Pick your words. Then listen to your text.", W.howVi || "Chọn từ của em, rồi nghe bài viết.")}
       <ol class="write-list">${W.lines.map((l, i) => { const [a, b] = l.en.split("___"), at = kept[i] || 0;
         return `<li><p>${esc(nice(a))}<b>${esc(nice(l.options[at]))}</b>${esc(nice(b))}</p><div class="write-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${at === j}">${esc(nice(o))}</button>`).join("")}</div></li>`; }).join("")}</ol>
       ${listen(text, "", "say write-read")}`, " data-writing");
  }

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
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("turn", "practice", "Your turn", "Đến lượt em",
      `<p class="turn-count">${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="turn-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  const oops = (o) => panel("oops", "", "Watch out", "Cẩn thận",
    `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);

  /* ---------- a lesson: each lesson puts its parts in its own order ---------- */
  const ORDER = {
    1: ["story", "vocab", "grammar", "builder"],
    2: ["builder", "vocab", "grammar"],
    3: ["vocab", "song", "grammar"],
    4: ["chant", "vocab", "grammar"],
    5: ["reading", "vocab", "grammar"],
    6: ["vocab", "builder", "listening", "grammar", "writing"],
    7: ["story", "vocab", "grammar"],
  };
  function part(L, name) {
    if (name === "vocab") return vocab(L);
    if (name === "grammar") return grammar(L);
    if (name === "builder") return L.builder ? builder(L) : "";
    if (name === "story") return L.story ? story(L.story) : "";
    if (name === "song") return L.song ? songPanel(L.song) : "";
    if (name === "chant") return L.chant ? chant(L.chant) : "";
    if (name === "reading") return L.reading ? reading(L.reading) : "";
    if (name === "listening") return L.listening ? listening(L.listening) : "";
    if (name === "writing") return L.writing ? writing(L) : "";
    return "";
  }
  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson is-l${esc(L.id)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="sign">${rosette(L.id, RIBBON[L.id], { gold: heardIn(L) >= L.words.length, cls: "sign-rosette" })}
          <div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="head-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="head-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${(ORDER[L.id] || ["vocab", "grammar"]).map((name) => part(L, name)).join("")}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the big review" : `Next: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến phần ôn tập" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: a rosette for every winner ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const picked = () => store.ticked("won");
  const showQ = () => POOL[store.get("wonAt", 0) % POOL.length];
  function prizes() {
    const f = picked(), full = f.size >= ITEMS.length;
    return `<div class="show" id="show">
      <p class="show-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
      <ol class="winners">${ITEMS.map((x, i) => {
        const on = f.has(String(i));
        return `<li class="winner${on ? " is-on" : ""}"><img src="${x.image}" alt="" loading="lazy"><span>${esc(nice(x.word))}${vi(x.vi)}</span>${on ? rosette("1", "#b8322a", { gold: true, cls: "won" }) : '<span class="no-prize" aria-label="no rosette yet"></span>'}</li>`;
      }).join("")}</ol>
      ${full ? `<div class="show-done">${rosette("★", "#14679f", { gold: true })}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-show-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card" data-flow="show"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(showQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="head is-wide"><div class="sign">${rosette("★", "#b8322a", { gold: true, cls: "sign-rosette" })}<div><h2 id="h-review">Big review${vi("Ôn tập cả bài")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${panel("prize-panel", "", "Pin the rosettes", "Gắn nơ cho người thắng", prizes())}
      ${panel("recap", "", "One thing from every lesson", "Mỗi bài một ý", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4>${rosette(i + 1, RIBBON[i + 1], { cls: "mini" })}<span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}</li>`).join("")}</ol>`)}
      ${(F.stories || []).map((st) => panel("story show-story", "", st.title, st.titleVi, `<div class="talk">${st.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say bubble")}</div>`).join("")}</div>`)).join("")}
      <details class="panel again"><summary>Read the first story again <span lang="vi">Đọc lại truyện đầu tiên</span></summary>${story(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question bank and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Judge’s questions${vi("Kho câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`])]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf8", accent: C.accent1, accentEdge: "#c98f00", cool: C.accent4, good: C.accent2, bad: "#b8322a", wood: "#b9773c", sky: C.sky, display: "Cherry Bomb One", read: "Andika" } });
    /* bring the open rosette into view along the fence only */
    const cur = $("#nav [aria-current]"), rail = $("#nav .fence-wrap"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: a page of the judge's clipboard ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="deck">
      <span class="clip" aria-hidden="true"></span>
      <header class="deck-top">${rosette(L.id || "", RIBBON[L.id] || C.deep, { cls: "mini" })}<p>${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="deck-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Judge’s clipboard" });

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
    if (kind === "show") {
      if (ok) {
        const f = picked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("won", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (picked().size >= ITEMS.length) { store.set("wonAt", store.get("wonAt", 0) + 1); $("#show").outerHTML = prizes(); return; }
          const li = document.querySelectorAll("#show .winner")[k];
          if (li) { li.classList.add("is-on", "just-on"); const spot = li.querySelector(".no-prize"); if (spot) spot.outerHTML = rosette("1", "#b8322a", { gold: true, cls: "won" }); }
        }
      }
      store.set("wonAt", store.get("wonAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-show-next>${ok ? "Next one" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), count = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < count ? "Next one" : "Start again"} <span lang="vi">${at + 1 < count ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pen");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; delete opened[d.lesson]; redraw("[data-maker]", builder(K.lesson(d.lesson)), `[data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.door) { const L = K.lesson(d.door); opened[L.id] = picks[L.id][0]; redraw("[data-maker]", builder(L), "[data-maker] .maker-line:last-child"); const r = K.row(L.builder, picks[L.id]); if (r) autoSay(K.sentence(r.a)); return; }
    if (d.idea != null) { const i = +d.idea, L = lessonWith("reading"); said.ideas.add(i); redraw("[data-reading]", reading(L.reading), `[data-idea="${i}"]`); return; }
    if (d.yes != null) { const i = +t.closest("[data-chk]").dataset.chk, L = lessonWith("reading"); said.checks[i] = d.yes === "1"; redraw("[data-reading]", reading(L.reading), `[data-chk="${i}"] [data-yes="${d.yes}"]`); return; }
    if (d.hearPick) {
      const i = +t.closest("[data-hear]").dataset.hear, L = lessonWith("listening"), it = L.listening.items[i], st = heardAt[i] || (heardAt[i] = { miss: [] });
      if (d.hearPick === it.answer) { st.ok = true; autoSay(`It's the ${it.answer}.`); } else st.miss.push(d.hearPick);
      redraw("[data-hearing]", listening(L.listening)); return;
    }
    if (d.write != null) { const kept = store.get("writing", {}); kept[d.write] = +d.opt; store.set("writing", kept); redraw("[data-writing]", writing(lessonWith("writing")), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), count = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % count; t.closest(".turn").outerHTML = practice(L); return; }
    if (d.showNext != null || d.showReset != null) { if (d.showReset != null) { store.set("won", []); store.set("wonAt", 0); } $("#show").outerHTML = prizes(); }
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
