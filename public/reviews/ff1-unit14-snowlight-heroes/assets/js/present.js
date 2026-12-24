/* Snowlight Heroes, Family and Friends 1 Unit 14: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one issue of Action Boy's comic, and each issue opens its own way.
   1 Action words         the story first, act the actions out, the structure, quick lines, yes or no, a flash game
   2 Can he fly?          close-ups, the structure, the grammar built block by block, can or can't?, ask and answer, spin the wheel
   3 I can do anything!   hear the words first, the structure, the grammar as a table, put it in order, what's missing
   4 pot, fox, hop        spell the words, the structure, the sound steps, match, guess the word
   5 Beautiful animals    the animals come out of the blur, can or can't?, the structure, the grammar, odd one out, mystery boxes
   6 Guess the animal     spotlight peek, all the animals on one board, the structure, the grammar as a table, ask and answer, recall
   Hero course            the hero file (every issue on one slide), one review slide per issue, can or can't?, two teams,
                          mixed questions, then the hero badges tick every issue
   Every issue opens on a full-screen picture with an exciting title and today's hero plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  /* the unit's own slide: a hero (or an animal) and an action; the class shouts CAN or CAN'T, then the badge shows */
  const POWERS = {
    2: [["doll-run", "she", "run", true], ["doll-climb", "she", "climb", false], ["doll-swim", "she", "swim", true], ["doll-fly", "she", "fly", false]],
    5: [["tiger", "the tiger", "fly", false], ["tiger", "the tiger", "swim", true], ["parrot", "the parrot", "talk", true], ["parrot", "the parrot", "read", false]],
    big: [["learn-fly", "Action Boy", "fly", true], ["learn-talk", "Action Boy", "talk", false], ["snake", "a snake", "walk", false], ["duck", "a duck", "swim", true]],
  };
  const pron = (who) => (/^(she|he)$/.test(who) ? who : "it");
  function power(P, ch) {
    const list = POWERS[ch.big ? "big" : ch.id];
    if (!list) return;
    P.add(ch, "check", "Can or can’t?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [pic, who, act, yes] = list[k];
      const ans = yes ? `Yes, ${pron(who)} can.` : `No, ${pron(who)} can’t.`;
      /* the picture is the slide's own child (the badge sits inside it), so it can stand full height beside the words (immersive) */
      const badge = open ? `<span class="pv-power-badge ${yes ? "is-yes" : "is-no"}" aria-hidden="true">${yes ? "✓" : "✗"}</span>` : "";
      return `<article class="pv-slide pv-power">
        ${P.pic(img(pic)).replace("</figure>", `${badge}</figure>`)}
        <div class="pv-text">
          <p class="pv-ask">Can ${P.esc(who)} ${P.esc(act)}?</p>${P.vi(yes ? "Làm được hay không làm được?" : "Làm được hay không làm được?")}
          <ul class="pv-power-opts"><li class="is-can${open ? (yes ? " is-right" : " is-out") : ""}">CAN <span aria-hidden="true">✓</span></li><li class="is-cant${open ? (!yes ? " is-right" : " is-out") : ""}">CAN’T <span aria-hidden="true">✗</span></li></ul>
          ${open ? `<p class="pv-verdict ${yes ? "is-yes" : "is-no"}">${P.esc(ans)}</p>` : ""}</div>
      </article>`;
    }, (f) => { const [, who, act, yes] = list[Math.floor(f / 2)]; return f % 2 ? (yes ? `Yes, ${pron(who)} can.` : `No, ${pron(who)} can't.`) : `Can ${who} ${act}?`; });
  }

  window.PeaPresent.start({
    chapter: "Issue", chapterVi: "Số",
    big: "Hero course", bigVi: "Đường tập anh hùng",
    tints: ["red", "blue", "gold", "fox", "jungle", "ice"],
    bigTint: "night",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What can he do?", "Bạn ấy làm được gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What can you do?", "Em làm được gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["What animal is it?", "Đây là con gì?"],
    },
    /* each issue opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-2.webp", title: "Look! Action Boy can fly!", titleVi: "Nhìn kìa! Action Boy bay được!", at: "55% 45%" },
      2: { image: "assets/img/learn-soccer.webp", title: "Can he play soccer?", titleVi: "Bạn ấy đá bóng được không?", at: "50% 50%" },
      3: { image: "assets/img/song.webp", title: "I can do anything!", titleVi: "Mình làm được mọi thứ!", at: "50% 50%" },
      4: { image: "assets/img/chant.webp", title: "Hop, fox, hop!", titleVi: "Nhảy đi, cáo ơi!", at: "40% 55%" },
      5: { image: "assets/img/jump.webp", title: "Wow! The tiger can jump!", titleVi: "Ồ! Con hổ nhảy được!", at: "50% 45%" },
      6: { image: "assets/img/animal-book.webp", title: "Is it a lion?", titleVi: "Có phải con sư tử không?", at: "50% 50%" },
      big: { image: "assets/img/hero.webp", title: "Fly high, heroes!", titleVi: "Bay cao nào, các anh hùng!", at: "65% 40%" },
    },
    intro: { title: ["Today’s hero plan", "Hôm nay mình học gì"], names: { power: ["Can or can’t?", "Làm được hay không?"] } },
    /* the can-do lines that the unit review ticks, one issue at a time */
    goals: {
      1: [["I can say six action words.", "Em nói được sáu từ chỉ hành động."],
        ["I can say Look! He can run.", "Em nói được Look! He can run."]],
      2: [["I can say can and can’t.", "Em nói được can và can’t."],
        ["I can ask Can he fly?", "Em hỏi được Can he fly?"]],
      3: [["I can say I can draw.", "Em nói được I can draw."],
        ["I can sing I can do anything!", "Em hát được bài I can do anything!"]],
      4: [["I can read pot, fox, hop, box.", "Em đọc được pot, fox, hop, box."],
        ["I can find words that rhyme.", "Em tìm được các từ cùng vần."]],
      5: [["I can read about a tiger and a parrot.", "Em đọc được bài về con hổ và con vẹt."],
        ["I can say It has stripes. It can jump.", "Em nói được It has stripes. It can jump."]],
      6: [["I can name six animals.", "Em gọi tên được sáu con vật."],
        ["I can guess: Is it a lion?", "Em đoán được: Is it a lion?"]],
    },
    review: {
      title: ["Hero file: what we learned", "Hồ sơ anh hùng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Hero badges: I can …", "Huy hiệu anh hùng: em làm được …"],
      done: ["Super hero!", "Siêu anh hùng!"],
      doneImage: "assets/img/action-boy.webp",
    },
    teams: [["Team Snow", "Đội Tuyết"], ["Team Star", "Đội Ngôi Sao"]],
    flow: {
      1: ["cover", "intro", "story", "words:act", "structure", "grammar:quick", "yesno", "flash", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "structure", "grammar", "power", "chat", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar:table", "order", "missing", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar-intro", "grammar-steps:quick", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "power", "structure", "grammar", "odd", "mystery", "lesson-review"],
      6: ["cover", "intro", "peek", "board", "structure", "grammar:table", "chat", "recall", "lesson-review"],
      big: ["cover", "review-map", "review", "power", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      power(P, ch) { power(P, ch); },   /* a hero or an animal and an action: CAN or CAN'T? */
    },
    end: "Every hero badge is lit. Great work, Snowlight Heroes!", endVi: "Mọi huy hiệu đã sáng. Các anh hùng Ánh Tuyết giỏi lắm!",
    home: "Snowlight Heroes",
  });
})();
