/* Sun Clock: this unit's own design.
   Grandpa's sun clock over a layered paper lake: the menu is a half-circle sun dial with one hour mark per lesson, from
   sunrise (6 AM) to sunset (7 PM), and a paper sun that sits on the open hour; words are lightbox frames that switch on
   once heard; grammar is a row of round clock plates with the general structure and its arrows; the big review turns
   the clock back from sunset to sunrise and lights one photo of the day for each right answer.
   Pictures are files in assets/img/ (placeholders for now; ART-PROMPTS.md has a prompt for each). The small marks
   (listen, next, tick…) are drawn here as inline SVG.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small marks, drawn as SVG ---------- */
  const PATHS = {
    listen: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    next: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    cross: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    arrow: '<path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    album: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 16l3.5-4 3 3 2-2 2.5 3z"/><circle cx="9" cy="8" r="1.6"/>',
    questions: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.2"/>',
    games: '<rect x="2.5" y="7" width="19" height="11" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 10.5v4M5 12.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="11" r="1.3"/><circle cx="18" cy="13.6" r="1.3"/>',
  };
  const ico = (name, cls = "") => `<svg class="ico${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${PATHS[name] || ""}</svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? ico("arrow", "f-then")
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const tip = (en, viText) => `<p class="how">${esc(en)}${vi(viText)}</p>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} · We were fishing</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${ico("sun")}<span>${esc(H.start)} <span lang="vi">Bắt đầu</span></span></button>
      </div>`;
  }

  /* ---------- the sun dial (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  /* hour marks sit on a half circle, from sunrise on the left to sunset on the right */
  const arcAt = (i, n) => { const t = Math.PI * (1 - i / (n - 1)); return { x: 50 + 43 * Math.cos(t), y: 92 - 78 * Math.sin(t) }; };
  function renderNav() {
    const n = LESSONS.length;
    const marks = LESSONS.map((L, i) => {
      const got = heardIn(L), on = current === `lesson-${L.id}`, { x, y } = arcAt(i, n);
      return `<li class="hour${on ? " is-now" : ""}${got >= L.words.length ? " is-full" : ""}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%">
        <button type="button" data-go="lesson-${L.id}"${on ? ' aria-current="page"' : ""} aria-label="${esc(L.time)}, ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard">
          <span class="hour-time">${esc(L.time)}</span><span class="hour-name">${esc(nice(L.title))}</span><span class="hour-count">${got}/${L.words.length}</span></button></li>`;
    }).join("");
    const at = LESSONS.findIndex((L) => current === `lesson-${L.id}`);
    const sun = at >= 0 ? (() => { const { x, y } = arcAt(at, n); return `<span class="dial-sun" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%" aria-hidden="true">${ico("sun")}</span>`; })() : "";
    const night = [["review", "album", "Turn back the clock", "Quay ngược đồng hồ"], ["bank", "questions", "Questions", "Câu hỏi"], ["games", "games", "Games", "Trò chơi"]]
      .map(([v, i, t, tv]) => `<li><button type="button" class="star${current === v ? " is-now" : ""}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico(i)}<span>${t} <span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="dial${at < 0 ? " is-night" : ""}"><div class="dial-face" aria-hidden="true"></div>${sun}
        <ol class="hours" aria-label="The day, one hour per lesson">${marks}</ol></div>
      <ol class="stars" aria-label="After sunset">${night}</ol>`;
  }

  /* ---------- lightbox frames (words) ---------- */
  function frame(w, L) {
    const key = `${L.id}:${w.word}`, lit = store.ticked("heard").has(key);
    return `<li class="lb${lit ? " is-lit" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="lb-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="lb-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="lb-word">${esc(nice(w.word))}</span><span class="lb-vi" lang="vi">${esc(w.vi)}</span>
        <span class="lb-on" aria-hidden="true">${ico("sun")}</span>
      </button>
      ${w.model ? `<button type="button" class="lb-line" data-say="${esc(K.plain(w.model))}">${ico("listen")}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("frames", "vocab", "Lightbox words", "Từ mới trong hộp đèn",
      `${tip("Tap a frame to hear it and switch its light on.", "Chạm vào khung để nghe và bật đèn.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} lights on <span lang="vi">đèn đã sáng</span></p>
       <ul class="lbs" style="--cols:${L.cols || 3}">${L.words.map((w) => frame(w, L)).join("")}</ul>`);
  }

  /* ---------- clock plates (grammar) ---------- */
  function arrows(rows) {
    if (!rows || !rows.length) return "";
    return `<div class="structure"><p class="structure-h">General structure <span lang="vi">Cấu trúc chung</span></p>
      <ol class="arrows">${rows.map(([a, b, why], i) => `<li><span class="a-n">${i + 1}</span><span class="a-from">${esc(nice(a))}</span>${ico("arrow", "a-arrow")}<span class="sr"> becomes </span><span class="a-to">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>`;
  }
  function plates(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("plates", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="plate-list">${G.steps.map((s, i) => `<li class="plate">
          <div class="plate-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}<span class="plate-no" aria-hidden="true">${i + 1}</span></div>
          <div class="plate-body"><p class="plate-step">${esc(nice(s.step || ""))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}${arrows(s.arrows)}
            <p class="plate-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="plate-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="plate-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${ico("next")}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- stop the clock (builder) ---------- */
  const picks = {};
  function machine(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean) || L.stop;
    return panel("machine", "", "Stop the clock", "Dừng đồng hồ",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="machine-grid"><div class="machine-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="machine-out"><img src="${pic}" alt="">
         <div class="machine-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="machine-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story (an album), reading (a diary), song, chant, listening, poem ---------- */
  function storyPanel(st) {
    return panel("album", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="album-pages">${st.panels.map((p, i) => `<li class="album-page"><figure><span class="album-photo"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="album-no">${i + 1}</span></span><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="speech${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  const truth = new Map();
  function reading(R) {
    return panel("diary", "", R.title, R.titleVi,
      `<p class="topic">${esc(R.topic)}${vi(R.topicVi)}</p>
       <ul class="ideas">${R.ideas.map(([en, pic]) => `<li><img src="${pic}" alt=""><span>${esc(en)}</span></li>`).join("")}</ul>
       <ol class="diary-days">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy"><div>
          <p class="diary-time">${esc(nice(p.q))}${vi(p.qVi)}</p><p>${listen(p.en, p.vi, "say say-para")}</p></div></li>`).join("")}</ol>
       <h4>True or false? <span lang="vi">Đúng hay sai?</span></h4>
       <ol class="truth">${R.check.map(([en, ok, proof], i) => {
         const got = truth.get(i);
         return `<li><p>${esc(nice(en))}</p><div class="truth-go">${got == null ? `<button type="button" data-truth="${i}" data-v="1">${ico("check")}<span>True <span lang="vi">Đúng</span></span></button><button type="button" data-truth="${i}" data-v="0">${ico("cross")}<span>False <span lang="vi">Sai</span></span></button>`
           : `<p class="proof ${got === ok ? "is-yes" : "is-no"}">${ico(got === ok ? "check" : "cross")}<span>${ok ? "True" : "False"}. The diary says: “${esc(nice(proof))}”</span></p>`}</div></li>`;
       }).join("")}</ol><p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`, " data-reading");
  }
  const tapped = new Set();
  function song(S) {
    const words = new Set(S.listenFor);
    let n = 0;
    const mark = (line) => nice(line).split(" ").map((t) => {
      const bare = t.toLowerCase().replace(/[^a-z]/g, "");
      if (!words.has(bare)) return esc(t);
      const id = n++;
      return `<button type="button" class="tapword${tapped.has(id) ? " is-on" : ""}" data-tap="${id}">${esc(t)}</button>`;
    }).join(" ");
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)}</p><div class="side-grid"><img src="${S.image}" alt="" loading="lazy"><div>
       ${S.verses.map((v) => `<div class="verse">${v.map(([en, t]) => `<p class="verse-line"><span>${mark(en)}${vi(t)}</span></p>`).join("")}
         <button type="button" class="say say-verse" data-say="${esc(K.plain(v.map((l) => l[0]).join(" ")))}">${ico("listen")}<span>Hear this verse <span lang="vi">Nghe đoạn này</span></span></button></div>`).join("")}
       </div></div><p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`);
  }
  function chant(T) {
    const sounds = new Set(T.sounds);
    const mark = (line) => nice(line).split(" ").map((t) => (sounds.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<b class="sound">${esc(t)}</b>` : esc(t))).join(" ");
    return panel("song chant", "", `Chant: ${T.title}`, `Đọc nhịp: ${T.titleVi}`,
      `<p class="how">${esc(T.note)}${vi(T.noteVi)}</p><div class="side-grid"><img src="${T.image}" alt="" loading="lazy"><div class="verse">
       ${T.lines.map(([en, t]) => `<p class="verse-line"><span>${mark(en)}${vi(t)}</span></p>`).join("")}
       <button type="button" class="say say-verse" data-say="${esc(K.plain(T.lines.map((l) => l[0]).join(" ")))}">${ico("listen")}<span>Hear the chant <span lang="vi">Nghe bài đọc nhịp</span></span></button></div></div>
       <p class="source">${esc(T.source)}${vi(T.sourceVi)}</p>`);
  }
  const memPick = {};
  function listening(N) {
    const order = [2, 0, 3, 1];
    return panel("memories", "", N.title, N.titleVi,
      `<p class="how">${esc(N.intro)}${vi(N.introVi)}</p>
       <ol class="mem-list">${N.days.map(([who, wv, said], i) => {
         const got = memPick[i];
         return `<li class="mem${got === i ? " is-done" : ""}"><button type="button" class="say say-mem" data-say="${esc(K.plain(said))}">${ico("listen")}<span>${esc(who)}${who !== wv ? vi(wv) : ""}</span></button>
           ${got === i ? `<p class="mem-said">${esc(nice(said))}</p>` : ""}
           <div class="mem-opts">${order.map((j) => `<button type="button" data-mem="${i}" data-opt="${j}" class="${got === j ? (j === i ? "is-right" : "is-wrong") : ""}" aria-label="${esc(N.days[j][4])}"${got === i ? " disabled" : ""}><img src="${N.days[j][3]}" alt=""><span>${esc(N.days[j][4])}</span></button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`, " data-listening");
  }
  function poem(W) {
    const got = store.get("poem", {});
    const done = W.lines.map(([start, , opts], i) => (got[i] != null ? `${start} ${opts[got[i]]}` : "")).filter(Boolean);
    return panel("poem", "", `Write: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">${esc(W.how)}${vi(W.howVi)}</p><div class="side-grid"><img src="${W.image}" alt="" loading="lazy"><div>
       ${W.lines.map(([start, sv, opts], i) => `<div class="write-row" role="group" aria-label="${esc(start)}"><p><b>${esc(start)} …</b>${vi(sv)}</p>
         <div class="pick-opts">${opts.map((o, j) => `<button type="button" class="pick" data-write="${i}" data-opt="${j}" aria-pressed="${got[i] === j}">${esc(nice(o))}</button>`).join("")}</div></div>`).join("")}
       <div class="my-poem" aria-live="polite">${done.length ? `<p class="poem-title">My favorite memory</p>${done.map((s) => `<p>${esc(nice(s))}</p>`).join("")}${listen(done.join(" "), "", "say say-mine")}` : `<p>Your poem shows here. <span lang="vi">Bài thơ của em hiện ở đây.</span></p>`}</div></div></div>
       <p class="art">${esc(W.art)}${vi(W.artVi)}</p>`, " data-writing");
  }
  function remember(o) {
    return panel("remember", "", o.wrong ? "Watch out" : "Remember", o.wrong ? "Cẩn thận" : "Ghi nhớ",
      `${o.wrong ? `<p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p>` : ""}
       <p class="oops-right">${ico("check")}${listen(o.right, o.rightVi || "", "say")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("hour-check", "practice", "Hour check", "Kiểm tra giờ này",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<article class="lesson" data-pea="lesson" data-lesson="${esc(L.id)}" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><img class="lesson-cover" src="${L.stop}" alt="" loading="lazy">
        <div class="lesson-head-in"><p class="lesson-clock"><span class="lesson-time">${esc(L.time)}</span>${vi(L.timeVi)}<span class="lesson-page"> · Student Book page ${esc(L.page)} <span lang="vi">trang ${esc(L.page)}</span></span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${L.story ? storyPanel(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}
      ${vocab(L)}${plates(L)}${L.builder ? machine(L) : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}
      ${L.writing ? poem(L.writing) : ""}${L.oops ? remember(L.oops) : ""}${practice(L)}
      <p class="next-hour"><button type="button" data-go="${next}">${ico("next")}<span>${next === "review" ? "Turn back the clock" : `Move the sun to ${LESSONS[n + 1].time}`} <span lang="vi">${next === "review" ? "Quay ngược đồng hồ" : "Sang giờ tiếp theo"}</span></span></button></p>
    </article>`;
  }

  /* ---------- turn back the clock (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("clockback");
  const clockQ = () => POOL[store.get("clockAt", 0) % POOL.length];
  /* ten photos on the arc, read from sunset (right) back to sunrise (left): each right answer lights the next one */
  const backAt = (k) => { const t = Math.PI * (k / (ITEMS.length - 1)); return { x: 50 + 42 * Math.cos(t), y: 86 - 70 * Math.sin(t) }; };
  function clockBack() {
    const s = lit(), full = s.size >= ITEMS.length, sp = backAt(Math.min(s.size, ITEMS.length - 1));
    return `<div class="back-wrap${full ? " is-full" : ""}" id="clockback">
      <div class="back-dial"><img class="back-bg" src="assets/img/dial-board.webp" alt="">
        <span class="dial-sun is-back" style="--x:${sp.x.toFixed(1)}%;--y:${sp.y.toFixed(1)}%" aria-hidden="true">${ico("sun")}</span>
        <ol class="photos">${ITEMS.map((w, i) => {
          const on = s.has(String(i)), { x, y } = backAt(i);
          return `<li class="photo${on ? " is-on" : ""}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%">${on ? `<img src="${w.image}" alt="${esc(nice(w.word))}"><span>${esc(nice(w.word))}</span>` : `<span class="photo-n">${i + 1}<span class="sr">, still dark</span></span>`}</li>`;
        }).join("")}</ol></div>
      <div class="back-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="back-count" aria-live="polite">${esc(K.fill(COL.board, { n: s.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: s.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="back-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-back-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card back-q" data-flow="clockback"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(clockQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-night"><img class="lesson-cover" src="${F.stop}" alt="" loading="lazy"><div class="lesson-head-in"><p class="lesson-clock"><span class="lesson-time">After sunset</span> <span lang="vi">Sau hoàng hôn</span></p><h2 id="h-review">Turn back the clock${vi("Quay ngược đồng hồ")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("back", "", "Light ten photos", "Thắp sáng mười bức ảnh", clockBack())}
      ${panel("recap", "", "One line from each hour", "Mỗi giờ một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-time">${esc(LESSONS[i].time)}</span><span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyPanel(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- questions (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question box${vi("Hộp câu hỏi")}</h2>
      <label>Hour <span lang="vi">Giờ</span> <select id="bankFilter">${[["all", "All hours"], ...LESSONS.map((L) => [L.id, `${L.time} ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Lakeside games${vi("Trò chơi bên hồ")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  const coverImg = (name) => `<img class="game-cover" src="assets/img/cover-game-${name}.webp" alt="">`;
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf2", accent: C.accent1, accentEdge: "#d99a2b", cool: C.lake, good: "#2f7a54", bad: C.accent2, display: "Merienda", read: "Nunito" },
      covers: { match: coverImg("match"), fill: coverImg("fill"), trail: coverImg("trail"), joust: coverImg("joust") },
    });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the slide viewer (grammar slides): a round clock window, its hand moves on with every slide ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? (b.mark === "→" ? ico("arrow", "d-then") : `<span class="mk">${esc(nice(b.mark))}</span>`)
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    const turn = v.total > 1 ? Math.round((v.at / (v.total - 1)) * 300) : 0;
    return `<div class="viewer" data-dir="${v.dir || ""}">
      <header class="viewer-top"><span class="viewer-clock" aria-hidden="true"><span class="viewer-hand" style="transform:rotate(${180 + turn}deg)"></span></span>
        <p>${esc(L.time || "")} · ${esc(nice(L.title || ""))}</p><button type="button" class="viewer-x" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <article class="viewer-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="viewer-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="viewer-text">${sl.top ? `<p class="viewer-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span>${sl.mark && sl.mark !== "=" ? ico("arrow", "d-then") : '<span class="d-eq">=</span>'}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">${ico("eye")}<span>Show the answer <span lang="vi">Xem đáp án</span></span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="viewer-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ico("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" class="viewer-say" data-deck="say">${ico("listen")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="viewer-next" data-deck="next">${ico(v.last ? "check" : "next")}<span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span></button></nav>
      <ol class="ticks" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Clock window" });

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
    if (kind === "clockback") {
      if (ok) {
        const s = lit(), k = ITEMS.findIndex((_, i) => !s.has(String(i)));
        if (k >= 0) {
          store.tick("clockback", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { $("#clockback").outerHTML = clockBack(); return; }
          const li = document.querySelectorAll(".photo")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.innerHTML = `<img src="${ITEMS[k].image}" alt="${esc(nice(ITEMS[k].word))}"><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const sun = $(".back-dial .dial-sun"), p = backAt(Math.min(lit().size, ITEMS.length - 1));
          if (sun && sun.style) { sun.style.setProperty("--x", `${p.x.toFixed(1)}%`); sun.style.setProperty("--y", `${p.y.toFixed(1)}%`); }
          const cnt = $(".back-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
        }
      }
      store.set("clockAt", store.get("clockAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-back-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".lb");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const withPart = (part) => LESSONS.find((L) => L[part]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = machine(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".hour-check").outerHTML = practice(L); return; }
    if (d.backNext != null || d.backReset != null) { if (d.backReset != null) { store.set("clockback", []); store.set("clockAt", 0); } $("#clockback").outerHTML = clockBack(); return; }
    if (d.truth != null) { truth.set(+d.truth, d.v === "1"); reboard("[data-reading]", reading(withPart("reading").reading)); return; }
    if (d.tap != null) { tapped.add(+d.tap); t.classList.add("is-on"); return; }
    if (d.mem != null) { const N = withPart("listening").listening; memPick[+d.mem] = +d.opt; if (+d.mem === +d.opt) autoSay(N.days[+d.mem][2]); reboard("[data-listening]", listening(N)); return; }
    if (d.write != null) { const got = store.get("poem", {}); got[d.write] = +d.opt; store.set("poem", got); reboard("[data-writing]", poem(withPart("writing").writing)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); }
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
