/* Billy’s Dinner Table: this unit's own design (Family and Friends 1 Unit 12 "Dinnertime!").
   The family table is laid on a blue gingham cloth. The menu is a row of dinner plates along the table runner (each rim fills
   like a clock as its words are heard), every lesson is one place setting, words are food cards on little plates, grammar is
   written on paper napkins, the signature is the smiley plate (a face that says like or don't like), and the big review fills
   a twelve-dish lunch tray, one dish per right answer.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["yellow", "red", "green", "blue", "orange"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const SMILE = '<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle class="eye" cx="14" cy="16" r="2.4"/><circle class="eye" cx="26" cy="16" r="2.4"/><path class="mouth" d="M12 24q8 8 16 0"/></svg>';
  const FROWN = '<svg class="face is-sad" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle class="eye" cx="14" cy="16" r="2.4"/><circle class="eye" cx="26" cy="16" r="2.4"/><path class="mouth" d="M12 29q8 -8 16 0"/></svg>';
  const BLANK = '<svg class="face is-blank" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle class="eye" cx="14" cy="16" r="2.4"/><circle class="eye" cx="26" cy="16" r="2.4"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the general structure's numbered arrows: from → to, the reason in English (and Vietnamese); a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => [from, to, why, fix.includes(n) ? "fix" : ""]).map(([from, to, why, kind]) => `<li class="arrow${kind === "fix" ? " is-fix" : ""}">
      <p class="arrow-row">${kind === "fix" ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${kind === "fix" ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`).join("")}</ol>` : "");
  /* a place mat: every block of a lesson sits on one */
  const mat = (cls, land, title, titleVi, body, extra = "") => `<section class="mat ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="mat-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;
  /* a dinner plate seen from above; the rim fills like a clock (--lit, 0..1) */
  const plateSvg = (c) => `<span class="plate-svg p-${c}" aria-hidden="true"><span class="plate-rim"></span><span class="plate-well"></span></span>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 12</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Vào bàn ăn nào</span></button>
      </div>`;
  }

  /* ---------- the table runner: one plate per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const plates = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="nav-plate${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Plate ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard">${plateSvg(hue(i))}<img class="nav-food" src="${L.stop}" alt=""><span class="nav-no" aria-hidden="true">${esc(L.id)}</span>
        <span class="nav-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Lunch tray", "Khay cơm"], ["bank", "Recipe box", "Hộp câu hỏi"], ["games", "Playroom", "Phòng chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="nav-card" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<ol class="runner" aria-label="Lessons">${plates}${extra}</ol>`;
  }

  /* ---------- words: food on little plates ---------- */
  function dish(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || hue(i);
    return `<li class="dish d-${c}${heard ? " is-heard" : ""}">
      <button type="button" class="dish-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="dish-plate"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="dish-word">${esc(nice(w.word))}</span><span class="dish-vi" lang="vi">${esc(w.vi)}</span>
        <span class="dish-set" aria-hidden="true"><i class="fork"></i><i class="spoon"></i></span>
      </button>
      ${w.model ? `<button type="button" class="dish-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return mat("words", "vocab", "On the table", "Món trên bàn",
      `<p class="how">Tap a plate to hear the word. A heard plate gets its fork and spoon.${vi("Chạm vào đĩa để nghe từ. Đĩa đã nghe sẽ có thìa và nĩa.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="dishes" style="--cols:${L.cols || 3}">${L.words.map((w, i) => dish(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: written on paper napkins ---------- */
  function napkins(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return mat("napkins", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="napkin-row">${G.steps.map((s, i) => `<li class="napkin">
          <p class="napkin-step"><span class="napkin-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="napkin-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="napkin-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="napkin-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="napkin-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the smiley plate (builder): pick a food, flip the face ---------- */
  const picks = {};
  function smileyPlate(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const food = B.pickers[0].options[p[0]], yes = p[1] === 0;
    return mat("smiley", "", "The smiley plate", "Chiếc đĩa mặt cười",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="smiley-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="pick-foods">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-food" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="smiley-stage">
         <div class="big-plate${yes ? "" : " is-no"}"><img src="${r.image || food.image}" alt="${esc(nice(food.label))}">${yes ? SMILE : FROWN}</div>
         <div class="smiley-side">
           <div class="flip" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             ${B.pickers[1].options.map((o, j) => `<button type="button" class="flip-btn${j ? " is-no" : ""}" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}">${j ? FROWN : SMILE}<span>${esc(o.label.replace(/\s.*$/, ""))}</span></button>`).join("")}</div>
           <div class="smiley-lines">${[[r.q, r.qVi, B.askLabel, B.askLabelVi], [r.a, r.aVi, B.answerLabel, B.answerLabelVi]].filter(([s]) => s).map(([s, v, lab, labVi]) => `<button type="button" class="smiley-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="line-lab">${esc(lab || "")}${vi(labVi)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div>
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- faces (Lesson 2) and listening (Lesson 6): a row of plates with faces ---------- */
  const chosen = store.get("faces", {});
  function facePlates(F, L, kind) {
    return mat(`faces${F.choose ? " is-choose" : ""}`, "", F.title, F.titleVi,
      `${F.image ? `<img class="faces-scene" src="${F.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="face-row">${F.items.map(([food, im, like, script], i) => {
         const id = `${L.id}:${i}`, pickd = chosen[id], done = pickd != null, right = done && pickd === like;
         const say = script || `Do you like ${food}? ${like ? "Yes, I do." : "No, I don’t."}`;
         const face = !F.choose ? (like ? SMILE : FROWN) : done ? (pickd ? SMILE : FROWN) : BLANK;
         return `<li class="face-item${done ? (right ? " is-right" : " is-wrong") : ""}"><span class="face-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="face-plate" data-say="${esc(K.plain(say))}" aria-label="${esc(nice(food))}: listen"><img src="${pic(im)}" alt="">${face}</button>
           ${F.choose ? `<div class="face-choose" role="group" aria-label="Like or not?">${[true, false].map((v) => `<button type="button" data-face="${esc(id)}" data-like="${v}" data-kind="${kind}" aria-pressed="${pickd === v}" aria-label="${v ? "likes it" : "doesn’t like it"}">${v ? SMILE : FROWN}</button>`).join("")}</div>
             ${done ? `<p class="face-say" aria-live="polite">${right ? "Yes!" : "Listen again."} ${right ? esc(nice(like ? "Yes, I do." : "No, I don’t.")) : ""}</p>` : ""}`
             : `<p class="face-say">${esc(nice(food))}</p>`}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, ` data-faces="${kind}"`);
  }

  /* ---------- story ---------- */
  function storyBlock(st) {
    return mat("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3) ---------- */
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return mat("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="verses">${S.verses.map((v, i) => `<div class="verse"><span class="verse-no" aria-hidden="true">${i + 1}</span>${listen(v.join(" "), "", "say say-verse")}<p class="verse-text">${v.map((l) => esc(nice(l))).join("<br>")}</p></div>`).join("")}</div>
       <h4 class="sub-h">Fill the lines${vi("Điền từ còn thiếu")}</h4>
       <ol class="song-lines">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer, ...K.sample(bank.filter((b) => b !== l.answer), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="song-line${ok ? " is-done" : ""}" data-song="${i}"><img src="${l.image}" alt="">
           <p class="song-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="song-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-song-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}</ol><p class="source">${esc(S.source)}</p>`);
  }

  /* ---------- chant and rhymes (Lesson 4) ---------- */
  const eFound = new Set(store.get("eFound", []));
  const E_WORDS = new Set(["ken", "pen", "red", "bed", "ken’s"]);
  function chant(T) {
    return mat("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z’]/g, "").toLowerCase(), id = `${li}:${wi}`, hit = E_WORDS.has(bare);
          return hit ? `<button type="button" class="e-word${eFound.has(id) ? " is-found" : ""}" data-e="${id}" data-say="${esc(bare.replace("’s", ""))}">${esc(word).replace(/e/, '<span class="e">e</span>')}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${eFound.size} e words found <span lang="vi">từ có e đã tìm</span></p></div></div>`, " data-chant");
  }
  let rhymeAt = null; const rhymeDone = new Set(store.get("rhymes", []));
  function rhymes(R) {
    return mat("rhymes", "", R.title, R.titleVi,
      `<p class="how">Tap a top word, then the word that rhymes with it.${vi("Chạm vào một từ ở trên, rồi chọn từ cùng vần ở dưới.")}</p>
       <div class="rhyme-top">${R.top.map(([w, im]) => `<button type="button" class="rhyme-card${rhymeDone.has(w) ? " is-done" : ""}${rhymeAt === w ? " is-on" : ""}" data-rhyme-top="${esc(w)}" aria-pressed="${rhymeAt === w}"><img src="${pic(im)}" alt=""><b>${esc(w)}</b>${rhymeDone.has(w) ? `<small>+ ${esc(R.pairs[w])}</small>` : ""}</button>`).join("")}</div>
       <div class="rhyme-bottom">${R.bottom.map(([w, im]) => `<button type="button" class="rhyme-card is-low${Object.entries(R.pairs).some(([a, b]) => b === w && rhymeDone.has(a)) ? " is-done" : ""}" data-rhyme-low="${esc(w)}"${rhymeAt ? "" : " disabled"}><img src="${pic(im)}" alt=""><b>${esc(w)}</b></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${rhymeDone.size === R.top.length ? `All four pairs rhyme!${vi("Cả bốn cặp đều cùng vần!")} <button type="button" class="link-btn" data-rhyme-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, " data-rhymes");
  }

  /* ---------- menu, reading and the tick chart (Lesson 5) ---------- */
  function menu(M) {
    return mat("menu", "", M.title, M.titleVi,
      `<div class="chalk"><img class="chalk-pic" src="${M.image}" alt="" loading="lazy"><div class="chalk-cols">${M.cols.map(([h, hv, items]) => `<div class="chalk-col"><h4>${esc(h)}${vi(hv)}</h4><ul>${items.map((it) => `<li><button type="button" data-say="${esc(it)}">${esc(it)}</button></li>`).join("")}</ul></div>`).join("")}</div></div>`);
  }
  function reading(R) {
    return mat("reading", "", R.title, R.titleVi,
      `<div class="read-pair">${R.people.map((p) => `<figure class="reader"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"><figcaption><b>${esc(p.name)}</b>${listen(p.en, p.vi, "say say-para")}</figcaption></figure>`).join("")}</div>
       <p class="source">${esc(R.source)}</p>`);
  }
  const chartOpen = new Set(store.get("chart", []));
  function chart(T) {
    const mark = (v) => (v === "yes" ? "✓" : v === "no" ? "✗" : "–");
    return mat("chart", "", T.title, T.titleVi,
      `<p class="how">Read again. Tap a box to see ✓ or ✗ and hear why.${vi("Đọc lại. Chạm vào ô để xem ✓ hoặc ✗ và nghe lý do.")}</p>
       <div class="chart-scroll"><table class="like-chart"><thead><tr><th scope="col"><span class="sr">Name</span></th>${T.foods.map(([n, nv, im]) => `<th scope="col"><img src="${pic(im)}" alt="">${esc(n)}${vi(nv)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([who, cells], r) => `<tr><th scope="row">${esc(who)}</th>${cells.map((c, k) => {
         const id = `${r}:${k}`, open = chartOpen.has(id), food = T.foods[k][0];
         const line = c === "yes" ? `${who} likes ${food}.` : c === "no" ? `${who} doesn’t like ${food}.` : `${who} doesn’t say.`;
         return `<td><button type="button" class="cell${open ? ` is-open is-${c === "-" ? "none" : c}` : ""}" data-chart="${id}" data-say="${esc(K.plain(line))}" aria-label="${esc(`${who}, ${food}`)}">${open ? mark(c) : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="got">${chartOpen.size} of ${T.rows.length * T.foods.length} open <span lang="vi">ô đã mở</span> · – = not in the text <span lang="vi">không có trong bài</span>${chartOpen.size ? ` <button type="button" class="link-btn" data-chart-reset>Close them all <span lang="vi">Đóng hết</span></button>` : ""}</p>`, " data-chart-board");
  }

  /* ---------- n't match and speaking (Lesson 6) ---------- */
  function contractions(T) {
    return mat("short", "", T.title, T.titleVi,
      `<p class="how">Tap a sentence to see it the long way.${vi("Chạm vào câu để xem cách viết đầy đủ.")}</p>
       <ol class="short-list">${T.items.map(([s, long], i) => `<li><details><summary><span class="short-no" aria-hidden="true">${i + 1}</span>${esc(nice(s)).replace(/(n’t)/, '<span class="nt">$1</span>')}</summary>${listen(long, "", "say say-long")}</details></li>`).join("")}</ol>
       <details class="short-miss"><summary>${esc(nice(T.missing.split("→")[0]))}${vi(T.missingVi.split("→")[0])}</summary><p>${esc(nice(T.missing))}</p></details>`);
  }
  function speak(S) {
    return mat("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Look at the café menu. Ask a friend, then answer.${vi("Nhìn thực đơn quán. Hỏi bạn rồi trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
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
    return mat("order", "practice", "Taste test", "Nếm thử: câu hỏi",
      `<p class="order-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="order-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return mat("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson h-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="setting"><span class="setting-plate" aria-hidden="true">${esc(L.id)}</span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="setting-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="setting-meta">Plate ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Đĩa ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.menu ? menu(L.menu) : ""}${L.reading ? reading(L.reading) : ""}${L.chart ? chart(L.chart) : ""}
      ${L.listen ? facePlates(L.listen, L, "listen") : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}
      ${napkins(L)}${L.builder ? smileyPlate(L) : ""}${L.faces ? facePlates(L.faces, L, "faces") : ""}${L.rhymes ? rhymes(L.rhymes) : ""}
      ${L.contractions ? contractions(L.contractions) : ""}${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-plate"><button type="button" data-go="${next}">${next === "review" ? "Fill the lunch tray" : `Next plate: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Xếp khay cơm" : "Đĩa tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the lunch tray (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const filled = () => store.ticked("tray");
  function trayQ() { return POOL[store.get("trayAt", 0) % POOL.length]; }
  let burst = false;
  function tray() {
    const f = filled(), full = f.size >= ITEMS.length;
    return `<div class="tray-box${full ? " is-full" : ""}${full && burst ? " is-burst" : ""}" id="tray">
      <ol class="tray">${ITEMS.map((w, i) => {
        const on = f.has(String(i));
        return `<li class="slot${on ? " is-on" : ""}">${on ? `<img src="${w.image}" alt=""><span class="slot-word">${esc(nice(w.word))}</span>` : `<span class="sr">Dish ${i + 1}, still empty</span>`}</li>`;
      }).join("")}</ol>
      <div class="tray-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="tray-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="tray-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-tray-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card tray-q" data-flow="tray"><p class="how">${esc(COL.how)}</p>${question(trayQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="setting is-tray"><span class="setting-plate" aria-hidden="true">★</span><div><h2 id="h-review">Lunch tray${vi("Khay cơm")}</h2><p class="setting-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${mat("tray-mat", "", "Fill the tray", "Xếp khay cơm", tray())}
      ${mat("recap", "", "One line from every plate", "Mỗi đĩa một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="mat again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the recipe box (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Recipe box${vi("Hộp câu hỏi")}</h2>
      <label>Plate <span lang="vi">Đĩa</span> <select id="bankFilter">${[["all", "All plates"], ...LESSONS.map((L) => [L.id, `Plate ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Playroom${vi("Phòng chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    burst = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d98a00", cool: C.accent2, good: C.accent2, bad: C.accent4, display: "Sriracha", read: "Lexend" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .runner"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the napkin deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck s-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Plate ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="peas" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Napkin slides" });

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
    if (kind === "tray") {
      if (ok) {
        const f = filled(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("tray", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (filled().size >= ITEMS.length) { burst = true; $("#tray").outerHTML = tray(); return; }
          const slot = document.querySelectorAll(".slot")[k];
          if (slot) { slot.classList.add("is-on", "just-on"); slot.innerHTML = `<img src="${ITEMS[k].image}" alt=""><span class="slot-word">${esc(nice(ITEMS[k].word))}</span>`; }
          const cnt = $(".tray-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: filled().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: filled().size, total: ITEMS.length }))}`;
        }
      }
      store.set("trayAt", store.get("trayAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-tray-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".dish");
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
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = smileyPlate(K.lesson(d.lesson)); const b = $(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".order").outerHTML = practice(L); return; }
    if (d.trayNext != null || d.trayReset != null) { if (d.trayReset != null) { store.set("tray", []); store.set("trayAt", 0); } burst = false; $("#tray").outerHTML = tray(); return; }
    if (d.face) {
      chosen[d.face] = d.like === "true"; store.set("faces", chosen);
      const L = K.lesson(d.face.split(":")[0]), F = d.kind === "listen" ? L.listen : L.faces, i = +d.face.split(":")[1];
      if (chosen[d.face] === F.items[i][2]) autoSay(K.plain(F.items[i][2] ? "Yes, I do." : "No, I don’t."));
      reboard(`[data-faces="${d.kind}"]`, facePlates(F, L, d.kind)); return;
    }
    if (d.e) { eFound.add(d.e); store.set("eFound", [...eFound]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-e="${d.e}"]`); if (b) b.focus(); return; }
    if (d.rhymeTop) { rhymeAt = d.rhymeTop; reboard("[data-rhymes]", rhymes(lessonWith("rhymes").rhymes)); return; }
    if (d.rhymeLow) {
      const R = lessonWith("rhymes").rhymes;
      if (rhymeAt && R.pairs[rhymeAt] === d.rhymeLow) { rhymeDone.add(rhymeAt); store.set("rhymes", [...rhymeDone]); autoSay(`${rhymeAt}, ${d.rhymeLow}`); rhymeAt = null; reboard("[data-rhymes]", rhymes(R)); }
      else { t.dataset.state = "wrong"; const fb = t.closest(".rhymes").querySelector(".feedback"); fb.innerHTML = `Not that one. Listen to the end sound.${vi("Chưa đúng. Nghe âm cuối của từ nhé.")}`; }
      return;
    }
    if (d.rhymeReset != null) { rhymeDone.clear(); store.set("rhymes", []); rhymeAt = null; reboard("[data-rhymes]", rhymes(lessonWith("rhymes").rhymes)); return; }
    if (d.chart) { chartOpen.add(d.chart); store.set("chart", [...chartOpen]); reboard("[data-chart-board]", chart(lessonWith("chart").chart)); const b = $(`[data-chart="${d.chart}"]`); if (b) b.focus(); return; }
    if (d.chartReset != null) { chartOpen.clear(); store.set("chart", []); reboard("[data-chart-board]", chart(lessonWith("chart").chart)); return; }
    if (d.songPick != null) {
      const li = t.closest("[data-song]"), i = +li.dataset.song, S = lessonWith("song").song, l = S.lines[i];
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
