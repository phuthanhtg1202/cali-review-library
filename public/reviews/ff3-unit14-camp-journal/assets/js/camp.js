/* Camp Journal: this unit's own design.
   A kraft-paper camp journal that follows one day: the menu is a row of clock stamps, one per lesson; words are taped
   snapshots; grammar is a torn note with its general structure and arrows; the big review sticks ten snapshots into a
   collage, one per right answer. Nothing is drawn in code: every picture and icon is a file in assets/img/
   (ART-PROMPTS.md has a prompt for each).
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const ico = (name, cls = "") => `<img class="ico${cls ? ` ${cls}` : ""}" src="assets/img/icon-${name}.webp" alt="">`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ico("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? ico("arrow", "f-then")
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const entry = (cls, land, title, titleVi, body, extra = "") => `<section class="entry ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="entry-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const tip = (en, viText) => `<p class="how">${esc(en)}${vi(viText)}</p>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <h1 class="cover-label">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${ico("start")}<span>${esc(H.start)} <span lang="vi">Mở nhật ký</span></span></button>
      </div>`;
  }

  /* ---------- the day timeline ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const days = LESSONS.map((L) => {
      const n = heardIn(L);
      return `<li><button type="button" class="stamp${n >= L.words.length ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="${esc(L.time)}, ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${ico(`day-${L.id}`, "stamp-ico")}<span class="stamp-time">${esc(L.time)}</span>
        <span class="stamp-name">${esc(nice(L.title))}</span><span class="stamp-count">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "collage", "Collage", "Tranh dán"], ["bank", "questions", "Questions", "Câu hỏi"], ["games", "games", "Games", "Trò chơi"]]
      .map(([v, i, t, tv]) => `<li class="is-extra"><button type="button" class="stamp" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>${ico(i, "stamp-ico")}<span class="stamp-name">${t}</span><span class="stamp-count" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="timeline" aria-label="The day, one entry per lesson">${days}${extra}</ol>`;
  }

  /* ---------- snapshots (words) ---------- */
  function snapshot(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="snap${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <img class="tape" src="assets/img/tape.webp" alt="">
      <button type="button" class="snap-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="snap-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="snap-word">${esc(nice(w.word))}</span><span class="snap-vi" lang="vi">${esc(w.vi)}</span>
        ${ico("check", "snap-seen")}
      </button>
      ${w.model ? `<button type="button" class="snap-line" data-say="${esc(K.plain(w.model))}">${ico("listen")}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return entry("album", "vocab", "Snapshot words", "Từ mới trong ảnh",
      `${tip("Tap a snapshot to hear it.", "Chạm vào ảnh để nghe.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="snaps" style="--cols:${L.cols || 3}">${L.words.map((w) => snapshot(w, L)).join("")}</ul>`);
  }

  /* ---------- torn notes (grammar) ---------- */
  function arrows(rows) {
    if (!rows || !rows.length) return "";
    return `<div class="structure"><p class="structure-h">General structure <span lang="vi">Cấu trúc chung</span></p>
      <ol class="arrows">${rows.map(([a, b, why], i) => `<li><span class="a-n">${i + 1}</span><span class="a-from">${esc(nice(a))}</span>${ico("arrow", "a-arrow")}<span class="sr"> becomes </span><span class="a-to">${esc(nice(b))}</span><span class="a-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>`;
  }
  function notes(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return entry("notes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="note-list">${G.steps.map((s, i) => `<li class="note">
          <div class="note-body"><h4><span class="note-no">${i + 1}</span>${esc(nice(s.title))}${vi(s.titleVi)}</h4>${formula(s.formula)}${arrows(s.arrows)}
            <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="note-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="note-go" data-slides="${esc(L.id)}" data-step="${i + 1}">${ico("next")}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div>
          <div class="note-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`);
  }

  /* ---------- the question maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean) || L.stop;
    return entry("maker", "", "Question maker", "Máy ghép câu hỏi",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story, reading, song, chant, listening, writing ---------- */
  function storyEntry(st) {
    return entry("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="panels">${st.panels.map((p, i) => `<li class="panel"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        <span class="panel-no">${i + 1}</span>${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  const truth = new Map();
  function reading(R) {
    return entry("reading", "", R.title, R.titleVi,
      `<p class="topic">${esc(R.topic)}${vi(R.topicVi)}</p>
       <ul class="ideas">${R.ideas.map(([en, pic]) => `<li><img src="${pic}" alt=""><span>${esc(en)}</span></li>`).join("")}</ul>
       <ol class="interview">${R.paras.map((p) => `<li><img src="${p.image}" alt="" loading="lazy"><div>
          <p class="ask-line">${listen(p.q, p.qVi, "say say-ask")}</p><p>${listen(p.en, p.vi, "say say-para")}</p></div></li>`).join("")}</ol>
       <h4>Right or wrong? <span lang="vi">Đúng hay sai?</span></h4>
       <ol class="truth">${R.check.map(([en, ok, proof], i) => {
         const got = truth.get(i);
         return `<li><p>${esc(nice(en))}</p><div class="truth-go">${got == null ? `<button type="button" data-truth="${i}" data-v="1">${ico("check")}<span>Right <span lang="vi">Đúng</span></span></button><button type="button" data-truth="${i}" data-v="0">${ico("cross")}<span>Wrong <span lang="vi">Sai</span></span></button>`
           : `<p class="proof ${got === ok ? "is-yes" : "is-no"}">${ico(got === ok ? "check" : "cross")}<span>${ok ? "Right" : "Wrong"}. “${esc(nice(proof))}”</span></p>`}</div></li>`;
       }).join("")}</ol><p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`, " data-reading");
  }
  const heard = new Set();
  function song(S) {
    const words = new Set(S.listenFor);
    let n = 0;
    const mark = (line) => nice(line).split(" ").map((t) => {
      const bare = t.toLowerCase().replace(/[^a-z]/g, "");
      if (!words.has(bare)) return esc(t);
      const id = n++;
      return `<button type="button" class="tapword${heard.has(id) ? " is-on" : ""}" data-tap="${id}">${esc(t)}</button>`;
    }).join(" ");
    return entry("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">${esc(S.note)}${vi(S.noteVi)}</p><div class="song-grid"><img src="${S.image}" alt="" loading="lazy"><div>
       ${S.verses.map((v) => `<div class="verse">${v.map(([en, t]) => `<p class="song-line"><span>${mark(en)}${vi(t)}</span></p>`).join("")}
         <button type="button" class="say say-verse" data-say="${esc(K.plain(v.map((l) => l[0]).join(" ")))}">${ico("listen")}<span>Hear this verse <span lang="vi">Nghe đoạn này</span></span></button></div>`).join("")}
       </div></div><p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`, " data-song-board");
  }
  function chant(T) {
    const sounds = new Set(T.sounds);
    const mark = (line) => nice(line).split(" ").map((t) => (sounds.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<b class="sound">${esc(t)}</b>` : esc(t))).join(" ");
    return entry("chant", "", `Chant: ${T.title}`, `Đọc nhịp: ${T.titleVi}`,
      `<p class="how">${esc(T.note)}${vi(T.noteVi)}</p><div class="song-grid"><img src="${T.image}" alt="" loading="lazy"><div class="verse">
       ${T.lines.map(([en, t]) => `<p class="song-line"><span>${mark(en)}${vi(t)}</span></p>`).join("")}
       <button type="button" class="say say-verse" data-say="${esc(K.plain(T.lines.map((l) => l[0]).join(" ")))}">${ico("listen")}<span>Hear the chant <span lang="vi">Nghe bài đọc nhịp</span></span></button></div></div>
       <p class="source">${esc(T.source)}${vi(T.sourceVi)}</p>`);
  }
  const dayPick = {};
  function listening(N) {
    const order = [1, 3, 0, 2];
    return entry("listening", "", N.title, N.titleVi,
      `<p class="how">${esc(N.intro)}${vi(N.introVi)}</p>
       <ol class="days">${N.days.map(([d, dv, say, , key], i) => {
         const got = dayPick[i];
         return `<li class="day${got === i ? " is-done" : ""}"><button type="button" class="say say-day" data-say="${esc(K.plain(say))}">${ico("listen")}<span>${d}${vi(dv)}</span></button>
           ${got === i ? `<p class="day-said">${esc(say)}</p>` : ""}
           <div class="day-opts">${order.map((j) => `<button type="button" data-day="${i}" data-opt="${j}" class="${got === j ? (j === i ? "is-right" : "is-wrong") : ""}" aria-label="${esc(N.days[j][4])}"${got === i ? " disabled" : ""}><img src="${N.days[j][3]}" alt=""><span>${esc(N.days[j][4])}</span></button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`, " data-listening");
  }
  function writing(W) {
    const got = store.get("writing", {});
    const done = W.lines.map(([start], i) => (got[i] != null ? `${start} ${W.lines[i][2][got[i]].replace(/^I /, "I ")}` : "")).filter(Boolean);
    return entry("writing", "", `Write: ${W.title}`, `Viết: ${W.titleVi}`,
      `<p class="how">${esc(W.how)}${vi(W.howVi)}</p><div class="song-grid"><img src="${W.image}" alt="" loading="lazy"><div>
       ${W.lines.map(([start, sv, opts], i) => `<div class="write-row" role="group" aria-label="${esc(start)}"><p><b>${esc(start)}</b>${vi(sv)}</p>
         <div class="pick-opts">${opts.map((o, j) => `<button type="button" class="pick" data-write="${i}" data-opt="${j}" aria-pressed="${got[i] === j}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
       <div class="my-page" aria-live="polite">${done.length ? `<p>${done.map(esc).join(" ")}</p>${listen(done.join(" "), "", "say say-mine")}` : `<p>Your sentences show here. <span lang="vi">Các câu của em hiện ở đây.</span></p>`}</div></div></div>
       <p class="art">${esc(W.art)}${vi(W.artVi)}</p>`, " data-writing");
  }
  function remember(o) {
    return entry("remember", "", o.wrong ? "Watch out" : "Remember", o.wrong ? "Cẩn thận" : "Ghi nhớ",
      `${o.wrong ? `<p class="oops-wrong">${ico("cross")}<s>${esc(nice(o.wrong))}</s></p>` : ""}
       <p class="oops-right">${ico("check")}${listen(o.right, o.rightVi || "", "say")}</p><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p>`);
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
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return entry("check-page", "practice", "Journal check", "Kiểm tra nhật ký",
      `<p class="count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<article class="lesson" data-pea="lesson" data-lesson="${esc(L.id)}" aria-labelledby="h-${esc(L.id)}">
      <header class="day-head">${ico(`day-${L.id}`)}<div><p class="day-time">${esc(L.time)}<span> · Student Book page ${esc(L.page)} <span lang="vi">trang ${esc(L.page)}</span></span></p>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="day-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${L.story ? storyEntry(L.story) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}${L.listening ? listening(L.listening) : ""}
      ${notes(L)}${L.builder ? maker(L) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? remember(L.oops) : ""}${practice(L)}
      <p class="turn-page"><button type="button" data-go="${next}">${ico("next")}<span>${next === "review" ? "Make my collage" : `Turn to ${LESSONS[n + 1].time}`} <span lang="vi">${next === "review" ? "Làm tranh dán" : "Lật sang trang sau"}</span></span></button></p>
    </article>`;
  }

  /* ---------- the collage (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const stuck = () => store.ticked("collage");
  const collageQ = () => POOL[store.get("collageAt", 0) % POOL.length];
  function collage() {
    const s = stuck(), full = s.size >= ITEMS.length;
    return `<div class="collage-wrap${full ? " is-full" : ""}" id="collage">
      <div class="board"><img class="board-bg" src="assets/img/collage-board.webp" alt="">
        <ol class="frames">${ITEMS.map((w, i) => {
          const on = s.has(String(i));
          return `<li class="frame${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt="${esc(nice(w.word))}"><span>${esc(nice(w.word))}</span>` : `<span class="frame-n">${i + 1}<span class="sr">, empty</span></span>`}</li>`;
        }).join("")}</ol></div>
      <div class="desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="collage-count" aria-live="polite">${esc(K.fill(COL.board, { n: s.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: s.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="collage-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-collage-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card collage-q" data-flow="collage"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(collageQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="day-head">${ico("collage")}<div><p class="day-time">Bedtime <span lang="vi">Trước khi ngủ</span></p><h2 id="h-review">My collage${vi("Tranh cắt dán của em")}</h2><p class="day-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${entry("collage-entry", "", "Stick ten snapshots", "Dán mười tấm ảnh", collage())}
      ${entry("recap", "", "One line from each entry", "Mỗi trang một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4>${ico(`day-${i + 1}`)}<span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="entry again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyEntry(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- question pages (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question pages${vi("Trang câu hỏi")}</h2>
      <label>Entry <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All entries"], ...LESSONS.map((L) => [L.id, `${L.time} ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="q-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Camp games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  const coverImg = (name) => `<img class="game-cover" src="assets/img/cover-game-${name}.webp" alt="">`;
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), {
      colors: { deep: C.deep, ink: C.ink, paper: "#fffaf0", card: "#fffaf0", accent: C.accent1, accentEdge: "#b9861f", cool: "#2b6a8c", good: C.accent2, bad: C.deep, display: "Itim", read: "Be Vietnam Pro" },
      covers: { match: coverImg("match"), fill: coverImg("fill"), trail: coverImg("trail"), joust: coverImg("joust") },
    });
    /* keep the open stamp in view along the timeline without scrolling the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .timeline"), li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the flip pages (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? (b.mark === "→" ? ico("arrow", "d-then") : `<span class="mk">${esc(nice(b.mark))}</span>`)
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="flip" data-dir="${v.dir || ""}">
      <header class="flip-top"><p>${esc(L.time || "")} ${esc(nice(L.title || ""))}</p><button type="button" class="flip-x" data-deck="close" aria-label="Close">${ico("close")}</button></header>
      <article class="flip-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="flip-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="flip-text">${sl.top ? `<p class="flip-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span>${ico("arrow", "d-then")}<span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${ico("cross")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">${ico("eye")}<span>Show the answer <span lang="vi">Xem đáp án</span></span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="flip-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ico("back")}<span>Back <span lang="vi">Lùi</span></span></button>
        <button type="button" class="flip-say" data-deck="say">${ico("listen")}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="flip-next" data-deck="next">${ico(v.last ? "check" : "next")}<span>${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></span></button></nav>
      <ol class="pages" aria-label="Page ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Page ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${i + 1}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Journal pages" });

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
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "collage") {
      if (ok) {
        const s = stuck(), k = ITEMS.findIndex((_, i) => !s.has(String(i)));
        if (k >= 0) {
          store.tick("collage", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (stuck().size >= ITEMS.length) { $("#collage").outerHTML = collage(); return; }
          const li = document.querySelectorAll(".frame")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.innerHTML = `<img src="${ITEMS[k].image}" alt="${esc(nice(ITEMS[k].word))}"><span>${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".collage-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: stuck().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: stuck().size, total: ITEMS.length }))}`;
        }
      }
      store.set("collageAt", store.get("collageAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-collage-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".snap");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".check-page").outerHTML = practice(L); return; }
    if (d.collageNext != null || d.collageReset != null) { if (d.collageReset != null) { store.set("collage", []); store.set("collageAt", 0); } $("#collage").outerHTML = collage(); return; }
    if (d.truth != null) { truth.set(+d.truth, d.v === "1"); reboard("[data-reading]", reading(K.lesson("5").reading)); return; }
    if (d.tap != null) { heard.add(+d.tap); t.classList.add("is-on"); return; }
    if (d.day != null) { dayPick[+d.day] = +d.opt; if (+d.day === +d.opt) autoSay(K.lesson("6").listening.days[+d.day][2]); reboard("[data-listening]", listening(K.lesson("6").listening)); return; }
    if (d.write != null) { const got = store.get("writing", {}); got[d.write] = +d.opt; store.set("writing", got); reboard("[data-writing]", writing(K.lesson("6").writing)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); }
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
