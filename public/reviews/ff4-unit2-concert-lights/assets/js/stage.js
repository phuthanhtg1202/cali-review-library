/* Concert Lights: this unit's own design.
   A night-time garden concert. The child runs the lights: the lesson menu is a mixing desk with one slider fader per lesson
   (each fader rises as that lesson's words are heard, and its lamp glows gold when it is full). Words are spotlight cards that
   light up once heard, the story is Amy's photo album, grammar is written on music sheets that open the step-by-step slides
   (a stage between velvet curtains, with footlights for progress), Lucy's calendar can be tapped, and the finale is a dark
   stage whose spotlights come on one by one. Content comes from window.PEA_UNIT through window.PeaKit;
   window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const GELS = ["gold", "plum", "coral", "teal", "rose", "sky"];
  const gel = (i) => GELS[i % GELS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const NOTE = '<svg class="note" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>';
  const LAMP = '<svg class="lamp" viewBox="0 0 40 30" aria-hidden="true"><path d="M8 4h24l-4 14H12z"/><rect x="16" y="18" width="8" height="5" rx="1"/><path d="M20 23v5"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formulaLine = (src) => String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("");
  const formula = (src) => `<div class="formula">${String(src || "").split("\n").map((ln) => `<p>${formulaLine(ln)}</p>`).join("")}</div>`;
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : "");
  const block = (cls, land, title, titleVi, body, extra = "") => `<section class="act-part ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="part-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const source = (en, v) => (en ? `<p class="source">${esc(nice(en))}${vi(v)}</p>` : "");

  /* ---------- landing: the garden stage ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span class="ticket-stub" aria-hidden="true">Act 1</span><span>${esc(H.start)} <span lang="vi">Bật đèn!</span></span></button>
      </div>`;
  }

  /* ---------- the mixing desk (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const faders = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length, pct = Math.round((n / L.words.length) * 100);
      return `<li><button type="button" class="fader g-${gel(i)}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Act ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="fader-lamp" aria-hidden="true"></span>
        <span class="fader-track" aria-hidden="true"><span class="fader-fill" data-pct="${pct}" style="height:${pct}%"></span><span class="fader-knob" style="bottom:calc(${pct}% - 9px)"></span></span>
        <span class="fader-no" aria-hidden="true">Act ${esc(L.id)}</span><span class="fader-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Finale", "Màn kết"], ["bank", "Box office", "Quầy câu hỏi"], ["games", "Encore", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="desk-key" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="desk-wrap"><p class="desk-label" aria-hidden="true">Lights</p><ol class="desk" aria-label="Lessons">${faders}${extra}</ol></div>`;
  }

  /* ---------- spotlight cards (words) ---------- */
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), long = / /.test(w.word) && /\.$/.test(w.word);
    return `<li class="spot g-${gel(i + LESSONS.indexOf(L))}${heard ? " is-lit" : ""}${long ? " is-line" : ""}">
      <button type="button" class="spot-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="spot-cone" aria-hidden="true"></span>
        <span class="spot-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        ${w.tag ? `<span class="spot-tag">${esc(w.tag)}</span>` : ""}
        <span class="spot-word">${esc(nice(w.word))}</span><span class="spot-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? (long ? `<p class="spot-rule">${esc(nice(w.model))}</p>` : `<button type="button" class="spot-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>`) : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /\.$/.test(w.word));
    return block("spots", "vocab", talk ? "In the spotlight: sentences" : "In the spotlight: words", talk ? "Dưới ánh đèn: mẫu câu" : "Dưới ánh đèn: từ vựng",
      `<p class="how">Tap a card to hear it. Every card you hear lights up.${vi("Chạm vào thẻ để nghe. Thẻ nào đã nghe sẽ sáng đèn.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} lights on <span lang="vi">đèn đã sáng</span></p>
       <ul class="spot-row${talk ? " is-talk" : ""}" style="--cols:${L.cols || 3}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }

  /* ---------- music sheets (grammar) ---------- */
  function sheets(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return block("sheets", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sheet-row n-${G.steps.length}">${G.steps.map((s, i) => `<li class="sheet g-${gel(i + 1)}">
          <div class="sheet-top"><span class="sheet-no" aria-hidden="true">${NOTE}<b>${i + 1}</b></span><p class="sheet-step">${esc(nice(s.step))}</p></div>
          <div class="sheet-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="sheet-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="sheet-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="sheet-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Rehearse step by step <span lang="vi">Tập từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the set list (builders) ---------- */
  const picks = {};
  function setlist(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const who = B.pickers[0].options[p[0]] || {};
    const six = L.id === "6";
    return block("setlist", "", six ? "Choose a girl: ask and answer" : "Who played what?", six ? "Chọn một bạn: hỏi và trả lời" : "Ai đã chơi nhạc cụ gì?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="set-box"><div class="set-pad">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="set-stage"><div class="set-pic">${six && who.image ? `<img class="set-who" src="${who.image}" alt="">` : ""}<img class="set-what" src="${pic}" alt="">${six && r.tag ? `<span class="set-tick is-${r.tag}" aria-hidden="true">${r.tag === "yes" ? "✓" : "✗"}</span>` : ""}</div>
         <div class="set-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="set-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="set-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>
       ${six ? girlTable() : ""}`, ` data-set="${esc(L.id)}"`);
  }
  function girlTable() {
    const G = U.girls || [], A = U.asks || [];
    return `<div class="girl-table" role="region" aria-label="Choose a girl"><table><thead><tr><th scope="col"><span class="sr">Question</span></th>${G.map((g) => `<th scope="col"><img src="${g.image}" alt=""><span>${esc(g.name)}</span></th>`).join("")}</tr></thead>
      <tbody>${A.map((a) => `<tr><th scope="row">${a.can ? "can " : ""}${esc(a.label)}</th>${G.map((g) => `<td class="${g[a.key] ? "is-yes" : "is-no"}">${g[a.key] ? "✓" : "✗"}<span class="sr">${g[a.key] ? "yes" : "no"}</span></td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="how">Play with a friend: choose a girl, but don’t say her name. Your friend asks and guesses.${vi("Chơi với bạn: chọn một bạn gái nhưng đừng nói tên. Bạn em hỏi rồi đoán.")}</p></div>`;
  }

  /* ---------- the photo album (story) ---------- */
  function album(st) {
    return block("album", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look at Amy’s photos. Tap a line to hear it.${vi("Xem ảnh của Amy. Chạm vào câu để nghe.")}</p>
       <ol class="album-row">${st.panels.map((p, i) => `<li class="photo"><figure><div class="photo-frame"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="photo-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${source("Our own short telling of the story on Student Book page 16.", "Câu chuyện kể ngắn do chúng mình viết theo trang 16.")}`);
  }

  /* ---------- Lucy's calendar ---------- */
  const calPick = {};
  function calendarBlock(L) {
    const Cl = L.calendar, at = calPick[L.id] != null ? calPick[L.id] : 0, ev = Cl.events[at];
    const cells = [];
    for (let i = 0; i < Cl.first; i++) cells.push('<li class="cal-empty" aria-hidden="true"></li>');
    for (let d = 1; d <= Cl.days; d++) {
      const k = Cl.events.findIndex((e) => e.day === d), today = d === Cl.today;
      cells.push(k >= 0 ? `<li><button type="button" class="cal-day has-ev${k === at ? " is-on" : ""}" data-cal="${k}" data-lesson="${esc(L.id)}" aria-pressed="${k === at}"><b>${d}</b><span>${esc(nice(Cl.events[k].name))}</span></button></li>`
        : `<li class="cal-day${today ? " is-today" : ""}"><b>${d}</b>${today ? "<span>Today</span>" : ""}</li>`);
    }
    return block("calendar", "", Cl.title, Cl.titleVi,
      `<p class="how">Today is the ${Cl.today}st. Tap a day with a note. When was it?${vi(`Hôm nay là ngày ${Cl.today}. Chạm vào ngày có ghi chú. Chuyện đó xảy ra khi nào?`)}</p>
       <div class="cal-box"><div class="cal-sheet"><p class="cal-month">${esc(Cl.month)}</p>
         <ol class="cal-head" aria-hidden="true">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<li>${d}</li>`).join("")}</ol>
         <ol class="cal-grid">${cells.join("")}</ol></div>
         <div class="cal-event"><img src="${ev.image}" alt=""><p class="cal-when">${esc(ev.when)}</p>${listen(ev.en, ev.vi, "say say-cal")}</div></div>`, ` data-calendar="${esc(L.id)}"`);
  }

  /* ---------- the book's other parts: song, chant, poem, listening, writing ---------- */
  function songBlock(S) {
    return block("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><img src="${S.image}" alt=""><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="listen-for">${S.listenFor.map((w) => `<span>${esc(nice(w))}</span>`).join("")}</p>
       ${source(`Student Book page ${S.page}. The song’s words are in the book.`, `Sách học sinh trang ${S.page}. Lời bài hát có trong sách.`)}</div></div>`);
  }
  function chantBlock(c) {
    const marked = esc(nice(c.en)).replace(new RegExp(`\\b(${c.marks.join("|")})\\b`, "g"), "<mark>$1</mark>");
    return block("chant", "", "Say the night chant", "Đọc bài đồng dao ban đêm",
      `<div class="chant-card"><img src="${c.image}" alt=""><div><p class="chant-text">${marked}</p>${vi(c.vi, "p")}${listen(c.en, "", "say say-chant")}${source(c.source, c.sourceVi)}</div></div>`);
  }
  function poem(R) {
    return block("poem", "", R.title, R.titleVi,
      `<p class="how">${esc(nice(R.topic))}${vi(R.topicVi)}</p>
       <ol class="verse-row">${R.paras.map((p) => `<li class="verse"><img src="${p.image}" alt="" loading="lazy"><div><p class="verse-name">${esc(p.name)}</p>${listen(p.en, p.vi, "say say-verse")}</div></li>`).join("")}</ol>
       <h4 class="match-h">Match the questions and answers <span lang="vi">Nối câu hỏi với câu trả lời</span></h4>
       <ol class="qa-row">${R.match.map((m, i) => `<li><details><summary>${esc(nice(m.q))}${vi(m.vi)}</summary><p class="qa-a">${esc(nice(m.a))}${vi(m.aVi)}</p></details></li>`).join("")}</ol>
       ${source(R.source, R.sourceVi)}`);
  }
  const heardPick = {};
  function listening(L) {
    const Ls = L.listening, pics = Ls.parts.map((p) => ({ pick: p.pick, image: p.image }));
    const order = [...pics.slice(2), ...pics.slice(0, 2)];
    return block("radio", "", `Listen: ${Ls.title}`, `Nghe: ${Ls.titleVi}`,
      `<p class="how">${esc(Ls.how)}${vi(Ls.howVi)}</p>
       <ol class="hear-row">${Ls.parts.map((p, i) => {
         const st = heardPick[i] || {}, miss = st.miss || [];
         return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><p class="hear-no">Part ${i + 1}</p>
           <button type="button" class="say say-hear" data-say="${esc(K.plain(p.en))}">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
           ${st.ok ? `<p class="hear-got"><img src="${p.image}" alt=""><span>${esc(nice(p.en))}${vi(p.vi)}</span></p>`
             : `<div class="hear-opts" role="group" aria-label="Pick the picture for part ${i + 1}">${order.map((o) => `<button type="button" class="pick has-pic" data-heard="${esc(o.pick)}" data-lesson="${esc(L.id)}"${miss.includes(o.pick) ? ' disabled data-state="wrong"' : ""}><img src="${o.image}" alt="${esc(o.pick)}"></button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>
       <h4 class="match-h">True or false? <span lang="vi">Đúng hay sai?</span></h4>
       <ol class="qa-row">${Ls.checks.map((c) => `<li><details><summary>${esc(nice(c.line))}${vi(c.vi)}</summary><p class="qa-a">${c.answer ? "True" : `False. ${esc(nice(c.fix || ""))}`}</p></details></li>`).join("")}</ol>
       ${source(Ls.source, Ls.sourceVi)}`, " data-listening");
  }
  const spelled = {};
  function writing(L) {
    const Wr = L.writing, s = spelled[L.id] || (spelled[L.id] = {});
    return block("writing", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">${esc(Wr.rule)}${vi(Wr.ruleVi)}</p>
       <p class="how">Double the last letter or not? Tap a word to see.${vi("Gấp đôi chữ cuối hay không? Chạm vào từ để xem.")}</p>
       <ul class="ing-row">${Wr.verbs.map((v, i) => `<li><button type="button" class="ing${s[i] ? (v.double ? " is-double" : " is-plain") : ""}" data-ing="${i}" data-lesson="${esc(L.id)}" aria-pressed="${!!s[i]}">
         <b>${esc(v.base)}</b>${s[i] ? `<span class="ing-to">${esc(v.ing)}</span><span class="ing-why">${v.double ? "Double it" : "Just add -ing"}: ${esc(v.why)}${vi(v.whyVi)}</span>` : '<span class="ing-to">+ ing = ?</span>'}</button></li>`).join("")}</ul>
       <div class="write-card"><p class="write-frame">${esc(nice(Wr.frame))}${vi(Wr.frameVi)}</p>${listen(Wr.model, Wr.modelVi, "say say-write")}
         <p class="write-tip">Write your own two sentences in your notebook.${vi("Viết hai câu của em vào vở nhé.")}</p></div>`, ` data-writing="${esc(L.id)}"`);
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
    return block("rehearsal", "practice", "Rehearsal", "Buổi tập dượt",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="footlights" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return block("wrongnote", "", o.wrong ? "Wrong note! Spot the mistake" : "Remember", o.wrong ? "Lạc nhịp! Tìm lỗi sai" : "Ghi nhớ",
      `<div class="wrong-card">${o.wrong ? `<p class="wrong-bad"><span class="tag-x" aria-hidden="true">✗</span><s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="wrong-good">${o.wrong ? '<span class="tag-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say oops-right")}</p><p class="wrong-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="act g-${gel(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="act-head"><div class="act-card"><p class="act-no" aria-hidden="true"><span>Act</span><b>${esc(L.id)}</b></p><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="act-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="act-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <div class="act-pic"><img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? album(L.story) : ""}${L.reading ? poem(L.reading) : ""}
      ${vocab(L)}${L.calendar ? calendarBlock(L) : ""}${L.song ? songBlock(L.song) : ""}${L.chant ? chantBlock(L.chant) : ""}${sheets(L)}${L.builder ? setlist(L) : ""}
      ${L.listening ? listening(L) : ""}${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-act"><button type="button" data-go="${next}">${next === "review" ? "Go to the finale" : `Next: Act ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến màn kết" : `Tiết mục tiếp: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the finale: light the stage (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("lights");
  function finaleQ() { return POOL[store.get("lightAt", 0) % POOL.length]; }
  let fresh = false;
  function finale() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="finale${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="finale">
      <ol class="rig" aria-label="Stage spotlights">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="rig-spot${on ? " is-on" : ""}">${LAMP}<span class="rig-beam" aria-hidden="true"></span><span class="rig-pic">${on ? `<img src="${w.image}" alt="">` : '<span class="sr">light off</span>'}</span><span class="rig-cap">${on ? esc(nice(w.word)) : i + 1}</span>${on ? vi(w.vi) : ""}</li>`;
      }).join("")}</ol>
      <div class="finale-host">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="finale-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="finale-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-lights-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card finale-q" data-flow="finale"><p class="how">${esc(COL.how)}</p>${question(finaleQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="act-head is-finale"><div class="act-card"><div><h2 id="h-review">The finale${vi("Màn kết")}</h2><p class="act-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${block("finale-sec", "", "Light the stage", "Thắp sáng sân khấu", finale())}
      ${block("programme", "", "Tonight’s program: one line from every act", "Chương trình tối nay: mỗi tiết mục một câu", `<ol class="prog-row">${F.summary.map((s, i) => `<li class="prog g-${gel(i)}"><h4><span class="prog-no">Act ${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="prog-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="act-part again"><summary>Look at Amy’s photos again <span lang="vi">Xem lại ảnh của Amy</span></summary>${album(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the box office (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Box office${vi("Quầy câu hỏi")}</h2>
      <label>Act <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All acts"], ...LESSONS.map((L) => [L.id, `Act ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Encore: games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c9921a", cool: C.accent4, good: "#1e7a4c", bad: "#b3261e", wood: "#6b3b2a", sky: "#efe4f6", display: "Lalezar", read: "Lexend" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .desk-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the stage deck (grammar slides): velvet curtains, footlights for progress ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = gel(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="stg g-${c}" data-dir="${v.dir || ""}">
      <span class="stg-curtain is-l" aria-hidden="true"></span><span class="stg-curtain is-r" aria-hidden="true"></span>
      <header class="stg-top"><p>Act ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="stg-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="stg-board${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="stg-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="stg-text">${sl.top ? `<p class="stg-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="stg-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="stg-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="stg-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="foot-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Stage" });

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
    if (kind === "finale") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("lights", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { fresh = true; store.set("lightAt", store.get("lightAt", 0) + 1); $("#finale").outerHTML = finale(); return; }
        }
      }
      store.set("lightAt", store.get("lightAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-lights-next>${ok ? "Next spotlight" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".spot");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const refocus = (sel) => { const b = $(sel); if (b) b.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-set]").outerHTML = setlist(K.lesson(d.lesson)); refocus(`[data-set="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.cal != null) { calPick[d.lesson] = +d.cal; const L = K.lesson(d.lesson); t.closest("[data-calendar]").outerHTML = calendarBlock(L); refocus(`[data-cal="${d.cal}"]`); K.say(L.calendar.events[+d.cal].en); return; }
    if (d.ing != null) { const s = spelled[d.lesson]; s[d.ing] = !s[d.ing]; const L = K.lesson(d.lesson); t.closest("[data-writing]").outerHTML = writing(L); refocus(`[data-ing="${d.ing}"]`); if (s[d.ing]) K.say(L.writing.verbs[+d.ing].ing); return; }
    if (d.heard) {
      const li = t.closest("[data-hear]"), i = +li.dataset.hear, L = K.lesson(d.lesson), part = L.listening.parts[i];
      const st = heardPick[i] || (heardPick[i] = { miss: [] });
      if (d.heard === part.pick) { st.ok = true; autoSay(part.en); } else st.miss.push(d.heard);
      t.closest("[data-listening]").outerHTML = listening(L);
      refocus(`[data-listening] [data-hear="${i}"] button`); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".rehearsal").outerHTML = practice(L); return; }
    if (d.lightsNext != null || d.lightsReset != null) { if (d.lightsReset != null) { store.set("lights", []); store.set("lightAt", 0); } fresh = false; $("#finale").outerHTML = finale(); }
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
