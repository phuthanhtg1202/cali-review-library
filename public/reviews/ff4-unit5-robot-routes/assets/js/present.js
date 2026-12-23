/* Robot Routes, Family and Friends 4 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a block of Bolt's town; each block runs in its own way.
   1 Lost in town          the story first, act half the words, which way is Bolt facing?, the rest in close-up,
                           the structure, quick sentences, spin the wheel
   2 Have to, turn left    every place on one town board, the structure, have to built block by block,
                           which way now?, ask and answer, mystery boxes
   3 Why? Because …        the words come out of the blur, the structure, why / because as a pattern table,
                           put the sentences in order, yes or no, a flash game
   4 S, Z or IZ?           hear each word first, the structure, the three sounds as rules, match, guess the word
   5 Shadow puppets        a spotlight peek (like a shadow), spell the words, the structure, quick sentences,
                           say it from the Vietnamese, what’s missing
   6 Around my school      half the words in close-up, point to it, the rest heard first, the structure,
                           directions as a pattern table, odd one out, two teams
   Delivery route          a line from every block, which way now? (two turns), spin, mixed questions */
(() => {
  const DIRS = ["N", "E", "S", "W"];
  const NAME = { N: ["north", "hướng bắc"], E: ["east", "hướng đông"], S: ["south", "hướng nam"], W: ["west", "hướng tây"] };
  const TURN = { left: ["Turn left.", "Rẽ trái."], right: ["Turn right.", "Rẽ phải."], back: ["Turn around.", "Quay đầu lại."] };
  const after = (d, cmds) => cmds.reduce((f, c) => DIRS[(DIRS.indexOf(f) + (c === "left" ? 3 : c === "right" ? 1 : 2)) % 4], d);
  const ROUNDS = {
    1: [["N", ["right"]], ["E", ["left"]], ["S", ["right"]]],
    2: [["W", ["left"]], ["N", ["back"]], ["E", ["right"]], ["S", ["left"]]],
    big: [["N", ["right", "right"]], ["E", ["left", "left"]], ["W", ["right", "back"]], ["S", ["left", "right"]]],
  };
  const ARROW = (d, cls) => `<span class="pv-car ${cls} d-${d}" aria-hidden="true"><svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="20" rx="8" fill="#1c6fb0"/><rect x="11" y="15" width="18" height="10" rx="5" fill="#e8f4ff"/><circle cx="16" cy="20" r="2" fill="#0d1b2a"/><circle cx="24" cy="20" r="2" fill="#0d1b2a"/><path d="M20 11V5" stroke="#0e3c63" stroke-width="2"/><circle cx="20" cy="4" r="2.4" fill="#ffcc33"/><circle cx="13" cy="33" r="4" fill="#2c2e33"/><circle cx="27" cy="33" r="4" fill="#2c2e33"/></svg></span>`;

  /* the unit's own slide: Bolt faces one way on a compass, the class hears the turns and says which way he faces now */
  function directions(P, ch) {
    const list = ROUNDS[ch.big ? "big" : ch.id] || ROUNDS[1];
    P.add(ch, "check", "Which way now?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [d, cmds] = list[k], end = after(d, cmds);
      return `<article class="pv-slide pv-compass">
        <div class="pv-rose"><span class="pv-n">N</span><span class="pv-e">E</span><span class="pv-s">S</span><span class="pv-w">W</span>${ARROW(open ? end : d, open && ctx.fresh ? "is-new" : "")}</div>
        <div class="pv-text">${P.kicker(`Which way now? ${k + 1} / ${list.length}`, "Giờ Bolt quay hướng nào?")}
          <p class="pv-ask">Bolt is facing ${NAME[d][0]}.</p>${P.vi(`Bolt đang quay ${NAME[d][1]}.`)}
          <ul class="pv-turns">${cmds.map((c) => `<li>${TURN[c][0]} <span lang="vi">${TURN[c][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">Now Bolt is facing ${NAME[end][0]}!</p>${P.vi(`Bây giờ Bolt quay ${NAME[end][1]}!`)}` : `<p class="pv-ask">Which way is he facing now?</p>`}</div>
      </article>`;
    }, (f) => { const [d, cmds] = list[Math.floor(f / 2)]; return f % 2 ? `Now Bolt is facing ${NAME[after(d, cmds)][0]}!` : `Bolt is facing ${NAME[d][0]}. ${cmds.map((c) => TURN[c][0]).join(" ")} Which way is he facing now?`; });
  }

  window.PeaPresent.start({
    chapter: "Block", chapterVi: "Khu",
    big: "Delivery route", bigVi: "Tuyến giao hàng",
    calm: true,
    immersive: true,   /* word and story pictures fill the screen, the words beside them */
    /* each block opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-1.webp", title: "Oh no! Are we lost?", titleVi: "Ôi không! Mình bị lạc rồi à?", at: "50% 40%" },
      2: { image: "assets/img/route-park.webp", title: "Turn left, turn right!", titleVi: "Rẽ trái, rẽ phải!", at: "50% 50%" },
      3: { image: "assets/img/map-upside-down.webp", title: "Why is Bolt lost?", titleVi: "Tại sao Bolt bị lạc?", at: "50% 40%" },
      4: { image: "assets/img/birthday.webp", title: "Zebras, foxes and bikes!", titleVi: "Ngựa vằn, cáo và xe đạp!", at: "50% 45%" },
      5: { image: "assets/img/screen.webp", title: "Magic shadows!", titleVi: "Những chiếc bóng kỳ diệu!", at: "50% 45%" },
      6: { image: "assets/img/entrance.webp", title: "Where’s the art room?", titleVi: "Phòng mỹ thuật ở đâu?", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Ten parcels, one robot!", titleVi: "Mười kiện hàng, một rô-bốt!", at: "50% 50%" },
    },
    tints: ["amber", "blue", "green", "sky", "brick", "road"],
    bigTint: "night",
    asks: {
      1: ["Which way? What can you see?", "Đi hướng nào? Em thấy gì?"],
      2: ["Where is it? What do you have to do?", "Ở đâu? Em phải làm gì?"],
      3: ["Why? What happened?", "Tại sao? Chuyện gì đã xảy ra?"],
      4: ["Say it: s, z or iz?", "Đọc đuôi: s, z hay iz?"],
      5: ["What’s in the puppet show?", "Trong buổi diễn rối có gì?"],
      6: ["Where is it at school?", "Ở trường, nó ở đâu?"],
    },
    teams: [["Red lights", "Đội Đèn Đỏ"], ["Green lights", "Đội Đèn Xanh"]],
    flow: {
      1: ["cover", "story", "words-a:act", "directions", "words-b:zoom", "structure", "grammar:quick", "spin"],
      2: ["cover", "board", "structure", "grammar", "directions", "chat", "mystery"],
      3: ["cover", "words:reveal", "structure", "grammar:table", "order", "yesno", "flash"],
      4: ["cover", "words:listen", "structure", "grammar-intro", "grammar-steps", "match", "guess"],
      5: ["cover", "peek", "words:spell", "structure", "grammar:quick", "recall", "missing"],
      6: ["cover", "words-a:zoom", "find", "words-b:listen", "structure", "grammar:table", "odd", "teams"],
      big: ["cover", "recap", "directions", "spin", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { board: "stack", gram: "flip" },
      3: { word: "flip", quiz: "stack" },
      4: { word: "stack" },
      5: { word: "flip", gram: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      directions(P, ch) { directions(P, ch); },   /* Bolt on a compass: hear the turns, say which way he faces */
    },
    end: "Every parcel is delivered. Great driving, everyone!", endVi: "Đã giao hết hàng. Cả lớp lái xe giỏi lắm!",
    home: "Robot Routes",
  });
})();
