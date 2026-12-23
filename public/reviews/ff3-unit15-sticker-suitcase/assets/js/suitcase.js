/* Sticker Suitcase: this unit's own design.
   A leather suitcase covered in travel stickers: the lesson menu is a luggage strap of round stickers at the bottom,
   words are die-cut stickers that get a stamp once heard, grammar is a ring-bound packing list, and in the big review
   each right answer slaps another sticker onto the closed suitcase. Nothing here is drawn in code: every picture and icon is a file
   in assets/img/ with a prompt in ART-PROMPTS.md.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const img = (name) => `assets/img/${name}.webp`;
  const ic = (name, cls = "") => `<img class="ic${cls ? ` ${cls}` : ""}" src="assets/img/icon-${name}.webp" alt="">`;
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["sun", "sea", "mint", "violet", "sun", "sea"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("speak")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+→\s+/).map((part) => part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`)
    .join('<span class="plus">+</span>')).join(ic("arrow", "then"))}</p>`;
  const box = (cls, land, title, titleVi, body, extra = "") => `<section class="box ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="box-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;
  const source = (o) => (o.source ? `<p class="source">${esc(o.source)}${vi(o.sourceVi)}</p>` : "");

  /* ---------- landing: the luggage tag ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-tag">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="lesson-1">${ic("suitcase")}<span>${esc(H.start)} <span lang="vi">Bắt đầu xếp đồ</span></span></button>
      </div>`;
  }

  /* ---------- the luggage strap (menu) ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const tab = (view, pic, label, labelVi, full = false) => `<li><button type="button" class="tab${full ? " is-full" : ""}" data-go="${view}"${current === view ? ' aria-current="page"' : ""}>
      <span class="tab-pic"><img src="${img(pic)}" alt="">${full ? ic("check", "tab-done") : ""}</span><span class="tab-name">${esc(label)}${vi(labelVi)}</span></button></li>`;
    return `<ol class="strap">${LESSONS.map((L) => tab(`lesson-${L.id}`, `sticker-${L.id}`, `Lesson ${L.id}`, `Bài ${L.id}`, heardIn(L) >= L.words.length)).join("")}
      ${tab("review", "sticker-review", "Suitcase", "Va li")}${tab("bank", "sticker-quiz", "Check-in", "Câu hỏi")}${tab("games", "sticker-games", "Games", "Trò chơi")}</ol>`;
  }

  /* ---------- the word stickers ---------- */
  function sticker(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="stick h-${hue(i)}${heard ? " is-heard" : ""}">
      <button type="button" class="stick-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="stick-pic"><img src="${w.image}" alt="" loading="lazy">${ic("stamp", "stamp")}</span>
        <span class="stick-word">${ic("speak")}${esc(nice(w.word))}</span><span class="stick-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? listen(w.model, w.modelVi, "say stick-line") : ""}
    </li>`;
  }
  function vocab(L) {
    return box("album", "vocab", "Stickers to collect", "Nhãn dán cần sưu tầm",
      `${how("Tap a sticker to hear the word. A heard sticker gets a stamp.", "Chạm vào nhãn để nghe. Nhãn đã nghe sẽ được đóng dấu.")}
       <p class="count" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stamped <span lang="vi">nhãn đã đóng dấu</span></p>
       <ul class="sticks" style="--cols:${L.cols || 3}">${L.words.map((w, i) => sticker(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: the packing list ---------- */
  function lists(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return box("lists", "grammar", G.title || "Grammar", G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="list-pages">${G.steps.map((s, i) => `<li class="list-page h-${hue(i)}">
          <div class="list-head">${ic("list")}<b>${i + 1}</b></div>
          <div class="list-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="list-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
            ${s.arrows ? `<ol class="arrows">${s.arrows.map(([a, b, why], j) => `<li><span class="a-n">${j + 1}</span><span class="a-from">${esc(nice(a))}</span>${ic("arrow")}<span class="a-to">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : ""}
            <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${ic("play")}<span>Watch it step by step <span lang="vi">Xem từng bước</span></span></button></div>
          <div class="list-pics">${(s.images || [s.image]).filter(Boolean).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the plan maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers[0].options[p[0]] || {}).image || L.stop;
    return box("maker", "", "Make a plan", "Lập kế hoạch",
      `${how(B.how, B.howVi)}
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${ic("speak")}<span>${blocks(s)}${vi(v)}</span></button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the book's parts ---------- */
  function storyBlock(st) {
    return box("story", "story", st.title, st.titleVi,
      `<ol class="postcards">${st.panels.map((p, i) => `<li class="postcard"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="post-no">${i + 1}</span><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return box("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `${how("Choose the word for each line, then sing it.", "Chọn từ cho mỗi dòng rồi hát theo.")}
       <p class="note">${esc(S.note)}${vi(S.noteVi)}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}${vi(l.vi)}</p>
           <div class="song-opts">${ok ? listen(full, "", "say") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol>${source(S)}`);
  }
  const bagOpen = new Set();
  function bags(L) {
    return box("bags", "", "Whose suitcase?", "Va li của ai?",
      `${how("Say what each child is going to take, then open the suitcase to check.", "Nói xem mỗi bạn sẽ mang gì, rồi mở va li để kiểm tra.")}
       <ol class="bag-row">${L.bags.map((b, i) => { const open = bagOpen.has(i), line = `${b.name}’s going to take ${b.say}.`; return `<li class="bag">
         <img src="${open ? b.image : b.child}" alt="${esc(b.name)}">
         <p class="bag-q">What’s ${esc(b.name)} going to take?${vi(`${b.name} sẽ mang gì?`)}</p>
         ${open ? listen(line, `${b.name} sẽ mang ${b.vi}.`) : `<button type="button" class="open-bag" data-bag="${i}">${ic("suitcase")}<span>Open the suitcase <span lang="vi">Mở va li</span></span></button>`}</li>`; }).join("")}</ol>`, " data-bags");
  }
  function chant(T) {
    const set = new Set(T.words), found = store.ticked("oo");
    const total = T.lines.reduce((n, [en]) => n + en.split(" ").filter((t) => set.has(t.toLowerCase().replace(/[^a-z]/g, ""))).length, 0);
    return box("chant", "", `Chant: ${T.title}`, T.titleVi,
      `${how("Say the chant. Tap every word with oo.", "Đọc bài chant. Chạm vào mọi từ có oo.")}
       <div class="chant-card"><img src="${T.image}" alt="" loading="lazy"><ol>${T.lines.map(([en, v], i) => `<li><p>${en.split(" ").map((t, j) => {
         const id = `${i}-${j}`, oo = set.has(t.toLowerCase().replace(/[^a-z]/g, ""));
         return `<button type="button" class="cw${found.has(id) && oo ? " is-oo" : ""}" data-oo="${id}" data-has="${oo ? 1 : 0}">${esc(t)}</button>`; }).join(" ")}</p>${listen(en, v, "say say-small")}</li>`).join("")}</ol></div>
       <p class="count" aria-live="polite"><b data-oo-count>${found.size}</b> of ${total} oo words found <span lang="vi">từ có oo đã tìm thấy</span></p>${source(T)}`);
  }
  function reading(R) {
    return box("mail", "", R.title, R.titleVi,
      `${how("Read the email. Tap a part to hear it.", "Đọc thư. Chạm vào từng đoạn để nghe.")}
       <div class="letter"><p class="letter-head">${ic("mail")}<span>To: ${esc(R.to)} · From: ${esc(R.from)}</span></p>
         <ol>${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol></div>${source(R)}`);
  }
  function listening(N) {
    const done = store.get("week", {}), week = K.lesson("6").week;
    return box("radio", "", N.title, N.titleVi,
      `${how("Listen first. Then choose what Harry is going to do each day.", "Nghe trước. Rồi chọn việc Harry sẽ làm mỗi ngày.")}
       <div class="radio-top"><img src="${N.image}" alt="Harry" loading="lazy"><div>
         <button type="button" class="play-all" data-say="${esc(K.plain(N.lines.map((l) => l[1]).join(" ")))}">${ic("play")}<span>Play Harry’s talk <span lang="vi">Nghe đoạn nói chuyện</span></span></button>
         <p class="note">${esc(N.note)}${vi(N.noteVi)}</p></div></div>
       <ol class="planner">${week.map(([day, dayVi, right], i) => { const ok = done[i];
         const opts = ok ? [right] : K.shuffle([right, ...K.sample(week.map((w) => w[2]).filter((x) => x !== right), 2)]);
         return `<li class="day${ok ? " is-done" : ""}" data-day="${i}"><p>${esc(day)}${vi(dayVi)}</p>
           <div>${opts.map((o) => { const word = K.lesson("6").words.find((w) => w.image === img(o)).word; return `<button type="button" data-day-pick="${o}"${ok ? " disabled" : ""}><img src="${img(o)}" alt=""><span>${esc(word)}</span></button>`; }).join("")}</div></li>`; }).join("")}</ol>
       <details><summary>Read what they say <span lang="vi">Đọc lời thoại</span></summary>${N.lines.map(([who, en]) => `<p class="script"><b>${esc(who)}:</b> ${esc(nice(en))}</p>`).join("")}</details>${source(N)}`, " data-radio");
  }
  function speaking(L) {
    return box("speak", "", "Your week", "Tuần của em",
      `${how("Ask and answer with a friend.", "Hỏi và trả lời với bạn.")}
       <div class="talk">${listen("What are you going to do on Monday?", "Thứ Hai bạn định làm gì?")}${listen("I’m going to visit the zoo.", "Mình sẽ đi sở thú.")}</div>
       <ul class="idea-row">${L.week.map(([day, , pic]) => `<li><img src="${img(pic)}" alt=""><span>${esc(day)}</span></li>`).join("")}</ul>`);
  }
  const mail = { start: 0, opener: 0, plan: 0, end: 0 };
  function writing(W) {
    const done = store.get("startend", {});
    const pick = (key, label, labelVi, list) => `<div class="pick-row" role="group" aria-label="${label}"><p class="pick-label">${label}${vi(labelVi)}</p><div class="pick-opts">${list.map((t, j) =>
      `<button type="button" class="pick" data-mail="${key}" data-opt="${j}" aria-pressed="${mail[key] === j}"><span>${esc(nice(t))}</span></button>`).join("")}</div></div>`;
    const text = [W.starts[mail.start], W.openers[mail.opener], W.plans[mail.plan][0], W.ends[mail.end]];
    return box("writing", "", W.title, W.titleVi,
      `${how("Does it go at the start or at the end? Tap S or E.", "Câu này ở đầu hay cuối thư? Chạm S hoặc E.")}
       <ol class="se-list">${W.items.map(([t, a], i) => `<li class="${done[i] ? "is-done" : ""}" data-se="${i}"><span>${esc(t)}</span>
         <span class="se-btns">${["S", "E"].map((x) => `<button type="button" data-se-pick="${x}" aria-label="${x === "S" ? "Start" : "End"}"${done[i] ? " disabled" : ""}${done[i] && x === a ? ' data-state="right"' : ""}>${x}</button>`).join("")}</span></li>`).join("")}</ol>
       <h4>Write your email${vi("Viết thư của em")}</h4>
       ${pick("start", "Start", "Lời chào", W.starts)}${pick("opener", "Say hello", "Hỏi thăm", W.openers)}${pick("plan", "Your plan", "Kế hoạch", W.plans.map((p) => p[0]))}${pick("end", "End", "Kết thúc", W.ends)}
       <div class="email-out"><img src="${img(W.plans[mail.plan][1])}" alt=""><div>${text.map((t) => `<p>${esc(nice(t))}</p>`).join("")}${listen(text.join(" "), "", "say")}</div></div>`, " data-writing");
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
    return box("practice", "practice", "Passport check", "Kiểm tra hộ chiếu",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="ticket" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  const oops = (o) => box("oops", "", "Watch out", "Cẩn thận",
    `<div class="oops-card"><p class="oops-wrong">${ic("cross")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ic("check")}${listen(o.right, "", "say")}</p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="head"><img class="head-sticker" src="${img(`sticker-${L.id}`)}" alt="">
        <div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p>
        <p class="meta">Lesson ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Sách trang ${esc(L.page)}</span></p></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? reading(L.reading) : ""}${L.listening ? listening(L.listening) : ""}
      ${vocab(L)}${L.chant ? chant(L.chant) : ""}${L.bags ? bags(L) : ""}${L.song ? song(L.song) : ""}
      ${lists(L)}${L.builder ? maker(L) : ""}${L.week ? speaking(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" class="go" data-go="${next}">${ic("plane")}<span>${next === "review" ? "Sticker the big suitcase" : `Go to lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Dán chiếc va li lớn" : `Sang bài ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the big suitcase (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packed = () => store.ticked("packed");
  const packQ = () => POOL[store.get("packAt", 0) % POOL.length];
  const countText = (n) => `${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}`;
  const slot = (w, i) => `<li class="slot is-in" style="--turn:${((i * 7) % 5) * 5 - 10}deg"><img src="${w.image}" alt="${esc(nice(w.word))}"><span>${esc(nice(w.word))}</span></li>`;
  function suitcase() {
    const f = packed(), full = f.size >= ITEMS.length;
    return `<div class="pack${full ? " is-full" : ""}" id="pack">
      <div class="case"><img class="case-bg" src="${U.final.stop}" alt="A closed suitcase">
        <ol class="slots">${ITEMS.map((w, i) => (f.has(String(i)) ? slot(w, i) : `<li class="slot"><span class="sr">Sticker ${i + 1}, not on the suitcase yet</span></li>`)).join("")}</ol>
        ${full ? `<img class="bon" src="${img("bon-voyage")}" alt="Bon voyage sticker">` : ""}</div>
      <p class="count" aria-live="polite">${countText(f.size)}</p>
      ${full ? `<div class="done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="go" data-pack-reset>${ic("replay")}<span>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></span></button></div>`
        : `<div class="ticket" data-flow="pack">${how(COL.how)}${question(packQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="head"><img class="head-sticker" src="${img("sticker-review")}" alt=""><div><h2 id="h-review">The big suitcase${vi("Chiếc va li lớn")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      <div class="guide-row"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}"><p>${esc(U.guide.hello)}${vi(U.guide.helloVi)}</p></div>
      ${box("pack-box", "", "Sticker the suitcase", "Dán va li", suitcase())}
      ${box("recap", "", "One line from every lesson", "Mỗi bài một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card h-${hue(i)}"><h4>${i + 1}. ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="box again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- check-in desk (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Check-in desk${vi("Quầy câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ticket">${question(q)}</li>`).join("")}</ol></section>`;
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

  /* ---------- the shared games wear this unit's pictures ---------- */
  /* games.js draws its own marks as characters; each is swapped for a picture file of this unit */
  const SWAP = { "⚑": "icon-flag", "✓": "icon-check", "★": "icon-star", "←": "icon-back", "🦁": "crest-1", "🐉": "crest-2", "🦅": "crest-3", "🐺": "crest-4", "🦄": "crest-5", "🐢": "crest-6" };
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
    K.games.mount(host, { covers, colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99410", cool: C.accent2, good: C.accent4, bad: "#b4341f", display: "Alfa Slab One", read: "Lexend Deca" } });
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
    /* bring the open sticker into view along the strap only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .strap"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (li.offsetWidth || 0)) / 2;
    if (scroll) { $("#page").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the grammar slides: the packing list, one page at a time ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="board h-${hue(Math.max(0, LESSONS.indexOf(L)))}">
      <header class="board-top"><p>${ic("list")}<span>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</span></p><button type="button" class="board-x" data-deck="close" aria-label="Close">${ic("close")}</button></header>
      <article class="board-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="board-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="board-text">${sl.top ? `<p class="board-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ic("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${sl.vi && !sl.hot && !(sl.ask && v.shown) ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="board-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" data-deck="say">${ic("speak")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="board-next" data-deck="next"><span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span>${ic(v.last ? "check" : "next")}</button></nav>
      <ol class="belt" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Packing list" });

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
    if (kind === "pack") {
      if (ok) {
        const f = packed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("packed", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (packed().size >= ITEMS.length) { $("#pack").outerHTML = suitcase(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) li.outerHTML = slot(ITEMS[k], k).replace("is-in", "is-in just-in");
          const cnt = $("#pack .count"); if (cnt) cnt.innerHTML = countText(packed().size);
        }
      }
      store.set("packAt", store.get("packAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-pack-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".stick");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.mail) { mail[d.mail] = +d.opt; redo("[data-writing]", writing(K.lesson("6").writing)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const q = t.closest(".q"); if (q.dataset.done) return; (t.parentNode.classList.contains("built") ? q.querySelector(".tiles") : q.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".box").outerHTML = practice(L); return; }
    if (d.packNext != null || d.packReset != null) { if (d.packReset != null) { store.set("packed", []); store.set("packAt", 0); } $("#pack").outerHTML = suitcase(); return; }
    if (d.bag != null) { bagOpen.add(+d.bag); redo("[data-bags]", bags(K.lesson("3"))); return; }
    if (d.oo != null) {
      if (d.has === "1") { store.tick("oo", d.oo); t.classList.add("is-oo"); const n = $("[data-oo-count]"); if (n) n.textContent = store.ticked("oo").size; }
      else t.classList.add("is-not");
      K.say(K.plain(t.textContent)); return;
    }
    if (d.dayPick != null) {
      const li = t.closest("[data-day]"), i = +li.dataset.day, right = K.lesson("6").week[i][2];
      if (d.dayPick === right) { const done = store.get("week", {}); done[i] = true; store.set("week", done); redo("[data-radio]", listening(K.lesson("6").listening)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.sePick != null) {
      const li = t.closest("[data-se]"), i = +li.dataset.se, W = K.lesson("6").writing;
      if (d.sePick === W.items[i][1]) { const done = store.get("startend", {}); done[i] = true; store.set("startend", done); redo("[data-writing]", writing(W)); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = K.lesson("3").song, l = S.lines[i];
      if (d.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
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
