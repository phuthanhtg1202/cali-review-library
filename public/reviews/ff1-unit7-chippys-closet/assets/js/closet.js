/* Chippy’s Closet: this unit's own design (Family and Friends 1 Unit 7 "Are these his pants?").
   The family's big closet, stitched in cross-stitch on linen. Chippy the chipmunk sorts everyone's clothes. The menu is a
   linen strip with six round embroidery hoops pinned on it, one per lesson, each with a row of little X stitches under it
   that are sewn in as the words are heard. Words are sewn-on clothing labels that get a stitched X once heard, grammar is
   drawn as pattern charts on squared paper, the signature is the his-and-her baskets (pick the clothes and his or her, hear
   the question and the answer, drop the clothes into Tim's or Rosy's basket), and the big review is the family sampler:
   twelve empty squares in a big hoop, one stitched in for each right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const FLOSS = ["teal", "plum", "gold", "lilac", "rust", "moss"];
  const floss = (i) => FLOSS[i % FLOSS.length];
  const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const X = '<svg class="xs" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
  const NEEDLE = '<svg class="needle" viewBox="0 0 40 12" aria-hidden="true"><path d="M2 6h30"/><ellipse cx="34" cy="6" rx="4" ry="2.2"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: each slot is a skein of floss, joined by + ; → leads to the answer */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="skein">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a stitched patch: every block of a lesson is sewn onto the linen as one */
  const patch = (cls, land, title, titleVi, body, extra = "") => `<section class="patch ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="patch-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 7</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở tủ quần áo nào</span></button>
      </div>`;
  }

  /* ---------- the hoop strip: one embroidery hoop per lesson, a row of X stitches under each ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const hoops = LESSONS.map((L, i) => {
      const n = heardIn(L), all = L.words.length;
      return `<li><button type="button" class="hoop f-${floss(i)}${n >= all ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Hoop ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${all} words heard"><span class="hoop-ring" aria-hidden="true"><img src="${L.stop}" alt=""><span class="hoop-screw"></span></span>
        <span class="hoop-no" aria-hidden="true">${esc(L.id)}</span><span class="hoop-name" aria-hidden="true">${esc(nice(L.title))}</span>
        <span class="hoop-row" aria-hidden="true">${L.words.map((_, k) => `<i class="${k < n ? "is-sewn" : ""}">${X}</i>`).join("")}</span></button></li>`;
    }).join("");
    const extra = [["review", "Family sampler", "Tranh thêu gia đình"], ["bank", "Sewing tin", "Hộp câu hỏi"], ["games", "Play mat", "Thảm trò chơi"]]
      .map(([v, t, tv], i) => `<li><button type="button" class="spool f-${floss(i + 1)}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="spool-reel" aria-hidden="true"></span><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="strip"><ol class="hoops" aria-label="Lessons">${hoops}</ol><ol class="spools" aria-label="More">${extra}</ol></div>`;
  }

  /* ---------- words: sewn-on clothing labels, a stitched X once heard ---------- */
  function label(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || floss(i);
    return `<li class="label t-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="label-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="label-pic"><img src="${w.image}" alt="" loading="lazy"></span><span class="label-x" aria-hidden="true">${X}</span>
        <span class="label-word">${esc(nice(w.word))}</span><span class="label-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="label-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return patch("words", "vocab", "Clothes labels", "Nhãn quần áo",
      `<p class="how">Tap a label to hear the word. A heard word gets a stitch.${vi("Chạm vào nhãn để nghe từ. Từ đã nghe sẽ được thêu dấu X.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="labels" style="--cols:${L.cols || 3}">${L.words.map((w, i) => label(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: pattern charts on squared paper ---------- */
  function charts(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return patch("charts", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="chart-row">${G.steps.map((s, i) => `<li class="chart">
          <p class="chart-step"><span class="chart-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="chart-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="chart-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="chart-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="chart-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the his-and-her baskets (builder) ---------- */
  const picks = {};
  const sorted = store.get("baskets", [[], []]);
  function baskets(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const item = B.pickers[0].options[p[0]], owner = B.owner[p[0]], right = owner === p[1];
    return patch("baskets", "", "His or her? Sort the clothes", "Của cậu ấy hay cô ấy? Xếp quần áo",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="bk-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="pick-clothes">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-item" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="bk-stage">
         <figure class="bk-item"><img src="${r.image || item.image}" alt="${esc(nice(item.label))}"><span class="bk-tag ${right ? "is-yes" : "is-no"}">${right ? "✓" : "✗"}</span></figure>
         <div class="bk-side">
           <div class="bk-whose" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             ${B.pickers[1].options.map((o, j) => `<button type="button" class="whose-btn w-${j}" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><img src="${o.image}" alt=""><b>${esc(o.label)}</b><span>${esc(B.owners[j].who)}</span></button>`).join("")}</div>
           <button type="button" class="bk-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           <button type="button" class="bk-line is-answer" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi)}</button>
           <button type="button" class="bk-put" data-sort-into="${esc(L.id)}">Put it in ${esc(B.owners[owner].who)}’s basket <span lang="vi">Bỏ vào giỏ của ${esc(B.owners[owner].who)}</span></button>
         </div></div>
       <div class="bk-baskets">${B.owners.map((o, k) => `<div class="basket b-${k}"><p class="basket-name"><img src="${o.image}" alt=""><b>${esc(o.who)}’s basket</b> <span>${esc(o.pr)}</span>${vi(`giỏ ${o.pv}`)}</p>
         <p class="basket-in">${(sorted[k] || []).map((j) => { const op = B.pickers[0].options[j]; return op ? `<span class="basket-item"><img src="${op.image}" alt="">${esc(o.pr)} ${esc(op.label)}</span>` : ""; }).join("") || `<span class="basket-empty">empty <span lang="vi">trống</span></span>`}</p></div>`).join("")}</div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>
       ${(sorted[0] || []).length + (sorted[1] || []).length ? `<p class="small-row"><button type="button" class="link-btn" data-empty-baskets>Empty the baskets <span lang="vi">Đổ giỏ ra</span></button></p>` : ""}`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story ---------- */
  function storyBlock(st) {
    return patch("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- the song (Lesson 3): the book's song, its clothes to tap when they are heard ---------- */
  const songHeard = new Set(store.get("songHeard", []));
  function song(S, L) {
    const byWord = Object.fromEntries(L.words.map((w) => [K.norm(w.word), w]));
    return patch("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-in"><img class="song-pic" src="${S.image}" alt="" loading="lazy"><div>
        <p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">Play the song. Tap the clothes when you hear them.${vi("Mở bài hát. Chạm vào món đồ khi em nghe thấy.")}</p>
        <ul class="song-words">${S.listenFor.map((x) => { const w = byWord[K.norm(x)], on = songHeard.has(x);
          return `<li><button type="button" class="song-word${on ? " is-on" : ""}" data-song-word="${esc(x)}" aria-pressed="${on}">${w ? `<img src="${w.image}" alt="">` : ""}<b>${esc(x)}</b>${on ? X : ""}</button></li>`; }).join("")}</ul>
        <p class="got" aria-live="polite">${songHeard.size} of ${S.listenFor.length} heard <span lang="vi">đã nghe</span>${songHeard.size ? ` <button type="button" class="link-btn" data-song-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p>
        <p class="source">${esc(S.note)}${vi(S.noteVi)}</p></div></div>`, " data-song");
  }

  /* ---------- the letter chant and the washing line (Lesson 4) ---------- */
  function chant(T) {
    return patch("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <ol class="chant-lines">${T.lines.map(([en, v]) => `<li>${listen(en, "", "say say-chant")}${vi(v, "small")}</li>`).join("")}</ol>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`);
  }
  const lineAt = store.get("lineAt", { r: 0, k: 1 });
  const lineMiss = new Set();
  function washingLine(A) {
    const r = Math.min(lineAt.r, A.rounds.length - 1), round = A.rounds[r], k = Math.min(lineAt.k, round.length), done = k >= round.length;
    const left = K.shuffle(round.slice(k)), next = round[k];
    return patch("line", "", A.title, A.titleVi,
      `<p class="how">${esc(A.how)}${vi(A.howVi)}</p>
       <p class="line-round">Line ${r + 1} of ${A.rounds.length} <span lang="vi">Dây ${r + 1}/${A.rounds.length}</span></p>
       <div class="rope"><ol class="pegged" aria-label="Socks on the line">${round.map((x, i) => `<li class="sock s-${i % 6}${i < k ? " is-on" : " is-gap"}">${i < k ? `<b>${esc(x)}</b>` : '<span class="sr">empty</span>'}</li>`).join("")}</ol></div>
       ${done ? `<p class="feedback" aria-live="polite">${esc(round.join(", "))}! ${vi("Đúng thứ tự rồi!")} ${r + 1 < A.rounds.length ? `<button type="button" class="go-on" data-line-next>Next line <span lang="vi">Dây tiếp</span></button>` : `<button type="button" class="go-on" data-line-reset>From a again <span lang="vi">Làm lại từ a</span></button>`}</p>`
        : `<p class="line-ask">What comes after <b>${esc(round[k - 1])}</b>? <span lang="vi">Sau chữ ${esc(round[k - 1])} là chữ gì?</span></p>
           <ul class="basket-socks">${left.map((x, i) => `<li><button type="button" class="sock-btn s-${(i + k) % 6}${lineMiss.has(x) ? " is-miss" : ""}" data-sock="${esc(x)}" data-right="${x === next ? 1 : 0}"${lineMiss.has(x) ? " disabled" : ""} data-say="${esc(x)}">${esc(x)}</button></li>`).join("")}</ul>
           <p class="feedback" aria-live="polite">${lineMiss.size ? `Not that one. Say the letters again.${vi("Chưa đúng. Đọc lại các chữ cái nhé.")}` : ""}</p>`}`, " data-line");
  }

  /* ---------- the reading (Lesson 5): guess first, read part by part, then check ---------- */
  let readGuess = store.get("readGuess", "");
  const readOpen = new Set(store.get("readOpen", []));
  function reading(R) {
    return patch("reading", "", R.title, R.titleVi,
      `<div class="read-before"><p class="read-topic">${esc(nice(R.topic))}${vi(R.topicVi)}</p>
         <p class="how">Guess first: tap a color.${vi("Đoán trước: chạm vào một màu.")}</p>
         <div class="swatches">${R.colors.map(([en, v, hex]) => `<button type="button" class="swatch${readGuess === en ? " is-guess" : ""}" data-guess="${esc(en)}" aria-pressed="${readGuess === en}"><i style="background:${hex}"></i><b>${esc(en)}</b><span lang="vi">${esc(v)}</span></button>`).join("")}</div></div>
       <ol class="read-paras">${R.paras.map((p, i) => `<li class="para"><img src="${p.image}" alt="" loading="lazy"><div>${listen(p.en, p.vi, "say say-para")}
         <p class="para-find"><b>${esc(nice(p.find[0]))}</b>${vi(p.find[1])} ${readOpen.has(`p${i}`) ? `<span class="para-ans">${esc(nice(p.find[2]))}</span>` : `<button type="button" class="link-btn" data-read-open="p${i}">Show <span lang="vi">Xem</span></button>`}</p></div></li>`).join("")}</ol>
       <h4 class="sub-h">Yes or no?${vi("Đúng hay sai?")}</h4>
       <ol class="read-check">${R.check.map((c, i) => { const open = readOpen.has(`c${i}`);
         return `<li class="${open ? (c.yes ? "is-yes" : "is-no") : ""}"><p>${esc(nice(c.line))}${vi(c.vi)}</p>${open ? `<p class="proof"><b>${c.yes ? "Yes ✓" : "No ✗"}</b> “${esc(nice(c.proof))}”</p>` : `<button type="button" class="link-btn" data-read-open="c${i}">Check <span lang="vi">Kiểm tra</span></button>`}</li>`; }).join("")}</ol>
       ${readGuess && readOpen.has(`p${R.paras.length - 1}`) ? `<p class="feedback">You guessed ${esc(readGuess)}. ${readGuess === R.answer ? "Right!" : `It’s ${esc(R.answer)}!`}${vi(readGuess === R.answer ? "Đúng rồi!" : "Màu đúng là xanh dương!")}</p>` : ""}
       <p class="source">${esc(R.source)}</p>`, " data-reading");
  }

  /* ---------- listening (Lesson 6): hear it, then tap the clothes ---------- */
  const heardPick = store.get("listenPick", {});
  const listenMiss = {};
  function listening(F, L) {
    const byImg = Object.fromEntries(L.words.map((w) => [w.image.replace(/^.*\/|\.webp$/g, ""), w]));
    return patch("listen", "", F.title, F.titleVi,
      `<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="radio">${F.items.map((it, i) => { const got = heardPick[i] === it.answer, miss = listenMiss[i] || [];
         return `<li class="tune${got ? " is-got" : ""}"><span class="tune-no" aria-hidden="true">${i + 1}</span>${listen(it.line, "", "say say-hear")}
           <div class="tune-opts">${F.options.map((o) => { const w = byImg[o]; if (!w) return "";
             const cls = got ? (o === it.answer ? " is-right" : " is-off") : miss.includes(o) ? " is-miss" : "";
             return `<button type="button" class="tune-opt${cls}" data-tune="${i}" data-opt="${esc(o)}"${got || miss.includes(o) ? " disabled" : ""} aria-label="${esc(nice(w.word))}"><img src="${w.image}" alt=""></button>`; }).join("")}</div>
           ${got ? `<p class="tune-said"><b>${esc(it.who)}:</b> ${esc(nice(it.line))}${vi(it.lineVi)}</p>` : miss.length ? `<p class="tune-said">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`; }).join("")}</ol>
       ${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-listen");
  }
  function speak(S) {
    return patch("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Point at a friend’s clothes. Ask and answer.${vi("Chỉ vào quần áo của bạn. Hỏi và trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }
  /* ---------- writing (Lesson 6): my favorite clothes, the long sentence and the short one with ’s ---------- */
  const wPick = store.get("writePick", { c: 0, k: 0 });
  function writing(W) {
    const [cl, clv] = W.clothes[wPick.c] || W.clothes[0], [co, cov, hex] = W.colors[wPick.k] || W.colors[0];
    const long = `My ${cl} is ${co}.`, short = `My ${cl}’s ${co}.`;
    return patch("writing", "", W.title, W.titleVi,
      `<div class="model-note">${listen(W.model, W.modelVi, "say say-para")}<p class="source">${esc(W.source)}</p></div>
       <p class="how">${esc(W.how)}${vi(W.howVi)}</p>
       <div class="w-pick" role="group" aria-label="Clothes">${W.clothes.map(([en, v], i) => `<button type="button" data-write="c" data-i="${i}" aria-pressed="${wPick.c === i}">${esc(nice(en))} <span lang="vi">${esc(v)}</span></button>`).join("")}</div>
       <div class="w-pick is-colors" role="group" aria-label="Color">${W.colors.map(([en, v, hx], i) => `<button type="button" data-write="k" data-i="${i}" aria-pressed="${wPick.k === i}"><i style="background:${hx}"></i>${esc(en)} <span lang="vi">${esc(v)}</span></button>`).join("")}</div>
       <div class="w-out"><span class="w-swatch" style="background:${hex}" aria-hidden="true"></span>
         ${listen(long, `${cap(clv)} của mình màu ${cov}.`, "say w-long")}
         <p class="w-arrow" aria-hidden="true">is → ’s</p>
         ${listen(short, "Viết ngắn: ’s = is.", "say w-short")}</div>
       <p class="w-task">Now write two sentences about your favorite clothes in your notebook.${vi("Bây giờ viết hai câu về quần áo yêu thích của em vào vở.")}</p>`, " data-writing");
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
    return patch("quiz", "practice", "Quick stitch quiz", "Câu hỏi nhanh",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-row" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}">${X}</i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return patch("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson f-${floss(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="kit"><span class="kit-hoop" aria-hidden="true"><img src="${L.stop}" alt=""><b>${esc(L.id)}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="kit-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="kit-meta">Hoop ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Khung ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="linen">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.song ? song(L.song, L) : ""}${L.chant ? chant(L.chant) : ""}${L.abc ? washingLine(L.abc) : ""}
      ${L.reading ? reading(L.reading) : ""}${L.listen ? listening(L.listen, L) : ""}
      ${charts(L)}${L.builder ? baskets(L) : ""}${L.speak ? speak(L.speak) : ""}${L.writing ? writing(L.writing) : ""}
      ${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-hoop"><button type="button" data-go="${next}">${next === "review" ? "Go to the family sampler" : `Next hoop: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến tranh thêu gia đình" : "Khung tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the family sampler (the big review): twelve squares stitched one by one ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const stitched = () => store.ticked("sampler");
  function samplerQ() { return POOL[store.get("samplerAt", 0) % POOL.length]; }
  let cheer = false;
  const empty = (i) => `<span class="sq-x" aria-hidden="true">${X}</span><span class="sr">Square ${i + 1}, not stitched yet</span>`;
  const sewn = (w) => `<img src="${w.image}" alt=""><span class="sq-word">${esc(nice(w.word))}</span>`;
  function sampler() {
    const f = stitched(), full = f.size >= ITEMS.length;
    return `<div class="sampler${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="sampler">
      <div class="big-hoop"><span class="big-hoop-screw" aria-hidden="true"></span><ol class="squares">${ITEMS.map((w, i) => `<li class="sq f-${floss(i)}${f.has(String(i)) ? " is-sewn" : ""}">${f.has(String(i)) ? sewn(w) : empty(i)}</li>`).join("")}</ol></div>
      <div class="sampler-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="sampler-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
        ${full ? `<div class="sampler-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-sampler-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
          : `<div class="card sampler-q" data-flow="sampler"><p class="how">${esc(COL.how)}</p>${question(samplerQ())}</div>`}</div></div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="kit is-sampler"><span class="kit-hoop" aria-hidden="true"><img src="${F.stop}" alt=""><b>★</b></span><div><h2 id="h-review">Family sampler${vi("Tranh thêu gia đình")}</h2><p class="kit-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${patch("sampler-patch", "", "Stitch the sampler", "Thêu bức tranh", sampler())}
      ${patch("recap", "", "One line from every hoop", "Mỗi khung một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${floss(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="patch again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the sewing basket (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Sewing tin${vi("Hộp câu hỏi")}</h2>
      <label>Hoop <span lang="vi">Khung</span> <select id="bankFilter">${[["all", "All hoops"], ...LESSONS.map((L) => [L.id, `Hoop ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play mat${vi("Thảm trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#c99a12", cool: C.accent4, good: "#2e7d32", bad: C.accent2, display: "Josefin Sans", read: "Quicksand" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the hoop deck (grammar slides): one slide in an embroidery hoop, a row of stitches for progress ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = floss(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck f-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Hoop ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-cloth${pics.length ? "" : " no-pic"}" aria-live="polite">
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
      <ol class="stitches" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-sewn" : ""}">${X}</button>${i === v.at ? NEEDLE : ""}</li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Hoop slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(qbox, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = qbox.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = qbox.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = given(qbox, el);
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
    if (kind === "sampler") {
      if (ok) {
        const f = stitched(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("sampler", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (stitched().size >= ITEMS.length) { cheer = true; $("#sampler").outerHTML = sampler(); return; }
          const sq = document.querySelectorAll(".sq")[k];
          if (sq) { sq.classList.add("is-sewn", "just-sewn"); sq.innerHTML = sewn(ITEMS[k]); }
          const cnt = $(".sampler-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: stitched().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: stitched().size, total: ITEMS.length }))}`;
        }
      }
      store.set("samplerAt", store.get("samplerAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-sampler-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".label");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = baskets(K.lesson(d.lesson)); const b = $(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.sortInto) {
      const L = K.lesson(d.sortInto), B = L.builder, j = picks[L.id][0], o = B.owner[j];
      sorted[0] = (sorted[0] || []).filter((x) => x !== j); sorted[1] = (sorted[1] || []).filter((x) => x !== j); sorted[o].push(j); store.set("baskets", sorted);
      autoSay(`${B.owners[o].pr} ${B.pickers[0].options[j].label}`);
      t.closest("[data-maker]").outerHTML = baskets(L); const b = $(`[data-maker] .basket.b-${o}`); if (b) b.classList.add("just-set"); return;
    }
    if (d.emptyBaskets != null) { sorted[0] = []; sorted[1] = []; store.set("baskets", sorted); t.closest("[data-maker]").outerHTML = baskets(lessonWith("builder")); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.samplerNext != null || d.samplerReset != null) { if (d.samplerReset != null) { store.set("sampler", []); store.set("samplerAt", 0); } cheer = false; $("#sampler").outerHTML = sampler(); return; }
    if (d.songWord) { const L = lessonWith("song"); if (songHeard.has(d.songWord)) songHeard.delete(d.songWord); else songHeard.add(d.songWord); store.set("songHeard", [...songHeard]); reboard("[data-song]", song(L.song, L)); const b = $(`[data-song-word="${d.songWord}"]`); if (b) b.focus(); return; }
    if (d.songReset != null) { const L = lessonWith("song"); songHeard.clear(); store.set("songHeard", []); reboard("[data-song]", song(L.song, L)); return; }
    if (d.sock) {
      const A = lessonWith("abc").abc;
      if (d.right === "1") { lineAt.k += 1; lineMiss.clear(); } else lineMiss.add(d.sock);
      store.set("lineAt", lineAt); reboard("[data-line]", washingLine(A)); return;
    }
    if (d.lineNext != null || d.lineReset != null) { const A = lessonWith("abc").abc; lineAt.r = d.lineReset != null ? 0 : lineAt.r + 1; lineAt.k = 1; lineMiss.clear(); store.set("lineAt", lineAt); reboard("[data-line]", washingLine(A)); return; }
    if (d.guess) { readGuess = d.guess; store.set("readGuess", readGuess); reboard("[data-reading]", reading(lessonWith("reading").reading)); return; }
    if (d.readOpen) { readOpen.add(d.readOpen); store.set("readOpen", [...readOpen]); reboard("[data-reading]", reading(lessonWith("reading").reading)); return; }
    if (d.tune != null) {
      const L = lessonWith("listen"), i = +d.tune, it = L.listen.items[i];
      if (d.opt === it.answer) { heardPick[i] = d.opt; store.set("listenPick", heardPick); autoSay(it.line); } else (listenMiss[i] || (listenMiss[i] = [])).push(d.opt);
      reboard("[data-listen]", listening(L.listen, L)); return;
    }
    if (d.write) { wPick[d.write] = +d.i; store.set("writePick", wPick); reboard("[data-writing]", writing(lessonWith("writing").writing)); const b = $(`[data-write="${d.write}"][data-i="${d.i}"]`); if (b) b.focus(); }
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
