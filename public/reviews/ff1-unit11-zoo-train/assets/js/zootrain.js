/* Zoo Train Day: this unit's own design.
   A day out on the little zoo train with Rosy and Billy. The lesson menu is the train itself (an engine and one open
   carriage per lesson on a track; a carriage gets its animal passenger once every word in that lesson is heard),
   words are wooden enclosure signs that get a paw print once heard, grammar sits on zoo-map leaflets that open into
   the step-by-step slides (drawn as the view from a carriage window, with a little train moving along the track),
   the builder is the Like-o-meter (thumbs up or down and a height post for big, tall or little), and the big review
   is feeding time: every right answer fills one animal's bowl.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const COATS = ["red", "sun", "leaf", "sky", "coral", "plum", "teal"];
  const coat = (i) => COATS[i % COATS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PAW = (cls = "") => `<svg class="paw ${cls}" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="21" rx="7" ry="6"/><ellipse cx="7.5" cy="13" rx="3" ry="3.8"/><ellipse cx="13" cy="8" rx="3" ry="3.8"/><ellipse cx="19" cy="8" rx="3" ry="3.8"/><ellipse cx="24.5" cy="13" rx="3" ry="3.8"/></svg>`;
  const THUMB = (down = false) => `<svg class="thumb${down ? " is-down" : ""}" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14h5v14H4zM11 27V14l6-10c2 0 3 1.5 3 3.5L19 12h7.5c1.6 0 2.7 1.5 2.3 3l-2.6 10c-.3 1.2-1.4 2-2.6 2z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  /* every block of a lesson is a zoo signboard on two posts */
  const board = (cls, land, title, titleVi, body, extra = "") => `<section class="board ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="board-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the train pulls in at the zoo gate ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span>${esc(H.start)}</span> <span lang="vi">Lên tàu nào!</span></button>
      </div>`;
  }

  /* ---------- the zoo train (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cars = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length, here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="car c-${coat(i)}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Stop ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard${full ? ", passenger on board" : ""}">
        <span class="car-window" aria-hidden="true">${full ? `<img src="${L.stop || L.words[0].image}" alt="">` : `<b>${esc(L.id)}</b>`}</span>
        <span class="car-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="car-got" aria-hidden="true">${n}/${L.words.length}</span>
        <span class="car-wheels" aria-hidden="true"><i></i><i></i></span></button></li>`;
    }).join("");
    const stations = [["review", "Feeding time", "Giờ cho ăn"], ["bank", "Ticket office", "Phòng vé câu hỏi"], ["games", "Playground", "Sân chơi"]]
      .map(([v, t, tv]) => `<li class="is-station"><button type="button" class="station" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="line-wrap"><ol class="train" aria-label="Zoo train: lessons">
      <li class="engine" aria-hidden="true"><span class="engine-body"><span class="engine-cab"></span><span class="engine-stack"></span></span><span class="car-wheels"><i></i><i></i><i></i></span></li>
      ${cars}${stations}</ol><span class="track" aria-hidden="true"></span></div>`;
  }

  /* ---------- lesson header: the station sign at each stop ---------- */
  function stationSign(L, n) {
    return `<header class="stop c-${coat(n)}"><img class="stop-pic" src="${L.stop || L.words[0].image}" alt="">
      <div class="stop-text"><p class="stop-no">Stop ${esc(L.id)} <span lang="vi">Ga ${esc(L.id)}</span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="stop-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="stop-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>`;
  }

  /* ---------- enclosure signs (words) ---------- */
  function sign(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="sign${heard ? " is-heard" : ""}" style="--tilt:${[-1.2, 0.8, -0.4, 1.1, -0.9, 0.5][i % 6]}deg">
      <button type="button" class="sign-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="sign-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="sign-plate"><span class="sign-word">${esc(nice(w.word))}</span><span class="sign-vi" lang="vi">${esc(w.vi)}</span></span>
        <span class="sign-paw" aria-hidden="true">${PAW()}</span>
      </button>
      ${w.model ? `<button type="button" class="sign-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return board("enclosures", "vocab", "Meet the words", "Gặp các từ mới",
      `<p class="how">Tap a sign to hear the word. Each sign you hear gets a paw print.${vi("Chạm vào biển để nghe. Biển nào đã nghe sẽ có dấu chân.")}</p>
       <p class="got" aria-live="polite">${PAW("got-paw")}<b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="sign-row" style="--cols:${L.cols || 3}">${L.words.map((w, i) => sign(w, L, i)).join("")}</ul>`);
  }

  /* ---------- zoo-map leaflets (grammar) ---------- */
  function leaflets(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return board("leaflets", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="leaf-row n-${G.steps.length}">${G.steps.map((s, i) => `<li class="leaf c-${coat(i + 2)}">
          <div class="leaf-pics n-${(s.images || [s.image]).length}" aria-hidden="true">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}<span class="leaf-no">${i + 1}</span></div>
          <div class="leaf-body"><p class="leaf-step">${esc(nice(s.step))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="leaf-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="leaf-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="leaf-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Ride through it step by step <span lang="vi">Đi từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the Like-o-meter (builder) ---------- */
  const picks = {};
  const SIZE = { big: 3, tall: 4, little: 1 };
  function likeometer(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const animal = B.pickers[0].options[p[0]] || {}, like = !/don/.test(r.tag || ""), h = SIZE[r.size] || 2;
    return board("meter", "", "The Like-o-meter", "Máy đo thích",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pickers">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : THUMB(j === 1)}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="meter-view${like ? " is-like" : " is-not"}">
         <div class="meter-pen"><img class="meter-animal" src="${animal.image || L.stop}" alt="${esc(animal.label || "")}"><span class="meter-thumb">${THUMB(!like)}</span>
           <span class="post" aria-label="Size post: ${esc(r.size || "")}"><i class="post-fill" style="--h:${h}"></i>${["little", "big", "tall"].map((s) => `<b class="${r.size === s ? "is-on" : ""}">${s}</b>`).join("")}</span></div>
         <div class="meter-lines">${[[r.q, r.qVi, B.askLabel || "Say", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="meter-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="meter-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-meter="${esc(L.id)}"`);
  }
  function scene(S) {
    return board("park", "", "Point and say", "Chỉ và nói",
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p><figure class="park-pic"><img src="${S.image}" alt="${esc(S.alt)}"></figure>
       <ul class="park-spots">${S.spots.map(([name, en, v, pic]) => `<li><img src="${pic}" alt=""><b>${esc(name)}</b>${listen(en, v, "say say-spot")}</li>`).join("")}</ul>`);
  }

  /* ---------- story, song, chant, letters, riddle, clues, describing words, writing, fact cards, sorter ---------- */
  function storyBlock(st) {
    return board("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Look at each picture. Tap a line to hear it.${vi("Xem từng bức tranh. Chạm vào câu để nghe.")}</p>
       <ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><div class="frame-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="frame-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 88. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 88.</span></p>`);
  }
  function songBlock(S) {
    return board("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div>
       <ul class="sounds">${S.sounds.map((s) => `<li><img src="${s.image}" alt=""><button type="button" class="say sound" data-say="${esc(K.plain(s.say))}">${EAR}<span><b>${esc(s.animal)}</b> ${esc(s.sound)}${vi(`${s.vi} ${s.soundVi}`)}</span></button></li>`).join("")}</ul>`);
  }
  function chantBlock(c) {
    return board("chant", "", "Clap and chant", "Vỗ tay và đọc vè", `<div class="chant-card">${listen(c.en, c.vi, "say say-chant")}<p class="source">${esc(c.note)} <span lang="vi">${esc(c.noteVi)}</span></p></div>`);
  }
  const lettersAt = {};
  function lettersBlock(L) {
    const S = L.letters, st = lettersAt[L.id] || (lettersAt[L.id] = S.items.map(() => ""));
    return board("letters", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="letter-row">${S.items.map((it, i) => {
         const got = st[i], done = got === it.word, used = [...got];
         const left = [...it.mixed]; used.forEach((ch) => { const k = left.indexOf(ch); if (k >= 0) left[k] = null; });
         return `<li class="letter-item${done ? " is-done" : ""}" data-letters="${i}"><img src="${it.image}" alt="">
           <p class="letter-built" aria-label="Your word">${it.word.split("").map((_, k) => `<span>${esc(got[k] || "")}</span>`).join("")}</p>
           ${done ? `<p class="letter-ok">${PAW()}${listen(it.word, "", "say say-letter")}</p>` : `<p class="letter-tiles">${[...it.mixed].map((ch, k) => (left[k] ? `<button type="button" class="tile" data-letter="${esc(ch)}" data-k="${k}" data-lesson="${esc(L.id)}">${esc(ch)}</button>` : '<span class="tile is-used" aria-hidden="true"></span>')).join("")}
             <button type="button" class="tile-clear" data-letters-clear="${i}" data-lesson="${esc(L.id)}">Again <span lang="vi">Làm lại</span></button></p>`}</li>`;
       }).join("")}</ol>`, ` data-letterbox="${esc(L.id)}"`);
  }
  const guessed = {};
  function riddleBlock(L) {
    const R = L.riddle, g = guessed[L.id] || (guessed[L.id] = {});
    return board("riddle", "", R.title, R.titleVi,
      `<div class="riddle-main"><figure class="riddle-pic${g.main ? " is-open" : ""}"><img src="${R.image}" alt="${g.main ? "A tall giraffe eating leaves at the top of a tree" : "A hidden animal"}"></figure>
        <div class="riddle-text"><ol>${R.lines.map(([en, v]) => `<li>${listen(en, v, "say say-riddle")}</li>`).join("")}</ol>
        ${g.main ? `<p class="riddle-got">${PAW()}<span>${esc(nice(R.answer))}! <span lang="vi">${esc(R.answerVi)}</span></span></p>` : `<button type="button" class="riddle-open" data-riddle="main" data-lesson="${esc(L.id)}">Show the animal <span lang="vi">Xem con vật</span></button>`}
        <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p></div></div>
       <h4 class="riddle-more-h">More riddles <span lang="vi">Thêm câu đố</span></h4>
       <ol class="riddle-more">${R.more.map((m, i) => `<li class="mini-riddle${g[i] ? " is-open" : ""}">${listen(m.lines.join(" "), m.vi, "say say-mini")}
         ${g[i] ? `<p class="mini-ans"><img src="${m.image}" alt=""><b>A ${esc(m.answer)}!</b></p>` : `<div class="mini-opts" role="group" aria-label="What am I?">${["elephant", "zebra", "monkey"].map((a) => `<button type="button" class="pick" data-guess="${esc(a)}" data-i="${i}" data-lesson="${esc(L.id)}">${esc(a)}</button>`).join("")}</div>`}</li>`).join("")}</ol>`, ` data-riddlebox="${esc(L.id)}"`);
  }
  const clueState = {};
  function cluesBlock(L) {
    const S = L.clues, st = clueState[L.id] || (clueState[L.id] = {});
    return board("clues", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="clue-row">${S.items.map((it, i) => {
         const s = st[i] || {}, miss = s.miss || [];
         return `<li class="clue${s.ok ? " is-done" : ""}" data-clue="${i}"><span class="clue-no" aria-hidden="true">${i + 1}</span>${listen(it.line, it.vi, "say say-clue")}
           ${s.ok ? `<p class="clue-got">${PAW()}${listen(it.reply, "", "say say-reply")}</p>` : `<div class="clue-opts" role="group" aria-label="Pick the animal for clue ${i + 1}">${S.options.map((o) => `<button type="button" class="pick has-pic" data-clue-pick="${esc(o.word)}" data-lesson="${esc(L.id)}"${miss.includes(o.word) ? ' disabled data-state="wrong"' : ""}><img src="${o.image}" alt=""><span>${esc(o.word)}</span></button>`).join("")}</div>`}</li>`;
       }).join("")}</ol><p class="source">${esc(S.source)} <span lang="vi">${esc(S.sourceVi)}</span></p>`, ` data-cluebox="${esc(L.id)}"`);
  }
  const descState = {};
  function describeBlock(L) {
    const S = L.describe, st = descState[L.id] || (descState[L.id] = {});
    return board("describe", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="desc-row">${S.items.map((it, i) => {
         const s = st[i] || { hit: [], miss: [] }, done = it.answer.every((a) => s.hit.includes(a));
         const words = nice(it.en).split(" ");
         return `<li class="desc${done ? " is-done" : ""}" data-desc="${i}">${words.map((wd) => { const bare = wd.replace(/[.,!?]/g, "").toLowerCase(); const hit = s.hit.includes(bare), miss = s.miss.includes(bare);
           return `<button type="button" class="desc-word${hit ? " is-hit" : ""}" data-desc-word="${esc(bare)}" data-lesson="${esc(L.id)}"${hit || miss || done ? " disabled" : ""}${miss ? ' data-state="wrong"' : ""}>${esc(wd)}</button>`; }).join(" ")}
           ${done ? `<button type="button" class="say say-desc" data-say="${esc(K.plain(it.en))}" aria-label="Hear the sentence">${EAR}</button>` : ""}</li>`;
       }).join("")}</ol>`, ` data-descbox="${esc(L.id)}"`);
  }
  const writeAt = {};
  function writingBlock(L) {
    const S = L.writing, k = writeAt[L.id] || 0, a = S.animals[k];
    return board("writing", "", `Write: ${S.title}`, `Viết: ${S.titleVi}`,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <div class="pick-opts" role="group" aria-label="Pick an animal">${S.animals.map((x, i) => `<button type="button" class="pick has-pic" data-write="${i}" data-lesson="${esc(L.id)}" aria-pressed="${i === k}"><img src="${x.image}" alt=""><span>${esc(x.name)}</span></button>`).join("")}</div>
       <div class="write-sign"><img src="${a.image}" alt=""><div>${a.lines.map((ln) => listen(ln, "", "say say-write")).join("")}
         <p class="write-tip">Start with a capital letter. End with a full stop.${vi("Viết hoa chữ cái đầu. Kết thúc bằng dấu chấm.")}</p></div></div>`, ` data-writebox="${esc(L.id)}"`);
  }
  const factState = {};
  function factsBlock(L) {
    const F = L.facts, st = factState[L.id] || (factState[L.id] = {});
    return board("facts", "", F.title, F.titleVi,
      `<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="fact-row">${F.cards.map((c, i) => `<li class="fact c-${coat(i + 3)}"><h4>${esc(c.name)}${vi(c.vi)}</h4><img src="${c.image}" alt="">
         ${listen(c.text, c.textVi, "say say-fact")}
         <table class="fact-table"><tbody>${F.rows.map(([r, rv], j) => { const s = st[`${i}-${j}`] || {}, ok = s.ok;
           return `<tr><th scope="row">${esc(r)}${vi(rv)}</th><td>${ok ? `<b class="fact-num">${c.counts[j]}</b>` : `<span class="fact-opts" role="group" aria-label="How many ${esc(r)}?">${F.choices.map((n) => `<button type="button" class="num" data-count="${n}" data-card="${i}" data-row="${j}" data-lesson="${esc(L.id)}"${(s.miss || []).includes(n) ? ' disabled data-state="wrong"' : ""}>${n}</button>`).join("")}</span>`}</td></tr>`; }).join("")}</tbody></table></li>`).join("")}</ol>
       <p class="source">${esc(F.source)} <span lang="vi">${esc(F.sourceVi)}</span></p>`, ` data-factbox="${esc(L.id)}"`);
  }
  const sortState = {};
  function sorterBlock(L) {
    const S = L.sorter, st = sortState[L.id] || (sortState[L.id] = {});
    return board("sorter", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="sort-row">${S.items.map((it, i) => { const s = st[i] || {}, miss = s.miss || [];
         return `<li class="sort-item${s.ok ? " is-done" : ""}" data-sortitem="${i}"><img src="${it.image}" alt="">${listen(it.word, it.vi, "say say-sort")}
           ${s.ok ? `<p class="sort-got">${PAW()}<span>${esc(it.answer)}</span></p>` : `<div class="sort-opts" role="group" aria-label="What does the ${esc(it.word)} have?">${S.options.map((o) => `<button type="button" class="pick" data-sort="${esc(o)}" data-lesson="${esc(L.id)}"${miss.includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</div>`}</li>`; }).join("")}</ol>`, ` data-sortbox="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
  function riddleText() { const L = LESSONS.find((x) => x.riddle); return L ? `<details class="q-passage"><summary>Read the riddle <span lang="vi">Đọc câu đố</span></summary><p>${L.riddle.lines.map(([en]) => esc(nice(en))).join(" ")}</p></details>` : ""; }
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${/^Read the riddle/.test(q.prompt) ? riddleText() : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return board("tickets", "practice", "Ticket check", "Soát vé",
      `<p class="ticket-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="ticket-holes" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="ticket" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return board("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson c-${coat(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      ${stationSign(L, n)}
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.riddle ? riddleBlock(L) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${L.letters ? lettersBlock(L) : ""}${L.scene ? scene(L.scene) : ""}
      ${leaflets(L)}${L.builder ? likeometer(L) : ""}${L.clues ? cluesBlock(L) : ""}${L.describe ? describeBlock(L) : ""}
      ${L.facts ? factsBlock(L) : ""}${L.sorter ? sorterBlock(L) : ""}${L.writing ? writingBlock(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "All change: feeding time!" : `Next stop: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến giờ cho thú ăn!" : `Ga tiếp theo: bài ${esc(LESSONS[n + 1].id)}`}</span></button></p>
    </section>`;
  }

  /* ---------- feeding time (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const fed = () => store.ticked("fed");
  const feedQ = () => POOL[store.get("feedAt", 0) % POOL.length];
  let fresh = false;
  function feeding() {
    const f = fed(), full = f.size >= ITEMS.length, total = ITEMS.length;
    return `<div class="feed${full ? " is-full" : ""}${full && fresh ? " is-fresh" : ""}" id="feed">
      <div class="feed-scene"><img class="feed-bg" src="${U.final.stop}" alt="Feeding time at the zoo"></div>
      <ol class="bowls" aria-label="Animal bowls">${ITEMS.map((w, i) => { const on = f.has(String(i));
        return `<li class="bowl-item${on ? " is-fed" : ""}${!on && i === f.size ? " is-next" : ""}"><img src="${w.image}" alt=""><span class="bowl" aria-hidden="true"><i></i></span><span class="bowl-name">${esc(nice(w.word))}</span>${on ? vi(w.vi) : '<span class="sr">still hungry</span>'}</li>`; }).join("")}</ol>
      <div class="feed-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="feed-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total }))}${vi(K.fill(COL.boardVi, { n: f.size, total }))}</p></div></div>
      ${full ? `<div class="feed-done"><p>${esc(nice(COL.all))}${vi(COL.allVi)}</p><button type="button" data-feed-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="ticket feed-q" data-flow="feed"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(feedQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="stop is-feed"><div class="stop-text"><h2 id="h-review">Feeding time${vi("Giờ cho thú ăn")}</h2><p class="stop-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${board("feed-board", "", "Fill every bowl", "Đổ đầy mọi bát thức ăn", feeding())}
      ${board("recap", "", "One line from every stop", "Mỗi ga một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${coat(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="board again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the ticket office (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Ticket office${vi("Phòng vé câu hỏi")}</h2>
      <label>Stop <span lang="vi">Ga</span> <select id="bankFilter">${[["all", "All stops"], ...LESSONS.map((L) => [L.id, `Stop ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ticket">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playground${vi("Sân chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    fresh = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9a90f", cool: C.accent4, good: "#2f7d4a", bad: "#b3261e", wood: C.wood, sky: "#dbeefb", display: "Kanit", read: "Andika" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .line-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the carriage-window deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="w-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = coat(Math.max(0, LESSONS.indexOf(L)));
    const pos = v.total > 1 ? (v.at / (v.total - 1)) * 100 : 0;
    return `<div class="cw c-${c}" data-dir="${v.dir || ""}">
      <header class="cw-top"><p>Stop ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="cw-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cw-window${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cw-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cw-text">${sl.top ? `<p class="cw-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="w-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="w-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="w-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="w-ask"><p class="w-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="w-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <div class="cw-track"><ol aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-past" : ""}"></button></li>`).join("")}</ol>
        <span class="cw-loco" style="left:${pos}%" aria-hidden="true"></span></div>
      <nav class="cw-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="cw-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="cw-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Carriage window" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (b.dataset.say == null) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "feed") {
      if (ok) {
        const f = fed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("fed", String(k)); msg = `${esc(nice(K.fill(COL.got, { word: ITEMS[k].word })))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (fed().size >= ITEMS.length) { fresh = true; store.set("feedAt", store.get("feedAt", 0) + 1); $("#feed").outerHTML = feeding(); return; }
        }
      }
      store.set("feedAt", store.get("feedAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-feed-next>${ok ? "Next bowl" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".sign");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html, focusSel) => { const box = $(sel); if (box) box.outerHTML = html; const f = focusSel && $(focusSel); if (f) f.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redraw(`[data-meter="${d.lesson}"]`, likeometer(K.lesson(d.lesson)), `[data-meter="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.letter) {
      const L = K.lesson(d.lesson), li = t.closest("[data-letters]"), i = +li.dataset.letters, it = L.letters.items[i];
      lettersAt[L.id][i] = (lettersAt[L.id][i] || "") + d.letter;
      if (lettersAt[L.id][i].length >= it.word.length && lettersAt[L.id][i] !== it.word) lettersAt[L.id][i] = "";
      else if (lettersAt[L.id][i] === it.word) autoSay(it.word);
      redraw(`[data-letterbox="${L.id}"]`, lettersBlock(L), `[data-letterbox="${L.id}"] [data-letters="${i}"] button`); return;
    }
    if (d.lettersClear != null) { lettersAt[d.lesson][+d.lettersClear] = ""; redraw(`[data-letterbox="${d.lesson}"]`, lettersBlock(K.lesson(d.lesson)), `[data-letterbox="${d.lesson}"] [data-letters="${d.lettersClear}"] button`); return; }
    if (d.riddle) { guessed[d.lesson].main = true; autoSay("a giraffe"); redraw(`[data-riddlebox="${d.lesson}"]`, riddleBlock(K.lesson(d.lesson))); return; }
    if (d.guess) {
      const L = K.lesson(d.lesson), m = L.riddle.more[+d.i];
      if (d.guess === m.answer) { guessed[L.id][+d.i] = true; autoSay(`a ${m.answer}`); redraw(`[data-riddlebox="${L.id}"]`, riddleBlock(L)); }
      else { t.disabled = true; t.dataset.state = "wrong"; }
      return;
    }
    if (d.cluePick) {
      const L = K.lesson(d.lesson), li = t.closest("[data-clue]"), i = +li.dataset.clue, it = L.clues.items[i];
      const st = clueState[L.id][i] || (clueState[L.id][i] = { miss: [] });
      if (d.cluePick === it.answer) { st.ok = true; autoSay(it.reply); } else st.miss.push(d.cluePick);
      redraw(`[data-cluebox="${L.id}"]`, cluesBlock(L), `[data-cluebox="${L.id}"] [data-clue="${i}"] button`); return;
    }
    if (d.descWord) {
      const L = K.lesson(d.lesson), li = t.closest("[data-desc]"), i = +li.dataset.desc, it = L.describe.items[i];
      const st = descState[L.id][i] || (descState[L.id][i] = { hit: [], miss: [] });
      if (it.answer.includes(d.descWord)) st.hit.push(d.descWord); else st.miss.push(d.descWord);
      if (it.answer.every((a) => st.hit.includes(a))) autoSay(it.en);
      redraw(`[data-descbox="${L.id}"]`, describeBlock(L), `[data-descbox="${L.id}"] [data-desc="${i}"] button:not([disabled])`); return;
    }
    if (d.write != null && d.lesson) { writeAt[d.lesson] = +d.write; redraw(`[data-writebox="${d.lesson}"]`, writingBlock(K.lesson(d.lesson)), `[data-writebox="${d.lesson}"] [data-write="${d.write}"]`); return; }
    if (d.count != null) {
      const L = K.lesson(d.lesson), key = `${d.card}-${d.row}`, st = factState[L.id][key] || (factState[L.id][key] = { miss: [] });
      if (+d.count === L.facts.cards[+d.card].counts[+d.row]) st.ok = true; else st.miss.push(+d.count);
      redraw(`[data-factbox="${L.id}"]`, factsBlock(L)); return;
    }
    if (d.sort) {
      const L = K.lesson(d.lesson), li = t.closest("[data-sortitem]"), i = +li.dataset.sortitem, it = L.sorter.items[i];
      const st = sortState[L.id][i] || (sortState[L.id][i] = { miss: [] });
      if (d.sort === it.answer) { st.ok = true; autoSay(`${it.word}: ${it.answer}`); } else st.miss.push(d.sort);
      redraw(`[data-sortbox="${L.id}"]`, sorterBlock(L), `[data-sortbox="${L.id}"] [data-sortitem="${i}"] button`); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".tickets").outerHTML = practice(L); return; }
    if (d.feedNext != null || d.feedReset != null) { if (d.feedReset != null) { store.set("fed", []); store.set("feedAt", 0); } fresh = false; $("#feed").outerHTML = feeding(); }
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
