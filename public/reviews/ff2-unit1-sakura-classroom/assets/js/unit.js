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
  const pic = (o) => (o.image ? Object.assign({}, o, { image: img(o.image) }) : o);

  /* ---------- the big review: pack the school bag ---------- */
  const collectIds = [["1", 4], ["1", 2], ["1", 5], ["1", 1], ["1", 3], ["3", 0], ["3", 1], ["3", 2], ["3", 3], ["3", 4], ["4", 0], ["7", 1]];
  const lessonOf = (id) => lessons.find((x) => x.id === id);
  const colors = { deep: "#4144a8", accent1: "#f4a9c0", accent2: "#44703a", accent3: "#f3c04c", accent4: "#3a5690", paper: "#fbf7f3", ink: "#2b2230" };
  const sumLine = (lesson, lessonVi, cue, cueVi, reply, replyVi, key, keyVi) => ({ lesson, lessonVi, cue, cueVi, reply, replyVi, key, keyVi });

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a computer", options: ["a computer", "a board", "a table"], image: "assets/img/computer.webp", hint: "It has a screen and a keyboard." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is the coat on?", answer: "a coat hook", options: ["a coat hook", "a table", "a board"], image: "assets/img/coat-hook.webp", hint: "Look at the top of the picture." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a pencil case", options: ["a pencil case", "a computer", "a coat hook"], image: "assets/img/pencil-case.webp", hint: "Pencils live inside." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a board", options: ["a board", "a table", "a computer"], image: "assets/img/board.webp", hint: "The teacher writes on it." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "The teacher writes on the new ___.", answer: "board", options: ["board", "pencil case", "coat hook"], hint: "It is big and on the wall." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "We learn in our new ___.", answer: "classroom", options: ["classroom", "pencil case", "coat hook"], hint: "It has tables, chairs and a board." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "They’re new ___.", answer: "tables", options: ["tables", "table", "a table"], image: "assets/img/tables.webp", hint: "Two of them: add -s." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: This is a classroom.", answer: "True", image: "assets/img/classroom.webp", hint: "Desks, chairs and a board." },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: This is a computer.", answer: "False", image: "assets/img/board.webp", hint: "Look at the picture again." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What is big?", passage: "Ms. Sato: Good morning! This is our new classroom. Ken: Wow! It’s big!", answer: "the classroom", options: ["the classroom", "the computer", "the board"], hint: "Read what Ken says." },
    { id: "l1-11", lesson: "1", mode: "blank", prompt: "I have a new pencil ___.", answer: "case", accept: ["case"], image: "assets/img/pencil-case.webp", hint: "A pencil ___ holds pencils." },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "This is our new class___.", answer: "room", accept: ["room", "classroom"], image: "assets/img/classroom.webp", hint: "class + ___" },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "This is our new classroom.", words: ["This", "is", "our", "new", "classroom."], image: "assets/img/classroom.webp", hint: "Start with This." },
    { id: "l1-14", lesson: "1", mode: "mc", prompt: "Who has a new pencil case?", passage: "Ms. Sato: Where is your new pencil case, Hana? Hana: It’s here! I love our new things.", answer: "Hana", options: ["Hana", "Ken", "Ms. Sato"], hint: "Who says “It’s here!”?" },
    { id: "l1-15", lesson: "1", mode: "mc", prompt: "___ new coat hooks.", answer: "They’re", options: ["They’re", "It’s", "This is"], image: "assets/img/coat-hooks.webp", hint: "How many hooks can you see?" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "One computer, near you. What do you say?", answer: "This is a computer.", options: ["This is a computer.", "That is a computer.", "These are computers."], image: "assets/img/near-computer.webp", hint: "Near and one: This." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "One board, far away. What do you say?", answer: "That is a board.", options: ["That is a board.", "This is a board.", "Those are boards."], image: "assets/img/far-board.webp", hint: "Far and one: That." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "The girl is next to the tables. What does she say?", answer: "These are tables.", options: ["These are tables.", "This is a table.", "Those are tables."], image: "assets/img/near-tables.webp", hint: "Near, and more than one." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Look at the boy. What does he say?", answer: "Those are coat hooks.", options: ["Those are coat hooks.", "These are coat hooks.", "That is a coat hook."], image: "assets/img/far-hooks.webp", hint: "Far, and more than one." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "___ are new tables.", answer: "These", options: ["These", "This", "That"], image: "assets/img/tables.webp", hint: "Look: are and tables." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "___ is a new poster.", answer: "This", options: ["This", "These", "Those"], image: "assets/img/poster.webp", hint: "is and one thing." },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "These ___ pencil cases.", answer: "are", options: ["are", "is", "a"], image: "assets/img/pencil-cases.webp", hint: "These goes with are." },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "What are those?", answer: "Those are tables.", options: ["Those are tables.", "That is a table.", "These are tables."], image: "assets/img/far-tables.webp", hint: "The boy is far from the tables." },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Look at the tables over there. ___ are new.", answer: "Those", options: ["Those", "These", "That"], image: "assets/img/far-tables.webp", hint: "Far, and more than one." },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: The coat hooks are near the boy.", answer: "False", image: "assets/img/far-hooks.webp", hint: "Look where he is pointing." },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "What’s ___? It’s a computer.", answer: "this", options: ["this", "these", "those"], image: "assets/img/near-computer.webp", hint: "One computer, and it is near." },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "That ___ a board.", answer: "is", accept: ["is"], image: "assets/img/far-board.webp", hint: "One thing." },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "These ___ tables.", answer: "are", accept: ["are"], image: "assets/img/tables.webp", hint: "More than one thing." },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Those are new coat hooks.", words: ["Those", "are", "new", "coat", "hooks."], image: "assets/img/far-hooks.webp", hint: "Start with Those." },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "That is a new board.", words: ["That", "is", "a", "new", "board."], image: "assets/img/far-board.webp", hint: "Start with That." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a poster", options: ["a poster", "a cabinet", "a CD player"], image: "assets/img/poster.webp", hint: "Paper with a picture, on the wall." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "drawers", options: ["drawers", "a cabinet", "a table"], image: "assets/img/drawers.webp", hint: "You pull them open." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a CD player", options: ["a CD player", "a computer", "a cabinet"], image: "assets/img/cd-player.webp", hint: "It plays music." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a cabinet", options: ["a cabinet", "drawers", "a table"], image: "assets/img/cabinet.webp", hint: "It has two doors." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a picture", options: ["a picture", "a board", "a CD player"], image: "assets/img/picture.webp", hint: "It is in a frame." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "A poster and a picture.", options: ["A poster and a picture.", "A poster and picture.", "A posters and a picture."], hint: "Say a before each single thing." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "What’s in the classroom?", answer: "A cabinet and a CD player.", options: ["A cabinet and a CD player.", "A computer and a sofa.", "A board and a door."], image: "assets/img/wall.webp", hint: "Find both things in the picture." },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: The CD player is on the cabinet.", answer: "True", image: "assets/img/wall.webp", hint: "Find the CD player first." },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: This is a cabinet.", answer: "False", image: "assets/img/drawers.webp", hint: "Count the drawers." },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "There are ___ on the wall. (poster)", answer: "posters", accept: ["posters"], image: "assets/img/posters.webp", hint: "More than one: add -s." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "What’s in the classroom? A cabinet ___ a CD player.", answer: "and", accept: ["and"], image: "assets/img/wall.webp", hint: "Join the two things." },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What’s in the classroom?", words: ["What’s", "in", "the", "classroom?"], image: "assets/img/wall.webp", hint: "Start with What’s." },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We have a new CD player.", words: ["We", "have", "a", "new", "CD", "player."], image: "assets/img/cd-player.webp", hint: "Start with We." },
    { id: "l3-14", lesson: "3", mode: "mc", prompt: "What is by the door?", passage: "Drawers and a cabinet by the door, a CD player and so much more!", answer: "drawers and a cabinet", options: ["drawers and a cabinet", "a poster and a picture", "a table and a board"], hint: "Read the first line." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "It’s a lion.", options: ["It’s a lion.", "It’s a goat.", "It’s a dog."], image: "assets/img/lion.webp", hint: "It has a big mane." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "It’s an apple.", options: ["It’s an apple.", "It’s a apple.", "It’s a sofa."], image: "assets/img/apple.webp", hint: "apple starts with a: use an." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word starts with the same sound as “goat”?", answer: "girl", options: ["girl", "dog", "lion"], image: "assets/img/goat.webp", hint: "Say goat. Then say each word." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word starts with the same sound as “pen”?", answer: "poster", options: ["poster", "lion", "sofa"], image: "assets/img/pen.webp", hint: "p, p, pen" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "“Lion” starts with ___.", answer: "l", options: ["l", "n", "i"], image: "assets/img/lion.webp", hint: "Say it slowly: lion." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "“Sofa” starts with ___.", answer: "s", options: ["s", "f", "a"], image: "assets/img/sofa.webp", hint: "Say it slowly: sofa." },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Is this a dog?", answer: "Yes, it is.", options: ["Yes, it is.", "No, it isn’t.", "Yes, it isn’t."], image: "assets/img/dog.webp", hint: "Look at the picture." },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Is this a dog?", answer: "No, it isn’t. It’s a goat.", options: ["No, it isn’t. It’s a goat.", "Yes, it is.", "No, it is."], image: "assets/img/goat.webp", hint: "This animal has horns." },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: “Dog” and “goat” start with the same sound.", answer: "False", hint: "Say both words. Listen to the first sound." },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: The dog is on the sofa.", answer: "True", image: "assets/img/sounds.webp", hint: "Look on the left." },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "What’s this? It’s a ___.", answer: "pen", accept: ["pen"], image: "assets/img/pen.webp", hint: "You write with it. It starts with p." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Is this a lion? Yes, it ___.", answer: "is", accept: ["is"], image: "assets/img/lion.webp", hint: "Yes, it ___." },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Is this a goat?", words: ["Is", "this", "a", "goat?"], image: "assets/img/goat.webp", hint: "Start with Is." },
    { id: "l4-14", lesson: "4", mode: "blank", prompt: "What’s this? It’s ___ apple.", answer: "an", accept: ["an"], image: "assets/img/apple.webp", hint: "apple starts with a." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What is the name of Hana’s school?", passage: "Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.", answer: "Sakura School", options: ["Sakura School", "Class 2A", "Hana"], hint: "Look for the word School." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What class is Hana in?", passage: "Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.", answer: "Class 2A", options: ["Class 2A", "Class 2B", "Class 1A"], hint: "Look for the word Class." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "How many girls are in Hana’s group?", passage: "In my group there are three girls and two boys. Our teacher is Ms. Sato.", answer: "three", options: ["three", "two", "five"], hint: "Find the word girls." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who is Hana’s teacher?", passage: "In my group there are three girls and two boys. Our teacher is Ms. Sato.", answer: "Ms. Sato", options: ["Ms. Sato", "Mr. Sato", "Ms. Hana"], hint: "Find the word teacher." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "How many doors are there in Hana’s classroom?", passage: "There are two windows and one door. We have a new computer and a new CD player.", answer: "one", options: ["one", "two", "three"], hint: "Find the word door." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Which word needs a big letter? “My friend is hana.”", answer: "hana", options: ["hana", "friend", "is"], hint: "Names start with a big letter." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What new things does Hana’s class have?", passage: "There are two windows and one door. We have a new computer and a new CD player.", answer: "a computer and a CD player", options: ["a computer and a CD player", "a board and a cabinet", "a door and two windows"], hint: "Find the word new." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: Hana’s classroom is small.", passage: "Hello! I’m Hana. I’m in Class 2A at Sakura School. Our classroom is big and bright.", answer: "False", hint: "Read the last sentence." },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: There are three boys in Hana’s group.", passage: "In my group there are three girls and two boys. Our teacher is Ms. Sato.", answer: "False", hint: "Find the word boys." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "What goes at the end? “Our classroom is big”", answer: "a full stop ( . )", options: ["a full stop ( . )", "a question mark ( ? )", "a comma ( , )"], hint: "It tells you something. It does not ask." },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "We ___ a new computer.", answer: "have", accept: ["have"], image: "assets/img/computer.webp", hint: "I have, you have, we …" },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "There ___ three girls.", answer: "are", accept: ["are"], image: "assets/img/girls.webp", hint: "Three is more than one." },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Our classroom is big.", words: ["Our", "classroom", "is", "big."], image: "assets/img/classroom.webp", hint: "Start with Our." },
    { id: "l5-14", lesson: "5", mode: "mc", prompt: "What does Hana want you to look at?", passage: "Look at our posters! I love our new classroom.", answer: "the posters", options: ["the posters", "the computer", "the windows"], hint: "Read the first sentence." },
    { id: "l5-15", lesson: "5", mode: "mc", prompt: "How many children are in Hana’s group?", passage: "In my group there are three girls and two boys. Our teacher is Ms. Sato.", answer: "five", options: ["five", "three", "two"], hint: "Add the girls and the boys." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "How many computers are there?", answer: "There are two computers.", options: ["There are two computers.", "There are three computers.", "There is one computer."], image: "assets/img/computers.webp", hint: "Count the screens." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "How many coat hooks are there?", answer: "There are three coat hooks.", options: ["There are three coat hooks.", "There are two coat hooks.", "There is a coat hook."], image: "assets/img/coat-hooks.webp", hint: "Count the hooks." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Which question matches? “There are two windows.”", answer: "How many windows are there?", options: ["How many windows are there?", "What’s this?", "Where are the windows?"], image: "assets/img/windows.webp", hint: "The answer is a number." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "How many ___ are there?", answer: "windows", options: ["windows", "window", "a window"], image: "assets/img/windows.webp", hint: "After How many: add -s." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "___ is one keyboard.", answer: "There", options: ["There", "These", "They"], image: "assets/img/keyboard.webp", hint: "There is / There are." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "a tablet", options: ["a tablet", "a keyboard", "a desk"], image: "assets/img/tablet.webp", hint: "It is flat with a screen." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "a keyboard", options: ["a keyboard", "a tablet", "a computer"], image: "assets/img/keyboard.webp", hint: "You type on it." },
    { id: "l6-08", lesson: "6", mode: "tf", prompt: "True or False: There are two doors in the classroom.", answer: "False", image: "assets/img/class.webp", hint: "Look on the right." },
    { id: "l6-09", lesson: "6", mode: "tf", prompt: "True or False: There are two tables in this picture.", answer: "True", image: "assets/img/tables.webp", hint: "Count them." },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "How many girls ___ there?", answer: "are", accept: ["are"], image: "assets/img/girls.webp", hint: "How many … are there?" },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "There are ___ computers.", answer: "two", accept: ["two", "2"], image: "assets/img/computers.webp", hint: "Count them. Write the word." },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "There ___ one tablet.", answer: "is", accept: ["is"], image: "assets/img/tablet.webp", hint: "Only one." },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "How many windows are there?", words: ["How", "many", "windows", "are", "there?"], image: "assets/img/windows.webp", hint: "Start with How." },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "There are two windows.", words: ["There", "are", "two", "windows."], image: "assets/img/windows.webp", hint: "Start with There." },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "You lost your pencil case. What do you say?", answer: "I can’t find my pencil case.", options: ["I can’t find my pencil case.", "Here is my pencil case.", "This is my pencil case."], image: "assets/img/pencil-case.webp", hint: "Say what you lost." },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "Where is the pencil case?", answer: "under the bed", options: ["under the bed", "on the shelf", "in the cabinet"], image: "assets/img/bedroom.webp", hint: "Look at the bottom of the picture." },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "Where is the book?", answer: "on the shelf", options: ["on the shelf", "under the bed", "on the bed"], image: "assets/img/bedroom.webp", hint: "Look at the top of the picture." },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "Where is the teddy bear?", answer: "on the bed", options: ["on the bed", "in the cabinet", "on the shelf"], image: "assets/img/bedroom.webp", hint: "Look at the pink blanket." },
    { id: "l7-05", lesson: "7", mode: "mc", prompt: "What can’t Hana find?", passage: "Hana: Oh no! I can’t find my pencil case. What now? Ken: Look under your pillow.", answer: "her pencil case", options: ["her pencil case", "her book", "her teddy bear"], hint: "Read what Hana says first." },
    { id: "l7-06", lesson: "7", mode: "mc", prompt: "Your friend finds it. What does your friend say?", answer: "Here it is.", options: ["Here it is.", "I can’t find it.", "It isn’t there."], hint: "You found it!" },
    { id: "l7-07", lesson: "7", mode: "mc", prompt: "The lion is ___ the table.", answer: "under", options: ["under", "on", "in"], image: "assets/img/sounds.webp", hint: "Look below the apples." },
    { id: "l7-08", lesson: "7", mode: "tf", prompt: "True or False: The teddy bear is on the shelf.", answer: "True", image: "assets/img/shelf.webp", hint: "Look next to the car." },
    { id: "l7-09", lesson: "7", mode: "tf", prompt: "True or False: The pencil case is under Hana’s pillow.", passage: "Ken: Look under your pillow. Hana: It isn’t there. Ken: Look under your bed. Hana: Here it is! It’s under my bed.", answer: "False", hint: "Read what Hana says after “Look under your bed.”" },
    { id: "l7-10", lesson: "7", mode: "blank", prompt: "I can’t ___ my teddy bear.", answer: "find", accept: ["find"], image: "assets/img/teddy.webp", hint: "tìm thấy" },
    { id: "l7-11", lesson: "7", mode: "blank", prompt: "It ___ there. (is not)", answer: "isn’t", accept: ["isn’t", "isn't", "is not"], hint: "Short for is not." },
    { id: "l7-12", lesson: "7", mode: "blank", prompt: "Here it ___.", answer: "is", accept: ["is"], image: "assets/img/bedroom.webp", hint: "Here it ___!" },
    { id: "l7-13", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "Look under your bed.", words: ["Look", "under", "your", "bed."], image: "assets/img/bed.webp", hint: "Start with Look." },
    { id: "l7-14", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "I can’t find my pencil case.", words: ["I", "can’t", "find", "my", "pencil", "case."], image: "assets/img/pencil-case.webp", hint: "Start with I." },
    { id: "l7-15", lesson: "7", mode: "mc", prompt: "Hana says “Thanks!” What does Ken say?", passage: "Hana: Here it is! It’s under my bed. Thanks! Ken: You’re welcome.", answer: "You’re welcome.", options: ["You’re welcome.", "Here it is.", "It isn’t there."], hint: "Read the last line." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one goes in your school bag?", answer: "a pencil case", options: ["a pencil case", "a board", "a sofa"], hint: "It is small. Pencils go inside." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "___ are my new books.", answer: "These", options: ["These", "This", "That"], hint: "books: more than one, near." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "What’s this? ___ a CD player.", answer: "It’s", options: ["It’s", "They’re", "Those are"], image: "assets/img/cd-player.webp", hint: "One thing." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Which sentence is right?", answer: "That is a cabinet.", options: ["That is a cabinet.", "That are a cabinet.", "Those is a cabinet."], image: "assets/img/cabinet.webp", hint: "That + is." },
    { id: "mx-05", lesson: "mix", mode: "tf", prompt: "True or False: Ken’s coat is on the table.", passage: "My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!", answer: "False", hint: "Find the word coat." },
    { id: "mx-06", lesson: "mix", mode: "mc", prompt: "What can’t Ken find?", passage: "My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!", answer: "his pencil case", options: ["his pencil case", "his coat", "his CD player"], hint: "Read the last sentence." },
    { id: "mx-07", lesson: "mix", mode: "blank", prompt: "___ this a goat? Yes, it is.", answer: "Is", accept: ["Is", "is"], image: "assets/img/goat.webp", hint: "A question starts with…" },
    { id: "mx-08", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "These are my new pencil cases.", words: ["These", "are", "my", "new", "pencil", "cases."], image: "assets/img/pencil-cases.webp", hint: "Start with These." },
    { id: "mx-09", lesson: "mix", mode: "mc", prompt: "How many computers are there in Ken’s classroom?", passage: "My name is Ken. This is my classroom. There are two computers and one CD player. My coat is on the coat hook. Oh no! I can’t find my pencil case!", answer: "two", options: ["two", "one", "three"], hint: "Find the word computers." },
  ];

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
    questions: QUESTIONS,
  };
})();
