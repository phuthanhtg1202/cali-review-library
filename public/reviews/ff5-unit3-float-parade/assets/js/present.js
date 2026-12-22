/* Float Parade, Family and Friends 5 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a float in the parade; each float rolls in its own way.
   1 Parade words          a spotlight peek, the rest in close-up, all eight on one board, the structure, quick lines, a flash game
   2 Clap, cheer, decorate act the action words out, the structure, -ion built block by block, point to it, mystery boxes
   3 Bigger, best, as … as the rule first, spell the describing words, the structure, the steps as pattern tables,
                           odd one out, put the sentences in order
   4 Too loud …            the words come out of the blur, the too-or-enough meter, the structure, the grammar block by block,
                           yes or no, guess the word
   5 Lost at the parade    the story first, hear each costume word, ask and answer, say it from Vietnamese, spin the wheel
   6 Begin and end a story act half the words, the structure, whole sentences, the rest in close-up, match, what’s missing
   Grand finale            the meter again, a line from every float, two teams, mixed questions */
(() => {
  /* the unit's own slide: the too-or-enough meter. A thing first (too much, or not enough?), then the needle and the sentence. */
  const LEVEL = [["not enough", "chưa đủ"], ["just right", "vừa đủ"], ["too much", "quá nhiều"]];
  function meter(P, ch) {
    const host = P.CHAPTERS.find((c) => !c.big && c.L.builder && c.L.builder.meter);
    if (!host) return;
    const B = host.L.builder;
    const want = ch.big ? [[0, 2], [2, 0], [3, 2], [1, 0]] : [[0, 2], [1, 0], [2, 0], [3, 2], [0, 1]];
    const list = want.map((pk) => B.rows.find((r) => r.pick[0] === pk[0] && r.pick[1] === pk[1])).filter(Boolean);
    P.add(ch, "check", "Too or enough?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], thing = B.pickers[0].options[r.pick[0]], lv = r.pick[1];
      return `<article class="pv-slide pv-meter">
        <div class="pv-meter-pic">${P.pic(thing.image)}<p class="pv-meter-thing">${P.esc(P.nice(thing.label))}</p></div>
        <div class="pv-text">${P.kicker(`Too or enough? ${k + 1} / ${list.length}`, "Quá hay đủ?")}
          <p class="pv-ask">Too much, just right or not enough?</p>${P.vi("Quá nhiều, vừa đủ hay chưa đủ?")}
          <div class="pv-gauge" aria-hidden="true"><span class="pv-gauge-track">${LEVEL.map(([en], i) => `<i class="z${i}${open && i === lv ? " is-on" : ""}">${en}</i>`).join("")}</span>
            ${open ? `<span class="pv-gauge-needle" style="--at:${lv}"></span>` : ""}</div>
          ${open ? `${P.chips(r.q)}${P.vi(r.qVi)}` : ""}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? P.K.sentence(r.q) : `${B.pickers[0].options[r.pick[0]].label}. Too much, or not enough?`; });
  }

  window.PeaPresent.start({
    chapter: "Float", chapterVi: "Xe",
    big: "Grand finale", bigVi: "Màn kết",
    calm: true,
    tints: ["pink", "violet", "lime", "blue", "pink2", "violet2"],
    bigTint: "maroon",
    asks: {
      1: ["What can you see at the parade?", "Em thấy gì ở cuộc diễu hành?"],
      2: ["What do we do?", "Chúng ta làm gì?"],
      3: ["What is it like?", "Nó thế nào?"],
      4: ["What’s the problem?", "Có vấn đề gì?"],
      5: ["What can you see in the story?", "Em thấy gì trong truyện?"],
      6: ["What’s in Liam’s story?", "Truyện của Liam có gì?"],
    },
    teams: [["Floats", "Đội Xe Diễu Hành"], ["Stilts", "Đội Cà Kheo"]],
    flow: {
      1: ["cover", "peek-a", "words:zoom", "board", "structure", "grammar:quick", "flash"],
      2: ["cover", "words:act", "structure", "grammar", "find", "mystery"],
      3: ["cover", "grammar-intro", "words:spell", "structure", "grammar-steps:table", "odd", "order"],
      4: ["cover", "words:reveal", "meter", "structure", "grammar", "yesno", "guess"],
      5: ["cover", "story", "words:listen", "chat", "recall", "spin"],
      6: ["cover", "words-a:act", "structure", "grammar:quick", "words-b:zoom", "match", "missing"],
      big: ["cover", "meter", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "flip", board: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { story: "flip", word: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      meter(P, ch) { meter(P, ch); },   /* the too-or-enough meter: a thing, then the needle and the sentence */
    },
    end: "All the floats are on the street. The best parade ever!", endVi: "Mọi xe diễu hành đã ra phố. Cuộc diễu hành tuyệt nhất!",
    home: "Float Parade",
  });
})();
