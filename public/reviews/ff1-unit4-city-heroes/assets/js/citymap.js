/* City Heroes: this unit's own design (Family and Friends 1 Unit 4 "He's a hero!").
   A geometric mid-century city poster: one day across town meeting the people who help. The menu is the round face of the
   town-hall clock, cut into six coloured wedges, one hour of the day per lesson (8 am at the school gate … 6 pm in town);
   the hand points at the lesson you are in, and each wedge fills from the centre as its words are heard. Words are small
   posters (a flat disc behind each helper, the name on a navy band, a round thank-you sticker once heard); grammar sits on
   enamel street-sign plates; the signature is Who's who? (a helper hidden behind two sliding poster shapes: pick a job card,
   ask Is he a …?, open the shapes on the answer); the big review is the hero wall, where twelve round thank-you badges are
   pinned with right answers.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["cobalt", "mustard", "brick", "mint", "peach", "navy"];
  const HOURS = [["8 am", "8 giờ sáng"], ["10 am", "10 giờ sáng"], ["12 noon", "12 giờ trưa"], ["2 pm", "2 giờ chiều"], ["4 pm", "4 giờ chiều"], ["6 pm", "6 giờ tối"]];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/></svg>';
  const TICK = '<svg class="mark is-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: slot words on little sign plates, + between them, → between a question and its answer */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-x" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-label="becomes">→</span><span class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* every block of a lesson is one poster panel with a flat shape in its corner */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span class="panel-dot" aria-hidden="true"></span>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <span class="landing-sun" aria-hidden="true"></span>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 4</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Bắt đầu một ngày</span></button>
      </div>`;
  }

  /* ---------- the town-hall clock: six wedges, one hour per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  const at = (deg, r) => { const a = ((deg - 90) * Math.PI) / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; };
  const wedge = (k, r) => { const [x1, y1] = at(k * 60, r), [x2, y2] = at(k * 60 + 60, r); return `M100 100L${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`; };
  function clock() {
    const n = LESSONS.findIndex((L) => current === `lesson-${L.id}`);
    const hand = n < 0 ? 0 : n * 60 + 30;
    return `<svg class="clock" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="clock-rim" cx="100" cy="100" r="98"/>
      ${LESSONS.map((L, k) => { const lit = heardIn(L) / L.words.length; return `<path class="w-back c-${hue(k)}" d="${wedge(k, 86)}"/>${lit > 0 ? `<path class="w-fill c-${hue(k)}" d="${wedge(k, Math.max(14, 86 * lit))}"/>` : ""}`; }).join("")}
      ${LESSONS.map((_, k) => { const [x, y] = at(k * 60, 86); return `<line class="w-line" x1="100" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join("")}
      <g class="hand${n < 0 ? " is-rest" : ""}" style="transform:rotate(${hand}deg)"><path d="M95 104L100 26L105 104Z"/></g>
      <circle class="clock-pin" cx="100" cy="100" r="9"/></svg>`;
  }
  function renderNav() {
    const hours = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="hour c-${hue(i)}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(HOURS[i][0])}, lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><img class="hour-pic" src="${L.stop}" alt="">
        <span class="hour-time" aria-hidden="true">${esc(HOURS[i][0])}</span><span class="hour-name" aria-hidden="true">${esc(nice(L.title))}</span>${full ? `<span class="hour-done" aria-hidden="true">${STAR}</span>` : ""}</button></li>`;
    }).join("");
    const extra = [["review", "Hero wall", "Bức tường người hùng"], ["bank", "Question box", "Hộp câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="ticket" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="town">${clock()}<ol class="hours" aria-label="Lessons, one hour of the day each">${hours}</ol></div><ol class="tickets" aria-label="More">${extra}</ol>`;
  }

  /* ---------- words: small posters ---------- */
  const WORD_TITLES = [["Meet the helpers", "Gặp gỡ những người giúp đỡ"], ["He or she?", "Chú ấy hay cô ấy?"], ["More helpers", "Thêm những người giúp đỡ"],
    ["Sound posters", "Áp phích âm"], ["Milly’s family words", "Từ về gia đình Milly"], ["People in town", "Mọi người trong thị trấn"]];
  function poster(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || hue(i);
    return `<li class="poster t-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="poster-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="poster-pic"><span class="poster-disc" aria-hidden="true"></span><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="poster-sticker" aria-hidden="true">${STAR}</span>
        <span class="poster-word">${esc(nice(w.word))}</span><span class="poster-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="poster-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const [title, titleVi] = WORD_TITLES[LESSONS.indexOf(L)] || WORD_TITLES[0];
    return panel("words", "vocab", title, titleVi,
      `<p class="how">Tap a poster to hear the word. A heard word gets a thank-you sticker.${vi("Chạm vào áp phích để nghe từ. Từ đã nghe được dán sao cảm ơn.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="posters" style="--cols:${L.cols || 3}">${L.words.map((w, i) => poster(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: enamel street-sign plates ---------- */
  function signs(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("signs", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sign-row">${G.steps.map((s, i) => `<li class="sign">
          <p class="sign-step"><span class="sign-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="sign-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="sign-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="sign-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="sign-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- Who's who? (builder): a helper behind two poster shapes, a job card, the shapes open on the answer ---------- */
  const picks = {}, opened = {};
  function whosWho(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map((_, k) => (k ? 1 : 0))), r = K.row(B, p) || B.rows[0];
    const open = !!opened[L.id], who = B.pickers[0].options[p[0]];
    return panel("whoswho", "", "Who’s who?", "Ai làm nghề gì?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="ww-grid">
         <div class="ww-stage${open ? " is-open" : ""}">
           <img src="${r.image || who.image}" alt="${open ? esc(nice(who.label)) : "A helper hidden behind two shapes"}">
           <span class="ww-shape is-left" aria-hidden="true"></span><span class="ww-shape is-right" aria-hidden="true"></span>
           ${open ? `<span class="ww-verdict is-${String(r.tag).toLowerCase()}" aria-hidden="true">${r.tag === "Yes" ? TICK : "✗"}</span>` : ""}
         </div>
         <div class="ww-side">
           <div class="ww-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
             <div class="ww-faces">${B.pickers[0].options.map((o, j) => `<button type="button" class="ww-face" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}" aria-label="Helper ${j + 1}"><img src="${o.image}" alt=""></button>`).join("")}</div></div>
           <div class="ww-pick" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             <div class="ww-cards">${B.pickers[1].options.map((o, j) => `<button type="button" class="ww-card" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}">${esc(nice(o.label))}</button>`).join("")}</div></div>
           <button type="button" class="ww-line is-q" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           ${open ? `<button type="button" class="ww-line is-a" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi)}</button>`
             : `<button type="button" class="ww-open" data-open="${esc(L.id)}">Open the shapes <span lang="vi">Mở ra xem</span></button>`}
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story: a row of street posters ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3): title, page, the jobs to tap when heard ---------- */
  const songHeard = new Set(store.get("songHeard", []));
  function song(S, L) {
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-in"><img src="${S.image}" alt="" loading="lazy"><div>
        <p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">Play the song. Tap each job when you hear it.${vi("Mở bài hát. Nghe thấy nghề nào thì chạm vào nghề đó.")}</p>
        <ul class="song-jobs">${S.listenFor.map((job) => { const w = L.words.find((x) => x.word === job); const on = songHeard.has(job);
          return `<li><button type="button" class="song-job${on ? " is-on" : ""}" data-song="${esc(job)}" data-say="${esc(job)}" aria-pressed="${on}">${w ? `<img src="${w.image}" alt="">` : ""}<b>${esc(job)}</b>${on ? STAR : ""}</button></li>`; }).join("")}</ul>
        <p class="got">${songHeard.size} of ${S.listenFor.length} heard <span lang="vi">nghề đã nghe</span>${songHeard.size ? ` <button type="button" class="link-btn" data-song-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p>
        <p class="source">${esc(S.note)}${vi(S.noteVi)}</p></div></div>`, " data-song-board");
  }

  /* ---------- chant (Lesson 4): find the words that start with m, n, o, p ---------- */
  const chFound = new Set(store.get("chFound", []));
  const bareOf = (word) => word.replace(/[^A-Za-z]/g, "");
  const startsMnop = (word) => /^[mnop]/i.test(bareOf(word)) && bareOf(word).length > 1;
  function chant(T) {
    const total = T.lines.reduce((n, [l]) => n + l.split(" ").filter(startsMnop).length, 0);
    return panel("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const id = `${li}:${wi}`;
          return startsMnop(word) ? `<button type="button" class="ch-word${chFound.has(id) ? " is-found" : ""}" data-ch="${id}" data-say="${esc(bareOf(word))}"><span class="ch">${esc(word.charAt(0))}</span>${esc(word.slice(1))}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${chFound.size} of ${total} words found <span lang="vi">từ đã tìm</span></p>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, " data-chant");
  }

  /* ---------- letter stops (Lesson 4): a picture goes to the round stop sign of its first letter ---------- */
  const sortAt = {}, sortDone = store.get("sorted", {});
  function letters(S, L) {
    const id = L.id, done = sortDone[id] || {}, now = sortAt[id];
    const all = S.items.every((_, i) => done[i] != null);
    return panel("letters", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="sort-items">${S.items.map(([word, im], i) => (done[i] != null ? "" : `<li><button type="button" class="sort-item${now === i ? " is-on" : ""}" data-sort-item="${i}" data-sorter="${esc(id)}" aria-pressed="${now === i}" data-say="${esc(word)}"><img src="${pic(im)}" alt=""><b>${esc(nice(word))}</b></button></li>`)).join("")}</ul>
       <div class="stops">${S.bins.map(([b], k) => `<button type="button" class="stop c-${hue(k)}" data-sort-bin="${k}" data-sorter="${esc(id)}"${now == null ? " disabled" : ""} aria-label="First letter ${esc(b)}"><span class="stop-sign" aria-hidden="true">${esc(b)}</span>
         <span class="stop-in">${S.items.map(([word, im], i) => (done[i] === k ? `<span class="stop-word"><img src="${pic(im)}" alt="">${esc(nice(word))}</span>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${all ? `All at their stops!${vi("Xếp xong rồi!")} <button type="button" class="link-btn" data-sort-reset="${esc(id)}">Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, ` data-sort-board="${esc(id)}"`);
  }

  /* ---------- reading (Lesson 5): Milly's family, part by part, then whose job? ---------- */
  function reading(R) {
    return panel("reading", "", R.title, R.titleVi,
      `<ol class="read-parts">${R.paras.map((p) => `<li class="reader"><img src="${p.image}" alt="${esc(p.who)}" loading="lazy"><div><b>${esc(p.who)}</b>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const jobOpen = new Set(store.get("jobs", []));
  function whose(R) {
    const face = (name) => R.paras.find((p) => p.who === name);
    return panel("whose", "", "Whose job is it?", "Nghề của ai?",
      `<p class="how">Read again. Tap a job to see who does it.${vi("Đọc lại. Chạm vào một nghề để xem ai làm nghề đó.")}</p>
       <ul class="whose-row">${R.whose.map(([job, who], k) => { const open = jobOpen.has(String(k)), f = face(who), he = who === "Mom" ? "She" : "He";
         return `<li><button type="button" class="whose-card${open ? " is-open" : ""}" data-job="${k}" data-say="${esc(open ? `${who}. ${he}’s a ${job}.` : job)}" aria-label="${esc(job)}">
           <span class="whose-job">${esc(job)}</span>${open ? `<img src="${f.image}" alt=""><span class="whose-who">${esc(who)}</span><span class="whose-line">${esc(nice(`${he}’s a ${job}.`))}</span>` : '<span class="whose-q" aria-hidden="true">?</span>'}</button></li>`; }).join("")}</ul>
       ${jobOpen.size ? `<p class="got"><button type="button" class="link-btn" data-jobs-reset>Close them <span lang="vi">Đóng lại</span></button></p>` : ""}`, " data-whose");
  }

  /* ---------- listening (Lesson 6): hear a person, tap their job ---------- */
  const heardJob = store.get("listenJobs", {});
  const sheHe = (name) => (/^(Mrs|Miss)/.test(name) ? "She" : "He");
  function listening(F, L) {
    return panel("listening", "", F.title, F.titleVi,
      `${F.image ? `<img class="listen-scene" src="${F.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="listen-row">${F.items.map(([name, im, job, script], i) => {
         const id = `${L.id}:${i}`, got = heardJob[id], right = got === job;
         return `<li class="person${right ? " is-done" : got ? " is-wrong" : ""}"><span class="person-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="person-face" data-say="${esc(K.plain(script))}" aria-label="Person ${i + 1}: listen"><img src="${pic(im)}" alt=""><span>${EAR}${right ? esc(name) : "Listen"}</span></button>
           <div class="person-jobs" role="group" aria-label="Which job?">${F.jobs.map((j) => `<button type="button" data-hear="${esc(id)}" data-job-pick="${esc(j)}" aria-pressed="${got === j}"${right ? " disabled" : ""}>${esc(j)}</button>`).join("")}</div>
           ${right ? `<p class="person-say">${esc(nice(`${name}: ${sheHe(name)}’s a ${job}.`))}</p>` : got ? `<p class="person-say">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-listening");
  }
  function speak(S) {
    return panel("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Point to a person in town. Your friend asks, you answer.${vi("Chỉ vào một người trong thị trấn. Bạn hỏi, em trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>
       ${S.cue2 ? `<div class="speak-pair">${listen(S.cue2, S.cue2Vi, "say say-cue")}${listen(S.reply2, S.reply2Vi, "say say-reply")}</div>` : ""}`);
  }

  /* ---------- writing (Lesson 6): a capital letter and a period; then my family ---------- */
  const fixed = store.get("fixed", {});
  const myPick = store.get("myFamily", { who: 0, job: 0 });
  function writing(W) {
    const who = W.who[myPick.who] || W.who[0], job = W.jobs[myPick.job] || W.jobs[0];
    const one = `This is ${who[0]}.`, two = `${who[1] === "he" ? "He" : "She"}’s ${/^[aeiou]/.test(job) ? "an" : "a"} ${job}.`;
    return panel("writing", "", `Writing: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">${esc(W.how)}${vi(W.howVi)}</p>
       <ol class="fix-list">${W.fix.map(([raw, right, im], i) => { const f = fixed[i] || {}, done = f.cap && f.dot;
         return `<li class="fix${done ? " is-done" : ""}"><img src="${pic(im)}" alt="">
           <p class="fix-line"><button type="button" class="fix-cap${f.cap ? " is-on" : ""}" data-fix="${i}" data-part="cap" aria-label="First letter: make it a capital"${f.cap ? " disabled" : ""}>${esc(f.cap ? right.charAt(0) : raw.charAt(0))}</button>${esc(nice(raw.slice(1)))}<button type="button" class="fix-dot${f.dot ? " is-on" : ""}" data-fix="${i}" data-part="dot" aria-label="Add the period"${f.dot ? " disabled" : ""}>${f.dot ? "." : "_"}</button></p>
           ${done ? listen(right, "", "say say-fix") : ""}</li>`; }).join("")}</ol>
       <h4 class="sub-h">Now write about your family${vi("Bây giờ viết về gia đình em")}</h4>
       <div class="my-family"><div class="my-pick" role="group" aria-label="Who?">${W.who.map(([en, , v], k) => `<button type="button" data-my="who" data-i="${k}" aria-pressed="${myPick.who === k}">${esc(en)}${vi(v)}</button>`).join("")}</div>
         <div class="my-pick" role="group" aria-label="Which job?">${W.jobs.map((j, k) => `<button type="button" data-my="job" data-i="${k}" aria-pressed="${myPick.job === k}">${esc(j)}</button>`).join("")}</div>
         <div class="my-note">${listen(one, "", "say say-note")}${listen(two, "", "say say-note")}<p class="how">Write the two sentences in your notebook.${vi("Viết hai câu này vào vở nhé.")}</p></div></div>
       <p class="source">${esc(W.source)}${vi(W.sourceVi)}</p>`, " data-writing");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}${q.speak ? listen(q.speak, "Nghe trước khi trả lời", "say say-q") : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("quiz", "practice", "Quick questions", "Câu hỏi nhanh",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson c-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="plate"><span class="plate-time" aria-hidden="true"><b>${esc(HOURS[n][0])}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="plate-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="plate-meta">Lesson ${esc(L.id)} · ${esc(HOURS[n][0])} · Student Book page ${esc(L.page)} <span lang="vi">Bài ${esc(L.id)} · ${esc(HOURS[n][1])} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="board">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? reading(L.reading) + whose(L.reading) : ""}
      ${L.listen ? listening(L.listen, L) : ""}${L.song ? song(L.song, L) : ""}${L.chant ? chant(L.chant) : ""}
      ${signs(L)}${L.builder ? whosWho(L) : ""}${L.sort ? letters(L.sort, L) : ""}${L.speak ? speak(L.speak) : ""}${L.writing ? writing(L.writing) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-hour"><button type="button" data-go="${next}">${next === "review" ? "Go to the hero wall" : `Next: ${esc(HOURS[n + 1][0])}, ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến bức tường người hùng" : "Giờ tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the hero wall (the big review): twelve thank-you badges pinned one by one ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const pinned = () => store.ticked("wall");
  function wallQ() { return POOL[store.get("wallAt", 0) % POOL.length]; }
  let cheer = false;
  const empty = (i) => `<span class="badge-ring" aria-hidden="true"></span><span class="sr">Badge ${i + 1}, not pinned yet</span>`;
  const badge = (w) => `<span class="badge-in"><img src="${w.image}" alt=""></span><span class="badge-word">${esc(nice(w.word))}</span>`;
  function wall() {
    const f = pinned(), full = f.size >= ITEMS.length;
    return `<div class="wall${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="wall">
      <ol class="badges">${ITEMS.map((w, i) => `<li class="badge b-${hue(i)}${f.has(String(i)) ? " is-pinned" : ""}">${f.has(String(i)) ? badge(w) : empty(i)}</li>`).join("")}</ol>
      <div class="wall-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="wall-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="wall-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-wall-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card wall-q" data-flow="wall"><p class="how">${esc(COL.how)}</p>${question(wallQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="plate is-wall"><span class="plate-time" aria-hidden="true"><b>${STAR}</b></span><div><h2 id="h-review">Hero wall${vi("Bức tường người hùng")}</h2><p class="plate-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("wall-panel", "", "Pin the thank-you badges", "Gắn huy hiệu cảm ơn", wall())}
      ${panel("recap", "", "One line from every hour", "Mỗi giờ một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${esc(HOURS[i][0])}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question box (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question box${vi("Hộp câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L, i) => [L.id, `${HOURS[i][0]}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games in the square${vi("Trò chơi ở quảng trường")}</h2><div id="gamesHost"></div></section>`;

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
    cheer = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c48b0c", cool: C.accent2, good: "#1f7a5c", bad: C.accent4, display: "Saira Semi Condensed", read: "Signika" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the poster-kiosk deck (grammar slides): a fresh poster for every slide, shapes for progress ---------- */
  const SHAPES = ["circle", "square", "half", "tri"];
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, k = Math.max(0, LESSONS.indexOf(L));
    return `<div class="deck c-${hue(k)}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p><b>${esc(HOURS[k][0])}</b> ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-poster${pics.length ? "" : " no-pic"}" aria-live="polite">
        <span class="deck-shape" aria-hidden="true"></span>
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="shapes" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="s-${SHAPES[i % SHAPES.length]}${i <= v.at ? " is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Poster slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = given(qbox, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(qbox.dataset.tries || 0) + 1;
    qbox.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    qbox.dataset.done = ok ? "right" : "shown";
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (b.dataset.say == null) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "wall") {
      if (ok) {
        const f = pinned(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("wall", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (pinned().size >= ITEMS.length) { cheer = true; $("#wall").outerHTML = wall(); return; }
          const b = document.querySelectorAll(".badge")[k];
          if (b) { b.classList.add("is-pinned", "just-pinned"); b.innerHTML = badge(ITEMS[k]); }
          const cnt = $(".wall-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: pinned().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: pinned().size, total: ITEMS.length }))}`;
        }
      }
      store.set("wallAt", store.get("wallAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-wall-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, now = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${now + 1 < n ? "Next question" : "Start again"} <span lang="vi">${now + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".poster");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; opened[d.lesson] = false; t.closest("[data-maker]").outerHTML = whosWho(K.lesson(d.lesson)); const b = $(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.open) { opened[d.open] = true; const L = K.lesson(d.open); t.closest("[data-maker]").outerHTML = whosWho(L); const r = K.row(L.builder, picks[L.id]); if (r) autoSay(K.plain(K.sentence(r.a))); const b = $("[data-maker] .ww-line.is-a"); if (b) b.focus(); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.wallNext != null || d.wallReset != null) { if (d.wallReset != null) { store.set("wall", []); store.set("wallAt", 0); } cheer = false; $("#wall").outerHTML = wall(); return; }
    if (d.song) { if (songHeard.has(d.song)) songHeard.delete(d.song); else songHeard.add(d.song); store.set("songHeard", [...songHeard]); const L = lessonWith("song"); reboard("[data-song-board]", song(L.song, L)); const b = $(`[data-song="${d.song}"]`); if (b) b.focus(); return; }
    if (d.songReset != null) { songHeard.clear(); store.set("songHeard", []); const L = lessonWith("song"); reboard("[data-song-board]", song(L.song, L)); return; }
    if (d.ch) { chFound.add(d.ch); store.set("chFound", [...chFound]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-ch="${d.ch}"]`); if (b) b.focus(); return; }
    if (d.sortItem != null) { sortAt[d.sorter] = +d.sortItem; const L = K.lesson(d.sorter); reboard(`[data-sort-board="${d.sorter}"]`, letters(L.sort, L)); return; }
    if (d.sortBin != null) {
      const id = d.sorter, L = K.lesson(id), S = L.sort, i = sortAt[id];
      if (i == null) return;
      if (S.items[i][2] === +d.sortBin) {
        const done = sortDone[id] || (sortDone[id] = {}); done[i] = +d.sortBin; store.set("sorted", sortDone); sortAt[id] = null;
        autoSay(`${S.bins[+d.sortBin][0]}. ${S.items[i][0]}`);
        reboard(`[data-sort-board="${id}"]`, letters(S, L));
      } else { const fb = t.closest(".letters").querySelector(".feedback"); fb.innerHTML = `Not that one. Say the word again and listen to the first sound.${vi("Chưa đúng. Đọc lại từ và nghe âm đầu nhé.")}`; }
      return;
    }
    if (d.sortReset) { sortDone[d.sortReset] = {}; store.set("sorted", sortDone); sortAt[d.sortReset] = null; const L = K.lesson(d.sortReset); reboard(`[data-sort-board="${d.sortReset}"]`, letters(L.sort, L)); return; }
    if (d.job != null) { jobOpen.add(d.job); store.set("jobs", [...jobOpen]); reboard("[data-whose]", whose(lessonWith("reading").reading)); const b = $(`[data-job="${d.job}"]`); if (b) b.focus(); return; }
    if (d.jobsReset != null) { jobOpen.clear(); store.set("jobs", []); reboard("[data-whose]", whose(lessonWith("reading").reading)); return; }
    if (d.hear) {
      heardJob[d.hear] = d.jobPick; store.set("listenJobs", heardJob);
      const L = K.lesson(d.hear.split(":")[0]), it = L.listen.items[+d.hear.split(":")[1]];
      if (d.jobPick === it[2]) autoSay(`${it[0]}. ${sheHe(it[0])}’s a ${it[2]}.`);
      reboard("[data-listening]", listening(L.listen, L)); return;
    }
    if (d.fix != null) {
      const f = fixed[d.fix] || (fixed[d.fix] = {}); f[d.part] = true; store.set("fixed", fixed);
      const W = lessonWith("writing").writing; if (f.cap && f.dot) autoSay(W.fix[+d.fix][1]);
      reboard("[data-writing]", writing(W)); return;
    }
    if (d.my) { myPick[d.my] = +d.i; store.set("myFamily", myPick); reboard("[data-writing]", writing(lessonWith("writing").writing)); const b = $(`[data-my="${d.my}"][data-i="${d.i}"]`); if (b) b.focus(); }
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
