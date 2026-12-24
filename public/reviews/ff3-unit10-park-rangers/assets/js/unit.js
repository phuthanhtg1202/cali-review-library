/* Park Rangers, Family and Friends 3 Unit 10 “In the park!” (Student Book pages 80–85).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/ranger.js.
   Words, grammar, sounds and the true/false and listening answers follow the Teacher’s Book. The story, song, chant,
   reading and listening texts are written for this review (they are not the book’s own words).
   Every picture and icon under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has a prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const icon = (name) => `assets/img/icons/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#46421c", accent1: "#b4dc45", accent2: "#5c7a14", accent3: "#f26d7b", accent4: "#6a52c4", paper: "#f4f8ee", ink: "#1b2a22" };

  const OWN = "Written for this review (not the book’s words).";
  const OWNVI = "Lời do bài ôn soạn (không phải nguyên văn trong sách).";

  /* ---------- the story ---------- */
  const story = {
    title: "A day in the park", titleVi: "Một ngày ở công viên", source: OWN, sourceVi: OWNVI,
    panels: [
      { image: img("story-1"), alt: "Amy, Max, Holly and Leo walk through a park gate", lines: [
        ["Amy", "Look! What a nice park!", "Nhìn này! Công viên đẹp quá!"],
        ["Max", "There are lots of trees and grass.", "Có rất nhiều cây và cỏ."]] },
      { image: img("story-2"), alt: "Holly reaches for the flowers and Amy holds up a hand", lines: [
        ["Holly", "Look at the flowers! I want to pick them.", "Nhìn hoa kìa! Mình muốn hái."],
        ["Amy", "No, Holly! You mustn’t pick the flowers.", "Không, Holly! Bạn không được hái hoa."]] },
      { image: img("story-3"), alt: "Max steps onto the grass and Amy points to the path", lines: [
        ["Max", "Let’s walk on the grass!", "Đi trên cỏ đi!"],
        ["Amy", "Stop, Max! You must walk on the path.", "Dừng lại, Max! Bạn phải đi trên lối đi."]] },
      { image: img("story-4"), alt: "Leo holds a ball up and points to the playground", lines: [
        ["Leo", "I’ve got a ball. Let’s go to the playground!", "Mình có bóng. Ra sân chơi đi!"],
        ["Max", "Great! Catch!", "Hay quá! Bắt này!"]] },
      { image: img("story-5"), alt: "Leo runs backwards towards a fountain with his eyes on the ball", lines: [
        ["Amy", "Be careful, Leo! Look out for the fountain!", "Cẩn thận, Leo! Coi chừng đài phun nước!"],
        ["Leo", "Oh no!", "Ôi không!"]] },
      { image: img("story-6"), alt: "Leo sits in the fountain, soaking wet, and everyone laughs", lines: [
        ["Holly", "Leo is in the fountain!", "Leo ở trong đài phun nước!"],
        ["Leo", "I’m all wet!", "Mình ướt hết rồi!"],
        ["Amy", "Next time, walk!", "Lần sau đi bộ thôi nhé!"]] },
    ],
  };

  /* ---------- lessons ---------- */
  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 80) ---------- */
    {
      id: "1", place: "The park gate", placeVi: "Cổng công viên", title: "In the park!", titleVi: "Trong công viên", sub: "Eight things you can see in a park, and a story", subVi: "Tám thứ trong công viên và một câu chuyện",
      stop: img("place-1"), page: 80, cols: 4,
      words: [
        w("path", "lối đi", "path", "Walk on the path.", "Đi trên lối đi."),
        w("grass", "bãi cỏ", "grass", "The grass is green.", "Cỏ màu xanh."),
        w("flowers", "hoa", "flowers", "Look at the flowers.", "Nhìn hoa kìa."),
        w("garbage can", "thùng rác", "garbage-can", "The garbage can is next to the path.", "Thùng rác ở cạnh lối đi."),
        w("trees", "cây", "trees", "There are tall trees.", "Có những cây cao."),
        w("playground", "sân chơi", "playground", "Let’s go to the playground.", "Mình ra sân chơi đi."),
        w("fountain", "đài phun nước", "fountain", "There is a fountain in the park.", "Có một đài phun nước trong công viên."),
        w("litter", "rác vứt bừa", "litter", "There is litter on the grass.", "Có rác trên bãi cỏ."),
      ],
      story,
      grammar: { kind: "talk", title: "Say what you see", titleVi: "Nói em thấy gì", steps: [
        { step: "Step 1 · One · Một", title: "There is one", titleVi: "Có một", formula: "There is + a + fountain",
          arrows: [["a fountain", "There is a fountain.", "Một vật → There is a."], ["a playground", "There is a playground.", "Thêm a trước tên vật."]],
          en: "Use There is for one thing.", vi: "Một vật thì dùng There is.", image: img("fountain"),
          examples: [["There is a fountain.", "Có một đài phun nước."], ["There is a playground.", "Có một sân chơi."]] },
        { step: "Step 2 · Lots · Nhiều", title: "There are lots", titleVi: "Có nhiều", formula: "There are + lots of + flowers",
          arrows: [["a tree", "lots of trees", "Nhiều vật → thêm s, bỏ a."], ["There is", "There are", "Nhiều vật dùng There are."]],
          en: "Use There are for two or more.", vi: "Từ hai vật trở lên dùng There are.", image: img("flowers"),
          examples: [["There are lots of flowers.", "Có rất nhiều hoa."], ["There are lots of trees.", "Có rất nhiều cây."]] },
        { step: "Step 3 · Let’s · Rủ bạn", title: "Let’s go!", titleVi: "Rủ bạn đi", formula: "Let’s + go + to the playground",
          arrows: [["go to the playground", "Let’s go to the playground!", "Thêm Let’s để rủ bạn."], ["walk on the path", "Let’s walk on the path!", "Sau Let’s, động từ giữ nguyên."]],
          en: "Use Let’s to ask a friend to join you.", vi: "Dùng Let’s để rủ bạn làm cùng.", image: img("playground"),
          examples: [["Let’s go to the playground!", "Mình ra sân chơi đi!"]] },
      ], slides: [
        { step: 1, image: img("fountain"), top: "One", build: [["[be:There is]", "có"], ["[plain:a]", "một"], ["[key:fountain].", "đài phun nước"]], vi: "Có một đài phun nước." },
        { step: 1, image: img("playground"), line: "[be:There is] [plain:a] [key:playground].", vi: "Có một sân chơi." },
        { step: 2, image: img("flowers"), top: "Lots", build: [["[be:There are]", "có"], ["[plain:lots of]", "rất nhiều"], ["[key:flower|plain:s].", "hoa"]], vi: "Có rất nhiều hoa." },
        { step: 2, bad: "There are a trees.", line: "[be:There are] [plain:lots of] [key:tree|plain:s].", vi: "Nhiều vật thì bỏ a, thêm s." },
        { step: 3, image: img("playground"), top: "Let’s", build: [["[be:Let’s]", "chúng mình"], ["[key:go]", "đi"], ["[plain:to the playground]!", "đến sân chơi"]], vi: "Mình ra sân chơi đi!" },
        { step: 3, image: img("trees"), ask: { q: "[ask:What] [be:is] [plain:in the park]?", a: "[be:There are] [plain:lots of] [key:tree|plain:s]." }, vi: "Trong công viên có gì?", aVi: "Có rất nhiều cây." },
      ] },
      oops: { wrong: "There are a fountain.", right: "There is a fountain.", tip: "One thing: There is a …", tipVi: "Một vật thì nói There is a …" },
    },

    /* ---------- Lesson 2 · Grammar: must and mustn't (page 81) ---------- */
    {
      id: "2", place: "The rule board", placeVi: "Bảng nội quy", title: "Rules, please!", titleVi: "Nội quy nhé!", sub: "You must do your homework. You mustn’t walk on the grass.", subVi: "must: phải · mustn’t: không được",
      stop: img("place-2"), page: 81, cols: 3,
      words: [
        w("do our homework", "làm bài tập", "homework", "We must do our homework.", "Chúng mình phải làm bài tập."),
        w("talk in class", "nói chuyện trong lớp", "talk-in-class", "They mustn’t talk in class.", "Các bạn không được nói chuyện trong lớp."),
        w("turn off your cell phone", "tắt điện thoại", "phone-off", "You must turn off your cell phone.", "Bạn phải tắt điện thoại."),
        w("walk on the grass", "đi trên cỏ", "walk-on-grass", "You mustn’t walk on the grass.", "Bạn không được đi trên cỏ."),
        w("be quiet", "giữ im lặng", "be-quiet", "You must be quiet in the library.", "Bạn phải giữ im lặng trong thư viện."),
        w("wash your hands", "rửa tay", "wash-hands", "You must wash your hands.", "Bạn phải rửa tay."),
      ],
      grammar: { title: "must and mustn’t", titleVi: "must và mustn’t", steps: [
        { step: "Step 1 · Yes · Phải làm", title: "must: do it!", titleVi: "must: phải làm", formula: "You + must + do your homework",
          arrows: [["do your homework", "You must do your homework.", "Thêm You must trước động từ."], ["wash your hands", "You must wash your hands.", "Sau must, động từ giữ nguyên."]],
          en: "Use must for a thing you have to do.", vi: "Việc phải làm thì dùng must.", image: img("wash-hands"),
          examples: [["You must wash your hands.", "Bạn phải rửa tay."], ["We must do our homework.", "Chúng mình phải làm bài tập."]] },
        { step: "Step 2 · No · Không được", title: "mustn’t: don’t do it!", titleVi: "mustn’t: không được làm", formula: "You + mustn’t + walk on the grass",
          arrows: [["must", "mustn’t", "Thêm n’t: không được."], ["walk on the grass", "You mustn’t walk on the grass.", "Động từ vẫn giữ nguyên."]],
          en: "Use mustn’t for a thing you can’t do.", vi: "Việc không được làm thì dùng mustn’t.", image: img("walk-on-grass"),
          examples: [["You mustn’t walk on the grass.", "Bạn không được đi trên cỏ."], ["They mustn’t talk in class.", "Các bạn không được nói chuyện trong lớp."]] },
        { step: "Step 3 · Who · Ai cũng thế", title: "Same words for everyone", titleVi: "Ai cũng dùng như nhau", formula: "I / You / He / She / We / They + must + verb",
          arrows: [["We must", "He must", "he, she không thêm s."], ["He must washes", "He must wash", "Sau must không có s, không có to."]],
          en: "must never takes s, and no to comes after it.", vi: "must không bao giờ thêm s và không đi với to.", image: img("be-quiet"),
          examples: [["He must be quiet.", "Bạn ấy phải giữ im lặng."], ["She must turn off her cell phone.", "Bạn ấy phải tắt điện thoại."]] },
      ], slides: [
        { step: 1, image: img("homework"), top: "Do it", build: [["[who:We]", "chúng mình"], ["[be:must]", "phải"], ["[key:do]", "làm"], ["[plain:our homework].", "bài tập"]], vi: "Chúng mình phải làm bài tập." },
        { step: 1, image: img("phone-off"), line: "[who:You] [be:must] [key:turn off] [plain:your cell phone].", vi: "Bạn phải tắt điện thoại." },
        { step: 2, pair: ["must not", "mustn’t"], vi: "mustn’t là cách viết ngắn của must not", say: "must not. mustn’t." },
        { step: 2, image: img("walk-on-grass"), top: "Don’t", build: [["[who:You]", "bạn"], ["[be:mustn’t]", "không được"], ["[key:walk]", "đi"], ["[plain:on the grass].", "trên cỏ"]], vi: "Bạn không được đi trên cỏ." },
        { step: 2, image: img("talk-in-class"), line: "[who:They] [be:mustn’t] [key:talk] [plain:in class].", vi: "Các bạn không được nói chuyện trong lớp." },
        { step: 3, bad: "He must washes his hands.", line: "[who:He] [be:must] [key:wash] [plain:his hands].", vi: "Sau must, động từ không thêm s." },
        { step: 3, bad: "You must to be quiet.", line: "[who:You] [be:must] [key:be] [plain:quiet].", vi: "Không có to sau must." },
        { step: 3, image: img("be-quiet"), ask: { q: "[plain:In the library: you] [ask:must or mustn’t] [plain:shout]?", a: "[who:You] [be:mustn’t] [key:shout]." }, vi: "Trong thư viện được la hét không?", aVi: "Không được." },
        { step: 1, image: img("wash-hands"), ask: { q: "[plain:Before lunch: you] [ask:must or mustn’t] [plain:wash your hands]?", a: "[who:You] [be:must] [key:wash] [plain:your hands]." }, vi: "Trước bữa trưa có phải rửa tay không?", aVi: "Phải." },
      ] },
      signs: [
        { image: img("homework"), text: "do your homework", must: true },
        { image: img("walk-on-grass"), text: "walk on the grass", must: false },
        { image: img("phone-off"), text: "turn off your cell phone in class", must: true },
        { image: img("talk-in-class"), text: "talk in class", must: false },
        { image: img("wash-hands"), text: "wash your hands before lunch", must: true },
        { image: img("litter"), text: "drop litter in the park", must: false },
      ],
      builder: {
        how: "Pick a person, a rule and an action. Then tap the sentence to hear it.", howVi: "Chọn người, loại nội quy và việc làm, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "You" }, { label: "We" }, { label: "They" }] },
          { label: "Which sign?", labelVi: "Biển nào?", options: [{ label: "must" }, { label: "mustn’t" }] },
          { label: "What?", labelVi: "Việc gì?", options: [{ label: "be quiet", image: img("be-quiet") }, { label: "walk on the grass", image: img("walk-on-grass") }, { label: "talk in class", image: img("talk-in-class") }] },
        ],
        rows: [["You", "Bạn"], ["We", "Chúng mình"], ["They", "Các bạn ấy"]].flatMap(([who, whoVi], i) =>
          [["must", "phải"], ["mustn’t", "không được"]].flatMap(([must, mustVi], j) =>
            [["be", "quiet", "giữ im lặng"], ["walk", "on the grass", "đi trên cỏ"], ["talk", "in class", "nói chuyện trong lớp"]].map(([verb, tail, meanVi], k) => ({
              pick: [i, j, k],
              q: `[who:${who}] [be:${must}] [key:${verb}] [plain:${tail}].`,
              qVi: `${whoVi} ${mustVi} ${meanVi}.`,
            })))),
        legend: [["who", "who"], ["be", "must / mustn’t"], ["key", "the action"], ["plain", "the rest"]],
      },
      oops: { wrong: "You mustn’t to walk on the grass.", right: "You mustn’t walk on the grass.", tip: "No to after mustn’t.", tipVi: "Sau mustn’t không có to." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 82) ---------- */
    {
      id: "3", place: "The bandstand", placeVi: "Sân khấu nhạc", title: "The park song", titleVi: "Bài hát công viên", sub: "Good or bad? Sing the park rules.", subVi: "Tốt hay xấu? Hát nội quy công viên.",
      stop: img("place-3"), page: 82, cols: 3,
      words: [
        w("walk on the path", "đi trên lối đi", "walk-on-path", "You must walk on the path.", "Bạn phải đi trên lối đi."),
        w("climb the trees", "trèo cây", "climb-tree", "You mustn’t climb the trees.", "Bạn không được trèo cây."),
        w("put litter in the can", "bỏ rác vào thùng", "litter-in-can", "You must put litter in the can.", "Bạn phải bỏ rác vào thùng."),
        w("pick the flowers", "hái hoa", "pick-flowers", "You mustn’t pick the flowers.", "Bạn không được hái hoa."),
        w("play games", "chơi trò chơi", "play-ball", "Children play games in the park.", "Các bạn nhỏ chơi trò chơi trong công viên."),
        w("keep the park clean", "giữ công viên sạch", "keep-clean", "We must keep the park clean.", "Chúng mình phải giữ công viên sạch."),
      ],
      song: {
        title: "Our park", titleVi: "Công viên của chúng mình", source: OWN, sourceVi: OWNVI,
        lines: [
          { line: "Come to the park and have some ___,", answer: "fun", other: "bed", image: img("place-3") },
          { line: "You must walk on the ___,", answer: "path", other: "bath", image: img("walk-on-path") },
          { line: "You mustn’t climb the ___,", answer: "trees", other: "keys", image: img("climb-tree") },
          { line: "Put your litter in the ___,", answer: "can", other: "pan", image: img("litter-in-can") },
          { line: "You mustn’t pick the ___,", answer: "flowers", other: "towers", image: img("pick-flowers") },
          { line: "Play for hours and ___,", answer: "hours", other: "flowers", image: img("play-ball") },
          { line: "Keep it clean and keep it ___,", answer: "green", other: "seen", image: img("keep-clean") },
          { line: "Oh, we love our ___!", answer: "park", other: "car", image: img("clean-park") },
        ],
      },
      grammar: { title: "Good or bad?", titleVi: "Tốt hay xấu?", steps: [
        { step: "Step 1 · Good · Tốt", title: "Good: you must", titleVi: "Việc tốt: phải làm", formula: "It’s good → You must + verb",
          arrows: [["keep the park clean", "You must keep the park clean.", "Việc tốt đi với must."], ["walk on the path", "You must walk on the path.", "Việc đúng cũng đi với must."]],
          en: "A good thing to do takes must.", vi: "Việc nên làm thì đi với must.", image: img("keep-clean"),
          examples: [["You must keep the park clean.", "Bạn phải giữ công viên sạch."], ["You must put litter in the can.", "Bạn phải bỏ rác vào thùng."]] },
        { step: "Step 2 · Bad · Xấu", title: "Bad: you mustn’t", titleVi: "Việc xấu: không được", formula: "It’s bad → You mustn’t + verb",
          arrows: [["pick the flowers", "You mustn’t pick the flowers.", "Việc xấu đi với mustn’t."], ["climb the trees", "You mustn’t climb the trees.", "Trèo cây nguy hiểm → không được."]],
          en: "A bad or unsafe thing takes mustn’t.", vi: "Việc xấu hoặc nguy hiểm thì đi với mustn’t.", image: img("pick-flowers"),
          examples: [["You mustn’t pick the flowers.", "Bạn không được hái hoa."], ["You mustn’t climb the trees.", "Bạn không được trèo cây."]] },
        { step: "Step 3 · Both · Cả hai", title: "Two rules, one board", titleVi: "Hai nội quy trên một bảng", formula: "You must + verb + . + You mustn’t + verb",
          arrows: [["litter", "You must put litter in the can.", "Câu với rác: phải bỏ đúng chỗ."], ["flowers", "You mustn’t pick the flowers.", "Câu với hoa: không được hái."]],
          en: "Read a thing, then choose the sign.", vi: "Xem sự vật rồi chọn biển đúng.", image: img("litter-in-can"),
          examples: [["You must walk on the path. You mustn’t walk on the grass.", "Phải đi trên lối đi. Không được đi trên cỏ."]] },
      ], slides: [
        { step: 1, image: img("keep-clean"), top: "Good", build: [["[who:You]", "bạn"], ["[be:must]", "phải"], ["[key:keep]", "giữ"], ["[plain:the park clean].", "công viên sạch"]], vi: "Bạn phải giữ công viên sạch." },
        { step: 1, image: img("walk-on-path"), line: "[who:You] [be:must] [key:walk] [plain:on the path].", vi: "Bạn phải đi trên lối đi." },
        { step: 2, image: img("pick-flowers"), top: "Bad", build: [["[who:You]", "bạn"], ["[be:mustn’t]", "không được"], ["[key:pick]", "hái"], ["[plain:the flowers].", "hoa"]], vi: "Bạn không được hái hoa." },
        { step: 2, image: img("climb-tree"), line: "[who:You] [be:mustn’t] [key:climb] [plain:the trees].", vi: "Bạn không được trèo cây." },
        { step: 3, image: img("litter-in-can"), ask: { q: "[plain:Litter:] [ask:must or mustn’t] [plain:put it in the can]?", a: "[who:You] [be:must] [key:put] [plain:litter in the can]." }, vi: "Rác thì làm gì?", aVi: "Phải bỏ vào thùng." },
        { step: 3, image: img("climb-tree"), ask: { q: "[plain:Trees:] [ask:must or mustn’t] [plain:climb them]?", a: "[who:You] [be:mustn’t] [key:climb] [plain:the trees]." }, vi: "Cây thì sao?", aVi: "Không được trèo." },
      ] },
      oops: { wrong: "You must pick the flowers.", right: "You mustn’t pick the flowers.", tip: "Picking flowers is bad: use mustn’t.", tipVi: "Hái hoa là việc xấu nên dùng mustn’t." },
    },

    /* ---------- Lesson 4 · Phonics ai, ay, a_e (page 83) ---------- */
    {
      id: "4", place: "The toy train", placeVi: "Đoàn tàu đồ chơi", title: "ai, ay and a_e", titleVi: "Âm ai, ay và a_e", sub: "Three ways to write the same long sound", subVi: "Ba cách viết cùng một âm dài /eɪ/",
      stop: img("place-4"), page: 83, cols: 3,
      words: [
        w("rain", "mưa", "rain", "I can’t play in the rain.", "Mình không chơi được khi trời mưa."),
        w("train", "tàu hỏa", "train", "The train is red.", "Đoàn tàu màu đỏ."),
        w("Monday", "thứ Hai", "monday", "It’s Monday today.", "Hôm nay là thứ Hai."),
        w("tray", "cái khay", "tray", "Put the cups on the tray.", "Đặt cốc lên khay."),
        w("case", "cái hộp, va li", "case", "The toys are in the case.", "Đồ chơi ở trong va li."),
        w("race", "cuộc đua", "race", "Let’s have a race!", "Mình chạy đua đi!"),
      ],
      chant: {
        title: "Monday rain", titleVi: "Thứ Hai trời mưa", source: OWN, sourceVi: OWNVI, image: img("chant-train"),
        lines: [
          "It’s Monday today, and I want to play.",
          "Rain, rain, it’s raining again!",
          "I open my case and I take out my train.",
          "Chuff, chuff! My train is in a race!",
          "I put my train on a big blue tray.",
          "Rain, go away! I want to play today!",
        ],
      },
      /* [before, after, spelling, word] */
      sounds: [["r", "n", "ai", "rain"], ["tr", "n", "ai", "train"], ["Mond", "", "ay", "Monday"], ["tr", "", "ay", "tray"], ["c", "s", "a_e", "case"], ["r", "c", "a_e", "race"]],
      grammar: { title: "ai, ay or a_e?", titleVi: "ai, ay hay a_e?", steps: [
        { step: "Step 1 · Middle · Giữa từ", title: "ai in the middle", titleVi: "ai thường ở giữa từ", formula: "letters + ai + letter",
          arrows: [["r + ai + n", "rain", "ai nằm giữa từ."], ["tr + ai + n", "train", "Cùng một âm /eɪ/."]],
          en: "Write ai in the middle of a word.", vi: "Âm /eɪ/ ở giữa từ thường viết ai.", image: img("train"),
          examples: [["rain, train", "mưa, tàu hỏa"]] },
        { step: "Step 2 · End · Cuối từ", title: "ay at the end", titleVi: "ay ở cuối từ", formula: "letters + ay",
          arrows: [["tr + ay", "tray", "Cuối từ viết ay."], ["Mond + ay", "Monday", "Các thứ trong tuần kết thúc bằng day."]],
          en: "Write ay at the end of a word.", vi: "Ở cuối từ thường viết ay.", image: img("tray"),
          examples: [["tray, Monday, play, today", "khay, thứ Hai, chơi, hôm nay"]] },
        { step: "Step 3 · Magic e · Chữ e câm", title: "a_e with a silent e", titleVi: "a_e có chữ e câm", formula: "c + a + s + e",
          arrows: [["cas", "case", "Thêm e câm → a đọc thành /eɪ/."], ["rac", "race", "e cuối từ không đọc."]],
          en: "The e at the end is silent, and a says its name.", vi: "Chữ e cuối không đọc, nhưng làm a đọc là /eɪ/.", image: img("race"),
          examples: [["case, race", "va li, cuộc đua"]] },
      ], slides: [
        { step: 1, image: img("rain"), top: "Middle", build: [["[plain:r]", "r"], ["[key:ai]", "âm ei"], ["[plain:n]", "n"]], vi: "rain: mưa", say: "rain." },
        { step: 1, image: img("train"), line: "[plain:tr|key:ai|plain:n]", vi: "train: tàu hỏa", say: "train." },
        { step: 2, image: img("tray"), line: "[plain:tr|key:ay]", vi: "tray: cái khay", say: "tray." },
        { step: 2, image: img("monday"), line: "[plain:Mond|key:ay]", vi: "Monday: thứ Hai", say: "Monday." },
        { step: 3, image: img("case"), line: "[plain:c|key:a|plain:s|key:e]", vi: "case: chữ e cuối không đọc", say: "case." },
        { step: 3, image: img("race"), line: "[plain:r|key:a|plain:c|key:e]", vi: "race: cuộc đua", say: "race." },
        { step: 2, image: img("play-ball"), ask: { q: "[plain:pl _ _] → [ask:ai] [plain:or] [ask:ay]?", a: "[plain:pl|key:ay]" }, vi: "play: chơi", aVi: "ay ở cuối từ.", say: "play." },
        { step: 1, image: img("rain"), ask: { q: "[plain:r _ _ n] → [ask:ai] [plain:or] [ask:ay]?", a: "[plain:r|key:ai|plain:n]" }, vi: "rain: mưa", aVi: "ai ở giữa từ.", say: "rain." },
      ] },
      oops: { wrong: "trai", right: "tray", tip: "At the end, write ay.", tipVi: "Ở cuối từ viết ay." },
    },

    /* ---------- Lesson 5 · Reading: The Gingerbread Man (page 84) ---------- */
    {
      id: "5", place: "The river bank", placeVi: "Bờ sông", title: "The Gingerbread Man", titleVi: "Người bánh gừng", sub: "A very old story: run, run, as fast as you can!", subVi: "Một truyện cổ: chạy, chạy, nhanh hết sức!",
      stop: img("place-5"), page: 84, cols: 3,
      words: [
        w("shout", "la to", "shout", "“Stop!” they shout.", "“Dừng lại!” họ la to."),
        w("chase", "đuổi theo", "chase", "The cat starts to chase him.", "Con mèo bắt đầu đuổi theo."),
        w("catch", "bắt được", "catch", "You can’t catch me!", "Bạn không bắt được tôi!"),
        w("meet", "gặp", "meet", "He is happy to meet a cat.", "Cậu ấy vui khi gặp một con mèo."),
        w("cross", "băng qua", "cross", "He can’t cross the river.", "Cậu ấy không qua sông được."),
        w("laugh", "cười", "laugh", "The fox starts to laugh.", "Con cáo bắt đầu cười."),
      ],
      reading: {
        title: "The Gingerbread Man", titleVi: "Người bánh gừng", who: "the gingerbread man", source: "A traditional tale, retold for this review (not the book’s words).", sourceVi: "Truyện cổ, kể lại cho bài ôn (không phải nguyên văn trong sách).",
        paras: [
          { en: "An old woman makes a gingerbread man. She puts him in the oven.", vi: "Một bà cụ làm một người bánh gừng. Bà cho cậu vào lò.", image: img("gb-1") },
          { en: "She opens the oven door. Out he jumps, and he runs away!", vi: "Bà mở cửa lò. Cậu nhảy ra và chạy mất!", image: img("gb-2") },
          { en: "“Stop!” she shouts. “You can’t catch me!” he laughs.", vi: "“Đứng lại!” bà la. “Bà không bắt được cháu đâu!” cậu cười.", image: img("gb-3") },
          { en: "He meets a cat. The cat wants to eat him, so it chases him.", vi: "Cậu gặp một con mèo. Mèo muốn ăn cậu nên đuổi theo.", image: img("gb-4") },
          { en: "He comes to a river. Oh no! He can’t swim.", vi: "Cậu đến một con sông. Ôi không! Cậu không biết bơi.", image: img("gb-5") },
          { en: "A fox says, “Sit on my nose.” Snap! The fox eats him.", vi: "Một con cáo bảo: “Ngồi lên mũi tôi.” Ngoạm! Cáo ăn mất cậu.", image: img("gb-6") },
        ],
        check: [
          { q: "An old woman makes a gingerbread man.", answer: true, proof: "An old woman makes a gingerbread man." },
          { q: "The gingerbread man goes to bed.", answer: false, proof: "He runs away!" },
          { q: "The gingerbread man meets a dog.", answer: false, proof: "He meets a cat." },
          { q: "The cat chases the gingerbread man.", answer: true, proof: "The cat wants to eat him, so it chases him." },
          { q: "The gingerbread man can swim.", answer: false, proof: "He can’t swim." },
          { q: "The fox eats the gingerbread man.", answer: true, proof: "Snap! The fox eats him." },
        ],
        order: ["An old woman makes a gingerbread man.", "The gingerbread man runs away.", "He meets a cat.", "He comes to a river.", "He sits on the fox’s nose.", "Snap! The fox eats him."],
      },
      grammar: { kind: "talk", title: "Say it like the story", titleVi: "Nói như trong truyện", steps: [
        { step: "Step 1 · Can’t · Không thể", title: "You can’t catch me!", titleVi: "Bạn không bắt được tôi!", formula: "You / He + can’t + verb",
          arrows: [["catch me", "You can’t catch me!", "can’t + động từ nguyên."], ["swim", "He can’t swim.", "he cũng dùng can’t, không thêm s."]],
          en: "Use can’t for something no one is able to do.", vi: "Không làm được thì dùng can’t.", image: img("gb-5"),
          examples: [["You can’t catch me!", "Bạn không bắt được tôi!"], ["He can’t swim.", "Cậu ấy không biết bơi."]] },
        { step: "Step 2 · Start · Bắt đầu", title: "He starts to …", titleVi: "Cậu ấy bắt đầu …", formula: "He / She + starts to + verb",
          arrows: [["run", "He starts to run.", "starts to + động từ nguyên."], ["laugh", "The fox starts to laugh.", "Một người, một con: start thêm s."]],
          en: "Use starts to when something begins.", vi: "Việc vừa bắt đầu thì dùng starts to.", image: img("chase"),
          examples: [["The cat starts to chase him.", "Con mèo bắt đầu đuổi theo."]] },
      ], slides: [
        { step: 1, image: img("gb-3"), top: "Can’t", build: [["[who:You]", "bạn"], ["[be:can’t]", "không thể"], ["[key:catch]", "bắt"], ["[plain:me]!", "tôi"]], vi: "Bạn không bắt được tôi!" },
        { step: 1, image: img("gb-5"), line: "[who:He] [be:can’t] [key:swim].", vi: "Cậu ấy không biết bơi." },
        { step: 1, bad: "He can’t swims.", line: "[who:He] [be:can’t] [key:swim].", vi: "Sau can’t, động từ không thêm s." },
        { step: 2, image: img("chase"), top: "Start", build: [["[who:The cat]", "con mèo"], ["[be:starts to]", "bắt đầu"], ["[key:chase]", "đuổi"], ["[plain:him].", "cậu ấy"]], vi: "Con mèo bắt đầu đuổi theo cậu." },
        { step: 2, image: img("laugh"), ask: { q: "[ask:What] [be:does] [who:the fox] [plain:do]?", a: "[who:The fox] [be:starts to] [key:laugh]." }, vi: "Con cáo làm gì?", aVi: "Cáo bắt đầu cười." },
      ] },
      oops: { wrong: "He can’t to swim.", right: "He can’t swim.", tip: "No to after can’t.", tipVi: "Sau can’t không có to." },
    },

    /* ---------- Lesson 6 · Listening, speaking and writing (page 85) ---------- */
    {
      id: "6", place: "The park library", placeVi: "Thư viện công viên", title: "Library rules", titleVi: "Nội quy thư viện", sub: "Listen, play the rule game, and join with and or or", subVi: "Nghe, chơi trò nội quy và nối câu bằng and, or",
      stop: img("place-6"), page: 85, cols: 3,
      words: [
        w("eat a sandwich", "ăn bánh mì kẹp", "eat-sandwich", "You mustn’t eat a sandwich here.", "Bạn không được ăn bánh ở đây."),
        w("turn off your phone", "tắt điện thoại", "phone-off", "Please turn off your phone.", "Bạn hãy tắt điện thoại."),
        w("make a noise", "làm ồn", "make-noise", "You mustn’t make a noise.", "Bạn không được làm ồn."),
        w("run", "chạy", "run-library", "You mustn’t run in the library.", "Bạn không được chạy trong thư viện."),
        w("put the books back", "cất sách lại", "books-back", "You must put the books back.", "Bạn phải cất sách lại chỗ cũ."),
        w("shelf", "giá sách", "shelf", "The books are on the shelf.", "Sách ở trên giá."),
      ],
      listening: {
        title: "Ben and his dad", titleVi: "Ben và bố", source: OWN, sourceVi: OWNVI,
        script: ["Listen, Ben. This is the library.", "You mustn’t make a noise here.", "And you mustn’t run.", "Oh, and you mustn’t eat your sandwich.", "Please turn off your cell phone.", "And you must put the books back on the shelf."],
        /* pictures a–e in the order they are shown; `at` = the place each has in the recording (1–5) */
        pics: [
          { letter: "a", label: "a boy eating a sandwich", image: img("eat-sandwich"), at: 3 },
          { letter: "b", label: "a boy turning off a phone", image: img("phone-off"), at: 4 },
          { letter: "c", label: "a boy making a noise", image: img("make-noise"), at: 1 },
          { letter: "d", label: "a boy running", image: img("run-library"), at: 2 },
          { letter: "e", label: "a boy putting books back", image: img("books-back"), at: 5 },
        ],
      },
      writing: {
        title: "and or or?", titleVi: "and hay or?",
        note: "Use and after a yes sentence. Use or after mustn’t or don’t.", noteVi: "Câu khẳng định dùng and. Sau mustn’t, don’t dùng or.",
        items: [
          { a: "You mustn’t eat", b: "drink in the library.", answer: "or" },
          { a: "Tim doesn’t play soccer", b: "basketball.", answer: "or" },
          { a: "Lisa likes apples", b: "bananas.", answer: "and" },
          { a: "Ben reads", b: "writes in the library.", answer: "and" },
        ],
      },
      grammar: { title: "and or or", titleVi: "and và or", steps: [
        { step: "Step 1 · Yes · Khẳng định", title: "and joins two yes things", titleVi: "and nối hai điều có", formula: "Lisa likes + apples + and + bananas",
          arrows: [["Lisa likes apples. Lisa likes bananas.", "Lisa likes apples and bananas.", "Gộp hai câu, giữ and."], ["books + comics", "books and comics", "Hai thứ đều thích → and."]],
          en: "In a yes sentence, join with and.", vi: "Câu khẳng định thì nối bằng and.", image: img("shelf"),
          examples: [["Lisa likes apples and bananas.", "Lisa thích táo và chuối."]] },
        { step: "Step 2 · No · Phủ định", title: "or joins two no things", titleVi: "or nối hai điều không", formula: "Tim doesn’t play + soccer + or + basketball",
          arrows: [["He doesn’t play soccer. He doesn’t play basketball.", "He doesn’t play soccer or basketball.", "Câu phủ định → đổi thành or."], ["mustn’t eat + mustn’t drink", "mustn’t eat or drink", "Sau mustn’t cũng dùng or."]],
          en: "After don’t, doesn’t or mustn’t, join with or.", vi: "Sau don’t, doesn’t hoặc mustn’t thì nối bằng or.", image: img("eat-sandwich"),
          examples: [["You mustn’t eat or drink.", "Bạn không được ăn hay uống."]] },
      ], slides: [
        { step: 1, image: img("books-back"), top: "and", build: [["[who:Ben]", "Ben"], ["[be:reads]", "đọc"], ["[key:and]", "và"], ["[be:writes].", "viết"]], vi: "Ben đọc và viết." },
        { step: 1, image: img("shelf"), line: "[who:Lisa] [be:likes] [plain:apples] [key:and] [plain:bananas].", vi: "Lisa thích táo và chuối." },
        { step: 2, image: img("eat-sandwich"), top: "or", build: [["[who:You]", "bạn"], ["[be:mustn’t]", "không được"], ["[plain:eat]", "ăn"], ["[key:or]", "hay"], ["[plain:drink].", "uống"]], vi: "Bạn không được ăn hay uống." },
        { step: 2, bad: "Tim doesn’t play soccer and basketball.", line: "[who:Tim] [be:doesn’t] [plain:play soccer] [key:or] [plain:basketball].", vi: "Câu phủ định dùng or." },
        { step: 2, image: img("make-noise"), ask: { q: "[plain:You mustn’t shout] [ask:and or or] [plain:run]?", a: "[plain:You mustn’t shout] [key:or] [plain:run]." }, vi: "Không được la hay chạy.", aVi: "Dùng or." },
        { step: 1, image: img("shelf"), ask: { q: "[plain:I like books] [ask:and or or] [plain:comics]?", a: "[plain:I like books] [key:and] [plain:comics]." }, vi: "Mình thích sách và truyện tranh.", aVi: "Dùng and." },
      ] },
      oops: { wrong: "You mustn’t run and shout.", right: "You mustn’t run or shout.", tip: "After mustn’t, use or.", tipVi: "Sau mustn’t dùng or." },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["1", 0], ["1", 2], ["1", 5], ["1", 6], ["2", 4], ["2", 5], ["3", 2], ["4", 1], ["4", 3], ["5", 2], ["6", 2], ["6", 5]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What is this?", answer: "a fountain", options: ["a fountain", "a playground", "a path"], image: "assets/img/fountain.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is this?", answer: "a garbage can", options: ["a garbage can", "a tray", "a case"], image: "assets/img/garbage-can.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What is this?", answer: "litter", options: ["litter", "grass", "flowers"], image: "assets/img/litter.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "Children can play on the swings at the ___.", answer: "playground", options: ["playground", "fountain", "path"], image: "assets/img/playground.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "There ___ lots of flowers.", answer: "are", options: ["are", "is", "am"], image: "assets/img/flowers.webp" },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: Holly wants to pick the flowers.", passage: "Holly: Look at the flowers! I want to pick them. Amy: No, Holly! You mustn’t pick the flowers.", answer: "True", image: "assets/img/story-2.webp" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Leo falls into the fountain.", passage: "Amy: Be careful, Leo! Look out for the fountain! Leo: Oh no! Holly: Leo is in the fountain! Leo: I’m all wet! Amy: Next time, walk!", answer: "True", hint: "Read what Holly says." },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Why must Leo walk next time?", passage: "Amy: Be careful, Leo! Look out for the fountain! Leo: Oh no! Holly: Leo is in the fountain! Leo: I’m all wet! Amy: Next time, walk!", answer: "Because he fell in the fountain.", options: ["Because he fell in the fountain.", "Because he is tired.", "Because he has a ball."], hint: "Read what Leo says: I’m all wet!" },
    { id: "l1-09", lesson: "1", mode: "blank", prompt: "Walk on the ___, not on the grass.", answer: "path", image: "assets/img/path.webp", hint: "p _ t h" },
    { id: "l1-10", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "There is a fountain in the park.", words: ["There", "is", "a", "fountain", "in", "the", "park."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "We ___ do our homework.", answer: "must", options: ["must", "mustn’t", "are"], image: "assets/img/homework.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "They ___ talk in class.", answer: "mustn’t", options: ["mustn’t", "must", "are"], image: "assets/img/talk-in-class.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "You must ___ your cell phone in class.", answer: "turn off", options: ["turn off", "turn on", "talk on"], image: "assets/img/phone-off.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "You mustn’t ___ on the grass.", answer: "walk", options: ["walk", "walks", "to walk"], image: "assets/img/walk-on-grass.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Before lunch you must ___ your hands.", answer: "wash", options: ["wash", "washes", "washing"], image: "assets/img/wash-hands.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Which sentence is right?", answer: "He must be quiet.", options: ["He must be quiet.", "He musts be quiet.", "He must to be quiet."], image: "assets/img/be-quiet.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "“You must do your homework.” Which one means the same?", answer: "Do your homework!", options: ["Do your homework!", "Don’t do your homework!", "You can’t do your homework."], image: "assets/img/homework.webp" },
    { id: "l2-08", lesson: "2", mode: "blank", prompt: "In the library you must be ___.", answer: "quiet", image: "assets/img/be-quiet.webp", hint: "q _ i e t" },
    { id: "l2-09", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "You mustn’t talk in class.", words: ["You", "mustn’t", "talk", "in", "class."], image: "assets/img/talk-in-class.webp" },
    { id: "l2-10", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We must do our homework.", words: ["We", "must", "do", "our", "homework."], image: "assets/img/homework.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "You ___ pick the flowers.", answer: "mustn’t", options: ["mustn’t", "must", "do"], image: "assets/img/pick-flowers.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "You ___ put litter in the can.", answer: "must", options: ["must", "mustn’t", "are"], image: "assets/img/litter-in-can.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Is it good or bad to climb the trees?", answer: "bad", options: ["bad", "good"], image: "assets/img/climb-tree.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Which rule is right?", answer: "You must keep the park clean.", options: ["You must keep the park clean.", "You mustn’t keep the park clean.", "You must drop litter."], image: "assets/img/keep-clean.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What are the children doing?", answer: "playing games", options: ["playing games", "climbing trees", "picking flowers"], image: "assets/img/play-ball.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "You must walk on the ___.", answer: "path", options: ["path", "grass", "flowers"], image: "assets/img/walk-on-path.webp" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: You mustn’t pick the flowers in the park.", answer: "True", image: "assets/img/pick-flowers.webp" },
    { id: "l3-08", lesson: "3", mode: "blank", prompt: "Put your litter in the garbage ___.", answer: "can", image: "assets/img/litter-in-can.webp", hint: "c _ n" },
    { id: "l3-09", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "You mustn’t climb the trees.", words: ["You", "mustn’t", "climb", "the", "trees."], image: "assets/img/climb-tree.webp" },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We must keep the park clean.", words: ["We", "must", "keep", "the", "park", "clean."], image: "assets/img/keep-clean.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "r _ _ n", answer: "ai", options: ["ai", "ay", "a_e"], image: "assets/img/rain.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "tr _ _", answer: "ay", options: ["ay", "ai", "a_e"], image: "assets/img/tray.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What is this?", answer: "case", options: ["case", "race", "tray"], image: "assets/img/case.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What is this?", answer: "train", options: ["train", "rain", "tray"], image: "assets/img/train.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word has a_e?", answer: "race", options: ["race", "rain", "Monday"], image: "assets/img/race.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word ends in ay?", answer: "Monday", options: ["Monday", "rain", "race"], image: "assets/img/monday.webp" },
    { id: "l4-07", lesson: "4", mode: "tf", prompt: "True or False: “Tray” ends in ay.", answer: "True", image: "assets/img/tray.webp" },
    { id: "l4-08", lesson: "4", mode: "blank", prompt: "It’s raining, so I can’t play in the ___.", answer: "rain", image: "assets/img/rain.webp", hint: "r _ _ n" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Sunday, ___, Tuesday", answer: "Monday", image: "assets/img/monday.webp", accept: ["Monday", "monday"] },
    { id: "l4-10", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Rain, go away!", words: ["Rain,", "go", "away!"], image: "assets/img/rain.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who makes the gingerbread man?", passage: "An old woman makes a gingerbread man. She puts him in the oven.", answer: "an old woman", options: ["an old woman", "a fox", "a cat"] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What does the gingerbread man do?", passage: "She opens the oven door. Out he jumps, and he runs away!", answer: "He runs away.", options: ["He runs away.", "He goes to bed.", "He swims."] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Who does he meet?", passage: "He meets a cat. The cat wants to eat him, so it chases him.", answer: "a cat", options: ["a cat", "a dog", "a horse"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Why can’t he cross the river?", passage: "He comes to a river. Oh no! He can’t swim.", answer: "He can’t swim.", options: ["He can’t swim.", "He can’t run.", "It’s too hot."] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Who eats him in the end?", passage: "A fox says, “Sit on my nose.” Snap! The fox eats him.", answer: "the fox", options: ["the fox", "the old woman", "the cat"] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Which one is this?", answer: "chase", options: ["chase", "cross", "shout"], image: "assets/img/chase.webp" },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "Who says “You can’t catch me”?", passage: "“Stop!” she shouts. “You can’t catch me!” he laughs.", answer: "the gingerbread man", options: ["the gingerbread man", "the old woman", "the cat"], hint: "Read who laughs." },
    { id: "l5-08", lesson: "5", mode: "blank", prompt: "You are very fast! I can’t ___ you! (bắt được)", answer: "catch", image: "assets/img/catch.webp", accept: ["catch"] },
    { id: "l5-09", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "You can’t catch me!", words: ["You", "can’t", "catch", "me!"], image: "assets/img/catch.webp" },
    { id: "l5-10", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The cat starts to chase him.", words: ["The", "cat", "starts", "to", "chase", "him."], image: "assets/img/gb-4.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What mustn’t you do here?", answer: "make a noise", options: ["make a noise", "read a book", "be quiet"], image: "assets/img/make-noise.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What is he doing?", answer: "eating a sandwich", options: ["eating a sandwich", "running", "turning off a phone"], image: "assets/img/eat-sandwich.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Put the books back on the ___.", answer: "shelf", options: ["shelf", "grass", "train"], image: "assets/img/books-back.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Lisa likes apples ___ bananas.", answer: "and", options: ["and", "or", "but"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Tim doesn’t play soccer ___ basketball.", answer: "or", options: ["or", "and", "so"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "You mustn’t eat ___ drink in the library.", answer: "or", options: ["or", "and", "but"], image: "assets/img/eat-sandwich.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Where are Ben and his dad?", passage: "Listen, Ben. This is the library. You mustn’t make a noise here.", answer: "in a library", options: ["in a library", "in a playground", "on a train"], hint: "This is the …" },
    { id: "l6-08", lesson: "6", mode: "tf", prompt: "True or False: Ben must run in the library.", passage: "You mustn’t make a noise here. And you mustn’t run.", answer: "False", hint: "Find the word run." },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "You must turn ___ your cell phone.", answer: "off", image: "assets/img/phone-off.webp", hint: "o _ _" },
    { id: "l6-10", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "You must put the books back.", words: ["You", "must", "put", "the", "books", "back."], image: "assets/img/books-back.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "What must Ben do with the books?", passage: "Please turn off your cell phone. And you must put the books back on the shelf.", answer: "put them back on the shelf", options: ["put them back on the shelf", "eat them", "run with them"], hint: "Read the last sentence." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one is a rule for the park?", answer: "You mustn’t walk on the grass.", options: ["You mustn’t walk on the grass.", "You must walk on the grass.", "You mustn’t be quiet."], image: "assets/img/walk-on-grass.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which word has the same sound as rain?", answer: "race", options: ["race", "grass", "path"], image: "assets/img/race.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "There is a ___ in the park. Water comes out of it.", answer: "fountain", options: ["fountain", "garbage can", "path"], image: "assets/img/fountain.webp" },
    { id: "mx-04", lesson: "mix", mode: "tf", prompt: "True or False: You must put litter in the garbage can.", answer: "True", image: "assets/img/litter-in-can.webp" },
    { id: "mx-05", lesson: "mix", mode: "tf", prompt: "True or False: The gingerbread man can swim.", passage: "He comes to a river. Oh no! He can’t swim.", answer: "False" },
    { id: "mx-06", lesson: "mix", mode: "blank", prompt: "Let’s go to the play___.", answer: "ground", image: "assets/img/playground.webp" },
    { id: "mx-07", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "There are lots of trees.", words: ["There", "are", "lots", "of", "trees."], image: "assets/img/trees.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "You mustn’t ___ a noise in the library.", answer: "make", options: ["make", "makes", "to make"], image: "assets/img/make-noise.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit10-park-rangers", title: "Park Rangers", titleWords: ["Park", "Rangers"], course: "Family and Friends 3, Unit 10", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "Green Gate Park: the child starts work as a junior park ranger and visits six places in the park, one for each lesson",
      navigation: "a signpost that stays at the side of the screen, one board for each place in the park, then the clean-up, the question hut and the games",
      signature: "round green must and red mustn’t signs; park notice boards for grammar; a big clean-up where every right answer puts one piece of litter in the can until the park blooms",
      fonts: ["Rowdies", "Signika", "Itim"],
      palette: ["#46421c", "#b4dc45", "#5c7a14", "#f26d7b", "#6a52c4", "#f4f8ee"],
      motifs: ["signpost", "rule signs", "notice boards", "litter and flowers"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A sunny park with a gate, a path, a fountain and a playground; a young ranger waves", line: "You are the new park ranger. What must people do here?", lineVi: "Em là kiểm lâm công viên mới. Ở đây mọi người phải làm gì?", start: "Open the gate", focus: "50% 50%" },
    guide: { name: "Ranger Rosa", image: img("ranger"), face: img("ranger-face"), alt: "Ranger Rosa", hello: "Hello, new ranger! Help me look after the park." },
    icons: Object.fromEntries(["back", "next", "up", "close", "listen", "ear", "hand", "box", "check", "cross", "star", "arrow", "arrow-down", "present", "map", "fullscreen", "bar", "pin", "play", "again", "eye", "flag", "crest", "sign-must", "sign-mustnt", "game-match", "game-fill", "game-trail", "game-joust", "knight-a", "knight-b", "castle", "favicon"].map((n) => [n, icon(n)])),
    lessons,
    final: {
      intro: "The park is full of litter. Every right answer puts one piece in the can.",
      introVi: "Công viên đầy rác. Mỗi câu đúng bỏ được một mẩu rác vào thùng.",
      summary: [
        { lesson: "In the park!", lessonVi: "Trong công viên", cue: "What is in the park?", cueVi: "Trong công viên có gì?", reply: "There is a fountain. There are lots of trees.", replyVi: "Có một đài phun nước. Có nhiều cây.", key: "There is … · There are …", keyVi: "một vật · nhiều vật" },
        { lesson: "Rules, please!", lessonVi: "Nội quy nhé!", cue: "What must you do?", cueVi: "Bạn phải làm gì?", reply: "You must do your homework.", replyVi: "Bạn phải làm bài tập.", key: "must + verb · mustn’t + verb", keyVi: "phải · không được" },
        { lesson: "The park song", lessonVi: "Bài hát công viên", cue: "Is it good to pick the flowers?", cueVi: "Hái hoa có tốt không?", reply: "No. You mustn’t pick the flowers.", replyVi: "Không. Bạn không được hái hoa.", key: "good → must · bad → mustn’t", keyVi: "tốt → must · xấu → mustn’t" },
        { lesson: "ai, ay and a_e", lessonVi: "Âm ai, ay, a_e", cue: "How do you spell it?", cueVi: "Đánh vần thế nào?", reply: "rain, tray, race", replyVi: "mưa, khay, cuộc đua", key: "ai in the middle · ay at the end · a_e", keyVi: "giữa · cuối · e câm" },
        { lesson: "The Gingerbread Man", lessonVi: "Người bánh gừng", cue: "Can you catch him?", cueVi: "Bạn bắt được cậu ấy không?", reply: "No, I can’t. He can’t swim!", replyVi: "Không. Cậu ấy không biết bơi!", key: "can’t + verb", keyVi: "không thể + động từ" },
        { lesson: "Library rules", lessonVi: "Nội quy thư viện", cue: "What mustn’t you do in the library?", cueVi: "Trong thư viện không được làm gì?", reply: "You mustn’t eat or make a noise.", replyVi: "Không được ăn hay làm ồn.", key: "and (yes) · or (no)", keyVi: "and cho câu có · or cho câu không" },
      ],
      skip: [],
      stop: img("clean-park"),
    },
    collect: {
      lock: "can",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "Litter in the can: {n} of {total}", boardVi: "Rác đã vào thùng: {n}/{total}",
      got: "In the can! “{word}”", gotVi: "Vào thùng rồi! “{vi}”",
      all: "The park is clean. You are a real ranger!", allVi: "Công viên sạch rồi. Em là kiểm lâm thực thụ!",
      some: "{n} pieces are in the can. Try again for the rest.", someVi: "{n} mẩu rác đã vào thùng. Thử lại nhé.",
      again: "Clean up again", againVi: "Dọn lại",
      how: "Answer the question to pick up one piece of litter.", finish: "Finish the day", cheerAll: "Great work, Ranger!", cheerSome: "Nice work!",
    },
    questions: QUESTIONS,
  };
})();
