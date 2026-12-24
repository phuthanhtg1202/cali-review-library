/* The Photo Fridge, Family and Friends 2 Unit 14 "Look at the photos!" (Student Book pages 112-119).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/fridge.js.
   Words, sounds and grammar follow the book's scope and the class's Unit 14 reminder sheets. The story, the reading,
   the chant, the listening and the desert text are written for this review (the book's own texts and recordings are
   not copied); the song is only named. Pictures: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, more = {}) => ({ word, vi, image: img(image), model, modelVi, ...more });

  let n = 0;
  const Q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${String(++n).padStart(3, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => Q(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => Q(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, more) => Q(l, "blank", prompt, answer, { accept: [answer], ...more });
  const order = (l, answer, more) => Q(l, "scramble", "Put the words in order.", answer, { words: answer.split(" "), ...more });
  const pic = (name, more = {}) => ({ image: img(name), ...more });

  /* lesson 2 builder: who, and yes or no */
  const WHO = [
    ["you", "Were", "I", "was", "wasn’t", "Bạn", "Mình", "you-happy", "you-sad"],
    ["he", "Was", "he", "was", "wasn’t", "Bạn ấy (trai)", "Bạn ấy", "happy", "he-sad"],
    ["she", "Was", "she", "was", "wasn’t", "Bạn ấy (gái)", "Bạn ấy", "she-happy", "sad"],
    ["they", "Were", "they", "were", "weren’t", "Các bạn ấy", "Các bạn ấy", "they-happy", "they-sad"],
  ];
  const whoRows = [];
  WHO.forEach(([who, be, ans, yes, no, viQ, viA, pY, pN], p) => [true, false].forEach((y, i) => whoRows.push({
    pick: [p, i], image: img(y ? pY : pN),
    q: `[be:${be}] [who:${who}] [key:happy]?`,
    a: `[plain:${y ? "Yes," : "No,"}] [who:${ans}] [be:${y ? yes : no}].`,
    qVi: `${viQ} đã vui phải không?`,
    aVi: y ? `Đúng vậy, ${viA.toLowerCase()} đã vui.` : `Không, ${viA.toLowerCase()} đã không vui.`,
  })));

  /* lesson 3 builder: what, yesterday or now */
  const THINGS = [
    ["the room", "It", "căn phòng", "was", "is", "messy", "bừa bộn", "neat", "gọn gàng", "messy", "neat", "It|be:’s"],
    ["the floor", "It", "sàn nhà", "was", "is", "dirty", "bẩn", "clean", "sạch", "floor-dirty", "floor", "It|be:’s"],
    ["the plates", "They", "mấy cái đĩa", "were", "are", "dirty", "bẩn", "clean", "sạch", "plates-dirty", "plates-clean", "They|be:’re"],
  ];
  const thingRows = [];
  THINGS.forEach(([thing, it, vt, past, now, a, va, b, vb, pa, pb, short], p) => {
    thingRows.push({ pick: [p, 0], image: img(pa), q: `[ask:How] [be:${past}] [who:${thing}]?`, a: `[who:${it}] [be:${past}] [key:${a}].`,
      qVi: `Hôm qua ${vt} thế nào?`, aVi: `Nó đã ${va}.` });
    const [s, v] = short.split("|be:");
    thingRows.push({ pick: [p, 1], image: img(pb), q: `[ask:How] [be:${now}] [who:${thing}] [plain:now]?`, a: `[who:${s}|be:${v}] [key:${b}].`,
      qVi: `Bây giờ ${vt} thế nào?`, aVi: `Bây giờ nó ${vb}.` });
  });

  const lessons = [
    /* ---------------- 1: words and a story (p. 112) ---------------- */
    {
      id: "1", title: "Look at this photo!", titleVi: "Nhìn bức ảnh này!", sub: "Words and a story", subVi: "Từ vựng và truyện", page: "112", cols: 3, magnet: "strawberry", stop: img("photo"),
      words: [
        w("kind", "tốt bụng", "kind", "Grace was kind.", "Grace đã rất tốt bụng."),
        w("bad", "hư, xấu", "bad", "The puppy was bad.", "Chú cún đã hư."),
        w("wet", "ướt", "wet", "Tim was wet.", "Tim đã bị ướt."),
        w("dry", "khô", "dry", "Grace was dry.", "Grace thì khô ráo."),
        w("fridge", "tủ lạnh", "fridge", "The photo is on the fridge.", "Bức ảnh ở trên tủ lạnh."),
        w("photo", "bức ảnh", "photo", "Look at this photo!", "Nhìn bức ảnh này!"),
      ],
      story: { title: "The photos on the fridge", titleVi: "Những bức ảnh trên tủ lạnh", right: ["Grandma"], source: "Written for this review.", sourceVi: "Truyện viết riêng cho trang ôn tập này.", panels: [
        { image: img("story-1"), alt: "Rosy points at a photo on the fridge; Grandma smiles", lines: [["Rosy", "Look at this photo, Grandma!", "Bà ơi, nhìn bức ảnh này!"], ["Grandma", "It was a rainy day.", "Hôm đó trời mưa."]] },
        { image: img("story-2"), alt: "A photo of Tim standing in the rain", lines: [["Rosy", "Is that you, Tim?", "Cậu đấy à, Tim?"], ["Tim", "Yes! I was very wet.", "Ừ! Mình ướt sũng."]] },
        { image: img("story-3"), alt: "A photo of Grace dry under a big umbrella", lines: [["Rosy", "Grace wasn’t wet.", "Grace không bị ướt."], ["Tim", "No. She was dry under her umbrella.", "Ừ. Cậu ấy khô ráo dưới cái ô."]] },
        { image: img("story-4"), alt: "Grace holds the umbrella over Tim", lines: [["Tim", "Look! Grace was kind to me.", "Nhìn này! Grace đã tốt với mình."], ["Grandma", "Yes. She was a good friend.", "Đúng rồi. Bạn ấy là một người bạn tốt."]] },
        { image: img("story-5"), alt: "A photo of the puppy Pepper with cake on the floor", lines: [["Rosy", "And this? Oh! My cake was on the floor!", "Còn cái này? Ôi! Bánh của cháu nằm dưới sàn!"], ["Grandma", "Pepper was a bad puppy.", "Pepper đã là chú cún hư."]] },
        { image: img("story-6"), alt: "Grandma takes a new photo of the children and Pepper", lines: [["Grandma", "Smile! Say cheese!", "Cười lên nào!"], ["Rosy", "A new photo for the fridge!", "Thêm một bức ảnh mới cho tủ lạnh!"]] },
      ] },
      grammar: { steps: [
        { step: "Step 1 · One person · Một người", title: "He was, she was", titleVi: "Bạn ấy đã", formula: "Name + was + word.",
          arrows: [["Tim is wet.", "Tim was wet.", "Chuyện đã qua: is đổi thành was."], ["Tim", "He", "Bạn trai thì thay bằng he."], ["Grace", "She", "Bạn gái thì thay bằng she."]],
          en: "Use was to say how someone was.", vi: "Dùng was để nói ai đó đã như thế nào.", images: [img("wet"), img("dry")],
          examples: [["Tim was wet.", "Tim đã bị ướt."], ["She was dry.", "Bạn ấy đã khô ráo."]] },
        { step: "Step 2 · A thing · Một vật", title: "It was", titleVi: "Nó đã", formula: "It + was + word.",
          arrows: [["the day", "It", "Một vật hay một ngày → it."], ["It is rainy.", "It was rainy.", "Hôm trước: is → was."]],
          en: "A thing or a day: it was.", vi: "Đồ vật hay ngày: dùng it was.", image: img("story-1"),
          examples: [["It was a rainy day.", "Đó là một ngày mưa."], ["The puppy was bad.", "Chú cún đã hư."]] },
        { step: "Step 3 · Me · Mình", title: "I was", titleVi: "Mình đã", formula: "I + was + word.",
          arrows: [["I am happy.", "I was happy.", "Chuyện đã qua: am đổi thành was."], ["am", "was", "I cũng đi với was."]],
          en: "With I, say I was.", vi: "Với I, ta nói I was.", image: img("you-happy"),
          examples: [["I was very wet.", "Mình đã ướt sũng."], ["I was happy.", "Mình đã rất vui."]] },
      ], slides: [
        { step: 1, image: img("wet"), pair: ["Tim is wet.", "Tim was wet."], mark: "→", vi: "Bây giờ: is. Đã qua: was." },
        { step: 1, image: img("wet"), build: [["[who:Tim]", "Tim"], ["[be:was]", "đã"], ["[key:wet].", "ướt"]], vi: "Tim đã bị ướt." },
        { step: 1, image: img("dry"), build: [["[who:She]", "bạn ấy"], ["[be:was]", "đã"], ["[key:dry].", "khô"]], vi: "Bạn ấy đã khô ráo." },
        { step: 1, image: img("kind"), ask: { q: "[plain:Say it: Grace, kind]", a: "[who:Grace] [be:was] [key:kind]." }, vi: "Nói: Grace, tốt bụng.", aVi: "Grace đã rất tốt bụng." },
        { step: 2, image: img("bad"), build: [["[who:It]", "nó"], ["[be:was]", "đã"], ["[key:bad].", "hư"]], vi: "Nó đã hư." },
        { step: 2, image: img("story-1"), ask: { q: "[plain:The day: rainy]", a: "[who:It] [be:was] [key:rainy]." }, vi: "Ngày hôm đó: mưa.", aVi: "Hôm đó trời mưa." },
        { step: 3, image: img("you-happy"), build: [["[who:I]", "mình"], ["[be:was]", "đã"], ["[key:happy].", "vui"]], vi: "Mình đã rất vui." },
        { step: 3, image: img("you-happy"), bad: "I were happy.", line: "[who:I] [be:was] [key:happy].", vi: "I đi với was, không đi với were." },
      ] },
      oops: { wrong: "Tim is wet yesterday.", right: "Tim was wet yesterday.", tip: "Yesterday is in the past: was.", tipVi: "Hôm qua là chuyện đã qua: dùng was." },
    },

    /* ---------------- 2: was and were (p. 113) ---------------- */
    {
      id: "2", title: "Was or were?", titleVi: "Was hay were?", sub: "Yes and no in the past", subVi: "Khẳng định và phủ định quá khứ", page: "113", cols: 3, magnet: "lemon", stop: img("they-happy"),
      words: [
        w("happy", "vui", "happy", "He was happy.", "Bạn ấy đã vui."),
        w("sad", "buồn", "sad", "She wasn’t happy. She was sad.", "Bạn ấy không vui. Bạn ấy buồn."),
        w("hot", "nóng", "hot", "We were hot.", "Chúng mình đã bị nóng."),
        w("cold", "lạnh", "cold", "I was cold.", "Mình đã bị lạnh."),
        w("at home", "ở nhà", "home", "They were at home.", "Họ đã ở nhà."),
        w("at the park", "ở công viên", "park", "You were at the park.", "Bạn đã ở công viên."),
      ],
      grammar: { steps: [
        { step: "Step 1 · One · Một", title: "I, he, she, it + was", titleVi: "Một người hoặc một vật", formula: "I / He / She / It + was + word.",
          arrows: [["I am happy.", "I was happy.", "am → was."], ["He is sad.", "He was sad.", "is → was."]],
          en: "One person or thing: was.", vi: "Một người hay một vật: was.", image: img("happy"),
          examples: [["I was happy.", "Mình đã vui."], ["It was cold.", "Trời đã lạnh."]] },
        { step: "Step 2 · No · Không", title: "wasn’t", titleVi: "Phủ định", formula: "He / She / It + wasn’t + word.",
          arrows: [["was", "was not", "Muốn nói không: thêm not."], ["was not", "wasn’t", "Viết tắt: bỏ o, thêm dấu ’."]],
          en: "wasn’t means was not.", vi: "wasn’t là was not.", images: [img("she-happy"), img("sad")],
          examples: [["She wasn’t happy.", "Bạn ấy đã không vui."], ["It wasn’t hot.", "Trời đã không nóng."]] },
        { step: "Step 3 · Many · Nhiều", title: "you, we, they + were", titleVi: "Nhiều người, và you", formula: "You / We / They + were / weren’t + word.",
          arrows: [["He was happy.", "They were happy.", "Nhiều người: was → were."], ["were not", "weren’t", "Viết tắt của were not."]],
          en: "You and many people: were.", vi: "You và nhiều người: were.", images: [img("they-happy"), img("they-sad")],
          examples: [["They were happy.", "Họ đã vui."], ["We weren’t cold.", "Chúng mình đã không lạnh."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Was she …? Were they …?", titleVi: "Câu hỏi", formula: "Was / Were + who + word?\nYes, … was. / No, … wasn’t.",
          arrows: [["She was wet.", "Was she wet?", "Câu hỏi: đưa was lên đầu."], ["They were sad.", "Were they sad?", "Câu hỏi: đưa were lên đầu."], ["Were you …?", "Yes, I was.", "Người ta hỏi you, mình trả lời I."]],
          en: "Put was or were first to ask.", vi: "Đưa was hoặc were lên đầu để hỏi.", image: img("you-happy"),
          examples: [["Was she wet? No, she wasn’t.", "Bạn ấy bị ướt à? Không."], ["Were they sad? Yes, they were.", "Họ buồn à? Đúng vậy."]] },
      ], slides: [
        { step: 1, image: img("happy"), build: [["[who:He]", "bạn ấy"], ["[be:was]", "đã"], ["[key:happy].", "vui"]], vi: "Bạn ấy đã vui." },
        { step: 1, image: img("cold"), build: [["[who:I]", "mình"], ["[be:was]", "đã"], ["[key:cold].", "lạnh"]], vi: "Mình đã bị lạnh." },
        { step: 2, image: img("sad"), pair: ["was not", "wasn’t"], vi: "wasn’t là cách viết ngắn của was not.", say: "was not. wasn’t." },
        { step: 2, image: img("sad"), build: [["[who:She]", "bạn ấy"], ["[be:wasn’t]", "đã không"], ["[key:happy].", "vui"]], vi: "Bạn ấy đã không vui." },
        { step: 2, image: img("cold"), ask: { q: "[plain:Say no: It was hot.]", a: "[who:It] [be:wasn’t] [key:hot]." }, vi: "Nói phủ định: Trời nóng.", aVi: "Trời đã không nóng." },
        { step: 3, image: img("they-happy"), build: [["[who:They]", "các bạn ấy"], ["[be:were]", "đã"], ["[key:happy].", "vui"]], vi: "Họ đã vui." },
        { step: 3, image: img("they-sad"), pair: ["were not", "weren’t"], vi: "weren’t là cách viết ngắn của were not.", say: "were not. weren’t." },
        { step: 3, image: img("they-happy"), bad: "They was happy.", line: "[who:They] [be:were] [key:happy].", vi: "Nhiều người thì dùng were." },
        { step: 4, image: img("you-happy"), build: [["[be:Were]", "đã … phải không"], ["[who:you]", "bạn"], ["[key:happy]?", "vui"]], vi: "Bạn đã vui phải không?" },
        { step: 4, image: img("you-happy"), ask: { q: "[be:Were] [who:you] [key:happy]?", a: "[plain:Yes,] [who:I] [be:was]." }, vi: "Bạn đã vui phải không?", aVi: "Ừ, mình vui." },
        { step: 4, image: img("sad"), ask: { q: "[be:Was] [who:she] [key:happy]?", a: "[plain:No,] [who:she] [be:wasn’t]." }, vi: "Bạn ấy đã vui phải không?", aVi: "Không, bạn ấy không vui." },
      ] },
      builder: {
        how: "Pick a person and yes or no. Tap a line to hear it.", howVi: "Chọn người và yes hoặc no. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "you", image: img("you-happy") }, { label: "he", image: img("happy") }, { label: "she", image: img("she-happy") }, { label: "they", image: img("they-happy") }] },
          { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: whoRows,
        legend: [["be", "was / were"], ["who", "who"], ["key", "how"], ["plain", "yes / no"]],
      },
      oops: { wrong: "Were she wet?", right: "Was she wet?", tip: "One person: was.", tipVi: "Một người thì dùng was." },
    },

    /* ---------------- 3: cleaning up (p. 114) ---------------- */
    {
      id: "3", title: "So messy!", titleVi: "Bừa bộn quá!", sub: "A song and cleaning up", subVi: "Bài hát và dọn dẹp", page: "114", cols: 3, magnet: "apple", stop: img("messy"),
      flips: [
        ["messy", "The room was messy.", "Căn phòng đã bừa bộn.", "neat", "Now it’s neat.", "Bây giờ nó gọn gàng."],
        ["floor-dirty", "The floor was dirty.", "Sàn nhà đã bẩn.", "floor", "Now it’s clean.", "Bây giờ nó sạch."],
        ["plates-dirty", "The plates were dirty.", "Mấy cái đĩa đã bẩn.", "plates-clean", "Now they’re clean.", "Bây giờ chúng sạch."],
      ],
      song: { title: "The house was so messy!", titleVi: "Ngôi nhà bừa bộn quá!", page: "114", note: "Listen to the song from the book. Tap a word when you hear it.", noteVi: "Nghe bài hát trong sách. Chạm vào từ khi em nghe thấy.", listenFor: ["messy", "neat", "floor", "trash", "dirty"] },
      words: [
        w("neat", "gọn gàng", "neat", "My room is neat.", "Phòng mình gọn gàng."),
        w("messy", "bừa bộn", "messy", "The room was messy.", "Căn phòng đã bừa bộn."),
        w("floor", "sàn nhà", "floor", "The books were on the floor.", "Sách nằm trên sàn."),
        w("trash", "rác", "trash", "The trash was on the floor.", "Rác ở trên sàn nhà."),
        w("dirty", "bẩn", "dirty", "The plate was dirty.", "Cái đĩa đã bẩn."),
      ],
      grammar: { steps: [
        { step: "Step 1 · How · Thế nào", title: "The room was messy", titleVi: "Căn phòng đã bừa bộn", formula: "The + thing + was + word.",
          arrows: [["The room is messy.", "The room was messy.", "Chuyện đã qua: is → was."], ["The room", "It", "Nói lại: dùng it."]],
          en: "One thing: it was.", vi: "Một vật: it was.", images: [img("messy"), img("neat")],
          examples: [["The room was messy.", "Căn phòng đã bừa bộn."], ["Now it’s neat.", "Bây giờ nó gọn gàng."]] },
        { step: "Step 2 · Many · Nhiều", title: "The plates were dirty", titleVi: "Mấy cái đĩa đã bẩn", formula: "The + things + were + word.",
          arrows: [["plate", "plates", "Nhiều cái: thêm s."], ["was", "were", "Nhiều cái: dùng were."]],
          en: "Many things: they were.", vi: "Nhiều vật: they were.", images: [img("plates-dirty"), img("plates-clean")],
          examples: [["The plates were dirty.", "Mấy cái đĩa đã bẩn."], ["Now they’re clean.", "Bây giờ chúng sạch."]] },
        { step: "Step 3 · Where · Ở đâu", title: "It was on the floor", titleVi: "Nó ở trên sàn", formula: "The + thing + was + on the + place.",
          arrows: [["messy", "on the floor", "Thay từ chỉ tính chất bằng nơi chốn."], ["floor", "on the floor", "on the + nơi."]],
          en: "was can say where, too.", vi: "was cũng nói được ở đâu.", image: img("trash"),
          examples: [["The trash was on the floor.", "Rác ở trên sàn."], ["The books were on the floor.", "Sách ở trên sàn."]] },
      ], slides: [
        { step: 1, image: img("messy"), build: [["[who:The room]", "căn phòng"], ["[be:was]", "đã"], ["[key:messy].", "bừa bộn"]], vi: "Căn phòng đã bừa bộn." },
        { step: 1, image: img("neat"), pair: ["The room was messy.", "Now it’s neat."], mark: "→", vi: "Hôm qua bừa, bây giờ gọn." },
        { step: 1, image: img("neat"), ask: { q: "[be:Was] [who:the room] [key:neat]?", a: "[plain:Yes,] [who:it] [be:was]." }, vi: "Căn phòng có gọn không?", aVi: "Có." },
        { step: 2, image: img("plates-dirty"), build: [["[who:The plates]", "mấy cái đĩa"], ["[be:were]", "đã"], ["[key:dirty].", "bẩn"]], vi: "Mấy cái đĩa đã bẩn." },
        { step: 2, image: img("plates-dirty"), bad: "The plates was dirty.", line: "[who:The plates] [be:were] [key:dirty].", vi: "Nhiều cái thì dùng were." },
        { step: 2, image: img("floor-dirty"), ask: { q: "[be:Were] [who:the plates] [key:neat]?", a: "[plain:No,] [who:they] [be:weren’t]." }, vi: "Mấy cái đĩa có gọn không?", aVi: "Không." },
        { step: 3, image: img("trash"), build: [["[who:The trash]", "rác"], ["[be:was]", "đã"], ["[key:on the floor].", "trên sàn"]], vi: "Rác ở trên sàn nhà." },
        { step: 3, image: img("trash"), ask: { q: "[ask:Where] [be:was] [who:the trash]?", a: "[who:It] [be:was] [key:on the floor]." }, vi: "Rác ở đâu?", aVi: "Nó ở trên sàn." },
      ] },
      builder: {
        how: "Pick a thing and a time. Was it messy? Is it clean now?", howVi: "Chọn đồ vật và thời gian. Lúc trước thế nào? Bây giờ thế nào?",
        pickers: [
          { label: "What?", labelVi: "Cái gì?", options: [{ label: "the room", image: img("messy") }, { label: "the floor", image: img("floor") }, { label: "the plates", image: img("plates-clean") }] },
          { label: "When?", labelVi: "Khi nào?", options: [{ label: "yesterday" }, { label: "now" }] },
        ],
        rows: thingRows,
        legend: [["ask", "How"], ["be", "was / is"], ["who", "the thing"], ["key", "word"]],
      },
      oops: { wrong: "The room were messy.", right: "The room was messy.", tip: "One room: was.", tipVi: "Một căn phòng: was." },
    },

    /* ---------------- 4: phonics, short and long vowels (p. 115) ---------------- */
    {
      id: "4", title: "Magic e", titleVi: "Chữ e thần kỳ", sub: "Short and long sounds", subVi: "Âm ngắn và âm dài", page: "115", cols: 4, magnet: "star", stop: img("cube"),
      pairs: [["cub", "cube", "sư tử con", "khối vuông"], ["tap", "tape", "vòi nước", "băng dính"], ["pip", "pipe", "hạt táo", "ống nước"], ["cap", "cape", "mũ lưỡi trai", "áo choàng"], ["pin", "pine", "ghim", "cây thông"]],
      chant: { title: "Add an e!", titleVi: "Thêm chữ e!", image: img("cover-4"), source: "A chant written for this review. The book’s own chant is on Student Book page 115.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài chant của sách ở trang 115.", lines: [
        ["Cub, cube! Look and see!", "Sư tử con, khối vuông! Nhìn xem!", "cube"],
        ["Tap, tape! One, two, three!", "Vòi nước, băng dính! Một, hai, ba!", "tape"],
        ["Pip, pipe! Say with me!", "Hạt táo, ống nước! Đọc cùng mình!", "pipe"],
        ["Cap, cape! Add an e!", "Mũ, áo choàng! Thêm chữ e!", "cape"],
        ["Pin, pine! A tall green tree!", "Ghim, cây thông! Cây xanh thật cao!", "pine"],
      ] },
      words: [
        w("cub", "sư tử con", "cub", "The cub is little.", "Sư tử con bé xíu."),
        w("cube", "khối lập phương", "cube", "The cube is red.", "Khối vuông màu đỏ."),
        w("tap", "vòi nước", "tap", "The tap is wet.", "Vòi nước bị ướt."),
        w("tape", "băng dính", "tape", "The tape is on the box.", "Băng dính ở trên hộp."),
        w("pip", "hạt táo", "pip", "Look at the pip in the apple.", "Nhìn hạt trong quả táo."),
        w("pipe", "ống nước", "pipe", "The pipe is long.", "Cái ống dài."),
        w("cap", "mũ lưỡi trai", "cap", "His cap was blue.", "Mũ của bạn ấy màu xanh."),
        w("cape", "áo choàng", "cape", "Her cape was red.", "Áo choàng của bạn ấy màu đỏ."),
        w("pin", "cái ghim", "pin", "A pin holds the photo.", "Cái ghim giữ bức ảnh."),
        w("pine", "cây thông", "pine", "The pine is tall.", "Cây thông rất cao."),
      ],
      grammar: { title: "Sounds", titleVi: "Âm", steps: [
        { step: "Step 1 · Short · Ngắn", title: "A short sound", titleVi: "Âm ngắn", formula: "consonant + vowel + consonant",
          arrows: [["c + u + b", "cub", "Đọc nhanh, âm u ngắn."], ["c + a + p", "cap", "Âm a ngắn."], ["p + i + n", "pin", "Âm i ngắn."]],
          en: "cub, cap, pin: short sounds.", vi: "cub, cap, pin đọc âm ngắn.", images: [img("cub"), img("cap"), img("pin")],
          examples: [["cub, cap, pin", "sư tử con, mũ, ghim"]] },
        { step: "Step 2 · Magic e · Chữ e", title: "Add an e", titleVi: "Thêm chữ e", formula: "short word + e → long sound",
          arrows: [["cub", "cube", "Thêm e: u đọc dài."], ["cap", "cape", "Thêm e: a đọc thành ây."], ["pin", "pine", "Thêm e: i đọc thành ai."]],
          en: "The e is quiet. It makes the vowel long.", vi: "Chữ e không đọc, nhưng làm nguyên âm dài ra.", images: [img("cube"), img("cape"), img("pine")],
          examples: [["cube, cape, pine", "khối vuông, áo choàng, cây thông"]] },
        { step: "Step 3 · Ask · Hỏi", title: "Is it a cap?", titleVi: "Đó là cái mũ à?", formula: "Is it a + thing?\nNo, it’s a + thing.",
          arrows: [["It’s a cape.", "Is it a cap?", "Câu hỏi: đưa Is lên đầu."], ["cap", "cape", "Nghe kỹ âm ngắn và âm dài."]],
          en: "Listen for the short or long sound.", vi: "Nghe kỹ âm ngắn hay âm dài.", images: [img("cap"), img("cape")],
          examples: [["Is it a cap? No, it’s a cape.", "Đó là mũ à? Không, là áo choàng."]] },
      ], slides: [
        { step: 1, image: img("cub"), build: [["[who:c]", "cờ"], ["[be:u]", "u ngắn"], ["[who:b]", "bờ"]], vi: "cub: sư tử con", say: "c. u. b. cub." },
        { step: 1, image: img("tap"), top: "Short a", line: "[key:tap]  [key:cap]", vi: "Âm a ngắn." },
        { step: 1, image: img("pin"), top: "Short i", line: "[key:pip]  [key:pin]", vi: "Âm i ngắn." },
        { step: 2, image: img("cube"), pair: ["cub", "cube"], mark: "→", vi: "Thêm e: u đọc dài.", say: "cub. cube." },
        { step: 2, image: img("tape"), pair: ["tap", "tape"], mark: "→", vi: "Thêm e: a đọc dài.", say: "tap. tape." },
        { step: 2, image: img("pipe"), pair: ["pip", "pipe"], mark: "→", vi: "Thêm e: i đọc dài.", say: "pip. pipe." },
        { step: 2, image: img("cape"), pair: ["cap", "cape"], mark: "→", vi: "Thêm e: a đọc dài.", say: "cap. cape." },
        { step: 2, image: img("pine"), ask: { q: "[plain:pin + e = ?]", a: "[key:pine]" }, vi: "pin thêm e thành gì?", aVi: "pine: cây thông." },
        { step: 3, image: img("cape"), build: [["[be:Is]", "có phải"], ["[who:it]", "nó"], ["[plain:a cap]?", "cái mũ"]], vi: "Đó là cái mũ à?" },
        { step: 3, image: img("cape"), ask: { q: "[be:Is] [who:it] [plain:a cap]?", a: "[plain:No,] [who:it|be:’s] [key:a cape]." }, vi: "Đó là cái mũ à?", aVi: "Không, là áo choàng." },
      ] },
      oops: { wrong: "cub + e = cub", right: "cub + e = cube", tip: "The e changes the sound.", tipVi: "Chữ e làm đổi âm." },
    },

    /* ---------------- 5: reading, our school play (p. 116) ---------------- */
    {
      id: "5", title: "Our school play", titleVi: "Vở kịch ở trường", sub: "Reading about a play", subVi: "Đọc về một vở kịch", page: "116", cols: 3, magnet: "grape", stop: img("play"),
      reading: { title: "Our school play", titleVi: "Vở kịch ở trường", topic: "Who was in the play?", topicVi: "Ai đã đóng kịch?",
        source: "Written for this review. The book’s own article is on Student Book page 116.", sourceVi: "Bài đọc viết riêng cho trang ôn tập. Bài của sách ở trang 116.", paras: [
        { image: img("play"), en: "Look at this photo of our school play. We were on the stage.", vi: "Hãy xem bức ảnh vở kịch của trường. Chúng mình ở trên sân khấu." },
        { image: img("lion"), en: "Billy was a lion. He was very loud. His costume was yellow.", vi: "Billy đóng sư tử. Bạn ấy rất to tiếng. Trang phục màu vàng." },
        { image: img("donkey"), en: "Tim was a donkey. He was a bad donkey. He wasn’t kind.", vi: "Tim đóng con lừa. Đó là con lừa hư. Nó không tốt bụng." },
        { image: img("costume-friends"), en: "Rosy was a goose and Grace was a giraffe. They were kind.", vi: "Rosy đóng ngỗng và Grace đóng hươu cao cổ. Hai bạn rất tốt bụng." },
        { image: img("bow"), en: "At the end, our moms and dads were happy. It was a great day!", vi: "Cuối buổi, bố mẹ rất vui. Đó là một ngày tuyệt vời!" },
      ] },
      words: [
        w("play", "vở kịch", "play", "It was our school play.", "Đó là vở kịch của trường."),
        w("lion", "sư tử", "lion", "Billy was a lion.", "Billy đóng sư tử."),
        w("donkey", "con lừa", "donkey", "Tim was a donkey.", "Tim đóng con lừa."),
        w("goose", "con ngỗng", "goose", "Rosy was a goose.", "Rosy đóng con ngỗng."),
        w("giraffe", "hươu cao cổ", "giraffe", "Grace was a giraffe.", "Grace đóng hươu cao cổ."),
        w("costume", "trang phục", "costume", "The costume was yellow.", "Bộ trang phục màu vàng."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Who · Ai", title: "Billy was a lion", titleVi: "Billy đóng sư tử", formula: "Name + was + a + animal.",
          arrows: [["Billy is a lion.", "Billy was a lion.", "Chuyện đã qua: is → was."], ["lion", "a lion", "Một con: thêm a."]],
          en: "Say who was what.", vi: "Nói ai đã đóng vai gì.", image: img("lion"),
          examples: [["Billy was a lion.", "Billy đóng sư tử."], ["Rosy was a goose.", "Rosy đóng ngỗng."]] },
        { step: "Step 2 · What kind · Thế nào", title: "a bad donkey", titleVi: "con lừa hư", formula: "was + a + word + animal.",
          arrows: [["a donkey", "a bad donkey", "Từ tả đứng trước con vật."], ["a goose", "a kind goose", "a + tính từ + con vật."]],
          en: "The describing word goes before the animal.", vi: "Từ miêu tả đứng trước con vật.", images: [img("donkey"), img("goose")],
          examples: [["Tim was a bad donkey.", "Tim đóng con lừa hư."], ["Rosy was a kind goose.", "Rosy đóng con ngỗng tốt bụng."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Who was the lion?", titleVi: "Ai đóng sư tử?", formula: "Who was the + animal?\nName + was the + animal.",
          arrows: [["Billy was the lion.", "Who was the lion?", "Chưa biết ai: đổi tên thành Who."], ["a lion", "the lion", "Con sư tử đã nhắc đến: the."]],
          en: "Ask with Who.", vi: "Hỏi bằng Who.", image: img("play"),
          examples: [["Who was the lion? Billy was the lion.", "Ai đóng sư tử? Billy."]] },
      ], slides: [
        { step: 1, image: img("lion"), build: [["[who:Billy]", "Billy"], ["[be:was]", "đã là"], ["[key:a lion].", "một con sư tử"]], vi: "Billy đóng sư tử." },
        { step: 1, image: img("giraffe"), ask: { q: "[plain:Grace, a giraffe]", a: "[who:Grace] [be:was] [key:a giraffe]." }, vi: "Grace, hươu cao cổ.", aVi: "Grace đóng hươu cao cổ." },
        { step: 1, image: img("lion"), bad: "Billy was lion.", line: "[who:Billy] [be:was] [key:a lion].", vi: "Nhớ có a trước tên con vật." },
        { step: 2, image: img("donkey"), build: [["[who:Tim]", "Tim"], ["[be:was]", "đã là"], ["[plain:a]", "một"], ["[key:bad]", "hư"], ["[plain:donkey].", "con lừa"]], vi: "Tim đóng con lừa hư." },
        { step: 2, image: img("goose"), ask: { q: "[plain:Rosy, kind, goose]", a: "[who:Rosy] [be:was] [plain:a] [key:kind] [plain:goose]." }, vi: "Rosy, tốt bụng, ngỗng.", aVi: "Rosy đóng con ngỗng tốt bụng." },
        { step: 3, image: img("play"), build: [["[ask:Who]", "ai"], ["[be:was]", "đã là"], ["[plain:the lion]?", "con sư tử"]], vi: "Ai đóng sư tử?" },
        { step: 3, image: img("donkey"), ask: { q: "[ask:Who] [be:was] [plain:the donkey]?", a: "[who:Tim] [be:was] [plain:the donkey]." }, vi: "Ai đóng con lừa?", aVi: "Tim đóng con lừa." },
      ] },
      oops: { wrong: "Tim was a donkey bad.", right: "Tim was a bad donkey.", tip: "bad goes before donkey.", tipVi: "bad đứng trước donkey." },
    },

    /* ---------------- 6: listen, speak and write (p. 117) ---------------- */
    {
      id: "6", title: "Then and now", titleVi: "Hồi đó và bây giờ", sub: "Feelings, looks, writing", subVi: "Cảm xúc, ngoại hình, viết", page: "117", cols: 3, magnet: "plum", stop: img("brave"),
      flips: [
        ["books-floor", "My books were on the floor.", "Sách của mình đã ở trên sàn.", "books-shelf", "Now they’re on the shelf.", "Bây giờ chúng ở trên kệ."],
        ["dirty", "My plate was dirty.", "Đĩa của mình đã bẩn.", "plate-clean", "Now it’s clean.", "Bây giờ nó sạch."],
        ["mom-sad", "Mom wasn’t happy.", "Mẹ đã không vui.", "mom-happy", "Now she’s happy.", "Bây giờ mẹ vui."],
      ],
      listening: { title: "Who was it?", titleVi: "Đó là ai?", source: "Sentences written for this review. The book’s listening is on page 117.", sourceVi: "Câu nghe viết riêng cho trang ôn tập. Bài nghe của sách ở trang 117.", choices: ["lion", "donkey", "goose", "giraffe"], items: [
        { say: "He was a lion. He was very brave.", vi: "Bạn ấy đóng sư tử. Bạn ấy rất dũng cảm.", answer: "lion" },
        { say: "She was a goose. She was happy.", vi: "Bạn ấy đóng ngỗng. Bạn ấy rất vui.", answer: "goose" },
        { say: "She was a giraffe. She was scared.", vi: "Bạn ấy đóng hươu cao cổ. Bạn ấy sợ.", answer: "giraffe" },
        { say: "He was a donkey. He was angry.", vi: "Bạn ấy đóng con lừa. Bạn ấy giận.", answer: "donkey" },
      ] },
      writing: { title: "My friends and me", titleVi: "Bạn bè và mình", how: "Pick the words. Read your writing. Then write it in your notebook.", howVi: "Chọn từ, đọc bài của em, rồi chép vào vở.", lines: [
        { en: "Yesterday I was ___.", options: ["happy", "brave", "scared"] },
        { en: "My friend was ___ and kind.", options: ["happy", "quiet", "brave"] },
        { en: "We were at the ___ or at home.", options: ["park", "school", "beach"] },
        { en: "My friend’s hair is ___.", options: ["long", "short"] },
      ] },
      words: [
        w("scared", "sợ hãi", "scared", "She was scared.", "Bạn ấy đã sợ."),
        w("angry", "tức giận", "angry", "He was angry.", "Bạn ấy đã giận."),
        w("brave", "dũng cảm", "brave", "Billy was brave.", "Billy đã rất dũng cảm."),
        w("long hair", "tóc dài", "long-hair", "Grace has long hair.", "Grace có tóc dài."),
        w("short hair", "tóc ngắn", "short-hair", "Tim has short hair.", "Tim có tóc ngắn."),
        w("glasses", "kính mắt", "glasses", "Ben has glasses.", "Ben đeo kính."),
      ],
      grammar: { steps: [
        { step: "Step 1 · and · và", title: "happy and kind", titleVi: "vui và tốt bụng", formula: "was + word + and + word.",
          arrows: [["She was happy. She was kind.", "She was happy and kind.", "Gộp hai câu bằng and."], ["happy, kind", "happy and kind", "and nghĩa là và."]],
          en: "Use and to put two words together.", vi: "Dùng and để nối hai từ.", image: img("kind"),
          examples: [["She was happy and kind.", "Bạn ấy vui và tốt bụng."]] },
        { step: "Step 2 · or · hay", title: "a lion or a donkey?", titleVi: "sư tử hay con lừa?", formula: "Was he + a thing + or + a thing?",
          arrows: [["Was he a lion?", "Was he a lion or a donkey?", "Đưa hai lựa chọn, nối bằng or."], ["and", "or", "or nghĩa là hay là."]],
          en: "Use or to give a choice.", vi: "Dùng or để hỏi lựa chọn.", images: [img("lion"), img("donkey")],
          examples: [["Was he a lion or a donkey? He was a lion.", "Bạn ấy đóng sư tử hay lừa? Sư tử."]] },
        { step: "Step 3 · Then and now · Trước và nay", title: "was → is", titleVi: "đã → đang", formula: "Yesterday it was + word.\nNow it’s + word.",
          arrows: [["was", "is", "Chuyện bây giờ: dùng is."], ["messy", "neat", "Dọn xong thì gọn."]],
          en: "Yesterday: was. Now: is.", vi: "Hôm qua: was. Bây giờ: is.", images: [img("messy"), img("neat")],
          examples: [["Yesterday my room was messy. Now it’s neat.", "Hôm qua phòng mình bừa. Bây giờ gọn rồi."]] },
      ], slides: [
        { step: 1, image: img("kind"), build: [["[who:She]", "bạn ấy"], ["[be:was]", "đã"], ["[key:happy]", "vui"], ["[plain:and]", "và"], ["[key:kind].", "tốt bụng"]], vi: "Bạn ấy vui và tốt bụng." },
        { step: 1, image: img("brave"), ask: { q: "[plain:He was brave. He was happy.]", a: "[who:He] [be:was] [key:brave] [plain:and] [key:happy]." }, vi: "Gộp hai câu.", aVi: "Bạn ấy dũng cảm và vui." },
        { step: 2, image: img("lion"), build: [["[be:Was]", "đã là"], ["[who:he]", "bạn ấy"], ["[key:a lion]", "sư tử"], ["[plain:or]", "hay"], ["[key:a donkey]?", "con lừa"]], vi: "Bạn ấy đóng sư tử hay con lừa?" },
        { step: 2, image: img("goose"), ask: { q: "[be:Was] [who:she] [key:a goose] [plain:or] [key:a giraffe]?", a: "[who:She] [be:was] [key:a goose]." }, vi: "Ngỗng hay hươu cao cổ?", aVi: "Bạn ấy đóng ngỗng." },
        { step: 3, image: img("messy"), pair: ["Yesterday it was messy.", "Now it’s neat."], mark: "→", vi: "Hôm qua bừa, bây giờ gọn." },
        { step: 3, image: img("dirty"), ask: { q: "[plain:Yesterday: dirty. Now?]", a: "[who:Now it|be:’s] [key:clean]." }, vi: "Hôm qua bẩn. Bây giờ?", aVi: "Bây giờ nó sạch." },
      ] },
      oops: { wrong: "Now my room was neat.", right: "Now my room is neat.", tip: "Now: is.", tipVi: "Bây giờ thì dùng is." },
    },

    /* ---------------- 7: geography, the desert (pp. 118-119) ---------------- */
    {
      id: "7", title: "The desert", titleVi: "Sa mạc", sub: "Geography and a project", subVi: "Địa lí và làm mô hình", page: "118–119", cols: 3, magnet: "leaf", stop: img("desert"),
      reading: { title: "Grandpa’s desert photo", titleVi: "Ảnh sa mạc của ông", topic: "What was in the desert?", topicVi: "Ở sa mạc đã có gì?",
        source: "Written for this review. The book’s own text is on Student Book page 118.", sourceVi: "Bài đọc viết riêng cho trang ôn tập. Bài của sách ở trang 118.", paras: [
        { image: img("grandpa-desert"), en: "This is Grandpa’s old photo. He was in the desert.", vi: "Đây là ảnh cũ của ông. Ông đã ở sa mạc." },
        { image: img("sand"), en: "It was very hot. The sun was big and the sand was yellow.", vi: "Trời rất nóng. Mặt trời to và cát màu vàng." },
        { image: img("camel"), en: "His camel was tall. It was a good friend.", vi: "Con lạc đà của ông cao. Nó là bạn tốt." },
        { image: img("lizard"), en: "A little lizard was on a rock. It wasn’t scared.", vi: "Một chú thằn lằn nhỏ trên đá. Nó không sợ." },
        { image: img("desert-night"), en: "At night it was cold! The stars were very bright.", vi: "Ban đêm trời lạnh! Sao rất sáng." },
      ] },
      project: { title: "Make a desert scene", titleVi: "Làm mô hình sa mạc", image: img("project"), steps: [
        ["Put sand in a box.", "Đổ cát vào hộp."], ["Make a cactus and a palm tree with paper.", "Làm cây xương rồng và cây cọ bằng giấy."],
        ["Put a camel and a lizard on the sand.", "Đặt lạc đà và thằn lằn lên cát."], ["Say: It was hot. The sand was yellow.", "Nói: Trời nóng. Cát màu vàng."]] },
      words: [
        w("desert", "sa mạc", "desert", "The desert was hot.", "Sa mạc đã rất nóng."),
        w("sand", "cát", "sand", "The sand was yellow.", "Cát màu vàng."),
        w("camel", "lạc đà", "camel", "The camel was tall.", "Con lạc đà cao."),
        w("cactus", "xương rồng", "cactus", "The cactus was green.", "Cây xương rồng màu xanh."),
        w("lizard", "thằn lằn", "lizard", "The lizard was little.", "Con thằn lằn nhỏ."),
        w("palm tree", "cây cọ", "palm", "The palm tree was tall.", "Cây cọ rất cao."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Weather · Thời tiết", title: "It was hot", titleVi: "Trời đã nóng", formula: "It was + word.",
          arrows: [["It is hot.", "It was hot.", "Chuyện đã qua: is → was."], ["hot", "very hot", "very làm cho mạnh hơn."]],
          en: "It was hot or cold.", vi: "Trời nóng hay lạnh: It was.", images: [img("desert"), img("desert-night")],
          examples: [["It was very hot.", "Trời rất nóng."], ["At night it was cold.", "Ban đêm trời lạnh."]] },
        { step: "Step 2 · Many · Nhiều", title: "The camels were tall", titleVi: "Mấy con lạc đà cao", formula: "The + things + were + word.",
          arrows: [["The camel was tall.", "The camels were tall.", "Nhiều con: thêm s và dùng were."], ["star", "stars", "Nhiều ngôi sao."]],
          en: "Many: were.", vi: "Nhiều: dùng were.", images: [img("camel"), img("desert-night")],
          examples: [["The camels were tall.", "Lạc đà rất cao."], ["The stars were bright.", "Sao rất sáng."]] },
        { step: "Step 3 · No · Không", title: "It wasn’t cold", titleVi: "Trời không lạnh", formula: "It wasn’t + word.\nThey weren’t + word.",
          arrows: [["It was cold.", "It wasn’t cold.", "Phủ định: was → wasn’t."], ["They were sad.", "They weren’t sad.", "were → weren’t."]],
          en: "Say no with wasn’t and weren’t.", vi: "Nói không: wasn’t và weren’t.", images: [img("lizard"), img("sand")],
          examples: [["It wasn’t cold in the day.", "Ban ngày trời không lạnh."], ["The lizard wasn’t scared.", "Thằn lằn không sợ."]] },
      ], slides: [
        { step: 1, image: img("desert"), build: [["[who:It]", "trời"], ["[be:was]", "đã"], ["[key:hot].", "nóng"]], vi: "Trời đã nóng." },
        { step: 1, image: img("desert-night"), ask: { q: "[be:Was] [who:it] [key:hot] [plain:at night]?", a: "[plain:No,] [who:it] [be:wasn’t]. [who:It] [be:was] [key:cold]." }, vi: "Ban đêm có nóng không?", aVi: "Không. Trời lạnh." },
        { step: 2, image: img("camel"), pair: ["The camel was tall.", "The camels were tall."], mark: "→", vi: "Một con: was. Nhiều con: were." },
        { step: 2, image: img("desert-night"), build: [["[who:The stars]", "những ngôi sao"], ["[be:were]", "đã"], ["[key:bright].", "sáng"]], vi: "Sao rất sáng." },
        { step: 3, image: img("lizard"), build: [["[who:The lizard]", "con thằn lằn"], ["[be:wasn’t]", "đã không"], ["[key:scared].", "sợ"]], vi: "Con thằn lằn không sợ." },
        { step: 3, image: img("sand"), ask: { q: "[plain:Say no: The sand was blue.]", a: "[who:The sand] [be:wasn’t] [key:blue]." }, vi: "Nói phủ định: cát màu xanh.", aVi: "Cát không phải màu xanh." },
      ] },
      oops: { wrong: "The stars was bright.", right: "The stars were bright.", tip: "Many stars: were.", tipVi: "Nhiều ngôi sao: were." },
    },
  ];

  const questions = [
    /* lesson 1 */
    mc("1", "Look. Which word?", "wet", ["wet", "dry", "kind"], pic("wet")),
    mc("1", "Look. Which word?", "fridge", ["photo", "fridge", "floor"], pic("fridge")),
    mc("1", "Tim ___ wet.", "was", ["was", "are", "am"], pic("wet", { hint: "Yesterday, one boy." })),
    mc("1", "Grace ___ wet. She was dry.", "wasn’t", ["wasn’t", "was", "am not"], pic("dry")),
    mc("1", "Grace put her umbrella over Tim. She was ___.", "kind", ["kind", "bad", "wet"], pic("kind")),
    mc("1", "Pepper put the cake on the floor. Pepper was ___.", "bad", ["bad", "kind", "dry"], pic("bad")),
    tf("1", "In the story, it was a rainy day.", true, pic("story-1")),
    tf("1", "In the story, Tim was dry.", false, pic("story-2")),
    tf("1", "Grace had a big umbrella.", true, pic("story-3")),
    mc("1", "Where are the photos?", "on the fridge", ["on the fridge", "under the bed", "in the trash"], pic("fridge")),
    blank("1", "Write the word for a thing that keeps food cold: f _ _ _ _ _", "fridge", pic("fridge")),
    blank("1", "Write the word: p _ _ _ _", "photo", pic("photo")),
    order("1", "Grace was kind.", pic("kind")),
    order("1", "Look at this photo.", pic("photo")),
    /* lesson 2 */
    mc("2", "I ___ happy.", "was", ["was", "were", "are"], pic("you-happy", { hint: "I goes with was." })),
    mc("2", "They ___ happy.", "were", ["was", "were", "is"], pic("they-happy", { hint: "Many people." })),
    mc("2", "She ___ happy. She was sad.", "wasn’t", ["wasn’t", "weren’t", "was"], pic("sad")),
    mc("2", "We ___ cold. We were hot.", "weren’t", ["wasn’t", "weren’t", "were"], pic("hot")),
    mc("2", "___ you at the park?", "Were", ["Were", "Was", "Is"], pic("park")),
    mc("2", "Was she sad? Yes, she ___.", "was", ["was", "were", "wasn’t"], pic("sad")),
    mc("2", "Were they sad? No, they ___.", "weren’t", ["weren’t", "wasn’t", "weren’t not"], pic("they-happy")),
    tf("2", "“wasn’t” means “was not”.", true),
    tf("2", "We say “They was at home.”", false, pic("home")),
    tf("2", "“Was he hot?” is a question.", true, pic("hot")),
    blank("2", "It ___ cold yesterday. (be)", "was", pic("cold")),
    blank("2", "You ___ at the park. (be)", "were", pic("park")),
    order("2", "Were you happy?", pic("you-happy")),
    order("2", "He wasn’t sad.", pic("happy")),
    order("2", "They were at home.", pic("home")),
    /* lesson 3 */
    mc("3", "Look. The room is ___.", "messy", ["messy", "neat", "dry"], pic("messy")),
    mc("3", "Look. The room is ___.", "neat", ["messy", "neat", "dirty"], pic("neat")),
    mc("3", "Put the paper in the ___.", "trash", ["trash", "fridge", "floor"], pic("trash")),
    mc("3", "The plates ___ dirty.", "were", ["was", "were", "is"], pic("plates-dirty")),
    mc("3", "The room ___ messy yesterday.", "was", ["was", "were", "are"], pic("messy")),
    mc("3", "Yesterday it was messy. Now it ___ neat.", "is", ["is", "was", "were"], pic("neat")),
    mc("3", "Where was the trash?", "on the floor", ["on the floor", "on the fridge", "in the photo"], pic("trash")),
    tf("3", "A dirty plate is clean.", false, pic("plates-dirty")),
    tf("3", "“neat” and “messy” are opposites.", true, pic("neat")),
    blank("3", "The opposite of clean: d _ _ _ _", "dirty", pic("dirty")),
    blank("3", "We walk on the f _ _ _ _.", "floor", pic("floor")),
    order("3", "The house was so messy!", pic("messy")),
    order("3", "The floor was dirty.", pic("floor-dirty")),
    /* lesson 4 */
    mc("4", "Look. Which word?", "cube", ["cub", "cube", "cap"], pic("cube")),
    mc("4", "Look. Which word?", "cub", ["cub", "cube", "cape"], pic("cub")),
    mc("4", "Look. Which word?", "cape", ["cap", "cape", "tape"], pic("cape")),
    mc("4", "Look. Which word?", "tap", ["tap", "tape", "pip"], pic("tap")),
    mc("4", "Look. Which word?", "pine", ["pin", "pine", "pipe"], pic("pine")),
    mc("4", "Look. Which word?", "pipe", ["pip", "pipe", "pin"], pic("pipe")),
    mc("4", "cap + e = ___", "cape", ["cape", "cap", "cube"]),
    mc("4", "Which word has a long sound?", "tape", ["tap", "tape", "pip"]),
    mc("4", "Which word has a short sound?", "pin", ["pine", "pin", "pipe"]),
    tf("4", "The e at the end makes a long sound.", true),
    tf("4", "“cub” and “cube” sound the same.", false, pic("cub")),
    blank("4", "pip + e = ___", "pipe", pic("pipe")),
    blank("4", "Is it a cap? No, it’s a ___.", "cape", pic("cape")),
    order("4", "Is it a cap?", pic("cap")),
    /* lesson 5 */
    mc("5", "Who was the lion?", "Billy", ["Billy", "Tim", "Grace"], pic("lion")),
    mc("5", "Who was the donkey?", "Tim", ["Billy", "Tim", "Rosy"], pic("donkey")),
    mc("5", "Who was the goose?", "Rosy", ["Grace", "Billy", "Rosy"], pic("goose")),
    mc("5", "Who was the giraffe?", "Grace", ["Grace", "Rosy", "Tim"], pic("giraffe")),
    mc("5", "Tim was a bad ___.", "donkey", ["donkey", "lion", "goose"], pic("donkey")),
    mc("5", "Billy ___ a lion.", "was", ["was", "were", "are"], pic("lion")),
    mc("5", "Rosy and Grace ___ kind.", "were", ["was", "were", "is"], pic("costume-friends")),
    tf("5", "In the play, Billy was very quiet.", false, pic("lion")),
    tf("5", "At the end, the moms and dads were happy.", true, pic("bow")),
    tf("5", "The donkey was kind.", false, pic("donkey")),
    blank("5", "Put on a c _ _ _ _ _ _ to be a lion.", "costume", pic("costume")),
    blank("5", "It was our school p _ _ _.", "play", pic("play")),
    order("5", "Tim was a bad donkey.", pic("donkey")),
    order("5", "Who was the lion?", pic("lion")),
    /* lesson 6 */
    mc("6", "Look. He was ___.", "angry", ["angry", "scared", "brave"], pic("angry")),
    mc("6", "Look. She was ___.", "scared", ["brave", "scared", "angry"], pic("scared")),
    mc("6", "Look. Grace has ___.", "long hair", ["long hair", "short hair", "glasses"], pic("long-hair")),
    mc("6", "Look. Ben has ___.", "glasses", ["long hair", "glasses", "a cap"], pic("glasses")),
    mc("6", "She was happy ___ kind.", "and", ["and", "or", "was"], pic("kind")),
    mc("6", "Was he a lion ___ a donkey?", "or", ["and", "or", "were"], pic("lion")),
    mc("6", "Yesterday my room was messy. Now it ___ neat.", "is", ["was", "is", "were"], pic("neat")),
    tf("6", "We use “or” to give a choice.", true),
    tf("6", "“Now” goes with “was”.", false),
    blank("6", "Billy wasn’t scared. He was b _ _ _ _.", "brave", pic("brave")),
    order("6", "She was happy and kind.", pic("kind")),
    order("6", "Now my room is neat.", pic("neat")),
    /* lesson 7 */
    mc("7", "Look. It is a ___.", "camel", ["camel", "donkey", "lion"], pic("camel")),
    mc("7", "Look. It is a ___.", "cactus", ["cactus", "palm tree", "pine"], pic("cactus")),
    mc("7", "Look. It is a ___.", "lizard", ["lizard", "goose", "cub"], pic("lizard")),
    mc("7", "In the desert it ___ very hot.", "was", ["was", "were", "are"], pic("desert")),
    mc("7", "The stars ___ bright.", "were", ["was", "were", "is"], pic("desert-night")),
    mc("7", "At night the desert was ___.", "cold", ["hot", "cold", "wet"], pic("desert-night")),
    mc("7", "The sand was ___.", "yellow", ["yellow", "blue", "wet"], pic("sand")),
    tf("7", "Grandpa’s camel was little.", false, pic("camel")),
    tf("7", "The lizard wasn’t scared.", true, pic("lizard")),
    blank("7", "A very hot, dry place: d _ _ _ _ _", "desert", pic("desert")),
    blank("7", "The camel walks on the s _ _ _.", "sand", pic("sand")),
    order("7", "The sand was yellow.", pic("sand")),
    order("7", "It was very hot.", pic("desert")),
    /* mixed */
    mc("mix", "Tim and Grace ___ at the park.", "were", ["was", "were", "is"], pic("park")),
    mc("mix", "Which word has a long sound?", "cube", ["cub", "cube", "cap"]),
    mc("mix", "Yesterday the floor was ___. There was trash on it.", "dirty", ["dirty", "neat", "dry"], pic("floor-dirty")),
    order("mix", "I was at home.", pic("home")),
  ];

  /* the big review puts twelve photos back on the fridge, one per right answer */
  const at = (word, vi, name, line) => ({ word, vi, image: img(name), line });

  window.PEA_UNIT = {
    meta: {
      id: "ff2-unit14-fridge-photos", title: "The Photo Fridge", titleWords: ["The", "Photo", "Fridge"],
      course: "Family and Friends 2 · Unit 14 · Look at the photos!",
    },
    design: {
      concept: "the family fridge door covered in photos: every lesson is a fruit magnet, and each photo tells what the day was like",
      navigation: "seven fruit magnets on a white enamel fridge door, one per lesson, each magnet ticked when all its word photos have been listened to; then the empty door, the question tin and the games",
      signature: "turn the photo over: the front says Yesterday it was messy, the back says Now it’s neat; word photos develop from faded to full colour once heard; the big review puts twelve photos back on the fridge door",
      fonts: ["Cherry Bomb One", "Nunito", "Patrick Hand"],
      palette: ["#6d28d9", "#ffd23f", "#17695f", "#c5f0a4", "#c2431d", "#f1f8f6"],
      motifs: ["fridge magnets", "photo prints with white edges", "alphabet magnet letters", "kitchen tiles", "handwritten photo captions"],
    },
    theme: {
      colors: { deep: "#6d28d9", accent1: "#ffd23f", accent2: "#17695f", accent3: "#c5f0a4", accent4: "#c2431d", paper: "#f1f8f6", ink: "#1f2a30", sky: "#cfeee6" },
    },
    hero: {
      image: img("hero"), alt: "Rosy and Grandma look at photos stuck on the kitchen fridge", focus: "50% 45%",
      line: "Every photo tells a story. Say how it was!", lineVi: "Mỗi bức ảnh kể một câu chuyện. Hãy nói lúc đó thế nào!",
      start: "Open the fridge door",
    },
    guide: { name: "Pepper", image: img("pepper"), alt: "Pepper, a little white puppy with a red collar", hello: "I’m Pepper. I was a bad puppy! Help me put the photos back.", helloVi: "Mình là Pepper. Mình đã nghịch quá! Giúp mình dán ảnh lại nhé." },
    lessons,
    final: {
      intro: "Go through every lesson again, then answer to put the photos back on the fridge.", introVi: "Ôn lại từng bài, rồi trả lời để dán ảnh lên tủ lạnh.",
      stop: img("fridge"),
      summary: [
        { lesson: "Look at this photo!", lessonVi: "Nhìn bức ảnh này!", cue: "Look at this photo!", cueVi: "Nhìn bức ảnh này!", reply: "Tim was wet. Grace was dry.", replyVi: "Tim bị ướt. Grace khô ráo.", key: "He / She / It + was", keyVi: "Một người, một vật: was" },
        { lesson: "Was or were?", lessonVi: "Was hay were?", cue: "Were they sad?", cueVi: "Họ có buồn không?", reply: "No, they weren’t.", replyVi: "Không.", key: "I, he, she, it: was. You, we, they: were.", keyVi: "Một: was. Nhiều và you: were." },
        { lesson: "So messy!", lessonVi: "Bừa bộn quá!", cue: "How was the room?", cueVi: "Căn phòng thế nào?", reply: "It was messy. Now it’s neat.", replyVi: "Nó bừa. Bây giờ gọn rồi.", key: "was = then, is = now", keyVi: "was là lúc trước, is là bây giờ" },
        { lesson: "Magic e", lessonVi: "Chữ e thần kỳ", cue: "cub, tap, pip, cap, pin", cueVi: "Âm ngắn", reply: "cube, tape, pipe, cape, pine", replyVi: "Âm dài", key: "+ e: long sound", keyVi: "Thêm e: âm dài" },
        { lesson: "Our school play", lessonVi: "Vở kịch ở trường", cue: "Who was the lion?", cueVi: "Ai đóng sư tử?", reply: "Billy was the lion.", replyVi: "Billy đóng sư tử.", key: "Name + was a + animal", keyVi: "Ai đóng con gì" },
        { lesson: "Then and now", lessonVi: "Hồi đó và bây giờ", cue: "Was he brave or scared?", cueVi: "Bạn ấy dũng cảm hay sợ?", reply: "He was brave and happy.", replyVi: "Bạn ấy dũng cảm và vui.", key: "and = và, or = hay", keyVi: "and để nối, or để chọn" },
        { lesson: "The desert", lessonVi: "Sa mạc", cue: "Was it hot in the desert?", cueVi: "Sa mạc có nóng không?", reply: "Yes, it was. At night it was cold.", replyVi: "Có. Ban đêm thì lạnh.", key: "It was · They were", keyVi: "Một: was. Nhiều: were." },
      ],
      stories: [{ title: "The photos on the fridge", titleVi: "Những bức ảnh trên tủ lạnh", right: ["Grandma"], lines: lessons[0].story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "fog",
      items: [
        at("wet", "ướt", "wet", "Tim was wet."), at("kind", "tốt bụng", "kind", "Grace was kind."), at("they were happy", "họ vui", "they-happy", "They were happy."),
        at("sad", "buồn", "sad", "She wasn’t happy."), at("messy", "bừa bộn", "messy", "The room was messy."), at("plates", "đĩa bẩn", "plates-dirty", "The plates were dirty."),
        at("cube", "khối vuông", "cube", "It’s a cube."), at("cape", "áo choàng", "cape", "It’s a cape."), at("lion", "sư tử", "lion", "Billy was a lion."),
        at("goose", "con ngỗng", "goose", "Rosy was a goose."), at("brave", "dũng cảm", "brave", "He was brave."), at("camel", "lạc đà", "camel", "The camel was tall."),
      ],
      board: "Photos on the door: {n} of {total}", boardVi: "Đã dán {n}/{total} ảnh",
      got: "Click! The “{word}” photo is on the fridge.", gotVi: "Đúng rồi! Ảnh “{vi}” đã lên tủ lạnh.",
      all: "The fridge is full of memories!", allVi: "Tủ lạnh đầy ắp kỷ niệm!",
      some: "Keep going!", someVi: "Tiếp tục nào!", again: "Take the photos down", againVi: "Gỡ ảnh và làm lại",
      how: "Answer to stick one more photo on the door.", finish: "All done", cheerAll: "Wonderful memories!", cheerSome: "Good try!",
    },
    questions,
  };
})();
