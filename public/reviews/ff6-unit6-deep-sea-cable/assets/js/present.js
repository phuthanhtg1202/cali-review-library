/* Deep-Sea Cable, Family and Friends 6 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a repeater station on the Internet cable under the sea; each station opens in its own way.
   1 You’ve won!           the story opens, the phrases in close-up, the rest of the story, quick grammar, yes or no, a flash game
   2 Computer verbs        act out half the verbs, a picture comes down the cable, spell the rest, the grammar built block by block, match, two teams
   3 The museum trip       all the trip words on one board, the rule before the examples, the steps, ask and answer, mystery boxes
   4 Fix Chip!             a spotlight peek, the repairs come out of the blur, the passive as a pattern table, put it in order, guess the word
   5 Computers: fun facts  a picture comes down the cable, hear each word first, quick grammar, odd one out, spin the wheel
   6 Online every day?     hear half the words, point to it, close-ups, ask and answer, grammar block by block, what’s missing
   7 My research report    spell the words, the rule first, the steps, match, say it from the Vietnamese, the bank’s questions
   8 Power-up review       act the words, fix the sentence as a table, yes or no, odd one out, a picture comes down the cable
   Repair dive             a picture comes down the cable, a line from every station, spin, two teams, mixed questions */
(() => {
  /* the unit’s own slide: a picture arrives down the cable, a bit more each step, until the class can name it */
  const STAGES = [25, 60, 100];
  function signal(P, ch) {
    const seen = new Set();
    const list = P.shuffle(P.wordsOf(ch).filter((w) => !w.scene && !seen.has(w.image) && seen.add(w.image))).slice(0, ch.big ? 3 : 2);
    if (!list.length) return;
    P.add(ch, "check", "Incoming signal", list.length * STAGES.length, (ctx) => {
      const k = Math.floor(ctx.f / STAGES.length), s = ctx.f % STAGES.length, pct = STAGES[s], w = list[k], done = pct === 100;
      return `<article class="pv-slide pv-signal">
        <div class="pv-load-screen"><div class="pv-load-pic" style="--hide:${100 - pct}%">${P.pic(w.image)}</div></div>
        <div class="pv-text">${P.kicker(`Incoming signal ${k + 1} / ${list.length}`, "Tín hiệu đang đến")}
          <div class="pv-load-bar" role="img" aria-label="${pct}% arrived"><span style="width:${pct}%"></span></div>
          <p class="pv-load-pct">${pct}%</p>
          ${done ? `<p class="pv-load-word">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi)}` : `<p class="pv-ask">What is it?</p>${P.vi("Đó là gì? Đoán trước khi hình đến đủ!")}`}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / STAGES.length)]; return f % STAGES.length === STAGES.length - 1 ? w.word : "What is it?"; });
  }

  window.PeaPresent.start({
    chapter: "Station", chapterVi: "Trạm",
    big: "Repair dive", bigVi: "Lặn sửa cáp",
    calm: true,
    tints: ["amber", "sea", "pink", "violet", "amber", "sea", "pink", "violet"],
    bigTint: "abyss",
    asks: {
      1: ["What happens in the story?", "Chuyện gì xảy ra trong truyện?"],
      2: ["What can you do on a computer?", "Em làm được gì trên máy tính?"],
      3: ["What will happen on the trip?", "Chuyến đi sẽ có gì?"],
      4: ["What has happened to Chip?", "Chip đã bị làm sao?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What do you do online?", "Em làm gì trên mạng?"],
      7: ["What’s in a report?", "Báo cáo có những gì?"],
      8: ["What can you see?", "Em thấy gì?"],
    },
    teams: [["Dolphins", "Đội Cá Heo"], ["Turtles", "Đội Rùa Biển"]],
    flow: {
      1: ["cover", "story-a", "words:zoom", "story-b", "structure", "grammar:quick", "yesno", "flash"],
      2: ["cover", "words-a:act", "signal", "words-b:spell", "structure", "grammar", "match", "teams"],
      3: ["cover", "board", "structure", "grammar-intro", "grammar-steps", "chat", "mystery"],
      4: ["cover", "peek", "words:reveal", "structure", "grammar:table", "order", "guess"],
      5: ["cover", "signal", "words:listen", "structure", "grammar:quick", "odd", "spin"],
      6: ["cover", "words-a:listen", "find", "words-b:zoom", "chat", "structure", "grammar", "missing"],
      7: ["cover", "words:spell", "grammar-intro", "structure", "grammar-steps", "match", "recall", "checks"],
      8: ["cover", "words:act", "structure", "grammar:table", "yesno", "odd", "signal"],
      big: ["cover", "signal", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "flip" },
      3: { board: "stack", gram: "stack" },
      4: { word: "stack", pattern: "flip" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", chat: "flip" },
      7: { word: "flip", gram: "flip" },
      8: { word: "stack", pattern: "stack" },
    },
    kinds: {
      signal(P, ch) { signal(P, ch); },   /* a picture arrives down the cable, step by step */
    },
    end: "The cable is mended and the message has arrived. Great work, everyone!", endVi: "Dây cáp đã nối xong và tin nhắn đã đến nơi. Cả lớp làm tốt lắm!",
    home: "Deep-Sea Cable",
  });
})();
