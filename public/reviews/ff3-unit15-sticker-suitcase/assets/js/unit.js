/* Sticker Suitcase, Family and Friends 3 Unit 15 “Our vacation!” (Student Book pages 120–125).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/suitcase.js.
   Words, patterns, sounds, reading and listening facts follow the Teacher's Book 3 lesson notes. The notes do not print
   the story, song, chant, email or listening script, so those texts were written for this review (see each `source`).
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word sticker: word, Vietnamese, picture, model sentence, its Vietnamese, extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this review from the Teacher’s Book notes; it is not the Student Book text.";
  const OURS_VI = "Bài này được viết riêng cho trang ôn tập, không phải nguyên văn trong sách học sinh.";

  const colors = { deep: "#4a2410", accent1: "#ffc94a", accent2: "#5a3f99", accent3: "#a9e3c8", accent4: "#006d77", paper: "#fbf1e1", ink: "#2a1a10" };

  /* ---------- Lesson 1: the story ---------- */
  const story = {
    title: "Packing day", titleVi: "Ngày xếp va li", right: ["Holly", "Leo", "Max"],
    panels: [
      { image: img("story-1"), alt: "Mom holds up an empty suitcase in the living room while Holly jumps with joy", lines: [
        ["Mom", "Pack your suitcases, everyone. We’re going to go on vacation tomorrow.", "Các con xếp va li đi. Ngày mai cả nhà đi nghỉ."],
        ["Holly", "I can’t wait!", "Con nóng lòng quá!"]] },
      { image: img("story-2"), alt: "Leo sits on a very big suitcase with skateboard wheels sticking out; Amy points at it", lines: [
        ["Amy", "Your suitcase is very big, Leo!", "Va li của anh to quá, Leo!"],
        ["Leo", "I’m going to skateboard every day.", "Ngày nào anh cũng sẽ trượt ván."]] },
      { image: img("story-3"), alt: "Dad struggles to lift Max’s heavy suitcase", lines: [
        ["Dad", "Max, your suitcase is so heavy!", "Max, va li của con nặng quá!"],
        ["Max", "I’m going to read books on vacation.", "Con sẽ đọc sách trong kỳ nghỉ."]] },
      { image: img("story-4"), alt: "Mom opens Max’s suitcase: it is full of books", lines: [
        ["Mom", "Are there any clothes in here?", "Trong này có quần áo không?"],
        ["Max", "No, there aren’t.", "Dạ không."]] },
      { image: img("story-5"), alt: "Holly holds up a toothbrush and a T-shirt; Max puts his hand on his head", lines: [
        ["Holly", "Where’s your toothbrush, Max? Where are your T-shirts?", "Bàn chải đâu, Max? Áo phông đâu?"],
        ["Max", "Oh no!", "Ôi không!"]] },
      { image: img("story-6"), alt: "The family stands by the car with four suitcases, ready to leave", lines: [
        ["Dad", "Come on. We’re going to have a great vacation!", "Đi thôi. Chúng ta sẽ có kỳ nghỉ tuyệt vời!"],
        ["Holly", "Yes! I can’t wait!", "Vâng! Con háo hức quá!"]] },
    ],
  };

  /* ---------- Lesson 2: the builder (who × activity × yes/no) ---------- */
  const PEOPLE = [
    { label: "you", image: img("guide"), q: "[be:Are] [who:you]", yes: "[plain:Yes,] [who:I] [be:am].", no: "[plain:No,] [who:I|be:’m] [be:not].", vq: "Bạn", va: "Mình" },
    { label: "Max", image: img("max"), q: "[be:Is] [who:he]", yes: "[plain:Yes,] [who:he] [be:is].", no: "[plain:No,] [who:he] [be:isn’t].", vq: "Cậu ấy", va: "Cậu ấy" },
    { label: "Holly", image: img("holly"), q: "[be:Is] [who:she]", yes: "[plain:Yes,] [who:she] [be:is].", no: "[plain:No,] [who:she] [be:isn’t].", vq: "Bạn ấy", va: "Bạn ấy" },
    { label: "Leo and Amy", image: img("leo-amy"), q: "[be:Are] [who:they]", yes: "[plain:Yes,] [who:they] [be:are].", no: "[plain:No,] [who:they] [be:aren’t].", vq: "Hai bạn ấy", va: "Các bạn ấy" },
  ];
  const DOING = [
    { label: "swim in the ocean", image: img("swim-ocean"), vi: "bơi ở biển" },
    { label: "play basketball", image: img("play-basketball"), vi: "chơi bóng rổ" },
    { label: "read a book", image: img("read-book"), vi: "đọc sách" },
  ];
  const builderRows = [];
  PEOPLE.forEach((p, i) => DOING.forEach((d, j) => ["Yes", "No"].forEach((ans, k) => builderRows.push({
    pick: [i, j, k], q: `${p.q} [key:going to] [plain:${d.label}]?`, a: k ? p.no : p.yes,
    qVi: `${p.vq} có định ${d.vi} không?`, aVi: k ? `Không, ${p.va.toLowerCase()} không định.` : `Có, ${p.va.toLowerCase()} có.`, image: d.image,
  }))));

  /* ---------- Lesson 3: three suitcases ---------- */
  const BAGS = [
    { name: "Emma", image: img("bag-emma"), child: img("emma"), items: ["camera", "sunscreen", "toothpaste"], say: "a camera, some sunscreen and some toothpaste", vi: "một máy ảnh, kem chống nắng và kem đánh răng" },
    { name: "Katie", image: img("bag-katie"), child: img("katie"), items: ["swimsuit", "towel", "hairbrush"], say: "a swimsuit, a towel and a hairbrush", vi: "một bộ đồ bơi, một khăn tắm và một cái lược" },
    { name: "Tom", image: img("bag-tom"), child: img("tom"), items: ["soap", "toothbrush", "shampoo"], say: "some soap, a toothbrush and some shampoo", vi: "xà phòng, một bàn chải và dầu gội" },
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 120) ---------- */
    {
      id: "1", title: "Vacation things", titleVi: "Đồ đi nghỉ", sub: "Eight things to pack, and Max’s very heavy suitcase", subVi: "Tám món đồ cần mang, và chiếc va li nặng trịch của Max",
      stop: img("suitcase"), page: 120, cols: 4,
      words: [
        w("suitcase", "cái va li", "suitcase", "I’m going to pack my suitcase.", "Mình sẽ xếp va li."),
        w("sunscreen", "kem chống nắng", "sunscreen", "I’m going to take some sunscreen.", "Mình sẽ mang kem chống nắng."),
        w("towel", "khăn tắm", "towel", "I’m going to take a towel.", "Mình sẽ mang một chiếc khăn tắm."),
        w("soap", "xà phòng", "soap", "I’m going to take some soap.", "Mình sẽ mang xà phòng."),
        w("shampoo", "dầu gội đầu", "shampoo", "I’m going to take some shampoo.", "Mình sẽ mang dầu gội."),
        w("hairbrush", "lược chải tóc", "hairbrush", "I’m going to take a hairbrush.", "Mình sẽ mang một cái lược."),
        w("toothbrush", "bàn chải đánh răng", "toothbrush", "I’m going to take a toothbrush.", "Mình sẽ mang bàn chải đánh răng."),
        w("toothpaste", "kem đánh răng", "toothpaste", "I’m going to take some toothpaste.", "Mình sẽ mang kem đánh răng."),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Excited · Háo hức", title: "Say you are excited", titleVi: "Nói mình rất háo hức", formula: "I can’t wait!",
          en: "Say this when you are very happy about a plan.", vi: "Nói câu này khi em rất mong một việc sắp tới.", image: img("story-1"),
          examples: [["We’re going to go on vacation!", "Chúng ta sắp đi nghỉ!"], ["I can’t wait!", "Mình nóng lòng quá!"]] },
        { step: "Step 2 · Big! · To quá!", title: "Talk about a suitcase", titleVi: "Nói về va li", formula: "Your suitcase is + very + adjective",
          en: "Use very or so to say “a lot”.", vi: "Dùng very hoặc so để nói “rất”.", image: img("story-2"),
          examples: [["Your suitcase is very big!", "Va li của bạn to quá!"], ["Your suitcase is so heavy!", "Va li của bạn nặng quá!"]] },
      ] },
    },
    /* ---------- Lesson 2 · Grammar: be going to (page 121) ---------- */
    {
      id: "2", title: "Vacation plans", titleVi: "Kế hoạch kỳ nghỉ", sub: "I’m going to skateboard. Are you going to swim?", subVi: "Mình sẽ trượt ván. Bạn có định đi bơi không?",
      stop: img("skateboard"), page: 121, cols: 3,
      words: [
        w("skateboard", "trượt ván", "skateboard", "I’m going to skateboard every day.", "Ngày nào mình cũng sẽ trượt ván."),
        w("swim in the ocean", "bơi ở biển", "swim-ocean", "Are you going to swim in the ocean?", "Bạn có định bơi ở biển không?"),
        w("play basketball", "chơi bóng rổ", "play-basketball", "He’s going to play basketball tomorrow.", "Ngày mai cậu ấy sẽ chơi bóng rổ."),
        w("visit her cousins", "thăm anh chị em họ của bạn ấy", "visit-cousins", "Is she going to visit her cousins tomorrow?", "Ngày mai bạn ấy có đi thăm anh chị em họ không?"),
        w("read a book", "đọc sách", "read-book", "I’m going to read a book.", "Mình sẽ đọc sách."),
        w("have a great vacation", "có kỳ nghỉ tuyệt vời", "great-vacation", "We’re going to have a great vacation.", "Chúng ta sẽ có một kỳ nghỉ tuyệt vời."),
      ],
      grammar: { title: "be going to", titleVi: "Nói kế hoạch với be going to", steps: [
        { step: "Step 1 · I’m going to · Mình sẽ", title: "Say your plan", titleVi: "Nói kế hoạch của em", formula: "I’m + going to + verb",
          arrows: [["I swim.", "I’m going to swim.", "Kế hoạch sắp tới: am going to + động từ."], ["I am", "I’m", "Viết tắt của I am."]],
          en: "Use going to for a plan.", vi: "Dùng going to để nói việc em định làm.", image: img("skateboard"),
          examples: [["I’m going to skateboard every day.", "Ngày nào mình cũng sẽ trượt ván."], ["I’m going to read a book.", "Mình sẽ đọc sách."]] },
        { step: "Step 2 · He · We · They", title: "Other people’s plans", titleVi: "Kế hoạch của người khác", formula: "He’s / We’re + going to + verb",
          arrows: [["I’m", "He’s / She’s", "Một người khác thì dùng is (’s)."], ["I’m", "We’re / They’re", "Nhiều người thì dùng are (’re)."], ["plays", "going to play", "Sau going to là động từ nguyên mẫu."]],
          en: "He and she take ’s. We and they take ’re.", vi: "He, she đi với ’s. We, they đi với ’re.", image: img("play-basketball"),
          examples: [["He’s going to play basketball tomorrow.", "Ngày mai cậu ấy sẽ chơi bóng rổ."], ["We’re going to have a great vacation.", "Chúng ta sẽ có kỳ nghỉ tuyệt vời."]] },
        { step: "Step 3 · Are you…? · Bạn có định…?", title: "Ask a friend", titleVi: "Hỏi bạn", formula: "Are you + going to + verb → Yes, I am. / No, I’m not.",
          arrows: [["You’re going to swim.", "Are you going to swim?", "Đưa Are lên đầu để hỏi."], ["you", "I", "Hỏi you thì trả lời I."], ["Yes, I am going to.", "Yes, I am.", "Trả lời ngắn: Yes, I am. / No, I’m not."]],
          en: "Put Are first to ask.", vi: "Đưa Are lên đầu câu để hỏi.", image: img("swim-ocean"),
          examples: [["Are you going to swim in the ocean?", "Bạn có định bơi ở biển không?"], ["Yes, I am.", "Có, mình có."]] },
        { step: "Step 4 · Is she…? Are they…?", title: "Ask about others", titleVi: "Hỏi về người khác", formula: "Is she / Are they + going to + verb",
          arrows: [["She is going to visit.", "Is she going to visit?", "Đưa Is lên trước she."], ["They are going to swim.", "Are they going to swim?", "Đưa Are lên trước they."], ["No, she is not.", "No, she isn’t.", "Viết tắt khi trả lời."]],
          en: "Is goes with he and she. Are goes with they.", vi: "Is đi với he, she. Are đi với they.", image: img("visit-cousins"),
          examples: [["Is she going to visit her cousins? Yes, she is.", "Bạn ấy có đi thăm anh chị em họ không? Có."], ["Are they going to swim in the ocean? No, they aren’t.", "Họ có định bơi ở biển không? Không."]] },
      ], slides: [
        { step: 1, image: img("skateboard"), top: "My plan", build: [["[who:I|be:’m]", "mình"], ["[key:going to]", "sẽ, định"], ["[plain:skateboard].", "trượt ván"]], vi: "Mình sẽ trượt ván." },
        { step: 1, pair: ["I’m", "I am"], vi: "I’m là cách viết ngắn của I am.", say: "I’m. I am." },
        { step: 1, image: img("read-book"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:do]?", a: "[who:I|be:’m] [key:going to] [plain:read a book]." }, vi: "Bạn định làm gì?", aVi: "Mình sẽ đọc sách." },
        { step: 2, image: img("play-basketball"), top: "One person", build: [["[who:He|be:’s]", "cậu ấy"], ["[key:going to]", "sẽ"], ["[plain:play basketball].", "chơi bóng rổ"]], vi: "Cậu ấy sẽ chơi bóng rổ." },
        { step: 2, image: img("great-vacation"), top: "Many people", build: [["[who:We|be:’re]", "chúng ta"], ["[key:going to]", "sẽ"], ["[plain:have a great vacation].", "có kỳ nghỉ tuyệt vời"]], vi: "Chúng ta sẽ có kỳ nghỉ tuyệt vời." },
        { step: 2, bad: "He’s going to plays basketball.", line: "[who:He|be:’s] [key:going to] [plain:play basketball].", vi: "Sau going to động từ không thêm s." },
        { step: 3, image: img("swim-ocean"), top: "Ask", build: [["[be:Are]", "có phải"], ["[who:you]", "bạn"], ["[key:going to]", "định"], ["[plain:swim in the ocean]?", "bơi ở biển"]], vi: "Bạn có định bơi ở biển không?" },
        { step: 3, top: "Answer", line: "[plain:Yes,] [who:I] [be:am].", line2: "[plain:No,] [who:I|be:’m] [be:not].", vi: "Có, mình có. / Không, mình không." },
        { step: 3, image: img("skateboard"), ask: { q: "[be:Are] [who:you] [key:going to] [plain:skateboard]?", a: "[plain:Yes,] [who:I] [be:am]." }, vi: "Bạn có định trượt ván không?", aVi: "Có, mình có." },
        { step: 4, image: img("visit-cousins"), top: "She", build: [["[be:Is]", "có phải"], ["[who:she]", "bạn ấy"], ["[key:going to]", "định"], ["[plain:visit her cousins]?", "thăm anh chị em họ"]], vi: "Bạn ấy có định thăm anh chị em họ không?" },
        { step: 4, top: "They", line: "[be:Are] [who:they] [key:going to] [plain:swim]?", line2: "[plain:No,] [who:they] [be:aren’t].", vi: "Họ có định bơi không? Không." },
        { step: 4, image: img("play-basketball"), ask: { q: "[be:Is] [who:he] [key:going to] [plain:play basketball]?", a: "[plain:Yes,] [who:he] [be:is]." }, vi: "Cậu ấy có định chơi bóng rổ không?", aVi: "Có." },
      ] },
      builder: {
        how: "Choose a person, a plan and Yes or No. Then tap a sentence to hear it.", howVi: "Chọn người, kế hoạch và Yes hoặc No. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: PEOPLE.map((p) => ({ label: p.label, image: p.image })) },
          { label: "What plan?", labelVi: "Kế hoạch gì?", options: DOING.map((d) => ({ label: d.label })) },
          { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: builderRows,
        legend: [["be", "am / is / are"], ["who", "who"], ["key", "going to"], ["plain", "the plan"]],
      },
      oops: { wrong: "She going to swim.", right: "She’s going to swim.", tip: "Don’t forget am, is or are.", tipVi: "Đừng quên am, is hoặc are trước going to." },
    },
    /* ---------- Lesson 3 · Grammar and song (page 122) ---------- */
    {
      id: "3", title: "Pack your bag", titleVi: "Xếp hành lý", sub: "What are they going to take? Then sing the packing song", subVi: "Các bạn sẽ mang gì? Rồi cùng hát bài xếp va li",
      stop: img("camera"), page: 122, cols: 4,
      words: [
        w("camera", "máy ảnh", "camera", "She’s going to take a camera.", "Bạn ấy sẽ mang máy ảnh."),
        w("swimsuit", "đồ bơi", "swimsuit", "He’s going to take a swimsuit.", "Cậu ấy sẽ mang đồ bơi."),
        w("pack", "xếp đồ", "pack", "I’m going to pack my suitcase.", "Mình sẽ xếp va li."),
        w("go away", "đi xa, đi nghỉ", "go-away", "We’re going to go away.", "Chúng ta sẽ đi xa."),
        w("waterski", "lướt ván nước", "waterski", "He’s going to waterski.", "Cậu ấy sẽ lướt ván nước."),
        w("windsurf", "lướt ván buồm", "windsurf", "He’s going to windsurf.", "Cậu ấy sẽ lướt ván buồm."),
        w("take photos", "chụp ảnh", "take-photos", "He’s going to take photos.", "Cậu ấy sẽ chụp ảnh."),
        w("have a great time", "chơi thật vui", "great-time", "We’re going to have a great time!", "Chúng ta sẽ chơi thật vui!"),
      ],
      bags: BAGS,
      grammar: { title: "What’s he going to take?", titleVi: "Cậu ấy sẽ mang gì?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask what someone will take", titleVi: "Hỏi ai đó sẽ mang gì", formula: "What’s he + going to take → He’s going to take + thing",
          arrows: [["He’s going to take a camera.", "What’s he going to take?", "a camera đổi thành What, đưa lên đầu."], ["What is", "What’s", "Viết tắt."], ["he", "she", "Bạn gái thì dùng she."]],
          en: "Ask with What’s … going to take?", vi: "Hỏi bằng What’s … going to take?", image: img("bag-tom"),
          examples: [["What’s he going to take? He’s going to take some soap.", "Cậu ấy sẽ mang gì? Cậu ấy sẽ mang xà phòng."], ["What’s she going to take? She’s going to take a camera.", "Bạn ấy sẽ mang gì? Bạn ấy sẽ mang máy ảnh."]] },
        { step: "Step 2 · a · some", title: "One thing or some", titleVi: "Một cái hay một ít", formula: "a + thing / some + sunscreen",
          arrows: [["towel", "a towel", "Đếm được, một cái thì dùng a."], ["shampoo", "some shampoo", "Chất lỏng, kem thì dùng some."], ["camera, towel, soap", "a camera, a towel and some soap", "Từ and đứng trước món cuối."]],
          en: "Use a for one thing, some for shampoo or soap.", vi: "Một đồ vật dùng a, dầu gội hay xà phòng dùng some.", images: [img("towel"), img("shampoo")],
          examples: [["I’m going to take a towel.", "Mình sẽ mang một chiếc khăn."], ["I’m going to take some sunscreen.", "Mình sẽ mang kem chống nắng."]] },
        { step: "Step 3 · Not · Không", title: "Say what they won’t take", titleVi: "Nói món không mang", formula: "He isn’t + going to take + any + thing",
          arrows: [["He’s going to take", "He isn’t going to take", "Phủ định: thêm not sau is."], ["some sunscreen", "any sunscreen", "Câu phủ định: some đổi thành any."]],
          en: "In a “not” sentence, some becomes any.", vi: "Trong câu phủ định, some đổi thành any.", image: img("sunscreen"),
          examples: [["Alex isn’t going to take any sunscreen.", "Alex sẽ không mang kem chống nắng."]] },
      ], slides: [
        { step: 1, image: img("bag-emma"), top: "Ask", build: [["[ask:What|be:’s]", "cái gì"], ["[who:she]", "bạn ấy"], ["[key:going to]", "sẽ"], ["[plain:take]?", "mang"]], vi: "Bạn ấy sẽ mang gì?" },
        { step: 1, image: img("bag-emma"), top: "Answer", build: [["[who:She|be:’s]", "bạn ấy"], ["[key:going to]", "sẽ"], ["[plain:take a camera].", "mang một máy ảnh"]], vi: "Bạn ấy sẽ mang một máy ảnh." },
        { step: 1, image: img("bag-tom"), ask: { q: "[ask:What|be:’s] [who:he] [key:going to] [plain:take]?", a: "[who:He|be:’s] [key:going to] [plain:take some shampoo]." }, vi: "Cậu ấy sẽ mang gì?", aVi: "Cậu ấy sẽ mang dầu gội." },
        { step: 2, image: img("towel"), top: "One thing", line: "[key:a] [plain:towel]", line2: "[key:a] [plain:camera]", vi: "Một đồ vật → a." },
        { step: 2, image: img("shampoo"), top: "Not one by one", line: "[key:some] [plain:shampoo]", line2: "[key:some] [plain:toothpaste]", vi: "Dầu gội, kem đánh răng → some." },
        { step: 2, image: img("soap"), ask: { q: "[key:a] [plain:or] [key:some]? [plain:… sunscreen]", a: "[key:some] [plain:sunscreen]" }, vi: "Dùng a hay some?", aVi: "some sunscreen" },
        { step: 3, image: img("sunscreen"), top: "Not", build: [["[who:He] [be:isn’t]", "cậu ấy không"], ["[key:going to]", "sẽ"], ["[plain:take any sunscreen].", "mang kem chống nắng"]], vi: "Cậu ấy sẽ không mang kem chống nắng." },
        { step: 3, image: img("camera"), ask: { q: "[be:Is] [who:he] [key:going to] [plain:take a camera]?", a: "[plain:No,] [who:he] [be:isn’t]." }, vi: "Cậu ấy có mang máy ảnh không?", aVi: "Không." },
      ] },
      builder: {
        how: "Open a child’s suitcase. Say what is inside.", howVi: "Mở va li của một bạn. Nói xem bên trong có gì.",
        pickers: [{ label: "Whose suitcase?", labelVi: "Va li của ai?", options: BAGS.map((b) => ({ label: b.name, image: b.child })) }],
        rows: BAGS.map((b, i) => ({ pick: [i], q: `[ask:What|be:’s] [who:${b.name}] [key:going to] [plain:take]?`, a: `[who:${b.name}|be:’s] [key:going to] [plain:take ${b.say}].`,
          qVi: `${b.name} sẽ mang gì?`, aVi: `${b.name} sẽ mang ${b.vi}.`, image: b.image })),
        legend: [["ask", "what"], ["who", "who"], ["key", "going to"], ["plain", "take …"]],
      },
      oops: { wrong: "He isn’t going to take some sunscreen.", right: "He isn’t going to take any sunscreen.", tip: "In a “not” sentence, use any.", tipVi: "Trong câu phủ định dùng any." },
      song: {
        title: "I’m going to pack my suitcase", titleVi: "Mình sẽ xếp va li", page: 122, listenFor: ["going to", "suitcase"],
        note: "Sing the song in the book in class. This short practice song is ours.", noteVi: "Hát bài trong sách trên lớp. Bài hát ngắn này là bài luyện thêm.",
        source: OURS, sourceVi: OURS_VI,
        lines: [
          { line: "I’m going to pack my ___,", answer: "suitcase", vi: "Mình sẽ xếp va li,", image: img("suitcase") },
          { line: "I’m going to go ___.", answer: "away", vi: "Mình sẽ đi xa.", image: img("go-away") },
          { line: "I’m going to take my ___,", answer: "camera", vi: "Mình sẽ mang máy ảnh,", image: img("camera") },
          { line: "and take ___ all day.", answer: "photos", vi: "và chụp ảnh cả ngày.", image: img("take-photos") },
          { line: "I’m going to take my ___,", answer: "towel", vi: "Mình sẽ mang khăn tắm,", image: img("towel") },
          { line: "I’m going to swim and ___.", answer: "windsurf", vi: "mình sẽ bơi và lướt ván buồm.", image: img("windsurf") },
          { line: "I’m going to take my ___,", answer: "toothbrush", vi: "Mình sẽ mang bàn chải,", image: img("toothbrush") },
          { line: "and have a great ___!", answer: "time", vi: "và chơi thật vui!", image: img("great-time") },
        ],
      },
    },
    /* ---------- Lesson 4 · Phonics: short oo (page 123) ---------- */
    {
      id: "4", title: "The oo sound", titleVi: "Âm oo ngắn", sub: "book, wool, wood, hood, cook", subVi: "Năm từ có âm oo đọc ngắn",
      stop: img("book"), page: 123, cols: 3,
      words: [
        w("book", "quyển sách", "book", "I’m reading a good book.", "Mình đang đọc một cuốn sách hay."),
        w("wool", "len", "wool", "The wool feels good.", "Len sờ thích lắm."),
        w("wood", "gỗ", "wood", "She’s sitting on some wood.", "Bạn ấy đang ngồi trên khúc gỗ."),
        w("hood", "mũ trùm đầu", "hood", "Put on your hood.", "Đội mũ trùm đầu vào."),
        w("cook", "nấu ăn; đầu bếp", "cook", "Dad can cook.", "Bố biết nấu ăn."),
      ],
      grammar: { kind: "talk", title: "The sound", titleVi: "Cách đọc", steps: [
        { step: "Step 1 · oo · Âm oo", title: "Say oo short", titleVi: "Đọc oo thật ngắn", formula: "b + oo + k → book",
          en: "In these words, oo is short.", vi: "Trong các từ này, oo đọc ngắn, gần như “u” ngắn.", image: img("book"),
          examples: [["book, cook", "sách, nấu ăn"], ["wood, hood, wool", "gỗ, mũ trùm, len"]] },
        { step: "Step 2 · Rhyme · Vần", title: "Find words that rhyme", titleVi: "Tìm từ cùng vần", formula: "b + ook → c + ook",
          en: "Rhyming words end with the same sound.", vi: "Từ cùng vần có âm cuối giống nhau.", image: img("cook"),
          examples: [["book, cook", "cùng vần -ook"], ["wood, hood, good", "cùng vần -ood"]] },
      ], slides: [
        { step: 1, image: img("book"), top: "Short oo", build: [["[plain:b]", "bờ"], ["[key:oo]", "u ngắn"], ["[plain:k]", "cờ"]], vi: "book: quyển sách" },
        { step: 1, image: img("wool"), top: "Listen", line: "[plain:w][key:oo][plain:l]", vi: "wool: len", say: "wool" },
        { step: 1, image: img("hood"), ask: { q: "[plain:h _ _ d]", a: "[plain:h][key:oo][plain:d]" }, vi: "Điền hai chữ còn thiếu.", aVi: "hood: mũ trùm đầu", say: "hood" },
        { step: 2, images: [img("book"), img("cook")], top: "Rhyme", line: "[plain:b][key:ook]", line2: "[plain:c][key:ook]", vi: "book và cook cùng vần.", say: "book, cook" },
        { step: 2, images: [img("wood"), img("hood")], ask: { q: "[plain:wood] [ask:and] …?", a: "[plain:hood]" }, vi: "Từ nào cùng vần với wood?", aVi: "hood", say: "wood, hood" },
      ] },
      chant: { title: "Look at my book", titleVi: "Xem sách của mình", source: OURS, sourceVi: OURS_VI, image: img("chant"), words: ["hood", "wool", "good", "wood", "look", "book", "cook"],
        lines: [["Put on your hood.", "Đội mũ trùm vào."], ["The wool feels good.", "Len ấm thật thích."], ["Sit on the wood", "Ngồi lên khúc gỗ"], ["and look at a book.", "và xem một cuốn sách."], ["Look, look, look!", "Nhìn, nhìn, nhìn này!"], ["It’s a book about a cook.", "Sách kể về một đầu bếp."]] },
    },
    /* ---------- Lesson 5 · Reading: a vacation email (page 124) ---------- */
    {
      id: "5", title: "An email from Barcelona", titleVi: "Thư điện tử từ Barcelona", sub: "Bruno is on vacation. What is he going to do?", subVi: "Bruno đang đi nghỉ. Bạn ấy định làm gì?",
      stop: img("bruno"), page: 124, cols: 3,
      words: [
        w("this afternoon", "chiều nay", "this-afternoon", "This afternoon we’re going to visit an aquarium.", "Chiều nay chúng mình sẽ đi thủy cung."),
        w("later", "lát nữa", "later", "Later we’re going to eat seafood.", "Lát nữa chúng mình sẽ ăn hải sản."),
        w("tonight", "tối nay", "tonight", "Tonight Dad is going to take photos.", "Tối nay bố sẽ chụp ảnh."),
        w("tomorrow", "ngày mai", "tomorrow", "Tomorrow we’re going to visit a castle.", "Ngày mai chúng mình sẽ thăm lâu đài."),
        w("soon", "sắp tới", "soon", "Soon we’re going to go to an amusement park.", "Sắp tới chúng mình sẽ đi công viên giải trí."),
        w("next week", "tuần sau", "next-week", "Next week I’m going to be home.", "Tuần sau mình sẽ ở nhà."),
        w("aquarium", "thủy cung", "aquarium", "I’m going to see sharks at the aquarium.", "Mình sẽ xem cá mập ở thủy cung."),
        w("seafood", "hải sản", "seafood", "We’re going to eat seafood.", "Chúng mình sẽ ăn hải sản."),
        w("amusement park", "công viên giải trí", "amusement-park", "I’m going to go on the rides.", "Mình sẽ chơi các trò chơi."),
      ],
      oops: { wrong: "We’re going to visit tomorrow a castle.", right: "We’re going to visit a castle tomorrow.", tip: "Put the time word at the end.", tipVi: "Từ chỉ thời gian đặt ở cuối câu." },
      reading: {
        title: "Bruno’s email", titleVi: "Thư của Bruno", to: "Dan", from: "Bruno", image: img("bruno"), source: OURS, sourceVi: OURS_VI,
        paras: [
          { en: "Hi Dan, how are you? I’m having a fantastic time in Barcelona!", vi: "Chào Dan, bạn khỏe không? Mình đang chơi rất vui ở Barcelona!", image: img("bruno") },
          { en: "This afternoon we’re going to visit an aquarium. I’m going to see sharks and other sea creatures.", vi: "Chiều nay nhà mình sẽ đi thủy cung. Mình sẽ xem cá mập và các sinh vật biển.", image: img("aquarium") },
          { en: "Later we’re going to eat seafood at a restaurant. Tonight Dad is going to take photos of the city.", vi: "Lát nữa nhà mình sẽ ăn hải sản ở nhà hàng. Tối nay bố sẽ chụp ảnh thành phố.", image: img("seafood") },
          { en: "Tomorrow we’re going to visit a castle and swim in the ocean.", vi: "Ngày mai nhà mình sẽ thăm lâu đài và bơi ở biển.", image: img("castle") },
          { en: "Soon we’re going to go to an amusement park. I’m going to go on all the rides!", vi: "Sắp tới nhà mình sẽ đi công viên giải trí. Mình sẽ chơi hết các trò!", image: img("amusement-park") },
          { en: "Next week I’m going to be home. Write soon! Bruno", vi: "Tuần sau mình sẽ về nhà. Viết thư cho mình sớm nhé! Bruno", image: img("next-week") },
        ],
      },
      grammar: { title: "When?", titleVi: "Khi nào?", steps: [
        { step: "Step 1 · Time · Thời gian", title: "Put the time word at the end", titleVi: "Đặt từ chỉ thời gian ở cuối", formula: "We’re going to + verb + time",
          arrows: [["We’re going to visit a castle.", "We’re going to visit a castle tomorrow.", "Thêm từ thời gian ở cuối câu."], ["tomorrow", "Tomorrow, we’re going to…", "Cũng có thể đặt ở đầu câu."]],
          en: "A time word can go at the end or the start.", vi: "Từ chỉ thời gian đặt ở cuối hoặc đầu câu.", image: img("castle"),
          examples: [["We’re going to visit a castle tomorrow.", "Ngày mai chúng ta sẽ thăm lâu đài."], ["Tonight he’s going to take photos.", "Tối nay cậu ấy sẽ chụp ảnh."]] },
        { step: "Step 2 · When…? · Khi nào…?", title: "Ask when", titleVi: "Hỏi khi nào", formula: "When + is he + going to + verb",
          arrows: [["He’s going to eat seafood later.", "When is he going to eat seafood?", "later đổi thành When, đưa lên đầu."], ["He’s", "is he", "Câu hỏi: is đứng trước he."]],
          en: "Ask about the time with When.", vi: "Hỏi thời gian bằng When.", image: img("seafood"),
          examples: [["When is Bruno going to eat seafood?", "Khi nào Bruno sẽ ăn hải sản?"], ["He’s going to eat seafood later.", "Bạn ấy sẽ ăn hải sản lát nữa."]] },
      ], slides: [
        { step: 1, image: img("castle"), top: "At the end", build: [["[who:We|be:’re]", "chúng ta"], ["[key:going to]", "sẽ"], ["[plain:visit a castle]", "thăm lâu đài"], ["[ask:tomorrow].", "ngày mai"]], vi: "Ngày mai chúng ta sẽ thăm lâu đài." },
        { step: 1, image: img("tonight"), top: "At the start", line: "[ask:Tonight] [who:Dad] [be:is] [key:going to] [plain:take photos].", vi: "Tối nay bố sẽ chụp ảnh." },
        { step: 1, image: img("next-week"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:do next week]?", a: "[who:I|be:’m] [key:going to] [plain:go to school]." }, vi: "Tuần sau em định làm gì?", aVi: "Mình sẽ đi học." },
        { step: 2, image: img("seafood"), top: "Ask when", build: [["[ask:When]", "khi nào"], ["[be:is] [who:he]", "bạn ấy"], ["[key:going to]", "sẽ"], ["[plain:eat seafood]?", "ăn hải sản"]], vi: "Khi nào bạn ấy sẽ ăn hải sản?" },
        { step: 2, image: img("aquarium"), ask: { q: "[ask:When] [be:is] [who:Bruno] [key:going to] [plain:visit the aquarium]?", a: "[ask:This afternoon]." }, vi: "Khi nào Bruno đi thủy cung?", aVi: "Chiều nay." },
      ] },
    },
    /* ---------- Lesson 6 · Listening, speaking, writing (page 125) ---------- */
    {
      id: "6", title: "Harry’s week", titleVi: "Một tuần của Harry", sub: "Listen for plans, talk about next week, start and end a message", subVi: "Nghe kế hoạch, nói về tuần sau, mở đầu và kết thúc thư",
      stop: img("harry"), page: 125, cols: 3,
      words: [
        w("visit the zoo", "đi sở thú", "visit-zoo", "On Monday I’m going to visit the zoo.", "Thứ Hai mình sẽ đi sở thú."),
        w("ride my bike", "đạp xe", "ride-bike", "On Tuesday I’m going to ride my bike.", "Thứ Ba mình sẽ đạp xe."),
        w("help my dad", "giúp bố", "help-dad", "On Wednesday I’m going to help my dad.", "Thứ Tư mình sẽ giúp bố."),
        w("watch TV", "xem ti vi", "watch-tv", "On Thursday I’m going to watch TV.", "Thứ Năm mình sẽ xem ti vi."),
        w("play football", "chơi bóng đá", "play-football", "On Friday I’m going to play football.", "Thứ Sáu mình sẽ chơi bóng đá."),
        w("Write soon.", "Sớm viết thư nhé.", "write-soon", "Write soon. Love, Harry.", "Sớm viết thư nhé. Thân mến, Harry."),
      ],
      week: [["Monday", "Thứ Hai", "visit-zoo"], ["Tuesday", "Thứ Ba", "ride-bike"], ["Wednesday", "Thứ Tư", "help-dad"], ["Thursday", "Thứ Năm", "watch-tv"], ["Friday", "Thứ Sáu", "play-football"]],
      oops: { wrong: "In Monday I’m going to visit the zoo.", right: "On Monday I’m going to visit the zoo.", tip: "Use on before a day.", tipVi: "Trước thứ trong tuần dùng on." },
      listening: {
        title: "Listen to Harry", titleVi: "Nghe Harry kể", image: img("harry"), source: OURS, sourceVi: OURS_VI,
        note: "In class, play track 153 from the book. At home, listen here.", noteVi: "Trên lớp nghe bài 153 trong sách. Ở nhà có thể nghe ở đây.",
        lines: [["Girl", "Hi, Harry! What are you going to do next week?"], ["Harry", "On Monday I’m going to visit the zoo."], ["Girl", "Great! And on Tuesday?"], ["Harry", "I’m going to ride my bike."], ["Girl", "What about Wednesday?"], ["Harry", "I’m going to help my dad."], ["Harry", "On Thursday I’m going to watch TV."], ["Girl", "And on Friday?"], ["Harry", "I’m going to play football!"]],
      },
      writing: {
        title: "Start or end?", titleVi: "Mở đầu hay kết thúc?", image: img("write-soon"),
        items: [["Hi Sam,", "S"], ["Dear Grandma,", "S"], ["How are you?", "S"], ["Thanks for your email.", "S"], ["Write soon.", "E"], ["See you soon.", "E"], ["Bye for now.", "E"], ["Take care.", "E"], ["Love,", "E"]],
        starts: ["Hi Sam,", "Dear Grandma,"], openers: ["How are you?", "Thanks for your email."],
        plans: [["This weekend I’m going to visit the zoo.", "visit-zoo"], ["This weekend I’m going to ride my bike.", "ride-bike"], ["This weekend I’m going to swim in the ocean.", "swim-ocean"], ["This weekend I’m going to play football.", "play-football"]],
        ends: ["Write soon.", "See you soon.", "Bye for now.", "Take care."],
      },
      grammar: { title: "Next week", titleVi: "Tuần sau", steps: [
        { step: "Step 1 · On + day · Vào thứ…", title: "Say the day", titleVi: "Nói ngày trong tuần", formula: "On + day + I’m going to + verb",
          arrows: [["Monday", "on Monday", "Trước thứ trong tuần dùng on."], ["I’m going to visit the zoo.", "On Monday I’m going to visit the zoo.", "Thêm ngày vào đầu câu."]],
          en: "Use on before a day.", vi: "Dùng on trước các thứ trong tuần.", image: img("visit-zoo"),
          examples: [["On Monday I’m going to visit the zoo.", "Thứ Hai mình sẽ đi sở thú."], ["On Friday I’m going to play football.", "Thứ Sáu mình sẽ chơi bóng đá."]] },
        { step: "Step 2 · Start · Mở đầu", title: "Start a message", titleVi: "Mở đầu lá thư", formula: "Dear / Hi + name → How are you?",
          arrows: [["Sam", "Hi Sam,", "Bạn bè thì dùng Hi."], ["Grandma", "Dear Grandma,", "Trang trọng hơn thì dùng Dear."], ["Hi Sam,", "How are you?", "Sau lời chào, hỏi thăm."]],
          en: "Start with Hi or Dear and a name.", vi: "Mở đầu bằng Hi hoặc Dear và tên.", image: img("write-soon"),
          examples: [["Dear Grandma, how are you?", "Bà kính mến, bà có khỏe không ạ?"], ["Thanks for your email.", "Cảm ơn thư của bạn."]] },
        { step: "Step 3 · End · Kết thúc", title: "End a message", titleVi: "Kết thúc lá thư", formula: "Write soon / See you soon + name",
          arrows: [["Hi,", "Bye for now.", "Hi mở đầu, Bye kết thúc."], ["Bye for now.", "Love, Harry", "Cuối cùng ký tên."]],
          en: "End with a kind goodbye and your name.", vi: "Kết thúc bằng lời chào và tên em.", image: img("harry"),
          examples: [["Write soon. Love, Harry", "Sớm viết thư nhé. Thân mến, Harry"], ["See you soon. Take care.", "Hẹn gặp lại. Giữ gìn sức khỏe."]] },
      ], slides: [
        { step: 1, image: img("visit-zoo"), top: "A day", build: [["[plain:On Monday]", "vào thứ Hai"], ["[who:I|be:’m]", "mình"], ["[key:going to]", "sẽ"], ["[plain:visit the zoo].", "đi sở thú"]], vi: "Thứ Hai mình sẽ đi sở thú." },
        { step: 1, image: img("ride-bike"), ask: { q: "[ask:What] [be:are] [who:you] [key:going to] [plain:do on Tuesday]?", a: "[who:I|be:’m] [key:going to] [plain:ride my bike]." }, vi: "Thứ Ba bạn định làm gì?", aVi: "Mình sẽ đạp xe." },
        { step: 2, image: img("write-soon"), top: "Start", line: "[key:Hi] [who:Sam],", line2: "[key:Dear] [who:Grandma],", vi: "Lời chào mở đầu thư." },
        { step: 2, image: img("write-soon"), ask: { q: "[plain:Start or end?] “[key:How are you]?”", a: "[key:Start]" }, vi: "Câu này ở đầu hay cuối thư?", aVi: "Đầu thư." },
        { step: 3, image: img("harry"), top: "End", line: "[key:Write soon].", line2: "[key:Love], [who:Harry]", vi: "Lời chào cuối thư và tên." },
        { step: 3, image: img("write-soon"), ask: { q: "[plain:Start or end?] “[key:Bye for now].”", a: "[key:End]" }, vi: "Câu này ở đầu hay cuối thư?", aVi: "Cuối thư." },
      ] },
    },
  ];

  /* slides for the “Useful language” talk lesson 1 */
  lessons[0].grammar.slides = [
    { step: 1, image: img("story-1"), top: "Excited!", build: [["[who:I]", "mình"], ["[be:can’t]", "không thể"], ["[key:wait]!", "chờ"]], vi: "Mình nóng lòng quá!" },
    { step: 1, image: img("story-6"), ask: { q: "[who:We|be:’re] [key:going to] [plain:go on vacation]!", a: "[who:I] [be:can’t] [key:wait]!" }, vi: "Chúng ta sắp đi nghỉ!", aVi: "Mình nóng lòng quá!" },
    { step: 2, image: img("story-2"), top: "Very big", build: [["[who:Your suitcase]", "va li của bạn"], ["[be:is]", "thì"], ["[key:very big]!", "rất to"]], vi: "Va li của bạn to quá!" },
    { step: 2, image: img("story-3"), ask: { q: "[ask:Is] [who:your suitcase] [key:heavy]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Va li của bạn nặng không?", aVi: "Có, nặng." },
  ];

  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["1", 6], ["1", 7], ["3", 0], ["3", 1], ["4", 0], ["4", 3]];
  const L = (id) => lessons.find((x) => x.id === id);

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "sunscreen", options: ["sunscreen", "shampoo", "soap"], image: "assets/img/sunscreen.webp", hint: "You put it on in the sun." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "towel", options: ["towel", "swimsuit", "suitcase"], image: "assets/img/towel.webp", hint: "You dry yourself with it." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "hairbrush", options: ["hairbrush", "toothbrush", "toothpaste"], image: "assets/img/hairbrush.webp", hint: "It’s for your hair." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "You brush your teeth with a toothbrush and ___.", answer: "toothpaste", options: ["toothpaste", "shampoo", "sunscreen"], hint: "It goes on the toothbrush." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "You wash your hair with ___.", answer: "shampoo", options: ["shampoo", "toothpaste", "a towel"], image: "assets/img/shampoo.webp", hint: "Hair!" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Who is going to skateboard every day?", passage: "Amy: Your suitcase is very big, Leo! Leo: I’m going to skateboard every day.", answer: "Leo", options: ["Leo", "Max", "Dad"], hint: "Look at picture 2." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What is Max going to do on vacation?", passage: "Dad: Max, your suitcase is so heavy! Max: I’m going to read books on vacation.", answer: "read books", options: ["read books", "skateboard", "play football"], hint: "Read what Max says." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: There are clothes in Max’s suitcase.", passage: "Mom: Are there any clothes in here? Max: No, there aren’t.", answer: "False", hint: "Read what Max says." },
    { id: "l1-09", lesson: "1", mode: "blank", prompt: "Wash your hands with water and s___. (It’s for washing.)", answer: "soap", accept: ["soap"], image: "assets/img/soap.webp", hint: "s _ _ p" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What do you put your clothes in?", answer: "a suitcase", options: ["a suitcase", "a towel", "a hairbrush"], image: "assets/img/suitcase.webp", hint: "You carry it." },
    { id: "l1-11", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I can’t wait!", words: ["I", "can’t", "wait!"], hint: "Start with I." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "Why is Max’s suitcase heavy?", passage: "Dad: Max, your suitcase is so heavy! Max: I’m going to read books on vacation. Mom: Are there any clothes in here? Max: No, there aren’t.", answer: "It is full of books.", options: ["It is full of books.", "It is full of clothes.", "It is full of towels."], hint: "What is he going to read?" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I ___ going to skateboard every day.", answer: "am", options: ["am", "is", "are"], image: "assets/img/skateboard.webp", hint: "I goes with am." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "He ___ going to play basketball tomorrow.", answer: "is", options: ["is", "am", "are"], image: "assets/img/play-basketball.webp", hint: "He, one person." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "We ___ going to have a great vacation.", answer: "are", options: ["are", "is", "am"], image: "assets/img/great-vacation.webp", hint: "We, more than one." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "___ you going to swim in the ocean?", answer: "Are", options: ["Are", "Is", "Am"], image: "assets/img/swim-ocean.webp", hint: "With you." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Is she going to visit her cousins? Yes, ___.", answer: "she is", options: ["she is", "she does", "she are"], image: "assets/img/visit-cousins.webp", hint: "Answer with is." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Are they going to swim in the ocean? No, ___.", answer: "they aren’t", options: ["they aren’t", "they isn’t", "they don’t"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "She’s going to ___ a book.", answer: "read", options: ["read", "reads", "reading"], image: "assets/img/read-book.webp", hint: "After going to: no s, no ing." },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Are you going to swim?", answer: "Yes, I am.", options: ["Yes, I am.", "Yes, I are.", "Yes, I do."], hint: "I → am", image: "assets/img/swim-ocean.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one talks about a plan?", answer: "We’re going to play tennis.", options: ["We’re going to play tennis.", "We played tennis.", "We like tennis."], hint: "going to" },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "Is he going to skateboard? No, he ___.", answer: "isn’t", accept: ["isn't", "isn’t", "is not"], hint: "is + not" },
    { id: "l2-11", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Are you going to swim in the ocean?", words: ["Are", "you", "going", "to", "swim", "in", "the", "ocean?"], hint: "Start with Are." },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "He’s going to play basketball tomorrow.", words: ["He’s", "going", "to", "play", "basketball", "tomorrow."], hint: "Start with He’s." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s she going to take? She’s going to take a ___.", answer: "camera", options: ["camera", "sunscreen", "soap"], image: "assets/img/camera.webp", hint: "It takes photos." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "He’s going to take ___ shampoo.", answer: "some", options: ["some", "a", "an"], image: "assets/img/shampoo.webp", hint: "Shampoo is a liquid." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "She’s going to take ___ towel.", answer: "a", options: ["a", "some", "any"], image: "assets/img/towel.webp", hint: "One towel." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Alex isn’t going to take ___ sunscreen.", answer: "any", options: ["any", "some", "a"], image: "assets/img/sunscreen.webp", hint: "A “not” sentence." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Whose suitcase is it?", passage: "Emma is going to take a camera, some sunscreen and some toothpaste. Katie is going to take a swimsuit, a towel and a hairbrush.", answer: "Emma’s", options: ["Emma’s", "Katie’s", "Tom’s"], image: "assets/img/bag-emma.webp", hint: "Look for the camera." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What’s Tom going to take?", passage: "Tom is going to take some soap, a toothbrush and some shampoo.", answer: "some soap", options: ["some soap", "a swimsuit", "a camera"], image: "assets/img/bag-tom.webp" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: Katie is going to take a swimsuit.", passage: "Katie is going to take a swimsuit, a towel and a hairbrush.", answer: "True", image: "assets/img/bag-katie.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "What’s he going to do on the water with a sail?", answer: "windsurf", options: ["windsurf", "skateboard", "cook"], image: "assets/img/windsurf.webp", hint: "wind + surf" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "I’m going to p___ my suitcase.", answer: "pack", accept: ["pack"], image: "assets/img/pack.webp", hint: "Put things inside." },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What’s he going to take?", words: ["What’s", "he", "going", "to", "take?"], hint: "Start with What’s." },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I’m going to pack my suitcase.", words: ["I’m", "going", "to", "pack", "my", "suitcase."], hint: "Start with I’m." },
    { id: "l3-12", lesson: "3", mode: "mc", prompt: "We’re going to have a great ___!", answer: "time", options: ["time", "towel", "soap"], image: "assets/img/great-time.webp", hint: "Lots of fun." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has the oo sound of book?", answer: "cook", options: ["cook", "moon", "boot"], hint: "Short oo, not long oo." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "wool", options: ["wool", "wood", "hood"], image: "assets/img/wool.webp", hint: "It comes from sheep." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "wood", options: ["wood", "wool", "book"], image: "assets/img/wood.webp", hint: "It comes from trees." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "hood", options: ["hood", "cook", "wood"], image: "assets/img/hood.webp", hint: "It goes on your head." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word rhymes with wood?", answer: "good", options: ["good", "wool", "cook"], hint: "Same ending sound." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word rhymes with book?", answer: "cook", options: ["cook", "wool", "hood"], hint: "-ook" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which two words rhyme?", answer: "book and cook", options: ["book and cook", "book and wool", "wood and moon"] },
    { id: "l4-08", lesson: "4", mode: "blank", prompt: "c___k (someone who makes food)", answer: "cook", accept: ["cook", "oo"], image: "assets/img/cook.webp", hint: "c + oo + k" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "b___k (you read it)", answer: "book", accept: ["book", "oo"], image: "assets/img/book.webp", hint: "b + oo + k" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Put on your ___.", answer: "hood", options: ["hood", "wood", "book"], image: "assets/img/hood.webp", hint: "The chant, line 1." },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "How does the wool feel?", passage: "Put on your hood. The wool feels good.", answer: "good", options: ["good", "bad", "cold"], image: "assets/img/wool.webp", hint: "Read the second line." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Where is Bruno on vacation?", passage: "Hi Dan, how are you? I’m having a fantastic time in Barcelona!", answer: "Barcelona", options: ["Barcelona", "London", "Hanoi"], hint: "The first line of the email." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "When is Bruno going to visit an aquarium?", passage: "This afternoon we’re going to visit an aquarium. I’m going to see sharks and other sea creatures.", answer: "this afternoon", options: ["this afternoon", "tomorrow", "next week"], hint: "Paragraph 2." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "When is Bruno going to eat seafood?", passage: "This afternoon we’re going to visit an aquarium. I’m going to see sharks and other sea creatures. Later we’re going to eat seafood at a restaurant. Tonight Dad is going to take photos of the city. Tomorrow we’re going to visit a castle and swim in the ocean.", answer: "later", options: ["later", "tomorrow", "next week"], hint: "Paragraph 3." },
    { id: "l5-04", lesson: "5", mode: "tf", prompt: "True or False: Bruno is having a great time.", passage: "Hi Dan, how are you? I’m having a fantastic time in Barcelona!", answer: "True", hint: "fantastic = very good" },
    { id: "l5-05", lesson: "5", mode: "tf", prompt: "True or False: Tomorrow they are going to visit a castle.", passage: "Tomorrow we’re going to visit a castle and swim in the ocean.", answer: "True", hint: "Tomorrow…" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What is Dad going to do tonight?", passage: "Later we’re going to eat seafood at a restaurant. Tonight Dad is going to take photos of the city. Tomorrow we’re going to visit a castle and swim in the ocean. Soon we’re going to go to an amusement park. I’m going to go on all the rides!", answer: "take photos of the city", options: ["take photos of the city", "go on the rides", "visit a castle"], hint: "Find the word Tonight." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "Where can you see sharks?", answer: "at the aquarium", options: ["at the aquarium", "at the restaurant", "at the castle"], image: "assets/img/aquarium.webp", hint: "Sea creatures live there." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Who is the email from?", passage: "Hi Dan, how are you? I’m having a fantastic time in Barcelona! Next week I’m going to be home. Write soon! Bruno", answer: "Bruno", options: ["Bruno", "Dan", "Dad"], hint: "Read the last word." },
    { id: "l5-09", lesson: "5", mode: "blank", prompt: "The day after today is ___.", answer: "tomorrow", accept: ["tomorrow"], image: "assets/img/tomorrow.webp", hint: "t _ m _ rr _ w" },
    { id: "l5-10", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "We’re going to visit a castle tomorrow.", words: ["We’re", "going", "to", "visit", "a", "castle", "tomorrow."], hint: "Start with We’re." },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "Next week Bruno is going to be ___.", passage: "Soon we’re going to go to an amusement park. I’m going to go on all the rides! Next week I’m going to be home. Write soon! Bruno", answer: "home", options: ["home", "at the park", "in a castle"], hint: "The last paragraph." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s Harry going to do on Monday?", passage: "What are you going to do next week, Harry? — On Monday I’m going to visit the zoo.", answer: "visit the zoo", options: ["visit the zoo", "watch TV", "help his dad"], hint: "Find Monday." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s Harry going to do on Tuesday?", passage: "On Monday I’m going to visit the zoo. — Great! And on Tuesday? — I’m going to ride my bike.", answer: "ride his bike", options: ["ride his bike", "play football", "visit the zoo"], hint: "Find Tuesday." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s Harry going to do on Wednesday?", passage: "I’m going to ride my bike on Tuesday. — What about Wednesday? — I’m going to help my dad.", answer: "help his dad", options: ["help his dad", "watch TV", "ride his bike"], hint: "Find Wednesday." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s Harry going to do on Thursday?", passage: "On Wednesday I’m going to help my dad. On Thursday I’m going to watch TV.", answer: "watch TV", options: ["watch TV", "help his dad", "play football"], hint: "Find Thursday." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What’s Harry going to do on Friday?", passage: "On Thursday I’m going to watch TV. — And on Friday? — I’m going to play football!", answer: "play football", options: ["play football", "watch TV", "visit the zoo"], hint: "Find Friday." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Which one starts a message?", answer: "Dear Grandma,", options: ["Dear Grandma,", "Write soon.", "Bye for now."], hint: "At the top." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Which one ends a message?", answer: "See you soon.", options: ["See you soon.", "How are you?", "Hi Sam,"], image: "assets/img/write-soon.webp", hint: "At the bottom." },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Where does “Take care.” go in an email?", answer: "at the end", options: ["at the end", "at the start"], image: "assets/img/write-soon.webp" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "I’m going to visit the zoo ___ Monday.", answer: "on", options: ["on", "in", "at"], image: "assets/img/visit-zoo.webp" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "___ Friday I’m going to play football.", answer: "On", accept: ["On", "on"], hint: "The word before a day." },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What are you going to do next week?", words: ["What", "are", "you", "going", "to", "do", "next", "week?"], hint: "Start with What." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one do you use to dry yourself?", answer: "a towel", options: ["a towel", "a toothbrush", "a camera"], image: "assets/img/towel.webp", hint: "Lesson 1." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "What ___ you going to do tonight?", answer: "are", options: ["are", "is", "am"], image: "assets/img/tonight.webp", hint: "With you." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "She’s going to take ___ camera.", answer: "a", options: ["a", "some", "any"], image: "assets/img/camera.webp", hint: "One camera." },
    { id: "mx-04", lesson: "mix", mode: "tf", prompt: "True or False: Bruno is on vacation in Barcelona.", passage: "Hi Dan, how are you? I’m having a fantastic time in Barcelona!", answer: "True", hint: "Read the last sentence." },
    { id: "mx-05", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "We’re going to have a great vacation.", words: ["We’re", "going", "to", "have", "a", "great", "vacation."], image: "assets/img/great-vacation.webp", hint: "Start with We’re." },
    { id: "mx-06", lesson: "mix", mode: "mc", prompt: "Which word has the short oo sound?", answer: "wood", options: ["wood", "tooth", "spoon"] },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit15-sticker-suitcase", title: "Sticker Suitcase", titleWords: ["Sticker", "Suitcase"], course: "Family and Friends 3 · Unit 15", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "a leather suitcase covered in travel stickers: the child packs for the family vacation, one suitcase compartment per lesson, and every thing packed starts a going to sentence",
      navigation: "a luggage strap fixed to the bottom of the screen with one round travel sticker per lesson, then the big suitcase, the check-in desk and the games",
      signature: "die-cut picture stickers that get a stamp once heard; grammar written as a ring-bound packing list; in the big review every right answer slaps a new travel sticker onto the closed suitcase until it is covered",
      fonts: ["Alfa Slab One", "Lexend Deca", "Pangolin"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["die-cut travel stickers", "packing list notepad", "holiday postcards", "leather suitcase"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A family’s open leather suitcase covered in travel stickers on a sunny bedroom floor, with four children packing for the beach",
      line: "Pack your suitcase and tell us your vacation plans.", lineVi: "Xếp va li và kể kế hoạch kỳ nghỉ của em.", start: "Start packing", focus: "50% 45%" },
    guide: { name: "Holly", image: img("guide"), alt: "Holly with a small yellow suitcase",
      hello: "I can’t wait! Are you going to help me pack my suitcase?", helloVi: "Mình nóng lòng quá! Bạn giúp mình xếp va li nhé?" },
    lessons,
    final: {
      intro: "The suitcase has no stickers yet. Answer a question to stick one on, until it is covered.",
      introVi: "Va li chưa có nhãn dán nào. Trả lời đúng để dán từng cái, cho đến khi kín va li.",
      summary: [
        { lesson: "Vacation things", lessonVi: "Đồ đi nghỉ", cue: "Is your suitcase heavy?", cueVi: "Va li của bạn nặng không?", reply: "Yes! I can’t wait!", replyVi: "Có! Mình nóng lòng quá!", key: "I can’t wait!", keyVi: "Mình nóng lòng quá!" },
        { lesson: "Vacation plans", lessonVi: "Kế hoạch kỳ nghỉ", cue: "Are you going to swim in the ocean?", cueVi: "Bạn có định bơi ở biển không?", reply: "Yes, I am.", replyVi: "Có.", key: "am / is / are + going to + verb", keyVi: "am / is / are + going to + động từ" },
        { lesson: "Pack your bag", lessonVi: "Xếp hành lý", cue: "What’s she going to take?", cueVi: "Bạn ấy sẽ mang gì?", reply: "She’s going to take a camera.", replyVi: "Bạn ấy sẽ mang máy ảnh.", key: "a + thing · some + shampoo", keyVi: "a + đồ vật · some + dầu gội" },
        { lesson: "The oo sound", lessonVi: "Âm oo ngắn", cue: "What rhymes with book?", cueVi: "Từ nào cùng vần với book?", reply: "Cook!", replyVi: "Cook!", key: "book · wool · wood · hood · cook", keyVi: "oo đọc ngắn" },
        { lesson: "An email from Barcelona", lessonVi: "Thư từ Barcelona", cue: "When is he going to eat seafood?", cueVi: "Khi nào bạn ấy ăn hải sản?", reply: "He’s going to eat seafood later.", replyVi: "Lát nữa.", key: "tonight · tomorrow · next week", keyVi: "tối nay · ngày mai · tuần sau" },
        { lesson: "Harry’s week", lessonVi: "Một tuần của Harry", cue: "What are you going to do on Monday?", cueVi: "Thứ Hai bạn làm gì?", reply: "I’m going to visit the zoo.", replyVi: "Mình sẽ đi sở thú.", key: "Hi / Dear … Write soon.", keyVi: "Mở đầu và kết thúc thư" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("suitcase-closed"),
    },
    collect: {
      lock: "suitcase",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} stickers on the suitcase", boardVi: "Đã dán {n}/{total} nhãn",
      got: "New sticker: {word}!", gotVi: "Nhãn mới: {vi}!",
      all: "The suitcase is covered. Have a great vacation!", allVi: "Va li kín nhãn rồi. Chúc kỳ nghỉ vui vẻ!",
      some: "Keep going: there is room for more stickers.", someVi: "Tiếp nào: va li còn chỗ dán.",
      again: "Peel them off and start again", againVi: "Gỡ ra và dán lại",
      how: "Answer the question. A right answer sticks a new sticker on the suitcase.",
      finish: "Ready to go!", cheerAll: "Sticker star!", cheerSome: "Good collecting!",
    },
    questions: QUESTIONS,
  };
})();
