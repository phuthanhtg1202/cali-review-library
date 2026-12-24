/* The 3:15 Club, Family and Friends 2 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson runs in its own way:
   1 After school        the tree house story first, close-up words, the rules, open the club door, odd one out
   2 I do, I don’t       words come out of the blur, the structure, Kai’s week, ask and answer, make a sentence, mystery boxes
   3 The song            hear the word first, the book’s song, the chant, rules as a table, the club door, what did you see?
   4 fl, pl, bl          spell it, which basket?, the chant, the grammar, guess the word, yes or no
   5 Four club friends   two words, read the four friends, who does it?, the rest, the grammar, match, spin the wheel
   6 What do you do?     act it out, find the verb, quick rules, listen ✔ or ✘, my writing page, the club door, two teams
   Color the tree house  every lesson on one slide, a review each, paint the tree house, two teams, mixed questions, can-do */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="tc-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="tc-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const say2 = (f, ask, answer) => (f % 2 ? answer : ask);

  /* the signature: what do the friend and I both do? The door opens on the right picture */
  function doorSlides(P, ch) {
    const list = U.door.rounds.filter((r) => r.lesson === ch.L.id);
    if (!list.length) return;
    const pick = choosing(P, (k) => list[k].answer);
    const door = (open) => `<svg class="tc-door${open ? " is-open" : ""}" viewBox="0 0 120 160" aria-hidden="true">
      <path class="d-frame" d="M10 156V46C10 18 34 6 60 6s50 12 50 40v110z"/><path class="d-inside" d="M20 152V50c0-22 18-32 40-32s40 10 40 32v102z"/>
      <g class="d-leaf"><path class="d-wood" d="M20 152V50c0-22 18-32 40-32s40 10 40 32v102z"/><circle class="d-knob" cx="86" cy="92" r="6"/></g></svg>`;
    P.add(ch, "check", "The club door", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide tc-club">
        ${P.pic(r.face)}
        <div class="pv-text">${P.kicker(`The club door ${k + 1} / ${list.length}`, "Mở cửa câu lạc bộ")}
          <p class="pv-ask">${P.esc(P.nice(open ? r.after : r.line))}</p>${P.vi(open ? r.afterVi : `${r.who} nói. Hai đứa cùng làm việc nào?`)}
          <div class="tc-club-row">${pick(k, open, r.choices.map((id) => [id, `<img src="${art(id)}" alt="">`]), "is-pics")}${door(open)}</div></div></article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return say2(f, r.line, r.after); });
  }

  /* Kai's week: can you play on Monday? */
  const WEEK = [["Monday", "Thứ Hai", "music-lesson", "Sorry, no. I have a music lesson."], ["Tuesday", "Thứ Ba", "grandma", "Sorry, no. I visit my grandma."],
    ["Wednesday", "Thứ Tư", "help-mom", "Sorry, no. I help my mom."], ["Thursday", "Thứ Năm", "swimming", "Sorry, no. I go swimming."], ["Friday", "Thứ Sáu", "play-friends", "Yes, I can! I don’t have a music lesson."]];
  function weekSlides(P, ch) {
    P.add(ch, "check", "Kai’s week", WEEK.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [day, dayVi, img, answer] = WEEK[k];
      return `<article class="pv-slide tc-week">
        ${P.pic(art(open ? img : "read-kai"))}
        <div class="pv-text">${P.kicker(`Kai’s week ${k + 1} / ${WEEK.length}`, "Một tuần của Kai")}
          <ol class="tc-days" data-hold>${WEEK.map(([d], i) => `<li class="${i === k ? "is-now" : i < k ? "is-past" : ""}">${d.slice(0, 3)}</li>`).join("")}</ol>
          <p class="pv-ask">Can you play on ${day}?</p>${P.vi(`${dayVi} bạn chơi được không?`)}
          ${open ? `<p class="tc-answer${ctx.fresh ? " is-new" : ""}">${P.esc(answer)}</p>` : P.vi("Cả lớp đoán câu trả lời của Kai.")}</div></article>`;
    }, (f) => { const [day, , , answer] = WEEK[Math.floor(f / 2)]; return say2(f, `Can you play on ${day}?`, answer); });
  }

  /* the book's song: tap a word when the class hears it */
  function songSlide(P, ch) {
    const S = ch.L.song, got = new Set();
    const t = P.tap((i) => { if (got.has(i)) got.delete(i); else got.add(i); P.redraw(); });
    P.add(ch, "words", "Song", 1, () => `<article class="pv-slide tc-song">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
        <p class="pv-call">${P.esc(S.title)}</p>${P.vi(`${S.noteVi} Nghe thấy từ nào thì chạm vào từ đó.`)}
        <ul class="tc-pick is-words" data-hold>${S.listenFor.map((w, i) => `<li class="${got.has(String(i)) ? "is-right" : ""}"${t(String(i))}>${P.esc(w)}</li>`).join("")}</ul></article>`,
      () => "Listen to the song.");
  }

  /* the chant: a line a step, then some words hide; tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(school|book|fun|music|email|Grandma|friends|flag|flower|plum|plate|blanket|floor)\b/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      return `<article class="pv-slide tc-chant">
        ${P.pic(all ? S.image : art(S.lines[Math.min(ctx.f, n - 1)][2]))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="tc-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${all ? "" : P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* which basket: fl, pl or bl? */
  function soundSlides(P, ch) {
    const list = [0, 2, 4, 1, 3, 5].map((i) => ch.L.sounds.list[i]);
    const pick = choosing(P, (k) => list[k][0]);
    P.add(ch, "words", "Which basket?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [letters, word, img] = list[k];
      return `<article class="pv-slide tc-sound">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`Which basket? ${k + 1} / ${list.length}`, "Vào giỏ nào?")}
          <p class="pv-ask">Listen. fl, pl or bl?</p>${P.vi("Nghe rồi chọn giỏ đúng.")}
          ${pick(k, open, ["fl", "pl", "bl"].map((c) => [c, c]), "is-baskets")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${P.esc(word).replace(letters, `<em>${letters}</em>`)}</p>` : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)][1]);
  }

  /* reading: one friend a slide, then all four on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read: ${p.who}`, 2, (ctx) => `<article class="pv-slide tc-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${p.who} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="tc-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "All four friends", 1, () => `<article class="pv-slide tc-readall">${P.kicker(R.title, R.titleVi)}
        <ol class="tc-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* who does it? */
  function whoSlides(P, ch) {
    const list = ch.L.who, faces = ch.L.reading.paras;
    const pick = choosing(P, (k) => list[k][2]);
    P.add(ch, "check", "Who does it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [does, viText, , proof] = list[k];
      return `<article class="pv-slide tc-who">${P.kicker(`Who does it? ${k + 1} / ${list.length}`, "Ai làm việc này?")}
        <div class="tc-head"><p class="pv-call">Who ${P.esc(P.nice(does))}?</p>${P.vi(viText)}</div>
        ${pick(k, open, faces.map((p) => [p.who, `<img src="${p.image}" alt=""><span>${p.who}</span>`]), "is-faces")}
        ${open ? `<p class="tc-answer${ctx.fresh ? " is-new" : ""}">“${P.esc(P.nice(proof))}”</p>` : ""}</article>`;
    }, (f) => { const [does, , , proof] = list[Math.floor(f / 2)]; return say2(f, `Who ${does}?`, proof); });
  }

  /* find the verb: verbs are doing words */
  const VERBS = [["I read a book.", "read", "read-book"], ["I ride my bike.", "ride", "act-bike"], ["I play soccer.", "play", "act-soccer"],
    ["I listen to music.", "listen", "listen-music"], ["I visit my grandma.", "visit", "grandma"], ["I write an email.", "write", "write-email"]];
  function verbSlides(P, ch) {
    const pick = choosing(P, (k) => VERBS[k][1]);
    P.add(ch, "check", "Find the verb", VERBS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, verb, img] = VERBS[k];
      return `<article class="pv-slide tc-verbs">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`Find the verb ${k + 1} / ${VERBS.length}`, "Tìm động từ")}
          <p class="pv-ask">Which word is the verb?</p>${P.vi("Từ nào chỉ việc làm?")}
          ${pick(k, open, en.replace(".", "").split(" ").map((w) => [w.toLowerCase() === verb ? verb : w, w]), "is-lines is-row")}
          ${open ? `<p class="tc-answer${ctx.fresh ? " is-new" : ""}">${P.esc(en)}</p>` : ""}</div></article>`;
    }, (f) => VERBS[Math.floor(f / 2)][0]);
  }

  /* listen: does the child do it? */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.lines;
    const pick = choosing(P, (k) => (list[k].yes ? "yes" : "no"));
    P.add(ch, "check", "Listen ✔ or ✘", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = list[k];
      return `<article class="pv-slide tc-listen">
        ${P.pic(art(l.image))}
        <div class="pv-text">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe và đánh dấu")}
          <p class="pv-ask">${open ? P.esc(P.nice(l.en)) : "Listen. ✔ or ✘?"}</p>${P.vi(open ? l.vi : "Nghe rồi chọn. Bấm S để nghe lại.")}
          ${pick(k, open, [["yes", "✔"], ["no", "✘"]], "is-ticks")}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].en);
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "My writing page", 2, (ctx) => `<article class="pv-slide tc-writing">${P.kicker(W.title, W.titleVi)}
        <div class="tc-head"><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="tc-note" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="tc-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="tc-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* the big review: every right name colors a part of the tree house */
  const PARTS = [["#8cbf3f", "M0 282c60-16 130-8 180-12s110-12 180 4v46H0z"], ["#8a5a2c", "M150 282c14-50 6-96 0-130h60c-8 42-10 86 8 130z"],
    ["#4f9a3a", "M96 190C50 200 14 170 34 136 10 108 38 68 78 76c20 0 40 12 44 34 14 30 8 68-26 80z"], ["#6fae2e", "M266 196c46 8 82-22 64-58 24-30-6-70-48-60-22-2-42 14-44 38-14 28-6 70 28 80z"],
    ["#3f8a46", "M104 90C90 50 128 18 164 30c18-32 76-28 86 8 34 2 46 48 16 62-30 22-134 22-162-10z"], ["#b0752f", "M86 214h188v18H86z M108 232l30 36 M252 232l-30 36"],
    ["#e8a54b", "M118 140h124v74H118z"], ["#c2452f", "M102 144l78-58 78 58z"], ["#7a3f1d", "M166 214v-40c0-18 28-18 28 0v40z"], ["#7ec8e8", "M206 162h24v24h-24z M218 162v24 M206 174h24"],
    ["#c99a5b", "M96 232l-24 62 M128 232l-24 62 M90 248h32 M84 264h32 M78 280h32"], ["#ffab4a", "M180 86V44 M180 46h34l-10 11 10 11h-34z"]];
  const tree = (n) => `<svg class="tc-house" viewBox="0 0 360 320" role="img" aria-label="The tree house, ${n} parts colored">
    <defs>${PARTS.map(([c], i) => `<pattern id="tch${i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${i % 2 ? 45 : -40})"><rect width="7" height="7" fill="${c}" fill-opacity=".72"/><path d="M0 1.500h7M0 5h7" stroke="${c}" stroke-width="2.200"/></pattern>`).join("")}</defs>
    ${PARTS.map(([, d], i) => `<path class="part${i < n ? " is-on" : ""}" d="${d}"${i < n ? ` fill="url(#tch${i})"` : ""}/>`).join("")}</svg>`;
  function paintSlides(P, ch) {
    const items = U.collect.items;
    const names = items.map((w, k) => { const three = [w.word, items[(k + 3) % items.length].word, items[(k + 7) % items.length].word]; return [...three.slice(k % 3), ...three.slice(0, k % 3)]; });
    const pick = choosing(P, (k) => items[k].word);
    P.add(ch, "check", "Color the tree house", items.length * 2 + 1, (ctx) => {
      if (ctx.f >= items.length * 2) return `<article class="pv-slide tc-open">
        ${P.pic(U.final.stop)}
        <div class="pv-text">${P.kicker("The door is open", "Cửa mở rồi")}${tree(items.length)}<p class="pv-ask">You’re in the club!</p>${P.vi("Em vào câu lạc bộ rồi!")}</div></article>`;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide tc-paint">
        ${P.pic(w.image)}
        <div class="pv-text">${P.kicker(`Part ${k + 1} / ${items.length}`, "Tô thêm một phần")}
          <p class="pv-ask">What’s this child doing?</p>${P.vi(open ? w.vi : "Bạn ấy đang làm gì?")}
          ${pick(k, open, names[k].map((s) => [s, s]), "is-lines")}
          ${tree(k + (open ? 1 : 0))}</div></article>`;
    }, (f) => (f < items.length * 2 ? (f % 2 ? items[Math.floor(f / 2)].word : "") : "You’re in the club!"));
  }

  window.PeaPresent.start({
    chapter: "Pencil", chapterVi: "Bài",
    big: "Color the tree house", bigVi: "Tô màu nhà cây",
    calm: true,
    immersive: true,
    tints: ["red", "orange", "lime", "teal", "blue", "plum"],
    bigTint: "walnut",
    teams: [["Team Tree", "Đội Cây"], ["Team House", "Đội Nhà"]],
    asks: { 1: ["What does this child do after school?", "Tan học bạn ấy làm gì?"], 2: ["Do or don’t?", "Làm hay không làm?"], 3: ["What’s this child doing?", "Bạn ấy đang làm gì?"],
      4: ["What’s this?", "Đây là gì?"], 5: ["What’s this child doing?", "Bạn ấy đang làm gì?"], 6: ["What’s the verb?", "Động từ là gì?"] },
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Can you play after school?", titleVi: "Tan học bạn chơi được không?", at: "60% 40%" },
      2: { image: "assets/img/cover-2.webp", title: "I do! I don’t!", titleVi: "Mình làm! Mình không làm!", at: "60% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "Ring! It’s three fifteen!", titleVi: "Reng! Ba giờ mười lăm rồi!", at: "60% 40%" },
      4: { image: "assets/img/cover-4.webp", title: "Plums on the blanket?", titleVi: "Mận trên chăn à?", at: "60% 40%" },
      5: { image: "assets/img/cover-5.webp", title: "Who goes swimming?", titleVi: "Ai đi bơi nào?", at: "60% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "And you? What do you do?", titleVi: "Còn em? Em làm gì?", at: "60% 40%" },
      big: { image: "assets/img/cover-big.webp", title: "Open the tree house!", titleVi: "Mở cửa nhà cây thôi!", at: "60% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { door: ["The club door", "Cửa câu lạc bộ"], week: ["Kai’s week", "Một tuần của Kai"], song: ["The song", "Bài hát"], chant: ["The chant", "Bài vè"],
        sounds: ["Which basket?", "Giỏ nào?"], reading: ["Four friends", "Bốn bạn"], whodoes: ["Who does it?", "Ai làm việc này?"], verbs: ["Find the verb", "Tìm động từ"],
        listening: ["Listen ✔ or ✘", "Nghe đúng sai"], writing: ["My writing page", "Bài viết của em"], paint: ["Color the tree house", "Tô nhà cây"] },
      book: { song: "song", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can say six after-school activities.", "Em nói được sáu việc sau giờ học."], ["I can ask Can you play after school?", "Em hỏi được Can you play after school?"]],
      2: [["I can say I … and I don’t …", "Em nói được I … và I don’t …"], ["I can say He / She …s.", "Em nói được He / She + s."]],
      3: [["I can say four more activities.", "Em nói được thêm bốn việc."], ["I can say After school, I … Then …", "Em kể được After school, I … Then …"]],
      4: [["I can say fl, pl and bl.", "Em đọc được âm fl, pl, bl."], ["I can ask What’s this?", "Em hỏi được What’s this?"]],
      5: [["I can read about four friends.", "Em đọc được bài về bốn bạn."], ["I can ask What does he / she do?", "Em hỏi được What does he / she do?"]],
      6: [["I can find the verbs.", "Em tìm được động từ."], ["I can write what I do after school.", "Em viết được việc mình làm sau giờ học."]],
    },
    review: {
      title: ["Six pencils, all colored!", "Sáu cây bút đã tô kín!"],
      prompt: ["Say it!", "Nói nào!"],
      cando: ["Club card: I can …", "Thẻ câu lạc bộ: em làm được …"],
      done: ["Welcome to the club!", "Chào mừng vào câu lạc bộ!"],
      doneImage: "assets/img/cover-big.webp",
    },
    kinds: {
      door(P, ch) { doorSlides(P, ch); },
      week(P, ch) { weekSlides(P, ch); },
      song(P, ch) { songSlide(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      sounds(P, ch) { soundSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      whodoes(P, ch) { whoSlides(P, ch); },
      verbs(P, ch) { verbSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      paint(P, ch) { paintSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "story", "words:zoom", "structure", "grammar", "door", "odd", "lesson-review"],
      2: ["cover", "intro", "words:reveal", "structure", "grammar", "week", "chat", "order", "door", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "chant", "structure", "grammar:table", "door", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "sounds", "chant", "structure", "grammar", "guess:pick", "yesno", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "whodoes", "words-b", "structure", "grammar", "match", "door", "spin", "lesson-review"],
      6: ["cover", "intro", "words:act", "verbs", "structure", "grammar:quick", "listening", "writing", "door", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "paint", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack", story: "flip" }, 3: { word: "flip", gram: "flip" }, 4: { word: "stack" }, 6: { word: "plain" } },
    end: "The tree house is full of color. See you at 3:15!", endVi: "Nhà cây đầy màu sắc rồi. Hẹn gặp lúc 3:15!",
    home: "The 3:15 Club",
  });
})();
