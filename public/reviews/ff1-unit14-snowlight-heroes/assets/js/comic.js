/* Snowlight Heroes: this unit's own design (Family and Friends 1 Unit 14 "Action Boy can run!").
   A comic book about Billy's toy hero at a snowy hero camp. The menu is a spinner rack of comic issues (#1 to #6; each cover's
   snowflake turns gold once its words are heard), every lesson is one issue, words are comic panels that get a POW! burst once
   heard, grammar is drawn as hero power cards (can ✓ / can't ✗), and the big review is the snowy hero course where each right
   answer lights a hero badge on Action Boy's cape.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["red", "blue", "yellow"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const FLAKE = '<svg class="flake" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5"/></svg>';
  const POW = (word) => `<svg class="pow" viewBox="0 0 120 80" aria-hidden="true"><path d="M60 2l9 18 20-10-4 21 30 3-24 13 17 17-27-4-5 18-16-15-14 15-4-18-27 4 17-17L8 34l30-3-4-21 20 10z"/><text x="60" y="48" text-anchor="middle">${esc(word)}</text></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const formula = (src) => String(src || "").split("\n").map(formula1).join("");
  /* the general structure's numbered arrows: from → to, the reason in English (and Vietnamese); a fix is drawn ✗ then ✓ */
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why, whyEn, kind]) => `<li class="arrow${kind === "fix" ? " is-fix" : ""}">
      <p class="arrow-row">${kind === "fix" ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${kind === "fix" ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why">${whyEn ? esc(nice(whyEn)) : ""}${vi(why)}</p></li>`).join("")}</ol>` : "");
  /* every block of the page is a comic page section with a yellow caption box for its title */
  const box = (cls, land, title, titleVi, body, extra = "") => `<section class="cbox ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="caption">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the comic's front cover ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-dots" aria-hidden="true"></div><div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="cover-strap"><span>Family and Friends 1</span> <span>Unit 14</span></p>
        <h1 class="cover-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở số 1</span></button>
      </div>`;
  }

  /* ---------- the spinner rack of comic issues ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const issues = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="issue i-${hue(i)}${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Issue ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="issue-pic"><img src="${L.stop}" alt=""></span><span class="issue-no" aria-hidden="true">#${esc(L.id)}</span>
        <span class="issue-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="issue-meter" aria-hidden="true"><i></i></span>${FLAKE}</button></li>`;
    }).join("");
    const extra = [["review", "Hero course", "Đường tập anh hùng"], ["bank", "Comic shop", "Quầy câu hỏi"], ["games", "Arcade", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="extra-tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="rack" aria-label="Lessons">${issues}${extra}</ol>`;
  }

  /* ---------- word panels ---------- */
  function wordPanel(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || hue(i);
    return `<li class="cpanel p-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="cpanel-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="cpanel-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="cpanel-word">${esc(nice(w.word))}</span><span class="cpanel-vi" lang="vi">${esc(w.vi)}</span>
        ${POW(["POW!", "ZAP!", "WOW!"][i % 3])}
      </button>
      ${w.model ? `<button type="button" class="cpanel-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return box("words", "vocab", "Word panels", "Khung từ vựng",
      `<p class="how">Tap a panel to hear it. Every panel you hear gets a POW! and fills the issue’s snowflake.${vi("Chạm vào khung để nghe. Mỗi khung đã nghe sẽ có chữ POW! và tô thêm bông tuyết của số truyện.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} panels heard <span lang="vi">khung đã nghe</span></p>
       <ul class="cpanels" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => wordPanel(w, L, i)).join("")}</ul>`);
  }

  /* ---------- hero power cards (grammar) ---------- */
  function powers(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return box("powers", "grammar", `Power cards: ${G.title || (talk ? "Useful language" : "Grammar")}`, `Thẻ sức mạnh: ${G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp")}`,
      `<ol class="power-list">${G.steps.map((s, i) => `<li class="power">
          <span class="power-no" aria-hidden="true">${i + 1}</span>
          <div class="power-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4><p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="power-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="power-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="power-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div>
          <img class="power-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></li>`).join("")}</ol>`);
  }

  /* ---------- sentence maker with a ✓ / ✗ power badge ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const badge = r.tag ? `<span class="badge ${r.tag === "✓" ? "is-yes" : "is-no"}" aria-label="${r.tag === "✓" ? "can" : "can’t"}">${esc(r.tag)}</span>` : "";
    return box("maker", "", "Sentence maker", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><span class="maker-frame"><img src="${pic}" alt="">${badge}</span>
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v], k) => `<button type="button" class="maker-line${k ? " is-reply" : ""}" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story strip, reading, check chart, listening, song, quiz ---------- */
  function storyBlock(st) {
    return box("strip", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="strip-row">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return box("reads", "", R.title, R.titleVi,
      `<p class="how">${esc(R.how || "Tap a part to hear it.")}${vi(R.howVi || "Chạm vào từng đoạn để nghe.")}</p>
       <ol class="read-row">${R.paras.map(([en, v], i) => `<li class="read r-${hue(i)}">${(R.images || [])[i] ? `<img src="${R.images[i]}" alt="" loading="lazy">` : ""}${listen(en, v, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const chartOpen = new Set();
  function chart(T) {
    return box("chart", "", T.title, T.titleVi,
      `<p class="how">Say your answer, then tap a box to check it.${vi("Nói câu trả lời, rồi chạm vào ô để kiểm tra.")}</p>
       <div class="chart-scroll"><table class="check-chart"><thead><tr><th scope="col"><span class="sr">Sentence</span></th>${T.festivals.map(([n, nv, pic]) => `<th scope="col"><img src="assets/img/${pic}.webp" alt="">${esc(n)}${vi(nv)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([q, qv, cells], r) => `<tr><th scope="row">${esc(nice(q))}${vi(qv)}</th>${cells.map((c, k) => {
         const id = `${r}:${k}`, open = chartOpen.has(id), yes = c === "✓";
         return `<td><button type="button" class="cell${open ? ` is-open ${yes ? "is-yes" : "is-no"}` : ""}" data-chart="${id}" data-say="${esc(`${T.festivals[k][0]}: ${yes ? "yes" : "no"}`)}" aria-label="${esc(`${T.festivals[k][0]}, ${nice(q)}`)}">${open ? esc(c) : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="got">${chartOpen.size} of ${T.rows.length * T.festivals.length} open <span lang="vi">ô đã mở</span>${chartOpen.size ? ` <button type="button" class="link-btn" data-chart-reset>Close them all <span lang="vi">Đóng hết</span></button>` : ""}</p>`, " data-chart-board");
  }
  function listening(N) {
    return box("notice", "", N.title, N.titleVi,
      `<div class="notice-card"><img src="${N.image}" alt="" loading="lazy"><dl>${N.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(N.listen)}${vi(N.listenVi)}</p><p class="source">${esc(N.source)}</p>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    const extra = ["cook", "fly", "run"];
    return box("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const pool = [...bank, ...extra].filter((b) => b.toLowerCase() !== l.answer.toLowerCase());
         const opts = K.shuffle([l.answer, ...K.sample(pool, 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function quiz(Q) {
    return box("quiz", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open the card to check.${vi("Nói câu trả lời trước, rồi mở thẻ để kiểm tra.")}</p>
       <ol class="quiz-list">${Q.items.map(([q, a, pic], i) => `<li><details><summary>${pic ? `<img src="${pic}" alt="">` : `<span class="quiz-no" aria-hidden="true">${i + 1}</span>`}<span>${esc(nice(q))}</span></summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`);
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
    return box("training", "practice", "Hero training", "Luyện tập anh hùng",
      `<p class="train-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="train-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="qcard" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return box("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="issue-head"><span class="issue-big" aria-hidden="true">#${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="issue-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="issue-meta">Issue ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Số ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.chart ? chart(L.chart) : ""}
      ${vocab(L)}${L.listening ? listening(L.listening) : ""}${L.song ? song(L.song) : ""}${[].concat(L.quiz || []).map(quiz).join("")}
      ${powers(L)}${L.builder ? maker(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-issue"><button type="button" data-go="${next}">${next === "review" ? "Run the hero course" : `Read issue #${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Vào đường tập anh hùng" : `Đọc số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the hero course (the big review): twelve badges on Action Boy's cape ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("badges");
  function courseQ() { return POOL[store.get("courseAt", 0) % POOL.length]; }
  let burst = false;
  function course() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="course${full ? " is-full" : ""}${full && burst ? " is-burst" : ""}" id="street">
      <div class="course-sky"><img class="course-bg" src="${U.final.stop}" alt="">
        <ol class="badges">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="hb${on ? " is-on" : ""} b-${w.tag || hue(i)}"><span class="hb-disc">${on ? `<img src="${w.image}" alt="">` : FLAKE}</span><span class="hb-word">${on ? esc(nice(w.word)) : `<span class="sr">Badge ${i + 1}, not lit yet</span>`}</span></li>`;
        }).join("")}</ol></div>
      <div class="course-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div class="guide-bubble"><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="course-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="course-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-course-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="qcard course-q" data-flow="course"><p class="how">${esc(COL.how)}</p>${question(courseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="issue-head is-course"><span class="issue-big" aria-hidden="true">★</span><div><h2 id="h-review">Hero course${vi("Đường tập anh hùng")}</h2><p class="issue-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${box("course-box", "", "Light the hero badges", "Thắp sáng huy hiệu anh hùng", course())}
      ${box("recap", "", "One line from every issue", "Mỗi số truyện một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">#${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="cbox again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the comic shop counter (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Comic shop counter${vi("Quầy câu hỏi")}</h2>
      <label>Issue <span lang="vi">Số</span> <select id="bankFilter">${[["all", "All issues"], ...LESSONS.map((L) => [L.id, `#${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="qcard">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Arcade${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    burst = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d9a800", cool: C.accent4, good: "#1f8a4c", bad: C.accent2, display: "Bangers", read: "Lexend" } });
    /* bring the open issue into view along the rack only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rack"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the comic deck (grammar slides): one comic page per slide, panel dots along the bottom ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="cdeck s-${c}" data-dir="${v.dir || ""}">
      <header class="cdeck-top"><p>Issue #${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="cdeck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cdeck-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cdeck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cdeck-text">${sl.top ? `<p class="cdeck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="cdeck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="cdeck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="cdeck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="cdeck-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Comic page" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(qbox, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = qbox.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = qbox.querySelector("[data-type]"); return inp ? inp.value : "";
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
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "course") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("badges", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { burst = true; $("#street").outerHTML = course(); return; }
          const li = document.querySelectorAll(".hb")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".hb-disc").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".hb-word").textContent = nice(ITEMS[k].word); }
          const cnt = $(".course-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
        }
      }
      store.set("courseAt", store.get("courseAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-course-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".cpanel");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".training").outerHTML = practice(L); return; }
    if (d.courseNext != null || d.courseReset != null) { if (d.courseReset != null) { store.set("badges", []); store.set("courseAt", 0); } burst = false; $("#street").outerHTML = course(); return; }
    if (d.chart) { chartOpen.add(d.chart); reboard("[data-chart-board]", chart(LESSONS.find((x) => x.chart).chart)); const b = $(`[data-chart="${d.chart}"]`); if (b) b.focus(); return; }
    if (d.chartReset != null) { chartOpen.clear(); reboard("[data-chart-board]", chart(LESSONS.find((x) => x.chart).chart)); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = LESSONS.find((x) => x.song).song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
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
