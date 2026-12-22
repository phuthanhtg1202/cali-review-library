/* Farm Show, Family and Friends 2 Unit 13: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one part of the village show and runs in its own way:
   1 Look at all the animals!  hear each word first, who makes that noise?, the story, the grammar built block by block, mystery boxes
   2 Bigger than me!           all four words on one board, the seesaw, the grammar, put it in order, two teams
   3 On the farm               act the words out, the book's song, the grammar as a table, yes or no, a flash game
   4 ee says eee               spell it, hunt the ee pictures, the chant (tap a gap), the sounds built up, guess the word
   5 A trip to the farm        words out of the blur, the letter (guess, read, yes or no with proof), the grammar, match, what's missing
   6 How does it feel?         words from a close-up, who is behind the barn door?, listen and point, the grammar, ask and answer, peek, writing
   7 At a party                the story, act the phrases out, what do you say?, quick grammar, make a present, the wheel
   Big review                  every lesson on one slide, one review each, a rosette for every winner, the wheel, teams,
                               mixed questions, then every can-do line gets its tick
   Every game answers to a tap. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;
  const ANIMALS = Object.keys(U.sizes);

  const rosette = (cls = "") => `<svg class="fs-rosette ${cls}" viewBox="0 0 100 130" aria-hidden="true"><path class="r-rib" d="M34 70L18 122l16-8 10 14 10-50zM66 70l16 52-16-8-10 14-10-50z"/>
    <g class="r-rib">${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `<circle cx="${(50 + 36 * Math.cos(a)).toFixed(1)}" cy="${(46 + 36 * Math.sin(a)).toFixed(1)}" r="10"/>`; }).join("")}<circle cx="50" cy="46" r="36"/></g>
    <circle cx="50" cy="46" r="30" fill="#fff"/><circle class="r-mid" cx="50" cy="46" r="23"/></svg>`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="fs-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="fs-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const rotate = (list, k) => [...list.slice(k % list.length), ...list.slice(0, k % list.length)];
  const animalCard = (P, a) => `<img src="${art(a)}" alt=""><span>${P.esc(a)}</span>`;

  /* ---------- lesson 1: who makes that noise? ---------- */
  function soundSlides(P, ch) {
    const list = [["cow", "Moo!"], ["goat", "Meh!"], ["goose", "Honk!"], ["sheep", "Baa!"], ["horse", "Neigh!"], ["donkey", "Hee-haw!"]];
    const pick = choosing(P, (k) => list[k][0]);
    P.add(ch, "check", "Who says that?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [animal, sound] = list[k];
      return `<article class="pv-slide pv-sounds">${P.kicker(`Who says that? ${k + 1} / ${list.length}`, "Con gì kêu vậy?")}
        <p class="fs-sound">${P.esc(sound)}</p>
        ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">It’s a ${animal}.</p>` : `<p class="pv-call">What’s this?</p>${P.vi("Con gì đang kêu? Chạm vào hình.")}`}
        ${pick(k, open, ANIMALS.map((a) => [a, animalCard(P, a)]), "is-six")}</article>`;
    }, (f) => { const [animal, sound] = list[Math.floor(f / 2)]; return f % 2 ? `It's a ${animal}.` : `${sound} What's this?`; });
  }

  /* ---------- lesson 2: the seesaw. The class says which side goes down, then the plank tips ---------- */
  function seesawSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const list = rows.filter((r) => r.pick[1] === r.pick[0] % 2);
    const t = P.tap(() => show().next());
    const rider = (P2, a, side, open, k) => `<span class="fs-rider is-${side}" style="--h:${U.sizes[a] / 6}"${open ? "" : t(a, `${a} goes down`)}><img src="${art(`cut-${a}`)}" alt="${a}"></span>`;
    P.add(ch, "check", "The seesaw", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], [a, b] = r.pair;
      const tilt = open ? Math.sign(U.sizes[b] - U.sizes[a]) * 9 : 0;
      return `<article class="pv-slide pv-seesaw">${P.kicker(`The seesaw ${k + 1} / ${list.length}`, "Bập bênh")}
        <div class="fs-head">${P.chips(r.q)}${P.vi(open ? r.qVi : "Con nào sẽ xuống thấp? Chạm vào con đó.")}</div>
        <div class="fs-seesaw${open && ctx.fresh ? " is-tipping" : ""}" style="--tilt:${tilt}deg" data-hold><div class="fs-plank">${rider(P, a, "a", open, k)}${rider(P, b, "b", open, k)}</div><div class="fs-pivot"></div></div>
        <div class="fs-foot">${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : `<p class="fs-names"><span>${a}</span><span>${b}</span></p>`}</div></article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* ---------- lesson 3: the book's song. A chip lights up each time the class hears its word ---------- */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
        <p class="pv-big">${P.esc(P.nice(S.title))}</p>
        <p class="pv-call">Play the song. Tap a word when you hear it.</p>${P.vi("Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.")}
        <ul class="fs-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(w)}</li>`).join("")}</ul></article>`,
      () => S.title);
  }

  /* ---------- lesson 4: hunt the ee pictures, then the chant ---------- */
  function eeSlides(P, ch) {
    const rounds = [["tree", "cow", "feet", "goat"], ["horse", "cheese", "farm", "sheep"], ["green", "goose", "three", "hat"]];
    const hasEe = (w) => w.includes("ee") && w !== "goose";
    const picked = rounds.map(() => new Set());
    const t = P.tap((w) => { const k = Math.floor(show().pos.f / 2); picked[k].add(w); P.redraw(); });
    P.add(ch, "check", "Find ee", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, set = rounds[k];
      return `<article class="pv-slide pv-eehunt">${P.kicker(`Find ee ${k + 1} / ${rounds.length}`, "Tìm âm ee")}
        <p class="pv-call">Which pictures say eee?</p>${P.vi("Hình nào có âm ee? Chạm vào hình.")}
        <ul class="fs-pick is-four" data-hold>${set.map((w) => {
          const on = open || picked[k].has(w), ok = hasEe(w);
          return `<li class="${on ? (ok ? "is-right" : "is-miss") : ""}"${on ? "" : t(w)}><img src="${art(w)}" alt=""><span>${on ? P.esc(w).replace("ee", ok ? "<b>ee</b>" : "ee") : "?"}</span></li>`;
        }).join("")}</ul></article>`;
    }, (f) => { const set = rounds[Math.floor(f / 2)]; return f % 2 ? set.filter(hasEe).join(". ") : set.join(". "); });
  }
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(three|trees|tree|sheep|sleep|cheese|green|feet)\b/gi, (w) => (hide
      ? `<span class="fs-hide${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="fs-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* ---------- lesson 5: the letter: guess first, read it a part at a time, then check with the proof ---------- */
  function readingSlides(P, ch) {
    const R = ch.L.reading, B = R.before, ticked = new Set();
    const t = P.tap((v) => { if (ticked.has(v)) ticked.delete(v); else ticked.add(v); P.redraw(); });
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-before">${P.kicker("Before you read", "Trước khi đọc")}
        <p class="pv-call">${P.esc(P.nice(B.q))}</p>${P.vi(`${B.vi} Đoán rồi chạm vào hình.`)}
        <ul class="fs-pick is-four" data-hold>${B.ideas.map(([name, image]) => `<li class="${ticked.has(name) ? "is-on" : ""}"${t(name)}><img src="${art(image)}" alt=""><span>${P.esc(P.nice(name))}</span></li>`).join("")}</ul></article>`,
      () => B.q);
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="fs-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole letter", 1, () => `<article class="pv-slide pv-wholetext">${P.kicker("The whole letter", "Cả bức thư")}
        <div class="fs-paper">${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}</div></article>`,
      () => R.paras.map((p) => p.en).join(" "));
    const yn = choosing(P, (k) => (R.checks[k].yes ? "yes" : "no"));
    P.add(ch, "check", "Check the letter", R.checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = R.checks[k];
      return `<article class="pv-slide pv-proofq">${P.kicker(`Check the letter ${k + 1} / ${R.checks.length}`, "Đúng hay sai?")}
        <p class="pv-big">${P.esc(P.nice(c.s))}</p>${P.vi(c.vi, "pv-vi pv-vi-big")}
        ${yn(k, open, [["yes", "yes"], ["no", "no"]], "is-yn")}
        ${open ? `<p class="fs-proof${ctx.fresh ? " is-new" : ""}">The letter says: <q>${P.esc(P.nice(c.proof))}</q></p>` : ""}</article>`;
    }, (f) => { const c = R.checks[Math.floor(f / 2)]; return f % 2 ? c.proof : c.s; });
  }

  /* ---------- lesson 6: who is behind the barn door?, listening, writing ---------- */
  function barnSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const t = P.tap(() => show().next());
    P.add(ch, "check", "Behind the door", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k], animal = String(r.a).replace(/.*the (\w+).*/, "$1");
      return `<article class="pv-slide pv-barn">${P.kicker(`Behind the door ${k + 1} / ${rows.length}`, "Ai ở sau cánh cửa?")}
        <div class="fs-barn${open ? " is-open" : ""}${open && ctx.fresh ? " is-moving" : ""}"><img src="${art(animal)}" alt="">
          <span class="fs-door is-l"></span><span class="fs-door is-r"></span>
          ${open ? "" : `<span class="fs-knock"${t("open", "Open the door")}>Open the door</span>`}</div>
        <div class="pv-text">${P.chips(r.q)}${P.vi(r.qVi)}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : `<p class="pv-how">Guess first. Then open the door.</p>${P.vi("Đoán trước, rồi mở cửa.")}`}</div></article>`;
    }, (f) => { const r = rows[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => list[k].answer);
    P.add(ch, "check", "Listen and point", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-hearing">${P.kicker(`${S.title} ${k + 1} / ${list.length}`, S.titleVi)}
        <p class="pv-call">Listen. Which animal?</p>${P.vi("Nghe rồi chọn con vật. Bấm S để nghe lại.")}
        ${pick(k, open, it.options.map((a) => [a, animalCard(P, a)]), "is-three")}
        ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="fs-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about a farm visit", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <p class="pv-call">${ctx.f ? "Now write yours!" : "Choose your words. Then read it."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}
        <ol class="fs-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="fs-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="fs-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* ---------- lesson 7: what do you say at a party?, then make a present ---------- */
  function saySlides(P, ch) {
    const list = [
      ["party-1", "A friend comes to your party.", "Bạn đến dự tiệc của em.", "Welcome to the party."],
      ["party-2", "You go to a party.", "Em đến dự tiệc.", "Thank you for having me."],
      ["party-3", "You give a present.", "Em tặng quà.", "This is for you."],
      ["party-4", "You get a present.", "Em được tặng quà.", "Thank you."],
      ["party-5", "Your friend says “Thank you.”", "Bạn nói cảm ơn.", "You’re welcome."],
      ["party-6", "It’s time to go home.", "Đến lúc về nhà.", "See you soon."],
    ];
    const phrases = list.map((x) => x[3]);
    const pick = choosing(P, (k) => list[k][3]);
    P.add(ch, "check", "What do you say?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [image, en, viText, right] = list[k];
      const three = rotate([right, phrases[(k + 2) % 6], phrases[(k + 4) % 6]], k);
      return `<article class="pv-slide pv-say">
        ${P.pic(art(image))}
        <div class="pv-text">${P.kicker(`What do you say? ${k + 1} / ${list.length}`, "Em nói gì?")}<p class="pv-call">${P.esc(P.nice(en))}</p>${P.vi(viText, "pv-vi pv-vi-big")}
          ${pick(k, open, three.map((s) => [s, P.esc(P.nice(s))]), "is-lines")}</div></article>`;
    }, (f) => { const x = list[Math.floor(f / 2)]; return f % 2 ? x[3] : x[1]; });
  }
  function makerSlides(P, ch) {
    const steps = [["Fold the paper.", "Gấp đôi tờ giấy."], ["Draw an animal.", "Vẽ một con vật."], ["Color it.", "Tô màu."], ["Give it to a friend. Say “This is for you.”", "Tặng bạn và nói “This is for you.”"]];
    P.add(ch, "story", "Make a present", steps.length, (ctx) => `<article class="pv-slide pv-maker">
        ${P.pic(art("make-present"))}
        <div class="pv-text">${P.kicker("Make a present", "Làm một món quà")}
          <ol class="fs-steps">${steps.map(([en, v], i) => (i > ctx.f ? "" : `<li class="${i === ctx.f ? "is-now" : ""}"><span>${P.esc(P.nice(en))}</span>${P.vi(v)}</li>`)).join("")}</ol></div></article>`,
      (f) => steps[f][0]);
  }

  /* ---------- the big review: a rosette for every winner ---------- */
  function prizeSlides(P, ch) {
    const items = U.collect.items;
    P.add(ch, "check", "Pin the rosettes", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-prizes">${P.kicker(`Winner ${k + 1} / ${items.length}`, "Người thắng cuộc")}
        <div class="fs-winner"><img src="${w.image}" alt="">${open ? rosette(ctx.fresh ? "is-new" : "") : ""}</div>
        ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi, "pv-vi pv-vi-big")}` : `<p class="pv-call">What’s this?</p>${P.vi("Đây là gì? Nói to để gắn nơ.")}`}
        <ol class="fs-strip" aria-label="Rosettes so far">${items.map((x, i) => { const on = i < k || (i === k && open); return `<li class="${on ? "is-in" : ""}">${on ? `<img src="${x.image}" alt="">${rosette()}` : `<span>${i + 1}</span>`}</li>`; }).join("")}</ol></article>`;
    }, (f) => { const w = items[Math.floor(f / 2)]; return f % 2 ? w.word : "What's this?"; });
  }

  window.PeaPresent.start({
    chapter: "Lesson", chapterVi: "Bài",
    big: "Prize day", bigVi: "Ôn tập cả bài",
    calm: true,
    immersive: true,
    tints: ["blue", "red", "green", "plum", "orange", "pink", "teal"],
    bigTint: "barn",
    teams: [["Team Sheep", "Đội Cừu"], ["Team Goat", "Đội Dê"]],
    asks: { 1: ["What’s this?", "Đây là con gì?"], 2: ["What can you say?", "Em nói gì?"], 3: ["What is it like?", "Nó thế nào?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["What is it?", "Đó là gì?"], 6: ["How does it feel?", "Nó thấy thế nào?"] },
    covers: {
      1: { image: art("cover-1"), title: "Oh no! Where’s the goose?", titleVi: "Ôi không! Ngỗng đâu rồi?", at: "70% 45%" },
      2: { image: art("cover-2"), title: "Who goes down?", titleVi: "Con nào chìm xuống?", at: "70% 45%" },
      3: { image: art("cover-3"), title: "Shh! HONK!", titleVi: "Suỵt! Quạc quạc!", at: "70% 45%" },
      4: { image: art("cover-4"), title: "Three sheep say eee!", titleVi: "Ba chú cừu nói iii!", at: "70% 45%" },
      5: { image: art("cover-5"), title: "All aboard the farm bus!", titleVi: "Lên xe đi nông trại nào!", at: "70% 45%" },
      6: { image: art("cover-6"), title: "Why is the horse nervous?", titleVi: "Sao con ngựa lại lo lắng?", at: "70% 45%" },
      7: { image: art("cover-7"), title: "A surprise for Rosy!", titleVi: "Bất ngờ cho Rosy!", at: "70% 45%" },
      big: { image: art("cover-big"), title: "And the winner is…", titleVi: "Và người thắng là…", at: "70% 45%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { sounds: ["Who says that?", "Con gì kêu?"], seesaw: ["The seesaw", "Bập bênh"], song: ["Song", "Bài hát"], eehunt: ["Find ee", "Tìm âm ee"],
        chant: ["Chant", "Bài vè"], reading: ["Letter", "Bức thư"], barn: ["Behind the door", "Sau cánh cửa"], listening: ["Listening", "Bài nghe"],
        writing: ["Writing", "Bài viết"], say: ["What do you say?", "Em nói gì?"], maker: ["Make a present", "Làm quà"], prizes: ["Rosettes", "Gắn nơ"] },
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can name six farm animals.", "Em gọi tên được sáu con vật nông trại."], ["I can say What’s this? and These are two …", "Em hỏi và trả lời được Đây là con gì."]],
      2: [["I can compare two animals with bigger and smaller.", "Em so sánh được hai con vật."], ["I can say taller and shorter.", "Em nói được cao hơn, thấp hơn."]],
      3: [["I can say loud, quiet, fast and slow.", "Em nói được ồn, yên, nhanh, chậm."]],
      4: [["I can hear and read ee.", "Em nghe và đọc được âm ee."]],
      5: [["I can read a letter about a farm trip.", "Em đọc được bức thư về chuyến đi nông trại."], ["I can say how we go.", "Em nói được mình đi bằng gì."]],
      6: [["I can guess an animal from how it feels.", "Em đoán được con vật qua cảm xúc."], ["I can write What a big cow!", "Em viết được What a big cow!"]],
      7: [["I can talk at a party.", "Em nói được ở bữa tiệc."]],
    },
    review: {
      title: ["The show is over!", "Hội chợ kết thúc!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Before we go: I can …", "Trước khi về: em làm được …"],
      done: ["Best judges ever!", "Giám khảo xuất sắc nhất!"],
      doneImage: art("cover-big"),
    },
    kinds: {
      sounds(P, ch) { soundSlides(P, ch); },
      seesaw(P, ch) { seesawSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      eehunt(P, ch) { eeSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      barn(P, ch) { barnSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      say(P, ch) { saySlides(P, ch); },
      maker(P, ch) { makerSlides(P, ch); },
      prizes(P, ch) { prizeSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:listen", "sounds", "story", "story-all", "structure", "grammar", "mystery", "lesson-review"],
      2: ["cover", "intro", "board", "seesaw", "structure", "grammar", "order", "teams", "lesson-review"],
      3: ["cover", "intro", "words:act", "song", "structure", "grammar:table", "yesno", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "eehunt", "chant", "structure", "grammar", "guess", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "reading", "structure", "grammar:table", "match", "missing", "lesson-review"],
      6: ["cover", "intro", "words:zoom", "barn", "listening", "structure", "grammar", "chat", "peek", "writing", "lesson-review"],
      7: ["cover", "intro", "story", "story-all", "words:act", "say", "structure", "grammar:quick", "maker", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "prizes", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "plain" }, 3: { word: "stack", gram: "flip" }, 4: { word: "flip" }, 5: { word: "stack" }, 7: { word: "flip", story: "flip" } },
    end: "What a show! See you soon.", endVi: "Một hội chợ tuyệt vời! Hẹn gặp lại.",
    home: "Farm Show",
  });
})();
