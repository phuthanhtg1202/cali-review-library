/* SOS Island: this unit's own design.
   A castaway camp on a little desert island. Each lesson is one day on the island, chosen from a row of message
   bottles washed up on the sand: the note inside a bottle fills with writing as its words are heard and gets a cork
   when they are all heard. Words hang on a rope washing line with pegs and get a knotted PACKED tag once heard,
   grammar is carved on driftwood boards, the grammar slides are pages of a castaway's journal with tally marks for
   each card, and the big review lays twelve stones on the beach to spell SOS until the rescue boat comes.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SHELL = '<svg class="shell" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-5 0-8-3.5-8-7.5C4 7.5 7.6 4 12 4s8 3.5 8 8.5c0 4-3 7.5-8 7.5z"/><path d="M12 20V7M8.5 19l1.5-11M15.5 19L14 8M5.5 15.5l3-7M18.5 15.5l-3-7"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula's pebbles: slot words (what the child fills in) are pale sand pebbles with a dashed edge */
  const ROLE = [[/^(if|why|how|what|in order to|so that|so|because|finally!|do|should)$/i, "ask"],
    [/^(had|hadn’t|would have|wouldn’t have|would|must|mustn’t|have to|don’t have to|should \/ ought to|must \/ mustn’t|have to \/ don’t have to|was|were|you were|’s|can you hear|it might be|it’s thanks to|you use|i’d|i’d feel|don’t|i would have)$/i, "be"],
    [/^(i|you|he|we|my|the rain|someone)$/i, "who"],
    [/^(past participle|verb|empty|stopped|to|feel|afraid of|the only|shipwrecked\?|first\?)$/i, "key"]];
  const SLOT = /^(verb|past participle|noun|thing|a thing|a sound|someone|adjective|reason|result|heading|• advice|advice|me \/ you \/ fin|past verb \(swam, found, made, built\)|on an island|same sound|different spelling|different meaning|…|… !|…!)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!,]+$/, "").toLowerCase();
      const r = (ROLE.find(([re]) => re.test(bare)) || [0, ""])[1];
      return `<span class="peb${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered changes under the general structure: [from, to, why in Vietnamese, why in English, kind].
     A "fix" row is a common mistake (from crossed out with ✗, to ticked ✓); a "change" row has no marks. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a camp section: a canvas panel with a rope-tied label */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">${esc(U.meta.course)} · Survival! <span lang="vi">Sinh tồn!</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${SHELL}<span>${esc(H.start)} <span lang="vi">Dạt vào bờ</span></span></button>
      </div>`;
  }

  /* ---------- the message bottles (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  const bottle = (n, all) => `<svg class="bottle-art" viewBox="0 0 60 100" aria-hidden="true">
      <path class="b-glass" d="M24 6h12v16c0 4 12 8 12 22v44a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V44c0-14 12-18 12-22z"/>
      <rect class="b-note" x="19" y="44" width="22" height="40" rx="3"/>
      ${Array.from({ length: Math.min(n, 8) }, (_, k) => `<path class="b-ink" d="M22 ${49 + k * 4.4}h${k % 3 === 2 ? 11 : 16}"/>`).join("")}
      ${all ? '<rect class="b-cork" x="22" y="1" width="16" height="12" rx="3"/>' : ""}</svg>`;
  function renderNav() {
    const cells = LESSONS.map((L) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="bt${all ? " is-corked" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        ${bottle(Math.round((n / L.words.length) * 8), all)}<span class="bt-day">Day ${esc(L.id)}</span><span class="bt-name">${esc(nice(L.title))}</span>
        <span class="bt-got" aria-label="${n} of ${L.words.length} words heard">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "SOS beach", "Bãi biển SOS", "sos"], ["bank", "Driftwood chest", "Ngân hàng câu hỏi", "chest"], ["games", "Camp games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="bt bt-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="bt-name">${t}</span><span class="bt-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="shoreline" aria-label="Days on the island">${cells}${extra}</ol>`;
  }

  /* ---------- the washing line (vocabulary) ---------- */
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="hang${done ? " is-packed" : ""}${w.scene ? " is-scene" : ""}" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg">
      <span class="peg" aria-hidden="true"></span>
      <button type="button" class="hang-in" data-kit-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and pack it">
        <span class="hang-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="hang-word">${esc(nice(w.word))}</span><span class="hang-vi" lang="vi">${esc(w.vi)}</span>
        ${done ? '<span class="tag" aria-hidden="true">Packed</span>' : ""}
      </button>
      ${w.model ? `<button type="button" class="hang-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.words.every((w) => w.scene);
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("line", "vocab", talk ? "Things they say" : "Today’s finds", talk ? "Mẫu câu" : "Từ vựng",
      `<p class="how">Tap a card to hear it. Every card you hear gets packed.${vi("Chạm vào thẻ để nghe. Thẻ đã nghe sẽ được xếp vào túi.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} packed <span lang="vi">đã xếp vào túi</span></p>
       <ul class="rope-row" style="--cols:${cols}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }
  function homophones(list) {
    return panel("homo", "", "Working with words: same sound", "Từ đồng âm",
      `<p class="how">Tap each word. They sound the same, but the meaning is different.${vi("Chạm vào từng từ. Đọc giống nhau nhưng nghĩa khác nhau.", "span")}</p>
       <ul class="homo-list">${list.map((h) => `<li class="ho"><img src="${h.image}" alt="" loading="lazy"><div class="ho-pair">
         ${h.pair.map((p, k) => `<div class="ho-side"><button type="button" class="ho-word" data-say="${esc(p)}">${EAR}<span><b>${esc(p)}</b>${vi(h.vi[k])}</span></button>${listen(h.lines[k][0], h.lines[k][1], "say say-line")}</div>`).join('<span class="ho-eq" aria-hidden="true">≈</span>')}
       </div></li>`).join("")}</ul>`);
  }

  /* ---------- driftwood boards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("boards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="board-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="board">
          <div class="board-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="board-body">
          <p class="board-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="board-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="board-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${SHELL}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the sand writer (the builder) ---------- */
  const picks = {};
  function sand(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    return panel("sand", "", "Write it in the sand", "Viết câu trên cát",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="sand-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="sand-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="sand-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="sand-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-sand="${esc(L.id)}"`);
  }

  /* ---------- story, reading, listening, writing, quiz, song ---------- */
  const source = (s) => (s ? `<p class="source">${esc(nice(s))}</p>` : "");
  function storyBlock(st) {
    return panel("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no">${i + 1}</span></li>`).join("")}</ol>${source(st.source)}`);
  }
  function reading(R) {
    const done = store.get("rcheck", {});
    return panel("journal", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="jr-list">${R.parts.map((f, k) => `<li class="jr"><img src="${f.image}" alt="" loading="lazy"><div><h4><span class="jr-no">${k + 1}</span>${esc(f.name)}${vi(f.nameVi)}</h4>${listen(f.en, f.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="tf-h">True or false? Find the words that prove it. <span lang="vi">Đúng hay sai? Tìm câu chứng minh.</span></h4>
       <ol class="tf-list">${R.checks.map(([line, ok, proof], k) => {
         const got = done[k];
         return `<li class="tf${got ? " is-done" : ""}"><p>${esc(nice(line))}</p>${got
           ? `<p class="tf-res"><b>${ok ? "True" : "False"}</b> · “${esc(nice(proof))}”</p>`
           : `<span class="tf-btns">${[["True", true], ["False", false]].map(([t, v]) => `<button type="button" class="chip-btn" data-rcheck="${k}" data-v="${v}">${t}</button>`).join("")}</span>`}</li>`;
       }).join("")}</ol>${source(R.source)}`, ' id="readPanel"');
  }
  /* the listening: hear the account, put the pictures in order (a tap adds the next one), then true or false */
  const LORDER = {};
  function listening(Li, L) {
    const want = Li.events.map((_, i) => i), mixed = LORDER[L.id] || (LORDER[L.id] = [2, 0, 3, 1].filter((i) => i < want.length));
    const got = store.get("lorder", []), full = got.length === want.length;
    const tf = store.get("lcheck", {});
    return panel("account", "", Li.title, Li.titleVi,
      `<p class="how">${esc(nice(Li.intro[0]))}${vi(Li.intro[1])}</p>
       <p>${listen(Li.events.map((e) => e.en).join(" "), "", "btn btn-quiet say-all")}</p>
       <p class="how">Tap the pictures in the order you hear them.${vi("Chạm vào các bức tranh theo thứ tự em nghe được.", "span")}</p>
       <ol class="ev-pick">${mixed.map((i) => { const at = got.indexOf(i);
         return `<li><button type="button" class="ev${at >= 0 ? " is-set" : ""}" data-lorder="${i}"${at >= 0 ? " disabled" : ""}><img src="${Li.events[i].image}" alt="Picture ${String.fromCharCode(65 + mixed.indexOf(i))}"><span class="ev-no">${at >= 0 ? at + 1 : String.fromCharCode(65 + mixed.indexOf(i))}</span></button></li>`; }).join("")}</ol>
       <p class="ev-fb" aria-live="polite">${store.get("lorderMiss", "") ? `Not that one yet. Listen again. ${vi("Chưa đúng. Nghe lại nhé.")}` : ""}</p>
       ${full ? `<ol class="ev-text">${Li.events.map((e, i) => `<li><span class="jr-no">${i + 1}</span>${listen(e.en, e.vi, "say say-para")}</li>`).join("")}</ol>
         <ol class="tf-list">${Li.checks.map(([line, ok], k) => `<li class="tf${tf[k] ? " is-done" : ""}"><p>${esc(nice(line))}</p>${tf[k] ? `<p class="tf-res"><b>${ok ? "True" : "False"}</b></p>`
           : `<span class="tf-btns">${[["True", true], ["False", false]].map(([t, v]) => `<button type="button" class="chip-btn" data-lcheck="${k}" data-v="${v}">${t}</button>`).join("")}</span>`}</li>`).join("")}</ol>
         <button type="button" class="btn btn-quiet" data-lreset>Listen and order again <span lang="vi">Làm lại</span></button>` : ""}
       ${source(Li.source)}`, ` id="listenPanel" data-lesson="${esc(L.id)}"`);
  }
  function writing(Wr) {
    const mine = store.get("advice", {});
    return panel("advice", "", Wr.title, Wr.titleVi,
      `<p class="lead">${listen(Wr.intro[0], Wr.intro[1], "say say-para")}</p>
       <div class="ad-board"><h4 class="ad-title">${esc(nice(Wr.title))}</h4>
         <ul class="ad-secs">${Wr.sections.map((s) => `<li class="ad-sec"><img src="${s.image}" alt="" loading="lazy"><div><h5>${esc(s.head)}${vi(s.headVi)}</h5>
           <ul class="ad-bul">${s.bullets.map(([en, v]) => `<li>${listen(en, v, "say say-line")}</li>`).join("")}</ul></div></li>`).join("")}</ul></div>
       <h4 class="tips-h">Writing tips <span lang="vi">Mẹo viết</span></h4>
       <ul class="tips">${Wr.tips.map(([en, v]) => `<li>${listen(en, v, "say say-note")}</li>`).join("")}</ul>
       <h4 class="tips-h">Your turn: ${esc(nice(Wr.plan.title))} <span lang="vi">${esc(Wr.plan.titleVi)}</span></h4>
       <ul class="ad-mine">${Wr.plan.frames.map(([head, en, v], k) => `<li><h5>${esc(head)}</h5><label><span>${esc(nice(en))}${vi(v)}</span>
         <input type="text" data-advice="${k}" value="${esc(mine[k] || "")}" autocomplete="off" aria-label="${esc(nice(en))}"></label></li>`).join("")}</ul>
       ${source(Wr.source)}`);
  }
  function quiz(list) {
    return panel("quiz", "", "Unit quiz", "Đố vui cả bài",
      `<p class="how">Say your answer, then tap the shell to check.${vi("Nói đáp án rồi chạm vào vỏ sò để kiểm tra.", "span")}</p>
       <ol class="quiz-list">${list.map(([q, a, v], i) => `<li class="qz"><span class="qz-no">${i + 1}</span><p class="qz-q">${esc(nice(q))}${vi(v)}</p>
         <button type="button" class="btn btn-quiet qz-show" data-quiz="${esc(nice(a))}" aria-expanded="false">${SHELL}<span>Show the answer <span lang="vi">Xem đáp án</span></span></button></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))];
    const done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each gap, then sing along.${vi("Chọn từ đúng cho mỗi chỗ trống rồi hát theo.", "span")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         if (!l.answer) return `<li class="song-line is-done is-head"><img src="${l.image}" alt="">${listen(l.line, "", "say say-sing")}</li>`;
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           ${ok ? listen(full, "", "say say-sing") : `<p class="song-text">${esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${opts.map((o) => `<button type="button" class="chip-btn" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>${source(S.source)}`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Survival test", "Thử thách sinh tồn",
      `<p class="ticks-count">Test ${i + 1} of ${list.length}<span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function remember(o) {
    return panel("remember", "", o.wrong ? "Watch out!" : "Remember", o.wrong ? "Cẩn thận!" : "Ghi nhớ",
      `<div class="rm">${o.wrong ? `<p class="rm-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="rm-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="rm-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson day" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-no"><small>Day</small>${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.homophones ? homophones(L.homophones) : ""}${L.listening ? listening(L.listening, L) : ""}${L.writing ? writing(L.writing) : ""}${L.quiz ? quiz(L.quiz) : ""}${L.song ? song(L.song) : ""}
      ${grammar(L)}${L.builder ? sand(L) : ""}${L.oops ? remember(L.oops) : ""}${practice(L)}
      <p class="next-day"><button type="button" class="btn btn-main" data-go="${next}">${SHELL}<span>${next === "review" ? "Go to the SOS beach" : `Day ${esc(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Ra bãi biển SOS" : `Sang ngày ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the SOS beach (the big review) ----------
     Twelve stones in the sand spell S-O-S along faint finger-drawn lines. A stone not laid yet is a dashed ring;
     a right answer lays it. With all twelve down, the rescue boat turns towards the island (no motion when reduced). */
  const STONES = [[142, 96], [84, 112], [130, 168], [76, 214], [240, 98], [296, 156], [240, 214], [184, 156], [402, 96], [344, 112], [390, 168], [336, 214]];
  const GUIDE = ["M150 92c-30-26-86-6-66 28 14 24 60 26 48 62-10 30-48 30-60 18", "M240 98a58 58 0 1 1-0.1 0", "M410 92c-30-26-86-6-66 28 14 24 60 26 48 62-10 30-48 30-60 18"];
  function beachArt(laid, full) {
    return `<svg class="beach-art" viewBox="0 0 480 300" aria-hidden="true">
      <rect class="sea" width="480" height="58"/><path class="foam" d="M0 58c20-8 40 8 60 0s40-8 60 0 40 8 60 0 40-8 60 0 40 8 60 0 40-8 60 0 40 8 60 0 40-8 60 0v10H0z"/>
      <g class="boat${full ? " is-coming" : ""}"><path d="M372 34h48l-8 10h-34z"/><path d="M392 32V10l18 22z"/><path class="boat-flag" d="M392 10h-8l4 4-4 4h8"/></g>
      ${GUIDE.map((d) => `<path class="finger" d="${d}"/>`).join("")}
      ${STONES.map(([x, y], i) => (laid.has(String(i)) ? `<g class="stone"><ellipse cx="${x}" cy="${y + 3}" rx="20" ry="9" class="st-shadow"/><ellipse cx="${x}" cy="${y}" rx="19" ry="13" class="st-rock"/><ellipse cx="${x - 5}" cy="${y - 4}" rx="7" ry="3.5" class="st-shine"/></g>`
        : `<g class="stone is-empty"><ellipse cx="${x}" cy="${y}" rx="19" ry="13"/><text x="${x}" y="${y + 5}" text-anchor="middle">${i + 1}</text></g>`)).join("")}
      <g class="camp"><path d="M18 286l26-40 26 40z" class="hut"/><path d="M448 286c-4-22 6-46 0-70m0 0c-14-6-28 0-34 8m34-8c10-10 26-8 32 0m-32 0c-2-12-16-18-26-14" class="palm"/></g></svg>`;
  }
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const laidSet = () => store.ticked("stones");
  const beachQ = () => POOL[store.get("stoneAt", 0) % POOL.length];
  function beach() {
    const f = laidSet(), full = f.size >= ITEMS.length;
    return `<div class="sos" id="sos"><div class="sos-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="sos-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="sos-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="sos-main"><figure class="sos-fig" role="img" aria-label="The beach: ${f.size} of ${ITEMS.length} stones of S O S laid">${beachArt(f, full)}</figure>
      <ol class="stones">${ITEMS.map((w, i) => `<li class="pebble${f.has(String(i)) ? " is-laid" : ""}"><img src="${w.image}" alt=""><span class="pebble-name">${esc(nice(w.word))}</span><span class="pebble-no" aria-hidden="true">${f.has(String(i)) ? "✓" : i + 1}</span></li>`).join("")}</ol></div>
      ${full ? `<div class="sos-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-sos-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card sos-q" data-flow="sos"><p class="how">${esc(COL.how)}</p>${question(beachQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-no"><small>Rescue</small>SOS</span><div><h2 id="h-review">The SOS beach${vi("Bãi biển SOS")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("beach-panel", "", "Spell SOS with stones", "Xếp chữ SOS bằng đá", beach())}
      ${panel("recap", "", "One pattern from every day", "Mẫu câu của từng ngày", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the driftwood chest (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Driftwood chest${vi("Ngân hàng câu hỏi")}</h2>
      <label>Day <span lang="vi">Ngày</span> <select id="bankFilter">${[["all", "All days"], ...LESSONS.map((L) => [L.id, `Day ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Camp games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#c9700a", cool: C.accent4, good: "#2c7a4b", bad: "#b8402b", wood: C.accent2, display: "Big Shoulders Stencil Display", read: "Manrope" } });
    /* bring the open bottle into view along the shoreline only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .shoreline"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the castaway's journal (grammar slides) ----------
     Each card is a journal page; the tally marks along the top count the cards, five to a bundle, like days scratched
     on a cave wall. Seen marks are dark, the current one is outlined, and each mark is a button that jumps there. */
  const line = (src, sl = {}) => `<p class="j-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function tally(v) {
    const groups = [];
    for (let i = 0; i < v.total; i += 5) groups.push(Array.from({ length: Math.min(5, v.total - i) }, (_, k) => i + k));
    return `<ol class="tally" aria-label="Card ${v.at + 1} of ${v.total}">${groups.map((g) => `<li class="t-group${g.length === 5 ? " is-five" : ""}">${g.map((i) => `<button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="t-mark${i < v.at ? " is-seen" : ""}"></button>`).join("")}</li>`).join("")}</ol>`;
  }
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="jr-deck" data-dir="${v.dir || ""}">
      <header class="jd-top"><p>Castaway’s journal · Day ${esc(L.id || "")} <span lang="vi">Nhật ký trên đảo</span></p><button type="button" class="jd-x" data-deck="close" aria-label="Close">×</button></header>
      ${tally(v)}
      <article class="jd-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="jd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="jd-text">${sl.top ? `<p class="jd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="j-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="j-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="j-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="j-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="j-ask"><p class="j-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main j-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="jd-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Castaway’s journal" });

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
    if (!ok && tries < 2) { fb.innerHTML = `<span class="fb-no">✗</span> Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "sos") {
      if (ok) {
        const f = laidSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("stones", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("stoneAt", store.get("stoneAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-sos-next>${ok ? "Next stone" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next test" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function pack(btn) {
    const key = btn.dataset.kitWord, li = btn.closest(".hang");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-packed");
    if (!btn.querySelector(".tag")) btn.insertAdjacentHTML("beforeend", '<span class="tag" aria-hidden="true">Packed</span>');
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (k) => LESSONS.find((x) => x[k]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.kitWord) { pack(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-sand]"); box.outerHTML = sand(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.sosNext != null || d.sosReset != null) { if (d.sosReset != null) { store.set("stones", []); store.set("stoneAt", 0); } $("#sos").outerHTML = beach(); return; }
    if (d.rcheck != null) {
      const R = lessonWith("reading").reading, [lineText, ok, proof] = R.checks[+d.rcheck];
      if (String(ok) === d.v) { const done = store.get("rcheck", {}); done[d.rcheck] = true; store.set("rcheck", done); K.say(K.plain(`${ok ? "True" : "False"}. ${proof}`)); $("#readPanel").outerHTML = reading(R); }
      else { t.dataset.state = "wrong"; t.disabled = true; K.say(K.plain(lineText)); }
      return;
    }
    if (d.lorder != null) {
      const L = lessonWith("listening"), got = store.get("lorder", []), i = +d.lorder;
      if (i === got.length) { got.push(i); store.set("lorder", got); store.set("lorderMiss", ""); K.say(K.plain(L.listening.events[i].en)); }
      else store.set("lorderMiss", "1");
      $("#listenPanel").outerHTML = listening(L.listening, L); return;
    }
    if (d.lreset != null) { const L = lessonWith("listening"); store.set("lorder", []); store.set("lcheck", {}); store.set("lorderMiss", ""); $("#listenPanel").outerHTML = listening(L.listening, L); return; }
    if (d.lcheck != null) {
      const L = lessonWith("listening"), [, ok] = L.listening.checks[+d.lcheck];
      if (String(ok) === d.v) { const done = store.get("lcheck", {}); done[d.lcheck] = true; store.set("lcheck", done); $("#listenPanel").outerHTML = listening(L.listening, L); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.quiz != null) { const li = t.closest(".qz"); li.classList.add("is-open"); t.outerHTML = `<p class="qz-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(d.quiz)}</p>`; K.say(K.plain(d.quiz)); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = lessonWith("song").song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });
  document.addEventListener("input", (e) => { if (e.target.dataset && e.target.dataset.advice != null) { const mine = store.get("advice", {}); mine[e.target.dataset.advice] = e.target.value; store.set("advice", mine); } });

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
