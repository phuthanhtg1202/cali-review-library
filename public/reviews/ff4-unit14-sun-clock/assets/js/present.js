/* Sun Clock, Family and Friends 4 Unit 14: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   the slides from assets/js/unit.js. Each chapter is one hour of the family's day at the lake and runs its own way.
   6 AM  Grandpa’s photo album   the story first, family words heard before seen, the family on one board, quick
                                 sentences, which one is different?, mystery boxes
   9 AM  What were you doing?    act the actions out, the pattern block by block, stop the sun clock (own), yes or no,
                                 two teams
   12 PM When were you born?     peek at the dates, say the date (own), the pattern as a table, the song, what was
                                 on the board?, flash
   3 PM  The station of sounds   spell the words, -tion or -shion? (own), the chant, quick sentences, what’s missing?
   5 PM  My relatives are coming guess before reading, the diary hour by hour, true or false, close-ups of the words,
                                 the pattern as a table, the wheel
   7 PM  My favorite memory      listen first and pick the memory, words revealed, ask and answer, the pattern block by
                                 block, the poem, match, guess the word
   Sunset  every hour on one slide, one review slide each, turn back the clock (ten photos light up), find it, mixed
           questions, the can-do card
   Every chapter opens on a full-screen picture and today’s plan, and ends with its own review.
   Own slides: clock, dates, song, sounds, chant, readfirst, reading, truefalse, memories, poem, lightbox. */
(() => {
  const U = window.PEA_UNIT, K = window.PeaKit;
  const SAY = { rate: 0.78 };

  /* ---------- taps inside a slide: the teacher’s tap decides what shows ---------- */
  const picked = {};
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sc]");
    if (!b) return;
    const kind = b.dataset.sc;
    if (kind === "hear") { K.say(b.dataset.text, SAY); return; }
    if (kind === "tap") { b.classList.toggle("is-on"); return; }
    if (kind === "choose") { /* one right choice: a wrong one goes grey and the class tries again */
      const right = b.dataset.right === "1";
      b.classList.add(right ? "is-right" : "is-wrong");
      if (right) { const out = b.closest(".pv-slide").querySelector(".sc-after"); if (out) out.classList.remove("is-hidden"); if (b.dataset.text) K.say(b.dataset.text, SAY); }
      return;
    }
    if (kind === "show") { const out = b.closest(".pv-slide").querySelector(".sc-after"); if (out) out.classList.remove("is-hidden"); if (b.dataset.text) K.say(b.dataset.text, SAY); return; }
    if (kind === "write") { /* the poem: one ending a line */
      picked[b.dataset.line] = b.dataset.text;
      b.parentNode.querySelectorAll("[data-sc=write]").forEach((x) => x.classList.toggle("is-picked", x === b));
      K.say(b.dataset.text, SAY); return;
    }
    if (kind === "light") { const li = b.closest("li"); li.classList.add("is-on"); K.say(b.dataset.text, SAY); }
  });
  const hearBtn = (P, text, label = "Hear it") => `<button type="button" class="sc-btn" data-sc="hear" data-text="${P.esc(K.plain(text))}"><span class="sc-dot" aria-hidden="true"></span><span>${P.esc(label)}</span></button>`;

  /* ---------- this unit’s own slides ---------- */
  /* stop the sun clock: an hour, a picture, a question; the teacher taps to show the answer */
  const CLOCK = [
    ["7 o’clock", "Grandpa", "was", "fishing", "fishing", "Ông"],
    ["8 o’clock", "Mom", "was", "taking photos", "taking-photos", "Mẹ"],
    ["10 o’clock", "Kai and Lena", "were", "swimming", "swimming", "Kai và Lena"],
    ["12 o’clock", "the family", "were", "having a picnic", "picnic", "Cả nhà"],
    ["2 o’clock", "Dad", "was", "sleeping", "sleeping", "Bố"],
  ];
  function clock(P, ch) {
    CLOCK.forEach(([time, who, be, ing, pic, whoVi], k) => {
      const q = `What ${be} ${who} doing at ${time}?`, a = `${who === "the family" ? "They" : who === "Kai and Lena" ? "They" : who === "Mom" ? "She" : "He"} ${be} ${ing}.`;
      P.add(ch, "check", "Stop the clock", 2, (ctx) => `<article class="pv-slide pv-word sc-clock">${P.pic(`assets/img/${pic}.webp`)}
          <div class="pv-text">${P.kicker(`Stop the clock ${k + 1} / ${CLOCK.length}`, "Dừng đồng hồ")}
            <p class="sc-hour"><span class="sc-face" aria-hidden="true"><span style="transform:rotate(${(k + 1) * 60}deg)"></span></span>${P.esc(time)}</p>
            <p class="pv-ask">${P.esc(P.nice(q))}</p>${P.vi(`Lúc ${time.replace(" o’clock", " giờ")}, ${whoVi.toLowerCase() === "cả nhà" ? "cả nhà" : whoVi} đang làm gì?`)}
            <p class="pv-big is-long sc-after${ctx.f ? "" : " is-hidden"}">${P.esc(P.nice(a))}</p>
            <button type="button" class="sc-btn" data-sc="show" data-text="${P.esc(a)}"><span class="sc-dot" aria-hidden="true"></span><span>Show the answer</span></button></div></article>`,
      (f) => (f ? a : q));
    });
  }

  /* say the date: two ways to read it, one is right */
  function dates(P, ch) {
    const wrong = { "January 1st": "January one", "March 2nd": "March two", "May 22nd": "May twenty-two", "July 9th": "July nine", "October 3rd": "October three", "December 15th": "December fifteen" };
    P.shuffle(ch.words).forEach((w, k, all) => {
      const right = w.say, bad = wrong[w.word] || w.word, order = k % 2 ? [bad, right] : [right, bad];
      P.add(ch, "check", "Say the date", 2, (ctx) => `<article class="pv-slide pv-word">${P.pic(w.image)}
          <div class="pv-text">${P.kicker(`Say the date ${k + 1} / ${all.length}`, "Đọc ngày tháng")}<p class="sc-date">${P.esc(w.word)}</p>
            <p class="pv-ask">How do we say it?</p>${P.vi("Đọc ngày này thế nào?")}
            <p class="sc-row">${order.map((t) => `<button type="button" class="sc-btn sc-big${ctx.f && t === right ? " is-right" : ""}" data-sc="choose" data-right="${t === right ? 1 : 0}" data-text="${P.esc(t)}">${P.esc(t)}</button>`).join("")}</p>
            <p class="sc-a sc-after${ctx.f ? "" : " is-hidden"}">${P.esc(P.nice(w.model))}${P.vi(w.modelVi)}</p></div></article>`, (f) => (f ? w.model : w.say));
    });
  }

  /* the song: one verse a slide, tap the words as they are sung */
  function song(P, ch) {
    const S = ch.L.song, words = new Set(S.listenFor);
    const mark = (en) => P.nice(en).split(" ").map((t) => (words.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<button type="button" class="sc-tap" data-sc="tap">${P.esc(t)}</button>` : `<span>${P.esc(t)}</span>`)).join(" ");
    S.verses.forEach((v, n) => {
      const all = v.map((l) => l[0]).join(" ");
      P.add(ch, "words", `Song, verse ${n + 1}`, 1, () => `<article class="pv-slide pv-story sc-song">${P.pic(S.image)}
          <div class="pv-text">${P.kicker(`Song · verse ${n + 1} / ${S.verses.length}`, "Bài hát")}<p class="pv-ask">${P.esc(S.title)}</p>
            ${v.map(([en, t]) => `<p class="sc-line">${mark(en)}${P.vi(t, "sc-line-vi")}</p>`).join("")}
            ${hearBtn(P, all)}</div></article>`, () => all);
    });
    P.add(ch, "words", "The book’s song", 1, () => `<article class="pv-slide sc-wide">${P.kicker(`Student Book page ${S.page}`, "Sách trang " + S.page)}
        <p class="pv-ask">Now sing the book’s song: “When Sally was born”</p>${P.vi("Giờ hát bài trong sách: “When Sally was born”")}
        <p class="sc-a">Put up your hand every time you hear <b>born</b>!</p>${P.vi("Giơ tay mỗi khi nghe thấy từ born!")}</article>`, () => "When Sally was born");
  }

  /* -tion or -shion? hear the word, pick the ending */
  function sounds(P, ch) {
    P.shuffle(ch.words).forEach((w, k, all) => {
      P.add(ch, "check", "-tion or -shion?", 2, (ctx) => `<article class="pv-slide pv-word">${P.pic(w.image)}
          <div class="pv-text">${P.kicker(`Which ending? ${k + 1} / ${all.length}`, "Đuôi nào?")}
            ${hearBtn(P, w.word, "Hear the word")}
            <p class="sc-row">${["tion", "shion"].map((x) => `<button type="button" class="sc-btn sc-big${ctx.f && x === w.tag ? " is-right" : ""}" data-sc="choose" data-right="${x === w.tag ? 1 : 0}">-${x}</button>`).join("")}</p>
            <p class="pv-big sc-after${ctx.f ? "" : " is-hidden"}">${P.esc(w.word)}</p></div></article>`, () => w.word);
    });
  }

  /* the chant: one line a step, clap on /ʃən/, then two teams */
  function chant(P, ch) {
    const T = ch.L.chant, sounds = new Set(T.sounds);
    const mark = (en) => P.nice(en).split(" ").map((t) => (sounds.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<button type="button" class="sc-tap" data-sc="tap">${P.esc(t)}</button>` : `<span>${P.esc(t)}</span>`)).join(" ");
    P.add(ch, "words", "Chant", T.lines.length + 1, (ctx) => `<article class="pv-slide pv-story sc-song">${P.pic(T.image)}
        <div class="pv-text">${P.kicker("Chant", "Đọc nhịp")}<p class="pv-ask">${ctx.f < T.lines.length ? "Say it and clap!" : "Two teams: say it in turns!"}</p>
          ${T.lines.slice(0, ctx.f + 1).map(([en, t], j) => `<p class="sc-line">${ctx.f >= T.lines.length ? `<b class="sc-team">${j % 2 ? "B" : "A"}</b> ` : ""}${mark(en)}${P.vi(t, "sc-line-vi")}</p>`).join("")}</div></article>`,
    (f) => (f < T.lines.length ? T.lines[f][0] : T.lines.map((l) => l[0]).join(" ")));
  }

  /* before reading: what does your family do when relatives come? */
  function readfirst(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "words", "Before you read", 1, () => `<article class="pv-slide sc-wide">
        <div class="pv-check-head">${P.kicker("Before you read", "Trước khi đọc")}<p class="pv-call">${P.esc(R.topic)}</p>${P.vi(R.topicVi)}<p class="pv-ask">Tap what you think Lena’s family did.</p>${P.vi("Chạm vào việc em đoán gia đình Lena đã làm.")}</div>
        <ul class="sc-ideas">${R.ideas.map(([en, pic]) => `<li><button type="button" data-sc="tap"><img src="${pic}" alt=""><span>${P.esc(en)}</span></button></li>`).join("")}</ul></article>`, () => R.topic);
  }
  /* the diary, one hour a slide: the hour, the guess, the text, then the Vietnamese */
  function reading(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Diary: ${p.q}`, 3, (ctx) => `<article class="pv-slide pv-story pv-read">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Lena’s diary ${k + 1} / ${R.paras.length}`, "Nhật ký của Lena")}
            <p class="sc-q">${P.esc(P.nice(p.q))}</p>
            ${ctx.f >= 1 ? `<p class="sc-a">${P.esc(P.nice(p.en))}</p>` : `<p class="pv-ask">What was happening at this time?</p>${P.vi("Lúc này đang có chuyện gì?")}`}
            ${ctx.f >= 2 ? P.vi(p.vi) : ""}
            ${hearBtn(P, ctx.f ? p.en : p.q)}</div></article>`,
      (f) => (f === 0 ? p.q : f === 1 ? p.en : ""));
    });
    P.add(ch, "story", "The whole diary", 1, () => `<article class="pv-slide sc-wide">
        <p class="pv-ask">${P.esc(P.nice(R.title))}</p>
        <ol class="sc-all">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p><b>${P.esc(P.nice(p.q))}.</b> ${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
    () => R.paras.map((p) => p.en).join(" "));
  }
  function truefalse(P, ch) {
    const R = ch.L.reading;
    R.check.forEach(([en, ok, proof], k) => {
      P.add(ch, "check", "True or false?", 2, (ctx) => `<article class="pv-slide sc-wide">
          ${P.kicker(`True or false? ${k + 1} / ${R.check.length}`, "Đúng hay sai?")}<p class="pv-ask">${P.esc(P.nice(en))}</p>
          <p class="sc-row">${[["True", true], ["False", false]].map(([t, v]) => `<button type="button" class="sc-btn sc-big${ctx.f && v === ok ? " is-right" : ""}" data-sc="choose" data-right="${v === ok ? 1 : 0}">${t}</button>`).join("")}</p>
          <p class="sc-a sc-after${ctx.f ? "" : " is-hidden"}">The diary says: “${P.esc(P.nice(proof))}”</p></article>`, () => en);
    });
  }

  /* listening first: hear one person, then pick their memory */
  function memories(P, ch) {
    const N = ch.L.listening, order = [2, 0, 3, 1];
    P.add(ch, "story", "Listen: favorite memories", 1, () => `<article class="pv-slide pv-story">${P.pic(N.image)}
        <div class="pv-text">${P.kicker("Listening", "Bài nghe")}<p class="pv-ask">${P.esc(P.nice(N.title))}</p><p class="sc-q">${P.esc(N.intro)}</p>${P.vi(N.introVi)}</div></article>`, () => N.intro);
    N.days.forEach(([who, wv, said], k) => {
      P.add(ch, "check", `Listen: ${who}`, 2, (ctx) => `<article class="pv-slide sc-wide">
          ${P.kicker(`Listen ${k + 1} / ${N.days.length}`, "Nghe và chọn hình")}<p class="pv-ask">${P.esc(who)}${who !== wv ? P.vi(wv, "sc-line-vi") : ""}</p>
          ${hearBtn(P, said, `Play ${who}`)}
          <ul class="sc-ideas">${order.map((j) => `<li><button type="button" data-sc="choose" data-right="${j === k ? 1 : 0}" class="${ctx.f && j === k ? "is-right" : ""}"><img src="${N.days[j][3]}" alt="${P.esc(N.days[j][4])}"><span>${P.esc(N.days[j][4])}</span></button></li>`).join("")}</ul>
          <p class="sc-a sc-after${ctx.f ? "" : " is-hidden"}">${P.esc(P.nice(said))}</p></article>`, () => said);
    });
  }

  /* the poem: one line at a time, then the whole poem and the blanks to write */
  function poem(P, ch) {
    const W = ch.L.writing;
    P.add(ch, "words", "A poem has lines", 1, () => `<article class="pv-slide pv-story">${P.pic(W.image)}
        <div class="pv-text">${P.kicker("Writing", "Viết")}<p class="pv-ask">${P.esc(W.title)}</p><p class="sc-a">A title, then short lines. Each line starts with a capital letter.</p>${P.vi("Có tên bài, rồi các dòng ngắn. Mỗi dòng viết hoa chữ đầu.")}</div></article>`, () => "A poem has a title and short lines.");
    W.lines.forEach(([start, sv, opts], i) => {
      P.add(ch, "words", `Poem: ${start}`, 1, () => `<article class="pv-slide pv-story">${P.pic(W.image)}
          <div class="pv-text">${P.kicker(`Line ${i + 1} / ${W.lines.length}`, "Dòng thơ")}<p class="pv-ask">${P.esc(start)} …</p>${P.vi(sv)}
            <p class="sc-row sc-col">${opts.map((o) => `<button type="button" class="sc-btn${picked[i] === `${start} ${o}` ? " is-picked" : ""}" data-sc="write" data-line="${i}" data-text="${P.esc(`${start} ${o}`)}">${P.esc(P.nice(o))}</button>`).join("")}</p></div></article>`, () => start);
    });
    P.add(ch, "words", "Our poem", 2, (ctx) => {
      const mine = W.lines.map(([start, , opts], i) => picked[i] || `${start} ${opts[0]}`);
      return `<article class="pv-slide sc-wide">${P.kicker("Our poem", "Bài thơ của lớp")}
        <p class="pv-ask">${ctx.f ? "Now write your own poem in your notebook!" : "Read our poem together."}</p>${P.vi(ctx.f ? "Bây giờ viết bài thơ của em vào vở!" : "Cả lớp cùng đọc bài thơ.")}
        <div class="sc-page"><p class="sc-page-title">My favorite memory</p>${mine.map((s, i) => (ctx.f ? `<p>${P.esc(W.lines[i][0])} ______</p>` : `<p>${P.esc(P.nice(s))}</p>`)).join("")}</div>
        <p class="sc-art">${P.esc(W.art)}</p></article>`;
    }, (f) => (f ? "" : W.lines.map(([start, , opts], i) => picked[i] || `${start} ${opts[0]}`).join(" ")));
  }

  /* the big review: turn the clock back, one photo lights up a step or a tap */
  function lightbox(P, ch) {
    const items = U.collect.items;
    P.add(ch, "recap", "Turn back the clock", items.length + 1, (ctx) => `<article class="pv-slide sc-wide">
        ${P.kicker("Turn back the clock", "Quay ngược đồng hồ")}<p class="pv-ask">${ctx.f < items.length ? "Name it and light it up!" : "Every photo is lit. It’s sunrise again!"}</p>
        <ol class="sc-frames">${items.map((w, i) => `<li class="${i < ctx.f ? "is-on" : ""}"><button type="button" data-sc="light" data-text="${P.esc(K.plain(w.word))}" aria-label="Photo ${i + 1}"><span class="sc-num">${i + 1}</span><img src="${w.image}" alt=""><span class="sc-name">${P.esc(P.nice(w.word))}</span></button></li>`).join("")}</ol></article>`,
    (f) => (f > 0 ? items[f - 1].word : ""));
  }

  window.PeaPresent.start({
    chapter: "Hour", chapterVi: "Giờ",
    big: "Sunset", bigVi: "Hoàng hôn",
    tints: ["dawn", "morning", "noon", "afternoon", "golden", "sunset"],
    bigTint: "night",
    asks: {
      1: ["Who’s this?", "Đây là ai?"],
      2: ["What was he doing?", "Lúc đó người ấy đang làm gì?"],
      3: ["How do we say this date?", "Đọc ngày này thế nào?"],
      4: ["What’s this? Listen for /ʃən/.", "Đây là gì? Nghe âm /ʃən/."],
      5: ["What were they doing?", "Họ đang làm gì?"],
      6: ["What’s the memory?", "Đó là kỷ niệm gì?"],
    },
    teams: [["Sunrise", "Đội Bình Minh"], ["Sunset", "Đội Hoàng Hôn"]],
    calm: true,
    immersive: true,
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Who’s in Grandpa’s old photos?", titleVi: "Ai ở trong những bức ảnh cũ của ông?", at: "50% 40%" },
      2: { image: "assets/img/cover-2.webp", title: "Dad was fishing… or sleeping?!", titleVi: "Bố đang câu cá… hay đang ngủ?!", at: "50% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "Whose birthday is on July 9th?", titleVi: "Sinh nhật ai vào ngày 9 tháng 7?", at: "50% 40%" },
      4: { image: "assets/img/cover-4.webp", title: "An invitation at the station!", titleVi: "Một tấm thiệp mời ở nhà ga!", at: "50% 40%" },
      5: { image: "assets/img/cover-5.webp", title: "Ding-dong! Who’s at the door?", titleVi: "Kính coong! Ai ở ngoài cửa thế?", at: "50% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "What’s your best memory?", titleVi: "Kỷ niệm đẹp nhất của em là gì?", at: "50% 40%" },
      big: { image: "assets/img/cover-big.webp", title: "Turn back the clock!", titleVi: "Quay ngược đồng hồ nào!", at: "50% 40%" },
    },
    intro: {
      title: ["This hour on the sun clock", "Giờ này mình học gì"],
      names: { clock: ["Stop the clock", "Dừng đồng hồ"], dates: ["Say the date", "Đọc ngày tháng"], sounds: ["-tion or -shion?", "Đuôi -tion hay -shion?"], truefalse: ["True or false?", "Đúng hay sai?"], lightbox: ["Turn back the clock", "Quay ngược đồng hồ"] },
      book: { song: "song", chant: "chant", readfirst: "reading", reading: "reading", memories: "listen", poem: "writing" },
    },
    goals: {
      1: [["I can name eight family words.", "Em gọi tên được tám từ chỉ người trong gia đình."], ["I can say who is who: Dad is Grandpa’s son.", "Em nói được ai là ai: Dad is Grandpa’s son."]],
      2: [["I can say what people were doing with was and were.", "Em nói được mọi người đang làm gì với was và were."], ["I can ask What were you doing?", "Em hỏi được What were you doing?"]],
      3: [["I can say dates like July ninth.", "Em đọc được ngày tháng như July ninth."], ["I can say when I was born.", "Em nói được mình sinh khi nào."]],
      4: [["I can read words that end in -tion and -shion.", "Em đọc được từ có đuôi -tion và -shion."], ["I can say the station chant.", "Em đọc được bài vè nhà ga."]],
      5: [["I can read Lena’s diary about her relatives.", "Em đọc được nhật ký của Lena về họ hàng."], ["I can say what people were doing at a time.", "Em nói được mọi người đang làm gì vào một giờ."]],
      6: [["I can share my favorite memory.", "Em kể được kỷ niệm đẹp nhất của mình."], ["I can write a short memory poem.", "Em viết được một bài thơ ngắn về kỷ niệm."]],
    },
    review: {
      title: ["Our day at the lake: what we remember", "Một ngày bên hồ: nhớ lại nào"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Sun clock card: I can …", "Thẻ đồng hồ mặt trời: em làm được …"],
      done: ["The clock is back at sunrise!", "Đồng hồ đã quay về bình minh!"],
      doneImage: "assets/img/cover-big.webp",
    },
    flow: {
      1: ["cover", "intro", "story", "words:listen", "board", "structure", "grammar:quick", "odd", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "clock", "yesno", "teams", "lesson-review"],
      3: ["cover", "intro", "peek", "dates", "structure", "grammar:table", "song", "recall", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "sounds", "chant", "structure", "grammar:quick", "missing", "lesson-review"],
      5: ["cover", "intro", "readfirst", "reading", "truefalse", "words:zoom", "structure", "grammar:table", "spin", "lesson-review"],
      6: ["cover", "intro", "memories", "words:reveal", "structure", "chat", "grammar", "poem", "match", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "lightbox", "find", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { gram: "flip" },
      3: { pattern: "flip", word: "flip" },
      5: { quiz: "flip" },
      6: { word: "stack", pattern: "flip" },
    },
    kinds: {
      clock(P, ch) { clock(P, ch); },
      dates(P, ch) { dates(P, ch); },
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      chant(P, ch) { chant(P, ch); },
      readfirst(P, ch) { readfirst(P, ch); },
      reading(P, ch) { reading(P, ch); },
      truefalse(P, ch) { truefalse(P, ch); },
      memories(P, ch) { memories(P, ch); },
      poem(P, ch) { poem(P, ch); },
      lightbox(P, ch) { lightbox(P, ch); },
    },
    end: "What a day at the lake! Good night, everyone!", endVi: "Một ngày thật vui bên hồ! Chúc cả lớp ngủ ngon!",
    home: "Sun Clock",
  });
})();
