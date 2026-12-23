/* Baby Genius Bureau, Family and Friends 3 Unit 12: presentation mode. The slideshow is ../_kit/present-kit.js; it
   builds every slide from assets/js/unit.js. Each lesson is a case file and each file runs its own way.
   1 The photo album    act half the words, the story, the rest in close-up, the structure, quick sentences, ask and
                        answer, what’s missing
   2 Baby Mia           all the words on one board, the structures first, built block by block, point to it, mystery boxes, yes or no
   3 Then and now       hear the words, old photo → person now, the patterns as tables, the song, a flash game, word order
   4 Night light sounds spotlight peek, spell the words, spelling tables, which spelling?, the chant, guess the word
   5 My Grandma         words out of the blur, the poem verse by verse, true or false with the proof, match, spin
   6 Check the facts    plain words then recall, listen and pick the photo, and / but / or, odd one out, write, teams
   The line-up          every file on one slide, one review slide per file, the nine babies clue by clue, spin, teams,
                        mixed questions, then every can-do line ticked
   Every file opens on a full-screen picture with an exciting title and today’s plan. */
(() => {
  const U = window.PEA_UNIT;
  const own = (name) => `<img class="pv-own" src="assets/img/icons/${name}.webp" alt="" aria-hidden="true">`;
  const pic = (name) => `assets/img/${name}.webp`;

  /* the class picks: a wrong answer goes grey and they try again, the right one moves on */
  function choices(P, M, key, options, right, open, t, cls = "") {
    return `<div class="pv-opts ${cls}"${open ? "" : " data-hold"}>${options.map((o) => {
      const missed = M.of(key).has(o);
      const state = open ? (o === right ? "is-right" : "is-out") : missed ? "is-nope" : "";
      return `<button type="button" class="${state}"${open || missed ? "" : t(o)}>${P.esc(P.nice(o))}</button>`;
    }).join("")}</div>`;
  }
  const picker = (P, M, right, next) => P.tap((arg) => { const { key, answer } = right(); if (arg === answer) { M.clear(key); next(); } else M.add(key, arg); });
  const go = () => document.getElementById("pvNext").click();

  const marked = (P, text, words) => P.esc(P.nice(text)).replace(new RegExp(`(^|[^A-Za-z’])(${words.map((w) => P.nice(w)).join("|")})(?![A-Za-z’])`, "gi"), "$1<b>$2</b>");

  /* an old photo, then the same person now */
  function thennow(P, ch) {
    (ch.L.thenNow || []).forEach((item, k, all) => {
      P.add(ch, "check", "Then and now", 3, (ctx) => `<article class="pv-slide pv-thennow">
          <figure class="pv-photo"><img src="${item.then}" alt=""><figcaption>Then</figcaption></figure>
          ${ctx.f < 2 ? `<figure class="pv-photo is-hidden" aria-hidden="true"><span>?</span><figcaption>Now</figcaption></figure>`
            : `<figure class="pv-photo${ctx.fresh ? " is-new" : ""}"><img src="${item.now}" alt=""><figcaption>${P.esc(item.who)}, now</figcaption></figure>`}
          <div class="pv-text">${P.kicker(`Then and now ${k + 1} / ${all.length}`, "Ngày ấy và bây giờ")}
            ${ctx.f === 0 ? `<p class="pv-ask">What was this child like?</p>${P.vi("Bạn nhỏ này trông thế nào?")}`
              : `<p class="pv-example">${P.esc(P.nice(item.thenLine))}</p>${P.vi(item.thenVi)}`}
            ${ctx.f === 2 ? `<p class="pv-example">${P.esc(P.nice(item.nowLine))}</p>${P.vi(item.nowVi)}` : ""}</div>
        </article>`, (f) => (f === 1 ? item.thenLine : f === 2 ? item.nowLine : ""));
    });
  }

  /* the song: the words to listen for, verse by verse, then the missing words */
  function song(P, ch) {
    const S = ch.L.song;
    if (!S) return;
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-songintro">${P.pic(S.image)}
        <div class="pv-text">${P.kicker(`Song, Student Book page ${S.page}`, "Bài hát")}<p class="pv-big is-long">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="pv-ask">Listen for: ${S.listenFor.map((w) => `<b>${P.esc(P.nice(w))}</b>`).join(", ")}</p>${P.vi("Nghe và chỉ tay khi nghe các từ này.")}</div></article>`, () => S.title);
    S.verses.forEach((v, i) => {
      P.add(ch, "story", `Verse ${i + 1}`, v.length + 1, (ctx) => `<article class="pv-slide pv-verse">${P.pic(S.image)}
          <div class="pv-text">${P.kicker(`Sing: verse ${i + 1} / ${S.verses.length}`, "Hát từng đoạn")}
            <ol class="pv-lines">${v.map(([en, vn], k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}">${marked(P, en, S.listenFor)}${P.vi(vn)}</li>`).join("")}</ol></div>
        </article>`, (f) => (f > 0 ? v[f - 1][0] : v.map((l) => l[0]).join(" ")));
    });
    const gaps = [["When Grandpa ___ a little boy,", "was"], ["he was short, he ___ tall.", "wasn’t"], ["he ___ a big red ball.", "had"], ["Was he quiet? No, he ___!", "wasn’t"]];
    const M = P.misses();
    let now = 0;
    const t = picker(P, M, () => ({ key: now, answer: gaps[now][1] }), go);
    gaps.forEach(([line, answer], k) => {
      P.add(ch, "check", "Missing words", 2, (ctx) => { now = k; return `<article class="pv-slide pv-verse">${P.pic(S.image)}
          <div class="pv-text">${P.kicker(`Missing word ${k + 1} / ${gaps.length}`, "Điền từ còn thiếu")}
            <p class="pv-big is-long">${P.esc(P.nice(line)).replace("___", ctx.f ? `<b>${P.esc(answer)}</b>` : "<span class=\"pv-gap\">_____</span>")}</p>
            ${choices(P, M, k, ["was", "wasn’t", "had"], answer, ctx.f > 0, t)}</div>
        </article>`; }, (f) => (f ? line.replace("___", answer) : ""));
    });
  }

  /* hear the word, choose the spelling */
  function sounds(P, ch) {
    const list = [["night", "igh"], ["sky", "y"], ["smile", "i…e"], ["light", "igh"], ["cry", "y"], ["kite", "i…e"]];
    const M = P.misses();
    let now = 0;
    const t = picker(P, M, () => ({ key: now, answer: list[now][1] }), go);
    list.forEach(([word, right], k) => {
      const w = ch.words.find((x) => x.word === word);
      P.add(ch, "check", "Which spelling?", 2, (ctx) => { now = k; return `<article class="pv-slide pv-sounds">${P.pic(w.image)}
          <div class="pv-text">${P.kicker(`Which spelling? ${k + 1} / ${list.length}`, "Cách viết nào?")}
            <p class="pv-ask">Listen. igh, y or i…e?</p>${P.vi("Nghe nhé: từ này viết bằng cách nào?")}
            ${ctx.f ? `<p class="pv-big">${P.esc(word)}</p>` : ""}
            ${choices(P, M, k, ["igh", "y", "i…e"], right, ctx.f > 0, t)}</div>
        </article>`; }, () => word);
    });
  }

  /* the chant line by line, then: tap every word with the long i */
  function chant(P, ch) {
    const H = ch.L.chant;
    if (!H) return;
    P.add(ch, "story", "Chant", H.lines.length + 2, (ctx) => `<article class="pv-slide pv-chantslide">${P.pic(H.image)}
        <div class="pv-text">${P.kicker(`Chant, Student Book page ${H.page}`, "Đọc nhịp")}<p class="pv-ask">${ctx.f === 0 ? "Clap when you hear the long i!" : ctx.f > H.lines.length ? "Now all together!" : "Say it and clap."}</p>
          <ol class="pv-lines">${H.lines.map(([en, vn], k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}">${marked(P, en, H.sounds)}${P.vi(vn)}</li>`).join("")}</ol></div>
      </article>`, (f) => (f > 0 && f <= H.lines.length ? H.lines[f - 1][0] : H.lines.map((l) => l[0]).join(" ")));
    const words = ["night", "shy", "high", "tall", "bike", "friendly", "sky", "had", "smile"];
    const has = (w) => H.sounds.includes(w) || w === "shy";
    const found = new Set(), no = new Set();
    const t = P.tap((w) => { (has(w) ? found : no).add(w); P.redraw(); });
    P.add(ch, "check", "Find the long i", 2, (ctx) => `<article class="pv-slide pv-hunt">${P.pic(H.image)}
        <div class="pv-text">${P.kicker("Find the long i", "Tìm âm i dài")}<p class="pv-ask">Tap every word with the sound.</p>${P.vi("Chạm vào mọi từ có âm /ai/.")}
          <div class="pv-opts" data-hold>${words.map((w) => {
            const lit = found.has(w) || (ctx.f && has(w)), out = no.has(w) || (ctx.f && !has(w));
            return `<button type="button" class="${lit ? "is-right" : out ? "is-nope" : ""}"${lit || out ? "" : t(w)}>${P.esc(w)}</button>`;
          }).join("")}</div></div></article>`, () => "");
  }

  /* the poem: the question, a verse a slide, the whole poem, true or false with the proof, then a line of their own */
  function poem(P, ch) {
    const R = ch.L.reading;
    if (!R) return;
    P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-songintro">${P.pic(R.verses[0].image)}
        <div class="pv-text">${P.kicker(`Reading, Student Book page ${R.page}`, "Bài đọc")}<p class="pv-big is-long">${P.esc(P.nice(R.title))}</p>
          <p class="pv-ask">${P.esc(P.nice(R.topic))}</p>${P.vi(R.topicVi)}</div></article>`, () => R.topic);
    R.verses.forEach((v, i) => {
      P.add(ch, "story", `Verse ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-poemslide">${P.pic(v.image)}
          <div class="pv-text">${P.kicker(`${R.title}: ${i + 1} / ${R.verses.length}`, "Bài thơ")}
            <ol class="pv-lines">${v.lines.map(([en, vn]) => `<li>${P.esc(P.nice(en))}${ctx.f ? P.vi(vn) : ""}</li>`).join("")}</ol></div></article>`, () => v.lines.map((l) => l[0]).join(" "));
    });
    P.add(ch, "story", "The whole poem", 1, () => `<article class="pv-slide pv-whole"><div class="pv-text">${P.kicker("Read it all together", "Cả lớp đọc cả bài")}
        <div class="pv-stanzas">${R.verses.map((v) => `<p>${v.lines.map((l) => P.esc(P.nice(l[0]))).join("<br>")}</p>`).join("")}</div></div></article>`,
    () => R.verses.flatMap((v) => v.lines.map((l) => l[0])).join(" "));
    const verseOf = (proof) => R.verses.find((v) => v.lines.some((l) => l[0] === proof)) || R.verses[0];
    const M = P.misses();
    let now = 0;
    const t = picker(P, M, () => ({ key: now, answer: R.checks[now].answer }), go);
    R.checks.forEach((c, k) => {
      P.add(ch, "check", "True or false?", 2, (ctx) => { now = k; return `<article class="pv-slide pv-tfslide">${P.pic(verseOf(c.proof).image)}
          <div class="pv-text">${P.kicker(`The poem: ${k + 1} / ${R.checks.length}`, "Đúng hay sai theo bài thơ?")}
          <p class="pv-big is-long">${P.esc(P.nice(c.line))}</p>
          ${choices(P, M, k, ["True", "False"], c.answer, ctx.f > 0, t)}
          ${ctx.f ? `<p class="pv-example">“${P.esc(P.nice(c.proof))}”</p>` : ""}</div></article>`; }, (f) => (f ? c.proof : c.line));
    });
    P.add(ch, "recap", "Your line", 1, () => `<article class="pv-slide pv-poemslide">${P.pic(R.verses[3].image)}
        <div class="pv-text">${P.kicker("Your turn", "Đến lượt em")}<p class="pv-ask">Say a line about your grandma.</p>${P.vi("Nói một câu về bà của em.")}
          <p class="pv-example">My grandma was ______.</p><p class="pv-example">She had ______.</p></div></article>`, () => "");
  }

  /* listening: hear it first and pick the photo, check each fact, then read the words */
  function listen(P, ch) {
    const N = ch.L.listen;
    if (!N) return;
    const all = N.lines.map((l) => l[0]).join(" ");
    P.add(ch, "story", "Listen", 1, () => `<article class="pv-slide pv-songintro">${P.pic(pic("fam-dad"))}
        <div class="pv-text">${P.kicker(`Listening, Student Book page ${N.page}`, "Bài nghe")}<p class="pv-big is-long">${P.esc(P.nice(N.title))}</p>
          <p class="pv-ask">Listen. Which photo is it?</p>${P.vi("Nghe (bấm S để đọc lại). Đó là tấm ảnh nào?")}</div></article>`, () => all);
    const photos = [["A", pic("then-dad")], ["B", N.image], ["C", pic("then-grandpa")]];
    const M = P.misses();
    const t = picker(P, M, () => ({ key: "photo", answer: "B" }), go);
    P.add(ch, "check", "Which photo?", 2, (ctx) => `<article class="pv-slide pv-pickphoto">
        <div class="pv-text">${P.kicker("Which photo is it?", "Đó là tấm ảnh nào?")}
          <ul class="pv-photos"${ctx.f ? "" : " data-hold"}>${photos.map(([id, src]) => {
            const missed = M.of("photo").has(id), state = ctx.f ? (id === "B" ? "is-right" : "is-out") : missed ? "is-out" : "";
            return `<li class="${state}"><button type="button" aria-label="Photo ${id}"${ctx.f || missed ? "" : t(id)}><img src="${src}" alt=""><span>${id}</span></button></li>`;
          }).join("")}</ul></div></article>`, (f) => (f ? "" : all));
    let now = 0;
    const f2 = P.misses();
    const tf = picker(P, f2, () => ({ key: now, answer: N.facts[now].answer }), go);
    N.facts.forEach((c, k) => {
      P.add(ch, "check", "Check the fact", 2, (ctx) => { now = k; return `<article class="pv-slide pv-tfslide">${P.pic(N.image)}
          <div class="pv-text">${P.kicker(`Fact ${k + 1} / ${N.facts.length}`, "Đúng hay sai theo bài nghe?")}
          <p class="pv-big is-long">${P.esc(P.nice(c.line))}</p>
          ${choices(P, f2, k, ["True", "False"], c.answer, ctx.f > 0, tf)}
          ${ctx.f && c.fix ? `<p class="pv-example">${P.esc(P.nice(c.fix))}</p>` : ""}</div></article>`; }, (f) => (f ? c.fix || c.line : c.line));
    });
    P.add(ch, "story", "The words", 1, () => `<article class="pv-slide pv-whole"><div class="pv-text">${P.kicker("Listen again and read", "Nghe lại và đọc theo")}
        <ol class="pv-lines">${N.lines.map(([en, vn]) => `<li>${P.esc(P.nice(en))}${P.vi(vn)}</li>`).join("")}</ol></div></article>`, () => all);
  }

  /* writing: choose with the class, then write your own */
  const chosen = [0, 0, 0];
  function write(P, ch) {
    const W = ch.L.writing;
    if (!W) return;
    const t = P.tap((arg) => { const [row, j] = arg.split(":").map(Number); chosen[row] = j; P.redraw(); });
    P.add(ch, "recap", "Write", 2, (ctx) => {
      const [who, , pro] = W.who[chosen[0]], like = W.like[chosen[1]][0], had = W.had[chosen[2]][0];
      const row = (k, opts) => `<div class="pv-opts is-small" data-hold>${opts.map((o, j) => `<button type="button" class="${chosen[k] === j ? "is-on" : ""}"${t(`${k}:${j}`)}>${P.esc(o[0])}</button>`).join("")}</div>`;
      return `<article class="pv-slide pv-writeslide">${P.pic(W.image)}
        <div class="pv-text">${P.kicker(`Writing, Student Book page ${W.page}`, "Bài viết: gia đình em")}
          ${ctx.f === 0 ? `${row(0, W.who)}${row(1, W.like)}${row(2, W.had)}
            <p class="pv-example">This is ${P.esc(who.charAt(0).toLowerCase() + who.slice(1))}. ${pro} was ${P.esc(like)}. ${pro} had ${P.esc(had)}.</p>`
            : `<p class="pv-ask">Now write about your family.</p>${P.vi("Đến lượt em viết về gia đình mình.")}
            <p class="pv-example">This is my ______. ______ was ______. ______ had ______.</p>`}</div></article>`;
    }, () => "");
  }

  /* the big mystery: a clue, the class taps the baby it rules out, then that baby is crossed off */
  function lineup(P, ch) {
    const items = U.collect.items, F = U.final, n = items.length;
    const M = P.misses();
    let now = 0;
    const t = picker(P, M, () => ({ key: now, answer: String(now) }), go);
    P.add(ch, "check", "The line-up", n * 2 + 2, (ctx) => {
      const solved = ctx.f === n * 2 + 1, k = Math.min(n - 1, Math.max(0, Math.ceil(ctx.f / 2) - 1));
      const out = Math.floor(ctx.f / 2), asking = ctx.f % 2 === 1 && !solved;
      now = k;
      return `<article class="pv-slide pv-lineup">
        <div class="pv-lineup-head">${P.kicker("The line-up", "Tìm bé Mia")}
          <p class="pv-ask">${solved ? "You found Mia!" : ctx.f === 0 ? "Nine babies. One is Mia." : P.esc(P.nice(items[k].clue))}</p>
          ${P.vi(solved ? "Cả lớp tìm ra Mia rồi!" : ctx.f === 0 ? "Chín em bé, một em là Mia." : items[k].clueVi)}
          ${asking ? `<p class="pv-hint">Tap the baby this clue rules out.</p>` : ""}</div>
        <ul class="pv-babies" data-hold>${F.order.map((o, seat) => {
          const mia = o === n, gone = !mia && (o < out || solved), missed = asking && M.of(k).has(String(o));
          return `<li class="${gone ? "is-out" : ""}${mia && solved ? " is-mia" : ""}${missed ? " is-nope" : ""}"><button type="button" aria-label="Baby ${seat + 1}"${asking && !gone && !missed ? t(o) : ""}>
              <img src="${mia ? F.mia : items[o].image}" alt=""><span>${mia && solved ? "Mia!" : seat + 1}</span>${gone ? own("cross") : ""}</button></li>`;
        }).join("")}</ul></article>`;
    }, (f) => (f === n * 2 + 1 ? "You found Mia!" : f === 0 ? "Which baby is Mia?" : f % 2 ? items[Math.ceil(f / 2) - 1].clue : ""));
  }

  window.PeaPresent.start({
    chapter: "File", chapterVi: "Hồ sơ",
    big: "The line-up", bigVi: "Tìm bé Mia",
    tints: ["brick", "honey", "sage", "walnut", "plum", "teal"],
    bigTint: "case",
    /* the kit's line icons, swapped for this unit's picture files */
    icons: {
      cross: own("cross"), check: own("check"), star: own("star"), ear: own("ear"), hand: own("act"), box: own("mystery-box"),
      words: own("plan-words"), story: own("plan-story"), grammar: own("plan-grammar"), song: own("plan-song"), reading: own("plan-reading"),
      listen: own("listen"), writing: own("plan-writing"), goals: own("plan-goals"), play: own("games"),
      passage: own("passage"), close: own("close"), bar: own("bar"), barShow: own("bar-show"),
    },
    asks: {
      1: ["What was this person like?", "Người này thế nào?"],
      2: ["What can you see?", "Em nhìn thấy gì?"],
      3: ["What did they have?", "Người đó có gì?"],
      4: ["What’s the word?", "Từ này là gì?"],
      5: ["How does this person feel?", "Người này cảm thấy thế nào?"],
      6: ["Who’s this?", "Đây là ai?"],
    },
    teams: [["Magnifiers", "Đội Kính Lúp"], ["Notebooks", "Đội Sổ Tay"]],
    flow: {
      1: ["cover", "intro", "words-a:act", "story", "words-b:zoom", "structure", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "board", "structure", "grammar", "find", "mystery", "yesno", "lesson-review"],
      3: ["cover", "intro", "words:listen", "thennow", "structure", "grammar-intro", "grammar-steps:table", "song", "flash", "order", "lesson-review"],
      4: ["cover", "intro", "peek", "words:spell", "structure", "grammar:table", "sounds", "chant", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "poem", "structure", "grammar", "match", "spin", "lesson-review"],
      6: ["cover", "intro", "words", "recall", "listen", "structure", "grammar", "odd", "write", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "lineup", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { gram: "flip" },
      3: { word: "stack" },
      4: { word: "stack", gram: "stack" },
      5: { word: "flip", quiz: "stack" },
      6: { gram: "flip" },
    },
    kinds: {
      thennow(P, ch) { thennow(P, ch); },
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      chant(P, ch) { chant(P, ch); },
      poem(P, ch) { poem(P, ch); },
      listen(P, ch) { listen(P, ch); },
      write(P, ch) { write(P, ch); },
      lineup(P, ch) { lineup(P, ch); },
    },
    immersive: true,
    covers: {
      1: { image: pic("story-1"), title: "Who’s in the old photo?", titleVi: "Ai ở trong tấm ảnh cũ?" },
      2: { image: pic("story-4"), title: "Whose blocks are these?", titleVi: "Đồ xếp hình này của ai?" },
      3: { image: pic("then-grandpa"), title: "Grandpa had curly hair?!", titleVi: "Ông từng có tóc xoăn á?!" },
      4: { image: pic("chant"), title: "A kite in the night sky!", titleVi: "Con diều trên bầu trời đêm!" },
      5: { image: pic("poem-1"), title: "Grandma was a little girl!", titleVi: "Bà từng là một cô bé!" },
      6: { image: pic("listen-dad"), title: "True or false, detective?", titleVi: "Đúng hay sai, thám tử?" },
      big: { image: pic("lineup"), title: "Which baby is Mia?", titleVi: "Em bé nào là Mia?" },
    },
    goals: {
      1: [["I can say who is in an old photo.", "Em nói được ai ở trong ảnh cũ."], ["I can say what someone looks like.", "Em tả được ngoại hình."]],
      2: [["I can say what a baby was like.", "Em nói được hồi bé thế nào."], ["I can say what someone had.", "Em nói được ai đó đã có gì."]],
      3: [["I can ask “What was he like?”", "Em hỏi được tính cách, ngoại hình."], ["I can sing about Grandpa.", "Em hát được về ông."]],
      4: [["I can read words with igh, y and i…e.", "Em đọc được từ có igh, y, i…e."], ["I can say the night chant.", "Em đọc nhịp được bài chant."]],
      5: [["I can read a poem about Grandma.", "Em đọc được bài thơ về bà."], ["I can say how someone felt.", "Em nói được cảm xúc."]],
      6: [["I can listen and check facts.", "Em nghe và kiểm tra được thông tin."], ["I can write about my family.", "Em viết được về gia đình."]],
    },
    intro: {
      title: ["Today’s case", "Hôm nay mình điều tra gì"],
      names: { thennow: ["Then and now", "Ngày ấy và bây giờ"], sounds: ["Which spelling?", "Cách viết nào?"], lineup: ["The line-up", "Tìm bé Mia"] },
      book: { song: "song", chant: "chant", poem: "reading", listen: "listen", write: "writing" },
    },
    review: {
      title: ["The case files", "Các hồ sơ đã điều tra"], prompt: ["Name them!", "Gọi tên nào!"], cando: ["Now I can …", "Giờ em làm được …"],
      done: ["Case closed!", "Phá án xong!"], doneImage: pic("story-4"),
    },
    calm: true,
    end: "Case closed. Great work, detectives!", endVi: "Phá án xong. Các thám tử giỏi lắm!",
    home: "Baby Genius Bureau",
  });
})();
