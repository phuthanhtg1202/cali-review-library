/* Chippy’s Closet, Family and Friends 1 (Cali Book 1) Unit 7 “Are these his pants?” (Student Book pages 56–61).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/closet.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 7): dress, socks, T-shirt, pants, shorts; his and her,
   Are these …? Yes, they are. / No, they aren’t.; the song “Every day!” with shoes, coat, hat, sweater, tracksuit; the alphabet
   (letter names and order); a reading about Max and his mom shopping for clothes and his favorite color; clothes and their
   colors, ’s as a short form of is, “My favorite clothes”.
   The Student Book pages were not available as text, so the story, the reading, the listening lines, the writing model and
   the letter chant are our own short texts built from those words. The song is named by its title only: its lyrics are in
   the book and are not copied or made up here. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras
     (zoom: [x %, y %, scale] aims the presentation's close-up at the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  const colors = { deep: "#3f2d12", accent1: "#ffcf4a", accent2: "#9a2f6e", accent3: "#cdb6ea", accent4: "#17797e", paper: "#f6efe0", ink: "#2a2014", sky: "#1d979c" };

  const story = {
    title: "Chippy’s closet", titleVi: "Tủ quần áo của Chippy", right: ["Chippy"],
    panels: [
      { image: img("story-1"), alt: "Mom opens the big closet: clothes everywhere, and a little chipmunk pops out of a sock", lines: [
        ["Mom", "Let’s sort the clothes!", "Cùng xếp quần áo nào!"],
        ["Chippy", "Hello! I’m Chippy. I can help!", "Xin chào! Mình là Chippy. Mình giúp được!"]] },
      { image: img("story-2"), alt: "Chippy holds up a dress and a T-shirt in front of Rosy", lines: [
        ["Chippy", "Is this your dress, Rosy?", "Đây có phải váy của bạn không, Rosy?"],
        ["Rosy", "Yes, it is. And this is my T-shirt.", "Phải. Và đây là áo phông của mình."]] },
      { image: img("story-3"), alt: "Chippy holds up small shorts; Mom points at Billy", lines: [
        ["Chippy", "Are these Billy’s shorts?", "Đây có phải quần soóc của Billy không?"],
        ["Mom", "Yes, they are. They’re his shorts.", "Phải. Đó là quần soóc của em ấy."]] },
      { image: img("story-4"), alt: "Chippy holds up long pants in front of Tim; Dad laughs", lines: [
        ["Chippy", "Are these Tim’s pants?", "Đây có phải quần dài của Tim không?"],
        ["Tim", "No, they aren’t. They’re Dad’s pants!", "Không phải. Đó là quần dài của bố!"]] },
      { image: img("story-5"), alt: "Chippy stands in a pair of big red socks; Billy laughs", lines: [
        ["Billy", "Look! Red socks!", "Nhìn kìa! Đôi tất đỏ!"],
        ["Chippy", "Ha ha! They’re my socks now!", "Ha ha! Giờ là tất của mình rồi!"]] },
    ],
  };

  /* the his-or-her baskets (Lesson 2): clothes, Vietnamese, picture, whose (0 = his, Tim's; 1 = her, Rosy's) */
  const CLOTHES = [["pants", "quần dài", "his-pants", 0], ["socks", "đôi tất", "her-socks", 1], ["shorts", "quần soóc", "his-shorts", 0], ["shoes", "đôi giày", "her-shoes", 1]];
  const WHOSE = [["his", "của cậu ấy", "Tim"], ["her", "của cô ấy", "Rosy"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 56) ---------- */
    {
      id: "1", title: "Chippy’s closet", titleVi: "Tủ quần áo của Chippy", sub: "A chipmunk helps the family sort the clothes.", subVi: "Chú sóc chuột giúp cả nhà xếp quần áo.",
      stop: img("story-1"), page: 56, cols: 3,
      words: [
        w("dress", "cái váy", "dress", "This is my dress.", "Đây là váy của mình.", { tag: "coral", zoom: [50, 38, 2.2] }),
        w("socks", "đôi tất", "socks", "These are my socks.", "Đây là đôi tất của mình.", { tag: "red", zoom: [44, 60, 2.4] }),
        w("T-shirt", "áo phông", "t-shirt", "This is my T-shirt.", "Đây là áo phông của mình.", { tag: "yellow", say: "T-shirt", zoom: [50, 30, 2.3] }),
        w("pants", "quần dài", "pants", "Are these Tim’s pants?", "Đây có phải quần dài của Tim không?", { tag: "blue", zoom: [50, 70, 2.2] }),
        w("shorts", "quần soóc", "shorts", "They’re his shorts.", "Đó là quần soóc của em ấy.", { tag: "green", zoom: [56, 42, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · One · Một cái", title: "Is this your dress?", titleVi: "Đây có phải váy của bạn không?", formula: "Is this + your + clothes? → Yes, it is.",
          arrows: [["This is your dress.", "Is this your dress?", "Muốn hỏi: đưa Is lên đầu câu."], ["Is this your dress?", "Yes, it is.", "Một cái → trả lời bằng it is."]],
          en: "Ask about one thing with Is this …?", vi: "Hỏi về một món đồ bằng Is this …?", image: img("story-2"),
          examples: [["Is this your dress, Rosy?", "Đây có phải váy của bạn không, Rosy?"], ["Yes, it is.", "Phải."]] },
        { step: "Step 2 · Many · Nhiều cái", title: "Are these Billy’s shorts?", titleVi: "Đây có phải quần soóc của Billy không?", formula: "Are these + name’s + clothes? → Yes, they are.",
          arrows: [["Billy", "Billy’s shorts", "Của ai: thêm ’s sau tên."], ["Is this", "Are these", "Quần soóc, tất: đi theo đôi → dùng Are these."], ["Are these …?", "Yes, they are.", "Nhiều cái → trả lời bằng they are."]],
          en: "Pants, shorts and socks go with Are these …?", vi: "Quần dài, quần soóc, tất đi với Are these …?", image: img("story-3"),
          examples: [["Are these Billy’s shorts?", "Đây có phải quần soóc của Billy không?"], ["Yes, they are. They’re his shorts.", "Phải. Đó là quần soóc của em ấy."]] },
        { step: "Step 3 · No · Không phải", title: "No, they aren’t.", titleVi: "Không phải.", formula: "No, + they aren’t. → They’re + name’s + clothes.",
          arrows: [["are not", "aren’t", "aren’t là viết tắt của are not."], ["No, they aren’t.", "They’re Dad’s pants!", "Nói thêm đó là của ai."]],
          en: "Say No, they aren’t. Then say whose they are.", vi: "Nói No, they aren’t. Rồi nói chúng là của ai.", image: img("story-4"),
          examples: [["Are these Tim’s pants?", "Đây có phải quần dài của Tim không?"], ["No, they aren’t. They’re Dad’s pants!", "Không phải. Đó là quần dài của bố!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "One dress", build: [["[be:Is]", "có phải"], ["[who:this]", "cái này"], ["[key:your]", "của bạn"], ["[plain:dress]?", "cái váy"]], vi: "Đây có phải váy của bạn không?" },
        { step: 1, image: img("dress"), top: "Yes!", line: "[plain:Yes,] [who:it] [be:is].", vi: "Phải." },
        { step: 2, image: img("story-3"), top: "Whose?", build: [["[be:Are]", "có phải"], ["[who:these]", "những cái này"], ["[key:Billy’s]", "của Billy"], ["[plain:shorts]?", "quần soóc"]], vi: "Đây có phải quần soóc của Billy không?" },
        { step: 2, pair: ["Billy’s shorts", "the shorts of Billy"], vi: "Billy’s = của Billy.", say: "Billy’s shorts." },
        { step: 2, image: img("shorts"), top: "Yes!", line: "[plain:Yes,] [who:they] [be:are].", line2: "[who:They’re] [key:his] [plain:shorts].", vi: "Phải. Đó là quần soóc của em ấy." },
        { step: 3, image: img("story-4"), top: "No!", build: [["[plain:No,]", "không"], ["[who:they]", "chúng"], ["[be:aren’t].", "không phải"]], vi: "Không phải." },
        { step: 3, pair: ["aren’t", "are not"], vi: "aren’t là cách viết ngắn của are not.", say: "aren’t. are not." },
        { step: 3, image: img("pants"), ask: { q: "[be:Are] [who:these] [key:Tim’s] [plain:pants]?", a: "[plain:No,] [who:they] [be:aren’t]. [who:They’re] [key:Dad’s] [plain:pants]." }, vi: "Đây có phải quần dài của Tim không?", aVi: "Không phải. Đó là quần dài của bố." },
      ] },
      story,
      oops: { wrong: "Are these Tim pants?", right: "Are these Tim’s pants?", tip: "Whose? Add ’s to the name: Tim’s.", tipVi: "Của ai? Thêm ’s sau tên: Tim’s." },
    },

    /* ---------- Lesson 2 · Grammar (page 57) ---------- */
    {
      id: "2", title: "His or her?", titleVi: "Của cậu ấy hay cô ấy?", sub: "Ask about clothes: Are these his pants? Are these her socks?", subVi: "Hỏi về quần áo: Đây có phải quần của cậu ấy? Tất của cô ấy?",
      stop: img("yes-they-are"), page: 57, cols: 3,
      words: [
        w("his pants", "quần dài của cậu ấy", "his-pants", "These are his pants.", "Đây là quần dài của cậu ấy.", { tag: "blue" }),
        w("her socks", "đôi tất của cô ấy", "her-socks", "These are her socks.", "Đây là đôi tất của cô ấy.", { tag: "red" }),
        w("his shorts", "quần soóc của cậu ấy", "his-shorts", "Are these his shorts?", "Đây có phải quần soóc của cậu ấy không?", { tag: "green" }),
        w("her shoes", "đôi giày của cô ấy", "her-shoes", "Are these her shoes?", "Đây có phải giày của cô ấy không?", { tag: "coral" }),
        w("Yes, they are.", "Phải.", "yes-they-are", "Are these his pants? Yes, they are.", "Đây có phải quần của cậu ấy không? Phải.", { tag: "green", say: "Yes, they are." }),
        w("No, they aren’t.", "Không phải.", "no-they-arent", "Are these her socks? No, they aren’t.", "Đây có phải tất của cô ấy không? Không phải.", { tag: "red", say: "No, they aren’t." }),
      ],
      grammar: { title: "Are these his … ? / Are these her … ?", titleVi: "Đây có phải … của cậu ấy / cô ấy không?", steps: [
        { step: "Step 1 · his / her · Của ai", title: "his pants, her socks", titleVi: "quần của cậu ấy, tất của cô ấy", formula: "a boy → his + clothes\na girl → her + clothes",
          arrows: [["Tim’s pants", "his pants", "Bạn nam (Tim, bố, Billy) → dùng his."], ["Rosy’s socks", "her socks", "Bạn nữ (Rosy, mẹ, bà) → dùng her."]],
          en: "A boy: his. A girl: her.", vi: "Con trai: his. Con gái: her.", images: [img("his-pants"), img("her-socks")],
          examples: [["These are his pants.", "Đây là quần dài của cậu ấy."], ["These are her socks.", "Đây là đôi tất của cô ấy."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Are these his pants?", titleVi: "Đây có phải quần dài của cậu ấy không?", formula: "Are + these + his / her + clothes?",
          arrows: [["These are his pants.", "Are these his pants?", "Muốn hỏi: đưa Are lên đầu câu."], ["clothes", "her shoes", "Chọn his hoặc her, rồi món đồ."], ["Is these his pants?", "Are these his pants?", "these đi với Are, không đi với Is."]], fix: [2],
          en: "Put Are first to ask.", vi: "Đặt Are lên đầu câu để hỏi.", image: img("his-pants"),
          examples: [["Are these his pants?", "Đây có phải quần dài của cậu ấy không?"], ["Are these her shoes?", "Đây có phải giày của cô ấy không?"]] },
        { step: "Step 3 · Yes · Phải", title: "Yes, they are.", titleVi: "Phải.", formula: "Are these …? → Yes, + they + are.",
          arrows: [["these", "they", "Trả lời: these đổi thành they."], ["Yes, they’re.", "Yes, they are.", "Trả lời Yes thì không viết tắt they’re."]], fix: [1],
          en: "Answer yes with they are.", vi: "Trả lời có bằng they are.", image: img("yes-they-are"),
          examples: [["Are these his shorts? Yes, they are.", "Đây có phải quần soóc của cậu ấy không? Phải."]] },
        { step: "Step 4 · No · Không phải", title: "No, they aren’t.", titleVi: "Không phải.", formula: "Are these …? → No, + they + aren’t.",
          arrows: [["are not", "aren’t", "aren’t là viết tắt của are not."], ["No, they aren’t.", "They’re her socks.", "Nói thêm: chúng là của ai."]],
          en: "Answer no with they aren’t.", vi: "Trả lời không bằng they aren’t.", image: img("no-they-arent"),
          examples: [["Are these his socks? No, they aren’t. They’re her socks.", "Đây có phải tất của cậu ấy không? Không phải. Đó là tất của cô ấy."]] },
      ], slides: [
        { step: 1, images: [img("his-pants"), img("her-socks")], top: "his / her", line: "[key:his] [plain:pants]", line2: "[key:her] [plain:socks]", vi: "Con trai: his. Con gái: her." },
        { step: 1, image: img("his-pants"), top: "A boy", build: [["[who:These]", "những cái này"], ["[be:are]", "là"], ["[key:his]", "của cậu ấy"], ["[plain:pants].", "quần dài"]], vi: "Đây là quần dài của cậu ấy." },
        { step: 1, bad: "These are she socks.", line: "[who:These] [be:are] [key:her] [plain:socks].", vi: "Của cô ấy: dùng her, không dùng she." },
        { step: 2, image: img("his-pants"), top: "Ask", build: [["[be:Are]", "có phải"], ["[who:these]", "những cái này"], ["[key:his]", "của cậu ấy"], ["[plain:pants]?", "quần dài"]], vi: "Đây có phải quần dài của cậu ấy không?" },
        { step: 2, bad: "Is these her shoes?", line: "[be:Are] [who:these] [key:her] [plain:shoes]?", vi: "these đi với Are." },
        { step: 3, image: img("yes-they-are"), top: "Yes!", build: [["[plain:Yes,]", "phải"], ["[who:they]", "chúng"], ["[be:are].", "là"]], vi: "Phải." },
        { step: 3, pair: ["these", "they"], mark: "→", vi: "Hỏi bằng these, trả lời bằng they.", say: "these. they." },
        { step: 4, image: img("no-they-arent"), top: "No!", build: [["[plain:No,]", "không"], ["[who:they]", "chúng"], ["[be:aren’t].", "không phải"]], vi: "Không phải." },
        { step: 4, pair: ["aren’t", "are not"], vi: "aren’t là cách viết ngắn của are not.", say: "aren’t. are not." },
        { step: 2, image: img("her-shoes"), ask: { q: "[be:Are] [who:these] [key:her] [plain:shoes]?", a: "[plain:Yes,] [who:they] [be:are]." }, vi: "Đây có phải giày của cô ấy không?", aVi: "Phải." },
        { step: 4, image: img("her-socks"), ask: { q: "[be:Are] [who:these] [key:his] [plain:socks]?", a: "[plain:No,] [who:they] [be:aren’t]. [who:They’re] [key:her] [plain:socks]." }, vi: "Đây có phải tất của cậu ấy không?", aVi: "Không phải. Đó là tất của cô ấy." },
      ] },
      builder: {
        how: "Pick the clothes and his or her, then tap the lines to hear them. Put them in the right basket.", howVi: "Chọn món đồ và his hoặc her, rồi chạm vào câu để nghe. Bỏ vào đúng giỏ nhé.",
        pickers: [
          { label: "Pick the clothes", labelVi: "Chọn món đồ", options: CLOTHES.map(([label, , pic]) => ({ label, image: img(pic) })) },
          { label: "Ask: his or her?", labelVi: "Hỏi: his hay her?", options: WHOSE.map(([label, , who]) => ({ label, image: img(who.toLowerCase()) })) },
        ],
        rows: CLOTHES.flatMap(([item, iv, pic, owner], i) => WHOSE.map(([pr, pv], j) => ({
          pick: [i, j], image: img(pic), tag: owner === j ? "yes" : "no",
          q: `[be:Are] [who:these] [key:${pr}] [plain:${item}]?`, qVi: `Đây có phải ${iv} ${pv} không?`,
          a: owner === j ? "[plain:Yes,] [who:they] [be:are]." : `[plain:No,] [who:they] [be:aren’t]. [who:They’re] [key:${WHOSE[owner][0]}] [plain:${item}].`,
          aVi: owner === j ? "Phải." : `Không phải. Đó là ${iv} ${WHOSE[owner][1]}.`,
        }))),
        legend: [["be", "Are / are / aren’t"], ["who", "these / they"], ["key", "his / her"], ["plain", "the clothes"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
        owners: WHOSE.map(([pr, pv, who]) => ({ pr, pv, who, image: img(who.toLowerCase()) })), owner: CLOTHES.map((c) => c[3]),
      },
      oops: { wrong: "Are these he shorts?", right: "Are these his shorts?", tip: "Whose? his for a boy, her for a girl.", tipVi: "Của ai? Con trai dùng his, con gái dùng her." },
    },

    /* ---------- Lesson 3 · Song and words (page 58) ---------- */
    {
      id: "3", title: "Every day!", titleVi: "Ngày nào cũng thế!", sub: "Five more clothes, and the song to sing.", subVi: "Thêm năm món đồ, và bài hát để hát.",
      stop: img("song"), page: 58, cols: 3,
      words: [
        w("shoes", "đôi giày", "shoes", "Are these her shoes?", "Đây có phải giày của cô ấy không?", { tag: "coral", zoom: [46, 60, 2.3] }),
        w("coat", "áo khoác", "coat", "Is this his coat?", "Đây có phải áo khoác của cậu ấy không?", { tag: "red", zoom: [50, 30, 2.2] }),
        w("hat", "cái mũ", "hat", "Is this her hat?", "Đây có phải mũ của cô ấy không?", { tag: "yellow", zoom: [52, 46, 2.5] }),
        w("sweater", "áo len", "sweater", "Is this his sweater?", "Đây có phải áo len của cậu ấy không?", { tag: "green", zoom: [36, 40, 2.4] }),
        w("tracksuit", "bộ đồ thể thao", "tracksuit", "Is this her tracksuit?", "Đây có phải bộ đồ thể thao của cô ấy không?", { tag: "blue", zoom: [50, 28, 2.2] }),
      ],
      song: {
        title: "Every day!", titleVi: "Ngày nào cũng thế!", page: 58, image: img("song"),
        listenFor: ["shoes", "coat", "hat", "sweater", "tracksuit"],
        note: "Play the song from the book (Student Book page 58). Its words are in the book; this page only lists the clothes to listen for.",
        noteVi: "Mở bài hát trong sách (trang 58). Lời bài hát có trong sách; trang này chỉ ghi các món đồ để nghe.",
      },
      grammar: { title: "Is this …? / Are these …?", titleVi: "Đây có phải … không? (một cái / nhiều cái)", steps: [
        { step: "Step 1 · One · Một cái", title: "Is this his coat?", titleVi: "Đây có phải áo khoác của cậu ấy không?", formula: "Is + this + his / her + clothes? → Yes, it is. / No, it isn’t.",
          arrows: [["coat, hat, sweater", "Is this …?", "Một món đồ → dùng Is this."], ["Is this his coat?", "Yes, it is.", "Một cái → trả lời bằng it."], ["is not", "isn’t", "isn’t là viết tắt của is not."]],
          en: "One thing: Is this …? It is.", vi: "Một món: Is this …? Trả lời it is.", images: [img("coat"), img("hat")],
          examples: [["Is this his coat? Yes, it is.", "Đây có phải áo khoác của cậu ấy không? Phải."], ["Is this her hat? No, it isn’t.", "Đây có phải mũ của cô ấy không? Không phải."]] },
        { step: "Step 2 · A pair · Một đôi", title: "Are these her shoes?", titleVi: "Đây có phải giày của cô ấy không?", formula: "Are + these + his / her + shoes? → Yes, they are. / No, they aren’t.",
          arrows: [["Is this her shoe?", "Are these her shoes?", "Giày đi theo đôi → these, thêm s."], ["Are these her shoes?", "Yes, they are.", "Nhiều cái → trả lời bằng they."]],
          en: "Two or more: Are these …? They are.", vi: "Hai cái trở lên: Are these …? Trả lời they are.", images: [img("shoes"), img("her-shoes")],
          examples: [["Are these her shoes? Yes, they are.", "Đây có phải giày của cô ấy không? Phải."], ["Are these his shoes? No, they aren’t.", "Đây có phải giày của cậu ấy không? Không phải."]] },
      ], slides: [
        { step: 1, image: img("coat"), top: "One coat", build: [["[be:Is]", "có phải"], ["[who:this]", "cái này"], ["[key:his]", "của cậu ấy"], ["[plain:coat]?", "áo khoác"]], vi: "Đây có phải áo khoác của cậu ấy không?" },
        { step: 1, image: img("hat"), top: "No!", line: "[be:Is] [who:this] [key:her] [plain:hat]?", line2: "[plain:No,] [who:it] [be:isn’t].", vi: "Đây có phải mũ của cô ấy không? Không phải." },
        { step: 1, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 2, images: [img("coat"), img("shoes")], top: "this / these", line: "[who:this] [plain:coat]", line2: "[who:these] [plain:shoe|key:s]", vi: "Một cái áo: this. Một đôi giày: these." },
        { step: 2, image: img("her-shoes"), top: "A pair", build: [["[be:Are]", "có phải"], ["[who:these]", "những cái này"], ["[key:her]", "của cô ấy"], ["[plain:shoes]?", "đôi giày"]], vi: "Đây có phải giày của cô ấy không?" },
        { step: 2, bad: "Are these her shoes? Yes, it is.", line: "[plain:Yes,] [who:they] [be:are].", vi: "these → trả lời bằng they are." },
        { step: 1, image: img("sweater"), ask: { q: "[be:Is] [who:this] [key:his] [plain:sweater]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Đây có phải áo len của cậu ấy không?", aVi: "Phải." },
        { step: 2, image: img("tracksuit"), ask: { q: "[be:___] [who:this] [key:her] [plain:tracksuit]?", a: "[be:Is] [who:this] [key:her] [plain:tracksuit]?" }, vi: "Is hay Are? Một bộ đồ thể thao.", aVi: "Một bộ đồ → Is this." },
      ] },
      oops: { wrong: "Is this her shoes?", right: "Are these her shoes?", tip: "Shoes come in twos: Are these …?", tipVi: "Giày đi theo đôi: dùng Are these …?" },
    },

    /* ---------- Lesson 4 · Phonics: the alphabet (page 59) ---------- */
    {
      id: "4", title: "A to Z on the line", titleVi: "Từ A đến Z trên dây phơi", sub: "Say the letter names, spell the clothes, put the letters in order.", subVi: "Đọc tên chữ cái, đánh vần quần áo, xếp chữ cái theo thứ tự.",
      stop: img("abc-line"), page: 59, cols: 3,
      words: [
        w("hat", "cái mũ", "hat", "h, a, t: hat.", "h, a, t: cái mũ.", { tag: "yellow", say: "h. a. t. hat." }),
        w("coat", "áo khoác", "coat", "c, o, a, t: coat.", "c, o, a, t: áo khoác.", { tag: "red", say: "c. o. a. t. coat." }),
        w("dress", "cái váy", "dress", "d, r, e, s, s: dress.", "d, r, e, s, s: cái váy.", { tag: "coral", say: "d. r. e. s. s. dress." }),
        w("socks", "đôi tất", "socks", "s, o, c, k, s: socks.", "s, o, c, k, s: đôi tất.", { tag: "red", say: "s. o. c. k. s. socks." }),
        w("pants", "quần dài", "pants", "p, a, n, t, s: pants.", "p, a, n, t, s: quần dài.", { tag: "blue", say: "p. a. n. t. s. pants." }),
        w("shoes", "đôi giày", "shoes", "s, h, o, e, s: shoes.", "s, h, o, e, s: đôi giày.", { tag: "green", say: "s. h. o. e. s. shoes." }),
      ],
      chant: {
        title: "Chippy’s letter chant", titleVi: "Bài vè chữ cái của Chippy", image: img("abc-line"),
        lines: [["A, B, C, D, E, F, G,", "A, B, C, D, E, F, G,"], ["Hang the socks up, one, two, three!", "Phơi tất lên nào, một, hai, ba!"], ["H, I, J, K, L, M, N,", "H, I, J, K, L, M, N,"], ["O, P, Q, R, S, T, U,", "O, P, Q, R, S, T, U,"], ["V, W, X, Y, Z,", "V, W, X, Y, Z,"], ["Twenty-six letters on the line for me!", "Hai mươi sáu chữ cái trên dây phơi của mình!"]],
        note: "Our own chant to say the letter names in order (it is not the book’s).", noteVi: "Bài vè tự viết để đọc tên chữ cái theo thứ tự (không phải bài trong sách).",
      },
      abc: {
        title: "Hang the socks in ABC order", titleVi: "Phơi tất theo thứ tự ABC",
        how: "Say the letters. Tap the sock that comes next.", howVi: "Đọc các chữ cái. Chạm vào chiếc tất đứng tiếp theo.",
        rounds: [["a", "b", "c", "d", "e"], ["f", "g", "h", "i", "j"], ["k", "l", "m", "n", "o"], ["p", "q", "r", "s", "t"], ["u", "v", "w", "x", "y", "z"]],
      },
      grammar: { title: "Letter names and ABC order", titleVi: "Tên chữ cái và thứ tự ABC", steps: [
        { step: "Step 1 · Names · Tên chữ", title: "Say the letter names", titleVi: "Đọc tên chữ cái", formula: "letter → its name\nA → ay, B → bee, C → see",
          arrows: [["h", "aitch", "Chữ h có tên đọc là “aitch”."], ["w", "double u", "Chữ w đọc là “double u”."], ["c", "see", "Chữ c đọc là “see”."]],
          en: "Every letter has a name.", vi: "Mỗi chữ cái có một tên riêng.", image: img("abc-line"),
          examples: [["A, B, C, D, E, F, G", "A, B, C, D, E, F, G"], ["H, I, J, K, L, M, N", "H, I, J, K, L, M, N"]] },
        { step: "Step 2 · Spell · Đánh vần", title: "h, a, t: hat", titleVi: "h, a, t: cái mũ", formula: "letter + letter + letter → word",
          arrows: [["h + a + t", "hat", "Đọc tên từng chữ, rồi đọc cả từ."], ["c + o + a + t", "coat", "coat có bốn chữ cái."]],
          en: "Say the letter names, then the word.", vi: "Đọc tên từng chữ cái, rồi đọc cả từ.", images: [img("hat"), img("coat")],
          examples: [["h, a, t: hat", "h, a, t: cái mũ"], ["s, o, c, k, s: socks", "s, o, c, k, s: đôi tất"]] },
        { step: "Step 3 · Order · Thứ tự", title: "What comes after c?", titleVi: "Sau chữ c là chữ gì?", formula: "letter → the next letter\nWhat comes after + letter? → letter",
          arrows: [["a, b, c, _", "a, b, c, d", "Sau c là d."], ["m, _, o", "m, n, o", "n đứng giữa m và o."], ["x, y, _", "x, y, z", "z là chữ cái cuối cùng."]],
          en: "The letters go in ABC order.", vi: "Các chữ cái đứng theo thứ tự ABC.", image: img("abc-line"),
          examples: [["What comes after c? d.", "Sau chữ c là chữ gì? Chữ d."], ["What comes after y? z.", "Sau chữ y là chữ gì? Chữ z."]] },
      ], slides: [
        { step: 1, image: img("abc-line"), top: "A to G", build: [["[key:A]", "ay"], ["[key:B]", "bee"], ["[key:C]", "see"], ["[key:D]", "dee"], ["[key:E, F, G]", "ee, ef, gee"]], vi: "Đọc tên chữ cái: A, B, C, D, E, F, G.", say: "A. B. C. D. E. F. G." },
        { step: 1, pair: ["W", "double u"], vi: "Chữ W đọc là double u.", say: "W. double u." },
        { step: 2, image: img("hat"), top: "Spell it", build: [["[key:h]", "aitch"], ["[key:a]", "ay"], ["[key:t]", "tee"], ["[plain:hat]", "cái mũ"]], vi: "h, a, t: hat.", say: "h. a. t. hat." },
        { step: 2, image: img("socks"), top: "Spell it", line: "[key:s|plain:o|key:c|plain:k|key:s]", vi: "s, o, c, k, s: socks.", say: "s. o. c. k. s. socks." },
        { step: 3, image: img("abc-line"), top: "Next", line: "[plain:a, b, c,] [key:d]", vi: "Sau c là d.", say: "a. b. c. d." },
        { step: 3, image: img("abc-line"), top: "In the middle", line: "[plain:m,] [key:n,] [plain:o]", vi: "n đứng giữa m và o.", say: "m. n. o." },
        { step: 2, image: img("coat"), ask: { q: "[plain:c, o, a, t]", a: "[key:coat]" }, vi: "Ghép các chữ cái thành từ gì?", aVi: "coat: áo khoác." },
        { step: 3, image: img("abc-line"), ask: { q: "[ask:What] [be:comes] [plain:after] [key:y]?", a: "[key:z]" }, vi: "Sau chữ y là chữ gì?", aVi: "Chữ z." },
      ] },
      oops: { right: "a b c d e f g h i j k l m n o p q r s t u v w x y z", rightVi: "26 chữ cái theo thứ tự ABC", tip: "Twenty-six letters: a is first, z is last.", tipVi: "Hai mươi sáu chữ cái: a đứng đầu, z đứng cuối." },
    },

    /* ---------- Lesson 5 · Reading (page 60) ---------- */
    {
      id: "5", title: "Max’s new clothes", titleVi: "Quần áo mới của Max", sub: "Max goes shopping with his mom. What’s his favorite color?", subVi: "Max đi mua sắm với mẹ. Màu yêu thích của cậu ấy là màu gì?",
      stop: img("store"), page: 60, cols: 3,
      words: [
        w("store", "cửa hàng", "store", "Max is at the store.", "Max đang ở cửa hàng.", { tag: "blue", scene: true }),
        w("new", "mới", "new", "Max wants new clothes.", "Max muốn có quần áo mới.", { tag: "yellow" }),
        w("try on", "mặc thử", "try-on", "Try it on, Max!", "Mặc thử đi, Max!", { tag: "green" }),
        w("too big", "rộng quá", "too-big", "It’s too big.", "Nó rộng quá.", { tag: "red" }),
        w("favorite color", "màu yêu thích", "favorite-color", "Blue is my favorite color.", "Màu xanh dương là màu mình thích nhất.", { tag: "blue" }),
      ],
      reading: {
        title: "Max’s new clothes", titleVi: "Quần áo mới của Max", source: "Lesson 5 reading: our own text with the unit’s words (the book’s text is not copied here).",
        topic: "Max is at the store with his mom. What’s his favorite color?", topicVi: "Max đang ở cửa hàng với mẹ. Màu yêu thích của cậu ấy là màu gì?",
        colors: [["red", "đỏ", "#c8283c"], ["green", "xanh lá", "#3e9a4a"], ["blue", "xanh dương", "#2f6fc0"], ["yellow", "vàng", "#f2c230"]], answer: "blue",
        paras: [
          { image: img("store"), en: "This is Max. He’s at the store with his mom. Max wants new clothes.", vi: "Đây là Max. Cậu ấy đang ở cửa hàng với mẹ. Max muốn có quần áo mới.",
            find: ["Who is Max with?", "Max đi cùng ai?", "his mom"] },
          { image: img("try-on"), en: "Mom has a red sweater. “Try it on, Max!” Oh no! It’s too big.", vi: "Mẹ cầm một chiếc áo len đỏ. “Mặc thử đi, Max!” Ôi không! Nó rộng quá.",
            find: ["What color is the sweater?", "Áo len màu gì?", "a red sweater"] },
          { image: img("too-small"), en: "Mom has green pants. Max tries them on. Oh no! They’re too small.", vi: "Mẹ cầm một chiếc quần dài màu xanh lá. Max mặc thử. Ôi không! Nó chật quá.",
            find: ["Are the pants big or small?", "Quần rộng hay chật?", "too small"] },
          { image: img("favorite-color"), en: "Look! Blue shorts and a blue T-shirt. “Mom, look! Blue is my favorite color!” Max is happy.", vi: "Nhìn kìa! Quần soóc xanh dương và áo phông xanh dương. “Mẹ ơi, nhìn này! Màu xanh dương là màu con thích nhất!” Max rất vui.",
            find: ["What’s Max’s favorite color?", "Màu yêu thích của Max là màu gì?", "Blue is my favorite color"] },
        ],
        check: [
          { line: "Max is at the store with his dad.", vi: "Max ở cửa hàng với bố.", yes: false, proof: "with his mom" },
          { line: "The red sweater is too big.", vi: "Áo len đỏ rộng quá.", yes: true, proof: "It’s too big" },
          { line: "The green pants are too big.", vi: "Quần xanh lá rộng quá.", yes: false, proof: "They’re too small" },
          { line: "Max’s favorite color is blue.", vi: "Màu yêu thích của Max là xanh dương.", yes: true, proof: "Blue is my favorite color" },
        ],
      },
      grammar: { title: "his mom · It’s / They’re · my favorite", titleVi: "mẹ của cậu ấy · It’s / They’re · màu yêu thích", steps: [
        { step: "Step 1 · his · Của cậu ấy", title: "Max and his mom", titleVi: "Max và mẹ của cậu ấy", formula: "boy’s name + and + his + family",
          arrows: [["Max’s mom", "his mom", "Đã nói tên Max rồi → dùng his."], ["Rosy’s mom", "her mom", "Bạn nữ → dùng her."]],
          en: "Max is a boy: his mom.", vi: "Max là con trai: his mom.", image: img("store"),
          examples: [["He’s at the store with his mom.", "Cậu ấy đang ở cửa hàng với mẹ."]] },
        { step: "Step 2 · It’s or They’re · Một hay nhiều", title: "It’s too big. They’re too small.", titleVi: "Nó rộng quá. Chúng chật quá.", formula: "one thing → It’s + too big\npants, shorts → They’re + too small",
          arrows: [["the sweater", "It’s too big.", "Một chiếc áo → It’s."], ["the pants", "They’re too small.", "Quần dài đi với They’re."], ["They are", "They’re", "Viết ngắn: They’re."]],
          en: "One thing: It’s. Pants and shoes: They’re.", vi: "Một món: It’s. Quần, giày: They’re.", images: [img("too-big"), img("too-small")],
          examples: [["It’s too big.", "Nó rộng quá."], ["They’re too small.", "Chúng chật quá."]] },
        { step: "Step 3 · Favorite · Yêu thích", title: "Blue is my favorite color.", titleVi: "Màu xanh dương là màu mình thích nhất.", formula: "color + is + my + favorite color.",
          arrows: [["color", "Blue", "Chọn một màu, viết hoa ở đầu câu."], ["My favorite color is blue.", "Blue is my favorite color.", "Hai câu cùng nghĩa."]],
          en: "Say your favorite color.", vi: "Nói màu em thích nhất.", image: img("favorite-color"),
          examples: [["Blue is my favorite color!", "Màu xanh dương là màu mình thích nhất!"], ["Red is my favorite color.", "Màu đỏ là màu mình thích nhất."]] },
      ], slides: [
        { step: 1, image: img("store"), top: "his", build: [["[who:Max]", "Max"], ["[plain:and]", "và"], ["[key:his]", "của cậu ấy"], ["[plain:mom]", "mẹ"]], vi: "Max và mẹ của cậu ấy." },
        { step: 1, pair: ["Max’s mom", "his mom"], mark: "→", vi: "Max là con trai → his mom.", say: "Max’s mom. his mom." },
        { step: 2, image: img("too-big"), top: "One", line: "[who:It’s] [key:too big].", vi: "Chiếc áo len rộng quá." },
        { step: 2, image: img("too-small"), top: "Pants", build: [["[who:They’re]", "chúng"], ["[key:too small].", "chật quá"]], vi: "Quần dài chật quá." },
        { step: 2, pair: ["They’re", "They are"], vi: "They’re là cách viết ngắn của They are.", say: "They’re. They are." },
        { step: 3, image: img("favorite-color"), top: "Favorite", build: [["[key:Blue]", "màu xanh dương"], ["[be:is]", "là"], ["[who:my]", "của mình"], ["[plain:favorite color].", "màu yêu thích"]], vi: "Màu xanh dương là màu mình thích nhất." },
        { step: 2, image: img("too-small"), ask: { q: "[plain:The pants?] [who:___] [key:too small].", a: "[who:They’re] [key:too small]." }, vi: "Quần dài thì sao?", aVi: "Chúng chật quá." },
        { step: 3, image: img("favorite-color"), ask: { q: "[ask:What’s] [who:Max’s] [plain:favorite color]?", a: "[key:Blue] [be:is] [who:his] [plain:favorite color]." }, vi: "Màu yêu thích của Max là màu gì?", aVi: "Màu xanh dương là màu cậu ấy thích nhất." },
      ] },
      oops: { wrong: "The pants is too small.", right: "The pants are too small.", tip: "Pants: are, They’re.", tipVi: "Quần dài đi với are, They’re." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 61) ---------- */
    {
      id: "6", title: "My favorite clothes", titleVi: "Quần áo yêu thích của mình", sub: "Hear the colors, ask about them, and write with ’s.", subVi: "Nghe màu sắc, hỏi về chúng và viết với ’s.",
      stop: img("my-clothes"), page: 61, cols: 3,
      words: [
        w("a red coat", "áo khoác đỏ", "red-coat", "My coat’s red.", "Áo khoác của mình màu đỏ.", { tag: "red" }),
        w("a green T-shirt", "áo phông xanh lá", "green-tshirt", "My T-shirt’s green.", "Áo phông của mình màu xanh lá.", { tag: "green" }),
        w("a purple sweater", "áo len tím", "purple-sweater", "My sweater’s purple.", "Áo len của mình màu tím.", { tag: "coral" }),
        w("a blue hat", "mũ xanh dương", "blue-hat", "My hat’s blue.", "Mũ của mình màu xanh dương.", { tag: "blue" }),
        w("yellow socks", "tất vàng", "yellow-socks", "My socks are yellow.", "Tất của mình màu vàng.", { tag: "yellow" }),
        w("a pink dress", "váy hồng", "pink-dress", "Her dress is pink.", "Váy của cô ấy màu hồng.", { tag: "coral" }),
      ],
      listen: {
        title: "Listen: what color?", titleVi: "Nghe: màu gì?", image: img("my-clothes"),
        how: "Tap Hear it. Then tap the clothes you hear.", howVi: "Chạm vào Nghe. Rồi chạm vào món đồ em nghe thấy.",
        items: [
          { who: "Rosy", line: "Look at my coat. It’s red!", lineVi: "Nhìn áo khoác của mình này. Nó màu đỏ!", answer: "red-coat" },
          { who: "Tim", line: "This is my T-shirt. My T-shirt’s green.", lineVi: "Đây là áo phông của mình. Áo phông của mình màu xanh lá.", answer: "green-tshirt" },
          { who: "Grandma", line: "What color’s my hat? It’s blue.", lineVi: "Mũ của bà màu gì? Nó màu xanh dương.", answer: "blue-hat" },
          { who: "Billy", line: "My socks are yellow. Yellow socks!", lineVi: "Tất của con màu vàng. Tất vàng!", answer: "yellow-socks" },
          { who: "Mom", line: "My sweater’s purple. I like purple.", lineVi: "Áo len của mẹ màu tím. Mẹ thích màu tím.", answer: "purple-sweater" },
        ],
        options: ["red-coat", "green-tshirt", "purple-sweater", "blue-hat", "yellow-socks", "pink-dress"],
        note: "Our own listening lines with the unit’s clothes and colors (the book’s recording is not copied here).", noteVi: "Lời nghe tự viết với quần áo và màu sắc của bài.",
      },
      speak: { cue: "What color’s your coat?", cueVi: "Áo khoác của bạn màu gì?", reply: "It’s red.", replyVi: "Nó màu đỏ." },
      writing: {
        title: "My favorite clothes", titleVi: "Quần áo yêu thích của mình",
        how: "Pick your clothes and a color. Read the long sentence, then write it short with ’s.", howVi: "Chọn món đồ và màu. Đọc câu dài, rồi viết ngắn với ’s.",
        model: "My favorite clothes are my red coat and my blue hat. My coat’s red. My hat’s blue.",
        modelVi: "Quần áo yêu thích của mình là áo khoác đỏ và mũ xanh dương. Áo khoác của mình màu đỏ. Mũ của mình màu xanh dương.",
        source: "Our own model text (Chippy’s), to show the writing task.",
        clothes: [["coat", "áo khoác"], ["T-shirt", "áo phông"], ["hat", "mũ"], ["sweater", "áo len"], ["tracksuit", "bộ đồ thể thao"]],
        colors: [["red", "đỏ", "#c8283c"], ["blue", "xanh dương", "#2f6fc0"], ["green", "xanh lá", "#3e9a4a"], ["yellow", "vàng", "#f2c230"], ["purple", "tím", "#7a4bb0"], ["pink", "hồng", "#ef7fae"]],
      },
      grammar: { title: "What color’s …? / It’s … · ’s = is", titleVi: "… màu gì? / Nó màu … · ’s = is", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What color’s your coat?", titleVi: "Áo khoác của bạn màu gì?", formula: "What color’s + your + clothes? → It’s + color.",
          arrows: [["What color is", "What color’s", "Viết ngắn: is → ’s."], ["What color’s your coat?", "It’s red.", "Trả lời bằng It’s + màu."]],
          en: "Ask a friend about their clothes.", vi: "Hỏi bạn về quần áo của bạn ấy.", image: img("red-coat"),
          examples: [["What color’s your coat? It’s red.", "Áo khoác của bạn màu gì? Nó màu đỏ."], ["What color’s your hat? It’s blue.", "Mũ của bạn màu gì? Nó màu xanh dương."]] },
        { step: "Step 2 · ’s = is · Viết ngắn", title: "My coat’s red.", titleVi: "Áo khoác của mình màu đỏ.", formula: "My + clothes + is + color → My + clothes’s + color",
          arrows: [["My coat is red.", "My coat’s red.", "is viết ngắn thành ’s."], ["It is", "It’s", "It is → It’s."]],
          en: "’s is a short way to write is.", vi: "’s là cách viết ngắn của is.", image: img("my-clothes"),
          examples: [["My coat’s red.", "Áo khoác của mình màu đỏ."], ["My T-shirt’s green.", "Áo phông của mình màu xanh lá."]] },
        { step: "Step 3 · Many · Nhiều cái", title: "My socks are yellow.", titleVi: "Tất của mình màu vàng.", formula: "My + socks / shoes / pants + are + color.",
          arrows: [["My hat is", "My socks are", "Tất, giày, quần → dùng are."], ["My socks’s yellow.", "My socks are yellow.", "Với are thì không viết ’s."]], fix: [1],
          en: "Socks, shoes and pants go with are.", vi: "Tất, giày, quần đi với are.", image: img("yellow-socks"),
          examples: [["My socks are yellow.", "Tất của mình màu vàng."], ["My shoes are red.", "Giày của mình màu đỏ."]] },
      ], slides: [
        { step: 1, image: img("red-coat"), top: "Ask", build: [["[ask:What color’s]", "màu gì"], ["[who:your]", "của bạn"], ["[key:coat]?", "áo khoác"]], vi: "Áo khoác của bạn màu gì?" },
        { step: 1, image: img("red-coat"), top: "Answer", line: "[who:It’s] [key:red].", vi: "Nó màu đỏ." },
        { step: 2, pair: ["My coat is red.", "My coat’s red."], vi: "is viết ngắn thành ’s.", say: "My coat is red. My coat’s red." },
        { step: 2, image: img("green-tshirt"), top: "’s", build: [["[who:My]", "của mình"], ["[plain:T-shirt|be:’s]", "áo phông là"], ["[key:green].", "màu xanh lá"]], vi: "Áo phông của mình màu xanh lá." },
        { step: 3, image: img("yellow-socks"), top: "are", line: "[who:My] [plain:socks] [be:are] [key:yellow].", vi: "Tất của mình màu vàng." },
        { step: 3, bad: "My socks’s yellow.", line: "[who:My] [plain:socks] [be:are] [key:yellow].", vi: "Tất (nhiều chiếc) → are." },
        { step: 1, image: img("blue-hat"), ask: { q: "[ask:What color’s] [who:your] [key:hat]?", a: "[who:It’s] [key:blue]." }, vi: "Mũ của bạn màu gì?", aVi: "Nó màu xanh dương." },
        { step: 2, image: img("purple-sweater"), ask: { q: "[who:My] [plain:sweater] [be:is] [key:purple].", a: "[who:My] [plain:sweater|be:’s] [key:purple]." }, vi: "Viết ngắn với ’s.", aVi: "Áo len của mình màu tím." },
      ] },
      oops: { wrong: "My shoes’s red.", right: "My shoes are red.", tip: "’s means is. Shoes go with are.", tipVi: "’s nghĩa là is. Giày (nhiều chiếc) đi với are." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What’s this?", "dress", ["dress", "shorts", "socks"], "dress"),
    mc("l1-02", "1", "What are these?", "socks", ["pants", "socks", "shorts"], "socks"),
    mc("l1-03", "1", "What’s this?", "T-shirt", ["T-shirt", "dress", "pants"], "t-shirt"),
    mc("l1-04", "1", "What are these?", "pants", ["shorts", "socks", "pants"], "pants"),
    mc("l1-05", "1", "What are these?", "shorts", ["shorts", "pants", "T-shirt"], "shorts"),
    tf("l1-06", "1", "Chippy is a chipmunk.", "True", "story-1"),
    tf("l1-07", "1", "The dress is Mom’s dress.", "False", "story-2", { hint: "Chippy asks: Is this your dress, Rosy? Rosy says: Yes, it is." }),
    mc("l1-08", "1", "Chippy: Are these Billy’s ___?", "shorts", ["shorts", "socks", "dress"], "story-3"),
    mc("l1-09", "1", "Are these Tim’s pants?", "No, they aren’t.", ["No, they aren’t.", "Yes, they are.", "No, it isn’t."], "story-4"),
    mc("l1-10", "1", "Tim: They’re ___ pants!", "Dad’s", ["Dad’s", "Billy’s", "Rosy’s"], "story-4"),
    mc("l1-11", "1", "Is this your dress, Rosy?", "Yes, it is.", ["Yes, it is.", "Yes, they are.", "No, they aren’t."], "story-2"),
    tf("l1-12", "1", "At the end, Chippy has red socks.", "True", "story-5"),
    mc("l1-13", "1", "Mom: Let’s ___ the clothes!", "sort", ["sort", "eat", "sing"], "story-1"),
    sc("l1-14", "1", "Are these Billy’s shorts?"),
    bl("l1-15", "1", "Are these Tim’s pants? No, they ___.", "aren’t", ["aren’t", "aren't", "are not"], "story-4"),

    /* Lesson 2 */
    mc("l2-01", "2", "Tim is a boy. These are ___ pants.", "his", ["his", "her", "he"], "his-pants"),
    mc("l2-02", "2", "Rosy is a girl. These are ___ socks.", "her", ["her", "his", "she"], "her-socks"),
    mc("l2-03", "2", "___ these his shorts?", "Are", ["Are", "Is", "Am"], "his-shorts"),
    mc("l2-04", "2", "Are these her shoes? (✓)", "Yes, they are.", ["Yes, they are.", "No, they aren’t.", "Yes, it is."], "her-shoes"),
    mc("l2-05", "2", "Are these his socks? (✗ They’re Rosy’s.)", "No, they aren’t.", ["No, they aren’t.", "Yes, they are.", "No, it isn’t."], "her-socks"),
    mc("l2-06", "2", "aren’t = ___", "are not", ["are not", "is not", "am not"]),
    mc("l2-07", "2", "Which one is right?", "Are these her shoes?", ["Are these her shoes?", "Is these her shoes?", "Are these she shoes?"], "her-shoes"),
    mc("l2-08", "2", "Which one is right?", "Yes, they are.", ["Yes, they are.", "Yes, they’re.", "Yes, these are."], "yes-they-are"),
    tf("l2-09", "2", "Rosy is a girl, so we say her socks.", "True", "her-socks"),
    tf("l2-10", "2", "Tim is a boy, so we say her pants.", "False", "his-pants", { hint: "A boy: his pants." }),
    mc("l2-11", "2", "No, they aren’t. They’re ___ socks. (Rosy’s)", "her", ["her", "his", "they"], "no-they-arent"),
    bl("l2-12", "2", "Are these his shorts? Yes, they ___.", "are", ["are"], "his-shorts"),
    sc("l2-13", "2", "Are these his pants?"),
    sc("l2-14", "2", "No, they aren’t."),
    bl("l2-15", "2", "Dad is a man. These are ___ shoes.", "his", ["his"]),

    /* Lesson 3 */
    mc("l3-01", "3", "What are these?", "shoes", ["shoes", "socks", "hats"], "shoes"),
    mc("l3-02", "3", "What’s this?", "coat", ["coat", "dress", "hat"], "coat"),
    mc("l3-03", "3", "What’s this?", "hat", ["sweater", "hat", "coat"], "hat"),
    mc("l3-04", "3", "What’s this?", "sweater", ["sweater", "tracksuit", "T-shirt"], "sweater"),
    mc("l3-05", "3", "What’s this?", "tracksuit", ["coat", "tracksuit", "dress"], "tracksuit"),
    mc("l3-06", "3", "What is the name of the song?", "Every day!", ["Every day!", "Good night!", "Happy birthday!"], "song"),
    mc("l3-07", "3", "___ this his coat?", "Is", ["Is", "Are", "Am"], "coat"),
    mc("l3-08", "3", "___ these her shoes?", "Are", ["Are", "Is", "Am"], "her-shoes"),
    mc("l3-09", "3", "Is this her hat? (✗)", "No, it isn’t.", ["No, it isn’t.", "No, they aren’t.", "Yes, it is."], "hat"),
    mc("l3-10", "3", "Are these her shoes? (✓)", "Yes, they are.", ["Yes, they are.", "Yes, it is.", "No, they aren’t."], "her-shoes"),
    tf("l3-11", "3", "We say: Is this his sweater?", "True", "sweater"),
    tf("l3-12", "3", "We say: Is this her shoes?", "False", "shoes", { hint: "Shoes: Are these …?" }),
    bl("l3-13", "3", "Is this his coat? Yes, it ___.", "is", ["is"], "coat"),
    sc("l3-14", "3", "Is this her tracksuit?"),

    /* Lesson 4 */
    mc("l4-01", "4", "a, b, c, ___", "d", ["d", "e", "z"]),
    mc("l4-02", "4", "What comes after m?", "n", ["n", "l", "o"]),
    mc("l4-03", "4", "x, y, ___", "z", ["z", "w", "a"]),
    mc("l4-04", "4", "h, a, t: ___", "hat", ["hat", "coat", "dress"], "hat"),
    mc("l4-05", "4", "c, o, a, t: ___", "coat", ["coat", "hat", "socks"], "coat"),
    mc("l4-06", "4", "How do you spell socks?", "s, o, c, k, s", ["s, o, c, k, s", "s, o, k, s", "c, o, k, s"], "socks"),
    mc("l4-07", "4", "Which letter is first in ABC order?", "a", ["a", "c", "z"]),
    mc("l4-08", "4", "Which is in ABC order?", "f, g, h", ["f, g, h", "g, f, h", "h, g, f"]),
    tf("l4-09", "4", "z is the last letter.", "True"),
    tf("l4-10", "4", "There are twenty letters in the alphabet.", "False", "abc-line", { hint: "There are twenty-six letters." }),
    mc("l4-11", "4", "d, r, e, s, s: ___", "dress", ["dress", "shoes", "pants"], "dress"),
    bl("l4-12", "4", "What comes after s? ___", "t", ["t"]),
    bl("l4-13", "4", "p, a, n, t, s spells ___.", "pants", ["pants"], "pants"),
    mc("l4-14", "4", "j, k, ___, m", "l", ["l", "n", "i"]),

    /* Lesson 5 */
    mc("l5-01", "5", "Who is Max with?", "his mom", ["his mom", "his dad", "his sister"], "store", { passage: "This is Max. He’s at the store with his mom." }),
    mc("l5-02", "5", "Where is Max?", "at the store", ["at the store", "at school", "at the beach"], "store"),
    mc("l5-03", "5", "What color is the sweater?", "red", ["red", "blue", "green"], "try-on"),
    mc("l5-04", "5", "The sweater is ___.", "too big", ["too big", "too small", "blue"], "too-big"),
    mc("l5-05", "5", "The green pants are ___.", "too small", ["too small", "too big", "red"], "too-small"),
    mc("l5-06", "5", "What’s Max’s favorite color?", "blue", ["blue", "red", "green"], "favorite-color"),
    tf("l5-07", "5", "Max is at the store with his dad.", "False", "store", { hint: "He’s at the store with his mom." }),
    tf("l5-08", "5", "Max is happy at the end.", "True", "favorite-color"),
    tf("l5-09", "5", "Max has blue shorts and a blue T-shirt.", "True", "favorite-color"),
    mc("l5-10", "5", "Max is a boy. Max and ___ mom.", "his", ["his", "her", "he"], "store"),
    mc("l5-11", "5", "The pants? ___ too small.", "They’re", ["They’re", "It’s", "He’s"], "too-small"),
    mc("l5-12", "5", "Try it ___, Max!", "on", ["on", "in", "at"], "try-on"),
    sc("l5-13", "5", "Blue is my favorite color."),
    bl("l5-14", "5", "The sweater? It’s too ___. (rộng)", "big", ["big"], "too-big"),

    /* Lesson 6 */
    mc("l6-01", "6", "What color’s the coat?", "red", ["red", "blue", "green"], "red-coat"),
    mc("l6-02", "6", "What color’s the T-shirt?", "green", ["green", "yellow", "purple"], "green-tshirt"),
    mc("l6-03", "6", "What color are the socks?", "yellow", ["yellow", "pink", "blue"], "yellow-socks"),
    mc("l6-04", "6", "What color’s the hat?", "blue", ["blue", "red", "pink"], "blue-hat"),
    mc("l6-05", "6", "Listen: Grandma’s hat is ___.", "blue", ["blue", "purple", "yellow"], "blue-hat", { passage: "Grandma: What color’s my hat? It’s blue." }),
    mc("l6-06", "6", "Listen: Mom’s sweater is ___.", "purple", ["purple", "green", "red"], "purple-sweater", { passage: "Mom: My sweater’s purple. I like purple." }),
    mc("l6-07", "6", "My coat’s red. ’s = ___", "is", ["is", "are", "has"], "red-coat"),
    mc("l6-08", "6", "Which one is right?", "My socks are yellow.", ["My socks are yellow.", "My socks’s yellow.", "My socks is yellow."], "yellow-socks"),
    mc("l6-09", "6", "What color’s your coat?", "It’s red.", ["It’s red.", "They’re red.", "Yes, it is."], "red-coat"),
    tf("l6-10", "6", "My hat’s blue = My hat is blue.", "True", "blue-hat"),
    tf("l6-11", "6", "Listen: Billy’s socks are pink.", "False", "yellow-socks", { hint: "Billy says: My socks are yellow.", passage: "Billy: My socks are yellow. Yellow socks!" }),
    bl("l6-12", "6", "Write it short: My hat is blue. My hat___ blue.", "’s", ["’s", "'s", "s"], "blue-hat"),
    sc("l6-13", "6", "What color’s your hat?"),
    sc("l6-14", "6", "My sweater’s purple."),

    /* mixed */
    mc("mx-01", "mix", "Which one do you wear on your feet?", "socks", ["socks", "hat", "coat"], "socks"),
    mc("mx-02", "mix", "Which one do you wear on your head?", "hat", ["hat", "shoes", "shorts"], "hat"),
    mc("mx-03", "mix", "Rosy is a girl. Is this ___ dress?", "her", ["her", "his", "she"], "dress"),
    mc("mx-04", "mix", "___ these his pants? Yes, they are.", "Are", ["Are", "Is", "Do"], "his-pants"),
    tf("mx-05", "mix", "We say: Is this his coat? Yes, it is.", "True", "coat"),
    sc("mx-06", "mix", "Are these her socks?"),
    bl("mx-07", "mix", "h, a, ___: hat", "t", ["t"], "hat"),
    mc("mx-08", "mix", "What color’s your T-shirt?", "It’s green.", ["It’s green.", "They’re green.", "Yes, they are."], "green-tshirt"),
    mc("mx-09", "mix", "The pants are too small. ___ too small.", "They’re", ["They’re", "It’s", "She’s"], "too-small"),
    mc("mx-10", "mix", "Are these Tim’s pants? (They’re Dad’s.)", "No, they aren’t.", ["No, they aren’t.", "Yes, they are.", "No, it isn’t."], "pants"),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit7-chippys-closet", title: "Chippy’s Closet", titleWords: ["Chippy’s", "Closet"], course: "Family and Friends 1, Unit 7",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "the family's big closet stitched in cross-stitch on linen, where Chippy the chipmunk sorts everyone's clothes: is it his or hers?",
      navigation: "six embroidery hoops hung on a linen runner, one per lesson; each hoop carries one cross-stitch X per word, filled with thread as that word is tapped; then thread spools for the family sampler, the sewing tin of exercises and the games mat",
      signature: "the his-and-her baskets: the child picks clothes and his or her, hears Are these his pants? and the answer, then drops the clothes into Tim's or Rosy's basket; the big review stitches twelve clothes into the family sampler, one square for each right answer",
      fonts: ["Josefin Sans", "Quicksand"],
      palette: [colors.deep, colors.sky, colors.accent1, colors.accent2, colors.accent3, colors.paper],
      motifs: ["cross-stitch X pixels", "linen weave", "wooden embroidery hoops", "running-stitch outlines", "thread spools and a needle"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Chippy the chipmunk and the family in front of a big open closet full of clothes, all stitched in cross-stitch on linen", line: "Sort the clothes with Chippy: is it his or hers?", lineVi: "Cùng Chippy xếp quần áo: của cậu ấy hay của cô ấy?", start: "Open the closet", focus: "50% 45%" },
    guide: { name: "Chippy", image: img("chippy"), alt: "Chippy the chipmunk holding a needle and a spool of teal thread", hello: "Hi, I’m Chippy! Let’s sort the clothes.", helloVi: "Chào em, mình là Chippy! Cùng xếp quần áo nhé." },
    lessons,
    final: {
      intro: "The family sampler: every right answer stitches one piece of clothing into the hoop.", introVi: "Tranh thêu gia đình: mỗi câu đúng thêu thêm một món đồ vào khung.",
      stop: img("sampler"),
      summary: [
        { lesson: "Chippy’s closet", lessonVi: "Tủ quần áo của Chippy", cue: "Are these Tim’s pants?", cueVi: "Đây có phải quần dài của Tim không?", reply: "No, they aren’t. They’re Dad’s pants!", replyVi: "Không phải. Đó là quần dài của bố!", key: "dress, socks, T-shirt, pants, shorts", keyVi: "váy, tất, áo phông, quần dài, quần soóc" },
        { lesson: "His or her?", lessonVi: "Của cậu ấy hay cô ấy?", cue: "Are these his pants?", cueVi: "Đây có phải quần dài của cậu ấy không?", reply: "Yes, they are.", replyVi: "Phải.", key: "a boy: his · a girl: her", keyVi: "con trai: his · con gái: her" },
        { lesson: "Every day!", lessonVi: "Ngày nào cũng thế!", cue: "Is this her hat?", cueVi: "Đây có phải mũ của cô ấy không?", reply: "No, it isn’t.", replyVi: "Không phải.", key: "one: Is this …? · a pair: Are these …?", keyVi: "một cái: Is this …? · một đôi: Are these …?" },
        { lesson: "A to Z on the line", lessonVi: "Từ A đến Z trên dây phơi", cue: "What comes after c?", cueVi: "Sau chữ c là chữ gì?", reply: "d.", replyVi: "Chữ d.", key: "h, a, t: hat", keyVi: "đọc tên chữ cái để đánh vần" },
        { lesson: "Max’s new clothes", lessonVi: "Quần áo mới của Max", cue: "It’s too big.", cueVi: "Nó rộng quá.", reply: "Blue is my favorite color.", replyVi: "Màu xanh dương là màu mình thích nhất.", key: "Max and his mom", keyVi: "Max và mẹ của cậu ấy" },
        { lesson: "My favorite clothes", lessonVi: "Quần áo yêu thích của mình", cue: "What color’s your coat?", cueVi: "Áo khoác của bạn màu gì?", reply: "It’s red. My coat’s red.", replyVi: "Nó màu đỏ. Áo khoác của mình màu đỏ.", key: "’s = is", keyVi: "’s là viết tắt của is" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "stitch",
      items: [
        { word: "dress", vi: "cái váy", image: img("dress") }, { word: "socks", vi: "đôi tất", image: img("socks") }, { word: "T-shirt", vi: "áo phông", image: img("t-shirt") },
        { word: "pants", vi: "quần dài", image: img("pants") }, { word: "shorts", vi: "quần soóc", image: img("shorts") }, { word: "shoes", vi: "đôi giày", image: img("shoes") },
        { word: "coat", vi: "áo khoác", image: img("coat") }, { word: "hat", vi: "cái mũ", image: img("hat") }, { word: "sweater", vi: "áo len", image: img("sweater") },
        { word: "tracksuit", vi: "bộ đồ thể thao", image: img("tracksuit") }, { word: "pink dress", vi: "váy hồng", image: img("pink-dress") }, { word: "blue hat", vi: "mũ xanh dương", image: img("blue-hat") },
      ],
      board: "{n} of {total} squares stitched", boardVi: "Đã thêu {n}/{total} ô",
      got: "Stitch, stitch! The {word} is in the sampler.", gotVi: "Thêu xong! Đã thêm {vi} vào tranh thêu.",
      all: "The family sampler is finished. Chippy hangs it on the closet door!", allVi: "Tranh thêu gia đình đã xong. Chippy treo nó lên cửa tủ!",
      some: "Keep going: answer to stitch the next square.", someVi: "Tiếp tục nào: trả lời đúng để thêu ô tiếp theo.",
      again: "Unpick it and stitch again", againVi: "Tháo ra và thêu lại",
      how: "Answer the question. A right answer stitches one square.",
      finish: "All sorted!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
