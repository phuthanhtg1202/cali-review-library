/* Cat Comics, Family and Friends 2 Unit 12 “You’re sleeping!” (Student Book pages 96–101).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/comic.js.
   Words and patterns follow the Unit 12 Reminder sheets (Lessons 1–6); the story, chant and email are written for this page.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one comic panel: word, Vietnamese, picture, model sentence, its Vietnamese */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  const colors = { deep: "#3d1630", accent1: "#ffd23f", accent2: "#0f6f8a", accent3: "#ff6fa8", accent4: "#b81f45", paper: "#fff8ea", ink: "#1d1526" };

  const story = {
    title: "The wedding day", titleVi: "Ngày cưới", right: ["Billy"],
    panels: [
      { image: img("story-1"), alt: "Mom shows Rosy and Billy a wedding invitation", lines: [
        ["Mom", "Look! This is an invitation.", "Nhìn này! Đây là thiệp mời."],
        ["Rosy", "It’s Aunt May’s wedding!", "Đám cưới của dì May!"],
        ["Billy", "I love weddings!", "Con thích đám cưới lắm!"]] },
      { image: img("story-2"), alt: "Everyone is busy at home while Mimi the kitten sleeps on a chair", lines: [
        ["Billy", "What’s Mom doing?", "Mẹ đang làm gì vậy?"],
        ["Rosy", "She’s making a cake.", "Mẹ đang làm bánh."],
        ["Billy", "And Mimi?", "Còn Mimi?"],
        ["Rosy", "Shh! She’s sleeping.", "Suỵt! Nó đang ngủ."]] },
      { image: img("story-3"), alt: "The bride in a white dress, the guests and a band in a garden", lines: [
        ["Rosy", "Look at the bride! She’s wearing a white dress.", "Nhìn cô dâu kìa! Cô ấy đang mặc váy trắng."],
        ["Billy", "The band is playing music!", "Ban nhạc đang chơi nhạc!"]] },
      { image: img("story-4"), alt: "Mimi is asleep on the cake table with cream on her nose", lines: [
        ["Billy", "Oh no! Mimi is eating the cake!", "Ôi không! Mimi đang ăn bánh!"],
        ["Rosy", "No, she isn’t. Look!", "Không phải đâu. Nhìn kìa!"],
        ["Mom", "Mimi! You’re sleeping!", "Mimi! Con đang ngủ kìa!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 96) ---------- */
    {
      id: "1", title: "The wedding party", titleVi: "Tiệc cưới", sub: "Aunt May is getting married!", subVi: "Dì May sắp cưới!",
      stop: img("wedding"), page: 96, cols: 3,
      words: [
        w("wedding", "đám cưới", "wedding", "It’s Aunt May’s wedding today.", "Hôm nay là đám cưới của dì May."),
        w("guests", "khách mời", "guests", "There are four guests.", "Có bốn vị khách."),
        w("cake", "cái bánh", "cake", "The cake is on the table.", "Cái bánh ở trên bàn."),
        w("bride", "cô dâu", "bride", "The bride is wearing a white dress.", "Cô dâu đang mặc váy trắng."),
        w("band", "ban nhạc", "band", "The band is playing music.", "Ban nhạc đang chơi nhạc."),
        w("invitation", "thiệp mời", "invitation", "This is an invitation.", "Đây là thiệp mời."),
      ],
      grammar: { title: "There is, there are", titleVi: "Có một, có nhiều", steps: [
        { step: "Step 1 · One · Một", title: "One thing", titleVi: "Một vật", formula: "There’s + a / an + one thing",
          arrows: [["a cake", "There’s a cake.", "Một vật → nói There’s."], ["invitation", "There’s an invitation.", "Từ bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Use There’s for one.", vi: "Dùng There’s cho một người hay một vật.", image: img("cake"),
          examples: [["There’s a cake.", "Có một cái bánh."], ["There’s a band.", "Có một ban nhạc."]] },
        { step: "Step 2 · Many · Nhiều", title: "Two or more", titleVi: "Hai hay nhiều hơn", formula: "There are + number + things",
          arrows: [["one guest", "four guests", "Nhiều người → thêm s."], ["There’s", "There are", "Nhiều → đổi thành There are."]],
          en: "Use There are for two or more.", vi: "Dùng There are khi có từ hai trở lên.", image: img("guests"),
          examples: [["There are four guests.", "Có bốn vị khách."], ["There are two cakes.", "Có hai cái bánh."]] },
      ], slides: [
        { step: 1, image: img("cake"), top: "One", build: [["[be:There’s]", "có"], ["[plain:a]", "một"], ["[key:cake].", "cái bánh"]], vi: "Có một cái bánh." },
        { step: 1, image: img("invitation"), top: "a or an?", line: "[be:There’s] [plain:an] [key:invitation].", vi: "invitation bắt đầu bằng i nên dùng an." },
        { step: 2, image: img("guests"), top: "Many", build: [["[be:There are]", "có"], ["[plain:four]", "bốn"], ["[key:guest|plain:s].", "vị khách"]], vi: "Có bốn vị khách." },
        { step: 2, image: img("guests"), top: "Watch out", bad: "There’s four guests.", line: "[be:There are] [plain:four] [key:guests].", vi: "Nhiều người thì dùng There are." },
        { step: 1, image: img("band"), ask: { q: "[be:Is] [who:there] [plain:a] [key:band]?", a: "[plain:Yes,] [who:there] [be:is]." }, vi: "Có ban nhạc không?", aVi: "Có ạ." },
        { step: 2, image: img("guests"), ask: { q: "[ask:How many] [key:guests] [be:are] [who:there]?", a: "[who:There] [be:are] [key:four guests]." }, vi: "Có bao nhiêu khách?", aVi: "Có bốn vị khách." },
      ] },
      story,
      oops: { wrong: "There’s two cakes.", right: "There are two cakes.", tip: "Two or more: There are.", tipVi: "Từ hai trở lên dùng There are." },
    },

    /* ---------- Lesson 2 · Grammar (page 97) ---------- */
    {
      id: "2", title: "What are you doing?", titleVi: "Bạn đang làm gì?", sub: "Ask what people are doing right now", subVi: "Hỏi mọi người đang làm gì",
      stop: img("sleeping"), page: 97, cols: 3,
      words: [
        w("dancing", "đang nhảy múa", "dancing", "I’m dancing.", "Mình đang nhảy."),
        w("eating", "đang ăn", "eating", "He’s eating the cake.", "Bạn ấy đang ăn bánh."),
        w("talking", "đang nói chuyện", "talking", "They’re talking.", "Họ đang nói chuyện."),
        w("sleeping", "đang ngủ", "sleeping", "You’re sleeping!", "Bạn đang ngủ kìa!"),
        w("watching", "đang xem", "watching", "We’re watching the wedding.", "Chúng mình đang xem đám cưới."),
        w("playing", "đang chơi (nhạc, trò chơi)", "playing", "The band is playing music.", "Ban nhạc đang chơi nhạc."),
      ],
      grammar: { title: "Right now: -ing", titleVi: "Đang diễn ra: -ing", steps: [
        { step: "Step 1 · Me and you · Mình và bạn", title: "What are you doing?", titleVi: "Bạn đang làm gì?", formula: "What are you doing? → I’m + verb + ing",
          arrows: [["dance", "dancing", "Đang làm → thêm ing (bỏ e)."], ["What are you doing?", "I’m dancing.", "Người ta hỏi you → mình trả lời I’m."], ["sleep", "You’re sleeping!", "Nói về bạn → You’re + ing."]],
          en: "Use am or are + verb-ing for now.", vi: "Dùng am / are + động từ-ing cho việc đang làm.", image: img("dancing"),
          examples: [["What are you doing? I’m dancing.", "Bạn đang làm gì? Mình đang nhảy."], ["You’re sleeping!", "Bạn đang ngủ kìa!"]] },
        { step: "Step 2 · He and she · Bạn ấy", title: "What’s he doing?", titleVi: "Cậu ấy đang làm gì?", formula: "What’s + he / she + doing? → He’s / She’s + verb + ing",
          arrows: [["you", "he / she", "Hỏi về một người khác."], ["are", "is", "he, she đi với is."], ["eat", "eating", "Thêm ing."]],
          en: "One boy or one girl: He’s, She’s.", vi: "Một bạn trai hoặc gái: He’s, She’s.", image: img("eating"),
          examples: [["What’s he doing? He’s eating the cake.", "Cậu ấy đang làm gì? Cậu ấy đang ăn bánh."], ["She’s sleeping.", "Cô ấy đang ngủ."]] },
        { step: "Step 3 · They and we · Họ, chúng mình", title: "What are they doing?", titleVi: "Họ đang làm gì?", formula: "What are + they + doing? → They’re + verb + ing",
          arrows: [["he", "they", "Nhiều người → they."], ["is", "are", "they, we đi với are."], ["talk", "talking", "Thêm ing."]],
          en: "Two or more: They’re, We’re.", vi: "Từ hai người: They’re, We’re.", image: img("talking"),
          examples: [["What are they doing? They’re talking.", "Họ đang làm gì? Họ đang nói chuyện."], ["We’re watching the wedding.", "Chúng mình đang xem đám cưới."]] },
      ], slides: [
        { step: 1, image: img("dancing"), top: "Ask you", build: [["[ask:What]", "cái gì"], ["[be:are]", "đang (đi với you)"], ["[who:you]", "bạn"], ["[key:doing]?", "đang làm"]], vi: "Bạn đang làm gì?" },
        { step: 1, image: img("dancing"), top: "Answer", build: [["[who:I|be:’m]", "mình đang"], ["[key:danc|plain:ing].", "nhảy"]], vi: "Mình đang nhảy." },
        { step: 1, pair: ["dance", "dancing"], vi: "bỏ e, thêm ing", say: "dance. dancing." },
        { step: 1, image: img("sleeping"), top: "Shh!", line: "[who:You|be:’re] [key:sleeping]!", vi: "Bạn đang ngủ kìa!" },
        { step: 2, image: img("eating"), top: "He", build: [["[ask:What|be:’s]", "cái gì"], ["[who:he]", "cậu ấy"], ["[key:doing]?", "đang làm"]], vi: "Cậu ấy đang làm gì?" },
        { step: 2, image: img("eating"), build: [["[who:He|be:’s]", "cậu ấy đang"], ["[key:eating]", "ăn"], ["[plain:the cake].", "cái bánh"]], vi: "Cậu ấy đang ăn bánh." },
        { step: 2, image: img("sleeping"), top: "Watch out", bad: "She sleeping.", line: "[who:She|be:’s] [key:sleeping].", vi: "Đừng quên is (’s)." },
        { step: 3, image: img("talking"), top: "They", build: [["[who:They|be:’re]", "họ đang"], ["[key:talking].", "nói chuyện"]], vi: "Họ đang nói chuyện." },
        { step: 3, image: img("watching"), top: "We", line: "[who:We|be:’re] [key:watching] [plain:the wedding].", vi: "Chúng mình đang xem đám cưới." },
        { step: 2, image: img("eating"), ask: { q: "[ask:What|be:’s] [who:he] [key:doing]?", a: "[who:He|be:’s] [key:eating]." }, vi: "Cậu ấy đang làm gì?", aVi: "Cậu ấy đang ăn." },
        { step: 3, image: img("talking"), ask: { q: "[ask:What] [be:are] [who:they] [key:doing]?", a: "[who:They|be:’re] [key:talking]." }, vi: "Họ đang làm gì?", aVi: "Họ đang nói chuyện." },
        { step: 1, image: img("dancing"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing]?", a: "[who:I|be:’m] [key:dancing]." }, vi: "Bạn đang làm gì?", aVi: "Mình đang nhảy." },
      ] },
      builder: {
        how: "Pick who and what, then tap a balloon to hear it.", howVi: "Chọn người và việc, rồi chạm vào bóng thoại để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Billy", image: img("billy") }, { label: "Rosy", image: img("rosy") }, { label: "Grandma and Grandpa", image: img("grandparents") }] },
          { label: "Doing what?", labelVi: "Đang làm gì?", options: [{ label: "dancing", image: img("dancing") }, { label: "eating", image: img("eating") }, { label: "sleeping", image: img("sleeping") }] },
        ],
        rows: [
          { q: "[ask:What|be:’s] [who:he] [key:doing]?", s: "[who:He|be:’s]", qv: "Billy đang làm gì?", sv: "Billy" },
          { q: "[ask:What|be:’s] [who:she] [key:doing]?", s: "[who:She|be:’s]", qv: "Rosy đang làm gì?", sv: "Rosy" },
          { q: "[ask:What] [be:are] [who:they] [key:doing]?", s: "[who:They|be:’re]", qv: "Ông bà đang làm gì?", sv: "Ông bà" },
        ].flatMap((p, i) => [["dancing", "đang nhảy"], ["eating", "đang ăn"], ["sleeping", "đang ngủ"]].map(([v, vv], j) => (
          { pick: [i, j], q: p.q, a: `${p.s} [key:${v}].`, qVi: p.qv, aVi: `${p.sv} ${vv}.` }))),
        legend: [["ask", "What"], ["be", "’s / are / ’re"], ["who", "who"], ["key", "verb + ing"]],
      },
      oops: { wrong: "What he doing?", right: "What’s he doing?", tip: "Don’t forget is: What’s = What is.", tipVi: "Đừng quên is: What’s = What is." },
    },

    /* ---------- Lesson 3 · Song and words (page 98) ---------- */
    {
      id: "3", title: "Getting ready", titleVi: "Chuẩn bị cho đám cưới", sub: "Everyone is busy before the wedding", subVi: "Ai cũng bận trước đám cưới",
      stop: img("make-cake"), page: 98, cols: 3,
      words: [
        w("make a cake", "làm bánh", "make-cake", "Mom is making a cake.", "Mẹ đang làm bánh."),
        w("wash the car", "rửa xe", "wash-car", "Dad is washing the car.", "Bố đang rửa xe."),
        w("brush my hair", "chải tóc", "brush-hair", "I’m brushing my hair.", "Mình đang chải tóc."),
        w("take photos", "chụp ảnh", "take-photos", "She’s taking photos.", "Cô ấy đang chụp ảnh."),
        w("choose a dress", "chọn váy", "choose-dress", "Rosy is choosing a dress.", "Rosy đang chọn váy."),
      ],
      song: { title: "Getting ready chant", titleVi: "Vè chuẩn bị đám cưới",
        source: "A new chant written for this page. The book’s song “We’re getting ready for the wedding!” is on Student Book page 98.",
        lines: [
          { line: "We’re getting ready! Mom is ___ a cake.", answer: "making", image: img("make-cake") },
          { line: "We’re getting ready! Dad is ___ the car.", answer: "washing", image: img("wash-car") },
          { line: "We’re getting ready! I’m ___ my hair.", answer: "brushing", image: img("brush-hair") },
          { line: "We’re getting ready! She’s ___ photos.", answer: "taking", image: img("take-photos") },
          { line: "We’re getting ready! Rosy’s ___ a dress.", answer: "choosing", image: img("choose-dress") },
        ] },
      grammar: { title: "Add -ing", titleVi: "Thêm -ing", steps: [
        { step: "Step 1 · Add · Thêm", title: "Just add -ing", titleVi: "Chỉ cần thêm -ing", formula: "verb + ing",
          arrows: [["wash", "washing", "Thêm ing vào sau."], ["brush", "brushing", "Giữ nguyên từ, thêm ing."]],
          en: "Add -ing to the verb.", vi: "Thêm -ing vào động từ.", image: img("wash-car"),
          examples: [["Dad is washing the car.", "Bố đang rửa xe."], ["I’m brushing my hair.", "Mình đang chải tóc."]] },
        { step: "Step 2 · Magic e · Bỏ e", title: "Take away the e", titleVi: "Bỏ chữ e", formula: "verb − e + ing",
          arrows: [["make", "making", "Bỏ e rồi thêm ing."], ["take", "taking", "Bỏ e rồi thêm ing."], ["choose", "choosing", "Bỏ e rồi thêm ing."]],
          en: "Verbs with e at the end drop it.", vi: "Động từ tận cùng là e thì bỏ e.", image: img("make-cake"),
          examples: [["Mom is making a cake.", "Mẹ đang làm bánh."], ["She’s taking photos.", "Cô ấy đang chụp ảnh."]] },
        { step: "Step 3 · Sentence · Cả câu", title: "Say who is doing it", titleVi: "Nói ai đang làm", formula: "who + is + verb + ing + thing",
          arrows: [["make a cake", "Mom is making a cake.", "Thêm người + is ở đầu."], ["brush my hair", "I’m brushing my hair.", "Với I thì dùng am: I’m."]],
          en: "Who, then is, then the -ing word.", vi: "Người, rồi is, rồi từ có -ing.", image: img("choose-dress"),
          examples: [["Rosy is choosing a dress.", "Rosy đang chọn váy."]] },
      ], slides: [
        { step: 1, pair: ["wash", "washing"], vi: "rửa → đang rửa", say: "wash. washing." },
        { step: 1, pair: ["brush", "brushing"], vi: "chải → đang chải", say: "brush. brushing." },
        { step: 2, pair: ["make", "making"], vi: "bỏ e, thêm ing", say: "make. making." },
        { step: 2, pair: ["take", "taking"], vi: "bỏ e, thêm ing", say: "take. taking." },
        { step: 2, image: img("make-cake"), top: "Watch out", bad: "makeing", line: "[key:mak|plain:ing]", vi: "make bỏ e: making." },
        { step: 3, image: img("make-cake"), top: "Who?", build: [["[who:Mom]", "mẹ"], ["[be:is]", "đang"], ["[key:making]", "làm"], ["[plain:a cake].", "bánh"]], vi: "Mẹ đang làm bánh." },
        { step: 3, image: img("wash-car"), line: "[who:Dad] [be:is] [key:washing] [plain:the car].", vi: "Bố đang rửa xe." },
        { step: 3, image: img("brush-hair"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing]?", a: "[who:I|be:’m] [key:brushing] [plain:my hair]." }, vi: "Bạn đang làm gì?", aVi: "Mình đang chải tóc." },
        { step: 3, image: img("choose-dress"), ask: { q: "[ask:What|be:’s] [who:Rosy] [key:doing]?", a: "[who:She|be:’s] [key:choosing] [plain:a dress]." }, vi: "Rosy đang làm gì?", aVi: "Bạn ấy đang chọn váy." },
        { step: 2, image: img("take-photos"), ask: { q: "[plain:take] + [plain:ing] → ?", a: "[key:tak|plain:ing]" }, vi: "Nhớ bỏ e nhé.", aVi: "đang chụp, đang lấy" },
      ] },
      oops: { wrong: "She’s takeing photos.", right: "She’s taking photos.", tip: "take loses the e: taking.", tipVi: "take bỏ e: taking." },
    },

    /* ---------- Lesson 4 · Phonics (page 99) ---------- */
    {
      id: "4", title: "Magic e: u", titleVi: "Chữ e thần kỳ: u_e", sub: "The e is quiet, and u says its name", subVi: "Chữ e im lặng, chữ u đọc thành âm dài",
      stop: img("flute"), page: 99, cols: 4,
      words: [
        w("June", "tháng Sáu", "june", "The wedding is in June.", "Đám cưới vào tháng Sáu."),
        w("flute", "cây sáo", "flute", "She’s playing the flute.", "Cô ấy đang thổi sáo."),
        w("tube", "cái ống", "tube", "This is a tube.", "Đây là một cái ống."),
        w("cube", "khối lập phương", "cube", "These are two cubes.", "Đây là hai khối lập phương."),
      ],
      magic: [
        { from: "cub", to: "cube", fromVi: "gấu con", toVi: "khối lập phương", fromImage: img("cub"), toImage: img("cube") },
        { from: "tub", to: "tube", fromVi: "cái bồn", toVi: "cái ống", fromImage: img("tub"), toImage: img("tube") },
      ],
      chant: ["June, June, play your flute!", "Play your flute in June!", "A tube, a cube,", "a flute, a tune!"],
      grammar: { title: "The magic e", titleVi: "Chữ e thần kỳ", steps: [
        { step: "Step 1 · Add e · Thêm e", title: "Add e, change the word", titleVi: "Thêm e, từ đổi nghĩa", formula: "u + letter + e",
          arrows: [["cub", "cube", "Thêm e → u đọc dài, nghĩa khác."], ["tub", "tube", "Thêm e → cái bồn thành cái ống."]],
          en: "The e is quiet. The u is long.", vi: "Chữ e không đọc. Chữ u đọc dài.", image: img("cube"),
          examples: [["cub, cube", "gấu con, khối lập phương"], ["tub, tube", "cái bồn, cái ống"]] },
        { step: "Step 2 · Long u · u dài", title: "Hear the long u", titleVi: "Nghe âm u dài", formula: "J + u + n + e → June",
          arrows: [["u", "u_e", "Có e ở cuối → u đọc dài."], ["fl + u + t + e", "flute", "Đọc liền: flute."]],
          en: "June, flute, tube and cube have a long u.", vi: "June, flute, tube, cube đều có âm u dài.", image: img("flute"),
          examples: [["June, flute", "tháng Sáu, cây sáo"], ["tube, cube", "cái ống, khối lập phương"]] },
      ], slides: [
        { step: 1, image: img("cub"), top: "cub", line: "[plain:c|key:u|plain:b]", vi: "gấu con: u đọc ngắn", say: "cub." },
        { step: 1, image: img("cube"), top: "Add e", build: [["[plain:c]", "c"], ["[key:u]", "u dài"], ["[plain:b]", "b"], ["[ask:e]", "im lặng"]], vi: "khối lập phương", say: "cube." },
        { step: 1, pair: ["tub", "tube"], vi: "cái bồn → cái ống", say: "tub. tube." },
        { step: 2, image: img("june"), top: "Long u", line: "[plain:J|key:u|plain:n|ask:e]", vi: "tháng Sáu", say: "June." },
        { step: 2, image: img("flute"), line: "[plain:fl|key:u|plain:t|ask:e]", vi: "cây sáo", say: "flute." },
        { step: 1, image: img("tube"), ask: { q: "[plain:tub] + [ask:e] → ?", a: "[plain:t|key:u|plain:b|ask:e]" }, vi: "Thêm e vào tub.", aVi: "cái ống" },
        { step: 2, image: img("flute"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:flute]." }, vi: "Đây là gì?", aVi: "Đó là cây sáo." },
      ] },
      oops: { wrong: "This is a flut.", right: "This is a flute.", tip: "Don’t forget the magic e.", tipVi: "Đừng quên chữ e ở cuối." },
    },

    /* ---------- Lesson 5 · Reading (page 100) ---------- */
    {
      id: "5", title: "Bella’s email", titleVi: "Email của Bella", sub: "Read about a busy wedding day", subVi: "Đọc về một ngày cưới bận rộn",
      stop: img("email"), page: 100, cols: 3,
      words: [
        w("an email", "thư điện tử", "email", "Bella is writing an email.", "Bella đang viết email."),
        w("our wedding day", "ngày cưới của nhà mình", "wedding", "It’s our wedding day!", "Hôm nay là ngày cưới của nhà mình!", { say: "our wedding day" }),
        w("pink and white", "hồng và trắng", "pink-cake", "It’s pink and white.", "Nó màu hồng và trắng."),
        w("at six o’clock", "lúc sáu giờ", "six-oclock", "The band plays at six o’clock.", "Ban nhạc chơi lúc sáu giờ."),
        w("Love, Bella", "Thương, Bella", "bella", "Love, Bella", "Thương, Bella"),
        w("invitation", "thiệp mời", "invitation", "Here’s your invitation.", "Đây là thiệp mời của bạn."),
      ],
      email: {
        title: "Read Bella’s email", titleVi: "Đọc email của Bella", to: "Hannah", from: "Bella", image: img("bella"),
        lines: [
          { text: "Dear Hannah,", vi: "Hannah thân mến," },
          { text: "It’s our wedding day!", vi: "Hôm nay là ngày cưới của nhà mình!" },
          { text: "Mom is making a cake.", vi: "Mẹ đang làm bánh.", image: img("make-cake") },
          { text: "Dad is washing the car.", vi: "Bố đang rửa xe.", image: img("wash-car") },
          { text: "My sister is choosing a dress.", vi: "Chị mình đang chọn váy.", image: img("choose-dress") },
          { text: "Look at the cake! It’s pink and white.", vi: "Nhìn cái bánh này! Nó màu hồng và trắng.", image: img("pink-cake") },
          { text: "The band plays at six o’clock.", vi: "Ban nhạc chơi lúc sáu giờ.", image: img("six-oclock") },
          { text: "Love, Bella", vi: "Thương, Bella" },
        ],
        order: ["Dear Hannah,", "It’s our wedding day!", "Mom is making a cake.", "Love, Bella"],
      },
      grammar: { kind: "talk", title: "Write an email", titleVi: "Cách viết email", steps: [
        { step: "Step 1 · Start · Mở đầu", title: "Start with Dear", titleVi: "Mở đầu bằng Dear", formula: "Dear + name,",
          arrows: [["Hannah", "Dear Hannah,", "Thêm Dear trước tên người nhận."]],
          en: "Dear starts an email.", vi: "Dear dùng để mở đầu email.", image: img("email"),
          examples: [["Dear Hannah,", "Hannah thân mến,"]] },
        { step: "Step 2 · News · Kể chuyện", title: "Say what people are doing", titleVi: "Kể mọi người đang làm gì", formula: "who + is + verb + ing",
          arrows: [["Mom makes a cake.", "Mom is making a cake.", "Kể việc đang làm → is + ing."], ["My sister", "My sister is choosing a dress.", "My sister là một người → is."]],
          en: "Tell your friend what is happening.", vi: "Kể cho bạn nghe chuyện đang diễn ra.", image: img("make-cake"),
          examples: [["Mom is making a cake.", "Mẹ đang làm bánh."], ["My sister is choosing a dress.", "Chị mình đang chọn váy."]] },
        { step: "Step 3 · End · Kết thúc", title: "End with Love", titleVi: "Kết thư bằng Love", formula: "Love, + your name",
          arrows: [["Bella", "Love, Bella", "Thêm Love trước tên của mình."]],
          en: "Love and your name end it.", vi: "Love và tên mình để kết thư.", image: img("bella"),
          examples: [["Love, Bella", "Thương, Bella"]] },
      ], slides: [
        { step: 1, image: img("email"), top: "Start", build: [["[ask:Dear]", "thân mến"], ["[who:Hannah],", "Hannah"]], vi: "Hannah thân mến," },
        { step: 2, image: img("make-cake"), top: "News", build: [["[who:Mom]", "mẹ"], ["[be:is]", "đang"], ["[key:making]", "làm"], ["[plain:a cake].", "bánh"]], vi: "Mẹ đang làm bánh." },
        { step: 2, image: img("choose-dress"), line: "[who:My sister] [be:is] [key:choosing] [plain:a dress].", vi: "Chị mình đang chọn váy." },
        { step: 2, image: img("pink-cake"), line: "[who:It|be:’s] [key:pink and white].", vi: "Nó màu hồng và trắng." },
        { step: 3, image: img("bella"), top: "End", build: [["[ask:Love],", "thương"], ["[who:Bella]", "Bella"]], vi: "Thương, Bella" },
        { step: 2, image: img("wash-car"), ask: { q: "[ask:What|be:’s] [who:Dad] [key:doing]?", a: "[who:He|be:’s] [key:washing] [plain:the car]." }, vi: "Bố đang làm gì?", aVi: "Bố đang rửa xe." },
        { step: 2, image: img("six-oclock"), ask: { q: "[ask:When] [be:does] [who:the band] [key:play]?", a: "[plain:At six o’clock.]" }, vi: "Khi nào ban nhạc chơi?", aVi: "Lúc sáu giờ." },
        { step: 1, image: img("email"), ask: { q: "[plain:An email starts with …]", a: "[ask:Dear] [who:Hannah]," }, vi: "Email mở đầu bằng gì?", aVi: "Hannah thân mến" },
      ] },
      oops: { right: "Dear Hannah, … Love, Bella", rightVi: "Hannah thân mến, … Thương, Bella", tip: "Start with Dear. End with Love.", tipVi: "Mở đầu bằng Dear. Kết thúc bằng Love." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 101) ---------- */
    {
      id: "6", title: "Party photos", titleVi: "Ảnh ở bữa tiệc", sub: "Look, listen and find the right photo", subVi: "Nhìn, nghe và tìm đúng tấm ảnh",
      stop: img("grace-photo"), page: 101, cols: 3,
      words: [
        w("drinking juice", "đang uống nước ép", "ben-juice", "Ben is drinking juice.", "Ben đang uống nước ép."),
        w("eating a cake", "đang ăn bánh", "ben-cake", "Ben is eating a cake.", "Ben đang ăn bánh.", { say: "eating a cake" }),
        w("taking photos", "đang chụp ảnh", "grace-photo", "Grace is taking photos.", "Grace đang chụp ảnh."),
        w("dancing", "đang nhảy", "twins-dance", "Lily and Mia are dancing.", "Lily và Mia đang nhảy."),
        w("talking", "đang nói chuyện", "twins-talk", "The girls are talking.", "Các bạn gái đang nói chuyện."),
        w("clapping", "đang vỗ tay", "grandpa-clap", "Grandpa is clapping.", "Ông đang vỗ tay."),
      ],
      photos: {
        title: "Photo A or photo B?", titleVi: "Ảnh A hay ảnh B?",
        items: [
          { say: "Ben is drinking juice.", a: img("ben-juice"), b: img("ben-cake"), answer: "a", vi: "Ben đang uống nước ép." },
          { say: "She’s taking photos.", a: img("grace-dance"), b: img("grace-photo"), answer: "b", vi: "Bạn ấy đang chụp ảnh." },
          { say: "They’re talking.", a: img("twins-dance"), b: img("twins-talk"), answer: "b", vi: "Các bạn ấy đang nói chuyện." },
          { say: "Grandpa is sleeping.", a: img("grandpa-sleep"), b: img("grandpa-clap"), answer: "a", vi: "Ông đang ngủ." },
        ],
        write: ["Ben is eating.", "The girls are dancing.", "Grandpa is …"],
      },
      grammar: { title: "Say what’s in the photo", titleVi: "Tả bức ảnh", steps: [
        { step: "Step 1 · One person · Một người", title: "He’s, She’s", titleVi: "Một người", formula: "He’s / She’s + verb + ing",
          arrows: [["drink", "drinking", "Thêm ing."], ["Ben", "He’s drinking juice.", "Ben là con trai → He’s."]],
          en: "One person: is + -ing.", vi: "Một người: is + -ing.", image: img("ben-juice"),
          examples: [["Ben is drinking juice.", "Ben đang uống nước ép."], ["She’s taking photos.", "Cô ấy đang chụp ảnh."]] },
        { step: "Step 2 · Two people · Hai người", title: "They’re", titleVi: "Hai người trở lên", formula: "They’re + verb + ing",
          arrows: [["Lily and Mia", "They’re dancing.", "Hai bạn → They’re."]],
          en: "Two people: are + -ing.", vi: "Hai người: are + -ing.", image: img("twins-dance"),
          examples: [["They’re dancing.", "Các bạn ấy đang nhảy."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about a photo", titleVi: "Hỏi về bức ảnh", formula: "What’s + he / she + doing?",
          arrows: [["He’s clapping.", "What’s he doing?", "Muốn hỏi → What’s đứng đầu."]],
          en: "Ask: What’s he doing?", vi: "Hỏi: Cậu ấy đang làm gì?", image: img("grandpa-clap"),
          examples: [["What’s he doing? He’s clapping.", "Ông đang làm gì? Ông đang vỗ tay."]] },
      ], slides: [
        { step: 1, image: img("ben-juice"), top: "Photo A", build: [["[who:He|be:’s]", "bạn ấy đang"], ["[key:drinking]", "uống"], ["[plain:juice].", "nước ép"]], vi: "Bạn ấy đang uống nước ép." },
        { step: 1, images: [img("ben-juice"), img("ben-cake")], top: "Different!", line: "[who:He|be:’s] [key:drinking] [plain:juice].", line2: "[who:He|be:’s] [key:eating] [plain:a cake].", vi: "Ảnh A uống, ảnh B ăn." },
        { step: 2, images: [img("twins-dance"), img("twins-talk")], top: "Two girls", line: "[who:They|be:’re] [key:dancing].", line2: "[who:They|be:’re] [key:talking].", vi: "đang nhảy · đang nói chuyện" },
        { step: 3, image: img("grandpa-clap"), top: "Ask", build: [["[ask:What|be:’s]", "cái gì"], ["[who:he]", "ông"], ["[key:doing]?", "đang làm"]], vi: "Ông đang làm gì?" },
        { step: 1, image: img("grace-photo"), ask: { q: "[ask:What|be:’s] [who:she] [key:doing]?", a: "[who:She|be:’s] [key:taking] [plain:photos]." }, vi: "Bạn ấy đang làm gì?", aVi: "Bạn ấy đang chụp ảnh." },
        { step: 2, image: img("twins-dance"), ask: { q: "[ask:What] [be:are] [who:they] [key:doing]?", a: "[who:They|be:’re] [key:dancing]." }, vi: "Các bạn ấy đang làm gì?", aVi: "Các bạn ấy đang nhảy." },
        { step: 3, image: img("grandpa-sleep"), ask: { q: "[ask:What|be:’s] [who:he] [key:doing]?", a: "[who:He|be:’s] [key:sleeping]!" }, vi: "Ông đang làm gì?", aVi: "Ông đang ngủ!" },
      ] },
      oops: { wrong: "They’s dancing.", right: "They’re dancing.", tip: "They goes with are.", tipVi: "They đi với are." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const pad = (n) => String(n).padStart(2, "0");
  const add = (lesson, list) => list.forEach((q, i) => Q.push({ id: `l${lesson}-${pad(i + 1)}`, lesson: String(lesson), ...q, ...(q.image ? { image: img(q.image) } : {}) }));
  const mc = (prompt, answer, options, image, hint) => ({ mode: "mc", prompt, answer, options, ...(image ? { image } : {}), ...(hint ? { hint } : {}) });
  const tf = (statement, answer, image, hint) => ({ mode: "tf", prompt: `True or False: ${statement}`, answer: answer ? "True" : "False", ...(image ? { image } : {}), ...(hint ? { hint } : {}) });
  const blank = (prompt, answer, accept, image, hint) => ({ mode: "blank", prompt, answer, accept: accept || [answer], ...(image ? { image } : {}), ...(hint ? { hint } : {}) });
  const order = (answer, image) => ({ mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...(image ? { image } : {}) });

  add(1, [
    mc("What’s this?", "a wedding", ["a wedding", "a band", "a cake"], "wedding"),
    mc("Who is in the white dress?", "the bride", ["the bride", "the band", "the guests"], "bride"),
    mc("Who plays music?", "the band", ["the band", "the cake", "the invitation"], "band"),
    mc("What’s this?", "an invitation", ["an invitation", "a flute", "a photo"], "invitation"),
    mc("There ___ four guests.", "are", ["are", "is", "am"], "guests", "Four is more than one."),
    mc("There ___ a cake on the table.", "’s", ["’s", "are", "am"], "cake", "One cake."),
    mc("This is ___ invitation.", "an", ["an", "a", "two"], "invitation", "invitation starts with i."),
    tf("This is a cake.", true, "cake"),
    tf("This is a band.", false, "guests"),
    tf("There are two cakes.", false, "cake", "Count the cakes."),
    tf("The bride is wearing a white dress.", true, "bride"),
    blank("Write the word: Aunt May is the ___.", "bride", null, "bride", "The woman in the white dress."),
    blank("Write the word: The ___ is playing music.", "band", null, "band"),
    order("There are four guests.", "guests"),
  ]);
  add(2, [
    mc("What’s she doing?", "She’s dancing.", ["She’s dancing.", "She’s eating.", "She’s sleeping."], "dancing"),
    mc("What’s he doing?", "He’s eating.", ["He’s eating.", "He’s talking.", "He’s playing."], "eating"),
    mc("What are they doing?", "They’re talking.", ["They’re talking.", "They’re sleeping.", "He’s talking."], "talking"),
    mc("Look at Mimi. She’s ___.", "sleeping", ["sleeping", "watching", "dancing"], "sleeping"),
    mc("What are you doing? ___ dancing.", "I’m", ["I’m", "He’s", "They’re"], "dancing", "You answer about yourself."),
    mc("What ___ they doing?", "are", ["are", "is", "am"], "talking", "they goes with are."),
    mc("What ___ he doing?", "is", ["is", "are", "am"], "eating", "he goes with is."),
    tf("They’re watching.", true, "watching"),
    tf("The band is sleeping.", false, "playing"),
    tf("He’s eating.", true, "eating"),
    blank("Write the word: We’re ___ the wedding. (watch)", "watching", null, "watching", "watch + ing"),
    blank("Write the word: You’re ___! (sleep)", "sleeping", null, "sleeping", "sleep + ing"),
    order("What are you doing?", "dancing"),
    order("He’s eating the cake.", "eating"),
  ]);
  add(3, [
    mc("What’s Mom doing?", "She’s making a cake.", ["She’s making a cake.", "She’s washing the car.", "She’s brushing her hair."], "make-cake"),
    mc("What’s Dad doing?", "He’s washing the car.", ["He’s washing the car.", "He’s taking photos.", "He’s making a cake."], "wash-car"),
    mc("What’s she doing?", "She’s brushing her hair.", ["She’s brushing her hair.", "She’s choosing a dress.", "She’s making a cake."], "brush-hair"),
    mc("Rosy is ___ a dress.", "choosing", ["choosing", "washing", "brushing"], "choose-dress"),
    mc("She’s ___ photos.", "taking", ["taking", "making", "talking"], "take-photos"),
    mc("make + ing = ?", "making", ["making", "makeing", "makking"], "make-cake", "Take away the e."),
    mc("take + ing = ?", "taking", ["taking", "takeing", "taking e"], "take-photos", "Take away the e."),
    tf("Dad is washing the car.", true, "wash-car"),
    tf("Mom is taking photos.", false, "make-cake"),
    tf("Rosy is choosing a dress.", true, "choose-dress"),
    blank("Write the word: Dad is ___ the car. (wash)", "washing", null, "wash-car", "wash + ing"),
    blank("Write the word: Mom is ___ a cake. (make)", "making", null, "make-cake", "make loses the e."),
    order("I’m brushing my hair.", "brush-hair"),
    order("She’s taking photos.", "take-photos"),
  ]);
  add(4, [
    mc("What’s this?", "a flute", ["a flute", "a tube", "a cube"], "flute"),
    mc("What’s this?", "a tube", ["a tube", "a tub", "a cube"], "tube"),
    mc("What’s this?", "a cube", ["a cube", "a cub", "a tube"], "cube"),
    mc("Which month is it?", "June", ["June", "July", "tube"], "june", "It has a magic e."),
    mc("cub + e = ?", "cube", ["cube", "cub", "cute"], "cube"),
    mc("tub + e = ?", "tube", ["tube", "tub", "tune"], "tube"),
    mc("Which word has a long u?", "flute", ["flute", "cub", "tub"], "flute", "Look for the e at the end."),
    tf("This is a tube.", true, "tube"),
    tf("This is a flute.", false, "cube"),
    tf("These are two cubes.", true, "cube"),
    blank("Write the word: She’s playing the ___.", "flute", null, "flute", "f, l, u, t, e"),
    blank("Write the word: The wedding is in ___.", "June", null, "june", "J, u, n, e"),
    blank("Write the word: c, u, b, e spells ___.", "cube", null, "cube"),
    order("This is a flute.", "flute"),
  ]);
  add(5, [
    { mode: "mc", passage: "Dear Hannah, It’s our wedding day! Mom is making a cake. Love, Bella", prompt: "Who is the email to?", answer: "Hannah", options: ["Hannah", "Bella", "Mom"], hint: "Look after Dear." },
    { mode: "mc", passage: "Dear Hannah, It’s our wedding day! Mom is making a cake. Love, Bella", prompt: "Who wrote the email?", answer: "Bella", options: ["Bella", "Hannah", "Dad"], hint: "Look after Love." },
    { mode: "mc", passage: "Mom is making a cake. Dad is washing the car.", prompt: "What’s Dad doing?", answer: "He’s washing the car.", options: ["He’s washing the car.", "He’s making a cake.", "He’s choosing a dress."] },
    { mode: "mc", passage: "My sister is choosing a dress.", prompt: "Who is choosing a dress?", answer: "Bella’s sister", options: ["Bella’s sister", "Bella’s mom", "Hannah"] },
    mc("Look at the cake. It’s pink and ___.", "white", ["white", "green", "black"], "pink-cake"),
    mc("The band plays at ___ o’clock.", "six", ["six", "three", "nine"], "six-oclock"),
    mc("We start an email with ___.", "Dear", ["Dear", "Love", "Goodbye"], "email"),
    mc("We can end an email with ___.", "Love", ["Love", "Dear", "Hello"], "email"),
    tf("Mom is making a cake.", true, "make-cake"),
    tf("The cake is blue.", false, "pink-cake"),
    tf("It’s six o’clock.", true, "six-oclock"),
    blank("Write the word: ___ Hannah,", "Dear", null, "email", "The first word of the email."),
    order("It’s our wedding day!", "wedding"),
    order("The band plays at six o’clock.", "six-oclock"),
  ]);
  add(6, [
    mc("What’s he doing?", "He’s drinking juice.", ["He’s drinking juice.", "He’s eating a cake.", "He’s sleeping."], "ben-juice"),
    mc("What’s he doing?", "He’s eating a cake.", ["He’s eating a cake.", "He’s drinking juice.", "He’s dancing."], "ben-cake"),
    mc("What’s she doing?", "She’s taking photos.", ["She’s taking photos.", "She’s dancing.", "She’s talking."], "grace-photo"),
    mc("What are they doing?", "They’re dancing.", ["They’re dancing.", "They’re talking.", "She’s dancing."], "twins-dance"),
    mc("What are they doing?", "They’re talking.", ["They’re talking.", "They’re dancing.", "They’re sleeping."], "twins-talk"),
    mc("Grandpa is ___.", "clapping", ["clapping", "drinking", "washing"], "grandpa-clap"),
    mc("They ___ dancing.", "are", ["are", "is", "am"], "twins-dance"),
    tf("Grandpa is sleeping.", true, "grandpa-sleep"),
    tf("The girl is dancing.", true, "grace-dance"),
    tf("The girls are eating.", false, "twins-talk"),
    blank("Write the word: Ben is ___ juice. (drink)", "drinking", null, "ben-juice", "drink + ing"),
    blank("Write the word: Grandpa is ___. (sleep)", "sleeping", null, "grandpa-sleep", "sleep + ing"),
    order("What’s he doing?", "grandpa-clap"),
    order("They’re dancing.", "twins-dance"),
  ]);
  const L = (id) => lessons.find((x) => x.id === id);
  /* twelve comic panels to ink in, two from each lesson */
  const collectIds = [["1", 3], ["1", 4], ["2", 3], ["2", 0], ["3", 0], ["3", 3], ["4", 1], ["4", 3], ["5", 0], ["5", 2], ["6", 0], ["6", 5]];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit12-cat-comics", title: "Cat Comics", titleWords: ["Cat", "Comics"], course: "Family and Friends 2, Unit 12" },
    design: {
      concept: "A kids’ comic book about Aunt May’s wedding day: Mimi the kitten sleeps through it, each lesson is one issue, and pictures are pencil grey until the child hears them",
      navigation: "a comic-shop rack of six issue covers with sleepy cats that wake up, plus tags for the last page, question box and games",
      signature: "panels that ink from grey to colour once heard; speech balloons for every line; the big review is a blank twelve-panel page the child inks until Mimi wakes up",
      fonts: ["Bangers", "Mali"],
      palette: ["#3d1630", "#ff6fa8", "#ffd23f", "#0f6f8a", "#b81f45", "#fff8ea"],
      motifs: ["comic panels", "halftone dots", "speech balloons", "sleeping cat", "Zzz"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Mimi the kitten sleeps on a cushion while a family gets ready for a garden wedding", line: "Everyone is busy. Mimi is sleeping!", lineVi: "Cả nhà đều bận. Mimi thì đang ngủ!", start: "Open the comic", focus: "60% 60%" },
    guide: { name: "Mimi", image: img("mimi-sleep"), awake: img("mimi-awake"), alt: "Mimi, a grey tabby kitten with a pink bow", hello: "Zzz… Ink all the panels and wake me up!", helloVi: "Khò khò… Tô hết các khung tranh để đánh thức mình nhé!" },
    lessons,
    final: {
      intro: "Finish the last page and wake Mimi.", introVi: "Hoàn thành trang cuối và đánh thức Mimi.",
      summary: [
        { lesson: "The wedding party", lessonVi: "Tiệc cưới", cue: "How many guests are there?", cueVi: "Có bao nhiêu khách?", reply: "There are four guests.", replyVi: "Có bốn vị khách.", key: "There’s one · There are two or more", keyVi: "một: There’s · nhiều: There are" },
        { lesson: "What are you doing?", lessonVi: "Bạn đang làm gì?", cue: "What are you doing?", cueVi: "Bạn đang làm gì?", reply: "I’m dancing.", replyVi: "Mình đang nhảy.", key: "am / is / are + verb-ing", keyVi: "am / is / are + động từ-ing" },
        { lesson: "Getting ready", lessonVi: "Chuẩn bị", cue: "What’s Mom doing?", cueVi: "Mẹ đang làm gì?", reply: "She’s making a cake.", replyVi: "Mẹ đang làm bánh.", key: "make → making", keyVi: "bỏ e rồi thêm ing" },
        { lesson: "Magic e: u", lessonVi: "Chữ e thần kỳ", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a flute.", replyVi: "Đó là cây sáo.", key: "June, flute, tube, cube", keyVi: "u đọc dài" },
        { lesson: "Bella’s email", lessonVi: "Email của Bella", cue: "Who is the email to?", cueVi: "Email gửi cho ai?", reply: "It’s to Hannah.", replyVi: "Gửi cho Hannah.", key: "Dear … Love, …", keyVi: "mở đầu và kết thư" },
        { lesson: "Party photos", lessonVi: "Ảnh bữa tiệc", cue: "What’s he doing?", cueVi: "Bạn ấy đang làm gì?", reply: "He’s drinking juice.", replyVi: "Bạn ấy đang uống nước ép.", key: "He’s … / They’re …", keyVi: "một người / nhiều người" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "ink",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} panels inked", boardVi: "Đã tô {n}/{total} khung tranh",
      got: "You inked a panel: {word}!", gotVi: "Đã tô một khung: {vi}!",
      all: "The comic is finished, and Mimi is awake!", allVi: "Truyện đã xong, Mimi tỉnh dậy rồi!",
      some: "Keep going: more panels to ink.", someVi: "Tiếp tục nào: còn khung chưa tô.",
      again: "Start a new page", againVi: "Vẽ trang mới",
      how: "Answer the question. A right answer inks the next panel.",
      finish: "Good morning, Mimi!", cheerAll: "Comic star!", cheerSome: "Nice drawing!",
    },
    questions: Q,
  };
  void cap;
})();
