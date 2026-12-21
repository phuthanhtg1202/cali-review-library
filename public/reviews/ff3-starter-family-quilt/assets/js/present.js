/* The Family Quilt, Family and Friends 3 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one quilt block Grandma sews with the class, and each
   block opens in its own way:
   1 My family         the whole family on one board, who is it to Max?, the story, the structure, the pattern table,
                       point to it, what's missing
   2 Bigger and faster close-ups of the animals, the structure, the grammar built block by block, yes or no,
                       odd one out, spin the wheel
   3 Twelve months     hear each month first, the structure, ask and answer, quick sentences, put it in order,
                       a flash game
   4 Numbers 10 to 100 spell the first half, say it from the Vietnamese, spell the rest, the structure, the rule,
                       its steps, the block's questions, guess the word
   The quilt           the quilt map (every block on one slide), one review slide per block, who is it to Max?, mystery squares,
                       mixed questions, two teams, then the last stitch ticks every block
   Every block opens on a full-screen picture with an exciting title and today's quilt pattern (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: a person from the family tree. Who is it to Max (or to Holly, or to Leo)? */
  function whois(P, ch) {
    const fam = (ch.big ? P.CHAPTERS.find((c) => !c.big && c.id === "1") : ch);
    const pool = ((fam && fam.words) || []).filter((w) => w.rel);
    const list = ch.big ? P.shuffle(pool).slice(0, 4) : pool.filter((w) => ["grandma", "uncle", "brother", "cousin"].includes(w.word));
    if (list.length < 2) return;
    const be = (w) => (w.rel === "They" ? "are" : "is"), say = (w) => (w.rel === "They" ? "They’re" : `${w.rel}’s`);
    const whose = (w) => w.who || "Max", word = (w) => w.plural || w.word;
    P.add(ch, "check", "Who is it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      const q = `Who ${be(w)} ${w.rel === "They" ? "they" : w.rel.toLowerCase()} to ${whose(w)}?`;
      /* the picture is the slide's own child, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-whois">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="pv-ask">${P.esc(q)}</p>${P.vi(`Người này là gì của ${whose(w)}?`)}
          <ul class="pv-who-tree" aria-hidden="true"><li class="is-me">${P.esc(whose(w))}</li><li>${open ? P.esc(word(w)) : "?"}</li></ul>
          ${open ? `<p class="pv-big pv-who-a">${P.esc(`${say(w)} ${whose(w)}’s ${word(w)}.`)}</p>${P.vi(w.vi)}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${say(w)} ${whose(w)}’s ${word(w)}.` : `Who ${be(w)} ${w.rel === "They" ? "they" : w.rel.toLowerCase()} to ${whose(w)}?`; });
  }

  window.PeaPresent.start({
    chapter: "Block", chapterVi: "Ô chăn",
    big: "The quilt", bigVi: "Tấm chăn",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["mulberry", "denim", "mustard", "moss"],
    bigTint: "coral",
    asks: {
      1: ["Who is it?", "Đây là ai?"],
      2: ["What animal is it?", "Đây là con vật gì?"],
      3: ["Which month is it?", "Đây là tháng nào?"],
      4: ["What number is it?", "Đây là số mấy?"],
    },
    teams: [["Needles", "Đội Kim"], ["Buttons", "Đội Cúc áo"]],
    /* each block opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/family-tree.webp", title: "Who’s in Max’s big family?", titleVi: "Gia đình lớn của Max có những ai?", at: "50% 40%" },
      2: { image: "assets/img/donkey-cow.webp", title: "Run, donkey! Who’s faster?", titleVi: "Chạy đi, lừa ơi! Ai nhanh hơn nào?", at: "45% 55%" },
      3: { image: "assets/img/birthday.webp", title: "When’s your birthday?", titleVi: "Sinh nhật em vào tháng nào?", at: "50% 40%" },
      4: { image: "assets/img/cars.webp", title: "Ten, twenty, thirty… go!", titleVi: "Mười, hai mươi, ba mươi… chạy nào!", at: "55% 60%" },
      big: { image: "assets/img/hero.webp", title: "Grandma’s quilt is ready!", titleVi: "Tấm chăn của bà xong rồi!", at: "50% 55%" },
    },
    intro: { title: ["Today’s quilt pattern", "Hôm nay mình học gì"], names: { whois: ["Who is it?", "Người này là ai?"] } },
    /* the can-do lines that the quilt review ticks, one block at a time */
    goals: {
      1: [["I can name the people in my family.", "Em gọi tên được những người trong gia đình."],
        ["I can say Amy is my sister. and I have an aunt.", "Em nói được Amy is my sister. và I have an aunt."]],
      2: [["I can compare two animals: bigger, taller, faster.", "Em so sánh được hai con vật: bigger, taller, faster."],
        ["I can say It was sunny. and The children were happy.", "Em nói được It was sunny. và The children were happy."]],
      3: [["I can say the twelve months in order.", "Em đọc được mười hai tháng theo thứ tự."],
        ["I can ask When’s your birthday? and answer My birthday is in June.", "Em hỏi được When’s your birthday? và trả lời My birthday is in June."]],
      4: [["I can count in tens from ten to one hundred.", "Em đếm được theo chục từ mười đến một trăm."],
        ["I can say numbers like twenty-one and do the sums.", "Em đọc được số như twenty-one và làm phép cộng."]],
    },
    review: {
      title: ["Our quilt: what we learned", "Tấm chăn của chúng mình: đã học được gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The last stitch: I can …", "Mũi khâu cuối cùng: em làm được …"],
      done: ["The quilt is finished!", "Tấm chăn đã hoàn thành!"],
      doneImage: "assets/img/grandma.webp",
    },
    flow: {
      1: ["cover", "intro", "board", "whois", "story", "structure", "grammar:table", "find", "missing", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "structure", "grammar", "yesno", "odd", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "chat", "grammar:quick", "order", "flash", "lesson-review"],
      4: ["cover", "intro", "words-a:spell", "recall-a", "words-b:spell", "structure", "grammar-intro", "grammar-steps", "checks", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "whois", "mystery", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { board: "stack", story: "flip", pattern: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", chat: "flip" },
      4: { word: "flip", quiz: "stack" },
    },
    kinds: {
      whois(P, ch) { whois(P, ch); },            /* a family member: who is it to Max? */
    },
    end: "The family quilt is finished. Thank you for sewing with Grandma!", endVi: "Tấm chăn của cả nhà đã xong. Cảm ơn các em đã khâu cùng bà!",
    home: "The Family Quilt",
  });
})();
