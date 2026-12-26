/* Welcome Back Zine, Family and Friends 6, Starter "Welcome back!" (Student Book pages 4–7).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/zine.js.
   The Student Book was not available when this page was made, so this Starter is written for the page: the club
   comes back after the summer and goes over the grammar of Book 5 that Book 6 builds on (simple past, present
   perfect, past progressive, future forms). Check it against pages 4–7 and play the book's audio in class.
   Every picture under assets/img/ is a placeholder; ART-PROMPTS.md says what each one should show. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3f1943", accent1: "#ffab1a", accent2: "#178282", accent3: "#ff80aa", accent4: "#2c964f", paper: "#f7f2e6", ink: "#3f1943" };

  /* ---------- Lesson 1 · Welcome back! (page 4) ---------- */
  const story = {
    title: "Welcome back!", titleVi: "Chào mừng trở lại!", right: ["Libby", "Max", "Kate", "Ed"],
    panels: [
      { image: img("story-1"), alt: "Fin opens the club room door and the friends come in with their bags after the summer", lines: [
        ["Fin", "Welcome back, everyone! Did you have a good summer?", "Chào mừng các em trở lại! Mùa hè của các em vui chứ?"],
        ["Libby", "Yes, we did! It’s great to be back.", "Vâng, vui lắm ạ! Được quay lại thật tuyệt."]] },
      { image: img("story-2"), alt: "Libby shows a photo of a tent by a lake", lines: [
        ["Libby", "I went camping with my family. We slept in a tent by a lake.", "Mình đi cắm trại với gia đình. Cả nhà ngủ trong lều bên một cái hồ."],
        ["Fin", "Did you swim in the lake?", "Em có bơi ở hồ không?"],
        ["Libby", "Yes, I did. It was very cold!", "Có ạ. Nước lạnh lắm!"]] },
      { image: img("story-3"), alt: "Max holds a surfboard and Ed holds up a camera", lines: [
        ["Max", "I visited my grandparents by the sea. I learned to surf!", "Mình về thăm ông bà ở gần biển. Mình đã học lướt sóng!"],
        ["Ed", "We stayed at a hotel in the mountains. I took lots of photos.", "Nhà mình ở khách sạn trên núi. Mình đã chụp rất nhiều ảnh."]] },
      { image: img("story-4"), alt: "Kate shows a pile of books and a city map; Fin holds up a poster", lines: [
        ["Kate", "I didn’t go away. I read a lot of books and I went sightseeing in the city.", "Mình không đi xa. Mình đọc rất nhiều sách và đi tham quan thành phố."],
        ["Fin", "Wonderful! Now, I have a new project for the club …", "Tuyệt quá! Giờ thầy có một dự án mới cho câu lạc bộ …"]] },
    ],
  };

  const lessons = [
    {
      id: "1", title: "Welcome back!", titleVi: "Chào mừng trở lại!", sub: "What did the club do in the summer?", subVi: "Các bạn trong câu lạc bộ đã làm gì vào mùa hè?",
      stop: img("story-1"), page: 4, cols: 4,
      words: [
        w("went camping", "đã đi cắm trại", "went-camping", "I went camping with my family.", "Mình đã đi cắm trại với gia đình."),
        w("visited my grandparents", "đã thăm ông bà", "visited-grandparents", "I visited my grandparents by the sea.", "Mình đã về thăm ông bà ở gần biển."),
        w("learned to surf", "đã học lướt sóng", "learned-to-surf", "Max learned to surf.", "Max đã học lướt sóng."),
        w("went sightseeing", "đã đi tham quan", "went-sightseeing", "Kate went sightseeing in the city.", "Kate đã đi tham quan thành phố."),
        w("took photos", "đã chụp ảnh", "took-photos", "Ed took lots of photos.", "Ed đã chụp rất nhiều ảnh."),
        w("read books", "đã đọc sách", "read-books", "Kate read a lot of books.", "Kate đã đọc rất nhiều sách.", { say: "red books" }),
        w("stayed at a hotel", "đã ở khách sạn", "stayed-at-a-hotel", "We stayed at a hotel in the mountains.", "Nhà mình đã ở khách sạn trên núi."),
        w("had a barbecue", "đã ăn tiệc nướng", "had-a-barbecue", "We had a barbecue in the garden.", "Nhà mình đã ăn tiệc nướng ngoài vườn."),
      ],
      story,
      grammar: { title: "Talk about the summer", titleVi: "Kể về mùa hè", steps: [
        { step: "Step 1 · -ed · Thêm -ed", title: "Regular verbs take -ed", titleVi: "Động từ có quy tắc thêm -ed", formula: "I / he / we + verb + ed",
          arrows: [["visit", "visited", "Chuyện đã xong → thêm -ed."], ["stay", "stayed", "Kết thúc bằng y sau nguyên âm → giữ y, thêm -ed."],
            ["I learn to surf.", "I learned to surf.", "Mùa hè đã qua → dùng quá khứ."]],
          en: "Finished in the past: add -ed.", vi: "Việc đã xong trong quá khứ: thêm -ed.", image: img("visited-grandparents"),
          examples: [["I visited my grandparents.", "Mình đã thăm ông bà."], ["We stayed at a hotel.", "Nhà mình đã ở khách sạn."]] },
        { step: "Step 2 · Irregular · Bất quy tắc", title: "Some verbs change", titleVi: "Một số động từ đổi dạng", formula: "I / she / they + past form",
          arrows: [["go", "went", "go không thêm -ed → went."], ["take", "took", "take → took."], ["have", "had", "have → had."], ["read", "read", "Viết giống nhau, nhưng đọc là /red/."]],
          en: "Learn these past forms by heart.", vi: "Học thuộc các dạng quá khứ này.", image: img("went-camping"),
          examples: [["Libby went camping.", "Libby đã đi cắm trại."], ["Ed took lots of photos.", "Ed đã chụp rất nhiều ảnh."]] },
        { step: "Step 3 · Not · Phủ định", title: "Say what you didn’t do", titleVi: "Nói việc em đã không làm", formula: "I / he / we + didn’t + verb",
          arrows: [["I went away.", "I didn’t go away.", "Phủ định → didn’t + động từ nguyên mẫu."], ["didn’t went", "didn’t go", "Sau didn’t không dùng dạng quá khứ."],
            ["did not", "didn’t", "didn’t là cách nói ngắn của did not."]],
          en: "didn’t + the verb, with no -ed.", vi: "didn’t + động từ nguyên mẫu, không thêm -ed.", image: img("read-books"),
          examples: [["Kate didn’t go away.", "Kate đã không đi xa."], ["We didn’t have a barbecue.", "Nhà mình đã không ăn tiệc nướng."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Ask about the summer", titleVi: "Hỏi về mùa hè", formula: "Did + you + verb …? → Yes, I did. / No, I didn’t.\nWhat + did + you + do? → I + past form …",
          arrows: [["You swam in the lake.", "Did you swim in the lake?", "Câu hỏi → Did đứng đầu, động từ nguyên mẫu."], ["Did you swam?", "Did you swim?", "Đã có Did → động từ không đổi."],
            ["Yes, I swam.", "Yes, I did.", "Trả lời ngắn → Yes, I did. / No, I didn’t."]],
          en: "Did … ? Short answers use did.", vi: "Hỏi bằng Did … ? Trả lời ngắn dùng did.", image: img("story-2"),
          examples: [["Did you swim in the lake? Yes, I did.", "Em có bơi ở hồ không? Có ạ."], ["What did you do in the summer? I went camping.", "Mùa hè em đã làm gì? Em đi cắm trại."]] },
      ], slides: [
        { step: 1, pair: ["visit", "visited"], mark: "→", vi: "Thêm -ed để nói chuyện đã qua.", say: "visit. visited." },
        { step: 1, image: img("visited-grandparents"), top: "Last summer", build: [["[who:I]", "mình"], ["[key:visit|be:ed]", "đã thăm"], ["[plain:my grandparents]", "ông bà"], ["[plain:by the sea].", "ở gần biển"]], vi: "Mình đã về thăm ông bà ở gần biển." },
        { step: 1, image: img("stayed-at-a-hotel"), top: "-ed", line: "[who:We] [key:stay|be:ed] [plain:at a hotel].", vi: "Nhà mình đã ở khách sạn." },
        { step: 2, pair: ["go", "went"], mark: "→", vi: "go là động từ bất quy tắc: went.", say: "go. went." },
        { step: 2, image: img("went-camping"), top: "Change it", build: [["[who:Libby]", "Libby"], ["[key:went]", "đã đi"], ["[plain:camping].", "cắm trại"]], vi: "Libby đã đi cắm trại." },
        { step: 2, image: img("took-photos"), top: "take → took", line: "[who:Ed] [key:took] [plain:lots of photos].", vi: "Ed đã chụp rất nhiều ảnh." },
        { step: 2, bad: "I goed camping.", line: "[who:I] [key:went] [plain:camping].", vi: "go → went, không thêm -ed." },
        { step: 3, pair: ["didn’t", "did not"], vi: "didn’t là cách nói ngắn của did not.", say: "didn’t. did not." },
        { step: 3, image: img("read-books"), top: "Not", build: [["[who:Kate]", "Kate"], ["[be:didn’t]", "đã không"], ["[key:go]", "đi"], ["[plain:away].", "xa"]], vi: "Kate đã không đi xa." },
        { step: 3, bad: "She didn’t went away.", line: "[who:She] [be:didn’t] [key:go] [plain:away].", vi: "Sau didn’t → động từ nguyên mẫu." },
        { step: 4, image: img("story-2"), top: "Ask", build: [["[be:Did]", "có … không"], ["[who:you]", "em"], ["[key:swim]", "bơi"], ["[plain:in the lake]?", "ở hồ"]], vi: "Em có bơi ở hồ không?" },
        { step: 4, top: "Short answers", line: "[plain:Yes,] [who:I] [be:did].", line2: "[plain:No,] [who:I] [be:didn’t].", vi: "Có ạ. / Không ạ." },
        { step: 4, image: img("learned-to-surf"), ask: { q: "[ask:What] [be:did] [who:Max] [key:learn]?", a: "[who:He] [key:learned] [plain:to surf]." }, vi: "Max đã học gì?", aVi: "Bạn ấy đã học lướt sóng." },
        { step: 4, image: img("had-a-barbecue"), ask: { q: "[be:Did] [who:they] [key:have] [plain:a barbecue]?", a: "[plain:Yes,] [who:they] [be:did]." }, vi: "Họ có ăn tiệc nướng không?", aVi: "Có, họ có." },
      ] },
      oops: { wrong: "Did you went camping?", right: "Did you go camping?", tip: "After Did, the verb doesn’t change.", tipVi: "Sau Did, động từ giữ nguyên mẫu." },
    },

    /* ---------- Lesson 2 · Have you ever …? (page 5) ---------- */
    {
      id: "2", title: "Have you ever …?", titleVi: "Em đã bao giờ …?", sub: "What have the friends done? What have they never done?", subVi: "Các bạn đã từng làm gì? Chưa bao giờ làm gì?",
      stop: img("seen-a-whale"), page: 5, cols: 4,
      words: [
        w("been on a boat", "đã từng đi thuyền", "been-on-a-boat", "Have you ever been on a boat?", "Em đã bao giờ đi thuyền chưa?"),
        w("seen a whale", "đã từng thấy cá voi", "seen-a-whale", "I’ve seen a whale!", "Mình đã từng thấy cá voi!"),
        w("ridden a horse", "đã từng cưỡi ngựa", "ridden-a-horse", "Libby has ridden a horse.", "Libby đã từng cưỡi ngựa."),
        w("tried sushi", "đã từng ăn thử sushi", "tried-sushi", "I’ve never tried sushi.", "Mình chưa bao giờ ăn thử sushi."),
        w("flown in a plane", "đã từng đi máy bay", "flown-in-a-plane", "Ed has flown in a plane.", "Ed đã từng đi máy bay."),
        w("climbed a mountain", "đã từng leo núi", "climbed-a-mountain", "We’ve climbed a mountain.", "Chúng mình đã từng leo núi."),
        w("swum in the ocean", "đã từng bơi ở biển", "swum-in-the-ocean", "Have you ever swum in the ocean?", "Em đã bao giờ bơi ở biển chưa?"),
        w("won a prize", "đã từng đoạt giải", "won-a-prize", "Kate has won a prize for her drawing.", "Kate đã từng đoạt giải vẽ."),
      ],
      grammar: { title: "Talk about experiences", titleVi: "Nói về trải nghiệm", steps: [
        { step: "Step 1 · Ever · Bao giờ", title: "Ask Have you ever …?", titleVi: "Hỏi Have you ever …?", formula: "Have + you + ever + past participle? → Yes, I have. / No, I haven’t.",
          arrows: [["see", "seen", "Sau have → dùng quá khứ phân từ."], ["You have seen a whale.", "Have you ever seen a whale?", "Câu hỏi → Have lên đầu, thêm ever."],
            ["Yes, I saw.", "Yes, I have.", "Trả lời ngắn → Yes, I have. / No, I haven’t."]],
          en: "Ask about any time in your life.", vi: "Hỏi về bất cứ lúc nào trong đời.", image: img("seen-a-whale"),
          examples: [["Have you ever seen a whale? Yes, I have.", "Em đã bao giờ thấy cá voi chưa? Rồi ạ."], ["Have you ever tried sushi? No, I haven’t.", "Em đã bao giờ ăn sushi chưa? Chưa ạ."]] },
        { step: "Step 2 · I’ve · Mình đã", title: "Say what you have done", titleVi: "Nói việc em đã từng làm", formula: "I / We / They + ’ve + past participle",
          arrows: [["I have", "I’ve", "I’ve là cách nói ngắn của I have."], ["ride", "ridden", "ride → rode → ridden."], ["fly", "flown", "fly → flew → flown."]],
          en: "I’ve + past participle: it happened, some time.", vi: "I’ve + quá khứ phân từ: đã từng xảy ra.", image: img("climbed-a-mountain"),
          examples: [["I’ve swum in the ocean.", "Mình đã từng bơi ở biển."], ["We’ve climbed a mountain.", "Chúng mình đã từng leo núi."]] },
        { step: "Step 3 · Has · Bạn ấy đã", title: "He has, she has", titleVi: "He has, she has", formula: "He / She + has (’s) + past participle",
          arrows: [["Ed have flown.", "Ed has flown.", "Một người (he, she, tên) → has."], ["She has", "She’s", "She’s ở đây là She has."]],
          en: "One person: has.", vi: "Một người: dùng has.", image: img("flown-in-a-plane"),
          examples: [["Ed has flown in a plane.", "Ed đã từng đi máy bay."], ["Kate’s won a prize.", "Kate đã từng đoạt giải."]] },
        { step: "Step 4 · Never · Chưa bao giờ", title: "Say what you have never done", titleVi: "Nói việc em chưa bao giờ làm", formula: "I + ’ve + never + past participle",
          arrows: [["I haven’t ever tried sushi.", "I’ve never tried sushi.", "never = chưa bao giờ, đứng sau have."], ["I’ve never try", "I’ve never tried", "Sau never vẫn dùng quá khứ phân từ."]],
          en: "never goes after have.", vi: "never đứng sau have.", image: img("tried-sushi"),
          examples: [["I’ve never tried sushi.", "Mình chưa bao giờ ăn thử sushi."], ["Max has never ridden a horse.", "Max chưa bao giờ cưỡi ngựa."]] },
      ], slides: [
        { step: 1, pair: ["see", "seen"], mark: "→", vi: "Sau have dùng quá khứ phân từ.", say: "see. seen." },
        { step: 1, image: img("seen-a-whale"), top: "Ask", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "em"], ["[ask:ever]", "bao giờ"], ["[key:seen]", "thấy"], ["[plain:a whale]?", "cá voi"]], vi: "Em đã bao giờ thấy cá voi chưa?" },
        { step: 1, top: "Answer", line: "[plain:Yes,] [who:I] [be:have].", line2: "[plain:No,] [who:I] [be:haven’t].", vi: "Rồi ạ. / Chưa ạ." },
        { step: 2, pair: ["I’ve", "I have"], vi: "I’ve là cách nói ngắn của I have.", say: "I’ve. I have." },
        { step: 2, image: img("swum-in-the-ocean"), top: "I’ve …", build: [["[who:I|be:’ve]", "mình đã từng"], ["[key:swum]", "bơi"], ["[plain:in the ocean].", "ở biển"]], vi: "Mình đã từng bơi ở biển." },
        { step: 2, image: img("ridden-a-horse"), top: "ride → ridden", line: "[who:We|be:’ve] [key:ridden] [plain:a horse].", vi: "Chúng mình đã từng cưỡi ngựa." },
        { step: 3, image: img("flown-in-a-plane"), top: "One person", build: [["[who:Ed]", "Ed"], ["[be:has]", "đã từng"], ["[key:flown]", "bay"], ["[plain:in a plane].", "trên máy bay"]], vi: "Ed đã từng đi máy bay." },
        { step: 3, bad: "Kate have won a prize.", line: "[who:Kate] [be:has] [key:won] [plain:a prize].", vi: "Một người → has." },
        { step: 4, image: img("tried-sushi"), top: "Never", build: [["[who:I|be:’ve]", "mình"], ["[ask:never]", "chưa bao giờ"], ["[key:tried]", "ăn thử"], ["[plain:sushi].", "sushi"]], vi: "Mình chưa bao giờ ăn thử sushi." },
        { step: 4, bad: "I’ve never try sushi.", line: "[who:I|be:’ve] [ask:never] [key:tried] [plain:sushi].", vi: "Sau never → quá khứ phân từ." },
        { step: 1, image: img("been-on-a-boat"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:been] [plain:on a boat]?", a: "[plain:Yes,] [who:I] [be:have]." }, vi: "Em đã bao giờ đi thuyền chưa?", aVi: "Rồi ạ." },
        { step: 3, image: img("won-a-prize"), ask: { q: "[be:Has] [who:Kate] [ask:ever] [key:won] [plain:a prize]?", a: "[plain:Yes,] [who:she] [be:has]." }, vi: "Kate đã bao giờ đoạt giải chưa?", aVi: "Rồi, bạn ấy đã từng." },
      ] },
      oops: { wrong: "Have you ever see a whale?", right: "Have you ever seen a whale?", tip: "After have, use the past participle: seen.", tipVi: "Sau have, dùng quá khứ phân từ: seen." },
    },

    /* ---------- Lesson 3 · What happened? (page 6) ---------- */
    {
      id: "3", title: "What happened?", titleVi: "Chuyện gì đã xảy ra?", sub: "The funny and scary moments of the summer", subVi: "Những khoảnh khắc buồn cười và đáng sợ của mùa hè",
      stop: img("the-tent-fell-down"), page: 6, cols: 4,
      words: [
        w("it started to rain", "trời bắt đầu mưa", "started-to-rain", "We were walking when it started to rain.", "Cả nhà đang đi bộ thì trời bắt đầu mưa."),
        w("the tent fell down", "cái lều bị sập", "the-tent-fell-down", "We were sleeping when the tent fell down.", "Cả nhà đang ngủ thì cái lều bị sập."),
        w("we got lost", "chúng mình bị lạc", "we-got-lost", "We got lost in the forest.", "Chúng mình bị lạc trong rừng."),
        w("the bus broke down", "xe buýt bị hỏng", "the-bus-broke-down", "We were driving to the beach when the bus broke down.", "Cả nhà đang trên đường ra biển thì xe buýt bị hỏng."),
        w("a crab bit my toe", "con cua cắn ngón chân mình", "a-crab-bit-my-toe", "I was swimming when a crab bit my toe.", "Mình đang bơi thì một con cua cắn ngón chân mình."),
        w("I dropped my ice cream", "mình làm rơi kem", "dropped-ice-cream", "I was running when I dropped my ice cream.", "Mình đang chạy thì làm rơi cây kem."),
        w("the lights went out", "đèn bị tắt (mất điện)", "the-lights-went-out", "We were watching TV when the lights went out.", "Cả nhà đang xem TV thì mất điện."),
        w("I saw a shooting star", "mình thấy sao băng", "saw-a-shooting-star", "While we were looking at the sky, I saw a shooting star.", "Trong lúc cả nhà ngắm bầu trời, mình thấy một ngôi sao băng."),
      ],
      grammar: { title: "Telling a story in the past", titleVi: "Kể chuyện trong quá khứ", steps: [
        { step: "Step 1 · -ing · Đang", title: "Say what was happening", titleVi: "Nói việc đang diễn ra", formula: "I / he / she + was + verb + ing\nwe / you / they + were + verb + ing",
          arrows: [["I swim.", "I was swimming.", "Đang làm gì lúc đó → was + -ing."], ["We was sleeping.", "We were sleeping.", "we, you, they → were."], ["run", "running", "run → nhân đôi n rồi thêm -ing."]],
          en: "was / were + -ing: in the middle of it.", vi: "was / were + -ing: việc đang diễn ra lúc đó.", image: img("a-crab-bit-my-toe"),
          examples: [["I was swimming in the sea.", "Lúc đó mình đang bơi ở biển."], ["We were sleeping in the tent.", "Lúc đó cả nhà đang ngủ trong lều."]] },
        { step: "Step 2 · When · Thì", title: "Then something happened", titleVi: "Rồi có chuyện xảy ra", formula: "was / were + verb + ing + when + past form",
          arrows: [["I was swimming. A crab bit my toe.", "I was swimming when a crab bit my toe.", "Nối hai câu bằng when."], ["when a crab was biting", "when a crab bit", "Việc xảy ra bất ngờ, ngắn → quá khứ đơn."]],
          en: "The long action: -ing. The short one: past form.", vi: "Việc dài: -ing. Việc ngắn chen vào: quá khứ đơn.", images: [img("a-crab-bit-my-toe"), img("the-tent-fell-down")],
          examples: [["I was swimming when a crab bit my toe.", "Mình đang bơi thì một con cua cắn ngón chân mình."], ["We were sleeping when the tent fell down.", "Cả nhà đang ngủ thì cái lều bị sập."]] },
        { step: "Step 3 · While · Trong lúc", title: "While … , …", titleVi: "Trong lúc … , …", formula: "While + we + were + verb + ing, + past form",
          arrows: [["When we were walking", "While we were walking", "while đi với việc dài (-ing)."], ["it was starting to rain", "it started to rain", "Việc chen vào → quá khứ đơn."], ["While … rain", "While … , it …", "Câu bắt đầu bằng While → có dấu phẩy."]],
          en: "While goes with the long action.", vi: "While đi với việc đang diễn ra.", image: img("started-to-rain"),
          examples: [["While we were walking, it started to rain.", "Trong lúc cả nhà đang đi bộ thì trời bắt đầu mưa."], ["While we were looking at the sky, I saw a shooting star.", "Trong lúc cả nhà ngắm trời, mình thấy sao băng."]] },
        { step: "Step 4 · Ask · Hỏi", title: "What were you doing?", titleVi: "Lúc đó em đang làm gì?", formula: "What + were + you + doing + when …? → I + was + verb + ing",
          arrows: [["What did you do when …?", "What were you doing when …?", "Hỏi việc đang làm lúc đó → were … doing."], ["I watched TV.", "I was watching TV.", "Trả lời cũng dùng was + -ing."]],
          en: "Ask and answer with -ing.", vi: "Hỏi và trả lời đều dùng -ing.", image: img("the-lights-went-out"),
          examples: [["What were you doing when the lights went out? I was watching TV.", "Lúc mất điện em đang làm gì? Em đang xem TV."]] },
      ], slides: [
        { step: 1, pair: ["I swim.", "I was swimming."], mark: "→", vi: "Đang làm gì lúc đó → was + -ing.", say: "I swim. I was swimming." },
        { step: 1, image: img("a-crab-bit-my-toe"), top: "In the middle", build: [["[who:I]", "mình"], ["[be:was]", "lúc đó đang"], ["[key:swimming]", "bơi"], ["[plain:in the sea].", "ở biển"]], vi: "Lúc đó mình đang bơi ở biển." },
        { step: 1, bad: "We was sleeping.", line: "[who:We] [be:were] [key:sleeping].", vi: "we → were." },
        { step: 2, image: img("a-crab-bit-my-toe"), top: "Then …", build: [["[who:I] [be:was] [key:swimming]", "mình đang bơi"], ["[ask:when]", "thì"], ["[plain:a crab]", "một con cua"], ["[key:bit] [plain:my toe].", "cắn ngón chân mình"]], vi: "Mình đang bơi thì một con cua cắn ngón chân mình." },
        { step: 2, image: img("the-tent-fell-down"), top: "Long and short", line: "[who:We] [be:were] [key:sleeping] [ask:when] [plain:the tent] [key:fell] [plain:down].", vi: "Cả nhà đang ngủ thì cái lều bị sập." },
        { step: 2, image: img("the-bus-broke-down"), top: "On the road", line: "[who:We] [be:were] [key:driving] [ask:when] [plain:the bus] [key:broke] [plain:down].", vi: "Cả nhà đang đi thì xe buýt bị hỏng." },
        { step: 3, image: img("started-to-rain"), top: "While", build: [["[ask:While]", "trong lúc"], ["[who:we] [be:were] [key:walking],", "cả nhà đang đi bộ"], ["[plain:it]", "trời"], ["[key:started] [plain:to rain].", "bắt đầu mưa"]], vi: "Trong lúc cả nhà đang đi bộ thì trời bắt đầu mưa." },
        { step: 3, bad: "While we walked, it was starting to rain.", line: "[ask:While] [who:we] [be:were] [key:walking], [plain:it] [key:started] [plain:to rain].", vi: "While + việc dài (-ing)." },
        { step: 4, image: img("the-lights-went-out"), top: "Ask", build: [["[ask:What]", "gì"], ["[be:were] [who:you]", "em đã"], ["[key:doing]", "đang làm"], ["[ask:when] [plain:the lights went out]?", "khi mất điện"]], vi: "Lúc mất điện em đang làm gì?" },
        { step: 4, image: img("the-lights-went-out"), ask: { q: "[ask:What] [be:were] [who:you] [key:doing]?", a: "[who:I] [be:was] [key:watching] [plain:TV]." }, vi: "Lúc đó em đang làm gì?", aVi: "Em đang xem TV." },
        { step: 2, image: img("dropped-ice-cream"), ask: { q: "[ask:What] [key:happened]?", a: "[who:I] [be:was] [key:running] [ask:when] [who:I] [key:dropped] [plain:my ice cream]." }, vi: "Chuyện gì đã xảy ra?", aVi: "Mình đang chạy thì làm rơi kem." },
      ] },
      oops: { wrong: "I swam when a crab was biting my toe.", right: "I was swimming when a crab bit my toe.", tip: "The long action takes -ing; the short one takes the past form.", tipVi: "Việc dài dùng -ing; việc ngắn chen vào dùng quá khứ đơn." },
    },

    /* ---------- Lesson 4 · Our plans (page 7) ---------- */
    {
      id: "4", title: "Plans for the new year", titleVi: "Kế hoạch năm học mới", sub: "What is the club going to do this year?", subVi: "Năm nay câu lạc bộ định làm gì?",
      stop: img("paint-a-mural"), page: 7, cols: 4,
      words: [
        w("join a club", "tham gia câu lạc bộ", "join-a-club", "I’m going to join the art club.", "Mình định tham gia câu lạc bộ mỹ thuật."),
        w("enter a competition", "tham gia cuộc thi", "enter-a-competition", "We’re going to enter a competition.", "Chúng mình định tham gia một cuộc thi."),
        w("start a new hobby", "bắt đầu sở thích mới", "start-a-new-hobby", "Kate is going to start a new hobby.", "Kate định bắt đầu một sở thích mới."),
        w("learn the guitar", "học đàn ghi-ta", "learn-the-guitar", "Ed is going to learn the guitar.", "Ed định học đàn ghi-ta."),
        w("put on a show", "dựng một buổi diễn", "put-on-a-show", "The club will put on a show in June.", "Câu lạc bộ sẽ dựng một buổi diễn vào tháng Sáu."),
        w("go on a field trip", "đi tham quan thực tế", "go-on-a-field-trip", "We’re going on a field trip on Friday.", "Thứ Sáu này chúng mình đi tham quan thực tế."),
        w("raise money", "gây quỹ", "raise-money", "If we raise money, we’ll buy new paints.", "Nếu gây được quỹ, chúng mình sẽ mua màu vẽ mới."),
        w("paint a mural", "vẽ tranh tường", "paint-a-mural", "We’re going to paint a mural.", "Chúng mình sẽ vẽ một bức tranh tường."),
      ],
      grammar: { title: "Talking about the future", titleVi: "Nói về tương lai", steps: [
        { step: "Step 1 · Plan · Dự định", title: "going to for plans", titleVi: "going to cho dự định", formula: "I’m / He’s / We’re + going to + verb",
          arrows: [["I join the art club.", "I’m going to join the art club.", "Đã định trước → be going to."], ["She going to", "She’s going to", "Đừng quên am / is / are."],
            ["going to joining", "going to join", "Sau going to → động từ nguyên mẫu."]],
          en: "A plan you made before: going to.", vi: "Dự định đã có từ trước: going to.", image: img("join-a-club"),
          examples: [["I’m going to join the art club.", "Mình định tham gia câu lạc bộ mỹ thuật."], ["Ed is going to learn the guitar.", "Ed định học đàn ghi-ta."]] },
        { step: "Step 2 · Will · Sẽ", title: "will for guesses and offers", titleVi: "will để đoán và đề nghị", formula: "I think + it + will + verb\nI + ’ll + verb (an offer)",
          arrows: [["It is fun.", "I think it will be fun.", "Đoán về tương lai → will."], ["I will", "I’ll", "I’ll là cách nói ngắn của I will."], ["will not", "won’t", "won’t = will not."]],
          en: "A guess, or a quick offer: will.", vi: "Đoán, hoặc đề nghị giúp ngay lúc nói: will.", image: img("put-on-a-show"),
          examples: [["I think the show will be great.", "Mình nghĩ buổi diễn sẽ rất tuyệt."], ["That box is heavy. I’ll help you!", "Cái hộp nặng đấy. Để mình giúp!"]] },
        { step: "Step 3 · Arranged · Đã hẹn", title: "-ing for arrangements", titleVi: "-ing cho lịch đã hẹn", formula: "We’re / She’s + verb + ing + time",
          arrows: [["We go on a field trip.", "We’re going on a field trip on Friday.", "Lịch đã sắp xếp, có giờ, ngày → am / is / are + -ing."], ["on Friday", "on + day / at + time", "Thêm thời gian để biết là tương lai."]],
          en: "Arranged, with a day or a time: -ing.", vi: "Đã sắp xếp, có ngày giờ: dùng -ing.", image: img("go-on-a-field-trip"),
          examples: [["We’re going on a field trip on Friday.", "Thứ Sáu này chúng mình đi tham quan thực tế."], ["The club is meeting at four o’clock.", "Câu lạc bộ họp lúc bốn giờ."]] },
        { step: "Step 4 · If · Nếu", title: "If …, … will …", titleVi: "Nếu …, … sẽ …", formula: "If + we + verb, + we + ’ll + verb",
          arrows: [["If we will raise money", "If we raise money", "Sau If → hiện tại đơn, không dùng will."], ["we buy new paints", "we’ll buy new paints", "Kết quả → will."], ["If … money we’ll", "If … money, we’ll", "Câu bắt đầu bằng If → có dấu phẩy."]],
          en: "If + now form, then will.", vi: "If + hiện tại đơn, vế sau dùng will.", image: img("raise-money"),
          examples: [["If we raise money, we’ll buy new paints.", "Nếu gây được quỹ, chúng mình sẽ mua màu vẽ mới."], ["If it rains, we won’t paint outside.", "Nếu trời mưa, chúng mình sẽ không vẽ ngoài trời."]] },
      ], slides: [
        { step: 1, image: img("join-a-club"), top: "My plan", build: [["[who:I|be:’m]", "mình"], ["[key:going to]", "định"], ["[plain:join]", "tham gia"], ["[plain:the art club].", "câu lạc bộ mỹ thuật"]], vi: "Mình định tham gia câu lạc bộ mỹ thuật." },
        { step: 1, image: img("learn-the-guitar"), top: "His plan", line: "[who:Ed] [be:is] [key:going to] [plain:learn the guitar].", vi: "Ed định học đàn ghi-ta." },
        { step: 1, bad: "She going to start a new hobby.", line: "[who:She|be:’s] [key:going to] [plain:start a new hobby].", vi: "Đừng quên is: She’s going to." },
        { step: 2, pair: ["I’ll", "I will"], vi: "I’ll là cách nói ngắn của I will.", say: "I’ll. I will." },
        { step: 2, image: img("put-on-a-show"), top: "A guess", build: [["[who:I] [be:think]", "mình nghĩ"], ["[plain:the show]", "buổi diễn"], ["[key:will]", "sẽ"], ["[plain:be great].", "rất tuyệt"]], vi: "Mình nghĩ buổi diễn sẽ rất tuyệt." },
        { step: 2, top: "An offer", line: "[plain:That box is heavy.] [who:I|key:’ll] [plain:help you]!", vi: "Cái hộp nặng đấy. Để mình giúp!" },
        { step: 3, image: img("go-on-a-field-trip"), top: "On the calendar", build: [["[who:We|be:’re]", "chúng mình"], ["[key:going]", "sẽ đi"], ["[plain:on a field trip]", "tham quan thực tế"], ["[ask:on Friday].", "vào thứ Sáu"]], vi: "Thứ Sáu này chúng mình đi tham quan thực tế." },
        { step: 3, top: "Meeting", line: "[who:The club] [be:is] [key:meeting] [ask:at four o’clock].", vi: "Câu lạc bộ họp lúc bốn giờ." },
        { step: 4, image: img("raise-money"), top: "If …", build: [["[ask:If]", "nếu"], ["[who:we] [key:raise] [plain:money],", "chúng mình gây được quỹ"], ["[who:we|be:’ll]", "chúng mình sẽ"], ["[key:buy] [plain:new paints].", "mua màu vẽ mới"]], vi: "Nếu gây được quỹ, chúng mình sẽ mua màu vẽ mới." },
        { step: 4, bad: "If we will raise money, we’ll buy paints.", line: "[ask:If] [who:we] [key:raise] [plain:money], [who:we|be:’ll] [key:buy] [plain:paints].", vi: "Sau If không dùng will." },
        { step: 1, image: img("paint-a-mural"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:do]?", a: "[who:We|be:’re] [key:going to] [plain:paint a mural]." }, vi: "Các em định làm gì?", aVi: "Chúng em định vẽ một bức tranh tường." },
        { step: 4, image: img("enter-a-competition"), ask: { q: "[ask:What] [be:will] [who:you] [key:do] [ask:if] [who:you] [key:win]?", a: "[ask:If] [who:we] [key:win], [who:we|be:’ll] [key:have] [plain:a party]!" }, vi: "Nếu thắng, các em sẽ làm gì?", aVi: "Nếu thắng, chúng em sẽ mở tiệc!" },
      ] },
      oops: { wrong: "If it will rain, we won’t paint outside.", right: "If it rains, we won’t paint outside.", tip: "After If, use the present: rains.", tipVi: "Sau If, dùng thì hiện tại: rains." },
    },
  ];

  /* ---------- questions ---------- */
  const QUESTIONS = [];
  let n = 0;
  const id = (l) => `l${l}-${String(++n).padStart(2, "0")}`;
  const q = (l, prompt, answer, others, x = {}) => QUESTIONS.push({ id: id(l), lesson: l, mode: "mc", prompt, answer, options: [answer, ...others], ...x });
  const tf = (l, prompt, answer, x = {}) => QUESTIONS.push({ id: id(l), lesson: l, mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False", ...x });
  const blank = (l, prompt, answer, accept, x = {}) => QUESTIONS.push({ id: id(l), lesson: l, mode: "blank", prompt, answer, accept: [answer, ...accept], ...x });
  const scramble = (l, answer, x = {}) => QUESTIONS.push({ id: id(l), lesson: l, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...x });
  const P = (k) => story.panels[k].lines.map(([who, en]) => `${who}: ${en}`).join(" ");

  q("1", "Where did Libby sleep?", "In a tent by a lake", ["At a hotel", "At her grandparents’ house"], { passage: P(1), hint: "Read what Libby says first." });
  q("1", "Who learned to surf?", "Max", ["Ed", "Kate"], { passage: P(2), hint: "Who visited the sea?" });
  q("1", "Where did Ed stay?", "At a hotel in the mountains", ["In a tent", "By the sea"], { passage: P(2) });
  tf("1", "Kate went away in the summer.", false, { passage: P(3), hint: "Kate says, “I didn’t go away.”" });
  tf("1", "The water in the lake was cold.", true, { passage: P(1), hint: "“It was very cold!”" });
  q("1", "Ed ___ lots of photos.", "took", ["taked", "take"], { image: img("took-photos"), hint: "take → took" });
  q("1", "We ___ at a hotel last summer.", "stayed", ["stay", "staied"], { image: img("stayed-at-a-hotel"), hint: "stay + ed" });
  q("1", "Libby ___ camping with her family.", "went", ["goed", "go"], { image: img("went-camping") });
  q("1", "Did you swim in the lake? Yes, I ___.", "did", ["swam", "do"], { hint: "Short answer: Yes, I did." });
  q("1", "Kate didn’t ___ away.", "go", ["went", "goes"], { hint: "After didn’t, use the verb with no change." });
  q("1", "What did you do in the summer?", "I visited my grandparents.", ["I visit my grandparents.", "I visiting my grandparents."]);
  blank("1", "We ___ a barbecue in the garden. (have)", "had", [], { image: img("had-a-barbecue"), hint: "have → had" });
  blank("1", "Max ___ to surf. (learn)", "learned", ["learnt"], { image: img("learned-to-surf"), hint: "learn + ed" });
  blank("1", "___ you go sightseeing? Yes, I did.", "Did", [], { hint: "The question starts with Did." });
  scramble("1", "I went camping with my family.", { hint: "Start with I." });
  scramble("1", "Did you have a good summer?", { hint: "Start with Did." });

  q("2", "Have you ever ___ a whale?", "seen", ["saw", "see"], { image: img("seen-a-whale"), hint: "see → saw → seen" });
  q("2", "Ed ___ flown in a plane.", "has", ["have", "is"], { image: img("flown-in-a-plane"), hint: "One person: has." });
  q("2", "I’ve never ___ sushi.", "tried", ["try", "trying"], { image: img("tried-sushi") });
  q("2", "Have you ever ridden a horse? No, I ___.", "haven’t", ["didn’t", "don’t"], { image: img("ridden-a-horse"), hint: "Have …? → No, I haven’t." });
  q("2", "We’ve ___ a mountain.", "climbed", ["climb", "climbing"], { image: img("climbed-a-mountain") });
  q("2", "Which one is right?", "Kate has won a prize.", ["Kate have won a prize.", "Kate has win a prize."], { image: img("won-a-prize") });
  q("2", "Have you ever ___ in the ocean?", "swum", ["swim", "swimming"], { image: img("swum-in-the-ocean"), hint: "swim → swam → swum" });
  q("2", "Has Max ever been on a boat? Yes, he ___.", "has", ["have", "is"], { image: img("been-on-a-boat") });
  tf("2", "“I’ve” is short for “I have”.", true);
  tf("2", "“I’ve never seen a whale” means I saw a whale.", false, { hint: "never = chưa bao giờ." });
  tf("2", "We say “She has flown in a plane.”", true);
  blank("2", "Have you ___ been on a boat?", "ever", [], { image: img("been-on-a-boat"), hint: "Have you … been …?" });
  blank("2", "Libby has ___ a horse. (ride)", "ridden", [], { image: img("ridden-a-horse"), hint: "ride → rode → ridden" });
  blank("2", "I’ve ___ flown in a plane. It’s my first time today!", "never", [], { hint: "First time today, so not before." });
  scramble("2", "Have you ever tried sushi?", { hint: "Start with Have." });
  scramble("2", "She has never ridden a horse.", { hint: "Start with She." });

  q("3", "I ___ swimming when a crab bit my toe.", "was", ["were", "am"], { image: img("a-crab-bit-my-toe") });
  q("3", "We were sleeping when the tent ___ down.", "fell", ["was falling", "falls"], { image: img("the-tent-fell-down"), hint: "The short action: past form." });
  q("3", "They ___ walking when it started to rain.", "were", ["was", "are"], { image: img("started-to-rain") });
  q("3", "___ we were watching TV, the lights went out.", "While", ["Then", "If"], { image: img("the-lights-went-out") });
  q("3", "What were you doing when the bus broke down?", "I was reading a book.", ["I read a book yesterday.", "I am reading a book."], { image: img("the-bus-broke-down") });
  q("3", "I was running when I ___ my ice cream.", "dropped", ["was dropping", "drop"], { image: img("dropped-ice-cream") });
  q("3", "Which one is right?", "We were driving when the bus broke down.", ["We was driving when the bus broke down.", "We were drive when the bus broke down."], { image: img("the-bus-broke-down") });
  q("3", "While we were looking at the sky, I ___ a shooting star.", "saw", ["was seeing", "see"], { image: img("saw-a-shooting-star") });
  tf("3", "“I was swimming” means I was in the middle of swimming.", true);
  tf("3", "We say “We was sleeping.”", false, { hint: "we → were" });
  tf("3", "In “I was swimming when a crab bit my toe”, the crab bit first, and then I started swimming.", false, { hint: "I was already swimming." });
  blank("3", "She was ___ when it started to rain. (walk)", "walking", [], { image: img("started-to-rain"), hint: "was + verb + ing" });
  blank("3", "We were in the forest when we ___ lost. (get)", "got", [], { image: img("we-got-lost"), hint: "get → got" });
  blank("3", "What ___ you doing when the lights went out?", "were", [], { image: img("the-lights-went-out") });
  scramble("3", "I was swimming when a crab bit my toe.", { hint: "Start with I was." });
  scramble("3", "What were you doing when it started to rain?", { hint: "Start with What." });

  q("4", "I’m going to ___ the art club.", "join", ["joining", "joined"], { image: img("join-a-club"), hint: "going to + verb" });
  q("4", "Ed ___ going to learn the guitar.", "is", ["are", "am"], { image: img("learn-the-guitar") });
  q("4", "That box is heavy. I ___ help you!", "’ll", ["’m", "did"], { hint: "A quick offer: I’ll." });
  q("4", "We’re ___ on a field trip on Friday.", "going", ["go", "went"], { image: img("go-on-a-field-trip"), hint: "are + verb + ing" });
  q("4", "If we raise money, we ___ buy new paints.", "will", ["did", "are"], { image: img("raise-money") });
  q("4", "If it ___, we won’t paint outside.", "rains", ["will rain", "rained"], { hint: "After If, use the present." });
  q("4", "Which one is a plan?", "We’re going to paint a mural.", ["We painted a mural.", "We were painting a mural."], { image: img("paint-a-mural") });
  q("4", "I think the show ___ be great.", "will", ["is", "does"], { image: img("put-on-a-show") });
  tf("4", "“I’ll” is short for “I will”.", true);
  tf("4", "We say “If we will win, we’ll have a party.”", false, { hint: "No will after If." });
  tf("4", "“The club is meeting at four o’clock” can talk about the future.", true, { hint: "A time makes it an arrangement." });
  blank("4", "Kate is going to ___ a new hobby.", "start", [], { image: img("start-a-new-hobby"), hint: "going to + verb" });
  blank("4", "If we win, we ___ have a party.", "will", ["’ll", "'ll"], { image: img("enter-a-competition") });
  blank("4", "We ___ going to enter a competition.", "are", ["’re", "'re"], { image: img("enter-a-competition") });
  scramble("4", "We’re going to paint a mural.", { hint: "Start with We’re." });
  scramble("4", "If we raise money, we’ll buy new paints.", { hint: "Start with If." });

  /* the back-cover stickers of the big review: [lesson, word index] */
  const L = (id) => lessons.find((x) => x.id === id);
  const collectWords = [["1", 0], ["1", 2], ["1", 4], ["2", 1], ["2", 4], ["2", 7], ["3", 1], ["3", 4], ["3", 7], ["4", 0], ["4", 5], ["4", 7]];

  window.PEA_UNIT = {
    meta: { id: "ff6-starter-welcome-zine", title: "Welcome Back Zine", titleWords: ["Welcome Back", "Zine"], course: "Family and Friends 6 · Starter", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "the club’s home-made Welcome Back zine, printed on a school photocopier in two riso inks: every lesson is one spread the friends cut, paste and doodle about their summer and their plans",
      navigation: "a stapled row of tiny zine pages under the cover (page 1 to page 4, then the back cover, the quiz pages and the fun pages), the page you are on folded open",
      signature: "words as two-ink riso cut-outs that get a marker circle once heard; grammar as a numbered how-to comic strip with doodled arrows; a back cover that fills with stickers as the child answers; grammar slides fed out of a photocopier one copy at a time",
      fonts: ["Sedgwick Ave Display", "Be Vietnam Pro", "Shantell Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["riso halftone dots", "staples", "cut-out paper", "marker doodles", "photocopier", "registration marks"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "The club friends sit round a table covered in photos, scissors and glue, making a zine called Welcome Back",
      line: "Make the club’s Welcome Back zine: tell your summer story and plan the new year.", lineVi: "Cùng làm tạp chí Chào mừng trở lại của câu lạc bộ: kể chuyện mùa hè và lên kế hoạch năm học mới.", start: "Open the zine", focus: "50% 45%" },
    lessons,
    final: {
      intro: "The back cover has twelve sticker spaces. Answer a question to stick each sticker on.",
      introVi: "Bìa sau có mười hai ô dán. Trả lời đúng để dán từng hình.",
      summary: [
        { lesson: "Welcome back!", lessonVi: "Chào mừng trở lại!", cue: "What did you do in the summer?", cueVi: "Mùa hè em đã làm gì?", reply: "I went camping. I didn’t go to the beach.", replyVi: "Em đi cắm trại. Em không đi biển.", key: "verb + ed · went, took, had · didn’t + verb · Did …?", keyVi: "động từ + ed · went, took, had · didn’t + động từ · Did …?" },
        { lesson: "Have you ever …?", lessonVi: "Em đã bao giờ …?", cue: "Have you ever seen a whale?", cueVi: "Em đã bao giờ thấy cá voi chưa?", reply: "No, I haven’t. I’ve never seen a whale.", replyVi: "Chưa ạ. Em chưa bao giờ thấy cá voi.", key: "have / has + past participle · ever · never", keyVi: "have / has + quá khứ phân từ · ever · never" },
        { lesson: "What happened?", lessonVi: "Chuyện gì đã xảy ra?", cue: "What were you doing when the lights went out?", cueVi: "Lúc mất điện em đang làm gì?", reply: "I was watching TV when the lights went out.", replyVi: "Em đang xem TV thì mất điện.", key: "was / were + verb + ing · when · while", keyVi: "was / were + động từ-ing · when · while" },
        { lesson: "Plans for the new year", lessonVi: "Kế hoạch năm học mới", cue: "What are you going to do this year?", cueVi: "Năm nay em định làm gì?", reply: "I’m going to join the art club. If we raise money, we’ll paint a mural.", replyVi: "Em định tham gia câu lạc bộ mỹ thuật. Nếu gây được quỹ, chúng em sẽ vẽ tranh tường.", key: "going to · will · -ing + time · If …, … will", keyVi: "going to · will · -ing + thời gian · If …, … will" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("cover-big"),
    },
    collect: {
      lock: "stickers",
      items: collectWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} stickers on the back cover", boardVi: "Đã dán {n}/{total} hình lên bìa sau",
      got: "Stuck on! “{word}” is on the back cover.", gotVi: "Đã dán xong: {vi}!",
      all: "The zine is finished! Time to print copies for the whole school.", allVi: "Tạp chí đã xong! Đến lúc in cho cả trường rồi.",
      some: "Keep going: more stickers to stick.", someVi: "Cố lên: còn vài hình nữa.",
      again: "Make a new back cover", againVi: "Làm bìa sau mới",
      how: "Answer the question. A right answer sticks the next sticker on.",
      finish: "Print the zine!", cheerAll: "Hot off the press!", cheerSome: "Nice work, editor!",
    },
    questions: QUESTIONS,
  };
})();
