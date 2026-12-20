/* Market Basket, Family and Friends 3 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is an aisle of Max's supermarket; each aisle opens in its own way.
   1 At the supermarket     the words as a peek, the story first half, the rest heard first, what's missing, ask and answer
   2 a, an, or some?        the a / an / some basket game, the words in close-up, the grammar block by block, odd one out, flash
   3 Ollie's basket         all words on one board, He'd like as a pattern table, act the words, order, spin
   4 ld and lt endings      spell the words, the sounds step by step, yes or no, guess the word
   5 My favorite dish       words revealed from the blur, quick lines, match, mystery boxes
   6 What would you like?   words heard first, size before color as a table, ask and answer, order, a / an / some again
   7 Food groups            act the words, the steps, recall, yes or no, two teams
   Checkout                 a / an / some, a line from every aisle, spin, two teams, mixed questions */
(() => {
  /* the unit's own slide: a food on the conveyor belt; does it take a, an or some? */
  const SHOP = [["melon", "a melon"], ["apple", "an apple"], ["egg", "an egg"], ["banana", "a banana"], ["bread-slices", "some bread"], ["rice", "some rice"],
    ["noodles", "some noodles"], ["lemon", "a lemon"], ["onion", "an onion"], ["cheese", "some cheese"], ["water", "some water"], ["orange", "an orange"],
    ["cucumber", "a cucumber"], ["cereal", "some cereal"], ["peas", "some peas"], ["cookies", "some cookies"]];
  const VI = { a: "một (phụ âm)", an: "một (nguyên âm a, e, i, o, u)", some: "một ít / vài" };
  const BSK = '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M10 13c0-9 20-9 20 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 13h34l-4 16H7z" fill="currentColor"/></svg>';

  function basket(P, ch) {
    const list = P.shuffle(SHOP.slice()).slice(0, ch.big ? 5 : 4);
    P.add(ch, "check", "a, an, or some?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [pic, phrase] = list[k], art = phrase.split(" ")[0], noun = phrase.slice(art.length + 1);
      return `<article class="pv-slide pv-basket">
        <div class="pv-basket-pic">${P.pic(`assets/img/${pic}.webp`)}</div>
        <div class="pv-text"><p class="pv-ask">I’d like ___ ${P.esc(noun)}.</p>${P.vi("Điền a, an hay some?")}
          <ul class="pv-basket-opts">${["a", "an", "some"].map((o) => `<li class="${open ? (o === art ? "is-right" : "is-out") : ""}">${BSK}<b>${o}</b><span lang="vi">${VI[o]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">I’d like ${P.esc(phrase)}.</p>` : ""}</div>
      </article>`;
    }, (f) => { const [, phrase] = list[Math.floor(f / 2)]; return f % 2 ? `I’d like ${phrase}.` : `I’d like … ${phrase.split(" ").slice(1).join(" ")}. A, an, or some?`; });
  }

  window.PeaPresent.start({
    chapter: "Aisle", chapterVi: "Dãy",
    big: "Checkout", bigVi: "Quầy thu ngân",
    tints: ["lemon", "leaf", "melon", "berry", "butter", "tomato", "pea"],
    bigTint: "till",
    asks: {
      1: ["What can you buy?", "Em mua được gì?"],
      2: ["a, an, or some?", "a, an hay some?"],
      3: ["What would she like?", "Bạn ấy muốn gì?"],
      4: ["How does it end?", "Từ này kết thúc thế nào?"],
      5: ["What do you need?", "Bạn cần gì?"],
      6: ["What can you see?", "Em thấy gì?"],
      7: ["Which food group?", "Nhóm thực phẩm nào?"],
    },
    teams: [["Lemons", "Đội Chanh"], ["Melons", "Đội Dưa"]],
    flow: {
      1: ["cover", "peek", "story-a", "words:listen", "story-b", "structure", "missing", "chat"],
      2: ["cover", "basket", "words:zoom", "structure", "grammar", "odd", "flash"],
      3: ["cover", "board", "structure", "grammar:table", "words:act", "order", "spin"],
      4: ["cover", "words:spell", "grammar-intro", "structure", "grammar-steps", "yesno", "guess:pick"],
      5: ["cover", "words:reveal", "structure", "grammar:quick", "match", "mystery"],
      6: ["cover", "words-a:listen", "structure", "grammar:table", "words-b:zoom", "chat", "order", "basket"],
      7: ["cover", "words:act", "structure", "grammar-steps", "recall", "yesno", "teams"],
      big: ["cover", "basket", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", gram: "flip" },
      7: { word: "flip", quiz: "flip" },
    },
    kinds: {
      basket(P, ch) { basket(P, ch); },   /* a food on the belt: a, an or some? */
    },
    calm: true,
    end: "The basket is full. Thank you for shopping, everyone!", endVi: "Giỏ đã đầy. Cảm ơn cả lớp đã đi siêu thị cùng Max!",
    home: "Market Basket",
  });
})();
