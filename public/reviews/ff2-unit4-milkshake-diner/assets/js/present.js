/* Rosy’s Milkshake Diner, Family and Friends 2 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one song on the diner's jukebox, and each song plays its own way.
   A1 Picnic food          the picnic story first, hear each food before you see it, quick lines, odd one out, a flash game
   B2 Do you have…?        all six phrases on one board, the question built block by block, the diner tray, ask and answer, mystery boxes
   C3 Count to one hundred spell the numbers, the -ty rule as a pattern table, put the song lines in order, spin the wheel
   D4 gr br fr             a spotlight peek, the words zoom out of a close-up, the blend rule first, yes or no, guess the word
   E5 A banana pizza?!     the pizza story first, act the words out, the rule, ask and answer, say it from the Vietnamese, what’s missing
   F6 At the fruit stall   half the fruit out of the blur, match, the rest heard first, the rule as a table, the diner tray, two teams
   The big sundae          the order pad (every song on one slide), one review slide per song, the diner tray, spin, two teams,
                           mixed questions, then the sundae checklist ticks every song
   Every song opens on a full-screen picture with an exciting title and today's menu (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: the diner tray. A friend's tray holds three foods; does he / she have this one? */
  const WHO = [["Tim", "he", "Bạn ấy"], ["Rosy", "she", "Bạn ấy"], ["Billy", "he", "Em ấy"]];
  function tray(P, ch) {
    const pool = (ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch))
      .filter((w) => w.image && !/\s|’/.test(w.word.replace(/^(cheese|banana) /, "")) && !/^(question|period|fruit)/.test(w.word));
    const seen = new Set(), foods = pool.filter((w) => !seen.has(w.word) && seen.add(w.word));
    if (foods.length < 4) return;
    const rounds = [0, 1, 2].map((r) => {
      const mix = P.shuffle(foods), on = mix.slice(0, 3), yes = r % 2 === 0;
      return { who: WHO[r % WHO.length], on, ask: yes ? on[1] : mix[3], yes };
    });
    P.add(ch, "check", "The diner tray", rounds.length * 2, (ctx) => {
      const r = rounds[Math.floor(ctx.f / 2)], open = ctx.f % 2 === 1, [name, pro, proVi] = r.who;
      const q = `Does ${pro} have ${P.nice(r.ask.word)}?`, a = r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`;
      /* the food asked about leads the slide (full height when immersive); the tray sits with the question */
      return `<article class="pv-slide pv-tray">
        ${P.pic(r.ask.image)}
        <div class="pv-text">
          <div class="pv-tray-board"><p class="pv-tray-name">${P.esc(name)}’s tray</p>
            <ul class="pv-tray-items">${r.on.map((w) => `<li class="${open && w === r.ask ? "is-hit" : ""}">${P.pic(w.image)}<span>${P.esc(P.nice(w.word))}</span></li>`).join("")}</ul></div>
          <p class="pv-ask">${P.esc(q)}</p>${P.vi(`${proVi} có ${r.ask.vi} không?`)}
          ${open ? `<p class="pv-verdict ${r.yes ? "is-yes" : "is-no"}">${P.esc(a)}</p>` : ""}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)], pro = r.who[1]; return f % 2 ? (r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`) : `Does ${pro} have ${r.ask.word}?`; });
  }

  window.PeaPresent.start({
    chapter: "Song", chapterVi: "Bài hát",
    big: "The big sundae", bigVi: "Ly kem khổng lồ",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["cherry", "butter", "mint", "strawberry", "cocoa", "sea"],
    bigTint: "jukebox",
    asks: {
      1: ["What food is it?", "Đây là món gì?"],
      2: ["What do they say?", "Các bạn nói gì?"],
      3: ["What number is it?", "Đây là số mấy?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see at the pizza shop?", "Em thấy gì ở tiệm pizza?"],
      6: ["What fruit is it?", "Đây là trái cây gì?"],
    },
    teams: [["Milkshakes", "Đội Sữa Lắc"], ["Pizzas", "Đội Pizza"]],
    /* each song opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-6.webp", title: "Oh no! Where’s Billy’s sandwich?", titleVi: "Ôi không! Bánh mì kẹp của Billy đâu rồi?", at: "50% 55%" },
      2: { image: "assets/img/ask-he.webp", title: "Do you have a milkshake?", titleVi: "Bạn có sữa lắc không?", at: "50% 45%" },
      3: { image: "assets/img/song.webp", title: "Let’s count to one hundred!", titleVi: "Mình cùng đếm đến một trăm nào!", at: "50% 55%" },
      4: { image: "assets/img/chant.webp", title: "Catch the frisbee, friends!", titleVi: "Bắt đĩa ném nào, các bạn ơi!", at: "50% 40%" },
      5: { image: "assets/img/pizza-4.webp", title: "Bananas on a pizza?!", titleVi: "Chuối trên bánh pizza á?!", at: "45% 45%" },
      6: { image: "assets/img/fruit-stall.webp", title: "What fruit can we buy?", titleVi: "Mình mua được trái cây gì nhỉ?", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Time for the big sundae!", titleVi: "Đến giờ làm ly kem khổng lồ!", at: "55% 50%" },
    },
    intro: { title: ["Today’s menu", "Hôm nay mình học gì"], names: { tray: ["The diner tray", "Khay đồ ăn"] } },
    /* the can-do lines that the unit review ticks, one song at a time */
    goals: {
      1: [["I can name six picnic foods.", "Em gọi tên được sáu món ăn dã ngoại."],
        ["I can ask Where’s Billy? and say Here you are.", "Em hỏi được Where’s Billy? và nói được Here you are."]],
      2: [["I can ask Do you have …? and answer Yes, I do. or No, I don’t.", "Em hỏi được Do you have …? và trả lời Yes, I do. hoặc No, I don’t."],
        ["I can ask Does he have …? and Does she have …?", "Em hỏi được Does he have …? và Does she have …?"]],
      3: [["I can count in tens to one hundred.", "Em đếm được theo chục đến một trăm."],
        ["I can sing Let’s count to one hundred!", "Em hát được bài Let’s count to one hundred!"]],
      4: [["I can say words with gr, br and fr.", "Em đọc được các từ có gr, br và fr."],
        ["I can say the chant Friends together.", "Em đọc được bài vè Friends together."]],
      5: [["I can read the banana pizza story.", "Em đọc được truyện pizza chuối."],
        ["I can order with please: One pizza, please.", "Em gọi món được với please: One pizza, please."]],
      6: [["I can name five fruits at the fruit stall.", "Em gọi tên được năm loại trái cây ở sạp."],
        ["I can end a question with ? and a sentence with a period.", "Em kết thúc câu hỏi bằng dấu ? và câu kể bằng dấu chấm."]],
    },
    review: {
      title: ["Order pad: what we learned", "Phiếu gọi món: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Scoop by scoop: I can …", "Từng viên kem: em làm được …"],
      done: ["Order up! The sundae is full!", "Ra món! Ly kem đầy rồi!"],
      doneImage: "assets/img/yes-i-do.webp",
    },
    flow: {
      1: ["cover", "intro", "story", "words:listen", "structure", "grammar:quick", "odd", "flash", "lesson-review"],
      2: ["cover", "intro", "board", "structure", "grammar", "tray", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:spell", "structure", "grammar:table", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "peek", "words:zoom", "structure", "grammar-intro", "grammar-steps", "yesno", "guess", "lesson-review"],
      5: ["cover", "intro", "story", "words:act", "structure", "grammar-intro", "chat", "grammar-steps:quick", "recall", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:listen", "structure", "grammar-intro", "grammar-steps:table", "tray", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "tray", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", story: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      tray(P, ch) { tray(P, ch); },   /* a friend's tray of food: does he / she have this one? */
    },
    end: "The sundae is full. Great singing, everyone!", endVi: "Ly kem đầy rồi. Cả lớp hát hay lắm!",
    home: "Rosy’s Milkshake Diner",
    rate: 0.8,
  });
})();
