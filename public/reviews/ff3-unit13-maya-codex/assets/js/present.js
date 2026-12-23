/* The Secret Maya Book, Family and Friends 3 Unit 13: presentation mode. The slideshow is ../_kit/present-kit.js
   (covers, today's plan, immersive pictures, lesson reviews, the unit review and the games come from there);
   this file adds the unit's own slides. Each lesson is a page of the folded book and runs its own way:
   1 The secret message  act half the verbs, the rest in close-up, the story, quick lines, ask and answer, what’s missing
   2 A long time ago     words out of the blur, the -ed and didn’t rules built block by block, the carving bench,
                         put it in order, guess the word (the teacher picks the letters)
   3 My yesterday        hear each word first, the song, the missing word, the pattern table, yes or no, mystery boxes
   4 Snow, boat, stone   spell the words, the chant, quick rules, which spelling?, spin the wheel
   5 Hammocks            spotlight peek, guess before reading, the four paragraphs, who is right?, pattern table, match, flash
   6 Tell the day        all words on one board, listen and order, find the picture, quick lines, match the headings,
                         write then and now, two teams
   Secret message        every page on one slide, uncover the twelve stones, spin, review each page, two teams, I can
   No icon or picture is drawn in code: every one is a file under assets/img/ with its prompt in ART-PROMPTS.md. */
(() => {
  const U = window.PEA_UNIT;
  const IMG = "assets/img/";
  const ic = (name, alt = "") => `<img class="ic ic-${name}" src="${IMG}icons/ic-${name}.webp" alt="${alt}">`;
  const pics = (name) => `${IMG}${name}.webp`;
  const lessonOf = (id) => U.lessons.find((L) => L.id === String(id));

  /* the kit draws some icons itself: each is replaced by this unit's picture file */
  let kitIcons = false;
  function useIcons(P) {
    if (kitIcons) return;
    kitIcons = true;
    Object.assign(P.ICON, { cross: ic("cross"), check: ic("check"), star: ic("star"), ear: ic("ear"), hand: ic("hand"), box: ic("box") });
  }
  /* the plan's part icons and the reading-passage buttons are drawn inside the kit: swapped as they appear */
  const PART_ICON = { words: "words", story: "story", grammar: "grammar", song: "song", chant: "song", reading: "reading", listen: "listen", writing: "writing", play: "games" };
  function unsvg(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("svg").forEach((svg) => {
      const quad = svg.closest(".pv-quad");
      const part = quad && Object.keys(PART_ICON).find((k) => quad.classList.contains(`is-${k}`));
      const name = part ? PART_ICON[part] : svg.closest("[data-passage-close]") ? "close" : svg.closest("#pvPassageBtn") ? "reading" : "star";
      const img = document.createElement("img");
      img.className = `ic ic-${name}`; img.src = `${IMG}icons/ic-${name}.webp`; img.alt = "";
      svg.parentNode.replaceChild(img, svg);
    });
  }
  const MARKS = { "→": "arrow", "↔": "swap", "↓": "down", "✓": "check" };
  function iconify(root) {
    unsvg(root);
    if (!root || typeof document.createTreeWalker !== "function") return;
    const walker = document.createTreeWalker(root, 4), found = [];
    while (walker.nextNode()) if (/[→↔↓✓]/.test(walker.currentNode.nodeValue)) found.push(walker.currentNode);
    found.forEach((node) => {
      const parts = node.nodeValue.split(/([→↔↓✓])/).filter(Boolean);
      parts.forEach((part) => {
        let el;
        if (MARKS[part]) { el = document.createElement("img"); el.className = `ic ic-${MARKS[part]}`; el.src = `${IMG}icons/ic-${MARKS[part]}.webp`; el.alt = part; }
        else el = document.createTextNode(part);
        node.parentNode.insertBefore(el, node);
      });
      node.parentNode.removeChild(node);
    });
  }

  /* ---------- the carving bench: a verb stone, then the -ed stone, then didn’t ---------- */
  function bench(P, ch) {
    const rows = [["live", "d", "in stone houses", "in apartments"], ["cook", "ed", "corn soup", "pizza"], ["use", "d", "stones", "phones"], ["play", "ed", "ball games", "computer games"]];
    const vis = [["Họ đã sống trong nhà đá.", "Họ không sống trong căn hộ."], ["Họ đã nấu súp ngô.", "Họ không nấu pizza."], ["Họ đã dùng đá.", "Họ không dùng điện thoại."], ["Họ đã chơi bóng.", "Họ không chơi game máy tính."]];
    const sentences = rows.map(([verb, ed, yes, no]) => [`They ${verb} ${yes}.`, `They ${verb}${ed} ${yes}.`, `They didn’t ${verb} ${no}.`]);
    P.add(ch, "grammar", "The carving bench", rows.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, [verb, ed, yes, no] = rows[k], fresh = ctx.fresh ? " is-new" : "";
      const ask = ["It happened a long time ago. What do we add?", "They did it. Now say they didn’t.", "The small stone is gone. Say it!"][s];
      return `<article class="pv-slide pv-bench">
        <figure class="pv-pic is-photo"><img src="${pics(verb)}" alt=""></figure>
        <div class="pv-text">${P.kicker(`The carving bench ${k + 1} / ${rows.length}`, "Bàn khắc đá")}
          <p class="pv-ask">${P.esc(ask)}</p>
          <p class="pv-line"><span class="pv-chip b-who">They</span>${s === 2 ? `<span class="pv-chip b-be${fresh}">didn’t</span>` : ""}<span class="pv-join"><span class="pv-chip b-key">${verb}</span>${s === 1 ? `<span class="pv-chip b-be pv-ed${fresh}">${ed}</span>` : ""}</span><span class="pv-chip b-plain">${s === 2 ? no : yes}.</span></p>
          ${s ? P.vi(vis[k][s - 1]) : ""}
        </div></article>`;
    }, (f) => sentences[Math.floor(f / 3)][f % 3]);
  }

  /* ---------- the song and the chant: one line lights at a time, then the whole text ---------- */
  function verses(P, ch, key, label) {
    const S = lessonOf(ch.id)[key];
    const n = S.lines.length;
    P.add(ch, "story", label, n + 1, (ctx) => `<article class="pv-slide pv-verse">
        <h2 class="pv-head">${P.esc(S.title)} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
        <ol data-n="${n}">${S.lines.map(([en, vi], k) => `<li class="${k === ctx.f ? "is-now" : ""}"><span>${P.esc(P.nice(en))}</span>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol>
        ${ctx.f === n ? `<p class="pv-ask">All together, with a beat! <span lang="vi">Cả lớp đọc theo nhịp!</span></p>` : ""}</article>`,
    (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }
  function choiceSlide(P, ch, part, label, list, draw, speak) {
    /* a question with two or three choices: a tap picks one, a wrong one goes grey, Next shows the answer */
    const picked = list.map(() => new Set());
    const tap = [];
    P.add(ch, part, label, list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1;
      const choices = `<ul class="pv-choices">${list[k].choices.map((c, j) => {
        const right = c === list[k].answer, hit = picked[k].has(j) || (shown && right);
        return `<li><button type="button" data-hit="${k}-${j}" class="${hit ? (right ? "is-right" : "is-wrong") : ""}">${P.esc(c)}${hit ? ic(right ? "check" : "cross") : ""}</button></li>`;
      }).join("")}</ul>`;
      /* a question with a picture: the picture leads the slide, the rest stands beside it */
      const body = draw(list[k], k, shown), pic = (body.match(/<figure[\s\S]*?<\/figure>/) || [""])[0];
      return `<article class="pv-slide pv-choice" data-choice="${ch.id}-${label}">${pic
        ? `${pic}<div class="pv-text">${body.replace(pic, "")}${choices}</div>` : `${body}${choices}`}</article>`;
    }, (f) => speak(list[Math.floor(f / 2)], f % 2 === 1));
    tap.push(picked, list);
    CHOICES[`${ch.id}-${label}`] = tap;
  }
  const CHOICES = {};
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-hit]"), art = b && b.closest("[data-choice]");
    if (!art) return;
    const [picked, list] = CHOICES[art.dataset.choice], [k, j] = b.dataset.hit.split("-").map(Number);
    picked[k].add(j);
    const right = list[k].choices[j] === list[k].answer;
    b.className = right ? "is-right" : "is-wrong";
    if (!b.querySelector("img")) b.insertAdjacentHTML("beforeend", ic(right ? "check" : "cross"));
  });

  function songgap(P, ch) {
    const list = lessonOf(ch.id).song.gaps.map((g, i) => ({ ...g, choices: i % 2 ? [g.other, g.answer] : [g.answer, g.other] }));
    choiceSlide(P, ch, "check", "Missing word", list,
      (g, k, shown) => `${P.kicker(`Missing word ${k + 1} / ${list.length}`, "Từ còn thiếu")}
        <p class="pv-prompt">${P.esc(g.line).replace("___", shown ? `<b class="pv-filled">${P.esc(g.answer)}</b>` : `<span class="pv-gap" aria-label="blank"></span>`)}</p>`,
      (g, shown) => (shown ? g.line.replace("___", g.answer) : ""));
  }

  /* ---------- phonics: which spelling? ---------- */
  function sorting(P, ch) {
    const list = P.shuffle(P.wordsOf(ch)).slice(0, 6).map((w) => ({ ...w, choices: ["ow", "oa", "o_e"], answer: w.sound }));
    choiceSlide(P, ch, "check", "Which spelling?", list,
      (w, k, shown) => `${P.kicker(`Which spelling? ${k + 1} / ${list.length}`, "Viết bằng vần nào?")}
        <figure class="pv-pic is-photo"><img src="${w.image}" alt=""></figure>
        <p class="pv-big">${shown ? P.esc(w.word) : P.esc(w.vi)}</p>`,
      (w) => w.word);
  }

  /* ---------- reading: guess, read, check ---------- */
  function guessFirst(P, ch) {
    const R = lessonOf(ch.id).reading;
    const list = R.ideas.map((d) => ({ ...d, choices: ["True", "False"], answer: d.yes ? "True" : "False" }));
    P.add(ch, "story", "Before we read", list.length + 1, (ctx) => `<article class="pv-slide pv-verse">
        <h2 class="pv-head">True or false? Guess with your hands. <span lang="vi">Đúng hay sai? Giơ tay đoán nào.</span></h2>
        <ol data-n="${list.length}">${list.map((d, k) => (k < ctx.f || ctx.f === list.length ? `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><span>${P.esc(d.line)}</span>${P.vi(d.vi)}</li>` : "")).join("")}</ol></article>`,
    (f) => (f < list.length ? list[f].line : ""));
  }
  function paragraphs(P, ch) {
    const R = lessonOf(ch.id).reading;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          <figure class="pv-pic is-photo"><img src="${p.image}" alt=""></figure>
          <div class="pv-text">${P.kicker(`Hammocks ${k + 1} / ${R.parts.length}`, "Bài đọc")}
            <h2 class="pv-head">${P.esc(p.heading)}</h2><p class="pv-para">${P.esc(p.en)}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`,
      (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-whole">
        <h2 class="pv-head">${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <div>${R.parts.map((p) => `<section><h3>${P.esc(p.heading)}</h3><p>${P.esc(p.en)}</p></section>`).join("")}</div></article>`,
    () => R.parts.map((p) => p.en).join(" "));
  }
  function proof(P, ch) {
    const R = lessonOf(ch.id).reading;
    const list = R.ideas.map((d) => ({ ...d, choices: ["True", "False"], answer: d.yes ? "True" : "False" }));
    choiceSlide(P, ch, "check", "Were you right?", list,
      (d, k, shown) => `${P.kicker(`Were you right? ${k + 1} / ${list.length}`, "Em đoán đúng không?")}
        <p class="pv-prompt">${P.esc(d.line)}</p>${P.vi(d.vi)}${shown ? `<p class="pv-passage">${P.esc(R.parts[d.proof].en)}</p>` : ""}`,
      (d, shown) => (shown ? R.parts[d.proof].en : d.line));
  }

  /* ---------- listening: hear it, number the pictures ---------- */
  const ORDER = [];
  function listenOrder(P, ch) {
    const S = lessonOf(ch.id).listening;
    const script = S.script.join(" ");
    P.add(ch, "story", "Listen", 2, (ctx) => `<article class="pv-slide pv-hear">
        <h2 class="pv-head">Listen. ${ctx.f ? "Tap the pictures in order." : "What did they do?"} <span lang="vi">${ctx.f ? "Chạm tranh theo đúng thứ tự." : "Nghe nhé. Các bạn đã làm gì?"}</span></h2>
        <button type="button" class="pv-play" data-play="${P.esc(script)}">${ic("listen")}<span>Play the story</span></button>
        <ul>${S.pictures.map((p) => { const n = ORDER.indexOf(p.id); return `<li><button type="button" data-order="${p.id}" data-rank="${p.order}" class="${n >= 0 ? "is-right" : ""}"><img src="${p.image}" alt=""><b>${p.id}</b><span class="pv-ordnum">${n >= 0 ? n + 1 : ""}</span></button></li>`; }).join("")}</ul></article>`,
    () => script);
    P.add(ch, "story", "The order", S.pictures.length, (ctx) => {
      const sorted = [...S.pictures].sort((a, b) => a.order - b.order);
      return `<article class="pv-slide pv-wrap"><h2 class="pv-head">What happened? <span lang="vi">Việc gì đã xảy ra?</span></h2>
        <ul data-n="${sorted.length}">${sorted.map((p, k) => `<li class="${k === ctx.f ? "is-now" : ""}"><img src="${p.image}" alt=""><b>${k <= ctx.f ? `${k + 1}. ${P.esc(p.en)}` : "?"}</b></li>`).join("")}</ul></article>`;
    }, (f) => [...S.pictures].sort((a, b) => a.order - b.order)[f].en);
  }
  document.addEventListener("click", (e) => {
    const play = e.target.closest && e.target.closest("[data-play]");
    if (play) { window.PeaKit.say(play.dataset.play, { rate: 0.8 }); return; }
    const b = e.target.closest && e.target.closest("[data-order]");
    if (!b || ORDER.includes(b.dataset.order) || Number(b.dataset.rank) !== ORDER.length + 1) return;
    ORDER.push(b.dataset.order);
    b.classList.add("is-right");
    b.querySelector(".pv-ordnum").textContent = String(ORDER.length);
  });

  /* speaking: hear a sentence about Tom, tap the picture */
  function findDay(P, ch) {
    const list = lessonOf(ch.id).listening.speaking;
    const order = P.shuffle(list);
    P.add(ch, "check", "Tom’s day", order.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, t = order[k];
      return `<article class="pv-slide pv-hear">
        <h2 class="pv-head">${P.esc(t.en)} <span lang="vi">${P.esc(t.vi)}</span></h2>
        <ul data-n="${list.length}">${list.map((p) => `<li><button type="button" data-day="${p === t ? 1 : 0}" class="${shown && p === t ? "is-right" : ""}"><img src="${p.image}" alt=""></button></li>`).join("")}</ul></article>`;
    }, (f) => order[Math.floor(f / 2)].en);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-day]");
    if (b) b.classList.add(b.dataset.day === "1" ? "is-right" : "is-wrong");
  });

  /* writing: headings, then a paragraph the class chooses */
  function headings(P, ch) {
    const R = lessonOf("5").reading, heads = R.parts.map((p) => p.heading);
    const list = [2, 0, 3, 1].map((k) => ({ text: R.parts[k].en, answer: heads[k], choices: heads }));
    choiceSlide(P, ch, "check", "Which heading?", list,
      (d, k) => `${P.kicker(`Which heading? ${k + 1} / ${list.length}`, "Tiêu đề nào?")}<p class="pv-para">${P.esc(d.text)}</p>`,
      (d, shown) => (shown ? d.answer : d.text));
  }
  const CHOSEN = {};
  function writing(P, ch) {
    const W = lessonOf(ch.id).writing;
    P.add(ch, "story", "Writing", 2, (ctx) => `<article class="pv-slide pv-write">
        <h2 class="pv-head">${P.esc(W.title)} <span lang="vi">${P.esc(ctx.f ? "Chép đoạn văn vào vở." : "Chọn từ cho đoạn văn.")}</span></h2>
        <ol data-n="${W.frames.length}">${W.frames.map((f, i) => `<li><span>${P.esc(f.before)} <b data-slot="${i}">${P.esc(CHOSEN[i] || "______")}</b>${P.esc(f.after)}</span>
          ${ctx.f ? "" : `<span class="pv-opts">${f.options.map((o) => `<button type="button" data-write="${i}" data-value="${P.esc(o)}">${P.esc(o)}</button>`).join("")}</span>`}</li>`).join("")}</ol></article>`,
    () => "");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-write]");
    if (!b) return;
    CHOSEN[b.dataset.write] = b.dataset.value;
    const slot = b.closest("ol").querySelector(`[data-slot="${b.dataset.write}"]`);
    if (slot) slot.textContent = b.dataset.value;
  });

  /* ---------- the end: uncover the secret message, stone by stone ---------- */
  function message(P, ch) {
    const items = U.collect.items;
    P.add(ch, "recap", "The secret message", items.length + 1, (ctx) => `<article class="pv-slide pv-message">
        <h2 class="pv-head">${ctx.f === items.length ? "Read the message!" : "Say a sentence, open a stone."} <span lang="vi">${ctx.f === items.length ? "Đọc to lời nhắn!" : "Nói một câu, mở một viên đá."}</span></h2>
        <ol>${items.map((it, k) => (k < ctx.f ? `<li class="is-open${k === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"><img src="${it.image}" alt=""><b>${P.esc(it.word)}</b></li>` : `<li>${ic("lock")}<b>${k + 1}</b></li>`)).join("")}</ol></article>`,
    (f) => (f === 0 ? "" : f === items.length ? U.collect.cheerAll : items[f - 1].word));
  }

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "Secret message", bigVi: "Lời nhắn bí mật",
    tints: ["jade", "maize", "coral", "river", "leaf", "clay"],
    bigTint: "cacao",
    asks: {
      1: ["What’s the verb?", "Động từ này là gì?"],
      2: ["What can you see?", "Em thấy gì?"],
      3: ["What’s at the party?", "Ở bữa tiệc có gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s this word?", "Từ này là gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    calm: true,
    immersive: true,
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Who wrote this message?", titleVi: "Ai đã viết lời nhắn này?" },
      2: { image: "assets/img/cover-2.webp", title: "No TV for 2,000 years?", titleVi: "Hai nghìn năm trước không có TV ư?" },
      3: { image: "assets/img/cover-3.webp", title: "What a birthday!", titleVi: "Một sinh nhật thật vui!" },
      4: { image: "assets/img/cover-4.webp", title: "A goat in a boat?!", titleVi: "Dê mà cũng đi thuyền?!" },
      5: { image: "assets/img/cover-5.webp", title: "A bed in the trees", titleVi: "Chiếc giường giữa hàng cây" },
      6: { image: "assets/img/cover-6.webp", title: "What happened yesterday?", titleVi: "Hôm qua đã có chuyện gì?" },
      big: { image: "assets/img/hero.webp", title: "Open the secret message!", titleVi: "Mở lời nhắn bí mật!", at: "65% 50%" },
    },
    teams: [["Jaguars", "Đội Báo Đốm"], ["Toucans", "Đội Chim Toucan"]],
    intro: {
      title: ["Today we will…", "Hôm nay mình sẽ…"],
      names: {
        bench: ["Carving bench", "Bàn khắc đá"], songgap: ["Missing word", "Từ còn thiếu"], sorting: ["Which spelling?", "Vần nào?"],
        proof: ["Were you right?", "Đoán đúng không?"], findday: ["Tom’s day", "Một ngày của Tom"], headings: ["Headings", "Tiêu đề"],
      },
      book: { chant: "chant", song: "song", guessfirst: "reading", paragraphs: "reading", listen: "listen", writing: "writing" },
    },
    goals: {
      1: [["I can say eight new verbs.", "Em nói được tám động từ mới."], ["I can say what I love, hate and want.", "Em nói được điều mình thích, ghét và muốn."]],
      2: [["I can say what people did long ago.", "Em kể được người xưa đã làm gì."], ["I can say what they didn’t do.", "Em nói được họ đã không làm gì."]],
      3: [["I can say what I did yesterday.", "Em kể được hôm qua mình làm gì."], ["I can sing the birthday song.", "Em hát được bài hát sinh nhật."]],
      4: [["I can read ow, oa and o_e words.", "Em đọc được từ có ow, oa, o_e."], ["I can say the snow chant.", "Em đọc được bài chant tuyết."]],
      5: [["I can read about hammocks.", "Em đọc hiểu bài về võng."], ["I can use opposites.", "Em dùng được từ trái nghĩa."]],
      6: [["I can tell a day in order.", "Em kể được một ngày theo thứ tự."], ["I can write about then and now.", "Em viết được về xưa và nay."]],
    },
    review: { title: ["Six pages of the book", "Sáu trang sách"], done: ["You read the whole book!", "Cả lớp đã đọc hết cuốn sách!"] },
    flow: {
      1: ["icons", "cover", "intro", "words-a:act", "words-b:zoom", "story", "structure", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words:reveal", "structure", "grammar", "bench", "order", "guess:pick", "lesson-review"],
      3: ["cover", "intro", "words:listen", "song", "songgap", "structure", "grammar:table", "yesno", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar:quick", "sorting", "spin", "lesson-review"],
      5: ["cover", "intro", "peek", "words", "guessfirst", "paragraphs", "proof", "structure", "grammar:table", "match", "flash", "lesson-review"],
      6: ["cover", "intro", "board", "listen", "findday", "structure", "grammar:quick", "headings", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "message", "spin", "review", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip" },
      2: { word: "flip", quiz: "flip" },
      3: { word: "stack" },
      4: { word: "flip", gram: "flip" },
      5: { word: "stack", quiz: "stack" },
      6: { gram: "flip" },
    },
    kinds: {
      icons(P) { useIcons(P); }, /* first in the flow: swaps the kit's icons before any slide is drawn */
      bench, songgap, sorting, paragraphs, proof, headings, writing, message,
      song(P, ch) { verses(P, ch, "song", "Song"); },
      chant(P, ch) { verses(P, ch, "chant", "Chant"); },
      guessfirst: guessFirst,
      listen: listenOrder,
      findday: findDay,
    },
    end: "You read the secret message. Well done!", endVi: "Cả lớp đã đọc được lời nhắn bí mật. Giỏi quá!",
    home: "Secret Maya Book",
  });

  /* the whole show is watched: the kit also adds buttons outside the slide */
  const show = document.getElementById("pvShow");
  if (show) {
    iconify(show);
    if (window.MutationObserver) {
      const options = { childList: true, subtree: true };
      const watch = new MutationObserver(() => { watch.disconnect(); iconify(show); watch.observe(show, options); });
      watch.observe(show, options);
    }
  }
})();
