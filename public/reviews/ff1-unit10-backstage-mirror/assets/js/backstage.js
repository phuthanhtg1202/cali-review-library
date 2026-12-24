/* Backstage Mirror: this unit's own design (Family and Friends 1 Unit 10 "A new friend!").
   Backstage at the school play. The menu is a costume rail (one hanger per lesson; its costume fills with colour as the
   words are heard), every lesson is one dressing-room corner with a star on its door, words are little mirrors ringed
   with bulbs that light once heard, grammar is written on actors' script pages, the grammar slides play on a small stage
   between red curtains with footlights, and the big review fills twelve headshots on the cast list until the curtain call.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["gold", "rose", "violet", "red"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { gold: "gold", rose: "rose", violet: "violet", red: "red" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const formula = (src) => String(src || "").split("\n").map(formula1).join("");
  /* the general structure's numbered arrows: from → to, and why in Vietnamese */
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why]) => `<li class="arrow">
      <p class="arrow-row"><span class="a-from">${esc(nice(from))}</span><span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  /* a costume on a hanger: the hook, the bar, and a dress whose colour rises with --lit */
  const DRESS = "M20 26h20l3 8-3 4 10 28H10l10-28-3-4z";
  const hangerSvg = (c, id) => `<svg class="hg-svg" viewBox="0 0 60 70" aria-hidden="true">
    <path class="hg-hook" d="M30 14c0-4 5-4 5-8s-4-5-6-4"/><path class="hg-bar" d="M30 14L6 26h48z"/>
    <clipPath id="dress-${id}"><path d="${DRESS}"/></clipPath>
    <path class="hg-dress" d="${DRESS}"/>
    <rect class="hg-fill c-${c}" clip-path="url(#dress-${id})" x="8" y="24" width="44" height="44"/></svg>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="marquee"><span class="marquee-bulbs" aria-hidden="true"></span>${U.meta.titleWords.map((t) => `<span class="mq-word">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-course">${esc(U.meta.course)} · A new friend!</p>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào hậu trường</span></button>
      </div>`;
  }

  /* ---------- the costume rail ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const hangers = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="hanger${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Costume ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${hangerSvg(hue(i), L.id)}<span class="hg-no" aria-hidden="true">${esc(L.id)}</span>
        <span class="hg-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Cast list", "Danh sách diễn viên"], ["bank", "Prompt corner", "Góc nhắc thoại"], ["games", "Green room", "Phòng chờ: trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="ticket-tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${STAR}<span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail-bar" aria-hidden="true"></div><ol class="rail" aria-label="Lessons">${hangers}${extra}</ol>`;
  }

  /* ---------- the bulb mirrors (words) ---------- */
  function mirror(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="mirror m-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="mirror-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="mirror-glass"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="mirror-name"><span class="mirror-word">${esc(nice(w.word))}</span><span class="mirror-vi" lang="vi">${esc(w.vi)}</span></span>
      </button>
      ${w.model ? `<button type="button" class="mirror-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("dressing", "vocab", "Words in the mirrors", "Từ vựng trong gương",
      `<p class="how">Tap a mirror to hear the word. Its bulbs light up, and the costume on the rail gets its colour.${vi("Chạm vào gương để nghe từ. Bóng đèn sẽ sáng và bộ trang phục trên giá được tô màu.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} mirrors lit <span lang="vi">gương đã sáng</span></p>
       <ul class="mirrors" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => mirror(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the script pages (grammar) ---------- */
  function script(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("script", "grammar", `The script: ${G.title || (talk ? "Useful language" : "Grammar")}`, `Kịch bản: ${G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp")}`,
      `<ol class="scenes">${G.steps.map((s, i) => `<li class="scene">
          <p class="scene-no">Scene ${i + 1} <span lang="vi">Cảnh ${i + 1}</span></p>
          <div class="scene-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4><p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="scene-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="scene-ex">${(s.examples || []).map(([en, v]) => listen(en, v, "say say-cue")).join("")}</div>
            <button type="button" class="scene-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Rehearse it step by step <span lang="vi">Tập từng bước</span></button></div>
          <div class="scene-pics">${(s.images || [s.image]).slice(0, 3).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- who is in the mirror? (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return panel("maker", "", "Who is in the mirror?", "Ai ở trong gương?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><span class="maker-glass"><img src="${pic}" alt=""></span>
         <div class="maker-lines">${r.tag ? `<p class="maker-tag">${esc(nice(r.tag))}</p>` : ""}${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, listening, song, cue cards ---------- */
  function storyBlock(st) {
    return panel("rehearsal", "story", `Rehearsal photos: ${st.title || "Story"}`, `Ảnh tập dượt: ${st.titleVi || "Truyện"}`,
      `<ol class="photos">${st.panels.map((p, i) => `<li class="photo"><figure><span class="photo-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return panel("letters", "", R.title, R.titleVi,
      `<p class="how">${esc(R.how || "Tap a part to hear it.")}${vi(R.howVi || "Chạm vào từng đoạn để nghe.")}</p>
       <ol class="letter-row">${R.paras.map(([en, v], i) => `<li class="letter-part l-${hue(i)}">${(R.images || [])[i] ? `<img src="${R.images[i]}" alt="" loading="lazy">` : ""}${listen(en, v, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  function listening(N) {
    return panel("callsheet", "", N.title, N.titleVi,
      `<div class="call-card"><img src="${N.image}" alt="" loading="lazy"><dl>${N.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(nice(k))}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(N.listen)}${vi(N.listenVi)}</p><p class="source">${esc(N.source)}</p>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return panel("songsheet", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase()), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }
  function cues(Q) {
    return panel("cues", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then turn the cue card to check.${vi("Nói câu trả lời trước, rồi lật thẻ nhắc để kiểm tra.")}</p>
       <ol class="cue-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="cue-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`);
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
    return panel("audition", "practice", "Audition", "Thử vai: câu hỏi",
      `<p class="aud-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="aud-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="aud-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("blooper", "", "Blooper: spot the mistake", "Lỗi sai trên sân khấu",
      `<div class="blooper-card"><p class="blooper-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say blooper-right")}<p class="blooper-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson c-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="door"><span class="door-star" aria-hidden="true">${STAR}<b>${esc(L.id)}</b></span>
        <div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="door-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="door-meta">Costume ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Trang phục ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? reading(L.reading) : ""}
      ${L.listening ? listening(L.listening) : ""}${L.song ? song(L.song) : ""}${L.quiz ? cues(L.quiz) : ""}
      ${script(L)}${L.builder ? maker(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-door"><button type="button" data-go="${next}">${next === "review" ? "Fill the cast list" : `Next costume: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Điền danh sách diễn viên" : "Trang phục tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the cast list (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("cast");
  function castQ() { return POOL[store.get("castAt", 0) % POOL.length]; }
  let curtainCall = false;
  function cast() {
    const f = lit(), full = f.size >= ITEMS.length;
    return `<div class="cast${full ? " is-full" : ""}${full && curtainCall ? " is-call" : ""}" id="cast">
      <div class="programme"><p class="prog-title">Tonight: <b>A new friend!</b> <span lang="vi">Tối nay: Một người bạn mới!</span></p>
        <ol class="headshots">${ITEMS.map((w, i) => {
          const on = f.has(String(i)), c = TAG[w.tag] || hue(i);
          return `<li class="shot${on ? " is-on" : ""} c-${c}"><span class="shot-frame">${on ? `<img src="${w.image}" alt="">` : `<span class="shot-q" aria-hidden="true">?</span>`}</span><span class="shot-name">${on ? esc(nice(w.word)) : `<span class="sr">Photo ${i + 1}, still empty</span>`}</span></li>`;
        }).join("")}</ol>
        ${full ? `<div class="curtains" aria-hidden="true"><span class="ct ct-l"></span><span class="ct ct-r"></span></div>` : ""}</div>
      <div class="cast-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="cast-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="cast-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-cast-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="aud-card cast-q" data-flow="cast"><p class="how">${esc(COL.how)}</p>${question(castQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="door is-big"><span class="door-star" aria-hidden="true">${STAR}</span><div><h2 id="h-review">The cast list${vi("Danh sách diễn viên")}</h2><p class="door-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("cast-panel", "", "Spot the new friends", "Tìm những người bạn mới", cast())}
      ${panel("recap", "", "One line from every costume", "Mỗi trang phục một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the prompt corner (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Prompt corner${vi("Góc nhắc thoại: tất cả câu hỏi")}</h2>
      <label>Costume <span lang="vi">Trang phục</span> <select id="bankFilter">${[["all", "All costumes"], ...LESSONS.map((L) => [L.id, `${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="aud-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Green room${vi("Phòng chờ: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    curtainCall = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d99a12", cool: C.accent4, good: "#2f8a4c", bad: C.accent2, display: "Yeseva One", read: "Nunito" } });
    /* bring the hanger you are on into view along the rail only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the little stage (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="stage s-${c}" data-dir="${v.dir || ""}">
      <header class="stage-top"><p>${STAR} Costume ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="stage-x" data-deck="close" aria-label="Close">×</button></header>
      <div class="stage-box"><span class="drape drape-l" aria-hidden="true"></span><span class="drape drape-r" aria-hidden="true"></span>
      <article class="stage-floor${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="stage-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="stage-text">${sl.top ? `<p class="stage-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article></div>
      <nav class="stage-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="stage-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="stage-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="footlights" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Little stage" });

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
    if (kind === "cast") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("cast", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { curtainCall = true; $("#cast").outerHTML = cast(); return; }
          const li = document.querySelectorAll(".shot")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".shot-frame").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; li.querySelector(".shot-name").textContent = nice(ITEMS[k].word); }
          const cnt = $(".cast-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
        }
      }
      store.set("castAt", store.get("castAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-cast-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".mirror");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".audition").outerHTML = practice(L); return; }
    if (d.castNext != null || d.castReset != null) { if (d.castReset != null) { store.set("cast", []); store.set("castAt", 0); } curtainCall = false; $("#cast").outerHTML = cast(); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = LESSONS.find((x) => x.song).song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".songsheet").outerHTML = song(S); }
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
