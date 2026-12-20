/* Market Basket: this unit's own design.
   A shopping trip through Max's supermarket: hanging aisle signs are the lesson menu (each with a little basket that fills as
   its words are heard), every lesson is an aisle with a gingham shelf, words are product cards with price tags that turn to
   "in the basket" once heard, grammar is a shopping-list notepad, and the big review scans twelve foods into the basket
   at the checkout and prints a till receipt. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps
   the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["lemon", "leaf", "melon", "berry"];
  const hue = (i) => HUES[i % HUES.length];
  const aisleName = (L) => (L.id === "7" ? "Science corner" : `Aisle ${L.id}`);
  const aisleVi = (L) => (L.id === "7" ? "Góc khoa học" : `Dãy ${L.id}`);
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BASKET = '<svg class="bsk" viewBox="0 0 40 32" aria-hidden="true"><path class="bsk-handle" d="M10 13c0-9 20-9 20 0"/><path class="bsk-body" d="M3 13h34l-4 16H7z"/><path class="bsk-weave" d="M8 18h24M9 23h22M14 13l1 16M20 13v16M26 13l-1 16"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why]) => `<li><span class="ar-from">${esc(nice(a))}</span><span class="ar-go" aria-hidden="true">→</span><span class="ar-to">${esc(nice(b))}</span><span class="ar-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol>` : "");
  const shelf = (cls, land, title, titleVi, body, extra = "") => `<section class="shelf ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="shelf-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${BASKET}${esc(H.start)} <span lang="vi">Lấy giỏ</span></button>
      </div>`;
  }

  /* ---------- the aisle signs ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const signs = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="sign s-${hue(i)}${full ? " is-full" : ""}" style="--fill:${(n / L.words.length).toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(aisleName(L))}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="sign-no" aria-hidden="true">${L.id === "7" ? "S" : esc(L.id)}</span><span class="sign-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="sign-bsk" aria-hidden="true">${BASKET}<i>${n}/${L.words.length}</i></span></button></li>`;
    }).join("");
    const extra = [["review", "Checkout", "Quầy thu ngân"], ["bank", "Help desk", "Quầy câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="till" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="rail" aria-label="Aisles">${signs}${extra}</ol>`;
  }

  /* ---------- product cards (words) ---------- */
  function product(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="product${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="product-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="product-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag t-${hue(i)}"><span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
          <span class="tag-state">${heard ? `${BASKET}In the basket` : "Tap to hear"}</span></span>
      </button>
      ${w.model ? `<button type="button" class="product-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return shelf("products", "vocab", L.id === "7" ? "Food groups on the shelf" : "On the shelf", L.id === "7" ? "Các nhóm thực phẩm trên kệ" : "Trên kệ hàng",
      `<p class="how">Tap a product to hear it. Each one you hear goes in your basket.${vi("Chạm vào món hàng để nghe. Món nào em đã nghe sẽ vào giỏ.")}</p>
       <p class="got" aria-live="polite">${BASKET}<b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} in the basket <span lang="vi">món trong giỏ</span></p>
       <ul class="product-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => product(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the shopping-list notepad (grammar) ---------- */
  function notepad(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return shelf("notepad", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="list">${G.steps.map((s, i) => `<li class="item">
          <span class="tick" aria-hidden="true">${i + 1}</span>
          <div class="item-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="item-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="item-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="item-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div>
          <div class="item-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the order counter (builder) ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return shelf("counter", "", "Snack counter", "Quầy đồ ăn",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="counter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="counter-out"><img src="${pic}" alt="">
         <div class="counter-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="counter-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-counter="${esc(L.id)}"`);
  }

  /* ---------- story, reading, chant, song, size order, food sort ---------- */
  function storyBlock(st) {
    return shelf("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><figure><span class="panel-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return shelf("recipe", "", R.title, R.titleVi,
      `<p class="how">A recipe poem. Tap each verse to hear it.${vi("Một bài thơ công thức. Chạm vào từng khổ để nghe.")}</p>
       <ol class="recipe-card">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-verse")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  function chant(T) {
    return shelf("chant", "", T.title, T.titleVi,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div class="chant-lines">${T.lines.map(([en, v]) => listen(en, v, "say say-chant")).join("")}</div></div>
       <p class="source">${esc(T.source)}</p>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return shelf("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase()), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function sizeOrder(O, L) {
    const done = store.get(`order${L.id}`, {});
    return shelf("order", "", O.title, O.titleVi,
      `<p class="how">Size comes first, then color. Choose the right order.${vi("Kích cỡ đứng trước, rồi đến màu. Chọn thứ tự đúng.")}</p>
       <ol class="order-list">${O.items.map((it, i) => {
         const ok = done[i], full = `${it.before} ${it.right} ${it.after}`;
         const opts = i % 2 ? [it.wrong, it.right] : [it.right, it.wrong];
         return `<li class="order-item${ok ? " is-done" : ""}" data-order="${i}"><img src="${it.image}" alt="">
           <p>${ok ? listen(full, "", "say say-order") : `${esc(nice(it.before))} <span class="gap">_____</span> ${esc(nice(it.after))}`}</p>
           ${ok ? "" : `<div class="order-opts">${opts.map((o) => `<button type="button" data-order-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, ` data-order-board="${esc(L.id)}"`);
  }
  function foodSort(S, L) {
    const put = store.get("sort", {}), n = Object.keys(put).length;
    return shelf("sort", "", S.title, S.titleVi,
      `<p class="how">Tap a food, then tap its group.${vi("Chạm vào một món, rồi chạm vào nhóm của nó.")}</p>
       <div class="sort-foods">${S.foods.map(([f], i) => put[i] == null ? `<button type="button" class="food-chip${sortPick === i ? " is-picked" : ""}" data-sort-food="${i}" aria-pressed="${sortPick === i}">${esc(f)}</button>` : "").join("")}</div>
       <div class="sort-bins">${S.groups.map(([g, gv], k) => `<button type="button" class="bin" data-sort-bin="${k}"><b>${esc(g)}</b><span lang="vi">${esc(gv)}</span>
         <span class="bin-in">${S.foods.map(([f], i) => (put[i] === k ? `<i>${esc(f)}</i>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${sortMsg}</p>
       <p class="got">${n} of ${S.foods.length} sorted <span lang="vi">món đã xếp</span>${n ? ` <button type="button" class="link-btn" data-sort-reset>Start again <span lang="vi">Làm lại</span></button>` : ""}</p>
       <p class="source">${esc(S.source || "")}</p>`, ` data-sort-board="${esc(L.id)}"`);
  }
  let sortPick = null, sortMsg = "";

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return shelf("coupon", "practice", "Coupon quiz", "Phiếu đố vui",
      `<p class="coupon-count">Coupon ${i + 1} of ${list.length} <span lang="vi">Phiếu ${i + 1}/${list.length}</span><span class="coupon-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="coupon-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return shelf("oops", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="aisle-head"><div class="aisle-sign"><span class="aisle-no" aria-hidden="true">${L.id === "7" ? "S" : esc(L.id)}</span><div>
          <p class="aisle-name">${esc(aisleName(L))} <span lang="vi">${esc(aisleVi(L))}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="aisle-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="aisle-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="aisle-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? reading(L.reading) : ""}${L.chant ? chant(L.chant) : ""}${L.song ? song(L.song) : ""}
      ${notepad(L)}${L.builder ? counter(L) : ""}${L.order ? sizeOrder(L.order, L) : ""}${L.sort ? foodSort(L.sort, L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-aisle"><button type="button" data-go="${next}">${next === "review" ? "Go to the checkout" : `Go to ${aisleName(LESSONS[n + 1]).toLowerCase()}`} <span lang="vi">${next === "review" ? "Đến quầy thu ngân" : `Đến ${aisleVi(LESSONS[n + 1]).toLowerCase()}`}</span></button></p>
    </section>`;
  }

  /* ---------- the checkout (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const scanned = () => store.ticked("basket");
  function checkoutQ() { return POOL[store.get("checkAt", 0) % POOL.length]; }
  function checkout() {
    const f = scanned(), full = f.size >= ITEMS.length;
    return `<div class="checkout${full ? " is-full" : ""}" id="checkout">
      <div class="belt-wrap"><ol class="belt-items">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="bi${on ? " is-on" : ""}" style="--k:${i}"><span class="bi-pic">${on ? `<img src="${w.image}" alt="">` : `<span class="bi-q" aria-hidden="true">?</span>`}</span><span class="bi-word">${on ? esc(nice(w.word)) : `<span class="sr">Item ${i + 1}, not scanned yet</span>`}</span></li>`;
        }).join("")}</ol></div>
      <div class="cashier">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="scan-count" aria-live="polite">${BASKET}${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="receipt"><p class="receipt-h">Max’s Supermarket <span lang="vi">Hóa đơn</span></p>
          <ol>${ITEMS.map((w) => `<li><span>${esc(nice(w.word))}</span><span lang="vi">${esc(w.vi)}</span></li>`).join("")}</ol>
          <p class="receipt-total">${ITEMS.length} items · Thank you! <span lang="vi">Cảm ơn em!</span></p>
          <p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-check-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="coupon-card scan-q" data-flow="checkout"><p class="how">${esc(COL.how)}${vi("Trả lời để quét món tiếp theo.")}</p>${question(checkoutQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="aisle-head is-till"><div class="aisle-sign"><div><h2 id="h-review">Checkout${vi("Quầy thu ngân")}</h2><p class="aisle-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${shelf("scan", "", "Scan the basket", "Quét giỏ hàng", checkout())}
      ${shelf("recap", "", "One line from every aisle", "Mỗi dãy hàng một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card t-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${s.reply ? listen(s.reply, s.replyVi, "say say-reply") : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="shelf again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the help desk (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Help desk${vi("Quầy câu hỏi")}</h2>
      <label>Aisle <span lang="vi">Dãy</span> <select id="bankFilter">${[["all", "All aisles"], ...LESSONS.map((L) => [L.id, `${aisleName(L)}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="coupon-card">${question(q)}</li>`).join("")}</ol></section>`;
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c98a00", cool: C.accent4, good: C.accent2, bad: "#c62828", display: "Coiny", read: "Quicksand" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the shopping-list deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="pad t-${hue(Math.max(0, LESSONS.indexOf(L)))}" data-dir="${v.dir || ""}">
      <header class="pad-top"><p>${L.id ? esc(aisleName(L)) : ""}: ${esc(nice(L.title || ""))}</p><button type="button" class="pad-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="pad-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="pad-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="pad-text">${sl.top ? `<p class="pad-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="pad-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="pad-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="pad-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="pad-ticks" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Shopping list" });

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
    if (kind === "checkout") {
      if (ok) {
        const f = scanned(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("basket", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (scanned().size >= ITEMS.length) { $("#checkout").outerHTML = checkout(); return; }
          const li = document.querySelectorAll(".bi")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".bi-pic").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".bi-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".scan-count"); if (cnt) cnt.innerHTML = `${BASKET}${esc(K.fill(COL.board, { n: scanned().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: scanned().size, total: ITEMS.length }))}`;
        }
      }
      store.set("checkAt", store.get("checkAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-check-next>${ok ? "Next item" : "Try another"} <span lang="vi">Món tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next coupon" : "Start again"} <span lang="vi">${at + 1 < n ? "Phiếu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".product");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-in");
    const st = li.querySelector(".tag-state"); if (st) st.innerHTML = `${BASKET}In the basket`;
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const SORT_L = LESSONS.find((L) => L.sort), ORDER_L = LESSONS.find((L) => L.order), SONG_L = LESSONS.find((L) => L.song);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-counter]").outerHTML = counter(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".coupon").outerHTML = practice(L); return; }
    if (d.checkNext != null || d.checkReset != null) { if (d.checkReset != null) { store.set("basket", []); store.set("checkAt", 0); } $("#checkout").outerHTML = checkout(); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = SONG_L.song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.orderPick != null) {
      const li = t.closest("[data-order]"), i = +li.dataset.order, O = ORDER_L.order, it = O.items[i];
      if (t.dataset.orderPick === it.right) { const key = `order${ORDER_L.id}`, done = store.get(key, {}); done[i] = true; store.set(key, done); autoSay(K.plain(`${it.before} ${it.right} ${it.after}`)); reboard("[data-order-board]", sizeOrder(O, ORDER_L)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.sortFood != null) { sortPick = +d.sortFood; sortMsg = ""; reboard("[data-sort-board]", foodSort(SORT_L.sort, SORT_L)); return; }
    if (d.sortBin != null) {
      const S = SORT_L.sort;
      if (sortPick == null) { sortMsg = `Tap a food first.${vi("Chạm vào một món trước nhé.")}`; }
      else if (S.foods[sortPick][1] === +d.sortBin) { const put = store.get("sort", {}); put[sortPick] = +d.sortBin; store.set("sort", put); sortMsg = `Yes! ${esc(S.foods[sortPick][0])}: ${esc(S.groups[+d.sortBin][0])}.${vi("Đúng rồi!")}`; autoSay(`${S.foods[sortPick][0]}. ${S.groups[+d.sortBin][0]}.`); sortPick = null; }
      else { sortMsg = `Not that group. Try again.${vi("Chưa đúng nhóm. Thử lại nhé.")}`; }
      reboard("[data-sort-board]", foodSort(S, SORT_L)); return;
    }
    if (d.sortReset != null) { store.set("sort", {}); sortPick = null; sortMsg = ""; reboard("[data-sort-board]", foodSort(SORT_L.sort, SORT_L)); }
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
