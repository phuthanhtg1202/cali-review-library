/* Baby Genius Bureau: this unit's own design.
   A little detective bureau on watercolour paper. Lessons are family case files on a side rail, words are evidence
   photos, grammar is the detective's case notes, photos turn from "then" to "now", and the big review is a line-up of
   nine babies: every right answer gives a was / had clue until only Mia is left.
   Nothing here is drawn in code: every picture and icon is a file in assets/img/ (see ART-PROMPTS.md). */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(t)}</${tag}>` : "");
  /* an icon is always a picture file; the words beside it say what it does */
  const icon = (name, cls = "ico") => `<img class="${cls}" src="assets/img/icons/${name}.webp" alt="" aria-hidden="true">`;
  const LESSONS = K.lessons;
  const EXTRA = [["review", "The line-up", "Tìm bé Mia", "lineup"], ["bank", "Question desk", "Bàn câu hỏi", "desk"], ["games", "Games", "Trò chơi", "games"]];
  const VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), ...EXTRA.map((x) => x[0])];
  let current = VIEWS[0];
  const C = U.theme.colors;

  /* ---------- small pieces ---------- */
  const blocks = (src) => K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`));
  const listen = (en, viText, cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${icon("listen")}<span><span class="say-en">${esc(nice(en))}</span>${vi(viText)}</span></button>`;
  const sheet = (cls, pea, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${pea ? ` data-pea="${pea}"` : ""}${extra}>
      <h3>${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-card">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="btn btn-main" type="button" data-go="lesson-1">${icon("folder-1")}<span>${esc(H.start)}${vi("Mở hồ sơ 1")}</span></button>
      </div>`;
  }

  /* ---------- the case rail ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const files = LESSONS.map((L) => `<li><button type="button" class="file" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        ${icon(`folder-${L.id}`, "file-ico")}<span class="file-text"><b>File ${esc(L.id)}</b> ${esc(nice(L.title))}<small><span data-heard="${esc(L.id)}">${heardIn(L)}</span>/${L.words.length} words heard</small></span></button></li>`).join("");
    const more = EXTRA.map(([v, t, tv, ic]) => `<li><button type="button" class="file is-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${icon(ic, "file-ico")}<span class="file-text"><b>${t}</b>${vi(tv)}</span></button></li>`).join("");
    return `<ol class="files">${files}${more}</ol>`;
  }

  /* ---------- evidence photos (words) ---------- */
  function evidence(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="photo${heard ? " is-heard" : ""}"><button type="button" data-say="${esc(K.plain(w.say || w.word))}" data-word="${esc(key)}">
        <img class="photo-pic" src="${w.image}" alt="" loading="lazy">
        <span class="photo-word">${esc(nice(w.word))}</span>${vi(w.vi)}
        <span class="photo-mark">${icon("check")}<span>Heard</span></span></button>
      <p class="photo-model">${listen(w.model, w.modelVi, "say say-small")}</p></li>`;
  }
  const vocab = (L) => sheet("evidence", "vocab", "Words in this file", "Từ trong hồ sơ",
    `<p class="how">Tap a photo to hear the word.${vi("Chạm vào ảnh để nghe từ.")}</p>
     <ul class="photos">${L.words.map((w) => evidence(w, L)).join("")}</ul>`);

  /* ---------- case notes (grammar) ---------- */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why]) => `<li><span class="a-from">${esc(nice(a))}</span>
      <span class="a-to">${icon("arrow", "ico a-ico")}<span class="sr">becomes</span><b>${esc(nice(b))}</b></span><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  const formula = (f) => String(f || "").split("\n").map((row) => `<p class="formula">${row.split(/\s*→\s*/).map((part) =>
    part.split(/\s*\+\s*/).map((p) => `<span class="slot">${esc(nice(p))}</span>`).join('<span class="plus">+</span>')).join(`${icon("arrow", "ico f-ico")}<span class="sr">then</span>`)}</p>`).join("");
  function notes(L) {
    const g = L.grammar, steps = g.steps || [];
    return sheet("notes", "grammar", g.title, g.titleVi,
      `<ol class="steps">${steps.map((s, i) => `<li class="step">
          <div class="step-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="step-body"><p class="step-no">${esc(nice(s.step))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
            <p class="reason">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="btn btn-ghost" data-slides="${esc(L.id)}" data-step="${i + 1}">${icon("step")}<span>Step by step${vi("Xem từng bước")}</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- sentence maker ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers[0].options[p[0]] || {}).image || L.stop;
    return sheet("maker", "", "Make a sentence", "Ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       ${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- then and now: photos that turn over ---------- */
  function thenNow(L) {
    return sheet("flips", "", "Then and now", "Ngày ấy và bây giờ",
      `<p class="how">Look at the old photo and guess who it is. Turn it to see them now.${vi("Nhìn ảnh cũ và đoán xem là ai. Lật lên để xem bây giờ.")}</p>
       <ul class="flip-row">${L.thenNow.map((t) => `<li><button type="button" class="flip" data-flip aria-pressed="false" data-then="${esc(K.plain(t.thenLine))}" data-now="${esc(K.plain(t.nowLine))}">
           <span class="flip-inner">
             <span class="face face-then"><img src="${t.then}" alt="An old photo" loading="lazy"><span class="flip-tag">Then${vi("Hồi đó")}</span><span class="flip-line">${esc(nice(t.thenLine))}${vi(t.thenVi)}</span></span>
             <span class="face face-now"><img src="${t.now}" alt="${esc(t.who)} now" loading="lazy"><span class="flip-tag">${esc(t.who)}, now${vi(`${t.vi}, bây giờ`)}</span><span class="flip-line">${esc(nice(t.nowLine))}${vi(t.nowVi)}</span></span>
           </span><span class="flip-turn">${icon("flip")}<span>Turn the photo${vi("Lật ảnh")}</span></span></button></li>`).join("")}</ul>`);
  }

  /* ---------- story, song, chant, poem, listening, writing ---------- */
  function storyBlock(st) {
    return sheet("album", "story", st.title, st.titleVi,
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
        <div class="talk"><p class="panel-no">${i + 1}</p>${p.lines.map(([who, en, v]) => `<div class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v)}</div>`).join("")}</div></li>`).join("")}</ol>`);
  }
  const lit = (text, words) => esc(nice(text)).replace(new RegExp(`(^|[^A-Za-z’])(${words.map((x) => nice(x)).join("|")})(?![A-Za-z’])`, "gi"), "$1<b>$2</b>");
  function songBlock(S) {
    const all = S.verses.flat();
    return sheet("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<img class="wide" src="${S.image}" alt="" loading="lazy">
       <p class="how">${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <button type="button" class="btn btn-ghost" data-read="${esc(JSON.stringify(all.map((l) => K.plain(l[0]))))}">${icon("listen")}<span>Hear the whole song${vi("Nghe cả bài")}</span></button>
       <div class="verses">${S.verses.map((v) => `<ol class="verse">${v.map(([en, t]) => `<li><button type="button" class="line" data-say="${esc(K.plain(en))}">${lit(en, S.listenFor)}${vi(t)}</button></li>`).join("")}</ol>`).join("")}</div>
       <p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`);
  }
  function chantBlock(H) {
    return sheet("chant", "", `Chant: ${H.title}`, H.titleVi,
      `<img class="wide" src="${H.image}" alt="" loading="lazy">
       <ol class="verse">${H.lines.map(([en, t]) => `<li><button type="button" class="line" data-say="${esc(K.plain(en))}">${lit(en, H.sounds)}${vi(t)}</button></li>`).join("")}</ol>
       <p class="source">${esc(H.source)}${vi(H.sourceVi)}</p>`);
  }
  function poemBlock(R) {
    return sheet("poem", "", `Poem: ${R.title}`, `Bài thơ: ${R.titleVi}`,
      `<p class="topic">${esc(nice(R.topic))}${vi(R.topicVi)}</p>
       <button type="button" class="btn btn-ghost" data-read="${esc(JSON.stringify(R.verses.flatMap((v) => v.lines.map((l) => K.plain(l[0])))))}">${icon("listen")}<span>Hear the whole poem${vi("Nghe cả bài thơ")}</span></button>
       <ol class="stanzas">${R.verses.map((v) => `<li><img src="${v.image}" alt="" loading="lazy"><ol class="verse">${v.lines.map(([en, t]) => `<li><button type="button" class="line" data-say="${esc(K.plain(en))}">${esc(nice(en))}${vi(t)}</button></li>`).join("")}</ol></li>`).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`);
  }
  function listenBlock(N) {
    return sheet("radio", "", `Listen: ${N.title}`, `Nghe: ${N.titleVi}`,
      `<div class="radio-top"><img src="${N.image}" alt="" loading="lazy">
         <div><p class="how">Listen first. Then check each fact.${vi("Nghe trước, rồi kiểm tra từng câu.")}</p>
         <button type="button" class="btn btn-main" data-read="${esc(JSON.stringify(N.lines.map((l) => K.plain(l[0]))))}">${icon("listen")}<span>Play ${esc(N.speaker)}’s words${vi("Nghe bạn Leo nói")}</span></button></div></div>
       <ol class="facts">${N.facts.map((f) => `<li class="fact" data-answer-is="${f.answer}"><p>${esc(nice(f.line))}</p>
         <div class="fact-btns"><button type="button" data-fact="True">True</button><button type="button" data-fact="False">False</button></div>
         <p class="feedback" aria-live="polite" data-fix="${esc(nice(f.fix || ""))}"></p></li>`).join("")}</ol>
       <details class="script"><summary>Read the words${vi("Xem lời")}</summary>${N.lines.map(([en, t]) => listen(en, t)).join("")}</details>
       <p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`);
  }
  const wr = [0, 0, 0];
  function writeBlock(W) {
    const [who, whoVi, pro] = W.who[wr[0]], [like, likeVi] = W.like[wr[1]], [had, hadVi] = W.had[wr[2]];
    const lines = [[`This is ${who.charAt(0).toLowerCase()}${who.slice(1)}.`, `Đây là ${whoVi.toLowerCase()}.`], [`${pro} was ${like}.`, `Hồi đó ${whoVi.toLowerCase()} ${likeVi}.`], [`${pro} had ${had}.`, `${whoVi} có ${hadVi}.`]];
    const row = (k, label, labelVi, opts) => `<div class="pick-row" role="group" aria-label="${label}"><p class="pick-label">${label}${vi(labelVi)}</p><div class="pick-opts">${opts.map((o, j) => `<button type="button" class="pick" data-write="${k}" data-opt="${j}" aria-pressed="${wr[k] === j}"><span>${esc(o[0])}</span></button>`).join("")}</div></div>`;
    return sheet("write", "", `Write: ${W.title}`, `Viết: ${W.titleVi}`,
      `<img class="wide" src="${W.image}" alt="" loading="lazy">
       <p class="how">${esc(W.note)}${vi(W.noteVi)}</p>
       ${row(0, "Who?", "Ai?", W.who)}${row(1, "What was he or she like?", "Hồi đó thế nào?", W.like)}${row(2, "What did he or she have?", "Có gì?", W.had)}
       <div class="my-lines">${lines.map(([en, t]) => listen(en, t)).join("")}</div>`, " data-write-board");
  }

  /* ---------- practice and questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-ghost" data-check>Check${vi("Kiểm tra")}</button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-ghost" data-check>Check${vi("Kiểm tra")}</button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceAt = {};
  const practiceOf = (L) => K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false });
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0, done = store.ticked("done");
    return sheet("practice", "practice", "Your turn", "Đến lượt em",
      `<p class="q-count">Question ${i + 1} of ${list.length}${vi(`Câu ${i + 1}/${list.length}`)} <span class="q-done">${list.filter((q) => done.has(q.id)).length} right${vi("câu đúng")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`, ` data-practice-board="${esc(L.id)}"`);
  }
  const oops = (o) => sheet("oops", "", "Spot the mistake", "Tìm lỗi sai",
    `<p class="oops-wrong">${icon("cross")}<s>${esc(nice(o.wrong))}</s></p>
     <p class="oops-right">${icon("check")}${listen(o.right, o.rightVi || "")}</p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="file-head"><img class="file-pic" src="${L.stop}" alt="">
        <div><h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p>
          <p class="file-meta">File ${esc(L.id)}, Student Book page ${esc(L.page)}${vi(`Sách học sinh trang ${L.page}`)}</p></div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.reading ? poemBlock(L.reading) : ""}${L.listen ? listenBlock(L.listen) : ""}
      ${vocab(L)}${notes(L)}${L.builder ? maker(L) : ""}${L.thenNow ? thenNow(L) : ""}
      ${L.song ? songBlock(L.song) : ""}${L.chant ? chantBlock(L.chant) : ""}${L.writing ? writeBlock(L.writing) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" class="btn btn-main" data-go="${next}">${icon("next")}<span>${next === "review" ? "Go to the line-up" : `Open file ${LESSONS[n + 1].id}`}${vi(next === "review" ? "Đi tìm bé Mia" : `Mở hồ sơ ${LESSONS[n + 1].id}`)}</span></button></p>
    </section>`;
  }

  /* ---------- the line-up (big review) ---------- */
  const COL = U.collect, ITEMS = COL.items, F = U.final;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const ruled = () => store.ticked("ruled");
  const caseQ = () => POOL[store.get("caseAt", 0) % POOL.length];
  function lineup() {
    const f = ruled(), solved = f.size >= ITEMS.length, last = f.size ? ITEMS[f.size - 1] : null;
    let k = 0;
    const photos = F.order.map((o) => {
      const mia = o === ITEMS.length, it = mia ? { image: F.mia, word: "Mia" } : ITEMS[o], out = !mia && f.has(String(o));
      k += 1;
      return `<li class="suspect${out ? " is-out" : ""}${mia && solved ? " is-mia" : ""}"><img src="${it.image}" alt="${esc(mia && solved ? "Baby Mia" : `Baby photo ${k}`)}">
        <span class="s-tag">${out ? `${icon("cross")}<span>Not Mia</span>` : mia && solved ? `${icon("star")}<span>Mia!</span>` : `<span>Baby ${k}</span>`}</span></li>`;
    }).join("");
    return `<div class="case${solved ? " is-solved" : ""}" id="case">
      <ol class="suspects">${photos}</ol>
      <div class="momo-says"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}">
        <div aria-live="polite"><p class="clue">${last ? esc(nice(last.clue)) : esc(nice(U.guide.hello))}${vi(last ? last.clueVi : "Mình cùng tìm em bé thông minh nào!")}</p>
          <p class="case-count">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${solved ? `<div class="solved"><img src="${F.stop}" alt="Mia and her family celebrate">
          <p class="solved-big">${esc(COL.all)}${vi(COL.allVi)}</p><p>${esc(nice(COL.finish))}${vi("Hồ sơ đã khép lại. Bạn ấy từng là một em bé thông minh!")}</p>
          <button type="button" class="btn btn-main" data-case-reset>${esc(COL.again)}${vi(COL.againVi)}</button></div>`
        : `<div class="q-card" data-flow="case"><p class="how">${esc(COL.how)}${vi("Trả lời đúng để nhận manh mối.")}</p>${question(caseQ())}</div>`}</div>`;
  }
  function renderReview() {
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="file-head"><img class="file-pic" src="${F.stop}" alt=""><div><h2 id="h-review">The line-up: which baby is Mia?${vi("Em bé nào là Mia?")}</h2><p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${lineup()}
      ${sheet("recap", "", "One line from every file", "Mỗi hồ sơ một câu", `<ol class="recap-list">${F.summary.map((s, i) => `<li>${icon(`folder-${i + 1}`, "file-ico")}<div><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></div></li>`).join("")}</ol>`)}
      <details class="again"><summary>Read the story again${vi("Đọc lại truyện")}</summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question desk and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    const opts = [["all", "All files"], ...LESSONS.map((L) => [L.id, `File ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]];
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question desk${vi("Bàn câu hỏi")}</h2>
      <label>File${vi("Hồ sơ")} <select id="bankFilter">${opts.map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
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
    if (current === "games") {
      const covers = Object.fromEntries(["match", "fill", "trail", "joust"].map((g) => [g, `<img class="cover-ico" src="assets/img/icons/game-${g}.webp" alt="">`]));
      K.games.mount($("#gamesHost"), { covers, colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c28f1f", cool: C.accent4, good: C.accent2, bad: C.accent4, display: "Bellota", read: "Andika" } });
    }
    if (scroll) { $("#desk").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar slides: the pages of the case notebook ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="case-note">
      <header><p>${icon(`folder-${L.id || 1}`, "file-ico")}<span>File ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</span></p><button type="button" class="note-x" data-deck="close" aria-label="Close">${icon("close")}<span>Close</span></button></header>
      <article class="note-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="note-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="note-text">${sl.top ? `<p class="note-head">${esc(nice(sl.top))}</p>` : ""}
          ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span>${sl.mark === "↔" ? "<b>and</b>" : sl.mark === "→" ? `${icon("arrow", "ico f-ico")}<span class="sr">becomes</span>` : "<b>=</b>"}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
          ${sl.bad ? `<p class="d-bad">${icon("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
          ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
          ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
          ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}</div>` : ""}
          ${!sl.hot ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="note-nav"><button type="button" class="btn btn-ghost" data-deck="back"${v.first ? " disabled" : ""}>${icon("prev")}<span>Back</span></button>
        <button type="button" class="btn btn-ghost" data-deck="say">${icon("listen")}<span>Listen</span></button>
        <button type="button" class="btn btn-main" data-deck="next">${icon("next")}<span>${v.last ? "Done" : "Next"}</span></button></nav>
      <ol class="note-pages" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Case notes" });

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
    let msg = ok ? `${icon("check")}Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "case") {
      store.set("caseAt", store.get("caseAt", 0) + 1);
      if (ok) {
        const f = ruled(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) store.tick("ruled", String(k));
        /* draw the line-up again: one more baby is ruled out and Momo reads the clue */
        $("#case").outerHTML = lineup();
        return;
      }
      msg += ` <button type="button" class="btn btn-ghost" data-case-next>Try another${vi("Câu khác")}</button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-ghost" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"}${vi(at + 1 < n ? "Câu tiếp" : "Làm lại")}</button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".photo");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-heard="${L.id}"]`); if (got) got.textContent = heardIn(L);
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.read) { K.say(JSON.parse(d.read)); return; }
    if (d.flip != null) { const on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(on)); autoSay(on ? d.now : d.then); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.write != null) { wr[+d.write] = +d.opt; redraw("[data-write-board]", writeBlock(K.lesson("6").writing)); return; }
    if (d.fact) {
      const li = t.closest(".fact"), fb = li.querySelector(".feedback"), ok = li.dataset.answerIs === d.fact;
      t.dataset.state = ok ? "right" : "wrong";
      if (ok) { li.querySelectorAll("button").forEach((b) => { b.disabled = true; }); fb.innerHTML = `Yes!${fb.dataset.fix ? ` ${esc(fb.dataset.fix)}` : ""}`; } else { t.disabled = true; fb.innerHTML = `Listen again.${vi("Nghe lại nhé.")}`; }
      return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; redraw(`[data-practice-board="${L.id}"]`, practice(L)); return; }
    if (d.caseNext != null || d.caseReset != null) { if (d.caseReset != null) { store.set("ruled", []); store.set("caseAt", 0); } redraw("#case", lineup()); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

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
