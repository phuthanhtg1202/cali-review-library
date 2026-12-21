/* Record Quiz Show, Family and Friends 3 Unit 9 “The fastest animal in the world” (Student Book pages 72–77).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/quizshow.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#2c2a6e", accent1: "#ffc233", accent2: "#c0186a", accent3: "#62d2ff", accent4: "#6a3fd1", paper: "#f7f6ff", ink: "#1a1838" };

  const story = {
    title: "The quiz", titleVi: "Câu đố", right: ["Max", "Amy"],
    panels: [
      { image: img("story-1"), alt: "Miss Rosa holds up quiz cards in the classroom; Max raises both fists, excited", lines: [
        ["Teacher", "Hello. I have a quiz for you today!", "Chào các em. Hôm nay cô có một câu đố cho các em!"],
        ["Max", "Great!", "Tuyệt quá!"]] },
      { image: img("story-2"), alt: "Miss Rosa points at a poster of a very tall mountain; Max answers with his hand up", lines: [
        ["Teacher", "What’s the highest mountain in the world?", "Ngọn núi cao nhất thế giới là núi nào?"],
        ["Max", "Mount Everest.", "Núi Everest ạ."]] },
      { image: img("story-3"), alt: "Miss Rosa points at the Pacific Ocean on a world map; Max answers again", lines: [
        ["Teacher", "That’s right! What’s the widest ocean in the world?", "Đúng rồi! Đại dương rộng nhất thế giới là đại dương nào?"],
        ["Max", "It’s the Pacific Ocean!", "Là Thái Bình Dương ạ!"]] },
      { image: img("story-4"), alt: "Miss Rosa holds up a card with a cheetah; Amy jumps up and points at the floor", lines: [
        ["Teacher", "That’s right! What’s the fastest animal in the world?", "Đúng rồi! Con vật nhanh nhất thế giới là con gì?"],
        ["Amy", "A mouse!", "Con chuột ạ!"]] },
      { image: img("story-5"), alt: "Miss Rosa shakes her head; a little mouse runs across the classroom floor", lines: [
        ["Teacher", "No! A mouse isn’t the fastest animal. The fastest animal in the world is a cheetah.", "Không phải! Chuột không phải con vật nhanh nhất. Con vật nhanh nhất thế giới là báo săn."],
        ["Amy", "No! A mouse! Look!", "Không ạ! Con chuột! Nhìn kìa!"]] },
      { image: img("story-6"), alt: "Amy runs very fast after the mouse; Max laughs at his desk", lines: [
        ["Max", "Ha ha! Now Amy is the fastest student in the class!", "Ha ha! Giờ Amy là học sinh nhanh nhất lớp rồi!"]] },
    ],
  };

  /* the Record Podium: pick a record, then two things or the winner. Every combination has a row.
     [record, noun, picture, adjective, -er, the -est, winner, runner-up, Vietnamese -er, Vietnamese -est, podium pictures gold/silver/bronze] */
  const podium = [
    ["biggest fruit", "fruit", "melon", "big", "bigger", "the biggest", "A melon", "an apple", "Quả dưa hấu to hơn quả táo.", "Quả dưa hấu là loại quả to nhất.", ["melon", "apple", "grape"]],
    ["fastest transportation", "transportation", "plane", "fast", "faster", "the fastest", "A plane", "a train", "Máy bay nhanh hơn tàu hỏa.", "Máy bay là phương tiện nhanh nhất.", ["plane", "train", "car"]],
    ["tallest animal", "animal", "giraffe", "tall", "taller", "the tallest", "A giraffe", "a lion", "Hươu cao cổ cao hơn sư tử.", "Hươu cao cổ là con vật cao nhất.", ["giraffe", "lion", "cat"]],
    ["smallest country", "country", "uk-map", "small", "smaller", "the smallest", "The U.K.", "Australia", "Nước Anh nhỏ hơn nước Úc.", "Nước Anh là nước nhỏ nhất.", ["uk-map", "australia-map", "usa-map"]],
    ["slowest animal", "animal", "monkey", "slow", "slower", "the slowest", "A monkey", "a horse", "Con khỉ chậm hơn con ngựa.", "Con khỉ là con vật chậm nhất.", ["monkey", "horse", "cheetah"]],
  ];
  const builder = {
    how: "Pick a record, then two things or the winner. Tap a coloured block to hear it.",
    howVi: "Chọn một kỷ lục, rồi chọn so sánh hai thứ hoặc người thắng. Chạm vào khối màu để nghe.",
    pickers: [
      { label: "Pick a record", labelVi: "Chọn kỷ lục", options: podium.map((p) => ({ label: p[0], image: img(p[2]), podium: p[10].map(img) })) },
      { label: "Compare", labelVi: "So sánh", options: [{ label: "two things" }, { label: "the winner" }] },
    ],
    rows: podium.flatMap((p, i) => [
      { pick: [i, 0], q: `[ask:Which] [be:is] [key:${p[4]}]?`, a: `[who:${p[6]}] [be:is] [key:${p[4]} than] [plain:${p[7]}].`, qVi: "Cái nào hơn?", aVi: p[8], image: img(p[2]), tag: p[4] },
      { pick: [i, 1], q: `[ask:What’s] [key:${p[5]}] [plain:${p[1]}]?`, a: `[who:${p[6]}] [be:is] [key:${p[5]}] [plain:${p[1]}].`, qVi: "Cái nào nhất?", aVi: p[9], image: img(p[2]), tag: p[5] },
    ]),
    legend: [["ask", "question word"], ["who", "the thing"], ["be", "is"], ["key", "-er than / the -est"], ["plain", "the rest"]],
    askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 72) ---------- */
    {
      id: "1", title: "Quiz time!", titleVi: "Giờ đố vui!", sub: "Places in nature, and Miss Rosa’s quiz", subVi: "Cảnh thiên nhiên và câu đố của cô Rosa",
      stop: img("mountain"), page: 72, cols: 4,
      words: [
        w("lake", "hồ", "lake", "Lake Baikal is a very deep lake.", "Hồ Baikal là một hồ rất sâu.", { zoom: [25, 55, 2] }),
        w("mountain", "núi", "mountain", "Mount Everest is the highest mountain in the world.", "Everest là ngọn núi cao nhất thế giới.", { zoom: [50, 20, 2.2] }),
        w("waterfall", "thác nước", "waterfall", "The waterfall is very high.", "Thác nước rất cao.", { zoom: [55, 55, 2.2] }),
        w("ocean", "đại dương", "ocean", "The Pacific Ocean is the widest ocean.", "Thái Bình Dương là đại dương rộng nhất.", { zoom: [50, 60, 2] }),
        w("wide", "rộng", "wide", "The river is very wide.", "Con sông rất rộng.", { zoom: [62, 30, 1.8] }),
        w("big", "to, lớn", "big", "An elephant is big.", "Con voi rất to.", { zoom: [25, 70, 2] }),
        w("deep", "sâu", "deep", "The lake is deep.", "Cái hồ sâu.", { zoom: [45, 75, 2.2] }),
        w("high", "cao", "high", "The mountain is high.", "Ngọn núi cao.", { zoom: [45, 28, 2] }),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask a quiz question", titleVi: "Hỏi một câu đố", formula: "What’s + the highest + mountain + in the world?",
          arrows: [["mountain", "the highest mountain", "Ngọn núi cao nhất → thêm the + -est."], ["ocean", "the widest ocean", "Đại dương rộng nhất."]],
          en: "Ask about the biggest, highest or fastest.", vi: "Hỏi về cái lớn nhất, cao nhất, nhanh nhất.", image: img("story-2"),
          examples: [["What’s the highest mountain in the world?", "Ngọn núi cao nhất thế giới là núi nào?"], ["What’s the widest ocean in the world?", "Đại dương rộng nhất thế giới là đại dương nào?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Answer the quiz", titleVi: "Trả lời câu đố", formula: "It’s + the Pacific Ocean!",
          arrows: [["What’s …?", "It’s …", "Hỏi What’s → đáp It’s."], ["It’s Mount Everest.", "Mount Everest.", "Có thể đáp ngắn, chỉ nói tên."]],
          en: "Answer with It’s, or just say the name.", vi: "Đáp bằng It’s, hoặc chỉ nói tên.", image: img("story-3"),
          examples: [["It’s the Pacific Ocean!", "Là Thái Bình Dương ạ!"], ["Mount Everest.", "Núi Everest ạ."]] },
        { step: "Step 3 · Right? · Đúng không?", title: "Say if it’s right", titleVi: "Nói đúng hay sai", formula: "That’s right! / No! + A mouse + isn’t + the fastest animal.",
          arrows: [["right answer", "That’s right!", "Đáp đúng → khen That’s right!"], ["is", "isn’t", "Đáp sai → dùng isn’t (không phải)."]],
          en: "Say That’s right! or No! and the right answer.", vi: "Nói That’s right! hoặc No! rồi nói đáp án đúng.", image: img("story-5"),
          examples: [["That’s right!", "Đúng rồi!"], ["A mouse isn’t the fastest animal.", "Chuột không phải con vật nhanh nhất."]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "Ask", build: [["[ask:What’s]", "cái gì là"], ["[key:the highest]", "cao nhất"], ["[plain:mountain]", "ngọn núi"], ["[plain:in the world]?", "trên thế giới"]], vi: "Ngọn núi cao nhất thế giới là núi nào?" },
        { step: 1, image: img("ocean"), top: "The widest", line: "[ask:What’s] [key:the widest] [plain:ocean] [plain:in the world]?", vi: "Đại dương rộng nhất thế giới là đại dương nào?" },
        { step: 2, image: img("story-3"), top: "Answer", build: [["[who:It|be:’s]", "nó là"], ["[plain:the Pacific Ocean]!", "Thái Bình Dương"]], vi: "Là Thái Bình Dương!" },
        { step: 2, pair: ["It’s", "It is"], vi: "It’s là cách nói ngắn của It is", say: "It’s. It is." },
        { step: 3, image: img("story-4"), top: "Right!", line: "[who:That|be:’s] [key:right]!", vi: "Đúng rồi!" },
        { step: 3, image: img("story-5"), top: "Not right", build: [["[who:A mouse]", "con chuột"], ["[be:isn’t]", "không phải là"], ["[key:the fastest] [plain:animal].", "con vật nhanh nhất"]], vi: "Chuột không phải con vật nhanh nhất." },
        { step: 3, image: img("cheetah"), ask: { q: "[ask:What’s] [key:the fastest] [plain:animal] [plain:in the world]?", a: "[who:It|be:’s] [plain:a cheetah]." }, vi: "Con vật nhanh nhất thế giới là con gì?", aVi: "Là báo săn." },
      ] },
      oops: { wrong: "What’s the high mountain in the world?", right: "What’s the highest mountain in the world?", tip: "In the world means the most: add the and -est.", tipVi: "“in the world” là nhất: thêm the và -est." },
    },

    /* ---------- Lesson 2 · Grammar (page 73) ---------- */
    {
      id: "2", title: "Bigger or the biggest?", titleVi: "To hơn hay to nhất?", sub: "Compare two things, then find the winner", subVi: "So sánh hai thứ, rồi tìm người thắng",
      stop: img("sandcastle-2"), page: 73, cols: 3,
      words: [
        w("long", "dài", "long", "The Nile is longer than the Volga.", "Sông Nile dài hơn sông Volga."),
        w("tall", "cao (người, con vật)", "tall", "Tom is the tallest boy.", "Tom là bạn trai cao nhất."),
        w("short", "thấp", "short", "Colin is the shortest boy.", "Colin là bạn trai thấp nhất."),
        w("fast", "nhanh", "fast", "Billy is the fastest boy.", "Billy là bạn trai nhanh nhất."),
        w("slow", "chậm", "slow", "Mice are slower than cheetahs.", "Chuột chậm hơn báo săn."),
        w("small", "nhỏ", "small", "Grapes are smaller than apples.", "Nho nhỏ hơn táo."),
      ],
      builder,
      grammar: { title: "Comparing", titleVi: "So sánh", steps: [
        { step: "Step 1 · Two things · Hai thứ", title: "Bigger than", titleVi: "… hơn …", formula: "thing 1 + is + adjective-er + than + thing 2",
          arrows: [["long", "longer", "So sánh hai thứ → thêm -er."], ["longer", "longer than", "Thêm than trước vật thứ hai."], ["wide", "wider", "Tính từ tận cùng bằng e → chỉ thêm -r."]],
          en: "Two things: add -er and than.", vi: "So sánh hai thứ: thêm -er và than.", images: [img("nile"), img("long")],
          examples: [["The Nile is longer than the Volga.", "Sông Nile dài hơn sông Volga."], ["The Pacific Ocean is wider than the Atlantic Ocean.", "Thái Bình Dương rộng hơn Đại Tây Dương."]] },
        { step: "Step 2 · The winner · Nhất", title: "The fastest", titleVi: "… nhất", formula: "the + adjective-est + noun + in the world",
          arrows: [["fast", "the fastest", "Nhất trong cả nhóm → the + -est."], ["wide", "the widest", "Tận cùng bằng e → chỉ thêm -st."]],
          en: "The winner: add the and -est.", vi: "Nhất: thêm the và -est.", images: [img("cheetah"), img("ocean")],
          examples: [["The fastest animal in the world is the cheetah.", "Con vật nhanh nhất thế giới là báo săn."], ["The Pacific Ocean is the widest ocean in the world.", "Thái Bình Dương là đại dương rộng nhất thế giới."]] },
        { step: "Step 3 · Spelling · Chính tả", title: "big → bigger → the biggest", titleVi: "Gấp đôi chữ cuối", formula: "big + g + er → bigger · big + g + est → the biggest",
          arrows: [["big", "bigger", "Một nguyên âm + một phụ âm cuối → gấp đôi phụ âm."], ["big", "the biggest", "big → biggest (hai chữ g)."]],
          en: "Short words like big: double the last letter.", vi: "Từ ngắn như big: gấp đôi chữ cái cuối.", images: [img("sandcastle-1"), img("sandcastle-2")],
          examples: [["My sandcastle is bigger than your sandcastle, Max!", "Lâu đài cát của mình to hơn của bạn, Max!"], ["Look, Amy! My sandcastle is the biggest!", "Nhìn này Amy! Lâu đài cát của mình to nhất!"], ["Russia is the biggest country in the world.", "Nga là nước lớn nhất thế giới."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Who is the fastest?", titleVi: "Hỏi ai nhất", formula: "Who / What + is + the + adjective-est? → name + is + the + adjective-est.",
          arrows: [["the fastest boy", "Who is the fastest boy?", "Hỏi người → Who; hỏi vật → What."], ["Billy", "Billy is the fastest boy.", "Đáp bằng cả câu."]],
          en: "Ask Who or What is the …-est.", vi: "Hỏi Who hoặc What … the …-est.", image: img("race"),
          examples: [["Who is the fastest boy? Billy is the fastest boy.", "Ai là bạn trai nhanh nhất? Billy."], ["Tom is the tallest boy.", "Tom là bạn trai cao nhất."]] },
      ], slides: [
        { step: 1, images: [img("nile"), img("long")], top: "Two rivers", build: [["[who:The Nile]", "sông Nile"], ["[be:is]", "thì"], ["[key:longer]", "dài hơn"], ["[key:than] [plain:the Volga].", "sông Volga"]], vi: "Sông Nile dài hơn sông Volga." },
        { step: 1, pair: ["long", "longer"], vi: "Thêm -er để so sánh hai thứ", say: "long. longer." },
        { step: 1, pair: ["wide", "wider"], vi: "Có e rồi → chỉ thêm r", say: "wide. wider." },
        { step: 2, image: img("cheetah"), top: "The winner", build: [["[who:The cheetah]", "báo săn"], ["[be:is]", "là"], ["[key:the fastest]", "nhanh nhất"], ["[plain:animal in the world].", "con vật trên thế giới"]], vi: "Báo săn là con vật nhanh nhất thế giới." },
        { step: 2, pair: ["fast", "the fastest"], vi: "Nhất → the + -est", say: "fast. the fastest." },
        { step: 2, bad: "The cheetah is fastest animal.", line: "[who:The cheetah] [be:is] [key:the fastest] [plain:animal].", vi: "Đừng quên the!" },
        { step: 3, images: [img("sandcastle-1"), img("sandcastle-2")], top: "big", line: "[key:big] → [key:bigger] → [key:the biggest]", vi: "Gấp đôi chữ g", say: "big. bigger. the biggest." },
        { step: 3, image: img("sandcastle-1"), top: "Amy’s castle", build: [["[who:My sandcastle]", "lâu đài cát của mình"], ["[be:is]", "thì"], ["[key:bigger than]", "to hơn"], ["[plain:your sandcastle, Max]!", "của bạn, Max"]], vi: "Lâu đài cát của mình to hơn của bạn, Max!" },
        { step: 3, bad: "Russia is the bigest country.", line: "[who:Russia] [be:is] [key:the biggest] [plain:country].", vi: "biggest có hai chữ g." },
        { step: 4, image: img("race"), top: "Ask", build: [["[ask:Who]", "ai"], ["[be:is]", "là"], ["[key:the fastest]", "nhanh nhất"], ["[plain:boy]?", "bạn trai"]], vi: "Ai là bạn trai nhanh nhất?" },
        { step: 4, image: img("race"), ask: { q: "[ask:Who] [be:is] [key:the tallest] [plain:boy]?", a: "[who:Tom] [be:is] [key:the tallest] [plain:boy]." }, vi: "Ai là bạn trai cao nhất?", aVi: "Tom là bạn trai cao nhất." },
        { step: 1, image: img("small"), ask: { q: "[who:Grapes] [be:are] [key:small → ?] [plain:than apples].", a: "[who:Grapes] [be:are] [key:smaller] [plain:than apples]." }, vi: "small → ?", aVi: "Nho nhỏ hơn táo." },
      ] },
      oops: { wrong: "My sandcastle is more big than your sandcastle.", right: "My sandcastle is bigger than your sandcastle.", tip: "Short words: add -er, never more.", tipVi: "Từ ngắn: thêm -er, không dùng more." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 74) ---------- */
    {
      id: "3", title: "My quiz", titleVi: "Câu đố của mình", sub: "Ask and answer about records, then sing", subVi: "Hỏi đáp về kỷ lục, rồi hát",
      stop: img("giraffe"), page: 74, cols: 5,
      words: [
        w("a grape", "quả nho", "grape", "A grape is small.", "Quả nho nhỏ."),
        w("an apple", "quả táo", "apple", "An apple is bigger than a grape.", "Quả táo to hơn quả nho."),
        w("a melon", "quả dưa hấu", "melon", "A melon is the biggest fruit.", "Dưa hấu là quả to nhất."),
        w("a car", "ô tô", "car", "A car is faster than a bike.", "Ô tô nhanh hơn xe đạp."),
        w("a plane", "máy bay", "plane", "A plane is the fastest.", "Máy bay nhanh nhất."),
        w("a train", "tàu hỏa", "train", "A train is fast.", "Tàu hỏa chạy nhanh."),
        w("a cat", "con mèo", "cat", "A cat is small.", "Con mèo nhỏ."),
        w("a giraffe", "hươu cao cổ", "giraffe", "A giraffe is the tallest animal.", "Hươu cao cổ là con vật cao nhất."),
        w("a lion", "sư tử", "lion", "A lion is taller than a cat.", "Sư tử cao hơn mèo."),
        w("a monkey", "con khỉ", "monkey", "The slowest animal is a monkey.", "Con vật chậm nhất là con khỉ."),
        w("a cheetah", "báo săn", "cheetah", "A cheetah is the fastest animal.", "Báo săn là con vật nhanh nhất."),
        w("a horse", "con ngựa", "horse", "A horse is faster than a monkey.", "Ngựa nhanh hơn khỉ."),
        w("the U.K.", "nước Anh", "uk-map", "The U.K. is the smallest of the three.", "Nước Anh nhỏ nhất trong ba nước."),
        w("the U.S.A.", "nước Mỹ", "usa-map", "The U.S.A. is bigger than Mexico.", "Mỹ lớn hơn Mexico."),
        w("Australia", "nước Úc", "australia-map", "Australia is bigger than the U.K.", "Úc lớn hơn Anh."),
      ],
      story: { title: "My quiz (song)", titleVi: "Câu đố của mình (bài hát)", right: ["Class"], panels: [
        { image: img("song"), alt: "Children sing in a row with hands behind their ears, a big globe behind them", lines: [
          ["Singer", "What’s the biggest country? Do you know? Do you know?", "Nước nào lớn nhất? Bạn có biết không?"],
          ["Singer", "What’s the highest mountain? Do you know?", "Núi nào cao nhất? Bạn có biết không?"],
          ["Class", "Listen to my quiz, listen to my quiz and tell me what the answer is!", "Nghe câu đố của mình, nghe câu đố và nói cho mình đáp án nhé!"]] },
        { image: img("song-2"), alt: "Children point at a globe: a big blue ocean and a tiny country", lines: [
          ["Class", "Do you know? Do you know? Do you know what the answer is?", "Bạn có biết không? Bạn có biết đáp án không?"],
          ["Singer", "What’s the biggest ocean? Do you know? Do you know?", "Đại dương nào lớn nhất? Bạn có biết không?"],
          ["Singer", "What’s the smallest country? Do you know?", "Nước nào nhỏ nhất? Bạn có biết không?"],
          ["Class", "Listen to my quiz, listen to my quiz and tell me what the answer is!", "Nghe câu đố của mình, nghe câu đố và nói cho mình đáp án nhé!"]] },
      ] },
      grammar: { title: "Ask and answer", titleVi: "Hỏi và đáp", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s the slowest animal?", titleVi: "Con vật nào chậm nhất?", formula: "What’s + the + adjective-est + noun?",
          arrows: [["slow", "the slowest", "Hỏi cái nhất → the + -est."], ["animal", "the slowest animal?", "Đặt danh từ sau tính từ."]],
          en: "Ask about the winner of a group.", vi: "Hỏi về cái nhất trong nhóm.", images: [img("monkey"), img("cheetah"), img("horse")],
          examples: [["What’s the slowest animal?", "Con vật nào chậm nhất?"], ["What’s the biggest fruit?", "Quả nào to nhất?"]] },
        { step: "Step 2 · Answer · Đáp", title: "A monkey!", titleVi: "Con khỉ!", formula: "a / an + noun!",
          arrows: [["monkey", "a monkey", "Một con vật → thêm a."], ["apple", "an apple", "Bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Answer short: a or an and the thing.", vi: "Đáp ngắn: a hoặc an và tên vật.", images: [img("grape"), img("apple"), img("melon")],
          examples: [["A monkey!", "Con khỉ!"], ["A melon!", "Quả dưa hấu!"]] },
        { step: "Step 3 · Write · Viết", title: "Write the sentence", titleVi: "Viết cả câu", formula: "The + adjective-est + noun + is + a / an + noun.",
          arrows: [["A monkey!", "The slowest animal is a monkey.", "Viết cả câu: The …-est … is …"], ["slowest", "tallest", "Đổi tính từ, đổi đáp án: a giraffe."]],
          en: "Write it as a whole sentence.", vi: "Viết thành câu đầy đủ.", images: [img("cat"), img("giraffe"), img("lion")],
          examples: [["The slowest animal is a monkey.", "Con vật chậm nhất là con khỉ."], ["The tallest animal is a giraffe.", "Con vật cao nhất là hươu cao cổ."], ["The fastest transportation is a plane.", "Phương tiện nhanh nhất là máy bay."]] },
      ], slides: [
        { step: 1, images: [img("monkey"), img("cheetah"), img("horse")], top: "Ask", build: [["[ask:What’s]", "cái gì là"], ["[key:the slowest]", "chậm nhất"], ["[plain:animal]?", "con vật"]], vi: "Con vật nào chậm nhất?" },
        { step: 2, image: img("monkey"), top: "Answer", line: "[plain:A monkey]!", vi: "Con khỉ!" },
        { step: 2, pair: ["a melon", "an apple"], vi: "a hay an? an trước a, e, i, o, u", say: "a melon. an apple." },
        { step: 3, image: img("monkey"), top: "Write it", build: [["[who:The slowest animal]", "con vật chậm nhất"], ["[be:is]", "là"], ["[plain:a monkey].", "con khỉ"]], vi: "Con vật chậm nhất là con khỉ." },
        { step: 3, bad: "The slowest animal is monkey.", line: "[who:The slowest animal] [be:is] [plain:a monkey].", vi: "Đừng quên a." },
        { step: 1, images: [img("cat"), img("giraffe"), img("lion")], ask: { q: "[ask:What’s] [key:the tallest] [plain:animal]?", a: "[plain:A giraffe]!" }, vi: "Con vật nào cao nhất?", aVi: "Hươu cao cổ!" },
        { step: 3, images: [img("car"), img("plane"), img("train")], ask: { q: "[who:The fastest transportation] [be:is] [plain:…]", a: "[who:The fastest transportation] [be:is] [plain:a plane]." }, vi: "Phương tiện nhanh nhất là gì?", aVi: "Phương tiện nhanh nhất là máy bay." },
      ] },
      oops: { right: "Listen to my quiz and tell me what the answer is!", rightVi: "Nghe câu đố của mình và nói cho mình đáp án nhé!", tip: "Make your own quiz: ask a friend What’s the …-est …?", tipVi: "Tự làm câu đố: hỏi bạn What’s the …-est …?" },
    },

    /* ---------- Lesson 4 · Phonics (page 75) ---------- */
    {
      id: "4", title: "nd, nt, mp", titleVi: "Âm cuối nd, nt, mp", sub: "Hear the last two letters", subVi: "Nghe hai chữ cái cuối",
      stop: img("tent"), page: 75, cols: 3,
      words: [
        w("hand", "bàn tay", "hand", "Wave your hand.", "Vẫy tay nào.", { tag: "nd" }),
        w("pond", "cái ao", "pond", "We sit by the pond.", "Chúng mình ngồi bên ao.", { tag: "nd" }),
        w("plant", "cây (trồng)", "plant", "We look at the plants.", "Chúng mình ngắm cây cỏ.", { tag: "nt" }),
        w("tent", "cái lều", "tent", "We put up the tent.", "Chúng mình dựng lều.", { tag: "nt" }),
        w("lamp", "cái đèn", "lamp", "We light the lamp.", "Chúng mình thắp đèn.", { tag: "mp" }),
        w("camp", "khu cắm trại", "camp", "At the big, big camp.", "Ở khu cắm trại thật lớn.", { tag: "mp" }),
      ],
      story: { title: "The chant", titleVi: "Bài đồng dao", right: [], panels: [
        { image: img("chant-1"), alt: "Amy and her aunt put up an orange tent at night by a glowing lamp", lines: [
          ["Chant", "We put up the tent at the big, big camp.", "Chúng mình dựng lều ở khu cắm trại thật lớn."],
          ["Chant", "We hear the wind. We light the lamp.", "Chúng mình nghe gió. Chúng mình thắp đèn."]] },
        { image: img("chant-2"), alt: "Amy and her aunt sit on a log by a small pond with plants", lines: [
          ["Chant", "We sit by the pond. We look at the plants.", "Chúng mình ngồi bên ao. Chúng mình ngắm cây cỏ."],
          ["Chant", "We’re happy together, just me and my aunt.", "Chúng mình vui vẻ bên nhau, chỉ mình và dì mình."]] },
      ] },
      grammar: { kind: "talk", title: "Sounds", titleVi: "Âm", steps: [
        { step: "Step 1 · nd", title: "Words that end in nd", titleVi: "Từ tận cùng bằng nd", formula: "word + nd: ha + nd → hand",
          arrows: [["ha", "hand", "Nghe /nd/ ở cuối từ."], ["po", "pond", "pond, wind, sand"]],
          en: "Say the n and the d together.", vi: "Đọc liền n và d.", images: [img("hand"), img("pond")],
          examples: [["hand", "bàn tay"], ["pond", "cái ao"], ["We hear the wind.", "Chúng mình nghe gió."]] },
        { step: "Step 2 · nt", title: "Words that end in nt", titleVi: "Từ tận cùng bằng nt", formula: "word + nt: te + nt → tent",
          arrows: [["te", "tent", "Nghe /nt/ ở cuối từ."], ["pla", "plant", "plant, aunt, ant"]],
          en: "Say the n and the t together.", vi: "Đọc liền n và t.", images: [img("plant"), img("tent")],
          examples: [["tent", "cái lều"], ["plant", "cây"], ["Just me and my aunt.", "Chỉ mình và dì mình."]] },
        { step: "Step 3 · mp", title: "Words that end in mp", titleVi: "Từ tận cùng bằng mp", formula: "word + mp: la + mp → lamp",
          arrows: [["la", "lamp", "Nghe /mp/: môi khép lại."], ["ca", "camp", "camp, jump, stamp"]],
          en: "Close your lips for m, then p.", vi: "Khép môi đọc m rồi bật p.", images: [img("lamp"), img("camp")],
          examples: [["lamp", "cái đèn"], ["camp", "khu cắm trại"], ["At the big, big camp.", "Ở khu cắm trại thật lớn."]] },
      ], slides: [
        { step: 1, image: img("hand"), top: "nd", build: [["[plain:ha]", "ha"], ["[key:nd]", "nd"]], vi: "hand: bàn tay", say: "hand. n d. hand." },
        { step: 1, image: img("pond"), top: "nd", line: "[plain:po|key:nd]", vi: "pond: cái ao", say: "pond" },
        { step: 2, image: img("tent"), top: "nt", build: [["[plain:te]", "te"], ["[key:nt]", "nt"]], vi: "tent: cái lều", say: "tent. n t. tent." },
        { step: 2, image: img("plant"), top: "nt", line: "[plain:pla|key:nt]", vi: "plant: cây", say: "plant" },
        { step: 3, image: img("lamp"), top: "mp", build: [["[plain:la]", "la"], ["[key:mp]", "mp"]], vi: "lamp: cái đèn", say: "lamp. m p. lamp." },
        { step: 3, image: img("camp"), top: "mp", line: "[plain:ca|key:mp]", vi: "camp: khu cắm trại", say: "camp" },
        { step: 3, image: img("stamp"), ask: { q: "[plain:sta|key:? ?]", a: "[plain:sta|key:mp]" }, vi: "nd, nt hay mp?", aVi: "stamp: tem thư", say: "stamp" },
      ] },
      oops: { right: "We put up the tent at the big, big camp.", rightVi: "Chúng mình dựng lều ở khu cắm trại thật lớn.", tip: "Say the last two letters clearly: te-nt, ca-mp.", tipVi: "Đọc rõ hai chữ cái cuối: te-nt, ca-mp." },
    },

    /* ---------- Lesson 5 · Reading (page 76) ---------- */
    {
      id: "5", title: "World records", titleVi: "Kỷ lục thế giới", sub: "Read four amazing facts", subVi: "Đọc bốn sự thật thú vị",
      stop: img("bridge"), page: 76, cols: 3,
      reading: { title: "World Records", parts: [
        { name: "The Ggantija temples", en: "These buildings are called the Ggantija temples. They are more than 5,500 years old! They are the oldest buildings in the world.", vi: "Những công trình này là đền Ggantija. Chúng có hơn 5.500 năm tuổi! Đây là những công trình lâu đời nhất thế giới." },
        { name: "Russia", en: "Russia is the biggest country in the world. It is 6,601,670 square miles! That is about 11% of all the land on Earth! Russia is in Europe and Asia.", vi: "Nga là nước lớn nhất thế giới, rộng 6.601.670 dặm vuông, khoảng 11% đất liền trên Trái Đất! Nga nằm ở châu Âu và châu Á." },
        { name: "Lake Pontchartrain", en: "The longest bridges in the world are the two bridges over Lake Pontchartrain in the U.S.A. The bridges are nearly 24 miles long. You can’t see land from the middle of the bridges!", vi: "Những cây cầu dài nhất thế giới là hai cây cầu bắc qua hồ Pontchartrain ở Mỹ, dài gần 24 dặm. Đứng giữa cầu không nhìn thấy đất liền!" },
        { name: "The Nile", en: "The longest river in the world is the Nile. The Nile is more than 4,000 miles long. The Nile flows through nine countries in Africa. The last country is Egypt. From Egypt, it flows into a sea.", vi: "Con sông dài nhất thế giới là sông Nile, dài hơn 4.000 dặm, chảy qua chín nước ở châu Phi. Nước cuối cùng là Ai Cập, rồi sông chảy ra biển." },
      ] },
      words: [
        w("building", "tòa nhà, công trình", "building", "These buildings are the oldest in the world.", "Những công trình này lâu đời nhất thế giới."),
        w("country", "đất nước", "country", "Russia is the biggest country in the world.", "Nga là nước lớn nhất thế giới."),
        w("bridge", "cây cầu", "bridge", "The bridges are nearly 24 miles long.", "Những cây cầu dài gần 24 dặm."),
        w("river", "con sông", "river", "The Nile is the longest river in the world.", "Sông Nile là con sông dài nhất thế giới."),
        w("old", "cũ, lâu đời", "old", "The temples are more than 5,500 years old.", "Các đền thờ có hơn 5.500 năm tuổi."),
        w("long", "dài", "long-road", "The Nile is more than 4,000 miles long.", "Sông Nile dài hơn 4.000 dặm."),
      ],
      story: { title: "World Records", titleVi: "Kỷ lục thế giới", right: [], panels: [
        { image: img("ggantija"), alt: "The huge old stone walls of the Ggantija temples on the island of Gozo", lines: [
          ["Fact", "These buildings are called the Ggantija temples. They are more than 5,500 years old! They are the oldest buildings in the world.", "Những công trình này là đền Ggantija. Chúng có hơn 5.500 năm tuổi! Đây là những công trình lâu đời nhất thế giới."]] },
        { image: img("russia"), alt: "A world map with Russia coloured orange", lines: [
          ["Fact", "Russia is the biggest country in the world. It is 6,601,670 square miles! That is about 11% of all the land on Earth! Russia is in Europe and Asia.", "Nga là nước lớn nhất thế giới, rộng 6.601.670 dặm vuông, khoảng 11% đất liền trên Trái Đất! Nga nằm ở châu Âu và châu Á."]] },
        { image: img("pontchartrain"), alt: "Two long bridges across Lake Pontchartrain, going to the horizon", lines: [
          ["Fact", "The longest bridges in the world are the two bridges over Lake Pontchartrain in the U.S.A. The bridges are nearly 24 miles long. You can’t see land from the middle of the bridges!", "Những cây cầu dài nhất thế giới là hai cây cầu bắc qua hồ Pontchartrain ở Mỹ, dài gần 24 dặm. Đứng giữa cầu không nhìn thấy đất liền!"]] },
        { image: img("nile"), alt: "The wide river Nile with sailing boats and palm trees", lines: [
          ["Fact", "The longest river in the world is the Nile. The Nile is more than 4,000 miles long. The Nile flows through nine countries in Africa. The last country is Egypt. From Egypt, it flows into a sea.", "Con sông dài nhất thế giới là sông Nile, dài hơn 4.000 dặm, chảy qua chín nước ở châu Phi. Nước cuối cùng là Ai Cập, rồi sông chảy ra biển."]] },
      ] },
      grammar: { title: "Talking about records", titleVi: "Nói về kỷ lục", steps: [
        { step: "Step 1 · The record · Kỷ lục", title: "The oldest, the longest", titleVi: "Lâu đời nhất, dài nhất", formula: "the + adjective-est + noun + in the world",
          arrows: [["old", "the oldest buildings", "Lâu đời nhất → the oldest."], ["long", "the longest river", "Dài nhất → the longest."]],
          en: "A world record is the …-est in the world.", vi: "Kỷ lục thế giới là cái …-est nhất thế giới.", images: [img("ggantija"), img("nile")],
          examples: [["They are the oldest buildings in the world.", "Đây là những công trình lâu đời nhất thế giới."], ["The longest river in the world is the Nile.", "Con sông dài nhất thế giới là sông Nile."]] },
        { step: "Step 2 · How long? · Dài bao nhiêu?", title: "Say the size", titleVi: "Nói kích thước", formula: "number + miles + long / years + old",
          arrows: [["4,000 miles", "more than 4,000 miles long", "Hơn → more than; dài → long ở cuối."], ["5,500 years", "5,500 years old", "Tuổi → years old."]],
          en: "Put long or old after the number.", vi: "Đặt long hoặc old sau con số.", images: [img("long-road"), img("old")],
          examples: [["The Nile is more than 4,000 miles long.", "Sông Nile dài hơn 4.000 dặm."], ["They are more than 5,500 years old!", "Chúng có hơn 5.500 năm tuổi!"], ["The bridges are nearly 24 miles long.", "Những cây cầu dài gần 24 dặm."]] },
        { step: "Step 3 · Where? · Ở đâu?", title: "Say where it is", titleVi: "Nói nó ở đâu", formula: "thing + is + in + place",
          arrows: [["Russia", "Russia is in Europe and Asia.", "Ở châu lục hay nước nào → in + nơi."], ["the bridges", "in the U.S.A.", "in + tên nước."]],
          en: "Use in with a country or a continent.", vi: "Dùng in với tên nước hoặc châu lục.", images: [img("russia"), img("pontchartrain")],
          examples: [["Russia is in Europe and Asia.", "Nga nằm ở châu Âu và châu Á."], ["The bridges are in the U.S.A.", "Những cây cầu ở Mỹ."]] },
      ], slides: [
        { step: 1, image: img("ggantija"), top: "Oldest", build: [["[who:They]", "chúng"], ["[be:are]", "là"], ["[key:the oldest]", "lâu đời nhất"], ["[plain:buildings in the world].", "công trình trên thế giới"]], vi: "Đây là những công trình lâu đời nhất thế giới." },
        { step: 1, image: img("nile"), top: "Longest", line: "[who:The Nile] [be:is] [key:the longest] [plain:river in the world].", vi: "Sông Nile là con sông dài nhất thế giới." },
        { step: 2, image: img("nile"), top: "How long?", build: [["[who:The Nile] [be:is]", "sông Nile"], ["[plain:more than 4,000 miles]", "hơn 4.000 dặm"], ["[key:long].", "dài"]], vi: "Sông Nile dài hơn 4.000 dặm." },
        { step: 2, bad: "The Nile is long 4,000 miles.", line: "[who:The Nile] [be:is] [plain:4,000 miles] [key:long].", vi: "long đứng sau con số." },
        { step: 3, image: img("russia"), top: "Where?", line: "[who:Russia] [be:is] [key:in] [plain:Europe and Asia].", vi: "Nga nằm ở châu Âu và châu Á." },
        { step: 3, image: img("pontchartrain"), ask: { q: "[ask:Where] [be:are] [key:the longest] [plain:bridges]?", a: "[who:They|be:’re] [key:in] [plain:the U.S.A.]" }, vi: "Những cây cầu dài nhất ở đâu?", aVi: "Ở Mỹ." },
      ] },
      oops: { wrong: "The Nile is the most long river.", right: "The Nile is the longest river.", tip: "long → the longest. No most.", tipVi: "long → the longest, không dùng most." },
    },

    /* ---------- Lesson 6 · Listening, speaking and writing (page 77) ---------- */
    {
      id: "6", title: "Lakes, rivers and mountains", titleVi: "Hồ, sông và núi", sub: "Listen, ask about countries, and say how often", subVi: "Nghe, hỏi về các nước và nói mức độ thường xuyên",
      stop: img("spain"), page: 77, cols: 4,
      words: [
        w("Spain", "Tây Ban Nha", "spain", "The biggest lake in Spain is Lake Sanabria.", "Hồ lớn nhất Tây Ban Nha là hồ Sanabria."),
        w("Egypt", "Ai Cập", "egypt", "The longest river in Egypt is the Nile.", "Sông dài nhất Ai Cập là sông Nile."),
        w("Brazil", "Bra-xin", "brazil", "The longest river in Brazil is the Amazon.", "Sông dài nhất Bra-xin là sông Amazon."),
        w("the U.K.", "nước Anh", "uk", "The highest mountain in the U.K. is Ben Nevis.", "Núi cao nhất nước Anh là Ben Nevis."),
        w("always", "luôn luôn", "always", "I always go to the shopping mall.", "Mình luôn đi trung tâm mua sắm."),
        w("sometimes", "thỉnh thoảng", "sometimes", "I sometimes go to the shopping mall.", "Thỉnh thoảng mình đi trung tâm mua sắm."),
        w("never", "không bao giờ", "never", "I never go to the shopping mall.", "Mình không bao giờ đi trung tâm mua sắm."),
      ],
      grammar: { title: "Countries and how often", titleVi: "Các nước và mức độ thường xuyên", steps: [
        { step: "Step 1 · In a country · Trong một nước", title: "The biggest lake in Spain", titleVi: "Hồ lớn nhất Tây Ban Nha", formula: "What’s + the + adjective-est + place + in + country? → place name.",
          arrows: [["in the world", "in Spain", "Hỏi trong một nước → in + tên nước."], ["big lake", "the biggest lake", "the + -est."]],
          en: "Ask about one country with in.", vi: "Hỏi về một nước: dùng in + tên nước.", images: [img("spain"), img("lake")],
          examples: [["What’s the biggest lake in Spain? Lake Sanabria.", "Hồ lớn nhất Tây Ban Nha là hồ nào? Hồ Sanabria."], ["What’s the longest river in Spain? The Tagus.", "Sông dài nhất Tây Ban Nha là sông nào? Sông Tagus."], ["What’s the highest mountain in Spain? Mount Teide.", "Núi cao nhất Tây Ban Nha là núi nào? Núi Teide."]] },
        { step: "Step 2 · How often · Bao lâu một lần", title: "always, sometimes, never", titleVi: "Trạng từ tần suất", formula: "I + always / sometimes / never + verb",
          arrows: [["I go", "I always go", "Trạng từ tần suất đứng trước động từ."], ["I go", "I never go", "never = không bao giờ."]],
          en: "Put the adverb before the verb.", vi: "Đặt trạng từ trước động từ.", images: [img("always"), img("never")],
          examples: [["I always go to the shopping mall.", "Mình luôn đi trung tâm mua sắm."], ["I never go to the shopping mall.", "Mình không bao giờ đi trung tâm mua sắm."], ["She sometimes plays chess.", "Thỉnh thoảng bạn ấy chơi cờ vua."]] },
        { step: "Step 3 · Sometimes moves · sometimes đổi chỗ", title: "Sometimes at the start or end", titleVi: "sometimes ở đầu hoặc cuối câu", formula: "Sometimes + I go … / I go … + sometimes",
          arrows: [["I sometimes go", "Sometimes I go", "sometimes có thể đứng đầu câu."], ["I sometimes go", "I go … sometimes.", "… hoặc cuối câu."], ["Alison cooks never.", "Alison never cooks.", "always và never luôn đứng trước động từ."]],
          en: "Sometimes can move. Always and never stay before the verb.", vi: "sometimes đổi chỗ được; always và never luôn đứng trước động từ.", image: img("sometimes"),
          examples: [["Sometimes I go to the shopping mall.", "Thỉnh thoảng mình đi trung tâm mua sắm."], ["I go to the shopping mall sometimes.", "Mình đi trung tâm mua sắm thỉnh thoảng."]] },
      ], slides: [
        { step: 1, image: img("spain"), top: "In Spain", build: [["[ask:What’s]", "cái gì là"], ["[key:the biggest]", "lớn nhất"], ["[plain:lake]", "hồ"], ["[key:in] [plain:Spain]?", "ở Tây Ban Nha"]], vi: "Hồ lớn nhất Tây Ban Nha là hồ nào?" },
        { step: 1, image: img("lake"), top: "Answer", line: "[plain:Lake Sanabria].", vi: "Hồ Sanabria." },
        { step: 2, image: img("always"), top: "Always", build: [["[who:I]", "mình"], ["[key:always]", "luôn luôn"], ["[be:go]", "đi"], ["[plain:to the shopping mall].", "đến trung tâm mua sắm"]], vi: "Mình luôn đi trung tâm mua sắm." },
        { step: 2, bad: "Alison cooks never.", line: "[who:Alison] [key:never] [be:cooks].", vi: "never đứng trước động từ." },
        { step: 3, image: img("sometimes"), top: "Sometimes", line: "[key:Sometimes] [who:I] [be:go] [plain:to the shopping mall].", vi: "sometimes có thể đứng đầu câu." },
        { step: 3, bad: "Always I go swimming on Saturdays.", line: "[who:I] [key:always] [be:go] [plain:swimming on Saturdays].", vi: "always không đứng đầu câu." },
        { step: 1, image: img("egypt"), ask: { q: "[ask:What’s] [key:the longest] [plain:river] [key:in] [plain:Egypt]?", a: "[plain:The Nile]." }, vi: "Sông dài nhất Ai Cập là sông nào?", aVi: "Sông Nile." },
      ] },
      oops: { wrong: "The boys play soccer always.", right: "The boys always play soccer.", tip: "always goes before the verb.", tipVi: "always đứng trước động từ." },
    },
  ];

  /* questions: about 10 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "What’s this?", ["a waterfall", "a lake", "an ocean"], { image: img("waterfall"), hint: "Water falls down the rocks." });
  mc("l1-02", "1", "What’s this?", ["a mountain", "a waterfall", "a lake"], { image: img("mountain"), hint: "It is very high." });
  mc("l1-03", "1", "What’s the highest mountain in the world?", ["Mount Everest", "Mount Teide", "Ben Nevis"], { image: img("story-2"), hint: "Max knows the answer." });
  mc("l1-04", "1", "What’s the widest ocean in the world?", ["the Pacific Ocean", "the Atlantic Ocean", "Lake Baikal"], { image: img("story-3"), hint: "Read panel 3." });
  mc("l1-05", "1", "What’s the fastest animal in the world?", ["a cheetah", "a mouse", "a horse"], { image: img("cheetah"), hint: "The teacher says it." });
  tf("l1-06", "1", "Amy says the fastest animal is a mouse.", true, { image: img("story-4"), hint: "Read panel 4." });
  tf("l1-07", "1", "Max answers all the questions wrong.", false, { hint: "The teacher says, “That’s right!”" });
  mc("l1-08", "1", "Who is the fastest student in the class?", ["Amy", "Max", "the teacher"], { image: img("story-6"), hint: "She runs after the mouse." });
  mc("l1-09", "1", "The lake is very ___. You can’t see the bottom.", ["deep", "high", "wide"], { image: img("deep"), hint: "It goes down and down." });
  scramble("l1-10", "1", "What’s the highest mountain in the world?", { hint: "Start with What’s." });

  mc("l2-01", "2", "The U.S.A. is ___ than Mexico.", ["bigger", "biger", "the biggest"], { hint: "big → double the g." });
  mc("l2-02", "2", "Mount Everest is the ___ mountain in the world.", ["highest", "higher", "high"], { image: img("mountain"), hint: "in the world → -est." });
  mc("l2-03", "2", "Cars are ___ than bikes.", ["faster", "fastest", "fast"], { image: img("car"), hint: "Two things → -er." });
  mc("l2-04", "2", "Grapes are ___ than apples.", ["smaller", "smallest", "small"], { image: img("small"), hint: "Two things → -er." });
  mc("l2-05", "2", "Lake Baikal is the ___ lake in the world.", ["deepest", "deeper", "deep"], { image: img("deep"), hint: "in the world → -est." });
  mc("l2-06", "2", "Mice are ___ than cheetahs.", ["slower", "slowest", "slow"], { image: img("slow"), hint: "Two things → -er." });
  tf("l2-07", "2", "Billy is the fastest boy.", true, { image: img("race"), hint: "Billy is first in the race." });
  tf("l2-08", "2", "Colin is faster than Tom.", false, { image: img("race"), hint: "Colin is last." });
  tf("l2-09", "2", "Tom is the tallest boy.", true, { image: img("race"), hint: "Look at their heights." });
  blank("l2-10", "2", "My sandcastle is the ___! (big)", "biggest", [], { image: img("sandcastle-2"), hint: "big → the biggest (two g’s)." });
  blank("l2-11", "2", "The Pacific Ocean is ___ than the Atlantic Ocean. (wide)", "wider", [], { image: img("ocean"), hint: "wide ends in e: add r." });

  mc("l3-01", "3", "What’s the biggest fruit?", ["a melon", "an apple", "a grape"], { image: img("melon"), hint: "It is round and very big." });
  mc("l3-02", "3", "What’s the fastest transportation?", ["a plane", "a car", "a train"], { image: img("plane"), hint: "It flies." });
  mc("l3-03", "3", "What’s the tallest animal?", ["a giraffe", "a lion", "a cat"], { image: img("giraffe"), hint: "It has a very long neck." });
  mc("l3-04", "3", "What’s the slowest animal?", ["a monkey", "a cheetah", "a horse"], { image: img("monkey"), hint: "Read the speech bubble." });
  mc("l3-05", "3", "Which country is the smallest?", ["the U.K.", "the U.S.A.", "Australia"], { image: img("uk-map"), hint: "Look at the three maps." });
  mc("l3-06", "3", "___ apple", ["an", "a", "the"], { image: img("apple"), hint: "apple starts with a." });
  tf("l3-07", "3", "A lion is taller than a giraffe.", false, { image: img("lion"), hint: "The giraffe has a long neck." });
  tf("l3-08", "3", "In the song, the singer asks about the biggest ocean.", true, { image: img("song-2"), hint: "Verse 3." });
  mc("l3-09", "3", "In the song: Listen to my ___ …", ["quiz", "song", "map"], { image: img("song"), hint: "The song’s title." });
  scramble("l3-10", "3", "The slowest animal is a monkey.", { image: img("monkey"), hint: "Start with The." });

  mc("l4-01", "4", "hand: what’s the end?", ["nd", "nt", "mp"], { image: img("hand"), hint: "ha-nd" });
  mc("l4-02", "4", "tent: what’s the end?", ["nt", "nd", "mp"], { image: img("tent"), hint: "te-nt" });
  mc("l4-03", "4", "lamp: what’s the end?", ["mp", "nt", "nd"], { image: img("lamp"), hint: "la-mp" });
  mc("l4-04", "4", "Which word ends in nd?", ["pond", "plant", "camp"], { image: img("pond"), hint: "po-nd" });
  mc("l4-05", "4", "Which word ends in mp?", ["camp", "tent", "hand"], { image: img("camp"), hint: "ca-mp" });
  mc("l4-06", "4", "stamp: what’s the end?", ["mp", "nd", "nt"], { image: img("stamp"), hint: "sta-mp" });
  mc("l4-07", "4", "sand: what’s the end?", ["nd", "nt", "mp"], { image: img("sand"), hint: "sa-nd" });
  mc("l4-08", "4", "In the chant: We light the ___.", ["lamp", "camp", "tent"], { image: img("chant-1"), hint: "It gives light." });
  tf("l4-09", "4", "In the chant, they sit by the pond.", true, { image: img("chant-2"), hint: "Line 5." });
  blank("l4-10", "4", "We put up the te___.", "nt", [], { image: img("tent"), hint: "nd, nt or mp?" });

  mc("l5-01", "5", "What are the oldest buildings in the world?", ["the Ggantija temples", "the Lake Pontchartrain bridges", "buildings in Russia"], { image: img("ggantija"), hint: "Fact 1." });
  mc("l5-02", "5", "How old are the Ggantija temples?", ["more than 5,500 years old", "24 years old", "4,000 years old"], { image: img("ggantija"), hint: "Fact 1." });
  mc("l5-03", "5", "What is the biggest country in the world?", ["Russia", "Egypt", "the U.S.A."], { image: img("russia"), hint: "Fact 2." });
  mc("l5-04", "5", "Where is Lake Pontchartrain?", ["in the U.S.A.", "in Egypt", "in Russia"], { image: img("pontchartrain"), hint: "Fact 3." });
  mc("l5-05", "5", "How long is the Nile?", ["more than 4,000 miles", "nearly 24 miles", "5,500 miles"], { image: img("nile"), hint: "Fact 4." });
  tf("l5-06", "5", "You can see land from the middle of the bridges.", false, { image: img("pontchartrain"), hint: "“You can’t see land …”" });
  tf("l5-07", "5", "Russia is in Europe and Asia.", true, { image: img("russia"), hint: "Fact 2." });
  tf("l5-08", "5", "The last country of the Nile is Egypt.", true, { image: img("nile"), hint: "Fact 4." });
  mc("l5-09", "5", "The Nile …", ["is the longest river in the world.", "is the biggest country in the world.", "are the oldest buildings in the world."], { hint: "A river." });
  blank("l5-10", "5", "The bridges are nearly 24 miles ___.", "long", [], { image: img("bridge"), hint: "How long?" });

  mc("l6-01", "6", "What’s the biggest lake in Spain?", ["Lake Sanabria", "Lake Nasser", "Loch Neagh"], { image: img("spain"), hint: "Look at the table." });
  mc("l6-02", "6", "What’s the longest river in Spain?", ["the Tagus", "the Nile", "the Amazon"], { image: img("spain"), hint: "Look at the table." });
  mc("l6-03", "6", "What’s the highest mountain in Spain?", ["Mount Teide", "Ben Nevis", "Fog Peak"], { image: img("spain"), hint: "Look at the table." });
  mc("l6-04", "6", "What’s the longest river in Brazil?", ["the Amazon", "the Severn", "the Tagus"], { image: img("brazil"), hint: "A very big river in the rainforest." });
  mc("l6-05", "6", "What’s the highest mountain in the U.K.?", ["Ben Nevis", "Mount Catherine", "Mount Teide"], { image: img("uk"), hint: "It is in Scotland." });
  mc("l6-06", "6", "Which sentence is right?", ["She sometimes plays chess.", "She plays sometimes chess.", "She plays chess always."], { hint: "Before the verb, or at the start or end." });
  mc("l6-07", "6", "Which sentence is right?", ["They never eat Italian food.", "They eat never Italian food.", "Never they eat Italian food."], { hint: "never goes before the verb." });
  tf("l6-08", "6", "“Alison cooks never.” is correct.", false, { image: img("never"), hint: "Alison never cooks." });
  tf("l6-09", "6", "“You watch DVDs sometimes.” is correct.", true, { image: img("sometimes"), hint: "sometimes can go at the end." });
  scramble("l6-10", "6", "I always go to Lake Sanabria on vacation.", { image: img("lake"), hint: "always goes before go." });

  mc("mx-01", "mix", "What’s this?", ["a bridge", "a river", "a building"], { image: img("bridge"), hint: "Lesson 5." });
  mc("mx-02", "mix", "A giraffe is ___ than a lion.", ["taller", "the tallest", "tall"], { image: img("giraffe"), hint: "Two animals → -er." });
  mc("mx-03", "mix", "What’s the ___ animal in the world? A cheetah.", ["fastest", "faster", "fast"], { image: img("cheetah"), hint: "in the world → -est." });
  tf("mx-04", "mix", "Mount Everest is the highest mountain in the world.", true, { image: img("mountain"), hint: "The quiz." });
  mc("mx-05", "mix", "camp, lamp, stamp: what’s the end?", ["mp", "nd", "nt"], { image: img("camp"), hint: "Lesson 4." });
  scramble("mx-06", "mix", "Russia is the biggest country in the world.", { image: img("russia"), hint: "Start with Russia." });

  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["2", 3], ["3", 2], ["3", 4], ["3", 7], ["3", 10], ["4", 3], ["5", 2], ["5", 3]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff3-unit9-record-quiz", title: "Record Quiz Show", titleWords: ["Record", "Quiz Show"], course: "Family and Friends 3 · Unit 9", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "a TV quiz show studio about record breakers: Miss Rosa hosts, and the player is the contestant who plays six rounds in the spotlights",
      navigation: "a row of six contestant buzzers, one per round, each with a gold bulb that comes on once its cards are listened to; then the final round, the card bank and the games",
      signature: "the Record Podium: pick a record and three things stand on a gold, silver and bronze podium while the sentence builds (bigger than / the biggest); the final round lights a 12-bulb scoreboard",
      fonts: ["Paytone One", "Mulish", "Mali"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["studio spotlights", "buzzers", "scoreboard bulbs", "podium steps", "quiz cards"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A bright TV quiz studio with spotlights, three contestant podiums with buzzers and a big screen showing a mountain, a waterfall and a cheetah",
      line: "Play six rounds of the world record quiz and light up the scoreboard.", lineVi: "Chơi sáu vòng đố kỷ lục thế giới và thắp sáng bảng điểm.", start: "Start round 1", focus: "50% 45%" },
    guide: { name: "Miss Rosa", image: img("host"), alt: "Miss Rosa, the quiz host, holding quiz cards and a microphone",
      hello: "Hello! I have a quiz for you today! Press your buzzer and tell me what the answer is!", helloVi: "Chào em! Hôm nay cô có một câu đố! Bấm chuông và nói cho cô đáp án nhé!" },
    lessons,
    final: {
      intro: "The final round! Twelve bulbs on the scoreboard are dark. Answer right to light each one.",
      introVi: "Vòng chung kết! Mười hai bóng đèn trên bảng điểm còn tối. Trả lời đúng để thắp sáng từng bóng.",
      summary: [
        { lesson: "Quiz time!", lessonVi: "Giờ đố vui!", cue: "What’s the highest mountain in the world?", cueVi: "Núi cao nhất thế giới là núi nào?", reply: "Mount Everest.", replyVi: "Núi Everest.", key: "What’s the …-est …?", keyVi: "What’s the …-est …? (hỏi cái nhất)" },
        { lesson: "Bigger or the biggest?", lessonVi: "To hơn hay to nhất?", cue: "Which is bigger?", cueVi: "Cái nào to hơn?", reply: "My sandcastle is bigger than your sandcastle!", replyVi: "Lâu đài cát của mình to hơn của bạn!", key: "-er than · the -est", keyVi: "-er than (hơn) · the -est (nhất)" },
        { lesson: "My quiz", lessonVi: "Câu đố của mình", cue: "What’s the slowest animal?", cueVi: "Con vật nào chậm nhất?", reply: "A monkey! The slowest animal is a monkey.", replyVi: "Con khỉ! Con vật chậm nhất là con khỉ.", key: "The …-est … is a …", keyVi: "The …-est … is a … (viết cả câu)" },
        { lesson: "nd, nt, mp", lessonVi: "Âm cuối nd, nt, mp", cue: "hand, tent, lamp", cueVi: "bàn tay, cái lều, cái đèn", key: "nd · nt · mp", keyVi: "đọc rõ hai chữ cái cuối" },
        { lesson: "World records", lessonVi: "Kỷ lục thế giới", cue: "What’s the longest river in the world?", cueVi: "Con sông dài nhất thế giới là sông nào?", reply: "The Nile. It is more than 4,000 miles long.", replyVi: "Sông Nile, dài hơn 4.000 dặm.", key: "number + miles long · years old", keyVi: "số + miles long · years old" },
        { lesson: "Lakes, rivers and mountains", lessonVi: "Hồ, sông và núi", cue: "What’s the biggest lake in Spain?", cueVi: "Hồ lớn nhất Tây Ban Nha là hồ nào?", reply: "Lake Sanabria. I sometimes go there.", replyVi: "Hồ Sanabria. Thỉnh thoảng mình đến đó.", key: "always / sometimes / never + verb", keyVi: "always / sometimes / never + động từ" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "bulb",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} bulbs lit", boardVi: "Đã thắp {n}/{total} bóng đèn",
      got: "Ding! A bulb lights up: {word}!", gotVi: "Đúng rồi! Một bóng đèn sáng: {vi}!",
      all: "The whole scoreboard is lit! You win the quiz!", allVi: "Cả bảng điểm đã sáng! Em thắng cuộc thi rồi!",
      some: "Keep going: more bulbs to light.", someVi: "Tiếp tục nào: còn bóng đèn chưa sáng.",
      again: "Play the final round again", againVi: "Chơi lại vòng chung kết",
      how: "Answer the question. A right answer lights the next bulb.",
      finish: "Quiz champion!", cheerAll: "Record breaker!", cheerSome: "Good score!",
    },
    questions: Q,
  };
})();
