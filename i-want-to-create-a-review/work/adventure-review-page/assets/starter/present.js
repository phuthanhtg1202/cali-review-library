/* {{TITLE}} presentation mode. The slideshow is ../_kit/present-kit.js: it builds every slide from assets/js/unit.js.
   This file only names the unit's chapters, colours and questions (references/present.md lists every option). */
window.PeaPresent.start({
  chapter: "Lesson", chapterVi: "Bài",           /* what one lesson is called in this story: Trail, Dish, Mission... */
  calm: true,                                    /* calm motion: fades only, nothing springs, pulses or flashes */
  tints: ["t1", "t2", "t3", "t4"],               /* one [data-tint] name per lesson, set in assets/css/present.css */
  bigTint: "big",                                /* the tint of the big review at the end */
  asks: {                                        /* the question on each lesson's word slides, by lesson id */
    1: ["What's this?", "Đây là gì?"],
  },
  /* Plan each lesson before filling in flow (references/present.md 3): how its words come in, how its grammar
     is shown, its exercises and its game, all different from the other lessons and other units. For example:
       1 ...   act the words out, grammar as a table, odd one out, spin the wheel
       2 ...   all words on one board, grammar first, ask and answer, mystery boxes */
  flow: {
    1: ["cover", "words:act", "odd", "structure", "grammar:table", "spin"],
    2: ["cover", "board", "structure", "grammar", "chat", "mystery"],
    big: ["cover", "recap", "teams", "checks", "end"],
  },
  layouts: {},                                   /* e.g. 2: { word: "stack" }: vary the slide layout per lesson */
  end: "Great work, everyone!", endVi: "Các em làm tốt lắm!",
});
