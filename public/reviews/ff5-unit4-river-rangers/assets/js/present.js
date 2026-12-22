/* River Rangers, Family and Friends 5 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a stop on the boardwalk by the river; each stop opens in its own way.
   1 Trouble at the river   the first panel of the TV story, act the phrases out, the rest of the story, quick lines, ask and answer, a flash game
   2 Words for our planet   hear each word before seeing it, yes or no, the general structure, the grammar as a pattern table, match, spin the wheel
   3 When it happened       spotlight peek, half the actions in close-up, the structure, the grammar built block by block, spell the rest, put it in order, mystery boxes
   4 Then and now           then or now? first, the words come out of the blur, the structure, the rule before its steps, odd one out, guess the word
   5 An amazing eco home    close-ups, every word on one board, THE READING (guess first, part by part, the whole text, check the guesses), quick lines, recall, what’s missing
   6 Saving energy          spell half the words, ask and answer, act the rest, the grammar as a pattern table, point to it, two teams
   7 Eco cabins             the structure first, the rule, the places come out of the blur, the joining steps, put it in order,
                            THE WRITING (which word joins them? then your own advert), a peek game
   8 We can save our planet every word on one board, THE SONG, act the words, the grammar, my planet promise, the planet quiz, guess the word
   River clean-up           the whole unit on one slide, one review slide per stop, then or now?, spin, two teams, mixed questions, the can-do list
   Every stop opens on a full-screen picture with an exciting title and today's plan, ends with its own review,
   and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: the same place or person then and now; the class says the used to sentence before it shows */
  function thennow(P, ch) {
    const L = P.K.lessons.find((x) => x.thenNow);
    if (!L) return;
    const list = ch.big ? P.shuffle(L.thenNow).slice(0, 2) : L.thenNow;
    P.add(ch, "check", "Then or now?", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, t = list[k];
      return `<article class="pv-slide pv-tn">
        <div class="pv-tn-pair">
          <figure class="pv-tn-side is-then${s === 2 ? " is-done" : ""}"><span class="pv-tn-tag">THEN</span>${P.pic(t.then)}</figure>
          <figure class="pv-tn-side is-now${s < 2 ? " is-hidden" : ""}${s === 2 && ctx.fresh ? " is-new" : ""}"><span class="pv-tn-tag">NOW</span>${s === 2 ? P.pic(t.now) : '<div class="pv-tn-wait" aria-hidden="true">?</div>'}</figure>
        </div>
        <div class="pv-text">${P.kicker(`Then or now? ${k + 1} / ${list.length}`, "Ngày xưa hay bây giờ?")}
          ${s === 0 ? `<p class="pv-ask">What used to be true?</p>${P.vi("Ngày xưa thế nào? Dùng used to.")}` : `<p class="pv-tn-line">${P.esc(P.nice(t.was))}</p>${P.vi(t.wasVi)}`}
          ${s === 2 ? `<p class="pv-tn-line is-now">${P.esc(P.nice(t.is))}</p>${P.vi(t.isVi)}` : ""}</div>
      </article>`;
    }, (f) => { const t = list[Math.floor(f / 3)], s = f % 3; return s === 0 ? "What used to be true?" : s === 1 ? t.was : `${t.was} ${t.is}`; });
  }

  /* ---------- the book's own parts: a tap answers, a wrong tap goes grey, Next always works ---------- */
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const say = (text) => window.PeaKit.say(text, { rate: 0.78 });
  const img = (name) => `assets/img/${name}.webp`;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs) => `<span class="rr-hear"${attrs}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`;
  const task = (P, en, viText) => `<p class="rr-task">${P.esc(en)}</p>${P.vi(viText)}`;

  /* Stop 5, the reading: guess first; read it part by part; see the whole text; check each guess against its sentence */
  const IDEAS = [
    ["coal and oil", "than đá và dầu", "coal-oil", false, "They don’t use fossil fuels like coal or oil."],
    ["rooms under the ground", "phòng dưới mặt đất", "underground", true, "Most of it is underground."],
    ["vegetables on top of the house", "rau trên nóc nhà", "vegetables-roof", true, "They grow vegetables in the soil on top of the house."],
    ["a house that cost a lot", "ngôi nhà rất đắt tiền", "eco-home", false, "It was very cheap to build."],
    ["water from a well", "nước lấy từ giếng", "well", true, "They get water from a well."],
    ["recycled materials", "vật liệu tái chế", "recycled", true, "He used recycled materials."],
  ];
  function readBefore(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const mine = new Set();
    const t = P.tap((k) => { if (mine.has(k)) mine.delete(k); else mine.add(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide pv-guessfirst">${P.kicker("Before we read", "Trước khi đọc")}
        <div class="rr-head"><p class="pv-call">What will we find at an eco home?</p>${P.vi("Ở ngôi nhà sinh thái sẽ có gì? Chạm vào điều em đoán là có.")}</div>
        <ul class="rr-ideas" data-hold>${IDEAS.map(([en, viText, pic], k) => `<li class="${mine.has(String(k)) ? "is-on" : ""}"${t(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(en)}</b><span lang="vi">${P.esc(viText)}</span></li>`).join("")}</ul>
      </article>`, () => "What will we find at an eco home?");
  }
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Reading ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <p class="rr-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}
            ${hearBtn(hear(0))}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.paras.map((p) => p.en).join(" "), hear = P.tap(() => say(all));
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-wholetext">${P.kicker("The whole text", "Cả bài đọc")}
        <div class="rr-sheet"><p class="rr-sheet-title">${P.esc(P.nice(R.title))}</p>${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}${hearBtn(hear(0))}</div>
      </article>`, () => R.title);
  }
  function readAfter(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if ((arg === "yes") === IDEAS[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Were we right?", IDEAS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, viText, pic, yes, proof] = IDEAS[k], miss = M.of(k);
      const b = (v, text) => `<li class="${open ? ((v === "yes") === yes ? "is-right" : "is-dim") : miss.has(v) ? "is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${text}</li>`;
      return `<article class="pv-slide pv-readcheck">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Were we right? ${k + 1} / ${IDEAS.length}`, "Mình đoán đúng không?")}
          <p class="pv-ask">Is it in the text: ${P.esc(en)}?</p>${P.vi(`Trong bài có ${viText} không?`)}
          <ul class="rr-choices" data-hold>${b("yes", "Yes")}${b("no", "No")}</ul>
          ${open ? `<p class="rr-proof">“${P.esc(P.nice(proof))}”</p>` : task(P, miss.size ? "Look back at the text. Try again!" : "Think back to the text.", miss.size ? "Nhớ lại bài đọc rồi thử lại nhé." : "Nhớ lại bài đọc nhé.")}</div>
      </article>`;
    }, (f) => { const r = IDEAS[Math.floor(f / 2)]; return f % 2 ? r[4] : ""; });
  }

  /* Stop 7, the writing: which word joins the two halves? then the class writes its own advert */
  const JOIN_PICS = ["litter", "cars-pollute", "vegetables-roof", "skylight", "mountains", "boat-trip"];
  function join(P, ch) {
    const J = ch.L && ch.L.join;
    if (!J) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === J[k].word) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Join the sentences", J.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = J[k], miss = M.of(k);
      const b = (w) => `<li class="${open ? (w === r.word ? "is-right" : "is-dim") : miss.has(w) ? "is-miss" : ""}"${open || miss.has(w) ? "" : t(w)}>${w}</li>`;
      return `<article class="pv-slide pv-join">
        ${P.pic(img(JOIN_PICS[k % JOIN_PICS.length]))}
        <div class="pv-text">${P.kicker(`Join the sentences ${k + 1} / ${J.length}`, "Nối câu")}
          <p class="rr-line">${P.esc(P.nice(r.a))} <span class="rr-gap${open ? " is-on" : ""}">${open ? r.word : "&nbsp;"}</span> ${P.esc(P.nice(r.b))}</p>
          <ul class="rr-choices" data-hold>${["and", "or", "so", "because"].map(b).join("")}</ul>
          ${open ? P.vi(r.vi) : task(P, miss.size ? "Not this one. Try again!" : "Which word fits best?", miss.size ? "Chưa đúng. Thử lại nhé!" : "Từ nào hợp nhất?")}</div>
      </article>`;
    }, (f) => { const r = J[Math.floor(f / 2)]; return f % 2 ? `${r.a} ${r.word} ${r.b}` : ""; });
  }
  const DO = [["walk in the mountains", "mountains"], ["enjoy a boat trip", "boat-trip"], ["visit the caves", "cave"], ["see the waterfalls", "waterfall"]];
  function myAd(P, ch) {
    const st = { a: 0, b: 1, word: "and" };
    const first = P.tap((k) => { st.a = Number(k); if (st.b === st.a) st.b = (st.a + 1) % DO.length; P.redraw(); });
    const second = P.tap((k) => { st.b = Number(k); if (st.a === st.b) st.a = (st.b + 1) % DO.length; P.redraw(); });
    const joiner = P.tap((w) => { st.word = w; P.redraw(); });
    P.add(ch, "check", "Write your advert", 2, (ctx) => `<article class="pv-slide pv-myad">
        ${P.pic(img(DO[st.a][1]))}
        <div class="pv-text">${P.kicker("Your advert", "Quảng cáo của em")}
          ${task(P, ctx.f ? "Now write your own two sentences." : "Pick two things to do. Pick and or or.", ctx.f ? "Bây giờ em viết hai câu của mình." : "Chọn hai việc, rồi chọn and hoặc or.")}
          <div class="rr-pad">${ctx.f ? "<p>You can <i>______</i> and <i>______</i>.</p><p>Come to our cabins because <i>______</i>.</p>" : `<p>At our eco cabins you can <b>${DO[st.a][0]}</b> <b class="rr-and">${st.word}</b> <b>${DO[st.b][0]}</b>.</p>`}</div>
          ${ctx.f ? "" : `<ul class="rr-pick" data-hold>${DO.map(([w], k) => `<li class="${st.a === k ? "is-on" : ""}"${first(k)}>${w}</li>`).join("")}</ul>
          <ul class="rr-pick" data-hold>${DO.map(([w], k) => `<li class="${st.b === k ? "is-on" : ""}"${second(k)}>${w}</li>`).join("")}</ul>
          <ul class="rr-pick is-joiner" data-hold>${["and", "or"].map((w) => `<li class="${st.word === w ? "is-on" : ""}"${joiner(w)}>${w}</li>`).join("")}</ul>`}</div>
      </article>`, (f) => (f ? "" : `At our eco cabins you can ${DO[st.a][0]} ${st.word} ${DO[st.b][0]}.`));
  }

  /* Stop 8, the song: its words are in the book, so the class listens and taps what it hears, then sings */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const words = (ch.words || []).filter((w) => !w.extra), heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide pv-song">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
        <div class="rr-head"><p class="pv-call">${P.esc(P.nice(G.title))}</p>
          ${ctx.f ? task(P, "Listen again. Sing and do the actions!", "Nghe lại. Hát và làm động tác nhé!") : task(P, "Play the song. Tap what you hear.", "Mở bài hát. Chạm vào điều em nghe thấy.")}</div>
        <ul class="rr-ideas is-words" data-hold>${words.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w.word)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(P.nice(w.word))}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }
  function promise(P, ch) {
    const list = ch.L && ch.L.pledges;
    if (!list) return;
    const mine = new Set();
    const t = P.tap((k) => { if (mine.has(k)) mine.delete(k); else mine.add(k); P.redraw(); });
    P.add(ch, "check", "My planet promise", 2, (ctx) => `<article class="pv-slide pv-promise">${P.kicker("My planet promise", "Lời hứa của mình")}
        <div class="rr-head"><p class="pv-call">${ctx.f ? "I will <i>______</i>." : "What will you do for our planet?"}</p>
          ${ctx.f ? task(P, "Write your promise. Read it to a friend.", "Viết lời hứa của em. Đọc cho bạn nghe.") : P.vi("Em sẽ làm gì cho hành tinh? Chạm vào lời hứa cả lớp chọn.")}</div>
        <ul class="rr-ideas" data-hold>${list.map(([en, viText, pic], k) => `<li class="${mine.has(String(k)) ? "is-on" : ""}"${t(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(P.nice(en))}</b><span lang="vi">${P.esc(viText)}</span></li>`).join("")}</ul>
      </article>`, (f) => (f ? "" : "What will you do for our planet?"));
  }
  const QUIZ_PICS = ["garbage-dump", "watch-tv", "park-then", "fossil-fuels", "well", "skylight"];
  function planetQuiz(P, ch) {
    const Z = ch.L && ch.L.quiz;
    if (!Z) return;
    P.add(ch, "check", "Planet quiz", Z.items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [q, a] = Z.items[k];
      return `<article class="pv-slide pv-planet">
        ${P.pic(img(QUIZ_PICS[k % QUIZ_PICS.length]))}
        <div class="pv-text">${P.kicker(`Planet quiz ${k + 1} / ${Z.items.length}`, "Câu đố hành tinh")}
          <p class="rr-line">${P.esc(P.nice(q))}</p>
          ${open ? `<p class="rr-proof">${P.esc(P.nice(a))}</p>` : task(P, "Say your answer, then check.", "Trả lời rồi xem đáp án nhé.")}</div>
      </article>`;
    }, (f) => Z.items[Math.floor(f / 2)][f % 2]);
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Chặng",
    big: "River clean-up", bigVi: "Dọn sạch dòng sông",
    tints: ["moss", "river", "clay", "bark", "leaf", "sky", "reed", "sun"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this word?", "Từ này là gì?"],
      3: ["What were they doing?", "Họ đang làm gì?"],
      4: ["Then or now?", "Ngày xưa hay bây giờ?"],
      5: ["What’s special about the house?", "Ngôi nhà có gì đặc biệt?"],
      6: ["How can we save energy?", "Làm sao để tiết kiệm năng lượng?"],
      7: ["What can you do at the cabins?", "Ở nhà gỗ em làm được gì?"],
      8: ["What can we do for the planet?", "Chúng ta làm được gì cho hành tinh?"],
    },
    teams: [["Herons", "Đội Diệc"], ["Otters", "Đội Rái Cá"]],
    /* each stop opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-3"), title: "Who dumped all this garbage?", titleVi: "Ai đổ đống rác này vậy?", at: "50% 45%" },
      2: { image: img("pollution"), title: "What’s hurting our planet?", titleVi: "Điều gì đang làm hại hành tinh?", at: "50% 45%" },
      3: { image: img("baseball-rain"), title: "Then it started to rain!", titleVi: "Thế rồi trời đổ mưa!", at: "50% 40%" },
      4: { image: img("park-now"), title: "Was this park really horrible?", titleVi: "Công viên này từng tệ lắm sao?", at: "50% 50%" },
      5: { image: img("eco-home"), title: "A house under the ground?!", titleVi: "Nhà ở dưới đất á?!", at: "50% 50%" },
      6: { image: img("skylight"), title: "Light without a lamp?", titleVi: "Có ánh sáng mà không cần đèn?", at: "50% 35%" },
      7: { image: img("cave"), title: "People lived in a cave?", titleVi: "Người ta từng sống trong hang ư?", at: "50% 45%" },
      8: { image: img("save-planet"), title: "Can we save our planet?", titleVi: "Chúng ta cứu được hành tinh không?", at: "50% 45%" },
      big: { image: img("hero"), title: "Time for the big clean-up!", titleVi: "Đến giờ tổng dọn dòng sông rồi!", at: "55% 50%" },
    },
    intro: { title: ["Today’s patrol", "Hôm nay mình tuần tra gì"],
      names: { thennow: ["Then or now?", "Xưa hay nay?"], readbefore: ["Guess first", "Đoán trước"], readafter: ["Were we right?", "Đoán đúng không?"],
        join: ["Join the sentences", "Nối câu"], myad: ["Write your advert", "Viết quảng cáo"], promise: ["My planet promise", "Lời hứa của mình"], planetquiz: ["Planet quiz", "Câu đố hành tinh"] },
      book: { reading: "reading", song: "song" } },   /* the book's own parts, so today's plan names what the slides hold */
    /* the can-do lines that the unit review ticks, one stop at a time */
    goals: {
      1: [["I can follow the story at the wildlife park.", "Em hiểu được câu chuyện ở công viên."],
        ["I can ask Can we help? and say Let’s clean up!", "Em hỏi được Can we help? và nói được Let’s clean up!"]],
      2: [["I can name seven words about our planet.", "Em gọi tên được bảy từ về hành tinh."],
        ["I can say what pollution can do.", "Em nói được ô nhiễm có thể gây ra điều gì."]],
      3: [["I can say what I was doing when something happened.", "Em nói được mình đang làm gì khi có chuyện xảy ra."]],
      4: [["I can say how things used to be.", "Em nói được mọi thứ ngày trước thế nào."]],
      5: [["I can read about an eco home.", "Em đọc hiểu được bài về nhà sinh thái."]],
      6: [["I can talk about saving energy.", "Em nói được cách tiết kiệm năng lượng."],
        ["I can answer Do you save water?", "Em trả lời được câu Do you save water?"]],
      7: [["I can join sentences with and, or, so and because.", "Em nối được câu bằng and, or, so và because."]],
      8: [["I can sing We can save our planet.", "Em hát được bài We can save our planet."],
        ["I can make a promise for the planet.", "Em nói được một lời hứa bảo vệ hành tinh."]],
    },
    review: {
      title: ["Ranger log: what we learned", "Nhật ký kiểm lâm: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Ranger badge: I can …", "Huy hiệu kiểm lâm: em làm được …"],
      done: ["The river is clean! Badge earned!", "Sông sạch rồi! Em được huy hiệu!"],
      doneImage: img("save-planet"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:act", "story-b", "structure", "grammar:quick", "chat", "flash", "lesson-review"],
      2: ["cover", "intro", "words:listen", "yesno", "structure", "grammar:table", "match", "spin", "lesson-review"],
      3: ["cover", "intro", "peek", "words-a:zoom", "structure", "grammar", "words-b:spell", "order", "mystery", "lesson-review"],
      4: ["cover", "intro", "thennow", "words:reveal", "structure", "grammar-intro", "grammar-steps", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "words:zoom", "board", "readbefore", "reading", "readafter", "structure", "grammar:quick", "recall", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:spell", "structure", "chat", "words-b:act", "grammar:table", "find", "teams", "lesson-review"],
      7: ["cover", "intro", "structure", "grammar-intro", "words:reveal", "grammar-steps", "order", "join", "myad", "peek", "lesson-review"],
      8: ["cover", "intro", "board", "song", "words:act", "structure", "grammar", "promise", "planetquiz", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "thennow", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", pattern: "stack" },
      7: { word: "stack", gram: "stack" },
      8: { word: "flip", gram: "flip" },
    },
    kinds: {
      thennow(P, ch) { thennow(P, ch); },   /* the same place or person then and now: say the used to sentence */
      readbefore(P, ch) { readBefore(P, ch); }, reading(P, ch) { reading(P, ch); }, readafter(P, ch) { readAfter(P, ch); },
      join(P, ch) { join(P, ch); }, myad(P, ch) { myAd(P, ch); },
      song(P, ch) { song(P, ch); }, promise(P, ch) { promise(P, ch); }, planetquiz(P, ch) { planetQuiz(P, ch); },
    },
    end: "The river is clean. Great work, rangers!", endVi: "Dòng sông đã sạch. Các kiểm lâm nhí làm tốt lắm!",
    home: "River Rangers",
    rate: 0.78,
  });
})();
