/* Tick-Tock Day: this unit's own design.
   One day seen from a bedside. A shelf of twin-bell alarm clocks is the lesson menu (a clock's bells turn gold once its words
   are heard), the sky behind the page moves from sunrise to night with the lessons, words are cards pinned on pyjama
   stripes, grammar sits on the bedside notepad, the clock can be set by hand, and the big review drops twelve things
   into a day until the moon comes out. Every clock face is drawn here, so its hands are always exact.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const SO = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
  /* the sky behind each lesson, by its hour of the day (24-hour) */
  const skyOf = (h) => (h < 8 ? "dawn" : h < 11 ? "morning" : h < 14 ? "noon" : h < 16 ? "afternoon" : h < 19 ? "sunset" : h < 21 ? "evening" : "night");
  const SHELF = { 1: 6, 2: 8, 3: 12, 4: 3, 5: 5, 6: 7, 7: 9 }; /* the hour each lesson's alarm clock shows */
  let current = VIEWS[0];

  /* ---------- clocks ---------- */
  const tip = (deg, len) => { const a = (deg - 90) * Math.PI / 180; return `${(50 + len * Math.cos(a)).toFixed(1)} ${(50 + len * Math.sin(a)).toFixed(1)}`; };
  const face = (hour, numbers) => `<circle class="c-face" cx="50" cy="50" r="40"/>
    ${Array.from({ length: 12 }, (_, i) => { const n = i + 1, [x, y] = tip(n * 30, numbers ? 31 : 34).split(" ");
      return numbers ? `<text class="c-num" x="${x}" y="${y}" dy=".35em">${n}</text>` : `<circle class="c-dot" cx="${x}" cy="${y}" r="${n % 3 ? 1.2 : 2.4}"/>`; }).join("")}
    <path class="c-min" d="M50 50L${tip(0, numbers ? 24 : 29)}"/><path class="c-hour" d="M50 50L${tip(hour * 30, numbers ? 16 : 19)}"/><circle class="c-pin" cx="50" cy="50" r="3.4"/>`;
  const clock = (hour, { numbers = true, bells = false, cls = "" } = {}) => `<svg class="clock ${cls}" viewBox="${bells ? "-4 -12 108 120" : "6 6 88 88"}" role="img" aria-label="A clock showing ${NUM[hour]} o’clock">
    ${bells ? '<path class="c-bell" d="M8 26C2 14 14 0 30 6z"/><path class="c-bell" d="M92 26c6-12-6-26-22-20z"/><path class="c-leg" d="M24 84l-9 16M76 84l9 16"/><path class="c-top" d="M50 9V-2M40-3h20"/>' : ""}${face(hour, numbers)}</svg>`;

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.4.9-4.7 4.4 1.2 6.4L12 17.2l-5.8 3.1 1.2-6.4L2.700 9.500l6.4-.9z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => String(src || "").split("\n").map((line) => `<p class="formula">${line.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  const arrows = (list) => (list && list.length ? `<div class="arrows"><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (s) => (s.source ? `<p class="source">${esc(nice(s.source))}${vi(s.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="landing-clock" aria-hidden="true">${clock(7, { bells: true })}</div>
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Dậy thôi!</span></button>
      </div>`;
  }

  /* ---------- the shelf of alarm clocks (navigation) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((x) => h.has(`${L.id}:${x.word}`)).length; };
  function renderNav() {
    const clocks = LESSONS.map((L) => {
      const got = heardIn(L), all = got >= L.words.length;
      return `<li><button type="button" class="alarm${all ? " is-gold" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${got} of ${L.words.length} words heard">${clock(SHELF[L.id], { numbers: false, bells: true })}
        <span class="alarm-no" aria-hidden="true">${esc(L.id)}</span><span class="alarm-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Goodnight review", "Ôn cả ngày"], ["bank", "Night table quiz", "Kho câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="shelf-wrap"><ol class="shelf" aria-label="Lessons">${clocks}${extra}</ol></div>`;
  }

  /* ---------- words: cards pinned on pyjama stripes ---------- */
  function card(x, L) {
    const key = `${L.id}:${x.word}`, heard = store.ticked("heard").has(key);
    return `<li class="word${heard ? " is-heard" : ""}">
      <button type="button" class="word-in" data-word="${esc(key)}" data-say="${esc(K.plain(x.say || x.word))}" aria-label="${esc(nice(x.word))}: tap to hear it">
        <span class="word-pic"><img src="${x.image}" alt="" loading="lazy">${x.hour ? `<span class="word-clock" aria-hidden="true">${clock(x.hour, { numbers: false })}</span>` : ""}</span>
        <span class="word-en">${esc(nice(x.word))}</span><span class="word-vi" lang="vi">${esc(x.vi)}</span>
        <span class="word-star" aria-hidden="true">${STAR}</span>
      </button>
      ${x.model ? `<button type="button" class="word-line" data-say="${esc(K.plain(x.model))}">${EAR}<span>${esc(nice(x.model))}${vi(x.modelVi)}</span></button>` : ""}
    </li>`;
  }
  const vocab = (L) => panel("words", "vocab", "Words", "Từ vựng",
    `${how("Tap a card to hear it. Every card you hear gets a gold star.", "Chạm vào thẻ để nghe. Mỗi thẻ đã nghe được gắn một ngôi sao vàng.")}
     <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
     <ul class="word-grid" style="--cols:${L.cols || 3}">${L.words.map((x) => card(x, L)).join("")}</ul>`);

  /* ---------- grammar on the bedside notepad ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("notes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="pages">${G.steps.map((s, i) => `<li class="note">
          <p class="note-step"><span class="note-no" aria-hidden="true">${i + 1}</span>${esc(nice(s.step))}</p>
          <div class="note-row"><div class="note-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="note-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="note-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="note-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- set the clock ---------- */
  let setAt = 7;
  const setter = () => panel("setter", "", "Set the clock", "Vặn đồng hồ",
    `${how("Tap a number. What time is it?", "Chạm vào một số. Mấy giờ rồi?")}
     <div class="set-row"><div class="set-clock">${clock(setAt, { bells: true })}</div>
       <div class="set-side">${listen("What time is it?", "Mấy giờ rồi?", "say set-q")}${listen(`It’s ${NUM[setAt]} o’clock.`, `${SO[setAt]} giờ.`, "say set-a")}
         <div class="set-nums" role="group" aria-label="Pick the hour">${NUM.slice(1).map((_, i) => `<button type="button" data-set="${i + 1}" aria-pressed="${setAt === i + 1}">${i + 1}</button>`).join("")}</div></div></div>`, " data-setter");

  /* ---------- the builder: who, what, and the clock ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    return panel("maker", "", "Ask and answer", "Hỏi và đáp",
      `${how(B.how, B.howVi)}
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-set"><span class="maker-pic"><img src="${r.image}" alt="">${clock(r.hour, { cls: "maker-clock" })}</span>
         <div class="maker-say">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the story, the reading, the song, the chant, listening, writing, the experiment ---------- */
  const story = (st) => panel("story", "story", st.title, st.titleVi,
    `${how("Tap a line to hear it.", "Chạm vào câu để nghe.")}
     <ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></span><figcaption>
      ${p.lines.map(([who, en, v]) => `<div class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</div>`).join("")}</figcaption></figure></li>`).join("")}</ol>${source(st)}`);
  const reading = (R) => panel("reading", "", R.title, R.titleVi,
    `<p class="topic">${esc(nice(R.topic || ""))}${vi(R.topicVi)}</p>
     <ol class="paras">${R.paras.map((p) => `<li class="para"><span class="para-pic"><img src="${p.image}" alt="" loading="lazy">${p.hour ? `<span class="word-clock" aria-hidden="true">${clock(p.hour, { numbers: false })}</span>` : ""}</span>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>${source(R)}`);
  const songPanel = (S) => panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
    `${how(S.note, S.noteVi)}<p class="listen-for">${S.listenFor.map((x) => `<button type="button" data-say="${esc(x)}">${esc(x)}</button>`).join("")}</p>
     <p class="source">Student Book page ${esc(S.page)}.${vi(`Sách học sinh trang ${S.page}.`)}</p>`);
  const chant = (S) => panel("chant", "", S.title, S.titleVi,
    `${how("Read it with a clap on every sn, sm, st and sk.", "Vừa đọc vừa vỗ tay ở mỗi âm sn, sm, st, sk.")}
     <div class="chant-row"><img src="${S.image}" alt="" loading="lazy"><ol>${S.lines.map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ol></div>${source(S)}`);
  const heardAt = {};
  const listening = (S) => panel("hearing", "", S.title, S.titleVi,
    `${how("Press Listen, then tap the right clock.", "Bấm Listen rồi chạm đúng đồng hồ.")}
     <ol class="hear-list">${S.items.map((it, i) => {
       const st = heardAt[i] || {}, hours = [it.hour, (it.hour % 12) + 3, ((it.hour + 6) % 12) + 1].map((h) => ((h - 1) % 12) + 1);
       const show = [...hours.slice(i % 3), ...hours.slice(0, i % 3)];
       return `<li class="hear${st.ok ? " is-done" : ""}" data-hear="${i}"><button type="button" class="hear-go" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen ${i + 1}</span></button>
         <div class="hear-opts">${show.map((h) => `<button type="button" data-hear-pick="${h}" aria-label="${NUM[h]} o’clock"${st.ok && h === it.hour ? ' data-state="right"' : (st.miss || []).includes(h) ? ' data-state="wrong" disabled' : ""}>${clock(h)}</button>`).join("")}</div>
         ${st.ok ? `<p class="hear-text">${esc(nice(it.say))}${vi(it.vi)}</p>` : ""}</li>`;
     }).join("")}</ol>${source(S)}`, " data-hearing");
  function writing(L) {
    const W = L.writing, kept = store.get("writing", {});
    const text = W.lines.map((l, i) => l.en.replace("___", l.options[kept[i] || 0])).join(" ");
    return panel("writing", "", W.title, W.titleVi,
      `${how(W.how, W.howVi)}
       <ol class="write-list">${W.lines.map((l, i) => { const [a, b] = l.en.split("___"), at = kept[i] || 0;
         return `<li><p>${esc(nice(a))}<b>${esc(nice(l.options[at]))}</b>${esc(nice(b))}</p><div class="write-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${at === j}">${esc(nice(o))}</button>`).join("")}</div></li>`; }).join("")}</ol>
       ${listen(text, "", "say write-read")}`, " data-writing");
  }
  const tried = {};
  const experiment = (L) => panel("lab", "", "Guess: float or sink?", "Đoán xem: nổi hay chìm?",
    `${how("Guess first. Then try it at home or in class with water.", "Đoán trước. Rồi thử với nước ở lớp hoặc ở nhà.")}
     <ol class="test-list">${L.test.map(([name, image, floats], i) => {
       const g = tried[i];
       return `<li class="test${g ? " is-open" : ""}${g ? (floats ? " does-float" : " does-sink") : ""}" data-test="${i}">
         <span class="tank"><img src="assets/img/${image}.webp" alt=""></span><p class="test-name">${esc(nice(name))}</p>
         ${g ? `<p class="test-answer">${(g === "float") === floats ? "Yes! " : "Look: "}It ${floats ? "floats" : "sinks"}.${vi(floats ? "Nó nổi." : "Nó chìm.")}</p>`
           : `<div class="test-opts"><button type="button" data-guess="float">float</button><button type="button" data-guess="sink">sink</button></div>`}</li>`;
     }).join("")}</ol>`, " data-lab");

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    const art = q.image ? `<img class="q-pic" src="${q.image}" alt="">` : q.hour ? `<span class="q-pic q-clock">${clock(q.hour, { bells: true })}</span>` : "";
    return `<div class="q${art ? "" : " no-pic"}" data-q="${esc(q.id)}">${art}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("turn", "practice", "Your turn", "Đến lượt em",
      `<p class="turn-count">${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="turn-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  const oops = (o) => panel("oops", "", "Watch out", "Cẩn thận",
    `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" data-sky="${skyOf(L.sky)}" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="head-card"><p class="head-kicker">Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="head-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="head-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.reading ? reading(L.reading) : ""}${L.song ? songPanel(L.song) : ""}
      ${vocab(L)}${L.story ? story(L.story) : ""}${L.clock ? setter() : ""}${L.chant ? chant(L.chant) : ""}
      ${L.listening ? listening(L.listening) : ""}${grammar(L)}${L.builder ? builder(L) : ""}${L.writing ? writing(L) : ""}${L.test ? experiment(L) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the goodnight review" : `Next: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến phần ôn cả ngày" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the goodnight review: a day that fills, hour by hour ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const picked = () => store.ticked("day");
  const dayQ = () => POOL[store.get("dayAt", 0) % POOL.length];
  function day() {
    const f = picked(), full = f.size >= ITEMS.length;
    return `<div class="day${full ? " is-night" : ""}" id="day">
      <div class="day-sky" style="--t:${(f.size / ITEMS.length).toFixed(2)}" aria-hidden="true"><span class="sun"></span><span class="moon"></span></div>
      <ol class="hours" aria-label="The hours of the day">${ITEMS.map((x, i) => {
        const on = f.has(String(i));
        return `<li class="hour${on ? " is-on" : ""}">${clock(x.hour, { numbers: false })}${on ? `<img src="${x.image}" alt=""><span>${esc(nice(x.word))}</span>` : `<span class="hour-empty">${x.hour}:00<br>${esc(x.when)}</span>`}</li>`;
      }).join("")}</ol>
      <div class="day-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="day-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="day-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-day-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card" data-flow="day"><p class="how">${esc(COL.how)}</p>${question(dayQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" data-sky="night" aria-labelledby="h-review">
      <header class="head is-wide"><div class="head-card"><p class="head-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">Goodnight review${vi("Ôn lại cả một ngày")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("day-panel", "", "Fill the day", "Lấp đầy một ngày", day())}
      ${panel("recap", "", "One thing from every lesson", "Mỗi bài một ý", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${s.reply ? listen(s.reply, s.replyVi) : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${story(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question bank and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" data-sky="evening" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Night table quiz${vi("Kho câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" data-sky="afternoon" aria-labelledby="h-games"><h2 id="h-games">Games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  const paintSky = (view) => {
    const L = LESSONS.find((x) => view === `lesson-${x.id}`);
    document.body.dataset.sky = L ? skyOf(L.sky) : view === "review" ? "night" : view === "bank" ? "evening" : "afternoon";
  };
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    paintSky(current);
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf9", accent: C.accent1, accentEdge: "#d99a16", cool: C.accent2, good: C.accent4, bad: "#b03a2e", wood: "#8a5a3a", sky: C.sky, display: "Phudu", read: "M PLUS Rounded 1c" } });
    /* bring the open clock into view along the shelf only */
    const cur = $("#nav [aria-current]"), rail = $("#nav .shelf-wrap"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: the bedside flip pad ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="pad">
      <header class="pad-top">${clock(SHELF[L.id] || 7, { numbers: false, bells: true })}<p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="pad-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="pad-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="pad-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="pad-text">${sl.top ? `<p class="pad-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <ol class="pad-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${STAR}</button></li>`).join("")}</ol>
      <nav class="pad-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="pad-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar pad" });

  /* ---------- answering ---------- */
  const autoSay = (text) => { if (store.get("auto", false)) K.say(text); };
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
    if (kind === "day") {
      if (ok) {
        const f = picked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("day", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (picked().size >= ITEMS.length) { store.set("dayAt", store.get("dayAt", 0) + 1); $("#day").outerHTML = day(); return; }
        }
      }
      store.set("dayAt", store.get("dayAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-day-next>${ok ? "Next hour" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), count = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < count ? "Next one" : "Start again"} <span lang="vi">${at + 1 < count ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".word");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (key) => LESSONS.find((x) => x[key]);
  const redraw = (sel, html, focus) => { $(sel).outerHTML = html; const b = focus && $(focus); if (b) b.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw("[data-maker]", builder(K.lesson(d.lesson)), `[data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.set) { setAt = +d.set; autoSay(`It's ${NUM[setAt]} o'clock.`); redraw("[data-setter]", setter(), `[data-set="${setAt}"]`); return; }
    if (d.hearPick) {
      const i = +t.closest("[data-hear]").dataset.hear, L = lessonWith("listening"), st = heardAt[i] || (heardAt[i] = { miss: [] });
      if (+d.hearPick === L.listening.items[i].hour) { st.ok = true; autoSay(K.plain(L.listening.items[i].say)); } else st.miss.push(+d.hearPick);
      redraw("[data-hearing]", listening(L.listening)); return;
    }
    if (d.write != null) { const kept = store.get("writing", {}); kept[d.write] = +d.opt; store.set("writing", kept); redraw("[data-writing]", writing(lessonWith("writing")), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.guess) { const i = +t.closest("[data-test]").dataset.test, L = lessonWith("test"); tried[i] = d.guess; autoSay(`It ${L.test[i][2] ? "floats" : "sinks"}.`); redraw("[data-lab]", experiment(L)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), count = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % count; t.closest(".turn").outerHTML = practice(L); return; }
    if (d.dayNext != null || d.dayReset != null) { if (d.dayReset != null) { store.set("day", []); store.set("dayAt", 0); } $("#day").outerHTML = day(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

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
