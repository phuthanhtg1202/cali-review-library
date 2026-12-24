/* Channel 9 Studio: this unit's own design.
   The family's own little TV station. The lesson menu is a TV guide strip, one time slot per lesson, whose red ON AIR dot
   lights once every word in that lesson is heard. Words are little old-style TV sets whose screens switch on once heard,
   grammar is a teleprompter that opens the step-by-step slides (drawn as a TV screen with a colour test-bar strip),
   the builders are a remote control and a screen, and the big review switches on a dark video wall, screen by screen.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TINTS = ["sun", "signal", "teal", "blue", "violet", "lime"];
  const tint = (i) => TINTS[i % TINTS.length];
  const SLOTS = ["5:00", "5:30", "6:00", "6:30", "7:00", "7:30", "8:00", "8:30"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const ANT = '<svg class="ant" viewBox="0 0 60 26" aria-hidden="true"><path d="M30 24L12 3M30 24L48 3"/><circle cx="12" cy="3" r="2.6"/><circle cx="48" cy="3" r="2.6"/></svg>';
  const BARS = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="desk ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="desk-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const WEEK = { 1: [0], 2: [1, 4], 3: [0, 2, 4], 5: [0, 1, 2, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6] };
  const week = (n) => `<span class="week" aria-label="${n} of 7 days">${Array.from({ length: 7 }, (_, d) => `<i class="${(WEEK[n] || []).includes(d) ? "is-on" : ""}"></i>`).join("")}</span>`;

  /* ---------- landing: the studio ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="onair" aria-hidden="true"><span class="onair-dot"></span>ON AIR</p>
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        ${BARS}
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Lên sóng</span></button>
      </div>`;
  }

  /* ---------- the TV guide strip (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const slots = LESSONS.map((L, i) => {
      const n = heardIn(L), on = n >= L.words.length;
      return `<li><button type="button" class="slot s-${tint(i)}${on ? " is-on" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="slot-time" aria-hidden="true">${SLOTS[i]}</span>
        <span class="slot-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="slot-ch" aria-hidden="true">Lesson ${esc(L.id)}<i class="slot-dot"></i></span></button></li>`;
    }).join("");
    const extra = [["review", "Video wall", "Bức tường TV"], ["bank", "Quiz desk", "Bàn đố vui"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="slot-x" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="guide-wrap"><p class="guide-label" aria-hidden="true">Tonight</p><ol class="guide" aria-label="Lessons">${slots}${extra}</ol></div>`;
  }

  /* ---------- little TV sets (words) ---------- */
  function tv(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="set c-${tint(i + LESSONS.indexOf(L))}${heard ? " is-on" : ""}">
      <button type="button" class="set-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        ${ANT}<span class="set-screen"><img src="${w.image}" alt="" loading="lazy"><span class="set-live" aria-hidden="true">ON</span></span>
        <span class="set-word">${esc(nice(w.word))}</span><span class="set-vi" lang="vi">${esc(w.vi)}</span>
        <span class="set-knobs" aria-hidden="true"><i></i><i></i></span>
      </button>
      ${w.extra ? '<p class="set-note">Extra word <span lang="vi">Từ thêm</span></p>' : ""}
      ${w.base ? `<p class="set-note">${esc(w.base)} → ${esc(w.word)}</p>` : ""}
      ${w.model ? `<button type="button" class="set-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /\.$/.test(w.word));
    return section("sets", "vocab", talk ? "On screen: sentences" : "On screen: words", talk ? "Trên màn hình: mẫu câu" : "Trên màn hình: từ vựng",
      `<p class="how">Tap a TV to hear it. Every TV you hear switches on.${vi("Chạm vào TV để nghe. TV nào đã nghe sẽ bật sáng.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} TVs on <span lang="vi">TV đã bật</span></p>
       <ul class="set-row${talk ? " is-talk" : ""}" style="--cols:${L.cols || 3}">${L.words.map((w, i) => tv(w, L, i)).join("")}</ul>`);
  }

  /* ---------- teleprompter (grammar) ---------- */
  function prompter(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("prompter", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="cue-row">${G.steps.map((s, i) => `<li class="cue p-${tint(i + 1)}">
          <div class="cue-top"><span class="cue-no" aria-hidden="true">${i + 1}</span><p class="cue-step">${esc(nice(s.step))}</p>
            <div class="cue-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <div class="cue-glass"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="cue-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="cue-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="cue-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Roll it step by step <span lang="vi">Chạy từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the remote control (builders) ---------- */
  const picks = {};
  function remote(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const who = B.pickers[0].options[p[0]] || {}, three = L.id === "3";
    return section("remote", "", three ? "How often? Use the remote" : "Why? Use the remote", three ? "Bao lâu một lần? Dùng điều khiển" : "Tại sao? Dùng điều khiển",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="remote-set"><div class="remote-pad">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="remote-tv">${ANT}<div class="remote-screen">${!three && who.image ? `<img class="remote-who" src="${who.image}" alt="">` : ""}<img class="remote-what" src="${pic}" alt="">${three && r.days ? week(r.days) : ""}</div>
         <div class="remote-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="remote-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="remote-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-remote="${esc(L.id)}"`);
  }

  /* ---------- story (episodes on screen), song, chant, TV guide reading, who watches what, writing ---------- */
  function storyBlock(st) {
    return section("episodes", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Watch each scene. Tap a line to hear it.${vi("Xem từng cảnh. Chạm vào câu để nghe.")}</p>
       <ol class="ep-row">${st.panels.map((p, i) => `<li class="ep"><figure><div class="ep-screen"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="ep-no" aria-hidden="true">Scene ${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 72. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 72.</span></p>`);
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-dial" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div>`);
  }
  function chantBlock(c) {
    return section("chant", "", "Say it like a presenter", "Đọc như người dẫn chương trình", `<div class="chant-card">${listen(c.en, c.vi, "say say-chant")}</div>`);
  }
  function reading(R) {
    return section("listing", "", R.title, R.titleVi,
      `<p class="how">Scan the TV guide: find the time, the channel and the show. Tap a row to hear it.${vi("Đọc lướt lịch phát sóng: tìm giờ, kênh và chương trình. Chạm vào một dòng để nghe.")}</p>
       <ol class="listing-rows">${R.paras.map((s) => `<li class="listing-row"><span class="lr-time">${esc(s.time)}</span><span class="lr-ch">CH ${esc(s.channel)}</span><img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.vi, "say say-row")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const watchPick = {};
  function whoWatches(L) {
    const list = L.listen, progs = U.programs;
    return section("match", "", "Who watches what?", "Ai xem chương trình nào?",
      `<p class="how">Tap the line to hear it, then pick the right show.${vi("Chạm để nghe, rồi chọn đúng chương trình.")}</p>
       <ol class="who-row">${list.map((n, i) => {
         const st = watchPick[i] || {}, miss = st.miss || [];
         const line = `My favorite TV show is ${n.show}. I watch it ${n.often} ${n.why}.`;
         const lineVi = `Chương trình yêu thích của ${n.vi === "Mẹ" || n.vi === "Ông" ? n.vi.toLowerCase() : n.vi} là ${n.show}. ${n.vi} xem ${n.oftenVi} ${n.whyVi}.`;
         return `<li class="who${st.ok ? " is-done" : ""}" data-who="${i}"><img class="who-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="who-side"><p class="who-name">${esc(n.who)}</p>${listen(line, lineVi, "say say-who")}
           ${st.ok ? `<p class="who-got"><span class="onair-dot" aria-hidden="true"></span><span>${esc(nice(`${n.who} watches ${n.show} ${n.often}.`))}</span></p>` : `<div class="who-opts" role="group" aria-label="Pick a show for ${esc(n.who)}">${progs.map((g) => `<button type="button" class="pick has-pic" data-show="${esc(g.name)}" data-lesson="${esc(L.id)}"${miss.includes(g.name) ? ' disabled data-state="wrong"' : ""}><img src="${g.image}" alt=""><span>${esc(g.name)}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>`, " data-watch");
  }
  const writeState = {};
  function writing(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { names: 0, kinds: 0, times: 0, channels: 0 });
    const text = `Tonight at ${Wr.times[s.times]} on Channel ${Wr.channels[s.channels]}: ${Wr.names[s.names]}. It’s ${Wr.kinds[s.kinds]}. Watch it!`;
    const row = (k, list, label, labelVi, pre = "") => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(pre + x))}</span></button>`).join("")}</div></div>`;
    return section("writing", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick the parts. The TV guide writes itself. Copy it into your notebook.${vi("Chọn từng phần, lịch phát sóng sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="remote-pad">${row("names", Wr.names, "Show", "Tên chương trình")}${row("kinds", Wr.kinds, "What is it?", "Đó là gì?")}${row("times", Wr.times, "Time", "Giờ")}${row("channels", Wr.channels, "Channel", "Kênh", "Channel ")}</div>
       <div class="write-card"><p class="write-to">My TV guide</p>${listen(text, "", "say say-write")}<p class="write-tip">Use at for the time and on for the channel. Start the show’s name with capital letters.${vi("Dùng at cho giờ, on cho kênh. Viết hoa tên chương trình.")}</p></div>`, ` data-writing="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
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
    return section("quiz", "practice", "Studio quiz", "Đố vui trường quay",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-bar" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("blooper", "", o.wrong ? "Blooper: spot the mistake" : "Remember", o.wrong ? "Cảnh quay hỏng: tìm lỗi sai" : "Ghi nhớ",
      `<div class="blooper-card">${o.wrong ? `<p class="blooper-wrong"><span class="take" aria-hidden="true">Take 1</span><s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="blooper-right">${o.wrong ? '<span class="take" aria-hidden="true">Take 2</span>' : ""}${listen(o.right, o.rightVi || "", "say oops-right")}</p><p class="blooper-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson s-${tint(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="show-head"><div class="show-card"><p class="show-slot" aria-hidden="true"><b>${SLOTS[n]}</b><span>Lesson ${esc(L.id)}</span></p><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="show-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="show-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <div class="show-tv">${ANT}<img src="${L.stop || L.words[0].image}" alt=""></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${prompter(L)}${L.builder ? remote(L) : ""}
      ${L.listen ? whoWatches(L) : ""}${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-slot"><button type="button" data-go="${next}">${next === "review" ? "Go to the video wall" : `Next program: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến bức tường TV" : `Chương trình tiếp: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the video wall (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("wall");
  function wallQ() { return POOL[store.get("wallAt", 0) % POOL.length]; }
  let fresh = false;
  function wall() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="wall${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="wall">
      <ol class="wall-grid" aria-label="Video wall">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="wall-tv${on ? " is-on" : ""}"><span class="wall-screen">${on ? `<img src="${w.image}" alt="">` : '<span class="sr">screen off</span>'}</span><span class="wall-cap">${on ? esc(nice(w.word)) : i + 1}</span>${on ? vi(w.vi) : ""}</li>`;
      }).join("")}</ol>
      <div class="wall-desk">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="wall-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="wall-done"><p class="onair big" aria-hidden="true"><span class="onair-dot"></span>ON AIR</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-wall-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card wall-q" data-flow="wall"><p class="how">${esc(COL.how)}</p>${question(wallQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="show-head is-wall"><div class="show-card"><div><h2 id="h-review">The video wall${vi("Bức tường TV")}</h2><p class="show-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("wall-desk-sec", "", "Switch on the wall", "Bật sáng bức tường", wall())}
      ${section("recap", "", "One line from every program", "Mỗi chương trình một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${tint(i)}"><h4><span class="recap-no">${SLOTS[i]}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="desk again"><summary>Watch the story again <span lang="vi">Xem lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the quiz desk (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Quiz desk${vi("Bàn đố vui")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    fresh = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99b12", cool: C.accent4, good: "#1b7f71", bad: "#b3261e", wood: "#7a5a3a", sky: "#d4efea", display: "Dela Gothic One", read: "Quicksand" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .guide-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the TV screen deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = tint(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="tvd d-${c}" data-dir="${v.dir || ""}">
      <header class="tvd-top"><p><span class="onair-dot" aria-hidden="true"></span>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="tvd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="tvd-screen${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="tvd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="tvd-text">${sl.top ? `<p class="tvd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="tvd-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="tvd-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="tvd-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="test-bar" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="tb-${i % 7}${i <= v.at ? " is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "TV screen" });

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
    if (kind === "wall") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("wall", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { fresh = true; store.set("wallAt", store.get("wallAt", 0) + 1); $("#wall").outerHTML = wall(); return; }
        }
      }
      store.set("wallAt", store.get("wallAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-wall-next>${ok ? "Next screen" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".set");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-on", "just-on");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-remote]").outerHTML = remote(K.lesson(d.lesson)); const b = $(`[data-remote="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = writing(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.show) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, L = K.lesson(d.lesson), n = L.listen[i];
      const st = watchPick[i] || (watchPick[i] = { miss: [] });
      if (d.show === n.show) { st.ok = true; autoSay(`${n.who} watches ${n.show} ${n.often}.`); } else st.miss.push(d.show);
      t.closest("[data-watch]").outerHTML = whoWatches(L);
      const nx = $(`[data-watch] [data-who="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.wallNext != null || d.wallReset != null) { if (d.wallReset != null) { store.set("wall", []); store.set("wallAt", 0); } fresh = false; $("#wall").outerHTML = wall(); }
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
