/* City Heroes, Family and Friends 1 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one hour on the town-hall clock, and each hour runs its own way.
   8 am   He’s a hero!         act the jobs out first, the story, the whole story on one poster, who can help?, the structure,
                               quick lines, a flash game
   10 am  Is she a cook?       the structure first, the grammar built block by block, every helper on one board,
                               who’s behind the shapes? (yes or no, then the shapes slide open), yes or no, mystery boxes
   12 noon Two kind doctors    a spotlight peek, close-ups, the song (tap each job when it is sung, then sing and act),
                               the structure, the grammar as a pattern table, match, spin the wheel
   2 pm   Mom, nurse, orange…  hear each word first, letter stops (hear it, pick its first letter), the chant line by line,
                               the structure, the steps, odd one out, guess the word
   4 pm   Milly’s family       spell the words, the reading (guess the jobs, read part by part with one thing to find, the whole
                               text, whose job?, check the guesses), the structure, quick lines, put it in order, what’s missing
   6 pm   Who’s who in town?   the words out of the blur, the listening (hear a person, pick the job), the structure, the
                               grammar as a pattern table, ask and answer, the writing (capital letter and period, then my family), two teams
   Hero wall                   the town map (every hour on one slide), one review slide per hour, who’s behind the shapes?,
                               spin, mixed questions, then the thank-you badges tick every hour
   Every hour opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with its
   own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
  const IMG = (name) => `assets/img/${name}.webp`;
  const JOBS = { teacher: ["teacher", "giáo viên"], student: ["student", "học sinh"], cook: ["cook", "đầu bếp"], firefighter: ["firefighter", "lính cứu hỏa"],
    pilot: ["pilot", "phi công"], doctor: ["doctor", "bác sĩ"], "police officer": ["police-officer", "cảnh sát"], farmer: ["farmer", "nông dân"],
    mailman: ["mailman", "người đưa thư"], zookeeper: ["zookeeper", "người chăm sóc thú"], nurse: ["nurse", "y tá"] };
  const jobImg = (job) => IMG((JOBS[job] || [job])[0]);
  const task = (P, missed, en, viText) => `<p class="ch-task">${P.esc(missed ? TRY[0] : en)}</p>${P.vi(missed ? TRY[1] : viText)}`;
  const hearBtn = (P, attrs, en = "Hear it", viText = "Nghe") => `<span class="ch-hear"${attrs}>${EAR}<span>${P.esc(en)} <span lang="vi">${P.esc(viText)}</span></span></span>`;
  const tile = (P, src, name, cls, attrs, label = "") => `<li class="pv-tile${cls}"${attrs}><img src="${P.esc(src)}" alt="">${name ? `<span class="pv-tile-name${P.sizeOf(name)}">${P.esc(P.nice(name))}</span>` : ""}${label}</li>`;

  /* ---------- 8 am: who can help? A problem in town, four helpers; tap the one who helps ---------- */
  const HELP = [
    ["Billy’s ball is in a tall tree.", "Quả bóng của Billy mắc trên cây cao.", "firefighter", "A firefighter! He’s a hero!", "Lính cứu hỏa! Chú ấy là người hùng!"],
    ["Billy is hungry. He wants a bun.", "Billy đói. Em ấy muốn ăn bánh.", "cook", "A cook! She’s a cook.", "Đầu bếp! Cô ấy là đầu bếp."],
    ["We want to fly in a plane.", "Chúng mình muốn đi máy bay.", "pilot", "A pilot! He’s a pilot.", "Phi công! Chú ấy là phi công."],
    ["We want to read and write.", "Chúng mình muốn học đọc và viết.", "teacher", "A teacher! She’s a teacher.", "Giáo viên! Cô ấy là giáo viên."],
  ];
  function whoHelps(P, ch) {
    const opts = ["teacher", "cook", "firefighter", "pilot"];
    const M = P.misses(), t = P.tap((job) => { const k = Math.floor(show().pos.f / 2); if (job === HELP[k][2]) { M.clear(k); show().next(); } else M.add(k, job); });
    P.add(ch, "check", "Who can help?", HELP.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, viText, right, line, lineVi] = HELP[k], miss = M.of(k);
      return `<article class="pv-slide pv-whohelps">
        <div class="pv-check-head"><p class="pv-call">${P.esc(P.nice(en))}</p>${P.vi(viText)}</div>
        ${open ? P.gridOpen(opts.map((j) => ({ image: jobImg(j) })), 4) : P.hold(P.gridOpen(opts.map((j) => ({ image: jobImg(j) })), 4))}${opts.map((j) => {
          const cls = open ? (j === right ? " is-lit" : " is-done") : miss.has(j) ? " is-miss" : "";
          return tile(P, jobImg(j), open && j === right ? j : "", cls, open || miss.has(j) ? "" : t(j, j)); }).join("")}</ul>
        ${open ? `<p class="pv-verdict is-yes${ctx.fresh ? " is-new" : ""}"><span>${P.ICON.check}</span>${P.esc(P.nice(line))}</p>${P.vi(lineVi)}` : task(P, miss.size, "Who can help?", "Ai giúp được?")}
      </article>`;
    }, (f) => { const r = HELP[Math.floor(f / 2)]; return f % 2 ? r[3] : `${r[0]} Who can help?`; });
  }

  /* ---------- the unit's own slide: who's behind the shapes? Is he a …? Yes or no, then the shapes slide open ---------- */
  function helper(P, ch) {
    const all = P.K.data.guesses || [];
    const list = ch.big ? [all[7], all[1], all[5]].filter(Boolean) : all.slice(0, 5);
    if (!list.length) return;
    const M = P.misses(), t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if ((v === "yes") === list[k].right) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Who’s behind the shapes?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-helper${open ? " is-open" : ""}">
        ${P.pic(r.image)}
        <div class="pv-text">
          <p class="pv-ask">${P.esc(P.nice(r.q))}</p>${P.vi(r.qVi)}
          ${open ? `<p class="pv-verdict ${r.right ? "is-yes" : "is-no"}${ctx.fresh ? " is-new" : ""}"><span>${r.right ? P.ICON.check : P.ICON.cross}</span>${P.esc(P.nice(r.a.split(". ")[0]))}.</p>
              <p class="ch-answer">${P.esc(P.nice(r.a.split(". ").slice(1).join(". ")))}</p>${P.vi(r.aVi)}`
            : `<div class="pv-yn" data-hold>${[["yes", `Yes, ${r.he} is.`, P.ICON.check], ["no", `No, ${r.he} isn’t.`, P.ICON.cross]].map(([v, en, ic]) => `<span class="pv-yn-b is-${v}${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v)}>${ic}${P.esc(P.nice(en))}</span>`).join("")}</div>
              ${task(P, miss.size, "Guess! Then the shapes open.", "Đoán xem! Rồi các hình sẽ mở ra.")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r.a : r.q; });
  }

  /* ---------- 12 noon: the song. Tap each job when it is sung; then sing again and act each helper out ---------- */
  const ACTS = { doctor: ["Listen to a heart.", "Nghe tim đập."], "police officer": ["Hold up your hand: stop!", "Giơ tay lên: dừng lại!"], farmer: ["Dig in the field.", "Cuốc đất ngoài đồng."],
    mailman: ["Give a letter.", "Đưa một lá thư."], zookeeper: ["Feed an animal.", "Cho thú ăn."] };
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const heard = new Set();
    const t = P.tap((job) => { if (heard.has(job)) heard.delete(job); else heard.add(job); P.redraw(); });
    P.add(ch, "story", "Song: listen for the jobs", 1, () => `<article class="pv-slide pv-songcard">
        ${P.pic(G.image)}
        <div class="pv-text">
          <p class="pv-big is-long">${P.esc(P.nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="ch-task">Student Book page ${P.esc(G.page)}. Play the song. Tap each job when you hear it.</p>${P.vi(`Mở sách trang ${G.page}. Mở bài hát. Nghe thấy nghề nào thì chạm vào nghề đó.`)}
          <ul class="ch-jobs" data-hold>${G.listenFor.map((job) => `<li class="${heard.has(job) ? "is-on" : ""}"${t(job, job)}><img src="${P.esc(jobImg(job))}" alt=""><b>${P.esc(job)}</b>${heard.has(job) ? `<i>${STAR}</i>` : ""}</li>`).join("")}</ul></div>
      </article>`, () => G.title);
    const order = G.listenFor.map((_, k) => k);
    const a = P.tap((k) => { if (P.bring(order, Number(k), show().pos.f)) show().next(); });
    P.add(ch, "story", "Song: sing and act", G.listenFor.length + 1, (ctx) => {
      const now = ctx.f ? G.listenFor[order[ctx.f - 1]] : "";
      return `<article class="pv-slide pv-songact">
        <div class="pv-check-head"><p class="pv-call">${ctx.f ? `${P.esc(P.cap(now))}: ${P.esc(ACTS[now][0])}` : "Sing again and act it out!"}</p>${P.vi(ctx.f ? ACTS[now][1] : "Hát lại và làm động tác nhé! Chạm vào người được hát đến.")}</div>
        ${P.hold(P.gridOpen(G.listenFor.map((j) => ({ image: jobImg(j) })), 5))}${G.listenFor.map((j, k) => { const at = order.indexOf(k), done = ctx.f && at < ctx.f, lit = ctx.f && at === ctx.f - 1;
          return tile(P, jobImg(j), done ? j : "", lit ? " is-lit" : done ? " is-done" : "", done ? "" : a(k, j)); }).join("")}</ul>
      </article>`;
    }, (f) => (f ? G.listenFor[order[f - 1]] : "Sing again and act it out!"));
  }

  /* ---------- 2 pm: letter stops (hear the word, pick its first letter) and the chant line by line ---------- */
  const STOPS = ["m", "n", "o", "p"];
  function letterStops(P, ch) {
    const list = [["mom", "mom"], ["nurse", "nurse"], ["orange", "orange"], ["pen", "pen"], ["mailman", "mailman"], ["pilot", "pilot"]];
    const M = P.misses(), t = P.tap((l) => { const k = Math.floor(show().pos.f / 2); if (l === list[k][0][0]) { M.clear(k); show().next(); } else M.add(k, l); });
    const h = P.tap((k) => say(list[Number(k)][0]));
    P.add(ch, "check", "Letter stops", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [word, im] = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-letters">
        ${P.pic(IMG(im))}
        <div class="pv-text">
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}"><b class="ch-first">${P.esc(word[0])}</b>${P.esc(word.slice(1))}</p>${P.vi(`${word[0]}: ${word}`)}`
            : `<p class="pv-ask">Which letter does it start with?</p>${P.vi("Từ này bắt đầu bằng chữ nào?")}
              <ul class="ch-stops" data-hold>${STOPS.map((l, j) => `<li class="s-${j}${miss.has(l) ? " is-miss" : ""}"${miss.has(l) ? "" : t(l, `Letter ${l}`)}>${l}</li>`).join("")}</ul>
              ${miss.size ? task(P, true) : hearBtn(P, h(k), "Hear the word", "Nghe từ")}`}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)][0]);
  }
  function chant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const n = T.lines.length;
    const h = P.tap((w) => say(w));
    const mark = (en) => en.split(" ").map((w) => { const b = w.replace(/[^A-Za-z]/g, ""); return /^[mnop]/i.test(b) && b.length > 1 ? `<span class="ch-w"${h(b)}><b>${P.esc(w[0])}</b>${P.esc(w.slice(1))}</span>` : P.esc(w); }).join(" ");
    P.add(ch, "story", "Chant: M, n, o, p!", n + 1, (ctx) => `<article class="pv-slide pv-chantlines">
        ${P.pic(T.image)}
        <div class="pv-text">
          <p class="ch-task">${ctx.f < n ? "Clap on the first sound!" : "Say it all: half the class, then the other half."}</p>${P.vi(ctx.f < n ? "Vỗ tay ở âm đầu nhé!" : "Đọc cả bài: nửa lớp này, rồi nửa lớp kia.")}
          <ol class="ch-chant">${T.lines.map(([en, v], k) => (k > ctx.f && ctx.f < n ? "" : `<li class="${k === ctx.f ? "is-now" : ""}">${mark(en)}${k === ctx.f || ctx.f === n ? P.vi(v) : ""}</li>`)).join("")}</ol>
          ${T.note ? `<p class="ch-note">${P.esc(T.note)}</p>` : ""}</div>
      </article>`, (f) => (f < n ? T.lines[f][0] : T.lines.map((l) => l[0]).join(" ")));
  }

  /* ---------- 4 pm: the reading. Guess first; read part by part with one thing to find; the whole text; whose job?; check ---------- */
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const guessed = new Set();
    const g = P.tap((job) => { if (guessed.has(job)) guessed.delete(job); else guessed.add(job); P.redraw(); });
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guessjobs">
        <div class="pv-check-head"><p class="pv-call">Milly’s mom and dad: what are their jobs?</p>${P.vi("Bố mẹ của Milly làm nghề gì? Chạm vào hai nghề em đoán.")}</div>
        ${P.hold(P.gridOpen(R.guess.map((j) => ({ image: jobImg(j) })), 3))}${R.guess.map((j) => tile(P, jobImg(j), j, guessed.has(j) ? " is-sel" : "", g(j, j), guessed.has(j) ? `<i class="ch-star">${STAR}</i>` : "")).join("")}</ul>
      </article>`, () => "What are their jobs? Guess!");
    const hear = P.tap((k) => say(R.paras[Number(k)].en));
    R.paras.forEach((p, k) => {
      const [q, qVi, key] = p.find || ["", "", ""];
      const marked = () => { const i = p.en.indexOf(key); return i < 0 ? P.esc(P.nice(p.en)) : `${P.esc(P.nice(p.en.slice(0, i)))}<mark>${P.esc(P.nice(key))}</mark>${P.esc(P.nice(p.en.slice(i + key.length)))}`; };
      P.add(ch, "story", `Read ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-readpart">
          ${P.pic(p.image)}
          <div class="pv-text">
            <p class="pv-ask">${P.esc(P.nice(q))}</p>${P.vi(qVi)}
            <p class="pv-bubble ch-para">${ctx.f ? marked() : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? P.at(ctx, 1, `<div class="ch-mean">${P.vi(p.vi)}</div>`) : hearBtn(P, hear(k), `Hear ${p.who === "Milly" ? "Milly" : "it"}`, "Nghe")}</div>
        </article>`, (f) => (f ? key : p.en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">
        <div class="pv-check-head"><p class="pv-call">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}</div>
        <ol class="ch-text">${R.paras.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
    const faces = R.paras.filter((p) => p.who !== "Milly");
    const M = P.misses(), t = P.tap((who) => { const k = Math.floor(show().pos.f / 2); if (who === R.whose[k][1]) { M.clear(k); show().next(); } else M.add(k, who); });
    P.add(ch, "check", "Whose job is it?", R.whose.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [job, who] = R.whose[k], miss = M.of(k), he = who === "Mom" ? "She" : "He";
      return `<article class="pv-slide pv-whose">
        <div class="pv-check-head"><p class="pv-call">${open ? `${P.esc(who)}: ${P.esc(P.nice(`${he}’s a ${job}.`))}` : `Who is a ${P.esc(job)}?`}</p>${P.vi(open ? "Đúng rồi!" : `Ai là ${(JOBS[job] || ["", job])[1]}?`)}</div>
        ${open ? P.gridOpen(faces, 4) : P.hold(P.gridOpen(faces, 4))}${faces.map((p) => tile(P, p.image, p.who, open ? (p.who === who ? " is-lit" : " is-done") : miss.has(p.who) ? " is-miss" : "", open || miss.has(p.who) ? "" : t(p.who, p.who))).join("")}</ul>
        ${open ? "" : task(P, miss.size, "Read again and tap.", "Đọc lại rồi chạm.")}
      </article>`;
    }, (f) => { const [job, who] = R.whose[Math.floor(f / 2)]; return f % 2 ? `${who}. ${who === "Mom" ? "She" : "He"}’s a ${job}.` : `Who is a ${job}?`; });
    P.add(ch, "check", "Check your guesses", 1, () => { const real = ["doctor", "police officer"];
      return `<article class="pv-slide pv-guessjobs is-check">
        <div class="pv-check-head"><p class="pv-call">Mom is a doctor. Dad is a police officer.</p>${P.vi("Mẹ là bác sĩ. Bố là cảnh sát. Em đoán đúng không?")}</div>
        ${P.gridOpen(R.guess.map((j) => ({ image: jobImg(j) })), 3)}${R.guess.map((j) => tile(P, jobImg(j), j, real.includes(j) ? " is-lit" : " is-done", "", guessed.has(j) ? `<i class="ch-star">${STAR}</i>` : "")).join("")}</ul>
      </article>`; }, () => "Mom is a doctor. Dad is a police officer. Were you right?");
  }

  /* ---------- 6 pm: listening (hear a person, pick the job), then the writing ---------- */
  function listening(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const M = P.misses(), t = P.tap((job) => { const k = Math.floor(show().pos.f / 2); if (job === F.items[k][2]) { M.clear(k); show().next(); } else M.add(k, job); });
    const h = P.tap((k) => say(F.items[Number(k)][3]));
    P.add(ch, "check", "Listen: who does what?", F.items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [name, im, job, script, scriptVi] = F.items[k], miss = M.of(k);
      return `<article class="pv-slide pv-listenjobs">
        <div class="pv-check-head"><p class="pv-call">${open ? P.esc(name) : `Listen ${k + 1} / ${F.items.length}: what’s the job?`}</p>${open ? "" : P.vi("Nghe: người này làm nghề gì?")}</div>
        <div class="ch-listen"><figure class="ch-person"><img src="${P.esc(IMG(im))}" alt=""></figure>
          <div class="ch-listen-side">${open ? `<p class="pv-bubble ch-said${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(script))}</p>${P.vi(scriptVi)}` : `${hearBtn(P, h(k), `Hear ${name}`, "Nghe")}
            <ul class="ch-jobpick" data-hold>${F.jobs.map((j) => `<li class="${miss.has(j) ? "is-miss" : ""}"${miss.has(j) ? "" : t(j, j)}><img src="${P.esc(jobImg(j))}" alt=""><b>${P.esc(j)}</b></li>`).join("")}</ul>
            ${task(P, miss.size, "Listen, then tap the job.", "Nghe rồi chạm vào nghề.")}`}</div></div>
      </article>`;
    }, (f) => F.items[Math.floor(f / 2)][3]);
  }
  function capitals(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const st = W.fix.map(() => ({ cap: false, dot: false }));
    const t = P.tap((part) => { const k = Math.floor(show().pos.f / 2), s = st[k]; s[part] = true; if (s.cap && s.dot) show().next(); else P.redraw(); });
    P.add(ch, "check", "Writing: a capital and a period", W.fix.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [raw, right, im] = W.fix[k], s = st[k], cap = open || s.cap, dot = open || s.dot;
      return `<article class="pv-slide pv-capitals">
        ${P.pic(IMG(im))}
        <div class="pv-text">
          <p class="ch-task">${open ? "Now write it in your notebook." : "Tap the first letter. Tap the end."}</p>${P.vi(open ? "Bây giờ viết câu này vào vở." : "Chạm vào chữ cái đầu. Chạm vào cuối câu.")}
          <p class="ch-fix" data-hold><span class="ch-cap${cap ? " is-on" : ""}"${cap ? "" : t("cap", "First letter")}>${P.esc(cap ? right[0] : raw[0])}</span>${P.esc(P.nice(raw.slice(1)))}<span class="ch-dot${dot ? " is-on" : ""}"${dot ? "" : t("dot", "The end of the sentence")}>${dot ? "." : "&nbsp;"}</span></p>
          ${open ? `<p class="ch-rule${ctx.fresh ? " is-new" : ""}">A capital letter first, a period at the end.</p>${P.vi("Chữ đầu viết hoa, cuối câu có dấu chấm.")}` : ""}</div>
      </article>`;
    }, (f) => (f % 2 ? W.fix[Math.floor(f / 2)][1] : ""));
    const my = { who: 0, job: 0 };
    const m = P.tap((a) => { const [key, i] = a.split("|"); my[key] = Number(i); P.redraw(); });
    const lines = () => { const who = W.who[my.who], job = W.jobs[my.job]; return [`This is ${who[0]}.`, `${who[1] === "he" ? "He" : "She"}’s ${/^[aeiou]/.test(job) ? "an" : "a"} ${job}.`]; };
    P.add(ch, "check", "Writing: my family", 2, (ctx) => { const [one, two] = lines(), b = (x) => (ctx.f ? x.replace(/(my \w+|a \w+( \w+)?|an \w+)\.$/, "____.") : x);
      return `<article class="pv-slide pv-myfamily">
        ${P.pic(jobImg(W.jobs[my.job]))}
        <div class="pv-text">
          <p class="ch-task">${ctx.f ? "Now write about your family!" : "Tap to choose. Read the two sentences."}</p>${P.vi(ctx.f ? "Bây giờ em viết về gia đình mình nhé!" : "Chạm để chọn. Đọc hai câu.")}
          ${ctx.f ? "" : `<ul class="ch-pick" data-hold>${W.who.map(([en], i) => `<li class="${my.who === i ? "is-on" : ""}"${m(`who|${i}`, en)}>${P.esc(en)}</li>`).join("")}</ul>
          <ul class="ch-pick" data-hold>${W.jobs.map((j, i) => `<li class="${my.job === i ? "is-on" : ""}"${m(`job|${i}`, j)}>${P.esc(j)}</li>`).join("")}</ul>`}
          <div class="ch-note-card"><p>${P.esc(P.nice(b(one)))}</p><p>${P.esc(P.nice(b(two)))}</p></div></div>
      </article>`; }, (f) => (f ? "Now write about your family!" : lines().join(" ")));
  }

  window.PeaPresent.start({
    chapter: "Hour", chapterVi: "Giờ",
    big: "Hero wall", bigVi: "Bức tường người hùng",
    tints: ["cobalt", "mustard", "brick", "mint", "peach", "navy"],
    bigTint: "wall",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["Who is it?", "Đây là ai?"],
      2: ["He or she?", "Chú ấy hay cô ấy?"],
      3: ["What’s the job?", "Đây là nghề gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["Who is it?", "Đây là ai?"],
      6: ["Who is it?", "Đây là ai?"],
    },
    /* each hour opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Oh no! Billy’s ball is in the tree!", titleVi: "Ôi không! Quả bóng của Billy mắc trên cây!", at: "50% 40%" },
      2: { image: "assets/img/lineup.webp", title: "Is she a cook? Is he a pilot?", titleVi: "Cô ấy là đầu bếp à? Chú ấy là phi công à?", at: "50% 45%" },
      3: { image: "assets/img/song.webp", title: "Two kind doctors in town!", titleVi: "Hai bác sĩ tốt bụng trong thị trấn!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "Mom is a nurse with an orange pen!", titleVi: "Mẹ là y tá có cây bút màu cam!", at: "50% 45%" },
      5: { image: "assets/img/milly-home.webp", title: "Meet Milly’s family!", titleVi: "Gặp gia đình của Milly nào!", at: "50% 45%" },
      6: { image: "assets/img/town-street.webp", title: "Who’s who in town?", titleVi: "Ai làm nghề gì trong thị trấn?", at: "50% 45%" },
      big: { image: "assets/img/hero-wall.webp", title: "Thank you, city heroes!", titleVi: "Cảm ơn những người hùng thành phố!", at: "50% 50%" },
    },
    intro: { title: ["Today in town", "Hôm nay mình học gì"],
      names: { whohelps: ["Who can help?", "Ai giúp được?"], helper: ["Who’s behind the shapes?", "Ai đứng sau các hình?"], letters: ["Letter stops", "Trạm chữ cái"] },
      book: { song: "song", chant: "chant", reading: "reading", listening: "listen", capitals: "writing" } },   /* the book's own parts, so the plan names what the slides hold */
    /* the can-do lines that the unit review ticks, one hour at a time */
    goals: {
      1: [["I can name five helpers.", "Em gọi tên được năm người giúp đỡ."],
        ["I can say Thank you! He’s a hero!", "Em nói được Thank you! He’s a hero!"]],
      2: [["I can say He’s a … and She’s a ….", "Em nói được He’s a … và She’s a …."],
        ["I can ask Is she a cook? and answer yes or no.", "Em hỏi được Is she a cook? và trả lời có hoặc không."]],
      3: [["I can name five more jobs.", "Em gọi tên được thêm năm nghề."],
        ["I can sing Two kind doctors.", "Em hát được bài Two kind doctors."]],
      4: [["I can say mom, nurse, orange, pen.", "Em đọc được mom, nurse, orange, pen."],
        ["I can hear the first sound: m, n, o, p.", "Em nghe được âm đầu: m, n, o, p."]],
      5: [["I can read about Milly’s family.", "Em đọc được bài về gia đình Milly."],
        ["I can say what Milly’s parents do.", "Em nói được bố mẹ Milly làm nghề gì."]],
      6: [["I can listen and match people to jobs.", "Em nghe và nối được người với nghề."],
        ["I can write a sentence with a capital letter and a period.", "Em viết được câu có chữ viết hoa và dấu chấm."]],
    },
    review: {
      title: ["Hero wall: what we learned", "Bức tường người hùng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Thank-you badges: I can …", "Huy hiệu cảm ơn: em làm được …"],
      done: ["Thank you, city heroes!", "Cảm ơn những người hùng thành phố!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Fire engines", "Đội Xe Cứu Hỏa"], ["Planes", "Đội Máy Bay"]],
    flow: {
      1: ["cover", "intro", "words:act", "story", "story-all", "whohelps", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "structure", "grammar", "board", "helper", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:zoom", "song", "structure", "grammar:table", "match", "spin", "lesson-review"],
      4: ["cover", "intro", "words:listen", "letters", "chant", "structure", "grammar-steps", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "words:spell", "reading", "structure", "grammar:quick", "order", "missing", "lesson-review"],
      6: ["cover", "intro", "words:reveal", "listening", "structure", "grammar:table", "chat", "capitals", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "helper", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip", word: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", quiz: "flip" },
    },
    kinds: {
      whohelps(P, ch) { whoHelps(P, ch); },   /* a problem in town and four helpers: who can help? */
      helper(P, ch) { helper(P, ch); },       /* who's behind the shapes? Is he a …? yes or no, then the shapes slide open */
      song(P, ch) { song(P, ch); }, letters(P, ch) { letterStops(P, ch); }, chant(P, ch) { chant(P, ch); },
      reading(P, ch) { reading(P, ch); }, listening(P, ch) { listening(P, ch); }, capitals(P, ch) { capitals(P, ch); },
    },
    end: "Every helper has a thank-you badge. Great work, city heroes!", endVi: "Ai cũng có huy hiệu cảm ơn. Cả lớp giỏi lắm, những người hùng thành phố!",
    home: "City Heroes",
  });
})();
