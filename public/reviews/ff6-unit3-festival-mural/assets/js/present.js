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
   The mural            every panel's rule, which festival?, mystery tins, mixed questions, a flash game, the end */
(() => {
  /* the unit's own slide: one picture, three festival badges (Kimchi, Garlic, Moon). Which festival is it from? */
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
        <div class="pv-fest-tile${open ? " is-open" : ""}" data-fest="${w.fest}">${P.pic(w.image)}<p class="pv-fest-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text">${P.kicker(`Which festival? ${k + 1} / ${list.length}`, "Lễ hội nào?")}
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
    flow: {
      1: ["cover", "peek", "story", "structure", "grammar:quick", "missing"],
      2: ["cover", "words-a:act", "yesno", "words-b:act", "structure", "grammar:table", "mystery"],
      3: ["cover", "structure", "grammar", "words:listen", "order", "spin"],
      4: ["cover", "story", "board", "structure", "grammar-intro", "grammar-steps", "chat", "teams"],
      5: ["cover", "words:spell", "festival", "structure", "grammar:quick", "odd", "guess:pick"],
      6: ["cover", "words-a:listen", "find-a", "words-b:reveal", "festival", "structure", "grammar:table", "flash"],
      7: ["cover", "words-a:zoom", "find-a", "words-b:zoom", "structure", "grammar", "match", "peek"],
      8: ["cover", "board", "structure", "grammar:quick", "order", "checks", "guess"],
      big: ["cover", "recap", "festival", "mystery", "checks", "flash", "end"],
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
