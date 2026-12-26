/* Gallery Night, Family and Friends 6 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one room of the art club's gallery, and each room runs its own way:
   1 Club story      the first part of the story, the story words come out of the dark, the rest of the story, the whole
                     story, the structure, quick suggestions, ask and answer, mystery boxes
   2 Art words       close-ups of the first art words, read the wall label (which painting?), close-ups of the rest,
                     un- or im-?, the structure, the table, match, spin the wheel
   3 Future plans    act the plans out, the structure, the grammar block by block, put it in order, yes or no, flash
   4 Our calendar    the Saturday plan story, all the plan words on one board, the structure, the grammar steps,
                     ask and answer, point to it, guess the word
   5 Island story    hear each island word first, the reading (before, part by part, all of it), which part says so?,
                     the structure, quick story words, what's missing
   6 Listen & talk   a spotlight peek, spell the water words, the gallery guide (hear it, pick the painting, read it,
                     two questions), the structure, the table, odd one out, two teams
   7 Story writing   the storm words come out of the dark, A Stormy Day at Sea (the model, the three rules, fix the
                     line, write the next lines), the structure, the grammar block by block, say it from Vietnamese, guess
   8 Review & song   every word on one board, the song (tap the words you hear), the structure, three futures quickly,
                     the room's questions, spin the wheel
   Opening night     the gallery map, one review slide per room, read the wall label, two teams, mixed questions,
                     then the can-do list and the finished mural
   Every room opens on a full-screen painting with an exciting title and today's plan (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: the teacher taps it to hear the line again (it never moves the slide on) */
  const hearBtn = (P, text, label = "Listen", labelVi = "Nghe") => {
    const t = P.tap(() => window.PeaKit.say(text, { rate: 0.8 }));
    return `<span class="gn-hear"${t("0", label)}>${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></span>`;
  };
  const marked = (P, text, part) => { const t = P.nice(text), p = part ? P.nice(part) : "", k = p ? t.toLowerCase().indexOf(p.toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + p.length))}</mark>${P.esc(t.slice(k + p.length))}`; };
  /* a round of choices: the right one goes on, a wrong one goes grey and the class tries again */
  function choices(P, M, k, opts, right) {
    const t = P.tap((arg) => { if (arg === right) { M.clear(k); show().next(); } else M.add(k, arg); });
    return `<ul class="gn-choices" data-hold>${opts.map((x) => { const miss = M.of(k).has(x);
      return `<li><span class="gn-choice${miss ? " is-miss" : ""}"${miss ? "" : t(x, x)}>${P.esc(P.nice(x))}</span></li>`; }).join("")}</ul>`;
  }
  const tryLine = (P, M, k, en, vi) => (M.of(k).size ? `<p class="is-say">Not that one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}` : `<p class="is-say">${P.esc(en)}</p>${P.vi(vi)}`);

  /* ---------- the unit's own slide: read the wall label ----------
     A museum label hangs on the wall with its sentence, the word left out. Three framed paintings: which one is it
     the label for? The teacher taps the painting the class names; a wrong one goes grey, the right one gets the
     label's word and a red dot. */
  function label(P, ch) {
    const seen = new Set();
    const pool = P.wordsOf(ch).filter((w) => w.model && w.image && !seen.has(w.image) && seen.add(w.image)
      && new RegExp(`\\b${w.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(P.nice(w.model)));
    const list = P.shuffle(pool).slice(0, ch.big ? 4 : 3);
    if (list.length < 3 || pool.length < 3) return;
    const M = P.misses();
    P.add(ch, "check", "Read the wall label", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      const others = pool.filter((x) => x !== w), a = others[k % others.length], b = others[(k + 1) % others.length];
      const three = k % 3 === 0 ? [a, w, b] : k % 3 === 1 ? [w, b, a] : [b, a, w];
      const re = new RegExp(`\\b${w.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w*`, "i");
      const line = P.esc(P.nice(w.model)).replace(re, (m) => (open ? `<mark>${m}</mark>` : '<span class="gn-gap" aria-label="blank"></span>'));
      const t = P.tap((arg) => { if (arg === w.word) { M.clear(k); show().next(); } else M.add(k, arg); });
      return `<article class="pv-slide gn-label no-pic"><div class="pv-text">
        <div class="gn-card"><p class="gn-card-no">No. ${k + 1}</p><p class="gn-card-line">${line}</p>${open ? P.vi(w.modelVi) : ""}</div>
        <ul class="gn-frames" data-hold>${three.map((x) => { const miss = M.of(k).has(x.word), win = open && x === w;
          return `<li><span class="gn-frame${miss ? " is-miss" : ""}${win ? " is-win" : ""}"${open || miss ? "" : t(x.word, x.word)}><img src="${P.esc(x.image)}" alt="">${win ? `<b>${P.esc(P.nice(w.word))}</b><i class="gn-dot" aria-hidden="true"></i>` : ""}</span></li>`; }).join("")}</ul>
        ${open ? "" : tryLine(P, M, k, "Which painting is this label for?", "Nhãn này của bức tranh nào?")}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? w.model : "Which painting is this label for?"; });
  }

  /* ---------- Lesson 2: un- or im-? ---------- */
  function prefix(P, ch) {
    const list = [["happy", "un", "unhappy", "buồn"], ["patient", "im", "impatient", "thiếu kiên nhẫn"], ["friendly", "un", "unfriendly", "không thân thiện"], ["possible", "im", "impossible", "không thể"], ["popular", "un", "unpopular", "không được yêu thích"], ["polite", "im", "impolite", "bất lịch sự"]];
    const M = P.misses();
    P.add(ch, "words", "un- or im-?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [base, pre, word, vi] = list[k];
      return `<article class="pv-slide gn-prefix no-pic"><div class="pv-text">
        <p class="gn-prefix-word">${open ? `<mark>${pre}</mark>${P.esc(base)}` : `<span class="gn-gap" aria-label="blank"></span>${P.esc(base)}`}</p>
        ${open ? `<p class="is-say">${P.esc(word)}</p>${P.vi(vi, "pv-vi pv-vi-big")}` : `${choices(P, M, k, ["un", "im"], pre)}${tryLine(P, M, k, "un- or im-? Make the opposite.", "un- hay im-? Tạo từ trái nghĩa.")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r[2] : r[0]; });
  }

  /* ---------- Lesson 5, the reading: Island Adventure ----------
     Before: the four pictures and what could go wrong? Then one part a slide (English, then the Vietnamese with the
     key words marked), then the whole story on one slide. */
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    const KEY = ["without asking", "their boat is gone", "the smoke from their fire", "spotted the smoke"];
    P.add(ch, "story", "Island Adventure: before you read", 2, (ctx) => `<article class="pv-slide gn-topic">
        ${P.pic(R.image)}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(R.title))}</p>
          <p class="gn-intro">${esc(nice(R.intro[0]))}</p>${P.vi(R.intro[1])}
          ${P.at(ctx, 1, `<p class="is-say">Look at the four paintings. What happens? Tell a friend.</p>${P.vi("Nhìn bốn bức tranh. Chuyện gì xảy ra? Kể cho bạn nghe.")}
            <ul class="gn-ideas">${R.parts.map((p) => `<li><img src="${esc(p.image)}" alt=""><span>${esc(nice(p.name))}</span></li>`).join("")}</ul>`)}</div>
      </article>`, (f) => (f === 0 ? R.intro[0] : "Look at the four paintings. What happens?"));
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.name}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide gn-read">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="gn-read-head"><span class="gn-no">${k + 1}</span>${esc(nice(p.name))} <span lang="vi">${esc(p.nameVi)}</span></p>
            <p class="gn-read-text">${open ? marked(P, p.en, KEY[k]) : esc(nice(p.en))}</p>
            ${open ? P.vi(p.vi) : ""}
            ${hearBtn(P, p.en, "Hear it", "Nghe đoạn này")}</div>
        </article>`; }, () => p.en);
    });
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide gn-read-all no-pic"><div class="pv-text">
        <p class="gn-read-title">${esc(nice(R.title))}</p>
        <ol class="gn-read-list">${R.parts.map((p) => `<li><img src="${esc(p.image)}" alt=""><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
        <p class="pv-source">${esc(R.source)}</p></div>
      </article>`, () => R.parts.map((p) => p.en).join(" "));
  }
  /* which part says so? the same idea in other words; the class names the part, then the words that prove it */
  function readwho(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.who) || [];
    if (!list.length) return;
    const M = P.misses();
    P.add(ch, "check", "Which part says so?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], part = R.parts.find((p) => p.name === w.answer);
      return `<article class="pv-slide gn-who">
        ${P.pic(open ? part.image : R.image)}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(w.line))}</p>${P.vi(w.vi)}
          ${open ? `<p class="gn-verdict">${P.esc(P.nice(w.answer))}</p><p class="gn-proof">${marked(P, part.en, w.proof)}</p>`
            : `${choices(P, M, k, R.parts.map((p) => p.name), w.answer)}${tryLine(P, M, k, "Which part says so?", "Đoạn nào nói điều này?")}`}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].line);
  }

  /* ---------- Lesson 6, the listening: the gallery guide ----------
     First the class hears the guide. Then three paintings: which is the guide's favorite? Then the words, then two
     questions about what they heard. */
  function guide(P, ch) {
    const G = ch.L && ch.L.listening;
    if (!G) return;
    const { esc, nice } = P, M = P.misses();
    P.add(ch, "story", "The gallery guide: listen", 1, () => `<article class="pv-slide gn-guide">
        ${P.pic("assets/img/art-gallery.webp")}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(G.title))}</p>
          <p class="gn-intro">${esc(nice(G.intro[0]))}</p>${P.vi(G.intro[1])}
          ${hearBtn(P, G.text, "Hear the guide", "Nghe người hướng dẫn")}
          <p class="pv-source">${esc(G.source)}</p></div>
      </article>`, () => G.text);
    const order = [G.choices[1], G.choices[0], G.choices[2]];
    P.add(ch, "check", "Which painting?", 2, (ctx) => {
      const open = ctx.f === 1, t = P.tap((arg) => { if (arg === G.choices[0]) { M.clear(0); show().next(); } else M.add(0, arg); });
      return `<article class="pv-slide gn-label no-pic"><div class="pv-text">
        <p class="pv-call">${open ? "The landscape with the red boat!" : "Which painting does the guide like best?"}</p>${P.vi(open ? "Bức phong cảnh có chiếc thuyền đỏ!" : "Người hướng dẫn thích bức tranh nào nhất?")}
        <ul class="gn-frames" data-hold>${order.map((c, i) => { const miss = M.of(0).has(c), win = open && c === G.choices[0];
          return `<li><span class="gn-frame${miss ? " is-miss" : ""}${win ? " is-win" : ""}"${open || miss ? "" : t(c, `Painting ${i + 1}`)}><img src="${esc(c)}" alt="">${win ? '<i class="gn-dot" aria-hidden="true"></i>' : ""}</span></li>`; }).join("")}</ul>
        ${open ? "" : hearBtn(P, G.text, "Listen again", "Nghe lại")}</div>
      </article>`;
    }, (f) => (f ? "The landscape with the red boat!" : "Which painting does the guide like best?"));
    P.add(ch, "story", "What the guide says", 1, () => `<article class="pv-slide gn-read">
        ${P.pic(G.image)}
        <div class="pv-text"><p class="gn-read-head">${esc(nice(G.title))}</p>
          <p class="gn-read-text">${marked(P, G.text, "in the foreground")}</p>${P.vi(G.textVi)}</div>
      </article>`, () => G.text);
  }

  /* ---------- Lesson 7, the writing: A Stormy Day at Sea ----------
     The model line by line, the three rules, fix the line, then the class writes the next two lines. */
  function dialogue(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P;
    P.add(ch, "story", "A Stormy Day at Sea", W.model.length, (ctx) => `<article class="pv-slide gn-model">
        ${P.pic(ctx.f < 3 ? W.image : "assets/img/calm-sea.webp")}
        <div class="pv-text"><p class="gn-read-title">${esc(nice(W.title))}</p>
          <ol class="gn-lines">${W.model.slice(0, ctx.f + 1).map(([en, vi], k) => `<li class="${k === ctx.f ? "is-now" : ""}"><p>${esc(nice(en))}</p>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol></div>
      </article>`, (f) => W.model[f][0]);
    P.add(ch, "check", "Three rules for speech", W.rules.length, (ctx) => `<article class="pv-slide gn-rules no-pic"><div class="pv-text">
        <p class="pv-call">Writing what people say</p>${P.vi("Viết lời nhân vật")}
        <ol class="gn-rule-list">${W.rules.map(([en, vi], k) => `<li class="${k <= ctx.f ? "" : "is-later"}"><span class="gn-no">${k + 1}</span><div>${k <= ctx.f ? `<p>${esc(nice(en))}</p>${P.vi(vi)}` : ""}</div></li>`).join("")}</ol></div>
      </article>`, (f) => W.rules[f][0]);
    const fixes = [["“Are we safe”? asked Harry.", "“Are we safe?” asked Harry."], ["“I can see land”! shouted Dad.", "“I can see land!” shouted Dad."], ["“Hold on” said Dad.", "“Hold on,” said Dad."]];
    const M = P.misses();
    P.add(ch, "check", "Fix the line", fixes.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [bad, good] = fixes[k];
      const opts = k % 2 ? [bad, good] : [good, bad];
      return `<article class="pv-slide gn-fix no-pic"><div class="pv-text">
        <p class="pv-call">Which line is right?</p>${P.vi("Câu nào viết đúng?")}
        ${open ? `<p class="gn-fix-bad"><s>${esc(nice(bad))}</s></p><p class="gn-fix-good">${esc(nice(good))}</p>` : `${choices(P, M, k, opts, good)}${tryLine(P, M, k, "Look at the marks.", "Nhìn kỹ dấu câu nhé.")}`}</div>
      </article>`;
    }, (f) => fixes[Math.floor(f / 2)][1]);
    P.add(ch, "check", "Write the next lines", 3, (ctx) => `<article class="pv-slide gn-yours">
        ${P.pic("assets/img/writing-story.webp")}
        <div class="pv-text"><p class="pv-call">${esc(nice(W.task[0]))}</p>${P.vi(W.task[1])}
          <ol class="gn-lines">${W.sample.slice(0, ctx.f).map(([en, vi]) => `<li><p>${esc(nice(en))}</p>${P.vi(vi)}</li>`).join("")}</ol>
          <p class="is-say">${ctx.f < 2 ? "Say it, then write it in your notebook." : "Now write your own two lines."}</p>${P.vi(ctx.f < 2 ? "Nói trước, rồi viết vào vở." : "Giờ viết hai dòng của em nhé.")}</div>
      </article>`, (f) => (f ? W.sample[f - 1][0] : W.task[0]));
  }

  /* ---------- Lesson 8, the song: tap a word each time it is sung ---------- */
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const { esc, nice } = P, count = {};
    P.add(ch, "story", "Song: Painting by colors", 1, () => {
      const t = P.tap((w) => { count[w] = (count[w] || 0) + 1; P.redraw(); });
      return `<article class="pv-slide gn-song">
        ${P.pic(S.image)}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          <p class="is-say">${esc(nice(S.note))}</p>${P.vi(S.noteVi)}
          <ul class="gn-swatches" data-hold>${S.listenFor.map((w) => `<li><span class="gn-swatch"${t(w, w)}>${esc(w)} <b>${count[w] || 0}</b></span></li>`).join("")}</ul>
          <p class="pv-source">Student Book page ${S.page}. ${esc(S.source)}</p></div>
      </article>`;
    }, () => S.title);
  }

  window.PeaPresent.start({
    chapter: "Room", chapterVi: "Phòng",
    big: "Opening night", bigVi: "Đêm khai mạc",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    rate: 0.8,
    tints: ["rose", "gilt", "cobalt", "sage", "sea", "lake", "storm", "mural"],
    bigTint: "night",
    asks: {
      1: ["What does the club say?", "Câu lạc bộ nói gì?"],
      2: ["What kind of art is it?", "Đây là loại tranh gì?"],
      3: ["What are they going to do?", "Các bạn định làm gì?"],
      4: ["What are they doing on Saturday?", "Thứ Bảy các bạn làm gì?"],
      5: ["What happens on the island?", "Chuyện gì xảy ra trên đảo?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What’s the word?", "Từ này là gì?"],
      8: ["What can you see?", "Em thấy gì?"],
    },
    /* each room opens on one full-screen painting with an exciting title */
    covers: {
      1: { image: "assets/img/blank-wall.webp", title: "A whole wall to paint!", titleVi: "Cả một bức tường để vẽ!", at: "50% 40%" },
      2: { image: "assets/img/art-gallery.webp", title: "Welcome to the gallery!", titleVi: "Chào mừng đến phòng tranh!", at: "50% 50%" },
      3: { image: "assets/img/offer-help.webp", title: "Heavy boxes! Who will help?", titleVi: "Hộp nặng quá! Ai giúp đây?", at: "50% 40%" },
      4: { image: "assets/img/meet-clock.webp", title: "See you at 9:30!", titleVi: "Hẹn gặp lúc 9 giờ 30 nhé!", at: "50% 35%" },
      5: { image: "assets/img/boat-gone.webp", title: "Oh no! Where’s the boat?", titleVi: "Ôi không! Thuyền đâu rồi?", at: "50% 40%" },
      6: { image: "assets/img/red-boat-lake.webp", title: "What’s in the guide’s painting?", titleVi: "Trong tranh của người hướng dẫn có gì?", at: "50% 55%" },
      7: { image: "assets/img/storm.webp", title: "A storm at sea!", titleVi: "Bão trên biển!", at: "50% 45%" },
      8: { image: "assets/img/finished-mural.webp", title: "Our mural is finished!", titleVi: "Tranh tường xong rồi!", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Opening night at the gallery!", titleVi: "Đêm khai mạc phòng tranh!", at: "50% 50%" },
    },
    intro: { title: ["Tonight in this room", "Hôm nay trong phòng này"],
      names: { label: ["Read the wall label", "Đọc nhãn tranh"], prefix: ["un- or im-?", "un- hay im-?"], readwho: ["Which part says so?", "Đoạn nào nói vậy?"] },
      book: { reading: "reading", guide: "listen", dialogue: "writing", song: "song" } },
    /* the can-do lines that the unit review ticks, one room at a time */
    goals: {
      1: [["I can tell the story of the club’s mural plan.", "Em kể được chuyện câu lạc bộ lên kế hoạch vẽ tranh tường."],
        ["I can make suggestions with Let’s, Why don’t we and What about.", "Em đưa ra gợi ý được với Let’s, Why don’t we và What about."]],
      2: [["I can name eight kinds of art and say what is near and far in a painting.", "Em gọi tên được tám từ về mỹ thuật và nói vật ở gần, ở xa trong tranh."],
        ["I can make opposites with un- and im-.", "Em tạo được từ trái nghĩa với un- và im-."]],
      3: [["I can talk about a plan with going to.", "Em nói được về dự định với going to."],
        ["I can offer help with will and say no with won’t.", "Em ngỏ ý giúp với will và từ chối với won’t."]],
      4: [["I can say our plans for Saturday with a time.", "Em nói được kế hoạch thứ Bảy có giờ hẹn."],
        ["I can ask What are you doing tomorrow? and answer.", "Em hỏi và trả lời được What are you doing tomorrow?"]],
      5: [["I can read Island Adventure and tell it in order.", "Em đọc được Island Adventure và kể lại theo thứ tự."],
        ["I can say how the smoke helped the boys.", "Em nói được khói đã giúp hai bạn thế nào."]],
      6: [["I can listen to the guide and find the painting.", "Em nghe người hướng dẫn và tìm đúng bức tranh."],
        ["I can say what I like and why: I prefer … because …", "Em nói được mình thích gì và vì sao: I prefer … because …"]],
      7: [["I can start a new line for a new speaker.", "Em biết xuống dòng khi đổi người nói."],
        ["I can put ? and ! inside the quotation marks.", "Em đặt được dấu ? và ! bên trong ngoặc kép."]],
      8: [["I can sing Painting by colors.", "Em hát được bài Painting by colors."],
        ["I can choose going to, will or the present progressive.", "Em chọn đúng going to, will hay hiện tại tiếp diễn."]],
    },
    review: {
      title: ["The gallery guide book: what we learned", "Sổ tay phòng tranh: chúng mình đã học gì"],
      prompt: ["Name the paintings!", "Gọi tên các bức tranh nào!"],
      cando: ["Gallery pass: I can …", "Vé phòng tranh: em làm được …"],
      done: ["The mural is hung. The gallery is open!", "Tranh tường đã treo xong. Phòng tranh khai mạc rồi!"],
      doneImage: "assets/img/finished-mural.webp",
    },
    teams: [["Red paint", "Đội Màu đỏ"], ["Blue paint", "Đội Màu xanh"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "story-all", "structure", "grammar:quick", "chat", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "label", "words-b:zoom", "prefix", "structure", "grammar:table", "match", "spin", "lesson-review"],
      3: ["cover", "intro", "words:act", "structure", "grammar", "order", "yesno", "flash", "lesson-review"],
      4: ["cover", "intro", "story", "board", "structure", "grammar-intro", "grammar-steps", "chat", "find", "guess", "lesson-review"],
      5: ["cover", "intro", "words:listen", "reading", "readwho", "structure", "grammar:quick", "missing", "lesson-review"],
      6: ["cover", "intro", "peek", "words:spell", "guide", "structure", "grammar:table", "odd", "teams", "lesson-review"],
      7: ["cover", "intro", "words:reveal", "dialogue", "structure", "grammar", "recall", "guess", "lesson-review"],
      8: ["cover", "intro", "board", "song", "structure", "grammar:quick", "checks", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "label", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { story: "flip", gram: "stack" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", pattern: "flip" },
      7: { word: "flip", gram: "stack" },
      8: { gram: "flip", quiz: "stack" },
    },
    kinds: {
      label(P, ch) { label(P, ch); },            /* the unit's own slide: which painting is this wall label for? */
      prefix(P, ch) { prefix(P, ch); },          /* working with words: un- or im-? */
      reading(P, ch) { reading(P, ch); },        /* the reading: before, part by part, all of it */
      readwho(P, ch) { readwho(P, ch); },        /* the reading: which part says so? with the proof */
      guide(P, ch) { guide(P, ch); },            /* the listening: hear it, pick the painting, the words */
      dialogue(P, ch) { dialogue(P, ch); },      /* the writing: the model, the rules, fix the line, your lines */
      song(P, ch) { song(P, ch); },              /* the song: tap the words you hear */
    },
    end: "The gallery is open. Great work, young artists!", endVi: "Phòng tranh khai mạc rồi. Các họa sĩ nhí làm tốt lắm!",
    home: "Gallery Night",
  });
})();
