/* Six Rooms, Family and Friends 1 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one room of the gingerbread house, and each room opens its own way.
   1 Where’s Grandma?      every room on one house board, each room plainly, the story panel by panel, the whole story, the structure,
                           quick lines, hide and seek (find Grandma), what’s missing
   2 Is he in the bedroom? the grammar's first look, the cards out of the blur, the structure, the steps, hide and seek (three rounds),
                           ask and answer, quick questions, open the boxes
   3 Come into my house    a spotlight peek, spell the words, the song card (tap the words you hear), our chant line by line,
                           the structure, the grammar as a pattern table, odd one out, spin the wheel
   4 Shh! The sheep!       hear the first words, which sound? (sh, s or ch), close-ups of the rest and their sounds, our chant with its sh marked,
                           the structure, quick lines, match, guess the word (the teacher picks the letters)
   5 Andy’s webpage        act the words out, the webpage (guess first, part by part, the whole page, yes or no with the proof),
                           the structure, the grammar block by block, put it in order, two teams
   6 My home               close-ups, point to it, listen: upstairs or downstairs?, the structure, the grammar as a pattern table,
                           find the vowels, write about my home, a flash game
   Candy path              the house map (every room on one slide), one review slide per room, hide and seek, spin, mixed questions,
                           then the candy-path check ticks every room and Grandma is found
   Every room opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with its own
   review, and every picture-led slide shows its picture full height beside the words (immersive). The teacher's tap decides in
   every game: a tapped room is the room asked about, a tapped letter or answer is the class's answer, and a wrong one goes grey. */
(() => {
  const K = window.PeaKit, U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const L = (id) => U.lessons.find((x) => x.id === id);
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: reads its line aloud (the stage ignores clicks on buttons, so it never moves the show on) */
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="gb-hear" data-gb-say="${P.esc(K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-gb-say]"); if (b) K.say(b.dataset.gbSay, { rate: 0.8 }); });
  const mark = (P, text, re) => P.esc(P.nice(text)).replace(re, "<mark>$&</mark>");

  /* ---------- the unit's own slide: hide and seek in the gingerbread house ----------
     Someone hides in one of the six rooms. The class asks "Is she in the …?" and the teacher taps that room: a wrong room
     goes grey with "No, she isn't.", the right room shows who is there. Next opens the right room too. */
  const ROOMS = L("1").words.map((w) => ({ word: w.word, vi: w.vi, image: w.image, key: w.image.replace(/^.*\/|\.webp$/g, "") }));
  const AREA = { kitchen: "kit", "living-room": "liv", "dining-room": "din", bedroom: "bed", bathroom: "bath", yard: "yard" };
  const SEEK = L("2").seek.rounds.map(([name, p, room]) => ({ name, p, room, pic: img({ Grandma: "she", Grandpa: "he", Dad: "dad", "Tim and Billy": "they" }[name]) }));
  const PRON = { she: ["Is", "she", "is", "isn’t", "She’s"], he: ["Is", "he", "is", "isn’t", "He’s"], they: ["Are", "they", "are", "aren’t", "They’re"] };
  const NAME_VI = { Grandma: "Bà", Grandpa: "Ông", Dad: "Bố", "Tim and Billy": "Các bạn ấy" };
  const whereQ = (name) => (name === "Tim and Billy" ? "Where are Tim and Billy?" : `Where’s ${name}?`);
  function knock(P, ch) {
    const list = ch.big ? [SEEK[3], SEEK[0]] : ch.id === "1" ? [SEEK[0]] : SEEK.slice(1, 4);
    const miss = P.misses();
    list.forEach((R, k) => {
      const [Q, pr, yes, no, found] = PRON[R.p], prVi = NAME_VI[R.name], hidden = ROOMS.find((r) => r.key === R.room);
      const t = P.tap((key) => { if (key === R.room) P.redraw(1); else miss.add(k, key); });
      P.add(ch, "check", `Hide and seek ${k + 1}`, 2, (ctx) => {
        const open = ctx.f === 1, grey = miss.of(k), last = [...grey].pop(), lastRoom = ROOMS.find((r) => r.key === last);
        return `<article class="pv-slide pv-knock${open ? " is-found" : ""}">
          <div class="gb-knock-head"><img class="gb-knock-who" src="${P.esc(R.pic)}" alt=""><div>
            <p class="pv-ask">${P.esc(P.nice(whereQ(R.name)))}</p>
            ${open ? `<p class="gb-knock-yes${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(`Yes, ${pr} ${yes}! ${found} in the ${hidden.word}.`))}</p>${P.vi(`Đúng rồi! ${prVi} ở ${hidden.vi}.`)}`
              : last ? `<p class="gb-knock-no">${P.esc(P.nice(`${Q} ${pr} in the ${lastRoom.word}? No, ${pr} ${no}.`))}</p>${P.vi("Chưa đúng. Hỏi phòng khác nhé!")}`
              : `<p class="gb-knock-tip">${P.esc(P.nice(`Ask: ${Q} ${pr} in the …?`))}</p>${P.vi("Hỏi và chạm vào một phòng.")}`}</div></div>
          <div class="gb-house" data-hold><span class="gb-roof" aria-hidden="true"></span>
            ${ROOMS.map((r) => { const g = grey.has(r.key), hit = open && r.key === R.room;
              return `<div class="gb-room a-${AREA[r.key]}${g ? " is-miss" : ""}${hit ? " is-hit" : ""}${open && !hit ? " is-off" : ""}"${open || g ? "" : t(r.key, `${Q} ${pr} in the ${r.word}?`)}>
                <img src="${P.esc(r.image)}" alt=""><span class="gb-room-name">${P.esc(r.word)}</span>
                ${g ? `<span class="gb-room-no">No, ${P.esc(pr)} ${P.esc(P.nice(no))}.</span>` : ""}${hit ? `<span class="gb-room-who"><img src="${P.esc(R.pic)}" alt=""></span>` : ""}</div>`; }).join("")}
          </div></article>`;
      }, (f) => (f ? `Yes, ${pr} ${yes}! ${found} in the ${hidden.word}.` : `${whereQ(R.name)} ${Q} ${pr} in the kitchen?`));
    });
  }

  /* ---------- the book's own parts ---------- */
  /* Lesson 3: the song card. The words and the music are in the Student Book; the class taps each word when it is sung. */
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const on = new Set();
    const t = P.tap((w) => { if (on.has(w)) on.delete(w); else on.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-gbsong">
        ${P.pic(S.image)}
        <div class="pv-text"><p class="gb-tag">Song <span lang="vi">Bài hát</span> · Student Book page ${P.esc(S.page)}</p>
          <p class="pv-big is-long">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          ${ctx.f === 0 ? `<p class="gb-say">Open your books. Listen and sing. Tap each word when you hear it.</p>${P.vi(`Mở sách trang ${S.page}. Nghe và hát. Nghe thấy từ nào thì chạm vào từ đó.`)}`
            : `<p class="gb-say">Sing it again! Point up for upstairs, down for downstairs.</p>${P.vi("Hát lại nào! Chỉ lên khi hát upstairs, chỉ xuống khi hát downstairs.")}`}
          <ul class="gb-chips" data-hold>${S.listenFor.map((w) => `<li class="${on.has(w) || ctx.f === 1 ? "is-on" : ""}"${t(w, w)}>${P.esc(P.nice(w))}</li>`).join("")}</ul></div>
      </article>`, (f) => (f ? "Sing it again!" : S.title));
  }
  /* a chant of our own, one line a step; the last step splits the class into two teams */
  function chantLines(P, ch, C, sound) {
    const n = C.lines.length, re = sound ? new RegExp(`\\b\\w*${sound}\\w*`, "gi") : null;
    P.add(ch, "story", `Chant: ${C.title}`, n + 1, (ctx) => {
      const end = ctx.f >= n;
      return `<article class="pv-slide pv-gbchant">
        ${P.pic(C.image)}
        <div class="pv-text"><p class="gb-tag">Our chant <span lang="vi">Bài vè của lớp</span> · ${P.esc(P.nice(C.title))}</p>
          <ol class="gb-chant">${C.lines.map(([en, v], j) => (j <= ctx.f ? `<li class="${j === ctx.f ? "is-now" : ""}${j === ctx.f && ctx.fresh ? " is-new" : ""}">${re && (end || j < ctx.f) ? mark(P, en, re) : P.esc(P.nice(en))}${j === ctx.f ? P.vi(v) : ""}</li>` : "")).join("")}</ol>
          ${end ? `<p class="gb-say">${sound ? `Find every ${sound}! Now two teams: one line each.` : "Two teams: Team Upstairs, then Team Downstairs!"}</p>${P.vi(sound ? `Tìm mọi chữ ${sound}! Giờ chia hai đội: mỗi đội một dòng.` : "Hai đội: Đội Tầng trên, rồi Đội Tầng dưới!")}` : ""}
          ${hear(P, C.lines.map((l) => l[0]).join(" "), "Hear the chant", "Nghe bài vè")}</div>
      </article>`;
    }, (f) => (C.lines[f] ? C.lines[f][0] : "Two teams!"));
  }
  /* Lesson 4: which sound? Hear the word, the teacher taps sh, s or ch; a wrong one goes grey */
  function sounds(P, ch, half) {
    const all = (ch.L.words || []).filter((w) => /sh/.test(w.word)), cut = Math.ceil(all.length / 2);
    const W = half === "b" ? all.slice(cut) : half === "a" ? all.slice(0, cut) : all;
    const opts = ["s", "sh", "ch"], miss = P.misses();
    W.forEach((w, k) => {
      const at = w.word.indexOf("sh"), before = w.word.slice(0, at), after = w.word.slice(at + 2);
      const t = P.tap((o) => { if (o === "sh") P.redraw(1); else miss.add(k, o); });
      P.add(ch, "check", `Which sound? ${w.word}`, 2, (ctx) => { const open = ctx.f === 1, grey = miss.of(k);
        return `<article class="pv-slide pv-sounds">
          ${P.pic(w.image)}
          <div class="pv-text"><p class="pv-ask">Which sound? <span lang="vi">Âm nào?</span></p>
            <p class="pv-big gb-gap">${P.esc(before)}${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">sh</mark>` : '<span class="gb-hole" aria-label="blank"></span>'}${P.esc(after)}</p>
            ${open ? P.vi(w.vi, "pv-vi pv-vi-big") : `<ul class="gb-opts" data-hold>${opts.map((o) => `<li class="${grey.has(o) ? "is-miss" : ""}"${grey.has(o) ? "" : t(o, o)}>${o}</li>`).join("")}</ul>
              <p class="gb-say">${grey.size ? "Not that one. Listen again!" : "Listen. Tap the sound."}</p>${P.vi(grey.size ? "Chưa đúng. Nghe lại nhé!" : "Nghe rồi chạm vào âm đúng.")}`}
            ${hear(P, w.word, "Hear the word", "Nghe từ")}</div>
        </article>`; }, () => w.word);
    });
  }
  /* Lesson 5: Andy's webpage. Guess first (which pictures will be on it?), then one part a step, the whole page,
     then yes or no about it with the words that prove it */
  function webpage(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const guessed = new Set();
    const tg = P.tap((g) => { if (guessed.has(g)) guessed.delete(g); else guessed.add(g); P.redraw(); });
    P.add(ch, "story", "Andy’s webpage: guess first", 2, (ctx) => `<article class="pv-slide pv-webguess">
        <div class="pv-text"><p class="gb-tag">Reading <span lang="vi">Bài đọc</span> · Before you read</p>
          <p class="pv-ask">${P.esc(P.nice(R.before))}</p>${P.vi(R.beforeVi)}
          <ul class="gb-guess" data-hold>${R.guesses.map(([en, pic, yes]) => `<li class="${guessed.has(en) ? "is-on" : ""}${ctx.f === 1 ? (yes ? " is-yes" : " is-no") : ""}"${tg(en, en)}><img src="${P.esc(img(pic))}" alt=""><span>${P.esc(en)}</span>${ctx.f === 1 ? `<b>${yes ? "✓" : "✗"}</b>` : ""}</li>`).join("")}</ul>
          ${ctx.f === 1 ? `<p class="gb-say">Now read and check!</p>${P.vi("Giờ đọc và kiểm tra nhé!")}` : `<p class="gb-say">Tap what you think. <span lang="vi">Chạm vào điều em đoán.</span></p>`}</div>
      </article>`, (f) => (f ? "Now read and check!" : R.before));
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.head}`, 2, (ctx) => `<article class="pv-slide pv-webpart">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="gb-tag">Andy’s webpage ${k + 1} / ${R.parts.length}</p>
          <p class="gb-web-head">${P.esc(P.nice(p.head))}</p>
          <p class="pv-bubble gb-web-text">${ctx.f ? P.esc(P.nice(p.en)).replace(P.esc(P.nice(p.find)), `<mark>${P.esc(P.nice(p.find))}</mark>`) : P.esc(P.nice(p.en))}</p>
          ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="gb-say">Read with me. <span lang="vi">Đọc cùng cô nhé.</span></p>`}
          ${hear(P, p.en, "Hear Andy", "Nghe Andy")}</div>
      </article>`, (f) => (f ? p.find : p.en));
    });
    P.add(ch, "story", "The whole webpage", 1, () => `<article class="pv-slide pv-webwhole">
        <p class="gb-tag">${P.esc(P.nice(R.title))} <span lang="vi">${P.esc(R.titleVi)}</span></p>
        <ol class="gb-web">${R.parts.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><div><b>${P.esc(P.nice(p.head))}</b><p>${P.esc(P.nice(p.en))}</p></div></li>`).join("")}</ol>
      </article>`, () => R.parts.map((p) => p.en).join(" "));
    const miss = P.misses();
    R.checks.forEach((c, k) => {
      const t = P.tap((v) => { if ((v === "yes") === c.answer) P.redraw(1); else miss.add(k, v); });
      P.add(ch, "check", `Is it on the webpage? ${k + 1}`, 2, (ctx) => { const open = ctx.f === 1, grey = miss.of(k);
        return `<article class="pv-slide pv-webcheck">
          ${P.pic(R.parts.find((p) => p.find === c.proof || p.en.includes(c.proof)).image)}
          <div class="pv-text"><p class="gb-tag">Is it on the webpage? ${k + 1} / ${R.checks.length} <span lang="vi">Trang web có nói vậy không?</span></p>
            <p class="pv-ask">${P.esc(P.nice(c.line))}</p>${P.vi(c.vi)}
            ${open ? `<p class="gb-yn-answer${ctx.fresh ? " is-new" : ""}">${c.answer ? "Yes! ✓" : "No! ✗"}</p><p class="pv-bubble gb-proof">Andy: <mark>${P.esc(P.nice(c.proof))}</mark></p>`
              : `<ul class="gb-opts is-yn" data-hold>${["yes", "no"].map((v) => `<li class="${grey.has(v) ? "is-miss" : ""}"${grey.has(v) ? "" : t(v, v)}>${v === "yes" ? "Yes" : "No"}</li>`).join("")}</ul>
                <p class="gb-say">${grey.size ? "Not that one. Read again!" : "Yes or no?"}</p>${P.vi(grey.size ? "Chưa đúng. Đọc lại nhé!" : "Có hay không?")}`}</div>
        </article>`; }, (f) => (f ? c.proof : c.line));
    });
  }
  /* Lesson 6: listen first, then upstairs or downstairs (the class hears the line before any question about it) */
  function updown(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const miss = P.misses();
    F.items.forEach(([word, pic, where, line, lineVi], k) => {
      const t = P.tap((v) => { if (v === where) P.redraw(1); else miss.add(k, v); });
      P.add(ch, "check", `Listen ${k + 1}`, 2, (ctx) => { const open = ctx.f === 1, grey = miss.of(k);
        return `<article class="pv-slide pv-updown">
          ${P.pic(img(pic))}
          <div class="pv-text"><p class="gb-tag">Listen ${k + 1} / ${F.items.length} <span lang="vi">Nghe</span></p>
            ${hear(P, line, "Hear it", "Nghe câu")}
            ${open ? `<p class="pv-bubble gb-line${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(line))}</p>${P.vi(lineVi)}`
              : `<p class="pv-ask">Upstairs or downstairs?</p>${P.vi("Tầng trên hay tầng dưới?")}`}
            <ul class="gb-opts is-updown" data-hold>${["upstairs", "downstairs"].map((v) => `<li class="${grey.has(v) ? "is-miss" : ""}${open && v === where ? " is-right" : ""}${open && v !== where ? " is-off" : ""}"${open || grey.has(v) ? "" : t(v, v)}>${v === "upstairs" ? "↑ upstairs" : "↓ downstairs"}</li>`).join("")}</ul></div>
        </article>`; }, (f) => line);
    });
  }
  /* Lesson 6: find the vowels. The teacher taps the letters the class calls; a vowel lights pink, any other letter goes grey */
  function vowels(P, ch) {
    const V = ch.L && ch.L.vowels;
    if (!V) return;
    const isV = (c) => /[aeiou]/i.test(c);
    V.words.slice(0, 4).forEach(([word, pic], k) => {
      const lit = new Set(), grey = new Set();
      const t = P.tap((j) => { const n = Number(j); if (isV(word[n])) lit.add(n); else grey.add(n); P.redraw([...word].every((c, i) => !isV(c) || lit.has(i)) ? 1 : 0); });
      P.add(ch, "check", `Vowels: ${word}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide pv-vowels">
          ${P.pic(img(pic))}
          <div class="pv-text"><p class="gb-tag">Find the vowels <span lang="vi">Tìm nguyên âm</span> · a e i o u</p>
            <ul class="gb-letters" data-hold>${[...word].map((c, j) => { const on = open ? isV(c) : lit.has(j), off = !open && grey.has(j);
              return `<li class="${on ? "is-vowel" : ""}${off ? " is-miss" : ""}"${open || on || off ? "" : t(j, c)}>${P.esc(c)}</li>`; }).join("")}</ul>
            ${open ? `<p class="gb-say${ctx.fresh ? " is-new" : ""}">${[...word].filter(isV).length} ${[...word].filter(isV).length === 1 ? "vowel" : "vowels"}: ${P.esc([...word].filter(isV).join(", "))}</p>`
              : `<p class="gb-say">Which letters are vowels? Tap them!</p>${P.vi("Chữ nào là nguyên âm? Chạm vào nhé!")}`}</div>
        </article>`; }, (f) => (f ? [...word].filter(isV).join(", ") : word));
    });
  }
  /* Lesson 6: writing. Pick a room and upstairs or downstairs, then the sentence with its capital letter and full stop */
  function myhome(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const st = { r: 0, p: 0 };
    const tr = P.tap((j) => { st.r = Number(j); P.redraw(); }), tp = P.tap((j) => { st.p = Number(j); P.redraw(); });
    P.add(ch, "check", "Write about my home", 3, (ctx) => { const room = W.rooms[st.r], place = W.places[st.p];
      return `<article class="pv-slide pv-myhome">
        ${P.pic(img(room[2]))}
        <div class="pv-text"><p class="gb-tag">Writing <span lang="vi">Viết</span> · ${P.esc(W.title)}</p>
          <ul class="gb-chips is-rooms" data-hold>${W.rooms.map(([w], j) => `<li class="${st.r === j ? "is-on" : ""}"${tr(j, w)}>${P.esc(w)}</li>`).join("")}</ul>
          <ul class="gb-chips" data-hold>${W.places.map(([w], j) => `<li class="${st.p === j ? "is-on" : ""}"${tp(j, w)}>${P.esc(w)}</li>`).join("")}</ul>
          ${ctx.f === 0 ? `<p class="gb-write"><span class="gb-cap">M</span>y ____ is ____<span class="gb-stop">.</span></p>${P.vi("Chọn phòng và tầng, rồi nói cả câu.")}`
            : `<p class="gb-write${ctx.f === 1 && ctx.fresh ? " is-new" : ""}"><span class="gb-cap">M</span>y ${P.esc(room[0])} is ${P.esc(place[0])}<span class="gb-stop">.</span></p>${P.vi(`${room[1][0].toUpperCase()}${room[1].slice(1)} nhà mình ${place[1]}.`)}`}
          ${ctx.f === 2 ? `<p class="gb-say">Now write it in your notebook: a capital M, a full stop.</p>${P.vi("Giờ viết vào vở: chữ M viết hoa, cuối câu có dấu chấm.")}<div class="gb-lines" aria-hidden="true"><i></i><i></i></div>` : ""}</div>
      </article>`; }, (f) => (f ? `My ${W.rooms[st.r][0]} is ${W.places[st.p][0]}.` : "My … is …"));
  }

  window.PeaPresent.start({
    chapter: "Room", chapterVi: "Phòng",
    big: "Candy path", bigVi: "Con đường kẹo",
    tints: ["icing", "mint", "lemon", "berry", "blueberry", "ginger"],
    bigTint: "candy",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What room is this?", "Đây là phòng nào?"],
      2: ["Who is it?", "Đây là ai?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s this? Say sh!", "Đây là gì? Đọc âm sh!"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    covers: {
      1: { image: "assets/img/story-1.webp", title: "A cake for Grandma… but where’s Grandma?", titleVi: "Bánh cho bà… nhưng bà đâu rồi?", at: "50% 40%" },
      2: { image: "assets/img/where.webp", title: "He? She? They? Let’s play hide and seek!", titleVi: "He? She? They? Cùng chơi trốn tìm nào!", at: "50% 40%" },
      3: { image: "assets/img/song.webp", title: "Knock, knock! Come into my house!", titleVi: "Cốc, cốc! Mời vào nhà mình!", at: "50% 45%" },
      4: { image: "assets/img/sh-chant.webp", title: "Shh! A sheep in the shower?!", titleVi: "Suỵt! Một con cừu trong vòi sen?!", at: "50% 45%" },
      5: { image: "assets/img/webpage.webp", title: "Andy has a webpage! Let’s read it!", titleVi: "Andy có một trang web! Cùng đọc nào!", at: "50% 45%" },
      6: { image: "assets/img/listen.webp", title: "Upstairs or downstairs? Listen!", titleVi: "Tầng trên hay tầng dưới? Nghe nào!", at: "50% 50%" },
      big: { image: "assets/img/trail.webp", title: "Follow the candy path to Grandma!", titleVi: "Theo con đường kẹo đến chỗ bà!", at: "50% 55%" },
    },
    intro: {
      title: ["In this room today", "Hôm nay trong phòng này"],
      names: { knock: ["Hide and seek", "Trốn tìm"], sounds: ["Which sound?", "Âm nào?"], vowels: ["Find the vowels", "Tìm nguyên âm"] },
      book: { song: "song", upchant: "chant", shchant: "chant", webpage: "reading", updown: "listen", myhome: "writing" },
    },
    goals: {
      1: [["I can name six rooms.", "Em gọi tên được sáu nơi trong nhà."], ["I can ask Where’s Grandma?", "Em hỏi được Where’s Grandma?"]],
      2: [["I can use he, she and they.", "Em dùng được he, she và they."], ["I can ask Is she in the …? and answer.", "Em hỏi được Is she in the …? và trả lời."]],
      3: [["I can say upstairs and downstairs.", "Em nói được upstairs và downstairs."], ["I can say a house and an apartment.", "Em nói được a house và an apartment."]],
      4: [["I can say sheep, shoes, fish, dish, shower.", "Em đọc được sheep, shoes, fish, dish, shower."], ["I can find sh in a word.", "Em tìm được sh trong một từ."]],
      5: [["I can read Andy’s webpage.", "Em đọc được trang web của Andy."], ["I can say who is in each room.", "Em nói được ai ở phòng nào."]],
      6: [["I can say where rooms are.", "Em nói được các phòng ở đâu."], ["I can find a, e, i, o, u and write a sentence.", "Em tìm được a, e, i, o, u và viết được một câu."]],
    },
    review: {
      title: ["The candy path: what we learned", "Con đường kẹo: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Every room checked: I can …", "Đã tìm hết các phòng: em làm được …"],
      done: ["There she is! Grandma is in the yard!", "Bà kia rồi! Bà ở ngoài sân!"],
      doneImage: "assets/img/story-5.webp",
    },
    teams: [["Team Gumdrop", "Đội Kẹo dẻo"], ["Team Candy Cane", "Đội Kẹo gậy"]],
    flow: {
      1: ["cover", "intro", "board", "words", "story", "story-all", "structure", "grammar:quick", "knock", "missing", "lesson-review"],
      2: ["cover", "intro", "grammar-intro", "words:reveal", "structure", "grammar-steps", "knock", "chat", "checks", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:spell", "song", "upchant", "structure", "grammar:table", "odd", "spin", "lesson-review"],
      4: ["cover", "intro", "words-a:listen", "sounds:a", "words-b:zoom", "sounds:b", "shchant", "structure", "grammar:quick", "match", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:act", "webpage", "structure", "grammar", "order", "teams", "lesson-review"],
      6: ["cover", "intro", "words:zoom", "find", "updown", "structure", "grammar:table", "vowels", "myhome", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "knock", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { gram: "stack" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      knock(P, ch) { knock(P, ch); },                                       /* hide and seek in the gingerbread house */
      song(P, ch) { song(P, ch); },                                         /* the book's song by its title and words */
      upchant(P, ch) { if (ch.L && ch.L.chant) chantLines(P, ch, ch.L.chant, ""); },   /* Lesson 3: our chant */
      shchant(P, ch) { if (ch.L && ch.L.chant) chantLines(P, ch, ch.L.chant, "sh"); }, /* Lesson 4: our sh chant */
      sounds(P, ch, v) { sounds(P, ch, v); },                               /* sounds:a after the first words, sounds:b after the rest */
      webpage(P, ch) { webpage(P, ch); },
      updown(P, ch) { updown(P, ch); },
      vowels(P, ch) { vowels(P, ch); },
      myhome(P, ch) { myhome(P, ch); },
    },
    end: "There she is! Grandma is in the yard. Well done, everyone!", endVi: "Bà kia rồi! Bà ở ngoài sân. Cả lớp giỏi lắm!",
    home: "Six Rooms",
  });
})();
