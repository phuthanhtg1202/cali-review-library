/* Backstage Mirror, Family and Friends 1 Unit 10 “A new friend!” (Student Book pages 80–87, with Fluency Time 4 and the Craft).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/backstage.js.
   Most pictures under assets/img/ are the finished Cali Book 1 Unit 10 artwork; a few are placeholders: ART-PROMPTS.md lists every file. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the card's bulb colour) */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the hair the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#2a0a1c", accent1: "#ffc94a", accent2: "#b4233a", accent3: "#f59ec0", accent4: "#6b2e8a", paper: "#fff7ee", ink: "#24122a" };

  const story = {
    title: "A new friend!", titleVi: "Một người bạn mới!", right: ["Tim", "Alice and Adam"],
    panels: [
      { image: img("story-1"), alt: "Rosy shows Tim a photo of Alice with her teddy bear", lines: [
        ["Rosy", "I have a new friend. Look, this is Alice with her teddy bear.", "Mình có một người bạn mới. Nhìn này, đây là Alice với con gấu bông của bạn ấy."],
        ["Tim", "She has curly hair.", "Bạn ấy có mái tóc xoăn."]] },
      { image: img("story-2"), alt: "Rosy and Tim talk in front of the school", lines: [
        ["Rosy", "Yes. And she has blue eyes.", "Ừ. Và bạn ấy có đôi mắt xanh."],
        ["Tim", "My new friend is Adam. He has curly hair, too. But he doesn’t have blue eyes.", "Bạn mới của mình là Adam. Bạn ấy cũng có tóc xoăn. Nhưng bạn ấy không có mắt xanh."]] },
      { image: img("story-3"), alt: "Tim points at Adam and Alice across the playground", lines: [
        ["Tim", "Look over there. It’s Adam.", "Nhìn đằng kia kìa. Adam đó."],
        ["Rosy", "He’s with Alice.", "Bạn ấy đang ở cùng Alice."]] },
      { image: img("story-4"), alt: "Rosy, Tim, Alice and Adam meet in the playground", lines: [
        ["Tim", "Are you friends?", "Hai bạn là bạn bè à?"],
        ["Alice and Adam", "We’re brother and sister.", "Chúng mình là anh em."],
        ["Rosy", "We’re cousins. And now we’re all friends.", "Chúng mình là anh em họ. Và giờ tất cả chúng mình là bạn bè."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 80) ---------- */
    {
      id: "1", title: "Hair words", titleVi: "Từ tả mái tóc", sub: "Rosy and Tim each have a new friend", subVi: "Rosy và Tim đều có một người bạn mới",
      stop: img("curly"), page: 80, cols: 3,
      words: [
        w("long", "dài", "long", "She has long hair.", "Bạn ấy có mái tóc dài.", { tag: "gold", zoom: [22, 70, 2.2] }),
        w("short", "ngắn", "short", "He has short hair.", "Bạn ấy có mái tóc ngắn.", { tag: "rose", zoom: [50, 12, 2.2] }),
        w("blond", "vàng hoe", "blond", "He has blond hair.", "Bạn ấy có mái tóc vàng hoe.", { tag: "violet", zoom: [50, 12, 2.2] }),
        w("brown", "màu nâu", "brown", "He has brown hair.", "Bạn ấy có mái tóc màu nâu.", { tag: "red", zoom: [45, 15, 2.2] }),
        w("curly", "xoăn", "curly", "He has curly hair.", "Bạn ấy có mái tóc xoăn.", { tag: "gold", zoom: [72, 30, 2.4] }),
        w("straight", "thẳng", "straight", "She has straight hair.", "Bạn ấy có mái tóc thẳng.", { tag: "rose", zoom: [22, 55, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · A new friend · Bạn mới", title: "Show a new friend", titleVi: "Giới thiệu bạn mới", formula: "I have + a new friend. → This is + name.",
          arrows: [["friend", "a new friend", "Một người bạn → a new friend."], ["name", "This is Alice.", "Giới thiệu ai đó: This is + tên."]],
          en: "Say you have a new friend and show them.", vi: "Nói em có bạn mới và giới thiệu bạn ấy.", image: img("story-1"),
          examples: [["I have a new friend.", "Mình có một người bạn mới."], ["Look, this is Alice with her teddy bear.", "Nhìn này, đây là Alice với con gấu bông của bạn ấy."]] },
        { step: "Step 2 · Hair · Tóc", title: "Say how a friend looks", titleVi: "Tả bạn trông thế nào", formula: "He / She + has + hair word + hair.",
          arrows: [["hair", "curly hair", "Từ tả tóc đứng trước hair."], ["He has curly hair.", "He has curly hair, too.", "Giống người trước → thêm too."]],
          en: "has + a hair word + hair.", vi: "has + từ tả tóc + hair.", image: img("story-2"),
          examples: [["She has curly hair.", "Bạn ấy có mái tóc xoăn."], ["He has curly hair, too.", "Bạn ấy cũng có tóc xoăn."]] },
        { step: "Step 3 · Family · Gia đình", title: "Are you friends?", titleVi: "Các bạn là bạn bè à?", formula: "Are you + friends? → We’re + brother and sister / cousins.",
          arrows: [["We are", "We’re", "We are viết ngắn là We’re."]],
          en: "Ask how people know each other.", vi: "Hỏi mọi người quen nhau thế nào.", image: img("story-4"),
          examples: [["Are you friends?", "Hai bạn là bạn bè à?"], ["We’re brother and sister.", "Chúng mình là anh em."], ["We’re cousins.", "Chúng mình là anh em họ."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "A new friend", build: [["[who:I] [key:have]", "mình có"], ["[plain:a new friend].", "một người bạn mới"]], vi: "Mình có một người bạn mới." },
        { step: 1, image: img("alice"), top: "Show her", line: "[ask:Look,] [be:this is] [who:Alice].", vi: "Nhìn này, đây là Alice." },
        { step: 2, image: img("alice"), top: "Her hair", build: [["[who:She]", "bạn ấy (nữ)"], ["[key:has]", "có"], ["[plain:curly hair].", "tóc xoăn"]], vi: "Bạn ấy có mái tóc xoăn." },
        { step: 2, image: img("adam"), top: "too", line: "[who:He] [key:has] [plain:curly hair], [be:too].", vi: "Bạn ấy cũng có tóc xoăn." },
        { step: 3, image: img("story-4"), top: "Ask", line: "[be:Are] [who:you] [plain:friends]?", vi: "Hai bạn là bạn bè à?" },
        { step: 3, pair: ["We’re", "We are"], vi: "We’re là cách viết ngắn của We are.", say: "We’re. We are." },
        { step: 3, image: img("story-4"), top: "Family", line: "[who:We’re] [key:brother and sister].", line2: "[who:We’re] [key:cousins].", vi: "Chúng mình là anh em. Chúng mình là anh em họ." },
        { step: 2, image: img("long"), ask: { q: "[ask:What] [plain:hair] [be:does] [who:she] [key:have]?", a: "[who:She] [key:has] [plain:long hair]." }, vi: "Bạn ấy có mái tóc thế nào?", aVi: "Bạn ấy có mái tóc dài." },
      ] },
      story,
      oops: { wrong: "She have curly hair.", right: "She has curly hair.", tip: "He or she: use has.", tipVi: "He, she đi với has." },
    },

    /* ---------- Lesson 2 · Grammar (page 81) ---------- */
    {
      id: "2", title: "has / doesn’t have", titleVi: "có / không có", sub: "Say what someone has and doesn’t have", subVi: "Nói ai đó có gì và không có gì",
      stop: img("alice"), page: 81, cols: 3,
      words: [
        w("short hair", "tóc ngắn", "adam", "He has short hair.", "Bạn ấy có tóc ngắn.", { tag: "red" }),
        w("blue eyes", "mắt xanh", "alice", "She has blue eyes.", "Bạn ấy có mắt xanh.", { tag: "violet" }),
        w("black eyes", "mắt đen", "teddy", "It has black eyes.", "Nó có mắt đen.", { tag: "gold" }),
        w("blond hair", "tóc vàng hoe", "blond-boy", "He has blond hair.", "Bạn ấy có tóc vàng hoe.", { tag: "gold" }),
        w("straight hair", "tóc thẳng", "straight-girl", "She has straight hair.", "Bạn ấy có tóc thẳng.", { tag: "rose" }),
        w("black hair", "tóc đen", "black-hair-boy", "He has black hair.", "Bạn ấy có tóc đen.", { tag: "red" }),
      ],
      grammar: { title: "has and doesn’t have", titleVi: "has và doesn’t have", steps: [
        { step: "Step 1 · has · có", title: "He / She / It has …", titleVi: "Bạn ấy / Nó có …", formula: "He / She / It + has + hair or eyes.",
          arrows: [["have", "has", "He, she, it → have đổi thành has."], ["She have blue eyes.", "She has blue eyes.", "Một người → has."]],
          en: "has tells what someone or something has.", vi: "has nói ai đó hoặc vật gì có cái gì.", images: [img("adam"), img("alice"), img("teddy")],
          examples: [["He has short hair.", "Bạn ấy có tóc ngắn."], ["She has blue eyes.", "Bạn ấy có mắt xanh."], ["It has black eyes.", "Nó có mắt đen."]] },
        { step: "Step 2 · doesn’t have · không có", title: "He / She / It doesn’t have …", titleVi: "Bạn ấy / Nó không có …", formula: "He / She / It + doesn’t have + hair or eyes.",
          arrows: [["has", "doesn’t have", "Câu phủ định: has → doesn’t have."], ["He doesn’t has straight hair.", "He doesn’t have straight hair.", "Sau doesn’t dùng have, không dùng has."]],
          en: "doesn’t have = not has.", vi: "doesn’t have = không có.", images: [img("adam"), img("alice"), img("teddy")],
          examples: [["He doesn’t have straight hair.", "Bạn ấy không có tóc thẳng."], ["She doesn’t have brown eyes.", "Bạn ấy không có mắt nâu."], ["It doesn’t have long hair.", "Nó không có lông dài."]] },
        { step: "Step 3 · Short form · Viết ngắn", title: "doesn’t = does not", titleVi: "doesn’t = does not", formula: "doesn’t have = does not have",
          arrows: [["does not", "doesn’t", "Bỏ o, thêm dấu ’."]],
          en: "doesn’t is the short way to say does not.", vi: "doesn’t là cách nói ngắn của does not.", image: img("teddy-face"),
          examples: [["It doesn’t have blue eyes.", "Nó không có mắt xanh."], ["It does not have blue eyes.", "Nó không có mắt xanh."]] },
      ], slides: [
        { step: 1, image: img("adam"), top: "has", build: [["[who:He]", "bạn ấy (nam)"], ["[key:has]", "có"], ["[plain:short hair].", "tóc ngắn"]], vi: "Bạn ấy có tóc ngắn." },
        { step: 1, image: img("alice"), top: "She", line: "[who:She] [key:has] [plain:blue eyes].", vi: "Bạn ấy có mắt xanh." },
        { step: 1, image: img("teddy"), top: "It", line: "[who:It] [key:has] [plain:black eyes].", vi: "Nó có mắt đen." },
        { step: 1, bad: "She have blue eyes.", line: "[who:She] [key:has] [plain:blue eyes].", vi: "Một người → has." },
        { step: 2, image: img("adam"), top: "doesn’t have", build: [["[who:He]", "bạn ấy"], ["[be:doesn’t] [key:have]", "không có"], ["[plain:straight hair].", "tóc thẳng"]], vi: "Bạn ấy không có tóc thẳng." },
        { step: 2, image: img("alice"), top: "No brown eyes", line: "[who:She] [be:doesn’t] [key:have] [plain:brown eyes].", vi: "Bạn ấy không có mắt nâu." },
        { step: 2, bad: "He doesn’t has straight hair.", line: "[who:He] [be:doesn’t] [key:have] [plain:straight hair].", vi: "Sau doesn’t dùng have." },
        { step: 3, pair: ["doesn’t", "does not"], vi: "doesn’t là cách viết ngắn của does not.", say: "doesn’t. does not." },
        { step: 2, image: img("teddy-face"), ask: { q: "[who:It] [plain:…] [plain:blue eyes].", a: "[who:It] [be:doesn’t] [key:have] [plain:blue eyes]." }, vi: "Gấu có mắt xanh không?", aVi: "Nó không có mắt xanh." },
        { step: 1, image: img("blond-boy"), ask: { q: "[who:He] [plain:…] [plain:blond hair].", a: "[who:He] [key:has] [plain:blond hair]." }, vi: "Bạn ấy có tóc vàng hoe không?", aVi: "Bạn ấy có tóc vàng hoe." },
      ] },
      builder: {
        how: "Pick a friend and a look, then tap a coloured block to hear it.", howVi: "Chọn một bạn và một đặc điểm, rồi chạm vào khối màu để nghe.",
        pickers: [
          { label: "Pick a friend", labelVi: "Chọn một bạn", options: [{ label: "Adam", image: img("adam") }, { label: "Alice", image: img("alice") }, { label: "the teddy bear", image: img("teddy") }] },
          { label: "Pick a look", labelVi: "Chọn đặc điểm", options: [{ label: "curly hair" }, { label: "blue eyes" }, { label: "black eyes" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[who:He] [key:has] [plain:curly hair].", qVi: "Bạn ấy có tóc xoăn.", tag: "has" },
          { pick: [0, 1], q: "[who:He] [be:doesn’t] [key:have] [plain:blue eyes].", qVi: "Bạn ấy không có mắt xanh.", tag: "doesn’t have" },
          { pick: [0, 2], q: "[who:He] [be:doesn’t] [key:have] [plain:black eyes].", qVi: "Bạn ấy không có mắt đen.", tag: "doesn’t have" },
          { pick: [1, 0], q: "[who:She] [key:has] [plain:curly hair].", qVi: "Bạn ấy có tóc xoăn.", tag: "has" },
          { pick: [1, 1], q: "[who:She] [key:has] [plain:blue eyes].", qVi: "Bạn ấy có mắt xanh.", tag: "has" },
          { pick: [1, 2], q: "[who:She] [be:doesn’t] [key:have] [plain:black eyes].", qVi: "Bạn ấy không có mắt đen.", tag: "doesn’t have" },
          { pick: [2, 0], q: "[who:It] [be:doesn’t] [key:have] [plain:curly hair].", qVi: "Nó không có lông xoăn.", tag: "doesn’t have" },
          { pick: [2, 1], q: "[who:It] [be:doesn’t] [key:have] [plain:blue eyes].", qVi: "Nó không có mắt xanh.", tag: "doesn’t have" },
          { pick: [2, 2], q: "[who:It] [key:has] [plain:black eyes].", qVi: "Nó có mắt đen.", tag: "has" },
        ],
        legend: [["who", "he / she / it"], ["key", "has / have"], ["be", "doesn’t"], ["plain", "hair or eyes"]],
      },
      oops: { wrong: "He doesn’t has blue eyes.", right: "He doesn’t have blue eyes.", tip: "After doesn’t, say have.", tipVi: "Sau doesn’t dùng have." },
    },

    /* ---------- Lesson 3 · Song (page 82) ---------- */
    {
      id: "3", title: "Shapes", titleVi: "Các hình", sub: "Sing about squares, circles and triangles", subVi: "Hát về hình vuông, hình tròn và hình tam giác",
      stop: img("square"), page: 82, cols: 5,
      words: [
        w("square", "hình vuông", "square", "It has four sides. They’re all the same.", "Nó có bốn cạnh. Các cạnh đều bằng nhau.", { tag: "gold" }),
        w("circle", "hình tròn", "circle", "It doesn’t have sides. It’s smooth and round.", "Nó không có cạnh. Nó trơn và tròn.", { tag: "rose" }),
        w("triangle", "hình tam giác", "triangle", "It has three sides.", "Nó có ba cạnh.", { tag: "violet" }),
        w("rectangle", "hình chữ nhật", "rectangle", "It has four sides.", "Nó có bốn cạnh.", { tag: "red" }),
        w("diamond", "hình thoi", "diamond", "It’s a red diamond.", "Đó là một hình thoi màu đỏ.", { tag: "gold" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Sides · Cạnh", title: "How many sides?", titleVi: "Có bao nhiêu cạnh?", formula: "It + has + number + sides.",
          arrows: [["side", "four sides", "Nhiều cạnh → thêm s."], ["It have three sides.", "It has three sides.", "It → has."]],
          en: "Count the sides of a shape.", vi: "Đếm số cạnh của hình.", images: [img("square"), img("triangle")],
          examples: [["It has four sides.", "Nó có bốn cạnh."], ["It has three sides.", "Nó có ba cạnh."]] },
        { step: "Step 2 · No sides · Không cạnh", title: "A circle", titleVi: "Hình tròn", formula: "It + doesn’t have + sides.",
          arrows: [["has sides", "doesn’t have sides", "Hình tròn không có cạnh."]],
          en: "A circle doesn’t have sides.", vi: "Hình tròn không có cạnh.", image: img("circle"),
          examples: [["It doesn’t have sides. It’s smooth and round.", "Nó không có cạnh. Nó trơn và tròn."]] },
        { step: "Step 3 · Name it · Gọi tên", title: "It’s a …!", titleVi: "Đó là …!", formula: "It’s + a + shape!",
          arrows: [["It is", "It’s", "It is viết ngắn là It’s."], ["It’s square!", "It’s a square!", "Một hình → thêm a."]],
          en: "Say the name of the shape.", vi: "Nói tên của hình.", images: [img("square"), img("circle"), img("triangle")],
          examples: [["It’s a square!", "Đó là hình vuông!"], ["It’s a circle!", "Đó là hình tròn!"], ["It’s a triangle!", "Đó là hình tam giác!"]] },
      ], slides: [
        { step: 1, image: img("square"), top: "Four sides", build: [["[who:It]", "nó"], ["[key:has]", "có"], ["[plain:four sides].", "bốn cạnh"]], vi: "Nó có bốn cạnh." },
        { step: 1, image: img("triangle"), top: "Three sides", line: "[who:It] [key:has] [plain:three sides].", vi: "Nó có ba cạnh." },
        { step: 2, image: img("circle"), top: "No sides", line: "[who:It] [be:doesn’t] [key:have] [plain:sides].", vi: "Nó không có cạnh." },
        { step: 3, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 3, image: img("square"), top: "Name it", line: "[who:It’s] [plain:a] [key:square]!", vi: "Đó là hình vuông!" },
        { step: 3, image: img("rectangle"), ask: { q: "[ask:What] [be:is] [who:it]?", a: "[who:It’s] [plain:a] [key:rectangle]." }, vi: "Đây là hình gì?", aVi: "Đó là hình chữ nhật." },
      ] },
      oops: { wrong: "It have four sides.", right: "It has four sides.", tip: "It goes with has.", tipVi: "It đi với has." },
      song: {
        title: "It’s a square!", titleVi: "Đó là hình vuông!", source: "Student Book page 82",
        lines: [
          { line: "It has four ___.", answer: "sides", image: img("square") },
          { line: "They’re all the ___.", answer: "same", image: img("square") },
          { line: "It’s a ___!", answer: "square", image: img("square") },
          { line: "It doesn’t have sides. It’s smooth and ___ …", answer: "round", image: img("circle") },
          { line: "It’s a ___!", answer: "circle", image: img("circle") },
          { line: "It has three sides. Just one, two, ___ …", answer: "three", image: img("triangle") },
          { line: "It’s a ___!", answer: "triangle", image: img("triangle") },
        ],
      },
    },

    /* ---------- Lesson 4 · Phonics th (page 83) ---------- */
    {
      id: "4", title: "The th sound", titleVi: "Âm th", sub: "Baby Theo’s in the bath", subVi: "Bé Theo đang trong bồn tắm",
      stop: img("theo"), page: 83, cols: 4,
      words: [
        w("three", "số ba", "three", "One, two, three.", "Một, hai, ba.", { tag: "violet" }),
        w("bath", "bồn tắm", "bath", "Baby Theo’s in the bath.", "Bé Theo đang trong bồn tắm.", { tag: "gold" }),
        w("teeth", "răng", "teeth", "Baby Theo counts his teeth.", "Bé Theo đếm răng của mình.", { tag: "rose" }),
        w("Theo", "bé Theo", "theo", "Baby Theo’s in the bath.", "Bé Theo đang trong bồn tắm.", { tag: "red" }),
      ],
      grammar: { title: "Sounds", titleVi: "Âm", steps: [
        { step: "Step 1 · th first · th ở đầu", title: "th at the start", titleVi: "th ở đầu từ", formula: "th + ree → three\nTh + eo → Theo",
          arrows: [["t", "th", "Đặt lưỡi giữa hai hàm răng rồi thổi nhẹ."], ["tree", "three", "Đừng đọc thành t."]],
          en: "Put your tongue between your teeth.", vi: "Đặt đầu lưỡi giữa hai hàm răng.", images: [img("three"), img("theo")],
          examples: [["three", "số ba"], ["Theo", "bé Theo"]] },
        { step: "Step 2 · th last · th ở cuối", title: "th at the end", titleVi: "th ở cuối từ", formula: "ba + th → bath\ntee + th → teeth",
          arrows: [["bat", "bath", "Cuối từ vẫn đọc th."], ["teet", "teeth", "Thổi nhẹ ở cuối từ."]],
          en: "th can come at the end of a word.", vi: "th cũng có thể đứng cuối từ.", images: [img("bath"), img("teeth")],
          examples: [["bath", "bồn tắm"], ["teeth", "răng"]] },
      ], slides: [
        { step: 1, pair: ["th", "three"], vi: "th: đặt lưỡi giữa hai hàm răng.", say: "th. three." },
        { step: 1, image: img("three"), top: "three", line: "[key:th|plain:ree]", vi: "số ba", say: "three" },
        { step: 1, image: img("theo"), top: "Theo", line: "[key:Th|plain:eo]", vi: "bé Theo", say: "Theo" },
        { step: 1, bad: "tree", line: "[key:th|plain:ree]", vi: "Đừng đọc thành t.", say: "three" },
        { step: 2, image: img("bath"), top: "bath", line: "[plain:ba|key:th]", vi: "bồn tắm", say: "bath" },
        { step: 2, image: img("teeth"), top: "teeth", line: "[plain:tee|key:th]", vi: "răng", say: "teeth" },
        { step: 2, image: img("theo-bath"), top: "The chant", build: [["[plain:Baby] [key:Th|plain:eo’s]", "bé Theo"], ["[plain:in the]", "ở trong"], ["[plain:ba|key:th].", "bồn tắm"]], vi: "Bé Theo đang trong bồn tắm." },
        { step: 1, image: img("seesaw"), ask: { q: "[plain:seesaw:] [key:th] [plain:or] [key:s]?", a: "[key:s]: [plain:seesaw]" }, vi: "seesaw bắt đầu bằng th hay s?", aVi: "seesaw bắt đầu bằng s." },
      ] },
      oops: { wrong: "tree (for 3)", right: "three", tip: "Put your tongue between your teeth for th.", tipVi: "Đọc th: đặt lưỡi giữa hai hàm răng." },
      quiz: { title: "The chant", titleVi: "Bài vè", items: [
        ["Baby Theo’s in the ___ .", "Baby Theo’s in the bath."], ["One, two, ___ .", "One, two, three."], ["Baby Theo counts his ___ .", "Baby Theo counts his teeth."],
        ["Which sound: Theo? h, th or t", "th: Theo."], ["Which sound: 10? h, th or t", "t: ten."], ["Which sound: 3? th, tr or h", "th: three."], ["Which sound: a seesaw? th, s or sh", "s: seesaw."]] },
    },

    /* ---------- Lesson 5 · Reading (page 84) ---------- */
    {
      id: "5", title: "Katie’s friends", titleVi: "Những người bạn của Katie", sub: "Read Katie’s letter about a photo", subVi: "Đọc thư của Katie về một tấm ảnh",
      stop: img("park-photo"), page: 84, cols: 3,
      words: [
        w("best friend", "bạn thân nhất", "emily", "Emily is my best friend.", "Emily là bạn thân nhất của mình.", { tag: "gold" }),
        w("little brother", "em trai", "charlie", "Charlie is Emily’s little brother.", "Charlie là em trai của Emily.", { tag: "red" }),
        w("cousin", "anh em họ", "danny", "Danny is my cousin.", "Danny là anh họ của mình.", { tag: "violet" }),
        w("tall", "cao", "isabel", "She’s tall and she has long, blond hair.", "Bạn ấy cao và có mái tóc dài, vàng hoe.", { tag: "rose" }),
        w("photo", "tấm ảnh", "katie", "I’m in the photo, too.", "Mình cũng có trong ảnh.", { tag: "gold" }),
        w("roundabout", "đu quay", "park-photo", "We are on a roundabout at the park.", "Chúng mình ngồi trên đu quay ở công viên.", { tag: "red", scene: true }),
      ],
      grammar: { title: "Describe your friends", titleVi: "Tả bạn bè của em", steps: [
        { step: "Step 1 · Who · Là ai", title: "Who is it?", titleVi: "Đó là ai?", formula: "Name + is + my + best friend / cousin.",
          arrows: [["friend", "my best friend", "Bạn của mình → my."], ["Emily my best friend.", "Emily is my best friend.", "Nhớ có is."]],
          en: "Say who the person is to you.", vi: "Nói người đó là ai đối với em.", images: [img("emily"), img("danny")],
          examples: [["Emily is my best friend.", "Emily là bạn thân nhất của mình."], ["Danny is my cousin.", "Danny là anh họ của mình."]] },
        { step: "Step 2 · She’s / He’s · Bạn ấy", title: "Tall, short, five", titleVi: "Cao, thấp, năm tuổi", formula: "He’s / She’s + tall / short / age.",
          arrows: [["She is", "She’s", "She is viết ngắn là She’s."], ["He five.", "He’s five.", "Nói tuổi cần ’s (is)."]],
          en: "He’s and she’s tell us about a person.", vi: "He’s, she’s cho biết người đó thế nào.", images: [img("isabel"), img("charlie")],
          examples: [["She’s tall.", "Bạn ấy cao."], ["He’s five. He’s very short.", "Em ấy năm tuổi. Em ấy rất thấp."]] },
        { step: "Step 3 · Hair and eyes · Tóc và mắt", title: "Two hair words", titleVi: "Hai từ tả tóc", formula: "has + word, word + hair. → Her / His eyes are + colour.",
          arrows: [["long hair, blond hair", "long, blond hair", "Hai từ tả tóc: dùng dấu phẩy."], ["Her eyes is blue.", "Her eyes are blue.", "Hai mắt → are."]],
          en: "Put two hair words together with a comma.", vi: "Ghép hai từ tả tóc bằng dấu phẩy.", image: img("isabel"),
          examples: [["She has long, blond hair. Her eyes are blue.", "Bạn ấy có mái tóc dài, vàng hoe. Mắt bạn ấy màu xanh."]] },
      ], slides: [
        { step: 1, image: img("emily"), top: "Best friend", build: [["[who:Emily]", "Emily"], ["[be:is]", "là"], ["[key:my best friend].", "bạn thân nhất của mình"]], vi: "Emily là bạn thân nhất của mình." },
        { step: 1, image: img("danny"), top: "Cousin", line: "[who:Danny] [be:is] [key:my cousin].", vi: "Danny là anh họ của mình." },
        { step: 2, pair: ["She’s", "She is"], vi: "She’s là cách viết ngắn của She is.", say: "She’s. She is." },
        { step: 2, image: img("isabel"), top: "Tall", line: "[who:She’s] [key:tall].", vi: "Bạn ấy cao." },
        { step: 2, image: img("charlie"), top: "Five", line: "[who:He’s] [key:five]. [who:He’s] [key:very short].", vi: "Em ấy năm tuổi. Em ấy rất thấp." },
        { step: 3, image: img("isabel"), top: "Two words", build: [["[who:She] [be:has]", "bạn ấy có"], ["[key:long, blond] [plain:hair].", "tóc dài, vàng hoe"]], vi: "Bạn ấy có mái tóc dài, vàng hoe." },
        { step: 3, bad: "Her eyes is blue.", line: "[who:Her eyes] [be:are] [key:blue].", vi: "Hai mắt → are." },
        { step: 3, image: img("danny"), ask: { q: "[ask:What] [be:does] [who:Danny] [key:have]?", a: "[who:He] [be:has] [key:brown hair and brown eyes]." }, vi: "Danny có tóc và mắt thế nào?", aVi: "Bạn ấy có tóc nâu và mắt nâu." },
      ] },
      oops: { wrong: "She has blond, long hair.", right: "She has long, blond hair.", tip: "Say how long first, then the colour.", tipVi: "Nói độ dài trước, màu sau." },
      reading: {
        title: "Katie’s letter", titleVi: "Lá thư của Katie", source: "Student Book page 84",
        how: "Tap a part of the letter to hear it. Who is in each picture?", howVi: "Chạm vào từng đoạn thư để nghe. Ai ở trong mỗi bức tranh?",
        images: [img("park-photo"), img("emily"), img("isabel"), img("danny"), img("katie")],
        paras: [
          ["Dear Beth, This is a photo of me with my four friends. We are on a roundabout at the park. All my friends are great.",
           "Beth thân mến, đây là tấm ảnh của mình với bốn người bạn. Chúng mình ngồi trên đu quay ở công viên. Các bạn của mình đều rất tuyệt."],
          ["Emily is my best friend. She has brown hair. It’s long and curly. Charlie is Emily’s little brother. He’s five. He’s very short and he has short, black hair.",
           "Emily là bạn thân nhất của mình. Bạn ấy có tóc nâu, dài và xoăn. Charlie là em trai của Emily. Em ấy năm tuổi. Em ấy rất thấp và có tóc đen, ngắn."],
          ["Isabel is a good friend, too. She’s tall and she has long, blond hair. Her eyes are blue.",
           "Isabel cũng là một người bạn tốt. Bạn ấy cao và có mái tóc dài, vàng hoe. Mắt bạn ấy màu xanh."],
          ["Danny is my cousin. He’s in the photo, too. He’s tall and he has brown hair and brown eyes. Can you see him? He has a blue shirt.",
           "Danny là anh họ của mình. Anh ấy cũng có trong ảnh. Anh ấy cao, tóc nâu và mắt nâu. Bạn có thấy anh ấy không? Anh ấy mặc áo sơ mi xanh."],
          ["I’m in the photo, too. I have very long, straight hair and brown eyes. Can you see me? Do you have a photo of you and your friends? Please write soon. From, Katie",
           "Mình cũng có trong ảnh. Mình có mái tóc rất dài, thẳng và mắt nâu. Bạn có thấy mình không? Bạn có ảnh của bạn và các bạn của bạn không? Viết thư sớm cho mình nhé. Katie"],
        ],
      },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 85) ---------- */
    {
      id: "6", title: "Who is it?", titleVi: "Đó là ai?", sub: "Ask about the children, and write with n’t", subVi: "Hỏi về các bạn nhỏ và viết với n’t",
      stop: img("schoolyard"), page: 85, cols: 4,
      words: [
        w("eyebrows", "lông mày", "eyebrows", "It has black eyebrows.", "Nó có lông mày đen.", { tag: "violet" }),
        w("sisters", "chị em gái", "sisters", "I have two sisters.", "Mình có hai chị em gái.", { tag: "rose" }),
        w("toy train", "tàu hỏa đồ chơi", "toy-train", "He has a toy train.", "Bạn ấy có một chiếc tàu hỏa đồ chơi.", { tag: "red" }),
        w("brown eyes", "mắt nâu", "danny", "She has brown eyes.", "Bạn ấy có mắt nâu.", { tag: "gold" }),
      ],
      grammar: { title: "Writing with n’t", titleVi: "Viết với n’t", steps: [
        { step: "Step 1 · I · Mình", title: "I don’t have …", titleVi: "Mình không có …", formula: "I + have → I + don’t have",
          arrows: [["I have blue eyes.", "I don’t have blue eyes.", "I: have → don’t have."], ["don’t", "do not", "don’t = do not."]],
          en: "With I, say don’t have.", vi: "Với I, dùng don’t have.", image: img("sisters"),
          examples: [["I have two sisters.", "Mình có hai chị em gái."], ["I don’t have two sisters.", "Mình không có hai chị em gái."]] },
        { step: "Step 2 · He, she, it · Bạn ấy, nó", title: "He doesn’t have …", titleVi: "Bạn ấy không có …", formula: "He / She / It + has → doesn’t have",
          arrows: [["She has black hair.", "She doesn’t have black hair.", "has → doesn’t have."], ["He has a toy train.", "He doesn’t have a toy train.", "Sau doesn’t dùng have."]],
          en: "With he, she and it, say doesn’t have.", vi: "Với he, she, it, dùng doesn’t have.", images: [img("toy-train"), img("eyebrows")],
          examples: [["He doesn’t have a toy train.", "Bạn ấy không có tàu hỏa đồ chơi."], ["It doesn’t have black eyebrows.", "Nó không có lông mày đen."]] },
        { step: "Step 3 · The missing letter · Chữ bị bỏ", title: "n’t = not", titleVi: "n’t = not", formula: "n’t = n + o + t",
          arrows: [["not", "n’t", "Bỏ chữ o, thay bằng dấu ’."]],
          en: "The ’ shows where the o was.", vi: "Dấu ’ đứng ở chỗ chữ o bị bỏ.", image: img("schoolyard"),
          examples: [["don’t = do not", "don’t = do not"], ["doesn’t = does not", "doesn’t = does not"]] },
      ], slides: [
        { step: 1, image: img("sisters"), top: "I have", line: "[who:I] [key:have] [plain:two sisters].", vi: "Mình có hai chị em gái." },
        { step: 1, image: img("sisters"), top: "I don’t have", build: [["[who:I]", "mình"], ["[be:don’t] [key:have]", "không có"], ["[plain:two sisters].", "hai chị em gái"]], vi: "Mình không có hai chị em gái." },
        { step: 2, image: img("toy-train"), top: "has", line: "[who:He] [key:has] [plain:a toy train].", vi: "Bạn ấy có tàu hỏa đồ chơi." },
        { step: 2, image: img("toy-train"), top: "doesn’t have", line: "[who:He] [be:doesn’t] [key:have] [plain:a toy train].", vi: "Bạn ấy không có tàu hỏa đồ chơi." },
        { step: 2, bad: "She don’t have black hair.", line: "[who:She] [be:doesn’t] [key:have] [plain:black hair].", vi: "She → doesn’t." },
        { step: 3, pair: ["n’t", "not"], vi: "Dấu ’ đứng ở chỗ chữ o.", say: "n’t. not." },
        { step: 3, image: img("eyebrows"), ask: { q: "[who:It] [key:has] [plain:black eyebrows]. → [who:It] [plain:…]", a: "[who:It] [be:doesn’t] [key:have] [plain:black eyebrows]." }, vi: "Đổi sang câu phủ định.", aVi: "Nó không có lông mày đen." },
      ] },
      oops: { wrong: "She don’t have brown eyes.", right: "She doesn’t have brown eyes.", tip: "I don’t, but she doesn’t.", tipVi: "I đi với don’t, she đi với doesn’t." },
      listening: {
        title: "In the schoolyard", titleVi: "Ở sân trường", image: img("schoolyard"),
        facts: [
          ["Who has blond hair?", "She has long, blond hair. She has a hoop.", "Ai có tóc vàng hoe?", "Bạn ấy có tóc dài, vàng hoe. Bạn ấy cầm vòng."],
          ["Who has a ball?", "He has curly black hair. He kicks the ball.", "Ai có quả bóng?", "Bạn ấy có tóc đen xoăn. Bạn ấy đá bóng."],
          ["Who has a phone?", "She has black hair with red bows.", "Ai cầm điện thoại?", "Bạn ấy có tóc đen buộc nơ đỏ."],
          ["Who has long, straight hair?", "She has long, straight, black hair. She has a blue jacket.", "Ai có tóc dài, thẳng?", "Bạn ấy có tóc đen dài, thẳng. Bạn ấy mặc áo khoác xanh."],
        ],
        listen: "Look at the picture. Read a line, then point to the child.", listenVi: "Nhìn tranh. Đọc một câu rồi chỉ vào bạn nhỏ đó.",
        source: "Student Book page 85 (picture talk; the listening track is played in class)",
      },
      quiz: { title: "Circle n’t and match", titleVi: "Khoanh n’t và nối", items: [
        ["She has brown eyes. →", "She doesn’t have brown eyes."], ["It has black eyebrows. →", "It doesn’t have black eyebrows."],
        ["I have two sisters. →", "I don’t have two sisters."], ["He has a toy train. →", "He doesn’t have a toy train."], ["Which letter is missing? n’t = n _ t", "o: not."]] },
    },

    /* ---------- Lesson 7 · Fluency Time 4 and the Craft (pages 86–87) ---------- */
    {
      id: "7", title: "Getting dressed", titleVi: "Mặc quần áo", sub: "Everyday English and a clothes cube", subVi: "Tiếng Anh hằng ngày và khối lập phương quần áo",
      stop: img("hat"), page: 86, cols: 4,
      words: [
        w("hat", "cái mũ", "hat", "Put on your hat, please.", "Con đội mũ vào nhé.", { tag: "gold" }),
        w("sweater", "áo len", "sweater", "Put on your sweater.", "Mặc áo len vào nhé.", { tag: "violet" }),
        w("coat", "áo khoác dài", "coat", "Put on your coat, please. It’s cold.", "Mặc áo khoác vào nhé. Trời lạnh.", { tag: "red" }),
        w("jacket", "áo khoác", "jacket", "Take off your jacket.", "Cởi áo khoác ra nhé.", { tag: "rose" }),
        w("sneakers", "giày thể thao", "sneakers", "Put on your sneakers.", "Đi giày thể thao vào nhé.", { tag: "gold" }),
        w("get dressed", "mặc quần áo", "kate-bed", "Get dressed, now! Hurry up!", "Mặc quần áo ngay! Nhanh lên!", { tag: "violet" }),
        w("put on", "mặc vào, đội vào", "kate-home", "Put on your hat, please.", "Con đội mũ vào nhé.", { tag: "red" }),
        w("take off", "cởi ra", "kate-late", "Take off your hat, please.", "Em cởi mũ ra nhé.", { tag: "rose" }),
      ],
      grammar: { kind: "talk", title: "Everyday English", titleVi: "Tiếng Anh hằng ngày", steps: [
        { step: "Step 1 · Hurry · Nhanh lên", title: "Get dressed!", titleVi: "Mặc quần áo nào!", formula: "Get dressed + now! → Hurry up!",
          arrows: [["dressed", "Get dressed", "Bảo ai đó mặc đồ: Get dressed."]],
          en: "Say this when someone is slow.", vi: "Nói câu này khi ai đó còn chậm.", image: img("kate-bed"),
          examples: [["Get dressed, now! Hurry up!", "Mặc quần áo ngay! Nhanh lên!"], ["OK, Mom.", "Vâng ạ, mẹ."]] },
        { step: "Step 2 · put on / take off", title: "Put on, take off", titleVi: "Mặc vào, cởi ra", formula: "Put on / Take off + your + clothes + please.",
          arrows: [["hat", "your hat", "Đồ của bạn → your."], ["Put on", "Take off", "Ngược lại: cởi ra."]],
          en: "Ask nicely: add please.", vi: "Nhờ lịch sự: thêm please.", images: [img("kate-home"), img("kate-late")],
          examples: [["Put on your hat, please.", "Con đội mũ vào nhé."], ["Take off your hat, please.", "Em cởi mũ ra nhé."]] },
        { step: "Step 3 · Sorry · Xin lỗi", title: "Sorry I’m late", titleVi: "Xin lỗi em đến muộn", formula: "Sorry + I’m late.",
          arrows: [["I am", "I’m", "I am viết ngắn là I’m."]],
          en: "Say sorry when you are late.", vi: "Xin lỗi khi em đến muộn.", image: img("kate-late"),
          examples: [["Sorry I’m late.", "Em xin lỗi vì đến muộn."], ["Yes, Mrs. Smith.", "Vâng, thưa cô Smith."]] },
      ], slides: [
        { step: 1, image: img("kate-bed"), top: "Hurry up!", build: [["[key:Get dressed],", "mặc quần áo"], ["[plain:now]!", "ngay"], ["[ask:Hurry up]!", "nhanh lên"]], vi: "Mặc quần áo ngay! Nhanh lên!" },
        { step: 2, image: img("hat"), top: "Put on", build: [["[key:Put on]", "đội vào"], ["[who:your] [plain:hat],", "mũ của con"], ["[be:please].", "nhé"]], vi: "Con đội mũ vào nhé." },
        { step: 2, image: img("kate-late"), top: "Take off", line: "[key:Take off] [who:your] [plain:hat], [be:please].", vi: "Em cởi mũ ra nhé." },
        { step: 3, pair: ["I’m", "I am"], vi: "I’m là cách viết ngắn của I am.", say: "I’m. I am." },
        { step: 3, image: img("kate-late"), top: "Sorry", line: "[be:Sorry] [who:I’m] [key:late].", vi: "Em xin lỗi vì đến muộn." },
        { step: 2, image: img("coat"), ask: { q: "[ask:It’s cold!] [key:…] [who:your] [plain:coat], [be:please].", a: "[key:Put on] [who:your] [plain:coat], [be:please]." }, vi: "Trời lạnh, em nói gì?", aVi: "Mặc áo khoác vào nhé." },
      ] },
      oops: { wrong: "Take on your hat, please.", right: "Put on your hat, please.", tip: "put on = wear it; take off = remove it.", tipVi: "put on = mặc vào; take off = cởi ra." },
      quiz: { title: "Kate’s day", titleVi: "Một ngày của Kate", items: [
        ["Oh, I have my hat ___ !", "Oh, I have my hat on!"], ["Kate, ___ your shoes, ___ .", "Kate, take off your shoes, please."], ["___ , Mom!", "Sorry, Mom!"],
        ["It’s cold. ___ your coat, please.", "Put on your coat, please."]] },
      reading: {
        title: "Make a clothes cube", titleVi: "Làm khối lập phương quần áo", source: "Student Book page 87",
        how: "Tap each step to hear it. Then throw the cube and say: ✓ = Put on. ✗ = Take off.", howVi: "Chạm vào từng bước để nghe. Rồi tung khối lập phương và nói: ✓ = Put on (mặc vào). ✗ = Take off (cởi ra).",
        images: [img("craft-color"), img("craft-write"), img("craft-cut"), img("craft-glue"), img("cube-play")],
        paras: [
          ["1 Color in the clothes pictures.", "1 Tô màu các hình quần áo."],
          ["2 Write the words: sweater, hat, coat.", "2 Viết các từ: sweater, hat, coat."],
          ["3 Cut out the cube shape.", "3 Cắt hình khối lập phương."],
          ["4 Fold and glue the clothes cube.", "4 Gấp và dán khối lập phương quần áo."],
          ["Get dressed. Hurry up, please. Put on your coat, please. It’s cold. OK.", "Mặc quần áo nào. Nhanh lên nhé. Mặc áo khoác vào nhé, trời lạnh. Được rồi."],
        ],
      },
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
  mc(1, "What hair does she have?", "long", ["long", "short", "curly"], { image: img("long"), hint: "It goes down to her waist." });
  mc(1, "What hair does he have?", "short", ["short", "long", "straight"], { image: img("short") });
  mc(1, "What hair does he have?", "blond", ["blond", "brown", "black"], { image: img("blond"), hint: "It’s yellow." });
  mc(1, "What hair does he have?", "brown", ["brown", "blond", "long"], { image: img("brown") });
  mc(1, "What hair does he have?", "curly", ["curly", "straight", "long"], { image: img("curly"), hint: "Lots of little curls." });
  mc(1, "What hair does she have?", "straight", ["straight", "curly", "blond"], { image: img("straight") });
  mc(1, "Who is Rosy’s new friend?", "Alice", ["Alice", "Adam", "Tim"], { image: img("story-1"), hint: "Read panel 1." });
  mc(1, "Who is Tim’s new friend?", "Adam", ["Adam", "Alice", "Rosy"], { image: img("story-2"), hint: "Read panel 2." });
  tf(1, "Alice has blue eyes.", "True", { image: img("story-2") });
  tf(1, "Adam has blue eyes.", "False", { image: img("story-2"), hint: "“He doesn’t have blue eyes.”" });
  tf(1, "Alice and Adam are brother and sister.", "True", { image: img("story-4") });
  mc(1, "Rosy and Tim are ___.", "cousins", ["cousins", "brother and sister", "teachers"], { image: img("story-4"), hint: "Read panel 4." });
  sc(1, "Put the words in order.", "I have a new friend.");

  /* Lesson 2 */
  mc(2, "He ___ short hair.", "has", ["has", "have", "is"], { image: img("adam"), hint: "He goes with has." });
  mc(2, "She ___ blue eyes.", "has", ["has", "doesn’t have", "have"], { image: img("alice") });
  mc(2, "It ___ black eyes.", "has", ["has", "doesn’t have", "are"], { image: img("teddy") });
  mc(2, "She ___ brown eyes.", "doesn’t have", ["doesn’t have", "has", "don’t has"], { image: img("alice"), hint: "Her eyes are blue." });
  mc(2, "He ___ blond hair.", "has", ["has", "doesn’t have", "have"], { image: img("blond-boy") });
  mc(2, "She ___ straight hair.", "has", ["has", "doesn’t have", "have"], { image: img("straight-girl") });
  mc(2, "It ___ blue eyes.", "doesn’t have", ["doesn’t have", "has", "doesn’t has"], { image: img("teddy-face"), hint: "Look at the bear’s eyes." });
  mc(2, "He ___ curly hair.", "doesn’t have", ["doesn’t have", "has", "don’t have"], { image: img("black-hair-boy"), hint: "His hair is straight." });
  tf(2, "doesn’t = does not", "True");
  tf(2, "We say “He doesn’t has blue eyes.”", "False", { hint: "After doesn’t, say have." });
  bl(2, "It ___ have long hair. (does not)", "doesn’t", ["doesn’t", "doesn't", "does not"], { image: img("teddy") });
  sc(2, "Put the words in order.", "She doesn’t have brown eyes.");
  sc(2, "Put the words in order.", "He has short hair.");

  /* Lesson 3 */
  mc(3, "What shape is it?", "square", ["square", "circle", "triangle"], { image: img("square") });
  mc(3, "What shape is it?", "circle", ["circle", "diamond", "rectangle"], { image: img("circle") });
  mc(3, "What shape is it?", "triangle", ["triangle", "square", "circle"], { image: img("triangle") });
  mc(3, "What shape is it?", "rectangle", ["rectangle", "square", "diamond"], { image: img("rectangle") });
  mc(3, "What shape is it?", "diamond", ["diamond", "triangle", "circle"], { image: img("diamond") });
  mc(3, "A triangle has ___ sides.", "three", ["three", "four", "five"]);
  mc(3, "A square has ___ sides.", "four", ["four", "three", "two"]);
  mc(3, "It doesn’t have sides. It’s smooth and round. It’s a ___!", "circle", ["circle", "square", "triangle"], { hint: "Sing the song." });
  tf(3, "A circle has four sides.", "False", { hint: "It doesn’t have sides." });
  tf(3, "The four sides of a square are all the same.", "True");
  bl(3, "It has four sides. They’re all the ___.", "same", ["same"], { hint: "Sing the song." });
  sc(3, "Put the words in order.", "It has three sides.");

  /* Lesson 4 */
  mc(4, "Which word has th?", "three", ["three", "ten", "seesaw"], { image: img("three") });
  mc(4, "Which sound? ba___", "th", ["th", "t", "h"], { image: img("bath") });
  mc(4, "Which sound? tee___", "th", ["th", "s", "t"], { image: img("teeth") });
  mc(4, "Which sound? ___eo", "Th", ["Th", "H", "T"], { image: img("theo") });
  mc(4, "Which sound starts the word for 10?", "t", ["t", "th", "h"], { hint: "ten" });
  mc(4, "Which sound starts the word for a seesaw?", "s", ["s", "th", "sh"], { image: img("seesaw") });
  mc(4, "Baby Theo’s in the ___.", "bath", ["bath", "bed", "park"], { image: img("theo-bath") });
  mc(4, "Baby Theo counts his ___.", "teeth", ["teeth", "toys", "friends"], { image: img("theo-bath") });
  tf(4, "three starts with th.", "True");
  tf(4, "ten starts with th.", "False", { hint: "ten starts with t." });
  bl(4, "One, two, ___.", "three", ["three", "3"]);

  /* Lesson 5 */
  mc(5, "How many friends are in Katie’s photo?", "four", ["four", "three", "five"], { image: img("park-photo"), hint: "“my four friends”" });
  mc(5, "Where are they?", "on a roundabout at the park", ["on a roundabout at the park", "at school", "in the bath"], { image: img("park-photo") });
  mc(5, "Who is Katie’s best friend?", "Emily", ["Emily", "Isabel", "Danny"], { image: img("emily") });
  mc(5, "Who is five?", "Charlie", ["Charlie", "Danny", "Emily"], { image: img("charlie") });
  mc(5, "Who has long, blond hair and blue eyes?", "Isabel", ["Isabel", "Emily", "Katie"], { image: img("isabel") });
  mc(5, "Who has a blue shirt?", "Danny", ["Danny", "Charlie", "Isabel"], { image: img("danny") });
  mc(5, "Who has very long, straight hair?", "Katie", ["Katie", "Emily", "Isabel"], { image: img("katie") });
  mc(5, "Emily has ___ hair.", "long, curly, brown", ["long, curly, brown", "short, black", "long, blond"], { image: img("emily") });
  tf(5, "Charlie is Emily’s little brother.", "True", { image: img("charlie") });
  tf(5, "Danny is Katie’s brother.", "False", { hint: "He is her cousin." });
  tf(5, "Isabel is tall.", "True", { image: img("isabel") });
  bl(5, "Danny is my ___.", "cousin", ["cousin"], { image: img("danny") });
  sc(5, "Put the words in order.", "Emily is my best friend.");

  /* Lesson 6 */
  mc(6, "She has long, blond hair. Who is it?", "the girl with the hoop", ["the girl with the hoop", "the boy with the ball", "the girl with the phone"], { image: img("schoolyard"), hint: "Look at the far left." });
  mc(6, "I have blue eyes. = I ___ have blue eyes. (not)", "don’t", ["don’t", "doesn’t", "not"], { hint: "I goes with don’t." });
  mc(6, "She has black hair. = She ___ have black hair. (not)", "doesn’t", ["doesn’t", "don’t", "isn’t"], { hint: "She goes with doesn’t." });
  mc(6, "She has brown eyes. → ?", "She doesn’t have brown eyes.", ["She doesn’t have brown eyes.", "She don’t have brown eyes.", "She doesn’t has brown eyes."]);
  mc(6, "It has black eyebrows. → ?", "It doesn’t have black eyebrows.", ["It doesn’t have black eyebrows.", "It don’t have black eyebrows.", "It isn’t black eyebrows."], { image: img("eyebrows") });
  mc(6, "I have two sisters. → ?", "I don’t have two sisters.", ["I don’t have two sisters.", "I doesn’t have two sisters.", "I not have two sisters."], { image: img("sisters") });
  mc(6, "He has a toy train. → ?", "He doesn’t have a toy train.", ["He doesn’t have a toy train.", "He don’t have a toy train.", "He doesn’t has a toy train."], { image: img("toy-train") });
  mc(6, "Which letter is missing? n’t = n _ t", "o", ["o", "a", "i"]);
  tf(6, "don’t = do not", "True");
  tf(6, "We write “She don’t have long hair.”", "False", { hint: "She goes with doesn’t." });
  bl(6, "I ___ have a toy train. (do not)", "don’t", ["don’t", "don't", "do not"], { image: img("toy-train") });
  sc(6, "Put the words in order.", "He doesn’t have a toy train.");

  /* Lesson 7 */
  mc(7, "What is it?", "hat", ["hat", "coat", "sneakers"], { image: img("hat") });
  mc(7, "What is it?", "sweater", ["sweater", "jacket", "hat"], { image: img("sweater") });
  mc(7, "What is it?", "jacket", ["jacket", "sweater", "sneakers"], { image: img("jacket") });
  mc(7, "What are they?", "sneakers", ["sneakers", "hats", "coats"], { image: img("sneakers") });
  mc(7, "Mom: Get dressed, now! ___!", "Hurry up", ["Hurry up", "Sorry", "Thank you"], { image: img("kate-bed") });
  mc(7, "Kate is late. She says: “___ I’m late.”", "Sorry", ["Sorry", "Hurry up", "Please"], { image: img("kate-late") });
  mc(7, "Mrs. Smith: ___ your hat, please.", "Take off", ["Take off", "Put on", "Get dressed"], { image: img("kate-late"), hint: "Kate is inside now." });
  mc(7, "It’s cold. ___ your coat, please.", "Put on", ["Put on", "Take off", "Sorry"], { image: img("coat") });
  mc(7, "Oh, I have my hat ___!", "on", ["on", "off", "please"], { image: img("kate-home"), hint: "She still has it on her head." });
  tf(7, "take off is the opposite of put on.", "True");
  tf(7, "On the clothes cube, ✓ means Take off.", "False", { hint: "✓ = Put on." });
  bl(7, "Kate, take off your shoes, ___.", "please", ["please"], { image: img("kate-home") });
  sc(7, "Put the words in order.", "Put on your hat, please.");

  /* Mixed */
  mc("mix", "She has long hair. She ___ short hair.", "doesn’t have", ["doesn’t have", "has", "don’t have"], { image: img("long") });
  mc("mix", "Which word has th at the end?", "teeth", ["teeth", "three", "Theo"]);
  tf("mix", "A square and a rectangle both have four sides.", "True");

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve headshots on the cast list in the big review */
  const collectIds = [["1", 0], ["1", 2], ["1", 4], ["1", 5], ["2", 1], ["2", 2], ["3", 0], ["3", 2], ["4", 0], ["5", 0], ["7", 0], ["7", 2]];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit10-backstage-mirror", title: "Backstage Mirror", titleWords: ["Backstage", "Mirror"], course: "Family and Friends 1, Unit 10" },
    design: {
      concept: "backstage before a play: four new friends get ready in a theatre dressing room, one costume per lesson, and you spot each friend in a big bulb-ringed make-up mirror",
      navigation: "a wardrobe pole of coat hangers along the top, one hanger per lesson, whose dress fills with colour as its words are listened to; then the cast list, the prompt corner and the green room",
      signature: "words as small dressing-room mirrors ringed with bulbs that light up once heard; grammar on actors’ script pages with highlighted lines; grammar slides on a little stage between red curtains with a row of footlights; the big review fills twelve headshots on the cast list until the curtain call",
      fonts: ["Yeseva One", "Nunito", "Itim"],
      palette: ["#2a0a1c", "#ffc94a", "#b4233a", "#f59ec0", "#6b2e8a", "#fff7ee"],
      motifs: ["bulb mirror", "costume rail and hangers", "red velvet curtains", "script pages", "footlights", "star on the dressing-room door"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim, Alice and Adam get ready backstage in front of a big mirror ringed with light bulbs", line: "Get ready for the show and meet a new friend in the mirror.", lineVi: "Chuẩn bị cho buổi diễn và gặp người bạn mới trong gương.", start: "Go backstage", focus: "55% 45%" },
    guide: { name: "Alice", image: img("alice-guide"), alt: "Alice smiling with her teddy bear", hello: "Hi, I’m Alice! Help me fill the cast list before the show!", helloVi: "Chào, mình là Alice! Giúp mình điền danh sách diễn viên trước buổi diễn nhé!" },
    lessons,
    final: {
      intro: "The cast list has twelve empty photos. Answer a question to fill each one, then the curtain opens.",
      introVi: "Danh sách diễn viên có mười hai ô ảnh trống. Trả lời đúng để điền từng ô, rồi màn sân khấu sẽ mở.",
      summary: [
        { lesson: "Hair words", lessonVi: "Từ tả mái tóc", cue: "I have a new friend.", cueVi: "Mình có một người bạn mới.", reply: "She has curly hair.", replyVi: "Bạn ấy có mái tóc xoăn.", key: "has + hair word + hair", keyVi: "has + từ tả tóc + hair" },
        { lesson: "has / doesn’t have", lessonVi: "có / không có", cue: "She has blue eyes.", cueVi: "Bạn ấy có mắt xanh.", reply: "She doesn’t have brown eyes.", replyVi: "Bạn ấy không có mắt nâu.", key: "has · doesn’t have", keyVi: "has · doesn’t have" },
        { lesson: "Shapes", lessonVi: "Các hình", cue: "It has four sides.", cueVi: "Nó có bốn cạnh.", reply: "It’s a square!", replyVi: "Đó là hình vuông!", key: "It has + number + sides", keyVi: "It has + số + sides" },
        { lesson: "The th sound", lessonVi: "Âm th", cue: "Baby Theo’s in the bath,", cueVi: "Bé Theo đang trong bồn tắm,", reply: "One, two, three.", replyVi: "Một, hai, ba.", key: "th: three, bath, teeth", keyVi: "th: three, bath, teeth" },
        { lesson: "Katie’s friends", lessonVi: "Bạn của Katie", cue: "Emily is my best friend.", cueVi: "Emily là bạn thân nhất của mình.", reply: "She has long, curly, brown hair.", replyVi: "Bạn ấy có tóc nâu, dài và xoăn.", key: "She’s tall · Her eyes are blue", keyVi: "She’s tall · Her eyes are blue" },
        { lesson: "Who is it?", lessonVi: "Đó là ai?", cue: "She has blond hair. Who is it?", cueVi: "Bạn ấy có tóc vàng hoe. Đó là ai?", reply: "It’s number 1.", replyVi: "Đó là số 1.", key: "don’t / doesn’t = do / does not", keyVi: "don’t / doesn’t = do / does not" },
        { lesson: "Getting dressed", lessonVi: "Mặc quần áo", cue: "Hurry up, please. Put on your hat.", cueVi: "Nhanh lên nhé. Đội mũ vào.", reply: "Yes, OK.", replyVi: "Vâng, được ạ.", key: "put on · take off", keyVi: "put on · take off" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("story-4"),
    },
    collect: {
      lock: "headshots",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} photos on the cast list", boardVi: "Đã có {n}/{total} ảnh trong danh sách",
      got: "A new photo on the cast list: {word}!", gotVi: "Thêm một ảnh vào danh sách: {vi}!",
      all: "The cast list is full! Curtain up!", allVi: "Danh sách đã đủ! Kéo màn lên nào!",
      some: "Keep going: more photos to find.", someVi: "Tiếp tục nào: còn ảnh chưa có.",
      again: "Start the cast list again", againVi: "Làm lại từ đầu",
      how: "Answer the question. A right answer puts the next photo on the cast list.",
      finish: "The show can start!", cheerAll: "Star of the show!", cheerSome: "Good work!",
    },
    questions: Q,
  };
})();
