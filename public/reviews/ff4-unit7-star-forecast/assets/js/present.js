/* Star Forecast, Family and Friends 4 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a planet on the orbit; each planet runs in its own way.
   1 Space               the first page of the observation log, close-ups of the space words, the rest of the story, all words on one sky, the structure, quick lines, a flash game
   2 Will it happen?     the forecast telescope first (yes or no?), act the sentences out, the structure, the grammar block by block, ask and answer, mystery boxes
   3 When will it happen? hear each time word before seeing it, the structure, the grammar as a pattern table, put the plan in order, spin the wheel
   4 au, aw, or          spell the words with gaps, the structure, the rule, the blending steps, odd one out, guess the word
   5 The Future forum    a spotlight peek, the words out of the blur, the structure, the grammar, yes or no, what’s missing
   6 My future           half the words out of the blur, match, the other half in close-up, the structure, quick lines, the bank questions, two teams
   Every planet opens on a full-screen picture with an exciting title, then tonight's star chart: the screen in four picture quarters, one per part of the lesson.
   Word and story slides are full-screen pictures with the words on them; the story ends with the whole story on one slide;
   every planet ends with its own review (name the pictures, then the key lines).
   Launch pad            the mission log (every planet on one slide), one review slide per planet (name the pictures,
                         the key lines, the can-do ticks), the forecast telescope, spin, two teams, mixed questions,
                         then the launch checklist ticks every planet and the rocket is ready for lift-off */
(() => {
  /* the unit's own slide: a forecast through the telescope; the class says "Yes, it will!" or "No, it won't!" before the answer */
  function forecast(P, ch) {
    const list = (P.K.data.forecasts || []).slice(0, ch.big ? 3 : 5);
    if (!list.length) return;
    P.add(ch, "check", "Forecast", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-forecast">
        <div class="pv-lens">${P.pic(r.image)}${open ? `<span class="pv-lens-mark${r.yes ? " is-yes" : " is-no"}${ctx.fresh ? " is-new" : ""}" aria-hidden="true">${r.yes ? "✓" : "✕"}</span>` : ""}</div>
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(r.q))}</p>${P.vi(r.qVi)}
          ${open ? `<p class="pv-forecast-line">${P.esc(P.nice(r.a))}</p>${P.vi(r.aVi)}` : `<p class="pv-forecast-hint">${P.esc("Yes, it will! or No, it won’t! Say it!")}</p>${P.vi("Có hay không? Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 === 0 ? r.q : r.a; });
  }

  window.PeaPresent.start({
    chapter: "Planet", chapterVi: "Hành tinh",
    big: "Launch pad", bigVi: "Bệ phóng",
    tints: ["gold", "rose", "aqua", "lilac", "sun", "ice"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* word and story pictures fill the screen, the words on them */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Will it happen?", "Chuyện đó sẽ xảy ra chứ?"],
      3: ["When?", "Khi nào?"],
      4: ["What’s this? au, aw or or?", "Đây là gì? au, aw hay or?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["Which two words?", "Ghép từ hai từ nào?"],
    },
    teams: [["Rockets", "Đội Tên lửa"], ["Comets", "Đội Sao chổi"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "board", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "forecast", "words:act", "structure", "grammar", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar:table", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar-intro", "grammar-steps", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "structure", "grammar", "yesno", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:zoom", "structure", "grammar:quick", "checks", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "forecast", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "flip" },
    },
    /* the lesson's opening (intro: tonight's star chart) and the end-of-unit review (its can-do lines come from goals) */
    /* each planet opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/travel.webp", title: "Blast off into space!", titleVi: "Cùng bay vào vũ trụ!", at: "50% 42%" },
      2: { image: "assets/img/mars.webp", title: "Will we go to Mars?", titleVi: "Chúng ta sẽ lên sao Hỏa chứ?", at: "50% 40%" },
      3: { image: "assets/img/moon-landing.webp", title: "Countdown to the moon!", titleVi: "Đếm ngược tới mặt trăng!", at: "45% 45%" },
      4: { image: "assets/img/paw.webp", title: "Paws, sauce and horses!", titleVi: "Bàn chân, nước sốt và chú ngựa!", at: "55% 38%" },
      5: { image: "assets/img/flying-car.webp", title: "Will cars fly one day?", titleVi: "Một ngày nào đó ô tô sẽ bay?", at: "50% 35%" },
      6: { image: "assets/img/will-astronaut.webp", title: "Dream big: my future!", titleVi: "Ước mơ lớn: tương lai của em!", at: "45% 38%" },
      big: { image: "assets/img/launch-pad.webp", title: "Ready for launch!", titleVi: "Sẵn sàng phóng!", at: "50% 55%" },
    },
    intro: { title: ["Tonight’s star chart", "Hôm nay mình học gì"], names: { forecast: ["Forecast telescope", "Kính dự báo"] } },
    goals: {
      1: [["I can name ten space words.", "Em gọi tên được mười từ về vũ trụ."],
        ["I can say Look at the stars! and I want to be an astronaut.", "Em nói được Look at the stars! và I want to be an astronaut."]],
      2: [["I can say what will and won’t happen.", "Em nói được điều sẽ xảy ra và sẽ không xảy ra."],
        ["I can ask Will …? and answer Yes, … will. or No, … won’t.", "Em hỏi được Will …? và trả lời Yes, … will. hoặc No, … won’t."]],
      3: [["I can say when: tomorrow, next week, in two weeks.", "Em nói được khi nào: tomorrow, next week, in two weeks."],
        ["I can sing A trip to the moon!", "Em hát được bài A trip to the moon!"]],
      4: [["I can read and say words with au, aw and or.", "Em đọc được các từ có au, aw và or."],
        ["I can sort sauce, saw and horse by their spelling.", "Em xếp được sauce, saw, horse theo cách viết."]],
      5: [["I can read children’s predictions on a forum.", "Em đọc được những dự đoán của các bạn trên diễn đàn."],
        ["I can say I think … will … and I don’t think so.", "Em nói được I think … will … và I don’t think so."]],
      6: [["I can turn notes into a sentence about the future.", "Em viết được ghi chú thành câu về tương lai."],
        ["I can make compound nouns like sun + flower.", "Em ghép được danh từ như sun + flower."]],
    },
    review: {
      title: ["Mission log: what we learned", "Nhật ký chuyến bay: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Launch checklist: I can …", "Kiểm tra trước khi phóng: em làm được …"],
      done: ["Ready for lift-off!", "Sẵn sàng cất cánh!"],
      doneImage: "assets/img/launch-pad.webp",
    },
    kinds: {
      forecast(P, ch) { forecast(P, ch); },   /* a forecast through the telescope: will it happen? */
    },
    end: "Three, two, one, zero. Lift-off! See you on the moon!", endVi: "Ba, hai, một, không. Cất cánh! Hẹn gặp trên mặt trăng!",
    home: "Star Forecast",
  });
})();
