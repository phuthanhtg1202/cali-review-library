/* Snowlight Heroes, Family and Friends 1 Unit 14: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one issue of Action Boy's comic, and each issue opens its own way.
   1 Action words         the story first, act the actions out, the structure, quick lines, yes or no, a flash game
   2 Can he fly?          close-ups, the structure, the grammar built block by block, can or can't?, ask and answer, spin the wheel
   3 I can do anything!   hear the words first, the structure, the grammar as a table, put it in order, what's missing
   4 pot, fox, hop        spell the words, the structure, the sound steps, match, guess the word
   5 Beautiful animals    the animals come out of the blur, can or can't?, the structure, the grammar, odd one out, mystery boxes
   6 Guess the animal     spotlight peek, all the animals on one board, the structure, the grammar as a table, ask and answer, recall
   Hero course            can or can't?, a line from every issue, two teams, mixed questions */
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
      return `<article class="pv-slide pv-power">
        <div class="pv-power-pic">${P.pic(img(pic))}${open ? `<span class="pv-power-badge ${yes ? "is-yes" : "is-no"}" aria-hidden="true">${yes ? "✓" : "✗"}</span>` : ""}</div>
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
    asks: {
      1: ["What can he do?", "Bạn ấy làm được gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What can you do?", "Em làm được gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["What animal is it?", "Đây là con gì?"],
    },
    teams: [["Team Snow", "Đội Tuyết"], ["Team Star", "Đội Ngôi Sao"]],
    flow: {
      1: ["cover", "story", "words:act", "structure", "grammar:quick", "yesno", "flash"],
      2: ["cover", "words:zoom", "structure", "grammar", "power", "chat", "spin"],
      3: ["cover", "words:listen", "structure", "grammar:table", "order", "missing"],
      4: ["cover", "words:spell", "structure", "grammar-intro", "grammar-steps:quick", "match", "guess"],
      5: ["cover", "words:reveal", "power", "structure", "grammar", "odd", "mystery"],
      6: ["cover", "peek", "board", "structure", "grammar:table", "chat", "recall"],
      big: ["cover", "power", "recap", "teams", "checks", "end"],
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
