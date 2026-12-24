/* Portrait Hall: this unit's own design (Family and Friends 1 Unit 6 "Billy's teddy bear!").
   A museum's family portrait gallery. The menu is a salon hang: six gilded frames of different shapes hang on cords from a
   brass picture rail over a burgundy damask wall, one per lesson, each with a little brass plaque that turns gold once its
   words are heard; three paper gallery tickets hang beside them (the toy trolley, the audio guide, the museum garden).
   Each lesson is one gallery room. Words are little oil portraits in gilt frames with a museum wall label that gets a red
   "seen" dot once heard; grammar is printed on museum wall-text panels; the signature is the Whose is it? tag maker (a lost
   thing, a string and its owner's portrait: It's Grandpa's hat); the grammar slides are painted on an easel with palette dabs
   for progress; the big review wheels a trolley of twelve lost things back to their owners' portraits.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const SHAPES = ["oval", "tall", "wide", "square", "tall", "oval"];
  const shape = (i) => SHAPES[i % SHAPES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: slot words as brass name tiles joined by +, a → between question and answer */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="ftile">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* its numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span aria-hidden="true">✗ </span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span aria-hidden="true">✓ </span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* an exhibit on the gallery wall: every block of a lesson hangs as one, with a museum label for its heading */
  const exhibit = (cls, land, title, titleVi, body, extra = "") => `<section class="exhibit ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
    <h3 class="ex-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <div class="landing-plaque">
          <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 6</span></p>
          <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        </div>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào phòng tranh</span></button>
      </div>`;
  }

  /* ---------- the salon hang: one gilded frame per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const frames = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li class="hang h-${shape(i)}"><button type="button" class="hang-in${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Gallery ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="hang-cord" aria-hidden="true"></span>
        <span class="hang-frame"><img src="${L.stop}" alt=""></span><span class="hang-plaque" aria-hidden="true"><b>${esc(L.id)}</b><span>${esc(nice(L.title))}</span></span></button></li>`;
    }).join("");
    const tickets = [["review", "Toy trolley", "Xe đẩy đồ"], ["bank", "Audio guide", "Thuyết minh"], ["games", "Museum garden", "Vườn trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="ticket" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="rail-wall"><span class="rail" aria-hidden="true"></span><ol class="hangs" aria-label="Galleries">${frames}</ol><ol class="tickets" aria-label="More">${tickets}</ol></div>`;
  }

  /* ---------- words: little oil portraits with a museum label; a red dot once heard ---------- */
  function portrait(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="pf pf-${shape(i)}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="pf-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pf-frame"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="pf-label"><span class="pf-dot" aria-hidden="true"></span><span class="pf-word">${esc(nice(w.word))}</span><span class="pf-vi" lang="vi">${esc(w.vi)}</span></span>
      </button>
      ${w.model ? `<button type="button" class="pf-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return exhibit("words", "vocab", "On the wall", "Trên tường tranh",
      `<p class="how">Tap a picture to hear the word. A heard word gets a red dot on its label.${vi("Chạm vào bức tranh để nghe từ. Từ đã nghe có chấm đỏ trên nhãn.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="pfs" style="--cols:${L.cols || 3}">${L.words.map((w, i) => portrait(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: museum wall-text panels ---------- */
  function wallText(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return exhibit("walltext", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="panels">${G.steps.map((s, i) => `<li class="panel">
          <p class="panel-step"><span class="panel-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="panel-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="panel-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="panel-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="panel-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the Whose is it? tag maker (builder): a lost thing tied to its owner's portrait ---------- */
  const picks = {};
  function tagMaker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const thing = B.pickers[0].options[p[0]], who = B.pickers[1].options[p[1]];
    return exhibit("tagger", "", "Whose is it?", "Đồ này của ai?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="tag-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="pick-row">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-thing" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="tag-stage" aria-hidden="true">
         <span class="ts-thing"><img src="${thing.image}" alt=""></span>
         <span class="ts-string"><span class="ts-tag">${esc(nice(r.tag || ""))}</span></span>
         <span class="ts-owner"><span class="ts-frame"><img src="${who.image}" alt=""></span><b>${esc(nice(who.label))}</b></span>
       </div>
       <div class="tag-pick" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
         <div class="pick-row is-people">${B.pickers[1].options.map((o, j) => `<button type="button" class="pick-face" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <button type="button" class="tag-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel || "")}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story: framed paintings in a row ---------- */
  function storyBlock(st) {
    return exhibit("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="paintings">${st.panels.map((p, i) => `<li class="painting"><figure><span class="painting-frame"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"></span>
        <figcaption><span class="painting-no" aria-hidden="true">${i + 1}</span>${p.lines.map(([who, en, v]) => `<p class="speech${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3): the book's song by title, words to tick, then our own family chant ---------- */
  function song(S) {
    const got = new Set(store.get("songWords", [])), H = S.chant;
    return exhibit("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-in">${S.image ? `<img class="song-pic" src="${S.image}" alt="" loading="lazy">` : ""}<div>
        <p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
        <p class="how">Listen and tap each word when you hear it.${vi("Nghe và chạm vào từ khi em nghe thấy.")}</p>
        <div class="song-words">${S.listenFor.map((w) => `<button type="button" data-song-word="${esc(w)}" aria-pressed="${got.has(w)}">${esc(nice(w))}</button>`).join("")}</div></div></div>
       ${H ? `<h4 class="sub-h">${esc(nice(H.title))}${vi(H.titleVi)}</h4>
       ${listen(H.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
       <ol class="family-chant">${H.lines.map(([en, v, im]) => `<li><img src="${pic(im)}" alt="">${listen(en, v, "say say-chant")}</li>`).join("")}</ol>
       <p class="source">${esc(H.source)}${vi(H.sourceVi)}</p>` : ""}`, " data-song");
  }

  /* ---------- chant (Lesson 4): find the words with v, w, x, y, z ---------- */
  const LETTERS = /[vwxyz]/i;
  const found = new Set(store.get("vzFound", []));
  function chant(T) {
    const total = T.lines.reduce((n, [l]) => n + l.split(" ").filter((x) => LETTERS.test(x)).length, 0);
    return exhibit("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z’-]/g, ""), id = `${li}:${wi}`;
          return LETTERS.test(bare) ? `<button type="button" class="vz-word${found.has(id) ? " is-found" : ""}" data-vz="${id}" data-say="${esc(bare)}">${esc(word).replace(/([vwxyz])/gi, '<span class="vz">$1</span>')}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${found.size} of ${total} words found <span lang="vi">từ đã tìm</span></p>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, " data-chant");
  }

  /* ---------- two display cases to sort into (Lesson 4: where is the letter? Lesson 6: ? or .) ---------- */
  const sortAt = {}, sortDone = store.get("sorted", {});
  function sorter(S, L, key) {
    const id = `${L.id}:${key}`, done = sortDone[id] || {}, at = sortAt[id];
    const all = S.items.every((_, i) => done[i] != null), marks = key === "writing";
    return exhibit("sorter", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="sort-items">${S.items.map(([word, im], i) => (done[i] != null ? "" : `<li><button type="button" class="sort-item${at === i ? " is-on" : ""}" data-sort-item="${i}" data-sorter="${esc(id)}" aria-pressed="${at === i}"><img src="${pic(im)}" alt=""><b>${esc(nice(word))}${marks ? " …" : ""}</b></button></li>`)).join("")}</ul>
       <div class="cases">${S.bins.map(([b, bv], k) => `<button type="button" class="case${marks ? " is-mark" : ""}" data-sort-bin="${k}" data-sorter="${esc(id)}"${at == null ? " disabled" : ""}><span class="case-name">${esc(nice(b))}${vi(bv)}</span>
         <span class="case-in">${S.items.map(([word, im, bin], i) => (done[i] === k ? `<span class="case-thing"><img src="${pic(im)}" alt="">${esc(nice(word))}${marks ? `<b>${esc(b)}</b>` : ""}</span>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${all ? `All in the cases!${vi("Xếp xong rồi!")} <button type="button" class="link-btn" data-sort-reset="${esc(id)}">Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, ` data-sort-board="${esc(id)}"`);
  }

  /* ---------- reading (Lesson 5): guess first, read part by part, then check the guesses ---------- */
  const guessed = new Set(store.get("guess", [])), checked = new Set(store.get("checked", []));
  function reading(R) {
    const after = store.get("readDone", false);
    return exhibit("reading", "", R.title, R.titleVi,
      `<div class="before"><p class="how"><b>${after ? "After you read." : "Before you read."}</b> ${after ? "Were you right? Tap a picture to check it." : `${esc(nice(R.topic))} Tap what you think the story says.`}${vi(after ? "Đọc xong rồi. Em đoán đúng không? Chạm vào từng hình để kiểm tra." : `Trước khi đọc. ${R.topicVi} Chạm vào điều em đoán có trong truyện.`)}</p>
        <ul class="ideas">${R.ideas.map(([en, v, im, proof], k) => { const on = checked.has(String(k));
          return `<li><button type="button" class="idea${guessed.has(String(k)) ? " is-guess" : ""}${on ? (proof ? " is-yes" : " is-no") : ""}" data-idea="${k}" aria-pressed="${after ? on : guessed.has(String(k))}"><img src="${im}" alt=""><span>${esc(nice(en))}${vi(v)}</span>${on ? `<i aria-hidden="true">${proof ? "✓" : "✗"}</i>` : guessed.has(String(k)) ? '<i aria-hidden="true">★</i>' : ""}</button></li>`; }).join("")}</ul>
        ${after ? `<p class="feedback" aria-live="polite">${[...checked].map((k) => { const x = R.ideas[k]; return x ? `${esc(nice(x[0]))}: ${x[3] ? `“${esc(nice(x[3]))}”` : `not in the story${vi("không có trong truyện")}`}` : ""; }).filter(Boolean).join("<br>")}</p>` : ""}</div>
       <ol class="read-parts">${R.parts.map((p, i) => `<li class="read-part"><span class="painting-frame"><img src="${p.image}" alt="" loading="lazy"></span><div>
         <p class="read-find"><span class="painting-no" aria-hidden="true">${i + 1}</span>${esc(nice(p.find))}${vi(p.findVi)}</p>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol>
       <p class="read-check"><button type="button" class="link-btn" data-read-done="${after ? "0" : "1"}">${after ? "Guess again" : "We read it! Check our guesses"} <span lang="vi">${after ? "Đoán lại" : "Đọc xong! Kiểm tra dự đoán"}</span></button></p>
       <p class="source">${esc(R.source)}</p>`, " data-reading");
  }

  /* ---------- listening (Lesson 6): Rosy's photo album; hear a photo, tap the person ---------- */
  const heardPick = store.get("album", {});
  function album(F, L) {
    const faces = F.items.map(([who, im]) => [who, im]);
    return exhibit("album", "", F.title, F.titleVi,
      `${F.image ? `<img class="album-pic" src="${F.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="album-row">${F.items.map(([who, im, thing, line], i) => {
         const id = `${L.id}:${i}`, got = heardPick[id], right = got === who;
         return `<li class="snap${right ? " is-open" : got ? " is-wrong" : ""}"><button type="button" class="snap-photo" data-say="${esc(K.plain(line))}" aria-label="Photo ${i + 1}: listen">${right ? `<img src="${pic(im)}" alt="">` : `<span class="snap-no" aria-hidden="true">${i + 1}</span>`}<span class="snap-ear">${EAR}</span></button>
           <div class="snap-faces" role="group" aria-label="Who is it?">${faces.map(([f, fim]) => `<button type="button" data-snap="${esc(id)}" data-who="${esc(f)}" aria-pressed="${got === f}" aria-label="${esc(f)}"${right ? " disabled" : ""}><img src="${pic(fim)}" alt=""></button>`).join("")}</div>
           ${right ? `<p class="snap-say">${esc(nice(line.replace(/^Who’s this\? /, "")))}</p>` : got ? `<p class="snap-say">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-album");
  }
  /* writing (Lesson 6): my family's things, one sentence to copy */
  const WHO_VI = { mom: "mẹ", dad: "bố", grandma: "bà", grandpa: "ông", aunt: "dì", uncle: "chú", cousin: "em họ" };
  const WHAT_VI = { bag: "cái túi", car: "ô tô", hat: "cái mũ", guitar: "đàn ghi-ta", bike: "xe đạp", photo: "bức ảnh", book: "quyển sách" };
  const frameAt = store.get("frame", { who: 1, what: 1 });
  function familyFrame(W) {
    const F = W.frame, who = F.who[frameAt.who] || F.who[0], what = F.what[frameAt.what] || F.what[0];
    const line = `This is my ${who}’s ${what}.`;
    return exhibit("frame", "", F.title, F.titleVi,
      `<p class="how">Pick a person and a thing. Then write the sentence in your notebook.${vi("Chọn một người và một đồ vật. Rồi viết câu vào vở.")}</p>
       <div class="frame-picks"><div class="pick-row is-words" role="group" aria-label="Who?">${F.who.map((x, i) => `<button type="button" data-frame="who" data-opt="${i}" aria-pressed="${frameAt.who === i}">${esc(x)}</button>`).join("")}</div>
       <div class="pick-row is-words" role="group" aria-label="What?">${F.what.map((x, i) => `<button type="button" data-frame="what" data-opt="${i}" aria-pressed="${frameAt.what === i}">${esc(x)}</button>`).join("")}</div></div>
       <div class="frame-out"><img src="${pic(who)}" alt=""><img src="${pic(what)}" alt="">${listen(line, `Đây là ${WHAT_VI[what] || what} của ${WHO_VI[who] || who} mình.`, "say say-frame")}</div>`, " data-frame-board");
  }
  function speak(S) {
    return exhibit("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Show a family photo. Your friend asks, you answer.${vi("Cho bạn xem một bức ảnh gia đình. Bạn hỏi, em trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.speak ? listen(q.speak, "Nghe", "say say-q") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return exhibit("guide", "practice", "Audio guide", "Thuyết minh",
      `<p class="guide-count">Stop ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="guide-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return exhibit("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="room" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="room-sign"><span class="room-no" aria-hidden="true"><small>Gallery</small><b>${esc(L.id)}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="room-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="room-meta">Gallery ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Phòng tranh ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="wall">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? reading(L.reading) : ""}
      ${L.listen ? album(L.listen, L) : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}
      ${wallText(L)}${L.builder ? tagMaker(L) : ""}${L.sort ? sorter(L.sort, L, "sort") : ""}${L.writing ? sorter(L.writing, L, "writing") + familyFrame(L.writing) : ""}
      ${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-room"><button type="button" data-go="${next}">${next === "review" ? "Go to the toy trolley" : `Next gallery: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến xe đẩy đồ" : "Phòng tranh tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the toy trolley (the big review): twelve lost things go back to their owners' portraits ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const OWNERS = [...new Map(ITEMS.map((it) => [it.who, it.face])).entries()];
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const home = () => store.ticked("trolley");
  function trolleyQ() { return POOL[store.get("trolleyAt", 0) % POOL.length]; }
  let cheer = false, said = "";
  function trolley() {
    const h = home(), full = h.size >= ITEMS.length;
    return `<div class="trolley-box${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="trolley">
      <ol class="owner-wall" aria-label="The owners’ portraits">${OWNERS.map(([who, face]) => `<li class="owner"><span class="owner-frame"><img src="${face}" alt=""></span><b>${esc(who)}</b>
        <span class="owner-things">${ITEMS.map((it, i) => (it.who === who && h.has(String(i)) ? `<span class="owner-thing"><img src="${it.image}" alt=""><span>${esc(nice(it.whose))} ${esc(nice(it.word))}</span></span>` : "")).join("")}</span></li>`).join("")}</ol>
      <div class="cart"><span class="cart-handle" aria-hidden="true"></span><ul class="cart-load" aria-label="Still on the trolley">${ITEMS.map((it, i) => (h.has(String(i)) ? "" : `<li><img src="${it.image}" alt=""><span class="sr">${esc(nice(it.word))}</span></li>`)).join("")}</ul>
        <span class="cart-wheels" aria-hidden="true"><i></i><i></i></span></div>
      <div class="trolley-side">${U.guide ? `<img class="guide-pic" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="trolley-count" aria-live="polite">${esc(K.fill(COL.board, { n: h.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: h.size, total: ITEMS.length }))}</p>
        ${said ? `<p class="trolley-said" aria-live="polite">${said}</p>` : ""}</div>
      ${full ? `<div class="trolley-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-trolley-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card trolley-q" data-flow="trolley"><p class="how">${esc(COL.how)}</p>${question(trolleyQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="room is-review" data-pea="review" aria-labelledby="h-review">
      <header class="room-sign"><span class="room-no" aria-hidden="true"><small>Hall</small><b>★</b></span><div><h2 id="h-review">The toy trolley${vi("Xe đẩy đồ thất lạc")}</h2><p class="room-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${exhibit("trolley-ex", "", "Find each thing’s owner", "Tìm chủ của từng món đồ", trolley())}
      ${exhibit("recap", "", "One line from every gallery", "Mỗi phòng tranh một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="panel-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="exhibit again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the audio guide (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="room is-bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Audio guide${vi("Thuyết minh: ngân hàng câu hỏi")}</h2>
      <label>Gallery <span lang="vi">Phòng tranh</span> <select id="bankFilter">${[["all", "All galleries"], ...LESSONS.map((L) => [L.id, `Gallery ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="room is-games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Museum garden${vi("Vườn trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    cheer = false; said = "";
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#a87d1c", cool: C.accent4, good: C.accent2, bad: "#b3261e", wood: C.walnut, display: "Lora", read: "Andika" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the easel (grammar slides): the sentence painted on a canvas, palette dabs for progress ---------- */
  const DABS = ["#e8b84a", "#8a4236", "#4d6b3c", "#2c4a7a", "#f2d6c9"];
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="easel" data-dir="${v.dir || ""}">
      <header class="easel-top"><p>Gallery ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="easel-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="canvas${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="canvas-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="canvas-text">${sl.top ? `<p class="canvas-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <span class="easel-ledge" aria-hidden="true"></span>
      <nav class="easel-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="easel-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="easel-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="palette" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}" data-dab="${i % DABS.length}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Easel slides" });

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
    qbox.querySelectorAll("button[data-answer], button[data-tile], button[data-check], input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "trolley") {
      store.set("trolleyAt", store.get("trolleyAt", 0) + 1);
      if (ok) {
        const h = home(), k = ITEMS.findIndex((_, i) => !h.has(String(i)));
        if (k >= 0) {
          store.tick("trolley", String(k));
          const it = ITEMS[k];
          said = `${esc(nice(`It’s ${it.whose} ${it.word}!`))} ${esc(K.fill(COL.got, { word: nice(it.word) }))}${vi(`Đó là ${it.vi} ${it.whoseVi}! ${K.fill(COL.gotVi, { vi: it.vi })}`)}`;
          autoSay(`It’s ${K.plain(it.whose)} ${it.word}!`);
          cheer = home().size >= ITEMS.length;
          $("#trolley").outerHTML = trolley();
          return;
        }
      }
      msg += ` <button type="button" class="go-on" data-trolley-next>Try another <span lang="vi">Câu khác</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next stop" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pf");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);
  const sorterOf = (id) => { const [lid, key] = id.split(":"); const L = K.lesson(lid); return [L[key], L, key]; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = tagMaker(K.lesson(d.lesson)); const b = $(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".guide").outerHTML = practice(L); return; }
    if (d.trolleyNext != null || d.trolleyReset != null) { if (d.trolleyReset != null) { store.set("trolley", []); store.set("trolleyAt", 0); } cheer = false; said = ""; $("#trolley").outerHTML = trolley(); return; }
    if (d.vz) { found.add(d.vz); store.set("vzFound", [...found]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-vz="${d.vz}"]`); if (b) b.focus(); return; }
    if (d.songWord) { const s = new Set(store.get("songWords", [])); if (s.has(d.songWord)) s.delete(d.songWord); else s.add(d.songWord); store.set("songWords", [...s]); reboard("[data-song]", song(lessonWith("song").song)); const b = $(`[data-song-word="${d.songWord}"]`); if (b) b.focus(); return; }
    if (d.idea != null) {
      const R = lessonWith("reading").reading, k = d.idea;
      if (!store.get("readDone", false)) { if (guessed.has(k)) guessed.delete(k); else guessed.add(k); store.set("guess", [...guessed]); }
      else { checked.add(k); store.set("checked", [...checked]); const x = R.ideas[k]; autoSay(x[3] || `The story doesn’t say ${x[0]}.`); }
      reboard("[data-reading]", reading(R)); const b = $(`[data-idea="${k}"]`); if (b) b.focus(); return;
    }
    if (d.readDone != null) {
      const on = d.readDone === "1"; store.set("readDone", on);
      if (!on) { guessed.clear(); checked.clear(); store.set("guess", []); store.set("checked", []); }
      reboard("[data-reading]", reading(lessonWith("reading").reading)); return;
    }
    if (d.sortItem != null) { sortAt[d.sorter] = +d.sortItem; const [S, L, key] = sorterOf(d.sorter); reboard(`[data-sort-board="${d.sorter}"]`, sorter(S, L, key)); return; }
    if (d.sortBin != null) {
      const id = d.sorter, [S, L, key] = sorterOf(id), i = sortAt[id];
      if (i == null) return;
      if (S.items[i][2] === +d.sortBin) {
        const done = sortDone[id] || (sortDone[id] = {}); done[i] = +d.sortBin; store.set("sorted", sortDone); sortAt[id] = null;
        autoSay(key === "writing" ? `${S.items[i][0]}${S.bins[+d.sortBin][0]}` : S.items[i][0]);
        reboard(`[data-sort-board="${id}"]`, sorter(S, L, key));
      } else { const fb = t.closest(".sorter").querySelector(".feedback"); fb.innerHTML = `Not that one. Say it again.${vi("Chưa đúng. Đọc lại nhé.")}`; }
      return;
    }
    if (d.sortReset) { sortDone[d.sortReset] = {}; store.set("sorted", sortDone); sortAt[d.sortReset] = null; const [S, L, key] = sorterOf(d.sortReset); reboard(`[data-sort-board="${d.sortReset}"]`, sorter(S, L, key)); return; }
    if (d.snap) {
      heardPick[d.snap] = d.who; store.set("album", heardPick);
      const L = K.lesson(d.snap.split(":")[0]), i = +d.snap.split(":")[1], it = L.listen.items[i];
      if (d.who === it[0]) autoSay(it[3].replace(/^Who’s this\? /, ""));
      reboard("[data-album]", album(L.listen, L)); return;
    }
    if (d.frame) { frameAt[d.frame] = +d.opt; store.set("frame", frameAt); reboard("[data-frame-board]", familyFrame(lessonWith("writing").writing)); const b = $(`[data-frame="${d.frame}"][data-opt="${d.opt}"]`); if (b) b.focus(); }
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
