/* Kate’s Sports Cards: this unit's own design.
   A card-game playmat: each lesson is a foil pack, every word a trading card (tap to hear it, it turns holographic
   and flips to Kate’s sentence), grammar steps are rule cards, the big review fills Kate’s binder sleeve by sleeve.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- the card elements: a badge and a frame colour for every word ---------- */
  const ICON = {
    ice: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
    snow: '<path d="M3 19l6-10 4 6 3-4 5 8z"/><path d="M7.5 11.5l1.5 1 1.5-1"/>',
    air: '<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 15h15a3 3 0 1 1-3 3"/>',
    rock: '<path d="M3 20l5-9 3 4 4-8 6 13z"/>',
    cave: '<path d="M3 20c0-9 4-15 9-15s9 6 9 15"/><path d="M9 20c0-4 1.4-7 3-7s3 3 3 7"/>',
    water: '<path d="M3 10c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M5 9c4 1 10 1 14 0M5 15c4-1 10-1 14 0"/>',
    story: '<path d="M4 5h16v11H9l-5 4z"/>',
    city: '<path d="M4 20V9l5-4 5 4v11M14 20v-8h6v8M7.5 13h3"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"/>',
    plan: '<circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="5" r="1.8"/><circle cx="19.5" cy="5" r="1.8"/><circle cx="4.5" cy="19" r="1.8"/><circle cx="19.5" cy="19" r="1.8"/><path d="M6 6.3l3.8 3.8M18 6.3l-3.8 3.8M6 17.7l3.8-3.8M18 17.7l-3.8-3.8"/>',
  };
  const TYPE = {
    ice: ["Ice", "Băng"], snow: ["Snow", "Tuyết"], air: ["Air", "Bầu trời"], rock: ["Rock", "Núi đá"], cave: ["Cave", "Hang động"],
    water: ["Water", "Nước"], ball: ["Ball", "Bóng"], story: ["Story", "Truyện"], city: ["Town", "Phố"], star: ["Star", "Ngôi sao"], plan: ["Plan", "Kế hoạch"],
  };
  const icon = (t) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t] || ICON.star}</svg>`;
  const typeOf = (w) => (TYPE[w.type] ? w.type : "star");

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}"><svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg><span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const ROLE = [[/^(if|when|where|who|what|why|how|how about|because|in \d{4},?)$/i, "ask"],
    [/^(is|are|am|was|were|will|won’t|would|wouldn’t|’d|’ll|should|do|don’t|have|has|was born|go|play|need|never|always)$/i, "be"],
    [/^(i|you|he|she|it|we|they|i’m|i’d|my favorite sport)$/i, "who"]];
  const SLOT = /^(verb|verb-ing|present|past|past verb|topic|place|year|sport|feeling|adjective)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, ""), alts = bare.split(/\s*\/\s*/);
      const r = (ROLE.find(([re]) => alts.every((x) => re.test(x))) || [0, ""])[1];
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const sheet = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h">${esc(title)}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở gói thẻ 1</span></button>
      </div>`;
  }

  /* ---------- the pack rail ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const packs = LESSONS.map((L, i) => `<li><button type="button" class="pack pack-${i % 4}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="pack-no">${esc(L.id)}</span><span class="pack-name">${esc(nice(L.title))}</span>
        <span class="pack-got" aria-label="${heardIn(L)} of ${L.words.length} cards collected">${heardIn(L)}/${L.words.length}</span></button></li>`).join("");
    const extra = [["review", "Kate’s binder", "Bìa sưu tập", "binder"], ["bank", "Challenge deck", "Bộ câu hỏi", "deck"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="pack pack-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="pack-name">${t}</span><span class="pack-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="rail" aria-label="Card packs">${packs}${extra}</ol>`;
  }

  /* ---------- trading cards ---------- */
  function card(w, L, i) {
    const t = typeOf(w), key = `${L.id}:${w.word}`, holo = store.ticked("heard").has(key);
    return `<li class="tcard t-${t}${holo ? " is-holo" : ""}" style="--i:${i}">
      <button type="button" class="tcard-in" data-card="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-pressed="false" aria-label="${esc(nice(w.word))}: tap to hear it and turn the card">
        <span class="face front">
          <span class="tc-head"><b class="tc-name${String(w.word).length > 14 ? " is-long" : ""}">${esc(nice(w.word))}</b><i class="badge">${icon(t)}</i></span>
          <span class="tc-pic"><img src="${w.image}" alt="" loading="lazy"></span>
          <span class="tc-foot"><span class="tc-vi" lang="vi">${esc(w.vi)}</span><span class="tc-type">${TYPE[t][0]}</span></span>
        </span>
        <span class="face back"><span class="tc-hand">${esc(nice(w.model || w.word))}</span>${w.modelVi ? `<span class="tc-hand-vi" lang="vi">${esc(w.modelVi)}</span>` : ""}<span class="tc-sign">Kate</span></span>
      </button>
      ${w.model ? `<button type="button" class="tc-sentence" data-say="${esc(K.plain(w.model))}">Hear the sentence <span lang="vi">Nghe câu</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return sheet("cards", "vocab", L.grammar && L.grammar.kind === "talk" ? "Phrase cards" : "Word cards", L.grammar && L.grammar.kind === "talk" ? "Thẻ mẫu câu" : "Thẻ từ vựng",
      `<p class="how">Tap a card to hear it and turn it over. Heard cards shine.${vi("Chạm vào thẻ để nghe và lật thẻ. Thẻ đã nghe sẽ lấp lánh.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} cards collected <span lang="vi">thẻ đã sưu tầm</span></p>
       <ul class="hand" style="--cols:${cols}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }

  /* ---------- rule cards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return sheet("rules", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="rule-row">${G.steps.map((s, i) => {
        return `<li class="rule"><div class="rule-pic"><img src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></div>
          <div class="rule-body">
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}
          <p class="rule-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="rule-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="deal-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Deal the rule cards <span lang="vi">Xem từng bước</span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- card combo (the builder) ---------- */
  const picks = {};
  function combo(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers[0].options[p[0]] || {}).image;
    return sheet("combo", "", "Card combo", "Ghép thẻ thành câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="combo-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         ${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div>`).join("")}</div>
       <div class="combo-mat"><img src="${pic}" alt="">
         <div class="combo-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="combo-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-combo="${esc(L.id)}"`);
  }

  /* ---------- story, reading, profile, map, song ---------- */
  function storyBlock(st) {
    return sheet("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="panel-no">${i + 1}</span></li>`).join("")}</ol>`);
  }
  function reading(R) {
    return sheet("legend", "", R.title, R.titleVi,
      `<div class="legend-card"><div class="legend-stats">         <dl>${R.stats.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${esc(v)}${vi(vv)}</dd></div>`).join("")}</dl>
         <button type="button" class="say-all" data-say="${esc(K.plain(R.paras.map((p) => p.en).join(" ")))}">Read it all to me <span lang="vi">Đọc cả bài</span></button></div>
       <ol class="legend-paras">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  function profile(P) {
    return sheet("player", "", `${P.name}: player card`, "Thẻ vận động viên",
      `<div class="player-card"><p class="player-name">${esc(P.name)}<span>${esc(P.sport)}</span></p>
        <dl>${P.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(P.listen)}${vi(P.listenVi)}</p><p class="source">${esc(P.source)}</p>`);
  }
  function conceptMap(M) {
    const pos = ["nw", "ne", "sw", "se"];
    return sheet("map", "", "Megan’s concept map", "Sơ đồ tư duy của Megan",
      `<p class="how">Open each idea, then hear it as a sentence for the brochure.${vi("Mở từng ý, rồi nghe câu viết cho tờ giới thiệu.", "span")}</p>
       <div class="map-board"><p class="map-topic">${esc(M.topic)}${vi(M.topicVi)}</p>
       ${M.branches.map((b, i) => `<details class="branch b-${pos[i]}"><summary>${esc(b.title)}${vi(b.vi)}</summary>
          <ul>${b.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>${listen(b.write, b.writeVi, "say say-write")}</details>`).join("")}</div>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))];
    const done = store.get("song", {});
    return sheet("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.", "span")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${opts.map((o) => `<button type="button" data-song-pick="${esc(o)}"${ok ? " disabled" : ""}>${esc(o)}</button>`).join("")}</div>
           ${ok ? listen(full, "", "say say-sing") : ""}</li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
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
    return sheet("challenge", "practice", "Challenge card", "Thẻ thử thách",
      `<p class="ch-count">Card ${i + 1} of ${list.length}<span class="ch-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="ch-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function misprint(o) {
    return sheet("misprint", "", o.wrong ? "Misprint!" : "Remember", o.wrong ? "Thẻ in lỗi!" : "Ghi nhớ",
      `<div class="mis">${o.wrong ? `<p class="mis-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say mis-right")}<p class="mis-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="pack-head"><span class="ph-no">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="ph-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="ph-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.profile ? profile(L.profile) : ""}${L.map ? conceptMap(L.map) : ""}${L.song ? song(L.song) : ""}
      ${grammar(L)}${L.builder ? combo(L) : ""}${L.oops ? misprint(L.oops) : ""}${practice(L)}
      <p class="next-pack"><button type="button" data-go="${next}">${next === "review" ? "Open Kate’s binder" : `Open pack ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Mở bìa sưu tập" : `Mở gói ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- Kate’s binder (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const filled = () => store.ticked("binder");
  function binderQ() { const at = store.get("binderAt", 0) % POOL.length; return POOL[at]; }
  function binder() {
    const f = filled(), full = f.size >= ITEMS.length;
    return `<div class="binder" id="binder"><div class="binder-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="binder-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="binder-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <ol class="sleeves">${ITEMS.map((w, i) => `<li class="sleeve t-${typeOf(w)}${f.has(String(i)) ? " is-in" : ""}"><img src="${w.image}" alt=""><span class="sl-name">${f.has(String(i)) ? esc(nice(w.word)) : "?"}</span></li>`).join("")}</ol>
      ${full ? `<div class="binder-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-binder-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="ch-card binder-q" data-flow="binder"><p class="how">${esc(COL.how)}</p>${question(binderQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="pack-head is-binder"><span class="ph-no">★</span><div>        <h2 id="h-review">Kate’s binder${vi("Bìa sưu tập của Kate")}</h2><p class="ph-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${sheet("binder-sheet", "", "Fill the sleeves", "Cài thẻ vào bìa", binder())}
      ${sheet("recap", "", "Rule cards from every pack", "Thẻ luật của từng gói", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card pack-${i % 4}"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- challenge deck (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Challenge deck${vi("Bộ câu hỏi")}</h2>
      <label>Pack <span lang="vi">Gói</span> <select id="bankFilter">${[["all", "All packs"], ...LESSONS.map((L) => [L.id, `Pack ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ch-card">${question(q)}</li>`).join("")}</ol></section>`;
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
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#a9c92a", cool: C.accent2, good: C.accent2, bad: C.accent4, display: "Bungee", read: "Nunito" } });
    /* bring the open pack into view along the rail only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rail"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the rule-card deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="deal" data-dir="${v.dir || ""}">
      <header class="deal-top"><p>Rule cards · Pack ${esc(L.id || "")} <span lang="vi">Thẻ luật</span></p><button type="button" class="deal-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deal-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deal-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deal-text">${sl.top ? `<p class="deal-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deal-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deal-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deal-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="fan" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Rule cards" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(box, el) {
    if (box.dataset.done) return;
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
    if (kind === "binder") {
      if (ok) {
        const f = filled(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("binder", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("binderAt", store.get("binderAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-binder-next>${ok ? "Next card" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next card" : "Start again"} <span lang="vi">${at + 1 < n ? "Thẻ tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function collect(btn) {
    const key = btn.dataset.card, li = btn.closest(".tcard"), was = store.ticked("heard").has(key);
    btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
    li.classList.toggle("is-flipped");
    if (!was) {
      store.tick("heard", key); li.classList.add("is-holo", "just-holo");
      const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
      $("#nav").innerHTML = renderNav();
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.card) { collect(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-combo]"); box.outerHTML = combo(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".challenge").outerHTML = practice(L); return; }
    if (d.binderNext != null || d.binderReset != null) { if (d.binderReset != null) { store.set("binder", []); store.set("binderAt", 0); } $("#binder").outerHTML = binder(); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = K.lesson("8").song, l = S.lines[i];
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
