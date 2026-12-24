/* Sakura Classroom, Family and Friends 2 Unit 1 "Our new things".
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/hanami.js and present.js.
   Pictures: the teacher's line art from the Unit 1 reminder sheets, coloured with soft washes (assets/img).
   The stories, chant and reading are written for this review; they use the unit's words and patterns, not the book's text. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => Object.assign({ word, vi, image: img(image), model, modelVi }, extra);

  /* ---------- lesson 2: near and far ---------- */
  const THINGS = [["table", "a table", "tables", "cái bàn"], ["computer", "a computer", "computers", "máy tính"], ["board", "a board", "boards", "cái bảng"],
    ["coat hook", "a coat hook", "coat hooks", "móc treo áo"], ["pencil case", "a pencil case", "pencil cases", "hộp bút"]];
  const THING_PICS = ["tables", "computer", "board", "coat-hook", "pencil-case"];
  const SPOTS = [[58, 79, 42, 34], [16.5, 45, 16, 24], [50, 29, 45, 46], [79, 27, 7, 20], [50, 67, 11, 10]];
  const nearRows = [];
  THINGS.forEach(([, one, many, meaning], t) => [0, 1].forEach((n) => [0, 1].forEach((far) => {
    const s = far ? (n ? "those" : "that") : (n ? "these" : "this"), S = s[0].toUpperCase() + s.slice(1);
    const viThing = `${n ? "Những" : ""} ${meaning}`.trim();
    nearRows.push({
      pick: [t, n, far], thing: t, many: !!n, far: !!far, image: img(t === 0 && !n ? "desk" : THING_PICS[t]),
      q: n ? `[ask:What] [be:are] [key:${s}]?` : `[ask:What’s] [key:${s}]?`,
      a: n ? `[key:${S}] [be:are] [plain:${many}].` : `[key:${S}] [be:is] [plain:${one}].`,
      qVi: `${far ? "Kia" : "Đây"} là ${n ? "những " : ""}cái gì?`,
      aVi: n ? `${far ? "Kia" : "Đây"} là ${viThing.toLowerCase()}.` : `${far ? "Kia" : "Đây"} là một ${meaning}.`,
    });
  })));

  /* ---------- lesson 6: how many ---------- */
  const COUNTS = [["computers", "computers", "two", "máy tính", "hai", 2], ["pencil cases", "pencil-cases", "two", "hộp bút", "hai", 2], ["coat hooks", "coat-hooks", "three", "móc treo áo", "ba", 3],
    ["tables", "tables", "two", "cái bàn", "hai", 2], ["windows", "windows", "two", "cửa sổ", "hai", 2], ["girls", "girls", "three", "bạn nữ", "ba", 3], ["boys", "boys", "two", "bạn nam", "hai", 2]];

  /* ---------- lesson 7: finding things ---------- */
  const LOST = [["pencil case", "pencil-case", "hộp bút"], ["teddy bear", "teddy", "gấu bông"], ["book", "book", "quyển sách"], ["pen", "pen", "cây bút"]];
  const PLACES = [["under your bed", "bed", "Tìm dưới gầm giường xem."], ["on the shelf", "shelf", "Tìm trên kệ xem."], ["in the cabinet", "cabinet", "Tìm trong tủ xem."]];
  const lostRows = [];
  LOST.forEach(([thing, pic, meaning], i) => PLACES.forEach(([place, , placeVi], j) => {
    const [prep, ...rest] = place.split(" ");
    lostRows.push({
      pick: [i, j], image: img(pic),
      q: `[who:I] [be:can’t] [key:find] [plain:my ${thing}].`, qVi: `Mình không tìm thấy ${meaning} của mình.`,
      a: `[key:Look] [key:${prep}] [plain:${rest.join(" ")}].`, aVi: placeVi,
    });
  }));

  const lessons = [
    {
      id: "1", title: "New things at school", titleVi: "Đồ mới ở trường", sub: "Words and a story", subVi: "Từ vựng và truyện", page: "8", cols: 3, stop: img("classroom"),
      words: [
        w("a classroom", "lớp học", "classroom", "This is our new classroom.", "Đây là lớp học mới của chúng mình.", { tag: "room" }),
        w("a table", "cái bàn", "desk", "It’s a new table.", "Đó là một cái bàn mới.", { tag: "room" }),
        w("a computer", "máy tính", "computer", "Look at the new computer!", "Nhìn cái máy tính mới kìa!", { tag: "tech" }),
        w("a coat hook", "móc treo áo", "coat-hook", "My coat is on the coat hook.", "Áo khoác của mình treo trên móc.", { tag: "room" }),
        w("a pencil case", "hộp bút", "pencil-case", "I have a new pencil case.", "Mình có một hộp bút mới.", { tag: "bag" }),
        w("a board", "cái bảng", "board", "That is a new board.", "Kia là một cái bảng mới.", { tag: "room" }),
      ],
      grammar: { kind: "talk", title: "Talking about new things", titleVi: "Nói về đồ mới", steps: [
        { title: "One new thing", titleVi: "Một đồ vật mới", formula: "It’s + a + new + thing", en: "One thing: say a.", vi: "Một đồ vật thì dùng a.", image: img("computer"),
          examples: [["It’s a new computer.", "Đó là một cái máy tính mới."], ["It’s a new board.", "Đó là một cái bảng mới."]] },
        { title: "Two or more", titleVi: "Hai đồ vật trở lên", formula: "They’re + new + things", en: "Two or more: no a, add -s.", vi: "Nhiều đồ vật thì bỏ a và thêm -s.", image: img("tables"),
          examples: [["They’re new tables.", "Đó là những cái bàn mới."], ["They’re new coat hooks.", "Đó là những cái móc treo áo mới."]] },
        { title: "It’s ours!", titleVi: "Của chúng mình!", formula: "This is + our + new + classroom", en: "Say our for yours and mine.", vi: "Dùng our khi là của chúng mình.", image: img("classroom"),
          examples: [["This is our new classroom.", "Đây là lớp học mới của chúng mình."]] },
      ], slides: [
        { step: 1, image: img("computer"), top: "One thing", build: [["[be:It’s]", "Đó là"], ["[plain:a]", "một"], ["[key:new]", "mới"], ["[plain:computer].", "máy tính"]], vi: "Đó là một cái máy tính mới." },
        { step: 1, image: img("board"), ask: { q: "[ask:What’s] [key:it]?", a: "[be:It’s] [plain:a] [key:new] [plain:board]." }, vi: "Nó là cái gì?", aVi: "Đó là một cái bảng mới." },
        { step: 2, image: img("tables"), top: "Two or more", build: [["[be:They’re]", "Đó là (nhiều)"], ["[key:new]", "mới"], ["[plain:table|key:s].", "những cái bàn"]], vi: "Đó là những cái bàn mới." },
        { step: 2, image: img("tables"), bad: "They’re a new tables.", line: "[be:They’re] [key:new] [plain:table|key:s].", vi: "Nhiều đồ vật thì bỏ a." },
        { step: 2, image: img("coat-hooks"), ask: { q: "[ask:What] [be:are] [key:they]?", a: "[be:They’re] [plain:coat hook|key:s]." }, vi: "Chúng là gì?", aVi: "Đó là những cái móc treo áo." },
        { step: 3, image: img("classroom"), top: "Ours", build: [["[key:This] [be:is]", "Đây là"], ["[who:our]", "của chúng mình"], ["[key:new]", "mới"], ["[plain:classroom].", "lớp học"]], vi: "Đây là lớp học mới của chúng mình." },
      ] },
      story: { title: "Our new classroom", titleVi: "Lớp học mới của chúng mình", right: ["Ken"], panels: [
        { image: img("class"), alt: "A teacher welcoming five children in a bright classroom", lines: [["Ms. Sato", "Good morning! This is our new classroom.", "Chào các em! Đây là lớp học mới của chúng ta."], ["Ken", "Wow! It’s big!", "Ôi! Lớp to quá!"]] },
        { image: img("near-computer"), alt: "Ken standing next to a new computer", lines: [["Ken", "Look! This is a new computer.", "Nhìn này! Đây là một cái máy tính mới."], ["Hana", "And that is a new board.", "Còn kia là một cái bảng mới."]] },
        { image: img("near-tables"), alt: "Hana touching two new tables", lines: [["Hana", "These are new tables.", "Đây là những cái bàn mới."], ["Ken", "Those are new coat hooks!", "Kia là những cái móc treo áo mới!"]] },
        { image: img("girl-case"), alt: "Hana holding up her new pencil case", lines: [["Ms. Sato", "Where is your new pencil case, Hana?", "Hộp bút mới của em đâu, Hana?"], ["Hana", "It’s here! I love our new things.", "Dạ đây ạ! Em thích đồ mới của lớp mình."]] },
      ] },
      oops: { wrong: "They’re a new tables.", right: "They’re new tables.", tip: "Two or more: no a, add -s.", tipVi: "Nhiều đồ vật thì bỏ a và thêm -s." },
    },
    {
      id: "2", title: "This, that, these, those", titleVi: "Đây, kia: một và nhiều", sub: "Near or far? One or more?", subVi: "Gần hay xa? Một hay nhiều?", page: "9", cols: 3, stop: img("far-board"),
      words: [
        w("this", "đây (một vật, ở gần)", "near-computer", "This is a new computer.", "Đây là một cái máy tính mới.", { tag: "near", scene: true }),
        w("that", "kia (một vật, ở xa)", "far-board", "That is a new board.", "Kia là một cái bảng mới.", { tag: "far", scene: true }),
        w("these", "đây (nhiều vật, ở gần)", "near-tables", "These are new tables.", "Đây là những cái bàn mới.", { tag: "near", scene: true }),
        w("those", "kia (nhiều vật, ở xa)", "far-hooks", "Those are new coat hooks.", "Kia là những cái móc treo áo mới.", { tag: "far", scene: true }),
        w("near", "ở gần", "girl-case", "The pencil case is near.", "Hộp bút ở gần.", { tag: "near" }),
        w("far", "ở xa", "far-tables", "The tables are far.", "Những cái bàn ở xa.", { tag: "far", scene: true }),
      ],
      grammar: { title: "This is, that is, these are, those are", titleVi: "This is, that is, these are, those are", steps: [
        { title: "One thing, near", titleVi: "Một vật, ở gần", formula: "This is + a + thing", en: "One thing near you: This is.", vi: "Một vật ở gần: dùng This is.", image: img("near-computer"),
          arrows: [["one thing, near", "This", "Một vật ở gần → dùng This."], ["This", "This is a …", "Thêm is và a."], ["computer", "This is a computer.", "Nói tên đồ vật ở cuối."]],
          examples: [["This is a computer.", "Đây là một cái máy tính."], ["This is a pencil case.", "Đây là một hộp bút."]] },
        { title: "One thing, far", titleVi: "Một vật, ở xa", formula: "That is + a + thing", en: "One thing far away: That is.", vi: "Một vật ở xa: dùng That is.", image: img("far-board"),
          arrows: [["near", "far", "Vật ở xa hơn."], ["This", "That", "Ở xa → đổi This thành That."], ["This is a board.", "That is a board.", "Chỉ đổi chữ đầu câu."]],
          examples: [["That is a board.", "Kia là một cái bảng."], ["That is a poster.", "Kia là một tờ áp phích."]] },
        { title: "More things, near", titleVi: "Nhiều vật, ở gần", formula: "These are + things", en: "Two or more near you: These are.", vi: "Nhiều vật ở gần: dùng These are.", image: img("near-tables"),
          arrows: [["This", "These", "Hai vật trở lên → This thành These."], ["is", "are", "is đổi thành are."], ["a table", "tables", "Bỏ a, thêm -s."]],
          examples: [["These are tables.", "Đây là những cái bàn."], ["These are pencil cases.", "Đây là những hộp bút."]] },
        { title: "More things, far", titleVi: "Nhiều vật, ở xa", formula: "Those are + things", en: "Two or more far away: Those are.", vi: "Nhiều vật ở xa: dùng Those are.", image: img("far-hooks"),
          arrows: [["These", "Those", "Ở xa → These thành Those."], ["These are tables.", "Those are tables.", "Vẫn dùng are và thêm -s."]],
          examples: [["Those are coat hooks.", "Kia là những cái móc treo áo."], ["Those are tables.", "Kia là những cái bàn."]] },
      ], slides: [
        { step: 1, image: img("near-computer"), top: "This", build: [["[key:This] [be:is]", "Đây là"], ["[plain:a computer].", "một cái máy tính"]], vi: "Đây là một cái máy tính." },
        { step: 1, image: img("pencil-case"), ask: { q: "[ask:What’s] [key:this]?", a: "[key:This] [be:is] [plain:a pencil case]." }, vi: "Đây là cái gì?", aVi: "Đây là một hộp bút." },
        { step: 2, image: img("far-board"), top: "That", build: [["[key:That] [be:is]", "Kia là"], ["[plain:a board].", "một cái bảng"]], vi: "Kia là một cái bảng." },
        { step: 2, images: [img("near-computer"), img("far-board")], top: "Near, far", line: "[key:This] [be:is] [plain:near].", line2: "[key:That] [be:is] [plain:far].", vi: "This: gần. That: xa." },
        { step: 2, image: img("poster"), ask: { q: "[ask:What’s] [key:that]?", a: "[key:That] [be:is] [plain:a poster]." }, vi: "Kia là cái gì?", aVi: "Kia là một tờ áp phích." },
        { step: 3, image: img("near-tables"), top: "These", build: [["[key:These] [be:are]", "Đây là"], ["[plain:table|key:s].", "những cái bàn"]], vi: "Đây là những cái bàn." },
        { step: 3, image: img("tables"), bad: "These is a new table.", line: "[key:These] [be:are] [plain:new table|key:s].", vi: "These đi với are, bỏ a, thêm -s." },
        { step: 3, image: img("pencil-cases"), ask: { q: "[ask:What] [be:are] [key:these]?", a: "[key:These] [be:are] [plain:pencil case|key:s]." }, vi: "Đây là những cái gì?", aVi: "Đây là những hộp bút." },
        { step: 4, image: img("far-hooks"), top: "Those", build: [["[key:Those] [be:are]", "Kia là"], ["[plain:coat hook|key:s].", "những cái móc treo áo"]], vi: "Kia là những cái móc treo áo." },
        { step: 4, image: img("far-tables"), ask: { q: "[ask:What] [be:are] [key:those]?", a: "[key:Those] [be:are] [plain:table|key:s]." }, vi: "Kia là những cái gì?", aVi: "Kia là những cái bàn." },
      ] },
      builder: {
        how: "Choose a thing, one or two, near or far. Then tap a line to hear it.", howVi: "Chọn đồ vật, một hay nhiều, gần hay xa. Rồi chạm vào câu để nghe.",
        scene: img("room"),
        pickers: [
          { label: "Thing", labelVi: "Đồ vật", options: THINGS.map(([name], i) => ({ label: name, image: img(THING_PICS[i]), spot: SPOTS[i] })) },
          { label: "How many?", labelVi: "Mấy cái?", options: [{ label: "one" }, { label: "two or more" }] },
          { label: "Where?", labelVi: "Ở đâu?", options: [{ label: "near" }, { label: "far" }] },
        ],
        rows: nearRows,
        legend: [["ask", "what"], ["be", "is / are"], ["key", "this, that, these, those"], ["plain", "the thing"]],
      },
      oops: { wrong: "These is a new table.", right: "This is a new table.", tip: "One thing: is. Two or more: are.", tipVi: "Một vật dùng is, nhiều vật dùng are." },
    },
    {
      id: "3", title: "What’s in the classroom?", titleVi: "Trong lớp có gì?", sub: "New words and a chant", subVi: "Từ mới và bài đọc vần", page: "10", cols: 3, stop: img("cd-player"),
      words: [
        w("a poster", "tờ áp phích", "poster", "It’s a poster of a tree.", "Đó là tờ áp phích vẽ cái cây.", { tag: "wall" }),
        w("a picture", "bức tranh", "picture", "The picture is on the wall.", "Bức tranh ở trên tường.", { tag: "wall" }),
        w("drawers", "ngăn kéo", "drawers", "My paper is in the drawers.", "Giấy của mình ở trong ngăn kéo.", { tag: "room" }),
        w("a cabinet", "cái tủ", "cabinet", "The books are in the cabinet.", "Sách ở trong tủ.", { tag: "room" }),
        w("a CD player", "máy phát đĩa CD", "cd-player", "We have a new CD player.", "Chúng mình có máy phát CD mới.", { tag: "tech" }),
        w("posters", "những tờ áp phích", "posters", "There are posters on the wall.", "Có những tờ áp phích trên tường.", { tag: "wall" }),
      ],
      grammar: { kind: "talk", title: "Saying what’s in the room", titleVi: "Kể đồ vật trong lớp", steps: [
        { title: "Ask about the room", titleVi: "Hỏi trong lớp có gì", formula: "What’s + in the classroom?", en: "Ask what is there.", vi: "Hỏi xem trong lớp có những gì.", image: img("wall"),
          examples: [["What’s in the classroom?", "Trong lớp học có gì?"]] },
        { title: "Answer with a list", titleVi: "Trả lời bằng cách kể ra", formula: "thing + and + thing", en: "Use and between two things.", vi: "Dùng and để nối hai đồ vật.", image: img("posters"),
          examples: [["Posters and pictures.", "Áp phích và tranh."], ["Drawers and a board.", "Ngăn kéo và một cái bảng."]] },
        { title: "A, or -s", titleVi: "Một (a) hay nhiều (-s)", formula: "a + thing → things", en: "One: a. More: add -s.", vi: "Một vật dùng a, nhiều vật thêm -s.", image: img("cabinet"),
          examples: [["A cabinet and a CD player.", "Một cái tủ và một máy phát CD."]] },
      ], slides: [
        { step: 1, image: img("wall"), top: "Ask", build: [["[ask:What’s]", "Có gì"], ["[plain:in the classroom]?", "trong lớp học"]], vi: "Trong lớp học có gì?" },
        { step: 2, images: [img("posters"), img("picture")], top: "And", build: [["[plain:Posters]", "Áp phích"], ["[key:and]", "và"], ["[plain:pictures].", "tranh"]], vi: "Áp phích và tranh." },
        { step: 2, images: [img("drawers"), img("board")], ask: { q: "[ask:What’s] [plain:in the classroom]?", a: "[plain:Drawers] [key:and] [plain:a board]." }, vi: "Trong lớp có gì?", aVi: "Ngăn kéo và một cái bảng." },
        { step: 3, image: img("cabinet"), top: "One", line: "[key:a] [plain:cabinet]", vi: "Một cái tủ." },
        { step: 3, image: img("posters"), top: "More", line: "[plain:poster|key:s]", vi: "Những tờ áp phích." },
        { step: 3, image: img("cd-player"), ask: { q: "[ask:What’s] [key:this]?", a: "[be:It’s] [plain:a CD player]." }, vi: "Đây là cái gì?", aVi: "Đó là máy phát CD." },
      ] },
      chant: { title: "Look and see", titleVi: "Nhìn xem nào", image: img("wall"), source: "A chant written for this review.", lines: [
        ["What’s in our classroom? Look and see!", "Lớp mình có gì? Nhìn xem nào!", "wall"],
        ["A poster, a picture: one, two, three!", "Áp phích, bức tranh: một, hai, ba!", "posters"],
        ["Drawers and a cabinet by the door,", "Ngăn kéo và tủ ở cạnh cửa,", "drawers"],
        ["A CD player and so much more!", "Máy phát CD và bao nhiêu thứ nữa!", "cd-player"],
      ] },
      oops: { wrong: "A poster and picture.", right: "A poster and a picture.", tip: "Say a before each single thing.", tipVi: "Mỗi vật một chiếc đều cần a." },
    },
    {
      id: "4", title: "Alphabet sounds", titleVi: "Âm của chữ cái", sub: "p, l, d, g, a, s", subVi: "Sáu âm đầu từ", page: "11", cols: 3, stop: img("lion"),
      words: [
        w("a pen", "cây bút", "pen", "It’s a pen. p, p, pen!", "Đó là cây bút.", { tag: "sound" }),
        w("a lion", "con sư tử", "lion", "What’s this? It’s a lion.", "Đây là gì? Đó là con sư tử.", { tag: "sound" }),
        w("a dog", "con chó", "dog", "Is this a dog? Yes, it is.", "Đây là con chó phải không? Đúng vậy.", { tag: "sound" }),
        w("a goat", "con dê", "goat", "It’s a goat. g, g, goat!", "Đó là con dê.", { tag: "sound" }),
        w("an apple", "quả táo", "apple", "I have an apple.", "Mình có một quả táo.", { tag: "sound" }),
        w("a sofa", "ghế sô-pha", "sofa", "The dog is on the sofa.", "Con chó ở trên ghế sô-pha.", { tag: "sound" }),
      ],
      grammar: { title: "What’s this? Is this a …?", titleVi: "Đây là gì? Đây có phải là …?", steps: [
        { title: "What’s this?", titleVi: "Đây là cái gì?", formula: "What’s this? → It’s + a + thing", en: "Ask the name of a thing.", vi: "Hỏi tên một đồ vật hay con vật.", image: img("lion"),
          arrows: [["What is", "What’s", "What is viết tắt là What’s."], ["this", "It’s", "Khi trả lời, this đổi thành It."], ["a apple", "an apple", "Trước a, e, i, o, u dùng an."]],
          examples: [["What’s this? It’s a lion.", "Đây là gì? Đó là con sư tử."], ["What’s this? It’s an apple.", "Đây là gì? Đó là quả táo."]] },
        { title: "Is this a …?", titleVi: "Đây có phải là …?", formula: "Is + this + a + thing? → Yes, it is.", en: "Ask to check. Say yes.", vi: "Hỏi để kiểm tra. Đúng thì trả lời Yes, it is.", image: img("dog"),
          arrows: [["This is a dog.", "Is this a dog?", "Đưa is lên đầu để hỏi."], ["Is this a dog?", "Yes, it is.", "Đúng → Yes, it is."]],
          examples: [["Is this a dog? Yes, it is.", "Đây là con chó phải không? Đúng vậy."]] },
        { title: "No, it isn’t", titleVi: "Không phải", formula: "No, it isn’t. + It’s + a + thing", en: "Say no, then give the right name.", vi: "Trả lời không, rồi nói tên đúng.", image: img("goat"),
          arrows: [["Yes, it is.", "No, it isn’t.", "Sai → No, it isn’t."], ["is not", "isn’t", "is not viết tắt là isn’t."]],
          examples: [["Is this a dog? No, it isn’t. It’s a goat.", "Đây là con chó phải không? Không, đó là con dê."]] },
      ], slides: [
        { step: 1, image: img("lion"), top: "Ask", build: [["[ask:What’s]", "Là gì"], ["[key:this]?", "đây"]], vi: "Đây là cái gì?" },
        { step: 1, image: img("lion"), top: "Answer", build: [["[be:It’s]", "Đó là"], ["[plain:a lion].", "con sư tử"]], vi: "Đó là con sư tử." },
        { step: 1, image: img("apple"), bad: "It’s a apple.", line: "[be:It’s] [key:an] [plain:apple].", vi: "Trước a, e, i, o, u dùng an." },
        { step: 1, image: img("sofa"), ask: { q: "[ask:What’s] [key:this]?", a: "[be:It’s] [plain:a sofa]." }, vi: "Đây là cái gì?", aVi: "Đó là ghế sô-pha." },
        { step: 2, image: img("dog"), top: "Check", build: [["[be:Is] [key:this]", "Đây có phải là"], ["[plain:a dog]?", "con chó không"]], line: "[who:Yes,] [who:it] [be:is].", vi: "Đúng vậy." },
        { step: 3, image: img("goat"), ask: { q: "[be:Is] [key:this] [plain:a dog]?", a: "[who:No,] [who:it] [be:isn’t]. [be:It’s] [plain:a goat]." }, vi: "Đây là con chó phải không?", aVi: "Không, đó là con dê." },
      ] },
      sounds: { title: "Listen for the first sound", titleVi: "Nghe âm đầu tiên", image: img("sounds"), alt: "A dog on a sofa, two apples and a pen on a table and a toy lion under it",
        list: [["p", "pen", "pen"], ["l", "lion", "lion"], ["d", "dog", "dog"], ["g", "goat", "goat"], ["a", "apple", "apple"], ["s", "sofa", "sofa"]] },
      oops: { wrong: "It’s a apple.", right: "It’s an apple.", tip: "Use an before a, e, i, o, u.", tipVi: "Dùng an trước từ bắt đầu bằng a, e, i, o, u." },
    },
    {
      id: "5", title: "Hana’s classroom", titleVi: "Lớp học của Hana", sub: "Read and understand", subVi: "Đọc hiểu", page: "12", cols: 3, stop: img("class"),
      words: [
        w("a class", "lớp (các bạn)", "class", "I love my class.", "Mình yêu lớp của mình.", { tag: "people" }),
        w("a teacher", "cô giáo, thầy giáo", "teacher", "Our teacher is Ms. Sato.", "Cô giáo của chúng mình là cô Sato.", { tag: "people" }),
        w("girls", "các bạn nữ", "girls", "There are three girls.", "Có ba bạn nữ.", { tag: "people" }),
        w("boys", "các bạn nam", "boys", "There are two boys.", "Có hai bạn nam.", { tag: "people" }),
        w("windows", "cửa sổ", "windows", "There are two windows.", "Có hai cái cửa sổ.", { tag: "room" }),
        w("a door", "cửa ra vào", "door", "The door is brown.", "Cửa ra vào màu nâu.", { tag: "room" }),
      ],
      grammar: { title: "We have … There are …", titleVi: "Chúng mình có … Có …", steps: [
        { title: "We have", titleVi: "Chúng mình có", formula: "We have + a + new + thing", en: "Say what your class has.", vi: "Nói lớp mình có gì.", image: img("cd-player"),
          arrows: [["I have", "We have", "Của cả lớp → dùng We."], ["a CD player", "a new CD player", "new đứng trước tên đồ vật."]],
          examples: [["We have a new CD player.", "Chúng mình có máy phát CD mới."], ["We have a new computer.", "Chúng mình có máy tính mới."]] },
        { title: "There are", titleVi: "Có mấy người, mấy vật", formula: "There are + number + things", en: "Say how many.", vi: "Nói có bao nhiêu.", image: img("girls"),
          arrows: [["girl", "three girls", "Từ hai trở lên thì thêm -s."], ["There is", "There are", "Nhiều → dùng There are."]],
          examples: [["There are three girls.", "Có ba bạn nữ."], ["There are two boys.", "Có hai bạn nam."]] },
        { title: "Big letters and full stops", titleVi: "Viết hoa và dấu chấm", formula: "Big letter + words + full stop", en: "Start big. Names start big too. End with a full stop.", vi: "Đầu câu và tên riêng viết hoa, cuối câu có dấu chấm.", image: img("teacher"),
          arrows: [["we have", "We have", "Chữ đầu câu viết hoa."], ["ms. sato", "Ms. Sato", "Tên riêng viết hoa."], ["a new computer", "a new computer.", "Hết câu thì chấm."]],
          examples: [["Our teacher is Ms. Sato.", "Cô giáo của chúng mình là cô Sato."]] },
      ], slides: [
        { step: 1, image: img("cd-player"), top: "We have", build: [["[who:We] [be:have]", "Chúng mình có"], ["[plain:a new CD player].", "một máy phát CD mới"]], vi: "Chúng mình có máy phát CD mới." },
        { step: 1, image: img("computer"), ask: { q: "[ask:What] [be:do] [who:you] [be:have]?", a: "[who:We] [be:have] [plain:a new computer]." }, vi: "Các bạn có gì?", aVi: "Chúng mình có một máy tính mới." },
        { step: 2, image: img("girls"), top: "How many", build: [["[who:There] [be:are]", "Có"], ["[key:three]", "ba"], ["[plain:girl|key:s].", "bạn nữ"]], vi: "Có ba bạn nữ." },
        { step: 2, image: img("boys"), ask: { q: "[ask:How many] [plain:boys] [be:are] [who:there]?", a: "[who:There] [be:are] [key:two] [plain:boys]." }, vi: "Có mấy bạn nam?", aVi: "Có hai bạn nam." },
        { step: 3, image: img("teacher"), bad: "our teacher is ms. sato", line: "[who:Our teacher] [be:is] [key:Ms. Sato].", vi: "Viết hoa đầu câu, tên riêng và chấm câu." },
        { step: 3, image: img("classroom"), ask: { q: "[ask:Which] [plain:letter] [be:is] [key:big]?", a: "[who:We] [be:have] [plain:a new board]." }, vi: "Chữ nào phải viết hoa?", aVi: "Chữ W đầu câu viết hoa." },
      ] },
      reading: { title: "My classroom", titleVi: "Lớp học của mình", source: "A story for this review.", paras: [
        { image: img("class"), en: "Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.", vi: "Chào bạn! Mình là Hana. Mình học lớp 2A trường Sakura. Lớp mình rộng và sáng." },
        { image: img("girls"), en: "In my group there are three girls and two boys. Our teacher is Ms. Sato.", vi: "Nhóm mình có ba bạn nữ và hai bạn nam. Cô giáo là cô Sato." },
        { image: img("windows"), en: "There are two windows and one door. We have a new computer and a new CD player.", vi: "Có hai cửa sổ và một cửa ra vào. Lớp mình có máy tính mới và máy phát CD mới." },
        { image: img("posters"), en: "Look at our posters! I love our new classroom.", vi: "Nhìn áp phích của lớp mình này! Mình rất thích lớp học mới." },
      ] },
      oops: { wrong: "our teacher is ms. sato", right: "Our teacher is Ms. Sato.", tip: "Big letters for the first word and for names, then a full stop.", tipVi: "Viết hoa chữ đầu câu và tên riêng, cuối câu chấm." },
    },
    {
      id: "6", title: "How many?", titleVi: "Có bao nhiêu?", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "13", cols: 3, stop: img("computers"),
      words: [
        w("computers", "những cái máy tính", "computers", "There are two computers.", "Có hai cái máy tính.", { tag: "tech" }),
        w("pencil cases", "những hộp bút", "pencil-cases", "There are two pencil cases.", "Có hai hộp bút.", { tag: "bag" }),
        w("coat hooks", "những móc treo áo", "coat-hooks", "There are three coat hooks.", "Có ba cái móc treo áo.", { tag: "room" }),
        w("a desk", "bàn học", "desk", "My desk is new.", "Bàn học của mình mới.", { tag: "room" }),
        w("a keyboard", "bàn phím", "keyboard", "There is one keyboard.", "Có một cái bàn phím.", { tag: "tech" }),
        w("a tablet", "máy tính bảng", "tablet", "This is a tablet.", "Đây là máy tính bảng.", { tag: "tech" }),
      ],
      grammar: { title: "How many are there?", titleVi: "Có bao nhiêu?", steps: [
        { title: "Ask how many", titleVi: "Hỏi số lượng", formula: "How many + things + are there?", en: "Ask about the number.", vi: "Hỏi xem có bao nhiêu.", image: img("computers"),
          arrows: [["a computer", "computers", "Sau How many luôn thêm -s."], ["There are", "are there?", "Câu hỏi: đưa are lên trước there."]],
          examples: [["How many computers are there?", "Có mấy cái máy tính?"], ["How many girls are there?", "Có mấy bạn nữ?"]] },
        { title: "Answer: two or more", titleVi: "Trả lời: hai trở lên", formula: "There are + number + things", en: "Say There are and the number.", vi: "Trả lời There are + số + đồ vật.", image: img("coat-hooks"),
          arrows: [["are there?", "There are", "Trả lời bắt đầu bằng There are."], ["coat hook", "three coat hooks", "Thêm số và -s."]],
          examples: [["There are three coat hooks.", "Có ba cái móc treo áo."], ["There are two computers.", "Có hai cái máy tính."]] },
        { title: "Answer: one", titleVi: "Trả lời: chỉ một", formula: "There is + one + thing", en: "Only one? Say There is.", vi: "Chỉ có một thì dùng There is, không thêm -s.", image: img("keyboard"),
          arrows: [["There are", "There is", "Một vật → dùng There is."], ["keyboards", "one keyboard", "Một thì không thêm -s."]],
          examples: [["There is one keyboard.", "Có một cái bàn phím."]] },
      ], slides: [
        { step: 1, image: img("computers"), top: "Ask", build: [["[ask:How many]", "Bao nhiêu"], ["[plain:computer|key:s]", "cái máy tính"], ["[be:are] [who:there]?", "có"]], vi: "Có bao nhiêu cái máy tính?" },
        { step: 2, image: img("computers"), top: "Answer", build: [["[who:There] [be:are]", "Có"], ["[key:two]", "hai"], ["[plain:computer|key:s].", "cái máy tính"]], vi: "Có hai cái máy tính." },
        { step: 2, image: img("windows"), ask: { q: "[ask:How many] [plain:windows] [be:are] [who:there]?", a: "[who:There] [be:are] [key:two] [plain:windows]." }, vi: "Có mấy cái cửa sổ?", aVi: "Có hai cái cửa sổ." },
        { step: 2, image: img("girls"), ask: { q: "[ask:How many] [plain:girls] [be:are] [who:there]?", a: "[who:There] [be:are] [key:three] [plain:girls]." }, vi: "Có mấy bạn nữ?", aVi: "Có ba bạn nữ." },
        { step: 3, image: img("keyboard"), top: "One", build: [["[who:There] [be:is]", "Có"], ["[key:one]", "một"], ["[plain:keyboard].", "cái bàn phím"]], vi: "Có một cái bàn phím." },
        { step: 3, image: img("tablet"), bad: "There are one tablet.", line: "[who:There] [be:is] [key:one] [plain:tablet].", vi: "Một vật thì dùng There is." },
      ] },
      builder: {
        how: "Pick something and count it. Say the question, then the answer.", howVi: "Chọn một thứ rồi đếm. Nói câu hỏi, sau đó nói câu trả lời.",
        pickers: [{ label: "Count", labelVi: "Đếm", options: COUNTS.map(([name, pic]) => ({ label: name, image: img(pic) })) }],
        rows: COUNTS.map(([name, pic, num, viName, viNum, count], i) => ({
          pick: [i], count, image: img(pic),
          q: `[ask:How many] [plain:${name}] [be:are] [who:there]?`, qVi: `Có bao nhiêu ${viName}?`,
          a: `[who:There] [be:are] [key:${num}] [plain:${name}].`, aVi: `Có ${viNum} ${viName}.`,
        })),
        legend: [["ask", "how many"], ["who", "there"], ["be", "are"], ["key", "number"], ["plain", "the things"]],
      },
      writing: { title: "Write about your classroom", titleVi: "Viết về lớp học của em", how: "Choose a word for each line, then read your writing aloud.", howVi: "Chọn từ cho mỗi dòng rồi đọc to bài viết của em.",
        lines: [
          { en: "My classroom is ___.", vi: "Lớp học của em …", options: ["big", "small", "new", "bright"] },
          { en: "There are ___ windows.", vi: "Có … cửa sổ.", options: ["two", "three", "four", "six"] },
          { en: "We have a new ___.", vi: "Lớp em có … mới.", options: ["computer", "board", "cabinet", "CD player"] },
          { en: "There are ___ on the wall.", vi: "Trên tường có …", options: ["posters", "pictures", "coat hooks"] },
          { en: "I love my ___!", vi: "Em yêu … của em!", options: ["classroom", "class", "teacher", "desk"] },
        ] },
      oops: { wrong: "How many girl are there?", right: "How many girls are there?", tip: "After How many, add -s.", tipVi: "Sau How many, danh từ thêm -s." },
    },
    {
      id: "7", title: "Finding things", titleVi: "Tìm đồ bị mất", sub: "Fluency Time!", subVi: "Luyện nói: giúp bạn tìm đồ", page: "14–15", cols: 3, stop: img("bedroom"),
      words: [
        w("a teddy bear", "gấu bông", "teddy", "Where is my teddy bear?", "Gấu bông của mình đâu rồi?", { tag: "bag" }),
        w("a book", "quyển sách", "book", "I can’t find my book.", "Mình không tìm thấy sách.", { tag: "bag" }),
        w("a bed", "cái giường", "bed", "Look under your bed.", "Tìm dưới gầm giường xem.", { tag: "place" }),
        w("a shelf", "cái kệ", "shelf", "The teddy bear is on the shelf.", "Gấu bông ở trên kệ.", { tag: "place" }),
        w("I can’t find it.", "Mình không tìm thấy.", "girl-case", "I can’t find my pencil case.", "Mình không tìm thấy hộp bút.", { tag: "talk", say: "I can’t find it." }),
        w("Here it is!", "Đây rồi!", "bedroom", "Here it is. It’s under your bed.", "Đây rồi. Nó ở dưới gầm giường.", { tag: "talk", scene: true }),
      ],
      grammar: { kind: "talk", title: "Helping a friend find things", titleVi: "Giúp bạn tìm đồ", steps: [
        { title: "Say what is lost", titleVi: "Nói đồ bị mất", formula: "I can’t find + my + thing", en: "Tell your friend what you lost.", vi: "Nói cho bạn biết em đang tìm gì.", image: img("teddy"),
          examples: [["I can’t find my teddy bear.", "Mình không tìm thấy gấu bông."], ["What now?", "Giờ làm gì đây?"]] },
        { title: "Say where to look", titleVi: "Chỉ chỗ tìm", formula: "Look + under / in / on + your + place", en: "under, in, on tell the place.", vi: "under: dưới, in: trong, on: trên.", image: img("bed"),
          examples: [["Look under your bed.", "Tìm dưới gầm giường xem."], ["Look in the cabinet.", "Tìm trong tủ xem."]] },
        { title: "Found it?", titleVi: "Tìm thấy chưa?", formula: "It isn’t there. / Here it is.", en: "Not there? Or found it!", vi: "Không có ở đó, hoặc tìm thấy rồi.", image: img("bedroom"),
          examples: [["It isn’t there.", "Nó không có ở đó."], ["Here it is. Thanks!", "Đây rồi. Cảm ơn nhé!"]] },
      ], slides: [
        { step: 1, image: img("teddy"), top: "Lost", build: [["[who:I] [be:can’t]", "Mình không thể"], ["[key:find]", "tìm thấy"], ["[plain:my teddy bear].", "gấu bông của mình"]], vi: "Mình không tìm thấy gấu bông." },
        { step: 2, image: img("bed"), top: "Under", build: [["[key:Look]", "Tìm"], ["[key:under]", "dưới"], ["[plain:your bed].", "giường của bạn"]], vi: "Tìm dưới gầm giường xem." },
        { step: 2, image: img("cabinet"), ask: { q: "[ask:Where] [be:can] [who:I] [key:look]?", a: "[key:Look] [key:in] [plain:the cabinet]." }, vi: "Mình tìm ở đâu đây?", aVi: "Tìm trong tủ xem." },
        { step: 3, image: img("bedroom"), top: "Not there", line: "[who:It] [be:isn’t] [plain:there].", vi: "Nó không có ở đó." },
        { step: 3, image: img("bedroom"), top: "Found!", build: [["[key:Here]", "Đây"], ["[who:it] [be:is].", "nó rồi"]], vi: "Đây rồi!" },
        { step: 3, image: img("girl-case"), ask: { q: "[ask:Where] [be:is] [who:your pencil case]?", a: "[who:It’s] [key:under] [plain:my bed]." }, vi: "Hộp bút của bạn đâu?", aVi: "Nó ở dưới giường của mình." },
      ] },
      builder: {
        how: "Pick the lost thing and a place. Then act it out with a friend.", howVi: "Chọn đồ bị mất và chỗ tìm. Rồi đóng vai với bạn.",
        pickers: [
          { label: "I lost my…", labelVi: "Mình làm mất…", options: LOST.map(([name, pic]) => ({ label: name, image: img(pic) })) },
          { label: "Look…", labelVi: "Tìm ở…", options: PLACES.map(([place, pic]) => ({ label: place, image: img(pic) })) },
        ],
        rows: lostRows,
        legend: [["who", "I"], ["be", "can’t"], ["key", "find, look, under"], ["plain", "my thing, the place"]],
      },
      story: { title: "Where’s my pencil case?", titleVi: "Hộp bút của mình đâu?", right: ["Ken"], panels: [
        { image: img("girl-case"), alt: "Hana looking for her pencil case", lines: [["Hana", "Oh no! I can’t find my pencil case. What now?", "Ôi! Mình không tìm thấy hộp bút. Giờ sao đây?"], ["Ken", "Look under your pillow.", "Tìm dưới gối xem."]] },
        { image: img("bed"), alt: "A bed with a pillow", lines: [["Hana", "It isn’t there.", "Không có ở đó."], ["Ken", "Look under your bed.", "Tìm dưới gầm giường xem."]] },
        { image: img("bedroom"), alt: "A bedroom with the pencil case under the bed, a teddy bear on it and a book on the shelf", lines: [["Hana", "Here it is! It’s under my bed. Thanks!", "Đây rồi! Nó ở dưới giường mình. Cảm ơn nhé!"], ["Ken", "You’re welcome.", "Không có gì."]] },
      ] },
      oops: { wrong: "I can’t found my book.", right: "I can’t find my book.", tip: "After can’t, use find.", tipVi: "Sau can’t dùng find." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const counters = {};
  const add = (lesson, o) => { counters[lesson] = (counters[lesson] || 0) + 1; Q.push(Object.assign({ id: `${lesson === "mix" ? "mx" : `l${lesson}`}-${String(counters[lesson]).padStart(2, "0")}`, lesson }, o)); };
  const pic = (o) => (o.image ? Object.assign({}, o, { image: img(o.image) }) : o);
  const mc = (lesson, prompt, options, extra = {}) => add(lesson, pic(Object.assign({ mode: "mc", prompt, answer: options[0], options }, extra)));
  const tf = (lesson, prompt, answer, extra = {}) => add(lesson, pic(Object.assign({ mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False" }, extra)));
  const blank = (lesson, prompt, answer, accept, extra = {}) => add(lesson, pic(Object.assign({ mode: "blank", prompt, answer, accept: [answer, ...accept] }, extra)));
  const scramble = (lesson, answer, extra = {}) => add(lesson, pic(Object.assign({ mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" ") }, extra)));

  mc("1", "What’s this?", ["a computer","a board","a table"], {"image":"computer","hint":"It has a screen and a keyboard."});
  mc("1", "What is the coat on?", ["a coat hook","a table","a board"], {"image":"coat-hook","hint":"Look at the top of the picture."});
  mc("1", "What’s this?", ["a pencil case","a computer","a coat hook"], {"image":"pencil-case","hint":"Pencils live inside."});
  mc("1", "What’s this?", ["a board","a table","a computer"], {"image":"board","hint":"The teacher writes on it."});
  mc("1", "The teacher writes on the new ___.", ["board","pencil case","coat hook"], {"hint":"It is big and on the wall."});
  mc("1", "We learn in our new ___.", ["classroom","pencil case","coat hook"], {"hint":"It has tables, chairs and a board."});
  mc("1", "They’re new ___.", ["tables","table","a table"], {"image":"tables","hint":"Two of them: add -s."});
  tf("1", "This is a classroom.", true, {"image":"classroom","hint":"Desks, chairs and a board."});
  tf("1", "This is a computer.", false, {"image":"board","hint":"Look at the picture again."});
  mc("1", "What is big?", ["the classroom","the computer","the board"], {"passage":"Ms. Sato: Good morning! This is our new classroom. Ken: Wow! It’s big!","hint":"Read what Ken says."});
  blank("1", "I have a new pencil ___.", "case", [], {"image":"pencil-case","hint":"A pencil ___ holds pencils."});
  blank("1", "This is our new class___.", "room", ["classroom"], {"image":"classroom","hint":"class + ___"});
  scramble("1", "This is our new classroom.", {"image":"classroom","hint":"Start with This."});
  mc("1", "Who has a new pencil case?", ["Hana","Ken","Ms. Sato"], {"passage":"Ms. Sato: Where is your new pencil case, Hana? Hana: It’s here! I love our new things.","hint":"Who says “It’s here!”?"});
  mc("1", "___ new coat hooks.", ["They’re","It’s","This is"], {"image":"coat-hooks","hint":"How many hooks can you see?"});

  mc("2", "One computer, near you. What do you say?", ["This is a computer.","That is a computer.","These are computers."], {"image":"near-computer","hint":"Near and one: This."});
  mc("2", "One board, far away. What do you say?", ["That is a board.","This is a board.","Those are boards."], {"image":"far-board","hint":"Far and one: That."});
  mc("2", "The girl is next to the tables. What does she say?", ["These are tables.","This is a table.","Those are tables."], {"image":"near-tables","hint":"Near, and more than one."});
  mc("2", "Look at the boy. What does he say?", ["Those are coat hooks.","These are coat hooks.","That is a coat hook."], {"image":"far-hooks","hint":"Far, and more than one."});
  mc("2", "___ are new tables.", ["These","This","That"], {"image":"tables","hint":"Look: are and tables."});
  mc("2", "___ is a new poster.", ["This","These","Those"], {"image":"poster","hint":"is and one thing."});
  mc("2", "These ___ pencil cases.", ["are","is","a"], {"image":"pencil-cases","hint":"These goes with are."});
  mc("2", "What are those?", ["Those are tables.","That is a table.","These are tables."], {"image":"far-tables","hint":"The boy is far from the tables."});
  mc("2", "Look at the tables over there. ___ are new.", ["Those","These","That"], {"image":"far-tables","hint":"Far, and more than one."});
  tf("2", "The coat hooks are near the boy.", false, {"image":"far-hooks","hint":"Look where he is pointing."});
  mc("2", "What’s ___? It’s a computer.", ["this","these","those"], {"image":"near-computer","hint":"One computer, and it is near."});
  blank("2", "That ___ a board.", "is", [], {"image":"far-board","hint":"One thing."});
  blank("2", "These ___ tables.", "are", [], {"image":"tables","hint":"More than one thing."});
  scramble("2", "Those are new coat hooks.", {"image":"far-hooks","hint":"Start with Those."});
  scramble("2", "That is a new board.", {"image":"far-board","hint":"Start with That."});

  mc("3", "What’s this?", ["a poster","a cabinet","a CD player"], {"image":"poster","hint":"Paper with a picture, on the wall."});
  mc("3", "What’s this?", ["drawers","a cabinet","a table"], {"image":"drawers","hint":"You pull them open."});
  mc("3", "What’s this?", ["a CD player","a computer","a cabinet"], {"image":"cd-player","hint":"It plays music."});
  mc("3", "What’s this?", ["a cabinet","drawers","a table"], {"image":"cabinet","hint":"It has two doors."});
  mc("3", "What’s this?", ["a picture","a board","a CD player"], {"image":"picture","hint":"It is in a frame."});
  mc("3", "Which one is right?", ["A poster and a picture.","A poster and picture.","A posters and a picture."], {"hint":"Say a before each single thing."});
  mc("3", "What’s in the classroom?", ["A cabinet and a CD player.","A computer and a sofa.","A board and a door."], {"image":"wall","hint":"Find both things in the picture."});
  tf("3", "The CD player is on the cabinet.", true, {"image":"wall","hint":"Find the CD player first."});
  tf("3", "This is a cabinet.", false, {"image":"drawers","hint":"Count the drawers."});
  blank("3", "There are ___ on the wall. (poster)", "posters", [], {"image":"posters","hint":"More than one: add -s."});
  blank("3", "What’s in the classroom? A cabinet ___ a CD player.", "and", [], {"image":"wall","hint":"Join the two things."});
  scramble("3", "What’s in the classroom?", {"image":"wall","hint":"Start with What’s."});
  scramble("3", "We have a new CD player.", {"image":"cd-player","hint":"Start with We."});
  mc("3", "What is by the door?", ["drawers and a cabinet","a poster and a picture","a table and a board"], {"passage":"Drawers and a cabinet by the door, a CD player and so much more!","hint":"Read the first line."});

  mc("4", "What’s this?", ["It’s a lion.","It’s a goat.","It’s a dog."], {"image":"lion","hint":"It has a big mane."});
  mc("4", "What’s this?", ["It’s an apple.","It’s a apple.","It’s a sofa."], {"image":"apple","hint":"apple starts with a: use an."});
  mc("4", "Which word starts with the same sound as “goat”?", ["girl","dog","lion"], {"image":"goat","hint":"Say goat. Then say each word."});
  mc("4", "Which word starts with the same sound as “pen”?", ["poster","lion","sofa"], {"image":"pen","hint":"p, p, pen"});
  mc("4", "“Lion” starts with ___.", ["l","n","i"], {"image":"lion","hint":"Say it slowly: lion."});
  mc("4", "“Sofa” starts with ___.", ["s","f","a"], {"image":"sofa","hint":"Say it slowly: sofa."});
  mc("4", "Is this a dog?", ["Yes, it is.","No, it isn’t.","Yes, it isn’t."], {"image":"dog","hint":"Look at the picture."});
  mc("4", "Is this a dog?", ["No, it isn’t. It’s a goat.","Yes, it is.","No, it is."], {"image":"goat","hint":"This animal has horns."});
  tf("4", "“Dog” and “goat” start with the same sound.", false, {"hint":"Say both words. Listen to the first sound."});
  tf("4", "The dog is on the sofa.", true, {"image":"sounds","hint":"Look on the left."});
  blank("4", "What’s this? It’s a ___.", "pen", [], {"image":"pen","hint":"You write with it. It starts with p."});
  blank("4", "Is this a lion? Yes, it ___.", "is", [], {"image":"lion","hint":"Yes, it ___."});
  scramble("4", "Is this a goat?", {"image":"goat","hint":"Start with Is."});
  blank("4", "What’s this? It’s ___ apple.", "an", [], {"image":"apple","hint":"apple starts with a."});

  mc("5", "What is the name of Hana’s school?", ["Sakura School","Class 2A","Hana"], {"passage":"Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.","hint":"Look for the word School."});
  mc("5", "What class is Hana in?", ["Class 2A","Class 2B","Class 1A"], {"passage":"Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.","hint":"Look for the word Class."});
  mc("5", "How many girls are in Hana’s group?", ["three","two","five"], {"passage":"In my group there are three girls and two boys. Our teacher is Ms. Sato.","hint":"Find the word girls."});
  mc("5", "Who is Hana’s teacher?", ["Ms. Sato","Mr. Sato","Ms. Hana"], {"passage":"In my group there are three girls and two boys. Our teacher is Ms. Sato.","hint":"Find the word teacher."});
  mc("5", "How many doors are there in Hana’s classroom?", ["one","two","three"], {"passage":"There are two windows and one door. We have a new computer and a new CD player.","hint":"Find the word door."});
  mc("5", "Which word needs a big letter? “My friend is hana.”", ["hana","friend","is"], {"hint":"Names start with a big letter."});
  mc("5", "What new things does Hana’s class have?", ["a computer and a CD player","a board and a cabinet","a door and two windows"], {"passage":"There are two windows and one door. We have a new computer and a new CD player.","hint":"Find the word new."});
  tf("5", "Hana’s classroom is small.", false, {"passage":"Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.","hint":"Read the last sentence."});
  tf("5", "There are three boys in Hana’s group.", false, {"passage":"In my group there are three girls and two boys. Our teacher is Ms. Sato.","hint":"Find the word boys."});
  mc("5", "What goes at the end? “Our classroom is big”", ["a full stop ( . )","a question mark ( ? )","a comma ( , )"], {"hint":"It tells you something. It does not ask."});
  blank("5", "We ___ a new computer.", "have", [], {"image":"computer","hint":"I have, you have, we …"});
  blank("5", "There ___ three girls.", "are", [], {"image":"girls","hint":"Three is more than one."});
  scramble("5", "Our classroom is big.", {"image":"classroom","hint":"Start with Our."});
  mc("5", "What does Hana want you to look at?", ["the posters","the computer","the windows"], {"passage":"Look at our posters! I love our new classroom.","hint":"Read the first sentence."});
  mc("5", "How many children are in Hana’s group?", ["five","three","two"], {"passage":"In my group there are three girls and two boys. Our teacher is Ms. Sato.","hint":"Add the girls and the boys."});

  mc("6", "How many computers are there?", ["There are two computers.","There are three computers.","There is one computer."], {"image":"computers","hint":"Count the screens."});
  mc("6", "How many coat hooks are there?", ["There are three coat hooks.","There are two coat hooks.","There is a coat hook."], {"image":"coat-hooks","hint":"Count the hooks."});
  mc("6", "Which question matches? “There are two windows.”", ["How many windows are there?","What’s this?","Where are the windows?"], {"image":"windows","hint":"The answer is a number."});
  mc("6", "How many ___ are there?", ["windows","window","a window"], {"image":"windows","hint":"After How many: add -s."});
  mc("6", "___ is one keyboard.", ["There","These","They"], {"image":"keyboard","hint":"There is / There are."});
  mc("6", "What’s this?", ["a tablet","a keyboard","a desk"], {"image":"tablet","hint":"It is flat with a screen."});
  mc("6", "What’s this?", ["a keyboard","a tablet","a computer"], {"image":"keyboard","hint":"You type on it."});
  tf("6", "There are two doors in the classroom.", false, {"image":"class","hint":"Look on the right."});
  tf("6", "There are two tables in this picture.", true, {"image":"tables","hint":"Count them."});
  blank("6", "How many girls ___ there?", "are", [], {"image":"girls","hint":"How many … are there?"});
  blank("6", "There are ___ computers.", "two", ["2"], {"image":"computers","hint":"Count them. Write the word."});
  blank("6", "There ___ one tablet.", "is", [], {"image":"tablet","hint":"Only one."});
  scramble("6", "How many windows are there?", {"image":"windows","hint":"Start with How."});
  scramble("6", "There are two windows.", {"image":"windows","hint":"Start with There."});

  mc("7", "You lost your pencil case. What do you say?", ["I can’t find my pencil case.","Here is my pencil case.","This is my pencil case."], {"image":"pencil-case","hint":"Say what you lost."});
  mc("7", "Where is the pencil case?", ["under the bed","on the shelf","in the cabinet"], {"image":"bedroom","hint":"Look at the bottom of the picture."});
  mc("7", "Where is the book?", ["on the shelf","under the bed","on the bed"], {"image":"bedroom","hint":"Look at the top of the picture."});
  mc("7", "Where is the teddy bear?", ["on the bed","in the cabinet","on the shelf"], {"image":"bedroom","hint":"Look at the pink blanket."});
  mc("7", "What can’t Hana find?", ["her pencil case","her book","her teddy bear"], {"passage":"Hana: Oh no! I can’t find my pencil case. What now? Ken: Look under your pillow.","hint":"Read what Hana says first."});
  mc("7", "Your friend finds it. What does your friend say?", ["Here it is.","I can’t find it.","It isn’t there."], {"hint":"You found it!"});
  mc("7", "The lion is ___ the table.", ["under","on","in"], {"image":"sounds","hint":"Look below the apples."});
  tf("7", "The teddy bear is on the shelf.", true, {"image":"shelf","hint":"Look next to the car."});
  tf("7", "The pencil case is under Hana’s pillow.", false, {"passage":"Ken: Look under your pillow. Hana: It isn’t there. Ken: Look under your bed. Hana: Here it is! It’s under my bed.","hint":"Read what Hana says after “Look under your bed.”"});
  blank("7", "I can’t ___ my teddy bear.", "find", [], {"image":"teddy","hint":"tìm thấy"});
  blank("7", "It ___ there. (is not)", "isn’t", ["isn't","is not"], {"hint":"Short for is not."});
  blank("7", "Here it ___.", "is", [], {"image":"bedroom","hint":"Here it ___!"});
  scramble("7", "Look under your bed.", {"image":"bed","hint":"Start with Look."});
  scramble("7", "I can’t find my pencil case.", {"image":"pencil-case","hint":"Start with I."});
  mc("7", "Hana says “Thanks!” What does Ken say?", ["You’re welcome.","Here it is.","It isn’t there."], {"passage":"Hana: Here it is! It’s under my bed. Thanks! Ken: You’re welcome.","hint":"Read the last line."});

  mc("mix", "Which one goes in your school bag?", ["a pencil case","a board","a sofa"], {"hint":"It is small. Pencils go inside."});
  mc("mix", "___ are my new books.", ["These","This","That"], {"hint":"books: more than one, near."});
  mc("mix", "What’s this? ___ a CD player.", ["It’s","They’re","Those are"], {"image":"cd-player","hint":"One thing."});
  mc("mix", "Which sentence is right?", ["That is a cabinet.","That are a cabinet.","Those is a cabinet."], {"image":"cabinet","hint":"That + is."});
  tf("mix", "Ken’s coat is on the table.", false, {"passage":"My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!","hint":"Find the word coat."});
  mc("mix", "What can’t Ken find?", ["his pencil case","his coat","his CD player"], {"passage":"My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!","hint":"Read the last sentence."});
  blank("mix", "___ this a goat? Yes, it is.", "Is", ["is"], {"image":"goat","hint":"A question starts with…"});
  scramble("mix", "These are my new pencil cases.", {"image":"pencil-cases","hint":"Start with These."});
  mc("mix", "How many computers are there in Ken’s classroom?", ["two","one","three"], {"passage":"My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!","hint":"Find the word computers."});

  /* ---------- the big review: pack the school bag ---------- */
  const collectIds = [["1", 4], ["1", 2], ["1", 5], ["1", 1], ["1", 3], ["3", 0], ["3", 1], ["3", 2], ["3", 3], ["3", 4], ["4", 0], ["7", 1]];
  const lessonOf = (id) => lessons.find((x) => x.id === id);
  const colors = { deep: "#4144a8", accent1: "#f4a9c0", accent2: "#44703a", accent3: "#f3c04c", accent4: "#3a5690", paper: "#fbf7f3", ink: "#2b2230" };
  const sumLine = (lesson, lessonVi, cue, cueVi, reply, replyVi, key, keyVi) => ({ lesson, lessonVi, cue, cueVi, reply, replyVi, key, keyVi });

  window.PEA_UNIT = {
    meta: { id: "ff2-unit1-sakura-classroom", title: "Sakura Classroom", titleWords: ["Sakura", "Classroom"], course: "Family and Friends 2 · Unit 1", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a hanami morning at a Japanese primary school in ink and watercolour: a new year starts, petals drift past the windows, and every desk and board is brand new",
      navigation: "a genkan shoe rack of picture lockers, one for each lesson; finished lockers get a red flower stamp, and the school bag and games are lockers too",
      signature: "a near-and-far classroom floor: this and these stand big at the front, that and those small at the back; words hang as paper slips from a blossom branch and grammar is chalked on the board",
      fonts: ["Charm", "Mali", "Andika"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["cherry blossoms", "paper word slips", "wooden lockers", "red flower seals", "a chalkboard"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A bright classroom with cherry-blossom branches at the window, a board, a computer, tables and coat hooks, with Hana and Ken smiling",
      line: "Our classroom has new things. Can you find them all?", lineVi: "Lớp mình có đồ mới. Em tìm được hết không?", start: "Open the door", focus: "50% 55%" },
    guide: { name: "Hana", image: img("girl-case"), alt: "Hana holding her new pencil case",
      hello: "Hi, I’m Hana! Help me pack my school bag with the new things.", helloVi: "Chào, mình là Hana! Giúp mình xếp đồ mới vào cặp nhé." },
    lessons,
    final: {
      intro: "Hana’s school bag is empty. Answer a question to find each new thing and pack it.",
      introVi: "Cặp của Hana đang trống. Trả lời đúng để tìm từng món đồ và xếp vào cặp.",
      summary: [
        sumLine("New things at school", "Đồ mới ở trường", "What’s this?", "Đây là gì?", "It’s a new computer.", "Đó là máy tính mới.", "a + one thing · -s for more", "a + một vật · thêm -s khi nhiều"),
        sumLine("This, that, these, those", "Đây, kia", "What are those?", "Kia là gì?", "Those are coat hooks.", "Kia là những móc treo áo.", "near: this, these · far: that, those", "gần: this, these · xa: that, those"),
        sumLine("What’s in the classroom?", "Trong lớp có gì?", "What’s in the classroom?", "Trong lớp có gì?", "Posters and pictures.", "Áp phích và tranh.", "thing and thing", "nối bằng and"),
        sumLine("Alphabet sounds", "Âm chữ cái", "Is this a lion?", "Đây là sư tử à?", "Yes, it is.", "Đúng vậy.", "an before a, e, i, o, u", "dùng an trước a, e, i, o, u"),
        sumLine("Hana’s classroom", "Lớp của Hana", "What do you have?", "Các bạn có gì?", "We have a new CD player.", "Chúng mình có máy CD mới.", "Big letters and full stops", "Viết hoa và chấm câu"),
        sumLine("How many?", "Có bao nhiêu?", "How many girls are there?", "Có mấy bạn nữ?", "There are three girls.", "Có ba bạn nữ.", "There is one · There are two", "Một: There is · nhiều: There are"),
        sumLine("Finding things", "Tìm đồ", "I can’t find my book.", "Mình không thấy sách.", "Look on the shelf.", "Tìm trên kệ xem.", "under · in · on", "dưới · trong · trên"),
      ],
      stories: [lessonOf("1").story, lessonOf("7").story].map((s) => ({ title: s.title, titleVi: s.titleVi, right: s.right, lines: s.panels.flatMap((p) => p.lines) })),
      stop: img("hero"),
    },
    collect: {
      lock: "bag",
      items: collectIds.map(([l, i]) => { const x = lessonOf(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} things in the bag", boardVi: "Đã xếp {n}/{total} món vào cặp",
      got: "You packed {word}!", gotVi: "Đã xếp {vi} vào cặp!",
      all: "The bag is full. Ready for school!", allVi: "Cặp đầy rồi. Sẵn sàng đi học!",
      some: "Keep going: more things to find.", someVi: "Tiếp tục nào: còn đồ chưa tìm thấy.",
      again: "Empty the bag and play again", againVi: "Lấy đồ ra và chơi lại",
      how: "Answer the question. A right answer packs the next thing.",
      finish: "Everything new is packed!", cheerAll: "Super packer!", cheerSome: "Nice finding!",
    },
    questions: Q,
  };
})();
