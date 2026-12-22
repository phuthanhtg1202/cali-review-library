/* Tick-Tock Day, Family and Friends 2 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one hour on the bedside clock and opens in its own way:
   1 Tick-tock, my day      act the words out, the story, the structure, block by block, yes or no, mystery boxes
   2 What time is it?       set the clock by hand, all six on one board, the grammar, what time does he or she…?, two teams
   3 Morning and night      listen first, the book's song, the grammar as a table, put it in order, a flash game
   4 sm, sn, st, sk         spell it, the chant (tap a gap to bring the word back), the grammar, guess the word
   5 Sadie's day            half the words, the reading, odd one out, the rest, the grammar, the wheel
   6 My dad works at night  words out of a close-up, hear it and pick the clock, write your day, the grammar, what's missing
   7 Float or sink?         words out of the blur, the reading, guess then watch it float or sink, the grammar, match
   Goodnight                every lesson on one slide, one review each, fill the day hour by hour, the wheel, teams,
                            mixed questions, then every can-do line gets its tick
   Every clock is drawn here so its hands are exact. Every game answers to a tap. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const SO = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];

  const tip = (deg, len) => { const a = (deg - 90) * Math.PI / 180; return `${(50 + len * Math.cos(a)).toFixed(1)} ${(50 + len * Math.sin(a)).toFixed(1)}`; };
  const clock = (hour, cls = "") => `<svg class="clock ${cls}" viewBox="-4 -12 108 120" role="img" aria-label="A clock showing ${NUM[hour]} o’clock">
    <path class="c-bell" d="M8 26C2 14 14 0 30 6z"/><path class="c-bell" d="M92 26c6-12-6-26-22-20z"/><path class="c-leg" d="M24 84l-9 16M76 84l9 16"/><path class="c-top" d="M50 9V-2M40-3h20"/>
    <circle class="c-face" cx="50" cy="50" r="40"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = tip((i + 1) * 30, 31).split(" "); return `<text class="c-num" x="${x}" y="${y}" dy=".35em">${i + 1}</text>`; }).join("")}
    <path class="c-min" d="M50 50L${tip(0, 24)}"/><path class="c-hour" d="M50 50L${tip(hour * 30, 16)}"/><circle class="c-pin" cx="50" cy="50" r="3.4"/></svg>`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="tt-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="tt-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  /* the right hour and two others, in an order that changes from round to round */
  const hourTrio = (h, k) => { const s = [h, ((h + 2) % 12) + 1, ((h + 6) % 12) + 1]; return [...s.slice(k % 3), ...s.slice(0, k % 3)]; };

  /* the signature: the class says the time the hands show; the teacher can set any other hour */
  function setclockSlides(P, ch) {
    const list = [7, 8, 3, 9, 12, 6], set = {};
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); set[k] = Number(v); P.redraw(2 * k); });
    P.add(ch, "words", "Set the clock", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, h = set[k] || list[k];
      return `<article class="pv-slide pv-setclock">${P.kicker(`Set the clock ${k + 1} / ${list.length}`, "Vặn đồng hồ")}
        <div class="tt-big-clock">${clock(h)}</div>
        <div class="pv-text"><p class="pv-call">What time is it?</p>${P.vi("Mấy giờ rồi?")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">It’s ${NUM[h]} o’clock.</p>${P.vi(`${SO[h]} giờ.`, "pv-vi pv-vi-big")}` : ""}
          <ul class="tt-pick is-nums" data-hold aria-label="Set another hour">${NUM.slice(1).map((_, i) => `<li class="${h === i + 1 ? "is-on" : ""}"${t(i + 1, `Set ${i + 1} o’clock`)}>${i + 1}</li>`).join("")}</ul></div></article>`;
    }, (f) => { const k = Math.floor(f / 2), h = set[k] || list[k]; return f % 2 ? `It’s ${NUM[h]} o’clock.` : "What time is it?"; });
  }

  /* what time does he or she…? three clocks, one is right */
  function whattimeSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const list = [[0, 0], [1, 1], [0, 2], [1, 3], [0, 4], [1, 5]].map((p) => rows.find((r) => r.pick.join() === p.join())).filter(Boolean);
    const pick = choosing(P, (k) => String(list[k].hour));
    P.add(ch, "check", "What time?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-whattime">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`What time? ${k + 1} / ${list.length}`, "Lúc mấy giờ?")}${P.chips(r.q)}${P.vi(r.qVi)}
          <p class="tt-note">It is ${NUM[r.hour]} o’clock. Tap the clock.</p>
          ${pick(k, open, hourTrio(r.hour, k).map((h) => [String(h), clock(h)]), "is-clocks")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div></article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : `${r.q} It is ${NUM[r.hour]} o’clock.`); });
  }

  /* the book's song: a chip lights up each time the class hears its word */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        <div class="pv-text">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="tt-note">Play the song from the book. Tap a word when the class hears it.</p>${P.vi("Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.")}
          <ul class="tt-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(w)}</li>`).join("")}</ul></div></article>`,
      () => S.title);
  }

  /* our chant, a line a step; then the sn, sm, st, sk words hide: tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(small|snake|smile|skips|stairs|snow|stops|star|sky|Snap|skates)\b/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="tt-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* a reading a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          ${p.hour ? clock(p.hour, "tt-mini") : ""}<p class="tt-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="tt-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* listening: hear one sentence, tap the clock */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => String(list[k].hour));
    P.add(ch, "check", "Listen for the time", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-hearing">
        ${P.pic(it.image)}
        <div class="pv-text">${P.kicker(`${S.title} ${k + 1} / ${list.length}`, S.titleVi)}
          <p class="pv-call">Listen. Which clock?</p>${P.vi("Nghe rồi chọn đồng hồ. Bấm S để nghe lại.")}
          ${pick(k, open, hourTrio(it.hour, k).map((h) => [String(h), clock(h)]), "is-clocks")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="tt-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about your day", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <div class="tt-head"><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="tt-note-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="tt-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="tt-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* science: the class guesses, then the thing goes into the water */
  function labSlides(P, ch) {
    const list = ch.L.test, guess = {};
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); guess[k] = v; show().next(); });
    P.add(ch, "check", "Float or sink?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [name, image, floats] = list[k], g = guess[k];
      return `<article class="pv-slide pv-lab">${P.kicker(`Try it ${k + 1} / ${list.length}`, "Thí nghiệm")}
        <div class="tt-tank${open ? (floats ? " does-float" : " does-sink") : ""}"><img src="${art(image)}" alt=""></div>
        <div class="pv-text"><p class="pv-ask">${P.esc(name)}</p><p class="pv-call">Does it float or sink?</p>${P.vi("Nó nổi hay chìm?")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">It ${floats ? "floats" : "sinks"}.</p>${P.vi(floats ? "Nó nổi." : "Nó chìm.", "pv-vi pv-vi-big")}${g ? `<p class="tt-note">${(g === "float") === floats ? "Good guess!" : "Surprise!"}</p>` : ""}`
            : `<ul class="tt-pick" data-hold>${["float", "sink"].map((w) => `<li${t(w)}>${w}</li>`).join("")}</ul>`}</div></article>`;
    }, (f) => { const [name, , floats] = list[Math.floor(f / 2)]; return f % 2 ? `It ${floats ? "floats" : "sinks"}.` : `${name}. Does it float or sink?`; });
  }

  /* the big review: fill the day, one hour at a time */
  function daySlides(P, ch) {
    const items = U.collect.items;
    const lines = items.map((w, k) => { const s = [w, items[(k + 3) % items.length], items[(k + 7) % items.length]].map((x) => x.line); return [...s.slice(k % 3), ...s.slice(0, k % 3)]; });
    const pick = choosing(P, (k) => items[k].line);
    P.add(ch, "check", "Fill the day", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-day">${P.kicker(`Fill the day ${k + 1} / ${items.length}`, "Lấp đầy một ngày")}
        <div class="tt-day-clock">${clock(w.hour)}</div>
        <figure class="tt-day-pic${open ? " is-open" : ""}"><img src="${w.image}" alt=""></figure>
        <div class="pv-text"><p class="pv-call">It’s ${NUM[w.hour]} o’clock ${w.when}.</p>${P.vi(open ? w.vi : "Bạn làm gì lúc này?")}
          ${pick(k, open, lines[k].map((s) => [s, P.esc(P.nice(s))]))}</div>
        <ol class="tt-strip" aria-label="The day so far">${items.map((x, i) => { const on = i < k || (i === k && open); return `<li class="${on ? "is-in" : ""}">${on ? `<img src="${x.image}" alt="">` : ""}<span>${x.hour}</span></li>`; }).join("")}</ol></article>`;
    }, (f) => { const w = items[Math.floor(f / 2)]; return f % 2 ? w.line : `It’s ${NUM[w.hour]} o’clock ${w.when}.`; });
  }

  window.PeaPresent.start({
    chapter: "Lesson", chapterVi: "Bài",
    big: "Goodnight review", bigVi: "Ôn lại cả một ngày",
    calm: true,
    immersive: true,
    tints: ["dawn", "morning", "noon", "sunset", "bus", "evening", "water"],
    bigTint: "night",
    teams: [["Team Sun", "Đội Mặt Trời"], ["Team Moon", "Đội Mặt Trăng"]],
    asks: { 1: ["What do you do?", "Bạn làm gì?"], 2: ["What does she do?", "Bạn ấy làm gì?"], 3: ["When is it?", "Lúc nào vậy?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["What is it?", "Đó là gì?"], 6: ["What’s this?", "Đây là gì?"], 7: ["What’s this?", "Đây là gì?"] },
    covers: {
      1: { image: art("cover-1"), title: "Shh! Why is Dad asleep?", titleVi: "Suỵt! Sao bố lại ngủ?", at: "78% 40%" },
      2: { image: art("cover-2"), title: "Ring! What time is it?", titleVi: "Reng! Mấy giờ rồi?", at: "78% 40%" },
      3: { image: art("cover-3"), title: "Sun up, moon up!", titleVi: "Mặt trời lên, rồi trăng lên!", at: "78% 40%" },
      4: { image: art("cover-4"), title: "A snake on skates?", titleVi: "Rắn mà đi giày trượt?", at: "78% 40%" },
      5: { image: art("cover-5"), title: "Run, Sadie! The bus!", titleVi: "Chạy đi Sadie! Xe buýt kìa!", at: "78% 40%" },
      6: { image: art("cover-6"), title: "Who works while we sleep?", titleVi: "Ai làm việc khi mình ngủ?", at: "78% 40%" },
      7: { image: art("cover-7"), title: "Splash! Up or down?", titleVi: "Tõm! Nổi hay chìm?", at: "78% 40%" },
      big: { image: art("cover-big"), title: "One whole day!", titleVi: "Trọn một ngày!", at: "78% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { setclock: ["Set the clock", "Vặn đồng hồ"], whattime: ["What time?", "Lúc mấy giờ?"], song: ["Song", "Bài hát"], chant: ["Chant", "Bài vè"],
        reading: ["Reading", "Bài đọc"], listening: ["Listening", "Bài nghe"], writing: ["Writing", "Bài viết"], lab: ["Float or sink?", "Nổi hay chìm?"], day: ["Fill the day", "Lấp đầy một ngày"] },
      words: ["chant"],
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can say six things I do in a day.", "Em nói được sáu việc trong ngày."], ["I can ask Can we …? and say why not.", "Em xin phép được và nói được lý do không được."]],
      2: [["I can ask and say what time it is.", "Em hỏi và trả lời được mấy giờ rồi."], ["I can say He gets up at … and She goes to bed at …", "Em nói được He gets up at … và She goes to bed at …"]],
      3: [["I can say in the morning, in the afternoon, in the evening, at night.", "Em nói được sáng, chiều, tối, đêm."], ["I can ask What do you do in the morning?", "Em hỏi được buổi sáng bạn làm gì."]],
      4: [["I can hear and say sm, sn, st, sk.", "Em nghe và đọc được sm, sn, st, sk."]],
      5: [["I can read about Sadie’s day.", "Em đọc được bài về một ngày của Sadie."], ["I can say how I go to school.", "Em nói được mình đi học bằng gì."]],
      6: [["I can hear a time and find the clock.", "Em nghe giờ và chỉ đúng đồng hồ."], ["I can ask with What, When and Where.", "Em hỏi được bằng What, When, Where."]],
      7: [["I can say what floats and what sinks.", "Em nói được vật nào nổi, vật nào chìm."]],
    },
    review: {
      title: ["The whole day, done!", "Trọn một ngày rồi!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Before bed: I can …", "Trước khi ngủ: em làm được …"],
      done: ["Goodnight, clever class!", "Chúc ngủ ngon, cả lớp giỏi lắm!"],
      doneImage: art("owl"),
    },
    kinds: {
      setclock(P, ch) { setclockSlides(P, ch); },
      whattime(P, ch) { whattimeSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      lab(P, ch) { labSlides(P, ch); },
      day(P, ch) { daySlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:act", "story", "structure", "grammar", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "setclock", "board", "structure", "grammar", "whattime", "teams", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "structure", "grammar:table", "order", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "odd", "words-b", "structure", "grammar:quick", "spin", "lesson-review"],
      6: ["cover", "intro", "words:zoom", "listening", "structure", "grammar", "missing", "writing", "lesson-review"],
      7: ["cover", "intro", "words:reveal", "reading", "lab", "structure", "grammar:table", "match", "lesson-review"],
      big: ["cover", "review-map", "review", "day", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "flip", gram: "flip" }, 4: { word: "plain" }, 5: { word: "stack" }, 7: { word: "flip" } },
    end: "Goodnight! The day is full.", endVi: "Chúc ngủ ngon! Một ngày đã đầy.",
    home: "Tick-Tock Day",
  });
})();
