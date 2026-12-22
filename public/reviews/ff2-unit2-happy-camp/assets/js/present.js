/* Happy Camp, Family and Friends 2 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a tent, and each one runs in its own way:
   1 How do you feel?     act the words out, the board, the camp story, quick lines, help the twins, odd one out
   2 We're and they're    faces come out of the blur, the structure, ask and answer, make a sentence, mystery boxes
   3 The feelings song    close-up words, the book's song, the chant, if you're … do this, what's missing
   4 ch, sh, th           listen first, which backpack?, the chant, the grammar, guess the word
   5 My feelings          half the words, the poem, what helps?, the grammar, match, yes or no
   6 Is he sad?           spell it, the grammar as a table, listen and choose, long and short, write, two teams
   7 Halves and quarters  the words, the grammar, share the watermelon, flash, quick checks
   Campfire               every tent on one slide, a review each, build the campfire, two teams, mixed questions, can-do */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="hc-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="hc-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const turn = (list, k) => [...list.slice(k % list.length), ...list.slice(0, k % list.length)];

  /* the signature: how do they feel, and what helps? */
  function helpSlides(P, ch) {
    const list = U.help.rounds.filter((r) => r.lesson === ch.L.id), things = U.help.things;
    if (!list.length) return;
    const pick = choosing(P, (k) => list[k].thing);
    P.add(ch, "check", "Help the twins", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      const at = things.findIndex((x) => x[0] === r.thing);
      const some = turn([0, 1, 2, 3].map((d) => things[(at + d * 2) % things.length]), k);
      return `<article class="pv-slide hc-help">
        ${P.pic(open ? art("twins-happy") : r.image)}
        <div class="pv-text">${P.kicker(`Help the twins! ${k + 1} / ${list.length}`, "Giúp hai bé nào!")}
          <p class="pv-ask${ctx.fresh && open ? " is-new" : ""}">${P.esc(open ? r.after : r.line)}</p>${P.vi(open ? r.afterVi : `${r.vi} Cái gì giúp được hai bé?`)}
          ${pick(k, open, some.map(([id, en]) => [id, `<img src="${art(id)}" alt=""><span>${P.esc(en)}</span>`]), "is-things")}</div></article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r.after : r.line; });
  }

  /* the book's song: tap a word when the class hears it */
  function songSlide(P, ch) {
    const S = ch.L.song, got = new Set();
    const t = P.tap((i) => { if (got.has(i)) got.delete(i); else got.add(i); P.redraw(); });
    P.add(ch, "words", "Song", 1, () => `<article class="pv-slide hc-song">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
        <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(`${S.noteVi} Nghe thấy từ nào thì chạm vào từ đó.`)}
        <ul class="hc-pick is-words" data-hold>${S.listenFor.map((w, i) => `<li class="${got.has(String(i)) ? "is-right" : ""}"${t(String(i))}>${P.esc(w)}</li>`).join("")}</ul></article>`,
      () => "Listen to the song.");
  }

  /* the chant: a line a step, then the key words hide; tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(angry|scared|brave|nervous|tired|teacher|chair|fish|shoes|bath|Thumbs|thumbs)\b/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      return `<article class="pv-slide hc-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(S.lines[Math.min(ctx.f, n - 1)][2]))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="hc-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${all ? "" : P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* if you're …, what do you do? The class does the action, then it appears */
  const ACTIONS = [["angry", "angry", "Stamp your feet!", "Dậm chân nào!"], ["scared", "scared", "Hug yourself!", "Tự ôm mình nào!"], ["brave", "brave", "Say “I can!”", "Nói “Mình làm được!”"],
    ["nervous", "nervous", "Count to three!", "Đếm đến ba!"], ["tired", "tired", "Say “Good night!”", "Nói “Chúc ngủ ngon!”"]];
  function actionSlides(P, ch) {
    P.add(ch, "check", "Do the action", ACTIONS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [img, feel, act, actVi] = ACTIONS[k];
      return `<article class="pv-slide hc-actions">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`Do the action ${k + 1} / ${ACTIONS.length}`, "Làm động tác")}
          <p class="pv-ask">If you’re ${feel} …</p>
          ${open ? `<p class="pv-big hc-act${ctx.fresh ? " is-new" : ""}">${P.esc(act)}</p>${P.vi(actVi)}` : P.vi("Nếu bạn thấy vậy thì làm gì? Cả lớp làm thử!")}</div></article>`;
    }, (f) => { const [, feel, act] = ACTIONS[Math.floor(f / 2)]; return f % 2 ? `If you’re ${feel}, ${act}` : `If you’re ${feel}.`; });
  }

  /* which backpack: ch, sh or th? */
  function soundSlides(P, ch) {
    const list = [0, 3, 4, 1, 2, 5].map((i) => ch.L.sounds.list[i]);
    const pick = choosing(P, (k) => list[k][0]);
    P.add(ch, "words", "Which backpack?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [letters, word, img] = list[k];
      return `<article class="pv-slide hc-sound">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`Which backpack? ${k + 1} / ${list.length}`, "Vào ba lô nào?")}
          <p class="pv-ask">Listen. ch, sh or th?</p>${P.vi("Nghe rồi chọn ba lô đúng.")}
          ${pick(k, open, ["ch", "sh", "th"].map((c) => [c, c]), "is-packs")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${P.esc(word).replace(letters, `<em>${letters}</em>`)}</p>` : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)][1]);
  }

  /* the poem, a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide hc-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="hc-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole poem", 1, () => `<article class="pv-slide hc-readall">${P.kicker("The whole poem", "Cả bài thơ")}
        <ol class="hc-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* after the poem: what does the child do? */
  const AFTER = [["happy", "When the child is happy …", "jump and play", ["jump and play", "cry by a tree", "count one, two, three"]],
    ["sad", "When the child is sad …", "tell Dad and get a hug", ["jump and play", "tell Dad and get a hug", "say “Good night!”"]],
    ["nervous", "When the child is nervous …", "count and say “I can do it!”", ["cry by a tree", "stamp your feet", "count and say “I can do it!”"]]];
  function afterSlides(P, ch) {
    const pick = choosing(P, (k) => AFTER[k][2]);
    P.add(ch, "check", "After reading", AFTER.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [img, ask, , options] = AFTER[k];
      return `<article class="pv-slide hc-after">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`After reading ${k + 1} / ${AFTER.length}`, "Đọc hiểu")}<p class="pv-ask">${P.esc(ask)}</p>${P.vi("Bạn nhỏ trong bài làm gì?")}
          ${pick(k, open, options.map((s) => [s, P.esc(s)]), "is-lines")}</div></article>`;
    }, (f) => { const [, ask, right] = AFTER[Math.floor(f / 2)]; return f % 2 ? right : ask; });
  }

  /* listen and choose the picture */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.lines;
    const pick = choosing(P, (k) => list[k].answer);
    P.add(ch, "check", "Listen and choose", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = list[k];
      return `<article class="pv-slide hc-listen">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe và chọn")}
        <div class="hc-head"><p class="pv-call">${open ? P.esc(P.nice(l.en)) : "Listen. Which picture?"}</p>${P.vi(open ? l.vi : "Nghe rồi chọn tranh. Bấm S để nghe lại.")}</div>
        ${pick(k, open, l.choices.map((c) => [c, `<img src="${art(c)}" alt="">${open ? `<span>${c}</span>` : ""}`]), "is-pics")}</article>`;
    }, (f) => list[Math.floor(f / 2)].en);
  }

  /* long and short forms */
  const FORMS = [["I am", "I’m", ["I’m", "I’s", "Im’"]], ["He is", "He’s", ["He’re", "He’s", "Hes’"]], ["She is", "She’s", ["She’s", "She’m", "Sh’es"]],
    ["We are", "We’re", ["We’s", "Wer’e", "We’re"]], ["You are", "You’re", ["You’re", "You’s", "Your’"]], ["They are", "They’re", ["They’s", "They’re", "The’re"]]];
  function formSlides(P, ch) {
    const pick = choosing(P, (k) => FORMS[k][1]);
    P.add(ch, "check", "Long and short", FORMS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [long, short, options] = FORMS[k];
      return `<article class="pv-slide hc-forms">${P.kicker(`Long and short ${k + 1} / ${FORMS.length}`, "Viết gọn")}
        <p class="hc-pair"><span>${long}</span><b aria-hidden="true">→</b><span class="${open ? "is-got" : ""}${open && ctx.fresh ? " is-new" : ""}">${open ? short : "?"}</span></p>
        ${P.vi("Dạng viết gọn là gì?")}${pick(k, open, options.map((s) => [s, s]), "is-packs")}</article>`;
    }, (f) => { const [long, short] = FORMS[Math.floor(f / 2)]; return f % 2 ? `${long}. ${short}.` : long; });
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "My feelings page", 2, (ctx) => `<article class="pv-slide hc-writing">${P.kicker(W.title, W.titleVi)}
        <div class="hc-head"><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="hc-note" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="hc-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="hc-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* math time: share one watermelon */
  const SHARE = [["Two friends share it. Cut it into …", "Hai bạn chia nhau. Cắt làm …", "halves", ["halves", "thirds", "quarters"], "frac-half", "Each friend gets a half."],
    ["Three friends share it. Cut it into …", "Ba bạn chia nhau. Cắt làm …", "thirds", ["quarters", "thirds", "halves"], "frac-third", "Each friend gets a third."],
    ["Four friends share it. Cut it into …", "Bốn bạn chia nhau. Cắt làm …", "quarters", ["halves", "quarters", "thirds"], "frac-quarter", "Each friend gets a quarter."],
    ["Teo eats one quarter. How much is left?", "Teo ăn một phần tư. Còn lại bao nhiêu?", "three quarters", ["a half", "a third", "three quarters"], "frac-three", "Three quarters are left."]];
  function shareSlides(P, ch) {
    const pick = choosing(P, (k) => SHARE[k][2]);
    P.add(ch, "check", "Share the watermelon", SHARE.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [ask, askVi, , options, img, after] = SHARE[k];
      return `<article class="pv-slide hc-share">
        ${P.pic(art(open ? img : "frac-whole"), true)}
        <div class="pv-text">${P.kicker(`Share it ${k + 1} / ${SHARE.length}`, "Chia dưa hấu")}<p class="pv-ask">${P.esc(ask)}</p>${P.vi(askVi)}
          ${pick(k, open, options.map((s) => [s, s]), "is-lines")}
          ${open ? `<p class="hc-after-line${ctx.fresh ? " is-new" : ""}">${P.esc(after)}</p>` : ""}</div></article>`;
    }, (f) => { const r = SHARE[Math.floor(f / 2)]; return f % 2 ? r[5] : r[0]; });
  }

  /* the big review: every right name puts a log on the campfire */
  const STACK = [[60, 236, -8], [150, 244, 6], [226, 234, 10], [96, 216, 16], [190, 218, -14], [72, 196, -4], [146, 204, 2], [214, 194, 8], [112, 176, 34], [178, 176, -34], [130, 154, 52], [164, 152, -52]];
  const fire = (n, lit) => `<svg class="hc-fire" viewBox="0 0 300 280" role="img" aria-label="A campfire with ${n} logs">
    ${lit ? '<path fill="#f4632f" d="M150 6c14 46 78 66 78 138 0 46-34 78-78 78s-78-32-78-78c0-34 18-52 34-68 0 22 12 34 24 34-10-42 2-74 20-104z"/><path fill="#ffb83d" d="M150 70c10 34 48 48 48 92 0 30-20 52-48 52s-48-22-48-52c0-36 36-54 48-92z"/><path fill="#ffe27a" d="M150 130c6 22 26 30 26 54 0 16-11 28-26 28s-26-12-26-28c0-22 20-32 26-54z"/>' : ""}
    ${[30, 68, 108, 150, 192, 232, 270].map((x) => `<ellipse cx="${x}" cy="258" rx="22" ry="13" fill="#8b97a8" stroke="#566273" stroke-width="2"/>`).join("")}
    ${STACK.slice(0, 12).map(([x, y, a], i) => `<g opacity="${i < n ? 1 : 0.14}" transform="translate(${x} ${y}) rotate(${a})"><rect x="-44" y="-10" width="88" height="20" rx="10" fill="#b07a45" stroke="#6e4526" stroke-width="2.5"/><circle cx="34" cy="0" r="7" fill="#f0cf9c" stroke="#6e4526" stroke-width="2"/></g>`).join("")}</svg>`;
  function fireSlides(P, ch) {
    const items = U.collect.items;
    const names = items.map((w, k) => turn([w, items[(k + 3) % items.length], items[(k + 7) % items.length]].map((x) => x.word), k));
    const pick = choosing(P, (k) => items[k].word);
    P.add(ch, "check", "Build the campfire", items.length * 2 + 1, (ctx) => {
      if (ctx.f >= items.length * 2) return `<article class="pv-slide hc-lit">
        ${P.pic(U.final.stop)}
        <div class="pv-text">${P.kicker("The campfire is ready", "Lửa trại cháy rồi")}${fire(items.length, true)}<p class="pv-ask">We’re all happy!</p>${P.vi("Ai cũng vui!")}</div></article>`;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide hc-build">
        ${P.pic(w.image)}
        <div class="pv-text">${P.kicker(`Log ${k + 1} / ${items.length}`, "Thêm củi")}
          <p class="pv-ask">What’s the word?</p>${P.vi(open ? w.vi : "Từ tiếng Anh là gì?")}
          ${pick(k, open, names[k].map((s) => [s, s]), "is-lines")}
          ${fire(k + (open ? 1 : 0), false)}</div></article>`;
    }, (f) => (f < items.length * 2 ? (f % 2 ? items[Math.floor(f / 2)].word : "") : "We’re all happy!"));
  }

  window.PeaPresent.start({
    chapter: "Tent", chapterVi: "Lều",
    big: "Build the campfire", bigVi: "Xếp lửa trại",
    calm: true,
    immersive: true,
    tints: ["sun", "tent", "dusk", "coral", "pine", "sky", "melon"],
    bigTint: "night",
    teams: [["Team Tent", "Đội Lều"], ["Team Campfire", "Đội Lửa Trại"]],
    asks: { 1: ["How does this child feel?", "Bạn ấy thấy thế nào?"], 2: ["How do they feel?", "Các bạn ấy thấy thế nào?"], 3: ["How does this child feel?", "Bạn ấy thấy thế nào?"],
      4: ["What’s this?", "Đây là gì?"], 5: ["What’s this child doing?", "Bạn ấy đang làm gì?"], 6: ["How does this child feel?", "Bạn ấy thấy thế nào?"], 7: ["How much is there?", "Có bao nhiêu?"] },
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Good morning! How are you?", titleVi: "Chào buổi sáng! Bạn thấy sao?", at: "60% 40%" },
      2: { image: "assets/img/cover-2.webp", title: "Are you happy, campers?", titleVi: "Các bạn trại viên vui không?", at: "60% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "Can you stamp your feet?", titleVi: "Em dậm chân được không?", at: "60% 40%" },
      4: { image: "assets/img/cover-4.webp", title: "Where’s that fish?", titleVi: "Con cá đâu rồi?", at: "60% 40%" },
      5: { image: "assets/img/cover-5.webp", title: "What’s in your heart today?", titleVi: "Hôm nay trong lòng em thế nào?", at: "60% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "Why is Ben so quiet?", titleVi: "Sao Ben im lặng thế?", at: "60% 40%" },
      7: { image: "assets/img/cover-7.webp", title: "One watermelon, four friends!", titleVi: "Một quả dưa, bốn người bạn!", at: "60% 40%" },
      big: { image: "assets/img/cover-big.webp", title: "Night falls. Light the fire!", titleVi: "Trời tối rồi. Nhóm lửa thôi!", at: "60% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { help: ["Help the twins", "Giúp hai bé"], song: ["The song", "Bài hát"], chant: ["The chant", "Bài vè"], actions: ["Do the action", "Làm động tác"],
        soundsort: ["Which backpack?", "Ba lô nào?"], reading: ["The poem", "Bài thơ"], after: ["After reading", "Đọc hiểu"], listening: ["Listen and choose", "Nghe và chọn"],
        longshort: ["Long and short", "Viết gọn"], writing: ["My feelings page", "Viết cảm xúc"], share: ["Share the watermelon", "Chia dưa"] },
      book: { song: "song", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can say six feelings.", "Em nói được sáu cảm giác."], ["I can say I’m …, He’s … and She’s …", "Em nói được I’m, He’s, She’s."]],
      2: [["I can say We’re … and They’re …", "Em nói được We’re và They’re."], ["I can ask Are they …? and answer.", "Em hỏi và trả lời được Are they …?"]],
      3: [["I can name five more feelings.", "Em gọi tên được thêm năm cảm xúc."], ["I can say If you’re …, …!", "Em nói được If you’re …"]],
      4: [["I can say ch, sh and th.", "Em đọc được âm ch, sh, th."], ["I can ask Where’s the fish?", "Em hỏi được Where’s the fish?"]],
      5: [["I can read a poem about feelings.", "Em đọc được bài thơ về cảm xúc."], ["I can say what I do when I’m happy or sad.", "Em nói được khi vui, khi buồn mình làm gì."]],
      6: [["I can ask Is he/she …? and answer.", "Em hỏi và trả lời được Is he/she …?"], ["I can write about my feelings.", "Em viết được về cảm xúc của mình."]],
      7: [["I can say a half, a third and a quarter.", "Em nói được một nửa, một phần ba, một phần tư."], ["I can share things equally.", "Em biết chia đều."]],
    },
    review: {
      title: ["Seven tents, all open!", "Bảy lều đã mở hết!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Camp badges: I can …", "Huy hiệu trại: em làm được …"],
      done: ["A badge for every camper!", "Mỗi bạn một huy hiệu!"],
      doneImage: "assets/img/we-happy.webp",
    },
    kinds: {
      help(P, ch) { helpSlides(P, ch); },
      song(P, ch) { songSlide(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      actions(P, ch) { actionSlides(P, ch); },
      soundsort(P, ch) { soundSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      after(P, ch) { afterSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      longshort(P, ch) { formSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      share(P, ch) { shareSlides(P, ch); },
      campfire(P, ch) { fireSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:act", "board", "story", "structure", "grammar:quick", "help", "odd", "lesson-review"],
      2: ["cover", "intro", "words:reveal", "structure", "grammar", "chat", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:zoom", "song", "chant", "structure", "grammar:quick", "actions", "help", "missing", "lesson-review"],
      4: ["cover", "intro", "words:listen", "soundsort", "chant", "structure", "grammar", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "after", "words-b", "structure", "grammar", "match", "yesno", "lesson-review"],
      6: ["cover", "intro", "words:spell", "structure", "grammar:table", "listening", "longshort", "writing", "teams", "lesson-review"],
      7: ["cover", "intro", "words", "structure", "grammar", "share", "flash", "checks", "lesson-review"],
      big: ["cover", "review-map", "review", "campfire", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "flip", gram: "flip" }, 5: { word: "stack" }, 7: { word: "plain" } },
    end: "The campfire is bright. Great work, campers!", endVi: "Lửa trại sáng rồi. Các em làm tốt lắm!",
    home: "Happy Camp",
  });
})();
