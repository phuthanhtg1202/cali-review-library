/* Seabreeze Hotel, Family and Friends 6 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one room of the hotel, opened with its key, and each
   room runs its own way:
   1 The last day          the first half of the story, act the phrases out, the rest of the story, hear the other
                             phrases first, the structure, quick sentences, ask and answer, a flash game
   2 What’s the place like?      close-ups of the first half, the guestbook (which of two opposites?), close-ups of the
                             rest, silent letters (tap the letter we don’t say), the structure, the pattern table,
                             odd one out, spin the wheel
   3 The wishing fountain      every wish on one board, the fountain (what is true now, then the wish), the structure,
                             the grammar block by block, put the sentences in order, mystery boxes
   4 Postcards from the beach      spell the words, the structure, the grammar step by step, yes or no, match, two teams
   5 My Year Around the World      a spotlight peek, the words out of the blur, Mia’s blog post by post (the reading),
                             the structure, quick sentences, point to it, guess the word
   6 Travel Talk           hear half the words first, say them from the Vietnamese, act the rest, the radio interview
                             (hear first, then pick; then true or false), the structure, the table, what’s missing
   7 Home or abroad?       each word on its own, the essay paragraph by paragraph and the class’s own plan (the
                             writing), the structure, the grammar block by block, match, a flash game
   Check-out                 every room on one slide, the suitcase (name each souvenir and pack it), one review slide
                             per room, mystery boxes, mixed questions, then the badge
   Every room opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="sb-hear" data-sb-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sb-say]");
    if (b) { e.stopPropagation(); window.PeaKit.say(b.dataset.sbSay, { rate: 0.8 }); }
  }, true);
  const L = (id) => window.PeaKit.lesson(id);

  /* the unit's own slide: the hotel guestbook. A guest writes about a place: which of two opposites fits the picture? */
  function guestbook(P, ch) {
    const L2 = L("2"); if (!L2) return;
    const W = L2.words.filter((w) => w.pair);
    const list = ch.big ? P.shuffle(W).slice(0, 4) : W.filter((_, i) => i % 2 === 0);
    const M = P.misses();
    P.add(ch, "check", "The guestbook", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], miss = M.of(k);
      const two = k % 2 ? [w.pair, w.word] : [w.word, w.pair];
      const pick = P.tap((arg) => { if (arg === w.word) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      return `<article class="pv-slide pv-guestbook">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="sb-book-h">Guestbook <span lang="vi">Sổ cảm nhận</span></p>
          <p class="pv-ask">${P.esc(`${two[0]} or ${two[1]}?`)}</p>${P.vi("Từ nào đúng với bức tranh?")}
          <p class="sb-choices">${two.map((t) => `<span class="sb-choice${miss.has(t) ? " is-miss" : ""}${open && t === w.word ? " is-right" : ""}"${open ? "" : pick(t, t)}>${P.esc(t)}</span>`).join("")}</p>
          ${open ? `<p class="sb-note">${P.esc(P.nice(w.model))}</p>${P.vi(w.modelVi)}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? w.model : `${w.word} or ${w.pair}?`; });
  }

  /* Working with words (the book's part): hear a word, tap the letter we don't say */
  function silent(P, ch) {
    const S = ch.L && ch.L.silent; if (!S) return;
    const list = S.words;
    const M = P.misses();
    P.add(ch, "words", "Silent letters", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, s = list[k], miss = M.of(k);
      const t = P.tap((arg) => { if (Number(arg) === s.at) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      return `<article class="pv-slide pv-silent">
        ${P.pic(s.image)}
        <div class="pv-text"><p class="sb-book-h">Silent letters <span lang="vi">Chữ câm</span></p>
          ${hear(P, s.word)}
          <p class="pv-ask">${open ? P.esc(`We don’t say the ${s.letter}.`) : "Which letter is silent?"}</p>${P.vi(open ? `Chữ ${s.letter} không đọc.` : "Chữ nào không đọc?")}
          <p class="sb-letters">${[...s.word].map((c, i) => `<span class="sb-letter${miss.has(String(i)) ? " is-miss" : ""}${open && i === s.at ? " is-silent" : ""}"${open ? "" : t(String(i), c)}>${P.esc(c)}</span>`).join("")}</p>
          ${open ? P.vi(s.vi) : ""}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].word);
  }

  /* the wishing fountain: what is true now; the class makes the wish; then the wish */
  function fountain(P, ch) {
    const B = ch.L && ch.L.builder; if (!B) return;
    const rows = B.rows.filter((_, i) => [0, 2, 5, 7].includes(i));
    const pic = (r) => B.pickers[1].options[r.pick[1]].image;
    P.add(ch, "grammar", "The wishing fountain", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k];
      return `<article class="pv-slide pv-fountain">
        ${P.pic(pic(r))}
        <div class="pv-text"><p class="sb-book-h">The wishing fountain <span lang="vi">Đài phun nước ước nguyện</span></p>
          <p class="sb-now"><b>Now</b> ${P.esc(P.nice(P.K.sentence(r.q)))}</p>${P.vi(r.qVi)}
          ${open ? `<p class="sb-coin" aria-hidden="true"></p><p class="sb-wish">${P.esc(P.nice(P.K.sentence(r.a)))}</p>${P.vi(r.aVi)}`
            : `<p class="sb-hint">${P.esc("Throw a coin and make the wish: I wish …")}</p>${P.vi("Ném đồng xu và nói điều ước: I wish …")}`}</div>
      </article>`;
    }, (f) => { const r = rows[Math.floor(f / 2)]; return P.K.sentence(f % 2 ? r.a : r.q); });
  }

  /* the reading: Mia's blog. Before reading, guess; then one post a slide (Vietnamese on the next step); the whole blog;
     then "Which week says so?": the same idea in other words, the class picks the week, the proof lights up */
  function blog(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    const posts = R.parts, weeks = posts.map((p) => p.name.split(":")[0]);
    const lit = new Set();
    P.add(ch, "story", "Before reading", 2, (ctx) => {
      const t = P.tap((arg) => { lit.add(arg); P.redraw(); });
      return `<article class="pv-slide pv-blog-before">
        <div class="pv-text"><p class="sb-book-h">Mia’s travel blog <span lang="vi">Blog du lịch của Mia</span></p>
          <p class="pv-ask">${P.esc("What will Mia write about? Tap your guesses.")}</p>${P.vi("Mia sẽ viết về điều gì? Chạm vào điều em đoán.")}
          <ul class="sb-ideas">${R.ideas.map(([idea, src]) => `<li class="sb-idea${lit.has(idea) ? " is-lit" : ""}"${t(idea, idea)}><img src="${P.esc(src)}" alt=""><span>${P.esc(idea)}</span></li>`).join("")}</ul>
          ${ctx.f === 1 ? `<p class="sb-hint">${P.esc("Let’s read and check!")}</p>${P.vi("Cùng đọc để kiểm tra nào!")}` : ""}</div>
      </article>`;
    }, (f) => (f === 0 ? "What will Mia write about?" : "Let’s read and check!"));
    P.add(ch, "story", "Mia’s blog", posts.length * 2 + 1, (ctx) => {
      if (ctx.f >= posts.length * 2) {
        return `<article class="pv-slide pv-blog-all pv-read">
          <div class="pv-text"><div class="sb-browser"><p class="sb-url">mias-year.blog</p>
            ${posts.map((p) => `<p><b>${P.esc(P.nice(p.name))}</b> ${P.esc(P.nice(p.en))}</p>`).join("")}</div></div></article>`;
      }
      const k = Math.floor(ctx.f / 2), p = posts[k];
      return `<article class="pv-slide pv-blog pv-read">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="sb-post-h">${P.esc(P.nice(p.name))}</p>
          <p class="sb-post">${P.esc(P.nice(p.en))}</p>${ctx.f % 2 === 1 ? P.vi(p.vi) : ""}${hear(P, p.en)}</div>
      </article>`;
    }, (f) => (f >= posts.length * 2 ? posts.map((p) => p.en).join(" ") : f % 2 === 0 ? posts[Math.floor(f / 2)].en : ""));
    const M = P.misses();
    P.add(ch, "check", "Which week says so?", R.checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = R.checks[k], miss = M.of(k);
      const post = posts[weeks.indexOf(c.answer)];
      const pick = P.tap((arg) => { if (arg === c.answer) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      const proofed = P.esc(P.nice(post.en)).replace(P.esc(P.nice(c.proof)), `<mark>${P.esc(P.nice(c.proof))}</mark>`);
      return `<article class="pv-slide pv-weeks">
        ${P.pic(post.image)}
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(c.line))}</p>${P.vi(c.vi)}
          ${open ? `<p class="sb-post-h">${P.esc(P.nice(post.name))}</p><p class="sb-post">${proofed}</p>`
            : `<p class="sb-choices">${weeks.slice(0, 4).map((wk) => `<span class="sb-choice${miss.has(wk) ? " is-miss" : ""}"${pick(wk, wk)}>${P.esc(wk)}</span>`).join("")}</p>`}</div>
      </article>`;
    }, (f) => { const c = R.checks[Math.floor(f / 2)]; return f % 2 ? `${c.answer}. ${c.proof}.` : c.line; });
  }

  /* the listening: the radio interview. Hear the part first, then pick the picture; then true or false */
  function radio(P, ch) {
    const Li = ch.L && ch.L.listening; if (!Li) return;
    const heard = (p) => p.heard.map((i) => Li.lines[i][1]).join(" ");
    const M = P.misses();
    P.add(ch, "check", "On air", Li.picks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, p = Li.picks[k], miss = M.of(k);
      const pick = P.tap((arg) => { if (arg === p.answer) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      return `<article class="pv-slide pv-radio">
        <div class="pv-text"><p class="sb-onair">On air <span lang="vi">Đang phát sóng</span></p>${hear(P, heard(p), "Play", "Nghe")}
          <p class="pv-ask">${P.esc(p.ask)}</p>${P.vi(p.askVi)}
          <ul class="sb-opts">${p.options.map(([o, src]) => `<li class="sb-opt${miss.has(o) ? " is-miss" : ""}${open && o === p.answer ? " is-right" : ""}"${open ? "" : pick(o, o)}><img src="${P.esc(src)}" alt=""><span>${P.esc(o)}</span></li>`).join("")}</ul>
          ${open ? `<p class="sb-note">${P.esc(P.nice(Li.lines[p.heard[1]][1]))}</p>${P.vi(Li.lines[p.heard[1]][2])}` : ""}</div>
      </article>`;
    }, (f) => { const p = Li.picks[Math.floor(f / 2)]; return f % 2 ? Li.lines[p.heard[1]][1] : heard(p); });
    const T = P.misses();
    P.add(ch, "check", "True or false?", Li.checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, ans, v] = Li.checks[k], miss = T.of(k);
      const pick = P.tap((arg) => { if (arg === ans) { T.clear(k); P.redraw(ctx.f + 1); } else T.add(k, arg); });
      return `<article class="pv-slide pv-radio-tf">
        ${P.pic(Li.image)}
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(line))}</p>${P.vi(v)}
          <p class="sb-choices">${["True", "False"].map((x) => `<span class="sb-choice${miss.has(x) ? " is-miss" : ""}${open && x === ans ? " is-right" : ""}"${open ? "" : pick(x, x)}>${x}</span>`).join("")}</p>
          ${open ? `<p class="sb-note">${P.esc(ans === "True" ? "Yes, that’s right." : "No, that’s not right.")}</p>` : ""}</div>
      </article>`;
    }, (f) => { const c = Li.checks[Math.floor(f / 2)]; return f % 2 ? c[1] : c[0]; });
  }

  /* the writing: the essay paragraph by paragraph, then the class plans its own and says it */
  function essay(P, ch) {
    const E = ch.L && ch.L.writing; if (!E) return;
    P.add(ch, "story", "The essay", E.paras.length + 1, (ctx) => {
      if (ctx.f >= E.paras.length) {
        return `<article class="pv-slide pv-essay-all pv-read"><div class="pv-text"><p class="sb-book-h">${P.esc(P.nice(E.question))}</p>
          <ol class="sb-paper">${E.paras.map((p) => `<li><b>${P.esc(p.tag)}</b> ${P.esc(P.nice(p.en))}</li>`).join("")}</ol></div></article>`;
      }
      const p = E.paras[ctx.f];
      return `<article class="pv-slide pv-essay pv-read">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="sb-para-tag">${P.esc(p.tag)} <span lang="vi">${P.esc(p.tagVi)}</span></p>
          <p class="sb-post">${P.esc(P.nice(p.en))}</p>${P.vi(p.vi)}${hear(P, p.en)}</div>
      </article>`;
    }, (f) => (f < E.paras.length ? E.paras[f].en : ""));
    const sel = E.plan.map(() => -1);
    P.add(ch, "grammar", "Our plan", E.plan.length + 1, (ctx) => {
      const t = P.tap((arg) => { const [i, j] = arg.split("-").map(Number); sel[i] = j; P.redraw(); });
      const rows = E.plan.slice(0, Math.min(ctx.f + 1, E.plan.length));
      const said = E.plan.map((r, i) => `${r.lead} ${r.options[Math.max(sel[i], 0)][0]}.`).join(" ");
      return `<article class="pv-slide pv-plan">
        <div class="pv-text"><p class="sb-book-h">Our plan <span lang="vi">Dàn ý của lớp</span></p>
          ${rows.map((r, i) => `<div class="sb-plan-row"><p class="sb-plan-lab">${P.esc(r.label)} <span lang="vi">${P.esc(r.labelVi)}</span></p>
            <p class="sb-choices">${r.options.map(([o], j) => `<span class="sb-choice${sel[i] === j ? " is-right" : ""}"${t(`${i}-${j}`, o)}>${P.esc(o)}</span>`).join("")}</p></div>`).join("")}
          ${ctx.f >= E.plan.length ? `<p class="sb-note">${P.esc(P.nice(said))}</p><p class="sb-hint">${P.esc("Now add: In conclusion, …")}</p>${P.vi("Giờ thêm câu kết: In conclusion, …")}`
            : `<p class="sb-hint">${P.esc("Tap the class’s choice.")}</p>${P.vi("Chạm vào lựa chọn của cả lớp.")}`}</div>
      </article>`;
    }, (f) => (f >= E.plan.length ? E.plan.map((r, i) => `${r.lead} ${r.options[Math.max(sel[i], 0)][0]}.`).join(" ") : E.plan[f].label));
  }

  /* check-out: one souvenir at a time. Say its name, then it goes into the suitcase */
  function pack(P, ch) {
    const items = P.K.data.collect.items;
    P.add(ch, "recap", "Pack the suitcase", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      const done = k + (open ? 1 : 0);
      return `<article class="pv-slide pv-pack">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="sb-book-h">Pack the suitcase <span lang="vi">Xếp va li</span></p>
          <p class="pv-ask">${open ? P.esc(P.nice(w.word)) : "What’s this? Say it and pack it!"}</p>${P.vi(open ? w.vi : "Đây là gì? Nói tên rồi xếp vào va li!")}
          <p class="sb-case" aria-label="${done} of ${items.length} packed">${items.map((_, i) => `<span class="${i < done ? "is-in" : ""}"></span>`).join("")}</p></div>
      </article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].word : "What’s this?"));
  }

  window.PeaPresent.start({
    chapter: "Room", chapterVi: "Phòng",
    big: "Check-out", bigVi: "Trả phòng",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    tints: ["sea", "sun", "melon", "glass", "teal", "sand", "plum"],
    bigTint: "night",
    rate: 0.8,
    asks: {
      1: ["What do the friends say?", "Các bạn nói gì?"],
      2: ["What’s the place like?", "Nơi đó thế nào?"],
      3: ["What do they wish?", "Các bạn ước gì?"],
      4: ["What can you see on vacation?", "Đi nghỉ em thấy gì?"],
      5: ["What did Mia write about?", "Mia viết về điều gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["Which part of the essay is it?", "Đây là phần nào của bài luận?"],
    },
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Oh no! It’s the last day!", titleVi: "Ôi không! Hôm nay là ngày cuối rồi!", at: "50% 40%" },
      2: { image: "assets/img/luxurious.webp", title: "Golden chairs by the pool? How luxurious!", titleVi: "Ghế vàng bên hồ bơi? Sang trọng quá!", at: "50% 45%" },
      3: { image: "assets/img/wish-fly.webp", title: "If only you could fly…", titleVi: "Giá mà mình bay được…", at: "50% 40%" },
      4: { image: "assets/img/water-slide.webp", title: "Whoosh! You can do it, can’t you?", titleVi: "Vèo! Em làm được, phải không?", at: "50% 40%" },
      5: { image: "assets/img/rickshaw.webp", title: "A year around the world!", titleVi: "Một năm vòng quanh thế giới!", at: "50% 45%" },
      6: { image: "assets/img/coral-reef.webp", title: "Swim with turtles? Really?", titleVi: "Bơi cùng rùa biển? Thật sao?", at: "50% 45%" },
      7: { image: "assets/img/opinion.webp", title: "Home or abroad? What do you think?", titleVi: "Trong nước hay nước ngoài? Em nghĩ sao?", at: "50% 45%" },
      big: { image: "assets/img/suitcase-full.webp", title: "The taxi is here! Is the suitcase ready?", titleVi: "Taxi đến rồi! Va li xếp xong chưa?", at: "50% 45%" },
    },
    intro: { title: ["Today’s room", "Hôm nay mình học gì"],
      names: { guestbook: ["The guestbook", "Sổ cảm nhận"], silent: ["Silent letters", "Chữ câm"], fountain: ["The wishing fountain", "Đài phun nước ước nguyện"], pack: ["Pack the suitcase", "Xếp va li"] },
      book: { blog: "reading", radio: "listen", essay: "writing" } },
    goals: {
      1: [["I can tell the story of the friends’ last day.", "Em kể được câu chuyện về ngày cuối của các bạn."],
        ["I can say I wish …, a question tag and Let’s …", "Em nói được I wish …, câu hỏi đuôi và Let’s …"]],
      2: [["I can describe a place with eight vacation adjectives.", "Em miêu tả được một nơi với tám tính từ về kỳ nghỉ."],
        ["I can find the silent w and h in write, hour and rhino.", "Em tìm được chữ w, h câm trong write, hour và rhino."]],
      3: [["I can make a wish with was, were or a past verb.", "Em nói được câu ước với was, were hoặc động từ quá khứ."],
        ["I can say I wish I could …", "Em nói được I wish I could …"]],
      4: [["I can add a question tag: It’s hot, isn’t it?", "Em thêm được câu hỏi đuôi: It’s hot, isn’t it?"],
        ["I can use a yes tag after a not sentence.", "Em dùng được đuôi khẳng định sau câu phủ định."]],
      5: [["I can read Mia’s travel blog.", "Em đọc được blog du lịch của Mia."],
        ["I can use Unfortunately, so and but.", "Em dùng được Unfortunately, so và but."]],
      6: [["I can understand details in an interview.", "Em hiểu được chi tiết trong bài phỏng vấn."],
        ["I can ask Have you ever been …? and Where would you like to go?", "Em hỏi được Have you ever been …? và Where would you like to go?"]],
      7: [["I can plan an opinion essay in four paragraphs.", "Em lập được dàn ý bài luận nêu ý kiến bốn đoạn."],
        ["I can use In my opinion, Firstly, Secondly and In conclusion.", "Em dùng được In my opinion, Firstly, Secondly và In conclusion."]],
    },
    review: {
      title: ["Check-out: what we learned", "Trả phòng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Check-out list: I can …", "Danh sách trả phòng: em làm được …"],
      done: ["All packed! Goodbye, Seabreeze Hotel!", "Xếp xong rồi! Tạm biệt khách sạn Seabreeze!"],
      doneImage: "assets/img/suitcase-full.webp",
    },
    teams: [["Shells", "Đội Vỏ sò"], ["Starfish", "Đội Sao biển"]],
    flow: {
      1: ["cover", "intro", "story-a", "words-a:act", "story-b", "words-b:listen", "structure", "grammar:quick", "chat", "flash", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "guestbook", "words-b:zoom", "silent", "structure", "grammar:table", "odd", "spin", "lesson-review"],
      3: ["cover", "intro", "board", "fountain", "structure", "grammar", "order", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar-intro", "grammar-steps", "yesno", "match", "teams", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "blog", "structure", "grammar:quick", "find", "guess", "lesson-review"],
      6: ["cover", "intro", "words-a:listen", "recall-a", "words-b:act", "radio", "structure", "grammar:table", "missing", "lesson-review"],
      7: ["cover", "intro", "words", "essay", "structure", "grammar", "match", "flash", "lesson-review"],
      big: ["cover", "review-map", "pack", "review", "guestbook", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { board: "flip", gram: "stack" },
      4: { word: "stack", yesno: "flip" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", pattern: "flip" },
      7: { word: "flip", gram: "stack" },
    },
    kinds: {
      guestbook(P, ch) { guestbook(P, ch); },   /* the unit's own: the hotel guestbook, which of two opposites fits? */
      silent(P, ch) { silent(P, ch); },         /* Working with words: tap the silent letter */
      fountain(P, ch) { fountain(P, ch); },     /* the wishing fountain: now, then the wish */
      blog(P, ch) { blog(P, ch); },             /* the reading: Mia’s blog, then which week says so? */
      radio(P, ch) { radio(P, ch); },           /* the listening: hear first, then pick; true or false */
      essay(P, ch) { essay(P, ch); },           /* the writing: the model essay, then the class’s own plan */
      pack(P, ch) { pack(P, ch); },             /* check-out: name each souvenir and pack it */
    },
    end: "The suitcase is packed. Goodbye, Seabreeze Hotel! Great work, everyone!", endVi: "Va li đã xếp xong. Tạm biệt khách sạn Seabreeze! Các em làm tốt lắm!",
    home: "Seabreeze Hotel",
  });
})();
