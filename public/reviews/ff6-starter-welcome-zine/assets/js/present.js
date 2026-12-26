/* Welcome Back Zine, Family and Friends 6 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one page of the club's zine, and each page is made
   in its own way:
   1 Welcome back!       the comic first (panel one, then the rest, then the whole strip), act out what they did,
                         the structure, the simple past built block by block, put the sentences in order, mystery boxes
   2 Have you ever …?    peek at the pictures, hear each one first, the structure, the present perfect as a pattern
                         table, ask and answer, yes or no, spin the wheel
   3 What happened?      the summer surprises come out of the blur, odd one out, the structure, whole sentences
                         only, say it from the Vietnamese, a flash game
   4 Plans for the year  spell the first half, point to it, spell the rest, paste the photo, the structure, the future
                         forms step by step, the page's questions, match, guess the word
   Back cover            the four pages on one slide, one review slide per page, paste photos from every page,
                         what's missing, two teams, mixed questions, then the back cover ticks every page
   The unit's own slide is "paste": a caption for the zine and three photos; the class says which one, the teacher taps it.
   Every page opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive).
   The pictures are placeholders until the artwork is made (ART-PROMPTS.md). */
(() => {
  /* the unit's own slide: paste the photo. A caption for the zine page and three photos; the class says which photo
     goes with the caption and the teacher taps it. A wrong photo goes grey; the right one is pasted on with tape. */
  function paste(P, ch) {
    const all = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => c.words || []) : (ch.words || []);
    const pool = all.filter((w) => w.model && w.image);
    const list = (ch.big ? P.shuffle(pool) : pool.slice(-4)).slice(0, 4);
    if (list.length < 3) return;
    const sets = list.map((w, k) => P.shuffle([w, ...P.shuffle(pool.filter((x) => x !== w)).slice(0, 2)]));
    const miss = P.misses(), done = {};
    P.add(ch, "check", "Paste the photo", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), w = list[k];
      if (ctx.fresh && ctx.f % 2 === 0) { miss.clear(k); done[k] = false; }
      const open = ctx.f % 2 === 1 || done[k], m = miss.of(k);
      const t = P.tap((i) => { const x = sets[k][Number(i)]; if (x === w) { done[k] = true; P.redraw(ctx.f % 2 === 0 ? ctx.f + 1 : ctx.f); } else miss.add(k, Number(i)); });
      return `<article class="pv-slide pv-paste" data-hold>
        <p class="pv-paste-cap">${P.esc(P.nice(w.model))}</p>${open ? P.vi(w.modelVi) : P.vi("Ảnh nào đi với dòng chữ này?")}
        <ul class="pv-paste-photos">${sets[k].map((x, i) => {
          const right = x === w, off = m.has(i) || (open && !right);
          return `<li class="${open && right ? "is-pasted" : ""}${off ? " is-off" : ""}"${open || m.has(i) ? "" : t(String(i), "Photo " + (i + 1))}><img src="${x.image}" alt="">${open && right ? `<b>${P.esc(P.nice(x.word))}</b>` : `<span class="pv-paste-n">${"ABC"[i]}</span>`}</li>`;
        }).join("")}</ul>
        ${m.size && !open ? `<p class="pv-paste-try">Not this one. Try again! <span lang="vi">Chưa đúng. Thử lại nhé!</span></p>` : ""}
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? w.model : `${w.model} Which photo is it?`; });
  }

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "Back cover", bigVi: "Bìa sau",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    tints: ["pink", "teal", "sun", "green"],
    bigTint: "plum",
    asks: {
      1: ["What did they do?", "Các bạn đã làm gì?"],
      2: ["What have they done?", "Các bạn đã từng làm gì?"],
      3: ["What happened?", "Chuyện gì đã xảy ra?"],
      4: ["What are they going to do?", "Các bạn định làm gì?"],
    },
    teams: [["Pink ink", "Đội Mực hồng"], ["Teal ink", "Đội Mực xanh"]],
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Guess what we did this summer!", titleVi: "Đoán xem hè này tụi mình đã làm gì!", at: "50% 45%" },
      2: { image: "assets/img/cover-2.webp", title: "Have you ever seen a whale?!", titleVi: "Em đã bao giờ thấy cá voi chưa?!", at: "50% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "Oh no! The tent fell down!", titleVi: "Ôi không! Lều sập rồi!", at: "50% 50%" },
      4: { image: "assets/img/cover-4.webp", title: "What’s the club going to do?", titleVi: "Câu lạc bộ sẽ làm gì nhỉ?", at: "50% 45%" },
      big: { image: "assets/img/cover-big.webp", title: "Stop the press! Our zine is ready!", titleVi: "Dừng máy in! Tạp chí xong rồi!", at: "50% 50%" },
    },
    intro: { title: ["On this page", "Hôm nay mình học gì"], names: { paste: ["Paste the photo", "Dán ảnh vào trang"] } },
    goals: {
      1: [["I can say what I did in the summer: I went camping.", "Em kể được em đã làm gì vào mùa hè: I went camping."],
        ["I can ask Did you …? and answer Yes, I did. or No, I didn’t.", "Em hỏi được Did you …? và trả lời Yes, I did. hoặc No, I didn’t."]],
      2: [["I can ask Have you ever …? and answer it.", "Em hỏi và trả lời được Have you ever …?"],
        ["I can say I’ve never tried sushi. and Ed has flown in a plane.", "Em nói được I’ve never tried sushi. và Ed has flown in a plane."]],
      3: [["I can tell a summer surprise: I was swimming when a crab bit my toe.", "Em kể được một chuyện bất ngờ: I was swimming when a crab bit my toe."],
        ["I can ask What were you doing when …?", "Em hỏi được What were you doing when …?"]],
      4: [["I can talk about my plans with going to.", "Em nói được kế hoạch của mình với going to."],
        ["I can say If we raise money, we’ll buy new paints.", "Em nói được If we raise money, we’ll buy new paints."]],
    },
    review: {
      title: ["Our zine: what we learned", "Tạp chí của chúng mình: đã học được gì"],
      prompt: ["Say it!", "Nói nào!"],
      cando: ["Back cover: I can …", "Bìa sau: em làm được …"],
      done: ["Hot off the press!", "Tạp chí mới ra lò!"],
      doneImage: "assets/img/hero.webp",
    },
    flow: {
      1: ["cover", "intro", "story-a", "story-b", "story-all", "words:act", "structure", "grammar", "order", "mystery", "lesson-review"],
      2: ["cover", "intro", "peek", "words:listen", "structure", "grammar:table", "chat", "yesno", "spin", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "odd", "structure", "grammar:quick", "recall", "flash", "lesson-review"],
      4: ["cover", "intro", "words-a:spell", "find-a", "words-b:spell", "paste", "structure", "grammar-intro", "grammar-steps", "checks", "match", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "paste", "missing", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", chat: "flip", pattern: "stack" },
      3: { word: "flip", quiz: "stack" },
      4: { word: "stack", match: "flip" },
    },
    kinds: {
      paste(P, ch) { paste(P, ch); },            /* a caption and three photos: which photo goes on the zine page? */
    },
    end: "The Welcome Back zine is printed. Welcome to Book 6!", endVi: "Tạp chí Chào mừng trở lại đã in xong. Chào mừng các em đến với Book 6!",
    home: "Welcome Back Zine",
  });
})();
