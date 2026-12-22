/* Picnic Trail, Family and Friends 3 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js; it builds the
   word, grammar, story, question and game slides from assets/js/unit.js. This file names the stops, sets each stop's
   running order and adds this unit's own slides: full-screen openings, today's plan, the book's parts and the reviews.
   Every picture and icon comes from assets/img/ (ART-PROMPTS.md); nothing is drawn in code.
   1 Hobby picnic        act the hobbies out, odd one out, close-ups, the lake story, put the story in order, mystery boxes
   2 I like … ing        all six on one board, the structures, block by block, ask and answer, yes or no, a flash game
   3 Does he like it?    hear the words first, the pattern as a table, the hobby chart, the song, order, what's missing
   4 Magic e             spell the words, quick sentences, complete the words, the chant, guess the word
   5 Pen pals            spotlight peek, words out of the blur, the webpage, block by block, say it in English, two teams
   6 Choose a pen pal    plain words, listen and match, short forms as a table, the email, point to it, match
   The picnic blanket    the whole trail, one review per stop, two teams, mixed questions, I can, the end */
(() => {
  const U = window.PEA_UNIT;
  const img = (n) => `assets/img/${n}.webp`;
  const ICO = (n) => `<img class="pv-ic" src="${img(`icon-${n}`)}" alt="" aria-hidden="true">`;
  const esc = (s) => window.PeaKit.esc(window.PeaKit.nice(s));

  const PLAN = {
    1: [["words", "8 hobbies", "8 sở thích", "read-comics"], ["story", "A day by the lake", "Một ngày bên hồ", "story-4"], ["speak", "Let’s … / It’s time for …", "Mẫu câu rủ nhau", "story-5"], ["game", "Mystery boxes", "Hộp bí mật", "fish"]],
    2: [["words", "like + verb-ing", "like + -ing", "chess"], ["speak", "Ask and answer", "Hỏi và đáp", "read-comics"], ["game", "Yes or no?", "Đúng hay sai", "skateboard"], ["game", "Flash game", "Nhìn thật nhanh", "take-photos"]],
    3: [["speak", "Does he like …?", "Hỏi về bạn khác", "alex"], ["words", "The hobby chart", "Bảng sở thích", "max"], ["story", "The weekend song", "Bài hát cuối tuần", "song"], ["game", "What’s missing?", "Cái gì biến mất", "tennis"]],
    4: [["words", "Magic e words", "Từ có e thần kỳ", "kite"], ["speak", "Complete the words", "Điền chữ", "cube"], ["story", "The chant", "Bài đọc nhịp", "chant"], ["game", "Guess the word", "Đoán từ", "rope"]],
    5: [["words", "New hobbies", "Sở thích mới", "guitar"], ["story", "Pen pals webpage", "Trang bạn qua thư", "kelly"], ["speak", "I like … and …", "Nối hai sở thích", "paint"], ["game", "Two teams", "Hai đội", "piano"]],
    6: [["story", "Listen and match", "Nghe và nối", "ivan"], ["speak", "Short forms", "Dạng rút gọn", "pen-pal"], ["words", "Write an email", "Viết email", "email"], ["game", "Point and match", "Chỉ và nối", "soccer"]],
  };
  const KIND = { words: ["Words", "Từ vựng"], story: ["Story", "Truyện"], speak: ["Speak", "Nói"], game: ["Game", "Trò chơi"] };
  const GOALS = {
    1: [["I can name eight hobbies.", "Em gọi tên được 8 sở thích."], ["I can say Let’s … and It’s time for ….", "Em nói được Let’s … và It’s time for …"]],
    2: [["I can say what I like and don’t like.", "Em nói được mình thích và không thích gì."], ["I can ask Do you like …?", "Em hỏi được Do you like …?"]],
    3: [["I can ask about a friend with Does … like …?", "Em hỏi được về bạn với Does … like …?"], ["I can sing about the weekend.", "Em hát được về cuối tuần."]],
    4: [["I can read words with magic e.", "Em đọc được từ có chữ e câm."]],
    5: [["I can read about pen pals.", "Em đọc hiểu được về bạn qua thư."], ["I can join two hobbies with and.", "Em nối được hai sở thích bằng and."]],
    6: [["I can listen and match hobbies.", "Em nghe và nối được sở thích."], ["I can write short forms.", "Em viết được dạng rút gọn."]],
  };

  /* ---------- the unit's own slides ---------- */
  const k = (P, ch) => P.CHAPTERS.filter((c) => !c.big);
  const lessonOf = (ch) => ch.L;

  function opening(P, ch) {
    const { image, title, titleVi } = P.o.covers[ch.big ? "big" : ch.id];
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-opening"><img class="pv-opening-pic" src="${image}" alt="">
      <div class="pv-opening-card"><p class="pv-opening-num">${ch.big ? ICO("blanket") : `Stop ${esc(ch.id)}`}</p><h2>${esc(title)}</h2>${P.vi(titleVi)}</div></article>`, () => title);
  }
  function plan(P, ch) {
    const list = PLAN[ch.id];
    P.add(ch, "cover", "Today", list.length + 1, (ctx) => `<article class="pv-slide pv-plan"><h2 class="pv-plan-title">Today’s walk ${P.vi("Hôm nay mình học gì")}</h2>
      <ol class="pv-plan-grid">${list.map(([kind, en, vi, pic], i) => `<li class="${i < ctx.f ? `is-open${i === ctx.f - 1 && ctx.fresh ? " is-new" : ""}` : ""}"><img src="${img(pic)}" alt=""><p><b>${KIND[kind][0]}</b>${i < ctx.f ? `<span>${esc(en)}</span>${P.vi(vi)}` : ""}</p></li>`).join("")}</ol></article>`,
      (f) => (f ? `${list[f - 1][1]}.` : "Today’s walk."));
  }
  const btn = (attrs, inner, cls = "") => `<button type="button" class="pv-tk ${cls}" data-tk ${attrs}>${inner}</button>`;

  /* put the story's pictures back in order: tap them; Next shows the right numbers */
  function storyOrder(P, ch) {
    const panels = ch.L.story.panels;
    const order = P.shuffle(panels.map((_, i) => i));
    P.add(ch, "story", "Story order", 2, (ctx) => `<article class="pv-slide pv-sorder"><h2>Put the story in order!${P.vi("Xếp lại câu chuyện: chạm ảnh theo thứ tự.")}</h2>
      <ul class="pv-sgrid" data-next="1">${order.map((i) => `<li>${btn(`data-order="${i}"`, `<img src="${panels[i].image}" alt="${esc(panels[i].alt)}"><span class="pv-badge">${ctx.f ? i + 1 : ""}</span>`, ctx.f ? "is-shown" : "")}</li>`).join("")}</ul></article>`,
      () => "Put the story in order.");
  }

  function chart(P, ch) {
    const C = ch.L.chart;
    const table = () => `<table class="pv-chart"><thead><tr><th></th>${C.hobbies.map(([h, p]) => `<th><img src="${img(p)}" alt=""><span>${esc(h)}</span></th>`).join("")}</tr></thead>
      <tbody>${C.people.map(([n, p, l]) => `<tr><th><img src="${img(p)}" alt=""><span>${esc(n)}</span></th>${l.map((x) => `<td>${ICO(x ? "check" : "cross")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const asks = [["Alex", 0], ["Max", 1], ["Lee", 2], ["Jack", 1], ["Lee", 0]].map(([who, h]) => ({ who, h: C.hobbies[h][0], likes: C.people.find((p) => p[0] === who)[2][h] }));
    P.add(ch, "grammar", "Hobby chart", 1, () => `<article class="pv-slide pv-chartslide"><h2>Who likes what?${P.vi("Ai thích gì?")}</h2>${table()}</article>`, () => "Who likes what?");
    asks.forEach((a, n) => P.add(ch, "check", `Chart question ${n + 1}`, 2, (ctx) => `<article class="pv-slide pv-chartslide"><h2 class="pv-ask">Does ${esc(a.who)} like ${esc(a.h)}?${P.vi("Nhìn bảng rồi trả lời.")}</h2>${table()}
      <div class="pv-opts">${[["Yes, he does.", 1], ["No, he doesn’t.", 0]].map(([t, v]) => btn(`data-ok="${v === a.likes}"`, esc(t), ctx.f ? (v === a.likes ? "is-right" : "is-out") : "")).join("")}</div></article>`,
      (f) => (f ? (a.likes ? "Yes, he does." : "No, he doesn’t.") : `Does ${a.who} like ${a.h}?`)));
  }

  function song(P, ch) {
    const S = ch.L.song;
    P.add(ch, "story", "Song: listen", 1, () => `<article class="pv-slide pv-song">${P.pic(S.image)}<div class="pv-text"><h2>${esc(S.title)}</h2>${P.vi("Nghe và chạm vào từ em nghe thấy.")}
      <div class="pv-chips">${S.listenFor.map((t) => btn("data-toggle", esc(t))).join("")}</div></div></article>`, () => S.title);
    P.add(ch, "story", "Song: sing", S.lines.length, (ctx) => `<article class="pv-slide pv-lyrics"><h2>${esc(S.title)}</h2><ol>${S.lines.map(([en, vi], i) => `<li class="${i === ctx.f ? "is-now" : ""}"><span>${esc(en)}</span>${i === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol></article>`,
      (f) => S.lines[f][0]);
    const gaps = [[2, "basketball", "chess"], [4, "tennis", "photos"], [5, "chess", "fish"], [6, "photos", "kite"]];
    gaps.forEach(([i, right, wrong], n) => {
      const [en] = S.lines[i], opts = P.shuffle([right, wrong]);
      P.add(ch, "check", `Missing word ${n + 1}`, 2, (ctx) => `<article class="pv-slide pv-missword"><h2>Which word?${P.vi("Từ còn thiếu là gì?")}</h2><p class="pv-big is-long">${esc(en.replace(right, "____"))}</p>
        <div class="pv-opts">${opts.map((t) => btn(`data-ok="${t === right}"`, esc(t), ctx.f ? (t === right ? "is-right" : "is-out") : "")).join("")}</div></article>`, (f) => (f ? en : "Which word?"));
    });
  }

  function chant(P, ch) {
    const C = ch.L.chant;
    P.add(ch, "story", "Chant", C.lines.length, (ctx) => {
      const [en, vi, word] = C.lines[ctx.f], w = ch.L.words.find((x) => x.word.toLowerCase() === word);
      return `<article class="pv-slide pv-word pv-chant">${P.pic(w.image)}<div class="pv-text"><p class="pv-big is-long">${esc(en)}</p>${P.vi(vi)}<p class="pv-ask">Say it with me! ${P.vi("Đọc theo cô nhé!")}</p></div></article>`;
    }, (f) => C.lines[f][0]);
  }

  function cloze(P, ch) {
    ch.L.cloze.forEach(([gapped, word, pic, sound], n) => P.add(ch, "check", `Complete ${n + 1}`, 2, (ctx) => `<article class="pv-slide pv-word pv-cloze">${P.pic(img(pic))}<div class="pv-text">
      <p class="pv-big">${esc(ctx.f ? word : gapped)}</p><p class="pv-ask">Which sound?${P.vi("Âm nào?")}</p>
      <div class="pv-opts">${["a_e", "i_e", "o_e", "u_e"].map((s) => btn(`data-ok="${s === sound}"`, s, ctx.f ? (s === sound ? "is-right" : "is-out") : "")).join("")}</div></div></article>`,
      (f) => (f ? word : "Which sound?")));
  }

  function reading(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-guessread"><h2>${esc(R.topic)}${P.vi("Đoán trước khi đọc: chạm vào ảnh em đoán.")}</h2>
      <ul class="pv-sgrid">${["guitar", "cook", "piano", "soccer", "paint", "shop"].map((n) => `<li>${btn("data-toggle", `<img src="${img(n)}" alt="${n}">`)}</li>`).join("")}</ul></article>`, () => R.topic);
    R.posts.forEach((p) => P.add(ch, "story", `Reading: ${p.who}`, 2, (ctx) => `<article class="pv-slide pv-word pv-read">${P.pic(p.image)}<div class="pv-text"><h2>${esc(p.who)}</h2><p class="pv-passage-big">${esc(p.en)}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`, () => p.en));
    P.add(ch, "story", "Whole webpage", 1, () => `<article class="pv-slide pv-webpage"><h2>${esc(R.title)}</h2><ul>${R.posts.map((p) => `<li><img src="${p.image}" alt=""><b>${esc(p.who)}</b><p>${esc(p.en)}</p></li>`).join("")}</ul></article>`, () => R.title);
    R.who.forEach((q, n) => P.add(ch, "check", `Who is it ${n + 1}`, 2, (ctx) => `<article class="pv-slide pv-who3"><h2>${esc(q.line)}${P.vi(q.vi)}</h2>
      <div class="pv-opts">${R.posts.map((p) => btn(`data-ok="${p.who === q.answer}"`, `<img src="${p.image}" alt=""><span>${esc(p.who)}</span>`, ctx.f ? (p.who === q.answer ? "is-right" : "is-out") : "")).join("")}</div>
      ${ctx.f ? `<p class="pv-proof">“${esc(q.proof)}”</p>` : ""}</article>`, (f) => (f ? `${q.answer}. ${q.proof}` : q.line)));
  }

  function listen(P, ch) {
    const Lr = ch.L.listening, choices = [...Lr.people].sort((a, b) => a.answer.localeCompare(b.answer));
    Lr.people.forEach((p, n) => P.add(ch, "story", `Listen ${n + 1}: ${p.who}`, 2, (ctx) => `<article class="pv-slide pv-word pv-listenpal">${P.pic(p.image)}<div class="pv-text">
      <h2>What does ${esc(p.who)} like?${P.vi("Nghe rồi chọn ảnh. Bấm S để nghe lại.")}</h2>
      <div class="pv-opts">${choices.map((c) => btn(`data-ok="${c.answer === p.answer}"`, `<img src="${c.pic}" alt=""><span>${esc(c.answer)}</span>`, ctx.f ? (c.answer === p.answer ? "is-right" : "is-out") : "")).join("")}</div>
      ${ctx.f ? `<p class="pv-proof">${esc(p.say)}</p>${P.vi(p.vi)}` : ""}</div></article>`, () => p.say));
  }

  function writing(P, ch) {
    const W = ch.L.writing;
    P.add(ch, "story", "Email model", W.model.length, (ctx) => `<article class="pv-slide pv-word pv-email">${P.pic(W.image)}<div class="pv-text"><h2>${esc(W.title)}</h2><ol>${W.model.map((s, i) => (i <= ctx.f ? `<li class="${i === ctx.f && ctx.fresh ? "is-new" : ""}">${esc(s)}${i === ctx.f ? P.vi(W.modelVi[i]) : ""}</li>` : "")).join("")}</ol></div></article>`, (f) => W.model[f]);
    const words = W.caps.text.split(" "), caps = W.caps.answer.split(" ");
    P.add(ch, "check", "Capital letters", 2, (ctx) => `<article class="pv-slide pv-capitals"><h2>Which words need a capital letter?${P.vi("Chạm vào từ cần viết hoa.")}</h2>
      <p class="pv-capline">${words.map((w, i) => btn(`data-ok="${w !== caps[i]}"`, esc(ctx.f ? caps[i] : w), ctx.f && w !== caps[i] ? "is-right" : "")).join(" ")}</p></article>`, (f) => (f ? W.caps.answer : "Which words need a capital letter?"));
    P.add(ch, "grammar", "Your email", 1, () => `<article class="pv-slide pv-frame"><h2>Your turn: write your email!${P.vi("Đến lượt em viết email.")}</h2><ol>${W.frame.map((f) => `<li>${esc(f.replace(/___/g, "______"))}</li>`).join("")}</ol></article>`, () => "Write your email.");
  }

  function lessonReview(P, ch) {
    const list = ch.big ? [] : [ch];
    list.forEach((c) => {
      const L = c.L;
      P.add(ch, "recap", `Review ${c.id}`, 2, (ctx) => `<article class="pv-slide pv-lreview"><h2>Name them!${P.vi("Gọi tên nào!")}</h2>
        <ul class="pv-sgrid">${L.words.map((w) => `<li><img src="${w.image}" alt="">${ctx.f ? `<b>${esc(w.word)}</b>` : ""}</li>`).join("")}</ul></article>`,
        (f) => (f ? L.words.map((w) => w.word).join(", ") : "Name them!"));
    });
    if (!ch.big) goals(P, ch, ch);
  }
  function goals(P, ch, src) {
    const list = GOALS[src.id];
    P.add(ch, "recap", `I can ${src.id}`, list.length + 1, (ctx) => `<article class="pv-slide pv-goals"><h2>I can …${P.vi("Em làm được …")}</h2>
      <ul>${list.map(([en, vi], i) => `<li class="${i < ctx.f ? "is-done" : ""}${i === ctx.f - 1 && ctx.fresh ? " is-new" : ""}">${ICO(i < ctx.f ? "check" : "lock")}<span>${esc(en)}${P.vi(vi)}</span></li>`).join("")}</ul></article>`,
      (f) => (f ? list[f - 1][0] : "I can …"));
  }

  function reviewMap(P, ch) {
    const list = k(P, ch);
    P.add(ch, "recap", "The whole trail", 1, () => `<article class="pv-slide pv-webpage pv-map6"><h2>The whole trail${P.vi("Cả chặng đường")}</h2>
      <ul>${list.map((c) => `<li><img src="${c.stop}" alt=""><b>Stop ${esc(c.id)}</b><p>${esc(c.title)}</p></li>`).join("")}</ul></article>`, () => "The whole trail.");
  }
  function reviewAll(P, ch) {
    k(P, ch).forEach((c) => {
      const s = U.final.summary.find((x) => x.lesson === c.id);
      P.add(ch, "recap", `Stop ${c.id} again`, 2, (ctx) => `<article class="pv-slide pv-lreview"><h2>Stop ${esc(c.id)}: ${esc(c.title)}</h2>
        <ul class="pv-sgrid">${c.words.slice(0, 6).map((w) => `<li><img src="${w.image}" alt=""><b>${ctx.f ? esc(w.word) : "?"}</b></li>`).join("")}</ul>
        ${ctx.f && s ? `<p class="pv-proof">${esc(s.cue)}${s.reply ? ` ${esc(s.reply)}` : ""}</p>` : ""}</article>`, (f) => (f && s ? s.cue : "Name them!"));
    });
  }
  function canDo(P, ch) {
    const all = Object.values(GOALS).map((g) => g[0]);
    P.add(ch, "recap", "I can, all stops", all.length + 2, (ctx) => `<article class="pv-slide pv-goals pv-cando"><h2>Now I can …${P.vi("Giờ em làm được …")}</h2>
      <ul>${all.map(([en], i) => `<li class="${i < ctx.f ? "is-done" : ""}">${ICO(i < ctx.f ? "check" : "lock")}<span>${esc(en)}</span></li>`).join("")}</ul>
      ${ctx.f > all.length ? `<img class="pv-badge-pic" src="${img("badge")}" alt="Picnic badge">` : ""}</article>`, (f) => (f > all.length ? "Great walking!" : f ? all[f - 1][0] : "Now I can"));
  }

  /* taps on the unit's own buttons: the class answers, a wrong one goes grey so they can try again */
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-tk]");
    if (!b) return;
    if (b.hasAttribute("data-toggle")) { b.classList.toggle("is-on"); return; }
    if (b.hasAttribute("data-order")) {
      const list = b.closest("[data-next]"), want = Number(list.dataset.next);
      if (Number(b.dataset.order) + 1 === want) { b.querySelector(".pv-badge").textContent = want; b.classList.add("is-right"); list.dataset.next = want + 1; }
      else b.classList.add("is-try");
      return;
    }
    b.classList.add(b.dataset.ok === "true" ? "is-right" : "is-out");
  });

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Trạm",
    big: "The picnic blanket", bigVi: "Khăn picnic ôn tập",
    calm: true,
    immersive: true,
    /* one full-screen picture per stop, read by the opening slide below */
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Can you catch a fish?", titleVi: "Con có câu được cá không?" },
      2: { image: "assets/img/cover-2.webp", title: "I like it! Do you?", titleVi: "Mình thích! Còn bạn?" },
      3: { image: "assets/img/cover-3.webp", title: "Does Alex like fishing?", titleVi: "Alex có thích câu cá không?" },
      4: { image: "assets/img/cover-4.webp", title: "What can one little e do?", titleVi: "Một chữ e nhỏ làm được gì?" },
      5: { image: "assets/img/cover-5.webp", title: "Who is your new pen pal?", titleVi: "Bạn qua thư mới của em là ai?" },
      6: { image: "assets/img/cover-6.webp", title: "Listen! Who likes what?", titleVi: "Nghe nhé! Ai thích gì?" },
      big: { image: "assets/img/cover-big.webp", title: "The picnic blanket is ready!", titleVi: "Khăn picnic đã trải!" },
    },
    tints: ["brick", "leaf", "lake", "coral", "plum", "gold"],
    bigTint: "night",
    asks: {
      1: ["What do you like doing?", "Em thích làm gì?"],
      2: ["What does he like?", "Bạn ấy thích gì?"],
      3: ["What can you see?", "Em nhìn thấy gì?"],
      4: ["Read the word!", "Đọc từ nào!"],
      5: ["What do they like?", "Các bạn thích gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    teams: [["Kites", "Đội Diều"], ["Boots", "Đội Giày"]],
    flow: {
      1: ["opening", "plan", "words-a:act", "odd", "words-b:zoom", "story", "storyorder", "structure", "grammar:quick", "mystery", "lessonreview"],
      2: ["opening", "plan", "board", "structure", "grammar", "chat", "yesno", "flash", "lessonreview"],
      3: ["opening", "plan", "words:listen", "structure", "grammar:table", "chart", "song", "order", "missing", "lessonreview"],
      4: ["opening", "plan", "words:spell", "structure", "grammar:quick", "cloze", "chant", "guess:pick", "lessonreview"],
      5: ["opening", "plan", "peek", "words:reveal", "reading", "structure", "grammar", "recall", "teams", "lessonreview"],
      6: ["opening", "plan", "words", "listen", "structure", "grammar:table", "writing", "find", "match", "lessonreview"],
      big: ["opening", "reviewmap", "reviewall", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip" },
      2: { gram: "flip", quiz: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", gram: "stack" },
      5: { word: "stack", quiz: "flip" },
      6: { pattern: "flip", word: "flip" },
    },
    kinds: {
      opening(P, ch) { opening(P, ch); },
      plan(P, ch) { plan(P, ch); },
      storyorder(P, ch) { storyOrder(P, ch); },
      chart(P, ch) { chart(P, ch); },
      song(P, ch) { song(P, ch); },
      chant(P, ch) { chant(P, ch); },
      cloze(P, ch) { cloze(P, ch); },
      reading(P, ch) { reading(P, ch); },
      listen(P, ch) { listen(P, ch); },
      writing(P, ch) { writing(P, ch); },
      lessonreview(P, ch) { lessonReview(P, ch); },
      reviewmap(P, ch) { reviewMap(P, ch); },
      reviewall(P, ch) { reviewAll(P, ch); },
      cando(P, ch) { canDo(P, ch); },
    },
    end: "You walked the whole picnic trail. Great work!", endVi: "Các em đi hết đường mòn rồi. Giỏi lắm!",
    home: "Picnic Trail",
  });
})();
