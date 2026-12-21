/* Channel 9 Studio, Family and Friends 4 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a program on tonight's TV guide; each program runs its own way.
   1 Media                the first scene of the story, the words in extreme close-up, the rest of the story, the structure, quick lines, point to it, a flash game
   2 Why do you watch it? act the sentences out, the structure, the grammar block by block, ask and answer, put the lines in order, mystery boxes
   3 How often?           the week strip first (how many screens are on?), the words out of the blur, the structure, the grammar as a pattern table, yes or no, spin the wheel
   4 -er and -or          hear each word before seeing it, the structure, the rule as a pattern table, match, guess the word
   5 Tonight's TV!        a spotlight peek, every word on one board, the structure, quick lines, the bank questions, what's missing
   6 My favorite show     spell the un- words with gaps, the structure, the grammar block by block, say it from the Vietnamese, two teams
   Video wall             the week strip, a line from every program, spin, two teams, mixed questions */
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
      return `<article class="pv-slide pv-week">
        <div class="pv-week-show">${P.pic(r.s.image)}</div>
        <ol class="pv-week-row${open && ctx.fresh ? " is-new" : ""}" aria-label="${on.length} of 7 days">${Array.from({ length: 7 }, (_, d) => `<li class="${on.includes(d) ? "is-on" : ""}"><span></span></li>`).join("")}</ol>
        <div class="pv-text"><p class="pv-ask">${P.esc(`How often do you watch ${r.s.word}?`)}</p>${P.vi(`Bạn xem ${r.s.vi} bao lâu một lần?`)}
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
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Why?", "Tại sao?"],
      3: ["How often?", "Bao lâu một lần?"],
      4: ["Who is this? -er or -or?", "Đây là ai? Đuôi -er hay -or?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What’s the opposite?", "Từ trái nghĩa là gì?"],
    },
    teams: [["Antennas", "Đội Ăng-ten"], ["Remotes", "Đội Điều khiển"]],
    flow: {
      1: ["cover", "story-a", "words:zoom", "story-b", "structure", "grammar:quick", "find", "flash"],
      2: ["cover", "words:act", "structure", "grammar", "chat", "order", "mystery"],
      3: ["cover", "weekstrip", "words:reveal", "structure", "grammar:table", "yesno", "spin"],
      4: ["cover", "words:listen", "structure", "grammar:table", "match", "guess"],
      5: ["cover", "peek", "board", "structure", "grammar:quick", "checks", "missing"],
      6: ["cover", "words:spell", "structure", "grammar", "recall", "teams"],
      big: ["cover", "weekstrip", "recap", "spin", "teams", "checks", "end"],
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
