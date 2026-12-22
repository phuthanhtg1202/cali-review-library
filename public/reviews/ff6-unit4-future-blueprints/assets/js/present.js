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
   The balloon         the blueprint check (every sheet on one slide), one review slide per sheet, land, water or air?,
                       spin, mixed questions, two teams, then the inspector stamps every sheet and the balloon flies
   Every sheet opens on a full-screen picture with an exciting title and today's drawing sheet (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: one picture and three ways to travel. Does it go on land, on water or in the air?
     The picture is a direct child of the slide and the name card sits with the words, so the picture can stand full
     height beside them (immersive); the name card turns the colour of land, water or sky when the answer opens. */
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
      return `<article class="pv-slide pv-way${open ? " is-open" : ""}" data-way="${w.way}">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="pv-way-word">${P.esc(P.nice(w.word))}</p>${P.kicker(`Land, water or air? ${k + 1} / ${list.length}`, "Trên cạn, trên nước hay trên không?")}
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
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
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
    /* each sheet opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "A balloon ride for the winner? Wow!", titleVi: "Người thắng được bay khinh khí cầu? Tuyệt quá!", at: "50% 40%" },
      2: { image: "assets/img/helicopter.webp", title: "Fly, sail or drive?", titleVi: "Bay, đi thuyền hay lái xe?", at: "50% 45%" },
      3: { image: "assets/img/passengers.webp", title: "Oh no! Lions on the runway!", titleVi: "Ôi không! Sư tử nằm trên đường băng!", at: "55% 45%" },
      4: { image: "assets/img/chip-3.webp", title: "Why is Chip so wet?", titleVi: "Sao Chip lại ướt sũng thế?", at: "50% 45%" },
      5: { image: "assets/img/elephant.webp", title: "Ride an elephant through the forest!", titleVi: "Cưỡi voi băng qua rừng rậm!", at: "50% 45%" },
      6: { image: "assets/img/helicopter-pilot.webp", title: "What does Mr. Jones do?", titleVi: "Ông Jones làm nghề gì?", at: "45% 40%" },
      7: { image: "assets/img/balloon-up.webp", title: "How does a balloon go up?", titleVi: "Khinh khí cầu bay lên bằng cách nào?", at: "50% 40%" },
      8: { image: "assets/img/waves.webp", title: "Sail away and see the world!", titleVi: "Ra khơi ngắm thế giới nào!", at: "50% 45%" },
      big: { image: "assets/img/balloon-wind.webp", title: "Is our balloon ready to fly?", titleVi: "Khinh khí cầu của mình sẵn sàng bay chưa?", at: "50% 40%" },
    },
    intro: { title: ["Today’s drawing sheet", "Hôm nay mình học gì"], names: { way: ["Land, water or air?", "Trên cạn, trên nước hay trên không?"] } },
    /* the can-do lines that the unit review ticks, one sheet at a time */
    goals: {
      1: [["I can tell the story of the competition and its first prize.", "Em kể được câu chuyện về cuộc thi và giải nhất."],
        ["I can give an idea with How about …? and Maybe we should …", "Em đưa ra ý tưởng được với How about …? và Maybe we should …"]],
      2: [["I can name eight ways to travel and explain them with that.", "Em gọi tên được tám phương tiện và giải thích chúng với that."],
        ["I can use look after, look up, look around and look forward to.", "Em dùng được look after, look up, look around và look forward to."]],
      3: [["I can say what someone has been doing: She’s been making a cake.", "Em nói được ai đó đã và đang làm gì: She’s been making a cake."],
        ["I can use for, since and all morning.", "Em dùng được for, since và all morning."]],
      4: [["I can say why: I’m tired because I’ve been playing tennis.", "Em nói được vì sao: I’m tired because I’ve been playing tennis."],
        ["I can ask What have you been doing? and Have you been …?", "Em hỏi được What have you been doing? và Have you been …?"]],
      5: [["I can read about camels, gondolas and elephants around the world.", "Em đọc được bài về lạc đà, thuyền gondola và voi khắp thế giới."],
        ["I can say why an animal is ideal, with because and so.", "Em nói được vì sao một con vật rất lý tưởng, với because và so."]],
      6: [["I can say I’d like to travel on a camel because it would be fun.", "Em nói được I’d like to travel on a camel because it would be fun."],
        ["I can say how I normally travel and what I’ve traveled on.", "Em kể được thường ngày em đi bằng gì và em đã từng đi những gì."]],
      7: [["I can name the parts of a hot-air balloon.", "Em gọi tên được các bộ phận của khinh khí cầu."],
        ["I can explain how a balloon works with To …, so and However.", "Em giải thích được khinh khí cầu hoạt động thế nào với To …, so và However."]],
      8: [["I can sing My friend told me.", "Em hát được bài My friend told me."],
        ["I can fix sentences with been + -ing, for and since.", "Em sửa được câu sai với been + -ing, for và since."]],
    },
    review: {
      title: ["Blueprint check: what we learned", "Kiểm tra bản vẽ: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Inspector’s stamp: I can …", "Dấu kiểm tra: em làm được …"],
      done: ["Up, up and away!", "Bay lên nào!"],
      doneImage: "assets/img/hot-air-balloon.webp",
    },
    teams: [["Pencils", "Đội Bút chì"], ["Rulers", "Đội Thước kẻ"]],
    flow: {
      1: ["cover", "intro", "story", "words:reveal", "structure", "grammar-intro", "grammar-steps", "yesno", "lesson-review"],
      2: ["cover", "intro", "words-a:spell", "way", "words-b:spell", "structure", "grammar:quick", "recall", "spin", "lesson-review"],
      3: ["cover", "intro", "words:act", "structure", "grammar:table", "find", "order", "teams", "lesson-review"],
      4: ["cover", "intro", "story", "peek", "structure", "grammar", "chat", "guess", "lesson-review"],
      5: ["cover", "intro", "board", "way", "structure", "grammar:quick", "missing", "match", "lesson-review"],
      6: ["cover", "intro", "words-a:zoom", "recall-a", "words-b:listen", "structure", "grammar:table", "odd", "mystery", "lesson-review"],
      7: ["cover", "intro", "words:listen", "structure", "grammar-intro", "grammar-steps", "order", "flash", "lesson-review"],
      8: ["cover", "intro", "words-a:reveal", "way", "words-b:act", "structure", "grammar:quick", "checks", "guess:pick", "lesson-review"],
      big: ["cover", "review-map", "review", "way", "spin", "checks", "teams", "cando", "end"],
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
