/* Lunchbox Festival, Family and Friends 1 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one compartment of the bento lunchbox, and each one is packed its own way.
   1 Lunchtime!              the story's first panel, close-ups of the food, the rest of the story, the whole story, the structure,
                             whole sentences, the lunchbox (in or out?), a flash game
   2 I have an apple         spell the words, the structure, the grammar as a pattern table, the lunchbox, yes or no, mystery boxes
   3 Fruit for the festival  spotlight peek, hear the fruit first, the structure, the grammar block by block, odd one out, spin
   4 Charlie’s chick         every word on one board, act it out, the structure, whole sentences, match, guess the word
   5 Lucy and Sam’s lunch    the words come out of the blur, the structure, the grammar block by block, put them in order, two teams
   6 What’s in the bag?      each word plainly, the structure, the grammar as a pattern table, ask and answer, what’s missing
   Festival table            the table map (every compartment on one slide), one review slide per compartment, the lunchbox with
                             every food, spin, mixed questions, then the can-do list ticks every compartment
   Every compartment opens on a full-screen picture with an exciting title and what's in the lunchbox today (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: one food and the open lunchbox: is it in? then ✓ I have a … or ✗ I don’t have a … */
  const FOOD = new Set(["sandwich", "drink", "banana", "cookie", "orange", "apple", "egg", "pear", "tomato", "pineapple"]);
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const art = (word) => (/^[aeiou]/i.test(word) ? "an" : "a");

  function lunchbox(P, ch) {
    const all = P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c));
    const pool = ch.big ? all : P.wordsOf(ch);
    const seen = new Set();
    let list = pool.filter((w) => FOOD.has(String(w.word).toLowerCase()) && !seen.has(w.word) && seen.add(w.word));
    if (list.length < 3) list = all.filter((w) => FOOD.has(String(w.word).toLowerCase()) && !seen.has(w.word) && seen.add(w.word));
    list = P.shuffle(list).slice(0, 4);
    if (list.length < 2) return;
    /* half the foods are packed, half are not, so the class says both sentences */
    const packed = list.map((_, i) => i % 2 === 0);
    P.add(ch, "check", "In the lunchbox?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], yes = packed[k], a = art(w.word);
      const line = yes ? `I have <b class="pv-art">${a}</b> ${P.esc(P.nice(w.word))}.` : `I don’t have <b class="pv-art">${a}</b> ${P.esc(P.nice(w.word))}.`;
      const lineVi = yes ? `Mình có ${w.vi}.` : `Mình không có ${w.vi}.`;
      return `<article class="pv-slide pv-lunch${open ? (yes ? " is-in" : " is-out") : ""}">
        ${P.pic(w.image)}
        <div class="pv-text">
          <p class="pv-ask">${open ? (yes ? "It’s in the lunchbox!" : "It isn’t in the lunchbox!") : "Is it in the lunchbox?"}</p>${P.vi(open ? (yes ? "Có trong hộp cơm!" : "Không có trong hộp cơm!") : "Có trong hộp cơm không?")}
          <div class="pv-lunch-box" aria-hidden="true"><span class="pv-lunch-mark ${open ? (yes ? "is-tick" : "is-cross") : "is-wait"}">${open ? (yes ? TICK : CROSS) : "?"}</span><span></span><span></span></div>
          ${open ? `<p class="pv-lunch-line">${line}</p>${P.vi(lineVi)}` : `<p class="pv-lunch-tip">Thumbs up or thumbs down? <span lang="vi">Giơ ngón cái lên hay xuống?</span></p>`}</div>
      </article>`;
    }, (f) => { const k = Math.floor(f / 2), w = list[k], a = art(w.word); return f % 2 ? (packed[k] ? `I have ${a} ${w.word}.` : `I don’t have ${a} ${w.word}.`) : "Is it in the lunchbox?"; });
  }

  window.PeaPresent.start({
    chapter: "Compartment", chapterVi: "Ngăn",
    big: "Festival table", bigVi: "Bàn tiệc ngày hội",
    tints: ["grape", "banana", "lettuce", "sky", "tomato", "peach"],
    bigTint: "bento",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s in the lunchbox?", "Trong hộp cơm có gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What fruit is it?", "Đây là quả gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What’s in the bag?", "Trong túi có gì?"],
    },
    /* each compartment opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Oh no! Where’s Billy’s lunchbox?", titleVi: "Ôi không! Hộp cơm của Billy đâu rồi?", at: "50% 45%" },
      2: { image: "assets/img/have.webp", title: "Pack it! A or an?", titleVi: "Xếp vào nào! a hay an?", at: "50% 45%" },
      3: { image: "assets/img/song-3.webp", title: "A pineapple as big as Billy!", titleVi: "Quả dứa to bằng cả Billy!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "Chick, chick! Who’s on the chair?", titleVi: "Gà con ơi! Ai đang ở trên ghế?", at: "45% 50%" },
      5: { image: "assets/img/sam.webp", title: "Sam has no drink! Oh no!", titleVi: "Sam không có đồ uống! Ôi không!", at: "50% 40%" },
      6: { image: "assets/img/mystery-bag.webp", title: "What’s in the bag? Guess!", titleVi: "Trong túi có gì? Đoán xem!", at: "50% 45%" },
      big: { image: "assets/img/festival.webp", title: "Welcome to the lunchbox festival!", titleVi: "Chào mừng đến ngày hội hộp cơm!", at: "50% 50%" },
    },
    intro: { title: ["In the lunchbox today", "Hôm nay mình học gì"], names: { lunchbox: ["In the lunchbox?", "Có trong hộp cơm không?"] } },
    /* the can-do lines that the unit review ticks, one compartment at a time */
    goals: {
      1: [["I can name six lunchbox foods.", "Em gọi tên được sáu món trong hộp cơm."],
        ["I can say I don’t have my lunchbox.", "Em nói được I don’t have my lunchbox."]],
      2: [["I can say a banana and an apple.", "Em nói được a banana và an apple."],
        ["I can say I have … and I don’t have ….", "Em nói được I have … và I don’t have …."]],
      3: [["I can name five fruits.", "Em gọi tên được năm loại quả."],
        ["I can ask What’s in your lunchbox?", "Em hỏi được What’s in your lunchbox?"]],
      4: [["I can say chick, chair, teacher.", "Em đọc được chick, chair, teacher."],
        ["I can find ch in a word.", "Em tìm được ch trong một từ."]],
      5: [["I can read about Lucy and Sam’s lunch.", "Em đọc được bài về bữa trưa của Lucy và Sam."],
        ["I can say I have grapes, too.", "Em nói được I have grapes, too."]],
      6: [["I can ask Is this a ball?", "Em hỏi được Is this a ball?"],
        ["I can say No, it isn’t. It’s an apple.", "Em nói được No, it isn’t. It’s an apple."]],
    },
    review: {
      title: ["Festival table: what we learned", "Bàn tiệc ngày hội: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Lunchbox packed: I can …", "Hộp cơm đã xếp xong: em làm được …"],
      done: ["Yum! Happy lunchbox festival!", "Ngon quá! Chúc mừng ngày hội hộp cơm!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Bananas", "Đội Chuối"], ["Grapes", "Đội Nho"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "structure", "grammar:quick", "lunchbox", "flash", "lesson-review"],
      2: ["cover", "intro", "words:spell", "structure", "grammar:table", "lunchbox", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:listen", "structure", "grammar", "odd", "spin", "lesson-review"],
      4: ["cover", "intro", "board", "words:act", "structure", "grammar:quick", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "structure", "grammar", "order", "teams", "lesson-review"],
      6: ["cover", "intro", "words", "structure", "grammar:table", "chat", "missing", "lesson-review"],
      big: ["cover", "review-map", "review", "lunchbox", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", gram: "flip" },
      5: { word: "flip" },
      6: { word: "stack", quiz: "flip" },
    },
    kinds: {
      lunchbox(P, ch) { lunchbox(P, ch); },   /* one food and the open lunchbox: I have a … / I don’t have an … */
    },
    end: "Every lunchbox is packed. Happy lunchtime, everyone!", endVi: "Mọi hộp cơm đã xếp xong. Chúc cả lớp bữa trưa vui vẻ!",
    home: "Lunchbox Festival",
  });
})();
