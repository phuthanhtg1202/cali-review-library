/* Dear Future: this unit's own design.
   The club's time capsule. The lesson menu is a cut-away of the steel capsule lying in the soil (eight compartments, a red wax
   seal pressed on each one once all its tags are read); words are brown museum catalogue tags on string; grammar is punched
   out on raised label-maker tape; the story arrives as postcards to the future; the film reviews are ticket stubs with stars;
   the grammar slides are a cream letter sealed with wax; and the big review is Opening Day 2076: every right answer lifts one
   thing out of the capsule and puts it on the museum table.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["brass", "teal", "coral", "indigo"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SEAL = (cls = "") => `<svg class="seal ${cls}" viewBox="0 0 40 40" aria-hidden="true"><path class="seal-wax" d="M20 2c3 2 6 1 8 3s2 5 4 7 1 5 2 8-1 5-2 8-2 5-4 7-5 1-8 3-5 1-8-1-6-1-8-3-1-5-3-7-2-5-2-8 1-5 2-8 2-5 4-7 5-1 8-3z"/><circle class="seal-ring" cx="20" cy="20" r="10"/><path class="seal-mark" d="M14 21l4 4 8-9"/></svg>`;
  const STAR = '<svg class="star" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z"/></svg>';
  const stars = (k) => `<span class="stars" aria-label="${k} stars">${STAR.repeat(k)}</span>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula punched out on label-maker tape: one strip per slot, + between them, → between a question and its answer */
  const formula = (src) => `<div class="tape-wrap">${String(src || "").split("\n").map((row) => `<p class="tape-row">${row.split(/\s+(→)\s+/).map((part) => (part === "→"
    ? '<span class="tape-then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="tape">${esc(nice(c.trim()))}</span>`).join('<span class="tape-plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("")}</div>`;
  /* the arrows as then → now rows: what it was, what it becomes, why in Vietnamese */
  const arrows = (list) => (list && list.length ? `<div class="thennow"><p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="tn-no" aria-hidden="true">${i + 1}</span><span class="tn-then">${esc(nice(a))}</span><span class="tn-to" aria-hidden="true"><svg viewBox="0 0 40 12"><path d="M1 6h34"/><path d="M30 1l6 5-6 5"/></svg></span><span class="tn-now">${esc(nice(b))}</span>
      <span class="tn-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="drawer ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="drawer-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const itemNo = (L, i) => `No. 11-${esc(L.id)}${String(i + 1).padStart(2, "0")}`;

  /* ---------- landing: the park at golden hour, the capsule ready to go into the ground ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-dates" aria-hidden="true"><span>sealed 2026</span><span class="landing-dash"></span><span>open 2076</span></p>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở hộp thời gian</span></button>
      </div>`;
  }

  /* ---------- the capsule in the soil (navigation) ---------- */
  function readIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cells = LESSONS.map((L) => {
      const n = readIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="bay${full ? " is-sealed" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} tags read"><span class="bay-port" aria-hidden="true"><img src="${L.stop || L.words[0].image}" alt=""></span>
        <span class="bay-no" aria-hidden="true">${esc(L.id)}</span><span class="bay-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="bay-count" aria-hidden="true">${n}/${L.words.length}</span>${full ? SEAL("bay-seal") : ""}</button></li>`;
    }).join("");
    const extra = [["review", "Opening Day", "Ngày mở hộp"], ["bank", "Archive", "Kho lưu trữ"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="bay is-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="bay-name">${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="dig"><div class="capsule-body"><span class="capsule-cap is-left" aria-hidden="true"></span><ol class="bays" aria-label="Lessons">${cells}${extra}</ol><span class="capsule-cap is-right" aria-hidden="true"></span></div></div>`;
  }

  /* ---------- catalogue tags (words) ---------- */
  function tag(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="tag t-${hue(i)}${heard ? " is-read" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="tag-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tag-hole" aria-hidden="true"></span><span class="tag-no" aria-hidden="true">${itemNo(L, i)}</span>
        <span class="tag-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tag-word">${esc(nice(w.word))}</span><span class="tag-vi" lang="vi">${esc(w.vi)}</span>
        ${heard ? SEAL("tag-seal") : ""}
      </button>
      ${w.def ? `<p class="tag-def">${esc(nice(w.def))}</p>` : ""}
      ${w.model ? `<button type="button" class="tag-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("catalogue", "vocab", talk ? "Catalogue: phrases" : "Catalogue: words", talk ? "Danh mục: mẫu câu" : "Danh mục: từ vựng",
      `<p class="how">Tap a tag to hear it. Every tag you read gets a wax seal.${vi("Chạm vào thẻ để nghe. Thẻ nào đã nghe sẽ được đóng dấu sáp.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${readIn(L)}</b> of ${L.words.length} tags read <span lang="vi">thẻ đã đọc</span></p>
       <ul class="tag-row" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => tag(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the label maker (grammar) ---------- */
  function labelMaker(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("labels", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="label-steps">${G.steps.map((s, i) => `<li class="label-step">
          <p class="ls-step"><span class="ls-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="ls-row"><div class="ls-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label is-top">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="ls-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="ls-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="ls-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="ls-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the packing table (builder) ---------- */
  const picks = {};
  function packing(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return section("packing", "", "The packing table", "Bàn xếp đồ",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pack-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="pack-tray"><div class="pack-pic"><img src="${pic}" alt="">${r.tag ? `<span class="tape is-small">${esc(r.tag)}</span>` : ""}</div>
         <div class="pack-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="pack-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-pack="${esc(L.id)}"`);
  }

  /* ---------- story (postcards), reading (newsletter), listening, writing, song, riddles ---------- */
  function storyBlock(st) {
    return section("postcards", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Postcards to the future. Tap a line to hear it.${vi("Những tấm bưu thiếp gửi tương lai. Chạm vào câu để nghe.")}</p>
       <ol class="cards">${st.panels.map((p, i) => `<li class="card-post"><figure><div class="post-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <span class="postmark" aria-hidden="true"><b>${i + 1}</b><i>2026</i></span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">${esc(st.source || "")}</p>`);
  }
  const sortAt = {};
  function reading(R) {
    const done = R.sort.filter((s, i) => sortAt[i] === s[1]).length;
    return section("newsletter", "", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="how">A film review from the club newsletter. Tap a part to hear it.${vi("Bài nhận xét phim trên bản tin câu lạc bộ. Chạm vào từng đoạn để nghe.")}</p>
       <div class="news"><p class="news-by">${esc(R.by)}</p>
         <ol class="news-parts">${R.paras.map((p, i) => `<li class="news-part"><span class="news-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
         <p class="news-stars">${stars(4)} <span>Libby’s stars <span lang="vi">Số sao của Libby</span></span></p></div>
       <div class="sorter" data-sorter><h4>Plot or opinion? <span lang="vi">Cốt truyện hay ý kiến?</span></h4>
         <ol>${R.sort.map(([en, kind, v], i) => {
           const got = sortAt[i] === kind, miss = sortAt[`m${i}`];
           return `<li class="sort-row${got ? " is-got" : ""}" data-sort="${i}"><p>${esc(nice(en))}${vi(v)}</p>${got ? `<b class="sort-tag is-${kind}">${kind === "plot" ? "Plot" : "Opinion"}</b>`
             : `<span class="sort-opts"><button type="button" data-sort-pick="plot"${miss === "plot" ? ' disabled data-state="wrong"' : ""}>Plot <span lang="vi">Cốt truyện</span></button><button type="button" data-sort-pick="opinion"${miss === "opinion" ? ' disabled data-state="wrong"' : ""}>Opinion <span lang="vi">Ý kiến</span></button></span>`}</li>`;
         }).join("")}</ol><p class="got" aria-live="polite">${done} of ${R.sort.length} sorted <span lang="vi">câu đã xếp</span></p></div>
       <p class="source">${esc(R.source)}</p>`, " data-reading");
  }
  const matchAt = {};
  function listening(Li) {
    const done = Li.match.filter((m, i) => matchAt[i] === m.answer).length;
    return section("filmclub", "", `Listening: ${Li.title}`, `Nghe: ${Li.titleVi}`,
      `<p class="how">Listen to Kate and Ed, then match each part of the film to what they thought.${vi("Nghe Kate và Ed nói chuyện, rồi nối mỗi phần của phim với nhận xét của hai bạn.")}</p>
       <div class="club-wrap"><div class="club-card"><img src="${Li.image}" alt=""><dl>${Li.match.map((m, i) => {
           const got = matchAt[i] === m.answer, miss = matchAt[`m${i}`] || [];
           return `<div class="cm${got ? " is-got" : ""}" data-cm="${i}"><dt>${esc(m.part)}${vi(m.partVi)}</dt><dd>${got ? `<b>${esc(m.answer)}</b>`
             : `<span class="cm-opts">${Li.opinions.map(([o]) => `<button type="button" data-cm-pick="${esc(o)}"${miss.includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</span>`}</dd></div>`;
         }).join("")}</dl><p class="got" aria-live="polite">${done} of ${Li.match.length} matched <span lang="vi">ô đã nối</span></p></div>
       <ol class="transcript">${Li.lines.map(([who, en, v]) => `<li class="${who === "Kate" ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</li>`).join("")}</ol></div>
       <p class="source">${esc(Li.source)}</p>`, " data-filmclub");
  }
  const notesOpen = {};
  function writing(W) {
    return section("reviewcard", "", `Writing: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">Kate made notes. Say each note as a sentence, then open it to check.${vi("Kate ghi chú ngắn. Em nói mỗi ghi chú thành câu, rồi mở ra để kiểm tra.")}</p>
       <div class="stub-head"><img src="${W.image}" alt=""><p>${esc(W.who)}</p></div>
       ${W.parts.map(([id, en, v]) => `<div class="stub-part"><h4>${esc(en)}${vi(v)}</h4><ol>${W.notes.map((n, i) => (n.part !== id ? "" : `<li class="stub-row${notesOpen[i] ? " is-open" : ""}" data-note="${i}"><p class="stub-note">${esc(nice(n.note))}</p>
         ${notesOpen[i] ? listen(n.line, n.lineVi, "say say-full")
           : `<button type="button" class="stub-open" data-note-open="${i}">Write it out <span lang="vi">Viết thành câu</span></button>`}</li>`)).join("")}</ol></div>`).join("")}
       <p class="source">${esc(W.source)}</p>`, " data-writing");
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="song-words">${S.listenFor.map((x) => `<span class="tape is-small">${esc(nice(x))}</span>`).join("")}</p>
       <p class="source">Student Book page ${esc(S.page)}. <span lang="vi">Sách học sinh trang ${esc(S.page)}.</span></p></div>`);
  }
  function riddleBlock(L) {
    return section("riddles", "", "What is it?", "Đó là gì?",
      `<p class="how">Read the two clues. What is it? Open the box to check.${vi("Đọc hai gợi ý. Đó là đồ vật gì? Mở hộp để kiểm tra.")}</p>
       <ol class="riddle-list">${L.riddles.map((r, i) => `<li><details><summary><span class="riddle-no" aria-hidden="true">${i + 1}</span><span>${esc(nice(r.clue))}${vi(r.clueVi)}</span></summary>
         <div class="riddle-answer"><img src="${r.image}" alt="">${listen(`It’s a ${r.thing}!`, "", "say say-riddle")}</div></details></li>`).join("")}</ol>`);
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
    return section("sealcheck", "practice", "Seal check", "Kiểm tra trước khi niêm phong",
      `<p class="seal-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="seal-dots" aria-hidden="true">${list.map((x, k) => `<i class="${store.ticked("done").has(x.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="paper" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("mending", "", "Mend the label", "Sửa nhãn bị sai",
      `<div class="mend-card"><p class="mend-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say mend-right")}<p class="mend-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="hatch"><div class="hatch-text"><p class="hatch-kicker"><span class="hatch-no" aria-hidden="true">${esc(L.id)}</span>Compartment ${esc(L.id)} · Lesson ${esc(L.id)} <span lang="vi">Ngăn ${esc(L.id)} · Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="hatch-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="hatch-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <div class="hatch-port"><img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}${L.song ? songBlock(L.song) : ""}
      ${vocab(L)}${labelMaker(L)}${L.builder ? packing(L) : ""}${L.writing ? writing(L.writing) : ""}${L.riddles ? riddleBlock(L) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "Go to Opening Day" : `On to compartment ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến Ngày mở hộp" : `Sang ngăn ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- Opening Day 2076 (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const found = () => store.ticked("unpacked");
  function finalQ() { return POOL[store.get("finalAt", 0) % POOL.length]; }
  let fresh = false;
  function openingDay() {
    const f = found(), full = f.size >= ITEMS.length;
    return `<div class="opening${full ? " is-empty" : ""}${full && fresh ? " is-fresh" : ""}" id="opening">
      <div class="opening-top"><img class="opening-bg" src="${U.final.stop}" alt="">
        <div class="capsule-open" aria-hidden="true"><span class="co-lid"></span><span class="co-body"><span class="co-fill" style="--left:${(ITEMS.length - f.size) / ITEMS.length}"></span></span></div>
        <p class="opening-year" aria-hidden="true">2076</p></div>
      <ol class="museum" aria-label="Things on the museum table">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="exhibit${on ? " is-out" : ""}">${on ? `<img src="${w.image}" alt=""><span class="exhibit-label">${esc(nice(w.word))}</span>` : `<span class="exhibit-wait" aria-hidden="true">?</span><span class="sr">Still in the capsule</span>`}</li>`;
      }).join("")}</ol>
      <div class="opening-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="opening-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="opening-done">${SEAL("big-seal")}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-final-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="paper opening-q" data-flow="final"><p class="how">${esc(COL.how)}</p>${question(finalQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="hatch is-final"><div class="hatch-text"><p class="hatch-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">Opening Day, 2076${vi("Ngày mở hộp, năm 2076")}</h2><p class="hatch-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${section("opening-panel", "", "Unpack the capsule", "Lấy đồ ra khỏi hộp", openingDay())}
      ${section("letters", "", "One letter from every compartment", "Mỗi ngăn một lá thư", `<ol class="letter-row">${F.summary.map((s, i) => `<li class="letter-card c-${hue(i)}"><h4><span class="letter-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="letter-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="drawer again"><summary>Read the postcards again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the archive drawer (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((x) => f === "all" || x.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">The archive${vi("Kho lưu trữ: ngân hàng câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((x) => `<li class="paper">${question(x)}</li>`).join("")}</ol></section>`;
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#c98a62", cool: C.accent2, good: "#2f7a4a", bad: C.wax, wood: C.soil, sky: "#24405a", display: "Unbounded", read: "Bitter" } });
    /* bring the open compartment into view along the capsule only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .capsule-body"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the letter (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="letter d-${c}" data-dir="${v.dir || ""}">
      <header class="letter-top"><p><span class="letter-dear">Dear Future,</span> Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="letter-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="letter-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="letter-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="letter-text">${sl.top ? `<p class="letter-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b>${sl.means ? ` = <span lang="vi">${esc(sl.means)}</span>` : ""}</p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="letter-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="letter-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="letter-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="seal-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "A letter to the future" });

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
        const f = found(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("unpacked", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (found().size >= ITEMS.length) { fresh = true; store.set("finalAt", store.get("finalAt", 0) + 1); $("#opening").outerHTML = openingDay(); return; }
        }
      }
      store.set("finalAt", store.get("finalAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-final-next>${ok ? "Next thing" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".tag");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-read");
    if (!btn.querySelector(".tag-seal")) btn.insertAdjacentHTML("beforeend", SEAL("tag-seal"));
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = readIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) {
      picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-pack]").outerHTML = packing(K.lesson(d.lesson));
      const b = $(`[data-pack="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".sealcheck").outerHTML = practice(L); return; }
    if (d.finalNext != null || d.finalReset != null) { if (d.finalReset != null) { store.set("unpacked", []); store.set("finalAt", 0); } fresh = false; $("#opening").outerHTML = openingDay(); return; }
    if (d.sortPick != null) {
      const row = t.closest("[data-sort]"), i = +row.dataset.sort, L = LESSONS.find((x) => x.reading), S = L.reading.sort[i];
      if (d.sortPick === S[1]) { sortAt[i] = S[1]; autoSay(K.plain(`${S[0]} ${S[1] === "plot" ? "Plot." : "Opinion."}`)); } else sortAt[`m${i}`] = d.sortPick;
      t.closest("[data-reading]").outerHTML = reading(L.reading); const nx = $(`[data-sort="${i}"] button:not([disabled])`) || $(`[data-sort="${i + 1}"] button`); if (nx) nx.focus(); return;
    }
    if (d.cmPick != null) {
      const row = t.closest("[data-cm]"), i = +row.dataset.cm, L = LESSONS.find((x) => x.listening), M = L.listening.match[i];
      if (d.cmPick === M.answer) { matchAt[i] = M.answer; autoSay(K.plain(L.listening.lines[M.line][1])); } else matchAt[`m${i}`] = [...(matchAt[`m${i}`] || []), d.cmPick];
      t.closest("[data-filmclub]").outerHTML = listening(L.listening); const nx = $(`[data-cm="${i}"] button:not([disabled])`) || $(`[data-cm="${i + 1}"] button`); if (nx) nx.focus(); return;
    }
    if (d.noteOpen != null) {
      const L = LESSONS.find((x) => x.writing); notesOpen[d.noteOpen] = true; const N = L.writing.notes[+d.noteOpen]; autoSay(K.plain(N.line));
      t.closest("[data-writing]").outerHTML = writing(L.writing); const b = $(`[data-note="${d.noteOpen}"] .say`); if (b) b.focus();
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
