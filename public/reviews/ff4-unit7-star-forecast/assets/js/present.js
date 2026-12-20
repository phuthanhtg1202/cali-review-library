/* Star Forecast, Family and Friends 4 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a planet on the orbit; each planet runs in its own way.
   1 Space               the first page of the observation log, close-ups of the space words, the rest of the story, all words on one sky, the structure, quick lines, a flash game
   2 Will it happen?     the forecast telescope first (yes or no?), act the sentences out, the structure, the grammar block by block, ask and answer, mystery boxes
   3 When will it happen? hear each time word before seeing it, the structure, the grammar as a pattern table, put the plan in order, spin the wheel
   4 au, aw, or          spell the words with gaps, the structure, the rule, the blending steps, odd one out, guess the word
   5 The Future forum    a spotlight peek, the words out of the blur, the structure, the grammar, yes or no, what’s missing
   6 My future           half the words out of the blur, match, the other half in close-up, the structure, quick lines, the bank questions, two teams
   Launch pad            the forecast telescope, a line from every planet, spin, two teams, mixed questions */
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
      1: ["cover", "story-a", "words:zoom", "story-b", "board", "structure", "grammar:quick", "flash"],
      2: ["cover", "forecast", "words:act", "structure", "grammar", "chat", "mystery"],
      3: ["cover", "words:listen", "structure", "grammar:table", "order", "spin"],
      4: ["cover", "words:spell", "structure", "grammar-intro", "grammar-steps", "odd", "guess"],
      5: ["cover", "peek", "words:reveal", "structure", "grammar", "yesno", "missing"],
      6: ["cover", "words-a:reveal", "match", "words-b:zoom", "structure", "grammar:quick", "checks", "teams"],
      big: ["cover", "forecast", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "flip" },
    },
    kinds: {
      forecast(P, ch) { forecast(P, ch); },   /* a forecast through the telescope: will it happen? */
    },
    end: "Three, two, one, zero. Lift-off! See you on the moon!", endVi: "Ba, hai, một, không. Cất cánh! Hẹn gặp trên mặt trăng!",
    home: "Star Forecast",
  });
})();
