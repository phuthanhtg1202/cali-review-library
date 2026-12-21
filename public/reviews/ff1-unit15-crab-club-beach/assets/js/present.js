/* Crab Club Beach, Family and Friends 1 Unit 15: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one beach spot with its own parasol; each spot runs its own way.
   1 At the beach    the story opens, the beach words come out of the haze, the rest of the story, the structure, quick lines, yes or no, a flash game
   2 Let’s play!     the rule first, the structure, the steps, Let’s go! (ask a friend and say yes), act the games out, ask and answer, spin the wheel
   3 My beach bag    a peek into the bag, hear each thing before you see it, our beach song, the structure, a pattern table, odd one out, mystery boxes
   4 Bug on a rug    spell the u words, say them from the Vietnamese, spell the rest, the chant, the structure, the sounds in whole lines, guess the word
   5 A postcard      Robbie’s postcard first, every word on one board, the structure, built block by block, point to it, match, what’s missing
   6 Beach games     close-ups of the games, put the lines in order, act the rest, the structure, a pattern table, the questions, two teams
   Sandcastle        the beach diary (every spot on one slide), one review slide per spot, Let’s go! for every game, odd one out,
                     mixed questions, then the sandcastle check ticks every spot
   Every spot opens on a full-screen picture with an exciting title and today's beach plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive);
   the sandcastle story ends with the whole story on one slide. */
(() => {
  /* the unit's own slide: Let's go! A beach game is shown; the class asks a friend (Let's …!) and the friend says yes. */
  const U = window.PEA_UNIT, B = U.lessons.find((L) => L.builder).builder;
  const plain = (src) => window.PeaKit.sentence(src);
  const GAMES = B.pickers[0].options.map((o, i) => ({ label: o.label, image: o.image, row: B.rows.find((r) => r.pick[0] === i && r.pick[1] === i % 2) }));

  function letsgo(P, ch) {
    const list = ch.big ? GAMES : GAMES.slice(0, 3);
    P.add(ch, "check", "Let’s go!", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, G = list[k];
      /* the picture is the slide's own child and the talk sits in .pv-text, so the picture can stand full height beside it (immersive) */
      return `<article class="pv-slide pv-letsgo${open ? " is-open" : ""}">
        ${P.pic(G.image)}
        <div class="pv-text pv-letsgo-talk">
          <p class="pv-letsgo-ask">${open ? P.esc(P.nice(plain(G.row.q))) : "Let’s …?"}</p>${P.vi(open ? G.row.qVi : "Rủ bạn chơi trò gì?")}
          ${open ? `<p class="pv-letsgo-yes">${P.esc(P.nice(plain(G.row.a)))}</p>${P.vi(G.row.aVi)}` : `<p class="pv-letsgo-wait">Ask a friend! <span lang="vi">Rủ bạn đi!</span></p>`}
        </div>
      </article>`;
    }, (f) => { const G = list[Math.floor(f / 2)]; return f % 2 ? `${plain(G.row.q)} ${plain(G.row.a)}` : "Let’s …?"; });
  }

  window.PeaPresent.start({
    chapter: "Beach spot", chapterVi: "Điểm",
    big: "Sandcastle", bigVi: "Lâu đài cát",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["sun", "sea", "shell", "foam", "crab", "seaweed"],
    bigTint: "castle",
    asks: {
      1: ["What can you see at the beach?", "Em thấy gì ở bãi biển?"],
      2: ["What can we play?", "Chúng mình chơi gì?"],
      3: ["What’s in the beach bag?", "Trong túi đi biển có gì?"],
      4: ["Which sound is in the middle?", "Âm nào ở giữa?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["What can we do?", "Chúng mình làm gì?"],
    },
    /* each beach spot opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Oh no! The sandcastle fell!", titleVi: "Ôi không! Lâu đài cát đổ rồi!", at: "50% 55%" },
      2: { image: "assets/img/story-2.webp", title: "Let’s play ball!", titleVi: "Cùng chơi bóng nào!", at: "50% 45%" },
      3: { image: "assets/img/song-1.webp", title: "What’s in the beach bag?", titleVi: "Trong túi đi biển có gì?", at: "50% 55%" },
      4: { image: "assets/img/chant-2.webp", title: "Run in the sun!", titleVi: "Chạy dưới nắng nào!", at: "45% 55%" },
      5: { image: "assets/img/vacation.webp", title: "Hooray! We’re on vacation!", titleVi: "Hoan hô! Cả nhà đi nghỉ rồi!", at: "50% 50%" },
      6: { image: "assets/img/scene-b.webp", title: "Soccer or frisbee?", titleVi: "Đá bóng hay ném đĩa?", at: "50% 55%" },
      big: { image: "assets/img/hero.webp", title: "Build a big sandcastle!", titleVi: "Cùng xây lâu đài cát thật to!", at: "50% 55%" },
    },
    intro: { title: ["Today’s beach plan", "Hôm nay mình học gì"], names: { letsgo: ["Let’s go!", "Rủ bạn đi chơi"] } },
    /* the can-do lines that the unit review ticks, one beach spot at a time */
    goals: {
      1: [["I can name six beach words.", "Em gọi tên được sáu từ về bãi biển."],
        ["I can say Let’s make a sandcastle!", "Em nói được Let’s make a sandcastle!"]],
      2: [["I can ask a friend: Let’s play ball!", "Em rủ bạn được: Let’s play ball!"],
        ["I can say yes: Great. OK!", "Em đồng ý được: Great. OK!"]],
      3: [["I can name my beach things.", "Em gọi tên được đồ đi biển của mình."],
        ["I can say a pail and an ice pop.", "Em nói được a pail và an ice pop."]],
      4: [["I can read rug, bug, sun, fun.", "Em đọc được rug, bug, sun, fun."],
        ["I can hear u, i or o in the middle.", "Em nghe được âm u, i hay o ở giữa từ."]],
      5: [["I can read Robbie’s postcard.", "Em đọc được bưu thiếp của Robbie."],
        ["I can say There are shells. I like boats!", "Em nói được There are shells. I like boats!"]],
      6: [["I can name beach games.", "Em gọi tên được các trò chơi trên biển."],
        ["I can find the verb: Let’s play soccer.", "Em tìm được động từ: Let’s play soccer."]],
    },
    review: {
      title: ["Beach diary: what we learned", "Nhật ký bãi biển: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Sandcastle check: I can …", "Kiểm tra lâu đài cát: em làm được …"],
      done: ["Our sandcastle is ready!", "Lâu đài cát xong rồi!"],
      doneImage: "assets/img/story-4.webp",
    },
    teams: [["Crabs", "Đội Cua"], ["Shells", "Đội Vỏ Sò"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "story-all", "structure", "grammar:quick", "yesno", "flash", "lesson-review"],
      2: ["cover", "intro", "grammar-intro", "structure", "grammar-steps", "letsgo", "words:act", "chat", "spin", "lesson-review"],
      3: ["cover", "intro", "peek", "words:listen", "story", "structure", "grammar:table", "odd", "mystery", "lesson-review"],
      4: ["cover", "intro", "words-a:spell", "recall-a", "words-b:spell", "story", "structure", "grammar-steps:quick", "guess", "lesson-review"],
      5: ["cover", "intro", "story", "board", "structure", "grammar", "find", "match", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:zoom", "order", "words-b:act", "structure", "grammar:table", "checks", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "letsgo", "odd", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip", word: "flip" },
      3: { word: "flip", story: "stack" },
      4: { word: "stack" },
      5: { story: "flip", gram: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      letsgo(P, ch) { letsgo(P, ch); },   /* a beach game: ask a friend with Let's …!, then the friend says yes */
    },
    end: "Look at our sandcastle now! Great work, Crab Club!", endVi: "Nhìn lâu đài cát của chúng mình này! Câu lạc bộ Cua giỏi lắm!",
    home: "Crab Club Beach",
  });
})();
