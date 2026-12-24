/* Ground Control: this unit's own design.
   The radio room at Ground Control. A radio tuner under the top bar is the lesson menu: seven channels on a frequency
   scale, a needle on the open one, and signal bars that climb as its words are played. Every lesson is one console;
   words sit behind round spaceship portholes; grammar comes in as radio transmissions (what was said → what we report);
   the big review brings the crew capsule home: each right answer drops it one step lower, until the parachutes open
   and it splashes down in the sea. Content comes from window.PEA_UNIT through window.PeaKit;
   window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["mint", "violet", "rose", "ocean"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { sky: "violet", ship: "ocean", sea: "ocean", talk: "rose", come: "mint", show: "rose", moon: "violet", home: "mint", write: "rose" };
  /* one radio channel per lesson: its frequency on the tuner's scale */
  const FREQ = ["108.1", "109.3", "110.5", "111.7", "112.9", "113.2", "114.6"];
  const CHOICE = { dream: ["A dream", "Mơ"], real: ["Real", "Thật"], night: ["At night", "Ban đêm"], day: ["In the day", "Ban ngày"] };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const WAVE = '<svg class="wave" viewBox="0 0 120 24" aria-hidden="true"><path d="M0 12h14l4-8 5 16 5-12 4 8 4-4h14l3-6 4 12 4-6h14l4-6 5 12 4-6h28"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const lines = (s) => esc(nice(s)).replace(/\n/g, "<br>");
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrowsOf = (s) => (s.arrows && s.arrows.length ? `<div class="structure"><p class="structure-h">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
      <ol class="arrows">${s.arrows.map(([a, b, why], k) => `<li><span class="arr-no" aria-hidden="true">${k + 1}</span><span class="arr-from">${esc(nice(a))}</span><span class="arr-to" aria-hidden="true">→</span><span class="arr-new">${esc(nice(b))}</span><span class="arr-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol></div>`
    : `<div class="structure is-plain"><p class="structure-h">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}</div>`);
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span class="led" aria-hidden="true"></span>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const bars = (n) => `<span class="bars" aria-hidden="true">${[0, 1, 2, 3, 4].map((k) => `<i class="${k < n ? "on" : ""}" style="--h:${(k + 1) * 18}%"></i>`).join("")}</span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-call">${WAVE}<span>Family and Friends 6 · Unit 11 · Space travel!</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở bàn điều khiển 1</span></button>
      </div>`;
  }

  /* ---------- the radio tuner ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const ch = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="chan${lit >= 1 ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Channel ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="ch-top"><span class="ch-no" aria-hidden="true">CH ${esc(L.id)}</span>${bars(Math.round(lit * 5))}</span>
        <span class="ch-freq" aria-hidden="true">${FREQ[i % FREQ.length]}</span><span class="ch-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Splashdown", "Đáp xuống biển"], ["bank", "Question satellite", "Vệ tinh câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="dock" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="tuner"><ol class="dial" aria-label="Lessons">${ch}${extra}</ol></div>`;
  }

  /* ---------- portholes (words) ---------- */
  function porthole(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="port p-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="port-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="port-glass"><img src="${w.image}" alt="" loading="lazy"><i class="rivets" aria-hidden="true"></i></span>
        <span class="port-word">${esc(nice(w.word))}</span><span class="port-vi" lang="vi">${esc(w.vi)}</span>
        <span class="port-ok" aria-hidden="true">${heard ? "Signal received" : "Tap to hear"}</span>
      </button>
      ${w.model ? `<button type="button" class="port-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.story;
    return panel("ports", "vocab", talk ? "Phrases through the portholes" : "Words through the portholes", talk ? "Mẫu câu qua ô cửa tàu" : "Từ vựng qua ô cửa tàu",
      `<p class="how">Tap a porthole to hear it. Every word you hear adds a signal bar to this channel.${vi("Chạm vào ô cửa để nghe. Mỗi từ em nghe sẽ thêm một vạch sóng cho kênh này.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} signals received <span lang="vi">tín hiệu đã nhận</span></p>
       <ul class="port-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => porthole(w, L, i)).join("")}</ul>`);
  }

  /* ---------- transmissions (grammar) ---------- */
  function transmissions(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("radio", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="tx-list">${G.steps.map((s, i) => `<li class="tx">
          <header class="tx-top"><span class="tx-no">Transmission ${i + 1}</span>${WAVE}</header>
          <div class="tx-body"><div class="tx-text"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${arrowsOf(s)}
            <p class="tx-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="tx-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="tx-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div>
          <img class="tx-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></div></li>`).join("")}</ol>`);
  }

  /* ---------- story, poem, listening, writing ---------- */
  function storyBlock(st) {
    return panel("log", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="log-frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${st.source ? `<p class="source">${esc(st.source)}</p>` : ""}`);
  }
  const clueAt = {};
  function poem(L) {
    const R = L.reading, picked = clueAt[L.id] || (clueAt[L.id] = {});
    const kinds = [...new Set(R.clues.map((c) => c[2]))];
    return panel("poem", "", R.title, R.titleVi,
      `<p class="how">Read one verse at a time. Tap a verse to hear it.${vi("Đọc từng khổ thơ. Chạm vào khổ thơ để nghe.")}</p>
       <ol class="verses">${R.paras.map((p, i) => `<li class="verse-card v-${hue(i)}"><img src="${p.image}" alt="" loading="lazy">
         <button type="button" class="say say-verse" data-say="${esc(K.plain(p.en.replace(/\n/g, " ")))}">${EAR}<span class="verse-en">${lines(p.en)}</span></button>
         <p class="verse-vi" lang="vi">${lines(p.vi)}</p></li>`).join("")}</ol>
       <div class="clues" data-clues="${esc(L.id)}"><h4>${kinds.includes("dream") ? "Real or a dream?" : "At night or in the day?"}${vi(kinds.includes("dream") ? "Thật hay mơ?" : "Ban đêm hay ban ngày?")}</h4>
         <ol class="clue-list">${R.clues.map(([en, v, ans], i) => {
           const got = picked[i];
           return `<li class="clue${got ? (got === ans ? " is-right" : " is-wrong") : ""}"><p>${listen(en, v, "say say-clue")}</p>
             <div class="clue-opts">${kinds.map((k) => `<button type="button" data-clue="${i}" data-kind="${k}" data-lesson="${esc(L.id)}"${got === ans ? " disabled" : ""}${got === k ? ` data-state="${k === ans ? "right" : "wrong"}"` : ""}>${esc(CHOICE[k][0])} <span lang="vi">${esc(CHOICE[k][1])}</span></button>`).join("")}</div></li>`;
         }).join("")}</ol></div>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`);
  }
  function gaps(L) {
    const N = L.listening, bank = [...new Set(N.lines.map((l) => l.answer))], done = store.get(`gaps${L.id}`, {});
    return panel("gaps", "", N.title, N.titleVi,
      `<div class="gaps-head"><img src="${N.image}" alt="" loading="lazy"><p class="how">${esc(N.listen)}${vi(N.listenVi)}</p></div>
       <ol class="gap-lines">${N.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="gap-line${ok ? " is-done" : ""}" data-gap="${i}" data-lesson="${esc(L.id)}"><img src="${l.image}" alt="">
           <p class="gap-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="gap-opts">${ok ? listen(full, "", "say say-gap") : opts.map((o) => `<button type="button" data-gap-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`);
  }
  const shown = {}, poemPick = {};
  function writing(L) {
    const T = L.writing, s = shown[L.id] || (shown[L.id] = new Set()), pk = poemPick[L.id] || (poemPick[L.id] = T.poem.starts.map(() => -1));
    const story = T.pictures.filter((_, i) => s.has(i)).map((p) => p.line).join(" ");
    const count = story ? story.split(/\s+/).length : 0;
    const mine = T.poem.starts.map((st, i) => (pk[i] >= 0 ? `${st[0]} ${st[pk[i] + 1]}.` : "")).filter(Boolean);
    return panel("write", "", T.title, T.titleVi,
      `<p class="how">${esc(T.how)}${vi(T.howVi)}</p>
       <ol class="write-pics">${T.pictures.map((p, i) => `<li class="wp"><span class="wp-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">
         <ul class="notes">${p.notes.map((n) => `<li>${listen(n, "", "say say-note")}</li>`).join("")}</ul>
         ${s.has(i) ? `<p class="wp-line">${listen(p.line, p.vi, "say say-wline")}</p>` : `<button type="button" class="tx-go" data-write="${i}" data-lesson="${esc(L.id)}">Make the sentence <span lang="vi">Ghép thành câu</span></button>`}</li>`).join("")}</ol>
       <p class="got" aria-live="polite">${count ? `Our story: <b>${count}</b> words${count >= 20 ? " (20 or more!)" : ""}` : "Our story: 0 words"} <span lang="vi">Câu chuyện: ${count} từ</span></p>
       <div class="mypoem"><h4>${esc(T.poem.title)}${vi(T.poem.titleVi)}</h4><p class="how">Choose an ending for each line.${vi("Chọn phần cuối cho mỗi dòng.")}</p>
         <ol class="poem-rows">${T.poem.starts.map((st, i) => `<li><span class="poem-start">${esc(st[0])} …</span>${st.slice(1).map((e, j) => `<button type="button" data-poem="${i}" data-end="${j}" data-lesson="${esc(L.id)}" aria-pressed="${pk[i] === j}">${esc(e)}</button>`).join("")}</li>`).join("")}</ol>
         ${mine.length ? `<div class="poem-out">${listen(mine.join(" "), "", "say say-mine")}<ol>${mine.map((m) => `<li>${esc(m)}</li>`).join("")}</ol></div>` : ""}</div>
       <p class="source">${esc(T.source)}</p>`, ` data-writing="${esc(L.id)}"`);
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
    return panel("signal", "practice", "Signal check", "Kiểm tra tín hiệu",
      `<p class="sig-count">Message ${i + 1} of ${list.length} <span lang="vi">Tin ${i + 1}/${list.length}</span><span class="sig-bars" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="screen" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("static", "", "Static on the line", "Sóng bị nhiễu",
      `<div class="static-card"><p class="static-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say static-right")}<p class="static-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="console-head"><span class="console-no" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="console-call">Console ${esc(L.id)} <span lang="vi">Bàn điều khiển ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="console-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="console-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? poem(L) : ""}
      ${vocab(L)}${L.listening ? gaps(L) : ""}${L.writing ? writing(L) : ""}
      ${transmissions(L)}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-console"><button type="button" data-go="${next}">${next === "review" ? "Go to the launch pad" : `Go to console ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Ra bệ phóng" : `Đến bàn điều khiển ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- splashdown (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const home = () => store.ticked("home");
  function padQ() { return POOL[store.get("padAt", 0) % POOL.length]; }
  let splash = false;
  const CAPSULE = `<svg class="capsule" viewBox="0 0 160 220" aria-hidden="true">
      <g class="chutes"><path class="chute c1" d="M10 70C10 28 46 6 80 6s70 22 70 64c-10-8-20-8-30 0-10-8-20-8-30 0-10-8-20-8-30 0-10-8-20-8-30 0z"/>
        <path class="lines" d="M12 70 62 150M50 70l20 80M110 70l-20 80M148 70 98 150"/></g>
      <path class="cap-body" d="M58 150h44l22 56H36z"/><path class="cap-band" d="M40 196h80l4 10H36z"/><circle class="cap-window" cx="80" cy="176" r="10"/></svg>`;
  function pad() {
    const f = home(), full = f.size >= ITEMS.length, drop = f.size / ITEMS.length;
    return `<div class="pad${full ? " is-full" : ""}${full && splash ? " is-splash" : ""}" id="pad" style="--drop:${drop.toFixed(2)}">
      <div class="pad-sky"><img class="pad-bg" src="${U.final.stop}" alt="">
        <ol class="alt" aria-hidden="true">${ITEMS.map((_, i) => `<li class="${i < f.size ? "is-past" : ""}">${(ITEMS.length - i) * 10} km</li>`).join("")}</ol>
        <div class="pad-capsule">${CAPSULE}</div>
        <div class="sea" aria-hidden="true"></div>
        ${full ? `<p class="splash-word" aria-hidden="true">Splashdown!</p>` : ""}</div>
      <ol class="patches">${ITEMS.map((w, i) => {
        const on = f.has(String(i)), c = TAG[w.tag] || hue(i);
        return `<li class="patch c-${c}${on ? " is-on" : ""}"><span class="patch-pic">${on ? `<img src="${w.image}" alt="">` : ""}</span><span class="patch-word">${on ? esc(nice(w.word)) : `<span class="sr">Patch ${i + 1}, not yet</span>`}</span></li>`;
      }).join("")}</ol>
      <div class="pad-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="pad-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="pad-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-pad-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="screen pad-q" data-flow="pad"><p class="how">${esc(COL.how)}</p>${question(padQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="console-head is-pad"><span class="console-no" aria-hidden="true">↓</span><div><p class="console-call">Splashdown <span lang="vi">Đáp xuống biển</span></p><h2 id="h-review">Bring the crew home${vi("Đưa phi hành đoàn về nhà")}</h2><p class="console-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("pad-panel", "", "Ten steps down to the sea", "Mười bước xuống biển", pad())}
      ${panel("recap", "", "One message from every console", "Mỗi bàn điều khiển một tin nhắn", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question satellite (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question satellite${vi("Vệ tinh câu hỏi")}</h2>
      <label>Console <span lang="vi">Bàn</span> <select id="bankFilter">${[["all", "All consoles"], ...LESSONS.map((L) => [L.id, `Console ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="screen">${question(q)}</li>`).join("")}</ol></section>`;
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
    splash = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#3fbfa6", cool: C.accent2, good: "#1d8f6e", bad: "#c23b62", display: "Goldman", read: "Lexend" } });
    /* bring the open channel into view along the tuner only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .dial"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the monitor (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    const left = v.total - v.at - 1; /* signal strength: the transmission comes in clearer slide by slide */
    return `<div class="monitor m-${c}" data-dir="${v.dir || ""}">
      <header class="mon-top"><p>Console ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><p class="mon-t" aria-hidden="true">${left ? `${left} to go` : "Over"}</p><button type="button" class="mon-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="mon-screen${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="mon-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="mon-text">${sl.top ? `<p class="mon-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="mon-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="mon-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="mon-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="sig-trail" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Transmission" });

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
    if (kind === "pad") {
      if (ok) {
        const f = home(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("home", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (home().size >= ITEMS.length) { splash = true; $("#pad").outerHTML = pad(); return; }
          const padEl = $("#pad"); if (padEl) padEl.style.setProperty("--drop", (home().size / ITEMS.length).toFixed(2));
          const mark = document.querySelectorAll(".alt li")[k]; if (mark) mark.classList.add("is-past");
          const p = document.querySelectorAll(".patch")[k];
          if (p) { p.classList.add("is-on", "just-on"); p.querySelector(".patch-pic").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; p.querySelector(".patch-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".pad-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: home().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: home().size, total: ITEMS.length }))}`;
        }
      }
      store.set("padAt", store.get("padAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-pad-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next message" : "Start again"} <span lang="vi">${at + 1 < n ? "Tin tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".port");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-on");
    const ok = li.querySelector(".port-ok"); if (ok) ok.textContent = "Signal received";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".signal").outerHTML = practice(L); return; }
    if (d.padNext != null || d.padReset != null) { if (d.padReset != null) { store.set("home", []); store.set("padAt", 0); } splash = false; $("#pad").outerHTML = pad(); return; }
    if (d.clue != null) {
      const L = K.lesson(d.lesson), R = L.reading, i = +d.clue, right = R.clues[i][2];
      clueAt[L.id][i] = d.kind; if (d.kind === right) autoSay(R.clues[i][0]);
      t.closest(".poem").outerHTML = poem(L); const b = $(`[data-clues="${L.id}"] [data-clue="${i}"]`); if (b) b.focus(); return;
    }
    if (d.gapPick != null) {
      const li = t.closest("[data-gap]"), L = K.lesson(li.dataset.lesson), i = +li.dataset.gap, l = L.listening.lines[i];
      if (t.dataset.gapPick === l.answer) { const done = store.get(`gaps${L.id}`, {}); done[i] = true; store.set(`gaps${L.id}`, done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".gaps").outerHTML = gaps(L); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.write != null) { const L = K.lesson(d.lesson); shown[L.id].add(+d.write); autoSay(L.writing.pictures[+d.write].line); t.closest(".write").outerHTML = writing(L); return; }
    if (d.poem != null) { const L = K.lesson(d.lesson); poemPick[L.id][+d.poem] = +d.end; t.closest(".write").outerHTML = writing(L); const b = $(`[data-poem="${d.poem}"][data-end="${d.end}"]`); if (b) b.focus(); }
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
