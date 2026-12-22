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

  /* ---------- questions ---------- */
  const Q = [];
  let n = 0;
  const qid = (l) => `l${l}-${String(++n).padStart(2, "0")}`;
  const mc = (l, prompt, answer, options, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "mc", prompt, answer, options, ...x });
  const tf = (l, prompt, answer, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "tf", prompt: `True or False: ${prompt}`, answer, options: ["True", "False"], ...x });
  const bl = (l, prompt, answer, accept, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "blank", prompt, answer, accept: accept || [answer], ...x });
  const sc = (l, prompt, answer, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "scramble", prompt, answer, words: answer.split(" "), ...x });

  /* Lesson 1 */
  mc(1, "Which subject is it?", "art", ["art", "math", "music"], { image: img("art"), hint: "Paint and brushes." });
  mc(1, "Which subject is it?", "math", ["math", "science", "English"], { image: img("math"), hint: "Numbers and sums." });
  mc(1, "Which subject is it?", "music", ["music", "P.E.", "art"], { image: img("music"), hint: "Songs and a guitar." });
  mc(1, "Which subject is it?", "science", ["science", "English", "math"], { image: img("science"), hint: "A magnifying glass and a leaf." });
  mc(1, "Which subject is it?", "P.E.", ["P.E.", "music", "science"], { image: img("pe"), hint: "A ball and sneakers.", speak: "P E" });
  mc(1, "What do they have on Monday?", "English and math", ["English and math", "art and music", "P.E. and science"], { image: img("story-1"), hint: "Read Tim’s line in panel 1." });
  mc(1, "When do they have P.E.?", "on Thursday", ["on Thursday", "on Monday", "on Tuesday"], { image: img("story-2"), hint: "Read panel 2." });
  mc(1, "Whose bag does Tim have?", "Rosy’s bag", ["Rosy’s bag", "Mom’s bag", "his bag"], { image: img("story-4"), hint: "Look at the pink clothes." });
  tf(1, "Rosy is happy about P.E.", "True", { image: img("story-2"), hint: "She says, “Oh good!”" });
  tf(1, "Tim can play soccer in Rosy’s clothes.", "False", { image: img("story-4"), hint: "He says, “I can’t play soccer now!”" });
  tf(1, "Tim says thank you to the teacher.", "True", { image: img("story-6"), hint: "Read panel 6." });
  sc(1, "Put the words in order.", "What do we have on Monday?");
  bl(1, "We have English. ___ we have math.", "Then", ["Then", "then"], { hint: "It means “after that”." });

  /* Lesson 2 */
  mc(2, "What do we have on Monday? — We have ___.", "math", ["math", "art", "music"], { image: img("monday"), hint: "Look at the timetable: Monday is math." });
  mc(2, "What do we have on Tuesday? — We have ___.", "science", ["science", "music", "English"], { image: img("tuesday"), hint: "Tuesday is science." });
  mc(2, "What do we have on Wednesday? — We have ___.", "art", ["art", "P.E.", "math"], { image: img("wednesday"), hint: "Wednesday is art." });
  mc(2, "When do we have music? — We have music on ___.", "Thursday", ["Thursday", "Monday", "Tuesday"], { image: img("music"), hint: "Thursday is music." });
  mc(2, "___ do we have P.E.? — On Thursday.", "When", ["When", "What", "Who"], { hint: "The answer is a day." });
  mc(2, "___ do we have on Monday? — We have English.", "What", ["What", "When", "Where"], { hint: "The answer is a subject." });
  mc(2, "We have art ___ Wednesday.", "on", ["on", "in", "at"], { hint: "Days go with on." });
  mc(2, "These are ___ bags. (we have them)", "our", ["our", "their", "we"], { image: img("our-bags"), hint: "We have them: our." });
  mc(2, "Those are ___ T-shirts. (they have them)", "their", ["their", "our", "they"], { image: img("their-clothes"), hint: "They have them: their." });
  tf(2, "We say “We have P.E. in Thursday.”", "False", { hint: "Days go with on." });
  tf(2, "our means “của chúng mình”.", "True");
  sc(2, "Put the words in order.", "When do we have P.E.?");
  sc(2, "Put the words in order.", "We have art on Wednesday.");
  bl(2, "You can wear ___ clothes. (they have the clothes)", "their", ["their"], { hint: "They have them." });

  /* Lesson 3 */
  mc(3, "Where is it?", "school yard", ["school yard", "gym", "computer room"], { image: img("school-yard") });
  mc(3, "Where is it?", "field", ["field", "art room", "gym"], { image: img("field") });
  mc(3, "Where is it?", "art room", ["art room", "computer room", "school yard"], { image: img("art-room") });
  mc(3, "Where is it?", "computer room", ["computer room", "gym", "field"], { image: img("computer-room") });
  mc(3, "Where is it?", "gym", ["gym", "art room", "school yard"], { image: img("gym") });
  mc(3, "In the art room we paint and ___.", "draw", ["draw", "run", "hear"], { hint: "Sing the song." });
  mc(3, "In the computer room we look and ___.", "hear", ["hear", "draw", "jump"], { hint: "We put headphones on our ears." });
  mc(3, "We put the headphones on our ___.", "ears", ["ears", "walls", "eyes"]);
  tf(3, "In the school yard we play, we talk, we jump, we run.", "True");
  tf(3, "We put our pictures on the floor.", "False", { hint: "On the walls." });
  bl(3, "In the school yard we have lots of ___.", "fun", ["fun"]);
  sc(3, "Put the words in order.", "In the art room we paint and draw.");

  /* Lesson 4 */
  mc(4, "Which sound? ___um", "dr", ["dr", "tr", "cr"], { image: img("drum") });
  mc(4, "Which sound? ___uck", "tr", ["tr", "dr", "cr"], { image: img("truck") });
  mc(4, "Which sound? ___ab", "cr", ["cr", "tr", "dr"], { image: img("crab") });
  mc(4, "Which sound? ___ee", "tr", ["tr", "cr", "dr"], { image: img("tree") });
  mc(4, "Which sound? ___ess", "dr", ["dr", "cr", "tr"], { image: img("dress") });
  mc(4, "Which sound? ___ayon", "cr", ["cr", "dr", "tr"], { image: img("crayon") });
  mc(4, "Which word has tr?", "train", ["train", "drum", "crab"]);
  mc(4, "Which word has cr?", "crayon", ["crayon", "dress", "tree"]);
  tf(4, "drum starts with dr.", "True", { image: img("drum") });
  tf(4, "crab starts with tr.", "False", { image: img("crab"), hint: "c-r-a-b." });
  bl(4, "A bird in a ___ .", "tree", ["tree"], { image: img("tree") });
  bl(4, "A girl in a ___ .", "dress", ["dress"], { image: img("dress") });

  /* Lesson 5 */
  const READ = "At our school we have a big computer room. We have 12 computers in the room, one for every student. The computers have headphones, so the students can listen and speak.";
  mc(5, "How many computers do they have?", "12", ["12", "18", "20"], { passage: READ, hint: "Read the second sentence.", speak: "twelve" });
  mc(5, "The computer room is ___.", "big", ["big", "small", "old"], { passage: READ });
  mc(5, "The computers have ___.", "headphones", ["headphones", "crayons", "soccer goals"], { passage: READ });
  mc(5, "With headphones the students can listen and ___.", "speak", ["speak", "eat", "run"], { passage: READ });
  mc(5, "When do the children come to the computer room?", "every Tuesday and Thursday", ["every Tuesday and Thursday", "every Monday", "every Tuesday and Wednesday"], { hint: "Read the last line." });
  mc(5, "They can draw and color pictures with the ___.", "computer", ["computer", "crayon", "board"]);
  tf(5, "We have a small computer room.", "False", { hint: "It is a big computer room." });
  tf(5, "There is one computer for every student.", "True", { passage: READ });
  tf(5, "The students can study English, music, and math there.", "True");
  tf(5, "The computers help the students to run and write.", "False", { hint: "They help them to read and write." });
  bl(5, "We have 12 ___ in the room.", "computers", ["computers"], { hint: "Many computers: add s." });
  sc(5, "Put the words in order.", "The students can listen and speak.");

  /* Lesson 6 */
  mc(6, "What do we have on the field?", "soccer goals", ["soccer goals", "computers", "crayons"], { image: img("field") });
  mc(6, "What do we have in the art room?", "crayons", ["crayons", "soccer goals", "a board"], { image: img("art-room") });
  mc(6, "What do we have in the computer room?", "computers", ["computers", "soccer goals", "crayons"], { image: img("computer-room") });
  mc(6, "What do we have in the classroom?", "a board", ["a board", "soccer goals", "a gym"], { image: img("classroom") });
  mc(6, "Which is right?", "We have math on Tuesday.", ["We have math on Tuesday.", "We have math on tuesday.", "we have math on tuesday."], { hint: "Days start with a capital letter." });
  mc(6, "Which is right?", "Do we have P.E. on Tuesday?", ["Do we have P.E. on Tuesday?", "Do we have P.E. on tuesday?", "do we have P.E. on Tuesday?"]);
  mc(6, "Which word needs a capital letter? “We go to the gym on thursday.”", "Thursday", ["Thursday", "Gym", "Go"]);
  tf(6, "“monday” needs a capital M.", "True");
  tf(6, "We have soccer goals in the art room.", "False", { hint: "Soccer goals are on the field." });
  bl(6, "What do we have in the art room? — We have ___.", "crayons", ["crayons"], { image: img("crayons") });
  sc(6, "Put the words in order.", "What do we have in the art room?");
  sc(6, "Put the words in order.", "We go to the gym on Thursday.");

  /* Lesson 7 */
  mc(7, "A picture you draw of yourself is a ___.", "self-portrait", ["self-portrait", "mirror", "background"], { image: img("self-portrait") });
  mc(7, "You look in a ___ to see your face.", "hand mirror", ["hand mirror", "crayon", "board"], { image: img("hand-mirror") });
  mc(7, "A person who paints pictures is an ___.", "artist", ["artist", "student", "teacher"], { image: img("artist") });
  mc(7, "My eyes ___ blue.", "are", ["are", "is", "am"], { hint: "Two eyes: are." });
  mc(7, "My hair ___ long and blond.", "is", ["is", "are", "have"]);
  mc(7, "The colors behind your face are the ___.", "background", ["background", "skin", "mirror"], { image: img("background") });
  tf(7, "A self-portrait is a picture of your friend.", "False", { hint: "It is a picture of you." });
  tf(7, "You can look in a mirror to help you draw a self-portrait.", "True");
  tf(7, "You can see light and dark in Rembrandt’s pictures.", "True");
  tf(7, "Suzanne Valadon likes red things.", "True", { hint: "Red hair, a red dress." });
  bl(7, "There are flowers in the ___ of my picture.", "background", ["background"]);
  sc(7, "Put the words in order.", "This is my self-portrait.");

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve timetable boxes for the big review: [lesson, word index] */
  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["3", 0], ["3", 2], ["3", 3], ["4", 0], ["6", 2], ["7", 5]];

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
    questions: Q,
  };
})();
