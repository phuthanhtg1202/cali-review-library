/* Sweet Dreams Bed Shop, Family and Friends 4 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a floor of the bed shop; each floor opens in its own way.
   1 My bed broke!          close-ups of the shop's things, the story, a price check, quick lines, yes or no, mystery boxes
   2 More comfortable       every bed on one board, the comparisons come out of the blur, the general structure,
                            the grammar as a pattern table, a price check, odd one out, guess the word
   3 The best of all!       hear each word first, the structure, good / bad built block by block, put it in order, two teams
   4 City and giraffe       spell each word, the structure, the rule first and then the steps, match, a flash game
   5 The Ant and Grasshopper a spotlight peek, act the fable words out, quick lines, ask and answer, what’s missing
   6 Tell the truth!        Lily’s story first, the plurals on one board, the structure, the plurals built, recall, spin
   Workshop                 a line from every floor, a price check, mixed questions, two teams */
(() => {
  /* the unit's own slide: a price check. Two things with their price tags turned over; which is more expensive?
     Then the tags turn round and the class hears the sentence. Prices are made up for the game. */
  const img = (n) => `assets/img/${n}.webp`;
  const PAIRS = {
    1: [["expensive", "the gold bed", 990, "cheap", "the little lamp", 5], ["modern", "the modern lamp", 120, "wooden", "the wooden chair", 40]],
    2: [["spaceship-bed", "the spaceship bed", 900, "wooden-bed", "the wooden bed", 300], ["wooden-bed", "the wooden bed", 300, "metal-bed", "the metal bed", 150]],
    big: [["story-4", "the airplane bed", 1200, "repair", "a repair", 60], ["spaceship-bed", "the spaceship bed", 900, "metal-bed", "the metal bed", 150]],
  };
  const TAG = '<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M12 2h44a2 2 0 0 1 2 2v26a2 2 0 0 1-2 2H12L2 17z"/><circle cx="12" cy="17" r="3.4" fill="#fff"/></svg>';

  function pricetag(P, ch) {
    const list = PAIRS[ch.id] || [];
    if (!list.length) return;
    P.add(ch, "check", "Price check", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [a, an, ap, b, bn, bp] = list[k];
      const tag = (price, hi) => `<p class="pv-price${open ? " is-open" : ""}${open && hi ? " is-high" : ""}">${TAG}<b>${open ? `$${price}` : "?"}</b></p>`;
      return `<article class="pv-slide pv-pricecheck">
        ${P.kicker(`Price check ${k + 1} / ${list.length}`, "Kiểm tra giá")}
        <div class="pv-price-pair">
          <figure class="pv-price-item">${P.pic(img(a))}<figcaption>${P.esc(P.cap(an))}</figcaption>${tag(ap, ap > bp)}</figure>
          <p class="pv-price-or" aria-hidden="true">or</p>
          <figure class="pv-price-item">${P.pic(img(b))}<figcaption>${P.esc(P.cap(bn))}</figcaption>${tag(bp, bp > ap)}</figure>
        </div>
        <p class="pv-ask">Which is more expensive?</p>${P.vi("Cái nào đắt hơn?")}
        ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(an))} is more expensive than ${P.esc(bn)}.</p>${P.vi(`${P.cap(bn)} rẻ hơn.`)}` : ""}
      </article>`;
    }, (f) => { const [, an, ap, , bn, bp] = list[Math.floor(f / 2)]; return f % 2 ? `${an}: ${ap} dollars. ${bn}: ${bp} dollars. ${an} is more expensive than ${bn}.` : `${an} or ${bn}. Which is more expensive?`; });
  }

  window.PeaPresent.start({
    chapter: "Floor", chapterVi: "Tầng",
    big: "Workshop", bigVi: "Xưởng sửa giường",
    tints: ["lilac", "brick", "butter", "denim", "moss", "plum"],
    bigTint: "night",
    calm: true,
    asks: {
      1: ["What’s it like?", "Nó thế nào?"],
      2: ["Which is more …?", "Cái nào … hơn?"],
      3: ["Is it good or bad?", "Nó tốt hay tệ?"],
      4: ["What’s the word?", "Từ này là gì?"],
      5: ["What can you see in the fable?", "Em thấy gì trong truyện?"],
      6: ["How many?", "Có bao nhiêu?"],
    },
    teams: [["Pillows", "Đội Gối"], ["Blankets", "Đội Chăn"]],
    flow: {
      1: ["cover", "words:zoom", "story", "pricetag", "structure", "grammar:quick", "yesno", "mystery"],
      2: ["cover", "board", "words:reveal", "structure", "grammar:table", "pricetag", "odd", "guess"],
      3: ["cover", "words:listen", "structure", "grammar", "order", "teams"],
      4: ["cover", "words:spell", "structure", "grammar-intro", "grammar-steps", "match", "flash"],
      5: ["cover", "peek", "words:act", "structure", "grammar:quick", "chat", "missing"],
      6: ["cover", "story", "board", "structure", "grammar", "recall", "spin"],
      big: ["cover", "recap", "pricetag", "checks", "teams", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "flip" },
      3: { word: "stack" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", gram: "stack" },
      6: { story: "flip", gram: "flip" },
    },
    kinds: {
      pricetag(P, ch) { pricetag(P, ch); },   /* two things, two hidden price tags: which is more expensive? */
    },
    end: "Max’s bed is fixed. Sweet dreams, everyone!", endVi: "Giường của Max đã sửa xong. Chúc cả lớp ngủ ngon!",
    home: "Sweet Dreams Bed Shop",
  });
})();
