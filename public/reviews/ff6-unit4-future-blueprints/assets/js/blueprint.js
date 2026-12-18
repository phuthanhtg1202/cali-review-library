/* Future Blueprints: this unit's own design.
   The Museum of Inventions competition: each lesson is one numbered blueprint drawing sheet, chosen from the title
   block at the top. Every word is a spec card that gets an inspector's CHECKED stamp once heard, grammar steps are
   drawn as diagrams with dimension arrows, and the big review builds the prize hot-air balloon part by part.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const two = (n) => String(n).padStart(2, "0");
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const PENCIL = '<svg class="pencil" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.8L16 4.4l3.6 3.6L8.8 18.8z"/><path d="M13.6 6.8l3.6 3.6"/><path d="M4 20l4.8-1.2"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const ROLE = [[/^(what|which|why|how long|how about|how|because|however|however,|so|, so|but how|to)$/i, "ask"],
    [/^(have|has|have \/ has|been|has been|have been|’ve been|have been used|do we have\?|do they work\?|should|he’d like|i’d like to travel|would be|it would be|be|is|are|you have|people have been|i normally travel|i’ve traveled on|they are ideal for|they are strong,|verb-s)$/i, "be"],
    [/^(i|you|he|she|it|we|they|he \/ she \/ it|i’m|the pilot|camels|people|maybe)$/i, "who"],
    [/^(since|for|all|that|as|by|on|on \/ in|verb-ing|doing\?|look after|look up|look around|looking after|looking forward to|so|they can)$/i, "key"]];
  const SLOT = /^(verb|verb-ing|noun|time|how long|someone|something|a word|a place|a starting time|reason|result|a result|a different idea|sentence\.|transportation|morning \/ day \/ week|a form of transportation|tired \/ wet|fun \/ amazing \/ exciting \/ fast \/ interesting|water bus \/ boat|boat \/ plane \/ train|on foot \/ by|car \/ bus \/ train \/ bike|…|verb-s|\.\.\.)$/i;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-label="then">→</span>' : part === "·" ? '<span class="then" aria-hidden="true">·</span>'
    : part.split(/\s+\+\s+/).map((c) => {
      const t = nice(c.trim()), bare = t.replace(/[?.!]+$/, "").toLowerCase();
      const r = (ROLE.find(([re]) => re.test(bare)) || [0, ""])[1];
      return `<span class="fchip${SLOT.test(bare) ? " slot" : ""}${r ? ` r-${r}` : ""}">${esc(t)}</span>`;
    }).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the dimension arrows under the general structure: [from, to, why in Vietnamese, why in English, kind].
     A "fix" row is a common mistake: from is crossed out with ✗, to gets ✓; a "change" row has no marks. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why, whyEn, kind], k) => {
    const bad = kind === "fix";
    return `<li class="${bad ? "is-fix" : "is-change"}"><span class="a-n" aria-hidden="true">${k + 1}</span>
      <span class="a-row"><span class="a-from">${bad ? '<span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span>' : ""}<span class="a-txt">${esc(nice(a))}</span></span>
      <span class="a-arrow" aria-label="${bad ? "should be" : "becomes"}">→</span>
      <b class="a-to">${bad ? '<span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say: </span>' : ""}${esc(nice(b))}</b></span>
      <span class="a-why">${whyEn ? `<span class="a-why-en">${esc(nice(whyEn))}</span>` : ""}${vi(why)}</span></li>`;
  }).join("")}</ol>` : "");
  /* a sheet section: a drawing frame with a small label tab and corner registration marks */
  const panel = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-tag">Museum of Inventions · Competition entry <span lang="vi">Bài dự thi</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="lt lt-${i}">${esc(t)}</span>`).join("")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi, "span")}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${PENCIL}<span>${esc(H.start)} <span lang="vi">Mở bản vẽ</span></span></button>
      </div>`;
  }

  /* ---------- the title block (navigation) ---------- */
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((w) => heard().has(`${L.id}:${w.word}`)).length;
  function renderNav() {
    const cells = LESSONS.map((L) => {
      const n = heardIn(L), all = n === L.words.length;
      return `<li><button type="button" class="cell${all ? " is-checked" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}>
        <span class="cell-no"><small>Sheet</small>${two(L.id)}</span><span class="cell-name">${esc(nice(L.title))}</span>
        <span class="cell-got" aria-label="${n} of ${L.words.length} parts checked">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "The balloon", "Khinh khí cầu", "build"], ["bank", "Parts bin", "Ngân hàng câu hỏi", "bin"], ["games", "Games", "Trò chơi", "games"]]
      .map(([v, t, tv, cls]) => `<li><button type="button" class="cell cell-${cls}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="cell-name">${t}</span><span class="cell-vi" lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="titleblock" aria-label="Drawing sheets">${cells}${extra}</ol>`;
  }

  /* ---------- spec cards (vocabulary) ---------- */
  function card(w, L, i) {
    const key = `${L.id}:${w.word}`, done = heard().has(key);
    return `<li class="spec${done ? " is-checked" : ""}${w.scene ? " is-scene" : ""}" style="--i:${i}">
      <button type="button" class="spec-in" data-spec-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it and check the part">
        <span class="spec-pic"><img src="${w.image}" alt="" loading="lazy"><span class="spec-no" aria-hidden="true">${esc(L.id)}.${i + 1}</span></span>
        <span class="spec-word">${esc(nice(w.word))}</span><span class="spec-vi" lang="vi">${esc(w.vi)}</span>
        <span class="stamp" aria-hidden="true">${done ? "Checked" : "Draft"}</span>
      </button>
      ${w.model ? `<button type="button" class="spec-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk" && L.words.every((w) => w.scene);
    const cols = L.cols || (L.words.length > 6 ? 4 : 3);
    return panel("specs", "vocab", talk ? "Phrase specs" : "Word specs", talk ? "Mẫu câu" : "Từ vựng",
      `<p class="how">Tap a card to hear it. The inspector stamps each card you hear.${vi("Chạm vào thẻ để nghe. Thẻ đã nghe sẽ được đóng dấu.", "span")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} parts checked <span lang="vi">bộ phận đã kiểm tra</span></p>
       <ul class="spec-grid" style="--cols:${cols}">${L.words.map((w, i) => card(w, L, i)).join("")}</ul>`);
  }
  function phrasal(list) {
    return panel("phrasal", "", "Working with words: look + …", "Cụm động từ với look",
      `<p class="how">Tap a card to hear the verb and the example.${vi("Chạm để nghe cụm động từ và câu ví dụ.", "span")}</p>
       <ul class="ph-list">${list.map((p) => {
         const [head, ...rest] = p.word.split(" ");
         return `<li class="ph"><img src="${p.image}" alt="" loading="lazy"><div>
           <button type="button" class="ph-word" data-say="${esc(`${p.word}. ${p.means}.`)}">${EAR}<span><span class="ph-look">${esc(head)}</span> <b>${esc(rest.join(" "))}</b>${vi(p.vi)}</span></button>
           <p class="ph-means">${esc(nice(p.means))}${vi(p.meansVi)}</p>
           ${listen(p.model, p.modelVi, "say say-line")}</div></li>`;
       }).join("")}</ul>`);
  }

  /* ---------- diagram boards (grammar) ---------- */
  function grammar(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return panel("diagrams", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="dg-row">${G.steps.map((s, i) => {
        const pics = s.images || [s.image];
        return `<li class="dg">
          <div class="dg-pics n-${Math.min(pics.length, 2)}">${pics.slice(0, 2).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="dg-body">
          <p class="dg-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="dg-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="dg-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="btn btn-quiet" data-slides="${esc(L.id)}" data-step="${i + 1}">${PENCIL}<span>Step by step <span lang="vi">Xem từng bước</span></span></button></div></li>`;
      }).join("")}</ol>`);
  }

  /* ---------- the assembly bench (the builder) ---------- */
  const picks = {};
  function bench(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const withPic = B.pickers.findIndex((pk) => pk.options.some((o) => o.image));
    const pic = r.image || (withPic >= 0 ? (B.pickers[withPic].options[p[withPic]] || {}).image : "");
    return panel("bench", "", "Assembly bench", "Lắp câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="bench-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-keys">${pk.options.map((o, j) => `<button type="button" class="key${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="bench-out">${pic ? `<img src="${pic}" alt="">` : ""}
         <div class="bench-lines">${[[r.q, r.qVi], [r.a, r.aVi]].filter(([s]) => s).map(([s, v]) => `<button type="button" class="bench-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-bench="${esc(L.id)}"`);
  }

  /* ---------- story, news, reading, listening, process diagram, quiz, song ---------- */
  function storyBlock(st) {
    return panel("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure><span class="frame-no">${two(i + 1)}</span></li>`).join("")}</ol>`);
  }
  function news(R) {
    return panel("news", "", R.title, R.titleVi,
      `<div class="news-card"><img src="${R.image}" alt="${esc(R.alt || "")}" loading="lazy">
        <div><p class="news-tag">Breaking news <span lang="vi">Tin nóng</span></p>${R.lines.map(([en, v]) => listen(en, v, "say say-para")).join("")}
        <button type="button" class="btn btn-quiet" data-say="${esc(K.plain(R.lines.map((l) => l[0]).join(" ")))}">${EAR}<span>Hear the whole news <span lang="vi">Nghe cả bản tin</span></span></button></div></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  function reading(R) {
    const open = store.ticked("redline");
    return panel("extract", "", R.title, R.titleVi,
      `<p class="lead">${listen(R.intro[0], R.intro[1], "say say-para")}</p>
       <ol class="ex-list">${R.parts.map((f) => `<li class="ex ex-${f.way}"><img src="${f.image}" alt="" loading="lazy"><div><h4>${esc(f.name)}${vi(f.nameVi)}</h4>${listen(f.en, f.vi, "say say-para")}</div></li>`).join("")}</ol>
       <h4 class="red-h">Redline: correct the words in bold <span lang="vi">Sửa từ in đậm</span></h4>
       <p class="how">Say the right word, then tap the red word to check.${vi("Nói từ đúng, rồi chạm vào từ màu đỏ để kiểm tra.", "span")}</p>
       <ol class="red-list">${R.fixes.map(([a, bad, b, good], k) => `<li>${esc(nice(a))} ${open.has(String(k))
         ? `<span class="red-done"><s>${esc(bad)}</s> <b>${esc(good)}</b></span>`
         : `<button type="button" class="red-word" data-redline="${k}" aria-label="${esc(bad)}: show the right word">${esc(bad)}</button>`}${b === "." ? "." : ` ${esc(nice(b))}`}</li>`).join("")}</ol>
       <p class="source">${esc(R.source)}</p>`, ' id="redPanel"');
  }
  function listening(Li) {
    return panel("listen", "", Li.title, Li.titleVi,
      `<div class="listen-card"><img src="${Li.image}" alt="${esc(Li.alt || "")}" loading="lazy">
        <dl>${Li.facts.map(([k, v, kv, vv]) => `<div><dt>${esc(k)}${vi(kv)}</dt><dd>${listen(v, vv, "say say-fact")}</dd></div>`).join("")}</dl></div>
       <p class="how">${esc(Li.listen)}${vi(Li.listenVi)}</p>
       <ol class="tf-sheet">${Li.checks.map((c) => `<li>${listen(c, "", "say say-fact")}<span class="tf-boxes" aria-hidden="true"><span>T</span><span>F</span></span></li>`).join("")}</ol>
       <p class="source">${esc(Li.source)}</p>`);
  }
  /* the hot-air balloon drawn as a labelled diagram: the labels point at the parts */
  const LABEL_AT = { envelope: [50, 30], burners: [82, 76], rope: [18, 76], basket: [82, 92], "gas tanks": [18, 92] };
  function process(P) {
    return panel("process", "", P.title, P.titleVi,
      `<p class="lead">${listen(P.intro[0], P.intro[1], "say say-para")}</p>
       <div class="pd"><figure class="pd-fig" aria-label="A labelled hot-air balloon">${balloonArt("pd")}
         ${P.labels.map(([en, v]) => { const [x, y] = LABEL_AT[en] || [50, 50]; return `<button type="button" class="pd-label" style="left:${x}%;top:${y}%" data-say="${esc(en)}">${esc(en)}${vi(v)}</button>`; }).join("")}</figure>
       <ol class="pd-steps">${P.steps.map((s, i) => `<li><img src="${s.image}" alt="" loading="lazy"><div><h4><span class="pd-no">${i + 1}</span>${esc(s.title)}${vi(s.titleVi)}</h4>${listen(s.en, s.vi, "say say-para")}</div></li>`).join("")}</ol></div>
       <h4 class="tips-h">Writing tips <span lang="vi">Mẹo viết</span></h4>
       <ul class="tips">${P.tips.map(([en, v]) => `<li>${listen(en, v, "say say-note")}</li>`).join("")}</ul>
       <p class="source">${esc(P.source)}</p>`);
  }
  function quiz(list) {
    return panel("quiz", "", "Unit quiz", "Đố vui cả bài",
      `<p class="how">Say your answer, then tap the card to check.${vi("Nói đáp án rồi chạm vào thẻ để kiểm tra.", "span")}</p>
       <ol class="quiz-list">${list.map(([q, a, v], i) => `<li class="qz"><span class="qz-no">${two(i + 1)}</span><p class="qz-q">${esc(nice(q))}${vi(v)}</p>
         <button type="button" class="btn btn-quiet qz-show" data-quiz="${esc(nice(a))}" aria-expanded="false">Show the answer <span lang="vi">Xem đáp án</span></button></li>`).join("")}</ol>`);
  }
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer).filter(Boolean))];
    const done = store.get("song", {});
    return panel("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<p class="how">Choose the word for each gap, then sing along.${vi("Chọn từ đúng cho mỗi chỗ trống rồi hát theo.", "span")}</p>
       <ol class="song-lines">${S.lines.map((l, i) => {
         if (!l.answer) return `<li class="song-line is-done is-head"><img src="${l.image}" alt="">${listen(l.line, "", "say say-sing")}</li>`;
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           ${ok ? listen(full, "", "say say-sing") : `<p class="song-text">${esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${opts.map((o) => `<button type="button" class="chip-btn" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}</li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" class="chip-btn" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" class="chip-btn" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn btn-main" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage(q.lesson, "btn btn-quiet")}${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  const practiceOf = (L) => practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false }));
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return panel("practice", "practice", "Test bench", "Bàn thử nghiệm",
      `<p class="ticks-count">Test ${i + 1} of ${list.length}<span class="ticks" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="q-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function redline(o) {
    return panel("redline", "", o.wrong ? "Redline: fix it" : "Remember", o.wrong ? "Bút đỏ: sửa lỗi" : "Ghi nhớ",
      `<div class="rl">${o.wrong ? `<p class="rl-wrong"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(o.wrong))}</s></p>` : ""}
        <div class="rl-right">${o.wrong ? '<span class="a-ok" aria-hidden="true">✓</span>' : ""}${listen(o.right, o.rightVi || "", "say")}</div><p class="rl-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson sheet" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="lesson-head"><span class="lh-no"><small>Sheet</small>${two(L.id)}</span><div>
        <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="lh-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>${L.page ? `<p class="lh-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${L.report ? news(L.report) : ""}${L.reading ? reading(L.reading) : ""}
      ${vocab(L)}${L.phrasal ? phrasal(L.phrasal) : ""}${L.listening ? listening(L.listening) : ""}${L.process ? process(L.process) : ""}${L.quiz ? quiz(L.quiz) : ""}${L.song ? song(L.song) : ""}
      ${grammar(L)}${L.builder ? bench(L) : ""}${L.oops ? redline(L.oops) : ""}${practice(L)}
      <p class="next-sheet"><button type="button" class="btn btn-main" data-go="${next}">${PENCIL}<span>${next === "review" ? "Build the balloon" : `Sheet ${two(LESSONS[n + 1].id)}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Lắp khinh khí cầu" : `Sang bản vẽ ${LESSONS[n + 1].id}`}</span></span></button></p>
    </section>`;
  }

  /* ---------- the balloon (the big review) ----------
     One blueprint drawing with twelve parts. A part not yet built is a faint dashed pencil line; a right answer draws
     it in white and colour. When all twelve are built the balloon lifts once (no motion when motion is reduced). */
  const ART = {
    clouds: '<path d="M44 78a16 16 0 0 1 22-16 22 22 0 0 1 40 6 14 14 0 0 1 4 27H48a14 14 0 0 1-4-17z"/><path d="M372 70a14 14 0 0 1 20-12 18 18 0 0 1 33 6 12 12 0 0 1 2 23h-52a12 12 0 0 1-3-17z"/>',
    plane: '<path d="M60 150l70-6 22-14h10l-10 16 30-2 8-8h7l-4 13 4 13h-7l-8-8-30-2 10 16h-10l-22-14-70-6z"/>',
    wind: '<path d="M34 196h70a12 12 0 1 0-12-12"/><path d="M48 214h96a14 14 0 1 1-14 14"/><path d="M30 232h44"/>',
    helicopter: '<path d="M360 160h70"/><path d="M395 160v10"/><path d="M372 172h44a14 14 0 0 1 0 28h-30a16 16 0 0 1-14-28z"/><path d="M416 186h40l6-8"/><path d="M380 206h36"/><path d="M386 200v6m24-6v6"/>',
    train: '<path d="M24 312h120l14 14v14H24z"/><path d="M36 318h20v10H36zm32 0h20v10H68zm32 0h20v10h-20z"/><circle cx="44" cy="344" r="7"/><circle cx="84" cy="344" r="7"/><circle cx="124" cy="344" r="7"/><path d="M0 352h240"/>',
    yacht: '<path d="M300 330h64l-10 12h-44z"/><path d="M330 326V258l30 64h-30"/><path d="M326 326v-50l-22 46h22"/><path d="M240 344c20-6 40 6 60 0s40-6 60 0 40 6 60 0 40-6 60 0"/>',
    submarine: '<path d="M366 376a44 13 0 1 0 88 0 44 13 0 1 0-88 0z"/><path d="M398 363v-10h18v10"/><path d="M408 353v-8h8"/><path d="M364 376l-10-8v16z"/><circle cx="388" cy="377" r="3"/><circle cx="406" cy="377" r="3"/><circle cx="424" cy="377" r="3"/>',
    envelope: '<path d="M240 34c62 0 84 50 78 96-5 44-44 74-58 94h-40c-14-20-53-50-58-94-6-46 16-96 78-96z"/><path d="M240 34c-22 30-26 120-10 190m10-190c22 30 26 120 10 190"/><path d="M164 120h152"/>',
    ropes: '<path d="M222 224l-4 40m40-40l4 40m-22-40v20"/>',
    burner: '<path d="M228 238h24v10h-24z"/><path d="M240 236c-6-6-2-12 0-16 2 4 6 10 0 16z"/>',
    tanks: '<path d="M222 252h10v12h-10zm26 0h10v12h-10z"/><path d="M227 252v-3m26 3v-3"/>',
    basket: '<path d="M212 264h56l-4 32h-48z"/><path d="M214 276h52m-50 10h48m-36-22v32m16-32v32"/>',
  };
  const BALLOON = ["envelope", "ropes", "burner", "tanks", "basket"];
  function balloonArt(cls, built = null, up = false) {
    const on = (p) => (built ? built.has(p) : true);
    const g = (p) => `<g class="bp-part p-${p}${on(p) ? " is-built" : ""}">${ART[p]}</g>`;
    return `<svg class="bp-art ${cls}" viewBox="${cls === "pd" ? "130 24 220 284" : "0 0 480 400"}" aria-hidden="true">
      <defs><pattern id="${cls}-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" class="bp-grid"/></pattern></defs>
      <rect width="480" height="400" fill="url(#${cls}-grid)"/>
      ${["clouds", "plane", "wind", "helicopter", "train", "yacht", "submarine"].filter((p) => cls !== "pd").map(g).join("")}
      <g class="bp-balloon${up ? " is-up" : ""}">${BALLOON.map(g).join("")}</g>
      <path class="bp-dim" d="M150 34v262M144 34h12M144 296h12"/></svg>`;
  }
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const builtSet = () => store.ticked("balloon");
  const balloonQ = () => POOL[store.get("balloonAt", 0) % POOL.length];
  function balloon() {
    const f = builtSet(), full = f.size >= ITEMS.length;
    const parts = new Set(ITEMS.filter((_, i) => f.has(String(i))).map((x) => x.part));
    return `<div class="build" id="balloon"><div class="build-head">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="build-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="build-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div></div>
      <div class="build-main"><figure class="build-fig" role="img" aria-label="Blueprint of the prize balloon: ${f.size} of ${ITEMS.length} parts built">${balloonArt("rv", parts, full)}</figure>
      <ol class="parts">${ITEMS.map((w, i) => `<li class="part${f.has(String(i)) ? " is-built" : ""}"><img src="${w.image}" alt=""><span class="part-name">${esc(nice(w.word))}</span><span class="stamp" aria-hidden="true">${f.has(String(i)) ? "Built" : two(i + 1)}</span></li>`).join("")}</ol></div>
      ${full ? `<div class="build-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="btn btn-quiet" data-build-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="q-card build-q" data-flow="balloon"><p class="how">${esc(COL.how)}</p>${question(balloonQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="lesson-head is-final"><span class="lh-no"><small>Final</small>★</span><div><h2 id="h-review">The prize balloon${vi("Khinh khí cầu giải thưởng")}</h2><p class="lh-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${panel("build-panel", "", "Build the balloon", "Lắp khinh khí cầu", balloon())}
      ${panel("recap", "", "One pattern from every sheet", "Mẫu câu của từng bản vẽ", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card"><h4><span class="recap-no">${two(i + 1)}</span>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the parts bin (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Parts bin${vi("Ngân hàng câu hỏi")}</h2>
      <label>Sheet <span lang="vi">Bản vẽ</span> <select id="bankFilter">${[["all", "All sheets"], ...LESSONS.map((L) => [L.id, `Sheet ${two(L.id)}: ${nice(L.title)}`]), ["mix", "Mixed"]]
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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#c4501f", cool: C.accent2, good: C.accent4, bad: "#c23b2a", display: "Chakra Petch", read: "Signika" } });
    /* bring the open sheet into view along the title block only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), row = $("#nav .titleblock"); const li = cur && cur.parentNode;
    if (li && row && typeof li.offsetLeft === "number") row.scrollLeft = li.offsetLeft - ((row.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the diagram deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="dg-deck" data-dir="${v.dir || ""}">
      <header class="dd-top"><p>Diagram cards · Sheet ${esc(two(L.id || 0))} <span lang="vi">Thẻ sơ đồ</span></p><button type="button" class="dd-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="dd-card${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="dd-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="dd-text">${sl.top ? `<p class="dd-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b>=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><span class="a-x" aria-hidden="true">✗</span><span class="sr">Not: </span><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.bad && sl.line ? '<p class="d-ok-mark"><span class="a-ok" aria-hidden="true">✓</span><span class="sr">Say:</span></p>' : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-turn">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="btn btn-main d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="dd-nav"><button type="button" class="btn btn-quiet" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="btn btn-quiet" data-deck="say">${EAR}<span>Listen <span lang="vi">Nghe</span></span></button>
        <button type="button" class="btn btn-main" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="dd-ticks" aria-label="Card ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Card ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-seen" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Diagram cards" });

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
    if (!ok && tries < 2) { fb.innerHTML = `<span class="fb-no">✗</span> Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    if (ok) autoSay(K.spoken(q)); else K.say(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `<span class="fb-yes">✓</span> Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "balloon") {
      if (ok) {
        const f = builtSet(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("balloon", String(k)); msg = `<span class="fb-yes">✓</span> ${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
      }
      store.set("balloonAt", store.get("balloonAt", 0) + 1);
      msg += ` <button type="button" class="btn btn-main go-on" data-build-next>${ok ? "Next part" : "Try another"} <span lang="vi">Tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="btn btn-main go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next test" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function stamp(btn) {
    const key = btn.dataset.specWord, li = btn.closest(".spec");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-checked");
    const st = li.querySelector(".stamp"); if (st) st.textContent = "Checked";
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.specWord) { stamp(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; const box = t.closest("[data-bench]"); box.outerHTML = bench(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles-row") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.buildNext != null || d.buildReset != null) { if (d.buildReset != null) { store.set("balloon", []); store.set("balloonAt", 0); } $("#balloon").outerHTML = balloon(); return; }
    if (d.redline != null) {
      store.tick("redline", d.redline); const R = LESSONS.find((x) => x.reading).reading;
      K.say(K.plain(`${R.fixes[+d.redline][0]} ${R.fixes[+d.redline][3]} ${R.fixes[+d.redline][2]}`)); $("#redPanel").outerHTML = reading(R); return;
    }
    if (d.quiz != null) { const li = t.closest(".qz"); li.classList.add("is-open"); t.outerHTML = `<p class="qz-a"><span class="a-ok" aria-hidden="true">✓</span> ${esc(d.quiz)}</p>`; K.say(K.plain(d.quiz)); return; }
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
