/* Sunrise Station: this unit's own design.
   One day on Jim's sheep station. The six lessons are six times of day set along the sun's path, the story is Jim's inbox,
   grammar is a two-page diary, and the big review is the evening muster: every right answer brings one sheep into the pen.
   Nothing is drawn in code: every picture and icon is an image file (see ART-PROMPTS.md).
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const I = U.icons;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const ico = (name, cls = "") => `<img class="ico${cls ? ` ${cls}` : ""}" src="${I[name]}" alt="">`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const sayAll = (text, en, viText) => `<button type="button" class="btn go" data-say="${esc(K.plain(text))}">${ico("listen")}<span>${esc(en)}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const becomes = () => `${ico("arrow", "then")}<span class="sr">becomes</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? becomes()
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span>${becomes()}<b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const sheet = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, v) => `<p class="how">${esc(en)}${vi(v)}</p>`;
  const source = (x) => (x.source ? `<p class="source">${esc(x.source)}${vi(x.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${ico("sun")}<span>${esc(H.start)} <span lang="vi">Bắt đầu một ngày</span></span></button>
      </div>`;
  }

  /* ---------- the sun's path ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const stops = LESSONS.map((L, i) => {
      const here = current === `lesson-${L.id}`, n = heardIn(L);
      return `<li class="stop" style="--k:${i}"><button type="button" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="${esc(L.time)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="stop-sun" aria-hidden="true">${here ? ico("sun") : ""}</span><img class="stop-pic" src="${L.stop}" alt="">
        <span class="stop-time">${esc(L.time)}<span lang="vi">${esc(L.timeVi)}</span></span></button></li>`;
    }).join("");
    const extra = [["review", "Muster", "Đưa cừu về", "crest"], ["bank", "Questions", "Câu hỏi", "check"], ["games", "Games", "Trò chơi", "flag"]]
      .map(([v, t, tv, icon]) => `<li><button type="button" class="gate" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico(icon)}<span>${t}<span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<ol class="path" aria-label="Times of the day">${stops}</ol><ul class="gates">${extra}</ul>`;
  }

  /* ---------- words ---------- */
  function card(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="word${heard ? " is-heard" : ""}">
      <button type="button" class="word-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <img class="word-pic" src="${w.image}" alt="" loading="lazy">
        <span class="word-en">${esc(nice(w.word))}</span><span class="word-vi" lang="vi">${esc(w.vi)}</span>
        <span class="word-done" aria-hidden="true">${ico("check")}</span>
      </button>
      ${w.model ? listen(w.model, w.modelVi, "say word-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return sheet("wordbook", "vocab", L.id === "3" ? "Times of the day" : "My word list", L.id === "3" ? "Giờ trong ngày" : "Sổ từ của em",
      `${how("Tap a picture to hear the word, then say it.", "Chạm vào hình để nghe rồi đọc theo.")}
       <p class="got" aria-live="polite">${ico("ear")}<span><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></span></p>
       <ul class="words" style="--cols:${L.cols || 3}">${L.words.map((w) => card(w, L)).join("")}</ul>`);
  }

  /* ---------- the story: Jim's inbox ---------- */
  const mail = {};
  function inbox(L) {
    const S = L.story, at = mail[L.id] || 0;
    return sheet("inbox", "story", S.title, S.titleVi,
      `${how("Open the messages one by one. Tap a line to hear it.", "Mở từng thư. Chạm vào câu để nghe.")}
       <ol class="mail-tabs">${S.panels.map((p, i) => `<li><button type="button" data-mail="${i}" data-lesson="${esc(L.id)}" aria-pressed="${i === at}" aria-label="Message ${i + 1}"><img src="${p.image}" alt=""><span>${i + 1}</span></button></li>`).join("")}</ol>
       <ol class="mails">${S.panels.map((p, i) => `<li class="mail"${i === at ? "" : " hidden"}><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
         ${p.lines.map(([who, en, v]) => `<p class="bubble${(S.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="mail-step"><button type="button" data-mail="${Math.max(0, at - 1)}" data-lesson="${esc(L.id)}"${at === 0 ? " disabled" : ""}>${ico("back")}<span>Back <span lang="vi">Lùi</span></span></button>
         <span>${at + 1} / ${S.panels.length}</span>
         <button type="button" data-mail="${Math.min(S.panels.length - 1, at + 1)}" data-lesson="${esc(L.id)}"${at === S.panels.length - 1 ? " disabled" : ""}><span>Next <span lang="vi">Tiếp</span></span>${ico("next")}</button></p>
       ${source(S)}`, ` data-inbox="${esc(L.id)}"`);
  }

  /* ---------- the diary (grammar) ---------- */
  function diary(L) {
    const G = L.grammar;
    return sheet("diary", "grammar", G.title, G.titleVi,
      `<ol class="pages">${G.steps.map((s, i) => `<li class="leaf">
          <div class="leaf-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="leaf-body"><h4><span class="leaf-no">${i + 1}</span><span>${esc(nice(s.title))}${vi(s.titleVi)}</span></h4>
            <p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn" data-slides="${esc(L.id)}" data-step="${i + 1}">${ico("play")}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the sentence builder ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean) || L.stop;
    return sheet("fence", "", "Make a sentence", "Ghép câu",
      `${how(B.how, B.howVi)}
       <div class="pickers">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="made"><img src="${pic}" alt="">
         <div class="made-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="made-line" data-say="${esc(K.plain(K.sentence(s)))}">${ico("listen")}<span>${blocks(s)}${vi(v)}</span></button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- lesson 3: Tom's timetable and the song ---------- */
  const opened = new Set();
  function timetable(L) {
    const S = L.schedule;
    return sheet("timetable", "", S.title, S.titleVi,
      `${how("Ask first, then tap the row to check.", "Hỏi trước, rồi chạm vào hàng để kiểm tra.")}
       <ol class="rows">${S.rows.map((r, i) => {
         const open = opened.has(i), q = `What time does ${S.who} ${r.base}?`, a = `${S.who} ${r.do} at ${r.time}.`;
         return `<li class="row${open ? " is-open" : ""}"><img class="row-clock" src="${r.clock}" alt="Clock"><img class="row-pic" src="${r.image}" alt="">
           <div class="row-text">${listen(q, "", "say row-q")}${open ? listen(a, "", "say row-a") : `<button type="button" class="btn" data-row="${i}">${ico("eye")}<span>Answer <span lang="vi">Đáp án</span></span></button>`}</div></li>`;
       }).join("")}</ol>`, ' data-timetable');
  }
  function song(S) {
    const done = store.get("song", {});
    const full = S.lines.map((l) => l.line.replace("___", l.answer));
    return sheet("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `${how("Choose the word for each line, then sing.", "Chọn từ đúng cho mỗi dòng rồi hát.")}
       <ol class="song-lines">${S.lines.map((l, i) => {
         const ok = done[i], pair = i % 2 ? [l.answer, l.other] : [l.other, l.answer];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full[i])) : esc(nice(l.line)).replace("___", '<span class="gap" aria-label="blank"></span>')}</p>
           <div class="song-opts">${ok ? listen(full[i], "", "say say-sing") : pair.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>
       <p class="song-all">${sayAll(full.join(" "), "Listen to the whole song", "Nghe cả bài")}</p>${source(S)}`, " data-song-sheet");
  }

  /* ---------- lesson 4: sort the sounds and the chant ---------- */
  const sounded = new Set();
  function sounds(L) {
    return sheet("sounds", "", "oy or oi?", "oy hay oi?",
      `${how("Tap oy or oi for each picture.", "Chọn oy hoặc oi cho mỗi hình.")}
       <ol class="sound-row">${L.sounds.map(([a, b, spell, word]) => {
         const w = L.words.find((x) => x.word === word), ok = sounded.has(word);
         return `<li class="sound${ok ? " is-done" : ""}" data-sound="${esc(word)}"><img src="${w.image}" alt="">
           <p class="sound-word" aria-label="${ok ? esc(word) : "missing letters"}">${esc(a)}<span class="gap">${ok ? esc(spell) : ""}</span>${esc(b)}</p>
           ${ok ? listen(word, w.vi, "say") : `<div class="sound-opts"><button type="button" data-spell="oy">oy</button><button type="button" data-spell="oi">oi</button></div>`}</li>`;
       }).join("")}</ol>`, " data-sounds");
  }
  function chant(T) {
    return sheet("chant", "", `Chant: ${T.title}`, `Đọc vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div class="chant-lines">${T.lines.map((t) => listen(t, "", "say chant-line")).join("")}
         ${sayAll(T.lines.join(" "), "Say the whole chant", "Đọc cả bài vè")}</div></div>${source(T)}`);
  }

  /* ---------- lesson 5: reading, true or false, order ---------- */
  function reading(R) {
    return sheet("letter", "", R.title, R.titleVi,
      `${how("Read Ellie’s diary. Tap a part to hear it.", "Đọc nhật ký của Ellie. Chạm để nghe.")}
       <ol class="paras">${R.paras.map((p) => `<li class="para"><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>${source(R)}`);
  }
  const tfGiven = {};
  function trueFalse(R) {
    return sheet("checks", "", "True or false?", "Đúng hay sai?",
      `<ol class="tf-list">${R.check.map((c, i) => {
         const g = tfGiven[i];
         return `<li class="tf-item"><p>${esc(nice(c.q))}</p><div class="tf-opts">${[true, false].map((v) => `<button type="button" data-tf="${i}" data-v="${v}"${g != null ? " disabled" : ""}${g != null && v === c.answer ? ' data-state="right"' : g === v ? ' data-state="wrong"' : ""}>${v ? "True" : "False"}</button>`).join("")}</div>
           ${g != null ? `<p class="proof">${ico(g === c.answer ? "check" : "cross")}<span>“${esc(nice(c.proof))}”</span></p>` : ""}</li>`;
       }).join("")}</ol>`, " data-checks");
  }
  let orderAt = 0, orderPool = null, orderMiss = "";
  function ordering(R) {
    const list = R.order;
    if (!orderPool) { let p = K.shuffle(list.map((_, i) => i)); if (p.every((x, i) => x === i)) p = p.reverse(); orderPool = p; }
    const done = orderAt >= list.length;
    return sheet("order", "", "Put Ellie’s morning in order", "Sắp xếp buổi sáng của Ellie",
      `<ol class="built-list" aria-live="polite">${list.slice(0, orderAt).map((t) => `<li>${listen(t, "", "say")}</li>`).join("")}</ol>
       ${done ? `<p class="done-line">${ico("star")}<span>You did it!${vi("Em làm được rồi!")}</span> <button type="button" class="btn" data-order-reset>${ico("again")}<span>Again <span lang="vi">Làm lại</span></span></button></p>`
         : `<div class="pool">${orderPool.filter((i) => i >= orderAt).map((i) => `<button type="button" class="strip${orderMiss === String(i) ? " is-miss" : ""}" data-order="${i}">${esc(nice(list[i]))}</button>`).join("")}</div>
            <p class="feedback" aria-live="polite">${orderMiss ? `Not that one yet.${vi("Chưa phải câu này.")}` : ""}</p>`}`, " data-ordering");
  }

  /* ---------- lesson 6: listening and capital letters ---------- */
  let heardAt = 1;
  let listenMiss = "";
  function listening(N) {
    const done = heardAt > N.pics.length;
    return sheet("listening", "", `Listen: ${N.title}`, `Nghe: ${N.titleVi}`,
      `${how("Play Ellie, then tap the pictures in the order you hear them.", "Nghe Ellie nói, rồi chạm vào các hình theo thứ tự nghe được.")}
       <p class="play-row"><button type="button" class="btn" data-say="${esc(N.script.join(" "))}">${ico("play")}<span>Play <span lang="vi">Nghe</span></span></button></p>
       <ol class="heard-pics">${N.pics.map((p) => {
         const n = p.at < heardAt ? p.at : 0;
         return `<li class="hp${n ? " is-done" : ""}${listenMiss === p.letter ? " is-miss" : ""}"><button type="button" data-hear="${p.letter}"${n ? " disabled" : ""}><img src="${p.image}" alt="${esc(p.label)}">
           <span class="hp-letter">${p.letter}</span><span class="hp-no">${n || ""}</span></button></li>`;
       }).join("")}</ol>
       <p class="feedback" aria-live="polite">${done ? `All five in order!${vi("Đúng cả năm hình!")}` : listenMiss ? `Listen again.${vi("Nghe lại nhé.")}` : ""}</p>
       ${done ? `<p><button type="button" class="btn" data-hear-reset>${ico("again")}<span>Again <span lang="vi">Làm lại</span></span></button></p>` : ""}
       <details class="script"><summary>Read Ellie’s words <span lang="vi">Xem lời nghe</span></summary>${N.script.map((s) => listen(s, "", "say")).join("")}</details>${source(N)}`, " data-listening");
  }
  const capped = {};
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function writing(W) {
    return sheet("writing", "", W.title, W.titleVi,
      `${how(W.note, W.noteVi)}${how("Tap the words that need a capital letter.", "Chạm vào những từ cần viết hoa.")}
       <ol class="cap-list">${W.items.map((it, i) => {
         const got = capped[i] || new Set(), all = it.caps.every((k) => got.has(k));
         return `<li class="cap-line${all ? " is-done" : ""}" data-cap-line="${i}">${it.words.map((w, k) => `<button type="button" class="cap-word${got.has(k) ? " is-up" : ""}" data-cap="${i}" data-k="${k}"${got.has(k) ? " disabled" : ""}>${esc(nice(got.has(k) ? capital(w) : w))}</button>`).join("")}
           ${all ? listen(it.words.map((w, k) => (it.caps.includes(k) ? capital(w) : w)).join(" "), "", "say cap-say") : ""}</li>`;
       }).join("")}</ol>`, " data-writing");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn check" data-check>${ico("check")}<span>Check <span lang="vi">Kiểm tra</span></span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn check" data-check>${ico("check")}<span>Check <span lang="vi">Kiểm tra</span></span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceAt = {};
  const practiceOf = (L) => K.questions({ lesson: L.id, shuffle: false });
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0, done = store.ticked("done");
    return sheet("practice", "practice", "Your turn", "Đến lượt em",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span> · <span>${list.filter((q) => done.has(q.id)).length} right <span lang="vi">câu đúng</span></span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`, ` data-practice-sheet="${esc(L.id)}"`);
  }
  function oops(o) {
    return sheet("oops", "", "Find the mistake", "Tìm lỗi sai",
      `<div class="oops-card"><p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ico("check")}${listen(o.right, "", "say")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], nl = LESSONS[n + 1];
    const body = [
      L.story ? inbox(L) : "",
      L.schedule ? timetable(L) : "",
      L.sounds ? sounds(L) : "",
      L.reading ? reading(L.reading) : "",
      L.listening ? listening(L.listening) : "",
      vocab(L),
      L.song ? song(L.song) : "",
      L.chant ? chant(L.chant) : "",
      L.writing ? writing(L.writing) : "",
      diary(L),
      L.builder ? builder(L) : "",
      L.reading ? trueFalse(L.reading) + ordering(L.reading) : "",
      L.oops ? oops(L.oops) : "",
      practice(L),
    ].join("");
    return `<section class="lesson sky-${L.id}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="day-head"><img class="day-pic" src="${L.stop}" alt="">
        <div class="day-card"><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="day-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        <p class="day-meta">${esc(L.time)} · Student Book page ${esc(L.page)} <span lang="vi">${esc(L.timeVi)} · Sách học sinh trang ${esc(L.page)}</span></p></div></header>
      <div class="day-body">${body}
      <p class="next-time"><button type="button" class="btn go" data-go="${next}">${nl ? `<span>Next: ${esc(nl.time)} <span lang="vi">${esc(nl.timeVi)}</span></span>` : `<span>Bring the sheep home <span lang="vi">Đưa cừu về</span></span>`}${ico("next")}</button></p></div>
    </section>`;
  }

  /* ---------- the muster (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const flock = () => store.ticked("muster");
  const musterQ = () => POOL[store.get("musterAt", 0) % POOL.length];
  function muster() {
    const f = flock(), full = f.size >= ITEMS.length;
    return `<div class="muster${full ? " is-full" : ""}" id="muster">
      <div class="pen"><img class="pen-bg" src="${full ? U.final.stop : "assets/img/pen.webp"}" alt="">
        <ol class="flock">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="lamb${on ? " is-home" : ""}">${on ? `<img class="lamb-sheep" src="assets/img/sheep.webp" alt=""><img class="lamb-word-pic" src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<span class="sr">Sheep ${i + 1} is still out</span>`}</li>`;
        }).join("")}</ol></div>
      <div class="muster-desk"><img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">
        <div><p class="guide-say">${esc(nice(U.guide.hello))}</p>
        <p class="muster-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="muster-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn" data-muster-reset>${ico("again")}<span>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></span></button></div>`
        : `<div class="q-card muster-q" data-flow="muster"><p class="how">${esc(COL.how)}</p>${question(musterQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="day-head"><img class="day-pic" src="${F.stop}" alt="">
        <div class="day-card"><h2 id="h-review">Bring the sheep home${vi("Đưa đàn cừu về")}</h2><p class="day-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      <div class="day-body">
      ${sheet("muster-sheet", "", "The sheep pen", "Chuồng cừu", muster())}
      ${sheet("recap", "", "One question from each time of day", "Mỗi buổi một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><img src="${LESSONS[i].stop}" alt=""><span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      </div></section>`;
  }

  /* ---------- the question bank ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), all = K.questions({ shuffle: false }), list = all.filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">All the questions${vi("Tất cả câu hỏi")}</h2>
      <label>Time <span lang="vi">Buổi</span> <select id="bankFilter">${[["all", "All day"], ...LESSONS.map((L) => [L.id, `${L.time}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? all.length : all.filter((q) => q.lesson === v).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Station games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }

  /* The shared games draw a few pictures themselves (emoji crests, flag, tick, knights, castle). Swap each one for this
     unit's own image files, every time the games redraw. */
  const CRESTS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  const ART = { "knight-player": "knight-a", "knight-rival": "knight-b", "castle-goal": "castle" };
  function dressGames(root) {
    root.querySelectorAll(".frg-crest, .frg-lane-flag").forEach((el) => { if (CRESTS.includes(el.textContent.trim())) el.innerHTML = ico("crest"); });
    root.querySelectorAll(".frg-trail li:last-child").forEach((el) => { if (el.textContent.trim() === "⚑") el.innerHTML = ico("flag"); });
    root.querySelectorAll('[aria-label="Matched"]').forEach((el) => { if (el.textContent.trim() === "✓") el.innerHTML = ico("check"); });
    root.querySelectorAll(".frg-jhits").forEach((el) => { if (el.textContent.includes("★")) el.innerHTML = el.innerHTML.replace("★", ico("star")); });
    root.querySelectorAll("[data-frg-back], [data-frg-j-back]").forEach((el) => { if (el.textContent.includes("←")) el.innerHTML = ico("back") + el.innerHTML.replace("← ", ""); });
    root.querySelectorAll("img").forEach((img) => {
      const hit = Object.keys(ART).find((k) => (img.getAttribute("src") || "").includes(k));
      if (hit) img.setAttribute("src", I[ART[hit]]);
    });
  }
  let watcher = null;
  function mountGames() {
    const host = $("#gamesHost");
    if (!host) return;
    K.games.mount(host, {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c98f00", cool: C.accent4, good: C.accent2, bad: "#b3361f", line: "#e6cfa6", wood: "#8a4a22", sky: "#f7b267", display: '"Sigmar One", cursive', read: "Andika, sans-serif" },
      covers: Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, ico(`game-${g}`, "cover")])),
    });
    dressGames(host);
    if (window.MutationObserver) {
      if (watcher) watcher.disconnect();
      watcher = new MutationObserver(() => dressGames(host));
      watcher.observe(host, { childList: true, subtree: true });
    }
  }

  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") mountGames();
    /* bring the open stop into view along the path only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .path");
    if (cur && rail && cur.parentNode && cur.parentNode.parentNode === rail) rail.scrollLeft = cur.parentNode.offsetLeft - ((rail.clientWidth || 0) - cur.parentNode.offsetWidth) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the diary (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="book sky-${esc(L.id || "1")}" data-dir="${v.dir || ""}">
      <header class="book-top"><p>${esc(L.time || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="icon-btn" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <article class="spread${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="spread-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="spread-text">${sl.top ? `<p class="d-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span>${ico("arrow", "then")}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn" data-deck="reveal">${ico("eye")}<span>Show the answer <span lang="vi">Xem đáp án</span></span></button>`}</div>` : ""}
        ${!sl.hot && !(sl.ask && v.shown) ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="book-nav"><button type="button" class="btn" data-deck="back"${v.first ? " disabled" : ""}>${ico("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" class="btn" data-deck="say">${ico("listen")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn go" data-deck="next"><span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span>${ico("next")}</button></nav>
      <ol class="dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Jim’s diary" });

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
    if (!ok && tries < 2) { fb.innerHTML = `${ico("cross")} Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `${ico("check")} Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "muster") {
      if (ok) {
        const f = flock(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("muster", String(k)); msg = `${ico("check")} ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (flock().size >= ITEMS.length) { store.set("musterAt", store.get("musterAt", 0) + 1); $("#muster").outerHTML = muster(); return; }
          const li = document.querySelectorAll(".lamb")[k];
          if (li) { li.classList.add("is-home"); li.innerHTML = `<img class="lamb-sheep" src="assets/img/sheep.webp" alt=""><img class="lamb-word-pic" src="${ITEMS[k].image}" alt=""><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".muster-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: flock().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: flock().size, total: ITEMS.length }))}`;
        }
      }
      store.set("musterAt", store.get("musterAt", 0) + 1);
      msg += ` <button type="button" class="btn go-on" data-muster-next><span>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></span>${ico("next")}</button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn go-on" data-practice="${esc(L.id)}"><span>${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></span>${ico("next")}</button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".word");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.mail != null) { mail[d.lesson] = +d.mail; redraw(`[data-inbox="${d.lesson}"]`, inbox(K.lesson(d.lesson))); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw(`[data-maker="${d.lesson}"]`, builder(K.lesson(d.lesson))); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; redraw(`[data-practice-sheet="${L.id}"]`, practice(L)); return; }
    if (d.musterNext != null || d.musterReset != null) { if (d.musterReset != null) { store.set("muster", []); } redraw("#muster", muster()); return; }
    if (d.row != null) { opened.add(+d.row); const L = K.lesson("3"); redraw("[data-timetable]", timetable(L)); const S = L.schedule, r = S.rows[+d.row]; autoSay(`${S.who} ${r.do} at ${r.time}.`); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = K.lesson("3").song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); redraw("[data-song-sheet]", song(S)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.spell) {
      const li = t.closest("[data-sound]"), word = li.dataset.sound, L = K.lesson("4"), item = L.sounds.find((x) => x[3] === word);
      if (d.spell === item[2]) { sounded.add(word); autoSay(word); redraw("[data-sounds]", sounds(L)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.tf != null) { tfGiven[+d.tf] = d.v === "true"; redraw("[data-checks]", trueFalse(K.lesson("5").reading)); return; }
    if (d.order != null) {
      if (+d.order === orderAt) { orderAt += 1; orderMiss = ""; } else orderMiss = d.order;
      redraw("[data-ordering]", ordering(K.lesson("5").reading)); return;
    }
    if (d.orderReset != null) { orderAt = 0; orderMiss = ""; orderPool = null; redraw("[data-ordering]", ordering(K.lesson("5").reading)); return; }
    if (d.hear) {
      const N = K.lesson("6").listening, p = N.pics.find((x) => x.letter === d.hear);
      if (p.at === heardAt) { heardAt += 1; listenMiss = ""; } else listenMiss = d.hear;
      redraw("[data-listening]", listening(N)); return;
    }
    if (d.hearReset != null) { heardAt = 1; listenMiss = ""; redraw("[data-listening]", listening(K.lesson("6").listening)); return; }
    if (d.cap != null) {
      const W = K.lesson("6").writing, i = +d.cap, k = +d.k;
      if (W.items[i].caps.includes(k)) { (capped[i] || (capped[i] = new Set())).add(k); redraw("[data-writing]", writing(W)); }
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
