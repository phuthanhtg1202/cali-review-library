/* Cave of Clues: this unit's own design.
   The cave from the story on a stormy night. A climbing rope with eight knots is the lesson menu (each knot's lamp
   fills with torchlight as its words are heard); every word is a clue card that waits in the dark until a tap swings
   the torch beam over it; grammar steps are carved stones on a timeline (1st, then 2nd); and the big review lights
   twelve carved symbols on the lid of the ancient chest until it opens.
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
  const TORCH = '<svg class="torch" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-2 7H9z"/><path d="M9 10h6v10a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20z"/><path d="M12 13v3"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as carved chips; slot words (verb, subject, past participle …) are drawn as empty sockets */
  const SLOT = /^(verb|subject|noun|adjective|place|time|price|topic|idea|fact|past participle|had \+ past participle|simple past|later thing \(simple past\)|earlier thing \(had \+ past participle\)|…|\.\.\.)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => { const t = nice(c.trim()); return `<span class="fchip${SLOT.test(t.replace(/[?.!,]+$/, "")) ? " slot" : ""}">${esc(t)}</span>`; }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the chalk arrows under the general structure: [from, to, why in Vietnamese, why in English, kind]; a "fix" row crosses out the mistake */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a chamber section: a rock ledge with a chalk heading */
  const ledge = (cls, land, title, titleVi, body, extra = "") => `<section class="ledge ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="ledge-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Family and Friends 6 · Unit 8 · It’s a mystery! <span lang="vi">Điều bí ẩn</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${TORCH}<span>${esc(H.start)} <span lang="vi">Bật đèn pin</span></span></button>
      </div>`;
  }

  /* ---------- the climbing rope (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const knots = LESSONS.map((L) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="knot${lit >= 1 ? " is-lit" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Chamber ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="knot-lamp" aria-hidden="true"><span class="knot-no">${esc(L.id)}</span></span>
        <span class="knot-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "The chest", "Chiếc rương", "chest"], ["bank", "Clue box", "Hộp câu hỏi", "box"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li class="is-extra"><button type="button" class="knot-tag tag-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="rope" aria-label="Cave chambers">${knots}${extra}</ol>`;
  }

  /* ---------- clue cards (vocabulary) ---------- */
  const SPOT = ["30% 35%", "65% 40%", "45% 60%", "55% 30%", "35% 55%", "60% 60%", "40% 40%", "50% 50%"];
  function clue(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="clue${done ? " is-lit" : ""}${w.scene ? " is-scene" : ""}" style="--spot:${SPOT[i % SPOT.length]}">
      <button type="button" class="clue-in" data-clue="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and shine the torch">
        <span class="clue-pic"><img src="${w.image}" alt="" loading="lazy"><span class="clue-no" aria-hidden="true">Clue ${esc(L.id)}.${i + 1}</span></span>
        <span class="clue-word">${esc(nice(w.word))}</span><span class="clue-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="clue-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.words.every((w) => w.scene);
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return ledge("clues", "vocab", talk ? "Phrase clues" : "Word clues", talk ? "Manh mối: mẫu câu" : "Manh mối: từ vựng",
      `<p class="how">Tap a clue to hear it. The torch lights up every clue you hear.${vi("Chạm vào manh mối để nghe. Đèn pin sẽ soi sáng mỗi manh mối em đã nghe.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} clues lit <span lang="vi">manh mối đã sáng</span></p>
       <ul class="clue-grid" style="--cols:${cols}">${L.words.map((w, i) => clue(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the timeline stones (grammar) ---------- */
  function stones(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return ledge("stones", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="stone-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="stone">
          <span class="stone-no" aria-hidden="true">${i + 1}</span>
          <div class="stone-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="stone-body">
          <p class="stone-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="stone-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="stone-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${TORCH}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- first and then (the builder): two stones on the timeline ---------- */
  const picks = {};
  function timeline(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || ((B.pickers[0].options[p[0]] || {}).image || "");
    const [first, later] = B.pickers;
    const keys = (pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`;
    return ledge("line", "", "First and then", "Trước và sau",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="line-pick">${keys(first, 0)}${keys(later, 1)}</div>
       <ol class="line-track" aria-label="Timeline"><li class="lt-stone is-first">${pic ? `<img src="${pic}" alt="">` : ""}<b>1st</b><span>${esc(nice(first.options[p[0]].label))}</span></li>
         <li class="lt-arrow" aria-hidden="true">→</li><li class="lt-stone is-then"><b>2nd</b><span>${esc(nice(later.options[p[1]].label))}</span></li></ol>
       <div class="line-out">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="line-say" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-line="${esc(L.id)}"`);
  }

  /* ---------- the story on the cave wall, the interview, the advert, the leaflet, the song, the quiz ---------- */
  function storyBlock(st) {
    return ledge("wall", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="paintings">${st.panels.map((p, i) => `<li class="painting"><figure><span class="painting-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function interview(R) {
    const sorted = store.get("sorted", {});
    return ledge("notebook", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="qa">${R.parts.map((p) => `<li><img src="${p.image}" alt="" loading="lazy"><div><h4>Q: ${esc(nice(p.name))}${vi(p.nameVi)}</h4>${listen(`A: ${p.en}`, p.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="sort-h">Evidence or an idea? <span lang="vi">Bằng chứng hay phỏng đoán?</span></h4>
       <p class="how">Read each sentence. Is it something we know, or only an idea?${vi("Đọc từng câu. Đó là điều chắc chắn hay chỉ là phỏng đoán?")}</p>
       <ol class="sort">${R.facts.map((f, k) => {
         const got = sorted[k];
         return `<li class="sort-row${got ? " is-done" : ""}"><p>${esc(nice(f.en))}${vi(f.vi)}</p>
           ${got ? `<p class="sort-tag t-${f.answer}">${f.answer === "know" ? "We know: evidence" : "Maybe: an idea"} <span lang="vi">${f.answer === "know" ? "Chắc chắn: bằng chứng" : "Có lẽ: phỏng đoán"}</span></p>`
             : `<div class="sort-keys"><button type="button" class="chip-btn" data-sort="${k}" data-v="know">We know <span lang="vi">Chắc chắn</span></button><button type="button" class="chip-btn" data-sort="${k}" data-v="maybe">Maybe <span lang="vi">Có lẽ</span></button></div>`}</li>`;
       }).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`, ' id="interview"');
  }
  function advert(Li) {
    const open = store.get("advertOpen", false);
    return ledge("advert", "", Li.title, Li.titleVi,
      `<div class="ad-card"><img src="${Li.image}" alt="${esc(Li.alt || "")}" loading="lazy">
        <div><p class="how">${esc(Li.listen)}${vi(Li.listenVi)}</p>
          <button type="button" class="btn btn-main" data-say="${esc(K.plain(Li.script))}">${EAR}<span>Play the advert <span lang="vi">Nghe quảng cáo</span></span></button>
          ${open ? `<dl class="ad-facts">${Li.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl>
            <details class="ad-script"><summary>Read the advert <span lang="vi">Đọc lời quảng cáo</span></summary><p>${esc(nice(Li.script))}</p>${vi(Li.scriptVi, "p")}</details>`
            : `<button type="button" class="btn btn-quiet" data-advert>Show the tour details <span lang="vi">Xem thông tin tour</span></button>`}</div></div>
       <p class="source">${esc(Li.source)}</p>`, ' id="advert"');
  }
  function leaflet(Wr) {
    const st = store.get("plan", { place: 0, history: 0, open: 0, price: 0 }), P = Wr.plan;
    const pick = (key, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-keys">${P[key].map(([en], i) => `<button type="button" class="key" data-plan="${key}" data-opt="${i}" aria-pressed="${st[key] === i}"><span>${esc(nice(en))}</span></button>`).join("")}</div></div>`;
    const place = P.place[st.place];
    const mine = [`Visit ${place[0]}!`, `It is thought that people made it ${P.history[st.history][0]}.`, `Open every day from ${P.open[st.open][0]}`.replace(/\.$/, "") + ".", `Tickets cost ${P.price[st.price][0]}.`];
    const S = Wr.story;
    return ledge("leaflet", "", Wr.title, Wr.titleVi,
      `<ol class="lf-parts">${Wr.leaflet.map((p) => `<li><img src="${p.image}" alt="" loading="lazy"><div><p class="lf-label">${esc(p.label)}${vi(p.labelVi)}</p>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="lf-h">Make your own leaflet <span lang="vi">Tự làm tờ rơi</span></h4>
       <div class="lf-make">${pick("place", "Place", "Địa điểm")}${pick("history", "History", "Lịch sử")}${pick("open", "Opening times", "Giờ mở cửa")}${pick("price", "Price", "Giá vé")}</div>
       <div class="lf-mine"><img src="${place[2]}" alt=""><div>${mine.map((s) => listen(s, "", "say say-para")).join("")}</div></div>
       <h4 class="lf-h">${esc(S.title)}: a story from three pictures <span lang="vi">${esc(S.titleVi)}: kể chuyện theo ba bức tranh</span></h4>
       <ol class="lf-story">${S.images.map((src, i) => `<li><img src="${src}" alt="" loading="lazy"><b>${["First,", "Then,", "At last,"][i]}</b></li>`).join("")}</ol>
       <p class="how">Useful words: ${S.useful.map((u) => `<b>${esc(u)}</b>`).join(" · ")}. Write 20 words or more.${vi("Viết từ 20 từ trở lên.")}</p>
       <details class="lf-model"><summary>See a model story <span lang="vi">Xem bài mẫu</span></summary>${S.model.map(([en, v]) => listen(en, v, "say say-para")).join("")}</details>
       <p class="source">${esc(Wr.source)}</p>`, ' id="leaflet"');
  }
  function quiz(list) {
    return ledge("quiz", "", "Unit quiz", "Đố vui cả bài",
      `<p class="how">Say your answer, then tap the card to check.${vi("Nói đáp án rồi chạm vào thẻ để kiểm tra.")}</p>
       <ol class="quiz-list">${list.map(([q, a, v], i) => `<li class="qz"><span class="qz-no">${i + 1}</span><p class="qz-q">${esc(nice(q))}${vi(v)}</p>
         <button type="button" class="btn btn-quiet qz-show" data-quiz="${esc(nice(a))}">Show the answer <span lang="vi">Xem đáp án</span></button></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))];
    const done = store.get("song", {});
    return ledge("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)} Choose the word for each gap, then sing along.${vi("Chọn từ đúng cho mỗi chỗ trống rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         if (!l.answer) return `<li class="song-line is-done"><img src="${l.image}" alt="">${listen(l.line, "", "say say-sing")}</li>`;
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           ${ok ? listen(full, "", "say say-sing") : `<p class="song-text">${esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${opts.map((o) => `<button type="button" class="chip-btn" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return ledge("practice", "practice", "Solve the clue", "Giải manh mối",
      `<p class="ticks-count">Clue ${i + 1} of ${list.length} <span lang="vi">Manh mối ${i + 1}/${list.length}</span><span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function watchOut(o) {
    return ledge("watch", "", o.wrong ? "Watch out!" : "Remember", o.wrong ? "Cẩn thận!" : "Ghi nhớ",
      `<div class="wo">${o.wrong ? `<p class="wo-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="wo-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="wo-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson chamber c-${(n % 4) + 1}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="chamber-head"><span class="ch-no"><small>Chamber</small>${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="ch-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="ch-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? interview(L.reading) : ""}
      ${vocab(L)}${L.listening ? advert(L.listening) : ""}${L.writing ? leaflet(L.writing) : ""}${L.song ? song(L.song) : ""}${L.quiz ? quiz(L.quiz) : ""}
      ${stones(L)}${L.builder ? timeline(L) : ""}${L.oops ? watchOut(L.oops) : ""}${practice(L)}
      <p class="next-chamber"><button type="button" class="btn btn-main" data-go="${next}">${TORCH}<span>${next === "review" ? "Open the ancient chest" : `Chamber ${LESSONS[n + 1].id}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Mở chiếc rương cổ" : `Sang gian hang ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the ancient chest (the big review) ----------
     Twelve symbols are carved on the lid. A right answer lights the next one; when all twelve glow, the picture of the
     open chest takes the place of the closed one (no motion when motion is reduced). */
  const GLYPH = [
    '<circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="4"/>', '<path d="M8 32L20 8l12 24z"/>', '<path d="M20 6v28M6 20h28"/>',
    '<path d="M8 20c4-10 20-10 24 0-4 10-20 10-24 0z"/><circle cx="20" cy="20" r="3"/>', '<path d="M10 10h20v20H10z"/><path d="M10 10l20 20"/>', '<path d="M20 6c8 6 8 22 0 28-8-6-8-22 0-28z"/>',
    '<path d="M6 26c6-12 22-12 28 0"/><path d="M12 26v6m16-6v6"/>', '<path d="M20 6l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z"/>', '<path d="M8 12h24M8 20h24M8 28h24"/>',
    '<path d="M20 6a14 14 0 1 0 0 28 9 9 0 1 1 0-28z"/>', '<path d="M12 8l16 24M28 8L12 32"/>', '<path d="M6 30c8 0 8-20 14-20s6 20 14 20"/>',
  ];
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const litSet = () => store.ticked("chest");
  const chestQ = () => POOL[store.get("chestAt", 0) % POOL.length];
  function chest() {
    const f = litSet(), full = f.size >= ITEMS.length;
    return `<div class="chest${full ? " is-open" : ""}" id="chest"><div class="chest-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="chest-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="chest-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="chest-main"><figure class="chest-fig"><img src="${full ? "assets/img/chest-open.webp" : U.final.stop}" alt="${full ? "The ancient chest, open" : "The ancient chest, closed"}">
        <ol class="glyphs" aria-label="Symbols on the lid: ${f.size} of ${ITEMS.length} lit">${ITEMS.map((w, i) => `<li class="glyph${f.has(String(i)) ? " is-lit" : ""}"><svg viewBox="0 0 40 40" aria-hidden="true">${GLYPH[i % GLYPH.length]}</svg><span class="sr">${f.has(String(i)) ? esc(nice(w.word)) : `Symbol ${i + 1}, still dark`}</span></li>`).join("")}</ol></figure>
      <ol class="found">${ITEMS.map((w, i) => `<li class="find${f.has(String(i)) ? " is-lit" : ""}"><img src="${w.image}" alt=""><span class="find-name">${f.has(String(i)) ? esc(nice(w.word)) : "?"}</span></li>`).join("")}</ol></div>
      ${full ? `<div class="chest-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-chest-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card chest-q" data-flow="chest"><p class="how">${esc(COL.how)}</p>${question(chestQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="chamber-head is-final"><span class="ch-no"><small>Deepest</small>★</span><div><h2 id="h-review">The ancient chest${vi("Chiếc rương cổ")}</h2><p class="ch-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${ledge("chest-ledge", "", "Light the symbols", "Thắp sáng các ký hiệu", chest())}
      ${ledge("recap", "", "One clue from every chamber", "Mỗi gian hang một manh mối", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="ledge again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the clue box (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Clue box${vi("Hộp câu hỏi")}</h2>
      <label>Chamber <span lang="vi">Gian hang</span> <select id="bankFilter">${[["all", "All chambers"], ...LESSONS.map((L) => [L.id, `Chamber ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99313", cool: C.accent2, good: C.accent2, bad: "#b8402a", display: "Saira Stencil One", read: "Roboto Slab" } });
    /* bring the open knot into view along the rope only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .rope"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#page").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the torch slides (grammar slides): a dark rock slab, the torch beam on the picture ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="slab" data-dir="${v.dir || ""}">
      <header class="slab-top"><p>${TORCH}Chamber ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="slab-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="slab-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="slab-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="slab-text">${sl.top ? `<p class="slab-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="d-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="slab-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="slab-knots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Torch slides" });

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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (!b.hasAttribute("data-passage")) b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "chest") {
      if (ok) {
        const f = litSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("chest", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("chestAt", store.get("chestAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-chest-next>${ok ? "Next symbol" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next clue" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function shine(btn) {
    const key = btn.dataset.clue, li = btn.closest(".clue");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.clue) { shine(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-line]").outerHTML = timeline(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.chestNext != null || d.chestReset != null) { if (d.chestReset != null) { store.set("chest", []); store.set("chestAt", 0); } $("#chest").outerHTML = chest(); return; }
    if (d.sort != null) {
      const R = LESSONS.find((x) => x.reading).reading, f = R.facts[+d.sort];
      if (d.v === f.answer) { const s = store.get("sorted", {}); s[d.sort] = true; store.set("sorted", s); autoSay(K.plain(f.en)); $("#interview").outerHTML = interview(R); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.advert != null) { store.set("advertOpen", true); $("#advert").outerHTML = advert(LESSONS.find((x) => x.listening).listening); return; }
    if (d.plan) { const s = store.get("plan", { place: 0, history: 0, open: 0, price: 0 }); s[d.plan] = +d.opt; store.set("plan", s); $("#leaflet").outerHTML = leaflet(LESSONS.find((x) => x.writing).writing); return; }
    if (d.quiz != null) { const li = t.closest(".qz"); li.classList.add("is-open"); t.outerHTML = `<p class="qz-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(d.quiz)}</p>`; K.say(K.plain(d.quiz)); return; }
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
