/* Picnic Trail, Family and Friends 3 Unit 2: this unit's own design.
   An ink-and-watercolour weekend walk: six wooden trail signposts are the lesson menu, words are pictures served on round
   picnic plates, grammar stands on stacked sign boards, and the big review fills a picnic blanket with hobby stickers.
   Nothing here is drawn in code: every picture, icon and texture is a file in assets/img/ (ART-PROMPTS.md).
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const img = (n) => `assets/img/${n}.webp`;
  const icon = (n, cls = "ic") => `<img class="${cls}" src="${img(`icon-${n}`)}" alt="" aria-hidden="true">`;
  const vi = (t, tag = "span") => (t ? ` <${tag} class="vi" lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  let current = VIEWS[0], bankLesson = "all";

  /* ---------- small pieces ---------- */
  const say = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${icon("speaker")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const sign = (title, titleVi, iconName, cls = "") => `<h3 class="sign ${cls}">${iconName ? icon(iconName) : ""}<span>${esc(nice(title))}${vi(titleVi)}</span></h3>`;
  const formula = (src) => `<div class="formula">${String(src || "").split(/\s*→\s*/).map((line, i) => `${i ? `<span class="then">${icon("arrow-down", "ic ic-then")}<span class="sr">then</span></span>` : ""}<p>${line.split(/\s*\+\s*/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus">+</span>')}</p>`).join("")}</div>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to">${icon("arrow-right", "ic ic-arrow")}<span class="sr">becomes</span></span><b>${esc(nice(b))}</b>${vi(why, "span")}</li>`).join("")}</ol>` : "");
  const src = (x) => (x.source ? `<p class="source">${esc(x.source)}${vi(x.sourceVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-card">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="btn btn-go" type="button" data-go="lesson-1">${icon("boots")}<span>${esc(H.start)}${vi("Bắt đầu đi")}</span></button>
      </div>`;
  }

  /* ---------- the trail of signposts ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const stops = LESSONS.map((L) => `<li><button type="button" class="post" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Stop ${esc(L.id)}: ${esc(nice(L.title))}, ${heardIn(L)} of ${L.words.length} words heard">
        <img class="post-pic" src="${img(`icon-stop-${L.id}`)}" alt="">${heardIn(L) >= L.words.length ? icon("star", "ic post-star") : ""}
        <span class="post-no">${esc(L.id)}</span><span class="post-name">${esc(nice(L.title))}</span></button></li>`).join("");
    const extra = [["review", "blanket", "Picnic blanket", "Ôn cả bài"], ["bank", "basket", "Question basket", "Câu hỏi"], ["games", "dice", "Games", "Trò chơi"]]
      .map(([v, ic, t, tv]) => `<li class="is-extra"><button type="button" class="post" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${icon(ic, "post-pic")}<span class="post-name">${t}${vi(tv)}</span></button></li>`).join("");
    return `<ol class="trail" aria-label="Trail stops">${stops}${extra}</ol>`;
  }

  /* ---------- words on plates ---------- */
  function plate(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="plate${heard ? " is-heard" : ""}"><button type="button" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
      <img class="plate-pic" src="${w.image}" alt="">${icon("star", "ic plate-star")}
      <b>${esc(nice(w.word))}</b>${vi(w.vi)}${w.sound ? `<em class="sound">${esc(w.sound)}</em>` : ""}</button>
      ${w.model ? say(w.model, w.modelVi, "say say-small") : ""}</li>`;
  }
  const vocab = (L) => `<section class="block" data-pea="vocab">${sign("Words on the plates", "Từ vựng", "speaker")}
    <p class="count" data-count="${L.id}">${heardIn(L)} / ${L.words.length} heard${vi("đã nghe")}</p><ul class="plates">${L.words.map((w) => plate(w, L)).join("")}</ul></section>`;

  /* ---------- grammar ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk", hasDeck = K.slides.of(L.id).length;
    return `<section class="block" data-pea="grammar">${sign(talk ? "Useful language" : G.title || "Grammar", talk ? "Mẫu câu" : G.titleVi || "Ngữ pháp", "signpost")}
      <ol class="boards">${G.steps.map((s, i) => `<li class="board">
        <p class="board-step">${esc(nice(s.step))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
        <div class="board-pics">${(s.images || [s.image]).filter(Boolean).map((p) => `<img src="${p}" alt="">`).join("")}</div>
        <p class="gen">General structure / <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}${arrows(s.arrows)}
        <p class="rule">${esc(nice(s.en || ""))}${vi(s.vi)}</p>
        <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${say(en, v)}</li>`).join("")}</ul>
        ${hasDeck ? `<button type="button" class="btn" data-slides="${esc(L.id)}" data-step="${i + 1}">${icon("steps")}<span>Step by step${vi("Xem từng bước")}</span></button>` : ""}</li>`).join("")}</ol>
      ${L.builder ? builder(L) : ""}
      ${L.oops ? `<div class="oops">${L.oops.wrong ? `<p class="wrong">${icon("cross")}<s>${esc(nice(L.oops.wrong))}</s></p>` : ""}<p class="right">${icon("check")}<b>${esc(nice(L.oops.right))}</b></p><p>${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></div>` : ""}
    </section>`;
  }

  /* ---------- the sentence builder ---------- */
  const picks = {};
  function builderBody(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const row = K.row(B, p) || B.rows[0];
    const legend = `<ul class="legend">${B.legend.map(([r, t]) => `<li><i class="r-${r}">${esc(t)}</i></li>`).join("")}</ul>`;
    return `<div class="pickers">${B.pickers.map((pk, i) => `<fieldset><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${esc(L.id)}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("")}</div>
      <div class="stage"><img class="stage-pic" src="${row.image || (B.pickers[0].options[p[0]] || {}).image}" alt="">
        <div><p><span class="tag">${esc(B.askLabel)}${vi(B.askLabelVi)}</span><button type="button" class="line" data-say="${esc(K.sentence(row.q))}">${blocks(row.q)}</button>${vi(row.qVi, "span")}</p>
        ${row.a ? `<p><span class="tag">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span><button type="button" class="line" data-say="${esc(K.sentence(row.a))}">${blocks(row.a)}</button>${vi(row.aVi, "span")}</p>` : ""}</div></div>${legend}`;
  }
  const builder = (L) => `<div class="builder"><p>${esc(L.builder.how)}</p>${L.chart ? chart(L) : ""}<div data-builder="${esc(L.id)}">${builderBody(L)}</div></div>`;
  function chart(L) {
    const C = L.chart;
    return `<table class="chart"><caption>Who likes what?${vi("Ai thích gì?")}</caption><thead><tr><th scope="col">Name</th>${C.hobbies.map(([h, p]) => `<th scope="col"><img src="${img(p)}" alt=""><span>${esc(h)}</span></th>`).join("")}</tr></thead>
      <tbody>${C.people.map(([n, p, l]) => `<tr><th scope="row"><img src="${img(p)}" alt=""><span>${esc(n)}</span></th>${l.map((x) => `<td>${icon(x ? "check" : "cross", "ic chart-ic")}<span class="sr">${x ? "likes" : "does not like"}</span></td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  /* ---------- the book's parts ---------- */
  function storyHtml(L) {
    const S = L.story;
    return `<section class="block" data-pea="story">${sign(S.title, S.titleVi, "book")}<ol class="panels">${S.panels.map((p, i) => `<li class="panel"><img src="${p.image}" alt="${esc(p.alt || "")}"><span class="panel-no">${i + 1}</span>
      ${p.lines.map(([who, en, v]) => `<p class="bubble${S.right.includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${say(en, v)}</p>`).join("")}</li>`).join("")}</ol>
      <p class="source">Written for this review; not the Student Book text.${vi("Viết riêng cho bài ôn này, không phải nguyên văn trong sách.")}</p></section>`;
  }
  const songHtml = (L) => `<section class="block song">${sign(L.song.title, L.song.titleVi, "music")}<div class="sheet"><img src="${L.song.image}" alt="">
    <ol>${L.song.lines.map(([en, v]) => `<li>${say(en, v)}</li>`).join("")}</ol></div>
    <button type="button" class="btn" data-say="${esc(L.song.lines.map((l) => l[0]).join(" "))}">${icon("play")}<span>Hear the whole song${vi("Nghe cả bài")}</span></button>
    <div class="listenfor"><p>Tap the hobby words you hear.${vi("Chạm từ chỉ sở thích em nghe thấy.")}</p>${L.song.listenFor.map((t) => `<button type="button" class="chip" data-toggle aria-pressed="false">${esc(t)}</button>`).join("")}</div>${src(L.song)}</section>`;
  const chantHtml = (L) => `<section class="block chant">${sign(L.chant.title, L.chant.titleVi, "music")}<div class="sheet"><img src="${L.chant.image}" alt="">
    <ol>${L.chant.lines.map(([en, v]) => `<li>${say(en, v)}</li>`).join("")}</ol></div>${src(L.chant)}
    ${L.cloze ? `${sign("Complete the words", "Điền chữ còn thiếu", "pencil", "sub")}<ul class="cloze">${L.cloze.map(([gapped, word, p, sound]) => `<li><img src="${img(p)}" alt=""><b class="gap" data-gap="${esc(gapped)}" data-word="${esc(word)}">${esc(gapped)}</b>
      <p>${["a_e", "i_e", "o_e", "u_e"].map((s) => `<button type="button" class="chip" data-cloze="${esc(s)}" data-ok="${s === sound}">${s}</button>`).join("")}</p></li>`).join("")}</ul>` : ""}</section>`;
  const readingHtml = (L) => { const R = L.reading; return `<section class="block reading">${sign(R.title, R.titleVi, "book")}<p class="lead">${esc(R.topic)}${vi(R.topicVi)}</p>
    <ul class="pals">${R.posts.map((p) => `<li class="pal"><img src="${p.image}" alt="${esc(p.who)}"><h4>${esc(p.who)}</h4>${say(p.en, p.vi)}</li>`).join("")}</ul>
    ${sign("Who is it?", "Đó là ai?", "question", "sub")}<ul class="who">${R.who.map((q) => `<li><p>${esc(q.line)}${vi(q.vi)}</p><p>${R.posts.map((p) => `<button type="button" class="chip" data-who="${esc(p.who)}" data-ok="${p.who === q.answer}">${esc(p.who)}</button>`).join("")}</p><p class="feedback" aria-live="polite" data-proof="${esc(q.proof)}"></p></li>`).join("")}</ul>${src(R)}</section>`; };
  function listenHtml(L) {
    const Lr = L.listening, choices = Lr.people.map((p) => [p.answer, p.pic]);
    return `<section class="block listen">${sign(Lr.title, Lr.titleVi, "ear")}<ul class="heard">${Lr.people.map((p) => `<li><img src="${p.image}" alt="${esc(p.who)}"><h4>${esc(p.who)}</h4>
      <button type="button" class="btn" data-say="${esc(K.plain(p.say))}">${icon("speaker")}<span>Listen${vi("Nghe")}</span></button>
      <p class="pics">${[...choices].sort((a, b) => a[0].localeCompare(b[0])).map(([a, pic]) => `<button type="button" class="pick" data-match="${esc(a)}" data-ok="${a === p.answer}"><img src="${pic}" alt=""><span>${esc(a)}</span></button>`).join("")}</p><p class="feedback" aria-live="polite"></p></li>`).join("")}</ul>${src(Lr)}</section>`;
  }
  const writeHtml = (L) => { const W = L.writing; return `<section class="block writing">${sign(W.title, W.titleVi, "pencil")}<div class="sheet"><img src="${W.image}" alt="">
      <ol>${W.model.map((s, i) => `<li>${say(s, W.modelVi[i])}</li>`).join("")}</ol></div>
      <div class="myemail"><p>Now write your own email. Say it aloud.${vi("Viết email của em rồi đọc to.")}</p>${W.frame.map((f) => `<p class="frame">${esc(f).split("___").map((t, i, all) => `${t}${i < all.length - 1 ? '<input type="text" aria-label="Your word" autocomplete="off">' : ""}`).join("")}</p>`).join("")}</div>
      <div class="caps"><p>Fix the capital letters.${vi("Sửa chữ viết hoa.")}</p><p class="caps-text">${esc(W.caps.text)}</p><button type="button" class="btn" data-caps="${esc(W.caps.answer)}">${icon("check")}<span>Show the answer${vi("Xem đáp án")}</span></button></div>${src(W)}</section>`; };

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    let body;
    if (p.choices) body = `<div class="answers">${p.choices.map((c) => `<button type="button" class="answer" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.tiles) body = `<div class="built" data-built aria-label="Your sentence"></div><div class="answers">${p.tiles.map((t) => `<button type="button" class="answer" data-tile="${esc(t)}">${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn small" data-reset>Start again${vi("Làm lại")}</button>`;
    else body = `<div class="answers"><input type="text" aria-label="Your answer" autocomplete="off" data-type><button type="button" class="btn small" data-check>Check${vi("Kiểm tra")}</button></div>`;
    return `<article class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}<div>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-text">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></article>`;
  }

  /* ---------- lesson, review, bank, games ---------- */
  function renderLesson(L) {
    const qs = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 4 });
    const i = LESSONS.indexOf(L), next = LESSONS[i + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="lesson-head"><img src="${L.stop}" alt=""><div><p class="stopno">Stop ${esc(L.id)} · Student Book page ${L.page}</p><h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${vocab(L)}
      ${L.story ? storyHtml(L) : ""}
      ${L.reading ? readingHtml(L) : ""}
      ${grammar(L)}
      ${L.song ? songHtml(L) : ""}${L.chant ? chantHtml(L) : ""}${L.listening ? listenHtml(L) : ""}${L.writing ? writeHtml(L) : ""}
      <section class="block" data-pea="practice">${sign("Your turn", "Đến lượt em", "pencil")}<div class="qs">${qs.map(question).join("")}</div></section>
      <p class="onward">${next ? `<button type="button" class="btn btn-go" data-go="lesson-${next.id}">${icon("boots")}<span>Next stop: ${esc(nice(next.title))}${vi("Trạm tiếp theo")}</span></button>`
        : `<button type="button" class="btn btn-go" data-go="review">${icon("blanket")}<span>Go to the picnic blanket${vi("Đến khăn picnic")}</span></button>`}</p>
    </section>`;
  }

  const FINAL = () => {
    const all = K.questions({ modes: ["mc", "tf"], shuffle: false }).filter((q) => !(U.final.skip || []).includes(q.id));
    return K.interleave(all.filter((_, i) => i % 3 === 0)).slice(0, U.collect.items.length);
  };
  const blanketState = () => store.get("blanket", { done: 0 });
  function blanket() {
    const C = U.collect, st = blanketState(), list = FINAL(), n = Math.min(st.done, C.items.length);
    return `<div class="blanket"><ul class="stickers" aria-label="Stickers">${C.items.map((it, i) => `<li class="${i < n ? "is-won" : ""}">${i < n ? `<img src="${it.image}" alt="${esc(it.word)}"><span>${esc(it.word)}</span>` : icon("lock")}</li>`).join("")}</ul></div>
      <p class="count">${esc(K.fill(C.board, { n, total: C.items.length }))}${vi(K.fill(C.boardVi, { n, total: C.items.length }))}</p>
      ${n >= C.items.length || n >= list.length ? `<div class="finish">${icon("star")}<p><b>${esc(C.all)}</b>${vi(C.allVi)}</p><button type="button" class="btn" data-again>${icon("reset")}<span>${esc(C.again)}${vi(C.againVi)}</span></button></div>`
        : `<p class="how">${esc(C.how)}${vi("Trả lời để dán một sticker lên khăn.")}</p><div class="final-q">${question(list[n])}</div>`}`;
  }
  const renderReview = () => `<section class="block" data-pea="review" aria-labelledby="h-rev">${sign("The picnic blanket", "Ôn tập cả bài", "blanket")}<h2 id="h-rev" class="sr">Big review</h2>
    <p class="lead">${esc(U.final.intro)}${vi(U.final.introVi)}</p><div data-blanket>${blanket()}</div>
    ${sign("Say it from every stop", "Nói lại câu ở mỗi trạm", "speaker", "sub")}<ul class="cues">${U.final.summary.map((s) => `<li><span class="post-no">${s.lesson}</span>${say(s.cue, s.cueVi)}${s.reply ? say(s.reply, s.replyVi) : ""}${s.key ? `<p class="key">${esc(s.key)}${vi(s.keyVi)}</p>` : ""}</li>`).join("")}</ul></section>`;
  const renderBank = () => {
    const list = K.questions({ lesson: bankLesson, shuffle: false });
    return `<section class="block" data-pea="bank">${sign("Question basket", "Ngân hàng câu hỏi", "basket")}
      <p class="filters" role="group" aria-label="Choose a lesson">${[["all", "All"], ...LESSONS.map((L) => [L.id, `Stop ${L.id}`])].map(([v, t]) => `<button type="button" class="chip" data-bank="${v}" aria-pressed="${bankLesson === v}">${t}</button>`).join("")}</p>
      <p class="count">${list.length} questions${vi(`${list.length} câu hỏi`)}</p><div class="qs">${list.map(question).join("")}</div></section>`;
  };
  const renderGames = () => `<section class="block" data-pea="games">${sign("Review games", "Trò chơi ôn tập", "dice")}<div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(view.replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }

  /* the shared games write a few glyphs of their own (team animals, ticks, flags) and use their own knights and castle:
     in this unit every one of them is replaced by one of this unit's picture files */
  const CRESTS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  const GLYPH = { "✓": "check", "✕": "cross", "←": "arrow-left", "⚑": "flag", "★": "star", ...Object.fromEntries(CRESTS.map((c, i) => [c, `team-${i + 1}`])) };
  const GLYPH_RE = new RegExp(`(${Object.keys(GLYPH).join("|")})`, "u");
  const SWAP = { "knight-player": "game-picnic-a", "knight-rival": "game-picnic-b", "castle-goal": "game-goal" };
  function dress(host) {
    host.querySelectorAll("img").forEach((im) => {
      const k = Object.keys(SWAP).find((n) => (im.getAttribute("src") || "").includes(n));
      if (k) im.setAttribute("src", img(SWAP[k]));
    });
    const walker = document.createTreeWalker(host, 4 /* text nodes */);
    const hits = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (GLYPH_RE.test(n.nodeValue) && !n.parentNode.closest("option,select")) hits.push(n);
    hits.forEach((n) => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(new RegExp(GLYPH_RE.source, "gu")).forEach((part) => {
        if (!part) return;
        if (GLYPH[part]) { const im = document.createElement("img"); im.className = "ic game-ic"; im.src = img(`icon-${GLYPH[part]}`); im.alt = ""; frag.appendChild(im); }
        else frag.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(frag, n);
    });
  }
  let observer = null;
  function mountGames() {
    const host = $("#gamesHost");
    if (!host) return;
    const C = U.theme.colors;
    const covers = Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, icon(`game-${g}`, "ic cover-ic")]));
    K.games.mount(host, { colors: { deep: C.deep, accent: C.accent1, accentEdge: "#c8902a", paper: C.paper, card: "#fffdf6", line: "#e6d5b0", cool: C.accent4, good: C.accent2, bad: "#a3332f", wood: "#8a5a33", display: '"Mali", cursive', read: '"Quicksand", sans-serif' }, covers });
    if (observer) observer.disconnect();
    if (window.MutationObserver && host.querySelectorAll) {
      observer = new MutationObserver(() => { observer.disconnect(); dress(host); observer.observe(host, { childList: true, subtree: true, characterData: true }); });
      dress(host);
      observer.observe(host, { childList: true, subtree: true, characterData: true });
    }
  }

  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") mountGames();
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* ---------- the grammar slides: pages of a trail map ---------- */
  const line = (s, sl = {}) => `<p class="sl-line">${K.slides.marked(s, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="map${pics.length ? "" : " no-pic"}">
      <div class="map-top"><p>${esc(nice((v.L && v.L.title) || ""))}</p><button type="button" class="round" data-deck="close" aria-label="Close">${icon("close")}</button></div>
      <div class="map-body">${pics.length ? `<div class="map-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="map-text">
        ${sl.top ? `<p class="map-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="sl-line"><span class="blk">${esc(nice(sl.pair[0]))}</span> <span class="mk">${esc(sl.mark || "=")}</span> <span class="blk">${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="wrong">${icon("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="piece"><b>${esc(nice(sl.piece))}</b> = ${vi(sl.means)}</p>` : ""}
        ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" class="btn" data-deck="reveal">${icon("eye")}<span>Show the answer${vi("Xem đáp án")}</span></button>`}` : ""}
        ${!sl.hot && sl.vi ? `<p class="map-vi">${vi(sl.vi)}</p>` : ""}
        </div></div>
      <ol class="map-trail" aria-hidden="true">${Array.from({ length: v.total }, (_, i) => `<li class="${i <= v.at ? "is-past" : ""}">${i === v.at ? icon("boots", "ic") : ""}</li>`).join("")}</ol>
      <p class="map-nav"><button type="button" class="btn" data-deck="back"${v.first ? " disabled" : ""}>${icon("arrow-left")}<span>Back</span></button>
        <button type="button" class="btn" data-deck="say">${icon("speaker")}<span>Listen</span></button><span>${v.at + 1} / ${v.total}</span>
        <button type="button" class="btn btn-go" data-deck="next"><span>${v.last ? "Done" : "Next"}</span>${icon("arrow-right")}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide });

  /* ---------- events ---------- */
  const tries = new Map();
  function feedback(box, ok, q) {
    const f = $(".feedback", box);
    if (ok) {
      f.innerHTML = `${icon("check")}<span>Yes! Well done.${vi("Đúng rồi!")}</span>`;
      box.classList.add("is-done");
      store.tick("practice", q.id);
      K.say(K.spoken(q));
      if (box.closest("[data-blanket]")) {
        const st = blanketState(); store.set("blanket", { done: st.done + 1 });
        setTimeout(() => { const host = $("[data-blanket]"); if (host) host.innerHTML = blanket(); }, 1100);
      }
      return;
    }
    const n = (tries.get(q.id) || 0) + 1; tries.set(q.id, n);
    f.innerHTML = `${icon("cross")}<span>${n >= 2 ? `The answer: ${esc(nice(q.answer))}` : esc(nice(q.hint || "Try again."))}${vi(n >= 2 ? "Đáp án ở trên." : "Thử lại nhé.")}</span>`;
  }
  const qOf = (el) => { const box = el.closest("[data-q]"); return box && [box, K.questions().find((x) => x.id === box.dataset.q)]; };

  document.addEventListener("click", (e) => {
    const t = (s) => e.target.closest(s);
    const sb = t("[data-slides]");
    if (sb) { deck.open(sb.dataset.slides, { step: sb.dataset.step, from: sb }); return; }
    const go = t("[data-go]");
    if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); return; }
    const word = t("[data-word]");
    if (word) {
      store.tick("heard", word.dataset.word);
      word.closest(".plate").classList.add("is-heard");
      const L = K.lesson(word.dataset.word.split(":")[0]);
      const c = $(`[data-count="${L.id}"]`); if (c) c.innerHTML = `${heardIn(L)} / ${L.words.length} heard${vi("đã nghe")}`;
      $("#nav").innerHTML = renderNav();
      return;
    }
    const pk = t("[data-pick]");
    if (pk) { const L = K.lesson(pk.dataset.pick); picks[L.id][+pk.dataset.i] = +pk.dataset.j; $(`[data-builder="${L.id}"]`).innerHTML = builderBody(L); return; }
    const a = t("[data-answer]");
    if (a) { const x = qOf(a); if (x) { const ok = K.judge(x[1], a.dataset.answer); a.classList.add(ok ? "is-right" : "is-wrong"); feedback(x[0], ok, x[1]); } return; }
    const tile = t("[data-tile]");
    if (tile) {
      const x = qOf(tile); if (!x) return;
      const built = $("[data-built]", x[0]);
      const span = document.createElement("span"); span.textContent = tile.textContent; span.dataset.word = tile.dataset.tile; built.appendChild(span);
      tile.disabled = true;
      if (x[0].querySelectorAll("[data-tile]:not(:disabled)").length === 0) feedback(x[0], K.judge(x[1], [...built.children].map((c) => c.dataset.word)), x[1]);
      return;
    }
    const reset = t("[data-reset]");
    if (reset) { const box = reset.closest("[data-q]"); $("[data-built]", box).innerHTML = ""; box.querySelectorAll("[data-tile]").forEach((b) => { b.disabled = false; }); $(".feedback", box).innerHTML = ""; return; }
    const check = t("[data-check]");
    if (check) { const x = qOf(check); if (x) feedback(x[0], K.judge(x[1], $("[data-type]", x[0]).value), x[1]); return; }
    const tog = t("[data-toggle]");
    if (tog) { tog.setAttribute("aria-pressed", tog.getAttribute("aria-pressed") === "true" ? "false" : "true"); return; }
    const cz = t("[data-cloze]");
    if (cz) {
      const li = cz.closest("li"), gap = $("[data-gap]", li), ok = cz.dataset.ok === "true";
      cz.classList.add(ok ? "is-right" : "is-wrong");
      if (ok) { gap.textContent = gap.dataset.word; K.say(gap.dataset.word); }
      return;
    }
    const who = t("[data-who]");
    if (who) {
      const li = who.closest("li"), f = $(".feedback", li), ok = who.dataset.ok === "true";
      who.classList.add(ok ? "is-right" : "is-wrong");
      f.innerHTML = ok ? `${icon("check")}<span>“${esc(f.dataset.proof)}”</span>` : `${icon("cross")}<span>Read again.${vi("Đọc lại nhé.")}</span>`;
      return;
    }
    const m = t("[data-match]");
    if (m) {
      const li = m.closest("li"), ok = m.dataset.ok === "true";
      m.classList.add(ok ? "is-right" : "is-wrong");
      $(".feedback", li).innerHTML = ok ? `${icon("check")}<span>Yes!${vi("Đúng rồi!")}</span>` : `${icon("cross")}<span>Listen again.${vi("Nghe lại nhé.")}</span>`;
      return;
    }
    const caps = t("[data-caps]");
    if (caps) { $(".caps-text", caps.parentNode).textContent = caps.dataset.caps; return; }
    const bank = t("[data-bank]");
    if (bank) { bankLesson = bank.dataset.bank; show("bank", { scroll: false }); return; }
    if (t("[data-again]")) { store.set("blanket", { done: 0 }); tries.clear(); $("[data-blanket]").innerHTML = blanket(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) { const x = qOf(e.target); if (x) feedback(x[0], K.judge(x[1], e.target.value), x[1]); }
  });
  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const first = typeof location !== "undefined" ? decodeURIComponent((location.hash || "").slice(1)) : "";   // index.html#games opens the games
  show(first, { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
