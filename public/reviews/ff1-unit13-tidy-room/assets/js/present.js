/* Rosy’s Tidy Room, Family and Friends 1 Unit 13: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one drawer of Rosy's chest, and each drawer opens its own way.
   1 Clean up!            close-ups of the bedroom words, the story, the structure, quick lines, where does it go?, a flash game
   2 There’s, there are   the structure first, each step as a pattern table, all the words on one board, yes or no, word order, two teams
   3 Numbers 11 to 20     hear 11 to 15, recall them, spell 16 to 20, the structure, the steps, match, what’s missing
   4 i in the middle      spotlight peek, the words out of the blur, the structure, the steps with checks, odd one out, guess the word
   5 Jamie’s Star Letter  hear the words, the structure, quick lines, yes or no, find it, open the boxes
   6 Where is it?         all the things on one board, where does it go?, the structure, the steps with checks, ask and answer, recall, spin the wheel
   Tidy-up chart          the tidy-up map (every drawer on one slide), one review slide per drawer, where does it go? with every word,
                          two teams, mixed questions, then the tidy-up check ticks every drawer
   Every drawer opens on a full-screen picture with an exciting title and today's tidy list (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: a thing from the messy floor and four places in Rosy's room; where does it go? */
  const PLACES = {
    shelf: ["on the shelf", "trên giá sách", "shelf"],
    cabinet: ["in the cabinet", "trong tủ", "cabinet"],
    bed: ["on the bed", "trên giường", "bed"],
    box: ["in the toy box", "trong hộp đồ chơi", "toy-box"],
  };
  const GOES = { pillow: "bed", blanket: "bed", "three-pillows": "bed", "a-blanket": "bed", teddies: "box", "teddy-bear": "box", toys: "box",
    "soccer-ball": "box", ball: "box", "doll-rug": "box", book: "shelf", "books-bed": "shelf", clothes: "cabinet", "t-shirt": "cabinet", shoes: "cabinet" };
  const keyOf = (w) => GOES[String(w.image || "").replace(/^.*\/|\.webp$/g, "")];

  function tidy(P, ch) {
    const pool = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch);
    const seen = new Set();
    const list = P.shuffle(pool.filter((w) => keyOf(w) && !seen.has(keyOf(w) + w.image) && seen.add(keyOf(w) + w.image))).slice(0, ch.big ? 4 : 3);
    if (list.length < 2) return;
    P.add(ch, "check", "Where does it go?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], right = keyOf(w);
      /* the thing leads the slide (full height when immersive); its name sits with the question */
      return `<article class="pv-slide pv-tidy">
        ${P.pic(w.image, w.fit)}
        <div class="pv-text">
          <p class="pv-tidy-word">${P.esc(P.nice(w.word))}</p>
          <p class="pv-ask">Where does it go?</p>${P.vi(`${P.cap(w.vi)} để ở đâu?`)}
          <ul class="pv-tidy-places">${Object.keys(PLACES).map((p) => `<li class="${open ? (p === right ? "is-right" : "is-out") : ""}">
            <img src="assets/img/${PLACES[p][2]}.webp" alt=""><b>${PLACES[p][0]}</b><span lang="vi">${PLACES[p][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(PLACES[right][0]))}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${P.cap(PLACES[keyOf(w)][0])}!` : `${w.word}. Where does it go?`; });
  }

  window.PeaPresent.start({
    chapter: "Drawer", chapterVi: "Ngăn kéo",
    big: "Tidy-up chart", bigVi: "Bảng dọn phòng",
    tints: ["oak", "pine", "cherry", "walnut", "maple", "teak"],
    bigTint: "green",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What can you see?", "Em thấy gì?"],
      3: ["What number is it?", "Đây là số mấy?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s in Jamie’s room?", "Phòng của Jamie có gì?"],
      6: ["Where is it?", "Nó ở đâu?"],
    },
    /* each drawer opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Oh no! Look at Rosy’s room!", titleVi: "Ôi không! Nhìn phòng của Rosy kìa!", at: "50% 55%" },
      2: { image: "assets/img/bedroom-b.webp", title: "How many beds can you see?", titleVi: "Em thấy mấy cái giường?", at: "45% 50%" },
      3: { image: "assets/img/teddies.webp", title: "How many teddies in the bed?", titleVi: "Trên giường có bao nhiêu gấu bông?", at: "50% 50%" },
      4: { image: "assets/img/chant.webp", title: "Give the fig to the pig!", titleVi: "Đưa quả sung cho chú heo nào!", at: "50% 45%" },
      5: { image: "assets/img/jamie.webp", title: "A letter from Jamie!", titleVi: "Có thư của Jamie!", at: "50% 35%" },
      6: { image: "assets/img/bedroom-a.webp", title: "Where’s the teddy bear?", titleVi: "Gấu bông ở đâu nhỉ?", at: "50% 50%" },
      big: { image: "assets/img/story-4.webp", title: "Oh, Billy! Let’s clean up!", titleVi: "Ôi, Billy! Cùng dọn dẹp nào!", at: "50% 55%" },
    },
    intro: { title: ["Today’s tidy list", "Hôm nay mình học gì"], names: { tidy: ["Where does it go?", "Cất vào đâu?"] } },
    /* the can-do lines that the unit review ticks, one drawer at a time */
    goals: {
      1: [["I can name six bedroom things.", "Em gọi tên được sáu đồ vật trong phòng ngủ."],
        ["I can say Sorry. I can clean up.", "Em nói được Sorry. I can clean up."]],
      2: [["I can say There’s a doll.", "Em nói được There’s a doll."],
        ["I can say There are three books.", "Em nói được There are three books."]],
      3: [["I can count from 11 to 20.", "Em đếm được từ 11 đến 20."],
        ["I can sing There are ten in the bed.", "Em hát được bài There are ten in the bed."]],
      4: [["I can say pig, fig, pin, big.", "Em đọc được pig, fig, pin, big."],
        ["I can hear i in the middle.", "Em nghe được âm i ở giữa từ."]],
      5: [["I can read Jamie’s letter.", "Em đọc được lá thư của Jamie."],
        ["I can say I have twelve books.", "Em nói được I have twelve books."]],
      6: [["I can ask Where’s the ball?", "Em hỏi được Where’s the ball?"],
        ["I can say It’s on the bed.", "Em nói được It’s on the bed."]],
    },
    review: {
      title: ["Tidy-up chart: what we learned", "Bảng dọn phòng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Tidy-up check: I can …", "Dọn xong rồi: em làm được …"],
      done: ["The room is tidy!", "Phòng gọn gàng rồi!"],
      doneImage: "assets/img/story-2.webp",
    },
    teams: [["Pillows", "Đội Gối"], ["Blankets", "Đội Chăn"]],
    flow: {
      1: ["cover", "intro", "words:zoom", "story", "structure", "grammar:quick", "tidy", "flash", "lesson-review"],
      2: ["cover", "intro", "structure", "grammar:table", "board", "yesno", "order", "teams", "lesson-review"],
      3: ["cover", "intro", "words-a:listen", "recall-a", "words-b:spell", "structure", "grammar-steps", "match", "missing", "lesson-review"],
      4: ["cover", "intro", "peek", "words:reveal", "structure", "grammar", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "words:listen", "structure", "grammar:quick", "yesno", "find", "mystery", "lesson-review"],
      6: ["cover", "intro", "board", "tidy", "structure", "grammar", "chat", "recall", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "tidy", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { gram: "flip" },
      3: { word: "stack" },
      4: { word: "flip", gram: "stack" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      tidy(P, ch) { tidy(P, ch); },   /* a thing from the floor and four places in the room: where does it go? */
    },
    end: "Rosy’s room is tidy. Every drawer is full: great work, everyone!", endVi: "Phòng của Rosy gọn gàng rồi. Ngăn kéo nào cũng đầy: cả lớp giỏi lắm!",
    home: "Rosy’s Tidy Room",
  });
})();
