/* Zoo Train Day, Family and Friends 1 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one stop on the zoo line; each stop runs in its own way.
   1 At the zoo           the animals come out of the blur, then the story, the structure, quick lines, yes or no, spin the wheel
   2 I like / don't like  all six words on one sign, the Like-o-meter (thumbs up or down?), the structure, the grammar block by block, put it in order, mystery boxes
   3 Let's go to the zoo  hear each animal before you see it, the structure, quick lines, odd one out, a flash game
   4 The a in cat         spell the words with gaps, the structure, the sound rule as a pattern table, match, guess the word
   5 What am I?           close-ups of the body parts, point to it, the structure, the grammar, say it from the Vietnamese, what's missing
   6 Describing animals   half the animals out of the blur, the structure, the pattern table, the bank questions, the other half acted out, two teams
   7 Science Time         act the words out, the structure, the steps without questions, yes or no, a spotlight peek
   Feeding time           the zoo diary (every stop on one slide), one review slide per stop, the Like-o-meter, spin,
                          mixed questions, then the ticket check ticks every stop
   Every stop opens on a full-screen picture with a short title and today's train ride (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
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
      /* the animal stands full height on its own (immersive); the size post sits with the words */
      return `<article class="pv-slide pv-meter${open ? (like ? " is-like" : " is-not") : ""}">
        ${P.pic(a.image)}
        <div class="pv-text"><div class="pv-meter-say"><p class="pv-ask">${P.esc(open ? (like ? "Thumbs up!" : "Thumbs down!") : `${P.cap(a.label)}: thumbs up or thumbs down?`)}</p>${open ? "" : P.vi("Thích hay không thích? Giơ ngón cái và nói nào!")}
          ${open ? `<p class="pv-meter-line">${P.esc(P.nice(say(r.q)))}</p>${P.vi(r.qVi)}<p class="pv-meter-line is-why">${P.esc(P.nice(say(r.a)))}</p>${P.vi(r.aVi)}` : ""}</div>
          <span class="pv-post" aria-hidden="true"><i style="--h:${open ? h : 0}"></i></span></div>
      </article>`;
    }, (f) => { const k = Math.floor(f / 2), r = pickRow(k); return f % 2 === 0 ? `${animals[k].label}. Thumbs up or thumbs down?` : `${say(r.q)} ${say(r.a)}`; });
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Ga",
    big: "Feeding time", bigVi: "Giờ cho thú ăn",
    tints: ["red", "sun", "leaf", "sky", "coral", "plum", "teal"],
    bigTint: "moss",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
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
    /* each stop opens on one full-screen picture with a short, exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Oh no! Big elephants!", titleVi: "Ôi không! Voi to quá!", at: "50% 55%" },
      2: { image: "assets/img/animal-park.webp", title: "Do you like lions?", titleVi: "Em có thích sư tử không?", at: "40% 55%" },
      3: { image: "assets/img/zoo-gate.webp", title: "Let’s go to the zoo!", titleVi: "Cùng đi sở thú nào!", at: "50% 55%" },
      4: { image: "assets/img/chant.webp", title: "A cat in a hat!", titleVi: "Chú mèo đội mũ!", at: "50% 50%" },
      5: { image: "assets/img/riddle.webp", title: "What am I? Guess!", titleVi: "Tôi là con gì? Đoán xem!", at: "65% 40%" },
      6: { image: "assets/img/story-4.webp", title: "Look! Two little monkeys!", titleVi: "Nhìn kìa! Hai chú khỉ nhỏ!", at: "50% 55%" },
      7: { image: "assets/img/hero.webp", title: "All aboard for Science Time!", titleVi: "Lên tàu học Khoa học nào!", at: "65% 50%" },
      big: { image: "assets/img/feeding.webp", title: "It’s feeding time!", titleVi: "Đến giờ cho thú ăn rồi!", at: "50% 50%" },
    },
    intro: { title: ["Today’s train ride", "Hôm nay mình học gì"], names: { likeometer: ["Like-o-meter", "Thước đo thích"] } },
    /* the can-do lines that the unit review ticks, one stop at a time */
    goals: {
      1: [["I can name zoo animals.", "Em gọi tên được các con vật ở sở thú."],
        ["I can say They’re big!", "Em nói được They’re big!"]],
      2: [["I can say I like lions.", "Em nói được I like lions."],
        ["I can say I don’t like elephants.", "Em nói được I don’t like elephants."]],
      3: [["I can name five animals.", "Em gọi tên được năm con vật."],
        ["I can sing Let’s go to the zoo!", "Em hát được bài Let’s go to the zoo!"]],
      4: [["I can say a in cat, man, fan, hat.", "Em đọc được âm a trong cat, man, fan, hat."],
        ["I can say A cat in a hat!", "Em đọc được A cat in a hat!"]],
      5: [["I can say My neck is long.", "Em nói được My neck is long."],
        ["I can guess What am I?", "Em đoán được câu đố What am I?"]],
      6: [["I can say It’s a long snake.", "Em nói được It’s a long snake."],
        ["I can write about an animal I like.", "Em viết được về con vật em thích."]],
      7: [["I can say It has six legs.", "Em nói được It has six legs."],
        ["I can say wings, fur and feathers.", "Em nói được wings, fur và feathers."]],
    },
    review: {
      title: ["Zoo diary: what we learned", "Nhật ký sở thú: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Ticket check: I can …", "Soát vé: em làm được …"],
      done: ["All aboard! Toot toot!", "Lên tàu nào! Tu tu!"],
      doneImage: "assets/img/feeding.webp",
    },
    flow: {
      1: ["cover", "intro", "words:reveal", "story", "structure", "grammar:quick", "yesno", "spin", "lesson-review"],
      2: ["cover", "intro", "board", "likeometer", "structure", "grammar", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar:quick", "odd", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:table", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "words:zoom", "find", "structure", "grammar", "recall", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "structure", "grammar:table", "checks", "words-b:act", "teams", "lesson-review"],
      7: ["cover", "intro", "words:act", "structure", "grammar-intro", "grammar-steps", "yesno", "peek", "lesson-review"],
      big: ["cover", "review-map", "review", "likeometer", "spin", "checks", "cando", "end"],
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
