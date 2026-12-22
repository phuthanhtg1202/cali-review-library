/* Dino Bike Park, Family and Friends 2 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a stop on the bike path, and each stop runs in its own order.
   1 Out to play         the story first, then the activity words from blurred, quick lines, ask and answer, what’s missing
   2 Can he? Can she?    hear the sentences, who can do it (chart), grammar step by step, ask and answer, put it in order
   3 Where is Teddy?     the place words, grammar step by step, the hide-and-seek chant, ask and answer, mystery boxes
   4 Middle sounds       all ten words on one board, spell them, choose the middle letter, a flash game, guess the word
   5 The toy shop        toy words, the four toy cards, check the facts, patterns, match, two teams
   6 Find it!            act the words, grammar step by step, a or an, put it in order, spin the wheel
   7 Sports corner       close-ups, quick lines, odd one out, yes or no, flash
   Bike ride             a line from every stop, spin, two teams, mixed questions */
(() => {
  const head = (P, en, vi) => `<div class="pv-park-head">${P.kicker(en, vi)}</div>`;

  /* who can do it / check the facts: the lesson's chart, one box opened per step, row by row */
  function chart(P, ch) {
    const T = ch.L.chart;
    if (!T) return;
    T.rows.forEach(([q, qv, cells, says], r) => {
      P.add(ch, "check", T.title, cells.length + 1, (ctx) => `<article class="pv-slide pv-table">
          <div class="pv-text">${head(P, `${T.title} ${r + 1} / ${T.rows.length}`, T.titleVi)}
            <p class="pv-table-q">${P.esc(P.nice(q))}</p>${P.vi(qv)}
            <ul class="pv-table-row">${cells.map((c, k) => {
              const open = k < ctx.f, no = /^no/i.test(c), [name, , pic] = T.cols[k];
              return `<li class="${open ? (no ? "is-no" : "is-yes") : ""}${open && k === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"><img src="assets/img/${pic}.webp" alt=""><b>${P.esc(name)}</b><span>${open ? `${no ? "✗" : "✓"} ${P.esc(P.nice(c))}` : "?"}</span></li>`;
            }).join("")}</ul></div></article>`,
      (f) => (f === 0 ? "" : says ? `${says[f - 1]} ${cells[f - 1]}` : `${T.cols[f - 1][0]}. ${cells[f - 1]}.`));
    });
  }

  /* the chant, the middle letter, a or an: the line with its gap, then the answer */
  function gaps(P, ch) {
    const S = ch.L.song;
    if (!S) return;
    const bank = S.bank || [...new Set(S.lines.map((l) => l.answer))];
    S.lines.forEach((l, i) => {
      const opts = S.bank || P.shuffle([l.answer, ...P.shuffle(bank.filter((b) => b !== l.answer)).slice(0, 2)]);
      const full = l.line.replace("___", l.answer);
      P.add(ch, "check", S.title, 2, (ctx) => `<article class="pv-slide pv-gapline">
          ${P.pic(l.image)}
          <div class="pv-text">${head(P, `${S.title} ${i + 1} / ${S.lines.length}`, S.titleVi)}
            <p class="pv-fill-line">${ctx.f ? P.esc(P.nice(l.line)).replace("___", `<b class="${ctx.fresh ? "is-new" : ""}">${P.esc(l.answer)}</b>`) : P.esc(P.nice(l.line)).replace("___", '<i class="pv-fill-gap">___</i>')}</p>
            <p class="pv-fill-opts">${opts.map((o) => `<span class="${ctx.f && o === l.answer ? "is-right" : ctx.f ? "is-out" : ""}">${P.esc(o)}</span>`).join("")}</p></div></article>`,
      (f) => (f ? l.say || full : l.say ? l.say : l.line.replace("___", "…")));
    });
  }

  /* the toy cards: one card a slide, the English first, then the Vietnamese */
  function reading(P, ch) {
    const R = ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", R.title, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${head(P, `${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
            <p class="pv-read-en">${P.esc(P.nice(p.en))}</p>
            ${P.at(ctx, 1, `<div>${P.vi(p.vi, "pv-vi pv-vi-big")}</div>`)}</div></article>`, () => p.en);
    });
  }

  window.PeaPresent.start({
    chapter: "Stop", chapterVi: "Trạm",
    big: "Bike ride", bigVi: "Đua xe ôn tập",
    tints: ["tomato", "sun", "grass", "blue", "berry", "orange", "teal"],
    bigTint: "navy",
    asks: {
      1: ["What can you do?", "Bạn làm được gì?"],
      2: ["What can they do?", "Các bạn ấy làm được gì?"],
      3: ["Where’s Teddy?", "Gấu bông ở đâu?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What toy is it?", "Đồ chơi gì đây?"],
      6: ["What’s this?", "Đây là gì?"],
      7: ["What’s the word?", "Từ này là gì?"],
    },
    teams: [["Bikes", "Đội Xe Đạp"], ["Skates", "Đội Giày Trượt"]],
    flow: {
      1: ["cover", "story", "words:reveal", "grammar:quick", "chat", "missing"],
      2: ["cover", "words:listen", "chart", "grammar", "chat", "order"],
      3: ["cover", "words:reveal", "grammar", "gaps", "chat", "mystery"],
      4: ["cover", "board", "words:spell", "grammar:quick", "gaps", "flash", "guess:pick"],
      5: ["cover", "words", "reading", "chart", "grammar:table", "match", "teams"],
      6: ["cover", "words:act", "grammar", "gaps", "order", "spin"],
      7: ["cover", "words:zoom", "grammar:quick", "odd", "yesno", "flash"],
      big: ["cover", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "stack" },
      3: { word: "flip", gram: "flip" },
      4: { word: "stack" },
      5: { word: "flip", gram: "stack" },
      6: { word: "stack" },
      7: { word: "flip", gram: "flip" },
    },
    kinds: { chart, gaps, reading },
    end: "You are at the finish line. Great riding, everyone!", endVi: "Cả lớp về đích rồi. Giỏi lắm!",
    home: "Dino Bike Park",
  });
})();
