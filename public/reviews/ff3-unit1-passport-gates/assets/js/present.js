/* Passport Gates, Family and Friends 3 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a gate, and each gate boards its class in its own way.
   1 Countries        the story first, the eight flags one by one, "Where is this flight from?" board, odd one out, spin
   2 I’m, he’s        pronouns acted out, structure, grammar as a pattern table, ask and answer, mystery boxes
   3 Friends and age  who is who (profiles), the words, structure, grammar, the song line by line, what’s missing
   4 Phonics          hear the word first, grammar block by block, the chant, guess the word, a flash game
   5 Seasons          words in close-up, structure, the reading part by part, put it in order, yes or no, peek
   6 About me         words from a blur, structure, listen and choose, capital letters, my own sentences, match
   Passport control   the review map, one review slide per gate, the flight board, spin, two teams, questions, I can
   Each gate opens on a full-screen picture and today's flight plan, and closes on its own words and lines.
   Every icon is a picture in assets/img/ (ART-PROMPTS.md has its prompt); the slides draw none. */
(() => {
  const U = window.PEA_UNIT;
  const L = (id) => U.lessons.find((x) => x.id === String(id));
  const ico = (name) => `<img class="pv-ico" src="assets/img/icon-${name}.webp" alt="">`;
  const art = (name) => `assets/img/${name}.webp`;
  const flight = (n) => `FM ${String(100 + n * 7)}`;
  const dot = (s) => (s.endsWith(".") ? s : `${s}.`); /* "the U.S.A." already ends with a full stop */

  /* ---- the unit's own slide: the arrivals board. Which country is this flight from? ---- */
  function airport(P, ch) {
    const all = L(1).words;
    const list = P.shuffle(all).slice(0, 4);
    P.add(ch, "check", "Arrivals board", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-board-air">${P.pic(w.image)}
        <div class="pv-text">${P.kicker(`Arrivals ${k + 1} / ${list.length}`, "Bảng đến")}
          <ul class="pv-air">${list.slice(0, k + 1).map((x, i) => `<li class="${i === k && !open ? "is-now" : ""}"><span>${flight(i + 1)}</span><span>${i < k || open ? P.esc(P.nice(x.word)) : "?"}</span><span>Landed</span></li>`).join("")}</ul>
          <p class="pv-ask">Where are they from?</p>${P.vi("Họ đến từ đâu?")}
          ${open ? `<p class="pv-verdict is-yes"><span>${P.ICON.check}</span>${P.esc(dot(`They’re from ${P.nice(w.word)}`))}</p>` : ""}</div></article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? dot(`They’re from ${w.say || w.word}`) : "Where are they from?"; });
  }

  /* ---- who is who: two questions a child ---- */
  function profiles(P, ch) {
    const list = P.shuffle(L(3).profiles).slice(0, 4);
    P.add(ch, "words", "Who is who?", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, p = list[k], who = p.she ? "she" : "he", Who = p.she ? "She" : "He";
      return `<article class="pv-slide pv-profile">${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`Who is who? ${k + 1} / ${list.length}`, "Ai là ai?")}
          <p class="pv-big">${P.esc(p.name)}</p>
          <p class="pv-ask">How old is ${who}?</p>${s >= 1 ? `<p class="pv-example">${Who}’s ${p.age}.</p>` : ""}
          <p class="pv-ask">Where is ${who} from?</p>${s >= 2 ? `<p class="pv-example">${dot(`${Who}’s from ${p.country}`)}</p>` : ""}</div></article>`;
    }, (f) => { const p = list[Math.floor(f / 3)], who = p.she ? "she" : "he", Who = p.she ? "She" : "He";
      return [`${p.name}. How old is ${who}?`, `${Who}’s ${p.age}. Where is ${who} from?`, dot(`${Who}’s from ${p.country}`)][f % 3]; });
  }

  /* ---- song and chant: the title, one line a slide, then all of it ---- */
  function sing(P, ch, key, title, titleVi) {
    const S = ch.L[key];
    if (!S) return;
    P.add(ch, "story", `${title}: before`, 1, () => `<article class="pv-slide pv-sing">${P.pic(S.image)}<div class="pv-text">${P.kicker(title, titleVi)}
      <p class="pv-big">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
      ${S.listenFor ? `<p class="pv-ask">Listen for: ${S.listenFor.join(", ")}</p>${P.vi("Nghe xem các từ này xuất hiện khi nào.")}` : `<p class="pv-ask">Clap when you hear the start sound!</p>${P.vi("Vỗ tay khi nghe âm đầu.")}`}
      <p class="pv-small">${P.esc(S.note)}</p></div></article>`, () => S.title);
    S.lines.forEach(([en, v], i) => P.add(ch, "story", `${title} ${i + 1}`, 1, () => `<article class="pv-slide pv-sing">${P.pic(S.image)}<div class="pv-text">${P.kicker(`Line ${i + 1} / ${S.lines.length}`, "Câu")}
      <p class="pv-big pv-long">${P.esc(P.nice(en))}</p>${P.vi(v, "pv-vi pv-vi-big")}
      ${S.actions ? `<p class="pv-ask">${P.esc(S.actions[[0, 1, 3, 1, 2, 4][i] || 0][0])}</p>` : ""}</div></article>`, () => en));
    P.add(ch, "story", `${title}: all`, 1, () => `<article class="pv-slide pv-all">
      <div class="pv-text">${P.kicker("All together", "Cả lớp cùng đọc")}<ol class="pv-sheet">${S.lines.map(([en]) => `<li>${P.esc(P.nice(en))}</li>`).join("")}</ol></div></article>`, () => S.lines.map((l) => l[0]).join(" "));
  }

  /* ---- the reading: one part a slide, then put it back in order ---- */
  function reading(P, ch) {
    const R = ch.L.reading;
    if (!R) return;
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-all"><div class="pv-text">${P.kicker("Before you read", "Trước khi đọc")}
      <p class="pv-ask">Look at the pictures. What can the bear do in each season?</p>${P.vi("Nhìn tranh. Trong mỗi mùa chú gấu làm gì?")}
      <ul class="pv-thumbrow">${R.paras.map((p) => `<li><img src="${p.image}" alt=""></li>`).join("")}</ul></div></article>`, () => "Look at the pictures.");
    R.paras.forEach((p, i) => P.add(ch, "story", `Part ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">${P.pic(p.image)}
      <div class="pv-text">${P.kicker(`${R.title}, part ${i + 1}`, "Bài đọc")}<p class="pv-big pv-long">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, `<p class="pv-vi pv-vi-big" lang="vi">${P.esc(p.vi)}</p>`)}</div></article>`, () => p.en));
    const order = P.shuffle(R.paras.map((_, i) => i));
    P.add(ch, "check", "Put the story in order", R.paras.length + 1, (ctx) => `<article class="pv-slide pv-sort"><div class="pv-text">${P.kicker("Put it in order", "Sắp xếp truyện")}
      <p class="pv-ask">${ctx.f === 0 ? "Which part comes first?" : ctx.f >= R.paras.length ? "Well done!" : "What comes next?"}</p>
      <ul class="pv-thumbrow">${order.map((i) => `<li class="${i < ctx.f ? "is-placed" : ""}"><img src="${R.paras[i].image}" alt="">${i < ctx.f ? `<b>${i + 1}</b>` : ""}</li>`).join("")}</ul>
      <ol class="pv-sheet">${R.paras.slice(0, ctx.f).map((p) => `<li>${P.esc(p.order)}</li>`).join("")}</ol></div></article>`, (f) => (f ? R.paras[f - 1].order : "Which part comes first?"));
  }

  /* ---- listening: hear it first, then choose ---- */
  function listening(P, ch) {
    const N = ch.L.listening;
    if (!N) return;
    P.add(ch, "story", "Listen to Katie", 1, () => `<article class="pv-slide pv-sing">${P.pic(N.image)}<div class="pv-text">${P.kicker("Listening", "Luyện nghe")}
      <p class="pv-big">Listen!</p>${P.vi("Nghe nhé. Chưa nhìn đáp án.", "pv-vi pv-vi-big")}
      <p class="pv-ask">How old is Katie? Where is she from?</p><p class="pv-small">${P.esc(N.source)} Press S to hear it again.</p></div></article>`, () => N.text);
    N.rounds.forEach((r, i) => P.add(ch, "check", r.q, 2, (ctx) => `<article class="pv-slide pv-listen-q"><div class="pv-text">${P.kicker(`Listen and check ${i + 1} / ${N.rounds.length}`, "Nghe và chọn")}
      <p class="pv-ask">${P.esc(r.q)}</p>${P.vi(r.qVi)}
      <ul class="pv-picks">${r.options.map((o) => `<li class="${ctx.f && o.label === r.answer ? "is-right" : ""}"><button type="button" data-pick="${o.label === r.answer ? 1 : 0}"><img src="${o.image}" alt=""><span>${P.esc(o.label)}</span></button></li>`).join("")}</ul>
      ${ctx.f ? `<p class="pv-verdict is-yes"><span>${P.ICON.check}</span>${P.esc(r.answer)}</p>` : ""}</div></article>`, (f) => (f ? r.answer : r.q)));
  }

  /* ---- capital letters: each sentence starts in small letters ---- */
  function capitals(P, ch) {
    const W = ch.L.writing;
    if (!W) return;
    W.capitals.forEach((s, i) => P.add(ch, "grammar", `Capital letters ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-all"><div class="pv-text">${P.kicker(`Capital letters ${i + 1} / ${W.capitals.length}`, "Viết hoa")}
      <p class="pv-ask">Which letters need to be big?</p>${P.vi("Chữ nào cần viết hoa?")}
      <p class="pv-big pv-long">${P.esc(P.nice(ctx.f ? s : s.toLowerCase()))}</p></div></article>`, () => s));
  }
  function aboutme(P, ch) {
    const W = ch.L.writing;
    if (!W) return;
    P.add(ch, "grammar", "About me", W.frame.length + 1, (ctx) => `<article class="pv-slide pv-sing">${P.pic(W.image)}<div class="pv-text">${P.kicker("Write about you", "Viết về em")}
      ${W.frame.map(([start, key], i) => `<p class="pv-example">${i < ctx.f ? `<b>${P.esc(P.nice(start))}</b>` : P.esc(P.nice(start))} ________${key === "age" ? " years old" : ""}.</p>`).join("")}
      <p class="pv-ask">${ctx.f === 0 ? "Say your sentences." : ""}</p></div></article>`, () => "I’m. I’m years old. I’m from. My favorite season is.");
  }

  /* wrong answers go grey, the right one is ringed: the class can try again */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (b) b.parentElement.classList.add(b.dataset.pick === "1" ? "is-right" : "is-out");
  });

  window.PeaPresent.start({
    chapter: "Gate", chapterVi: "Cổng",
    big: "Passport control", bigVi: "Ôn tập cả bài",
    calm: true,
    immersive: true,
    icons: Object.fromEntries(["cross", "check", "star", "ear", "hand", "box", "words", "story", "grammar", "song", "reading", "listen",
      "writing", "goals", "play", "passage", "close", "bar", "up"].map((n) => [n, ico(n)])),
    tints: ["sky", "red", "mint", "sun", "leaf", "plum"],
    bigTint: "night",
    asks: {
      1: ["Which country is this?", "Đây là nước nào?"],
      2: ["Which word is it?", "Đó là từ nào?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s the word?", "Từ này là gì?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
    },
    teams: [["Pilots", "Đội Phi Công"], ["Travelers", "Đội Du Khách"]],
    kinds: {
      airport(P, ch) { airport(P, ch); },
      profiles(P, ch) { profiles(P, ch); },
      song(P, ch) { sing(P, ch, "song", "The song", "Bài hát"); },
      chant(P, ch) { sing(P, ch, "chant", "The chant", "Đồng dao"); },
      reading(P, ch) { reading(P, ch); },
      listening(P, ch) { listening(P, ch); },
      capitals(P, ch) { capitals(P, ch); },
      aboutme(P, ch) { aboutme(P, ch); },
    },
    /* each gate opens on a full-screen picture, shows today's plan, and closes on its own words and lines */
    covers: {
      1: { image: art("cover-1"), title: "Who is coming off that plane?", titleVi: "Ai đang xuống máy bay vậy?", at: "60% 40%" },
      2: { image: art("cover-2"), title: "I, he, she, they … who is it?", titleVi: "I, he, she, they … là ai nhỉ?", at: "60% 40%" },
      3: { image: art("cover-3"), title: "How old is your new friend?", titleVi: "Bạn mới của em mấy tuổi?", at: "60% 40%" },
      4: { image: art("cover-4"), title: "Crayon! Spoon! Snake!", titleVi: "Đọc liền hai chữ cái nào!", at: "60% 40%" },
      5: { image: art("cover-5"), title: "Why is Bruno so sleepy?", titleVi: "Sao Bruno buồn ngủ thế?", at: "60% 40%" },
      6: { image: art("cover-6"), title: "Tell the world about you!", titleVi: "Kể cho cả thế giới nghe về em!", at: "60% 40%" },
      big: { image: art("cover-big"), title: "Ready for the last flight?", titleVi: "Sẵn sàng cho chuyến cuối chưa?", at: "60% 40%" },
    },
    intro: {
      title: ["Today’s flight plan", "Hôm nay mình học gì"],
      names: { airport: ["Arrivals board", "Bảng đến"], profiles: ["Who is who?", "Ai là ai?"], aboutme: ["About me", "Về bản thân"] },
      book: { song: "song", chant: "chant", reading: "reading", listening: "listen", capitals: "writing" },
    },
    goals: {
      1: [["I can name eight countries.", "Em gọi tên được tám nước."], ["I can say Where are you from? I’m from …", "Em hỏi và trả lời được Bạn đến từ đâu."]],
      2: [["I can say I’m, you’re, he’s, she’s, it’s, we’re and they’re.", "Em nói được dạng ngắn của be."]],
      3: [["I can ask and say how old someone is.", "Em hỏi và nói được tuổi."], ["I can say Where is she from?", "Em hỏi được Cô ấy đến từ đâu."]],
      4: [["I can read words with cr, br, sp, sn, dr and pl.", "Em đọc được từ có âm ghép."]],
      5: [["I can name the four seasons and read about a bear.", "Em gọi tên bốn mùa và đọc được truyện chú gấu."]],
      6: [["I can listen and talk about myself.", "Em nghe và nói được về bản thân."], ["I can use capital letters.", "Em viết hoa đúng chỗ."]],
    },
    review: {
      title: ["Your passport is full!", "Hộ chiếu đầy con dấu!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Before you land: I can …", "Trước khi hạ cánh: em làm được …"],
      done: ["World traveler!", "Du khách vòng quanh thế giới!"],
      doneImage: art("takeoff"),
    },
    flow: {
      1: ["cover", "intro", "story", "words:reveal", "airport", "structure", "grammar:quick", "odd", "spin", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar:table", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "profiles", "words-a", "find-a", "words-b:spell", "structure", "grammar", "song", "order", "missing", "lesson-review"],
      4: ["cover", "intro", "words:listen", "structure", "grammar", "chant", "guess", "flash", "lesson-review"],
      5: ["cover", "intro", "words:zoom", "structure", "grammar", "reading", "yesno", "peek", "lesson-review"],
      6: ["cover", "intro", "words:reveal", "structure", "grammar:quick", "listening", "capitals", "aboutme", "match", "checks", "lesson-review"],
      big: ["cover", "review-map", "review", "airport", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "stack" },
    },
    end: "Every stamp is in your passport. Well done, world travelers!", endVi: "Hộ chiếu đủ con dấu rồi. Các bạn du khách giỏi lắm!",
    home: "Passport Gates",
  });
})();
