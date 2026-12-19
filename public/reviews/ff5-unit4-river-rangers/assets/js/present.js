/* River Rangers, Family and Friends 5 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a stop on the boardwalk by the river; each stop opens in its own way.
   1 Trouble at the river   the first panel of the TV story, act the phrases out, the rest of the story, quick lines, ask and answer, a flash game
   2 Words for our planet   hear each word before seeing it, yes or no, the general structure, the grammar as a pattern table, match, spin the wheel
   3 When it happened       spotlight peek, half the actions in close-up, the structure, the grammar built block by block, spell the rest, put it in order, mystery boxes
   4 Then and now           then or now? first, the words come out of the blur, the structure, the rule before its steps, odd one out, guess the word
   5 An amazing eco home    close-ups, every word on one board, quick lines, say it in English, what’s missing
   6 Saving energy          spell half the words, ask and answer, act the rest, the grammar as a pattern table, point to it, two teams
   7 Eco cabins             the structure first, the rule, the places come out of the blur, the joining steps, put it in order, match, a peek game
   8 We can save our planet every word on one board, act them, the structure, the grammar, odd one out, the bank questions, guess the word
   River clean-up           then or now?, a line from every stop, spin, two teams, mixed questions */
(() => {
  /* the unit's own slide: the same place or person then and now; the class says the used to sentence before it shows */
  function thennow(P, ch) {
    const L = P.K.lessons.find((x) => x.thenNow);
    if (!L) return;
    const list = ch.big ? P.shuffle(L.thenNow).slice(0, 2) : L.thenNow;
    P.add(ch, "check", "Then or now?", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, t = list[k];
      return `<article class="pv-slide pv-tn">
        <div class="pv-tn-pair">
          <figure class="pv-tn-side is-then${s === 2 ? " is-done" : ""}"><span class="pv-tn-tag">THEN</span>${P.pic(t.then)}</figure>
          <figure class="pv-tn-side is-now${s < 2 ? " is-hidden" : ""}${s === 2 && ctx.fresh ? " is-new" : ""}"><span class="pv-tn-tag">NOW</span>${s === 2 ? P.pic(t.now) : '<div class="pv-tn-wait" aria-hidden="true">?</div>'}</figure>
        </div>
        <div class="pv-text">${P.kicker(`Then or now? ${k + 1} / ${list.length}`, "Ngày xưa hay bây giờ?")}
          ${s === 0 ? `<p class="pv-ask">What used to be true?</p>${P.vi("Ngày xưa thế nào? Dùng used to.")}` : `<p class="pv-tn-line">${P.esc(P.nice(t.was))}</p>${P.vi(t.wasVi)}`}
          ${s === 2 ? `<p class="pv-tn-line is-now">${P.esc(P.nice(t.is))}</p>${P.vi(t.isVi)}` : ""}</div>
      </article>`;
    }, (f) => { const t = list[Math.floor(f / 3)], s = f % 3; return s === 0 ? "What used to be true?" : s === 1 ? t.was : `${t.was} ${t.is}`; });
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Chặng",
    big: "River clean-up", bigVi: "Dọn sạch dòng sông",
    tints: ["moss", "river", "clay", "bark", "leaf", "sky", "reed", "sun"],
    bigTint: "deep",
    calm: true,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this word?", "Từ này là gì?"],
      3: ["What were they doing?", "Họ đang làm gì?"],
      4: ["Then or now?", "Ngày xưa hay bây giờ?"],
      5: ["What’s special about the house?", "Ngôi nhà có gì đặc biệt?"],
      6: ["How can we save energy?", "Làm sao để tiết kiệm năng lượng?"],
      7: ["What can you do at the cabins?", "Ở nhà gỗ em làm được gì?"],
      8: ["What can we do for the planet?", "Chúng ta làm được gì cho hành tinh?"],
    },
    teams: [["Herons", "Đội Diệc"], ["Otters", "Đội Rái Cá"]],
    flow: {
      1: ["cover", "story-a", "words:act", "story-b", "grammar:quick", "chat", "flash"],
      2: ["cover", "words:listen", "yesno", "structure", "grammar:table", "match", "spin"],
      3: ["cover", "peek", "words-a:zoom", "structure", "grammar", "words-b:spell", "order", "mystery"],
      4: ["cover", "thennow", "words:reveal", "structure", "grammar-intro", "grammar-steps", "odd", "guess"],
      5: ["cover", "words:zoom", "board", "grammar:quick", "recall", "missing"],
      6: ["cover", "words-a:spell", "chat", "words-b:act", "grammar:table", "find", "teams"],
      7: ["cover", "structure", "grammar-intro", "words:reveal", "grammar-steps", "order", "match", "peek"],
      8: ["cover", "board", "words:act", "structure", "grammar", "odd", "checks", "guess"],
      big: ["cover", "thennow", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", pattern: "stack" },
      7: { word: "stack", gram: "stack" },
      8: { word: "flip", gram: "flip" },
    },
    kinds: {
      thennow(P, ch) { thennow(P, ch); },   /* the same place or person then and now: say the used to sentence */
    },
    end: "The river is clean. Great work, rangers!", endVi: "Dòng sông đã sạch. Các kiểm lâm nhí làm tốt lắm!",
    home: "River Rangers",
  });
})();
