/* Crab Club Beach: this unit's own design.
   A beach day drawn like a screen-printed seaside poster. The menu is the beach seen from above: six round striped parasols,
   one per lesson, and a little crab comes to sit by a parasol once all its words are heard. Words are printed poster tiles
   whose shell fills with colour once heard; grammar is painted on driftwood beach signs; the step-by-step slides are a printed
   poster with a row of shells for progress; the big review builds a sandcastle, one piece per right answer, until the flag
   goes up. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["sun", "sea", "shell", "foam", "crab", "sun"];
  const ink = (i) => INKS[i % INKS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SHELL = '<svg class="shell-i" viewBox="0 0 32 28" aria-hidden="true"><path class="sh-body" d="M16 26C7 26 2 19 3 12 4 5 10 2 16 2s12 3 13 10c1 7-4 14-13 14z"/><path class="sh-lines" d="M16 25V4M16 25 8 6M16 25l8-19M16 25 4 13M16 25l12-12"/><path class="sh-foot" d="M11 26h10l-2 2h-6z"/></svg>';
  const CRAB = '<svg class="crab-i" viewBox="0 0 48 32" aria-hidden="true"><ellipse class="cr-body" cx="24" cy="20" rx="13" ry="9"/><path class="cr-legs" d="M12 20 4 16M12 23l-8 2M36 20l8-4M36 23l8 2M14 26l-6 5M34 26l6 5"/><path class="cr-claw" d="M9 9c-5-1-6-6-3-8 0 3 3 3 5 2-1 2 0 4 2 5zM39 9c5-1 6-6 3-8 0 3-3 3-5 2 1 2 0 4-2 5z"/><circle class="cr-eye" cx="19" cy="13" r="2.4"/><circle class="cr-eye" cx="29" cy="13" r="2.4"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why]) => `<li><span class="ar-from">${esc(nice(a))}</span><span class="ar-go" aria-hidden="true">→</span><span class="ar-to">${esc(nice(b))}</span><span class="ar-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol>` : "");
  const spot = (cls, land, title, titleVi, body, extra = "") => `<section class="spot ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="spot-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the poster ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-dots" aria-hidden="true"></div><div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span data-print="${esc(t)}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${CRAB}<span>${esc(H.start)} <span lang="vi">Ra biển thôi</span></span></button>
      </div>
      <svg class="landing-wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c100-30 200-30 300 0s200 30 300 0 200-30 300 0 200 30 300 0V60H0z"/></svg>`;
  }

  /* ---------- the parasols (navigation) ---------- */
  const heardSet = () => store.ticked("heard");
  function heardIn(L) { const h = heardSet(); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const umbrellas = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="parasol p-${ink(i)}${full ? " has-crab" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Beach spot ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="parasol-top" aria-hidden="true"><b>${esc(L.id)}</b></span>
        <span class="parasol-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="parasol-count" aria-hidden="true">${full ? CRAB : SHELL}<i>${n}/${L.words.length}</i></span></button></li>`;
    }).join("");
    const extra = [["review", "Sandcastle", "Lâu đài cát"], ["bank", "Lifeguard hut", "Chòi cứu hộ"], ["games", "Beach games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="hut" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="sand" aria-label="Beach spots">${umbrellas}${extra}</ol>`;
  }

  /* ---------- poster tiles (words) ---------- */
  function tile(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = heardSet().has(key);
    return `<li class="tile${heard ? " is-heard" : ""}${w.tag ? ` tag-${esc(w.tag)}` : ""}">
      <button type="button" class="tile-in i-${ink(i)}" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="tile-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="tile-band"><span class="tile-word">${esc(nice(w.word))}</span><span class="tile-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="tile-shell" aria-hidden="true">${SHELL}</span>
        <span class="sr">${heard ? "heard" : "not heard yet"}</span>
      </button>
      ${w.model ? `<button type="button" class="tile-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return spot("tiles", "vocab", "Beach words", "Từ vựng",
      `<p class="how">Tap a picture to hear it. Its shell fills with colour.${vi("Chạm vào tranh để nghe. Vỏ sò sẽ được tô màu.")}</p>
       <p class="got" aria-live="polite">${SHELL}<b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="tile-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => tile(w, L, i)).join("")}</ul>`);
  }

  /* ---------- driftwood signs (grammar) ---------- */
  function signs(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return spot("signs", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="sign-list">${G.steps.map((s, i) => `<li class="sign">
          <div class="plank"><span class="plank-no" aria-hidden="true">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></div>
          <div class="sign-body">
            <div class="sign-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
            <div class="sign-text"><p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
              <p class="sign-why">${esc(nice(s.en))}${vi(s.vi)}</p>
              <div class="sign-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
              <button type="button" class="sign-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></div></li>`).join("")}</ol>`);
  }

  /* ---------- the beach bag (builder) ---------- */
  const picks = {};
  function bag(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return spot("bag", "", "The beach bag: ask a friend", "Túi đi biển: rủ bạn chơi",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="bag-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="bag-out"><img src="${pic}" alt="">
         <div class="bag-talk">${[[r.q, r.qVi, B.askLabel, B.askLabelVi], [r.a, r.aVi, B.answerLabel, B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi], k) =>
           `<button type="button" class="bubble-btn${k ? " is-reply" : ""}" data-say="${esc(K.plain(K.sentence(s)))}"><span class="bubble-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-bag="${esc(L.id)}"`);
  }

  /* ---------- story, song and chant panels, postcard, A or B ---------- */
  function panels(st, cls = "comic") {
    return spot(cls, "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels n-${st.panels.length}">${st.panels.map((p, i) => `<li class="panel"><figure><span class="panel-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function postcard(R) {
    return spot("postcard", "", "Robbie’s postcard", "Bưu thiếp của Robbie",
      `<p class="how">Tap each part of the postcard to hear it.${vi("Chạm vào từng phần của bưu thiếp để nghe.")}</p>
       <div class="card-back">
         <div class="card-write"><p class="card-hi">${esc(nice(R.title))}</p>${R.parts.map((p) => listen(p.en, p.vi, "say say-card")).join("")}<p class="card-from">From, ${esc(R.from)}</p></div>
         <div class="card-side"><div class="stamp" aria-hidden="true">${SHELL}</div><ul class="card-to" aria-label="Address">${R.to.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
       </div>
       <p class="source">The postcard on page 124, told again in short sentences. <span lang="vi">Bưu thiếp trang 124, kể lại bằng câu ngắn.</span></p>`);
  }
  function abBoard(A, L) {
    const done = store.get("ab", {}), n = Object.keys(done).length;
    return spot("ab", "", A.title, A.titleVi,
      `<p class="how">${esc(A.how)}${vi(A.howVi)}</p>
       <div class="ab-pics">${A.pictures.map((p) => `<figure><span class="ab-key" aria-hidden="true">${esc(p.key)}</span><img src="${p.image}" alt="${esc(p.alt)}" loading="lazy"></figure>`).join("")}</div>
       <ol class="ab-list">${A.items.map(([en, key, v], i) => {
         const got = done[i];
         return `<li class="ab-item${got ? " is-done" : ""}" data-ab="${i}">${listen(en, v, "say say-ab")}
           <div class="ab-opts">${got ? `<span class="ab-ok">${esc(key)}</span>` : A.pictures.map((p) => `<button type="button" data-ab-pick="${esc(p.key)}" aria-label="Picture ${esc(p.key)}">${esc(p.key)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>
       <p class="got">${n} of ${A.items.length} done <span lang="vi">câu đã xong</span>${n ? ` <button type="button" class="link-btn" data-ab-reset>Start again <span lang="vi">Làm lại</span></button>` : ""}</p>
       <p class="source">${esc(A.note)}${vi(A.noteVi)}</p>`, ` data-ab-board="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return spot("quiz", "practice", "Beach ball quiz", "Đố vui quả bóng",
      `<p class="quiz-count">Ball ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="balls" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="quiz-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return spot("oops", "", o.wrong ? "Lifeguard check" : "Remember", o.wrong ? "Cứu hộ kiểm tra" : "Nhớ nhé",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    const storyFirst = L.id === "1";
    return `<section class="lesson l-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="poster-head"><div class="poster-text"><span class="poster-no" aria-hidden="true">${esc(L.id)}</span><div>
          <p class="poster-spot">Beach spot ${esc(L.id)} <span lang="vi">Điểm ${esc(L.id)} trên bãi biển</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="poster-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="poster-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></div>
        <img class="poster-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${storyFirst && L.story ? panels(L.story) : ""}${vocab(L)}
      ${!storyFirst && L.story ? panels(L.story, L.reading ? "comic" : "song") : ""}${L.reading ? postcard(L.reading) : ""}${L.ab ? abBoard(L.ab, L) : ""}
      ${signs(L)}${L.builder ? bag(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-spot"><button type="button" data-go="${next}">${next === "review" ? "Build the sandcastle" : `Walk to beach spot ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đi xây lâu đài cát" : `Đi tới điểm ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the sandcastle (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const built = () => store.ticked("castle");
  /* ten pieces in building order: two base blocks, the wall, three towers, battlements, the door, the shells and the flag */
  const PIECES = [
    '<rect x="30" y="196" width="150" height="44" rx="6"/>',
    '<rect x="180" y="196" width="150" height="44" rx="6"/>',
    '<rect x="70" y="150" width="220" height="48" rx="4"/>',
    '<rect x="44" y="96" width="62" height="102" rx="4"/>',
    '<rect x="254" y="96" width="62" height="102" rx="4"/>',
    '<rect x="146" y="62" width="68" height="90" rx="4"/>',
    '<path d="M44 96v-14h14v14h10v-14h14v14h10v-14h14v14zM254 96v-14h14v14h10v-14h14v14h10v-14h14v14zM146 62v-14h14v14h12v-14h14v14h14v-14h14v14z"/>',
    '<path d="M160 240v-42a20 20 0 0 1 40 0v42z" class="door"/>',
    '<g class="dots"><circle cx="75" cy="130" r="7"/><circle cx="285" cy="130" r="7"/><circle cx="180" cy="100" r="7"/><circle cx="110" cy="172" r="6"/><circle cx="250" cy="172" r="6"/></g>',
    '<path d="M180 48V8" class="pole"/><path d="M182 10l34 10-34 10z" class="flag"/>',
  ];
  function castle(on) {
    return `<svg class="castle-svg" viewBox="0 0 360 252" role="img" aria-label="The sandcastle: ${on.size} of ${PIECES.length} pieces">
      <ellipse class="sand-pile" cx="180" cy="244" rx="176" ry="12"/>
      ${PIECES.map((d, i) => `<g class="piece${on.has(String(i)) ? " is-on" : ""}">${d}</g>`).join("")}</svg>`;
  }
  function checkQ() { return POOL[store.get("castleAt", 0) % POOL.length]; }
  function sandcastle() {
    const on = built(), full = on.size >= ITEMS.length;
    return `<div class="build${full ? " is-full" : ""}" id="build">
      <div class="build-stage">${castle(on)}
        <ol class="build-words">${ITEMS.map((w, i) => {
          const got = on.has(String(i));
          return `<li class="bw${got ? " is-on" : ""}"><span class="bw-pic">${got ? `<img src="${w.image}" alt="">` : SHELL}</span><span class="bw-word">${got ? esc(nice(w.word)) : `<span class="sr">Piece ${i + 1}, not built yet</span>`}</span></li>`;
        }).join("")}</ol></div>
      <div class="clara">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="build-count" aria-live="polite">${esc(K.fill(COL.board, { n: on.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: on.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="flag-up"><p class="flag-h">${esc(COL.cheerAll)} <span lang="vi">Tuyệt vời!</span></p>
          <p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-castle-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="quiz-card build-q" data-flow="castle"><p class="how">${esc(COL.how)}${vi("Trả lời đúng để thêm phần tiếp theo.")}</p>${question(checkQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="poster-head is-castle"><div class="poster-text"><div><h2 id="h-review">The Crab Club sandcastle${vi("Lâu đài cát của Câu lạc bộ Cua")}</h2><p class="poster-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></div></header>
      ${spot("castle", "", "Build it", "Xây lâu đài", sandcastle())}
      ${spot("recap", "", "One line from every beach spot", "Mỗi điểm một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card i-${ink(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${s.reply ? listen(s.reply, s.replyVi, "say say-reply") : ""}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="spot again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${panels(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the lifeguard hut (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Lifeguard hut${vi("Chòi cứu hộ: ngân hàng câu hỏi")}</h2>
      <label>Beach spot <span lang="vi">Điểm</span> <select id="bankFilter">${[["all", "All spots"], ...LESSONS.map((L) => [L.id, `Spot ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="quiz-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Beach games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9a521", cool: C.accent2, good: C.accent2, bad: "#b3261e", display: "Calistoga", read: "Andika" } });
    const cur = $("#nav [aria-current]"), sand = $("#nav .sand"); const li = cur && cur.parentNode;
    if (li && sand && typeof li.offsetLeft === "number") sand.scrollLeft = li.offsetLeft - ((sand.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the printed poster deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="poster i-${ink(Math.max(0, LESSONS.indexOf(L)))}" data-dir="${v.dir || ""}">
      <header class="poster-top"><p>Beach spot ${L.id ? esc(L.id) : ""}: ${esc(nice(L.title || ""))}</p><button type="button" class="poster-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="poster-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="poster-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="poster-words">${sl.top ? `<p class="poster-headline">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <svg class="poster-wave" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 15c50-15 100-15 150 0s100 15 150 0 100-15 150 0 100 15 150 0V30H0z"/></svg>
      <nav class="poster-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="poster-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="poster-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="poster-shells" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${SHELL}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Beach poster" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const b = box.querySelector(".built");
    if (b) return [...b.querySelectorAll("button")].map((x) => x.textContent);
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
    if (kind === "castle") {
      if (ok) {
        const on = built(), k = ITEMS.findIndex((_, i) => !on.has(String(i)));
        if (k >= 0) {
          store.tick("castle", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (built().size >= ITEMS.length) { $("#build").outerHTML = sandcastle(); return; }
          const stage = $(".build-stage"), fresh = document.createElement("div"); fresh.innerHTML = sandcastle();
          const next = fresh.querySelector(".build-stage"); if (stage && next) stage.replaceWith(next);
          const cnt = $(".build-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: built().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: built().size, total: ITEMS.length }))}`;
        }
      }
      store.set("castleAt", store.get("castleAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-castle-next>${ok ? "Next piece" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next ball" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".tile");
    if (heardSet().has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-in");
    const sr = li.querySelector(".sr"); if (sr) sr.textContent = "heard";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const AB_L = LESSONS.find((L) => L.ab);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-bag]").outerHTML = bag(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.castleNext != null || d.castleReset != null) { if (d.castleReset != null) { store.set("castle", []); store.set("castleAt", 0); } $("#build").outerHTML = sandcastle(); return; }
    if (d.abPick != null) {
      const li = t.closest("[data-ab]"), i = +li.dataset.ab, A = AB_L.ab, it = A.items[i];
      if (d.abPick === it[1]) { const done = store.get("ab", {}); done[i] = true; store.set("ab", done); autoSay(K.plain(it[0])); t.closest("[data-ab-board]").outerHTML = abBoard(A, AB_L); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.abReset != null) { store.set("ab", {}); t.closest("[data-ab-board]").outerHTML = abBoard(AB_L.ab, AB_L); }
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
