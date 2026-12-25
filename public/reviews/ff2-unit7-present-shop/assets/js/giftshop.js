/* Present Shop: this unit's own design.
   The neighborhood present shop the day before Grandma's birthday. The lesson menu is a row of wrapped gift boxes on the
   counter (a box gets its ribbon tied once every word in that lesson is heard), words are price tags hanging on string,
   grammar is a row of folded greeting cards that open into the step-by-step slides, the builder is a like-o-meter
   (a smile or a frown for who likes what), and the big review fills Grandma's gift basket, present by present.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const WRAPS = ["plum", "berry", "mint", "sky", "gold", "rose"];
  const wrap = (i) => WRAPS[i % WRAPS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BOW = (cls = "") => `<svg class="bow ${cls}" viewBox="0 0 40 28" aria-hidden="true"><path class="bow-loop" d="M20 14C14 4 4 2 3 9s9 9 17 5z"/><path class="bow-loop" d="M20 14c6-10 16-12 17-5s-9 9-17 5z"/><path class="bow-tail" d="M18 15l-6 12 5-2 3 3 0-13zM22 15l6 12-5-2-3 3 0-13z"/><circle class="bow-knot" cx="20" cy="14" r="3.6"/></svg>`;
  const FACE = (happy) => `<svg class="face ${happy ? "is-happy" : "is-sad"}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><circle class="eye" cx="22" cy="26" r="4"/><circle class="eye" cx="42" cy="26" r="4"/>${happy ? '<path class="mouth" d="M18 38c6 10 22 10 28 0"/>' : '<path class="mouth" d="M20 47c6-8 18-8 24 0"/>'}</svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="shelf ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="shelf-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the shop window ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="sign"><span class="sign-string" aria-hidden="true"></span>
          <p class="sign-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
          <h1 class="sign-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
          <p class="sign-open" aria-hidden="true">OPEN</p></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào cửa hàng</span></button>
      </div>`;
  }

  /* ---------- the counter of gift boxes (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const boxes = LESSONS.map((L, i) => {
      const n = heardIn(L), tied = n >= L.words.length;
      return `<li><button type="button" class="box w-${wrap(i)}${tied ? " is-tied" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="box-lid" aria-hidden="true">${tied ? BOW("is-tied") : ""}</span>
        <span class="box-body" aria-hidden="true"><b>${esc(L.id)}</b></span><span class="box-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Gift basket", "Giỏ quà"], ["bank", "Question jar", "Hũ câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="till" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="counter-wrap"><ol class="counter" aria-label="Lessons">${boxes}${extra}</ol></div>`;
  }

  /* ---------- price tags (words) ---------- */
  function tag(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="tag t-${wrap(i + LESSONS.indexOf(L))}${heard ? " is-heard" : ""}">
      <span class="tag-string" aria-hidden="true"></span>
      <button type="button" class="tag-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tag-hole" aria-hidden="true"></span>
        <span class="tag-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
        <span class="tag-bow" aria-hidden="true">${BOW()}</span>
      </button>
      ${w.extra ? '<p class="tag-note">Extra word <span lang="vi">Từ thêm</span></p>' : ""}
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /\.$/.test(w.word));
    return section("tags", "vocab", talk ? "Price tags: sentences" : "Price tags: words", talk ? "Thẻ giá: mẫu câu" : "Thẻ giá: từ vựng",
      `<p class="how">Tap a tag to hear it. Every tag you hear gets a ribbon bow.${vi("Chạm vào thẻ để nghe. Thẻ nào đã nghe sẽ được thắt nơ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} tags heard <span lang="vi">thẻ đã nghe</span></p>
       <ul class="tag-row" style="--cols:${L.cols || 3}">${L.words.map((w, i) => tag(w, L, i)).join("")}</ul>`);
  }

  /* ---------- greeting cards (grammar) ---------- */
  function cards(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("cards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="card-row">${G.steps.map((s, i) => `<li class="gcard c-${wrap(i + 1)}">
          <div class="gcard-front"><span class="gcard-no" aria-hidden="true">${i + 1}</span>
            <div class="gcard-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <p class="gcard-step">${esc(nice(s.step))}</p></div>
          <div class="gcard-inside"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="gcard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="gcard-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="gcard-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Open the card step by step <span lang="vi">Mở thiệp xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the like-o-meter (builder) ---------- */
  const picks = {};
  function meter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const who = B.pickers[0].options[p[0]] || {}, happy = !/^no$|doesn/i.test(r.tag || "");
    const two = L.id === "2";
    return section("meter", "", two ? "The like-o-meter" : "Ask about Mom", two ? "Máy đo thích hay không" : "Hỏi về mẹ",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="meter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="meter-set${happy ? " is-happy" : " is-sad"}">
         <div class="meter-pics">${two && who.image ? `<img class="meter-who" src="${who.image}" alt="">` : ""}<img class="meter-what" src="${pic}" alt="">${FACE(happy)}</div>
         <div class="meter-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="meter-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="meter-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-meter="${esc(L.id)}"`);
  }

  /* ---------- story (shop windows), song, chant, reading, neighbors, listening, writing ---------- */
  function storyBlock(st) {
    return section("windows", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look in each shop window. Tap a line to hear it.${vi("Nhìn qua từng ô cửa sổ. Chạm vào câu để nghe.")}</p>
       <ol class="win-row">${st.panels.map((p, i) => `<li class="win"><figure><div class="win-glass"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="win-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 56. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 56.</span></p>`);
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div>`);
  }
  function chantBlock(c) {
    return section("chant", "", "Say it fast", "Đọc nhanh", `<div class="chant-card">${listen(c.en, c.vi, "say say-chant")}</div>`);
  }
  function reading(R) {
    return section("craft", "", R.title, R.titleVi,
      `<p class="how">Read each step. Tap it to hear it.${vi("Đọc từng bước. Chạm để nghe.")}</p>
       <ol class="craft-row">${R.paras.map((s, i) => `<li class="craft-step"><span class="craft-no" aria-hidden="true">${i + 1}</span><img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.vi, "say say-step")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const NEIGHBOR_GIFTS = [{ word: "pastries", image: "assets/img/pastries.webp" }, { word: "nuts", image: "assets/img/nuts.webp" }, { word: "a tie", image: "assets/img/tie.webp" }];
  const LISTEN_GIFTS = [{ word: "a book", image: "assets/img/book.webp" }, { word: "a scarf", image: "assets/img/scarf.webp" }, { word: "a teddy bear", image: "assets/img/teddy-bear.webp" }, { word: "flowers", image: "assets/img/flowers.webp" }];
  const MATCH = {
    n: { list: (L) => L.neighbors, title: "Presents for the neighbors", titleVi: "Quà cho hàng xóm", how: "Listen to who likes what, then pick a present.", howVi: "Nghe ai thích gì, rồi chọn quà.", gifts: NEIGHBOR_GIFTS },
    l: { list: (L) => L.listen, title: "Listen and choose a present", titleVi: "Nghe và chọn quà", how: "Tap the line to hear it, then pick the right present.", howVi: "Chạm để nghe, rồi chọn món quà phù hợp.", gifts: LISTEN_GIFTS },
  };
  const giftPick = { n: {}, l: {} };
  function giftMatch(L, key) {
    const M = MATCH[key], list = M.list(L), st = giftPick[key];
    return section("match", "", M.title, M.titleVi,
      `<p class="how">${esc(M.how)}${vi(M.howVi)}</p>
       <ol class="who-row">${list.map((n, i) => {
         const got = st[i] && st[i].ok, miss = (st[i] && st[i].miss) || [];
         const line = `${n.who} likes ${n.likes}.` + (n.not ? ` ${n.he} doesn’t like ${n.not}.` : "");
         const lineVi = `${n.vi} thích ${n.likesVi}.` + (n.not ? ` ${n.vi} không thích ${n.notVi}.` : "");
         return `<li class="who${got ? " is-done" : ""}" data-who="${i}"><img class="who-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="who-side"><p class="who-name">${esc(n.who)}</p>${listen(line, lineVi, "say say-who")}
           ${got ? `<p class="who-got">${BOW()}<span>${esc(nice(`Let’s buy ${n.gift} for ${n.who}!`))}</span></p>` : `<div class="who-opts" role="group" aria-label="Pick a present for ${esc(n.who)}">${M.gifts.map((g) => `<button type="button" class="pick has-pic" data-gift="${esc(g.word)}" data-key="${key}" data-lesson="${esc(L.id)}"${miss.includes(g.word) ? ' disabled data-state="wrong"' : ""}><img src="${g.image}" alt=""><span>${esc(nice(g.word))}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>`, ` data-match="${key}"`);
  }
  const writeState = {};
  function writing(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { likes: 0, not: 0, gift: 0 });
    const text = `My mom likes ${Wr.likes[s.likes]}. She doesn’t like ${Wr.notLikes[s.not]}. Let’s buy ${Wr.gift[s.gift]} for Mom!`;
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return section("writing", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick the words. The card writes itself. Copy it into your notebook.${vi("Chọn từ, tấm thiệp sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="meter-pick">${row("likes", Wr.likes, "Mom likes …", "Mẹ thích …")}${row("not", Wr.notLikes, "She doesn’t like …", "Mẹ không thích …")}${row("gift", Wr.gift, "Let’s buy …", "Mình mua …")}</div>
       <div class="write-card"><p class="write-to">Presents for Mom</p>${listen(text, "", "say say-write")}<p class="write-tip">Start each sentence with a capital letter. Use the short form doesn’t.${vi("Viết hoa đầu câu. Dùng dạng rút gọn doesn’t.")}</p></div>`, ` data-writing="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson) : ""}${q.speak ? listen(q.speak, "", "say say-q") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return section("receipt", "practice", "Shop check", "Kiểm tra nhanh",
      `<p class="receipt-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="receipt-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson w-${wrap(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="aisle"><div class="aisle-sign"><span class="aisle-no" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="aisle-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="aisle-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="aisle-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${cards(L)}${L.builder ? meter(L) : ""}
      ${L.neighbors ? giftMatch(L, "n") : ""}${L.listen ? giftMatch(L, "l") : ""}
      ${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-aisle"><button type="button" data-go="${next}">${next === "review" ? "Go to the gift basket" : `Next box: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến giỏ quà" : `Hộp quà tiếp: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the gift basket (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packed = () => store.ticked("basket");
  function basketQ() { return POOL[store.get("basketAt", 0) % POOL.length]; }
  let fresh = false;
  function basket() {
    const f = packed(), full = f.size >= ITEMS.length;
    return `<div class="basket${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="basket">
      <div class="basket-scene"><img class="basket-bg" src="${U.final.stop}" alt="">
        <ol class="basket-in" aria-label="Presents in the basket">${ITEMS.map((w, i) => (f.has(String(i)) ? `<li class="in" style="--i:${i}"><img src="${w.image}" alt="${esc(nice(w.word))}"></li>` : "")).join("")}</ol>
        ${full ? `<span class="basket-bow" aria-hidden="true">${BOW("is-big")}</span>` : ""}</div>
      <ol class="shopping-list" aria-label="Shopping list">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="${on ? "is-on" : ""}"><span class="tick" aria-hidden="true">${on ? "✓" : i + 1}</span><span>${esc(nice(w.word))}</span>${on ? vi(w.vi) : '<span class="sr">not in the basket yet</span>'}</li>`;
      }).join("")}</ol>
      <div class="basket-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="basket-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="basket-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-basket-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card basket-q" data-flow="basket"><p class="how">${esc(COL.how)}</p>${question(basketQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="aisle is-basket"><div class="aisle-sign"><div><h2 id="h-review">Grandma’s gift basket${vi("Giỏ quà của bà")}</h2><p class="aisle-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("basket-shelf", "", "Fill the basket", "Lấp đầy giỏ quà", basket())}
      ${section("recap", "", "One line from every box", "Mỗi hộp quà một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${wrap(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="shelf again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question jar (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question jar${vi("Hũ câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99a3c", cool: C.accent4, good: "#1d7560", bad: "#b3261e", wood: "#a86b3c", sky: "#cfe9f5", display: "Coiny", read: "Mulish" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .counter-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the greeting card deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = wrap(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="gc d-${c}" data-dir="${v.dir || ""}">
      <header class="gc-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="gc-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="gc-open${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="gc-left n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="gc-right">${sl.top ? `<p class="gc-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="gc-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="gc-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="gc-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="bow-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"><span></span></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Greeting card" });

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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (b.dataset.say == null) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "basket") {
      if (ok) {
        const f = packed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("basket", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (packed().size >= ITEMS.length) { fresh = true; store.set("basketAt", store.get("basketAt", 0) + 1); $("#basket").outerHTML = basket(); return; }
        }
      }
      store.set("basketAt", store.get("basketAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-basket-next>${ok ? "Next present" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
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

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-meter]").outerHTML = meter(K.lesson(d.lesson)); const b = $(`[data-meter="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = writing(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.gift) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, key = d.key, L = K.lesson(d.lesson), list = MATCH[key].list(L);
      const st = giftPick[key][i] || (giftPick[key][i] = { miss: [] });
      if (d.gift === list[i].gift) { st.ok = true; autoSay(`Let’s buy ${list[i].gift} for ${list[i].who}!`); } else st.miss.push(d.gift);
      t.closest("[data-match]").outerHTML = giftMatch(L, key);
      const nx = $(`[data-match="${key}"] [data-who="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".receipt").outerHTML = practice(L); return; }
    if (d.basketNext != null || d.basketReset != null) { if (d.basketReset != null) { store.set("basket", []); store.set("basketAt", 0); } fresh = false; $("#basket").outerHTML = basket(); }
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
