/* Cat Comics, Family and Friends 2 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one chapter of the comic and opens in its own way:
   1 A wedding day       hear the word first, the story, who says it?, the structure, whole sentences, what's missing
   2 What are you doing? all six on one board, the grammar block by block, ink the panel (what's he doing?), a chat,
                         mystery boxes
   3 Getting ready       act the words out, the book's song, our chant, the grammar as a table, put it in order, the wheel
   4 Magic e             add the magic e, spell it, the chant with gaps, the grammar, match, guess the word
   5 Bella's email       the email first, half the words, I'm helping him or her, the rest, quick grammar, yes or no,
                         a flash game
   6 Party photos        words out of a close-up, listen and pick photo A or B, the grammar table, write about a party,
                         two teams
   Big review            every chapter on one slide, one review each, ink the last page panel by panel, the wheel, teams,
                         mixed questions, then every can-do line gets its tick
   Everything that changes on a slide changes on a tap; the pictures ink in once and stay still. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;

  /* one step asks, the next answers: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="cc-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="cc-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  /* the same choices every time, in an order that changes from round to round */
  const turned = (list, k) => [...list.slice(k % list.length), ...list.slice(0, k % list.length)];

  /* the signature: a pencil panel. The class says what the cat is doing; a right tap inks the panel. */
  function inkingSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const list = [[0, 1], [1, 0], [2, 2], [0, 3], [1, 2], [2, 0]].map((p) => rows.find((r) => r.pick.join() === p.join())).filter(Boolean);
    const acts = ["dancing", "eating the cake", "watching TV", "sleeping"];
    const actOf = (r) => acts[r.pick[1]];
    const pick = choosing(P, (k) => actOf(list[k]));
    P.add(ch, "check", "Ink the panel", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], right = actOf(r);
      const three = turned([right, acts[(r.pick[1] + 1) % 4], acts[(r.pick[1] + 3) % 4]], k);
      return `<article class="pv-slide pv-inking${open ? " is-inked" : " is-pencil"}">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Ink the panel ${k + 1} / ${list.length}`, "Tô mực khung truyện")}${P.chips(r.q)}${P.vi(r.qVi)}
          ${pick(k, open, three.map((a) => [a, a]))}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div></article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* after the story: hear a line again. Who says it? */
  function whosaidSlides(P, ch) {
    const lines = [];
    ch.L.story.panels.forEach((p) => p.lines.forEach(([who, en, vi]) => lines.push({ who, en, vi, image: p.image })));
    const names = [...new Set(lines.map((l) => l.who))];
    const list = lines.filter((_, i) => i % 2 === 0).slice(0, 5);
    const pick = choosing(P, (k) => list[k].who);
    P.add(ch, "check", "Who says it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = list[k];
      const others = turned(names.filter((n) => n !== l.who), k).slice(0, 2);
      return `<article class="pv-slide pv-whosaid">${P.kicker(`Who says it? ${k + 1} / ${list.length}`, "Ai nói câu này?")}
        <p class="cc-balloon">${P.esc(P.nice(l.en))}</p>${P.vi(l.vi)}
        ${pick(k, open, turned([l.who, ...others], k).map((n) => [n, P.esc(n)]), "is-names")}
        ${open ? `<figure class="cc-proof${ctx.fresh ? " is-new" : ""}"><img src="${l.image}" alt=""></figure>` : ""}</article>`;
    }, (f) => list[Math.floor(f / 2)].en);
  }

  /* the book's song: a chip lights up each time the class hears its word */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        <div class="pv-text">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="cc-note">${P.esc(P.nice(S.note))}</p>${P.vi(S.noteVi)}
          <ul class="cc-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(w)}</li>`).join("")}</ul></div></article>`,
      () => S.title);
  }

  /* our chant, a line a step; then the chant's key words hide: tap a gap to bring its word back */
  const GAPS = { 3: /\b(making|washing|brushing|taking|choosing)\b/g, 4: /\b(June|tune|flute|cube|tube)\b/g };
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(GAPS[ch.L.id], (w, _, at) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}-${at}`) ? " is-back" : ""}"${t(`${i}-${at}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="cc-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* magic e: read the short word, put the e on the end, read it again */
  function magiceSlides(P, ch) {
    const list = [["cub", "cube", "cub", "cube", "con sư tử con", "khối vuông"], ["tub", "tube", "tub", "tube", "cái chậu", "cái ống"],
      ["flut", "flute", "flute", "flute", "", "cây sáo"], ["Jun", "June", "june", "june", "", "tháng Sáu"]];
    const t = P.tap(() => show().next());
    P.add(ch, "words", "Magic e", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [a, b, imA, imB, viA, viB] = list[k];
      return `<article class="pv-slide pv-magice">
        ${P.pic(art(open ? imB : imA))}
        <div class="pv-text">${P.kicker(`Magic e ${k + 1} / ${list.length}`, "Chữ e phép thuật")}
          <p class="cc-word">${P.esc(open ? b.slice(0, -1) : a)}<span class="cc-e${open ? " is-on" : ""}"${open ? "" : t()}>e</span></p>
          ${open ? `<p class="pv-call">${P.esc(b)}</p>${P.vi(viB, "pv-vi pv-vi-big")}` : `<p class="cc-note">Tap the e. What does it say now?</p>${P.vi(viA ? `${viA}. Chạm vào chữ e.` : "Chạm vào chữ e rồi đọc.")}`}</div></article>`;
    }, (f) => { const [a, b] = list[Math.floor(f / 2)]; return f % 2 ? b : (a === "cub" || a === "tub" ? a : ""); });
  }

  /* the email: guess, read a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading, mine = new Set();
    const t = P.tap((i) => { const n = Number(i); if (mine.has(n)) mine.delete(n); else mine.add(n); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide pv-guessmail">${P.kicker("Before you read", "Trước khi đọc")}
        <p class="pv-call">${P.esc(P.nice(R.topic))}</p>${P.vi(R.topicVi)}
        <p class="cc-note">Tap your guesses. Then read and check.</p>${P.vi("Chạm vào điều em đoán, rồi đọc thư để kiểm tra.")}
        <ul class="cc-cards" data-hold>${R.paras.slice(1, 5).map((p, i) => `<li class="${mine.has(i) ? "is-on" : ""}"${t(i)}><img src="${p.image}" alt=""></li>`).join("")}</ul></article>`,
      () => R.topic);
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="cc-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole email", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole email", "Cả lá thư")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="cc-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* I'm helping him, or her? */
  function helpingSlides(P, ch) {
    const list = [["Mom is making a cake.", "Mẹ đang làm bánh.", "bella-cake", "her"], ["Dad is washing the car.", "Bố đang rửa xe.", "bella-car", "him"],
      ["My sister is choosing a dress.", "Chị mình đang chọn váy.", "bella-sister", "her"], ["Tim is brushing his hair.", "Tim đang chải tóc.", "brush-hair", "him"]];
    const pick = choosing(P, (k) => list[k][3]);
    P.add(ch, "check", "Him or her?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, vi, image, who] = list[k];
      return `<article class="pv-slide pv-helping">
        ${P.pic(art(image))}
        <div class="pv-text">${P.kicker(`Help! ${k + 1} / ${list.length}`, "Giúp một tay")}
          <p class="cc-para">${P.esc(en)}</p>${P.vi(vi)}
          <p class="pv-call">I’m helping <i class="cc-blank">${open ? who : ""}</i>.</p>
          ${pick(k, open, turned([["him", "him"], ["her", "her"]], k))}</div></article>`;
    }, (f) => { const [en, , , who] = list[Math.floor(f / 2)]; return f % 2 ? `I’m helping ${who}.` : en; });
  }

  /* listening: two photos of one party. Hear a sentence, tap A or B. */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => list[k].photo);
    P.add(ch, "story", "Look first", 1, () => `<article class="pv-slide pv-hearing">${P.kicker(S.title, S.titleVi)}
        <p class="pv-call">Look. What is different?</p>${P.vi("Nhìn hai tấm ảnh. Có gì khác nhau?")}
        <div class="cc-photos">${S.photos.map((p) => `<figure><img src="${p.image}" alt=""><figcaption>${p.name}</figcaption></figure>`).join("")}</div></article>`,
      () => "Look at the two photos. What is different?");
    P.add(ch, "check", "Photo A or B?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-hearing">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe rồi chọn ảnh")}
        <div class="cc-photos">${S.photos.map((p) => `<figure class="${open ? (p.name === it.photo ? "is-right" : "is-dim") : ""}"><img src="${p.image}" alt=""><figcaption>${p.name}</figcaption></figure>`).join("")}</div>
        ${pick(k, open, S.photos.map((p) => [p.name, p.name]))}
        ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="cc-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about a party", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}
        <ol class="cc-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="cc-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="cc-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* the big review: the last page of the comic, inked one panel at a time */
  function lastpageSlides(P, ch) {
    const items = U.collect.items;
    const lines = items.map((w, k) => turned([w.line, items[(k + 3) % items.length].line, items[(k + 7) % items.length].line], k));
    const pick = choosing(P, (k) => items[k].line);
    P.add(ch, "check", "Ink the last page", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-lastpage">${P.kicker(`The last page ${k + 1} / ${items.length}`, "Trang truyện cuối")}
        <figure class="cc-panel${open ? " is-inked" : ""}"><img src="${w.image}" alt=""></figure>
        <div class="pv-text"><p class="pv-call">What can you see?</p>${P.vi(open ? w.lineVi : "Em thấy gì trong khung này?")}
          ${pick(k, open, lines[k].map((s) => [s, P.esc(P.nice(s))]), "is-lines")}</div>
        <ol class="cc-strip" aria-label="The page so far">${items.map((x, i) => { const on = i < k || (i === k && open); return `<li class="${on ? "is-in" : ""}">${on ? `<img src="${x.image}" alt="">` : `<span>${i + 1}</span>`}</li>`; }).join("")}</ol></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].line : "What can you see?"));
  }

  window.PeaPresent.start({
    chapter: "Lesson", chapterVi: "Bài",
    big: "The last page", bigVi: "Trang truyện cuối",
    calm: true,
    immersive: true,
    tints: ["rose", "ocean", "coral", "sun", "leaf", "plum"],
    bigTint: "ink",
    teams: [["Team Whiskers", "Đội Râu Mèo"], ["Team Paws", "Đội Chân Mèo"]],
    asks: { 1: ["What’s this?", "Đây là gì?"], 2: ["What are they doing?", "Họ đang làm gì?"], 3: ["What are you doing?", "Bạn đang làm gì?"],
      4: ["What’s this?", "Đây là gì?"], 5: ["What’s this?", "Đây là gì?"], 6: ["What’s he doing?", "Bạn ấy đang làm gì?"] },
    covers: {
      1: { image: art("cover-1"), title: "Billy, wake up! The wedding!", titleVi: "Billy, dậy đi! Đám cưới rồi!", at: "72% 40%" },
      2: { image: art("cover-2"), title: "What are those cats doing?", titleVi: "Mấy bạn mèo đang làm gì thế?", at: "72% 40%" },
      3: { image: art("cover-3"), title: "Quick! Get ready!", titleVi: "Nhanh lên! Chuẩn bị nào!", at: "72% 40%" },
      4: { image: art("cover-4"), title: "Can a flute wake a cat?", titleVi: "Tiếng sáo có đánh thức được mèo không?", at: "72% 40%" },
      5: { image: art("cover-5"), title: "Ping! A new email!", titleVi: "Ting! Có thư mới!", at: "72% 40%" },
      6: { image: art("cover-6"), title: "Who is sleeping in the photo?", titleVi: "Ai đang ngủ trong ảnh vậy?", at: "72% 40%" },
      big: { image: art("cover-big"), title: "Finish the comic!", titleVi: "Vẽ xong trang cuối nào!", at: "72% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { whosaid: ["Who says it?", "Ai nói?"], inking: ["Ink the panel", "Tô mực khung truyện"], song: ["Song", "Bài hát"], chant: ["Chant", "Bài vè"],
        magice: ["Magic e", "Chữ e phép thuật"], reading: ["Reading", "Bài đọc"], helping: ["Him or her?", "Giúp ai?"], listening: ["Listening", "Bài nghe"],
        writing: ["Writing", "Bài viết"], lastpage: ["The last page", "Trang cuối"] },
      words: ["chant", "magice"],
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can say six wedding words.", "Em nói được sáu từ về đám cưới."], ["I can say There are … and The bride is wearing …", "Em nói được There are … và The bride is wearing …"]],
      2: [["I can ask What are you doing?", "Em hỏi được Bạn đang làm gì?"], ["I can say I’m …, He’s …, She’s … and They’re …", "Em trả lời được với I’m, He’s, She’s, They’re."]],
      3: [["I can say how we get ready.", "Em nói được cả nhà chuẩn bị những gì."], ["I can spell making, washing and taking.", "Em viết đúng making, washing, taking."]],
      4: [["I can read June, flute, tube and cube.", "Em đọc được June, flute, tube, cube."]],
      5: [["I can read an email about a wedding.", "Em đọc được thư về một đám cưới."], ["I can say I’m helping him or her.", "Em nói được I’m helping him, her."]],
      6: [["I can hear what people are doing.", "Em nghe được mọi người đang làm gì."], ["I can write about a party.", "Em viết được về một bữa tiệc."]],
    },
    review: {
      title: ["The comic is finished!", "Vẽ xong truyện rồi!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Last page: I can …", "Trang cuối: em làm được …"],
      done: ["The end. Great work, class!", "Hết truyện. Cả lớp giỏi lắm!"],
      doneImage: art("hero"),
    },
    kinds: {
      whosaid(P, ch) { whosaidSlides(P, ch); },
      inking(P, ch) { inkingSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      magice(P, ch) { magiceSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      helping(P, ch) { helpingSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      lastpage(P, ch) { lastpageSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:listen", "story", "whosaid", "structure", "grammar:quick", "missing", "lesson-review"],
      2: ["cover", "intro", "board", "structure", "grammar", "inking", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:act", "song", "chant", "structure", "grammar:table", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "magice", "words:spell", "chant", "structure", "grammar", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "reading", "words-a", "helping", "words-b", "structure", "grammar:quick", "yesno", "flash", "lesson-review"],
      6: ["cover", "intro", "words:zoom", "listening", "structure", "grammar:table", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "lastpage", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "plain", gram: "flip" }, 4: { word: "stack" }, 5: { word: "flip", gram: "flip" }, 6: { word: "plain" } },
    end: "The end. Sweet dreams, Billy!", endVi: "Hết truyện. Ngủ ngon nhé Billy!",
    home: "Cat Comics",
  });
})();
