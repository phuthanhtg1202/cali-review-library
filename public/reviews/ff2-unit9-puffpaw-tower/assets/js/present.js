/* Puffpaw Tower, Family and Friends 2 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one floor of the tower and runs its own way:
   1 Floor by floor        words out of a close-up, all on one board, the story, the structure, match, mystery boxes
   2 Where does she work?  act the jobs out, the grammar, ride the lift (press a floor, the doors open), ask a friend, the wheel
   3 Places to go          hear it first, the book's song, "Where are we?", the grammar as a table, a flash game
   4 The magic e           spell it, press the magic e, the chant (tap a gap to bring the word back), guess the word
   5 She works at a zoo!   words out of the blur, the reading, tap the word that is not true, odd one out, what's missing
   6 Ben at the zoo        the words, listening, put in the commas, write about your family, two teams
   Rooftop                 every floor on one slide, one review each, take eleven workers to their floors, mixed
                            questions, then every can-do line gets its tick
   Every game answers to a tap; a wrong answer goes grey and the class tries again. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="pt-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="pt-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const trio = (right, others, k) => { const s = [right, others[k % others.length], others[(k + 1) % others.length]]; return [...s.slice(k % 3), ...s.slice(0, k % 3)]; };
  const car = (image, open, fresh = false) => `<div class="pt-car"><img src="${image}" alt="">
    <span class="pt-door l${open ? (fresh ? " is-opening" : " is-open") : ""}" aria-hidden="true"></span><span class="pt-door r${open ? (fresh ? " is-opening" : " is-open") : ""}" aria-hidden="true"></span></div>`;

  /* the signature: who is it, which floor? A wrong floor opens too, so the class can say No, she doesn't */
  function liftSlides(P, ch) {
    const B = ch.L.builder, workers = B.pickers[0].options, places = B.pickers[1].options;
    const order = [3, 0, 5, 1, 4, 2], floors = [4, 2, 0, 5, 1, 3], at = {};
    const rowOf = (i, j) => B.rows.find((r) => r.pick[0] === i && r.pick[1] === j);
    const t = P.tap((v) => {
      const k = Math.floor(show().pos.f / 2), j = Number(v);
      at[k] = j;
      if (j === order[k]) show().next(); else P.redraw(2 * k);
    });
    P.add(ch, "check", "Ride the lift", order.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), done = ctx.f % 2 === 1, i = order[k], yes = rowOf(i, i);
      const tried = at[k] != null && at[k] !== i, j = done ? i : tried ? at[k] : null, r = j == null ? null : rowOf(i, j);
      const pro = yes.a.includes("she") ? "she" : "he";
      return `<article class="pv-slide pt-lift">
        <div class="pt-who"><img src="${yes.who}" alt=""><p class="pt-name">${P.esc(workers[i].label)}</p></div>
        ${car(j == null ? places[floors[0]].image : places[j].image, j != null, done ? ctx.fresh : tried)}
        <div class="pv-text">${P.kicker(`The lift ${k + 1} / ${order.length}`, "Đi thang máy")}
          <p class="pv-call">Where does ${pro} work?</p>${P.vi(pro === "she" ? "Cô ấy làm việc ở đâu?" : "Chú ấy làm việc ở đâu?")}
          ${r && !done ? `<div class="pt-no">${P.chips(r.q)}<p class="pt-say">No, ${pro} doesn’t.</p></div>` : ""}
          ${done ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="pt-say">${pro === "she" ? "She" : "He"} works in ${P.esc(article(places[i].label))}.</p>${P.vi(`${pro === "she" ? "Cô ấy" : "Chú ấy"} làm ở đó.`)}</div>` : ""}
          <ul class="pt-pick is-floors" data-hold aria-label="Press a floor">${floors.map((f, n) => `<li class="${done ? (f === i ? "is-right" : "is-dim") : at[k] === f ? "is-miss" : ""}"${done ? "" : t(f, `Floor ${n + 1}: ${places[f].label}`)}><b>${n + 1}</b><span>${P.esc(places[f].label)}</span></li>`).join("")}</ul></div></article>`;
    }, (f) => { const k = Math.floor(f / 2), i = order[k], y = rowOf(i, i), pro = y.a.includes("she") ? "she" : "he"; return f % 2 ? `${pro === "she" ? "She" : "He"} works in ${article(places[i].label)}.` : `${workers[i].label}. Where does ${pro} work?`; });
  }
  const article = (place) => `${/^[aeiou]/i.test(place) ? "an" : "a"} ${place}`;

  /* lesson 3: a clue, three places, "We're at the …" */
  function tripSlides(P, ch) {
    const W = ch.L.words;
    const CLUES = [["station", "We see the trains.", "Chúng mình thấy tàu hỏa."], ["zoo", "We see the animals.", "Chúng mình thấy thú."], ["supermarket", "We buy food.", "Chúng mình mua đồ ăn."],
      ["bank", "People keep money here.", "Người ta gửi tiền ở đây."], ["garage", "He fixes cars here.", "Chú ấy sửa xe ở đây."], ["park", "We play and run.", "Chúng mình chơi và chạy."]];
    const list = [2, 0, 4, 1, 5, 3].map((i) => CLUES[i]);
    const names = list.map((c) => c[0]);
    const imageOf = (name) => W.find((w) => w.word === name).image;
    const pick = choosing(P, (k) => names[k]);
    P.add(ch, "check", "Where are we?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [name, clue, viClue] = list[k];
      return `<article class="pv-slide pt-trip">${P.kicker(`Where are we? ${k + 1} / ${list.length}`, "Mình đang ở đâu?")}
        <p class="pv-call">${P.esc(clue)}</p>${P.vi(viClue)}
        ${pick(k, open, trio(name, names.filter((n) => n !== name), k).map((n) => [n, `<img src="${imageOf(n)}" alt=""><span>${open ? P.esc(n) : "?"}</span>`]), "is-pics")}
        ${open ? `<p class="pt-say${ctx.fresh ? " is-new" : ""}">We’re at the ${name}!</p>` : ""}</article>`;
    }, (f) => { const [name, clue] = list[Math.floor(f / 2)]; return f % 2 ? `We're at the ${name}!` : `${clue} Where are we?`; });
  }

  /* the book's song: a chip lights up each time the class hears its word */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pt-song">
        <div class="pv-text">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="pt-note">Play the song from the book. Tap a word when the class hears it.</p>${P.vi("Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.")}
          <ul class="pt-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(w)}</li>`).join("")}</ul></div></article>`,
      () => S.title);
  }

  /* lesson 4: press the magic e and the word comes alive */
  function magicSlides(P, ch) {
    const list = ch.L.words;
    const t = P.tap(() => show().next());
    P.add(ch, "words", "The magic e", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], letters = [...w.word.slice(0, -1)];
      return `<article class="pv-slide pt-magic">
        <figure class="pt-magic-pic${open ? " is-open" : ""}"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Magic e ${k + 1} / ${list.length}`, "Chữ e phép thuật")}
          <p class="pt-letters">${letters.map((c) => `<span class="${c === "a" ? "is-a" : ""}">${c}</span>`).join("")}<span class="is-e${open ? (ctx.fresh ? " is-in" : "") : " is-gap"}">${open ? "e" : "?"}</span></p>
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${P.esc(w.word)}</p>${P.vi(w.vi, "pv-vi pv-vi-big")}<p class="pt-note">The e is quiet. The a says its name.</p>`
            : `<p class="pv-call">Read it. Then press the magic e.</p>${P.vi("Đoán từ, rồi bấm chữ e phép thuật.")}<ul class="pt-pick" data-hold><li class="is-magic"${t("e", "Press the magic e")}>+ e</li></ul>`}</div></article>`;
    }, (f) => (f % 2 ? list[Math.floor(f / 2)].word : ""));
  }

  /* our chant, a line a step; then the magic-e words hide: tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(plane|lake|gate|face|cake|game)\b/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pt-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="pt-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* a reading a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pt-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="pt-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pt-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="pt-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* one word in each sentence is not what the text says: tap it */
  function falsewordSlides(P, ch) {
    const list = [["Molly works at the bank.", "bank", "zoo", "reading-1"], ["Her favorite animals are the monkeys.", "monkeys", "elephants", "reading-3"],
      ["She starts work at nine o’clock.", "nine", "seven", "reading-4"], ["Lions and tigers eat vegetables.", "vegetables", "meat", "reading-5"], ["Molly is always sad.", "sad", "happy", "reading-6"]];
    const bare = (w) => w.replace(/[.!?]/g, "");
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === list[k][1]) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Which word is wrong?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [text, wrong, right, image] = list[k];
      return `<article class="pv-slide pt-false">
        ${P.pic(art(image))}
        <div class="pv-text">${P.kicker(`Check the text ${k + 1} / ${list.length}`, "Tìm từ sai")}
          <p class="pv-call">One word is wrong. Which one?</p>${P.vi("Có một từ sai. Từ nào?")}
          <p class="pt-words" data-hold>${text.split(" ").map((word) => {
            const b = bare(word), isWrong = b === wrong;
            if (open && isWrong) return `<span class="pt-word is-out"><s>${P.esc(wrong)}</s><b>${P.esc(right + word.slice(b.length))}</b></span>`;
            const miss = M.of(k).has(b);
            return `<span class="pt-word${miss ? " is-miss" : ""}"${open || miss ? "" : t(b)}>${P.esc(P.nice(word))}</span>`;
          }).join(" ")}</p></div></article>`;
    }, (f) => { const [text, wrong, right] = list[Math.floor(f / 2)]; return f % 2 ? text.replace(wrong, right) : text; });
  }

  /* listening: hear it, then tap the answer */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => list[k].answer);
    P.add(ch, "check", "Listen to Ben", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pt-hearing">
        ${P.pic(it.image)}
        <div class="pv-text">${P.kicker(`${S.title} ${k + 1} / ${list.length}`, S.titleVi)}
          <p class="pv-call">${P.esc(P.nice(it.ask))}</p>${P.vi(it.askVi)}
          <p class="pt-note">Listen first. Press S to hear it again.</p>
          ${pick(k, open, it.options.map((o) => [o, P.esc(P.nice(o))]), "is-long")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="pt-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }

  /* commas: tap a space to change it, until the list reads right */
  function commaSlides(P, ch) {
    const list = ch.L.commas, GAPS = ["", ",", ", and", "and"], at = list.map(() => []);
    const ok = (k) => list[k].things.slice(1).every((_, j) => { const n = list[k].things.length, v = at[k][j] || 0; return j === n - 2 ? v >= 2 : v === 1; });
    const full = (c) => `${c.start} ${c.things.slice(0, -1).join(", ")}, and ${c.things[c.things.length - 1]}.`;
    const t = P.tap((key) => { const [k, j] = key.split("|").map(Number); at[k][j] = ((at[k][j] || 0) + 1) % GAPS.length; if (ok(k)) show().next(); else P.redraw(2 * k); });
    P.add(ch, "check", "Put in the commas", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = list[k];
      return `<article class="pv-slide pt-commas">${P.kicker(`Commas ${k + 1} / ${list.length}`, "Dấu phẩy")}
        <p class="pv-call">Where do the commas and “and” go?</p>${P.vi("Dấu phẩy và and đặt ở đâu? Chạm vào ô trống để đổi.")}
        ${open ? `<p class="pt-full${ctx.fresh ? " is-new" : ""}">${P.esc(full(c))}</p>${P.vi(c.vi, "pv-vi pv-vi-big")}`
          : `<p class="pt-line" data-hold><span>${P.esc(c.start)}</span> ${c.things.map((x, j) => `<span class="pt-thing">${P.esc(x)}</span>${j < c.things.length - 1 ? `<span class="pt-gap"${t(`${k}|${j}`, "Change this space")}>${P.esc(GAPS[at[k][j] || 0]) || "&nbsp;"}</span>` : ""}`).join("")}<span>.</span></p>`}</article>`;
    }, (f) => (f % 2 ? full(list[Math.floor(f / 2)]) : ""));
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about your family", 2, (ctx) => `<article class="pv-slide pt-writing">${P.kicker(W.title, W.titleVi)}
        <div><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="pt-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="pt-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="pt-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* the big review: take everyone to work, one floor at a time, until every window is lit */
  function towerSlides(P, ch) {
    const items = U.collect.items, places = items.map((x) => x.place);
    const pick = choosing(P, (k) => items[k].place);
    P.add(ch, "check", "Take everyone to work", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k], pro = w.p === "she" ? "she" : "he";
      return `<article class="pv-slide pt-tower">
        <ol class="pt-stack" aria-label="The tower so far">${items.map((x, i) => ({ x, i })).reverse().map(({ x, i }) => { const on = i < k || (i === k && open); return `<li class="${on ? "is-on" : ""}${i === k ? " is-now" : ""}"><span>${i + 1}</span><img src="${x.placeImage}" alt=""></li>`; }).join("")}</ol>
        <div class="pt-who"><img src="${w.image}" alt=""><p class="pt-name">${P.esc(w.word)}</p><p class="pt-job">${pro === "she" ? "She’s" : "He’s"} a ${P.esc(w.job)}.</p></div>
        <div class="pv-text">${P.kicker(`Floor ${k + 1} / ${items.length}`, "Đưa đúng người đến đúng tầng")}
          <p class="pv-call">Where does ${pro} work?</p>${P.vi(pro === "she" ? "Cô ấy làm việc ở đâu?" : "Chú ấy làm việc ở đâu?")}
          ${pick(k, open, trio(w.place, places.filter((x) => x !== w.place), k).map((x) => [x, P.esc(x)]), "is-long")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="pt-say">${P.esc(w.line)}</p>${P.vi(w.lineVi)}</div>` : ""}</div></article>`;
    }, (f) => { const w = items[Math.floor(f / 2)]; return f % 2 ? w.line : `${w.word}. Where does ${w.p === "she" ? "she" : "he"} work?`; });
  }

  window.PeaPresent.start({
    chapter: "Floor", chapterVi: "Tầng",
    big: "Rooftop review", bigVi: "Ôn lại cả tòa nhà",
    calm: true,
    immersive: true,
    tints: ["brick", "teal", "blue", "brass", "green", "plum"],
    bigTint: "night",
    teams: [["Team Lift", "Đội Thang Máy"], ["Team Stairs", "Đội Cầu Thang"]],
    asks: { 1: ["What place is it?", "Đây là nơi nào?"], 2: ["What’s the job?", "Nghề gì đây?"], 3: ["Where is it?", "Đây là đâu?"],
      4: ["What’s this?", "Đây là gì?"], 5: ["What is it?", "Đó là gì?"], 6: ["What’s this?", "Đây là gì?"] },
    covers: {
      1: { image: art("cover-1"), title: "Ding! Which floor?", titleVi: "Đinh! Tầng mấy đây?", at: "78% 40%" },
      2: { image: art("cover-2"), title: "Where does she work?", titleVi: "Cô ấy làm việc ở đâu?", at: "78% 40%" },
      3: { image: art("cover-3"), title: "All aboard! Where to?", titleVi: "Lên xe nào! Đi đâu đây?", at: "78% 40%" },
      4: { image: art("cover-4"), title: "The e that says nothing!", titleVi: "Chữ e không nói gì!", at: "78% 40%" },
      5: { image: art("cover-5"), title: "Breakfast for lions!", titleVi: "Bữa sáng cho sư tử!", at: "78% 40%" },
      6: { image: art("cover-6"), title: "Count the monkeys!", titleVi: "Đếm khỉ nào!", at: "78% 40%" },
      big: { image: art("cover-big"), title: "Everybody to work!", titleVi: "Cả nhà đi làm thôi!", at: "78% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { lift: ["Ride the lift", "Đi thang máy"], trip: ["Where are we?", "Mình ở đâu?"], song: ["Song", "Bài hát"], magic: ["The magic e", "Chữ e phép thuật"], chant: ["Chant", "Bài vè"],
        reading: ["Reading", "Bài đọc"], falseword: ["Check the text", "Tìm từ sai"], listening: ["Listening", "Bài nghe"], commas: ["Commas", "Dấu phẩy"], writing: ["Writing", "Bài viết"], tower: ["Take them to work", "Đưa đi làm"] },
      words: ["magic", "chant"],
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can name six places.", "Em gọi tên được sáu nơi."], ["I can say where my family works.", "Em nói được người nhà làm ở đâu."]],
      2: [["I can ask Where does she work?", "Em hỏi được cô ấy làm ở đâu."], ["I can answer Yes, he does. or No, he doesn’t.", "Em trả lời được Yes, he does hoặc No, he doesn’t."]],
      3: [["I can name the places we go to.", "Em gọi tên được những nơi mình đến."], ["I can say Let’s go to the park!", "Em rủ bạn đi chơi được."]],
      4: [["I can read a and a_e.", "Em đọc được a và a_e."]],
      5: [["I can read about a zookeeper.", "Em đọc được bài về người chăm sóc thú."], ["I can say what lions and giraffes eat.", "Em nói được sư tử và hươu ăn gì."]],
      6: [["I can ask and say how many.", "Em hỏi và nói được số lượng."], ["I can use commas and and.", "Em dùng được dấu phẩy và and."]],
    },
    review: {
      title: ["The whole tower!", "Cả tòa nhà rồi!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["At the top: I can …", "Lên đến đỉnh: em làm được …"],
      done: ["Great work, everyone!", "Cả lớp làm tốt lắm!"],
      doneImage: art("biscuit"),
    },
    kinds: {
      lift(P, ch) { liftSlides(P, ch); },
      trip(P, ch) { tripSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      magic(P, ch) { magicSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      falseword(P, ch) { falsewordSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      commas(P, ch) { commaSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      tower(P, ch) { towerSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:zoom", "board", "story", "structure", "grammar:quick", "match", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "lift", "chat", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "trip", "structure", "grammar:table", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "magic", "chant", "structure", "grammar", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "reading", "falseword", "structure", "grammar:quick", "odd", "missing", "lesson-review"],
      6: ["cover", "intro", "words", "listening", "structure", "grammar:table", "commas", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "tower", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "stack" }, 1: { word: "flip" }, 2: { word: "plain" }, 3: { word: "stack", gram: "flip" }, 5: { word: "flip" } },
    end: "Great work! Every floor is lit.", endVi: "Giỏi lắm! Tầng nào cũng sáng đèn.",
    home: "Puffpaw Tower",
  });
})();
