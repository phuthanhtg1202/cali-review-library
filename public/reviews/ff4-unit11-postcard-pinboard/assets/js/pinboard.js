/* Postcard Pinboard: this unit's own design.
   Grandma Rosa's cork pinboard of postcards, printed like hand-cut linocuts. The lesson menu is a strip of cork with red
   yarn running from pushpin to pushpin, one pinned postcard per lesson, which gets a round red postmark once every word
   in that lesson is heard. Words are postcards whose stamp corner is postmarked once heard, grammar is written as
   letters on lined paper that open step-by-step slides shaped like a big postcard with a row of stamps for progress, the
   builders are a postcard rack, and the big review pins postcards one by one on a world board.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["marigold", "brick", "sea", "postal", "plum", "moss"];
  const ink = (i) => INKS[((i % INKS.length) + INKS.length) % INKS.length];
  const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5];
  const tilt = (i) => TILT[i % TILT.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PIN = '<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path class="pin-needle" d="M12 16v13"/><circle class="pin-head" cx="12" cy="9" r="8"/><circle class="pin-shine" cx="9" cy="6.5" r="2.2"/></svg>';
  const POSTMARK = '<svg class="postmark" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25"/><circle cx="30" cy="30" r="18"/><path d="M8 26h44M8 34h44"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const sheet = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const stamp = (i, label) => `<span class="stamp i-${ink(i)}" aria-hidden="true"><span class="stamp-in">${esc(label)}</span></span>`;

  /* ---------- landing: the pinboard ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-card">
        ${stamp(0, "11")}${POSTMARK}
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <p class="landing-from" aria-hidden="true">Greetings from everywhere</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Ghim tấm đầu tiên</span></button>
      </div>`;
  }

  /* ---------- the cork strip with red yarn (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cards = LESSONS.map((L, i) => {
      const n = heardIn(L), done = n >= L.words.length;
      return `<li style="--tilt:${tilt(i)}deg"><button type="button" class="navcard i-${ink(i)}${done ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${PIN}
        <img src="${L.stop || L.words[0].image}" alt="">
        <span class="navcard-no" aria-hidden="true">${esc(L.id)}</span><span class="navcard-name" aria-hidden="true">${esc(nice(L.title))}</span>${POSTMARK}</button></li>`;
    }).join("");
    const extra = [["review", "World board", "Bảng thế giới"], ["bank", "Post office", "Bưu điện"], ["games", "Playroom", "Phòng chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="navtag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="cork"><svg class="yarn" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 Q 80 6 160 20 T 330 22 T 500 18 T 670 24 T 840 18 T 1000 22"/></svg>
      <ol class="cork-row" aria-label="Lessons">${cards}${extra}</ol></div>`;
  }

  /* ---------- postcards (words) ---------- */
  function postcard(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), long = / /.test(w.word) && /[.?]$/.test(w.word);
    return `<li class="pc${heard ? " is-heard" : ""}${long ? " is-line" : ""}" style="--tilt:${tilt(i) / 2}deg">
      <button type="button" class="pc-front" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pc-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        ${stamp(i + LESSONS.indexOf(L), L.id)}${POSTMARK}
        <span class="pc-word">${esc(nice(w.word))}</span><span class="pc-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.base ? `<p class="pc-note">${esc(w.base)} → ${esc(w.word.split(" ")[0])}</p>` : ""}
      ${w.model ? `<button type="button" class="pc-back" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /[.?]$/.test(w.word));
    return sheet("cards", "vocab", talk ? "Postcards: questions" : "Postcards: words", talk ? "Bưu thiếp: câu hỏi" : "Bưu thiếp: từ vựng",
      `<p class="how">Tap a postcard to hear it. Every postcard you hear gets a postmark.${vi("Chạm vào bưu thiếp để nghe. Tấm nào đã nghe sẽ được đóng dấu bưu điện.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} postmarked <span lang="vi">tấm đã đóng dấu</span></p>
       <ul class="pc-row${talk ? " is-talk" : ""}" style="--cols:${L.cols || 3}">${L.words.map((w, i) => postcard(w, L, i)).join("")}</ul>`);
  }

  /* ---------- letters on lined paper (grammar) ---------- */
  function letters(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return sheet("letters", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="letter-row">${G.steps.map((s, i) => `<li class="letter i-${ink(i + 1)}">
          <div class="letter-top">${stamp(i + 1, String(i + 1))}<p class="letter-step">${esc(nice(s.step))}</p>
            <div class="letter-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <div class="letter-lines"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="letter-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="letter-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="letter-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Read it step by step <span lang="vi">Đọc từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the postcard rack (builders) ---------- */
  const picks = {};
  function rack(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const who = B.pickers[0].options[p[0]] || {}, pic = r.image || L.stop, three = L.id === "3";
    return sheet("rack", "", three ? "Never done it? Use the rack" : "Ask and answer: use the rack", three ? "Chưa làm bao giờ? Dùng giá bưu thiếp" : "Hỏi và đáp: dùng giá bưu thiếp",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="rack-set"><div class="rack-pad">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="rack-card"><div class="rack-pic"><img class="rack-what" src="${pic}" alt="">${who.image ? `<img class="rack-who" src="${who.image}" alt="">` : ""}
           ${!three && r.tag ? `<span class="rack-mark is-${r.tag}" aria-hidden="true">${r.tag === "yes" ? "✓" : "✗"}</span>` : ""}</div>
         <div class="rack-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="rack-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="rack-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-rack="${esc(L.id)}"`);
  }

  /* ---------- story, song, chant, the account, the interview, the blog ---------- */
  function storyBlock(st) {
    return sheet("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look at each postcard. Tap a line to hear it.${vi("Xem từng tấm bưu thiếp. Chạm vào câu để nghe.")}</p>
       <ol class="story-row">${st.panels.map((p, i) => `<li class="scene" style="--tilt:${tilt(i) / 2}deg"><figure><div class="scene-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="scene-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 88. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 88.</span></p>`);
  }
  function songBlock(S) {
    return sheet("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       ${S.listenFor ? `<p class="song-for">${S.listenFor.map((t) => `<span class="fchip">${esc(t)}</span>`).join(" ")}</p>` : ""}
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div></div>`);
  }
  function chantBlock(c) {
    return sheet("chant", "", "Say the chant", "Đọc bài vè", `<div class="chant-card">${listen(c.en, c.vi, "say say-chant")}</div>`);
  }
  function reading(R) {
    return sheet("account", "", R.title, R.titleVi,
      `<p class="how">${esc(nice(R.topic))}${vi(R.topicVi)} Read Anna’s account one part at a time. Tap a part to hear it.${vi("Đọc bài kể của Anna từng phần một. Chạm vào để nghe.")}</p>
       <ol class="account-row">${R.paras.map((s, i) => `<li class="account-part"><img src="${s.image}" alt="" loading="lazy"><div><p class="account-h"><span class="account-no">${i + 1}</span>${esc(nice(s.head))}${vi(s.headVi)}</p>${listen(s.en, s.vi, "say say-para")}</div></li>`).join("")}</ol>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const talkPick = {};
  function interviewBlock(L) {
    return sheet("interview", "", "Interview an explorer", "Phỏng vấn nhà thám hiểm",
      `<p class="how">Tap the question and hear Nora’s answer. Has she done it? Pick yes or no.${vi("Chạm vào câu hỏi và nghe cô Nora trả lời. Cô ấy đã làm chưa? Chọn có hoặc chưa.")}</p>
       <ol class="iv-row">${L.listen.map((n, i) => {
         const st = talkPick[i] || {}, miss = st.miss || [];
         return `<li class="iv${st.ok ? " is-done" : ""}" data-iv="${i}"><img class="iv-pic" src="${n.image}" alt="">
           <div class="iv-side">${listen(`${n.q} ${n.a}`, `${n.qVi} ${n.aVi}`, "say say-iv")}
           ${st.ok ? `<p class="iv-got">${esc(nice(`${n.yes ? "Yes, she has." : "No, she hasn’t."} ${n.sum}`))}</p>`
             : `<div class="iv-opts" role="group" aria-label="Has Nora done it?">${[["yes", "Yes, she has.", "Rồi"], ["no", "No, she hasn’t.", "Chưa"]].map(([k, t, tv]) => `<button type="button" class="pick" data-iv-pick="${k}" data-lesson="${esc(L.id)}"${miss.includes(k) ? ' disabled data-state="wrong"' : ""}><span>${esc(nice(t))}</span>${vi(tv)}</button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>`, " data-interview");
  }
  const writeState = {};
  function blogText(Wr, s) { return `${Wr.topics[s.topics]} I’ve been to ${Wr.been[s.been]}. ${Wr.likes[s.likes]} I’ve never been to ${Wr.never[s.never]}, but one day soon!`; }
  function writing(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { topics: 0, been: 0, likes: 0, never: 0 });
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return sheet("blog", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick the parts. Your blog entry writes itself. Copy it into your notebook.${vi("Chọn từng phần, bài blog sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="rack-pad">${row("topics", Wr.topics, "Topic sentence", "Câu chủ đề")}${row("been", Wr.been, "I’ve been to …", "Mình đã đến …")}${row("likes", Wr.likes, "One more detail", "Thêm một chi tiết")}${row("never", Wr.never, "I’ve never been to …", "Mình chưa bao giờ đến …")}</div>
       <div class="blog-card"><p class="blog-to">My travel blog</p>${listen(blogText(Wr, s), "", "say say-blog")}<p class="blog-tip">The topic sentence comes first. Then add the details.${vi("Câu chủ đề viết đầu tiên, sau đó thêm chi tiết.")}</p></div>`, ` data-writing="${esc(L.id)}"`);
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
    return sheet("quiz", "practice", "Postcard quiz", "Đố vui bưu thiếp",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <ol class="quiz-stamps" aria-hidden="true">${list.map((q, k) => `<li class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></li>`).join("")}</ol>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return sheet("oops", "", o.wrong ? "Return to sender: spot the mistake" : "Remember", o.wrong ? "Gửi trả lại: tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><span class="oops-tag" aria-hidden="true">Return</span><s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="oops-right">${o.wrong ? '<span class="oops-tag is-ok" aria-hidden="true">Delivered</span>' : ""}${listen(o.right, o.rightVi || "", "say oops-say")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson i-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><div class="lesson-card">${stamp(n, L.id)}<div>
          <p class="lesson-no">Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="lesson-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <div class="lesson-pin" style="--tilt:${tilt(n + 2)}deg">${PIN}<img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${letters(L)}${L.builder ? rack(L) : ""}
      ${L.listen ? interviewBlock(L) : ""}${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-pin"><button type="button" data-go="${next}">${next === "review" ? "Go to the world board" : `Next postcard: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến bảng thế giới" : `Tấm tiếp theo: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the world board (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const pinned = () => store.ticked("board");
  function boardQ() { return POOL[store.get("boardAt", 0) % POOL.length]; }
  let fresh = false;
  function board() {
    const f = pinned(), full = f.size >= ITEMS.length;
    return `<div class="world${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="world">
      <ol class="world-grid" aria-label="World board">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="slot${on ? " is-pinned" : ""}" style="--tilt:${tilt(i)}deg">${on ? `${PIN}<span class="slot-pic"><img src="${w.image}" alt=""></span><span class="slot-cap">${esc(nice(w.word))}${vi(w.vi)}</span>`
          : `<span class="slot-empty"><span class="sr">empty space</span><span aria-hidden="true">${i + 1}</span></span>`}</li>`;
      }).join("")}</ol>
      <div class="world-desk">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="world-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="world-done">${POSTMARK}<p class="world-cheer">${esc(COL.cheerAll)}</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-board-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card world-q" data-flow="board"><p class="how">${esc(COL.how)}</p>${question(boardQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-world"><div class="lesson-card">${stamp(5, "★")}<div><h2 id="h-review">The world board${vi("Bảng thế giới")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${sheet("world-sec", "", "Pin every postcard", "Ghim mọi tấm bưu thiếp", board())}
      ${sheet("recap", "", "One line from every postcard", "Mỗi tấm bưu thiếp một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card i-${ink(i)}"><h4>${stamp(i, String(i + 1))} ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the post office (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Post office${vi("Bưu điện câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playroom${vi("Phòng chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#c47d14", cool: C.accent4, good: "#2f7a5c", bad: "#a3321f", wood: "#9a6b3f", sky: "#dceee9", display: "Bevan", read: "Encode Sans" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .cork"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the big postcard deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = ink(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="bigpc i-${c}" data-dir="${v.dir || ""}">
      <header class="bigpc-top"><p>${stamp(LESSONS.indexOf(L), L.id || "")}Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="bigpc-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="bigpc-face${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="bigpc-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="bigpc-text">${sl.top ? `<p class="bigpc-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="bigpc-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="bigpc-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="bigpc-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="stamp-bar" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="sb-${i % 6}${i <= v.at ? " is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Postcard" });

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
    if (kind === "board") {
      if (ok) {
        const f = pinned(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("board", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (pinned().size >= ITEMS.length) { fresh = true; store.set("boardAt", store.get("boardAt", 0) + 1); $("#world").outerHTML = board(); return; }
        }
      }
      store.set("boardAt", store.get("boardAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-board-next>${ok ? "Next postcard" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pc");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-rack]").outerHTML = rack(K.lesson(d.lesson)); const b = $(`[data-rack="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = writing(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.ivPick) {
      const li = t.closest("[data-iv]"), i = +li.dataset.iv, L = K.lesson(d.lesson), n = L.listen[i];
      const st = talkPick[i] || (talkPick[i] = { miss: [] });
      if ((d.ivPick === "yes") === n.yes) { st.ok = true; autoSay(n.yes ? "Yes, she has." : "No, she hasn’t."); } else st.miss.push(d.ivPick);
      t.closest("[data-interview]").outerHTML = interviewBlock(L);
      const nx = $(`[data-interview] [data-iv="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.boardNext != null || d.boardReset != null) { if (d.boardReset != null) { store.set("board", []); store.set("boardAt", 0); } fresh = false; $("#world").outerHTML = board(); }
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
