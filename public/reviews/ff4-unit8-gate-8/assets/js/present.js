/* Gate 8, Family and Friends 4 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a flight on the departures board; each flight runs its own way.
   1 At the airport        the first plane window of the story, the board flips each word in, the rest of the story, quick lines, point to it, mystery boxes
   2 How much? How many?   close-ups of each amount, the structure, the grammar as a pattern table, ask and answer, yes or no, spin the wheel
   3 Pack your wash bag    hear each word before seeing it, the whole bag on one board, the structure, the grammar block by block, put in order, two teams
   4 -ed: t, id, d         spell the verbs with gaps, the structure, the rule, the three sounds step by step, odd one out, guess the word
   5 A letter from vacation a spotlight peek, the words out of the blur, the structure, quick lines, put the story in order, what’s missing
   6 My vacation           act the first half out, say it from the Vietnamese, the other half in close-up, the structure, the grammar, the bank questions, a flash game
   Passport control        the travel log (every flight on one slide), one review slide per flight, the board, spin, two teams,
                           mixed questions, then the boarding check ticks every flight
   Every flight opens on a full-screen picture with an exciting title and today's flight plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive);
   the story ends with the whole story on one slide. */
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
      /* the board sits with the words, so the picture can stand full height beside them (immersive) */
      return `<article class="pv-slide pv-flipboard">
        ${P.pic(w.image)}
        <div class="pv-text">
          <div class="pv-fb-board" aria-hidden="${open ? "false" : "true"}">
            <p class="pv-fb-row"><span>PE 80${P.esc(String(k + 1))}</span><span class="pv-fb-st">${open ? "BOARDING" : "ON TIME"}</span></p>
            <p class="pv-fb-word${open && ctx.fresh ? " is-new" : ""}">${tiles(w.word, open)}</p></div>
          ${open ? `<p class="pv-fb-say">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi)}` : `<p class="pv-fb-hint">${P.esc("What’s on the board? Say it!")}</p>${P.vi("Trên bảng là từ gì? Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => (f % 2 === 0 ? "What’s on the board?" : P.nice(list[Math.floor(f / 2)].word)));
  }

  window.PeaPresent.start({
    chapter: "Flight", chapterVi: "Chuyến bay",
    big: "Passport control", bigVi: "Quầy hộ chiếu",
    tints: ["amber", "sky", "red", "teal", "petrol", "sand"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["How much? How many?", "Bao nhiêu?"],
      3: ["What’s in the bag?", "Trong túi có gì?"],
      4: ["What did they do? How does -ed sound?", "Họ đã làm gì? Đuôi -ed đọc thế nào?"],
      5: ["What happened?", "Chuyện gì đã xảy ra?"],
      6: ["How did they travel?", "Các bạn đi bằng gì?"],
    },
    /* each flight opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Next stop: the airport!", titleVi: "Điểm đến tiếp theo: sân bay!", at: "50% 40%" },
      2: { image: "assets/img/a-lot-coins.webp", title: "How many coins can you count?", titleVi: "Em đếm được bao nhiêu đồng xu?", at: "45% 60%" },
      3: { image: "assets/img/wash-bag.webp", title: "Pack your bag for the trip!", titleVi: "Xếp túi cho chuyến đi nào!", at: "50% 55%" },
      4: { image: "assets/img/jumped.webp", title: "We walked, we waited, we jumped!", titleVi: "Đi bộ, chờ đợi, nhảy lên!", at: "50% 40%" },
      5: { image: "assets/img/letter-3.webp", title: "Oh no! The car stopped!", titleVi: "Ôi không! Xe hỏng rồi!", at: "55% 45%" },
      6: { image: "assets/img/plane.webp", title: "By plane, train or boat?", titleVi: "Máy bay, tàu hỏa hay tàu thủy?", at: "45% 45%" },
      big: { image: "assets/img/passport.webp", title: "Stamp your passport!", titleVi: "Đóng dấu hộ chiếu nào!", at: "45% 55%" },
    },
    intro: { title: ["Today’s flight plan", "Hôm nay mình học gì"], words: ["flipboard"], names: { flipboard: ["Departures board", "Bảng khởi hành"] } },
    /* the can-do lines that the unit review ticks, one flight at a time */
    goals: {
      1: [["I can name ten airport words.", "Em gọi tên được mười từ về sân bay."],
        ["I can ask Where’s …? and How much time do we have?", "Em hỏi được Where’s …? và How much time do we have?"]],
      2: [["I can ask How much …? and How many …?", "Em hỏi được How much …? và How many …?"],
        ["I can answer a lot, a little or a few.", "Em trả lời được a lot, a little hoặc a few."]],
      3: [["I can say what I have with some and any.", "Em nói được mình có gì với some và any."],
        ["I can sing Do you have any toothpaste?", "Em hát được bài Do you have any toothpaste?"]],
      4: [["I can say -ed three ways: /t/, /ɪd/, /d/.", "Em đọc được đuôi -ed theo ba cách: /t/, /ɪd/, /d/."],
        ["I can sort walked, waited and showed by their sound.", "Em xếp được walked, waited, showed theo âm."]],
      5: [["I can read Holly’s letter about her vacation.", "Em đọc được lá thư kỳ nghỉ của Holly."],
        ["I can tell a story with First, Then, After that, Finally.", "Em kể được chuyện với First, Then, After that, Finally."]],
      6: [["I can ask Where did you go? and How did you travel?", "Em hỏi được Where did you go? và How did you travel?"],
        ["I can address an envelope.", "Em ghi được địa chỉ lên phong bì."]],
    },
    review: {
      title: ["Travel log: what we learned", "Nhật ký chuyến đi: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Boarding check: I can …", "Kiểm tra lên máy bay: em làm được …"],
      done: ["Ready to board!", "Sẵn sàng lên máy bay!"],
      doneImage: "assets/img/passport.webp",
    },
    teams: [["Window seats", "Đội Cửa sổ"], ["Aisle seats", "Đội Lối đi"]],
    flow: {
      1: ["cover", "intro", "story-a", "flipboard", "story-b", "story-all", "grammar:quick", "find", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "structure", "grammar:table", "chat", "yesno", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "board", "structure", "grammar", "order", "teams", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar-intro", "grammar-steps", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "structure", "grammar:quick", "order", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:act", "recall", "words-b:zoom", "structure", "grammar", "checks", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "flipboard", "spin", "teams", "checks", "cando", "end"],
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
