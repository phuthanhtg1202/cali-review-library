/* Tree House Workshop, Family and Friends 5 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a job in Libby's workshop, and each job runs its own way.
   1–2 The tool box        half the tools in close-up, what do we use?, the rest spelled, the structure, quick lines, match, mystery boxes
   3 Have you ever …?      the rule first, act the experiences out, the structure, built block by block, yes or no, ask and answer, spin
   4 Since and for         hear each time phrase first, the structure, since or for as a pattern table, odd one out, put it in order, flash
   5 My tree house         the poem first, its words out of the blueprint blur, the structure, quick lines, say it in English, guess the word
   6 Have you ever made …? everything on one bench, ask and answer, the structure, built block by block, point to it, what’s missing
   7 Our kite              the words plain, the structure, the rule, the steps, the questions, a spotlight peek
   Build it!               what do we use?, one line from every lesson, two teams, mixed questions */
(() => {
  /* the unit's own slide: a job on the workbench and three tools; which tool do we use? */
  const SPANNER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>';
  function toolfor(P, ch) {
    const pool = (ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch)).filter((w) => w.use);
    if (pool.length < 3) return;
    const list = P.shuffle(pool).slice(0, ch.big ? 3 : 4);
    const rounds = list.map((w) => ({ w, opts: P.shuffle([w, ...P.shuffle(pool.filter((o) => o !== w)).slice(0, 2)]) }));
    P.add(ch, "check", "What do we use?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-toolfor">
        <div class="pv-text">${P.kicker(`Job ${k + 1} / ${rounds.length}`, "Việc này dùng dụng cụ gì?")}
          <p class="pv-ask">${SPANNER}What do we use ${P.esc(r.w.use)}?</p>${P.vi(`Chúng ta dùng gì ${r.w.useVi || ""}?`)}</div>
        <ul class="pv-tool-opts">${r.opts.map((o) => `<li class="${open ? (o === r.w ? "is-right" : "is-out") : ""}">${P.pic(o.image)}<b>${open || o !== r.w ? P.esc(P.nice(o.word)) : "?"}</b></li>`).join("")}</ul>
        ${open ? `<p class="pv-verdict is-yes">We use ${P.esc(P.nice(r.w.word))} ${P.esc(r.w.use)}.</p>` : ""}
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? `We use ${r.w.word} ${r.w.use}.` : `What do we use ${r.w.use}?`; });
  }

  window.PeaPresent.start({
    calm: true,
    chapter: "Lesson", chapterVi: "Bài",
    big: "Build it!", bigVi: "Xây nhà trên cây",
    tints: ["sawdust", "blueprint", "barn", "pine", "sky", "oak"],
    bigTint: "walnut",
    asks: {
      1: ["What do we use it for?", "Dụng cụ này dùng để làm gì?"],
      3: ["Have you ever …?", "Em đã bao giờ … chưa?"],
      4: ["Since or for?", "Since hay for?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["Have you ever made it?", "Em đã bao giờ làm cái này chưa?"],
      7: ["What did they do?", "Các bạn đã làm gì?"],
    },
    teams: [["Hammers", "Đội Búa"], ["Saws", "Đội Cưa"]],
    flow: {
      1: ["cover", "words-a:zoom", "toolfor", "words-b:spell", "structure", "grammar:quick", "match", "mystery"],
      3: ["cover", "grammar-intro", "words:act", "structure", "grammar", "yesno", "chat", "spin"],
      4: ["cover", "words:listen", "structure", "grammar:table", "odd", "order", "flash"],
      5: ["cover", "story", "words:reveal", "structure", "grammar:quick", "recall", "guess"],
      6: ["cover", "board", "chat", "structure", "grammar", "find", "missing"],
      7: ["cover", "words", "structure", "grammar-intro", "grammar-steps", "checks", "peek"],
      big: ["cover", "toolfor", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "stack" },
      3: { word: "flip", gram: "flip" },
      4: { word: "stack", quiz: "flip" },
      5: { story: "flip", word: "flip" },
      6: { gram: "stack", quiz: "stack" },
      7: { word: "flip", gram: "flip" },
    },
    kinds: {
      toolfor(P, ch) { toolfor(P, ch); },   /* a job and three tools: which one do we use? */
    },
    end: "The tree house is finished. Great building, everyone!", endVi: "Ngôi nhà trên cây đã xong. Cả lớp xây giỏi lắm!",
    home: "Tree House Workshop",
  });
})();
