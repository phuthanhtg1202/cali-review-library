/* Billy’s Dinner Table, Family and Friends 1 (Cali Book 1) Unit 12 “Dinnertime!” (Student Book pages 96–101).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/table.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Rebuilt parts (the scan does not give them): the Lesson 6 listening script and its answers 2–6 (only item 1 is
   shown in the book), and the café's name (“The Cali Café” in place of the original course name). */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* questions: multiple choice, true/false, typed, scramble */
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  const colors = { deep: "#34495e", accent1: "#ffb238", accent2: "#2e7d4f", accent3: "#9ad1f5", accent4: "#c0392b", paper: "#fffaf2", ink: "#1b2a38" };

  const story = {
    title: "Dinnertime!", titleVi: "Đến giờ ăn tối!", right: ["Billy"],
    panels: [
      { image: img("story-1"), alt: "Mom brings a bowl of carrots to the dinner table; Billy pushes it away", lines: [
        ["Mom", "Rice, meat, and carrots for Billy. Do you like carrots, Billy?", "Cơm, thịt và cà rốt cho Billy. Con có thích cà rốt không, Billy?"],
        ["Billy", "No, I don’t. No carrots for me!", "Không ạ. Con không ăn cà rốt đâu!"]] },
      { image: img("story-2"), alt: "Mom smiles and points at a row of yogurts on the shelf", lines: [
        ["Mom", "What do you like, Billy? Do you like yogurt?", "Con thích món gì, Billy? Con có thích sữa chua không?"],
        ["Billy", "Yes, I do!", "Có ạ!"],
        ["Mom", "OK. First your carrots and then a yogurt.", "Được rồi. Ăn cà rốt trước, rồi mới đến sữa chua nhé."]] },
      { image: img("story-3"), alt: "Billy shows his empty plate and Mom gives him a yogurt", lines: [
        ["Billy", "Finished!", "Con ăn xong rồi!"],
        ["Mom", "Good boy. Here’s your yogurt.", "Ngoan lắm. Sữa chua của con đây."],
        ["Billy", "Mmm. I like yogurt.", "Ừm. Con thích sữa chua."]] },
      { image: img("story-4"), alt: "Billy squeezes the yogurt pot and yogurt splashes on his face; Rosy laughs", lines: [
        ["Mom", "Oh no!", "Ôi không!"]] },
    ],
  };

  const FOODS = [["rice", "cơm", "rice"], ["meat", "thịt", "meat"], ["carrots", "cà rốt", "carrots"], ["yogurt", "sữa chua", "yogurt"],
    ["fish", "cá", "fish"], ["bread", "bánh mì", "bread"], ["ice cream", "kem", "ice-cream"], ["tomatoes", "cà chua", "tomatoes"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 96) ---------- */
    {
      id: "1", title: "Dinnertime!", titleVi: "Đến giờ ăn tối!", sub: "Billy does not like carrots, but he likes yogurt.", subVi: "Billy không thích cà rốt, nhưng bạn ấy thích sữa chua.",
      stop: img("story-1"), page: 96, cols: 3,
      words: [
        w("rice", "cơm", "rice", "Rice for Billy.", "Cơm cho Billy.", { tag: "yellow" }),
        w("meat", "thịt", "meat", "I like meat.", "Mình thích thịt.", { tag: "red" }),
        w("carrots", "cà rốt", "carrots", "No carrots for me!", "Mình không ăn cà rốt đâu!", { tag: "orange" }),
        w("yogurt", "sữa chua", "yogurt", "I like yogurt.", "Mình thích sữa chua.", { tag: "blue" }),
        w("fish", "cá", "fish", "Do you like fish?", "Bạn có thích cá không?", { tag: "blue" }),
        w("bread", "bánh mì", "bread", "Here’s your bread.", "Bánh mì của bạn đây.", { tag: "yellow" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Do you like carrots?", titleVi: "Bạn có thích cà rốt không?", formula: "Do you like + food? → No, I don’t.",
          arrows: [["food", "carrots", "Thay món ăn vào chỗ trống."], ["Do you like carrots?", "No, I don’t.", "Không thích thì nói No, I don’t."]],
          en: "Ask a friend about food.", vi: "Hỏi bạn về món ăn.", image: img("story-1"),
          examples: [["Do you like carrots, Billy?", "Con có thích cà rốt không, Billy?"], ["No, I don’t. No carrots for me!", "Không ạ. Con không ăn cà rốt đâu!"]] },
        { step: "Step 2 · First · Trước", title: "First this, then that", titleVi: "Món này trước, món kia sau", formula: "First + your + food + and then + food.",
          arrows: [["food", "your carrots", "Món ăn trước."], ["and then", "and then a yogurt", "Món ăn sau."]],
          en: "First comes before then.", vi: "First (trước) rồi then (sau).", image: img("story-2"),
          examples: [["First your carrots and then a yogurt.", "Ăn cà rốt trước, rồi mới đến sữa chua."]] },
        { step: "Step 3 · Give · Đưa", title: "Here’s your yogurt.", titleVi: "Sữa chua của con đây.", formula: "Here’s + your + food.",
          arrows: [["Here is", "Here’s", "Viết ngắn: Here’s."], ["food", "your yogurt", "Thứ mình đưa cho bạn."]],
          en: "Say Here’s your … when you give something.", vi: "Nói Here’s your … khi đưa đồ cho ai.", image: img("story-3"),
          examples: [["Good boy. Here’s your yogurt.", "Ngoan lắm. Sữa chua của con đây."], ["Mmm. I like yogurt.", "Ừm. Con thích sữa chua."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[be:Do] [who:you]", "bạn có"], ["[key:like]", "thích"], ["[plain:carrots]?", "cà rốt"]], vi: "Bạn có thích cà rốt không?" },
        { step: 1, image: img("carrots"), top: "No!", line: "[plain:No,] [who:I] [be:don’t].", vi: "Không, mình không thích." },
        { step: 2, images: [img("carrots"), img("yogurt")], top: "First … then", build: [["[ask:First]", "trước tiên"], ["[plain:your carrots]", "cà rốt của con"], ["[ask:and then]", "rồi sau đó"], ["[plain:a yogurt].", "một hũ sữa chua"]], vi: "Ăn cà rốt trước, rồi mới đến sữa chua." },
        { step: 3, pair: ["Here’s", "Here is"], vi: "Here’s là cách viết ngắn của Here is.", say: "Here’s. Here is." },
        { step: 3, image: img("story-3"), top: "Give", build: [["[ask:Here’s]", "đây là"], ["[who:your]", "của con"], ["[key:yogurt].", "sữa chua"]], vi: "Sữa chua của con đây." },
        { step: 1, image: img("yogurt"), ask: { q: "[be:Do] [who:you] [key:like] [plain:yogurt]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có thích sữa chua không?", aVi: "Có, mình thích." },
      ] },
      story,
      oops: { wrong: "No carrot for me!", right: "No carrots for me!", tip: "Carrots: many, so add s.", tipVi: "Cà rốt (nhiều củ) thì thêm s: carrots." },
    },

    /* ---------- Lesson 2 · Grammar (page 97) ---------- */
    {
      id: "2", title: "Do you like it?", titleVi: "Bạn có thích không?", sub: "Ask and answer: Yes, I do. No, I don’t.", subVi: "Hỏi và trả lời: Có, mình thích. Không, mình không thích.",
      stop: img("like"), page: 97, cols: 4,
      words: [
        w("ice cream", "kem", "ice-cream", "Do you like ice cream?", "Bạn có thích kem không?", { tag: "blue" }),
        w("tomatoes", "cà chua", "tomatoes", "I don’t like tomatoes.", "Mình không thích cà chua.", { tag: "red" }),
        w("Yes, I do.", "Có, mình thích.", "like", "Do you like yogurt? Yes, I do.", "Bạn thích sữa chua không? Có, mình thích.", { tag: "green", say: "Yes, I do." }),
        w("No, I don’t.", "Không, mình không thích.", "dont-like", "Do you like carrots? No, I don’t.", "Bạn thích cà rốt không? Không, mình không thích.", { tag: "orange", say: "No, I don’t." }),
      ],
      grammar: { title: "Do you like …?", titleVi: "Bạn có thích … không?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Do you like yogurt?", titleVi: "Bạn có thích sữa chua không?", formula: "Do + you + like + food?",
          arrows: [["You like yogurt.", "Do you like yogurt?", "Muốn hỏi thì đặt Do ở đầu câu."], ["food", "carrots / fish / bread", "Thay món ăn khác để hỏi."]],
          en: "Put Do first to ask.", vi: "Đặt Do ở đầu câu để hỏi.", image: img("yogurt"),
          examples: [["Do you like yogurt?", "Bạn có thích sữa chua không?"], ["Do you like carrots?", "Bạn có thích cà rốt không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, I do. No, I don’t.", titleVi: "Có. Không.", formula: "Yes, + I + do. → No, + I + don’t.",
          arrows: [["Yes, I like.", "Yes, I do.", "Câu hỏi có Do thì trả lời bằng do."], ["do not", "don’t", "don’t là viết tắt của do not."]], fix: [0],
          en: "Answer with do or don’t.", vi: "Trả lời ngắn bằng do hoặc don’t.", images: [img("like"), img("dont-like")],
          examples: [["Yes, I do.", "Có, mình thích."], ["No, I don’t.", "Không, mình không thích."]] },
        { step: "Step 3 · What? · Món gì?", title: "What do you like?", titleVi: "Bạn thích món gì?", formula: "What + do you like? → I like + food.",
          arrows: [["What you like?", "What do you like?", "Nhớ có do sau What."], ["food", "I like yogurt.", "Trả lời bằng I like + món ăn."]], fix: [0],
          en: "Ask what someone likes.", vi: "Hỏi ai đó thích món gì.", image: img("story-3"),
          examples: [["What do you like?", "Bạn thích món gì?"], ["I like yogurt.", "Mình thích sữa chua."]] },
      ], slides: [
        { step: 1, image: img("yogurt"), top: "Ask", build: [["[be:Do]", "có … không"], ["[who:you]", "bạn"], ["[key:like]", "thích"], ["[plain:yogurt]?", "sữa chua"]], vi: "Bạn có thích sữa chua không?" },
        { step: 1, bad: "You like yogurt?", line: "[be:Do] [who:you] [key:like] [plain:yogurt]?", vi: "Câu hỏi bắt đầu bằng Do." },
        { step: 2, image: img("like"), top: "Yes!", build: [["[plain:Yes,]", "có"], ["[who:I]", "mình"], ["[be:do].", "thích"]], vi: "Có, mình thích." },
        { step: 2, image: img("dont-like"), top: "No!", line: "[plain:No,] [who:I] [be:don’t].", vi: "Không, mình không thích." },
        { step: 2, pair: ["don’t", "do not"], vi: "don’t là cách viết ngắn của do not.", say: "don’t. do not." },
        { step: 3, image: img("story-3"), top: "What?", build: [["[ask:What]", "cái gì"], ["[be:do] [who:you]", "bạn"], ["[key:like]?", "thích"]], vi: "Bạn thích món gì?" },
        { step: 3, image: img("yogurt"), top: "Answer", line: "[who:I] [key:like] [plain:yogurt].", vi: "Mình thích sữa chua." },
        { step: 2, image: img("ice-cream"), ask: { q: "[be:Do] [who:you] [key:like] [plain:ice cream]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có thích kem không?", aVi: "Có, mình thích." },
        { step: 2, image: img("tomatoes"), ask: { q: "[be:Do] [who:you] [key:like] [plain:tomatoes]?", a: "[plain:No,] [who:I] [be:don’t]." }, vi: "Bạn có thích cà chua không?", aVi: "Không, mình không thích." },
      ] },
      builder: {
        how: "Pick a food and a face, then tap a line to hear it.", howVi: "Chọn món ăn và khuôn mặt, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a food", labelVi: "Chọn món ăn", options: FOODS.map(([label, , pic]) => ({ label, image: img(pic) })) },
          { label: "Do you like it?", labelVi: "Em có thích không?", options: [{ label: "Yes 🙂" }, { label: "No 🙁" }] },
        ],
        rows: FOODS.flatMap(([food, fv, pic], i) => [
          { pick: [i, 0], q: `[be:Do] [who:you] [key:like] [plain:${food}]?`, a: "[plain:Yes,] [who:I] [be:do].", qVi: `Bạn có thích ${fv} không?`, aVi: "Có, mình thích.", image: img(pic), tag: "like" },
          { pick: [i, 1], q: `[be:Do] [who:you] [key:like] [plain:${food}]?`, a: "[plain:No,] [who:I] [be:don’t].", qVi: `Bạn có thích ${fv} không?`, aVi: "Không, mình không thích.", image: img(pic), tag: "don’t like" },
        ]),
        legend: [["be", "do / don’t"], ["who", "you / I"], ["key", "like"], ["plain", "food, yes, no"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      faces: {
        title: "Point, ask, and answer", titleVi: "Chỉ, hỏi và trả lời", choose: false,
        how: "Look at the face on each plate. Tap the plate to hear the question and the answer.", howVi: "Nhìn khuôn mặt trên mỗi đĩa. Chạm vào đĩa để nghe câu hỏi và câu trả lời.",
        items: [["meat", "meat", true], ["rice", "rice", true], ["ice cream", "ice-cream", true], ["yogurt", "yogurt", false], ["bread", "bread", true], ["tomatoes", "tomatoes", false]],
      },
      oops: { wrong: "Do you like yogurt? Yes, I like.", right: "Do you like yogurt? Yes, I do.", tip: "Answer Do … ? with do or don’t.", tipVi: "Hỏi bằng Do thì trả lời bằng do hoặc don’t." },
    },

    /* ---------- Lesson 3 · Song (page 98) ---------- */
    {
      id: "3", title: "Drink your milk!", titleVi: "Uống sữa đi con!", sub: "Drinks for breakfast, and a song before school.", subVi: "Đồ uống bữa sáng và một bài hát trước giờ đi học.",
      stop: img("song-1"), page: 98, cols: 3,
      words: [
        w("milk", "sữa", "milk", "Drink your milk.", "Uống sữa đi con.", { tag: "blue" }),
        w("juice", "nước ép", "juice", "Drink your juice.", "Uống nước ép đi con.", { tag: "orange" }),
        w("water", "nước", "water", "Here’s your water.", "Nước của con đây.", { tag: "blue" }),
        w("hot chocolate", "sô-cô-la nóng", "hot-chocolate", "I like hot chocolate.", "Mình thích sô-cô-la nóng.", { tag: "red" }),
        w("tea", "trà", "tea", "Do you like tea?", "Bạn có thích trà không?", { tag: "green" }),
        w("eggs", "trứng", "eggs", "Eat your eggs.", "Ăn trứng đi con.", { tag: "yellow" }),
      ],
      grammar: { title: "Eat, drink, here’s", titleVi: "Ăn, uống, của con đây", steps: [
        { step: "Step 1 · Eat · Ăn", title: "Eat your eggs.", titleVi: "Ăn trứng đi con.", formula: "Eat + your + food.",
          arrows: [["food", "your eggs", "Ăn đồ ăn: Eat your + món ăn."], ["eggs", "bread", "Đổi món ăn khác."]],
          en: "Eat goes with food.", vi: "Eat (ăn) đi với đồ ăn.", image: img("eggs"),
          examples: [["Eat your eggs.", "Ăn trứng đi con."], ["Eat your bread.", "Ăn bánh mì đi con."]] },
        { step: "Step 2 · Drink · Uống", title: "Drink your milk.", titleVi: "Uống sữa đi con.", formula: "Drink + your + drink.",
          arrows: [["Eat your milk.", "Drink your milk.", "Đồ uống thì dùng Drink."], ["drink", "your juice", "Đổi đồ uống khác."]], fix: [0],
          en: "Drink goes with milk, juice and water.", vi: "Drink (uống) đi với sữa, nước ép, nước.", image: img("milk"),
          examples: [["Drink your milk.", "Uống sữa đi con."], ["Eat your eggs and drink your milk.", "Ăn trứng và uống sữa đi con."]] },
        { step: "Step 3 · Give · Đưa", title: "Here’s your water.", titleVi: "Nước của con đây.", formula: "Here’s + your + thing. → Don’t be late!",
          arrows: [["thing", "your water / your bag", "Thứ mình đưa cho con."], ["do not be late", "Don’t be late!", "Dặn: Don’t be late = Đừng đến muộn."]],
          en: "Give things, then say goodbye.", vi: "Đưa đồ cho con rồi dặn dò.", image: img("song-3"),
          examples: [["Here’s your water, here’s your bag.", "Nước của con đây, cặp của con đây."], ["Don’t be late for school!", "Đừng đến trường muộn nhé!"]] },
      ], slides: [
        { step: 1, image: img("eggs"), top: "Eat", build: [["[key:Eat]", "ăn"], ["[who:your]", "của con"], ["[plain:eggs].", "trứng"]], vi: "Ăn trứng đi con." },
        { step: 2, image: img("milk"), top: "Drink", build: [["[key:Drink]", "uống"], ["[who:your]", "của con"], ["[plain:milk].", "sữa"]], vi: "Uống sữa đi con." },
        { step: 2, bad: "Eat your milk.", line: "[key:Drink] [who:your] [plain:milk].", vi: "Sữa là đồ uống: dùng Drink." },
        { step: 2, images: [img("eggs"), img("milk")], top: "Eat and drink", line: "[key:Eat] [who:your] [plain:eggs and] [key:drink] [who:your] [plain:milk].", vi: "Ăn trứng và uống sữa đi con." },
        { step: 3, image: img("song-3"), top: "Give", build: [["[ask:Here’s]", "đây là"], ["[who:your]", "của con"], ["[plain:water].", "nước"]], vi: "Nước của con đây." },
        { step: 3, pair: ["Don’t", "Do not"], vi: "Don’t là cách viết ngắn của Do not.", say: "Don’t. Do not." },
        { step: 3, image: img("song-3"), top: "Go to school!", line: "[be:Don’t] [key:be late] [plain:for school]!", vi: "Đừng đến trường muộn nhé!" },
        { step: 2, image: img("juice"), ask: { q: "[ask:Eat] [plain:or] [ask:drink]? [plain:… your juice]", a: "[key:Drink] [who:your] [plain:juice]." }, vi: "Ăn hay uống? … nước ép", aVi: "Uống nước ép đi con." },
      ] },
      song: {
        title: "Drink your milk!", titleVi: "Uống sữa đi con!", source: "Lesson 3, Let’s sing! (page 98)",
        verses: [
          ["Eat your eggs and drink your milk,", "Drink your milk,", "Drink your milk.", "Eat your eggs and drink your milk.", "Don’t be late for school!"],
          ["Eat your bread and drink your juice,", "Drink your juice,", "Drink your juice.", "Eat your bread and drink your juice.", "Don’t be late for school!"],
          ["Here’s your water, here’s your bag,", "Here’s your bag,", "Here’s your bag.", "Here’s your water, here’s your bag.", "Don’t be late for school!"],
        ],
        lines: [
          { line: "Eat your ___ and drink your milk.", answer: "eggs", image: img("song-1") },
          { line: "Eat your bread and drink your ___.", answer: "juice", image: img("song-2") },
          { line: "Here’s your ___, here’s your bag.", answer: "water", image: img("song-3") },
          { line: "Don’t be late for ___!", answer: "school", image: img("song-3") },
        ],
      },
      oops: { wrong: "Eat your juice.", right: "Drink your juice.", tip: "We drink juice, milk and water.", tipVi: "Nước ép, sữa, nước thì mình uống (drink)." },
    },

    /* ---------- Lesson 4 · Phonics (page 99) ---------- */
    {
      id: "4", title: "Ken’s red pen", titleVi: "Cây bút đỏ của Ken", sub: "The sound e in the middle: bed, pen, red.", subVi: "Âm e ở giữa từ: bed, pen, red.",
      stop: img("chant"), page: 99, cols: 4,
      words: [
        w("bed", "cái giường", "bed", "It’s on Ken’s bed.", "Nó ở trên giường của Ken.", { tag: "red" }),
        w("pen", "cây bút", "pen", "Ken has a pen.", "Ken có một cây bút.", { tag: "blue" }),
        w("red", "màu đỏ", "red", "Ken’s pen is red.", "Cây bút của Ken màu đỏ.", { tag: "red" }),
        w("Ken", "Ken (tên bạn nam)", "ken", "Where’s Ken’s pen?", "Bút của Ken đâu rồi?", { tag: "green" }),
        w("hat", "cái mũ", "hat", "hat rhymes with cat.", "hat vần với cat.", { tag: "yellow" }),
        w("cat", "con mèo", "cat", "cat rhymes with hat.", "cat vần với hat.", { tag: "orange" }),
        w("fan", "cái quạt", "fan", "fan rhymes with man.", "fan vần với man.", { tag: "blue" }),
        w("man", "người đàn ông", "man", "man rhymes with fan.", "man vần với fan.", { tag: "green" }),
      ],
      chant: {
        title: "Ken has a pen", titleVi: "Ken có một cây bút", image: img("chant"),
        lines: [["Ken has a pen,", "Ken có một cây bút,"], ["Pen, pen, pen.", "Bút, bút, bút."], ["Ken’s pen is red,", "Bút của Ken màu đỏ,"], ["Red, red, red.", "Đỏ, đỏ, đỏ."],
          ["Where’s Ken’s pen?", "Bút của Ken đâu rồi?"], ["Pen, pen, pen.", "Bút, bút, bút."], ["It’s on Ken’s bed,", "Nó ở trên giường của Ken,"], ["Bed, bed, bed.", "Giường, giường, giường."]],
        find: "Read the chant again. Tap a word with e in the middle.", findVi: "Đọc lại bài vè. Chạm vào từ có chữ e ở giữa.",
      },
      rhymes: {
        title: "Match the words that rhyme", titleVi: "Nối các từ cùng vần",
        top: [["Ken", "ken"], ["red", "red"], ["cat", "cat"], ["man", "man"]],
        bottom: [["hat", "hat"], ["pen", "pen"], ["fan", "fan"], ["bed", "bed"]],
        pairs: { Ken: "pen", red: "bed", cat: "hat", man: "fan" },
      },
      grammar: { title: "The sound e", titleVi: "Âm e", steps: [
        { step: "Step 1 · e · Âm e", title: "e in the middle", titleVi: "Chữ e ở giữa", formula: "letter + e + letter",
          arrows: [["b _ d", "bed", "Thêm e vào giữa: b-e-d."], ["p _ n", "pen", "Đọc: p-e-n, pen."], ["r _ d", "red", "Đọc: r-e-d, red."]],
          en: "Say the sounds, then the word.", vi: "Đọc từng âm rồi đọc cả từ.", images: [img("bed"), img("pen"), img("red")],
          examples: [["b, e, d: bed.", "b, e, d: bed (cái giường)."], ["p, e, n: pen.", "p, e, n: pen (cây bút)."]] },
        { step: "Step 2 · Rhyme · Vần", title: "Words that rhyme", titleVi: "Từ cùng vần", formula: "same end sound → rhyme",
          arrows: [["Ken", "pen", "Cùng đuôi -en."], ["red", "bed", "Cùng đuôi -ed."], ["cat", "hat", "Cùng đuôi -at."], ["man", "fan", "Cùng đuôi -an."]],
          en: "Rhyming words end with the same sound.", vi: "Từ cùng vần có phần cuối đọc giống nhau.", images: [img("ken"), img("pen")],
          examples: [["Ken, pen.", "Ken, pen: cùng vần -en."], ["red, bed.", "red, bed: cùng vần -ed."]] },
        { step: "Step 3 · ’s · Của", title: "Ken’s pen", titleVi: "Bút của Ken", formula: "name + ’s + thing",
          arrows: [["the pen of Ken", "Ken’s pen", "Thêm ’s sau tên: của Ken."], ["Where is", "Where’s Ken’s pen?", "Where’s = Where is."]],
          en: "Add ’s to a name to show who has it.", vi: "Thêm ’s sau tên để nói đồ của ai.", image: img("chant"),
          examples: [["Ken’s pen is red.", "Bút của Ken màu đỏ."], ["It’s on Ken’s bed.", "Nó ở trên giường của Ken."]] },
      ], slides: [
        { step: 1, image: img("bed"), top: "Say it", build: [["[plain:b]", "âm b"], ["[key:e]", "âm e"], ["[plain:d]", "âm d"]], vi: "b, e, d: bed (cái giường).", say: "b. e. d. bed." },
        { step: 1, image: img("pen"), top: "Say it", line: "[plain:p] [key:e] [plain:n]", vi: "p, e, n: pen (cây bút).", say: "p. e. n. pen." },
        { step: 1, image: img("red"), top: "Say it", line: "[plain:r] [key:e] [plain:d]", vi: "r, e, d: red (màu đỏ).", say: "r. e. d. red." },
        { step: 2, images: [img("ken"), img("pen")], top: "Rhyme", line: "[plain:K|key:en] [plain:p|key:en]", vi: "Ken và pen cùng vần -en.", say: "Ken. pen." },
        { step: 2, images: [img("cat"), img("hat")], top: "Rhyme", line: "[plain:c|key:at] [plain:h|key:at]", vi: "cat và hat cùng vần -at.", say: "cat. hat." },
        { step: 3, image: img("chant"), top: "Whose pen?", build: [["[who:Ken|be:’s]", "của Ken"], ["[key:pen]", "cây bút"], ["[plain:is red].", "màu đỏ"]], vi: "Bút của Ken màu đỏ." },
        { step: 3, image: img("bed"), ask: { q: "[ask:Where’s] [who:Ken|be:’s] [key:pen]?", a: "[plain:It’s on] [who:Ken|be:’s] [key:bed]." }, vi: "Bút của Ken đâu rồi?", aVi: "Nó ở trên giường của Ken." },
        { step: 2, image: img("man"), ask: { q: "[key:man] [plain:rhymes with …]?", a: "[key:fan]" }, vi: "man cùng vần với từ nào?", aVi: "fan (cái quạt)." },
      ] },
      oops: { right: "bed, pen, red, Ken", rightVi: "Chữ e ở giữa đọc là /e/.", tip: "The e in the middle says /e/, like in bed.", tipVi: "Chữ e ở giữa đọc là /e/, như trong bed." },
    },

    /* ---------- Lesson 5 · Reading (page 100) ---------- */
    {
      id: "5", title: "The Cali Café", titleVi: "Quán Cali Café", sub: "Read the menu. What do Sally and Emma like?", subVi: "Đọc thực đơn. Sally và Emma thích món gì?",
      stop: img("menu"), page: 100, cols: 3,
      words: [
        w("menu", "thực đơn", "menu", "Let’s look at the menu.", "Cùng xem thực đơn nào.", { tag: "green", scene: true }),
        w("apple juice", "nước ép táo", "apple-juice", "I like apple juice.", "Mình thích nước ép táo.", { tag: "yellow" }),
        w("orange juice", "nước cam", "orange-juice", "Do you like orange juice?", "Bạn có thích nước cam không?", { tag: "orange" }),
        w("apple", "quả táo", "apple", "I like apples.", "Mình thích táo.", { tag: "red" }),
        w("banana", "quả chuối", "banana", "I like bananas.", "Mình thích chuối.", { tag: "yellow" }),
        w("grapes", "quả nho", "grapes", "I don’t like grapes.", "Mình không thích nho.", { tag: "green" }),
      ],
      menu: {
        title: "The Cali Café", titleVi: "Thực đơn quán Cali Café", image: img("menu"),
        cols: [["Food", "Món ăn", ["Meat", "Fish", "Rice", "Bread", "Eggs", "Carrots", "Tomatoes"]],
          ["Desserts", "Tráng miệng", ["Ice cream", "Yogurt", "Apple", "Banana", "Grapes"]],
          ["Drinks", "Đồ uống", ["Apple juice", "Orange juice", "Water", "Hot chocolate", "Milk"]]],
      },
      reading: {
        title: "What do you like?", titleVi: "Bạn thích món gì?", source: "Lesson 5, Reading (page 100)",
        people: [
          { name: "Sally", image: img("sally"), en: "I’m hungry. Let’s look at the menu. I like meat and rice. I like carrots, too. I don’t like fish or eggs. I like ice cream. I like apple juice, but I don’t like milk. What do you like, Emma?",
            vi: "Mình đói rồi. Cùng xem thực đơn nào. Mình thích thịt và cơm. Mình cũng thích cà rốt. Mình không thích cá hay trứng. Mình thích kem. Mình thích nước ép táo, nhưng mình không thích sữa. Bạn thích món gì, Emma?" },
          { name: "Emma", image: img("emma"), en: "I like ice cream, too. And I like fish and eggs. I like rice, but I don’t like carrots. I like bananas, but I don’t like grapes. I like milk, but I don’t like apple juice.",
            vi: "Mình cũng thích kem. Và mình thích cá và trứng. Mình thích cơm, nhưng mình không thích cà rốt. Mình thích chuối, nhưng mình không thích nho. Mình thích sữa, nhưng mình không thích nước ép táo." },
        ],
      },
      chart: {
        title: "What do Sally and Emma like?", titleVi: "Sally và Emma thích món gì?",
        foods: [["meat", "thịt", "meat"], ["rice", "cơm", "rice"], ["carrots", "cà rốt", "carrots"], ["eggs", "trứng", "eggs"], ["ice cream", "kem", "ice-cream"], ["grapes", "nho", "grapes"]],
        rows: [["Sally", ["yes", "yes", "yes", "no", "yes", "-"]], ["Emma", ["-", "yes", "no", "yes", "yes", "no"]]],
      },
      grammar: { title: "I like …, but I don’t like …", titleVi: "Mình thích …, nhưng mình không thích …", steps: [
        { step: "Step 1 · Like · Thích", title: "I like / I don’t like", titleVi: "Mình thích / không thích", formula: "I + like + food. → I + don’t like + food.",
          arrows: [["I like fish.", "I don’t like fish.", "Không thích: thêm don’t trước like."], ["I not like fish.", "I don’t like fish.", "Không dùng not một mình."]], fix: [1],
          en: "Say what you like and don’t like.", vi: "Nói món mình thích và không thích.", images: [img("meat"), img("fish")],
          examples: [["I like meat and rice.", "Mình thích thịt và cơm."], ["I don’t like fish or eggs.", "Mình không thích cá hay trứng."]] },
        { step: "Step 2 · but · Nhưng", title: "but joins two ideas", titleVi: "but nối hai ý trái ngược", formula: "I like + food, + but + I don’t like + food.",
          arrows: [["I like rice. I don’t like carrots.", "I like rice, but I don’t like carrots.", "Nối hai câu trái ngược bằng but."], ["food", "bananas … grapes", "Đổi món ăn khác."]],
          en: "Use but when the two ideas are different.", vi: "Dùng but khi hai ý trái ngược nhau.", images: [img("rice"), img("carrots")],
          examples: [["I like rice, but I don’t like carrots.", "Mình thích cơm, nhưng mình không thích cà rốt."], ["I like bananas, but I don’t like grapes.", "Mình thích chuối, nhưng mình không thích nho."]] },
        { step: "Step 3 · too · Cũng", title: "too = also", titleVi: "too = cũng", formula: "I like + food, + too.",
          arrows: [["I like carrots.", "I like carrots, too.", "Cũng thích: thêm too ở cuối câu."], ["and", "fish and eggs", "and nối hai món ăn."]],
          en: "Put too at the end to mean also.", vi: "Thêm too ở cuối câu nghĩa là “cũng”.", image: img("carrots"),
          examples: [["I like carrots, too.", "Mình cũng thích cà rốt."], ["I like ice cream, too.", "Mình cũng thích kem."]] },
      ], slides: [
        { step: 1, image: img("meat"), top: "Like", build: [["[who:I]", "mình"], ["[key:like]", "thích"], ["[plain:meat].", "thịt"]], vi: "Mình thích thịt." },
        { step: 1, image: img("fish"), top: "Don’t like", build: [["[who:I]", "mình"], ["[be:don’t]", "không"], ["[key:like]", "thích"], ["[plain:fish].", "cá"]], vi: "Mình không thích cá." },
        { step: 1, bad: "I not like fish.", line: "[who:I] [be:don’t] [key:like] [plain:fish].", vi: "Dùng don’t, không dùng not." },
        { step: 2, images: [img("rice"), img("carrots")], top: "but", build: [["[who:I] [key:like] [plain:rice,]", "mình thích cơm"], ["[ask:but]", "nhưng"], ["[who:I] [be:don’t] [key:like] [plain:carrots].", "mình không thích cà rốt"]], vi: "Mình thích cơm, nhưng mình không thích cà rốt." },
        { step: 3, image: img("carrots"), top: "too", line: "[who:I] [key:like] [plain:carrots,] [ask:too].", vi: "Mình cũng thích cà rốt." },
        { step: 2, images: [img("banana"), img("grapes")], ask: { q: "[who:I] [key:like] [plain:bananas,] [ask:…] [who:I] [be:don’t] [key:like] [plain:grapes].", a: "[ask:but]" }, vi: "Điền từ nối: thích chuối … không thích nho.", aVi: "but (nhưng)" },
      ] },
      oops: { wrong: "I like rice, and I don’t like carrots.", right: "I like rice, but I don’t like carrots.", tip: "Like and don’t like are different: use but.", tipVi: "Thích và không thích trái ngược nhau: dùng but." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 101) ---------- */
    {
      id: "6", title: "At the café", titleVi: "Ở quán cà phê", sub: "Listen, ask and answer, and the n’t words.", subVi: "Nghe, hỏi đáp và các từ có n’t.",
      stop: img("cafe-dad"), page: 101, cols: 4,
      words: [
        w("sandwich", "bánh mì kẹp", "sandwich", "Do you like sandwiches?", "Bạn có thích bánh mì kẹp không?", { tag: "yellow", zoom: [50, 55, 2.2] }),
        w("sundae", "kem ly", "sundae", "I like strawberry sundaes.", "Mình thích kem ly dâu.", { tag: "red", zoom: [50, 32, 2.2] }),
        w("shorts", "quần soóc", "shorts", "They aren’t my shorts.", "Đó không phải quần soóc của mình.", { tag: "blue", zoom: [50, 62, 2] }),
        w("sister", "chị gái / em gái", "sister", "She isn’t my sister.", "Bạn ấy không phải chị em gái của mình.", { tag: "green", zoom: [50, 40, 2] }),
      ],
      listen: {
        title: "Listen and draw 🙂 or 🙁", titleVi: "Nghe và chọn mặt cười hoặc mặt buồn", choose: true,
        how: "Tap a plate to hear Lily and her dad, then choose the face.", howVi: "Chạm vào đĩa để nghe Lily và bố, rồi chọn khuôn mặt.",
        image: img("cafe-dad"),
        items: [
          ["strawberry ice cream", "sundae", true, "Dad: Do you like strawberry ice cream, Lily? Lily: Yes, I do!"],
          ["this ice cream", "ice-cream-bowl", false, "Dad: Do you like this ice cream? Lily: No, I don’t."],
          ["bread", "bread", true, "Dad: Do you like bread? Lily: Yes, I do. I like bread."],
          ["sandwiches", "sandwich", false, "Dad: Do you like sandwiches? Lily: No, I don’t."],
          ["meat", "meat", true, "Dad: Do you like meat? Lily: Yes, I do."],
          ["apples", "apple", true, "Dad: What do you like? Lily: I like apples!"],
        ],
        note: "The answers to 2–6 are rebuilt: the book only shows number 1.", noteVi: "Đáp án câu 2–6 là bản dựng lại: sách chỉ cho sẵn câu 1.",
      },
      contractions: {
        title: "Circle n’t and match", titleVi: "Khoanh n’t và nối",
        items: [["I don’t like tea.", "I do not like tea."], ["It isn’t a banana.", "It is not a banana."], ["They aren’t my shorts.", "They are not my shorts."], ["She isn’t my sister.", "She is not my sister."]],
        missing: "What letter is missing? n’t = n _ t → o (not)", missingVi: "Chữ nào bị thiếu? n’t = n _ t → o (not)",
      },
      grammar: { title: "Short words with n’t", titleVi: "Từ viết ngắn với n’t", steps: [
        { step: "Step 1 · isn’t · Không phải", title: "isn’t = is not", titleVi: "isn’t = is not", formula: "is + not → isn’t",
          arrows: [["It is not a banana.", "It isn’t a banana.", "Bỏ chữ o, thay bằng dấu ’."], ["She is not my sister.", "She isn’t my sister.", "Giống vậy với she."]],
          en: "n’t means not.", vi: "n’t nghĩa là not (không).", image: img("apple"),
          examples: [["It isn’t a banana.", "Nó không phải là quả chuối."], ["She isn’t my sister.", "Bạn ấy không phải chị em gái của mình."]] },
        { step: "Step 2 · don’t · Không", title: "don’t = do not", titleVi: "don’t = do not", formula: "do + not → don’t",
          arrows: [["I do not like tea.", "I don’t like tea.", "do not viết ngắn là don’t."], ["I doesn’t like tea.", "I don’t like tea.", "Với I dùng don’t."]], fix: [1],
          en: "We say don’t with like.", vi: "Đi với like dùng don’t.", image: img("tea"),
          examples: [["I don’t like tea.", "Mình không thích trà."]] },
        { step: "Step 3 · aren’t · Không phải", title: "aren’t = are not", titleVi: "aren’t = are not", formula: "are + not → aren’t",
          arrows: [["They are not my shorts.", "They aren’t my shorts.", "are not viết ngắn là aren’t."], ["n _ t", "not", "Chữ bị thiếu là o."]],
          en: "aren’t goes with they and you.", vi: "aren’t đi với they và you.", image: img("shorts"),
          examples: [["They aren’t my shorts.", "Đó không phải quần soóc của mình."]] },
      ], slides: [
        { step: 1, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 1, image: img("apple"), top: "Not a banana", build: [["[who:It]", "nó"], ["[be:isn’t]", "không phải"], ["[key:a banana].", "quả chuối"]], vi: "Nó không phải là quả chuối." },
        { step: 2, pair: ["don’t", "do not"], vi: "don’t là cách viết ngắn của do not.", say: "don’t. do not." },
        { step: 2, image: img("tea"), top: "No tea!", line: "[who:I] [be:don’t] [key:like] [plain:tea].", vi: "Mình không thích trà." },
        { step: 3, pair: ["aren’t", "are not"], vi: "aren’t là cách viết ngắn của are not.", say: "aren’t. are not." },
        { step: 3, image: img("shorts"), top: "Not mine", line: "[who:They] [be:aren’t] [plain:my] [key:shorts].", vi: "Đó không phải quần soóc của mình." },
        { step: 3, top: "Missing letter", ask: { q: "[plain:n’t = n] [key:_] [plain:t]", a: "[key:o]: [plain:not]" }, vi: "Chữ nào bị thiếu?", aVi: "Chữ o: n’t = not." },
        { step: 1, image: img("sister"), ask: { q: "[who:She] [be:is not] [plain:my sister].", a: "[who:She] [be:isn’t] [plain:my sister]." }, vi: "Viết ngắn lại bằng isn’t.", aVi: "Bạn ấy không phải chị em gái của mình." },
      ] },
      speak: { cue: "What do you like?", cueVi: "Bạn thích món gì?", reply: "I like eggs and …", replyVi: "Mình thích trứng và …" },
      oops: { wrong: "I doesn’t like tea.", right: "I don’t like tea.", tip: "With I, say don’t.", tipVi: "Với I thì dùng don’t." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What’s this?", "rice", ["rice", "meat", "bread"], "rice"),
    mc("l1-02", "1", "What are these?", "carrots", ["fish", "carrots", "yogurt"], "carrots"),
    mc("l1-03", "1", "What’s this?", "fish", ["fish", "bread", "rice"], "fish"),
    mc("l1-04", "1", "What’s this?", "yogurt", ["meat", "yogurt", "carrots"], "yogurt"),
    mc("l1-05", "1", "What’s this?", "bread", ["rice", "fish", "bread"], "bread"),
    mc("l1-06", "1", "What’s this?", "meat", ["meat", "yogurt", "bread"], "meat"),
    tf("l1-07", "1", "Billy likes carrots.", "False", "story-1", { hint: "Billy says: No carrots for me!" }),
    tf("l1-08", "1", "Billy likes yogurt.", "True", "story-3"),
    mc("l1-09", "1", "Mom: Do you like carrots, Billy? Billy: “No, I ___.”", "don’t", ["don’t", "do", "like"], "story-1"),
    mc("l1-10", "1", "Mom: “First your carrots and ___ a yogurt.”", "then", ["then", "but", "too"], "story-2"),
    mc("l1-11", "1", "Mom: “Good boy. Here’s your ___.”", "yogurt", ["yogurt", "carrots", "rice"], "story-3"),
    tf("l1-12", "1", "Mom gives Billy rice, meat, and fish.", "False", "story-1", { hint: "Rice, meat, and carrots." }),
    bl("l1-13", "1", "Type the word: ca _ _ ots", "carrots", ["carrots", "carrot"], "carrots"),
    sc("l1-14", "1", "No carrots for me!"),
    mc("l1-15", "1", "What happens at the end?", "The yogurt goes on Billy’s face.", ["The yogurt goes on Billy’s face.", "Billy eats the carrots.", "Mom eats the yogurt."], "story-4"),

    /* Lesson 2 */
    mc("l2-01", "2", "What’s this?", "ice cream", ["ice cream", "yogurt", "rice"], "ice-cream"),
    mc("l2-02", "2", "What are these?", "tomatoes", ["carrots", "tomatoes", "meat"], "tomatoes"),
    mc("l2-03", "2", "Do you like yogurt? (🙂)", "Yes, I do.", ["Yes, I do.", "No, I don’t.", "Yes, I like."], "ex3-yogurt"),
    mc("l2-04", "2", "Do you like bread? (🙁)", "No, I don’t.", ["Yes, I do.", "No, I don’t.", "No, I not."], "ex3-bread"),
    mc("l2-05", "2", "Do you like fish? (🙁)", "No, I don’t.", ["No, I don’t.", "Yes, I do.", "No, I do."], "ex3-fish"),
    mc("l2-06", "2", "Do you like carrots? (🙂)", "Yes, I do.", ["Yes, I don’t.", "Yes, I do.", "No, I don’t."], "ex3-carrots"),
    mc("l2-07", "2", "___ you like meat?", "Do", ["Do", "Are", "Is"], "meat"),
    mc("l2-08", "2", "What do you like? I ___ yogurt.", "like", ["like", "do", "don’t"], "yogurt"),
    tf("l2-09", "2", "don’t = do not", "True"),
    tf("l2-10", "2", "“Do you like rice?” “Yes, I like.” is right.", "False", "rice", { hint: "Say: Yes, I do." }),
    bl("l2-11", "2", "Do you like tomatoes? No, I ___.", "don’t", ["don’t", "don't", "do not"], "tomatoes"),
    bl("l2-12", "2", "Do you like ice cream? Yes, I ___.", "do", ["do"], "ice-cream"),
    sc("l2-13", "2", "Do you like ice cream?"),
    sc("l2-14", "2", "What do you like?"),
    mc("l2-15", "2", "Which is a question?", "Do you like fish?", ["Do you like fish?", "I like fish.", "No, I don’t."], "fish"),

    /* Lesson 3 */
    mc("l3-01", "3", "What’s this?", "milk", ["milk", "water", "tea"], "milk"),
    mc("l3-02", "3", "What’s this?", "juice", ["juice", "milk", "eggs"], "juice"),
    mc("l3-03", "3", "What’s this?", "hot chocolate", ["tea", "hot chocolate", "water"], "hot-chocolate"),
    mc("l3-04", "3", "What’s this?", "tea", ["juice", "milk", "tea"], "tea"),
    mc("l3-05", "3", "What’s this?", "water", ["water", "milk", "juice"], "water"),
    mc("l3-06", "3", "What are these?", "eggs", ["eggs", "bread", "rice"], "eggs"),
    mc("l3-07", "3", "Eat your eggs and ___ your milk.", "drink", ["drink", "eat", "like"], "song-1"),
    mc("l3-08", "3", "Eat your ___ and drink your juice.", "bread", ["bread", "milk", "water"], "song-2"),
    mc("l3-09", "3", "Here’s your water, here’s your ___.", "bag", ["bag", "milk", "eggs"], "song-3"),
    mc("l3-10", "3", "Don’t be ___ for school!", "late", ["late", "eat", "like"], "song-3"),
    tf("l3-11", "3", "We eat milk.", "False", "milk", { hint: "We drink milk." }),
    tf("l3-12", "3", "We drink juice.", "True", "juice"),
    bl("l3-13", "3", "Drink your ___. (It’s white.)", "milk", ["milk"], "milk"),
    sc("l3-14", "3", "Eat your eggs and drink your milk."),
    sc("l3-15", "3", "Don’t be late for school!"),

    /* Lesson 4 */
    mc("l4-01", "4", "What’s this?", "bed", ["bed", "pen", "red"], "bed"),
    mc("l4-02", "4", "What’s this?", "pen", ["hen", "pen", "bed"], "pen"),
    mc("l4-03", "4", "What colour is it?", "red", ["red", "bed", "Ken"], "red"),
    mc("l4-04", "4", "Which word rhymes with Ken?", "pen", ["pen", "hat", "fan"], "ken"),
    mc("l4-05", "4", "Which word rhymes with red?", "bed", ["bed", "cat", "man"], "red"),
    mc("l4-06", "4", "Which word rhymes with cat?", "hat", ["hat", "pen", "bed"], "cat"),
    mc("l4-07", "4", "Which word rhymes with man?", "fan", ["fan", "red", "Ken"], "man"),
    mc("l4-08", "4", "Which word has e in the middle?", "pen", ["pen", "hat", "cat"]),
    tf("l4-09", "4", "Ken’s pen is red.", "True", "chant"),
    tf("l4-10", "4", "Ken’s pen is on the table.", "False", "chant", { hint: "It’s on Ken’s bed." }),
    mc("l4-11", "4", "Where’s Ken’s pen?", "It’s on Ken’s bed.", ["It’s on Ken’s bed.", "It’s red.", "Ken has a pen."], "chant"),
    bl("l4-12", "4", "Type the missing letter: b _ d", "e", ["e", "bed"], "bed"),
    bl("l4-13", "4", "Type the missing letter: p _ n", "e", ["e", "pen"], "pen"),
    sc("l4-14", "4", "Ken’s pen is red."),

    /* Lesson 5 */
    mc("l5-01", "5", "What’s this?", "banana", ["banana", "apple", "grapes"], "banana"),
    mc("l5-02", "5", "What are these?", "grapes", ["grapes", "eggs", "carrots"], "grapes"),
    mc("l5-03", "5", "What’s this?", "orange juice", ["apple juice", "orange juice", "milk"], "orange-juice"),
    mc("l5-04", "5", "What’s this?", "apple", ["apple", "banana", "tomato"], "apple"),
    mc("l5-05", "5", "Sally likes ___ and rice.", "meat", ["meat", "fish", "eggs"], "sally", { passage: "Sally: I like meat and rice. I like carrots, too." }),
    tf("l5-06", "5", "Sally likes fish.", "False", "sally", { passage: "Sally: I don’t like fish or eggs.", hint: "I don’t like fish." }),
    tf("l5-07", "5", "Sally likes apple juice.", "True", "sally", { passage: "Sally: I like apple juice, but I don’t like milk." }),
    tf("l5-08", "5", "Emma likes carrots.", "False", "emma", { passage: "Emma: I like rice, but I don’t like carrots." }),
    tf("l5-09", "5", "Emma likes milk.", "True", "emma", { passage: "Emma: I like milk, but I don’t like apple juice." }),
    mc("l5-10", "5", "Emma likes bananas, but she doesn’t like ___.", "grapes", ["grapes", "ice cream", "eggs"], "emma", { passage: "Emma: I like bananas, but I don’t like grapes." }),
    mc("l5-11", "5", "Who likes ice cream?", "Sally and Emma", ["Sally and Emma", "Sally", "Emma"], "ice-cream"),
    mc("l5-12", "5", "I like rice, ___ I don’t like carrots.", "but", ["but", "too", "or"], "rice"),
    mc("l5-13", "5", "I like carrots, ___.", "too", ["too", "but", "and"], "carrots"),
    sc("l5-14", "5", "I like bananas, but I don’t like grapes."),
    bl("l5-15", "5", "Ice cream is on the menu under: Food, Desserts or Drinks?", "Desserts", ["Desserts", "desserts", "dessert"], "menu"),

    /* Lesson 6 */
    mc("l6-01", "6", "What’s this?", "sandwich", ["sandwich", "bread", "meat"], "sandwich"),
    mc("l6-02", "6", "What are these?", "shorts", ["shorts", "socks", "shoes"], "shorts"),
    mc("l6-03", "6", "isn’t = ___", "is not", ["is not", "are not", "do not"]),
    mc("l6-04", "6", "don’t = ___", "do not", ["do not", "is not", "are not"]),
    mc("l6-05", "6", "aren’t = ___", "are not", ["are not", "is not", "do not"]),
    mc("l6-06", "6", "I don’t like tea. = ___", "I do not like tea.", ["I do not like tea.", "I is not like tea.", "I are not like tea."], "tea"),
    mc("l6-07", "6", "It isn’t a banana. = ___", "It is not a banana.", ["It is not a banana.", "It do not a banana.", "It are not a banana."], "apple"),
    mc("l6-08", "6", "They aren’t my shorts. = ___", "They are not my shorts.", ["They are not my shorts.", "They is not my shorts.", "They do not my shorts."], "shorts"),
    mc("l6-09", "6", "She isn’t my sister. = ___", "She is not my sister.", ["She is not my sister.", "She do not my sister.", "She are not my sister."], "sister"),
    bl("l6-10", "6", "n’t = n _ t. Type the missing letter.", "o", ["o", "not"]),
    tf("l6-11", "6", "In the listening, Lily likes the strawberry ice cream.", "True", "sundae"),
    mc("l6-12", "6", "What do you like?", "I like eggs and bread.", ["I like eggs and bread.", "Yes, I do.", "No, I don’t."], "eggs"),
    sc("l6-13", "6", "They aren’t my shorts."),
    sc("l6-14", "6", "I don’t like tea."),

    /* mixed */
    mc("mx-01", "mix", "Which one is a drink?", "milk", ["milk", "rice", "bread"]),
    mc("mx-02", "mix", "Which one is a food?", "fish", ["fish", "tea", "juice"]),
    mc("mx-03", "mix", "Do you like ice cream? 🙂", "Yes, I do.", ["Yes, I do.", "No, I don’t.", "Yes, I like."], "ice-cream"),
    mc("mx-04", "mix", "Do you like tomatoes? 🙁", "No, I don’t.", ["No, I don’t.", "Yes, I do.", "No, I not."], "tomatoes"),
    tf("mx-05", "mix", "bed, pen and red all have e in the middle.", "True"),
    mc("mx-06", "mix", "Drink your ___.", "juice", ["juice", "eggs", "bread"], "juice"),
    mc("mx-07", "mix", "Eat your ___.", "eggs", ["eggs", "milk", "water"], "eggs"),
    sc("mx-08", "mix", "Do you like fish?"),
    bl("mx-09", "mix", "I like bananas, ___ I don’t like grapes.", "but", ["but"], "banana"),
    mc("mx-10", "mix", "Here’s your ___.", "yogurt", ["yogurt", "like", "don’t"], "yogurt"),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit12-dinner-table", title: "Billy’s Dinner Table", titleWords: ["Billy’s", "Dinner", "Table"], course: "Family and Friends 1, Unit 12",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Billy’s dinner table on a blue gingham cloth: each lesson is a plate to fill, from carrots and yogurt to Ken’s red pen and a café menu",
      navigation: "a row of round dinner plates along the table runner, one per lesson, each rim filling like a clock as its words are heard; then the lunch tray, the recipe box and the playroom",
      signature: "smiley plates: every food sits on a plate whose face shows like or don’t like, and the child flips it to build Do you like …? Yes, I do / No, I don’t; the big review fills a twelve-dish lunch tray",
      fonts: ["Sriracha", "Lexend"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["blue gingham tablecloth", "round plates with rims", "knife and fork", "smiley faces", "lunch tray", "chalk menu board"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Billy’s family at the dinner table with rice, meat, carrots, fish, bread and yogurt", line: "Sit down at Billy’s table: taste every word, and say what you like.", lineVi: "Ngồi vào bàn ăn của Billy: nếm từng từ mới và nói món em thích.", start: "Come to the table", focus: "50% 45%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding a spoon and smiling", hello: "Hi, I’m Rosy! Let’s eat and learn.", helloVi: "Chào em, mình là Rosy! Cùng ăn và học nhé." },
    lessons,
    final: {
      intro: "Fill the lunch tray: every right answer puts one dish on it.", introVi: "Xếp khay cơm: mỗi câu đúng đặt thêm một món lên khay.",
      stop: img("tray"),
      summary: [
        { lesson: "Dinnertime!", lessonVi: "Đến giờ ăn tối!", cue: "Do you like carrots, Billy?", cueVi: "Con có thích cà rốt không, Billy?", reply: "No, I don’t. No carrots for me!", replyVi: "Không ạ. Con không ăn cà rốt đâu!", key: "Here’s your yogurt.", keyVi: "Sữa chua của con đây." },
        { lesson: "Do you like it?", lessonVi: "Bạn có thích không?", cue: "Do you like yogurt?", cueVi: "Bạn có thích sữa chua không?", reply: "Yes, I do.", replyVi: "Có, mình thích.", key: "Yes, I do. / No, I don’t.", keyVi: "Trả lời bằng do / don’t." },
        { lesson: "Drink your milk!", lessonVi: "Uống sữa đi con!", cue: "Eat your eggs and drink your milk.", cueVi: "Ăn trứng và uống sữa đi con.", reply: "Don’t be late for school!", replyVi: "Đừng đến trường muộn nhé!", key: "Eat + food, drink + drink.", keyVi: "Eat đi với đồ ăn, drink đi với đồ uống." },
        { lesson: "Ken’s red pen", lessonVi: "Cây bút đỏ của Ken", cue: "Where’s Ken’s pen?", cueVi: "Bút của Ken đâu rồi?", reply: "It’s on Ken’s bed.", replyVi: "Nó ở trên giường của Ken.", key: "bed, pen, red: e in the middle.", keyVi: "bed, pen, red: chữ e ở giữa." },
        { lesson: "The Cali Café", lessonVi: "Quán Cali Café", cue: "What do you like?", cueVi: "Bạn thích món gì?", reply: "I like rice, but I don’t like carrots.", replyVi: "Mình thích cơm, nhưng không thích cà rốt.", key: "but = different, too = also.", keyVi: "but: trái ngược; too: cũng." },
        { lesson: "At the café", lessonVi: "Ở quán cà phê", cue: "I do not like tea.", cueVi: "Mình không thích trà.", reply: "I don’t like tea.", replyVi: "Mình không thích trà.", key: "isn’t, don’t, aren’t", keyVi: "n’t = not" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "tray",
      items: [
        { word: "rice", vi: "cơm", image: img("rice") }, { word: "meat", vi: "thịt", image: img("meat") }, { word: "carrots", vi: "cà rốt", image: img("carrots") },
        { word: "fish", vi: "cá", image: img("fish") }, { word: "bread", vi: "bánh mì", image: img("bread") }, { word: "eggs", vi: "trứng", image: img("eggs") },
        { word: "tomatoes", vi: "cà chua", image: img("tomatoes") }, { word: "yogurt", vi: "sữa chua", image: img("yogurt") }, { word: "ice cream", vi: "kem", image: img("ice-cream") },
        { word: "grapes", vi: "nho", image: img("grapes") }, { word: "banana", vi: "chuối", image: img("banana") }, { word: "milk", vi: "sữa", image: img("milk") },
      ],
      board: "{n} of {total} dishes on the tray", boardVi: "Đã có {n}/{total} món trên khay",
      got: "Yum! The {word} is on the tray.", gotVi: "Ngon quá! Đã thêm {vi} lên khay.",
      all: "The lunch tray is full. Enjoy your meal!", allVi: "Khay cơm đã đầy. Chúc em ăn ngon miệng!",
      some: "Keep going: answer to add a dish.", someVi: "Tiếp tục nào: trả lời đúng để thêm món.",
      again: "Fill a new tray", againVi: "Xếp khay mới",
      how: "Answer the question. A right answer puts a dish on the tray.",
      finish: "Enjoy your meal!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
