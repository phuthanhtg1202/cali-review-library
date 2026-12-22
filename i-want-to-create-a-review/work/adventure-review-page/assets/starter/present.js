/* {{TITLE}} presentation mode. The slideshow is ../_kit/present-kit.js: it builds every slide from assets/js/unit.js.
   This file only names the unit's chapters, colours and questions (references/present.md lists every option). */
window.PeaPresent.start({
  chapter: "Lesson", chapterVi: "Bài",           /* what one lesson is called in this story: Trail, Dish, Mission... */
  calm: true,                                    /* calm motion: fades only, nothing springs, pulses or flashes */
  immersive: true,                               /* big pictures: every picture-led slide shows it at full height beside the words */
  tints: ["t1", "t2", "t3", "t4"],               /* one [data-tint] name per lesson, set in assets/css/present.css */
  bigTint: "big",                                /* the tint of the big review at the end */
  asks: {                                        /* the question on each lesson's word slides, by lesson id */
    1: ["What's this?", "Đây là gì?"],
  },
  /* every lesson opens on one full-screen picture (1600 x 900 or more) with an exciting title; at: what stays in view */
  covers: {
    1: { image: "assets/img/HERO.webp", title: "An exciting question?", titleVi: "Một câu hỏi thú vị?", at: "50% 45%" },
    big: { image: "assets/img/HERO.webp", title: "Time for the big review!", titleVi: "Đến giờ ôn tập rồi!", at: "50% 45%" },
  },
  intro: { title: ["Today's plan", "Hôm nay mình học gì"], names: {}, book: {} }, /* names of the unit's own slides; which are the book's parts */
  goals: { 1: [["I can name ...", "Em gọi tên được ..."]] },                     /* can-do lines, ticked in the reviews */
  review: { title: ["What we learned", "Chúng mình đã học gì"], prompt: ["Name them!", "Gọi tên nào!"],
    cando: ["I can ...", "Em làm được ..."], done: ["Great work!", "Giỏi lắm!"] },
  /* Plan each lesson before filling in flow (references/present.md 3): how its words come in, how its grammar
     is shown, its exercises and its game, all different from the other lessons and other units. For example:
       1 ...   act the words out, grammar as a table, odd one out, spin the wheel
       2 ...   all words on one board, grammar first, ask and answer, mystery boxes */
  flow: {
    1: ["cover", "intro", "words:act", "odd", "structure", "grammar:table", "spin", "lesson-review"],
    2: ["cover", "intro", "board", "structure", "grammar", "chat", "mystery", "lesson-review"],
    big: ["cover", "review-map", "review", "teams", "checks", "cando", "end"],
  },
  layouts: {},                                   /* e.g. 2: { word: "stack" }: vary the slide layout per lesson */
  end: "Great work, everyone!", endVi: "Các em làm tốt lắm!",
});
