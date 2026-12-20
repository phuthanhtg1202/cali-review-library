/* Cardboard Main Street, Family and Friends 3 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one cardboard building on Main Street, and each
   building opens in its own way:
   1 Places in town      hear each place first, the story, the structure, the language step by step, point to it,
                         mystery boxes
   2 Always, sometimes   every word on one board, how often? (the week strip), the structure, the pattern table,
                         put it in order, spin the wheel
   3 Come and play       act the words out, the structure, the grammar built block by block, ask and answer,
                         a flash game
   4 The clown’s house   spell the ow words, spell the ou words, the structure, quick sentences, odd one out,
                         guess the word (the teacher picks the letters)
   5 Performances        a spotlight peek, close-ups that zoom out, the structure, quick sentences, the review’s
                         questions, match
   6 Do you ever go?     reveal the hobbies, the structure, the grammar, how often?, say it in English, yes or no
   Night street          every building’s sentence, how often?, what’s missing, mixed questions, two teams, the end */
(() => {
  const OFTEN = [[7, "always", "luôn luôn", "✓✓"], [3, "sometimes", "thỉnh thoảng", "✓"], [0, "never", "không bao giờ", "✗"]];
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const strip = (n) => `<span class="pv-week" aria-hidden="true">${DAYS.map((d, i) => `<span class="pv-wk${(n === 3 ? [1, 3, 5].includes(i) : i < n) ? " is-on" : ""}"><small>${d}</small></span>`).join("")}</span>`;

  /* the unit's own slide: a place on Main Street and a week strip of ticks. Always, sometimes or never? */
  function often(P, ch) {
    const places = window.PEA_UNIT.lessons[0].words;
    const list = P.shuffle(places).slice(0, ch.big ? 6 : 3).map((w, k) => ({ w, o: OFTEN[(k + (ch.big ? 1 : 0)) % 3] }));
    P.add(ch, "check", "Always, sometimes or never?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, { w, o } = list[k];
      const line = `We ${o[1]} go to the ${w.word}.`;
      return `<article class="pv-slide pv-often">
        <div class="pv-often-pic">${P.pic(w.image)}<p class="pv-often-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text"><p class="pv-ask">How often?</p>${P.vi("Bao lâu một lần?")}
          ${strip(o[0])}
          <ul class="pv-often-opts">${OFTEN.map((x) => `<li class="${open ? (x === o ? "is-right" : "is-out") : ""}"><b>${x[3]}</b> ${x[1]} <span lang="vi">${x[2]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.nice(line))}</p>${P.vi(`Chúng mình ${o[2]} đi ${w.vi}.`)}` : ""}</div>
      </article>`;
    }, (f) => { const { w, o } = list[Math.floor(f / 2)]; return f % 2 ? `We ${o[1]} go to the ${w.word}.` : `${w.word}. How often?`; });
  }

  window.PeaPresent.start({
    chapter: "Building", chapterVi: "Ngôi nhà",
    big: "Night street", bigVi: "Phố đêm",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    tints: ["pink", "teal", "lime", "cobalt", "orange", "violet"],
    bigTint: "night",
    asks: {
      1: ["Where is it?", "Đây là nơi nào?"],
      2: ["How often?", "Bao lâu một lần?"],
      3: ["What does she do?", "Bạn ấy làm gì?"],
      4: ["ow or ou?", "ow hay ou?"],
      5: ["What’s the word?", "Từ này là gì?"],
      6: ["Do you like it?", "Em có thích không?"],
    },
    teams: [["Boxes", "Đội Hộp"], ["Tape", "Đội Băng dính"]],
    flow: {
      1: ["cover", "words:listen", "story", "structure", "grammar-intro", "grammar-steps", "find", "mystery"],
      2: ["cover", "board", "often", "structure", "grammar:table", "order", "spin"],
      3: ["cover", "words:act", "structure", "grammar", "chat", "flash"],
      4: ["cover", "words-a:spell", "words-b:spell", "structure", "grammar:quick", "odd", "guess:pick"],
      5: ["cover", "peek", "words:zoom", "structure", "grammar:quick", "checks", "match"],
      6: ["cover", "words:reveal", "structure", "grammar", "often", "recall", "yesno"],
      big: ["cover", "recap", "often", "missing", "checks", "teams", "end"],
    },
    layouts: {
      1: { story: "stack", word: "flip" },
      2: { word: "stack", pattern: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", quiz: "stack" },
    },
    kinds: {
      often(P, ch) { often(P, ch); },           /* a place and a week strip: always, sometimes or never? */
    },
    end: "Main Street is lit up. Great work, everyone!", endVi: "Phố chính đã sáng đèn. Các em làm tốt lắm!",
    home: "Cardboard Main Street",
  });
})();
