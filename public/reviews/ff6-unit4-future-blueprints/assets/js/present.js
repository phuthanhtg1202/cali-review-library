/* Future Blueprints, Family and Friends 6 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one numbered drawing sheet of the competition entry,
   and each sheet opens in its own way:
   1 The competition   the story, reveal the phrases, the structure, the rule, its steps, yes or no
   2 Ways to travel    spell the first half, land, water or air?, spell the rest, the structure, quick sentences,
                       what was there?, spin the wheel
   3 Lions on the runway  act the words out, the structure, the table, point to it, put it in order, two teams
   4 The special car   Professor and Chip, a spotlight peek, the structure, the steps, ask and answer, guess the word
   5 Around the world  all the pictures on one board, land, water or air?, the structure, quick sentences,
                       what's missing, match
   6 Ideal for the job close-ups of the first half, what was there?, hear the rest, the structure, the table,
                       odd one out, mystery boxes
   7 How a balloon works  hear each word, the structure, the rule, its steps, put it in order, a flash game
   8 My friend told me reveal the first half, land, water or air?, act the rest, the structure, quick sentences,
                       the sheet's questions, guess the word (the teacher picks the letters)
   The balloon         every sheet's rule, land, water or air?, spin, mixed questions, two teams, the end */
(() => {
  /* the unit's own slide: one picture and three ways to travel. Does it go on land, on water or in the air? */
  const WAY = {
    land: ["On land", "Trên cạn"],
    water: ["On water", "Trên nước"],
    air: ["In the air", "Trên không"],
  };
  const MARK = {
    land: '<path d="M3 17h18"/><path d="M5 17v-4l2-4h8l3 4h1a1 1 0 0 1 1 1v3"/><circle cx="8" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    water: '<path d="M3 18c2 0 2-1.5 4.5-1.5S9.5 18 12 18s2-1.5 4.5-1.5S18.5 18 21 18"/><path d="M6 14h12l-2 2.5H8z"/><path d="M12 14V4l5 8h-5"/>',
    air: '<path d="M12 3a6 6 0 0 1 6 6c0 3-3 5.5-4 7h-4c-1-1.5-4-4-4-7a6 6 0 0 1 6-6z"/><path d="M10 16l-.5 2.5h5L14 16"/><path d="M9.5 18.5h5v2.5h-5z"/>',
  };
  const mark = (t) => `<svg viewBox="0 0 24 24" aria-hidden="true">${MARK[t]}</svg>`;

  function way(P, ch) {
    const seen = new Set();
    const pool = P.wordsOf(ch).filter((w) => WAY[w.way] && !seen.has(w.image) && seen.add(w.image));
    const list = P.shuffle(pool).slice(0, ch.big ? 6 : 4);
    if (list.length < 2) return;
    const order = ["land", "water", "air"];
    P.add(ch, "check", "Land, water or air?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-way">
        <div class="pv-way-tile${open ? " is-open" : ""}" data-way="${w.way}">${P.pic(w.image)}<p class="pv-way-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text">${P.kicker(`Land, water or air? ${k + 1} / ${list.length}`, "Trên cạn, trên nước hay trên không?")}
          <p class="pv-ask">Where does it go?</p>${P.vi("Nó đi ở đâu?")}
          <ul class="pv-way-opts">${order.map((t) => `<li class="w-${t}${open ? (t === w.way ? " is-right" : " is-out") : ""}">${mark(t)}<b>${WAY[t][0]}</b><span lang="vi">${WAY[t][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(w.word)))}: ${WAY[w.way][0].toLowerCase()}.</p>${P.vi(`${WAY[w.way][1]}.`)}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${WAY[w.way][0]}!` : `${w.word}. Land, water or air?`; });
  }

  window.PeaPresent.start({
    chapter: "Sheet", chapterVi: "Bản vẽ",
    big: "The balloon", bigVi: "Khinh khí cầu",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    tints: ["blue", "orange", "cyan", "yellow", "green", "slate", "coral", "teal"],
    bigTint: "night",
    asks: {
      1: ["What do the friends say?", "Các bạn nói gì?"],
      2: ["How does it travel?", "Nó đi bằng cách nào?"],
      3: ["What have they been doing?", "Họ đã và đang làm gì?"],
      4: ["Why? What have they been doing?", "Vì sao? Họ vừa làm gì?"],
      5: ["How do people travel there?", "Ở đó mọi người đi lại bằng gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["Which part is it?", "Đây là bộ phận nào?"],
      8: ["What can you see on the trip?", "Em thấy gì trong chuyến đi?"],
    },
    teams: [["Pencils", "Đội Bút chì"], ["Rulers", "Đội Thước kẻ"]],
    flow: {
      1: ["cover", "story", "words:reveal", "structure", "grammar-intro", "grammar-steps", "yesno"],
      2: ["cover", "words-a:spell", "way", "words-b:spell", "structure", "grammar:quick", "recall", "spin"],
      3: ["cover", "words:act", "structure", "grammar:table", "find", "order", "teams"],
      4: ["cover", "story", "peek", "structure", "grammar", "chat", "guess"],
      5: ["cover", "board", "way", "structure", "grammar:quick", "missing", "match"],
      6: ["cover", "words-a:zoom", "recall-a", "words-b:listen", "structure", "grammar:table", "odd", "mystery"],
      7: ["cover", "words:listen", "structure", "grammar-intro", "grammar-steps", "order", "flash"],
      8: ["cover", "words-a:reveal", "way", "words-b:act", "structure", "grammar:quick", "checks", "guess:pick"],
      big: ["cover", "recap", "way", "spin", "checks", "teams", "end"],
    },
    layouts: {
      1: { story: "stack", word: "flip" },
      2: { word: "stack", pattern: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { story: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "stack" },
      7: { word: "stack", gram: "flip" },
      8: { word: "flip", pattern: "stack" },
    },
    kinds: {
      way(P, ch) { way(P, ch); },               /* does this way to travel go on land, on water or in the air? */
    },
    end: "The balloon is ready to fly. Great work, everyone!", endVi: "Khinh khí cầu đã sẵn sàng bay. Các em làm tốt lắm!",
    home: "Future Blueprints",
  });
})();
