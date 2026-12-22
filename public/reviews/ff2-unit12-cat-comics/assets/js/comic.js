/* Cat Comics: this unit's own design.
   A two-colour manga about a family of cats on wedding day. The lesson menu is a comic page of six slanted panels, each
   with a sleeping cat that opens its eyes once that chapter's cards have been heard; words are inked panels with a paw
   stamp, the story is a manga page with speech balloons, grammar sits on the artist's sketch sheets, and the big review
   inks the last page panel by panel. The cat faces and paws are drawn here.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- drawings ---------- */
  const cat = (awake, cls = "") => `<svg class="cat ${cls}" viewBox="0 0 100 86" aria-hidden="true">
    <path class="cat-head" d="M12 40L14 6l24 16q12-4 24 0L86 6l2 34q8 14-2 26-13 16-38 16T14 66Q4 54 12 40z"/>
    <path class="cat-ear" d="M19 17l1 16 11-8zM81 17l-1 16-11-8z"/>
    ${awake ? '<ellipse class="cat-eye" cx="33" cy="48" rx="7" ry="9"/><ellipse class="cat-eye" cx="67" cy="48" rx="7" ry="9"/><circle class="cat-glint" cx="36" cy="44" r="2.6"/><circle class="cat-glint" cx="70" cy="44" r="2.6"/><path class="cat-line" d="M42 66q4 6 8 0 4 6 8 0"/>'
      : '<path class="cat-line" d="M25 48q8 8 16 0M59 48q8 8 16 0"/><path class="cat-line" d="M45 66q5 3 10 0"/>'}
    <path class="cat-nose" d="M45 58h10l-5 5z"/>
    <path class="cat-wh" d="M2 54l20 4M3 68l19-3M98 54l-20 4M97 68l-19-3"/></svg>`;
  const PAW = '<svg class="paw" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="6" ry="5"/><circle cx="4.5" cy="10" r="2.6"/><circle cx="9.3" cy="5.6" r="2.7"/><circle cx="14.7" cy="5.6" r="2.7"/><circle cx="19.5" cy="10" r="2.6"/></svg>';
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';

  /* ---------- small pieces ---------- */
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
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở truyện</span></button>
      </div>`;
  }

  /* ---------- the comic page of chapters (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((x) => h.has(`${L.id}:${x.word}`)).length; };
  function renderNav() {
    const frames = LESSONS.map((L) => {
      const got = heardIn(L), all = got >= L.words.length;
      return `<li><button type="button" class="chap${all ? " is-awake" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard">${cat(all)}
        <span class="chap-no" aria-hidden="true">${esc(L.id)}</span><span class="chap-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "The last page", "Trang cuối"], ["bank", "Letter box", "Kho câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="strip"><ol class="chaps" aria-label="Lessons">${frames}${extra}</ol></div>`;
  }

  /* ---------- words: inked panels ---------- */
  function card(x, L) {
    const key = `${L.id}:${x.word}`, heard = store.ticked("heard").has(key);
    return `<li class="word${heard ? " is-heard" : ""}">
      <button type="button" class="word-in" data-word="${esc(key)}" data-say="${esc(K.plain(x.say || x.word))}" aria-label="${esc(nice(x.word))}: tap to hear it">
        <span class="word-pic"><img src="${x.image}" alt="" loading="lazy"></span>
        <span class="word-en">${esc(nice(x.word))}</span><span class="word-vi" lang="vi">${esc(x.vi)}</span>
        <span class="word-paw" aria-hidden="true">${PAW}</span>
      </button>
      ${x.model ? `<button type="button" class="word-line" data-say="${esc(K.plain(x.model))}">${EAR}<span>${esc(nice(x.model))}${vi(x.modelVi)}</span></button>` : ""}
    </li>`;
  }
  const vocab = (L) => panel("words", "vocab", "Words", "Từ vựng",
    `${how("Tap a panel to hear it. A paw print marks the ones you have heard.", "Chạm vào khung để nghe. Dấu chân mèo đánh dấu từ đã nghe.")}
     <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
     <ul class="word-grid" style="--cols:${L.cols || 3}">${L.words.map((x) => card(x, L)).join("")}</ul>`);

  /* ---------- grammar on sketch sheets ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("sheets", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="pages">${G.steps.map((s, i) => `<li class="sheet">
          <p class="sheet-step"><span class="sheet-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="sheet-row"><div class="sheet-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="sheet-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="sheet-ex">${(s.examples || []).map(([en, v]) => listen(en, v, "say balloon")).join("")}</div></div>
            <div class="sheet-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="sheet-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the balloon maker: who and what ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    return panel("maker", "", "Fill the speech balloon", "Điền bóng thoại",
      `${how(B.how, B.howVi)}
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-set"><span class="maker-pic"><img src="${r.image}" alt=""></span>
         <div class="maker-say">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, email, song, chant, listening, writing ---------- */
  const story = (st) => panel("story", "story", st.title, st.titleVi,
    `${how("Read the page from left to right. Tap a balloon to hear it.", "Đọc từ trái sang phải. Chạm vào bóng thoại để nghe.")}
     <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></span><figcaption>
      ${p.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say balloon")}</div>`).join("")}</figcaption></figure></li>`).join("")}</ol>${source(st)}`);
  const reading = (R) => panel("reading", "", R.title, R.titleVi,
    `<p class="topic">${esc(nice(R.topic || ""))}${vi(R.topicVi)}</p>
     <div class="mail"><p class="mail-bar" aria-hidden="true"><i></i><i></i><i></i><span>New email</span></p>
     <ol class="paras">${R.paras.map((p) => `<li class="para"><span class="para-pic"><img src="${p.image}" alt="" loading="lazy"></span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol></div>${source(R)}`);
  const songPanel = (S) => panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
    `${how(S.note, S.noteVi)}<p class="listen-for">${S.listenFor.map((x) => `<button type="button" data-say="${esc(x)}">${esc(x)}</button>`).join("")}</p>
     <p class="source">Student Book page ${esc(S.page)}.${vi(`Sách học sinh trang ${S.page}.`)}</p>`);
  const chant = (S) => panel("chant", "", S.title, S.titleVi,
    `${how("Read it with a clap on each beat.", "Vừa đọc vừa vỗ tay theo nhịp.")}
     <div class="chant-row"><img src="${S.image}" alt="" loading="lazy"><ol>${S.lines.map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ol></div>${source(S)}`);
  const heardAt = {};
  const listening = (S) => panel("hearing", "", S.title, S.titleVi,
    `${how("Look at both photos. Press Listen, then tap A or B.", "Nhìn hai tấm ảnh. Bấm Listen rồi chọn A hoặc B.")}
     <div class="two-photos">${S.photos.map((p) => `<figure><img src="${p.image}" alt="Photo ${p.name}" loading="lazy"><figcaption>${p.name}</figcaption></figure>`).join("")}</div>
     <ol class="hear-list">${S.items.map((it, i) => {
       const st = heardAt[i] || {};
       return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><button type="button" class="hear-go" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen ${i + 1}</span></button>
         <div class="hear-opts">${S.photos.map((p) => `<button type="button" data-hear-pick="${p.name}"${st.ok && p.name === it.photo ? ' data-state="right"' : (st.miss || []).includes(p.name) ? ' data-state="wrong" disabled' : ""}>${p.name}</button>`).join("")}</div>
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

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    const art = q.image ? `<img class="q-pic" src="${q.image}" alt="">` : "";
    return `<div class="q${art ? "" : " no-pic"}" data-q="${esc(q.id)}">${art}
      <div class="q-body"><p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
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
    return `<section class="lesson" data-pea="lesson" data-chapter="${esc(L.id)}" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="head-card"><p class="head-kicker">Chapter ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="head-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="head-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.reading ? reading(L.reading) : ""}${L.song ? songPanel(L.song) : ""}
      ${vocab(L)}${L.story ? story(L.story) : ""}${L.chant ? chant(L.chant) : ""}
      ${L.listening ? listening(L.listening) : ""}${grammar(L)}${L.builder ? builder(L) : ""}${L.writing ? writing(L) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the last page" : `Next: chapter ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến trang cuối" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the last page: ink it panel by panel ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const picked = () => store.ticked("page");
  const pageQ = () => POOL[store.get("pageAt", 0) % POOL.length];
  function lastPage() {
    const f = picked(), full = f.size >= ITEMS.length;
    return `<div class="lastpage${full ? " is-done" : ""}" id="lastpage">
      <ol class="ink-grid" aria-label="The last page">${ITEMS.map((x, i) => {
        const on = f.has(String(i));
        return `<li class="ink${on ? " is-on" : ""}">${on ? `<img src="${x.image}" alt=""><span>${esc(nice(x.line))}</span>` : `${cat(false)}<span>${i + 1}</span>`}</li>`;
      }).join("")}</ol>
      <p class="page-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
      ${full ? `<div class="page-done">${cat(true, "is-big")}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-page-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card" data-flow="page"><p class="how">${esc(COL.how)}</p>${question(pageQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" data-chapter="end" aria-labelledby="h-review">
      <header class="head is-wide"><div class="head-card"><p class="head-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The last page${vi("Trang truyện cuối")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("page-panel", "", "Ink the last page", "Vẽ trang cuối", lastPage())}
      ${panel("recap", "", "One thing from every chapter", "Mỗi bài một ý", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${story(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question bank and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" data-chapter="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Letter box${vi("Kho câu hỏi")}</h2>
      <label>Chapter <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All chapters"], ...LESSONS.map((L) => [L.id, `Chapter ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" data-chapter="games" aria-labelledby="h-games"><h2 id="h-games">Games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9678a", cool: C.accent4, good: "#2f6d4a", bad: "#b8243a", wood: "#4a3440", sky: C.sky, display: "Potta One", read: "Andika" } });
    /* bring the open chapter into view along the strip only */
    const cur = $("#nav [aria-current]"), rail = $("#nav .strip"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: one comic frame at a time ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="reader">
      <header class="reader-top">${cat(true)}<p>Chapter ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="reader-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="reader-frame${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="reader-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="reader-text">${sl.top ? `<p class="reader-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="reader-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${PAW}</button></li>`).join("")}</ol>
      <nav class="reader-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="reader-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Comic reader" });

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
    if (kind === "page") {
      if (ok) {
        const f = picked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("page", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (picked().size >= ITEMS.length) { store.set("pageAt", store.get("pageAt", 0) + 1); $("#lastpage").outerHTML = lastPage(); return; }
        }
      }
      store.set("pageAt", store.get("pageAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-page-next>${ok ? "Next panel" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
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
  const redraw = (sel, html, focus) => { $(sel).outerHTML = html; const b = focus && $(focus); if (b) b.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw("[data-maker]", builder(K.lesson(d.lesson)), `[data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.hearPick) {
      const i = +t.closest("[data-hear]").dataset.hear, L = lessonWith("listening"), st = heardAt[i] || (heardAt[i] = { miss: [] });
      if (d.hearPick === L.listening.items[i].photo) { st.ok = true; autoSay(K.plain(L.listening.items[i].say)); } else st.miss.push(d.hearPick);
      redraw("[data-hearing]", listening(L.listening)); return;
    }
    if (d.write != null) { const kept = store.get("writing", {}); kept[d.write] = +d.opt; store.set("writing", kept); redraw("[data-writing]", writing(lessonWith("writing")), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), count = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % count; t.closest(".turn").outerHTML = practice(L); return; }
    if (d.pageNext != null || d.pageReset != null) { if (d.pageReset != null) { store.set("page", []); store.set("pageAt", 0); } $("#lastpage").outerHTML = lastPage(); }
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
