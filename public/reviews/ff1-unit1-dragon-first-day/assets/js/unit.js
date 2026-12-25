/* Dragon First Day, Family and Friends 1 (Cali Book 1) Unit 1 “What’s this?” (Student Book pages 8–13).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/storybook.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 1): school supplies (pen, eraser, pencil, ruler, book);
   What’s this? It’s a / an + object; the song “Open the book!” with bag, folder, door, window, bookcase; initial A–D (apple,
   bird, cat, dog); Emma’s description of her school bag with objects and colours; listening for school things, asking about
   things in a bag and counting the words in a sentence (My school things).
   The Student Book pages were not available as text, so the story (Ember the little dragon’s first day), the action lines for
   the song, the A–D chant, Emma’s text and the listening lines are our own short texts built from those words. The book’s song
   is named by its title only: its words are not copied here. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras.
     extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* midnight velvet (deep, and the lighter velvet of the page), gold leaf, Ember's amethyst, rose, ruby, vellum */
  const colors = { deep: "#0b0613", accent1: "#e8b84a", accent2: "#7b4bc9", accent3: "#f0a6c0", accent4: "#a3304a", paper: "#fbf4e2", ink: "#24163a", velvet: "#2a1745", sapphire: "#2c5aa0", jade: "#8fd3b6" };

  const story = {
    title: "Ember’s first day", titleVi: "Ngày đầu đi học của Ember", right: ["Ember"],
    panels: [
      { image: img("story-1"), alt: "Rosy and Tim meet Ember, a little purple dragon with a backpack, at the golden gate of their storybook school", lines: [
        ["Rosy", "Hello! I’m Rosy. This is Tim.", "Xin chào! Mình là Rosy. Đây là Tim."],
        ["Ember", "Hello! I’m Ember. It’s my first day!", "Xin chào! Mình là Ember. Hôm nay là ngày đầu tiên mình đi học!"]] },
      { image: img("story-2"), alt: "In the classroom Ember opens an empty pencil case; Rosy holds up a pen", lines: [
        ["Ember", "Oh no! My pencil case is empty!", "Ôi không! Hộp bút của mình trống trơn!"],
        ["Rosy", "Look, Ember. What’s this?", "Nhìn này, Ember. Đây là gì?"],
        ["Ember", "It’s a pen!", "Đó là một cây bút!"]] },
      { image: img("story-3"), alt: "Tim gives Ember a pink eraser; Ember holds it up happily", lines: [
        ["Tim", "Here you are. It’s an eraser.", "Của bạn đây. Đó là một cục tẩy."],
        ["Ember", "Thank you, Tim!", "Cảm ơn Tim!"]] },
      { image: img("story-4"), alt: "Rosy gives a pencil and a ruler; Ember holds a book upside down and everyone laughs", lines: [
        ["Rosy", "A pencil and a ruler. Here you are.", "Một cây bút chì và một cây thước. Của bạn đây."],
        ["Ember", "Thank you! And what’s this?", "Cảm ơn bạn! Còn đây là gì?"],
        ["Tim", "It’s a book, Ember! Open the book!", "Đó là quyển sách đó Ember! Mở sách ra nào!"]] },
    ],
  };

  /* the things Ember asks about (Lesson 2's magic question): word, article, Vietnamese, picture */
  const THINGS = [["pen", "a", "một cây bút", "pen"], ["eraser", "an", "một cục tẩy", "eraser"], ["pencil", "a", "một cây bút chì", "pencil"],
    ["ruler", "a", "một cây thước", "ruler"], ["book", "a", "một quyển sách", "book"], ["pencil case", "a", "một cái hộp bút", "pencil-case"],
    ["apple", "an", "một quả táo", "apple"], ["bag", "a", "một cái cặp", "bag"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 8) ---------- */
    {
      id: "1", title: "Ember’s first day", titleVi: "Ngày đầu đi học của Ember", sub: "A little dragon comes to school with an empty pencil case.", subVi: "Một chú rồng nhỏ đến trường với hộp bút trống trơn.",
      stop: img("story-1"), page: 8, cols: 3,
      words: [
        w("pen", "cây bút", "pen", "It’s a pen.", "Đó là một cây bút.", { zoom: [50, 30, 2.6] }),
        w("eraser", "cục tẩy", "eraser", "It’s an eraser.", "Đó là một cục tẩy.", { zoom: [42, 50, 2.4] }),
        w("pencil", "bút chì", "pencil", "It’s a pencil.", "Đó là một cây bút chì.", { zoom: [74, 50, 2.6] }),
        w("ruler", "thước kẻ", "ruler", "It’s a ruler.", "Đó là một cây thước.", { zoom: [30, 52, 2.5] }),
        w("book", "quyển sách", "book", "It’s a book.", "Đó là một quyển sách.", { zoom: [52, 40, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Hello · Chào", title: "Hello, I’m Ember.", titleVi: "Xin chào, mình là Ember.", formula: "Hello, + I’m + name.",
          arrows: [["I am", "I’m", "Viết ngắn: I’m."], ["name", "Ember", "Điền tên của em vào chỗ name."]],
          en: "Say hello and your name.", vi: "Chào và nói tên của em.", image: img("story-1"),
          examples: [["Hello! I’m Rosy. This is Tim.", "Xin chào! Mình là Rosy. Đây là Tim."], ["Hello! I’m Ember.", "Xin chào! Mình là Ember."]] },
        { step: "Step 2 · Ask · Hỏi", title: "What’s this? It’s a pen.", titleVi: "Đây là gì? Đó là một cây bút.", formula: "What’s + this? → It’s + a + thing.",
          arrows: [["What is", "What’s", "Viết ngắn: What’s."], ["thing", "a pen", "Một đồ vật: thêm a phía trước."]],
          en: "Ask about a thing and say what it is.", vi: "Hỏi về một đồ vật và nói đó là gì.", image: img("story-2"),
          examples: [["Look, Ember. What’s this?", "Nhìn này, Ember. Đây là gì?"], ["It’s a pen!", "Đó là một cây bút!"]] },
        { step: "Step 3 · Give · Đưa", title: "Here you are. Thank you!", titleVi: "Của bạn đây. Cảm ơn bạn!", formula: "Here you are. → Thank you!",
          arrows: [["It’s an eraser.", "Here you are. It’s an eraser.", "Đưa đồ cho bạn: nói Here you are."], ["Here you are.", "Thank you!", "Được đưa đồ thì nói cảm ơn."]],
          en: "Say Here you are when you give something.", vi: "Nói Here you are khi đưa đồ cho bạn.", image: img("story-3"),
          examples: [["Here you are. It’s an eraser.", "Của bạn đây. Đó là một cục tẩy."], ["Thank you, Tim!", "Cảm ơn Tim!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Hello!", build: [["[plain:Hello!]", "xin chào"], ["[who:I’m]", "mình là"], ["[key:Ember].", "Ember"]], vi: "Xin chào! Mình là Ember." },
        { step: 1, pair: ["I’m", "I am"], vi: "I’m là cách viết ngắn của I am.", say: "I’m. I am." },
        { step: 2, image: img("story-2"), top: "Ask", build: [["[ask:What’s]", "cái gì"], ["[who:this]?", "đây"]], vi: "Đây là gì?" },
        { step: 2, image: img("pen"), top: "Answer", build: [["[who:It’s]", "đó là"], ["[key:a]", "một"], ["[plain:pen]!", "cây bút"]], vi: "Đó là một cây bút!" },
        { step: 3, image: img("story-3"), top: "Give", line: "[plain:Here you are.]", line2: "[plain:Thank you!]", vi: "Của bạn đây. Cảm ơn bạn!" },
        { step: 3, image: img("story-4"), top: "Give", build: [["[plain:A pencil]", "một cây bút chì"], ["[plain:and]", "và"], ["[plain:a ruler].", "một cây thước"]], vi: "Một cây bút chì và một cây thước." },
        { step: 2, image: img("book"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [key:a] [plain:book]." }, vi: "Đây là gì?", aVi: "Đó là một quyển sách." },
        { step: 3, image: img("eraser"), ask: { q: "[plain:Here you are.]", a: "[plain:Thank you!]" }, vi: "Bạn đưa cục tẩy cho em. Em nói gì?", aVi: "Cảm ơn bạn!" },
      ] },
      story,
      oops: { wrong: "What this?", right: "What’s this?", tip: "Don’t forget ’s: What’s = What is.", tipVi: "Đừng quên ’s: What’s = What is." },
    },

    /* ---------- Lesson 2 · Grammar (page 9) ---------- */
    {
      id: "2", title: "What’s this?", titleVi: "Đây là gì?", sub: "Ember asks about everything: a or an?", subVi: "Ember hỏi về mọi thứ: a hay an?",
      stop: img("what-this"), page: 9, cols: 4,
      words: [
        w("What’s this?", "Đây là gì?", "what-this", "What’s this, Ember?", "Đây là gì vậy Ember?", { say: "What’s this?" }),
        w("It’s a pencil.", "Đó là một cây bút chì.", "its-a", "It’s a pencil. It’s yellow.", "Đó là một cây bút chì. Nó màu vàng.", { say: "It’s a pencil." }),
        w("It’s an eraser.", "Đó là một cục tẩy.", "its-an", "It’s an eraser. It’s pink.", "Đó là một cục tẩy. Nó màu hồng.", { say: "It’s an eraser." }),
        w("pencil case", "hộp bút", "pencil-case", "It’s a pencil case.", "Đó là một cái hộp bút."),
      ],
      grammar: { title: "What’s this? It’s a / an …", titleVi: "Đây là gì? Đó là một …", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s this?", titleVi: "Đây là gì?", formula: "What’s + this?",
          arrows: [["What is", "What’s", "Viết ngắn: What is → What’s."], ["What’s this", "What’s this?", "Câu hỏi kết thúc bằng dấu ?"]],
          en: "Point and ask What’s this?", vi: "Chỉ vào đồ vật và hỏi What’s this?", image: img("what-this"),
          examples: [["What’s this?", "Đây là gì?"], ["What’s this, Ember?", "Đây là gì vậy Ember?"]] },
        { step: "Step 2 · a · Một", title: "It’s a pencil.", titleVi: "Đó là một cây bút chì.", formula: "It’s + a + thing.",
          arrows: [["It is", "It’s", "Viết ngắn: It is → It’s."], ["pencil", "a pencil", "Một đồ vật: thêm a phía trước."], ["ruler", "a ruler", "Từ bắt đầu bằng b, c, d, p, r … → dùng a."]],
          en: "Say a before one thing.", vi: "Dùng a trước một đồ vật.", images: [img("pencil"), img("ruler"), img("book")],
          examples: [["It’s a pencil.", "Đó là một cây bút chì."], ["It’s a ruler.", "Đó là một cây thước."], ["It’s a book.", "Đó là một quyển sách."]] },
        { step: "Step 3 · an · Một", title: "It’s an eraser.", titleVi: "Đó là một cục tẩy.", formula: "It’s + an + thing (a, e, i, o, u).",
          arrows: [["a eraser", "an eraser", "eraser bắt đầu bằng e → dùng an."], ["a apple", "an apple", "apple bắt đầu bằng a → dùng an."]], fix: [0, 1],
          en: "Say an before a, e, i, o, u.", vi: "Dùng an trước từ bắt đầu bằng a, e, i, o, u.", images: [img("eraser"), img("apple")],
          examples: [["It’s an eraser.", "Đó là một cục tẩy."], ["It’s an apple.", "Đó là một quả táo."]] },
        { step: "Step 4 · Answer · Đáp", title: "What’s this? It’s a book.", titleVi: "Đây là gì? Đó là một quyển sách.", formula: "What’s this? → It’s + a / an + thing.",
          arrows: [["What’s this?", "It’s a book.", "Trả lời bằng It’s + a / an + đồ vật."], ["It’s book.", "It’s a book.", "Đừng quên a hoặc an."]], fix: [1],
          en: "Answer with It’s a … or It’s an ….", vi: "Trả lời bằng It’s a … hoặc It’s an ….", image: img("its-a"),
          examples: [["What’s this? It’s a book.", "Đây là gì? Đó là một quyển sách."], ["What’s this? It’s an eraser.", "Đây là gì? Đó là một cục tẩy."]] },
      ], slides: [
        { step: 1, image: img("what-this"), top: "Ask", build: [["[ask:What’s]", "cái gì"], ["[who:this]?", "đây"]], vi: "Đây là gì?" },
        { step: 1, pair: ["What’s", "What is"], vi: "What’s là cách viết ngắn của What is.", say: "What’s. What is." },
        { step: 2, image: img("pencil"), top: "a", build: [["[who:It’s]", "đó là"], ["[key:a]", "một"], ["[plain:pencil].", "cây bút chì"]], vi: "Đó là một cây bút chì." },
        { step: 2, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 3, images: [img("pencil"), img("eraser")], top: "a or an", line: "[key:a] [plain:pencil]", line2: "[key:an] [plain:eraser]", vi: "a pencil nhưng an eraser." },
        { step: 3, image: img("eraser"), top: "an", build: [["[who:It’s]", "đó là"], ["[key:an]", "một"], ["[plain:eraser].", "cục tẩy"]], vi: "Đó là một cục tẩy." },
        { step: 3, bad: "It’s a eraser.", line: "[who:It’s] [key:an] [plain:eraser].", vi: "eraser bắt đầu bằng e → an eraser." },
        { step: 4, image: img("book"), top: "Ask and answer", line: "[ask:What’s] [who:this]?", line2: "[who:It’s] [key:a] [plain:book].", vi: "Đây là gì? Đó là một quyển sách." },
        { step: 4, bad: "It’s book.", line: "[who:It’s] [key:a] [plain:book].", vi: "Đừng quên a." },
        { step: 3, image: img("apple"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [key:an] [plain:apple]." }, vi: "Đây là gì? a hay an?", aVi: "Đó là một quả táo." },
        { step: 2, image: img("ruler"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [key:a] [plain:ruler]." }, vi: "Đây là gì?", aVi: "Đó là một cây thước." },
      ] },
      /* the magic question: pick a thing under Ember's velvet cloth, choose a or an, then hear the whole answer */
      builder: {
        how: "Pick a thing. Choose a or an, then tap the lines to hear them.", howVi: "Chọn một đồ vật. Chọn a hay an, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a thing", labelVi: "Chọn một đồ vật", options: THINGS.map(([label, , , pic]) => ({ label, image: img(pic) })) }],
        rows: THINGS.map(([thing, art, tv, pic], i) => ({ pick: [i], q: "[ask:What’s] [who:this]?", a: `[who:It’s] [key:${art}] [plain:${thing}].`,
          qVi: "Đây là gì?", aVi: `Đó là ${tv}.`, image: img(pic), tag: art })),
        legend: [["ask", "What"], ["who", "this / It"], ["key", "a / an"], ["plain", "the thing"]],
        askLabel: "Ember asks", askLabelVi: "Ember hỏi", answerLabel: "You say", answerLabelVi: "Em trả lời",
      },
      oops: { wrong: "It’s a eraser.", right: "It’s an eraser.", tip: "eraser starts with e: say an eraser.", tipVi: "eraser bắt đầu bằng chữ e nên nói an eraser." },
    },

    /* ---------- Lesson 3 · Song and words (page 10) ---------- */
    {
      id: "3", title: "Open the book!", titleVi: "Mở sách ra nào!", sub: "Things in the classroom, and the song Open the book!", subVi: "Đồ vật trong lớp học và bài hát Open the book!",
      stop: img("song-1"), page: 10, cols: 3,
      words: [
        w("bag", "cái cặp", "bag", "It’s a bag.", "Đó là một cái cặp."),
        w("folder", "bìa đựng giấy", "folder", "Open the folder!", "Mở bìa đựng giấy ra!"),
        w("door", "cửa ra vào", "door", "Open the door!", "Mở cửa ra!"),
        w("window", "cửa sổ", "window", "Close the window!", "Đóng cửa sổ lại!"),
        w("bookcase", "tủ sách", "bookcase", "It’s a bookcase.", "Đó là một cái tủ sách."),
      ],
      song: {
        title: "Open the book!", titleVi: "Mở sách ra nào!", page: 10,
        note: "Play the song from the Student Book (page 10). Its words are not printed here.", noteVi: "Mở bài hát trong sách học sinh (trang 10). Lời bài hát không in ở đây.",
        listenFor: ["bag", "folder", "door", "window", "bookcase"],
        actionsImage: img("song-2"),
        /* our own action lines to do after the song, made from its title and the lesson's words */
        actions: [
          ["Open the book!", "Mở sách ra!", "book"], ["Open the bag!", "Mở cặp ra!", "bag"], ["Open the folder!", "Mở bìa đựng giấy ra!", "folder"],
          ["Close the door!", "Đóng cửa lại!", "door"], ["Close the window!", "Đóng cửa sổ lại!", "window"], ["Look at the bookcase!", "Nhìn tủ sách kìa!", "bookcase"]],
        source: "The action lines are our own, made from the song’s title and its words (the book’s song is not copied here).",
        sourceVi: "Các câu hành động do chúng mình tự viết từ tên bài hát và các từ của bài.",
      },
      grammar: { title: "Open the …! / Close the …!", titleVi: "Mở … ra! / Đóng … lại!", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s this? It’s a window.", titleVi: "Đây là gì? Đó là cửa sổ.", formula: "What’s this? → It’s + a + thing.",
          arrows: [["thing", "a window", "Một đồ vật: a + tên đồ vật."], ["a bookcase", "It’s a bookcase.", "Trả lời đủ câu: It’s a …"]],
          en: "Ask and answer about things in the classroom.", vi: "Hỏi và đáp về đồ vật trong lớp.", images: [img("window"), img("bookcase")],
          examples: [["What’s this? It’s a window.", "Đây là gì? Đó là cửa sổ."], ["It’s a bookcase.", "Đó là một cái tủ sách."]] },
        { step: "Step 2 · Open · Mở", title: "Open the book!", titleVi: "Mở sách ra!", formula: "Open + the + thing!",
          arrows: [["book", "the book", "Đồ vật cả lớp đều thấy → the."], ["Open the door", "Open the door!", "Câu ra lệnh: dấu ! ở cuối."]],
          en: "Tell a friend what to open.", vi: "Bảo bạn mở một đồ vật.", images: [img("book"), img("door")],
          examples: [["Open the book!", "Mở sách ra!"], ["Open the door!", "Mở cửa ra!"]] },
        { step: "Step 3 · Close · Đóng", title: "Close the window!", titleVi: "Đóng cửa sổ lại!", formula: "Close + the + thing!",
          arrows: [["Open the window!", "Close the window!", "Ngược lại với open là close."], ["Close a door!", "Close the door!", "Đồ vật trong lớp mình: dùng the."]], fix: [1],
          en: "Close is the opposite of open.", vi: "Close là ngược lại với open.", images: [img("window"), img("folder")],
          examples: [["Close the window!", "Đóng cửa sổ lại!"], ["Close the folder!", "Đóng bìa đựng giấy lại!"]] },
      ], slides: [
        { step: 1, image: img("window"), top: "Ask", line: "[ask:What’s] [who:this]?", line2: "[who:It’s] [key:a] [plain:window].", vi: "Đây là gì? Đó là cửa sổ." },
        { step: 1, image: img("bookcase"), top: "Answer", build: [["[who:It’s]", "đó là"], ["[key:a]", "một"], ["[plain:bookcase].", "tủ sách"]], vi: "Đó là một cái tủ sách." },
        { step: 2, image: img("book"), top: "Open!", build: [["[be:Open]", "mở"], ["[key:the]", "cái"], ["[plain:book]!", "quyển sách"]], vi: "Mở sách ra!" },
        { step: 2, image: img("door"), top: "Open!", line: "[be:Open] [key:the] [plain:door]!", vi: "Mở cửa ra!" },
        { step: 3, images: [img("door"), img("window")], top: "Open or close", line: "[be:Open] [key:the] [plain:door]!", line2: "[be:Close] [key:the] [plain:window]!", vi: "Mở cửa ra! Đóng cửa sổ lại!" },
        { step: 3, image: img("window"), top: "Close!", build: [["[be:Close]", "đóng"], ["[key:the]", "cái"], ["[plain:window]!", "cửa sổ"]], vi: "Đóng cửa sổ lại!" },
        { step: 3, bad: "Close a door!", line: "[be:Close] [key:the] [plain:door]!", vi: "Cửa của lớp mình: dùng the." },
        { step: 2, image: img("bag"), ask: { q: "[plain:Mở cặp ra!]", a: "[be:Open] [key:the] [plain:bag]!" }, vi: "Nói bằng tiếng Anh.", aVi: "Mở cặp ra!" },
        { step: 3, image: img("folder"), ask: { q: "[plain:Đóng bìa lại!]", a: "[be:Close] [key:the] [plain:folder]!" }, vi: "Nói bằng tiếng Anh.", aVi: "Đóng bìa đựng giấy lại!" },
      ] },
      oops: { wrong: "Open book!", right: "Open the book!", tip: "Say the before the thing.", tipVi: "Nhớ nói the trước đồ vật." },
    },

    /* ---------- Lesson 4 · Phonics: A to D (page 11) ---------- */
    {
      id: "4", title: "A, B, C, D", titleVi: "Chữ A, B, C, D", sub: "The first letters and their sounds: apple, bird, cat, dog.", subVi: "Bốn chữ cái đầu tiên và âm của chúng: apple, bird, cat, dog.",
      stop: img("chant"), page: 11, cols: 4,
      words: [
        w("apple", "quả táo", "apple", "A, a, apple!", "A, a, quả táo!", { letter: "A" }),
        w("bird", "con chim", "bird", "B, b, bird!", "B, b, con chim!", { letter: "B" }),
        w("cat", "con mèo", "cat", "C, c, cat!", "C, c, con mèo!", { letter: "C" }),
        w("dog", "con chó", "dog", "D, d, dog!", "D, d, con chó!", { letter: "D" }),
      ],
      chant: {
        title: "A is for apple", titleVi: "A là quả táo", image: img("chant"),
        lines: [["A, a, apple! It’s an apple.", "A, a, quả táo! Đó là một quả táo.", "apple"], ["B, b, bird! It’s a bird.", "B, b, con chim! Đó là một con chim.", "bird"],
          ["C, c, cat! It’s a cat.", "C, c, con mèo! Đó là một con mèo.", "cat"], ["D, d, dog! It’s a dog.", "D, d, con chó! Đó là một con chó.", "dog"]],
        note: "Our own chant with the lesson’s A–D words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các từ A–D của bài.",
      },
      grammar: { title: "Letters and sounds", titleVi: "Chữ cái và âm", steps: [
        { step: "Step 1 · Letters · Chữ cái", title: "A a, B b, C c, D d", titleVi: "Chữ hoa và chữ thường", formula: "big letter + small letter",
          arrows: [["A", "a", "Chữ hoa A → chữ thường a."], ["B", "b", "Chữ hoa B → chữ thường b."], ["C, D", "c, d", "c và d cũng có chữ hoa và chữ thường."]],
          en: "Every letter has a big and a small shape.", vi: "Mỗi chữ cái có chữ hoa và chữ thường.", images: [img("apple"), img("bird")],
          examples: [["A a, B b, C c, D d", "Chữ A, B, C, D"]] },
        { step: "Step 2 · Sounds · Âm", title: "a, apple; b, bird", titleVi: "a như apple, b như bird", formula: "letter + sound + word",
          arrows: [["a", "apple", "a đọc như đầu từ apple."], ["b", "bird", "b đọc như đầu từ bird."], ["c", "cat", "c đọc là /k/ như cat."], ["d", "dog", "d đọc như đầu từ dog."]],
          en: "Say the sound, then the word.", vi: "Đọc âm trước, rồi đọc cả từ.", images: [img("cat"), img("dog")],
          examples: [["a, a, apple", "a, a, quả táo"], ["b, b, bird", "b, b, con chim"], ["c, c, cat", "c, c, con mèo"], ["d, d, dog", "d, d, con chó"]] },
        { step: "Step 3 · a or an · a hay an", title: "It’s an apple. It’s a dog.", titleVi: "Đó là một quả táo. Đó là một con chó.", formula: "It’s + an + apple → It’s + a + bird",
          arrows: [["a apple", "an apple", "apple bắt đầu bằng a → an."], ["bird", "a bird", "b, c, d → dùng a."]], fix: [0],
          en: "apple starts with a: say an apple.", vi: "apple bắt đầu bằng a nên nói an apple.", images: [img("apple"), img("dog")],
          examples: [["It’s an apple.", "Đó là một quả táo."], ["It’s a bird.", "Đó là một con chim."], ["It’s a cat.", "Đó là một con mèo."]] },
      ], slides: [
        { step: 1, images: [img("apple"), img("bird")], top: "Big and small", line: "[key:A] [plain:a]", line2: "[key:B] [plain:b]", vi: "Chữ hoa và chữ thường." },
        { step: 1, images: [img("cat"), img("dog")], top: "Big and small", line: "[key:C] [plain:c]", line2: "[key:D] [plain:d]", vi: "Chữ hoa và chữ thường." },
        { step: 2, image: img("apple"), top: "a", line: "[key:a|plain:pple]", vi: "a đọc như đầu từ apple.", say: "a. a. apple." },
        { step: 2, image: img("bird"), top: "b", line: "[key:b|plain:ird]", vi: "b đọc như đầu từ bird.", say: "b. b. bird." },
        { step: 2, image: img("cat"), top: "c", line: "[key:c|plain:at]", vi: "c đọc là /k/ như cat.", say: "c. c. cat." },
        { step: 2, image: img("dog"), top: "d", line: "[key:d|plain:og]", vi: "d đọc như đầu từ dog.", say: "d. d. dog." },
        { step: 3, image: img("apple"), top: "an", build: [["[who:It’s]", "đó là"], ["[key:an]", "một"], ["[plain:apple].", "quả táo"]], vi: "Đó là một quả táo." },
        { step: 3, bad: "It’s a apple.", line: "[who:It’s] [key:an] [plain:apple].", vi: "apple bắt đầu bằng a → an." },
        { step: 2, image: img("dog"), ask: { q: "[plain:_ og]", a: "[key:d|plain:og]" }, vi: "Chữ nào ở đầu từ con chó?", aVi: "dog: con chó." },
        { step: 3, image: img("cat"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [key:a] [plain:cat]." }, vi: "Đây là con gì?", aVi: "Đó là một con mèo." },
      ] },
      oops: { right: "A apple, B bird, C cat, D dog", rightVi: "A quả táo, B con chim, C con mèo, D con chó", tip: "c in cat sounds like k.", tipVi: "c trong cat đọc giống âm k." },
    },

    /* ---------- Lesson 5 · Reading (page 12) ---------- */
    {
      id: "5", title: "Emma’s school bag", titleVi: "Cặp sách của Emma", sub: "Read about Emma’s school bag. What colour is it?", subVi: "Đọc về cặp sách của Emma. Nó màu gì?",
      stop: img("emma-bag"), page: 12, cols: 5,
      words: [
        w("school bag", "cặp sách", "school-bag", "This is my school bag.", "Đây là cặp sách của mình."),
        w("red", "màu đỏ", "red", "My school bag is red.", "Cặp sách của mình màu đỏ."),
        w("blue", "màu xanh dương", "blue", "My book is blue.", "Quyển sách của mình màu xanh dương."),
        w("yellow", "màu vàng", "yellow", "My pencil case is yellow.", "Hộp bút của mình màu vàng."),
        w("green", "màu xanh lá", "green", "My ruler is green.", "Cây thước của mình màu xanh lá."),
      ],
      reading: {
        title: "My school bag", titleVi: "Cặp sách của mình", image: img("emma"),
        source: "Lesson 5 reading: our own text with the unit’s words (the book’s text is not copied here).",
        paras: [
          { en: "Hello! I’m Emma. This is my school bag. It’s red.", vi: "Xin chào! Mình là Emma. Đây là cặp sách của mình. Nó màu đỏ.", image: img("emma"),
            find: ["What colour is Emma’s school bag?", "Cặp sách của Emma màu gì?"], key: "It’s red." },
          { en: "What’s in my bag? This is my book. It’s blue.", vi: "Trong cặp của mình có gì? Đây là quyển sách của mình. Nó màu xanh dương.", image: img("book"),
            find: ["What colour is the book?", "Quyển sách màu gì?"], key: "It’s blue." },
          { en: "This is my pencil case. It’s yellow. This is my ruler. It’s green.", vi: "Đây là hộp bút của mình. Nó màu vàng. Đây là cây thước của mình. Nó màu xanh lá.", image: img("pencil-case"),
            find: ["What colour is the ruler?", "Cây thước màu gì?"], key: "It’s green." },
          { en: "And this is my pen. It’s red, too. I like my school bag!", vi: "Còn đây là cây bút của mình. Nó cũng màu đỏ. Mình thích cặp sách của mình!", image: img("pen"),
            find: ["What colour is the pen?", "Cây bút màu gì?"], key: "red, too" },
        ],
        /* match each thing to its colour, with the words in the text that prove it */
        match: [["school bag", "school-bag", "red", "This is my school bag. It’s red."], ["book", "book", "blue", "This is my book. It’s blue."],
          ["pencil case", "pencil-case", "yellow", "This is my pencil case. It’s yellow."], ["ruler", "ruler", "green", "This is my ruler. It’s green."], ["pen", "pen", "red", "And this is my pen. It’s red, too."]],
        colours: [["red", "đỏ", "#c8343c"], ["blue", "xanh dương", "#2c5aa0"], ["yellow", "vàng", "#f2c230"], ["green", "xanh lá", "#3f8f4e"]],
      },
      grammar: { title: "This is my book. It’s blue.", titleVi: "Đây là quyển sách của mình. Nó màu xanh dương.", steps: [
        { step: "Step 1 · This is · Đây là", title: "This is my book.", titleVi: "Đây là quyển sách của mình.", formula: "This is + my + thing.",
          arrows: [["This is a book.", "This is my book.", "Đồ của mình: dùng my thay cho a."], ["thing", "my school bag", "Điền đồ vật của em."]],
          en: "Show your things with This is my ….", vi: "Giới thiệu đồ của em bằng This is my ….", image: img("emma"),
          examples: [["This is my school bag.", "Đây là cặp sách của mình."], ["This is my book.", "Đây là quyển sách của mình."]] },
        { step: "Step 2 · Colour · Màu", title: "It’s red.", titleVi: "Nó màu đỏ.", formula: "It’s + colour.",
          arrows: [["This is my bag.", "It’s red.", "Nói màu: It’s + màu."], ["It’s a red.", "It’s red.", "Chỉ có màu thì không dùng a."]], fix: [1],
          en: "Say the colour after It’s.", vi: "Nói màu sau It’s.", images: [img("red"), img("blue")],
          examples: [["It’s red.", "Nó màu đỏ."], ["It’s blue.", "Nó màu xanh dương."]] },
        { step: "Step 3 · Colour + thing · Màu + đồ vật", title: "It’s a blue book.", titleVi: "Đó là một quyển sách màu xanh dương.", formula: "It’s + a + colour + thing.",
          arrows: [["a book", "a blue book", "Màu đứng trước đồ vật."], ["a book blue", "a blue book", "Không đặt màu ở sau như tiếng Việt."]], fix: [1],
          en: "Put the colour before the thing.", vi: "Đặt màu trước đồ vật.", images: [img("book"), img("ruler")],
          examples: [["It’s a blue book.", "Đó là một quyển sách màu xanh dương."], ["It’s a green ruler.", "Đó là một cây thước màu xanh lá."]] },
      ], slides: [
        { step: 1, image: img("emma"), top: "This is", build: [["[who:This is]", "đây là"], ["[key:my]", "của mình"], ["[plain:school bag].", "cặp sách"]], vi: "Đây là cặp sách của mình." },
        { step: 1, images: [img("book"), img("emma")], top: "my", line: "[who:This is] [plain:a] [plain:book].", line2: "[who:This is] [key:my] [plain:book].", vi: "Đồ của mình: dùng my." },
        { step: 2, image: img("red"), top: "Colour", build: [["[who:It’s]", "nó là"], ["[key:red].", "màu đỏ"]], vi: "Nó màu đỏ." },
        { step: 2, bad: "It’s a red.", line: "[who:It’s] [key:red].", vi: "Chỉ có màu thì không dùng a." },
        { step: 3, image: img("book"), top: "Colour first", build: [["[who:It’s]", "đó là"], ["[plain:a]", "một"], ["[key:blue]", "màu xanh dương"], ["[plain:book].", "quyển sách"]], vi: "Đó là một quyển sách màu xanh dương." },
        { step: 3, bad: "It’s a book blue.", line: "[who:It’s] [plain:a] [key:blue] [plain:book].", vi: "Màu đứng trước đồ vật." },
        { step: 2, image: img("yellow"), ask: { q: "[plain:My pencil case] [be:is] …", a: "[who:It’s] [key:yellow]." }, vi: "Hộp bút của Emma màu gì?", aVi: "Nó màu vàng." },
        { step: 3, image: img("ruler"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [plain:a] [key:green] [plain:ruler]." }, vi: "Đây là gì? Màu gì?", aVi: "Đó là một cây thước màu xanh lá." },
      ] },
      oops: { wrong: "It’s a book blue.", right: "It’s a blue book.", tip: "The colour comes before the thing.", tipVi: "Màu đứng trước đồ vật." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 13) ---------- */
    {
      id: "6", title: "My school things", titleVi: "Đồ dùng học tập của mình", sub: "What’s in the bag? Listen, ask, then count the words.", subVi: "Trong cặp có gì? Nghe, hỏi, rồi đếm số từ.",
      stop: img("mystery-bag"), page: 13, cols: 4,
      words: [
        w("crayon", "bút sáp màu", "crayon", "It’s a crayon.", "Đó là một cây bút sáp màu."),
        w("notebook", "quyển vở", "notebook", "It’s a notebook.", "Đó là một quyển vở."),
        w("glue stick", "thỏi keo dán", "glue-stick", "It’s a glue stick.", "Đó là một thỏi keo dán."),
        w("sharpener", "cái gọt bút chì", "sharpener", "It’s a sharpener.", "Đó là một cái gọt bút chì."),
      ],
      listening: {
        title: "What’s in the bag?", titleVi: "Trong cặp có gì?", image: img("mystery-bag"),
        how: "Listen. Ember takes a thing out of the bag. Tap the picture.", howVi: "Nghe. Ember lấy một đồ vật ra khỏi cặp. Chạm vào hình đúng.",
        items: [
          { say: "What’s this? It’s a crayon. It’s red.", answer: "crayon", options: ["crayon", "pencil", "pen", "ruler"] },
          { say: "What’s this? It’s an eraser.", answer: "eraser", options: ["sharpener", "eraser", "glue-stick", "book"] },
          { say: "What’s this? It’s a notebook.", answer: "notebook", options: ["book", "folder", "notebook", "bag"] },
          { say: "What’s this? It’s a glue stick.", answer: "glue-stick", options: ["crayon", "glue-stick", "eraser", "pen"] },
          { say: "What’s this? It’s a sharpener.", answer: "sharpener", options: ["ruler", "pencil-case", "pencil", "sharpener"] },
        ],
        note: "Our own listening lines with the unit’s words (the book’s audio is not copied here).", noteVi: "Lời nghe tự viết với các từ của bài.",
      },
      writing: {
        title: "Count the words", titleVi: "Đếm số từ", how: "Tap each word and count. How many words?", howVi: "Chạm vào từng từ và đếm. Câu có mấy từ?",
        items: ["It’s a pen.", "What’s this?", "It’s a sharpener.", "This is my notebook.", "Open the book!", "It’s a red crayon."],
      },
      speak: { cue: "What’s in the bag?", cueVi: "Trong cặp có gì?", reply: "It’s a notebook.", replyVi: "Đó là một quyển vở." },
      grammar: { title: "What’s in the bag?", titleVi: "Trong cặp có gì?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s in the bag?", titleVi: "Trong cặp có gì?", formula: "What’s + in + the bag? → It’s + a + thing.",
          arrows: [["What’s this?", "What’s in the bag?", "Hỏi về đồ trong cặp: in the bag."], ["thing", "a crayon", "Trả lời: It’s a + đồ vật."]],
          en: "Ask about a thing in the bag.", vi: "Hỏi về đồ vật trong cặp.", image: img("mystery-bag"),
          examples: [["What’s in the bag?", "Trong cặp có gì?"], ["It’s a crayon.", "Đó là một cây bút sáp màu."]] },
        { step: "Step 2 · Count · Đếm", title: "It’s a pen. = 3 words", titleVi: "It’s a pen. = 3 từ", formula: "word + word + word.",
          arrows: [["It’s a pen.", "It’s / a / pen = 3", "Mỗi khoảng trắng tách hai từ."], ["What’s this?", "What’s / this = 2", "What’s là một từ."]],
          en: "A space comes between two words.", vi: "Giữa hai từ có một khoảng trắng.", image: img("pen"),
          examples: [["It’s a pen.", "Đó là một cây bút."], ["What’s this?", "Đây là gì?"]] },
        { step: "Step 3 · Capital · Viết hoa", title: "It’s a crayon.", titleVi: "Câu bắt đầu bằng chữ hoa", formula: "Capital letter + words + . or ?",
          arrows: [["it’s a crayon", "It’s a crayon.", "Chữ đầu câu viết hoa, cuối câu có dấu chấm."], ["what’s this", "What’s this?", "Câu hỏi kết thúc bằng dấu ?"]],
          en: "Start with a big letter. End with . or ?", vi: "Bắt đầu bằng chữ hoa. Kết thúc bằng dấu . hoặc ?", image: img("crayon"),
          examples: [["It’s a crayon.", "Đó là một cây bút sáp màu."], ["What’s this?", "Đây là gì?"]] },
      ], slides: [
        { step: 1, image: img("mystery-bag"), top: "Ask", build: [["[ask:What’s]", "cái gì"], ["[plain:in]", "ở trong"], ["[who:the bag]?", "cái cặp"]], vi: "Trong cặp có gì?" },
        { step: 1, image: img("crayon"), top: "Answer", line: "[who:It’s] [key:a] [plain:crayon].", vi: "Đó là một cây bút sáp màu." },
        { step: 2, image: img("pen"), top: "Count", build: [["[who:It’s]", "1"], ["[key:a]", "2"], ["[plain:pen].", "3"]], vi: "It’s a pen. có 3 từ." },
        { step: 2, image: img("what-this"), top: "Count", build: [["[ask:What’s]", "1"], ["[who:this]?", "2"]], vi: "What’s this? có 2 từ." },
        { step: 3, bad: "it’s a crayon", line: "[who:It’s] [key:a] [plain:crayon].", vi: "Chữ đầu câu viết hoa, cuối câu có dấu chấm." },
        { step: 3, bad: "what’s this", line: "[ask:What’s] [who:this]?", vi: "Câu hỏi: viết hoa chữ đầu, cuối câu có dấu ?" },
        { step: 1, image: img("notebook"), ask: { q: "[ask:What’s] [plain:in] [who:the bag]?", a: "[who:It’s] [key:a] [plain:notebook]." }, vi: "Trong cặp có gì?", aVi: "Đó là một quyển vở." },
        { step: 2, image: img("sharpener"), ask: { q: "[who:It’s] [key:a] [plain:sharpener]. = ?", a: "[plain:3 words]" }, vi: "Câu này có mấy từ?", aVi: "3 từ: It’s / a / sharpener." },
      ] },
      oops: { wrong: "what’s in the bag", right: "What’s in the bag?", tip: "A big W at the start, a ? at the end.", tipVi: "Chữ W viết hoa ở đầu, dấu ? ở cuối." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "pen", options: ["pen", "pencil", "ruler"], image: "assets/img/pen.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "eraser", options: ["book", "eraser", "pen"], image: "assets/img/eraser.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "pencil", options: ["ruler", "eraser", "pencil"], image: "assets/img/pencil.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "ruler", options: ["ruler", "book", "pen"], image: "assets/img/ruler.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "book", options: ["pencil", "book", "eraser"], image: "assets/img/book.webp" },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: It is Ember’s first day.", passage: "Rosy: Hello! I’m Rosy. This is Tim. Ember: Hello! I’m Ember. It’s my first day!", answer: "True", image: "assets/img/story-1.webp", hint: "Ember says it." },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Ember’s pencil case is full at the start.", passage: "Ember: Oh no! My pencil case is empty! Rosy: Look, Ember. What’s this? Ember: It’s a pen!", answer: "False", image: "assets/img/story-2.webp", hint: "Ember says: My pencil case is empty!" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "What does Ember see?", passage: "Ember: Oh no! My pencil case is empty! Rosy: Look, Ember. What’s this? Ember: It’s a pen!", answer: "a pen", options: ["a pen", "a book", "a ruler"], image: "assets/img/story-2.webp", hint: "Read Ember’s last words." },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Tim give Ember?", passage: "Tim: Here you are. It’s an eraser. Ember: Thank you, Tim!", answer: "an eraser", options: ["an eraser", "a pencil", "a book"], image: "assets/img/story-3.webp", hint: "Read what Tim says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Tim gives Ember an eraser. Ember says …", answer: "Thank you, Tim!", options: ["Thank you, Tim!", "Hello, Tim!", "Oh no!"], image: "assets/img/story-3.webp" },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Who says, “It’s my first day”?", passage: "Rosy: Hello! I’m Rosy. This is Tim. Ember: Hello! I’m Ember. It’s my first day!", answer: "Ember", options: ["Ember", "Rosy", "Tim"], image: "assets/img/story-1.webp", hint: "Look at the names." },
    { id: "l1-12", lesson: "1", mode: "tf", prompt: "True or False: Rosy gives Ember a pencil and a ruler.", passage: "Rosy: A pencil and a ruler. Here you are. Ember: Thank you! And what’s this? Tim: It’s a book, Ember! Open the book!", answer: "True", image: "assets/img/story-4.webp" },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Here you are.", words: ["Here", "you", "are."] },
    { id: "l1-14", lesson: "1", mode: "blank", prompt: "Tim: Here you are. Ember: Thank ___, Tim!", answer: "you", accept: ["you"], hint: "Thank ___!" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "___ this?", answer: "What’s", options: ["What’s", "It’s", "This"], image: "assets/img/what-this.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "It’s ___ pencil.", answer: "a", options: ["a", "an", "the"], image: "assets/img/pencil.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "It’s ___ eraser.", answer: "an", options: ["a", "an", "the"], image: "assets/img/eraser.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "It’s ___ apple.", answer: "an", options: ["an", "a", "the"], image: "assets/img/apple.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "It’s ___ ruler.", answer: "a", options: ["an", "a", "the"], image: "assets/img/ruler.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "It’s a pencil case.", options: ["It’s a pencil case.", "It’s an pencil case.", "It’s pencil case."], image: "assets/img/pencil-case.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "It’s an eraser.", options: ["It’s an eraser.", "It’s a eraser.", "It’s eraser."], image: "assets/img/eraser.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "It’s a book.", options: ["It’s a book.", "It’s an book.", "It’s book."], image: "assets/img/book.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "an apple", options: ["an apple", "a apple", "an ruler"], image: "assets/img/apple.webp", hint: "apple starts with a." },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "a pen", options: ["a pen", "an pen", "an book"], image: "assets/img/pen.webp", hint: "pen starts with p." },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "What’s = ___", answer: "What is", options: ["What is", "It is", "This is"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "a or an? It’s ___ eraser.", answer: "an", accept: ["an"], image: "assets/img/eraser.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "What’s this?", words: ["What’s", "this?"] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "It’s an eraser.", words: ["It’s", "an", "eraser."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "bag", options: ["bag", "book", "door"], image: "assets/img/bag.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "folder", options: ["window", "folder", "bookcase"], image: "assets/img/folder.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "door", options: ["door", "window", "bag"], image: "assets/img/door.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "window", options: ["folder", "door", "window"], image: "assets/img/window.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "bookcase", options: ["bookcase", "book", "bag"], image: "assets/img/bookcase.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "___ the book!", answer: "Open", options: ["Open", "What’s", "It’s"], image: "assets/img/book.webp", hint: "Tell a friend what to do." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "___ the door!", answer: "Open", options: ["Open", "It’s", "What’s"], image: "assets/img/door.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Close ___ window!", answer: "the", options: ["the", "an", "is"], image: "assets/img/window.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Open the book!", options: ["Open the book!", "Open book the!", "The book open!"], image: "assets/img/book.webp" },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "The door is open. What do you say?", answer: "Close the door!", options: ["Close the door!", "Open the door!", "Sit down!"], image: "assets/img/door.webp" },
    { id: "l3-11", lesson: "3", mode: "tf", prompt: "True or False: Books go in a bookcase.", answer: "True", image: "assets/img/bookcase.webp", hint: "What do you see in it?" },
    { id: "l3-12", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "It’s a folder.", options: ["It’s a folder.", "It’s an folder.", "Open the folder."], image: "assets/img/folder.webp" },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "Open the ___! (cửa ra vào)", answer: "door", accept: ["door"], image: "assets/img/door.webp" },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Close the window!", words: ["Close", "the", "window!"] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word starts with a?", answer: "apple", options: ["apple", "bird", "dog"] },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word starts with b?", answer: "bird", options: ["cat", "bird", "apple"] },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word starts with c?", answer: "cat", options: ["dog", "apple", "cat"] },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word starts with d?", answer: "dog", options: ["dog", "bird", "cat"] },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "_ og", answer: "d", options: ["d", "b", "c"], image: "assets/img/dog.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "_ at", answer: "c", options: ["c", "a", "d"], image: "assets/img/cat.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "_ ird", answer: "b", options: ["b", "d", "c"], image: "assets/img/bird.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Big A, small …", answer: "a", options: ["a", "b", "d"] },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which one starts with the same sound as ant?", answer: "apple", options: ["apple", "bag", "door"], image: "assets/img/apple.webp" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: cat starts with the letter c.", answer: "True", image: "assets/img/cat.webp" },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: bird starts with the letter d.", answer: "False", image: "assets/img/bird.webp", hint: "b, b, bird." },
    { id: "l4-12", lesson: "4", mode: "mc", prompt: "c, c, ___!", answer: "cat", options: ["cat", "dog", "bird"], image: "assets/img/cat.webp", hint: "Say the first sound." },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "Type the first letter: _ pple", answer: "a", accept: ["a"], image: "assets/img/apple.webp" },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a dog.", words: ["It’s", "a", "dog."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What colour is Emma’s school bag?", passage: "This is my school bag. It’s red.", answer: "red", options: ["red", "blue", "green"], image: "assets/img/emma.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What colour is Emma’s book?", passage: "This is my book. It’s blue.", answer: "blue", options: ["yellow", "blue", "red"], image: "assets/img/book.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What colour is Emma’s pencil case?", passage: "This is my pencil case. It’s yellow.", answer: "yellow", options: ["green", "red", "yellow"], image: "assets/img/pencil-case.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What colour is Emma’s ruler?", passage: "This is my ruler. It’s green.", answer: "green", options: ["green", "blue", "yellow"], image: "assets/img/ruler.webp" },
    { id: "l5-05", lesson: "5", mode: "tf", prompt: "True or False: Emma’s pen is red.", passage: "And this is my pen. It’s red, too. I like my school bag!", answer: "True", image: "assets/img/pen.webp" },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: Emma’s book is yellow.", passage: "What’s in my bag? This is my book. It’s blue.", answer: "False", image: "assets/img/book.webp", hint: "Emma says: This is my book. It’s blue." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "school bag", options: ["school bag", "pencil case", "bookcase"], image: "assets/img/school-bag.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "This is ___ book.", answer: "my", options: ["my", "an", "I"], image: "assets/img/emma.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "Which one is right?", answer: "It’s a blue book.", options: ["It’s a blue book.", "It’s a book blue.", "It’s blue a book."], image: "assets/img/book.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Which one is right?", answer: "It’s green.", options: ["It’s green.", "It’s a green.", "It green."], image: "assets/img/green.webp" },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "What colour is it?", answer: "yellow", options: ["yellow", "red", "blue"], image: "assets/img/yellow.webp" },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "My pencil case is ___. (màu vàng)", answer: "yellow", accept: ["yellow"], image: "assets/img/pencil-case.webp" },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "This is my school bag.", words: ["This", "is", "my", "school", "bag."] },
    { id: "l5-14", lesson: "5", mode: "mc", prompt: "What’s in Emma’s bag?", passage: "What’s in my bag? This is my book. It’s blue. This is my pencil case. It’s yellow. This is my ruler. It’s green. And this is my pen. It’s red, too. I like my school bag!", answer: "a book and a pencil case", options: ["a book and a pencil case", "a kite and a ball", "a door and a window"], hint: "Look for “This is my …”" },
    { id: "l5-15", lesson: "5", mode: "mc", prompt: "Which two things are red?", passage: "Hello! I’m Emma. This is my school bag. It’s red. What’s in my bag? This is my book. It’s blue. And this is my pen. It’s red, too. I like my school bag!", answer: "the bag and the pen", options: ["the bag and the pen", "the book and the ruler", "the bag and the book"], hint: "Find the word red." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "crayon", options: ["crayon", "pencil", "pen"], image: "assets/img/crayon.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "notebook", options: ["book", "notebook", "folder"], image: "assets/img/notebook.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "glue stick", options: ["glue stick", "crayon", "eraser"], image: "assets/img/glue-stick.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "sharpener", options: ["ruler", "sharpener", "pencil case"], image: "assets/img/sharpener.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What’s in the bag?", answer: "It’s a notebook.", options: ["It’s a notebook.", "It’s notebook.", "Open the notebook."], image: "assets/img/notebook.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "How many words? It’s a pen.", answer: "3", options: ["3", "2", "4"], image: "assets/img/pen.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "How many words? What’s this?", answer: "2", options: ["2", "3", "4"], image: "assets/img/what-this.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "How many words? This is my notebook.", answer: "4", options: ["4", "3", "5"], image: "assets/img/notebook.webp" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "What’s in the bag?", options: ["What’s in the bag?", "what’s in the bag?", "What’s in the bag."], image: "assets/img/mystery-bag.webp" },
    { id: "l6-10", lesson: "6", mode: "tf", prompt: "True or False: A sentence starts with a capital letter.", answer: "True" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "How many words? What’s in the bag?", answer: "4", options: ["4", "3", "5"], hint: "Count the spaces, then add one.", image: "assets/img/mystery-bag.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "What’s in the bag? It’s a ___. (bút sáp màu)", answer: "crayon", accept: ["crayon"], image: "assets/img/crayon.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What’s in the bag?", words: ["What’s", "in", "the", "bag?"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a glue stick.", words: ["It’s", "a", "glue", "stick."] },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one goes in a pencil case?", answer: "pencil", options: ["pencil", "door", "bookcase"], image: "assets/img/pencil-case.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "It’s ___ eraser and ___ pen.", answer: "an, a", options: ["an, a", "a, an", "a, a"], image: "assets/img/eraser.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Which word starts with b?", answer: "book", options: ["book", "pen", "ruler"], image: "assets/img/book.webp" },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "I have ___ bag and ___ apple.", answer: "a, an", options: ["a, an", "an, a", "an, an"], image: "assets/img/bag.webp" },
    { id: "mx-05", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a blue folder.", words: ["It’s", "a", "blue", "folder."] },
    { id: "mx-06", lesson: "mix", mode: "blank", prompt: "Open the ___! (quyển sách)", answer: "book", accept: ["book"], image: "assets/img/book.webp" },
    { id: "mx-07", lesson: "mix", mode: "mc", prompt: "Here you are.", answer: "Thank you!", options: ["Thank you!", "It’s a pen.", "Oh no!"], image: "assets/img/story-3.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "What’s this?", answer: "It’s a cat.", options: ["It’s a cat.", "It’s an cat.", "This cat."], image: "assets/img/cat.webp" },
    { id: "mx-09", lesson: "mix", mode: "mc", prompt: "My crayon is ___.", answer: "red", options: ["red", "a red", "an red"], image: "assets/img/crayon.webp" },
    { id: "mx-10", lesson: "mix", mode: "mc", prompt: "Which one is a colour?", answer: "yellow", options: ["yellow", "window", "folder"], image: "assets/img/yellow.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit1-dragon-first-day", title: "Dragon First Day", titleWords: ["Dragon", "First Day"], course: "Family and Friends 1, Unit 1",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "an illuminated fairy-tale storybook: Ember, a small amethyst dragon, starts at a storybook academy, vellum leaves on midnight velvet, and the mission is to fill the dragon’s empty pencil case",
      navigation: "six illuminated capitals, I to VI, set as jewels on a velvet band; leaf gilding climbs each capital as its pictures sound, and a crimson silk bookmark dangles beneath the chapter being read; afterwards: magic pencil case, riddle scroll, dragon games",
      signature: "the magic question: a school thing sleeps under a ruby velvet cloth, Ember asks What’s this?, the child taps a or an, and gold sparkles lift the cloth to show It’s a … / It’s an … with a or an in gold leaf; word cards are arched storybook windows whose word opens on an illuminated capital and get Ember’s gold scale stamp once heard; grammar on unrolled scrolls, its step-by-step pages with a row of little flames; the big review packs ten things into Ember’s magic pencil case",
      fonts: ["Philosopher", "Alegreya Sans"],
      palette: [colors.deep, colors.velvet, colors.accent1, colors.accent2, colors.accent4, colors.accent3, colors.paper],
      motifs: ["gilded double page borders", "illuminated capitals", "arched storybook windows", "gold dragon-scale stamps", "unrolled parchment scrolls", "a crimson silk bookmark", "little gold flames"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy and Tim with Ember, a little purple dragon with a school backpack, at the golden gate of a storybook school", line: "Help Ember on the first day: open every word and ask What’s this?", lineVi: "Giúp Ember trong ngày đầu đi học: mở từng từ mới và hỏi What’s this?", start: "Open the storybook", focus: "50% 45%" },
    guide: { name: "Ember", image: img("ember"), alt: "Ember the little purple dragon waving, with a school backpack", hello: "Hello, I’m Ember! What’s this? Let’s find out!", helloVi: "Xin chào, mình là Ember! Đây là gì nhỉ? Cùng tìm hiểu nhé!" },
    lessons,
    final: {
      intro: "Ember’s pencil case is empty! Every right answer puts one thing in it.", introVi: "Hộp bút của Ember trống trơn! Mỗi câu đúng cho một đồ vật vào hộp.",
      stop: img("classroom"),
      summary: [
        { lesson: "Ember’s first day", lessonVi: "Ngày đầu đi học của Ember", cue: "Hello! I’m Ember.", cueVi: "Xin chào! Mình là Ember.", reply: "Here you are. Thank you!", replyVi: "Của bạn đây. Cảm ơn bạn!", key: "pen, eraser, pencil, ruler, book", keyVi: "bút, tẩy, bút chì, thước, sách" },
        { lesson: "What’s this?", lessonVi: "Đây là gì?", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s an eraser.", replyVi: "Đó là một cục tẩy.", key: "a pencil, an eraser", keyVi: "an trước a, e, i, o, u" },
        { lesson: "Open the book!", lessonVi: "Mở sách ra nào!", cue: "Open the door!", cueVi: "Mở cửa ra!", reply: "Close the window!", replyVi: "Đóng cửa sổ lại!", key: "bag, folder, door, window, bookcase", keyVi: "cặp, bìa, cửa, cửa sổ, tủ sách" },
        { lesson: "A, B, C, D", lessonVi: "Chữ A, B, C, D", cue: "A, a, apple!", cueVi: "A, a, quả táo!", reply: "D, d, dog!", replyVi: "D, d, con chó!", key: "apple, bird, cat, dog", keyVi: "Âm đầu: a, b, c, d" },
        { lesson: "Emma’s school bag", lessonVi: "Cặp sách của Emma", cue: "This is my book.", cueVi: "Đây là quyển sách của mình.", reply: "It’s blue.", replyVi: "Nó màu xanh dương.", key: "It’s a blue book.", keyVi: "Màu đứng trước đồ vật." },
        { lesson: "My school things", lessonVi: "Đồ dùng học tập của mình", cue: "What’s in the bag?", cueVi: "Trong cặp có gì?", reply: "It’s a crayon.", replyVi: "Đó là một cây bút sáp màu.", key: "It’s a pen. = 3 words", keyVi: "Đếm từ: mỗi khoảng trắng tách hai từ." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "pencil case",
      items: [
        { word: "pen", vi: "cây bút", image: img("pen") }, { word: "pencil", vi: "bút chì", image: img("pencil") }, { word: "eraser", vi: "cục tẩy", image: img("eraser") },
        { word: "ruler", vi: "thước kẻ", image: img("ruler") }, { word: "crayon", vi: "bút sáp màu", image: img("crayon") }, { word: "glue stick", vi: "thỏi keo dán", image: img("glue-stick") },
        { word: "sharpener", vi: "cái gọt bút chì", image: img("sharpener") }, { word: "book", vi: "quyển sách", image: img("book") }, { word: "notebook", vi: "quyển vở", image: img("notebook") },
        { word: "folder", vi: "bìa đựng giấy", image: img("folder") },
      ],
      board: "{n} of {total} things in the pencil case", boardVi: "Đã có {n}/{total} đồ vật trong hộp bút",
      got: "Into the pencil case: {word}!", gotVi: "Cho vào hộp bút: {vi}!",
      all: "The magic pencil case is full. Ember is ready for school!", allVi: "Hộp bút thần đã đầy. Ember sẵn sàng đi học rồi!",
      some: "Keep going: a right answer packs one more thing.", someVi: "Tiếp tục nào: mỗi câu đúng cho thêm một đồ vật.",
      again: "Empty it and play again", againVi: "Lấy hết ra và chơi lại",
      how: "Answer the question. A right answer puts one thing in Ember’s pencil case.",
      finish: "Ready for school!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions: QUESTIONS,
  };
})();
