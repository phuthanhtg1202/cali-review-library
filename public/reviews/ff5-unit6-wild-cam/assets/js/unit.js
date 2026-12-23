/* Wild Cam, Family and Friends 5 Unit 6 “Crazy about wildlife!” (Student Book pages 58–65).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/wildcam.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   We had no readable copy of the Student Book pages, so only the topics come from the book (the lesson guide:
   the wildlife-park words, -er / -or people nouns, going to for plans and for predictions, a reading about pandas,
   conservation words and fact files, an article about tigers, the song's title). The story, the reading text,
   the listening lines, the article and every example sentence here are our own. The song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word print: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#2b3a2f", accent1: "#ffcf3f", accent2: "#c2502a", accent3: "#c7e8f2", accent4: "#7b3f8f", paper: "#f4efe3", ink: "#1b1f1a", film: "#26201a", leaf: "#4f7a3a" };

  /* ---------- Lesson 1 · the story ---------- */
  const story = {
    title: "Lights, camera, monkey!", titleVi: "Đèn, máy quay, khỉ!", right: ["Max", "Rosa"],
    panels: [
      { image: img("story-1"), alt: "Fin and the DSD Club walk up to the gate of Green Hill Wildlife Park; a TV van is parked by the gate", lines: [
        ["Fin", "We’re going to spend the day at Green Hill Wildlife Park.", "Hôm nay chúng ta sẽ ở cả ngày tại Công viên động vật hoang dã Green Hill."],
        ["Libby", "Look! There’s a TV crew at the gate!", "Nhìn kìa! Có một đoàn quay phim ở cổng!"]] },
      { image: img("story-2"), alt: "Max the TV presenter holds a microphone; a camera operator films; Kate asks a question", lines: [
        ["Max", "Hi! We’re going to film the animals for a wildlife show.", "Chào các bạn! Chúng tôi sẽ quay các con vật cho một chương trình về thế giới hoang dã."],
        ["Kate", "Which animals are you going to film?", "Các anh định quay những con vật nào ạ?"],
        ["Max", "The baby elephant and the parrots.", "Voi con và những chú vẹt."]] },
      { image: img("story-3"), alt: "At the big aviary, dark clouds fill the sky; Ed points up and Rosa the keeper smiles", lines: [
        ["Ed", "Look at those dark clouds. It’s going to rain!", "Nhìn những đám mây đen kia kìa. Trời sắp mưa rồi!"],
        ["Rosa", "Don’t worry. The parrots are going to fly inside.", "Đừng lo. Những chú vẹt sẽ bay vào trong."]] },
      { image: img("story-4"), alt: "In the picnic area a monkey sits on the crew’s table and reaches for a sandwich and a camera bag", lines: [
        ["Kate", "Look! That monkey is going to take your sandwich!", "Nhìn kìa! Con khỉ đó sắp lấy bánh mì của anh rồi!"],
        ["Max", "Oh no! It’s going to take my camera bag, too!", "Ôi không! Nó còn sắp lấy cả túi máy quay của tôi nữa!"]] },
      { image: img("story-5"), alt: "The monkey drops the bag; Libby holds up her tablet, which shows the funny video", lines: [
        ["Libby", "Don’t worry. I filmed it all!", "Đừng lo. Em đã quay lại hết rồi!"],
        ["Max", "What a great video! We’re going to show it on TV tonight.", "Video tuyệt quá! Tối nay chúng tôi sẽ chiếu nó trên TV."]] },
      { image: img("story-6"), alt: "Rosa gives the club free tickets in front of the gift shop; the children cheer", lines: [
        ["Rosa", "Thank you, DSD Club. Here are free tickets for a whole year!", "Cảm ơn Câu lạc bộ DSD. Đây là vé miễn phí cho cả một năm!"],
        ["Ed", "Hooray! We’re crazy about wildlife!", "Hoan hô! Chúng mình mê thế giới hoang dã lắm!"]] },
    ],
  };

  /* ---------- Lesson 3 · the shoot planner (builder): who + plan, every pair has a row ---------- */
  const WHO = [
    { label: "I", short: "[who:I|be:’m]", q: "[be:am] [who:I]", qvi: "Mình" },
    { label: "We", short: "[who:We|be:’re]", q: "[be:are] [who:we]", qvi: "Chúng mình" },
    { label: "Libby", short: "[who:She|be:’s]", q: "[be:is] [who:Libby]", qvi: "Libby" },
  ];
  const PLANS = [
    ["take photos", "chụp ảnh", "take-photos"], ["feed the goats", "cho dê ăn", "feed-goats"],
    ["watch the seals", "xem hải cẩu", "watch-seals"], ["have a picnic", "đi dã ngoại", "have-picnic"],
  ];
  const plannerRows = [];
  WHO.forEach((p, i) => PLANS.forEach(([plan, planVi, pic], j) => plannerRows.push({
    pick: [i, j], image: img(pic),
    q: `[ask:What] ${p.q} [key:going to] [plain:do]?`, qVi: `${p.qvi} định làm gì?`,
    a: `${p.short} [key:going to] [plain:${plan}].`, aVi: `${i === 2 ? "Bạn ấy" : p.qvi} sẽ ${planVi}.`,
  })));

  /* ---------- Lesson 4 · camera-trap frames: the sign, then what happened next ---------- */
  const frames = [
    { word: "rain", vi: "mưa", before: img("clouds"), after: img("after-rain"), clue: "Look at those dark clouds.", clueVi: "Nhìn những đám mây đen kia.", line: "It’s going to rain.", lineVi: "Trời sắp mưa.", options: ["rain", "sleep", "jump"] },
    { word: "jump", vi: "nhảy lên", before: img("dolphin"), after: img("after-jump"), clue: "The dolphin is swimming very fast.", clueVi: "Chú cá heo đang bơi rất nhanh.", line: "It’s going to jump.", lineVi: "Nó sắp nhảy lên.", options: ["jump", "eat", "fall"] },
    { word: "fall", vi: "rơi xuống", before: img("ice-cream"), after: img("after-fall"), clue: "The ice cream is on the edge of the cone.", clueVi: "Cây kem ở mép ốc quế.", line: "It’s going to fall.", lineVi: "Nó sắp rơi.", options: ["fall", "hatch", "rain"] },
    { word: "catch", vi: "bắt", before: img("bear"), after: img("after-catch"), clue: "The bear is looking at a big fish.", clueVi: "Chú gấu đang nhìn một con cá lớn.", line: "It’s going to catch the fish.", lineVi: "Nó sắp bắt con cá.", options: ["catch", "sleep", "splash"] },
    { word: "splash", vi: "phun nước, té nước", before: img("elephant-trunk"), after: img("after-splash"), clue: "The elephant’s trunk is full of water.", clueVi: "Vòi của chú voi đầy nước.", line: "It’s going to splash the visitors.", lineVi: "Nó sắp phun nước vào khách tham quan.", options: ["splash", "fall", "eat"] },
    { word: "eat", vi: "ăn", before: img("giraffe"), after: img("after-eat"), clue: "The giraffe’s mouth is next to the leaves.", clueVi: "Miệng hươu cao cổ ở ngay cạnh lá cây.", line: "It’s going to eat the leaves.", lineVi: "Nó sắp ăn lá cây.", options: ["eat", "catch", "jump"] },
    { word: "sleep", vi: "ngủ", before: img("lion"), after: img("after-sleep"), clue: "The lion is yawning.", clueVi: "Chú sư tử đang ngáp.", line: "It’s going to sleep.", lineVi: "Nó sắp ngủ.", options: ["sleep", "rain", "splash"] },
    { word: "hatch", vi: "nở (trứng)", before: img("egg"), after: img("after-hatch"), clue: "The egg has a crack in it.", clueVi: "Quả trứng có một vết nứt.", line: "It’s going to hatch.", lineVi: "Nó sắp nở.", options: ["hatch", "fall", "catch"] },
  ];

  /* ---------- Lesson 5 · the reading (our own text, written for this page) ---------- */
  const reading = {
    title: "Meet the pandas!", titleVi: "Làm quen với gấu trúc!",
    source: "We wrote this text for the page. The Student Book’s reading on page 62 has the same topic.",
    sourceVi: "Bài đọc này do chúng mình viết cho trang ôn tập, cùng chủ đề với bài đọc trang 62.",
    paras: [
      { image: img("pandas"), find: "Where do the pandas live?", findVi: "Gấu trúc sống ở đâu?", key: "at City Zoo",
        en: "Meet Mei Mei and her son Bao Bao. They are giant pandas, and they live at City Zoo.", vi: "Làm quen với Mei Mei và con trai Bao Bao. Chúng là gấu trúc lớn và sống ở Sở thú Thành phố." },
      { image: img("bamboo-forest"), find: "How many pandas live in the wild?", findVi: "Có bao nhiêu gấu trúc sống ngoài tự nhiên?", key: "fewer than two thousand",
        en: "Giant pandas are endangered. There are fewer than two thousand pandas in the wild.", vi: "Gấu trúc lớn đang có nguy cơ tuyệt chủng. Ngoài tự nhiên chỉ còn chưa tới hai nghìn con." },
      { image: img("bamboo"), find: "How long do pandas eat every day?", findVi: "Mỗi ngày gấu trúc ăn bao lâu?", key: "twelve hours a day",
        en: "Pandas eat bamboo for about twelve hours a day! The keepers bring them fresh bamboo every morning.", vi: "Gấu trúc ăn tre khoảng mười hai tiếng mỗi ngày! Người chăm sóc mang tre tươi đến cho chúng mỗi sáng." },
      { image: img("cub"), find: "Who looked after the cub?", findVi: "Ai chăm sóc gấu con?", key: "The keepers looked after",
        en: "When Bao Bao was born, he was as small as a banana. The keepers looked after him day and night.", vi: "Khi Bao Bao mới sinh, nó nhỏ như một quả chuối. Người chăm sóc trông nom nó cả ngày lẫn đêm." },
      { image: img("protect-forest"), find: "What is the zoo going to do?", findVi: "Sở thú sẽ làm gì?", key: "going to plant",
        en: "The zoo gives money to protect the bamboo forests in China. Next year, it is going to plant ten thousand new trees there.", vi: "Sở thú góp tiền để bảo vệ những cánh rừng tre ở Trung Quốc. Năm tới, sở thú sẽ trồng mười nghìn cây mới ở đó." },
    ],
    /* what the zoo does to protect the pandas: true ones are in the text, with the words that prove them */
    help: [
      ["It brings them fresh bamboo.", "Mang tre tươi cho gấu trúc.", img("bamboo"), true, "The keepers bring them fresh bamboo every morning."],
      ["It looks after the cubs.", "Chăm sóc gấu con.", img("cub"), true, "The keepers looked after him day and night."],
      ["It sells pandas to other zoos.", "Bán gấu trúc cho sở thú khác.", img("gift-shop"), false, ""],
      ["It protects the bamboo forests.", "Bảo vệ rừng tre.", img("protect-forest"), true, "The zoo gives money to protect the bamboo forests in China."],
      ["It keeps pandas in small cages.", "Nhốt gấu trúc trong chuồng nhỏ.", img("enclosure"), false, ""],
      ["It is going to plant new trees.", "Sẽ trồng cây mới.", img("bamboo-forest"), true, "Next year, it is going to plant ten thousand new trees there."],
    ],
  };

  /* ---------- Lesson 6 · the listening (our own lines): three fact files ---------- */
  const listening = {
    title: "Animal fact files", titleVi: "Hồ sơ động vật",
    source: "We wrote these recordings for the page; the book’s audio for page 63 is different.",
    sourceVi: "Bài nghe do chúng mình viết cho trang ôn tập; bài nghe trong sách trang 63 khác.",
    files: [
      { who: "Kate", animal: "orangutan", image: img("orangutan"), habitat: "rainforest", food: "fruit", danger: "People are cutting down its forest.",
        dangerVi: "Con người đang chặt phá khu rừng của nó.",
        lines: [["My favorite animal is the orangutan. It lives in the rainforest.", "Con vật mình thích nhất là đười ươi. Nó sống trong rừng mưa nhiệt đới."],
          ["It eats fruit, especially figs. It’s in danger because people are cutting down its forest.", "Nó ăn trái cây, nhất là quả sung. Nó đang gặp nguy hiểm vì con người đang chặt phá khu rừng của nó."]] },
      { who: "Ed", animal: "cheetah", image: img("cheetah"), habitat: "grassland", food: "meat", danger: "It has fewer places to live and hunt.",
        dangerVi: "Nó có ít nơi để sống và săn mồi hơn.",
        lines: [["I love cheetahs. They live on the grassland in Africa, and they can run very fast.", "Mình rất thích báo săn. Chúng sống trên đồng cỏ ở châu Phi và có thể chạy rất nhanh."],
          ["Cheetahs eat meat. They’re in danger because they have fewer places to live and hunt.", "Báo săn ăn thịt. Chúng đang gặp nguy hiểm vì có ít nơi để sống và săn mồi hơn."]] },
      { who: "Libby", animal: "sea turtle", image: img("sea-turtle"), habitat: "ocean", food: "jellyfish", danger: "There is a lot of plastic in the ocean.",
        dangerVi: "Có rất nhiều rác nhựa trong đại dương.",
        lines: [["My favorite animal is the sea turtle. It lives in the ocean.", "Con vật mình thích nhất là rùa biển. Nó sống ở đại dương."],
          ["It eats jellyfish. It’s in danger because there is a lot of plastic in the ocean.", "Nó ăn sứa. Nó đang gặp nguy hiểm vì có rất nhiều rác nhựa trong đại dương."]] },
    ],
  };

  /* ---------- Lesson 7 · the writing model (our own article) ---------- */
  const writing = {
    title: "Save the tiger", titleVi: "Hãy cứu loài hổ",
    source: "We wrote this article for the page; it follows the plan of the Student Book page 64.",
    sourceVi: "Bài viết do chúng mình viết cho trang ôn tập, theo cách viết ở trang 64.",
    paras: [
      { topic: "Tigers are the biggest cats in the world.", topicVi: "Hổ là loài mèo lớn nhất thế giới.", image: img("tiger"),
        details: [["They have orange fur with black stripes.", "Chúng có bộ lông màu cam với sọc đen."], ["A tiger can be three meters long.", "Một con hổ có thể dài ba mét."]] },
      { topic: "Tigers are in danger.", topicVi: "Hổ đang gặp nguy hiểm.", image: img("hunter"),
        details: [["People cut down the forests where they live.", "Con người chặt phá những cánh rừng nơi chúng sống."], ["Some hunters kill tigers for their fur.", "Một số thợ săn giết hổ để lấy da lông."]] },
      { topic: "We can help tigers.", topicVi: "Chúng ta có thể giúp loài hổ.", image: img("national-park"),
        details: [["National parks keep tigers safe.", "Các vườn quốc gia giữ cho hổ được an toàn."], ["We can give money to wildlife groups.", "Chúng ta có thể góp tiền cho các tổ chức bảo vệ động vật hoang dã."]] },
    ],
    /* the child's own paragraph: an animal, then a topic sentence and two details from the fact files */
    plan: [
      { animal: "orangutan", image: img("orangutan"), topic: "Orangutans are in danger.", topicVi: "Đười ươi đang gặp nguy hiểm.",
        details: [["They live in the rainforest.", "Chúng sống trong rừng mưa nhiệt đới."], ["People are cutting down their forest.", "Con người đang chặt phá khu rừng của chúng."]] },
      { animal: "cheetah", image: img("cheetah"), topic: "Cheetahs are amazing animals.", topicVi: "Báo săn là loài vật tuyệt vời.",
        details: [["They live on the grassland.", "Chúng sống trên đồng cỏ."], ["They can run very fast.", "Chúng có thể chạy rất nhanh."]] },
      { animal: "sea turtle", image: img("sea-turtle"), topic: "We can help sea turtles.", topicVi: "Chúng ta có thể giúp rùa biển.",
        details: [["We can pick up plastic on the beach.", "Chúng ta có thể nhặt rác nhựa trên bãi biển."], ["We can use less plastic.", "Chúng ta có thể dùng ít đồ nhựa hơn."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 58) ---------- */
    {
      id: "1", title: "Lights, camera, monkey!", titleVi: "Đèn, máy quay, khỉ!", sub: "A TV crew films at the wildlife park, and a monkey steals the show", subVi: "Đoàn truyền hình quay phim ở công viên, và một chú khỉ làm náo loạn",
      stop: img("story-4"), page: 58,
      words: [
        w("a TV crew", "đoàn quay phim truyền hình", "story-1", "Look! There’s a TV crew at the gate!", "Nhìn kìa! Có một đoàn quay phim ở cổng!", { scene: true }),
        w("film the animals", "quay phim các con vật", "story-2", "We’re going to film the animals.", "Chúng tôi sẽ quay phim các con vật.", { scene: true }),
        w("dark clouds", "mây đen", "story-3", "Look at those dark clouds. It’s going to rain!", "Nhìn mây đen kìa. Trời sắp mưa rồi!", { scene: true }),
        w("a naughty monkey", "chú khỉ nghịch ngợm", "story-4", "That monkey is going to take your sandwich!", "Con khỉ đó sắp lấy bánh mì của anh rồi!", { scene: true }),
        w("I filmed it all!", "Em quay lại hết rồi!", "story-5", "Don’t worry. I filmed it all!", "Đừng lo. Em đã quay lại hết rồi!", { scene: true }),
        w("free tickets", "vé miễn phí", "story-6", "Here are free tickets for a whole year!", "Đây là vé miễn phí cho cả một năm!", { scene: true }),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Our plan · Kế hoạch", title: "Say a plan", titleVi: "Nói kế hoạch", formula: "We’re + going to + verb",
          arrows: [["We film the animals.", "We’re going to film the animals.", "Việc đã định làm → thêm be + going to."], ["We are", "We’re", "We are viết tắt là We’re."]],
          en: "Say We’re going to … for a plan.", vi: "Dùng We’re going to … để nói kế hoạch.", image: img("story-2"),
          examples: [["We’re going to film the animals for a wildlife show.", "Chúng tôi sẽ quay các con vật cho một chương trình về thế giới hoang dã."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Ask about a plan", titleVi: "Hỏi về kế hoạch", formula: "Which + animals + are you going to + verb?",
          arrows: [["You’re going to film the animals.", "Are you going to film …?", "Câu hỏi → đưa are lên trước you."], ["Are you going to film …?", "Which animals are you going to film?", "Hỏi con nào → thêm Which + animals ở đầu."]],
          en: "Ask Which … are you going to …?", vi: "Hỏi Which … are you going to …? để biết kế hoạch.", image: img("story-2"),
          examples: [["Which animals are you going to film?", "Các anh định quay những con vật nào?"], ["The baby elephant and the parrots.", "Voi con và những chú vẹt."]] },
        { step: "Step 3 · I can see it · Mình thấy rồi", title: "Say what’s going to happen", titleVi: "Nói điều sắp xảy ra", formula: "Look! + it’s / that monkey is + going to + verb",
          arrows: [["dark clouds", "It’s going to rain!", "Thấy mây đen → đoán trời sắp mưa."], ["the monkey near the sandwich", "That monkey is going to take it!", "Thấy dấu hiệu → nói điều sắp xảy ra."]],
          en: "Look, see the sign, then say what’s going to happen.", vi: "Nhìn dấu hiệu, rồi nói điều sắp xảy ra.", image: img("story-4"),
          examples: [["Look at those dark clouds. It’s going to rain!", "Nhìn mây đen kìa. Trời sắp mưa rồi!"], ["Look! That monkey is going to take your sandwich!", "Nhìn kìa! Con khỉ sắp lấy bánh mì của anh rồi!"]] },
        { step: "Step 4 · Thank you · Cảm ơn", title: "Say thank you", titleVi: "Nói lời cảm ơn", formula: "Thank you, + name. + Here are + things.",
          arrows: [["Thank you.", "Thank you, DSD Club.", "Thêm tên người mình cảm ơn."], ["I give you tickets.", "Here are free tickets.", "Đưa thứ gì cho ai → Here are …"]],
          en: "Say thank you and give a present with Here are …", vi: "Cảm ơn và trao quà với Here are …", image: img("story-6"),
          examples: [["Thank you, DSD Club. Here are free tickets for a whole year!", "Cảm ơn Câu lạc bộ DSD. Đây là vé miễn phí cho cả một năm!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Today’s plan", build: [["[who:We|be:’re]", "chúng ta"], ["[key:going to]", "sẽ"], ["[plain:spend the day]", "ở cả ngày"], ["[plain:at the park].", "ở công viên"]], vi: "Hôm nay chúng ta sẽ ở cả ngày tại công viên." },
        { step: 1, image: img("story-2"), top: "The TV crew’s plan", build: [["[who:We|be:’re]", "chúng tôi"], ["[key:going to]", "sẽ"], ["[plain:film]", "quay phim"], ["[plain:the animals].", "các con vật"]], vi: "Chúng tôi sẽ quay phim các con vật." },
        { step: 1, pair: ["We are", "We’re"], vi: "We are viết tắt thành We’re.", say: "We are. We’re." },
        { step: 2, image: img("story-2"), top: "Ask the crew", build: [["[ask:Which animals]", "những con vật nào"], ["[be:are]", "động từ be"], ["[who:you]", "các anh"], ["[key:going to]", "định"], ["[plain:film]?", "quay"]], vi: "Các anh định quay những con vật nào?" },
        { step: 2, image: img("story-2"), top: "The answer", line: "[plain:The baby elephant] [plain:and the parrots].", vi: "Voi con và những chú vẹt." },
        { step: 3, image: img("story-3"), top: "Look up!", build: [["[plain:Look at those dark clouds.]", "nhìn những đám mây đen kia"], ["[who:It|be:’s]", "trời"], ["[key:going to]", "sắp"], ["[plain:rain]!", "mưa"]], vi: "Nhìn mây đen kìa. Trời sắp mưa rồi!" },
        { step: 3, image: img("story-4"), top: "Oh no!", build: [["[who:That monkey]", "con khỉ đó"], ["[be:is]", "động từ be"], ["[key:going to]", "sắp"], ["[plain:take your sandwich]!", "lấy bánh mì của anh"]], vi: "Con khỉ đó sắp lấy bánh mì của anh rồi!" },
        { step: 4, image: img("story-6"), top: "Thank you!", build: [["[plain:Thank you,]", "cảm ơn"], ["[who:DSD Club].", "Câu lạc bộ DSD"], ["[ask:Here are]", "đây là"], ["[key:free tickets]!", "vé miễn phí"]], vi: "Cảm ơn Câu lạc bộ DSD. Đây là vé miễn phí!" },
        { step: 3, image: img("story-3"), ask: { q: "[ask:What] [be:is] [who:it] [key:going to] [plain:do]?", a: "[who:It|be:’s] [key:going to] [plain:rain]." }, vi: "Trời sắp làm gì?", aVi: "Trời sắp mưa." },
        { step: 2, image: img("story-5"), ask: { q: "[ask:When] [be:are] [who:they] [key:going to] [plain:show the video]?", a: "[who:They|be:’re] [key:going to] [plain:show it] [plain:tonight]." }, vi: "Khi nào họ sẽ chiếu video?", aVi: "Tối nay họ sẽ chiếu nó." },
      ] },
      oops: { wrong: "We going to film the animals.", right: "We’re going to film the animals.", tip: "Don’t forget am, is or are before going to.", tipVi: "Đừng quên am, is hoặc are trước going to." },
    },

    /* ---------- Lesson 2 · Words and word study (page 59) ---------- */
    {
      id: "2", title: "Around the park", titleVi: "Dạo quanh công viên", sub: "Eight places in the wildlife park, and words for people that end in -er and -or", subVi: "Tám nơi trong công viên động vật và từ chỉ người tận cùng bằng -er, -or",
      stop: img("aviary"), page: 59, cols: 4,
      words: [
        w("enclosure", "khu nuôi thú (có rào)", "enclosure", "The lions live in a big enclosure.", "Những chú sư tử sống trong một khu rào lớn."),
        w("pool", "hồ nước", "pool", "The seals swim in the pool.", "Những chú hải cẩu bơi trong hồ nước."),
        w("reptile house", "nhà bò sát", "reptile-house", "Snakes and lizards live in the reptile house.", "Rắn và thằn lằn sống trong nhà bò sát."),
        w("aviary", "chuồng chim lớn", "aviary", "You can see parrots in the aviary.", "Em có thể thấy vẹt trong chuồng chim lớn."),
        w("insect house", "nhà côn trùng", "insect-house", "Butterflies fly in the insect house.", "Bướm bay trong nhà côn trùng."),
        w("aquarium", "thủy cung", "aquarium", "Sharks swim in the aquarium.", "Cá mập bơi trong thủy cung."),
        w("picnic area", "khu dã ngoại", "picnic-area", "We eat our sandwiches in the picnic area.", "Chúng mình ăn bánh mì ở khu dã ngoại."),
        w("gift shop", "cửa hàng quà lưu niệm", "gift-shop", "I’m going to buy a toy panda at the gift shop.", "Mình sẽ mua một con gấu trúc đồ chơi ở cửa hàng quà."),
      ],
      grammar: { title: "Word study: people words", titleVi: "Học từ: từ chỉ người", steps: [
        { step: "Step 1 · verb + er · thêm er", title: "A person who does it", titleVi: "Người làm việc đó", formula: "verb + er = a person",
          arrows: [["keep", "keeper", "Người làm việc keep (trông nom) → thêm er."], ["teach", "teacher", "Người dạy → teach + er."], ["photograph", "photographer", "Người chụp ảnh → photograph + er."]],
          en: "Add er to a verb to name the person who does it.", vi: "Thêm er vào động từ để gọi tên người làm việc đó.", images: [img("keeper"), img("photographer")],
          examples: [["A keeper looks after the animals.", "Người chăm sóc trông nom các con vật."], ["A photographer takes photos.", "Thợ chụp ảnh chụp những bức ảnh."]] },
        { step: "Step 2 · verb + or · thêm or", title: "Some words take or", titleVi: "Một số từ thêm or", formula: "verb + or = a person",
          arrows: [["visit", "visitor", "Người đến thăm → visit + or."], ["direct", "director", "Người chỉ đạo → direct + or."], ["invent", "inventor", "Người phát minh → invent + or."]],
          en: "Some verbs take or, not er. Learn them by heart.", vi: "Một số động từ thêm or chứ không thêm er. Hãy học thuộc.", images: [img("visitor"), img("director")],
          examples: [["The visitors are watching the seals.", "Khách tham quan đang xem hải cẩu."], ["The director says, “Action!”", "Đạo diễn hô: “Diễn!”"]] },
        { step: "Step 3 · verb ends in e · tận cùng là e", title: "Just add r", titleVi: "Chỉ thêm r", formula: "verb with e + r = a person",
          arrows: [["explore", "explorer", "Động từ có sẵn e → chỉ thêm r."], ["dance", "dancer", "dance có e → dancer."], ["explore + er", "explorer", "Không viết exploreer."]],
          en: "When the verb ends in e, just add r.", vi: "Khi động từ tận cùng là e, chỉ thêm r.", images: [img("explorer"), img("inventor")],
          examples: [["The explorer is looking for a rare bird.", "Nhà thám hiểm đang tìm một loài chim hiếm."]] },
        { step: "Step 4 · In the park · Trong công viên", title: "Where can you see them?", titleVi: "Em thấy chúng ở đâu?", formula: "You can see + animals + in the + place.",
          arrows: [["parrots", "in the aviary", "Chim → ở chuồng chim lớn."], ["sharks", "in the aquarium", "Cá → ở thủy cung."], ["snakes", "in the reptile house", "Bò sát → ở nhà bò sát."]],
          en: "Name the animals, then the place: in the + place.", vi: "Nói tên con vật, rồi nơi ở: in the + nơi chốn.", images: [img("aviary"), img("aquarium"), img("reptile-house")],
          examples: [["You can see parrots in the aviary.", "Em có thể thấy vẹt trong chuồng chim lớn."], ["You can see sharks in the aquarium.", "Em có thể thấy cá mập trong thủy cung."]] },
      ], slides: [
        { step: 1, image: img("keeper"), top: "keep → keeper", pair: ["keep", "keeper"], mark: "→", vi: "keep (trông nom) → keeper (người chăm sóc thú)", say: "keep. keeper." },
        { step: 1, image: img("photographer"), top: "photograph → photographer", pair: ["photograph", "photographer"], mark: "→", vi: "chụp ảnh → thợ chụp ảnh", say: "photograph. photographer." },
        { step: 1, image: img("keeper"), top: "Who is she?", build: [["[who:A keeper]", "người chăm sóc thú"], ["[key:looks after]", "trông nom"], ["[plain:the animals].", "các con vật"]], vi: "Người chăm sóc thú trông nom các con vật." },
        { step: 2, image: img("visitor"), top: "visit → visitor", pair: ["visit", "visitor"], mark: "→", vi: "thăm → khách tham quan", say: "visit. visitor." },
        { step: 2, image: img("director"), top: "direct → director", pair: ["direct", "director"], mark: "→", vi: "chỉ đạo → đạo diễn", say: "direct. director." },
        { step: 2, image: img("inventor"), top: "invent → inventor", pair: ["invent", "inventor"], mark: "→", vi: "phát minh → nhà phát minh", say: "invent. inventor." },
        { step: 2, bad: "The visiters are watching the seals.", line: "[who:The visitors] [be:are] [key:watching] [plain:the seals].", vi: "visit thêm or: visitor, không phải visiter." },
        { step: 3, image: img("explorer"), top: "explore → explorer", pair: ["explore", "explorer"], mark: "→", vi: "Có sẵn e, chỉ thêm r.", say: "explore. explorer." },
        { step: 3, bad: "an exploreer", line: "[plain:an] [key:explorer]", vi: "Không viết hai chữ e." },
        { step: 4, image: img("aviary"), top: "Where?", build: [["[who:You] [be:can see]", "em có thể thấy"], ["[key:parrots]", "những chú vẹt"], ["[plain:in the aviary].", "trong chuồng chim lớn"]], vi: "Em có thể thấy vẹt trong chuồng chim lớn." },
        { step: 4, image: img("aquarium"), ask: { q: "[ask:Where] [be:can] [who:you] [key:see] [plain:sharks]?", a: "[plain:In the] [key:aquarium]." }, vi: "Em có thể thấy cá mập ở đâu?", aVi: "Trong thủy cung." },
        { step: 1, image: img("photographer"), ask: { q: "[ask:Who] [key:takes photos]?", a: "[plain:A] [who:photographer]." }, vi: "Ai chụp ảnh?", aVi: "Thợ chụp ảnh." },
      ] },
      oops: { wrong: "Butterflies fly in the reptile house.", right: "Butterflies fly in the insect house.", tip: "Insects live in the insect house. Snakes and lizards live in the reptile house.", tipVi: "Côn trùng ở nhà côn trùng. Rắn và thằn lằn ở nhà bò sát." },
    },

    /* ---------- Lesson 3 · Grammar 1: going to for plans (page 60) ---------- */
    {
      id: "3", title: "Our plans for the day", titleVi: "Kế hoạch trong ngày", sub: "Say what you are going to do at the park, ask about plans and answer", subVi: "Nói em sẽ làm gì ở công viên, hỏi và trả lời về kế hoạch",
      stop: img("take-photos"), page: 60, cols: 4,
      words: [
        w("take photos", "chụp ảnh", "take-photos", "I’m going to take photos of the tigers.", "Mình sẽ chụp ảnh những chú hổ."),
        w("feed the goats", "cho dê ăn", "feed-goats", "We’re going to feed the goats.", "Chúng mình sẽ cho dê ăn."),
        w("watch the seals", "xem hải cẩu", "watch-seals", "Ed is going to watch the seals.", "Ed sẽ xem hải cẩu."),
        w("have a picnic", "đi dã ngoại", "have-picnic", "We’re going to have a picnic at lunchtime.", "Trưa nay chúng mình sẽ đi dã ngoại."),
        w("ride the park train", "đi tàu công viên", "park-train", "Kate is going to ride the park train.", "Kate sẽ đi tàu công viên."),
        w("buy a souvenir", "mua quà lưu niệm", "souvenir", "Libby is going to buy a souvenir.", "Libby sẽ mua một món quà lưu niệm."),
        w("draw the birds", "vẽ những chú chim", "draw-birds", "I’m going to draw the birds in the aviary.", "Mình sẽ vẽ những chú chim trong chuồng chim lớn."),
        w("see the crocodiles", "xem cá sấu", "see-crocodiles", "Are you going to see the crocodiles?", "Bạn có định xem cá sấu không?"),
      ],
      grammar: { title: "Going to: plans", titleVi: "Going to: nói về kế hoạch", steps: [
        { step: "Step 1 · Plans · Kế hoạch", title: "Say your plan", titleVi: "Nói kế hoạch của em", formula: "I’m / You’re / She’s + going to + verb",
          arrows: [["I take photos.", "I’m going to take photos.", "Việc đã định sẵn → am + going to + động từ."], ["She feeds the goats.", "She’s going to feed the goats.", "Sau going to, động từ giữ nguyên, không thêm s."], ["We", "We’re going to", "We / You / They đi với are."]],
          en: "Use am, is or are + going to + verb for a plan.", vi: "Dùng am, is hoặc are + going to + động từ để nói kế hoạch.", images: [img("take-photos"), img("feed-goats")],
          examples: [["I’m going to take photos of the tigers.", "Mình sẽ chụp ảnh những chú hổ."], ["We’re going to feed the goats.", "Chúng mình sẽ cho dê ăn."]] },
        { step: "Step 2 · Not · Không", title: "Say what you’re not going to do", titleVi: "Nói điều em sẽ không làm", formula: "I’m not / isn’t / aren’t + going to + verb",
          arrows: [["We’re going to feed the goats.", "We aren’t going to feed the crocodiles!", "Phủ định → thêm not sau be."], ["is not", "isn’t", "is not viết tắt là isn’t."], ["I am not", "I’m not", "Với I: I’m not (không viết I amn’t)."]],
          en: "Put not after am, is or are.", vi: "Đặt not sau am, is hoặc are.", images: [img("see-crocodiles")],
          examples: [["We aren’t going to feed the crocodiles!", "Chúng mình sẽ không cho cá sấu ăn đâu!"], ["Ed isn’t going to ride the train.", "Ed sẽ không đi tàu."]] },
        { step: "Step 3 · Yes or no? · Có hay không?", title: "Ask a yes or no question", titleVi: "Hỏi câu có hoặc không", formula: "Are you + going to + verb? → Yes, I am. / No, I’m not.",
          arrows: [["You’re going to watch the seals.", "Are you going to watch the seals?", "Câu hỏi → đưa Are lên đầu."], ["Are you …?", "Yes, I am. / No, I’m not.", "Trả lời ngắn bằng am, không lặp going to."]],
          en: "Put am, is or are first to ask.", vi: "Đưa am, is hoặc are lên đầu câu để hỏi.", images: [img("watch-seals")],
          examples: [["Are you going to watch the seals? Yes, I am.", "Bạn có định xem hải cẩu không? Có."], ["Is Kate going to buy a souvenir? No, she isn’t.", "Kate có định mua quà không? Không."]] },
        { step: "Step 4 · What? · Gì?", title: "Ask what someone is going to do", titleVi: "Hỏi ai đó sẽ làm gì", formula: "What + are you + going to do? → I’m going to + verb.",
          arrows: [["Are you going to do …?", "What are you going to do?", "Hỏi việc gì → thêm What ở đầu."], ["What is Libby …?", "She’s going to …", "Trả lời bằng kế hoạch: going to + động từ."]],
          en: "Ask What … going to do? and answer with your plan.", vi: "Hỏi What … going to do? và trả lời bằng kế hoạch.", images: [img("have-picnic"), img("souvenir")],
          examples: [["What are you going to do? I’m going to have a picnic.", "Bạn định làm gì? Mình sẽ đi dã ngoại."]] },
      ], slides: [
        { step: 1, image: img("take-photos"), top: "My plan", build: [["[who:I|be:’m]", "mình"], ["[key:going to]", "sẽ"], ["[plain:take photos]", "chụp ảnh"], ["[plain:of the tigers].", "những chú hổ"]], vi: "Mình sẽ chụp ảnh những chú hổ." },
        { step: 1, image: img("feed-goats"), top: "Our plan", build: [["[who:We|be:’re]", "chúng mình"], ["[key:going to]", "sẽ"], ["[plain:feed the goats].", "cho dê ăn"]], vi: "Chúng mình sẽ cho dê ăn." },
        { step: 1, image: img("watch-seals"), top: "Ed’s plan", line: "[who:Ed] [be:is] [key:going to] [plain:watch the seals].", vi: "Ed sẽ xem hải cẩu." },
        { step: 1, bad: "She’s going to feeds the goats.", line: "[who:She|be:’s] [key:going to] [plain:feed the goats].", vi: "Sau going to, động từ không thêm s." },
        { step: 2, image: img("see-crocodiles"), top: "No way!", build: [["[who:We]", "chúng mình"], ["[be:aren’t]", "không"], ["[key:going to]", "định"], ["[plain:feed the crocodiles]!", "cho cá sấu ăn"]], vi: "Chúng mình sẽ không cho cá sấu ăn đâu!" },
        { step: 2, pair: ["is not", "isn’t"], vi: "is not = isn’t", say: "is not. isn’t." },
        { step: 3, image: img("watch-seals"), top: "Ask", build: [["[be:Are]", "động từ be"], ["[who:you]", "bạn"], ["[key:going to]", "có định"], ["[plain:watch the seals]?", "xem hải cẩu"]], vi: "Bạn có định xem hải cẩu không?" },
        { step: 3, image: img("watch-seals"), top: "Answer", line: "[plain:Yes,] [who:I] [be:am].", line2: "[plain:No,] [who:I|be:’m] [plain:not].", vi: "Có. / Không." },
        { step: 4, image: img("have-picnic"), top: "What?", build: [["[ask:What]", "gì"], ["[be:are]", "động từ be"], ["[who:you]", "bạn"], ["[key:going to]", "định"], ["[plain:do]?", "làm"]], vi: "Bạn định làm gì?" },
        { step: 4, image: img("have-picnic"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:do]?", a: "[who:I|be:’m] [key:going to] [plain:have a picnic]." }, vi: "Bạn định làm gì?", aVi: "Mình sẽ đi dã ngoại." },
        { step: 3, image: img("souvenir"), ask: { q: "[be:Is] [who:Libby] [key:going to] [plain:buy a souvenir]?", a: "[plain:Yes,] [who:she] [be:is]." }, vi: "Libby có định mua quà lưu niệm không?", aVi: "Có." },
        { step: 2, image: img("park-train"), ask: { q: "[be:Is] [who:Ed] [key:going to] [plain:ride the train]?", a: "[plain:No,] [who:he] [be:isn’t]." }, vi: "Ed có định đi tàu không?", aVi: "Không." },
      ] },
      builder: {
        how: "Plan the shoot: pick who and what, then tap a line to hear it.", howVi: "Lên kế hoạch quay: chọn ai và làm gì, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: WHO.map((p) => ({ label: p.label })) },
          { label: "The plan", labelVi: "Kế hoạch", options: PLANS.map(([plan, , pic]) => ({ label: plan, image: img(pic) })) },
        ],
        rows: plannerRows,
        legend: [["ask", "question word"], ["be", "am / is / are"], ["who", "who"], ["key", "going to"], ["plain", "the plan"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Plan", answerLabelVi: "Kế hoạch",
      },
      oops: { wrong: "I’m going to rides the train.", right: "I’m going to ride the train.", tip: "After going to, use the verb with no s.", tipVi: "Sau going to, dùng động từ nguyên mẫu, không thêm s." },
    },

    /* ---------- Lesson 4 · Grammar 2: going to for predictions (page 61) ---------- */
    {
      id: "4", title: "What’s going to happen?", titleVi: "Điều gì sắp xảy ra?", sub: "Look at the camera-trap photos and say what is going to happen next", subVi: "Xem ảnh bẫy máy ảnh và nói điều sắp xảy ra",
      stop: img("dolphin"), page: 61, cols: 4,
      words: frames.map((f) => w(f.word, f.vi, f.before.replace(/^assets\/img\/|\.webp$/g, ""), `${f.clue} ${f.line}`, `${f.clueVi} ${f.lineVi}`)),
      frames,
      grammar: { title: "Going to: what I can see", titleVi: "Going to: đoán từ điều em thấy", steps: [
        { step: "Step 1 · I can see it · Em thấy dấu hiệu", title: "See it, then say it", titleVi: "Thấy dấu hiệu rồi nói", formula: "Look! + sign → It’s + going to + verb",
          arrows: [["dark clouds", "It’s going to rain.", "Thấy mây đen bây giờ → đoán trời sắp mưa."], ["It is", "It’s", "It is viết tắt là It’s."]],
          en: "We can see a sign now, so we know what’s going to happen.", vi: "Thấy dấu hiệu ngay lúc này nên biết điều sắp xảy ra.", images: [img("clouds"), img("after-rain")],
          examples: [["Look at those dark clouds. It’s going to rain.", "Nhìn mây đen kìa. Trời sắp mưa."], ["The lion is yawning. It’s going to sleep.", "Sư tử đang ngáp. Nó sắp ngủ."]] },
        { step: "Step 2 · One or many · Một hay nhiều", title: "It’s, she’s or they’re", titleVi: "It’s, she’s hay they’re", formula: "It’s / She’s / They’re + going to + verb",
          arrows: [["the dolphin", "It’s going to jump.", "Một con vật → It’s."], ["the boys", "They’re going to fall in the pool!", "Nhiều người → They’re."], ["the girl", "She’s going to drop her ice cream.", "Một bạn gái → She’s."]],
          en: "Choose it, she, he or they, then going to.", vi: "Chọn it, she, he hay they, rồi going to.", images: [img("dolphin"), img("boys-pool")],
          examples: [["The dolphin is swimming very fast. It’s going to jump.", "Cá heo đang bơi rất nhanh. Nó sắp nhảy lên."], ["The boys are on the edge of the pool. They’re going to fall in!", "Các bạn trai đứng ở mép hồ. Các bạn ấy sắp ngã xuống!"]] },
        { step: "Step 3 · Not · Không", title: "Say what isn’t going to happen", titleVi: "Nói điều sẽ không xảy ra", formula: "It isn’t / They aren’t + going to + verb",
          arrows: [["The sky is blue.", "It isn’t going to rain.", "Không có dấu hiệu → isn’t going to."], ["The lions are playing.", "They aren’t going to sleep.", "Nhiều con → aren’t going to."]],
          en: "No sign? Say it isn’t going to happen.", vi: "Không thấy dấu hiệu thì nói isn’t / aren’t going to.", images: [img("blue-sky")],
          examples: [["The sky is blue. It isn’t going to rain.", "Trời xanh. Trời sẽ không mưa đâu."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Is it going to …?", titleVi: "Có phải sắp …?", formula: "Is it + going to + verb? → Yes, it is. / No, it isn’t.",
          arrows: [["It’s going to hatch.", "Is it going to hatch?", "Câu hỏi → đưa Is lên đầu."], ["Is it …?", "Yes, it is. / No, it isn’t.", "Trả lời ngắn với is / isn’t."]],
          en: "Put is or are first to ask what’s going to happen.", vi: "Đưa is hoặc are lên đầu để hỏi điều sắp xảy ra.", images: [img("egg"), img("after-hatch")],
          examples: [["Is the egg going to hatch? Yes, it is.", "Quả trứng có sắp nở không? Có."], ["Are the boys going to fall? Yes, they are.", "Các bạn trai có sắp ngã không? Có."]] },
      ], slides: [
        { step: 1, image: img("clouds"), top: "What can you see?", line: "[plain:Look at those dark clouds.]", vi: "Nhìn những đám mây đen kia." },
        { step: 1, images: [img("clouds"), img("after-rain")], top: "So…", build: [["[who:It|be:’s]", "trời"], ["[key:going to]", "sắp"], ["[plain:rain].", "mưa"]], vi: "Trời sắp mưa." },
        { step: 1, image: img("lion"), top: "Yawn!", build: [["[plain:The lion is yawning.]", "sư tử đang ngáp"], ["[who:It|be:’s]", "nó"], ["[key:going to]", "sắp"], ["[plain:sleep].", "ngủ"]], vi: "Sư tử đang ngáp. Nó sắp ngủ." },
        { step: 2, image: img("dolphin"), top: "One animal", line: "[who:It|be:’s] [key:going to] [plain:jump].", vi: "Nó sắp nhảy lên." },
        { step: 2, image: img("boys-pool"), top: "Two boys", build: [["[who:They|be:’re]", "các bạn ấy"], ["[key:going to]", "sắp"], ["[plain:fall in the pool]!", "ngã xuống hồ"]], vi: "Các bạn ấy sắp ngã xuống hồ!" },
        { step: 2, bad: "They’s going to fall.", line: "[who:They|be:’re] [key:going to] [plain:fall].", vi: "They đi với are: They’re." },
        { step: 3, image: img("blue-sky"), top: "Blue sky", build: [["[who:It]", "trời"], ["[be:isn’t]", "không"], ["[key:going to]", "sắp"], ["[plain:rain].", "mưa"]], vi: "Trời sẽ không mưa đâu." },
        { step: 3, pair: ["are not", "aren’t"], vi: "are not = aren’t", say: "are not. aren’t." },
        { step: 4, image: img("egg"), top: "Ask", build: [["[be:Is]", "động từ be"], ["[who:the egg]", "quả trứng"], ["[key:going to]", "có sắp"], ["[plain:hatch]?", "nở"]], vi: "Quả trứng có sắp nở không?" },
        { step: 4, image: img("egg"), ask: { q: "[be:Is] [who:the egg] [key:going to] [plain:hatch]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Quả trứng có sắp nở không?", aVi: "Có." },
        { step: 1, image: img("bear"), ask: { q: "[ask:What] [be:is] [who:the bear] [key:going to] [plain:do]?", a: "[who:It|be:’s] [key:going to] [plain:catch the fish]." }, vi: "Chú gấu sắp làm gì?", aVi: "Nó sắp bắt con cá." },
        { step: 3, image: img("blue-sky"), ask: { q: "[be:Is] [who:it] [key:going to] [plain:rain]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Trời có sắp mưa không?", aVi: "Không." },
      ] },
      oops: { wrong: "Look! The bear is go to catch the fish.", right: "Look! The bear is going to catch the fish.", tip: "Say going to, not go to.", tipVi: "Nói going to, không phải go to." },
    },

    /* ---------- Lesson 5 · Reading (page 62) ---------- */
    {
      id: "5", title: "Meet the pandas!", titleVi: "Làm quen với gấu trúc!", sub: "Read about two pandas at a zoo and find what the zoo does to protect them", subVi: "Đọc về hai chú gấu trúc ở sở thú và tìm xem sở thú bảo vệ chúng thế nào",
      stop: img("pandas"), page: 62,
      words: [
        w("panda", "gấu trúc", "pandas", "Mei Mei is a giant panda.", "Mei Mei là một con gấu trúc lớn."),
        w("bamboo", "cây tre", "bamboo", "Pandas eat bamboo for about twelve hours a day.", "Gấu trúc ăn tre khoảng mười hai tiếng mỗi ngày."),
        w("cub", "con non (gấu con)", "cub", "Bao Bao was a tiny cub.", "Bao Bao từng là một chú gấu con tí hon."),
        w("endangered", "có nguy cơ tuyệt chủng", "bamboo-forest", "Giant pandas are endangered.", "Gấu trúc lớn đang có nguy cơ tuyệt chủng."),
        w("in the wild", "ngoài tự nhiên", "wild-panda", "There are fewer than two thousand pandas in the wild.", "Ngoài tự nhiên còn chưa tới hai nghìn con gấu trúc."),
        w("protect", "bảo vệ", "protect-forest", "The zoo protects the bamboo forests.", "Sở thú bảo vệ những cánh rừng tre."),
      ],
      reading,
      grammar: { title: "Reading for facts", titleVi: "Đọc để tìm thông tin", steps: [
        { step: "Step 1 · Facts · Sự thật", title: "Facts about animals", titleVi: "Thông tin về con vật", formula: "Pandas + verb / A panda + verb + s",
          arrows: [["Pandas eat bamboo.", "A panda eats bamboo.", "Một con → động từ thêm s."], ["They live at a zoo.", "Pandas live at City Zoo.", "Nhiều con → động từ giữ nguyên."]],
          en: "Use the present simple for facts that are always true.", vi: "Dùng thì hiện tại đơn cho những điều luôn đúng.", images: [img("bamboo"), img("pandas")],
          examples: [["Pandas eat bamboo for about twelve hours a day.", "Gấu trúc ăn tre khoảng mười hai tiếng mỗi ngày."], ["A panda eats a lot of bamboo.", "Một con gấu trúc ăn rất nhiều tre."]] },
        { step: "Step 2 · How many? · Bao nhiêu?", title: "Numbers in the text", titleVi: "Con số trong bài", formula: "There are + number + animals + in the wild.",
          arrows: [["How many pandas?", "fewer than two thousand", "Tìm con số trong bài."], ["There is one panda.", "There are two thousand pandas.", "Nhiều con → There are."]],
          en: "Look for numbers to answer How many?", vi: "Tìm con số để trả lời câu hỏi How many?", images: [img("wild-panda")],
          examples: [["There are fewer than two thousand pandas in the wild.", "Ngoài tự nhiên còn chưa tới hai nghìn con gấu trúc."]] },
        { step: "Step 3 · To help · Để giúp", title: "Why do they do it?", titleVi: "Họ làm vậy để làm gì?", formula: "The zoo + gives money + to + verb",
          arrows: [["The zoo gives money.", "The zoo gives money to protect the forests.", "Nói mục đích → to + động từ."], ["Why?", "to protect the forests", "Trả lời Why? bằng to + động từ."]],
          en: "to + verb says why someone does something.", vi: "to + động từ cho biết làm việc đó để làm gì.", images: [img("protect-forest")],
          examples: [["The zoo gives money to protect the bamboo forests.", "Sở thú góp tiền để bảo vệ rừng tre."]] },
        { step: "Step 4 · Next year · Năm tới", title: "The zoo’s plan", titleVi: "Kế hoạch của sở thú", formula: "It is + going to + verb + next year.",
          arrows: [["The zoo plants trees.", "It is going to plant trees.", "Kế hoạch tương lai → going to."], ["now", "next year", "Từ chỉ tương lai: next year."]],
          en: "Plans for the future use going to.", vi: "Kế hoạch cho tương lai dùng going to.", images: [img("bamboo-forest")],
          examples: [["Next year, it is going to plant ten thousand new trees.", "Năm tới, sở thú sẽ trồng mười nghìn cây mới."]] },
      ], slides: [
        { step: 1, image: img("bamboo"), top: "A fact", build: [["[who:Pandas]", "gấu trúc"], ["[key:eat]", "ăn"], ["[plain:bamboo].", "tre"]], vi: "Gấu trúc ăn tre." },
        { step: 1, image: img("pandas"), top: "One panda", line: "[who:A panda] [key:eat|be:s] [plain:bamboo].", vi: "Một con gấu trúc ăn tre." },
        { step: 1, bad: "A panda eat bamboo.", line: "[who:A panda] [key:eats] [plain:bamboo].", vi: "Một con → eats." },
        { step: 2, image: img("wild-panda"), top: "How many?", build: [["[be:There are]", "có"], ["[key:fewer than two thousand]", "chưa tới hai nghìn"], ["[who:pandas]", "con gấu trúc"], ["[plain:in the wild].", "ngoài tự nhiên"]], vi: "Ngoài tự nhiên còn chưa tới hai nghìn con gấu trúc." },
        { step: 3, image: img("protect-forest"), top: "Why?", build: [["[who:The zoo]", "sở thú"], ["[be:gives money]", "góp tiền"], ["[key:to protect]", "để bảo vệ"], ["[plain:the forests].", "những cánh rừng"]], vi: "Sở thú góp tiền để bảo vệ rừng." },
        { step: 4, image: img("bamboo-forest"), top: "The plan", build: [["[plain:Next year,]", "năm tới"], ["[who:it] [be:is]", "sở thú"], ["[key:going to]", "sẽ"], ["[plain:plant new trees].", "trồng cây mới"]], vi: "Năm tới, sở thú sẽ trồng cây mới." },
        { step: 1, image: img("bamboo"), ask: { q: "[ask:What] [be:do] [who:pandas] [key:eat]?", a: "[who:They] [key:eat] [plain:bamboo]." }, vi: "Gấu trúc ăn gì?", aVi: "Chúng ăn tre." },
        { step: 3, image: img("protect-forest"), ask: { q: "[ask:Why] [be:does] [who:the zoo] [key:give money]?", a: "[key:To protect] [plain:the bamboo forests]." }, vi: "Vì sao sở thú góp tiền?", aVi: "Để bảo vệ rừng tre." },
      ] },
      oops: { wrong: "There is two thousand pandas.", right: "There are two thousand pandas.", tip: "Many animals: There are …", tipVi: "Nhiều con vật: There are …" },
    },

    /* ---------- Lesson 6 · Listening and speaking (page 63) ---------- */
    {
      id: "6", title: "Animal fact files", titleVi: "Hồ sơ động vật", sub: "Learn conservation words, fill in fact files by listening and talk about a favorite animal", subVi: "Học từ về bảo tồn, nghe để điền hồ sơ và nói về con vật em thích",
      stop: img("orangutan"), page: 63,
      words: [
        w("habitat", "môi trường sống", "habitat", "A habitat is the place where an animal lives.", "Môi trường sống là nơi con vật sinh sống."),
        w("rainforest", "rừng mưa nhiệt đới", "rainforest", "Orangutans live in the rainforest.", "Đười ươi sống trong rừng mưa nhiệt đới."),
        w("grassland", "đồng cỏ", "grassland", "Cheetahs live on the grassland.", "Báo săn sống trên đồng cỏ."),
        w("ocean", "đại dương", "ocean", "Sea turtles live in the ocean.", "Rùa biển sống ở đại dương."),
        w("mountains", "núi", "mountains", "Snow leopards live in the mountains.", "Báo tuyết sống trên núi."),
        w("extinct", "tuyệt chủng", "dodo", "The dodo is extinct. There aren’t any dodos now.", "Chim dodo đã tuyệt chủng. Bây giờ không còn con nào."),
        w("conservation", "bảo tồn", "conservation", "Conservation means protecting animals and their homes.", "Bảo tồn là bảo vệ động vật và nơi sống của chúng."),
      ],
      listening,
      grammar: { title: "Talk about an animal", titleVi: "Nói về một con vật", steps: [
        { step: "Step 1 · My favorite · Con vật em thích", title: "Name your favorite animal", titleVi: "Nói tên con vật em thích", formula: "My favorite animal is the + animal.",
          arrows: [["I like orangutans.", "My favorite animal is the orangutan.", "Con vật thích nhất → My favorite animal is the …"], ["orangutans", "the orangutan", "Sau is the → dùng số ít."]],
          en: "Start with My favorite animal is the …", vi: "Bắt đầu bằng My favorite animal is the …", images: [img("orangutan")],
          examples: [["My favorite animal is the orangutan.", "Con vật mình thích nhất là đười ươi."]] },
        { step: "Step 2 · Habitat · Nơi sống", title: "Where does it live?", titleVi: "Nó sống ở đâu?", formula: "It lives + in the / on the + habitat.",
          arrows: [["the rainforest", "It lives in the rainforest.", "Rừng, đại dương → in the."], ["the grassland", "It lives on the grassland.", "Đồng cỏ → on the."], ["It live", "It lives", "It → động từ thêm s."]],
          en: "Say where it lives: in the rainforest, on the grassland.", vi: "Nói nơi nó sống: in the rainforest, on the grassland.", images: [img("rainforest"), img("grassland")],
          examples: [["It lives in the rainforest.", "Nó sống trong rừng mưa nhiệt đới."], ["It lives on the grassland.", "Nó sống trên đồng cỏ."]] },
        { step: "Step 3 · Food · Thức ăn", title: "What does it eat?", titleVi: "Nó ăn gì?", formula: "It eats + food.",
          arrows: [["fruit", "It eats fruit.", "Thức ăn → It eats + món."], ["It eat", "It eats", "Nhớ thêm s."]],
          en: "Say what it eats.", vi: "Nói nó ăn gì.", images: [img("cheetah"), img("sea-turtle")],
          examples: [["It eats jellyfish.", "Nó ăn sứa."]] },
        { step: "Step 4 · Danger · Nguy hiểm", title: "Why is it in danger?", titleVi: "Vì sao nó gặp nguy hiểm?", formula: "It’s in danger + because + reason.",
          arrows: [["It’s in danger.", "It’s in danger because …", "Nói lý do → thêm because."], ["plastic in the ocean", "because there is a lot of plastic in the ocean", "Sau because là cả một câu."]],
          en: "Use because to give the reason.", vi: "Dùng because để nói lý do.", images: [img("sea-turtle"), img("conservation")],
          examples: [["It’s in danger because there is a lot of plastic in the ocean.", "Nó gặp nguy hiểm vì có rất nhiều rác nhựa trong đại dương."]] },
      ], slides: [
        { step: 1, image: img("orangutan"), top: "My favorite", build: [["[who:My favorite animal]", "con vật mình thích nhất"], ["[be:is]", "là"], ["[key:the orangutan].", "đười ươi"]], vi: "Con vật mình thích nhất là đười ươi." },
        { step: 2, image: img("rainforest"), top: "Habitat", build: [["[who:It]", "nó"], ["[be:lives]", "sống"], ["[key:in the rainforest].", "trong rừng mưa"]], vi: "Nó sống trong rừng mưa nhiệt đới." },
        { step: 2, image: img("grassland"), top: "On the grassland", line: "[who:It] [be:lives] [key:on the grassland].", vi: "Nó sống trên đồng cỏ." },
        { step: 2, bad: "It live in the ocean.", line: "[who:It] [be:lives] [key:in the ocean].", vi: "It → lives." },
        { step: 3, image: img("sea-turtle"), top: "Food", build: [["[who:It]", "nó"], ["[be:eats]", "ăn"], ["[key:jellyfish].", "sứa"]], vi: "Nó ăn sứa." },
        { step: 4, image: img("sea-turtle"), top: "Why?", build: [["[who:It|be:’s]", "nó"], ["[key:in danger]", "gặp nguy hiểm"], ["[ask:because]", "vì"], ["[plain:there is a lot of plastic].", "có nhiều rác nhựa"]], vi: "Nó gặp nguy hiểm vì có nhiều rác nhựa." },
        { step: 2, image: img("cheetah"), ask: { q: "[ask:Where] [be:does] [who:the cheetah] [key:live]?", a: "[who:It] [be:lives] [key:on the grassland]." }, vi: "Báo săn sống ở đâu?", aVi: "Nó sống trên đồng cỏ." },
        { step: 4, image: img("orangutan"), ask: { q: "[ask:Why] [be:is] [who:the orangutan] [key:in danger]?", a: "[ask:Because] [plain:people are cutting down its forest]." }, vi: "Vì sao đười ươi gặp nguy hiểm?", aVi: "Vì con người đang chặt phá khu rừng của nó." },
      ] },
      oops: { wrong: "The cheetah lives in the grassland.", right: "The cheetah lives on the grassland.", tip: "On the grassland, but in the rainforest and in the ocean.", tipVi: "on the grassland, nhưng in the rainforest và in the ocean." },
    },

    /* ---------- Lesson 7 · Writing (page 64) ---------- */
    {
      id: "7", title: "Save the tiger", titleVi: "Hãy cứu loài hổ", sub: "Find the topic sentence of each paragraph, add details, then plan your own paragraph", subVi: "Tìm câu chủ đề của mỗi đoạn, thêm chi tiết, rồi lên dàn ý đoạn văn của em",
      stop: img("tiger"), page: 64,
      words: [
        w("tiger", "con hổ", "tiger", "Tigers are the biggest cats in the world.", "Hổ là loài mèo lớn nhất thế giới."),
        w("stripes", "sọc vằn", "stripes", "Tigers have orange fur with black stripes.", "Hổ có bộ lông màu cam với sọc đen."),
        w("fur", "bộ lông", "fur", "Some hunters kill tigers for their fur.", "Một số thợ săn giết hổ để lấy da lông."),
        w("hunter", "thợ săn", "hunter", "Hunters are a danger to tigers.", "Thợ săn là mối nguy với loài hổ."),
        w("cut down", "chặt phá", "cut-down", "People cut down the forests where tigers live.", "Con người chặt phá những cánh rừng nơi hổ sống."),
        w("national park", "vườn quốc gia", "national-park", "National parks keep tigers safe.", "Các vườn quốc gia giữ cho hổ được an toàn."),
      ],
      writing,
      grammar: { title: "Writing a paragraph", titleVi: "Viết một đoạn văn", steps: [
        { step: "Step 1 · Topic sentence · Câu chủ đề", title: "Say the main idea first", titleVi: "Nói ý chính trước", formula: "topic sentence = the main idea",
          arrows: [["Tigers are in danger.", "the topic sentence", "Câu nêu ý chính → đặt đầu đoạn."], ["One paragraph", "one main idea", "Mỗi đoạn chỉ một ý chính."]],
          en: "The first sentence tells the reader what the paragraph is about.", vi: "Câu đầu tiên cho người đọc biết đoạn văn nói về gì.", images: [img("tiger")],
          examples: [["Tigers are in danger.", "Hổ đang gặp nguy hiểm."]] },
        { step: "Step 2 · Details · Chi tiết", title: "Add supporting details", titleVi: "Thêm chi tiết bổ trợ", formula: "topic sentence + detail + detail",
          arrows: [["Tigers are in danger.", "People cut down the forests where they live.", "Chi tiết 1 giải thích ý chính."], ["…", "Some hunters kill tigers for their fur.", "Chi tiết 2 thêm thông tin."]],
          en: "Details give facts and reasons about the main idea.", vi: "Chi tiết đưa thông tin và lý do cho ý chính.", images: [img("cut-down"), img("hunter")],
          examples: [["People cut down the forests where they live.", "Con người chặt phá những cánh rừng nơi chúng sống."], ["Some hunters kill tigers for their fur.", "Một số thợ săn giết hổ để lấy da lông."]] },
        { step: "Step 3 · Does it fit? · Có hợp không?", title: "Keep to the main idea", titleVi: "Bám vào ý chính", formula: "detail = about the topic sentence",
          arrows: [["We can help tigers.", "National parks keep tigers safe.", "Chi tiết hợp ý chính → giữ lại."], ["We can help tigers.", "My cat likes milk.", "Chi tiết không liên quan → bỏ đi."]],
          en: "Take out a detail that is about something else.", vi: "Bỏ chi tiết nói về chuyện khác.", images: [img("national-park")],
          examples: [["We can help tigers. National parks keep tigers safe.", "Chúng ta có thể giúp hổ. Các vườn quốc gia giữ cho hổ an toàn."]] },
      ], slides: [
        { step: 1, image: img("tiger"), top: "The main idea", build: [["[who:Tigers]", "hổ"], ["[be:are]", "là"], ["[key:the biggest cats]", "loài mèo lớn nhất"], ["[plain:in the world].", "thế giới"]], vi: "Hổ là loài mèo lớn nhất thế giới." },
        { step: 1, image: img("hunter"), top: "Topic sentence", line: "[who:Tigers] [be:are] [key:in danger].", vi: "Hổ đang gặp nguy hiểm." },
        { step: 2, image: img("cut-down"), top: "Detail 1", build: [["[who:People]", "con người"], ["[key:cut down]", "chặt phá"], ["[plain:the forests]", "những cánh rừng"], ["[plain:where they live].", "nơi chúng sống"]], vi: "Con người chặt phá những cánh rừng nơi chúng sống." },
        { step: 2, image: img("hunter"), top: "Detail 2", line: "[who:Some hunters] [key:kill] [plain:tigers] [plain:for their fur].", vi: "Một số thợ săn giết hổ để lấy da lông." },
        { step: 3, image: img("national-park"), top: "Does it fit?", line: "[who:We] [be:can] [key:help] [plain:tigers].", line2: "[plain:Parks keep them safe.]", vi: "Chi tiết này hợp với ý chính." },
        { step: 3, bad: "We can help tigers. My cat likes milk.", line: "[who:We] [be:can] [key:help] [plain:tigers].", vi: "Câu về con mèo không hợp ý chính: bỏ đi." },
        { step: 1, image: img("national-park"), ask: { q: "[ask:What] [be:is] [who:the topic sentence]?", a: "[who:We] [be:can] [key:help] [plain:tigers]." }, vi: "Câu chủ đề là câu nào?", aVi: "Chúng ta có thể giúp loài hổ." },
        { step: 2, image: img("stripes"), ask: { q: "[ask:What] [be:do] [who:tigers] [key:have]?", a: "[plain:Orange fur] [plain:with] [key:black stripes]." }, vi: "Hổ có gì?", aVi: "Bộ lông cam với sọc đen." },
      ] },
      oops: { wrong: "Tigers are in danger. I like ice cream.", right: "Tigers are in danger. Some hunters kill tigers for their fur.", tip: "Every detail must be about the topic sentence.", tipVi: "Mọi chi tiết phải nói về câu chủ đề." },
    },

    /* ---------- Lesson 8 · Review and song (page 65) ---------- */
    {
      id: "8", title: "Crazy about wildlife!", titleVi: "Mê thế giới hoang dã!", sub: "Sing the song, put each animal in its place in the park, and tell plans from predictions", subVi: "Hát bài hát, xếp mỗi con vật vào đúng chỗ trong công viên, phân biệt kế hoạch và dự đoán",
      stop: img("song"), page: 65,
      words: [
        w("parrot", "con vẹt", "parrot", "The parrot lives in the aviary.", "Con vẹt sống trong chuồng chim lớn."),
        w("crocodile", "cá sấu", "crocodile", "The crocodile lives in the reptile house.", "Cá sấu sống trong nhà bò sát."),
        w("butterfly", "con bướm", "butterfly", "The butterfly lives in the insect house.", "Con bướm sống trong nhà côn trùng."),
        w("shark", "cá mập", "shark", "The shark lives in the aquarium.", "Cá mập sống trong thủy cung."),
        w("seal", "hải cẩu", "seal", "The seal swims in the pool.", "Hải cẩu bơi trong hồ nước."),
        w("elephant", "con voi", "elephant", "The elephant lives in the big enclosure.", "Con voi sống trong khu rào lớn."),
      ],
      homes: [["parrot", "aviary"], ["crocodile", "reptile house"], ["butterfly", "insect house"], ["shark", "aquarium"], ["seal", "pool"], ["elephant", "enclosure"]],
      song: { title: "Crazy about wildlife", titleVi: "Mê thế giới hoang dã", page: 65,
        note: "Play the song from the book’s audio. Stand up when you hear the word wildlife, and clap when you hear crazy.",
        noteVi: "Mở bài hát trong sách. Đứng lên khi nghe từ wildlife, và vỗ tay khi nghe từ crazy.",
        listenFor: ["crazy", "wildlife"] },
      grammar: { title: "Plan or prediction?", titleVi: "Kế hoạch hay dự đoán?", steps: [
        { step: "Step 1 · A plan · Kế hoạch", title: "We decided before", titleVi: "Đã quyết định từ trước", formula: "plan: I’m / We’re + going to + verb",
          arrows: [["We decided yesterday.", "We’re going to visit the aquarium.", "Đã quyết định trước → kế hoạch."], ["plan", "going to", "Kế hoạch dùng going to."]],
          en: "A plan: we decided before.", vi: "Kế hoạch: mình đã quyết định từ trước.", images: [img("aquarium")],
          examples: [["We’re going to visit the aquarium on Saturday.", "Thứ Bảy chúng mình sẽ đi thủy cung."]] },
        { step: "Step 2 · A prediction · Dự đoán", title: "We can see a sign", titleVi: "Thấy dấu hiệu", formula: "prediction: Look! + it’s + going to + verb",
          arrows: [["The crocodile’s mouth is open.", "It’s going to eat!", "Thấy dấu hiệu → dự đoán."], ["prediction", "going to", "Dự đoán từ dấu hiệu cũng dùng going to."]],
          en: "A prediction: we can see a sign now.", vi: "Dự đoán: mình thấy dấu hiệu ngay lúc này.", images: [img("crocodile")],
          examples: [["Look! The crocodile’s mouth is open. It’s going to eat!", "Nhìn kìa! Miệng cá sấu đang há. Nó sắp ăn!"]] },
        { step: "Step 3 · Where? · Ở đâu?", title: "Each animal’s place", titleVi: "Chỗ ở của mỗi con vật", formula: "The + animal + lives in the + place.",
          arrows: [["parrot", "The parrot lives in the aviary.", "Chim → chuồng chim lớn."], ["seal", "The seal swims in the pool.", "Hải cẩu → hồ nước."]],
          en: "Put each animal in its place.", vi: "Xếp mỗi con vật vào đúng chỗ.", images: [img("parrot"), img("seal")],
          examples: [["The butterfly lives in the insect house.", "Con bướm sống trong nhà côn trùng."]] },
      ], slides: [
        { step: 1, image: img("aquarium"), top: "A plan", build: [["[who:We|be:’re]", "chúng mình"], ["[key:going to]", "sẽ"], ["[plain:visit the aquarium]", "đi thủy cung"], ["[plain:on Saturday].", "vào thứ Bảy"]], vi: "Thứ Bảy chúng mình sẽ đi thủy cung." },
        { step: 2, image: img("crocodile"), top: "A prediction", build: [["[plain:Look! Its mouth is open.]", "nhìn kìa, miệng nó đang há"], ["[who:It|be:’s]", "nó"], ["[key:going to]", "sắp"], ["[plain:eat]!", "ăn"]], vi: "Nhìn kìa! Miệng nó đang há. Nó sắp ăn!" },
        { step: 2, image: img("crocodile"), top: "Plan or prediction?", line: "[who:It|be:’s] [key:going to] [plain:eat]!", vi: "Dự đoán: mình thấy dấu hiệu." },
        { step: 3, image: img("parrot"), top: "Where?", build: [["[who:The parrot]", "con vẹt"], ["[be:lives]", "sống"], ["[key:in the aviary].", "trong chuồng chim lớn"]], vi: "Con vẹt sống trong chuồng chim lớn." },
        { step: 3, image: img("shark"), ask: { q: "[ask:Where] [be:does] [who:the shark] [key:live]?", a: "[who:It] [be:lives] [key:in the aquarium]." }, vi: "Cá mập sống ở đâu?", aVi: "Nó sống trong thủy cung." },
        { step: 1, image: img("souvenir"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:buy]?", a: "[who:I|be:’m] [key:going to] [plain:buy a toy panda]." }, vi: "Bạn định mua gì?", aVi: "Mình sẽ mua một con gấu trúc đồ chơi." },
      ] },
      oops: { wrong: "The shark lives in the pool.", right: "The shark lives in the aquarium.", tip: "Seals swim in the pool. Sharks and fish live in the aquarium.", tipVi: "Hải cẩu bơi ở hồ nước. Cá mập và cá sống trong thủy cung." },
    },
  ];

  /* ---------- questions: about twelve per lesson, plus a few mixed ---------- */
  const Q = [];
  const mc = (lesson, prompt, answer, options, extra = {}) => Q.push({ lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (lesson, prompt, answer, extra = {}) => Q.push({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...extra });
  const blank = (lesson, prompt, answer, accept, extra = {}) => Q.push({ lesson, mode: "blank", prompt, answer, accept, ...extra });
  const scr = (lesson, answer, extra = {}) => Q.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* 1 · story */
  mc("1", "Who is at the gate of the wildlife park?", "a TV crew", ["a TV crew", "a doctor", "a pirate"], { image: img("story-1") });
  mc("1", "Which animals is the TV crew going to film?", "the baby elephant and the parrots", ["the baby elephant and the parrots", "the sharks and the seals", "the lions and the tigers"], { image: img("story-2") });
  mc("1", "Look at those dark clouds. It’s going to ___!", "rain", ["rain", "sleep", "jump"], { image: img("story-3") });
  mc("1", "What is the monkey going to take?", "the sandwich", ["the sandwich", "the tickets", "the parrot"], { image: img("story-4") });
  mc("1", "Who filmed the monkey?", "Libby", ["Libby", "Max", "Rosa"], { image: img("story-5") });
  mc("1", "What does Rosa give the club?", "free tickets", ["free tickets", "a baby elephant", "a camera"], { image: img("story-6") });
  tf("1", "The parrots are going to fly inside.", "True", { image: img("story-3") });
  tf("1", "Max is going to show the video next year.", "False", { hint: "Max says tonight." });
  tf("1", "The tickets are for a whole year.", "True");
  mc("1", "“Which animals ___ you going to film?”", "are", ["are", "is", "do"]);
  blank("1", "We’re going ___ film the animals.", "to", ["to"]);
  scr("1", "It’s going to rain!");

  /* 2 · places and people words */
  mc("2", "Where can you see parrots?", "in the aviary", ["in the aviary", "in the aquarium", "in the gift shop"], { image: img("aviary") });
  mc("2", "Where do snakes and lizards live?", "in the reptile house", ["in the reptile house", "in the insect house", "in the pool"], { image: img("reptile-house") });
  mc("2", "Where do sharks swim?", "in the aquarium", ["in the aquarium", "in the picnic area", "in the aviary"], { image: img("aquarium") });
  mc("2", "Where can you buy a toy panda?", "at the gift shop", ["at the gift shop", "in the enclosure", "in the reptile house"], { image: img("gift-shop") });
  mc("2", "Where can you eat your sandwiches?", "in the picnic area", ["in the picnic area", "in the aquarium", "in the insect house"], { image: img("picnic-area") });
  mc("2", "What’s this place?", "insect house", ["insect house", "pool", "enclosure"], { image: img("insect-house") });
  mc("2", "A person who visits a park is a ___.", "visitor", ["visitor", "visiter", "visiting"]);
  mc("2", "A person who keeps and looks after animals is a ___.", "keeper", ["keeper", "keepor", "keeping"]);
  mc("2", "A person who explores is an ___.", "explorer", ["explorer", "exploreer", "exploror"]);
  tf("2", "A photographer takes photos.", "True", { image: img("photographer") });
  tf("2", "The seals swim in the gift shop.", "False", { hint: "Seals swim in the pool." });
  blank("2", "invent → the person: ___", "inventor", ["inventor"], { image: img("inventor") });

  /* 3 · going to for plans */
  mc("3", "I ___ going to take photos.", "am", ["am", "is", "are"], { image: img("take-photos") });
  mc("3", "We ___ going to feed the goats.", "are", ["are", "is", "am"], { image: img("feed-goats") });
  mc("3", "Ed is going to ___ the seals.", "watch", ["watch", "watches", "watching"], { image: img("watch-seals") });
  mc("3", "Kate ___ going to ride the park train.", "is", ["is", "are", "am"], { image: img("park-train") });
  mc("3", "“Are you going to have a picnic?” “Yes, I ___.”", "am", ["am", "are", "do"], { image: img("have-picnic") });
  mc("3", "“Is Libby going to buy a souvenir?” “No, she ___.”", "isn’t", ["isn’t", "aren’t", "doesn’t"], { image: img("souvenir") });
  mc("3", "What ___ you going to do?", "are", ["are", "is", "do"]);
  tf("3", "“We aren’t going to feed the crocodiles” means we will not feed them.", "True", { image: img("see-crocodiles") });
  tf("3", "This is right: “She’s going to draws the birds.”", "False", { hint: "After going to, the verb has no s." });
  blank("3", "They ___ going to see the crocodiles.", "are", ["are"]);
  scr("3", "We’re going to have a picnic.");
  scr("3", "What are you going to do?");

  /* 4 · going to for predictions */
  mc("4", "Look at the dark clouds. It’s going to ___.", "rain", ["rain", "hatch", "eat"], { image: img("clouds") });
  mc("4", "The dolphin is swimming very fast. It’s going to ___.", "jump", ["jump", "sleep", "rain"], { image: img("dolphin") });
  mc("4", "The lion is yawning. It’s going to ___.", "sleep", ["sleep", "jump", "splash"], { image: img("lion") });
  mc("4", "The egg has a crack in it. It’s going to ___.", "hatch", ["hatch", "rain", "catch"], { image: img("egg") });
  mc("4", "The elephant’s trunk is full of water. It’s going to ___ the visitors.", "splash", ["splash", "sleep", "hatch"], { image: img("elephant-trunk") });
  mc("4", "The boys are on the edge of the pool. ___ going to fall in!", "They’re", ["They’re", "It’s", "He’s"], { image: img("boys-pool") });
  mc("4", "The sky is blue. It ___ going to rain.", "isn’t", ["isn’t", "aren’t", "is"], { image: img("blue-sky") });
  mc("4", "“Is the bear going to catch the fish?” “Yes, it ___.”", "is", ["is", "does", "are"], { image: img("bear") });
  tf("4", "The giraffe’s mouth is next to the leaves. It’s going to eat them.", "True", { image: img("giraffe") });
  tf("4", "The ice cream is on the edge of the cone. It isn’t going to fall.", "False", { image: img("ice-cream"), hint: "It’s on the edge, so it’s going to fall." });
  blank("4", "Look! The bear is ___ to catch the fish.", "going", ["going"]);
  scr("4", "The egg is going to hatch.");

  /* 5 · reading */
  const P5 = reading.paras.map((p) => p.en).join(" ");
  mc("5", "Where do Mei Mei and Bao Bao live?", "at City Zoo", ["at City Zoo", "in the rainforest", "in the aquarium"], { passage: P5, image: img("pandas") });
  mc("5", "What do pandas eat?", "bamboo", ["bamboo", "fish", "meat"], { passage: P5, image: img("bamboo") });
  mc("5", "How long do pandas eat every day?", "about twelve hours", ["about twelve hours", "about two hours", "about twenty hours"], { passage: P5 });
  mc("5", "How big was Bao Bao when he was born?", "as small as a banana", ["as small as a banana", "as big as a car", "as big as his mom"], { passage: P5, image: img("cub") });
  mc("5", "Why does the zoo give money?", "to protect the bamboo forests", ["to protect the bamboo forests", "to buy a new gift shop", "to build a bigger aquarium"], { passage: P5, image: img("protect-forest") });
  mc("5", "What is the zoo going to do next year?", "plant ten thousand new trees", ["plant ten thousand new trees", "buy two new pandas", "close the panda house"], { passage: P5 });
  mc("5", "“Endangered” means ___.", "there are very few of them", ["there are very few of them", "they are very big", "they are very fast"]);
  tf("5", "There are more than two thousand pandas in the wild.", "False", { passage: P5, hint: "Fewer than two thousand." });
  tf("5", "The keepers bring the pandas fresh bamboo every morning.", "True", { passage: P5 });
  tf("5", "The keepers looked after Bao Bao day and night.", "True", { passage: P5 });
  blank("5", "A baby panda is called a ___.", "cub", ["cub"], { image: img("cub") });
  mc("5", "A panda ___ bamboo.", "eats", ["eats", "eat", "eating"], { image: img("bamboo") });

  /* 6 · listening and conservation words */
  mc("6", "Where does the orangutan live?", "in the rainforest", ["in the rainforest", "in the ocean", "on the grassland"], { image: img("orangutan") });
  mc("6", "What does the sea turtle eat?", "jellyfish", ["jellyfish", "fruit", "meat"], { image: img("sea-turtle") });
  mc("6", "Why is the cheetah in danger?", "It has fewer places to live and hunt.", ["It has fewer places to live and hunt.", "It eats too much fruit.", "It can’t run fast."], { image: img("cheetah") });
  mc("6", "Why is the sea turtle in danger?", "There is a lot of plastic in the ocean.", ["There is a lot of plastic in the ocean.", "People are cutting down the grassland.", "It is too cold."], { image: img("sea-turtle") });
  mc("6", "The place where an animal lives is its ___.", "habitat", ["habitat", "souvenir", "aviary"], { image: img("habitat") });
  mc("6", "There aren’t any dodos now. The dodo is ___.", "extinct", ["extinct", "endangered", "hungry"], { image: img("dodo") });
  mc("6", "Cheetahs live ___ the grassland.", "on", ["on", "at", "under"], { image: img("grassland") });
  mc("6", "It’s in danger ___ people are cutting down its forest.", "because", ["because", "and", "so"]);
  tf("6", "Kate’s favorite animal is the orangutan.", "True", { image: img("orangutan") });
  tf("6", "Snow leopards live in the ocean.", "False", { image: img("mountains"), hint: "They live in the mountains." });
  blank("6", "My favorite animal is the cheetah. It ___ meat. (eat)", "eats", ["eats"]);
  scr("6", "It lives in the rainforest.");

  /* 7 · writing */
  mc("7", "What is a topic sentence?", "the sentence with the main idea", ["the sentence with the main idea", "the last word of the article", "a sentence about something else"]);
  mc("7", "Which is the topic sentence? “Tigers are in danger. People cut down their forests. Some hunters kill tigers.”", "Tigers are in danger.", ["Tigers are in danger.", "People cut down their forests.", "Some hunters kill tigers."], { image: img("hunter") });
  mc("7", "Topic sentence: “We can help tigers.” Which detail fits?", "National parks keep tigers safe.", ["National parks keep tigers safe.", "My cat likes milk.", "I have a red bike."], { image: img("national-park") });
  mc("7", "Topic sentence: “Tigers are the biggest cats in the world.” Which detail fits?", "A tiger can be three meters long.", ["A tiger can be three meters long.", "Pandas eat bamboo.", "We had a picnic."], { image: img("tiger") });
  mc("7", "Tigers have orange fur with black ___.", "stripes", ["stripes", "spots", "feathers"], { image: img("stripes") });
  mc("7", "Some ___ kill tigers for their fur.", "hunters", ["hunters", "keepers", "visitors"], { image: img("hunter") });
  mc("7", "People ___ the forests where tigers live.", "cut down", ["cut down", "swim in", "fly over"], { image: img("cut-down") });
  tf("7", "Every detail must be about the topic sentence.", "True");
  tf("7", "A paragraph has three main ideas.", "False", { hint: "One paragraph, one main idea." });
  tf("7", "National parks keep tigers safe.", "True", { image: img("national-park") });
  blank("7", "Tigers are the biggest ___ in the world.", "cats", ["cats"], { image: img("tiger") });
  scr("7", "We can help tigers.");

  /* 8 · review and song */
  mc("8", "Where does the parrot live?", "in the aviary", ["in the aviary", "in the aquarium", "in the reptile house"], { image: img("parrot") });
  mc("8", "Where does the crocodile live?", "in the reptile house", ["in the reptile house", "in the insect house", "in the gift shop"], { image: img("crocodile") });
  mc("8", "Where does the butterfly live?", "in the insect house", ["in the insect house", "in the pool", "in the aviary"], { image: img("butterfly") });
  mc("8", "Where does the seal swim?", "in the pool", ["in the pool", "in the insect house", "in the picnic area"], { image: img("seal") });
  mc("8", "“We’re going to visit the aquarium on Saturday.” This is a ___.", "plan", ["plan", "prediction", "fact file"]);
  mc("8", "“Look! The crocodile’s mouth is open. It’s going to eat!” This is a ___.", "prediction", ["prediction", "plan", "topic sentence"], { image: img("crocodile") });
  mc("8", "What’s the name of the song?", "Crazy about wildlife", ["Crazy about wildlife", "Lights, camera, monkey!", "Meet the pandas!"], { image: img("song") });
  tf("8", "The shark lives in the aquarium.", "True", { image: img("shark") });
  tf("8", "The elephant lives in the insect house.", "False", { image: img("elephant"), hint: "It lives in the big enclosure." });
  blank("8", "The parrot lives in the ___.", "aviary", ["aviary"], { image: img("parrot") });
  scr("8", "We’re going to visit the aquarium.");
  scr("8", "The butterfly lives in the insect house.");

  /* mixed */
  mc("mix", "Which sentence is a prediction?", "Look at the clouds! It’s going to rain.", ["Look at the clouds! It’s going to rain.", "We’re going to visit the zoo on Sunday.", "I’m going to buy a souvenir."]);
  mc("mix", "Which word names a person?", "photographer", ["photographer", "aviary", "habitat"]);
  mc("mix", "Pandas are endangered ___ there are very few of them.", "because", ["because", "but", "or"]);
  tf("mix", "Sea turtles live in the reptile house.", "False", { hint: "They live in the ocean." });
  tf("mix", "A keeper looks after the animals at the park.", "True", { image: img("keeper") });
  scr("mix", "The monkey is going to take the sandwich.");
  Q.forEach((q, i) => { q.id = `w6-${q.lesson}-${String(i + 1).padStart(2, "0")}`; });

  window.PEA_UNIT = {
    meta: { id: "ff5-unit6-wild-cam", title: "Wild Cam", titleWords: ["Wild", "Cam"], course: "Family and Friends 5 · Unit 6",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a photographer’s camera kit: hidden camera traps snap the animals of Green Hill, and the photos are developed for an Earth Day exhibition",
      navigation: "a camera strap holding eight trail cameras, CAM 1 to CAM 8: each lens shows its lesson, a shot counter counts the prints played, and a small lamp lights once all are played; then the darkroom, the camera bag and the games",
      signature: "camera-trap pairs: the first frame shows the sign, the class says what’s going to happen, the next frame shows it; words are contact-sheet prints circled in grease pencil; the big review develops twelve negatives into a photo wall",
      fonts: ["Bai Jamjuree", "Lexend", "Mansalva"],
      palette: ["#2b3a2f", "#ffcf3f", "#c2502a", "#c7e8f2", "#7b3f8f", "#f4efe3"],
      motifs: ["viewfinder corner brackets", "contact sheets with frame numbers", "grease-pencil circles", "film-strip sprocket holes", "camouflage camera cases"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A hidden trail camera on a tree trunk at the wildlife park; through the leaves an elephant, parrots and a curious monkey look at it", focus: "55% 45%",
      line: "Set the camera traps, plan the shoot and say what’s going to happen next!", lineVi: "Đặt bẫy máy ảnh, lên kế hoạch quay và nói điều sắp xảy ra!", start: "Switch on the cameras" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby with a camera on a strap, giving a thumbs-up",
      hello: "Hi, I’m Libby! Our photos are still negatives. Answer a question and one photo develops!", helloVi: "Chào, mình là Libby! Ảnh của chúng mình vẫn là phim âm bản. Trả lời một câu hỏi để rửa một tấm ảnh nhé!" },
    lessons,
    final: {
      intro: "Develop twelve photos for the Earth Day exhibition at Green Hill Wildlife Park.", introVi: "Rửa mười hai tấm ảnh cho triển lãm Ngày Trái Đất ở Công viên Green Hill.",
      stop: img("photo-wall"),
      summary: [
        { lesson: "Lights, camera, monkey!", lessonVi: "Đèn, máy quay, khỉ!", cue: "Which animals are you going to film?", cueVi: "Các anh định quay những con vật nào?", reply: "The baby elephant and the parrots.", replyVi: "Voi con và những chú vẹt.", key: "We’re going to … for a plan", keyVi: "We’re going to … để nói kế hoạch" },
        { lesson: "Around the park", lessonVi: "Dạo quanh công viên", cue: "Where can you see parrots?", cueVi: "Em có thể thấy vẹt ở đâu?", reply: "You can see parrots in the aviary.", replyVi: "Em có thể thấy vẹt trong chuồng chim lớn.", key: "visit → visitor, keep → keeper", keyVi: "Từ chỉ người: -er, -or" },
        { lesson: "Our plans for the day", lessonVi: "Kế hoạch trong ngày", cue: "What are you going to do?", cueVi: "Bạn định làm gì?", reply: "I’m going to take photos.", replyVi: "Mình sẽ chụp ảnh.", key: "am / is / are + going to + verb", keyVi: "am / is / are + going to + động từ" },
        { lesson: "What’s going to happen?", lessonVi: "Điều gì sắp xảy ra?", cue: "The lion is yawning. What’s going to happen?", cueVi: "Sư tử đang ngáp. Điều gì sắp xảy ra?", reply: "It’s going to sleep.", replyVi: "Nó sắp ngủ.", key: "a sign now → going to", keyVi: "thấy dấu hiệu → going to" },
        { lesson: "Meet the pandas!", lessonVi: "Làm quen với gấu trúc!", cue: "What does the zoo do to protect pandas?", cueVi: "Sở thú làm gì để bảo vệ gấu trúc?", reply: "It gives money to protect the bamboo forests.", replyVi: "Sở thú góp tiền để bảo vệ rừng tre.", key: "to + verb says why", keyVi: "to + động từ: để làm gì" },
        { lesson: "Animal fact files", lessonVi: "Hồ sơ động vật", cue: "Where does the cheetah live?", cueVi: "Báo săn sống ở đâu?", reply: "It lives on the grassland.", replyVi: "Nó sống trên đồng cỏ.", key: "It’s in danger because …", keyVi: "It’s in danger because …" },
        { lesson: "Save the tiger", lessonVi: "Hãy cứu loài hổ", cue: "What’s the topic sentence?", cueVi: "Câu chủ đề là câu nào?", reply: "Tigers are in danger.", replyVi: "Hổ đang gặp nguy hiểm.", key: "topic sentence + details", keyVi: "câu chủ đề + chi tiết" },
        { lesson: "Crazy about wildlife!", lessonVi: "Mê thế giới hoang dã!", cue: "Where does the shark live?", cueVi: "Cá mập sống ở đâu?", reply: "It lives in the aquarium.", replyVi: "Nó sống trong thủy cung.", key: "plan or prediction?", keyVi: "kế hoạch hay dự đoán?" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "negative",
      items: [
        { word: "aviary", vi: "chuồng chim lớn", image: img("aviary") }, { word: "aquarium", vi: "thủy cung", image: img("aquarium") },
        { word: "reptile house", vi: "nhà bò sát", image: img("reptile-house") }, { word: "insect house", vi: "nhà côn trùng", image: img("insect-house") },
        { word: "dolphin", vi: "cá heo", image: img("dolphin") }, { word: "lion", vi: "sư tử", image: img("lion") },
        { word: "panda", vi: "gấu trúc", image: img("pandas") }, { word: "cub", vi: "gấu con", image: img("cub") },
        { word: "orangutan", vi: "đười ươi", image: img("orangutan") }, { word: "sea turtle", vi: "rùa biển", image: img("sea-turtle") },
        { word: "tiger", vi: "con hổ", image: img("tiger") }, { word: "parrot", vi: "con vẹt", image: img("parrot") },
      ],
      board: "Developed {n} of {total} photos", boardVi: "Đã rửa {n}/{total} tấm ảnh",
      got: "Yes! The {word} photo is developing.", gotVi: "Đúng rồi! Ảnh {vi} đang hiện ra.",
      all: "Every photo is ready. The Earth Day exhibition is open!", allVi: "Tất cả ảnh đã xong. Triển lãm Ngày Trái Đất khai mạc rồi!",
      some: "Some photos are still negatives. Try again!", someVi: "Vẫn còn ảnh âm bản. Thử lại nhé!",
      again: "Hang new negatives", againVi: "Treo phim mới",
      how: "Answer to develop the next photo.", finish: "Open the exhibition", cheerAll: "Great shots!", cheerSome: "Keep shooting!",
    },
    questions: Q,
  };
})();
