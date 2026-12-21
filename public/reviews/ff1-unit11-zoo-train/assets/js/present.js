/* Zoo Train Day, Family and Friends 1 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one stop on the zoo line; each stop runs in its own way.
   1 At the zoo           the animals come out of the blur, then the story, the structure, quick lines, yes or no, spin the wheel
   2 I like / don't like  all six words on one sign, the Like-o-meter (thumbs up or down?), the structure, the grammar block by block, put it in order, mystery boxes
   3 Let's go to the zoo  hear each animal before you see it, the structure, quick lines, odd one out, a flash game
   4 The a in cat         spell the words with gaps, the structure, the sound rule as a pattern table, match, guess the word
   5 What am I?           close-ups of the body parts, point to it, the structure, the grammar, say it from the Vietnamese, what's missing
   6 Describing animals   half the animals out of the blur, the structure, the pattern table, the bank questions, the other half acted out, two teams
   7 Science Time         act the words out, the structure, the steps without questions, yes or no, a spotlight peek
   Feeding time           the Like-o-meter, a line from every stop, spin, mixed questions */
(() => {
  /* the unit's own slide: the Like-o-meter. An animal comes on screen; the class shows thumbs up or thumbs down and says it,
     then the sentence and the size post appear: "I like monkeys. They're little." */
  function likeometer(P, ch) {
    const L = (P.K.data.lessons || []).find((x) => x.builder);
    if (!L) return;
    const B = L.builder, animals = B.pickers[0].options, n = ch.big ? 3 : animals.length;
    const pickRow = (k) => B.rows.find((r) => r.pick[0] === k && r.pick[1] === (k % 2 === 0 ? 0 : 1)) || B.rows[0];
    const say = (src) => P.K.sentence(src);
    P.add(ch, "check", "Like-o-meter", n * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, a = animals[k], r = pickRow(k), like = r.pick[1] === 0;
      const h = { little: 1, big: 3, tall: 4 }[r.size] || 2;
      return `<article class="pv-slide pv-meter${open ? (like ? " is-like" : " is-not") : ""}">
        <div class="pv-meter-pen">${P.pic(a.image)}<span class="pv-post" aria-hidden="true"><i style="--h:${open ? h : 0}"></i></span></div>
        <div class="pv-text"><p class="pv-ask">${P.esc(open ? (like ? "Thumbs up!" : "Thumbs down!") : `${P.cap(a.label)}: thumbs up or thumbs down?`)}</p>${open ? "" : P.vi("Thích hay không thích? Giơ ngón cái và nói nào!")}
          ${open ? `<p class="pv-meter-line">${P.esc(P.nice(say(r.q)))}</p>${P.vi(r.qVi)}<p class="pv-meter-line is-why">${P.esc(P.nice(say(r.a)))}</p>${P.vi(r.aVi)}` : ""}</div>
      </article>`;
    }, (f) => { const k = Math.floor(f / 2), r = pickRow(k); return f % 2 === 0 ? `${animals[k].label}. Thumbs up or thumbs down?` : `${say(r.q)} ${say(r.a)}`; });
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Ga",
    big: "Feeding time", bigVi: "Giờ cho thú ăn",
    tints: ["red", "sun", "leaf", "sky", "coral", "plum", "teal"],
    bigTint: "moss",
    calm: true,
    rate: 0.8,
    asks: {
      1: ["What’s this animal?", "Đây là con gì?"],
      2: ["Do you like them?", "Em có thích chúng không?"],
      3: ["What’s this animal?", "Đây là con gì?"],
      4: ["What’s this? Say the a!", "Đây là gì? Đọc âm a nào!"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What does it look like?", "Nó trông thế nào?"],
      7: ["What does it have?", "Nó có gì?"],
    },
    teams: [["Monkeys", "Đội Khỉ"], ["Parrots", "Đội Vẹt"]],
    flow: {
      1: ["cover", "words:reveal", "story", "structure", "grammar:quick", "yesno", "spin"],
      2: ["cover", "board", "likeometer", "structure", "grammar", "order", "mystery"],
      3: ["cover", "words:listen", "structure", "grammar:quick", "odd", "flash"],
      4: ["cover", "words:spell", "structure", "grammar:table", "match", "guess"],
      5: ["cover", "words:zoom", "find", "structure", "grammar", "recall", "missing"],
      6: ["cover", "words-a:reveal", "structure", "grammar:table", "checks", "words-b:act", "teams"],
      7: ["cover", "words:act", "structure", "grammar-intro", "grammar-steps", "yesno", "peek"],
      big: ["cover", "likeometer", "recap", "spin", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "stack" },
      3: { word: "flip", gram: "flip" },
      4: { word: "stack", pattern: "flip" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", pattern: "stack" },
      7: { word: "flip", gram: "stack" },
    },
    kinds: {
      likeometer(P, ch) { likeometer(P, ch); },   /* thumbs up or down, then the sentence and the size post */
    },
    end: "Toot toot! Every animal is fed. See you at the zoo!", endVi: "Tu tu! Con vật nào cũng no rồi. Hẹn gặp lại ở sở thú!",
    home: "Zoo Train Day",
  });
})();
