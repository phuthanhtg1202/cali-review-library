/* The Runaway Ball: this unit's own design (Family and Friends 1 Unit 5 "Where's the ball?").
   The page is a soft felt quiet book about the park. Pip, a little felt puppy, has lost his red ball. Along the top runs a
   grass-green felt strip with six lift-the-flap pockets, one per lesson: a flap folds up to show the red ball once every word
   of its lesson has been heard. Words are tucked into felt pockets and get a red ball tag once heard; grammar is pinned up on
   felt flash cards; the signature is the hide-the-ball board (pick a box, a bag or a hat and in, on or under: the red felt ball
   hops there while Where's the ball? It's … builds); the big review is the big search, twelve felt flaps over the park that
   lift one by one with right answers until Pip finds his ball.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const FELTS = ["grass", "rose", "sun", "sky", "clay", "moss"];
  const felt = (i) => FELTS[i % FELTS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  /* the red felt ball with its white stitched stripe */
  const BALL = '<svg class="ball" viewBox="0 0 40 40" aria-hidden="true"><circle class="ball-body" cx="20" cy="20" r="17"/><path class="ball-stripe" d="M5 16c9 5 21 5 30 0"/><path class="ball-stitch" d="M5.5 22c9 5 20 5 29 0"/></svg>';
  const PAW = '<svg class="paw" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.5" rx="5" ry="4.2"/><circle cx="6" cy="9.5" r="2.1"/><circle cx="10" cy="6.2" r="2.1"/><circle cx="14" cy="6.2" r="2.1"/><circle cx="18" cy="9.5" r="2.1"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the general structure's numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-go" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a felt page: every block of a lesson is one, with a stitched edge */
  const page = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h"><span class="sheet-pin" aria-hidden="true"></span>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero, G = U.guide;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 5</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}${BALL}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${PAW}${esc(H.start)} <span lang="vi">Giúp Pip nào</span></button>
      </div>
      ${G ? `<img class="landing-pip" src="${G.image}" alt="">` : ""}`;
  }

  /* ---------- the flap strip: one lift-the-flap pocket per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const flaps = LESSONS.map((L, i) => {
      const n = heardIn(L), up = n >= L.words.length;
      return `<li><button type="button" class="flap f-${felt(i)}${up ? " is-up" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard${up ? ", ball found" : ""}">
        <span class="flap-under" aria-hidden="true">${BALL}</span>
        <span class="flap-cover" aria-hidden="true"><img src="${L.stop}" alt=""><b>${esc(L.id)}</b></span>
        <span class="flap-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="flap-count" aria-hidden="true">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const labels = [["review", "Big search", "Tìm kiếm lớn"], ["bank", "Quiz pouch", "Túi câu hỏi"], ["games", "Toy box", "Hộp trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="label-tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="strip"><ol class="flaps" aria-label="Lessons">${flaps}</ol></div><ol class="labels" aria-label="More">${labels}</ol>`;
  }

  /* ---------- words: felt pockets with a red ball tag once heard ---------- */
  function pocket(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="pocket f-${felt(i)}${heard ? " is-heard" : ""}">
      <button type="button" class="pocket-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pocket-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="pocket-front"><span class="pocket-word">${esc(nice(w.word))}</span><span class="pocket-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="pocket-tag" aria-hidden="true">${BALL}</span>
      </button>
      ${w.model ? `<button type="button" class="pocket-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return page("words", "vocab", "Words in the pockets", "Từ trong túi vải",
      `<p class="how">Tap a pocket to hear the word. A heard word gets a red ball tag.${vi("Chạm vào túi vải để nghe từ. Từ đã nghe sẽ có quả bóng đỏ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="pockets" style="--cols:${L.cols || 3}">${L.words.map((w, i) => pocket(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: felt flash cards pinned in a row ---------- */
  function cards(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return page("cards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="card-row">${G.steps.map((s, i) => `<li class="fcard f-${felt(i + 2)}">
          <p class="fcard-step"><span class="fcard-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="fcard-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="fcard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="fcard-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="fcard-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${PAW}Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the hide-the-ball board (builder): pick a place and in / on / under; the ball hops there ---------- */
  const picks = {};
  function board(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const place = B.pickers[0].options[p[0]], prep = B.pickers[1].options[p[1]].label;
    return page("hide", "", "Hide the ball", "Giấu quả bóng",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="hide-in">
         <div class="hide-stage" data-prep="${esc(prep)}" aria-hidden="true"><span class="hide-thing"><img src="${r.image || place.image}" alt=""></span><span class="hide-ball">${BALL}</span><span class="hide-grass"></span></div>
         <div class="hide-side">
           <div class="hide-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
             <div class="pick-row">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-place" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
           <div class="hide-pick" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             <div class="pick-row">${B.pickers[1].options.map((o, j) => `<button type="button" class="pick-prep" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}">${esc(o.label)}</button>`).join("")}</div></div>
           <button type="button" class="hide-line is-q" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           <button type="button" class="hide-line is-a" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi)}</button>
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-board="${esc(L.id)}"`);
  }

  /* ---------- story: felt pages ---------- */
  function storyBlock(st) {
    return page("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="spread"><figure><span class="spread-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3): the book's song, its park words to tap when heard ---------- */
  function song(S) {
    const heard = new Set(store.get("songHeard", []));
    return page("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-in"><img src="${S.image}" alt="" loading="lazy"><div>
        <p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
        <ul class="song-words">${S.listenFor.map((x) => `<li><button type="button" class="song-word${heard.has(x) ? " is-on" : ""}" data-song-word="${esc(x)}" data-say="${esc(x)}" aria-pressed="${heard.has(x)}">${BALL}<span>${esc(nice(x))}</span></button></li>`).join("")}</ul>
        <p class="got" aria-live="polite">${heard.size} of ${S.listenFor.length} heard <span lang="vi">từ đã nghe thấy</span>${heard.size ? ` <button type="button" class="link-btn" data-song-reset>Sing again <span lang="vi">Hát lại</span></button>` : ""}</p>
        <p class="source">${esc(S.source)}</p></div></div>`, " data-song-board");
  }

  /* ---------- chant and first letters (Lesson 4) ---------- */
  const LETTERS = /^[qrstu]/i;
  const chFound = new Set(store.get("chantFound", []));
  /* words that start with the sound: q, r, s, t or u, not th (another sound) and not a letter on its own */
  const counts = (word) => { const bare = word.replace(/[^A-Za-z]/g, ""); return LETTERS.test(bare) && !/^th/i.test(bare) && bare.length > 1; };
  function chant(T) {
    const total = T.lines.reduce((n, [l]) => n + l.split(" ").filter(counts).length, 0);
    return page("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z]/g, ""), id = `${li}:${wi}`;
          return counts(word) ? `<button type="button" class="ch-word${chFound.has(id) ? " is-found" : ""}" data-ch="${id}" data-say="${esc(bare)}">${esc(word).replace(/^([A-Za-z])/, '<span class="first">$1</span>')}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${chFound.size} of ${total} words found <span lang="vi">từ đã tìm</span></p>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, " data-chant");
  }
  const lettersDone = store.get("letters", {});
  const lettersMiss = {};
  function letters(S, L) {
    return page("letters", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="letter-row">${S.items.map(([word, im, first], i) => {
         const id = `${L.id}:${i}`, done = lettersDone[id], miss = lettersMiss[id] || [];
         return `<li class="lt${done ? " is-done" : ""}"><button type="button" class="lt-pic" data-say="${esc(word)}" aria-label="Hear the word"><img src="${pic(im)}" alt=""></button>
           ${done ? `<p class="lt-word"><span class="first">${esc(first)}</span>${esc(word.slice(1))}</p>`
             : `<div class="lt-opts" role="group" aria-label="First letter">${S.letters.map((x) => `<button type="button" data-letter="${esc(id)}" data-v="${esc(x)}"${miss.includes(x) ? " disabled" : ""}>${esc(x)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, " data-letters");
  }

  /* ---------- reading (Lesson 5): the park puzzle, a place to pick for every clue ---------- */
  const clueDone = store.get("clues", {}), clueMiss = {};
  function reading(R) {
    const placeImg = Object.fromEntries(R.places.map(([p, im]) => [p, pic(im)]));
    return page("puzzle", "", R.title, R.titleVi,
      `<div class="puzzle-in"><img class="puzzle-pic" src="${R.image}" alt="" loading="lazy"><div>
        ${R.intro ? listen(R.intro[0], R.intro[1], "say say-para") : ""}
        <ol class="clues">${R.parts.map((c, i) => {
          const done = clueDone[i], miss = clueMiss[i] || [];
          const others = R.places.map(([p]) => p).filter((p) => p !== c.place);
          const two = [others[i % others.length], others[(i + 2) % others.length]];
          const order = i % 3 === 0 ? [two[0], c.place, two[1]] : i % 3 === 1 ? [two[0], two[1], c.place] : [c.place, two[0], two[1]];
          return `<li class="clue${done ? " is-done" : ""}"><p class="clue-no">${esc(c.name)}</p><img class="clue-thing" src="${c.image}" alt="">${listen(c.en, c.vi, "say say-clue")}
            <div class="clue-opts" role="group" aria-label="Where is it?">${order.map((p) => `<button type="button" class="clue-place${done && p === c.place ? " is-right" : ""}" data-clue="${i}" data-place="${esc(p)}"${done || miss.includes(p) ? " disabled" : ""}><img src="${placeImg[p]}" alt=""><span>${esc(p)}</span></button>`).join("")}</div></li>`;
        }).join("")}</ol>
        <p class="source">${esc(R.source)}</p></div></div>`, " data-puzzle");
  }

  /* ---------- listening (Lesson 6): hear the line, tap the place ---------- */
  const heardDone = store.get("heardPlaces", {}), heardMiss = {};
  function listening(F) {
    return page("listen", "", F.title, F.titleVi,
      `<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="hear-row">${F.items.map((it, i) => {
         const done = heardDone[i], miss = heardMiss[i] || [];
         return `<li class="hear${done ? " is-done" : ""}"><span class="hear-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="hear-toy" data-say="${esc(K.plain(it.line))}" aria-label="Listen ${i + 1}">${EAR}<img src="${it.image}" alt=""><b>${esc(it.toy)}</b></button>
           <div class="hear-opts" role="group" aria-label="Where is it?">${F.places.map(([p, im]) => `<button type="button" data-hear="${i}" data-place="${esc(p)}" class="${done && p === it.place ? "is-right" : ""}"${done || miss.includes(p) ? " disabled" : ""}><img src="${pic(im)}" alt=""><span>${esc(p)}</span></button>`).join("")}</div>
           ${done ? `<p class="hear-line">${esc(nice(it.line))}${vi(it.lineVi)}</p>` : miss.length ? `<p class="hear-line is-try">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-listen");
  }
  function speak(S) {
    return page("speak", "", "Hide and ask", "Giấu và hỏi",
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p><div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }

  /* ---------- writing (Lesson 6): capital letters for names, then a sentence to copy ---------- */
  const capsDone = new Set(store.get("caps", [])), capsMiss = new Set();
  const frame = store.get("frame", [0, 0, 0]);
  function writing(W) {
    const Cp = W.capitals, F = W.frame;
    const [t, p, pl] = frame, thing = F.things[t], prep = F.preps[p], place = F.places[pl];
    const sent = `The ${thing[0]} is ${prep[0]} the ${place[0]}.`;
    const prepVi = place[0] === "tree" && prep[0] === "in" ? "trên" : prep[1];   /* in the tree: “trên cây” in Vietnamese */
    const sentVi = `${thing[1][0].toUpperCase()}${thing[1].slice(1)} ở ${prepVi} ${place[1].replace(/^cái /, "")}.`;
    const opts = (key, list, at) => `<div class="pick-row">${list.map((x, i) => `<button type="button" class="pick-prep" data-frame="${key}" data-opt="${i}" aria-pressed="${at === i}">${esc(x[0])}</button>`).join("")}</div>`;
    return page("write", "", `Writing: ${W.title}`, `Viết: ${W.titleVi}`,
      `<h4 class="sub-h">Capital letters${vi("Viết hoa")}</h4><p class="how">${esc(Cp.how)}${vi(Cp.howVi)}</p>
       <ol class="caps">${Cp.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
         const id = `${li}:${wi}`, bare = word.replace(/[^a-z]/gi, ""), isName = Cp.names.includes(bare.toLowerCase()), done = capsDone.has(id);
         const shown = done ? word[0].toUpperCase() + word.slice(1) : word;
         return `<button type="button" class="cap-word${done ? " is-done" : ""}${capsMiss.has(id) ? " is-miss" : ""}" data-cap="${id}"${isName ? " data-name" : ""}${done || capsMiss.has(id) ? " disabled" : ""}>${esc(shown)}</button>`;
       }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
       <h4 class="sub-h">My sentence${vi("Câu của em")}</h4><p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <div class="frame-in"><img src="${pic(place[2])}" alt="">
         <div>${opts(0, F.things, t)}${opts(1, F.preps, p)}${opts(2, F.places, pl)}
         ${listen(sent, sentVi, "say say-frame")}<p class="frame-copy" aria-hidden="true">${esc(sent)}</p></div></div>
       <p class="source">${esc(W.source)}</p>`, " data-write");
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
    return page("quiz", "practice", "Sniff and answer", "Đánh hơi và trả lời",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <ol class="quiz-paws" aria-hidden="true">${list.map((q, k) => `<li class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${PAW}</li>`).join("")}</ol>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return page("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson f-${felt(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="patch"><span class="patch-no" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="patch-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="patch-meta">Page ${esc(L.id)} of the quiet book · Student Book page ${esc(L.page)} <span lang="vi">Trang ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="book">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}${L.sounds ? letters(L.sounds, L) : ""}
      ${L.reading ? reading(L.reading) : ""}${L.listen ? listening(L.listen) : ""}
      ${cards(L)}${L.builder ? board(L) : ""}${L.speak ? speak(L.speak) : ""}${L.writing ? writing(L.writing) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-page"><button type="button" data-go="${next}">${PAW}${next === "review" ? "Go to the big search" : `Turn the page: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến cuộc tìm kiếm lớn" : "Lật trang tiếp"}</span></button></p>
    </section>`;
  }

  /* ---------- the big search (the big review): twelve felt flaps over the park ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lifted = () => store.ticked("search");
  function searchQ() { return POOL[store.get("searchAt", 0) % POOL.length]; }
  let cheer = false;
  const shut = (i) => `<span class="sf-cover" aria-hidden="true"><span class="sf-no">${i + 1}</span></span><span class="sr">Flap ${i + 1}, still down</span>`;
  const open = (w) => `<img src="${w.image}" alt=""><span class="sf-word">${esc(nice(w.word))}</span>`;
  function search() {
    const f = lifted(), full = f.size >= ITEMS.length;
    return `<div class="search${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="search">
      <div class="search-park"><img class="search-bg" src="${U.final.stop}" alt="">
        <ol class="search-flaps">${ITEMS.map((w, i) => `<li class="sflap f-${felt(i)}${f.has(String(i)) ? " is-up" : ""}">${f.has(String(i)) ? open(w) : shut(i)}</li>`).join("")}</ol></div>
      <div class="search-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="search-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="search-done"><img src="assets/img/found.webp" alt=""><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-search-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card search-q" data-flow="search"><p class="how">${esc(COL.how)}${vi(COL.someVi)}</p>${question(searchQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="patch is-search"><span class="patch-no" aria-hidden="true">${BALL}</span><div><h2 id="h-review">The big search${vi("Cuộc tìm kiếm lớn")}</h2><p class="patch-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${page("search-sheet", "", "Lift the flaps", "Lật các miếng vải", search())}
      ${page("recap", "", "One line from every page", "Mỗi trang một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${felt(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the quiz pouch (bank) and the toy box (games) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Quiz pouch${vi("Túi câu hỏi")}</h2>
      <label>Page <span lang="vi">Trang</span> <select id="bankFilter">${[["all", "All pages"], ...LESSONS.map((L) => [L.id, `Page ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Toy box${vi("Hộp trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    cheer = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent3, accentEdge: "#c9a21f", cool: C.accent2, good: "#1f7a43", bad: C.accent4, display: "Lemonada", read: "Nunito" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the grammar slides: one felt page at a time, the red ball rolling along a stitched thread ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = felt(Math.max(0, LESSONS.indexOf(L)));
    const along = v.total > 1 ? (v.at / (v.total - 1)) * 100 : 100;
    return `<div class="deck f-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Page ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <div class="thread" aria-hidden="true"><span class="thread-line"></span><span class="thread-ball" style="left:${along.toFixed(1)}%">${BALL}</span></div>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">${EAR}Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="knots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Felt page slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = given(qbox, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(qbox.dataset.tries || 0) + 1;
    qbox.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    qbox.dataset.done = ok ? "right" : "shown";
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "search") {
      if (ok) {
        const f = lifted(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("search", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lifted().size >= ITEMS.length) { cheer = true; $("#search").outerHTML = search(); return; }
          const fl = document.querySelectorAll(".sflap")[k];
          if (fl) { fl.classList.add("is-up", "just-up"); fl.innerHTML = open(ITEMS[k]); }
          const cnt = $(".search-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lifted().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lifted().size, total: ITEMS.length }))}`;
        }
      }
      store.set("searchAt", store.get("searchAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-search-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pocket");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) {
      const L = K.lesson(d.lesson); picks[L.id][+d.pick] = +d.opt;
      t.closest("[data-board]").outerHTML = board(L); const b = $(`[data-board] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus();
      autoSay(K.plain(K.sentence(K.row(L.builder, picks[L.id]).a))); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.searchNext != null || d.searchReset != null) { if (d.searchReset != null) { store.set("search", []); store.set("searchAt", 0); } cheer = false; $("#search").outerHTML = search(); return; }
    if (d.songWord != null) { const s = new Set(store.get("songHeard", [])); s.add(d.songWord); store.set("songHeard", [...s]); reboard("[data-song-board]", song(lessonWith("song").song)); const b = $(`[data-song-word="${d.songWord}"]`); if (b) b.focus(); return; }
    if (d.songReset != null) { store.set("songHeard", []); reboard("[data-song-board]", song(lessonWith("song").song)); return; }
    if (d.ch) { chFound.add(d.ch); store.set("chantFound", [...chFound]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-ch="${d.ch}"]`); if (b) b.focus(); return; }
    if (d.letter) {
      const L = lessonWith("sounds"), it = L.sounds.items[+d.letter.split(":")[1]];
      if (d.v === it[2]) { lettersDone[d.letter] = true; store.set("letters", lettersDone); autoSay(it[0]); }
      else (lettersMiss[d.letter] = lettersMiss[d.letter] || []).push(d.v);
      reboard("[data-letters]", letters(L.sounds, L)); return;
    }
    if (d.clue != null) {
      const R = lessonWith("reading").reading, i = +d.clue, c = R.parts[i];
      if (d.place === c.place) { clueDone[i] = true; store.set("clues", clueDone); autoSay(K.plain(c.en)); }
      else (clueMiss[i] = clueMiss[i] || []).push(d.place);
      reboard("[data-puzzle]", reading(R)); return;
    }
    if (d.hear != null) {
      const F = lessonWith("listen").listen, i = +d.hear, it = F.items[i];
      if (d.place === it.place) { heardDone[i] = true; store.set("heardPlaces", heardDone); }
      else (heardMiss[i] = heardMiss[i] || []).push(d.place);
      reboard("[data-listen]", listening(F)); return;
    }
    if (d.cap) {
      if (t.hasAttribute("data-name")) { capsDone.add(d.cap); store.set("caps", [...capsDone]); } else capsMiss.add(d.cap);
      reboard("[data-write]", writing(lessonWith("writing").writing)); return;
    }
    if (d.frame != null) { frame[+d.frame] = +d.opt; store.set("frame", frame); reboard("[data-write]", writing(lessonWith("writing").writing)); const b = $(`[data-frame="${d.frame}"][data-opt="${d.opt}"]`); if (b) b.focus(); }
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
