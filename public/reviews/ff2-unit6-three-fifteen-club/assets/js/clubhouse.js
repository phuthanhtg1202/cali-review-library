/* The 3:15 Club, Family and Friends 2 Unit 6: this unit's own design.
   A tree house drawn in colored pencils. A pencil tin is the lesson menu (a pencil colors in from the point as its words
   are heard), word pictures are sketchbook cards that get circled in pencil, grammar is the list of club rules, the club
   door opens when the child finds what a friend does, and the big review colors a pencil-sketch tree house part by part.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const pic = (name) => `assets/img/${name}.webp`;
  const LEAD = ["#c2452f", "#e0801c", "#6f9a22", "#1f7f86", "#3a5fb0", "#8a4a9e"];
  let current = VIEWS[0];

  /* ---------- small drawings ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const ring = () => '<svg class="ring-draw" viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M28 14C70 2 150 2 182 20c22 16 2 38-48 44-46 6-112 2-126-18C-2 30 22 12 74 9"/></svg>';
  const star = (cls) => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l4.600 11.200 12 1-9.200 7.800 2.900 11.700L20 28.200 9.700 34.700l2.900-11.700-9.200-7.800 12-1z"/></svg>`;
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split("\n").map((ln) => `<span class="f-line">${ln.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</span>`).join("")}</p>`;
  const sheet = (cls, land, title, titleVi, body, extra = "") => `<section class="sheet ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="sheet-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const how = (en, viText) => `<p class="how">${esc(nice(en))}${vi(viText)}</p>`;

  /* ---------- landing: school is out ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="land-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="land-text">
        <h1>${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="land-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="land-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Leo lên nhà cây</span></button>
      </div>`;
  }

  /* ---------- the pencil tin ---------- */
  const heardIn = (L) => { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; };
  function renderNav() {
    const pencils = LESSONS.map((L, i) => {
      const n = heardIn(L), full = n >= L.words.length, p = Math.round((n / L.words.length) * 100);
      return `<li><button type="button" class="pencil${full ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        style="--lead:${LEAD[i % LEAD.length]};--fill:${p}%" aria-label="Lesson ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">
        <span class="p-tip" aria-hidden="true"></span><span class="p-body" aria-hidden="true"><b>${esc(L.id)}</b></span><span class="p-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Tree house", "Nhà cây", "⌂"], ["bank", "Questions", "Câu hỏi", "?"], ["games", "Games", "Trò chơi", "★"]]
      .map(([v, t, tv, ico]) => `<li><button type="button" class="tab" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><b aria-hidden="true">${ico}</b><span>${t} <span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<div class="tin"><ol class="pencils" aria-label="Lessons">${pencils}</ol><ul class="tabs">${extra}</ul></div>`;
  }

  /* ---------- words: sketchbook cards ---------- */
  function card(w, L) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="pad${heard ? " is-heard" : ""}">
      <button type="button" class="pad-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="spiral" aria-hidden="true"></span>
        <span class="pad-pic"><img src="${w.image}" alt="" loading="lazy">${w.tag === "dont" ? '<i class="cross">✘</i>' : ""}</span>
        <span class="pad-word">${ring()}<span>${esc(nice(w.word))}</span></span>
        <span class="pad-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="pad-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return sheet("words", "vocab", "New words", "Từ mới",
      `${how("Tap a picture to hear the word. Hear them all to color this pencil.", "Chạm vào tranh để nghe. Nghe hết để tô kín cây bút chì.")}
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">từ đã nghe</span></p>
       <ul class="pads" style="--cols:${L.cols || 3}">${L.words.map((w) => card(w, L)).join("")}</ul>`);
  }

  /* ---------- grammar: the club rules ---------- */
  const arrows = (rows) => (rows && rows.length ? `<div class="gs"><p class="gs-label">General structure${vi("Cấu trúc chung")}</p><ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-mark" aria-label="becomes">→</span><b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol></div>` : "");
  function rules(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return sheet("rules", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="steps">${G.steps.map((s, i) => `<li class="rule">
          <h4 class="rule-h"><span class="rule-no">${i + 1}</span><span>${esc(nice(s.title))}${vi(s.titleVi)}</span></h4>
          <div class="rule-in"><div class="rule-pics">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="rule-body">${formula(s.formula)}${arrows(s.arrows)}
            <p class="why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="examples">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="step-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></div></div></li>`).join("")}</ol>`);
  }

  /* ---------- builders ---------- */
  const picks = {}, shown = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pickers = `<div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
      <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>`;
    const key = `${L.id}:${p.join("-")}`, hide = !!r.a && !shown[key];
    const line = (s, v, cls) => `<button type="button" class="maker-line ${cls}" data-say="${esc(K.plain(K.sentence(s)))}">${EAR}<span>${blocks(s)}${vi(v)}</span></button>`;
    return sheet("maker", "", B.title, B.titleVi,
      `${how(B.how, B.howVi)}${pickers}
       <div class="maker-out"><img class="maker-pic" src="${r.image}" alt="">
         <div class="maker-lines">${line(r.q, r.qVi, "is-q")}${!r.a ? "" : hide
           ? `<button type="button" class="reveal" data-show="${esc(key)}" data-lesson="${esc(L.id)}">Show the answer <span lang="vi">Xem câu trả lời</span></button>`
           : line(r.a, r.aVi, "is-a")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the signature: the club door ---------- */
  const doorState = {};
  const roundsOf = (id) => U.door.rounds.filter((r) => r.lesson === id);
  const doorArt = (open) => `<svg class="door${open ? " is-open" : ""}" viewBox="0 0 120 160" role="img" aria-label="${open ? "The club door is open" : "The club door is closed"}">
    <path class="d-frame" d="M10 156V46C10 18 34 6 60 6s50 12 50 40v110z"/>
    <path class="d-inside" d="M20 152V50c0-22 18-32 40-32s40 10 40 32v102z"/>
    <g class="d-leaf"><path class="d-wood" d="M20 152V50c0-22 18-32 40-32s40 10 40 32v102z"/><path class="d-grain" d="M40 24v128M60 18v134M80 24v128"/><circle class="d-knob" cx="86" cy="92" r="6"/></g></svg>`;
  function door(L) {
    const rounds = roundsOf(L.id); if (!rounds.length) return "";
    const st = doorState[L.id] || (doorState[L.id] = { at: 0, done: false, wrong: [] }), r = rounds[st.at];
    const nameOf = (id) => (U.collect.items.find((x) => x.image === pic(id)) || {}).word || id.replace("act-", "").replace(/-/g, " ");
    return sheet("club", "", "The club door", "Cửa câu lạc bộ",
      `${how(`${r.who} says one thing to do and one thing not to do. Which one can you do together?`, "Bạn ấy nói một việc làm và một việc không làm. Hai đứa cùng làm việc nào?")}
       <div class="club-box${st.done ? " is-done" : ""}">
         <figure class="club-friend"><img src="${r.face}" alt="${esc(r.who)}"><figcaption>${esc(r.who)}</figcaption></figure>
         <div class="club-side">${listen(r.line, r.vi, "say club-line")}
           <ul class="choices">${r.choices.map((id) => `<li><button type="button" class="choice${st.wrong.includes(id) ? " is-no" : ""}${st.done && id === r.answer ? " is-yes" : ""}" data-door="${id}" data-lesson="${esc(L.id)}"${st.done || st.wrong.includes(id) ? " disabled" : ""}><img src="${pic(id)}" alt=""><span>${esc(nameOf(id))}</span></button></li>`).join("")}</ul>
           <p class="club-say" aria-live="polite">${st.done ? "" : st.wrong.length ? `Not that one. Listen again.${vi("Chưa đúng. Nghe lại nhé.")}` : ""}</p>
           ${st.done ? `${listen(r.after, r.afterVi, "say club-line is-after")}<button type="button" class="go-on" data-door-next="${esc(L.id)}">${st.at + 1 < rounds.length ? "Next friend" : "Play again"} <span lang="vi">${st.at + 1 < rounds.length ? "Bạn tiếp theo" : "Chơi lại"}</span></button>` : ""}</div>
         <div class="club-door">${doorArt(st.done)}<p class="club-count">${st.at + 1} / ${rounds.length}</p></div></div>`, ` data-club="${esc(L.id)}"`);
  }

  /* ---------- the story: a page at a time ---------- */
  const page = {};
  function book(st, id, land = true) {
    const at = page[id] || 0, p = st.panels[at], n = st.panels.length;
    return sheet("book", land ? "story" : "", st.title || "Story", st.titleVi || "Truyện",
      `<figure class="book-pic"><img src="${p.image}" alt="${esc(p.alt || "")}"></figure>
       <div class="talk">${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</div>
       <div class="book-nav"><button type="button" data-page="${esc(id)}" data-to="${at - 1}"${at === 0 ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
         <span>Picture ${at + 1} of ${n}</span>
         <button type="button" class="is-next" data-page="${esc(id)}" data-to="${at + 1 < n ? at + 1 : 0}">${at + 1 < n ? "Next picture" : "Start again"} <span lang="vi">${at + 1 < n ? "Tranh tiếp" : "Xem lại"}</span></button></div>`,
      ` data-book="${esc(id)}"`);
  }
  const storyOf = (id) => (id.startsWith("r") ? K.lesson(id.slice(1)).story : K.lesson(id).story);

  /* ---------- song, chant, sounds, reading, who, listening, writing ---------- */
  const heardSong = new Set();
  function song(S, L) {
    return sheet("song", "", S.title, S.titleVi,
      `${how(`Student Book page ${S.page}. ${S.note} Tap a word when you hear it.`, `Sách trang ${S.page}. ${S.noteVi} Nghe thấy từ nào thì chạm vào từ đó.`)}
       <ul class="song-words">${S.listenFor.map((t, i) => `<li><button type="button" data-song="${i}" data-lesson="${esc(L.id)}" aria-pressed="${heardSong.has(i)}">${star("s-star")}${esc(t)}</button></li>`).join("")}</ul>
       <p class="got" aria-live="polite">${heardSong.size} of ${S.listenFor.length} <span lang="vi">từ đã nghe được</span></p>`, " data-song-box");
  }
  const quiet = {};
  function chant(S, L) {
    const hush = !!quiet[L.id];
    const gap = (t) => esc(nice(t)).replace(/\b(school|book|fun|music|email|Grandma|friends|flag|flower|plum|plate|blanket|floor)\b/g, '<span class="gap">$1</span>');
    return sheet(`chant${hush ? " is-quiet" : ""}`, "", S.title, S.titleVi,
      `${how("Tap a line and say it. Then hide some words and try again.", "Chạm vào từng dòng rồi đọc theo. Sau đó giấu vài từ và đọc lại.")}
       <ol class="chant-list">${S.lines.map(([en, v, key]) => `<li><img src="${pic(key)}" alt=""><button type="button" class="say chant-line" data-say="${esc(K.plain(en))}">${EAR}<span>${gap(en)}${vi(v)}</span></button></li>`).join("")}</ol>
       <div class="row-btns"><button type="button" data-say="${esc(S.lines.map((l) => K.plain(l[0])).join(" "))}">${EAR}Hear it all <span lang="vi">Nghe cả bài</span></button>
       <button type="button" data-hide="${esc(L.id)}" aria-pressed="${hush}">${hush ? "Show the words" : "Hide the words"} <span lang="vi">${hush ? "Hiện từ" : "Giấu từ"}</span></button></div>
       <p class="source">${esc(S.source)}</p>`, ` data-chant="${esc(L.id)}"`);
  }
  function sounds(S) {
    const groups = [...new Set(S.list.map((x) => x[0]))];
    return sheet("sounds", "", S.title, S.titleVi,
      `${how("Each basket has one sound. Tap the letters, then the words.", "Mỗi giỏ một âm. Chạm vào chữ cái rồi chạm vào từ.")}
       <ul class="baskets">${groups.map((g) => `<li class="basket"><button type="button" class="basket-tag" data-say="${esc(S.list.filter((x) => x[0] === g).map((x) => x[1]).join(". "))}">${g}</button>
         <div class="basket-items">${S.list.filter((x) => x[0] === g).map(([, word, key]) => `<button type="button" data-say="${esc(word)}"><img src="${pic(key)}" alt=""><span>${esc(word).replace(g, `<em>${g}</em>`)}</span></button>`).join("")}</div></li>`).join("")}</ul>`);
  }
  function reading(R) {
    return sheet("reading", "", R.title, R.titleVi,
      `${how("Read about the four friends. Tap a text to hear it.", "Đọc về bốn bạn. Chạm vào đoạn văn để nghe.")}
       <ol class="letters">${R.paras.map((p) => `<li><img src="${p.image}" alt="${esc(p.who)}" loading="lazy"><h4>${esc(p.who)}</h4>${listen(p.en, p.vi, "say say-para")}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`);
  }
  const whoSt = { at: 0, done: false, wrong: [] };
  function whoDoes(L) {
    const list = L.who, [does, viText, name, proof] = list[whoSt.at], names = L.reading.paras;
    return sheet("who", "", "Who does it?", "Ai làm việc này?",
      `${how("Read again. Tap the friend.", "Đọc lại bài rồi chạm vào bạn đúng.")}
       <p class="who-ask">Who <b>${esc(nice(does))}</b>?${vi(viText)}</p>
       <ul class="who-faces">${names.map((p) => `<li><button type="button" class="face${whoSt.done && p.who === name ? " is-yes" : ""}${whoSt.wrong.includes(p.who) ? " is-no" : ""}" data-who="${esc(p.who)}"${whoSt.done || whoSt.wrong.includes(p.who) ? " disabled" : ""}><img src="${p.image}" alt=""><span>${esc(p.who)}</span></button></li>`).join("")}</ul>
       <div class="who-after" aria-live="polite">${whoSt.done ? `<p class="proof">“${esc(nice(proof))}”</p><button type="button" class="go-on" data-who-next>${whoSt.at + 1 < list.length ? "Next" : "Start again"} <span lang="vi">${whoSt.at + 1 < list.length ? "Câu tiếp" : "Làm lại"}</span></button>` : whoSt.wrong.length ? `<p>Read again.${vi("Đọc lại nhé.")}</p>` : ""}</div>
       <p class="count">${whoSt.at + 1} / ${list.length}</p>`, " data-who-box");
  }
  const lis = { at: 0, done: false, wrong: false };
  function listening(S) {
    const l = S.lines[lis.at], n = S.lines.length;
    return sheet("listening", "", S.title, S.titleVi,
      `${how("Press Listen. Does the child do it? Tap ✔ or ✘.", "Bấm nghe. Bạn ấy có làm việc đó không? Chạm ✔ hoặc ✘.")}
       <div class="lis-row"><img class="lis-pic" src="${pic(l.image)}" alt="">
         <div><button type="button" class="ear-big" data-say="${esc(K.plain(l.en))}">${EAR}<span>Listen ${lis.at + 1} <span lang="vi">Nghe câu ${lis.at + 1}</span></span></button>
           <div class="ticks"><button type="button" data-tick="yes" aria-label="Yes, the child does it" class="tick${lis.done && l.yes ? " is-yes" : ""}"${lis.done ? " disabled" : ""}>✔</button>
             <button type="button" data-tick="no" aria-label="No, the child does not do it" class="tick${lis.done && !l.yes ? " is-yes" : ""}"${lis.done ? " disabled" : ""}>✘</button></div></div></div>
       <div class="lis-after" aria-live="polite">${lis.done ? `${listen(l.en, l.vi)}<button type="button" class="go-on" data-lis-next>${lis.at + 1 < n ? "Next" : "Start again"} <span lang="vi">${lis.at + 1 < n ? "Câu tiếp" : "Nghe lại"}</span></button>` : lis.wrong ? `<p>Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</div>`, " data-listening");
  }
  function writing(W) {
    const got = store.get("write", {});
    const done = W.lines.map((l, i) => (got[i] != null ? l.en.replace("___", l.options[got[i]]) : null)).filter(Boolean);
    return sheet("writing", "", W.title, W.titleVi,
      `${how(W.how, W.howVi)}
       <ol class="frames">${W.lines.map((l, i) => `<li><p>${l.en.split("___").map((t) => esc(nice(t))).join(got[i] != null ? `<b>${esc(l.options[got[i]])}</b>` : "_____")}${vi(l.vi)}</p>
         <div class="frame-opts">${l.options.map((o, j) => `<button type="button" data-write="${i}" data-opt="${j}" aria-pressed="${got[i] === j}">${esc(o)}</button>`).join("")}</div></li>`).join("")}</ol>
       <div class="my-page" aria-live="polite"><p class="my-title">${esc(W.title)}</p><p>${done.length ? esc(nice(done.join(" "))) : '<span class="my-empty">Your sentences will be written here.</span>'}</p>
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
    return sheet("practice", "practice", "Try it", "Thử sức",
      `<ol class="dots" aria-label="Question ${i + 1} of ${list.length}">${list.map((q, k) => `<li class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${star("dot")}</li>`).join("")}</ol>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return sheet("oops", "", "Watch out", "Chú ý lỗi sai",
      `<div class="oops-card"><p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p><div>${listen(o.right, o.rightVi || "", "say")}</div><p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }
  const guide = () => `<div class="hoot-row"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}">${listen(U.guide.hello, U.guide.helloVi, "say say-hoot")}</div>`;

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson" data-pea="lesson" aria-labelledby="h-${esc(L.id)}" style="--lead:${LEAD[n % LEAD.length]}">
      <header class="lesson-head"><span class="num" aria-hidden="true">${esc(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lesson-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
        ${L.page ? `<p class="lesson-page">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${n === 0 ? guide() : ""}${L.reading ? reading(L.reading) : ""}${L.who ? whoDoes(L) : ""}${L.sounds ? sounds(L.sounds) : ""}
      ${vocab(L)}${L.song ? song(L.song, L) : ""}${L.chant ? chant(L.chant, L) : ""}${L.story ? book(L.story, L.id) : ""}
      ${rules(L)}${L.builder ? maker(L) : ""}${door(L)}${L.listening ? listening(L.listening) : ""}${L.writing ? writing(L.writing) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next"><button type="button" data-go="${next}">${next === "review" ? "Go to the tree house" : `Pencil ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Lên nhà cây" : `Sang bài ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the big review: color the tree house ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const parts = () => store.ticked("house");
  const houseQ = () => POOL[store.get("houseAt", 0) % POOL.length];
  /* the twelve parts, drawn back to front: [fill, path(s)] */
  const PARTS = [
    ["#8cbf3f", "M0 282c60-16 130-8 180-12s110-12 180 4v46H0z"],
    ["#8a5a2c", "M150 282c14-50 6-96 0-130h60c-8 42-10 86 8 130z"],
    ["#4f9a3a", "M96 190C50 200 14 170 34 136 10 108 38 68 78 76c20 0 40 12 44 34 14 30 8 68-26 80z"],
    ["#6fae2e", "M266 196c46 8 82-22 64-58 24-30-6-70-48-60-22-2-42 14-44 38-14 28-6 70 28 80z"],
    ["#3f8a46", "M104 90C90 50 128 18 164 30c18-32 76-28 86 8 34 2 46 48 16 62-30 22-134 22-162-10z"],
    ["#b0752f", "M86 214h188v18H86z M108 232l30 36 M252 232l-30 36"],
    ["#e8a54b", "M118 140h124v74H118z"],
    ["#c2452f", "M102 144l78-58 78 58z"],
    ["#7a3f1d", "M166 214v-40c0-18 28-18 28 0v40z"],
    ["#7ec8e8", "M206 162h24v24h-24z M218 162v24 M206 174h24"],
    ["#c99a5b", "M96 232l-24 62 M128 232l-24 62 M90 248h32 M84 264h32 M78 280h32"],
    ["#ffab4a", "M180 86V44 M180 46h34l-10 11 10 11h-34z"],
  ];
  function houseSvg(n, open) {
    return `<svg class="house" viewBox="0 0 360 320" role="img" aria-label="The tree house, ${n} of ${PARTS.length} parts colored${open ? ", door open" : ""}">
      <defs>${PARTS.map(([c], i) => `<pattern id="hatch${i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${i % 2 ? 45 : -40})"><rect width="7" height="7" fill="${c}" fill-opacity=".72"/><path d="M0 1.500h7M0 5h7" stroke="${c}" stroke-width="2.200"/></pattern>`).join("")}</defs>
      ${PARTS.map(([, d], i) => `<path class="part${i < n ? " is-on" : ""}" d="${d}"${i < n ? ` fill="url(#hatch${i})"` : ""}/>`).join("")}
      ${open ? '<path class="doorway" d="M166 214v-40c0-18 28-18 28 0v40z"/><path class="door-leaf" d="M166 214v-40l-14 6v42z"/>' : ""}</svg>`;
  }
  function house() {
    const f = parts(), full = f.size >= ITEMS.length;
    const count = `${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}`;
    return `<div class="build${full ? " is-open" : ""}" id="build">
      <div class="build-side">${houseSvg(f.size, full)}<p class="build-count" aria-live="polite">${count}</p>
        <ol class="slots">${ITEMS.map((w, i) => { const on = f.has(String(i)); return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt="${esc(nice(w.word))}">` : `<i aria-hidden="true">${i + 1}</i><span class="sr">Part ${i + 1}, not colored yet</span>`}</li>`; }).join("")}</ol></div>
      ${full ? `<div class="build-done"><img src="${U.final.stop}" alt=""><p>${esc(nice(COL.all))}${vi(COL.allVi)}</p><button type="button" data-house-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card build-q" data-flow="bag">${how(COL.how, COL.howVi)}${question(houseQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head">${star("head-star")}<div><h2 id="h-review">Color the tree house${vi("Tô màu nhà cây")}</h2><p class="lesson-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${sheet("build-sheet", "", "One part for every right answer", "Mỗi câu đúng tô một phần", house())}
      ${sheet("recap", "", "One line from every lesson", "Mỗi bài một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card" style="--lead:${LEAD[i % LEAD.length]}"><h4><span class="rule-no">${i + 1}</span><span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</span></h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      ${LESSONS.filter((L) => L.story).map((L) => book(L.story, `r${L.id}`, false)).join("")}
    </section>`;
  }

  /* ---------- question bank, games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">All the questions${vi("Tất cả câu hỏi")}</h2>
      <label>Lesson <span lang="vi">Bài</span> <select id="bankFilter">${[["all", "All lessons"], ...LESSONS.map((L) => [L.id, `Lesson ${L.id}: ${nice(L.title)}`])]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#b86a12", cool: "#3a5fb0", good: "#3d7a2a", bad: C.accent4, line: "#e6d5b3", display: "Mynerve", read: "Andika" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- grammar step by step: pages of the club's sketchbook ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="sketch" data-dir="${v.dir || ""}">
      <header class="sk-top"><p>Lesson ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="sk-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="sk-page${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="sk-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="sk-text">${sl.top ? `<p class="sk-head">${esc(nice(sl.top))}</p>` : ""}
          ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">→</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
          ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
          ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
          ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
          ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
          ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="sk-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" data-deck="say">${EAR}Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="sk-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="sk-trail" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Club sketchbook" });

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
    if (kind === "bag") {
      store.set("houseAt", store.get("houseAt", 0) + 1);
      if (ok) {
        const f = parts(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("house", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (parts().size >= ITEMS.length) { $("#build").outerHTML = house(); return; }
          const li = document.querySelectorAll(".slot")[k];
          if (li) { li.classList.add("is-on"); li.innerHTML = `<img src="${ITEMS[k].image}" alt="${esc(nice(ITEMS[k].word))}">`; }
          const svg = $(".house"); if (svg) svg.outerHTML = houseSvg(parts().size, false);
          const cnt = $(".build-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: parts().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: parts().size, total: ITEMS.length }))}`;
        }
      }
      msg += ` <button type="button" class="go-on" data-house-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
      const dot = flow.parentNode && flow.parentNode.querySelectorAll(".dots li")[at]; if (dot && ok) dot.classList.add("is-done");
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pad");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redo = (el, html, focus) => { if (!el) return; el.outerHTML = html; const f = focus && $(focus); if (f) f.focus({ preventScroll: true }); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; redo(t.closest("[data-maker]"), maker(K.lesson(d.lesson)), `[data-maker="${d.lesson}"] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.show) { shown[d.show] = true; redo(t.closest("[data-maker]"), maker(K.lesson(d.lesson)), `[data-maker="${d.lesson}"] .is-a`); return; }
    if (d.door) {
      const L = K.lesson(d.lesson), st = doorState[L.id], r = roundsOf(L.id)[st.at];
      if (d.door === r.answer) { st.done = true; autoSay(r.after); } else st.wrong.push(d.door);
      redo(t.closest("[data-club]"), door(L), st.done ? `[data-club="${L.id}"] [data-door-next]` : null); return;
    }
    if (d.doorNext) { const L = K.lesson(d.doorNext), st = doorState[L.id]; st.at = (st.at + 1) % roundsOf(L.id).length; st.done = false; st.wrong = []; redo(t.closest("[data-club]"), door(L), `[data-club="${L.id}"] .club-line`); return; }
    if (d.page) { page[d.page] = +d.to; redo(t.closest("[data-book]"), book(storyOf(d.page), d.page, !d.page.startsWith("r")), `[data-book="${d.page}"] .is-next`); return; }
    if (d.song != null) { const i = +d.song; if (heardSong.has(i)) heardSong.delete(i); else heardSong.add(i); const L = K.lesson(d.lesson); redo(t.closest("[data-song-box]"), song(L.song, L), `[data-song="${i}"]`); return; }
    if (d.hide) { quiet[d.hide] = !quiet[d.hide]; const L = K.lesson(d.hide); redo(t.closest("[data-chant]"), chant(L.chant, L), `[data-hide="${d.hide}"]`); return; }
    if (d.who) { const L = K.lesson("5"); if (d.who === L.who[whoSt.at][2]) whoSt.done = true; else whoSt.wrong.push(d.who); redo(t.closest("[data-who-box]"), whoDoes(L), whoSt.done ? "[data-who-next]" : null); return; }
    if (d.whoNext != null) { const L = K.lesson("5"); whoSt.at = (whoSt.at + 1) % L.who.length; whoSt.done = false; whoSt.wrong = []; redo(t.closest("[data-who-box]"), whoDoes(L), "[data-who-box] .face"); return; }
    if (d.tick) { const S = K.lesson("6").listening; if ((d.tick === "yes") === S.lines[lis.at].yes) { lis.done = true; lis.wrong = false; } else lis.wrong = true; redo(t.closest("[data-listening]"), listening(S), lis.done ? "[data-lis-next]" : ".ear-big"); return; }
    if (d.lisNext != null) { const S = K.lesson("6").listening; lis.at = (lis.at + 1) % S.lines.length; lis.done = false; lis.wrong = false; redo(t.closest("[data-listening]"), listening(S), ".ear-big"); return; }
    if (d.write != null) { const got = store.get("write", {}); got[d.write] = +d.opt; store.set("write", got); redo(t.closest("[data-writing]"), writing(K.lesson("6").writing), `[data-write="${d.write}"][data-opt="${d.opt}"]`); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; redo(t.closest(".practice"), practice(L)); return; }
    if (d.houseNext != null || d.houseReset != null) { if (d.houseReset != null) { store.set("house", []); store.set("houseAt", 0); } redo($("#build"), house()); }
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
