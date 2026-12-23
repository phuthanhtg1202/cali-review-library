/* The Pizza Place: this unit's own screens.
   Opening day at a new restaurant. The menu is a steel order rail in the kitchen window: six paper order tickets, one per
   lesson (Table 1 to 6), each stamped SERVED once all its words are heard. Words are dishes on a menu board, grammar is
   written on the chalk specials board, the sentence builder is the server's order pad, and the big review is the dinner
   rush: every right answer carries one dish out to the big table.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use.
   Pictures are files under assets/img/ (blank placeholders for now, prompts in ART-PROMPTS.md); small icons are drawn here. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => (r.querySelectorAll ? [...r.querySelectorAll(s)] : []);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  let current = VIEWS[0];
  let bankFilter = "all";

  /* ---------- small pieces ---------- */
  const PATHS = {
    listen: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12"/>',
    next: '<path d="M9 5l7 7-7 7"/>', back: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', cross: '<path d="M7 7l10 10M17 7L7 17"/>', eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    arrow: '<path d="M4 12h15M14 7l5 5-5 5"/>', reset: '<path d="M5 12a7 7 0 1 0 2-5"/><path d="M5 4v4h4"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    clap: '<path d="M8 13l-2-6a1.5 1.5 0 0 1 2.8-1L11 11M11 11l-1.5-5a1.5 1.5 0 0 1 2.8-1l2.2 6M14.5 11l-.8-3a1.5 1.5 0 0 1 2.8-.9l1.6 5.4a6 6 0 0 1-4 7.4 6 6 0 0 1-6.8-2.9L6.5 14"/>',
  };
  const ic = (name, alt = "") => `<svg class="ic ic-${name}" viewBox="0 0 24 24"${alt ? ` role="img" aria-label="${esc(alt)}"` : ' aria-hidden="true"'}>${PATHS[name] || ""}</svg>`;
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${ic("listen")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const hear = (text, label = "Listen", cls = "hear") => `<button type="button" class="${cls}" data-say="${esc(K.plain(text))}">${ic("listen")}<span>${esc(label)}</span></button>`;
  const hearAll = (lines, label) => `<button type="button" class="hear" data-say-all="${esc(JSON.stringify(lines.map(K.plain)))}">${ic("listen")}<span>${esc(label)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the formula, chalked on the specials board: " + " splits chalk chips, " → " is an arrow, a line break starts a new rule */
  const formula = (src) => String(src || "").split(/\n/).map((rule) => `<p class="formula">${rule.split(/\s+→\s+/).map((part) =>
    part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join(`<span class="plus" aria-hidden="true">+</span>`)).join(ic("arrow", "becomes"))}</p>`).join("");
  const card = (cls, land, title, titleVi, body, extra = "") => `<section class="card ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="card-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  const source = (o) => (o && o.source ? `<p class="source">${esc(nice(o.source))}${vi(o.sourceVi)}</p>` : "");
  const heardIn = (L) => { const heard = store.ticked("heard"); return L.words.filter((w) => heard.has(`${L.id}:${w.word}`)).length; };

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-text">
        <p class="landing-kicker">Opening day <span lang="vi">Ngày khai trương</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1"><span>${esc(H.start)} <span lang="vi">${esc(H.startVi || "")}</span></span>${ic("next")}</button>
      </div>`;
  }

  /* ---------- the order rail (menu): one paper ticket per lesson ---------- */
  function renderNav(view) {
    const ticket = (v, cls, top, title, titleVi, foot, picture, served) => `<li><button type="button" class="ticket ${cls}${view === v ? " is-here" : ""}${served ? " is-served" : ""}" data-go="${v}"${view === v ? ' aria-current="page"' : ""}>
      <span class="ticket-top">${esc(top)}</span>${picture ? `<img src="${picture}" alt="">` : ""}
      <span class="ticket-name">${esc(nice(title))}${vi(titleVi)}</span><span class="ticket-foot">${foot}</span>
      ${served ? `<span class="stamp" aria-label="served">Served</span>` : ""}</button></li>`;
    return `<p class="rail-label">Today’s orders <span lang="vi">Đơn gọi món hôm nay</span></p>
      <ol class="rail">${LESSONS.map((L) => {
        const n = heardIn(L);
        return ticket(`lesson-${L.id}`, "is-lesson", L.table, L.title, L.titleVi, `${n} / ${L.words.length} heard`, L.stop, n === L.words.length);
      }).join("")}
      ${ticket("review", "is-extra", "Dinner rush", "The big table", "Bàn tiệc lớn", `${served()} / ${dishes.length} served`, U.final.stop, served() >= dishes.length)}
      ${ticket("bank", "is-extra", "Order pad", "All questions", "Tất cả câu hỏi", `${K.questions({ shuffle: false }).length} questions`, "")}
      ${ticket("games", "is-extra", "Break room", "Games", "Trò chơi", "play", "")}
    </ol>`;
  }

  /* ---------- words: dishes on the menu board ---------- */
  function dish(L, w) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="dish${heard ? " is-heard" : ""}${w.long ? ` long-${w.long}` : ""}">
      <button type="button" class="dish-face" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="Hear ${esc(w.word)}">
        <span class="dish-pic"><img src="${esc(w.image)}" alt="${esc(w.word)}"></span>
        <span class="dish-word">${esc(nice(w.word))}</span>${vi(w.vi)}
        ${heard ? `<span class="tick">${ic("check", "heard")}</span>` : ""}</button>
      ${w.model ? listen(w.model, w.modelVi, "dish-say") : ""}
    </li>`;
  }
  const words = (L) => card("menu", "vocab", "On the menu", "Từ mới trong thực đơn", `<p class="how">Tap a dish to hear it. ${vi("Chạm vào món để nghe từ.")}</p>
    <ul class="dishes" style="--cols:${L.cols || 4}">${L.words.map((w) => dish(L, w)).join("")}</ul>`);

  /* ---------- grammar: the chalk specials board ---------- */
  const arrows = (rows) => `<div class="struct"><p class="struct-h">General structure ${vi("Cấu trúc chung")}</p><ol>${rows.map(([a, b, why], i) =>
    `<li><span class="s-n">${i + 1}</span><span class="s-from">${esc(nice(a))}</span>${ic("arrow", "becomes")}<span class="s-to">${esc(nice(b))}</span><span class="s-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>`;
  function grammar(L) {
    const g = L.grammar, steps = (g && g.steps) || [];
    if (!steps.length) return "";
    const body = steps.map((s, i) => `<article class="special">
      <p class="special-n">${esc(nice(s.step))}</p>
      <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
      ${formula(s.formula)}
      ${arrows(s.arrows || [])}
      <div class="special-body">
        <div class="special-pics">${(s.images || (s.image ? [s.image] : [])).map((src) => `<img src="${src}" alt="">`).join("")}</div>
        <div><p class="special-en">${esc(nice(s.en))}</p><p class="special-vi" lang="vi">${esc(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${listen(en, v)}</li>`).join("")}</ul></div>
      </div>
      <button type="button" class="chalk-btn" data-deck-open="${L.id}" data-step="${i + 1}">${ic("eye")}<span>Step by step ${vi("Xem từng bước")}</span></button>
    </article>`).join("");
    return card("specials", "grammar", g.title || "Grammar", g.titleVi || "Ngữ pháp", `<div class="board">${body}</div>${L.oops ? oops(L.oops) : ""}`);
  }
  const oops = (o) => `<div class="oops"><p class="oops-wrong">${ic("cross", "wrong")}<s>${esc(nice(o.wrong))}</s></p><p class="oops-right">${ic("check", "right")}<b>${esc(nice(o.right))}</b></p><p>${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`;

  /* ---------- the order pad: pick who and when ---------- */
  const picks = {};
  function orderPad(L) {
    const B = L.builder;
    if (!B) return "";
    const p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0));
    const r = K.row(B, p) || B.rows[0];
    const pickers = B.pickers.map((pk, i) => `<fieldset class="pick"><legend>${esc(pk.label)}${vi(pk.labelVi)}</legend>${pk.options.map((o, j) =>
      `<button type="button" data-pick="${L.id}" data-i="${i}" data-j="${j}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("");
    return card("pad", "", "The order pad", "Sổ ghi món", `<p class="how">${esc(nice(B.how))}${vi(B.howVi)}</p>${pickers}
      <div class="pad-stage">${r.image ? `<img src="${r.image}" alt="">` : ""}<div><p class="pad-tag">${esc(r.tag || "")}</p><p class="built">${blocks(r.q)}</p><p class="built-vi" lang="vi">${esc(r.qVi)}</p>${hear(K.sentence(r.q))}</div></div>
      <ul class="legend">${B.legend.map(([role, label]) => `<li><span class="r-${role}">${esc(label)}</span></li>`).join("")}</ul>`, ` id="pad-${L.id}"`);
  }

  /* ---------- the book's own parts ---------- */
  function storyPart(L) {
    const S = L.story;
    if (!S) return "";
    return card("story", "story", S.title, S.titleVi, `${source(S)}${hearAll(S.panels.flatMap((p) => p.lines.map((l) => l[1])), "Hear the whole story")}
      <ol class="panels">${S.panels.map((p) => `<li><img src="${p.image}" alt="${esc(p.alt)}"><ul>${p.lines.map(([who, en, v]) =>
        `<li class="${S.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul></li>`).join("")}</ol>`);
  }
  function songPart(L) {
    const S = L.song;
    if (!S) return "";
    return card("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`, `<p class="how">Student Book page ${S.page}, track ${S.track}. ${esc(S.note)}${vi(S.noteVi)}</p>
      <ul class="listen-for">${S.listenFor.map((t) => `<li><button type="button" class="chip" data-count="0" data-heard-word>${esc(nice(t))} <b>0</b></button></li>`).join("")}</ul>
      <h4>After the song: usually … but today ${vi("Sau bài hát: thường … nhưng hôm nay")}</h4>
      <ul class="pairs">${S.pairs.map(([a, b, av, bv]) => `<li>${listen(a, av, "line")}${listen(b, bv, "line is-now")}</li>`).join("")}</ul>`);
  }
  function girlsPart(L) {
    const G = L.girls;
    if (!G) return "";
    return card("girls", "", "Think of a girl", "Nghĩ về một bạn gái", `<p class="how">Your friend says two sentences. Who is it? Tap her picture. ${vi("Bạn em nói hai câu. Đó là ai? Chạm vào tranh của bạn ấy.")}</p>
      <ul class="girls">${G.map((g) => `<li><button type="button" data-say="${esc(K.plain(g.en))}" data-show><img src="${g.image}" alt="${esc(g.name)}"><b>${esc(g.name)}</b>
        <span class="girl-times"><span>${esc(g.usual)}</span><span>${esc(g.now)}</span></span><span class="hid">${esc(nice(g.en))}${vi(g.vi)}</span></button></li>`).join("")}</ul>`);
  }
  function rhymePart(L) {
    const S = L.chant;
    if (!S) return "";
    const sounds = ["ai", "ay", "a_e", "ee", "ea", "ey"];
    return `${card("rhyme", "", S.title, S.titleVi, `${source(S)}${hearAll(S.lines.map((l) => l[0]), "Hear the rhyme")}
      <ol class="verse">${S.lines.map(([en, v]) => `<li>${listen(en, v, "line")}</li>`).join("")}</ol>`)}
      ${card("sort", "", "Which spelling?", "Viết bằng vần nào?", `<ul class="sorter">${L.words.map((w) => `<li><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><div class="two">${sounds.map((s) =>
        `<button type="button" class="chip" data-try="${s === w.sound ? 1 : 0}" data-say="${s === w.sound ? esc(w.word) : ""}" aria-label="${esc(w.vi)}: ${s}">${s}</button>`).join("")}</div></li>`).join("")}</ul>`)}
      ${L.odd ? card("odd", "", "Which sound is different?", "Từ nào có âm khác?", `<ol class="odd">${L.odd.map((o) => `<li><div class="two">${o.words.map((t) =>
        `<button type="button" class="chip" data-try="${t === o.answer ? 1 : 0}" data-say="${esc(t)}">${esc(t)}</button>`).join("")}</div></li>`).join("")}</ol>`) : ""}`;
  }
  function readingPart(L) {
    const R = L.reading;
    if (!R) return "";
    return `${card("magazine", "", R.title, R.titleVi, `${source(R)}
      <div class="articles">${R.parts.map((p) => `<article><img src="${p.image}" alt="${esc(p.who)}"><h4>${esc(p.who)} <span class="from">from ${esc(p.from)}</span>${vi(p.fromVi)}</h4>
        <p class="para">${esc(nice(p.en))}</p><p class="para-vi" lang="vi">${esc(p.vi)}</p>${hear(p.en)}</article>`).join("")}</div>`)}
      ${card("letters", "", "M, U, V or E?", "Viết M, U, V hay E?", `<p class="how">${R.letters.map(([l, c]) => `<b>${l}</b> ${esc(c)}`).join(" · ")}</p>
      <ol class="whois">${R.who.map((d) => `<li><p>${esc(nice(d.line))}${vi(d.vi)}</p><div class="two">${R.letters.map(([l]) =>
        `<button type="button" class="chip" data-try="${l === d.answer ? 1 : 0}" aria-label="${l}">${l}</button>`).join("")}</div><p class="proof">“${esc(nice(d.proof))}”</p></li>`).join("")}</ol>`)}`;
  }
  function listeningPart(L) {
    const S = L.listening;
    if (!S) return "";
    return `${card("listening", "", S.title, S.titleVi, `${source(S)}
      <p class="how">Listen and number the pictures. Tap them in the order you hear them. ${vi("Nghe và đánh số tranh. Chạm tranh theo thứ tự em nghe.")}</p>
      ${hearAll(S.talks.map((t) => t.en), "Play the recording")}
      <ul class="order" data-order>${S.pictures.map((p) => `<li><button type="button" data-ordinal="${S.talks.findIndex((t) => t.pic === p.id) + 1}"><img src="${p.image}" alt="${esc(p.alt)}"><b class="order-letter">${p.id}</b><span class="order-num"></span></button></li>`).join("")}</ul>
      <p class="feedback" aria-live="polite"></p>
      <h4>Listen again and choose the word ${vi("Nghe lại và chọn từ đúng")}</h4>
      <ol class="circle">${S.talks.map((t) => `<li>${hear(t.en, `Talk ${S.talks.indexOf(t) + 1}`)}<div class="two">${t.choices.map((c) => `<button type="button" class="chip" data-try="${c === t.answer ? 1 : 0}">${esc(c)}</button>`).join("")}</div></li>`).join("")}</ol>`)}
      ${card("speaking", "", "Ask and answer", "Hỏi và trả lời", `<p class="how">Ask your friend. Tap a question to hear an answer. ${vi("Hỏi bạn em. Chạm câu hỏi để nghe một câu trả lời mẫu.")}</p>
      <ol class="asks">${S.speaking.map(([q, qv, a, av]) => `<li>${listen(q, qv, "line")}<button type="button" class="line is-reply" data-say="${esc(K.plain(a))}" data-show>${ic("listen")}<span class="hid">${esc(nice(a))}${vi(av)}</span></button></li>`).join("")}</ol>`)}`;
  }
  function syllablePart(L) {
    const S = L.syllables;
    if (!S) return "";
    return card("syllables", "", "Clap and count", "Vỗ tay đếm âm tiết", `<p class="how">Say the word and clap for each part. How many claps? ${vi("Đọc từ và vỗ tay cho mỗi âm tiết. Vỗ mấy lần?")}</p>
      <ol class="claps">${S.map(([word, parts, n]) => `<li><button type="button" class="clap-word" data-say="${esc(parts.replace(/-/g, ". "))}. ${esc(word)}">${ic("listen")}<b>${esc(word)}</b></button>
        <div class="two">${[1, 2, 3, 4].map((k) => `<button type="button" class="chip" data-try="${k === n ? 1 : 0}" data-reveal="${esc(parts)}" aria-label="${k} syllables">${k}</button>`).join("")}</div><span class="parts" aria-live="polite"></span></li>`).join("")}</ol>`);
  }
  function writingPart(L) {
    const W = L.writing;
    if (!W) return "";
    return card("writing", "", W.title, W.titleVi, `<p class="how">${esc(W.note)}${vi(W.noteVi)}</p>
      <div class="frames">${W.frames.map((f, i) => `<fieldset class="pick"><legend>${esc(nice(f.before))} …</legend>${f.options.map((o) =>
        `<button type="button" data-frame="${i}" data-value="${esc(o)}" aria-pressed="false">${esc(nice(o))}</button>`).join("")}</fieldset>`).join("")}</div>
      <p class="notebook" id="notebook">${W.frames.map((f, i) => `<span data-slot="${i}">${esc(nice(f.before))} <b>______</b>${esc(f.after)}</span>`).join(" ")}</p>
      <button type="button" class="hear" data-say-notebook>${ic("listen")}<span>Read my paragraph</span></button>`);
  }

  /* ---------- questions ---------- */
  const qState = {};
  function question(q) {
    const p = q.tiles || q.choices ? q : K.prepare(q);
    qState[p.id] = { q: p, tries: 0, built: [] };
    const picture = p.image ? `<img class="q-pic" src="${p.image}" alt="">` : "";
    const passage = p.passage ? `<blockquote>${hear(p.passage, "Hear it", "hear small")} ${esc(nice(p.passage))}</blockquote>` : "";
    let body = "";
    if (p.mode === "mc" || p.mode === "tf") body = `<div class="opts">${p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.mode === "blank") body = `<div class="blank"><input type="text" autocomplete="off" autocapitalize="off" aria-label="Your answer"><button type="button" class="chip" data-check>${ic("check")}<span>Check</span></button></div>`;
    else body = `<p class="built-line" aria-live="polite"></p><div class="tiles">${p.tiles.map((t, i) => `<button type="button" class="chip" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <button type="button" class="chip undo" data-undo>${ic("back")}<span>Undo</span></button>`;
    return `<div class="q" data-q="${esc(p.id)}">${passage}${picture}<p class="q-prompt">${esc(nice(p.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div>`;
  }
  function practice(L) {
    const list = K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 6 }).map(K.prepare);
    return card("practice", "practice", "Check the order", "Luyện tập", `<div class="qlist">${list.map(question).join("")}</div>`);
  }

  /* ---------- lessons ---------- */
  function renderLesson(L) {
    const n = LESSONS.indexOf(L);
    const next = LESSONS[n + 1] ? [`lesson-${LESSONS[n + 1].id}`, `Next order: ${LESSONS[n + 1].table}`, "Đơn tiếp theo"] : ["review", "Go to the dinner rush", "Đến giờ cao điểm bữa tối"];
    return `<div class="shift" data-pea="lesson">
      <header class="shift-head"><img src="${L.stop}" alt=""><div><p class="shift-table">${esc(L.table)} · Student Book page ${L.page}</p>
        <h2>${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      ${words(L)}${storyPart(L)}${grammar(L)}${orderPad(L)}${songPart(L)}${girlsPart(L)}${rhymePart(L)}${readingPart(L)}${listeningPart(L)}${syllablePart(L)}${writingPart(L)}${practice(L)}
      <button type="button" class="turn" data-go="${next[0]}"><span>${esc(nice(next[1]))} ${vi(next[2])}</span>${ic("next")}</button>
    </div>`;
  }

  /* ---------- the dinner rush: every right answer carries a dish to the big table ---------- */
  const dishes = U.collect.items;
  const served = () => Math.min(store.get("served", 0), dishes.length);
  let pool = null;
  function nextQuestion() {
    if (!pool || !pool.length) pool = K.interleave(K.shuffle(K.questions({ modes: ["mc", "tf"] }).filter((q) => !(U.final.skip || []).includes(q.id))));
    return K.prepare(pool.shift());
  }
  function bigTable(n) {
    return `<ol class="table" aria-label="The big table">${dishes.map((it, i) => `<li class="${i < n ? "is-served" : ""}">${i < n
      ? `<button type="button" data-say="${esc(it.word)}"><img src="${it.image}" alt=""><span>${esc(nice(it.word))}</span></button>`
      : `<span class="place"><span class="place-n">${i + 1}</span></span>`}</li>`).join("")}</ol>`;
  }
  function rush() {
    const n = served(), T = U.collect, done = n >= dishes.length;
    return `${bigTable(n)}
      <p class="board-count">${esc(K.fill(T.board, { n, total: dishes.length }))}${vi(K.fill(T.boardVi, { n, total: dishes.length }))}</p>
      ${done ? `<div class="solved"><p class="solved-line">${esc(nice(T.cheerAll))}</p><p>${esc(nice(T.all))}${vi(T.allVi)}</p>${hear(T.cheerAll, "Hear the cheer")}
        <button type="button" class="chip" data-reset>${ic("reset")}<span>${esc(T.again)} ${vi(T.againVi)}</span></button></div>`
      : `<p class="how">${esc(nice(T.how))}${vi("Mỗi câu trả lời đúng mang một món ra bàn.")}</p><div class="rush-q" data-rush>${question(nextQuestion())}</div>`}`;
  }
  function renderReview() {
    const F = U.final;
    const deck = K.words().filter((w, i, all) => all.findIndex((x) => x.word === w.word) === i);
    return `<div class="shift" data-pea="review">
      <header class="shift-head"><img src="${F.stop}" alt=""><div><p class="shift-table">Dinner rush</p><h2>The big table ${vi("Bàn tiệc lớn")}</h2><p>${esc(nice(F.intro))}${vi(F.introVi)}</p></div></header>
      ${card("rush", "", "Serve the dishes", "Mang món ra bàn", `<div id="rush">${rush()}</div>`)}
      ${card("recap", "", "What we can say", "Mẫu câu cả bài", `<ul class="recap">${F.summary.map((s) => `<li><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>${listen(s.cue, s.cueVi)}${listen(s.reply, s.replyVi)}</li>`).join("")}</ul>`)}
      ${card("flips", "", "Say it in English", "Nói từ tiếng Anh", `<p class="how">Say it in English, then tap to check. ${vi("Nói bằng tiếng Anh rồi chạm để kiểm tra.")}</p>
        <ul class="flipcards">${deck.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}" data-show><img src="${w.image}" alt=""><span lang="vi">${esc(w.vi)}</span><span class="hid">${esc(nice(w.word))}</span></button></li>`).join("")}</ul>`)}
      ${card("retell", "", "Tell the story again", "Kể lại câu chuyện", F.stories.map((s) => `<h4>${esc(s.title)}${vi(s.titleVi)}</h4><ul class="retold">${s.lines.map(([who, en, v]) =>
        `<li class="${s.right.includes(who) ? "is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "line")}</li>`).join("")}</ul>`).join(""))}
    </div>`;
  }

  /* ---------- the order pad of questions, and the break room ---------- */
  function renderBank() {
    const tabs = [["all", "All", "Tất cả"], ...LESSONS.map((L) => [L.id, L.table, `Bàn ${L.id}`]), ["mix", "Mixed", "Trộn"]];
    const list = K.questions({ lesson: bankFilter, shuffle: false }).map(K.prepare);
    return `<div class="shift" data-pea="bank">
      <details class="filter"><summary>${ic("filter")}<span>Choose a table ${vi("Chọn bài")}</span></summary>
        <div class="filter-row">${tabs.map(([k, en, v]) => `<button type="button" class="chip" data-bank="${k}" aria-pressed="${bankFilter === k}">${esc(en)}${vi(v)}</button>`).join("")}</div></details>
      <p class="bank-count">${list.length} questions ${vi(`${list.length} câu hỏi`)}</p>
      <div class="qlist bank">${list.map(question).join("")}</div></div>`;
  }
  const renderGames = () => `<div class="shift" data-pea="games"><header class="shift-head is-plain"><div><p class="shift-table">Break room</p><h2>Games ${vi("Trò chơi")}</h2></div></header><div id="gamehost"></div></div>`;

  function render(view) {
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = LESSONS.find((x) => `lesson-${x.id}` === view) || LESSONS[0];
    return renderLesson(L);
  }

  function mountGames() {
    const host = $("#gamehost");
    if (!host) return;
    K.games.mount(host, {
      colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffaf0", accent: C.accent1, accentEdge: "#c99a12", good: C.basil, bad: C.accent2, cool: C.accent4,
        line: "#e2d3b8", wood: "#8a4b1c", sky: "#fbe3c2", display: "Bungee", read: "Archivo" },
    });
  }

  /* ---------- grammar slides: the chalk specials board, one line at a time ---------- */
  const deck = K.slides.deck({
    el: $("#slides"),
    draw: (v) => {
      const s = v.slide;
      const art = s.images ? `<div class="sl-pics">${s.images.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : s.image ? `<div class="sl-pics"><img src="${s.image}" alt=""></div>` : "";
      const line = (key) => (s[key] ? `<p class="sl-line">${s.hot && s.slot === key
        ? `<span class="blocks">${K.slides.marked(s[key], { from: s.from, hot: true }).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
          : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}${b.parts.length > 1 ? " is-split" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join("")}</span>`
        : blocks(s[key])}</p>` : "");
      const mark = s.mark === "→" ? ic("arrow", "becomes") : `<span class="mk">${esc(s.mark || "=")}</span>`;
      return `<div class="chalkboard">
        <header><ol class="sl-dots">${v.list.map((_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""}></button></li>`).join("")}</ol>
          <button type="button" class="sl-close" data-deck="close" aria-label="Close">${ic("close")}</button></header>
        <div class="sl-body">${art}<div class="sl-text">
          ${s.top ? `<p class="sl-top">${esc(nice(s.top))}</p>` : ""}
          ${s.bad ? `<p class="sl-bad">${ic("cross", "wrong")}<s>${esc(nice(s.bad))}</s></p>` : ""}
          ${s.pair ? `<p class="sl-pair"><b>${esc(nice(s.pair[0]))}</b>${mark}<b>${esc(nice(s.pair[1]))}</b></p>` : ""}
          ${line("line")}${line("line2")}
          ${s.piece ? `<p class="sl-piece">${esc(nice(s.piece))} <span lang="vi">${esc(s.means)}</span></p>` : ""}
          ${s.ask ? `<p class="sl-line">${blocks(s.ask.q)}</p>${v.shown ? `<p class="sl-line sl-answer">${blocks(s.ask.a)}</p><p class="sl-vi" lang="vi">${esc(s.aVi || "")}</p>` : `<button type="button" class="chip" data-deck="reveal">${ic("eye")}<span>Show the answer</span></button>`}` : ""}
          ${s.vi ? `<p class="sl-vi" lang="vi">${esc(s.vi)}</p>` : ""}
        </div></div>
        <footer><button type="button" data-deck="back"${v.first ? " disabled" : ""}>${ic("back")}<span>Back</span></button>
          <button type="button" class="sl-say" data-deck="say">${ic("listen")}<span>Listen</span></button>
          <button type="button" data-deck="next"><span>${v.last ? "Done" : "Next"}</span>${ic("next")}</button></footer></div>`;
    },
  });

  /* ---------- show a view ---------- */
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    const main = $("#page");
    main.innerHTML = render(current);
    $("#nav").innerHTML = renderNav(current);
    if (current === "games") mountGames();
    if (window.history && history.replaceState && scroll) history.replaceState(null, "", `#${current}`);
    if (scroll && $("#nav").scrollIntoView) $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" });
  }

  /* ---------- answering ---------- */
  function mark(box, right, st) {
    const fb = $(".feedback", box);
    st.tries++;
    if (right) {
      box.classList.add("is-done");
      store.tick("done", st.q.id);
      fb.innerHTML = `${ic("check")}<span>Yes! ${vi("Đúng rồi!")}</span>`;
    } else {
      const give = st.tries >= 2;
      fb.innerHTML = `${ic("cross")}<span>${give ? `The answer is <b>${esc(nice(st.q.answer))}</b>. ${vi("Đây là đáp án.")}` : `${st.q.hint ? esc(nice(st.q.hint)) : "Try again."} ${vi("Thử lại nhé.")}`}</span>`;
      if (give) box.classList.add("is-shown");
    }
    if (right && store.get("auto", false) && K.spoken(st.q)) K.say(K.spoken(st.q));
    const inRush = box.closest && box.closest("[data-rush]");
    if (right && inRush) {
      const n = served();
      store.set("served", n + 1);
      K.say(`${dishes[n].word}!`);
      setTimeout(() => { const r = $("#rush"); if (r) r.innerHTML = rush(); $("#nav").innerHTML = renderNav(current); }, 900);
    } else if (inRush && st.tries >= 2 && !right) {
      setTimeout(() => { const r = $("#rush"); if (r) r.innerHTML = rush(); }, 2400);
    }
  }

  function onClick(e) {
    const t = e.target.closest && e.target.closest("button, summary");
    if (!t) return;
    const d = t.dataset;
    if (d.go) { show(d.go); return; }
    if (d.deckOpen) { deck.open(d.deckOpen, { step: Number(d.step), from: t }); return; }
    if (d.sayAll) { K.say(JSON.parse(d.sayAll)); return; }
    if ("sayNotebook" in d) { K.say($("#notebook").textContent.replace(/_+/g, "")); return; }
    if (d.word) {
      store.tick("heard", d.word);
      const li = t.closest(".dish");
      if (li && !li.classList.contains("is-heard")) { li.classList.add("is-heard"); t.insertAdjacentHTML("beforeend", `<span class="tick">${ic("check", "heard")}</span>`); }
      $("#nav").innerHTML = renderNav(current);
    }
    if ("show" in d) t.classList.add("is-open");
    if ("heardWord" in d) { const n = Number(d.count) + 1; d.count = String(n); $("b", t).textContent = String(n); t.classList.add("is-right"); return; }
    if (d.pick) {
      const L = K.lesson(d.pick);
      picks[L.id][Number(d.i)] = Number(d.j);
      $(`#pad-${L.id}`).outerHTML = orderPad(L);
      const r = K.row(L.builder, picks[L.id]); if (r) K.say(K.sentence(r.q));
      return;
    }
    if (d.try !== undefined) {
      const ok = d.try === "1";
      t.classList.add(ok ? "is-right" : "is-wrong");
      t.setAttribute("aria-label", `${t.textContent}: ${ok ? "right" : "try again"}`);
      if (ok && d.reveal) { const out = $(".parts", t.closest("li")); if (out) out.textContent = d.reveal; }
      if (ok && t.closest(".whois")) t.closest("li").classList.add("is-proved");
      return;
    }
    if (d.ordinal) {
      const list = t.closest("[data-order]"), fb = list.parentNode.querySelector(".feedback");
      const done = $$("button.is-right", list).length;
      if (Number(d.ordinal) === done + 1) {
        t.classList.remove("is-wrong"); t.classList.add("is-right"); $(".order-num", t).textContent = String(done + 1);
        fb.innerHTML = done + 1 === $$("button", list).length ? `${ic("check")}<span>All in order! ${vi("Đúng hết thứ tự rồi!")}</span>` : "";
      } else if (!t.classList.contains("is-right")) {
        fb.innerHTML = `${ic("cross")}<span>Listen again. Which one comes next? ${vi("Nghe lại nhé. Tranh nào tiếp theo?")}</span>`;
      }
      return;
    }
    if (d.frame !== undefined) {
      const book = $("#notebook"), slot = $(`[data-slot="${d.frame}"] b`, book);
      $$("button", t.parentNode).forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      if (slot) slot.textContent = d.value;
      return;
    }
    if (d.bank) { bankFilter = d.bank; show("bank", { scroll: false }); return; }
    if ("reset" in d) { store.set("served", 0); pool = null; $("#rush").innerHTML = rush(); $("#nav").innerHTML = renderNav(current); return; }

    const box = t.closest(".q");
    if (!box) return;
    const st = qState[box.dataset.q];
    if (!st || box.classList.contains("is-done") || box.classList.contains("is-shown")) return;
    if (d.answer !== undefined) {
      const right = K.judge(st.q, d.answer);
      t.classList.add(right ? "is-right" : "is-wrong");
      mark(box, right, st);
    } else if ("check" in d) {
      const v = $("input", box).value;
      if (v.trim()) mark(box, K.judge(st.q, v), st);
    } else if (d.tile !== undefined) {
      st.built.push(Number(d.tile)); t.disabled = true;
      $(".built-line", box).textContent = st.built.map((i) => st.q.tiles[i]).join(" ");
      if (st.built.length === st.q.tiles.length) {
        const right = K.judge(st.q, st.built.map((i) => st.q.tiles[i]));
        mark(box, right, st);
        if (!right && !box.classList.contains("is-shown")) { st.built = []; $$("[data-tile]", box).forEach((b) => { b.disabled = false; }); $(".built-line", box).textContent = ""; }
      }
    } else if ("undo" in d && st.built.length) {
      const i = st.built.pop();
      const b = $(`[data-tile="${i}"]`, box); if (b) b.disabled = false;
      $(".built-line", box).textContent = st.built.map((k) => st.q.tiles[k]).join(" ");
    }
  }

  window.PeaPage = { views: () => ["landing", ...VIEWS], render: (view) => (view === "landing" ? renderLanding() : render(view)), question, show, deck };

  /* ---------- start ---------- */
  $("#landing").innerHTML = renderLanding();
  const main = $("#page");
  const hash = (location.hash || "").slice(1);
  show(VIEWS.includes(hash) ? hash : "lesson-1", { scroll: false });
  K.wireSpeech(document);
  [$("#landing"), $("#nav"), main].forEach((el) => el && el.addEventListener && el.addEventListener("click", onClick));
  if (main && main.addEventListener) main.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT") { const b = e.target.parentNode.querySelector("[data-check]"); if (b) b.click(); }
  });
  const toggle = (id, key, start, apply) => {
    const b = $(id);
    if (!b) return;
    const set = (on) => { b.setAttribute("aria-pressed", String(on)); store.set(key, on); apply(on); };
    set(store.get(key, start));
    if (b.addEventListener) b.addEventListener("click", () => set(!store.get(key, start)));
  };
  toggle("#viToggle", "vi", true, (on) => document.body.classList.toggle("no-vi", !on));
  toggle("#autoToggle", "auto", false, () => {});
  if (window.addEventListener) window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS.includes(h) && h !== current) show(h); });
})();
