/* Temple of Echoes: this unit's own design.
   An archaeological dig at an ancient hillside temple, printed like a teal woodcut on cream paper. The dig-site plan is the
   lesson menu (a surveyed grid of trench squares A1 to D2, each counting its finds recorded), words are finds on catalogue
   tags in a sand tray, grammar is carved on stone tablets, the echo chamber sends a sentence back with its question tag,
   the pronoun grid joins some / any / every / no with one / thing / where, and the big review lights ten glyphs on the
   temple door until it swings open.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["jade", "apricot", "madder", "lapis"];
  const ink = (i) => INKS[i % INKS.length];
  /* every lesson is one trench on the surveyed grid: A1 B1 C1 D1 / A2 B2 C2 D2 */
  const TRENCH = (i) => `${"ABCD"[i % 4]}${Math.floor(i / 4) + 1}`;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TROWEL = '<svg class="trowel" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l9 13-9 6-9-6z" class="tr-blade"/><path d="M16 21v9" class="tr-handle"/></svg>';
  const GLYPH = (k) => `<svg class="glyph g-${k % 5}" viewBox="0 0 40 40" aria-hidden="true">${[
    '<circle cx="20" cy="20" r="12"/><path d="M20 8v24M8 20h24"/>', '<path d="M8 32L20 6l12 26z"/><path d="M14 22h12"/>',
    '<path d="M6 20c6-10 22-10 28 0-6 10-22 10-28 0z"/><circle cx="20" cy="20" r="4"/>', '<path d="M8 10h24v20H8z"/><path d="M14 16h12M14 24h12"/>',
    '<path d="M20 6c8 6 8 22 0 28-8-6-8-22 0-28z"/><path d="M8 20h24"/>'][k % 5]}</svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula carved into the tablet: each slot a cut stone, + between them, → between a question and its answer */
  const formula = (src) => `<div class="carve">${String(src || "").split("\n").map((row) => `<p class="carve-row">${row.split(/\s+(→)\s+/).map((part) => (part === "→"
    ? '<span class="carve-to" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="slot">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("")}</div>`;
  /* the arrows as chisel cuts: from → into, then why in Vietnamese */
  const arrows = (list) => (list && list.length ? `<div class="cuts"><p class="cuts-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="cut-no" aria-hidden="true">${i + 1}</span><span class="cut-from">${esc(nice(a))}</span><span class="cut-to" aria-hidden="true"><svg viewBox="0 0 44 14"><path d="M2 7h34"/><path d="M30 2l8 5-8 5"/></svg></span><span class="cut-into">${esc(nice(b))}</span>
      <span class="cut-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the temple on the hill, a printed title block ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="print-block">
          <p class="print-top">${esc(U.meta.course)} · Ancient buildings</p>
          <h1 class="print-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
          <p class="print-glyphs" aria-hidden="true">${[0, 1, 2, 3, 4].map(GLYPH).join("")}</p>
        </div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Bắt đầu khai quật</span></button>
      </div>`;
  }

  /* ---------- the dig-site plan (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cells = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="trench i-${ink(i)}${full ? " is-dug" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}, trench ${TRENCH(i)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} finds recorded"><span class="trench-code" aria-hidden="true">${TRENCH(i)}</span>
        <span class="trench-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="trench-tally" aria-hidden="true">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Temple door", "Cửa đền"], ["bank", "Finds archive", "Kho hiện vật"], ["games", "Courtyard games", "Sân trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="trench is-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="trench-name">${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="site-wrap"><p class="site-label" aria-hidden="true">Dig-site plan <span lang="vi">Sơ đồ khu khai quật</span></p><ol class="site" aria-label="Lessons">${cells}${extra}</ol></div>`;
  }

  /* ---------- the finds tray (words) ---------- */
  function find(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="find i-${ink(i)}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="find-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="find-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="find-tag"><span class="tag-no" aria-hidden="true">No. 10-${esc(L.id)}-${String(i + 1).padStart(2, "0")}</span><span class="find-word">${esc(nice(w.word))}</span><span class="find-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="find-stamp" aria-hidden="true">Recorded</span>
      </button>
      ${w.def ? `<p class="find-def">${esc(nice(w.def))}</p>` : ""}
      ${w.model ? `<button type="button" class="find-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("tray", "vocab", talk ? "The finds tray: phrases" : "The finds tray: words", talk ? "Khay hiện vật: mẫu câu" : "Khay hiện vật: từ vựng",
      `<p class="how">Tap a find to hear it. Every find you hear is stamped Recorded.${vi("Chạm vào hiện vật để nghe. Hiện vật đã nghe được đóng dấu Đã ghi chép.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} finds recorded <span lang="vi">hiện vật đã ghi chép</span></p>
       <ul class="finds" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => find(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the stone tablets (grammar) ---------- */
  function tablets(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("tablets", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="tablet-row">${G.steps.map((s, i) => `<li class="tablet">
          <p class="tablet-step"><span class="tablet-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="tablet-in"><div class="tablet-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="tablet-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="tablet-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="tablet-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="tablet-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the workbench (builder); lesson 3 is the pronoun grid, lesson 4 the echo chamber ---------- */
  const picks = {};
  function bench(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const title = B.echo ? ["The echo chamber", "Phòng tiếng vang"] : B.grid ? ["The word grid", "Bảng ghép từ"] : ["The workbench", "Bàn làm việc"];
    const pickRows = B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image && !B.grid ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image && !B.grid ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("");
    /* the pronoun grid shows every join at once, the picked one lit */
    const grid = B.grid ? `<table class="pgrid"><caption class="sr">The pronoun grid</caption><thead><tr><th></th>${B.pickers[1].options.map((o) => `<th scope="col">-${esc(o.label)}</th>`).join("")}</tr></thead>
        <tbody>${B.pickers[0].options.map((a, i) => `<tr><th scope="row">${esc(a.label)}-</th>${B.pickers[1].options.map((b, j) => { const row = K.row(B, [i, j]);
          return `<td class="${p[0] === i && p[1] === j ? "is-on" : ""}"><button type="button" data-cell="${i},${j}" data-lesson="${esc(L.id)}">${esc(K.sentence(row.q))}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table>` : "";
    const lines = B.echo
      ? `<div class="echo"><button type="button" class="echo-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="echo-label">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
          <p class="echo-rings" aria-hidden="true">${[0, 1, 2].map((k) => `<span class="ring r-${k}">${esc(nice(K.sentence(r.q).split(", ").pop()))}</span>`).join("")}</p>
          <button type="button" class="echo-line is-reply" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="echo-label">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi)}</button></div>`
      : `<div class="bench-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="bench-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div>`;
    return section(`bench${B.echo ? " is-echo" : ""}${B.grid ? " is-grid" : ""}`, "", title[0], title[1],
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="bench-pick">${pickRows}</div>${grid}
       <div class="bench-stage"><img class="bench-pic" src="${pic}" alt="">${lines}</div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-bench="${esc(L.id)}"`);
  }

  /* ---------- story (dig diary prints), reading (museum labels), listening, museum desk, writing, song, then and now ---------- */
  function storyBlock(st) {
    return section("prints", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">The dig diary in six prints. Tap a line to hear it.${vi("Nhật ký khai quật qua sáu bức tranh. Chạm vào câu để nghe.")}</p>
       <ol class="print-row">${st.panels.map((p, i) => `<li class="print"><figure><div class="print-frame"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <span class="print-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">${esc(st.source || "")}</p>`);
  }
  function reading(R) {
    return section("labels", "", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="how">Five museum labels tell the story of the bronze horse. Tap a label to hear it.${vi("Năm tấm nhãn bảo tàng kể chuyện con ngựa đồng. Chạm vào từng nhãn để nghe.")}</p>
       <ol class="label-row">${R.paras.map((p, i) => `<li class="label-card"><img src="${p.image}" alt="" loading="lazy"><span class="label-no" aria-hidden="true">${i + 1}</span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  let lineUp = [];
  function listening(Li) {
    const S = Li.sites, done = lineUp.length >= S.length;
    return section("guide", "", `Listening: ${Li.title}`, `Nghe: ${Li.titleVi}`,
      `<p class="how">Listen to Ms. Hoa. Then tap the four places from the oldest to the newest.${vi("Nghe cô Hoa. Rồi chạm vào bốn công trình từ cổ nhất đến mới nhất.")}</p>
       <div class="guide-wrap"><ol class="transcript">${Li.lines.map(([who, en, v]) => `<li class="${who === "Ms. Hoa" ? "" : "is-right"}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</li>`).join("")}</ol>
         <div class="timeline"><ol class="tl-slots" aria-label="Timeline, oldest first">${S.map((_, k) => { const s = S[lineUp[k]];
           return `<li class="${s ? "is-set" : ""}"><span class="tl-no">${k + 1}</span>${s ? `<img src="${s.image}" alt=""><b>${esc(nice(s.name))}</b><span>${esc(s.age)}</span>` : '<span class="tl-empty">?</span>'}</li>`; }).join("")}</ol>
           <p class="tl-arrow" aria-hidden="true"><span>oldest</span><span>newest</span></p>
           ${done ? `<p class="got">Right! The Great Pyramid is the oldest. <span lang="vi">Đúng rồi! Đại Kim tự tháp cổ nhất.</span></p><button type="button" class="tl-reset" data-tl-reset>Try again <span lang="vi">Làm lại</span></button>`
             : `<div class="tl-picks">${S.map((s, k) => (lineUp.includes(k) ? "" : `<button type="button" data-tl="${k}"><img src="${s.image}" alt=""><span>${esc(nice(s.name))}</span></button>`)).join("")}</div><p class="feedback" aria-live="polite" data-tl-fb></p>`}
         </div></div>
       <p class="source">${esc(Li.source)}</p>`, " data-timeline");
  }
  const deskOpen = {};
  function desk(D) {
    return section("ticket-desk", "", "At the ticket desk", "Ở quầy vé",
      `<p class="how">Ask the question. Then open the ticket to hear the answer.${vi("Em hỏi câu hỏi. Rồi mở tấm vé để nghe câu trả lời.")}</p>
       <ol class="tickets">${D.map((d, i) => `<li class="ticket${deskOpen[i] ? " is-open" : ""}"><img src="${d.image}" alt="" loading="lazy">${listen(d.q, d.qVi, "say say-q")}
         ${deskOpen[i] ? listen(d.a, d.aVi, "say say-a") : `<button type="button" class="ticket-open" data-desk="${i}">Hear the answer <span lang="vi">Nghe câu trả lời</span></button>`}</li>`).join("")}</ol>`, " data-desk-box");
  }
  const chiselled = {};
  function writing(W) {
    return section("diary", "", `Writing: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">Read Kate’s diary. Then chisel in the details: each plain sentence gets more interesting.${vi("Đọc nhật ký của Kate. Rồi khắc thêm chi tiết: mỗi câu đơn giản sẽ thú vị hơn.")}</p>
       <div class="diary-page"><p class="diary-who">${esc(nice(W.who))}</p>${W.text.map((t) => listen(t.en, t.vi, "say say-para")).join("")}</div>
       <ol class="chisel">${W.details.map((d, i) => `<li class="${chiselled[i] ? "is-done" : ""}"><p class="chisel-plain"><s>${esc(nice(d.plain))}</s></p><p class="chisel-how">${esc(nice(d.how))}${vi(d.howVi)}</p>
         ${chiselled[i] ? listen(d.full, d.vi, "say say-full") : `<button type="button" class="chisel-go" data-chisel="${i}">Add details: ${d.add.map((a) => `<b>${esc(nice(a))}</b>`).join(" ")} <span lang="vi">Thêm chi tiết</span></button>`}</li>`).join("")}</ol>
       <p class="source">${esc(W.source)}</p>`, " data-diary");
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="song-words">${S.listenFor.map((x) => `<span>${esc(nice(x))}</span>`).join("")}</p>
       <p class="source">Student Book page ${esc(S.page)}. <span lang="vi">Sách học sinh trang ${esc(S.page)}.</span></p></div>`);
  }
  function thenNow(list) {
    return section("then-now", "", "Then and now", "Xưa và nay",
      `<p class="how">Long ago and now: tap a pair to hear how things changed.${vi("Ngày xưa và bây giờ: chạm vào từng cặp để nghe mọi thứ đã thay đổi thế nào.")}</p>
       <ol class="tn-row">${list.map((t) => `<li><button type="button" class="tn" data-say="${esc(K.plain(t.line))}"><span class="tn-side"><img src="${t.thenImg}" alt=""><b>${esc(t.then)}</b><span lang="vi">${esc(t.thenVi)}</span></span>
         <span class="tn-mark" aria-hidden="true">→</span><span class="tn-side is-now"><img src="${t.nowImg}" alt=""><b>${esc(t.now)}</b><span lang="vi">${esc(t.nowVi)}</span></span>
         <span class="tn-line">${esc(nice(t.line))}${vi(t.lineVi)}</span></button></li>`).join("")}</ol>`);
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
  const byId = {}; K.questions({ shuffle: false }).forEach((x) => { byId[x.id] = x; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return section("sieve", "practice", "Sieve the soil", "Sàng đất tìm hiện vật",
      `<p class="sieve-count">Sieve ${i + 1} of ${list.length} <span lang="vi">Lượt ${i + 1}/${list.length}</span><span class="sieve-dots" aria-hidden="true">${list.map((x, k) => `<i class="${store.ticked("done").has(x.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("crack", "", "A crack in the tablet: spot the mistake", "Vết nứt trên bia đá: tìm lỗi sai",
      `<div class="crack-card"><p class="crack-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say crack-right")}<p class="crack-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson i-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="trench-head"><div class="trench-text"><p class="trench-kicker"><span class="trench-badge" aria-hidden="true">${TRENCH(n)}</span>Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="trench-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="trench-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="trench-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${tablets(L)}${L.builder ? bench(L) : ""}${L.desk ? desk(L.desk) : ""}${L.writing ? writing(L.writing) : ""}${L.thenNow ? thenNow(L.thenNow) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "Go to the temple door" : `On to trench ${TRENCH(n + 1)}`} <span lang="vi">${next === "review" ? "Đến cửa đền" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the temple door (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("glyphs");
  function doorQ() { return POOL[store.get("doorAt", 0) % POOL.length]; }
  let opened = false;
  function templeDoor() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="door${full ? " is-open" : ""}${full && opened ? " is-fresh" : ""}" id="door">
      <div class="door-stone"><img class="door-bg" src="${U.final.stop}" alt="">
        <ol class="glyphs" aria-label="Glyphs lit">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="glyph-slot${on ? " is-lit" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `${GLYPH(i)}<span class="sr">Not lit yet</span>`}</li>`;
        }).join("")}</ol></div>
      <div class="door-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="door-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="door-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-door-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card door-q" data-flow="final"><p class="how">${esc(COL.how)}</p>${question(doorQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="trench-head is-final"><div class="trench-text"><p class="trench-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The temple door${vi("Cửa đền")}</h2><p class="trench-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${section("door-sheet", "", "Light the ten glyphs", "Thắp sáng mười ký hiệu", templeDoor())}
      ${section("recap", "", "One find from every trench", "Mỗi hố khai quật một hiện vật", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card i-${ink(i)}"><h4><span class="recap-no">${TRENCH(i)}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the dig diary again <span lang="vi">Đọc lại nhật ký khai quật</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the finds archive (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((x) => f === "all" || x.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Finds archive${vi("Kho hiện vật: kho câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((x) => `<li class="card">${question(x)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Courtyard games${vi("Trò chơi ôn tập ở sân đền")}</h2><div id="gamesHost"></div></section>`;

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
    opened = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fbf6ea", accent: C.accent1, accentEdge: "#b8702c", cool: C.accent4, good: C.accent2, bad: "#b03a5b", wood: C.stone, sky: "#16201a", display: "Alegreya SC", read: "Sarabun" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .site-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the stone tablet deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, at = Math.max(0, LESSONS.indexOf(L)), c = ink(at);
    return `<div class="stone d-${c}" data-dir="${v.dir || ""}">
      <header class="stone-top"><span class="stone-code" aria-hidden="true">${TRENCH(at)}</span><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="stone-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="stone-face${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="stone-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="stone-text">${sl.top ? `<p class="stone-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b>${sl.means ? ` = <span lang="vi">${esc(sl.means)}</span>` : ""}</p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="stone-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="stone-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="stone-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="trowel-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${TROWEL}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Stone tablet" });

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
    if (kind === "final") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("glyphs", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { opened = true; store.set("doorAt", store.get("doorAt", 0) + 1); $("#door").outerHTML = templeDoor(); return; }
        }
      }
      store.set("doorAt", store.get("doorAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-door-next>${ok ? "Next glyph" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Sieve again" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".find");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const SITES = (LESSONS.find((x) => x.listening) || {}).listening;

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null || d.cell != null) {
      const id = d.lesson;
      if (d.cell != null) picks[id] = d.cell.split(",").map(Number); else picks[id][+d.pick] = +d.opt;
      t.closest("[data-bench]").outerHTML = bench(K.lesson(id));
      const r = K.row(K.lesson(id).builder, picks[id]); if (r) autoSay(K.plain(K.sentence(r.a || r.q)));
      const b = d.cell != null ? $(`[data-bench="${id}"] [data-cell="${d.cell}"]`) : $(`[data-bench="${id}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".sieve").outerHTML = practice(L); return; }
    if (d.doorNext != null || d.doorReset != null) { if (d.doorReset != null) { store.set("glyphs", []); store.set("doorAt", 0); } opened = false; $("#door").outerHTML = templeDoor(); return; }
    if (d.tl != null) {
      const k = +d.tl, box = t.closest("[data-timeline]");
      if (k === lineUp.length) { lineUp.push(k); autoSay(K.plain(SITES.lines[SITES.sites[k].line][1])); box.outerHTML = listening(SITES); const nx = $("[data-tl]") || $("[data-tl-reset]"); if (nx) nx.focus(); }
      else { t.disabled = true; t.dataset.state = "wrong"; const fb = box.querySelector("[data-tl-fb]"); if (fb) fb.innerHTML = `Not that one. Which is older?${vi("Chưa đúng. Công trình nào cổ hơn?")}`; }
      return;
    }
    if (d.tlReset != null) { lineUp = []; t.closest("[data-timeline]").outerHTML = listening(SITES); return; }
    if (d.desk != null) { const L = LESSONS.find((x) => x.desk); deskOpen[d.desk] = true; autoSay(K.plain(L.desk[+d.desk].a)); t.closest("[data-desk-box]").outerHTML = desk(L.desk); return; }
    if (d.chisel != null) {
      const L = LESSONS.find((x) => x.writing); chiselled[d.chisel] = true; autoSay(K.plain(L.writing.details[+d.chisel].full));
      t.closest("[data-diary]").outerHTML = writing(L.writing); const b = $(`[data-diary] .chisel li:nth-child(${+d.chisel + 1}) .say`); if (b) b.focus();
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
