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
   Night street          the street map (every building on one slide), one review slide per building, how often?,
                         what’s missing, mixed questions, two teams, then every building’s lights come on (can-do ticks)
   Every building opens on a full-screen picture with an exciting title and today's street plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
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
      /* the picture is the slide's own child, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-often">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="pv-often-word">${P.esc(P.nice(w.word))}</p><p class="pv-ask">How often?</p>${P.vi("Bao lâu một lần?")}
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
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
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
    /* each building opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Where can we go today?", titleVi: "Hôm nay mình đi đâu nhỉ?", at: "45% 40%" },
      2: { image: "assets/img/time-at-eight.webp", title: "Wake up! It’s eight o’clock!", titleVi: "Dậy thôi! Tám giờ rồi!", at: "50% 45%" },
      3: { image: "assets/img/act-basketball.webp", title: "Who always plays basketball?", titleVi: "Ai lúc nào cũng chơi bóng rổ?", at: "50% 40%" },
      4: { image: "assets/img/chant.webp", title: "Knock, knock! Who’s in the clown’s house?", titleVi: "Cốc cốc! Ai ở trong nhà chú hề thế?", at: "60% 40%" },
      5: { image: "assets/img/review-monsters.webp", title: "Monsters at school? Let’s watch!", titleVi: "Quái vật đi học ư? Cùng xem nào!", at: "60% 50%" },
      6: { image: "assets/img/hobby-concerts.webp", title: "Do you ever go to concerts?", titleVi: "Em có bao giờ đi xem hòa nhạc không?", at: "50% 35%" },
      big: { image: "assets/img/hero.webp", title: "Light up Main Street!", titleVi: "Thắp sáng phố chính nào!", at: "50% 60%" },
    },
    intro: { title: ["Today’s street plan", "Hôm nay mình học gì"], names: { often: ["How often?", "Bao lâu một lần?"] } },
    /* the can-do lines that the street review ticks, one building at a time */
    goals: {
      1: [["I can name eight places in town.", "Em gọi tên được tám địa điểm trong thị trấn."],
        ["I can ask Can we go to the museum?", "Em hỏi được Can we go to the museum?"]],
      2: [["I can say how often: always, sometimes, never.", "Em nói được bao lâu một lần: always, sometimes, never."],
        ["I can say in May, on Fridays and at eight o’clock.", "Em nói được in May, on Fridays và at eight o’clock."]],
      3: [["I can say what a friend does: She always plays basketball.", "Em nói được bạn mình làm gì: She always plays basketball."],
        ["I can sing Come and play with me!", "Em hát được bài Come and play with me!"]],
      4: [["I can read words with ow and ou: cow, house.", "Em đọc được các từ có ow và ou: cow, house."],
        ["I can say the clown chant.", "Em đọc được bài chant về chú hề."]],
      5: [["I can read Carl’s movie review.", "Em đọc được bài nhận xét phim của Carl."],
        ["I can say what I think: It’s very funny!", "Em nói được ý kiến của mình: It’s very funny!"]],
      6: [["I can ask Do you like …? and Do you ever go …?", "Em hỏi được Do you like …? và Do you ever go …?"],
        ["I can sort verbs, adjectives and prepositions.", "Em phân loại được động từ, tính từ và giới từ."]],
    },
    review: {
      title: ["Street map: what we learned", "Bản đồ phố: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Lights on: I can …", "Bật đèn lên: em làm được …"],
      done: ["Main Street is lit up!", "Phố chính sáng đèn rồi!"],
      doneImage: "assets/img/story-4.webp",
    },
    flow: {
      1: ["cover", "intro", "words:listen", "story", "structure", "grammar-intro", "grammar-steps", "find", "mystery", "lesson-review"],
      2: ["cover", "intro", "board", "often", "structure", "grammar:table", "order", "spin", "lesson-review"],
      3: ["cover", "intro", "words:act", "structure", "grammar", "chat", "flash", "lesson-review"],
      4: ["cover", "intro", "words-a:spell", "words-b:spell", "structure", "grammar:quick", "odd", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "peek", "words:zoom", "structure", "grammar:quick", "checks", "match", "lesson-review"],
      6: ["cover", "intro", "words:reveal", "structure", "grammar", "often", "recall", "yesno", "lesson-review"],
      big: ["cover", "review-map", "review", "often", "missing", "checks", "teams", "cando", "end"],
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
