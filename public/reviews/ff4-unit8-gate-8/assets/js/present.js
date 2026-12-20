/* Gate 8, Family and Friends 4 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a flight on the departures board; each flight runs its own way.
   1 At the airport        the first plane window of the story, the board flips each word in, the rest of the story, quick lines, point to it, mystery boxes
   2 How much? How many?   close-ups of each amount, the structure, the grammar as a pattern table, ask and answer, yes or no, spin the wheel
   3 Pack your wash bag    hear each word before seeing it, the whole bag on one board, the structure, the grammar block by block, put in order, two teams
   4 -ed: t, id, d         spell the verbs with gaps, the structure, the rule, the three sounds step by step, odd one out, guess the word
   5 A letter from vacation a spotlight peek, the words out of the blur, the structure, quick lines, put the story in order, what’s missing
   6 My vacation           act the first half out, say it from the Vietnamese, the other half in close-up, the structure, the grammar, the bank questions, a flash game
   Passport control        the board flips words from every flight, a line from every flight, spin, two teams, mixed questions */
(() => {
  /* the unit's own slide: a departures-board row. The picture shows with blank flaps (one per letter);
     the class says the word, then the flaps turn over to show it. */
  function flipboard(P, ch) {
    const all = P.wordsOf(ch).filter((w) => /^[A-Za-z’' ]{3,14}$/.test(P.nice(w.word)));
    const list = ch.big ? P.shuffle(all).slice(0, 4) : all.slice(0, 5);
    if (!list.length) return;
    const tiles = (word, open) => [...P.nice(word).toUpperCase()].map((c) => (c === " " ? '<span class="pv-flap is-gap"></span>'
      : `<span class="pv-flap${open ? " is-open" : ""}">${open ? P.esc(c) : ""}</span>`)).join("");
    P.add(ch, "check", "Departures board", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-flipboard">
        ${P.pic(w.image)}
        <div class="pv-fb-board" aria-hidden="${open ? "false" : "true"}">
          <p class="pv-fb-row"><span>PE 80${P.esc(String(k + 1))}</span><span class="pv-fb-st">${open ? "BOARDING" : "ON TIME"}</span></p>
          <p class="pv-fb-word${open && ctx.fresh ? " is-new" : ""}">${tiles(w.word, open)}</p></div>
        <div class="pv-text">${open ? `<p class="pv-fb-say">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi)}` : `<p class="pv-fb-hint">${P.esc("What’s on the board? Say it!")}</p>${P.vi("Trên bảng là từ gì? Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => (f % 2 === 0 ? "What’s on the board?" : P.nice(list[Math.floor(f / 2)].word)));
  }

  window.PeaPresent.start({
    chapter: "Flight", chapterVi: "Chuyến bay",
    big: "Passport control", bigVi: "Quầy hộ chiếu",
    tints: ["amber", "sky", "red", "teal", "petrol", "sand"],
    bigTint: "deep",
    calm: true,
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["How much? How many?", "Bao nhiêu?"],
      3: ["What’s in the bag?", "Trong túi có gì?"],
      4: ["What did they do? How does -ed sound?", "Họ đã làm gì? Đuôi -ed đọc thế nào?"],
      5: ["What happened?", "Chuyện gì đã xảy ra?"],
      6: ["How did they travel?", "Các bạn đi bằng gì?"],
    },
    teams: [["Window seats", "Đội Cửa sổ"], ["Aisle seats", "Đội Lối đi"]],
    flow: {
      1: ["cover", "story-a", "flipboard", "story-b", "grammar:quick", "find", "mystery"],
      2: ["cover", "words:zoom", "structure", "grammar:table", "chat", "yesno", "spin"],
      3: ["cover", "words:listen", "board", "structure", "grammar", "order", "teams"],
      4: ["cover", "words:spell", "structure", "grammar-intro", "grammar-steps", "odd", "guess"],
      5: ["cover", "peek", "words:reveal", "structure", "grammar:quick", "order", "missing"],
      6: ["cover", "words-a:act", "recall", "words-b:zoom", "structure", "grammar", "checks", "flash"],
      big: ["cover", "flipboard", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "stack" },
    },
    kinds: {
      flipboard(P, ch) { flipboard(P, ch); },   /* a departures-board row: say the word, then the flaps turn over */
    },
    end: "Your passport is full. Have a good flight!", endVi: "Hộ chiếu đầy dấu rồi. Chúc cả lớp bay vui vẻ!",
    home: "Gate 8",
  });
})();
