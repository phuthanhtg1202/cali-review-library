/* Rosy’s Milkshake Diner, Family and Friends 2 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one song on the diner's jukebox, and each song plays its own way.
   A1 Picnic food          the picnic story first, hear each food before you see it, quick lines, odd one out, a flash game
   B2 Do you have…?        all six phrases on one board, the question built block by block, the diner tray, ask and answer, mystery boxes
   C3 Count to one hundred spell the numbers, the -ty rule as a pattern table, put the song lines in order, spin the wheel
   D4 gr br fr             a spotlight peek, the words zoom out of a close-up, the blend rule first, yes or no, guess the word
   E5 A banana pizza?!     the pizza story first, act the words out, the rule, ask and answer, say it from the Vietnamese, what’s missing
   F6 At the fruit stall   half the fruit out of the blur, match, the rest heard first, the rule as a table, the diner tray, two teams
   The big sundae          the diner tray, a line from every song, spin, two teams, mixed questions */
(() => {
  /* the unit's own slide: the diner tray. A friend's tray holds three foods; does he / she have this one? */
  const WHO = [["Tim", "he", "Bạn ấy"], ["Rosy", "she", "Bạn ấy"], ["Billy", "he", "Em ấy"]];
  function tray(P, ch) {
    const pool = (ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch))
      .filter((w) => w.image && !/\s|’/.test(w.word.replace(/^(cheese|banana) /, "")) && !/^(question|period|fruit)/.test(w.word));
    const seen = new Set(), foods = pool.filter((w) => !seen.has(w.word) && seen.add(w.word));
    if (foods.length < 4) return;
    const rounds = [0, 1, 2].map((r) => {
      const mix = P.shuffle(foods), on = mix.slice(0, 3), yes = r % 2 === 0;
      return { who: WHO[r % WHO.length], on, ask: yes ? on[1] : mix[3], yes };
    });
    P.add(ch, "check", "The diner tray", rounds.length * 2, (ctx) => {
      const r = rounds[Math.floor(ctx.f / 2)], open = ctx.f % 2 === 1, [name, pro, proVi] = r.who;
      const q = `Does ${pro} have ${P.nice(r.ask.word)}?`, a = r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`;
      return `<article class="pv-slide pv-tray">
        <div class="pv-tray-board"><p class="pv-tray-name">${P.esc(name)}’s tray</p>
          <ul class="pv-tray-items">${r.on.map((w) => `<li class="${open && w === r.ask ? "is-hit" : ""}">${P.pic(w.image)}<span>${P.esc(P.nice(w.word))}</span></li>`).join("")}</ul></div>
        <div class="pv-text"><div class="pv-tray-ask">${P.pic(r.ask.image)}</div>
          <p class="pv-ask">${P.esc(q)}</p>${P.vi(`${proVi} có ${r.ask.vi} không?`)}
          ${open ? `<p class="pv-verdict ${r.yes ? "is-yes" : "is-no"}">${P.esc(a)}</p>` : ""}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)], pro = r.who[1]; return f % 2 ? (r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`) : `Does ${pro} have ${r.ask.word}?`; });
  }

  window.PeaPresent.start({
    chapter: "Song", chapterVi: "Bài hát",
    big: "The big sundae", bigVi: "Ly kem khổng lồ",
    calm: true,
    tints: ["cherry", "butter", "mint", "strawberry", "cocoa", "sea"],
    bigTint: "jukebox",
    asks: {
      1: ["What food is it?", "Đây là món gì?"],
      2: ["What do they say?", "Các bạn nói gì?"],
      3: ["What number is it?", "Đây là số mấy?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see at the pizza shop?", "Em thấy gì ở tiệm pizza?"],
      6: ["What fruit is it?", "Đây là trái cây gì?"],
    },
    teams: [["Milkshakes", "Đội Sữa Lắc"], ["Pizzas", "Đội Pizza"]],
    flow: {
      1: ["cover", "story", "words:listen", "structure", "grammar:quick", "odd", "flash"],
      2: ["cover", "board", "structure", "grammar", "tray", "chat", "mystery"],
      3: ["cover", "words:spell", "structure", "grammar:table", "order", "spin"],
      4: ["cover", "peek", "words:zoom", "structure", "grammar-intro", "grammar-steps", "yesno", "guess"],
      5: ["cover", "story", "words:act", "structure", "grammar-intro", "chat", "grammar-steps:quick", "recall", "missing"],
      6: ["cover", "words-a:reveal", "match", "words-b:listen", "structure", "grammar-intro", "grammar-steps:table", "tray", "teams"],
      big: ["cover", "tray", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", story: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      tray(P, ch) { tray(P, ch); },   /* a friend's tray of food: does he / she have this one? */
    },
    end: "The sundae is full. Great singing, everyone!", endVi: "Ly kem đầy rồi. Cả lớp hát hay lắm!",
    home: "Rosy’s Milkshake Diner",
    rate: 0.8,
  });
})();
