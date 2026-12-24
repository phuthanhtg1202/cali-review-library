/* Park Rangers: this unit's own design.
   The child is the new ranger of Green Gate Park. A signpost stays at the side with one board for each place, the first
   story is a comic strip, the Gingerbread Man is a book you turn, grammar is pinned on park notice boards with round
   must / mustn't signs, and the big review is the clean-up: every right answer puts one piece of litter in the can.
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
  const sign = (must) => ico(must ? "sign-must" : "sign-mustnt", "sign");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const sayAll = (text, en, viText) => `<button type="button" class="btn go" data-say="${esc(K.plain(text))}">${ico("listen")}<span>${esc(en)}${vi(viText)}</span></button>`;
  const btn = (attrs, icon, en, viText, cls = "") => `<button type="button" class="btn${cls ? ` ${cls}` : ""}" ${attrs}>${ico(icon)}<span>${esc(en)}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const becomes = () => `${ico("arrow", "then")}<span class="sr">becomes</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? becomes()
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span>${becomes()}<b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const board = (cls, land, title, titleVi, body, extra = "") => `<section class="board ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="board-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, v) => `<p class="how">${esc(en)}${vi(v)}</p>`;
  const source = (x) => (x.source ? `<p class="source">${esc(x.source)}${vi(x.sourceVi)}</p>` : "");
  const lessonWith = (key) => LESSONS.find((L) => L[key]);

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-card">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        ${btn('data-go="lesson-1"', "next", H.start, "Mở cổng công viên", "go landing-go")}
      </div>`;
  }

  /* ---------- the signpost ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const places = LESSONS.map((L) => {
      const here = current === `lesson-${L.id}`, n = heardIn(L);
      return `<li class="plank"><button type="button" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""} aria-label="${esc(L.place)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <img src="${L.stop}" alt=""><span>${esc(L.place)}<span lang="vi">${esc(L.placeVi)}</span></span>${n === L.words.length ? ico("check", "plank-done") : ""}</button></li>`;
    }).join("");
    const extra = [["review", "Clean-up", "Dọn công viên", "crest"], ["bank", "Questions", "Câu hỏi", "check"], ["games", "Games", "Trò chơi", "flag"]]
      .map(([v, t, tv, icon]) => `<li class="plank is-extra"><button type="button" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico(icon)}<span>${t}<span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<ol class="post" aria-label="Places in the park">${places}${extra}</ol>`;
  }

  /* ---------- words: spotter cards ---------- */
  function card(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="spot${heard ? " is-heard" : ""}">
      <button type="button" class="spot-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <img class="spot-pic" src="${w.image}" alt="" loading="lazy">
        <span class="spot-name"><span class="spot-en">${esc(nice(w.word))}</span><span lang="vi">${esc(w.vi)}</span></span>
        <span class="spot-done" aria-hidden="true">${ico("check")}</span>
      </button>
      ${w.model ? listen(w.model, w.modelVi, "say spot-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return board("spotter", "vocab", "Ranger’s spotting list", "Danh sách quan sát",
      `${how("Tap a picture when you spot it. Listen and say the word.", "Chạm vào hình khi em tìm thấy. Nghe rồi đọc theo.")}
       <p class="got" aria-live="polite">${ico("eye")}<span><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} spotted <span lang="vi">đã tìm thấy</span></span></p>
       <ul class="spots">${L.words.map((w) => card(w, L)).join("")}</ul>`);
  }

  /* ---------- lesson 1: the comic strip ---------- */
  function comic(S) {
    return board("comic", "story", S.title, S.titleVi,
      `${how("Read the story. Tap a speech bubble to hear it.", "Đọc truyện. Chạm vào lời thoại để nghe.")}
       <ol class="panels">${S.panels.map((p, i) => `<li class="panel"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="panel-no" aria-hidden="true">${i + 1}</span></figure>
         <div class="lines">${p.lines.map(([who, en, v]) => `<p class="talk"><b>${esc(who)}</b>${listen(en, v, "say talk-line")}</p>`).join("")}</div></li>`).join("")}</ol>
       ${source(S)}`);
  }

  /* ---------- lesson 5: the book ---------- */
  let pageAt = 0;
  function book(R) {
    return board("tale", "story", R.title, R.titleVi,
      `${how("Turn the pages. Tap the words to hear them.", "Lật từng trang. Chạm vào chữ để nghe.")}
       <ol class="leaves">${R.paras.map((p, i) => `<li class="leaf"${i === pageAt ? "" : " hidden"}><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say leaf-line")}</li>`).join("")}</ol>
       <p class="turn">${btn(`data-turn="${Math.max(0, pageAt - 1)}"${pageAt === 0 ? " disabled" : ""}`, "back", "Back", "Lùi")}
         <span>Page ${pageAt + 1} / ${R.paras.length}</span>
         ${btn(`data-turn="${Math.min(R.paras.length - 1, pageAt + 1)}"${pageAt === R.paras.length - 1 ? " disabled" : ""}`, "next", "Turn", "Lật", "go")}</p>
       ${source(R)}`, " data-book");
  }

  /* ---------- notice boards (grammar) ---------- */
  const stepSign = (s) => (/mustn/i.test(s.title) || /bad/i.test(s.step) ? sign(false) : /must\b/i.test(s.title) || /good/i.test(s.step) ? sign(true) : ico("pin", "sign"));
  function notices(L) {
    const G = L.grammar;
    return board("notices", "grammar", G.title, G.titleVi,
      `<ol class="notice-list">${G.steps.map((s, i) => `<li class="notice">
          <h4>${stepSign(s)}<span>${esc(nice(s.title))}${vi(s.titleVi)}</span></h4>
          <div class="notice-in"><div class="notice-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div><p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            ${btn(`data-slides="${esc(L.id)}" data-step="${i + 1}"`, "play", "Step by step", "Xem từng bước")}</div></div></li>`).join("")}</ol>`);
  }

  /* ---------- lesson 2: put up the right sign ---------- */
  const signed = {};
  function signs(L) {
    return board("signs", "", "Put up the right sign", "Gắn biển cho đúng",
      `${how("Green sign: must. Red sign: mustn’t.", "Biển xanh: phải. Biển đỏ: không được.")}
       <ol class="sign-list">${L.signs.map((s, i) => {
         const ok = signed[i], text = `You ${s.must ? "must" : "mustn’t"} ${s.text}.`;
         return `<li class="sign-card${ok ? " is-done" : ""}" data-signcard="${i}"><img src="${s.image}" alt="" loading="lazy"><p>${esc(nice(s.text))}</p>
           ${ok ? `<div class="sign-ans">${sign(s.must)}${listen(text, "", "say")}</div>`
             : `<div class="sign-opts">${[true, false].map((m) => `<button type="button" data-sign="${m ? 1 : 0}" aria-label="${m ? "must" : "mustn’t"}">${sign(m)}<span>${m ? "must" : "mustn’t"}</span></button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, " data-signs");
  }

  /* ---------- the sentence builder ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean) || L.stop;
    return board("maker", "", "Make a rule", "Làm một nội quy",
      `${how(B.how, B.howVi)}
       <div class="pickers">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : o.label === "must" || o.label === "mustn’t" ? sign(o.label === "must") : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="made"><img class="made-pic" src="${pic}" alt="">
         <div class="made-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="made-line" data-say="${esc(K.plain(K.sentence(s)))}">${ico("listen")}<span>${blocks(s)}${vi(v)}</span></button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- lesson 3: the song ---------- */
  function song(S) {
    const done = store.get("song", {});
    const full = S.lines.map((l) => l.line.replace("___", l.answer));
    return board("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `${how("Choose the word for each line, then sing.", "Chọn từ đúng cho mỗi dòng rồi hát.")}
       <ol class="song-lines">${S.lines.map((l, i) => {
         const ok = done[i], pair = i % 2 ? [l.answer, l.other] : [l.other, l.answer];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="" loading="lazy">
           <p class="song-text">${ok ? esc(nice(full[i])) : esc(nice(l.line)).replace("___", '<span class="gap" aria-label="blank"></span>')}</p>
           <div class="song-opts">${ok ? listen(full[i], "", "say say-sing") : pair.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>
       <p class="centre">${sayAll(full.join(" "), "Listen to the whole song", "Nghe cả bài")}</p>${source(S)}`, " data-song-sheet");
  }

  /* ---------- lesson 4: the sound carriages and the chant ---------- */
  const sounded = new Set();
  function sounds(L) {
    return board("sounds", "", "ai, ay or a_e?", "ai, ay hay a_e?",
      `${how("Which carriage does each word ride in?", "Mỗi từ lên toa nào?")}
       <ol class="carriages">${L.sounds.map(([a, b, spell, word]) => {
         const w = L.words.find((x) => x.word === word), ok = sounded.has(word);
         const shown = spell === "a_e" ? `${esc(a)}<span class="gap">${ok ? "a" : ""}</span>${esc(b)}<span class="gap">${ok ? "e" : ""}</span>` : `${esc(a)}<span class="gap">${ok ? esc(spell) : ""}</span>${esc(b)}`;
         return `<li class="carriage${ok ? " is-done" : ""}" data-sound="${esc(word)}"><img src="${w.image}" alt="" loading="lazy">
           <p class="sound-word" aria-label="${ok ? esc(word) : "missing letters"}">${shown}</p>
           ${ok ? listen(word, w.vi, "say") : `<div class="sound-opts">${["ai", "ay", "a_e"].map((o) => `<button type="button" data-spell="${o}">${o}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, " data-sounds");
  }
  function chant(T) {
    return board("chant", "", `Chant: ${T.title}`, `Đọc vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div class="chant-lines">${T.lines.map((t) => listen(t, "", "say chant-line")).join("")}
         <p class="centre">${sayAll(T.lines.join(" "), "Say the whole chant", "Đọc cả bài vè")}</p></div></div>${source(T)}`);
  }

  /* ---------- lesson 5: true or false, order ---------- */
  const tfGiven = {};
  function trueFalse(R) {
    return board("checks", "", "True or false?", "Đúng hay sai?",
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
    return board("order", "", "Tell the story in order", "Kể lại theo thứ tự",
      `<ol class="built-list" aria-live="polite">${list.slice(0, orderAt).map((t) => `<li>${listen(t, "", "say")}</li>`).join("")}</ol>
       ${done ? `<p class="done-line">${ico("star")}<span>You told the story!${vi("Em kể xong truyện rồi!")}</span> ${btn("data-order-reset", "again", "Again", "Làm lại")}</p>`
         : `<div class="pool">${orderPool.filter((i) => i >= orderAt).map((i) => `<button type="button" class="strip${orderMiss === String(i) ? " is-miss" : ""}" data-order="${i}">${esc(nice(list[i]))}</button>`).join("")}</div>
            <p class="feedback" aria-live="polite">${orderMiss ? `Not that one yet.${vi("Chưa phải câu này.")}` : ""}</p>`}`, " data-ordering");
  }

  /* ---------- lesson 6: listening and and / or ---------- */
  let heardAt = 1;
  let listenMiss = "";
  function listening(N) {
    const done = heardAt > N.pics.length;
    return board("listening", "", `Listen: ${N.title}`, `Nghe: ${N.titleVi}`,
      `${how("Play the talk, then tap the pictures in the order you hear them.", "Nghe, rồi chạm vào các hình theo thứ tự nghe được.")}
       <p class="centre">${btn(`data-say="${esc(N.script.join(" "))}"`, "play", "Play", "Nghe", "go")}</p>
       <ol class="heard-pics">${N.pics.map((p) => {
         const n = p.at < heardAt ? p.at : 0;
         return `<li class="hp${n ? " is-done" : ""}${listenMiss === p.letter ? " is-miss" : ""}"><button type="button" data-hear="${p.letter}"${n ? " disabled" : ""}><img src="${p.image}" alt="${esc(p.label)}">
           <span class="hp-letter">${p.letter}</span><span class="hp-no">${n || ""}</span></button></li>`;
       }).join("")}</ol>
       <p class="feedback" aria-live="polite">${done ? `All five in order!${vi("Đúng cả năm hình!")}` : listenMiss ? `Listen again.${vi("Nghe lại nhé.")}` : ""}</p>
       ${done ? `<p class="centre">${btn("data-hear-reset", "again", "Again", "Làm lại")}</p>` : ""}
       <details class="script"><summary>Read the words <span lang="vi">Xem lời nghe</span></summary>${N.script.map((s) => listen(s, "", "say")).join("")}</details>${source(N)}`, " data-listening");
  }
  const joined = {};
  function writing(W) {
    return board("joins", "", W.title, W.titleVi,
      `${how(W.note, W.noteVi)}
       <ol class="join-list">${W.items.map((it, i) => {
         const ok = joined[i], full = `${it.a} ${it.answer} ${it.b}`;
         return `<li class="join${ok ? " is-done" : ""}" data-join-line="${i}"><p>${esc(nice(it.a))} <span class="gap">${ok ? esc(it.answer) : ""}</span> ${esc(nice(it.b))}</p>
           ${ok ? listen(full, "", "say") : `<div class="join-opts">${["and", "or"].map((o) => `<button type="button" data-join="${i}" data-o="${o}">${o}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, " data-joins");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div>${btn("data-check", "check", "Check", "Kiểm tra", "check")}`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer">${btn("data-check", "check", "Check", "Kiểm tra", "check")}</div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceAt = {};
  const practiceOf = (L) => K.questions({ lesson: L.id, shuffle: false });
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0, done = store.ticked("done");
    return board("practice", "practice", "Ranger test", "Thử tài kiểm lâm",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span> · <span>${list.filter((q) => done.has(q.id)).length} right <span lang="vi">câu đúng</span></span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`, ` data-practice-sheet="${esc(L.id)}"`);
  }
  function oops(o) {
    return board("oops", "", "Fix the broken sign", "Sửa biển bị sai",
      `<div class="oops-card"><p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ico("check")}${listen(o.right, "", "say")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1], nl = LESSONS[n + 1];
    const body = [
      L.story ? comic(L.story) : "",
      L.reading ? book(L.reading) : "",
      L.listening ? listening(L.listening) : "",
      vocab(L),
      L.signs ? signs(L) : "",
      L.song ? song(L.song) : "",
      L.sounds ? sounds(L) : "",
      L.chant ? chant(L.chant) : "",
      notices(L),
      L.writing ? writing(L.writing) : "",
      L.builder ? builder(L) : "",
      L.reading ? trueFalse(L.reading) + ordering(L.reading) : "",
      L.oops ? oops(L.oops) : "",
      practice(L),
    ].join("");
    return `<section class="lesson tone-${L.id}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="place-head"><div class="place-sign"><p class="place-name">${esc(L.place)}${vi(L.placeVi)}</p><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2>
        <p>${esc(nice(L.sub))}${vi(L.subVi)}</p><p class="place-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p></div>
        <img src="${L.stop}" alt=""></header>
      ${body}
      <p class="walk-on">${btn(`data-go="${next}"`, "next", nl ? `Walk to ${nl.place.replace(/^The/, "the")}` : "Start the clean-up", nl ? nl.placeVi : "Dọn công viên", "go")}</p>
    </section>`;
  }

  /* ---------- the clean-up (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const binned = () => store.ticked("binned");
  const cleanQ = () => POOL[store.get("cleanAt", 0) % POOL.length];
  const piece = (w, i, gone) => `<li class="trash${gone ? " is-gone" : ""}" style="--i:${i}">${gone ? `<span class="sr">Piece ${i + 1} is in the can</span>` : `<img src="assets/img/litter-piece.webp" alt="Litter"><span aria-hidden="true">${i + 1}</span>`}</li>`;
  const tally = () => `${esc(K.fill(COL.board, { n: binned().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: binned().size, total: ITEMS.length }))}`;
  const canList = () => [...binned()].map(Number).map((i) => `<li><img src="${ITEMS[i].image}" alt=""><span>${esc(nice(ITEMS[i].word))}</span></li>`).join("");
  function cleanup() {
    const f = binned(), full = f.size >= ITEMS.length;
    return `<div class="cleanup${full ? " is-clean" : ""}" id="cleanup">
      <div class="scene"><img class="scene-bg" src="${full ? U.final.stop : "assets/img/messy-park.webp"}" alt="${full ? "The clean park, full of flowers" : "The park with litter on the grass"}">
        ${full ? `<img class="badge" src="assets/img/badge.webp" alt="Ranger badge">` : `<ol class="litter">${ITEMS.map((w, i) => piece(w, i, f.has(String(i)))).join("")}</ol>`}</div>
      <div class="ranger-row"><img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">
        <div><p class="guide-say">${esc(nice(U.guide.hello))}</p><p class="clean-count" aria-live="polite">${tally()}</p></div></div>
      <ul class="in-can" aria-label="In the can">${canList()}</ul>
      ${full ? `<div class="clean-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p>${btn("data-clean-reset", "again", COL.again, COL.againVi)}</div>`
        : `<div class="q-card clean-q" data-flow="cleanup"><p class="how">${esc(COL.how)}</p>${question(cleanQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="place-head"><div class="place-sign"><h2 id="h-review">The big clean-up${vi("Tổng vệ sinh công viên")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div>
        <img src="${F.stop}" alt=""></header>
      ${board("clean-board", "", "Clean the park", "Dọn sạch công viên", cleanup())}
      ${board("recap", "", "One rule to take home from each place", "Mỗi nơi một điều mang về", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><img src="${LESSONS[i].stop}" alt=""><span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
    </section>`;
  }

  /* ---------- the question bank ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), all = K.questions({ shuffle: false }), list = all.filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">The question hut${vi("Tất cả câu hỏi")}</h2>
      <label>Place <span lang="vi">Nơi</span> <select id="bankFilter">${[["all", "The whole park"], ...LESSONS.map((L) => [L.id, `${L.place}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? all.length : all.filter((q) => q.lesson === v).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Park games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#86a92a", cool: C.accent4, good: C.accent2, bad: C.accent3, line: "#c9d8bd", wood: "#7a5533", sky: "#bfe0f5", display: '"Rowdies", cursive', read: "Signika, sans-serif" },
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
    /* on a narrow screen the signpost is a row: bring the open board into view without moving the page */
    const cur = $("#nav [aria-current]"), rail = $("#nav .post");
    if (cur && rail && cur.parentNode && cur.parentNode.parentNode === rail) rail.scrollLeft = cur.parentNode.offsetLeft - ((rail.clientWidth || 0) - cur.parentNode.offsetWidth) / 2;
    if (scroll) { $("#shell").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: a flip chart ---------- */
  const line = (src, sl = {}) => `<p class="f-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="flip tone-${esc(L.id || "1")}" data-dir="${v.dir || ""}">
      <header class="flip-top"><p>${esc(L.place || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="icon-btn" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <ol class="rings" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
      <article class="chart${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="chart-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="chart-text">${sl.top ? `<p class="f-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="f-pair"><span>${esc(nice(sl.pair[0]))}</span>${ico("arrow", "then")}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="f-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="f-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="f-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : btn('data-deck="reveal"', "eye", "Show the answer", "Xem đáp án")}</div>` : ""}
        ${!sl.hot && !(sl.ask && v.shown) ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="flip-nav">${btn(`data-deck="back"${v.first ? " disabled" : ""}`, "back", "Back", "Lùi")}
        ${btn('data-deck="say"', "listen", "Listen", "Nghe")}
        ${btn('data-deck="next"', "next", v.last ? "Done" : "Next", v.last ? "Xong" : "Tiếp", "go")}</nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Ranger’s flip chart" });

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
    if (kind === "cleanup") {
      if (ok) {
        const f = binned(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("binned", String(k)); msg = `${ico("check")} ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (binned().size >= ITEMS.length) { store.set("cleanAt", store.get("cleanAt", 0) + 1); $("#cleanup").outerHTML = cleanup(); return; }
          const li = document.querySelectorAll(".trash")[k];
          if (li) { li.classList.add("is-gone"); li.innerHTML = `<span class="sr">Piece ${k + 1} is in the can</span>`; }
          const cnt = $(".clean-count"); if (cnt) cnt.innerHTML = tally();
          const can = $(".in-can"); if (can) can.innerHTML = canList();
        }
      }
      store.set("cleanAt", store.get("cleanAt", 0) + 1);
      msg += ` ${btn("data-clean-next", "next", ok ? "Next question" : "Try another", "Câu tiếp", "go-on")}`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` ${btn(`data-practice="${esc(L.id)}"`, "next", at + 1 < n ? "Next question" : "Start again", at + 1 < n ? "Câu tiếp" : "Làm lại", "go-on")}`;
    }
    fb.innerHTML = msg;
  }
  function hear(el) {
    const key = el.dataset.word, li = el.closest(".spot");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const wrongTap = (t) => { t.dataset.state = "wrong"; t.disabled = true; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.turn != null) { pageAt = +d.turn; redraw("[data-book]", book(lessonWith("reading").reading)); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw(`[data-maker="${d.lesson}"]`, builder(K.lesson(d.lesson))); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; redraw(`[data-practice-sheet="${L.id}"]`, practice(L)); return; }
    if (d.cleanNext != null || d.cleanReset != null) { if (d.cleanReset != null) store.set("binned", []); redraw("#cleanup", cleanup()); return; }
    if (d.sign != null) {
      const i = +t.closest("[data-signcard]").dataset.signcard, L = lessonWith("signs"), s = L.signs[i];
      if ((d.sign === "1") === s.must) { signed[i] = true; autoSay(`You ${s.must ? "must" : "mustn’t"} ${s.text}.`); redraw("[data-signs]", signs(L)); }
      else wrongTap(t);
      return;
    }
    if (d.songPick != null) {
      const i = +t.closest("[data-song]").dataset.song, S = lessonWith("song").song, l = S.lines[i];
      if (d.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); redraw("[data-song-sheet]", song(S)); }
      else wrongTap(t);
      return;
    }
    if (d.spell) {
      const word = t.closest("[data-sound]").dataset.sound, L = lessonWith("sounds"), item = L.sounds.find((x) => x[3] === word);
      if (d.spell === item[2]) { sounded.add(word); autoSay(word); redraw("[data-sounds]", sounds(L)); }
      else wrongTap(t);
      return;
    }
    if (d.tf != null) { tfGiven[+d.tf] = d.v === "true"; redraw("[data-checks]", trueFalse(lessonWith("reading").reading)); return; }
    if (d.order != null) {
      if (+d.order === orderAt) { orderAt += 1; orderMiss = ""; } else orderMiss = d.order;
      redraw("[data-ordering]", ordering(lessonWith("reading").reading)); return;
    }
    if (d.orderReset != null) { orderAt = 0; orderMiss = ""; orderPool = null; redraw("[data-ordering]", ordering(lessonWith("reading").reading)); return; }
    if (d.hear) {
      const N = lessonWith("listening").listening, p = N.pics.find((x) => x.letter === d.hear);
      if (p.at === heardAt) { heardAt += 1; listenMiss = ""; } else listenMiss = d.hear;
      redraw("[data-listening]", listening(N)); return;
    }
    if (d.hearReset != null) { heardAt = 1; listenMiss = ""; redraw("[data-listening]", listening(lessonWith("listening").listening)); return; }
    if (d.join != null) {
      const W = lessonWith("writing").writing, i = +d.join;
      if (d.o === W.items[i].answer) { joined[i] = true; autoSay(`${W.items[i].a} ${W.items[i].answer} ${W.items[i].b}`); redraw("[data-joins]", writing(W)); }
      else wrongTap(t);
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
