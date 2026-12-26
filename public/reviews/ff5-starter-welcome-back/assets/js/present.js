/* The Club Pass, Family and Friends 5 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one page of the Kids' Club pass, and each page
   runs in its own way:
   1 Back at the club   the story's first panel, act out the club activities, the rest of the story, the whole story,
                        the structure, the grammar as a table, the members' passes (usually / today), yes or no, what's missing?
   2 My summer          hear each holiday first, the structure, the grammar built block by block, ask and answer,
                        put the sentences in order, mystery boxes
   3 This year          the first plans come clear, point to it, the other plans come clear, the structure,
                        quick grammar, match the pictures, guess the word
   4 Have you ever …?   every place on one board, each place with its picture, say it from the Vietnamese,
                        the structure, the grammar intro and steps, the page's questions, a flash game
   The members' wall    the wall (every page on one slide), one review slide per page, the members' passes again,
                        spin the wheel, two teams, mixed questions, then the last sticker ticks every page
   Every page opens on a full-screen picture with an exciting title and today's pass page (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive).
   NOTE: the lessons are PEA's own review of Family and Friends 4 (the Student Book's Starter pages were not
   available); the pictures are placeholders until the art in ART-PROMPTS.md is made. */
(() => {
  /* the unit's own slide: a member's club pass. What does she usually do? What is she doing today? */
  function pass(P, ch) {
    const lesson = P.CHAPTERS.find((c) => !c.big && c.L && c.L.members);
    const all = (lesson && lesson.L.members) || [];
    const list = ch.big ? all.slice(-2) : all.slice(0, 3);
    if (!list.length) return;
    const he = (m) => (["Lucy", "Ana"].includes(m.name) ? "she" : "he");
    const asks = (m) => [`What does ${m.name} usually do?`, `What is ${he(m)} doing today?`];
    const asksVi = (m) => [`${m.name} thường làm gì?`, `Hôm nay ${m.name} đang làm gì?`];
    P.add(ch, "check", "Club passes", list.length * 4, (ctx) => {
      const k = Math.floor(ctx.f / 4), s = ctx.f % 4, m = list[k];
      const [q1, q2] = asks(m), [v1, v2] = asksVi(m);
      /* the picture is the slide's own child, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-pass">
        ${P.pic(m.image)}
        <div class="pv-text"><div class="pv-pass-card"><p class="pv-pass-club">Kids’ Club · Member</p><p class="pv-pass-name">${P.esc(m.name)}</p>
          <p class="pv-ask">${P.esc(P.nice(q1))}</p>${P.vi(v1)}
          ${s >= 1 ? `<p class="pv-big pv-pass-a">${P.esc(P.nice(m.usually))}</p>${P.vi(m.usuallyVi)}` : ""}
          ${s >= 2 ? `<p class="pv-ask pv-pass-now">${P.esc(P.nice(q2))}</p>${P.vi(v2)}` : ""}
          ${s >= 3 ? `<p class="pv-big pv-pass-a">${P.esc(P.nice(m.now))}</p>${P.vi(m.nowVi)}` : ""}
          <span class="pv-pass-bars" aria-hidden="true"></span></div></div>
      </article>`;
    }, (f) => { const m = list[Math.floor(f / 4)], s = f % 4; return [asks(m)[0], m.usually, asks(m)[1], m.now][s]; });
  }

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "Members’ wall", bigVi: "Bức tường thành viên",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["sun", "berry", "mint", "teal"],
    bigTint: "indigo",
    asks: {
      1: ["What do they do at the club?", "Ở câu lạc bộ các bạn làm gì?"],
      2: ["What did they do in the summer?", "Mùa hè các bạn đã làm gì?"],
      3: ["What will they do this year?", "Năm nay các bạn sẽ làm gì?"],
      4: ["What place is it?", "Đây là nơi nào?"],
    },
    teams: [["Lanyards", "Đội Dây đeo"], ["Stickers", "Đội Nhãn dán"]],
    /* each page opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "The Kids’ Club is open again!", titleVi: "Câu lạc bộ Thiếu nhi mở cửa lại rồi!", at: "55% 45%" },
      2: { image: "assets/img/cover-2.webp", title: "What did you do in the summer?", titleVi: "Mùa hè em đã làm gì?", at: "50% 50%" },
      3: { image: "assets/img/cover-3.webp", title: "Which club will you join?", titleVi: "Em sẽ tham gia câu lạc bộ nào?", at: "55% 45%" },
      4: { image: "assets/img/cover-4.webp", title: "Have you ever been to a volcano?", titleVi: "Em đã bao giờ đến núi lửa chưa?", at: "50% 50%" },
      big: { image: "assets/img/cover-big.webp", title: "Our club passes are full!", titleVi: "Thẻ thành viên của chúng mình đầy rồi!", at: "50% 45%" },
    },
    intro: { title: ["Today’s pass page", "Hôm nay mình học gì"], names: { pass: ["Club passes", "Thẻ thành viên"] } },
    /* the can-do lines that the members' wall ticks, one page at a time */
    goals: {
      1: [["I can name eight club activities.", "Em gọi tên được tám hoạt động ở câu lạc bộ."],
        ["I can say Lucy usually paints. and Today she’s planting flowers.", "Em nói được Lucy usually paints. và Today she’s planting flowers."]],
      2: [["I can say what I did in the summer: I went camping.", "Em kể được mùa hè em đã làm gì: I went camping."],
        ["I can ask Did you …? and Where did you go?", "Em hỏi được Did you …? và Where did you go?"]],
      3: [["I can say my plans: I’ll join a club. I won’t watch TV.", "Em nói được dự định: I’ll join a club. I won’t watch TV."],
        ["I can ask Will you …? and answer Yes, I will.", "Em hỏi được Will you …? và trả lời Yes, I will."]],
      4: [["I can name eight places: island, volcano, cave …", "Em gọi tên được tám nơi chốn: island, volcano, cave …"],
        ["I can ask Have you ever been to …? and say I’ve never been to …", "Em hỏi được Have you ever been to …? và nói I’ve never been to …"]],
    },
    review: {
      title: ["The members’ wall: what we learned", "Bức tường thành viên: đã học được gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The last sticker: I can …", "Nhãn dán cuối cùng: em làm được …"],
      done: ["Welcome back, members!", "Chào mừng các thành viên trở lại!"],
      doneImage: "assets/img/club-pass.webp",
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:act", "story-b", "story-all", "structure", "grammar:table", "pass", "yesno", "missing", "lesson-review"],
      2: ["cover", "intro", "words:listen", "structure", "grammar", "chat", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words-a:reveal", "find", "words-b:reveal", "structure", "grammar:quick", "match", "guess", "lesson-review"],
      4: ["cover", "intro", "board", "words", "recall", "structure", "grammar-intro", "grammar-steps", "checks", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "pass", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip", pattern: "stack" },
      2: { word: "flip", gram: "stack", chat: "flip" },
      3: { word: "stack", quiz: "flip" },
      4: { board: "stack", word: "flip", quiz: "stack" },
    },
    kinds: {
      pass(P, ch) { pass(P, ch); },               /* a member's club pass: every day and today */
    },
    end: "Welcome back to the Kids’ Club. Have a great year!", endVi: "Chào mừng các em trở lại Câu lạc bộ Thiếu nhi. Chúc một năm thật tuyệt!",
    home: "The Club Pass",
  });
})();
