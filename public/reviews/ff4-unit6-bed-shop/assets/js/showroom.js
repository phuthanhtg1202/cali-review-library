/* Sweet Dreams Bed Shop: this unit's own design.
   A big bed shop at bedtime: a long headboard with one pillow per floor is the lesson menu (a pillow fills with lilac as the
   floor's words are tried), every lesson is a showroom floor, words are product cards with price tags on strings that get a “Tried it!”
   stamp, grammar is printed on mattress law-tags, and the big review is the repair workshop, where each right answer puts
   one part back on Max's old bed until he can sleep in it.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TONES = ["lilac", "brick", "butter", "denim"];
  const tone = (i) => TONES[i % TONES.length];
  const TAG = { do: "brick", feel: "lilac", price: "butter", made: "denim", more: "lilac", most: "brick", good: "lilac", bad: "brick", c: "butter", g: "denim",
    who: "denim", story: "butter", change: "brick", same: "lilac" };
  const FLOOR = ["The bedroom", "The bed department", "Bikes and bakes", "The sound shop", "The storybook corner", "The story stage"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the shop window ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-kicker">${esc(U.meta.course)}</p>
        <h1 class="window-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span class="open-tag" aria-hidden="true">OPEN</span>${esc(H.start)} <span lang="vi">Vào cửa hàng</span></button>
      </div>`;
  }

  /* ---------- the pillow row: one pillow per floor, filled with colour as its words are tried ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const at = current.startsWith("lesson-") ? K.lesson(current.slice(7)) : null;
    const where = at ? `Floor ${at.id} · ${nice(at.title)}` : current === "review" ? "Workshop · Fix Max’s bed" : current === "bank" ? "Help counter · All questions" : "Play corner · Games";
    const floors = LESSONS.map((L) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="pillow${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Floor ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words tried"><span class="pillow-no" aria-hidden="true">${esc(L.id)}</span>
        <span class="pillow-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Workshop", "Xưởng sửa"], ["bank", "Help counter", "Quầy hỏi đáp"], ["games", "Play corner", "Góc trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="blanket" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span> <span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="headboard"><p class="now-sign" aria-live="polite">${esc(where)}</p>
      <ol class="pillow-list" aria-label="Floors">${floors}${extra}</ol></div>`;
  }

  /* ---------- product cards (words) ---------- */
  function product(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || tone(i);
    return `<li class="product t-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="product-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="product-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag"><span class="tag-hole" aria-hidden="true"></span><span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="stamp" aria-hidden="true">Tried it!</span>
      </button>
      ${w.model ? `<button type="button" class="product-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("shelf", "vocab", "Try the words", "Thử từng từ",
      `<p class="how">Tap a card to hear the word. Each word you hear gets a “Tried it!” stamp.${vi("Chạm vào thẻ để nghe. Mỗi từ đã nghe được đóng dấu “Đã thử!”.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} tried <span lang="vi">từ đã thử</span></p>
       <ul class="products" style="--cols:${L.cols || (L.words.length > 8 ? 5 : L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => product(w, L, i)).join("")}</ul>`);
  }

  /* ---------- mattress law-tags (grammar) ---------- */
  function lawTags(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("tags", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="lawtags">${G.steps.map((s, i) => `<li class="lawtag t-${tone(i)}">
          <p class="lawtag-top"><span>Do not remove this tag</span> <span lang="vi">Đừng xé nhãn này</span></p>
          <div class="lawtag-body">
            <p class="lawtag-step">${esc(nice(s.step))}</p>
            <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
            ${(s.arrows || []).length ? `<ol class="arrows">${s.arrows.map(([a, b, why], k) => `<li><span class="arrow-no" aria-hidden="true">${k + 1}</span><span class="from">${esc(nice(a))}</span><span class="to" aria-hidden="true">→</span><span class="into">${esc(nice(b))}</span><span class="why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : ""}
            <p class="lawtag-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="lawtag-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="lawtag-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button>
          </div>
          <span class="lawtag-pics">${(s.images || [s.image]).filter(Boolean).slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</span></li>`).join("")}</ol>`);
  }

  /* ---------- the compare counter (builder) ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return panel("counter", "", "The compare counter", "Quầy so sánh",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="counter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="counter-out"><img src="${pic}" alt="">
         <div class="counter-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="counter-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-counter="${esc(L.id)}"`);
  }

  /* ---------- story, song, signs, sorting, reading, fable ---------- */
  function storyBlock(st) {
    return panel("catalogue", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="pages">${st.panels.map((p, i) => `<li class="page-card"><figure><span class="page-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}${who === "Story" ? " is-story" : ""}">${who === "Story" ? "" : `<b>${esc(who)}</b>`}${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function song(S) {
    const done = store.get("song", {}), opts = ["good", "better", "the best", "bad", "worse", "the worst"];
    return panel("radio", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Pick the word for each day, then sing the line.${vi("Chọn từ cho mỗi ngày rồi hát dòng đó.")}</p>
       <ol class="week">${S.lines.map((l, i) => {
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="day${ok ? " is-done" : ""}" data-song="${i}"><p class="day-name">${esc(l.day)}</p><img src="${l.image}" alt="">
           <p class="day-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}${ok ? vi(l.vi) : ""}</p>
           <div class="day-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function signs(list) {
    return panel("signs", "", "Read the shop signs", "Đọc biển hiệu",
      `<p class="how">Tap a sign to hear it. Find the c that says s and the g that says j.${vi("Chạm vào biển để nghe. Tìm chữ c đọc /s/ và chữ g đọc /dʒ/.")}</p>
       <ul class="sign-row">${list.map((s, i) => `<li class="shop-sign t-${tone(i)}"><img src="${s.image}" alt=""><p class="sign-title">${esc(s.title)}</p>
         ${listen(s.lines.join(" "), s.vi, "say say-sign")}</li>`).join("")}</ul>`);
  }
  let sortPick = null, sortMiss = "";
  function sorter(S) {
    const placed = store.get("sort", {}), left = S.words.map((x, i) => i).filter((i) => placed[i] == null);
    return panel("sorter", "", S.title, S.titleVi,
      `<p class="how">Tap a word, then tap its basket. Look at the letter after c or g.${vi("Chạm vào một từ, rồi chạm vào giỏ đúng. Nhìn chữ cái đứng sau c hoặc g.")}</p>
       <div class="sort-pool" role="group" aria-label="Words to sort">${left.length ? left.map((i) => `<button type="button" class="sort-word" data-sort-word="${i}" aria-pressed="${sortPick === i}">${esc(S.words[i][0])}</button>`).join("")
         : `<p class="sort-done">All sorted!${vi("Phân loại xong rồi!")} <button type="button" class="link-btn" data-sort-reset>Sort again <span lang="vi">Làm lại</span></button></p>`}</div>
       <p class="feedback" aria-live="polite">${sortMiss ? `Not that basket. ${esc(sortMiss)}${vi("Thử giỏ khác nhé.")}` : sortPick != null ? `“${esc(S.words[sortPick][0])}”: which basket?${vi("Giỏ nào?")}` : ""}</p>
       <ul class="baskets">${S.bins.map(([t, tv], b) => `<li><button type="button" class="basket t-${tone(b)}" data-sort-bin="${b}"><span class="basket-name">${esc(t)} <span lang="vi">${esc(tv)}</span></span>
         <span class="basket-in">${S.words.map((x, i) => (placed[i] === b ? `<span>${esc(x[0])}</span>` : "")).join("")}</span></button></li>`).join("")}</ul>`, " data-sorter");
  }
  function reading(R) {
    return panel("storybook", "", R.title, R.titleVi,
      `<p class="how">Read one page at a time. Tap a page to hear it.${vi("Đọc từng trang. Chạm vào trang để nghe.")}</p>
       <ol class="book-pages">${R.paras.map((p, i) => `<li class="book-page"><img src="${p.image}" alt="" loading="lazy"><span class="book-no" aria-hidden="true">${i + 1}</span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  function fable(F) {
    const pick = store.get("moral", null);
    return panel("fable", "", F.title, F.titleVi,
      `<div class="fable-card"><img src="${F.image}" alt="" loading="lazy"><ol class="fable-lines">${F.lines.map(([en, v]) => `<li>${listen(en, v, "say say-fable")}</li>`).join("")}</ol></div>
       <div class="moral"><p class="moral-ask">${esc(F.ask)}${vi(F.askVi)}</p>
         <div class="moral-opts">${F.morals.map(([en, v, ok], i) => `<button type="button" data-moral="${i}"${pick != null ? " disabled" : ""}${pick != null && (ok || pick === i) ? ` data-state="${ok ? "right" : "wrong"}"` : ""}>${esc(nice(en))}${vi(v)}</button>`).join("")}</div>
         <p class="feedback" aria-live="polite">${pick == null ? "" : F.morals[pick][2] ? `Yes! A fable teaches us how to behave.${vi("Đúng rồi! Truyện ngụ ngôn dạy ta cách cư xử.")}` : `Look again: the boy didn’t tell the truth.${vi("Xem lại nhé: cậu bé đã không nói thật.")} <button type="button" class="link-btn" data-moral-reset>Try again <span lang="vi">Thử lại</span></button>`}</p></div>
       <p class="source">${esc(F.source)}</p>`);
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
    return panel("tryout", "practice", "Lie down and try it", "Nằm thử nào",
      `<p class="pillow-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="pillows" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("returns", "", "Returns desk: spot the mistake", "Quầy đổi trả: tìm lỗi sai",
      `<div class="return-slip"><p class="slip-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say slip-right")}<p class="slip-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson tone-${tone(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="floor-head"><div class="floor-sign"><span class="floor-big" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="floor-dept">Floor ${esc(L.id)} · ${esc(FLOOR[n] || "")}</p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="floor-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="floor-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div></header>
      ${L.story && L.id === "1" ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.fable ? fable(L.fable) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.signs ? signs(L.signs) : ""}${L.sort ? sorter(L.sort) : ""}
      ${lawTags(L)}${L.builder ? counter(L) : ""}${L.story && L.id !== "1" ? storyBlock(L.story) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-floor"><button type="button" data-go="${next}">${next === "review" ? "Go to the repair workshop" : `Up to floor ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến xưởng sửa giường" : `Lên tầng ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the repair workshop (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const fixed = () => store.ticked("bed");
  function benchQ() { return POOL[store.get("benchAt", 0) % POOL.length]; }
  /* Max's old wooden bed, one SVG part per collect item, in the order it goes back together */
  const PARTS = [
    '<rect x="62" y="150" width="14" height="40" rx="3"/>', '<rect x="324" y="150" width="14" height="40" rx="3"/>',
    '<rect x="56" y="128" width="288" height="26" rx="6"/>', '<path d="M40 190V58q0-30 30-30q16 0 16 22v140z"/>',
    '<path d="M330 190V98q0-14 14-14h4q14 0 14 14v92z"/>', '<path class="slats" d="M86 128h242"/>',
    '<rect x="84" y="102" width="246" height="28" rx="14"/>', '<path d="M84 112q120-18 246 0v12H84z"/>',
    '<ellipse cx="122" cy="96" rx="32" ry="15"/>', '<path d="M168 100q80-10 162 2v24q-80 10-162 0z"/>',
    '<circle cx="290" cy="86" r="12"/><circle cx="281" cy="76" r="5"/><circle cx="299" cy="76" r="5"/>', '<path d="M378 190v-70M366 120h24l-6-20h-12z"/>',
  ];
  function bedSvg(f) {
    return `<svg class="bed" viewBox="0 0 400 200" role="img" aria-label="${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}">
      ${PARTS.map((d, i) => `<g class="part p-${i}${f.has(String(i)) ? " is-on" : ""}">${d}</g>`).join("")}</svg>`;
  }
  let asleep = false;
  function bench() {
    const f = fixed(), full = f.size >= ITEMS.length;
    return `<div class="bench${full ? " is-full" : ""}${full && asleep ? " is-asleep" : ""}" id="bench">
      <div class="bench-stage"><img class="bench-bg" src="${U.final.stop}" alt="">${bedSvg(f)}${full ? `<p class="zzz" aria-hidden="true">Z z z</p>` : ""}</div>
      <ol class="job-list">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="job${on ? " is-on" : ""}"><span class="job-pic">${on ? `<img src="${w.image}" alt="">` : ""}</span><span class="job-word">${on ? esc(nice(w.word)) : `<span class="sr">Part ${i + 1}, not fixed yet</span>`}</span></li>`;
      }).join("")}</ol>
      <div class="bench-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="bench-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="bench-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-bench-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card bench-q" data-flow="bench"><p class="how">${esc(COL.how)}</p>${question(benchQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="floor-head is-workshop"><div class="floor-sign"><span class="floor-big" aria-hidden="true">W</span><div><p class="floor-dept">The repair workshop</p><h2 id="h-review">Fix Max’s bed${vi("Sửa giường cho Max")}</h2><p class="floor-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${panel("workbench", "", "The workbench", "Bàn sửa chữa", bench())}
      ${panel("receipts", "", "One line from every floor", "Mỗi tầng một câu", `<ol class="receipt-row">${F.summary.map((s, i) => `<li class="receipt t-${tone(i)}"><h4><span class="receipt-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="receipt-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the stories again <span lang="vi">Đọc lại các câu chuyện</span></summary>${LESSONS.filter((L) => L.story).map((L) => storyBlock(L.story)).join("")}</details>
    </section>`;
  }

  /* ---------- the help desk (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Help desk${vi("Quầy hỏi đáp")}</h2>
      <label>Floor <span lang="vi">Tầng</span> <select id="bankFilter">${[["all", "All floors"], ...LESSONS.map((L) => [L.id, `Floor ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play corner${vi("Góc trò chơi")}</h2><div id="gamesHost"></div></section>`;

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
    asleep = false; sortPick = null; sortMiss = "";
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent3, accentEdge: "#c99a1f", cool: C.accent4, good: "#2f7d62", bad: C.accent2, display: "Fraunces", read: "Signika" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the catalogue (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = tone(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="cat t-${c}" data-dir="${v.dir || ""}">
      <header class="cat-top"><p>Floor ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="cat-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cat-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cat-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cat-text">${sl.top ? `<p class="cat-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="cat-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="cat-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="cat-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="cat-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Catalogue" });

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
    if (kind === "bench") {
      if (ok) {
        const f = fixed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("bed", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (fixed().size >= ITEMS.length) { asleep = true; $("#bench").outerHTML = bench(); return; }
          const part = document.querySelectorAll(".bed .part")[k]; if (part) part.classList.add("is-on", "just-on");
          const job = document.querySelectorAll(".job")[k];
          if (job) { job.classList.add("is-on"); job.querySelector(".job-pic").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; job.querySelector(".job-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".bench-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: fixed().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: fixed().size, total: ITEMS.length }))}`;
        }
      }
      store.set("benchAt", store.get("benchAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-bench-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".product");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-tried");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const sortOf = () => K.lesson("4").sort;

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-counter]").outerHTML = counter(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".tryout").outerHTML = practice(L); return; }
    if (d.benchNext != null || d.benchReset != null) { if (d.benchReset != null) { store.set("bed", []); store.set("benchAt", 0); } asleep = false; $("#bench").outerHTML = bench(); return; }
    if (d.sortWord != null) { sortPick = +d.sortWord; sortMiss = ""; t.closest("[data-sorter]").outerHTML = sorter(sortOf()); const b = $(".basket"); if (b) b.focus(); return; }
    if (d.sortBin != null) {
      const S = sortOf(), bin = +d.sortBin;
      if (sortPick != null && S.words[sortPick][1] === bin) {
        const placed = store.get("sort", {}); placed[sortPick] = bin; store.set("sort", placed); autoSay(S.words[sortPick][0]); sortPick = null; sortMiss = "";
      } else if (sortPick != null) sortMiss = `Look at the letter after the ${bin > 1 ? "g" : "c"}.`;
      t.closest("[data-sorter]").outerHTML = sorter(S); const nx = $("[data-sort-word]"); if (nx && !sortMiss) nx.focus(); return;
    }
    if (d.sortReset != null) { store.set("sort", {}); sortPick = null; sortMiss = ""; t.closest("[data-sorter]").outerHTML = sorter(sortOf()); return; }
    if (d.moral != null) { store.set("moral", +d.moral); const F = K.lesson("6").fable; if (F.morals[+d.moral][2]) autoSay(F.morals[+d.moral][0]); t.closest(".fable").outerHTML = fable(F); return; }
    if (d.moralReset != null) { store.set("moral", null); t.closest(".fable").outerHTML = fable(K.lesson("6").fable); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = K.lesson("3").song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const s = store.get("song", {}); s[i] = true; store.set("song", s); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".radio").outerHTML = song(S); }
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
