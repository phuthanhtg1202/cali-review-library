/* Backstage Mirror, Family and Friends 1 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one costume on the rail, and each one is tried on its own way.
   1 Hair words         the first story photo, close-ups of the hair, who is in the mirror?, the rest of the story, the structure, quick lines, a flash game
   2 has / doesn’t have the structure first, the grammar as a pattern table, all the friends on one board, the mirror, yes or no, mystery boxes
   3 Shapes             the shapes come out of the blur, odd one out, the structure, the grammar steps, spin the wheel
   4 The th sound       spell the words, the structure, the sounds built piece by piece, match, guess the word
   5 Katie’s friends    a spotlight peek, the words one by one, the structure, quick lines, put it in order, what’s missing
   6 Who is it?         everything on one board, the mirror, the structure, the grammar, ask and answer, find it, peek
   7 Getting dressed    act the clothes out, the structure, quick lines, match, two teams
   Cast list            show notes (every costume on one slide), one review slide per costume, who is in the mirror?,
                        mixed questions, mystery boxes, then the dress rehearsal ticks every costume
   Every costume opens on a full-screen picture with a short title and tonight's show (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive);
   the story ends with the whole story on one slide. */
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
      /* the misty picture is the mirror itself, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-mirror">
        ${P.pic(w.image, undefined, open ? " pv-mirror-pic is-clear" : " pv-mirror-pic")}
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
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What hair is it?", "Đây là mái tóc thế nào?"],
      2: ["What does he or she have?", "Bạn ấy có gì?"],
      3: ["What shape is it?", "Đây là hình gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["Who is it?", "Đây là ai?"],
      6: ["What’s this?", "Đây là gì?"],
      7: ["What do you put on?", "Em mặc gì vào?"],
    },
    /* each costume opens on one full-screen picture with a short, exciting title */
    covers: {
      1: { image: "assets/img/story-2.webp", title: "Who is your new friend?", titleVi: "Bạn mới của em là ai?", at: "45% 45%" },
      2: { image: "assets/img/talk.webp", title: "Who has black hair?", titleVi: "Ai có tóc đen?", at: "50% 35%" },
      3: { image: "assets/img/shapes-party.webp", title: "It’s a shape party!", titleVi: "Tiệc của các hình!", at: "50% 50%" },
      4: { image: "assets/img/theo-bath.webp", title: "Splash! Theo’s in the bath!", titleVi: "Tõm! Bé Theo trong bồn tắm!", at: "40% 30%" },
      5: { image: "assets/img/park-photo.webp", title: "Who is in the photo?", titleVi: "Ai ở trong ảnh?", at: "50% 45%" },
      6: { image: "assets/img/schoolyard.webp", title: "Who is it? Guess!", titleVi: "Đó là ai? Đoán xem!", at: "50% 55%" },
      7: { image: "assets/img/kate-bed.webp", title: "Wake up! Get dressed!", titleVi: "Dậy đi! Mặc quần áo nào!", at: "50% 30%" },
      big: { image: "assets/img/story-4.webp", title: "Meet the whole cast!", titleVi: "Gặp cả đoàn diễn nào!", at: "50% 50%" },
    },
    intro: { title: ["Tonight’s show", "Hôm nay mình học gì"], names: { mirror: ["Magic mirror", "Gương thần"] } },
    /* the can-do lines that the unit review ticks, one costume at a time */
    goals: {
      1: [["I can say long, short and curly.", "Em nói được long, short và curly."],
        ["I can say She has curly hair.", "Em nói được She has curly hair."]],
      2: [["I can say He has blue eyes.", "Em nói được He has blue eyes."],
        ["I can say She doesn’t have black hair.", "Em nói được She doesn’t have black hair."]],
      3: [["I can name five shapes.", "Em gọi tên được năm hình."],
        ["I can sing It’s a square!", "Em hát được bài It’s a square!"]],
      4: [["I can say th: three, bath, teeth.", "Em đọc được âm th: three, bath, teeth."],
        ["I can hear th at the start and the end.", "Em nghe được th ở đầu và cuối từ."]],
      5: [["I can read Katie’s letter.", "Em đọc được lá thư của Katie."],
        ["I can say Emily is my best friend.", "Em nói được Emily is my best friend."]],
      6: [["I can ask Who has blond hair?", "Em hỏi được Who has blond hair?"],
        ["I can write don’t and doesn’t.", "Em viết được don’t và doesn’t."]],
      7: [["I can say Put on your hat, please.", "Em nói được Put on your hat, please."],
        ["I can say Sorry I’m late.", "Em nói được Sorry I’m late."]],
    },
    review: {
      title: ["Show notes: what we learned", "Sổ tay hậu trường: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Dress rehearsal: I can …", "Tổng duyệt: em làm được …"],
      done: ["Curtain up!", "Kéo màn nào!"],
      doneImage: "assets/img/story-4.webp",
    },
    teams: [["Stars", "Đội Ngôi Sao"], ["Spotlights", "Đội Đèn Sân Khấu"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "mirror", "story-b", "story-all", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "structure", "grammar:table", "board", "mirror", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "odd", "structure", "grammar-steps", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words", "structure", "grammar:quick", "order", "missing", "lesson-review"],
      6: ["cover", "intro", "board", "mirror", "structure", "grammar", "chat", "find-a", "peek-a", "lesson-review"],
      7: ["cover", "intro", "words:act", "structure", "grammar:quick", "match", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "mirror", "checks", "mystery", "cando", "end"],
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
