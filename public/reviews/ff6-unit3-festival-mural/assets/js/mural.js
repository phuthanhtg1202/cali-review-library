/* The Festival Mural: this unit's own design.
   The club's "Around the world" wall: each lesson is a festival panel under a string of bunting, every word a mural
   tile that starts as a pencil sketch and is painted in colour once heard, grammar steps are stencil boards, and the
   big review paints the mural sketch by sketch. Content comes from window.PEA_UNIT through window.PeaKit;
   window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BRUSH = '<svg class="brush" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4.5l5 5-7.5 7.5-5-5z"/><path d="M7 12l-2.5 2.5c-1.5 1.5-1 4 .5 4.5 1.5.5 3-.5 4.5-2L12 14.5"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const ROLE = [[/^(who|what|when|where|why|which|how long|which of the places|which food|because|dear)$/i, "ask"],
    [/^(is|are|was|has|have|have \/ has|had|did|haven’t|wants to|takes place|lasts|tastes|was \/ tastes|it \/ was|would|’re|going to|i’d like to eat|i’d like to go to)$/i, "be"],
    [/^(i|you|he|she|it|we|they|we’re|people|he \/ she)$/i, "who"],
    [/^(since|for|ever|yet|already|just|already \/ just|ous|ago)$/i, "key"]];
  const SLOT = /^(verb|verb-ing|noun|adjective|past participle|past verb|time|how long|name|place|food|month|things|kind of food|opinion|size|age|color|a past time|a starting time|month \/ place|eat \/ carry \/ watch|food \+ festival)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, "").toLowerCase();
      const r = (ROLE.find(([re]) => re.test(bare)) || [0, ""])[1];
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the arrows under the general structure: [from, to, why in Vietnamese, why in English, kind].
     A "fix" row is a common mistake: from is crossed out with ✗, to gets ✓; a "change" row has no marks. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${BRUSH}<span>${esc(H.start)} <span lang="vi">Cầm cọ lên nào</span></span></button>
      </div>`;
  }

  /* ---------- the bunting (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const flags = LESSONS.map((L, i) => `<li><button type="button" class="flag f-${i % 5}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="flag-no">${esc(L.id)}</span><span class="flag-name">${esc(nice(L.title))}</span>
        <span class="flag-got" aria-label="${heardIn(L)} of ${L.words.length} tiles painted">${heardIn(L)}/${L.words.length}</span></button></li>`).join("");
    const extra = [["review", "The mural", "Bức tranh tường", "wall"], ["bank", "Paint pots", "Ngân hàng câu hỏi", "pots"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="flag f-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="flag-name">${t}</span><span class="flag-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="bunting" aria-label="Festival panels">${flags}${extra}</ol>`;
  }

  /* ---------- mural tiles (vocabulary) ---------- */
  function tile(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="tile${done ? " is-painted" : ""}${w.scene ? " is-scene" : ""}" style="--i:${i}">
      <button type="button" class="tile-in" data-tile-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and paint the tile">
        <span class="tile-pic"><img src="${w.image}" alt="" loading="lazy"><span class="tile-wet" aria-hidden="true">${done ? "painted" : "sketch"}</span></span>
        <span class="tile-word">${esc(nice(w.word))}</span><span class="tile-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="tile-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.words.every((w) => w.scene);
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("tiles", "vocab", talk ? "Phrase tiles" : "Word tiles", talk ? "Mẫu câu" : "Từ vựng",
      `<p class="how">Tap a sketch to hear it. Heard tiles are painted in colour.${vi("Chạm vào hình phác thảo để nghe. Ô đã nghe sẽ được tô màu.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} tiles painted <span lang="vi">ô đã tô màu</span></p>
       <ul class="wall" style="--cols:${cols}">${L.words.map((w, i) => tile(w, L, i)).join("")}</ul>`);
  }

  /* ---------- stencil boards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("stencils", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="stencil-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="stencil">
          <div class="st-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="st-body">
          <p class="st-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="st-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="st-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${BRUSH}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- sentence mixer (the builder) ---------- */
  const picks = {};
  function mixer(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || ((B.pickers.find((pk) => pk.options.some((o) => o.image)) || B.pickers[0]).options[p[B.pickers.findIndex((pk) => pk.options.some((o) => o.image))]] || {}).image;
    return panel("mixer", "", "Paint mixer", "Pha câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="mix-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-pots">${pk.options.map((o, j) => `<button type="button" class="pot${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="mix-wall">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="mix-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="mix-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-mixer="${esc(L.id)}"`);
  }

  /* ---------- story, report, -ous, reading, listening, letter, quiz, song ---------- */
  function storyBlock(st) {
    return panel("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no">${i + 1}</span></li>`).join("")}</ol>`);
  }
  function report(R) {
    return panel("news", "", R.title, R.titleVi,
      `<div class="news-card"><img src="${R.image}" alt="A TV reporter with a microphone at a festival" loading="lazy">
        <div><p class="news-tag">Live <span lang="vi">Trực tiếp</span></p>${R.lines.map(([en, v]) => listen(en, v, "say say-para")).join("")}
        <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(R.lines.map((l) => l[0]).join(" ")))}">${EAR}<span>Hear the whole report <span lang="vi">Nghe cả bản tin</span></span></button></div></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  function ousChart(rows) {
    return panel("ous", "", "Working with words: -ous", "Tạo tính từ với -ous",
      `<p class="how">Tap a pair to hear the noun and the adjective.${vi("Chạm để nghe danh từ và tính từ.", "span")}</p>
       <ul class="ous-list">${rows.map(([n, a, v]) => `<li><button type="button" class="ous-pair" data-say="${esc(`${n}. ${a}.`)}"><span class="ous-n">${esc(n)}</span><span class="a-arrow" aria-hidden="true">→</span><span class="ous-a">${esc(a.slice(0, a.length - (a.endsWith("ious") ? 4 : 3)))}<b>${esc(a.endsWith("ious") ? "ious" : "ous")}</b></span>${vi(v)}</button></li>`).join("")}</ul>`);
  }
  function reading(R) {
    const open = store.ticked("chart");
    return panel("festivals", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="fest-list">${R.festivals.map((f) => `<li class="fest fest-${f.fest}"><img src="${f.image}" alt="" loading="lazy"><div><h4>${esc(f.name)}</h4>${listen(f.en, f.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="chart-h">Complete the chart <span lang="vi">Hoàn thành bảng</span></h4>
       <p class="how">Tap a box to paint in the answer.${vi("Chạm vào ô để hiện đáp án.", "span")}</p>
       <div class="chart-scroll"><table class="chart"><thead><tr><th scope="col">Name? <span lang="vi">Tên?</span></th>${R.festivals.map((f) => `<th scope="col">${esc(f.name)}</th>`).join("")}</tr></thead>
       <tbody>${R.rows.map(([q, qv], r) => `<tr><th scope="row">${esc(q)}${vi(qv)}</th>${R.festivals.map((f, c) => {
         const k = `${r}-${c}`, [en, v] = f.chart[r];
         return `<td>${open.has(k) ? `<span class="cell is-open">${esc(en)}${vi(v)}</span>` : `<button type="button" class="cell" data-chart="${k}" aria-label="Show: ${esc(q)} ${esc(f.name)}">?</button>`}</td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="source">${esc(R.source)}</p>`, ' id="chartPanel"');
  }
  function listening(Li) {
    return panel("listen", "", Li.title, Li.titleVi,
      `<div class="listen-card"><img src="${Li.image}" alt="People ride white horses through a town street at a festival" loading="lazy">
        <dl>${Li.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(Li.listen)}${vi(Li.listenVi)}</p><p class="source">${esc(Li.source)}</p>`);
  }
  function letter(Le) {
    const all = [Le.greeting + ",", ...Le.paras.map((p) => p[0]), Le.closing, Le.from].join(" ");
    return panel("letter", "", "Danny’s letter", "Lá thư của Danny",
      `<div class="letter-wrap"><article class="letter-paper" aria-label="Danny’s letter">
         <img class="letter-photo" src="${Le.photo}" alt="" loading="lazy">
         <p class="letter-addr">${Le.address.map(esc).join("<br>")}<br><span class="letter-date">${esc(Le.date)}</span></p>
         <p class="letter-hi"><mark>${esc(Le.greeting)}</mark></p>
         ${Le.paras.map(([en, v]) => listen(en, v, "say say-para letter-p")).join("")}
         <p class="letter-end"><mark>${esc(Le.closing)}</mark><br>${esc(Le.from)}</p>
       </article>
       <ol class="letter-notes">${Le.notes.map(([en, v]) => `<li>${listen(en, v, "say say-note")}</li>`).join("")}</ol></div>
       <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(all))}">${EAR}<span>Read the whole letter <span lang="vi">Đọc cả lá thư</span></span></button>`);
  }
  function quiz(list) {
    return panel("quiz", "", "Unit quiz", "Đố vui cả bài",
      `<p class="how">Say your answer, then tap the card to check.${vi("Nói đáp án rồi chạm vào thẻ để kiểm tra.", "span")}</p>
       <ol class="quiz-list">${list.map(([q, a, v], i) => `<li class="qz qz-${i % 5}"><span class="qz-no">${i + 1}</span><p class="qz-q">${esc(nice(q))}${vi(v)}</p>
         <button type="button" class="btn btn-quiet qz-show" data-quiz="${esc(nice(a))}" aria-expanded="false">Show the answer <span lang="vi">Xem đáp án</span></button></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))];
    const done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each gap, then sing along.${vi("Chọn từ đúng cho mỗi chỗ trống rồi hát theo.", "span")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         if (!l.answer) return `<li class="song-line is-done"><img src="${l.image}" alt="">${listen(l.line, "", "say say-sing")}</li>`;
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           ${ok ? listen(full, "", "say say-sing") : `<p class="song-text">${esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${opts.map((o) => `<button type="button" class="chip-btn" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Paint pot challenge", "Thử thách hũ sơn",
      `<p class="drops-count">Pot ${i + 1} of ${list.length}<span class="drops" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function touchUp(o) {
    return panel("touchup", "", o.wrong ? "Wet paint! Fix it" : "Remember", o.wrong ? "Sơn còn ướt! Sửa lại" : "Ghi nhớ",
      `<div class="tu">${o.wrong ? `<p class="tu-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="tu-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="tu-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-no">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.report ? report(L.report) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.ous ? ousChart(L.ous) : ""}${L.listening ? listening(L.listening) : ""}${L.letter ? letter(L.letter) : ""}${L.quiz ? quiz(L.quiz) : ""}${L.song ? song(L.song) : ""}
      ${grammar(L)}${L.builder ? mixer(L) : ""}${L.oops ? touchUp(L.oops) : ""}${practice(L)}
      <p class="next-panel"><button type="button" class="btn btn-main" data-go="${next}">${BRUSH}<span>${next === "review" ? "Paint the mural" : `Panel ${LESSONS[n + 1].id}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Tô bức tranh tường" : `Sang mảng ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the mural (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const painted = () => store.ticked("mural");
  const muralQ = () => POOL[store.get("muralAt", 0) % POOL.length];
  function mural() {
    const f = painted(), full = f.size >= ITEMS.length;
    return `<div class="mural" id="mural"><div class="mural-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="mural-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="mural-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="mural-wall">${ITEMS.map((w, i) => `<li class="mw${f.has(String(i)) ? " is-painted" : ""}"><img src="${w.image}" alt=""><span class="mw-name">${f.has(String(i)) ? esc(nice(w.word)) : "sketch"}</span></li>`).join("")}</ol>
      ${full ? `<div class="mural-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-mural-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card mural-q" data-flow="mural"><p class="how">${esc(COL.how)}</p>${question(muralQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-wall"><span class="lh-no">★</span><div><h2 id="h-review">The mural${vi("Bức tranh tường")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("mural-panel", "", "Paint the sketches", "Tô màu các hình phác thảo", mural())}
      ${panel("recap", "", "One stencil from every panel", "Mẫu câu của từng mảng tranh", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${i % 5}"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- paint pots (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Paint pots${vi("Ngân hàng câu hỏi")}</h2>
      <label>Panel <span lang="vi">Mảng</span> <select id="bankFilter">${[["all", "All panels"], ...LESSONS.map((L) => [L.id, `Panel ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c07412", cool: C.accent4, good: "#24704a", bad: C.accent2, display: "Rowdies", read: "Lexend" } });
    /* bring the open flag into view along the bunting only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .bunting"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the stencil deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="stencil-deck" data-dir="${v.dir || ""}">
      <header class="sd-top"><p>Stencil cards · Panel ${esc(L.id || "")} <span lang="vi">Thẻ mẫu</span></p><button type="button" class="sd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sd-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sd-text">${sl.top ? `<p class="sd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="d-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sd-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="sd-drops" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Stencil cards" });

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
    if (!ok && tries < 2) { fb.innerHTML = `<span class="fb-no">✗</span> Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "mural") {
      if (ok) {
        const f = painted(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("mural", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("muralAt", store.get("muralAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-mural-next>${ok ? "Next sketch" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next pot" : "Start again"} <span lang="vi">${at + 1 < n ? "Hũ tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function paint(btn) {
    const key = btn.dataset.tileWord, li = btn.closest(".tile");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-painted");
    const wet = li.querySelector(".tile-wet"); if (wet) wet.textContent = "painted";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.tileWord) { paint(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-mixer]"); box.outerHTML = mixer(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.muralNext != null || d.muralReset != null) { if (d.muralReset != null) { store.set("mural", []); store.set("muralAt", 0); } $("#mural").outerHTML = mural(); return; }
    if (d.chart) { store.tick("chart", d.chart); const L = LESSONS.find((x) => x.reading); $("#chartPanel").outerHTML = reading(L.reading); return; }
    if (d.quiz != null) { const li = t.closest(".qz"); li.classList.add("is-open"); t.outerHTML = `<p class="qz-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(d.quiz)}</p>`; K.say(K.plain(d.quiz)); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = LESSONS.find((x) => x.song).song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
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
