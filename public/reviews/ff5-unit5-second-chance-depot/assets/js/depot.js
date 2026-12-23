/* Second Chance Depot: this unit's own design.
   The town recycling depot where old things get a second chance. A row of colour-coded recycling bins on a steel rail is the
   lesson menu (each bin's window fills with sorted things as its words are heard, and its lid stays open on the lesson you are in);
   words are stamped cardboard tags; grammar is stencilled on steel plates; the re- machine turns a verb into its re- word; plans
   go on a fridge calendar; the reading is a set of old-to-new makeover cards; the big review runs twelve things along a conveyor
   belt into their bins. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const BIN = ["paper", "plastic", "metal", "glass", "danger"];
  const binOf = (i) => BIN[i % BIN.length];
  const TAG = { paper: "paper", plastic: "plastic", metal: "metal", glass: "glass", danger: "danger", act: "card" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  /* the chasing arrows of recycling, drawn simply */
  const LOOP = (cls = "") => `<svg class="loop ${cls}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" class="loop-ring"/><path d="M16 3l5 5-5 5z"/><path d="M27.3 22.5l-6.8 1.8 1.8-6.8z"/><path d="M4.7 22.5l1.8-6.8 5 5z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").replace(/\n/g, " · ").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (t) => (t ? `<p class="source">${esc(nice(t))}</p>` : "");

  /* ---------- landing: the depot gate sign ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="plate"><span class="rivet r1" aria-hidden="true"></span><span class="rivet r2" aria-hidden="true"></span><span class="rivet r3" aria-hidden="true"></span><span class="rivet r4" aria-hidden="true"></span>
          <p class="plate-top">${LOOP()}<span>${esc(U.meta.course)}</span></p>
          <h1 class="plate-title">${U.meta.titleWords.map((t, i) => `<span class="t${i}">${esc(t)}</span>`).join(" ")}</h1></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở cửa trạm tái chế</span></button>
      </div>`;
  }

  /* ---------- the bin rail (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  const binSvg = `<svg class="bin-svg" viewBox="0 0 60 66" aria-hidden="true"><g class="bin-top"><rect class="bin-lid" x="4" y="5" width="52" height="9" rx="3"/><rect class="bin-handle" x="23" y="1" width="14" height="5" rx="2"/></g>
    <path class="bin-body" d="M8 16h44l-4 46a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z"/></svg>`;
  function renderNav() {
    const bins = LESSONS.map((L, i) => {
      const n = heardIn(L), g = n / L.words.length, on = current === `lesson-${L.id}`;
      return `<li><button type="button" class="bin b-${binOf(i)}${g >= 1 ? " is-full" : ""}${on ? " is-open" : ""}" style="--g:${g.toFixed(2)}" data-go="lesson-${L.id}"${on ? ' aria-current="page"' : ""}
        aria-label="Bay ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="bin-can">${binSvg}
        <span class="bin-window" aria-hidden="true"><i style="height:${Math.round(g * 100)}%"></i><b>${esc(L.id)}</b></span></span>
        <span class="bin-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Sorting line", "Băng chuyền"], ["bank", "Question bales", "Kho câu hỏi"], ["games", "Remake yard", "Sân trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="dock" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${LOOP()}<span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail-wrap"><ol class="rail" aria-label="Lessons">${bins}${extra}</ol></div>`;
  }

  /* ---------- cardboard tags (words) ---------- */
  function tagCard(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || "card";
    return `<li class="tag t-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="tag-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tag-hole" aria-hidden="true"></span>
        <span class="tag-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
        <span class="tag-stamp" aria-hidden="true">SORTED</span>
      </button>
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("tags", "vocab", talk ? "Tags from the story: phrases" : "Tags on the shelf: words", talk ? "Nhãn từ câu chuyện: mẫu câu" : "Nhãn trên kệ: từ vựng",
      `<p class="how">Tap a tag to hear it. Every tag you hear gets a SORTED stamp.${vi("Chạm vào nhãn để nghe. Nhãn nào đã nghe sẽ được đóng dấu SORTED.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} tags heard <span lang="vi">nhãn đã nghe</span></p>
       <ul class="tag-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w) => tagCard(w, L)).join("")}</ul>`);
  }

  /* ---------- steel plates (grammar) ---------- */
  function plates(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("plates", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="plate-list">${G.steps.map((s, i) => `<li class="steel">
          <p class="steel-step"><span class="steel-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="steel-row"><div class="steel-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="steel-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="steel-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="steel-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="steel-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the sorter screen (builder) ---------- */
  const picks = {};
  function sorter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return section("sorter", "", "Sorter screen", "Màn hình phân loại",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="sorter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="sorter-set"><img class="sorter-pic" src="${pic}" alt="">
         <div class="sorter-screen">${[[r.q, r.qVi, "Ask"], [r.a, r.aVi, "Answer"]].filter(([s]) => s).map(([s, v, who]) => `<button type="button" class="sorter-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="sorter-who">${who}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-sorter="${esc(L.id)}"`);
  }

  /* ---------- story: a comic printed on recycled paper ---------- */
  function storyBlock(st) {
    return section("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Read the comic. Tap a line to hear it.${vi("Đọc truyện tranh. Chạm vào câu để nghe.")}</p>
       <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><div class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${source(st.source)}`);
  }

  /* ---------- the re- machine (word study) ---------- */
  const remakeAt = {};
  function remaker(L) {
    const k = remakeAt[L.id] || 0, r = L.remake[k], done = store.ticked("remade");
    return section("remaker", "", "The re- machine", "Máy re-",
      `<p class="how">Pick a verb. The machine puts re- in front: do it again!${vi("Chọn một động từ. Máy sẽ thêm re- ở đầu: làm lại lần nữa!")}</p>
       <div class="machine"><div class="hopper" role="group" aria-label="Verbs">${L.remake.map((x, i) => `<button type="button" class="hop${i === k ? " is-on" : ""}${done.has(x.word) ? " is-done" : ""}" data-remake="${i}" data-lesson="${esc(L.id)}" aria-pressed="${i === k}">${esc(x.base)}</button>`).join("")}</div>
         <div class="belt-out"><p class="mach-eq"><span class="mach-re">re</span><span class="mach-plus" aria-hidden="true">+</span><span class="mach-base">${esc(r.base)}</span><span class="mach-is" aria-hidden="true">=</span><span class="mach-word">${esc(r.word)}</span></p>
           <img src="${r.image}" alt="" loading="lazy"><p class="mach-vi" lang="vi">${esc(r.vi)}</p>${listen(r.model, r.modelVi, "say say-mach")}</div></div>`, ` data-remaker="${esc(L.id)}"`);
  }

  /* ---------- the fridge calendar (plans) ---------- */
  const dayAt = {};
  function calendar(L) {
    const k = dayAt[L.id] == null ? 0 : dayAt[L.id], d = L.week[k];
    return section("fridge", "", "The club calendar", "Lịch của câu lạc bộ",
      `<p class="how">Tap a day to see the plan and hear it.${vi("Chạm vào một ngày để xem kế hoạch và nghe.")}</p>
       <div class="cal"><ol class="cal-days">${L.week.map((x, i) => `<li><button type="button" class="cal-day${i === k ? " is-on" : ""}" data-day="${i}" data-lesson="${esc(L.id)}" aria-pressed="${i === k}"><b>${esc(x.day.slice(0, 3))}</b><img src="${x.image}" alt=""><span lang="vi">${esc(x.dayVi)}</span></button></li>`).join("")}</ol>
         <div class="cal-note"><img src="${d.image}" alt=""><div><p class="cal-who">${esc(d.day)} · ${esc(d.who)}</p>${listen(d.line, d.vi, "say say-cal")}</div></div></div>`, ` data-calendar="${esc(L.id)}"`);
  }

  /* ---------- reading: makeover cards ---------- */
  function reading(R) {
    return section("makeover", "", R.title, R.titleVi,
      `<p class="how">Five cards about old things that get a new life. Tap a card to hear it.${vi("Năm tấm thẻ về đồ cũ có cuộc sống mới. Chạm vào thẻ để nghe.")}</p>
       <ol class="make-cards">${R.paras.map((p, i) => `<li class="mk-card"><span class="mk-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       ${source(R.source)}`);
  }

  /* ---------- listening: Kate tells Grandpa; then put the fair in order ---------- */
  const orderPick = {};
  function listening(L) {
    const S = L.listen, got = orderPick[L.id] || (orderPick[L.id] = []), all = S.lines.map((x) => x[1]);
    const left = S.order.filter(([id]) => !got.includes(id)).sort((a, b) => a[1].localeCompare(b[1]));
    const done = got.length === S.order.length;
    return section("radio", "", S.title, S.titleVi,
      `<p class="how">Listen to Kate and Grandpa. Then tap the pictures in the right order.${vi("Nghe Kate và ông nói chuyện. Rồi chạm vào tranh theo đúng thứ tự.")}</p>
       <button type="button" class="play-all" data-say="${esc(K.plain(all.join(" ")))}">${EAR}<span>Play the whole talk <span lang="vi">Nghe cả đoạn</span></span></button>
       <ol class="talk">${S.lines.map(([who, en, v]) => `<li class="${who === "Kate" ? "is-kate" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-talk")}</li>`).join("")}</ol>
       <div class="order-box"><p class="order-h">What happened first? <span lang="vi">Việc nào xảy ra trước?</span></p>
         <ol class="order-done">${got.map((id, i) => { const o = S.order.find((x) => x[0] === id); return `<li><span class="ord-no">${i + 1}</span><img src="${S.pics[id]}" alt=""><span>${esc(o[1])}${vi(o[2])}</span></li>`; }).join("")}</ol>
         ${done ? `<p class="order-ok" aria-live="polite">All in order! <span lang="vi">Đúng thứ tự rồi!</span> <button type="button" class="link-btn" data-order-reset="${esc(L.id)}">Start again <span lang="vi">Làm lại</span></button></p>`
           : `<ul class="order-left">${left.map(([id, en]) => `<li><button type="button" data-order="${esc(id)}" data-lesson="${esc(L.id)}"><img src="${S.pics[id]}" alt=""><span>${esc(en)}</span></button></li>`).join("")}</ul><p class="order-fb" aria-live="polite"></p>`}</div>
       ${source(S.source)}`, ` data-listening="${esc(L.id)}"`);
  }
  function interview(L) {
    return section("mic", "", "Interview a friend", "Phỏng vấn bạn",
      `<p class="how">Ask a friend these questions. Tap to hear a model answer.${vi("Hỏi bạn những câu này. Chạm để nghe câu trả lời mẫu.")}</p>
       <ol class="mic-list">${L.interview.map(([q, v, a]) => `<li>${listen(q, v, "say say-q")}<details><summary>Model answer <span lang="vi">Câu trả lời mẫu</span></summary>${listen(a, "", "say say-a")}</details></li>`).join("")}</ol>`);
  }

  /* ---------- the writing: a poster, then your own caption ---------- */
  const capState = {};
  const HOW = [["Why don’t you", "?"], ["You could", "!"], ["", "!"]];
  const capOf = (p, how) => (how === 2 ? `Don’t throw away your ${p.thing}. ${p.idea.charAt(0).toUpperCase()}${p.idea.slice(1)}!` : `Don’t throw away your ${p.thing}. ${HOW[how][0]} ${p.idea}${HOW[how][1]}`);
  function posterBlock(L) {
    const PO = L.poster, st = capState[L.id] || (capState[L.id] = { k: 0, how: 0 }), p = PO.panels[st.k];
    return section("poster", "", PO.title, PO.titleVi,
      `<p class="how">Read the poster. Tap a caption to hear it.${vi("Đọc áp phích. Chạm vào chú thích để nghe.")}</p>
       <ol class="poster-board">${PO.panels.map((x) => `<li><img src="${x.image}" alt="" loading="lazy">${listen(x.caption, x.vi, "say say-cap")}</li>`).join("")}</ol>
       <div class="my-cap" data-poster="${esc(L.id)}"><p class="order-h">Write your own caption <span lang="vi">Viết chú thích của em</span></p>
         <div class="pick-opts" role="group" aria-label="Old thing">${PO.panels.map((x, i) => `<button type="button" class="pick" data-cap-thing="${i}" aria-pressed="${st.k === i}">${esc(x.thing)}</button>`).join("")}</div>
         <div class="pick-opts" role="group" aria-label="How to suggest">${["Why don’t you …?", "You could …", "Do it!"].map((t, i) => `<button type="button" class="pick" data-cap-how="${i}" aria-pressed="${st.how === i}">${esc(nice(t))}</button>`).join("")}</div>
         <div class="cap-card"><img src="${p.image}" alt="">${listen(capOf(p, st.how), "", "say say-mine")}</div></div>
       ${source(PO.source)}`);
  }

  /* ---------- song and the trash animal ---------- */
  function songBlock(S) {
    const heard = store.ticked("song");
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <ul class="song-words">${(S.listenFor || []).map(([wd, pic]) => `<li><button type="button" class="${heard.has(wd) ? "is-on" : ""}" data-song-word="${esc(wd)}" aria-pressed="${heard.has(wd)}"><img src="${pic}" alt=""><span>${esc(wd)}</span></button></li>`).join("")}</ul>
       <p class="source">Student Book page ${esc(S.page)}. The words of the song are in the book. <span lang="vi">Lời bài hát có trong sách, trang ${esc(S.page)}.</span></p></div>`);
  }
  function makeBlock(M) {
    return section("howto", "", M.title, M.titleVi,
      `<p class="how">Four steps. Tap each step to hear it.${vi("Bốn bước. Chạm vào từng bước để nghe.")}</p>
       <ol class="howto-steps">${M.steps.map((s, i) => `<li><span class="howto-no" aria-hidden="true">${i + 1}</span><img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.vi, "say say-step")}</li>`).join("")}</ol>
       ${source(M.source)}`);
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
    return section("check-bay", "practice", "Quality check", "Kiểm tra chất lượng",
      `<p class="qc-count">Check ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="qc-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson k-${binOf(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="bay"><div class="bay-sign"><span class="bay-no" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="bay-kicker">Bay ${esc(L.id)} <span lang="vi">Khu ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="bay-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="bay-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="bay-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${L.remake ? remaker(L) : ""}${L.week ? calendar(L) : ""}${L.listen ? listening(L) : ""}${plates(L)}${L.builder ? sorter(L) : ""}
      ${L.interview ? interview(L) : ""}${L.poster ? posterBlock(L) : ""}${L.make ? makeBlock(L.make) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-bay"><button type="button" data-go="${next}">${next === "review" ? "Go to the sorting line" : `On to bay ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến băng chuyền phân loại" : `Sang khu ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the sorting line (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const sorted = () => store.ticked("belt");
  const beltQ = () => POOL[store.get("beltAt", 0) % POOL.length];
  const BIN_OF = (w) => (BIN.includes(w.tag) ? w.tag : "paper");
  let fresh = false;
  function belt() {
    const f = sorted(), full = f.size >= ITEMS.length;
    const next = ITEMS.findIndex((_, i) => !f.has(String(i)));
    return `<div class="line${full ? " is-done" : ""}${full && fresh ? " is-fresh" : ""}" id="belt">
      <div class="line-belt" aria-hidden="true"><ol class="line-items">${ITEMS.map((w, i) => (f.has(String(i)) ? "" : `<li class="${i === next ? "is-next" : ""}"><img src="${w.image}" alt=""></li>`)).join("")}</ol></div>
      <ol class="line-bins" aria-label="Bins">${U.bins.map((b) => { const inBin = ITEMS.map((w, i) => [w, i]).filter(([w, i]) => BIN_OF(w) === b.id && f.has(String(i)));
        return `<li class="lb b-${b.id}"><p class="lb-name">${esc(b.name)}${vi(b.vi)}</p><ul>${inBin.map(([w]) => `<li><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span></li>`).join("") || '<li class="lb-empty"><span class="sr">Empty</span></li>'}</ul></li>`; }).join("")}</ol>
      <div class="line-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="line-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="line-end"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-belt-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card line-q" data-flow="belt"><p class="how">${esc(COL.how)}</p>${question(beltQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="bay is-line"><div class="bay-sign"><div><p class="bay-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The sorting line${vi("Băng chuyền phân loại")}</h2><p class="bay-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("line-panel", "", "Sort everything on the belt", "Phân loại mọi thứ trên băng chuyền", belt())}
      ${section("recap", "", "One line from every bay", "Mỗi khu một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card k-${binOf(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the comic again <span lang="vi">Đọc lại truyện tranh</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question bales (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), all = K.questions({ shuffle: false }), list = all.filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question bales${vi("Kho câu hỏi")}</h2>
      <label>Bay <span lang="vi">Khu</span> <select id="bankFilter">${[["all", "All bays"], ...LESSONS.map((L) => [L.id, `Bay ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? all.length : all.filter((q) => q.lesson === v).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Remake yard${vi("Sân trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf8", accent: C.accent1, accentEdge: "#c9a91f", cool: C.accent2, good: C.accent4, bad: "#c43d24", wood: "#6c7a86", sky: "#cfe0f5", display: "Oswald", read: "Be Vietnam Pro" } });
    /* bring the open bin into view along the rail only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the stencilled sign deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = binOf(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="sign-deck d-${c}" data-dir="${v.dir || ""}">
      <header class="sd-top">${LOOP()}<p>Bay ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="sd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sd-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sd-text">${sl.top ? `<p class="sd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sd-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="sd-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="sd-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="rivets" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Depot sign" });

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
    if (kind === "belt") {
      if (ok) {
        const f = sorted(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("belt", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (sorted().size >= ITEMS.length) { fresh = true; store.set("beltAt", store.get("beltAt", 0) + 1); $("#belt").outerHTML = belt(); return; }
        }
      }
      store.set("beltAt", store.get("beltAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-belt-next>${ok ? "Next thing on the belt" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next check" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".tag");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redo = (sel, html, focus) => { const el = $(sel); if (el) el.outerHTML = html; const f = focus && $(focus); if (f) f.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null && d.lesson) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-sorter]").outerHTML = sorter(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".check-bay").outerHTML = practice(L); return; }
    if (d.beltNext != null || d.beltReset != null) { if (d.beltReset != null) { store.set("belt", []); store.set("beltAt", 0); } fresh = false; $("#belt").outerHTML = belt(); return; }
    if (d.remake != null) {
      const L = K.lesson(d.lesson); remakeAt[L.id] = +d.remake; const r = L.remake[+d.remake]; store.tick("remade", r.word); autoSay(`${r.base}. ${r.word}.`);
      redo(`[data-remaker="${L.id}"]`, remaker(L), `[data-remake="${d.remake}"]`); return;
    }
    if (d.day != null) { const L = K.lesson(d.lesson); dayAt[L.id] = +d.day; autoSay(K.plain(L.week[+d.day].line)); redo(`[data-calendar="${L.id}"]`, calendar(L), `[data-day="${d.day}"]`); return; }
    if (d.order) {
      const L = K.lesson(d.lesson), S = L.listen, got = orderPick[L.id], want = S.order[got.length][0];
      if (d.order === want) { got.push(d.order); redo(`[data-listening="${L.id}"]`, listening(L), `[data-listening="${L.id}"] .order-left button`); }
      else { const fb = t.closest(".order-box").querySelector(".order-fb"); t.disabled = true; t.dataset.state = "wrong"; if (fb) fb.innerHTML = `Not yet. Listen again: what happened next?${vi("Chưa đúng. Nghe lại: việc gì xảy ra tiếp theo?")}`; }
      return;
    }
    if (d.orderReset) { const L = K.lesson(d.orderReset); orderPick[L.id] = []; redo(`[data-listening="${L.id}"]`, listening(L)); return; }
    if (d.capThing != null || d.capHow != null) {
      const box = t.closest("[data-poster]"), L = K.lesson(box.dataset.poster), st = capState[L.id];
      if (d.capThing != null) st.k = +d.capThing; else st.how = +d.capHow;
      box.closest(".poster").outerHTML = posterBlock(L); return;
    }
    if (d.songWord) {
      const on = store.ticked("song").has(d.songWord), list = store.get("song", []);
      store.set("song", on ? list.filter((x) => x !== d.songWord) : [...list, d.songWord]);
      t.classList.toggle("is-on", !on); t.setAttribute("aria-pressed", String(!on));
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
