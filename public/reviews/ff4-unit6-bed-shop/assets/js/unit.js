/* Sweet Dreams Bed Shop, Family and Friends 4 Unit 6 “The best bed!” (Student Book pages 48–53).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/showroom.js.
   The story, the song, the reading and the fable are retold in our own words around the book's words and grammar.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the price tag's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#261c3b", accent1: "#c3b1ef", accent2: "#a63d2a", accent3: "#ffcf5c", accent4: "#2e5c8a", paper: "#fbf5ec", ink: "#24170f" };

  const story = {
    title: "The best bed!", titleVi: "Chiếc giường tốt nhất!", right: ["Max", "Assistant"],
    panels: [
      { image: img("story-1"), alt: "Max sits on his broken bed in his bedroom; Mom comes in and smiles", lines: [
        ["Max", "Oh no, Mom! My bed is broken. I’m sorry!", "Ôi không, mẹ ơi! Giường của con hỏng rồi. Con xin lỗi!"],
        ["Mom", "It’s OK, Max. That bed is very old. Let’s go and buy a new one.", "Không sao đâu Max. Cái giường đó cũ lắm rồi. Mình đi mua giường mới nhé."]] },
      { image: img("story-2"), alt: "In the bed shop, Max sits on a very big bed and frowns; Mom points at it", lines: [
        ["Mom", "Look at this big bed. It’s bigger than your old bed.", "Nhìn chiếc giường to này xem. Nó to hơn giường cũ của con."],
        ["Max", "Hmm, it’s hard. My old bed is more comfortable.", "Ừm, nó cứng quá. Giường cũ của con thoải mái hơn."]] },
      { image: img("story-3"), alt: "Dad presses a thick soft mattress; Max lies on it and shrugs", lines: [
        ["Dad", "Try this one, Max. It’s soft!", "Thử cái này đi Max. Nó mềm lắm!"],
        ["Max", "It’s nice, but my old bed is better.", "Cũng được ạ, nhưng giường cũ của con tốt hơn."]] },
      { image: img("story-4"), alt: "Max runs to a modern bed shaped like an airplane, with wings and a propeller", lines: [
        ["Max", "Wow! An airplane bed! It’s so modern. Can I have it, please?", "Oa! Giường máy bay! Nó hiện đại quá. Con mua cái này được không ạ?"]] },
      { image: img("story-5"), alt: "Dad looks at the big price tag on the airplane bed; the shop assistant holds up a toolbox", lines: [
        ["Dad", "Sorry, Max. It’s the most expensive bed in the shop. Let’s look at something less expensive.", "Xin lỗi Max. Đó là chiếc giường đắt nhất cửa hàng. Mình tìm cái nào rẻ hơn nhé."],
        ["Assistant", "Or we can repair your old bed!", "Hoặc chúng tôi có thể sửa giường cũ cho cháu!"]] },
      { image: img("story-6"), alt: "At home, Max jumps happily on his repaired old wooden bed; Dad gives a thumbs up", lines: [
        ["Max", "Yes, please! My old bed is the best of all!", "Vâng ạ! Giường cũ của con là tốt nhất!"],
        ["Dad", "Great. And a repair is cheaper than a new bed!", "Tuyệt. Mà sửa thì rẻ hơn mua giường mới!"]] },
    ],
  };

  /* Lesson 6: a modern version of The Boy Who Cried Wolf (the book's speaking pictures, told in our own words) */
  const lily = {
    title: "The Girl Who Cried “Snake!”", titleVi: "Cô bé kêu “Có rắn!”", right: ["Mom"],
    panels: [
      { image: img("lily-1"), alt: "Lily sits on the garden steps looking bored; through the window, Mom is reading inside", lines: [
        ["Story", "Lily was bored in the garden. Her mom was inside the house.", "Lily thấy chán khi ở ngoài vườn. Mẹ bạn ấy ở trong nhà."]] },
      { image: img("lily-2"), alt: "Lily cups her hands and shouts, grinning; there is no snake anywhere", lines: [
        ["Lily", "Help! Help! I can see a snake!", "Cứu với! Cứu với! Con thấy một con rắn!"]] },
      { image: img("lily-3"), alt: "Mom runs out of the house in a hurry; Lily laughs and points at the empty grass", lines: [
        ["Mom", "Where’s the snake?", "Con rắn đâu?"],
        ["Lily", "There’s no snake. It’s a joke!", "Không có rắn đâu ạ. Con đùa thôi!"]] },
      { image: img("lily-4"), alt: "The next day, a real green snake is in the grass near Lily; she shouts, scared", lines: [
        ["Story", "The next day, there was a real snake.", "Ngày hôm sau, có một con rắn thật."],
        ["Lily", "Help! A snake! It’s true this time!", "Cứu với! Có rắn! Lần này là thật đấy!"]] },
      { image: img("lily-5"), alt: "Inside, Mom keeps reading and shakes her head; outside, Lily climbs onto a garden chair, away from the snake", lines: [
        ["Mom", "That’s not true, Lily. I’m staying inside.", "Không phải thật đâu Lily. Mẹ ở trong nhà thôi."],
        ["Story", "Now Lily always tells the truth.", "Từ đó Lily luôn nói thật."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 48) ---------- */
    {
      id: "1", title: "My bed broke!", titleVi: "Giường của tớ hỏng rồi!", sub: "Ten describing words, and Max’s trip to the bed shop", subVi: "Mười từ miêu tả, và chuyến đi cửa hàng giường của Max",
      stop: img("story-1"), page: 48,
      words: [
        w("break", "làm vỡ, làm hỏng", "break", "My bed broke last night.", "Tối qua giường của mình bị hỏng.", { tag: "do", say: "break. broke" }),
        w("repair", "sửa chữa", "repair", "We can repair your old bed.", "Chúng tôi có thể sửa giường cũ cho bạn.", { tag: "do" }),
        w("comfortable", "thoải mái, êm", "comfortable", "My old bed is very comfortable.", "Giường cũ của mình rất êm.", { tag: "feel" }),
        w("hard", "cứng", "hard", "This bed is hard.", "Chiếc giường này cứng.", { tag: "feel" }),
        w("soft", "mềm", "soft", "This pillow is soft.", "Chiếc gối này mềm.", { tag: "feel" }),
        w("expensive", "đắt", "expensive", "This gold bed is very expensive.", "Chiếc giường vàng này rất đắt.", { tag: "price" }),
        w("cheap", "rẻ", "cheap", "This little lamp is cheap.", "Chiếc đèn nhỏ này rẻ.", { tag: "price" }),
        w("wooden", "bằng gỗ", "wooden", "This is a wooden chair.", "Đây là một chiếc ghế gỗ.", { tag: "made" }),
        w("metal", "bằng kim loại", "metal", "This chair is metal.", "Chiếc ghế này bằng kim loại.", { tag: "made" }),
        w("modern", "hiện đại", "modern", "This lamp is very modern.", "Chiếc đèn này rất hiện đại.", { tag: "made" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Oh no! · Ôi không!", title: "Say what happened", titleVi: "Nói chuyện gì đã xảy ra", formula: "My + bed + is broken / broke",
          en: "Say sorry when something breaks.", vi: "Xin lỗi khi làm hỏng đồ.", image: img("story-1"),
          examples: [["Oh no! My bed is broken. I’m sorry!", "Ôi không! Giường của con hỏng rồi. Con xin lỗi!"], ["It’s OK. It’s very old.", "Không sao. Nó cũ lắm rồi."]] },
        { step: "Step 2 · Let’s! · Mình cùng…!", title: "Make a plan", titleVi: "Rủ nhau làm gì", formula: "Let’s + go and buy + a new one",
          en: "Use Let’s to plan together.", vi: "Dùng Let’s để rủ cùng làm.", image: img("story-2"),
          examples: [["Let’s go and buy a new one.", "Mình đi mua cái mới nhé."], ["Let’s look at something less expensive.", "Mình tìm cái nào rẻ hơn nhé."]] },
        { step: "Step 3 · Try it! · Thử đi!", title: "Try a bed", titleVi: "Thử giường", formula: "Try + this one. + It’s + soft!",
          en: "Say how it feels.", vi: "Nói cảm giác thế nào.", image: img("story-3"),
          examples: [["Try this one. It’s soft!", "Thử cái này đi. Nó mềm lắm!"], ["It’s hard.", "Nó cứng quá."]] },
        { step: "Step 4 · Please · Làm ơn", title: "Ask nicely", titleVi: "Hỏi xin lịch sự", formula: "Can + I + have + it, please?",
          en: "Ask with Can I … please?", vi: "Hỏi xin bằng Can I … please?", image: img("story-4"),
          examples: [["Can I have it, please?", "Con mua cái này được không ạ?"], ["Yes, please!", "Vâng ạ!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Oh no!", build: [["[who:My bed]", "giường của con"], ["[be:is]", "thì"], ["[key:broken].", "hỏng rồi"]], vi: "Giường của con hỏng rồi." },
        { step: 1, image: img("break"), top: "break → broke", pair: ["break", "broke"], vi: "broke là quá khứ của break", say: "break. broke" },
        { step: 1, image: img("story-1"), top: "Sorry!", line: "[plain:I’m] [key:sorry]!", vi: "Con xin lỗi!" },
        { step: 2, image: img("story-2"), top: "A plan", build: [["[key:Let’s]", "mình cùng"], ["[plain:go and buy]", "đi mua"], ["[who:a new one].", "một cái mới"]], vi: "Mình đi mua cái mới nhé." },
        { step: 3, image: img("story-3"), top: "Try it!", build: [["[key:Try]", "thử"], ["[who:this one].", "cái này"]], vi: "Thử cái này đi." },
        { step: 3, images: [img("soft"), img("hard")], top: "Soft or hard?", line: "[who:It|be:’s] [key:soft]!", line2: "[who:It|be:’s] [key:hard].", vi: "Nó mềm! / Nó cứng." },
        { step: 4, image: img("story-4"), top: "Ask nicely", build: [["[be:Can]", "có thể"], ["[who:I]", "con"], ["[key:have]", "có"], ["[plain:it, please]?", "nó, làm ơn"]], vi: "Con mua cái này được không ạ?" },
        { step: 2, image: img("story-5"), ask: { q: "[ask:Is] [who:the airplane bed] [key:cheap]?", a: "[plain:No!] [who:It|be:’s] [key:the most expensive] [plain:bed]." }, vi: "Giường máy bay có rẻ không?", aVi: "Không! Nó là giường đắt nhất." },
        { step: 4, image: img("story-6"), ask: { q: "[ask:Which] [plain:bed] [be:is] [key:the best]?", a: "[who:Max’s old bed] [be:is] [key:the best]!" }, vi: "Giường nào tốt nhất?", aVi: "Giường cũ của Max là tốt nhất!" },
      ] },
      story,
      oops: { wrong: "My bed breaked yesterday.", right: "My bed broke yesterday.", tip: "break → broke (not breaked).", tipVi: "break → broke (không viết breaked)." },
    },

    /* ---------- Lesson 2 · Grammar 1: long adjectives (page 49) ---------- */
    {
      id: "2", title: "More comfortable", titleVi: "Thoải mái hơn", sub: "more / less … than, the most / the least", subVi: "more / less … than, the most / the least",
      stop: img("spaceship-bed"), page: 49,
      words: [
        w("the metal bed", "giường kim loại", "metal-bed", "The metal bed is the least expensive.", "Giường kim loại rẻ nhất.", { tag: "made" }),
        w("the wooden bed", "giường gỗ", "wooden-bed", "The wooden bed is more comfortable than the metal one.", "Giường gỗ êm hơn giường kim loại.", { tag: "made" }),
        w("the spaceship bed", "giường tàu vũ trụ", "spaceship-bed", "The spaceship bed is the most modern.", "Giường tàu vũ trụ hiện đại nhất.", { tag: "made" }),
        w("beautiful", "đẹp", "beautiful", "This house is beautiful.", "Ngôi nhà này đẹp.", { tag: "feel" }),
        w("more beautiful", "đẹp hơn", "more-beautiful", "House B is more beautiful than house A.", "Nhà B đẹp hơn nhà A.", { tag: "more" }),
        w("the most beautiful", "đẹp nhất", "most-beautiful", "House C is the most beautiful.", "Nhà C đẹp nhất.", { tag: "most" }),
        w("the least beautiful", "kém đẹp nhất", "least-beautiful", "House A is the least beautiful.", "Nhà A kém đẹp nhất.", { tag: "most" }),
        w("happier", "vui hơn", "happier", "Max is happier than Holly today.", "Hôm nay Max vui hơn Holly.", { tag: "more" }),
      ],
      grammar: { title: "Comparing long adjectives", titleVi: "So sánh tính từ dài", steps: [
        { step: "Step 1 · More · Hơn", title: "more … than", titleVi: "… hơn …", formula: "A + is + more + adjective + than + B",
          arrows: [["comfortable", "more comfortable", "Tính từ dài (2 âm tiết trở lên) → thêm more phía trước."], ["more comfortable", "more comfortable than this one", "So sánh với vật khác → thêm than."]],
          en: "Long words: more … than.", vi: "Tính từ dài: more … than.", images: [img("wooden-bed"), img("metal-bed")],
          examples: [["My bed is more comfortable than this one.", "Giường của mình êm hơn chiếc này."], ["The spaceship bed is more modern than the wooden one.", "Giường tàu vũ trụ hiện đại hơn giường gỗ."]] },
        { step: "Step 2 · Less · Kém hơn", title: "less … than", titleVi: "… kém hơn …", formula: "A + is + less + adjective + than + B",
          arrows: [["more expensive", "less expensive", "Ít hơn → dùng less thay cho more."], ["less expensive", "less expensive than a new bed", "Thêm than + vật được so sánh."]],
          en: "less is the opposite of more.", vi: "less ngược nghĩa với more.", images: [img("cheap"), img("expensive")],
          examples: [["A repair is less expensive than a new bed.", "Sửa giường rẻ hơn mua giường mới."], ["The metal bed is less comfortable than the wooden one.", "Giường kim loại kém êm hơn giường gỗ."]] },
        { step: "Step 3 · Most · Nhất", title: "the most / the least", titleVi: "nhất / kém nhất", formula: "This + is + the most / the least + adjective + thing",
          arrows: [["expensive", "the most expensive", "Cao nhất trong cả nhóm → the most."], ["expensive", "the least expensive", "Thấp nhất trong cả nhóm → the least."], ["the most expensive bed", "the most expensive bed in the shop", "Thêm in + nơi chốn."]],
          en: "One is top of the group: the most.", vi: "Một vật đứng đầu cả nhóm: the most.", images: [img("metal-bed"), img("wooden-bed"), img("spaceship-bed")],
          examples: [["It’s the most expensive bed in the shop.", "Đó là chiếc giường đắt nhất cửa hàng."], ["This is the least expensive one.", "Đây là cái rẻ nhất."]] },
        { step: "Step 4 · -y words · Từ đuôi -y", title: "happy → happier → the happiest", titleVi: "vui → vui hơn → vui nhất", formula: "adjective-y → -ier + than / the + -iest",
          arrows: [["happy", "happier", "2 âm tiết, tận cùng -y → đổi y thành i, thêm er."], ["happy", "the happiest", "Nhất → the + đổi y thành i, thêm est."], ["more happy", "happier", "Đuôi -y thì không dùng more."]],
          en: "Words ending in -y: -ier, the -iest.", vi: "Tính từ đuôi -y: -ier, the -iest.", image: img("happier"),
          examples: [["Max is happier than Holly.", "Max vui hơn Holly."], ["Max is the happiest boy in the shop!", "Max là cậu bé vui nhất cửa hàng!"]] },
      ], slides: [
        { step: 1, images: [img("wooden-bed"), img("metal-bed")], top: "Long word", pair: ["comfortable", "more comfortable"], vi: "Tính từ dài → more + tính từ", say: "comfortable. more comfortable" },
        { step: 1, images: [img("wooden-bed"), img("metal-bed")], top: "Compare two", build: [["[who:My bed]", "giường của mình"], ["[be:is]", "thì"], ["[key:more comfortable]", "êm hơn"], ["[plain:than this one].", "chiếc này"]], vi: "Giường của mình êm hơn chiếc này." },
        { step: 1, bad: "My bed is comfortabler than this one.", line: "[who:My bed] [be:is] [key:more comfortable] [plain:than this one].", vi: "Tính từ dài không thêm -er." },
        { step: 2, images: [img("cheap"), img("expensive")], top: "less = not so", pair: ["more", "less"], vi: "less: kém hơn, ít hơn", say: "more. less" },
        { step: 2, image: img("story-6"), top: "Cheaper!", build: [["[who:A repair]", "việc sửa"], ["[be:is]", "thì"], ["[key:less expensive]", "rẻ hơn"], ["[plain:than a new bed].", "mua giường mới"]], vi: "Sửa giường rẻ hơn mua giường mới." },
        { step: 3, images: [img("metal-bed"), img("wooden-bed"), img("spaceship-bed")], top: "Top of the group", build: [["[who:It|be:’s]", "nó là"], ["[key:the most expensive]", "đắt nhất"], ["[plain:bed]", "chiếc giường"], ["[plain:in the shop].", "trong cửa hàng"]], vi: "Đó là chiếc giường đắt nhất cửa hàng." },
        { step: 3, image: img("most-beautiful"), top: "The most", line: "[who:House C] [be:is] [key:the most beautiful].", vi: "Nhà C đẹp nhất." },
        { step: 3, image: img("least-beautiful"), top: "The least", line: "[who:House A] [be:is] [key:the least beautiful].", vi: "Nhà A kém đẹp nhất." },
        { step: 4, image: img("happier"), top: "-y words", pair: ["happy", "happier"], vi: "happy → happier (đổi y thành i, thêm er)", say: "happy. happier. the happiest" },
        { step: 4, bad: "Max is more happy than Holly.", line: "[who:Max] [be:is] [key:happier] [plain:than Holly].", vi: "Đuôi -y: dùng -ier, không dùng more." },
        { step: 1, images: [img("spaceship-bed"), img("wooden-bed")], ask: { q: "[ask:Which] [plain:bed] [be:is] [key:more modern]?", a: "[who:The spaceship bed] [be:is] [key:more modern]." }, vi: "Giường nào hiện đại hơn?", aVi: "Giường tàu vũ trụ hiện đại hơn." },
        { step: 3, images: [img("least-beautiful"), img("more-beautiful"), img("most-beautiful")], ask: { q: "[ask:Which] [plain:house] [be:is] [key:the most beautiful]?", a: "[who:I] [be:think] [plain:house C] [be:is] [key:the most beautiful]." }, vi: "Nhà nào đẹp nhất?", aVi: "Mình nghĩ nhà C đẹp nhất." },
      ] },
      builder: {
        how: "Pick two beds and a word, then tap a coloured block to hear the sentence.", howVi: "Chọn hai chiếc giường và một từ, rồi chạm vào khối màu để nghe câu.",
        pickers: [
          { label: "Pick two beds", labelVi: "Chọn hai giường", options: [{ label: "wooden + metal", image: img("wooden-bed") }, { label: "spaceship + wooden", image: img("spaceship-bed") }] },
          { label: "Pick a word", labelVi: "Chọn một từ", options: [{ label: "comfortable" }, { label: "expensive" }, { label: "modern" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[ask:Which] [plain:bed] [be:is] [key:more comfortable]?", a: "[who:The wooden bed] [be:is] [key:more comfortable] [plain:than the metal one].", qVi: "Giường nào êm hơn?", aVi: "Giường gỗ êm hơn giường kim loại.", image: img("wooden-bed") },
          { pick: [0, 1], q: "[ask:Which] [plain:bed] [be:is] [key:more expensive]?", a: "[who:The wooden bed] [be:is] [key:more expensive] [plain:than the metal one].", qVi: "Giường nào đắt hơn?", aVi: "Giường gỗ đắt hơn giường kim loại.", image: img("wooden-bed") },
          { pick: [0, 2], q: "[ask:Which] [plain:bed] [be:is] [key:less modern]?", a: "[who:The wooden bed] [be:is] [key:less modern] [plain:than the metal one].", qVi: "Giường nào kém hiện đại hơn?", aVi: "Giường gỗ kém hiện đại hơn giường kim loại.", image: img("metal-bed") },
          { pick: [1, 0], q: "[ask:Which] [plain:bed] [be:is] [key:more comfortable]?", a: "[who:The spaceship bed] [be:is] [key:more comfortable] [plain:than the wooden one].", qVi: "Giường nào êm hơn?", aVi: "Giường tàu vũ trụ êm hơn giường gỗ.", image: img("spaceship-bed") },
          { pick: [1, 1], q: "[ask:Which] [plain:bed] [be:is] [key:the most expensive]?", a: "[who:The spaceship bed] [be:is] [key:the most expensive] [plain:in the shop].", qVi: "Giường nào đắt nhất?", aVi: "Giường tàu vũ trụ đắt nhất cửa hàng.", image: img("spaceship-bed") },
          { pick: [1, 2], q: "[ask:Which] [plain:bed] [be:is] [key:more modern]?", a: "[who:The spaceship bed] [be:is] [key:more modern] [plain:than the wooden one].", qVi: "Giường nào hiện đại hơn?", aVi: "Giường tàu vũ trụ hiện đại hơn giường gỗ.", image: img("spaceship-bed") },
        ],
        legend: [["ask", "Which?"], ["be", "is"], ["who", "the bed"], ["key", "more / less / the most"], ["plain", "the rest"]],
      },
      oops: { wrong: "It’s the most cheap bed.", right: "It’s the cheapest bed.", tip: "Short words take -er and -est, not more and most.", tipVi: "Tính từ ngắn thêm -er, -est, không dùng more, most." },
    },

    /* ---------- Lesson 3 · Grammar 2 and song: irregular comparatives (page 50) ---------- */
    {
      id: "3", title: "The best of all!", titleVi: "Tốt nhất luôn!", sub: "good, better, the best · bad, worse, the worst · a song", subVi: "good, better, the best · bad, worse, the worst · một bài hát",
      stop: img("bike-best"), page: 50,
      words: [
        w("good", "tốt", "bike-good", "Bike number one is good.", "Xe đạp số một tốt.", { tag: "good" }),
        w("better", "tốt hơn", "bike-better", "Bike number two is better than bike number one.", "Xe số hai tốt hơn xe số một.", { tag: "good" }),
        w("the best", "tốt nhất", "bike-best", "Bike number three is the best.", "Xe số ba tốt nhất.", { tag: "good" }),
        w("bad", "tệ", "cake-bad", "This cake is bad.", "Chiếc bánh này tệ.", { tag: "bad" }),
        w("worse", "tệ hơn", "cake-worse", "This cake is worse.", "Chiếc bánh này tệ hơn.", { tag: "bad" }),
        w("the worst", "tệ nhất", "cake-worst", "This cake is the worst!", "Chiếc bánh này tệ nhất!", { tag: "bad" }),
      ],
      grammar: { title: "Good, better, the best", titleVi: "Tốt, tốt hơn, tốt nhất", steps: [
        { step: "Step 1 · Good · Tốt", title: "good → better → the best", titleVi: "tốt → tốt hơn → tốt nhất", formula: "good → better → the best",
          arrows: [["good", "better", "good không thêm -er: đổi hẳn thành better."], ["good", "the best", "Tốt nhất → the best."], ["more good", "better", "Không nói more good."]],
          en: "good changes to better and the best.", vi: "good đổi thành better và the best.", images: [img("bike-good"), img("bike-better"), img("bike-best")],
          examples: [["This bed is good. This one is better.", "Giường này tốt. Cái này tốt hơn."], ["And this one is the best!", "Còn cái này tốt nhất!"]] },
        { step: "Step 2 · Bad · Tệ", title: "bad → worse → the worst", titleVi: "tệ → tệ hơn → tệ nhất", formula: "bad → worse → the worst",
          arrows: [["bad", "worse", "bad không thêm -er: đổi hẳn thành worse."], ["bad", "the worst", "Tệ nhất → the worst."], ["badder", "worse", "Không có từ badder."]],
          en: "bad changes to worse and the worst.", vi: "bad đổi thành worse và the worst.", images: [img("cake-bad"), img("cake-worse"), img("cake-worst")],
          examples: [["This cake is bad. This one is worse.", "Bánh này tệ. Cái này tệ hơn."], ["And this one is the worst.", "Còn cái này tệ nhất."]] },
        { step: "Step 3 · Than · So với", title: "better than, the best of all", titleVi: "tốt hơn …, tốt nhất trong tất cả", formula: "A + is + better / worse + than + B",
          arrows: [["better", "better than bike number two", "So sánh hai vật → thêm than."], ["the best", "the best of all", "Nhấn mạnh tốt nhất trong tất cả → thêm of all."]],
          en: "Two things: than. All of them: of all.", vi: "Hai vật: than. Tất cả: of all.", image: img("story-6"),
          examples: [["Bike number three is better than bike number two.", "Xe số ba tốt hơn xe số hai."], ["My old bed is the best of all!", "Giường cũ của mình là tốt nhất!"]] },
      ], slides: [
        { step: 1, images: [img("bike-good"), img("bike-better"), img("bike-best")], top: "Good, better, best", pair: ["good", "better"], vi: "good → better → the best", say: "good. better. the best" },
        { step: 1, image: img("bike-best"), top: "The best", build: [["[who:Bike number three]", "xe số ba"], ["[be:is]", "thì"], ["[key:the best]!", "tốt nhất"]], vi: "Xe số ba tốt nhất!" },
        { step: 1, bad: "This bike is more good.", line: "[who:This bike] [be:is] [key:better].", vi: "Không nói more good. Nói better." },
        { step: 2, images: [img("cake-bad"), img("cake-worse"), img("cake-worst")], top: "Bad, worse, worst", pair: ["bad", "worse"], vi: "bad → worse → the worst", say: "bad. worse. the worst" },
        { step: 2, image: img("cake-worst"), top: "The worst", build: [["[who:This cake]", "chiếc bánh này"], ["[be:is]", "thì"], ["[key:the worst]!", "tệ nhất"]], vi: "Chiếc bánh này tệ nhất!" },
        { step: 3, images: [img("bike-better"), img("bike-good")], top: "Compare two", build: [["[who:Bike two]", "xe số hai"], ["[be:is]", "thì"], ["[key:better]", "tốt hơn"], ["[plain:than bike one].", "xe số một"]], vi: "Xe số hai tốt hơn xe số một." },
        { step: 3, image: img("story-6"), top: "Of all!", line: "[who:My old bed] [be:is] [key:the best] [plain:of all]!", vi: "Giường cũ của mình là tốt nhất!" },
        { step: 2, images: [img("cake-bad"), img("cake-worse")], ask: { q: "[ask:Which] [plain:cake] [be:is] [key:worse]?", a: "[who:Cake two] [be:is] [key:worse] [plain:than cake one]." }, vi: "Bánh nào tệ hơn?", aVi: "Bánh số hai tệ hơn bánh số một." },
        { step: 1, images: [img("bike-good"), img("bike-better"), img("bike-best")], ask: { q: "[ask:Which] [plain:bike] [be:is] [key:the best]?", a: "[who:I] [be:think] [plain:bike number three] [be:is] [key:the best]." }, vi: "Xe đạp nào tốt nhất?", aVi: "Mình nghĩ xe số ba tốt nhất." },
      ] },
      /* our own song for the lesson (the book's song is not copied): one line per day, the answer is the missing word */
      song: {
        title: "My best day of all!", titleVi: "Ngày tuyệt nhất của mình!",
        lines: [
          { day: "Monday", line: "On Monday my day was ___. My kite got stuck in a tree.", answer: "bad", vi: "Thứ Hai ngày của mình thật tệ. Diều của mình mắc trên cây.", image: img("song-monday") },
          { day: "Tuesday", line: "On Tuesday my day was ___. A bee stung me on the knee.", answer: "worse", vi: "Thứ Ba còn tệ hơn. Một con ong đốt vào đầu gối mình.", image: img("song-tuesday") },
          { day: "Wednesday", line: "But Wednesday was ___ of all. I missed the bus in the rain.", answer: "the worst", vi: "Nhưng thứ Tư tệ nhất. Mình lỡ xe buýt dưới mưa.", image: img("song-wednesday") },
          { day: "Thursday", line: "On Thursday my day was ___. I found my little red train.", answer: "good", vi: "Thứ Năm ngày của mình tốt. Mình tìm thấy chiếc tàu hỏa nhỏ màu đỏ.", image: img("song-thursday") },
          { day: "Friday", line: "On Friday my day was ___. I swam fast in the pool.", answer: "better", vi: "Thứ Sáu còn tốt hơn. Mình bơi thật nhanh ở bể bơi.", image: img("song-friday") },
          { day: "Saturday", line: "But Saturday was ___ of all. My friends came over. So cool!", answer: "the best", vi: "Nhưng thứ Bảy tuyệt nhất. Bạn bè đến chơi. Thật tuyệt!", image: img("song-saturday") },
        ],
        source: "A new song for this review, with the words from page 50.",
      },
      oops: { wrong: "Saturday was the goodest day.", right: "Saturday was the best day.", tip: "good → better → the best.", tipVi: "good → better → the best (không có goodest)." },
    },

    /* ---------- Lesson 4 · Phonics: soft c and soft g (page 51) ---------- */
    {
      id: "4", title: "City and giraffe", titleVi: "City và giraffe", sub: "c says s, g says j", subVi: "Chữ c đọc là /s/, chữ g đọc là /dʒ/",
      stop: img("giraffe"), page: 51, cols: 4,
      words: [
        w("city", "thành phố", "city", "We live in a big city.", "Chúng mình sống ở một thành phố lớn.", { tag: "c" }),
        w("ice", "băng, đá", "ice", "Skate on the ice.", "Trượt trên băng.", { tag: "c" }),
        w("dance", "nhảy múa", "dance", "Let’s dance!", "Mình cùng nhảy nào!", { tag: "c" }),
        w("rice", "cơm, gạo", "rice", "I eat rice for dinner.", "Mình ăn cơm vào bữa tối.", { tag: "c" }),
        w("cage", "cái lồng", "cage", "The bird is in a cage.", "Con chim ở trong lồng.", { tag: "g" }),
        w("page", "trang sách", "page", "Turn the page.", "Lật trang sách.", { tag: "g" }),
        w("giraffe", "hươu cao cổ", "giraffe", "The giraffe has a long neck.", "Hươu cao cổ có cái cổ dài.", { tag: "g" }),
        w("stage", "sân khấu", "stage", "The children dance on the stage.", "Các bạn nhỏ nhảy trên sân khấu.", { tag: "g" }),
      ],
      grammar: { title: "Soft c and soft g", titleVi: "Âm c mềm và g mềm", steps: [
        { step: "Step 1 · c says s · c đọc /s/", title: "c before e, i, y", titleVi: "c đứng trước e, i, y", formula: "c + e / i / y → says s",
          arrows: [["city", "c + i → /s/", "c đứng trước i → đọc /s/."], ["rice", "c + e → /s/", "c đứng trước e → đọc /s/."], ["cat", "c + a → /k/", "c trước a, o, u → vẫn đọc /k/."]],
          en: "Before e, i or y, c says s.", vi: "Trước e, i hoặc y, chữ c đọc là /s/.", images: [img("city"), img("rice")],
          examples: [["city, ice, dance, rice", "thành phố, băng, nhảy, cơm"], ["A nice city.", "Một thành phố đẹp."]] },
        { step: "Step 2 · g says j · g đọc /dʒ/", title: "g before e, i, y", titleVi: "g đứng trước e, i, y", formula: "g + e / i / y → says j",
          arrows: [["giraffe", "g + i → /dʒ/", "g đứng trước i → đọc /dʒ/."], ["cage", "g + e → /dʒ/", "g đứng trước e → đọc /dʒ/."], ["goal", "g + o → /g/", "g trước a, o, u → vẫn đọc /g/."]],
          en: "Before e, i or y, g often says j.", vi: "Trước e, i hoặc y, chữ g thường đọc là /dʒ/.", images: [img("giraffe"), img("cage")],
          examples: [["cage, page, giraffe, stage", "lồng, trang sách, hươu cao cổ, sân khấu"], ["A giraffe on the stage!", "Một con hươu cao cổ trên sân khấu!"]] },
        { step: "Step 3 · Sort · Phân loại", title: "Hard or soft?", titleVi: "Âm cứng hay âm mềm?", formula: "look at + the next letter → s or k? j or g?",
          arrows: [["cucumber", "c-u → k", "Nhìn chữ đứng sau c: u → đọc /k/."], ["pencil", "c-i → s", "Chữ sau c là i → đọc /s/."], ["finger", "g-e → g", "Có vài từ ngoại lệ: finger, girl đọc /g/."]],
          en: "Look at the letter after c or g.", vi: "Nhìn chữ cái đứng sau c hoặc g.", images: [img("stage"), img("dance")],
          examples: [["pencil, cereal, police", "bút chì, ngũ cốc, cảnh sát"], ["guitar, goal, camera", "đàn ghi-ta, khung thành, máy ảnh"]] },
      ], slides: [
        { step: 1, image: img("city"), top: "c says s", build: [["[key:c]", "đọc /s/"], ["[plain:ity]", "…"]], vi: "city: c đọc /s/", say: "c. city" },
        { step: 1, images: [img("ice"), img("rice")], top: "Hear the s", line: "[plain:i|key:c|plain:e]", line2: "[plain:ri|key:c|plain:e]", vi: "ice, rice: c đọc /s/", say: "ice. rice" },
        { step: 1, bad: "city = kity", line: "[key:c|plain:ity] = [key:s|plain:ity]", vi: "c trước i đọc /s/, không đọc /k/.", say: "city" },
        { step: 2, image: img("giraffe"), top: "g says j", build: [["[key:g]", "đọc /dʒ/"], ["[plain:iraffe]", "…"]], vi: "giraffe: g đọc /dʒ/", say: "g. giraffe" },
        { step: 2, images: [img("cage"), img("stage")], top: "Hear the j", line: "[plain:ca|key:g|plain:e]", line2: "[plain:sta|key:g|plain:e]", vi: "cage, stage: g đọc /dʒ/", say: "cage. stage" },
        { step: 3, top: "Hard c", pair: ["cucumber", "camera"], vi: "c trước u, a → /k/", say: "cucumber. camera" },
        { step: 3, top: "Hard g", pair: ["guitar", "goal"], vi: "g trước u, o → /g/", say: "guitar. goal" },
        { step: 1, image: img("rice"), ask: { q: "[plain:ri|key:c|plain:e]: [ask:s or k]?", a: "[key:s]! [plain:rice]" }, vi: "rice: c đọc /s/ hay /k/?", aVi: "/s/! rice", say: "rice. s or k?" },
        { step: 2, image: img("page"), ask: { q: "[plain:pa|key:g|plain:e]: [ask:j or g]?", a: "[key:j]! [plain:page]" }, vi: "page: g đọc /dʒ/ hay /g/?", aVi: "/dʒ/! page", say: "page. j or g?" },
      ] },
      /* the sorting tray: words from the book's lesson; 0 c says s, 1 c says k, 2 g says j, 3 g says g */
      sort: {
        title: "Sort the sounds", titleVi: "Phân loại âm",
        bins: [["c says s", "c đọc /s/"], ["c says k", "c đọc /k/"], ["g says j", "g đọc /dʒ/"], ["g says g", "g đọc /g/"]],
        words: [["pencil", 0], ["race", 0], ["cereal", 0], ["police", 0], ["cucumber", 1], ["crayon", 1], ["camera", 1], ["picnic", 1],
          ["giraffe", 2], ["page", 2], ["stage", 2], ["orange", 2], ["guitar", 3], ["goal", 3], ["gloves", 3], ["yogurt", 3]],
      },
      /* three little shop signs to read: our own, made from the lesson's words */
      signs: [
        { title: "CITY CAFE", lines: ["Rice and juice: a nice price!", "Ice cream for dessert."], vi: "Quán Thành Phố: cơm và nước ép giá tốt! Có kem tráng miệng.", image: img("rice") },
        { title: "ICE RINK", lines: ["Dance on the ice in the city.", "Bring your friends!"], vi: "Sân băng: nhảy trên băng giữa thành phố. Rủ bạn bè đến nhé!", image: img("ice") },
        { title: "THE MAGIC BOOK", lines: ["Turn the pages fast.", "A giraffe dances in its cage on a stage!"], vi: "Cuốn sách phép thuật: lật trang thật nhanh, hươu cao cổ nhảy múa trong lồng trên sân khấu!", image: img("page") },
      ],
      oops: { wrong: "giraffe sounds like “goat”", right: "giraffe sounds like “jam”", tip: "g before i says j.", tipVi: "g đứng trước i đọc là /dʒ/." },
    },

    /* ---------- Lesson 5 · Reading: The Ant and the Grasshopper (page 52) ---------- */
    {
      id: "5", title: "The Ant and the Grasshopper", titleVi: "Kiến và Châu chấu", sub: "A fable to read, and its new words", subVi: "Một truyện ngụ ngôn để đọc, và các từ mới",
      stop: img("fable-1"), page: 52,
      words: [
        w("an ant", "con kiến", "ant", "The ant works very hard.", "Chú kiến làm việc rất chăm chỉ.", { tag: "who" }),
        w("a grasshopper", "con châu chấu", "grasshopper", "The grasshopper plays the violin.", "Chú châu chấu chơi đàn vi-ô-lông.", { tag: "who" }),
        w("enormous", "khổng lồ, rất to", "enormous", "The ant carries an enormous piece of corn.", "Chú kiến vác một mẩu ngô khổng lồ.", { tag: "feel" }),
        w("prepare", "chuẩn bị", "prepare", "I must prepare for the winter.", "Mình phải chuẩn bị cho mùa đông.", { tag: "do" }),
        w("worry", "lo lắng", "worry", "Don’t worry about the winter!", "Đừng lo về mùa đông!", { tag: "do" }),
        w("deep", "sâu, dày", "deep", "There is deep snow in the winter.", "Mùa đông có tuyết dày.", { tag: "feel" }),
        w("share", "chia sẻ", "share", "Can I share your food, please?", "Mình ăn chung đồ ăn với bạn được không?", { tag: "do" }),
        w("lazy", "lười biếng", "lazy", "Don’t be lazy!", "Đừng lười biếng!", { tag: "feel" }),
      ],
      /* our own telling of Aesop's fable (the book's text is not copied) */
      reading: {
        title: "The Ant and the Grasshopper", titleVi: "Kiến và Châu chấu",
        paras: [
          { image: img("fable-1"), en: "One hot summer day, a grasshopper sat in the sun and played his violin. An ant walked past with an enormous piece of corn on his back.", vi: "Một ngày hè nóng nực, chú châu chấu ngồi dưới nắng chơi đàn vi-ô-lông. Một chú kiến đi ngang qua, trên lưng vác một mẩu ngô khổng lồ." },
          { image: img("fable-2"), en: "“Stop and play with me!” said the grasshopper. “I can’t,” said the ant. “I must prepare food for the winter.” The grasshopper laughed. “Don’t worry about the winter!”", vi: "“Dừng lại chơi với mình đi!” châu chấu nói. “Mình không thể,” kiến đáp. “Mình phải chuẩn bị thức ăn cho mùa đông.” Châu chấu cười. “Đừng lo về mùa đông!”" },
          { image: img("fable-3"), en: "Then the winter came. There was deep snow everywhere. The grasshopper couldn’t find any food. He was cold and hungry.", vi: "Rồi mùa đông đến. Tuyết dày khắp nơi. Châu chấu không tìm được chút thức ăn nào. Chú vừa lạnh vừa đói." },
          { image: img("fable-4"), en: "“Can I share your food, please?” he asked the ant. The ant was kind and gave him some corn. “Next summer, don’t be lazy,” said the ant. “Work hard and get ready!”", vi: "“Mình ăn chung đồ ăn với bạn được không?” chú hỏi kiến. Kiến tốt bụng cho chú một ít ngô. “Mùa hè tới đừng lười nhé,” kiến nói. “Hãy chăm chỉ và chuẩn bị sẵn sàng!”" },
        ],
        source: "Retold for this review from Aesop’s fable (Student Book page 52).",
      },
      grammar: { kind: "talk", title: "Useful language from the fable", titleVi: "Mẫu câu trong truyện", steps: [
        { step: "Step 1 · Come! · Lại đây!", title: "Ask a friend to play", titleVi: "Rủ bạn chơi", formula: "Stop and + play + with me!",
          en: "Ask a friend to join you.", vi: "Rủ bạn cùng chơi.", image: img("fable-2"),
          examples: [["Stop and play with me!", "Dừng lại chơi với mình đi!"], ["Come and dance with me!", "Lại nhảy với mình đi!"]] },
        { step: "Step 2 · No, sorry · Không được", title: "Say no and say why", titleVi: "Từ chối và nói lý do", formula: "I can’t. + I must + prepare + for the winter",
          en: "Say I can’t, then say why.", vi: "Nói I can’t, rồi nói lý do.", image: img("prepare"),
          examples: [["I can’t. I must prepare food for the winter.", "Mình không thể. Mình phải chuẩn bị thức ăn cho mùa đông."]] },
        { step: "Step 3 · Please · Làm ơn", title: "Ask to share", titleVi: "Xin chia sẻ", formula: "Can I + share + your food, + please?",
          en: "Ask politely with Can I … please?", vi: "Hỏi lịch sự với Can I … please?", image: img("fable-4"),
          examples: [["Can I share your food, please?", "Mình ăn chung với bạn được không?"], ["Yes, you can.", "Được chứ."]] },
        { step: "Step 4 · Advice · Lời khuyên", title: "Give advice", titleVi: "Đưa ra lời khuyên", formula: "Don’t + be lazy! / Work hard!",
          en: "Don’t + verb: tell someone to stop.", vi: "Don’t + động từ: khuyên ai đừng làm gì.", image: img("lazy"),
          examples: [["Don’t be lazy!", "Đừng lười biếng!"], ["Don’t worry about the winter!", "Đừng lo về mùa đông!"]] },
      ], slides: [
        { step: 1, image: img("fable-2"), top: "Come and play", build: [["[key:Stop and play]", "dừng lại chơi"], ["[plain:with me]!", "với mình"]], vi: "Dừng lại chơi với mình đi!" },
        { step: 2, image: img("prepare"), top: "No, sorry", build: [["[who:I] [be:can’t].", "mình không thể"], ["[who:I] [be:must]", "mình phải"], ["[key:prepare]", "chuẩn bị"], ["[plain:food for the winter].", "thức ăn cho mùa đông"]], vi: "Mình không thể. Mình phải chuẩn bị thức ăn cho mùa đông." },
        { step: 3, image: img("share"), top: "Share, please", build: [["[be:Can]", "có thể"], ["[who:I]", "mình"], ["[key:share]", "chia sẻ"], ["[plain:your food, please]?", "đồ ăn của bạn"]], vi: "Mình ăn chung đồ ăn với bạn được không?" },
        { step: 4, image: img("lazy"), top: "Don’t!", line: "[be:Don’t] [key:be lazy]!", vi: "Đừng lười biếng!" },
        { step: 4, image: img("worry"), top: "Don’t worry", line: "[be:Don’t] [key:worry] [plain:about the winter]!", vi: "Đừng lo về mùa đông!" },
        { step: 3, image: img("fable-4"), ask: { q: "[be:Can] [who:I] [key:share] [plain:your food, please]?", a: "[plain:Yes,] [who:you] [be:can]." }, vi: "Mình ăn chung với bạn được không?", aVi: "Được chứ." },
        { step: 2, image: img("enormous"), ask: { q: "[ask:Why] [be:can’t] [who:the ant] [key:play]?", a: "[who:He] [be:must] [key:prepare] [plain:food for the winter]." }, vi: "Vì sao kiến không chơi được?", aVi: "Chú phải chuẩn bị thức ăn cho mùa đông." },
      ] },
      oops: { wrong: "I must to prepare food.", right: "I must prepare food.", tip: "must + verb, with no to.", tipVi: "must + động từ, không có to." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 53) ---------- */
    {
      id: "6", title: "Tell the truth!", titleVi: "Hãy nói thật!", sub: "A fable with a moral, a story to tell, and plurals that change", subVi: "Truyện ngụ ngôn có bài học, một câu chuyện để kể, và danh từ số nhiều đặc biệt",
      stop: img("wolf-fable"), page: 53,
      words: [
        w("a fable", "truyện ngụ ngôn", "wolf-fable", "A fable is a story with a moral.", "Truyện ngụ ngôn là câu chuyện có bài học.", { tag: "story" }),
        w("two feet", "hai bàn chân", "feet", "one foot, two feet", "một bàn chân, hai bàn chân", { tag: "change", say: "one foot. two feet" }),
        w("two teeth", "hai cái răng", "teeth", "one tooth, two teeth", "một cái răng, hai cái răng", { tag: "change", say: "one tooth. two teeth" }),
        w("two people", "hai người", "people", "one person, two people", "một người, hai người", { tag: "change", say: "one person. two people" }),
        w("two women", "hai người phụ nữ", "women", "one woman, two women", "một người phụ nữ, hai người phụ nữ", { tag: "change", say: "one woman. two women" }),
        w("two fish", "hai con cá", "fish", "one fish, two fish", "một con cá, hai con cá", { tag: "same", say: "one fish. two fish" }),
        w("two sheep", "hai con cừu", "sheep", "one sheep, two sheep", "một con cừu, hai con cừu", { tag: "same", say: "one sheep. two sheep" }),
      ],
      /* our own short telling of Aesop's The Boy Who Cried Wolf: the listening text and its moral */
      fable: {
        title: "The Boy Who Cried Wolf", titleVi: "Cậu bé chăn cừu và chó sói", image: img("wolf-fable"),
        lines: [
          ["A boy looked after the sheep on a hill. He was bored.", "Một cậu bé chăn cừu trên đồi. Cậu thấy chán."],
          ["He shouted, “Wolf! Wolf!” The people ran up the hill. There was no wolf.", "Cậu hét “Sói! Sói!” Mọi người chạy lên đồi. Chẳng có con sói nào."],
          ["He did it again, and the people ran up the hill again. No wolf!", "Cậu lại làm vậy, mọi người lại chạy lên. Không có sói!"],
          ["Then a real wolf came. “Wolf! Wolf!” he shouted. Nobody came.", "Rồi một con sói thật đến. “Sói! Sói!” cậu hét. Không ai đến cả."],
        ],
        ask: "What is the moral of the fable?", askVi: "Bài học của truyện là gì?",
        morals: [["Never say things that are not true.", "Đừng bao giờ nói điều không đúng sự thật.", true], ["Always work hard.", "Luôn làm việc chăm chỉ.", false]],
        source: "Retold for this review (Student Book page 53).",
      },
      story: lily,
      grammar: { title: "Plurals that change", titleVi: "Số nhiều đặc biệt", steps: [
        { step: "Step 1 · Change · Đổi hẳn", title: "one foot → two feet", titleVi: "một bàn chân → hai bàn chân", formula: "one + word → two + new word",
          arrows: [["foot", "feet", "oo đổi thành ee, không thêm s."], ["tooth", "teeth", "oo đổi thành ee."], ["woman", "women", "a đổi thành e."], ["person", "people", "Đổi hẳn thành một từ khác."]],
          en: "Some plurals are different words.", vi: "Một số danh từ số nhiều đổi hẳn hình dạng.", images: [img("feet"), img("teeth")],
          examples: [["one foot, two feet", "một bàn chân, hai bàn chân"], ["one person, two people", "một người, hai người"]] },
        { step: "Step 2 · Same · Giữ nguyên", title: "one fish → two fish", titleVi: "một con cá → hai con cá", formula: "one + fish → two + fish",
          arrows: [["one fish", "two fish", "Giữ nguyên, không thêm s."], ["one sheep", "two sheep", "Giữ nguyên, không thêm s."]],
          en: "Some plurals stay the same.", vi: "Một số danh từ số nhiều giữ nguyên.", images: [img("fish"), img("sheep")],
          examples: [["I can see two fish.", "Mình thấy hai con cá."], ["There are ten sheep on the hill.", "Có mười con cừu trên đồi."]] },
        { step: "Step 3 · Usually s · Thường thêm s", title: "most words: + s", titleVi: "đa số danh từ: + s", formula: "one + word → two + word + s",
          arrows: [["one bed", "two beds", "Đa số danh từ chỉ cần thêm s."], ["one snake", "two snakes", "Thêm s ở cuối."]],
          en: "Most plurals just add s.", vi: "Đa số danh từ chỉ thêm s.", image: img("lily-4"),
          examples: [["two beds, three snakes", "hai chiếc giường, ba con rắn"]] },
      ], slides: [
        { step: 1, image: img("feet"), top: "Different word", pair: ["one foot", "two feet"], vi: "foot → feet", say: "one foot. two feet" },
        { step: 1, image: img("teeth"), top: "Different word", pair: ["one tooth", "two teeth"], vi: "tooth → teeth", say: "one tooth. two teeth" },
        { step: 1, image: img("people"), top: "Different word", pair: ["one person", "two people"], vi: "person → people", say: "one person. two people" },
        { step: 1, bad: "I have two foots.", line: "[who:I] [be:have] [key:two feet].", vi: "Không thêm s: foot → feet." },
        { step: 2, image: img("fish"), top: "The same!", pair: ["one fish", "two fish"], vi: "fish giữ nguyên", say: "one fish. two fish" },
        { step: 2, image: img("sheep"), top: "The same!", build: [["[plain:There are]", "có"], ["[key:ten sheep]", "mười con cừu"], ["[plain:on the hill].", "trên đồi"]], vi: "Có mười con cừu trên đồi." },
        { step: 3, image: img("lily-4"), top: "Just add s", pair: ["one snake", "two snakes"], vi: "Đa số danh từ thêm s", say: "one snake. two snakes" },
        { step: 1, image: img("women"), ask: { q: "[plain:one woman, two] [ask:…]?", a: "[plain:two] [key:women]" }, vi: "Một người phụ nữ, hai …?", aVi: "hai người phụ nữ: women", say: "one woman, two …?" },
        { step: 2, image: img("sheep"), ask: { q: "[plain:one sheep, two] [ask:…]?", a: "[plain:two] [key:sheep]" }, vi: "Một con cừu, hai …?", aVi: "hai con cừu: sheep (giữ nguyên)", say: "one sheep, two …?" },
      ] },
      oops: { wrong: "Two sheeps and three fishes.", right: "Two sheep and three fish.", tip: "sheep and fish stay the same.", tipVi: "sheep và fish giữ nguyên ở số nhiều." },
    },
  ];

  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 7], ["2", 2], ["3", 2], ["3", 5], ["4", 6], ["5", 1], ["5", 7], ["6", 1], ["6", 6]];
  const L = (id) => lessons.find((x) => x.id === id);

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Why does Max need a new bed?", passage: "Max: Oh no, Mom! My bed is broken. I’m sorry! Mom: It’s OK, Max. That bed is very old. Let’s go and buy a new one.", answer: "His bed is broken.", options: ["His bed is broken.", "His bed is too small.", "He wants an airplane bed."], hint: "Look at panel 1." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Why doesn’t Max like the big bed?", passage: "Mom: Look at this big bed. It’s bigger than your old bed. Max: Hmm, it’s hard. My old bed is more comfortable.", answer: "It’s hard.", options: ["It’s hard.", "It’s small.", "It’s old."], hint: "Read what Max says." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "This pillow is not hard. It’s ___.", answer: "soft", options: ["soft", "metal", "expensive"], image: "assets/img/soft.webp", hint: "The opposite of hard." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "This lamp costs only one dollar. It’s ___.", answer: "cheap", options: ["cheap", "expensive", "modern"], image: "assets/img/cheap.webp", hint: "It doesn’t cost a lot." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "This chair is made of wood. It’s a ___ chair.", answer: "wooden", options: ["wooden", "metal", "soft"], image: "assets/img/wooden.webp", hint: "Look at “wood”." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Can you ___ my bike? It’s broken.", answer: "repair", options: ["repair", "break", "share"], image: "assets/img/repair.webp", hint: "Make it work again." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "Which bed does Max want?", passage: "Max: Wow! An airplane bed! It’s so modern. Can I have it, please?", answer: "the airplane bed", options: ["the airplane bed", "the big bed", "the soft bed"], hint: "Can I have it, please?" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: The airplane bed is expensive.", passage: "Dad: Sorry, Max. It’s the most expensive bed in the shop. Let’s look at something less expensive. Assistant: Or we can repair your old bed!", answer: "True", hint: "Read what Dad says." },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What do they do in the end?", passage: "Dad: Sorry, Max. It’s the most expensive bed in the shop. Let’s look at something less expensive. Assistant: Or we can repair your old bed! Max: Yes, please! My old bed is the best of all! Dad: Great. And a repair is cheaper than a new bed!", answer: "They repair Max’s old bed.", options: ["They repair Max’s old bed.", "They buy a new bed.", "They buy the airplane bed."], hint: "Read the assistant’s idea." },
    { id: "l1-10", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "My old bed is very comfortable.", words: ["My", "old", "bed", "is", "very", "comfortable."], image: "assets/img/comfortable.webp", hint: "Start with My." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "My bed is ___ than this one.", answer: "more comfortable", options: ["more comfortable", "most comfortable", "comfortabler"], image: "assets/img/wooden-bed.webp", hint: "Two beds: more … than." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "It’s ___ bed in the shop.", answer: "the most expensive", options: ["the most expensive", "the more expensive", "most expensive than"], image: "assets/img/spaceship-bed.webp", hint: "Top of the group: the most." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "A repair is ___ expensive than a new bed.", answer: "less", options: ["less", "least", "most"], image: "assets/img/repair.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "This is the ___ expensive bed. It costs only fifty dollars.", answer: "least", options: ["least", "less", "more"], image: "assets/img/metal-bed.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Max is ___ than Holly today.", answer: "happier", options: ["happier", "more happy", "happyer"], image: "assets/img/happier.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Which house is the most beautiful?", answer: "House C", options: ["House C", "House A", "House B"], image: "assets/img/most-beautiful.webp", hint: "Look at the flowers." },
    { id: "l2-07", lesson: "2", mode: "tf", prompt: "True or False: The spaceship bed is more modern than the wooden bed.", answer: "True", image: "assets/img/spaceship-bed.webp", hint: "Rockets and lights!" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "the most beautiful house", options: ["the most beautiful house", "the beautifulest house", "the more beautifuler house"], image: "assets/img/most-beautiful.webp" },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "The metal bed is hard. The wooden bed is soft. The wooden bed is ___ comfortable.", answer: "more", image: "assets/img/wooden-bed.webp", accept: ["more"] },
    { id: "l2-10", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "This is the most expensive bed.", words: ["This", "is", "the", "most", "expensive", "bed."], image: "assets/img/expensive.webp", hint: "Start with This." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "This bike is good. That bike is ___.", answer: "better", options: ["better", "gooder", "more good"], image: "assets/img/bike-better.webp", hint: "Look at “good”." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Bike number three is ___ of all.", answer: "the best", options: ["the best", "the better", "the goodest"], image: "assets/img/bike-best.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "This cake is bad. That one is ___.", answer: "worse", options: ["worse", "badder", "the worst"], image: "assets/img/cake-worse.webp", hint: "Look at “bad”." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "This cake is burnt and black. It’s ___ cake!", answer: "the worst", options: ["the worst", "the best", "worse"], image: "assets/img/cake-worst.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Which day was the best?", passage: "Thursday was good. I found my little red train. Friday was better. I swam fast in the pool. Saturday was the best of all. My friends came over. So cool!", answer: "Saturday", options: ["Saturday", "Thursday", "Friday"], hint: "Find “the best”." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What happened on Wednesday?", passage: "On Monday my kite got stuck in a tree. On Tuesday a bee stung me on the knee. But Wednesday was the worst. I missed the bus in the rain.", answer: "I missed the bus.", options: ["I missed the bus.", "A bee stung me.", "My kite got stuck."], hint: "Find Wednesday." },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: Tuesday was worse than Monday.", passage: "On Monday my day was bad. My kite got stuck in a tree. On Tuesday my day was worse. A bee stung me on the knee.", answer: "True", hint: "Find the word worse." },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "My bike is better than your bike.", options: ["My bike is better than your bike.", "My bike is more good than your bike.", "My bike is gooder than your bike."], image: "assets/img/bike-better.webp" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "Friday was good, but Saturday was ___ than Friday. (good)", answer: "better", image: "assets/img/song-saturday.webp", accept: ["better"] },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "My old bed is the best of all!", words: ["My", "old", "bed", "is", "the", "best", "of", "all!"], image: "assets/img/story-6.webp", hint: "Start with My." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "In which word does c say s?", answer: "city", options: ["city", "cat", "camera"], image: "assets/img/city.webp", hint: "c before i." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "In which word does g say j?", answer: "giraffe", options: ["giraffe", "goal", "guitar"], image: "assets/img/giraffe.webp", hint: "g before i." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "In which word does c say k?", answer: "cucumber", options: ["cucumber", "rice", "dance"], hint: "c before u." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "The bird is in a ___.", answer: "cage", options: ["cage", "page", "stage"], image: "assets/img/cage.webp", hint: "A little house for a bird." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "The children sing on the ___.", answer: "stage", options: ["stage", "cage", "rice"], image: "assets/img/stage.webp", hint: "Where you do a show." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "In which word does g say g?", answer: "goal", options: ["goal", "page", "stage"], hint: "g before o." },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "In which word does c say s?", answer: "pencil", options: ["pencil", "picnic", "cake"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "In which word does g say j?", answer: "page", options: ["page", "goat", "guitar"] },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "I eat ___ with chicken and vegetables.", answer: "rice", accept: ["rice"], image: "assets/img/rice.webp", hint: "r _ c e" },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Skate on the ___ in the winter.", answer: "ice", accept: ["ice"], image: "assets/img/ice.webp", hint: "_ c e" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What does the grasshopper play?", passage: "One hot summer day, a grasshopper sat in the sun and played his violin. An ant walked past with an enormous piece of corn on his back.", answer: "the violin", options: ["the violin", "the guitar", "the piano"], hint: "Read the first sentence." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What does the ant carry on his back?", passage: "One hot summer day, a grasshopper sat in the sun and played his violin. An ant walked past with an enormous piece of corn on his back.", answer: "a piece of corn", options: ["a piece of corn", "a violin", "a leaf"], hint: "Read the last sentence." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Why can’t the ant play?", passage: "“Stop and play with me!” said the grasshopper. “I can’t,” said the ant. “I must prepare food for the winter.” The grasshopper laughed. “Don’t worry about the winter!”", answer: "He must prepare food for the winter.", options: ["He must prepare food for the winter.", "He is lazy.", "He is sick."], hint: "Read paragraph 2." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "There was ___ snow everywhere.", answer: "deep", options: ["deep", "lazy", "enormous"], image: "assets/img/deep.webp", hint: "A lot of snow, high on the ground." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "The grasshopper sat in the sun all summer. He didn’t work. He was ___.", answer: "lazy", options: ["lazy", "kind", "busy"], image: "assets/img/lazy.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "“Can I ___ your food, please?”", answer: "share", options: ["share", "worry", "prepare"], image: "assets/img/share.webp", hint: "Eat some of it together." },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: The ant gives the grasshopper some corn.", passage: "“Can I share your food, please?” he asked the ant. The ant was kind and gave him some corn. “Next summer, don’t be lazy,” said the ant. “Work hard and get ready!”", answer: "True", hint: "The ant was kind." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "What was the grasshopper like in the winter?", passage: "Then the winter came. There was deep snow everywhere. The grasshopper couldn’t find any food. He was cold and hungry.", answer: "cold and hungry", options: ["cold and hungry", "warm and happy", "kind and busy"], hint: "Read the last sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "“Enormous” means ___.", answer: "very big", options: ["very big", "very small", "very fast"], image: "assets/img/enormous.webp" },
    { id: "l5-10", lesson: "5", mode: "blank", prompt: "Don’t ___ about the winter! (not be worried)", answer: "worry", accept: ["worry"], image: "assets/img/worry.webp", hint: "w _ _ _ y" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What is the moral of The Boy Who Cried Wolf?", passage: "A boy looked after the sheep on a hill. He was bored. He shouted, “Wolf! Wolf!” The people ran up the hill. There was no wolf. He did it again, and the people ran up the hill again. No wolf! Then a real wolf came. “Wolf! Wolf!” he shouted. Nobody came.", answer: "Never say things that are not true.", options: ["Never say things that are not true.", "Always work hard.", "Share your food."], hint: "The boy didn’t tell the truth." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "one foot, two ___", answer: "feet", options: ["feet", "foots", "feets"], image: "assets/img/feet.webp", hint: "oo → ee" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "one tooth, two ___", answer: "teeth", options: ["teeth", "tooths", "teeths"], image: "assets/img/teeth.webp", hint: "oo → ee" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "one person, two ___", answer: "people", options: ["people", "persons", "peoples"], image: "assets/img/people.webp", hint: "A different word." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "one sheep, two ___", answer: "sheep", options: ["sheep", "sheeps", "shoop"], image: "assets/img/sheep.webp", hint: "It stays the same." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Why does Lily’s mom stay inside?", passage: "The next day, there was a real snake. Lily: Help! A snake! It’s true this time! Mom: That’s not true, Lily. I’m staying inside. Now Lily always tells the truth.", answer: "She thinks it’s a joke.", options: ["She thinks it’s a joke.", "She is asleep.", "She is at work."], hint: "“That’s not true, Lily.”" },
    { id: "l6-07", lesson: "6", mode: "tf", prompt: "True or False: The first time, there was a real snake.", passage: "Lily: Help! Help! I can see a snake! Mom: Where’s the snake? Lily: There’s no snake. It’s a joke!", answer: "False", hint: "It’s a …!" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Why does nobody come when the real wolf comes?", passage: "He shouted, “Wolf! Wolf!” The people ran up the hill. There was no wolf. He did it again, and the people ran up the hill again. No wolf! Then a real wolf came. “Wolf! Wolf!” he shouted. Nobody came.", answer: "They think it isn’t true.", options: ["They think it isn’t true.", "They are asleep.", "They can’t run."], hint: "The boy said “Wolf!” two times before." },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "one woman, two ___", answer: "women", accept: ["women"], image: "assets/img/women.webp", hint: "a → e" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "one fish, two ___", answer: "fish", accept: ["fish"], image: "assets/img/fish.webp", hint: "It stays the same." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "The spaceship bed is ___ than the metal bed.", answer: "more modern", options: ["more modern", "modern", "the most modern"], image: "assets/img/spaceship-bed.webp", hint: "Two beds: more … than." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Saturday was ___ day of all!", answer: "the best", options: ["the best", "better", "good"], image: "assets/img/song-saturday.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Which word has a soft c (c says s)?", answer: "dance", options: ["dance", "cucumber", "crayon"], image: "assets/img/dance.webp", hint: "c before e." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Who works hard all summer?", passage: "One hot summer day, a grasshopper sat in the sun and played his violin. An ant walked past with an enormous piece of corn on his back. “Stop and play with me!” said the grasshopper. “I can’t,” said the ant. “I must prepare food for the winter.” The grasshopper laughed. “Don’t worry about the winter!”", answer: "the ant", options: ["the ant", "the grasshopper", "the sheep"], hint: "I must prepare food …" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "It is ___ to repair the bed than to buy a new one.", answer: "cheaper", options: ["cheaper", "more cheap", "cheapest"], image: "assets/img/repair.webp" },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Always tell the truth.", words: ["Always", "tell", "the", "truth."], image: "assets/img/lily-5.webp", hint: "Start with Always." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit6-bed-shop", title: "Sweet Dreams Bed Shop", titleWords: ["Sweet", "Dreams", "Bed Shop"], course: "Family and Friends 4 · Unit 6", home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "Sweet Dreams, a cosy bed shop at bedtime: Max’s bed broke, each lesson is one showroom floor to try, and the big review fixes his old bed in the back room",
      navigation: "a long headboard across the top with one pillow per floor; a pillow fills with lilac as the child tries that floor’s words, and three checked blankets lead to the repair room, the help counter and the play corner",
      signature: "words on product cards with hanging price tags that get a “Tried it!” stamp; grammar printed on mattress law-tags; the big review rebuilds Max’s old bed one part per right answer until he sleeps",
      fonts: ["Fraunces", "Signika", "Mali"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["price tags on strings", "mattress law-tags", "quilt checks", "a row of pillows", "rubber stamps"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "The inside of a cosy bed shop full of beds: a wooden bed, a metal bed, a spaceship bed and an airplane bed, with Max and Holly bouncing on a soft bed and Mom and Dad looking at a price tag",
      line: "Go shopping with Max, try every bed, and repair his old bed.", lineVi: "Đi mua sắm cùng Max, thử mọi chiếc giường và sửa lại giường cũ của bạn ấy.", start: "Step inside", focus: "50% 45%" },
    guide: { name: "Max", image: img("max"), alt: "Max holding a pillow and a little toolbox",
      hello: "Hi, I’m Max! My bed broke. Help me find the best bed, then let’s repair my old one!", helloVi: "Chào, mình là Max! Giường của mình hỏng rồi. Giúp mình tìm chiếc giường tốt nhất, rồi cùng sửa giường cũ nhé!" },
    lessons,
    final: {
      intro: "Max’s old bed is in pieces. Answer a question to put back each part, then say good night.",
      introVi: "Giường cũ của Max đang rời từng mảnh. Trả lời đúng để lắp lại từng bộ phận, rồi chúc Max ngủ ngon.",
      summary: [
        { lesson: "My bed broke!", lessonVi: "Giường của tớ hỏng rồi!", cue: "Oh no! My bed is broken.", cueVi: "Ôi không! Giường của mình hỏng rồi.", reply: "Let’s go and buy a new one.", replyVi: "Mình đi mua cái mới nhé.", key: "hard · soft · cheap · expensive", keyVi: "cứng · mềm · rẻ · đắt" },
        { lesson: "More comfortable", lessonVi: "Thoải mái hơn", cue: "Which bed is more comfortable?", cueVi: "Giường nào êm hơn?", reply: "The wooden bed is more comfortable than the metal one.", replyVi: "Giường gỗ êm hơn giường kim loại.", key: "more / less … than · the most / the least", keyVi: "more / less … than · the most / the least" },
        { lesson: "The best of all!", lessonVi: "Tốt nhất luôn!", cue: "Which bike is the best?", cueVi: "Xe nào tốt nhất?", reply: "Bike number three is the best.", replyVi: "Xe số ba tốt nhất.", key: "good → better → the best · bad → worse → the worst", keyVi: "good → better → the best · bad → worse → the worst" },
        { lesson: "City and giraffe", lessonVi: "City và giraffe", cue: "What does c say in city?", cueVi: "Chữ c trong city đọc là gì?", reply: "c says s: city, ice, dance, rice.", replyVi: "c đọc /s/: city, ice, dance, rice.", key: "c, g + e / i / y → s, j", keyVi: "c, g + e / i / y → /s/, /dʒ/" },
        { lesson: "The Ant and the Grasshopper", lessonVi: "Kiến và Châu chấu", cue: "Can I share your food, please?", cueVi: "Mình ăn chung với bạn được không?", reply: "Yes, you can. But don’t be lazy!", replyVi: "Được chứ. Nhưng đừng lười nhé!", key: "I must … · Don’t …!", keyVi: "I must … (phải) · Don’t …! (đừng)" },
        { lesson: "Tell the truth!", lessonVi: "Hãy nói thật!", cue: "What’s the moral?", cueVi: "Bài học là gì?", reply: "Never say things that are not true.", replyVi: "Đừng bao giờ nói điều không đúng sự thật.", key: "foot → feet · fish → fish", keyVi: "foot → feet · fish → fish (giữ nguyên)" },
      ],
      stories: [
        { title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) },
        { title: lily.title, titleVi: lily.titleVi, right: lily.right, lines: lily.panels.flatMap((p) => p.lines) },
      ],
      stop: img("workshop"),
    },
    collect: {
      lock: "repair",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} parts fixed", boardVi: "Đã sửa {n}/{total} bộ phận",
      got: "Fixed! A new part for “{word}” is on the bed.", gotVi: "Sửa xong! Đã lắp một bộ phận: {vi}.",
      all: "Max’s old bed is the best of all! Good night, Max!", allVi: "Giường cũ của Max là tốt nhất! Chúc Max ngủ ngon!",
      some: "Keep going: more parts to fix.", someVi: "Tiếp tục nào: còn bộ phận chưa sửa.",
      again: "Take the bed apart again", againVi: "Tháo giường ra làm lại",
      how: "Answer the question. A right answer fixes the next part of the bed.",
      finish: "The bed is ready. Sweet dreams!", cheerAll: "Master repairer!", cheerSome: "Good fixing!",
    },
    questions: QUESTIONS,
  };
})();
