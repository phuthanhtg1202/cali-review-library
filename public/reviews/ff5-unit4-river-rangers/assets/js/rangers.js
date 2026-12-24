/* River Rangers: this unit's own design.
   A junior ranger patrol at the riverside wildlife park. A boardwalk of carved trail posts is the lesson menu (each post's
   leaf badge turns green as its words are heard), words are carved park signs, grammar is the ranger's clipboard, the story
   is a TV news broadcast from the park, the builder is a ranger radio, and the big review fishes twelve pieces of litter
   out of a murky river until the water runs clear.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["moss", "river", "clay", "leaf"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { park: "moss", river: "river", litter: "clay", act: "bark", sky: "sky" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const LEAF = (cls = "") => `<svg class="leaf ${cls}" viewBox="0 0 32 32" aria-hidden="true"><path class="leaf-body" d="M27 4C14 4 5 10 5 20c0 3 1 5 2 7 2-6 7-11 13-14-5 4-9 9-11 15 2 1 4 1 6 1 10 0 13-11 12-25z"/></svg>`;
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

  /* ---------- landing: the park entrance sign over the river ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="gate"><span class="gate-post" aria-hidden="true"></span><span class="gate-post is-r" aria-hidden="true"></span>
          <p class="gate-top">${esc(U.meta.course)}</p>
          <h1 class="gate-board">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Bắt đầu tuần tra</span></button>
      </div>`;
  }

  /* ---------- the boardwalk (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const posts = LESSONS.map((L) => {
      const n = heardIn(L), g = n / L.words.length;
      return `<li><button type="button" class="post${g >= 1 ? " is-green" : ""}" style="--g:${g.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Stop ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="post-badge">${LEAF()}<b aria-hidden="true">${esc(L.id)}</b></span>
        <span class="post-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "River clean-up", "Dọn sạch dòng sông"], ["bank", "Ranger hut", "Trạm kiểm lâm"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="hut" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="walk-wrap"><ol class="walk" aria-label="Lessons">${posts}${extra}</ol></div>`;
  }

  /* ---------- park signs (words) ---------- */
  function sign(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="sign s-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="sign-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="sign-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="sign-board"><span class="sign-word">${esc(nice(w.word))}</span><span class="sign-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="sign-stamp" aria-hidden="true">${LEAF("is-stamp")}</span>
      </button>
      ${w.def ? `<p class="sign-def">${esc(nice(w.def))}</p>` : ""}
      ${w.model ? `<button type="button" class="sign-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("signs", "vocab", talk ? "Signs along the path: phrases" : "Signs along the path: words", talk ? "Biển báo dọc đường: mẫu câu" : "Biển báo dọc đường: từ vựng",
      `<p class="how">Tap a sign to hear it. Every sign you hear gets a green leaf.${vi("Chạm vào biển báo để nghe. Mỗi biển đã nghe được gắn một chiếc lá xanh.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} signs heard <span lang="vi">biển đã nghe</span></p>
       <ul class="sign-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => sign(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the ranger's clipboard (grammar) ---------- */
  function clipboard(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("clip", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sheets">${G.steps.map((s, i) => `<li class="sheet">
          <span class="sheet-clip" aria-hidden="true"></span>
          <p class="sheet-step"><span class="tick" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="sheet-row"><div class="sheet-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="sheet-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="sheet-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="sheet-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="sheet-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the ranger radio (builder) ---------- */
  const picks = {};
  function radio(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return section("radio", "", "Ranger radio", "Bộ đàm kiểm lâm",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="radio-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="radio-set"><img class="radio-pic" src="${pic}" alt="">
         <div class="radio-screen">${[[r.q, r.qVi, "Ranger 1"], [r.a, r.aVi, "Ranger 2"]].filter(([s]) => s).map(([s, v, who]) => `<button type="button" class="radio-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="radio-who">${who}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-radio="${esc(L.id)}"`);
  }

  /* ---------- story (a TV broadcast), reading, then and now, joiner, song, pledges, quiz ---------- */
  function storyBlock(st) {
    return section("news", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">The TV crew filmed it all. Tap a line to hear it.${vi("Đoàn truyền hình đã quay lại tất cả. Chạm vào câu để nghe.")}</p>
       <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><div class="tv"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <span class="tv-live" aria-hidden="true">LIVE</span><span class="tv-third" aria-hidden="true">Riverside Wildlife Park · ${i + 1}/${st.panels.length}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">The story is retold in short lines from Student Book page 38. <span lang="vi">Truyện được kể lại ngắn gọn theo trang 38.</span></p>`);
  }
  function reading(R) {
    return section("blueprint", "", R.title, R.titleVi,
      `<p class="how">Five notes pinned on the plan of the house. Tap a note to hear it.${vi("Năm ghi chú trên bản vẽ ngôi nhà. Chạm vào ghi chú để nghe.")}</p>
       <ol class="notes">${R.paras.map((p, i) => `<li class="note"><span class="note-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const thenNowAt = {};
  function thenNow(L) {
    return section("switch", "", "Then and now", "Ngày xưa và bây giờ",
      `<p class="how">Flip the switch: then or now? Tap the sentence to hear it.${vi("Gạt công tắc: ngày xưa hay bây giờ? Chạm vào câu để nghe.")}</p>
       <ol class="tn-list">${L.thenNow.map((t, i) => {
         const now = thenNowAt[i] === "now";
         return `<li class="tn${now ? " is-now" : ""}" data-tn="${i}"><div class="tn-pic"><img src="${now ? t.now : t.then}" alt=""><span class="tn-tag">${now ? "NOW" : "THEN"}</span></div>
           <div class="tn-side"><div class="tn-toggle" role="group" aria-label="Then or now">
             <button type="button" data-tn-set="then" aria-pressed="${!now}">Then <span lang="vi">Xưa</span></button>
             <button type="button" data-tn-set="now" aria-pressed="${now}">Now <span lang="vi">Nay</span></button></div>
           ${now ? listen(t.is, t.isVi, "say say-tn") : listen(t.was, t.wasVi, "say say-tn")}</div></li>`;
       }).join("")}</ol>`);
  }
  const joinState = {};
  const JOINERS = ["and", "or", "so", "because"];
  function joiner(L) {
    return section("joiner", "", "Join the sentences", "Nối câu",
      `<p class="how">Pick the joining word for each sentence: and, or, so or because.${vi("Chọn từ nối cho mỗi câu: and, or, so hay because.")}</p>
       <ol class="join-list">${L.join.map((j, i) => {
         const st = joinState[i] || {}, done = st.ok;
         return `<li class="join${done ? " is-done" : ""}" data-join="${i}"><p class="join-a">${esc(nice(j.a))} <span class="join-gap${done ? " is-filled" : ""}">${done ? esc(j.word) : "____"}</span>${done ? ` ${esc(nice(j.b))}` : ""}</p>
           ${done ? listen(`${j.a} ${j.word} ${j.b}`, j.vi, "say say-join") : `<p class="join-b">… ${esc(nice(j.b))}</p><div class="join-opts">${JOINERS.map((x) => `<button type="button" data-join-pick="${x}"${(st.miss || []).includes(x) ? ' disabled data-state="wrong"' : ""}>${x}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>
       <p class="got">${Object.values(joinState).filter((s) => s.ok).length} of ${L.join.length} joined <span lang="vi">câu đã nối</span>${Object.keys(joinState).length ? ` <button type="button" class="link-btn" data-join-reset>Start again <span lang="vi">Làm lại</span></button>` : ""}</p>`, " data-joiner");
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. <span lang="vi">Sách học sinh trang ${esc(S.page)}.</span></p></div>`);
  }
  function pledges(L) {
    const kept = store.get("pledges", {});
    const n = Object.values(kept).filter(Boolean).length;
    return section("pledge", "", "My planet promises", "Lời hứa bảo vệ hành tinh",
      `<p class="how">Tick the promises you will keep. Say them out loud!${vi("Đánh dấu những lời hứa em sẽ giữ. Đọc to lên nhé!")}</p>
       <ul class="pledge-list">${L.pledges.map(([en, v, pic], i) => `<li class="pledge${kept[i] ? " is-kept" : ""}"><button type="button" class="pledge-in" data-pledge="${i}" aria-pressed="${!!kept[i]}" data-say="${esc(K.plain(en))}">
         <img src="assets/img/${pic}.webp" alt=""><span class="pledge-box" aria-hidden="true">${kept[i] ? LEAF() : ""}</span><span>${esc(nice(en))}${vi(v)}</span></button></li>`).join("")}</ul>
       <p class="got" aria-live="polite">${n} of ${L.pledges.length} promises <span lang="vi">lời hứa</span></p>`, " data-pledges");
  }
  function quiz(Q) {
    return section("quiz", "", Q.title, Q.titleVi,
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
    return section("patrol", "practice", "Patrol check", "Kiểm tra tuần tra",
      `<p class="patrol-count">Check ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="patrol-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("oops", "", "Ranger tip: spot the mistake", "Mẹo kiểm lâm: tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="trailhead"><div class="trail-sign"><span class="trail-no" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="trail-kicker">Stop ${esc(L.id)} <span lang="vi">Chặng ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="trail-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="trail-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="trail-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${L.thenNow ? thenNow(L) : ""}${clipboard(L)}${L.builder ? radio(L) : ""}${L.join ? joiner(L) : ""}
      ${L.pledges ? pledges(L) : ""}${L.quiz ? quiz(L.quiz) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "Go to the river clean-up" : `Walk on to stop ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến dọn sạch dòng sông" : `Đi tiếp đến chặng ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the river clean-up (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const picked = () => store.ticked("river");
  function riverQ() { return POOL[store.get("riverAt", 0) % POOL.length]; }
  /* twelve kinds of litter drawn in SVG, and where each one floats on the river (left %, top %) */
  const JUNK = [
    '<path d="M13 4h6v4l3 4v16a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V12l3-4z" class="j-a"/><rect x="13" y="2" width="6" height="3" rx="1" class="j-b"/>',
    '<rect x="8" y="6" width="16" height="22" rx="3" class="j-b"/><path d="M8 10h16M8 24h16" class="j-line"/>',
    '<path d="M7 10h18l-2 18H9z" class="j-a"/><path d="M11 10c0-4 2-6 5-6s5 2 5 6" class="j-line"/>',
    '<path d="M6 8l18-2 2 18-18 2z" class="j-c"/><path d="M10 12l12-1M10 17l12-1M11 22l8-1" class="j-line"/>',
    '<path d="M16 4l11 22H5z" class="j-b"/><circle cx="16" cy="19" r="3" class="j-a"/>',
    '<ellipse cx="16" cy="18" rx="11" ry="8" class="j-c"/><path d="M8 15c4 3 12 3 16 0" class="j-line"/>',
  ];
  const SPOT = [[8, 30], [22, 58], [34, 26], [46, 62], [57, 34], [70, 60], [82, 28], [90, 56], [15, 74], [40, 80], [64, 78], [86, 82]];
  let clear = false;
  function river() {
    const f = picked(), full = f.size >= ITEMS.length, k = f.size / ITEMS.length;
    return `<div class="river${full ? " is-clean" : ""}${full && clear ? " is-fresh" : ""}" id="river" style="--clean:${k.toFixed(2)}">
      <div class="river-scene"><img class="river-bg" src="${U.final.stop}" alt="">
        <div class="river-murk" aria-hidden="true"></div>
        <ol class="river-junk" aria-hidden="true">${ITEMS.map((_, i) => (f.has(String(i)) ? "" : `<li class="junk" style="left:${SPOT[i][0]}%;top:${SPOT[i][1]}%;--r:${(i % 5) * 9 - 18}deg"><svg viewBox="0 0 32 32">${JUNK[i % JUNK.length]}</svg></li>`)).join("")}</ol>
        <div class="river-meter" aria-hidden="true"><span>River health</span><b><i style="width:${Math.round(k * 100)}%"></i></b></div></div>
      <ol class="bank-row" aria-label="Words found on the river bank">${ITEMS.map((w, i) => {
        const on = f.has(String(i)), c = TAG[w.tag] || hue(i);
        return `<li class="found s-${c}${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="found-empty">${i + 1}</span><span class="sr">Not found yet</span>`}</li>`;
      }).join("")}</ol>
      <div class="river-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="river-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="river-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-river-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card river-q" data-flow="river"><p class="how">${esc(COL.how)}</p>${question(riverQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="trailhead is-river"><div class="trail-sign"><div><p class="trail-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">River clean-up${vi("Dọn sạch dòng sông")}</h2><p class="trail-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("river-panel", "", "Fish out the litter", "Vớt rác khỏi sông", river())}
      ${section("recap", "", "One line from every stop", "Mỗi chặng một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Watch the TV story again <span lang="vi">Xem lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the ranger hut (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Ranger hut${vi("Trạm kiểm lâm: kho câu hỏi")}</h2>
      <label>Stop <span lang="vi">Chặng</span> <select id="bankFilter">${[["all", "All stops"], ...LESSONS.map((L) => [L.id, `Stop ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    clear = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf7", accent: C.accent1, accentEdge: "#6aa62a", cool: C.accent2, good: C.accent4, bad: "#c0472b", wood: C.bark, sky: "#7cc3e6", display: "Paytone One", read: "Signika" } });
    /* bring the open post into view along the boardwalk only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .walk-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the clipboard deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="board d-${c}" data-dir="${v.dir || ""}">
      <header class="board-top"><span class="board-clip" aria-hidden="true"></span><p>Stop ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="board-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="board-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="board-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="board-text">${sl.top ? `<p class="board-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="board-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="board-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="board-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="leaf-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${LEAF()}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Clipboard" });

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
    if (kind === "river") {
      if (ok) {
        const f = picked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("river", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (picked().size >= ITEMS.length) { clear = true; store.set("riverAt", store.get("riverAt", 0) + 1); $("#river").outerHTML = river(); return; }
        }
      }
      store.set("riverAt", store.get("riverAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-river-next>${ok ? "Next piece of litter" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next check" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".sign");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-radio]").outerHTML = radio(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".patrol").outerHTML = practice(L); return; }
    if (d.riverNext != null || d.riverReset != null) { if (d.riverReset != null) { store.set("river", []); store.set("riverAt", 0); } clear = false; $("#river").outerHTML = river(); return; }
    if (d.tnSet) {
      const li = t.closest("[data-tn]"), i = +li.dataset.tn, L = LESSONS.find((x) => x.thenNow);
      thenNowAt[i] = d.tnSet; const T = L.thenNow[i]; autoSay(K.plain(d.tnSet === "now" ? T.is : T.was));
      t.closest(".switch").outerHTML = thenNow(L); const b = $(`[data-tn="${i}"] [data-tn-set="${d.tnSet}"]`); if (b) b.focus(); return;
    }
    if (d.joinPick) {
      const li = t.closest("[data-join]"), i = +li.dataset.join, L = LESSONS.find((x) => x.join), J = L.join[i], st = joinState[i] || (joinState[i] = { miss: [] });
      if (d.joinPick === J.word) { st.ok = true; autoSay(K.plain(`${J.a} ${J.word} ${J.b}`)); } else st.miss.push(d.joinPick);
      t.closest("[data-joiner]").outerHTML = joiner(L); const nx = $(`[data-join="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.joinReset != null) { Object.keys(joinState).forEach((k) => delete joinState[k]); t.closest("[data-joiner]").outerHTML = joiner(LESSONS.find((x) => x.join)); return; }
    if (d.pledge != null) {
      const kept = store.get("pledges", {}); kept[d.pledge] = !kept[d.pledge]; store.set("pledges", kept);
      const L = LESSONS.find((x) => x.pledges); t.closest("[data-pledges]").outerHTML = pledges(L); const b = $(`[data-pledge="${d.pledge}"]`); if (b) b.focus();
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
