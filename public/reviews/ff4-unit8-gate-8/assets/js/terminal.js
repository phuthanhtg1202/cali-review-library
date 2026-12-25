/* Gate 8: this unit's own design.
   Max and Holly's family flight. The lesson menu is a split-flap departures board (one flight row per lesson, its status
   turns from ON TIME to BOARDED once every word in that lesson is heard), words are boarding passes whose stub is punched
   once heard, grammar is a row of fold-out in-flight safety cards that open into the step-by-step slides, the builders
   are a currency counter (how much / how many) and a wash-bag check (some / any), the story is seen through plane windows,
   the reading is an airmail letter, and the big review fills a passport with ten round entry stamps.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TINTS = ["amber", "sky", "red", "teal", "petrol", "sand"];
  const tint = (i) => TINTS[i % TINTS.length];
  const CITIES = ["SEASIDE", "HILL CITY", "RIVERTON", "SUNNY BAY", "LAKESIDE", "GREENFIELD"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PLANE = (cls = "") => `<svg class="plane ${cls}" viewBox="0 0 48 48" aria-hidden="true"><path d="M44 22.5c0-1.6-1.3-2.5-3-2.5H30L19 5h-5l6 15H11l-4-5H3l3 9-3 9h4l4-5h9l-6 15h5l11-15h11c1.7 0 3-.9 3-2.5z"/></svg>`;
  const flaps = (text, cls = "") => `<span class="flaps ${cls}" aria-label="${esc(text)}">${[...String(text)].map((ch) => (ch === " " ? '<span class="flap is-gap" aria-hidden="true"></span>' : `<span class="flap" aria-hidden="true">${esc(ch)}</span>`)).join("")}</span>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="zone ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="zone-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const flight = (L) => `PE 80${L.id}`;

  /* ---------- landing: the terminal window ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="title-board">
          <p class="tb-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
          <h1 class="tb-title">${flaps(U.meta.titleWords.join(" ").toUpperCase())}</h1>
          <p class="tb-row" aria-hidden="true"><span>${PLANE()} DEPARTURES</span><span class="tb-on">ON TIME</span></p></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${PLANE()} ${esc(H.start)} <span lang="vi">Làm thủ tục</span></button>
      </div>`;
  }

  /* ---------- the departures board (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const rows = LESSONS.map((L, i) => {
      const n = heardIn(L), done = n >= L.words.length, here = current === `lesson-${L.id}`;
      const status = done ? "BOARDED" : here ? "BOARDING" : "ON TIME";
      return `<li><button type="button" class="flight t-${tint(i)}${done ? " is-boarded" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="fl-no" aria-hidden="true">${flight(L)}</span>
        <span class="fl-to" aria-hidden="true">${esc(nice(L.title))}</span><span class="fl-gate" aria-hidden="true">G${esc(L.id)}</span>
        <span class="fl-st" aria-hidden="true">${status}</span></button></li>`;
    }).join("");
    const extra = [["review", "Passport", "Hộ chiếu"], ["bank", "Lost and found", "Quầy câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="desk" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="board-wrap"><p class="board-h" aria-hidden="true"><span>Flight</span><span>Lesson</span><span>Gate</span><span>Status</span></p>
      <ol class="board" aria-label="Lessons">${rows}</ol><ol class="desks" aria-label="More">${extra}</ol></div>`;
  }

  /* ---------- boarding passes (words) ---------- */
  function pass(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), seat = `${i + 1}${"ABCDEF"[LESSONS.indexOf(L) % 6]}`;
    return `<li class="pass t-${tint(i + LESSONS.indexOf(L))}${heard ? " is-heard" : ""}">
      <button type="button" class="pass-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pass-main"><span class="pass-pic"><img src="${w.image}" alt="" loading="lazy"></span>
          <span class="pass-word">${esc(nice(w.word))}</span><span class="pass-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="pass-stub" aria-hidden="true"><span class="stub-k">Seat</span><b>${esc(seat)}</b><span class="stub-hole"></span><span class="stub-ok">BOARDED</span></span>
      </button>
      ${w.extra ? '<p class="pass-note">Extra word <span lang="vi">Từ thêm</span></p>' : ""}
      ${w.model ? `<button type="button" class="pass-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const phrase = L.words.every((w) => / /.test(w.word));
    return section("passes", "vocab", phrase ? "Boarding passes: phrases" : "Boarding passes: words", phrase ? "Thẻ lên máy bay: cụm từ" : "Thẻ lên máy bay: từ vựng",
      `<p class="how">Tap a pass to hear it. Every pass you hear gets its stub punched.${vi("Chạm vào thẻ để nghe. Thẻ nào đã nghe sẽ được bấm lỗ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} passes boarded <span lang="vi">thẻ đã nghe</span></p>
       <ul class="pass-row" style="--cols:${Math.min(L.cols || 3, 3)}">${L.words.map((w, i) => pass(w, L, i)).join("")}</ul>`);
  }

  /* ---------- in-flight safety cards (grammar) ---------- */
  function cards(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("safety", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="card-row">${G.steps.map((s, i) => `<li class="scard t-${tint(i + 1)}">
          <div class="scard-top"><span class="scard-no" aria-hidden="true">${i + 1}</span><p class="scard-step">${esc(nice(s.step))}</p></div>
          <div class="scard-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="scard-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="scard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="scard-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="scard-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Open the safety card step by step <span lang="vi">Mở thẻ xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the counter (builder): currency counter for lesson 2, wash-bag check for lesson 3 ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const wash = L.id === "3", ok = !/not/.test(r.tag || "");
    const n = wash ? 1 : (p[1] === 0 ? 5 : p[1] === 1 ? 2 : 1);
    return section("counter", "", wash ? "Wash-bag check" : "The currency counter", wash ? "Kiểm tra túi đồ vệ sinh" : "Quầy đổi tiền: bao nhiêu?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="ct-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="ct-screen${wash ? (ok ? " is-yes" : " is-no") : ""}">
         <div class="ct-pics n-${n}">${Array.from({ length: n }, () => `<img src="${pic}" alt="">`).join("")}${wash ? `<span class="ct-badge" aria-hidden="true">${ok ? "✓" : "✗"}</span>` : ""}</div>
         <div class="ct-lines"><p class="ct-tag">${esc(nice(r.tag || ""))}</p>${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="ct-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="ct-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-counter="${esc(L.id)}"`);
  }

  /* ---------- story (plane windows), song, chant, letter, interviews, envelope ---------- */
  function storyBlock(st) {
    return section("windows", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look through each plane window. Tap a line to hear it.${vi("Nhìn qua từng ô cửa sổ máy bay. Chạm vào câu để nghe.")}</p>
       <ol class="win-row">${st.panels.map((p, i) => `<li class="win"><figure><div class="win-frame"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="win-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 64. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 64.</span></p>`);
  }
  function songBlock(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="radio"><span class="radio-dial" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div>`);
  }
  function chantBlock(c) {
    return section("announce", "", "Gate announcement: say it fast", "Thông báo ở cửa: đọc nhanh", `<div class="announce-card"><span class="ding" aria-hidden="true">ding · dong</span>${listen(c.en, c.vi, "say say-chant")}</div>`);
  }
  function reading(R) {
    return section("airmail", "", "Holly’s letter", "Thư của Holly",
      `<p class="how">Read the letter, one part at a time. Tap a part to hear it.${vi("Đọc từng đoạn thư. Chạm để nghe.")}</p>
       <div class="letter-paper"><p class="letter-to">${esc(R.title)}${vi(R.titleVi)}</p>
       <ol class="letter-row">${R.paras.map((s, i) => `<li class="letter-part"><span class="lp-no" aria-hidden="true">${i + 1}</span><img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.vi, "say say-step")}</li>`).join("")}</ol></div>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`);
  }
  const RIDES = [{ word: "by plane", image: "assets/img/plane.webp" }, { word: "by train", image: "assets/img/train.webp" }, { word: "by car", image: "assets/img/car.webp" }, { word: "by boat", image: "assets/img/boat.webp" }];
  const ridePick = {};
  function interviews(L) {
    return section("arrivals", "", "Arrivals: how did they travel?", "Sảnh đến: các bạn đi bằng gì?",
      `<p class="how">Tap to hear each friend, then pick how they traveled.${vi("Chạm để nghe từng bạn, rồi chọn phương tiện bạn ấy đã đi.")}</p>
       <ol class="who-row">${L.listen.map((n, i) => {
         const st = ridePick[i] || {}, got = st.ok, miss = st.miss || [];
         const line = `I went to ${n.place}. I stayed for ${n.stay}.`, lineVi = `Mình đã đi ${n.placeVi}. Mình ở đó ${n.stayVi}.`;
         return `<li class="who${got ? " is-done" : ""}" data-who="${i}"><img class="who-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="who-side"><p class="who-name">${esc(n.who)}</p>${listen(line, lineVi, "say say-who")}
           ${got ? `<p class="who-got">${PLANE()}<span>${esc(nice(`${n.who} traveled ${n.go}.`))}</span>${vi(`${n.vi} đi ${n.goVi}.`)}</p>` : `<p class="pick-label">How did ${esc(n.who)} travel? <span lang="vi">Bạn ấy đi bằng gì?</span></p><div class="who-opts" role="group" aria-label="How did ${esc(n.who)} travel?">${RIDES.map((g) => `<button type="button" class="pick has-pic" data-ride="${esc(g.word)}" data-lesson="${esc(L.id)}"${miss.includes(g.word) ? ' disabled data-state="wrong"' : ""}><img src="${g.image}" alt=""><span>${esc(nice(g.word))}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>
       <p class="source">Our own short listening for Student Book page 69. <span lang="vi">Bài nghe ngắn do chúng mình viết cho trang 69.</span></p>`, ` data-interviews="${esc(L.id)}"`);
  }
  const RIDE_SAY = Object.fromEntries((LESSONS.find((L) => L.listen) || { listen: [] }).listen.map((n) => [n.who, `${n.who} traveled ${n.go}.`]));
  const writeState = {};
  function envelope(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { names: 0, streets: 0, towns: 0, countries: 0 });
    const lines = [Wr.names[s.names], Wr.streets[s.streets], Wr.towns[s.towns], Wr.countries[s.countries]];
    const row = (k, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${Wr[k].map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return section("envelope", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick each line. The envelope writes itself. Copy it into your notebook.${vi("Chọn từng dòng, phong bì sẽ tự viết. Chép vào vở nhé.")}</p>
       <div class="ct-pick">${row("names", "1 · Name", "Tên")}${row("streets", "2 · Number and street", "Số nhà và tên đường")}${row("towns", "3 · Town", "Thị trấn")}${row("countries", "4 · Country", "Đất nước")}</div>
       <div class="env"><img class="env-stamp" src="assets/img/stamp.webp" alt="A stamp"><p class="env-air" aria-hidden="true">PAR AVION · AIRMAIL</p>
         <div class="env-lines">${lines.map((x) => `<p>${esc(nice(x))}</p>`).join("")}</div>${listen(lines.join(", "), "", "say say-env")}</div>
       <p class="write-tip">One line for each part. Start each name with a capital letter.${vi("Mỗi phần một dòng. Viết hoa chữ cái đầu của tên riêng.")}</p>`, ` data-writing="${esc(L.id)}"`);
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
    return section("gatecheck", "practice", "Gate check", "Kiểm tra ở cửa",
      `<p class="gc-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="seats" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson t-${tint(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="gate"><div class="gate-sign"><span class="gate-no" aria-hidden="true"><small>Gate</small>${esc(L.id)}</span><div>
          <p class="gate-flight" aria-hidden="true">${PLANE()} ${flight(L)} · ${esc(CITIES[n % CITIES.length])}</p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="gate-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="gate-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="gate-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${cards(L)}${L.builder ? counter(L) : ""}
      ${L.listen ? interviews(L) : ""}${L.writing ? envelope(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-gate"><button type="button" data-go="${next}">${PLANE()} ${next === "review" ? "Go to passport control" : `Next flight: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến quầy hộ chiếu" : `Chuyến tiếp: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the passport (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const stamped = () => store.ticked("passport");
  function passportQ() { return POOL[store.get("passportAt", 0) % POOL.length]; }
  let fresh = false;
  function passport() {
    const f = stamped(), full = f.size >= ITEMS.length;
    return `<div class="passport${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="passport">
      <div class="pp-book"><img class="pp-bg" src="${U.final.stop}" alt="">
        <ol class="pp-stamps" aria-label="Stamps in the passport">${ITEMS.map((w, i) => `<li class="stamp s-${i % 4}${f.has(String(i)) ? " is-on" : ""}" style="--i:${i}">${f.has(String(i))
          ? `<img src="${w.image}" alt=""><span class="stamp-w">${esc(nice(w.word))}</span>` : `<span class="sr">empty stamp space</span>`}</li>`).join("")}</ol></div>
      <ol class="customs-list" aria-label="Customs list">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="${on ? "is-on" : ""}"><span class="tick" aria-hidden="true">${on ? "✓" : i + 1}</span><span>${esc(nice(w.word))}</span>${on ? vi(w.vi) : '<span class="sr">not stamped yet</span>'}</li>`;
      }).join("")}</ol>
      <div class="pp-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="pp-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="pp-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-passport-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card pp-q" data-flow="passport"><p class="how">${esc(COL.how)}</p>${question(passportQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="gate is-control"><div class="gate-sign"><div><h2 id="h-review">Passport control${vi("Quầy kiểm tra hộ chiếu")}</h2><p class="gate-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${section("pp-zone", "", "Fill your passport", "Đóng dấu đầy hộ chiếu", passport())}
      ${section("recap", "", "One line from every flight", "Mỗi chuyến bay một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card t-${tint(i)}"><h4><span class="recap-no">${flight(LESSONS[i] || { id: i + 1 })}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="zone again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the lost-and-found desk (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Lost and found: every question${vi("Quầy thất lạc: tất cả câu hỏi")}</h2>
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c98a12", cool: C.accent4, good: "#1d7560", bad: "#b3261e", wood: "#8a6a4a", sky: "#d6ecfb", display: "Anton", read: "Quicksand" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the safety card deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = tint(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="sc t-${c}" data-dir="${v.dir || ""}">
      <header class="sc-top"><p>${PLANE()} ${L.id ? flight(L) : ""} · ${esc(nice(L.title || ""))}</p><button type="button" class="sc-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sc-open${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sc-left n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sc-right">${sl.top ? `<p class="sc-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sc-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="sc-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="sc-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="seat-row" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"><span></span></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Safety card" });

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
    if (kind === "passport") {
      if (ok) {
        const f = stamped(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("passport", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (stamped().size >= ITEMS.length) { fresh = true; store.set("passportAt", store.get("passportAt", 0) + 1); $("#passport").outerHTML = passport(); return; }
        }
      }
      store.set("passportAt", store.get("passportAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-passport-next>${ok ? "Next stamp" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pass");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-counter]").outerHTML = counter(K.lesson(d.lesson)); const b = $(`[data-counter="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = envelope(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.ride) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, L = K.lesson(d.lesson), who = L.listen[i];
      const st = ridePick[i] || (ridePick[i] = { miss: [] });
      if (d.ride === who.go) { st.ok = true; autoSay(RIDE_SAY[who.who]); } else st.miss.push(d.ride);
      t.closest("[data-interviews]").outerHTML = interviews(L);
      const nx = $(`[data-interviews] [data-who="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".gatecheck").outerHTML = practice(L); return; }
    if (d.passportNext != null || d.passportReset != null) { if (d.passportReset != null) { store.set("passport", []); store.set("passportAt", 0); } fresh = false; $("#passport").outerHTML = passport(); }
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
