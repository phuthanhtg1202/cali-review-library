/* Rosy’s Tidy Room, Family and Friends 1 Unit 13: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one drawer of Rosy's chest, and each drawer opens its own way.
   1 Clean up!            close-ups of the bedroom words, the story, the structure, quick lines, where does it go?, a flash game
   2 There’s, there are   the structure first, each step as a pattern table, all the words on one board, yes or no, word order, two teams
   3 Numbers 11 to 20     hear 11 to 15, recall them, spell 16 to 20, the structure, the steps, match, what’s missing
   4 i in the middle      spotlight peek, the words out of the blur, the structure, the steps with checks, odd one out, guess the word
   5 Jamie’s Star Letter  hear the words, the structure, quick lines, yes or no, find it, open the boxes
   6 Where is it?         all the things on one board, where does it go?, the structure, the steps with checks, ask and answer, recall, spin the wheel
   Tidy-up chart          where does it go? with every word, one card from every drawer, two teams, mixed questions */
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
      return `<article class="pv-slide pv-tidy">
        <div class="pv-tidy-thing">${P.pic(w.image, w.fit)}<p class="pv-tidy-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text">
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
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What can you see?", "Em thấy gì?"],
      3: ["What number is it?", "Đây là số mấy?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s in Jamie’s room?", "Phòng của Jamie có gì?"],
      6: ["Where is it?", "Nó ở đâu?"],
    },
    teams: [["Pillows", "Đội Gối"], ["Blankets", "Đội Chăn"]],
    flow: {
      1: ["cover", "words:zoom", "story", "structure", "grammar:quick", "tidy", "flash"],
      2: ["cover", "structure", "grammar:table", "board", "yesno", "order", "teams"],
      3: ["cover", "words-a:listen", "recall-a", "words-b:spell", "structure", "grammar-steps", "match", "missing"],
      4: ["cover", "peek", "words:reveal", "structure", "grammar", "odd", "guess"],
      5: ["cover", "words:listen", "structure", "grammar:quick", "yesno", "find", "mystery"],
      6: ["cover", "board", "tidy", "structure", "grammar", "chat", "recall", "spin"],
      big: ["cover", "tidy", "recap", "teams", "checks", "end"],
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
