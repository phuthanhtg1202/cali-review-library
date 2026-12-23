/* Octopus Swap Shop: this unit's own design.
   A shop where Ollie the octopus lends things. A wall of numbered cubbies is the lesson menu, every word is a thing on a
   shelf that switches on when it is tapped, grammar hangs on price tags, and the big review is the return desk: eight
   borrowed things go back to their owners until the shop sign turns to open.
   Nothing here is drawn in code: every picture and icon is a file in assets/img/ (prompts in ART-PROMPTS.md).
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const img = (name) => `assets/img/${name}.webp`;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const ico = (name, cls = "") => `<img class="ic${cls ? ` ${cls}` : ""}" src="${img(`ic-${name}`)}" alt="">`;
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+\/\s+/).map((line) => `<span class="fline">${line.split(/\s+→\s+/).map((side) => side.split(/\s+\+\s+/)
    .map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>')).join(`<span class="plus">${ico("arrow")}</span>`)}</span>`).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (o) => (o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="btn btn-main landing-go" type="button" data-go="lesson-1">${ico("open")}<span>${esc(H.start)}${vi("Mở cửa hàng")}</span></button>
      </div>`;
  }

  /* ---------- the cubby wall ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const cubbies = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length, here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="cubby t-${L.id}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Cubby ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} switched on">
        <span class="cubby-pic"><img src="${L.stop}" alt="">${full ? ico("check", "cubby-done") : ""}</span>
        <span class="cubby-no">${esc(L.id)}</span><span class="cubby-name">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "desk", "Return desk", "Quầy trả đồ"], ["bank", "questions", "Questions", "Câu hỏi"], ["games", "games", "Play corner", "Góc chơi"]]
      .map(([v, i, t, tv]) => `<li class="is-extra"><button type="button" class="cubby cubby-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico(i)}<span class="cubby-name">${t}</span><span class="cubby-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="wall" aria-label="Lessons">${cubbies}${extra}</ol>`;
  }

  /* ---------- the shelf (words) ---------- */
  function item(w, L) {
    const key = `${L.id}:${w.word}`, on = store.ticked("heard").has(key);
    return `<li class="item${on ? " is-on" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="item-main" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to switch on and hear it">
        <span class="item-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="item-tag"><span class="item-word">${esc(nice(w.word))}</span><span class="item-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="item-power" aria-hidden="true">${ico("power-off", "p-off")}${ico("power-on", "p-on")}</span>
      </button>
      ${w.model ? listen(w.model, w.modelVi, "item-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("shelves", "vocab", "On the shelf", "Đồ trên kệ",
      `${how("Tap a thing to switch it on and hear it.", "Chạm vào món đồ để bật và nghe.")}
       <p class="got" aria-live="polite">${ico("power-on")}<b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} switched on${vi("món đã bật")}</p>
       <ul class="items" style="--cols:${L.cols || 4}">${L.words.map((w) => item(w, L)).join("")}</ul>`);
  }

  /* ---------- price tags (grammar) ---------- */
  function tags(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("tags", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="tag-list">${G.steps.map((s, i) => `<li class="tag">
          <div class="tag-head"><span class="tag-no">${i + 1}</span><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4></div>
          <div class="tag-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="tag-body">
            <p class="struct-label">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}
            ${(s.arrows || []).length ? `<ol class="arrows">${s.arrows.map(([a, b, why]) => `<li><span class="a-from">${esc(nice(a))}</span>${ico("arrow")}<span class="a-to">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : ""}
            <p class="tag-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="tag-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn btn-alt" data-slides="${esc(L.id)}" data-step="${i + 1}">${ico("steps")}<span>See it step by step${vi("Xem từng bước")}</span></button>
          </div></li>`).join("")}</ol>`);
  }

  /* ---------- the swap counter (sentence builder) ---------- */
  const picks = {};
  function counter(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return panel("counter", "", "Swap counter", "Quầy đổi đồ",
      `${how(B.how, B.howVi)}
       <div class="counter-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="counter-out"><img src="${pic}" alt="">
         <div class="counter-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v], k) => `<button type="button" class="counter-line${k ? " is-reply" : ""}" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the story ---------- */
  function storyBlock(st) {
    return panel("story", "story", st.title, st.titleVi,
      `<ol class="scenes">${st.panels.map((p, i) => `<li class="scene"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="scene-no">${i + 1}</span></figure>
        <div class="talk">${p.lines.map(([who, en, v]) => `<div class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</div>`).join("")}</div></li>`).join("")}</ol>${source(st)}`);
  }

  /* ---------- the reading: a class project board ---------- */
  const whoPick = {};
  function reading(R) {
    const names = R.paras.map((p) => p.who).filter((n) => !n.includes(" and "));
    return panel("board", "", R.title, R.titleVi,
      `${how("Read what each child collects. Tap a card to hear it.", "Đọc xem mỗi bạn sưu tầm gì. Chạm vào thẻ để nghe.")}
       <ol class="posts">${R.paras.map((p) => `<li class="post"><img src="${p.image}" alt="${esc(`${p.who} and a collection of ${p.key}`)}" loading="lazy"><h4>${esc(p.who)}</h4>${listen(p.en, p.vi, "say say-post")}</li>`).join("")}</ol>
       ${source(R)}
       <h4 class="sub-h">Who is it?${vi("Đó là bạn nào?")}</h4>
       <ol class="whos">${R.who.map((q, i) => {
         const got = whoPick[i] === q.answer;
         return `<li class="who${got ? " is-done" : ""}"><p>${esc(nice(q.line))}${vi(q.vi)}</p>
           <div class="who-opts">${names.map((n) =>`<button type="button" data-who="${i}" data-name="${esc(n)}" aria-pressed="${got && n === q.answer}"${got ? " disabled" : ""}>${esc(n)}</button>`).join("")}</div>
           <p class="who-proof" aria-live="polite">${got ? `${ico("check")}“${esc(nice(q.proof))}”` : ""}</p></li>`;
       }).join("")}</ol>`, " data-board");
  }

  /* ---------- the song from the book ---------- */
  const heardSong = new Set();
  function song(S) {
    return panel("song", "", S.title, S.titleVi,
      `<p class="page-no">${ico("book")}Student Book page ${esc(S.page)}${vi(`Sách học sinh trang ${S.page}`)}</p>${how(S.note, S.noteVi)}
       <ul class="listen-for">${S.listenFor.map((t) => `<li><button type="button" data-heard="${esc(t)}" aria-pressed="${heardSong.has(t)}">${heardSong.has(t) ? ico("check") : ico("ear")}<span>${esc(nice(t))}</span></button></li>`).join("")}</ul>`, " data-song-panel");
  }

  /* ---------- the chant ---------- */
  const arHit = new Set();
  function chant(S) {
    const words = S.lines.flatMap(([en], i) => en.split(" ").map((t, j) => ({ t, id: `${i}-${j}`, ar: /ar/i.test(t) })));
    const all = words.filter((x) => x.ar).length;
    return panel("chant", "", S.title, S.titleVi,
      `${how("Say the chant. Then tap every word with “ar”.", "Đọc bài vè. Rồi chạm vào mọi từ có âm “ar”.")}
       <ol class="chant-lines">${S.lines.map(([en, v], i) => `<li><p class="chant-words">${en.split(" ").map((t, j) => {
         const id = `${i}-${j}`, ar = /ar/i.test(t), on = arHit.has(id);
         return `<button type="button" class="cw${on ? (ar ? " is-hit" : " is-miss") : ""}" data-ar="${id}" data-ok="${ar ? 1 : 0}">${esc(t)}</button>`;
       }).join(" ")}</p>${listen(en, v, "say say-chant")}</li>`).join("")}</ol>
       <p class="got" aria-live="polite">${ico("star")}<b>${words.filter((x) => x.ar && arHit.has(x.id)).length}</b> of ${all} “ar” words${vi("từ có âm ar")}</p>${source(S)}`, " data-chant");
  }

  /* ---------- listening ---------- */
  const heardPick = {};
  function listening(N) {
    return panel("radio", "", N.title, N.titleVi,
      `${how("Listen first. Then tap what the child collects.", "Nghe trước. Rồi chạm vào đồ bạn ấy sưu tầm.")}
       <ol class="clips">${N.clips.map((c, i) => {
         const chosen = heardPick[i] || [];
         const done = chosen.includes(c.answer);
         return `<li class="clip${done ? " is-done" : ""}"><button type="button" class="btn btn-alt" data-say="${esc(K.plain(c.say))}">${ico("listen")}<span>Child ${i + 1}${vi(`Bạn ${i + 1}`)}</span></button>
           <div class="clip-opts">${c.options.map((o) => `<button type="button" class="clip-opt${chosen.includes(o) ? (o === c.answer ? " is-right" : " is-wrong") : ""}" data-clip="${i}" data-val="${o}"${done || chosen.includes(o) ? " disabled" : ""}><img src="${img(o)}" alt=""><span>${o}</span></button>`).join("")}</div>
           ${done ? `<p class="clip-done">${ico("check")}${esc(c.say)}${vi(c.vi)}</p>` : ""}</li>`;
       }).join("")}</ol>${source(N)}`, " data-radio");
  }

  /* ---------- writing ---------- */
  const marks = {}, mine = { thing: 0, count: 0, color: 0 };
  function writing(W) {
    const t = W.choices.thing[mine.thing], n = W.choices.count[mine.count], c = W.choices.color[mine.color];
    const lines = W.model.map((s) => K.fill(s, { thing: t[0], count: n[0], color: c[0] }));
    const picker = (key, label, labelVi) => `<div class="pick-row" role="group" aria-label="${label}"><p class="pick-label">${label}${vi(labelVi)}</p><div class="pick-opts">${W.choices[key].map(([en, v], j) => `<button type="button" class="pick" data-mine="${key}" data-opt="${j}" aria-pressed="${mine[key] === j}">${key === "thing" ? `<img src="${img(en)}" alt="">` : ""}<span>${esc(en)}${vi(v)}</span></button>`).join("")}</div></div>`;
    return panel("write", "", "Write it", "Viết nào",
      `${how("Pick the right mark: comma, period or question mark.", "Chọn dấu đúng: phẩy, chấm hay hỏi.")}
       <ol class="marks">${W.marks.map((m, i) => {
         const got = marks[i] === m.mark;
         return `<li class="mark-row${got ? " is-done" : ""}"><p class="mark-line">${esc(m.text)}<span class="mark-gap">${got ? esc(m.mark) : ""}</span>${m.after ? ` ${esc(m.after)}` : ""}</p>
           <div class="mark-opts">${[",", ".", "?"].map((x) => `<button type="button" data-mark="${i}" data-val="${x}" aria-label="${x === "," ? "comma" : x === "." ? "period" : "question mark"}"${got ? " disabled" : ""}>${x}</button>`).join("")}</div>
           <p class="mark-why" aria-live="polite">${got ? `${ico("check")}<span lang="vi">${esc(m.vi)}</span>` : marks[i] ? `${ico("cross")}<span>Try again.</span>${vi("Thử lại nhé.")}` : ""}</p></li>`;
       }).join("")}</ol>
       <h4 class="sub-h">${esc(W.title)}${vi(W.titleVi)}</h4>
       ${how("Choose, read your sentences, then copy them into your notebook.", "Chọn, đọc câu của em, rồi chép vào vở.")}
       ${picker("thing", "I collect …", "Em sưu tầm …")}${picker("count", "How many?", "Bao nhiêu?")}${picker("color", "Favorite color", "Màu thích nhất")}
       <div class="notebook"><img src="${img(t[0])}" alt=""><p>${lines.map((s) => listen(s, "", "say say-mine")).join("")}</p></div>`, " data-write");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>${ico("check")}<span>Check${vi("Kiểm tra")}</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>${ico("check")}<span>Check${vi("Kiểm tra")}</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.sample(K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }), 6));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("try", "practice", "Try it", "Luyện tập",
      `<p class="try-count">Question ${i + 1} of ${list.length}${vi(`Câu ${i + 1}/${list.length}`)}<span class="dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", "Watch out", "Cẩn thận",
      `<div class="oops-card"><p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p>${listen(o.right, "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson t-${L.id}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="shop-sign"><img src="${L.stop}" alt="">
        <div><p class="sign-no">Cubby ${esc(L.id)}${vi(`Ngăn ${L.id}`)}</p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="sign-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="page-no">${ico("book")}Student Book page ${esc(L.page)}${vi(`Trang ${L.page}`)}</p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}${L.listening ? listening(L.listening) : ""}
      ${tags(L)}${L.builder ? counter(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" class="btn btn-main" data-go="${next}"><span>${next === "review" ? "Go to the return desk" : `Open cubby ${LESSONS[n + 1].id}`}${vi(next === "review" ? "Đến quầy trả đồ" : `Mở ngăn ${LESSONS[n + 1].id}`)}</span>${ico("next")}</button></p>
    </section>`;
  }

  /* ---------- the return desk (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const returned = () => store.ticked("back");
  const deskQ = () => POOL[store.get("deskAt", 0) % POOL.length];
  function desk() {
    const f = returned(), full = f.size >= ITEMS.length;
    const owners = [...new Set(ITEMS.map((x) => x.owner))];
    return `<div class="desk${full ? " is-full" : ""}" id="desk">
      <div class="desk-top"><img class="desk-bg" src="${U.final.stop}" alt="">
        <img class="shop-board" src="${img(full ? "sign-open" : "sign-closed")}" alt="${full ? "The shop is open" : "The shop is closed"}"></div>
      <ol class="on-desk" aria-label="Things on the desk">${ITEMS.map((w, i) => `<li class="thing${f.has(String(i)) ? " is-gone" : ""}" data-thing="${i}"><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span></li>`).join("")}</ol>
      <ul class="owners">${owners.map((o) => `<li><b>${esc(o)}</b><span class="owner-things">${ITEMS.map((w, i) => (w.owner === o && f.has(String(i)) ? `<img src="${w.image}" alt="${esc(w.word)}">` : "")).join("")}</span></li>`).join("")}</ul>
      <div class="keeper">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="desk-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="desk-done"><p>${ico("star")}${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-main" data-desk-reset>${ico("again")}<span>${esc(COL.again)}${vi(COL.againVi)}</span></button></div>`
        : `<div class="desk-q" data-flow="desk">${how(COL.how, COL.howVi)}${question(deskQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="shop-sign"><img src="${F.stop}" alt=""><div><h2 id="h-review">Return desk${vi("Quầy trả đồ")}</h2><p class="sign-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("deskpanel", "", "Give it back", "Trả lại đồ", desk())}
      ${panel("recap", "", "One line from every cubby", "Mỗi ngăn một câu", `<ol class="recap-list">${F.summary.map((s, i) => `<li class="recap-card t-${i + 1}"><h4>${i + 1}. ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi, "say is-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      ${panel("allwords", "", "Every thing in the shop", "Mọi món trong cửa hàng", `<ul class="minis">${LESSONS.flatMap((L) => L.words.filter((w) => !w.scene).map((w) => `<li><button type="button" data-say="${esc(K.plain(w.say || w.word))}"><img src="${w.image}" alt=""><span>${esc(nice(w.word))}${vi(w.vi)}</span></button></li>`)).join("")}</ul>`)}
      <details class="panel again"><summary>Read the story again${vi("Đọc lại truyện")}</summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question counter (bank) ---------- */
  const MODES = { all: "All types", mc: "Choose", tf: "True or False", blank: "Write", scramble: "Order" };
  let bankOpen = false;
  function renderBank() {
    const f = store.get("bankFilter", "all"), m = store.get("bankMode", "all");
    const list = K.questions({ shuffle: false }).filter((q) => (f === "all" || q.lesson === f) && (m === "all" || q.mode === m));
    const sel = (id, value, opts) => `<select id="${id}">${opts.map(([v, t]) => `<option value="${v}"${v === value ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Questions${vi("Câu hỏi")}</h2>
      <details class="filter"${bankOpen ? " open" : ""}><summary>${ico("filter")}<span>${list.length} questions</span></summary><div class="filter-in">
        <label>Cubby${vi("Ngăn")} ${sel("bankFilter", f, [["all", "All cubbies"], ...LESSONS.map((L) => [L.id, `${L.id}. ${nice(L.title)}`]), ["mix", "Mixed"]])}</label>
        <label>Type${vi("Dạng")} ${sel("bankMode", m, Object.entries(MODES))}</label></div></details></div>
      <ol class="bank-list">${list.map((q) => `<li class="bank-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play corner${vi("Góc chơi")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  const GAME_ART = {
    knights: [img("game-knight-1"), img("game-knight-2")], castle: img("game-goal"), flag: img("ic-flag"), check: img("ic-check"), back: img("ic-back"), star: img("ic-star"),
    crests: ["crest-1", "crest-2", "crest-3", "crest-4", "crest-5", "crest-6"].map(img),
  };
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") {
      K.games.mount($("#gamesHost"), {
        colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#b98700", cool: C.accent2, good: "#1c7a4a", bad: "#b3334a", display: "Coiny", read: "Andika" },
        covers: Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, `<img src="${img(`game-${g}`)}" alt="">`])),
        art: GAME_ART,
      });
    }
    /* bring the open cubby into view along the wall only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .wall"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the grammar slides: a price tag turned over, one side at a time ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="deck t-${esc(L.id)}">
      <header class="deck-top"><p>Cubby ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <article class="deck-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span>${sl.mark === "→" ? ico("arrow") : '<b aria-hidden="true">=</b>'}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main" data-deck="reveal"><span>Show the answer${vi("Xem đáp án")}</span></button>`}</div>` : ""}
        ${!sl.hot && (!sl.ask || !v.shown) ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" class="btn" data-deck="back"${v.first ? " disabled" : ""}>${ico("prev")}<span>Back${vi("Lùi")}</span></button>
        <button type="button" class="btn btn-alt" data-deck="say">${ico("listen")}<span>Listen${vi("Nghe")}</span></button>
        <button type="button" class="btn btn-main" data-deck="next"><span>${v.last ? "Done" : "Next"}${vi(v.last ? "Xong" : "Tiếp")}</span>${ico("next")}</button></nav>
      <ol class="deck-shelf" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Price tags" });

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
    if (!ok && tries < 2) { fb.innerHTML = `${ico("cross")}Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `${ico("check")}Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "desk") {
      let k = -1;
      if (ok) {
        k = ITEMS.findIndex((_, i) => !returned().has(String(i)));
        if (k >= 0) store.tick("back", String(k));
      }
      store.set("deskAt", store.get("deskAt", 0) + 1);
      if (k >= 0) {
        if (returned().size >= ITEMS.length) { $("#desk").outerHTML = desk(); return; }
        const it = ITEMS[k];
        msg = `${ico("check")}${esc(K.fill(COL.got, { word: nice(it.word) }))} <span class="to">${ico("arrow")}<b>${esc(it.owner)}</b></span>${vi(`${K.fill(COL.gotVi, { vi: it.vi })} Của ${it.ownerVi}.`)}`;
        const li = $(`[data-thing="${k}"]`); if (li) li.classList.add("is-gone");
        const host = $("#desk .owners"); if (host) { const fresh = document.createElement("div"); fresh.innerHTML = desk(); const o = fresh.querySelector && fresh.querySelector(".owners"); if (o) host.innerHTML = o.innerHTML; }
        const cnt = $(".desk-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: returned().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: returned().size, total: ITEMS.length }))}`;
      }
      msg += ` <button type="button" class="btn btn-alt" data-desk-next><span>${ok ? "Next question" : "Try another"}${vi("Câu tiếp")}</span>${ico("next")}</button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-alt" data-practice="${esc(L.id)}"><span>${at + 1 < n ? "Next" : "Start again"}${vi(at + 1 < n ? "Câu tiếp" : "Làm lại")}</span>${ico("next")}</button>`;
    }
    fb.innerHTML = msg;
  }
  function switchOn(btn) {
    const key = btn.dataset.word, li = btn.closest(".item");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-on");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { switchOn(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = counter(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".try").outerHTML = practice(L); return; }
    if (d.deskNext != null || d.deskReset != null) { if (d.deskReset != null) { store.set("back", []); store.set("deskAt", 0); } $("#desk").outerHTML = desk(); return; }
    if (d.who != null) {
      const R = K.lesson("5").reading, q = R.who[+d.who];
      if (d.name === q.answer) { whoPick[+d.who] = d.name; autoSay(q.proof); redraw("[data-board]", reading(R)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.heard) { if (heardSong.has(d.heard)) heardSong.delete(d.heard); else heardSong.add(d.heard); redraw("[data-song-panel]", song(K.lesson("3").song)); return; }
    if (d.ar) { arHit.add(d.ar); redraw("[data-chant]", chant(K.lesson("4").chant)); return; }
    if (d.clip != null) { (heardPick[+d.clip] = heardPick[+d.clip] || []).push(d.val); redraw("[data-radio]", listening(K.lesson("6").listening)); return; }
    if (d.mark != null) { marks[+d.mark] = d.val; redraw("[data-write]", writing(K.lesson("6").writing)); return; }
    if (d.mine) { mine[d.mine] = +d.opt; redraw("[data-write]", writing(K.lesson("6").writing)); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => {
    if (e.target.id === "bankFilter" || e.target.id === "bankMode") { store.set(e.target.id, e.target.value); bankOpen = true; $("#page").innerHTML = renderBank(); }
  });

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
