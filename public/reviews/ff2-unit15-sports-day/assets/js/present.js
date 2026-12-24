/* Hooray Sports Day, Family and Friends 2 Unit 15: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is an event at the sports day; each event runs its own way.
   1 Meet the crowd    the story, then the words in close-up, the rule, one or many built up, odd one out, spin the wheel
   2 Who was there?    the four words on one board, the patterns as a table, yes or no, ask and answer, mystery boxes
   3 The big race      hear the race words, who was first? on the podium, the chant, the steps, put it in order, a flash game
   4 Sound relay       hear the ng words, spell the nk words, ng or nk? in two lanes, quick lines, guess the word
   5 The wooden horse  the horse story first, act the feelings, read "A big race", quick lines, what's missing?
   6 Hooray, Suzy!     act the actions, feelings in close-up, the pattern table, the open day writing, two teams
   Sports day final    the podium again, a line from every event, ng or nk?, spin, mixed questions */
(() => {
  const PLACES = [
    { word: "first", vi: "thứ nhất", name: "Rosy", metal: "gold", img: "assets/img/first.webp" },
    { word: "second", vi: "thứ nhì", name: "Billy", metal: "silver", img: "assets/img/second.webp" },
    { word: "third", vi: "thứ ba", name: "Grace", metal: "bronze", img: "assets/img/third.webp" },
    { word: "fourth", vi: "thứ tư", name: "Tim", metal: "blue", img: "assets/img/fourth.webp" },
  ];
  const PODIUM_ORDER = [1, 0, 2, 3]; /* second, first, third, fourth: the way a podium stands */

  /* who was first? the podium starts empty; each place is asked, then its runner steps up */
  function finish(P, ch) {
    const ask = ch.big ? [2, 0, 3, 1] : [0, 1, 2, 3]; /* the final asks out of order */
    P.add(ch, "check", "Who was first?", ask.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, now = PLACES[ask[k]];
      const up = new Set(ask.slice(0, k + (open ? 1 : 0)));
      return `<article class="pv-slide pv-finish">
        <div class="pv-text">${P.kicker("The finish line", "Vạch đích")}
          <p class="pv-ask">Who was ${now.word}?</p>${P.vi(`Ai về ${now.vi}?`)}
          <p class="pv-finish-answer${open ? " is-said" : ""}">${open ? `${now.name} was ${now.word}.` : "……"}</p></div>
        <ol class="pv-podium">${PODIUM_ORDER.map((i) => {
          const p = PLACES[i], here = up.has(i);
          return `<li class="p-${p.metal}${ask[k] === i ? " is-called" : ""}">
            <span class="pv-runner${here ? "" : " is-empty"}${here && ask[k] === i && ctx.fresh ? " is-new" : ""}">${here ? `<img src="${p.img}" alt=""><b>${p.name}</b>` : "<b>?</b>"}</span>
            <span class="pv-step"><i>${i + 1}</i>${p.word}</span></li>`;
        }).join("")}</ol>
      </article>`;
    }, (f) => { const p = PLACES[ask[Math.floor(f / 2)]]; return f % 2 ? `${p.name} was ${p.word}.` : `Who was ${p.word}?`; });
  }

  /* ng or nk? a runner waits at the start; the class calls the lane, then the word runs into it */
  function lanes(P, ch) {
    const L = ch.L && ch.L.sort ? ch.L : P.CHAPTERS.map((c) => c.L).find((x) => x && x.sort);
    if (!L) return;
    const all = P.shuffle(L.words), list = ch.big ? all.slice(0, 4) : all;
    P.add(ch, "check", "ng or nk?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, now = list[k];
      const done = list.slice(0, k + (open ? 1 : 0));
      return `<article class="pv-slide pv-lanes">
        <div class="pv-lanes-head">${P.kicker(`ng or nk? ${k + 1} / ${list.length}`, "Âm ng hay nk?")}
          <p class="pv-ask">ng or nk?</p>
          <div class="pv-now">${open ? "" : `${P.pic(now.image)}<p class="pv-now-word">${P.esc(now.word)}</p>`}</div></div>
        ${["ng", "nk"].map((tag) => `<div class="pv-lane"><b>${tag}</b><ul>${done.filter((w) => w.tag === tag).map((w) =>
          `<li class="${open && w === now && ctx.fresh ? "is-new" : ""}"><img src="${w.image}" alt=""><span>${P.esc(w.word.slice(0, -2))}<em>${P.esc(w.word.slice(-2))}</em></span></li>`).join("")}</ul></div>`).join("")}
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${w.tag}.` : w.word; });
  }

  /* the chant (Lesson 3) and the open day writing (Lesson 6): one line at a time, three words to choose from */
  function gaps(P, ch) {
    const S = ch.L && (ch.L.song || ch.L.writing);
    if (!S) return;
    const opts = S.lines.map((l) => P.shuffle(l.options));
    const chant = !!ch.L.song;
    P.add(ch, "check", S.title, S.lines.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = S.lines[k];
      const text = P.esc(P.nice(l.line)).replace("___", open ? `<em>${P.esc(l.answer)}</em>` : '<span class="pv-blank"></span>');
      return `<article class="pv-slide pv-gaps">
        <div class="pv-gaps-pic">${P.pic(l.image)}</div>
        <div class="pv-text">${P.kicker(`${S.title} ${k + 1} / ${S.lines.length}`, chant ? "Đọc theo nhịp" : "Hoàn thành bài viết")}
          <p class="pv-gap-line">${text}</p>
          <ul class="pv-gap-opts">${opts[k].map((o) => `<li class="${open ? (o === l.answer ? "is-right" : "is-out") : ""}">${P.esc(o)}</li>`).join("")}</ul></div>
      </article>`;
    }, (f) => { const l = S.lines[Math.floor(f / 2)]; return f % 2 ? l.line.replace("___", l.answer) : ""; });
  }

  /* "A big race": the news is read sentence by sentence, then three questions */
  function news(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    P.add(ch, "story", R.title, R.lines.length, (ctx) => `<article class="pv-slide pv-news">
        <div class="pv-news-pic">${P.pic(R.image)}</div>
        <div class="pv-text">${P.kicker(R.title, R.titleVi)}
          <ol class="pv-news-lines">${R.lines.slice(0, ctx.f + 1).map(([en, v], k) => `<li class="${k === ctx.f ? "is-now" : ""}${k === ctx.f && ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(en))}${k === ctx.f ? P.vi(v) : ""}</li>`).join("")}</ol></div>
      </article>`, (f) => R.lines[f][0]);
    P.add(ch, "check", `${R.title}: questions`, R.check.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [q, a] = R.check[k];
      return `<article class="pv-slide pv-news">
        <div class="pv-news-pic">${P.pic(R.image)}</div>
        <div class="pv-text">${P.kicker(`Read and answer ${k + 1} / ${R.check.length}`, "Đọc và trả lời")}
          <p class="pv-ask">${P.esc(P.nice(q))}</p>
          ${open ? `<p class="pv-news-answer${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(a))}</p>` : ""}</div>
      </article>`;
    }, (f) => R.check[Math.floor(f / 2)][f % 2]);
  }

  window.PeaPresent.start({
    chapter: "Event", chapterVi: "Phần thi",
    big: "Sports day final", bigVi: "Chung kết ngày hội",
    calm: true,
    tints: ["coral", "blue", "gold", "green", "plum", "sky"],
    bigTint: "maroon",
    asks: {
      1: ["Who’s this?", "Đây là ai?"],
      2: ["Who was there?", "Ai đã ở đó?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s in the story?", "Trong truyện có gì?"],
      6: ["What’s Suzy doing? How does Suzy feel?", "Suzy đang làm gì? Cảm thấy thế nào?"],
    },
    teams: [["Red team", "Đội Đỏ"], ["Blue team", "Đội Xanh"]],
    flow: {
      1: ["cover", "story", "words:zoom", "structure", "grammar", "odd", "spin"],
      2: ["cover", "board", "structure", "grammar:table", "yesno", "chat", "mystery"],
      3: ["cover", "words:listen", "finish", "gaps", "structure", "grammar", "order", "flash"],
      4: ["cover", "words-a:listen", "words-b:spell", "lanes", "structure", "grammar:quick", "guess:pick"],
      5: ["cover", "story", "words:act", "news", "structure", "grammar:quick", "missing"],
      6: ["cover", "words-a:act", "words-b:zoom", "structure", "grammar:table", "gaps", "teams"],
      big: ["cover", "finish", "recap", "lanes", "spin", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { gram: "flip" },
      3: { word: "flip", quiz: "stack" },
      4: { word: "stack" },
      5: { word: "flip", story: "stack", quiz: "flip" },
      6: { word: "stack", gram: "flip" },
    },
    kinds: {
      finish(P, ch) { finish(P, ch); },   /* who was first? on the podium */
      lanes(P, ch) { lanes(P, ch); },     /* ng or nk? two relay lanes */
      gaps(P, ch) { gaps(P, ch); },       /* the chant and the open day writing */
      news(P, ch) { news(P, ch); },       /* the reading "A big race" */
    },
    end: "Good job, everyone! You all win a medal.", endVi: "Cả lớp làm tốt lắm! Bạn nào cũng có huy chương.",
    home: "Hooray Sports Day",
  });
})();
