/* Crab Club Beach, Family and Friends 1 Unit 15: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one beach spot with its own parasol; each spot runs its own way.
   1 At the beach    the story opens, the beach words come out of the haze, the rest of the story, the structure, quick lines, yes or no, a flash game
   2 Let’s play!     the rule first, the structure, the steps, Let’s go! (ask a friend and say yes), act the games out, ask and answer, spin the wheel
   3 My beach bag    a peek into the bag, hear each thing before you see it, our beach song, the structure, a pattern table, odd one out, mystery boxes
   4 Bug on a rug    spell the u words, say them from the Vietnamese, spell the rest, the chant, the structure, the sounds in whole lines, guess the word
   5 A postcard      Robbie’s postcard first, every word on one board, the structure, built block by block, point to it, match, what’s missing
   6 Beach games     close-ups of the games, put the lines in order, act the rest, the structure, a pattern table, the questions, two teams
   Sandcastle        one line from every spot, Let’s go! for every game, odd one out, mixed questions */
(() => {
  /* the unit's own slide: Let's go! A beach game is shown; the class asks a friend (Let's …!) and the friend says yes. */
  const U = window.PEA_UNIT, B = U.lessons.find((L) => L.builder).builder;
  const plain = (src) => window.PeaKit.sentence(src);
  const GAMES = B.pickers[0].options.map((o, i) => ({ label: o.label, image: o.image, row: B.rows.find((r) => r.pick[0] === i && r.pick[1] === i % 2) }));

  function letsgo(P, ch) {
    const list = ch.big ? GAMES : GAMES.slice(0, 3);
    P.add(ch, "check", "Let’s go!", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, G = list[k];
      return `<article class="pv-slide pv-letsgo${open ? " is-open" : ""}">
        <div class="pv-letsgo-pic">${P.pic(G.image)}</div>
        <div class="pv-letsgo-talk">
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
    teams: [["Crabs", "Đội Cua"], ["Shells", "Đội Vỏ Sò"]],
    flow: {
      1: ["cover", "story-a", "words:reveal", "story-b", "structure", "grammar:quick", "yesno", "flash"],
      2: ["cover", "grammar-intro", "structure", "grammar-steps", "letsgo", "words:act", "chat", "spin"],
      3: ["cover", "peek", "words:listen", "story", "structure", "grammar:table", "odd", "mystery"],
      4: ["cover", "words-a:spell", "recall-a", "words-b:spell", "story", "structure", "grammar-steps:quick", "guess"],
      5: ["cover", "story", "board", "structure", "grammar", "find", "match", "missing"],
      6: ["cover", "words-a:zoom", "order", "words-b:act", "structure", "grammar:table", "checks", "teams"],
      big: ["cover", "recap", "letsgo", "odd", "checks", "end"],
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
