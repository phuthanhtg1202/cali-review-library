/* Toyworks: this unit's own design (Family and Friends 1 Unit 2 "Playtime!").
   Grandpa's old tin-toy workshop, where wind-up toys are made on the bench and handed to their owners. The menu is the
   workshop pegboard: six big brass wind-up keys, one per lesson, each turning a notch for every word heard; a fully wound
   key lights its tin tag. Words are toys in boxes with a cellophane window (a heard toy gets its own little key), grammar
   is drawn on assembly cards with bolts between the parts, the signature is the owner tags (hold a toy up to a child:
   Is this your …? Yes, it is. / No, it isn't.), and the big review is the toy parade: ten still tin toys on the shelf,
   each wound up by a right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const ENAMEL = ["red", "teal", "brass", "plum", "petrol", "coral"];
  const enamel = (i) => ENAMEL[i % ENAMEL.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TICK = '<svg class="mark is-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CROSS = '<svg class="mark is-cross" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  /* a little brass wind-up key, drawn sideways: bow (two loops), shaft, bit */
  const KEY = '<svg class="wkey" viewBox="0 0 64 32" aria-hidden="true"><path class="wkey-bow" d="M4 16c0-7 5-12 10-12s8 5 8 12-3 12-8 12S4 23 4 16zm18 0c0-7 3-12 8-12s10 5 10 12-5 12-10 12-8-5-8-12z"/><path class="wkey-shaft" d="M40 14h20v4H40z"/><path class="wkey-shaft" d="M54 18h6v6h-6z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: each part a tin plate, a bolt between the parts, an arrow before the answer */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="part">${esc(nice(c.trim()))}</span>`).join('<span class="bolt" aria-hidden="true"></span>'))).join("")}</p>`;
  /* the numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="arrow-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a riveted tin panel: every block of a lesson sits on one */
  const tin = (cls, land, title, titleVi, body, extra = "") => `<section class="tin ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="tin-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const source = (en, v) => (en ? `<p class="source">${esc(nice(en))}${vi(v)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 2 · Playtime!</span></p>
        <h1 class="landing-title">${esc(U.meta.title)}</h1>
        <p class="landing-mission"><span>Mission: find the right toy</span> <span lang="vi">Nhiệm vụ: tìm đúng đồ chơi</span></p>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${KEY}<span>${esc(H.start)} <span lang="vi">Mở cửa xưởng</span></span></button>
      </div>`;
  }

  /* ---------- the pegboard: one wind-up key per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const keys = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length, full = lit >= 1;
      return `<li><button type="button" class="peg e-${enamel(i)}${full ? " is-wound" : ""}" style="--turn:${Math.round(lit * 90 - 45)}deg" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Key ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="peg-key" aria-hidden="true"><span class="peg-bow"><img src="${L.stop}" alt=""></span><span class="peg-turn">${KEY}</span><span class="peg-shaft"></span></span>
        <span class="peg-tag" aria-hidden="true"><b>${esc(L.id)}</b><span>${esc(nice(L.title))}</span></span></button></li>`;
    }).join("");
    const extra = [["review", "Toy parade", "Diễu hành đồ chơi"], ["bank", "Parts cabinet", "Tủ câu hỏi"], ["games", "Play rug", "Thảm trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="label-plate" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="pegboard"><ol class="pegs" aria-label="Lessons">${keys}</ol><ol class="plates" aria-label="More">${extra}</ol></div>`;
  }

  /* ---------- words: toys in boxes with a cellophane window; a heard toy gets its own key ---------- */
  function toyBox(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || enamel(i);
    return `<li class="box t-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="box-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="box-window"><img src="${w.image}" alt="" loading="lazy"></span>${heard ? KEY : ""}
        <span class="box-word">${esc(nice(w.word))}</span><span class="box-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="box-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return tin("words", "vocab", "Toy shelf", "Kệ đồ chơi",
      `<p class="how">Tap a toy box to hear the word. A heard toy gets a wind-up key.${vi("Chạm vào hộp đồ chơi để nghe từ. Từ đã nghe sẽ có chìa khóa lên dây cót.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="boxes" style="--cols:${L.cols || 3}">${L.words.map((w, i) => toyBox(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: assembly cards ---------- */
  function cards(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return tin("cards", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="card-row">${G.steps.map((s, i) => `<li class="acard">
          <p class="acard-step"><span class="cog" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="acard-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="acard-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="acard-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="acard-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Build it step by step <span lang="vi">Lắp từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the owner tags (signature): hold a toy up to a child ---------- */
  const picks = {};
  const given = store.get("given", {});
  function ownerTags(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const toy = B.pickers[0].options[p[0]], who = B.pickers[1].options[p[1]], yes = r.tag === "Yes";
    const shelf = B.pickers[1].options.map((o) => `<li class="owner-shelf"><img src="${o.image}" alt=""><b>${esc(o.label)}</b><span class="gifts">${(given[o.label] || []).map((g) => `<img src="${pic(g)}" alt="${esc(g.replace(/-/g, " "))}">`).join("") || '<i class="gift-empty">…</i>'}</span></li>`).join("");
    return tin("owners", "", "Owner tags: find the right toy", "Thẻ chủ nhân: tìm đúng đồ chơi",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="ot-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="ot-toys">${B.pickers[0].options.map((o, j) => `<button type="button" class="ot-toy" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="ot-pick" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
         <div class="ot-kids">${B.pickers[1].options.map((o, j) => `<button type="button" class="ot-kid" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><img src="${o.image}" alt=""><span>${esc(o.label)}</span></button>`).join("")}</div></div>
       <div class="ot-stage">
         <figure class="ot-toy-held"><img src="${r.image || toy.image}" alt=""><span class="ot-tag" aria-hidden="true">?</span></figure>
         <div class="ot-talk">
           <button type="button" class="ot-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           <button type="button" class="ot-line is-answer${yes ? " is-yes" : " is-no"}" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(who.label)}${vi(B.answerLabelVi)}</span>${yes ? TICK : CROSS}${blocks(r.a)}${vi(r.aVi)}</button>
           ${yes ? `<button type="button" class="ot-give" data-give="${esc(L.id)}" data-who="${esc(who.label)}" data-toy="${esc(String(r.image || toy.image).replace(/^.*\/|\.webp$/g, ""))}">Give it to ${esc(who.label)} <span lang="vi">Trao cho ${esc(who.label)}</span></button>`
             : `<p class="ot-hint">Try another child.${vi("Thử hỏi bạn khác nhé.")}</p>`}
         </div></div>
       <ul class="owner-shelves" aria-label="Gift boxes">${shelf}</ul>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-owners="${esc(L.id)}"`);
  }

  /* ---------- story: tin picture plates ---------- */
  function storyBlock(st) {
    return tin("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="plates-row">${st.panels.map((p, i) => `<li class="plate"><figure><span class="plate-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- the song (Lesson 3): tap each toy when you hear it; then our chant ---------- */
  const songHeard = new Set(store.get("songHeard", []));
  function song(S, L) {
    const W = L.words.filter((w) => S.listenFor.includes(w.word));
    const C2 = S.chant;
    return tin("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-head"><img src="${S.image}" alt="" loading="lazy"><div><p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">${esc(S.note)}${vi(S.noteVi)}</p></div></div>
       <ul class="song-shelf">${W.map((w) => `<li><button type="button" class="song-toy${songHeard.has(w.word) ? " is-on" : ""}" data-song-toy="${esc(w.word)}" aria-pressed="${songHeard.has(w.word)}"><img src="${w.image}" alt=""><b>${esc(w.word)}</b>${songHeard.has(w.word) ? TICK : ""}</button></li>`).join("")}</ul>
       <p class="got" aria-live="polite">${songHeard.size} of ${W.length} toys heard in the song <span lang="vi">đồ chơi đã nghe trong bài hát</span>${songHeard.size ? ` <button type="button" class="link-btn" data-song-reset>Again <span lang="vi">Nghe lại</span></button>` : ""}</p>
       ${source(S.source, S.sourceVi)}
       ${C2 ? `<div class="chant-in"><img src="${C2.image}" alt="" loading="lazy"><div><h4 class="sub-h">Our chant: ${esc(nice(C2.title))}${vi(C2.titleVi)}</h4>
         ${listen(C2.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
         <ol class="chant-lines">${C2.lines.map(([en, v]) => `<li>${listen(en, v, "say say-chant")}</li>`).join("")}</ol>${source(C2.note, C2.noteVi)}</div></div>` : ""}`, " data-song");
  }

  /* ---------- the letter chant (Lesson 4): tap every word that starts with e, f, g or h ---------- */
  const LETTERS = /^[efgh]/i;
  const found = new Set(store.get("letterFound", []));
  function chant(T) {
    const all = [];
    T.lines.forEach(([l], li) => l.split(" ").forEach((x, wi) => { const bare = x.replace(/[^A-Za-z’]/g, ""); if (bare.length > 1 && LETTERS.test(bare)) all.push(`${li}:${wi}`); }));
    return tin("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines is-find">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z’]/g, ""), id = `${li}:${wi}`;
          return bare.length > 1 && LETTERS.test(bare) ? `<button type="button" class="l-word${found.has(id) ? " is-found" : ""}" data-letter="${id}" data-say="${esc(bare)}"><span class="l-first">${esc(word[0])}</span>${esc(word.slice(1))}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${[...found].filter((f) => all.includes(f)).length} of ${all.length} words found <span lang="vi">từ đã tìm</span></p>
        ${source(T.note, T.noteVi)}</div></div>`, " data-chant");
  }

  /* ---------- the poems (Lesson 5): find the clues, then guess the favorite toy ---------- */
  const poemGuess = store.get("poemGuess", {});
  function poems(R) {
    return tin("poems", "", R.title, R.titleVi,
      `<p class="how">${esc(R.ask)}${vi(R.askVi)}</p>
       <ol class="poem-row">${R.parts.map((p, i) => {
         const g = poemGuess[i], right = g === p.answer;
         const lines = p.lines.map(([en, v]) => `<li>${esc(nice(en)).replace(new RegExp(`\\b(${p.clues.join("|")})\\b`, "g"), '<mark class="clue">$1</mark>')}${vi(v, "small")}</li>`).join("");
         return `<li class="poem${right ? " is-solved" : ""}"><figure><img src="${right ? p.answerImage : p.image}" alt="${esc(p.name)}"><figcaption>${esc(p.name)}’s poem <span lang="vi">Bài thơ của ${esc(p.name)}</span></figcaption></figure>
           ${listen(p.en, "", "say say-poem")}<ol class="poem-lines">${lines}</ol>
           <div class="poem-guess" role="group" aria-label="Guess the toy">${R.guesses.map(([gw, gi]) => `<button type="button" data-poem="${i}" data-guess="${esc(gw)}"${right ? " disabled" : ""} class="${g === gw ? (right ? "is-right" : "is-wrong") : ""}"><img src="${pic(gi)}" alt="">${esc(gw)}</button>`).join("")}</div>
           <p class="feedback" aria-live="polite">${right ? `It’s ${esc(p.name)}’s ${esc(p.answer)}!${vi("Đúng rồi!")}` : g ? `Read the clues again.${vi("Đọc lại các gợi ý nhé.")}` : ""}</p></li>`;
       }).join("")}</ol>${source(R.source, R.sourceVi)}`, " data-poems");
  }

  /* ---------- listening (Lesson 6): hear a child, tap the toy ---------- */
  const heardPick = store.get("listenPick", {});
  const toyPic = (word) => { const w = K.words().find((x) => x.word === word); return w ? w.image : pic(word.replace(/\s+/g, "-")); };
  function listening(H) {
    return tin("listening", "", H.title, H.titleVi,
      `${H.image ? `<img class="listen-scene" src="${H.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(H.how)}${vi(H.howVi)}</p>
       <ol class="listen-row">${H.items.map((it, i) => {
         const got = heardPick[i], right = got === it.toy;
         return `<li class="lcard${right ? " is-right" : ""}"><span class="lcard-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="lcard-hear" data-say="${esc(K.plain(it.line))}" aria-label="Child ${i + 1}: listen">${right ? `<img src="${it.image}" alt="">` : `<span class="radio" aria-hidden="true">${EAR}</span>`}</button>
           <div class="lcard-opts" role="group" aria-label="Which toy?">${it.options.map((o) => `<button type="button" data-listen="${i}" data-toy="${esc(o)}"${right ? " disabled" : ""} class="${got === o ? (right ? "is-right" : "is-wrong") : ""}"><img src="${toyPic(o)}" alt="">${esc(o)}</button>`).join("")}</div>
           ${right ? `<p class="lcard-say">${esc(nice(it.line))}${vi(it.vi)}</p>` : got ? `<p class="lcard-say">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${source(H.note, H.noteVi)}`, " data-listening");
  }
  function speak(S) {
    return tin("speak", "", "Ask your partner", "Hỏi bạn cùng cặp",
      `<p class="how">Ask your partner. Then change places.${vi("Hỏi bạn cùng cặp. Rồi đổi vai.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }

  /* ---------- writing (Lesson 6): put spaces in a string of letters, then write your own line ---------- */
  const cuts = {}, split = store.get("split", {});
  let myToy = store.get("myToy", "");
  function writing(Wt) {
    const rows = Wt.items.map(([str, ans], i) => {
      const done = split[i], c = cuts[i] || new Set();
      const letters = done ? `<p class="split-done">${esc(nice(ans))}</p>`
        : `<p class="split-letters" aria-label="${esc(str)}">${[...str].map((ch, k) => `<span class="sl">${esc(ch)}</span>${k < str.length - 1 ? `<button type="button" class="gap${c.has(k) ? " is-cut" : ""}" data-gap="${i}:${k}" aria-label="space after letter ${k + 1}" aria-pressed="${c.has(k)}"></button>` : ""}`).join("")}</p>`;
      return `<li class="split${done ? " is-done" : ""}"><span class="split-no" aria-hidden="true">${i + 1}</span>${letters}
        ${done ? listen(ans, "", "say say-split") : `<button type="button" class="check" data-split="${i}">Check <span lang="vi">Kiểm tra</span></button>`}<p class="feedback" aria-live="polite"></p></li>`;
    }).join("");
    const Wr = Wt.write;
    return tin("writing", "", Wt.title, Wt.titleVi,
      `<p class="how">${esc(Wt.how)}${vi(Wt.howVi)}</p><ol class="split-row">${rows}</ol>
       ${Wr ? `<div class="mywrite"><h4 class="sub-h">${esc(Wr.title)}${vi(Wr.titleVi)}</h4>
         <div class="my-toys">${Wr.toys.map((t) => `<button type="button" data-mytoy="${esc(t)}" aria-pressed="${myToy === t}"><img src="${toyPic(t)}" alt="">${esc(t)}</button>`).join("")}</div>
         <p class="my-line">${myToy ? listen(Wr.line.replace("___", myToy)) : esc(nice(Wr.line))}</p>${vi(Wr.lineVi, "p")}
         <p class="how">Now write it in your notebook.${vi("Bây giờ viết câu này vào vở nhé.")}</p></div>` : ""}
       ${source(Wt.note, Wt.noteVi)}`, " data-writing");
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
    return tin("quiz", "practice", "Test run", "Chạy thử",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-cogs" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return tin("oops", "", o.wrong ? "Spot the broken part" : "Remember", o.wrong ? "Tìm chỗ sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson e-${enamel(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="label"><span class="label-key" aria-hidden="true">${KEY}<b>${esc(L.id)}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="label-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="label-meta">Key ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Chìa ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="bench">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.song ? song(L.song, L) : ""}${L.chant ? chant(L.chant) : ""}${L.reading ? poems(L.reading) : ""}
      ${L.listening ? listening(L.listening) : ""}${cards(L)}${L.builder ? ownerTags(L) : ""}${L.speak ? speak(L.speak) : ""}${L.writing ? writing(L.writing) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-key"><button type="button" data-go="${next}">${next === "review" ? "Go to the toy parade" : `Next key: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến đoàn diễu hành đồ chơi" : "Chìa khóa tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the toy parade (big review): ten still toys, each wound up by a right answer ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const wound = () => store.ticked("parade");
  function paradeQ() { return POOL[store.get("paradeAt", 0) % POOL.length]; }
  let cheer = false;
  const toyOn = (w, on) => `<img src="${w.image}" alt="">${on ? KEY : ""}<span class="pt-word">${on ? esc(nice(w.word)) : '<span class="sr">still</span>'}</span>`;
  function parade() {
    const f = wound(), full = f.size >= ITEMS.length;
    return `<div class="parade${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="parade">
      <span class="bunting" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="b-${enamel(i)}"></i>`).join("")}</span>
      <ol class="parade-shelf">${ITEMS.map((w, i) => `<li class="ptoy${f.has(String(i)) ? " is-wound" : ""}">${toyOn(w, f.has(String(i)))}</li>`).join("")}</ol>
      <div class="parade-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="parade-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="parade-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-parade-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card parade-q" data-flow="parade"><p class="how">${esc(COL.how)}</p>${question(paradeQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="label is-parade"><span class="label-key" aria-hidden="true">${KEY}<b>★</b></span><div><h2 id="h-review">Toy parade${vi("Đoàn diễu hành đồ chơi")}</h2><p class="label-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${tin("parade-cell", "", "Wind up the toys", "Lên dây cót cho đồ chơi", parade())}
      ${tin("recap", "", "One line from every key", "Mỗi chìa khóa một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card e-${enamel(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="tin again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the parts cabinet (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Parts cabinet${vi("Tủ câu hỏi")}</h2>
      <label>Key <span lang="vi">Chìa</span> <select id="bankFilter">${[["all", "All keys"], ...LESSONS.map((L) => [L.id, `Key ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play rug${vi("Thảm trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.petrol, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent3, accentEdge: "#c8951f", cool: C.deep, good: "#2e7d4f", bad: C.accent2, display: "Chonburi", read: "Be Vietnam Pro" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the assembly sheet (grammar slides): the sentence is bolted together part by part ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = enamel(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck e-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Assembly card · Key ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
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
      <ol class="deck-cogs" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Assembly card slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function givenAnswer(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = givenAnswer(qbox, el);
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
    if (kind === "parade") {
      if (ok) {
        const f = wound(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("parade", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (wound().size >= ITEMS.length) { cheer = true; $("#parade").outerHTML = parade(); return; }
          const t = document.querySelectorAll(".ptoy")[k];
          if (t) { t.classList.add("is-wound", "just-wound"); t.innerHTML = toyOn(ITEMS[k], true); }
          const cnt = $(".parade-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: wound().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: wound().size, total: ITEMS.length }))}`;
        }
      }
      store.set("paradeAt", store.get("paradeAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-parade-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".box");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    if (!btn.querySelector(".wkey")) btn.querySelector(".box-window").insertAdjacentHTML("afterend", KEY);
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; reboard(`[data-owners="${d.lesson}"]`, ownerTags(K.lesson(d.lesson))); const b = $(`[data-owners] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.give) {
      const list = (given[d.who] || []).filter((x) => x !== d.toy); list.push(d.toy); given[d.who] = list.slice(-4); store.set("given", given);
      autoSay(`Here’s your ${d.toy.replace(/-/g, " ")}, ${d.who}!`);
      reboard(`[data-owners="${d.give}"]`, ownerTags(K.lesson(d.give))); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.paradeNext != null || d.paradeReset != null) { if (d.paradeReset != null) { store.set("parade", []); store.set("paradeAt", 0); } cheer = false; $("#parade").outerHTML = parade(); return; }
    if (d.songToy) { if (songHeard.has(d.songToy)) songHeard.delete(d.songToy); else songHeard.add(d.songToy); store.set("songHeard", [...songHeard]); const L = lessonWith("song"); reboard("[data-song]", song(L.song, L)); const b = $(`[data-song-toy="${d.songToy}"]`); if (b) b.focus(); return; }
    if (d.songReset != null) { songHeard.clear(); store.set("songHeard", []); const L = lessonWith("song"); reboard("[data-song]", song(L.song, L)); return; }
    if (d.letter) { found.add(d.letter); store.set("letterFound", [...found]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-letter="${d.letter}"]`); if (b) b.focus(); return; }
    if (d.poem != null) {
      const R = lessonWith("reading").reading, i = +d.poem; poemGuess[i] = d.guess; store.set("poemGuess", poemGuess);
      if (d.guess === R.parts[i].answer) autoSay(`It’s ${R.parts[i].name}’s ${R.parts[i].answer}!`);
      reboard("[data-poems]", poems(R)); return;
    }
    if (d.listen != null) {
      const H = lessonWith("listening").listening, i = +d.listen; heardPick[i] = d.toy; store.set("listenPick", heardPick);
      if (d.toy === H.items[i].toy) autoSay(H.items[i].line);
      reboard("[data-listening]", listening(H)); return;
    }
    if (d.gap) { const [i, k] = d.gap.split(":").map(Number), c = cuts[i] || (cuts[i] = new Set()); if (c.has(k)) c.delete(k); else c.add(k); reboard("[data-writing]", writing(lessonWith("writing").writing)); const b = $(`[data-gap="${d.gap}"]`); if (b) b.focus(); return; }
    if (d.split != null) {
      const Wt = lessonWith("writing").writing, i = +d.split, [str, ans] = Wt.items[i], c = cuts[i] || new Set();
      const mine = [...str].map((ch, k) => ch + (c.has(k) ? " " : "")).join("").trim();
      if (K.norm(mine) === K.norm(ans)) { split[i] = true; store.set("split", split); autoSay(ans); reboard("[data-writing]", writing(Wt)); }
      else { const fb = t.parentNode.querySelector(".feedback"); if (fb) fb.innerHTML = `Not yet. Say it slowly and listen for each word.${vi("Chưa đúng. Đọc chậm và nghe từng từ nhé.")}`; }
      return;
    }
    if (d.mytoy) { myToy = d.mytoy; store.set("myToy", myToy); reboard("[data-writing]", writing(lessonWith("writing").writing)); const b = $(`[data-mytoy="${d.mytoy}"]`); if (b) b.focus(); }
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
