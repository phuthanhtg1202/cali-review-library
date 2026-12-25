/* The Smoothie Stand: this unit's own design.
   Aunt Sue's little smoothie stand in the park. The lesson menu is an order rail: six paper order slips on wooden pegs,
   each stamped SERVED once every word in that lesson is heard. Words are paper cups that fill with fruit colour from the
   bottom once heard; grammar is a set of recipe cards (ingredients = the general structure, method = the numbered arrows)
   that open the step-by-step slides, drawn as a recipe card on a cutting board with fruit-slice progress. The builders
   are an order pad, the big review fills a blender jar scoop by scoop, and the lid has to go on before it blends.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const FRUIT = ["mango", "berry", "kiwi", "grape", "peach", "lime"];
  const fruit = (i) => FRUIT[((i % FRUIT.length) + FRUIT.length) % FRUIT.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STRAW = '<svg class="straw" viewBox="0 0 40 70" aria-hidden="true"><path d="M8 68L22 18L34 4"/></svg>';
  const SLICE = '<svg class="slice" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as ingredients: + splits chips, → joins question and answer, · offers a choice */
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">or</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<div class="method"><p class="method-h">Method <span lang="vi">Cách làm</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="m-no" aria-hidden="true">${i + 1}</span><span class="m-from">${esc(nice(a))}</span><span class="m-to" aria-hidden="true">→</span><span class="m-into">${esc(nice(b))}</span>
      <span class="m-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the stand opens ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="awning" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở quầy</span></button>
      </div>`;
  }

  /* ---------- the order rail (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const slips = LESSONS.map((L, i) => {
      const n = heardIn(L), done = n >= L.words.length;
      return `<li><button type="button" class="slip f-${fruit(i)}${done ? " is-served" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Order ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard${done ? ", served" : ""}"><span class="peg" aria-hidden="true"></span>
        <span class="slip-no" aria-hidden="true">Order #${esc(L.id)}</span><span class="slip-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="slip-dots" aria-hidden="true">${L.words.map((_, k) => `<i class="${k < n ? "is-on" : ""}"></i>`).join("")}</span>
        ${done ? '<span class="stamp" aria-hidden="true">Served</span>' : ""}</button></li>`;
    }).join("");
    const extra = [["review", "Big blend", "Xay sinh tố lớn"], ["bank", "Order book", "Sổ câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="slip-x" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail-wrap"><ol class="rail" aria-label="Lessons">${slips}${extra}</ol></div>`;
  }

  /* ---------- paper cups (words) ---------- */
  function cup(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="cup f-${fruit(i + LESSONS.indexOf(L))}${heard ? " is-full" : ""}">
      <button type="button" class="cup-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        ${STRAW}<span class="cup-fill" aria-hidden="true"></span>
        <span class="cup-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="cup-word">${esc(nice(w.word))}</span><span class="cup-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="cup-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const long = L.words.some((w) => w.word.split(" ").length > 2);
    return section("cups", "vocab", long ? "On the counter: phrases" : "On the counter: words", long ? "Trên quầy: cụm từ" : "Trên quầy: từ vựng",
      `<p class="how">Tap a cup to hear it. Every cup you hear fills up.${vi("Chạm vào cốc để nghe. Cốc nào đã nghe sẽ đầy lên.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} cups full <span lang="vi">cốc đã đầy</span></p>
       <ul class="cup-row${long ? " is-long" : ""}" style="--cols:${L.cols || 4}">${L.words.map((w, i) => cup(w, L, i)).join("")}</ul>`);
  }

  /* ---------- recipe cards (grammar) ---------- */
  function recipes(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("recipes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="recipe-row">${G.steps.map((s, i) => `<li class="recipe f-${fruit(i + 1)}">
          <div class="recipe-top"><p class="recipe-no">Recipe ${i + 1}</p><p class="recipe-step">${esc(nice(s.step))}</p>
            <div class="recipe-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <div class="recipe-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">${talk ? "Pattern" : "General structure"} <span lang="vi">${talk ? "Mẫu câu" : "Cấu trúc chung"}</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="recipe-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="recipe-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="recipe-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Make it step by step <span lang="vi">Làm từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the order pad (builders) ---------- */
  const picks = {};
  function pad(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || L.stop;
    const two = L.id === "2";
    return section("pad", "", two ? "Order pad: who gets it?" : "Order pad: who or what is it?", two ? "Phiếu gọi món: ai nhận?" : "Phiếu gọi món: ai hay cái gì?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pad-set"><div class="pad-picks">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="pad-ticket"><div class="pad-pic"><img src="${pic}" alt=""></div>
         <div class="pad-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="pad-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="pad-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-pad="${esc(L.id)}"`);
  }

  /* ---------- story, song, sound sorter and texts, reading, helpers, interview ---------- */
  function storyBlock(st) {
    return section("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look at each picture. Tap a line to hear it.${vi("Xem từng bức tranh. Chạm vào câu để nghe.")}</p>
       <ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><div class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 104. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 104.</span></p>`);
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="song-words">${(S.listenFor || []).map((x) => `<span>${esc(nice(x))}</span>`).join("")}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div></div>`);
  }
  const sortState = {};
  function sorter(L) {
    const S = L.sorter, st = sortState[L.id] || (sortState[L.id] = {});
    return section("sorter", "", "Sort the cups: -el or -il?", "Xếp cốc: -el hay -il?",
      `<p class="how">Tap the word to hear it, then put it in the right cup.${vi("Chạm để nghe từ, rồi xếp vào đúng cốc.")}</p>
       <ol class="sort-row">${S.items.map((it, k) => { const got = st[k], [a, b] = it.word.split(it.answer);
         return `<li class="sort-item${got === "ok" ? " is-done" : ""}"><img src="${it.image}" alt="">
           <button type="button" class="sort-word" data-say="${esc(it.word)}">${EAR}<span>${esc(a)}${got === "ok" ? `<mark>${esc(it.answer)}</mark>` : "<i>_ _</i>"}${esc(b)}</span></button>
           ${got === "ok" ? vi(it.vi, "p") : `<div class="sort-opts">${S.options.map((o) => `<button type="button" class="pick" data-sort="${k}" data-v="${o}" data-lesson="${esc(L.id)}"${(st[`miss${k}`] || []).includes(o) ? ' disabled data-state="wrong"' : ""}>-${o}</button>`).join("")}</div>`}</li>`; }).join("")}</ol>`, ` data-sorter="${esc(L.id)}"`);
  }
  function textsBlock(L) {
    return section("texts", "", "Read it aloud", "Đọc to",
      `<p class="how">Read each text aloud. Find the words that end in -el and -il.${vi("Đọc to từng đoạn. Tìm các từ có đuôi -el và -il.")}</p>
       <div class="text-row">${L.texts.map((t) => `<article class="text-card"><img src="${t.image}" alt=""><h4>${esc(nice(t.title))}${vi(t.titleVi)}</h4>
         <button type="button" class="say say-text" data-say="${esc(K.plain(t.en))}">${EAR}<span>${esc(nice(t.en)).replace(/\b(\w+)(el|il)(s?)\b/g, "$1<mark>$2</mark>$3")}${vi(t.vi)}</span></button></article>`).join("")}</div>
       <p class="source">${esc(L.textsSource)} <span lang="vi">${esc(L.textsSourceVi)}</span></p>`);
  }
  function readingBlock(R) {
    return section("reading", "", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="how">${esc(nice(R.topic))}${vi(R.topicVi)}</p>
       <ol class="read-row">${R.paras.map((p, i) => `<li class="read-card${i % 2 ? " is-odd" : ""}"><img src="${p.image}" alt=""><div><p class="read-who">${esc(p.who)}</p>${listen(p.en, p.vi, "say say-read")}</div></li>`).join("")}</ol>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const helpPick = {};
  function helpers(L) {
    const list = L.listen, opts = L.listenOptions;
    return section("helpers", "", "Listen: how do they help?", "Nghe: họ giúp đỡ như thế nào?",
      `<p class="how">Tap the speech to hear it, then pick how this person helps.${vi("Chạm để nghe, rồi chọn người này giúp đỡ như thế nào.")}</p>
       <ol class="help-row">${list.map((n, i) => { const st = helpPick[i] || {}, miss = st.miss || [];
         return `<li class="helper${st.ok ? " is-done" : ""}" data-helper="${i}"><img class="helper-pic" src="${n.image}" alt="${esc(n.who)}, ${esc(n.job)}">
           <div class="helper-side"><p class="helper-name">${esc(n.who)}</p>${listen(n.line, n.lineVi, "say say-helper")}
           ${st.ok ? `<p class="helper-got">${esc(nice(`${n.who} is a ${n.job}. ${n.who === "Sam" ? "He" : /Mr\./.test(n.who) ? "He" : "She"} ${n.help}.`))}</p>`
             : `<div class="help-opts" role="group" aria-label="How does ${esc(n.who)} help?">${opts.map((o) => `<button type="button" class="pick has-pic" data-help="${esc(o.word)}" data-lesson="${esc(L.id)}"${miss.includes(o.word) ? ' disabled data-state="wrong"' : ""}><img src="${o.image}" alt=""><span>${esc(o.word)}</span></button>`).join("")}</div>`}</div></li>`; }).join("")}</ol>`, " data-helpers");
  }
  const writeState = {};
  function interview(L) {
    const W = L.writing, s = writeState[L.id] || (writeState[L.id] = { job: 0, because: 0 }), J = W.jobs[s.job];
    const qa = [
      ["What do you do?", `I’m ${J.a}.`],
      ["Do you wear a uniform?", J.uniform ? "Yes, I do." : "No, I don’t."],
      ["Where do you work?", `I work ${J.where}.`],
      ["Who do you help?", `I help ${J.help}.`],
      ["Do you like your job?", `Yes! I like my job because ${W.because[s.because]}.`],
    ];
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return section("interview", "", `Write: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">Pick a job and a reason. The interview writes itself. Copy it into your notebook.${vi("Chọn một nghề và một lý do. Bài phỏng vấn sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="pad-picks">${row("job", W.jobs.map((j) => j.job), "Job", "Nghề")}${row("because", W.because, "because …", "vì …")}</div>
       <div class="interview-card"><img src="${J.image}" alt=""><ol>${qa.map(([q, a]) => `<li><p class="iv-q">${esc(nice(q))}</p>${listen(a, "", "say say-iv")}</li>`).join("")}</ol>
         <p class="write-tip">Use because to give a reason. Start each answer with a capital letter.${vi("Dùng because để nói lý do. Viết hoa chữ cái đầu mỗi câu trả lời.")}</p></div>`, ` data-interview="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.speak ? listen(q.speak, "", "say say-q") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return section("taste", "practice", "Taste test", "Nếm thử",
      `<p class="taste-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="taste-bar" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("spill", "", o.wrong ? "Oops, a spill! Spot the mistake" : "Remember", o.wrong ? "Ối, đổ rồi! Tìm lỗi sai" : "Ghi nhớ",
      `<div class="spill-card">${o.wrong ? `<p class="spill-wrong"><span class="tag" aria-hidden="true">✗</span><s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="spill-right"><span class="tag" aria-hidden="true">✓</span>${listen(o.right, o.rightVi || "", "say oops-right")}</p><p class="spill-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson f-${fruit(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="order-head"><div class="order-card"><p class="order-no" aria-hidden="true"><b>#${esc(L.id)}</b><span>Order</span></p><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="order-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="order-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <div class="order-pic"><img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? readingBlock(L.reading) : ""}
      ${vocab(L)}${L.song ? songBlock(L.song) : ""}${L.sorter ? sorter(L) : ""}${L.texts ? textsBlock(L) : ""}${recipes(L)}${L.builder ? pad(L) : ""}
      ${L.listen ? helpers(L) : ""}${L.writing ? interview(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-order"><button type="button" data-go="${next}">${next === "review" ? "Go to the big blend" : `Next order: #${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến máy xay lớn" : `Đơn tiếp theo: #${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big blend (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const scoops = () => store.ticked("blend");
  function blendQ() { return POOL[store.get("blendAt", 0) % POOL.length]; }
  function jar() {
    const f = scoops(), full = f.size >= ITEMS.length, lid = store.get("lid", false), blended = store.get("blended", false);
    return `<div class="blend${full ? " is-full" : ""}${lid ? " has-lid" : ""}${blended ? " is-blended" : ""}" id="blend">
      <div class="jar-wrap"><div class="jar-lid" aria-hidden="true"></div>
        <ol class="jar" aria-label="The big blender: ${f.size} of ${ITEMS.length} scoops">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="scoop f-${fruit(i)}${on ? " is-in" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="scoop-n">${i + 1}</span>`}</li>`;
        }).join("")}</ol><div class="jar-base" aria-hidden="true"><i></i></div></div>
      <div class="blend-side">${U.guide ? `<div class="guide-row"><img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}"><p class="guide-say">${esc(nice(U.guide.hello))}${vi(U.guide.helloVi)}</p></div>` : ""}
        <p class="blend-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
        ${blended ? `<div class="blend-done"><p class="done-big">${esc(COL.cheerAll)}</p><p>The lid stayed on. Nothing spilled!${vi("Nắp vẫn đậy chặt. Không đổ chút nào!")}</p><button type="button" data-blend-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
          : full ? `<div class="blend-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p>
              ${lid ? `<button type="button" class="go-blend" data-blend-go>Blend! <span lang="vi">Xay nào!</span></button>` : `<button type="button" class="go-lid" data-lid>Put the lid on <span lang="vi">Đậy nắp</span></button>`}</div>`
          : `<div class="card blend-q" data-flow="blend"><p class="how">${esc(COL.how)}${vi("Trả lời để cho thêm một muỗng.")}</p>${question(blendQ())}</div>`}</div></div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="order-head is-big"><div class="order-card"><div><h2 id="h-review">The big blend${vi("Máy xay sinh tố lớn")}</h2><p class="order-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("blend-sec", "", "Fill the blender", "Làm đầy máy xay", jar())}
      ${section("recap", "", "One recipe from every order", "Mỗi đơn hàng một công thức", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${fruit(i)}"><h4><span class="recap-no">#${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the order book (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Order book${vi("Sổ câu hỏi")}</h2>
      <label>Order <span lang="vi">Đơn</span> <select id="bankFilter">${[["all", "All orders"], ...LESSONS.map((L) => [L.id, `#${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c98a00", cool: C.accent4, good: "#2e7d32", bad: "#b3261e", wood: "#a0703a", sky: "#fde9c8", display: "Gluten", read: "Nunito" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the recipe card deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, f = fruit(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="board f-${f}" data-dir="${v.dir || ""}">
      <header class="board-top"><p>Order #${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="board-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="board-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="board-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="board-text">${sl.top ? `<p class="board-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="board-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="board-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="board-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="slices" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="sl-${fruit(i)}${i <= v.at ? " is-on" : ""}">${SLICE}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Recipe card" });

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
    if (kind === "blend") {
      if (ok) {
        const f = scoops(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("blend", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (scoops().size >= ITEMS.length) { store.set("blendAt", store.get("blendAt", 0) + 1); $("#blend").outerHTML = jar(); return; }
        }
      }
      store.set("blendAt", store.get("blendAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-blend-next>${ok ? "Next scoop" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".cup");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-full", "just-full");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-pad]").outerHTML = pad(K.lesson(d.lesson)); const b = $(`[data-pad="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-interview]").outerHTML = interview(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.sort != null) {
      const L = K.lesson(d.lesson), k = +d.sort, it = L.sorter.items[k], st = sortState[L.id];
      if (d.v === it.answer) { st[k] = "ok"; autoSay(it.word); } else (st[`miss${k}`] = st[`miss${k}`] || []).push(d.v);
      t.closest("[data-sorter]").outerHTML = sorter(L);
      const nx = $(`[data-sorter] .sort-item:not(.is-done) .pick:not([disabled])`); if (nx) nx.focus(); return;
    }
    if (d.help) {
      const li = t.closest("[data-helper]"), i = +li.dataset.helper, L = K.lesson(d.lesson), n = L.listen[i];
      const st = helpPick[i] || (helpPick[i] = { miss: [] });
      if (d.help === n.help) { st.ok = true; autoSay(`${n.who} ${n.help}.`); } else st.miss.push(d.help);
      t.closest("[data-helpers]").outerHTML = helpers(L);
      const nx = $(`[data-helpers] [data-helper="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".taste").outerHTML = practice(L); return; }
    if (d.lid != null) { store.set("lid", true); $("#blend").outerHTML = jar(); const b = $("[data-blend-go]"); if (b) b.focus(); return; }
    if (d.blendGo != null) { store.set("blended", true); autoSay(COL.cheerAll); $("#blend").outerHTML = jar(); return; }
    if (d.blendNext != null || d.blendReset != null) { if (d.blendReset != null) { store.set("blend", []); store.set("blendAt", 0); store.set("lid", false); store.set("blended", false); } $("#blend").outerHTML = jar(); }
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
