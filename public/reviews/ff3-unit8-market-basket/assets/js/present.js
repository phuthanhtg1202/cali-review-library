/* Market Basket, Family and Friends 3 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is an aisle of Max's supermarket; each aisle opens in its own way.
   1 At the supermarket     the words as a peek, the story first half, the rest heard first, what's missing, ask and answer
   2 a, an, or some?        the a / an / some basket game, the words in close-up, the grammar block by block, odd one out, flash
   3 Ollie's basket         all words on one board, He'd like as a pattern table, act the words, order, spin
   4 ld and lt endings      spell the words, the sounds step by step, yes or no, guess the word
   5 My favorite dish       words revealed from the blur, quick lines, match, mystery boxes
   6 What would you like?   words heard first, size before color as a table, ask and answer, order, a / an / some again
   7 Food groups            act the words, the steps, recall, yes or no, two teams
   Checkout                 the shopping list (every aisle on one slide), one review slide per aisle, a / an / some, spin,
                            two teams, mixed questions, then the receipt ticks every aisle
   Every aisle opens on a full-screen picture with an exciting title and today's shopping list (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive);
   the story ends with the whole story on one slide. */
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
      /* the picture stands alone, so it can fill the height beside the basket (immersive) */
      return `<article class="pv-slide pv-basket">
        ${P.pic(`assets/img/${pic}.webp`)}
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
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What can you buy?", "Em mua được gì?"],
      2: ["a, an, or some?", "a, an hay some?"],
      3: ["What would she like?", "Bạn ấy muốn gì?"],
      4: ["How does it end?", "Từ này kết thúc thế nào?"],
      5: ["What do you need?", "Bạn cần gì?"],
      6: ["What can you see?", "Em thấy gì?"],
      7: ["Which food group?", "Nhóm thực phẩm nào?"],
    },
    /* each aisle opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Oh no! The melons are rolling!", titleVi: "Ôi không! Dưa lăn hết rồi!", at: "40% 55%" },
      2: { image: "assets/img/banana-offer.webp", title: "Would you like a banana?", titleVi: "Bạn có muốn một quả chuối không?", at: "50% 45%" },
      3: { image: "assets/img/supermarket.webp", title: "What’s in your basket?", titleVi: "Trong giỏ của em có gì?", at: "50% 60%" },
      4: { image: "assets/img/chant.webp", title: "Who has a shield in the field?", titleVi: "Ai cầm khiên trên cánh đồng?", at: "55% 45%" },
      5: { image: "assets/img/fish-pie.webp", title: "Hot from the oven!", titleVi: "Nóng hổi vừa ra lò!", at: "40% 45%" },
      6: { image: "assets/img/order-food.webp", title: "What would you like to eat?", titleVi: "Em muốn ăn gì nào?", at: "40% 45%" },
      7: { image: "assets/img/healthy.webp", title: "Eat well, grow strong!", titleVi: "Ăn ngon, lớn khỏe!", at: "50% 40%" },
      big: { image: "assets/img/hero.webp", title: "Fill your basket!", titleVi: "Cùng lấp đầy giỏ hàng!", at: "70% 50%" },
    },
    intro: { title: ["Today’s shopping list", "Hôm nay mình học gì"], names: { basket: ["Basket: a, an, or some?", "Giỏ hàng: a, an hay some?"] } },
    /* the can-do lines that the unit review ticks, one aisle at a time */
    goals: {
      1: [["I can name eight food words, like noodles and cucumber.", "Em gọi tên được tám từ đồ ăn, như noodles và cucumber."],
        ["I can say Can you get me …, please? and I’d like a melon.", "Em nói được Can you get me …, please? và I’d like a melon."]],
      2: [["I can say a banana, an apple and some rice.", "Em nói được a banana, an apple và some rice."],
        ["I can ask Would you like …? and say Yes, please. or No, thanks.", "Em hỏi được Would you like …? và trả lời Yes, please. hoặc No, thanks."]],
      3: [["I can say what a friend wants: He’d like … / She’d like …", "Em nói được bạn muốn gì: He’d like … / She’d like …"],
        ["I can sing At the supermarket.", "Em hát được bài At the supermarket."]],
      4: [["I can read words that end in ld: child, field, shield.", "Em đọc được từ có âm cuối ld: child, field, shield."],
        ["I can read words that end in lt: belt, quilt, adult.", "Em đọc được từ có âm cuối lt: belt, quilt, adult."]],
      5: [["I can say what you need for a fish pie.", "Em nói được cần những gì để làm bánh cá."],
        ["I can say the steps: You cook, you mash, you mix.", "Em nói được các bước: You cook, you mash, you mix."]],
      6: [["I can say size before color: a big, white bird.", "Em nói được kích cỡ trước màu sắc: a big, white bird."],
        ["I can order food: I’d like some potatoes, please.", "Em gọi món được: I’d like some potatoes, please."]],
      7: [["I can name the food groups: grains, dairy, meat, fruit and vegetables.", "Em gọi tên được các nhóm thực phẩm: ngũ cốc, sữa, thịt, trái cây và rau củ."],
        ["I can say Grains give us energy.", "Em nói được Grains give us energy."]],
    },
    review: {
      title: ["Shopping list: what we learned", "Danh sách đi chợ: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The receipt: I can …", "Hóa đơn: em làm được …"],
      done: ["The basket is full!", "Giỏ hàng đầy rồi!"],
      doneImage: "assets/img/fresh.webp",
    },
    teams: [["Lemons", "Đội Chanh"], ["Melons", "Đội Dưa"]],
    flow: {
      1: ["cover", "intro", "peek", "story-a", "words:listen", "story-b", "story-all", "structure", "missing", "chat", "lesson-review"],
      2: ["cover", "intro", "basket", "words:zoom", "structure", "grammar", "odd", "flash", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "grammar:table", "words:act", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "grammar-intro", "structure", "grammar-steps", "yesno", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "structure", "grammar:quick", "match", "mystery", "lesson-review"],
      6: ["cover", "intro", "words-a:listen", "structure", "grammar:table", "words-b:zoom", "chat", "order", "basket", "lesson-review"],
      7: ["cover", "intro", "words:act", "structure", "grammar-steps", "recall", "yesno", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "basket", "spin", "teams", "checks", "cando", "end"],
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
