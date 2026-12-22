/* Channel 9 Studio, Family and Friends 4 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a program on tonight's TV guide; each program runs its own way.
   1 Media                the first scene of the story, the words in extreme close-up, the rest of the story, the structure, quick lines, point to it, a flash game
   2 Why do you watch it? act the sentences out, the structure, the grammar block by block, ask and answer, put the lines in order, mystery boxes
   3 How often?           the week strip first (how many screens are on?), the words out of the blur, the structure, the grammar as a pattern table, yes or no, spin the wheel
   4 -er and -or          hear each word before seeing it, the structure, the rule as a pattern table, match, guess the word
   5 Tonight's TV!        a spotlight peek, every word on one board, the structure, quick lines, the bank questions, what's missing
   6 My favorite show     spell the un- words with gaps, the structure, the grammar block by block, say it from the Vietnamese, two teams
   Video wall             the on-air log (every program on one slide), one review slide per program, the week strip, spin,
                          two teams, mixed questions, then the studio check ticks every program
   Every program opens on a full-screen picture with an exciting title and tonight's TV guide (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive);
   the story ends with the whole story on one slide. */
(() => {
  /* the unit's own slide: a show and a week of seven little TVs; the class counts the screens that are on and says how often */
  function weekstrip(P, ch) {
    const D = P.K.data, shows = D.shows || [], often = D.often || [];
    if (!shows.length || !often.length) return;
    /* a fixed set, so a class sees the same show each time */
    const all = [[0, 1], [1, 4], [2, 2], [3, 0], [0, 3], [2, 4]].map(([s, o]) => ({ s: shows[s], o: often[o] })).filter((r) => r.s && r.o);
    const list = ch.big ? all.slice(3, 6) : all.slice(0, 4);
    const LIT = { 1: [0], 2: [1, 4], 3: [0, 2, 4], 5: [0, 1, 2, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6] };
    const say = (r) => `I watch ${r.s.word} ${r.o.word}.`;
    const sayVi = (r) => `Mình xem ${r.s.vi} ${r.o.vi}.`;
    P.add(ch, "check", "How often?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], on = LIT[r.o.days] || [];
      /* the seven TVs sit with the words, so the show's picture can stand full height beside them (immersive) */
      return `<article class="pv-slide pv-week">
        ${P.pic(r.s.image)}
        <div class="pv-text">
          <ol class="pv-week-row${open && ctx.fresh ? " is-new" : ""}" aria-label="${on.length} of 7 days">${Array.from({ length: 7 }, (_, d) => `<li class="${on.includes(d) ? "is-on" : ""}"><span></span></li>`).join("")}</ol>
          <p class="pv-ask">${P.esc(`How often do you watch ${r.s.word}?`)}</p>${P.vi(`Bạn xem ${r.s.vi} bao lâu một lần?`)}
          ${open ? `<p class="pv-week-line">${P.esc(P.nice(say(r)))}</p>${P.vi(sayVi(r))}` : `<p class="pv-week-hint">${P.esc("Count the screens that are on. Say it!")}</p>${P.vi("Đếm số màn hình đang bật. Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 === 0 ? `How often do you watch ${r.s.word}?` : say(r); });
  }

  window.PeaPresent.start({
    chapter: "Program", chapterVi: "Chương trình",
    big: "Video wall", bigVi: "Bức tường TV",
    tints: ["sun", "signal", "teal", "blue", "violet", "lime"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Why?", "Tại sao?"],
      3: ["How often?", "Bao lâu một lần?"],
      4: ["Who is this? -er or -or?", "Đây là ai? Đuôi -er hay -or?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What’s the opposite?", "Từ trái nghĩa là gì?"],
    },
    /* each program opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Can we make our own TV show?", titleVi: "Tụi mình tự làm chương trình TV được không?", at: "45% 45%" },
      2: { image: "assets/img/funny.webp", title: "Why are they laughing?", titleVi: "Sao hai bạn cười vui thế?", at: "50% 45%" },
      3: { image: "assets/img/story-5.webp", title: "How often do you watch TV?", titleVi: "Em xem TV bao lâu một lần?", at: "45% 45%" },
      4: { image: "assets/img/actor.webp", title: "Lights on! Who’s on the stage?", titleVi: "Đèn bật rồi! Ai đang trên sân khấu?", at: "45% 40%" },
      5: { image: "assets/img/prog-super-chefs.webp", title: "What’s on TV tonight?", titleVi: "Tối nay TV chiếu gì?", at: "45% 50%" },
      6: { image: "assets/img/untidy.webp", title: "Oh no! What a messy TV room!", titleVi: "Ôi không! Phòng xem TV bừa bộn quá!", at: "50% 60%" },
      big: { image: "assets/img/video-wall.webp", title: "Switch on every screen!", titleVi: "Bật sáng mọi màn hình nào!", at: "50% 45%" },
    },
    intro: { title: ["Tonight’s TV guide", "Hôm nay mình học gì"], names: { weekstrip: ["A week of screens", "Một tuần màn hình"] } },
    /* the can-do lines that the unit review ticks, one program at a time */
    goals: {
      1: [["I can name ten TV and media words.", "Em gọi tên được mười từ về TV và truyền thông."],
        ["I can say There’s nothing on TV! and Let’s make a TV show!", "Em nói được There’s nothing on TV! và Let’s make a TV show!"]],
      2: [["I can say why with to: I watch cartoons to laugh.", "Em nói được lý do với to: I watch cartoons to laugh."],
        ["I can ask Why do you …? and answer To + a verb.", "Em hỏi được Why do you …? và trả lời To + động từ."]],
      3: [["I can ask How often do you watch …?", "Em hỏi được How often do you watch …?"],
        ["I can answer once a week, twice a week or every day.", "Em trả lời được once a week, twice a week hoặc every day."]],
      4: [["I can read and say words with -er and -or.", "Em đọc được các từ có đuôi -er và -or."],
        ["I can spell mother, doctor and actor.", "Em viết đúng mother, doctor và actor."]],
      5: [["I can find the time and the channel in a TV guide.", "Em tìm được giờ chiếu và kênh trong lịch phát sóng."],
        ["I can ask What time is … on? and answer It’s on at …", "Em hỏi được What time is … on? và trả lời It’s on at …"]],
      6: [["I can make opposites with un-: happy, unhappy.", "Em tạo được từ trái nghĩa với un-: happy, unhappy."],
        ["I can talk about my favorite TV show.", "Em nói được về chương trình TV yêu thích của mình."]],
    },
    review: {
      title: ["On-air log: what we learned", "Nhật ký lên sóng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Studio check: I can …", "Kiểm tra trường quay: em làm được …"],
      done: ["We’re on air!", "Chúng mình lên sóng rồi!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Antennas", "Đội Ăng-ten"], ["Remotes", "Đội Điều khiển"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "structure", "grammar:quick", "find", "flash", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "chat", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "weekstrip", "words:reveal", "structure", "grammar:table", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "words:listen", "structure", "grammar:table", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "board", "structure", "grammar:quick", "checks", "missing", "lesson-review"],
      6: ["cover", "intro", "words:spell", "structure", "grammar", "recall", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "weekstrip", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack" },
      5: { word: "flip", quiz: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      weekstrip(P, ch) { weekstrip(P, ch); },   /* a show + seven little TVs: count the screens, say how often */
    },
    end: "Every screen is on. Channel 9 is on air!", endVi: "Mọi màn hình đã bật. Kênh 9 lên sóng rồi!",
    home: "Channel 9 Studio",
  });
})();
