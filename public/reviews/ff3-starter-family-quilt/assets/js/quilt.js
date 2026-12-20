/* The Family Quilt: this unit's own design.
   Grandma is sewing a patchwork quilt for the whole family. Each lesson is one quilt block, chosen from the sewing tape
   measure at the top (a big sewing button is sewn on at each lesson). Every word is a fabric patch tacked on with dashed
   stitches; hearing it stitches it down for good. Grammar sits in embroidery hoops, the family tree is stitched on the
   first block, and the big review sews twelve squares into the finished quilt.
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
  const NEEDLE = '<svg class="needle" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4L6 18"/><ellipse cx="18.2" cy="5.8" rx="1" ry="2.2" transform="rotate(45 18.2 5.8)"/><path d="M6 18c-2 1-3 0-2.4-1.8C4.6 13 9 14 7 10"/></svg>';
  const BUTTON = (n) => `<svg class="btn-art" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="13" class="rim"/>
    <circle cx="15.5" cy="15.5" r="2.4" class="hole"/><circle cx="24.5" cy="15.5" r="2.4" class="hole"/><circle cx="15.5" cy="24.5" r="2.4" class="hole"/><circle cx="24.5" cy="24.5" r="2.4" class="hole"/>
    ${n ? '<path class="thread" d="M15.5 15.5L24.5 24.5M24.5 15.5L15.5 24.5"/>' : ""}</svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as fabric labels: slot words are dashed (fill them in), fixed words are solid */
  const SLOT = /^(name|age|family word|family words|names|adjective|adjective-er|adjective \+ er|a|b|the|month|number|tens|ones|-|ty|it \/ he \/ she|we \/ you \/ they|a \/ an|two|her \/ his name|their names)$/i;
  const formula = (src) => String(src || "").split("\n").map((form) => `<p class="formula">${form.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()); return `<span class="fchip${SLOT.test(t.replace(/[?.!]+$/, "")) ? " slot" : ""}">${esc(t)}</span>`; })
      .join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  /* the arrows under the general structure: [from, to, why in Vietnamese, why in English, kind].
     A "fix" row is a common mistake: from is crossed out with ✗ (unpicked), to gets ✓; a "change" row has no marks. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a patch: one section of a quilt block, a fabric piece with a stitched edge and a sewn-on label */
  const patch = (cls, land, title, titleVi, body, extra = "") => `<section class="patch ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="patch-label"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Family and Friends 3 · Starter <span lang="vi">Bài mở đầu</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${NEEDLE}<span>${esc(H.start)} <span lang="vi">Mở giỏ kim chỉ</span></span></button>
      </div>`;
  }

  /* ---------- the tape measure (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const stops = LESSONS.map((L) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="stop${all ? " is-sewn" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        ${BUTTON(all)}<span class="stop-no">Block ${esc(L.id)}</span><span class="stop-name">${esc(nice(L.title))}</span>
        <span class="stop-got" aria-label="${n} of ${L.words.length} patches stitched">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "The quilt", "Tấm chăn", "quilt"], ["bank", "Button tin", "Ngân hàng câu hỏi", "tin"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="stop stop-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${BUTTON(false)}<span class="stop-name">${t}</span><span class="stop-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="tape"><ol class="stops" aria-label="Quilt blocks">${stops}${extra}</ol></div>`;
  }

  /* ---------- fabric patches (vocabulary) ---------- */
  const FABRIC = ["gingham", "dots", "stripes", "flowers", "plain", "checks"];
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="pt f-${FABRIC[(i + Number(L.id)) % FABRIC.length]}${done ? " is-sewn" : ""}${w.fit ? " is-fit" : ""}" style="--i:${i}">
      <button type="button" class="pt-in" data-patch="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and stitch the patch">
        <span class="pt-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="pt-word">${esc(nice(w.word))}</span><span class="pt-vi" lang="vi">${esc(w.vi)}</span>
        <span class="pt-tag" aria-hidden="true">${done ? "Stitched" : "Tacked"}</span>
      </button>
      ${w.model ? `<button type="button" class="pt-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return patch("words", "vocab", "Word patches", "Từ vựng",
      `<p class="how">Tap a patch to hear it. Each patch you hear gets stitched down.${vi("Chạm vào mảnh vải để nghe. Mảnh nào đã nghe sẽ được khâu chặt.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} patches stitched <span lang="vi">mảnh đã khâu</span></p>
       <ul class="pt-grid" style="--cols:${cols}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the stitched family tree (lesson 1) ---------- */
  function tree(L) {
    const row = (lvl) => L.words.filter((w) => w.tree === lvl).map((w) => `<li><button type="button" class="tr-p" data-say="${esc(K.plain(w.model))}"><img src="${w.image}" alt=""><b>${esc(w.word)}</b><span lang="vi">${esc(w.vi)}</span></button></li>`).join("");
    return patch("tree", "", "Max’s family tree", "Cây gia đình của Max",
      `<p class="how">Tap a person to hear Max talk about them.${vi("Chạm vào một người để nghe Max giới thiệu.")}</p>
       <figure class="tr" aria-label="A family tree: grandparents at the top, parents, aunt and uncle in the middle, the children at the bottom">
         <ol class="tr-row tr-top">${row("top")}</ol><ol class="tr-row tr-mid">${row("mid")}</ol><ol class="tr-row tr-low">${row("low")}</ol></figure>`);
  }

  /* ---------- embroidery hoops (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return patch("hoops", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="hoop-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="hoop">
          <div class="hoop-ring"><div class="hoop-pics n-${Math.min(pics.length, 3)}">${pics.slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <div class="hoop-body">
          <h4><span class="hoop-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="hoop-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="hoop-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${NEEDLE}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- pattern pieces (the builder) ---------- */
  const picks = {};
  function pattern(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    return patch("pattern", "", "Pattern pieces", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="pattern-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="pattern-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi || "Hỏi"], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi || "Đáp"]].filter(([s]) => s)
           .map(([s, v, lab, labVi]) => `<button type="button" class="pattern-line" data-say="${esc(K.plain(K.sentence(s)))}"><small>${esc(lab)} <span lang="vi">${esc(labVi)}</span></small>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-pattern="${esc(L.id)}"`);
  }

  /* ---------- story, beach, song, numbers ---------- */
  function storyBlock(st) {
    return patch("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Read and listen. Who is speaking?${vi("Đọc và nghe. Ai đang nói?")}</p>
       <ol class="frames">${st.panels.map((p) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function beach(B) {
    const open = store.ticked("beach");
    return patch("beach", "", "Last weekend at the beach", "Cuối tuần trước ở bãi biển",
      `<div class="beach-card"><img src="${B.image}" alt="${esc(B.alt)}" loading="lazy">
        <div><p class="how">Look at the picture. True or false? Say it, then tap to check.${vi("Nhìn tranh. Đúng hay sai? Nói rồi chạm để kiểm tra.")}</p>
        <ol class="tf-list">${B.lines.map(([en, v, yes], k) => `<li>${listen(en, v, "say say-fact")}${open.has(String(k))
          ? `<span class="tf-mark ${yes ? "is-yes" : "is-no"}">${yes ? "✓ True" : "✗ False"}</span>`
          : `<button type="button" class="btn btn-quiet tf-check" data-beach="${k}">Check <span lang="vi">Kiểm tra</span></button>`}</li>`).join("")}</ol></div></div>`, ' id="beachPatch"');
  }
  function song(S) {
    return patch("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Tap a line to hear it, then sing along. Point to each month on the quilt.${vi("Chạm vào từng dòng để nghe, rồi hát theo.")}</p>
       <div class="verses">${S.verses.map((v, i) => `<div class="verse"><span class="verse-no">${i + 1}</span>${v.map((l, k) => (k === 1 || k === 2 ? `<p class="echo">${esc(nice(l))}</p>` : listen(l, "", "say say-sing"))).join("")}</div>`).join("")}</div>
       <button type="button" class="btn btn-main" data-say="${esc(K.plain(S.verses.flat().join(" ")))}">${EAR}<span>Hear the whole song <span lang="vi">Nghe cả bài</span></span></button>`);
  }
  function more(L) {
    const shown = store.ticked("sums");
    return patch("numbers", "", "Tens and ones, and the sums", "Chục và đơn vị, và phép cộng",
      `<p class="how">Tap a number to hear it.${vi("Chạm vào số để nghe.")}</p>
       <ul class="spools">${L.more.map(([n, en, v]) => `<li><button type="button" class="spool" data-say="${esc(en)}"><b>${n}</b><span>${esc(en)}</span><span lang="vi">${esc(v)}</span></button></li>`).join("")}</ul>
       <h4 class="sub-h">Write the answers <span lang="vi">Viết đáp án</span></h4>
       <p class="how">Say the answer, then tap the gap to check.${vi("Nói đáp án, rồi chạm vào chỗ trống để kiểm tra.")}</p>
       <ol class="sums">${L.sums.map(([a, b, c], k) => `<li${k ? "" : ' class="is-example"'}><span class="sum-no">${k || "e.g."}</span> ${esc(a)} + ${esc(b)} = ${!k || shown.has(String(k))
         ? `<b class="sum-a">${esc(c)}</b>` : `<button type="button" class="sum-gap" data-sum="${k}" aria-label="Show the answer to ${esc(a)} plus ${esc(b)}">?</button>`}</li>`).join("")}</ol>`, ' id="sumsPatch"');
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
    return patch("practice", "practice", "Needle test", "Thử kim",
      `<p class="ticks-count">Question ${i + 1} of ${list.length}<span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function unpick(o) {
    return patch("unpick", "", o.wrong ? "Unpick it" : "Remember", o.wrong ? "Tháo chỉ sai" : "Ghi nhớ",
      `<div class="up">${o.wrong ? `<p class="up-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="up-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="up-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson block f-${FABRIC[n % FABRIC.length]}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-btn">${BUTTON(heardIn(L) === L.words.length)}<b>${esc(L.id)}</b></span><div>
        <p class="lh-no">Quilt block ${esc(L.id)} <span lang="vi">Ô chăn ${esc(L.id)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${vocab(L)}${L.id === "1" ? tree(L) : ""}${L.story ? storyBlock(L.story) : ""}${L.song ? song(L.song) : ""}${L.more ? more(L) : ""}
      ${grammar(L)}${L.builder ? pattern(L) : ""}${L.beach ? beach(L.beach) : ""}${L.oops ? unpick(L.oops) : ""}${practice(L)}
      <p class="next-block"><button type="button" class="btn btn-main" data-go="${next}">${NEEDLE}<span>${next === "review" ? "Sew the quilt" : `Block ${esc(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Khâu tấm chăn" : `Sang ô chăn ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the quilt (the big review) ----------
     Twelve squares in a 4 × 3 quilt. A square not yet sewn is a pale outline with dashed tacking; a right answer sews the
     next square on in its fabric with its picture. No motion of its own beyond one fade. */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const sewnSet = () => store.ticked("quilt");
  const quiltQ = () => POOL[store.get("quiltAt", 0) % POOL.length];
  function quilt() {
    const f = sewnSet(), full = f.size >= ITEMS.length;
    return `<div class="sew" id="quilt"><div class="sew-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="sew-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="sew-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="quilt" aria-label="The family quilt: ${f.size} of ${ITEMS.length} squares sewn">${ITEMS.map((w, i) => `<li class="sq f-${FABRIC[i % FABRIC.length]}${f.has(String(i)) ? " is-sewn" : ""}">
        ${f.has(String(i)) ? `<img src="${w.image}" alt=""><span class="sq-word">${esc(nice(w.word))}</span>` : `<span class="sq-empty" aria-hidden="true">${i + 1}</span><span class="sr">Square ${i + 1}, not sewn yet</span>`}</li>`).join("")}</ol>
      ${full ? `<div class="sew-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-quilt-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card sew-q" data-flow="quilt"><p class="how">${esc(COL.how)}</p>${question(quiltQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-btn">${BUTTON(true)}<b>★</b></span><div><p class="lh-no">The whole quilt <span lang="vi">Cả tấm chăn</span></p><h2 id="h-review">Grandma’s family quilt${vi("Tấm chăn gia đình của bà")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${patch("sew-patch", "", "Sew the quilt", "Khâu tấm chăn", quilt())}
      ${patch("recap", "", "One pattern from every block", "Mẫu câu của từng ô chăn", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${FABRIC[i % FABRIC.length]}"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="patch again"><summary>Meet the family again <span lang="vi">Gặp lại gia đình</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the button tin (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Button tin${vi("Ngân hàng câu hỏi")}</h2>
      <label>Block <span lang="vi">Ô chăn</span> <select id="bankFilter">${[["all", "All blocks"], ...LESSONS.map((L) => [L.id, `Block ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c98a1c", cool: C.accent2, good: C.accent4, bad: "#b8402f", display: "Gluten", read: "Nunito" } });
    /* bring the open block into view along the tape measure only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .stops"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the embroidery hoop deck (grammar slides) ----------
     Each slide is stitched inside a hoop; the new piece of a sentence is the one with fresh thread (a bright outline),
     and the trail at the bottom is a running stitch that fills in as the class moves on. */
  const line = (src, sl = {}) => `<p class="h-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="hp-deck" data-dir="${v.dir || ""}">
      <header class="hp-top"><p>Embroidery hoop · Block ${esc(L.id || "")} <span lang="vi">Khung thêu</span></p><button type="button" class="hp-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="hp-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="hp-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="hp-text">${sl.top ? `<p class="hp-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="h-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="h-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="h-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="h-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="h-ask"><p class="h-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main h-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="hp-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="hp-stitch" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-sewn" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Embroidery hoop" });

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
    if (kind === "quilt") {
      if (ok) {
        const f = sewnSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("quilt", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("quiltAt", store.get("quiltAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-quilt-next>${ok ? "Next square" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function stitch(btn) {
    const key = btn.dataset.patch, li = btn.closest(".pt");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-sewn");
    const tag = li.querySelector(".pt-tag"); if (tag) tag.textContent = "Stitched";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.patch) { stitch(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-pattern]"); box.outerHTML = pattern(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.quiltNext != null || d.quiltReset != null) { if (d.quiltReset != null) { store.set("quilt", []); store.set("quiltAt", 0); } $("#quilt").outerHTML = quilt(); return; }
    if (d.beach != null) {
      const B = LESSONS.find((x) => x.beach).beach, [en, , yes] = B.lines[+d.beach];
      store.tick("beach", d.beach); K.say(`${K.plain(en)} ${yes ? "True!" : "False!"}`); $("#beachPatch").outerHTML = beach(B); return;
    }
    if (d.sum != null) {
      const L = LESSONS.find((x) => x.sums), [a, b, c] = L.sums[+d.sum];
      store.tick("sums", d.sum); K.say(`${a} plus ${b} is ${c}.`); $("#sumsPatch").outerHTML = more(L);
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
