/* The Pantry Pyramid: this unit's own design.
   Libby's homemade pantry, printed like a linocut. Eight preserve jars stand on pantry shelves stacked as a food pyramid
   (one, three, four), one jar per lesson; a jar fills with its own jam colour as its words are heard. Words are kraft jar
   labels tied with twine, grammar is a stack of recipe cards, the story is five postcards pegged on a kitchen string,
   the if-builder is a recipe card whose result half turns over, the reading is a pyramid poster tapped level by level,
   and the big review fills Jim's hospital tray with twelve healthy foods.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const JAMS = ["apricot", "plum", "pea", "radish", "tomato", "honey", "herb", "berry"];
  const jam = (i) => JAMS[i % JAMS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  /* a preserve jar in SVG: --fill (0..1) sets how full it is */
  const GLASS = "M15 12h30v5c6 2 9 6 9 12v32c0 5-4 8-9 8H15c-5 0-9-3-9-8V29c0-6 3-10 9-12z";
  const JAR = (cls = "") => `<svg class="jar-svg ${cls}" viewBox="0 0 60 72" aria-hidden="true">
      <path class="jar-glass" d="${GLASS}"/><path class="jar-jam" d="${GLASS}"/>
      <rect class="jar-lid" x="12" y="3" width="36" height="10" rx="2.5"/><path class="jar-shine" d="M12 32v22"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<div class="formula">${String(src || "").split("\n").map((ln) => `<p>${ln.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("")}</div>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (en, v) => (en ? `<p class="source">${esc(nice(en))}${vi(v)}</p>` : "");

  /* ---------- landing: the pantry photo with one big stamped jar label ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="label-big"><span class="twine" aria-hidden="true"></span>
          <p class="label-top">${esc(U.meta.course)} · Let’s eat healthily</p>
          <h1>${U.meta.titleWords.map((t, i) => `<span class="t${i}">${i === 0 ? "The " : ""}${esc(t)}</span>`).join("")}</h1>
          <p class="label-made">Homemade with love <span lang="vi">Tự làm bằng cả tấm lòng</span></p></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở tủ bếp</span></button>
      </div>`;
  }

  /* ---------- the pantry pyramid (navigation): shelves of 1, 3 and 4 jars ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function jarBtn(L, i) {
    const n = heardIn(L), g = n / L.words.length;
    return `<li><button type="button" class="jar j-${jam(i)}${g >= 1 ? " is-full" : ""}" style="--fill:${g.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
      aria-label="Jar ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${JAR()}<span class="jar-no" aria-hidden="true">${esc(L.id)}</span>
      <span class="jar-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
  }
  function renderNav() {
    const rows = [[0], [1, 2, 3], [4, 5, 6, 7]].map((r) => r.filter((i) => LESSONS[i]));
    const shelves = rows.map((r, k) => `<ol class="shelf s-${k}" aria-label="Shelf ${k + 1}">${r.map((i) => jarBtn(LESSONS[i], i)).join("")}</ol>`).join("");
    const tags = [["review", "Jim’s tray", "Khay của Jim"], ["bank", "Recipe tin", "Hộp công thức"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="pantry"><p class="pantry-h">The pantry <span lang="vi">Tủ bếp</span></p><div class="pyramid">${shelves}</div><ol class="tags" aria-label="More">${tags}</ol></div>`;
  }

  /* ---------- jar labels (words) ---------- */
  function label(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="lbl j-${jam(i + LESSONS.indexOf(L))}${heard ? " is-heard" : ""}">
      <button type="button" class="lbl-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="lbl-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="lbl-tag"><span class="lbl-hole" aria-hidden="true"></span><span class="lbl-word">${esc(nice(w.word))}</span><span class="lbl-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="lbl-seal" aria-hidden="true">✓</span>
      </button>
      ${w.model ? `<button type="button" class="lbl-line" data-say="${esc(K.plain(w.model))}"><span class="lbl-ing">Ingredients <span lang="vi">Câu mẫu</span></span>${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("labels", "vocab", talk ? "Jar labels: story words" : "Jar labels: words", talk ? "Nhãn hũ: từ trong truyện" : "Nhãn hũ: từ vựng",
      `<p class="how">Tap a label to hear it. Every label you hear gets a seal, and the jar fills up.${vi("Chạm vào nhãn để nghe. Mỗi nhãn đã nghe được đóng dấu, và hũ đầy dần.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} labels heard <span lang="vi">nhãn đã nghe</span></p>
       <ul class="lbl-grid" style="--cols:${L.cols || 3}">${L.words.map((w, i) => label(w, L, i)).join("")}</ul>`);
  }

  /* ---------- recipe cards (grammar) ---------- */
  function recipe(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("recipes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="cards">${G.steps.map((s, i) => `<li class="rcard">
          <p class="rcard-step"><span class="rcard-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="rcard-row"><div class="rcard-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="rcard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="rcard-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="rcard-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="rcard-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the if-and-will recipe card (builder): the result half turns over ---------- */
  const picks = {};
  function ifCard(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || L.stop;
    return section("ifcard", "", "The if-and-will card", "Thẻ công thức if và will",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="if-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${esc(nice(o.label))}</button>`).join("")}</div></div>`).join("")}</div>
       <div class="if-card" data-turn="${p.join("-")}">
         <button type="button" class="if-half is-if" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="if-tag">${esc(B.askLabel || "If")}</span>${blocks(r.q)}${vi(r.qVi)}</button>
         <button type="button" class="if-half is-will" data-say="${esc(K.plain(K.sentence(`${r.q} ${r.a}`)))}"><img src="${pic}" alt=""><span><span class="if-tag">${esc(B.answerLabel || "will")}</span>${blocks(r.a)}${vi(r.aVi)}</span></button>
       </div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-ifcard="${esc(L.id)}"`);
  }

  /* ---------- the story: five postcards pegged on a kitchen string ---------- */
  function storyBlock(st) {
    return section("string", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Five postcards on the kitchen string. Tap a line to hear it.${vi("Năm tấm bưu thiếp trên sợi dây trong bếp. Chạm vào câu để nghe.")}</p>
       <ol class="postcards">${st.panels.map((p, i) => `<li class="postcard" style="--tilt:${(i % 2 ? 1 : -1) * (1 + (i % 3) * 0.5)}deg"><span class="peg" aria-hidden="true"></span>
         <figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="pc-no" aria-hidden="true">${i + 1}</span><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${source(st.source)}`);
  }

  /* ---------- the reading: a pyramid poster, tapped level by level ---------- */
  const levelAt = {};
  function poster(L) {
    const R = L.reading, at = levelAt[L.id] == null ? 3 : levelAt[L.id], P = R.paras[at];
    const tiers = R.paras.slice(0, 4);
    return section("poster", "", R.title, R.titleVi,
      `<p class="how">Tap a level of the pyramid, or a label beside it, to read that part.${vi("Chạm vào một tầng của tháp, hoặc nhãn bên cạnh, để đọc phần đó.")}</p>
       <div class="poster-in">
         <ol class="tiers" aria-label="The pyramid, top to bottom">${tiers.map((t, i) => `<li><button type="button" class="tier t-${i}" data-level="${i}" data-lesson="${esc(L.id)}" aria-pressed="${at === i}">
           <img src="${t.image}" alt=""><span>${esc(t.level)}<span lang="vi">${esc(t.levelVi)}</span></span></button></li>`).join("")}</ol>
         <div class="poster-side"><button type="button" class="side-label" data-level="4" data-lesson="${esc(L.id)}" aria-pressed="${at === 4}"><img src="${R.paras[4].image}" alt=""><span>${esc(R.paras[4].level)}<span lang="vi">${esc(R.paras[4].levelVi)}</span></span></button>
           <article class="poster-read" aria-live="polite"><p class="poster-where">${esc(P.level)} <span lang="vi">${esc(P.levelVi)}</span></p>${listen(P.en, P.vi, "say say-para")}</article></div>
       </div>
       <details class="whole"><summary>Read the whole poster <span lang="vi">Đọc cả bài</span></summary>${R.paras.map((p) => `<p>${esc(nice(p.en))}${vi(p.vi)}</p>`).join("")}</details>
       ${source(R.source, R.sourceVi)}`, ` data-poster="${esc(L.id)}"`);
  }

  /* ---------- the listening: four kitchen disasters ---------- */
  const clipState = {};
  function disasters(L) {
    const D = L.listening;
    return section("disasters", "", D.title, D.titleVi,
      `<p class="how">Hear each cook first. Then pick the mistake.${vi("Nghe từng người kể trước. Rồi chọn lỗi sai.")}</p>
       <ol class="clips">${D.clips.map((c, i) => {
         const st = clipState[i] || {}, done = st.ok;
         return `<li class="clip${done ? " is-done" : ""}" data-clip="${i}"><img src="${c.image}" alt="" loading="lazy"><div class="clip-body">
           <p class="clip-who">Clip ${i + 1}: ${esc(c.who)}</p>
           <button type="button" class="say clip-hear" data-say="${esc(K.plain(c.en))}" data-heard-clip="${i}">${EAR}<span>Hear ${esc(c.who)} <span lang="vi">Nghe ${esc(c.who)} kể</span></span></button>
           ${st.heard || done ? `<p class="clip-q">What went wrong? <span lang="vi">Chuyện gì không ổn?</span></p>
             <div class="clip-opts">${c.options.map((o) => `<button type="button" data-clip-pick="${esc(o)}"${done ? (o === c.mistake ? ' data-state="right" disabled' : " disabled") : (st.miss || []).includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(nice(o))}</button>`).join("")}</div>` : `<p class="clip-wait">Listen first. <span lang="vi">Nghe trước đã nhé.</span></p>`}
           ${done ? `${listen(c.sum, c.sumVi, "say say-sum")}<details><summary>What ${esc(c.who)} said <span lang="vi">Lời kể</span></summary><p>${esc(nice(c.en))}${vi(c.vi)}</p></details>` : ""}</div></li>`;
       }).join("")}</ol>${source(D.source, D.sourceVi)}`, " data-disasters");
  }

  /* ---------- the writing: Pizza problems and your own ending ---------- */
  const ending = { r: 0, f: 0 };
  function pizza(L) {
    const Wr = L.writing, r = Wr.reactions[ending.r], f = Wr.reflections[ending.f];
    return section("pizza", "", Wr.title, Wr.titleVi,
      `<p class="how">Read the story. Then finish it your way: one reaction and one reflection.${vi("Đọc câu chuyện. Rồi viết kết bài theo cách của em: một câu cảm xúc và một câu suy nghĩ.")}</p>
       <ol class="pz-paras">${Wr.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <div class="pz-end"><div class="pz-pick" role="group" aria-label="Reaction"><p class="pick-label">Reaction: how did you feel? <span lang="vi">Cảm xúc</span></p>
           ${Wr.reactions.map(([en], i) => `<button type="button" class="pick" data-react="${i}" aria-pressed="${ending.r === i}">${esc(nice(en))}</button>`).join("")}</div>
         <div class="pz-pick" role="group" aria-label="Reflection"><p class="pick-label">Reflection: next time? <span lang="vi">Suy nghĩ: lần sau?</span></p>
           ${Wr.reflections.map(([en], i) => `<button type="button" class="pick" data-reflect="${i}" aria-pressed="${ending.f === i}">${esc(nice(en))}</button>`).join("")}</div>
         <div class="pz-page"><p class="pz-page-h">My ending <span lang="vi">Kết bài của em</span></p>${listen(`${r[0]} ${f[0]}`, `${r[1]} ${f[1]}`, "say say-end")}</div></div>
       ${source(Wr.source, Wr.sourceVi)}`, " data-pizza");
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. <span lang="vi">Sách học sinh trang ${esc(S.page)}.</span></p></div>`);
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
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return section("taste", "practice", "Taste test", "Nếm thử",
      `<p class="taste-count">Spoon ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="spoons" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("oops", "", "Cook’s tip: spot the mistake", "Mẹo của đầu bếp: tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson j-${jam(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lid"><div class="lid-text"><p class="lid-kicker">Jar ${esc(L.id)} <span lang="vi">Hũ ${esc(L.id)}</span>${L.page ? ` · Student Book page ${esc(L.page)} <span lang="vi">Sách trang ${esc(L.page)}</span>` : ""}</p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lid-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <img class="lid-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? poster(L) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${L.listening ? disasters(L) : ""}${recipe(L)}${L.builder ? ifCard(L) : ""}${L.writing ? pizza(L) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-jar"><button type="button" data-go="${next}">${next === "review" ? "Take the tray to Jim" : `Open jar ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Mang khay đến cho Jim" : `Mở hũ ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- Jim's get-well tray (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const onTray = () => store.ticked("tray");
  function trayQ() { return POOL[store.get("trayAt", 0) % POOL.length]; }
  let fresh = false;
  function tray() {
    const f = onTray(), full = f.size >= ITEMS.length;
    return `<div class="tray-wrap${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="tray">
      <div class="tray-top">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="tray-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="tray" aria-label="Jim’s tray">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="dish${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="dish-empty" aria-hidden="true">${i + 1}</span><span class="sr">Empty</span>`}</li>`;
      }).join("")}</ol>
      ${full ? `<div class="tray-done"><img src="${U.final.stop}" alt=""><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-tray-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card tray-q" data-flow="tray"><p class="how">${esc(COL.how)}</p>${question(trayQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lid is-tray"><div class="lid-text"><p class="lid-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">Jim’s get-well tray${vi("Khay chúc mau khỏe cho Jim")}</h2><p class="lid-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${section("tray-panel", "", "Fill the tray", "Xếp đầy khay", tray())}
      ${section("recap", "", "One line from every jar", "Mỗi hũ một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card j-${jam(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the recipe tin (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Recipe tin${vi("Hộp công thức: kho câu hỏi")}</h2>
      <label>Jar <span lang="vi">Hũ</span> <select id="bankFilter">${[["all", "All jars"], ...LESSONS.map((L) => [L.id, `Jar ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    fresh = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf1", accent: C.accent1, accentEdge: "#e0a85a", cool: C.accent2, good: C.accent2, bad: C.accent4, wood: C.kraft, sky: "#f3e3c8", display: "Bevan", read: "Be Vietnam Pro" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the recipe-card deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = jam(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="rdeck j-${c}" data-dir="${v.dir || ""}">
      <header class="rdeck-top"><p>Jar ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="rdeck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="rdeck-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="rdeck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="rdeck-text">${sl.top ? `<p class="rdeck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="rdeck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="rdeck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="rdeck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="pea-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Recipe cards" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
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
    if (kind === "tray") {
      if (ok) {
        const f = onTray(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("tray", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (onTray().size >= ITEMS.length) { fresh = true; store.set("trayAt", store.get("trayAt", 0) + 1); $("#tray").outerHTML = tray(); return; }
        }
      }
      store.set("trayAt", store.get("trayAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-tray-next>${ok ? "Next food" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next spoon" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".lbl");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html, focusSel) => { const el = $(sel); if (el) el.outerHTML = html; const f = focusSel && $(focusSel); if (f) f.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null && d.lesson) { picks[d.lesson][+d.pick] = +d.opt; const L = K.lesson(d.lesson); redraw(`[data-ifcard="${L.id}"]`, ifCard(L), `[data-ifcard="${L.id}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); autoSay(K.plain(K.sentence(`${K.row(L.builder, picks[L.id]).q} ${K.row(L.builder, picks[L.id]).a}`))); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".taste").outerHTML = practice(L); return; }
    if (d.trayNext != null || d.trayReset != null) { if (d.trayReset != null) { store.set("tray", []); store.set("trayAt", 0); } fresh = false; $("#tray").outerHTML = tray(); return; }
    if (d.level != null) { const L = K.lesson(d.lesson); levelAt[L.id] = +d.level; redraw(`[data-poster="${L.id}"]`, poster(L), `[data-poster="${L.id}"] [data-level="${d.level}"]`); K.say(K.plain(L.reading.paras[+d.level].en)); return; }
    if (d.heardClip != null) { const i = +d.heardClip, st = clipState[i] || (clipState[i] = { miss: [] }); if (!st.heard) { st.heard = true; setTimeout(() => { const L = LESSONS.find((x) => x.listening); redraw("[data-disasters]", disasters(L), `[data-clip="${i}"] .clip-hear`); }, 0); } return; }
    if (d.clipPick) {
      const li = t.closest("[data-clip]"), i = +li.dataset.clip, L = LESSONS.find((x) => x.listening), c = L.listening.clips[i], st = clipState[i] || (clipState[i] = { miss: [] });
      if (d.clipPick === c.mistake) { st.ok = true; autoSay(K.plain(c.sum)); } else (st.miss || (st.miss = [])).push(d.clipPick);
      redraw("[data-disasters]", disasters(L), `[data-clip="${i}"] button:not([disabled])`); return;
    }
    if (d.react != null || d.reflect != null) {
      if (d.react != null) ending.r = +d.react; else ending.f = +d.reflect;
      const L = LESSONS.find((x) => x.writing), Wr = L.writing; autoSay(K.plain(`${Wr.reactions[ending.r][0]} ${Wr.reflections[ending.f][0]}`));
      redraw("[data-pizza]", pizza(L), d.react != null ? `[data-react="${d.react}"]` : `[data-reflect="${d.reflect}"]`);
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
