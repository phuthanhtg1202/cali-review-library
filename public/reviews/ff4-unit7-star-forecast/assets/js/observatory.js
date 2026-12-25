/* Star Forecast: this unit's own design.
   A night at the hilltop observatory. The lesson menu is an orbit across the top of the page with one planet per lesson
   (a planet gets its ring once every word in that lesson is heard), words are star cards that join into the lesson's
   constellation as they are heard, grammar sits on round star-chart dials that open into the step-by-step slides,
   the builder is a forecast telescope (will or won't), and the big review counts down from 10 to lift-off.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["gold", "rose", "aqua", "lilac", "sun", "ice"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const STAR = (cls = "") => `<svg class="star ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="deck ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="deck-h">${STAR("deck-star")}<span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing: the dome opens on the night sky ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-top">${esc(U.meta.course)} · ${esc(nice(U.meta.unit))}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${STAR()}<span>${esc(H.start)}</span> <span lang="vi">Mở mái vòm</span></button>
      </div>`;
  }

  /* ---------- the orbit of planets (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const planets = LESSONS.map((L, i) => {
      const n = heardIn(L), ringed = n >= L.words.length;
      return `<li style="--k:${i}"><button type="button" class="planet p-${hue(i)}${ringed ? " is-ringed" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="planet-ball" aria-hidden="true"><b>${esc(L.id)}</b><i class="planet-ring"></i></span>
        <span class="planet-name" aria-hidden="true">${esc(nice(L.title))}</span><span class="planet-got" aria-hidden="true">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Launch pad", "Bệ phóng"], ["bank", "Question moons", "Mặt trăng câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="port" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="orbit-wrap"><svg class="orbit-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52 Q500 -12 1000 52"/></svg>
      <ol class="orbit" aria-label="Lessons">${planets}${extra}</ol></div>`;
  }

  /* ---------- star cards and the lesson's constellation (words) ---------- */
  const SKY_Y = [16, 6, 22, 10, 26, 8, 20, 4, 24, 12];
  function constellation(L) {
    const h = store.ticked("heard"), n = L.words.length;
    const pts = L.words.map((w, i) => ({ x: n === 1 ? 50 : 6 + (i * 88) / (n - 1), y: SKY_Y[i % SKY_Y.length] + 2, on: h.has(`${L.id}:${w.word}`) }));
    const lines = pts.slice(1).map((p, i) => (p.on && pts[i].on ? `<line x1="${pts[i].x}" y1="${pts[i].y}" x2="${p.x}" y2="${p.y}"/>` : "")).join("");
    return `<svg class="sky" data-sky="${esc(L.id)}" viewBox="0 0 100 32" role="img" aria-label="${pts.filter((p) => p.on).length} of ${n} stars lit">
      <g class="sky-lines">${lines}</g>${pts.map((p) => `<circle class="${p.on ? "is-on" : ""}" cx="${p.x}" cy="${p.y}" r="${p.on ? 1.9 : 1.3}"/>`).join("")}</svg>`;
  }
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="scard s-${hue(i + LESSONS.indexOf(L))}${heard ? " is-heard" : ""}">
      <button type="button" class="scard-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="scard-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="scard-word">${esc(nice(w.word))}</span><span class="scard-vi" lang="vi">${esc(w.vi)}</span>
        <span class="scard-star" aria-hidden="true">${STAR()}</span>
      </button>
      ${w.extra ? '<p class="scard-note">Extra word <span lang="vi">Từ thêm</span></p>' : ""}
      ${w.model ? `<button type="button" class="scard-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.words.some((w) => / /.test(w.word) && /[.?]$/.test(w.word));
    return panel("chart", "vocab", talk ? "Star cards: sentences" : "Star cards: words", talk ? "Thẻ sao: mẫu câu" : "Thẻ sao: từ vựng",
      `<p class="how">Tap a card to hear it. Each card you hear lights a star in the constellation.${vi("Chạm vào thẻ để nghe. Mỗi thẻ đã nghe sẽ thắp sáng một ngôi sao trong chòm sao.")}</p>
       <div class="sky-box">${constellation(L)}<p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} stars lit <span lang="vi">ngôi sao đã sáng</span></p></div>
       <ul class="scard-row" style="--cols:${L.cols || 3}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }

  /* ---------- star-chart dials (grammar) ---------- */
  function dials(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("dials", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="dial-row">${G.steps.map((s, i) => `<li class="dial d-${hue(i + 1)}">
          <div class="dial-disc" aria-hidden="true"><span class="dial-no">${i + 1}</span>
            <span class="dial-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</span></div>
          <div class="dial-body"><p class="dial-step">${esc(nice(s.step))}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="dial-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="dial-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="dial-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Turn the dial step by step <span lang="vi">Xoay đĩa xem từng bước</span></button></div></li>`).join("")}</ol>`);
  }

  /* ---------- the forecast telescope (builder) ---------- */
  const picks = {};
  function telescope(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const whoPic = (B.pickers[0].options[p[0]] || {}).image, whatPic = r.image || L.stop, yes = !/won/i.test(r.tag || "");
    return panel("scope", "", "The forecast telescope", "Kính viễn vọng dự báo",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pickers">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="scope-view${yes ? " is-yes" : " is-no"}">
         <div class="lens">${whoPic ? `<img class="lens-who" src="${whoPic}" alt="">` : ""}<img class="lens-what" src="${whatPic}" alt=""><span class="lens-mark" aria-hidden="true">${yes ? "✓" : "✕"}</span></div>
         <div class="scope-lines">${[[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="scope-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="scope-lab">${esc(lab)}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-scope="${esc(L.id)}"`);
  }

  /* ---------- story (observation log), song, chant, mission plan, sound craters, forum, listening, writing ---------- */
  function storyBlock(st) {
    return panel("log", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">Read each page of the observation log. Tap a line to hear it.${vi("Đọc từng trang nhật ký quan sát. Chạm vào câu để nghe.")}</p>
       <ol class="log-row">${st.panels.map((p, i) => `<li class="log-page"><figure><div class="log-pic"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="log-no" aria-hidden="true">${i + 1}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="quote${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">Our own short story with the words of Student Book page 56. <span lang="vi">Câu chuyện ngắn do chúng mình viết với các từ của trang 56.</span></p>`);
  }
  function songBlock(S) {
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><span class="song-note" aria-hidden="true">♪</span><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="source">Student Book page ${esc(S.page)}. The song’s words are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}. Lời bài hát có trong sách.</span></p></div>`);
  }
  function chantBlock(c) {
    return panel("chant", "", "Say it fast", "Đọc nhanh", `<div class="chant-card">${listen(c.en, c.vi, "say say-chant")}</div>`);
  }
  function planBlock(Pl) {
    return panel("plan", "", Pl.title, Pl.titleVi,
      `<p class="how">Follow the mission plan from now to next year. Tap a stop to hear it.${vi("Theo kế hoạch chuyến bay từ bây giờ đến năm sau. Chạm vào từng chặng để nghe.")}</p>
       <ol class="plan-line"><li class="plan-now" aria-hidden="true"><span>Now</span><span lang="vi">Bây giờ</span></li>${Pl.steps.map((s, i) => `<li class="plan-stop"><span class="plan-when">${esc(s.when)}${vi(s.vi)}</span>
         <img src="${s.image}" alt="" loading="lazy">${listen(s.en, s.enVi, "say say-plan")}</li>`).join("")}</ol>
       <p class="source">${esc(Pl.source)} <span lang="vi">${esc(Pl.sourceVi)}</span></p>`);
  }
  const sortState = {};
  function sorter(L) {
    const S = L.sorter, st = sortState[L.id] || (sortState[L.id] = {});
    return panel("craters", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ol class="crater-row">${S.items.map((it, i) => {
         const s = st[i] || {}, miss = s.miss || [];
         return `<li class="crater-item${s.ok ? " is-done" : ""}" data-item="${i}"><img src="${it.image}" alt="">${listen(it.word, it.vi, "say say-crater")}
           ${s.ok ? `<p class="crater-got">${STAR()}<span>${esc(it.word)}: <b>${esc(it.answer)}</b></span></p>` : `<div class="crater-opts" role="group" aria-label="Which spelling is in ${esc(it.word)}?">${S.options.map((o) => `<button type="button" class="crater" data-sort="${esc(o)}" data-lesson="${esc(L.id)}"${miss.includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol>`, ` data-sorter="${esc(L.id)}"`);
  }
  const votes = {};
  function forumBlock(L) {
    const F = L.forum, v = votes[L.id] || (votes[L.id] = {});
    return panel("forum", "", `Online forum: ${F.title}`, `Diễn đàn: ${F.titleVi}`,
      `<p class="how">Read each post. Tap it to hear it, then say what you think.${vi("Đọc từng bài viết. Chạm để nghe, rồi nói em nghĩ sao.")}</p>
       <div class="forum-board"><p class="forum-topic">${esc(nice(F.topic))}${vi(F.topicVi)}</p>
       <ol class="posts">${F.posts.map((p, i) => `<li class="post"><img class="post-face" src="${p.image}" alt="${esc(p.who)}">
         <div class="post-body"><p class="post-who"><b>${esc(p.who)}</b>, ${esc(p.age)}</p>${listen(p.en, p.vi, "say say-post")}
           <div class="post-vote" role="group" aria-label="Do you agree with ${esc(p.who)}?">${[["yes", "I think so, too.", "Mình cũng nghĩ vậy."], ["no", "I don’t think so.", "Mình không nghĩ vậy."]].map(([k, en, tv]) => `<button type="button" class="vote" data-vote="${k}" data-post="${i}" data-lesson="${esc(L.id)}" data-say="${esc(en)}" aria-pressed="${v[i] === k}">${esc(nice(en))}${vi(tv)}</button>`).join("")}</div></div></li>`).join("")}</ol></div>
       <p class="source">${esc(F.source)} <span lang="vi">${esc(F.sourceVi)}</span></p>`, ` data-forum="${esc(L.id)}"`);
  }
  const heardPick = {};
  function listenMatch(L) {
    const list = L.listen, opts = L.listenOptions, st = heardPick[L.id] || (heardPick[L.id] = {});
    return panel("radio", "", "Listen: whose future?", "Nghe: tương lai của ai?",
      `<p class="how">Tap the line to hear it, then pick the right picture.${vi("Chạm để nghe, rồi chọn bức tranh phù hợp.")}</p>
       <ol class="who-row">${list.map((n, i) => {
         const s = st[i] || {}, miss = s.miss || [];
         return `<li class="who${s.ok ? " is-done" : ""}" data-who="${i}"><img class="who-pic" src="${n.image}" alt="${esc(n.who)}">
           <div class="who-side"><p class="who-name">${esc(n.who)}</p>${listen(n.line, n.lineVi, "say say-who")}
           ${s.ok ? `<p class="who-got">${STAR()}<span>${esc(nice(`${n.who} thinks ${n.who === "Ben" ? "he" : "she"}’ll ${n.line.split("I’ll ")[1].replace(/\.$/, "")}.`))}</span></p>` : `<div class="who-opts" role="group" aria-label="Pick a picture for ${esc(n.who)}">${opts.map((g) => `<button type="button" class="pick has-pic" data-hear="${esc(g.word)}" data-lesson="${esc(L.id)}"${miss.includes(g.word) ? ' disabled data-state="wrong"' : ""}><img src="${g.image}" alt=""><span>${esc(nice(g.word))}</span></button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>`, ` data-listen="${esc(L.id)}"`);
  }
  const writeState = {};
  function writing(L) {
    const Wr = L.writing, s = writeState[L.id] || (writeState[L.id] = { when: 0, who: 0, what: 0 });
    const person = Wr.who[s.who], subj = person === "I" ? "I" : person;
    const note = `${Wr.when[s.when]} / ${person} / ${Wr.what[s.what]}`;
    const text = `${Wr.whenSay[s.when]} ${subj} will ${Wr.what[s.what]}.`;
    const row = (k, list, label, labelVi) => `<div class="pick-row" role="group" aria-label="${esc(label)}"><p class="pick-label">${esc(label)}${vi(labelVi)}</p><div class="pick-opts">${list.map((x, i) => `<button type="button" class="pick" data-write="${k}" data-opt="${i}" data-lesson="${esc(L.id)}" aria-pressed="${s[k] === i}"><span>${esc(nice(x))}</span></button>`).join("")}</div></div>`;
    return panel("notebook", "", `Write: ${Wr.title}`, `Viết: ${Wr.titleVi}`,
      `<p class="how">Pick your notes. The notebook turns them into a sentence. Copy it into your notebook.${vi("Chọn ghi chú, cuốn sổ sẽ viết thành câu. Chép vào vở nhé.")}</p>
       <div class="pickers">${row("when", Wr.when, "When?", "Khi nào?")}${row("who", Wr.who, "Who?", "Ai?")}${row("what", Wr.what, "What?", "Làm gì?")}</div>
       <div class="note-page"><p class="note-notes"><span>Notes</span> ${esc(note)}</p>${listen(text, "", "say say-write")}
         <p class="note-tip">Start with a capital letter. Put a comma after the time. Add will. End with a full stop.${vi("Viết hoa chữ đầu. Có dấu phẩy sau từ chỉ thời gian. Thêm will. Kết thúc bằng dấu chấm.")}</p></div>`, ` data-writing="${esc(L.id)}"`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson) : ""}${q.speak ? listen(q.speak, "", "say say-q") : ""}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("check-deck", "practice", "Mission check", "Kiểm tra nhiệm vụ",
      `<p class="check-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="check-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson l-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="mast"><img class="mast-pic" src="${L.stop || L.words[0].image}" alt=""><div class="mast-text">
          <p class="mast-no"><span aria-hidden="true">${STAR()}</span>Planet ${esc(L.id)} <span lang="vi">Hành tinh ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="mast-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="mast-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.song ? songBlock(L.song) : ""}${L.forum ? forumBlock(L) : ""}
      ${vocab(L)}${L.chant ? chantBlock(L.chant) : ""}${L.plan ? planBlock(L.plan) : ""}${dials(L)}${L.builder ? telescope(L) : ""}
      ${L.sorter ? sorter(L) : ""}${L.listen ? listenMatch(L) : ""}
      ${L.writing ? writing(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-stop"><button type="button" data-go="${next}">${next === "review" ? "Go to the launch pad" : `Next planet: lesson ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Đến bệ phóng" : `Hành tinh tiếp: bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the launch countdown (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const counted = () => store.ticked("countdown");
  function launchQ() { return POOL[store.get("launchAt", 0) % POOL.length]; }
  let fresh = false;
  function launch() {
    const f = counted(), full = f.size >= ITEMS.length, total = ITEMS.length;
    return `<div class="launch${full ? " is-launched" : ""}${full && fresh ? " is-fresh" : ""}" id="launch">
      <div class="launch-scene"><img class="launch-bg" src="${U.final.stop}" alt="A rocket on its launch pad">
        <ol class="countdown" aria-label="Countdown">${ITEMS.map((_, i) => { const num = total - i, on = f.has(String(i)); return `<li class="${on ? "is-on" : ""}${!on && i === f.size ? " is-next" : ""}"><span>${num}</span></li>`; }).join("")}<li class="zero${full ? " is-on" : ""}"><span>0</span></li></ol></div>
      <ol class="preflight" aria-label="Pre-flight check">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="${on ? "is-on" : ""}"><span class="tick" aria-hidden="true">${on ? "✓" : total - i}</span><img src="${w.image}" alt=""><span>${esc(nice(w.word))}</span>${on ? vi(w.vi) : '<span class="sr">not checked yet</span>'}</li>`;
      }).join("")}</ol>
      <div class="launch-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="launch-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total }))}${vi(K.fill(COL.boardVi, { n: f.size, total }))}</p></div></div>
      ${full ? `<div class="launch-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-launch-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card launch-q" data-flow="launch"><p class="how">${esc(COL.how)}</p>${question(launchQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="mast is-launch"><div class="mast-text"><h2 id="h-review">Launch pad${vi("Bệ phóng")}</h2><p class="mast-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("launch-deck", "", "Count down to lift-off", "Đếm ngược tới lúc cất cánh", launch())}
      ${panel("recap", "", "One line from every planet", "Mỗi hành tinh một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card r-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="deck again"><summary>Read the story again <span lang="vi">Đọc lại câu chuyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question moons (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question moons${vi("Mặt trăng câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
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
    fresh = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#d9a632", cool: C.accent4, good: "#1d7a6e", bad: "#b3261e", wood: "#6b5a9e", sky: "#dcd9f5", display: "Exo 2", read: "Asap" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .orbit-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the star-chart dial deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    const turn = v.total > 1 ? Math.round((v.at / (v.total - 1)) * 300) : 0;
    return `<div class="sd sd-${c}" data-dir="${v.dir || ""}" style="--turn:${turn}deg">
      <header class="sd-top"><p>Planet ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="sd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sd-face${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sd-text">${sl.top ? `<p class="sd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sd-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <span class="sd-dial" aria-hidden="true"><i></i></span>
        <button type="button" class="sd-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="sd-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="sd-stars" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}">${STAR()}</button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Star-chart dial" });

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
    if (kind === "launch") {
      if (ok) {
        const f = counted(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("countdown", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (counted().size >= ITEMS.length) { fresh = true; store.set("launchAt", store.get("launchAt", 0) + 1); $("#launch").outerHTML = launch(); return; }
        }
      }
      store.set("launchAt", store.get("launchAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-launch-next>${ok ? "Next number" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".scard");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    const sky = $(`[data-sky="${L.id}"]`); if (sky) sky.outerHTML = constellation(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-scope]").outerHTML = telescope(K.lesson(d.lesson)); const b = $(`[data-scope="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.write) { writeState[d.lesson][d.write] = +d.opt; t.closest("[data-writing]").outerHTML = writing(K.lesson(d.lesson)); const b = $(`[data-write="${d.write}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.vote) { votes[d.lesson][+d.post] = d.vote; t.closest("[data-forum]").outerHTML = forumBlock(K.lesson(d.lesson)); const b = $(`[data-vote="${d.vote}"][data-post="${d.post}"]`); if (b) b.focus(); return; }
    if (d.sort) {
      const li = t.closest("[data-item]"), i = +li.dataset.item, L = K.lesson(d.lesson), it = L.sorter.items[i];
      const st = sortState[L.id][i] || (sortState[L.id][i] = { miss: [] });
      if (d.sort === it.answer) { st.ok = true; autoSay(it.word); } else st.miss.push(d.sort);
      t.closest("[data-sorter]").outerHTML = sorter(L);
      const nx = $(`[data-sorter="${L.id}"] [data-item="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.hear) {
      const li = t.closest("[data-who]"), i = +li.dataset.who, L = K.lesson(d.lesson), n = L.listen[i];
      const st = heardPick[L.id][i] || (heardPick[L.id][i] = { miss: [] });
      if (d.hear === n.gift) { st.ok = true; autoSay(n.line); } else st.miss.push(d.hear);
      t.closest("[data-listen]").outerHTML = listenMatch(L);
      const nx = $(`[data-listen="${L.id}"] [data-who="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".check-deck").outerHTML = practice(L); return; }
    if (d.launchNext != null || d.launchReset != null) { if (d.launchReset != null) { store.set("countdown", []); store.set("launchAt", 0); } fresh = false; $("#launch").outerHTML = launch(); }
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
