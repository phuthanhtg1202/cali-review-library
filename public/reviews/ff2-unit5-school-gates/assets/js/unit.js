/* School Gates, Family and Friends 2 Unit 5 “We have English!” (Student Book pages 40–47, with Art Time).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/school.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the card's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#6b1f2e", accent1: "#ffc93c", accent2: "#1f7a52", accent3: "#ff8a5c", accent4: "#1b6fb3", paper: "#fdfaf2", ink: "#1d2033" };

  const story = {
    title: "We have English!", titleVi: "Chúng mình học tiếng Anh!", right: ["Tim", "Mom"],
    panels: [
      { image: img("story-1"), alt: "Rosy and Tim look at the class timetable on the wall", lines: [
        ["Rosy", "What do we have on Monday?", "Thứ Hai chúng mình học gì?"],
        ["Tim", "We have English. Then we have math.", "Chúng mình học tiếng Anh. Sau đó học toán."]] },
      { image: img("story-2"), alt: "Rosy points at Thursday on the timetable", lines: [
        ["Rosy", "When do we have P.E.?", "Khi nào chúng mình học thể dục?"],
        ["Tim", "We have P.E. on Thursday.", "Chúng mình học thể dục vào thứ Năm."],
        ["Rosy", "Oh good!", "Hay quá!"]] },
      { image: img("story-3"), alt: "On Thursday morning Mom gives Rosy and Tim their P.E. bags", lines: [
        ["Mom", "Don’t forget these.", "Đừng quên mấy cái này nhé."],
        ["Tim", "Oh yes. Our P.E. bags.", "À đúng rồi. Túi đồ thể dục của chúng con."]] },
      { image: img("story-4"), alt: "Tim opens a bag and finds Rosy’s pink clothes", lines: [
        ["Tim", "Oh no! This is Rosy’s bag. I can’t play soccer now!", "Ôi không! Đây là túi của Rosy. Giờ mình không chơi bóng đá được rồi!"]] },
      { image: img("story-5"), alt: "The P.E. teacher blows her whistle on the field", lines: [
        ["Teacher", "It’s time for soccer.", "Đến giờ đá bóng rồi."]] },
      { image: img("story-6"), alt: "The teacher points to two boys who hold out spare P.E. clothes for Tim", lines: [
        ["Teacher", "You can wear their clothes, Tim.", "Em có thể mặc quần áo của các bạn ấy, Tim."],
        ["Tim", "Thank you very much!", "Em cảm ơn cô nhiều ạ!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 40) ---------- */
    {
      id: "1", title: "School subjects", titleVi: "Các môn học", sub: "Tim takes the wrong P.E. bag!", subVi: "Tim cầm nhầm túi đồ thể dục!",
      stop: img("english"), page: 40, cols: 3,
      words: [
        w("art", "môn mỹ thuật", "art", "We have art on Wednesday.", "Chúng mình học mỹ thuật vào thứ Tư.", { tag: "red" }),
        w("math", "môn toán", "math", "Then we have math.", "Sau đó chúng mình học toán.", { tag: "blue" }),
        w("English", "môn tiếng Anh", "english", "We have English on Monday.", "Chúng mình học tiếng Anh vào thứ Hai.", { tag: "yellow" }),
        w("science", "môn khoa học", "science", "We have science on Tuesday.", "Chúng mình học khoa học vào thứ Ba.", { tag: "green" }),
        w("P.E.", "môn thể dục", "pe", "We have P.E. on Thursday.", "Chúng mình học thể dục vào thứ Năm.", { tag: "red", say: "P E" }),
        w("music", "môn âm nhạc", "music", "We have music on Thursday.", "Chúng mình học âm nhạc vào thứ Năm.", { tag: "blue" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask about a day", titleVi: "Hỏi về một ngày", formula: "What + do we have + on + day? → We have + subject.",
          en: "Ask what lessons you have on a day.", vi: "Hỏi một ngày học những môn gì.", image: img("story-1"),
          examples: [["What do we have on Monday?", "Thứ Hai chúng mình học gì?"], ["We have English. Then we have math.", "Chúng mình học tiếng Anh. Sau đó học toán."]] },
        { step: "Step 2 · Then · Sau đó", title: "Say what comes next", titleVi: "Nói môn học tiếp theo", formula: "We have + subject. + Then + we have + subject.",
          en: "Then tells us the next lesson.", vi: "Then cho biết môn học tiếp theo.", image: img("math"),
          examples: [["We have English. Then we have math.", "Chúng mình học tiếng Anh. Sau đó học toán."]] },
        { step: "Step 3 · Remember · Nhắc nhở", title: "Help a friend", titleVi: "Nhắc và giúp bạn", formula: "Don’t forget + these. → Thank you very much!",
          en: "Remind people and say thank you.", vi: "Nhắc người khác và nói cảm ơn.", image: img("story-3"),
          examples: [["Don’t forget these.", "Đừng quên mấy cái này nhé."], ["Thank you very much!", "Cảm ơn nhiều ạ!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:do] [who:we] [key:have]", "chúng mình học"], ["[plain:on Monday]?", "vào thứ Hai"]], vi: "Thứ Hai chúng mình học gì?" },
        { step: 1, image: img("english"), top: "Answer", build: [["[who:We] [key:have]", "chúng mình học"], ["[plain:English].", "tiếng Anh"]], vi: "Chúng mình học tiếng Anh." },
        { step: 2, images: [img("english"), img("math")], top: "Next", line: "[who:We] [key:have] [plain:English]. [ask:Then] [who:we] [key:have] [plain:math].", vi: "Học tiếng Anh, sau đó học toán." },
        { step: 3, image: img("story-3"), top: "Remember!", line: "[be:Don’t forget] [key:these].", vi: "Đừng quên mấy cái này nhé." },
        { step: 3, image: img("story-6"), top: "Say thank you", line: "[key:Thank you] [plain:very much]!", vi: "Cảm ơn nhiều ạ!" },
        { step: 1, image: img("story-1"), ask: { q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Monday]?", a: "[who:We] [key:have] [plain:English]." }, vi: "Thứ Hai chúng mình học gì?", aVi: "Chúng mình học tiếng Anh." },
      ] },
      story,
      oops: { wrong: "What we have on Monday?", right: "What do we have on Monday?", tip: "Put do after What.", tipVi: "Nhớ thêm do sau What." },
    },

    /* ---------- Lesson 2 · Grammar (page 41) ---------- */
    {
      id: "2", title: "Our timetable", titleVi: "Thời khóa biểu của chúng mình", sub: "What do we have? When do we have it?", subVi: "Học môn gì? Khi nào học?",
      stop: img("timetable"), page: 41, cols: 3,
      words: [
        w("Monday", "thứ Hai", "monday", "We have math on Monday.", "Thứ Hai chúng mình học toán.", { tag: "yellow" }),
        w("Tuesday", "thứ Ba", "tuesday", "We have science on Tuesday.", "Thứ Ba chúng mình học khoa học.", { tag: "green" }),
        w("Wednesday", "thứ Tư", "wednesday", "We have art on Wednesday.", "Thứ Tư chúng mình học mỹ thuật.", { tag: "red" }),
        w("Thursday", "thứ Năm", "thursday", "We have music on Thursday.", "Thứ Năm chúng mình học âm nhạc.", { tag: "blue" }),
        w("our bags", "túi của chúng mình", "our-bags", "These are our P.E. bags.", "Đây là túi đồ thể dục của chúng mình.", { tag: "green" }),
        w("their clothes", "quần áo của các bạn ấy", "their-clothes", "You can wear their clothes.", "Em có thể mặc quần áo của các bạn ấy.", { tag: "red" }),
      ],
      grammar: { title: "What and when", titleVi: "Học gì và khi nào", steps: [
        { step: "Step 1 · What? · Học gì?", title: "What do we have on …?", titleVi: "Ngày … học gì?", formula: "What do we have + on + day? → We have + subject.",
          arrows: [["day", "on Monday", "Trước tên thứ dùng on.", "Use on before a day.", "change"], ["What we have on Monday?", "What do we have on Monday?", "Câu hỏi cần do.", "A question needs do.", "fix"], ["subject", "We have English.", "Trả lời bằng We have + môn học.", "Answer with We have + the subject.", "change"]],
          en: "Ask about a day; answer with the subject.", vi: "Hỏi về một ngày, trả lời bằng tên môn học.", image: img("monday"),
          examples: [["What do we have on Monday?", "Thứ Hai chúng mình học gì?"], ["We have math.", "Chúng mình học toán."]] },
        { step: "Step 2 · When? · Khi nào?", title: "When do we have …?", titleVi: "Khi nào học …?", formula: "When do we have + subject? → We have + subject + on + day.",
          arrows: [["What", "When", "Hỏi về thời gian thì dùng When.", "Ask about time with When.", "change"], ["We have P.E. in Thursday.", "We have P.E. on Thursday.", "Thứ trong tuần đi với on.", "Days go with on.", "fix"]],
          en: "Ask about the day; answer with on + the day.", vi: "Hỏi ngày nào, trả lời bằng on + thứ.", image: img("thursday"),
          examples: [["When do we have P.E.?", "Khi nào chúng mình học thể dục?"], ["We have P.E. on Thursday.", "Chúng mình học thể dục vào thứ Năm."]] },
        { step: "Step 3 · our / their · của chúng mình / của họ", title: "Whose is it?", titleVi: "Của ai?", formula: "our + thing (we have it)\ntheir + thing (they have it)",
          arrows: [["we", "our bags", "Của chúng mình → our.", "Things we have: our.", "change"], ["they", "their clothes", "Của các bạn ấy → their.", "Things they have: their.", "change"], ["These are we bags.", "These are our bags.", "Trước đồ vật dùng our, không dùng we.", "Use our before a thing, not we.", "fix"]],
          en: "our = we have it; their = they have it.", vi: "our = của chúng mình; their = của họ.", images: [img("our-bags"), img("their-clothes")],
          examples: [["These are our P.E. bags.", "Đây là túi đồ thể dục của chúng mình."], ["You can wear their clothes.", "Em có thể mặc quần áo của các bạn ấy."]] },
      ], slides: [
        { step: 1, image: img("monday"), top: "A day", build: [["[ask:What]", "cái gì"], ["[be:do] [who:we] [key:have]", "chúng mình học"], ["[plain:on Monday]?", "vào thứ Hai"]], vi: "Thứ Hai chúng mình học gì?" },
        { step: 1, image: img("math"), top: "The subject", line: "[who:We] [key:have] [plain:math].", vi: "Chúng mình học toán." },
        { step: 1, bad: "What we have on Monday?", line: "[ask:What] [be:do] [who:we] [key:have] [plain:on Monday]?", vi: "Nhớ thêm do." },
        { step: 2, image: img("thursday"), top: "When?", build: [["[ask:When]", "khi nào"], ["[be:do] [who:we] [key:have]", "chúng mình học"], ["[plain:P.E.]?", "thể dục"]], vi: "Khi nào chúng mình học thể dục?" },
        { step: 2, image: img("pe"), top: "on + day", build: [["[who:We] [key:have] [plain:P.E.]", "chúng mình học thể dục"], ["[plain:on Thursday].", "vào thứ Năm"]], vi: "Chúng mình học thể dục vào thứ Năm." },
        { step: 2, bad: "We have P.E. in Thursday.", line: "[who:We] [key:have] [plain:P.E.] [plain:on Thursday].", vi: "Thứ trong tuần đi với on." },
        { step: 3, image: img("our-bags"), top: "our", line: "[plain:These are] [who:our] [key:P.E. bags].", vi: "Đây là túi đồ thể dục của chúng mình." },
        { step: 3, image: img("their-clothes"), top: "their", line: "[plain:You can wear] [who:their] [key:clothes].", vi: "Em có thể mặc quần áo của các bạn ấy." },
        { step: 1, image: img("tuesday"), ask: { q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Tuesday]?", a: "[who:We] [key:have] [plain:science]." }, vi: "Thứ Ba chúng mình học gì?", aVi: "Chúng mình học khoa học." },
        { step: 2, image: img("art"), ask: { q: "[ask:When] [be:do] [who:we] [key:have] [plain:art]?", a: "[who:We] [key:have] [plain:art] [plain:on Wednesday]." }, vi: "Khi nào chúng mình học mỹ thuật?", aVi: "Chúng mình học mỹ thuật vào thứ Tư." },
      ] },
      builder: {
        how: "Pick a day, then tap a coloured block to hear it.", howVi: "Chọn một ngày, rồi chạm vào khối màu để nghe.",
        pickers: [{ label: "Pick a day", labelVi: "Chọn một ngày", options: [
          { label: "Monday", image: img("monday") }, { label: "Tuesday", image: img("tuesday") }, { label: "Wednesday", image: img("wednesday") }, { label: "Thursday", image: img("thursday") }] }],
        rows: [
          { pick: [0], q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Monday]?", a: "[who:We] [key:have] [plain:math].", qVi: "Thứ Hai chúng mình học gì?", aVi: "Chúng mình học toán.", image: img("math") },
          { pick: [1], q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Tuesday]?", a: "[who:We] [key:have] [plain:science].", qVi: "Thứ Ba chúng mình học gì?", aVi: "Chúng mình học khoa học.", image: img("science") },
          { pick: [2], q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Wednesday]?", a: "[who:We] [key:have] [plain:art].", qVi: "Thứ Tư chúng mình học gì?", aVi: "Chúng mình học mỹ thuật.", image: img("art") },
          { pick: [3], q: "[ask:What] [be:do] [who:we] [key:have] [plain:on Thursday]?", a: "[who:We] [key:have] [plain:music].", qVi: "Thứ Năm chúng mình học gì?", aVi: "Chúng mình học âm nhạc.", image: img("music") },
        ],
        legend: [["ask", "What / When"], ["be", "do"], ["who", "we"], ["key", "have"], ["plain", "the day or subject"]],
      },
      oops: { wrong: "These are we bags.", right: "These are our bags.", tip: "Before a thing, say our, not we.", tipVi: "Trước đồ vật, dùng our chứ không dùng we." },
    },

    /* ---------- Lesson 3 · Song (page 42) ---------- */
    {
      id: "3", title: "At our school", titleVi: "Ở trường chúng mình", sub: "Places at school and a song", subVi: "Các nơi ở trường và một bài hát",
      stop: img("school-yard"), page: 42, cols: 3,
      words: [
        w("school yard", "sân trường", "school-yard", "In the school yard we play.", "Ở sân trường chúng mình chơi.", { tag: "yellow" }),
        w("field", "sân cỏ", "field", "We play soccer on the field.", "Chúng mình đá bóng trên sân cỏ.", { tag: "green" }),
        w("art room", "phòng mỹ thuật", "art-room", "In the art room we paint and draw.", "Ở phòng mỹ thuật chúng mình tô vẽ.", { tag: "red" }),
        w("computer room", "phòng máy tính", "computer-room", "In the computer room we look and hear.", "Ở phòng máy tính chúng mình nhìn và nghe.", { tag: "blue" }),
        w("gym", "phòng thể dục", "gym", "We jump and run in the gym.", "Chúng mình nhảy và chạy trong phòng thể dục.", { tag: "green" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Say the place", titleVi: "Nói nơi chốn", formula: "In the + room, + we + action.",
          arrows: [["art room", "In the art room", "Trước phòng dùng in the.", "Use in the before a room.", "change"], ["In art room we paint.", "In the art room we paint.", "Nhớ có the.", "Don’t forget the.", "fix"]],
          en: "Say where, then say what you do there.", vi: "Nói ở đâu, rồi nói làm gì ở đó.", image: img("art-room"),
          examples: [["In the art room we paint and draw.", "Ở phòng mỹ thuật chúng mình tô vẽ."], ["In the school yard we play.", "Ở sân trường chúng mình chơi."]] },
        { step: "Step 2 · Two things · Hai việc", title: "Two actions", titleVi: "Hai hành động", formula: "we + action + and + action",
          arrows: [["paint, draw", "paint and draw", "Nối hai việc bằng and.", "Join two actions with and.", "change"]],
          en: "Join two actions with and.", vi: "Nối hai hành động bằng and.", image: img("computer-room"),
          examples: [["We look and hear.", "Chúng mình nhìn và nghe."], ["We jump, we run.", "Chúng mình nhảy, chúng mình chạy."]] },
      ], slides: [
        { step: 1, image: img("art-room"), top: "Where?", build: [["[plain:In the art room]", "ở phòng mỹ thuật"], ["[who:we]", "chúng mình"], ["[key:paint] [plain:and] [key:draw].", "tô và vẽ"]], vi: "Ở phòng mỹ thuật chúng mình tô vẽ." },
        { step: 1, image: img("school-yard"), top: "The school yard", line: "[plain:In the school yard] [who:we] [key:play].", vi: "Ở sân trường chúng mình chơi." },
        { step: 1, bad: "In art room we paint.", line: "[plain:In the art room] [who:we] [key:paint].", vi: "Nhớ có the." },
        { step: 2, image: img("computer-room"), top: "and", line: "[who:We] [key:look] [plain:and] [key:hear].", vi: "Chúng mình nhìn và nghe." },
        { step: 2, image: img("computer-room"), ask: { q: "[ask:What] [be:do] [who:you] [key:do] [plain:in the computer room]?", a: "[who:We] [key:look] [plain:and] [key:hear]." }, vi: "Ở phòng máy tính em làm gì?", aVi: "Chúng mình nhìn và nghe." },
      ] },
      oops: { wrong: "In art room we paint.", right: "In the art room we paint and draw.", tip: "Say in the before a room.", tipVi: "Trước tên phòng nói in the." },
      song: {
        title: "At our school", titleVi: "Ở trường chúng mình", source: "Student Book page 42",
        lines: [
          { line: "In the school yard we have lots of ___.", answer: "fun", image: img("school-yard") },
          { line: "We play, we talk, we jump, we ___.", answer: "run", image: img("school-yard") },
          { line: "In the art room we paint and ___.", answer: "draw", image: img("art-room") },
          { line: "We put our pictures on the ___.", answer: "walls", image: img("art-room") },
          { line: "In the computer room we look and ___.", answer: "hear", image: img("computer-room") },
          { line: "We put the headphones on our ___.", answer: "ears", image: img("headphones") },
        ],
      },
    },

    /* ---------- Lesson 4 · Phonics dr tr cr (page 43) ---------- */
    {
      id: "4", title: "dr, tr, cr", titleVi: "Âm dr, tr, cr", sub: "A train and a truck, a crab and a drum", subVi: "Tàu hỏa và xe tải, con cua và cái trống",
      stop: img("drum"), page: 43, cols: 3,
      words: [
        w("drum", "cái trống", "drum", "A crab and a drum.", "Con cua và cái trống.", { tag: "red" }),
        w("dress", "cái váy", "dress", "A girl in a dress.", "Bạn gái mặc váy.", { tag: "red" }),
        w("truck", "xe tải", "truck", "A train and a truck.", "Tàu hỏa và xe tải.", { tag: "blue" }),
        w("tree", "cái cây", "tree", "A bird in a tree.", "Con chim trên cây.", { tag: "blue" }),
        w("crayon", "bút sáp màu", "crayon", "I draw with my crayons.", "Mình vẽ bằng bút sáp màu.", { tag: "green" }),
        w("crab", "con cua", "crab", "A crab and a drum.", "Con cua và cái trống.", { tag: "green" }),
      ],
      grammar: { title: "Sounds", titleVi: "Âm", steps: [
        { step: "Step 1 · dr", title: "d + r = dr", titleVi: "d + r = dr", formula: "dr + um → drum\ndr + ess → dress",
          arrows: [["d", "dr", "Nói d rồi r thật nhanh.", "Say d and r fast together.", "change"], ["dum", "drum", "Đừng bỏ âm r.", "Don’t drop the r.", "fix"]],
          en: "Say d and r together.", vi: "Đọc d và r liền nhau.", images: [img("drum"), img("dress")],
          examples: [["drum", "cái trống"], ["dress", "cái váy"]] },
        { step: "Step 2 · tr", title: "t + r = tr", titleVi: "t + r = tr", formula: "tr + uck → truck\ntr + ee → tree",
          arrows: [["t", "tr", "Nói t rồi r thật nhanh.", "Say t and r fast together.", "change"], ["tee", "tree", "Đừng bỏ âm r.", "Don’t drop the r.", "fix"]],
          en: "Say t and r together.", vi: "Đọc t và r liền nhau.", images: [img("truck"), img("tree")],
          examples: [["truck", "xe tải"], ["tree", "cái cây"]] },
        { step: "Step 3 · cr", title: "c + r = cr", titleVi: "c + r = cr", formula: "cr + ab → crab\ncr + ayon → crayon",
          arrows: [["c", "cr", "Nói c rồi r thật nhanh.", "Say c and r fast together.", "change"], ["cab", "crab", "Đừng bỏ âm r.", "Don’t drop the r.", "fix"]],
          en: "Say c and r together.", vi: "Đọc c và r liền nhau.", images: [img("crab"), img("crayon")],
          examples: [["crab", "con cua"], ["crayon", "bút sáp màu"]] },
      ], slides: [
        { step: 1, image: img("drum"), top: "dr", build: [["[key:dr]", "âm dr"], ["[plain:um]", "um"]], vi: "drum: cái trống", say: "dr. drum." },
        { step: 1, image: img("dress"), top: "dr", line: "[key:dr|plain:ess]", vi: "dress: cái váy", say: "dress" },
        { step: 2, image: img("truck"), top: "tr", build: [["[key:tr]", "âm tr"], ["[plain:uck]", "uck"]], vi: "truck: xe tải", say: "tr. truck." },
        { step: 2, image: img("tree"), top: "tr", line: "[key:tr|plain:ee]", vi: "tree: cái cây", say: "tree" },
        { step: 3, image: img("crab"), top: "cr", build: [["[key:cr]", "âm cr"], ["[plain:ab]", "ab"]], vi: "crab: con cua", say: "cr. crab." },
        { step: 3, image: img("crayon"), top: "cr", line: "[key:cr|plain:ayon]", vi: "crayon: bút sáp màu", say: "crayon" },
        { step: 2, image: img("chant"), top: "The chant", line: "[plain:A] [key:tr|plain:ain] [plain:and a] [key:tr|plain:uck].", vi: "Tàu hỏa và xe tải." },
        { step: 3, image: img("chant"), top: "The chant", line: "[plain:A] [key:cr|plain:ab] [plain:and a] [key:dr|plain:um].", vi: "Con cua và cái trống." },
        { step: 3, image: img("crab"), ask: { q: "[plain:c _ a b]?", a: "[key:cr|plain:ab]" }, vi: "Thiếu chữ nào?", aVi: "Thiếu chữ r: crab.", say: "Which letter is missing? c, blank, a, b." },
      ] },
      oops: { wrong: "a dum", right: "a drum", tip: "Say the r: d-r-um.", tipVi: "Nhớ đọc âm r: d-r-um." },
      quiz: { title: "The chant", titleVi: "Bài vè", items: [
        ["A train and a ___ .", "A train and a truck."], ["A crab and a ___ .", "A crab and a drum."], ["I draw with my ___ .", "I draw with my crayons."],
        ["A girl in a ___ .", "A girl in a dress."], ["A bird in a ___ .", "A bird in a tree."]] },
    },

    /* ---------- Lesson 5 · Reading (page 44) ---------- */
    {
      id: "5", title: "Our computer room", titleVi: "Phòng máy tính của chúng mình", sub: "Read about a big computer room", subVi: "Đọc về một phòng máy tính lớn",
      stop: img("reading-room"), page: 44, cols: 3,
      words: [
        w("a big computer room", "một phòng máy tính lớn", "reading-room", "At our school we have a big computer room.", "Trường mình có một phòng máy tính lớn.", { tag: "blue", scene: true }),
        w("12 computers", "12 cái máy tính", "computers", "We have 12 computers in the room.", "Phòng có 12 cái máy tính.", { tag: "green", say: "twelve computers" }),
        w("headphones", "tai nghe", "headphones", "The computers have headphones.", "Máy tính có tai nghe.", { tag: "yellow" }),
        w("listen and speak", "nghe và nói", "listen-speak", "The students can listen and speak.", "Học sinh có thể nghe và nói.", { tag: "red" }),
        w("draw and color", "vẽ và tô màu", "draw-color", "They can draw and color pictures.", "Các bạn có thể vẽ và tô màu tranh.", { tag: "red" }),
        w("every Tuesday", "mỗi thứ Ba", "tuesday-thursday", "The children come every Tuesday and Thursday.", "Các bạn đến vào mỗi thứ Ba và thứ Năm.", { tag: "blue" }),
      ],
      grammar: { title: "Talk about a room", titleVi: "Nói về một căn phòng", steps: [
        { step: "Step 1 · have · có", title: "What is in the room?", titleVi: "Trong phòng có gì?", formula: "We have + number + things + in the room.",
          arrows: [["computer", "12 computers", "Nhiều cái thì thêm s.", "More than one: add s.", "change"], ["We have 12 computer.", "We have 12 computers.", "Số nhiều phải có s.", "Many things need s.", "fix"]],
          en: "Say how many things there are.", vi: "Nói có bao nhiêu đồ vật.", image: img("computers"),
          examples: [["We have 12 computers in the room.", "Phòng có 12 cái máy tính."]] },
        { step: "Step 2 · can · có thể", title: "What can they do?", titleVi: "Các bạn làm được gì?", formula: "The students + can + action.",
          arrows: [["can listens", "can listen", "Sau can, động từ giữ nguyên.", "After can, the verb stays the same.", "fix"], ["listen, speak", "listen and speak", "Nối hai việc bằng and.", "Join two actions with and.", "change"]],
          en: "can + the action word.", vi: "can + động từ nguyên mẫu.", image: img("listen-speak"),
          examples: [["The students can listen and speak.", "Học sinh có thể nghe và nói."], ["They can draw and color pictures.", "Các bạn có thể vẽ và tô màu tranh."]] },
        { step: "Step 3 · every · mỗi", title: "When do they come?", titleVi: "Khi nào các bạn đến?", formula: "every + day + and + day",
          arrows: [["Tuesday", "every Tuesday", "Việc lặp lại mỗi tuần → every.", "Every week: every.", "change"], ["every tuesday", "every Tuesday", "Tên thứ viết hoa.", "Days start with a capital letter.", "fix"]],
          en: "every Tuesday = each Tuesday.", vi: "every Tuesday = mỗi thứ Ba.", image: img("tuesday-thursday"),
          examples: [["The children come every Tuesday and Thursday.", "Các bạn đến vào mỗi thứ Ba và thứ Năm."]] },
      ], slides: [
        { step: 1, image: img("computers"), top: "How many?", build: [["[who:We] [key:have]", "chúng mình có"], ["[plain:12 computers]", "12 cái máy tính"], ["[plain:in the room].", "trong phòng"]], vi: "Phòng có 12 cái máy tính.", say: "We have twelve computers in the room." },
        { step: 1, bad: "We have 12 computer.", line: "[who:We] [key:have] [plain:12 computer|key:s].", vi: "Nhiều cái thì thêm s.", say: "We have twelve computers." },
        { step: 2, image: img("listen-speak"), top: "can", build: [["[who:The students]", "học sinh"], ["[be:can]", "có thể"], ["[key:listen] [plain:and] [key:speak].", "nghe và nói"]], vi: "Học sinh có thể nghe và nói." },
        { step: 2, image: img("draw-color"), top: "Art too", line: "[who:They] [be:can] [key:draw] [plain:and] [key:color] [plain:pictures].", vi: "Các bạn có thể vẽ và tô màu tranh." },
        { step: 3, image: img("tuesday-thursday"), top: "every", line: "[who:The children] [key:come] [plain:every Tuesday and Thursday].", vi: "Các bạn đến vào mỗi thứ Ba và thứ Năm." },
        { step: 1, image: img("reading-room"), ask: { q: "[ask:How many] [plain:computers] [be:do] [who:they] [key:have]?", a: "[who:They] [key:have] [plain:12 computers]." }, vi: "Các bạn có bao nhiêu máy tính?", aVi: "Có 12 cái máy tính." },
      ] },
      oops: { wrong: "We have 12 computer.", right: "We have 12 computers.", tip: "More than one: add s.", tipVi: "Nhiều cái thì thêm s." },
      reading: {
        title: "Our Computer Room", titleVi: "Phòng máy tính của chúng mình", source: "Student Book page 44",
        how: "Three parts, three pictures. Tap a part to hear it.", howVi: "Ba đoạn, ba bức tranh. Chạm vào từng đoạn để nghe.",
        images: [img("reading-room"), img("draw-color"), img("tuesday-thursday")],
        paras: [
          ["At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.",
           "Trường mình có một phòng máy tính lớn. Phòng có 12 cái máy tính, mỗi học sinh một máy. Máy tính có tai nghe nên học sinh có thể nghe và nói."],
          ["In the computer room, the students can study English, music, and math. They do art here, too; they can draw and color pictures with the computer. The computers also help the students to read and write.",
           "Ở phòng máy tính, học sinh có thể học tiếng Anh, âm nhạc và toán. Các bạn cũng học mỹ thuật ở đây: vẽ và tô màu tranh trên máy tính. Máy tính còn giúp học sinh đọc và viết."],
          ["The children come to the computer room every Tuesday and Thursday.",
           "Các bạn đến phòng máy tính vào mỗi thứ Ba và thứ Năm."],
        ],
      },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 45) ---------- */
    {
      id: "6", title: "Around our school", titleVi: "Quanh trường mình", sub: "What do we have in each room?", subVi: "Mỗi phòng có gì?",
      stop: img("crayons"), page: 45, cols: 4,
      words: [
        w("soccer goals", "khung thành bóng đá", "soccer-goals", "We have soccer goals on the field.", "Trên sân cỏ có khung thành bóng đá.", { tag: "green" }),
        w("board", "cái bảng", "board", "We have a board in the classroom.", "Trong lớp học có cái bảng.", { tag: "blue" }),
        w("crayons", "bút sáp màu", "crayons", "We have crayons in the art room.", "Trong phòng mỹ thuật có bút sáp màu.", { tag: "red" }),
        w("computers", "máy tính", "computers", "We have computers in the computer room.", "Trong phòng máy tính có máy tính.", { tag: "yellow" }),
      ],
      grammar: { title: "In the room", titleVi: "Trong phòng", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What do we have in the …?", titleVi: "Trong … có gì?", formula: "What do we have + in the + room? → We have + things.",
          arrows: [["room", "in the art room", "Trong phòng dùng in the.", "Inside a room: in the.", "change"], ["field", "on the field", "Sân cỏ dùng on the.", "The field takes on the.", "change"], ["We have crayon.", "We have crayons.", "Nhiều cái thì thêm s.", "Many things: add s.", "fix"]],
          en: "Ask what is in a place; answer with We have.", vi: "Hỏi một nơi có gì, trả lời bằng We have.", image: img("crayons"),
          examples: [["What do we have in the art room?", "Trong phòng mỹ thuật có gì?"], ["We have crayons.", "Có bút sáp màu."]] },
        { step: "Step 2 · Capitals · Chữ hoa", title: "Days start with a capital letter", titleVi: "Tên thứ viết hoa chữ đầu", formula: "on + Day (capital letter)",
          arrows: [["monday", "Monday", "Tên thứ luôn viết hoa chữ cái đầu.", "A day always starts with a capital letter.", "fix"], ["We have math on tuesday.", "We have math on Tuesday.", "Viết hoa T.", "Capital T.", "fix"]],
          en: "Write days with a capital letter.", vi: "Viết hoa chữ đầu của tên thứ.", image: img("capital"),
          examples: [["We have math on Tuesday.", "Chúng mình học toán vào thứ Ba."], ["We go to the gym on Thursday.", "Chúng mình đến phòng thể dục vào thứ Năm."]] },
      ], slides: [
        { step: 1, image: img("art-room"), top: "Ask", build: [["[ask:What] [be:do] [who:we] [key:have]", "chúng mình có gì"], ["[plain:in the art room]?", "trong phòng mỹ thuật"]], vi: "Trong phòng mỹ thuật có gì?" },
        { step: 1, image: img("crayons"), top: "Answer", line: "[who:We] [key:have] [plain:crayons].", vi: "Có bút sáp màu." },
        { step: 1, image: img("soccer-goals"), top: "On the field", line: "[who:We] [key:have] [plain:soccer goals] [plain:on the field].", vi: "Trên sân cỏ có khung thành." },
        { step: 2, pair: ["monday", "Monday"], mark: "→", vi: "Viết hoa chữ M.", say: "Monday" },
        { step: 2, bad: "We have math on tuesday.", line: "[who:We] [key:have] [plain:math] [plain:on] [key:T|plain:uesday].", vi: "Tên thứ viết hoa." },
        { step: 1, image: img("board"), ask: { q: "[ask:What] [be:do] [who:we] [key:have] [plain:in the classroom]?", a: "[who:We] [key:have] [plain:a board]." }, vi: "Trong lớp học có gì?", aVi: "Có cái bảng." },
      ] },
      builder: {
        how: "Pick a place, then tap a coloured block to hear it.", howVi: "Chọn một nơi, rồi chạm vào khối màu để nghe.",
        pickers: [{ label: "Pick a place", labelVi: "Chọn một nơi", options: [
          { label: "on the field", image: img("field") }, { label: "in the classroom", image: img("classroom") }, { label: "in the art room", image: img("art-room") }, { label: "in the computer room", image: img("computer-room") }] }],
        rows: [
          { pick: [0], q: "[ask:What] [be:do] [who:we] [key:have] [plain:on the field]?", a: "[who:We] [key:have] [plain:soccer goals].", qVi: "Trên sân cỏ có gì?", aVi: "Có khung thành bóng đá.", image: img("soccer-goals") },
          { pick: [1], q: "[ask:What] [be:do] [who:we] [key:have] [plain:in the classroom]?", a: "[who:We] [key:have] [plain:a board].", qVi: "Trong lớp học có gì?", aVi: "Có cái bảng.", image: img("board") },
          { pick: [2], q: "[ask:What] [be:do] [who:we] [key:have] [plain:in the art room]?", a: "[who:We] [key:have] [plain:crayons].", qVi: "Trong phòng mỹ thuật có gì?", aVi: "Có bút sáp màu.", image: img("crayons") },
          { pick: [3], q: "[ask:What] [be:do] [who:we] [key:have] [plain:in the computer room]?", a: "[who:We] [key:have] [plain:computers].", qVi: "Trong phòng máy tính có gì?", aVi: "Có máy tính.", image: img("computers") },
        ],
        legend: [["ask", "What"], ["be", "do"], ["who", "we"], ["key", "have"], ["plain", "the place or things"]],
      },
      oops: { wrong: "We have art on monday.", right: "We have art on Monday.", tip: "Days start with a capital letter.", tipVi: "Tên thứ viết hoa chữ cái đầu." },
      quiz: { title: "Capital letters", titleVi: "Chữ viết hoa", items: [
        ["we have math on tuesday.", "We have math on Tuesday."], ["what do we have on wednesday?", "What do we have on Wednesday?"],
        ["we go to the gym on thursday.", "We go to the gym on Thursday."], ["we have art on monday.", "We have art on Monday."], ["do we have P.E. on tuesday?", "Do we have P.E. on Tuesday?"]] },
    },

    /* ---------- Lesson 7 · Art Time: self-portraits (pages 46–47) ---------- */
    {
      id: "7", title: "Art Time: self-portraits", titleVi: "Giờ Mỹ thuật: tranh tự họa", sub: "Paint a picture of you!", subVi: "Vẽ một bức tranh về chính em!",
      stop: img("self-portrait"), page: 46, cols: 3,
      words: [
        w("hand mirror", "gương cầm tay", "hand-mirror", "Look in the hand mirror.", "Hãy nhìn vào gương cầm tay.", { zoom: [65, 40, 2], tag: "blue" }),
        w("skin", "làn da", "skin", "What color is your skin?", "Da em màu gì?", { zoom: [70, 25, 2.2], tag: "yellow" }),
        w("artist", "họa sĩ", "artist", "Rembrandt is a very famous artist.", "Rembrandt là một họa sĩ rất nổi tiếng.", { zoom: [63, 52, 2.2], tag: "red" }),
        w("face", "khuôn mặt", "face", "What shape is your face?", "Khuôn mặt em hình gì?", { zoom: [50, 45, 2.6], tag: "green" }),
        w("background", "phông nền", "background", "There are flowers in the background.", "Có hoa ở phông nền.", { zoom: [33, 58, 2.4], tag: "blue" }),
        w("self-portrait", "tranh tự họa", "self-portrait", "This is my self-portrait.", "Đây là bức tranh tự họa của mình.", { zoom: [35, 45, 1.8], tag: "red" }),
      ],
      grammar: { kind: "talk", title: "Talk about your picture", titleVi: "Nói về bức tranh của em", steps: [
        { step: "Step 1 · Hair · Tóc", title: "My hair is …", titleVi: "Tóc mình …", formula: "My hair + is + long / short + color.",
          arrows: [["hair", "My hair is long and blond.", "Tóc dùng is.", "hair goes with is.", "change"]],
          en: "Say how your hair looks.", vi: "Nói tóc em trông thế nào.", image: img("self-portrait"),
          examples: [["My hair is long and blond.", "Tóc mình dài và vàng."]] },
        { step: "Step 2 · Eyes · Mắt", title: "My eyes are …", titleVi: "Mắt mình …", formula: "My eyes + are + color.",
          arrows: [["My eyes is blue.", "My eyes are blue.", "Hai mắt → dùng are.", "Two eyes: are.", "fix"]],
          en: "eyes are, because there are two.", vi: "eyes đi với are vì có hai mắt.", image: img("face"),
          examples: [["My eyes are blue.", "Mắt mình màu xanh."]] },
        { step: "Step 3 · Background · Phông nền", title: "What is behind you?", titleVi: "Phía sau em có gì?", formula: "There are + things + in the background.",
          arrows: [["flower", "There are flowers", "Nhiều bông hoa → There are + s.", "Many flowers: There are + s.", "change"]],
          en: "Say what is in the background.", vi: "Nói phông nền có gì.", image: img("background"),
          examples: [["I like flowers. There are flowers in the background of my picture.", "Mình thích hoa. Phông nền tranh của mình có hoa."]] },
      ], slides: [
        { step: 1, image: img("self-portrait"), top: "My hair", build: [["[who:My hair]", "tóc mình"], ["[be:is]", "thì"], ["[key:long] [plain:and] [key:blond].", "dài và vàng"]], vi: "Tóc mình dài và vàng." },
        { step: 2, image: img("face"), top: "My eyes", line: "[who:My eyes] [be:are] [key:blue].", vi: "Mắt mình màu xanh." },
        { step: 2, bad: "My eyes is blue.", line: "[who:My eyes] [be:are] [key:blue].", vi: "Hai mắt → are." },
        { step: 3, image: img("background"), top: "Background", build: [["[plain:There are]", "có"], ["[key:flowers]", "những bông hoa"], ["[plain:in the background].", "ở phông nền"]], vi: "Có hoa ở phông nền." },
        { step: 1, image: img("self-portrait"), ask: { q: "[ask:What] [be:is] [who:this]?", a: "[who:This] [be:is] [plain:my] [key:self-portrait]." }, vi: "Đây là gì?", aVi: "Đây là tranh tự họa của mình." },
      ] },
      oops: { wrong: "My eyes is blue.", right: "My eyes are blue.", tip: "Two eyes: are.", tipVi: "Hai mắt nên dùng are." },
      quiz: { title: "Self-portraits: true or false?", titleVi: "Tranh tự họa: đúng hay sai?", items: [
        ["A self-portrait is a picture of your friend.", "False. It is a picture of you."],
        ["You can look in a mirror to help you draw a self-portrait.", "True."],
        ["You can see light and dark in Rembrandt’s pictures.", "True."],
        ["Suzanne Valadon has red hair and a red dress.", "True."],
        ["Suzanne Valadon likes red things.", "True."]] },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve timetable boxes for the big review: [lesson, word index] */
  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["3", 0], ["3", 2], ["3", 3], ["4", 0], ["6", 2], ["7", 5]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Which subject is it?", answer: "art", options: ["art", "math", "music"], image: "assets/img/art.webp", hint: "Paint and brushes." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Which subject is it?", answer: "math", options: ["math", "science", "English"], image: "assets/img/math.webp", hint: "Numbers and sums." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Which subject is it?", answer: "music", options: ["music", "P.E.", "art"], image: "assets/img/music.webp", hint: "Songs and a guitar." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "Which subject is it?", answer: "science", options: ["science", "English", "math"], image: "assets/img/science.webp", hint: "A magnifying glass and a leaf." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Which subject is it?", answer: "P.E.", options: ["P.E.", "music", "science"], image: "assets/img/pe.webp", hint: "A ball and sneakers.", speak: "P E" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What do they have on Monday?", passage: "Rosy: What do we have on Monday? Tim: We have English. Then we have math.", answer: "English and math", options: ["English and math", "art and music", "P.E. and science"], hint: "Read Tim’s line in panel 1." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "When do they have P.E.?", passage: "Rosy: When do we have P.E.? Tim: We have P.E. on Thursday. Rosy: Oh good!", answer: "on Thursday", options: ["on Thursday", "on Monday", "on Tuesday"], hint: "Read panel 2." },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Whose bag does Tim have?", passage: "Tim: Oh no! This is Rosy’s bag. I can’t play soccer now!", answer: "Rosy’s bag", options: ["Rosy’s bag", "Mom’s bag", "the teacher’s bag"], hint: "This is …" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Rosy is happy about P.E.", passage: "Rosy: When do we have P.E.? Tim: We have P.E. on Thursday. Rosy: Oh good!", answer: "True", options: ["True", "False"], image: "assets/img/story-2.webp", hint: "She says, “Oh good!”" },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Tim can play soccer today.", passage: "Teacher: It’s time for soccer. Teacher: You can wear their clothes, Tim. Tim: Thank you very much!", answer: "True", image: "assets/img/story-4.webp", hint: "Read what the teacher says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Who helps Tim?", passage: "Teacher: You can wear their clothes, Tim. Tim: Thank you very much!", answer: "the teacher", options: ["the teacher", "Rosy", "Mom"], image: "assets/img/story-6.webp", hint: "Who says “You can wear …”?" },
    { id: "l1-12", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "What do we have on Monday?", words: ["What", "do", "we", "have", "on", "Monday?"] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "First we have English. ___ we have math.", answer: "Then", hint: "First …, …", accept: ["Then"] },
    /* lesson 2 */
    { id: "l2-14", lesson: "2", mode: "mc", prompt: "What do we have on Monday? — We have ___.", answer: "math", options: ["math", "art", "music"], image: "assets/img/monday.webp" },
    { id: "l2-15", lesson: "2", mode: "mc", prompt: "What do we have on Tuesday? — We have ___.", answer: "science", options: ["science", "music", "English"], image: "assets/img/tuesday.webp" },
    { id: "l2-16", lesson: "2", mode: "mc", prompt: "What do we have on Wednesday? — We have ___.", answer: "art", options: ["art", "P.E.", "math"], image: "assets/img/wednesday.webp" },
    { id: "l2-17", lesson: "2", mode: "mc", prompt: "When do we have music? — We have music on ___.", answer: "Thursday", options: ["Thursday", "Monday", "Tuesday"], image: "assets/img/music.webp" },
    { id: "l2-18", lesson: "2", mode: "mc", prompt: "___ do we have P.E.? — On Thursday.", answer: "When", options: ["When", "What", "Who"], hint: "The answer is a day." },
    { id: "l2-19", lesson: "2", mode: "mc", prompt: "___ do we have on Monday? — We have English.", answer: "What", options: ["What", "When", "Where"], hint: "The answer is a subject." },
    { id: "l2-20", lesson: "2", mode: "mc", prompt: "We have art ___ Wednesday.", answer: "on", options: ["on", "in", "at"], hint: "Days go with on." },
    { id: "l2-21", lesson: "2", mode: "mc", prompt: "These are ___ bags. (we have them)", answer: "our", options: ["our", "their", "we"], image: "assets/img/our-bags.webp" },
    { id: "l2-22", lesson: "2", mode: "mc", prompt: "Those are ___ T-shirts. (the children have them)", answer: "their", options: ["their", "our", "they"], image: "assets/img/their-clothes.webp" },
    { id: "l2-23", lesson: "2", mode: "mc", prompt: "We have P.E. ___ Thursday.", answer: "on", options: ["on", "in", "at"], hint: "day → on", image: "assets/img/pe.webp" },
    { id: "l2-24", lesson: "2", mode: "mc", prompt: "This is my school. I’m here with my friends. It’s ___ school.", answer: "our", options: ["our", "their", "they"], hint: "my friends and I" },
    { id: "l2-25", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "When do we have P.E.?", words: ["When", "do", "we", "have", "P.E.?"] },
    { id: "l2-26", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We have art on Wednesday.", words: ["We", "have", "art", "on", "Wednesday."] },
    { id: "l2-27", lesson: "2", mode: "blank", prompt: "You can wear ___ clothes. (they have the clothes)", answer: "their", accept: ["their"], hint: "They have them." },
    /* lesson 3 */
    { id: "l3-28", lesson: "3", mode: "mc", prompt: "Where is it?", answer: "school yard", options: ["school yard", "gym", "computer room"], image: "assets/img/school-yard.webp" },
    { id: "l3-29", lesson: "3", mode: "mc", prompt: "Where is it?", answer: "field", options: ["field", "art room", "gym"], image: "assets/img/field.webp" },
    { id: "l3-30", lesson: "3", mode: "mc", prompt: "Where is it?", answer: "art room", options: ["art room", "computer room", "school yard"], image: "assets/img/art-room.webp" },
    { id: "l3-31", lesson: "3", mode: "mc", prompt: "Where is it?", answer: "computer room", options: ["computer room", "gym", "field"], image: "assets/img/computer-room.webp" },
    { id: "l3-32", lesson: "3", mode: "mc", prompt: "Where is it?", answer: "gym", options: ["gym", "art room", "school yard"], image: "assets/img/gym.webp" },
    { id: "l3-33", lesson: "3", mode: "mc", prompt: "In the art room we paint and ___.", answer: "draw", options: ["draw", "run", "hear"], hint: "Sing the song." },
    { id: "l3-34", lesson: "3", mode: "mc", prompt: "In the music room we listen and ___.", answer: "sing", options: ["sing", "draw", "paint"], hint: "la la la!" },
    { id: "l3-35", lesson: "3", mode: "mc", prompt: "We put the headphones on our ___.", answer: "ears", options: ["ears", "walls", "eyes"] },
    { id: "l3-36", lesson: "3", mode: "mc", prompt: "What do we do in the school yard?", passage: "In the school yard we have lots of fun. We play, we talk, we jump, we run.", answer: "We play and run.", options: ["We play and run.", "We paint and draw.", "We look and hear."], hint: "Read the second line.", image: "assets/img/school-yard.webp" },
    { id: "l3-37", lesson: "3", mode: "mc", prompt: "Where do they put the pictures?", passage: "In the art room we paint and draw. We put our pictures on the walls.", answer: "on the walls", options: ["on the walls", "on the floor", "on their ears"], hint: "Read the last word." },
    { id: "l3-38", lesson: "3", mode: "blank", prompt: "We play, talk and jump in the school ___.", answer: "yard", accept: ["yard"], hint: "It is outside.", image: "assets/img/school-yard.webp" },
    { id: "l3-39", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "In the art room we paint and draw.", words: ["In", "the", "art", "room", "we", "paint", "and", "draw."] },
    /* lesson 4 */
    { id: "l4-40", lesson: "4", mode: "mc", prompt: "Which sound? ___um", answer: "dr", options: ["dr", "tr", "cr"], image: "assets/img/drum.webp" },
    { id: "l4-41", lesson: "4", mode: "mc", prompt: "Which sound? ___uck", answer: "tr", options: ["tr", "dr", "cr"], image: "assets/img/truck.webp" },
    { id: "l4-42", lesson: "4", mode: "mc", prompt: "Which sound? ___ab", answer: "cr", options: ["cr", "tr", "dr"], image: "assets/img/crab.webp" },
    { id: "l4-43", lesson: "4", mode: "mc", prompt: "Which sound? ___ee", answer: "tr", options: ["tr", "cr", "dr"], image: "assets/img/tree.webp" },
    { id: "l4-44", lesson: "4", mode: "mc", prompt: "Which sound? ___ess", answer: "dr", options: ["dr", "cr", "tr"], image: "assets/img/dress.webp" },
    { id: "l4-45", lesson: "4", mode: "mc", prompt: "Which sound? ___ayon", answer: "cr", options: ["cr", "dr", "tr"], image: "assets/img/crayon.webp" },
    { id: "l4-46", lesson: "4", mode: "mc", prompt: "Which word has tr?", answer: "train", options: ["train", "drum", "crab"] },
    { id: "l4-47", lesson: "4", mode: "mc", prompt: "Which word has cr?", answer: "crayon", options: ["crayon", "dress", "tree"] },
    { id: "l4-48", lesson: "4", mode: "mc", prompt: "Which two words start with dr?", answer: "drum and dress", options: ["drum and dress", "drum and tree", "dress and crab"], image: "assets/img/drum.webp", hint: "dr, dr" },
    { id: "l4-49", lesson: "4", mode: "tf", prompt: "True or False: crab starts with tr.", answer: "False", options: ["True", "False"], image: "assets/img/crab.webp", hint: "c-r-a-b." },
    { id: "l4-50", lesson: "4", mode: "blank", prompt: "A bird in a ___ .", answer: "tree", accept: ["tree"], image: "assets/img/tree.webp" },
    { id: "l4-51", lesson: "4", mode: "blank", prompt: "A girl in a ___ .", answer: "dress", accept: ["dress"], image: "assets/img/dress.webp" },
    /* lesson 5 */
    { id: "l5-52", lesson: "5", mode: "mc", prompt: "How many computers do they have?", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "12", options: ["12", "18", "20"], hint: "Read the second sentence.", speak: "twelve" },
    { id: "l5-53", lesson: "5", mode: "mc", prompt: "The computer room is ___.", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "big", options: ["big", "small", "old"] },
    { id: "l5-54", lesson: "5", mode: "mc", prompt: "The computers have ___.", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "headphones", options: ["headphones", "crayons", "soccer goals"] },
    { id: "l5-55", lesson: "5", mode: "mc", prompt: "With headphones the students can listen and ___.", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "speak", options: ["speak", "eat", "run"] },
    { id: "l5-56", lesson: "5", mode: "mc", prompt: "When do the children come to the computer room?", passage: "The children come to the computer room every Tuesday and Thursday.", answer: "every Tuesday and Thursday", options: ["every Tuesday and Thursday", "every Monday", "every Tuesday and Wednesday"], hint: "Read the last line." },
    { id: "l5-57", lesson: "5", mode: "mc", prompt: "What can they draw with?", passage: "In the computer room, the students can study English, music, and math. They do art here, too; they can draw and color pictures with the computer. The computers also help the students to read and write.", answer: "the computer", options: ["the computer", "the headphones", "the board"], hint: "… with the …" },
    { id: "l5-58", lesson: "5", mode: "tf", prompt: "True or False: We have a small computer room.", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "False", options: ["True", "False"], hint: "It is a big computer room." },
    { id: "l5-59", lesson: "5", mode: "tf", prompt: "True or False: There is one computer for every student.", passage: "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.", answer: "True", options: ["True", "False"] },
    { id: "l5-60", lesson: "5", mode: "tf", prompt: "True or False: The students can study English, music, and math there.", passage: "In the computer room, the students can study English, music, and math. They do art here, too; they can draw and color pictures with the computer. The computers also help the students to read and write.", answer: "True", options: ["True", "False"] },
    { id: "l5-61", lesson: "5", mode: "tf", prompt: "True or False: The computers help the students to read and write.", passage: "In the computer room, the students can study English, music, and math. They do art here, too; they can draw and color pictures with the computer. The computers also help the students to read and write.", answer: "True", hint: "Read the last sentence." },
    { id: "l5-62", lesson: "5", mode: "blank", prompt: "Look! We have a big computer room. We have lots of ___.", answer: "computers", hint: "More than one: add -s.", accept: ["computers"], image: "assets/img/computer-room.webp" },
    { id: "l5-63", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The students can listen and speak.", words: ["The", "students", "can", "listen", "and", "speak."] },
    /* lesson 6 */
    { id: "l6-64", lesson: "6", mode: "mc", prompt: "What do we have on the field?", answer: "soccer goals", options: ["soccer goals", "computers", "crayons"] },
    { id: "l6-65", lesson: "6", mode: "mc", prompt: "What do we have in the art room?", answer: "crayons", options: ["crayons", "soccer goals", "headphones"] },
    { id: "l6-66", lesson: "6", mode: "mc", prompt: "What do we have in the computer room?", answer: "computers", options: ["computers", "soccer goals", "crayons"] },
    { id: "l6-67", lesson: "6", mode: "mc", prompt: "What do we have in the classroom?", answer: "a board", options: ["a board", "soccer goals", "a gym"] },
    { id: "l6-68", lesson: "6", mode: "mc", prompt: "Which is right?", answer: "We have math on Tuesday.", options: ["We have math on Tuesday.", "We have math on tuesday.", "we have math on tuesday."], hint: "Days start with a capital letter." },
    { id: "l6-69", lesson: "6", mode: "mc", prompt: "Which is right?", answer: "Do we have P.E. on Tuesday?", options: ["Do we have P.E. on Tuesday?", "Do we have P.E. on tuesday?", "do we have P.E. on Tuesday?"] },
    { id: "l6-70", lesson: "6", mode: "mc", prompt: "Which word needs a capital letter? “We go to the gym on thursday.”", answer: "thursday", options: ["thursday", "gym", "go"], hint: "Days of the week." },
    { id: "l6-71", lesson: "6", mode: "mc", prompt: "Which day is right?", answer: "Monday", options: ["Monday", "monday", "monDay"], hint: "The first letter is big." },
    { id: "l6-72", lesson: "6", mode: "tf", prompt: "True or False: We play soccer in the art room.", answer: "False", image: "assets/img/art-room.webp" },
    { id: "l6-73", lesson: "6", mode: "blank", prompt: "We draw with ___ in the art room.", answer: "crayons", image: "assets/img/crayons.webp", accept: ["crayons"], hint: "red, blue, green …" },
    { id: "l6-74", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What do we have in the art room?", words: ["What", "do", "we", "have", "in", "the", "art", "room?"] },
    { id: "l6-75", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "We go to the gym on Thursday.", words: ["We", "go", "to", "the", "gym", "on", "Thursday."] },
    /* lesson 7 */
    { id: "l7-76", lesson: "7", mode: "mc", prompt: "A picture you draw of yourself is a ___.", answer: "self-portrait", options: ["self-portrait", "mirror", "background"], image: "assets/img/self-portrait.webp" },
    { id: "l7-77", lesson: "7", mode: "mc", prompt: "You look in a ___ to see your face.", answer: "hand mirror", options: ["hand mirror", "crayon", "board"], image: "assets/img/hand-mirror.webp" },
    { id: "l7-78", lesson: "7", mode: "mc", prompt: "A person who paints pictures is an ___.", answer: "artist", options: ["artist", "student", "teacher"], image: "assets/img/artist.webp" },
    { id: "l7-79", lesson: "7", mode: "mc", prompt: "My eyes ___ blue.", answer: "are", options: ["are", "is", "am"] },
    { id: "l7-80", lesson: "7", mode: "mc", prompt: "My hair ___ long and blond.", answer: "is", options: ["is", "are", "have"] },
    { id: "l7-81", lesson: "7", mode: "mc", prompt: "The colors and things behind your face are the ___.", answer: "background", options: ["background", "skin", "mirror"], image: "assets/img/background.webp" },
    { id: "l7-82", lesson: "7", mode: "tf", prompt: "True or False: You draw a picture of your friend. It is a self-portrait.", answer: "False", hint: "self = you" },
    { id: "l7-83", lesson: "7", mode: "mc", prompt: "What can help you draw a self-portrait?", passage: "You can look in a mirror to help you draw a self-portrait.", answer: "a mirror", options: ["a mirror", "headphones", "a ball"], hint: "You can see your face in it." },
    { id: "l7-84", lesson: "7", mode: "mc", prompt: "The artist ___ red hair.", answer: "has", options: ["has", "have", "is"] },
    { id: "l7-85", lesson: "7", mode: "tf", prompt: "True or False: She likes red things.", passage: "The artist Suzanne Valadon painted a picture of herself. She has red hair and a red dress. She likes red things!", answer: "True", hint: "Read the last sentence." },
    { id: "l7-86", lesson: "7", mode: "blank", prompt: "In my picture the flowers are behind me. They are in the ___.", answer: "background", accept: ["background"], hint: "behind the face", image: "assets/img/background.webp" },
    { id: "l7-87", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "This is my self-portrait.", words: ["This", "is", "my", "self-portrait."] },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit5-school-gates", title: "School Gates", titleWords: ["School", "Gates"], course: "Family and Friends 2, Unit 5" },
    design: {
      concept: "Rosy and Tim’s school week: the school gates open onto a corridor of classroom doors, and the class timetable fills up as the child works",
      navigation: "a row of numbered classroom doors along the corridor (the open door is the lesson you are in), plus the timetable, the quiz desk and playtime",
      signature: "the week’s timetable: twelve empty lesson boxes fill with pictures, one per right answer, until the school bell rings",
      fonts: ["Pangolin", "Andika"],
      palette: ["#6b1f2e", "#ffc93c", "#1f7a52", "#ff8a5c", "#1b6fb3", "#fdfaf2"],
      motifs: ["classroom doors", "cork notice board with push pins", "whiteboard marker colours", "timetable grid", "school bell"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy and Tim wave at the gates of a bright school in the morning", line: "Open the school gates and find out what we have this week.", lineVi: "Mở cổng trường và xem tuần này chúng mình học gì.", start: "Go to class", focus: "60% 50%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy waving, ready for school", hello: "Hi, I’m Rosy! Help me fill our timetable for the week!", helloVi: "Chào, mình là Rosy! Giúp mình điền thời khóa biểu cả tuần nhé!" },
    lessons,
    final: {
      intro: "Our timetable is empty. Answer a question to fill each box, then ring the school bell.",
      introVi: "Thời khóa biểu còn trống. Trả lời đúng để điền từng ô, rồi rung chuông trường.",
      summary: [
        { lesson: "School subjects", lessonVi: "Các môn học", cue: "What do we have on Monday?", cueVi: "Thứ Hai chúng mình học gì?", reply: "We have English. Then we have math.", replyVi: "Học tiếng Anh, sau đó học toán.", key: "We have + subject", keyVi: "We have + môn học" },
        { lesson: "Our timetable", lessonVi: "Thời khóa biểu", cue: "When do we have P.E.?", cueVi: "Khi nào học thể dục?", reply: "We have P.E. on Thursday.", replyVi: "Học thể dục vào thứ Năm.", key: "on + day · our / their", keyVi: "on + thứ · our / their" },
        { lesson: "At our school", lessonVi: "Ở trường chúng mình", cue: "What do you do in the art room?", cueVi: "Ở phòng mỹ thuật em làm gì?", reply: "In the art room we paint and draw.", replyVi: "Ở phòng mỹ thuật chúng mình tô vẽ.", key: "In the + room, we + action", keyVi: "In the + phòng, we + hành động" },
        { lesson: "dr, tr, cr", lessonVi: "Âm dr, tr, cr", cue: "A train and a truck,", cueVi: "Tàu hỏa và xe tải,", reply: "A crab and a drum.", replyVi: "Con cua và cái trống.", key: "dr · tr · cr", keyVi: "dr · tr · cr" },
        { lesson: "Our computer room", lessonVi: "Phòng máy tính", cue: "How many computers do you have?", cueVi: "Có bao nhiêu máy tính?", reply: "We have 12 computers in the room.", replyVi: "Phòng có 12 cái máy tính.", key: "can + action · every + day", keyVi: "can + hành động · every + thứ" },
        { lesson: "Around our school", lessonVi: "Quanh trường mình", cue: "What do we have in the art room?", cueVi: "Trong phòng mỹ thuật có gì?", reply: "We have crayons.", replyVi: "Có bút sáp màu.", key: "Days start with a capital letter", keyVi: "Tên thứ viết hoa" },
        { lesson: "Art Time", lessonVi: "Giờ Mỹ thuật", cue: "What’s this?", cueVi: "Đây là gì?", reply: "This is my self-portrait. My eyes are blue.", replyVi: "Đây là tranh tự họa của mình. Mắt mình màu xanh.", key: "My hair is … · My eyes are …", keyVi: "My hair is … · My eyes are …" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("timetable"),
    },
    collect: {
      lock: "timetable",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} boxes filled", boardVi: "Đã điền {n}/{total} ô",
      got: "A box is filled: {word}!", gotVi: "Đã điền một ô: {vi}!",
      all: "The timetable is full! Ring the school bell!", allVi: "Thời khóa biểu đã đầy! Rung chuông trường nào!",
      some: "Keep going: more boxes to fill.", someVi: "Tiếp tục nào: còn ô chưa điền.",
      again: "Fill the timetable again", againVi: "Điền lại từ đầu",
      how: "Answer the question. A right answer fills the next box.",
      finish: "Our week is ready!", cheerAll: "School star!", cheerSome: "Good work!",
    },
    questions: QUESTIONS,
  };
})();
