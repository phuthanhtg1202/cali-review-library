/* Present Shop, Family and Friends 2 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a gift box on the shop counter; each box opens in its own way.
   1 Special days        the first shop window of the story, the words come out of the blur, the rest of the story, quick lines, a flash game
   2 What does he like?  the like-o-meter first (smile or frown?), act the sentences out, the structure, the grammar block by block, ask and answer, mystery boxes
   3 Our neighbors       hear each word before seeing it, every word on one board, the structure, the grammar as a pattern table, match, spin the wheel
   4 cl, gl, sl          spell the words with gaps, the structure, the rule, the blending steps, odd one out, guess the word
   5 Make a card for Mom a spotlight peek, close-ups of each step, the structure, quick lines, put the steps in order, what’s missing
   6 Presents for Mom    half the presents in close-up, yes or no, the other half out of the blur, the structure, the grammar, the bank questions, two teams
   Gift basket           the like-o-meter, a line from every box, spin, two teams, mixed questions */
(() => {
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
    flow: {
      1: ["cover", "story-a", "words:reveal", "story-b", "grammar:quick", "flash"],
      2: ["cover", "likemeter", "words:act", "structure", "grammar", "chat", "mystery"],
      3: ["cover", "words:listen", "board", "structure", "grammar:table", "match", "spin"],
      4: ["cover", "words:spell", "structure", "grammar-intro", "grammar-steps", "odd", "guess"],
      5: ["cover", "peek", "words:zoom", "structure", "grammar:quick", "order", "missing"],
      6: ["cover", "words-a:zoom", "yesno", "words-b:reveal", "structure", "grammar", "checks", "teams"],
      big: ["cover", "likemeter", "recap", "spin", "teams", "checks", "end"],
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
    },
    end: "The basket is full. Happy birthday, Grandma!", endVi: "Giỏ quà đầy rồi. Chúc mừng sinh nhật bà!",
    home: "Present Shop",
  });
})();
