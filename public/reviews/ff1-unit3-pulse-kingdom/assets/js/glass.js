/* Pulse Kingdom: this unit's own design (Family and Friends 1 Unit 3 "This is my nose!").
   A bright stained-glass kingdom where every part of the body has its own tower window. The menu is a castle wall of six tall
   pointed lancet windows, one per lesson: each window has one glass pane per word, and a pane colours in when its word is heard.
   Words are panes of glass in dark lead frames with a little signal lamp that lights once heard; grammar sits on tower tablets
   with a rose medallion number; the signature is the glass child, a stained-glass figure whose body panes light up as the child
   builds This is my … / These are my … (one pane or two); the big review is the great rose window, whose twelve petals light
   one by one with right answers. Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const GLASS = ["ruby", "amber", "cobalt", "mint", "violet", "rose"];
  const glass = (i) => GLASS[i % GLASS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PULSE = '<svg class="pulse" viewBox="0 0 40 16" aria-hidden="true"><path d="M1 9h9l3-6 4 11 4-8 2 3h16"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fpane">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the general structure's numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a bay of the tower: every block of a lesson sits under its own pointed arch */
  const bay = (cls, land, title, titleVi, body, extra = "") => `<section class="bay ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="bay-h"><span class="bay-lamp" aria-hidden="true"></span>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- the glass child: a stained-glass figure, each body part its own pane ---------- */
  const PART_IDS = { face: ["face"], nose: ["nose"], ear: ["ear-l", "ear-r"], eye: ["eye-l", "eye-r"], eyebrow: ["brow-l", "brow-r"], arm: ["arm-l", "arm-r"],
    hand: ["hand-l", "hand-r"], finger: ["hand-l", "hand-r"], leg: ["leg-l", "leg-r"], shoulder: ["shoulder-l", "shoulder-r"] };
  const singular = (word) => String(word).toLowerCase().replace(/s$/, "");
  function glassChild(lit = [], cls = "") {
    const on = new Set(lit), p = (id, tag, attrs) => `<${tag} class="gc-pane gc-${id.replace(/-[lr]$/, "")}${on.has(id) ? " is-lit" : ""}" data-part="${id.replace(/-[lr]$/, "")}" ${attrs}/>`;
    return `<svg class="glass-child ${cls}" viewBox="0 0 200 300" aria-hidden="true">
      <path class="gc-body" d="M74 118h52l8 74H66z"/>
      ${p("shoulder-l", "ellipse", 'cx="70" cy="124" rx="15" ry="11"')}${p("shoulder-r", "ellipse", 'cx="130" cy="124" rx="15" ry="11"')}
      ${p("arm-l", "path", 'd="M58 130l13 6-12 58-13-4z"')}${p("arm-r", "path", 'd="M142 130l-13 6 12 58 13-4z"')}
      ${p("hand-l", "circle", 'cx="50" cy="205" r="12"')}${p("hand-r", "circle", 'cx="150" cy="205" r="12"')}
      ${p("leg-l", "path", 'd="M74 192h22l-2 80H78z"')}${p("leg-r", "path", 'd="M104 192h22l-4 80h-16z"')}
      <path class="gc-foot" d="M74 272h24v10H70zM102 272h24l4 10h-28z"/>
      ${p("ear-l", "ellipse", 'cx="60" cy="68" rx="9" ry="14"')}${p("ear-r", "ellipse", 'cx="140" cy="68" rx="9" ry="14"')}
      ${p("face", "circle", 'cx="100" cy="66" r="40"')}
      ${p("eyebrow-l", "path", 'd="M78 50q9-7 18 0l-1 5q-8-5-16 0z"')}${p("eyebrow-r", "path", 'd="M104 50q9-7 18 0l-1 5q-8-5-16 0z"')}
      ${p("eye-l", "circle", 'cx="87" cy="64" r="6"')}${p("eye-r", "circle", 'cx="113" cy="64" r="6"')}
      ${p("nose", "path", 'd="M100 70l7 14h-14z"')}
      <path class="gc-mouth" d="M86 92q14 10 28 0"/>
    </svg>`;
  }
  /* which panes to light for a word: one pane (the left one) or both */
  const litFor = (part, two) => { const ids = PART_IDS[singular(part)] || []; return two ? ids : ids.slice(0, 1); };

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 3</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${PULSE}<span>${esc(nice(H.line))}${vi(H.lineVi)}</span></p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Đi theo tín hiệu</span></button>
      </div>`;
  }

  /* ---------- the castle wall: one lancet window per lesson, one pane per word ---------- */
  const heardSet = () => store.ticked("heard");
  function heardIn(L) { const h = heardSet(); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const h = heardSet();
    const wins = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="lancet g-${glass(i)}${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Window ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="lancet-glass" aria-hidden="true">${L.words.map((w) => `<i class="${h.has(`${L.id}:${w.word}`) ? "is-lit" : ""}"></i>`).join("")}</span>
        <span class="lancet-no" aria-hidden="true">${esc(L.id)}</span><span class="lancet-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Rose window", "Cửa sổ hoa hồng", "rose"], ["bank", "Bell tower", "Tháp chuông", "bell"], ["games", "Courtyard", "Sân lâu đài", "yard"]]
      .map(([v, t, tv, k]) => `<li><button type="button" class="wall-door d-${k}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="door-ico" aria-hidden="true"></span><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="wall"><ol class="lancets" aria-label="Lessons">${wins}</ol><ol class="doors" aria-label="More">${extra}</ol></div>`;
  }

  /* ---------- words: panes of glass in lead frames, a signal lamp once heard ---------- */
  function pane(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = heardSet().has(key), c = w.tag || glass(i);
    return `<li class="pane p-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="pane-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="pane-pic"><img src="${w.image}" alt="" loading="lazy"></span><span class="pane-lamp" aria-hidden="true"></span>
        <span class="pane-word">${w.letter ? `<b class="pane-letter">${esc(w.letter)}${esc(w.letter.toLowerCase())}</b> ` : ""}${esc(nice(w.word))}</span><span class="pane-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="pane-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return bay("words", "vocab", "Glass panes", "Ô kính từ vựng",
      `<p class="how">Tap a pane to hear the word. Its signal lamp lights up.${vi("Chạm vào ô kính để nghe từ. Đèn tín hiệu sẽ sáng lên.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} panes lit <span lang="vi">ô đã sáng</span></p>
       <ul class="panes" style="--cols:${L.cols || 3}">${L.words.map((w, i) => pane(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: tower tablets ---------- */
  function tablets(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return bay("tablets", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="tablet-row">${G.steps.map((s, i) => { const pics = s.images || [s.image];
        return `<li class="tablet">
          <p class="tablet-step"><span class="rose-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="tablet-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="tablet-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="tablet-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="tablet-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`; }).join("")}</ol>`);
  }

  /* ---------- the glass child (builder): pick a part and one or two; the panes light up ---------- */
  const picks = {};
  function child(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const part = B.pickers[0].options[p[0]].label, two = p[1] === 1;
    return bay("child", "", "The glass child", "Bạn nhỏ bằng kính",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="child-stage">
         <div class="child-frame">${glassChild(litFor(part, two))}</div>
         <div class="child-side">
           <div class="pick-row" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
             <div class="pick-parts">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-part" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
           <div class="pick-row" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             <div class="count-btns">${B.pickers[1].options.map((o, j) => `<button type="button" class="count-btn" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><span class="count-dots" aria-hidden="true">${j ? "<i></i><i></i>" : "<i></i>"}</span>${esc(o.label)}</button>`).join("")}</div></div>
           <button type="button" class="child-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel || "")}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-child="${esc(L.id)}"`);
  }

  /* ---------- story: a row of arched windows ---------- */
  function storyBlock(st) {
    return bay("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="arch"><figure><span class="arch-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3): the book's song by its title, words to tap when heard, and our own action rhyme ---------- */
  function song(S, R) {
    const heard = new Set(store.get("songHeard", []));
    return bay("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><img src="${S.image}" alt="" loading="lazy"><div>
        <p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
        <div class="chips">${S.listenFor.map((x) => `<button type="button" class="chip${heard.has(x) ? " is-on" : ""}" data-song-word="${esc(x)}" aria-pressed="${heard.has(x)}">${esc(x)}</button>`).join("")}</div>
        <p class="source">${esc(S.source)}</p></div></div>
       ${R ? `<h4 class="sub-h">${esc(R.title)}${vi(R.titleVi)}</h4>
       <ol class="rhyme">${R.lines.map(([en, v, word]) => { const w = K.words().find((x) => x.word === word);
         return `<li>${w ? `<img src="${w.image}" alt="" loading="lazy">` : ""}${listen(en, v, "say say-rhyme")}</li>`; }).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>` : ""}`, " data-song");
  }

  /* ---------- chant (Lesson 4): tap the picture words ---------- */
  const chFound = new Set(store.get("letterFound", []));
  function chant(T, L) {
    const words = new Set(L.words.map((w) => w.word));
    let total = 0, found = 0;
    const lines = T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
      const bare = word.replace(/[^A-Za-z]/g, "").toLowerCase(), id = `${li}:${wi}`;
      if (!words.has(bare)) return `<span>${esc(word)}</span>`;
      total += 1; if (chFound.has(id)) found += 1;
      return `<button type="button" class="ch-word${chFound.has(id) ? " is-found" : ""}" data-ch="${id}" data-say="${esc(bare)}">${esc(word).replace(/^([A-Za-z])/, '<span class="first">$1</span>')}</button>`;
    }).join(" ")}${vi(v, "small")}</li>`).join("");
    return bay("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${lines}</ol>
        <p class="got" aria-live="polite">${found} of ${total} found <span lang="vi">từ đã tìm</span></p>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, " data-chant");
  }

  /* ---------- letter windows to sort into (Lesson 4) ---------- */
  const sortAt = {}, sortDone = store.get("sorted", {});
  function sorter(S, L) {
    const id = `${L.id}:sort`, done = sortDone[id] || {}, at = sortAt[id];
    const all = S.items.every((_, i) => done[i] != null);
    return bay("sorter", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="sort-items">${S.items.map(([word, im], i) => (done[i] != null ? "" : `<li><button type="button" class="sort-item${at === i ? " is-on" : ""}" data-sort-item="${i}" data-sorter="${esc(id)}" aria-pressed="${at === i}"><img src="${pic(im)}" alt=""><b>${esc(nice(word))}</b></button></li>`)).join("")}</ul>
       <div class="letter-wins">${S.bins.map(([b, bv], k) => `<button type="button" class="letter-win g-${glass(k)}" data-sort-bin="${k}" data-sorter="${esc(id)}"${at == null ? " disabled" : ""}><span class="letter-big">${esc(b)}</span>${vi(bv)}
         <span class="letter-in">${S.items.map(([word, im, bin], i) => (done[i] === k ? `<span class="letter-word"><img src="${pic(im)}" alt="">${esc(nice(word))}</span>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${all ? `All sorted!${vi("Xếp xong rồi!")} <button type="button" class="link-btn" data-sort-reset="${esc(id)}">Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, ` data-sort-board="${esc(id)}"`);
  }

  /* ---------- reading (Lesson 5): what you need, then the picture steps ---------- */
  function reading(R) {
    return bay("reading", "", `Reading: ${R.title}`, `Bài đọc: ${R.titleVi}`,
      `<p class="how">${esc(R.intro[0])}${vi(R.intro[1])}</p>
       <h4 class="sub-h">${esc(R.before[0])}${vi(R.before[1])}</h4>
       <ul class="need">${R.need.map(([en, v, im]) => `<li><img src="${pic(im)}" alt=""><b>${esc(en)}</b>${vi(v)}</li>`).join("")}</ul>
       <ol class="steps">${R.parts.map((p, i) => `<li class="step"><span class="step-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="" loading="lazy">
         <div>${listen(p.en, p.vi, "say say-step")}</div></li>`).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`);
  }

  /* ---------- listening (Lesson 6): five round windows, hear an animal, pick it ---------- */
  const riddlePick = store.get("riddles", {});
  function riddles(F, L) {
    const all = F.items.map((x) => x.answer);
    return bay("riddles", "", F.title, F.titleVi,
      `<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="rounds">${F.items.map((it, i) => {
         const id = `${L.id}:${i}`, got = riddlePick[id] || [], right = got.includes(it.answer);
         const others = all.filter((a) => a !== it.answer), two = [others[i % others.length], others[(i + 2) % others.length]];
         const shown = [two[0], it.answer, two[1]].map((x, k, arr) => arr[(k + i) % 3]);
         return `<li class="round${right ? " is-open" : ""}"><span class="round-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="round-win" data-say="${esc(K.plain(it.line))}" aria-label="Window ${i + 1}: listen">${right ? `<img src="${it.image}" alt="">` : '<span class="round-shut" aria-hidden="true">?</span>'}</button>
           ${right ? `<p class="round-say">${esc(nice(it.reply))}</p>` : `<div class="round-pick" role="group" aria-label="Who is it?">${shown.map((a) => `<button type="button" data-riddle="${esc(id)}" data-animal="${esc(a)}"${got.includes(a) ? ' disabled data-state="wrong"' : ""}>${esc(a)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-riddles");
  }

  /* ---------- writing (Lesson 6): whole sentences, then my body ---------- */
  const wholeDone = store.get("whole", {});
  let myBody = store.get("myBody", { kind: 0, part: 0 });
  function writing(W) {
    const list = myBody.kind ? W.many : W.one, part = list[myBody.part % list.length];
    const line = myBody.kind ? `These are my ${part[0]}.` : `This is my ${part[0]}.`;
    return bay("writing", "", `Writing: ${W.title}`, `Bài viết: ${W.titleVi}`,
      `<p class="how">${esc(W.how)}${vi(W.howVi)}</p>
       <ol class="whole">${W.pairs.map((pair, i) => `<li>${pair.map(([s, ok], k) => { const d = wholeDone[i];
         return `<button type="button" class="whole-btn${d != null && ok ? " is-right" : ""}${d === k && !ok ? " is-wrong" : ""}" data-whole="${i}" data-k="${k}"${d != null && (ok || d === k) ? " disabled" : ""}>${esc(nice(s))}</button>`; }).join("")}</li>`).join("")}</ol>
       <h4 class="sub-h">My body${vi("Cơ thể của em")}</h4>
       <div class="mybody">
         <div class="child-frame is-small">${glassChild(litFor(part[0], myBody.kind === 1))}</div>
         <div class="mybody-side">
           <div class="count-btns">${["This is my …", "These are my …"].map((t, k) => `<button type="button" class="count-btn" data-mybody-kind="${k}" aria-pressed="${myBody.kind === k}">${esc(nice(t))}</button>`).join("")}</div>
           <div class="chips">${list.map(([w], k) => `<button type="button" class="chip${k === myBody.part % list.length ? " is-on" : ""}" data-mybody-part="${k}" aria-pressed="${k === myBody.part % list.length}">${esc(w)}</button>`).join("")}</div>
           ${listen(line, `Đây là ${part[1]} của em.`, "say say-write")}
           <p class="write-tip">Write it in your notebook: a big letter, then a full stop.${vi("Viết vào vở: chữ hoa ở đầu, dấu chấm ở cuối.")}</p>
         </div></div>
       <p class="source">${esc(W.source)}${vi(W.sourceVi)}</p>`, " data-writing");
  }
  function speak(S) {
    return bay("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Be an animal. Your friend guesses.${vi("Em đóng vai một con vật. Bạn em đoán.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${q.speak ? listen(q.speak, "", "say say-q") : ""}${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return bay("quiz", "practice", "Signal check", "Kiểm tra tín hiệu",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-lamps" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return bay("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson g-${glass(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="tympanum"><span class="tym-rose" aria-hidden="true"><b>${esc(L.id)}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="tym-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="tym-meta">Window ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Ô cửa ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="nave">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.song ? song(L.song, L.rhyme) : ""}${L.chant ? chant(L.chant, L) : ""}
      ${L.reading ? reading(L.reading) : ""}${L.listen ? riddles(L.listen, L) : ""}
      ${tablets(L)}${L.builder ? child(L) : ""}${L.sort ? sorter(L.sort, L) : ""}${L.writing ? writing(L.writing) : ""}
      ${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-win"><button type="button" data-go="${next}">${next === "review" ? "Go to the great rose window" : `Next window: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến cửa sổ hoa hồng" : "Ô cửa tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the great rose window (the big review): twelve petals light one by one ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const litPetals = () => store.ticked("petals");
  function roseQ() { return POOL[store.get("roseAt", 0) % POOL.length]; }
  let cheer = false;
  const petal = (w, i, on, extra = "") => `<li class="petal g-${glass(i)}${on ? " is-lit" : ""}${extra}" style="--a:${i * 30}deg">${on ? `<img src="${w.image}" alt=""><span class="petal-word">${esc(nice(w.word))}</span>` : `<span class="sr">Petal ${i + 1}, still dark</span>`}</li>`;
  function rose() {
    const f = litPetals(), full = f.size >= ITEMS.length;
    return `<div class="rose-box${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="rose">
      <div class="rose"><ol class="petals">${ITEMS.map((w, i) => petal(w, i, f.has(String(i)))).join("")}</ol>
        <p class="rose-hub"><b>${f.size}</b><span>/ ${ITEMS.length}</span></p></div>
      <div class="rose-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="rose-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="rose-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-rose-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card rose-q" data-flow="rose"><p class="how">${esc(COL.how)}</p>${question(roseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="tympanum is-rose"><span class="tym-rose" aria-hidden="true"><b>★</b></span><div><h2 id="h-review">The great rose window${vi("Cửa sổ hoa hồng lớn")}</h2><p class="tym-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${bay("rose-bay", "", "Light the petals", "Thắp sáng các cánh hoa", rose())}
      ${bay("recap", "", "One signal from every window", "Mỗi ô cửa một tín hiệu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card g-${glass(i)}"><h4><span class="rose-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="bay again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the bell tower (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Bell tower${vi("Tháp chuông câu hỏi")}</h2>
      <label>Window <span lang="vi">Ô cửa</span> <select id="bankFilter">${[["all", "All windows"], ...LESSONS.map((L) => [L.id, `Window ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Castle courtyard${vi("Sân chơi lâu đài")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: "#3b1a14", ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c99712", cool: C.accent4, good: "#2e7d32", bad: C.accent2, display: "Arima", read: "Lexend" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the lancet deck (grammar slides): each slide a tall window, signal lamps for progress ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = glass(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck g-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Window ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-win${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="lamps" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Window slides" });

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
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (!b.dataset.say) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "rose") {
      if (ok) {
        const f = litPetals(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("petals", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (litPetals().size >= ITEMS.length) { cheer = true; $("#rose").outerHTML = rose(); return; }
          const li = document.querySelectorAll(".petal")[k];
          if (li) li.outerHTML = petal(ITEMS[k], k, true, " just-lit");
          const hub = $(".rose-hub b"); if (hub) hub.textContent = litPetals().size;
          const cnt = $(".rose-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: litPetals().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: litPetals().size, total: ITEMS.length }))}`;
        }
      }
      store.set("roseAt", store.get("roseAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-rose-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pane");
    if (heardSet().has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-lit");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);
  const childSay = (L) => autoSay(K.sentence((K.row(L.builder, picks[L.id]) || {}).q || ""));

  document.addEventListener("click", (e) => {
    /* a tap on a pane of the glass child picks that part */
    const g = e.target.closest && e.target.closest("[data-child] .gc-pane");
    if (g) {
      const box = g.closest("[data-child]"), L = K.lesson(box.dataset.child), k = L.builder.pickers[0].options.findIndex((o) => o.label === g.dataset.part);
      if (k >= 0) { picks[L.id][0] = k; box.outerHTML = child(L); childSay(L); }
      return;
    }
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { const L = K.lesson(d.lesson); picks[L.id][+d.pick] = +d.opt; t.closest("[data-child]").outerHTML = child(L); const b = $(`[data-child] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); childSay(L); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.roseNext != null || d.roseReset != null) { if (d.roseReset != null) { store.set("petals", []); store.set("roseAt", 0); } cheer = false; $("#rose").outerHTML = rose(); return; }
    if (d.songWord) { const s = new Set(store.get("songHeard", [])); if (s.has(d.songWord)) s.delete(d.songWord); else s.add(d.songWord); store.set("songHeard", [...s]); const L = lessonWith("song"); reboard("[data-song]", song(L.song, L.rhyme)); const b = $(`[data-song-word="${d.songWord}"]`); if (b) b.focus(); return; }
    if (d.ch) { chFound.add(d.ch); store.set("letterFound", [...chFound]); const L = lessonWith("chant"); reboard("[data-chant]", chant(L.chant, L)); const b = $(`[data-ch="${d.ch}"]`); if (b) b.focus(); return; }
    if (d.sortItem != null) { sortAt[d.sorter] = +d.sortItem; const L = K.lesson(d.sorter.split(":")[0]); reboard(`[data-sort-board="${d.sorter}"]`, sorter(L.sort, L)); return; }
    if (d.sortBin != null) {
      const id = d.sorter, L = K.lesson(id.split(":")[0]), S = L.sort, i = sortAt[id];
      if (i == null) return;
      if (S.items[i][2] === +d.sortBin) {
        const done = sortDone[id] || (sortDone[id] = {}); done[i] = +d.sortBin; store.set("sorted", sortDone); sortAt[id] = null;
        autoSay(S.items[i][0]); reboard(`[data-sort-board="${id}"]`, sorter(S, L));
      } else { const fb = t.closest(".sorter").querySelector(".feedback"); fb.innerHTML = `Not that letter. Say the word again.${vi("Chưa đúng. Đọc lại từ đó nhé.")}`; }
      return;
    }
    if (d.sortReset) { sortDone[d.sortReset] = {}; store.set("sorted", sortDone); sortAt[d.sortReset] = null; const L = K.lesson(d.sortReset.split(":")[0]); reboard(`[data-sort-board="${d.sortReset}"]`, sorter(L.sort, L)); return; }
    if (d.riddle) {
      const got = riddlePick[d.riddle] || (riddlePick[d.riddle] = []); if (!got.includes(d.animal)) got.push(d.animal); store.set("riddles", riddlePick);
      const L = K.lesson(d.riddle.split(":")[0]), it = L.listen.items[+d.riddle.split(":")[1]];
      if (d.animal === it.answer) autoSay(it.reply);
      reboard("[data-riddles]", riddles(L.listen, L)); return;
    }
    if (d.whole != null) { wholeDone[d.whole] = +d.k; store.set("whole", wholeDone); reboard("[data-writing]", writing(lessonWith("writing").writing)); return; }
    if (d.mybodyKind != null) { myBody = { kind: +d.mybodyKind, part: 0 }; store.set("myBody", myBody); reboard("[data-writing]", writing(lessonWith("writing").writing)); return; }
    if (d.mybodyPart != null) { myBody = { ...myBody, part: +d.mybodyPart }; store.set("myBody", myBody); reboard("[data-writing]", writing(lessonWith("writing").writing)); }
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
