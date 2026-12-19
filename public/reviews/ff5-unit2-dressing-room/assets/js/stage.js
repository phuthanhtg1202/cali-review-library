/* The Dressing Room: this unit's own design.
   Backstage at the club's school play: a row of dressing-room doors is the lesson menu (the gold star on each door fills
   as its words are heard), every lesson is a "call" on the call board, words are cards tucked into a make-up mirror,
   grammar is typed on script pages with cue cards, and the big review turns on twelve bulbs round the mirror, one per
   right answer, before the curtain goes up.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const img = (name) => `assets/img/${name}.webp`;
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["gold", "teal", "coral", "plum"];
  const hue = (i) => HUES[i % HUES.length];
  const TAG = { stage: "gold", things: "teal", people: "coral", feel: "plum", time: "teal", talk: "gold" };
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = (fill = 0) => `<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="sc"><rect x="0" y="${(24 * (1 - fill)).toFixed(1)}" width="24" height="24"/></clipPath></defs>
    <path class="star-off" d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z"/>
    <path class="star-on" clip-path="url(#sc)" d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="cue">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<ol class="arrows">${list.map(([a, b, why], i) => `<li><span class="arr-no" aria-hidden="true">${i + 1}</span>
    <span class="arr-from">${esc(nice(a))}</span><span class="arr-to" aria-hidden="true">→</span><span class="arr-new">${esc(nice(b))}</span><span class="arr-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : "");
  const card = (cls, land, title, titleVi, body, extra = "") => `<section class="card ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="card-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the curtain ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="drape drape-l" aria-hidden="true"></div><div class="drape drape-r" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="marquee-top">${esc(U.meta.course)}</p>
        <h1 class="marquee">${U.meta.titleWords.map((t, i) => `<span class="mq-${i}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở cửa số 1</span></button>
      </div>`;
  }

  /* ---------- the row of dressing-room doors ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const doors = LESSONS.map((L, i) => {
      const n = heardIn(L), f = n / L.words.length;
      return `<li><button type="button" class="door d-${hue(i)}${f >= 1 ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Door ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${STAR(f).replace(/id="sc"/, `id="sc${i}"`).replace(/url\(#sc\)/, `url(#sc${i})`)}
        <span class="door-no" aria-hidden="true">${esc(L.id)}</span><span class="door-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="door-knob" aria-hidden="true"></span></button></li>`;
    }).join("");
    const extra = [["review", "The mirror", "Gương trang điểm"], ["bank", "Prop box", "Hộp đạo cụ"], ["games", "Intermission", "Giờ giải lao"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="sign" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="corridor" aria-label="Lessons">${doors}${extra}</ol>`;
  }

  /* ---------- word cards in the mirror frame ---------- */
  function wordCard(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || hue(i);
    return `<li class="wcard c-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="wcard-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="wcard-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="wcard-word">${esc(nice(w.word))}</span><span class="wcard-vi" lang="vi">${esc(w.vi)}</span>
        <span class="wcard-star" aria-hidden="true">${STAR(heard ? 1 : 0).replace(/id="sc"/, `id="w${esc(L.id)}-${i}"`).replace(/url\(#sc\)/, `url(#w${esc(L.id)}-${i})`)}</span>
      </button>
      ${w.model ? `<button type="button" class="wcard-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return card("mirror-wall", "vocab", talk ? "Lines to learn" : "Words in the mirror", talk ? "Câu thoại cần thuộc" : "Từ vựng trên gương",
      `<p class="how">Tap a card to hear it. Each card you hear earns a star.${vi("Chạm vào thẻ để nghe. Mỗi thẻ đã nghe được một ngôi sao.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stars <span lang="vi">ngôi sao</span></p>
       <ul class="wcards" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => wordCard(w, L, i)).join("")}</ul>`);
  }

  /* ---------- script pages (grammar) ---------- */
  function scriptPages(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return card("pages", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="page-stack">${G.steps.map((s, i) => `<li class="spage">
          <p class="spage-cue"><span class="spage-no">Cue ${i + 1}</span> ${esc(nice(s.step || ""))}</p>
          <div class="spage-body"><div class="spage-text"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="direction">(${esc(nice(s.en))})${vi(s.vi)}</p>
            <div class="spage-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="spage-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Rehearse it step by step <span lang="vi">Tập từng bước</span></button></div>
          <img class="spage-pic" src="${(s.images || [s.image])[0]}" alt="" loading="lazy"></div></li>`).join("")}</ol>`);
  }

  /* ---------- the line builder ---------- */
  const picks = {};
  function builder(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return card("rehearse", "", "Line builder", "Ghép câu thoại",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="rh-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="rh-out"><img src="${pic}" alt="">
         <div class="rh-lines">${[[r.q, r.qVi, "A"], [r.a, r.aVi, "B"]].filter(([s]) => s).map(([s, v, who]) => `<button type="button" class="rh-line" data-say="${esc(K.plain(K.sentence(s)))}"><b class="rh-who">${who}:</b>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-builder="${esc(L.id)}"`);
  }

  /* ---------- story, phonics, script, prediction, play script, checklist, quiz ---------- */
  function storyBlock(st) {
    return card("programme", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><figure><span class="panel-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story for this unit: the Student Book story (page 18) could not be read from the scan. <span lang="vi">Truyện ngắn tự viết cho bài này: truyện trong Sách học sinh (trang 18) không đọc được từ bản quét.</span></p>`);
  }
  function phonics(P) {
    return card("silent", "", P.title, P.titleVi,
      `<p class="how">${esc(P.note)}${vi(P.noteVi)}</p>
       <ul class="silent-row">${P.words.map(([word, quiet, v]) => {
         const at = word.indexOf(quiet), shown = at < 0 ? esc(word) : `${esc(word.slice(0, at))}<span class="quiet">${esc(quiet)}</span>${esc(word.slice(at + quiet.length))}`;
         return `<li><button type="button" class="silent-word" data-say="${esc(word)}"><span class="sw">${shown}</span><span lang="vi">${esc(v)}</span></button></li>`;
       }).join("")}</ul>
       <div class="silent-book">${P.book.map((s, i) => listen(s, P.bookVi[i], "say say-book")).join("")}</div>
       <p class="source">The two sentences are from the Student Book, page 19; the other words are extra practice. <span lang="vi">Hai câu lấy từ Sách học sinh trang 19; các từ còn lại để luyện thêm.</span></p>`);
  }
  function scriptCard(S, cls, land, extra = "") {
    return `<div class="typed${cls ? ` ${cls}` : ""}"${land || ""}${extra}>
      <header class="typed-head"><p class="typed-title">${esc(nice(S.title))}${vi(S.titleVi)}</p><p class="typed-by">${esc(S.by)}</p></header>
      <ul class="cast">${S.cast.map(([n, role, rv, pic]) => `<li>${pic ? `<img src="${img(pic)}" alt="">` : ""}<b>${esc(n)}</b> <span>${esc(nice(role))}</span>${vi(rv)}</li>`).join("")}</ul>
      <p class="typed-scene">${esc(nice(S.scene))}${vi(S.sceneVi)}</p>
      <ol class="typed-lines">${S.lines.map(([who, en, v]) => (who ? `<li><b class="typed-who">${esc(who)}:</b>${listen(en, v, "say say-typed")}</li>`
        : `<li class="is-direction">${listen(en, v, "say say-direction")}</li>`)).join("")}</ol>
      <p class="source">${esc(S.source)}</p></div>`;
  }
  function reading(S) {
    return card("script-card", "", "Read the play script", "Đọc kịch bản",
      `<p class="how">Tap a line to hear it. The lines in brackets are stage directions.${vi("Chạm vào câu để nghe. Câu trong ngoặc là chỉ dẫn sân khấu.")}</p>${scriptCard(S)}`);
  }
  const guessed = {};
  function predict(P, L) {
    const g = guessed[L.id];
    return card("predict", "", P.title, P.titleVi,
      `<p class="ask-line">${esc(nice(P.ask))}${vi(P.askVi)}</p>
       <ul class="guess-row">${P.options.map(([en, v, pic], i) => `<li><button type="button" class="guess${g === i ? " is-picked" : ""}" data-guess="${i}" data-lesson="${esc(L.id)}" aria-pressed="${g === i}"><img src="${img(pic)}" alt=""><span>I think ${esc(nice(en.charAt(0).toLowerCase() + en.slice(1)))}</span>${vi(v)}</button></li>`).join("")}</ul>
       ${g != null ? `<p class="guess-said" aria-live="polite">${listen(`I think ${P.options[g][0].charAt(0).toLowerCase()}${P.options[g][0].slice(1)}`, "", "say")}</p>
         <h4 class="events-h">Then listen. What happens, in order? <span lang="vi">Rồi nghe. Thứ tự các sự việc?</span></h4>
         <ol class="events">${P.events.map(([en, v, pic]) => `<li><img src="${img(pic)}" alt="">${listen(en, v, "say say-event")}</li>`).join("")}</ol>`
         : `<p class="how">Pick your guess first.${vi("Chọn dự đoán của em trước.")}</p>`}
       <p class="source">${esc(P.source)}</p>`);
  }
  let orderAt = 0, orderPool = null, orderMiss = "";
  function writing(T) {
    if (!orderPool) orderPool = K.shuffle(T.order.map((_, i) => i));
    const done = orderAt >= T.order.length;
    return card("writing", "", "A model play script", "Kịch bản mẫu",
      `${scriptCard(T, "is-model")}
       <div class="order" data-order-board>
         <h4>Put the top of the script in order${vi("Sắp xếp phần đầu kịch bản")}</h4>
         <p class="how">Tap the parts from the top of the page down.${vi("Chạm vào các phần theo thứ tự từ trên xuống.")}</p>
         <ol class="order-built" aria-live="polite">${T.order.slice(0, orderAt).map((t) => `<li>${esc(nice(t))}</li>`).join("")}</ol>
         ${done ? `<p class="order-done">That’s the right order!${vi("Đúng thứ tự rồi!")} <button type="button" class="link-btn" data-order-reset>Do it again <span lang="vi">Làm lại</span></button></p>`
           : `<div class="order-pool">${orderPool.filter((i) => i >= orderAt).map((i) => `<button type="button" class="strip${orderMiss === String(i) ? " is-miss" : ""}" data-order="${i}">${esc(nice(T.order[i]))}</button>`).join("")}</div>
              <p class="feedback" aria-live="polite">${orderMiss ? `Not that one yet. What comes next?${vi("Chưa phải phần này. Phần nào tiếp theo?")}` : ""}</p>`}
       </div>`);
  }
  function callsheet(S) {
    const done = store.get("calls", {});
    return card("callsheet", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="calls">${S.jobs.map(([q, a, qv, pic], i) => `<li class="call${done[i] ? " is-done" : ""}"><img src="${img(pic)}" alt="">
         <div class="call-text">${listen(q, qv, "say say-call")}${done[i] ? listen(a, "", "say say-answer") : ""}</div>
         <button type="button" class="tick" data-call="${i}" aria-pressed="${!!done[i]}" aria-label="${done[i] ? "Done" : "Tick it"}">${done[i] ? "✓" : ""}</button></li>`).join("")}</ol>
       <p class="song-note">${esc(S.song)}${vi(S.songVi)}</p>`);
  }
  function quiz(Q) {
    return card("quiz", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open the cue card to check.${vi("Nói câu trả lời trước, rồi mở thẻ để kiểm tra.")}</p>
       <ol class="quiz-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="quiz-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed-in"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return card("rehearsal", "practice", "Dress rehearsal", "Tổng duyệt",
      `<p class="take">Take ${i + 1} of ${list.length} <span lang="vi">Lần ${i + 1}/${list.length}</span><span class="take-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="qcard" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return card("oops", "", "Wrong line!", "Sai lời thoại!",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="call-head"><span class="call-no" aria-hidden="true">${STAR(1).replace(/id="sc"/, `id="ch${n}"`).replace(/url\(#sc\)/, `url(#ch${n})`)}<b>${esc(L.id)}</b></span><div>
          <p class="call-kicker">Call ${esc(L.id)} <span lang="vi">Cảnh ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="call-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="call-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.script ? reading(L.script) : ""}
      ${vocab(L)}${L.phonics ? phonics(L.phonics) : ""}${L.predict ? predict(L.predict, L) : ""}${L.playscript ? writing(L.playscript) : ""}${L.callsheet ? callsheet(L.callsheet) : ""}${L.quiz ? quiz(L.quiz) : ""}
      ${scriptPages(L)}${L.builder ? builder(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-door"><button type="button" data-go="${next}">${next === "review" ? "Go to the mirror" : `Open door ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến gương trang điểm" : `Mở cửa số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the mirror (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const lit = () => store.ticked("bulbs");
  function mirrorQ() { return POOL[store.get("mirrorAt", 0) % POOL.length]; }
  let opening = false;
  function mirror() {
    const f = lit(), full = f.size >= ITEMS.length;
    const bulb = (w, i) => { const on = f.has(String(i)); return `<li class="bulb${on ? " is-on" : ""}" style="--k:${i}"><span class="bulb-glass" aria-hidden="true"></span><span class="sr">${on ? `Light ${i + 1}: ${esc(nice(w.word))}` : `Light ${i + 1}, off`}</span></li>`; };
    return `<div class="vanity${full ? " is-full" : ""}${full && opening ? " is-opening" : ""}" id="mirror">
      <div class="frame"><ol class="bulbs">${ITEMS.map(bulb).join("")}</ol>
        <div class="glass"><img class="glass-bg" src="${U.final.stop}" alt="">
          ${full ? `<div class="curtain-up" aria-hidden="true"><i class="cu-l"></i><i class="cu-r"></i></div>` : ""}
          <ul class="tags">${ITEMS.map((w, i) => (f.has(String(i)) ? `<li class="tag c-${TAG[w.tag] || hue(i)}"><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span></li>` : "")).join("")}</ul></div></div>
      <div class="vanity-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="mirror-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="mirror-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-mirror-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="qcard mirror-q" data-flow="mirror"><p class="how">${esc(COL.how)}</p>${question(mirrorQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="call-head is-mirror"><div><p class="call-kicker">Opening night <span lang="vi">Đêm công diễn</span></p><h2 id="h-review">The mirror${vi("Gương trang điểm")}</h2><p class="call-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${card("mirror-card", "", "Turn on the lights", "Bật sáng đèn gương", mirror())}
      ${card("recap", "", "One line from every call", "Mỗi cảnh một câu thoại", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="card again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the prop box (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Prop box${vi("Hộp đạo cụ: tất cả câu hỏi")}</h2>
      <label>Call <span lang="vi">Cảnh</span> <select id="bankFilter">${[["all", "All calls"], ...LESSONS.map((L) => [L.id, `Call ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="qcard">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Intermission games${vi("Trò chơi giờ giải lao")}</h2><div id="gamesHost"></div></section>`;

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
    opening = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#b97a0c", cool: C.accent2, good: C.accent2, bad: C.accent4, display: "Playfair Display", read: "Mulish" } });
    /* bring the open door into view along the corridor only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .corridor"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the script binder (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="binder b-${c}" data-dir="${v.dir || ""}">
      <header class="binder-top"><p>Call ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="binder-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="binder-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="binder-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="binder-text">${sl.top ? `<p class="binder-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="binder-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="binder-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="binder-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="binder-tabs" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Script pages" });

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
    if (kind === "mirror") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("bulbs", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (lit().size >= ITEMS.length) { opening = true; $("#mirror").outerHTML = mirror(); return; }
          const li = document.querySelectorAll(".bulb")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".sr").textContent = `Light ${k + 1}: ${nice(ITEMS[k].word)}`; }
          const tags = $(".tags"); if (tags) tags.insertAdjacentHTML("beforeend", `<li class="tag c-${TAG[ITEMS[k].tag] || hue(k)} just-on"><img src="${ITEMS[k].image}" alt=""><span>${esc(nice(ITEMS[k].word))}</span></li>`);
          const cnt = $(".mirror-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
        }
      }
      store.set("mirrorAt", store.get("mirrorAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-mirror-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next take" : "Start again"} <span lang="vi">${at + 1 < n ? "Lần tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".wcard");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-on");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    const st = li.querySelector(".wcard-star"), i = [...li.parentNode.children].indexOf(li);
    if (st) st.innerHTML = STAR(1).replace(/id="sc"/, `id="w${L.id}-${i}"`).replace(/url\(#sc\)/, `url(#w${L.id}-${i})`);
    $("#nav").innerHTML = renderNav();
  }
  const lessonWith = (key) => LESSONS.find((L) => L[key]);

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-builder]").outerHTML = builder(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".rehearsal").outerHTML = practice(L); return; }
    if (d.mirrorNext != null || d.mirrorReset != null) { if (d.mirrorReset != null) { store.set("bulbs", []); store.set("mirrorAt", 0); } opening = false; $("#mirror").outerHTML = mirror(); return; }
    if (d.guess != null) { const L = K.lesson(d.lesson); guessed[L.id] = +d.guess; t.closest(".predict").outerHTML = predict(L.predict, L); autoSay(`I think ${L.predict.options[+d.guess][0]}`); return; }
    if (d.order != null) {
      const T = lessonWith("playscript").playscript;
      if (+d.order === orderAt) { orderAt += 1; orderMiss = ""; } else orderMiss = d.order;
      t.closest(".writing").outerHTML = writing(T); const nx = $("[data-order]"); if (nx && !orderMiss) nx.focus(); return;
    }
    if (d.orderReset != null) { orderAt = 0; orderMiss = ""; orderPool = null; t.closest(".writing").outerHTML = writing(lessonWith("playscript").playscript); return; }
    if (d.call != null) {
      const S = lessonWith("callsheet").callsheet, done = store.get("calls", {}), i = +d.call;
      done[i] = !done[i]; store.set("calls", done); if (done[i]) autoSay(S.jobs[i][1]);
      t.closest(".callsheet").outerHTML = callsheet(S); const b = $(`[data-call="${i}"]`); if (b) b.focus();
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
