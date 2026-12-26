/* Hello Balloons, Family and Friends 1 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one bunch of balloons Rosy blows up with the class,
   and each bunch comes in its own way:
   1 Hello!        close-ups of the friends' faces, whose name badge is it?, the story in two parts and then all of it,
                   the structure, quick sentences, ask and answer, a flash game
   2 One to ten    hear each number first (one to five), say it from the Vietnamese, hear six to ten, the counting chant,
                   the structure, the grammar built block by block, yes or no, mystery boxes
   3 Colours       each balloon comes out of the blur, the balloon song, the structure, the pattern table, odd one out,
                   spin the wheel
   4 In class      act it out first, the structure, the grammar steps, point to it, put the sentences in order,
                   guess the word
   The arch        the arch map (every bunch on one slide), one review slide per bunch, whose name badge?, what's missing,
                   mixed questions, two teams, then every balloon is tied on
   Every bunch opens on a full-screen picture with an exciting title and today's party plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: a sticker name badge. Whose face is it? Tap, and the badge fills in Hello! I'm … */
  function badge(P, ch) {
    const first = P.CHAPTERS.find((c) => !c.big && c.id === "1");
    const people = ((first && first.words) || []).filter((w) => ["Rosy", "Tim", "Billy", "teacher"].includes(w.word));
    const list = ch.big ? P.shuffle(people).slice(0, 3) : people;
    if (list.length < 2) return;
    const line = (w) => (w.word === "teacher" ? "Hello! I’m your teacher." : `Hello! I’m ${w.word}.`);
    const lineVi = (w) => (w.word === "teacher" ? "Xin chào! Cô là cô giáo của các em." : `Xin chào! Mình là ${w.word}.`);
    P.add(ch, "check", "Name badges", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      /* the picture is the slide's own child, so it can stand full height beside the words (immersive) */
      return `<article class="pv-slide pv-badge">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="pv-ask">${open ? "Hello!" : "What’s your name?"}</p>${P.vi(open ? "Xin chào!" : "Bạn tên là gì?")}
          <div class="pv-nb" aria-label="Name badge"><p class="pv-nb-top">HELLO!</p><p class="pv-nb-sub">my name is</p>
            <p class="pv-nb-name">${open ? P.esc(w.word === "teacher" ? "Teacher" : w.word) : "?"}</p></div>
          ${open ? `<p class="pv-big pv-nb-a">${P.esc(line(w))}</p>${P.vi(lineVi(w))}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? line(w) : "What’s your name?"; });
  }

  /* the book's part: the counting chant (lesson 2) or the balloon song (lesson 3), one line a step, then all of it */
  function rhyme(P, ch, kind) {
    const L = ch.L || {}, R = kind === "song" ? L.song : L.chant;
    if (!R || !R.lines) return;
    const n = R.lines.length;
    const lineArt = (extra, k) => (typeof extra === "number"
      ? `<span class="pv-rh-num">${extra}</span>`
      : `<span class="pv-rh-bal" style="--rh:var(--b-${extra || "red"})" aria-hidden="true"></span>`);
    P.add(ch, "story", kind === "song" ? "The song" : "The chant", n + 1, (ctx) => {
      const f = ctx.f, all = f === n;
      return `<article class="pv-slide pv-rhyme">
        <div class="pv-text"><p class="pv-call">${P.esc(all ? (kind === "song" ? "Sing it all!" : "Say it all!") : `${kind === "song" ? "Song" : "Chant"}: ${R.title}`)}</p>
          ${P.vi(all ? (kind === "song" ? "Cả lớp hát cả bài nào! Chỉ vào quả bóng khi nghe màu của nó." : "Cả lớp đọc cả bài và đếm bằng ngón tay!") : (kind === "song" ? `Bài hát: ${R.titleVi}` : `Bài vè: ${R.titleVi}`))}
          <ol class="pv-rh-lines">${R.lines.map(([en, v, extra], k) => `<li class="${all || k === f ? "is-now" : k < f ? "is-done" : "is-later"}">${lineArt(extra, k)}<span class="pv-rh-en">${P.esc(k <= f ? en : "…")}</span>${k === f && !all ? P.vi(v) : ""}</li>`).join("")}</ol>
          <p class="pv-rh-src">${P.esc(R.source)}</p></div>
      </article>`;
    }, (f) => (f === n ? R.lines.map((l) => l[0]).join(" ") : R.lines[f][0]));
  }

  window.PeaPresent.start({
    chapter: "Bunch", chapterVi: "Chùm bóng",
    big: "The arch", bigVi: "Cổng bóng bay",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["cherry", "sunny", "berry", "ocean"],
    bigTint: "grape",
    asks: {
      1: ["Who is it?", "Đây là ai?"],
      2: ["How many balloons?", "Có bao nhiêu quả bóng?"],
      3: ["What colour is it?", "Nó màu gì?"],
      4: ["What does the teacher say?", "Cô giáo nói gì?"],
    },
    teams: [["Red balloons", "Đội Bóng đỏ"], ["Blue balloons", "Đội Bóng xanh"]],
    /* each bunch opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/hello-friends.webp", title: "Hello, hello! Who’s at the party?", titleVi: "Xin chào! Ai đến dự tiệc nào?", at: "50% 35%" },
      2: { image: "assets/img/count-party.webp", title: "Ten balloons! Can you count them?", titleVi: "Mười quả bóng! Em đếm được không?", at: "50% 35%" },
      3: { image: "assets/img/colour-arch.webp", title: "A rainbow of balloons! What colour?", titleVi: "Cầu vồng bóng bay! Màu gì nhỉ?", at: "50% 40%" },
      4: { image: "assets/img/class-door.webp", title: "Shh! Listen to the teacher!", titleVi: "Suỵt! Nghe cô giáo nói nào!", at: "50% 40%" },
      big: { image: "assets/img/hero.webp", title: "Tie on the balloons! Let’s party!", titleVi: "Buộc bóng lên cổng nào! Vào tiệc thôi!", at: "50% 50%" },
    },
    intro: { title: ["Today’s party plan", "Hôm nay mình học gì"],
      names: { badge: ["Name badges", "Thẻ tên"], chant: ["The counting chant", "Bài vè đếm số"], song: ["The balloon song", "Bài hát bóng bay"] },
      book: { chant: "chant", song: "song" } },
    /* the can-do lines that the arch review ticks, one bunch at a time */
    goals: {
      1: [["I can say Hello! I’m … and Goodbye!", "Em nói được Hello! I’m … và Goodbye!"],
        ["I can ask What’s your name? and answer I’m Rosy.", "Em hỏi được What’s your name? và trả lời I’m Rosy."]],
      2: [["I can count from one to ten.", "Em đếm được từ một đến mười."],
        ["I can ask How old are you? and answer I’m seven.", "Em hỏi được How old are you? và trả lời I’m seven."]],
      3: [["I can name seven colours.", "Em gọi tên được bảy màu."],
        ["I can ask What colour is it? and answer It’s red.", "Em hỏi được What colour is it? và trả lời It’s red."]],
      4: [["I can do what the teacher says: stand up, sit down.", "Em làm theo được lời cô: stand up, sit down."],
        ["I can say Open your book, please.", "Em nói được Open your book, please."]],
    },
    review: {
      title: ["Our party: what we learned", "Bữa tiệc của chúng mình: đã học được gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The last balloon: I can …", "Quả bóng cuối cùng: em làm được …"],
      done: ["The arch is ready! Let’s party!", "Cổng chào xong rồi! Vào tiệc thôi!"],
      doneImage: "assets/img/rosy-guide.webp",
    },
    flow: {
      1: ["cover", "intro", "words:zoom", "badge", "story-a", "story-b", "story-all", "structure", "grammar:quick", "chat", "flash", "lesson-review"],
      2: ["cover", "intro", "words-a:listen", "recall-a", "words-b:listen", "chant", "structure", "grammar", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "song", "structure", "grammar:table", "odd", "spin", "lesson-review"],
      4: ["cover", "intro", "words:act", "structure", "grammar-intro", "grammar-steps", "find", "order", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "badge", "missing", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack", chat: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", order: "flip" },
    },
    kinds: {
      badge(P, ch) { badge(P, ch); },             /* a friend's face: whose name badge is it? */
      chant(P, ch) { rhyme(P, ch, "chant"); },    /* lesson 2's counting chant */
      song(P, ch) { rhyme(P, ch, "song"); },      /* lesson 3's balloon song */
    },
    end: "The welcome arch is ready. Thank you for coming to the party!", endVi: "Cổng chào đã xong. Cảm ơn các em đã đến dự tiệc!",
    home: "Hello Balloons",
  });
})();
