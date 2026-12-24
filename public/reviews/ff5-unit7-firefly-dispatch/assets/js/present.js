/* Firefly Dispatch, Family and Friends 5 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js
   (covers, today's plan, immersive pictures, lesson reviews, the unit review and the kit's games come from there);
   this file adds the unit's own slides. Each lesson is one call line on the night desk and runs its own way:
   1 The mystery skateboarder  the story in two parts, then the whole story, act the key lines out, quick lines,
                               yes or no, mystery boxes
   2 The first aid kit         close-ups of the hurts and helps, point to it, act out the two-part verbs, the pattern
                               table, match, guess the word (the teacher picks the letters)
   3 Pass on the message       hear each phrase first, the rule built block by block, the message relay (a quote hops
                               along the fireflies and changes at each hop), put it in order, flash
   4 Said or told?             every hospital word on one board, quick lines, said or told? cards, say it from
                               Vietnamese, spin the wheel
   5 A firefighter's day       spotlight peek, words out of the blur, guess before reading, the shift log paragraph by
                               paragraph and whole, were you right?, put the shift in order, the steps, two teams
   6 Emergency call            spell the words, hear the call and pick what happened, the call line by line, fill in
                               the call record, built block by block, ask and answer, what's missing
   7 Hot off the press         half the words heard first, half in close-up, the newspaper built part by part, which
                               is the headline?, the pattern table, plan a news report, odd one out, guess the word
   8 Whenever you're in danger the words, safe or not safe?, the song, quick lines, the relay with time words, the
                               lesson's questions, flash
   Night shift                 every line on one slide, light the town window by window, the relay mixed, spin, review
                               each line, two teams, mixed questions */
(() => {
  const U = window.PEA_UNIT;
  const img = (n) => `assets/img/${n}.webp`;
  const lessonOf = (id) => U.lessons.find((L) => L.id === String(id));
  const FLY = '<svg class="pv-fly" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13.5" rx="3" ry="5"/><path d="M12 8.5c-3-4-7-3-7-.5s3.5 3 7 2.5M12 8.5c3-4 7-3 7-.5s-3.5 3-7 2.5"/></svg>';
  const hot = (P, s) => P.esc(P.nice(s)).replace(/\*([^*]+)\*/g, '<b class="pv-hot">$1</b>');
  const plainOf = (s) => s.replace(/\*/g, "");

  /* ---------- a question with two or three answers: a tap picks one, a wrong one goes grey, the right one opens it ---------- */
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

  /* ---------- the unit's own slide: the message relay ---------- */
  const HOPS = {
    quote: ["On the phone", "Trên điện thoại"], marks: ["Hop 1: the quote marks go", "Bước 1: bỏ dấu ngoặc kép"],
    who: ["Hop 2: the person changes", "Bước 2: đổi người"], verb: ["Hop 3: the verb steps back", "Bước 3: lùi thì động từ"],
    time: ["Hop 4: the time word changes", "Bước 4: đổi từ chỉ thời gian"],
  };
  const RELAY = {
    "3": [
      { pic: "need-help", stages: [["quote", "“I need help,” said Ben."], ["marks", "*Ben said* I need help."], ["who", "Ben said *he* need help."], ["verb", "Ben said he *needed* help."]], vi: "Ben nói rằng cậu ấy cần giúp đỡ." },
      { pic: "feel-dizzy", stages: [["quote", "“I feel dizzy,” said Mia."], ["marks", "*Mia said* I feel dizzy."], ["who", "Mia said *she* feel dizzy."], ["verb", "Mia said she *felt* dizzy."]], vi: "Mia nói rằng bạn ấy thấy chóng mặt." },
      { pic: "wear-helmet", stages: [["quote", "“I’m wearing a helmet,” said Holly."], ["marks", "*Holly said* I’m wearing a helmet."], ["who", "Holly said *she* is wearing a helmet."], ["verb", "Holly said she *was wearing* a helmet."]], vi: "Holly nói rằng bạn ấy đang đội mũ bảo hiểm." },
      { pic: "call-ambulance", stages: [["quote", "“I called an ambulance,” said Mia."], ["marks", "*Mia said* I called an ambulance."], ["who", "Mia said *she* called an ambulance."], ["verb", "Mia said she *had called* an ambulance."]], vi: "Mia nói rằng bạn ấy đã gọi xe cứu thương." },
    ],
    "8": [
      { pic: "safe", stages: [["quote", "“I’m safe now,” said Mia."], ["marks", "*Mia said* I’m safe now."], ["who", "Mia said *she* is safe now."], ["verb", "Mia said she *was* safe now."], ["time", "Mia said she was safe *then*."]], vi: "Mia nói rằng lúc đó bạn ấy đã an toàn." },
      { pic: "emergency-number", stages: [["quote", "“I’ll call you tomorrow,” said Holly."], ["marks", "*Holly said* I’ll call you tomorrow."], ["who", "Holly said *she*’ll call me tomorrow."], ["verb", "Holly said she *would* call me tomorrow."], ["time", "Holly said she would call me *the next day*."]], vi: "Holly nói rằng bạn ấy sẽ gọi cho mình vào ngày hôm sau." },
      { pic: "call-help", stages: [["quote", "“I called for help today,” said Ben."], ["marks", "*Ben said* I called for help today."], ["who", "Ben said *he* called for help today."], ["verb", "Ben said he *had called* for help today."], ["time", "Ben said he had called for help *that day*."]], vi: "Ben nói rằng hôm đó cậu ấy đã gọi người giúp." },
    ],
    big: [
      { pic: "accident", stages: [["quote", "“There’s been an accident,” said Holly."], ["marks", "*Holly said* there’s been an accident."], ["verb", "Holly said there *had been* an accident."]], vi: "Holly nói rằng đã có một vụ tai nạn." },
      { pic: "interview", stages: [["quote", "“I was scared,” said Mrs. Grant."], ["marks", "*Mrs. Grant said* I was scared."], ["who", "Mrs. Grant said *she* was scared."], ["verb", "Mrs. Grant said she *had been* scared."]], vi: "Bà Grant nói rằng bà đã rất sợ." },
      { pic: "doctor", stages: [["quote", "“You can go home tomorrow,” the doctor told Leo."], ["marks", "*The doctor told Leo* you can go home tomorrow."], ["who", "The doctor told Leo *he* can go home tomorrow."], ["verb", "The doctor told Leo he *could* go home tomorrow."], ["time", "The doctor told Leo he could go home *the next day*."]], vi: "Bác sĩ bảo Leo cậu ấy có thể về nhà vào ngày hôm sau." },
    ],
  };
  function relay(P, ch, variant) {
    const list = RELAY[ch.big ? "big" : ch.id] || RELAY["3"];
    list.forEach((m, k) => {
      const n = m.stages.length;
      P.add(ch, "grammar", "Message relay", n, (ctx) => {
        const [hop, text] = m.stages[ctx.f], last = ctx.f === n - 1;
        return `<article class="pv-slide pv-relay">${P.pic(img(m.pic))}
          <div class="pv-text">${P.kicker(`Message relay ${k + 1} / ${list.length}`, "Chuyền lời nhắn")}
            <ol class="pv-hops">${m.stages.map((s, j) => `<li class="${j < ctx.f ? "is-done" : j === ctx.f ? "is-now" : ""}">${FLY}<span>${P.esc(HOPS[s[0]][0].replace(/^Hop \d: /, ""))}</span></li>`).join("")}</ol>
            <p class="pv-hop-name">${P.esc(HOPS[hop][0])} <span lang="vi">${P.esc(HOPS[hop][1])}</span></p>
            <p class="pv-relay-line${ctx.f ? "" : " is-quote"}${last ? " is-done" : ""}">${hot(P, text)}</p>
            ${last ? P.vi(m.vi) : ""}</div></article>`;
      }, (f) => (f === 0 || f === n - 1 ? plainOf(m.stages[f][1]) : ""));
    });
  }

  /* ---------- Lesson 4: said or told? ---------- */
  function saidtold(P, ch) {
    const rounds = [
      ["The doctor ___ Leo he needed an X-ray.", "told", "doctor", "Bác sĩ bảo Leo rằng cậu ấy cần chụp X-quang."],
      ["The nurse ___ the X-ray was ready.", "said", "nurse", "Cô y tá nói rằng phim X-quang đã có."],
      ["Leo ___ his mom he was OK.", "told", "crutches", "Leo bảo mẹ rằng cậu ấy ổn."],
      ["Mia ___ that she had called an ambulance.", "said", "call-ambulance", "Mia nói rằng bạn ấy đã gọi xe cứu thương."],
      ["The firefighter ___ us to stay calm.", "told", "firefighter", "Chú lính cứu hỏa bảo chúng mình giữ bình tĩnh."],
    ].map(([line, answer, pic, vi]) => ({ line, answer, image: img(pic), vi, choices: ["said", "told"] }));
    choice(P, ch, "check", "Said or told?", rounds,
      (r, k, open) => `${P.kicker(`Said or told? ${k + 1} / ${rounds.length}`, "said hay told?")}
        <p class="pv-gapline">${P.esc(P.nice(r.line)).replace("___", open ? `<b class="pv-hot">${r.answer}</b>` : '<span class="pv-gap" aria-label="blank"></span>')}</p>${open ? P.vi(r.vi) : P.vi("Có người nghe ngay sau? → told")}`,
      (r, open) => (open ? r.line.replace("___", r.answer) : r.line.replace("___", "blank")));
  }

  /* ---------- Lesson 5: the reading, a firefighter's shift ---------- */
  function guessfirst(P, ch) {
    const R = lessonOf(ch.id).reading;
    P.add(ch, "story", "Before we read", R.ideas.length + 1, (ctx) => `<article class="pv-slide pv-guess">${P.pic(R.image)}
        <div class="pv-text">${P.kicker("Before we read", "Trước khi đọc")}
          <h2 class="pv-head">${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
          <p class="pv-ask">True or false? Guess with your hands. <span lang="vi">Đúng hay sai? Giơ tay đoán nào.</span></p>
          <ol class="pv-ideas">${R.ideas.map((d, k) => (k < ctx.f ? `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><span>${P.esc(P.nice(d.line))}</span>${P.vi(d.vi)}</li>` : "")).join("")}</ol></div></article>`,
    (f) => (f ? R.ideas[f - 1].line : R.title));
  }
  function shiftlog(P, ch) {
    const R = lessonOf(ch.id).reading;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Shift log ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-log">${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Shift log ${k + 1} / ${R.parts.length}`, "Nhật ký ca trực")}
            <p class="pv-time">${P.esc(p.name)}</p><h2 class="pv-head">${P.esc(p.heading)}</h2>
            <p class="pv-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`,
      (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole shift", 1, () => `<article class="pv-slide pv-whole">
        <h2 class="pv-head">${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <ol>${R.parts.map((p) => `<li><b>${P.esc(p.name)}</b><span>${P.esc(P.nice(p.en))}</span></li>`).join("")}</ol></article>`,
    () => R.parts.map((p) => p.en).join(" "));
  }
  function proof(P, ch) {
    const R = lessonOf(ch.id).reading;
    const rounds = R.ideas.map((d) => ({ ...d, choices: ["True", "False"], answer: d.yes ? "True" : "False", image: R.parts[d.proof].image }));
    choice(P, ch, "check", "Were you right?", rounds,
      (d, k, open) => `${P.kicker(`Were you right? ${k + 1} / ${rounds.length}`, "Em đoán đúng không?")}
        <p class="pv-prompt">${P.esc(P.nice(d.line))}</p>${P.vi(d.vi)}${open ? `<p class="pv-proof">${P.esc(P.nice(R.parts[d.proof].en))}</p>` : ""}`,
      (d, open) => (open ? R.parts[d.proof].en : d.line));
  }
  function shiftorder(P, ch) {
    const R = lessonOf(ch.id).reading, n = R.parts.length;
    const mixed = [3, 0, 4, 2, 1].filter((i) => i < n);
    let f0 = 0;
    const t = P.tap((arg) => { if (Number(arg) === f0) P.redraw(f0 + 1); else { MISS.add(Number(arg)); P.redraw(); } });
    const MISS = new Set();
    P.add(ch, "check", "Put the shift in order", n + 1, (ctx) => {
      f0 = ctx.f; if (ctx.fresh) MISS.clear();
      return `<article class="pv-slide pv-order-shift">
        <h2 class="pv-head">${ctx.f < n ? "What happens next? Tap it." : "Sam’s shift, in order!"} <span lang="vi">${ctx.f < n ? "Việc gì xảy ra tiếp theo? Chạm vào tranh." : "Ca trực của Sam theo đúng thứ tự!"}</span></h2>
        <ul data-hold>${mixed.map((i) => { const placed = i < ctx.f, p = R.parts[i];
          return `<li class="${placed ? "is-placed" : MISS.has(i) ? "is-miss" : ""}"${placed ? "" : t(i)}><img src="${p.image}" alt=""><b>${placed ? `${i + 1}. ${P.esc(p.name)}` : "?"}</b><span>${placed ? P.esc(p.heading) : ""}</span></li>`; }).join("")}</ul></article>`;
    }, (f) => (f ? `${R.parts[f - 1].name}. ${R.parts[f - 1].heading}.` : "What happens first?"));
  }

  /* ---------- Lesson 6: the emergency call ---------- */
  function callhear(P, ch) {
    const S = lessonOf(ch.id).listening;
    const script = S.script.map((l) => l[1]).join(" ");
    const right = S.pictures.findIndex((p) => p.right);
    const MISS = new Set();
    const t = P.tap((arg) => { if (Number(arg) === right) P.redraw(1); else { MISS.add(Number(arg)); P.redraw(); } });
    P.add(ch, "story", "Listen: what happened?", 2, (ctx) => `<article class="pv-slide pv-hear">
        <h2 class="pv-head">${ctx.f ? "It’s B! A boy fell off his bike." : "Listen to the call. What happened?"} <span lang="vi">${ctx.f ? "Là tranh B! Một bạn trai bị ngã xe đạp." : "Nghe cuộc gọi. Chuyện gì đã xảy ra?"}</span></h2>
        <button type="button" class="pv-play" data-play="${P.esc(script)}">${FLY}<span>Play the call</span></button>
        <ul data-hold>${S.pictures.map((p, i) => `<li class="${ctx.f && i === right ? "is-right" : ctx.f ? "is-out" : MISS.has(i) ? "is-miss" : ""}"${ctx.f || MISS.has(i) ? "" : t(i)}><img src="${p.image}" alt=""><b>${p.id}</b>${ctx.f ? `<span>${P.esc(p.en)}</span>` : ""}</li>`).join("")}</ul></article>`,
    (f) => (f ? "A boy fell off his bike." : script));
  }
  function callscript(P, ch) {
    const S = lessonOf(ch.id).listening, n = S.script.length;
    P.add(ch, "story", "The call, line by line", n, (ctx) => `<article class="pv-slide pv-callscript">${P.pic(S.image)}
        <div class="pv-text">${P.kicker("The call, line by line", "Từng câu của cuộc gọi")}
          <ol>${S.script.slice(0, ctx.f + 1).map(([who, en, vi], k) => `<li class="${who === "Operator" ? "is-op" : "is-caller"}${k === ctx.f ? " is-now" : ""}"><b>${P.esc(who)}</b><span>${P.esc(P.nice(en))}</span>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol></div></article>`,
    (f) => S.script[f][1]);
  }
  function callrecord(P, ch) {
    const S = lessonOf(ch.id).listening;
    const rounds = S.record.map(([label, labelVi, answer, choices], i) => ({ label, labelVi, answer, choices: i % 2 ? [...choices].reverse() : choices }));
    let done = 0;
    choice(P, ch, "check", "The call record", rounds,
      (r, k, open) => { if (open) done = Math.max(done, k + 1);
        return `${P.kicker(`The call record ${k + 1} / ${rounds.length}`, "Phiếu ghi cuộc gọi")}
        <table class="pv-record"><tbody>${rounds.map((x, j) => `<tr class="${j === k ? "is-now" : ""}"><th>${P.esc(x.label)} <span lang="vi">${P.esc(x.labelVi)}</span></th><td>${j < k || (j === k && open) ? P.esc(P.nice(x.answer)) : j === k ? "?" : ""}</td></tr>`).join("")}</tbody></table>`; },
      (r, open) => (open ? `${r.label}: ${r.answer}` : r.label));
  }

  /* ---------- Lesson 7: the newspaper ---------- */
  function newsparts(P, ch) {
    const W = lessonOf(ch.id).writing, n = W.parts.length;
    P.add(ch, "story", "The newspaper", n, (ctx) => `<article class="pv-slide pv-paper">
        <div class="pv-paper-in"><p class="pv-mast">The Hillside Times</p>
          ${W.parts.slice(0, ctx.f + 1).map((p, i) => `<div class="pv-part${i === ctx.f ? " is-now" : ""}${i === 0 ? " is-head" : ""}"><span class="pv-tag">${P.esc(p.name)} <span lang="vi">${P.esc(p.nameVi)}</span></span><p>${P.esc(P.nice(p.en))}</p>${i === ctx.f ? P.vi(p.vi) : ""}</div>`).join("")}</div></article>`,
    (f) => W.parts[f].en);
  }
  function headline(P, ch) {
    const rounds = [
      { choices: ["Basketball star saves family", "Last Saturday evening, Jake saved a family."], answer: "Basketball star saves family", image: img("headline"), vi: "Tiêu đề ngắn, dùng thì hiện tại." },
      { choices: ["A girl found a lost dog in the park yesterday.", "Girl finds lost dog"], answer: "Girl finds lost dog", image: img("newspaper"), vi: "Tiêu đề ngắn: bỏ a / the, dùng finds." },
      { choices: ["Firefighters save cat", "Firefighters saved a cat from a tree on Monday."], answer: "Firefighters save cat", image: img("rescue"), vi: "Tiêu đề: Firefighters save cat." },
    ];
    choice(P, ch, "check", "Which is the headline?", rounds,
      (r, k, open) => `${P.kicker(`Which is the headline? ${k + 1} / ${rounds.length}`, "Câu nào là tiêu đề?")}<p class="pv-ask">Which one is a headline? <span lang="vi">Câu nào là tiêu đề?</span></p>${open ? P.vi(r.vi) : ""}`,
      (r, open) => (open ? r.answer : "Which one is a headline?"));
  }
  const PLAN = {};
  function writeplan(P, ch) {
    const W = lessonOf(ch.id).writing, n = W.frames.length;
    let f0 = 0;
    const t = P.tap((arg) => { PLAN[f0] = W.frames[f0].options[Number(arg)]; P.redraw(f0 + 1); });
    const story = () => `${PLAN[3] || "______"}, ${PLAN[0] || "______"} ${PLAN[1] || "______"} ${PLAN[2] || "______"}. ${PLAN[4] || "“______”"} ${PLAN[0] ? PLAN[0].replace(/^A /, "the ").replace(/^Our /, "our ") : "______"} said.`;
    P.add(ch, "story", "Plan a news report", n + 1, (ctx) => {
      f0 = ctx.f;
      const f = W.frames[ctx.f];
      return `<article class="pv-slide pv-plan">
        <h2 class="pv-head">${ctx.f < n ? `${P.esc(f.ask)} <span lang="vi">${P.esc(f.askVi)}</span>` : "Our news report <span lang=\"vi\">Bản tin của lớp mình</span>"}</h2>
        ${ctx.f < n ? `<ul class="pv-opts is-wide" data-hold>${f.options.map((o, j) => `<li${t(j)}>${P.esc(P.nice(o))}</li>`).join("")}</ul>` : ""}
        <p class="pv-draft">${P.esc(P.nice(story()))}</p>
        ${ctx.f === n ? P.vi("Chép vào vở và thêm một tiêu đề!") : ""}</article>`;
    }, (f) => (f < n ? W.frames[f].ask : story()));
  }

  /* ---------- Lesson 8: safe or not safe, and the song ---------- */
  function safeornot(P, ch) {
    const S = lessonOf(ch.id).song;
    const rounds = S.safety.map(([en, vi, pic, ok]) => ({ en, vi, image: img(pic), choices: ["Safe", "Not safe"], answer: ok ? "Safe" : "Not safe" }));
    choice(P, ch, "check", "Safe or not safe?", rounds,
      (r, k, open) => `${P.kicker(`Safe or not safe? ${k + 1} / ${rounds.length}`, "An toàn hay không?")}<p class="pv-big is-mid">${P.esc(P.nice(r.en))}</p>${P.vi(r.vi)}`,
      (r, open) => (open ? `${r.answer}. ${r.en}` : `${r.en} Safe or not safe?`));
  }
  const HEARD = new Set();
  function song(P, ch) {
    const S = lessonOf(ch.id).song;
    const t = P.tap((arg) => { HEARD.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">${P.pic(img("danger"))}
        <div class="pv-text">${P.kicker(`Song · Student Book page ${S.page}`, "Bài hát")}
          <h2 class="pv-head">${P.esc(P.nice(S.title))} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
          ${ctx.f ? `<p class="pv-ask">Tap a word when you hear it! <span lang="vi">Chạm vào từ khi em nghe thấy!</span></p>
            <ul class="pv-listen" data-hold>${S.listenFor.map((w) => `<li class="${HEARD.has(w) ? "is-heard" : ""}"${t(w)}>${FLY}${P.esc(w)}</li>`).join("")}</ul>`
          : `<p class="pv-para">${P.esc(P.nice(S.note))}</p>${P.vi(S.noteVi)}`}</div></article>`,
    (f) => (f ? "" : S.title));
  }

  /* ---------- the night shift: light the town, window by window ---------- */
  function night(P, ch) {
    const items = U.collect.items, n = items.length, order = [];
    let f0 = 0;
    const t = P.tap((arg) => { const k = Number(arg); if (order.indexOf(k) < f0) return; P.bring(order, k, f0); P.redraw(f0 + 1); });
    P.add(ch, "recap", "Light up the town", n + 1, (ctx) => {
      f0 = ctx.f;
      for (let i = 0; i < n; i++) if (!order.includes(i)) order.push(i);
      const lit = new Set(order.slice(0, ctx.f));
      return `<article class="pv-slide pv-town">
        <h2 class="pv-head">${ctx.f === n ? P.esc(U.collect.cheerAll) : "Pick a dark window. Answer the call to light it!"} <span lang="vi">${ctx.f === n ? "Cả thị trấn đã an toàn!" : "Chọn một ô cửa tối. Trả lời để thắp sáng nó!"}</span></h2>
        <ol data-hold>${items.map((it, i) => (lit.has(i) ? `<li class="is-lit${i === order[ctx.f - 1] && ctx.fresh ? " is-new" : ""}"><img src="${it.image}" alt=""><b>${P.esc(P.nice(it.word))}</b></li>`
          : `<li class="is-dark"${t(i)}><span>${i + 1}</span></li>`)).join("")}</ol>
        <p class="pv-count-lit">${ctx.f} / ${n}</p></article>`;
    }, (f) => (f === 0 ? "" : f === n ? U.collect.cheerAll : items[order[f - 1]].word));
  }

  document.addEventListener("click", (e) => {
    const play = e.target.closest && e.target.closest("[data-play]");
    if (play && window.PeaKit) window.PeaKit.say(play.dataset.play, { rate: 0.82 });
  });

  window.PeaPresent.start({
    chapter: "Line", chapterVi: "Đường dây",
    big: "Night shift", bigVi: "Ca trực đêm",
    tints: ["amber", "kit", "relay", "ward", "engine", "radio", "press", "calm"],
    bigTint: "night",
    calm: true,
    immersive: true,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What happened to them?", "Các bạn ấy bị sao?"],
      4: ["Who or what is it?", "Ai hoặc cái gì đây?"],
      5: ["What can you see at the fire station?", "Ở trạm cứu hỏa em thấy gì?"],
      6: ["What’s this word?", "Từ này là gì?"],
      7: ["What’s in the news?", "Bản tin có gì?"],
      8: ["How do we stay safe?", "Mình giữ an toàn thế nào?"],
    },
    covers: {
      1: { image: img("cover-1"), title: "Who is under the helmet?", titleVi: "Ai ở dưới chiếc mũ bảo hiểm?", at: "55% 40%" },
      2: { image: img("cover-2"), title: "Open the first aid kit!", titleVi: "Mở hộp sơ cứu ra nào!", at: "50% 50%" },
      3: { image: img("cover-3"), title: "Can you pass on the message?", titleVi: "Em chuyển lời được không?", at: "50% 45%" },
      4: { image: img("cover-4"), title: "What did the doctor tell Leo?", titleVi: "Bác sĩ đã bảo Leo điều gì?", at: "50% 40%" },
      5: { image: img("cover-5"), title: "The alarm is ringing!", titleVi: "Chuông báo động reo rồi!", at: "50% 50%" },
      6: { image: img("cover-6"), title: "Emergency! Which service?", titleVi: "Khẩn cấp! Gọi dịch vụ nào?", at: "50% 45%" },
      7: { image: img("cover-7"), title: "Hot news: a basketball hero!", titleVi: "Tin nóng: người hùng bóng rổ!", at: "50% 40%" },
      8: { image: img("cover-8"), title: "What do you do in danger?", titleVi: "Gặp nguy hiểm thì em làm gì?", at: "50% 45%" },
      big: { image: img("hero"), title: "Light up the whole town!", titleVi: "Thắp sáng cả thị trấn!", at: "50% 55%" },
    },
    teams: [["Fireflies", "Đội Đom Đóm"], ["Sirens", "Đội Còi Hụ"]],
    intro: {
      title: ["Tonight’s calls", "Hôm nay mình học gì"],
      names: {
        relay: ["Message relay", "Chuyền lời nhắn"], saidtold: ["Said or told?", "said hay told?"], proof: ["Were you right?", "Đoán đúng không?"],
        shiftorder: ["Shift in order", "Sắp xếp ca trực"], callrecord: ["Call record", "Phiếu ghi cuộc gọi"], headline: ["Which headline?", "Tiêu đề nào?"],
        safeornot: ["Safe or not?", "An toàn không?"], night: ["Light the town", "Thắp sáng thị trấn"],
      },
      book: { guessfirst: "reading", shiftlog: "reading", callhear: "listen", callscript: "listen", newsparts: "writing", writeplan: "writing", song: "song" },
    },
    goals: {
      1: [["I can ask Are you OK? and say what hurts.", "Em hỏi thăm và nói được chỗ bị đau."], ["I can tell the story of the mystery skater.", "Em kể được chuyện người trượt ván bí ẩn."]],
      2: [["I can name eight first-aid words.", "Em gọi tên được tám từ về sơ cứu."], ["I can say put it on, take it off.", "Em nói được put it on, take it off."]],
      3: [["I can pass on what someone said.", "Em chuyển lại được lời người khác nói."]],
      4: [["I can choose said or told.", "Em chọn đúng said hay told."], ["I can change tomorrow to the next day.", "Em đổi được tomorrow thành the next day."]],
      5: [["I can read about a firefighter’s day.", "Em đọc hiểu bài về một ngày của lính cứu hỏa."], ["I can tell events in order.", "Em kể được các việc theo thứ tự."]],
      6: [["I can make an emergency call.", "Em gọi được cuộc gọi khẩn cấp."], ["I can fill in a call record.", "Em điền được phiếu ghi cuộc gọi."]],
      7: [["I can find the parts of a news report.", "Em tìm được các phần của một bản tin."], ["I can plan my own news report.", "Em lên được dàn ý bản tin của mình."]],
      8: [["I can say how to stay safe.", "Em nói được cách giữ an toàn."], ["I can sing the song.", "Em hát được bài hát."]],
    },
    review: { title: ["Eight call lines", "Tám đường dây"], prompt: ["Name them!", "Gọi tên nào!"], cando: ["I can …", "Em làm được …"], done: ["Every call answered!", "Đã trả lời mọi cuộc gọi!"] },
    flow: {
      1: ["cover", "intro", "story-a", "story-b", "story-all", "words:act", "structure", "grammar:quick", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "find-a", "words-b:act", "structure", "grammar:table", "match", "guess:pick", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar", "relay", "order", "flash", "lesson-review"],
      4: ["cover", "intro", "board", "structure", "grammar:quick", "saidtold", "recall", "spin", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "guessfirst", "shiftlog", "proof", "shiftorder", "structure", "grammar-steps", "teams", "lesson-review"],
      6: ["cover", "intro", "words:spell", "callhear", "callscript", "callrecord", "structure", "grammar", "chat", "missing", "lesson-review"],
      7: ["cover", "intro", "words-a:listen", "words-b:zoom", "newsparts", "headline", "structure", "grammar:table", "writeplan", "odd", "guess", "lesson-review"],
      8: ["cover", "intro", "words", "safeornot", "song", "structure", "grammar:quick", "relay", "checks", "flash", "lesson-review"],
      big: ["cover", "review-map", "night", "relay", "spin", "review", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { quiz: "flip" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack" },
      7: { word: "flip", quiz: "stack" },
      8: { word: "stack", gram: "flip" },
    },
    kinds: {
      relay(P, ch, v) { relay(P, ch, v); },
      saidtold(P, ch, v) { saidtold(P, ch, v); },
      guessfirst(P, ch, v) { guessfirst(P, ch, v); },
      shiftlog(P, ch, v) { shiftlog(P, ch, v); },
      proof(P, ch, v) { proof(P, ch, v); },
      shiftorder(P, ch, v) { shiftorder(P, ch, v); },
      callhear(P, ch, v) { callhear(P, ch, v); },
      callscript(P, ch, v) { callscript(P, ch, v); },
      callrecord(P, ch, v) { callrecord(P, ch, v); },
      newsparts(P, ch, v) { newsparts(P, ch, v); },
      headline(P, ch, v) { headline(P, ch, v); },
      writeplan(P, ch, v) { writeplan(P, ch, v); },
      safeornot(P, ch, v) { safeornot(P, ch, v); },
      song(P, ch, v) { song(P, ch, v); },
      night(P, ch, v) { night(P, ch, v); },
    },
    end: "Message received! Great work, dispatchers!", endVi: "Đã nhận tin! Các bạn trực tổng đài giỏi lắm!",
    home: "Firefly Dispatch",
  });
})();
