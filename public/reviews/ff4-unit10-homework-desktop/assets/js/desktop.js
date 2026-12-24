/* Homework Desktop: this unit's own design.
   Holly's family computer. The page is its desktop: the landing is the log-on screen over the study photo, the lesson
   menu is a row of browser-style tabs whose progress bar fills as the words are heard and turns into a green Saved tick,
   every lesson is an app window (Explorer, Writer, Checklist, Sound, Mail, Paint), words are file icons that get a Saved
   stamp, grammar is a word-processor document whose step-by-step slides come out of a printer slot, and the big review
   prints Holly's homework one page per right answer. Content comes from window.PEA_UNIT through window.PeaKit;
   window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["lime", "magenta", "yellow", "blue", "lime", "magenta"];
  const ink = (i) => INKS[i % INKS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const DOTS = '<span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  const TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((rule) => `<p class="formula">${rule.split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  /* one app window: a title bar with three dots, the app's name, then the body */
  const win = (cls, land, app, title, titleVi, body, extra = "") => `<section class="win ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
    <header class="win-bar">${DOTS}<span class="win-app">${esc(app)}</span><h3 class="win-title"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3></header>
    <div class="win-body">${body}</div></section>`;

  /* ---------- landing: the log-on screen ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="logon">
        <p class="logon-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="logon-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="logon-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <div class="logon-form" aria-hidden="true"><span class="logon-label">User</span><span class="logon-field">Holly</span>
          <span class="logon-label">Password</span><span class="logon-field is-pass">●●●●●●</span></div>
        <button class="logon-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Đăng nhập</span></button>
      </div>`;
  }

  /* ---------- browser tabs (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const tabs = LESSONS.map((L, i) => {
      const n = heardIn(L), all = L.words.length, done = n >= all;
      return `<li><button type="button" class="tab i-${ink(i)}${done ? " is-saved" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${all} words heard"><img class="tab-icon" src="${L.stop || L.words[0].image}" alt="">
        <span class="tab-text" aria-hidden="true"><span class="tab-app">${esc(L.app || `Lesson ${L.id}`)}</span><span class="tab-name">${esc(L.id)} · ${esc(nice(L.title))}</span></span>
        <span class="tab-load" aria-hidden="true">${done ? `${TICK}<b>Saved</b>` : `<i style="width:${Math.round((n / all) * 100)}%"></i>`}</span></button></li>`;
    }).join("");
    const extra = [["review", "Print room", "Phòng in"], ["bank", "Search", "Tìm câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tab-x" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="tabs-wrap"><ol class="tabs" aria-label="Lessons">${tabs}${extra}</ol></div>`;
  }

  /* ---------- file icons (words) ---------- */
  const fileName = (w) => `${K.plain(w.word).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 22)}.doc`;
  function file(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="file f-${ink(i + LESSONS.indexOf(L))}${heard ? " is-saved" : ""}">
      <button type="button" class="file-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="file-sheet"><img src="${w.image}" alt="" loading="lazy"><span class="file-stamp" aria-hidden="true">${TICK}Saved</span></span>
        <span class="file-name" aria-hidden="true">${esc(fileName(w))}</span>
        <span class="file-word">${esc(nice(w.word))}</span><span class="file-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.base ? `<p class="file-note">${esc(w.base)}</p>` : ""}
      ${w.model ? `<button type="button" class="file-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /\.$/.test(w.word));
    return win("files", "vocab", "Files", talk ? "Saved sentences" : "Word files", talk ? "Các câu đã lưu" : "Tệp từ vựng",
      `<p class="how">Tap a file to hear it. Every file you hear is saved.${vi("Chạm vào tệp để nghe. Tệp nào đã nghe sẽ được lưu.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} files saved <span lang="vi">tệp đã lưu</span></p>
       <ul class="file-grid${talk ? " is-talk" : ""}" style="--cols:${L.cols || 3}">${L.words.map((w, i) => file(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the document (grammar) ---------- */
  function documentWin(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return win("doc", "grammar", "Writer", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<div class="ruler" aria-hidden="true"></div><ol class="pages">${G.steps.map((s, i) => `<li class="page-sheet p-${ink(i + 1)}">
          <p class="page-no" aria-hidden="true">Page ${i + 1}</p><p class="page-step">${esc(nice(s.step))}</p>
          <div class="page-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
          <p class="page-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="page-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="page-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Print it step by step <span lang="vi">In từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- builders: a document toolbar (Lesson 2), a checklist app (Lesson 3) ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const check = L.id === "3";
    const chart = check && U.chores ? `<ul class="chart" aria-label="Ryan’s chart">${U.chores.map((c) => `<li class="${c.ok ? "is-ok" : "is-no"}"><span aria-hidden="true">${c.ok ? "✓" : "✗"}</span>${esc(c.label)}</li>`).join("")}</ul>` : "";
    return win(check ? "checklist" : "toolbar", "", check ? "Checklist" : "Writer", check ? "Ryan’s jobs: ask and answer" : "Who has done what?", check ? "Việc của Ryan: hỏi và đáp" : "Ai đã làm gì?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="build-set"><div class="build-pad">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}${chart}</div>
       <div class="build-doc"><img class="build-pic" src="${pic}" alt="">
         <div class="build-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="build-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="build-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-builder="${esc(L.id)}"`);
  }

  /* ---------- story (photo viewer), song (music player), chant (sound recorder) ---------- */
  function storyBlock(st) {
    return win("viewer", "story", "Photos", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look at each photo. Tap a line to hear it.${vi("Xem từng ảnh. Chạm vào câu để nghe.")}</p>
       <ol class="photo-row">${st.panels.map((p, i) => `<li class="photo"><figure><div class="photo-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="photo-no" aria-hidden="true">${i + 1} / ${st.panels.length}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 80. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 80.</span></p>`);
  }
  function songBlock(S) {
    return win("player", "", "Music", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="player-card"><span class="player-disc" aria-hidden="true">♪</span><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="player-listen">${(S.listenFor || []).map((t) => `<span class="blk"><span class="r-key">${esc(nice(t))}</span></span>`).join(" ")}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div></div>`);
  }
  function chantBlock(c) {
    const marked = esc(nice(c.en)).replace(/\b(\w*?)(ur|ir)(\w*)\b/gi, "$1<mark>$2</mark>$3");
    return win("recorder", "", "Sound", "Say the chant", "Đọc bài vè",
      `<div class="rec-card"><button type="button" class="rec-play" data-say="${esc(K.plain(c.en))}">${EAR}<span>Play</span></button>
       <p class="rec-text">${marked}</p>${vi(c.vi, "p")}<p class="source">${esc(c.source || "")} <span lang="vi">${esc(c.sourceVi || "")}</span></p></div>`);
  }

  /* ---------- reading (the mail app), listening (video calls), writing (compose) ---------- */
  function mailBlock(R) {
    const Lt = R.letter;
    return win("mail", "", "Mail", R.title, R.titleVi,
      `<p class="how">Read the steps in order. Tap a step to hear it.${vi("Đọc các bước theo thứ tự. Chạm vào một bước để nghe.")}</p>
       <ol class="mail-steps">${R.paras.map((s) => `<li class="mail-step"><span class="mail-tag" aria-hidden="true">${esc(s.tag)}</span><img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.vi, "say say-step")}</li>`).join("")}</ol>
       ${Lt ? `<div class="compose" aria-label="Holly’s email"><p class="compose-row"><b>To</b><span>${esc(Lt.to)}</span></p><p class="compose-row"><b>Subject</b><span>${esc(nice(Lt.subject))}</span></p>
         <div class="compose-body">${Lt.lines.map(([en, v]) => listen(en, v, "say say-mail")).join("")}</div><p class="compose-att"><span aria-hidden="true">+</span> robin photo <span lang="vi">ảnh chim cổ đỏ</span></p></div>` : ""}
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const callPick = {};
  function callsBlock(L) {
    const list = L.listen, uses = list.map((n) => ({ use: n.use, pic: n.pic }));
    return win("calls", "", "Video call", "Who uses it for what?", "Ai dùng máy tính để làm gì?",
      `<p class="how">Tap to hear each child, then pick the right picture.${vi("Chạm để nghe từng bạn, rồi chọn đúng bức tranh.")}</p>
       <ol class="call-row">${list.map((n, i) => {
         const st = callPick[i] || {}, miss = st.miss || [];
         const line = `Hi, I’m ${n.who}. I use a computer ${n.use} ${n.often}. This week, ${n.week}`;
         const lineVi = `Chào, mình là ${n.vi}. Mình dùng máy tính ${n.useVi} ${n.oftenVi}. ${n.weekVi}`;
         return `<li class="call${st.ok ? " is-done" : ""}" data-call="${i}"><img class="call-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="call-side"><p class="call-name">${esc(n.who)}</p>${listen(line, lineVi, "say say-call")}
           ${st.ok ? `<p class="call-got">${TICK}<span>${esc(nice(`${n.who} uses a computer ${n.use}.`))}</span></p>` : `<div class="call-opts" role="group" aria-label="Pick a picture for ${esc(n.who)}">${uses.map((u) => `<button type="button" class="pick has-pic" data-use="${esc(u.use)}" data-lesson="${esc(L.id)}"${miss.includes(u.use) ? ' disabled data-state="wrong"' : ""}><img src="${u.pic}" alt=""><span>${esc(nice(u.use))}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>
       <p class="source">Our own short listening for Student Book page 85. <span lang="vi">Bài nghe ngắn do chúng mình viết cho trang 85.</span></p>`, " data-calls");
  }
  const writeState = {};
  function writing(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { uses: 0, often: 0, week: 0, adjectives: 0 });
    const text = `I use a computer to ${Wr.uses[s.uses]}. I use it ${Wr.often[s.often]}. This week, I’ve ${Wr.week[s.week]}. My computer is ${Wr.adjectives[s.adjectives]}!`;
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return win("writing", "", "Writer", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick the parts. The document writes itself. Copy it into your notebook.${vi("Chọn từng phần, tài liệu sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="build-pad">${row("uses", Wr.uses, "to + verb", "để làm gì")}${row("often", Wr.often, "How often?", "Bao lâu một lần?")}${row("week", Wr.week, "This week, I’ve …", "Tuần này mình đã …")}${row("adjectives", Wr.adjectives, "Adjective", "Tính từ")}</div>
       <div class="write-sheet"><p class="write-h">How I use a computer</p>${listen(text, "", "say say-write")}
       <p class="write-tip">Find a noun, a verb and an adjective in your text.${vi("Tìm một danh từ, một động từ và một tính từ trong bài của em.")}</p></div>
       <p class="source">${esc(Wr.source || "")} <span lang="vi">${esc(Wr.sourceVi || "")}</span></p>`, ` data-writing="${esc(L.id)}"`);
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
    return `<section class="dialog-box" data-pea="practice" aria-label="Quiz"><header class="dialog-bar"><span aria-hidden="true">?</span> quiz.exe <span lang="vi">Câu đố</span></header>
      <div class="dialog-in"><p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
      <p class="quiz-bar" aria-hidden="true"><i style="width:${Math.round(((i + 1) / list.length) * 100)}%"></i></p>
      <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div></div></section>`;
  }
  function oops(o) {
    return `<aside class="alert" aria-label="${o.wrong ? "Spell check" : "Remember"}"><p class="alert-h"><span aria-hidden="true">!</span>${o.wrong ? "Spell check: one mistake" : "Remember"} <span lang="vi">${o.wrong ? "Kiểm tra lỗi: có một lỗi" : "Ghi nhớ"}</span></p>
      ${o.wrong ? `<p class="alert-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="alert-right">${listen(o.right, o.rightVi || "", "say oops-right")}</p><p class="alert-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></aside>`;
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson i-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><img class="lesson-icon" src="${L.stop || L.words[0].image}" alt="">
        <div><p class="lesson-path" aria-hidden="true">C:\\Homework\\Lesson ${esc(L.id)}\\${esc(L.app || "")}</p>
          <h2 id="h-${esc(L.id)}">Lesson ${esc(L.id)}: ${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="lesson-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? mailBlock(L.reading) : ""}
      ${vocab(L)}${L.song ? songBlock(L.song) : ""}${L.chant ? chantBlock(L.chant) : ""}${documentWin(L)}${L.builder ? builder(L) : ""}
      ${L.listen ? callsBlock(L) : ""}${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-tab"><button type="button" data-go="${next}">${next === "review" ? "Go to the print room" : `Open lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến phòng in" : `Mở bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the print room (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const printed = () => store.ticked("printed");
  function printQ() { return POOL[store.get("printAt", 0) % POOL.length]; }
  let fresh = false;
  function printRoom() {
    const f = printed(), full = f.size >= ITEMS.length;
    return `<div class="print${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="printRoom">
      <div class="printer-box" aria-hidden="true"><span class="printer-slot"></span><span class="printer-led${full ? " is-on" : ""}"></span></div>
      <ol class="tray" aria-label="Printed pages">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="sheet${on ? " is-on" : ""}"><span class="sheet-pic">${on ? `<img src="${w.image}" alt="">` : '<span class="sr">not printed yet</span>'}</span><span class="sheet-cap">${on ? esc(nice(w.word)) : `p. ${i + 1}`}</span>${on ? vi(w.vi) : ""}</li>`;
      }).join("")}</ol>
      <div class="print-desk">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="print-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="print-done"><p class="print-cheer">${TICK}${esc(COL.cheerAll)}</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-print-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card print-q" data-flow="print"><p class="how">${esc(COL.how)}</p>${question(printQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-print"><img class="lesson-icon" src="${F.stop}" alt=""><div><p class="lesson-path" aria-hidden="true">C:\\Homework\\Print</p>
        <h2 id="h-review">The print room${vi("Phòng in")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${win("printwin", "", "Print", "Print Holly’s homework", "In bài tập của Holly", printRoom())}
      ${win("recap", "", "Notes", "One line from every lesson", "Mỗi bài một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${ink(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="again"><summary>Look at the story again <span lang="vi">Xem lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- search (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="search-bar"><h2 id="h-bank">Search the questions${vi("Tìm câu hỏi")}</h2>
      <label><span class="search-ico" aria-hidden="true">⌕</span> Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games folder${vi("Thư mục trò chơi")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#4fb83e", cool: C.accent4, good: "#2a7d1f", bad: "#b3261e", wood: "#6b5a44", sky: "#e4f7de", display: "Tektur", read: "Inter" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .tabs-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the printer deck (grammar slides): each slide is a sheet out of the printer slot ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = ink(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="pd pd-${c}" data-dir="${v.dir || ""}">
      <header class="pd-top"><span class="pd-printer" aria-hidden="true"><span class="pd-slot"></span></span><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="pd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="pd-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="pd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="pd-text">${sl.top ? `<p class="pd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="pd-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="pd-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="pd-next" data-deck="next">${v.last ? "Done" : "Print next"} <span lang="vi">${v.last ? "Xong" : "In tiếp"}</span></button></nav>
      <ol class="pd-stack" aria-label="Page ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Page ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Printer" });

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
    if (kind === "print") {
      if (ok) {
        const f = printed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("printed", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (printed().size >= ITEMS.length) { fresh = true; store.set("printAt", store.get("printAt", 0) + 1); $("#printRoom").outerHTML = printRoom(); return; }
        }
      }
      store.set("printAt", store.get("printAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-print-next>${ok ? "Print the next page" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".file");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-saved", "just-saved");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-builder]").outerHTML = builder(K.lesson(d.lesson)); const b = $(`[data-builder="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = writing(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.use) {
      const li = t.closest("[data-call]"), i = +li.dataset.call, L = K.lesson(d.lesson), n = L.listen[i];
      const st = callPick[i] || (callPick[i] = { miss: [] });
      if (d.use === n.use) { st.ok = true; autoSay(`${n.who} uses a computer ${n.use}.`); } else st.miss.push(d.use);
      t.closest("[data-calls]").outerHTML = callsBlock(L);
      const nx = $(`[data-calls] [data-call="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".dialog-box").outerHTML = practice(L); return; }
    if (d.printNext != null || d.printReset != null) { if (d.printReset != null) { store.set("printed", []); store.set("printAt", 0); } fresh = false; $("#printRoom").outerHTML = printRoom(); }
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
