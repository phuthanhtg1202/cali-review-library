/* Two O’Clock Airport, Family and Friends 2 Unit 11 “What are you wearing?” (Student Book pages 88–93).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/airport.js.
   Words, grammar and exercises follow the six Cali English reminders for this unit. The story, the chant and the
   airport poem are written for this review (not copied from the Student Book).
   Pictures: assets/img/*.webp are blank placeholders (ART-PROMPTS.md); assets/img/clock-*.svg are finished drawings. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const clock = (h, m) => `assets/img/clock-${h}-${m}.svg`;
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: image.includes("/") ? image : img(image), model, modelVi, ...extra });

  const colors = { deep: "#35262f", accent1: "#ffd23f", accent2: "#0b7480", accent3: "#ff8a65", accent4: "#5b4fb0", paper: "#fdfaf2", ink: "#1a2433" };

  const story = {
    title: "Is that Aunt May?", titleVi: "Có phải dì May không?", right: ["Grandma", "Aunt May"],
    panels: [
      { image: img("story-1"), alt: "Billy and Grandma wait at the airport under a big clock", lines: [
        ["Grandma", "It’s two o’clock. Aunt May’s plane is here.", "Hai giờ rồi. Máy bay của dì May đến rồi."],
        ["Billy", "What’s she wearing, Grandma?", "Dì ấy mặc gì hả bà?"],
        ["Grandma", "She’s wearing a red skirt and black boots.", "Dì mặc váy đỏ và đi ủng đen."]] },
      { image: img("story-2"), alt: "Billy points at a woman in jeans who walks past", lines: [
        ["Billy", "Look! Is that Aunt May?", "Nhìn kìa! Có phải dì May không bà?"],
        ["Grandma", "No, it isn’t. That woman is wearing jeans.", "Không phải. Cô ấy đang mặc quần jin."]] },
      { image: img("story-3"), alt: "Aunt May in a red skirt and black boots and cousin Leo come through the door", lines: [
        ["Billy", "A red skirt and black boots! It’s Aunt May!", "Váy đỏ và ủng đen! Dì May kìa!"],
        ["Aunt May", "Hello, Billy! What a nice scarf!", "Chào Billy! Khăn đẹp quá!"]] },
      { image: img("story-4"), alt: "Cousin Leo shows Billy his new blue gloves", lines: [
        ["Billy", "What are you wearing, Leo?", "Anh đang đeo gì thế, Leo?"],
        ["Leo", "I’m wearing my new blue gloves!", "Anh đang đeo đôi găng tay xanh mới!"],
        ["Billy", "Cool! Let’s go home.", "Hay quá! Mình về nhà thôi."]] },
    ],
  };

  const chant = {
    title: "Tick tock chant", titleVi: "Bài đọc nhịp đồng hồ",
    lines: [
      { line: "Tick tock, what time is it?", vi: "Tích tắc, mấy giờ rồi?" },
      { line: "It’s two o’clock. Put on your ___.", answer: "shirt", vi: "Hai giờ. Mặc áo sơ mi vào.", image: clock(2, "00") },
      { line: "It’s two fifteen. Put on your ___.", answer: "jeans", vi: "Hai giờ mười lăm. Mặc quần jin vào.", image: clock(2, "15") },
      { line: "It’s two thirty. Put on your ___.", answer: "boots", vi: "Hai giờ ba mươi. Đi ủng vào.", image: clock(2, "30") },
      { line: "It’s two forty-five. Put on your ___.", answer: "scarf", vi: "Hai giờ bốn mươi lăm. Quàng khăn vào.", image: clock(2, "45") },
    ],
  };

  const poem = {
    title: "At the airport", titleVi: "Ở sân bay",
    verses: [
      { image: img("plane"), en: "It’s two o’clock. The plane is here. I’m at the airport, too.", vi: "Hai giờ rồi. Máy bay đến rồi. Mình cũng ở sân bay." },
      { image: img("aunt"), en: "My aunt is wearing a red skirt and boots that are black and new.", vi: "Dì mình mặc váy đỏ và đôi ủng đen mới tinh." },
      { image: img("cousin"), en: "My cousin’s wearing long blue jeans and a shirt as yellow as can be.", vi: "Anh họ mình mặc quần jin xanh dài và áo sơ mi vàng thật là vàng." },
      { image: img("billy-scarf"), en: "I’m wearing my big purple scarf, so they can all see me!", vi: "Mình quàng chiếc khăn tím thật to, để cả nhà nhìn thấy mình!" },
    ],
  };

  /* “Who is it?”: eight travellers, each with a description only one of them matches */
  const travellers = [
    ["billy-jeans", "He’s wearing blue jeans and a white T-shirt.", "Cậu ấy mặc quần jin xanh và áo phông trắng."],
    ["rosy-jeans", "She’s wearing blue jeans and a pink sweater.", "Bạn ấy mặc quần jin xanh và áo len hồng."],
    ["billy-shirt", "He’s wearing a yellow shirt.", "Cậu ấy mặc áo sơ mi vàng."],
    ["rosy-shirt", "She’s wearing a white shirt and grey pants.", "Bạn ấy mặc áo sơ mi trắng và quần xám."],
    ["billy-boots", "He’s wearing green boots.", "Cậu ấy đi ủng xanh lá."],
    ["rosy-boots", "She’s wearing red boots and a yellow coat.", "Bạn ấy đi ủng đỏ và mặc áo khoác vàng."],
    ["billy-scarf", "He’s wearing a purple scarf.", "Cậu ấy quàng khăn tím."],
    ["rosy-scarf", "She’s wearing an orange scarf and a green coat.", "Bạn ấy quàng khăn cam và mặc áo khoác xanh lá."],
  ].map(([n, clue, vi]) => ({ name: n.startsWith("billy") ? "Billy" : "Rosy", image: img(n), clue, vi }));

  /* magic e: tap to add the e and hear the o say its name */
  const magic = [["hop", "hope"], ["not", "note"], ["rob", "robe"], ["con", "cone"]];

  /* builder rows */
  const PEOPLE = [["Billy", "billy", "He", "he", "Cậu ấy"], ["Rosy", "rosy", "She", "she", "Bạn ấy"]];
  const CLOTHES = [["jeans", "jeans", "quần jin"], ["a shirt", "shirt", "áo sơ mi"], ["boots", "boots", "ủng"], ["a scarf", "scarf", "khăn quàng"]];
  const wearRows = PEOPLE.flatMap(([, key, He, he, heVi], i) => CLOTHES.map(([en, k, vi], j) => ({
    pick: [i, j], image: img(`${key}-${k}`),
    q: `[ask:What] [be:’s] [who:${he}] [key:wearing]?`, qVi: `${heVi} đang mặc gì?`,
    a: `[who:${He}|be:’s] [key:wearing] [plain:${en}].`, aVi: `${heVi} đang ${k === "boots" ? "đi" : k === "scarf" ? "quàng" : "mặc"} ${vi}.`,
  })));
  const HOURS = [["one", 1, "Một"], ["two", 2, "Hai"], ["three", 3, "Ba"], ["four", 4, "Bốn"]];
  const MINS = [["o’clock", "00", "giờ đúng"], ["fifteen", "15", "giờ mười lăm"], ["thirty", "30", "giờ ba mươi"], ["forty-five", "45", "giờ bốn mươi lăm"]];
  const timeRows = HOURS.flatMap(([hw, h, hv], i) => MINS.map(([mw, m, mv], j) => ({
    pick: [i, j], image: clock(h, m),
    q: "[ask:What time] [be:is] [who:it]?", qVi: "Mấy giờ rồi?",
    a: `[who:It|be:’s] [key:${hw}] [plain:${mw}].`, aVi: `${hv} ${mv}.`,
  })));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 88) ---------- */
    {
      id: "1", title: "Clothes", titleVi: "Quần áo", sub: "Six clothes words and a story at the airport", subVi: "Sáu từ về quần áo và một câu chuyện ở sân bay",
      stop: img("scarf"), page: 88, time: "2:00", cols: 3,
      words: [
        w("skirt", "váy ngắn", "skirt", "She’s wearing a red skirt.", "Dì ấy đang mặc váy đỏ.", { say: "skirt" }),
        w("scarf", "khăn quàng", "scarf", "I’m wearing a long scarf.", "Mình đang quàng khăn dài."),
        w("gloves", "găng tay", "gloves", "He’s wearing blue gloves.", "Anh ấy đang đeo găng tay xanh."),
        w("jeans", "quần jin", "jeans", "He’s wearing jeans.", "Cậu ấy đang mặc quần jin."),
        w("boots", "ủng, bốt", "boots", "She’s wearing black boots.", "Dì ấy đang đi ủng đen."),
        w("shirt", "áo sơ mi", "shirt", "He’s wearing a yellow shirt.", "Cậu ấy đang mặc áo sơ mi vàng."),
      ],
      story,
      grammar: { title: "One or two?", titleVi: "Một hay một đôi?", steps: [
        { step: "Step 1 · One · Một món", title: "One thing takes “a”", titleVi: "Một món thì thêm a", formula: "a + skirt / scarf / shirt",
          arrows: [["skirt", "a skirt", "Một chiếc váy → thêm a."], ["scarf", "a scarf", "Một chiếc khăn → thêm a."], ["shirt", "a shirt", "Một chiếc áo → thêm a."]],
          en: "Put a before one thing.", vi: "Thêm a trước một món đồ.", image: img("skirt"),
          examples: [["a skirt", "một chiếc váy"], ["a scarf", "một chiếc khăn"], ["a shirt", "một chiếc áo sơ mi"]] },
        { step: "Step 2 · A pair · Một đôi", title: "Pairs end in “s”", titleVi: "Đồ đôi thì có s", formula: "gloves / jeans / boots",
          arrows: [["glove", "gloves", "Găng tay đi thành đôi → thêm s."], ["boot", "boots", "Ủng đi thành đôi → thêm s."], ["a jeans", "jeans", "jeans luôn có s → không dùng a."]],
          en: "No a before gloves, jeans and boots.", vi: "Không dùng a trước gloves, jeans, boots.", images: [img("gloves"), img("jeans"), img("boots")],
          examples: [["gloves", "đôi găng tay"], ["jeans", "quần jin"], ["boots", "đôi ủng"]] },
        { step: "Step 3 · Say it · Nói", title: "Say what she wears", titleVi: "Nói bạn ấy mặc gì", formula: "She’s + wearing + clothes",
          arrows: [["She is", "She’s", "Viết gọn She is."], ["wear", "wearing", "Đang mặc → thêm -ing."], ["clothes", "a red skirt", "Điền món đồ vào cuối câu."]],
          en: "Use wearing for clothes you have on now.", vi: "Dùng wearing cho đồ đang mặc trên người.", image: img("aunt"),
          examples: [["She’s wearing a red skirt.", "Dì ấy đang mặc váy đỏ."], ["She’s wearing black boots.", "Dì ấy đang đi ủng đen."]] },
      ], slides: [
        { step: 1, image: img("skirt"), top: "One thing", build: [["[plain:a]", "một"], ["[key:skirt]", "chiếc váy"]], vi: "một chiếc váy" },
        { step: 1, image: img("scarf"), line: "[plain:a] [key:scarf]", vi: "một chiếc khăn quàng" },
        { step: 1, image: img("shirt"), ask: { q: "[plain:?] [key:shirt]", a: "[plain:a] [key:shirt]" }, vi: "Một chiếc áo sơ mi, nói sao?", aVi: "một chiếc áo sơ mi" },
        { step: 2, image: img("gloves"), top: "A pair", line: "[key:glove|plain:s]", vi: "găng tay đi thành đôi" },
        { step: 2, images: [img("jeans"), img("boots")], line: "[key:jeans], [key:boot|plain:s]", vi: "không dùng a" },
        { step: 2, bad: "a boots", line: "[key:boots]", vi: "Đôi ủng: không có a." },
        { step: 3, image: img("aunt"), top: "She’s wearing", build: [["[who:She|be:’s]", "dì ấy đang"], ["[key:wearing]", "mặc"], ["[plain:a red skirt].", "váy đỏ"]], vi: "Dì ấy đang mặc váy đỏ." },
        { step: 3, image: img("cousin"), ask: { q: "[who:He|be:’s] [key:wearing] [plain:?]", a: "[who:He|be:’s] [key:wearing] [plain:jeans]." }, vi: "Anh ấy mặc gì?", aVi: "Anh ấy mặc quần jin." },
      ] },
      oops: { wrong: "He’s wearing a boots.", right: "He’s wearing boots.", tip: "Boots are a pair. No “a”.", tipVi: "Ủng là một đôi, không dùng a." },
    },

    /* ---------- Lesson 2 · Grammar: present continuous (page 89) ---------- */
    {
      id: "2", title: "What are you wearing?", titleVi: "Bạn đang mặc gì?", sub: "Ask and answer about you, him and her", subVi: "Hỏi và trả lời về mình, cậu ấy và cô ấy",
      stop: img("rosy-skirt"), page: 89, time: "2:15", cols: 3,
      words: [
        w("What are you wearing?", "Bạn đang mặc gì?", "billy-jeans", "What are you wearing?", "Bạn đang mặc gì?", { tag: "ask" }),
        w("I’m wearing jeans.", "Tớ đang mặc quần jin.", "rosy-jeans", "I’m wearing jeans.", "Tớ đang mặc quần jin.", { tag: "me" }),
        w("What’s he wearing?", "Cậu ấy đang mặc gì?", "billy-boots", "What’s he wearing?", "Cậu ấy đang mặc gì?", { tag: "ask" }),
        w("He’s wearing a yellow shirt.", "Cậu ấy mặc áo sơ mi vàng.", "billy-shirt", "He’s wearing a yellow shirt.", "Cậu ấy đang mặc áo sơ mi vàng.", { tag: "he" }),
        w("What’s she wearing?", "Cô ấy đang mặc gì?", "rosy-scarf", "What’s she wearing?", "Cô ấy đang mặc gì?", { tag: "ask" }),
        w("She’s wearing a blue skirt.", "Cô ấy mặc váy xanh dương.", "rosy-skirt", "She’s wearing a blue skirt.", "Cô ấy đang mặc váy xanh dương.", { tag: "she" }),
      ],
      builder: {
        how: "Pick a friend and some clothes, then tap a sentence to hear it.", howVi: "Chọn một bạn và một món đồ, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: PEOPLE.map(([n, key]) => ({ label: n, image: img(`${key}-jeans`) })) },
          { label: "Clothes", labelVi: "Món đồ", options: CLOTHES.map(([en, k]) => ({ label: en, image: img(k) })) },
        ],
        rows: wearRows,
        legend: [["ask", "What"], ["be", "is (’s)"], ["who", "he / she"], ["key", "wearing"], ["plain", "clothes"]],
      },
      grammar: { title: "Am, is and -ing", titleVi: "am, is và động từ -ing", steps: [
        { step: "Step 1 · Me · Tớ", title: "Say what you wear", titleVi: "Nói mình mặc gì", formula: "I’m + wearing + clothes",
          arrows: [["I am", "I’m", "Viết gọn I am."], ["wear", "wearing", "Đang mặc → thêm -ing."], ["clothes", "jeans", "Điền món đồ."]],
          en: "Say I’m wearing and the clothes.", vi: "Nói I’m wearing rồi đến tên đồ.", image: img("rosy-jeans"),
          examples: [["I’m wearing jeans.", "Tớ đang mặc quần jin."], ["I’m wearing a blue skirt.", "Tớ đang mặc váy xanh dương."]] },
        { step: "Step 2 · You? · Bạn?", title: "Ask your friend", titleVi: "Hỏi bạn đối diện", formula: "What + are + you + wearing?",
          arrows: [["I’m wearing …", "What are you wearing?", "Hỏi → What đứng đầu câu."], ["I am", "are you", "Hỏi bạn → đổi am thành are."], ["jeans", "What", "Chưa biết món gì → dùng What."]],
          en: "Ask What are you wearing?", vi: "Hỏi bạn bằng What are you wearing?", image: img("billy-jeans"),
          examples: [["What are you wearing?", "Bạn đang mặc gì?"], ["I’m wearing boots.", "Tớ đang đi ủng."]] },
        { step: "Step 3 · He, she · Cậu ấy, cô ấy", title: "Ask about him or her", titleVi: "Hỏi về người khác", formula: "What’s + he / she + wearing? → He’s / She’s + wearing + clothes",
          arrows: [["are you", "is he / she", "Một người khác → dùng is."], ["What is", "What’s", "Viết gọn."], ["I’m", "He’s / She’s", "Trả lời về cậu ấy hoặc cô ấy."]],
          en: "Use he for a boy and she for a girl.", vi: "Con trai dùng he, con gái dùng she.", images: [img("billy-shirt"), img("rosy-skirt")],
          examples: [["What’s he wearing?", "Cậu ấy đang mặc gì?"], ["He’s wearing a yellow shirt.", "Cậu ấy đang mặc áo sơ mi vàng."], ["What’s she wearing?", "Cô ấy đang mặc gì?"], ["She’s wearing red pants.", "Cô ấy đang mặc quần đỏ."]] },
        { step: "Step 4 · Colour · Màu", title: "Colour goes first", titleVi: "Màu đứng trước đồ", formula: "a + colour + clothes",
          arrows: [["a skirt", "a blue skirt", "Thêm màu vào giữa a và váy."], ["boots", "black boots", "Đồ đôi: màu đứng trước, không có a."]],
          en: "Say the colour before the clothes.", vi: "Nói màu trước, tên đồ sau.", image: img("rosy-skirt"),
          examples: [["a blue skirt", "một chiếc váy xanh dương"], ["a yellow shirt", "một chiếc áo sơ mi vàng"], ["black boots", "đôi ủng đen"]] },
      ], slides: [
        { step: 1, image: img("rosy-jeans"), top: "Me", build: [["[who:I|be:’m]", "tớ đang"], ["[key:wearing]", "mặc"], ["[plain:jeans].", "quần jin"]], vi: "Tớ đang mặc quần jin." },
        { step: 1, pair: ["I’m", "I am"], vi: "I’m là cách viết ngắn của I am.", say: "I’m. I am." },
        { step: 2, image: img("billy-jeans"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:are]", "đang"], ["[who:you]", "bạn"], ["[key:wearing]?", "mặc"]], vi: "Bạn đang mặc gì?" },
        { step: 2, image: img("billy-boots"), ask: { q: "[ask:What] [be:are] [who:you] [key:wearing]?", a: "[who:I|be:’m] [key:wearing] [plain:boots]." }, vi: "Bạn đang đi gì?", aVi: "Tớ đang đi ủng." },
        { step: 3, image: img("billy-shirt"), top: "A boy: he", line: "[ask:What|be:’s] [who:he] [key:wearing]?", vi: "Cậu ấy mặc gì?" },
        { step: 3, image: img("billy-shirt"), line: "[who:He|be:’s] [key:wearing] [plain:a yellow shirt].", vi: "Cậu ấy mặc áo sơ mi vàng." },
        { step: 3, image: img("rosy-skirt"), top: "A girl: she", line: "[ask:What|be:’s] [who:she] [key:wearing]?", vi: "Cô ấy mặc gì?" },
        { step: 3, image: img("rosy-skirt"), line: "[who:She|be:’s] [key:wearing] [plain:a blue skirt].", vi: "Cô ấy mặc váy xanh dương." },
        { step: 3, bad: "He’s wear jeans.", line: "[who:He|be:’s] [key:wear|plain:ing] [plain:jeans].", vi: "Sau He’s, wear thêm -ing." },
        { step: 4, image: img("rosy-skirt"), top: "Colour first", build: [["[plain:a]", "một"], ["[ask:blue]", "xanh dương"], ["[key:skirt]", "chiếc váy"]], vi: "một chiếc váy xanh dương" },
        { step: 4, image: img("rosy-boots"), ask: { q: "[ask:What|be:’s] [who:she] [key:wearing]?", a: "[who:She|be:’s] [key:wearing] [plain:red boots]." }, vi: "Cô ấy đang đi gì?", aVi: "Cô ấy đang đi ủng đỏ." },
      ] },
      oops: { wrong: "What he is wearing?", right: "What’s he wearing?", tip: "In a question, is goes before he.", tipVi: "Trong câu hỏi, is đứng trước he." },
    },

    /* ---------- Lesson 3 · Song and words: the time (page 90) ---------- */
    {
      id: "3", title: "What time is it?", titleVi: "Mấy giờ rồi?", sub: "Say the time with o’clock, fifteen, thirty and forty-five", subVi: "Nói giờ với o’clock, fifteen, thirty và forty-five",
      stop: clock(2, "00"), page: 90, time: "2:30", cols: 4,
      words: [
        w("two o’clock", "hai giờ (2:00)", clock(2, "00"), "It’s two o’clock.", "Hai giờ đúng.", { fit: true }),
        w("two fifteen", "hai giờ mười lăm (2:15)", clock(2, "15"), "It’s two fifteen.", "Hai giờ mười lăm.", { fit: true }),
        w("two thirty", "hai giờ ba mươi (2:30)", clock(2, "30"), "It’s two thirty.", "Hai giờ ba mươi.", { fit: true }),
        w("two forty-five", "hai giờ bốn mươi lăm (2:45)", clock(2, "45"), "It’s two forty-five.", "Hai giờ bốn mươi lăm.", { fit: true }),
      ],
      chant,
      builder: {
        how: "Pick the hour and the minutes to set the clock, then tap a sentence to hear it.", howVi: "Chọn giờ và phút để chỉnh đồng hồ, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Hour", labelVi: "Giờ", options: HOURS.map(([hw]) => ({ label: hw })) },
          { label: "Minutes", labelVi: "Phút", options: MINS.map(([mw]) => ({ label: mw })) },
        ],
        rows: timeRows,
        legend: [["ask", "What time"], ["be", "is (’s)"], ["who", "it"], ["key", "hour"], ["plain", "minutes"]],
      },
      grammar: { title: "Telling the time", titleVi: "Cách nói giờ", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask the time", titleVi: "Hỏi giờ", formula: "What time + is + it? → It’s + time",
          arrows: [["It is two.", "What time is it?", "Hỏi giờ → What time đứng đầu."], ["It is", "It’s", "Viết gọn khi trả lời."]],
          en: "Ask What time is it?", vi: "Hỏi giờ bằng What time is it?", image: clock(2, "00"), fit: true,
          examples: [["What time is it?", "Mấy giờ rồi?"], ["It’s two o’clock.", "Hai giờ đúng."]] },
        { step: "Step 2 · :00 · Giờ đúng", title: "The long hand on 12", titleVi: "Kim dài chỉ số 12", formula: "It’s + hour + o’clock",
          arrows: [["2:00", "two", "Đọc số giờ trước."], ["two", "two o’clock", "Giờ đúng → thêm o’clock."]],
          en: "Say o’clock only for the full hour.", vi: "Chỉ dùng o’clock khi giờ đúng.", image: clock(2, "00"), fit: true,
          examples: [["It’s two o’clock.", "Hai giờ đúng."], ["It’s four o’clock.", "Bốn giờ đúng."]] },
        { step: "Step 3 · :15 :30 :45 · Giờ và phút", title: "Say two numbers", titleVi: "Đọc hai số", formula: "It’s + hour + minutes",
          arrows: [["2:15", "two fifteen", "Đọc giờ trước, phút sau."], ["2:30", "two thirty", "30 phút là thirty."], ["2:45", "two forty-five", "45 phút là forty-five."]],
          en: "Say the hour, then the minutes.", vi: "Đọc giờ trước rồi đến phút.", images: [clock(2, "15"), clock(2, "30"), clock(2, "45")], fit: true,
          examples: [["It’s two fifteen.", "Hai giờ mười lăm."], ["It’s two thirty.", "Hai giờ ba mươi."], ["It’s two forty-five.", "Hai giờ bốn mươi lăm."]] },
      ], slides: [
        { step: 1, image: clock(2, "00"), top: "Ask", build: [["[ask:What time]", "mấy giờ"], ["[be:is]", "thì"], ["[who:it]?", "trời"]], vi: "Mấy giờ rồi?" },
        { step: 1, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 2, image: clock(2, "00"), top: "o’clock", build: [["[who:It|be:’s]", "bây giờ là"], ["[key:two]", "hai"], ["[plain:o’clock].", "giờ đúng"]], vi: "Hai giờ đúng." },
        { step: 2, image: clock(4, "00"), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:four] [plain:o’clock]." }, vi: "Mấy giờ rồi?", aVi: "Bốn giờ đúng." },
        { step: 3, image: clock(2, "15"), top: "Fifteen", line: "[who:It|be:’s] [key:two] [plain:fifteen].", vi: "Hai giờ mười lăm." },
        { step: 3, image: clock(2, "30"), top: "Thirty", line: "[who:It|be:’s] [key:two] [plain:thirty].", vi: "Hai giờ ba mươi." },
        { step: 3, image: clock(2, "45"), top: "Forty-five", line: "[who:It|be:’s] [key:two] [plain:forty-five].", vi: "Hai giờ bốn mươi lăm." },
        { step: 3, bad: "It’s two thirty o’clock.", line: "[who:It|be:’s] [key:two] [plain:thirty].", vi: "Đã có phút thì bỏ o’clock." },
        { step: 3, image: clock(3, "45"), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:three] [plain:forty-five]." }, vi: "Mấy giờ rồi?", aVi: "Ba giờ bốn mươi lăm." },
      ] },
      oops: { wrong: "It’s two fifteen o’clock.", right: "It’s two fifteen.", tip: "o’clock is only for the full hour.", tipVi: "o’clock chỉ dùng cho giờ đúng." },
    },

    /* ---------- Lesson 4 · Phonics: magic e (page 91) ---------- */
    {
      id: "4", title: "Magic e", titleVi: "Chữ e thần kỳ", sub: "The e at the end makes o say its name", subVi: "Chữ e cuối từ làm chữ o đọc thành âm dài",
      stop: img("bone"), page: 91, time: "2:45", cols: 3,
      words: [
        w("nose", "cái mũi", "nose", "This is a nose.", "Đây là cái mũi."),
        w("rope", "sợi dây thừng", "rope", "This is a rope.", "Đây là sợi dây thừng."),
        w("stone", "hòn đá", "stone", "This is a stone.", "Đây là hòn đá."),
        w("bone", "khúc xương", "bone", "What’s this? It’s a bone.", "Đây là gì? Đó là khúc xương."),
        w("home", "nhà", "home", "Let’s go home.", "Mình về nhà thôi."),
      ],
      magic,
      grammar: { title: "The long o", titleVi: "Âm o dài", steps: [
        { step: "Step 1 · o_e · Chữ e cuối", title: "Magic e", titleVi: "Chữ e thần kỳ", formula: "o + letter + e → long o",
          arrows: [["o", "o_e", "Thêm e ở cuối, cách một chữ cái."], ["e", "(im lặng)", "Chữ e không đọc."], ["o", "“ô-u”", "Chữ o đọc đúng tên của nó."]],
          en: "The e is quiet and o says its name.", vi: "Chữ e im lặng, chữ o đọc là /oʊ/.", image: img("rope"),
          examples: [["rope", "sợi dây"], ["bone", "khúc xương"], ["nose", "cái mũi"]] },
        { step: "Step 2 · Change · Đổi âm", title: "hop becomes hope", titleVi: "hop thành hope", formula: "hop + e → hope",
          arrows: [["hop", "hope", "Thêm e → o dài."], ["not", "note", "Thêm e → o dài."]],
          en: "Add e and the sound changes.", vi: "Thêm e thì âm đổi.", image: img("home"),
          examples: [["hop, hope", "nhảy, hi vọng"], ["not, note", "không, ghi chú"]] },
        { step: "Step 3 · Ask · Hỏi", title: "What’s this?", titleVi: "Đây là gì?", formula: "What’s + this? → It’s + a + thing",
          arrows: [["This is a bone.", "What’s this?", "Hỏi → What’s đứng đầu."], ["This is", "It’s", "Trả lời bằng It’s."]],
          en: "Ask What’s this? Answer It’s a …", vi: "Hỏi What’s this? Trả lời It’s a …", image: img("bone"),
          examples: [["What’s this? It’s a bone.", "Đây là gì? Đó là khúc xương."], ["What’s this? It’s a stone.", "Đây là gì? Đó là hòn đá."]] },
      ], slides: [
        { step: 1, image: img("rope"), top: "Magic e", build: [["[plain:r]", "r"], ["[key:o]", "ô-u"], ["[plain:p]", "p"], ["[ask:e]", "im lặng"]], vi: "rope: sợi dây thừng" },
        { step: 1, images: [img("nose"), img("bone")], line: "[plain:n|key:o|plain:s|ask:e], [plain:b|key:o|plain:n|ask:e]", vi: "cái mũi, khúc xương" },
        { step: 1, images: [img("stone"), img("home")], line: "[plain:st|key:o|plain:n|ask:e], [plain:h|key:o|plain:m|ask:e]", vi: "hòn đá, nhà" },
        { step: 2, pair: ["hop", "hope"], vi: "thêm e → âm o dài", say: "hop. hope." },
        { step: 2, pair: ["not", "note"], vi: "thêm e → âm o dài", say: "not. note." },
        { step: 2, ask: { q: "[plain:rob] + [ask:e] → ?", a: "[plain:r|key:o|plain:b|ask:e]" }, vi: "Thêm e vào rob được từ gì?", aVi: "robe: áo choàng" },
        { step: 3, image: img("bone"), top: "Ask", line: "[ask:What|be:’s] [who:this]?", line2: "[who:It|be:’s] [plain:a] [key:bone].", vi: "Đó là khúc xương." },
        { step: 3, image: img("stone"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:stone]." }, vi: "Đây là gì?", aVi: "Đó là hòn đá." },
      ] },
      oops: { wrong: "I can smell with my nos.", right: "I can smell with my nose.", tip: "nose ends with a quiet e.", tipVi: "nose có chữ e im lặng ở cuối." },
    },

    /* ---------- Lesson 5 · Reading: At the airport (page 92) ---------- */
    {
      id: "5", title: "At the airport", titleVi: "Ở sân bay", sub: "Read a poem and find who is wearing what", subVi: "Đọc bài thơ và tìm xem ai mặc gì",
      stop: img("plane"), page: 92, time: "3:00", cols: 3,
      words: [
        w("airport", "sân bay", "airport", "I’m at the airport.", "Mình đang ở sân bay.", { scene: true }),
        w("plane", "máy bay", "plane", "The plane is here.", "Máy bay đến rồi."),
        w("suitcase", "va li", "suitcase", "My suitcase is big.", "Va li của mình to."),
        w("grandma", "bà", "grandma", "Billy’s grandma is wearing a green coat.", "Bà của Billy mặc áo khoác xanh lá."),
        w("aunt", "dì, cô", "aunt", "Billy’s aunt is wearing a red skirt.", "Dì của Billy mặc váy đỏ."),
        w("cousin", "anh chị em họ", "cousin", "His cousin is wearing jeans.", "Anh họ của cậu ấy mặc quần jin."),
      ],
      poem,
      grammar: { title: "Whose is it?", titleVi: "Của ai?", steps: [
        { step: "Step 1 · ’s · Của", title: "Billy’s aunt", titleVi: "Dì của Billy", formula: "name + ’s + person",
          arrows: [["Billy", "Billy’s", "Thêm ’s sau tên."], ["aunt", "Billy’s aunt", "Người thân đứng sau."]],
          en: "Add ’s to show whose family it is.", vi: "Thêm ’s để nói người nhà của ai.", image: img("aunt"),
          examples: [["Billy’s aunt is wearing a red skirt.", "Dì của Billy mặc váy đỏ."], ["Billy’s grandma is wearing a green coat.", "Bà của Billy mặc áo khoác xanh lá."]] },
        { step: "Step 2 · His, her · Của cậu ấy, cô ấy", title: "his or her?", titleVi: "his hay her?", formula: "his / her + person",
          arrows: [["Billy’s", "his", "Billy là con trai → his."], ["Rosy’s", "her", "Rosy là con gái → her."]],
          en: "Use his for a boy and her for a girl.", vi: "Con trai dùng his, con gái dùng her.", image: img("cousin"),
          examples: [["His cousin is wearing jeans.", "Anh họ của cậu ấy mặc quần jin."], ["Her scarf is orange.", "Khăn của bạn ấy màu cam."]] },
        { step: "Step 3 · Who? · Ai?", title: "Who is it?", titleVi: "Đó là ai?", formula: "Who + is + it? → It’s + name",
          arrows: [["It’s Leo.", "Who is it?", "Hỏi người → dùng Who."], ["Leo", "It’s Leo.", "Trả lời bằng It’s."]],
          en: "Ask Who is it? to guess a person.", vi: "Hỏi Who is it? để đoán người.", image: img("cousin"),
          examples: [["Who is it?", "Đó là ai?"], ["It’s Billy’s cousin.", "Đó là anh họ của Billy."]] },
      ], slides: [
        { step: 1, image: img("aunt"), top: "Billy’s", build: [["[who:Billy|be:’s]", "của Billy"], ["[key:aunt]", "dì"]], vi: "dì của Billy" },
        { step: 1, image: img("grandma"), ask: { q: "[who:Billy] + [key:grandma]", a: "[who:Billy|be:’s] [key:grandma]" }, vi: "Bà của Billy, nói sao?", aVi: "bà của Billy" },
        { step: 2, image: img("cousin"), top: "A boy: his", line: "[who:His] [key:cousin] [be:is] [plain:wearing jeans].", vi: "Anh họ của cậu ấy mặc quần jin." },
        { step: 2, image: img("rosy-scarf"), top: "A girl: her", line: "[who:Her] [key:scarf] [be:is] [plain:orange].", vi: "Khăn của bạn ấy màu cam." },
        { step: 3, image: img("cousin"), top: "Guess", build: [["[ask:Who]", "ai"], ["[be:is]", "là"], ["[who:it]?", "đó"]], vi: "Đó là ai?" },
        { step: 3, image: img("aunt"), ask: { q: "[who:She|be:’s] [key:wearing] [plain:a red skirt]. [ask:Who] [be:is] [who:it]?", a: "[who:It|be:’s] [plain:Billy’s aunt]." }, vi: "Cô ấy mặc váy đỏ. Là ai?", aVi: "Là dì của Billy." },
      ] },
      oops: { wrong: "Her cousin is wearing jeans. (Billy)", right: "His cousin is wearing jeans.", tip: "Billy is a boy, so say his.", tipVi: "Billy là con trai nên dùng his." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 93) ---------- */
    {
      id: "6", title: "Who is it?", titleVi: "Đó là ai?", sub: "Guess the person, say the time, write about your clothes", subVi: "Đoán người, nói giờ, viết về quần áo của em",
      stop: img("rosy-boots"), page: 93, time: "3:15", cols: 4,
      words: [
        w("green boots", "đôi ủng xanh lá", "billy-boots", "He’s wearing green boots.", "Cậu ấy đi ủng xanh lá."),
        w("a purple scarf", "khăn quàng tím", "billy-scarf", "He’s wearing a purple scarf.", "Cậu ấy quàng khăn tím."),
        w("red boots", "đôi ủng đỏ", "rosy-boots", "She’s wearing red boots.", "Bạn ấy đi ủng đỏ."),
        w("an orange scarf", "khăn quàng cam", "rosy-scarf", "She’s wearing an orange scarf.", "Bạn ấy quàng khăn cam."),
      ],
      guess: travellers,
      grammar: { title: "Write about your clothes", titleVi: "Viết về quần áo của em", steps: [
        { step: "Step 1 · Time · Giờ", title: "Start with the time", titleVi: "Bắt đầu bằng giờ", formula: "It’s + time + .",
          arrows: [["2:30", "two thirty", "Đọc giờ bằng chữ."], ["two thirty", "It’s two thirty.", "Viết hoa chữ I, chấm cuối câu."]],
          en: "Write the time first.", vi: "Viết giờ trước.", image: clock(2, "30"), fit: true,
          examples: [["It’s two thirty.", "Hai giờ ba mươi."]] },
        { step: "Step 2 · Clothes · Đồ", title: "Then your clothes", titleVi: "Rồi đến quần áo", formula: "I’m + wearing + clothes + and + clothes",
          arrows: [["jeans", "jeans and a shirt", "Hai món → nối bằng and."], ["i’m", "I’m", "Chữ I luôn viết hoa."]],
          en: "Join two things with and.", vi: "Nối hai món đồ bằng and.", image: img("billy-shirt"),
          examples: [["I’m wearing jeans and a shirt.", "Tớ mặc quần jin và áo sơ mi."]] },
        { step: "Step 3 · Two questions · Hai câu hỏi", title: "Ask both", titleVi: "Hỏi cả hai", formula: "What time is it? + What’s she wearing?",
          arrows: [["time", "What time is it?", "Hỏi giờ."], ["clothes", "What’s she wearing?", "Hỏi quần áo."]],
          en: "Ask about the time and the clothes.", vi: "Hỏi về giờ và quần áo.", image: img("rosy-skirt"),
          examples: [["What’s she wearing? She’s wearing a skirt.", "Cô ấy mặc gì? Cô ấy mặc váy."], ["What time is it? It’s two fifteen.", "Mấy giờ? Hai giờ mười lăm."]] },
      ], slides: [
        { step: 1, image: clock(2, "30"), top: "Time first", build: [["[who:It|be:’s]", "bây giờ là"], ["[key:two thirty].", "hai giờ ba mươi"]], vi: "Hai giờ ba mươi." },
        { step: 2, image: img("billy-shirt"), top: "And", build: [["[who:I|be:’m] [key:wearing]", "tớ đang mặc"], ["[plain:shorts]", "quần soóc"], ["[ask:and]", "và"], ["[plain:a shirt].", "áo sơ mi"]], vi: "Tớ mặc quần soóc và áo sơ mi." },
        { step: 2, bad: "i’m wearing jeans", line: "[who:I|be:’m] [key:wearing] [plain:jeans].", vi: "Viết hoa chữ I và chấm cuối câu." },
        { step: 3, image: img("rosy-skirt"), top: "Clothes?", line: "[ask:What|be:’s] [who:she] [key:wearing]?", line2: "[who:She|be:’s] [key:wearing] [plain:a skirt].", vi: "Cô ấy mặc váy." },
        { step: 3, image: clock(2, "15"), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:two] [plain:fifteen]." }, vi: "Mấy giờ rồi?", aVi: "Hai giờ mười lăm." },
      ] },
      oops: { wrong: "i’m wearing gloves and boots", right: "I’m wearing gloves and boots.", tip: "Capital I, full stop at the end.", tipVi: "Viết hoa chữ I, có dấu chấm cuối câu." },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["3", 0], ["4", 1], ["4", 2], ["4", 3], ["5", 1], ["5", 2]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a scarf", options: ["a scarf", "a skirt", "a shirt"], image: "assets/img/scarf.webp", hint: "You wear it round your neck." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What are they?", answer: "gloves", options: ["gloves", "boots", "jeans"], image: "assets/img/gloves.webp", hint: "You wear them on your hands." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What are they?", answer: "boots", options: ["boots", "gloves", "jeans"], image: "assets/img/boots.webp", hint: "You wear them on your feet." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a skirt", options: ["a skirt", "a shirt", "a scarf"], image: "assets/img/skirt.webp", hint: "Aunt May’s is red." },
    { id: "l1-05", lesson: "1", mode: "tf", prompt: "True or False: These are jeans.", answer: "True", image: "assets/img/jeans.webp", hint: "Look at the legs." },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: This is a skirt.", answer: "False", image: "assets/img/shirt.webp", hint: "It has sleeves." },
    { id: "l1-07", lesson: "1", mode: "blank", prompt: "Put the letters in order: a c f s r", answer: "scarf", accept: ["scarf"], image: "assets/img/scarf.webp", hint: "It starts with s." },
    { id: "l1-08", lesson: "1", mode: "blank", prompt: "Put the letters in order: v g e s o l", answer: "gloves", accept: ["gloves"], image: "assets/img/gloves.webp", hint: "It starts with g." },
    { id: "l1-09", lesson: "1", mode: "blank", prompt: "Put the letters in order: a n s j e", answer: "jeans", accept: ["jeans"], image: "assets/img/jeans.webp", hint: "It starts with j." },
    { id: "l1-10", lesson: "1", mode: "blank", prompt: "Put the letters in order: o s o b t", answer: "boots", accept: ["boots"], image: "assets/img/boots.webp", hint: "It starts with b." },
    { id: "l1-11", lesson: "1", mode: "blank", prompt: "Put the letters in order: r t h i s", answer: "shirt", accept: ["shirt"], image: "assets/img/shirt.webp", hint: "It starts with s." },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "Put the letters in order: t r k s i", answer: "skirt", accept: ["skirt"], image: "assets/img/skirt.webp", hint: "It starts with s." },
    { id: "l1-13", lesson: "1", mode: "mc", prompt: "What is Aunt May wearing?", passage: "Grandma: It’s two o’clock. Aunt May’s plane is here. Billy: What’s she wearing, Grandma? Grandma: She’s wearing a red skirt and black boots.", answer: "a red skirt and black boots", options: ["a red skirt and black boots", "jeans and a scarf", "a yellow shirt"], hint: "Read what Grandma says." },
    { id: "l1-14", lesson: "1", mode: "tf", prompt: "True or False: The woman in jeans is Aunt May.", passage: "Billy: Look! Is that Aunt May? Grandma: No, it isn’t. That woman is wearing jeans.", answer: "False", image: "assets/img/story-2.webp", hint: "Read what Grandma says." },
    { id: "l1-15", lesson: "1", mode: "mc", prompt: "What does Leo have?", passage: "Billy: What are you wearing, Leo? Leo: I’m wearing my new blue gloves! Billy: Cool! Let’s go home.", answer: "new blue gloves", options: ["new blue gloves", "a new scarf", "new boots"], hint: "Read what Leo says." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What ___ you wearing?", answer: "are", options: ["are", "is", "am"] },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "I ___ wearing jeans.", answer: "am", options: ["am", "is", "are"], image: "assets/img/rosy-jeans.webp", hint: "Use am with I." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What’s he wearing?", answer: "He’s wearing a yellow shirt.", options: ["He’s wearing a yellow shirt.", "She’s wearing a yellow shirt.", "I’m wearing a yellow shirt."], image: "assets/img/billy-shirt.webp", hint: "A boy: he." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "What’s she wearing?", answer: "She’s wearing a blue skirt.", options: ["She’s wearing a blue skirt.", "He’s wearing a blue skirt.", "She’s wearing blue jeans."], image: "assets/img/rosy-skirt.webp", hint: "Look at the clothes." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "He’s ___ green boots.", answer: "wearing", options: ["wearing", "wear", "wears"], image: "assets/img/billy-boots.webp", hint: "He’s + -ing." },
    { id: "l2-06", lesson: "2", mode: "tf", prompt: "True or False: She’s wearing a pink sweater.", answer: "True", image: "assets/img/rosy-jeans.webp", hint: "Look at the top." },
    { id: "l2-07", lesson: "2", mode: "tf", prompt: "True or False: He’s wearing a skirt.", answer: "False", image: "assets/img/billy-jeans.webp", hint: "He is wearing jeans." },
    { id: "l2-08", lesson: "2", mode: "tf", prompt: "True or False: She’s wearing red boots.", answer: "True", image: "assets/img/rosy-boots.webp", hint: "Look at the feet." },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "It’s cold. Billy has a ___ on.", answer: "scarf", image: "assets/img/billy-scarf.webp", hint: "It’s purple.", accept: ["scarf"] },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "What’s ___ wearing? (a girl)", answer: "she", accept: ["she", "She"], image: "assets/img/rosy-shirt.webp", hint: "A girl." },
    { id: "l2-11", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "What are you wearing?", words: ["What", "are", "you", "wearing?"], hint: "Start with What." },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She’s wearing a blue skirt.", words: ["She’s", "wearing", "a", "blue", "skirt."], image: "assets/img/rosy-skirt.webp", hint: "Start with She’s." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s two o’clock.", options: ["It’s two o’clock.", "It’s two thirty.", "It’s two fifteen."], image: "assets/img/clock-2-00.svg", hint: "The long hand is on 12." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s two fifteen.", options: ["It’s two fifteen.", "It’s two forty-five.", "It’s two o’clock."], image: "assets/img/clock-2-15.svg", hint: "The long hand is on 3." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s two thirty.", options: ["It’s two thirty.", "It’s two fifteen.", "It’s two forty-five."], image: "assets/img/clock-2-30.svg", hint: "The long hand is on 6." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s two forty-five.", options: ["It’s two forty-five.", "It’s two thirty.", "It’s two o’clock."], image: "assets/img/clock-2-45.svg", hint: "The long hand is on 9." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s four o’clock.", options: ["It’s four o’clock.", "It’s three o’clock.", "It’s two o’clock."], image: "assets/img/clock-4-00.svg", hint: "Look at the short hand." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What time is it?", answer: "It’s one thirty.", options: ["It’s one thirty.", "It’s three thirty.", "It’s one fifteen."], image: "assets/img/clock-1-30.svg", hint: "The short hand is just past 1." },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: It’s two o’clock.", answer: "False", image: "assets/img/clock-2-30.svg", hint: "The long hand is on 6." },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: It’s two forty-five.", answer: "True", image: "assets/img/clock-2-45.svg", hint: "The long hand is on 9." },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "The minutes: 15. Put the letters in order: i e t f e n f", answer: "fifteen", accept: ["fifteen"], hint: "It starts with f." },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "Put the letters in order: i h r y t t", answer: "thirty", accept: ["thirty"], hint: "It starts with t." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "Put the letters in order: k l o c c", answer: "clock", accept: ["clock"], hint: "It tells the time." },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What time is it?", words: ["What", "time", "is", "it?"], hint: "Start with What." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "It’s a bone.", options: ["It’s a bone.", "It’s a stone.", "It’s a rope."], image: "assets/img/bone.webp", hint: "A dog likes it." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "It’s a rope.", options: ["It’s a rope.", "It’s a nose.", "It’s a home."], image: "assets/img/rope.webp", hint: "You can skip with it." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "It’s a stone.", options: ["It’s a stone.", "It’s a bone.", "It’s a nose."], image: "assets/img/stone.webp", hint: "It is hard and grey." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has a long o?", answer: "nose", options: ["nose", "not", "hop"], hint: "Look for the e at the end." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "hop + e = ?", answer: "hope", options: ["hope", "hoe", "hopp"], hint: "Add e at the end." },
    { id: "l4-06", lesson: "4", mode: "tf", prompt: "True or False: This is a home.", answer: "True", image: "assets/img/home.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Do we say the last e in “rope”?", answer: "No, it’s quiet.", options: ["No, it’s quiet.", "Yes, we do."], image: "assets/img/rope.webp" },
    { id: "l4-08", lesson: "4", mode: "blank", prompt: "Put the letters in order: e o t n s", answer: "stone", accept: ["stone", "notes"], image: "assets/img/stone.webp", hint: "It starts with s." },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Put the letters in order: e b n o", answer: "bone", accept: ["bone"], image: "assets/img/bone.webp", hint: "It starts with b." },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Put the letters in order: e n o s", answer: "nose", accept: ["nose"], image: "assets/img/nose.webp", hint: "It is on your face." },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Put the letters in order: m o e h", answer: "home", accept: ["home"], image: "assets/img/home.webp", hint: "You live there." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Put the letters in order: o e r p", answer: "rope", accept: ["rope"], image: "assets/img/rope.webp", hint: "It starts with r." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Where are Billy and Grandma?", passage: "It’s two o’clock. The plane is here. I’m at the airport, too.", answer: "at the airport", options: ["at the airport", "at school", "at home"], hint: "Read the second sentence." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What is Billy’s aunt wearing?", passage: "My aunt is wearing a red skirt and boots that are black and new.", answer: "a red skirt and black boots", options: ["a red skirt and black boots", "jeans and a yellow shirt", "a green coat"], hint: "Look for “aunt”." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What is his cousin wearing?", passage: "My cousin’s wearing long blue jeans and a shirt as yellow as can be.", answer: "jeans and a yellow shirt", options: ["jeans and a yellow shirt", "a red skirt", "black boots"], hint: "Look for “cousin”." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What time is it?", passage: "It’s two o’clock. The plane is here. I’m at the airport, too.", answer: "two thirty", options: ["two thirty", "two o’clock", "two fifteen"], hint: "Read the first sentence." },
    { id: "l5-05", lesson: "5", mode: "tf", prompt: "True or False: The plane is here.", passage: "It’s two o’clock. The plane is here. I’m at the airport, too.", answer: "True", image: "assets/img/plane.webp", hint: "Read the second sentence." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "It’s big and you put clothes in it. What is it?", answer: "a suitcase", options: ["a suitcase", "a plane", "a scarf"], image: "assets/img/suitcase.webp", hint: "You take it on a trip." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "___ aunt is wearing a red skirt.", answer: "Billy’s", options: ["Billy’s", "Billy", "Billys"], image: "assets/img/aunt.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Billy is a boy. ___ cousin is wearing jeans.", answer: "His", options: ["His", "Her", "He"], image: "assets/img/cousin.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "Why is Billy wearing a big purple scarf?", passage: "I’m wearing my big purple scarf, so they can all see me!", answer: "so they can see him", options: ["so they can see him", "because he is cold", "for his cousin"], hint: "Read the last words." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "What are Aunt May’s boots like?", passage: "My aunt is wearing a red skirt and boots that are black and new.", answer: "black and new", options: ["black and new", "red and old", "long and blue"], image: "assets/img/boots.webp", hint: "Read the last words." },
    { id: "l5-11", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I’m at the airport.", words: ["I’m", "at", "the", "airport."], image: "assets/img/airport.webp", hint: "Start with I’m." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Who is wearing green boots?", passage: "Billy is wearing a yellow shirt and green boots. Rosy is wearing red boots and a yellow coat.", answer: "Billy", options: ["Billy", "Rosy", "Grandma"], hint: "Find the words green boots." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What is she wearing?", answer: "an orange scarf", options: ["an orange scarf", "a purple scarf", "red boots"], image: "assets/img/rosy-scarf.webp", hint: "Look at her neck." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "She’s wearing a blue ___.", answer: "skirt", options: ["skirt", "boots", "gloves"], image: "assets/img/rosy-skirt.webp" },
    { id: "l6-04", lesson: "6", mode: "tf", prompt: "True or False: He’s wearing a purple scarf.", answer: "True", image: "assets/img/billy-scarf.webp", hint: "Look at his neck." },
    { id: "l6-05", lesson: "6", mode: "tf", prompt: "True or False: She’s wearing a yellow coat.", answer: "True", image: "assets/img/rosy-boots.webp", hint: "Look at her coat." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "What colour is Rosy’s skirt?", passage: "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt. At two thirty, it’s snowing. Rosy puts on her gloves on her hands and her boots for the snow. At two forty-five, she goes home.", answer: "blue", options: ["blue", "white", "red"], hint: "Read the second sentence." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "What does Rosy put on her hands?", passage: "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt. At two thirty, it’s snowing. Rosy puts on her gloves on her hands and her boots for the snow. At two forty-five, she goes home.", answer: "gloves", options: ["gloves", "boots", "a scarf"], hint: "Read about two thirty." },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "When does Rosy go home?", passage: "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt. At two thirty, it’s snowing. Rosy puts on her gloves on her hands and her boots for the snow. At two forty-five, she goes home.", answer: "at two forty-five", options: ["at two forty-five", "at two thirty", "at eight o’clock"], hint: "Read the last sentence." },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "It’s snowing. Rosy wears her ___ on her feet.", passage: "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt. At two thirty, it’s snowing. Rosy puts on her gloves on her hands and her boots for the snow. At two forty-five, she goes home.", answer: "boots", accept: ["boots"], hint: "A pair for your feet." },
    { id: "l6-10", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I’m wearing jeans and a shirt.", words: ["I’m", "wearing", "jeans", "and", "a", "shirt."], image: "assets/img/billy-shirt.webp", hint: "Start with I’m." },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It’s two thirty.", words: ["It’s", "two", "thirty."], image: "assets/img/clock-2-30.svg", hint: "Start with It’s." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one do you wear on your hands?", answer: "gloves", options: ["gloves", "boots", "jeans"], image: "assets/img/gloves.webp", hint: "Lesson 1." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "What ___ is it? It’s two o’clock.", answer: "time", options: ["time", "clock", "hour"], image: "assets/img/clock-2-00.svg", hint: "Lesson 3." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Which two words have the long o sound?", answer: "bone and home", options: ["bone and home", "bone and hop", "home and not"] },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "What’s she wearing?", answer: "She’s wearing red boots.", options: ["She’s wearing red boots.", "She’s wear red boots.", "She wearing red boots."], image: "assets/img/rosy-boots.webp", hint: "She’s + -ing." },
    { id: "mx-05", lesson: "mix", mode: "blank", prompt: "___ is she? She’s Billy’s aunt.", answer: "Who", image: "assets/img/aunt.webp", accept: ["Who"] },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "He’s wearing a yellow shirt.", words: ["He’s", "wearing", "a", "yellow", "shirt."], image: "assets/img/billy-shirt.webp", hint: "Start with He’s." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit11-two-oclock-airport", title: "Two O’Clock Airport", titleWords: ["Two O’Clock", "Airport"], course: "Family and Friends 2 · Unit 11", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a little airport at two o’clock: Billy waits for Aunt May, and each lesson is a flight on the departures board",
      navigation: "a split-flap departures board, one flight time and gate number per lesson; then the suitcase, the help desk and the games",
      signature: "word luggage tags, grammar on boarding passes, a clock the child sets, a magic e machine, Who is it?, and a suitcase that packs one item per right answer",
      fonts: ["Paytone One", "Signika", "Chakra Petch"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["departures board flaps", "luggage tags", "boarding passes", "suitcase stickers"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A bright airport hall with a big clock, a plane outside the window, and Billy and Grandma waiting with a suitcase",
      line: "Read the clothes, tell the time and find Aunt May.", lineVi: "Đọc tên quần áo, xem giờ và tìm dì May.", start: "Go to Gate 1", focus: "70% 50%" },
    guide: { name: "Billy", image: img("billy"), alt: "Billy in a purple scarf, holding a small suitcase",
      hello: "Hi, I’m Billy! Help me pack my suitcase.", helloVi: "Chào, mình là Billy! Giúp mình xếp va li nhé." },
    lessons,
    final: {
      intro: "The plane leaves soon. Answer a question to pack each thing into the suitcase.",
      introVi: "Máy bay sắp cất cánh. Trả lời đúng để xếp từng món vào va li.",
      summary: [
        { lesson: "Clothes", lessonVi: "Quần áo", cue: "What’s she wearing?", cueVi: "Cô ấy mặc gì?", reply: "She’s wearing a red skirt and black boots.", replyVi: "Cô ấy mặc váy đỏ và đi ủng đen.", key: "a skirt · boots", keyVi: "một món dùng a, đồ đôi thì không" },
        { lesson: "What are you wearing?", lessonVi: "Bạn đang mặc gì?", cue: "What are you wearing?", cueVi: "Bạn đang mặc gì?", reply: "I’m wearing jeans.", replyVi: "Tớ đang mặc quần jin.", key: "I’m / He’s / She’s + wearing", keyVi: "đang mặc" },
        { lesson: "What time is it?", lessonVi: "Mấy giờ rồi?", cue: "What time is it?", cueVi: "Mấy giờ rồi?", reply: "It’s two forty-five.", replyVi: "Hai giờ bốn mươi lăm.", key: "o’clock · fifteen · thirty · forty-five", keyVi: "giờ đúng, 15, 30, 45" },
        { lesson: "Magic e", lessonVi: "Chữ e thần kỳ", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a bone.", replyVi: "Đó là khúc xương.", key: "o_e: nose, rope, stone, bone, home", keyVi: "âm o dài" },
        { lesson: "At the airport", lessonVi: "Ở sân bay", cue: "What is his cousin wearing?", cueVi: "Anh họ cậu ấy mặc gì?", reply: "His cousin is wearing jeans.", replyVi: "Anh họ cậu ấy mặc quần jin.", key: "Billy’s aunt · his cousin", keyVi: "người nhà của ai" },
        { lesson: "Who is it?", lessonVi: "Đó là ai?", cue: "He’s wearing green boots. Who is it?", cueVi: "Cậu ấy đi ủng xanh. Là ai?", reply: "It’s Billy!", replyVi: "Là Billy!", key: "It’s … I’m wearing …", keyVi: "viết giờ rồi viết quần áo" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "suitcase",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} things packed", boardVi: "Đã xếp {n}/{total} món",
      got: "Packed: {word}!", gotVi: "Đã xếp vào va li: {vi}!",
      all: "The suitcase is full. Have a good trip!", allVi: "Va li đầy rồi. Chúc chuyến đi vui vẻ!",
      some: "Keep going: there is more to pack.", someVi: "Tiếp tục nào: còn đồ chưa xếp.",
      again: "Unpack and play again", againVi: "Dỡ đồ và chơi lại",
      how: "Answer the question. A right answer packs the next thing.",
      finish: "Ready to fly!", cheerAll: "Great packing!", cheerSome: "Nice work!",
    },
    questions: QUESTIONS,
  };
})();
