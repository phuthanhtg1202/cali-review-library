/* The Photo Fridge, Family and Friends 2 Unit 14: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   every slide from assets/js/unit.js. Each lesson is one magnet on the fridge and runs in its own way:
   1 Look at this photo!   words out of a close-up, the story, the structure, block by block, match, flash cards
   2 Was or were?          act the words out, the grammar as a table, was or were?, ask and answer, two teams
   3 So messy!             listen first, the book's song, the grammar, turn the photo over, what's missing
   4 Magic e               put the magnet e on, spell it, the chant, which did you hear?, the grammar, guess the word
   5 Our school play       half the words, the reading, odd one out, the rest, the grammar, who was it?, mystery boxes
   6 Then and now          all six on one board, listening, the grammar, turn the photo over, order, spin, writing
   7 The desert            words out of the blur, the reading, yes or no, the grammar as a table, peek, make a desert
   Big review              every lesson on one slide, one review each, stick the photos back on the door, teams, the wheel,
                           mixed questions, then every can-do line gets its tick
   Every game answers to a tap. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;
  /* a list turned round a different amount in each round, so the right answer moves */
  const turn = (list, k) => [...list.slice(k % list.length), ...list.slice(0, k % list.length)];

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="fp-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="fp-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const print = (src, cls = "") => `<figure class="fp-print ${cls}"><img src="${src}" alt=""></figure>`;

  /* lesson 2: the class chooses was or were */
  function waswereSlides(P, ch) {
    const list = [["I", "happy", "was", "you-happy", "Mình đã vui."], ["They", "happy", "were", "they-happy", "Họ đã vui."], ["She", "sad", "was", "sad", "Bạn ấy đã buồn."],
      ["We", "hot", "were", "hot", "Chúng mình đã bị nóng."], ["It", "cold", "was", "cold", "Trời đã lạnh."], ["You", "at the park", "were", "park", "Bạn đã ở công viên."]];
    const pick = choosing(P, (k) => list[k][2]);
    P.add(ch, "check", "Was or were?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [who, how, be, pic, viText] = list[k];
      return `<article class="pv-slide pv-waswere">
        ${P.pic(art(pic))}
        <div class="pv-text">${P.kicker(`Was or were? ${k + 1} / ${list.length}`, "Chọn was hay were")}
          <p class="fp-gap"><span class="fp-tile r-who">${who}</span><span class="fp-tile ${open ? "r-be is-new" : "is-empty"}">${open ? be : "?"}</span><span class="fp-tile r-key">${how}.</span></p>
          ${P.vi(viText, "pv-vi pv-vi-big")}
          ${pick(k, open, [["was", "was"], ["were", "were"]])}</div></article>`;
    }, (f) => { const [who, how, be] = list[Math.floor(f / 2)]; return f % 2 ? `${who} ${be} ${how}.` : ""; });
  }

  /* lessons 3 and 6: the photo's front is yesterday, its back is today */
  function turnoverSlides(P, ch) {
    const list = ch.L.flips;
    const t = P.tap(() => show().next());
    P.add(ch, "check", "Turn it over", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, [a, en, v, b, en2, v2] = list[k];
      return `<article class="pv-slide pv-turnover">
        <div class="fp-flip${s === 2 ? " is-back" : ""}" data-hold${s < 2 ? t("", "Next") : ""}>${print(art(s === 2 ? b : a), ctx.fresh && s === 2 ? "is-turned" : "")}</div>
        <div class="pv-text">${P.kicker(`Turn the photo over ${k + 1} / ${list.length}`, "Lật mặt sau bức ảnh")}
          <p class="fp-when ${s === 2 ? "is-now" : ""}">${s === 2 ? "Today" : "Yesterday"}</p>
          ${s === 0 ? `<p class="pv-call">How was it?</p>${P.vi("Lúc đó thế nào? Nói trước khi xem câu.")}`
            : `<p class="fp-para${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(s === 1 ? en : en2))}</p>${P.vi(s === 1 ? v : v2, "pv-vi pv-vi-big")}`}</div></article>`;
    }, (f) => { const k = Math.floor(f / 3), s = f % 3; return s === 1 ? list[k][1] : s === 2 ? list[k][4] : ""; });
  }

  /* lesson 4: stick the e on the end of the word and hear it change */
  function magiceSlides(P, ch) {
    const list = ch.L.pairs;
    const t = P.tap(() => show().next());
    P.add(ch, "words", "Add the e", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), on = ctx.f % 2 === 1, [a, b, va, vb] = list[k], word = on ? b : a;
      return `<article class="pv-slide pv-magice">
        ${print(art(word))}
        <div class="pv-text">${P.kicker(`Magic e ${k + 1} / ${list.length}`, "Chữ e thần kỳ")}
          <p class="fp-word">${[...a].map((c, i) => `<span class="fp-abc a${i % 3}">${c}</span>`).join("")}${on ? `<span class="fp-abc a3${ctx.fresh ? " is-new" : ""}">e</span>` : '<span class="fp-slot"></span>'}</p>
          ${P.vi(on ? vb : va, "pv-vi pv-vi-big")}
          ${on ? "" : `<span class="pv-btn pv-btn-main" data-hold${t("", "Add the e")}>Add the e <span lang="vi">Dán chữ e</span></span>`}</div></article>`;
    }, (f) => list[Math.floor(f / 2)][f % 2]);
  }

  /* lesson 4: one word of a pair is said; which picture was it? */
  function soundsSlides(P, ch) {
    const list = ch.L.pairs.map(([a, b], i) => ({ pair: [a, b], said: i % 2 ? a : b }));
    const pick = choosing(P, (k) => list[k].said);
    P.add(ch, "check", "Which one?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-sounds">
        <div class="pv-text">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe âm ngắn hay âm dài")}
          <p class="pv-call">Which did you hear?</p>${P.vi("Em nghe từ nào? Bấm S để nghe lại.")}
          ${pick(k, open, it.pair.map((w) => [w, `<img src="${art(w)}" alt=""><b>${w}</b>`]), "is-pics")}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].said);
  }

  /* lesson 5: who was the lion? */
  function whowasSlides(P, ch) {
    const list = [["lion", "Billy", "sư tử"], ["donkey", "Tim", "con lừa"], ["goose", "Rosy", "con ngỗng"], ["giraffe", "Grace", "hươu cao cổ"]];
    const names = ["Billy", "Tim", "Rosy", "Grace"];
    const pick = choosing(P, (k) => list[k][1]);
    P.add(ch, "check", "Who was it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [animal, who, viText] = list[k];
      return `<article class="pv-slide pv-whowas">
        ${P.pic(art(animal))}
        <div class="pv-text">${P.kicker(`Who was it? ${k + 1} / ${list.length}`, "Ai đóng vai này?")}
          <p class="pv-call">Who was the ${animal}?</p>${P.vi(`Ai đóng ${viText}?`, "pv-vi pv-vi-big")}
          ${pick(k, open, turn(names, k + 1).map((n) => [n, n]))}
          ${open ? `<p class="fp-para${ctx.fresh ? " is-new" : ""}">${who} was the ${animal}.</p>` : ""}</div></article>`;
    }, (f) => { const [animal, who] = list[Math.floor(f / 2)]; return f % 2 ? `${who} was the ${animal}.` : `Who was the ${animal}?`; });
  }

  /* the book's song: a chip lights up each time the class hears its word */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        <div class="pv-text">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="fp-note">Play the song from the book. Tap a word when the class hears it.</p>${P.vi("Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.")}
          <ul class="fp-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(w)}</li>`).join("")}</ul></div></article>`,
      () => S.title);
  }

  /* our chant, a line a step; then the long-sound words hide: tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(cube|tape|pipe|cape|pine)\b/gi, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="fp-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* a reading a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="fp-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="fp-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* listening: hear two sentences, tap the costume */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => list[k].answer);
    P.add(ch, "check", "Who was it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-hearing">
        <div class="pv-text">${P.kicker(`${S.title} ${k + 1} / ${list.length}`, S.titleVi)}
          <p class="pv-call">Listen. Which costume?</p>${P.vi("Nghe rồi chọn trang phục. Bấm S để nghe lại.")}
          ${pick(k, open, turn(S.choices, k).map((c) => [c, `<img src="${art(c)}" alt=""><b>${c}</b>`]), "is-pics")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="fp-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "My friends and me", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <div class="fp-head"><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="fp-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="fp-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="fp-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* lesson 7: the steps of the desert model, one at a time */
  function projectSlides(P, ch) {
    const J = ch.L.project;
    P.add(ch, "check", "Make a desert", J.steps.length, (ctx) => `<article class="pv-slide pv-project">
        ${P.pic(J.image)}
        <div class="pv-text">${P.kicker(J.title, J.titleVi)}
          <ol class="fp-lines">${J.steps.map(([en, v], i) => (i <= ctx.f ? `<li class="${i === ctx.f ? "is-now" : ""}"><span>${i + 1}. ${P.esc(P.nice(en))}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`,
      (f) => J.steps[f][0]);
  }

  /* the big review: read the photo, choose its sentence, and it goes back on the door */
  function doorSlides(P, ch) {
    const items = U.collect.items;
    const lines = items.map((w, k) => turn([w, items[(k + 3) % items.length], items[(k + 7) % items.length]].map((x) => x.line), k));
    const pick = choosing(P, (k) => items[k].line);
    P.add(ch, "check", "The empty door", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-door">${P.kicker(`Put the photo back ${k + 1} / ${items.length}`, "Dán ảnh lên tủ lạnh")}
        ${print(w.image, "fp-door-pic")}
        <div class="pv-text"><p class="pv-call">What does the photo say?</p>${P.vi(open ? w.vi : "Bức ảnh này nói điều gì?")}
          ${pick(k, open, lines[k].map((s) => [s, P.esc(P.nice(s))]))}</div>
        <ol class="fp-door" aria-label="The fridge door">${items.map((x, i) => { const on = i < k || (i === k && open); return `<li class="${on ? "is-in" : ""}">${on ? `<img src="${x.image}" alt="">` : ""}</li>`; }).join("")}</ol></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].line : ""));
  }

  window.PeaPresent.start({
    chapter: "Lesson", chapterVi: "Bài",
    big: "Big review", bigVi: "Ôn tập cả bài",
    calm: true,
    immersive: true,
    tints: ["strawberry", "lemon", "apple", "star", "grape", "plum", "leaf"],
    bigTint: "door",
    teams: [["Team Lemon", "Đội Chanh"], ["Team Grape", "Đội Nho"]],
    asks: { 1: ["What’s this?", "Đây là gì?"], 2: ["How were they?", "Lúc đó họ thế nào?"], 3: ["What’s this?", "Đây là gì?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["What’s this?", "Đây là gì?"], 6: ["What’s this?", "Đây là gì?"], 7: ["What’s this?", "Đây là gì?"] },
    covers: {
      1: { image: art("cover-1"), title: "Who was wet?", titleVi: "Ai đã bị ướt?", at: "78% 40%" },
      2: { image: art("cover-2"), title: "Was it you?", titleVi: "Có phải bạn không?", at: "78% 40%" },
      3: { image: art("cover-3"), title: "What a mess!", titleVi: "Bừa bộn quá trời!", at: "78% 40%" },
      4: { image: art("cover-4"), title: "Add an e. Magic!", titleVi: "Thêm chữ e. Phép màu!", at: "78% 40%" },
      5: { image: art("cover-5"), title: "Who was the lion?", titleVi: "Ai đóng sư tử?", at: "78% 40%" },
      6: { image: art("cover-6"), title: "Yesterday and today", titleVi: "Hôm qua và hôm nay", at: "78% 40%" },
      7: { image: art("cover-7"), title: "Was it hot out there?", titleVi: "Ở đó có nóng không?", at: "78% 40%" },
      big: { image: art("cover-big"), title: "Fill the fridge!", titleVi: "Dán đầy tủ lạnh nào!", at: "78% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { waswere: ["Was or were?", "Chọn was hay were"], turnover: ["Turn it over", "Lật ảnh"], magice: ["Magic e", "Chữ e thần kỳ"], sounds: ["Which one?", "Nghe và chọn"],
        whowas: ["Who was it?", "Ai đóng vai gì?"], song: ["Song", "Bài hát"], chant: ["Chant", "Bài vè"], reading: ["Reading", "Bài đọc"], listening: ["Listening", "Bài nghe"],
        writing: ["Writing", "Bài viết"], project: ["Make a desert", "Làm mô hình"], door: ["The empty door", "Dán ảnh lên tủ lạnh"] },
      words: ["magice", "chant"],
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can say six new words from the photos.", "Em nói được sáu từ mới trong các bức ảnh."], ["I can say He was wet and She was dry.", "Em nói được He was wet và She was dry."]],
      2: [["I can use was and were.", "Em dùng được was và were."], ["I can ask Was she …? and Were they …?", "Em hỏi được Was she …? và Were they …?"]],
      3: [["I can say a room was messy and now it is neat.", "Em nói được phòng đã bừa và bây giờ gọn."], ["I can say The plates were dirty.", "Em nói được The plates were dirty."]],
      4: [["I can hear short and long sounds: cub, cube.", "Em nghe được âm ngắn và âm dài."]],
      5: [["I can read about a school play.", "Em đọc được bài về vở kịch ở trường."], ["I can ask Who was the lion?", "Em hỏi được Who was the lion?"]],
      6: [["I can hear how someone was.", "Em nghe được ai đó đã thế nào."], ["I can write about my friends and me.", "Em viết được về bạn bè và mình."]],
      7: [["I can talk about the desert.", "Em nói được về sa mạc."]],
    },
    review: {
      title: ["A fridge full of memories!", "Tủ lạnh đầy kỷ niệm!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Now I can …", "Bây giờ em làm được …"],
      done: ["Say cheese, clever class!", "Cười lên nào, cả lớp giỏi lắm!"],
      doneImage: art("pepper"),
    },
    kinds: {
      waswere(P, ch) { waswereSlides(P, ch); },
      turnover(P, ch) { turnoverSlides(P, ch); },
      magice(P, ch) { magiceSlides(P, ch); },
      sounds(P, ch) { soundsSlides(P, ch); },
      whowas(P, ch) { whowasSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      project(P, ch) { projectSlides(P, ch); },
      door(P, ch) { doorSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:zoom", "story", "structure", "grammar", "match", "flash", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar:table", "waswere", "chat", "teams", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "structure", "grammar", "turnover", "missing", "lesson-review"],
      4: ["cover", "intro", "magice", "words:spell", "chant", "sounds", "structure", "grammar:table", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "odd", "words-b", "structure", "grammar:quick", "whowas", "mystery", "lesson-review"],
      6: ["cover", "intro", "board", "listening", "structure", "grammar", "turnover", "order", "spin", "writing", "lesson-review"],
      7: ["cover", "intro", "words:reveal", "reading", "yesno", "structure", "grammar:table", "peek", "project", "lesson-review"],
      big: ["cover", "review-map", "review", "door", "teams", "spin", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "flip", gram: "flip" }, 4: { word: "plain" }, 5: { word: "stack" }, 7: { word: "flip" } },
    end: "The fridge is full. Great work!", endVi: "Tủ lạnh đầy rồi. Các em giỏi lắm!",
    home: "The Photo Fridge",
  });
})();
