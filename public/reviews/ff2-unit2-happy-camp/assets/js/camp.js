/* Happy Camp, Family and Friends 2 Unit 2: this unit's own design.
   One day at a pine-forest campsite. A row of little tents is the lesson menu (flaps tie back and a pennant goes up once
   all its words are heard), word pictures sit in split-log frames, grammar is painted on trail signs, the child helps the
   twins until they are happy, and the big review builds a campfire one log per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const pic = (name) => `assets/img/${name}.webp`;
  let current = VIEWS[0];

  /* ---------- small drawings ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const tent = (open, flag) => `<svg class="tent" viewBox="0 0 100 84" aria-hidden="true">
    <path class="t-pole" d="M50 18V4"/>${flag ? '<path class="t-flag" d="M50 3h22l-7 6 7 6H50z"/>' : ""}
    <path class="t-side" d="M50 16 97 76H3z"/>
    ${open ? '<path class="t-inside" d="M50 34 70 76H30z"/><path class="t-flap" d="M50 34 30 76c-6-12 6-30 20-42z"/><path class="t-flap" d="M50 34 70 76c6-12-6-30-20-42z"/>'
      : '<path class="t-door" d="M50 34 66 76H34z"/><path class="t-zip" d="M50 36v40"/>'}
    <path class="t-ground" d="M1 77h98"/></svg>`;
  const flame = (cls) => `<svg class="${cls}" viewBox="0 0 40 50" aria-hidden="true"><path class="fl-out" d="M20 2c3 10 16 17 16 30 0 9-7 16-16 16S4 41 4 32c0-7 4-11 7-14 0 5 3 7 5 7-2-9 0-17 4-23z"/><path class="fl-in" d="M20 22c2 7 9 10 9 17 0 5-4 8-9 8s-9-3-9-8c0-6 7-10 9-17z"/></svg>`;
  const pine = (cls) => `<svg class="${cls}" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1 20 11h-4l6 8h-5l5 7H2l5-7H2l6-8H4z"/><path d="M10.5 26h3v3h-3z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split("\n").map((ln) => `<span class="f-line">${ln.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</span>`).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;

  /* ---------- landing: morning at the campsite ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="land-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="land-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="land-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="land-go" type="button" data-go="lesson-1">${tent(true, true)}<span>${esc(H.start)} <span lang="vi">Vào trại</span></span></button>
      </div>`;
  }

  /* ---------- the row of tents ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const tents = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="stop${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        ${tent(full, full)}<span class="stop-no" aria-hidden="true">${esc(L.id)}</span><span class="stop-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Campfire", "Lửa trại", flame("x-ico")], ["bank", "Questions", "Câu hỏi", '<b class="x-ico x-q" aria-hidden="true">?</b>'], ["games", "Games", "Trò chơi", '<svg class="x-ico x-ball" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><path d="M20 3v34M3 20h34M8 8c8 6 8 18 0 24M32 8c-8 6-8 18 0 24"/></svg>']]
      .map(([v, t, tv, ico]) => `<li><button type="button" class="stop is-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico}<span class="stop-name">${t} <span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="campground"><ol class="stops" aria-label="Lessons">${tents}${extra}</ol></div>`;
  }

  /* ---------- words: split-log picture frames ---------- */
  function log(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="log${heard ? " is-heard" : ""}${w.fit ? " is-fit" : ""}">
      <button type="button" class="log-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="log-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="log-sign"><span class="log-word">${esc(nice(w.word))}</span><span class="log-vi" lang="vi">${esc(w.vi)}</span></span>
        ${flame("log-flame")}
      </button>
      ${w.model ? `<button type="button" class="log-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("words", "vocab", "New words", "Từ mới",
      `${how("Tap a picture to hear the word. Hear them all to open this tent.", "Chạm vào tranh để nghe. Nghe hết để mở cửa lều.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="logs" style="--cols:${L.cols || 3}">${L.words.map((w) => log(w, L)).join("")}</ul>`);
  }

  /* ---------- grammar: trail signs ---------- */
  const arrows = (rows) => (rows && rows.length ? `<div class="gs"><p class="gs-label">General structure${vi("Cấu trúc chung")}</p><ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to-mark" aria-label="becomes">→</span><b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol></div>` : "");
  function trail(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("trail", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="steps">${G.steps.map((s, i) => `<li class="step">
          <h4 class="sign"><span class="step-no">${i + 1}</span><span>${esc(nice(s.title))}${vi(s.titleVi)}</span></h4>
          <div class="step-in"><div class="step-pics">${(s.images || [s.image]).map((p) => `<img class="step-pic${s.fit ? " is-fit" : ""}" src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="step-body">${formula(s.formula)}${arrows(s.arrows)}
            <p class="step-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="step-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></div></li>`).join("")}</ol>`);
  }

  /* ---------- builders: ask, then look ---------- */
  const picks = {}, shown = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pickers = `<div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>`;
    const key = `${L.id}:${p.join("-")}`, hide = !shown[key];
    const sentence = (s, v, cls) => `<button type="button" class="maker-line ${cls}" data-say="${esc(K.plain(K.sentence(s)))}">${EAR}<span>${blocks(s)}${vi(v)}</span></button>`;
    return panel("maker", "", B.title, B.titleVi,
      `${how(B.how, B.howVi)}${pickers}
       <div class="maker-out"><div class="stage"><img src="${r.image}" alt=""></div>
         <div class="maker-lines">${sentence(r.q, r.qVi, "is-q")}${hide
           ? `<button type="button" class="reveal" data-show="${esc(key)}" data-lesson="${esc(L.id)}">Show the answer <span lang="vi">Xem câu trả lời</span></button>`
           : sentence(r.a, r.aVi, "is-a")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the signature: help the twins ---------- */
  const helpState = {};
  const roundsOf = (id) => U.help.rounds.filter((r) => r.lesson === id);
  function helper(L) {
    const rounds = roundsOf(L.id); if (!rounds.length) return "";
    const st = helpState[L.id] || (helpState[L.id] = { at: 0, done: false, wrong: [] }), r = rounds[st.at];
    return panel("help", "", "Help the twins!", "Giúp hai bé nào!",
      `${how("Listen. How do they feel? Pick the thing that helps.", "Nghe xem hai bé thấy thế nào. Chọn thứ giúp được hai bé.")}
       <div class="help-box${st.done ? " is-done" : ""}">
         <figure class="help-pic"><img src="${st.done ? pic("twins-happy") : r.image}" alt="${esc(st.done ? "The twins are happy" : r.line)}"></figure>
         <div class="help-side">${st.done ? listen(r.after, r.afterVi, "say help-line is-after") : listen(r.line, r.vi, "say help-line")}
           <ul class="things">${U.help.things.map(([id, en, v]) => `<li><button type="button" class="thing${st.wrong.includes(id) ? " is-no" : ""}${st.done && id === r.thing ? " is-yes" : ""}" data-help="${id}" data-lesson="${esc(L.id)}"${st.done || st.wrong.includes(id) ? " disabled" : ""}><img src="${pic(id)}" alt=""><span>${esc(en)}${vi(v)}</span></button></li>`).join("")}</ul>
           <p class="help-say" aria-live="polite">${st.done ? `Good helper!${vi("Em giúp giỏi quá!")}` : st.wrong.length ? `Try another thing.${vi("Thử thứ khác nhé.")}` : ""}</p>
           ${st.done ? `<button type="button" class="go-on" data-help-next="${esc(L.id)}">${st.at + 1 < rounds.length ? "Next" : "Play again"} <span lang="vi">${st.at + 1 < rounds.length ? "Tiếp" : "Chơi lại"}</span></button>` : ""}
           <p class="help-count">${st.at + 1} / ${rounds.length}</p></div></div>`, ` data-helper="${esc(L.id)}"`);
  }

  /* ---------- the story: photos pegged on a line ---------- */
  const card = {};
  function album(st, id, land = true) {
    const at = card[id] || 0, p = st.panels[at], n = st.panels.length;
    return panel("album", land ? "story" : "", st.title || "Story", st.titleVi || "Truyện",
      `<div class="album-box"><figure class="photo"><i class="peg" aria-hidden="true"></i><i class="peg is-r" aria-hidden="true"></i><img src="${p.image}" alt="${esc(p.alt || "")}"></figure></div>
       <div class="album-lines">${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</div>
       <div class="album-nav"><button type="button" data-card="${esc(id)}" data-to="${at - 1}"${at === 0 ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
         <span class="album-count">Photo ${at + 1} of ${n}</span>
         <button type="button" class="is-next" data-card="${esc(id)}" data-to="${at + 1 < n ? at + 1 : 0}">${at + 1 < n ? "Next photo" : "Start again"} <span lang="vi">${at + 1 < n ? "Tranh tiếp" : "Xem lại"}</span></button></div>`,
      ` data-album="${esc(id)}"`);
  }
  const storyOf = (id) => (id.startsWith("r") ? K.lesson(id.slice(1)).story : K.lesson(id).story);

  /* ---------- song, chant, sounds, reading, listening, writing ---------- */
  const heardSong = new Set();
  function song(S, L) {
    return panel("song", "", S.title, S.titleVi,
      `${how(`Student Book page ${S.page}. ${S.note} Tap a word when you hear it.`, `Sách trang ${S.page}. ${S.noteVi} Nghe thấy từ nào thì chạm vào từ đó.`)}
       <ul class="song-words">${S.listenFor.map((t, i) => `<li><button type="button" data-song="${i}" data-lesson="${esc(L.id)}" aria-pressed="${heardSong.has(i)}">${flame("s-flame")}${esc(t)}</button></li>`).join("")}</ul>
       <p class="got" aria-live="polite">${heardSong.size} of ${S.listenFor.length} <span lang="vi">từ đã nghe được</span></p>`, " data-song-box");
  }
  const quiet = {};
  function chant(S, L) {
    const hush = !!quiet[L.id];
    const gap = (t) => esc(nice(t)).replace(/\b(angry|scared|brave|nervous|tired|teacher|chair|fish|shoes|bath|Thumbs|thumbs)\b/g, '<span class="gap">$1</span>');
    return panel(`chant${hush ? " is-quiet" : ""}`, "", S.title, S.titleVi,
      `${how("Tap a line, say it and do the action. Then hide the words and try again.", "Chạm vào từng dòng, đọc và làm động tác. Rồi giấu từ đi và đọc lại.")}
       <ol class="chant-list">${S.lines.map(([en, v, key]) => `<li><img src="${pic(key)}" alt=""><button type="button" class="say chant-line" data-say="${esc(K.plain(en))}">${EAR}<span>${gap(en)}${vi(v)}</span></button></li>`).join("")}</ol>
       <div class="row-btns"><button type="button" data-say="${esc(S.lines.map((l) => K.plain(l[0])).join(" "))}">${EAR}Hear it all <span lang="vi">Nghe cả bài</span></button>
       <button type="button" data-hide="${esc(L.id)}" aria-pressed="${hush}">${hush ? "Show the words" : "Hide the words"} <span lang="vi">${hush ? "Hiện từ" : "Giấu từ"}</span></button></div>
       <p class="source">${esc(S.source)}</p>`, ` data-chant="${esc(L.id)}"`);
  }
  function sounds(S) {
    const groups = [...new Set(S.list.map((x) => x[0]))];
    return panel("sounds", "", S.title, S.titleVi,
      `${how("Each backpack has one sound. Tap the letters, then the words.", "Mỗi ba lô một âm. Chạm vào chữ cái rồi chạm vào từ.")}
       <ul class="packs">${groups.map((g) => `<li class="pack"><button type="button" class="pack-letter" data-say="${esc(S.list.filter((x) => x[0] === g).map((x) => x[1]).join(". "))}">${g}</button>
         <div class="pack-items">${S.list.filter((x) => x[0] === g).map(([, word, key]) => `<button type="button" data-say="${esc(word)}"><img src="${pic(key)}" alt=""><span>${esc(word).replace(g, `<em>${g}</em>`)}</span></button>`).join("")}</div></li>`).join("")}</ul>`);
  }
  function reading(R) {
    return panel("reading", "", R.title, R.titleVi,
      `${how("Read it. Tap a part to hear it.", "Đọc bài. Chạm vào từng đoạn để nghe.")}
       <div class="diary"><ol>${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol></div>
       <div class="row-btns"><button type="button" data-say="${esc(R.paras.map((p) => K.plain(p.en)).join(" "))}">${EAR}Read it all <span lang="vi">Đọc cả bài</span></button></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  const lis = { at: 0, done: false, wrong: [] };
  function listening(S) {
    const l = S.lines[lis.at], n = S.lines.length;
    return panel("listening", "", S.title, S.titleVi,
      `${how("Press the big ear button. Then tap the right picture.", "Bấm nút nghe, rồi chạm vào bức tranh đúng.")}
       <button type="button" class="ear-big" data-say="${esc(K.plain(l.en))}">${EAR}<span>Listen ${lis.at + 1} <span lang="vi">Nghe câu ${lis.at + 1}</span></span></button>
       <ul class="lis-pics">${l.choices.map((c) => `<li><button type="button" class="lis-pic${lis.done && c === l.answer ? " is-yes" : ""}${lis.wrong.includes(c) ? " is-no" : ""}" data-lis="${c}" aria-label="Picture: ${c}"${lis.done || lis.wrong.includes(c) ? " disabled" : ""}><img src="${pic(c)}" alt="">${lis.done ? `<span>${c}</span>` : ""}</button></li>`).join("")}</ul>
       <div class="lis-after" aria-live="polite">${lis.done ? `${listen(l.en, l.vi)}<button type="button" class="go-on" data-lis-next>${lis.at + 1 < n ? "Next" : "Start again"} <span lang="vi">${lis.at + 1 < n ? "Câu tiếp" : "Nghe lại"}</span></button>` : lis.wrong.length ? `<p>Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</div>`, " data-listening");
  }
  function writing(W) {
    const got = store.get("write", {});
    const done = W.lines.map((l, i) => (got[i] != null ? l.en.replace("___", l.options[got[i]]) : null)).filter(Boolean);
    return panel("writing", "", W.title, W.titleVi,
      `${how(W.how, W.howVi)}
       <ol class="frames">${W.lines.map((l, i) => `<li><p>${l.en.split("___").map((t) => esc(nice(t))).join(got[i] != null ? `<b>${esc(l.options[got[i]])}</b>` : "_____")}${vi(l.vi)}</p>
         <div class="frame-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${got[i] === j}">${esc(o)}</button>`).join("")}</div></li>`).join("")}</ol>
       <div class="my-page" aria-live="polite"><p class="my-title">My feelings</p><p>${done.length ? esc(nice(done.join(" "))) : '<span class="my-empty">Your sentences will be written here.</span>'}</p>
       ${done.length ? `<button type="button" data-say="${esc(done.map(K.plain).join(" "))}">${EAR}Read my writing <span lang="vi">Đọc bài của em</span></button>` : ""}</div>`, " data-writing");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic${/frac-|shape-/.test(q.image) ? " is-fit" : ""}" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Try it", "Thử sức",
      `<ol class="dots" aria-label="Question ${i + 1} of ${list.length}">${list.map((q, k) => `<li class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${pine("dot")}</li>`).join("")}</ol>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", "Watch out", "Chú ý lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p><div class="oops-right">${listen(o.right, o.rightVi || "", "say")}</div><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }
  const guide = () => `<div class="guide-row"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}">${listen(U.guide.hello, U.guide.helloVi, "say say-guide")}</div>`;

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="ring" aria-hidden="true">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="lesson-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${n === 0 ? guide() : ""}${L.reading ? reading(L.reading) : ""}${L.sounds ? sounds(L.sounds) : ""}
      ${vocab(L)}${L.song ? song(L.song, L) : ""}${L.chant ? chant(L.chant, L) : ""}${L.story ? album(L.story, L.id) : ""}
      ${trail(L)}${L.builder ? maker(L) : ""}${helper(L)}${L.listening ? listening(L.listening) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the campfire" : `Go to tent ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Ra lửa trại" : `Sang lều số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: build the campfire ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const logs = () => store.ticked("fire");
  const fireQ = () => POOL[store.get("fireAt", 0) % POOL.length];
  /* twelve logs, stacked crosswise from the ground up */
  const STACK = [[60, 236, -8], [150, 244, 6], [226, 234, 10], [96, 216, 16], [190, 218, -14], [72, 196, -4], [146, 204, 2], [214, 194, 8], [112, 176, 34], [178, 176, -34], [130, 154, 52], [164, 152, -52]];
  function fireSvg(n, lit) {
    return `<svg class="fire-svg" viewBox="0 0 300 280" role="img" aria-label="A campfire with ${n} of ${ITEMS.length} logs">
      ${lit ? '<g class="flames"><path class="fl-out" d="M150 6c14 46 78 66 78 138 0 46-34 78-78 78s-78-32-78-78c0-34 18-52 34-68 0 22 12 34 24 34-10-42 2-74 20-104z"/><path class="fl-mid" d="M150 70c10 34 48 48 48 92 0 30-20 52-48 52s-48-22-48-52c0-36 36-54 48-92z"/><path class="fl-in" d="M150 130c6 22 26 30 26 54 0 16-11 28-26 28s-26-12-26-28c0-22 20-32 26-54z"/></g>' : ""}
      <g class="stones">${[30, 68, 108, 150, 192, 232, 270].map((x) => `<ellipse cx="${x}" cy="258" rx="22" ry="13"/>`).join("")}</g>
      ${STACK.map(([x, y, a], i) => `<g class="stick${i < n ? " is-on" : ""}" transform="translate(${x} ${y}) rotate(${a})"><rect x="-44" y="-10" width="88" height="20" rx="10"/><circle cx="34" cy="0" r="7"/></g>`).join("")}</svg>`;
  }
  function fire() {
    const f = logs(), full = f.size >= ITEMS.length;
    const count = `${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}`;
    return `<div class="fire${full ? " is-lit" : ""}" id="fire">
      <div class="fire-side">${fireSvg(f.size, full)}<p class="fire-count" aria-live="polite">${count}</p></div>
      <ol class="slots">${ITEMS.map((w, i) => { const on = f.has(String(i)); return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<i aria-hidden="true">?</i><span class="sr">Picture ${i + 1}, not found yet</span>`}</li>`; }).join("")}</ol>
      ${full ? `<div class="fire-done"><img src="${U.final.stop}" alt=""><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-fire-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card fire-q" data-flow="bag">${how(COL.how, COL.howVi)}${question(fireQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head">${flame("head-flame")}<div><h2 id="h-review">Build the campfire${vi("Xếp lửa trại")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("fire-panel", "", "One log for every right answer", "Mỗi câu đúng một khúc củi", fire())}
      ${panel("recap", "", "One line from every tent", "Mỗi lều một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="step-no">${i + 1}</span><span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      ${LESSONS.filter((L) => L.story).map((L) => album(L.story, `r${L.id}`, false)).join("")}
      ${(F.stories || []).map((st) => panel("night", "", st.title, st.titleVi, `<div class="album-lines">${st.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</div>`)).join("")}
    </section>`;
  }

  /* ---------- questions, games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">All the questions${vi("Tất cả câu hỏi")}</h2>
      <label>Tent <span lang="vi">Lều</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`])]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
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
  /* bring the open tent into view along the row only: never scroll the page itself */
  function centreStop() {
    const cur = $("#nav [aria-current]"), rail = $("#nav .stops"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
  }
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c98512", cool: C.accent4, good: C.accent2, bad: "#b4283c", line: "#e4d5b4", display: "Tilt Warp", read: "Andika" } });
    centreStop();
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar step by step: stitched on tent canvas ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="canvas" data-dir="${v.dir || ""}">
      <header class="canvas-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="canvas-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="canvas-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="canvas-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="canvas-text">${sl.top ? `<p class="canvas-head">${esc(nice(sl.top))}</p>` : ""}
          ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
          ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
          ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
          ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
          ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
          ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="canvas-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="canvas-say" data-deck="say">${EAR}Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="canvas-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="pine-trail" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${pine("tp")}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Tent canvas" });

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
    let msg = ok ? `${flame("fb-flame")}Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "bag") {
      if (ok) {
        const f = logs(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("fire", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (logs().size >= ITEMS.length) { $("#fire").outerHTML = fire(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.innerHTML = `<img src="${ITEMS[k].image}" alt=""><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const stick = document.querySelectorAll(".stick")[logs().size - 1]; if (stick) stick.classList.add("is-on", "just-on");
          const cnt = $(".fire-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: logs().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: logs().size, total: ITEMS.length }))}`;
        }
      }
      store.set("fireAt", store.get("fireAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-fire-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
      const dot = flow.parentNode && flow.parentNode.querySelectorAll(".dots li")[at]; if (dot && ok) dot.classList.add("is-done");
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".log");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
    centreStop();
  }
  const redo = (el, html, focus) => { if (!el) return; el.outerHTML = html; const f = focus && $(focus); if (f) f.focus({ preventScroll: true }); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redo(t.closest("[data-maker]"), maker(K.lesson(d.lesson)), `[data-maker="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.show) { shown[d.show] = true; redo(t.closest("[data-maker]"), maker(K.lesson(d.lesson)), `[data-maker="${d.lesson}"] .is-a`); return; }
    if (d.help) {
      const L = K.lesson(d.lesson), st = helpState[L.id], r = roundsOf(L.id)[st.at];
      if (d.help === r.thing) { st.done = true; autoSay(r.after); } else st.wrong.push(d.help);
      redo(t.closest("[data-helper]"), helper(L), st.done ? `[data-helper="${L.id}"] [data-help-next]` : null); return;
    }
    if (d.helpNext) { const L = K.lesson(d.helpNext), st = helpState[L.id]; st.at = (st.at + 1) % roundsOf(L.id).length; st.done = false; st.wrong = []; redo(t.closest("[data-helper]"), helper(L), `[data-helper="${L.id}"] .help-line`); return; }
    if (d.card) { card[d.card] = +d.to; redo(t.closest("[data-album]"), album(storyOf(d.card), d.card, !d.card.startsWith("r")), `[data-album="${d.card}"] .is-next`); return; }
    if (d.song != null) { const i = +d.song; if (heardSong.has(i)) heardSong.delete(i); else heardSong.add(i); const L = K.lesson(d.lesson); redo(t.closest("[data-song-box]"), song(L.song, L), `[data-song="${i}"]`); return; }
    if (d.hide) { quiet[d.hide] = !quiet[d.hide]; const L = K.lesson(d.hide); redo(t.closest("[data-chant]"), chant(L.chant, L), `[data-hide="${d.hide}"]`); return; }
    if (d.lis) { const S = K.lesson("6").listening; if (d.lis === S.lines[lis.at].answer) lis.done = true; else lis.wrong.push(d.lis); redo(t.closest("[data-listening]"), listening(S), lis.done ? "[data-lis-next]" : ".ear-big"); return; }
    if (d.lisNext != null) { const S = K.lesson("6").listening; lis.at = (lis.at + 1) % S.lines.length; lis.done = false; lis.wrong = []; redo(t.closest("[data-listening]"), listening(S), ".ear-big"); return; }
    if (d.write != null) { const got = store.get("write", {}); got[d.write] = +d.opt; store.set("write", got); redo(t.closest("[data-writing]"), writing(K.lesson("6").writing), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; redo(t.closest(".practice"), practice(L)); return; }
    if (d.fireNext != null || d.fireReset != null) { if (d.fireReset != null) { store.set("fire", []); store.set("fireAt", 0); } redo($("#fire"), fire()); }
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
