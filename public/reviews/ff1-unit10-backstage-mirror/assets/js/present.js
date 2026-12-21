/* Backstage Mirror, Family and Friends 1 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one costume on the rail, and each one is tried on its own way.
   1 Hair words         the first story photo, close-ups of the hair, who is in the mirror?, the rest of the story, the structure, quick lines, a flash game
   2 has / doesn’t have the structure first, the grammar as a pattern table, all the friends on one board, the mirror, yes or no, mystery boxes
   3 Shapes             the shapes come out of the blur, odd one out, the structure, the grammar steps, spin the wheel
   4 The th sound       spell the words, the structure, the sounds built piece by piece, match, guess the word
   5 Katie’s friends    a spotlight peek, the words one by one, the structure, quick lines, put it in order, what’s missing
   6 Who is it?         everything on one board, the mirror, the structure, the grammar, ask and answer, find it, peek
   7 Getting dressed    act the clothes out, the structure, quick lines, match, two teams
   Cast list            who is in the mirror?, a line from every costume, mixed questions, mystery boxes */
(() => {
  /* the unit's own slide: a friend behind the misty dressing-room mirror. First the clue (the model sentence),
     then the mist clears and the word comes. Words with a he / she / it sentence only. */
  const clueOf = (w) => /\b(He|She|It) (has|doesn’t|’s|is)\b/.test(w.model || "") || /\b(He’s|She’s|It’s)\b/.test(w.model || "");
  function mirror(P, ch) {
    const pool = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch);
    const seen = new Set();
    const list = P.shuffle(pool.filter((w) => w.image && clueOf(w) && !seen.has(w.image) && seen.add(w.image))).slice(0, ch.big ? 4 : 3);
    if (list.length < 2) return;
    P.add(ch, "check", "Who is in the mirror?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-mirror">
        <div class="pv-mirror-frame${open ? " is-clear" : ""}"><span class="pv-mirror-bulbs" aria-hidden="true"></span><div class="pv-mirror-glass">${P.pic(w.image)}</div></div>
        <div class="pv-text">
          <p class="pv-kicker">Who is in the mirror? <span lang="vi">Ai ở trong gương?</span></p>
          <p class="pv-mirror-clue">${P.esc(P.nice(w.model))}</p>${P.vi(w.modelVi)}
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi)}` : `<p class="pv-mirror-wait">Say it! <span lang="vi">Em nói đi!</span></p>`}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}!` : `${w.model} Who is in the mirror?`; });
  }

  window.PeaPresent.start({
    chapter: "Costume", chapterVi: "Trang phục",
    big: "Cast list", bigVi: "Danh sách diễn viên",
    tints: ["gold", "rose", "violet", "red", "plum", "teal", "pink"],
    bigTint: "curtain",
    calm: true,
    asks: {
      1: ["What hair is it?", "Đây là mái tóc thế nào?"],
      2: ["What does he or she have?", "Bạn ấy có gì?"],
      3: ["What shape is it?", "Đây là hình gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["Who is it?", "Đây là ai?"],
      6: ["What’s this?", "Đây là gì?"],
      7: ["What do you put on?", "Em mặc gì vào?"],
    },
    teams: [["Stars", "Đội Ngôi Sao"], ["Spotlights", "Đội Đèn Sân Khấu"]],
    flow: {
      1: ["cover", "story-a", "words:zoom", "mirror", "story-b", "structure", "grammar:quick", "flash"],
      2: ["cover", "structure", "grammar:table", "board", "mirror", "yesno", "mystery"],
      3: ["cover", "words:reveal", "odd", "structure", "grammar-steps", "spin"],
      4: ["cover", "words:spell", "structure", "grammar", "match", "guess"],
      5: ["cover", "peek", "words", "structure", "grammar:quick", "order", "missing"],
      6: ["cover", "board", "mirror", "structure", "grammar", "chat", "find-a", "peek-a"],
      7: ["cover", "words:act", "structure", "grammar:quick", "match", "teams"],
      big: ["cover", "mirror", "recap", "checks", "mystery", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip", word: "flip" },
      3: { word: "stack", gram: "stack" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "flip" },
      7: { word: "stack", quiz: "stack" },
    },
    kinds: {
      mirror(P, ch) { mirror(P, ch); },   /* a friend behind the misty bulb mirror: hear the clue, then the mist clears */
    },
    end: "Curtain up! The whole cast is ready. Great work, everyone!", endVi: "Kéo màn nào! Cả đoàn đã sẵn sàng. Cả lớp giỏi lắm!",
    home: "Backstage Mirror",
  });
})();
