/* School Gates: this unit's own design (Family and Friends 2 Unit 5 "We have English!").
   Rosy and Tim's school week. The menu is a corridor of classroom doors (each door's window fills as its words are heard),
   every lesson is a classroom with its door sign, words are cards pinned to the cork notice board, grammar is written on the
   whiteboard, and the big review fills the class timetable, one box per right answer, until the school bell rings.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["red", "yellow", "green", "blue"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { red: "red", yellow: "yellow", green: "green", blue: "blue" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const formula = (src) => String(src || "").split("\n").map(formula1).join("");
  /* the general structure's numbered arrows: from → to, the reason in English (and Vietnamese); a fix is drawn ✗ then ✓ */
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why, whyEn, kind]) => `<li class="arrow${kind === "fix" ? " is-fix" : ""}">
      <p class="arrow-row">${kind === "fix" ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${kind === "fix" ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why">${whyEn ? esc(nice(whyEn)) : ""}${vi(why)}</p></li>`).join("")}</ol>` : "");
  const board = (cls, land, title, titleVi, body, extra = "") => `<section class="board ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="board-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  /* a classroom door: frame, door leaf in the lesson colour, a window that fills (--lit) and a round knob */
  const lanternSvg = (c) => `<svg class="lan-svg" viewBox="0 0 40 56" aria-hidden="true"><rect class="lan-cap" x="2" y="2" width="36" height="53" rx="3"/>
    <rect class="lan-paper l-${c}" x="6" y="6" width="28" height="49" rx="2"/><rect class="lan-rib" x="11" y="11" width="18" height="14" rx="2"/>
    <circle class="lan-tassel l-${c}" cx="28.5" cy="33" r="2.4"/></svg>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="sign"><span class="sign-cord" aria-hidden="true"></span>
          <h1 class="sign-board">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào lớp nào</span></button>
      </div>`;
  }

  /* ---------- the lantern string ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const lan = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="lantern${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Room ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${lanternSvg(hue(i))}<span class="lan-no" aria-hidden="true">${esc(L.id)}</span>
        <span class="lan-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Our timetable", "Thời khóa biểu"], ["bank", "Quiz desk", "Bàn câu hỏi"], ["games", "Playtime", "Giờ ra chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="stall-tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="string" aria-label="Lessons">${lan}${extra}</ol>`;
  }

  /* ---------- the poster wall (words) ---------- */
  function poster(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="poster p-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}" style="--tilt:${[-1.6, 1.2, -0.6, 1.8, -1.2, 0.8][i % 6]}deg">
      <button type="button" class="poster-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="poster-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="poster-word">${esc(nice(w.word))}</span><span class="poster-vi" lang="vi">${esc(w.vi)}</span>
        <span class="poster-lit" aria-hidden="true">${lanternSvg(c)}</span>
      </button>
      ${w.model ? `<button type="button" class="poster-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return board("wall", "vocab", "Words on the notice board", "Từ vựng trên bảng tin",
      `<p class="how">Tap a card to hear it. Each card you hear fills the door window.${vi("Chạm vào thẻ để nghe. Mỗi thẻ đã nghe sẽ tô thêm ô cửa sổ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} cards heard <span lang="vi">thẻ đã nghe</span></p>
       <ul class="posters" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => poster(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the festival programme (grammar) ---------- */
  function programme(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return board("programme", "grammar", `On the whiteboard: ${G.title || (talk ? "Useful language" : "Grammar")}`, `Trên bảng trắng: ${G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp")}`,
      `<ol class="acts">${G.steps.map((s, i) => `<li class="act">
          <span class="act-no" aria-hidden="true">${i + 1}</span>
          <div class="act-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4><p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="act-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="act-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="act-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div>
          <img class="act-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></li>`).join("")}</ol>`);
  }

  /* ---------- the sentence stall (builder) ---------- */
  const picks = {};
  function stall(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return board("maker", "", "Sentence maker", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, chart, listening, letter, song, quiz ---------- */
  function storyBlock(st) {
    return board("mural", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="tiles-wall">${st.panels.map((p, i) => `<li class="tile"><figure><span class="tile-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return board("flyers", "", R.title, R.titleVi,
      `<p class="how">${esc(R.how || "Tap a part to hear it.")}${vi(R.howVi || "Chạm vào từng đoạn để nghe.")}</p>
       <ol class="flyer-row">${R.paras.map(([en, v], i) => `<li class="flyer f-${hue(i)}">${(R.images || [])[i] ? `<img src="${R.images[i]}" alt="" loading="lazy">` : ""}${listen(en, v, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const chartOpen = new Set();
  function chart(T) {
    return board("chart", "", T.title, T.titleVi,
      `<p class="how">Tap a lantern to open it and hear the answer.${vi("Chạm vào đèn lồng để mở và nghe đáp án.")}</p>
       <div class="chart-scroll"><table class="fest-chart"><thead><tr><th scope="col"><span class="sr">Question</span></th>${T.festivals.map(([n, nv, pic]) => `<th scope="col"><img src="assets/img/${pic}.webp" alt="">${esc(n)}${vi(nv)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([q, qv, cells], r) => `<tr><th scope="row">${esc(q)}${vi(qv)}</th>${cells.map((c, k) => {
         const id = `${r}:${k}`, open = chartOpen.has(id);
         return `<td><button type="button" class="cell${open ? " is-open" : ""}" data-chart="${id}" data-say="${esc(`${T.festivals[k][0]}: ${c}`)}" aria-label="${esc(`${T.festivals[k][0]}, ${q}`)}">${open ? esc(c) : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="got">${chartOpen.size} of ${T.rows.length * T.festivals.length} open <span lang="vi">ô đã mở</span>${chartOpen.size ? ` <button type="button" class="link-btn" data-chart-reset>Close them all <span lang="vi">Đóng hết</span></button>` : ""}</p>`, ' data-chart-board');
  }
  function listening(N) {
    return board("notice", "", N.title, N.titleVi,
      `<div class="notice-card"><img src="${N.image}" alt="" loading="lazy"><dl>${N.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(N.listen)}${vi(N.listenVi)}</p><p class="source">${esc(N.source)}</p>`);
  }
  let letterAt = 0, letterPool = null, letterMiss = "";
  function letter(T) {
    if (!letterPool) letterPool = K.shuffle(T.order.map((_, i) => i));
    const done = letterAt >= T.order.length;
    return board("letters", "", T.title, T.titleVi,
      `<div class="paper"><img class="paper-pic" src="${T.image}" alt="" loading="lazy">
         <p class="paper-addr">${T.address.map((l) => esc(l)).join("<br>")}</p>
         <ol class="paper-parts">${T.parts.map((p) => `<li>${listen(p.text.replace(/\n/g, " "), "", "say say-letter")}<p class="margin-note">${esc(p.note)}${vi(p.noteVi)}</p></li>`).join("")}</ol></div>
       <div class="order" data-letter-board>
         <h4>Put Michelle’s letter in order${vi("Sắp xếp thư của Michelle")}</h4>
         <p class="how">Tap the parts from the top of the letter to the end.${vi("Chạm vào các phần theo thứ tự từ đầu đến cuối thư.")}</p>
         <ol class="order-built" aria-live="polite">${T.order.slice(0, letterAt).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
         ${done ? `<p class="order-done">That’s the whole letter!${vi("Đúng cả lá thư rồi!")} <button type="button" class="link-btn" data-letter-reset>Do it again <span lang="vi">Làm lại</span></button></p>`
           : `<div class="order-pool">${letterPool.filter((i) => i >= letterAt).map((i) => `<button type="button" class="strip${letterMiss === String(i) ? " is-miss" : ""}" data-letter="${i}">${esc(T.order[i])}</button>`).join("")}</div>
              <p class="feedback" aria-live="polite">${letterMiss ? `Not that one yet. What comes next?${vi("Chưa phải phần này. Phần nào tiếp theo?")}` : ""}</p>`}
       </div>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return board("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase()), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function quiz(Q) {
    return board("quiz", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open the card to check.${vi("Nói câu trả lời trước, rồi mở thẻ để kiểm tra.")}</p>
       <ol class="quiz-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="quiz-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`);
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
    return board("ticket", "practice", "Class quiz", "Câu hỏi trong lớp",
      `<p class="ticket-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="ticket-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="ticket-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return board("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="stall-head"><div class="awning" aria-hidden="true"></div>
        <div class="stall-sign"><span class="stall-no" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="stall-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="stall-meta">Room ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Phòng ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.chart ? chart(L.chart) : ""}
      ${vocab(L)}${L.listening ? listening(L.listening) : ""}${L.letter ? letter(L.letter) : ""}${L.song ? song(L.song) : ""}${L.quiz ? quiz(L.quiz) : ""}
      ${programme(L)}${L.builder ? stall(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stall"><button type="button" data-go="${next}">${next === "review" ? "Fill our timetable" : `Go to room ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Điền thời khóa biểu" : `Sang phòng ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- Our timetable (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("street");
  function streetQ() { return POOL[store.get("streetAt", 0) % POOL.length]; }
  let burst = false;
  function street() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="street${full ? " is-full" : ""}${full && burst ? " is-burst" : ""}" id="street">
      <div class="street-sky"><img class="street-bg" src="${U.final.stop}" alt="">
        ${full ? `<div class="bell" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M32 6c-11 0-18 9-18 21v12l-6 9h48l-6-9V27c0-12-7-21-18-21z"/><circle cx="32" cy="54" r="5"/></svg></div>` : ""}
        <ol class="street-lanterns">${ITEMS.map((w, i) => {
          const on = f.has(String(i)), c = TAG[w.tag] || hue(i);
          return `<li class="sl-item${on ? " is-on" : ""} c-${c}" style="--k:${i}"><span class="sl-glass">${on ? `<img src="${w.image}" alt="">` : ""}</span><span class="sl-word">${on ? esc(nice(w.word)) : `<span class="sr">Box ${i + 1}, still empty</span>`}</span></li>`;
        }).join("")}</ol></div>
      <div class="street-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="street-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="street-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-street-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="ticket-card street-q" data-flow="street"><p class="how">${esc(COL.how)}</p>${question(streetQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="stall-head is-street"><div class="stall-sign"><div><h2 id="h-review">Our timetable${vi("Thời khóa biểu của chúng mình")}</h2><p class="stall-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${board("street-board", "", "Fill the timetable", "Điền thời khóa biểu", street())}
      ${board("recap", "", "One line from every room", "Mỗi phòng một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="board again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the quiz desk (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Quiz desk${vi("Bàn câu hỏi")}</h2>
      <label>Room <span lang="vi">Phòng</span> <select id="bankFilter">${[["all", "All rooms"], ...LESSONS.map((L) => [L.id, `Room ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ticket-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playtime${vi("Giờ ra chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    burst = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d99a00", cool: C.accent2, good: C.accent2, bad: C.accent3, display: "Pangolin", read: "Andika" } });
    /* bring the open door into view along the corridor only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .string"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the whiteboard deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="scroll s-${c}" data-dir="${v.dir || ""}">
      <header class="scroll-top"><p>Room ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="scroll-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="scroll-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="scroll-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="scroll-text">${sl.top ? `<p class="scroll-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="scroll-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="scroll-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="scroll-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="mini-string" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Whiteboard" });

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
    if (kind === "street") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("street", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { burst = true; $("#street").outerHTML = street(); return; }
          const li = document.querySelectorAll(".sl-item")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".sl-glass").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".sl-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".street-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
        }
      }
      store.set("streetAt", store.get("streetAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-street-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".poster");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = stall(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".ticket").outerHTML = practice(L); return; }
    if (d.streetNext != null || d.streetReset != null) { if (d.streetReset != null) { store.set("street", []); store.set("streetAt", 0); } burst = false; $("#street").outerHTML = street(); return; }
    if (d.chart) { chartOpen.add(d.chart); reboard("[data-chart-board]", chart(LESSONS.find((x) => x.chart).chart)); const b = $(`[data-chart="${d.chart}"]`); if (b) b.focus(); return; }
    if (d.chartReset != null) { chartOpen.clear(); reboard("[data-chart-board]", chart(LESSONS.find((x) => x.chart).chart)); return; }
    if (d.letter != null) {
      const T = LESSONS.find((x) => x.letter).letter;
      if (+d.letter === letterAt) { letterAt += 1; letterMiss = ""; } else letterMiss = d.letter;
      t.closest(".letters").outerHTML = letter(T); const nx = $("[data-letter]"); if (nx && !letterMiss) nx.focus(); return;
    }
    if (d.letterReset != null) { letterAt = 0; letterMiss = ""; letterPool = null; t.closest(".letters").outerHTML = letter(LESSONS.find((x) => x.letter).letter); return; }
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
