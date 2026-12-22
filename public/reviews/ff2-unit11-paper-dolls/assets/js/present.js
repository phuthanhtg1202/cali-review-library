/* Paper Dolls, Family and Friends 2 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a page of the paper doll book and opens in its own way:
   1 Rosy's paper dolls      words out of the blur, the story in parts and whole, the structure, mystery boxes
   2 What are you wearing?   act the words out, the grammar, dress the doll, match, two teams
   3 What time is it?        set the clock by hand, hear the words first, the book's song, the grammar as a table, which clock?
   4 o and magic e           close-ups, add the magic e, the chant with hidden words, guess the word
   5 At the airport          half the words, the poem, the rest, the station, who is it?, odd one out
   6 Snow at school          words, Rosy's day, hear it and pick the doll, write about your clothes, the wheel
   Family photo              every lesson on one slide, one review each, dress three dolls, a flash game, teams,
                             mixed questions, then every can-do line gets its tick
   Dolls and clocks are drawn by assets/js/doll.js, so colours and hands are exact. Every game answers to a tap. */
(() => {
  const K = window.PeaKit, U = K.data, D = window.PaperDoll;
  const show = () => window.PeaPresent.show;
  const art = (name) => `assets/img/${name}.webp`;
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const SO = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
  const MIN_VI = { 0: "", 15: " mười lăm", 30: " ba mươi", 45: " bốn mươi lăm" };
  const timeVi = (h, m) => `${SO[h][0].toUpperCase()}${SO[h].slice(1)} giờ${MIN_VI[m]}`;
  const doll = (s) => { const [id, wear] = s.split("|"); return D.svg(id, wear, { label: "" }); };

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="pd-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="pd-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }
  const turned = (list, k) => [...list.slice(k % list.length), ...list.slice(0, k % list.length)];

  /* dress the doll: ask, answer, and the class can change the colour and ask again */
  const HUE = ["red", "blue", "yellow", "green", "pink"];
  const HUE_VI = { red: "đỏ", blue: "xanh dương", yellow: "vàng", green: "xanh lá", pink: "hồng" };
  const DRESS = [["girl", "she", "skirt", "a skirt", "mặc chân váy", "red"], ["boy", "he", "shirt", "a shirt", "mặc áo sơ mi", "yellow"],
    ["woman", "she", "coat", "a coat", "mặc áo khoác", "blue"], ["boy", "he", "pants", "pants", "mặc quần dài", "green"],
    ["girl", "she", "hat", "a hat", "đội mũ", "pink"], ["boy", "he", "boots", "boots", "đi ủng", "red"]];
  const wearFor = (g, c) => {
    const base = { tshirt: "white", shorts: "denim" };
    if (g === "shirt" || g === "coat") delete base.tshirt;
    if (g === "pants") delete base.shorts;
    base[g] = c;
    return Object.entries(base).map((p) => p.join(":")).join(" ");
  };
  function dressSlides(P, ch) {
    const chosen = {};
    const t = P.tap((c) => { const k = Math.floor(show().pos.f / 2); chosen[k] = c; P.redraw(); });
    const line = (k) => {
      const [, he, , thing] = DRESS[k], c = chosen[k] || DRESS[k][5];
      return `${he === "he" ? "He" : "She"}’s wearing ${thing.startsWith("a ") ? `a ${c} ${thing.slice(2)}` : `${c} ${thing}`}.`;
    };
    P.add(ch, "words", "Dress the doll", DRESS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [who, he, g, , verbVi] = DRESS[k], c = chosen[k] || DRESS[k][5];
      return `<article class="pv-slide pv-dress">${P.kicker(`Dress the doll ${k + 1} / ${DRESS.length}`, "Mặc đồ cho búp bê")}
        <div class="pd-stage">${D.svg(who, wearFor(g, c), { label: "" })}</div>
        <div class="pv-text"><p class="pv-call">What’s ${he} wearing?</p>${P.vi("Bạn ấy đang mặc gì?")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${line(k)}</p>${P.vi(`Bạn ấy đang ${verbVi} ${HUE_VI[c]}.`, "pv-vi pv-vi-big")}` : ""}
          <ul class="pd-pick is-swatch" data-hold aria-label="Change the colour">${HUE.map((h) => `<li class="${c === h ? "is-on" : ""}"${t(h, `Colour it ${h}`)}><i style="--sw:${D.HUE[h]}"></i>${h}</li>`).join("")}</ul></div></article>`;
    }, (f) => { const k = Math.floor(f / 2); return f % 2 ? line(k) : `What’s ${DRESS[k][1]} wearing?`; });
  }

  /* set the clock: the class says the time the hands show; the teacher can set another */
  function clocksetSlides(P, ch) {
    const list = [[2, 0], [2, 15], [2, 30], [2, 45], [8, 0], [7, 30]], set = {};
    const at = (k) => set[k] || list[k];
    const th = P.tap((v) => { const k = Math.floor(show().pos.f / 2); set[k] = [Number(v), at(k)[1]]; P.redraw(2 * k); });
    const tm = P.tap((v) => { const k = Math.floor(show().pos.f / 2); set[k] = [at(k)[0], Number(v)]; P.redraw(2 * k); });
    P.add(ch, "words", "Set the clock", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [h, m] = at(k);
      return `<article class="pv-slide pv-clockset">${P.kicker(`Set the clock ${k + 1} / ${list.length}`, "Vặn đồng hồ")}
        <div class="pd-clock">${D.clock(h, m)}</div>
        <div class="pv-text"><p class="pv-call">What time is it?</p>${P.vi("Mấy giờ rồi?")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">It’s ${D.say(h, m)}.</p>${P.vi(`${timeVi(h, m)}.`, "pv-vi pv-vi-big")}` : ""}
          <ul class="pd-pick is-nums" data-hold aria-label="Set the hour">${NUM.slice(1).map((_, i) => `<li class="${h === i + 1 ? "is-on" : ""}"${th(i + 1, `Hour ${i + 1}`)}>${i + 1}</li>`).join("")}</ul>
          <ul class="pd-pick is-small" data-hold aria-label="Set the minutes">${[[0, "o’clock"], [15, "fifteen"], [30, "thirty"], [45, "forty-five"]].map(([v, t]) => `<li class="${m === v ? "is-on" : ""}"${tm(v, t)}>${t}</li>`).join("")}</ul></div></article>`;
    }, (f) => { const [h, m] = at(Math.floor(f / 2)); return f % 2 ? `It’s ${D.say(h, m)}.` : "What time is it?"; });
  }

  /* hear a time, tap the clock */
  function whattimeSlides(P, ch) {
    const list = [[2, 15], [3, 0], [9, 30], [6, 45], [11, 15], [4, 30]];
    const opts = list.map(([h, m], k) => turned([[h, m], [h, (m + 30) % 60], [(h % 12) + 1, m]], k));
    const pick = choosing(P, (k) => list[k].join(":"));
    P.add(ch, "check", "Which clock?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [h, m] = list[k];
      return `<article class="pv-slide pv-whattime">${P.kicker(`Which clock? ${k + 1} / ${list.length}`, "Đồng hồ nào?")}
        <p class="pv-call">It’s ${D.say(h, m)}.</p>${P.vi(open ? `${timeVi(h, m)}.` : "Nghe rồi chạm đúng đồng hồ. Bấm S để nghe lại.")}
        ${pick(k, open, opts[k].map((x) => [x.join(":"), D.clock(x[0], x[1], { label: "" })]), "is-clocks")}</article>`;
    }, (f) => `It’s ${D.say(...list[Math.floor(f / 2)])}.`);
  }

  /* the book's song: a chip lights up each time the class hears its word */
  function songSlides(P, ch) {
    const S = ch.L.song, heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">${P.kicker(`Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
        <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
        <p class="pd-note">Play the song from the book. Tap a word when the class hears it.</p>${P.vi("Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.")}
        <ul class="pd-pick is-words" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-right" : ""}"${t(w)}>${P.esc(P.nice(w))}</li>`).join("")}</ul></article>`,
      () => S.title);
  }

  /* add the magic e: tap the button and the short o turns long */
  function magicSlides(P, ch) {
    const list = [["hop", "hope", "nhảy lò cò", "hi vọng"], ["not", "note", "không", "tờ ghi chú"], ["rob", "robe", "cướp", "áo choàng"], ["con", "cone", "lừa", "hình nón"]];
    P.add(ch, "words", "Magic e", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [a, b, av, bv] = list[k];
      return `<article class="pv-slide pv-magic">${P.kicker(`Magic e ${k + 1} / ${list.length}`, "Chữ e phép thuật")}
        <p class="pd-letters">${a.split("").map((c) => `<span class="${c === "o" ? "is-o" : ""}">${c}</span>`).join("")}${open ? `<span class="is-e${ctx.fresh ? " is-new" : ""}">e</span>` : '<span class="is-gap">?</span>'}</p>
        <p class="pv-big${open && ctx.fresh ? " is-new" : ""}">${open ? b : a}</p>${P.vi(open ? bv : av, "pv-vi pv-vi-big")}
        <p class="pd-note">${open ? "The e is quiet. The o says its name." : "Read it. Then add the magic e."}</p>${P.vi(open ? "Chữ e im lặng, o đọc đúng tên." : "Đọc từ này, rồi thêm chữ e.")}</article>`;
    }, (f) => list[Math.floor(f / 2)][f % 2]);
  }

  /* our chant, a line a step; then the long o words hide: tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/\b(Rose|bone|stone|rope|home|nose)\b/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Say it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="pd-lines" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* a reading a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          ${p.time ? `<span class="pd-mini">${D.clock(p.time[0], p.time[1], { label: "" })}</span>` : ""}<p class="pd-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="pd-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* the station: one sentence a step beside the big picture */
  function stationSlides(P, ch) {
    const S = ch.L.station;
    P.add(ch, "story", "At the station", S.lines.length, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(S.image)}
        <div class="pv-text">${P.kicker(S.title, S.titleVi)}
          <ol class="pd-lines">${S.lines.map(([en, v], i) => (i <= ctx.f ? `<li class="${i === ctx.f ? "is-now" : ""}"><span>${P.esc(P.nice(en))}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`,
      (f) => S.lines[f][0]);
  }

  /* who is it? four paper people, one is described */
  function whoisSlides(P, ch) {
    const W = ch.L.whois;
    const pick = choosing(P, (k) => String(W.rounds[k][1]));
    P.add(ch, "check", "Who is it?", W.rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, right, v] = W.rounds[k];
      return `<article class="pv-slide pv-whois">${P.kicker(`Who is it? ${k + 1} / ${W.rounds.length}`, "Đó là ai?")}
        <p class="pv-call">${P.esc(P.nice(en))}</p>${P.vi(open ? v : "Người nào đang được tả?")}
        ${pick(k, open, W.people.map(([name, look], i) => [String(i), `${doll(look)}<b>${P.esc(name)}</b>`]), "is-people")}
        ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">It’s ${P.esc(W.people[right][0])}!</p>` : ""}</article>`;
    }, (f) => { const [en, right] = W.rounds[Math.floor(f / 2)]; return f % 2 ? `It’s ${W.people[right][0]}!` : en; });
  }

  /* listening: hear one person, pick the doll */
  function listeningSlides(P, ch) {
    const S = ch.L.listening, list = S.items;
    const pick = choosing(P, (k) => String(list[k].right));
    P.add(ch, "check", "Listen and find", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k];
      return `<article class="pv-slide pv-hearing">${P.kicker(`${S.title} ${k + 1} / ${list.length}`, S.titleVi)}
        <p class="pv-call">Listen. Which doll?</p>${P.vi("Nghe rồi chọn búp bê. Bấm S để nghe lại.")}
        ${pick(k, open, it.dolls.map((d, j) => [String(j), doll(d)]), "is-people")}
        ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="pd-para">${P.esc(P.nice(it.say))}</p>${P.vi(it.vi)}</div>` : ""}</article>`;
    }, (f) => list[Math.floor(f / 2)].say);
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about your clothes", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}
        <ol class="pd-note-pad" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="pd-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="pd-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* the big review: dress three dolls for the family photo, one thing at a time */
  function photoSlides(P, ch) {
    const items = U.collect.items, FAMILY = [["rosy", "Rosy"], ["billy", "Billy"], ["may", "Aunt May"]];
    const lines = items.map((x, k) => turned([x, items[(k + 1) % items.length], items[(k + 5) % items.length]].map((y) => y.line), k));
    const pick = choosing(P, (k) => items[k].line);
    const family = (n) => `<ol class="pd-family" aria-label="The family photo">${FAMILY.map(([id, name]) => { const wear = items.slice(0, n).filter((x) => x.who === id).map((x) => x.wear).join(" "); return `<li>${D.svg(id, wear, { label: "", plain: !wear })}<b>${name}</b></li>`; }).join("")}</ol>`;
    P.add(ch, "check", "Family photo", items.length * 2 + 1, (ctx) => {
      if (ctx.f === items.length * 2) return `<article class="pv-slide pv-cheese">${P.kicker("Family photo", "Ảnh gia đình")}
        <p class="pv-big${ctx.fresh ? " is-new" : ""}">Say cheese!</p>${P.vi("Cười lên nào!", "pv-vi pv-vi-big")}${family(items.length)}</article>`;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, x = items[k];
      return `<article class="pv-slide pv-photo">${P.kicker(`Family photo ${k + 1} / ${items.length}`, "Mặc đồ chụp ảnh")}
        ${family(open ? k + 1 : k)}
        <div class="pv-text"><span class="pd-item">${D.garment(x.wear)}</span><p class="pv-call">What’s ${x.who === "billy" ? "he" : "she"} wearing?</p>${P.vi(open ? `Có thêm ${x.vi}!` : "Bạn ấy mặc gì?")}
          ${pick(k, open, lines[k].map((s) => [s, P.esc(P.nice(s))]))}</div></article>`;
    }, (f) => (f >= items.length * 2 ? "Say cheese!" : f % 2 ? items[Math.floor(f / 2)].line : `What’s ${items[Math.floor(f / 2)].who === "billy" ? "he" : "she"} wearing?`));
  }

  window.PeaPresent.start({
    chapter: "Lesson", chapterVi: "Bài",
    big: "Family photo", bigVi: "Ôn tập cả bài",
    calm: true,
    immersive: true,
    tints: ["yellow", "pink", "teal", "orange", "sky", "snow"],
    bigTint: "photo",
    teams: [["Team Scissors", "Đội Kéo"], ["Team Glue", "Đội Hồ Dán"]],
    asks: { 1: ["What is it?", "Đó là gì?"], 2: ["What are you wearing?", "Bạn mặc gì?"], 3: ["What time is it?", "Mấy giờ rồi?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["What’s this?", "Đây là gì?"], 6: ["What can you see?", "Em thấy gì?"] },
    covers: {
      1: { image: art("cover-1"), title: "Snip, snip! Who’s this doll?", titleVi: "Xoẹt xoẹt! Búp bê này là ai?", at: "78% 40%" },
      2: { image: art("cover-2"), title: "What are you wearing?", titleVi: "Bạn đang mặc gì?", at: "78% 40%" },
      3: { image: art("cover-3"), title: "Tick! What time is it?", titleVi: "Tích tắc! Mấy giờ rồi?", at: "78% 40%" },
      4: { image: art("cover-4"), title: "A bone on a nose?!", titleVi: "Khúc xương trên mũi á?!", at: "78% 40%" },
      5: { image: art("cover-5"), title: "Who’s on the plane?", titleVi: "Ai ở trên máy bay?", at: "78% 40%" },
      6: { image: art("cover-6"), title: "Look! It’s snowing!", titleVi: "Nhìn kìa! Tuyết rơi!", at: "78% 40%" },
      big: { image: art("cover-big"), title: "Say cheese!", titleVi: "Cười lên nào!", at: "78% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { dress: ["Dress the doll", "Mặc đồ cho búp bê"], clockset: ["Set the clock", "Vặn đồng hồ"], whattime: ["Which clock?", "Đồng hồ nào?"], song: ["Song", "Bài hát"],
        magic: ["Magic e", "Chữ e phép thuật"], chant: ["Chant", "Bài vè"], reading: ["Reading", "Bài đọc"], station: ["At the station", "Ở nhà ga"], whois: ["Who is it?", "Đó là ai?"],
        listening: ["Listening", "Bài nghe"], writing: ["Writing", "Bài viết"], photo: ["Family photo", "Chụp ảnh gia đình"] },
      words: ["chant", "magic"],
      book: { song: "song", chant: "chant", reading: "reading", listening: "listening", writing: "writing" },
    },
    goals: {
      1: [["I can name six things to wear.", "Em gọi tên được sáu món đồ mặc."], ["I can say She’s wearing a skirt and He’s wearing jeans.", "Em nói được She’s wearing a skirt và He’s wearing jeans."]],
      2: [["I can ask What are you wearing? and answer.", "Em hỏi và trả lời được bạn đang mặc gì."], ["I can say the colour first: a yellow shirt.", "Em nói màu trước: a yellow shirt."]],
      3: [["I can say o’clock, fifteen, thirty and forty-five.", "Em nói được giờ đúng, mười lăm, ba mươi, bốn mươi lăm."], ["I can spell fifteen, thirty and clock.", "Em đánh vần được fifteen, thirty, clock."]],
      4: [["I can read nose, rope, stone, bone and home.", "Em đọc được nose, rope, stone, bone, home."]],
      5: [["I can read a poem about the airport.", "Em đọc được bài thơ ở sân bay."], ["I can find a person by their clothes.", "Em nhận ra người qua quần áo."]],
      6: [["I can listen and find the right person.", "Em nghe và tìm đúng người."], ["I can write the time and my clothes.", "Em viết được giờ và quần áo của mình."]],
    },
    review: {
      title: ["Every page, done!", "Xong cả cuốn sách!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Look at me: I can …", "Xem này: em làm được …"],
      done: ["Great photo, clever class!", "Ảnh đẹp quá, cả lớp giỏi lắm!"],
    },
    kinds: {
      dress(P, ch) { dressSlides(P, ch); },
      clockset(P, ch) { clocksetSlides(P, ch); },
      whattime(P, ch) { whattimeSlides(P, ch); },
      song(P, ch) { songSlides(P, ch); },
      magic(P, ch) { magicSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      station(P, ch) { stationSlides(P, ch); },
      whois(P, ch) { whoisSlides(P, ch); },
      listening(P, ch) { listeningSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      photo(P, ch) { photoSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:reveal", "story", "story-all", "structure", "grammar", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "dress", "match", "teams", "lesson-review"],
      3: ["cover", "intro", "clockset", "words:listen", "song", "structure", "grammar:table", "whattime", "lesson-review"],
      4: ["cover", "intro", "words:zoom", "magic", "chant", "structure", "grammar", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "words-b", "station", "structure", "grammar:quick", "whois", "odd", "lesson-review"],
      6: ["cover", "intro", "words", "reading", "listening", "structure", "grammar:table", "writing", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "photo", "flash", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 2: { word: "plain" }, 4: { word: "stack" }, 6: { word: "flip", gram: "flip" } },
    end: "The doll book is finished. Well done!", endVi: "Đã xong cuốn sách búp bê. Giỏi lắm!",
    home: "Paper Dolls",
  });
})();
