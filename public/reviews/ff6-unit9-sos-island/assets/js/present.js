/* SOS Island, Family and Friends 6 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one day on the island, and each day runs its own way:
   1 Found!              the start of the story, the story phrases revealed, the rest of the story, the structure,
                         the grammar block by block, yes or no, guess the word
   2 The survival kit    spell half the kit, what is it for?, hear the rest, same sound (flour or flower?), the structure,
                         quick sentences, match, mystery boxes
   3 If I had known …    a spotlight peek, act the regrets out, the structure, the grammar, ask and answer,
                         put it in order, spin the wheel
   4 Jungle trek rules   all the rules on one board, hear each one, the structure, the table, odd one out, find it, two teams
   5 Robinson Crusoe     spell the island words, the extract (before, part by part, all of it), true or false with the
                         proof, the structure, the grammar block by block, what's missing
   6 Shipwrecked!        close-ups of the first half, what was there?, reveal the rest, Ben's story (hear it, then the
                         pictures in order, then true or false), the structure, quick sentences, ask and answer, flash
   7 How to survive      reveal the survival phrases, the structure, the grammar block by block, the advice board
                         (section by section, the tips, your own advice), yes or no, spin the wheel
   8 Shipwrecked on an island  reveal half the song words, act the rest, the song (pick each missing word, then all of it),
                         the structure, quick sentences, the unit quiz, two teams
   Rescue day            the island map (every day on one slide), one review slide per day, what is it for?, spin,
                         mixed questions, two teams, then every SOS stone is laid and the rescue boat comes
   Every day opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: the teacher taps it to hear the line again (it never moves the slide on) */
  const hearBtn = (P, text, label = "Listen", labelVi = "Nghe") => {
    const t = P.tap(() => window.PeaKit.say(text, { rate: 0.8 }));
    return `<span class="is-hear"${t("0", label)}>${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></span>`;
  };
  /* the text with some of its words marked */
  const marked = (P, text, part) => { const t = P.nice(text), p = part ? P.nice(part) : "", k = p ? t.toLowerCase().indexOf(p.toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + p.length))}</mark>${P.esc(t.slice(k + p.length))}`; };
  /* a round of choices: a tap on the right one goes on, a wrong one goes grey and the class tries again */
  function choices(P, M, k, opts, right) {
    const t = P.tap((arg) => { if (arg === right) { M.clear(k); show().next(); } else M.add(k, arg); });
    return `<ul class="is-choices" data-hold>${opts.map((x) => { const miss = M.of(k).has(x);
      return `<li><span class="is-choice${miss ? " is-miss" : ""}"${miss ? "" : t(x, x)}>${P.esc(P.nice(x))}</span></li>`; }).join("")}</ul>`;
  }
  const tryLine = (P, M, k, en, vi) => (M.of(k).size ? `<p class="is-say">Not that one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}` : `<p class="is-say">${P.esc(en)}</p>${P.vi(vi)}`);
  /* true or false buttons */
  function trueFalse(P, M, k, yes) {
    const t = P.tap((arg) => { if ((arg === "true") === yes) { M.clear(k); show().next(); } else M.add(k, arg); });
    return `<div class="pv-yn" data-hold>${[["true", "True", "Đúng", "yes"], ["false", "False", "Sai", "no"]].map(([v, en, vi, c]) => { const miss = M.of(k).has(v);
      return `<span class="pv-yn-b is-${c}${miss ? " is-miss" : ""}"${miss ? "" : t(v, en)}>${en} <span lang="vi">${vi}</span></span>`; }).join("")}</div>`;
  }
  /* "a rope", "matches", "a first aid kit" */
  const withA = (w) => (/^(a|an|the) /.test(w) || (/s$/.test(w) && !/ss$/.test(w)) ? w : `${/^[aeiou]/.test(w) ? "an" : "a"} ${w}`);

  /* ---------- the unit's own slide: what is it for? ----------
     One thing from the survival kit, full height, and three uses; the class says what you use it for and the teacher
     taps. A wrong use goes grey; the right one ties the PACKED tag on, as on the page's washing line. */
  function kit(P, ch) {
    const seen = new Set();
    const pool = P.wordsOf(ch).filter((w) => w.use && !seen.has(w.word) && seen.add(w.word));
    const list = P.shuffle(pool).slice(0, ch.big ? 4 : 5);
    if (list.length < 3) return;
    const M = P.misses();
    const opts = list.map((w, k) => { const others = pool.filter((x) => x !== w), a = others[k % others.length], b = others[(k + 3) % others.length];
      const three = [w.use, a.use, (b === a ? others[(k + 1) % others.length] : b).use]; return k % 3 === 0 ? three : k % 3 === 1 ? [three[1], three[0], three[2]] : [three[1], three[2], three[0]]; });
    P.add(ch, "check", "What is it for?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-kit${open ? " is-open" : ""}">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="pv-kit-word">${P.esc(P.nice(w.word))}${open ? `<span class="pv-kit-tag">Packed</span>` : ""}</p>
          <p class="pv-ask">What do you use ${P.esc(P.nice(withA(w.word)))} for?</p>${P.vi(`${w.vi} dùng để làm gì?`)}
          ${open ? `<p class="pv-verdict is-yes">You use ${P.esc(P.nice(withA(w.word)))} ${P.esc(P.nice(w.use))}.</p>${P.vi(`Bạn dùng ${w.vi} ${w.useVi}.`)}`
            : `${choices(P, M, k, opts[k], w.use)}${tryLine(P, M, k, "Tap the right use.", "Chọn đúng công dụng.")}`}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `You use ${withA(w.word)} ${w.use}.` : `What do you use ${withA(w.word)} for?`; });
  }

  /* ---------- Lesson 2, working with words: same sound, different spelling ----------
     Hear a sentence, then pick the spelling that fits: flour or flower? */
  function sounds(P, ch) {
    const H = (ch.L && ch.L.homophones) || [];
    if (!H.length) return;
    const list = [...H.map((h, i) => ({ h, j: i % 2 })), ...H.map((h, i) => ({ h, j: (i + 1) % 2 }))].slice(0, 6)
      .map((r) => Object.assign(r, { line: r.h.lines[r.j], word: r.h.pair[r.j] }));
    const M = P.misses();
    P.add(ch, "check", "Same sound", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      const re = new RegExp(`\\b${r.word}\\b`, "i");
      const gap = P.esc(P.nice(r.line[0])).replace(re, (m) => (open ? `<mark>${m}</mark>` : '<span class="pv-gap" aria-label="blank"></span>'));
      return `<article class="pv-slide pv-sounds">
        ${P.pic(r.h.image)}
        <div class="pv-text"><p class="pv-sounds-pair"><b>${P.esc(r.h.pair[0])}</b><span aria-hidden="true">=</span><b>${P.esc(r.h.pair[1])}</b></p>
          <p class="pv-sounds-hint">Same sound, different spelling. <span lang="vi">Cùng âm, khác chữ.</span></p>
          <p class="pv-bubble pv-sounds-line">${gap}</p>
          ${open ? P.vi(r.line[1], "pv-vi pv-vi-big") : `${choices(P, M, k, [...r.h.pair], r.word)}${tryLine(P, M, k, "Which spelling?", "Viết thế nào?")}`}
          ${hearBtn(P, r.line[0], "Hear it", "Nghe câu")}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].line[0]);
  }

  /* ---------- Lesson 5, the reading: Robinson Crusoe ----------
     Before: the four pictures, and what would you do? Then one part a slide (English, then the Vietnamese with the
     part's key words marked), then the whole extract on one slide. */
  function crusoe(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    const KEY = ["the only survivor", "He was all alone", "his “kitchen”", "a very strong fence"];
    P.add(ch, "story", "Robinson Crusoe: before you read", 2, (ctx) => `<article class="pv-slide pv-topic">
        ${P.pic(R.image)}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(R.title))}</p>
          <p class="pv-read-intro">${esc(nice(R.intro[0]))}</p>${P.vi(R.intro[1])}
          ${P.at(ctx, 1, `<div class="pv-ideas-box"><p class="is-say">You are alone on an island. What do you do first? Tell a friend.</p>${P.vi("Em ở một mình trên đảo. Em làm gì đầu tiên? Nói với bạn nhé.")}
            <ul class="pv-ideas">${R.parts.map((p) => `<li><img src="${esc(p.image)}" alt=""><span>${esc(nice(p.name))}</span></li>`).join("")}</ul></div>`)}</div>
      </article>`, (f) => (f === 0 ? R.intro[0] : "You are alone on an island. What do you do first?"));
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.name}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide pv-read${p.en.length > 230 ? " is-long" : ""}">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="pv-read-head"><span class="pv-read-no">${k + 1}</span>${esc(nice(p.name))} <span lang="vi">${esc(p.nameVi)}</span></p>
            <p class="pv-read-text">${open ? marked(P, p.en, KEY[k]) : esc(nice(p.en))}</p>
            ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : ""}
            ${hearBtn(P, p.en, "Hear it", "Nghe đoạn này")}</div>
        </article>`; }, () => p.en);
    });
    P.add(ch, "story", "The whole extract", 1, () => `<article class="pv-slide pv-read-all no-pic"><div class="pv-text">
        <p class="pv-read-title">${esc(nice(R.title))}</p>
        <ol class="pv-read-list">${R.parts.map((p) => `<li><img src="${esc(p.image)}" alt=""><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
        <p class="pv-source">${esc(R.source)}</p></div>
      </article>`, () => R.parts.map((p) => p.en).join(" "));
  }
  /* true or false about the extract: the class decides, then the words in the text that prove it */
  function crusoeTF(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.checks) || [];
    if (!list.length) return;
    const M = P.misses();
    P.add(ch, "check", "True or false?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, yes, proof] = list[k];
      const part = R.parts.find((p) => P.nice(p.en).toLowerCase().includes(P.nice(proof).toLowerCase())) || R.parts[0];
      return `<article class="pv-slide pv-tf${part.en.length > 230 ? " is-long" : ""}">
        ${P.pic(part.image)}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(line))}</p>
          ${open ? `<p class="pv-verdict ${yes ? "is-yes" : "is-no"}">${yes ? "True!" : "False!"}</p>
            <p class="pv-proof${ctx.fresh ? " is-new" : ""}">${marked(P, part.en, proof)}</p>`
            : `${trueFalse(P, M, k, yes)}${tryLine(P, M, k, "True or false? Find the words that show it.", "Đúng hay sai? Tìm câu chứng minh.")}`}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)][0]);
  }

  /* ---------- Lesson 6, the listening: Ben's island ----------
     First the class hears the whole account. Then the four pictures, mixed up: tap them in the order they happened.
     Then true or false, only about what they have heard. */
  function account(P, ch) {
    const A = ch.L && ch.L.listening;
    if (!A) return;
    const { esc, nice } = P, ev = A.events, all = ev.map((e) => e.en).join(" ");
    P.add(ch, "story", "Ben’s island: listen", 1, () => `<article class="pv-slide pv-ben">
        ${P.pic(A.image)}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(A.title))}</p>
          <p class="pv-read-intro">${esc(nice(A.intro[0]))}</p>${P.vi(A.intro[1])}
          ${hearBtn(P, all, "Hear Ben’s story", "Nghe câu chuyện của Ben")}
          <p class="pv-source">${esc(A.source)}</p></div>
      </article>`, () => all);
    const mixed = [2, 0, 3, 1].filter((i) => i < ev.length), M = P.misses();
    P.add(ch, "check", "What happened first?", ev.length + 1, (ctx) => {
      const done = ctx.f, t = P.tap((arg) => { const i = Number(arg); if (i === done) { M.clear(done); show().next(); } else M.add(done, arg); });
      return `<article class="pv-slide pv-order-pics no-pic"><div class="pv-text">
        <p class="pv-call">${done < ev.length ? (done ? "What happened next?" : "What happened first?") : "That’s Ben’s story!"}</p>${P.vi(done < ev.length ? (done ? "Rồi chuyện gì xảy ra?" : "Chuyện gì xảy ra trước tiên?") : "Đó là câu chuyện của Ben!")}
        <ol class="pv-evs" data-hold>${mixed.map((i) => { const set = i < done, miss = M.of(done).has(String(i));
          return `<li><span class="pv-ev${set ? " is-set" : ""}${miss ? " is-miss" : ""}"${set || miss || done >= ev.length ? "" : t(String(i), `Picture ${mixed.indexOf(i) + 1}`)}>
            <img src="${esc(ev[i].image)}" alt=""><b class="pv-ev-no">${set ? i + 1 : "?"}</b>${set ? `<span class="pv-ev-line">${esc(nice(ev[i].en))}</span>` : ""}</span></li>`; }).join("")}</ol>
        ${done < ev.length ? hearBtn(P, all, "Listen again", "Nghe lại") : ""}</div>
      </article>`;
    }, (f) => (f ? ev[f - 1].en : "What happened first?"));
    const checks = A.checks || [], N = P.misses();
    if (!checks.length) return;
    P.add(ch, "check", "Ben’s island: true or false?", checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, yes] = checks[k], e = ev[Math.min(k, ev.length - 1)];
      return `<article class="pv-slide pv-tf">
        ${P.pic(e.image)}
        <div class="pv-text"><p class="pv-call">${esc(nice(line))}</p>
          ${open ? `<p class="pv-verdict ${yes ? "is-yes" : "is-no"}">${yes ? "True!" : "False!"}</p><p class="pv-proof">${esc(nice(e.en))}</p>${P.vi(e.vi)}`
            : `${trueFalse(P, N, k, yes)}${tryLine(P, N, k, "True or false?", "Đúng hay sai?")}`}</div>
      </article>`;
    }, (f) => checks[Math.floor(f / 2)][0]);
  }

  /* ---------- Lesson 7, the writing: How to Survive on a Desert Island ----------
     The advice board one heading at a time, then the tips, then the class writes its own jungle advice from frames. */
  function advice(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, why = (en) => (/so that|in order to/.exec(en) || [""])[0];
    P.add(ch, "story", "The advice board", W.sections.length + 1, (ctx) => {
      const s = W.sections[ctx.f - 1];
      if (!s) return `<article class="pv-slide pv-advice-start">
          ${P.pic(W.image)}
          <div class="pv-text"><p class="pv-big is-long">${esc(nice(W.title))}</p><p class="pv-read-intro">${esc(nice(W.intro[0]))}</p>${P.vi(W.intro[1])}
            <ul class="pv-heads">${W.sections.map((x) => `<li>${esc(x.head)}</li>`).join("")}</ul>
            <p class="pv-source">${esc(W.source)}</p></div>
        </article>`;
      return `<article class="pv-slide pv-advice">
        ${P.pic(s.image)}
        <div class="pv-text"><p class="pv-ad-head">${esc(s.head)} <span lang="vi">${esc(s.headVi)}</span></p>
          <ul class="pv-ad-bul">${s.bullets.map(([en, vi]) => `<li><p>${marked(P, en, why(en))}</p>${P.vi(vi)}</li>`).join("")}</ul></div>
      </article>`;
    }, (f) => (f ? W.sections[f - 1].bullets.map((b) => b[0]).join(" ") : W.title));
    P.add(ch, "check", "Good advice tips", 1, () => `<article class="pv-slide pv-tips no-pic"><div class="pv-text">
        <p class="pv-call">How to write good advice</p>${P.vi("Cách viết lời khuyên hay")}
        <ol class="pv-tip-list">${W.tips.map(([en, vi]) => `<li><p>${esc(nice(en))}</p>${P.vi(vi)}</li>`).join("")}</ol></div>
      </article>`, () => W.tips.map((x) => x[0]).join(" "));
    const F = W.plan.frames;
    P.add(ch, "check", "Your own advice", F.length + 1, (ctx) => `<article class="pv-slide pv-plan-board no-pic"><div class="pv-text">
        <p class="pv-call">Your turn! ${esc(nice(W.plan.title))}</p>${P.vi(`Đến lượt em! ${W.plan.titleVi}`)}
        <ol class="pv-frames">${F.map(([head, en, vi], k) => `<li class="${ctx.f === k + 1 ? "is-now" : ""}${ctx.f > k ? "" : " is-later"}">
          <b>${esc(head)}</b>${ctx.f > k ? `<p>• ${esc(nice(en))}</p>${P.vi(vi)}` : ""}</li>`).join("")}</ol>
        <p class="is-say">${ctx.f < F.length ? "Finish the advice. Say it, then write it." : "Write your advice in your notebook."}</p>${P.vi(ctx.f < F.length ? "Hoàn thành lời khuyên. Nói rồi viết nhé." : "Viết lời khuyên vào vở nhé.")}</div>
      </article>`, (f) => (f ? F[f - 1][1] : W.plan.title));
  }

  /* ---------- Lesson 8, the song: pick each missing word, then sing it all ---------- */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const { esc, nice } = P, gaps = G.lines.filter((l) => l.answer), words = gaps.map((l) => l.answer), M = P.misses();
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic("assets/img/song-ship.webp")}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="is-say">Listen to the song. Which island words can you hear?</p>${P.vi("Nghe bài hát. Em nghe thấy những từ nào?")}
          <ul class="pv-song-words">${words.map((w) => `<li>${esc(nice(w))}</li>`).join("")}</ul>
          <p class="pv-source">${esc(G.source)}</p></div>
      </article>`, () => G.title);
    P.add(ch, "check", "The missing words", gaps.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = gaps[k];
      const other = words[(k + 3) % words.length] === l.answer ? words[(k + 1) % words.length] : words[(k + 3) % words.length];
      const opts = k % 2 ? [other, l.answer] : [l.answer, other];
      const text = esc(nice(l.line)).replace("___", open ? `<mark>${esc(l.answer)}</mark>` : '<span class="pv-gap" aria-label="blank"></span>');
      return `<article class="pv-slide pv-song-gap">
        ${P.pic(l.image)}
        <div class="pv-text"><p class="pv-song-no">Line ${G.lines.indexOf(l) + 1}</p>
          <p class="pv-song-line">${text}</p>
          ${open ? "" : `${choices(P, M, k, opts, l.answer)}${tryLine(P, M, k, "Which word is missing?", "Thiếu từ nào?")}`}</div>
      </article>`;
    }, (f) => { const l = gaps[Math.floor(f / 2)]; return f % 2 ? l.line.replace("___", l.answer) : "Which word is missing?"; });
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-song-all no-pic"><div class="pv-text">
        <p class="pv-read-title">${esc(nice(G.title))}</p>
        <ol class="pv-song-all-list">${G.lines.map((l) => `<li class="${l.answer ? "" : "is-head"}">${esc(nice(l.line)).replace("___", `<mark>${esc(l.answer || "")}</mark>`)}</li>`).join("")}</ol></div>
      </article>`, () => G.lines.map((l) => l.line.replace("___", l.answer || "")).join(" "));
  }

  /* ---------- Lesson 8: the unit quiz, one question at a time, then the answer ---------- */
  function quiz(P, ch) {
    const Q = (ch.L && ch.L.quiz) || [];
    if (!Q.length) return;
    P.add(ch, "check", "Unit quiz", Q.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [q, a, vi] = Q[k];
      return `<article class="pv-slide pv-unitquiz no-pic"><div class="pv-text">
        <p class="pv-quiz-no">${k + 1}<span> / ${Q.length}</span></p>
        <p class="pv-call">${P.esc(P.nice(q))}</p>${P.vi(vi)}
        ${open ? `<p class="pv-quiz-a${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(a))}</p>` : `<p class="is-say">Think. Then tell a friend.</p>${P.vi("Suy nghĩ rồi nói với bạn.")}`}</div>
      </article>`;
    }, (f) => { const r = Q[Math.floor(f / 2)]; return f % 2 ? r[1] : r[0]; });
  }

  window.PeaPresent.start({
    chapter: "Day", chapterVi: "Ngày",
    big: "Rescue day", bigVi: "Ngày giải cứu",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words */
    rate: 0.8,
    tints: ["lagoon", "sun", "driftwood", "jungle", "sand", "storm", "coral", "palm"],
    bigTint: "night",
    asks: {
      1: ["What do the friends say?", "Các bạn nói gì?"],
      2: ["What’s in the survival kit?", "Trong bộ đồ sinh tồn có gì?"],
      3: ["What went wrong?", "Chuyện gì đã không ổn?"],
      4: ["What’s the rule?", "Quy tắc là gì?"],
      5: ["What can you see on the island?", "Em thấy gì trên đảo?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["How do you survive?", "Làm sao để sinh tồn?"],
      8: ["What’s in the song?", "Trong bài hát có gì?"],
    },
    /* each day opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "A chest of gold in the cave!", titleVi: "Một rương vàng trong hang!", at: "50% 45%" },
      2: { image: "assets/img/first-aid-kit.webp", title: "What goes in your survival kit?", titleVi: "Bộ đồ sinh tồn của em có gì?", at: "50% 45%" },
      3: { image: "assets/img/lost-phone.webp", title: "Oh no! If only I had …", titleVi: "Ôi không! Giá mà mình đã …", at: "50% 45%" },
      4: { image: "assets/img/jungle-guide.webp", title: "Into the jungle! Know the rules?", titleVi: "Vào rừng thôi! Em biết quy tắc chưa?", at: "50% 40%" },
      5: { image: "assets/img/crusoe-storm.webp", title: "Shipwrecked and all alone!", titleVi: "Đắm tàu và chỉ có một mình!", at: "50% 45%" },
      6: { image: "assets/img/storm.webp", title: "A storm is coming!", titleVi: "Bão sắp đến rồi!", at: "50% 40%" },
      7: { image: "assets/img/signal.webp", title: "Can you survive on an island?", titleVi: "Em có sống sót được trên đảo không?", at: "50% 50%" },
      8: { image: "assets/img/song-rescue.webp", title: "Sing until the ship comes!", titleVi: "Hát đến khi tàu tới nào!", at: "50% 45%" },
      big: { image: "assets/img/rescue-boat.webp", title: "Will the rescue boat find us?", titleVi: "Thuyền cứu hộ có tìm thấy chúng mình không?", at: "50% 45%" },
    },
    intro: { title: ["Today on the island", "Hôm nay trên đảo"],
      names: { kit: ["What is it for?", "Dùng để làm gì?"], sounds: ["Same sound", "Cùng âm"], crusoetf: ["True or false?", "Đúng hay sai?"], quiz: ["Unit quiz", "Đố vui cả bài"] },
      book: { crusoe: "reading", account: "listen", advice: "writing", song: "song" } },
    /* the can-do lines that the unit review ticks, one day at a time */
    goals: {
      1: [["I can tell the story of the treasure in the cave.", "Em kể được câu chuyện kho báu trong hang."],
        ["I can say My bottle’s empty!, Can you hear …? and It’s thanks to …", "Em nói được My bottle’s empty!, Can you hear …? và It’s thanks to …"]],
      2: [["I can name eight things in a survival kit and say what they are for.", "Em gọi tên được tám đồ dùng sinh tồn và nói chúng dùng để làm gì."],
        ["I can choose flour or flower, meat or meet, buy or by, hear or here.", "Em chọn đúng flour hay flower, meat hay meet, buy hay by, hear hay here."]],
      3: [["I can imagine a different past: If I had …, I would have …", "Em tưởng tượng quá khứ khác đi được: If I had …, I would have …"],
        ["I can say hadn’t and wouldn’t have, with if first or second.", "Em dùng được hadn’t và wouldn’t have, với if đứng trước hoặc sau."]],
      4: [["I can give rules with must, mustn’t, have to and don’t have to.", "Em nói được quy tắc với must, mustn’t, have to và don’t have to."],
        ["I can give advice with should and ought to.", "Em đưa ra lời khuyên được với should và ought to."]],
      5: [["I can read the start of Robinson Crusoe.", "Em đọc được phần đầu truyện Robinson Crusoe."],
        ["I can say if a sentence is true or false and show the words.", "Em nói được câu đúng hay sai và chỉ ra câu chứng minh."]],
      6: [["I can put Ben’s island story in order.", "Em sắp xếp được câu chuyện trên đảo của Ben."],
        ["I can ask and answer: What would you do first? I’d …", "Em hỏi và trả lời được: What would you do first? I’d …"]],
      7: [["I can write advice with headings and bullet points.", "Em viết được lời khuyên với tiêu đề và gạch đầu dòng."],
        ["I can say why with in order to and so that.", "Em nói được lý do với in order to và so that."]],
      8: [["I can sing Shipwrecked on an island.", "Em hát được bài Shipwrecked on an island."],
        ["I can answer the unit quiz and fix wrong sentences.", "Em trả lời được câu đố cả bài và sửa câu sai."]],
    },
    review: {
      title: ["The island map: what we learned", "Bản đồ hòn đảo: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["SOS stones: I can …", "Đá SOS: em làm được …"],
      done: ["The rescue boat is here!", "Thuyền cứu hộ đến rồi!"],
      doneImage: "assets/img/rescue-boat.webp",
    },
    teams: [["Coconuts", "Đội Dừa"], ["Shells", "Đội Vỏ sò"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "structure", "grammar-intro", "grammar-steps", "yesno", "guess", "lesson-review"],
      2: ["cover", "intro", "words-a:spell", "kit", "words-b:listen", "sounds", "structure", "grammar:quick", "match", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:act", "structure", "grammar", "chat", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "board", "words:listen", "structure", "grammar:table", "odd", "find", "teams", "lesson-review"],
      5: ["cover", "intro", "words:spell", "crusoe", "crusoetf", "structure", "grammar-intro", "grammar-steps", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:zoom", "recall-a", "words-b:reveal", "account", "structure", "grammar:quick", "chat", "flash", "lesson-review"],
      7: ["cover", "intro", "words:reveal", "structure", "grammar-intro", "grammar-steps", "advice", "yesno", "spin", "lesson-review"],
      8: ["cover", "intro", "words-a:reveal", "words-b:act", "song", "structure", "grammar:quick", "quiz", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "kit", "spin", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", quiz: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", pattern: "stack" },
      5: { word: "stack", gram: "stack" },
      6: { word: "flip", quiz: "flip" },
      7: { word: "stack", gram: "flip" },
      8: { word: "flip", pattern: "flip" },
    },
    kinds: {
      kit(P, ch) { kit(P, ch); },                /* the unit's own slide: what do you use it for? */
      sounds(P, ch) { sounds(P, ch); },          /* working with words: hear the sentence, pick the spelling */
      crusoe(P, ch) { crusoe(P, ch); },          /* the reading: before, part by part, all of it */
      crusoetf(P, ch) { crusoeTF(P, ch); },      /* the reading: true or false, with the words that prove it */
      account(P, ch) { account(P, ch); },        /* the listening: hear it, pictures in order, true or false */
      advice(P, ch) { advice(P, ch); },          /* the writing: the advice board, the tips, your own advice */
      song(P, ch) { song(P, ch); },              /* the song with its missing words */
      quiz(P, ch) { quiz(P, ch); },              /* the unit quiz */
    },
    end: "S-O-S! The rescue boat is here. Great work, castaways!", endVi: "S-O-S! Thuyền cứu hộ đến rồi. Các bạn nhỏ trên đảo làm tốt lắm!",
    home: "SOS Island",
  });
})();
