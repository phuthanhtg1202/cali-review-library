/* Sakura Classroom, Family and Friends 2 Unit 1: this unit's own design.
   A classroom in cherry-blossom season. A wooden shoe-locker shelf is the lesson menu (a red flower seal on a locker when
   all its words are heard), words are paper slips hanging from a blossom branch, grammar is chalked on the board, stories
   are kamishibai picture cards, the builder is a near-and-far classroom floor, and the big review packs a school bag.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small drawings ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PETAL = "M0 0C-6.2-3.4-6-10.2-2-10.4L0-8.6L2-10.4C6-10.2 6.2-3.4 0 0Z";
  const flower = (cls) => `<svg class="${cls}" viewBox="-12 -12 24 24" aria-hidden="true">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="${PETAL}"/>`).join("")}<circle r="2.2"/></svg>`;
  /* hanamaru: the flower circle a Japanese teacher draws round a good answer */
  const hanamaru = () => `<svg class="hanamaru" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 22c6 0 10 4 10 10s-5 10-10 10-9-4-9-9 3-7 7-7 6 2 6 5-2 4-4 4"/><path d="M32 22c-2-9 10-12 12-4 8-4 14 6 7 11 9 3 6 15-2 14 3 9-9 14-13 7-3 9-16 6-14-2-9 2-13-10-5-13-7-5-1-16 7-12-1-8 6-9 8-1"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="land-branch is-left" src="assets/img/branch.svg" alt="">
      <img class="land-branch is-right" src="assets/img/branch.svg" alt="">
      <div class="land-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="land-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="land-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào lớp</span></button>
      </div>
      <div class="land-floor"><img class="land-room" src="assets/img/class.webp" alt="${esc(H.alt)}"></div>`;
  }

  /* ---------- the locker shelf ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const lockers = LESSONS.map((L) => {
      const n = heardIn(L), full = n >= L.words.length;
      return `<li><button type="button" class="locker${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="locker-no" aria-hidden="true">${esc(L.id)}</span><img src="${L.stop || L.words[0].image}" alt="">
        <span class="locker-name" aria-hidden="true">${esc(nice(L.title))}</span>${full ? flower("seal") : ""}</button></li>`;
    }).join("");
    const extra = [["review", "School bag", "Cặp sách", "bag"], ["bank", "Questions", "Câu hỏi", "q"], ["games", "Games", "Trò chơi", "g"]]
      .map(([v, t, tv, k]) => `<li><button type="button" class="locker is-extra x-${k}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${k === "bag" ? bagSvg("bag-mini") : flower("x-flower")}<span class="locker-name">${t} <span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="shelf"><ol class="lockers" aria-label="Lessons">${lockers}${extra}</ol></div>`;
  }

  /* ---------- words: paper slips on a branch ---------- */
  function slip(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="slip${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}" style="--drop:${[0, 18, 6, 14, 2, 22][i % 6]}px">
      <button type="button" class="slip-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="slip-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="slip-word">${esc(nice(w.word))}</span><span class="slip-vi" lang="vi">${esc(w.vi)}</span>
        ${flower("slip-seal")}
      </button>
      ${w.model ? `<button type="button" class="slip-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("words", "vocab", "New words", "Từ mới",
      `${how("Tap a paper slip to hear it. Hear them all to stamp this locker.", "Chạm vào dải giấy để nghe. Nghe hết để đóng dấu hoa cho tủ này.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <div class="branch-bar" aria-hidden="true"><img src="assets/img/branch.svg" alt=""></div>
       <ul class="slips" style="--cols:${L.cols || 3}">${L.words.map((w, i) => slip(w, L, i)).join("")}</ul>`);
  }

  /* ---------- the chalkboard (grammar) ---------- */
  const arrows = (rows) => (rows && rows.length ? `<div class="gs"><p class="gs-label">General structure${vi("Cấu trúc chung")}</p><ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to-mark" aria-label="becomes">→</span><b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol></div>` : "");
  function chalkboard(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("chalk", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="steps">${G.steps.map((s, i) => `<li class="step">
          <img class="step-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy">
          <div class="step-body"><h4><span class="step-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}${arrows(s.arrows)}
            <p class="step-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="step-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("")}</ol>
       <div class="ledge" aria-hidden="true"><i></i><i></i><i></i></div>`);
  }

  /* ---------- builders ---------- */
  const picks = {}, shown = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const kind = r.far != null ? "nearfar" : B.pickers.length === 1 ? "count" : "find";
    const pickers = `<div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>`;
    let stage = "";
    if (kind === "nearfar") {
      const n = r.many ? 3 : 1;
      stage = `<div class="stage nearfar${r.far ? " is-far" : " is-near"}${r.many ? " is-many" : ""}">
        <span class="zone z-far">far${vi("xa")}</span><span class="zone z-near">near${vi("gần")}</span>
        <div class="things">${Array.from({ length: n }, () => `<img src="${r.image}" alt="">`).join("")}</div>
        <img class="stage-kid" src="assets/img/girl-case.webp" alt=""></div>`;
    } else if (kind === "count") {
      stage = `<div class="stage count"><img src="${r.image}" alt=""></div>`;
    } else {
      const lost = B.pickers[0].options[p[0]].image, place = B.pickers[1].options[p[1]].image;
      stage = `<div class="stage find at-${p[1]}"><img class="place" src="${place}" alt=""><img class="lost" src="${lost}" alt=""></div>`;
    }
    const key = `${L.id}:${p.join("-")}`, hide = kind === "count" && !shown[key];
    const sentence = (s, v, cls) => `<button type="button" class="maker-line ${cls}" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`;
    const title = kind === "nearfar" ? ["Near or far?", "Gần hay xa?"] : kind === "count" ? ["Count and say", "Đếm và nói"] : ["Help me find it", "Tìm đồ giúp mình"];
    return panel(`maker is-${kind}`, "", title[0], title[1],
      `${how(B.how, B.howVi)}${pickers}
       <div class="maker-out">${stage}
         <div class="maker-lines">${sentence(r.q, r.qVi, "is-q")}${hide
           ? `<button type="button" class="reveal" data-show="${esc(key)}" data-lesson="${esc(L.id)}">Show the answer <span lang="vi">Xem câu trả lời</span></button>`
           : sentence(r.a, r.aVi, "is-a")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- kamishibai: the story as picture cards ---------- */
  const card = {};
  function kamishibai(st, id, land = true) {
    const at = card[id] || 0, p = st.panels[at], n = st.panels.length;
    return panel("kami", land ? "story" : "", st.title || "Story", st.titleVi || "Truyện",
      `<div class="kami-box"><figure class="kami-card"><img src="${p.image}" alt="${esc(p.alt || "")}"></figure></div>
       <div class="kami-lines">${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</div>
       <div class="kami-nav"><button type="button" data-card="${esc(id)}" data-to="${at - 1}"${at === 0 ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
         <span class="kami-count">Card ${at + 1} of ${n}</span>
         <button type="button" class="is-next" data-card="${esc(id)}" data-to="${at + 1 < n ? at + 1 : 0}">${at + 1 < n ? "Next card" : "Start again"} <span lang="vi">${at + 1 < n ? "Tranh tiếp" : "Xem lại"}</span></button></div>`,
      ` data-kami="${esc(id)}"`);
  }
  const storyOf = (id) => (id.startsWith("r") ? K.lesson(id.slice(1)).story : K.lesson(id).story);

  /* ---------- chant, sounds, reading, writing ---------- */
  let quiet = false;
  function chant(S) {
    const gap = (t) => esc(nice(t)).replace(/(poster|picture|Drawers|cabinet|CD player|classroom)/, '<span class="gap" data-word="$1">$1</span>');
    return panel(`chant${quiet ? " is-quiet" : ""}`, "", S.title, S.titleVi,
      `${how("Tap a line, then say it with the beat. Hide the words and try again.", "Chạm vào từng dòng rồi đọc theo nhịp. Giấu từ đi rồi đọc lại.")}
       <div class="chant-scroll"><ol>${S.lines.map(([en, v, pic]) => `<li><img src="assets/img/${pic}.webp" alt=""><button type="button" class="say chant-line" data-say="${esc(K.plain(en))}">${EAR}<span>${gap(en)}${vi(v)}</span></button></li>`).join("")}</ol></div>
       <div class="row-btns"><button type="button" data-say="${esc(S.lines.map((l) => K.plain(l[0])).join(" "))}">${EAR}Hear it all <span lang="vi">Nghe cả bài</span></button>
       <button type="button" data-hide aria-pressed="${quiet}">${quiet ? "Show the words" : "Hide the words"} <span lang="vi">${quiet ? "Hiện từ" : "Giấu từ"}</span></button></div>
       <p class="source">${esc(S.source)}</p>`, " data-chant");
  }
  function sounds(S) {
    return panel("sounds", "", S.title, S.titleVi,
      `${how("Tap a letter. Say the first sound, then the word.", "Chạm vào chữ cái. Đọc âm đầu rồi đọc cả từ.")}
       <ul class="letters">${S.list.map(([letter, word, pic]) => `<li><button type="button" data-say="${esc(`${letter}. ${letter}. ${word}.`)}"><span class="letter">${esc(letter)}</span><img src="assets/img/${pic}.webp" alt=""><span class="letter-word">${esc(word)}</span></button></li>`).join("")}</ul>
       <figure class="sound-scene"><img src="${S.image}" alt="${esc(S.alt)}" loading="lazy"><figcaption>Find all six in the picture.${vi("Tìm cả sáu thứ trong tranh.")}</figcaption></figure>`);
  }
  function reading(R) {
    return panel("reading", "", R.title, R.titleVi,
      `${how("Read it. Tap a part to hear it.", "Đọc bài. Chạm vào từng đoạn để nghe.")}
       <div class="paper"><ol>${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol></div>
       <div class="row-btns"><button type="button" data-say="${esc(R.paras.map((p) => K.plain(p.en)).join(" "))}">${EAR}Read it all <span lang="vi">Đọc cả bài</span></button></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  function writing(W) {
    const got = store.get("write", {});
    const filled = W.lines.map((l, i) => (got[i] != null ? l.en.replace("___", l.options[got[i]]) : null));
    const done = filled.filter(Boolean);
    return panel("writing", "", W.title, W.titleVi,
      `${how(W.how, W.howVi)}
       <ol class="frames">${W.lines.map((l, i) => `<li><p>${l.en.split("___").map((t) => esc(nice(t))).join(got[i] != null ? `<b>${esc(l.options[got[i]])}</b>` : "_____")}${vi(l.vi)}</p>
         <div class="frame-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${got[i] === j}">${esc(o)}</button>`).join("")}</div></li>`).join("")}</ol>
       <div class="my-page" aria-live="polite"><p class="my-title">My classroom</p><p>${done.length ? esc(nice(done.join(" "))) : '<span class="my-empty">Your sentences will be written here.</span>'}</p>
       ${done.length ? `<button type="button" data-say="${esc(done.map(K.plain).join(" "))}">${EAR}Read my writing <span lang="vi">Đọc bài của em</span></button>` : ""}</div>`, " data-writing");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("desk", "practice", "Try it", "Thử sức",
      `<ol class="dots" aria-label="Question ${i + 1} of ${list.length}">${list.map((q, k) => `<li class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${flower("dot")}</li>`).join("")}</ol>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("mark", "", "Watch out", "Chú ý lỗi sai",
      `<div class="mark-card"><p class="mark-wrong"><s>${esc(nice(o.wrong))}</s></p><div class="mark-right">${hanamaru()}${listen(o.right, o.rightVi || "", "say")}</div><p class="mark-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lesson-seal" aria-hidden="true">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="lesson-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story && n === 0 ? kamishibai(L.story, L.id) : ""}${L.reading ? reading(L.reading) : ""}${L.sounds ? sounds(L.sounds) : ""}
      ${vocab(L)}${L.chant ? chant(L.chant) : ""}${L.story && n > 0 ? kamishibai(L.story, L.id) : ""}
      ${chalkboard(L)}${L.builder ? maker(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Pack the school bag" : `Open locker ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Xếp cặp đi học" : `Mở tủ số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: pack the school bag ---------- */
  function bagSvg(cls) {
    return `<svg class="${cls}" viewBox="0 0 200 210" aria-hidden="true">
      <path class="bg-handle" d="M76 30c0-22 48-22 48 0"/>
      <rect class="bg-strap" x="6" y="70" width="24" height="110" rx="11"/><rect class="bg-strap" x="170" y="70" width="24" height="110" rx="11"/>
      <rect class="bg-body" x="22" y="28" width="156" height="170" rx="30"/>
      <path class="bg-flap" d="M22 62c0-20 14-34 34-34h88c20 0 34 14 34 34v60c0 16-12 26-28 26H50c-16 0-28-10-28-26z"/>
      <path class="bg-stitch" d="M34 66c0-14 10-24 24-24h84c14 0 24 10 24 24v54c0 9-7 15-17 15H51c-10 0-17-6-17-15z"/>
      <rect class="bg-lock" x="86" y="140" width="28" height="30" rx="7"/><circle class="bg-hole" cx="100" cy="155" r="5"/></svg>`;
  }
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const packed = () => store.ticked("bag");
  const bagQ = () => POOL[store.get("bagAt", 0) % POOL.length];
  let burst = false;
  function bag() {
    const f = packed(), full = f.size >= ITEMS.length;
    return `<div class="bag${full ? " is-full" : ""}${full && burst ? " is-burst" : ""}" id="bag">
      <div class="bag-side">${bagSvg("bag-big")}
        <p class="bag-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
        ${full && burst ? `<div class="petals" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<img src="assets/img/petal.svg" alt="" style="--x:${(i * 37) % 100};--d:${(i % 6) * .18}s;--r:${(i * 67) % 360}deg">`).join("")}</div>` : ""}</div>
      <ol class="slots">${ITEMS.map((w, i) => { const on = f.has(String(i)); return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>` : `<i aria-hidden="true">?</i><span class="sr">Thing ${i + 1}, not found yet</span>`}</li>`; }).join("")}</ol>
      ${full ? `<div class="bag-done">${hanamaru()}<p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-bag-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card bag-q" data-flow="bag">${how(COL.how, "Trả lời đúng để xếp thêm một món vào cặp.")}${question(bagQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head">${bagSvg("head-bag")}<div><h2 id="h-review">Pack the school bag${vi("Xếp cặp đi học")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("guide", "", "Hana", "Bạn Hana", `<div class="guide-row"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}">${listen(U.guide.hello, U.guide.helloVi, "say say-guide")}</div>`)}
      ${panel("bag-panel", "", "Find the new things", "Tìm đồ mới", bag())}
      ${panel("recap", "", "One line from every locker", "Mỗi tủ một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="step-no">${i + 1}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      ${LESSONS.filter((L) => L.story).map((L) => kamishibai(L.story, `r${L.id}`, false)).join("")}
    </section>`;
  }

  /* ---------- questions, games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">All the questions${vi("Tất cả câu hỏi")}</h2>
      <label>Locker <span lang="vi">Tủ</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
  /* bring the open locker into view along the shelf only: never scroll the page itself */
  function centreLocker() {
    const cur = $("#nav [aria-current]"), rail = $("#nav .lockers"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
  }
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    burst = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c46a86", cool: C.accent4, good: C.accent2, bad: "#b4283c", line: "#e6d5c8", display: "Mali", read: "Andika" } });
    centreLocker();
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar step by step: on the chalkboard ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="board" data-dir="${v.dir || ""}">
      <header class="board-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="board-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="board-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="board-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="board-text">${sl.top ? `<p class="board-head">${esc(nice(sl.top))}</p>` : ""}
          ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
          ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
          ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
          ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
          ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
          ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="board-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="board-say" data-deck="say">${EAR}Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="board-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="petal-trail" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${flower("tp")}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Chalkboard" });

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
    let msg = ok ? `${hanamaru()}Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "bag") {
      if (ok) {
        const f = packed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("bag", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (packed().size >= ITEMS.length) { burst = true; $("#bag").outerHTML = bag(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.innerHTML = `<img src="${ITEMS[k].image}" alt=""><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".bag-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: packed().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: packed().size, total: ITEMS.length }))}`;
        }
      }
      store.set("bagAt", store.get("bagAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-bag-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
      const dot = flow.parentNode && flow.parentNode.querySelectorAll(".dots li")[at]; if (dot && ok) dot.classList.add("is-done");
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".slip");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
    centreLocker();
  }
  const reboard = (el, html) => { if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; reboard(t.closest("[data-maker]"), maker(K.lesson(d.lesson))); const again = $(`[data-maker="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (again) again.focus({ preventScroll: true }); return; }
    if (d.show) { shown[d.show] = true; reboard(t.closest("[data-maker]"), maker(K.lesson(d.lesson))); return; }
    if (d.card) { card[d.card] = +d.to; const st = storyOf(d.card); reboard(t.closest("[data-kami]"), kamishibai(st, d.card, !d.card.startsWith("r"))); const nx = $(`[data-kami="${d.card}"] .is-next`); if (nx) nx.focus({ preventScroll: true }); return; }
    if (d.hide != null) { quiet = !quiet; reboard(t.closest("[data-chant]"), chant(K.lesson("3").chant)); return; }
    if (d.write != null) { const got = store.get("write", {}); got[d.write] = +d.opt; store.set("write", got); reboard(t.closest("[data-writing]"), writing(K.lesson("6").writing)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; reboard(t.closest(".desk"), practice(L)); return; }
    if (d.bagNext != null || d.bagReset != null) { if (d.bagReset != null) { store.set("bag", []); store.set("bagAt", 0); } burst = false; reboard($("#bag"), bag()); }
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
