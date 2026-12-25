/* Compass Quest, Family and Friends 6 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one point of Fin's brass compass, and each point
   opens its own way:
   1 The Explorers’ Game   the first story panel, the words out of the mist, the rest of the story, the structure,
                           quick lines, yes or no, mystery boxes
   2 Exploring words       spell half the words, WHICH WAY? (the unit's own slide: where is it from the camp?), the rest
                           in close-up, the treasure game text line by line, the structure, a pattern table, match, spin
   3 People who, things which  hear each word first, the structure, the sentences block by block, put it in order,
                           two teams
   4 Grandfather’s diary   every word on one board, Ben's email line by line, the structure, a pattern table,
                           odd one out, guess the word
   5 Famous shipwrecks     half the words out of the mist, THE READING (guess first, the entry part by part, the whole
                           entry, which ship is it?, your own line), hear the rest, the structure, quick lines, point to
                           it, a flash game
   6 Shipwreck words       a spotlight peek, spell the words, Sam's postcard, which way?, the structure, block by block,
                           say it from the Vietnamese, what's missing
   7 A walk in the forest  close-ups, THE WRITING (three pictures, notes, then sentences, then your own story), the
                           structure, the rule, its steps, the bank's questions, a spotlight peek
   8 Could you help me?    act half the words, Ben and Megan line by line, the rest out of the mist, the structure,
                           ask and answer, quick lines, mystery boxes
   The treasure            every point on one map, one review slide per point, which way?, spin, mixed questions,
                           two teams, then the can-do list and the chest opens
   Every point opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and
   every picture-led slide shows its picture full height beside the words (immersive). The teacher's tap decides in
   every game: a tapped direction or ship is the class's answer, a wrong one goes grey, and Next still plays in order. */
(() => {
  const U = window.PEA_UNIT;
  const L = (id) => U.lessons.find((x) => String(x.id) === String(id));
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs, en = "Hear it", v = "Nghe") => `<span class="cq-hear"${attrs}>${EAR}<span>${en} <span lang="vi">${v}</span></span></span>`;
  const task = (P, en, viText) => `<p class="cq-task">${P.esc(en)}</p>${P.vi(viText)}`;

  /* ---------- the unit's own slide: which way? A picture sits on Fin's map north, east, south or west of the camp ---------- */
  const DIRS = { north: ["North", "Bắc", "N"], east: ["East", "Đông", "E"], south: ["South", "Nam", "S"], west: ["West", "Tây", "W"] };
  const ROTATE = ["north", "east", "south", "west"];
  function whichWay(P, ch) {
    const seen = new Set();
    const pool = P.wordsOf(ch).filter((w) => !["north", "south", "east", "west"].includes(P.nice(w.word)) && !seen.has(w.image) && seen.add(w.image));
    const list = P.shuffle(pool).slice(0, 4).map((w, k) => ({ w, dir: ROTATE[(k * 3 + (ch.big ? 1 : 0)) % 4] }));
    if (list.length < 2) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === list[k].dir) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which way?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, { w, dir } = list[k], miss = M.of(k), name = P.nice(w.word);
      const btn = (d) => `<li class="cq-dir d-${d}${open ? (d === dir ? " is-right" : " is-dim") : miss.has(d) ? " is-miss" : ""}"${open || miss.has(d) ? "" : t(d, DIRS[d][0])}><b>${DIRS[d][2]}</b><span>${DIRS[d][0]}</span><span lang="vi">${DIRS[d][1]}</span></li>`;
      return `<article class="pv-slide pv-way">
        <div class="cq-map" aria-hidden="true">
          <span class="cq-camp"><svg viewBox="0 0 40 34"><path d="M4 31 20 4l16 27z"/><path d="M20 4v27M14 31l6-9 6 9"/></svg>camp</span>
          <figure class="cq-thing at-${dir}"><img src="${P.esc(w.image)}" alt=""></figure>
          <span class="cq-ink n">N</span><span class="cq-ink e">E</span><span class="cq-ink s">S</span><span class="cq-ink w">W</span>
        </div>
        <div class="cq-way-side">
          <p class="cq-way-word">${P.esc(P.cap(name))}</p>
          <p class="cq-ask">Which way is it from the camp?</p>${P.vi("Nó ở hướng nào so với khu cắm trại?")}
          <ul class="cq-dirs" data-hold>${ROTATE.map(btn).join("")}</ul>
          ${open ? `<p class="cq-proof">Go ${DIRS[dir][0].toLowerCase()} to find ${P.esc(name)}!</p>${P.vi(`Đi về hướng ${DIRS[dir][1].toLowerCase()} để tìm ${w.vi || name}!`)}`
            : task(P, miss.size ? "Not that way. Look at the map again!" : "Tap the way to go.", miss.size ? "Chưa đúng hướng. Nhìn lại bản đồ nhé!" : "Chạm vào hướng cần đi.")}
        </div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `Go ${r.dir} to find ${r.w.word}!` : `${r.w.word}. Which way is it from the camp?`; });
  }

  /* ---------- a short text from the lesson (the treasure game, Ben's email, Sam's postcard), one line at a time ---------- */
  function lineByLine(P, ch, T, label, labelVi) {
    if (!T) return;
    const hear = P.tap(() => say(T.lines[Math.min(step(), T.lines.length - 1)][0]));
    P.add(ch, "story", label, T.lines.length, (ctx) => `<article class="pv-slide pv-note">
        ${P.pic(T.image)}
        <div class="pv-text"><p class="cq-note-title">${P.esc(P.nice(T.title))}</p>${T.from ? `<p class="cq-note-from">From ${P.esc(T.from)} to ${P.esc(T.to)}</p>` : ""}
          <div class="cq-paper">${T.lines.slice(0, ctx.f + 1).map(([en], i) => `<p class="${i === ctx.f ? "is-now" : "is-old"}">${P.esc(P.nice(en))}</p>`).join("")}</div>
          ${P.vi(T.lines[ctx.f][1])}${hearBtn(hear(0))}</div>
      </article>`, (f) => T.lines[f][0]);
  }

  /* ---------- Point 5, the reading: guess first, the entry part by part, the whole entry, which ship?, your own line ---------- */
  function shipwrecks(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    let guess = -1;
    const g = P.tap((k) => { guess = Number(k) === guess ? -1 : Number(k); P.redraw(); });
    P.add(ch, "story", "Before we read", 1, () => `<article class="pv-slide pv-guess-first">
        <div class="cq-head"><p class="pv-call">${P.esc(R.title)}: what will the divers find?</p>${P.vi(`${R.titleVi}: các thợ lặn sẽ tìm thấy gì? Chạm vào điều cả lớp đoán.`)}</div>
        <ul class="cq-cards" data-hold>${R.ideas.map(([en, image], k) => `<li class="${guess === k ? "is-on" : ""}"${g(k, en)}><img src="${P.esc(image)}" alt=""><b>${P.esc(P.nice(en))}</b></li>`).join("")}</ul>
      </article>`, () => `${R.title}. What will the divers find?`);
    R.parts.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="cq-part">${k + 1} / ${R.parts.length} · ${P.esc(p.name)} <span lang="vi">${P.esc(p.nameVi)}</span></p>
            <p class="cq-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}${hearBtn(hear(0))}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.parts.map((p) => p.en).join(" "), hearAll = P.tap(() => say(all));
    P.add(ch, "story", "The whole entry", 1, () => `<article class="pv-slide pv-entry">
        <div class="cq-entry"><p class="cq-entry-title">${P.esc(P.nice(R.title))}</p>
          <div class="cq-entry-cols">${R.parts.map((p) => `<section><h3>${P.esc(p.name)}</h3><p>${P.esc(P.nice(p.en))}</p></section>`).join("")}</div>
          ${hearBtn(hearAll(0), "Hear it all", "Nghe cả bài")}</div>
      </article>`, () => R.title);
    const SHIPS = [["The Atocha", "Tàu Atocha", "assets/img/atocha.webp"], ["The Titanic", "Tàu Titanic", "assets/img/titanic.webp"]];
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === R.who[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which ship?", R.who.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, q = R.who[k], miss = M.of(k);
      return `<article class="pv-slide pv-ship">
        <div class="cq-head"><p class="pv-call">${P.esc(P.nice(q.line))}</p>${P.vi(q.vi)}</div>
        <ul class="cq-ships" data-hold>${SHIPS.map(([en, v, image]) => `<li class="${open ? (en === q.answer ? "is-right" : "is-dim") : miss.has(en) ? "is-miss" : ""}"${open || miss.has(en) ? "" : t(en, en)}><img src="${image}" alt=""><b>${en}</b><span lang="vi">${v}</span></li>`).join("")}</ul>
        ${open ? `<p class="cq-proof">“${P.esc(P.nice(q.proof))}”</p>` : task(P, miss.size ? "Read the entry again. Try again!" : "Which ship is it?", miss.size ? "Đọc lại bài rồi thử lại nhé!" : "Đó là con tàu nào?")}
      </article>`;
    }, (f) => { const q = R.who[Math.floor(f / 2)]; return f % 2 ? q.proof : `${q.line} Which ship is it?`; });
    P.add(ch, "check", "Your turn", 1, () => `<article class="pv-slide pv-myline">
        ${P.pic(R.image)}
        <div class="pv-text"><p class="pv-call">${P.esc(R.topic)}</p>${P.vi(R.topicVi)}
          <div class="cq-paper"><p>I’d like to find <i>__________</i> because <i>__________</i>.</p></div>
          ${task(P, "Hands up for the Atocha or the Titanic. Then say your line.", "Giơ tay chọn tàu Atocha hay Titanic. Rồi nói câu của em.")}</div>
      </article>`, () => R.topic);
  }

  /* ---------- Point 7, the writing: three pictures, then notes, then sentences, then the class's own story ---------- */
  function forestWalk(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    P.add(ch, "story", "Three pictures", 1, () => `<article class="pv-slide pv-three">
        <div class="cq-head"><p class="pv-call">${P.esc(W.title)}: what happens?</p>${P.vi(`${W.titleVi}: chuyện gì xảy ra?`)}</div>
        <ol class="cq-strip">${W.pictures.map((p, k) => `<li><img src="${P.esc(p.image)}" alt=""><b>${k + 1}</b></li>`).join("")}</ol>
      </article>`, () => `${W.title}. What happens?`);
    W.pictures.forEach((p, k) => {
      const hear = P.tap(() => say(p.line));
      P.add(ch, "story", `Picture ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-wnote">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="cq-part">Picture ${k + 1} / ${W.pictures.length}</p>
            <ul class="cq-notes">${p.note.split(" · ").map((n) => `<li>${P.esc(P.nice(n))}</li>`).join("")}</ul>
            ${ctx.f ? `<p class="cq-para">${P.esc(P.nice(p.line))}</p>${P.vi(p.lineVi)}${hearBtn(hear(0))}` : task(P, "Make a sentence from the notes.", "Đặt một câu từ các ghi chú.")}</div>
        </article>`, (f) => (f ? p.line : p.note.replace(/ · /g, ", ")));
    });
    const words = new Set();
    const t = P.tap((w) => { if (words.has(w)) words.delete(w); else words.add(w); P.redraw(); });
    P.add(ch, "check", "Write your story", 2, (ctx) => `<article class="pv-slide pv-mystory">
        <div class="cq-head"><p class="pv-call">${ctx.f ? "Now write your story. 20 words or more." : "Useful words: tap the ones you will use."}</p>
          ${P.vi(ctx.f ? "Bây giờ em viết câu chuyện của mình. Từ 20 từ trở lên." : "Từ hữu ích: chạm vào những từ em sẽ dùng.")}</div>
        <ul class="cq-useful" data-hold>${W.useful.map((w) => `<li class="${words.has(w) ? "is-on" : ""}"${t(w, w)}>${P.esc(w)}</li>`).join("")}</ul>
        ${ctx.f ? `<div class="cq-paper is-frame"><p>On Saturday, <i>…</i></p><p>First, <i>…</i></p><p>Then, <i>…</i></p><p>At last, <i>…</i></p></div>` : ""}
      </article>`, (f) => (f ? "Now write your story." : "Useful words."));
  }

  /* ---------- Point 8, Ben and Megan: each request, then the answer ---------- */
  function benMegan(P, ch) {
    const D = ch.L && ch.L.dialogues;
    if (!D) return;
    D.scenes.forEach((s, k) => {
      const hear = P.tap(() => say(s.lines.slice(0, step() + 1).map((l) => l[1]).join(" ")));
      P.add(ch, "story", `Ben and Megan ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-talkpair">
          ${P.pic(s.image)}
          <div class="pv-text"><p class="cq-part">${P.esc(D.title)} ${k + 1} / ${D.scenes.length}</p>
            <ul class="cq-bubbles">${s.lines.slice(0, ctx.f + 1).map(([who, en, v]) => `<li class="${D.right.includes(who) ? "is-right" : ""}"><b>${P.esc(who)}</b><span>${P.esc(P.nice(en))}</span><span lang="vi">${P.esc(v)}</span></li>`).join("")}</ul>
            ${ctx.f ? "" : task(P, "Yes or no? What will Megan say?", "Đồng ý hay không? Megan sẽ nói gì?")}${hearBtn(hear(0))}</div>
        </article>`, (f) => s.lines[f][1]);
    });
  }

  window.PeaPresent.start({
    chapter: "Point", chapterVi: "Hướng",
    big: "The treasure", bigVi: "Kho báu",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"],
    bigTint: "big",
    asks: {
      1: ["What can the explorers see?", "Các nhà thám hiểm nhìn thấy gì?"],
      2: ["What does an explorer need?", "Nhà thám hiểm cần gì?"],
      3: ["Who or what is it?", "Đó là ai hay cái gì?"],
      4: ["What is in Grandfather’s diary?", "Trong nhật ký của ông có gì?"],
      5: ["What’s the word?", "Từ này là gì?"],
      6: ["What happened to the ship?", "Chuyện gì đã xảy ra với con tàu?"],
      7: ["What can you see in the forest?", "Em thấy gì trong rừng?"],
      8: ["What does Ben ask?", "Ben xin điều gì?"],
    },
    teams: [["North Team", "Đội Hướng Bắc"], ["South Team", "Đội Hướng Nam"]],
    covers: {
      1: { image: "assets/img/story-4.webp", title: "A storm! Where can we go?", titleVi: "Có bão rồi! Mình trú ở đâu đây?", at: "50% 40%" },
      2: { image: "assets/img/treasure-game.webp", title: "Which way to the treasure?", titleVi: "Kho báu ở hướng nào?", at: "50% 45%" },
      3: { image: "assets/img/climber.webp", title: "Who climbs the highest mountain?", titleVi: "Ai leo lên ngọn núi cao nhất?", at: "50% 40%" },
      4: { image: "assets/img/tree-house.webp", title: "A house in a giant tree?!", titleVi: "Một ngôi nhà trên cây khổng lồ?!", at: "50% 45%" },
      5: { image: "assets/img/diver-atocha.webp", title: "Gold at the bottom of the sea!", titleVi: "Vàng dưới đáy biển sâu!", at: "50% 45%" },
      6: { image: "assets/img/iceberg.webp", title: "Look out! An iceberg!", titleVi: "Coi chừng! Băng trôi kìa!", at: "50% 45%" },
      7: { image: "assets/img/writing-3.webp", title: "What’s inside the cave?", titleVi: "Trong hang có gì nhỉ?", at: "50% 45%" },
      8: { image: "assets/img/ft-3.webp", title: "Brr! Can I borrow your scarf?", titleVi: "Lạnh quá! Cho mình mượn khăn nhé?", at: "50% 40%" },
      big: { image: "assets/img/treasure-map.webp", title: "Ten flags to the treasure!", titleVi: "Mười lá cờ dẫn tới kho báu!", at: "50% 50%" },
    },
    intro: { title: ["Today’s point on the compass", "Hôm nay mình đi hướng nào"],
      names: { way: ["Which way?", "Hướng nào?"] },
      book: { shipwrecks: "reading", forest: "writing" } },
    goals: {
      1: [["I can tell the story of the explorers’ game.", "Em kể được câu chuyện trò chơi nhà thám hiểm."], ["I can say I thought … and It looks like …", "Em nói được I thought … và It looks like …"]],
      2: [["I can name eight words for exploring and the four directions.", "Em gọi tên được tám từ về thám hiểm và bốn hướng."], ["I can make jobs with -er and -ist: explorer, tourist.", "Em tạo được từ chỉ nghề với -er và -ist: explorer, tourist."]],
      3: [["I can say people who … and things which …", "Em nói được people who … và things which …"], ["I can say where something is from a place.", "Em nói được nơi chốn với where."]],
      4: [["I can use that for people and things.", "Em dùng được that cho người và vật."], ["I can read Ben’s email about explorers.", "Em đọc được email của Ben về các nhà thám hiểm."]],
      5: [["I can read about the Atocha and the Titanic.", "Em đọc được bài về tàu Atocha và Titanic."], ["I can say which ship and why.", "Em nói được con tàu nào và vì sao."]],
      6: [["I can name eight shipwreck words.", "Em gọi tên được tám từ về tàu đắm."], ["I can read Sam’s postcard.", "Em đọc được bưu thiếp của Sam."]],
      7: [["I can write a story from three pictures.", "Em viết được câu chuyện từ ba bức tranh."], ["I can use First, Then and At last.", "Em dùng được First, Then và At last."]],
      8: [["I can ask Could you …? Is it OK if I …? Do you mind if I …?", "Em hỏi được Could you …? Is it OK if I …? Do you mind if I …?"], ["I can say yes or no politely.", "Em trả lời đồng ý hoặc từ chối một cách lịch sự."]],
    },
    review: {
      title: ["The explorer’s log: what we learned", "Nhật ký nhà thám hiểm: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Explorer’s badge: I can …", "Huy hiệu nhà thám hiểm: em làm được …"],
      done: ["We found the treasure!", "Chúng mình tìm thấy kho báu rồi!"],
      doneImage: "assets/img/treasure.webp",
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "structure", "grammar:quick", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:spell", "way", "words-b:zoom", "game-text", "structure", "grammar:table", "match", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar", "order", "teams", "lesson-review"],
      4: ["cover", "intro", "board", "email", "structure", "grammar:table", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "words-a:reveal", "shipwrecks", "words-b:listen", "structure", "grammar:quick", "find", "flash", "lesson-review"],
      6: ["cover", "intro", "peek", "words:spell", "postcard", "way", "structure", "grammar", "recall", "missing", "lesson-review"],
      7: ["cover", "intro", "words:zoom", "forest", "structure", "grammar-intro", "grammar-steps", "checks", "peek-a", "lesson-review"],
      8: ["cover", "intro", "words-a:act", "talk", "words-b:reveal", "structure", "chat", "grammar:quick", "mystery", "lesson-review"],
      big: ["cover", "review-map", "review", "way", "spin", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { gram: "stack" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", gram: "stack" },
      7: { word: "flip", gram: "flip" },
      8: { word: "stack", story: "flip" },
    },
    kinds: {
      way(P, ch) { whichWay(P, ch); },   /* the unit's own slide: which way is it from the camp? N, E, S or W */
      "game-text"(P, ch) { lineByLine(P, ch, ch.L && ch.L.treasure, "The treasure game", "Trò chơi tìm kho báu"); },
      email(P, ch) { lineByLine(P, ch, ch.L && ch.L.email, "Ben’s email", "Email của Ben"); },
      postcard(P, ch) { lineByLine(P, ch, ch.L && ch.L.postcard, "Sam’s postcard", "Bưu thiếp của Sam"); },
      shipwrecks(P, ch) { shipwrecks(P, ch); },
      forest(P, ch) { forestWalk(P, ch); },
      talk(P, ch) { benMegan(P, ch); },
    },
    end: "We found the treasure. Great exploring, everyone!", endVi: "Chúng mình tìm được kho báu rồi. Các nhà thám hiểm giỏi lắm!",
    home: "Compass Quest",
    rate: 0.8,
  });
})();
