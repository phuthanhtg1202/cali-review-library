/* Cat Comics, Family and Friends 2 Unit 12: this unit's own design.
   A kids' comic book about a wedding day. The lessons are six issues on a comic rack; each cover has a cat whose eyes
   open as words are heard. Word panels are pencil grey until heard, every line is a speech balloon, and the big review
   is a blank twelve-panel page that gets inked one right answer at a time, until Mimi wakes up.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["pink", "lemon", "teal", "red"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n" aria-hidden="true">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b class="a-new">${esc(nice(b))}</b>${vi(why)}</li>`).join("")}</ol>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const catFace = (c) => `<svg class="cat-face" viewBox="0 0 64 60" aria-hidden="true">
    <path class="cat-head f-${c}" d="M8 6l14 9a26 24 0 0 1 20 0l14-9-3 21a24 22 0 0 1 3 11c0 12-11 19-24 19S8 50 8 38a24 22 0 0 1 3-11z"/>
    <g class="eyes-shut"><path d="M17 36q5 5 10 0M37 36q5 5 10 0"/></g>
    <g class="eyes-half"><ellipse cx="22" cy="37" rx="4" ry="2.6"/><ellipse cx="42" cy="37" rx="4" ry="2.6"/></g>
    <g class="eyes-open"><circle cx="22" cy="35" r="5"/><circle cx="42" cy="35" r="5"/></g>
    <path class="cat-nose" d="M29 44h6l-3 3z"/><path class="cat-mouth" d="M32 47q-4 5-8 2M32 47q4 5 8 2"/></svg>`;

  /* ---------- landing: the cover ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="cover-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="cover-sub">The wedding day${vi("Ngày cưới")}</p>
        <p class="balloon landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở truyện</span></button>
      </div>`;
  }

  /* ---------- the comic rack (menu) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const covers = LESSONS.map((L, i) => {
      const n = heardIn(L), state = n >= L.words.length ? " is-open" : n > 0 ? " is-half" : "";
      return `<li><button type="button" class="issue c-${hue(i)}${state}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Page ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="issue-no" aria-hidden="true">${esc(L.id)}</span>${catFace(hue(i))}<span class="issue-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Finish the comic", "Hoàn thành truyện"], ["bank", "Question box", "Hộp câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="rack-tag" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="rack" aria-label="Lessons">${covers}${extra}</ol>`;
  }

  /* ---------- word panels ---------- */
  function wordPanel(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="wpanel${heard ? " is-inked" : ""}">
      <button type="button" class="wpanel-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="wpanel-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="wpanel-word">${esc(nice(w.word))}</span><span class="wpanel-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="balloon wpanel-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return panel("words-sheet", "vocab", L.id === "5" ? "Words from the email" : "Words in the panels", L.id === "5" ? "Từ trong email" : "Từ vựng trong khung tranh",
      `<p class="how">Tap a pencil panel to hear it and ink it.${vi("Chạm vào khung tranh chì để nghe và tô màu.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} panels inked <span lang="vi">khung đã tô</span></p>
       <ul class="wgrid" style="--cols:${L.cols || 3}">${L.words.map((w, i) => wordPanel(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar pages ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("grammar-sheet", "grammar", G.title, G.titleVi,
      `<ol class="gsteps">${G.steps.map((s, i) => `<li class="gstep c-${hue(i)}">
          <span class="gstep-no" aria-hidden="true">${i + 1}</span>
          <img class="gstep-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy">
          <div class="gstep-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">${talk ? "Pattern" : "General structure"}${vi(talk ? "Mẫu" : "Cấu trúc chung")}</p>
            ${formula(s.formula)}${arrows(s.arrows)}
            <p class="gstep-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="gstep-ex">${(s.examples || []).map(([en, v]) => listen(en, v, "balloon say")).join("")}</div>
            <button type="button" class="gstep-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the speech balloon maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pics = B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).filter(Boolean);
    return panel("maker-sheet", "", "Make a speech balloon", "Ghép lời thoại",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><div class="maker-pics">${pics.map((src) => `<img src="${src}" alt="">`).join("")}</div>
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="balloon maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the story ---------- */
  function storyBlock(st) {
    return panel("story-sheet", "story", st.title, st.titleVi,
      `<ol class="comic-page">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<div class="talk${(st.right || []).includes(who) ? " is-right" : ""}"><b class="who">${esc(who)}</b>${listen(en, v, "balloon say")}</div>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- the chant (lesson 3) ---------- */
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return panel("chant-sheet", "", S.title, S.titleVi,
      `<p class="how">Pick the missing word for each line, then say the chant.${vi("Chọn từ còn thiếu cho mỗi dòng rồi đọc vè.")}</p>
       <ol class="chant-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="chant-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="chant-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="chant-opts">${ok ? listen(full, "", "say") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }

  /* ---------- magic e (lesson 4) ---------- */
  const magicOn = new Set();
  function magic(L) {
    return panel("magic-sheet", "", "The magic e machine", "Máy chữ e thần kỳ",
      `<p class="how">Tap the button to add the magic e and hear the two words.${vi("Bấm nút để thêm chữ e và nghe hai từ.")}</p>
       <ol class="magic-list">${L.magic.map((m, i) => {
         const on = magicOn.has(i);
         return `<li class="magic-item${on ? " is-on" : ""}" data-magic="${i}">
           <figure><img src="${on ? m.toImage : m.fromImage}" alt=""><figcaption><b class="magic-word">${on ? `${esc(m.to.slice(0, -1))}<i>e</i>` : esc(m.from)}</b><span lang="vi">${esc(on ? m.toVi : m.fromVi)}</span></figcaption></figure>
           <div class="magic-btns">${listen(on ? m.to : m.from, "", "say")}<button type="button" class="magic-go" data-magic-go="${i}">${on ? "Take the e away" : "Add magic e"} <span lang="vi">${on ? "Bỏ chữ e" : "Thêm chữ e"}</span></button></div></li>`;
       }).join("")}</ol>
       <div class="chant-box"><h4>A magic e chant${vi("Vè chữ e thần kỳ")}</h4>${listen(L.chant.join(" "), "", "balloon say chant-say")}<p class="chant-small">${L.chant.map((x) => esc(nice(x))).join("<br>")}</p></div>`);
  }

  /* ---------- the email (lesson 5) ---------- */
  let mailAt = 0, mailPool = null, mailMiss = "";
  function email(E) {
    if (!mailPool) mailPool = K.shuffle(E.order.map((_, i) => i));
    const done = mailAt >= E.order.length;
    return panel("mail-sheet", "", E.title, E.titleVi,
      `<div class="mail"><div class="mail-bar"><p><b>To:</b> ${esc(E.to)}</p><p><b>From:</b> ${esc(E.from)}</p></div>
         <img class="mail-pic" src="${E.image}" alt="" loading="lazy">
         <ol class="mail-lines">${E.lines.map((l) => `<li${l.image ? ' class="has-pic"' : ""}>${l.image ? `<img src="${l.image}" alt="" loading="lazy">` : ""}${listen(l.text, l.vi, "say mail-say")}</li>`).join("")}</ol></div>
       <div class="order" data-mail-board><h4>Put the email in order${vi("Sắp xếp email theo thứ tự")}</h4>
         <p class="how">Tap the parts from the top of the email to the end.${vi("Chạm vào các phần theo thứ tự từ đầu đến cuối email.")}</p>
         <ol class="order-built" aria-live="polite">${E.order.slice(0, mailAt).map((t) => `<li>${esc(nice(t))}</li>`).join("")}</ol>
         ${done ? `<p class="order-done">The email is in order!${vi("Email đã đúng thứ tự rồi!")} <button type="button" class="link-btn" data-mail-reset>Do it again <span lang="vi">Làm lại</span></button></p>`
           : `<div class="order-pool">${mailPool.filter((i) => i >= mailAt).map((i) => `<button type="button" class="strip${mailMiss === String(i) ? " is-miss" : ""}" data-mail="${i}">${esc(nice(E.order[i]))}</button>`).join("")}</div>
             <p class="feedback" aria-live="polite">${mailMiss ? `Not that one yet. What comes next?${vi("Chưa phải phần này. Phần nào tiếp theo?")}` : ""}</p>`}
       </div>`);
  }

  /* ---------- photo A or B (lesson 6) ---------- */
  const photoPick = {};
  function photos(P) {
    return panel("photo-sheet", "", P.title, P.titleVi,
      `<p class="how">Listen, then tap the photo that matches.${vi("Nghe rồi chạm vào tấm ảnh đúng.")}</p>
       <ol class="photo-list">${P.items.map((it, i) => {
         const got = photoPick[i], done = got === it.answer;
         return `<li class="photo-item${done ? " is-done" : ""}" data-photo="${i}">
           <p class="photo-q"><button type="button" class="say photo-say" data-say="${esc(K.plain(it.say))}">${EAR}<span>Listen to ${i + 1} <span lang="vi">Nghe câu ${i + 1}</span></span></button></p>
           <div class="photo-pair">${["a", "b"].map((k) => `<button type="button" class="photo${got === k ? (done ? " is-right" : " is-wrong") : ""}" data-photo-pick="${k}" aria-label="Photo ${k.toUpperCase()}"${done ? " disabled" : ""}><img src="${it[k]}" alt=""><span>${k.toUpperCase()}</span></button>`).join("")}</div>
           <p class="feedback" aria-live="polite">${done ? `Yes! ${esc(nice(it.say))}${vi(it.vi)}` : got ? `Listen again.${vi("Nghe lại nhé.")}` : ""}</p></li>`;
       }).join("")}</ol>
       <div class="write"><h4>Write “A party”${vi("Viết về một bữa tiệc")}</h4><p class="how">Copy the lines, then finish the last one.${vi("Chép lại các câu rồi viết nốt câu cuối.")}</p>
         <ul>${P.write.map((t) => `<li>${esc(nice(t))}</li>`).join("")}</ul></div>`);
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
    return panel("practice-sheet", "practice", "Your turn", "Đến lượt em",
      `<p class="q-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops-sheet", "", "Spot the mistake", "Tìm lỗi sai",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "balloon say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="issue-head c-${hue(n)}"><span class="issue-head-no" aria-hidden="true">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="issue-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.email ? email(L.email) : ""}${L.photos ? photos(L.photos) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.magic ? magic(L) : ""}
      ${grammar(L)}${L.builder ? maker(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-issue"><button type="button" data-go="${next}">${next === "review" ? "Finish the comic" : `Turn to page ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Hoàn thành truyện" : `Sang trang ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- Finish the comic (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const inked = () => store.ticked("ink");
  const inkQ = () => POOL[store.get("inkAt", 0) % POOL.length];
  const inkPanel = (w, i, on) => `<li class="ink-item${on ? " is-on" : ""}"><span class="ink-pic">${on ? `<img src="${w.image}" alt="">` : `<b aria-hidden="true">${i + 1}</b>`}</span><span class="ink-word">${on ? esc(nice(w.word)) : `<span class="sr">Panel ${i + 1}, not inked yet</span>`}</span></li>`;
  const countText = () => `${esc(K.fill(COL.board, { n: inked().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: inked().size, total: ITEMS.length }))}`;
  function comicBoard() {
    const f = inked(), full = f.size >= ITEMS.length, G = U.guide;
    return `<div class="ink-board${full ? " is-full" : ""}" id="inkBoard">
      <ol class="ink-grid">${ITEMS.map((w, i) => inkPanel(w, i, f.has(String(i)))).join("")}</ol>
      <div class="ink-desk"><img class="guide" src="${full ? G.awake : G.image}" alt="${esc(G.alt)}">
        <div><p class="balloon guide-say">${full ? `${esc(COL.finish)}${vi("Chào buổi sáng, Mimi!")}` : `${esc(nice(G.hello))}${vi(G.helloVi)}`}</p>
        <p class="ink-count" aria-live="polite">${countText()}</p></div></div>
      ${full ? `<div class="ink-done"><p class="ink-cheer">${esc(COL.cheerAll)}</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-ink-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card ink-q" data-flow="ink"><p class="how">${esc(COL.how)}${vi("Trả lời đúng để tô một khung tranh.")}</p>${question(inkQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="issue-head c-pink"><span class="issue-head-no" aria-hidden="true">★</span><div><h2 id="h-review">Finish the comic${vi("Hoàn thành truyện")}</h2><p class="issue-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("ink-sheet", "", "The last page", "Trang cuối cùng", comicBoard())}
      ${panel("recap-sheet", "", "One line from every page", "Mỗi trang một câu", `<ol class="recap">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "balloon say")}${listen(s.reply, s.replyVi, "balloon say is-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="sheet again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question box (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question box${vi("Hộp câu hỏi")}</h2>
      <label>Page <span lang="vi">Trang</span> <select id="bankFilter">${[["all", "All pages"], ...LESSONS.map((L) => [L.id, `Page ${L.id}: ${nice(L.title)}`])]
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
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c99800", cool: C.accent2, good: C.accent2, bad: C.accent4, display: "Bangers", read: "Mali" } });
    /* bring the open cover into view along the rack only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .rack"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: a comic page turning ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="strip-card c-${c}" data-dir="${v.dir || ""}">
      <header class="strip-top"><p>Page ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="strip-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="strip-body${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="strip-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="strip-text">${sl.top ? `<p class="strip-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="strip-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="strip-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="strip-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="strip-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar comic strip" });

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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "ink") {
      if (ok) {
        const f = inked(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("ink", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          store.set("inkAt", store.get("inkAt", 0) + 1);
          if (inked().size >= ITEMS.length) { $("#inkBoard").outerHTML = comicBoard(); return; }
          const li = document.querySelectorAll(".ink-item")[k];
          if (li) li.outerHTML = inkPanel(ITEMS[k], k, true);
          const cnt = $(".ink-count"); if (cnt) cnt.innerHTML = countText();
        }
      } else store.set("inkAt", store.get("inkAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-ink-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".wpanel");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-inked");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const L3 = () => K.lesson("3"), L4 = () => K.lesson("4"), L5 = () => K.lesson("5"), L6 = () => K.lesson("6");

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice-sheet").outerHTML = practice(L); return; }
    if (d.inkNext != null || d.inkReset != null) { if (d.inkReset != null) { store.set("ink", []); store.set("inkAt", 0); } $("#inkBoard").outerHTML = comicBoard(); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = L3().song, l = S.lines[i];
      if (d.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(l.line.replace("___", l.answer)); t.closest(".chant-sheet").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
      return;
    }
    if (d.magicGo != null) {
      const i = +d.magicGo, L = L4(), m = L.magic[i];
      if (magicOn.has(i)) magicOn.delete(i); else { magicOn.add(i); autoSay([m.from, m.to]); }
      t.closest(".magic-sheet").outerHTML = magic(L); const nx = $(`[data-magic-go="${i}"]`); if (nx) nx.focus(); return;
    }
    if (d.mail != null) {
      const E = L5().email;
      if (+d.mail === mailAt) { mailAt += 1; mailMiss = ""; } else mailMiss = d.mail;
      t.closest(".mail-sheet").outerHTML = email(E); const nx = $("[data-mail]"); if (nx && !mailMiss) nx.focus(); return;
    }
    if (d.mailReset != null) { mailAt = 0; mailMiss = ""; mailPool = null; t.closest(".mail-sheet").outerHTML = email(L5().email); return; }
    if (d.photoPick != null) {
      const li = t.closest("[data-photo]"), i = +li.dataset.photo, P = L6().photos;
      photoPick[i] = d.photoPick;
      if (d.photoPick === P.items[i].answer) autoSay(P.items[i].say);
      t.closest(".photo-sheet").outerHTML = photos(P); return;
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
