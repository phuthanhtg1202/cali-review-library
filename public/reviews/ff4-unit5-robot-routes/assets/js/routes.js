/* Robot Routes, Family and Friends 4 Unit 5: this unit's own design.
   A toy town seen from above. The lesson menu is a road with a round road sign for each block; Bolt the delivery robot
   sits on the sign you are on, and each sign fills up as its words are heard. Words are street signs, grammar is a set of
   route cards, Lesson 2 has a grid where the child steers Bolt with directions, and the big review is a delivery route:
   every right answer drives Bolt to the next stop with a parcel. Content comes from window.PEA_UNIT through window.PeaKit;
   window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["amber", "blue", "green", "sky", "brick", "amber"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { place: "blue", way: "green", do: "amber", feel: "brick", show: "sky", s: "green", z: "blue", iz: "brick" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const BOLT = '<svg class="bolt-svg" viewBox="0 0 40 40" aria-hidden="true"><rect class="b-body" x="7" y="11" width="26" height="20" rx="8"/><rect class="b-face" x="11" y="15" width="18" height="10" rx="5"/><circle class="b-eye" cx="16" cy="20" r="2"/><circle class="b-eye" cx="24" cy="20" r="2"/><path class="b-ant" d="M20 11V5"/><circle class="b-tip" cx="20" cy="4" r="2.4"/><circle class="b-wheel" cx="13" cy="33" r="4"/><circle class="b-wheel" cx="27" cy="33" r="4"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="structure"><p class="structure-h">General structure <span lang="vi">Cấu trúc chung</span></p>
    <ol class="turns">${list.map(([a, b, why], i) => `<li><span class="turn-no" aria-hidden="true">${i + 1}</span><span class="turn-from">${esc(nice(a))}</span><span class="turn-arrow" aria-hidden="true">→</span><span class="turn-to">${esc(nice(b))}</span><span class="turn-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="gantry"><p class="gantry-top">${esc(U.meta.course)}</p>
          <h1 class="gantry-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
          <p class="gantry-sub">Go back to the traffic lights <span lang="vi">Quay lại chỗ đèn giao thông</span></p></div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span class="go-light" aria-hidden="true"></span>${esc(H.start)} <span lang="vi">Nổ máy, đến khu 1</span></button>
      </div>`;
  }

  /* ---------- the road (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const signs = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length, here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="sign s-${hue(i)}${lit >= 1 ? " is-full" : ""}" style="--lit:${(lit * 360).toFixed(0)}deg" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Block ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="sign-disc" aria-hidden="true"><b>${esc(L.id)}</b></span>
        ${here ? `<span class="sign-bolt" aria-hidden="true">${BOLT}</span>` : ""}<span class="sign-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Delivery route", "Tuyến giao hàng"], ["bank", "Question garage", "Ga-ra câu hỏi"], ["games", "Games park", "Công viên trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="street-name" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="road" aria-label="Lessons">${signs}${extra}</ol>`;
  }

  /* ---------- street signs (words) ---------- */
  function signCard(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="plate p-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="plate-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="plate-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="plate-board"><span class="plate-word">${esc(nice(w.word))}</span><span class="plate-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="plate-light" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>
      ${w.model ? `<button type="button" class="plate-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("signs", "vocab", "Street signs", "Biển báo từ vựng",
      `<p class="how">Tap a sign to hear it. A sign you have heard turns its light green.${vi("Chạm vào biển để nghe. Biển đã nghe sẽ bật đèn xanh.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} signs heard <span lang="vi">biển đã nghe</span></p>
       <ul class="plates" style="--cols:${L.cols || 4}">${L.words.map((w, i) => signCard(w, L, i)).join("")}</ul>`);
  }

  /* ---------- route cards (grammar) ---------- */
  function routeCards(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("routes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="cards">${G.steps.map((s, i) => `<li class="card">
          <header class="card-top"><span class="junction" aria-hidden="true">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></header>
          <div class="card-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          ${formula(s.formula)}${arrows(s.arrows)}
          <p class="card-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="card-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="card-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Drive through it step by step <span lang="vi">Đi qua từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the job board (builder) ---------- */
  const picks = {};
  function jobBoard(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || L.stop;
    return panel("jobs", "", "The job board", "Bảng việc phải làm",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="job-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="job-out"><img src="${pic}" alt="">
         <div class="job-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="job-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-jobs="${esc(L.id)}"`);
  }

  /* ---------- steer Bolt (the signature) ---------- */
  const DIRS = ["N", "E", "S", "W"], STEP = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
  const FACING = { N: ["north", "hướng bắc"], E: ["east", "hướng đông"], S: ["south", "hướng nam"], W: ["west", "hướng tây"] };
  const CMD = { straight: ["Go straight.", "Đi thẳng."], left: ["Turn left.", "Rẽ trái."], right: ["Turn right.", "Rẽ phải."], back: ["Go back.", "Quay lại (lùi một ô)."] };
  let drive = null;
  function driveStart(D, m) { drive = { m, x: D.start.x, y: D.start.y, dir: D.start.dir, log: [], done: false, bump: false }; }
  function driveTarget(D) { return D.places.find((p) => p.name === D.missions[drive.m % D.missions.length]); }
  function steer(D) {
    if (!drive) driveStart(D, store.get("driveAt", 0));
    const T = driveTarget(D), cells = [];
    for (let y = 0; y < D.rows; y += 1) for (let x = 0; x < D.cols; x += 1) {
      const pl = D.places.find((p) => p.x === x && p.y === y), li = (D.lights || []).some((l) => l.x === x && l.y === y), bolt = drive.x === x && drive.y === y;
      cells.push(`<li class="cell${pl ? " has-place" : ""}${pl && pl === T ? " is-target" : ""}${li ? " has-light" : ""}${bolt ? " has-bolt" : ""}">
        ${pl ? `<img src="${pl.image}" alt=""><span class="cell-name">${esc(pl.name)}</span>` : ""}
        ${li && !pl ? '<span class="tl" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr">traffic lights</span>' : ""}
        ${bolt ? `<span class="bolt-car d-${drive.dir}" aria-label="Bolt, facing ${FACING[drive.dir][0]}">${BOLT}</span>` : ""}</li>`);
    }
    const [f, fv] = FACING[drive.dir];
    return panel("steer", "", D.title, D.titleVi,
      `<p class="how">${esc(D.how)}${vi(D.howVi)}</p>
       <div class="steer-in">
         <div class="steer-map"><span class="compass" aria-hidden="true">N</span><ol class="grid" style="--gc:${D.cols}" aria-label="Town map">${cells.join("")}</ol></div>
         <div class="steer-side">
           <div class="ticket-place"><img src="${T.image}" alt=""><p>Drive to the <b>${esc(T.name)}</b>${vi(`Lái đến ${T.vi}`)}</p></div>
           <p class="facing" aria-live="polite">Bolt is facing <b>${f}</b>.${vi(`Bolt đang quay ${fv}.`)}</p>
           ${drive.done ? `<p class="arrived" aria-live="polite">Beep beep! Bolt is at the ${esc(T.name)}!${vi(`Bíp bíp! Bolt đã đến ${T.vi}!`)}</p>
               <button type="button" class="steer-next" data-steer="next">Next place <span lang="vi">Nơi tiếp theo</span></button>`
             : `<div class="pedals">${Object.entries(CMD).map(([k, [en, v]]) => `<button type="button" class="pedal pd-${k}" data-steer="${k}"><span class="pd-ico" aria-hidden="true"></span>${esc(en)}${vi(v)}</button>`).join("")}</div>
               ${drive.bump ? `<p class="bump" aria-live="polite">Oops! Bolt can’t drive off the map.${vi("Ối! Bolt không thể chạy ra ngoài bản đồ.")}</p>` : ""}`}
           <ol class="steer-log" aria-label="Your directions">${drive.log.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
           <button type="button" class="link-btn" data-steer="reset">Start this place again <span lang="vi">Làm lại nơi này</span></button>
         </div></div>`, " data-steer-board");
  }
  function doSteer(k) {
    const D = K.lesson("2").drive;
    if (k === "next") { store.set("driveAt", (drive.m + 1) % D.missions.length); driveStart(D, drive.m + 1); }
    else if (k === "reset") driveStart(D, drive.m);
    else if (!drive.done) {
      drive.bump = false;
      const d = DIRS.indexOf(drive.dir);
      if (k === "left") drive.dir = DIRS[(d + 3) % 4];
      if (k === "right") drive.dir = DIRS[(d + 1) % 4];
      if (k === "straight" || k === "back") {
        const [dx, dy] = STEP[drive.dir], s = k === "back" ? -1 : 1, nx = drive.x + dx * s, ny = drive.y + dy * s;
        if (nx < 0 || ny < 0 || nx >= D.cols || ny >= D.rows) drive.bump = true; else { drive.x = nx; drive.y = ny; }
      }
      if (!drive.bump) { drive.log.push(CMD[k][0]); K.say(CMD[k][0]); }
      const T = driveTarget(D); if (drive.x === T.x && drive.y === T.y) { drive.done = true; K.say(`Beep beep! Bolt is at the ${T.name}!`); }
    }
    const el = $("[data-steer-board]"); if (el) el.outerHTML = steer(D);
    const again = $(`[data-steer="${k === "next" || k === "reset" ? "straight" : k}"]`) || $("[data-steer='next']"); if (again) again.focus();
  }

  /* ---------- story, chant, sound sorter, reading, school ---------- */
  function storyBlock(st) {
    return panel("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function chant(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))], done = store.get("chant", {});
    return panel("chant", "", `Chant: ${S.title}`, `Bài vè: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then say the chant together.${vi("Chọn từ đúng cho mỗi dòng rồi cùng đọc bài vè.")}</p>
       <ol class="chant-lines">${S.lines.map((l, i) => {
         const full = l.answer ? l.line.replace("___", l.answer) : l.line, ok = !l.answer || done[i];
         const opts = l.answer ? K.shuffle([l.answer, ...K.sample(bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase()), 2)]) : [];
         return `<li class="chant-line${ok ? " is-done" : ""}" data-chant="${i}"><img src="${l.image}" alt="">
           <p class="chant-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="chant-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-chant-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.note)}${vi(S.noteVi)}</p>`);
  }
  const SOUNDS = [["s", "/s/"], ["z", "/z/"], ["iz", "/iz/"]];
  const sortMiss = {};
  function sorter(L) {
    const got = store.get("sounds", {}), n = L.words.filter((w) => got[w.word]).length;
    return panel("sorter", "", "Sound garage: s, z or iz?", "Ga-ra âm thanh: s, z hay iz?",
      `<p class="how">Hear the word, then park it in the right garage.${vi("Nghe từ, rồi đỗ nó vào đúng ga-ra.")}</p>
       <p class="got" aria-live="polite"><b>${n}</b> of ${L.words.length} words parked <span lang="vi">từ đã đỗ đúng</span></p>
       <div class="bays">${SOUNDS.map(([k, t]) => `<div class="bay bay-${k}"><p class="bay-h">${t}</p><ul>${L.words.filter((w) => got[w.word] === k).map((w) => `<li>${esc(w.word)}</li>`).join("")}</ul></div>`).join("")}</div>
       <ul class="sort-list">${L.words.filter((w) => !got[w.word]).map((w) => `<li class="sort-item" data-sort="${esc(w.word)}">${listen(w.word, "", "say say-sort")}
         <span class="sort-opts">${SOUNDS.map(([k, t]) => `<button type="button" data-sound="${k}"${(sortMiss[w.word] || []).includes(k) ? ' disabled data-state="wrong"' : ""}>${t}</button>`).join("")}</span></li>`).join("")}</ul>
       ${n >= L.words.length ? `<p class="arrived">Every word is parked!${vi("Đã đỗ hết các từ!")} <button type="button" class="link-btn" data-sort-reset>Sort again <span lang="vi">Làm lại</span></button></p>` : ""}`, " data-sorter");
  }
  function textBlock(T) {
    return panel("note", "", T.title, T.titleVi,
      `<div class="note-in"><img src="${T.image}" alt="" loading="lazy"><div>${T.paras.map(([en, v]) => listen(en, v, "say say-para")).join("")}</div></div><p class="source">${esc(T.note)}${vi(T.noteVi)}</p>`);
  }
  function reading(R) {
    return panel("reading", "", R.title, R.titleVi,
      `<ol class="read-row">${R.paras.map((p, i) => `<li class="read-card"><span class="read-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.note)}${vi(R.noteVi)}</p>`);
  }
  function school(S) {
    return panel("school", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="school-list">${S.items.map((it) => `<li><details><summary><img src="${it.image}" alt=""><span>${esc(nice(it.q))}</span></summary>${listen(it.a, it.aVi, "say say-way")}</details></li>`).join("")}</ol>
       <p class="source">${esc(S.note)}${vi(S.noteVi)}</p>`);
  }
  function writing(W) {
    return panel("writing", "", W.title, W.titleVi,
      `<div class="note-in"><img src="${W.image}" alt="" loading="lazy"><div><p class="how">${esc(W.how)}${vi(W.howVi)}</p>
       <ol class="steps-list">${W.lines.map(([v, rest]) => `<li><button type="button" class="step-line" data-say="${esc(K.plain(`${v} ${rest}`))}"><b class="verb">${esc(v)}</b> ${esc(nice(rest))}</button></li>`).join("")}</ol></div></div>`);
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
    return panel("checkpoint", "practice", "Checkpoint", "Trạm kiểm tra",
      `<p class="cp-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="cp-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", o.wrong ? "Wrong way!" : "Remember", o.wrong ? "Đi sai đường!" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="block-head"><span class="block-no" aria-hidden="true">${esc(L.id)}</span><div class="block-sign">
          <p class="block-kicker">Block ${esc(L.id)} <span lang="vi">Khu ${esc(L.id)}</span>${L.page ? ` · Student Book page ${esc(L.page)} <span lang="vi">sách trang ${esc(L.page)}</span>` : ""}</p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="block-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <img class="block-pic" src="${L.stop}" alt=""></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.text ? textBlock(L.text) : ""}${L.id === "4" ? sorter(L) : ""}
      ${routeCards(L)}${L.builder ? jobBoard(L) : ""}${L.drive ? steer(L.drive) : ""}${L.chant ? chant(L.chant) : ""}
      ${L.school ? school(L.school) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-block"><button type="button" data-go="${next}">${next === "review" ? "Start the delivery route" : `Drive to block ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Bắt đầu tuyến giao hàng" : `Chạy đến khu ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the delivery route (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const got = () => store.ticked("route");
  function routeQ() { return POOL[store.get("routeAt", 0) % POOL.length]; }
  function route() {
    const f = got(), full = f.size >= ITEMS.length, at = ITEMS.findIndex((_, i) => !f.has(String(i)));
    return `<div class="delivery${full ? " is-full" : ""}" id="delivery">
      <ol class="stops">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="stop${on ? " is-on" : ""}${i === at ? " is-next" : ""}"><span class="stop-dot" aria-hidden="true">${i + 1}</span>
          <span class="stop-pic">${on ? `<img src="${w.image}" alt="">` : '<span class="parcel" aria-hidden="true"></span>'}</span>
          <span class="stop-word">${on ? esc(nice(w.word)) : `<span class="sr">Stop ${i + 1}, parcel not delivered yet</span>`}</span>${i === at ? `<span class="stop-bolt" aria-hidden="true">${BOLT}</span>` : ""}</li>`;
      }).join("")}<li class="stop stop-end${full ? " is-on" : ""}"><span class="stop-dot" aria-hidden="true">★</span><span class="stop-word">Movie theater <span lang="vi">Rạp phim</span></span>${full ? `<span class="stop-bolt" aria-hidden="true">${BOLT}</span>` : ""}</li></ol>
      <div class="dispatch">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="route-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="route-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-route-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card route-q" data-flow="route"><p class="how">${esc(COL.how)}</p>${question(routeQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="block-head is-route"><span class="block-no" aria-hidden="true">★</span><div class="block-sign"><p class="block-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p>
        <h2 id="h-review">The delivery route${vi("Tuyến giao hàng")}</h2><p class="block-sub">${esc(F.intro)}${vi(F.introVi)}</p></div><img class="block-pic" src="${F.stop}" alt=""></header>
      ${panel("route-panel", "", "Deliver the parcels", "Giao các kiện hàng", route())}
      ${panel("recap", "", "One line from every block", "Mỗi khu một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question garage (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question garage${vi("Ga-ra câu hỏi")}</h2>
      <label>Block <span lang="vi">Khu</span> <select id="bankFilter">${[["all", "All blocks"], ...LESSONS.map((L) => [L.id, `Block ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games park${vi("Công viên trò chơi")}</h2><div id="gamesHost"></div></section>`;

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
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c99600", cool: C.accent2, good: C.accent4, bad: "#c0392b", display: "Bai Jamjuree", read: "Mulish" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .road"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the sat-nav (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="satnav s-${hue(Math.max(0, LESSONS.indexOf(L)))}" data-dir="${v.dir || ""}">
      <header class="satnav-top"><p><span class="satnav-dot" aria-hidden="true"></span>Block ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="satnav-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="satnav-screen${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="satnav-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="satnav-text">${sl.top ? `<p class="satnav-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="satnav-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="satnav-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="satnav-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="satnav-route" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Route steps" });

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
    if (kind === "route") {
      if (ok) {
        const f = got(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("route", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("routeAt", store.get("routeAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-route-next>${ok ? "Drive on" : "Try another"} <span lang="vi">${ok ? "Chạy tiếp" : "Câu khác"}</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".plate");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), g = $(`[data-got="${L.id}"]`); if (g) g.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.steer) { doSteer(d.steer); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-jobs]").outerHTML = jobBoard(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".checkpoint").outerHTML = practice(L); return; }
    if (d.routeNext != null || d.routeReset != null) { if (d.routeReset != null) { store.set("route", []); store.set("routeAt", 0); } $("#delivery").outerHTML = route(); return; }
    if (d.sound) {
      const item = t.closest("[data-sort]"), word = item.dataset.sort, L4 = K.lesson("4"), w = L4.words.find((x) => x.word === word);
      if (w.sound === d.sound) { const s = store.get("sounds", {}); s[word] = d.sound; store.set("sounds", s); autoSay(word); }
      else (sortMiss[word] = sortMiss[word] || []).push(d.sound);
      $("[data-sorter]").outerHTML = sorter(L4); return;
    }
    if (d.sortReset != null) { store.set("sounds", {}); Object.keys(sortMiss).forEach((k) => delete sortMiss[k]); $("[data-sorter]").outerHTML = sorter(K.lesson("4")); return; }
    if (d.chantPick != null) {
      const li = t.closest("[data-chant]"), i = +li.dataset.chant, S = K.lesson("3").chant, l = S.lines[i];
      if (t.dataset.chantPick === l.answer) { const done = store.get("chant", {}); done[i] = true; store.set("chant", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".chant").outerHTML = chant(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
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
