/* Arena Night, Family and Friends 5 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one period of the big game, and each period opens its own way.
   1 Jim’s big surprise    the first replay, act the phrases out, the rest of the replays, the whole story, who says it?,
                           the structure, quick lines, a flash game
   2 People of the game    hear each word before seeing it, opposites (win/lose, best/worst side by side), the structure,
                           the grammar as a pattern table, match, open the boxes
   3 It might happen!      a spotlight peek, half the words out of the blur, THE CHANCE-O-METER (will, might or won’t?),
                           spell the rest, the structure, the grammar block by block, yes or no, spin the wheel
   4 Team rules            the structure first, the rule, act the words out, the steps, ask and answer, put it in order,
                           guess the word (the teacher picks the letters)
   5 Just breathe          THE READING (guess first, close-ups of the body words, part by part, the whole text, were we right?),
                           the structure, the grammar as a pattern table, point to it, what’s missing
   6 Lily’s bike training  spell half the words, THE LISTENING (hear Lily, then fill in her profile card), hear the rest first,
                           the structure, the grammar block by block, odd one out, guess the word
   7 Meet the champion     every word on one board, THE WRITING (Kate’s notes become questions and answers), the structure,
                           quick lines, say it in English, a flash game
   8 Breathe in, breathe out  THE SONG (tap what you hear), the words out of the blur, the structure, the rule before its steps,
                           guess the sport from its rules, the lesson’s checks, Hawks against Lions
   The last quarter        the whole game on one slide, one review slide per period, the chance-o-meter, spin, mixed questions,
                           the can-do list, then the trophy
   Every period opens on a full-screen picture with an exciting title and today’s plan (four picture quarters), ends with its own
   review, and every picture-led slide shows its picture full height beside the words (immersive). The teacher’s tap decides in
   every game: a tapped answer is the class’s answer, a wrong one goes grey and the class tries again; Next still plays in order. */
(() => {
  const K = window.PeaKit, U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const L = (id) => U.lessons.find((x) => x.id === id);
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: reads its text aloud (the stage ignores clicks on buttons, so it never moves the show on) */
  const hear = (P, text, label = "Hear it", labelVi = "Nghe") => `<button type="button" class="an-hear" data-an-say="${P.esc(K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-an-say]"); if (b) K.say(b.dataset.anSay, { rate: 0.8 }); });
  const task = (P, en, viText) => `<p class="an-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const choice = (P, t, open, right, miss, value, text) => `<li class="${open ? (value === right ? "is-right" : "is-dim") : miss.has(value) ? "is-miss" : ""}"${open || miss.has(value) ? "" : t(value)}>${text}</li>`;

  /* ---------- Lesson 1: who says it? a line from the story, four names ---------- */
  const SAYS = [
    ["It’s a surprise!", "Libby", "story-1"], ["Yes! The Hawks are playing the Lions tonight.", "Ed", "story-2"],
    ["That’s Rosa Diaz, the captain! She’s waving at me!", "Jim", "story-3"], ["Jim, would you like to give the trophy to our captain?", "Coach", "story-6"],
  ];
  const NAMES = ["Jim", "Libby", "Ed", "Coach"];
  function whoSays(P, ch) {
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === SAYS[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Who says it?", SAYS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, who, pic] = SAYS[k], miss = M.of(k);
      return `<article class="pv-slide an-who">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Who says it? ${k + 1} / ${SAYS.length}`, "Ai nói câu này?")}
          <p class="an-quote">“${P.esc(P.nice(line))}”</p>
          <ul class="an-choices" data-hold>${NAMES.map((n) => choice(P, t, open, who, miss, n, n)).join("")}</ul>
          ${open ? task(P, `${who} says it!`, `${who} nói câu này!`) : task(P, miss.size ? "Not this one. Try again!" : "Tap the name.", miss.size ? "Chưa đúng. Thử lại nhé!" : "Chạm vào tên người nói.")}</div>
      </article>`;
    }, (f) => (f % 2 ? `${SAYS[Math.floor(f / 2)][1]} says it.` : SAYS[Math.floor(f / 2)][0]));
  }

  /* ---------- Lesson 2: opposites, side by side ---------- */
  const PAIRS = [["win", "thắng", "lose", "thua", "The Hawks won. The Lions lost."], ["the best", "tốt nhất", "the worst", "tệ nhất", "Rosa’s game was the best. The rain was the worst!"]];
  const PAIR_PICS = [["win", "lose"], ["best", "worst"]];
  function opposites(P, ch) {
    P.add(ch, "words", "Opposites", PAIRS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), both = ctx.f % 2 === 1, [a, aVi, b, bVi, line] = PAIRS[k];
      return `<article class="pv-slide an-opp">${P.kicker(`Opposites ${k + 1} / ${PAIRS.length}`, "Từ trái nghĩa")}
        <div class="an-opp-row">
          <figure class="an-opp-side"><img src="${img(PAIR_PICS[k][0])}" alt=""><figcaption><b>${P.esc(a)}</b><span lang="vi">${P.esc(aVi)}</span></figcaption></figure>
          <span class="an-opp-mark" aria-hidden="true">↔</span>
          <figure class="an-opp-side${both ? "" : " is-wait"}">${both ? `<img src="${img(PAIR_PICS[k][1])}" alt=""><figcaption><b>${P.esc(b)}</b><span lang="vi">${P.esc(bVi)}</span></figcaption>` : '<div class="an-opp-q" aria-hidden="true">?</div><figcaption><b>What’s the opposite?</b><span lang="vi">Từ trái nghĩa là gì?</span></figcaption>'}</figure>
        </div>
        ${both ? `<p class="an-line">${P.esc(P.nice(line))}</p>` : ""}
      </article>`;
    }, (f) => { const p = PAIRS[Math.floor(f / 2)]; return f % 2 ? `${p[0]}. ${p[2]}. ${p[4]}` : `${p[0]}. What’s the opposite?`; });
  }

  /* ---------- Lesson 3 and the last quarter: the chance-o-meter (will, might or won’t?) ---------- */
  const CHANCE = [
    { pic: "rain", clue: "Big grey clouds. Maybe rain… maybe not.", clueVi: "Mây xám to. Có thể mưa… cũng có thể không.", level: "might", line: "It might rain.", vi: "Trời có thể mưa." },
    { pic: "late", clue: "The bus is always on time, and it’s here now.", clueVi: "Xe buýt luôn đúng giờ, và xe đã đến rồi.", level: "won’t", line: "The bus won’t be late.", vi: "Xe buýt sẽ không bị trễ." },
    { pic: "score", clue: "Rosa is under the basket with the ball. Nobody is near her!", clueVi: "Rosa đứng ngay dưới rổ với quả bóng. Không ai ở gần chị ấy!", level: "will", line: "Rosa will score!", vi: "Rosa sẽ ghi điểm!" },
    { pic: "tired", clue: "It’s a very long race. Maybe you’ll be fine, maybe not.", clueVi: "Cuộc đua rất dài. Có thể em ổn, cũng có thể không.", level: "might", line: "You might get tired.", vi: "Em có thể bị mệt." },
    { pic: "snow", clue: "It’s a hot summer day.", clueVi: "Hôm nay là một ngày hè nóng nực.", level: "won’t", line: "It won’t snow.", vi: "Trời sẽ không có tuyết." },
  ];
  const LEVELS = [["won’t", "chắc chắn không"], ["might", "có thể"], ["will", "chắc chắn"]];
  const ANGLE = { "won’t": -70, might: 0, will: 70 };
  const meter = (level) => `<svg class="an-dial" viewBox="0 0 200 122" aria-hidden="true">
      <path class="an-arc is-no" d="M18 104a82 82 0 0 1 41-71"/><path class="an-arc is-maybe" d="M66 29a82 82 0 0 1 68 0"/><path class="an-arc is-yes" d="M141 33a82 82 0 0 1 41 71"/>
      <g class="an-needle${level ? "" : " is-idle"}" style="transform:rotate(${level ? ANGLE[level] : 0}deg)"><path d="M100 104V30"/></g><circle cx="100" cy="104" r="9" class="an-hub"/></svg>`;
  function chance(P, ch) {
    const list = ch.big ? [CHANCE[2], CHANCE[0]] : CHANCE;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === list[k].level) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "The chance-o-meter", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = list[k], miss = M.of(k);
      return `<article class="pv-slide an-chance">
        ${P.pic(img(c.pic))}
        <div class="pv-text">${P.kicker(`The chance-o-meter ${k + 1} / ${list.length}`, "Đồng hồ khả năng")}
          <p class="an-clue">${P.esc(P.nice(c.clue))}</p>${P.vi(c.clueVi)}
          <div class="an-meter">${meter(open ? c.level : "")}</div>
          <ul class="an-choices is-levels" data-hold>${LEVELS.map(([lv, lvVi]) => choice(P, t, open, c.level, miss, lv, `${P.esc(P.nice(lv))} <span lang="vi">${lvVi}</span>`)).join("")}</ul>
          ${open ? `<p class="an-line">${P.esc(P.nice(c.line))}</p>${P.vi(c.vi)}` : task(P, miss.size ? "Not this one. Try again!" : "Will it happen? Tap will, might or won’t.", miss.size ? "Chưa đúng. Thử lại nhé!" : "Có xảy ra không? Chạm will, might hoặc won’t.")}</div>
      </article>`;
    }, (f) => { const c = list[Math.floor(f / 2)]; return f % 2 ? c.line : c.clue; });
  }

  /* ---------- Lesson 5, the reading: guess first; part by part; the whole text; were we right? ---------- */
  const IDEAS = [
    ["Your lungs are in your chest.", "Phổi nằm trong ngực.", "lungs", true, "Your two lungs are in your chest."],
    ["Your heart is a muscle.", "Tim là một khối cơ.", "heart", true, "Your heart is a strong muscle."],
    ["Blood takes oxygen to your muscles.", "Máu mang ô-xy đến các cơ.", "blood", true, "The blood gives oxygen to your muscles."],
    ["Your heart beats more slowly when you run.", "Khi chạy, tim đập chậm hơn.", "run-fast", false, "When you run … your heart beats faster too."],
    ["You breathe in the waste gas.", "Em hít khí thải vào.", "breathe-out", false, "It takes a waste gas back to your lungs, and you breathe it out."],
  ];
  function readBefore(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const mine = new Set();
    const t = P.tap((k) => { if (mine.has(k)) mine.delete(k); else mine.add(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide an-guessfirst">${P.kicker("Before we read", "Trước khi đọc")}
        <div class="an-head"><p class="pv-call">Just breathe! What do you think is true?</p>${P.vi("Hãy hít thở! Em nghĩ điều nào đúng? Chạm vào điều em đoán là đúng.")}</div>
        <ul class="an-ideas" data-hold>${IDEAS.map(([en, viText, pic], k) => `<li class="${mine.has(String(k)) ? "is-on" : ""}"${t(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(P.nice(en))}</b><span lang="vi">${P.esc(viText)}</span></li>`).join("")}</ul>
      </article>`, () => "Just breathe! What do you think is true?");
  }
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Just breathe ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <p class="an-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}
            ${hear(P, p.en)}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.paras.map((p) => p.en).join(" ");
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide an-wholetext">${P.kicker("The whole text", "Cả bài đọc")}
        <div class="an-sheet"><p class="an-sheet-title">${P.esc(P.nice(R.title))}</p>${R.paras.map((p, i) => `<p><b>${i + 1}</b> ${P.esc(P.nice(p.en))}</p>`).join("")}${hear(P, all, "Hear it all", "Nghe cả bài")}</div>
      </article>`, () => R.title);
  }
  function readAfter(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if ((arg === "yes") === IDEAS[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Were we right?", IDEAS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, viText, pic, yes, proof] = IDEAS[k], miss = M.of(k);
      return `<article class="pv-slide an-readcheck">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Were we right? ${k + 1} / ${IDEAS.length}`, "Mình đoán đúng không?")}
          <p class="an-clue">True or false: ${P.esc(P.nice(en))}</p>${P.vi(`Đúng hay sai: ${viText}`)}
          <ul class="an-choices" data-hold>${choice(P, t, open, yes ? "yes" : "no", miss, "yes", "True")}${choice(P, t, open, yes ? "yes" : "no", miss, "no", "False")}</ul>
          ${open ? `<p class="an-proof">“${P.esc(P.nice(proof))}”</p>` : task(P, miss.size ? "Look back at the text. Try again!" : "Think back to the text.", miss.size ? "Nhớ lại bài đọc rồi thử lại nhé." : "Nhớ lại bài đọc nhé.")}</div>
      </article>`;
    }, (f) => { const r = IDEAS[Math.floor(f / 2)]; return f % 2 ? r[4] : r[0]; });
  }

  /* ---------- Lesson 6, the listening: hear Lily first, then fill in her profile card ---------- */
  const PF_LINE = [1, 3, 5, 5, 5, 7];   /* which line of the interview answers each field */
  function profile(P, ch) {
    const Li = ch.L && ch.L.listening;
    if (!Li) return;
    const all = Li.lines.map(([, en]) => en).join(" ");
    P.add(ch, "story", "Listen to Lily", 1, () => `<article class="pv-slide an-listen">
        ${P.pic(Li.image)}
        <div class="pv-text">${P.kicker("Listening", "Bài nghe")}
          <p class="pv-call">${P.esc(P.nice(Li.title))}</p>
          ${task(P, "Listen to Kate and Lily. What sport does Lily do?", "Nghe Kate và Lily. Lily chơi môn gì?")}
          ${hear(P, all, "Play the interview", "Nghe bài phỏng vấn")}</div>
      </article>`, () => "");
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === Li.profile[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Lily’s profile card", Li.profile.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, F = Li.profile[k], miss = M.of(k), line = Li.lines[PF_LINE[k]];
      return `<article class="pv-slide an-profile">
        <div class="an-card"><img src="${P.esc(Li.image)}" alt=""><p class="an-card-name">${P.esc(Li.who)}</p>
          <dl>${Li.profile.map((x, i) => `<div class="${i === k ? "is-now" : ""}"><dt>${P.esc(x.field)}</dt><dd>${i < k || (i === k && open) ? P.esc(P.nice(x.answer)) : "…"}</dd></div>`).join("")}</dl></div>
        <div class="pv-text">${P.kicker(`Profile card ${k + 1} / ${Li.profile.length}`, "Thẻ hồ sơ")}
          <p class="an-clue">${P.esc(F.field)}?</p>${P.vi(F.fieldVi)}
          <ul class="an-choices" data-hold>${[...F.options].sort().map((o) => choice(P, t, open, F.answer, miss, o, P.esc(P.nice(o)))).join("")}</ul>
          ${open ? `<p class="an-proof">${P.esc(line[0])}: “${P.esc(P.nice(line[1]))}”</p>` : `${hear(P, line[1], "Hear it again", "Nghe lại")}`}</div>
      </article>`;
    }, (f) => { const k = Math.floor(f / 2); return f % 2 ? Li.lines[PF_LINE[k]][1] : `${Li.profile[k].field}?`; });
  }

  /* ---------- Lesson 7, the writing: Kate’s notes become a question, then an answer ---------- */
  function interview(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    W.notes.forEach((n, k) => {
      P.add(ch, "check", `Notes ${k + 1}`, 3, (ctx) => `<article class="pv-slide an-notes">
          ${P.pic(n.image)}
          <div class="pv-text">${P.kicker(`Kate’s notes ${k + 1} / ${W.notes.length}`, "Ghi chú của Kate")}
            <p class="an-note">${P.esc(P.nice(n.note))}</p>
            ${ctx.f === 0 ? task(P, "What is Kate’s question? Say it.", "Câu hỏi của Kate là gì? Em nói thử.") : `<p class="an-q">Kate: ${P.esc(P.nice(n.q))}</p>${P.vi(n.qVi)}`}
            ${ctx.f === 1 ? task(P, "What does Nam answer? Say it in a full sentence.", "Nam trả lời thế nào? Nói thành câu đầy đủ.") : ""}
            ${ctx.f === 2 ? `<p class="an-a">Nam: ${P.esc(P.nice(n.a))}</p>${P.vi(n.aVi)}` : ""}</div>
        </article>`, (f) => (f === 1 ? n.q : f === 2 ? n.a : ""));
    });
    P.add(ch, "check", "Write your interview", 1, () => `<article class="pv-slide an-pad">${P.kicker("Your interview", "Bài phỏng vấn của em")}
        <div class="an-head"><p class="pv-call">Interview a friend about a sport.</p>${P.vi("Phỏng vấn một bạn về môn thể thao bạn ấy thích.")}</div>
        <div class="an-sheet is-pad"><p>When did you start <i>______</i>?</p><p>How often do you <i>______</i>?</p><p>What do you have to <i>______</i>?</p><p>What might you do next?</p></div>
      </article>`, () => "Interview a friend about a sport.");
  }

  /* ---------- Lesson 8: the song, and guess the sport from its rules ---------- */
  const SONG_PICS = { "breathe in": "breathe-in", "breathe out": "breathe-out", heart: "heart", lungs: "lungs", running: "running", exercise: "exercise" };
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide an-song">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
        <div class="an-head"><p class="pv-call">${P.esc(P.nice(G.title))}</p>
          ${ctx.f ? task(P, "Sing again. Breathe in and breathe out with the song!", "Hát lại. Hít vào, thở ra theo bài hát nhé!") : task(P, "Play the song. Tap the words you hear.", "Mở bài hát. Chạm vào từ em nghe thấy.")}</div>
        <ul class="an-ideas is-words" data-hold>${G.listenFor.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w)}><img src="${img(SONG_PICS[w] || "song")}" alt=""><b>${P.esc(P.nice(w))}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }
  function whichSport(P, ch) {
    const Lr = ch.L && ch.L.rules ? ch.L : L("8");
    const R = Lr.rules, M = P.misses(), names = R.map((r) => r.sport);
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === R[k].sport) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Guess the sport", R.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = R[k], miss = M.of(k);
      const pics = [r.sport, ...names.filter((x) => x !== r.sport).slice(k % 2, (k % 2) + 3)].sort();
      return `<article class="pv-slide an-sport">${P.kicker(`Guess the sport ${k + 1} / ${R.length}`, "Đoán môn thể thao")}
        <div class="an-head"><p class="an-rule">${P.esc(P.nice(r.rule))}</p>${P.vi(r.ruleVi)}</div>
        <ul class="an-ideas is-sports" data-hold>${pics.map((s) => { const w = Lr.words.find((x) => x.word === s);
          return `<li class="${open ? (s === r.sport ? "is-right" : "is-dim") : miss.has(s) ? "is-miss" : ""}"${open || miss.has(s) ? "" : t(s, s)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(s)}</b></li>`; }).join("")}</ul>
        ${open ? `<p class="an-line is-center">It’s ${P.esc(r.sport)}!</p>` : ""}
      </article>`;
    }, (f) => { const r = R[Math.floor(f / 2)]; return f % 2 ? `It’s ${r.sport}!` : r.rule; });
  }

  window.PeaPresent.start({
    chapter: "Period", chapterVi: "Hiệp",
    big: "The last quarter", bigVi: "Hiệp cuối",
    tints: ["gold", "crimson", "lime", "royal", "maple", "teal", "violet", "ember"],
    bigTint: "night",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.78,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["Who or what is it?", "Đây là ai hay cái gì?"],
      3: ["What might happen?", "Điều gì có thể xảy ra?"],
      4: ["What do you have to do?", "Em phải làm gì?"],
      5: ["What’s this part of the body?", "Đây là bộ phận nào của cơ thể?"],
      6: ["What is Lily doing?", "Lily đang làm gì?"],
      7: ["What’s this?", "Đây là gì?"],
      8: ["What sport is it?", "Đây là môn thể thao gì?"],
    },
    teams: [["Hawks", "Đội Diều Hâu"], ["Lions", "Đội Sư Tử"]],
    /* every period opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-2"), title: "Where are we going? It’s a surprise!", titleVi: "Mình đi đâu thế? Bí mật đấy!", at: "50% 40%" },
      2: { image: img("trophy"), title: "Who will lift the gold trophy?", titleVi: "Ai sẽ nâng chiếc cúp vàng?", at: "50% 45%" },
      3: { image: img("rain"), title: "Rain on game day?! It might happen!", titleVi: "Mưa vào ngày thi đấu?! Có thể lắm!", at: "50% 40%" },
      4: { image: img("get-up-early"), title: "Up at six? Rules are rules!", titleVi: "Dậy lúc sáu giờ? Nội quy là nội quy!", at: "50% 40%" },
      5: { image: img("run-fast"), title: "Why is your heart going boom-boom?", titleVi: "Vì sao tim em đập thình thịch?", at: "50% 40%" },
      6: { image: img("lily"), title: "Twenty kilometers before breakfast?!", titleVi: "Hai mươi cây số trước bữa sáng?!", at: "50% 45%" },
      7: { image: img("medal"), title: "Meet the gold medal champion!", titleVi: "Gặp nhà vô địch huy chương vàng!", at: "50% 40%" },
      8: { image: img("song"), title: "Breathe in… breathe out… and play!", titleVi: "Hít vào… thở ra… và chơi thôi!", at: "50% 45%" },
      big: { image: img("story-5"), title: "Last quarter! Can the Hawks win?", titleVi: "Hiệp cuối! Đội Diều Hâu có thắng không?", at: "50% 40%" },
    },
    intro: {
      title: ["Tonight’s game plan", "Kế hoạch trận đấu hôm nay"],
      names: { whosays: ["Who says it?", "Ai nói câu này?"], opposites: ["Opposites", "Từ trái nghĩa"], chance: ["The chance-o-meter", "Đồng hồ khả năng"],
        readbefore: ["Guess first", "Đoán trước"], readafter: ["Were we right?", "Đoán đúng không?"], whichsport: ["Guess the sport", "Đoán môn thể thao"] },
      book: { reading: "reading", profile: "listen", interview: "writing", song: "song" },   /* the book's own parts, so today's plan names what the slides hold */
    },
    /* the can-do lines that the unit review ticks, one period at a time */
    goals: {
      1: [["I can follow the story of the big game.", "Em hiểu được câu chuyện về trận đấu lớn."], ["I can say It’s a surprise! and I’d love to!", "Em nói được It’s a surprise! và I’d love to!"]],
      2: [["I can name eight sports words.", "Em gọi tên được tám từ về thể thao."], ["I can say win and lose, the best and the worst.", "Em nói được win/lose và the best/the worst."]],
      3: [["I can say what might happen.", "Em nói được điều có thể xảy ra."], ["I can choose will, might or won’t.", "Em chọn được will, might hay won’t."]],
      4: [["I can say what I have to do.", "Em nói được việc mình phải làm."], ["I can say what I had to do yesterday.", "Em nói được việc hôm qua mình đã phải làm."]],
      5: [["I can read about breathing and the heart.", "Em đọc hiểu được bài về hít thở và tim."]],
      6: [["I can fill in a cyclist’s profile card.", "Em điền được thẻ hồ sơ của tay đua xe đạp."], ["I can ask How often do you …?", "Em hỏi được How often do you …?"]],
      7: [["I can turn notes into questions and answers.", "Em biến được ghi chú thành câu hỏi và câu trả lời."]],
      8: [["I can sing Breathe in, breathe out.", "Em hát được bài Breathe in, breathe out."], ["I can say the rules of a sport.", "Em nói được luật của một môn thể thao."]],
    },
    review: {
      title: ["Game stats: what we learned", "Thống kê trận đấu: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Final buzzer: I can …", "Tiếng còi kết thúc: em làm được …"],
      done: ["The Hawks win! The trophy is ours!", "Đội Diều Hâu thắng! Chiếc cúp là của chúng ta!"],
      doneImage: img("story-6"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:act", "story-b", "story-all", "whosays", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "words:listen", "opposites", "structure", "grammar:table", "match", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words-a:reveal", "chance", "words-b:spell", "structure", "grammar", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "structure", "grammar-intro", "words:act", "grammar-steps", "chat", "order", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "readbefore", "words:zoom", "reading", "readafter", "structure", "grammar:table", "find", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:spell", "profile", "words-b:listen", "structure", "grammar", "odd", "guess", "lesson-review"],
      7: ["cover", "intro", "board", "interview", "structure", "grammar:quick", "recall", "flash", "lesson-review"],
      8: ["cover", "intro", "song", "words:reveal", "structure", "grammar-intro", "grammar-steps", "whichsport", "checks", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "chance", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "stack" },
      7: { gram: "flip" },
      8: { word: "flip", gram: "stack" },
    },
    kinds: {
      whosays(P, ch) { whoSays(P, ch); },          /* Period 1: a line from the story, which of four people says it? */
      opposites(P, ch) { opposites(P, ch); },      /* Period 2: win ↔ lose, the best ↔ the worst, side by side */
      chance(P, ch) { chance(P, ch); },            /* the unit's own slide: the chance-o-meter, will, might or won’t? */
      readbefore(P, ch) { readBefore(P, ch); }, reading(P, ch) { reading(P, ch); }, readafter(P, ch) { readAfter(P, ch); },
      profile(P, ch) { profile(P, ch); },          /* Period 6: hear Lily, then fill in her profile card */
      interview(P, ch) { interview(P, ch); },      /* Period 7: Kate’s notes become questions and answers */
      song(P, ch) { song(P, ch); }, whichsport(P, ch) { whichSport(P, ch); },
    },
    end: "What a game! Great work, Hawks fans!", endVi: "Trận đấu tuyệt vời! Các cổ động viên Diều Hâu giỏi lắm!",
    home: "Arena Night",
  });
})();
