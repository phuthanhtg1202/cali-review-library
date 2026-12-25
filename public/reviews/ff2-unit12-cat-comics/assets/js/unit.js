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

  const L = (id) => lessons.find((x) => x.id === id);
  /* twelve comic panels to ink in, two from each lesson */
  const collectIds = [["1", 3], ["1", 4], ["2", 3], ["2", 0], ["3", 0], ["3", 3], ["4", 1], ["4", 3], ["5", 0], ["5", 2], ["6", 0], ["6", 5]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a wedding", options: ["a wedding", "a band", "a cake"], image: "assets/img/wedding.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Who is in the white dress?", answer: "the bride", options: ["the bride", "the band", "the guests"], image: "assets/img/bride.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Who plays music?", answer: "the band", options: ["the band", "the cake", "the guests"], image: "assets/img/band.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "an invitation", options: ["an invitation", "a flute", "a photo"], image: "assets/img/invitation.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "There ___ four guests.", answer: "are", options: ["are", "is", "am"], image: "assets/img/guests.webp", hint: "Four is more than one." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "There ___ a cake on the table.", answer: "is", options: ["is", "are", "am"], image: "assets/img/cake.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "This is ___ invitation.", answer: "an", options: ["an", "a", "two"], image: "assets/img/invitation.webp", hint: "invitation starts with i." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: This is a cake.", answer: "True", image: "assets/img/cake.webp" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: This is a band.", answer: "False", image: "assets/img/guests.webp" },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: There are two cakes.", answer: "False", image: "assets/img/cake.webp", hint: "Count the cakes." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "The bride is wearing a ___ dress.", passage: "Rosy: Look at the bride! She’s wearing a white dress. Billy: The band is playing music!", answer: "white", options: ["white", "red", "blue"], hint: "Read what Rosy says." },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "She’s wearing a white dress. She’s the ___. (cô dâu)", answer: "bride", image: "assets/img/bride.webp", accept: ["bride"] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "The ___ is playing music. (ban nhạc)", answer: "band", image: "assets/img/band.webp", accept: ["band"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "There are four guests.", words: ["There", "are", "four", "guests."], image: "assets/img/guests.webp" },
    { id: "l1-15", lesson: "1", mode: "mc", prompt: "Is Mimi eating the cake?", passage: "Billy: Oh no! Mimi is eating the cake! Rosy: No, she isn’t. Look! Mom: Mimi! You’re sleeping!", answer: "No, she’s sleeping.", options: ["No, she’s sleeping.", "Yes, she is.", "No, she’s dancing."], hint: "Read what Mom says." },
    { id: "l1-16", lesson: "1", mode: "mc", prompt: "What’s Mom doing?", passage: "Billy: What’s Mom doing? Rosy: She’s making a cake. Billy: And Mimi? Rosy: Shh! She’s sleeping.", answer: "She’s making a cake.", options: ["She’s making a cake.", "She’s sleeping.", "She’s dancing."], hint: "Read what Rosy says first." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What’s she doing?", answer: "She’s dancing.", options: ["She’s dancing.", "She’s eating.", "She’s sleeping."], image: "assets/img/dancing.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "What’s he doing?", answer: "He’s eating.", options: ["He’s eating.", "He’s talking.", "He’s playing."], image: "assets/img/eating.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What are they doing?", answer: "They’re talking.", options: ["They’re talking.", "They’re sleeping.", "He’s talking."], image: "assets/img/talking.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Look at Mimi. She’s ___.", answer: "sleeping", options: ["sleeping", "watching", "dancing"], image: "assets/img/sleeping.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "What are you doing? ___ dancing.", answer: "I’m", options: ["I’m", "He’s", "They’re"], image: "assets/img/dancing.webp", hint: "You answer about yourself." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "What ___ they doing?", answer: "are", options: ["are", "is", "am"], image: "assets/img/talking.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "What ___ he doing?", answer: "is", options: ["is", "are", "am"], image: "assets/img/eating.webp", hint: "he goes with is." },
    { id: "l2-08", lesson: "2", mode: "tf", prompt: "True or False: They’re watching.", answer: "True", image: "assets/img/watching.webp" },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: The band is sleeping.", answer: "False", image: "assets/img/playing.webp" },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: He’s eating.", answer: "True", image: "assets/img/eating.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Write the word: We’re ___ the wedding. (watch)", answer: "watching", accept: ["watching"], image: "assets/img/watching.webp", hint: "watch + ing" },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "Write the word: You’re ___! (sleep)", answer: "sleeping", accept: ["sleeping"], image: "assets/img/sleeping.webp", hint: "sleep + ing" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "What are you doing?", words: ["What", "are", "you", "doing?"], image: "assets/img/dancing.webp" },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "He’s eating the cake.", words: ["He’s", "eating", "the", "cake."], image: "assets/img/eating.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s Mom doing?", answer: "She’s making a cake.", options: ["She’s making a cake.", "She’s washing the car.", "She’s brushing her hair."], image: "assets/img/make-cake.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s Dad doing?", answer: "He’s washing the car.", options: ["He’s washing the car.", "He’s taking photos.", "He’s making a cake."], image: "assets/img/wash-car.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s she doing?", answer: "She’s brushing her hair.", options: ["She’s brushing her hair.", "She’s choosing a dress.", "She’s making a cake."], image: "assets/img/brush-hair.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Rosy is ___ a dress.", answer: "choosing", options: ["choosing", "washing", "brushing"], image: "assets/img/choose-dress.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "She’s ___ photos.", answer: "taking", options: ["taking", "making", "talking"], image: "assets/img/take-photos.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "make + ing = ?", answer: "making", options: ["making", "makeing", "makking"], image: "assets/img/make-cake.webp", hint: "Take away the e." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "take + ing = ?", answer: "taking", options: ["taking", "takeing", "taking e"], image: "assets/img/take-photos.webp", hint: "Take away the e." },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: Dad is washing the car.", answer: "True", image: "assets/img/wash-car.webp" },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: Mom is making a cake.", answer: "True", image: "assets/img/make-cake.webp" },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: Rosy is choosing a dress.", answer: "True", image: "assets/img/choose-dress.webp" },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "Write the word: Dad is ___ the car. (wash)", answer: "washing", accept: ["washing"], image: "assets/img/wash-car.webp", hint: "wash + ing" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "Write the word: Mom is ___ a cake. (make)", answer: "making", accept: ["making"], image: "assets/img/make-cake.webp", hint: "make loses the e." },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I’m brushing my hair.", words: ["I’m", "brushing", "my", "hair."], image: "assets/img/brush-hair.webp" },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "She’s taking photos.", words: ["She’s", "taking", "photos."], image: "assets/img/take-photos.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "a flute", options: ["a flute", "a tube", "a cube"], image: "assets/img/flute.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "a tube", options: ["a tube", "a tub", "a cube"], image: "assets/img/tube.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "a cube", options: ["a cube", "a cub", "a tube"], image: "assets/img/cube.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which month is it?", answer: "June", options: ["June", "July", "tube"], image: "assets/img/june.webp", hint: "It has a magic e." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "cub + e = ?", answer: "cube", options: ["cube", "cub", "cute"], image: "assets/img/cube.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "tub + e = ?", answer: "tube", options: ["tube", "tub", "tune"], image: "assets/img/tube.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word has a long u?", answer: "flute", options: ["flute", "cub", "tub"], image: "assets/img/flute.webp", hint: "Look for the e at the end." },
    { id: "l4-08", lesson: "4", mode: "tf", prompt: "True or False: This is a tube.", answer: "True", image: "assets/img/tube.webp" },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: This is a flute.", answer: "False", image: "assets/img/cube.webp" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: These are two cubes.", answer: "True", image: "assets/img/cube.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Write the word: She’s playing the ___.", answer: "flute", accept: ["flute"], image: "assets/img/flute.webp", hint: "f, l, u, t, e" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "May, ___, July", answer: "June", image: "assets/img/june.webp", accept: ["June"] },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "Write the word: c, u, b, e spells ___.", answer: "cube", accept: ["cube"], image: "assets/img/cube.webp" },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "This is a flute.", words: ["This", "is", "a", "flute."], image: "assets/img/flute.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who is the email to?", passage: "Dear Hannah, It’s our wedding day! Mom is making a cake. Love, Bella", answer: "Hannah", options: ["Hannah", "Bella", "Mom"], hint: "Look after Dear." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Who wrote the email?", passage: "Dear Hannah, It’s our wedding day! Mom is making a cake. Love, Bella", answer: "Bella", options: ["Bella", "Hannah", "Dad"], hint: "Look after Love." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What’s Dad doing?", passage: "Mom is making a cake. Dad is washing the car.", answer: "He’s washing the car.", options: ["He’s washing the car.", "He’s making a cake.", "He’s choosing a dress."] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who is choosing a dress?", passage: "My sister is choosing a dress.", answer: "Bella’s sister", options: ["Bella’s sister", "Bella’s mom", "Hannah"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What color is the cake?", passage: "Look at the cake! It’s pink and white.", answer: "pink and white", options: ["pink and white", "blue and white", "pink and green"], hint: "Read the second sentence." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What time does the band play?", passage: "The band plays at six o’clock.", answer: "at six o’clock", options: ["at six o’clock", "at three o’clock", "at nine o’clock"], hint: "Read the last words." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "Look at the start of the email: “___ Hannah,”", answer: "Dear", options: ["Dear", "Love", "Goodbye"], image: "assets/img/email.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Look at the end of the email: “___, Bella”", answer: "Love", options: ["Love", "Dear", "Hello"], image: "assets/img/email.webp" },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: Mom is making a cake.", passage: "It’s our wedding day! Mom is making a cake. Dad is washing the car.", answer: "True", hint: "Find the word Mom." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Who is making the cake?", passage: "Mom is making a cake. Dad is washing the car. My sister is choosing a dress. Look at the cake! It’s pink and white.", answer: "Mom", options: ["Mom", "Dad", "Bella’s sister"], hint: "Find the word making." },
    { id: "l5-11", lesson: "5", mode: "tf", prompt: "True or False: The band plays at five o’clock.", passage: "The band plays at six o’clock.", answer: "False", hint: "Read the time." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "We start an email with this word: ___ Hannah,", answer: "Dear", image: "assets/img/email.webp", accept: ["Dear"] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It’s our wedding day!", words: ["It’s", "our", "wedding", "day!"], image: "assets/img/wedding.webp" },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The band plays at six o’clock.", words: ["The", "band", "plays", "at", "six", "o’clock."], image: "assets/img/six-oclock.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s he doing?", answer: "He’s drinking juice.", options: ["He’s drinking juice.", "He’s eating a cake.", "He’s sleeping."], image: "assets/img/ben-juice.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s he doing?", answer: "He’s eating a cake.", options: ["He’s eating a cake.", "He’s drinking juice.", "He’s dancing."], image: "assets/img/ben-cake.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s she doing?", answer: "She’s taking photos.", options: ["She’s taking photos.", "She’s dancing.", "She’s talking."], image: "assets/img/grace-photo.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What are they doing?", answer: "They’re dancing.", options: ["They’re dancing.", "They’re talking.", "She’s dancing."], image: "assets/img/twins-dance.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What are the twins doing?", answer: "They’re talking.", options: ["They’re talking.", "They’re singing.", "They’re running."], image: "assets/img/twins-talk.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Grandpa is ___.", answer: "clapping", options: ["clapping", "drinking", "washing"], image: "assets/img/grandpa-clap.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "They ___ dancing.", answer: "are", options: ["are", "is", "am"], image: "assets/img/twins-dance.webp" },
    { id: "l6-08", lesson: "6", mode: "tf", prompt: "True or False: Grandpa is sleeping.", answer: "True", image: "assets/img/grandpa-sleep.webp" },
    { id: "l6-09", lesson: "6", mode: "tf", prompt: "True or False: The girl is dancing.", answer: "True", image: "assets/img/grace-dance.webp" },
    { id: "l6-10", lesson: "6", mode: "tf", prompt: "True or False: The girls are eating.", answer: "False", image: "assets/img/twins-talk.webp" },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "Write the word: Ben is ___ juice. (drink)", answer: "drinking", accept: ["drinking"], image: "assets/img/ben-juice.webp", hint: "drink + ing" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Write the word: Grandpa is ___. (sleep)", answer: "sleeping", accept: ["sleeping"], image: "assets/img/grandpa-sleep.webp", hint: "sleep + ing" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What’s he doing?", words: ["What’s", "he", "doing?"], image: "assets/img/grandpa-clap.webp" },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "They’re dancing.", words: ["They’re", "dancing."], image: "assets/img/twins-dance.webp" },
  ];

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
    questions: QUESTIONS,
  };
  void cap;
})();
