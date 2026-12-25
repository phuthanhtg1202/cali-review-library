/* Clockwork Archive: this unit's own design.
   The Museum of Inventions' storeroom after hours. The archive clock has stopped and the inventions are out of their
   cases. Each lesson is one wooden card-catalogue drawer, pulled out from the drawer wall at the top. Every word is a
   museum object label that gets a CATALOGUED string tag once heard, grammar steps hang on brass-framed caption boards,
   the pen history runs along one long shelf, and the big review puts ten inventions back in their glass cases, oldest
   first, while the archive clock's hand moves one step a case.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const KEY = '<svg class="key-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="12" r="3.8"/><path d="M11.3 12H21m-3 0v3.2m-3-3.2v2.4"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as chips: slot words (thing, past participle …) are drawn as empty brass slots */
  const ROLE = [[/^(how about|why|when|where|who|what|because|to begin with,|soon after, \/ later,|during|in)$/i, "ask"],
    [/^(is|are|was|were|is \/ are|was \/ were|isn’t \/ aren’t|is \/ was|was made|be|being|looks like|could|would be|was born|was invented|lets|there will be|i think|is \/ are \/ isn’t|maybe|let’s|can you)$/i, "be"],
    [/^(it|that|i|you|thing|person|it \/ that)$/i, "who"],
    [/^(past participle|ment|noun|made of|made from|by|the most important invention|verb-s|verb-ing|verb|past verb)$/i, "key"]];
  const SLOT = /^(thing|person|noun|verb|verb-s|verb-ing|past verb|past participle|material|place|year|time|sentence|a \/ the \/ a lot of|the 1880s|the next three years)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="becomes">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, "").toLowerCase();
      const r = (ROLE.find(([re]) => re.test(bare)) || [0, ""])[1];
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered arrows under the general structure: [from, to, why in Vietnamese]; a step's fix list (1-based) marks
     the rows that are mistakes: from is crossed out with ✗, to gets ✓ */
  const arrows = (rows, fix = []) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => {
    const bad = fix.includes(k + 1);
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* an archive panel: a cream catalogue card with a brass label holder for its title */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span class="holder"><span>${esc(nice(title))}</span>${vi(titleVi)}</span></h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Museum of Inventions · After hours <span lang="vi">Sau giờ mở cửa</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${KEY}<span>${esc(H.start)} <span lang="vi">Mở kho lưu trữ</span></span></button>
      </div>`;
  }

  /* ---------- the drawer wall (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const drawers = LESSONS.map((L) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="drawer${all ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="drawer-card"><small>Drawer</small> ${esc(L.id)}</span><span class="drawer-name">${esc(nice(L.title))}</span>
        <span class="drawer-pull" aria-hidden="true"></span>
        <span class="drawer-got" aria-label="${n} of ${L.words.length} objects catalogued">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Display cases", "Tủ trưng bày", "cases"], ["bank", "Card index", "Ngân hàng câu hỏi", "index"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="drawer drawer-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="drawer-name">${t}</span><span class="drawer-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="drawers" aria-label="Archive drawers">${drawers}${extra}</ol>`;
  }

  /* ---------- object labels (vocabulary) ---------- */
  function label(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="exhibit${done ? " is-done" : ""}" style="--i:${i}">
      <button type="button" class="ex-in" data-ex-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and catalogue it">
        <span class="ex-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="ex-card"><span class="ex-no" aria-hidden="true">INV 5.${esc(L.id)}.${i + 1}${w.year ? ` · ${esc(w.year)}` : ""}</span>
          <span class="ex-word">${esc(nice(w.word))}</span><span class="ex-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="tag" aria-hidden="true">${done ? "Catalogued" : "Not yet"}</span>
      </button>
      ${w.model ? `<button type="button" class="ex-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("labels", "vocab", "Object labels", "Từ vựng",
      `<p class="how">Tap a label to hear the word. Every word you hear gets a Catalogued tag.${vi("Chạm vào nhãn để nghe từ. Từ nào đã nghe sẽ được gắn thẻ “Catalogued”.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} objects catalogued <span lang="vi">món đã phân loại</span></p>
       <ul class="ex-grid" style="--cols:${cols}">${L.words.map((w, i) => label(w, L, i)).join("")}</ul>`);
  }
  /* Working with words: each verb card turns over to show its -ment noun */
  function suffix(S, L) {
    const open = store.ticked("ment");
    return panel("ment", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="ment-row">${S.pairs.map((p, k) => { const o = open.has(String(k));
         return `<li class="ment${o ? " is-open" : ""}"><img src="${p.image}" alt="" loading="lazy">
           <button type="button" class="ment-flip" data-ment="${k}" aria-expanded="${o}" data-say="${esc(o ? p.noun : `${p.verb}. ${p.noun}.`)}">
             <span class="ment-verb">${esc(p.verb)}</span><span class="ment-arrow" aria-hidden="true">+ ment →</span>
             <b class="ment-noun">${o ? esc(p.noun) : "?"}</b>${o ? vi(p.vi) : ""}</button>
           ${o ? listen(p.model, p.modelVi, "say say-line") : ""}</li>`; }).join("")}</ul>`, ` id="mentPanel" data-lesson="${esc(L.id)}"`);
  }

  /* ---------- caption boards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("boards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="board-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="board">
          <div class="board-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="board-body">
          <p class="board-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows, s.fix)}
          <p class="board-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="board-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${KEY}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the label maker (the builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    return panel("maker", "", "Label maker", "Máy in nhãn",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, exhibit text, timeline, definitions, listening, biography, quiz, song ---------- */
  function storyBlock(st) {
    return panel("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no">${i + 1}</span></li>`).join("")}</ol>
       ${st.source ? `<p class="source">${esc(st.source)}</p>` : ""}`);
  }
  /* Lesson 3: the exhibit text; "Find the passive" lights the passive verbs in each paragraph */
  const lit = (text, spots, on) => {
    let h = esc(nice(text));
    if (on) (spots || []).forEach((s) => { const t = esc(nice(s)); h = h.replace(t, `<mark>${t}</mark>`); });
    return h;
  };
  function exhibitText(R, L) {
    const on = store.get("spot", false);
    return panel("plaque", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="plaque-list">${R.parts.map((p) => `<li><img src="${p.image}" alt="" loading="lazy"><div><h4>${esc(nice(p.name))}${vi(p.nameVi)}</h4>
         <button type="button" class="say say-para" data-say="${esc(K.plain(p.en))}">${EAR}<span>${lit(p.en, p.spot, on)}${vi(p.vi)}</span></button></div></li>`).join("")}</ol>
       <p class="plaque-tools"><button type="button" class="btn ${on ? "btn-main" : "btn-quiet"}" data-spot aria-pressed="${on}">Find the passive <span lang="vi">Tìm câu bị động</span></button>
         <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(R.parts.map((p) => p.en).join(" ")))}">${EAR}<span>Hear it all <span lang="vi">Nghe cả bài</span></span></button></p>
       <p class="source">${esc(R.source)}</p>`, ` id="plaquePanel" data-lesson="${esc(L.id)}"`);
  }
  /* Lesson 5: the pen timeline, one stop on a long shelf per era, then True or False */
  function timeline(R) {
    const ans = store.get("tf", {});
    return panel("shelf", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="tl">${R.parts.map((p) => `<li class="tl-stop"><span class="tl-year">${esc(nice(p.year))}</span><img src="${p.image}" alt="" loading="lazy">
         <h4>${esc(nice(p.name))}${vi(p.nameVi)}</h4>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <h4 class="tf-h">True or False? <span lang="vi">Đúng hay sai?</span></h4>
       <ol class="tf-list">${R.checks.map(([s, ok], k) => { const a = ans[k];
         return `<li class="tf${a != null ? (a === ok ? " is-right" : " is-wrong") : ""}"><span>${esc(nice(s))}</span><span class="tf-btns">${[true, false].map((v) => `<button type="button" data-tf="${k}" data-v="${v}" aria-pressed="${a === v}"${a != null ? " disabled" : ""}>${v ? "True" : "False"}</button>`).join("")}</span>
           ${a != null ? `<span class="tf-note">${a === ok ? "✓ Yes!" : `✗ It’s ${ok ? "true" : "false"}.`}</span>` : ""}</li>`; }).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`, ' id="shelfPanel"');
  }
  /* Lesson 6: words in context. Read the definition, say the word, tap to check */
  function definitions(list) {
    const open = store.ticked("def");
    return panel("defs", "", "Words in context: what is the word?", "Từ trong ngữ cảnh: đó là từ gì?",
      `<p class="how">Read the dictionary card. Say the word, then tap to check.${vi("Đọc thẻ từ điển. Nói từ đó rồi chạm để kiểm tra.", "span")}</p>
       <ol class="def-list">${list.map(([word, en, v], k) => `<li class="def${open.has(String(k)) ? " is-open" : ""}"><p class="def-en">${esc(nice(en))}${vi(v)}</p>
         ${open.has(String(k)) ? `<b class="def-word">${esc(word)}</b>` : `<button type="button" class="btn btn-quiet" data-def="${k}" data-say="${esc(word)}">Show the word <span lang="vi">Xem từ</span></button>`}</li>`).join("")}</ol>`, ' id="defPanel"');
  }
  /* Lesson 6: the listening. Hear each child, pick the opinion a–d */
  function opinions(Li) {
    const got = store.get("op", {});
    return panel("hear", "", Li.title, Li.titleVi,
      `<p class="how">${esc(Li.how)}${vi(Li.howVi)}</p>
       <ol class="op-key">${Li.opinions.map(([k, en, v]) => `<li><b>${k}</b> ${esc(nice(en))}${vi(v)}</li>`).join("")}</ol>
       <ol class="op-list">${Li.speakers.map((s, i) => { const g = got[i];
         return `<li class="op${g === s.answer ? " is-right" : ""}"><img src="${s.image}" alt="" loading="lazy"><div>
           <p class="op-who"><b>${esc(s.who)}</b>${g === s.answer ? `: ${esc(s.name)} · ${esc(s.thing)}` : ""}</p>
           <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(s.en))}">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
           ${g === s.answer ? `<p class="op-said">${esc(nice(s.en))}${vi(s.vi)}</p>` : ""}
           <div class="op-opts" role="group" aria-label="Which opinion?">${Li.opinions.map(([k]) => `<button type="button" data-op="${i}" data-v="${k}"${g === s.answer ? " disabled" : ""} aria-pressed="${g === k}" class="${g === k ? (k === s.answer ? "is-right" : "is-wrong") : ""}">${k}</button>`).join("")}</div></div></li>`; }).join("")}</ol>
       <p class="source">${esc(Li.source)}</p>`, ' id="hearPanel"');
  }
  /* Lesson 7: the biography with its margin notes, the connector practice and the three-picture task */
  function biography(R) {
    const done = store.get("circle", {}), showModel = store.get("model", false), T = R.task;
    const keyed = (p) => (p.key ? esc(nice(p.en)).replace(esc(p.key), `<mark>${esc(p.key)}</mark>`) : esc(nice(p.en)));
    return panel("bio", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="bio-list">${R.parts.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">
         <button type="button" class="say say-para" data-say="${esc(K.plain(p.en))}">${EAR}<span>${keyed(p)}${vi(p.vi)}</span></button>
         <aside class="note"><b>${esc(nice(p.name))}</b> ${esc(nice(p.tip))}${vi(p.tipVi)}</aside></li>`).join("")}</ol>
       <h4 class="circle-h">Read and circle <span lang="vi">Đọc và khoanh</span></h4>
       <ol class="circle-list">${R.circle.map(([a, opts, right, b, v], k) => { const d = done[k];
         return `<li class="circle${d === right ? " is-right" : ""}"><span>${esc(nice(a))}</span> ${opts.map((o) => `<button type="button" data-circle="${k}" data-v="${esc(o)}"${d === right ? " disabled" : ""} class="${d === o ? (o === right ? "is-right" : "is-wrong") : ""}">${esc(o)}</button>`).join(" / ")} <span>${esc(nice(b))}</span>${d === right ? vi(v, "p") : ""}</li>`; }).join("")}</ol>
       <h4 class="circle-h">Your story: ${esc(T.title)} <span lang="vi">Câu chuyện của em: ${esc(T.titleVi)}</span></h4>
       <div class="task"><ol class="task-pics">${T.images.map((p, i) => `<li><span>${i + 1}</span><img src="${p}" alt="" loading="lazy"></li>`).join("")}</ol>
         <p class="task-words">Useful words: ${T.useful.map((x) => `<b>${esc(x)}</b>`).join(" · ")}</p>
         <p class="how">Write 20 words or more. Use To begin with, Soon after, Later and During.${vi("Viết từ 20 từ trở lên. Dùng To begin with, Soon after, Later và During.", "span")}</p>
         ${showModel ? `<div class="model">${listen(T.model, T.modelVi, "say say-para")}</div>` : `<button type="button" class="btn btn-quiet" data-model>Show a model story <span lang="vi">Xem bài mẫu</span></button>`}</div>
       <p class="source">${esc(R.source)}</p>`, ' id="bioPanel"');
  }
  function quiz(list) {
    return panel("quiz", "", "Unit quiz", "Đố vui cả bài",
      `<p class="how">Say your answer, then tap the card to check.${vi("Nói đáp án rồi chạm vào thẻ để kiểm tra.", "span")}</p>
       <ol class="quiz-list">${list.map(([q, a, v], i) => `<li class="qz"><span class="qz-no">${i + 1}</span><p class="qz-q">${esc(nice(q))}${vi(v)}</p>
         <button type="button" class="btn btn-quiet qz-show" data-quiz="${esc(nice(a))}" aria-expanded="false">Show the answer <span lang="vi">Xem đáp án</span></button></li>`).join("")}</ol>`);
  }
  function song(S) {
    const on = store.ticked("songWord"), W = K.words();
    const pic = (t) => { const hit = W.find((x) => t.startsWith(x.word) || x.word.startsWith(t.replace(/s$/, ""))); return hit ? hit.image : ""; };
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
       <ul class="song-tiles">${S.listenFor.map((t, k) => `<li><button type="button" class="tile${on.has(String(k)) ? " is-on" : ""}" data-song-word="${k}" aria-pressed="${on.has(String(k))}">${pic(t) ? `<img src="${pic(t)}" alt="">` : ""}<span>${esc(t)}</span></button></li>`).join("")}</ul>
       <h4 class="circle-h">Practice lines <span lang="vi">Câu luyện tập</span></h4>
       <div class="song-lines">${S.practice.map(([en, v]) => listen(en, v, "say say-line")).join("")}</div>
       <p class="source">${esc(S.source)}</p>`, ' id="songPanel"');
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
    return panel("practice", "practice", "Catalogue check", "Kiểm tra danh mục",
      `<p class="ticks-count">Card ${i + 1} of ${list.length}<span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function watchOut(o) {
    return panel("watch", "", o.wrong ? "Curator’s note: fix it" : "Remember", o.wrong ? "Ghi chú: sửa lỗi" : "Ghi nhớ",
      `<div class="wo">${o.wrong ? `<p class="wo-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="wo-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="wo-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], R = L.reading;
    const read = R ? (R.timeline ? timeline(R) : R.bio ? biography(R) : exhibitText(R, L)) : "";
    return `<section class="lesson drawer-open" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-no"><small>Drawer</small>${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${R && !R.timeline && !R.bio ? read : ""}
      ${vocab(L)}${L.suffix ? suffix(L.suffix, L) : ""}${R && (R.timeline || R.bio) ? read : ""}${L.definitions ? definitions(L.definitions) : ""}${L.listening ? opinions(L.listening) : ""}${L.quiz ? quiz(L.quiz) : ""}${L.song ? song(L.song) : ""}
      ${grammar(L)}${L.builder ? maker(L) : ""}${L.oops ? watchOut(L.oops) : ""}${practice(L)}
      <p class="next-drawer"><button type="button" class="btn btn-main" data-go="${next}">${KEY}<span>${next === "review" ? "Go to the display cases" : `Drawer ${esc(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Tới tủ trưng bày" : `Sang ngăn kéo ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the display cases (the big review) ----------
     Ten glass cases on one long shelf, oldest invention on the left. An empty case shows a dashed outline and its year;
     a right answer puts the next invention back. The archive clock's hand sits one step further for every full case;
     it only moves when a case is filled (no ticking loop). */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const filled = () => store.ticked("cases");
  const caseQ = () => POOL[store.get("caseAt", 0) % POOL.length];
  function clock(n, total) {
    const a = (n / total) * 360, rad = ((a - 90) * Math.PI) / 180, f = (x) => x.toFixed(1);
    const ticks = Array.from({ length: total }, (_, i) => { const r2 = ((i / total) * 360 - 90) * Math.PI / 180;
      return `<line x1="${f(50 + 36 * Math.cos(r2))}" y1="${f(50 + 36 * Math.sin(r2))}" x2="${f(50 + 42 * Math.cos(r2))}" y2="${f(50 + 42 * Math.sin(r2))}" class="${i < n ? "is-on" : ""}"/>`; }).join("");
    return `<svg class="clock" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="clock-rim"/><circle cx="50" cy="50" r="42" class="clock-face"/>${ticks}
      <line x1="50" y1="50" x2="${f(50 + 30 * Math.cos(rad))}" y2="${f(50 + 30 * Math.sin(rad))}" class="clock-hand"/><circle cx="50" cy="50" r="4" class="clock-pin"/></svg>`;
  }
  function cases() {
    const f = filled(), full = f.size >= ITEMS.length;
    return `<div class="cases" id="cases"><div class="cases-head">${clock(f.size, ITEMS.length)}${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="cases-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="cases-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="case-row" aria-label="Display cases, oldest first">${ITEMS.map((w, i) => { const on = f.has(String(i));
        return `<li class="case${on ? " is-full" : ""}"><span class="case-glass">${on ? `<img src="${w.image}" alt="${esc(nice(w.word))}">` : `<span class="case-empty" aria-label="empty case">?</span>`}</span>
          <span class="case-plate"><b>${on ? esc(nice(w.word)) : "· · ·"}</b><small>${esc(w.year || "")}</small></span></li>`; }).join("")}</ol>
      ${full ? `<div class="cases-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-cases-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card cases-q" data-flow="cases"><p class="how">${esc(COL.how)}</p>${question(caseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-no"><small>Hall</small>★</span><div><h2 id="h-review">The display cases${vi("Tủ trưng bày")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("cases-panel", "", "Put the inventions back", "Xếp phát minh về tủ", cases())}
      ${panel("recap", "", "One pattern from every drawer", "Mẫu câu của từng ngăn kéo", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the stories again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}${storyBlock(LESSONS[3].story)}</details>
    </section>`;
  }

  /* ---------- the card index (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Card index${vi("Ngân hàng câu hỏi")}</h2>
      <label>Drawer <span lang="vi">Ngăn kéo</span> <select id="bankFilter">${[["all", "All drawers"], ...LESSONS.map((L) => [L.id, `Drawer ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: C.brass, cool: C.accent4, good: "#2f7a4a", bad: C.accent2, display: "Alegreya", read: "Montserrat" } });
    /* bring the open drawer into view along the drawer wall only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .drawers"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the caption cards (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="cc-deck" data-dir="${v.dir || ""}">
      <header class="cc-top"><p>Caption cards · Drawer ${esc(L.id || "")} <span lang="vi">Thẻ chú thích</span></p><button type="button" class="cc-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cc-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cc-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cc-text">${sl.top ? `<p class="cc-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="d-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="cc-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="cc-ticks" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Caption cards" });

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
    if (kind === "cases") {
      if (ok) {
        const f = filled(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("cases", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("caseAt", store.get("caseAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-cases-next>${ok ? "Next case" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next card" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function catalogue(btn) {
    const key = btn.dataset.exWord, li = btn.closest(".exhibit");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-done");
    const tg = li.querySelector(".tag"); if (tg) tg.textContent = "Catalogued";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (part) => LESSONS.find((x) => (part === "timeline" ? x.reading && x.reading.timeline : part === "bio" ? x.reading && x.reading.bio : x[part]));

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.exWord) { catalogue(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-maker]"); box.outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.casesNext != null || d.casesReset != null) { if (d.casesReset != null) { store.set("cases", []); store.set("caseAt", 0); } $("#cases").outerHTML = cases(); return; }
    if (d.ment != null) { store.tick("ment", d.ment); const L = lessonWith("suffix"); $("#mentPanel").outerHTML = suffix(L.suffix, L); return; }
    if (d.spot != null) { store.set("spot", !store.get("spot", false)); const L = K.lesson($("#plaquePanel").dataset.lesson); $("#plaquePanel").outerHTML = exhibitText(L.reading, L); return; }
    if (d.tf != null) { const a = store.get("tf", {}); if (a[d.tf] == null) { a[d.tf] = d.v === "true"; store.set("tf", a); } const R = lessonWith("timeline").reading; K.say(K.plain(R.checks[+d.tf][0])); $("#shelfPanel").outerHTML = timeline(R); return; }
    if (d.def != null) { store.tick("def", d.def); $("#defPanel").outerHTML = definitions(lessonWith("definitions").definitions); return; }
    if (d.op != null) { const g = store.get("op", {}); g[d.op] = d.v; store.set("op", g); const Li = lessonWith("listening").listening, s = Li.speakers[+d.op]; if (d.v === s.answer) autoSay(K.plain(s.en)); $("#hearPanel").outerHTML = opinions(Li); return; }
    if (d.circle != null) { const c = store.get("circle", {}); c[d.circle] = d.v; store.set("circle", c); $("#bioPanel").outerHTML = biography(lessonWith("bio").reading); return; }
    if (d.model != null) { store.set("model", true); $("#bioPanel").outerHTML = biography(lessonWith("bio").reading); return; }
    if (d.songWord != null) { const s = store.ticked("songWord"); if (s.has(d.songWord)) store.set("songWord", [...s].filter((x) => x !== d.songWord)); else store.tick("songWord", d.songWord); $("#songPanel").outerHTML = song(lessonWith("song").song); return; }
    if (d.quiz != null) { const li = t.closest(".qz"); li.classList.add("is-open"); t.outerHTML = `<p class="qz-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(d.quiz)}</p>`; K.say(K.plain(d.quiz)); }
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
