/* The Dressing Room, Family and Friends 5 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a "call" backstage; each call runs in its own way.
   1 Getting ready         the first half of the story, act the lines out, the rest of the story, structure, quick lines, yes or no, mystery boxes
   2 Backstage words       spotlight peek, spell the words (silent letters!), structure, the sounds as a pattern table, odd one out, guess the word
   3 Then or ever?         the rule before the words, close-ups, structure, the steps, put it in order, a flash game
   4 Already or yet?       every job on one board, structure, built block by block, cue cards, match, spin the wheel
   5 The Crown Diamond     half the cast out of the dark, point to it, the rest heard first, structure, quick lines, say it from Vietnamese, what’s missing
   6 What happens next?    hear each word first, ask and answer, structure, the steps, odd one out, two teams
   7 Write a play script   out of the blur, structure, the script parts as a table, put it in order, spotlight peek
   8 It’s show time!       act half, close-ups for the rest, structure, built block by block, cue cards, the questions, spin
   Curtain call            one line from every call, cue cards, mystery boxes, two teams, mixed questions */
(() => {
  /* the unit's own slide: a line from the script with a gap, and three cue cards; which cue is the right one? */
  const CUES = {
    1: [["I haven’t learned my lines ___!", "yet", ["yet", "already", "just"], "story-1", "Mình vẫn chưa thuộc lời thoại!"],
        ["I’ve ___ finished the costumes.", "just", ["just", "yet", "ever"], "story-2", "Mình vừa may xong trang phục."]],
    3: [["I ___ the museum three days ago.", "visited", ["visited", "have visited", "visit"], "museum", "Mình đã tham quan bảo tàng ba ngày trước."],
        ["Have you ___ been in a play?", "ever", ["ever", "yet", "ago"], "be-in-play", "Bạn đã từng diễn kịch chưa?"]],
    4: [["I’ve ___ built the set.", "already", ["already", "yet", "before"], "build-set", "Mình đã dựng xong cảnh trí rồi."],
        ["Karen has ___ finished the costumes.", "just", ["just", "yet", "before"], "finish-costumes", "Karen vừa may xong trang phục."],
        ["I haven’t learned the script ___.", "yet", ["yet", "already", "just"], "learn-script", "Mình vẫn chưa học thuộc kịch bản."],
        ["I haven’t been in a play ___.", "before", ["before", "already", "just"], "be-in-play", "Trước đây mình chưa từng diễn kịch."]],
    8: [["Have you put on your costume ___?", "yet", ["yet", "already", "ago"], "put-on-costume", "Bạn mặc trang phục chưa?"],
        ["We ___ the set last week.", "painted", ["painted", "have painted", "paint"], "paint-set", "Tuần trước chúng mình đã vẽ cảnh trí."],
        ["The diamond ___ stolen last week.", "was", ["was", "has", "is"], "robbery", "Viên kim cương bị đánh cắp tuần trước."]],
  };
  const ALL = [].concat(...Object.values(CUES));
  const img = (n) => `assets/img/${n}.webp`;
  const CARD = '<svg viewBox="0 0 40 28" aria-hidden="true"><rect x="1" y="1" width="38" height="26" rx="3"/><path d="M6 9h28M6 15h22M6 21h16"/></svg>';

  function cuecard(P, ch) {
    const list = ch.big ? P.shuffle(ALL).slice(0, 3) : (CUES[ch.id] || []);
    if (!list.length) return;
    P.add(ch, "check", "Cue cards", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, right, opts, pic, vi] = list[k];
      const shown = open ? line.replace("___", `<b class="pv-cue-fill">${P.esc(right)}</b>`) : P.esc(P.nice(line)).replace("___", '<span class="pv-cue-gap">_____</span>');
      return `<article class="pv-slide pv-cue">
        <div class="pv-cue-pic">${P.pic(img(pic))}</div>
        <div class="pv-text">${P.kicker(`Cue card ${k + 1} / ${list.length}`, "Chọn thẻ gợi ý đúng")}
          <p class="pv-cue-line">${open ? P.nice(shown) : shown}</p>${open ? P.vi(vi) : ""}
          <ul class="pv-cue-opts">${opts.map((c) => `<li class="${open ? (c === right ? "is-right" : "is-out") : ""}">${CARD}<b>${P.esc(P.nice(c))}</b></li>`).join("")}</ul></div>
      </article>`;
    }, (f) => { const [line, right] = list[Math.floor(f / 2)]; return f % 2 ? line.replace("___", right) : `${line.replace("___", "blank")}. Which cue card?`; });
  }

  window.PeaPresent.start({
    calm: true,
    chapter: "Call", chapterVi: "Cảnh",
    big: "Curtain call", bigVi: "Chào màn",
    tints: ["gold", "teal", "coral", "plum", "velvet", "sky", "rose", "olive"],
    bigTint: "night",
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What can you see backstage?", "Em thấy gì ở hậu trường?"],
      3: ["What did they do?", "Các bạn đã làm gì?"],
      4: ["Is it done yet?", "Đã xong chưa?"],
      5: ["Who or what is it?", "Ai hoặc cái gì đây?"],
      6: ["What happens?", "Chuyện gì xảy ra?"],
      7: ["What’s in a play script?", "Kịch bản có những gì?"],
      8: ["What do we do at the show?", "Ở buổi diễn chúng ta làm gì?"],
    },
    teams: [["Stars", "Đội Ngôi Sao"], ["Spotlights", "Đội Đèn Chiếu"]],
    flow: {
      1: ["cover", "story-a", "words:act", "story-b", "structure", "grammar:quick", "yesno", "mystery"],
      2: ["cover", "peek", "words:spell", "structure", "grammar:table", "odd", "guess"],
      3: ["cover", "grammar-intro", "words:zoom", "structure", "grammar-steps", "order", "flash"],
      4: ["cover", "board", "structure", "grammar", "cuecard", "match", "spin"],
      5: ["cover", "words-a:reveal", "find", "words-b:listen", "structure", "grammar:quick", "recall", "missing"],
      6: ["cover", "words:listen", "chat", "structure", "grammar-steps", "odd", "teams"],
      7: ["cover", "words:reveal", "structure", "grammar:table", "order", "peek"],
      8: ["cover", "words-a:act", "words-b:zoom", "structure", "grammar", "cuecard", "checks", "spin"],
      big: ["cover", "recap", "cuecard", "mystery", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", quiz: "flip" },
      4: { gram: "flip" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", gram: "flip" },
      7: { word: "flip" },
      8: { word: "stack", gram: "stack" },
    },
    kinds: {
      cuecard(P, ch) { cuecard(P, ch); },   /* a script line with a gap and three cue cards */
    },
    end: "Every light is on. Take a bow, everyone!", endVi: "Mọi bóng đèn đã sáng. Cả lớp cúi chào nào!",
    home: "The Dressing Room",
  });
})();
