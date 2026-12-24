/* Lighthouse of Languages, Family and Friends 6 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one ship that calls at the lighthouse, and each ship
   comes in its own way. Every lesson starts on a full-screen cover and today's plan and ends with its own review;
   every picture-led slide shows its picture full height beside the words (immersive).
   1 The sand sculptures   the phrases come out of the blur, then the story, the general structure, quick lines,
                           ask and answer, what’s missing
   2 Language words        hear four words first, odd one out, spell the other four, the structure, the grammar block
                           by block, guess the word, spin the wheel
   3 What did he say?      all six travel words on one board, the structure before the words, a close-up on each word,
                           reported speech as a pattern table with questions, put it in order, mystery boxes
   4 All by ourselves      the general structure first, act the pronouns out, built block by block, yes or no, flash
   5 Languages of the World  a spotlight peek, the reading as messages (question, guess, answer), hear the words,
                           the structure, quick lines, match
   6 Why learn a language? close-ups on four words, a voice from each ship (hear a friend, pick the reason), act the
                           other four, say it in English, the structure, quick lines, ask and answer, mystery boxes
   7 Learn English in New York!  the words come out of the blur, the advertisement built part by part, Mia’s three
                           pictures, the rules, the structure, whole lines only, the questions, odd one out, flash
   8 Around the world      all six greetings on one board, which language? (a ship sails in calling hello), the song
                           line by line, hear the words, the structure, the review as a pattern table, put it in order, spin
   The lamp room           every ship on one slide, each lesson's review, which language?, two teams, spin the wheel,
                           mixed questions, the can-do list */
(() => {
  const U = window.PEA_UNIT;
  const L = (id) => U.lessons.find((x) => x.id === id) || {};


  /* ---------- the unit's own slide: a ship sails in calling hello; which language is it? ---------- */
  const LANGS = {
    hello: ["English", "tiếng Anh", "A"], bonjour: ["French", "tiếng Pháp", "B"], hola: ["Spanish", "tiếng Tây Ban Nha", "C"],
    "ni-hao": ["Mandarin", "tiếng Quan Thoại", "D"], konnichiwa: ["Japanese", "tiếng Nhật", "E"], "xin-chao": ["Vietnamese", "tiếng Việt", "F"],
  };
  const keyOf = (w) => String(w.image || "").replace(/^.*\/|\.webp$/g, "");
  function ship(P, ch) {
    const words = (L("8").words || []).filter((w) => LANGS[keyOf(w)]);
    const list = ch.big ? P.shuffle(words).slice(0, 3) : words.slice(0, 4);
    if (list.length < 2) return;
    const all = Object.keys(LANGS);
    const rounds = list.map((w, k) => {
      const right = keyOf(w), others = all.filter((g) => g !== right);
      const opts = [right, others[(k * 2) % others.length], others[(k * 2 + 3) % others.length]];
      return { w, right, opts: [...new Set(opts)].sort() };
    });
    P.add(ch, "check", "Which language?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-ship">
        ${P.pic(r.w.image)}
        <div class="pv-text">${P.kicker(`A ship sails in · ${k + 1} / ${rounds.length}`, "Một con tàu cập bến")}
          <p class="pv-ship-word">${P.esc(P.nice(r.w.word))}</p>
          <p class="pv-ask">Which language is it?</p>${P.vi("Đây là lời chào bằng tiếng nào?")}
          <ul class="pv-ship-opts">${r.opts.map((g) => `<li class="${open ? (g === r.right ? "is-right" : "is-out") : ""}${open && g === r.right && ctx.fresh ? " is-new" : ""}"><b>Flag ${LANGS[g][2]}</b><span>${LANGS[g][0]}</span><span lang="vi">${LANGS[g][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.nice(r.w.word))} is ${LANGS[r.right][0]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? `${r.w.say || r.w.word} It is ${LANGS[r.right][0]}!` : `${r.w.say || r.w.word} Which language is it?`; });
  }

  /* ---------- the book's reading: one message at a time (question, guess, answer) ---------- */
  function magazine(P, ch) {
    const R = (ch.L || {}).reading; if (!R) return;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 3, (ctx) => `<article class="pv-slide pv-mag">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} · ${k + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="pv-mag-q"><span>Q</span>${P.esc(P.nice(p.q))}</p>${P.vi(p.qVi)}
          ${ctx.f === 0 ? `<p class="pv-how">Guess first!</p>${P.vi("Đoán trước nhé!")}` : ""}
          ${ctx.f >= 1 ? `<p class="pv-mag-a${ctx.f === 1 && ctx.fresh ? " is-new" : ""}"><span>A</span>${P.esc(P.nice(p.en))}</p>` : ""}
          ${ctx.f >= 2 ? P.vi(p.vi) : ""}</div>
      </article>`, (f) => (f === 0 ? p.q : f === 1 ? p.en : ""));
    });
    P.add(ch, "story", "The whole article", 1, () => `<article class="pv-slide pv-mag-all">
      <div class="pv-text">${P.kicker(R.title, R.titleVi)}
        <ol class="pv-mag-list">${R.paras.map((p) => `<li><b>${P.esc(P.nice(p.q))}</b> ${P.esc(P.nice(p.en))}</li>`).join("")}</ol>
        <p class="pv-source">${P.esc(R.source)}</p></div>
    </article>`, () => R.paras.map((p) => `${p.q} ${p.en}`).join(" "));
  }

  /* ---------- the book's listening: a voice from each ship, hear a friend, then pick the reason ---------- */
  function voices(P, ch) {
    const N = (ch.L || {}).listening; if (!N) return;
    const reasons = N.speakers.map((s) => s.reason);
    N.speakers.forEach((s, k) => {
      const opts = [s.reason, reasons[(k + 1) % reasons.length], reasons[(k + 2) % reasons.length]].sort();
      P.add(ch, "check", `Voices: ${s.name}`, 3, (ctx) => `<article class="pv-slide pv-arr">
        ${P.pic(s.image)}
        <div class="pv-text">${P.kicker(`A voice from a ship · ${k + 1} / ${N.speakers.length}`, "Giọng nói từ con tàu")}
          <p class="pv-arr-name">${P.esc(s.name)} <span>${P.esc(s.language)}</span></p>
          ${ctx.f === 0 ? `<p class="pv-how">Listen! Why is ${P.esc(s.name)} learning ${P.esc(s.language)}?</p>${P.vi("Nghe nào! Vì sao bạn ấy học?")}` : ""}
          ${ctx.f >= 1 ? `<ul class="pv-arr-opts">${opts.map((r) => `<li class="${ctx.f === 2 ? (r === s.reason ? "is-right" : "is-out") : ""}">${P.esc(r)}</li>`).join("")}</ul>` : ""}
          ${ctx.f === 2 ? `<p class="pv-arr-said">“${P.esc(P.nice(s.en))}”</p>${P.vi(s.vi)}` : ""}</div>
      </article>`, (f) => (f === 0 ? s.en : f === 2 ? `${s.reason}. ${s.en}` : `Why is ${s.name} learning ${s.language}?`));
    });
  }

  /* ---------- the book's writing: the advertisement grows part by part, then Mia's three pictures ---------- */
  function admaker(P, ch) {
    const T = (ch.L || {}).writing; if (!T) return;
    P.add(ch, "story", "The advertisement", T.parts.length, (ctx) => `<article class="pv-slide pv-ad">
      <div class="pv-text">${P.kicker("Build the advertisement", "Xây dựng bài quảng cáo")}
        <ol class="pv-ad-poster">${T.parts.slice(0, ctx.f + 1).map((p, i) => `<li class="pv-ad-${i}${i === ctx.f && ctx.fresh ? " is-new" : ""}"><span class="pv-ad-text">${P.esc(P.nice(p.text))}</span><span class="pv-ad-note">${P.esc(p.note)}<span lang="vi"> · ${P.esc(p.noteVi)}</span></span></li>`).join("")}</ol></div>
    </article>`, (f) => T.parts[f].text);
    const tk = T.task;
    P.add(ch, "story", tk.title, 3, (ctx) => `<article class="pv-slide pv-mia">
      <div class="pv-text">${P.kicker(tk.title, tk.titleVi)}
        <ol class="pv-mia-pics">${tk.pictures.map((src, i) => `<li><span>${i + 1}</span><img src="${P.esc(src)}" alt=""></li>`).join("")}</ol>
        ${ctx.f === 0 ? `<p class="pv-how">${P.esc(tk.how)}</p>${P.vi(tk.howVi)}` : ""}
        ${ctx.f >= 1 ? `<p class="pv-mia-bank">${tk.bank.map((b) => `<span>${P.esc(P.nice(b))}</span>`).join("")}</p>` : ""}
        ${ctx.f === 2 ? `<p class="pv-mia-model">${P.esc(P.nice(tk.model))}</p>` : ""}</div>
    </article>`, (f) => (f === 2 ? tk.model : f === 0 ? tk.how : tk.bank.join(", ")));
  }

  /* ---------- the song, line by line: the gap first, then the word ---------- */
  function song(P, ch) {
    const S = (ch.L || {}).song; if (!S) return;
    const bank = [...new Set(S.lines.map((l) => l.answer))];
    S.lines.forEach((l, k) => {
      const others = bank.filter((b) => b !== l.answer), opts = [l.answer, others[k % others.length]].sort();
      P.add(ch, "story", `Song line ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-songline">
        ${P.pic(l.image)}
        <div class="pv-text">${P.kicker(`Song: ${S.title} · ${k + 1} / ${S.lines.length}`, `Bài hát: ${S.titleVi}`)}
          <p class="pv-song-text">${ctx.f ? P.esc(P.nice(l.line.replace("___", l.answer))) : P.esc(P.nice(l.line)).replace("___", '<span class="pv-song-gap">_____</span>')}</p>
          ${ctx.f ? "" : `<ul class="pv-song-opts">${opts.map((o) => `<li>${P.esc(o)}</li>`).join("")}</ul>`}</div>
      </article>`, (f) => (f ? l.line.replace("___", l.answer) : l.line.replace("___", "...")));
    });
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-song-all">
      <div class="pv-text">${P.kicker(`Song: ${S.title}`, "Hát cả bài")}
        <ol class="pv-song-list">${S.lines.map((l) => `<li>${P.esc(P.nice(l.line.replace("___", l.answer)))}</li>`).join("")}</ol>
        <p class="pv-source">${P.esc(S.source)}</p></div>
    </article>`, () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }

  window.PeaPresent.start({
    chapter: "Ship", chapterVi: "Tàu",
    big: "The lamp room", bigVi: "Phòng đèn",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    tints: ["coral", "glass", "lamp", "sea", "coral", "glass", "lamp", "sea"],
    bigTint: "night",
    asks: {
      1: ["What can you see at the beach?", "Em thấy gì ở bãi biển?"],
      2: ["What’s the word?", "Từ này là gì?"],
      3: ["What did he say?", "Anh ấy đã nói gì?"],
      4: ["Who did it?", "Ai đã làm?"],
      5: ["What’s the word?", "Từ này là gì?"],
      6: ["What does it mean?", "Từ này nghĩa là gì?"],
      7: ["What’s in an advertisement?", "Bài quảng cáo có gì?"],
      8: ["How do you say hello?", "Nói xin chào thế nào?"],
    },
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Who made the best sand sculpture?", titleVi: "Ai làm tượng cát đẹp nhất?", at: "50% 45%" },
      2: { image: "assets/img/multilingual.webp", title: "Five languages in one head?!", titleVi: "Năm thứ tiếng trong một cái đầu?!", at: "50% 40%" },
      3: { image: "assets/img/cyclist.webp", title: "He cycled around Africa!", titleVi: "Anh ấy đạp xe vòng quanh châu Phi!", at: "50% 45%" },
      4: { image: "assets/img/ourselves.webp", title: "We did it all by ourselves!", titleVi: "Tự chúng mình làm hết đấy!", at: "50% 45%" },
      5: { image: "assets/img/world-languages.webp", title: "7,000 languages in the world?", titleVi: "Thế giới có tới 7.000 ngôn ngữ?", at: "50% 45%" },
      6: { image: "assets/img/international.webp", title: "Why learn another language?", titleVi: "Vì sao phải học thêm một thứ tiếng?", at: "50% 45%" },
      7: { image: "assets/img/advert.webp", title: "Come and learn English in New York!", titleVi: "Đến New York học tiếng Anh nào!", at: "50% 40%" },
      8: { image: "assets/img/hero.webp", title: "Hello, bonjour, xin chào!", titleVi: "Xin chào bằng sáu thứ tiếng!", at: "50% 45%" },
      big: { image: "assets/img/lamp-room.webp", title: "Can we light the lighthouse?", titleVi: "Mình có thắp sáng ngọn hải đăng được không?", at: "50% 45%" },
    },
    intro: {
      title: ["Today’s ship", "Hôm nay mình học gì"],
      names: { ship: ["Which language?", "Tiếng nước nào?"] },
      book: { magazine: "reading", voices: "listen", admaker: "writing", song: "song" },
    },
    goals: {
      1: [["I can tell the story of the sand sculpture contest.", "Em kể được câu chuyện cuộc thi điêu khắc cát."],
        ["I can say I’m bilingual. and I’m not fluent.", "Em nói được I’m bilingual. và I’m not fluent."]],
      2: [["I can say language words: accent, dialect, mother tongue …", "Em nói được các từ về ngôn ngữ: accent, dialect, mother tongue …"],
        ["I can make nouns: discover, discovery; bake, bakery.", "Em tạo được danh từ: discover, discovery; bake, bakery."]],
      3: [["I can report what someone said: He said he had cycled around Africa.", "Em thuật lại lời người khác: He said he had cycled around Africa."],
        ["I can change want to wanted and will to would.", "Em đổi được want thành wanted, will thành would."]],
      4: [["I can use myself, yourself, ourselves …", "Em dùng được myself, yourself, ourselves …"],
        ["I can say We did it all by ourselves.", "Em nói được We did it all by ourselves."]],
      5: [["I can read about languages of the world.", "Em đọc được bài về các ngôn ngữ trên thế giới."],
        ["I can say the most widely spoken language.", "Em nói được ngôn ngữ được nói rộng rãi nhất."]],
      6: [["I can say why people learn a language.", "Em nói được vì sao người ta học ngoại ngữ."],
        ["I can say Because I want to … and so I can …", "Em nói được Because I want to … và so I can …"]],
      7: [["I can write an advertisement with a heading and positive adjectives.", "Em viết được bài quảng cáo có tiêu đề và tính từ tích cực."],
        ["I can tell Mia’s story from three pictures.", "Em kể được câu chuyện của Mia qua ba bức tranh."]],
      8: [["I can say hello in six languages and sing Around the world.", "Em chào bằng sáu thứ tiếng và hát bài Around the world."],
        ["I can use said, would and ourselves in one unit review.", "Em dùng được said, would và ourselves khi ôn cả bài."]],
    },
    review: {
      title: ["The keeper’s wall of ships: what we learned", "Bức tường tàu của người gác đèn: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The keeper’s checklist: I can …", "Danh sách của người gác đèn: em làm được …"],
      done: ["The lighthouse shines in every language!", "Ngọn hải đăng chiếu sáng bằng mọi thứ tiếng!"],
      doneImage: "assets/img/lamp-room.webp",
    },
    teams: [["Crabs", "Đội Cua"], ["Dolphins", "Đội Cá heo"]],
    flow: {
      1: ["cover", "intro", "words:reveal", "story", "structure", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words-a:listen", "odd", "words-b:spell", "structure", "grammar", "guess", "spin", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "words:zoom", "grammar:table", "order", "mystery", "lesson-review"],
      4: ["cover", "intro", "structure", "words:act", "grammar", "yesno", "flash", "lesson-review"],
      5: ["cover", "intro", "peek", "magazine", "words:listen", "structure", "grammar:quick", "match", "lesson-review"],
      6: ["cover", "intro", "words-a:zoom", "voices", "words-b:act", "recall", "structure", "grammar:quick", "chat", "mystery", "lesson-review"],
      7: ["cover", "intro", "words:reveal", "admaker", "grammar-intro", "structure", "grammar-steps:quick", "checks", "odd", "flash", "lesson-review"],
      8: ["cover", "intro", "board", "ship", "song", "words:listen", "structure", "grammar:table", "order", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "ship", "teams", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", gram: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", quiz: "stack" },
      7: { word: "stack", gram: "stack" },
      8: { word: "flip", pattern: "stack" },
    },
    kinds: {
      ship(P, ch) { ship(P, ch); },            /* the unit's own: a ship sails in calling hello; which language is it? */
      magazine(P, ch) { magazine(P, ch); },    /* Lesson 5 reading: question, guess, answer */
      voices(P, ch) { voices(P, ch); },        /* Lesson 6 listening: hear a friend, then pick the reason */
      admaker(P, ch) { admaker(P, ch); },      /* Lesson 7 writing: the advertisement part by part, then Mia's story */
      song(P, ch) { song(P, ch); },            /* Lesson 8 song: the gap, then the word */
    },
    end: "The lighthouse is shining. Great work, keepers!", endVi: "Ngọn hải đăng đã sáng. Các người gác đèn giỏi lắm!",
    home: "Lighthouse of Languages",
  });
})();
