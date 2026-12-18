/* Kate’s Sports Cards, Family and Friends 6 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a card pack; each pack opens in its own way.
   1 In the library      the library story first, act the phrases out, quick suggestions, ask and answer, a flash game
   2 Sports cards        close-ups of the sports, sort them by element, the rest in close-up, go/play and dis-/in- built
                         block by block, odd one out, spin the wheel
   3 If the weather…     pictures come out of the blur, the first conditional as a pattern table, yes or no,
                         put the sentence in order, guess the word (the teacher picks the letters)
   4 If I had a camera   all the dream cards on one board, the rule before the words, hear each word first, the steps,
                         match, mystery boxes
   5 A free-diver’s life spotlight peek, spell the ocean words, say it from the Vietnamese, quick sentences, what’s missing
   6 Ocean words         hear the first half, point to it, act the rest out, sort by element, the table, two teams
   7 Caving brochure     the brochure ideas blurred then clear, recall, spell the kit list, quick sentences, yes or no, peek
   8 Crazy about sports  the song board, act the sports out, will or would built up, put it in order, sort by element,
                         the deck questions
   Kate’s binder         spin, the rule cards from every pack, team play, mixed questions */
(() => {
  /* the unit's own slide: a sport card, three element badges; which element is it? */
  const EL = {
    ice: ["Ice", "Băng"], snow: ["Snow", "Tuyết"], air: ["Air", "Bầu trời"], rock: ["Rock", "Núi đá"],
    cave: ["Cave", "Hang động"], water: ["Water", "Nước"], ball: ["Ball", "Bóng"],
  };
  const BADGE = {
    ice: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
    snow: '<path d="M3 19l6-10 4 6 3-4 5 8z"/>',
    air: '<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 15h15a3 3 0 1 1-3 3"/>',
    rock: '<path d="M3 20l5-9 3 4 4-8 6 13z"/>',
    cave: '<path d="M3 20c0-9 4-15 9-15s9 6 9 15"/><path d="M9 20c0-4 1.4-7 3-7s3 3 3 7"/>',
    water: '<path d="M3 10c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M5 9c4 1 10 1 14 0M5 15c4-1 10-1 14 0"/>',
  };
  const badge = (t) => `<svg viewBox="0 0 24 24" aria-hidden="true">${BADGE[t]}</svg>`;

  function element(P, ch) {
    const seen = new Set();
    const list = P.shuffle(P.wordsOf(ch).filter((w) => EL[w.type] && !seen.has(w.image) && seen.add(w.image))).slice(0, 4);
    const types = [...new Set(P.wordsOf(ch).concat(P.CHAPTERS.filter((c) => !c.big).flatMap((c) => c.words || [])).map((w) => w.type).filter((t) => EL[t]))];
    if (list.length < 2 || types.length < 3) return;
    const rounds = list.map((w) => ({ w, opts: P.shuffle([w.type, ...P.shuffle(types.filter((t) => t !== w.type)).slice(0, 2)]) }));
    P.add(ch, "check", "Which element?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-element">
        <div class="pv-el-card t-${r.w.type}${open ? " is-open" : ""}"><p class="pv-el-name">${P.esc(P.nice(r.w.word))}</p>${P.pic(r.w.image)}</div>
        <div class="pv-text">${P.kicker(`Which element? ${k + 1} / ${rounds.length}`, "Thẻ này thuộc hệ nào?")}
          <p class="pv-ask">Ice, snow, air, rock, cave, water or ball?</p>${P.vi("Băng, tuyết, bầu trời, núi đá, hang động, nước hay bóng?")}
          <ul class="pv-el-opts">${r.opts.map((t) => `<li class="t-${t}${open ? (t === r.w.type ? " is-right" : " is-out") : ""}${open && t === r.w.type && ctx.fresh ? " is-new" : ""}">${badge(t)}<b>${EL[t][0]}</b><span lang="vi">${EL[t][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(r.w.word)))}: ${EL[r.w.type][0]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? `${r.w.word}. ${EL[r.w.type][0]}!` : `${r.w.word}. Which element?`; });
  }

  window.PeaPresent.start({
    chapter: "Pack", chapterVi: "Gói thẻ",
    big: "Kate’s binder", bigVi: "Bìa sưu tập của Kate",
    tints: ["lime", "tang", "pine", "rasp", "sea", "lagoon", "cave", "gold"],
    bigTint: "plum",
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["Which sport is it?", "Đây là môn thể thao nào?"],
      3: ["What can happen?", "Điều gì có thể xảy ra?"],
      4: ["What do you dream of?", "Em mơ ước điều gì?"],
      5: ["What can you see in the sea?", "Em thấy gì ở biển?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What do you need in a cave?", "Đi hang động cần gì?"],
      8: ["What can you do?", "Em có thể làm gì?"],
    },
    teams: [["Holo", "Đội Lấp Lánh"], ["Foil", "Đội Giấy Bạc"]],
    flow: {
      1: ["cover", "story", "words:act", "grammar:quick", "chat", "flash"],
      2: ["cover", "words-a:zoom", "element", "words-b:zoom", "grammar", "odd", "spin"],
      3: ["cover", "words:reveal", "grammar:table", "yesno", "order", "guess:pick"],
      4: ["cover", "board", "grammar-intro", "words:listen", "grammar-steps", "match", "mystery"],
      5: ["cover", "peek", "words:spell", "recall", "grammar:quick", "missing"],
      6: ["cover", "words-a:listen", "find-a", "words-b:act", "element", "grammar:table", "teams"],
      7: ["cover", "words-a:reveal", "recall-a", "words-b:spell", "grammar:quick", "yesno", "peek"],
      8: ["cover", "board", "words:act", "grammar", "order", "element", "checks"],
      big: ["cover", "spin", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack" },
      6: { word: "flip", gram: "flip" },
      7: { word: "stack", quiz: "flip" },
      8: { word: "flip", gram: "stack" },
    },
    kinds: {
      element(P, ch) { element(P, ch); },   /* sort a sport card by its element badge */
    },
    end: "Every card collected. Great work, everyone!", endVi: "Cả lớp đã sưu tầm đủ thẻ. Các em làm tốt lắm!",
    home: "Kate’s Sports Cards",
  });
})();
