/* Morning Gazette: this unit's own design.
   A children's newspaper. The child joins Mom's newsroom as a young reporter: every lesson is one page of the
   Morning Gazette, listed in a contents column pinned to the left edge (a strip along the top on phones). Words are
   press cards that get a yellow highlighter swipe once heard, grammar is set as a two-column news report, each story
   picture carries a GOOD NEWS or BAD NEWS headline, and in the big review every right answer prints one more column on
   the front page. Nothing here is drawn in code: every picture and icon is a file in assets/img/ with a prompt in
   ART-PROMPTS.md. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const img = (name) => `assets/img/${name}.webp`;
  const ic = (name, cls = "") => `<img class="ic${cls ? ` ${cls}` : ""}" src="assets/img/icon-${name}.webp" alt="">`;
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["sun", "red", "sky", "blue", "sun", "red"];
  const ink = (i) => INKS[i % INKS.length];
  /* which story pictures carry good news and which bad news (the headline over each picture) */
  const NEWS = ["good", "good", "bad", "good", "good", "good"];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("speak")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+→\s+/).map((part) => part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`)
    .join('<span class="plus">+</span>')).join(ic("arrow", "then"))}</p>`;
  /* every block is a news column with a kicker (small label) and a headline */
  const column = (cls, land, kicker, title, titleVi, body, extra = "") => `<section class="col ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
    <p class="kicker">${esc(kicker)}</p><h3 class="col-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (o) => (o.source ? `<p class="source">${esc(o.source)}${vi(o.sourceVi)}</p>` : "");

  /* ---------- landing: the masthead over the newsroom picture ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="masthead">
        <p class="mast-top"><span>Today’s edition</span><span>${esc(U.meta.course)}</span><span>Good news, bad news</span></p>
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="lesson-1">${ic("paper")}<span>${esc(H.start)} <span lang="vi">Mở tờ báo</span></span></button>
      </div>`;
  }

  /* ---------- contents column (menu) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const row = (view, pic, num, label, labelVi, full = false) => `<li><button type="button" class="contents-row${full ? " is-full" : ""}" data-go="${view}"${current === view ? ' aria-current="page"' : ""}>
      <span class="contents-no">${esc(num)}</span><img src="${img(pic)}" alt=""><span class="contents-name">${esc(nice(label))}${vi(labelVi)}</span>${full ? ic("check", "contents-done") : ""}</button></li>`;
    return `<p class="contents-h">Inside today <span lang="vi">Trong số này</span></p>
      <ol class="contents">${LESSONS.map((L) => row(`lesson-${L.id}`, `page-${L.id}`, `P${L.id}`, L.title, `Trang ${L.id}`, heardIn(L) >= L.words.length)).join("")}
      ${row("review", "page-front", "P1+", "Front page", "Trang nhất")}${row("bank", "page-puzzles", "Q", "Puzzle corner", "Góc câu hỏi")}${row("games", "page-fun", "G", "Fun page", "Trò chơi")}</ol>`;
  }

  /* ---------- the press cards (words) ---------- */
  function card(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="press${heard ? " is-heard" : ""}">
      <button type="button" class="press-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="press-tag">PRESS</span>
        <span class="press-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="press-word"><mark>${esc(nice(w.word))}</mark></span><span class="press-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? listen(w.model, w.modelVi, "say press-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return column("cards", "vocab", "Words", "Press cards", "Thẻ phóng viên",
      `${how("Tap a card to hear the word. A heard word gets a yellow highlight.", "Chạm vào thẻ để nghe. Từ đã nghe được tô vàng.")}
       <p class="count" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} highlighted <span lang="vi">từ đã tô</span></p>
       <ul class="presses" style="--cols:${L.cols || 3}">${L.words.map((w) => card(w, L)).join("")}</ul>`);
  }

  /* ---------- grammar: a news report, one numbered item per step ---------- */
  function report(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return column("report", "grammar", talk ? "Useful language" : "Grammar", G.title || "Grammar", G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="report-steps">${G.steps.map((s, i) => `<li class="report-step i-${ink(i)}">
          <p class="report-no">${i + 1}</p>
          <div class="report-text"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="report-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
            ${s.arrows ? `<ol class="arrows">${s.arrows.map(([a, b, why], j) => `<li><span class="a-n">${j + 1}</span><span class="a-from">${esc(nice(a))}</span>${ic("arrow")}<span class="a-to">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : ""}
            <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${ic("play")}<span>Watch it step by step <span lang="vi">Xem từng bước</span></span></button></div>
          <div class="report-pics">${(s.images || [s.image]).filter(Boolean).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the newsflash maker (builder): long action, then the short action that broke in ---------- */
  const picks = {};
  function newsflash(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const flash = B.pickers[1].options[p[1]] || {};
    return column("flash", "", "Newsflash", "Make a newsflash", "Làm bản tin nhanh",
      `${how(B.how, B.howVi)}
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="flash-out"><div class="flash-pics"><figure class="is-long"><img src="${r.image}" alt=""><figcaption>long action <span lang="vi">việc đang diễn ra</span></figcaption></figure>
         <figure class="is-short"><img src="${flash.image || r.image}" alt=""><figcaption>short action <span lang="vi">việc xen vào</span></figcaption></figure></div>
         <div class="flash-lines">${[[r.q, r.qVi, B.askLabel], [r.a, r.aVi, B.answerLabel]].filter(([s]) => s).map(([s, v, lab]) => `<button type="button" class="flash-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="flash-lab">${esc(lab)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the book's parts ---------- */
  function storyBlock(st) {
    return column("story", "story", "Story · page 120", st.title, st.titleVi,
      `${how("Read the story. Is it good news or bad news? Tap a line to hear it.", "Đọc truyện. Đó là tin vui hay tin buồn? Chạm vào câu để nghe.")}
       <ol class="photos">${st.panels.map((p, i) => `<li class="photo is-${NEWS[i] || "good"}"><figure>
        <p class="photo-head">${NEWS[i] === "bad" ? "BAD NEWS" : "GOOD NEWS"} <span lang="vi">${NEWS[i] === "bad" ? "Tin buồn" : "Tin vui"}</span></p>
        <img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="photo-no">${i + 1}</span><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${st.source ? source(st) : `<p class="source">We wrote this story for the review; the book’s own story is on Student Book page 120. <span lang="vi">Truyện này được viết riêng cho trang ôn tập.</span></p>`}`);
  }
  function song(S) {
    const done = store.get("song", {}), choices = ["there", "they’re", "their"];
    return column("song", "", `Song · page ${S.page}`, S.title, S.titleVi,
      `<p class="note">${esc(S.note)}${vi(S.noteVi)}</p>
       <p class="listen-for">Listen for <span lang="vi">Nghe các từ</span> ${S.listenFor.map((t) => `<mark>${esc(nice(t))}</mark>`).join(" ")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const full = l.line.replace("___", l.answer), ok = done[i], cap = /^___/.test(l.line);
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}${vi(l.vi)}</p>
           <div class="song-opts">${ok ? listen(full, "", "say") : choices.map((o) => { const t = cap ? o[0].toUpperCase() + o.slice(1) : o; return `<button type="button" data-song-pick="${esc(t)}">${esc(t)}</button>`; }).join("")}</div></li>`;
       }).join("")}</ol>${source(S)}`);
  }
  function twins(L) {
    const done = store.get("twins", {}), byWord = Object.fromEntries(L.words.map((w) => [w.word, w]));
    const items = L.pairs.flatMap((pair) => pair.map((word) => ({ word, pair })));
    return column("twins", "", "Sounds", "Which spelling?", "Viết thế nào?",
      `${how("Look at the picture and hear the word. Tap the right spelling.", "Nhìn tranh và nghe từ. Chạm vào cách viết đúng.")}
       <ol class="twin-list">${items.map((it, i) => { const w = byWord[it.word], ok = done[i];
         return `<li class="twin${ok ? " is-done" : ""}" data-twin="${i}"><img src="${w.image}" alt="">
           <button type="button" class="twin-hear" data-say="${esc(K.plain(w.model))}">${ic("speak")}<span>Hear <span lang="vi">Nghe</span></span></button>
           <div class="twin-opts">${ok ? `<p class="twin-word">${esc(w.word)}${vi(w.vi)}</p>` : it.pair.map((o) => `<button type="button" data-twin-pick="${esc(o)}" data-twin-right="${esc(it.word)}">${esc(o)}</button>`).join("")}</div></li>`; }).join("")}</ol>`, " data-twins");
  }
  function chant(T) {
    const set = new Set(T.words), found = store.ticked("homo");
    const clean = (t) => t.toLowerCase().replace(/[^a-z]/g, "");
    const total = T.lines.reduce((n, [en]) => n + en.split(" ").filter((t) => set.has(clean(t))).length, 0);
    return column("chant", "", "Chant", T.title, T.titleVi,
      `${how("Say the chant. Tap every sound-twin word.", "Đọc bài chant. Chạm vào mọi từ đồng âm.")}
       <div class="chant-card"><img src="${T.image}" alt="" loading="lazy"><ol>${T.lines.map(([en, v], i) => `<li><p>${en.split(" ").map((t, j) => {
         const id = `${i}-${j}`, hit = set.has(clean(t));
         return `<button type="button" class="cw${found.has(id) && hit ? " is-hit" : ""}" data-homo="${id}" data-has="${hit ? 1 : 0}">${esc(t)}</button>`; }).join(" ")}</p>${listen(en, v, "say say-small")}</li>`).join("")}</ol></div>
       <p class="count" aria-live="polite"><b data-homo-count>${found.size}</b> of ${total} sound twins found <span lang="vi">từ đồng âm đã tìm thấy</span></p>${source(T)}`);
  }
  function reading(R) {
    const guessed = store.get("guess", {}), ordered = store.get("order", []), left = R.order.map((t, i) => [t, i]).filter(([, i]) => !ordered.includes(i));
    return column("tale", "", "Reading · page 124", R.title, R.titleVi,
      `<h4>Before you read${vi("Trước khi đọc")}</h4>${how("What will the fisherman and his wife wish for? Tap your guesses.", "Bác ngư dân và vợ sẽ ước gì? Chạm vào điều em đoán.")}
       <ul class="guesses">${R.guesses.map(([pic, en], i) => `<li><button type="button" class="guess${guessed[i] ? " is-on" : ""}" data-guess="${i}" aria-pressed="${!!guessed[i]}"><img src="${img(pic)}" alt=""><span>${esc(en)}</span></button></li>`).join("")}</ul>
       <ol class="tale-parts">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="check-guess">${R.guesses.map(([, en, yes], i) => (guessed[i] ? `<span class="${yes ? "is-yes" : "is-no"}">${yes ? ic("check") : ic("cross")}${esc(en)}</span>` : "")).join("")}</p>
       <h4>What happened first?${vi("Chuyện gì xảy ra trước?")}</h4>${how("Tap the four events in order.", "Chạm vào bốn sự việc theo đúng thứ tự.")}
       <ol class="order-done">${ordered.map((i, n) => `<li><b>${n + 1}</b>${esc(nice(R.order[i]))}</li>`).join("")}</ol>
       ${left.length ? `<div class="order-left">${K.shuffle(left).map(([t, i]) => `<button type="button" data-order="${i}">${esc(nice(t))}</button>`).join("")}</div>`
         : `<p class="how">${ic("check")} Well done! <span lang="vi">Giỏi lắm!</span> <button type="button" class="go-on" data-order-reset>Again <span lang="vi">Làm lại</span></button></p>`}
       ${source(R)}`, " data-tale");
  }
  function listening(N) {
    const done = store.get("wishes", {});
    return column("radio", "", "Listening · page 125", N.title, N.titleVi,
      `<div class="radio-top"><img src="${N.image}" alt="" loading="lazy"><div>
         <button type="button" class="play-all" data-say="${esc(K.plain(N.lines.map((l) => l[1]).join(" ")))}">${ic("play")}<span>Play the family’s talk <span lang="vi">Nghe cả nhà nói</span></span></button>
         <p class="note">${esc(N.note)}${vi(N.noteVi)}</p></div></div>
       <ol class="wish-list">${N.wishes.map(([who, right, line, lineVi, opts], i) => { const ok = done[i];
         return `<li class="wish-row${ok ? " is-done" : ""}" data-wish="${i}"><p class="wish-who">${esc(who)}</p>
           <div class="wish-opts">${ok ? `<img src="${img(right)}" alt="">${listen(line, lineVi)}` : opts.map((o) => `<button type="button" data-wish-pick="${o}" aria-label="${esc(o.replace("wish-", ""))}"><img src="${img(o)}" alt=""></button>`).join("")}</div></li>`; }).join("")}</ol>
       <details><summary>Read what they say <span lang="vi">Đọc lời thoại</span></summary>${N.lines.map(([who, en]) => `<p class="script"><b>${esc(who)}:</b> ${esc(nice(en))}</p>`).join("")}</details>${source(N)}`, " data-radio");
  }
  let ending = 0;
  const markOrder = {};
  function writing(W) {
    const done = store.get("marks", {}), E = W.endings[ending], R = K.lesson("5").reading;
    return column("writing", "", "Writing · page 125", W.title, W.titleVi,
      `<h4>Speech marks${vi("Dấu ngoặc kép")}</h4>${how("Which one has the right speech marks? Tap it.", "Câu nào đặt dấu ngoặc kép đúng? Chạm vào câu đó.")}
       <ol class="marks">${W.items.map((opts, i) => { const shown = markOrder[i] || (markOrder[i] = K.shuffle([...opts]));
         return `<li class="${done[i] ? "is-done" : ""}" data-mark="${i}">${done[i] ? listen(opts[0], "", "say")
         : shown.map((o) => `<button type="button" data-mark-pick="${esc(o)}">${esc(o)}</button>`).join("")}</li>`; }).join("")}</ol>
       <h4>Write an ending for “Three Wishes”${vi("Viết đoạn kết cho truyện “Ba điều ước”")}</h4>${how("Choose an ending and read it. Then write your own ending in your notebook.", "Chọn một đoạn kết và đọc. Sau đó tự viết đoạn kết của em vào vở.")}
       <div class="pick-opts">${W.endings.map(([en], j) => `<button type="button" class="pick" data-ending="${j}" aria-pressed="${ending === j}"><span>${esc(nice(en))}</span></button>`).join("")}</div>
       <div class="ending-out"><img src="${img(E[2])}" alt=""><div><p>${esc(nice(R.paras[R.paras.length - 2].en))}</p><p class="ending-new">${esc(nice(E[0]))}${vi(E[1])}</p>${listen(E[0], "", "say")}
         <p class="ending-own">Your ending: “______,” said ______. <span lang="vi">Đoạn kết của em</span></p></div></div>`, " data-writing");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>${ic("check")}<span>Check <span lang="vi">Kiểm tra</span></span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>${ic("check")}<span>Check <span lang="vi">Kiểm tra</span></span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return column("quiz", "practice", "Quiz", "Reporter’s quiz", "Câu đố phóng viên",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="clip" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  const oops = (o) => column("oops", "", "Correction", o.wrong ? "Watch out" : "Remember", o.wrong ? "Cẩn thận" : "Ghi nhớ",
    `<div class="oops-card">${o.wrong ? `<p class="oops-wrong">${ic("cross")}<s>${esc(nice(o.wrong))}</s></p>` : ""}<p class="oops-right">${ic("check")}${listen(o.right, o.rightVi || "", "say")}</p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<article class="lesson i-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><div class="head-text"><p class="head-folio">Page ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Trang ${esc(L.id)} · Sách trang ${esc(L.page)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="head-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        <img class="head-pic" src="${img(`page-${L.id}`)}" alt=""></header>
      <div class="columns">
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}
      ${vocab(L)}${L.pairs ? twins(L) : ""}${L.chant ? chant(L.chant) : ""}${L.song ? song(L.song) : ""}
      ${report(L)}${L.builder ? newsflash(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next"><button type="button" class="go" data-go="${next}">${ic("next")}<span>${next === "review" ? "Print the front page" : `Turn to page ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "In trang nhất" : `Sang trang ${LESSONS[n + 1].id}`}</span></span></button></p>
    </article>`;
  }

  /* ---------- the front page (big review): each right answer prints a column ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const printed = () => store.ticked("printed");
  const pressQ = () => POOL[store.get("pressAt", 0) % POOL.length];
  const countText = (n) => `${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}`;
  const slot = (w) => `<li class="slot is-in"><img src="${w.image}" alt="${esc(nice(w.word))}"><span>${esc(nice(w.word))}</span></li>`;
  function frontPage() {
    const f = printed(), full = f.size >= ITEMS.length;
    return `<div class="front${full ? " is-full" : ""}" id="front">
      <div class="sheet"><p class="sheet-mast">${esc(U.meta.title)}</p><img class="sheet-bg" src="${U.final.stop}" alt="The front page of the Morning Gazette">
        <ol class="slots">${ITEMS.map((w, i) => (f.has(String(i)) ? slot(w) : `<li class="slot"><span class="sr">Column ${i + 1}, not printed yet</span></li>`)).join("")}</ol>
        ${full ? `<img class="hot" src="${img("hot-off-press")}" alt="Hot off the press">` : ""}</div>
      <p class="count" aria-live="polite">${countText(f.size)}</p>
      ${full ? `<div class="done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="go" data-press-reset>${ic("replay")}<span>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></span></button></div>`
        : `<div class="clip" data-flow="press">${how(COL.how, "Trả lời câu hỏi. Đúng thì in thêm một cột trên trang nhất.")}${question(pressQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<article class="review" data-pea="review" aria-labelledby="h-review">
      <header class="head"><div class="head-text"><p class="head-folio">The big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The front page${vi("Trang nhất")}</h2><p class="head-sub">${esc(F.intro)}${vi(F.introVi)}</p></div>
        <img class="head-pic" src="${img("page-front")}" alt=""></header>
      <div class="guide-row"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}"><p>${esc(U.guide.hello)}${vi(U.guide.helloVi)}</p></div>
      <div class="columns">
      ${column("press-box", "", "The printing press", "Print the front page", "In trang nhất", frontPage())}
      ${column("recap", "", "Headlines", "One line from every page", "Mỗi trang một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card i-${ink(i)}"><h4>${i + 1}. ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="col again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
      </div>
    </article>`;
  }

  /* ---------- puzzle corner (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Puzzle corner${vi("Góc câu hỏi")}</h2>
      <label>Page <span lang="vi">Trang</span> <select id="bankFilter">${[["all", "All pages"], ...LESSONS.map((L) => [L.id, `Page ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="clip">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Fun page${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }

  /* ---------- the shared games wear this unit's pictures ---------- */
  /* games.js draws its own marks as characters; each is swapped for a picture file of this unit */
  const SWAP = { "⚑": "icon-flag", "✓": "icon-check", "★": "icon-star", "←": "icon-back", "🦁": "team-1", "🐉": "team-2", "🦅": "team-3", "🐺": "team-4", "🦄": "team-5", "🐢": "team-6" };
  const MARK = new RegExp(Object.keys(SWAP).join("|"), "u");
  const ART = { "knight-player": "runner-1", "knight-rival": "runner-2", "castle-goal": "goal" };
  function dress(root) {
    root.querySelectorAll("img").forEach((el) => {
      const hit = Object.keys(ART).find((k) => (el.getAttribute("src") || "").includes(k));
      if (hit) el.setAttribute("src", img(ART[hit]));
    });
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [];
    while (walk.nextNode()) if (MARK.test(walk.currentNode.nodeValue)) found.push(walk.currentNode);
    found.forEach((node) => {
      if (node.parentNode.tagName === "OPTION") return;
      const frag = document.createDocumentFragment();
      node.nodeValue.split(new RegExp(`(${MARK.source})`, "u")).forEach((part) => {
        if (!part) return;
        if (!SWAP[part]) { frag.appendChild(document.createTextNode(part)); return; }
        const el = document.createElement("img"); el.className = "ic"; el.alt = ""; el.src = img(SWAP[part]); frag.appendChild(el);
      });
      node.parentNode.replaceChild(frag, node);
    });
  }
  let watcher = null;
  function mountGames() {
    const host = $("#gamesHost");
    if (!host) return;
    const covers = {};
    ["match", "fill", "trail", "joust"].forEach((g) => { covers[g] = `<img src="${img(`game-${g}`)}" alt="">`; });
    K.games.mount(host, { covers, colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99a00", cool: C.accent4, good: "#2f7d4f", bad: C.accent2, display: "Bevan", read: "Manrope" } });
    if (typeof MutationObserver === "undefined" || typeof document.createTreeWalker !== "function") return;
    if (watcher) watcher.disconnect();
    watcher = new MutationObserver(() => { watcher.disconnect(); dress(host); watcher.observe(host, { childList: true, subtree: true }); });
    dress(host);
    watcher.observe(host, { childList: true, subtree: true });
  }

  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") mountGames();
    /* on phones the contents is a strip: bring the open page into view along it, never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .contents"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number" && rail.scrollWidth > rail.clientWidth) rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (li.offsetWidth || 0)) / 2;
    if (scroll) { $("#page").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the grammar slides: a news bulletin sheet, one small idea at a time ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="bulletin i-${ink(Math.max(0, LESSONS.indexOf(L)))}">
      <header class="bulletin-top"><p>${ic("paper")}<span>Page ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</span></p><button type="button" class="bulletin-x" data-deck="close" aria-label="Close">${ic("close")}</button></header>
      <article class="bulletin-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="bulletin-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="bulletin-text">${sl.top ? `<p class="bulletin-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ic("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${sl.vi && !sl.hot && !(sl.ask && v.shown) ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="bulletin-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" data-deck="say">${ic("speak")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="bulletin-next" data-deck="next"><span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span>${ic(v.last ? "check" : "next")}</button></nav>
      <ol class="ticker" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "News report" });

  /* ---------- answering ---------- */
  const autoSay = (text) => { if (store.get("auto", false)) K.say(text); };
  function given(q, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = q.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = q.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(card, el) {
    if (!card || card.dataset.done) return;
    const q = byId[card.dataset.q], fb = card.querySelector(".feedback"), g = given(card, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(card.dataset.tries || 0) + 1;
    card.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    card.dataset.done = ok ? "right" : "shown";
    card.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = card.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `${ic("check")} Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "press") {
      if (ok) {
        const f = printed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("printed", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (printed().size >= ITEMS.length) { $("#front").outerHTML = frontPage(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) li.outerHTML = slot(ITEMS[k]).replace("is-in", "is-in just-in");
          const cnt = $("#front .count"); if (cnt) cnt.innerHTML = countText(printed().size);
        }
      }
      store.set("pressAt", store.get("pressAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-press-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".press");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redo = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = newsflash(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const q = t.closest(".q"); if (q.dataset.done) return; (t.parentNode.classList.contains("built") ? q.querySelector(".tiles") : q.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".col").outerHTML = practice(L); return; }
    if (d.pressNext != null || d.pressReset != null) { if (d.pressReset != null) { store.set("printed", []); store.set("pressAt", 0); } $("#front").outerHTML = frontPage(); return; }
    if (d.homo != null) {
      if (d.has === "1") { store.tick("homo", d.homo); t.classList.add("is-hit"); const n = $("[data-homo-count]"); if (n) n.textContent = store.ticked("homo").size; }
      else t.classList.add("is-not");
      K.say(K.plain(t.textContent)); return;
    }
    if (d.twinPick != null) {
      const i = +t.closest("[data-twin]").dataset.twin;
      if (d.twinPick === d.twinRight) { const done = store.get("twins", {}); done[i] = true; store.set("twins", done); autoSay(d.twinRight); redo("[data-twins]", twins(K.lesson("4"))); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.songPick != null) {
      const i = +t.closest("[data-song]").dataset.song, S = K.lesson("3").song, l = S.lines[i];
      if (K.norm(d.songPick) === K.norm(l.answer)) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.guess != null) { const g = store.get("guess", {}); g[d.guess] = !g[d.guess]; store.set("guess", g); redo("[data-tale]", reading(K.lesson("5").reading)); return; }
    if (d.order != null) {
      const R = K.lesson("5").reading, done = store.get("order", []);
      if (+d.order === done.length) { done.push(+d.order); store.set("order", done); autoSay(K.plain(R.order[+d.order])); redo("[data-tale]", reading(R)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.orderReset != null) { store.set("order", []); redo("[data-tale]", reading(K.lesson("5").reading)); return; }
    if (d.wishPick != null) {
      const i = +t.closest("[data-wish]").dataset.wish, N = K.lesson("6").listening;
      if (d.wishPick === N.wishes[i][1]) { const done = store.get("wishes", {}); done[i] = true; store.set("wishes", done); autoSay(K.plain(N.wishes[i][2])); redo("[data-radio]", listening(N)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.markPick != null) {
      const i = +t.closest("[data-mark]").dataset.mark, right = K.lesson("6").writing.items[i][0];
      if (d.markPick === right) { const done = store.get("marks", {}); done[i] = true; store.set("marks", done); autoSay(K.plain(right)); redo("[data-writing]", writing(K.lesson("6").writing)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.ending != null) { ending = +d.ending; redo("[data-writing]", writing(K.lesson("6").writing)); }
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
