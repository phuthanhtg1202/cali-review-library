/* Arena Night: this unit's own design.
   The night of the big basketball final at the city arena. The arena scoreboard is the lesson menu (eight periods, each
   counting its words heard in amber dot-matrix digits), words hang in steel team lockers, grammar is the coach's magnetic
   tactics whiteboard, the story plays as jumbotron replays, the chance-o-meter dial shows will, might and won't, and the
   big review is the last quarter: every right answer scores a basket until the trophy shines gold.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["gold", "crimson", "lime", "royal"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BALL = (cls = "") => `<svg class="ball ${cls}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" class="ball-skin"/><path class="ball-seam" d="M3 16h26M16 3v26M7 6c5 5 5 15 0 20M25 6c-5 5-5 15 0 20"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula as round whiteboard magnets: + between them, → between a question and its answer, one row per rule */
  const formula = (src) => `<div class="magnets">${String(src || "").split("\n").map((row) => `<p class="magnet-row">${row.split(/\s+(→)\s+/).map((part) => (part === "→"
    ? '<span class="play-arrow" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="magnet">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("")}</div>`;
  /* the arrows drawn like a play diagram: X (from) → O (into), then why in Vietnamese */
  const arrows = (list) => (list && list.length ? `<div class="plays"><p class="plays-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="play-no" aria-hidden="true">${i + 1}</span><span class="play-x">${esc(nice(a))}</span><span class="play-to" aria-hidden="true"><svg viewBox="0 0 40 12"><path d="M1 8c10-8 24-8 34-2"/><path d="M31 2l5 4-6 3"/></svg></span><span class="play-o">${esc(nice(b))}</span>
      <span class="play-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  /* scoreboard digits, so a number reads like the board above the court */
  const digits = (n) => `<span class="led" aria-hidden="true">${String(n).padStart(2, "0")}</span>`;

  /* ---------- landing: the arena at night, the scoreboard hanging over the court ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="board-hang">
          <p class="board-top">${esc(U.meta.course)}</p>
          <h1 class="board-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
          <p class="board-teams" aria-hidden="true"><span>HAWKS</span><span class="led">00</span><span class="board-vs">vs</span><span class="led">00</span><span>LIONS</span></p>
        </div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào chỗ ngồi</span></button>
      </div>`;
  }

  /* ---------- the scoreboard (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cells = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="period${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="period-no" aria-hidden="true">${esc(L.id)}</span>${digits(n)}
        <span class="period-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Final", "Hiệp cuối"], ["bank", "Press box", "Phòng báo chí"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="period is-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="period-no">${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="score-wrap"><p class="score-label" aria-hidden="true"><span>PERIOD</span><span>WORDS</span></p><ol class="score" aria-label="Lessons">${cells}${extra}</ol></div>`;
  }

  /* ---------- the lockers (words) ---------- */
  function locker(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="locker l-${hue(i)}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="locker-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="locker-vents" aria-hidden="true"></span>
        <span class="locker-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="locker-plate"><span class="locker-word">${esc(nice(w.word))}</span><span class="locker-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="locker-tag" aria-hidden="true">${BALL()}</span>
      </button>
      ${w.def ? `<p class="locker-def">${esc(nice(w.def))}</p>` : ""}
      ${w.model ? `<button type="button" class="locker-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("lockers", "vocab", talk ? "The locker room: phrases" : "The locker room: words", talk ? "Phòng thay đồ: mẫu câu" : "Phòng thay đồ: từ vựng",
      `<p class="how">Tap a locker to hear it. Every locker you hear gets a ball sticker.${vi("Chạm vào tủ để nghe. Mỗi tủ đã nghe được dán một quả bóng.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} lockers heard <span lang="vi">tủ đã nghe</span></p>
       <ul class="locker-row" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => locker(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the coach's whiteboard (grammar) ---------- */
  function whiteboard(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("board", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="tactics">${G.steps.map((s, i) => `<li class="tactic">
          <p class="tactic-step"><span class="tactic-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="tactic-row"><div class="tactic-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="tactic-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="tactic-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="tactic-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="tactic-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the huddle (builder); lesson 3's builder is the chance-o-meter ---------- */
  const picks = {};
  const dial = (level) => {
    const a = -90 + level * 180;
    return `<svg class="dial" viewBox="0 0 200 122" aria-hidden="true">
      <path class="dial-arc is-no" d="M18 104a82 82 0 0 1 41-71"/><path class="dial-arc is-maybe" d="M66 29a82 82 0 0 1 68 0"/><path class="dial-arc is-yes" d="M141 33a82 82 0 0 1 41 71"/>
      <text x="8" y="120" class="dial-t">WON’T</text><text x="100" y="15" class="dial-t" text-anchor="middle">MIGHT</text><text x="192" y="120" class="dial-t" text-anchor="end">WILL</text>
      <g class="dial-needle" style="transform:rotate(${a}deg)"><path d="M100 104V32"/></g><circle cx="100" cy="104" r="8" class="dial-hub"/></svg>`;
  };
  function huddle(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const level = B.chance ? (B.pickers[1].options[p[1]] || {}).level : null;
    return section(B.chance ? "huddle is-chance" : "huddle", "", B.chance ? "The chance-o-meter" : "Team huddle", B.chance ? "Đồng hồ khả năng" : "Họp đội",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="huddle-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="huddle-court"><img class="huddle-pic" src="${pic}" alt="">${level != null ? dial(level) : ""}
         <div class="huddle-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="huddle-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-huddle="${esc(L.id)}"`);
  }

  /* ---------- story (jumbotron replays), reading, listening, interview, song, sport rules ---------- */
  function storyBlock(st) {
    return section("jumbo", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Watch the replays on the big screen. Tap a line to hear it.${vi("Xem lại trên màn hình lớn. Chạm vào câu để nghe.")}</p>
       <ol class="replays">${st.panels.map((p, i) => `<li class="replay"><figure><div class="screen"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <span class="screen-tag" aria-hidden="true">REPLAY ${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">${esc(st.source || "")}</p>`);
  }
  function reading(R) {
    return section("poster", "", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="how">A health poster from the gym wall. Tap a part to hear it.${vi("Một tấm áp phích sức khỏe trên tường phòng tập. Chạm vào từng đoạn để nghe.")}</p>
       <ol class="poster-parts">${R.paras.map((p, i) => `<li class="poster-part"><span class="poster-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const profileAt = {};
  function listening(Li) {
    const done = Li.profile.filter((f, i) => profileAt[i] === f.answer).length;
    return section("profile", "", `Listening: ${Li.title}`, `Nghe: ${Li.titleVi}`,
      `<p class="how">Listen to Kate’s interview, then fill in the cyclist’s profile card.${vi("Nghe Kate phỏng vấn, rồi điền thẻ hồ sơ của tay đua xe đạp.")}</p>
       <div class="profile-wrap"><div class="profile-card"><img src="${Li.image}" alt=""><p class="profile-name">${esc(Li.who)}<span>Cyclist <span lang="vi">tay đua xe đạp</span></span></p>
         <dl>${Li.profile.map((f, i) => {
           const got = profileAt[i] === f.answer, miss = profileAt[`m${i}`] || [];
           return `<div class="pf${got ? " is-got" : ""}" data-pf="${i}"><dt>${esc(f.field)}${vi(f.fieldVi)}</dt><dd>${got ? `<b>${esc(nice(f.answer))}</b>`
             : `<span class="pf-opts">${[...f.options].sort().map((o) => `<button type="button" data-pf-pick="${esc(o)}"${miss.includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(nice(o))}</button>`).join("")}</span>`}</dd></div>`;
         }).join("")}</dl>
         <p class="got" aria-live="polite">${done} of ${Li.profile.length} filled in <span lang="vi">ô đã điền</span></p></div>
       <ol class="transcript">${Li.lines.map(([who, en, v]) => `<li class="${who === "Lily" ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</li>`).join("")}</ol></div>
       <p class="source">${esc(Li.source)}</p>`, " data-profile");
  }
  const notesOpen = {};
  function writing(W) {
    return section("notepad", "", `Writing: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">Kate wrote short notes. Say the question and the answer, then open the page to check.${vi("Kate viết ghi chú ngắn. Em nói câu hỏi và câu trả lời, rồi mở trang để kiểm tra.")}</p>
       <div class="pad-head"><img src="${W.image}" alt=""><p>${esc(W.who)}</p></div>
       <ol class="pad">${W.notes.map((n, i) => `<li class="pad-row${notesOpen[i] ? " is-open" : ""}" data-note="${i}"><p class="pad-note">${esc(nice(n.note))}</p>
         ${notesOpen[i] ? `<div class="pad-full">${listen(n.q, n.qVi, "say say-q")}${listen(n.a, n.aVi, "say say-a")}</div>`
           : `<button type="button" class="pad-open" data-note-open="${i}">Write it out <span lang="vi">Viết thành câu</span></button>`}</li>`).join("")}</ol>
       <p class="source">${esc(W.source)}</p>`, " data-notepad");
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="song-words">${S.listenFor.map((x) => `<span>${esc(nice(x))}</span>`).join("")}</p>
       <p class="source">Student Book page ${esc(S.page)}. <span lang="vi">Sách học sinh trang ${esc(S.page)}.</span></p></div>`);
  }
  function rulesBlock(L) {
    return section("rulebook", "", "Guess the sport", "Đoán môn thể thao",
      `<p class="how">Read the rules. Which sport is it? Open the card to check.${vi("Đọc luật chơi. Đó là môn gì? Mở thẻ để kiểm tra.")}</p>
       <ol class="rule-list">${L.rules.map((r, i) => {
         const w = L.words.find((x) => x.word === r.sport);
         return `<li><details><summary><span class="rule-no" aria-hidden="true">${i + 1}</span><span>${esc(nice(r.rule))}${vi(r.ruleVi)}</span></summary>
           <div class="rule-answer">${w ? `<img src="${w.image}" alt="">` : ""}${listen(`It’s ${r.sport}!`, w ? w.vi : "", "say say-rule")}</div></details></li>`;
       }).join("")}</ol>`);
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
    return section("throws", "practice", "Free throws", "Ném phạt",
      `<p class="throw-count">Shot ${i + 1} of ${list.length} <span lang="vi">Lượt ${i + 1}/${list.length}</span><span class="throw-dots" aria-hidden="true">${list.map((x, k) => `<i class="${store.ticked("done").has(x.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("whistle", "", "The ref’s whistle: spot the foul", "Còi trọng tài: tìm lỗi sai",
      `<div class="foul-card"><p class="foul-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say foul-right")}<p class="foul-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="tunnel"><div class="tunnel-text"><p class="tunnel-kicker"><span class="tunnel-no" aria-hidden="true">${esc(L.id)}</span>Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="tunnel-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="tunnel-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="tunnel-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${whiteboard(L)}${L.builder ? huddle(L) : ""}${L.writing ? writing(L.writing) : ""}${L.rules ? rulesBlock(L) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "Go to the last quarter" : `On to lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến hiệp cuối" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the last quarter (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const scored = () => store.ticked("baskets");
  function finalQ() { return POOL[store.get("finalAt", 0) % POOL.length]; }
  let won = false;
  /* the trophy: a cup outline whose gold rises with every basket */
  const TROPHY = (k) => `<svg class="cup" viewBox="0 0 120 150" aria-hidden="true"><defs><clipPath id="cupFill"><rect x="0" y="${(130 - k * 120).toFixed(1)}" width="120" height="150"/></clipPath></defs>
      <path class="cup-arms" d="M30 22H14c0 18 8 28 18 28M90 22h16c0 18-8 28-18 28"/>
      <path class="cup-shape" d="M30 12h60v30c0 22-13 38-30 40-17-2-30-18-30-40zM52 82h16v22H52zM38 104h44v12H38zM30 116h60v14H30z"/>
      <g clip-path="url(#cupFill)"><path class="cup-gold" d="M30 12h60v30c0 22-13 38-30 40-17-2-30-18-30-40zM52 82h16v22H52zM38 104h44v12H38zM30 116h60v14H30z"/></g></svg>`;
  function lastQuarter() {
    const f = scored(), full = f.size >= ITEMS.length, k = f.size / ITEMS.length;
    return `<div class="quarter${full ? " is-won" : ""}${full && won ? " is-fresh" : ""}" id="quarter">
      <div class="quarter-board" aria-hidden="true"><p class="q-team">HAWKS</p><p class="led q-score">${60 + f.size * 2}</p><p class="q-clock"><span>4th</span><span class="led">${full ? "WIN" : String(ITEMS.length - f.size).padStart(2, "0")}</span></p><p class="led q-score">78</p><p class="q-team">LIONS</p></div>
      <div class="quarter-court"><img class="quarter-bg" src="${U.final.stop}" alt="">${TROPHY(k)}
        <ol class="hoops" aria-label="Baskets scored">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="hoop${on ? " is-in" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `${BALL("is-wait")}<span class="sr">Not scored yet</span>`}</li>`;
        }).join("")}</ol></div>
      <div class="quarter-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="quarter-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="quarter-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-final-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card quarter-q" data-flow="final"><p class="how">${esc(COL.how)}</p>${question(finalQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="tunnel is-final"><div class="tunnel-text"><p class="tunnel-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The last quarter${vi("Hiệp cuối")}</h2><p class="tunnel-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${section("final-panel", "", "Score ten baskets", "Ghi mười quả vào rổ", lastQuarter())}
      ${section("recap", "", "One play from every lesson", "Mỗi bài một pha bóng", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Watch the replays again <span lang="vi">Xem lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the press box (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((x) => f === "all" || x.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Press box${vi("Phòng báo chí: kho câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((x) => `<li class="card">${question(x)}</li>`).join("")}</ol></section>`;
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
    won = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#c98a00", cool: C.accent4, good: "#2f8a3a", bad: C.accent2, wood: C.court, sky: "#2a1a3a", display: "Big Shoulders Display", read: "Archivo" } });
    /* bring the open period into view along the scoreboard only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .score-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the whiteboard deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="wb d-${c}" data-dir="${v.dir || ""}">
      <header class="wb-top"><span class="wb-marker" aria-hidden="true"></span><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="wb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="wb-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="wb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="wb-text">${sl.top ? `<p class="wb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b>${sl.means ? ` = <span lang="vi">${esc(sl.means)}</span>` : ""}</p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="wb-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="wb-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="wb-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="ball-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${BALL()}</button></li>`).join("")}</ol>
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
    if (kind === "final") {
      if (ok) {
        const f = scored(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("baskets", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (scored().size >= ITEMS.length) { won = true; store.set("finalAt", store.get("finalAt", 0) + 1); $("#quarter").outerHTML = lastQuarter(); return; }
        }
      }
      store.set("finalAt", store.get("finalAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-final-next>${ok ? "Next shot" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next shot" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".locker");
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
    if (d.pick != null) {
      picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-huddle]").outerHTML = huddle(K.lesson(d.lesson));
      const b = $(`[data-huddle="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".throws").outerHTML = practice(L); return; }
    if (d.finalNext != null || d.finalReset != null) { if (d.finalReset != null) { store.set("baskets", []); store.set("finalAt", 0); } won = false; $("#quarter").outerHTML = lastQuarter(); return; }
    if (d.pfPick != null) {
      const row = t.closest("[data-pf]"), i = +row.dataset.pf, L = LESSONS.find((x) => x.listening), F = L.listening.profile[i];
      if (d.pfPick === F.answer) { profileAt[i] = F.answer; autoSay(K.plain(`${F.field}: ${F.answer}`)); } else profileAt[`m${i}`] = [...(profileAt[`m${i}`] || []), d.pfPick];
      t.closest("[data-profile]").outerHTML = listening(L.listening); const nx = $(`[data-pf="${i}"] button`) || $(`[data-pf="${i + 1}"] button`); if (nx) nx.focus(); return;
    }
    if (d.noteOpen != null) {
      const L = LESSONS.find((x) => x.writing); notesOpen[d.noteOpen] = true; const N = L.writing.notes[+d.noteOpen]; autoSay(K.plain(`${N.q} ${N.a}`));
      t.closest("[data-notepad]").outerHTML = writing(L.writing); const b = $(`[data-note="${d.noteOpen}"] .say`); if (b) b.focus();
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
