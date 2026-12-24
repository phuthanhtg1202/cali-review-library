/* Two O’Clock Airport, Family and Friends 2 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a gate at the airport; each gate opens in its own way.
   1 Clothes               spell half the words, match, spell the rest, the airport story, a or no a, mystery boxes
   2 What are you wearing? all six phrases on one board, the rule first, the patterns as tables, ask and answer,
                           put it in order, two teams
   3 What time is it?      hear the times first, read the clock, the time built up, yes or no, spin the wheel
   4 Magic e               close-ups, the magic e machine, a pattern table, guess the word (the teacher picks), what’s missing
   5 At the airport        spotlight peek, the poem verse by verse, act the words, quick lines, recall, a flash game
   6 Who is it?            who is it?, pictures out of the blur, writing built up, odd one out, the questions, point to it
   Take-off                read the clock, a line from every gate, spin, who is it?, mixed questions */
(() => {
  const PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0-.8-.7-1.4-1.6-1.4H15L10 3H8l2.4 7.6H6L4.2 8.4H2.8L4 12l-1.2 3.6h1.4L6 13.4h4.4L8 21h2l5-7.6h4.4c.9 0 1.6-.6 1.6-1.4z"/></svg>';
  const data = window.PeaKit.data, byId = (id) => data.lessons.find((l) => String(l.id) === id);
  const flaps = (P, t) => `<span class="pv-flaps">${[...t].map((c) => `<i>${P.esc(c)}</i>`).join("")}</span>`;

  /* read the clock: the clock alone, "What time is it?", then the answer on the flaps */
  function clockread(P, ch) {
    const rows = byId("3").builder.rows;
    const own = rows.filter((r) => /-2-/.test(r.image)), other = rows.filter((r) => !/-2-/.test(r.image));
    const list = [...P.shuffle(own).slice(0, ch.big ? 1 : 3), ...P.shuffle(other).slice(0, ch.big ? 2 : 2)];
    const text = (r) => window.PeaKit.sentence(r.a);
    P.add(ch, "check", "Read the clock", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      const time = r.image.match(/clock-(\d)-(\d\d)/);
      return `<article class="pv-slide pv-clock">
        ${P.pic(r.image, true)}
        <div class="pv-text">${P.kicker(`Read the clock ${k + 1} / ${list.length}`, "Mấy giờ rồi?")}
          <p class="pv-ask">What time is it?</p>${P.vi("Mấy giờ rồi?")}
          ${open ? `${flaps(P, `${time[1]}:${time[2]}`)}<p class="pv-verdict is-yes">${P.esc(P.nice(text(r)))}</p>${P.vi(r.aVi)}` : ""}</div>
      </article>`;
    }, (f) => (f % 2 ? text(list[Math.floor(f / 2)]) : "What time is it?"));
  }

  /* the magic e machine: the short word, then the e drops in */
  function magic(P, ch) {
    const pairs = byId("4").magic;
    P.add(ch, "grammar", "Magic e machine", pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), on = ctx.f % 2 === 1, [a, b] = pairs[k];
      return `<article class="pv-slide pv-magic">${P.kicker(`Magic e ${k + 1} / ${pairs.length}`, "Chữ e thần kỳ")}
        <p class="pv-tiles-word">${[...a].map((c) => `<i class="${c === "o" ? "is-o" : ""}${on && c === "o" ? " is-long" : ""}">${c}</i>`).join("")}<i class="is-e${on ? (ctx.fresh ? " is-new" : "") : " is-gap"}">${on ? "e" : ""}</i></p>
        <p class="pv-ask">${on ? `${a} → ${b}` : "Add an e. What do we say?"}</p>${P.vi(on ? "Chữ o đọc thành âm dài." : "Thêm e vào thì đọc thế nào?")}</article>`;
    }, (f) => pairs[Math.floor(f / 2)][f % 2]);
  }

  /* the airport poem, one verse a slide */
  function poem(P, ch) {
    const P4 = byId("5").poem;
    P.add(ch, "story", "Poem", P4.verses.length, (ctx) => {
      const v = P4.verses[ctx.f];
      return `<article class="pv-slide pv-poem">${P.pic(v.image)}
        <div class="pv-text">${P.kicker(`${P4.title} ${ctx.f + 1} / ${P4.verses.length}`, P4.titleVi)}
          <p class="pv-verse">${P.esc(P.nice(v.en))}</p>${P.vi(v.vi)}</div></article>`;
    }, (f) => P4.verses[f].en);
  }

  /* who is it? four travellers, one clue */
  function guesswho(P, ch) {
    const all = byId("6").guess;
    const rounds = P.shuffle(all).slice(0, ch.big ? 3 : 5).map((t) => ({ t, four: P.shuffle([t, ...P.shuffle(all.filter((x) => x !== t)).slice(0, 3)]) }));
    P.add(ch, "check", "Who is it?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-travel">${P.kicker(`Who is it? ${k + 1} / ${rounds.length}`, "Đó là ai?")}
        <p class="pv-ask">${P.esc(P.nice(r.t.clue))} Who is it?</p>${P.vi(r.t.vi)}
        <ul class="pv-travel-grid">${r.four.map((x, i) => `<li class="${open ? (x === r.t ? "is-right" : "is-out") : ""}"><img src="${x.image}" alt=""><b>${"ABCD"[i]}</b></li>`).join("")}</ul>
        ${open ? `<p class="pv-verdict is-yes">It’s ${"ABCD"[r.four.indexOf(r.t)]}. It’s ${P.esc(r.t.name)}!</p>` : ""}</article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? `It’s ${r.t.name}!` : `${r.t.clue} Who is it?`; });
  }

  window.PeaPresent.start({
    chapter: "Gate", chapterVi: "Cổng",
    big: "Take-off", bigVi: "Cất cánh",
    calm: true,
    tints: ["coral", "sun", "teal", "violet", "sky", "leaf"],
    bigTint: "night",
    asks: {
      1: ["What is it?", "Đây là món gì?"],
      2: ["What do they say?", "Các bạn nói gì?"],
      3: ["What time is it?", "Mấy giờ rồi?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see at the airport?", "Em thấy gì ở sân bay?"],
      6: ["What are they wearing?", "Họ đang mặc gì?"],
    },
    teams: [["Red plane", "Đội Máy Bay Đỏ"], ["Blue plane", "Đội Máy Bay Xanh"]],
    flow: {
      1: ["cover", "words-a:spell", "match", "words-b:spell", "story", "structure", "grammar:quick", "mystery"],
      2: ["cover", "board", "grammar-intro", "structure", "grammar-steps:table", "chat", "order", "teams"],
      3: ["cover", "words:listen", "structure", "clockread", "grammar", "yesno", "spin"],
      4: ["cover", "words:zoom", "magic", "structure", "grammar:table", "guess:pick", "missing"],
      5: ["cover", "peek", "poem", "words:act", "structure", "grammar:quick", "recall", "flash"],
      6: ["cover", "guesswho", "words:reveal", "structure", "grammar", "odd", "checks", "find"],
      big: ["cover", "clockread", "recap", "spin", "guesswho", "checks", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { word: "stack", quiz: "flip" },
      4: { word: "flip", gram: "stack" },
      5: { word: "stack", quiz: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      clockread(P, ch) { clockread(P, ch); },
      magic(P, ch) { magic(P, ch); },
      poem(P, ch) { poem(P, ch); },
      guesswho(P, ch) { guesswho(P, ch); },
    },
    end: "Great work! Have a good trip!", endVi: "Các em làm tốt lắm! Chúc chuyến đi vui vẻ!",
    home: "Two O’Clock Airport",
  });
})();
