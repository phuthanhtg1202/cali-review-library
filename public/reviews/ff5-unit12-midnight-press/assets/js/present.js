/* The Midnight Press, Family and Friends 5 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js
   (covers, today's plan, immersive pictures, lesson reviews, the unit review and the kit's games come from there);
   this file adds the unit's own slides. Each lesson is one page of tomorrow's paper and runs its own way:
   1 The club in the news    the photo story in two parts, then whole, the key lines out of the blur, who said it?,
                             quick lines, yes or no, mystery boxes
   2 In the newsroom         close-ups of the news tools, point to it, spell the -ing words, the pattern table,
                             how was it? (pick the -ing word), flash
   3 It was printed!         every passive on one board, built block by block, the passive press (an active
                             sentence goes between two rollers and comes out passive), put it in order, spin the wheel
   4 Hold the front page!    act the press words out, grammar intro then the steps, ask and answer, caption
                             detective (When, Where or Who?), guess the word
   5 The salary forum        half the jobs heard first, half plain, vote before reading, the letters post by post and
                             whole, who thinks so?, quick lines, odd one out, two teams
   6 On the radio            spotlight peek, the words, hear the interview and pick, the interview line by line, the
                             interview notes, the dream-job desk, built block by block, match, what's missing
   7 The opinion page        act half the words, zoom the rest, the opinion column part by part, plan an opinion,
                             the pattern table, say it from Vietnamese, mystery boxes
   8 Be a part of history    hear each word first, true or false facts, the song, quick lines, the history press,
                             the lesson's questions, flash
   Midnight Edition          every page on one slide, the reviews, set the headline in type, two teams, the press
                             mixed, mixed questions, guess the word */
(() => {
  const U = window.PEA_UNIT;
  const img = (n) => `assets/img/${n}.webp`;
  const lessonOf = (id) => U.lessons.find((L) => L.id === String(id));
  const SORT = '<svg class="pv-sorticon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>';
  const hot = (P, s) => P.esc(P.nice(s)).replace(/\*([^*]+)\*/g, '<b class="pv-hot">$1</b>');
  const plainOf = (s) => s.replace(/\*/g, "");

  /* ---------- a question with two to four answers: a tap picks one, a wrong one goes grey, the right one opens it ---------- */
  function choice(P, ch, part, label, rounds, draw, speak) {
    const M = P.misses();
    let cur = 0;
    const t = P.tap((arg) => { const k = cur, r = rounds[k]; if (r.choices[Number(arg)] === r.answer) { M.clear(k); P.redraw(2 * k + 1); } else M.add(k, Number(arg)); });
    P.add(ch, part, label, rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      cur = k;
      const opts = `<ul class="pv-opts" data-hold>${r.choices.map((c, j) => {
        const right = c === r.answer, miss = M.of(k).has(j);
        return `<li class="${open ? (right ? "is-right" : "is-out") : miss ? "is-miss" : ""}"${open || miss ? "" : t(j)}>${P.esc(P.nice(c))}</li>`;
      }).join("")}</ul>`;
      const body = draw(r, k, open, ctx);
      return `<article class="pv-slide pv-choice">${r.image ? P.pic(r.image) : ""}<div class="pv-text">${body}${opts}${!open && M.of(k).size ? P.vi("Chưa đúng. Thử lại nhé!") : ""}</div></article>`;
    }, (f) => speak(rounds[Math.floor(f / 2)], f % 2 === 1));
  }

  /* ---------- the unit's own slide: the passive press ---------- */
  const ROLL = {
    in: ["Into the press", "Đưa vào máy in"],
    be: ["Roller 1: the thing goes first, then was or were + past participle", "Trục 1: đồ vật lên đầu, rồi was / were + V3"],
    by: ["Roller 2: who did it goes behind by", "Trục 2: người làm đứng sau by"],
    noby: ["Roller 2: who did it? Not important, so no by", "Trục 2: ai làm không quan trọng, nên bỏ by"],
  };
  const PRESS = {
    "3": [
      { pic: "built", stages: [["in", "Our club built the tree house."], ["be", "*The tree house was built.*"], ["by", "The tree house was built *by our club*."]], vi: "Ngôi nhà trên cây do câu lạc bộ mình xây." },
      { pic: "taken", stages: [["in", "Mr. Cole took the photos."], ["be", "*The photos were taken.*"], ["by", "The photos were taken *by Mr. Cole*."]], vi: "Những tấm ảnh do chú Cole chụp." },
      { pic: "written", stages: [["in", "Ms. Hart wrote the article."], ["be", "*The article was written.*"], ["by", "The article was written *by Ms. Hart*."]], vi: "Bài báo do cô Hart viết." },
      { pic: "planted", stages: [["in", "The children planted ten trees."], ["be", "*Ten trees were planted.*"], ["by", "Ten trees were planted *by the children*."]], vi: "Mười cây do các bạn nhỏ trồng." },
    ],
    "8": [
      { pic: "invention", stages: [["in", "Alexander Graham Bell invented the telephone."], ["be", "*The telephone was invented.*"], ["by", "The telephone was invented *by Alexander Graham Bell*."]], vi: "Điện thoại do Alexander Graham Bell phát minh." },
      { pic: "statue", stages: [["in", "Workers built the Eiffel Tower in 1889."], ["be", "*The Eiffel Tower was built* in 1889."], ["noby", "The Eiffel Tower was built *in 1889*."]], vi: "Tháp Eiffel được xây năm 1889." },
      { pic: "discovery", stages: [["in", "Alexander Fleming discovered penicillin."], ["be", "*Penicillin was discovered.*"], ["by", "Penicillin was discovered *by Alexander Fleming*."]], vi: "Thuốc penicillin do Alexander Fleming tìm ra." },
    ],
    big: [
      { pic: "painted", stages: [["in", "The children painted the mural."], ["be", "*The mural was painted.*"], ["by", "The mural was painted *by the children*."]], vi: "Bức tranh tường do các bạn nhỏ vẽ." },
      { pic: "printed", stages: [["in", "The printers printed the newspapers at midnight."], ["be", "*The newspapers were printed* at midnight."], ["noby", "The newspapers were printed *at midnight*."]], vi: "Những tờ báo được in lúc nửa đêm." },
      { pic: "caption", stages: [["in", "Lucy wrote the caption."], ["be", "*The caption was written.*"], ["by", "The caption was written *by Lucy*."]], vi: "Chú thích do Lucy viết." },
    ],
  };
  function press(P, ch) {
    const list = PRESS[ch.big ? "big" : ch.id] || PRESS["3"];
    list.forEach((m, k) => {
      const n = m.stages.length;
      P.add(ch, "grammar", "The passive press", n, (ctx) => {
        const [roll, text] = m.stages[ctx.f], last = ctx.f === n - 1;
        return `<article class="pv-slide pv-press">${P.pic(img(m.pic))}
          <div class="pv-text">${P.kicker(`The passive press ${k + 1} / ${list.length}`, "Máy in câu bị động")}
            <div class="pv-rollers${ctx.f ? " is-turned" : ""}" aria-hidden="true"><span></span><span></span></div>
            <ol class="pv-sheets">${m.stages.map((s, j) => `<li class="${j < ctx.f ? "is-done" : j === ctx.f ? "is-now" : ""}">${P.esc(ROLL[s[0]][0].split(":")[0])}</li>`).join("")}</ol>
            <p class="pv-roll-name">${P.esc(ROLL[roll][0])} <span lang="vi">${P.esc(ROLL[roll][1])}</span></p>
            <p class="pv-press-line${ctx.f ? "" : " is-in"}${last ? " is-out" : ""}">${hot(P, text)}</p>
            ${last ? P.vi(m.vi) : ""}</div></article>`;
      }, (f) => (f === 0 || f === n - 1 ? plainOf(m.stages[f][1]) : ""));
    });
  }

  /* ---------- Lesson 1: who said it? ---------- */
  function whosaid(P, ch) {
    const rounds = [
      ["Can I ask you some questions?", "Ms. Hart", ["Ms. Hart", "Lucy", "Mr. Cole"], "story-1", "Cô hỏi các em vài câu được không?"],
      ["This tree house was built by our club last spring.", "Tom", ["Max", "Tom", "Ms. Hart"], "story-2", "Ngôi nhà trên cây này do câu lạc bộ tụi cháu xây."],
      ["It was taken at the river clean-up.", "Max", ["Lucy", "Mr. Cole", "Max"], "story-3", "Nó được chụp ở buổi dọn rác bên sông."],
      ["Smile for the camera, everyone!", "Mr. Cole", ["Mr. Cole", "Tom", "Ms. Hart"], "story-5", "Mọi người cười lên nào!"],
      ["Look! We’re in the newspaper!", "Lucy", ["Max", "Lucy", "Mr. Cole"], "story-6", "Nhìn kìa! Tụi mình lên báo rồi!"],
    ].map(([line, answer, choices, pic, vi]) => ({ line, answer, choices, image: img(pic), vi }));
    choice(P, ch, "check", "Who said it?", rounds,
      (r, k, open) => `${P.kicker(`Who said it? ${k + 1} / ${rounds.length}`, "Ai đã nói câu này?")}
        <p class="pv-quote">“${P.esc(P.nice(r.line))}”</p>${open ? P.vi(r.vi) : ""}`,
      (r, open) => (open ? `${r.answer}. ${r.line}` : r.line));
  }

  /* ---------- Lesson 2: how was it? pick the -ing word ---------- */
  function ingadj(P, ch) {
    const rounds = [
      ["The football match was ___!", "exciting", ["boring", "exciting"], "exciting", "Trận bóng đá thật hấp dẫn!"],
      ["The film was long and ___. I fell asleep.", "boring", ["boring", "amazing"], "boring", "Bộ phim dài và nhàm chán. Mình ngủ gật luôn."],
      ["The storm was ___. I hid under the bed!", "frightening", ["interesting", "frightening"], "frightening", "Cơn bão thật đáng sợ. Mình trốn dưới gầm giường!"],
      ["A cat on the front page? That’s ___!", "surprising", ["surprising", "boring"], "surprising", "Một con mèo trên trang nhất? Thật bất ngờ!"],
      ["The view from the tree house is ___!", "amazing", ["frightening", "amazing"], "amazing", "Cảnh nhìn từ ngôi nhà trên cây thật tuyệt!"],
    ].map(([line, answer, choices, pic, vi]) => ({ line, answer, choices, image: img(pic), vi }));
    choice(P, ch, "check", "How was it?", rounds,
      (r, k, open) => `${P.kicker(`How was it? ${k + 1} / ${rounds.length}`, "Nó thế nào?")}
        <p class="pv-gapline">${P.esc(P.nice(r.line)).replace("___", open ? `<b class="pv-hot">${r.answer}</b>` : '<span class="pv-gap" aria-label="blank"></span>')}</p>${open ? P.vi(r.vi) : P.vi("Chọn tính từ -ing hợp với bức tranh.")}`,
      (r, open) => (open ? r.line.replace("___", r.answer) : r.line.replace("___", "blank")));
  }

  /* ---------- Lesson 4: caption detective ---------- */
  function caption(P, ch) {
    const rounds = [
      ["___ was the photo taken?", "Last year.", "When", "front-page", "Tấm ảnh được chụp khi nào? — Năm ngoái."],
      ["___ were the newspapers printed?", "At the Midnight Press.", "Where", "printing-press", "Những tờ báo được in ở đâu? — Ở Nhà in Nửa Đêm."],
      ["___ was the headline written by?", "By Ms. Hart.", "Who", "headline", "Tiêu đề do ai viết? — Cô Hart."],
      ["___ was the time capsule buried?", "In the park.", "Where", "story-4", "Hộp thời gian được chôn ở đâu? — Trong công viên."],
      ["___ were the trees planted?", "Last spring.", "When", "planted", "Những cái cây được trồng khi nào? — Mùa xuân năm ngoái."],
      ["___ was the caption written by?", "By Lucy.", "Who", "caption", "Chú thích do ai viết? — Lucy."],
    ].map(([line, clue, answer, pic, vi]) => ({ line, clue, answer, image: img(pic), vi, choices: ["When", "Where", "Who"] }));
    choice(P, ch, "check", "Caption detective", rounds,
      (r, k, open) => `${P.kicker(`Caption detective ${k + 1} / ${rounds.length}`, "Thám tử chú thích ảnh")}
        <p class="pv-clue">${SORT}<span>${P.esc(P.nice(r.clue))}</span></p>
        <p class="pv-gapline">${P.esc(P.nice(r.line)).replace("___", open ? `<b class="pv-hot">${r.answer}</b>` : '<span class="pv-gap" aria-label="blank"></span>')}</p>${open ? P.vi(r.vi) : P.vi("Đọc câu trả lời. Hỏi bằng từ nào?")}`,
      (r, open) => (open ? `${r.line.replace("___", r.answer)} ${r.clue}` : r.clue));
  }

  /* ---------- Lesson 5: the forum ---------- */
  const VOTE = new Set();
  function forumideas(P, ch) {
    const F = lessonOf(ch.id).forum, n = F.ideas.length;
    const t = P.tap((arg) => { const k = Number(arg); if (VOTE.has(k)) VOTE.delete(k); else VOTE.add(k); P.redraw(); });
    P.add(ch, "story", "Before we read", n + 1, (ctx) => `<article class="pv-slide pv-vote">
        <div class="pv-vote-top">${P.kicker("Before we read", "Trước khi đọc")}
          <h2 class="pv-head">${P.esc(P.nice(F.title))} <span lang="vi">${P.esc(F.titleVi)}</span></h2>
          <p class="pv-ask">${ctx.f === n ? "Hands up! Which job deserves the most? Tap the winner." : "Which jobs are in the letters?"} <span lang="vi">${ctx.f === n ? "Giơ tay nào! Nghề nào xứng đáng nhất? Chạm vào nghề thắng." : "Những nghề nào có trong các bức thư?"}</span></p></div>
        <ul data-hold>${F.ideas.map(([name, src], k) => (k < ctx.f ? `<li class="${VOTE.has(k) ? "is-vote" : ""}"${ctx.f === n ? t(k) : ""}><img src="${src}" alt=""><b>${P.esc(name)}</b></li>` : `<li class="is-hidden"><span>?</span></li>`)).join("")}</ul></article>`,
    (f) => (f && f <= n ? F.ideas[f - 1][0] : F.title));
  }
  function forumposts(P, ch) {
    const F = lessonOf(ch.id).forum;
    F.posts.forEach((p, k) => {
      P.add(ch, "story", `Letter ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-letter">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Letters page · ${k + 1} / ${F.posts.length}`, "Trang thư bạn đọc")}
            <p class="pv-byline"><b>${P.esc(p.who)}, ${p.age}</b>${p.to ? ` <span>to ${P.esc(p.to)}</span>` : ""}</p>
            <p class="pv-para">${P.esc(P.nice(p.en)).replace(P.esc(P.nice(p.key)), `<b class="pv-hot">${P.esc(P.nice(p.key))}</b>`)}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`,
      (f) => (f ? "" : p.en));
    });
  }
  function forumwhole(P, ch) {
    const F = lessonOf(ch.id).forum;
    P.add(ch, "story", "The whole letters page", 1, () => `<article class="pv-slide pv-letters">
        <h2 class="pv-head">${P.esc(P.nice(F.title))} <span lang="vi">${P.esc(F.titleVi)}</span></h2>
        <ol>${F.posts.map((p) => `<li><b>${P.esc(p.who)}</b><span>${P.esc(P.nice(p.en))}</span></li>`).join("")}</ol></article>`,
    () => F.posts.map((p) => p.en).join(" "));
  }
  function forumwho(P, ch) {
    const F = lessonOf(ch.id).forum, names = F.posts.map((p) => p.who);
    const rounds = F.who.map((d) => ({ ...d, choices: names, image: F.posts.find((p) => p.who === d.answer).image }));
    choice(P, ch, "check", "Who thinks so?", rounds,
      (d, k, open) => `${P.kicker(`Who thinks so? ${k + 1} / ${rounds.length}`, "Ai nghĩ như vậy?")}
        <p class="pv-prompt">${P.esc(P.nice(d.line))}</p>${P.vi(d.vi)}${open ? `<p class="pv-proof">“…${P.esc(P.nice(d.proof))}…”</p>` : ""}`,
      (d, open) => (open ? `${d.answer}. ${d.proof}` : d.line));
  }

  /* ---------- Lesson 6: the radio interview ---------- */
  function radiohear(P, ch) {
    const S = lessonOf(ch.id).listening;
    const script = S.script.map((l) => l[1]).join(" ");
    const right = S.pictures.findIndex((p) => p.right);
    const MISS = new Set();
    const t = P.tap((arg) => { if (Number(arg) === right) P.redraw(1); else { MISS.add(Number(arg)); P.redraw(); } });
    P.add(ch, "story", "Listen: who would like to be famous?", 2, (ctx) => `<article class="pv-slide pv-hear">
        <h2 class="pv-head">${ctx.f ? "It’s B! Nina would like to be a famous singer." : "Listen to the radio. Who would like to be famous?"} <span lang="vi">${ctx.f ? "Là tranh B! Nina muốn làm ca sĩ nổi tiếng." : "Nghe radio nhé. Bạn nào muốn nổi tiếng?"}</span></h2>
        <button type="button" class="pv-play" data-play="${P.esc(script)}"><span class="pv-onair" aria-hidden="true">On air</span><span>Play the interview</span></button>
        <ul data-hold>${S.pictures.map((p, i) => `<li class="${ctx.f && i === right ? "is-right" : ctx.f ? "is-out" : MISS.has(i) ? "is-miss" : ""}"${ctx.f || MISS.has(i) ? "" : t(i)}><img src="${p.image}" alt=""><b>${p.id}</b>${ctx.f ? `<span>${P.esc(p.en)}</span>` : ""}</li>`).join("")}</ul></article>`,
    (f) => (f ? "Nina would like to be a singer." : script));
  }
  function radioscript(P, ch) {
    const S = lessonOf(ch.id).listening, n = S.script.length;
    P.add(ch, "story", "The interview, line by line", n, (ctx) => `<article class="pv-slide pv-onairlog">${P.pic(S.image)}
        <div class="pv-text">${P.kicker("The interview, line by line", "Từng câu của bài phỏng vấn")}
          <ol>${S.script.slice(0, ctx.f + 1).map(([who, en, vi], k) => `<li class="${who === "Host" ? "is-host" : "is-guest"}${k === ctx.f ? " is-now" : ""}"><b>${P.esc(who)}</b><span>${P.esc(P.nice(en))}</span>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol></div></article>`,
    (f) => S.script[f][1]);
  }
  function radionotes(P, ch) {
    const S = lessonOf(ch.id).listening;
    const rounds = S.record.map(([label, labelVi, answer, choices], i) => ({ label, labelVi, answer, choices: i % 2 ? [...choices].reverse() : choices }));
    choice(P, ch, "check", "Interview notes", rounds,
      (r, k, open) => `${P.kicker(`Interview notes ${k + 1} / ${rounds.length}`, "Ghi chép phỏng vấn")}
        <table class="pv-notes"><tbody>${rounds.map((x, j) => `<tr class="${j === k ? "is-now" : ""}"><th>${P.esc(P.nice(x.label))} <span lang="vi">${P.esc(x.labelVi)}</span></th><td>${j < k || (j === k && open) ? P.esc(P.nice(x.answer)) : j === k ? "?" : ""}</td></tr>`).join("")}</tbody></table>`,
      (r, open) => (open ? `${r.label}: ${r.answer}` : r.label));
  }
  const DREAM = [
    ["a singer", "singer", "I love music", "ca sĩ", "mình yêu âm nhạc"], ["a vet", "vet", "I love animals", "bác sĩ thú y", "mình yêu động vật"],
    ["an astronaut", "astronaut", "I want to see the Earth from space", "phi hành gia", "mình muốn ngắm Trái Đất từ vũ trụ"],
    ["an actor", "actor", "I love films", "diễn viên", "mình yêu phim ảnh"], ["a teacher", "teacher", "I like helping children", "giáo viên", "mình thích giúp đỡ các bạn nhỏ"],
    ["a scientist", "scientist", "I want to make discoveries", "nhà khoa học", "mình muốn khám phá điều mới"],
  ];
  let dreamPick = -1;
  function dreamjob(P, ch) {
    const t = P.tap((arg) => { dreamPick = Number(arg); P.redraw(); });
    P.add(ch, "check", "The dream-job desk", 1, () => {
      const d = DREAM[dreamPick];
      return `<article class="pv-slide pv-dream">
        <h2 class="pv-head">What would you like to be? Tap a job, then say why. <span lang="vi">Em muốn làm nghề gì? Chạm vào một nghề rồi nói lý do.</span></h2>
        <ul data-hold>${DREAM.map(([job, pic], i) => `<li class="${i === dreamPick ? "is-picked" : ""}"${t(i)}><img src="${img(pic)}" alt=""><b>${P.esc(job)}</b></li>`).join("")}</ul>
        <p class="pv-dreamline">${d ? `I’d like to be <b class="pv-hot">${P.esc(d[0])}</b> because ${P.esc(d[2])}.` : "I’d like to be … because …"}</p>
        ${d ? P.vi(`Mình muốn làm ${d[3]} vì ${d[4]}.`) : ""}</article>`;
    }, () => (DREAM[dreamPick] ? `I'd like to be ${DREAM[dreamPick][0]} because ${DREAM[dreamPick][2]}.` : "What would you like to be?"));
  }

  /* ---------- Lesson 7: the opinion column ---------- */
  function opinionparts(P, ch) {
    const W = lessonOf(ch.id).writing, n = W.parts.length;
    P.add(ch, "story", "The opinion column", n, (ctx) => `<article class="pv-slide pv-column">
        <div class="pv-column-in"><p class="pv-mast">The Midnight Press · Opinion</p>
          ${W.parts.slice(0, ctx.f + 1).map((p, i) => `<div class="pv-part${i === ctx.f ? " is-now" : ""}${i === 0 ? " is-head" : ""}"><span class="pv-tag">${P.esc(p.name)} <span lang="vi">${P.esc(p.nameVi)}</span></span><p>${P.esc(P.nice(p.en))}</p>${i === ctx.f ? P.vi(p.vi) : ""}</div>`).join("")}</div></article>`,
    (f) => W.parts[f].en);
  }
  const PLAN = {};
  function opinionplan(P, ch) {
    const W = lessonOf(ch.id).writing, n = W.frames.length;
    let f0 = 0;
    const t = P.tap((arg) => { PLAN[f0] = W.frames[f0].options[Number(arg)]; P.redraw(f0 + 1); });
    const text = () => W.frames.map((_, i) => PLAN[i] || "______").join(" ");
    P.add(ch, "story", "Plan an opinion", n + 1, (ctx) => {
      f0 = ctx.f;
      const f = W.frames[ctx.f];
      return `<article class="pv-slide pv-plan">
        <h2 class="pv-head">${ctx.f < n ? `${P.esc(P.nice(f.ask))} <span lang="vi">${P.esc(f.askVi)}</span>` : "Our opinion text <span lang=\"vi\">Bài nêu ý kiến của lớp mình</span>"}</h2>
        ${ctx.f < n ? `<ul class="pv-opts is-wide" data-hold>${f.options.map((o, j) => `<li${t(j)}>${P.esc(P.nice(o))}</li>`).join("")}</ul>` : ""}
        <p class="pv-draft"><b>${P.esc(P.nice(W.parts[0].en))}</b> ${P.esc(P.nice(text()))}</p>
        ${ctx.f === n ? P.vi("Chép vào vở, rồi thêm một ví dụ bắt đầu bằng For example.") : ""}</article>`;
    }, (f) => (f < n ? W.frames[f].ask : text()));
  }

  /* ---------- Lesson 8: true or false, and the song ---------- */
  function facts(P, ch) {
    const S = lessonOf(ch.id).song;
    const rounds = S.facts.map(([en, vi, pic, ok]) => ({ en, vi, image: img(pic), choices: ["True", "False"], answer: ok ? "True" : "False" }));
    choice(P, ch, "check", "True or false?", rounds,
      (r, k, open) => `${P.kicker(`Fact check ${k + 1} / ${rounds.length}`, "Đúng hay sai?")}<p class="pv-big is-mid">${P.esc(P.nice(r.en))}</p>${P.vi(r.vi)}`,
      (r, open) => (open ? `${r.answer}. ${r.en}` : `${r.en} True or false?`));
  }
  const HEARD = new Set();
  function songtap(P, ch) {
    const S = lessonOf(ch.id).song;
    const t = P.tap((arg) => { HEARD.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">${P.pic(S.image)}
        <div class="pv-text">${P.kicker(`Song · Student Book page ${S.page}`, "Bài hát")}
          <h2 class="pv-head">${P.esc(P.nice(S.title))} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
          ${ctx.f ? `<p class="pv-ask">Tap a word when you hear it! <span lang="vi">Chạm vào từ khi em nghe thấy!</span></p>
            <ul class="pv-listen" data-hold>${S.listenFor.map((w) => `<li class="${HEARD.has(w) ? "is-heard" : ""}"${t(w)}>${SORT}${P.esc(w)}</li>`).join("")}</ul>`
          : `<p class="pv-para">${P.esc(P.nice(S.note))}</p>${P.vi(S.noteVi)}`}</div></article>`,
    (f) => (f ? "" : S.title));
  }

  /* ---------- the Midnight Edition: set the headline in type ---------- */
  function typeset(P, ch) {
    const items = U.collect.items, n = items.length, HEAD = U.collect.headline, order = [];
    const letters = [...HEAD].filter((c) => c !== " ").length;
    let f0 = 0;
    const t = P.tap((arg) => { const k = Number(arg); if (order.indexOf(k) < f0) return; P.bring(order, k, f0); P.redraw(f0 + 1); });
    P.add(ch, "recap", "Set the headline", n + 1, (ctx) => {
      f0 = ctx.f;
      for (let i = 0; i < n; i++) if (!order.includes(i)) order.push(i);
      const set = new Set(order.slice(0, ctx.f)), shown = Math.round((ctx.f / n) * letters);
      let k = 0;
      const head = [...HEAD].map((c) => { if (c === " ") return '<span class="sp"></span>'; k++; return `<span class="pv-type${k <= shown ? " is-set" : ""}">${k <= shown ? P.esc(c) : ""}</span>`; }).join("");
      return `<article class="pv-slide pv-typeset">
        <p class="pv-headline" aria-label="${ctx.f === n ? P.esc(HEAD) : `${ctx.f} of ${n}`}">${head}</p>
        <h2 class="pv-head">${ctx.f === n ? P.esc(U.collect.cheerAll) : "Pick an empty photo. Name it to set more type!"} <span lang="vi">${ctx.f === n ? "Báo đã phát hành!" : "Chọn một ô ảnh trống. Gọi tên để xếp thêm chữ!"}</span></h2>
        <ol data-hold>${items.map((it, i) => (set.has(i) ? `<li class="is-set${i === order[ctx.f - 1] && ctx.fresh ? " is-new" : ""}"><img src="${it.image}" alt=""><b>${P.esc(P.nice(it.word))}</b></li>`
          : `<li class="is-empty"${t(i)}><span>${i + 1}</span></li>`)).join("")}</ol></article>`;
    }, (f) => (f === 0 ? "" : f === n ? U.collect.cheerAll : items[order[f - 1]].word));
  }

  document.addEventListener("click", (e) => {
    const play = e.target.closest && e.target.closest("[data-play]");
    if (play && window.PeaKit) window.PeaKit.say(play.dataset.play, { rate: 0.82 });
  });

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "Midnight Edition", bigVi: "Số báo Nửa Đêm",
    tints: ["lamp", "flash", "press", "proof", "letters", "radio", "column", "history"],
    bigTint: "midnight",
    calm: true,
    immersive: true,
    rate: 0.8,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this? How was it?", "Đây là gì? Nó thế nào?"],
      3: ["What was done?", "Việc gì đã được làm?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s this job?", "Đây là nghề gì?"],
      6: ["What would they like to be?", "Các bạn muốn làm nghề gì?"],
      7: ["What’s the word?", "Từ này là gì?"],
      8: ["What’s this?", "Đây là gì?"],
    },
    covers: {
      1: { image: img("cover-1"), title: "Why is a reporter at the tree house?", titleVi: "Sao phóng viên lại đến ngôi nhà trên cây?", at: "55% 40%" },
      2: { image: img("cover-2"), title: "Lights, camera, flash!", titleVi: "Đèn, máy ảnh, flash!", at: "50% 45%" },
      3: { image: img("cover-3"), title: "It was printed at midnight!", titleVi: "Nó được in lúc nửa đêm!", at: "50% 45%" },
      4: { image: img("cover-4"), title: "Who took this photo?!", titleVi: "Ai đã chụp tấm ảnh này?!", at: "50% 40%" },
      5: { image: img("cover-5"), title: "Who deserves the most money?", titleVi: "Ai xứng đáng được nhiều tiền nhất?", at: "50% 45%" },
      6: { image: img("cover-6"), title: "Would YOU like to be famous?", titleVi: "EM có muốn nổi tiếng không?", at: "50% 40%" },
      7: { image: img("cover-7"), title: "Are famous people good role models?", titleVi: "Người nổi tiếng có là tấm gương tốt?", at: "50% 45%" },
      8: { image: img("cover-8"), title: "Can you be a part of history?", titleVi: "Em có thể là một phần của lịch sử?", at: "50% 45%" },
      big: { image: img("hero"), title: "Print the missing headline!", titleVi: "In tiêu đề còn thiếu nào!", at: "50% 45%" },
    },
    teams: [["Headlines", "Đội Tiêu Đề"], ["Deadlines", "Đội Hạn Chót"]],
    intro: {
      title: ["Tonight’s pages", "Hôm nay mình học gì"],
      names: {
        press: ["Passive press", "Máy in bị động"], whosaid: ["Who said it?", "Ai đã nói?"], ingadj: ["How was it?", "Nó thế nào?"],
        caption: ["Caption detective", "Thám tử chú thích"], forumwho: ["Who thinks so?", "Ai nghĩ vậy?"], dreamjob: ["Dream-job desk", "Bàn nghề mơ ước"],
        facts: ["Fact check", "Kiểm tra sự thật"], typeset: ["Set the headline", "Xếp chữ tiêu đề"],
      },
      book: { forumideas: "reading", forumposts: "reading", forumwhole: "reading", forumwho: "reading", radiohear: "listen", radioscript: "listen", radionotes: "listen", opinionparts: "writing", opinionplan: "writing", songtap: "song" },
    },
    goals: {
      1: [["I can ask for an interview.", "Em xin phỏng vấn được bằng Can I ask you…?"], ["I can tell the story of the club in the news.", "Em kể được chuyện câu lạc bộ lên báo."]],
      2: [["I can name eight news words.", "Em gọi tên được tám từ về tin tức."], ["I can make -ing adjectives.", "Em tạo được tính từ -ing."]],
      3: [["I can say what was done with was / were + past participle.", "Em nói được việc đã được làm với was / were + V3."]],
      4: [["I can ask When, Where and Who … by?", "Em hỏi được When, Where và Who … by?"], ["I can answer Yes, it was. / No, it wasn’t.", "Em trả lời ngắn được."]],
      5: [["I can read four opinions and find the reasons.", "Em đọc bốn ý kiến và tìm được lý do."], ["I can say I agree or I disagree.", "Em nói được mình đồng ý hay không."]],
      6: [["I can say my dream job and why.", "Em nói được nghề mơ ước và lý do."], ["I can answer Would you like to be famous?", "Em trả lời được Would you like to be famous?"]],
      7: [["I can plan an opinion text with reasons.", "Em lên được dàn ý bài nêu ý kiến có lý do."]],
      8: [["I can tell facts from history in the passive.", "Em kể được sự thật lịch sử ở thể bị động."], ["I can sing the song.", "Em hát được bài hát."]],
    },
    review: { title: ["Eight pages", "Tám trang báo"], prompt: ["Name them!", "Gọi tên nào!"], cando: ["I can …", "Em làm được …"], done: ["The paper is out!", "Báo đã phát hành!"], doneImage: img("press-room") },
    flow: {
      1: ["cover", "intro", "story-a", "story-b", "story-all", "words:reveal", "whosaid", "structure", "grammar:quick", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "find-a", "words-b:spell", "structure", "grammar:table", "ingadj", "flash", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "grammar", "press", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "words:act", "structure", "grammar-intro", "grammar-steps", "chat", "caption", "guess", "lesson-review"],
      5: ["cover", "intro", "words-a:listen", "words-b", "forumideas", "forumposts", "forumwhole", "forumwho", "structure", "grammar:quick", "odd", "teams", "lesson-review"],
      6: ["cover", "intro", "peek", "words", "radiohear", "radioscript", "radionotes", "dreamjob", "structure", "grammar", "match", "missing", "lesson-review"],
      7: ["cover", "intro", "words-a:act", "words-b:zoom", "opinionparts", "opinionplan", "structure", "grammar:table", "recall", "mystery", "lesson-review"],
      8: ["cover", "intro", "words:listen", "facts", "songtap", "structure", "grammar:quick", "press", "checks", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "typeset", "teams", "press", "checks", "guess", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack" },
      3: { gram: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip" },
      7: { word: "stack", quiz: "flip" },
      8: { word: "flip", gram: "flip" },
    },
    kinds: {
      press(P, ch, v) { press(P, ch, v); },
      whosaid(P, ch, v) { whosaid(P, ch, v); },
      ingadj(P, ch, v) { ingadj(P, ch, v); },
      caption(P, ch, v) { caption(P, ch, v); },
      forumideas(P, ch, v) { forumideas(P, ch, v); },
      forumposts(P, ch, v) { forumposts(P, ch, v); },
      forumwhole(P, ch, v) { forumwhole(P, ch, v); },
      forumwho(P, ch, v) { forumwho(P, ch, v); },
      radiohear(P, ch, v) { radiohear(P, ch, v); },
      radioscript(P, ch, v) { radioscript(P, ch, v); },
      radionotes(P, ch, v) { radionotes(P, ch, v); },
      dreamjob(P, ch, v) { dreamjob(P, ch, v); },
      opinionparts(P, ch, v) { opinionparts(P, ch, v); },
      opinionplan(P, ch, v) { opinionplan(P, ch, v); },
      facts(P, ch, v) { facts(P, ch, v); },
      songtap(P, ch, v) { songtap(P, ch, v); },
      typeset(P, ch, v) { typeset(P, ch, v); },
    },
    end: "The paper is out! Great work, editors!", endVi: "Báo đã phát hành! Các biên tập viên giỏi lắm!",
    home: "The Midnight Press",
  });
})();
