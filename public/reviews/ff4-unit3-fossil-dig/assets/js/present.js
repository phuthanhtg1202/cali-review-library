/* The Fossil Dig, Family and Friends 4 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js
   (covers, today's plan, immersive pictures, lesson reviews, the unit review and the games come from there);
   this file adds the unit's own slides. Each lesson is a dig square and runs its own way:
   1 The roaring dinosaur  the first story panel, half the words zoomed out of a close-up, the rest of the story, the
                           other words acted out, ask and answer, quick lines, yes or no, mystery boxes
   2 No school today       words out of the blur, the rules built block by block, the brush tray (present → past → didn’t),
                           odd one out, spin the wheel
   3 Where did you go?     hear each word first, the song, the missing word, the pattern table, the interview cards, match
   4 Phone, photo, frog    spell the words, the chant, quick rules, f or ph?, what’s missing
   5 Dinosaur facts        spotlight peek, all words on a board, guess before reading, the four paragraphs, were you right?,
                           match the halves, the pattern table, point to it
   6 Our weekend trips     act the words, listen and order, who went where?, quick lines, feelings or instructions?,
                           write a trip, two teams
   Big dig                 every square on one slide, lift the twelve sand squares, spin, each square again, two teams, I can
   Icons are drawn by the kit; every picture is a file under assets/img/ with its prompt in ART-PROMPTS.md. */
(() => {
  const U = window.PEA_UNIT;
  const lessonOf = (id) => U.lessons.find((L) => L.id === String(id));
  const TICK = '<svg class="pv-mini-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  const CROSS = '<svg class="pv-mini-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* ---------- a question with two or three choices: the tapped one is judged, Next shows the answer ---------- */
  function choiceSlide(P, ch, part, label, list, draw, speak) {
    const picked = list.map(() => new Set());
    const pick = P.tap((arg) => { const [k, j] = String(arg).split("-").map(Number); picked[k].add(j); P.redraw(); });
    P.add(ch, part, label, list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1;
      const choices = `<ul class="pv-choices" data-hold>${list[k].choices.map((c, j) => {
        const right = c === list[k].answer, hit = picked[k].has(j) || (shown && right);
        return `<li><button type="button"${pick(`${k}-${j}`, c)} class="${hit ? (right ? "is-right" : "is-wrong") : ""}">${P.esc(c)}${hit ? (right ? TICK : CROSS) : ""}</button></li>`;
      }).join("")}</ul>`;
      const body = draw(list[k], k, shown), pic = (body.match(/<figure[\s\S]*?<\/figure>/) || [""])[0];
      return `<article class="pv-slide pv-choice">${pic ? `${pic}<div class="pv-text">${body.replace(pic, "")}${choices}</div>` : `${body}${choices}`}</article>`;
    }, (f) => speak(list[Math.floor(f / 2)], f % 2 === 1));
  }

  /* ---------- Lesson 2: the brush tray, a verb under sand, brushed to its past, then didn’t ---------- */
  function brush(P, ch) {
    const rows = [["go", "went", "to the museum", "to school"], ["see", "saw", "dinosaurs", "fish"], ["buy", "bought", "a model", "a postcard"], ["eat", "ate", "sandwiches outside", "inside"]];
    const vis = [["Chúng mình đã đến bảo tàng.", "Chúng mình không đi học."], ["Chúng mình đã thấy khủng long.", "Chúng mình không thấy cá."], ["Chúng mình đã mua mô hình.", "Chúng mình không mua bưu thiếp."], ["Chúng mình đã ăn bánh mì kẹp ở ngoài.", "Chúng mình không ăn bên trong."]];
    const pics = ["went", "saw", "bought", "ate"].map((n) => `assets/img/${n}.webp`);
    const said = rows.map(([verb, past, yes, no]) => [`We ${verb} ${yes}.`, `We ${past} ${yes}.`, `We didn’t ${verb} ${no}.`]);
    P.add(ch, "grammar", "The brush tray", rows.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, [verb, past, yes, no] = rows[k];
      const ask = ["It happened yesterday. Brush the sand! What is the past?", "We did it. Now say we didn’t.", "didn’t + the verb we know."][s];
      const word = s === 1 ? `<span class="pv-sand is-brushed"><s>${verb}</s> → <b>${past}</b></span>` : `<span class="pv-sand${s === 2 ? " is-covered" : ""}">${verb}</span>`;
      return `<article class="pv-slide pv-brush">
        <figure class="pv-pic is-photo"><img src="${pics[k]}" alt=""></figure>
        <div class="pv-text">${P.kicker(`The brush tray ${k + 1} / ${rows.length}`, "Khay phủi cát")}
          <p class="pv-ask">${P.esc(ask)}</p>${word}
          <p class="pv-line"><span class="pv-chip b-who">We</span>${s === 2 ? `<span class="pv-chip b-be">didn’t</span>` : ""}<span class="pv-chip b-key">${s === 1 ? past : verb}</span><span class="pv-chip b-plain">${s === 2 ? no : yes}.</span></p>
          ${s ? P.vi(vis[k][s - 1]) : ""}
        </div></article>`;
    }, (f) => said[Math.floor(f / 3)][f % 3]);
  }

  /* ---------- the song and the chant: one line lit at a time, then all together ---------- */
  function verses(P, ch, key, label) {
    const S = lessonOf(ch.id)[key], n = S.lines.length;
    P.add(ch, "story", label, n + 1, (ctx) => `<article class="pv-slide pv-verse">
        <h2 class="pv-head">${P.esc(S.title)} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
        <ol data-n="${n}">${S.lines.map(([en, vi], k) => `<li class="${k === ctx.f ? "is-now" : ""}"><span>${P.esc(P.nice(en))}</span>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol>
        ${ctx.f === n ? `<p class="pv-ask">${key === "song" ? "Half the class asks, half answers!" : "Clap on every f sound!"} <span lang="vi">${key === "song" ? "Một nửa lớp hỏi, một nửa trả lời!" : "Vỗ tay mỗi khi nghe âm /f/!"}</span></p>` : ""}</article>`,
    (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }
  function songgap(P, ch) {
    const list = lessonOf(ch.id).song.gaps.map((g, i) => ({ ...g, choices: i % 2 ? [g.other, g.answer] : [g.answer, g.other] }));
    choiceSlide(P, ch, "check", "Missing word", list,
      (g, k, shown) => `${P.kicker(`Missing word ${k + 1} / ${list.length}`, "Từ còn thiếu")}
        <p class="pv-prompt">${P.esc(g.line).replace("___", shown ? `<b class="pv-filled">${P.esc(g.answer)}</b>` : `<span class="pv-gap" aria-label="blank"></span>`)}</p>`,
      (g, shown) => (shown ? g.line.replace("___", g.answer) : ""));
  }

  /* ---------- Lesson 3: interview cards, a question, the class answers, one answer shown ---------- */
  function interview(P, ch) {
    const cards = [
      ["Where did you go on Saturday?", "Thứ Bảy em đã đi đâu?", "I went to the park.", "ship"],
      ["What did you see?", "Em đã thấy gì?", "I saw old paintings.", "painting"],
      ["What did you eat?", "Em đã ăn gì?", "I ate a sandwich.", "sandwich"],
      ["Who did you see?", "Em đã gặp ai?", "I saw my friend Ben.", "trip"],
      ["Did you buy anything?", "Em có mua gì không?", "Yes, I did. I bought a pin.", "pin"],
      ["Did you have a good day?", "Em có vui không?", "Yes, I did!", "lunchtime"],
    ];
    P.add(ch, "check", "Interview", cards.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), [q, qv, a, img] = cards[k];
      return `<article class="pv-slide pv-interview">
        <figure class="pv-pic is-photo"><img src="assets/img/${img}.webp" alt=""></figure>
        <div class="pv-text">${P.kicker(`Interview ${k + 1} / ${cards.length}`, "Phỏng vấn bạn")}
          <p class="pv-big">${P.esc(P.nice(q))}</p>${P.vi(qv)}
          ${ctx.f % 2 ? `<p class="pv-answer">${P.esc(P.nice(a))}</p><p class="pv-ask">Now ask a friend! <span lang="vi">Giờ hỏi một bạn nhé!</span></p>` : ""}
        </div></article>`;
    }, (f) => (f % 2 ? cards[Math.floor(f / 2)][2] : cards[Math.floor(f / 2)][0]));
  }

  /* ---------- Lesson 4: f or ph? ---------- */
  function sorting(P, ch) {
    const list = P.shuffle(P.wordsOf(ch)).slice(0, 6).map((w) => ({ ...w, choices: ["f", "ph"], answer: w.sound }));
    choiceSlide(P, ch, "check", "f or ph?", list,
      (w, k, shown) => `${P.kicker(`f or ph? ${k + 1} / ${list.length}`, "Viết bằng f hay ph?")}
        <figure class="pv-pic is-photo"><img src="${w.image}" alt=""></figure>
        <p class="pv-big">${shown ? P.esc(w.word) : P.esc(w.vi)}</p>`,
      (w) => w.word);
  }

  /* ---------- Lesson 5: guess, read, check, match the halves ---------- */
  function guessFirst(P, ch) {
    const R = lessonOf(ch.id).reading, list = R.ideas;
    P.add(ch, "story", "Before we read", list.length + 1, (ctx) => `<article class="pv-slide pv-verse">
        <h2 class="pv-head">True or false? Thumbs up or down! <span lang="vi">Đúng hay sai? Giơ ngón cái lên hoặc xuống!</span></h2>
        <ol data-n="${list.length}">${list.map((d, k) => (k < ctx.f || ctx.f === list.length ? `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><span>${P.esc(d.line)}</span>${P.vi(d.vi)}</li>` : "")).join("")}</ol></article>`,
    (f) => (f && f <= list.length ? list[f - 1].line : ""));
  }
  function paragraphs(P, ch) {
    const R = lessonOf(ch.id).reading;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          <figure class="pv-pic is-photo"><img src="${p.image}" alt=""></figure>
          <div class="pv-text">${P.kicker(`Dinosaur facts ${k + 1} / ${R.parts.length}`, "Bài đọc")}
            <h2 class="pv-head">${P.esc(p.heading)}</h2><p class="pv-para">${P.esc(p.en)}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`,
      (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-whole">
        <h2 class="pv-head">${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <div>${R.parts.map((p) => `<section><h3>${P.esc(p.heading)}</h3><p>${P.esc(p.en)}</p></section>`).join("")}</div></article>`,
    () => R.parts.map((p) => p.en).join(" "));
  }
  function proof(P, ch) {
    const R = lessonOf(ch.id).reading;
    const list = R.ideas.map((d) => ({ ...d, choices: ["True", "False"], answer: d.yes ? "True" : "False" }));
    choiceSlide(P, ch, "check", "Were you right?", list,
      (d, k, shown) => `${P.kicker(`Were you right? ${k + 1} / ${list.length}`, "Em đoán đúng không?")}
        <p class="pv-prompt">${P.esc(d.line)}</p>${P.vi(d.vi)}${shown ? `<p class="pv-passage">${P.esc(R.parts[d.proof].en)}</p>` : ""}`,
      (d, shown) => (shown ? R.parts[d.proof].en : d.line));
  }
  function halves(P, ch) {
    const R = lessonOf(ch.id).reading;
    const list = R.halves.map((h, i) => { const three = [h.end, ...h.others]; return { ...h, answer: h.end, choices: [i % 3, (i + 1) % 3, (i + 2) % 3].map((k) => three[k]) }; });
    choiceSlide(P, ch, "check", "Match the halves", list,
      (h, k, shown) => `${P.kicker(`Match the halves ${k + 1} / ${list.length}`, "Nối hai nửa câu")}
        <p class="pv-prompt">${P.esc(h.start)} ${shown ? `<b class="pv-filled">${P.esc(h.end)}</b>` : "…"}</p>`,
      (h, shown) => (shown ? `${h.start} ${h.end}` : h.start));
  }

  /* ---------- Lesson 6: listen and order, then who went where ---------- */
  function listenOrder(P, ch) {
    const S = lessonOf(ch.id).listening, said = S.script.map((l) => l.replace(/^\w+: /, ""));
    const order = [];
    const pick = P.tap((id) => { const p = S.pictures.find((x) => x.id === id); if (p && !order.includes(id) && p.order === order.length + 1) { order.push(id); P.redraw(); } });
    P.add(ch, "story", "Listen", 2, (ctx) => `<article class="pv-slide pv-hear">
        <h2 class="pv-head">${ctx.f ? "Tap the pictures in the order you hear them." : "Listen. Four friends talk about their trips."} <span lang="vi">${ctx.f ? "Chạm tranh theo đúng thứ tự em nghe." : "Nghe bốn bạn kể về chuyến đi."}</span></h2>
        <ul data-hold>${S.pictures.map((p) => { const n = order.indexOf(p.id); return `<li><button type="button"${pick(p.id, `Picture ${p.id}`)} class="${n >= 0 ? "is-right" : ""}"><img src="${p.image}" alt=""><b>${p.id}</b><span class="pv-ordnum">${n >= 0 ? n + 1 : ""}</span></button></li>`; }).join("")}</ul></article>`,
    () => said.join(" "));
    P.add(ch, "story", "The order", S.pictures.length, (ctx) => {
      const sorted = [...S.pictures].sort((a, b) => a.order - b.order);
      return `<article class="pv-slide pv-wrap"><h2 class="pv-head">Who went where? <span lang="vi">Bạn nào đi đâu?</span></h2>
        <ul data-n="${sorted.length}">${sorted.map((p, k) => `<li class="${k === ctx.f ? "is-now" : ""}"><img src="${p.image}" alt=""><b>${k <= ctx.f ? `${k + 1}. ${P.esc(p.en)}` : "?"}</b></li>`).join("")}</ul></article>`;
    }, (f) => [...S.pictures].sort((a, b) => a.order - b.order)[f].en);
  }
  function whoWent(P, ch) {
    const list = lessonOf(ch.id).listening.speaking, asks = ["Where did Jane go? What did she like?", "Where did Simon go? What did he like?", "Where did Lisa go? What did she like?", "Where did Max go? What did he like?"];
    P.add(ch, "check", "Ask and answer", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, t = list[k];
      return `<article class="pv-slide pv-interview">
        <figure class="pv-pic is-photo"><img src="${t.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Ask and answer ${k + 1} / ${list.length}`, "Hỏi và trả lời")}
          <p class="pv-big">${P.esc(asks[k])}</p>${shown ? `<p class="pv-answer">${P.esc(t.en)}</p>${P.vi(t.vi)}` : ""}</div></article>`;
    }, (f) => (f % 2 ? list[Math.floor(f / 2)].en : asks[Math.floor(f / 2)]));
  }
  function bangs(P, ch) {
    const list = lessonOf(ch.id).writing.bangs.map((b) => ({ ...b, choices: ["Feeling", "Instruction"], answer: b.kind === "F" ? "Feeling" : "Instruction" }));
    choiceSlide(P, ch, "check", "Feeling or instruction?", list,
      (b, k) => `${P.kicker(`Why the ! ? ${k + 1} / ${list.length}`, "Cảm xúc hay lời nhắc?")}<p class="pv-prompt">${P.esc(P.nice(b.line))}</p>`,
      (b) => b.line);
  }
  const CHOSEN = {};
  function writing(P, ch) {
    const W = lessonOf(ch.id).writing;
    const choose = P.tap((arg) => { const [i, j] = String(arg).split("-").map(Number); CHOSEN[i] = W.frames[i].options[j]; P.redraw(); });
    P.add(ch, "story", "Writing", 2, (ctx) => `<article class="pv-slide pv-write">
        <h2 class="pv-head">${P.esc(W.title)} <span lang="vi">${P.esc(ctx.f ? "Chép đoạn văn vào vở, nhớ dấu chấm than!" : "Cả lớp chọn từ cho đoạn văn.")}</span></h2>
        <ol data-n="${W.frames.length}" data-hold>${W.frames.map((f, i) => `<li><span>${P.esc(P.nice(f.before))} <b>${P.esc(CHOSEN[i] || "______")}</b>${P.esc(f.after)}</span>
          ${ctx.f ? "" : `<span class="pv-opts">${f.options.map((o, j) => `<button type="button"${choose(`${i}-${j}`, o)}>${P.esc(o)}</button>`).join("")}</span>`}</li>`).join("")}</ol></article>`,
    (f) => (f ? W.frames.map((x, i) => `${x.before} ${CHOSEN[i] || x.options[0]}${x.after}`).join(" ") : ""));
  }

  /* ---------- the big dig: say a sentence, lift a square of sand ---------- */
  function digpit(P, ch) {
    const items = U.collect.items, n = items.length;
    P.add(ch, "recap", "Lift the sand", n + 1, (ctx) => `<article class="pv-slide pv-pit">
        <h2 class="pv-head">${ctx.f === n ? "The dinosaur is complete!" : "Say a sentence with the past verb. Lift a square!"} <span lang="vi">${ctx.f === n ? "Con khủng long đã hoàn chỉnh!" : "Nói một câu với động từ quá khứ để nhấc một ô cát!"}</span></h2>
        <div class="pv-pitbox"><img src="${U.final.stop}" alt="">
          <ol>${items.map((it, k) => (k < ctx.f ? `<li class="is-dug"><b>${P.esc(it.word)}</b></li>` : `<li><span>${k + 1}</span></li>`)).join("")}</ol></div></article>`,
    (f) => (f === 0 ? "" : f === n ? U.collect.cheerAll : items[f - 1].word));
  }

  window.PeaPresent.start({
    chapter: "Dig square", chapterVi: "Ô đào",
    big: "Big dig", bigVi: "Buổi đào lớn",
    tints: ["sand", "plum", "coral", "berry", "leaf", "jungle"],
    bigTint: "night",
    asks: {
      1: ["What’s in the museum?", "Trong bảo tàng có gì?"],
      2: ["What did they do?", "Họ đã làm gì?"],
      3: ["What did you take on the trip?", "Em mang gì trong chuyến đi?"],
      4: ["f or ph?", "f hay ph?"],
      5: ["What’s this word?", "Từ này là gì?"],
      6: ["Where did they go?", "Các bạn đã đi đâu?"],
    },
    calm: true,
    immersive: true,
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Did that dinosaur just roar?!", titleVi: "Con khủng long vừa gầm lên à?!" },
      2: { image: "assets/img/cover-2.webp", title: "No school today!", titleVi: "Hôm nay không phải đi học!" },
      3: { image: "assets/img/cover-3.webp", title: "Where did you go?", titleVi: "Em đã đi đâu?" },
      4: { image: "assets/img/cover-4.webp", title: "A frog with a phone?", titleVi: "Ếch mà có điện thoại?" },
      5: { image: "assets/img/cover-5.webp", title: "Where did the dinosaurs go?", titleVi: "Khủng long đã đi đâu?" },
      6: { image: "assets/img/cover-6.webp", title: "Four trips, four friends", titleVi: "Bốn chuyến đi, bốn người bạn" },
      big: { image: "assets/img/hero.webp", title: "Rebuild the dinosaur!", titleVi: "Ghép lại con khủng long!", at: "62% 50%" },
    },
    teams: [["T-Rex team", "Đội T-Rex"], ["Raptor team", "Đội Raptor"]],
    intro: {
      title: ["Today we will…", "Hôm nay mình sẽ…"],
      names: {
        brush: ["Brush tray", "Khay phủi cát"], songgap: ["Missing word", "Từ còn thiếu"], interview: ["Interview", "Phỏng vấn"],
        sorting: ["f or ph?", "f hay ph?"], proof: ["Were you right?", "Đoán đúng không?"], halves: ["Match the halves", "Nối nửa câu"],
        whowent: ["Ask and answer", "Hỏi và trả lời"], bangs: ["Feeling or instruction?", "Cảm xúc hay lời nhắc?"],
      },
      book: { chant: "chant", song: "song", guessfirst: "reading", paragraphs: "reading", listen: "listen", writing: "writing" },
    },
    goals: {
      1: [["I can say ten museum words.", "Em nói được mười từ về bảo tàng."], ["I can tell the story of the roaring dinosaur.", "Em kể được chuyện con khủng long biết gầm."]],
      2: [["I can say special past verbs: went, saw, bought.", "Em nói được động từ quá khứ bất quy tắc: went, saw, bought."], ["I can say what we didn’t do.", "Em nói được việc mình đã không làm."]],
      3: [["I can ask Did you…? and Where did you…?", "Em hỏi được Did you…? và Where did you…?"], ["I can sing the trip song.", "Em hát được bài hát chuyến đi."]],
      4: [["I can read words with f and ph.", "Em đọc được từ có f và ph."], ["I can say the frog chant.", "Em đọc được bài chant chú ếch."]],
      5: [["I can read about dinosaurs.", "Em đọc hiểu bài về khủng long."], ["I can say why the dinosaurs disappeared.", "Em nói được vì sao khủng long biến mất."]],
      6: [["I can say where my friends went.", "Em kể được các bạn đã đi đâu."], ["I can use exclamation marks.", "Em dùng được dấu chấm than."]],
    },
    review: { title: ["Six dig squares", "Sáu ô đào"], done: ["You dug up the whole dinosaur!", "Cả lớp đã đào được cả con khủng long!"] },
    flow: {
      1: ["cover", "intro", "story-a", "words-a:zoom", "story-b", "words-b:act", "structure", "chat", "grammar:quick", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:reveal", "structure", "grammar", "brush", "odd", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "songgap", "structure", "grammar:table", "interview", "match", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar:quick", "sorting", "missing", "lesson-review"],
      5: ["cover", "intro", "peek", "board", "guessfirst", "paragraphs", "proof", "halves", "structure", "grammar:table", "find", "lesson-review"],
      6: ["cover", "intro", "words:act", "listen", "whowent", "structure", "grammar:quick", "bangs", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "digpit", "spin", "review", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "flip" },
      2: { quiz: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      brush, songgap, interview, sorting, paragraphs, proof, halves, bangs, writing, digpit,
      song(P, ch) { verses(P, ch, "song", "Song"); },
      chant(P, ch) { verses(P, ch, "chant", "Chant"); },
      guessfirst: guessFirst,
      listen: listenOrder,
      whowent: whoWent,
    },
    end: "You dug up the whole dinosaur. Well done!", endVi: "Cả lớp đã đào được cả con khủng long. Giỏi quá!",
    home: "The Fossil Dig",
  });
})();
