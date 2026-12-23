/* Camp Journal, Family and Friends 3 Unit 14: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   the slides from assets/js/unit.js. Each entry is a time of the camp day and runs in its own order.
   1 My school bag      hear half the words, close-ups of the rest, the story, quick lines, mystery boxes
   2 Did you…?          act the actions out, "Did you?" answers, the pattern block by block, spin, put it in order
   3 Tell me more       all the places and times on one board, pattern tables, the song, ask and answer, guess the word
   4 Moon boots         peek, spell the words, the chant, which spelling?, the steps, a flash game
   5 Camping interview  guess before reading, words from the blur, the interview, right or wrong, the steps, two teams
   6 First, then, next  words one by one, pattern tables, listen for Sam’s week, write your day, match, what’s missing
   Collage night        every entry on one slide, one review slide each, ten snapshots into the collage, spin,
                        two teams, mixed questions, the camper’s card
   Every entry opens on a full-screen picture and today’s plan (four picture quarters) and ends with its own review.
   Own slides: didyou, song, chant, sounds, readfirst, reading, rightwrong, listening, writing, collage. */
(() => {
  const U = window.PEA_UNIT, K = window.PeaKit;
  const ico = (n, cls = "") => `<img class="ico${cls ? ` ${cls}` : ""}" src="assets/img/icon-${n}.webp" alt="">`;

  /* ---------- taps inside a slide: the teacher’s tap decides what shows ---------- */
  const picked = {};
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cj]");
    if (!b) return;
    const kind = b.dataset.cj;
    if (kind === "hear") { K.say(b.dataset.text, { rate: 0.78 }); return; }
    if (kind === "tap") { b.classList.toggle("is-on"); return; }
    if (kind === "answer") { /* did you? yes or no */
      const box = b.closest(".cj-did"), yes = b.dataset.v === "1";
      box.querySelectorAll("[data-cj=answer]").forEach((x) => x.classList.toggle("is-picked", x === b));
      const out = box.querySelector(".cj-reply"); out.textContent = yes ? "Yes, I did." : "No, I didn’t."; out.classList.remove("is-hidden");
      K.say(yes ? "Yes, I did." : "No, I didn't.", { rate: 0.78 }); return;
    }
    if (kind === "choose") { /* one right choice: a wrong one goes grey and the class tries again */
      const right = b.dataset.right === "1";
      b.classList.add(right ? "is-right" : "is-wrong");
      if (right) { const out = b.closest(".pv-slide").querySelector(".cj-after"); if (out) out.classList.remove("is-hidden"); if (b.dataset.text) K.say(b.dataset.text, { rate: 0.78 }); }
      return;
    }
    if (kind === "write") { /* writing: one choice a line, the sentence appears under it */
      picked[b.dataset.line] = b.dataset.text;
      b.parentNode.querySelectorAll("[data-cj=write]").forEach((x) => x.classList.toggle("is-picked", x === b));
      K.say(b.dataset.text, { rate: 0.78 }); return;
    }
    if (kind === "stick") { const li = b.closest("li"); li.classList.add("is-on"); K.say(b.dataset.text, { rate: 0.78 }); }
  });

  /* ---------- this unit’s own slides ---------- */
  /* “Did you …?”: a picture and a question; tap the tick or the cross for what the child says */
  function didyou(P, ch) {
    const list = P.shuffle(P.wordsOf(ch)).slice(0, 5);
    const rounds = list.map((w, k) => ({ w, yes: k % 2 === 0, q: /^in |^at /.test(w.word) ? `Did you play ${w.word}?` : `Did you ${w.word}?` }));
    P.add(ch, "check", "Did you?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-word cj-did">${P.pic(r.w.image)}
        <div class="pv-text">${P.kicker(`Did you? ${k + 1} / ${rounds.length}`, "Bạn đã… chưa?")}
          <p class="pv-ask">${P.esc(P.nice(r.q))}</p>${P.vi("Hỏi bạn, rồi chạm vào câu trả lời của bạn.")}
          <p class="cj-row"><button type="button" class="cj-btn" data-cj="answer" data-v="1">${ico("check")}<span>Yes</span></button><button type="button" class="cj-btn" data-cj="answer" data-v="0">${ico("cross")}<span>No</span></button></p>
          <p class="pv-big is-long cj-reply${open ? "" : " is-hidden"}">${r.yes ? "Yes, I did." : "No, I didn’t."}</p></div></article>`;
    }, (f) => (f % 2 ? (rounds[Math.floor(f / 2)].yes ? "Yes, I did." : "No, I didn't.") : rounds[Math.floor(f / 2)].q));
  }

  /* the song: tap the words as they are sung */
  function song(P, ch) {
    const S = ch.L.song, words = new Set(S.listenFor);
    const mark = (en) => P.nice(en).split(" ").map((t) => (words.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<button type="button" class="cj-tap" data-cj="tap">${P.esc(t)}</button>` : `<span>${P.esc(t)}</span>`)).join(" ");
    S.verses.forEach((v, n) => {
      const all = v.map((l) => l[0]).join(" ");
      P.add(ch, "words", `Song, verse ${n + 1}`, 1, () => `<article class="pv-slide pv-story cj-song">${P.pic(S.image)}
          <div class="pv-text">${P.kicker(`Song · page ${S.page}`, "Bài hát")}<p class="pv-ask">${P.esc(S.title)}</p>
            ${v.map(([en, t]) => `<p class="cj-line">${mark(en)}${P.vi(t, "cj-line-vi")}</p>`).join("")}
            <button type="button" class="cj-btn" data-cj="hear" data-text="${P.esc(K.plain(all))}">${ico("listen")}<span>Hear it</span></button></div></article>`, () => all);
    });
  }

  /* the chant: one line a step, clap on the long u */
  function chant(P, ch) {
    const T = ch.L.chant, sounds = new Set(T.sounds);
    const mark = (en) => P.nice(en).split(" ").map((t) => (sounds.has(t.toLowerCase().replace(/[^a-z]/g, "")) ? `<button type="button" class="cj-tap" data-cj="tap">${P.esc(t)}</button>` : `<span>${P.esc(t)}</span>`)).join(" ");
    P.add(ch, "words", "Chant", T.lines.length + 1, (ctx) => `<article class="pv-slide pv-story cj-song">${P.pic(T.image)}
        <div class="pv-text">${P.kicker("Chant", "Đọc nhịp")}<p class="pv-ask">${ctx.f < T.lines.length ? "Say it and clap!" : "Two teams: say it in turns!"}</p>
          ${T.lines.slice(0, ctx.f + 1).map(([en, t], j) => `<p class="cj-line${j === ctx.f && ctx.fresh ? " is-new" : ""}">${ctx.f >= T.lines.length ? `<b class="cj-team">${j % 2 ? "B" : "A"}</b> ` : ""}${mark(en)}${P.vi(t, "cj-line-vi")}</p>`).join("")}</div></article>`,
    (f) => (f < T.lines.length ? T.lines[f][0] : T.lines.map((l) => l[0]).join(" ")));
  }

  /* hear a word, pick its spelling */
  function sounds(P, ch) {
    const list = P.shuffle(ch.words), kinds = ["oo", "ue", "u_e"];
    list.forEach((w, k) => {
      P.add(ch, "check", "Which spelling?", 2, (ctx) => `<article class="pv-slide pv-word">${P.pic(w.image)}
          <div class="pv-text">${P.kicker(`Which spelling? ${k + 1} / ${list.length}`, "Cách viết nào?")}
            <button type="button" class="cj-btn" data-cj="hear" data-text="${P.esc(w.word)}">${ico("listen")}<span>Hear the word</span></button>
            <p class="cj-row">${kinds.map((x) => `<button type="button" class="cj-btn cj-big${ctx.f && x === w.tag.replace("-", "_") ? " is-right" : ""}" data-cj="choose" data-right="${x === w.tag.replace("-", "_") ? 1 : 0}">${x}</button>`).join("")}</p>
            <p class="pv-big cj-after${ctx.f ? "" : " is-hidden"}">${P.esc(w.word)}</p></div></article>`, () => w.word);
    });
  }

  /* before reading: what would you take? */
  function readfirst(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "words", "Before you read", 1, () => `<article class="pv-slide cj-wide">
        <div class="pv-check-head">${P.kicker("Before you read", "Trước khi đọc")}<p class="pv-call">${P.esc(R.topic)}</p>${P.vi(R.topicVi)}<p class="pv-ask">Tap what you think Ben takes.</p>${P.vi("Chạm vào đồ em đoán Ben mang theo.")}</div>
        <ul class="cj-ideas">${R.ideas.map(([en, pic]) => `<li><button type="button" data-cj="tap"><img src="${pic}" alt=""><span>${P.esc(en)}</span></button></li>`).join("")}</ul></article>`, () => R.topic);
  }
  /* the interview, one question and answer a slide, then all of it */
  function reading(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 3, (ctx) => `<article class="pv-slide pv-story">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Read ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <p class="cj-q">${P.esc(P.nice(p.q))}</p>${ctx.f >= 2 ? P.vi(p.qVi) : ""}
            ${ctx.f >= 1 ? `<p class="cj-a${ctx.f === 1 && ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(p.en))}</p>` : `<p class="pv-ask">What do you think Ben says?</p>${P.vi("Em đoán Ben trả lời gì?")}`}
            ${ctx.f >= 2 ? P.vi(p.vi) : ""}
            <button type="button" class="cj-btn" data-cj="hear" data-text="${P.esc(K.plain(ctx.f ? `${p.q} ${p.en}` : p.q))}">${ico("listen")}<span>Hear it</span></button></div></article>`,
      (f) => (f === 0 ? p.q : f === 1 ? p.en : ""));
    });
    P.add(ch, "story", "The whole interview", 1, () => `<article class="pv-slide cj-wide">
        <p class="pv-ask">${P.esc(P.nice(R.title))}</p>
        <ol class="cj-all">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p><b>${P.esc(P.nice(p.q))}</b> ${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
    () => R.paras.map((p) => `${p.q} ${p.en}`).join(" "));
  }
  function rightwrong(P, ch) {
    const R = ch.L.reading;
    R.check.forEach(([en, ok, proof], k) => {
      P.add(ch, "check", "Right or wrong?", 2, (ctx) => `<article class="pv-slide cj-wide">
          ${P.kicker(`Right or wrong? ${k + 1} / ${R.check.length}`, "Đúng hay sai?")}<p class="pv-ask">${P.esc(P.nice(en))}</p>
          <p class="cj-row">${[["Right", true, "check"], ["Wrong", false, "cross"]].map(([t, v, i]) => `<button type="button" class="cj-btn cj-big${ctx.f && v === ok ? " is-right" : ""}" data-cj="choose" data-right="${v === ok ? 1 : 0}">${ico(i)}<span>${t}</span></button>`).join("")}</p>
          <p class="cj-a cj-after${ctx.f ? "" : " is-hidden"}">Ben says: “${P.esc(P.nice(proof))}”</p></article>`, () => en);
    });
  }

  /* listening first: hear one day, then pick its picture */
  function listening(P, ch) {
    const N = ch.L.listening, order = [2, 0, 3, 1];
    P.add(ch, "story", "Listen to Sam", 1, () => `<article class="pv-slide pv-story">${P.pic(N.image)}
        <div class="pv-text">${P.kicker("Listening", "Bài nghe")}<p class="pv-ask">${P.esc(P.nice(N.title))}</p><p class="cj-q">${P.esc(N.intro)}</p>${P.vi(N.introVi)}</div></article>`, () => N.intro);
    N.days.forEach(([d, dv, said], k) => {
      P.add(ch, "check", `Listen: ${d}`, 2, (ctx) => `<article class="pv-slide cj-wide">
          ${P.kicker(`Listen ${k + 1} / ${N.days.length}`, "Nghe và chọn hình")}<p class="pv-ask">${d}${P.vi(dv, "cj-line-vi")}</p>
          <button type="button" class="cj-btn" data-cj="hear" data-text="${P.esc(K.plain(said))}">${ico("listen")}<span>Play ${d}</span></button>
          <ul class="cj-ideas">${order.map((j) => `<li><button type="button" data-cj="choose" data-right="${j === k ? 1 : 0}" class="${ctx.f && j === k ? "is-right" : ""}"><img src="${N.days[j][3]}" alt="${P.esc(N.days[j][4])}"></button></li>`).join("")}</ul>
          <p class="cj-a cj-after${ctx.f ? "" : " is-hidden"}">${P.esc(said)}</p></article>`, () => said);
    });
  }

  /* writing: notes first, then the sentences */
  function writing(P, ch) {
    const W = ch.L.writing;
    W.lines.forEach(([start, sv, opts], i) => {
      P.add(ch, "words", `Write: ${start}`, 1, () => `<article class="pv-slide pv-story">${P.pic(W.image)}
          <div class="pv-text">${P.kicker(`Writing ${i + 1} / ${W.lines.length}`, "Viết")}<p class="pv-ask">${P.esc(start)} …</p>${P.vi(sv)}
            <p class="cj-row cj-col">${opts.map((o) => `<button type="button" class="cj-btn${picked[i] === `${start} ${o}` ? " is-picked" : ""}" data-cj="write" data-line="${i}" data-text="${P.esc(`${start} ${o}`)}">${P.esc(o)}</button>`).join("")}</p></div></article>`, () => start);
    });
    P.add(ch, "words", "My school day", 2, (ctx) => {
      const mine = W.lines.map(([start, , opts], i) => picked[i] || `${start} ${opts[0]}`);
      return `<article class="pv-slide cj-wide">${P.kicker("My school day", "Một ngày ở trường")}
        <p class="pv-ask">${ctx.f ? "Now write yours in your notebook!" : "Read our page together."}</p>${P.vi(ctx.f ? "Bây giờ viết bài của em vào vở!" : "Cả lớp đọc trang của mình.")}
        <div class="cj-page">${mine.map((s) => (ctx.f ? `<p>${P.esc(s.split(" I ")[0])} I ______.</p>` : `<p>${P.esc(s)}</p>`)).join("")}</div>
        <p class="cj-art">${P.esc(W.art)}</p></article>`;
    }, (f) => (f ? "" : W.lines.map(([start, , opts], i) => picked[i] || `${start} ${opts[0]}`).join(" ")));
  }

  /* the big review: ten snapshots stick into the collage, one a step or one a tap */
  function collage(P, ch) {
    const items = U.collect.items;
    P.add(ch, "recap", "The collage", items.length + 1, (ctx) => `<article class="pv-slide cj-wide">
        ${P.kicker("Collage night", "Đêm làm tranh")}<p class="pv-ask">${ctx.f < items.length ? "Name it and stick it in!" : "Our collage is full!"}</p>
        <ol class="cj-frames">${items.map((w, i) => `<li class="${i < ctx.f ? "is-on" : ""}"><button type="button" data-cj="stick" data-text="${P.esc(K.plain(w.word))}" aria-label="Frame ${i + 1}"><span class="cj-num">${i + 1}</span><img src="${w.image}" alt=""><span class="cj-name">${P.esc(P.nice(w.word))}</span></button></li>`).join("")}</ol></article>`,
    (f) => (f > 0 ? items[f - 1].word : ""));
  }

  const mark = (n) => ico(n, "cj-mark");
  const plan = (n) => ico(n, "cj-plan");
  window.PeaPresent.start({
    chapter: "Entry", chapterVi: "Trang",
    big: "Collage night", bigVi: "Đêm làm tranh",
    tints: ["sunrise", "meadow", "noon", "moonlight", "lake", "dusk"],
    bigTint: "campfire",
    asks: {
      1: ["What’s in the school bag?", "Trong cặp có gì?"],
      2: ["What did you do?", "Bạn đã làm gì?"],
      3: ["Where? When?", "Ở đâu? Khi nào?"],
      4: ["What’s this? Listen for the long u.", "Đây là gì? Nghe âm u dài."],
      5: ["What can you take camping?", "Đi cắm trại mang gì?"],
      6: ["What comes next?", "Tiếp theo là gì?"],
    },
    teams: [["Tents", "Đội Lều"], ["Torches", "Đội Đèn Pin"]],
    calm: true,
    immersive: true,
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Where is Poppy’s lunchbox?", titleVi: "Hộp cơm của Poppy đâu rồi?", at: "50% 40%" },
      2: { image: "assets/img/cover-2.webp", title: "Did you score a goal?", titleVi: "Bạn có ghi bàn không?", at: "50% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "What did you do all day?", titleVi: "Cả ngày bạn đã làm gì?", at: "50% 40%" },
      4: { image: "assets/img/cover-4.webp", title: "Blue boots on the moon?!", titleVi: "Ủng xanh trên mặt trăng?!", at: "50% 40%" },
      5: { image: "assets/img/cover-5.webp", title: "What was that noise?", titleVi: "Tiếng gì thế nhỉ?", at: "50% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "First the tent, then…", titleVi: "Đầu tiên là lều, rồi…", at: "50% 40%" },
      big: { image: "assets/img/cover-big.webp", title: "Make your collage!", titleVi: "Làm bức tranh của em!", at: "50% 40%" },
    },
    /* every mark is a picture file (see ART-PROMPTS.md), never a drawing */
    icons: {
      check: mark("check"), cross: mark("cross"), star: mark("star"), ear: mark("ear"), hand: mark("hand"), box: mark("box"),
      words: plan("words"), story: plan("story"), grammar: plan("grammar"), song: plan("song"), reading: plan("reading"),
      listen: plan("listen"), writing: plan("writing"), goals: plan("check"), play: plan("play"),
      passage: plan("reading"), close: plan("close"),
    },
    intro: {
      title: ["Today’s journal page", "Hôm nay mình học gì"],
      names: { didyou: ["Did you?", "Bạn đã… chưa?"], sounds: ["Which spelling?", "Cách viết nào?"], rightwrong: ["Right or wrong?", "Đúng hay sai?"] },
      book: { song: "song", chant: "chant", readfirst: "reading", reading: "reading", listening: "listen", writing: "writing" },
    },
    goals: {
      1: [["I can name eight things in my school bag.", "Em gọi tên được tám đồ dùng trong cặp."], ["I can say what is in my school bag.", "Em nói được trong cặp có gì."]],
      2: [["I can ask Did you …?", "Em hỏi được Did you …?"], ["I can answer Yes, I did. or No, I didn’t.", "Em trả lời được Yes, I did. hoặc No, I didn’t."]],
      3: [["I can ask What, Where and When.", "Em hỏi được cái gì, ở đâu, khi nào."], ["I can sing the good day song.", "Em hát được bài hát về một ngày vui."]],
      4: [["I can read oo, ue and u_e words.", "Em đọc được từ có oo, ue và u_e."], ["I can say the moon boots chant.", "Em đọc được bài vè đôi ủng mặt trăng."]],
      5: [["I can read an interview about camping.", "Em đọc được bài phỏng vấn về cắm trại."], ["I can name camping things.", "Em gọi tên được đồ cắm trại."]],
      6: [["I can tell my day with first, then, next and finally.", "Em kể được một ngày bằng first, then, next, finally."], ["I can write about my school day.", "Em viết được về một ngày ở trường."]],
    },
    review: {
      title: ["Our journal: what we remember", "Nhật ký của chúng mình: nhớ lại nào"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Camper’s card: I can …", "Thẻ trại viên: em làm được …"],
      done: ["Journal complete!", "Cuốn nhật ký đã đầy!"],
      doneImage: "assets/img/cover-big.webp",
    },
    flow: {
      1: ["cover", "intro", "words-a:listen", "words-b:zoom", "story", "structure", "grammar:quick", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "didyou", "structure", "grammar", "spin", "order", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "grammar:table", "song", "chat", "guess:pick", "lesson-review"],
      4: ["cover", "intro", "peek", "words:spell", "chant", "sounds", "structure", "grammar:quick", "flash", "lesson-review"],
      5: ["cover", "intro", "readfirst", "words:reveal", "reading", "rightwrong", "structure", "grammar", "teams", "lesson-review"],
      6: ["cover", "intro", "words", "structure", "grammar:table", "listening", "writing", "match", "missing", "lesson-review"],
      big: ["cover", "review-map", "review", "collage", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip" },
      2: { word: "flip", gram: "flip" },
      3: { pattern: "flip" },
      4: { word: "stack" },
      5: { quiz: "flip" },
      6: { word: "flip", pattern: "flip" },
    },
    kinds: {
      didyou(P, ch) { didyou(P, ch); },
      song(P, ch) { song(P, ch); },
      chant(P, ch) { chant(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      readfirst(P, ch) { readfirst(P, ch); },
      reading(P, ch) { reading(P, ch); },
      rightwrong(P, ch) { rightwrong(P, ch); },
      listening(P, ch) { listening(P, ch); },
      writing(P, ch) { writing(P, ch); },
      collage(P, ch) { collage(P, ch); },
    },
    end: "What a good day! Good night, campers!", endVi: "Thật là một ngày vui! Chúc các bạn ngủ ngon!",
    home: "Camp Journal",
  });
})();
