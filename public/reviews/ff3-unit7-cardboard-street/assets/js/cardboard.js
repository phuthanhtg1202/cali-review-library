/* Cardboard Main Street: this unit's own design.
   Max and Holly have built Main Street out of cardboard boxes on the living-room floor. Each lesson is one box
   building on the street, chosen from the row of shop fronts at the top. Every word sits behind a cardboard door
   that swings open once it is heard, how-often words get a week strip of seven tick boxes, grammar steps hang as
   shop signs, and the big review lights up the windows of the street at dusk, one right answer at a time.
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
  const DOOR = '<svg class="door-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h10v17"/><path d="M16 4l3 2v15"/><circle cx="13" cy="13" r="1"/><path d="M3 21h18"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* formula chips: the slot words are drawn as dashed cut-outs, the rest as solid card */
  const SLOT = /^(verb|verb-s|verb-ing|place|places|the place|month|day|time|who|name|kind|noun|adjective|letters|word|she \/ he|he \/ she|always \/ sometimes \/ never|sometimes \/ never|place \/ time|ow or ou\?|\.\.\.|…)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()), bare = t.replace(/[?.!]+$/, ""); return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}">${esc(t)}</span>`; })
      .join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered arrows under the general structure: [from, to, why in Vietnamese, why in English, kind].
     A "fix" row is a common mistake: from is crossed out with ✗, to gets ✓; a "change" row has no marks. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a cardboard box section with a strip of masking tape holding its name */
  const box = (cls, land, title, titleVi, body, extra = "") => `<section class="box ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="box-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  /* the week strip: seven tick boxes (always 7, sometimes 3, never 0) */
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const week = (n, label) => `<span class="week" role="img" aria-label="${esc(label)}: ${n} days of 7">${DAYS.map((d, i) => `<span class="wk${(n === 3 ? [1, 3, 5].includes(i) : i < n) ? " is-on" : ""}"><small>${d}</small></span>`).join("")}</span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Max and Holly’s cardboard town <span lang="vi">Thị trấn bìa cứng của Max và Holly</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${DOOR}<span>${esc(H.start)} <span lang="vi">Dạo phố chính</span></span></button>
      </div>`;
  }

  /* ---------- the street (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  const ROOF = {
    gable: '<path d="M4 34L50 4l46 30z"/>', flat: '<path d="M6 22h88v12H6z"/><path d="M10 14h80v8H10z"/>', round: '<path d="M8 34a42 30 0 0 1 84 0z"/>',
    tent: '<path d="M4 34L22 8l14 20L50 4l14 24L78 8l18 26z"/>', marquee: '<path d="M10 34V14h80v20z"/><path d="M24 14V6h52v8"/>', saw: '<path d="M4 34V14l23 10V14l23 10V14l23 10V14l23 10v10z"/>',
  };
  function renderNav() {
    const houses = LESSONS.map((L, k) => {
      const n = heardIn(L), all = n === L.words.length, on = current === `lesson-${L.id}`;
      return `<li class="hs hs-${k % 6}"><button type="button" class="house${all ? " is-full" : ""}" data-go="lesson-${L.id}"${on ? ' aria-current="page"' : ""}>
        <svg class="roof" viewBox="0 0 100 34" aria-hidden="true" preserveAspectRatio="none">${ROOF[L.roof] || ROOF.gable}</svg>
        <span class="facade"><span class="h-no">${esc(L.id)}</span><span class="h-name">${esc(nice(L.title))}</span>
        <span class="h-lit" aria-label="${n} of ${L.words.length} doors open">${L.words.map((w, i) => `<i class="${i < n ? "is-on" : ""}"></i>`).join("")}</span>
        <span class="h-door" aria-hidden="true"></span></span></button></li>`;
    }).join("");
    const extra = [["review", "Night street", "Phố đêm", "night"], ["bank", "Ticket booth", "Ngân hàng câu hỏi", "booth"], ["games", "Playground", "Trò chơi", "play"]]
      .map(([v, t, tv, cls]) => `<li class="hs hs-${cls}"><button type="button" class="house house-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>
        <svg class="roof" viewBox="0 0 100 34" aria-hidden="true" preserveAspectRatio="none">${cls === "booth" ? ROOF.marquee : cls === "play" ? ROOF.tent : ROOF.gable}</svg>
        <span class="facade"><span class="h-name">${t}</span><span class="h-vi" lang="vi">${tv}</span></span></button></li>`).join("");
    return `<ol class="street" aria-label="Buildings on Main Street">${houses}${extra}</ol><div class="kerb" aria-hidden="true"></div>`;
  }

  /* ---------- door cards (vocabulary) ---------- */
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, open = heard().has(key);
    return `<li class="dc${open ? " is-open" : ""}" style="--i:${i}">
      <button type="button" class="dc-in" data-door="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and open the door">
        <span class="dc-sign">${esc(nice(w.word))}</span>
        <span class="dc-frame"><img src="${w.image}" alt="" loading="lazy"><span class="dc-leaf" aria-hidden="true"><span class="knob"></span></span></span>
        <span class="dc-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.week != null ? week(w.week, w.word) : ""}
      ${w.model ? `<button type="button" class="dc-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return box("doors", "vocab", "Knock on the doors", "Gõ cửa từng nơi",
      `<p class="how">Tap a door to hear the word. The door opens once you have heard it.${vi("Chạm vào cửa để nghe từ. Nghe xong cửa sẽ mở.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} doors open <span lang="vi">cửa đã mở</span></p>
       <ul class="dc-grid" style="--cols:${cols}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }

  /* ---------- shop signs (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return box("signs", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sign-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="sign"><span class="strings" aria-hidden="true"></span><div class="sign-board">
          <div class="sign-pics n-${Math.min(pics.length, 3)}">${pics.slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="sign-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="sign-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${DOOR}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the trip planner (the builder) ---------- */
  const picks = {};
  function planner(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    return box("planner", "", "Plan a trip", "Lên kế hoạch đi chơi",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pl-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="pl-out">${r.image ? `<img src="${r.image}" alt="">` : ""}<div class="pl-lines">
         ${r.tag ? `<span class="pl-tag" aria-hidden="true">${esc(r.tag)}</span>` : ""}
         ${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="pl-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-planner="${esc(L.id)}"`);
  }

  /* ---------- story, song and chant, reading, word kinds ---------- */
  function storyBlock(st) {
    return box("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no">${i + 1}</span></li>`).join("")}</ol>
       <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(st.panels.flatMap((p) => p.lines.map((l) => l[1])).join(" ")))}">${EAR}<span>Hear the whole story <span lang="vi">Nghe cả câu chuyện</span></span></button>`);
  }
  /* a song or a chant with gaps: choose the word for each gap, then the line can be heard */
  const SING = {
    song: (S) => [`Song: ${S.title}`, `Bài hát: ${S.titleVi}`, "Choose the word for each gap, then sing along.", "Chọn từ đúng cho mỗi chỗ trống rồi hát theo."],
    chant: (S) => [`Chant: ${S.title}`, `Bài vè: ${S.titleVi}`, "Choose the ow or ou word for each gap, then chant.", "Chọn từ có ow hoặc ou cho mỗi chỗ trống rồi đọc vè."],
  };
  function sing(S, key) {
    const [title, titleVi, how, howVi] = SING[key](S);
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))];
    const done = store.get(key, {});
    const full = S.lines.map((l) => l.line.replace("___", l.answer || "")).join(" ");
    return box(`sing sing-${key}`, "", title, titleVi,
      `<div class="sing-in"><img class="sing-pic" src="${S.image}" alt="" loading="lazy"><div>
       <p class="how">${esc(how)}${vi(howVi, "span")}</p>
       <ol class="sing-lines">${S.lines.map((l, i) => {
         if (!l.answer || done[i]) return `<li class="sl is-done">${listen(l.line.replace("___", l.answer || ""), "", "say say-sing")}</li>`;
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         return `<li class="sl" data-gap="${i}" data-set="${key}"><p class="sl-text">${esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="sl-opts">${opts.map((o) => `<button type="button" class="chip-btn" data-gap-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>
       <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(full))}">${EAR}<span>Hear it all <span lang="vi">Nghe cả bài</span></span></button></div></div>`, ` data-sing="${key}"`);
  }
  function reading(R) {
    const open = store.ticked("checks");
    return box("poster", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <div class="poster-in"><div class="poster-pics"><img src="${R.image}" alt="" loading="lazy">${R.image2 ? `<img src="${R.image2}" alt="" loading="lazy">` : ""}</div>
       <div class="poster-text">${R.paras.map((p) => listen(p.en, p.vi, "say say-para")).join("")}<p class="by">${esc(R.by)}</p>
       <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(R.paras.map((p) => p.en).join(" ")))}">${EAR}<span>Hear the whole review <span lang="vi">Nghe cả bài</span></span></button></div></div>
       <h4 class="checks-h">Read again and answer <span lang="vi">Đọc lại và trả lời</span></h4>
       <p class="how">Say your answer, then open the ticket to check.${vi("Nói câu trả lời, rồi mở vé để kiểm tra.", "span")}</p>
       <ol class="checks">${R.checks.map(([q, a, qv, av], k) => `<li class="ck${open.has(String(k)) ? " is-open" : ""}"><p class="ck-q">${esc(nice(q))}${vi(qv)}</p>
         ${open.has(String(k)) ? `<p class="ck-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(nice(a))}${vi(av)}</p>` : `<button type="button" class="btn btn-quiet" data-check-open="${k}">Open the ticket <span lang="vi">Xem đáp án</span></button>`}</li>`).join("")}</ol>`, ' id="posterBox"');
  }
  function wordkinds(Wk) {
    const shown = store.get("kinds", false);
    return box("kinds", "", Wk.title, Wk.titleVi,
      `<ul class="kind-keys">${Wk.kinds.map(([k, kv, en, eg]) => `<li class="kk k-${k}"><b>${esc(k)}</b>${vi(kv)}<span class="kk-en">${esc(nice(en))}</span><span class="kk-eg">${esc(nice(eg))}</span></li>`).join("")}</ul>
       <p class="how">Find the verbs, the adjectives and the prepositions. Then show the colours.${vi("Tìm động từ, tính từ và giới từ. Rồi bấm hiện màu.", "span")}</p>
       <ol class="kind-sents${shown ? " is-shown" : ""}">${Wk.sentences.map((s) => `<li>${listen(s.map(([word]) => word).join(" "), "", "say say-kind")}<p class="kind-line">${s.map(([word, k]) => `<span class="kw${k ? ` k-${k}` : ""}">${esc(nice(word))}</span>`).join(" ")}</p></li>`).join("")}</ol>
       <button type="button" class="btn btn-main" data-kinds>${shown ? "Hide the colours" : "Show the colours"} <span lang="vi">${shown ? "Ẩn màu" : "Hiện màu"}</span></button>`, ' id="kindsBox"');
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson, "btn btn-quiet") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return box("stubs", "practice", "Ticket check", "Kiểm tra vé",
      `<p class="stub-count">Ticket ${i + 1} of ${list.length}<span class="stub-row" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function note(o) {
    return box("note", "", o.wrong ? "Fix the sign" : "Remember", o.wrong ? "Sửa tấm biển" : "Ghi nhớ",
      `<div class="nt">${o.wrong ? `<p class="nt-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="nt-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="nt-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-no" aria-hidden="true">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${vocab(L)}${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.song ? sing(L.song, "song") : ""}${L.chant ? sing(L.chant, "chant") : ""}
      ${grammar(L)}${L.builder ? planner(L) : ""}${L.wordkinds ? wordkinds(L.wordkinds) : ""}${L.oops ? note(L.oops) : ""}${practice(L)}
      <p class="next-house"><button type="button" class="btn btn-main" data-go="${next}">${DOOR}<span>${next === "review" ? "Light up the street" : `Next door: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Thắp sáng phố" : "Sang nhà bên cạnh"}</span></span></button></p>
    </section>`;
  }

  /* ---------- the night street (the big review) ----------
     Six cardboard buildings at dusk with twelve windows. A dark window is plain card; a right answer lights it warm
     yellow. When all twelve are lit, the movie theater's sign comes on (no motion: the lights simply switch on). */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const litSet = () => store.ticked("lights");
  const nightQ = () => POOL[store.get("lightsAt", 0) % POOL.length];
  const BLD = [[24, 96, 84, 162], [126, 70, 84, 188], [228, 110, 84, 148], [330, 56, 86, 202], [434, 92, 84, 166], [536, 76, 58, 182]];
  /* two windows per building, in the order they light */
  const WIN = BLD.flatMap(([x, y, w]) => (w > 70 ? [[x + w * 0.3, y + 40], [x + w * 0.7, y + 40]] : [[x + w * 0.5, y + 34], [x + w * 0.5, y + 74]]));
  function nightArt(lit, all) {
    return `<svg class="night-art" viewBox="0 0 600 270" aria-hidden="true">
      <rect class="sky" width="600" height="270"/><circle class="moon" cx="570" cy="30" r="14"/>
      ${BLD.map(([x, y, w, h], k) => `<g class="b b-${k}"><path class="b-roof" d="M${x - 4} ${y}L${x + w / 2} ${y - 22}L${x + w + 4} ${y}z"/><rect class="b-wall" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="b-door" x="${x + w / 2 - 10}" y="${y + h - 34}" width="20" height="34"/></g>`).join("")}
      <rect class="lamp-sign${all ? " is-on" : ""}" x="340" y="${56 + 70}" width="66" height="18" rx="4"/>
      ${WIN.map(([x, y], i) => `<rect class="win${lit.has(String(i)) ? " is-lit" : ""}" x="${x - 12}" y="${y - 11}" width="24" height="22" rx="2"/>`).join("")}
      <rect class="road" y="256" width="600" height="14"/></svg>`;
  }
  function nightStreet() {
    const f = litSet(), full = f.size >= ITEMS.length;
    return `<div class="night" id="night"><div class="night-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="night-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="night-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <figure class="night-fig" role="img" aria-label="Main Street at dusk: ${f.size} of ${ITEMS.length} windows lit">${nightArt(f, full)}</figure>
      <ol class="wins">${ITEMS.map((w, i) => `<li class="wn${f.has(String(i)) ? " is-lit" : ""}"><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span></li>`).join("")}</ol>
      ${full ? `<div class="night-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-night-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card night-q" data-flow="night"><p class="how">${esc(COL.how)}</p>${question(nightQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-night"><span class="lh-no" aria-hidden="true">★</span><div><h2 id="h-review">Main Street at night${vi("Phố chính về đêm")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${box("night-box", "", "Switch on the lights", "Bật đèn các ô cửa", nightStreet())}
      ${box("recap", "", "One sentence from every building", "Một mẫu câu ở mỗi ngôi nhà", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="box again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the ticket booth (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Ticket booth${vi("Ngân hàng câu hỏi")}</h2>
      <label>Building <span lang="vi">Ngôi nhà</span> <select id="bankFilter">${[["all", "All buildings"], ...LESSONS.map((L) => [L.id, `${L.id}. ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playground games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf1", accent: C.accent1, accentEdge: "#8ea322", cool: C.accent4, good: C.accent2, bad: "#c0392b", line: C.kraft, wood: C.kraft, display: "Sigmar", read: "Comfortaa" } });
    /* bring the open building into view along the street only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .street"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the sign deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="sd" data-dir="${v.dir || ""}">
      <header class="sd-top"><p>${esc(nice(L.title || ""))} <span lang="vi">Từng bước</span></p><button type="button" class="sd-x" data-deck="close" aria-label="Close">×</button></header>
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
      <ol class="sd-steps" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Sign cards" });

  /* ---------- answering ---------- */
  const autoSay = (text) => { if (store.get("auto", false)) K.say(text); };
  function given(qb, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = qb.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = qb.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qb, el) {
    if (!qb || qb.dataset.done) return;
    const q = byId[qb.dataset.q], fb = qb.querySelector(".feedback"), g = given(qb, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(qb.dataset.tries || 0) + 1;
    qb.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `<span class="fb-no">✗</span> Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    qb.dataset.done = ok ? "right" : "shown";
    qb.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (!b.matches("[data-passage]")) b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = qb.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "night") {
      if (ok) {
        const f = litSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("lights", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("lightsAt", store.get("lightsAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-night-next>${ok ? "Next window" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next ticket" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function openDoor(btn) {
    const key = btn.dataset.door, li = btn.closest(".dc");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-open");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.door) { openDoor(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const pb = t.closest("[data-planner]"); pb.outerHTML = planner(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles-row") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".stubs").outerHTML = practice(L); return; }
    if (d.nightNext != null || d.nightReset != null) { if (d.nightReset != null) { store.set("lights", []); store.set("lightsAt", 0); } $("#night").outerHTML = nightStreet(); return; }
    if (d.checkOpen != null) { store.tick("checks", d.checkOpen); const R = LESSONS.find((x) => x.reading).reading; K.say(K.plain(R.checks[+d.checkOpen][1])); $("#posterBox").outerHTML = reading(R); return; }
    if (d.kinds != null) { store.set("kinds", !store.get("kinds", false)); $("#kindsBox").outerHTML = wordkinds(LESSONS.find((x) => x.wordkinds).wordkinds); return; }
    if (d.gapPick != null) {
      const li = t.closest("[data-gap]"), i = +li.dataset.gap, key = li.dataset.set, S = LESSONS.find((x) => x[key])[key], l = S.lines[i];
      if (t.dataset.gapPick === l.answer) { const done = store.get(key, {}); done[i] = true; store.set(key, done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest("[data-sing]").outerHTML = sing(S, key); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

  /* reading aloud on its own (after an answer) starts off; every listen button still speaks when tapped */
  const autoBtn = $("#autoToggle");
  if (autoBtn) {
    const setAuto = (on) => { autoBtn.setAttribute("aria-pressed", String(on)); store.set("auto", on); if (!on) K.quiet(); };
    autoBtn.addEventListener("click", () => setAuto(autoBtn.getAttribute("aria-pressed") !== "true"));
    setAuto(store.get("auto", false));
  }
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
