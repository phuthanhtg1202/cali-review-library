/* Clockwork Archive, Family and Friends 6 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one card-catalogue drawer of the archive, and each
   drawer opens in its own way:
   1 The Museum of Inventions  the first story panel, close-ups of the old inventions, the rest of the story, which came
                               first?, the structure, quick sentences, a flash game
   2 Inventors’ words          act the first half, say it from the Vietnamese, spell the rest, verb + ment, the structure,
                               the pattern table, mystery drawers
   3 How was gum made?         hear each word first, the exhibit text one plaque at a time (find the passive), the
                               structure, the grammar block by block, sentences in order, spin the wheel
   4 It’s being repaired!      Professor and Chip, a spotlight peek, the structure, the rule, its steps, ask and answer,
                               point to it, guess the word
   5 The history of the pen    every pen on one shelf, the timeline one era at a time, true or false, which came first?,
                               the structure, quick sentences, what’s missing
   6 Which invention matters?  the first half out of the blur, match, close-ups of the rest, listen and pick the opinion
                               (before any question about it), the structure, the pattern table, two teams
   7 Louis Braille             act the words, the biography part by part, circle the linking word, the structure, the
                               grammar block by block, three pictures to a story, odd one out
   8 Who invented it?          reveal the first half, the unit quiz card by card, hear the rest, the song card, the
                               structure, quick fixes, the drawer’s questions, guess the word (the teacher picks)
   The display cases           the archive map, one review slide per drawer, which came first?, spin, two teams, mixed
                               questions, then every case is ticked and the archive clock runs again
   Every drawer opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends
   with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const PS = () => window.PeaPresent.show;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="cw-hear" data-cw-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-cw-say]");
    if (b) window.PeaKit.say(b.dataset.cwSay, { rate: 0.8 });
  });
  /* the text with some of its words marked */
  const marked = (P, text, parts) => { let h = P.esc(P.nice(text));
    (parts || []).filter(Boolean).forEach((p) => { const t = P.esc(P.nice(p)); h = h.replace(t, `<mark>${t}</mark>`); }); return h; };
  const L = (P, id) => P.K.lesson(id);

  /* ---------- the unit's own slide: which came first? ----------
     Two inventions from the archive, each in its case; the class points to the older one, then both years open. */
  const PAIRS = [["1", "telephone", "1", "cell phone"], ["5", "quill pen", "5", "ballpoint pen"], ["1", "bike", "5", "Space Pen"], ["5", "papyrus", "5", "fountain pen"], ["7", "raised dots", "1", "telephone"], ["1", "car", "1", "cell phone"]];
  function firstOf(P, ch) {
    const word = (id, w) => L(P, id).words.find((x) => x.word === w);
    const all = PAIRS.map(([a, x, b, y]) => [word(a, x), word(b, y)]).filter(([p, q]) => p && q);
    const list = ch.big ? all.slice(3, 6) : ch.L && ch.L.id === "5" ? all.slice(1, 4) : all.slice(0, 3);
    if (!list.length) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(PS().pos.f / 2); if (arg === "0") { M.clear(k); PS().next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which came first?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, pair = list[k], miss = M.of(k);
      /* the older one is drawn on the left in even rounds and on the right in odd ones */
      const shown = k % 2 ? [pair[1], pair[0]] : pair;
      return `<article class="pv-slide cw-first${open ? " is-open" : ""}">${P.kicker(`Which came first? ${k + 1} / ${list.length}`, "Cái nào có trước?")}
        <p class="pv-call">Which came first?</p>${P.vi("Phát minh nào ra đời trước?")}
        <ul class="cw-cases" data-hold>${shown.map((w) => { const old = w === pair[0], id = old ? "0" : "1";
          return `<li class="cw-case${open ? (old ? " is-right" : " is-off") : miss.has(id) ? " is-miss" : ""}"${open ? "" : t(id, w.word)}>
            <img src="${P.esc(w.image)}" alt=""><b>${P.esc(P.nice(w.word))}</b>${open ? `<span class="cw-year">${P.esc(w.year)}</span>` : ""}</li>`; }).join("")}</ul>
        ${open ? `<p class="pv-verdict is-yes">The ${P.esc(P.nice(pair[0].word))} came first: ${P.esc(pair[0].year)}.</p>${P.vi(`${pair[0].vi} có trước.`)}` : miss.size ? `<p class="cw-hint">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}` : ""}
      </article>`;
    }, (f) => { const p = list[Math.floor(f / 2)]; return f % 2 ? `The ${p[0].word} came first. ${p[0].year}.` : `Which came first? The ${p[0].word} or the ${p[1].word}?`; });
  }

  /* ---------- Lesson 2: verb + ment ---------- */
  function ment(P, ch) {
    const S = ch.L && ch.L.suffix;
    if (!S) return;
    P.add(ch, "word", "verb + ment", S.pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, p = S.pairs[k];
      return `<article class="pv-slide cw-ment">${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`verb + ment ${k + 1} / ${S.pairs.length}`, "động từ + ment")}
          <p class="cw-ment-line"><span>${P.esc(p.verb)}</span><b aria-hidden="true">+ ment →</b><mark class="${open ? "" : "is-gap"}">${open ? P.esc(p.noun) : "?"}</mark></p>
          ${open ? `${P.vi(p.vi, "pv-vi pv-vi-big")}<p class="pv-bubble cw-said">${P.esc(P.nice(p.model))}</p>${P.vi(p.modelVi)}` : `<p class="pv-ask">What’s the noun?</p>${P.vi("Danh từ là gì?")}`}</div>
      </article>`;
    }, (f) => { const p = S.pairs[Math.floor(f / 2)]; return f % 2 ? `${p.noun}. ${p.model}` : `${p.verb}. What's the noun?`; });
  }

  /* ---------- Lesson 3: the exhibit text, one plaque at a time; the second step lights the passive ---------- */
  function plaque(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R || R.timeline || R.bio) return;
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide cw-before">${P.pic(ch.L.words[0].image)}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}
          <p class="pv-ask">Is chewing gum new or very old? Guess!</p>${P.vi("Kẹo cao su mới có hay đã có từ rất lâu? Đoán xem!")}</div></article>`, () => R.title);
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.name}`, 2, (ctx) => `<article class="pv-slide cw-read">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Read ${k + 1} / ${R.parts.length}`, "Đọc")}
            <p class="cw-era">${P.esc(P.nice(p.name))}</p>
            <p class="pv-bubble cw-para">${ctx.f ? marked(P, p.en, p.spot) : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? P.vi(p.vi) : `<p class="pv-ask">${(p.spot || []).length ? "Find the passive: was / were + past participle." : "What did people chew?"}</p>`}
            ${hear(P, p.en)}</div></article>`, () => p.en);
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide cw-all">${P.kicker("The whole text", "Cả bài")}
        <p class="cw-all-title">${P.esc(P.nice(R.title))}</p>
        <ol class="cw-all-list">${R.parts.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><p><b>${P.esc(P.nice(p.name))}.</b> ${marked(P, p.en, p.spot)}</p></li>`).join("")}</ol></article>`,
    () => R.parts.map((p) => p.en).join(" "));
  }

  /* ---------- Lesson 5: the pen timeline, one era a slide, then true or false ---------- */
  function shelf(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R || !R.timeline) return;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Timeline: ${p.year}`, 2, (ctx) => `<article class="pv-slide cw-era-slide">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`The timeline ${k + 1} / ${R.parts.length}`, "Dòng thời gian")}
            <p class="cw-year-big">${P.esc(P.nice(p.year))}</p><p class="cw-era">${P.esc(P.nice(p.name))}</p>
            <p class="pv-bubble cw-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : `<p class="pv-ask">What did people write with?</p>`}
            ${hear(P, p.en)}</div>
          <ol class="cw-line" aria-hidden="true">${R.parts.map((x, j) => `<li class="${j === k ? "is-now" : j < k ? "is-past" : ""}">${P.esc(x.year)}</li>`).join("")}</ol></article>`, () => p.en);
    });
  }
  function tf(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R || !R.checks) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(PS().pos.f / 2); if ((arg === "t") === R.checks[k][1]) { M.clear(k); PS().next(); } else M.add(k, arg); });
    P.add(ch, "check", "True or False?", R.checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [s, ok] = R.checks[k], miss = M.of(k);
      return `<article class="pv-slide cw-tf">${P.kicker(`True or False? ${k + 1} / ${R.checks.length}`, "Đúng hay sai?")}
        <p class="pv-call">${P.esc(P.nice(s))}</p>
        <ul class="cw-tf-opts" data-hold>${[["t", "True", "Đúng"], ["f", "False", "Sai"]].map(([id, en, v]) => { const right = (id === "t") === ok;
          return `<li class="${open ? (right ? "is-right" : "is-off") : miss.has(id) ? "is-miss" : ""}"${open ? "" : t(id, en)}><b>${en}</b><span lang="vi">${v}</span></li>`; }).join("")}</ul>
        ${open ? `<p class="pv-verdict ${ok ? "is-yes" : "is-no"}">${ok ? "True!" : "False!"}</p>` : ""}</article>`;
    }, (f) => { const c = R.checks[Math.floor(f / 2)]; return f % 2 ? (c[1] ? "True!" : "False!") : c[0]; });
  }

  /* ---------- Lesson 6: hear each child, then pick the opinion (a–d) ---------- */
  function opinions(P, ch) {
    const Li = ch.L && ch.L.listening;
    if (!Li) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(PS().pos.f / 2); if (arg === Li.speakers[k].answer) { M.clear(k); PS().next(); } else M.add(k, arg); });
    Li.speakers.forEach((s, k) => {
      P.add(ch, "check", `Listen: ${s.who}`, 2, (ctx) => {
        const open = ctx.f === 1, miss = M.of(k);
        return `<article class="pv-slide cw-hear-slide">${P.pic(s.image)}
          <div class="pv-text">${P.kicker(`Listen ${k + 1} / ${Li.speakers.length}`, "Nghe")}
            <p class="pv-ask">${P.esc(s.who)}: why is it important?</p>${P.vi("Vì sao nó quan trọng?")}
            ${hear(P, s.en, `Hear ${s.who}`, "Nghe")}
            <ul class="cw-ops" data-hold>${Li.opinions.map(([id, en]) => `<li class="${open ? (id === s.answer ? "is-right" : "is-off") : miss.has(id) ? "is-miss" : ""}"${open ? "" : t(id, en)}><b>${id}</b> ${P.esc(P.nice(en))}</li>`).join("")}</ul>
            ${open ? `<p class="pv-bubble cw-said">${P.esc(P.nice(s.en))}</p>${P.vi(s.vi)}` : ""}</div></article>`;
      }, (f) => (f ? `${s.answer}. ${s.en}` : s.en));
    });
  }

  /* ---------- Lesson 7: the biography part by part, circle the linking word, three pictures to a story ---------- */
  function bio(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R || !R.bio) return;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Louis Braille: ${p.name}`, 2, (ctx) => `<article class="pv-slide cw-bio">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`The biography ${k + 1} / ${R.parts.length}`, "Tiểu sử")}
            <p class="cw-era">${P.esc(P.nice(p.name))}</p>
            <p class="pv-bubble cw-para">${ctx.f ? marked(P, p.en, [p.key]) : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? `${P.vi(p.vi)}<p class="cw-tip">${P.esc(P.nice(p.tip))}</p>` : `<p class="pv-ask">What happened?</p>${P.vi("Chuyện gì đã xảy ra?")}`}
            ${hear(P, p.en)}</div></article>`, () => p.en);
    });
  }
  function linkers(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.circle) || [];
    if (!list.length) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(PS().pos.f / 2); if (arg === list[k][2]) { M.clear(k); PS().next(); } else M.add(k, arg); });
    P.add(ch, "check", "Circle the linking word", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [a, opts, right, b, v] = list[k], miss = M.of(k);
      return `<article class="pv-slide cw-link">${P.kicker(`Circle it ${k + 1} / ${list.length}`, "Khoanh từ nối")}
        <p class="pv-call">${P.esc(P.nice(a))} <span class="cw-slot">${open ? P.esc(right) : "____"}</span> ${P.esc(P.nice(b))}</p>
        ${open ? P.vi(v) : `<ul class="cw-ops is-row" data-hold>${opts.map((o) => `<li class="${miss.has(o) ? "is-miss" : ""}"${t(o, o)}><b>${P.esc(o)}</b></li>`).join("")}</ul>`}</article>`;
    }, (f) => { const c = list[Math.floor(f / 2)]; return f % 2 ? `${c[0]} ${c[2]} ${c[3]}` : `${c[0]} ... ${c[3]}`; });
  }
  function story3(P, ch) {
    const T = ch.L && ch.L.reading && ch.L.reading.task;
    if (!T) return;
    const lines = T.model.split(/(?<=[.!])\s+/);
    P.add(ch, "check", T.title, lines.length + 1, (ctx) => `<article class="pv-slide cw-three">${P.kicker(`Your story: ${T.title}`, `Câu chuyện của em: ${T.titleVi}`)}
        <ol class="cw-three-pics">${T.images.map((src, i) => `<li><span>${i + 1}</span><img src="${P.esc(src)}" alt=""></li>`).join("")}</ol>
        ${ctx.f === 0 ? `<p class="pv-ask">Look at the pictures. What happens? Use: ${T.useful.join(", ")}.</p>${P.vi("Nhìn tranh. Chuyện gì xảy ra? Dùng các từ gợi ý.")}`
          : `<div class="cw-three-text">${lines.slice(0, ctx.f).map((l, i) => `<p class="${i === ctx.f - 1 && ctx.fresh ? "is-new" : ""}">${marked(P, l, ["To begin with", "Soon after", "Later", "During"])}</p>`).join("")}</div>`}</article>`,
    (f) => (f ? lines[f - 1] : `${T.title}. Look at the pictures. What happens?`));
  }

  /* ---------- Lesson 8: the unit quiz card by card, the song card ---------- */
  function quizcard(P, ch) {
    const Q = ch.L && ch.L.quiz;
    if (!Q) return;
    P.add(ch, "quiz", "The unit quiz", Q.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [q, a, v] = Q[k];
      return `<article class="pv-slide cw-quiz">${P.kicker(`Unit quiz ${k + 1} / ${Q.length}`, "Đố vui cả bài")}
        <span class="cw-quiz-no">${k + 1}</span><p class="pv-call">${P.esc(P.nice(q))}</p>${P.vi(v)}
        ${open ? `<p class="pv-verdict is-yes cw-quiz-a">${P.esc(P.nice(a))}</p>` : `<p class="cw-hint">Say it! Then show the answer.</p>${P.vi("Nói đáp án rồi xem nhé.")}`}</article>`;
    }, (f) => { const q = Q[Math.floor(f / 2)]; return f % 2 ? q[1] : q[0]; });
  }
  function songcard(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const on = new Set();
    const W = ch.words || [];
    const pic = (x) => { const hit = W.find((w) => x.startsWith(w.word) || w.word.startsWith(x.replace(/s$/, ""))); return hit ? hit.image : ""; };
    const t = P.tap((arg) => { if (on.has(arg)) on.delete(arg); else on.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide cw-song">${P.kicker("Song", "Bài hát")}
        <p class="pv-big is-long">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
        <p class="cw-hint">Student Book page ${P.esc(S.page)}. Listen and tap each picture when you hear it.</p>${P.vi(`Mở sách trang ${S.page}. Nghe và chạm vào tranh khi em nghe thấy.`)}
        <ul class="cw-song-tiles" data-hold>${S.listenFor.map((x, k) => `<li class="${on.has(String(k)) ? "is-on" : ""}"${t(String(k), x)}>${pic(x) ? `<img src="${P.esc(pic(x))}" alt="">` : ""}<b>${P.esc(x)}</b></li>`).join("")}</ul></article>`, () => S.title);
  }

  window.PeaPresent.start({
    chapter: "Drawer", chapterVi: "Ngăn kéo",
    big: "Display cases", bigVi: "Tủ trưng bày",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    rate: 0.8,
    tints: ["verdigris", "brass", "copper", "plum", "walnut", "sage", "ink", "amber"],
    bigTint: "night",
    asks: {
      1: ["What can you see in the museum?", "Em thấy gì trong bảo tàng?"],
      2: ["What’s the word?", "Từ này là gì?"],
      3: ["What is it?", "Đây là gì?"],
      4: ["What is being done?", "Việc gì đang được làm?"],
      5: ["What did people write with?", "Người ta viết bằng gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What’s the word?", "Từ này là gì?"],
      8: ["Who invented it?", "Ai đã phát minh ra nó?"],
    },
    covers: {
      1: { image: "assets/img/story-2.webp", title: "A car with only three wheels?!", titleVi: "Ô tô mà chỉ có ba bánh?!", at: "50% 45%" },
      2: { image: "assets/img/experiment.webp", title: "Think like an inventor!", titleVi: "Nghĩ như một nhà phát minh!", at: "50% 45%" },
      3: { image: "assets/img/chicle-tree.webp", title: "Chewing gum from a tree?", titleVi: "Kẹo cao su từ một cái cây?", at: "50% 40%" },
      4: { image: "assets/img/chip-4.webp", title: "Who is eating the popcorn?", titleVi: "Ai đang ăn bỏng ngô thế?", at: "50% 45%" },
      5: { image: "assets/img/space-pen.webp", title: "A pen that writes in space!", titleVi: "Cây bút viết được ngoài vũ trụ!", at: "50% 45%" },
      6: { image: "assets/img/listen-tv.webp", title: "Which invention would you keep?", titleVi: "Em sẽ giữ lại phát minh nào?", at: "50% 45%" },
      7: { image: "assets/img/raised-dots.webp", title: "Reading with your fingers?", titleVi: "Đọc bằng đầu ngón tay?", at: "50% 45%" },
      8: { image: "assets/img/ice-cream.webp", title: "Who invented ice cream?", titleVi: "Ai đã phát minh ra kem?", at: "50% 45%" },
      big: { image: "assets/img/display-cases.webp", title: "Can we fill every case?", titleVi: "Mình có xếp đầy mọi tủ không?", at: "50% 45%" },
    },
    intro: {
      title: ["Today’s drawer", "Hôm nay mình học gì"],
      names: { first: ["Which came first?", "Cái nào có trước?"], ment: ["verb + ment", "động từ + ment"], tf: ["True or False?", "Đúng hay sai?"], linkers: ["Circle the linking word", "Khoanh từ nối"], quizcard: ["The unit quiz", "Đố vui cả bài"] },
      book: { plaque: "reading", shelf: "reading", opinions: "listen", bio: "reading", story3: "writing", songcard: "song" },
    },
    goals: {
      1: [["I can tell the story of the Museum of Inventions.", "Em kể được câu chuyện ở Bảo tàng Phát minh."],
        ["I can say It was made in the 1880s. and It looks like a brick!", "Em nói được It was made in the 1880s. và It looks like a brick!"]],
      2: [["I can say eight invention words: build, design, device, discover …", "Em nói được tám từ về phát minh: build, design, device, discover …"],
        ["I can make nouns with -ment: achieve, achievement.", "Em tạo được danh từ với -ment: achieve, achievement."]],
      3: [["I can use the passive: Tea is grown in China.", "Em dùng được câu bị động: Tea is grown in China."],
        ["I can say what happened: Factories were opened in the 1880s.", "Em nói được chuyện đã xảy ra: Factories were opened in the 1880s."]],
      4: [["I can say what is being done now: My computer is being repaired.", "Em nói được việc đang được làm: My computer is being repaired."],
        ["I can ask What’s happening? and answer with is being.", "Em hỏi được What’s happening? và trả lời với is being."]],
      5: [["I can read a timeline about the history of the pen.", "Em đọc được dòng thời gian về lịch sử chiếc bút."],
        ["I can say It was made from reeds. and It was invented by …", "Em nói được It was made from reeds. và It was invented by …"]],
      6: [["I can explain words like nib, hollow and rotate.", "Em giải thích được các từ như nib, hollow, rotate."],
        ["I can say which invention is the most important and why.", "Em nói được phát minh nào quan trọng nhất và vì sao."]],
      7: [["I can read a biography of Louis Braille.", "Em đọc được tiểu sử Louis Braille."],
        ["I can write a story with To begin with, Soon after and During.", "Em viết được câu chuyện với To begin with, Soon after và During."]],
      8: [["I can answer the unit quiz and sing Great inventions.", "Em trả lời được câu đố và hát bài Great inventions."],
        ["I can fix passive sentences.", "Em sửa được câu bị động sai."]],
    },
    review: {
      title: ["The archive catalogue: what we learned", "Danh mục kho: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Curator’s checklist: I can …", "Danh sách của người quản lý: em làm được …"],
      done: ["The archive clock is ticking again!", "Đồng hồ kho đã chạy lại!"],
      doneImage: "assets/img/display-cases.webp",
    },
    teams: [["Gears", "Đội Bánh răng"], ["Keys", "Đội Chìa khóa"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "first", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "words-a:act", "recall-a", "words-b:spell", "ment", "structure", "grammar:table", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "plaque", "structure", "grammar", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "story", "peek", "structure", "grammar-intro", "grammar-steps", "chat", "find", "guess", "lesson-review"],
      5: ["cover", "intro", "board", "shelf", "tf", "first", "structure", "grammar:quick", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:zoom", "opinions", "structure", "grammar:table", "teams", "lesson-review"],
      7: ["cover", "intro", "words:act", "bio", "linkers", "structure", "grammar", "story3", "odd", "lesson-review"],
      8: ["cover", "intro", "words-a:reveal", "quizcard", "words-b:listen", "songcard", "structure", "grammar:quick", "checks", "guess:pick", "lesson-review"],
      big: ["cover", "review-map", "review", "first", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "stack", word: "flip" },
      2: { word: "stack", pattern: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { story: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "stack" },
      7: { word: "stack", story: "flip" },
      8: { word: "flip", pattern: "stack" },
    },
    kinds: {
      first(P, ch) { firstOf(P, ch); },          /* which came first? two inventions in their cases */
      ment, plaque, shelf, tf, opinions, bio, linkers, story3, quizcard, songcard,
    },
    end: "Every case is full and the archive clock is ticking again. Great work, curators!", endVi: "Tủ nào cũng đầy và đồng hồ kho lại chạy. Các em làm tốt lắm!",
    home: "Clockwork Archive",
  });
})();
