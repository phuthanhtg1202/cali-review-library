/* Gate 8, Family and Friends 4 Unit 8 “How much time do we have?” (Student Book pages 64–69).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/terminal.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 4 Unit 8), which lists each lesson's words,
   grammar, song title, phonics and reading topic. The Student Book copy we had could not be read, so the story, the
   song-topic words, the letter, the listening people and the extra phonics words are our own; the song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one boarding pass at the gate: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#123c3f", accent1: "#ffb627", accent2: "#e4572e", accent3: "#7cc6fe", accent4: "#23867a", paper: "#f4f1ea", ink: "#14213d", board: "#0b1a1c" };

  const story = {
    title: "How much time do we have?", titleVi: "Chúng ta còn bao nhiêu thời gian?", right: ["Dad", "Mom", "Grandpa"],
    panels: [
      { image: img("story-1"), alt: "Holly, Max, Mom and Dad with their suitcases under the big departures board in the airport", lines: [
        ["Dad", "Look at the departures board. Our plane leaves at ten o’clock.", "Nhìn bảng giờ bay đi kìa. Máy bay của mình cất cánh lúc mười giờ."],
        ["Max", "How much time do we have?", "Mình còn bao nhiêu thời gian ạ?"],
        ["Dad", "We have one hour.", "Mình còn một tiếng."]] },
      { image: img("story-2"), alt: "At the check-in desk Max looks worried and pats his pockets; Mom holds out her hand", lines: [
        ["Mom", "Where’s your passport, Max?", "Hộ chiếu của con đâu, Max?"],
        ["Max", "Oh no! It isn’t in my pocket!", "Ôi không! Nó không có trong túi con!"]] },
      { image: img("story-3"), alt: "Holly opens Max's suitcase and holds up his passport next to some magazines", lines: [
        ["Holly", "Here it is! It’s in your suitcase, next to the magazines.", "Đây rồi! Nó ở trong vali của em, cạnh mấy quyển tạp chí."],
        ["Mom", "Phew! Now put the luggage here, please.", "May quá! Giờ đặt hành lý ở đây nhé."]] },
      { image: img("story-4"), alt: "In the airport shop Max shows a handful of coins to Dad next to a stand of newspapers", lines: [
        ["Max", "Can I buy a newspaper for Grandpa?", "Con mua một tờ báo cho ông được không ạ?"],
        ["Dad", "How much money do you have?", "Con có bao nhiêu tiền?"],
        ["Max", "I have some coins. Look!", "Con có vài đồng xu. Bố xem này!"]] },
      { image: img("story-5"), alt: "In the arrivals hall Grandpa waves and Max gives him a newspaper while other passengers walk past", lines: [
        ["Holly", "Look! Grandpa is in the arrivals hall!", "Nhìn kìa! Ông đang ở sảnh đến!"],
        ["Max", "Here’s your newspaper, Grandpa!", "Báo của ông đây ạ!"],
        ["Grandpa", "Thank you! Welcome, passengers!", "Cảm ơn cháu! Chào mừng các hành khách!"]] },
    ],
  };

  /* how much / how many (Lesson 2 builder, the currency counter) */
  const things = [
    { word: "money", vi: "tiền", image: img("money"), count: false },
    { word: "time", vi: "thời gian", image: img("clock"), count: false },
    { word: "luggage", vi: "hành lý", image: img("luggage"), count: false },
    { word: "coins", vi: "đồng xu", image: img("coin"), count: true },
    { word: "suitcases", vi: "vali", image: img("suitcase"), count: true },
    { word: "magazines", vi: "tạp chí", image: img("magazine"), count: true },
  ];
  const amounts = [
    { label: "a lot", vi: "nhiều" },
    { label: "a little / a few", vi: "một ít / vài" },
    { label: "not much / not many", vi: "không nhiều" },
  ];
  const countRows = [];
  things.forEach((t, i) => amounts.forEach((am, k) => {
    const h2 = t.count ? "many" : "much";
    const a = k === 0 ? `[who:We] [be:have] [key:a lot of] [plain:${t.word}].`
      : k === 1 ? `[who:We] [be:have] [key:${t.count ? "a few" : "a little"}] [plain:${t.word}].`
      : `[who:We] [be:don’t have] [key:${t.count ? "many" : "much"}] [plain:${t.word}].`;
    const aVi = k === 0 ? `Mình có nhiều ${t.vi}.` : k === 1 ? `Mình có ${t.count ? "vài" : "một ít"} ${t.vi}.` : `Mình không có nhiều ${t.vi}.`;
    countRows.push({
      pick: [i, k],
      q: `[ask:How] [key:${h2}] [plain:${t.word}] [be:do] [who:we] [be:have]?`,
      a, qVi: `Mình có bao nhiêu ${t.vi}?`, aVi, image: t.image, tag: t.count ? "count it: many, a few" : "can’t count it: much, a little",
    });
  }));

  /* the wash bag (Lesson 3 builder): some and any */
  const washItems = [
    { word: "toothpaste", vi: "kem đánh răng", image: img("toothpaste") },
    { word: "soap", vi: "xà phòng", image: img("soap") },
    { word: "shampoo", vi: "dầu gội", image: img("shampoo") },
    { word: "sunscreen", vi: "kem chống nắng", image: img("sunscreen") },
    { word: "tissues", vi: "khăn giấy", image: img("tissues") },
    { word: "snacks", vi: "đồ ăn vặt", image: img("snacks") },
  ];
  const washRows = [];
  washItems.forEach((t, j) => [true, false].forEach((yes, k) => washRows.push({
    pick: [j, k],
    q: `[be:Do] [who:you] [be:have] [key:any] [plain:${t.word}]?`,
    a: yes ? `[plain:Yes, I do.] [who:I] [be:have] [key:some] [plain:${t.word}].` : `[plain:No, I don’t.] [who:I] [be:don’t have] [key:any] [plain:${t.word}].`,
    qVi: `Bạn có ${t.vi} không?`,
    aVi: yes ? `Có. Mình có một ít ${t.vi}.` : `Không. Mình không có chút ${t.vi} nào.`,
    image: t.image, tag: yes ? "some" : "not any",
  })));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 64) ---------- */
    {
      id: "1", title: "At the airport", titleVi: "Ở sân bay", sub: "Words for a trip by plane, and the story of Max’s passport", subVi: "Từ vựng về chuyến bay và câu chuyện hộ chiếu của Max",
      stop: img("departures"), page: 64, cols: 5,
      words: [
        w("money", "tiền", "money", "How much money do you have?", "Con có bao nhiêu tiền?", { tag: "pay" }),
        w("coin", "đồng xu", "coin", "I have some coins.", "Con có vài đồng xu.", { tag: "pay" }),
        w("passenger", "hành khách", "passenger", "Welcome, passengers!", "Chào mừng các hành khách!", { tag: "people" }),
        w("arrivals", "sảnh đến", "arrivals", "Grandpa is in the arrivals hall.", "Ông đang ở sảnh đến.", { tag: "place" }),
        w("departures", "giờ bay đi", "departures", "Look at the departures board.", "Nhìn bảng giờ bay đi kìa.", { tag: "place" }),
        w("luggage", "hành lý", "luggage", "Put the luggage here, please.", "Đặt hành lý ở đây nhé.", { tag: "bag" }),
        w("passport", "hộ chiếu", "passport", "Where’s your passport?", "Hộ chiếu của con đâu?", { tag: "bag" }),
        w("suitcase", "vali", "suitcase", "It’s in your suitcase.", "Nó ở trong vali của em.", { tag: "bag" }),
        w("magazine", "tạp chí", "magazine", "It’s next to the magazines.", "Nó ở cạnh mấy quyển tạp chí.", { tag: "read" }),
        w("newspaper", "tờ báo", "newspaper", "Here’s your newspaper, Grandpa!", "Báo của ông đây ạ!", { tag: "read" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Time · Thời gian", title: "Ask about time", titleVi: "Hỏi còn bao nhiêu thời gian", formula: "How much time + do we have? → We have + one hour.",
          en: "Ask How much time do we have? Answer with the time.", vi: "Hỏi How much time do we have? Trả lời bằng khoảng thời gian.", image: img("story-1"),
          examples: [["How much time do we have?", "Mình còn bao nhiêu thời gian?"], ["We have one hour.", "Mình còn một tiếng."]] },
        { step: "Step 2 · Where · Ở đâu", title: "Find a thing", titleVi: "Tìm đồ vật", formula: "Where’s + your passport? → It’s + in your suitcase.",
          en: "Ask Where’s …? Answer It’s in / on / next to …", vi: "Hỏi Where’s …? Trả lời It’s in / on / next to …", image: img("story-3"),
          examples: [["Where’s your passport, Max?", "Hộ chiếu của con đâu, Max?"], ["It’s in your suitcase, next to the magazines.", "Nó ở trong vali, cạnh mấy quyển tạp chí."]] },
        { step: "Step 3 · Can I · Xin phép", title: "Ask to buy", titleVi: "Xin phép mua", formula: "Can I + buy + a thing?",
          en: "Say Can I + a verb to ask nicely.", vi: "Nói Can I + động từ để xin phép lịch sự.", image: img("story-4"),
          examples: [["Can I buy a newspaper for Grandpa?", "Con mua một tờ báo cho ông được không ạ?"]] },
      ], slides: [
        { step: 1, image: img("departures"), top: "The board", line: "[who:Our plane] [be:leaves] [plain:at ten o’clock].", vi: "Máy bay của mình cất cánh lúc mười giờ." },
        { step: 1, image: img("clock"), top: "Ask", build: [["[ask:How much]", "bao nhiêu"], ["[key:time]", "thời gian"], ["[be:do] [who:we] [be:have]?", "chúng ta có"]], vi: "Mình còn bao nhiêu thời gian?" },
        { step: 1, image: img("clock"), top: "Answer", line: "[who:We] [be:have] [key:one hour].", vi: "Mình còn một tiếng." },
        { step: 2, image: img("passport"), top: "Where?", build: [["[ask:Where|be:’s]", "ở đâu"], ["[who:your passport]?", "hộ chiếu của con"]], vi: "Hộ chiếu của con đâu?" },
        { step: 2, image: img("suitcase"), top: "Here it is", line: "[who:It|be:’s] [key:in] [plain:your suitcase].", vi: "Nó ở trong vali." },
        { step: 2, pair: ["Where is", "Where’s"], vi: "Where’s là cách viết ngắn của Where is.", say: "Where is. Where’s." },
        { step: 3, image: img("newspaper"), top: "Ask nicely", build: [["[be:Can] [who:I]", "con có thể"], ["[key:buy]", "mua"], ["[plain:a newspaper]?", "một tờ báo"]], vi: "Con mua một tờ báo được không ạ?" },
        { step: 3, bad: "Can I buys a magazine?", line: "[be:Can] [who:I] [key:buy] [plain:a magazine]?", vi: "Sau Can I, động từ giữ nguyên." },
        { step: 1, image: img("story-1"), ask: { q: "[ask:How much] [key:time] [be:do] [who:they] [be:have]?", a: "[who:They] [be:have] [key:one hour]." }, vi: "Cả nhà còn bao nhiêu thời gian?", aVi: "Cả nhà còn một tiếng." },
        { step: 2, image: img("story-3"), ask: { q: "[ask:Where|be:’s] [who:Max’s passport]?", a: "[who:It|be:’s] [key:in] [plain:his suitcase]." }, vi: "Hộ chiếu của Max ở đâu?", aVi: "Nó ở trong vali của bạn ấy." },
      ] },
      story,
      oops: { wrong: "How much time we have?", right: "How much time do we have?", tip: "Put do before we in the question.", tipVi: "Trong câu hỏi, đặt do trước we." },
    },

    /* ---------- Lesson 2 · Grammar (page 65) ---------- */
    {
      id: "2", title: "How much? How many?", titleVi: "Bao nhiêu?", sub: "Ask how much or how many, and answer a lot, a little or a few", subVi: "Hỏi bao nhiêu và trả lời nhiều, một ít hay vài",
      stop: img("a-lot-coins"), page: 65, cols: 3,
      words: [
        w("a lot of coins", "rất nhiều đồng xu", "a-lot-coins", "How many coins do we have? We have a lot of coins.", "Mình có bao nhiêu đồng xu? Mình có rất nhiều đồng xu.", { tag: "count", zoom: [45, 65, 2] }),
        w("a few coins", "vài đồng xu", "a-few-coins", "We have a few coins.", "Mình có vài đồng xu.", { tag: "count", zoom: [37, 68, 2.4] }),
        w("a lot of money", "rất nhiều tiền", "a-lot-money", "How much money do we have? We have a lot of money.", "Mình có bao nhiêu tiền? Mình có rất nhiều tiền.", { tag: "no count", zoom: [55, 55, 2] }),
        w("a little money", "một ít tiền", "a-little-money", "We have a little money.", "Mình có một ít tiền.", { tag: "no count", zoom: [40, 55, 2] }),
        w("a lot of luggage", "rất nhiều hành lý", "a-lot-luggage", "We have a lot of luggage!", "Mình có rất nhiều hành lý!", { tag: "no count", zoom: [58, 50, 1.8] }),
        w("a few magazines", "vài quyển tạp chí", "a-few-magazines", "I have a few magazines.", "Mình có vài quyển tạp chí.", { tag: "count", zoom: [55, 55, 2.2] }),
      ],
      grammar: { title: "How much and how many", titleVi: "How much và How many", steps: [
        { step: "Step 1 · Count it? · Đếm được không?", title: "Can you count it?", titleVi: "Có đếm được không?", formula: "one coin → two coins · money (no s)",
          arrows: [["one coin", "three coins", "Đếm được → có số nhiều, thêm s."], ["money", "money", "Không đếm được → không thêm s, không dùng a."], ["luggage", "two suitcases", "Hành lý không đếm được, nhưng vali thì đếm được."]],
          en: "Coins, suitcases and magazines can be counted. Money, time and luggage can’t.", vi: "Đồng xu, vali, tạp chí đếm được. Tiền, thời gian, hành lý không đếm được.", images: [img("coin"), img("money")],
          examples: [["one coin, two coins", "một đồng xu, hai đồng xu"], ["some money, some luggage", "một ít tiền, một ít hành lý"]] },
        { step: "Step 2 · How many · Bao nhiêu (đếm được)", title: "How many + things?", titleVi: "How many + vật đếm được?", formula: "How many + things + do we have? → We have + a lot of / a few + things.",
          arrows: [["coin", "How many coins", "Đếm được → How many + danh từ số nhiều."], ["a lot", "a lot of coins", "Nhiều → a lot of."], ["two or three", "a few coins", "Ít, vài cái → a few."]],
          en: "Use How many for things you count. Answer a lot of or a few.", vi: "Dùng How many với vật đếm được. Trả lời a lot of hoặc a few.", images: [img("a-lot-coins"), img("a-few-coins")],
          examples: [["How many coins do we have? We have a lot of coins.", "Mình có bao nhiêu đồng xu? Mình có rất nhiều đồng xu."], ["We have a few magazines.", "Mình có vài quyển tạp chí."]] },
        { step: "Step 3 · How much · Bao nhiêu (không đếm được)", title: "How much + thing?", titleVi: "How much + vật không đếm được?", formula: "How much + thing + do we have? → We have + a lot of / a little + thing.",
          arrows: [["money", "How much money", "Không đếm được → How much, không thêm s."], ["a lot", "a lot of money", "Nhiều → a lot of (dùng cho cả hai loại)."], ["not a lot", "a little money", "Ít → a little."]],
          en: "Use How much for things you can’t count. Answer a lot of or a little.", vi: "Dùng How much với vật không đếm được. Trả lời a lot of hoặc a little.", images: [img("a-lot-money"), img("a-little-money")],
          examples: [["How much money do we have? We have a little money.", "Mình có bao nhiêu tiền? Mình có một ít tiền."], ["How much time do we have? We don’t have much time!", "Mình còn bao nhiêu thời gian? Mình không còn nhiều thời gian!"]] },
      ], slides: [
        { step: 1, images: [img("coin"), img("coin"), img("coin")], top: "Count it", line: "[plain:one] [key:coin], [plain:two] [key:coin|be:s], [plain:three] [key:coin|be:s]", vi: "Đồng xu đếm được: thêm s.", say: "one coin, two coins, three coins" },
        { step: 1, image: img("money"), top: "Don’t count it", line: "[key:money]", line2: "[plain:a lot of] [key:money]", vi: "Tiền không đếm được: không thêm s.", say: "money. a lot of money." },
        { step: 1, bad: "We have two luggages.", line: "[who:We] [be:have] [plain:two] [key:suitcase|be:s].", vi: "Luggage không đếm được. Đếm vali thì được." },
        { step: 2, image: img("a-lot-coins"), top: "Ask", build: [["[ask:How] [key:many]", "bao nhiêu"], ["[plain:coins]", "đồng xu"], ["[be:do] [who:we] [be:have]?", "chúng ta có"]], vi: "Mình có bao nhiêu đồng xu?" },
        { step: 2, image: img("a-lot-coins"), top: "A lot", line: "[who:We] [be:have] [key:a lot of] [plain:coins].", vi: "Mình có rất nhiều đồng xu." },
        { step: 2, image: img("a-few-coins"), top: "A few", line: "[who:We] [be:have] [key:a few] [plain:coins].", vi: "Mình có vài đồng xu." },
        { step: 3, image: img("a-lot-money"), top: "Ask", build: [["[ask:How] [key:much]", "bao nhiêu"], ["[plain:money]", "tiền"], ["[be:do] [who:we] [be:have]?", "chúng ta có"]], vi: "Mình có bao nhiêu tiền?" },
        { step: 3, image: img("a-little-money"), top: "A little", line: "[who:We] [be:have] [key:a little] [plain:money].", vi: "Mình có một ít tiền." },
        { step: 3, bad: "How many money do we have?", line: "[ask:How] [key:much] [plain:money] [be:do] [who:we] [be:have]?", vi: "Money không đếm được → How much." },
        { step: 2, image: img("a-few-magazines"), ask: { q: "[ask:How] [key:many] [plain:magazines] [be:do] [who:you] [be:have]?", a: "[who:I] [be:have] [key:a few] [plain:magazines]." }, vi: "Bạn có bao nhiêu quyển tạp chí?", aVi: "Mình có vài quyển tạp chí." },
        { step: 3, image: img("a-lot-luggage"), ask: { q: "[ask:How] [key:much] [plain:luggage] [be:do] [who:they] [be:have]?", a: "[who:They] [be:have] [key:a lot of] [plain:luggage]." }, vi: "Họ có bao nhiêu hành lý?", aVi: "Họ có rất nhiều hành lý." },
      ] },
      builder: {
        how: "Pick a thing and how much, then tap a line to hear it.", howVi: "Chọn một thứ và số lượng, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "What?", labelVi: "Cái gì?", options: things.map((t) => ({ label: t.word, image: t.image })) },
          { label: "How much?", labelVi: "Bao nhiêu?", options: amounts.map((a) => ({ label: a.label })) },
        ],
        rows: countRows,
        legend: [["ask", "How"], ["key", "much / many · a lot of / a few / a little"], ["be", "do / have"], ["who", "we"], ["plain", "the thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "How many money do you have?", right: "How much money do you have?", tip: "You can’t count money: How much.", tipVi: "Tiền không đếm được nên dùng How much." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 66) ---------- */
    {
      id: "3", title: "Pack your wash bag", titleVi: "Soạn túi đồ vệ sinh", sub: "Say some and any, and sing the song", subVi: "Dùng some và any, và hát bài hát",
      stop: img("wash-bag"), page: 66, cols: 3,
      words: [
        w("toothpaste", "kem đánh răng", "toothpaste", "Do you have any toothpaste?", "Bạn có kem đánh răng không?", { tag: "wash" }),
        w("soap", "xà phòng", "soap", "I have some soap.", "Mình có một ít xà phòng.", { tag: "wash" }),
        w("shampoo", "dầu gội", "shampoo", "I don’t have any shampoo.", "Mình không có chút dầu gội nào.", { tag: "wash" }),
        w("sunscreen", "kem chống nắng", "sunscreen", "Let’s pack some sunscreen.", "Mình mang theo một ít kem chống nắng đi.", { tag: "sun" }),
        w("tissues", "khăn giấy", "tissues", "Do you have any tissues?", "Bạn có khăn giấy không?", { tag: "bag" }),
        w("snacks", "đồ ăn vặt", "snacks", "We have some snacks for the plane.", "Mình có ít đồ ăn vặt để ăn trên máy bay.", { tag: "bag" }),
      ],
      song: { title: "Do you have any toothpaste?", titleVi: "Bạn có kem đánh răng không?", page: 66,
        note: "Sing the song with the class from the Student Book. Listen for some and any.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe some và any." },
      grammar: { title: "Some and any", titleVi: "Some và any", steps: [
        { step: "Step 1 · Some · Một ít", title: "I have some …", titleVi: "Mình có một ít …", formula: "I + have + some + things.",
          arrows: [["toothpaste", "some toothpaste", "Câu khẳng định → dùng some."], ["snack", "some snacks", "Với vật đếm được → some + danh từ số nhiều."]],
          en: "Say some in a yes sentence.", vi: "Dùng some trong câu khẳng định.", images: [img("toothpaste"), img("snacks")],
          examples: [["I have some toothpaste.", "Mình có một ít kem đánh răng."], ["We have some snacks.", "Mình có ít đồ ăn vặt."]] },
        { step: "Step 2 · Not any · Không chút nào", title: "I don’t have any …", titleVi: "Mình không có chút … nào", formula: "I + don’t have + any + things.",
          arrows: [["I have some shampoo.", "I don’t have any shampoo.", "Câu phủ định → some đổi thành any."], ["have", "don’t have", "Thêm don’t trước have."]],
          en: "Say any after don’t have.", vi: "Dùng any sau don’t have.", image: img("shampoo"),
          examples: [["I don’t have any shampoo.", "Mình không có chút dầu gội nào."], ["We don’t have any tissues.", "Mình không có tờ khăn giấy nào."]] },
        { step: "Step 3 · Any? · Có … không?", title: "Do you have any …?", titleVi: "Bạn có … không?", formula: "Do + you + have + any + things? → Yes, I do. · No, I don’t.",
          arrows: [["You have some soap.", "Do you have any soap?", "Câu hỏi → Do ở đầu, some đổi thành any."], ["Yes, I have.", "Yes, I do.", "Trả lời ngắn dùng do."], ["No, I haven’t.", "No, I don’t.", "Không → don’t."]],
          en: "Ask with Do you have any …? Answer Yes, I do or No, I don’t.", vi: "Hỏi Do you have any …? Đáp Yes, I do hoặc No, I don’t.", images: [img("soap"), img("wash-bag")],
          examples: [["Do you have any toothpaste? Yes, I do.", "Bạn có kem đánh răng không? Có."], ["Do you have any sunscreen? No, I don’t.", "Bạn có kem chống nắng không? Không."]] },
      ], slides: [
        { step: 1, image: img("toothpaste"), top: "Some", build: [["[who:I]", "mình"], ["[be:have]", "có"], ["[key:some]", "một ít"], ["[plain:toothpaste].", "kem đánh răng"]], vi: "Mình có một ít kem đánh răng." },
        { step: 1, image: img("snacks"), line: "[who:We] [be:have] [key:some] [plain:snacks].", vi: "Mình có ít đồ ăn vặt." },
        { step: 2, image: img("shampoo"), top: "Not any", build: [["[who:I]", "mình"], ["[be:don’t have]", "không có"], ["[key:any]", "chút nào"], ["[plain:shampoo].", "dầu gội"]], vi: "Mình không có chút dầu gội nào." },
        { step: 2, bad: "I don’t have some shampoo.", line: "[who:I] [be:don’t have] [key:any] [plain:shampoo].", vi: "Câu phủ định dùng any." },
        { step: 3, image: img("soap"), top: "Ask", build: [["[be:Do]", "có … không"], ["[who:you]", "bạn"], ["[be:have]", "có"], ["[key:any]", "chút nào"], ["[plain:soap]?", "xà phòng"]], vi: "Bạn có xà phòng không?" },
        { step: 3, image: img("soap"), top: "Yes!", line: "[plain:Yes,] [who:I] [be:do].", vi: "Có, mình có." },
        { step: 3, image: img("sunscreen"), top: "No!", line: "[plain:No,] [who:I] [be:don’t].", vi: "Không, mình không có." },
        { step: 3, bad: "Do you have some tissues?", line: "[be:Do] [who:you] [be:have] [key:any] [plain:tissues]?", vi: "Câu hỏi dùng any." },
        { step: 1, image: img("wash-bag"), ask: { q: "[who:I] [be:have] [plain:___ soap].", a: "[who:I] [be:have] [key:some] [plain:soap]." }, vi: "some hay any?", aVi: "Mình có một ít xà phòng: some." },
        { step: 3, image: img("toothpaste"), ask: { q: "[be:Do] [who:you] [be:have] [plain:___ toothpaste]?", a: "[be:Do] [who:you] [be:have] [key:any] [plain:toothpaste]?" }, vi: "some hay any?", aVi: "Câu hỏi dùng any." },
      ] },
      builder: {
        how: "Pick a thing and yes or no, then tap a line to hear it.", howVi: "Chọn một món và có hay không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "What’s in the bag?", labelVi: "Trong túi có gì?", options: washItems.map((t) => ({ label: t.word, image: t.image })) },
          { label: "Do you have it?", labelVi: "Bạn có không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: washRows,
        legend: [["be", "do / have / don’t have"], ["who", "you / I"], ["key", "some / any"], ["plain", "the thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Do you have some shampoo?", right: "Do you have any shampoo?", tip: "Questions and no sentences use any.", tipVi: "Câu hỏi và câu phủ định dùng any." },
    },

    /* ---------- Lesson 4 · Phonics (page 67) ---------- */
    {
      id: "4", title: "-ed: t, id, d", titleVi: "Đuôi -ed: ba cách đọc", sub: "Three ways to say -ed at the end of a verb", subVi: "Ba cách đọc đuôi -ed của động từ",
      stop: img("waited"), page: 67, cols: 3,
      words: [
        w("walked", "đã đi bộ", "walked", "We walked to the gate.", "Cả nhà đi bộ đến cửa ra máy bay.", { tag: "t" }),
        w("waited", "đã chờ", "waited", "We waited for the plane.", "Cả nhà chờ máy bay.", { tag: "id" }),
        w("showed", "đã cho xem", "showed", "Max showed his passport.", "Max đưa hộ chiếu ra cho xem.", { tag: "d" }),
        w("jumped", "đã nhảy", "jumped", "Holly jumped up and down.", "Holly nhảy cẫng lên.", { tag: "t", extra: true }),
        w("wanted", "đã muốn", "wanted", "Max wanted a window seat.", "Max muốn ngồi cạnh cửa sổ.", { tag: "id", extra: true }),
        w("played", "đã chơi", "played", "We played a game on the plane.", "Cả nhà chơi trò chơi trên máy bay.", { tag: "d", extra: true }),
      ],
      chant: { en: "We walked to the gate. We waited and waited. Then Max showed his passport. We jumped on the plane!", vi: "Cả nhà đi bộ đến cửa. Chờ mãi chờ mãi. Rồi Max đưa hộ chiếu. Cả nhà nhảy lên máy bay!" },
      grammar: { title: "Say -ed three ways", titleVi: "Ba cách đọc -ed", steps: [
        { step: "Step 1 · /t/", title: "walk → walked", titleVi: "walk → walked", formula: "walk + ed → walk·t",
          arrows: [["walk", "walked", "Kết thúc bằng k, p, s, sh, ch, f → -ed đọc là /t/."], ["jump", "jumped", "Đọc liền, không thêm âm: jumpt."]],
          en: "After k, p, s, sh and ch, -ed sounds like t.", vi: "Sau k, p, s, sh, ch, -ed đọc là /t/.", image: img("walked"),
          examples: [["walked, walked", "đã đi bộ"], ["jumped, jumped", "đã nhảy"]] },
        { step: "Step 2 · /ɪd/", title: "wait → waited", titleVi: "wait → waited", formula: "wait + ed → wait·id",
          arrows: [["wait", "waited", "Kết thúc bằng t hoặc d → -ed đọc là /ɪd/, thêm một âm."], ["want", "wanted", "want-id: hai âm tiết."]],
          en: "After t and d, -ed sounds like id. It adds a beat.", vi: "Sau t và d, -ed đọc là /ɪd/, thêm một âm tiết.", image: img("waited"),
          examples: [["waited, waited", "đã chờ"], ["wanted, wanted", "đã muốn"]] },
        { step: "Step 3 · /d/", title: "show → showed", titleVi: "show → showed", formula: "show + ed → show·d",
          arrows: [["show", "showed", "Kết thúc bằng nguyên âm, w, y, l, n, g… → -ed đọc là /d/."], ["play", "played", "Đọc liền: playd."]],
          en: "After most other sounds, -ed sounds like d.", vi: "Sau hầu hết các âm khác, -ed đọc là /d/.", image: img("showed"),
          examples: [["showed, showed", "đã cho xem"], ["played, played", "đã chơi"]] },
      ], slides: [
        { step: 1, image: img("walked"), top: "/t/", build: [["[key:walk]", "đi bộ"], ["[key:walk|be:ed]", "đọc: walk-t"]], vi: "walked đọc là walk-t.", say: "walk. walked." },
        { step: 1, image: img("jumped"), top: "/t/", line: "[key:jump|be:ed]", vi: "jumped đọc là jump-t.", say: "jump. jumped." },
        { step: 2, image: img("waited"), top: "/ɪd/", build: [["[who:wait]", "chờ"], ["[who:wait|be:ed]", "đọc: wait-id"]], vi: "waited đọc là wait-id: thêm một âm.", say: "wait. waited." },
        { step: 2, image: img("wanted"), top: "/ɪd/", line: "[who:want|be:ed]", vi: "wanted đọc là want-id.", say: "want. wanted." },
        { step: 3, image: img("showed"), top: "/d/", build: [["[ask:show]", "cho xem"], ["[ask:show|be:ed]", "đọc: show-d"]], vi: "showed đọc là show-d.", say: "show. showed." },
        { step: 3, image: img("played"), top: "/d/", line: "[ask:play|be:ed]", vi: "played đọc là play-d.", say: "play. played." },
        { step: 1, bad: "walk-id", line: "[key:walk|be:ed]", vi: "walked không đọc là walk-id: chỉ thêm /t/.", say: "walked" },
        { step: 3, images: [img("walked"), img("waited"), img("showed")], top: "Say it!", line: "[plain:We] [key:walk|be:ed], [who:wait|be:ed] [plain:and] [ask:show|be:ed].", vi: "Cả nhà đi bộ, chờ và đưa ra cho xem.", say: "We walked, waited and showed." },
        { step: 1, image: img("jumped"), ask: { q: "[plain:jumped]: [key:/t/], [who:/ɪd/] [plain:or] [ask:/d/]?", a: "[key:/t/]" }, vi: "-ed đọc thế nào?", aVi: "jumped: /t/.", say: "jumped" },
        { step: 2, image: img("wanted"), ask: { q: "[plain:wanted]: [key:/t/], [who:/ɪd/] [plain:or] [ask:/d/]?", a: "[who:/ɪd/]" }, vi: "-ed đọc thế nào?", aVi: "wanted: /ɪd/.", say: "wanted" },
      ] },
      oops: { right: "walked /t/ · waited /ɪd/ · showed /d/", rightVi: "đi bộ · chờ · cho xem", tip: "Only after t or d do you say an extra id.", tipVi: "Chỉ sau t hoặc d mới đọc thêm /ɪd/. Đừng đọc walked thành “walk-id”." },
    },

    /* ---------- Lesson 5 · Reading (page 68) ---------- */
    {
      id: "5", title: "A letter from vacation", titleVi: "Lá thư kỳ nghỉ", sub: "Read Holly’s letter and follow what happened", subVi: "Đọc thư của Holly và theo dõi chuyện gì đã xảy ra",
      stop: img("letter"), page: 68, cols: 3,
      words: [
        w("vacation", "kỳ nghỉ", "vacation", "We’re on vacation!", "Cả nhà đang đi nghỉ!", { tag: "trip" }),
        w("trip", "chuyến đi", "letter-1", "We started our trip on Saturday.", "Cả nhà bắt đầu chuyến đi vào thứ Bảy.", { tag: "trip" }),
        w("engine", "động cơ", "letter-2", "Dad looked at the engine.", "Bố xem động cơ.", { tag: "car" }),
        w("mechanic", "thợ sửa xe", "letter-3", "A mechanic fixed the car.", "Một chú thợ sửa xe đã sửa chiếc xe.", { tag: "car" }),
        w("hotel", "khách sạn", "letter-4", "We arrived at the hotel.", "Cả nhà đến khách sạn.", { tag: "place" }),
        w("beach", "bãi biển", "letter-5", "We play on the beach every day.", "Ngày nào cả nhà cũng chơi ở bãi biển.", { tag: "place" }),
      ],
      reading: {
        title: "Dear Amy,", titleVi: "Amy thân mến,",
        paras: [
          { en: "We’re on vacation! On Saturday morning, we started our trip in the car.", vi: "Cả nhà đang đi nghỉ! Sáng thứ Bảy, cả nhà bắt đầu chuyến đi bằng ô tô.", image: img("letter-1") },
          { en: "But then the car stopped on the road. Dad looked at the engine. Oh no!", vi: "Nhưng rồi chiếc xe dừng lại giữa đường. Bố xem động cơ. Ôi không!", image: img("letter-2") },
          { en: "We waited for an hour. After that, a mechanic arrived and fixed the car.", vi: "Cả nhà chờ một tiếng. Sau đó, một chú thợ sửa xe đến và sửa xe.", image: img("letter-3") },
          { en: "Finally, we arrived at the hotel late in the evening. We were very tired!", vi: "Cuối cùng, cả nhà đến khách sạn lúc tối muộn. Cả nhà rất mệt!", image: img("letter-4") },
          { en: "Now it’s sunny and we play on the beach every day. See you soon! Love, Holly", vi: "Bây giờ trời nắng và ngày nào cả nhà cũng chơi ở bãi biển. Hẹn sớm gặp lại! Thương, Holly", image: img("letter-5") },
        ],
        source: "Our own short letter for the reading on Student Book page 68.",
        sourceVi: "Lá thư ngắn do chúng mình viết cho bài đọc trang 68.",
      },
      grammar: { title: "Telling a story", titleVi: "Kể lại một câu chuyện", steps: [
        { step: "Step 1 · Past · Quá khứ", title: "It happened before", titleVi: "Việc đã xảy ra", formula: "verb + ed → started, looked, waited",
          arrows: [["start", "started", "Việc đã xảy ra → động từ thêm ed."], ["stop", "stopped", "Một nguyên âm + một phụ âm → gấp đôi phụ âm."], ["arrive", "arrived", "Tận cùng là e → chỉ thêm d."]],
          en: "To tell what happened, add ed to the verb.", vi: "Để kể việc đã xảy ra, thêm ed vào động từ.", images: [img("letter-1"), img("letter-2")],
          examples: [["We started our trip in the car.", "Cả nhà bắt đầu chuyến đi bằng ô tô."], ["The car stopped on the road.", "Chiếc xe dừng lại giữa đường."]] },
        { step: "Step 2 · Order · Thứ tự", title: "First, then, after that, finally", titleVi: "Đầu tiên, rồi, sau đó, cuối cùng", formula: "First, + event. → Then, + event. → After that, + event. → Finally, + event.",
          arrows: [["the start", "First, …", "Việc đầu tiên → First."], ["the middle", "Then, … / After that, …", "Việc tiếp theo → Then hoặc After that."], ["the end", "Finally, …", "Việc cuối cùng → Finally."]],
          en: "Use First, Then, After that and Finally to put the story in order.", vi: "Dùng First, Then, After that, Finally để kể theo thứ tự.", images: [img("letter-2"), img("letter-3"), img("letter-4")],
          examples: [["After that, a mechanic arrived.", "Sau đó, một chú thợ sửa xe đến."], ["Finally, we arrived at the hotel.", "Cuối cùng, cả nhà đến khách sạn."]] },
        { step: "Step 3 · Letter · Lá thư", title: "Start and end a letter", titleVi: "Mở đầu và kết thúc thư", formula: "Dear + name, → letter → Love, + your name",
          arrows: [["Amy", "Dear Amy,", "Mở đầu thư → Dear + tên + dấu phẩy."], ["the end", "See you soon!", "Gần cuối thư → lời chào."], ["Holly", "Love, Holly", "Kết thư → Love, + tên mình."]],
          en: "Start with Dear and end with Love.", vi: "Mở đầu bằng Dear, kết thúc bằng Love.", image: img("letter"),
          examples: [["Dear Amy,", "Amy thân mến,"], ["See you soon! Love, Holly", "Hẹn sớm gặp lại! Thương, Holly"]] },
      ], slides: [
        { step: 1, pair: ["start", "started"], vi: "Việc đã xảy ra: thêm ed.", say: "start. started." },
        { step: 1, image: img("letter-2"), top: "Before", build: [["[who:Dad]", "bố"], ["[key:look|be:ed]", "đã xem"], ["[plain:at the engine].", "động cơ"]], vi: "Bố đã xem động cơ." },
        { step: 1, pair: ["stop", "stopped"], vi: "Gấp đôi p rồi thêm ed.", say: "stop. stopped." },
        { step: 1, bad: "Yesterday the mechanic fix the car.", line: "[plain:Yesterday] [who:the mechanic] [key:fix|be:ed] [plain:the car].", vi: "Việc đã xảy ra: fixed." },
        { step: 2, image: img("letter-1"), top: "In order", build: [["[ask:First],", "đầu tiên"], ["[who:we] [key:start|be:ed] [plain:our trip].", "cả nhà bắt đầu chuyến đi"]], vi: "Đầu tiên, cả nhà bắt đầu chuyến đi." },
        { step: 2, image: img("letter-3"), line: "[ask:After that], [who:a mechanic] [key:arrive|be:d].", vi: "Sau đó, một chú thợ sửa xe đến." },
        { step: 2, image: img("letter-4"), line: "[ask:Finally], [who:we] [key:arrive|be:d] [plain:at the hotel].", vi: "Cuối cùng, cả nhà đến khách sạn." },
        { step: 3, image: img("letter"), top: "A letter", line: "[ask:Dear] [plain:Amy],", line2: "[ask:Love], [plain:Holly]", vi: "Mở đầu bằng Dear, kết thúc bằng Love.", say: "Dear Amy. Love, Holly." },
        { step: 2, image: img("letter-3"), ask: { q: "[plain:The car stopped.] [ask:Then] …?", a: "[ask:Then], [who:we] [key:wait|be:ed] [plain:for an hour]." }, vi: "Xe dừng lại, rồi sao nữa?", aVi: "Rồi cả nhà chờ một tiếng." },
        { step: 1, image: img("letter-5"), ask: { q: "[plain:Yesterday] [who:we] [plain:___ on the beach. (play)]", a: "[plain:Yesterday] [who:we] [key:play|be:ed] [plain:on the beach]." }, vi: "Hôm qua cả nhà làm gì?", aVi: "Hôm qua cả nhà đã chơi ở bãi biển: played." },
      ] },
      oops: { wrong: "Yesterday we arrive at the hotel.", right: "Yesterday we arrived at the hotel.", tip: "Things that happened before: verb + ed.", tipVi: "Việc đã xảy ra: động từ thêm ed." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 69) ---------- */
    {
      id: "6", title: "My vacation", titleVi: "Kỳ nghỉ của em", sub: "Ask about a trip, then address an envelope", subVi: "Hỏi về một chuyến đi, rồi ghi địa chỉ lên phong bì",
      stop: img("envelope"), page: 69, cols: 3,
      words: [
        w("by plane", "bằng máy bay", "plane", "We traveled by plane.", "Cả nhà đi bằng máy bay.", { tag: "go" }),
        w("by train", "bằng tàu hỏa", "train", "Leo traveled by train.", "Leo đi bằng tàu hỏa.", { tag: "go" }),
        w("by car", "bằng ô tô", "car", "Holly traveled by car.", "Holly đi bằng ô tô.", { tag: "go" }),
        w("by boat", "bằng thuyền", "boat", "Amy traveled by boat.", "Amy đi bằng thuyền.", { tag: "go", zoom: [28, 65, 2.2] }),
        w("envelope", "phong bì", "envelope", "Write the address on the envelope.", "Viết địa chỉ lên phong bì.", { tag: "post", zoom: [60, 55, 2] }),
        w("stamp", "con tem", "stamp", "Put a stamp on the envelope.", "Dán một con tem lên phong bì.", { tag: "post", zoom: [30, 30, 2] }),
      ],
      listen: [
        { who: "Leo", vi: "Leo", image: img("leo"), place: "the mountains", placeVi: "vùng núi", go: "by train", goVi: "bằng tàu hỏa", stay: "one week", stayVi: "một tuần" },
        { who: "Amy", vi: "Amy", image: img("amy"), place: "an island", placeVi: "một hòn đảo", go: "by boat", goVi: "bằng thuyền", stay: "five days", stayVi: "năm ngày" },
        { who: "Max", vi: "Max", image: img("max"), place: "Grandpa’s city", placeVi: "thành phố của ông", go: "by plane", goVi: "bằng máy bay", stay: "two weeks", stayVi: "hai tuần" },
      ],
      writing: {
        title: "Address an envelope", titleVi: "Ghi địa chỉ phong bì",
        names: ["Amy Brown", "Leo Smith", "Mr. Tom Green"],
        streets: ["12 Sunny Street", "45 Park Road", "7 River Lane"],
        towns: ["Seaside Town", "Hill City", "Green Village"],
        countries: ["England", "Australia", "Vietnam"],
      },
      grammar: { title: "Ask about a trip", titleVi: "Hỏi về chuyến đi", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Where did you go?", titleVi: "Bạn đã đi đâu?", formula: "Where + did + you + go? → I + went + to + place.",
          arrows: [["go", "Where did you go?", "Hỏi chuyến đi đã qua → Where did you go?"], ["I go", "I went", "Trả lời: go đổi thành went."]],
          en: "Ask Where did you go? Answer I went to …", vi: "Hỏi Where did you go? Trả lời I went to …", image: img("leo"),
          examples: [["Where did you go? I went to the mountains.", "Bạn đã đi đâu? Mình đã đi vùng núi."]] },
        { step: "Step 2 · How · Bằng gì", title: "How did you travel?", titleVi: "Bạn đi bằng gì?", formula: "How + did + you + travel? → By + plane / train / car / boat.",
          arrows: [["travel", "How did you travel?", "Hỏi phương tiện → How did you travel?"], ["the train", "by train", "Trả lời: by + phương tiện, không có the."]],
          en: "Ask How did you travel? Answer By train.", vi: "Hỏi How did you travel? Trả lời By train.", images: [img("train"), img("boat")],
          examples: [["How did you travel? By train.", "Bạn đi bằng gì? Bằng tàu hỏa."], ["I traveled by boat.", "Mình đi bằng thuyền."]] },
        { step: "Step 3 · Envelope · Phong bì", title: "Write the address", titleVi: "Viết địa chỉ", formula: "name → number + street → town → country",
          arrows: [["line 1", "Amy Brown", "Dòng đầu → tên người nhận."], ["line 2", "12 Sunny Street", "Dòng hai → số nhà + tên đường."], ["line 3, 4", "Seaside Town, England", "Rồi đến thị trấn, cuối cùng là đất nước."]],
          en: "Write the name, the street, the town and the country, one under the other.", vi: "Viết tên, đường, thị trấn và đất nước, mỗi thứ một dòng.", images: [img("envelope"), img("stamp")],
          examples: [["Amy Brown, 12 Sunny Street, Seaside Town, England", "Amy Brown, số 12 đường Sunny, thị trấn Seaside, nước Anh"]] },
      ], slides: [
        { step: 1, image: img("leo"), top: "Ask", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "(quá khứ)"], ["[who:you]", "bạn"], ["[key:go]?", "đi"]], vi: "Bạn đã đi đâu?" },
        { step: 1, image: img("leo"), top: "Answer", line: "[who:I] [key:went] [plain:to the mountains].", vi: "Mình đã đi vùng núi." },
        { step: 1, pair: ["go", "went"], vi: "go là động từ bất quy tắc: went.", say: "go. went." },
        { step: 2, image: img("train"), top: "Ask", build: [["[ask:How]", "bằng cách nào"], ["[be:did]", "(quá khứ)"], ["[who:you]", "bạn"], ["[key:travel]?", "đi lại"]], vi: "Bạn đi bằng gì?" },
        { step: 2, image: img("train"), top: "Answer", line: "[key:By] [plain:train].", vi: "Bằng tàu hỏa." },
        { step: 2, bad: "By the plane.", line: "[key:By] [plain:plane].", vi: "Sau by không có the." },
        { step: 3, image: img("envelope"), top: "Line by line", build: [["[who:Amy Brown]", "tên"], ["[key:12] [plain:Sunny Street]", "số nhà và tên đường"], ["[plain:Seaside Town]", "thị trấn"], ["[ask:England]", "đất nước"]], vi: "Tên, đường, thị trấn, đất nước." },
        { step: 2, image: img("amy"), ask: { q: "[ask:How] [be:did] [who:Amy] [key:travel]?", a: "[key:By] [plain:boat]." }, vi: "Amy đi bằng gì?", aVi: "Bằng thuyền." },
        { step: 1, image: img("max"), ask: { q: "[ask:Where] [be:did] [who:Max] [key:go]?", a: "[who:He] [key:went] [plain:to Grandpa’s city]." }, vi: "Max đã đi đâu?", aVi: "Bạn ấy đã đến thành phố của ông." },
      ] },
      oops: { wrong: "I traveled by the train.", right: "I traveled by train.", tip: "By + the kind of transport, with no the.", tipVi: "by + phương tiện, không dùng the." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "passport", options: ["passport", "magazine", "newspaper"], image: "assets/img/passport.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "suitcase", options: ["suitcase", "coin", "passport"], image: "assets/img/suitcase.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "coin", options: ["coin", "money", "luggage"], image: "assets/img/coin.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "newspaper", options: ["newspaper", "magazine", "passport"], image: "assets/img/newspaper.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "luggage", options: ["luggage", "passenger", "arrivals"], image: "assets/img/luggage.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "A person on a plane is a ___.", answer: "passenger", options: ["passenger", "suitcase", "magazine"], image: "assets/img/passenger.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "The board shows the planes that are leaving. It’s the ___ board.", answer: "departures", options: ["departures", "arrivals", "newspaper"], image: "assets/img/departures.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Grandpa’s plane is here! We wait for him in the ___ hall.", answer: "arrivals", options: ["arrivals", "departures", "luggage"], image: "assets/img/arrivals.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "How much time does the family have?", passage: "Dad: Look at the departures board. Our plane leaves at ten o’clock. Max: How much time do we have? Dad: We have one hour.", answer: "one hour", options: ["one hour", "ten hours", "one day"], hint: "Read Dad’s last words." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Where is Max’s passport?", passage: "Mom: Where’s your passport, Max? Max: Oh no! It isn’t in my pocket! Holly: Here it is! It’s in your suitcase, next to the magazines. Mom: Phew! Now put the luggage here, please.", answer: "in his suitcase", options: ["in his suitcase", "in his pocket", "on the plane"], hint: "Read what Holly says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Max buys a ___ for Grandpa.", passage: "Max: Can I buy a newspaper for Grandpa? Dad: How much money do you have? Max: I have some coins. Look! Holly: Look! Grandpa is in the arrivals hall! Max: Here’s your newspaper, Grandpa! Grandpa: Thank you! Welcome, passengers!", answer: "newspaper", options: ["newspaper", "magazine", "suitcase"] },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "How much time ___ we have?", answer: "do", options: ["do", "does", "are"], hint: "How much time do we have?" },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "Where’s your passport? It’s ___ your suitcase, next to the magazines.", answer: "in", accept: ["in"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "How much time do we have?", words: ["How", "much", "time", "do", "we", "have?"] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "How ___ coins do we have?", answer: "many", options: ["many", "much", "lot"], image: "assets/img/a-lot-coins.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "How ___ money do we have?", answer: "much", options: ["much", "many", "few"], image: "assets/img/a-lot-money.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "How ___ time do we have?", answer: "much", options: ["much", "many", "few"], image: "assets/img/clock.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "How ___ suitcases do you have?", answer: "many", options: ["many", "much", "little"], image: "assets/img/suitcase.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Look at the picture. We have ___ coins.", answer: "a few", options: ["a few", "a little", "much"], image: "assets/img/a-few-coins.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Look at the picture. We have ___ money.", answer: "a little", options: ["a little", "a few", "many"], image: "assets/img/a-little-money.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Look at the picture. Which sentence is right?", answer: "We have a lot of luggage.", options: ["We have a lot of luggage.", "We have a few luggage.", "We have many luggages."], image: "assets/img/a-lot-luggage.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one can you count?", answer: "coins", options: ["coins", "money", "luggage"], image: "assets/img/coin.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "How much money do you have?", options: ["How much money do you have?", "How many money do you have?", "How many moneys do you have?"], image: "assets/img/money.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "We have a lot ___ coins and a lot ___ money.", answer: "of", options: ["of", "for", "in"], image: "assets/img/a-lot-coins.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Hurry! We don’t have ___ time! (much / many)", answer: "much", accept: ["much"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "I have a ___ magazines. (few / little)", answer: "few", accept: ["few"] },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "How many coins do we have?", words: ["How", "many", "coins", "do", "we", "have?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "toothpaste", options: ["toothpaste", "shampoo", "soap"], image: "assets/img/toothpaste.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "sunscreen", options: ["sunscreen", "soap", "snacks"], image: "assets/img/sunscreen.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "tissues", options: ["tissues", "snacks", "shampoo"], image: "assets/img/tissues.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "soap", options: ["soap", "toothpaste", "tissues"], image: "assets/img/soap.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "I have ___ snacks.", answer: "some", options: ["some", "any", "much"], image: "assets/img/snacks.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "I don’t have ___ shampoo.", answer: "any", options: ["any", "some", "a"], image: "assets/img/shampoo.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Do you have ___ toothpaste?", answer: "any", options: ["any", "some", "many"], image: "assets/img/toothpaste.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Do you have any soap? Yes, I ___.", answer: "do", options: ["do", "have", "am"] },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Do you have any sunscreen? No, I ___.", answer: "don’t", options: ["don’t", "haven’t", "doesn’t"] },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Do you have any tissues?", options: ["Do you have any tissues?", "Do you have some any tissues?", "Do you any tissues have?"], image: "assets/img/tissues.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "We have ___ snacks for the plane. We don’t have ___ water.", answer: "some, any", options: ["some, any", "any, some", "a, some"], image: "assets/img/snacks.webp" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "We don’t have ___ tissues. (some / any)", answer: "any", accept: ["any"] },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Do you have any toothpaste?", words: ["Do", "you", "have", "any", "toothpaste?"] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "How does -ed sound in this word?", answer: "/t/", options: ["/t/", "/ɪd/", "/d/"], image: "assets/img/walked.webp", speak: "walked" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "How does -ed sound in this word?", answer: "/ɪd/", options: ["/ɪd/", "/t/", "/d/"], image: "assets/img/waited.webp", speak: "waited" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "How does -ed sound in this word?", answer: "/d/", options: ["/d/", "/ɪd/", "/t/"], image: "assets/img/showed.webp", speak: "showed" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has an extra beat (-id)?", answer: "wanted", options: ["wanted", "jumped", "played"], image: "assets/img/wanted.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word sounds like /t/ at the end?", answer: "jumped", options: ["jumped", "waited", "played"], image: "assets/img/jumped.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word sounds like /d/ at the end?", answer: "played", options: ["played", "walked", "wanted"], image: "assets/img/played.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Look at the picture. They ___ for the plane.", answer: "waited", options: ["waited", "walked", "showed"], image: "assets/img/waited.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Look at the picture. Max ___ his passport.", answer: "showed", options: ["showed", "jumped", "waited"], image: "assets/img/showed.webp" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which word has only one beat?", answer: "walked", options: ["walked", "waited", "wanted"], hint: "Clap it." },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which word has two beats?", answer: "waited", options: ["waited", "walked", "played"], image: "assets/img/waited.webp", hint: "Clap: wait-ed" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "We ___ to the gate. (walk)", answer: "walked", accept: ["walked"], image: "assets/img/walked.webp" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "We ___ a game on the plane. (play)", answer: "played", accept: ["played"], image: "assets/img/played.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who is the letter from?", passage: "We’re on vacation! On Saturday morning, we started our trip in the car. Now it’s sunny and we play on the beach every day. See you soon! Love, Holly", answer: "Holly", options: ["Holly", "Amy", "Dad"], hint: "Read the last word." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "How did the family start the trip?", passage: "We’re on vacation! On Saturday morning, we started our trip in the car.", answer: "in the car", options: ["in the car", "by boat", "by train"] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What happened on the road?", passage: "But then the car stopped on the road. Dad looked at the engine. Oh no!", answer: "The car stopped.", options: ["The car stopped.", "They saw a boat.", "They found a hotel."], hint: "Read the first sentence." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who fixed the car?", passage: "We waited for an hour. After that, a mechanic arrived and fixed the car.", answer: "a mechanic", options: ["a mechanic", "Dad", "Amy"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "How long did they wait?", passage: "We waited for an hour. After that, a mechanic arrived and fixed the car.", answer: "an hour", options: ["an hour", "a day", "a week"] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "When did they arrive at the hotel?", passage: "Finally, we arrived at the hotel late in the evening. We were very tired!", answer: "late in the evening", options: ["late in the evening", "in the morning", "at lunchtime"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What is the weather like now?", passage: "Now it’s sunny and we play on the beach every day. See you soon! Love, Holly", answer: "sunny", options: ["sunny", "rainy", "snowy"], hint: "Read the first sentence." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: They play on the beach every day.", passage: "Now it’s sunny and we play on the beach every day. See you soon! Love, Holly", answer: "True", hint: "Read the first sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "The car ___ on the road.", answer: "stopped", options: ["stopped", "stoped", "stop"] },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "We waited for an hour. ___, a mechanic arrived.", answer: "After that", options: ["After that", "First", "Dear"] },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "Dad ___ at the engine. (look)", answer: "looked", accept: ["looked"], image: "assets/img/letter-2.webp" },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Finally, we arrived at the hotel.", words: ["Finally,", "we", "arrived", "at", "the", "hotel."] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "We started our trip on Saturday.", words: ["We", "started", "our", "trip", "on", "Saturday."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "How did Leo travel?", passage: "Leo went to the mountains by train. He stayed for one week.", answer: "by train", options: ["by train", "by boat", "by plane"] },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "How did Amy travel?", passage: "Amy went to an island by boat. She stayed for five days.", answer: "by boat", options: ["by boat", "by car", "by train"] },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Where did Leo go?", passage: "Leo went to the mountains by train. He stayed for one week.", answer: "to the mountains", options: ["to the mountains", "to an island", "to the beach"] },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "How long did Max stay?", passage: "Max went to Grandpa’s city by plane. He stayed for two weeks.", answer: "two weeks", options: ["two weeks", "five days", "one week"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "by plane", options: ["by plane", "by boat", "by train"], image: "assets/img/plane.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "envelope", options: ["envelope", "stamp", "newspaper"], image: "assets/img/envelope.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Where ___ you go?", answer: "did", options: ["did", "do", "are"] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Where did you go? I ___ to the mountains.", answer: "went", options: ["went", "go", "goed"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "What goes on the first line?", passage: "Amy Brown, 12 Sunny Street, Seaside Town, England", answer: "the name", options: ["the name", "the country", "the town"], image: "assets/img/envelope.webp", hint: "Look at the address." },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "We went by boat.", options: ["We went by boat.", "We went by the boat.", "We went on by boat."], image: "assets/img/boat.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "What goes on the last line?", passage: "Amy Brown, 12 Sunny Street, Seaside Town, England", answer: "the country", options: ["the country", "the name", "the street"], image: "assets/img/envelope.webp", hint: "Look at the address." },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "How did you travel? ___ car.", answer: "By", accept: ["By", "by"] },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "How did you travel?", words: ["How", "did", "you", "travel?"] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Which one do you show at the airport?", answer: "passport", options: ["passport", "toothpaste", "envelope"], image: "assets/img/passport.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "How much ___ do you have? I have a little.", answer: "money", options: ["money", "coins", "suitcases"], image: "assets/img/money.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Do you have any sunscreen? Yes, I have ___ sunscreen.", answer: "some", options: ["some", "any", "many"], image: "assets/img/sunscreen.webp" },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "Which word ends with /ɪd/?", answer: "waited", options: ["waited", "walked", "showed"] },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "First, we walked to the gate. ___, we got on the plane.", answer: "Then", options: ["Then", "Dear", "Love"] },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "How much luggage do you have?", options: ["How much luggage do you have?", "How many luggage do you have?", "How much luggages do you have?"], image: "assets/img/luggage.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit8-gate-8", title: "Gate 8", titleWords: ["Gate", "8"], course: "Family and Friends 4 · Unit 8", unit: "How much time do we have?",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Max and Holly’s family flight: the child checks in, walks through the terminal and boards at Gate 8, collecting passport stamps",
      navigation: "a split-flap departures board: one flight row per lesson (flight number, lesson, gate, status) that turns from ON TIME to BOARDED once its words are heard; then the passport, the lost-and-found desk and the games",
      signature: "words on boarding passes whose stub is punched once heard; grammar on fold-out in-flight safety cards; a currency counter for how much and how many; a passport the child fills with ten round entry stamps in the big review",
      fonts: ["Anton", "Quicksand", "Patrick Hand"],
      palette: ["#123c3f", "#ffb627", "#e4572e", "#7cc6fe", "#23867a", "#f4f1ea", "#0b1a1c"],
      motifs: ["split-flap board letters", "boarding passes with tear-off stubs", "runway dashes", "airmail stripes", "round passport stamps"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Holly and Max with their suitcases at a big airport window, a plane waiting outside and a departures board above them", line: "Help Max and Holly get to Gate 8 in time.", lineVi: "Giúp Max và Holly đến cửa số 8 kịp giờ bay.", start: "Check in", focus: "62% 50%" },
    guide: { name: "Holly", image: img("holly"), alt: "Holly waving, holding her passport", hello: "Hi, I’m Holly! Let’s fill your passport with stamps.", helloVi: "Chào em, mình là Holly! Cùng đóng dấu đầy hộ chiếu nhé." },
    things, washItems,
    lessons,
    final: {
      intro: "Answer a question to get each stamp in your passport.", introVi: "Trả lời câu hỏi để được đóng từng con dấu vào hộ chiếu.",
      stop: img("passport-pages"),
      summary: [
        { lesson: "At the airport", lessonVi: "Ở sân bay", cue: "How much time do we have?", cueVi: "Mình còn bao nhiêu thời gian?", reply: "We have one hour.", replyVi: "Mình còn một tiếng.", key: "Where’s …? It’s in …", keyVi: "hỏi đồ vật ở đâu" },
        { lesson: "How much? How many?", lessonVi: "Bao nhiêu?", cue: "How many coins do we have?", cueVi: "Mình có bao nhiêu đồng xu?", reply: "We have a few coins. We have a little money.", replyVi: "Mình có vài đồng xu. Mình có một ít tiền.", key: "many, a few · much, a little", keyVi: "đếm được / không đếm được" },
        { lesson: "Pack your wash bag", lessonVi: "Soạn túi đồ vệ sinh", cue: "Do you have any toothpaste?", cueVi: "Bạn có kem đánh răng không?", reply: "Yes, I do. I have some toothpaste.", replyVi: "Có. Mình có một ít kem đánh răng.", key: "some · any", keyVi: "khẳng định / phủ định, câu hỏi" },
        { lesson: "-ed: t, id, d", lessonVi: "Đuôi -ed", cue: "walked, waited, showed", cueVi: "đi bộ, chờ, cho xem", reply: "We walked to the gate. We waited. Max showed his passport.", replyVi: "Cả nhà đi bộ đến cửa. Cả nhà chờ. Max đưa hộ chiếu ra.", key: "/t/ · /ɪd/ · /d/", keyVi: "ba cách đọc -ed" },
        { lesson: "A letter from vacation", lessonVi: "Lá thư kỳ nghỉ", cue: "First, the car stopped.", cueVi: "Đầu tiên, xe dừng lại.", reply: "Finally, we arrived at the hotel.", replyVi: "Cuối cùng, cả nhà đến khách sạn.", key: "First, Then, After that, Finally", keyVi: "kể theo thứ tự" },
        { lesson: "My vacation", lessonVi: "Kỳ nghỉ của em", cue: "Where did you go? How did you travel?", cueVi: "Bạn đã đi đâu? Bạn đi bằng gì?", reply: "I went to the mountains. By train.", replyVi: "Mình đã đi vùng núi. Bằng tàu hỏa.", key: "by + plane / train / car / boat", keyVi: "phương tiện, không có the" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "passport",
      items: [
        { word: "passport", vi: "hộ chiếu", image: img("passport") },
        { word: "suitcase", vi: "vali", image: img("suitcase") },
        { word: "coin", vi: "đồng xu", image: img("coin") },
        { word: "newspaper", vi: "tờ báo", image: img("newspaper") },
        { word: "luggage", vi: "hành lý", image: img("luggage") },
        { word: "toothpaste", vi: "kem đánh răng", image: img("toothpaste") },
        { word: "sunscreen", vi: "kem chống nắng", image: img("sunscreen") },
        { word: "hotel", vi: "khách sạn", image: img("letter-4") },
        { word: "beach", vi: "bãi biển", image: img("letter-5") },
        { word: "by plane", vi: "bằng máy bay", image: img("plane") },
      ],
      board: "{n} of {total} stamps in the passport", boardVi: "Đã có {n}/{total} con dấu trong hộ chiếu",
      got: "Stamp! {word}.", gotVi: "Đóng dấu! {vi}.",
      all: "Your passport is full! Board the plane at Gate 8.", allVi: "Hộ chiếu đầy dấu rồi! Lên máy bay ở cửa số 8 thôi.",
      again: "Start a new passport", againVi: "Làm hộ chiếu mới",
      how: "Answer to get the next stamp.",
      cheerAll: "Have a good flight!", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
