/* Zoo Watch, Family and Friends 3 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js; it builds the
   word, grammar and game slides from assets/js/unit.js, and the kinds below draw this unit's own slides.
   Each lesson opens on a full-screen picture and today's plan, and ends with its own review.
   1 Meet the animals     hear each word first, yes or no, close-ups for the rest, the story, put its pictures back in order,
                          the structure, whole sentences, mystery boxes
   2 Is it eating?        each action word comes out from behind the shutters, the structure, block by block,
                          the shutter guess (“Is it …?”), ask and answer, a flash game
   3 What’s it doing?     all the words on one board, then out of the blur, the song line by line, the structure,
                          a pattern table, put the sentence in order, two teams
   4 or and aw            spell the words, the structure, a pattern table, the chant, sort the sounds,
                          guess the word (the teacher picks the letters), match
   5 Lion and Mouse       guess before reading, read part by part, the whole story, who says it?,
                          act the feelings, the structure, block by block, spin the wheel
   6 Listen, say, write   the picture words, which picture? (listening), point to it, speech marks built and then
                          chosen, write the animal card, what’s missing
   Open all windows       the six watches, the window wall, a line from each lesson, two teams, mixed questions */
(() => {
  const K = window.PeaKit;
  const ui = (n) => `assets/img/ui/${n}.webp`;
  const ico = (n) => `<img class="pv-ico" src="${ui(n)}" alt="">`;
  const shut = (open) => `<span class="pz-shut${open ? " is-open" : ""}" aria-hidden="true"><img src="assets/img/shutter-left.webp" alt=""><img src="assets/img/shutter-right.webp" alt=""></span>`;
  const lessonOf = (k) => K.lessons.find((L) => L[k]);
  const state = {};
  const stateOf = (id) => state[id] || (state[id] = { picked: new Set(), value: {} });
  const hearBtn = (text, label = "Hear it", viLabel = "Nghe") => `<button type="button" class="pz-hear" data-pz-hear="${K.esc(K.plain(text))}">${ico("listen")}<span>${label} <span lang="vi">${viLabel}</span></span></button>`;

  /* ---------- openings and endings ---------- */
  function bigcover(P, ch) {
    const { title: en, titleVi: vi, image } = P.o.covers[ch.id];
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pz-cover">
        <img class="pz-cover-pic" src="${image}" alt="">
        <div class="pz-cover-text"><p class="pz-cover-no">${ch.big ? "Big review" : `Watch ${ch.id}`}</p>
          <h2>${P.esc(P.nice(en))}</h2>${P.vi(vi)}</div></article>`, () => en);
  }
  const PLANS = {
    1: [["Words", "Từ mới", "monkey"], ["Story", "Truyện", "story-4"], ["Grammar", "Ngữ pháp", "zebra"], ["Game: mystery boxes", "Hộp bí ẩn", "ui/box"]],
    2: [["Words", "Từ mới", "jumping"], ["Grammar", "Ngữ pháp", "eating"], ["Game: shutter guess", "Đoán sau cửa", "shutter-left"], ["Game: quick look", "Nhìn nhanh", "swimming"]],
    3: [["Words", "Từ mới", "running"], ["Song", "Bài hát", "playing"], ["Grammar", "Ngữ pháp", "flying"], ["Game: two teams", "Thi đội", "ui/star"]],
    4: [["Words", "Từ mới", "fork"], ["Grammar", "Ngữ pháp", "paw"], ["Chant", "Đọc nhịp", "horse"], ["Game: guess the word", "Đoán từ", "corn"]],
    5: [["Reading", "Bài đọc", "read-1"], ["Feelings", "Cảm xúc", "angry"], ["Grammar", "Ngữ pháp", "read-5"], ["Game: the wheel", "Vòng quay", "read-4"]],
    6: [["Words", "Từ mới", "banana"], ["Listening", "Nghe", "frame-1"], ["Writing", "Viết", "fact-card"], ["Game: what’s missing?", "Hình nào mất?", "ui/ear"]],
  };
  function plan(P, ch) {
    const list = PLANS[ch.id];
    P.add(ch, "cover", "Today’s plan", list.length + 1, (ctx) => `<article class="pv-slide pz-plan">
        <h2>Today’s watch <span lang="vi">Hôm nay mình làm gì</span></h2>
        <ol>${list.map(([en, vi, img], k) => `<li class="${k < ctx.f ? "is-open" : ""}${k === ctx.f - 1 && ctx.fresh ? " is-new" : ""}">
          <span class="pz-plan-pic"><img src="assets/img/${img}.webp" alt="">${shut(k < ctx.f)}</span><b>${P.esc(P.nice(en))}</b><span lang="vi">${P.esc(vi)}</span></li>`).join("")}</ol></article>`,
      (f) => (f ? list[f - 1][0] : "Today’s watch"));
  }
  function review(P, ch) {
    const s = P.SUMMARY[ch.n];
    P.add(ch, "recap", "Lesson review", ch.words.length + 2, (ctx) => {
      const lines = ctx.f > ch.words.length;
      return `<article class="pv-slide pz-review">
        <h2>Name them! <span lang="vi">Gọi tên nào!</span></h2>
        <ol class="pz-grid n-${ch.words.length}">${ch.words.map((w, k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><img src="${w.image}" alt=""><b>${k < ctx.f ? P.esc(P.nice(w.word)) : "?"}</b></li>`).join("")}</ol>
        ${lines && s ? `<p class="pz-key${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(s.cue))} <em>${P.esc(P.nice(s.reply))}</em>${P.vi(s.keyVi)}</p>` : ""}</article>`;
    }, (f) => (f > ch.words.length ? (s ? `${s.cue} ${s.reply}` : "") : f ? ch.words[f - 1].word : "Name them!"));
  }

  /* ---------- the shutter guess (the words behind shutters are the "windows" kind, listed at the end) ---------- */
  const GUESS_ROUNDS = [["eating", ["sleeping", "eating", "jumping"], false], ["sleeping", ["sleeping", "drinking", "climbing"], false], ["swimming", ["running", "flying", "swimming"], true], ["climbing", ["sitting", "climbing", "walking"], false]];
  function shutterGuess(P, ch) {
    const words = K.lessons.flatMap((L) => L.words);
    const rounds = GUESS_ROUNDS.map(([right, opts, many]) => ({ right, opts, many, image: words.find((w) => w.word === right).image }));
    P.add(ch, "check", "Shutter guess", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k], st = stateOf(`guess-${k}`), said = st.value.said;
      const be = r.many ? "Are they" : "Is it", yes = said === r.right;
      const answer = !said ? (r.many ? `They’re ${r.right}.` : `It’s ${r.right}.`)
        : yes ? (r.many ? "Yes, they are." : "Yes, it is.") : (r.many ? `No, they aren’t. They’re ${r.right}.` : `No, it isn’t. It’s ${r.right}.`);
      return `<article class="pv-slide pz-window" data-pz="guess-${k}">
        <figure class="pz-frame"><img src="${r.image}" alt="">${shut(open)}</figure>
        <div class="pv-text">${P.kicker(`Shutter guess ${k + 1} / ${rounds.length}`, "Đoán sau cánh cửa")}
          <p class="pv-ask">${be} <span class="pz-said">${said ? P.esc(said) : "…"}</span>?</p>${P.vi(r.many ? "Chúng đang làm gì? Đoán rồi hỏi." : "Nó đang làm gì? Đoán rồi hỏi.")}
          <div class="pz-choices">${r.opts.map((o) => `<button type="button" data-pz-say="${o}" data-word="${o}" aria-pressed="${said === o}"${open ? " disabled" : ""}>${o}</button>`).join("")}</div>
          ${open ? `<p class="pv-verdict ${!said || yes ? "is-yes" : "is-no"}"><span>${ico(!said || yes ? "check" : "cross")}</span>${P.esc(answer)}</p>` : ""}</div></article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? `${r.many ? "They are" : "It is"} ${r.right}.` : ""; });
  }

  /* ---------- the book’s parts ---------- */
  function storyOrder(P, ch) {
    const panels = ch.L.story.panels, mix = [3, 0, 5, 2, 1, 4];
    P.add(ch, "story", "Story in order", 2, (ctx) => {
      const st = stateOf("story-order"), open = ctx.f === 1, list = open ? panels.map((_, i) => i) : mix, done = [...st.picked];
      return `<article class="pv-slide pz-order" data-pz="story-order">
        <h2>Put the story in order <span lang="vi">Xếp truyện theo thứ tự</span></h2>
        <ol class="pz-grid n-6">${list.map((i) => { const n = open ? i + 1 : done.indexOf(i) + 1;
          return `<li><button type="button" data-pz-order="${i}"${open || n ? " disabled" : ""} aria-label="Story picture"><img src="${panels[i].image}" alt=""></button><b>${n || "?"}</b>${open ? `<span class="pz-line">${P.esc(P.nice(panels[i].lines[panels[i].lines.length - 1][1]))}</span>` : ""}</li>`; }).join("")}</ol></article>`;
    }, () => "Put the story in order.");
  }
  function song(P, ch) {
    const S = ch.L.song, bank = S.lines.map((l) => l.answer);
    P.add(ch, "story", "Song: listen for", 2, (ctx) => `<article class="pv-slide pz-song">
        <h2>${P.esc(S.title)} <span lang="vi">Trang ${P.esc(S.page)}</span></h2>
        <p class="pv-ask">${ctx.f ? "Clap when you hear them!" : "Listen for these words."}</p>${P.vi(ctx.f ? "Vỗ tay khi nghe thấy!" : "Nghe tìm các từ này.")}
        <ul class="pz-grid n-4">${S.listenFor.map((w) => { const l = S.lines.find((x) => x.answer === w); return `<li><button type="button" data-pz-tap="song-${w}" class="${stateOf("song-tap").picked.has(`song-${w}`) ? "is-on" : ""}"><img src="${l.image}" alt=""></button><b>${w}</b></li>`; }).join("")}</ul></article>`,
      () => S.listenFor.join(", "));
    S.lines.forEach((l, i) => {
      const opts = [l.answer, bank[(i + 1) % bank.length]];
      if (i % 2) opts.reverse();
      const full = l.line.replace("___", l.answer);
      P.add(ch, "story", `Song line ${i + 1}`, 2, (ctx) => `<article class="pv-slide pz-window" data-pz="line-${i}">
          <figure class="pz-frame"><img src="${l.image}" alt=""></figure>
          <div class="pv-text">${P.kicker(`Sing line ${i + 1} / ${S.lines.length}`, "Hát theo")}
            <p class="pv-ask">${ctx.f ? P.esc(P.nice(full)) : P.esc(P.nice(l.line)).replace("___", "_____")}</p>${P.vi(l.vi)}
            ${ctx.f ? hearBtn(full) : `<div class="pz-choices">${opts.map((o) => `<button type="button" data-pz-right="${o === l.answer ? 1 : 0}">${o}</button>`).join("")}</div>`}</div></article>`,
        (f) => (f ? full : ""));
    });
    P.add(ch, "story", "The whole song", 1, () => `<article class="pv-slide pz-text">
        <h2>Sing it all! <span lang="vi">Hát cả bài!</span></h2>
        <ol>${S.lines.map((l) => `<li>${P.esc(P.nice(l.line)).replace("___", `<mark>${l.answer}</mark>`)}</li>`).join("")}</ol>
        <p class="pz-source">${P.esc(S.source)}</p></article>`, () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }
  function chant(P, ch) {
    const T = ch.L.chant, mark = (t) => K.esc(t).replace(/(or|aw)/gi, "<mark>$1</mark>");
    P.add(ch, "story", "Chant", T.lines.length + 1, (ctx) => `<article class="pv-slide pz-text">
        <h2>${P.esc(T.title)} <span lang="vi">Đọc nhịp, trang ${P.esc(T.page)}</span></h2>
        <ol>${T.lines.map(([en, vi], k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}">${k < ctx.f ? mark(en) : P.esc(en)}${k === ctx.f - 1 ? P.vi(vi) : ""}</li>`).join("")}</ol>
        <p class="pz-source">${P.esc(T.source)}</p></article>`, (f) => (f ? T.lines[f - 1][0] : T.lines.map((l) => l[0]).join(" ")));
  }
  function sounds(P, ch) {
    const list = [1, 3, 0, 5, 2, 4].map((i) => ch.words[i]);
    P.add(ch, "check", "or or aw?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], key = ch.L.sounds.find((s) => s.words.includes(w.word)).key;
      return `<article class="pv-slide pz-window" data-pz="sound-${k}">
        <figure class="pz-frame"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Which letters? ${k + 1} / ${list.length}`, "Chữ nào?")}
          <p class="pv-big">${open ? w.word.replace(key, `<mark>${key}</mark>`) : w.word.replace(key, "__")}</p>${P.vi(w.vi, "pv-vi pv-vi-big")}
          ${open ? hearBtn(w.word) : `<div class="pz-choices">${ch.L.sounds.map((s) => `<button type="button" data-pz-right="${s.key === key ? 1 : 0}">${s.key}</button>`).join("")}</div>`}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].word);
  }
  function preread(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "story", "Before reading", 2, (ctx) => `<article class="pv-slide pz-window" data-pz="pre">
        <figure class="pz-frame"><img src="${R.paras[0].image}" alt=""></figure>
        <div class="pv-text">${P.kicker("Before we read", "Trước khi đọc")}<p class="pv-ask">${P.esc(R.topic)}</p>${P.vi(R.topicVi)}
          <div class="pz-choices">${["Yes, it can.", "No, it can’t."].map((o) => `<button type="button" data-pz-say="${o}" data-word="${o}" aria-pressed="${stateOf("pre").value.said === o}">${o}</button>`).join("")}</div>
          ${ctx.f ? `<p class="pv-ask">Read and find out!</p>${P.vi("Đọc rồi xem em đoán đúng không!")}` : ""}</div></article>`, () => R.topic);
  }
  function reading(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => P.add(ch, "story", `Reading ${i + 1}`, 2, (ctx) => `<article class="pv-slide pz-window pz-read">
        <figure class="pz-frame"><img src="${p.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="pz-passage">${P.esc(P.nice(p.en))}</p>${hearBtn(p.en)}${ctx.f ? P.vi(p.vi, "pv-vi pv-vi-big") : ""}</div></article>`, () => p.en));
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide pz-whole">
        <h2>${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <ol>${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
        <p class="pz-source">${P.esc(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  function whoSays(P, ch) {
    const list = ch.L.reading.who;
    P.add(ch, "story", "Who says it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pz-window" data-pz="who-${k}">
        <figure class="pz-frame"><img src="${ch.L.reading.paras[w.part - 1].image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Who says it? ${k + 1} / ${list.length}`, "Ai nói?")}
          <p class="pv-ask">“${P.esc(P.nice(w.line))}”</p>${P.vi(w.vi)}
          ${open ? `<p class="pv-verdict is-yes"><span>${ico("check")}</span>${w.answer}</p><p class="pz-passage">Proof: ${P.esc(P.nice(w.proof))}</p>`
            : `<div class="pz-choices">${["the lion", "the mouse"].map((n) => `<button type="button" data-pz-right="${n === w.answer ? 1 : 0}">${n}</button>`).join("")}</div>`}</div></article>`;
    }, (f) => (f % 2 ? list[Math.floor(f / 2)].answer : list[Math.floor(f / 2)].line));
  }
  function frames(P, ch) {
    const list = ch.L.listening.frames, order = [2, 0, 4, 1, 5, 3];
    order.forEach((at, k) => P.add(ch, "check", `Which picture? ${k + 1}`, 2, (ctx) => {
      const f = list[at];
      return `<article class="pv-slide pz-frames" data-pz="frame-${k}">
        <h2>Listen. Which picture? <span lang="vi">Nghe. Bức tranh nào?</span> ${hearBtn(f.en, `Clue ${k + 1}`, `Câu ${k + 1}`)}</h2>
        <ol class="pz-grid n-6">${list.map((x, i) => `<li><button type="button" data-pz-right="${i === at ? 1 : 0}" class="${ctx.f && i === at ? "is-on" : ""}" aria-label="Picture ${i + 1}"><img src="${x.image}" alt=""></button><b>${i + 1}</b></li>`).join("")}</ol>
        ${ctx.f ? `<p class="pz-key">${P.esc(P.nice(f.en))}${P.vi(f.vi)}</p>` : ""}</article>`;
    }, () => list[at].en));
  }
  const MARKS = [
    ["Help, says the lion.", ["“Help!” says the lion.", "Help! “says the lion.”"], 0],
    ["I’m sorry, says the mouse.", ["“I’m sorry, says the mouse.”", "“I’m sorry,” says the mouse."], 1],
    ["Thank you, says the lion.", ["“Thank you,” says the lion.", "Thank you, “says” the lion."], 0],
  ];
  function speechMarks(P, ch) {
    P.add(ch, "grammar", "Speech marks: choose", MARKS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [bare, opts, right] = MARKS[k];
      return `<article class="pv-slide pz-marks no-pic" data-pz="mark-${k}"><div class="pv-text">
        ${P.kicker(`Speech marks ${k + 1} / ${MARKS.length}`, "Dấu ngoặc kép")}
        <p class="pz-passage">${P.esc(bare)}</p><p class="pv-ask">Which one is right?</p>${P.vi("Câu nào đúng?")}
        <div class="pz-choices is-column">${opts.map((o, i) => `<button type="button" data-pz-right="${i === right ? 1 : 0}" class="${open && i === right ? "is-on" : ""}">${P.esc(o)}</button>`).join("")}</div></div></article>`;
    }, (f) => (f % 2 ? MARKS[Math.floor(f / 2)][1][MARKS[Math.floor(f / 2)][2]] : ""));
  }
  function writing(P, ch) {
    const W = ch.L.writing;
    P.add(ch, "story", "Writing: my animal card", 2, (ctx) => {
      const st = stateOf("card");
      const lines = W.slots.map((s, i) => (st.value[i] ? s.frame.replace("___", st.value[i]) : s.frame));
      return `<article class="pv-slide pz-window pz-write" data-pz="card">
        <figure class="pz-frame"><img src="${W.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(W.title, W.titleVi)}
          ${ctx.f === 0 ? W.slots.map((s, i) => `<div class="pz-choices">${s.choices.map((c) => `<button type="button" data-pz-card="${i}" data-word="${c}" aria-pressed="${st.value[i] === c}">${c}</button>`).join("")}</div>`).join("")
            : `<p class="pv-ask">Write your card!</p>${P.vi("Chép thẻ của em vào vở!")}`}
          <div class="pz-card">${lines.map((l, i) => `<p data-line="${i}" data-frame="${P.esc(W.slots[i].frame)}">${P.esc(P.nice(l))}</p>`).join("")}</div></div></article>`;
    }, () => "");
  }

  /* ---------- the big review ---------- */
  function reviewMap(P, ch) {
    const list = P.CHAPTERS.filter((c) => !c.big);
    P.add(ch, "recap", "Our six watches", list.length + 1, (ctx) => `<article class="pv-slide pz-order">
        <h2>Our six watches <span lang="vi">Sáu lượt quan sát</span></h2>
        <ol class="pz-grid n-6">${list.map((c, k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><img src="${c.stop}" alt=""><b>${k + 1}. ${P.esc(P.nice(c.title))}</b></li>`).join("")}</ol></article>`,
      (f) => (f ? list[f - 1].title : "Our six watches"));
  }
  function wallWindows(P, ch) {
    const items = K.data.collect.items;
    P.add(ch, "check", "The window wall", items.length + 1, (ctx) => {
      const st = stateOf("wall");
      return `<article class="pv-slide pz-wall" data-pz="wall">
        <h2>Pick a window. What can you see? <span lang="vi">Chọn một ô cửa. Em thấy gì?</span></h2>
        <ol class="pz-grid n-12">${items.map((w, k) => { const open = k < ctx.f || st.picked.has(String(k));
          return `<li><button type="button" class="pz-hole" data-pz-open="${k}" data-word="${P.esc(w.word)}" aria-label="Window ${k + 1}"><img src="${w.image}" alt="">${shut(open)}<em>${k + 1}</em></button><b>${open ? P.esc(P.nice(w.word)) : ""}</b></li>`; }).join("")}</ol></article>`;
    }, (f) => (f ? items[f - 1].word : ""));
  }

  /* ---------- taps on this unit’s own slides (buttons never move the show on) ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pzHear != null) { K.say(b.dataset.pzHear, { rate: 0.78 }); return; }
    const art = b.closest("[data-pz]"); if (!art) return;
    const id = art.dataset.pz, st = stateOf(id);
    if (b.dataset.pzRight != null) { const ok = b.dataset.pzRight === "1"; b.classList.add(ok ? "is-on" : "is-off"); if (!ok) b.disabled = true; return; }
    if (b.dataset.pzSay != null) {
      st.value.said = b.dataset.word;
      art.querySelectorAll("[data-pz-say]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const said = art.querySelector(".pz-said"); if (said) said.textContent = b.dataset.word;
      return;
    }
    if (b.dataset.pzTap != null) { const t = stateOf("song-tap"); t.picked.add(b.dataset.pzTap); b.classList.add("is-on"); return; }
    if (b.dataset.pzOrder != null) { st.picked.add(Number(b.dataset.pzOrder)); b.disabled = true; b.parentNode.querySelector("b").textContent = st.picked.size; return; }
    if (b.dataset.pzOpen != null) {
      st.picked.add(b.dataset.pzOpen); b.querySelector(".pz-shut").classList.add("is-open");
      b.parentNode.querySelector("b").textContent = b.dataset.word; K.say(b.dataset.word, { rate: 0.78 }); return;
    }
    if (b.dataset.pzCard != null) {
      const i = b.dataset.pzCard, value = b.dataset.word, line = art.querySelector(`[data-line="${i}"]`);
      st.value[i] = value;
      b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (line) line.textContent = line.dataset.frame.replace("___", value);
    }
  });

  window.PeaPresent.start({
    chapter: "Watch", chapterVi: "Lượt",
    calm: true,
    covers: {
      1: { title: "Who took the cap?", titleVi: "Ai lấy mất cái mũ?", image: "assets/img/cover-1.webp" },
      2: { title: "Who’s behind the shutters?", titleVi: "Ai ở sau cánh cửa?", image: "assets/img/cover-2.webp" },
      3: { title: "Busy zoo!", titleVi: "Sở thú nhộn nhịp!", image: "assets/img/cover-3.webp" },
      4: { title: "A horse with a fork?", titleVi: "Con ngựa cầm nĩa?", image: "assets/img/cover-4.webp" },
      5: { title: "Can a mouse help a lion?", titleVi: "Chuột giúp được sư tử không?", image: "assets/img/cover-5.webp" },
      6: { title: "Snap the zoo!", titleVi: "Chụp hình sở thú!", image: "assets/img/cover-6.webp" },
      big: { title: "Open every window!", titleVi: "Mở hết các ô cửa!", image: "assets/img/cover-big.webp" },
    },
    big: "Open all windows", bigVi: "Mở hết ô cửa",
    tints: ["leaf", "lagoon", "coral", "banana", "forest", "clay"],
    bigTint: "wood",
    asks: {
      1: ["What’s this?", "Đây là con gì?"],
      2: ["What’s it doing?", "Nó đang làm gì?"],
      3: ["What’s the word?", "Đây là từ gì?"],
      4: ["Can you hear or, aw?", "Em nghe được âm nào?"],
      5: ["How does he feel?", "Bạn ấy cảm thấy thế nào?"],
      6: ["What’s in the picture?", "Trong tranh có gì?"],
    },
    teams: [["Parrots", "Đội Vẹt"], ["Tigers", "Đội Hổ"]],
    icons: { cross: ui("cross"), check: ui("check"), star: ui("star"), ear: ui("ear"), hand: ui("hand"), box: ui("box"), arrow: ui("arrow"), down: ui("down") },
    flow: {
      1: ["bigcover", "plan", "words-a:listen", "yesno", "words-b:zoom", "story", "storyorder", "structure", "grammar:quick", "mystery", "lessonreview"],
      2: ["bigcover", "plan", "windows", "structure", "grammar", "shutterguess", "chat", "flash", "lessonreview"],
      3: ["bigcover", "plan", "board", "words:reveal", "song", "structure", "grammar:table", "order", "teams", "lessonreview"],
      4: ["bigcover", "plan", "words:spell", "structure", "grammar:table", "chant", "sounds", "guess:pick", "match", "lessonreview"],
      5: ["bigcover", "plan", "preread", "reading", "whosays", "words:act", "structure", "grammar", "spin", "lessonreview"],
      6: ["bigcover", "plan", "words", "frames", "find", "structure", "grammar:quick", "speechmarks", "writing", "missing", "lessonreview"],
      big: ["bigcover", "reviewmap", "wallwindows", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", gram: "flip" },
      2: { gram: "stack", quiz: "flip" },
      3: { word: "flip", gram: "flip" },
      4: { word: "stack", quiz: "stack" },
      5: { word: "flip", quiz: "flip" },
      6: { quiz: "stack", gram: "flip" },
    },
    kinds: {
      windows(P, ch) {
        const askOf = (w) => (/^Are /.test(w.model) ? ["What are they doing?", "Chúng đang làm gì?"] : ["What’s it doing?", "Nó đang làm gì?"]);
        ch.words.forEach((w, i) => P.add(ch, "words", w.word, 3, (ctx) => `<article class="pv-slide pz-window">
            <figure class="pz-frame"><img src="${w.image}" alt="">${shut(ctx.f > 0)}</figure>
            <div class="pv-text"><p class="pv-counter">${i + 1} <span>/ ${ch.words.length}</span></p>
              ${ctx.f === 0 ? `<p class="pv-ask">${askOf(w)[0]}</p>${P.vi(askOf(w)[1])}` : `<p class="pv-big">${P.esc(P.nice(w.word))}</p>`}
              ${ctx.f >= 2 ? `<div class="pv-more">${P.vi(w.vi, "pv-vi pv-vi-big")}<p class="pv-example">${P.esc(P.nice(w.model))}</p>${P.vi(w.modelVi)}</div>` : ""}</div></article>`,
          (f) => (f === 1 ? w.word : f === 2 ? w.model : "")));
      },
      bigcover, plan, song, chant, sounds, preread, reading, frames, writing,
      lessonreview: review, shutterguess: shutterGuess, storyorder: storyOrder, whosays: whoSays,
      speechmarks: speechMarks, reviewmap: reviewMap, wallwindows: wallWindows,
    },
    end: "Every window is open. Great watching!", endVi: "Mở hết các ô cửa rồi. Quan sát giỏi lắm!",
    home: "Zoo Watch",
  });
})();
