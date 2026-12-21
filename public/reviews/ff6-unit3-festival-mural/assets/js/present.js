/* The Festival Mural, Family and Friends 6 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one panel of the club mural, and each panel opens
   in its own way:
   1 The story          a spotlight peek at the words, the story, the structure, quick sentences, what's missing
   2 Words              act the first half out, yes or no, act the rest, the structure, the -ous table, mystery tins
   3 Grammar 1          the structure first, the steps, hear each word, put the sentence in order, spin the wheel
   4 Grammar 2          Professor and Chip, all the pictures on one board, the structure, the rule, its steps,
                        ask and answer, two teams
   5 Top food festivals spell the food, which festival is it?, the structure, quick sentences, odd one out,
                        guess the word (the teacher picks the letters)
   6 Words in context   hear the first half, point to it, reveal the rest, which festival?, the table, a flash game
   7 Danny's letter     close-ups of the letter parts, point to them, the rest in close-up, the structure,
                        the adjective order steps, match, a spotlight peek
   8 Review             the song board, the structure, quick sentences, put it in order, the panel's questions, guess
   The mural            the mural map (every panel on one slide), one review slide per panel, which festival?,
                        mystery tins, mixed questions, a flash game, then the finished panels tick every lesson, the end
   Every panel opens on a full-screen picture with an exciting title and today's mural panel (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: one picture, three festival badges (Kimchi, Garlic, Moon). Which festival is it from?
     The picture stands on its own (so immersive mode can show it full height); the word sits on a paint swatch
     with the words, and the swatch takes the festival's colour when the answer opens. */
  const FEST = {
    kimchi: ["The Kimchi Festival", "Lễ hội Kim chi", "Korea", "Hàn Quốc"],
    garlic: ["The Gilroy Garlic Festival", "Lễ hội Tỏi Gilroy", "the USA", "Mỹ"],
    moon: ["The Moon Festival", "Tết Trung thu", "Asia", "châu Á"],
  };
  const MARK = {
    kimchi: '<path d="M4 15c0-4 3.6-7 8-7s8 3 8 7z"/><path d="M3 15h18M8 11c1-2 2.5-3 4-3"/>',
    garlic: '<path d="M12 4c-1 2-5 5-5 10a5 5 0 0 0 10 0c0-5-4-8-5-10z"/><path d="M12 9v10"/>',
    moon: '<path d="M16 4a8 8 0 1 0 4 12 6.5 6.5 0 0 1-4-12z"/>',
  };
  const mark = (t) => `<svg viewBox="0 0 24 24" aria-hidden="true">${MARK[t]}</svg>`;

  function festival(P, ch) {
    const seen = new Set();
    const pool = P.wordsOf(ch).filter((w) => FEST[w.fest] && !seen.has(w.image) && seen.add(w.image));
    const list = P.shuffle(pool).slice(0, ch.big ? 5 : 4);
    if (list.length < 2) return;
    const order = ["kimchi", "garlic", "moon"];
    P.add(ch, "check", "Which festival?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-festival">
        ${P.pic(w.image)}
        <div class="pv-text">${P.kicker(`Which festival? ${k + 1} / ${list.length}`, "Lễ hội nào?")}
          <div class="pv-fest-tile${open ? " is-open" : ""}" data-fest="${w.fest}"><p class="pv-fest-word">${P.esc(P.nice(w.word))}</p></div>
          <p class="pv-ask">Kimchi, garlic or moon?</p>${P.vi("Kim chi, tỏi hay trung thu?")}
          <ul class="pv-fest-opts">${order.map((t) => `<li class="f-${t}${open ? (t === w.fest ? " is-right" : " is-out") : ""}">${mark(t)}<b>${FEST[t][0]}</b><span lang="vi">${FEST[t][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(w.word)))}: ${FEST[w.fest][0]}, ${FEST[w.fest][2]}.</p>${P.vi(`${FEST[w.fest][1]}, ${FEST[w.fest][3]}.`)}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${FEST[w.fest][0]}!` : `${w.word}. Which festival is it?`; });
  }

  window.PeaPresent.start({
    chapter: "Panel", chapterVi: "Mảng tranh",
    big: "The mural", bigVi: "Bức tranh tường",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["gold", "chili", "mint", "indigo", "brick", "sage", "rose", "sky"],
    bigTint: "wall",
    asks: {
      1: ["What can you see at the festival?", "Em thấy gì ở lễ hội?"],
      2: ["How is it?", "Nó thế nào?"],
      3: ["What have they done?", "Họ đã làm gì rồi?"],
      4: ["What happened?", "Chuyện gì đã xảy ra?"],
      5: ["What can you eat there?", "Ở đó em ăn được gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What’s in a letter?", "Lá thư có những gì?"],
      8: ["What can you see at the party?", "Em thấy gì ở bữa tiệc?"],
    },
    teams: [["Brushes", "Đội Cọ"], ["Rollers", "Đội Lăn"]],
    /* each panel opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "What has Kate drawn?", titleVi: "Kate đã vẽ gì nhỉ?", at: "50% 40%" },
      2: { image: "assets/img/awful.webp", title: "Is the music amazing or awful?", titleVi: "Nhạc tuyệt vời hay dở tệ?", at: "45% 40%" },
      3: { image: "assets/img/parade.webp", title: "Has the parade finished yet?", titleVi: "Cuộc diễu hành đã kết thúc chưa?", at: "55% 45%" },
      4: { image: "assets/img/future-parade.webp", title: "Have you ever worn a space costume?", titleVi: "Em đã từng mặc đồ phi hành gia chưa?", at: "50% 40%" },
      5: { image: "assets/img/kimchi-festival.webp", title: "Let’s make kimchi together!", titleVi: "Cùng làm kim chi nào!", at: "50% 60%" },
      6: { image: "assets/img/spicy.webp", title: "Too spicy! Would you try it?", titleVi: "Cay quá! Em có dám thử không?", at: "50% 35%" },
      7: { image: "assets/img/garlic-festival.webp", title: "A letter from the Garlic Festival!", titleVi: "Một lá thư từ Lễ hội Tỏi!", at: "50% 45%" },
      8: { image: "assets/img/fireworks.webp", title: "It’s time to celebrate!", titleVi: "Đến giờ ăn mừng rồi!", at: "50% 40%" },
      big: { image: "assets/img/hero.webp", title: "Let’s finish the mural!", titleVi: "Cùng hoàn thành bức tranh tường nào!", at: "60% 45%" },
    },
    intro: { title: ["Today’s mural panel", "Hôm nay mình học gì"], names: { festival: ["Which festival?", "Lễ hội nào?"] } },
    /* the can-do lines that the unit review ticks, one panel at a time */
    goals: {
      1: [["I can ask Who wants to start? and Has she done it yet?", "Em hỏi được Who wants to start? và Has she done it yet?"],
        ["I can tell a plan with going to and say Well done!", "Em nói được kế hoạch với going to và khen bạn bằng Well done!"]],
      2: [["I can describe a festival: amazing, awful, bright, delicious.", "Em miêu tả được lễ hội: amazing, awful, bright, delicious."],
        ["I can make words with -ous: danger → dangerous, fame → famous.", "Em tạo được từ với -ous: danger → dangerous, fame → famous."]],
      3: [["I can say how long with since and for.", "Em nói được đã bao lâu với since và for."],
        ["I can use already, just and yet: I haven’t seen the fireworks yet.", "Em dùng được already, just và yet: I haven’t seen the fireworks yet."]],
      4: [["I can ask Has he ever …? and answer Yes, he has. or No, he hasn’t.", "Em hỏi được Has he ever …? và trả lời Yes, he has. hoặc No, he hasn’t."],
        ["I can use the simple past with a time: We visited Brazil last summer.", "Em dùng được thì quá khứ đơn khi có mốc thời gian: We visited Brazil last summer."]],
      5: [["I can read about three top food festivals.", "Em đọc được bài về ba lễ hội ẩm thực hàng đầu."],
        ["I can say when a festival takes place and how long it lasts.", "Em nói được lễ hội diễn ra khi nào và kéo dài bao lâu."]],
      6: [["I can name food words like spicy, sweet, garlic and filling.", "Em gọi tên được các từ về món ăn như spicy, sweet, garlic và filling."],
        ["I can say I’d like to eat … because …", "Em nói được món mình muốn ăn: I’d like to eat … because …"]],
      7: [["I can name the parts of a letter: the address, the date, Best wishes.", "Em gọi tên được các phần của lá thư: địa chỉ, ngày tháng, lời chào cuối thư."],
        ["I can write a thank-you letter: an amazing, big, new hotel.", "Em viết được thư cảm ơn, xếp tính từ đúng thứ tự: an amazing, big, new hotel."]],
      8: [["I can sing Time to celebrate!", "Em hát được bài Time to celebrate!"],
        ["I can fix mistakes with since, for, yet and the past.", "Em sửa được câu sai với since, for, yet và thì quá khứ."]],
    },
    review: {
      title: ["Mural notes: what we learned", "Ghi chú bức tranh tường: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Finished panels: I can …", "Những mảng tranh đã xong: em làm được …"],
      done: ["The mural is finished!", "Bức tranh tường đã hoàn thành!"],
      doneImage: "assets/img/story-6.webp",
    },
    flow: {
      1: ["cover", "intro", "peek", "story", "structure", "grammar:quick", "missing", "lesson-review"],
      2: ["cover", "intro", "words-a:act", "yesno", "words-b:act", "structure", "grammar:table", "mystery", "lesson-review"],
      3: ["cover", "intro", "structure", "grammar", "words:listen", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "story", "board", "structure", "grammar-intro", "grammar-steps", "chat", "teams", "lesson-review"],
      5: ["cover", "intro", "words:spell", "festival", "structure", "grammar:quick", "odd", "guess:pick", "lesson-review"],
      6: ["cover", "intro", "words-a:listen", "find-a", "words-b:reveal", "festival", "structure", "grammar:table", "flash", "lesson-review"],
      7: ["cover", "intro", "words-a:zoom", "find-a", "words-b:zoom", "structure", "grammar", "match", "peek", "lesson-review"],
      8: ["cover", "intro", "board", "structure", "grammar:quick", "order", "checks", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "festival", "mystery", "checks", "flash", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { story: "stack", quiz: "flip" },
      5: { word: "flip", pattern: "stack" },
      6: { word: "stack", gram: "flip" },
      7: { word: "flip", quiz: "stack" },
      8: { word: "stack", gram: "flip" },
    },
    kinds: {
      festival(P, ch) { festival(P, ch); },     /* which of the three food festivals does this picture belong to? */
    },
    end: "The mural is finished. Great work, everyone!", endVi: "Bức tranh tường đã hoàn thành. Các em làm tốt lắm!",
    home: "The Festival Mural",
  });
})();
