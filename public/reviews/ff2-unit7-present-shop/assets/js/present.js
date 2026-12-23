/* Present Shop, Family and Friends 2 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a gift box on the shop counter; each box opens in its own way.
   1 Special days        the first shop window of the story, the words come out of the blur, the rest of the story, the structure, quick lines, a flash game
   2 What does he like?  the like-o-meter first (smile or frown?), act the sentences out, the structure, the grammar block by block, ask and answer, mystery boxes
   3 Our neighbors       hear each word first, every word on one board, the book's song with a tally on each price tag, the grammar as a pattern table, match, spin
   4 cl, gl, sl          spell the words with gaps, the chant (find the blends, two teams), the structure, the rule, the blending steps, odd one out, guess the word
   5 Make a card for Mom a spotlight peek, close-ups, guess what the text says, read it step by step, check the guesses, put the card in order, quick lines, what’s missing
   6 Presents for Mom    half the presents, listen and pick a present, yes or no, the other half, the grammar, the bank questions, write a gift card, two teams
   Gift basket           every box on one slide, a review each, the like-o-meter, a line from every box, spin, two teams, mixed questions, can-do */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="gs-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="gs-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }

  /* the book's song: a price tag for each word; every time the class hears it, tap its tag */
  function songSlide(P, ch) {
    const S = ch.L.song, heard = S.listenFor.map(() => 0);
    const t = P.tap((i) => { heard[+i] += 1; P.redraw(); });
    P.add(ch, "words", "Song", 1, () => `<article class="pv-slide gs-song">
        <p class="pv-ask">${P.esc(P.nice(S.title))} · Student Book page ${S.page}</p>${P.vi("Nghe bài hát. Mỗi lần nghe thấy một từ thì chạm vào thẻ của từ đó.")}
        <ul class="gs-tags" data-hold>${S.listenFor.map(([w, image], i) => `<li${t(String(i))}><img src="${image}" alt=""><span>${P.esc(w)}</span><b>${heard[i] || ""}</b></li>`).join("")}</ul></article>`,
      () => "Listen to the song.");
  }

  /* the chant: a line a step, then find every cl, gl and sl word, then two teams take turns */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, found = new Set();
    const t = P.tap((key) => { found.add(key); P.redraw(); });
    const blends = (text, i) => P.esc(text).replace(/\b(Clap|clap|clock|gloves|glass|Slippers|slippers|slide)\b/g, (w) => {
      const key = `${i}-${w}`, blend = w.slice(0, 2).toLowerCase();
      return found.has(key) ? `<b class="is-${blend}"><em>${w.slice(0, 2)}</em>${w.slice(2)}</b>` : `<span class="gs-word"${t(key, "Find the sound")}>${w}</span>`;
    });
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, teams = ctx.f === n + 1, line = S.lines[Math.min(ctx.f, n - 1)];
      return `<article class="pv-slide gs-chant">
        ${all ? "" : P.pic(line[2])}
        <div class="pv-text"><p class="pv-ask">${P.esc(all ? (teams ? "Ribbons and Bows, say it in turns!" : "Tap every cl, gl and sl word.") : S.title)}</p>
          ${P.vi(all ? (teams ? "Hai đội thay nhau đọc từng câu." : "Chạm vào mọi từ có âm cl, gl hoặc sl.") : S.titleVi)}
          <ol class="gs-lines" data-hold>${S.lines.map(([en, v], i) => (all || i <= ctx.f ? `<li class="${!all && i === ctx.f ? "is-now" : ""}">${teams ? `<i>${i % 2 ? "Bows" : "Ribbons"}</i>` : ""}<span>${blends(en, i)}</span>${all ? "" : P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : ""));
  }

  /* reading: guess first, then read one step at a time, then check each guess against the text */
  const IDEAS = [["fold", "gấp", "fold", 0], ["a balloon", "bóng bay", "balloon", -1], ["draw", "vẽ", "draw", 1], ["a cake", "bánh kem", "cake", -1], ["color", "tô màu", "color", 2], ["give", "tặng", "give", 4]];
  const guesses = new Set();
  function guessSlide(P, ch) {
    const t = P.tap((i) => { if (guesses.has(i)) guesses.delete(i); else guesses.add(i); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide gs-guess">
        <p class="pv-ask">${P.esc(ch.L.reading.title)}. What will we read? Tap your guesses.</p>${P.vi("Đoán xem bài đọc có gì. Chạm vào tranh em chọn.")}
        <ul class="gs-pick is-pics" data-hold>${IDEAS.map(([en, v, img], i) => `<li class="${guesses.has(String(i)) ? "is-on" : ""}"${t(String(i))}><img src="${art(img)}" alt=""><span>${en}</span></li>`).join("")}</ul></article>`,
      () => "What will we read?");
  }
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide gs-page">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="pv-ask">Step ${i + 1} of ${R.paras.length}. What do we do?</p>${P.vi("Ở bước này mình làm gì?")}
          <p class="gs-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide gs-readall"><p class="pv-ask">${P.esc(R.title)}</p>
        <ol class="gs-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }
  function checkTextSlide(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "check", "Check your guesses", IDEAS.length + 1, (ctx) => `<article class="pv-slide gs-checktext"><p class="pv-ask">Were you right? Find it in the text.</p>${P.vi("Em đoán đúng không? Tìm câu trong bài.")}
        <ul class="gs-proof">${IDEAS.map(([en, , img, at], i) => `<li class="${i < ctx.f ? (at < 0 ? "is-no" : "is-yes") : ""}"><img src="${art(img)}" alt=""><b>${en}</b>
          <span>${i < ctx.f ? (at < 0 ? "Not in the text." : P.esc(P.nice(R.paras[at].en))) : "?"}</span></li>`).join("")}</ul></article>`,
      (f) => { const it = IDEAS[f - 1]; return !it ? "" : it[3] < 0 ? `${it[0]}. Not in the text.` : R.paras[it[3]].en; });
  }

  /* after reading: tap the five step pictures in the right order */
  function cardOrderSlide(P, ch) {
    const paras = ch.L.reading.paras, mixed = [3, 0, 4, 1, 2];
    let done = 0, miss = -1;
    const t = P.tap((i) => { if (+i === done) { done += 1; miss = -1; } else miss = +i; P.redraw(); });
    P.add(ch, "check", "Make the card in order", 2, (ctx) => {
      const count = ctx.f ? paras.length : done;
      return `<article class="pv-slide gs-order"><p class="pv-ask">Make the card. Tap the pictures in order.</p>${P.vi("Chạm vào tranh theo đúng thứ tự làm thiệp.")}
        <ul class="gs-pick is-pics" data-hold>${mixed.map((i) => `<li class="${i < count ? "is-right" : miss === i ? "is-miss" : ""}"${i < count ? "" : t(String(i))}><img src="${paras[i].image}" alt=""><span>${i < count ? i + 1 : "?"}</span></li>`).join("")}</ul>
        ${count === paras.length ? `<p class="gs-para">First, fold. Then, draw. Next, color. Then, write. Last, give!</p>` : ""}</article>`;
    }, (f) => (f ? paras.map((p) => p.en).join(" ") : ""));
  }

  /* listening: hear what the person likes, then pick their present before any words are shown */
  function listeningSlides(P, ch) {
    const list = ch.L.listen;
    const pick = choosing(P, (k) => list[k].gift);
    const said = (l) => `I’m thinking about ${l.who === "Billy" || l.who === "Dad" ? l.who : "Grandma"}. ${l.he} likes ${l.likes}. ${l.he} doesn’t like ${l.not}.`;
    P.add(ch, "check", "Listen and pick a present", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = list[k];
      const gifts = list.map((x) => [x.gift, `<img src="${x.giftImage}" alt=""><span>${P.esc(x.gift)}</span>`]);
      return `<article class="pv-slide gs-listen">
        ${P.pic(l.image)}
        <div class="pv-text"><p class="pv-ask">Listen. Which present is for ${P.esc(l.who)}?</p>${P.vi("Nghe rồi chọn quà. Bấm S để nghe lại.")}
          ${pick(k, open, [...gifts.slice(k), ...gifts.slice(0, k)].reverse(), "is-things")}
          ${open ? `<p class="gs-para${ctx.fresh ? " is-new" : ""}">${P.esc(l.he)} likes ${P.esc(l.likes)}. ${P.esc(l.he)} doesn’t like ${P.esc(l.not)}.</p>${P.vi(`${l.vi} thích ${l.likesVi}, không thích ${l.notVi}.`)}` : ""}</div></article>`;
    }, (f) => said(list[Math.floor(f / 2)]));
  }

  /* writing: build a gift card together, then write it with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing;
    const rows = [["My mom likes ", ".", W.likes], ["She doesn’t like ", ".", W.notLikes], ["Let’s buy ", " for her.", W.gift]];
    const at = rows.map(() => 0);
    const t = P.tap((v) => { const [i, j] = v.split("|").map(Number); at[i] = j; P.redraw(); });
    const said = () => rows.map(([a, b, list], i) => a + list[at[i]] + b).join(" ");
    P.add(ch, "check", "Write a gift card", 2, (ctx) => `<article class="pv-slide gs-writing"><p class="pv-ask">${ctx.f ? "Now write your card!" : "Tap the words. Read the card."}</p>${P.vi(ctx.f ? "Bây giờ em viết thiệp của mình vào vở." : "Chạm để chọn từ rồi đọc to.")}
        <ol class="gs-card" data-hold>${rows.map(([a, b, list], i) => `<li><p>${a}${ctx.f ? '<i class="gs-blank"></i>' : `<b>${P.esc(list[at[i]])}</b>`}${b}</p>
          ${ctx.f ? "" : `<ul class="gs-pick is-small">${list.map((o, j) => `<li class="${at[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* the unit's own slide: a person and a treat; the class says likes or doesn't like before the face shows */
  function likemeter(P, ch) {
    const D = P.K.data, people = D.people || [], treats = D.treats || [];
    if (!people.length || !treats.length) return;
    /* a fixed set of who likes what, so a class sees the same show each time */
    const all = [];
    people.forEach((p, i) => treats.forEach((t, j) => all.push({ p, t, yes: (i + j) % 2 === 0 })));
    const list = ch.big ? all.filter((_, k) => k % 3 === 0).slice(0, 3) : all.filter((_, k) => k % 2 === 0).slice(0, 4);
    const say = (r) => (r.yes ? `${r.p.he} likes ${r.t.word}.` : `${r.p.he} doesn’t like ${r.t.word}.`);
    const sayVi = (r) => (r.yes ? `${r.p.viHe} thích ${r.t.vi}.` : `${r.p.viHe} không thích ${r.t.vi}.`);
    P.add(ch, "check", "Like-o-meter", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-likes">
        <div class="pv-likes-pair">${P.pic(r.p.image)}<span class="pv-likes-plus" aria-hidden="true">+</span>${P.pic(r.t.image)}</div>
        <div class="pv-likes-meter${open ? (r.yes ? " is-happy" : " is-sad") : ""}${open && ctx.fresh ? " is-new" : ""}" aria-hidden="true">${open ? (r.yes ? "☺" : "☹") : "?"}</div>
        <div class="pv-text"><p class="pv-ask">${P.esc(`Does ${r.p.him} like ${r.t.word}?`)}</p>${P.vi(`${r.p.viHe} có thích ${r.t.vi} không?`)}
          ${open ? `<p class="pv-likes-line">${P.esc(P.nice(say(r)))}</p>${P.vi(sayVi(r))}` : `<p class="pv-likes-hint">${P.esc("Smile or frown? Say it!")}</p>${P.vi("Cười hay buồn? Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 === 0 ? `Does ${r.p.him} like ${r.t.word}?` : say(r); });
  }

  window.PeaPresent.start({
    chapter: "Box", chapterVi: "Hộp quà",
    big: "Gift basket", bigVi: "Giỏ quà của bà",
    tints: ["plum", "berry", "mint", "sky", "gold", "rose"],
    bigTint: "deep",
    calm: true,
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What does he like?", "Ông ấy thích gì?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s this? Which sound?", "Đây là gì? Âm đầu là gì?"],
      5: ["What do you do?", "Em làm gì?"],
      6: ["Which present?", "Món quà nào?"],
    },
    teams: [["Ribbons", "Đội Ruy băng"], ["Bows", "Đội Nơ"]],
    immersive: true,
    covers: {
      1: { image: art("cover-1"), title: "Tomorrow is a big day!", titleVi: "Ngày mai có chuyện vui!", at: "60% 40%" },
      2: { image: art("cover-2"), title: "Cake or candy, Grandpa?", titleVi: "Ông chọn bánh hay kẹo?", at: "60% 40%" },
      3: { image: art("cover-3"), title: "Who’s at the door?", titleVi: "Ai ở ngoài cửa thế?", at: "60% 40%" },
      4: { image: art("cover-4"), title: "Tick-tock! What’s in the box?", titleVi: "Tích tắc! Trong hộp có gì?", at: "60% 40%" },
      5: { image: art("cover-5"), title: "Quick, before Mom comes!", titleVi: "Nhanh lên, mẹ sắp về!", at: "60% 40%" },
      6: { image: art("cover-6"), title: "What will Mom say?", titleVi: "Mẹ sẽ nói gì đây?", at: "60% 40%" },
      big: { image: art("cover-big"), title: "Surprise, Grandma!", titleVi: "Bất ngờ chưa, bà ơi!", at: "60% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { likemeter: ["Smile or frown?", "Cười hay buồn?"], song: ["The song", "Bài hát"], chant: ["The chant", "Bài vè"], guesstext: ["Guess first", "Đoán trước"],
        reading: ["Make a card", "Bài đọc"], checktext: ["Check your guesses", "Kiểm tra dự đoán"], cardorder: ["Put it in order", "Xếp thứ tự"],
        listening: ["Listen and pick", "Nghe và chọn"], writing: ["Write a gift card", "Viết thiệp"] },
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can name six birthday things.", "Em gọi tên được sáu món cho sinh nhật."], ["I can say Let’s buy presents!", "Em nói được Let’s buy presents!"]],
      2: [["I can say He likes … and She doesn’t like …", "Em nói được He likes và She doesn’t like."], ["I can ask What does he like?", "Em hỏi được What does he like?"]],
      3: [["I can sing about our neighbors.", "Em hát được bài về hàng xóm."], ["I can say Let’s buy … for …", "Em nói được Let’s buy … for …"]],
      4: [["I can say cl, gl and sl.", "Em đọc được âm cl, gl, sl."], ["I can say the chant.", "Em đọc được bài vè."]],
      5: [["I can read how to make a card.", "Em đọc được cách làm thiệp."], ["I can say First, Then, Next and Last.", "Em nói được First, Then, Next, Last."]],
      6: [["I can ask Does she like …? and answer.", "Em hỏi và trả lời được Does she like …?"], ["I can write about a present.", "Em viết được về một món quà."]],
    },
    review: {
      title: ["Every box is open!", "Hộp quà nào cũng mở rồi!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Ribbons for me: I can …", "Em làm được …"],
      done: ["A ribbon for every shopper!", "Mỗi bạn một chiếc nơ!"],
      doneImage: art("story-5"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "likemeter", "words:act", "structure", "grammar", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "board", "song", "structure", "grammar:table", "match", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar-intro", "grammar-steps", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:zoom", "guesstext", "reading", "checktext", "cardorder", "structure", "grammar:quick", "order", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:zoom", "listening", "yesno", "words-b:reveal", "structure", "grammar", "checks", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "likemeter", "recap", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "stack" },
    },
    kinds: {
      likemeter(P, ch) { likemeter(P, ch); },   /* a person and a treat: likes or doesn't like? */
      song(P, ch) { songSlide(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      guesstext(P, ch) { guessSlide(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      checktext(P, ch) { checkTextSlide(P, ch); },
      cardorder(P, ch) { cardOrderSlide(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
    },
    end: "The basket is full. Happy birthday, Grandma!", endVi: "Giỏ quà đầy rồi. Chúc mừng sinh nhật bà!",
    home: "Present Shop",
  });
})();
