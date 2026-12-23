/* Holly’s Teddy Hospital, Family and Friends 4 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a bed on Holly's toy ward, and each bed runs its own way.
   1 Feeling ill         act each illness out from the Vietnamese, every illness on one board, the whole story, the story on one slide,
                         the structure, quick lines, say it from the Vietnamese, spin the wheel
   2 You should rest     a check-up first (the patient says what is wrong, the class picks the good advice), the advice out of the blur,
                         the structure, should / shouldn't block by block, yes or no, put the lines in order, mystery boxes
   3 When I was small    the words in extreme close-up, the structure, could / couldn't as a pattern table, the song, ask and answer, a flash game
   4 le and al           spell the words with gaps, the sound sorter (hear a word, tap le or al), the structure, the rule as a pattern table,
                         odd one out, guess the word
   5 How to stay healthy a spotlight peek, hear each word first, the nurse's leaflet tip by tip, the structure, quick lines,
                         the bank questions, what's missing
   6 Healthy habits      each word on its own slide, the listening (hear a child, tap their exercise), the structure, because / so
                         block by block, the writing (join two notes), match, two teams
   Get-well ward         the ward round (every bed on one slide), one review slide per bed, check-ups for every patient,
                         mystery boxes, odd one out, two teams, mixed questions, then the doctor's check ticks every bed
   Every bed opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const D = () => window.PEA_UNIT;

  /* the unit's own slide: a toy patient's check-up. The patient says what is wrong; the class taps the good advice. */
  function checkup(P, ch) {
    const ills = D().ills || [];
    const list = ch.big ? ills : ills.slice(0, 3);
    if (!list.length) return;
    const names = ["Teddy", "Bunny", "Ducky", "Teddy"];
    const pickState = {};
    const t = P.tap((arg) => { const [k, side] = arg.split(":"); pickState[k] = side; P.redraw(); });
    P.add(ch, "check", "Check-up", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, x = list[k], who = names[k % names.length];
      const chosen = pickState[k], good = chosen === "good";
      const opts = [["good", x.shouldImg, x.should], ["bad", x.notImg, x.not]];
      const order = k % 2 ? opts.slice().reverse() : opts;
      return `<article class="pv-slide pv-checkup">
        ${P.pic(x.image)}
        <div class="pv-text">
          <p class="pv-chart-tag">${P.esc(`Patient: ${who}`)}</p>
          <p class="pv-ask">${P.esc(P.nice(`What’s the matter, ${who}?`))}</p>${P.vi(`${who} bị làm sao thế?`)}
          ${s >= 1 ? `<p class="pv-chart-line">${P.esc(P.nice(`I have ${x.word}.`))}</p>${P.vi(`Mình bị ${x.vi}.`)}` : `<p class="pv-chart-hint">${P.esc("Look at the patient. Say it!")}</p>${P.vi("Nhìn bệnh nhân. Nói đi nào!")}`}
          ${s === 2 ? `<p class="pv-ask">${P.esc(`What should ${who} do?`)}</p>${P.vi(`${who} nên làm gì?`)}
            <ul class="pv-rx" data-hold>${order.map(([side, im, act]) => `<li class="${chosen === side ? (side === "good" ? "is-right" : "is-miss") : ""}"${t(`${k}:${side}`, act)}><img src="${P.esc(im)}" alt=""><span>${P.esc(P.nice(chosen ? `You ${side === "good" ? "should" : "shouldn’t"} ${act}.` : act))}</span></li>`).join("")}</ul>
            ${good ? `<p class="pv-chart-line is-done">${P.esc(P.nice(`You should ${x.should}. You shouldn’t ${x.not}.`))}</p>${P.vi(`Bạn nên ${x.shouldVi}. Bạn không nên ${x.notVi}.`)}` : chosen ? `<p class="pv-chart-hint">${P.esc("Not good for you. Try the other one!")}</p>${P.vi("Không tốt cho sức khỏe. Thử cái kia nhé!")}` : ""}` : ""}
        </div></article>`;
    }, (f) => { const x = list[Math.floor(f / 3)], who = names[Math.floor(f / 3) % names.length]; return f % 3 === 0 ? `What’s the matter, ${who}?` : f % 3 === 1 ? `I have ${x.word}.` : `What should ${who} do? You should ${x.should}.`; });
  }

  /* the book's song: its title and page, then the words to tap when the class hears them */
  function song(P, ch) {
    const S = ch.L && ch.L.song; if (!S) return;
    const lit = new Set();
    const t = P.tap((arg) => { lit.has(arg) ? lit.delete(arg) : lit.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">
        ${P.pic("assets/img/song.webp")}
        <div class="pv-text">
          <p class="pv-song-title">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="pv-song-page">${P.esc(`Student Book page ${S.page}`)}</p>
          ${ctx.f === 0 ? `<p class="pv-song-note">${P.esc(P.nice(S.note))}</p>${P.vi(S.noteVi)}` : `<p class="pv-song-note">${P.esc("Sing it again. Tap a word when you hear it!")}</p>${P.vi("Hát lại. Nghe thấy từ nào thì chạm vào từ đó!")}`}
          <ul class="pv-hear-words" data-hold>${(S.listenFor || []).map((w) => `<li class="${lit.has(w) ? "is-on" : ""}"${t(w, w)}>${P.esc(P.nice(w))}</li>`).join("")}</ul>
        </div></article>`, (f) => (f === 0 ? `${S.title}. ${S.note}` : (S.listenFor || []).join(". ")));
  }

  /* the sound sorter: hear a word, tap the jar it belongs in (le or al), then see it spelled */
  function sounds(P, ch) {
    const L = ch.L; if (!L || !L.phonics) return;
    const W = L.words;
    const order = [0, 5, 2, 7, 1, 4, 3, 6].map((i) => W[i]).filter(Boolean);
    const lines = L.phonics.lines || [];
    const pick = {};
    const t = P.tap((arg) => { const [k, end] = arg.split(":"); pick[k] = end; P.redraw(); });
    P.add(ch, "check", "Sound sorter", order.length + lines.length, (ctx) => {
      if (ctx.f >= order.length) {
        const [en, vi] = lines[ctx.f - order.length];
        return `<article class="pv-slide pv-sounds pv-read">${P.pic(`assets/img/phonics-${ctx.f - order.length + 1}.webp`)}<div class="pv-text">
          <p class="pv-ask">${P.esc("Read it aloud!")}</p>${P.vi("Đọc to nào!")}<p class="pv-sound-line">${P.esc(P.nice(en)).replace(/\b(\w+?)(le|al)\b/g, "$1<u>$2</u>")}</p>${P.vi(vi)}</div></article>`;
      }
      const w = order[ctx.f], k = String(ctx.f), got = pick[k], right = got === w.tag;
      return `<article class="pv-slide pv-sounds">${P.pic(w.image)}<div class="pv-text">
        <p class="pv-ask">${P.esc("Listen. le or al?")}</p>${P.vi("Nghe này. le hay al?")}
        <ul class="pv-jars" data-hold>${["le", "al"].map((end) => `<li class="${got === end ? (right ? "is-right" : "is-miss") : ""}"${t(`${k}:${end}`, end)}>-${end}</li>`).join("")}</ul>
        ${right ? `<p class="pv-sound-word">${P.esc(w.word.slice(0, -2))}<u>${P.esc(w.tag)}</u></p>${P.vi(w.vi)}` : got ? `<p class="pv-chart-hint">${P.esc("Listen again!")}</p>${P.vi("Nghe lại nhé!")}` : ""}
      </div></article>`;
    }, (f) => (f >= order.length ? lines[f - order.length][0] : order[f].word));
  }

  /* the nurse's leaflet: the ideas first, one tip at a time (then its Vietnamese), the whole leaflet, then true or false with the proof */
  function leaflet(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    const paras = R.paras || [], checks = R.checks || [];
    const ans = {};
    const t = P.tap((arg) => { const [k, v] = arg.split(":"); ans[k] = v; P.redraw(); });
    const n = 1 + paras.length * 2 + 1 + checks.length * 2;
    P.add(ch, "story", "The nurse’s leaflet", n, (ctx) => {
      const f = ctx.f;
      if (f === 0) return `<article class="pv-slide pv-leaflet pv-leaf-ideas">${R.image ? P.pic(R.image) : ""}<div class="pv-text">
          <p class="pv-leaf-title">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}
          <p class="pv-ask">${P.esc(P.nice(R.intro[0]))}</p>${P.vi(R.intro[1])}
          <p class="pv-chart-hint">${P.esc("What helps you stay healthy? Guess!")}</p>${P.vi("Điều gì giúp em khỏe mạnh? Đoán thử nào!")}
          <ul class="pv-leaf-pics">${(R.ideas || []).map(([w, im]) => `<li><img src="${P.esc(im)}" alt=""><span>${P.esc(w)}</span></li>`).join("")}</ul></div></article>`;
      if (f <= paras.length * 2) {
        const p = paras[Math.floor((f - 1) / 2)], showVi = (f - 1) % 2 === 1;
        return `<article class="pv-slide pv-leaflet pv-read">${P.pic(p.image)}<div class="pv-text">
          <p class="pv-leaf-tip">${P.esc(p.name)}</p><p class="pv-leaf-para">${P.esc(P.nice(p.en)).replace(P.esc(p.key), `<mark>${P.esc(p.key)}</mark>`)}</p>${showVi ? P.vi(p.vi) : ""}</div></article>`;
      }
      if (f === paras.length * 2 + 1) return `<article class="pv-slide pv-leaflet pv-leaf-all"><div class="pv-text">
          <p class="pv-leaf-title">${P.esc(P.nice(R.title))}</p><p class="pv-leaf-para">${P.esc(P.nice(R.intro[0]))}</p>
          <ol class="pv-leaf-list">${paras.map((p) => `<li><b>${P.esc(p.name)}</b> ${P.esc(P.nice(p.en))}</li>`).join("")}</ol></div></article>`;
      const g = f - (paras.length * 2 + 2), k = Math.floor(g / 2), c = checks[k], open = g % 2 === 1, said = ans[k], truth = c[2] ? "true" : "false";
      return `<article class="pv-slide pv-leaflet pv-leaf-check"><div class="pv-text">
        <p class="pv-ask">${P.esc("True or false?")}</p>${P.vi("Đúng hay sai?")}
        <p class="pv-leaf-para">${P.esc(P.nice(c[0]))}</p>${P.vi(c[1])}
        <ul class="pv-tf" data-hold>${["true", "false"].map((v) => `<li class="${said === v ? (v === truth ? "is-right" : "is-miss") : ""}"${t(`${k}:${v}`, v)}>${v === "true" ? "True" : "False"}</li>`).join("")}</ul>
        ${open || said === truth ? `<p class="pv-leaf-proof">${P.esc(`${c[2] ? "True" : "False"}. The leaflet says:`)} <mark>${P.esc(P.nice(c[3]))}</mark></p>` : ""}</div></article>`;
    }, (f) => {
      if (f === 0) return `${R.title}. ${R.intro[0]}`;
      if (f <= paras.length * 2) return (f - 1) % 2 === 0 ? paras[Math.floor((f - 1) / 2)].en : "";
      if (f === paras.length * 2 + 1) return paras.map((p) => p.en).join(" ");
      const g = f - (paras.length * 2 + 2), c = checks[Math.floor(g / 2)];
      return g % 2 === 0 ? `True or false? ${c[0]}` : `${c[2] ? "True" : "False"}. ${c[3]}.`;
    });
  }

  /* the listening: hear a child first, tap the exercise they do, then see who it was and what they said */
  function radio(P, ch) {
    const list = (ch.L && ch.L.listen) || []; if (!list.length) return;
    const ans = {};
    const t = P.tap((arg) => { const [k, j] = arg.split(":"); ans[k] = j; P.redraw(); });
    P.add(ch, "story", "Listen", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), x = list[k], open = ctx.f % 2 === 1, got = ans[k];
      if (open) return `<article class="pv-slide pv-radio">${P.pic(x.pic)}<div class="pv-text">
          <p class="pv-radio-who"><img src="${P.esc(x.image)}" alt="">${P.esc(x.who)}</p>
          <p class="pv-leaf-para">“${P.esc(P.nice(x.line))}”</p>${P.vi(x.lineVi)}
          <p class="pv-chart-line">${P.esc(`${x.he} ${x.doesHe}.`)}</p>${P.vi(`${x.vi} ${x.doesVi}.`)}</div></article>`;
      return `<article class="pv-slide pv-radio pv-radio-pick"><div class="pv-text">
        <p class="pv-ask">${P.esc("Listen. What exercise does this child do?")}</p>${P.vi("Nghe này. Bạn nhỏ này tập môn gì?")}
        <ul class="pv-radio-pics" data-hold>${list.map((y, j) => `<li class="${got === String(j) ? (j === k ? "is-right" : "is-miss") : ""}"${t(`${k}:${j}`, y.does)}><img src="${P.esc(y.pic)}" alt=""><span>${P.esc(y.does)}</span></li>`).join("")}</ul></div></article>`;
    }, (f) => { const x = list[Math.floor(f / 2)]; return f % 2 === 0 ? x.line : `${x.he} ${x.doesHe}.`; });
  }

  /* the writing: two notes, the class taps because or so, then the notes become one sentence */
  function memo(P, ch) {
    const W = ch.L && ch.L.writing; if (!W) return;
    const notes = W.notes || [], ans = {};
    const t = P.tap((arg) => { const [k, v] = arg.split(":"); ans[k] = v; P.redraw(); });
    const joined = (n) => (n.join === "so" ? `${n.a}, so ${n.b}.` : `${n.a} because ${n.b}.`);
    P.add(ch, "story", "Write", notes.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), n = notes[k], open = ctx.f % 2 === 1, got = ans[k];
      return `<article class="pv-slide pv-memo">${P.pic(n.image)}<div class="pv-text">
        <p class="pv-ask">${P.esc("Join the notes: because or so?")}</p>${P.vi("Nối hai ghi chú: because hay so?")}
        <ul class="pv-memo-notes"><li>${P.esc(P.nice(n.a))}</li><li>${P.esc(P.nice(n.b))}</li></ul>
        <ul class="pv-tf" data-hold>${["because", "so"].map((v) => `<li class="${got === v ? (v === n.join ? "is-right" : "is-miss") : ""}"${t(`${k}:${v}`, v)}>${v}</li>`).join("")}</ul>
        ${open || got === n.join ? `<p class="pv-chart-line">${P.esc(P.nice(joined(n)))}</p>${P.vi(n.vi)}` : ""}</div></article>`;
    }, (f) => { const n = notes[Math.floor(f / 2)]; return f % 2 === 0 ? `${n.a}. ${n.b}.` : joined(n); });
  }

  window.PeaPresent.start({
    chapter: "Bed", chapterVi: "Giường",
    big: "Get-well ward", bigVi: "Phòng hồi phục",
    tints: ["rose", "scrubs", "violet", "sun", "peach", "sky"],
    bigTint: "deep",
    calm: true,
    immersive: true,
    rate: 0.8,
    asks: {
      1: ["What’s the matter?", "Bạn bị làm sao?"],
      2: ["Should or shouldn’t?", "Nên hay không nên?"],
      3: ["Could you do it?", "Em đã làm được chưa?"],
      4: ["le or al?", "le hay al?"],
      5: ["Is it healthy?", "Có tốt cho sức khỏe không?"],
      6: ["What exercise is it?", "Đây là môn gì?"],
    },
    covers: {
      1: { image: "assets/img/story-2.webp", title: "Oh no! What’s the matter, Max?", titleVi: "Ôi không! Max bị làm sao thế?", at: "50% 45%" },
      2: { image: "assets/img/no-cupcakes.webp", title: "Another cupcake? Should he?", titleVi: "Thêm bánh nữa ư? Có nên không?", at: "50% 45%" },
      3: { image: "assets/img/max-baby.webp", title: "Who is this tiny baby?", titleVi: "Em bé tí xíu này là ai?", at: "50% 40%" },
      4: { image: "assets/img/phonics-2.webp", title: "A dog in sandals, in a hospital bed?!", titleVi: "Chú chó đi dép nằm giường bệnh viện?!", at: "50% 45%" },
      5: { image: "assets/img/tip-exercise.webp", title: "What makes you strong and fit?", titleVi: "Điều gì giúp em khỏe và cân đối?", at: "50% 45%" },
      6: { image: "assets/img/go-swimming.webp", title: "What exercise do you do?", titleVi: "Em tập môn thể dục gì?", at: "50% 45%" },
      big: { image: "assets/img/ward.webp", title: "Can we make every teddy well?", titleVi: "Mình chữa khỏi cho mọi chú gấu được không?", at: "50% 45%" },
    },
    intro: { title: ["Today’s ward round", "Hôm nay mình học gì"],
      names: { checkup: ["Teddy check-up", "Khám cho gấu bông"], sounds: ["The sound sorter", "Phân loại âm"] },
      book: { song: "song", leaflet: "reading", radio: "listen", memo: "writing" } },
    goals: {
      1: [["I can name nine ways to feel ill.", "Em gọi tên được chín cách nói khi bị ốm."],
        ["I can ask What’s the matter? and answer I have a headache.", "Em hỏi được What’s the matter? và trả lời I have a headache."]],
      2: [["I can give advice with should and shouldn’t.", "Em cho lời khuyên được với should và shouldn’t."],
        ["I can choose good advice for an illness.", "Em chọn được lời khuyên tốt cho một bệnh."]],
      3: [["I can say what I could and couldn’t do when I was small.", "Em nói được điều em đã làm được và chưa làm được hồi nhỏ."],
        ["I can use toothache, stomach and temperature.", "Em dùng được toothache, stomach và temperature."]],
      4: [["I can read words that end in le and al.", "Em đọc được các từ tận cùng bằng le và al."],
        ["I can spell castle, table, animal and cereal.", "Em viết đúng castle, table, animal và cereal."]],
      5: [["I can read a leaflet of health tips.", "Em đọc được tờ thông tin về lời khuyên sức khỏe."],
        ["I can use healthy, fit, energy, sugar and calcium.", "Em dùng được healthy, fit, energy, sugar và calcium."]],
      6: [["I can join two ideas with because and so.", "Em nối được hai ý bằng because và so."],
        ["I can ask and answer What exercise do you do?", "Em hỏi và trả lời được What exercise do you do?"]],
    },
    review: {
      title: ["Ward round: what we learned", "Đi một vòng phòng bệnh: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Doctor’s check: I can …", "Bác sĩ kiểm tra: em làm được …"],
      done: ["Every teddy is well!", "Mọi chú gấu đã khỏe!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Plasters", "Đội Băng dán"], ["Thermometers", "Đội Nhiệt kế"]],
    flow: {
      1: ["cover", "intro", "words:act", "board", "story", "story-all", "structure", "grammar:quick", "recall", "spin", "lesson-review"],
      2: ["cover", "intro", "checkup", "words:reveal", "structure", "grammar", "yesno", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:zoom", "structure", "grammar:table", "song", "chat", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "sounds", "structure", "grammar:table", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:listen", "leaflet", "structure", "grammar:quick", "checks", "missing", "lesson-review"],
      6: ["cover", "intro", "words", "radio", "structure", "grammar", "memo", "match", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "checkup", "mystery", "odd", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack", pattern: "stack" },
      5: { word: "flip", quiz: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      checkup(P, ch) { checkup(P, ch); },   /* a toy patient's check-up: what's the matter? then tap the good advice */
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      leaflet(P, ch) { leaflet(P, ch); },
      radio(P, ch) { radio(P, ch); },
      memo(P, ch) { memo(P, ch); },
    },
    end: "Every teddy is well. The teddy hospital can close for today!", endVi: "Mọi chú gấu đã khỏe. Bệnh viện gấu bông đóng cửa nghỉ hôm nay được rồi!",
    home: "Holly’s Teddy Hospital",
  });
})();
