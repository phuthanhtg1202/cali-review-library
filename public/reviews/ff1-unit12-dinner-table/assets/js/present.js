/* Billy’s Dinner Table, Family and Friends 1 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one plate on the family table, and each plate is served its own way.
   1 Dinnertime!       the food comes out of the blur, the story, the structure, whole sentences, the smiley plate, what’s missing
   2 Do you like it?   the smiley plate first, the words acted out, the structure, the grammar built block by block, ask and answer, spin
   3 Drink your milk!  hear the drinks first, the structure, the grammar as a pattern table, odd one out, a flash game
   4 Ken’s red pen     spell the words, the structure, the e sound as a pattern table, match, guess the word
   5 The Cali Café     the whole menu on one board, the structure, the grammar block by block, yes or no, mystery boxes
   6 At the café       spotlight peek, close-ups, the structure, whole sentences, put them in order, two teams
   Lunch tray          the tray map (every plate on one slide), one review slide per plate, the smiley plate with every food,
                       spin, mixed questions, then the clean-plate check ticks every plate
   Every plate opens on a full-screen picture with an exciting title and what's on the table today (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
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
      /* the food leads the slide (full height when immersive); the faces sit with the question */
      return `<article class="pv-slide pv-plate">
        ${P.pic(w.image)}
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
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What food is it?", "Đây là món gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What drink is it?", "Đây là đồ uống gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s on the menu?", "Trong thực đơn có gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    /* each plate opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Oh no! No carrots for Billy!", titleVi: "Ôi không! Billy không ăn cà rốt!", at: "50% 45%" },
      2: { image: "assets/img/story-2.webp", title: "Do you like yogurt?", titleVi: "Em có thích sữa chua không?", at: "55% 50%" },
      3: { image: "assets/img/song-3.webp", title: "Don’t be late for school!", titleVi: "Đừng đến trường muộn nhé!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "Where’s Ken’s red pen?", titleVi: "Bút đỏ của Ken đâu rồi?", at: "45% 50%" },
      5: { image: "assets/img/sally.webp", title: "I’m hungry! Let’s look at the menu!", titleVi: "Đói quá! Cùng xem thực đơn nào!", at: "50% 40%" },
      6: { image: "assets/img/cafe-dad.webp", title: "Lily, do you like ice cream?", titleVi: "Lily ơi, con có thích kem không?", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Dinner is ready! Sit down!", titleVi: "Bữa tối xong rồi! Ngồi vào bàn nào!", at: "50% 50%" },
    },
    intro: { title: ["On the table today", "Hôm nay mình học gì"], names: { plate: ["The smiley plate", "Đĩa mặt cười"] } },
    /* the can-do lines that the unit review ticks, one plate at a time */
    goals: {
      1: [["I can name six foods.", "Em gọi tên được sáu món ăn."],
        ["I can say Here’s your yogurt.", "Em nói được Here’s your yogurt."]],
      2: [["I can ask Do you like ice cream?", "Em hỏi được Do you like ice cream?"],
        ["I can say Yes, I do. or No, I don’t.", "Em trả lời được Yes, I do. hoặc No, I don’t."]],
      3: [["I can name five drinks.", "Em gọi tên được năm đồ uống."],
        ["I can say Drink your milk!", "Em nói được Drink your milk!"]],
      4: [["I can say bed, pen, red.", "Em đọc được bed, pen, red."],
        ["I can find words that rhyme: hat, cat.", "Em tìm được từ cùng vần: hat, cat."]],
      5: [["I can read the Cali Café menu.", "Em đọc được thực đơn quán Cali Café."],
        ["I can say I like rice, but I don’t like fish.", "Em nói được I like rice, but I don’t like fish."]],
      6: [["I can hear what Lily likes.", "Em nghe được Lily thích món gì."],
        ["I can say don’t, isn’t, aren’t.", "Em nói được don’t, isn’t, aren’t."]],
    },
    review: {
      title: ["Lunch tray: what we learned", "Khay cơm: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Clean plate: I can …", "Ăn sạch đĩa: em làm được …"],
      done: ["Yum! The tray is full!", "Ngon quá! Khay cơm đầy rồi!"],
      doneImage: "assets/img/like.webp",
    },
    teams: [["Spoons", "Đội Thìa"], ["Forks", "Đội Nĩa"]],
    flow: {
      1: ["cover", "intro", "words:reveal", "story", "structure", "grammar:quick", "plate", "missing", "lesson-review"],
      2: ["cover", "intro", "plate", "words:act", "structure", "grammar", "chat", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar:table", "odd", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:table", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "board", "structure", "grammar", "yesno", "mystery", "lesson-review"],
      6: ["cover", "intro", "peek", "words:zoom", "structure", "grammar:quick", "order", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "plate", "spin", "checks", "cando", "end"],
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
