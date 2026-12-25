/* Lighthouse of Languages: this unit's own design.
   A red-and-white lighthouse on a rocky island that welcomes ships from every country. A dark strip of sea along the
   top is the lesson menu: one ship per lesson, its cabin windows light up as its words are heard, and the lighthouse
   beam reaches it when all of them are. Words are frosted sea-glass pebbles that turn clear when heard; grammar is
   written on unrolled scrolls, the general structure across the paper and the numbered arrows on the rungs of a ladder
   down the margin; the big review is the lamp room, where each right answer fits one glass panel of the great lens
   until the beam shines out. The grammar slides play in the round window of the signal lamp.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const INKS = ["coral", "glass", "lamp", "sea"];
  const ink = (i) => INKS[i % INKS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SHIP = '<svg class="ship-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3v9H5l6-9zm2 2l5 7h-5zM2 14h20l-3 6H5z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: one line per rule; " → " joins two halves; " + " splits the slots into chips */
  const formula = (src) => String(src || "").split("\n").map((row) => `<p class="formula">${row.split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`).join("");
  /* a message title in the unit's swash letters: the first word large, the rest smaller in lamp yellow */
  const swash = (words, cls = "swash") => `<span class="${cls}" aria-hidden="true"><span class="sw-w">${esc(words[0])}</span>${words.length > 1 ? ` <span class="sw-w is-last">${esc(words.slice(1).join(" "))}</span>` : ""}</span>`;
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-beam" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-kicker">${SHIP}<span>Ships from every country</span> <span lang="vi">Tàu từ khắp nơi</span></p>
        <h1 class="landing-title"><span class="sr">${esc(U.meta.title)}</span>${swash(U.meta.titleWords, "swash swash-big")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Đón con tàu đầu tiên</span></button>
      </div>`;
  }

  /* ---------- the strip of sea with its ships (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function status(L) {
    const n = heardIn(L);
    return n >= L.words.length ? ["in", "In the beam", "Đã vào luồng sáng"] : n ? ["near", "Sailing in", "Đang cập bến"] : ["far", "Far out at sea", "Còn ngoài khơi"];
  }
  function renderNav() {
    const rows = LESSONS.map((L, i) => {
      const [st, en, sv] = status(L), here = current === `lesson-${L.id}`, lit = Math.round((heardIn(L) / Math.max(1, L.words.length)) * 4);
      return `<li><button type="button" class="ship st-${st} i-${ink(i)}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Ship ${esc(L.id)}: ${esc(nice(L.title))}. ${en}, ${heardIn(L)} of ${L.words.length} words heard">
        <span class="s-boat" aria-hidden="true"><span class="s-sail"><b>${esc(L.id)}</b></span><span class="s-hull">${[0, 1, 2, 3].map((k) => `<i class="${k < lit ? "on" : ""}"></i>`).join("")}</span></span>
        <span class="s-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="s-st" aria-hidden="true">${en} <span lang="vi">${sv}</span></span></button></li>`;
    }).join("");
    const extra = [["review", "The lamp room", "Phòng đèn", "lamp"], ["bank", "The keeper’s chest", "Rương câu hỏi", "chest"], ["games", "Rock pools", "Hồ đá: trò chơi", "pool"]]
      .map(([v, t, tv, kind]) => `<li class="is-extra"><button type="button" class="ship is-place p-${kind}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}>
        <span class="s-place" aria-hidden="true"></span><span class="s-name">${t}</span><span class="s-st" lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="sea"><ol class="ships" aria-label="Lessons">${rows}${extra}</ol></div>`;
  }

  /* ---------- sea-glass pebbles (words) ---------- */
  const SHAPES = ["a", "b", "c", "d"];
  function pebble(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="pebble g-${SHAPES[i % SHAPES.length]} i-${ink(i)}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="pebble-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it${heard ? ", heard" : ""}">
        <span class="pebble-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="pebble-word">${esc(nice(w.word))}</span><span class="pebble-vi" lang="vi">${esc(w.vi)}</span>
        <span class="pebble-tick" aria-hidden="true">✓</span>
      </button>
      ${w.model ? `<button type="button" class="pebble-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return panel("glass", "vocab", talk ? "Phrases from the ship" : "Sea-glass words", talk ? "Mẫu câu từ con tàu" : "Từ vựng thủy tinh biển",
      `<p class="how">Tap a pebble to hear it. Every pebble you hear turns clear.${vi("Chạm vào viên đá để nghe. Viên nào đã nghe sẽ trong suốt.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} heard <span lang="vi">đã nghe</span></p>
       <ul class="pebbles" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => pebble(w, L, i)).join("")}</ul>`);
  }

  /* ---------- message scrolls (grammar) ---------- */
  function passes(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("scrolls", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="scroll-list">${G.steps.map((s, i) => `<li class="scroll i-${ink(i)}">
          <div class="scroll-main">
            <p class="scroll-step"><span class="scroll-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ")[0] || `Step ${i + 1}`))}</p>
            <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="scroll-label">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
            <p class="scroll-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="scroll-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="scroll-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Watch it step by step <span lang="vi">Xem từng bước</span></button>
          </div>
          <div class="scroll-rope">
            <img src="${(s.images || [s.image])[0]}" alt="" loading="lazy">
            ${(s.arrows || []).length ? `<ol class="arrows knots">${s.arrows.map(([from, to, why], k) => `<li><span class="ar-no" aria-hidden="true">${k + 1}</span>
              <span class="ar-pair"><span class="ar-from">${esc(nice(from))}</span><span class="ar-to" aria-label="becomes">→</span><span class="ar-end">${esc(nice(to))}</span></span>
              <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol>` : ""}
          </div></li>`).join("")}</ol>`);
  }

  /* ---------- the message writer (builder) ---------- */
  const picks = {};
  function desk(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const out = [[r.q, r.qVi, B.askLabel || "Ask", B.askLabelVi || "Hỏi"], [r.a, r.aVi, B.answerLabel || "Answer", B.answerLabelVi || "Đáp"]].filter(([s]) => s);
    return panel("desk", "", "Write a message", "Viết lời nhắn",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="desk-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="desk-out"><img src="${pic}" alt="">
         <div class="desk-lines">${out.map(([s, v, lab, labVi]) => `<p class="desk-label">${esc(lab)}${vi(labVi)}</p><button type="button" class="desk-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-desk="${esc(L.id)}"`);
  }

  /* ---------- story, reading, listening, writing, song ---------- */
  function postcards(st) {
    return panel("snaps", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="cards snaps-row">${st.panels.map((p, i) => `<li class="card"><figure><span class="card-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }
  function magazine(R) {
    return panel("messages", "", R.title, R.titleVi,
      `<p class="how">${esc(R.intro)}${vi(R.introVi)}</p>
       <ol class="qa-list">${R.paras.map((p, i) => `<li class="qa i-${ink(i)}"><details><summary><span class="qa-no" aria-hidden="true">${i + 1}</span><span>${esc(nice(p.q))}${vi(p.qVi)}</span></summary>
         <div class="qa-body"><img src="${p.image}" alt="" loading="lazy">${listen(p.en, p.vi, "say say-para")}</div></details></li>`).join("")}</ol>
       <p class="source">${esc(R.source)}${vi(R.sourceVi)}</p>`);
  }
  const picked = {};
  function arrivals(N) {
    const reasons = N.speakers.map((s) => s.reason), order = [1, 3, 0, 2].filter((k) => k < reasons.length);
    return panel("voices", "", N.title, N.titleVi,
      `<p class="how">${esc(N.how)}${vi(N.howVi)}</p>
       <ol class="arr-list">${N.speakers.map((s, i) => {
         const got = picked[i];
         return `<li class="arr${got === s.reason ? " is-done" : ""}" data-arr="${i}"><img src="${s.image}" alt="">
           <div class="arr-body"><p class="arr-name">${esc(s.name)} <span class="arr-lang">${esc(s.language)}${vi(s.languageVi)}</span></p>
             ${listen(s.en, got === s.reason ? s.vi : "", "say say-arr")}
             <p class="arr-ask">Why is ${esc(s.name)} learning ${esc(s.language)}?${vi("Vì sao bạn ấy học?")}</p>
             <div class="arr-opts">${order.map((k) => { const r = reasons[k], st = got === s.reason ? (r === s.reason ? "right" : "") : (picked[`${i}:${r}`] ? "wrong" : "");
               return `<button type="button" data-reason="${esc(r)}"${st ? ` data-state="${st}"` : ""}${st || got === s.reason ? " disabled" : ""}>${esc(r)}</button>`; }).join("")}</div>
             ${got === s.reason ? `<p class="arr-yes">Yes: ${esc(s.reason)}.${vi(s.reasonVi)}</p>` : ""}</div></li>`;
       }).join("")}</ol>
       <p class="source">${esc(N.source)}${vi(N.sourceVi)}</p>`, " data-arrivals");
  }
  let adAt = 0, adMiss = "";
  function advert(T) {
    const done = adAt >= T.order.length, pool = [3, 0, 4, 1, 2].filter((k) => k < T.order.length);
    const tk = T.task;
    return panel("advert", "", T.title, T.titleVi,
      `<div class="poster">${T.parts.map((p, i) => `<div class="poster-part pp-${i}">${listen(p.text, "", "say say-ad")}<p class="poster-note">${esc(p.note)}${vi(p.noteVi)}</p></div>`).join("")}</div>
       <div class="order" data-ad-board>
         <h4>Build the advertisement${vi("Sắp xếp bài quảng cáo")}</h4>
         <p class="how">Tap the parts from the top of the advertisement to the end.${vi("Chạm vào các phần theo thứ tự từ trên xuống dưới.")}</p>
         <ol class="order-built" aria-live="polite">${T.order.slice(0, adAt).map((t, i) => `<li>${esc(t)}${vi(T.orderVi[i])}</li>`).join("")}</ol>
         ${done ? `<p class="order-done">That’s the whole advertisement!${vi("Đúng cả bài quảng cáo rồi!")} <button type="button" class="link-btn" data-ad-reset>Do it again <span lang="vi">Làm lại</span></button></p>`
           : `<div class="order-pool">${pool.filter((k) => k >= adAt).map((k) => `<button type="button" class="strip${adMiss === String(k) ? " is-miss" : ""}" data-ad="${k}">${esc(T.order[k])}</button>`).join("")}</div>
              <p class="feedback" aria-live="polite">${adMiss ? `Not that one yet. What comes next?${vi("Chưa phải phần này. Phần nào tiếp theo?")}` : ""}</p>`}
       </div>
       <div class="write-task"><h4>${esc(tk.title)}${vi(tk.titleVi)}</h4><p class="how">${esc(tk.how)}${vi(tk.howVi)}</p>
         <ol class="mia">${tk.pictures.map((p, i) => `<li><span class="mia-no">${i + 1}</span><img src="${p}" alt="" loading="lazy"></li>`).join("")}</ol>
         <p class="word-bank">${tk.bank.map((b) => `<span>${esc(nice(b))}</span>`).join("")}</p>
         <details class="model"><summary>Show a model story <span lang="vi">Xem bài mẫu</span></summary>${listen(tk.model, tk.modelVi, "say say-model")}</details></div>
       <p class="source">${esc(T.source)}${vi(T.sourceVi)}</p>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then sing it.${vi("Chọn từ đúng cho mỗi dòng rồi hát theo.")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const others = bank.filter((b) => b.toLowerCase() !== l.answer.toLowerCase());
         const opts = [l.answer, others[i % others.length], others[(i + 2) % others.length]].sort();
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}${vi(S.sourceVi)}</p>`);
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
    return panel("checkin pool-q", "practice", "Rock pool questions", "Câu hỏi bên hồ đá",
      `<p class="ci-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="ci-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="ci-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return panel("customs", "", "Watch out for the waves: spot the mistake", "Coi chừng sóng: tìm lỗi sai",
      `<div class="customs-card"><p class="customs-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say customs-right")}<p class="customs-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson i-${ink(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="label">
        <div class="lb-main"><p class="lb-kicker">${SHIP}Ship ${esc(L.id)} calls at the lighthouse <span lang="vi">Tàu số ${esc(L.id)} ghé hải đăng</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lb-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="lb-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <div class="lb-seal" aria-hidden="true"><span>${esc(L.id)}</span></div>
      </header>
      ${L.story ? postcards(L.story) : ""}${L.reading ? magazine(L.reading) : ""}
      ${vocab(L)}${L.listening ? arrivals(L.listening) : ""}${L.writing ? advert(L.writing) : ""}${L.song ? song(L.song) : ""}
      ${passes(L)}${L.builder ? desk(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-ship"><button type="button" data-go="${next}">${next === "review" ? "Climb to the lamp room" : `Welcome ship ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Leo lên phòng đèn" : `Đón tàu số ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the lamp room (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const got = () => store.ticked("lens");
  function lensQ() { return POOL[store.get("lensAt", 0) % POOL.length]; }
  const panelOn = (w) => `<img src="${w.image}" alt=""><span class="ln-word">${esc(nice(w.word))}</span>`;
  function lens() {
    const f = got(), full = f.size >= ITEMS.length;
    return `<div class="lens-area${full ? " is-full" : ""}" id="lens">
      <div class="lamp"><div class="lamp-beam" aria-hidden="true"></div>
        <ol class="lens-panels" style="--n:${ITEMS.length}">${ITEMS.map((w, i) => {
          const on = f.has(String(i));
          return `<li class="ln-panel${on ? " is-on" : ""} i-${ink(i)}">${on ? panelOn(w) : `<span class="sr">Glass panel ${i + 1}, empty</span><span class="ln-empty" aria-hidden="true">${i + 1}</span>`}</li>`;
        }).join("")}</ol></div>
      <div class="ln-desk">${U.guide ? `<img src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}<div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="ln-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="ln-done"><img src="${U.final.stop}" alt=""><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-ln-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="ci-card ln-q" data-flow="lens"><p class="how">${esc(COL.how)}${vi(COL.howVi)}</p>${question(lensQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="label is-lamp"><div class="lb-main"><p class="lb-kicker">${SHIP}All eight ships <span lang="vi">Cả tám con tàu</span></p><h2 id="h-review">The lamp room${vi("Phòng đèn")}</h2><p class="lb-sub">${esc(F.intro)}${vi(F.introVi)}</p></div>
        <div class="lb-seal" aria-hidden="true"><span>★</span></div></header>
      ${panel("lens-panel", "", "Fit the great lens", "Lắp thấu kính lớn", lens())}
      ${panel("recap", "", "One line from every ship", "Mỗi tàu một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card i-${ink(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${postcards(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the keeper's chest (bank) and the rock pools (games) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">The keeper’s chest${vi("Rương câu hỏi của người gác đèn")}</h2>
      <label>Ship <span lang="vi">Tàu</span> <select id="bankFilter">${[["all", "All ships"], ...LESSONS.map((L) => [L.id, `Ship ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="ci-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Rock pools${vi("Hồ đá: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c99a1e", cool: C.accent4, good: "#2f7d4f", bad: "#b23a3a", display: "Sansita Swashed", read: "Hanken Grotesk" } });
    /* bring the current ship into view along the sea strip only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .ships"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the signal lamp (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    const pct = v.total > 1 ? (v.at / (v.total - 1)) * 100 : 100;
    return `<div class="screen" data-dir="${v.dir || ""}">
      <header class="screen-top"><p>Signal lamp · Ship ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="screen-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="screen-body${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="screen-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="screen-text">${sl.top ? `<p class="screen-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <div class="route" aria-hidden="true"><span class="route-line"><span class="route-done" style="width:${pct.toFixed(1)}%"></span></span><span class="route-boat" style="left:${pct.toFixed(1)}%">${SHIP}</span></div>
      <nav class="screen-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="screen-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="screen-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="route-dots" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Signal lamp" });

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
    if (kind === "lens") {
      if (ok) {
        const f = got(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("lens", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (got().size >= ITEMS.length) { $("#lens").outerHTML = lens(); return; }
          const li = document.querySelectorAll(".ln-panel")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.innerHTML = panelOn(ITEMS[k]); }
          const cnt = $(".ln-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: got().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: got().size, total: ITEMS.length }))}`;
        }
      }
      store.set("lensAt", store.get("lensAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-ln-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".pebble");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-clear");
    const L = K.lesson(key.split(":")[0]), n = $(`[data-got="${L.id}"]`); if (n) n.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-desk]").outerHTML = desk(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".checkin").outerHTML = practice(L); return; }
    if (d.lnNext != null || d.lnReset != null) { if (d.lnReset != null) { store.set("lens", []); store.set("lensAt", 0); } $("#lens").outerHTML = lens(); return; }
    if (d.reason != null) {
      const li = t.closest("[data-arr]"), i = +li.dataset.arr, L = LESSONS.find((x) => x.listening), S = L.listening.speakers[i];
      if (d.reason === S.reason) { picked[i] = S.reason; autoSay(S.en); } else picked[`${i}:${d.reason}`] = true;
      t.closest("[data-arrivals]").outerHTML = arrivals(L.listening); const nx = $(`[data-arr="${i}"] [data-reason]:not([disabled])`); if (nx) nx.focus(); return;
    }
    if (d.ad != null) {
      const T = LESSONS.find((x) => x.writing).writing;
      if (+d.ad === adAt) { adAt += 1; adMiss = ""; } else adMiss = d.ad;
      t.closest(".advert").outerHTML = advert(T); const nx = $("[data-ad]"); if (nx && !adMiss) nx.focus(); return;
    }
    if (d.adReset != null) { adAt = 0; adMiss = ""; t.closest(".advert").outerHTML = advert(LESSONS.find((x) => x.writing).writing); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = LESSONS.find((x) => x.song).song, l = S.lines[i];
      if (t.dataset.songPick === l.answer) { const done = store.get("song", {}); done[i] = true; store.set("song", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".song").outerHTML = song(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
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
