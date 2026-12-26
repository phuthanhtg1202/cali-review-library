/* The Welcome-Back Bus, Family and Friends 2 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one bus stop on the first morning back, and each stop
   runs in its own way:
   1 Hello again!      the story opens the stop, the whole family on one board, the rest of the story and all of it on
                       one slide, the structure, the grammar built block by block, point to it, a flash game
   2 My toys           close-ups of the toys, the structure, the grammar as a pattern table, match them, odd one out,
                       mystery boxes
   3 Days of the week  hear each day first, put the days in order, the structure, ask and answer, quick sentences,
                       what's missing?
   4 Numbers 11 to 20  the first half comes out of the blur, yes or no, spell the second half, the structure, the
                       grammar, read the bus ticket (day and seat number), guess the word
   The school gate     the route map (every stop on one slide), one review slide per stop, read the bus tickets, spin
                       the wheel, mixed questions, two teams, then the bus checklist ticks every stop
   Every stop opens on a full-screen picture with an exciting title and today's route (four picture quarters), ends
   with its own review, and every picture-led slide shows its picture full height beside the words (immersive).
   The content is rebuilt from what is known of the book (see unit.js): the lesson covers carry a note to check it. */
(() => {
  /* the unit's own slide: a bus ticket. It shows a day (the picture) and a seat number: read the ticket! */
  function ticket(P, ch) {
    const find = (id) => P.CHAPTERS.find((c) => !c.big && c.id === id);
    const days = ((find("3") || {}).words || []).filter((w) => w.n), nums = ((find("4") || {}).words || []).filter((w) => w.num);
    if (days.length < 2 || nums.length < 2) return;
    const rounds = ch.big ? 4 : 3;
    /* fixed pairs so the class sees the same show each time */
    const pairs = Array.from({ length: rounds }, (_, k) => [days[(k * 3 + (ch.big ? 2 : 0)) % days.length], nums[(k * 4 + (ch.big ? 1 : 3)) % nums.length]]);
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    P.add(ch, "check", "Read the bus ticket", rounds * 2, (ctx) => {
      const [d, n] = pairs[Math.floor(ctx.f / 2)], open = ctx.f % 2 === 1;
      /* the picture is the slide's own child, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-ticket">
        ${P.pic(d.image)}
        <div class="pv-text"><p class="pv-ask">Read the ticket!</p>${P.vi("Đọc vé xe nào!")}
          <div class="pv-bus-ticket" aria-hidden="${open ? "false" : "true"}">
            <p class="tk-row"><span>Day</span><b>${open ? P.esc(d.word) : "?"}</b></p>
            <p class="tk-row"><span>Seat</span><b>${P.esc(String(n.num))}</b></p>
            <span class="tk-hole"></span>
          </div>
          ${open ? `<p class="pv-big pv-tk-a">${P.esc(`It’s ${d.word}. Seat ${n.word}.`)}</p>${P.vi(`Vé ngày ${d.vi}, ghế số ${n.num}.`)}` : `<p class="pv-tk-q">What day is it? What seat?</p>${P.vi("Vé ngày nào? Ghế số mấy?")}`}</div>
      </article>`;
    }, (f) => { const [d, n] = pairs[Math.floor(f / 2)]; return f % 2 ? `It’s ${d.word}. Seat ${n.word}.` : "Read the ticket! What day is it? What seat?"; });
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Trạm",
    big: "The school gate", bigVi: "Cổng trường",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["bus", "stop", "teal", "green"],
    bigTint: "school",
    asks: {
      1: ["Who’s this?", "Đây là ai?"],
      2: ["What’s this?", "Đây là cái gì?"],
      3: ["What day is it?", "Hôm nay là thứ mấy?"],
      4: ["What number is it?", "Đây là số mấy?"],
    },
    teams: [["Yellow bus", "Đội Xe vàng"], ["Red stop", "Đội Biển đỏ"]],
    /* each stop opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/our-bags.webp", title: "Rosy and Tim are back!", titleVi: "Rosy và Tim đã trở lại trường!", at: "50% 40%" },
      2: { image: "assets/img/lost-toys.webp", title: "Look at all the toys!", titleVi: "Nhìn bao nhiêu là đồ chơi kìa!", at: "50% 65%" },
      3: { image: "assets/img/wake-up.webp", title: "Wake up! What day is it?", titleVi: "Dậy thôi! Hôm nay là thứ mấy?", at: "62% 50%" },
      4: { image: "assets/img/teddies.webp", title: "So many teddy bears! Count them!", titleVi: "Nhiều gấu bông quá! Đếm nào!", at: "35% 50%" },
      big: { image: "assets/img/park.webp", title: "Everybody on the bus: let’s go!", titleVi: "Mọi người lên xe: đi thôi!", at: "50% 50%" },
    },
    intro: { title: ["Today’s bus route", "Hôm nay mình học gì"], names: { ticket: ["Read the bus ticket", "Đọc vé xe"] } },
    /* the can-do lines that the school-gate review ticks, one stop at a time */
    goals: {
      1: [["I can say my name and my age.", "Em nói được tên và tuổi của em."],
        ["I can say This is my mom. and Who’s this?", "Em nói được This is my mom. và Who’s this?"]],
      2: [["I can name six toys.", "Em gọi tên được sáu đồ chơi."],
        ["I can ask What colour is it? and say It’s a blue car.", "Em hỏi được What colour is it? và nói được It’s a blue car."]],
      3: [["I can say the seven days of the week in order.", "Em đọc được bảy ngày trong tuần theo thứ tự."],
        ["I can ask What day is it today? and answer It’s Monday.", "Em hỏi được What day is it today? và trả lời It’s Monday."]],
      4: [["I can count from eleven to twenty.", "Em đếm được từ mười một đến hai mươi."],
        ["I can ask How many …? and answer Fifteen teddy bears.", "Em hỏi được How many …? và trả lời Fifteen teddy bears."]],
    },
    review: {
      title: ["Our bus trip: what we learned", "Chuyến xe của chúng mình: đã học được gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Bus checklist: I can …", "Kiểm tra trước khi xuống xe: em làm được …"],
      done: ["We’re at school!", "Chúng mình đến trường rồi!"],
      doneImage: "assets/img/hero.webp",
    },
    flow: {
      1: ["cover", "intro", "story-a", "board", "story-b", "story-all", "structure", "grammar", "find", "flash", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "structure", "grammar:table", "match", "odd", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "order", "structure", "chat", "grammar:quick", "missing", "lesson-review"],
      4: ["cover", "intro", "words-a:reveal", "yesno", "words-b:spell", "structure", "grammar", "ticket", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "ticket", "spin", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { board: "stack", story: "flip" },
      2: { word: "stack", pattern: "flip" },
      3: { word: "flip", chat: "flip" },
      4: { quiz: "flip", gram: "stack" },
    },
    kinds: {
      ticket(P, ch) { ticket(P, ch); },          /* a bus ticket: read the day and the seat number */
    },
    end: "We’re at school! Thank you for riding the welcome-back bus!", endVi: "Đến trường rồi! Cảm ơn các em đã đi chuyến xe buýt chào mừng!",
    home: "The Welcome-Back Bus",
  });
})();
