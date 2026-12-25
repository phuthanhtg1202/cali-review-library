/* The Fossil Dig: Family and Friends 4, Unit 3 “The dinosaur museum” (Student Book pages 23–29).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/dig.js.
   Words, grammar points and topics follow the book's six lessons. The story, song, chant, reading, listening and
   writing texts were written for this review: they are not the book's own texts.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one fossil card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#1f5138", accent1: "#eba35c", accent2: "#7d298e", accent3: "#ee7a63", accent4: "#822b48", paper: "#f5eee0", ink: "#1c232b", good: "#2e7d4f" };

  const OURS = "A text written for this review. The book has its own.";
  const OURS_VI = "Bài do giáo viên soạn để ôn tập, không phải bài trong sách.";

  const story = {
    title: "The roaring dinosaur", titleVi: "Con khủng long biết gầm", right: ["Aunt"], source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "Max, Amy and Holly come home and talk to their aunt in the kitchen", lines: [
        ["Aunt", "Hi, kids! Where did you go today?", "Chào các cháu! Hôm nay các cháu đi đâu thế?"],
        ["Max", "We didn’t go to school. We went to the dinosaur museum!", "Tụi cháu không đi học. Tụi cháu đến bảo tàng khủng long!"]] },
      { image: img("story-2"), alt: "The children look up at a huge dinosaur skeleton in a museum hall", lines: [
        ["Holly", "We saw a huge skeleton.", "Tụi cháu thấy một bộ xương khổng lồ."],
        ["Max", "And we learned how dinosaurs lived.", "Và tụi cháu học được khủng long đã sống thế nào."]] },
      { image: img("story-3"), alt: "Amy holds a small dinosaur model in the museum shop", lines: [
        ["Amy", "Look! I bought this dinosaur model in the shop.", "Cô xem! Cháu mua mô hình khủng long này ở cửa hàng."],
        ["Holly", "I didn’t buy a model. I bought a postcard.", "Cháu không mua mô hình. Cháu mua một tấm bưu thiếp."]] },
      { image: img("story-4"), alt: "A big green dinosaur opens its mouth and the children scream", lines: [
        ["Max", "Then something scary happened. A dinosaur roared!", "Rồi có chuyện đáng sợ xảy ra. Một con khủng long gầm lên!"],
        ["Holly", "We all screamed!", "Tụi cháu đều hét lên!"]] },
      { image: img("story-5"), alt: "A museum worker shows the children the open back of the robot dinosaur", lines: [
        ["Max", "I thought it was alive!", "Cháu tưởng nó còn sống!"],
        ["Amy", "But it wasn’t alive. It was a robot!", "Nhưng nó không sống đâu. Nó là rô-bốt!"]] },
      { image: img("story-6"), alt: "The aunt laughs; Amy shows her the model on the kitchen table", lines: [
        ["Aunt", "A robot dinosaur! What a day!", "Một con khủng long rô-bốt! Một ngày thật thú vị!"],
        ["Max", "It was scary, but it was fun!", "Nó đáng sợ, nhưng vui lắm ạ!"]] },
    ],
  };

  const song = {
    title: "Where did you go?", titleVi: "Em đã đi đâu?", source: OURS, sourceVi: OURS_VI,
    note: "Read it with a beat. Ask the questions, then answer.", noteVi: "Đọc theo nhịp. Một bạn hỏi, một bạn trả lời.",
    listenFor: ["did", "went", "saw", "ate", "bought"],
    lines: [
      ["Where did you go on your school trip?", "Em đã đi đâu trong chuyến dã ngoại?"],
      ["Did you see a farm? Did you see a ship?", "Em có thấy nông trại? Có thấy con tàu?"],
      ["I went to a museum, big and grey,", "Mình đến một bảo tàng to và xám,"],
      ["and I saw old paintings on the way.", "và mình xem những bức tranh cổ trên đường đi."],
      ["What did you eat at lunchtime, then?", "Vậy giờ ăn trưa em đã ăn gì?"],
      ["I ate a sandwich with my friend Ben.", "Mình ăn bánh mì kẹp với bạn Ben."],
      ["Did you buy a present? Yes, I did!", "Em có mua quà không? Có chứ!"],
      ["I bought a pin for my brother Sid.", "Mình mua một chiếc huy hiệu cho em trai Sid."],
    ],
    gaps: [
      { line: "Where ___ you go on your school trip?", answer: "did", other: "do" },
      { line: "I ___ to a museum, big and grey.", answer: "went", other: "go" },
      { line: "I ___ a sandwich with my friend Ben.", answer: "ate", other: "eat" },
      { line: "Did you buy a present? Yes, I ___!", answer: "did", other: "bought" },
    ],
  };

  const chant = {
    title: "Phil the frog", titleVi: "Chú ếch Phil", source: OURS, sourceVi: OURS_VI,
    lines: [
      ["Phil the frog has four fat feet,", "Chú ếch Phil có bốn bàn chân mập,"],
      ["a fluffy scarf, and he’s very neat.", "một chiếc khăn bông, chú rất gọn gàng."],
      ["He takes a photo of a pink flamingo,", "Chú chụp ảnh một con hồng hạc hồng,"],
      ["then phones his nephew: “Alphabet, go!”", "rồi gọi cho cháu: “Bảng chữ cái, bắt đầu!”"],
    ],
  };

  const reading = {
    title: "Dinosaur facts", titleVi: "Sự thật về khủng long", source: OURS, sourceVi: OURS_VI,
    ideas: [
      { line: "Scientists know the color of dinosaur skin.", vi: "Các nhà khoa học biết màu da khủng long.", yes: false, proof: 2 },
      { line: "Some dinosaurs ate plants.", vi: "Một số loài khủng long ăn thực vật.", yes: true, proof: 1 },
      { line: "An asteroid fell from space.", vi: "Một thiên thạch đã rơi từ vũ trụ xuống.", yes: true, proof: 3 },
    ],
    parts: [
      { heading: "The king of the dinosaurs", headingVi: "Vua của các loài khủng long", image: img("read-1"),
        en: "Everybody knows the T-Rex. It was as long as a bus and its teeth were longer than a banana. It ate meat. Its big tail helped it to stand and to move. You can see T-Rex skeletons in museums today.",
        vi: "Ai cũng biết khủng long bạo chúa T-Rex. Nó dài bằng một chiếc xe buýt và răng của nó dài hơn quả chuối. Nó ăn thịt. Cái đuôi to giúp nó đứng và di chuyển. Ngày nay em có thể xem bộ xương T-Rex ở bảo tàng." },
      { heading: "Many kinds of dinosaurs", headingVi: "Rất nhiều loài khủng long", image: img("read-2"),
        en: "There were hundreds of different dinosaurs. Some ate plants and some ate meat. Some walked on two legs and some walked on four legs. Some were as small as a chicken!",
        vi: "Từng có hàng trăm loài khủng long khác nhau. Có loài ăn thực vật, có loài ăn thịt. Có loài đi bằng hai chân, có loài đi bằng bốn chân. Có loài chỉ nhỏ bằng con gà!" },
      { heading: "How do we know?", headingVi: "Làm sao chúng ta biết?", image: img("read-3"),
        en: "Scientists find dinosaur bones in rocks. The bones tell them how big a dinosaur was and what it ate. But the skin didn’t stay, so no one knows the color or the pattern of a dinosaur.",
        vi: "Các nhà khoa học tìm thấy xương khủng long trong đá. Xương cho họ biết khủng long to cỡ nào và ăn gì. Nhưng da thì không còn, nên không ai biết màu sắc hay hoa văn của khủng long." },
      { heading: "Where did they go?", headingVi: "Khủng long đã đi đâu?", image: img("read-4"),
        en: "Dinosaurs lived on Earth for millions of years. Then a huge asteroid fell from space. The sky became dark and the Earth became very cold. The dinosaurs disappeared.",
        vi: "Khủng long đã sống trên Trái Đất hàng triệu năm. Rồi một thiên thạch khổng lồ rơi từ vũ trụ xuống. Bầu trời tối sầm và Trái Đất trở nên rất lạnh. Khủng long biến mất." },
    ],
    halves: [
      { start: "There were hundreds of", end: "different dinosaurs.", others: ["a large rock from space.", "very cold."] },
      { start: "An asteroid is", end: "a large rock from space.", others: ["different dinosaurs.", "a very big dinosaur."] },
      { start: "When the asteroid fell, the Earth became", end: "very cold.", others: ["a very big dinosaur.", "different dinosaurs."] },
      { start: "The T-Rex was", end: "a very big dinosaur.", others: ["very cold.", "a large rock from space."] },
    ],
  };

  const listening = {
    title: "Our weekend trips", titleVi: "Chuyến đi cuối tuần của chúng mình", source: OURS, sourceVi: OURS_VI,
    script: [
      "Jane: I went to the beach. I saw boats and some plants on the sand. I liked the red boat best.",
      "Simon: I went to the zoo. I saw monkeys and a big snake. The snake was my favorite!",
      "Lisa: I went to the museum. I saw an old car and a dinosaur skeleton. I liked the skeleton best.",
      "Max: I went to a farm. I saw lots of cows and we went for a long walk. I liked the cows!",
    ],
    pictures: [
      { id: "a", image: img("listen-a"), alt: "Lisa looks at a dinosaur skeleton in a museum", order: 3, en: "Lisa went to the museum." },
      { id: "b", image: img("listen-b"), alt: "Jane stands on a beach with boats", order: 1, en: "Jane went to the beach." },
      { id: "c", image: img("listen-c"), alt: "Max walks past cows on a farm", order: 4, en: "Max went to a farm." },
      { id: "d", image: img("listen-d"), alt: "Simon watches a snake at the zoo", order: 2, en: "Simon went to the zoo." },
    ],
    speaking: [
      { image: img("listen-b"), alt: "Jane on the beach", en: "Jane went to the beach. She liked the red boat.", vi: "Jane đã đi biển. Bạn ấy thích chiếc thuyền đỏ." },
      { image: img("listen-d"), alt: "Simon at the zoo", en: "Simon went to the zoo. He liked the snake.", vi: "Simon đã đi sở thú. Bạn ấy thích con rắn." },
      { image: img("listen-a"), alt: "Lisa at the museum", en: "Lisa went to the museum. She liked the skeleton.", vi: "Lisa đã đến bảo tàng. Bạn ấy thích bộ xương." },
      { image: img("listen-c"), alt: "Max on the farm", en: "Max went to a farm. He liked the cows.", vi: "Max đã đến nông trại. Bạn ấy thích những con bò." },
    ],
  };

  const writing = {
    title: "My trip", titleVi: "Chuyến đi của em",
    note: "Choose words to build your trip. End with an exclamation mark! Then copy it into your notebook.", noteVi: "Chọn từ để kể chuyến đi, kết thúc bằng dấu chấm than, rồi chép vào vở.",
    frames: [
      { before: "Last week, I went to", after: ".", options: ["the museum", "the zoo"] },
      { before: "I saw", after: ".", options: ["a big skeleton", "a funny monkey"] },
      { before: "I ate", after: ".", options: ["a sandwich", "an apple"] },
      { before: "I didn’t buy", after: ".", options: ["a postcard", "a pin"] },
      { before: "It was", after: "!", options: ["great", "so scary"] },
    ],
    bangs: [
      { line: "Wow, the dinosaur roared!", kind: "F" },
      { line: "Don’t touch the bones!", kind: "I" },
      { line: "We were so happy!", kind: "F" },
      { line: "Close the door, please!", kind: "I" },
      { line: "What a great trip!", kind: "F" },
      { line: "Stand in a line!", kind: "I" },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words & story (pages 23–24) ---------- */
    {
      id: "1", title: "The roaring dinosaur", titleVi: "Con khủng long biết gầm", sub: "Ten museum words, and a dinosaur that roars", subVi: "Mười từ ở bảo tàng và một con khủng long biết gầm",
      stop: img("story-4"), page: 23, cols: 5,
      words: [
        w("dinosaur", "khủng long", "dinosaur", "The dinosaur is very big.", "Con khủng long rất to."),
        w("museum", "bảo tàng", "museum", "We went to the museum.", "Chúng mình đã đến bảo tàng."),
        w("model", "mô hình", "model", "Amy bought a dinosaur model.", "Amy đã mua một mô hình khủng long."),
        w("skeleton", "bộ xương", "skeleton", "We saw a huge skeleton.", "Chúng mình thấy một bộ xương khổng lồ."),
        w("scary", "đáng sợ", "scary", "The dinosaur was scary.", "Con khủng long thật đáng sợ."),
        w("scream", "hét lên", "scream", "We all screamed.", "Chúng mình đều hét lên."),
        w("roar", "gầm", "roar", "The dinosaur roared loudly.", "Con khủng long gầm thật to."),
        w("alive", "còn sống", "alive", "I thought it was alive.", "Mình tưởng nó còn sống."),
        w("dead", "đã chết", "dead", "The dinosaurs are dead.", "Khủng long đã chết hết rồi."),
        w("robot", "rô-bốt", "robot", "It wasn’t alive. It was a robot.", "Nó không sống. Nó là rô-bốt."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Ask where they went", titleVi: "Hỏi bạn đã đi đâu", formula: "Where did you go? → We went to + place.",
          arrows: [["go", "went", "Chuyện đã qua: go → went."], ["the museum", "We went to the museum.", "Trả lời: We went to + nơi chốn."]],
          en: "Ask Where did you go? Answer with went.", vi: "Hỏi Where did you go? Trả lời bằng went.", image: img("museum"),
          examples: [["Where did you go today?", "Hôm nay các cháu đi đâu thế?"], ["We went to the dinosaur museum.", "Tụi cháu đến bảo tàng khủng long."]] },
        { step: "Step 2 · What · Làm gì", title: "Say what you did", titleVi: "Kể việc đã làm", formula: "What did you do there? → I + past verb + thing.",
          arrows: [["buy", "bought", "buy → bought (đã mua)."], ["see", "saw", "see → saw (đã thấy)."], ["a model", "I bought a model.", "Kể việc đã làm bằng động từ quá khứ."]],
          en: "Use the past verb to say what you did.", vi: "Dùng động từ quá khứ để kể việc đã làm.", image: img("model"),
          examples: [["I bought this dinosaur model.", "Cháu đã mua mô hình khủng long này."], ["We saw a huge skeleton.", "Tụi cháu đã thấy một bộ xương khổng lồ."]] },
        { step: "Step 3 · Thought · Tưởng là", title: "Say what you thought", titleVi: "Nói điều em đã tưởng", formula: "I thought + it was + alive.",
          arrows: [["think", "thought", "think → thought (đã nghĩ, tưởng)."], ["It is alive.", "I thought it was alive.", "Sau thought, is đổi thành was."]],
          en: "I thought … means you were wrong!", vi: "I thought … nghĩa là mình đã tưởng nhầm!", image: img("alive"),
          examples: [["I thought it was alive!", "Cháu tưởng nó còn sống!"], ["It wasn’t alive. It was a robot.", "Nó không sống. Nó là rô-bốt."]] },
      ], slides: [
        { step: 1, image: img("museum"), top: "Ask", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:go]?", "đi"]], vi: "Bạn đã đi đâu?" },
        { step: 1, image: img("museum"), top: "Answer", build: [["[who:We]", "chúng mình"], ["[key:went]", "đã đi"], ["[plain:to the museum].", "đến bảo tàng"]], vi: "Chúng mình đã đến bảo tàng." },
        { step: 1, pair: ["go", "went"], mark: "→", vi: "đi → đã đi", say: "go. went." },
        { step: 2, image: img("model"), top: "I bought", build: [["[who:I]", "mình"], ["[key:bought]", "đã mua"], ["[plain:a model].", "một mô hình"]], vi: "Mình đã mua một mô hình." },
        { step: 2, image: img("skeleton"), line: "[who:We] [key:saw] [plain:a huge skeleton].", vi: "Chúng mình thấy một bộ xương khổng lồ." },
        { step: 3, pair: ["think", "thought"], mark: "→", vi: "nghĩ → đã nghĩ, đã tưởng", say: "think. thought." },
        { step: 3, image: img("alive"), top: "I thought", build: [["[who:I]", "mình"], ["[key:thought]", "đã tưởng"], ["[who:it]", "nó"], ["[be:was]", "thì"], ["[plain:alive]!", "còn sống"]], vi: "Mình tưởng nó còn sống!" },
        { step: 3, image: img("robot"), bad: "I thought it is alive.", line: "[who:I] [key:thought] [who:it] [be:was] [plain:alive].", vi: "Sau thought dùng was." },
        { step: 1, image: img("story-1"), ask: { q: "[ask:Where] [be:did] [who:you] [key:go]?", a: "[who:We] [key:went] [plain:to the dinosaur museum]." }, vi: "Các cháu đã đi đâu?", aVi: "Tụi cháu đến bảo tàng khủng long." },
        { step: 3, image: img("robot"), ask: { q: "[ask:Was] [who:it] [plain:alive]?", a: "[plain:No. It was a robot]." }, vi: "Nó có còn sống không?", aVi: "Không. Nó là rô-bốt." },
      ] },
      story,
      oops: { wrong: "I think it was alive.", right: "I thought it was alive.", tip: "In a story about yesterday, think becomes thought.", tipVi: "Kể chuyện đã qua: think đổi thành thought." },
    },

    /* ---------- Lesson 2 · Grammar 1 (page 25) ---------- */
    {
      id: "2", title: "We didn’t go to school", titleVi: "Hôm nay không đi học", sub: "Past verbs that don’t take -ed, and didn’t", subVi: "Động từ quá khứ không thêm -ed, và didn’t",
      stop: img("went"), page: 25, cols: 3,
      words: [
        w("went", "đã đi (go)", "went", "We went to the museum.", "Chúng mình đã đến bảo tàng.", { base: "go" }),
        w("saw", "đã thấy (see)", "saw", "I saw dinosaur bones.", "Mình đã thấy xương khủng long.", { base: "see" }),
        w("bought", "đã mua (buy)", "bought", "Amy bought a model.", "Amy đã mua một mô hình.", { base: "buy" }),
        w("ate", "đã ăn (eat)", "ate", "We ate sandwiches outside.", "Chúng mình đã ăn bánh mì kẹp ở ngoài.", { base: "eat" }),
        w("heard", "đã nghe thấy (hear)", "heard", "We heard a loud roar.", "Chúng mình nghe thấy một tiếng gầm to.", { base: "hear" }),
        w("made", "đã làm ra (make)", "made", "I made a paper dinosaur.", "Mình đã làm một con khủng long bằng giấy.", { base: "make" }),
        w("thought", "đã nghĩ, đã tưởng (think)", "thought", "I thought it was alive.", "Mình tưởng nó còn sống.", { base: "think" }),
        w("wore", "đã mặc (wear)", "wore", "Children long ago wore tunics.", "Trẻ em ngày xưa mặc áo chui đầu dài.", { base: "wear" }),
        w("wrote", "đã viết (write)", "wrote", "I wrote a postcard to Grandma.", "Mình đã viết bưu thiếp cho bà.", { base: "write" }),
      ],
      grammar: { title: "The past: special verbs and didn’t", titleVi: "Quá khứ: động từ bất quy tắc và didn’t", steps: [
        { step: "Step 1 · Special · Bất quy tắc", title: "Some verbs change", titleVi: "Có động từ đổi hẳn", formula: "We + past verb (went, saw, bought)",
          arrows: [["go", "went", "Không thêm -ed: go đổi thành went."], ["see", "saw", "see đổi thành saw."], ["buy", "bought", "buy đổi thành bought. Học thuộc nhé!"]],
          en: "These verbs don’t take -ed. Learn them!", vi: "Những động từ này không thêm -ed. Phải học thuộc!", image: img("went"),
          examples: [["We went to the dinosaur museum.", "Chúng mình đã đến bảo tàng khủng long."], ["I saw dinosaurs.", "Mình đã thấy khủng long."]] },
        { step: "Step 2 · didn’t · Không", title: "didn’t + verb", titleVi: "didn’t + động từ", formula: "We + didn’t + verb",
          arrows: [["We went to school.", "We didn’t go to school.", "Phủ định: thêm didn’t."], ["went", "go", "Sau didn’t, dùng lại go."], ["did not", "didn’t", "didn’t là viết tắt của did not."]],
          en: "After didn’t, use the verb you know: go, see, buy.", vi: "Sau didn’t, dùng động từ nguyên mẫu: go, see, buy.", image: img("ate"),
          examples: [["We didn’t go to school.", "Chúng mình không đi học."], ["I didn’t see fish.", "Mình không thấy cá."]] },
        { step: "Step 3 · Long ago · Ngày xưa", title: "Did and didn’t together", titleVi: "Có làm và không làm", formula: "They + past verb, but they + didn’t + verb",
          arrows: [["They wore tunics.", "They didn’t wear pants.", "Việc không xảy ra: didn’t wear."], ["They played games.", "They didn’t go to school.", "Hai việc trái nhau: nối bằng but."]],
          en: "Say what they did and what they didn’t do.", vi: "Nói việc họ đã làm và việc họ không làm.", image: img("wore"),
          examples: [["Children long ago wore tunics, but they didn’t wear pants.", "Trẻ em ngày xưa mặc áo chui đầu dài, nhưng không mặc quần."], ["They didn’t go to school.", "Các em không đi học."]] },
      ], slides: [
        { step: 1, pair: ["go", "went"], mark: "→", vi: "đi → đã đi", say: "go. went." },
        { step: 1, pair: ["see", "saw"], mark: "→", vi: "thấy → đã thấy", say: "see. saw." },
        { step: 1, pair: ["buy", "bought"], mark: "→", vi: "mua → đã mua", say: "buy. bought." },
        { step: 1, image: img("went"), top: "Went", build: [["[who:We]", "chúng mình"], ["[key:went]", "đã đi"], ["[plain:to the museum].", "đến bảo tàng"]], vi: "Chúng mình đã đến bảo tàng." },
        { step: 1, image: img("went"), bad: "We goed to the museum.", line: "[who:We] [key:went] [plain:to the museum].", vi: "go không thêm -ed: went." },
        { step: 2, pair: ["did not", "didn’t"], vi: "didn’t là cách viết ngắn của did not", say: "did not. didn’t." },
        { step: 2, image: img("museum"), top: "Didn’t", build: [["[who:We]", "chúng mình"], ["[be:didn’t]", "đã không"], ["[key:go]", "đi"], ["[plain:to school].", "học"]], vi: "Chúng mình không đi học." },
        { step: 2, image: img("saw"), line: "[who:I] [key:saw] [plain:dinosaurs].", line2: "[who:I] [be:didn’t] [key:see] [plain:fish].", vi: "Mình thấy khủng long. Mình không thấy cá." },
        { step: 2, image: img("bought"), bad: "Holly didn’t bought a model.", line: "[who:Holly] [be:didn’t] [key:buy] [plain:a model].", vi: "Sau didn’t dùng buy, không dùng bought." },
        { step: 3, image: img("wore"), top: "Long ago", build: [["[who:They]", "họ"], ["[key:wore]", "đã mặc"], ["[plain:tunics].", "áo chui đầu dài"]], vi: "Họ đã mặc áo chui đầu dài." },
        { step: 3, image: img("wore"), line: "[who:They] [key:wore] [plain:tunics],", line2: "[ask:but] [who:they] [be:didn’t] [key:wear] [plain:pants].", vi: "Họ mặc áo chui đầu dài, nhưng không mặc quần." },
        { step: 1, image: img("ate"), ask: { q: "[plain:eat] → ?", a: "[key:ate]" }, vi: "Quá khứ của eat là gì?", aVi: "đã ăn" },
        { step: 2, image: img("heard"), ask: { q: "[who:We] [key:heard] [plain:a song].", a: "[who:We] [be:didn’t] [key:hear] [plain:a song]." }, vi: "Đổi sang câu phủ định.", aVi: "Chúng mình không nghe thấy bài hát." },
      ] },
      builder: {
        how: "Pick a verb, then pick did or didn’t. Watch the verb change.", howVi: "Chọn một động từ, rồi chọn có hay không. Xem động từ thay đổi.",
        pickers: [
          { label: "Pick a verb", labelVi: "Chọn động từ", options: [
            { label: "go", image: img("went") }, { label: "see", image: img("saw") }, { label: "buy", image: img("bought") },
            { label: "eat", image: img("ate") }, { label: "make", image: img("made") }, { label: "wear", image: img("wore") }] },
          { label: "Did they?", labelVi: "Có làm không?", options: [{ label: "did" }, { label: "didn’t" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[who:We] [key:went] [plain:to the museum].", qVi: "Chúng mình đã đến bảo tàng." },
          { pick: [0, 1], q: "[who:We] [be:didn’t] [key:go] [plain:to school].", qVi: "Chúng mình không đi học." },
          { pick: [1, 0], q: "[who:I] [key:saw] [plain:dinosaurs].", qVi: "Mình đã thấy khủng long." },
          { pick: [1, 1], q: "[who:I] [be:didn’t] [key:see] [plain:fish].", qVi: "Mình không thấy cá." },
          { pick: [2, 0], q: "[who:Amy] [key:bought] [plain:a model].", qVi: "Amy đã mua một mô hình." },
          { pick: [2, 1], q: "[who:Amy] [be:didn’t] [key:buy] [plain:a postcard].", qVi: "Amy không mua bưu thiếp." },
          { pick: [3, 0], q: "[who:We] [key:ate] [plain:sandwiches outside].", qVi: "Chúng mình ăn bánh mì kẹp ở ngoài." },
          { pick: [3, 1], q: "[who:We] [be:didn’t] [key:eat] [plain:inside].", qVi: "Chúng mình không ăn ở bên trong." },
          { pick: [4, 0], q: "[who:Max] [key:made] [plain:a paper dinosaur].", qVi: "Max đã làm một con khủng long giấy." },
          { pick: [4, 1], q: "[who:Max] [be:didn’t] [key:make] [plain:a cake].", qVi: "Max không làm bánh." },
          { pick: [5, 0], q: "[who:They] [key:wore] [plain:tunics].", qVi: "Họ đã mặc áo chui đầu dài." },
          { pick: [5, 1], q: "[who:They] [be:didn’t] [key:wear] [plain:pants].", qVi: "Họ không mặc quần." },
        ],
        legend: [["who", "who"], ["be", "didn’t"], ["key", "the verb"], ["plain", "the rest"]],
      },
      oops: { wrong: "We didn’t went to school.", right: "We didn’t go to school.", tip: "didn’t + go. Never didn’t + went.", tipVi: "didn’t + go. Không bao giờ dùng didn’t + went." },
    },

    /* ---------- Lesson 3 · Grammar 2 & song (page 26) ---------- */
    {
      id: "3", title: "Did you have a good day?", titleVi: "Hôm nay em có vui không?", sub: "Ask about yesterday with did", subVi: "Hỏi về hôm qua với did",
      stop: img("trip"), page: 26, cols: 3,
      words: [
        w("trip", "chuyến đi", "trip", "We went on a school trip.", "Chúng mình đi dã ngoại với trường."),
        w("ship", "con tàu", "ship", "Did you go on a ship?", "Em có đi tàu thủy không?"),
        w("painting", "bức tranh", "painting", "I saw old paintings.", "Mình đã xem những bức tranh cổ."),
        w("lunchtime", "giờ ăn trưa", "lunchtime", "What did you eat at lunchtime?", "Giờ ăn trưa em đã ăn gì?"),
        w("sandwich", "bánh mì kẹp", "sandwich", "I ate a sandwich.", "Mình đã ăn một cái bánh mì kẹp."),
        w("pin", "huy hiệu cài áo", "pin", "I bought a pin for you.", "Mình mua một chiếc huy hiệu cho bạn."),
      ],
      grammar: { title: "Questions about the past", titleVi: "Câu hỏi về quá khứ", steps: [
        { step: "Step 1 · Did · Có … không?", title: "Did … ?", titleVi: "Hỏi bằng Did", formula: "Did + they + go + to a museum? → Yes, they did. / No, they didn’t.",
          arrows: [["They went.", "Did they go?", "Câu hỏi: Did lên đầu, went trở về go."], ["Yes", "Yes, they did.", "Có: Yes, + người + did."], ["No", "No, they didn’t.", "Không: No, + người + didn’t."]],
          en: "Put Did first. The verb goes back to go, see, buy.", vi: "Đặt Did lên đầu. Động từ trở về nguyên mẫu.", image: img("trip"),
          examples: [["Did they go to a museum? Yes, they did.", "Họ có đến bảo tàng không? Có."], ["Did Amy buy a postcard? No, she didn’t. She bought a model.", "Amy có mua bưu thiếp không? Không. Bạn ấy mua mô hình."]] },
        { step: "Step 2 · Wh- · Hỏi thông tin", title: "What, Where, Who + did", titleVi: "What, Where, Who + did", formula: "What / Where / Who + did + you + verb?",
          arrows: [["You saw skeletons.", "What did you see?", "Hỏi cái gì: What did you see?"], ["You went to the park.", "Where did you go?", "Hỏi nơi chốn: Where."], ["You saw Ben.", "Who did you see?", "Hỏi người: Who."]],
          en: "Question word + did + you + verb.", vi: "Từ để hỏi + did + you + động từ.", image: img("painting"),
          examples: [["What did you see?", "Em đã thấy gì?"], ["Where did you go on Saturday?", "Thứ Bảy em đã đi đâu?"]] },
        { step: "Step 3 · Answer · Trả lời", title: "Answer in the past", titleVi: "Trả lời bằng quá khứ", formula: "What did you eat? → I + ate + a sandwich.",
          arrows: [["eat", "ate", "Câu hỏi có eat, câu trả lời dùng ate."], ["Which museum?", "We went to the dinosaur one.", "one thay cho museum, không lặp lại."]],
          en: "The question has did. The answer has the past verb.", vi: "Câu hỏi có did. Câu trả lời dùng động từ quá khứ.", image: img("sandwich"),
          examples: [["What did you eat? I ate a sandwich.", "Em đã ăn gì? Mình ăn bánh mì kẹp."], ["Which museum did you go to? We went to the dinosaur one.", "Các em đến bảo tàng nào? Bảo tàng khủng long."]] },
      ], slides: [
        { step: 1, image: img("trip"), top: "Did … ?", build: [["[be:Did]", "có … không"], ["[who:they]", "họ"], ["[key:go]", "đi"], ["[plain:to a museum]?", "đến bảo tàng"]], vi: "Họ có đến bảo tàng không?" },
        { step: 1, image: img("trip"), line: "[plain:Yes,] [who:they] [be:did].", line2: "[plain:No,] [who:they] [be:didn’t].", vi: "Có. / Không." },
        { step: 1, image: img("went"), bad: "Did they went to a museum?", line: "[be:Did] [who:they] [key:go] [plain:to a museum]?", vi: "Sau Did dùng go, không dùng went." },
        { step: 2, image: img("painting"), top: "What?", build: [["[ask:What]", "cái gì"], ["[be:did]", "đã"], ["[who:you]", "em"], ["[key:see]?", "thấy"]], vi: "Em đã thấy gì?" },
        { step: 2, image: img("ship"), line: "[ask:Where] [be:did] [who:you] [key:go]?", line2: "[ask:Who] [be:did] [who:you] [key:see]?", vi: "Em đã đi đâu? Em đã gặp ai?" },
        { step: 3, image: img("sandwich"), top: "Answer", build: [["[who:I]", "mình"], ["[key:ate]", "đã ăn"], ["[plain:a sandwich].", "bánh mì kẹp"]], vi: "Mình đã ăn bánh mì kẹp." },
        { step: 3, pair: ["the dinosaur museum", "the dinosaur one"], vi: "one thay cho museum", say: "the dinosaur museum. the dinosaur one." },
        { step: 1, image: img("model"), ask: { q: "[be:Did] [who:Amy] [key:buy] [plain:a postcard]?", a: "[plain:No,] [who:she] [be:didn’t]. [who:She] [key:bought] [plain:a model]." }, vi: "Amy có mua bưu thiếp không?", aVi: "Không. Bạn ấy mua mô hình." },
        { step: 2, image: img("pin"), ask: { q: "[ask:What] [be:did] [who:you] [key:buy]?", a: "[who:I] [key:bought] [plain:a pin]." }, vi: "Em đã mua gì?", aVi: "Mình đã mua một chiếc huy hiệu." },
      ] },
      builder: {
        how: "Pick a question word, then a time. Hear the question and an answer.", howVi: "Chọn từ để hỏi, rồi chọn thời gian. Nghe câu hỏi và câu trả lời.",
        pickers: [
          { label: "Pick a question", labelVi: "Chọn câu hỏi", options: [
            { label: "Where", image: img("ship") }, { label: "What … see", image: img("painting") }, { label: "What … eat", image: img("sandwich") }] },
          { label: "When?", labelVi: "Khi nào?", options: [{ label: "on Saturday" }, { label: "at lunchtime" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[ask:Where] [be:did] [who:you] [key:go] [plain:on Saturday]?", a: "[who:I] [key:went] [plain:to the park].", qVi: "Thứ Bảy em đã đi đâu?", aVi: "Mình đã đi công viên." },
          { pick: [0, 1], q: "[ask:Where] [be:did] [who:you] [key:go] [plain:at lunchtime]?", a: "[who:I] [key:went] [plain:to the café].", qVi: "Giờ ăn trưa em đã đi đâu?", aVi: "Mình đã đến quán cà phê." },
          { pick: [1, 0], q: "[ask:What] [be:did] [who:you] [key:see] [plain:on Saturday]?", a: "[who:I] [key:saw] [plain:a big ship].", qVi: "Thứ Bảy em đã thấy gì?", aVi: "Mình đã thấy một con tàu lớn." },
          { pick: [1, 1], q: "[ask:What] [be:did] [who:you] [key:see] [plain:at lunchtime]?", a: "[who:I] [key:saw] [plain:old paintings].", qVi: "Giờ ăn trưa em đã thấy gì?", aVi: "Mình đã xem những bức tranh cổ." },
          { pick: [2, 0], q: "[ask:What] [be:did] [who:you] [key:eat] [plain:on Saturday]?", a: "[who:I] [key:ate] [plain:pizza].", qVi: "Thứ Bảy em đã ăn gì?", aVi: "Mình đã ăn pizza." },
          { pick: [2, 1], q: "[ask:What] [be:did] [who:you] [key:eat] [plain:at lunchtime]?", a: "[who:I] [key:ate] [plain:a sandwich].", qVi: "Giờ ăn trưa em đã ăn gì?", aVi: "Mình đã ăn bánh mì kẹp." },
        ],
        legend: [["ask", "question word"], ["be", "did"], ["who", "who"], ["key", "the verb"], ["plain", "the rest"]],
      },
      song,
      oops: { wrong: "What did you saw?", right: "What did you see?", tip: "did already shows the past: use see.", tipVi: "did đã cho biết là quá khứ: dùng see." },
    },

    /* ---------- Lesson 4 · Phonics (page 27) ---------- */
    {
      id: "4", title: "Phone, photo, frog", titleVi: "Âm /f/: f và ph", sub: "One sound, two spellings: f and ph", subVi: "Một âm, hai cách viết: f và ph",
      stop: img("flamingo"), page: 27, cols: 4,
      words: [
        w("flamingo", "con hồng hạc", "flamingo", "The flamingo is pink.", "Con hồng hạc màu hồng.", { sound: "f" }),
        w("feet", "bàn chân", "feet", "I wear boots on my feet.", "Mình đi ủng ở chân.", { sound: "f" }),
        w("scarf", "khăn quàng cổ", "scarf", "I wear a scarf when it’s cold.", "Mình quàng khăn khi trời lạnh.", { sound: "f" }),
        w("frog", "con ếch", "frog", "The frog is green.", "Con ếch màu xanh lá.", { sound: "f" }),
        w("phone", "điện thoại", "phone", "They are talking on the phone.", "Họ đang nói chuyện điện thoại.", { sound: "ph" }),
        w("photo", "bức ảnh", "photo", "We took lots of photos.", "Chúng mình chụp rất nhiều ảnh.", { sound: "ph" }),
        w("nephew", "cháu trai", "nephew", "My uncle and his nephew went to the zoo.", "Chú mình và cháu trai đã đi sở thú.", { sound: "ph" }),
        w("alphabet", "bảng chữ cái", "alphabet", "There are 26 letters in the alphabet.", "Bảng chữ cái có 26 chữ.", { sound: "ph" }),
      ],
      grammar: { title: "Two spellings for /f/", titleVi: "Hai cách viết âm /f/", steps: [
        { step: "Step 1 · f", title: "f says /f/", titleVi: "f đọc là /f/", formula: "f → /f/",
          arrows: [["_eet", "feet", "f ở đầu từ."], ["_rog", "frog", "f ở đầu từ."], ["scar_", "scarf", "f cũng có thể ở cuối từ."]],
          en: "f says /f/, at the start or at the end.", vi: "f đọc là /f/, ở đầu hay cuối từ đều được.", image: img("frog"),
          examples: [["feet", "bàn chân"], ["scarf", "khăn quàng cổ"]] },
        { step: "Step 2 · ph", title: "ph says /f/ too", titleVi: "ph cũng đọc là /f/", formula: "p + h → /f/",
          arrows: [["_one", "phone", "ph đọc là /f/, không đọc là p."], ["ne_ew", "nephew", "ph ở giữa từ."], ["al_abet", "alphabet", "ph ở giữa từ."]],
          en: "p and h together say /f/.", vi: "p và h đứng cạnh nhau đọc là /f/.", image: img("phone"),
          examples: [["phone", "điện thoại"], ["photo", "bức ảnh"]] },
        { step: "Step 3 · f or ph? · f hay ph?", title: "Same sound, two spellings", titleVi: "Cùng âm, hai cách viết", formula: "/f/ → f or ph",
          arrows: [["/f/ + rog", "frog", "Từ này viết bằng f."], ["/f/ + oto", "photo", "Từ này viết bằng ph."]],
          en: "Learn the spelling of each word.", vi: "Học thuộc cách viết của từng từ.", images: [img("flamingo"), img("photo")],
          examples: [["a flamingo in a photo", "một con hồng hạc trong ảnh"]] },
      ], slides: [
        { step: 1, image: img("feet"), top: "f", build: [["[key:f]", "/f/"], ["[plain:ee]", "/iː/"], ["[plain:t]", "/t/"]], vi: "feet: bàn chân" },
        { step: 1, images: [img("frog"), img("scarf")], line: "[key:f|plain:rog]", line2: "[plain:scar|key:f]", vi: "con ếch · khăn quàng cổ" },
        { step: 2, image: img("phone"), top: "ph", build: [["[key:ph]", "/f/"], ["[plain:o]", "/əʊ/"], ["[plain:ne]", "/n/"]], vi: "phone: điện thoại" },
        { step: 2, images: [img("nephew"), img("alphabet")], line: "[plain:ne|key:ph|plain:ew]", line2: "[plain:al|key:ph|plain:abet]", vi: "cháu trai · bảng chữ cái" },
        { step: 3, pair: ["f", "ph"], vi: "Cùng đọc là /f/", say: "f. p h." },
        { step: 3, images: [img("flamingo"), img("photo")], line: "[key:f|plain:lamingo]", line2: "[key:ph|plain:oto]", vi: "hồng hạc · bức ảnh" },
        { step: 2, image: img("photo"), ask: { q: "[key:__|plain:oto]", a: "[key:ph|plain:oto]" }, vi: "bức ảnh: f hay ph?", aVi: "ph" },
        { step: 1, image: img("flamingo"), ask: { q: "[key:__|plain:lamingo]", a: "[key:f|plain:lamingo]" }, vi: "hồng hạc: f hay ph?", aVi: "f" },
      ] },
      chant,
      oops: { wrong: "fone", right: "phone", tip: "phone is spelled with ph.", tipVi: "phone viết bằng ph." },
    },

    /* ---------- Lesson 5 · Reading (page 28) ---------- */
    {
      id: "5", title: "Dinosaur facts", titleVi: "Sự thật về khủng long", sub: "Read about the T-Rex and why the dinosaurs disappeared", subVi: "Đọc về T-Rex và vì sao khủng long biến mất",
      stop: img("asteroid"), page: 28, cols: 4,
      words: [
        w("Earth", "Trái Đất", "earth", "Dinosaurs lived on Earth.", "Khủng long đã sống trên Trái Đất."),
        w("scientist", "nhà khoa học", "scientist", "Scientists study dinosaur bones.", "Các nhà khoa học nghiên cứu xương khủng long."),
        w("bone", "khúc xương", "bone", "This bone is very old.", "Khúc xương này rất cổ."),
        w("skin", "da", "skin", "No dinosaur skin is left.", "Không còn chút da khủng long nào."),
        w("pattern", "hoa văn", "pattern", "No one knows their pattern.", "Không ai biết hoa văn trên da chúng."),
        w("asteroid", "thiên thạch", "asteroid", "An asteroid is a big rock from space.", "Thiên thạch là một tảng đá lớn từ vũ trụ."),
        w("fall (fell)", "rơi (đã rơi)", "fall", "The asteroid fell from space.", "Thiên thạch đã rơi từ vũ trụ xuống.", { say: "fall. fell." }),
        w("disappear", "biến mất", "disappear", "The dinosaurs disappeared.", "Khủng long đã biến mất."),
      ],
      grammar: { title: "Talk about facts long ago", titleVi: "Nói về sự thật ngày xưa", steps: [
        { step: "Step 1 · was, were", title: "was or were", titleVi: "was hay were", formula: "It + was + big. They + were + different.",
          arrows: [["It is big.", "It was big.", "Ngày xưa: is đổi thành was."], ["They are different.", "They were different.", "Nhiều con: are đổi thành were."]],
          en: "One thing: was. More than one: were.", vi: "Một vật dùng was, nhiều vật dùng were.", image: img("bone"),
          examples: [["The T-Rex was very big.", "T-Rex rất to."], ["Dinosaurs were all different.", "Các loài khủng long đều khác nhau."]] },
        { step: "Step 2 · Some … some · Có loài … có loài", title: "Some … and some …", titleVi: "Có loài … có loài …", formula: "Some + past verb … and some + past verb …",
          arrows: [["Dinosaurs ate plants.", "Some ate plants and some ate meat.", "Chia làm hai nhóm: some … some."], ["walk", "walked", "Động từ có quy tắc: thêm -ed."]],
          en: "Use some to talk about part of a group.", vi: "Dùng some để nói về một phần của nhóm.", image: img("read-2"),
          examples: [["Some ate plants and some ate meat.", "Có loài ăn thực vật, có loài ăn thịt."], ["Some walked on two legs.", "Có loài đi bằng hai chân."]] },
        { step: "Step 3 · fell · Đã rơi", title: "fall → fell", titleVi: "fall → fell", formula: "An asteroid + fell + from space.",
          arrows: [["fall", "fell", "fall cũng là động từ bất quy tắc: fell."], ["become", "became", "become → became (đã trở nên)."], ["disappear", "disappeared", "disappear có quy tắc: thêm -ed."]],
          en: "Tell what happened, step by step.", vi: "Kể lại điều đã xảy ra, từng bước.", image: img("fall"),
          examples: [["A huge asteroid fell from space.", "Một thiên thạch khổng lồ đã rơi từ vũ trụ."], ["The dinosaurs disappeared.", "Khủng long đã biến mất."]] },
      ], slides: [
        { step: 1, image: img("bone"), top: "One thing", build: [["[who:The T-Rex]", "T-Rex"], ["[be:was]", "thì"], ["[key:very big].", "rất to"]], vi: "T-Rex rất to." },
        { step: 1, image: img("read-2"), top: "More", build: [["[who:Dinosaurs]", "khủng long"], ["[be:were]", "thì"], ["[key:all different].", "đều khác nhau"]], vi: "Các loài khủng long đều khác nhau." },
        { step: 2, image: img("read-2"), top: "Some … some", build: [["[ask:Some]", "có loài"], ["[key:ate]", "đã ăn"], ["[plain:plants]", "thực vật"], ["[ask:and some]", "và có loài"], ["[key:ate]", "đã ăn"], ["[plain:meat].", "thịt"]], vi: "Có loài ăn thực vật, có loài ăn thịt." },
        { step: 2, pair: ["walk", "walked"], mark: "→", vi: "Có quy tắc: thêm -ed", say: "walk. walked." },
        { step: 3, pair: ["fall", "fell"], mark: "→", vi: "rơi → đã rơi", say: "fall. fell." },
        { step: 3, image: img("asteroid"), top: "Fell", build: [["[who:An asteroid]", "một thiên thạch"], ["[key:fell]", "đã rơi"], ["[plain:from space].", "từ vũ trụ"]], vi: "Một thiên thạch đã rơi từ vũ trụ." },
        { step: 3, image: img("disappear"), line: "[who:The dinosaurs] [key:disappeared].", vi: "Khủng long đã biến mất." },
        { step: 1, image: img("skin"), ask: { q: "[who:Dinosaurs] [be:__] [plain:all different].", a: "[who:Dinosaurs] [be:were] [plain:all different]." }, vi: "was hay were?", aVi: "Nhiều con nên dùng were." },
        { step: 3, image: img("fall"), ask: { q: "[plain:fall] → ?", a: "[key:fell]" }, vi: "Quá khứ của fall là gì?", aVi: "đã rơi" },
      ] },
      reading,
      oops: { wrong: "An asteroid falled from space.", right: "An asteroid fell from space.", tip: "fall is a special verb: fell.", tipVi: "fall là động từ bất quy tắc: fell." },
    },

    /* ---------- Lesson 6 · Listen, speak & write (page 29) ---------- */
    {
      id: "6", title: "Our weekend trips", titleVi: "Chuyến đi cuối tuần", sub: "Listen, ask about a trip, and use exclamation marks", subVi: "Nghe, hỏi về chuyến đi và dùng dấu chấm than",
      stop: img("beach"), page: 29, cols: 3,
      words: [
        w("beach", "bãi biển", "beach", "Jane went to the beach.", "Jane đã đi biển."),
        w("zoo", "sở thú", "zoo", "Simon went to the zoo.", "Simon đã đi sở thú."),
        w("plants", "cây cối", "plants", "Jane saw plants on the sand.", "Jane thấy cây trên cát."),
        w("monkey", "con khỉ", "monkey", "Simon saw a funny monkey.", "Simon thấy một chú khỉ ngộ nghĩnh."),
        w("snake", "con rắn", "snake", "The snake was his favorite.", "Con rắn là con bạn ấy thích nhất."),
        w("cows", "những con bò", "cows", "Max saw lots of cows.", "Max thấy rất nhiều bò."),
      ],
      grammar: { title: "Talk about a trip", titleVi: "Nói về một chuyến đi", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Where did she go?", titleVi: "Bạn ấy đã đi đâu?", formula: "Where did + he / she + go? → He / She + went to + place.",
          arrows: [["Jane", "Where did Jane go?", "Hỏi về một bạn: Where did + tên + go?"], ["go", "She went to the beach.", "Trả lời bằng went."]],
          en: "Ask about a friend. Answer with he or she.", vi: "Hỏi về một bạn. Trả lời bằng he hoặc she.", image: img("beach"),
          examples: [["Where did Jane go? She went to the beach.", "Jane đã đi đâu? Bạn ấy đi biển."]] },
        { step: "Step 2 · What · Cái gì", title: "What did he see? What did he like?", titleVi: "Bạn ấy thấy gì? Thích gì?", formula: "What did + he + see / like? → He + saw / liked + thing.",
          arrows: [["see", "He saw a snake.", "see → saw."], ["like", "He liked the snake.", "like có quy tắc: thêm -d."]],
          en: "see becomes saw; like becomes liked.", vi: "see đổi thành saw; like thêm -d thành liked.", image: img("snake"),
          examples: [["What did Simon see? He saw monkeys and a snake.", "Simon đã thấy gì? Bạn ấy thấy khỉ và rắn."], ["What did he like? He liked the snake.", "Bạn ấy thích gì? Bạn ấy thích con rắn."]] },
        { step: "Step 3 · ! · Chấm than", title: "Exclamation marks", titleVi: "Dấu chấm than", formula: "feelings + ! / instructions + !",
          arrows: [["Wow, you’re here", "Wow, you’re here!", "Cảm xúc mạnh (ngạc nhiên, vui): thêm !"], ["Don’t touch the bones", "Don’t touch the bones!", "Câu ra lệnh, nhắc nhở: thêm !"]],
          en: "Use ! for strong feelings and for instructions.", vi: "Dùng ! cho cảm xúc mạnh và câu ra lệnh.", image: img("skeleton"),
          examples: [["The dinosaur moved!", "Con khủng long cử động kìa!"], ["Don’t touch the bones!", "Đừng chạm vào xương!"]] },
      ], slides: [
        { step: 1, image: img("beach"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "đã"], ["[who:Jane]", "Jane"], ["[key:go]?", "đi"]], vi: "Jane đã đi đâu?" },
        { step: 1, image: img("beach"), build: [["[who:She]", "bạn ấy"], ["[key:went]", "đã đi"], ["[plain:to the beach].", "biển"]], vi: "Bạn ấy đã đi biển." },
        { step: 2, image: img("monkey"), top: "What?", line: "[ask:What] [be:did] [who:Simon] [key:see]?", line2: "[who:He] [key:saw] [plain:monkeys].", vi: "Simon đã thấy gì? Bạn ấy thấy khỉ." },
        { step: 2, pair: ["like", "liked"], mark: "→", vi: "thích → đã thích", say: "like. liked." },
        { step: 2, image: img("snake"), line: "[who:He] [key:liked] [plain:the snake].", vi: "Bạn ấy thích con rắn." },
        { step: 3, image: img("skeleton"), top: "Feelings", line: "[plain:The dinosaur moved][key:!]", vi: "Cảm xúc: ngạc nhiên." },
        { step: 3, image: img("bone"), top: "Instructions", line: "[plain:Don’t touch the bones][key:!]", vi: "Câu ra lệnh, nhắc nhở." },
        { step: 1, image: img("listen-c"), ask: { q: "[ask:Where] [be:did] [who:Max] [key:go]?", a: "[who:He] [key:went] [plain:to a farm]." }, vi: "Max đã đi đâu?", aVi: "Bạn ấy đã đến nông trại." },
        { step: 2, image: img("cows"), ask: { q: "[ask:What] [be:did] [who:Max] [key:like]?", a: "[who:He] [key:liked] [plain:the cows]." }, vi: "Max thích gì?", aVi: "Bạn ấy thích những con bò." },
      ] },
      listening,
      writing,
      oops: { wrong: "Where did she went?", right: "Where did she go?", tip: "After did, use go.", tipVi: "Sau did, dùng go." },
    },
  ];

  /* ---------- the big review: twelve sand squares over the skeleton, one past verb under each ---------- */
  const bone = (word, vi, image) => ({ word, vi, image: img(image) });
  const dig = [
    bone("went", "đã đi", "went"), bone("saw", "đã thấy", "saw"), bone("bought", "đã mua", "bought"), bone("ate", "đã ăn", "ate"),
    bone("heard", "đã nghe", "heard"), bone("made", "đã làm", "made"), bone("thought", "đã tưởng", "thought"), bone("wore", "đã mặc", "wore"),
    bone("wrote", "đã viết", "wrote"), bone("roared", "đã gầm", "roar"), bone("screamed", "đã hét", "scream"), bone("fell", "đã rơi", "fall"),
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q1", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "skeleton", options: ["skeleton", "model", "robot", "museum"], image: "assets/img/skeleton.webp" },
    { id: "q2", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "robot", options: ["robot", "dinosaur", "model", "skeleton"], image: "assets/img/robot.webp" },
    { id: "q3", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "scream", options: ["scream", "roar", "scary", "alive"], image: "assets/img/scream.webp" },
    { id: "q4", lesson: "1", mode: "mc", prompt: "The dinosaur moves and roars! Is it ___?", answer: "alive", options: ["alive", "dead", "a bone", "a pin"], image: "assets/img/alive.webp" },
    { id: "q5", lesson: "1", mode: "mc", prompt: "You can see old things and skeletons here. What is it?", answer: "a museum", options: ["a museum", "a beach", "a farm", "a ship"], image: "assets/img/museum.webp" },
    { id: "q6", lesson: "1", mode: "mc", prompt: "The opposite of “alive” is …", answer: "dead", options: ["dead", "scary", "roar", "model"], image: "assets/img/dead.webp" },
    { id: "q7", lesson: "1", mode: "mc", prompt: "Where did the children go?", passage: "Aunt: Hi, kids! Where did you go today? Max: We didn’t go to school. We went to the dinosaur museum!", answer: "the dinosaur museum", options: ["the dinosaur museum", "school", "the zoo", "the beach"] },
    { id: "q8", lesson: "1", mode: "mc", prompt: "What did Amy buy?", passage: "Amy: Look! I bought this dinosaur model in the shop. Holly: I didn’t buy a model. I bought a postcard.", answer: "a dinosaur model", options: ["a dinosaur model", "a postcard", "a robot", "a skeleton"] },
    { id: "q9", lesson: "1", mode: "mc", prompt: "Max says, “I ___ it was alive!”", answer: "thought", options: ["thought", "think", "thinks", "thinking"], image: "assets/img/alive.webp" },
    { id: "q10", lesson: "1", mode: "mc", prompt: "What did they learn at the museum?", passage: "Holly: We saw a huge skeleton. Max: And we learned how dinosaurs lived.", answer: "how dinosaurs lived", options: ["how dinosaurs lived", "how to paint", "how to make robots", "how to swim"], hint: "We learned …" },
    { id: "q11", lesson: "1", mode: "mc", prompt: "What did the children do when the dinosaur roared?", passage: "Max: Then something scary happened. A dinosaur roared! Holly: We all screamed!", answer: "They screamed.", options: ["They screamed.", "They laughed.", "They slept.", "They danced."], hint: "Read the last sentence." },
    { id: "q12", lesson: "1", mode: "tf", prompt: "True or False: The roaring dinosaur was a robot.", passage: "Max: I thought it was alive! Amy: But it wasn’t alive. It was a robot!", answer: "True", hint: "Read the last sentence." },
    { id: "q13", lesson: "1", mode: "mc", prompt: "What did Holly buy?", passage: "Amy: Look! I bought this dinosaur model in the shop. Holly: I didn’t buy a model. I bought a postcard.", answer: "a postcard", options: ["a postcard", "a model", "a robot", "a pin"], hint: "Read what Holly says." },
    { id: "q14", lesson: "1", mode: "blank", prompt: "It isn’t alive. It’s a machine. It’s a ___. (rô-bốt)", answer: "robot", image: "assets/img/robot.webp", accept: ["robot"] },
    { id: "q15", lesson: "1", mode: "blank", prompt: "Lions and dinosaurs can ___ loudly. (gầm)", answer: "roar", image: "assets/img/roar.webp", accept: ["roar"] },
    { id: "q16", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "We went to the dinosaur museum.", words: ["We", "went", "to", "the", "dinosaur", "museum."] },
    { id: "q17", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I thought it was alive.", words: ["I", "thought", "it", "was", "alive."] },
    /* lesson 2 */
    { id: "q18", lesson: "2", mode: "mc", prompt: "The past of “go” is …", answer: "went", options: ["went", "goed", "gone", "going"], image: "assets/img/went.webp" },
    { id: "q19", lesson: "2", mode: "mc", prompt: "The past of “see” is …", answer: "saw", options: ["saw", "seed", "sees", "seeing"], image: "assets/img/saw.webp" },
    { id: "q20", lesson: "2", mode: "mc", prompt: "The past of “buy” is …", answer: "bought", options: ["bought", "buyed", "brought", "buys"], image: "assets/img/bought.webp" },
    { id: "q21", lesson: "2", mode: "mc", prompt: "The past of “eat” is …", answer: "ate", options: ["ate", "eated", "eats", "eating"], image: "assets/img/ate.webp" },
    { id: "q22", lesson: "2", mode: "mc", prompt: "The past of “write” is …", answer: "wrote", options: ["wrote", "writed", "writes", "writing"], image: "assets/img/wrote.webp" },
    { id: "q23", lesson: "2", mode: "mc", prompt: "We didn’t ___ to school yesterday.", answer: "go", options: ["go", "went", "goes", "going"], image: "assets/img/museum.webp" },
    { id: "q24", lesson: "2", mode: "mc", prompt: "I saw dinosaurs. I ___ see fish.", answer: "didn’t", options: ["didn’t", "don’t", "wasn’t", "not"], image: "assets/img/saw.webp" },
    { id: "q25", lesson: "2", mode: "mc", prompt: "Children long ago ___ tunics.", answer: "wore", options: ["wore", "wear", "wears", "weared"], image: "assets/img/wore.webp" },
    { id: "q26", lesson: "2", mode: "mc", prompt: "Yesterday we ___ a loud roar.", answer: "heard", options: ["heard", "hear", "hears", "heared"], image: "assets/img/heard.webp" },
    { id: "q27", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "We didn’t go to school.", options: ["We didn’t go to school.", "We didn’t went to school.", "We don’t went to school.", "We not go to school."], hint: "didn’t + go" },
    { id: "q28", lesson: "2", mode: "mc", prompt: "Holly bought a postcard. She ___ buy a model.", answer: "didn’t", options: ["didn’t", "don’t", "wasn’t", "isn’t"] },
    { id: "q29", lesson: "2", mode: "mc", prompt: "Yesterday Amy ___ a cake.", answer: "made", options: ["made", "maked", "make", "makes"], image: "assets/img/made.webp" },
    { id: "q30", lesson: "2", mode: "blank", prompt: "I ___ a paper dinosaur yesterday. (make)", answer: "made", image: "assets/img/made.webp" },
    { id: "q31", lesson: "2", mode: "blank", prompt: "We ___ sandwiches outside. (eat)", answer: "ate", image: "assets/img/ate.webp" },
    { id: "q32", lesson: "2", mode: "blank", prompt: "Holly didn’t ___ a model. (buy)", answer: "buy", image: "assets/img/bought.webp" },
    { id: "q33", lesson: "2", mode: "blank", prompt: "Write the short form. I did not see it. I ___ see it.", answer: "didn’t", accept: ["didn’t", "didn't"], hint: "did + n’t" },
    { id: "q34", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We didn’t go to school.", words: ["We", "didn’t", "go", "to", "school."] },
    { id: "q35", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Amy bought a dinosaur model.", words: ["Amy", "bought", "a", "dinosaur", "model."] },
    /* lesson 3 */
    { id: "q36", lesson: "3", mode: "mc", prompt: "___ they go to a museum? Yes, they did.", answer: "Did", options: ["Did", "Do", "Are", "Were"], image: "assets/img/trip.webp" },
    { id: "q37", lesson: "3", mode: "mc", prompt: "Did Amy buy a postcard? No, she ___.", answer: "didn’t", options: ["didn’t", "doesn’t", "isn’t", "did"], image: "assets/img/model.webp" },
    { id: "q38", lesson: "3", mode: "mc", prompt: "What did you ___ at the museum?", answer: "see", options: ["see", "saw", "sees", "seeing"], image: "assets/img/painting.webp" },
    { id: "q39", lesson: "3", mode: "mc", prompt: "___ did you go on Saturday? I went to the park.", answer: "Where", options: ["Where", "What", "Who", "When"], image: "assets/img/ship.webp" },
    { id: "q40", lesson: "3", mode: "mc", prompt: "What did you eat? I ___ a sandwich.", answer: "ate", options: ["ate", "eat", "eats", "eated"], image: "assets/img/sandwich.webp" },
    { id: "q41", lesson: "3", mode: "mc", prompt: "Which word is this?", answer: "painting", options: ["painting", "ship", "pin", "trip"], image: "assets/img/painting.webp" },
    { id: "q42", lesson: "3", mode: "mc", prompt: "Which word is this?", answer: "pin", options: ["pin", "sandwich", "painting", "ship"], image: "assets/img/pin.webp" },
    { id: "q43", lesson: "3", mode: "mc", prompt: "What did the child eat at lunchtime?", passage: "What did you eat at lunchtime, then? I ate a sandwich with my friend Ben.", answer: "a sandwich", options: ["a sandwich", "a pizza", "an apple", "a cake"], hint: "I ate …" },
    { id: "q44", lesson: "3", mode: "mc", prompt: "Where did the child go?", passage: "Where did you go on your school trip? Did you see a farm? Did you see a ship? I went to a museum, big and grey, and I saw old paintings on the way.", answer: "to a museum", options: ["to a museum", "to a farm", "to a ship", "to a shop"], hint: "I went to …" },
    { id: "q45", lesson: "3", mode: "mc", prompt: "Who is the pin for?", passage: "Did you buy a present? Yes, I did! I bought a pin for my brother Sid.", answer: "Sid", options: ["Sid", "Ben", "Mom", "the teacher"], hint: "Read the last line." },
    { id: "q46", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Did you see a ship?", options: ["Did you see a ship?", "Did you saw a ship?", "Did you seeing a ship?", "Do you saw a ship?"], hint: "Did + see", image: "assets/img/ship.webp" },
    { id: "q47", lesson: "3", mode: "blank", prompt: "Did you have a good day? Yes, I ___.", answer: "did" },
    { id: "q48", lesson: "3", mode: "blank", prompt: "“___ did you see?” “I saw my friend Ben.” (ai)", answer: "Who", accept: ["Who"] },
    { id: "q49", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Where did you go on Saturday?", words: ["Where", "did", "you", "go", "on", "Saturday?"] },
    { id: "q50", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What did you see?", words: ["What", "did", "you", "see?"] },
    { id: "q51", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Did they go to a museum?", words: ["Did", "they", "go", "to", "a", "museum?"] },
    /* lesson 4 */
    { id: "q52", lesson: "4", mode: "mc", prompt: "Which word has “ph”?", answer: "phone", options: ["phone", "frog", "feet", "scarf"], image: "assets/img/phone.webp" },
    { id: "q53", lesson: "4", mode: "mc", prompt: "Which word has “f”?", answer: "frog", options: ["frog", "photo", "nephew", "alphabet"], image: "assets/img/frog.webp" },
    { id: "q54", lesson: "4", mode: "mc", prompt: "Odd one out: which word is NOT spelled with “ph”?", answer: "flamingo", options: ["flamingo", "photo", "nephew", "alphabet"] },
    { id: "q55", lesson: "4", mode: "mc", prompt: "Odd one out: which word is NOT spelled with “f”?", answer: "phone", options: ["phone", "feet", "scarf", "frog"] },
    { id: "q56", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "nephew", options: ["nephew", "phone", "photo", "alphabet"], image: "assets/img/nephew.webp" },
    { id: "q57", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "scarf", options: ["scarf", "feet", "frog", "flamingo"], image: "assets/img/scarf.webp" },
    { id: "q58", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "alphabet", options: ["alphabet", "photo", "phone", "nephew"], image: "assets/img/alphabet.webp" },
    { id: "q59", lesson: "4", mode: "mc", prompt: "Which word starts with the same sound as “phone”?", answer: "frog", options: ["frog", "pin", "ship", "boat"], hint: "ph = f" },
    { id: "q60", lesson: "4", mode: "mc", prompt: "Which letters say f in “phone”?", answer: "ph", options: ["ph", "on", "ne", "ho"], image: "assets/img/phone.webp" },
    { id: "q61", lesson: "4", mode: "blank", prompt: "Say “cheese”! I want to take a ___. (bức ảnh)", answer: "photo", image: "assets/img/photo.webp", accept: ["photo"] },
    { id: "q62", lesson: "4", mode: "blank", prompt: "It’s cold. Put on your ___. (khăn quàng cổ)", answer: "scarf", image: "assets/img/scarf.webp", accept: ["scarf"] },
    { id: "q63", lesson: "4", mode: "blank", prompt: "It’s green and it can jump. It’s a ___. (con ếch)", answer: "frog", image: "assets/img/frog.webp", accept: ["frog"] },
    { id: "q64", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "I wear a scarf and boots.", words: ["I", "wear", "a", "scarf", "and", "boots."] },
    { id: "q65", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "We took lots of photos.", words: ["We", "took", "lots", "of", "photos."] },
    /* lesson 5 */
    { id: "q66", lesson: "5", mode: "mc", prompt: "What did the T-Rex eat?", passage: "Everybody knows the T-Rex. It was as long as a bus and its teeth were longer than a banana. It ate meat. Its big tail helped it to stand and to move. You can see T-Rex skeletons in museums today.", answer: "meat", options: ["meat", "plants", "fish", "bananas"] },
    { id: "q67", lesson: "5", mode: "mc", prompt: "What helped the T-Rex to stand and move?", passage: "Everybody knows the T-Rex. It was as long as a bus and its teeth were longer than a banana. It ate meat. Its big tail helped it to stand and to move. You can see T-Rex skeletons in museums today.", answer: "its big tail", options: ["its big tail", "its teeth", "its skin", "its small arms"] },
    { id: "q68", lesson: "5", mode: "mc", prompt: "Some dinosaurs were as small as …", passage: "There were hundreds of different dinosaurs. Some ate plants and some ate meat. Some walked on two legs and some walked on four legs. Some were as small as a chicken!", answer: "a chicken", options: ["a chicken", "a bus", "a house", "a giraffe"] },
    { id: "q69", lesson: "5", mode: "mc", prompt: "Where do scientists find dinosaur bones?", passage: "Scientists find dinosaur bones in rocks. The bones tell them how big a dinosaur was and what it ate. But the skin didn’t stay, so no one knows the color or the pattern of a dinosaur.", answer: "in rocks", options: ["in rocks", "in the ocean", "in the sky", "in shops"] },
    { id: "q70", lesson: "5", mode: "mc", prompt: "What fell from space?", passage: "Dinosaurs lived on Earth for millions of years. Then a huge asteroid fell from space. The sky became dark and the Earth became very cold. The dinosaurs disappeared.", answer: "an asteroid", options: ["an asteroid", "a dinosaur", "a scientist", "a bone"] },
    { id: "q71", lesson: "5", mode: "mc", prompt: "An asteroid is …", answer: "a large rock from space", options: ["a large rock from space", "a very big dinosaur", "a kind of plant", "a scientist"], image: "assets/img/asteroid.webp" },
    { id: "q72", lesson: "5", mode: "mc", prompt: "Which word is this?", answer: "scientist", options: ["scientist", "skin", "pattern", "Earth"], image: "assets/img/scientist.webp" },
    { id: "q73", lesson: "5", mode: "mc", prompt: "There are no dinosaurs today. A long time ago, they all ___.", answer: "disappeared", options: ["disappeared", "screamed", "roared", "painted"], image: "assets/img/disappear.webp" },
    { id: "q74", lesson: "5", mode: "mc", prompt: "The past of “fall” is …", answer: "fell", options: ["fell", "falled", "fall", "falls"], image: "assets/img/fall.webp" },
    { id: "q75", lesson: "5", mode: "tf", prompt: "True or False: No one knows the color of dinosaurs.", passage: "Scientists find dinosaur bones in rocks. The bones tell them how big a dinosaur was and what it ate. But the skin didn’t stay, so no one knows the color or the pattern of a dinosaur.", answer: "True" },
    { id: "q76", lesson: "5", mode: "tf", prompt: "True or False: Some dinosaurs walked on two legs.", passage: "There were hundreds of different dinosaurs. Some ate plants and some ate meat. Some walked on two legs and some walked on four legs. Some were as small as a chicken!", answer: "True", hint: "Read the third sentence." },
    { id: "q77", lesson: "5", mode: "mc", prompt: "What was the Earth like after the asteroid fell?", passage: "Dinosaurs lived on Earth for millions of years. Then a huge asteroid fell from space. The sky became dark and the Earth became very cold. The dinosaurs disappeared.", answer: "very cold", options: ["very cold", "very hot", "very wet", "very green"], hint: "Read the third sentence." },
    { id: "q78", lesson: "5", mode: "blank", prompt: "There ___ hundreds of different dinosaurs. (was / were)", answer: "were", image: "assets/img/read-2.webp", accept: ["were"], hint: "Look at “hundreds”." },
    { id: "q79", lesson: "5", mode: "blank", prompt: "The dinosaurs ___ a long time ago. (disappear)", answer: "disappeared", image: "assets/img/disappear.webp" },
    { id: "q80", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Some dinosaurs ate plants.", words: ["Some", "dinosaurs", "ate", "plants."] },
    { id: "q81", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "An asteroid fell from space.", words: ["An", "asteroid", "fell", "from", "space."] },
    /* lesson 6 */
    { id: "q82", lesson: "6", mode: "mc", prompt: "Where did Jane go?", passage: "Jane: I went to the beach. I saw boats and some plants on the sand. I liked the red boat best.", answer: "to the beach", options: ["to the beach", "to the zoo", "to the museum", "to a farm"] },
    { id: "q83", lesson: "6", mode: "mc", prompt: "What did Simon like best?", passage: "Simon: I went to the zoo. I saw monkeys and a big snake. The snake was my favorite!", answer: "the snake", options: ["the snake", "the monkeys", "the boats", "the cows"] },
    { id: "q84", lesson: "6", mode: "mc", prompt: "What did Lisa see?", passage: "Lisa: I went to the museum. I saw an old car and a dinosaur skeleton. I liked the skeleton best.", answer: "an old car and a skeleton", options: ["an old car and a skeleton", "boats and plants", "monkeys and a snake", "cows"] },
    { id: "q85", lesson: "6", mode: "mc", prompt: "Who went to a farm?", passage: "Jane: I went to the beach. I saw boats and some plants on the sand. I liked the red boat best. Simon: I went to the zoo. I saw monkeys and a big snake. The snake was my favorite! Max: I went to a farm. I saw lots of cows and we went for a long walk. I liked the cows!", answer: "Max", options: ["Max", "Jane", "Simon", "Lisa"], hint: "Find the word farm." },
    { id: "q86", lesson: "6", mode: "mc", prompt: "Which word is this?", answer: "monkey", options: ["monkey", "snake", "cows", "plants"], image: "assets/img/monkey.webp" },
    { id: "q87", lesson: "6", mode: "mc", prompt: "Which word is this?", answer: "beach", options: ["beach", "zoo", "plants", "cows"], image: "assets/img/beach.webp" },
    { id: "q88", lesson: "6", mode: "mc", prompt: "“Don’t touch the bones!” The ! shows …", answer: "an instruction", options: ["an instruction", "a question", "a list", "a name"] },
    { id: "q89", lesson: "6", mode: "mc", prompt: "“Wow, you’re here!” The ! shows …", answer: "a strong feeling", options: ["a strong feeling", "an instruction", "a question", "a list"] },
    { id: "q90", lesson: "6", mode: "mc", prompt: "Where did she go? She ___ to the zoo.", answer: "went", options: ["went", "go", "goes", "going"], image: "assets/img/zoo.webp" },
    { id: "q91", lesson: "6", mode: "tf", prompt: "True or False: Simon saw monkeys and a big snake.", passage: "Simon: I went to the zoo. I saw monkeys and a big snake. The snake was my favorite!", answer: "True", hint: "Read the second sentence." },
    { id: "q92", lesson: "6", mode: "tf", prompt: "True or False: Max liked the cows.", passage: "Max: I went to a farm. I saw lots of cows and we went for a long walk. I liked the cows!", answer: "True" },
    { id: "q93", lesson: "6", mode: "mc", prompt: "Which one needs a ! at the end?", answer: "What a day", options: ["What a day", "Where did you go", "I ate lunch", "Do you like it"], hint: "a strong feeling" },
    { id: "q94", lesson: "6", mode: "blank", prompt: "What did he like? He ___ the snake. (like)", answer: "liked", image: "assets/img/snake.webp" },
    { id: "q95", lesson: "6", mode: "blank", prompt: "Where ___ Lisa go? She went to the museum.", answer: "did", image: "assets/img/listen-a.webp" },
    { id: "q96", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Where did Jane go?", words: ["Where", "did", "Jane", "go?"], image: "assets/img/beach.webp" },
    { id: "q97", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "She went to the beach.", words: ["She", "went", "to", "the", "beach."], image: "assets/img/beach.webp" },
    /* mixed */
    { id: "q98", lesson: "mix", mode: "mc", prompt: "We ___ a huge skeleton at the museum.", answer: "saw", options: ["saw", "see", "seed", "sees"], image: "assets/img/skeleton.webp" },
    { id: "q99", lesson: "mix", mode: "mc", prompt: "Did you buy a model? No, I ___.", answer: "didn’t", options: ["didn’t", "don’t", "did", "wasn’t"], image: "assets/img/model.webp" },
    { id: "q100", lesson: "mix", mode: "mc", prompt: "Which two words start with the same sound?", answer: "phone and frog", options: ["phone and frog", "phone and pin", "photo and painting", "feet and ship"], hint: "ph = f" },
    { id: "q101", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Did you have a good day?", words: ["Did", "you", "have", "a", "good", "day?"] },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit3-fossil-dig", title: "The Fossil Dig", titleWords: ["Fossil", "Dig"], course: "Family and Friends 4, Unit 3", home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "a sandpit dig room behind the jungle-green dinosaur hall of a natural history museum at closing time: one dig square per lesson, brushing sand off fossils until a whole dinosaur is rebuilt",
      navigation: "a dinosaur backbone of six vertebrae under the top bar, one per lesson, each cleaned from ochre to bone-white while its words are played; then a skull for the big dig, a tail for the bank and a bone for the games",
      signature: "the brush tray: a verb lies under sand and the brush uncovers its past form (go becomes went), didn’t pours the sand back; museum-label word plaques with a bone tick; the big review lifts twelve sand squares off a whole skeleton",
      fonts: ["Bevan", "Readex Pro"],
      palette: ["#1f5138", "#eba35c", "#7d298e", "#ee7a63", "#822b48", "#2e7d4f", "#f5eee0"],
      motifs: ["sand and brush strokes", "museum labels on pins", "vertebrae", "dig grid string", "footprints"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Max, Amy and Holly kneel in a museum dig pit and brush sand off a giant dinosaur skull",
      line: "Brush away the sand and rebuild the dinosaur.", lineVi: "Phủi lớp cát và ghép lại con khủng long.", start: "Start digging", focus: "62% 50%" },
    guide: { name: "Max", image: img("max"), alt: "Max holding a paintbrush", hello: "Let’s dig!" },
    lessons,
    final: {
      intro: "Answer to lift one square of sand off the skeleton.", introVi: "Trả lời đúng để nhấc một ô cát khỏi bộ xương.",
      summary: [
        { lesson: "The roaring dinosaur", lessonVi: "Con khủng long biết gầm", cue: "Where did you go?", cueVi: "Bạn đã đi đâu?", reply: "We went to the dinosaur museum.", replyVi: "Chúng mình đến bảo tàng khủng long." },
        { lesson: "Special past verbs", lessonVi: "Động từ bất quy tắc", cue: "We went to the museum.", cueVi: "Chúng mình đã đến bảo tàng.", reply: "We didn’t go to school.", replyVi: "Chúng mình không đi học." },
        { lesson: "Questions", lessonVi: "Câu hỏi", cue: "Did you have a good day?", cueVi: "Em có vui không?", reply: "Yes, I did.", replyVi: "Có ạ." },
        { lesson: "f and ph", lessonVi: "f và ph", cue: "frog, feet, scarf", cueVi: "viết bằng f", reply: "phone, photo, nephew", replyVi: "viết bằng ph" },
        { lesson: "Dinosaur facts", lessonVi: "Sự thật về khủng long", cue: "What fell from space?", cueVi: "Cái gì rơi từ vũ trụ?", reply: "An asteroid fell from space.", replyVi: "Một thiên thạch đã rơi xuống." },
        { lesson: "Our weekend trips", lessonVi: "Chuyến đi cuối tuần", cue: "Where did Jane go?", cueVi: "Jane đã đi đâu?", reply: "She went to the beach!", replyVi: "Bạn ấy đã đi biển!" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("dig-skeleton"),
    },
    collect: {
      lock: "sand", items: dig,
      board: "{n} of {total} squares dug", boardVi: "Đã đào {n} / {total} ô",
      got: "You found “{word}” under the sand.", gotVi: "Em tìm thấy “{vi}” dưới lớp cát.",
      all: "You dug up the whole dinosaur!", allVi: "Em đã đào được cả con khủng long!",
      some: "Some squares are still under sand.", someVi: "Vẫn còn vài ô bị cát phủ.",
      again: "Dig again", againVi: "Đào lại", how: "Each right answer lifts one square of sand.", finish: "The dinosaur is complete.",
      cheerAll: "We went, we saw, we dug, and we found a dinosaur!", cheerSome: "Keep digging!",
    },
    questions: QUESTIONS,
  };
})();
