/* Puffpaw Tower: this unit's own design.
   A dollhouse tower block where every floor is somebody's workplace. The menu is a brass lift panel with a floor dial
   (a floor button's ring lights once its words are heard), words are staff name badges, grammar hangs on brass floor
   plates, lesson 2 is a working lift (choose a worker, press a floor, the doors slide open) and the big review takes
   eleven workers up to their floors until every window is lit. The dial and the doors are drawn here.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- the floor dial ---------- */
  const MARKS = [...LESSONS.map((L) => L.id), "R"];
  const angleOf = (i) => -78 + (156 / (MARKS.length - 1)) * i;
  const spot = (i, r) => { const a = (angleOf(i) - 90) * Math.PI / 180; return `${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`; };
  const markAt = (view) => { const i = LESSONS.findIndex((L) => view === `lesson-${L.id}`); return i >= 0 ? i : view === "review" ? MARKS.length - 1 : 0; };
  const dial = (at, cls = "") => `<svg class="dial ${cls}" viewBox="0 0 120 70" role="img" aria-label="Floor ${esc(MARKS[at])}">
    <path class="dial-face" d="M4 64a56 56 0 0 1 112 0z"/>
    ${MARKS.map((m, i) => { const [x, y] = spot(i, 44).split(" "); return `<text class="dial-num${i === at ? " is-on" : ""}" x="${x}" y="${y}" dy=".35em">${esc(m)}</text>`; }).join("")}
    <g class="dial-needle" style="transform:rotate(${angleOf(at)}deg)"><path d="M58 60L60 26l2 34z"/></g><circle class="dial-pin" cx="60" cy="60" r="6"/></svg>`;

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.4 4.4L19 7.4"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((line) => `<p class="formula">${line.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<div class="arrows"><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (s) => (s.source ? `<p class="source">${esc(nice(s.source))}${vi(s.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span class="call" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5l6 8H6z"/></svg></span><span>${esc(H.start)} <span lang="vi">Lên thang máy</span></span></button>
      </div>`;
  }

  /* ---------- the lift panel (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((x) => h.has(`${L.id}:${x.word}`)).length; };
  function renderNav() {
    const floors = LESSONS.map((L) => {
      const got = heardIn(L), all = got >= L.words.length;
      return `<li><button type="button" class="floor${all ? " is-lit" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Floor ${esc(L.id)}: ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard"><span class="floor-no" aria-hidden="true">${esc(L.id)}</span><span class="floor-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Rooftop review", "Ôn tập"], ["bank", "Mail room quiz", "Kho câu hỏi"], ["games", "Playroom", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="plate" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="panelbar">${dial(markAt(current))}<div class="floor-wrap"><ol class="floors" aria-label="Floors">${floors}${extra}</ol></div></div>`;
  }

  /* ---------- words: staff name badges ---------- */
  function card(x, L) {
    const key = `${L.id}:${x.word}`, heard = store.ticked("heard").has(key);
    return `<li class="badge${heard ? " is-heard" : ""}">
      <button type="button" class="badge-in" data-word="${esc(key)}" data-say="${esc(K.plain(x.say || x.word))}" aria-label="${esc(nice(x.word))}: tap to hear it">
        <span class="badge-clip" aria-hidden="true"></span>
        <span class="badge-pic"><img src="${x.image}" alt="" loading="lazy"></span>
        <span class="badge-en">${esc(nice(x.word))}</span><span class="badge-vi" lang="vi">${esc(x.vi)}</span>
        <span class="badge-mark" aria-hidden="true">${TICK}</span>
      </button>
      ${x.model ? `<button type="button" class="badge-line" data-say="${esc(K.plain(x.model))}">${EAR}<span>${esc(nice(x.model))}${vi(x.modelVi)}</span></button>` : ""}
    </li>`;
  }
  const vocab = (L) => panel("words", "vocab", "Words", "Từ vựng",
    `${how("Tap a badge to hear it. A green tick shows the ones you have heard.", "Chạm vào thẻ để nghe. Thẻ đã nghe có dấu tích xanh.")}
     <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
     <ul class="badge-grid" style="--cols:${L.cols || 3}">${L.words.map((x) => card(x, L)).join("")}</ul>`);

  /* ---------- grammar on brass floor plates ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("rules", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="rule-list">${G.steps.map((s, i) => `<li class="rule">
          <p class="rule-step"><span class="rule-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="rule-row"><div class="rule-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="rule-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="rule-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="rule-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="rule-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the lift (lesson 2 builder): a worker, a floor, the doors ---------- */
  const picks = {};
  function lift(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = [0, 0]), r = K.row(B, p) || B.rows[0];
    const [who, where] = B.pickers;
    return panel("maker", "", "The lift: does she work there?", "Thang máy: cô ấy có làm ở đó không?",
      `${how(B.how, B.howVi)}
       <div class="lift">
         <div class="lift-side"><p class="pick-label">${esc(who.label)}${vi(who.labelVi)}</p>
           <div class="staff" role="group" aria-label="${esc(who.label)}">${who.options.map((o, j) => `<button type="button" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(o.label)}</span></button>`).join("")}</div></div>
         <div class="car">
           <p class="car-floor" aria-hidden="true">${p[1] + 1}</p>
           <div class="car-view"><img class="car-place" src="${r.image}" alt="${esc(where.options[p[1]].label)}"><img class="car-who" src="${r.who}" alt="${esc(who.options[p[0]].label)}">
             <span class="door door-l" aria-hidden="true"></span><span class="door door-r" aria-hidden="true"></span></div>
         </div>
         <div class="lift-side"><p class="pick-label">${esc(where.label)}${vi(where.labelVi)}</p>
           <div class="buttons" role="group" aria-label="${esc(where.label)}">${where.options.map((o, j) => `<button type="button" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><b>${j + 1}</b><span>${esc(o.label)}</span></button>`).join("")}</div></div>
       </div>
       <div class="lift-say">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="lift-line" data-say="${esc(K.plain(K.sentence(s)))}">${EAR}<span>${blocks(s)}${vi(v)}</span></button>`).join("")}</div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the story, the song, the chant, the reading, listening, writing and commas ---------- */
  const story = (st) => panel("story", "story", st.title, st.titleVi,
    `${how("Tap a line to hear it.", "Chạm vào câu để nghe.")}
     <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></span><figcaption>
      ${p.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</div>`).join("")}</figcaption></figure></li>`).join("")}</ol>${source(st)}`);
  const songPanel = (S) => panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
    `${how(S.note, S.noteVi)}<p class="listen-for">${S.listenFor.map((x) => `<button type="button" data-say="${esc(x)}">${esc(x)}</button>`).join("")}</p>
     <p class="source">Student Book page ${esc(S.page)}.${vi(`Sách học sinh trang ${S.page}.`)}</p>`);
  const chant = (S) => panel("chant", "", S.title, S.titleVi,
    `${how("Read it aloud. Clap on every word with a magic e.", "Đọc to. Vỗ tay ở mỗi từ có chữ e phép thuật.")}
     <div class="chant-row"><img src="${S.image}" alt="" loading="lazy"><ol>${S.lines.map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ol></div>${source(S)}`);
  const reading = (R) => panel("reading", "", R.title, R.titleVi,
    `<p class="topic">${esc(nice(R.topic || ""))}${vi(R.topicVi)}</p>
     <ol class="paras">${R.paras.map((p) => `<li class="para"><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>${source(R)}`);
  const heardAt = {};
  const listening = (S) => panel("hearing", "", S.title, S.titleVi,
    `${how("Press Listen, then tap the right answer.", "Bấm Listen rồi chạm đáp án đúng.")}
     <ol class="hear-list">${S.items.map((it, i) => {
       const st = heardAt[i] || {};
       return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><button type="button" class="hear-go" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen ${i + 1}</span></button>
         <p class="hear-ask">${esc(nice(it.ask))}${vi(it.askVi)}</p>
         <div class="hear-opts">${it.options.map((o) => `<button type="button" data-hear-pick="${esc(o)}"${st.ok && o === it.answer ? ' data-state="right"' : (st.miss || []).includes(o) ? ' data-state="wrong" disabled' : ""}>${esc(nice(o))}</button>`).join("")}</div>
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
  /* commas: each space between two things can hold nothing, a comma, “and”, or both */
  const GAPS = ["", ",", ", and", "and"];
  const gapAt = {};
  const gapOk = (n, j, v) => (j === n - 2 ? v === 3 || v === 2 : v === 1);
  const commaDone = (c, i) => c.things.slice(1).every((_, j) => gapOk(c.things.length, j, (gapAt[i] || [])[j] || 0));
  const commaText = (c) => `${c.start} ${c.things.slice(0, -1).join(", ")}, and ${c.things[c.things.length - 1]}.`;
  const commas = (list) => panel("commas", "", "Put in the commas", "Đặt dấu phẩy",
    `${how("Tap a space to change it: a comma, “and”, or both.", "Chạm vào ô trống để đổi: dấu phẩy, “and”, hoặc cả hai.")}
     <ol class="comma-list">${list.map((c, i) => {
       const done = commaDone(c, i);
       return `<li class="comma${done ? " is-done" : ""}"><p class="comma-line"><span>${esc(c.start)}</span> ${c.things.map((t, j) => {
         const v = (gapAt[i] || [])[j] || 0;
         return `<span class="comma-word">${esc(t)}</span>${j < c.things.length - 1 ? `<button type="button" class="gap" data-gap="${i}" data-at="${j}" aria-label="Space after ${esc(t)}: ${v ? GAPS[v] : "empty"}"${done ? " disabled" : ""}>${esc(GAPS[v]) || "&nbsp;"}</button>` : ""}`;
       }).join("")}<span>.</span></p>${done ? listen(commaText(c), c.vi) : `<p class="comma-hint" lang="vi">${esc(c.vi)}</p>`}</li>`;
     }).join("")}</ol>`, " data-commas");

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

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="head-card"><p class="head-kicker">Floor ${esc(L.id)} <span lang="vi">Tầng ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="head-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="head-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.reading ? reading(L.reading) : ""}${L.song ? songPanel(L.song) : ""}
      ${vocab(L)}${L.story ? story(L.story) : ""}${L.chant ? chant(L.chant) : ""}
      ${L.listening ? listening(L.listening) : ""}${grammar(L)}${L.builder ? lift(L) : ""}${L.writing ? writing(L) : ""}${L.commas ? commas(L.commas) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go up to the rooftop" : `Up to floor ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Lên sân thượng ôn tập" : `Lên tầng ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the rooftop review: a tower whose windows light as workers arrive ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const picked = () => store.ticked("floors");
  const towerQ = () => POOL[store.get("floorAt", 0) % POOL.length];
  const stack = () => { const f = picked(); return `<ol class="stack" aria-label="The floors of the tower">${ITEMS.map((x, i) => ({ x, i })).reverse().map(({ x, i }) => {
    const on = f.has(String(i));
    return `<li class="storey${on ? " is-on" : ""}"><span class="storey-no">${i + 1}</span><span class="window"><img src="${x.placeImage}" alt="">${on ? `<img class="worker" src="${x.image}" alt="">` : ""}</span>
      <span class="storey-text">${on ? `<b>${esc(x.word)}</b>${listen(x.line, x.lineVi, "say say-floor")}` : `<b>${esc(x.place)}</b><span lang="vi">${esc(x.placeVi)}</span>`}</span></li>`;
  }).join("")}</ol>`; };
  const tally = () => { const n = picked().size; return `${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}`; };
  function tower() {
    const f = picked(), full = f.size >= ITEMS.length;
    return `<div class="tower${full ? " is-full" : ""}" id="tower">
      ${stack()}
      <div class="tower-side">
        <div class="guide-row">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
          <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
          <p class="tower-count" aria-live="polite">${tally()}</p></div></div>
        ${full ? `<div class="tower-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-tower-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
          : `<div class="card" data-flow="tower"><p class="how">${esc(COL.how)}</p>${question(towerQ())}</div>`}</div></div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="head is-wide"><div class="head-card"><p class="head-kicker">Rooftop <span lang="vi">Sân thượng</span></p><h2 id="h-review">Rooftop review${vi("Ôn lại cả tòa nhà")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("tower-panel", "", "Take everyone to work", "Đưa mọi người đi làm", tower())}
      ${panel("recap", "", "One thing from every floor", "Mỗi tầng một ý", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${story(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question bank and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Mail room quiz${vi("Kho câu hỏi")}</h2>
      <label>Floor <span lang="vi">Tầng</span> <select id="bankFilter">${[["all", "All floors"], ...LESSONS.map((L) => [L.id, `Floor ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playroom${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    const before = markAt(current);
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    /* the needle swings from the floor just left to the new one */
    const needle = $("#nav .dial-needle");
    if (needle && needle.style && !K.still() && typeof requestAnimationFrame === "function") {
      needle.style.transform = `rotate(${angleOf(before)}deg)`;
      requestAnimationFrame(() => requestAnimationFrame(() => { needle.style.transform = `rotate(${angleOf(markAt(current))}deg)`; }));
    }
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf9", accent: C.accent1, accentEdge: "#c99a2e", cool: C.accent2, good: "#2f7d46", bad: "#a8321f", wood: "#8a5232", sky: C.sky, display: "Potta One", read: "Be Vietnam Pro" } });
    /* bring the open floor button into view along the panel only */
    const cur = $("#nav [aria-current]"), rail = $("#nav .floor-wrap"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: inside the lift car ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="cab">
      <header class="cab-top"><span class="cab-floor" aria-hidden="true">${esc(L.id || "")}</span><p>Floor ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="cab-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cab-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cab-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cab-text">${sl.top ? `<p class="cab-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="cab-lights" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"><i></i></button></li>`).join("")}</ol>
      <nav class="cab-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="cab-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar lift" });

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
    if (kind === "tower") {
      if (ok) {
        const f = picked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("floors", String(k)); msg = `${esc(K.fill(COL.got, { word: ITEMS[k].word }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          store.set("floorAt", store.get("floorAt", 0) + 1);
          if (picked().size >= ITEMS.length) { $("#tower").outerHTML = tower(); return; }
          /* the window lights as soon as the worker arrives */
          $("#tower .stack").outerHTML = stack(); $("#tower .tower-count").innerHTML = tally();
        }
      } else store.set("floorAt", store.get("floorAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-tower-next>${ok ? "Next floor" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), count = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < count ? "Next one" : "Start again"} <span lang="vi">${at + 1 < count ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".badge");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (key) => LESSONS.find((x) => x[key]);
  const redraw = (sel, html, focus) => { $(sel).outerHTML = html; const b = focus && $(focus); if (b) b.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) {
      const p = picks[d.lesson]; p[+d.pick] = +d.opt;
      const L = K.lesson(d.lesson), r = K.row(L.builder, p);
      redraw("[data-maker]", lift(L), `[data-pick="${d.pick}"][data-opt="${d.opt}"]`);
      if (r) autoSay(K.plain(K.sentence(r.q)));
      return;
    }
    if (d.hearPick != null) {
      const i = +t.closest("[data-hear]").dataset.hear, L = lessonWith("listening"), it = L.listening.items[i], st = heardAt[i] || (heardAt[i] = { miss: [] });
      if (d.hearPick === it.answer) { st.ok = true; autoSay(K.plain(it.say)); } else st.miss.push(d.hearPick);
      redraw("[data-hearing]", listening(L.listening)); return;
    }
    if (d.write != null) { const kept = store.get("writing", {}); kept[d.write] = +d.opt; store.set("writing", kept); redraw("[data-writing]", writing(lessonWith("writing")), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.gap != null) {
      const i = +d.gap, j = +d.at, L = lessonWith("commas"), at = gapAt[i] || (gapAt[i] = []);
      at[j] = ((at[j] || 0) + 1) % GAPS.length;
      if (commaDone(L.commas[i], i)) autoSay(commaText(L.commas[i]));
      redraw("[data-commas]", commas(L.commas), `[data-gap="${i}"][data-at="${j}"]`); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), count = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % count; t.closest(".turn").outerHTML = practice(L); return; }
    if (d.towerNext != null || d.towerReset != null) { if (d.towerReset != null) { store.set("floors", []); store.set("floorAt", 0); } $("#tower").outerHTML = tower(); }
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
