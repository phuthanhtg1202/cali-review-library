/* Billy’s Dinner Table, Family and Friends 1 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one plate on the family table, and each plate is served its own way.
   1 Dinnertime!       the food comes out of the blur, the story, the structure, whole sentences, the smiley plate, what’s missing
   2 Do you like it?   the smiley plate first, the words acted out, the structure, the grammar built block by block, ask and answer, spin
   3 Drink your milk!  hear the drinks first, the structure, the grammar as a pattern table, odd one out, a flash game
   4 Ken’s red pen     spell the words, the structure, the e sound as a pattern table, match, guess the word
   5 The Cali Café     the whole menu on one board, the structure, the grammar block by block, yes or no, mystery boxes
   6 At the café       spotlight peek, close-ups, the structure, whole sentences, put them in order, two teams
   Lunch tray          the smiley plate with every food, a line from every plate, spin, mixed questions */
(() => {
  /* the unit's own slide: a food on a plate, "Do you like …?"; then the two faces, and the class answers */
  const FOOD = new Set(["rice", "meat", "carrots", "yogurt", "fish", "bread", "ice cream", "tomatoes", "milk", "juice", "water", "hot chocolate", "tea", "eggs",
    "apple juice", "orange juice", "apple", "banana", "grapes", "sandwich", "sundae"]);
  const SMILE = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffb238" stroke="#1b2a38" stroke-width="2"/><circle cx="14" cy="16" r="2.4" fill="#1b2a38"/><circle cx="26" cy="16" r="2.4" fill="#1b2a38"/><path d="M12 24q8 8 16 0" fill="none" stroke="#1b2a38" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const FROWN = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#9ad1f5" stroke="#1b2a38" stroke-width="2"/><circle cx="14" cy="16" r="2.4" fill="#1b2a38"/><circle cx="26" cy="16" r="2.4" fill="#1b2a38"/><path d="M12 29q8 -8 16 0" fill="none" stroke="#1b2a38" stroke-width="2.6" stroke-linecap="round"/></svg>';

  function plate(P, ch) {
    const pool = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch);
    const seen = new Set();
    let list = pool.filter((w) => FOOD.has(String(w.word).toLowerCase()) && !seen.has(w.word) && seen.add(w.word));
    if (list.length < 2) list = P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)).filter((w) => FOOD.has(String(w.word).toLowerCase()) && !seen.has(w.word) && seen.add(w.word));
    list = P.shuffle(list).slice(0, ch.big ? 4 : 3);
    if (list.length < 2) return;
    const drink = (w) => ["milk", "juice", "water", "hot chocolate", "tea", "apple juice", "orange juice"].includes(String(w.word).toLowerCase());
    P.add(ch, "check", "The smiley plate", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-plate">
        <div class="pv-plate-dish">${P.pic(w.image)}</div>
        <div class="pv-text">
          <p class="pv-ask">Do you like ${P.esc(P.nice(w.word))}?</p>${P.vi(`Em có thích ${w.vi} không?`)}
          <ul class="pv-plate-faces">
            <li class="${open ? "is-shown" : "is-wait"}">${SMILE}<b>Yes, I do.</b><span lang="vi">Có, mình thích.</span></li>
            <li class="${open ? "is-shown" : "is-wait"}">${FROWN}<b>No, I don’t.</b><span lang="vi">Không, mình không thích.</span></li></ul>
          ${open ? `<p class="pv-plate-tip">${drink(w) ? "Drink your" : "Eat your"} ${P.esc(P.nice(w.word))}!</p>` : `<p class="pv-plate-tip">Thumbs up or thumbs down? <span lang="vi">Giơ ngón cái lên hay xuống?</span></p>`}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `Yes, I do. No, I don’t.` : `Do you like ${w.word}?`; });
  }

  window.PeaPresent.start({
    chapter: "Plate", chapterVi: "Đĩa",
    big: "Lunch tray", bigVi: "Khay cơm",
    tints: ["yolk", "tomato", "leaf", "milk", "carrot", "plum"],
    bigTint: "gingham",
    calm: true,
    rate: 0.8,
    asks: {
      1: ["What food is it?", "Đây là món gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What drink is it?", "Đây là đồ uống gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s on the menu?", "Trong thực đơn có gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    teams: [["Spoons", "Đội Thìa"], ["Forks", "Đội Nĩa"]],
    flow: {
      1: ["cover", "words:reveal", "story", "structure", "grammar:quick", "plate", "missing"],
      2: ["cover", "plate", "words:act", "structure", "grammar", "chat", "spin"],
      3: ["cover", "words:listen", "structure", "grammar:table", "odd", "flash"],
      4: ["cover", "words:spell", "structure", "grammar:table", "match", "guess"],
      5: ["cover", "board", "structure", "grammar", "yesno", "mystery"],
      6: ["cover", "peek", "words:zoom", "structure", "grammar:quick", "order", "teams"],
      big: ["cover", "plate", "recap", "spin", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", gram: "stack" },
      5: { word: "stack" },
      6: { word: "flip", quiz: "flip" },
    },
    kinds: {
      plate(P, ch) { plate(P, ch); },   /* a food on the smiley plate: Do you like …? Yes, I do / No, I don’t */
    },
    end: "The lunch tray is full. Enjoy your meal, everyone!", endVi: "Khay cơm đã đầy. Chúc cả lớp ăn ngon miệng!",
    home: "Billy’s Dinner Table",
  });
})();
