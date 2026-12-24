/* Mix-Up Cup, Family and Friends 4 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one match of the knockout bracket; each match runs its own way.
   1 Sports time          every shirt on the kit rack at once, the first half of the story, act the action words out, the rest
                          of the story and the whole story, the structure, quick lines, say it from the Vietnamese, two teams
   2 Whose is it?         the lost-property bin first (whose is it? tap the owner), the words out of the blur, the structure,
                          the grammar block by block, ask and answer, kit bags to open (mystery boxes)
   3 How did we play?     act every adverb out (run slowly! cheer loudly!), the song, the structure, the rule as a pattern table,
                          the sentences in order, spin the wheel
   4 b, v, w, p           hear each word before seeing it, sound goals (shoot the word into b, v, w or p), the chant,
                          the structure, quick lines, odd one out, guess the word
   5 A game for a cold winter  a spotlight peek, spell the words with gaps, the magazine article before, part by part and whole,
                          find it in the article, the structure, the grammar block by block, yes or no, what's missing
   6 What sports do you like?  the sports in extreme close-up, listen and pick each friend's sport (before any question about it),
                          the structure, play / do / go as a pattern table, point to it, It's or Its writing, a flash game
   Lost-property bin      the bracket (every match on one slide), one review slide per match, the bin again, two teams,
                          mixed questions, then the cup check ticks every match
   Every match opens on a full-screen picture with an exciting title and the match plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const PS = () => window.PeaPresent.show;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-mc-say]");
    if (b) { e.stopPropagation(); window.PeaKit.say(b.dataset.mcSay, { rate: 0.8 }); }
  }, true);
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="mc-hear" data-mc-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  /* the text with one part marked */
  const marked = (P, text, part) => { const t = P.nice(text), p = part ? P.nice(part) : "", k = p ? t.toLowerCase().indexOf(p.toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + p.length))}</mark>${P.esc(t.slice(k + p.length))}`; };

  /* ---------- the unit's own slide: the lost-property bin. A lost thing, four owners; the class says whose it is,
     the teacher taps the owner (a wrong one goes grey), then the name tag: It's hers! ---------- */
  const OWNERS = [
    { id: "nam", name: "Nam", image: "assets/img/nam.webp", pron: "his", vi: "của cậu ấy" },
    { id: "ella", name: "Ella", image: "assets/img/ella.webp", pron: "hers", vi: "của cô ấy" },
    { id: "twins", name: "the twins", image: "assets/img/twins.webp", pron: "theirs", vi: "của họ" },
    { id: "team", name: "us", image: "assets/img/team.webp", pron: "ours", vi: "của chúng mình" },
  ];
  const LOST = [
    { thing: "jacket", image: "assets/img/jacket.webp", owner: "ella", many: false, vi: "áo khoác" },
    { thing: "racket", image: "assets/img/racket.webp", owner: "nam", many: false, vi: "cây vợt" },
    { thing: "backpack", image: "assets/img/backpack.webp", owner: "twins", many: false, vi: "ba lô" },
    { thing: "sneakers", image: "assets/img/sneakers.webp", owner: "nam", many: true, vi: "đôi giày thể thao" },
    { thing: "trophy", image: "assets/img/trophy.webp", owner: "team", many: false, vi: "cúp" },
    { thing: "water bottle", image: "assets/img/water-bottle.webp", owner: "ella", many: false, vi: "bình nước" },
  ];
  function whose(P, ch) {
    const list = ch.big ? LOST.slice(3) : LOST.slice(0, 5), M = P.misses();
    const ask = (r) => (r.many ? `Whose ${r.thing} are these?` : `Whose ${r.thing} is this?`);
    const ans = (r, o) => (r.many ? `They’re ${o.pron}.` : `It’s ${o.pron}.`);
    const t = P.tap((arg) => { const [k, id] = String(arg).split("|"), r = list[Number(k)];
      if (id === r.owner) { M.clear(k); PS().next(); } else M.add(k, id); });
    P.add(ch, "check", "Whose is it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], o = OWNERS.find((x) => x.id === r.owner), miss = M.of(String(k));
      return `<article class="pv-slide pv-whose">
        ${P.pic(r.image)}
        <div class="pv-text"><p class="mc-bin-label" aria-hidden="true">LOST PROPERTY ${k + 1} / ${list.length}</p>
          <p class="pv-ask">${P.esc(P.nice(ask(r)))}</p>${P.vi(`${P.cap(r.vi)} này của ai?`)}
          <ul class="mc-owners" data-hold>${OWNERS.map((x) => { const right = x.id === r.owner, off = open ? !right : miss.has(x.id);
            return `<li class="mc-owner${open && right ? " is-right" : ""}${off ? " is-miss" : ""}"${open || off ? "" : t(`${k}|${x.id}`, x.name)}><img src="${P.esc(x.image)}" alt=""><b>${P.esc(x.name)}</b></li>`; }).join("")}</ul>
          ${open ? `<p class="mc-tag${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(ans(r, o)))}</p>${P.vi(`${r.many ? "Chúng" : "Nó"} là ${o.vi}.`)}`
            : `<p class="mc-hint">${miss.size ? "Not this one. Try again!" : "Whose is it? Say it, then tap the owner."}</p>${P.vi(miss.size ? "Chưa đúng. Thử lại nhé!" : "Của ai nhỉ? Nói to rồi chạm vào chủ nhân.")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)], o = OWNERS.find((x) => x.id === r.owner); return f % 2 ? ans(r, o) : ask(r); });
  }

  /* ---------- the book's own parts ---------- */
  /* lesson 3: the song card (the words and the music are in the book); tap each word when it is sung */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const got = new Set(), t = P.tap((w) => { if (got.has(w)) got.delete(w); else got.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic(G.image)}
        <div class="pv-text"><p class="pv-big is-long">${P.esc(P.nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="mc-say">Student Book page ${P.esc(G.page)}. Listen and sing. Tap each word when you hear it.</p>${P.vi(`Mở sách trang ${G.page}. Nghe và hát. Chạm vào từ khi em nghe thấy.`)}
          <ul class="mc-words" data-hold>${G.listenFor.map((w) => `<li class="mc-word${got.has(w) ? " is-got" : ""}"${t(w, w)}>${P.esc(w)}</li>`).join("")}</ul></div>
      </article>`, () => G.title);
  }
  /* lesson 4: sound goals: hear the word, the class says the first sound, the teacher taps the goal */
  function goals(P, ch) {
    const S = ch.L && ch.L.sorter;
    if (!S) return;
    const M = P.misses(), n = S.items.length;
    const t = P.tap((arg) => { const [k, o] = String(arg).split("|"), it = S.items[Number(k)]; if (o === it.answer) { M.clear(k); PS().next(); } else M.add(k, o); });
    P.add(ch, "check", "Sound goals", n * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = S.items[k], miss = M.of(String(k)), rest = it.word.slice(1);
      return `<article class="pv-slide pv-goals">
        ${P.pic(it.image)}
        <div class="pv-text"><p class="pv-big is-mid mc-word-gap">${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">${P.esc(it.answer)}</mark>` : '<span class="mc-gap" aria-label="blank"></span>'}${P.esc(rest)}</p>
          ${open ? P.vi(it.vi, "pv-vi pv-vi-big") : `<ul class="mc-nets" data-hold>${S.options.map((o) => `<li class="mc-net${miss.has(o) ? " is-miss" : ""}"${miss.has(o) ? "" : t(`${k}|${o}`, o)}>${P.esc(o)}</li>`).join("")}</ul>
            <p class="mc-say">${miss.size ? "Not this goal. Try again!" : "Which goal? b, v, w or p?"}</p>${P.vi(miss.size ? "Chưa đúng khung thành. Thử lại nhé!" : "Khung thành nào? b, v, w hay p?")}`}
          ${hear(P, it.word, "Hear the word", "Nghe từ")}</div>
      </article>`;
    }, (f) => S.items[Math.floor(f / 2)].word);
  }
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    P.add(ch, "story", "Chant", 2, (ctx) => `<article class="pv-slide pv-chant">
        ${P.pic(C.image)}
        <div class="pv-text"><p class="mc-title">${P.esc(P.nice(C.title))}</p>
          <p class="pv-bubble mc-chant">${ctx.f ? P.esc(P.nice(C.en)).replace(/\b([bvwp])/g, "<mark>$1</mark>") : P.esc(P.nice(C.en))}</p>
          ${ctx.f ? P.vi(C.vi) : `<p class="mc-say">Say it slowly. Then say it fast. Find b, v, w and p.</p>${P.vi("Đọc chậm, rồi đọc nhanh. Tìm b, v, w và p.")}`}
          ${hear(P, C.en)}</div>
      </article>`, () => C.en);
  }
  /* lesson 5: the magazine article. Before reading: the question and the pictures; then one part a slide, English alone,
     the next step its key words marked with the Vietnamese; then the whole article; then find it */
  function magazine(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Before you read", 2, (ctx) => `<article class="pv-slide pv-before">
        ${P.pic(R.image)}
        <div class="pv-text"><p class="pv-ask">What do you know about basketball?</p>${P.vi("Em biết gì về bóng rổ?")}
          ${P.at(ctx, 1, `<div class="mc-guess"><p class="mc-say">Guess: where did the first players throw the ball?</p>${P.vi("Đoán xem: những cầu thủ đầu tiên ném bóng vào đâu?")}
            <ul class="mc-thumbs">${R.paras.map((p) => `<li><img src="${esc(p.image)}" alt=""></li>`).join("")}</ul></div>`)}</div>
      </article>`, (f) => (f ? "Guess: where did the first players throw the ball?" : "What do you know about basketball?"));
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Read part ${p.name}`, 2, (ctx) => `<article class="pv-slide pv-part pv-read">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="mc-part-no">${esc(R.title)} · ${k + 1} / ${R.paras.length}</p>
            <p class="pv-bubble mc-para">${ctx.f ? marked(P, p.en, p.key) : esc(nice(p.en))}</p>
            ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="pv-ask mc-q">${esc(nice(p.q))}</p>${P.vi(p.qVi)}`}
            ${hear(P, p.en, "Hear it", "Nghe đoạn này")}</div>
        </article>`, () => p.en);
    });
    P.add(ch, "story", "The whole article", 1, () => `<article class="pv-slide pv-article">
        <p class="mc-mast">Kids’ Sport Weekly</p><p class="mc-headline">${esc(nice(R.title))}</p>
        <ol class="mc-cols">${R.paras.map((p) => `<li><img src="${esc(p.image)}" alt=""><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
    /* find it: a question, three answers; a right tap shows the words in the article that say so */
    const M = P.misses(), list = R.paras.filter((p) => p.q);
    const opts = list.map((p, k) => [p.key, ...list.filter((x, j) => j !== k).map((x) => x.key)].slice(0, 3));
    const order = opts.map((o, k) => (k % 3 === 0 ? [o[1], o[0], o[2]] : k % 3 === 1 ? [o[2], o[1], o[0]] : o));
    const t = P.tap((arg) => { const [k, j] = String(arg).split("|"); if (order[Number(k)][Number(j)] === list[Number(k)].key) { M.clear(k); PS().next(); } else M.add(k, j); });
    P.add(ch, "check", "Find it", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, p = list[k], miss = M.of(String(k));
      return `<article class="pv-slide pv-findit">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="pv-ask">${esc(nice(p.q))}</p>${P.vi(p.qVi)}
          ${open ? `<p class="pv-bubble mc-para${ctx.fresh ? " is-new" : ""}">${marked(P, p.en, p.key)}</p>`
            : `<ul class="mc-answers" data-hold>${order[k].map((x, j) => `<li class="mc-answer${miss.has(String(j)) ? " is-miss" : ""}"${miss.has(String(j)) ? "" : t(`${k}|${j}`, x)}>${esc(nice(x))}</li>`).join("")}</ul>
              <p class="mc-say">${miss.size ? "Not this one. Read again!" : "Find it in the article."}</p>${P.vi(miss.size ? "Chưa đúng. Đọc lại nhé!" : "Tìm câu trả lời trong bài đọc.")}`}</div>
      </article>`;
    }, (f) => { const p = list[Math.floor(f / 2)]; return f % 2 ? p.en : p.q; });
  }
  /* lesson 6: listen and pick the sport, before any question about it */
  function radio(P, ch) {
    const Ls = ch.L && ch.L.listen;
    if (!Ls) return;
    const { esc, nice } = P, sports = Ls.options.map((o) => ch.L.words.find((w) => w.word === o)).filter(Boolean), M = P.misses();
    const t = P.tap((arg) => { const [k, s] = String(arg).split("|"); if (s === Ls.people[Number(k)].sport) { M.clear(k); PS().next(); } else M.add(k, s); });
    P.add(ch, "check", "Listen", Ls.people.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = Ls.people[k], miss = M.of(String(k));
      return `<article class="pv-slide pv-radio">
        ${P.pic(r.image)}
        <div class="pv-text"><p class="pv-ask">What does ${esc(r.who)} like doing?</p>${P.vi(`${r.vi} thích làm gì?`)}
          ${hear(P, r.line, `Hear ${r.who}`, `Nghe ${r.vi}`)}
          <ul class="mc-cards" data-hold>${sports.map((x) => { const right = x.word === r.sport, off = open ? !right : miss.has(x.word);
            return `<li class="mc-card${open && right ? " is-right" : ""}${off ? " is-miss" : ""}"${open || off ? "" : t(`${k}|${x.word}`, x.word)}><img src="${esc(x.image)}" alt=""><b>${esc(x.word)}</b></li>`; }).join("")}</ul>
          ${open ? `<p class="pv-bubble mc-said${ctx.fresh ? " is-new" : ""}">${esc(nice(r.line))}</p>${P.vi(r.lineVi)}`
            : `<p class="mc-say">${miss.size ? "Not this one. Listen again!" : "Listen, then pick the sport."}</p>${P.vi(miss.size ? "Chưa đúng. Nghe lại nhé!" : "Nghe rồi chọn môn thể thao.")}`}</div>
      </article>`;
    }, (f) => Ls.people[Math.floor(f / 2)].line);
  }
  /* lesson 6: It's or Its. The class picks the parts on the board, then the sentences come with It's and Its marked */
  function its(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, st = { places: 0, looks: 0, things: 0, colors: 0 };
    const t = P.tap((arg) => { const [key, i] = String(arg).split("|"); st[key] = Number(i); P.redraw(); });
    const text = () => `Our ${W.places[st.places]} is great. It’s ${W.looks[st.looks]}. Its ${W.things[st.things]} is ${W.colors[st.colors]}.`;
    const row = (key, label) => `<ul class="mc-pick" data-hold aria-label="${label}">${W[key].map((x, i) => `<li class="${st[key] === i ? "is-on" : ""}"${t(`${key}|${i}`, x)}>${esc(nice(x))}</li>`).join("")}</ul>`;
    P.add(ch, "check", "It’s or Its?", 2, (ctx) => `<article class="pv-slide pv-its">
        ${P.pic(W.image)}
        <div class="pv-text"><p class="mc-title">${esc(nice(W.title))}</p>
          ${row("places", "Place")}${row("looks", "What is it like?")}${row("things", "Its …")}${row("colors", "Color")}
          ${ctx.f ? `<p class="pv-bubble mc-write${ctx.fresh ? " is-new" : ""}">${esc(nice(text())).replace("It’s", '<mark class="m-a">It’s</mark>').replace("Its ", '<mark class="m-b">Its</mark> ')}</p>${P.vi(W.tipVi)}`
            : `<p class="pv-ask">It’s or Its? Say the sentences, then write them.</p>${P.vi("It’s hay Its? Nói các câu rồi viết vào vở.")}`}</div>
      </article>`, (f) => (f ? text() : "It’s or Its? Say the sentences, then write them."));
  }

  window.PeaPresent.start({
    chapter: "Match", chapterVi: "Trận",
    big: "Lost-property bin", bigVi: "Thùng đồ thất lạc",
    tints: ["gold", "grape", "sky", "cobalt", "ball", "lime"],
    bigTint: "pitch",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Whose is it?", "Của ai vậy?"],
      3: ["How did they do it?", "Họ đã làm thế nào?"],
      4: ["b, v, w or p?", "b, v, w hay p?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What sport is it?", "Đây là môn gì?"],
    },
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Two teams. One trophy. Who will win?", titleVi: "Hai đội, một chiếc cúp. Ai sẽ thắng?", at: "50% 45%" },
      2: { image: "assets/img/cover-2.webp", title: "Oh no! Whose jacket is whose?", titleVi: "Ôi không! Áo khoác nào của ai?", at: "50% 45%" },
      3: { image: "assets/img/cover-3.webp", title: "Run fast! Or slowly?", titleVi: "Chạy nhanh! Hay chạy chậm?", at: "50% 45%" },
      4: { image: "assets/img/cover-4.webp", title: "A big pig in a vest?!", titleVi: "Một chú heo to mặc áo gi-lê?!", at: "50% 50%" },
      5: { image: "assets/img/cover-5.webp", title: "A game with fruit baskets?!", titleVi: "Một trò chơi với giỏ trái cây?!", at: "50% 45%" },
      6: { image: "assets/img/cover-6.webp", title: "Ball, mat or pool: what do you like doing?", titleVi: "Bóng, thảm hay hồ bơi: em thích làm gì?", at: "50% 45%" },
      big: { image: "assets/img/lost-bin.webp", title: "Empty the lost-property bin!", titleVi: "Dọn sạch thùng đồ thất lạc nào!", at: "50% 50%" },
    },
    intro: {
      title: ["Today’s match plan", "Hôm nay mình học gì"],
      names: { whose: ["Whose is it?", "Của ai vậy?"], goals: ["Sound goals", "Khung thành âm"] },
      book: { song: "song", chant: "chant", magazine: "reading", radio: "listen", its: "writing" },
    },
    goals: {
      1: [["I can name ten sports words.", "Em gọi tên được mười từ về thể thao."],
        ["I can say Let’s win! and We won!", "Em nói được Let’s win! và We won!"]],
      2: [["I can ask Whose jacket is this?", "Em hỏi được Whose jacket is this?"],
        ["I can answer It’s mine, yours, his, hers, ours or theirs.", "Em trả lời được It’s mine, yours, his, hers, ours hoặc theirs."]],
      3: [["I can make adverbs: slow, slowly; happy, happily.", "Em tạo được trạng từ: slow, slowly; happy, happily."],
        ["I can say how they played: They played well.", "Em nói được họ chơi thế nào: They played well."]],
      4: [["I can hear and say b, v, w and p.", "Em nghe và nói được âm b, v, w và p."],
        ["I can read best, vest, vet, wet, pig and big.", "Em đọc được best, vest, vet, wet, pig và big."]],
      5: [["I can read an article about basketball.", "Em đọc được bài báo về bóng rổ."],
        ["I can say who invented basketball and when.", "Em nói được ai nghĩ ra bóng rổ và khi nào."]],
      6: [["I can say play soccer, do judo and go swimming.", "Em nói được play soccer, do judo và go swimming."],
        ["I can write It’s and Its the right way.", "Em viết đúng It’s và Its."]],
    },
    review: {
      title: ["The bracket: what we learned", "Sơ đồ thi đấu: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Cup check: I can …", "Kiểm tra trước khi nhận cúp: em làm được …"],
      done: ["Champions! Everything is back with its owner.", "Vô địch! Mọi món đồ đã về với chủ."],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Green Geckos", "Đội Tắc Kè Xanh"], ["Blue Sharks", "Đội Cá Mập Xanh"]],
    flow: {
      1: ["cover", "intro", "board", "story-a", "words:act", "story-b", "story-all", "structure", "grammar:quick", "recall", "teams", "lesson-review"],
      2: ["cover", "intro", "whose", "words:reveal", "structure", "grammar", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:act", "song", "structure", "grammar:table", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "words:listen", "goals", "chant", "structure", "grammar:quick", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:spell", "magazine", "structure", "grammar", "yesno", "missing", "lesson-review"],
      6: ["cover", "intro", "words:zoom", "radio", "structure", "grammar:table", "find", "its", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "whose", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip" },
      5: { word: "stack", gram: "stack" },
      6: { word: "flip", pattern: "stack" },
    },
    kinds: {
      whose(P, ch) { whose(P, ch); },     /* the lost-property bin: a lost thing, four owners, then the name tag */
      goals(P, ch) { goals(P, ch); },     /* sound goals: shoot the word into b, v, w or p */
      song(P, ch) { song(P, ch); },
      chant(P, ch) { chant(P, ch); },
      magazine(P, ch) { magazine(P, ch); },
      radio(P, ch) { radio(P, ch); },
      its(P, ch) { its(P, ch); },
    },
    end: "The bin is empty. Champions of the Mix-Up Cup!", endVi: "Thùng trống trơn. Vô địch giải Mix-Up Cup!",
    home: "Mix-Up Cup",
  });
})();
