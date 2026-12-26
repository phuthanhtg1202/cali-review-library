/* Look How We've Grown, Family and Friends 4 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one pencil mark on the class height chart, and each
   mark runs its own way:
   1 Welcome back!   the first story panel in the classroom, close-ups of the summer pictures, the rest of the story,
                     the whole story on one slide, the structure, the grammar block by block, odd one out, a flash game
   2 My day          act the routines out from the Vietnamese, the class clock (what time does Holly …? tap the clock),
                     the structure, a pattern table, our tick-tock chant line by line, ask and answer, mystery boxes
   3 School days     spell the subjects, Leo's timetable (tap the right lesson on the grid), the structure, quick
                     sentences, yes or no, spin the wheel
   4 Dates           calendar pages come out of the blur (first half), match, the second half, the structure, the
                     rule then its steps, the lesson's questions, guess the word
   Class photo       the chart map (every mark on one slide), one review slide per mark, the class clock with every
                     time, mystery boxes, mixed questions, two teams, then every can-do line is ticked for the class photo
   Every mark opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with its
   own review, and every picture-led slide shows its picture full height beside the words (immersive).
   The content was written without the Student Book (see unit.js); the chant and the timetable are our own. */
(() => {
  const U = window.PEA_UNIT, K = window.PeaKit;
  const show = () => window.PeaPresent.show;
  const say = (text) => K.say(text, { rate: 0.8 });
  const L = (id) => U.lessons.find((x) => x.id === id);
  const N = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const timeWords = (t) => { const [h, m] = t.split(":").map(Number); return m === 0 ? `${N[h]} o’clock` : m === 30 ? `half past ${N[h]}` : `${N[h]} fifteen`; };
  const task = (P, missed, en, viText) => `<p class="gc-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;
  /* a clock face drawn in SVG, so every time is exact */
  const clockSvg = (t) => {
    const [h, m] = t.split(":").map(Number), ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    const nums = Array.from({ length: 12 }, (_, k) => { const a = ((k + 1) * 30 - 90) * Math.PI / 180; return `<text x="${(50 + 36 * Math.cos(a)).toFixed(1)}" y="${(50 + 36 * Math.sin(a) + 3.6).toFixed(1)}">${k + 1}</text>`; }).join("");
    return `<svg class="gc-clock" viewBox="0 0 100 100" role="img" aria-label="${t}"><circle cx="50" cy="50" r="47" class="rim"/><circle cx="50" cy="50" r="42" class="face"/>${nums}
      <line x1="50" y1="50" x2="50" y2="28" class="hh" transform="rotate(${ha} 50 50)"/><line x1="50" y1="50" x2="50" y2="17" class="mh" transform="rotate(${ma} 50 50)"/><circle cx="50" cy="50" r="3.4" class="pin"/></svg>`;
  };

  /* ---------- the unit's own slide: the class clock. A child's routine and a clock: what time does … ?
     The class answers; the teacher taps one of three times (a wrong one goes grey), then the sentence shows. ---------- */
  const WHO = [["Holly", "she"], ["Max", "he"], ["Amy", "she"], ["Leo", "he"]];
  const third = (verb) => verb.replace(/^(\w+)/, (v) => ({ have: "has", go: "goes", do: "does" }[v] || `${v}s`));
  function clockcheck(P, ch) {
    const pool = ch.big ? K.shuffle(L("2").words.filter((w) => w.time)).slice(0, 4) : L("2").words.filter((w) => w.time && ["get up", "have breakfast", "go to school", "go to bed"].includes(w.word));
    if (!pool.length) return;
    const all = [...new Set(L("2").words.map((w) => w.time))];
    const rounds = pool.map((w, k) => { const [name, pro] = WHO[k % WHO.length], opts = K.shuffle([w.time, ...K.shuffle(all.filter((x) => x !== w.time)).slice(0, 2)]);
      const own = w.word.replace(/\bmy\b/, pro === "she" ? "her" : "his"), verb = third(own);
      return { w, name, pro, opts, q: `What time does ${name} ${own}?`, a: `${pro[0].toUpperCase()}${pro.slice(1)} ${verb} at ${timeWords(w.time)}.` }; });
    const M = P.misses(), t = P.tap((x) => { const f = show().pos.f, k = Math.floor(f / 2); if (f % 2) return; if (x === rounds[k].w.time) { M.clear(k); show().next(); } else M.add(k, x); });
    P.add(ch, "check", "The class clock", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k], miss = M.of(k);
      return `<article class="pv-slide pv-clockcheck">${P.pic(r.w.image)}
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(r.q))}</p>${P.vi(`${r.name} ${r.w.vi} lúc mấy giờ?`)}
          <ul class="gc-times" data-hold>${r.opts.map((x) => `<li class="${miss.has(x) ? "is-miss" : ""}${open && x === r.w.time ? " is-right" : ""}"${open || miss.has(x) ? "" : t(x, `Time ${x}`)}>${clockSvg(x)}<b>${P.esc(x)}</b></li>`).join("")}</ul>
          ${open ? `<p class="pv-big gc-answer">${P.esc(P.nice(r.a))}</p>${P.vi(`${r.name} ${r.w.vi} lúc ${r.w.time}.`)}` : task(P, miss.size, "Look at the clocks. Which time is it?", "Nhìn các đồng hồ. Giờ nào đúng?")}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? r.a : r.q; });
  }

  /* ---------- Mark 2: our tick-tock chant, a line at a time; tap a line to hear it again; then two teams ---------- */
  function chant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const hear = P.tap((k) => say(T.lines[Number(k)][0]));
    const n = T.lines.length, pic = (line) => (ch.words.find((w) => line.includes(w.word)) || {}).image;
    P.add(ch, "story", "Our chant: Tick tock", n + 1, (ctx) => {
      const now = Math.min(ctx.f, n - 1), whole = ctx.f === n, src = whole ? L("2").stop : pic(T.lines[now][0]) || L("2").stop;
      const h = (T.lines[now][0].match(/(seven|eight|nine) o’clock/) || [])[1];
      return `<article class="pv-slide pv-chant${whole ? " is-whole" : ""}">${P.pic(src)}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(T.title))}</p>${P.vi(T.titleVi)}
          ${h ? `<div class="gc-chant-clock">${clockSvg(`${N.indexOf(h)}:00`)}</div>` : ""}
          <ol class="gc-chant" data-hold>${T.lines.slice(0, whole ? n : now + 1).map(([en, v], k) => `<li class="${k === now && !whole ? "is-now" : ""}${whole ? (k % 2 ? " is-b" : " is-a") : ""}"${hear(k)}><span>${P.esc(P.nice(en))}</span>${k === now && !whole ? P.vi(v) : ""}</li>`).join("")}</ol>
          ${whole ? `<p class="gc-task">Two teams: team A says a line, team B says the next!</p>${P.vi("Hai đội: đội A đọc một câu, đội B đọc câu tiếp theo!")}` : ""}
          <p class="gc-note">${P.esc(T.source)}</p></div>
      </article>`;
    }, (f) => (f === n ? T.lines.map((l) => l[0]).join(" ") : T.lines[f][0]));
  }

  /* ---------- Mark 3: Leo's timetable. A question; the class finds the lesson; a tap on the right box opens it ---------- */
  function timetable(P, ch) {
    const T = L("3").timetable, W = L("3").words;
    const qs = ch.big ? [[1, 1], [0, 4]] : [[0, 0], [1, 1], [0, 3], [1, 2], [0, 4]];
    const rounds = qs.map(([r, d]) => ({ r, d, s: T.rows[r][d], part: r ? "afternoon" : "morning", partVi: r ? "chiều" : "sáng" }));
    const M = P.misses(), t = P.tap((x) => { const f = show().pos.f, k = Math.floor(f / 2); if (f % 2) return; const [r, d] = x.split("-").map(Number);
      if (r === rounds[k].r && d === rounds[k].d) { M.clear(k); show().next(); } else M.add(k, x); });
    const pic = (s) => (W.find((w) => w.word === s) || {}).image;
    P.add(ch, "check", "Leo’s timetable", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, R = rounds[k], miss = M.of(k);
      const done = new Set(rounds.slice(0, k + (open ? 1 : 0)).map((x) => `${x.r}-${x.d}`));
      const q = `What do they have on ${T.days[R.d][0]} ${R.part}?`;
      return `<article class="pv-slide pv-timetable">
        <div class="gc-tt-head"><p class="pv-ask">${P.esc(q)}</p>${P.vi(`Thứ ${T.days[R.d][1].replace("Thứ ", "")} buổi ${R.partVi} các bạn học môn gì?`)}</div>
        <table class="gc-tt" data-hold><thead><tr><th></th>${T.days.map(([d]) => `<th>${P.esc(d)}</th>`).join("")}</tr></thead>
        <tbody>${T.rows.map((row, r) => `<tr><th>${r ? "PM" : "AM"}</th>${row.map((s, d) => { const id = `${r}-${d}`, shown = done.has(id);
          return `<td class="${miss.has(id) ? "is-miss" : ""}${shown ? " is-open" : ""}${open && id === `${R.r}-${R.d}` ? " is-right" : ""}"${shown || miss.has(id) ? "" : t(id, `${T.days[d][0]} ${r ? "afternoon" : "morning"}`)}>${shown ? `<img src="${P.esc(pic(s))}" alt=""><b>${P.esc(s)}</b>` : "<span>?</span>"}</td>`; }).join("")}</tr>`).join("")}</tbody></table>
        ${open ? `<p class="pv-big gc-answer">${P.esc(`They have ${R.s} on ${T.days[R.d][0]}.`)}</p>` : task(P, miss.size, "Tap the box on the timetable.", "Chạm vào ô đúng trên thời khóa biểu.")}
      </article>`;
    }, (f) => { const R = rounds[Math.floor(f / 2)]; return f % 2 ? `They have ${R.s === "P.E." ? "P E" : R.s} on ${T.days[R.d][0]}.` : `What do they have on ${T.days[R.d][0]} ${R.part}?`; });
  }

  window.PeaPresent.start({
    chapter: "Mark", chapterVi: "Vạch",
    big: "Class photo", bigVi: "Ảnh cả lớp",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["summer", "clockwork", "chalk", "calendar"],
    bigTint: "sunflower",
    asks: {
      1: ["What did they do?", "Các bạn ấy đã làm gì?"],
      2: ["What do you do?", "Em làm gì?"],
      3: ["What subject is it?", "Đây là môn gì?"],
      4: ["What’s the date?", "Đây là ngày mấy?"],
    },
    teams: [["Sunflowers", "Đội Hướng dương"], ["Pencils", "Đội Bút chì"]],
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Hooray! We’re back at school!", titleVi: "Hoan hô! Bọn mình quay lại trường rồi!", at: "50% 45%" },
      2: { image: "assets/img/morning-rush.webp", title: "Quick! It’s seven o’clock!", titleVi: "Nhanh lên! Bảy giờ rồi!", at: "50% 45%" },
      3: { image: "assets/img/classroom.webp", title: "What do we have on Monday?", titleVi: "Thứ Hai mình học môn gì nhỉ?", at: "50% 45%" },
      4: { image: "assets/img/birthday.webp", title: "Whose birthday is it today?", titleVi: "Hôm nay là sinh nhật của ai?", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Look how we’ve grown!", titleVi: "Nhìn xem bọn mình lớn thế nào!", at: "50% 50%" },
    },
    intro: { title: ["Today’s height mark", "Hôm nay mình học gì"],
      names: { clockcheck: ["The class clock", "Đồng hồ của lớp"], timetable: ["Leo’s timetable", "Thời khóa biểu của Leo"], chant: ["Tick-tock chant", "Bài vè tích tắc"] },
      book: { chant: "chant" } },
    goals: {
      1: [["I can say what I did in the summer: I went camping.", "Em kể được em đã làm gì vào mùa hè: I went camping."],
        ["I can ask What did you do? and Did you …? Yes, I did.", "Em hỏi được What did you do? và Did you …? Yes, I did."]],
      2: [["I can tell the time: seven o’clock, half past seven.", "Em nói được giờ: seven o’clock, half past seven."],
        ["I can say I get up at seven. and She gets up at seven.", "Em nói được I get up at seven. và She gets up at seven."]],
      3: [["I can name eight school subjects.", "Em gọi tên được tám môn học."],
        ["I can ask When do we have art? and answer On Thursday.", "Em hỏi được When do we have art? và trả lời On Thursday."]],
      4: [["I can say first, second, third … twentieth.", "Em đọc được first, second, third … twentieth."],
        ["I can say my birthday: It’s on the fifth of March.", "Em nói được ngày sinh nhật: It’s on the fifth of March."]],
    },
    review: {
      title: ["Our height chart: what we learned", "Thước đo của lớp: đã học được gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Ready for the class photo: I can …", "Sẵn sàng chụp ảnh cả lớp: em làm được …"],
      done: ["Look how we’ve grown! Welcome back!", "Nhìn xem bọn mình lớn thế nào! Chào mừng trở lại!"],
      doneImage: "assets/img/class-photo.webp",
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "structure", "grammar", "odd", "flash", "lesson-review"],
      2: ["cover", "intro", "words:act", "clockcheck", "structure", "grammar:table", "chant", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:spell", "timetable", "structure", "grammar:quick", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "words-a:reveal", "match", "words-b:reveal", "structure", "grammar-intro", "grammar-steps", "checks", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "clockcheck", "mystery", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", chat: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", quiz: "flip" },
    },
    kinds: {
      clockcheck(P, ch) { clockcheck(P, ch); },     /* the unit's own slide: what time does …? tap the clock */
      chant(P, ch) { chant(P, ch); },           /* our tick-tock chant (Mark 2) */
      timetable(P, ch) { timetable(P, ch); },   /* Leo's timetable (Mark 3) */
    },
    end: "Look how we’ve grown! Have a great year, everyone!", endVi: "Cả lớp lớn thật rồi! Chúc cả lớp một năm học thật vui!",
    home: "Look How We’ve Grown",
  });
})();
