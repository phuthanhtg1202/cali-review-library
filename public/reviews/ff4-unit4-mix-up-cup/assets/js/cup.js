/* Mix-Up Cup: this unit's own design.
   A Saturday kids' tournament in the park. The lesson menu is a knockout bracket chalked on the pitch: six match cards
   (Round 1 to the Final) joined by bracket lines that run to a gold cup; each card's scoreboard counts the words heard
   and turns to WON once they are all heard. Words are printed on the backs of team shirts and get their number once heard,
   grammar is a coach's magnetic tactics board whose step-by-step slides are drawn as a clipboard with a line of pitch cones,
   the builders are a name-tag maker, and the big review empties the lost-property bin onto the owners' pegs.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const KITS = ["gold", "grape", "sky", "cobalt", "ball", "lime"];
  const kit = (i) => KITS[((i % KITS.length) + KITS.length) % KITS.length];
  const ROUNDS = [["Round 1", "Vòng 1"], ["Round 2", "Vòng 2"], ["Round 3", "Vòng 3"], ["Quarter-final", "Tứ kết"], ["Semi-final", "Bán kết"], ["Final", "Chung kết"]];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const WHISTLE = '<svg class="whistle" viewBox="0 0 32 24" aria-hidden="true"><circle cx="11" cy="14" r="7"/><path d="M15 8h14v6H17"/><circle cx="11" cy="14" r="2.2"/></svg>';
  const CUP = '<svg class="cup-ico" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 6h16v8a8 8 0 0 1-16 0z"/><path d="M12 9H6a5 5 0 0 0 6 7M28 9h6a5 5 0 0 1-6 7"/><path d="M20 22v6M14 34h12l-2-6h-8z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure as round magnets on the tactics board; one line per rule */
  const formula = (src) => String(src || "").split("\n").map((rule) => `<p class="formula">${rule.split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="magnet">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<div class="plays"><p class="plays-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="pl-no" aria-hidden="true">${i + 1}</span><span class="pl-from">${esc(nice(a))}</span><span class="pl-to" aria-hidden="true">→</span><span class="pl-into">${esc(nice(b))}</span>
      <span class="pl-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="pitch-part ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="part-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: cup day in the park ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-board" aria-hidden="true"><span>HOME</span><b>0</b><i>:</i><b>0</b><span>AWAY</span></p>
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${WHISTLE}${esc(H.start)} <span lang="vi">Bắt đầu trận đấu</span></button>
      </div>`;
  }

  /* ---------- the knockout bracket (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const matches = LESSONS.map((L, i) => {
      const n = heardIn(L), won = n >= L.words.length, [r, rv] = ROUNDS[i] || [`Match ${i + 1}`, `Trận ${i + 1}`];
      return `<li class="tie"><button type="button" class="match k-${kit(i)}${won ? " is-won" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(r)}, lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard${won ? ", won" : ""}">
        <span class="match-round" aria-hidden="true">${esc(r)}<i lang="vi">${esc(rv)}</i></span>
        <img class="match-pic" src="${L.stop || L.words[0].image}" alt="">
        <span class="match-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="match-score" aria-hidden="true"><b>${n}</b><i>–</i><b>${L.words.length}</b>${won ? '<span class="won">WON</span>' : ""}</span></button></li>`;
    }).join("");
    const after = [["review", "Lost property", "Đồ thất lạc", "bin"], ["bank", "Referee’s quiz", "Câu hỏi trọng tài", "ref"], ["games", "Games", "Trò chơi", "play"]]
      .map(([v, t, tv, c]) => `<li class="after"><button type="button" class="after-btn a-${c}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${c === "bin" ? CUP : ""}<span>${esc(nice(t))}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="bracket-wrap"><ol class="bracket" aria-label="Lessons: the knockout bracket">${matches}</ol><ol class="afters" aria-label="Review, questions and games">${after}</ol></div>`;
  }

  /* ---------- team shirts (words) ---------- */
  function shirt(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), num = i + 1;
    return `<li class="shirt k-${kit(i + LESSONS.indexOf(L))}${heard ? " is-heard" : ""}">
      <button type="button" class="shirt-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="shirt-body"><span class="shirt-pic"><img src="${w.image}" alt="" loading="lazy"></span>
          <span class="shirt-num" aria-hidden="true">${heard ? num : ""}</span></span>
        <span class="shirt-name">${esc(nice(w.word))}</span><span class="shirt-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.from && w.from !== w.word ? `<p class="shirt-note">${esc(w.from)} → <b>${esc(w.word)}</b></p>` : ""}
      ${w.model ? `<button type="button" class="shirt-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("kit-room", "vocab", "The kit room: words", "Phòng đồng phục: từ vựng",
      `<p class="how">Tap a shirt to hear the word. A shirt you hear gets its number.${vi("Chạm vào áo để nghe từ. Áo nào đã nghe sẽ được in số.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} shirts numbered <span lang="vi">áo đã in số</span></p>
       <ul class="shirt-rack" style="--cols:${L.cols || 3}">${L.words.map((w, i) => shirt(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the tactics board (grammar) ---------- */
  function tactics(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("tactics", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="board-row">${G.steps.map((s, i) => `<li class="board k-${kit(i + 2)}">
          <div class="board-top"><span class="board-no" aria-hidden="true">${i + 1}</span><p class="board-step">${esc(nice(s.step))}</p></div>
          <div class="board-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="board-face"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="board-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="board-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="board-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${WHISTLE}Play it step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the name-tag maker (builders) ---------- */
  const picks = {};
  function tagMaker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const owner = B.pickers[1].options[p[1]] || {}, whose = L.id === "2";
    return panel("tagger", "", whose ? "The name-tag maker: whose is it?" : "Match report: how did they play?", whose ? "Làm thẻ tên: của ai?" : "Tường thuật trận: họ chơi thế nào?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="tagger-set"><div class="tagger-pad">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="tagger-out"><div class="tagger-pics"><img class="tagger-thing" src="${pic}" alt="">${whose && owner.image ? `<img class="tagger-owner" src="${owner.image}" alt="">` : ""}</div>
         <div class="tagger-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi], k) => `<button type="button" class="tag-line${k ? " is-tag" : ""}" data-say="${esc(K.plain(K.sentence(s)))}"><span class="tag-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-tagger="${esc(L.id)}"`);
  }

  /* ---------- story (match highlights), song, chant, sound goals, magazine, who plays what, It's or Its ---------- */
  const MINUTES = ["1’", "12’", "40’", "45’", "46’", "50’"];
  function storyBlock(st) {
    return panel("highlights", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Watch the match highlights. Tap a line to hear it.${vi("Xem các pha nổi bật của trận đấu. Chạm vào câu để nghe.")}</p>
       <ol class="replay-row">${st.panels.map((p, i) => `<li class="replay"><figure><div class="replay-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="replay-min" aria-hidden="true">${MINUTES[i] || ""}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${st.source ? `<p class="source">${esc(st.source)} <span lang="vi">${esc(st.sourceVi || "")}</span></p>` : ""}`);
  }
  const songHeard = {};
  function songBlock(L) {
    const S = L.song, got = songHeard[L.id] || (songHeard[L.id] = new Set());
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><img src="${S.image}" alt="" loading="lazy"><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <ul class="song-words">${S.listenFor.map((x) => `<li><button type="button" class="pick" data-song="${esc(L.id)}" data-w="${esc(x)}" aria-pressed="${got.has(x)}"><span>${esc(x)}</span></button></li>`).join("")}</ul>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words and music are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời và nhạc có trong sách.</span></p></div></div>`, " data-songbox");
  }
  function chantBlock(c) {
    return panel("chant", "", `Chant: ${c.title}`, `Bài vè: ${c.titleVi}`, `<div class="chant-card"><img src="${c.image}" alt="" loading="lazy">${listen(c.en, c.vi, "say say-chant")}</div>
      <p class="source">${esc(c.source)} <span lang="vi">${esc(c.sourceVi)}</span></p>`);
  }
  const goalState = {};
  function soundGoals(L) {
    const S = L.sorter;
    return panel("goals", "", "Sound goals: b, v, w or p?", "Khung thành âm: b, v, w hay p?",
      `<p class="how">Hear the word, then shoot it into the right goal.${vi("Nghe từ, rồi sút vào đúng khung thành.")}</p>
       <ol class="goal-row">${S.items.map((it, i) => { const st = goalState[i] || {}, miss = st.miss || [];
         return `<li class="goal-item${st.ok ? " is-in" : ""}" data-goal="${i}"><img src="${it.image}" alt="">${listen(it.word, "", "say say-goal")}
           ${st.ok ? `<p class="goal-got"><b>${esc(it.answer)}</b>: ${esc(it.word)}${vi(it.vi)}</p>` : `<div class="goal-nets" role="group" aria-label="Which sound starts ${esc(it.word)}?">${S.options.map((o) => `<button type="button" class="net" data-net="${esc(o)}" data-lesson="${esc(L.id)}"${miss.includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</div>`}</li>`; }).join("")}</ol>`, " data-goals");
  }
  function magazine(R) {
    return panel("magazine", "", R.title, R.titleVi,
      `<p class="how">Read one part at a time. Tap a part to hear it.${vi("Đọc từng phần. Chạm vào một phần để nghe.")}</p>
       <div class="mag-page"><p class="mag-mast" aria-hidden="true">Kids’ Sport Weekly</p>
         <ol class="mag-cols">${R.paras.map((s) => `<li class="mag-para"><img src="${s.image}" alt="" loading="lazy"><span class="mag-no" aria-hidden="true">${esc(s.name)}</span>${listen(s.en, s.vi, "say say-para")}
           ${s.q ? `<p class="mag-q">${esc(nice(s.q))}${vi(s.qVi)}</p>` : ""}</li>`).join("")}</ol></div>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const sportPick = {};
  function whoPlays(L) {
    const Ls = L.listen, sports = Ls.options.map((o) => L.words.find((w) => w.word === o)).filter(Boolean);
    return panel("whoplays", "", "Listen: who plays what?", "Nghe: ai chơi môn gì?",
      `<p class="how">Tap a friend to hear them, then pick their sport.${vi("Chạm để nghe bạn nói, rồi chọn môn thể thao của bạn ấy.")}</p>
       <ol class="who-row">${Ls.people.map((n, i) => {
         const st = sportPick[i] || {}, miss = st.miss || [];
         return `<li class="who${st.ok ? " is-done" : ""}" data-who="${i}"><img class="who-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="who-side"><p class="who-name">${esc(n.who)}</p>${listen(n.line, n.lineVi, "say say-who")}
           ${st.ok ? `<p class="who-got">${esc(nice(`${n.who}: ${n.sport}, ${n.where}`))}${vi(n.whereVi)}</p>` : `<div class="who-opts" role="group" aria-label="Pick a sport for ${esc(n.who)}">${sports.map((g) => `<button type="button" class="pick has-pic" data-sport="${esc(g.word)}" data-lesson="${esc(L.id)}"${miss.includes(g.word) ? ' disabled data-state="wrong"' : ""}><img src="${g.image}" alt=""><span>${esc(g.word)}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>
       <p class="source">${esc(Ls.source)} <span lang="vi">${esc(Ls.sourceVi)}</span></p>`, " data-whoplays");
  }
  const writeState = {};
  function itsWriter(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { places: 0, looks: 0, things: 0, colors: 0 });
    const text = `Our ${Wr.places[s.places]} is great. It’s ${Wr.looks[s.looks]}. Its ${Wr.things[s.things]} is ${Wr.colors[s.colors]}.`;
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    const marked = esc(nice(text)).replace(/It’s/g, '<mark class="m-its">It’s</mark>').replace(/Its /g, '<mark class="m-its2">Its</mark> ');
    return panel("writer", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick the parts. The sentences write themselves. Copy them into your notebook.${vi("Chọn từng phần, câu sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="tagger-pad">${row("places", Wr.places, "Place", "Nơi")}${row("looks", Wr.looks, "What is it like?", "Nó thế nào?")}${row("things", Wr.things, "Its …", "… của nó")}${row("colors", Wr.colors, "Color", "Màu")}</div>
       <div class="write-card"><img src="${Wr.image}" alt=""><div><p class="write-text">${marked}</p>${listen(text, "", "say say-write")}<p class="write-tip">${esc(nice(Wr.tip))}${vi(Wr.tipVi)}</p></div></div>`, ` data-writer="${esc(L.id)}"`);
  }

  /* ---------- questions (the referee checks) ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson) : ""}${q.speak ? listen(q.speak, "", "say say-q") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("ref-check", "practice", "Referee check", "Trọng tài kiểm tra",
      `<p class="ref-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="cones" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("var", "", o.wrong ? "Video check: spot the mistake" : "Coach’s note", o.wrong ? "Xem lại video: tìm lỗi sai" : "Lời dặn của huấn luyện viên",
      `<div class="var-card">${o.wrong ? `<p class="var-wrong"><span class="card-red" aria-hidden="true"></span><s>${esc(nice(o.wrong))}</s></p>` : ""}<div class="var-right">${o.wrong ? '<span class="card-green" aria-hidden="true"></span>' : ""}${listen(o.right, o.rightVi || "", "say oops-right")}</div><p class="var-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], [r, rv] = ROUNDS[n] || ["Match", "Trận"];
    return `<section class="lesson k-${kit(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="match-head"><div class="match-card"><p class="mh-round"><b>${esc(r)}</b><span lang="vi">${esc(rv)}</span><span class="mh-lesson">Lesson ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="mh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="mh-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <div class="match-photo"><img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? magazine(L.reading) : ""}
      ${vocab(L)}${L.song ? songBlock(L) : ""}${L.chant ? chantBlock(L.chant) : ""}${L.sorter ? soundGoals(L) : ""}${tactics(L)}${L.builder ? tagMaker(L) : ""}
      ${L.listen ? whoPlays(L) : ""}${L.writing ? itsWriter(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-match"><button type="button" data-go="${next}">${next === "review" ? "To the lost-property bin" : `Next match: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến thùng đồ thất lạc" : `Trận tiếp theo: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the lost-property bin (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const back = () => store.ticked("bin");
  function binQ() { return POOL[store.get("binAt", 0) % POOL.length]; }
  let fresh = false;
  function bin() {
    const f = back(), full = f.size >= ITEMS.length, last = store.get("binLast", -1);
    return `<div class="bin-area${full ? " is-empty" : ""}" id="bin">
      <div class="bin"><p class="bin-label" aria-hidden="true">LOST PROPERTY</p><ul class="bin-in" aria-label="Still in the bin">${ITEMS.map((w, i) => (f.has(String(i)) ? "" : `<li><img src="${w.image}" alt="${esc(w.word)}"><span class="sr">${esc(w.word)}</span></li>`)).join("") || '<li class="bin-none">Empty! <span lang="vi">Trống trơn!</span></li>'}</ul></div>
      <ol class="pegs" aria-label="Back with their owners">${ITEMS.map((w, i) => { const on = f.has(String(i));
        return `<li class="peg${on ? " is-back" : ""}${on && i === last && fresh ? " is-new" : ""}"><span class="peg-hook" aria-hidden="true"></span>${on ? `<img src="${w.image}" alt=""><span class="peg-tag"><b>${esc(nice(w.word))}</b> ${esc(nice(w.owner))}: ${esc(w.pron)}</span>${vi(w.vi)}` : `<span class="peg-empty">${i + 1}</span>`}</li>`; }).join("")}</ol>
      <div class="bin-desk">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="bin-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="bin-done">${CUP}<p class="champ">${esc(COL.cheerAll)}</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-bin-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card bin-q" data-flow="bin"><p class="how">${esc(COL.how)}${vi("Trả lời để trả món đồ tiếp theo.")}</p>${question(binQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="match-head is-final"><div class="match-card"><p class="mh-round"><b>After the final</b><span lang="vi">Sau trận chung kết</span></p><h2 id="h-review">The lost-property bin${vi("Thùng đồ thất lạc")}</h2><p class="mh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div>
        <div class="match-photo"><img src="${F.stop}" alt=""></div></header>
      ${panel("bin-part", "", "Give it back!", "Trả lại cho chủ nào!", bin())}
      ${panel("table", "", "One line from every match", "Mỗi trận một câu", `<ol class="league">${F.summary.map((s, i) => `<li class="league-row k-${kit(i)}"><h4><span class="league-no">${esc((ROUNDS[i] || ["Match"])[0])}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="league-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="pitch-part again"><summary>Watch the story again <span lang="vi">Xem lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the referee's quiz (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), all = K.questions({ shuffle: false }), list = all.filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Referee’s quiz${vi("Câu hỏi của trọng tài")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? all.length : all.filter((q) => q.lesson === v).length})</option>`).join("")}</select></label></div>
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
    fresh = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c79a10", cool: C.accent4, good: "#2f7a2a", bad: "#b3261e", wood: "#7a5a3a", sky: "#dff0ff", display: "Big Shoulders Display", read: "Archivo" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .bracket-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the coach's clipboard (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = kit(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="clip d-${c}" data-dir="${v.dir || ""}">
      <header class="clip-top"><span class="clip-clamp" aria-hidden="true"></span><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="clip-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="clip-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="clip-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="clip-text">${sl.top ? `<p class="clip-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="card-red" aria-hidden="true"></span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="clip-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="clip-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="clip-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="cone-line" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Coach’s clipboard" });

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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (b.dataset.say == null && b.dataset.passage == null) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "bin") {
      if (ok) {
        const f = back(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("bin", String(k)); store.set("binLast", k); fresh = true;
          msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))} ${esc(nice(`It’s ${ITEMS[k].pron}!`))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (back().size >= ITEMS.length) { store.set("binAt", store.get("binAt", 0) + 1); $("#bin").outerHTML = bin(); return; }
        }
      }
      store.set("binAt", store.get("binAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-bin-next>${ok ? "Next thing" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".shirt");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const num = li.querySelector(".shirt-num"); if (num) num.textContent = [...li.parentNode.children].indexOf(li) + 1;
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-tagger]").outerHTML = tagMaker(K.lesson(d.lesson)); const b = $(`[data-tagger="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writer]").outerHTML = itsWriter(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.song) { const s = songHeard[d.song]; if (s.has(d.w)) s.delete(d.w); else s.add(d.w); t.setAttribute("aria-pressed", String(s.has(d.w))); return; }
    if (d.net) {
      const li = t.closest("[data-goal]"), i = +li.dataset.goal, L = K.lesson(d.lesson), it = L.sorter.items[i];
      const st = goalState[i] || (goalState[i] = { miss: [] });
      if (d.net === it.answer) { st.ok = true; autoSay(it.word); } else st.miss.push(d.net);
      t.closest("[data-goals]").outerHTML = soundGoals(L);
      const nx = $(`[data-goals] [data-goal="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.sport) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, L = K.lesson(d.lesson), n = L.listen.people[i];
      const st = sportPick[i] || (sportPick[i] = { miss: [] });
      if (d.sport === n.sport) { st.ok = true; autoSay(`${n.who}: ${n.sport}.`); } else st.miss.push(d.sport);
      t.closest("[data-whoplays]").outerHTML = whoPlays(L);
      const nx = $(`[data-whoplays] [data-who="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".ref-check").outerHTML = practice(L); return; }
    if (d.binNext != null || d.binReset != null) { if (d.binReset != null) { store.set("bin", []); store.set("binAt", 0); store.set("binLast", -1); } fresh = false; $("#bin").outerHTML = bin(); }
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
