/* Star Forecast, Family and Friends 4 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a planet on the orbit; each planet runs in its own way.
   1 Space               the first page of the observation log, close-ups of the space words, the rest of the story, all words on one sky, the structure, quick lines, a flash game
   2 Will it happen?     the forecast telescope first (yes or no?), then rule by rule: act out the sentences, see the structure, one question; then build the sentences, the question telescope, ask and answer, mystery boxes
   3 When will it happen? hear each time word before seeing it, the structure, the grammar as a pattern table, the mission plan, the song, sentences in order, spin the wheel
   4 au, aw, or          two words spelled with gaps, then their rule (au, aw, or in turn), sound craters, the chant, odd one out, guess the word
   5 The Future forum    the words out of the blur, the forum post by post, who thinks so, each structure with one question, the class vote, what’s missing
   6 My future           half the words out of the blur, match, the other half in close-up, listen and pick (before the questions about it), the structure, quick lines with their questions, notes to a sentence, two teams
   Every planet opens on a full-screen picture with an exciting title, then tonight's star chart: the screen in four picture quarters, one per part of the lesson.
   Word and story slides are full-screen pictures with the words on them; the story ends with the whole story on one slide;
   every planet ends with its own review (name the pictures, then the key lines).
   Launch pad            the mission log (every planet on one slide), one review slide per planet (name the pictures,
                         the key lines, the can-do ticks), the forecast telescope, spin, two teams, mixed questions,
                         then the launch checklist ticks every planet and the rocket is ready for lift-off */
(() => {
  /* the unit's own slide: a forecast through the telescope; the class says "Yes, it will!" or "No, it won't!" before the answer */
  function forecast(P, ch) {
    const list = (P.K.data.forecasts || []).slice(...(ch.big ? [3, 6] : [0, 3]));   /* the big review asks the ones the lesson did not */
    if (!list.length) return;
    P.add(ch, "check", "Forecast", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-forecast">
        <div class="pv-lens">${P.pic(r.image)}${open ? `<span class="pv-lens-mark${r.yes ? " is-yes" : " is-no"}${ctx.fresh ? " is-new" : ""}" aria-hidden="true">${r.yes ? "✓" : "✕"}</span>` : ""}</div>
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(r.q))}</p>${P.vi(r.qVi)}
          ${open ? `<p class="pv-forecast-line">${P.esc(P.nice(r.a))}</p>${P.vi(r.aVi)}` : `<p class="pv-forecast-hint">${P.esc("Yes, it will! or No, it won’t! Say it!")}</p>${P.vi("Có hay không? Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 === 0 ? r.q : r.a; });
  }

  /* ---------- the book's own parts on the class screen ----------
     Slides the class answers on: a tap picks, a wrong pick goes grey and the class tries again, a right pick moves on.
     Next always shows the answer too. What was picked lives in S, so going back a slide keeps it. */
  const S = {};
  const show = () => window.PeaPresent.show;
  const state = (id, init = {}) => S[id] || (S[id] = Object.assign({ miss: [] }, init));
  /* draw the same slide again after a pick, without the slide's opening fade */
  function redraw(f) {
    const pos = show().pos;
    show().go(pos.i, f == null ? pos.f : f);
    const a = document.querySelector("#pvStage .pv-slide");
    if (a) a.classList.remove("enter-fwd", "enter-back");
  }
  /* a tap on a choice: data-sf="id|value|right" */
  const choice = (P, id, value, right, cls, html, label) => { const st = state(id), miss = st.miss.includes(value);
    return `<button type="button" class="${cls}${miss ? " is-miss" : ""}" data-sf="${P.esc(id)}" data-v="${P.esc(value)}"${right ? " data-ok" : ""}${miss ? " disabled" : ""}${label ? ` aria-label="${P.esc(label)}"` : ""}>${html}</button>`; };
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="sf-hear" data-sf-say="${P.esc(text)}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  /* the text with some of its words marked */
  const marked = (P, text, part) => { const t = P.nice(text), k = part ? t.toLowerCase().indexOf(P.nice(part).toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + P.nice(part).length))}</mark>${P.esc(t.slice(k + P.nice(part).length))}`; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    const sayBtn = t && t.closest("[data-sf-say]");
    if (sayBtn) { window.PeaKit.say(sayBtn.dataset.sfSay, { rate: 0.8 }); return; }
    const pick = t && t.closest("[data-sf]");
    if (pick) {
      const st = state(pick.dataset.sf);
      if (pick.hasAttribute("data-ok")) { st.miss = []; show().next(); return; }
      st.miss.push(pick.dataset.v); redraw(); return;
    }
    const set = t && t.closest("[data-sf-set]");
    if (set) { const [id, key, v] = set.dataset.sfSet.split("|"); state(id)[key] = Number(v); redraw(set.dataset.f == null ? 0 : Number(set.dataset.f)); return; }
    const vote = t && t.closest("[data-sf-vote]");
    if (vote) { const [id, key, d] = vote.dataset.sfVote.split("|"), st = state(id); st[key] = Math.max(0, (st[key] || 0) + Number(d)); redraw(); }
  });

  /* Lesson 5, the reading. The topic and four ideas to talk about first; then one post at a time in big type,
     English alone, and on the next step its main idea marked with the Vietnamese; then the whole forum. */
  function forum(P, ch) {
    const F = ch.L && ch.L.forum;
    if (!F) return;
    const { esc, nice } = P;
    P.add(ch, "story", "The forum: before you read", 2, (ctx) => `<article class="pv-slide pv-topic">
        ${P.pic("assets/img/forum.webp")}
        <div class="pv-text">${P.kicker("Before you read", "Trước khi đọc")}
          <p class="pv-ask">${esc(nice(F.topic))}</p>${P.vi(F.topicVi)}
          ${P.at(ctx, 1, `<div class="sf-ideas-box"><p class="sf-say">Which will really happen? Tell a friend.</p>${P.vi("Theo em, điều gì sẽ xảy ra thật? Nói với bạn nhé.")}
            <ul class="sf-ideas">${F.ideas.map(([en, img]) => `<li><img src="${esc(img)}" alt=""><span>${esc(nice(en))}</span></li>`).join("")}</ul></div>`)}</div>
      </article>`, (f) => (f === 0 ? F.topic : "Which will really happen? Tell a friend."));
    F.posts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.who}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide pv-post">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Read the forum ${k + 1} / ${F.posts.length}`, "Đọc diễn đàn")}
            <p class="sf-who"><b>${esc(p.who)}</b>, ${esc(p.age)}${p.to ? ` <span>answers ${esc(p.to)}</span>` : ""}</p>
            <p class="pv-bubble sf-post">${open ? marked(P, p.en, p.key) : esc(nice(p.en))}</p>
            ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="pv-ask sf-q">What does ${esc(p.who)} think?</p>`}
            ${hear(P, p.en, `Hear ${p.who}`, `Nghe ${p.who}`)}</div>
        </article>`; }, () => p.en);
    });
    P.add(ch, "story", "The whole forum", 1, () => `<article class="pv-slide pv-forum">${P.kicker("The whole forum", "Cả diễn đàn")}
        <p class="sf-topic">${esc(nice(F.topic))}</p>
        <ol class="sf-posts">${F.posts.map((p) => `<li><img src="${esc(p.image)}" alt=""><div><p class="sf-name"><b>${esc(p.who)}</b>, ${esc(p.age)}</p><p>${esc(nice(p.en))}</p></div></li>`).join("")}</ol>
      </article>`, () => F.posts.map((p) => p.en).join(" "));
  }
  /* who thinks so: an idea in other words, four faces to pick from, then the words in the post that prove it */
  function whoThinks(P, ch) {
    const F = ch.L && ch.L.forum, list = (F && F.who) || [];
    if (!list.length) return;
    const { esc, nice } = P;
    P.add(ch, "check", "Who thinks so?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `who-${k}`, st = state(id);
      const p = F.posts.find((x) => x.who === r.answer);
      return `<article class="pv-slide pv-whothinks">${P.kicker(`Who thinks so? ${k + 1} / ${list.length}`, "Ai nghĩ vậy?")}
        <div class="sf-head"><p class="pv-call">${esc(nice(r.line))}</p>${P.vi(r.vi)}</div>
        <ul class="sf-faces">${F.posts.map((x) => `<li>${open ? `<span class="sf-face${x === p ? " is-right" : " is-off"}"><img src="${esc(x.image)}" alt=""><b>${esc(x.who)}</b></span>`
          : choice(P, id, x.who, x === p, "sf-face", `<img src="${esc(x.image)}" alt=""><b>${esc(x.who)}</b>`)}</li>`).join("")}</ul>
        ${open ? `<p class="sf-proof${ctx.fresh ? " is-new" : ""}"><b>${esc(p.who)}:</b> ${marked(P, p.en, r.proof)}</p>`
          : `<p class="sf-hint">${st.miss.length ? `Not ${esc(st.miss[st.miss.length - 1])}. Read the post again.` : "Who thinks so? Find the words that show it."} <span lang="vi">${st.miss.length ? "Chưa đúng. Đọc lại bài viết nhé." : "Ai nghĩ vậy? Tìm câu chứng minh."}</span></p>`}
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r.answer}. ${r.proof}` : r.line; });
  }
  /* what do you think: the class votes on each main idea (count the hands with +), then everyone makes their own post */
  function vote(P, ch) {
    const F = ch.L && ch.L.forum;
    if (!F) return;
    const { esc, nice } = P, list = F.posts;
    const side = (id, key, en, viText) => { const n = state(id)[key] || 0;
      return `<li class="is-${key}"><p>${esc(nice(en))}</p>${P.vi(viText)}<div class="sf-count"><button type="button" data-sf-vote="${id}|${key}|-1" aria-label="One less: ${esc(en)}"${n ? "" : " disabled"}>−</button><b>${n}</b><button type="button" data-sf-vote="${id}|${key}|1" aria-label="One more: ${esc(en)}">+</button></div></li>`; };
    P.add(ch, "check", "What do you think?", list.length + 1, (ctx) => {
      const p = list[ctx.f];
      if (!p) return `<article class="pv-slide pv-vote is-frame">${P.kicker("Your post", "Bài viết của em")}
          <p class="pv-call">Your turn! Write your own post.</p>${P.vi("Đến lượt em! Viết bài của mình nhé.")}
          <ul class="sf-frames"><li>${P.chips("[ask:I think] [who:____] [be:will] [key:____].")}</li><li>${P.chips("[ask:I don’t think] [who:____] [be:will] [key:____].")}</li></ul>
          <ul class="sf-bank">${["people", "robots", "cars", "we"].map((x) => `<li class="b-who">${x}</li>`).join("")}${["live on the moon", "clean our houses", "fly", "travel to Mars"].map((x) => `<li class="b-key">${x}</li>`).join("")}</ul></article>`;
      return `<article class="pv-slide pv-vote">${P.kicker(`What do you think? ${ctx.f + 1} / ${list.length}`, "Em nghĩ sao?")}
        <div class="sf-claim"><img src="${esc(p.image)}" alt=""><p class="pv-call">“I think ${esc(nice(p.key))}.”</p></div>
        <ul class="sf-sides">${side(`vote-${ctx.f}`, "yes", "I think so, too.", "Mình cũng nghĩ vậy.")}${side(`vote-${ctx.f}`, "no", "I don’t think so.", "Mình không nghĩ vậy.")}</ul></article>`;
    }, (f) => (list[f] ? `I think ${list[f].key}. What do you think?` : "Your turn! Write your own post."));
  }

  /* Lesson 2: the question telescope. The class picks who and what, asks the question, then decides will or won't */
  function scope(P, ch) {
    const B = ch.L && ch.L.builder;
    if (!B) return;
    const { esc, nice } = P, id = "scope", [who, what] = B.pickers;
    const opts = (st, key, pk) => `<div class="sf-pick" role="group" aria-label="${esc(pk.label)}">${pk.options.map((x, i) => `<button type="button" data-sf-set="${id}|${key}|${i}" aria-pressed="${st[key] === i}">${esc(nice(x.label))}</button>`).join("")}</div>`;
    const rowOf = (st) => P.K.row(B, [st.who, st.what, st.v]);
    P.add(ch, "check", "Question telescope", 2, (ctx) => {
      const st = state(id, { who: 0, what: 0, v: 0 }), r = rowOf(st), open = ctx.f === 1;
      return `<article class="pv-slide pv-scope">
        <div class="pv-lens">${P.pic(r.image)}</div>
        <div class="pv-text">${P.kicker("Question telescope", "Kính đặt câu hỏi")}
          ${opts(st, "who", who)}${opts(st, "what", what)}
          <div class="sf-ask">${P.chips(r.q)}${P.vi(r.qVi)}</div>
          <div class="sf-wills">${["will", "won’t"].map((x, i) => `<button type="button" data-sf-set="${id}|v|${i}" data-f="1" aria-pressed="${open && st.v === i}">${i ? "No, … won’t." : "Yes, … will."}</button>`).join("")}</div>
          ${open ? `<div class="sf-answer">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div>
      </article>`;
    }, (f) => { const r = rowOf(state(id, { who: 0, what: 0, v: 0 })); return P.K.sentence(f ? r.a : r.q); });
  }

  /* Lesson 3: the song card (the words and the music are in the book) and the mission plan on a line from now to next year */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Song", 1, () => { const st = state("song");
      return `<article class="pv-slide pv-song">
        ${P.pic("assets/img/travel.webp")}
        <div class="pv-text">${P.kicker("Song", "Bài hát")}
          <p class="pv-big is-long">${esc(nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="sf-say">Student Book page ${esc(G.page)}. Listen. Tap each word when you hear it.</p>${P.vi("Mở sách trang " + G.page + ". Nghe và chạm vào từ khi em nghe thấy.")}
          <div class="sf-pick is-big">${G.listenFor.map((w, i) => `<button type="button" data-sf-set="song|w${i}|${st[`w${i}`] ? 0 : 1}" aria-pressed="${!!st[`w${i}`]}">${esc(nice(w))}</button>`).join("")}</div></div>
      </article>`; }, () => G.title);
  }
  function mission(P, ch) {
    const M = ch.L && ch.L.plan;
    if (!M) return;
    const { esc, nice } = P;
    P.add(ch, "check", "Mission plan", M.steps.length + 1, (ctx) => `<article class="pv-slide pv-plan">
        ${P.kicker("Mission plan", "Kế hoạch chuyến bay")}
        <div class="sf-head"><p class="pv-call">${ctx.f === 0 ? esc(nice(M.title)) : "What will we do?"}</p>${P.vi(ctx.f === 0 ? M.titleVi : "Chúng mình sẽ làm gì?")}</div>
        <ol class="sf-line"><li class="is-start"><b>Now</b>${P.vi("Bây giờ")}</li>${M.steps.map((x, k) => `<li class="${ctx.f === k + 1 ? "is-now" : ""}">
          <b>${esc(nice(x.when))}</b>${P.vi(x.vi)}<img src="${esc(x.image)}" alt="">
          ${ctx.f > k ? `<p class="${ctx.f === k + 1 && ctx.fresh ? "is-new" : ""}">${marked(P, x.en, "we’ll")}</p>` : `<p class="is-gap">${esc(nice(x.when))}, we’ll …</p>`}</li>`).join("")}</ol>
      </article>`, (f) => (f ? M.steps[f - 1].en : M.title));
  }

  /* Lesson 4: sound craters (hear the word, pick its spelling) and the chant with its spellings marked */
  function craters(P, ch) {
    const C = ch.L && ch.L.sorter;
    if (!C) return;
    const { esc } = P, n = C.items.length;
    P.add(ch, "check", "Sound craters", n * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = C.items[k], id = `crater-${k}`, st = state(id);
      const [a, b] = it.word.split(it.answer);
      return `<article class="pv-slide pv-craters">
        ${P.pic(it.image)}
        <div class="pv-text">${P.kicker(`Sound craters ${k + 1} / ${n}`, "Hố âm thanh")}
          <p class="pv-big is-mid sf-word">${esc(a)}${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">${esc(it.answer)}</mark>` : `<span class="sf-hole" aria-label="blank"></span>`}${esc(b)}</p>
          ${open ? P.vi(it.vi, "pv-vi pv-vi-big") : `<div class="sf-holes">${C.options.map((x) => choice(P, id, x, x === it.answer, "sf-crater", esc(x))).join("")}</div>
            <p class="sf-say">${st.miss.length ? "Not this one. Try again!" : "Which spelling?"}</p>${P.vi(st.miss.length ? "Chưa đúng. Thử lại nhé!" : "Viết bằng chữ nào?")}`}
          ${hear(P, it.word, "Hear the word", "Nghe từ")}</div>
      </article>`;
    }, (f) => C.items[Math.floor(f / 2)].word);
  }
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Say it fast", 2, (ctx) => `<article class="pv-slide pv-chant">
        ${P.pic("assets/img/paw.webp")}
        <div class="pv-text">${P.kicker("Say it fast", "Đọc nhanh")}
          <p class="pv-bubble sf-post">${ctx.f ? esc(nice(C.en)).replace(/au|aw|or/g, "<mark>$&</mark>") : esc(nice(C.en))}</p>
          ${ctx.f ? P.vi(C.vi) : `<p class="sf-say">Say it slowly. Then say it fast. Find au, aw and or.</p>${P.vi("Đọc chậm, rồi đọc nhanh. Tìm au, aw và or.")}`}
          ${hear(P, C.en)}</div>
      </article>`, () => C.en);
  }

  /* Lesson 6: listen and pick the picture; then notes become a sentence */
  function radio(P, ch) {
    const list = ch.L && ch.L.listen, all = (ch.L && ch.L.listenOptions) || [];
    if (!list) return;
    const { esc, nice } = P, opts = [...all.slice(1), ...all.slice(0, 1)];   /* so the first answer is not the first picture */
    P.add(ch, "check", "Listen", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `radio-${k}`, st = state(id);
      return `<article class="pv-slide pv-radio">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe")}
          <p class="pv-ask">What does ${esc(r.who)} think?</p>${P.vi(`${r.vi} nghĩ gì?`)}
          ${hear(P, r.line, `Hear ${r.who}`, `Nghe ${r.who}`)}
          <ul class="sf-cards">${opts.map((x) => { const right = x.word === r.gift, html = `<img src="${esc(x.image)}" alt=""><b>${esc(nice(x.word))}</b>`;
            return `<li>${open ? `<span class="sf-card${right ? " is-right" : " is-off"}">${html}</span>` : choice(P, id, x.word, right, "sf-card", html)}</li>`; }).join("")}</ul>
          ${open ? `<p class="pv-bubble sf-line-said${ctx.fresh ? " is-new" : ""}">${esc(nice(r.line))}</p>${P.vi(r.lineVi)}`
            : `<p class="sf-say">${st.miss.length ? "Not this one. Listen again!" : "Listen, then pick a picture."}</p>${P.vi(st.miss.length ? "Chưa đúng. Nghe lại nhé!" : "Nghe rồi chọn một bức tranh.")}`}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].line);
  }
  function notes(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, id = "notes", IMG = ["moon-home", "mars", "flying-car", "vacation"];
    const init = { when: 0, who: 0, what: 0 };
    const text = (st) => `[ask:${W.whenSay[st.when].replace(/,$/, "")}], [who:${W.who[st.who]}] [be:will] [key:${W.what[st.what]}].`;
    const pick = (st, key, label) => `<div class="sf-pick" role="group" aria-label="${label}">${W[key].map((x, i) => `<button type="button" data-sf-set="${id}|${key}|${i}" aria-pressed="${st[key] === i}">${esc(nice(x))}</button>`).join("")}</div>`;
    P.add(ch, "check", "Notes to a sentence", 2, (ctx) => { const st = state(id, init);
      return `<article class="pv-slide pv-notes">
        ${P.pic(`assets/img/${IMG[st.what]}.webp`)}
        <div class="pv-text">${P.kicker(W.title, W.titleVi)}
          ${pick(st, "when", "When?")}${pick(st, "who", "Who?")}${pick(st, "what", "What?")}
          <p class="sf-note">${esc(nice(`${W.when[st.when]} / ${W.who[st.who]} / ${W.what[st.what]}`))}</p>
          ${ctx.f ? `<div class="sf-ask">${P.chips(text(st))}</div>` : `<p class="pv-ask">Write the sentence.</p>${P.vi("Viết ghi chú thành câu vào vở nhé.")}`}</div>
      </article>`; }, (f) => (f ? P.K.sentence(text(state(id, init))) : "Write the sentence."));
  }

  window.PeaPresent.start({
    chapter: "Planet", chapterVi: "Hành tinh",
    big: "Launch pad", bigVi: "Bệ phóng",
    tints: ["gold", "rose", "aqua", "lilac", "sun", "ice"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* word and story pictures fill the screen, the words on them */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Will it happen?", "Chuyện đó sẽ xảy ra chứ?"],
      3: ["When?", "Khi nào?"],
      4: ["What’s this? au, aw or or?", "Đây là gì? au, aw hay or?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["Which two words?", "Ghép từ hai từ nào?"],
    },
    teams: [["Rockets", "Đội Tên lửa"], ["Comets", "Đội Sao chổi"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "board", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "forecast",   /* see a few sentences, find the rule, answer one question; then the next rule */
        "words:act:1-3", "structure:1", "check:1", "words:act:4-5", "structure:2", "check:2", "words:act:6", "structure:3", "check:3",
        "order", "scope", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "structure", "grammar:table", "mission", "song", "order", "spin", "lesson-review"],
      4: ["cover", "intro",   /* two words, then their spelling rule; astronaut, draw and fork come in the sound craters */
        "words:spell:1-2", "structure:1", "words:spell:3-4", "structure:2", "words:spell:5-6", "structure:3", "craters", "chant", "odd", "guess", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "forum", "whothinks", "structure:1", "check:l5-09", "structure:2", "check:l5-10", "vote", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:zoom", "radio", "structure", "grammar:quick", "notes", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "forecast", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "flip" },
    },
    /* the lesson's opening (intro: tonight's star chart) and the end-of-unit review (its can-do lines come from goals) */
    /* each planet opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/travel.webp", title: "Blast off into space!", titleVi: "Cùng bay vào vũ trụ!", at: "50% 42%" },
      2: { image: "assets/img/mars.webp", title: "Will we go to Mars?", titleVi: "Chúng ta sẽ lên sao Hỏa chứ?", at: "50% 40%" },
      3: { image: "assets/img/moon-landing.webp", title: "Countdown to the moon!", titleVi: "Đếm ngược tới mặt trăng!", at: "45% 45%" },
      4: { image: "assets/img/paw.webp", title: "Paws, sauce and horses!", titleVi: "Bàn chân, nước sốt và chú ngựa!", at: "55% 38%" },
      5: { image: "assets/img/flying-car.webp", title: "Will cars fly one day?", titleVi: "Một ngày nào đó ô tô sẽ bay?", at: "50% 35%" },
      6: { image: "assets/img/will-astronaut.webp", title: "Dream big: my future!", titleVi: "Ước mơ lớn: tương lai của em!", at: "45% 38%" },
      big: { image: "assets/img/launch-pad.webp", title: "Ready for launch!", titleVi: "Sẵn sàng phóng!", at: "50% 55%" },
    },
    intro: { title: ["Tonight’s star chart", "Hôm nay mình học gì"], names: { forecast: ["Forecast telescope", "Kính dự báo"], scope: ["Question telescope", "Kính đặt câu hỏi"], mission: ["Mission plan", "Kế hoạch chuyến bay"],
        craters: ["Sound craters", "Hố âm thanh"], whothinks: ["Who thinks so?", "Ai nghĩ vậy?"], vote: ["Class vote", "Cả lớp bình chọn"] },
      book: { forum: "reading", song: "song", chant: "chant", notes: "writing", radio: "listen" } },
    goals: {
      1: [["I can name ten space words.", "Em gọi tên được mười từ về vũ trụ."],
        ["I can say Look at the stars! and I want to be an astronaut.", "Em nói được Look at the stars! và I want to be an astronaut."]],
      2: [["I can say what will and won’t happen.", "Em nói được điều sẽ xảy ra và sẽ không xảy ra."],
        ["I can ask Will …? and answer Yes, … will. or No, … won’t.", "Em hỏi được Will …? và trả lời Yes, … will. hoặc No, … won’t."]],
      3: [["I can say when: tomorrow, next week, in two weeks.", "Em nói được khi nào: tomorrow, next week, in two weeks."],
        ["I can sing A trip to the moon!", "Em hát được bài A trip to the moon!"]],
      4: [["I can read and say words with au, aw and or.", "Em đọc được các từ có au, aw và or."],
        ["I can sort sauce, saw and horse by their spelling.", "Em xếp được sauce, saw, horse theo cách viết."]],
      5: [["I can read children’s predictions on a forum.", "Em đọc được những dự đoán của các bạn trên diễn đàn."],
        ["I can say I think … will … and I don’t think so.", "Em nói được I think … will … và I don’t think so."]],
      6: [["I can turn notes into a sentence about the future.", "Em viết được ghi chú thành câu về tương lai."],
        ["I can make compound nouns like sun + flower.", "Em ghép được danh từ như sun + flower."]],
    },
    review: {
      title: ["Mission log: what we learned", "Nhật ký chuyến bay: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Launch checklist: I can …", "Kiểm tra trước khi phóng: em làm được …"],
      done: ["Ready for lift-off!", "Sẵn sàng cất cánh!"],
      doneImage: "assets/img/launch-pad.webp",
    },
    kinds: {
      forecast(P, ch) { forecast(P, ch); },   /* a forecast through the telescope: will it happen? */
      forum, whothinks: whoThinks, vote,       /* the reading: before, one post at a time, who thinks so, the class vote */
      scope, song, mission, craters, chant, radio, notes,
    },
    end: "Three, two, one, zero. Lift-off! See you on the moon!", endVi: "Ba, hai, một, không. Cất cánh! Hẹn gặp trên mặt trăng!",
    home: "Star Forecast",
  });
})();
