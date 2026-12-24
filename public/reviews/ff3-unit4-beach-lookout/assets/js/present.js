/* Lifeguard Lookout, Family and Friends 3 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds the slides from assets/js/unit.js. Each watch opens on a full-screen picture, then runs its own way.
   1 Water sports              mime the eight sports, the story, the beach talk rules, quick lines, ask and answer, two teams
   2 What’s happening now?     pictures come out of the blur, the rules block by block, yes or no, put it in order, mystery boxes
   3 Spot it and sing it       all the words on one board, the rules as a table, picture A or B?, the song, a flash game
   4 The all sound             hear the words first, the chant and its -all words, quick lines, odd one out, guess the word
   5 Dolphin Bay               spotlight peek, close-ups, the brochure part by part, the rules as a table, match, what’s missing
   6 What do you like doing?   spell the words, the listening, the rules, ask and answer, writing -ing and a postcard, the wheel
   Splash report               every watch in one line, the wheel, two teams, mixed questions
   Pictures and icons are placeholders in assets/img/ (ART-PROMPTS.md). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;

  /* ---------- the unit's icons in place of the kit's line drawings ---------- */
  const ICONS = [["M6.5 6.5", "close"], ["M5 12.5", "check"], ["M12 2.8", "star"], ["M7 9.5a5", "ear"], ["M8 11V5.5", "hand"], ["M4 8l8-4", "box"], ["M7 14l5-5", "up"]];
  function swap(svg) {
    const path = svg.querySelector("path"), d = (path && path.getAttribute("d")) || "";
    const hit = ICONS.find(([start]) => d.startsWith(start));
    if (!hit) return;
    let name = hit[1];
    if (name === "close" && svg.closest(".pv-no")) name = "cross";
    const el = document.createElement("img");
    el.src = img(`icon-${name}`); el.alt = ""; el.className = `ic ic-${name}`;
    svg.replaceWith(el);
  }
  const swapAll = () => document.querySelectorAll(".pv-show svg").forEach(swap);
  if (typeof MutationObserver === "function" && document.body && document.body.nodeType === 1) {
    new MutationObserver(swapAll).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- this unit's own slides ---------- */
  const big = (P, text) => `<p class="pv-big${P.sizeOf(text)}">${P.esc(P.nice(text))}</p>`;
  const shot = (src, cls = "") => `<figure class="pv-pic is-photo ${cls}"><img src="${src}" alt=""></figure>`;

  /* every watch opens on a full-screen picture with a surprise for a title */
  const OPEN = {
    1: ["Who’s that on the surfboard?", "Ai đang đứng trên ván lướt kia?"],
    2: ["Quick! What’s happening?", "Nhanh lên! Chuyện gì đang diễn ra?"],
    3: ["Can you find them all?", "Em tìm được hết không?"],
    4: ["A ball on the wall?!", "Quả bóng ở trên tường?!"],
    5: ["Swim with a dolphin?", "Bơi cùng cá heo ư?"],
    6: ["What do YOU like doing?", "Còn EM thích làm gì?"],
    big: ["Splash report!", "Báo cáo từ vịnh!"],
  };
  function opening(P, ch) {
    const [en, vi] = OPEN[ch.id], src = img(ch.big ? "cover-big" : `cover-${ch.id}`);
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-opening"><img class="pv-opening-bg" src="${src}" alt="">
      <div class="pv-opening-text"><p class="pv-opening-no">${ch.big ? "Splash report" : `Watch ${P.esc(ch.id)}: ${P.esc(P.nice(ch.title))}`}</p>
      <h2>${P.esc(en)}</h2>${P.vi(vi)}</div></article>`, () => en);
  }

  /* picture A or picture B? the teacher taps the class's answer */
  function lookout(P, ch) {
    const T = ch.L.lookout;
    T.lines.forEach(([en, vi, ans], k) => P.add(ch, "check", `A or B ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-lookout">
      <div class="pv-head">${P.kicker(`A or B? ${k + 1} / ${T.lines.length}`, "Tranh A hay tranh B?")}${big(P, en)}${P.vi(vi)}</div>
      <div class="pv-ab">${T.pics.map(([key, src]) => `<button type="button" class="pv-opt${ctx.f ? (key === ans ? " is-right" : " is-out") : ""}" data-right="${key === ans}"><img src="${src}" alt="Picture ${key}"><b>${key}</b></button>`).join("")}</div>
    </article>`, () => en));
  }

  /* the song: words to listen for, each line with its missing word, then the whole song */
  function song(P, ch) {
    const S = ch.L.song, bank = S.lines.map((l) => l.answer);
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
      <div class="pv-text">${P.kicker(`Song, page ${S.page}`, "Bài hát")}<h2 class="pv-head-t">${P.esc(S.title)}</h2>${P.vi(S.titleVi)}
      <p class="pv-ask">Tap a word when you hear it.</p>${P.vi("Nghe thấy từ nào thì chạm vào từ đó.")}
      <ul class="pv-words">${S.listenFor.map((w) => `<li><button type="button" class="pv-opt" data-mark>${P.esc(w)}</button></li>`).join("")}</ul></div></article>`,
      () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
    S.lines.forEach((l, k) => {
      const other = bank[(k + 2) % bank.length], full = l.line.replace("___", l.answer);
      const opts = k % 2 ? [other, l.answer] : [l.answer, other];
      P.add(ch, "story", `Song line ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-song">${shot(l.image)}
        <div class="pv-text">${P.kicker(`Sing line ${k + 1} / ${S.lines.length}`, "Hát từng câu")}
        <p class="pv-lyric">${ctx.f ? P.esc(P.nice(full)) : P.esc(P.nice(l.line)).replace("___", "_____")}</p>${ctx.f ? P.vi(l.vi) : ""}
        <ul class="pv-words">${opts.map((o) => `<li><button type="button" class="pv-opt${ctx.f ? (o === l.answer ? " is-right" : " is-out") : ""}" data-right="${o === l.answer}">${P.esc(o)}</button></li>`).join("")}</ul></div></article>`,
        (f) => (f ? full : ""));
    });
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-song pv-wide"><div class="pv-text">${P.kicker("Sing and do", "Vừa hát vừa làm động tác")}
      <ol class="pv-lines">${S.lines.map((l) => `<li>${P.esc(P.nice(l.line.replace("___", l.answer)))}</li>`).join("")}</ol><p class="pv-note">${P.esc(S.source)}</p></div></article>`,
      () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }

  /* the chant: say it, then find every -all word */
  const HAS_ALL = /^[^a-z]*[a-z]*all[^a-z]*$/i;
  function chant(P, ch) {
    const C = ch.L.chant;
    const lines = (lit) => `<ol class="pv-lines">${C.lines.map(([en]) => `<li>${en.split(/\s+/).map((t) =>
      `<button type="button" class="pv-w${lit && HAS_ALL.test(t) ? " is-right" : ""}" data-right="${HAS_ALL.test(t)}">${P.esc(P.nice(t))}</button>`).join(" ")}</li>`).join("")}</ol>`;
    P.add(ch, "story", "Chant", 2, (ctx) => `<article class="pv-slide pv-chant">${shot(C.image)}
      <div class="pv-text">${P.kicker(`Chant, page ${C.page}`, "Bài chant")}<p class="pv-ask">${ctx.f ? "All the -all words!" : "Say it. Then tap the -all words."}</p>${P.vi(ctx.f ? "Các từ có đuôi -all." : "Đọc chant rồi chạm vào các từ -all.")}
      ${lines(ctx.f === 1)}</div></article>`, () => C.lines.map((l) => l[0]).join(" "));
    P.add(ch, "story", "Chant in two teams", 1, () => `<article class="pv-slide pv-chant pv-wide"><div class="pv-text">${P.kicker("Two teams", "Hai đội đọc luân phiên")}
      <ol class="pv-turns">${C.lines.map(([en, vi], k) => `<li data-team="${k % 2}"><b>${k % 2 ? "Blue" : "Red"}</b> ${P.esc(P.nice(en))}${P.vi(vi)}</li>`).join("")}</ol><p class="pv-note">${P.esc(C.source)}</p></div></article>`,
      () => C.lines.map((l) => l[0]).join(" "));
  }

  /* the brochure: guess, read part by part, the whole text, then finish the sentences */
  function reading(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-guesses"><div class="pv-head">${P.kicker("Reading, page 36", "Bài đọc")}<p class="pv-ask">${P.esc(R.before[0])}</p>${P.vi(R.before[1])}</div>
      <ul class="pv-cards">${R.guesses.map(([en, vi, src]) => `<li><button type="button" class="pv-opt" data-mark><img src="${src}" alt=""><b>${P.esc(en)}</b>${P.vi(vi)}</button></li>`).join("")}</ul></article>`, () => R.before[0]);
    R.paras.forEach((p, k) => P.add(ch, "story", `Reading part ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">${shot(p.image)}
      <div class="pv-text">${P.kicker(`${R.title}, part ${k + 1} / ${R.paras.length}`, "Đọc từng đoạn")}<p class="pv-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`, () => p.en));
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-read pv-wide"><div class="pv-text">${P.kicker(R.title, "Cả bài")}
      ${R.paras.map((p) => `<p class="pv-para">${P.esc(P.nice(p.en))}</p>`).join("")}<p class="pv-note">${P.esc(R.source)}</p></div></article>`, () => R.paras.map((p) => p.en).join(" "));
    const bank = R.gaps.map((g) => g[1]);
    R.gaps.forEach(([line, ans], k) => P.add(ch, "check", `Read again ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-fill"><div class="pv-text">${P.kicker(`Read again ${k + 1} / ${R.gaps.length}`, "Đọc lại và điền từ")}
      <p class="pv-lyric">${ctx.f ? P.esc(P.nice(line.replace("___", ans))) : P.esc(P.nice(line)).replace("___", "_____")}</p>
      <ul class="pv-words">${bank.map((o) => `<li><button type="button" class="pv-opt${ctx.f ? (o === ans ? " is-right" : " is-out") : ""}" data-right="${o === ans}">${P.esc(o)}</button></li>`).join("")}</ul></div></article>`,
      (f) => (f ? line.replace("___", ans) : "")));
  }

  /* the listening: hear one speaker, tap the picture, then see the words */
  function radio(P, ch) {
    const N = ch.L.listening;
    N.clips.forEach((c, k) => P.add(ch, "story", `Listening ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-radio"><div class="pv-head">${P.kicker(`Listening, page 37: ${k + 1} / ${N.clips.length}`, "Bài nghe")}
      <p class="pv-ask">Listen. Which picture?</p>${P.vi("Nghe nhé. Tranh nào?")}<button type="button" class="pv-btn pv-btn-main" data-hear="${P.esc(P.K.plain(c.en))}"><img class="ic" src="${img("icon-listen")}" alt="">Listen again</button></div>
      <ul class="pv-cards pv-five">${N.pics.map(([key, t, src]) => `<li><button type="button" class="pv-opt${ctx.f ? (key === c.answer ? " is-right" : " is-out") : ""}" data-right="${key === c.answer}"><img src="${src}" alt=""><b>${key}</b>${ctx.f ? `<span>${P.esc(t)}</span>` : ""}</button></li>`).join("")}</ul>
      ${ctx.f ? `<p class="pv-para">${P.esc(P.nice(c.en))}</p>` : ""}</article>`, () => c.en));
  }

  /* writing: the -ing words, then the postcard */
  function writing(P, ch) {
    const W = ch.L.writing;
    W.verbs.forEach(([base, ing, pic], k) => P.add(ch, "check", `Write ${base}`, 2, (ctx) => `<article class="pv-slide pv-write">${shot(img(pic))}
      <div class="pv-text">${P.kicker(`Write it ${k + 1} / ${W.verbs.length}`, "Viết từ -ing")}<p class="pv-ask">${P.esc(base)} + ing = ?</p>${P.vi("Viết vào bảng con rồi giơ lên.")}
      ${ctx.f ? big(P, ing) : ""}</div></article>`, (f) => (f ? `${base}. ${ing}.` : base)));
    P.add(ch, "story", "Postcard", 1, () => `<article class="pv-slide pv-write">${shot(W.postcard.image)}<div class="pv-text">${P.kicker("Writing", "Viết bưu thiếp")}
      <p class="pv-card">${W.postcard.lines.map((l) => P.esc(P.nice(l))).join("<br>")}</p>${P.vi(W.postcard.vi)}</div></article>`, () => W.postcard.lines.join(" ").replace(/___/g, "blank"));
  }

  /* mystery boxes: the box the teacher taps is the one that opens; Next opens the next closed one in order */
  const tapped = new Set();
  function boxes(P, ch) {
    const list = P.shuffle(P.wordsOf(ch)).slice(0, 6);
    P.add(ch, "check", "Mystery boxes", list.length + 1, (ctx) => {
      if (ctx.f === 0) tapped.clear();
      return `<article class="pv-slide pv-mystery"><div class="pv-check-head">${P.kicker("Mystery boxes", "Hộp bí ẩn")}<p class="pv-ask">Pick a box! What’s in it?</p>${P.vi("Chọn một hộp! Trong đó có gì?")}</div>
      ${P.gridOpen(list, 3)}${list.map((w, k) => `<li class="${P.tileCls(w)} pv-box${k < ctx.f || tapped.has(k) ? " is-open" : ""}"><button type="button" class="pv-lid" data-box="${k}" data-word="${P.esc(P.K.plain(w.word))}" aria-label="Box ${k + 1}">
        <span class="pv-box-lid"><img class="ic" src="${img("icon-box")}" alt=""><b>${k + 1}</b></span><img class="pv-inside" src="${w.image}" alt=""><span class="pv-tile-name">${P.esc(P.nice(w.word))}</span></button></li>`).join("")}</ul></article>`;
    }, (f) => (f ? list[f - 1].word : ""));
  }

  /* taps on this unit's own slides: a right answer turns green, a wrong one grey */
  document.addEventListener("click", (e) => {
    const hear = e.target.closest && e.target.closest("[data-hear]");
    if (hear) { window.PeaKit.say(hear.dataset.hear, { rate: 0.78 }); return; }
    const box = e.target.closest && e.target.closest("[data-box]");
    if (box) {
      const li = box.closest(".pv-box");
      if (li.classList.contains("is-open")) window.PeaKit.say(box.dataset.word, { rate: 0.78 });
      else { li.classList.add("is-open"); tapped.add(Number(box.dataset.box)); }
      return;
    }
    const b = e.target.closest && e.target.closest(".pv-opt, .pv-w");
    if (!b) return;
    if (b.hasAttribute("data-mark")) { b.classList.toggle("is-right"); return; }
    b.classList.add(b.dataset.right === "true" ? "is-right" : "is-out");
  });

  window.PeaPresent.start({
    calm: true,
    chapter: "Watch", chapterVi: "Ca trực",
    big: "Splash report", bigVi: "Tổng ôn",
    tints: ["sea", "coral", "sun", "red", "teal", "navy"],
    bigTint: "deep",
    asks: {
      1: ["What sport is it?", "Đó là môn thể thao nào?"],
      2: ["What’s happening?", "Chuyện gì đang diễn ra?"],
      3: ["What can you see on the beach?", "Em thấy gì trên bãi biển?"],
      4: ["Which all word is it?", "Đó là từ -all nào?"],
      5: ["What’s the place like?", "Nơi này thế nào?"],
      6: ["What do they like doing?", "Họ thích làm gì?"],
    },
    teams: [["Sharks", "Đội Cá Mập"], ["Dolphins", "Đội Cá Heo"]],
    flow: {
      1: ["opening", "words:act", "story", "structure", "grammar:quick", "chat", "teams"],
      2: ["opening", "words:reveal", "structure", "grammar", "yesno", "order", "boxes"],
      3: ["opening", "board", "structure", "grammar:table", "lookout", "song", "flash"],
      4: ["opening", "words:listen", "chant", "structure", "grammar:quick", "odd", "guess:pick"],
      5: ["opening", "peek", "words:zoom", "reading", "structure", "grammar:table", "match", "missing"],
      6: ["opening", "words:spell", "radio", "structure", "grammar", "chat", "writing", "checks", "spin"],
      big: ["opening", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "flip" },
      3: { quiz: "flip" },
      4: { word: "stack", gram: "stack" },
      5: { word: "flip", quiz: "stack" },
      6: { gram: "flip" },
    },
    kinds: { opening: opening, lookout: lookout, song: song, chant: chant, reading: reading, radio: radio, writing: writing, boxes: boxes },
    end: "The bay is safe. Great watch, lifeguards!", endVi: "Vịnh đã an toàn. Đội cứu hộ làm tốt lắm!",
    home: "Lifeguard Lookout",
  });
  swapAll();
})();
