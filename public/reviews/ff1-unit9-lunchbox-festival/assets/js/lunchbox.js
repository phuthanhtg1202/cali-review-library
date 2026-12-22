/* Lunchbox Festival: this unit's own design (Family and Friends 1 Unit 9 "Lunchtime!").
   It is the school's lunchbox festival on the playground. The menu is the lid of a bento lunchbox seen from above: six
   compartments in two rows, one per lesson, each filling up with its food as the words are heard. Words are food cups
   that get a little flag pick once heard, grammar is written on folded lunch notes, the signature is the lunchbox packer
   (put a food in, or cross it out: I have a … / I don't have an …), and the big review is the festival table, where twelve
   closed lunchboxes open one by one with right answers.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const HUES = ["grape", "banana", "tomato", "lettuce", "sky", "peach"];
  const hue = (i) => HUES[i % HUES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TICK = '<svg class="mark is-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CROSS = '<svg class="mark is-cross" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const FLAG = '<svg class="flag" viewBox="0 0 20 40" aria-hidden="true"><path class="flag-stick" d="M4 2v36"/><path class="flag-cloth" d="M4 3h13l-3 5 3 5H4z"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the general structure's numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-hidden="true">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a bento compartment: every block of a lesson sits in one */
  const box = (cls, land, title, titleVi, body, extra = "") => `<section class="cell ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="cell-h">${esc(nice(title))}${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 9</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Mở hộp cơm nào</span></button>
      </div>`;
  }

  /* ---------- the lid: one compartment per lesson ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cells = LESSONS.map((L, i) => {
      const n = heardIn(L), lit = n / L.words.length;
      return `<li><button type="button" class="lid-cell c-${hue(i)}${lit >= 1 ? " is-full" : ""}" style="--lit:${lit.toFixed(2)}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="Compartment ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} words heard"><span class="lid-fill" aria-hidden="true"></span>
        <img class="lid-food" src="${L.stop}" alt=""><span class="lid-no" aria-hidden="true">${esc(L.id)}</span><span class="lid-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Festival table", "Bàn tiệc ngày hội"], ["bank", "Question jar", "Lọ câu hỏi"], ["games", "Play corner", "Góc trò chơi"]]
      .map(([v, t, tv]) => `<li><button type="button" class="lid-extra" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="lid"><span class="lid-band" aria-hidden="true"></span><ol class="lid-grid" aria-label="Lessons">${cells}</ol></div><ol class="lid-more" aria-label="More">${extra}</ol>`;
  }

  /* ---------- words: food in paper cups, a flag pick once heard ---------- */
  function cup(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = w.tag || hue(i);
    return `<li class="cup t-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="cup-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="cup-pic"><img src="${w.image}" alt="" loading="lazy"></span>${FLAG}
        <span class="cup-word">${esc(nice(w.word))}</span><span class="cup-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="cup-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return box("words", "vocab", "In the lunchbox", "Trong hộp cơm",
      `<p class="how">Tap a food to hear the word. A heard word gets a flag pick.${vi("Chạm vào món ăn để nghe từ. Từ đã nghe sẽ được cắm cờ.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="cups" style="--cols:${L.cols || 3}">${L.words.map((w, i) => cup(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: folded lunch notes ---------- */
  function notes(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return box("notes", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="note-row">${G.steps.map((s, i) => `<li class="note">
          <p class="note-step"><span class="note-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="note-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="note-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="note-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="note-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the lunchbox packer (builder): put a food in, or cross it out ---------- */
  const picks = {};
  const packed = store.get("packed", {});
  function packer(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const food = B.pickers[0].options[p[0]], yes = p[1] === 0, inBox = packed[L.id] || [];
    const four = [...inBox.slice(-3)];
    return box("packer", "", "Pack the lunchbox", "Xếp hộp cơm",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="pack-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="pick-foods">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-food" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="pack-stage">
         <div class="open-box" aria-hidden="true">
           <span class="ob-cell is-now${yes ? "" : " is-no"}"><img src="${r.image || food.image}" alt="">${yes ? TICK : CROSS}</span>
           ${[0, 1, 2].map((k) => (four[k] ? `<span class="ob-cell is-old"><img src="${pic(four[k])}" alt=""></span>` : '<span class="ob-cell is-empty"></span>')).join("")}
         </div>
         <div class="pack-side">
           <div class="yesno" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
             ${B.pickers[1].options.map((o, j) => `<button type="button" class="yn-btn${j ? " is-no" : ""}" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}">${j ? CROSS : TICK}<span>${esc(o.label.replace(/\s.*$/, ""))}</span></button>`).join("")}</div>
           <button type="button" class="pack-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel || "")}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi)}</button>
           ${yes ? `<button type="button" class="pack-put" data-pack="${esc(L.id)}" data-food="${esc(String(r.image || food.image).replace(/^.*\/|\.webp$/g, ""))}">Put it in the lunchbox <span lang="vi">Cho vào hộp cơm</span></button>` : ""}
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- story ---------- */
  function storyBlock(st) {
    return box("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>`);
  }

  /* ---------- song (Lesson 3) ---------- */
  function song(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer))], done = store.get("song", {});
    return box("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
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

  /* ---------- chant: find the ch words (Lesson 4) ---------- */
  const chFound = new Set(store.get("chFound", []));
  function chant(T) {
    const total = T.lines.reduce((n, [l]) => n + l.split(" ").filter((x) => /ch/i.test(x)).length, 0);
    return box("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        <p class="how">${esc(T.find)}${vi(T.findVi)}</p>
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z’]/g, ""), id = `${li}:${wi}`;
          return /ch/i.test(bare) ? `<button type="button" class="ch-word${chFound.has(id) ? " is-found" : ""}" data-ch="${id}" data-say="${esc(bare.replace("’s", ""))}">${esc(word).replace(/(ch)/i, '<span class="ch">$1</span>')}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ")}${vi(v, "small")}</li>`).join("")}</ol>
        <p class="got" aria-live="polite">${chFound.size} of ${total} ch words found <span lang="vi">từ có ch đã tìm</span></p>
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, " data-chant");
  }

  /* ---------- two lunch bags to sort into (Lesson 4: where is ch? Lesson 6: a or an?) ---------- */
  const sortAt = {}, sortDone = store.get("sorted", {});
  function sorter(S, L, key) {
    const id = `${L.id}:${key}`, done = sortDone[id] || {}, at = sortAt[id];
    const all = S.items.every((_, i) => done[i] != null);
    return box("sorter", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="sort-items">${S.items.map(([word, im], i) => (done[i] != null ? "" : `<li><button type="button" class="sort-item${at === i ? " is-on" : ""}" data-sort-item="${i}" data-sorter="${esc(id)}" aria-pressed="${at === i}"><img src="${pic(im)}" alt=""><b>${esc(nice(word))}</b></button></li>`)).join("")}</ul>
       <div class="bags">${S.bins.map(([b, bv], k) => `<button type="button" class="bag" data-sort-bin="${k}" data-sorter="${esc(id)}"${at == null ? " disabled" : ""}><span class="bag-top" aria-hidden="true"></span><span class="bag-name">${esc(nice(b))}${vi(bv)}</span>
         <span class="bag-in">${S.items.map(([word, im, bin], i) => (done[i] === k ? `<span class="bag-word"><img src="${pic(im)}" alt="">${key === "writing" ? `<b>${esc(b)}</b> ` : ""}${esc(nice(word))}</span>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${all ? `All sorted!${vi("Xếp xong rồi!")} <button type="button" class="link-btn" data-sort-reset="${esc(id)}">Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, ` data-sort-board="${esc(id)}"`);
  }

  /* ---------- menu, reading and the tick chart (Lesson 5) ---------- */
  function reading(R) {
    return box("reading", "", R.title, R.titleVi,
      `<div class="read-pair">${R.people.map((p) => `<figure class="reader"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"><figcaption><b>${esc(p.name)}</b>${listen(p.en, p.vi, "say say-para")}</figcaption></figure>`).join("")}</div>
       <p class="source">${esc(R.source)}</p>`);
  }
  const chartOpen = new Set(store.get("chart", []));
  function chart(T) {
    const mark = (v) => (v === "yes" ? "✓" : v === "no" ? "✗" : "–");
    return box("chart", "", T.title, T.titleVi,
      `<p class="how">Read again. Tap a box to see ✓ or ✗ and hear why.${vi("Đọc lại. Chạm vào ô để xem ✓ hoặc ✗ và nghe lý do.")}</p>
       <div class="chart-scroll"><table class="have-chart"><thead><tr><th scope="col"><span class="sr">Name</span></th>${T.foods.map(([n, nv, im]) => `<th scope="col"><img src="${pic(im)}" alt="">${esc(n)}${vi(nv)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([who, cells], r) => `<tr><th scope="row">${esc(who)}</th>${cells.map((c, k) => {
         const id = `${r}:${k}`, open = chartOpen.has(id), food = T.foods[k][0];
         const line = c === "yes" ? `${who} has ${food === "grapes" ? "grapes" : (/^[aeiou]/.test(food) ? "an " : "a ") + food}.` : c === "no" ? `${who} doesn’t have ${food === "grapes" ? "grapes" : (/^[aeiou]/.test(food) ? "an " : "a ") + food}.` : `${who} doesn’t say.`;
         return `<td><button type="button" class="cell-btn${open ? ` is-open is-${c === "-" ? "none" : c}` : ""}" data-chart="${id}" data-say="${esc(K.plain(line))}" aria-label="${esc(`${who}, ${food}`)}">${open ? mark(c) : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="got">${chartOpen.size} of ${T.rows.length * T.foods.length} open <span lang="vi">ô đã mở</span> · – = not in the text <span lang="vi">không có trong bài</span>${chartOpen.size ? ` <button type="button" class="link-btn" data-chart-reset>Close them all <span lang="vi">Đóng hết</span></button>` : ""}</p>`, " data-chart-board");
  }

  /* ---------- mystery bags: listen, then a or an (Lesson 6) ---------- */
  const bagPick = store.get("bags", {});
  function bags(F, L) {
    return box("mystery", "", F.title, F.titleVi,
      `${F.image ? `<img class="mystery-scene" src="${F.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="bag-row">${F.items.map(([word, im, art, script], i) => {
         const id = `${L.id}:${i}`, got = bagPick[id], right = got === art;
         return `<li class="mbag${right ? " is-open" : got ? " is-wrong" : ""}"><span class="mbag-no" aria-hidden="true">${i + 1}</span>
           <button type="button" class="mbag-sack" data-say="${esc(K.plain(script))}" aria-label="Bag ${i + 1}: listen">${right ? `<img src="${pic(im)}" alt="">` : '<span class="sack" aria-hidden="true"></span>'}</button>
           <div class="mbag-choose" role="group" aria-label="a or an?">${["a", "an"].map((v) => `<button type="button" data-bag="${esc(id)}" data-art="${v}" aria-pressed="${got === v}"${right ? " disabled" : ""}>${v}</button>`).join("")}</div>
           ${right ? `<p class="mbag-say">${esc(nice(`It’s ${art} ${word}.`))}</p>` : got ? `<p class="mbag-say">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-bags");
  }
  function speak(S) {
    return box("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Put a thing in a bag. Your friend asks, you answer.${vi("Cho một đồ vật vào túi. Bạn hỏi, em trả lời.")}</p>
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
    return box("quiz", "practice", "Snack quiz", "Câu hỏi nhanh",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return box("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson c-${hue(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="label"><span class="label-pick" aria-hidden="true">${FLAG}<b>${esc(L.id)}</b></span><div>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="label-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="label-meta">Compartment ${esc(L.id)} · Student Book page ${esc(L.page)} <span lang="vi">Ngăn ${esc(L.id)} · Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div></header>
      <div class="bento">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? reading(L.reading) : ""}${L.chart ? chart(L.chart) : ""}
      ${L.listen ? bags(L.listen, L) : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant) : ""}
      ${notes(L)}${L.builder ? packer(L) : ""}${L.sort ? sorter(L.sort, L, "sort") : ""}${L.writing ? sorter(L.writing, L, "writing") : ""}
      ${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-cell"><button type="button" data-go="${next}">${next === "review" ? "Go to the festival table" : `Next compartment: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Đến bàn tiệc ngày hội" : "Ngăn tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the festival table (the big review): twelve lunchboxes open one by one ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const opened = () => store.ticked("table");
  function tableQ() { return POOL[store.get("tableAt", 0) % POOL.length]; }
  let cheer = false;
  const shut = (i) => `<span class="lb-lid" aria-hidden="true"><span class="lb-band"></span></span><span class="sr">Lunchbox ${i + 1}, still closed</span>`;
  const open = (w) => `<img src="${w.image}" alt=""><span class="lb-word">${esc(nice(w.word))}</span>`;
  function table() {
    const f = opened(), full = f.size >= ITEMS.length;
    return `<div class="table-box${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="table">
      <span class="bunting" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="b-${hue(i)}"></i>`).join("")}</span>
      <ol class="boxes">${ITEMS.map((w, i) => `<li class="lb lb-${hue(i)}${f.has(String(i)) ? " is-open" : ""}">${f.has(String(i)) ? open(w) : shut(i)}</li>`).join("")}</ol>
      <div class="table-side">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="table-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p></div>
      ${full ? `<div class="table-done"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-table-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card table-q" data-flow="table"><p class="how">${esc(COL.how)}</p>${question(tableQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="label is-table"><span class="label-pick" aria-hidden="true">${FLAG}<b>★</b></span><div><h2 id="h-review">Festival table${vi("Bàn tiệc ngày hội")}</h2><p class="label-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${box("table-cell", "", "Open the lunchboxes", "Mở các hộp cơm", table())}
      ${box("recap", "", "One line from every compartment", "Mỗi ngăn một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card c-${hue(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="cell again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the question jar (bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Question jar${vi("Lọ câu hỏi")}</h2>
      <label>Compartment <span lang="vi">Ngăn</span> <select id="bankFilter">${[["all", "All compartments"], ...LESSONS.map((L) => [L.id, `Compartment ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play corner${vi("Góc trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: "#ffffff", card: "#ffffff", accent: C.accent1, accentEdge: "#d9a600", cool: C.accent4, good: "#2e7d32", bad: C.accent2, display: "Montserrat Alternates", read: "Nunito" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the lunch-note deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = hue(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck c-${c}" data-dir="${v.dir || ""}">
      <header class="deck-top"><p>Compartment ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-note${pics.length ? "" : " no-pic"}" aria-live="polite">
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
      <ol class="picks" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Lunch-note slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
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
    if (kind === "table") {
      if (ok) {
        const f = opened(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("table", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (opened().size >= ITEMS.length) { cheer = true; $("#table").outerHTML = table(); return; }
          const lb = document.querySelectorAll(".lb")[k];
          if (lb) { lb.classList.add("is-open", "just-open"); lb.innerHTML = open(ITEMS[k]); }
          const cnt = $(".table-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: opened().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: opened().size, total: ITEMS.length }))}`;
        }
      }
      store.set("tableAt", store.get("tableAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-table-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".cup");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);
  const sorterOf = (id) => { const [lid, key] = id.split(":"); const L = K.lesson(lid); return [L[key], L, key]; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = packer(K.lesson(d.lesson)); const b = $(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.pack) {
      const list = (packed[d.pack] || []).filter((f) => f !== d.food); list.push(d.food); packed[d.pack] = list.slice(-3); store.set("packed", packed);
      t.closest("[data-maker]").outerHTML = packer(K.lesson(d.pack)); const b = $("[data-maker] .pack-line"); if (b) b.focus(); return;
    }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.tableNext != null || d.tableReset != null) { if (d.tableReset != null) { store.set("table", []); store.set("tableAt", 0); } cheer = false; $("#table").outerHTML = table(); return; }
    if (d.ch) { chFound.add(d.ch); store.set("chFound", [...chFound]); reboard("[data-chant]", chant(lessonWith("chant").chant)); const b = $(`[data-ch="${d.ch}"]`); if (b) b.focus(); return; }
    if (d.sortItem != null) { sortAt[d.sorter] = +d.sortItem; const [S, L, key] = sorterOf(d.sorter); reboard(`[data-sort-board="${d.sorter}"]`, sorter(S, L, key)); return; }
    if (d.sortBin != null) {
      const id = d.sorter, [S, L, key] = sorterOf(id), i = sortAt[id];
      if (i == null) return;
      if (S.items[i][2] === +d.sortBin) {
        const done = sortDone[id] || (sortDone[id] = {}); done[i] = +d.sortBin; store.set("sorted", sortDone); sortAt[id] = null;
        autoSay(key === "writing" ? `${S.bins[+d.sortBin][0]} ${S.items[i][0]}` : S.items[i][0]);
        reboard(`[data-sort-board="${id}"]`, sorter(S, L, key));
      } else { const fb = t.closest(".sorter").querySelector(".feedback"); fb.innerHTML = `Not that one. Say the word again.${vi("Chưa đúng. Đọc lại từ đó nhé.")}`; }
      return;
    }
    if (d.sortReset) { sortDone[d.sortReset] = {}; store.set("sorted", sortDone); sortAt[d.sortReset] = null; const [S, L, key] = sorterOf(d.sortReset); reboard(`[data-sort-board="${d.sortReset}"]`, sorter(S, L, key)); return; }
    if (d.bag) {
      bagPick[d.bag] = d.art; store.set("bags", bagPick);
      const L = K.lesson(d.bag.split(":")[0]), i = +d.bag.split(":")[1], it = L.listen.items[i];
      if (d.art === it[2]) autoSay(`It’s ${it[2]} ${it[0]}.`);
      reboard("[data-bags]", bags(L.listen, L)); return;
    }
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
