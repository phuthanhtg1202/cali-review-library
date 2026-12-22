/* Cat Comics, Family and Friends 2 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js; it builds every
   slide from assets/js/unit.js. Each lesson is one page of the comic, and each page is told in its own way.
   1 The wedding party    the story first, words in close-up, yes or no, the structure, a grammar table, mystery boxes
   2 What are you doing?  act the words out, built block by block, a three-panel strip, ask and answer, spin the wheel
   3 Getting ready        all the words on one board, peek, quick lines, put it in order, what’s missing
   4 Magic e: u           the magic e machine, spell the words, the structure, odd one out, guess the word
   5 Bella’s email        hear the words, the email line by line, a table, match, a flash game
   6 Party photos         peek, the words come out of the blur, quick lines, the photo strip, recall, two teams
   Finish the comic       a line from every page, a strip, spin, two teams, mixed questions */
(() => {
  const img = (n) => `assets/img/${n}.webp`;

  /* three comic panels: the question in a balloon, then the answer */
  const STRIPS = {
    2: [[img("dancing"), "What’s she doing?", "She’s dancing.", "Bạn ấy đang nhảy."],
      [img("eating"), "What’s he doing?", "He’s eating.", "Bạn ấy đang ăn."],
      [img("talking"), "What are they doing?", "They’re talking.", "Họ đang nói chuyện."]],
    6: [[img("ben-juice"), "What’s he doing?", "He’s drinking juice.", "Bạn ấy đang uống nước ép."],
      [img("grace-photo"), "What’s she doing?", "She’s taking photos.", "Bạn ấy đang chụp ảnh."],
      [img("twins-dance"), "What are they doing?", "They’re dancing.", "Các bạn ấy đang nhảy."]],
    big: [[img("make-cake"), "What’s Mom doing?", "She’s making a cake.", "Mẹ đang làm bánh."],
      [img("wash-car"), "What’s Dad doing?", "He’s washing the car.", "Bố đang rửa xe."],
      [img("sleeping"), "What’s Mimi doing?", "She’s sleeping.", "Mimi đang ngủ."]],
  };
  function strip(P, ch) {
    const list = STRIPS[ch.big ? "big" : ch.id];
    if (!list) return;
    P.add(ch, "check", "Comic strip", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1;
      return `<article class="pv-slide pv-strip">${P.kicker("Comic strip", "Truyện tranh: họ đang làm gì?")}
        <ol class="pv-frames">${list.map(([src, q, a, v], i) => `<li class="${i === k ? "is-now" : ""}${i > k ? " is-wait" : ""}">
          ${i > k ? `<span class="pv-frame-no">${i + 1}</span>` : `<img src="${src}" alt=""><p class="pv-balloon">${P.esc(q)}</p>
          ${i < k || open ? `<p class="pv-balloon is-reply${i === k && ctx.fresh ? " is-new" : ""}">${P.esc(a)}<span lang="vi">${P.esc(v)}</span></p>` : ""}`}</li>`).join("")}</ol></article>`;
    }, (f) => { const [, q, a] = list[Math.floor(f / 2)]; return f % 2 ? a : q; });
  }

  /* the magic e machine: the word, then the same word with an e */
  function magic(P, ch) {
    const L = P.K.lesson(ch.id), pairs = (L && L.magic) || [];
    if (!pairs.length) return;
    P.add(ch, "words", "Magic e", pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), on = ctx.f % 2 === 1, m = pairs[k];
      return `<article class="pv-slide pv-magic">${P.kicker(`Magic e ${k + 1} / ${pairs.length}`, "Thêm chữ e, từ đổi nghĩa")}
        <div class="pv-magic-row">${P.pic(on ? m.toImage : m.fromImage)}
          <div class="pv-text"><p class="pv-magic-word${on && ctx.fresh ? " is-new" : ""}">${on ? `${P.esc(m.to.slice(0, -1))}<i>e</i>` : P.esc(m.from)}</p>
            ${P.vi(on ? m.toVi : m.fromVi, "pv-vi pv-vi-big")}
            <p class="pv-ask">${on ? "Say it!" : "Add the magic e. What’s the new word?"}</p></div></div></article>`;
    }, (f) => { const m = pairs[Math.floor(f / 2)]; return f % 2 ? m.to : m.from; });
  }

  /* Bella's email, one line at a time, with the picture of the newest line */
  function mail(P, ch) {
    const L = P.K.lesson(ch.id), E = L && L.email;
    if (!E) return;
    P.add(ch, "story", "Bella’s email", E.lines.length, (ctx) => {
      const pic = [...E.lines.slice(0, ctx.f + 1)].reverse().find((l) => l.image);
      return `<article class="pv-slide pv-mail">${P.kicker("Read the email", "Đọc email")}
        <div class="pv-mail-row">
          <ol class="pv-mail-lines">${E.lines.slice(0, ctx.f + 1).map((l, i) => `<li class="${i === ctx.f ? `is-now${ctx.fresh ? " is-new" : ""}` : ""}">${P.esc(l.text)}${i === ctx.f ? P.vi(l.vi) : ""}</li>`).join("")}</ol>
          ${P.pic(pic ? pic.image : E.image, !pic)}</div></article>`;
    }, (f) => E.lines[f].text);
  }

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "Finish the comic", bigVi: "Hoàn thành truyện",
    calm: true,
    tints: ["pink", "lemon", "teal", "red", "grape", "leaf"],
    bigTint: "plum",
    asks: {
      1: ["What can you see at the wedding?", "Em thấy gì ở đám cưới?"],
      2: ["What’s he doing? What’s she doing?", "Bạn ấy đang làm gì?"],
      3: ["What’s the family doing?", "Cả nhà đang làm gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s in the email?", "Email có gì?"],
      6: ["What’s in the photo?", "Trong ảnh có gì?"],
    },
    teams: [["Kittens", "Đội Mèo Con"], ["Balloons", "Đội Bong Bóng"]],
    flow: {
      1: ["cover", "story", "words:zoom", "yesno", "structure", "grammar:table", "mystery"],
      2: ["cover", "words:act", "structure", "grammar", "strip", "chat", "spin"],
      3: ["cover", "board", "peek", "structure", "grammar:quick", "order", "missing"],
      4: ["cover", "magic", "words:spell", "structure", "grammar:quick", "odd", "guess:pick"],
      5: ["cover", "words:listen", "mail", "structure", "grammar:table", "match", "flash"],
      6: ["cover", "peek", "words:reveal", "structure", "grammar:quick", "strip", "recall", "checks", "teams"],
      big: ["cover", "recap", "strip", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "flip" },
      3: { quiz: "flip" },
      4: { word: "stack", gram: "stack" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", quiz: "stack" },
    },
    kinds: {
      strip(P, ch) { strip(P, ch); },
      magic(P, ch) { magic(P, ch); },
      mail(P, ch) { mail(P, ch); },
    },
    end: "The comic is finished, and Mimi is awake!", endVi: "Truyện đã xong, Mimi tỉnh dậy rồi!",
    home: "Cat Comics",
  });
})();
