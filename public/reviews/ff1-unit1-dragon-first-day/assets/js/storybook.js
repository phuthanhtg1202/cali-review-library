/* Dragon First Day: this unit's own design (Family and Friends 1 Unit 1 "What's this?").
   An illuminated fairy-tale storybook on midnight velvet. The menu is a row of six illuminated chapter initials (I to VI) whose
   gold leaf rises as the words are heard, with a ruby silk ribbon under the open chapter. Each lesson is a vellum page with a
   gilded double border: words sit in arched storybook windows, open on an illuminated capital and get Ember's gold scale stamp once heard, grammar is written on
   unrolled scrolls, the signature is the magic question (a thing sleeps under a velvet cloth, the child taps a or an, and gold
   sparkles lift the cloth), and the big review fills Ember's magic pencil case with ten school things.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const JEWELS = ["amethyst", "ruby", "sapphire", "jade", "gold", "rose"];
  const jewel = (i) => JEWELS[i % JEWELS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SEAL = '<svg class="seal" viewBox="0 0 40 40" aria-hidden="true"><path class="seal-wax" d="M20 3c9 0 15 6 15 14 0 10-8 17-15 20C13 34 5 27 5 17 5 9 11 3 20 3z"/><path class="seal-mark" d="M11 15c5-4 13-4 18 0M12 22c4-3 12-3 16 0M14 29c3-2 9-2 12 0"/></svg>';
  const FLAME = '<svg class="flame" viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1c1 5 7 8 7 15a7 7 0 0 1-14 0c0-4 2-6 3-8 0 3 1 4 2 5 0-5 1-8 2-12z"/></svg>';
  const TICK = '<svg class="mark is-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the general structure's numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-n" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a panel of the page: a heading that opens with a little illuminated capital */
  const panel = (cls, land, title, titleVi, body, extra = "") => {
    const t = nice(title);
    return `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span class="cap" aria-hidden="true">${esc(t.charAt(0))}</span><span class="sr">${esc(t.charAt(0))}</span>${esc(t.slice(1))}${vi(titleVi)}</h3>${body}</section>`;
  };

  /* ---------- landing: the storybook's cover ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 1</span></p>
        <h1 class="landing-title"><span class="landing-cap" aria-hidden="true">D</span><span class="sr">D</span>ragon <span class="landing-second">First Day</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở sách truyện ra nào</span></button>
      </div>`;
  }

  /* ---------- the chapter initials: gold leaf rises as the words are heard ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const caps = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="initial j-${jewel(i)}${lit >= 1 ? " is-gilt" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Chapter ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="initial-gold" aria-hidden="true"></span>
        <span class="initial-num" aria-hidden="true">${ROMAN[i]}</span><span class="initial-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Magic pencil case", "Hộp bút thần"], ["bank", "Riddle scroll", "Cuộn câu đố"], ["games", "Dragon games", "Trò chơi của rồng"]]
      .map(([v, t, tv]) => `<li><button type="button" class="chapter-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="initials" aria-label="Chapters">${caps}</ol><ol class="extras" aria-label="More">${extra}</ol>`;
  }

  /* ---------- words: arched storybook windows, an illuminated capital, Ember's gold scale stamp once heard ---------- */
  function miniature(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="mini${heard ? " is-heard" : ""}${w.word.length > 12 ? " is-long" : ""}">
      <button type="button" class="mini-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="mini-arch"><img src="${w.image}" alt="" loading="lazy"></span>${SEAL}
        <span class="mini-word"><span class="mini-cap" aria-hidden="true">${esc(nice(w.word).charAt(0))}</span><span class="sr">${esc(nice(w.word).charAt(0))}</span>${esc(nice(w.word).slice(1))}</span><span class="mini-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="mini-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("words", "vocab", "Words of the chapter", "Từ mới của chương",
      `<p class="how">Tap a picture to hear the word. A heard word gets Ember’s gold scale.${vi("Chạm vào hình để nghe từ. Từ đã nghe sẽ được Ember đóng dấu vảy vàng.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="minis" style="--cols:${L.cols || 3}">${L.words.map((w) => miniature(w, L)).join("")}</ul>`);
  }

  /* ---------- grammar: unrolled scrolls ---------- */
  function scrolls(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("scrolls", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="scroll-row">${G.steps.map((s, i) => `<li class="scroll">
          <p class="scroll-step"><span class="scroll-no" aria-hidden="true">${ROMAN[i]}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="scroll-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="scroll-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="scroll-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="scroll-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Page by page <span lang="vi">Xem từng trang</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the magic question (builder): a thing under a velvet cloth, a or an, then the answer in gold ---------- */
  const magic = {};
  function magicQuestion(L) {
    const B = L.builder, st = magic[L.id] || (magic[L.id] = { pick: 0, art: null, miss: [] }), r = K.row(B, [st.pick]) || B.rows[0];
    const opt = B.pickers[0].options[st.pick], right = r.tag, open = st.art === right;
    return panel("magic", "", "The magic question", "Câu hỏi thần kì",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="magic-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="cloths">${B.pickers[0].options.map((o, j) => `<button type="button" class="cloth-btn" data-magic="${esc(L.id)}" data-opt="${j}" aria-pressed="${st.pick === j}" aria-label="Thing ${j + 1}"><span class="cloth-num" aria-hidden="true">${j + 1}</span></button>`).join("")}</div></div>
       <div class="magic-stage${open ? " is-open" : ""}">
         <div class="pedestal" aria-hidden="true"><img src="${r.image || opt.image}" alt=""><span class="velvet"></span><span class="sparks"></span></div>
         <div class="magic-side">
           <button type="button" class="magic-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           <div class="aoran" role="group" aria-label="a or an?"><p class="pick-label">a or an? <span lang="vi">a hay an?</span> <span class="hint-word">(${esc(nice(opt.label))})</span></p>
             ${["a", "an"].map((v) => `<button type="button" class="art-btn" data-art="${v}" data-magic-art="${esc(L.id)}" aria-pressed="${st.art === v}"${open || st.miss.includes(v) ? " disabled" : ""}${st.miss.includes(v) ? ' data-state="wrong"' : ""}>${v}</button>`).join("")}</div>
           <p class="magic-say" aria-live="polite">${open ? "" : st.miss.length ? `Not this one. Say the word again: ${esc(nice(opt.label))}.${vi("Chưa đúng. Đọc lại từ đó nhé.")}` : ""}</p>
           ${open ? `<button type="button" class="magic-line is-answer" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi)}</button>` : ""}
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-magic-board="${esc(L.id)}"`);
  }

  /* ---------- story: storybook pages ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="page-pic"><figure><span class="page-no" aria-hidden="true">${ROMAN[i]}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- the song (Lesson 3): the book's song by title, words to catch, our own action lines ---------- */
  const caught = new Set(store.get("caught", []));
  function songBlock(S, L) {
    const W = L.words;
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
       <p class="sub-h">Catch the words: tap a picture when you hear it in the song.${vi("Bắt từ: nghe thấy từ nào trong bài hát thì chạm vào hình đó.")}</p>
       <ul class="catch">${S.listenFor.map((word) => { const w = W.find((x) => x.word === word) || {}; return `<li><button type="button" class="catch-btn${caught.has(word) ? " is-caught" : ""}" data-catch="${esc(word)}" aria-pressed="${caught.has(word)}"><img src="${w.image}" alt=""><b>${esc(word)}</b>${caught.has(word) ? TICK : ""}</button></li>`; }).join("")}</ul>
       <p class="got">${caught.size} of ${S.listenFor.length} words caught <span lang="vi">từ đã bắt được</span>${caught.size ? ` <button type="button" class="link-btn" data-catch-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p>
       <p class="sub-h">After the song: do the actions!${vi("Sau bài hát: làm động tác nào!")}</p>
       ${S.actionsImage ? `<img class="song-pic" src="${S.actionsImage}" alt="" loading="lazy">` : ""}
       <ol class="actions">${S.actions.map(([en, v, im]) => `<li><img src="${pic(im)}" alt="">${listen(en, v)}</li>`).join("")}</ol>
       <p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`, " data-song-board");
  }

  /* ---------- the chant (Lesson 4): four illuminated letters, our own chant ---------- */
  function chantBlock(T, L) {
    return panel("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img class="chant-pic" src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <ol class="letters">${T.lines.map(([en, v, word]) => { const w = L.words.find((x) => x.word === word) || {}, big = w.letter || en.charAt(0); return `<li class="letter-row">
          <span class="illum" aria-hidden="true">${esc(big)}<small>${esc(big.toLowerCase())}</small></span>
          <img src="${w.image}" alt="">${listen(en, v)}</li>`; }).join("")}</ol>
        <p class="source">${esc(T.note)}${vi(T.noteVi)}</p></div></div>`);
  }

  /* ---------- the reading (Lesson 5): Emma's text, then colour each thing ---------- */
  const painted = store.get("painted", {});
  function readingBlock(R) {
    const done = R.match.filter((m, i) => painted[i] === m[2]).length;
    return panel("reading", "", R.title, R.titleVi,
      `<div class="read-in"><img class="read-pic" src="${R.image}" alt="Emma" loading="lazy"><div class="read-text">
        ${R.paras.map((p) => listen(p.en, p.vi, "say say-para")).join("")}
        <p class="source">${esc(R.source)}</p></div></div>
       <h4 class="sub-h">What colour is it? Tap the right paint.${vi("Nó màu gì? Chạm vào đúng màu sơn.")}</h4>
       <ol class="paint">${R.match.map(([thing, im, col, proof], i) => { const ok = painted[i] === col, miss = painted[`m${i}`] || [];
         return `<li class="paint-row${ok ? " is-done" : ""}"><img src="${pic(im)}" alt=""><b>${esc(thing)}</b>
           <span class="pots" role="group" aria-label="${esc(thing)}: what colour?">${R.colours.map(([c, cv, hex]) => `<button type="button" class="pot${ok && c === col ? " is-right" : ""}" style="--pot:${hex}" data-paint="${i}" data-col="${esc(c)}"${ok || miss.includes(c) ? " disabled" : ""}${miss.includes(c) ? ' data-state="wrong"' : ""}><span class="pot-dot" aria-hidden="true"></span>${esc(c)}<span lang="vi">${esc(cv)}</span></button>`).join("")}</span>
           ${ok ? `<p class="paint-proof">“${esc(nice(proof))}”</p>` : ""}</li>`; }).join("")}</ol>
       <p class="got">${done} of ${R.match.length} coloured <span lang="vi">đã tô màu</span>${done ? ` <button type="button" class="link-btn" data-paint-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, " data-read-board");
  }

  /* ---------- the listening (Lesson 6): hear the line first, then tap the picture ---------- */
  const heardPick = store.get("bagPick", {});
  function listeningBlock(F) {
    return panel("listening", "", F.title, F.titleVi,
      `<div class="listen-top"><img src="${F.image}" alt="" loading="lazy"><p class="how">${esc(F.how)}${vi(F.howVi)}</p></div>
       <ol class="listen-row">${F.items.map((it, i) => { const ok = heardPick[i] === it.answer, miss = heardPick[`m${i}`] || [];
         return `<li class="listen-item${ok ? " is-done" : ""}"><button type="button" class="hear-btn" data-say="${esc(K.plain(it.say))}">${EAR}<span>Hear ${i + 1} <span lang="vi">Nghe</span></span></button>
           <span class="listen-opts">${it.options.map((o) => `<button type="button" class="listen-opt${ok && o === it.answer ? " is-right" : ""}" data-hear="${i}" data-opt="${esc(o)}" aria-label="${esc(o.replace("-", " "))}"${ok || miss.includes(o) ? " disabled" : ""}${miss.includes(o) ? ' data-state="wrong"' : ""}><img src="${pic(o)}" alt=""></button>`).join("")}</span>
           ${ok ? `<p class="listen-line">${esc(nice(it.say))}</p>` : ""}</li>`; }).join("")}</ol>
       ${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-listen-board");
  }

  /* ---------- the writing (Lesson 6): tap each word to count it, then pick the number ---------- */
  const counted = store.get("counted", {}), taps = {};
  function writingBlock(Wr) {
    return panel("writing", "", Wr.title, Wr.titleVi,
      `<p class="how">${esc(Wr.how)}${vi(Wr.howVi)}</p>
       <ol class="count-row">${Wr.items.map((s, i) => { const words = nice(s).split(" "), n = taps[i] || 0, ok = counted[i] === words.length, miss = counted[`m${i}`] || [];
         return `<li class="count-item${ok ? " is-done" : ""}"><p class="count-sent">${words.map((x, k) => `<button type="button" class="cw${k < n || ok ? " is-on" : ""}" data-cw="${i}" data-k="${k}">${k < n || ok ? `<i aria-hidden="true">${k + 1}</i>` : ""}${esc(x)}</button>`).join("")}</p>
           <span class="count-opts" role="group" aria-label="How many words?">${[2, 3, 4, 5].map((v) => `<button type="button" class="count-btn${ok && v === words.length ? " is-right" : ""}" data-count="${i}" data-v="${v}"${ok || miss.includes(v) ? " disabled" : ""}${miss.includes(v) ? ' data-state="wrong"' : ""}>${v}</button>`).join("")}</span>
           ${ok ? `<p class="count-say">${words.length} words <span lang="vi">${words.length} từ</span></p>` : ""}</li>`; }).join("")}</ol>`, " data-count-board");
  }
  function speak(S) {
    return panel("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Put a thing in your bag. Your friend asks, you answer.${vi("Cho một đồ vật vào cặp. Bạn hỏi, em trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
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
    return panel("quiz", "practice", "Dragon riddles", "Câu đố của rồng",
      `<p class="quiz-count">Riddle ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-flames" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${FLAME}</i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson j-${jewel(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="chapter-head"><span class="chapter-cap" aria-hidden="true">${ROMAN[n]}</span><div>
          <p class="chapter-kicker">Chapter ${ROMAN[n]} <span lang="vi">Chương ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="chapter-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="chapter-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="leaves">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.song ? songBlock(L.song, L) : ""}${L.chant ? chantBlock(L.chant, L) : ""}
      ${L.reading ? readingBlock(L.reading) : ""}${L.listening ? listeningBlock(L.listening) : ""}
      ${scrolls(L)}${L.builder ? magicQuestion(L) : ""}${L.writing ? writingBlock(L.writing) : ""}
      ${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="turn-page"><button type="button" data-go="${next}">${next === "review" ? "Fill the magic pencil case" : `Turn the page: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Làm đầy hộp bút thần" : "Lật sang chương sau"}</span></button></p>
    </section>`;
  }

  /* ---------- the magic pencil case (the big review): ten things fly in, one per right answer ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packed = () => store.ticked("pcase");
  function caseQ() { return POOL[store.get("pcaseAt", 0) % POOL.length]; }
  let cheer = false;
  const slot = (w, i, on) => `<li class="slot${on ? " is-in" : ""}">${on ? `<img src="${w.image}" alt=""><span class="slot-word">${esc(nice(w.word))}</span>` : `<span class="slot-shape" aria-hidden="true"></span><span class="sr">Slot ${i + 1}, still empty</span>`}</li>`;
  function pencilCase() {
    const f = packed(), full = f.size >= ITEMS.length;
    return `<div class="case-box${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="pcase">
      <div class="case"><span class="case-zip" aria-hidden="true"></span><ol class="slots">${ITEMS.map((w, i) => slot(w, i, f.has(String(i)))).join("")}</ol></div>
      <div class="case-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="case-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="case-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-case-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card case-q" data-flow="case"><p class="how">${esc(COL.how)}</p>${question(caseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="chapter-head is-end"><span class="chapter-cap" aria-hidden="true">★</span><div><p class="chapter-kicker">The last chapter <span lang="vi">Chương cuối</span></p><h2 id="h-review">The magic pencil case${vi("Hộp bút thần")}</h2><p class="chapter-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      <div class="leaves">
      ${panel("case-panel", "", "Pack Ember’s pencil case", "Xếp đồ vào hộp bút của Ember", pencilCase())}
      ${panel("recap", "", "One line from every chapter", "Mỗi chương một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card j-${jewel(i)}"><h4><span class="recap-no">${ROMAN[i]}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
      </div>
    </section>`;
  }

  /* ---------- the riddle scroll (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Riddle scroll${vi("Cuộn câu đố")}</h2>
      <label>Chapter <span lang="vi">Chương</span> <select id="bankFilter">${[["all", "All chapters"], ...LESSONS.map((L, i) => [L.id, `Chapter ${ROMAN[i]}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Dragon games${vi("Trò chơi ôn tập của rồng")}</h2><div id="gamesHost"></div></section>`;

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
    cheer = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.velvet, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b88a1e", cool: C.accent4, good: "#2f7d4f", bad: C.accent2, display: "Philosopher", read: "Alegreya Sans" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the storybook deck (grammar slides): a vellum page, the new piece in gold leaf, little flames for progress ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, n = Math.max(0, LESSONS.indexOf(L));
    const top = nice(sl.top || "");
    return `<div class="deck j-${jewel(n)}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Chapter ${ROMAN[n]}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${top ? `<p class="deck-head"><span class="cap" aria-hidden="true">${esc(top.charAt(0))}</span><span class="sr">${esc(top.charAt(0))}</span>${esc(top.slice(1))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Turn"} <span lang="vi">${v.last ? "Xong" : "Lật trang"}</span></button></nav>
      <ol class="flames" aria-label="Page ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Page ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${FLAME}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Storybook grammar pages" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = given(qbox, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(qbox.dataset.tries || 0) + 1;
    qbox.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    qbox.dataset.done = ok ? "right" : "shown";
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "case") {
      if (ok) {
        const f = packed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("pcase", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (packed().size >= ITEMS.length) { cheer = true; $("#pcase").outerHTML = pencilCase(); return; }
          const s = document.querySelectorAll(".slot")[k];
          if (s) { s.classList.add("is-in", "just-in"); s.innerHTML = `<img src="${ITEMS[k].image}" alt=""><span class="slot-word">${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".case-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: packed().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: packed().size, total: ITEMS.length }))}`;
        }
      }
      store.set("pcaseAt", store.get("pcaseAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-case-next>${ok ? "Next riddle" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next riddle" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".mini");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-sealed");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.magic) { magic[d.magic] = { pick: +d.opt, art: null, miss: [] }; reboard(`[data-magic-board="${d.magic}"]`, magicQuestion(K.lesson(d.magic))); const b = $(`[data-magic="${d.magic}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.magicArt) {
      const L = K.lesson(d.magicArt), st = magic[L.id], r = K.row(L.builder, [st.pick]);
      if (d.art === r.tag) { st.art = d.art; autoSay(K.plain(K.sentence(r.a))); } else st.miss.push(d.art);
      reboard(`[data-magic-board="${L.id}"]`, magicQuestion(L)); const b = $(`[data-magic-board="${L.id}"] ${d.art === r.tag ? ".is-answer" : ".art-btn:not([disabled])"}`); if (b) b.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.caseNext != null || d.caseReset != null) { if (d.caseReset != null) { store.set("pcase", []); store.set("pcaseAt", 0); } cheer = false; $("#pcase").outerHTML = pencilCase(); return; }
    if (d.catch) { if (caught.has(d.catch)) caught.delete(d.catch); else caught.add(d.catch); store.set("caught", [...caught]); const L = lessonWith("song"); reboard("[data-song-board]", songBlock(L.song, L)); const b = $(`[data-catch="${d.catch}"]`); if (b) b.focus(); return; }
    if (d.catchReset != null) { caught.clear(); store.set("caught", []); const L = lessonWith("song"); reboard("[data-song-board]", songBlock(L.song, L)); return; }
    if (d.paint != null) {
      const R = lessonWith("reading").reading, i = +d.paint, it = R.match[i];
      if (d.col === it[2]) { painted[i] = d.col; autoSay(K.plain(it[3])); } else { painted[`m${i}`] = [...(painted[`m${i}`] || []), d.col]; }
      store.set("painted", painted); reboard("[data-read-board]", readingBlock(R)); return;
    }
    if (d.paintReset != null) { Object.keys(painted).forEach((k) => delete painted[k]); store.set("painted", painted); reboard("[data-read-board]", readingBlock(lessonWith("reading").reading)); return; }
    if (d.hear != null) {
      const F = lessonWith("listening").listening, i = +d.hear, it = F.items[i];
      if (d.opt === it.answer) { heardPick[i] = d.opt; autoSay(K.plain(it.say)); } else { heardPick[`m${i}`] = [...(heardPick[`m${i}`] || []), d.opt]; }
      store.set("bagPick", heardPick); reboard("[data-listen-board]", listeningBlock(F)); return;
    }
    if (d.cw != null) { const i = +d.cw; taps[i] = Math.max(taps[i] || 0, +d.k + 1); K.say(String(taps[i])); reboard("[data-count-board]", writingBlock(lessonWith("writing").writing)); return; }
    if (d.count != null) {
      const Wr = lessonWith("writing").writing, i = +d.count, n = nice(Wr.items[i]).split(" ").length;
      if (+d.v === n) { counted[i] = n; autoSay(`${n} words`); } else counted[`m${i}`] = [...(counted[`m${i}`] || []), +d.v];
      store.set("counted", counted); reboard("[data-count-board]", writingBlock(Wr));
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
