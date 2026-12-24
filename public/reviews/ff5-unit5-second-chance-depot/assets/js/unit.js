/* Second Chance Depot, Family and Friends 5 Unit 5 “Reuse and recycle” (Student Book pages 48–56).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/depot.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   We had no readable copy of the Student Book pages for this unit. The lesson topics, the word list on page 49 and the
   titles “As good as new” (page 52), “Give your garbage a new home” (page 54) and the song “Reuse and recycle” (page 55)
   come from the PEA lesson guide. The story, the reading text, the listening and the writing model are our own, written
   for the same topics; the song's words are not copied (copyright). */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one depot label: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the bin colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#2a3b33", accent1: "#f5d547", accent2: "#2d6cdf", accent3: "#ff6f4e", accent4: "#23845a", paper: "#efe9df", ink: "#1b232b", steel: "#8796a3" };
  const OUR = "Written for PEA (not the Student Book text).";

  const story = {
    title: "Clean-up day", titleVi: "Ngày dọn rác", right: ["Fin"],
    source: "Our own short story about the page 48 topic: a clean-up plan and a bird caught in plastic.",
    panels: [
      { image: img("story-1"), alt: "Fin shows the club a map of the beach on the clubhouse table; Kate puts her hand up", lines: [
        ["Fin", "Next Saturday we’re cleaning up the beach. Who’s coming?", "Thứ Bảy tới chúng ta sẽ dọn sạch bãi biển. Ai đi nào?"],
        ["Kate", "Me! I’ll bring some gloves and garbage bags.", "Mình! Mình sẽ mang găng tay và túi rác."]] },
      { image: img("story-2"), alt: "The club on a sandy beach with bottles, cans and plastic bags on the sand", lines: [
        ["Libby", "Look at all this garbage! There are bottles and bags everywhere.", "Nhìn đống rác này kìa! Chai và túi ở khắp nơi."],
        ["Ed", "Let’s sort it. Plastic in this bag, metal in that bag.", "Mình phân loại nhé. Nhựa bỏ túi này, kim loại bỏ túi kia."]] },
      { image: img("story-3"), alt: "Kate points at a seagull caught in an old plastic bag near the rocks", lines: [
        ["Kate", "Listen! What’s that noise?", "Nghe kìa! Tiếng gì vậy?"],
        ["Ed", "It’s a bird! It’s caught in a plastic bag.", "Là một con chim! Nó bị mắc vào túi nhựa."]] },
      { image: img("story-4"), alt: "Fin kneels and gently cuts the plastic with small scissors while Libby holds a towel", lines: [
        ["Libby", "Poor bird! It can’t fly.", "Tội nghiệp con chim! Nó không bay được."],
        ["Fin", "Be careful! Don’t pull it. I’ll cut the plastic.", "Cẩn thận! Đừng kéo. Anh sẽ cắt túi nhựa."]] },
      { image: img("story-5"), alt: "The seagull flies away over the sea; the children cheer", lines: [
        ["Kate", "It’s free! Look, it’s flying!", "Nó được tự do rồi! Nhìn kìa, nó đang bay!"],
        ["Ed", "Plastic bags are dangerous for birds.", "Túi nhựa rất nguy hiểm cho loài chim."]] },
      { image: img("story-6"), alt: "The club unloads full bags at a recycling center with big colored containers", lines: [
        ["Fin", "Now we’re taking everything to the recycling center.", "Giờ chúng ta mang hết đến trung tâm tái chế."],
        ["Libby", "Good! This plastic won’t go back into the sea.", "Tốt quá! Chỗ nhựa này sẽ không quay lại biển nữa."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 48) ---------- */
    {
      id: "1", title: "A bird in trouble", titleVi: "Chú chim gặp nạn", sub: "The club cleans up the beach and saves a bird", subVi: "Câu lạc bộ dọn sạch bãi biển và cứu một chú chim",
      stop: img("story-3"), page: 48,
      words: [
        w("clean up the beach", "dọn sạch bãi biển", "story-1", "Next Saturday we’re cleaning up the beach.", "Thứ Bảy tới chúng ta sẽ dọn sạch bãi biển.", { scene: true, tag: "paper" }),
        w("sort the garbage", "phân loại rác", "story-2", "Let’s sort the garbage: plastic here, metal there.", "Mình phân loại rác nhé: nhựa ở đây, kim loại ở kia.", { scene: true, tag: "plastic" }),
        w("caught in a plastic bag", "bị mắc vào túi nhựa", "story-3", "The bird is caught in a plastic bag.", "Con chim bị mắc vào túi nhựa.", { scene: true, tag: "danger" }),
        w("Be careful!", "Cẩn thận!", "story-4", "Be careful! Don’t pull it.", "Cẩn thận! Đừng kéo nó.", { scene: true, tag: "act" }),
        w("It’s free!", "Nó được tự do rồi!", "story-5", "It’s free! Look, it’s flying!", "Nó tự do rồi! Nhìn kìa, nó đang bay!", { scene: true, tag: "glass" }),
        w("take it to the recycling center", "mang đến trung tâm tái chế", "story-6", "We’re taking everything to the recycling center.", "Chúng ta mang hết đến trung tâm tái chế.", { scene: true, tag: "metal" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Plans · Kế hoạch", title: "Say what the club is doing", titleVi: "Nói kế hoạch của câu lạc bộ", formula: "We’re + verb-ing + next Saturday",
          arrows: [["We clean up the beach.", "We’re cleaning up the beach", "Việc đã lên kế hoạch → ’re + -ing."], ["Saturday", "next Saturday", "Thêm thời gian ở tương lai."]],
          en: "Say a plan with we’re + -ing and a time.", vi: "Nói kế hoạch bằng we’re + -ing và thời gian.", image: img("story-1"),
          examples: [["Next Saturday we’re cleaning up the beach.", "Thứ Bảy tới chúng ta sẽ dọn sạch bãi biển."]] },
        { step: "Step 2 · Offer · Đề nghị", title: "Offer to bring something", titleVi: "Xung phong mang đồ", formula: "I’ll + bring + some gloves",
          arrows: [["I will", "I’ll", "I will viết tắt là I’ll."], ["I’ll brings", "I’ll bring", "Sau ’ll, động từ giữ nguyên."]],
          en: "Say I’ll + verb when you decide to help.", vi: "Nói I’ll + động từ khi em quyết định giúp.", image: img("story-1"),
          examples: [["I’ll bring some gloves and garbage bags.", "Mình sẽ mang găng tay và túi rác."], ["I’ll cut the plastic.", "Anh sẽ cắt túi nhựa."]] },
        { step: "Step 3 · Warn · Nhắc nhở", title: "Tell someone to be careful", titleVi: "Nhắc ai đó cẩn thận", formula: "Be careful! + Don’t + pull it",
          arrows: [["You pull it.", "Don’t pull it!", "Bảo đừng làm → Don’t + động từ."], ["You are careful.", "Be careful!", "Lời nhắc → bắt đầu bằng Be."]],
          en: "Use Be careful! and Don’t + verb to warn.", vi: "Dùng Be careful! và Don’t + động từ để nhắc nhở.", image: img("story-4"),
          examples: [["Be careful! Don’t pull it.", "Cẩn thận! Đừng kéo nó."]] },
        { step: "Step 4 · Sort · Phân loại", title: "Sort the garbage", titleVi: "Phân loại rác", formula: "Let’s sort it. + Plastic + in this bag",
          arrows: [["We sort it.", "Let’s sort it.", "Rủ cùng làm → Let’s + động từ."], ["plastic / this bag", "Plastic in this bag", "Loại rác + in + túi nào."]],
          en: "Say Let’s sort it, then where each thing goes.", vi: "Nói Let’s sort it, rồi nói mỗi loại bỏ vào đâu.", image: img("story-2"),
          examples: [["Let’s sort it. Plastic in this bag, metal in that bag.", "Mình phân loại nhé. Nhựa bỏ túi này, kim loại bỏ túi kia."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Our plan", build: [["[plain:Next Saturday]", "thứ Bảy tới"], ["[who:we|be:’re]", "chúng ta sẽ"], ["[key:cleaning up]", "dọn sạch"], ["[plain:the beach].", "bãi biển"]], vi: "Thứ Bảy tới chúng ta sẽ dọn sạch bãi biển." },
        { step: 1, image: img("story-1"), top: "Who?", line: "[ask:Who|be:’s] [key:coming]?", vi: "Ai đi nào?" },
        { step: 2, image: img("story-1"), top: "I’ll help", build: [["[who:I|be:’ll]", "mình sẽ"], ["[key:bring]", "mang"], ["[plain:some gloves].", "găng tay"]], vi: "Mình sẽ mang găng tay." },
        { step: 2, pair: ["I’ll", "I will"], vi: "I’ll là cách viết ngắn của I will.", say: "I’ll. I will." },
        { step: 3, image: img("story-4"), top: "Careful!", build: [["[be:Be] [key:careful]!", "cẩn thận"], ["[be:Don’t]", "đừng"], ["[key:pull] [plain:it].", "kéo nó"]], vi: "Cẩn thận! Đừng kéo nó." },
        { step: 3, bad: "Not pull it!", line: "[be:Don’t] [key:pull] [plain:it]!", vi: "Bảo ai đừng làm gì: Don’t + động từ." },
        { step: 4, image: img("story-2"), top: "Sort it", build: [["[who:Let’s] [key:sort] [plain:it].", "mình phân loại nhé"], ["[key:Plastic]", "nhựa"], ["[plain:in this bag].", "bỏ vào túi này"]], vi: "Mình phân loại nhé. Nhựa bỏ túi này." },
        { step: 3, image: img("story-3"), ask: { q: "[ask:What] [be:is] [who:the bird] [key:caught in]?", a: "[who:It|be:’s] [key:caught in] [plain:a plastic bag]." }, vi: "Con chim bị mắc vào cái gì?", aVi: "Nó bị mắc vào túi nhựa." },
        { step: 1, image: img("story-6"), ask: { q: "[ask:Where] [be:are] [who:they] [key:taking] [plain:everything]?", a: "[who:They|be:’re] [key:taking] [plain:it] [plain:to the recycling center]." }, vi: "Họ mang mọi thứ đi đâu?", aVi: "Họ mang đến trung tâm tái chế." },
      ] },
      story,
      oops: { wrong: "Not pull it! It’s a bird.", right: "Don’t pull it! It’s a bird.", tip: "To tell someone not to do something, start with Don’t.", tipVi: "Muốn bảo ai đừng làm gì, bắt đầu bằng Don’t." },
    },

    /* ---------- Lesson 2 · Words and word study (page 49) ---------- */
    {
      id: "2", title: "What goes where?", titleVi: "Rác nào bỏ đâu?", sub: "Eight recycling words, and re- that means again", subVi: "Tám từ về tái chế, và tiền tố re- nghĩa là lại",
      stop: img("recycling-center"), page: 49, cols: 4,
      words: [
        w("bottle", "cái chai", "bottle", "Put the plastic bottle in the yellow bin.", "Bỏ chai nhựa vào thùng màu vàng.", { tag: "plastic" }),
        w("plastic bag", "túi nhựa (túi ni-lông)", "plastic-bag", "Don’t throw away your plastic bag. Use it again.", "Đừng vứt túi nhựa. Hãy dùng lại.", { tag: "plastic" }),
        w("recycling center", "trung tâm tái chế", "recycling-center", "We take our old cans to the recycling center.", "Chúng mình mang lon cũ đến trung tâm tái chế.", { tag: "glass" }),
        w("paper", "giấy", "paper", "Old newspapers are made of paper.", "Báo cũ được làm bằng giấy.", { tag: "paper" }),
        w("metal", "kim loại", "metal", "These cans are made of metal.", "Những cái lon này làm bằng kim loại.", { tag: "metal" }),
        w("oil", "dầu", "oil", "Never pour oil into the sink.", "Đừng bao giờ đổ dầu xuống bồn rửa.", { tag: "danger" }),
        w("battery", "pin", "battery", "Take old batteries to the recycling center.", "Hãy mang pin cũ đến trung tâm tái chế.", { tag: "danger" }),
        w("chemicals", "hóa chất", "chemicals", "Chemicals can hurt animals and plants.", "Hóa chất có thể làm hại động vật và cây cối.", { tag: "danger" }),
      ],
      /* word study: re- means again */
      remake: [
        { base: "use", word: "reuse", vi: "dùng lại", image: img("reuse"), model: "I reuse my water bottle every day.", modelVi: "Mình dùng lại bình nước mỗi ngày." },
        { base: "fill", word: "refill", vi: "đổ đầy lại", image: img("refill"), model: "Refill the bottle with water.", modelVi: "Đổ đầy lại chai nước." },
        { base: "write", word: "rewrite", vi: "viết lại", image: img("rewrite"), model: "Please rewrite this word neatly.", modelVi: "Hãy viết lại từ này cho gọn gàng." },
        { base: "paint", word: "repaint", vi: "sơn lại", image: img("repaint"), model: "We repaint the old chair blue.", modelVi: "Chúng mình sơn lại cái ghế cũ màu xanh." },
        { base: "cycle", word: "recycle", vi: "tái chế", image: img("recycle"), model: "We recycle paper, glass and metal.", modelVi: "Chúng mình tái chế giấy, thủy tinh và kim loại." },
      ],
      grammar: { title: "Recycling words", titleVi: "Từ vựng tái chế", steps: [
        { step: "Step 1 · Made of · Làm bằng", title: "What is it made of?", titleVi: "Nó làm bằng gì?", formula: "It’s + made of + material",
          arrows: [["metal", "It’s made of metal.", "Chất liệu → made of + tên chất liệu."], ["They’re made of a paper.", "They’re made of paper.", "paper, metal, plastic: không dùng a."]],
          en: "Use made of + the material.", vi: "Dùng made of + chất liệu.", images: [img("metal"), img("paper")],
          examples: [["These cans are made of metal.", "Những cái lon này làm bằng kim loại."], ["Newspapers are made of paper.", "Báo làm bằng giấy."]] },
        { step: "Step 2 · re- · Lại", title: "re- means again", titleVi: "re- nghĩa là lại", formula: "re + verb = verb + again",
          arrows: [["use", "reuse", "Thêm re- ở đầu → làm lại lần nữa."], ["reuse", "use again", "reuse nghĩa là use again."], ["fill", "refill", "fill → refill: đổ đầy lại."]],
          en: "Put re- before a verb: do it again.", vi: "Thêm re- trước động từ: làm lại lần nữa.", images: [img("reuse"), img("refill")],
          examples: [["I reuse my water bottle.", "Mình dùng lại bình nước."], ["Refill it with water.", "Đổ đầy lại bằng nước."]] },
        { step: "Step 3 · Dangerous · Nguy hiểm", title: "Some garbage is dangerous", titleVi: "Có loại rác nguy hiểm", formula: "Don’t put + batteries + in the garbage. → Take them + to the recycling center.",
          arrows: [["Put batteries in the garbage.", "Don’t put batteries in the garbage.", "Bảo đừng làm → Don’t ở đầu câu."], ["batteries", "Take them to the recycling center.", "them = batteries (thay cho danh từ số nhiều)."]],
          en: "Batteries, oil and chemicals go to the recycling center.", vi: "Pin, dầu và hóa chất phải mang đến trung tâm tái chế.", image: img("battery"),
          examples: [["Don’t put batteries in the garbage. Take them to the recycling center.", "Đừng bỏ pin vào thùng rác. Hãy mang đến trung tâm tái chế."]] },
      ], slides: [
        { step: 1, image: img("metal"), top: "Made of", build: [["[who:These cans]", "những cái lon này"], ["[be:are]", "thì"], ["[key:made of]", "làm bằng"], ["[plain:metal].", "kim loại"]], vi: "Những cái lon này làm bằng kim loại." },
        { step: 1, image: img("paper"), line: "[who:Newspapers] [be:are] [key:made of] [plain:paper].", vi: "Báo làm bằng giấy." },
        { step: 1, bad: "It’s made of a plastic.", line: "[who:It|be:’s] [key:made of] [plain:plastic].", vi: "Chất liệu không dùng a." },
        { step: 2, image: img("reuse"), top: "Again!", pair: ["use", "reuse"], mark: "→", vi: "use + re- → reuse: dùng lại.", say: "use. reuse." },
        { step: 2, image: img("refill"), pair: ["fill", "refill"], mark: "→", vi: "fill + re- → refill: đổ đầy lại.", say: "fill. refill." },
        { step: 2, image: img("reuse"), build: [["[who:I]", "mình"], ["[key:reuse]", "dùng lại"], ["[plain:my water bottle].", "bình nước của mình"]], vi: "Mình dùng lại bình nước." },
        { step: 3, image: img("battery"), top: "Not in the garbage!", build: [["[be:Don’t] [key:put]", "đừng bỏ"], ["[plain:batteries]", "pin"], ["[plain:in the garbage].", "vào thùng rác"]], vi: "Đừng bỏ pin vào thùng rác." },
        { step: 3, image: img("recycling-center"), line: "[key:Take] [who:them] [plain:to the recycling center].", vi: "Hãy mang chúng đến trung tâm tái chế." },
        { step: 1, image: img("bottle"), ask: { q: "[ask:What] [be:is] [who:this bottle] [key:made of]?", a: "[who:It|be:’s] [key:made of] [plain:plastic]." }, vi: "Cái chai này làm bằng gì?", aVi: "Nó làm bằng nhựa." },
        { step: 2, image: img("repaint"), ask: { q: "[ask:What] [be:does] [key:repaint] [plain:mean]?", a: "[who:It] [be:means] [key:paint again]." }, vi: "repaint nghĩa là gì?", aVi: "Nghĩa là sơn lại." },
      ] },
      oops: { wrong: "These cans are made of a metal.", right: "These cans are made of metal.", tip: "metal, paper and plastic have no a.", tipVi: "metal, paper, plastic không đi với a." },
    },

    /* ---------- Lesson 3 · will and won’t (page 50) ---------- */
    {
      id: "3", title: "In the future", titleVi: "Trong tương lai", sub: "Predictions with will and won’t", subVi: "Dự đoán với will và won’t",
      stop: img("future-city"), page: 50, cols: 4,
      words: [
        w("drive electric cars", "lái ô tô điện", "electric-car", "In the future, people will drive electric cars.", "Trong tương lai, người ta sẽ lái ô tô điện.", { tag: "glass" }),
        w("use solar power", "dùng năng lượng mặt trời", "solar-power", "Every house will use solar power.", "Mọi ngôi nhà sẽ dùng năng lượng mặt trời.", { tag: "plastic" }),
        w("recycle everything", "tái chế mọi thứ", "recycle-everything", "We will recycle everything.", "Chúng ta sẽ tái chế mọi thứ.", { tag: "glass" }),
        w("grow food in the city", "trồng thực phẩm trong thành phố", "city-farm", "People will grow food in the city.", "Người ta sẽ trồng thực phẩm trong thành phố.", { tag: "glass" }),
        w("live in space", "sống trong vũ trụ", "space-home", "Will people live in space? I think they will.", "Con người sẽ sống trong vũ trụ chứ? Mình nghĩ là có.", { tag: "paper" }),
        w("have robot helpers", "có rô-bốt giúp việc", "robot-helper", "Families will have robot helpers.", "Các gia đình sẽ có rô-bốt giúp việc.", { tag: "metal" }),
        w("use plastic bags", "dùng túi nhựa", "plastic-shopping", "We won’t use plastic bags.", "Chúng ta sẽ không dùng túi nhựa.", { tag: "danger" }),
        w("clean the oceans", "làm sạch đại dương", "clean-ocean", "Big machines will clean the oceans.", "Những cỗ máy lớn sẽ làm sạch đại dương.", { tag: "paper" }),
      ],
      grammar: { title: "will and won’t", titleVi: "will và won’t (sẽ và sẽ không)", steps: [
        { step: "Step 1 · will · Sẽ", title: "Say what will happen", titleVi: "Nói điều sẽ xảy ra", formula: "People + will + verb",
          arrows: [["People drive electric cars.", "People will drive electric cars.", "Dự đoán tương lai → thêm will."], ["will drives", "will drive", "Sau will, động từ giữ nguyên."]],
          en: "Use will + verb to say what you think will happen.", vi: "Dùng will + động từ để dự đoán điều sẽ xảy ra.", image: img("electric-car"),
          examples: [["In the future, people will drive electric cars.", "Trong tương lai, người ta sẽ lái ô tô điện."], ["Every house will use solar power.", "Mọi ngôi nhà sẽ dùng năng lượng mặt trời."]] },
        { step: "Step 2 · won’t · Sẽ không", title: "Say what won’t happen", titleVi: "Nói điều sẽ không xảy ra", formula: "We + won’t + verb",
          arrows: [["will not", "won’t", "will not viết tắt là won’t."], ["We will use plastic bags.", "We won’t use plastic bags.", "Phủ định → will thành won’t."]],
          en: "won’t = will not.", vi: "won’t = will not (sẽ không).", image: img("plastic-shopping"),
          examples: [["We won’t use plastic bags.", "Chúng ta sẽ không dùng túi nhựa."], ["Cars won’t make pollution.", "Ô tô sẽ không gây ô nhiễm."]] },
        { step: "Step 3 · Will …? · Sẽ … không?", title: "Ask about the future", titleVi: "Hỏi về tương lai", formula: "Will + people + verb? → Yes, they will. · No, they won’t.",
          arrows: [["People will live in space.", "Will people live in space?", "Câu hỏi → đưa Will lên đầu."], ["Yes, they live.", "Yes, they will.", "Trả lời ngắn → they will / they won’t."]],
          en: "Put will first to ask. Answer with will or won’t.", vi: "Đưa will lên đầu để hỏi. Trả lời bằng will hoặc won’t.", image: img("space-home"),
          examples: [["Will people live in space? Yes, they will.", "Con người sẽ sống trong vũ trụ chứ? Có."], ["Will we use plastic bags? No, we won’t.", "Chúng ta sẽ dùng túi nhựa chứ? Không."]] },
        { step: "Step 4 · I think · Mình nghĩ", title: "Give your opinion", titleVi: "Nói ý kiến của em", formula: "I think + people + will + verb",
          arrows: [["People will grow food in the city.", "I think people will grow food in the city.", "Nói ý mình → thêm I think ở đầu."], ["I think won’t …", "I don’t think people will …", "Nói không nghĩ vậy → I don’t think … will."]],
          en: "Start with I think to give your idea.", vi: "Bắt đầu bằng I think để nói ý kiến.", image: img("city-farm"),
          examples: [["I think people will grow food in the city.", "Mình nghĩ người ta sẽ trồng thực phẩm trong thành phố."], ["I don’t think people will live in space.", "Mình không nghĩ con người sẽ sống trong vũ trụ."]] },
      ], slides: [
        { step: 1, image: img("electric-car"), top: "The future", build: [["[who:People]", "người ta"], ["[be:will]", "sẽ"], ["[key:drive]", "lái"], ["[plain:electric cars].", "ô tô điện"]], vi: "Người ta sẽ lái ô tô điện." },
        { step: 1, image: img("solar-power"), line: "[who:Every house] [be:will] [key:use] [plain:solar power].", vi: "Mọi ngôi nhà sẽ dùng năng lượng mặt trời." },
        { step: 1, bad: "People will drives electric cars.", line: "[who:People] [be:will] [key:drive] [plain:electric cars].", vi: "Sau will, động từ giữ nguyên." },
        { step: 2, pair: ["won’t", "will not"], vi: "won’t là cách viết ngắn của will not.", say: "won’t. will not." },
        { step: 2, image: img("plastic-shopping"), top: "Not any more", build: [["[who:We]", "chúng ta"], ["[be:won’t]", "sẽ không"], ["[key:use]", "dùng"], ["[plain:plastic bags].", "túi nhựa"]], vi: "Chúng ta sẽ không dùng túi nhựa." },
        { step: 3, image: img("space-home"), top: "Ask", build: [["[be:Will]", "sẽ … chứ"], ["[who:people]", "con người"], ["[key:live]", "sống"], ["[plain:in space]?", "trong vũ trụ"]], vi: "Con người sẽ sống trong vũ trụ chứ?" },
        { step: 3, image: img("space-home"), line: "[plain:Yes,] [who:they] [be:will].", line2: "[plain:No,] [who:they] [be:won’t].", vi: "Có. / Không." },
        { step: 4, image: img("city-farm"), top: "My idea", build: [["[who:I] [key:think]", "mình nghĩ"], ["[who:people] [be:will]", "người ta sẽ"], ["[key:grow] [plain:food in the city].", "trồng thực phẩm trong thành phố"]], vi: "Mình nghĩ người ta sẽ trồng thực phẩm trong thành phố." },
        { step: 3, image: img("robot-helper"), ask: { q: "[be:Will] [who:families] [key:have] [plain:robot helpers]?", a: "[plain:Yes,] [who:they] [be:will]." }, vi: "Các gia đình sẽ có rô-bốt giúp việc chứ?", aVi: "Có." },
        { step: 2, image: img("clean-ocean"), ask: { q: "[be:Will] [who:the oceans] [key:be] [plain:dirty]?", a: "[plain:No,] [who:they] [be:won’t]. [who:Machines] [be:will] [key:clean] [plain:them]." }, vi: "Đại dương sẽ bẩn chứ?", aVi: "Không. Máy móc sẽ làm sạch chúng." },
      ] },
      builder: {
        how: "Pick an idea and yes or no, then tap the lines to hear them.", howVi: "Chọn một ý và có hoặc không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick an idea", labelVi: "Chọn một ý", options: [
            { label: "live in space", image: img("space-home") }, { label: "drive electric cars", image: img("electric-car") },
            { label: "use plastic bags", image: img("plastic-shopping") }, { label: "have robot helpers", image: img("robot-helper") }] },
          { label: "What do you think?", labelVi: "Em nghĩ sao?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[be:Will] [who:people] [key:live] [plain:in space]?", a: "[plain:Yes,] [who:they] [be:will].", qVi: "Con người sẽ sống trong vũ trụ chứ?", aVi: "Có." },
          { pick: [0, 1], q: "[be:Will] [who:people] [key:live] [plain:in space]?", a: "[plain:No,] [who:they] [be:won’t].", qVi: "Con người sẽ sống trong vũ trụ chứ?", aVi: "Không." },
          { pick: [1, 0], q: "[be:Will] [who:people] [key:drive] [plain:electric cars]?", a: "[plain:Yes,] [who:they] [be:will].", qVi: "Người ta sẽ lái ô tô điện chứ?", aVi: "Có." },
          { pick: [1, 1], q: "[be:Will] [who:people] [key:drive] [plain:electric cars]?", a: "[plain:No,] [who:they] [be:won’t].", qVi: "Người ta sẽ lái ô tô điện chứ?", aVi: "Không." },
          { pick: [2, 0], q: "[be:Will] [who:we] [key:use] [plain:plastic bags]?", a: "[plain:Yes,] [who:we] [be:will].", qVi: "Chúng ta sẽ dùng túi nhựa chứ?", aVi: "Có." },
          { pick: [2, 1], q: "[be:Will] [who:we] [key:use] [plain:plastic bags]?", a: "[plain:No,] [who:we] [be:won’t].", qVi: "Chúng ta sẽ dùng túi nhựa chứ?", aVi: "Không." },
          { pick: [3, 0], q: "[be:Will] [who:families] [key:have] [plain:robot helpers]?", a: "[plain:Yes,] [who:they] [be:will].", qVi: "Các gia đình sẽ có rô-bốt giúp việc chứ?", aVi: "Có." },
          { pick: [3, 1], q: "[be:Will] [who:families] [key:have] [plain:robot helpers]?", a: "[plain:No,] [who:they] [be:won’t].", qVi: "Các gia đình sẽ có rô-bốt giúp việc chứ?", aVi: "Không." },
        ],
        legend: [["be", "will / won’t"], ["who", "who"], ["key", "the verb"], ["plain", "the rest"]],
      },
      oops: { wrong: "People will to drive electric cars.", right: "People will drive electric cars.", tip: "After will, use the verb with no to.", tipVi: "Sau will dùng động từ nguyên mẫu, không có to." },
    },

    /* ---------- Lesson 4 · present progressive for the future (page 51) ---------- */
    {
      id: "4", title: "Our busy week", titleVi: "Tuần bận rộn", sub: "Plans on the calendar: I’m visiting … on Monday", subVi: "Kế hoạch trên lịch: I’m visiting … on Monday",
      stop: img("calendar"), page: 51, cols: 4,
      words: [
        w("visit the recycling center", "đến thăm trung tâm tái chế", "visit-center", "I’m visiting the recycling center on Monday.", "Thứ Hai mình sẽ đến thăm trung tâm tái chế.", { tag: "glass" }),
        w("have a yard sale", "bán đồ cũ trước sân", "yard-sale", "We’re having a yard sale on Tuesday.", "Thứ Ba nhà mình sẽ bán đồ cũ trước sân.", { tag: "paper" }),
        w("go to the dentist", "đi khám răng", "dentist", "Ed is going to the dentist on Wednesday.", "Thứ Tư Ed sẽ đi khám răng.", { tag: "metal" }),
        w("make a bird feeder", "làm máng ăn cho chim", "bird-feeder-make", "Libby is making a bird feeder on Thursday.", "Thứ Năm Libby sẽ làm máng ăn cho chim.", { tag: "glass" }),
        w("play in a concert", "biểu diễn trong buổi hòa nhạc", "concert", "Kate is playing in a concert on Friday.", "Thứ Sáu Kate sẽ biểu diễn trong buổi hòa nhạc.", { tag: "plastic" }),
        w("go swimming", "đi bơi", "swimming", "We’re going swimming on Saturday.", "Thứ Bảy chúng mình sẽ đi bơi.", { tag: "paper" }),
        w("meet Grandma at the station", "đón bà ở nhà ga", "station-grandma", "Fin is meeting his grandma at the station on Sunday.", "Chủ Nhật Fin sẽ đón bà ở nhà ga.", { tag: "metal" }),
        w("this weekend", "cuối tuần này", "weekend", "What are you doing this weekend?", "Cuối tuần này bạn định làm gì?", { tag: "act" }),
      ],
      /* the club calendar: one plan a day (who, sentence, Vietnamese, picture) */
      week: [
        { day: "Monday", dayVi: "Thứ Hai", who: "I", line: "I’m visiting the recycling center on Monday.", vi: "Thứ Hai mình sẽ đến thăm trung tâm tái chế.", image: img("visit-center") },
        { day: "Tuesday", dayVi: "Thứ Ba", who: "We", line: "We’re having a yard sale on Tuesday.", vi: "Thứ Ba nhà mình sẽ bán đồ cũ trước sân.", image: img("yard-sale") },
        { day: "Wednesday", dayVi: "Thứ Tư", who: "Ed", line: "Ed is going to the dentist on Wednesday.", vi: "Thứ Tư Ed sẽ đi khám răng.", image: img("dentist") },
        { day: "Thursday", dayVi: "Thứ Năm", who: "Libby", line: "Libby is making a bird feeder on Thursday.", vi: "Thứ Năm Libby sẽ làm máng ăn cho chim.", image: img("bird-feeder-make") },
        { day: "Friday", dayVi: "Thứ Sáu", who: "Kate", line: "Kate is playing in a concert on Friday.", vi: "Thứ Sáu Kate sẽ biểu diễn trong buổi hòa nhạc.", image: img("concert") },
        { day: "Saturday", dayVi: "Thứ Bảy", who: "We", line: "We’re going swimming on Saturday.", vi: "Thứ Bảy chúng mình sẽ đi bơi.", image: img("swimming") },
        { day: "Sunday", dayVi: "Chủ Nhật", who: "Fin", line: "Fin is meeting his grandma at the station on Sunday.", vi: "Chủ Nhật Fin sẽ đón bà ở nhà ga.", image: img("station-grandma") },
      ],
      grammar: { title: "Present progressive for the future", titleVi: "Hiện tại tiếp diễn nói về kế hoạch tương lai", steps: [
        { step: "Step 1 · Plans · Kế hoạch", title: "Say a plan on the calendar", titleVi: "Nói kế hoạch đã ghi trên lịch", formula: "I’m + verb-ing + on + day",
          arrows: [["I visit the center.", "I’m visiting the center", "Kế hoạch đã sắp xếp → am / is / are + -ing."], ["Monday", "on Monday", "Ngày trong tuần → on + ngày."]],
          en: "A fixed plan: be + verb-ing + a future time.", vi: "Kế hoạch đã sắp xếp: be + động từ -ing + thời gian tương lai.", image: img("visit-center"),
          examples: [["I’m visiting the recycling center on Monday.", "Thứ Hai mình sẽ đến thăm trung tâm tái chế."], ["Kate is playing in a concert on Friday.", "Thứ Sáu Kate sẽ biểu diễn trong buổi hòa nhạc."]] },
        { step: "Step 2 · Not · Không", title: "Say what you aren’t doing", titleVi: "Nói điều em không định làm", formula: "He + isn’t + verb-ing + on + day",
          arrows: [["He is going swimming.", "He isn’t going swimming.", "Phủ định → thêm not (isn’t / aren’t / I’m not)."], ["I amn’t", "I’m not", "Với I → I’m not."]],
          en: "Add not: isn’t, aren’t, I’m not.", vi: "Thêm not: isn’t, aren’t, I’m not.", image: img("dentist"),
          examples: [["Ed isn’t going swimming on Wednesday. He’s going to the dentist.", "Thứ Tư Ed không đi bơi. Bạn ấy đi khám răng."], ["I’m not going to school on Saturday.", "Thứ Bảy mình không đi học."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about plans", titleVi: "Hỏi về kế hoạch", formula: "What + are + you + doing + on + day? → I’m + verb-ing",
          arrows: [["You are doing …", "What are you doing on Saturday?", "Hỏi kế hoạch → What + are + you + doing."], ["What are you doing?", "I’m going swimming.", "Trả lời → I’m + -ing."]],
          en: "Ask What are you doing on …?", vi: "Hỏi What are you doing on …? (Bạn định làm gì vào …?)", image: img("swimming"),
          examples: [["What are you doing on Saturday? I’m going swimming.", "Thứ Bảy bạn định làm gì? Mình đi bơi."], ["Are you coming to the yard sale? Yes, I am.", "Bạn có đến buổi bán đồ cũ không? Có."]] },
      ], slides: [
        { step: 1, image: img("visit-center"), top: "On the calendar", build: [["[who:I|be:’m]", "mình sẽ"], ["[key:visiting]", "đến thăm"], ["[plain:the recycling center]", "trung tâm tái chế"], ["[plain:on Monday].", "vào thứ Hai"]], vi: "Thứ Hai mình sẽ đến thăm trung tâm tái chế." },
        { step: 1, image: img("concert"), line: "[who:Kate] [be:is] [key:playing] [plain:in a concert] [plain:on Friday].", vi: "Thứ Sáu Kate sẽ biểu diễn trong buổi hòa nhạc." },
        { step: 1, image: img("yard-sale"), line: "[who:We|be:’re] [key:having] [plain:a yard sale] [plain:on Tuesday].", vi: "Thứ Ba nhà mình sẽ bán đồ cũ." },
        { step: 1, bad: "I visiting the center on Monday.", line: "[who:I|be:’m] [key:visiting] [plain:the center] [plain:on Monday].", vi: "Đừng quên am / is / are." },
        { step: 2, image: img("dentist"), top: "Not swimming", build: [["[who:Ed]", "Ed"], ["[be:isn’t]", "không"], ["[key:going swimming]", "đi bơi"], ["[plain:on Wednesday].", "vào thứ Tư"]], vi: "Thứ Tư Ed không đi bơi." },
        { step: 2, pair: ["I amn’t", "I’m not"], mark: "→", vi: "Với I, nói I’m not.", say: "I’m not." },
        { step: 3, image: img("swimming"), top: "Your plans?", build: [["[ask:What]", "gì"], ["[be:are] [who:you]", "bạn"], ["[key:doing]", "định làm"], ["[plain:on Saturday]?", "vào thứ Bảy"]], vi: "Thứ Bảy bạn định làm gì?" },
        { step: 3, image: img("swimming"), line: "[who:I|be:’m] [key:going swimming].", vi: "Mình đi bơi." },
        { step: 3, image: img("station-grandma"), ask: { q: "[ask:What] [be:is] [who:Fin] [key:doing] [plain:on Sunday]?", a: "[who:He|be:’s] [key:meeting] [plain:his grandma at the station]." }, vi: "Chủ Nhật Fin định làm gì?", aVi: "Anh ấy sẽ đón bà ở nhà ga." },
        { step: 2, image: img("bird-feeder-make"), ask: { q: "[be:Is] [who:Libby] [key:going swimming] [plain:on Thursday]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [key:making] [plain:a bird feeder]." }, vi: "Thứ Năm Libby đi bơi phải không?", aVi: "Không. Bạn ấy làm máng ăn cho chim." },
      ] },
      builder: {
        how: "Pick a day and a friend, then tap the lines to hear them.", howVi: "Chọn một ngày và một bạn, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a day", labelVi: "Chọn ngày", options: [{ label: "Wednesday" }, { label: "Thursday" }, { label: "Friday" }] },
          { label: "Pick a friend", labelVi: "Chọn một bạn", options: [{ label: "Ed", image: img("dentist") }, { label: "Libby", image: img("bird-feeder-make") }, { label: "Kate", image: img("concert") }] },
        ],
        rows: [
          { pick: [0, 0], q: "[ask:What] [be:is] [who:Ed] [key:doing] [plain:on Wednesday]?", a: "[who:He|be:’s] [key:going] [plain:to the dentist].", qVi: "Thứ Tư Ed định làm gì?", aVi: "Bạn ấy đi khám răng.", image: img("dentist") },
          { pick: [0, 1], q: "[be:Is] [who:Libby] [key:making] [plain:a bird feeder] [plain:on Wednesday]?", a: "[plain:No,] [who:she] [be:isn’t]. [plain:She’s making it on Thursday.]", qVi: "Thứ Tư Libby làm máng ăn cho chim à?", aVi: "Không, thứ Năm cơ.", image: img("bird-feeder-make") },
          { pick: [0, 2], q: "[be:Is] [who:Kate] [key:playing] [plain:in a concert] [plain:on Wednesday]?", a: "[plain:No,] [who:she] [be:isn’t]. [plain:She’s playing on Friday.]", qVi: "Thứ Tư Kate biểu diễn à?", aVi: "Không, thứ Sáu cơ.", image: img("concert") },
          { pick: [1, 0], q: "[be:Is] [who:Ed] [key:going] [plain:to the dentist] [plain:on Thursday]?", a: "[plain:No,] [who:he] [be:isn’t]. [plain:He’s going on Wednesday.]", qVi: "Thứ Năm Ed đi khám răng à?", aVi: "Không, thứ Tư cơ.", image: img("dentist") },
          { pick: [1, 1], q: "[ask:What] [be:is] [who:Libby] [key:doing] [plain:on Thursday]?", a: "[who:She|be:’s] [key:making] [plain:a bird feeder].", qVi: "Thứ Năm Libby định làm gì?", aVi: "Bạn ấy làm máng ăn cho chim.", image: img("bird-feeder-make") },
          { pick: [1, 2], q: "[be:Is] [who:Kate] [key:playing] [plain:in a concert] [plain:on Thursday]?", a: "[plain:No,] [who:she] [be:isn’t]. [plain:She’s playing on Friday.]", qVi: "Thứ Năm Kate biểu diễn à?", aVi: "Không, thứ Sáu cơ.", image: img("concert") },
          { pick: [2, 0], q: "[be:Is] [who:Ed] [key:going] [plain:to the dentist] [plain:on Friday]?", a: "[plain:No,] [who:he] [be:isn’t]. [plain:He’s going on Wednesday.]", qVi: "Thứ Sáu Ed đi khám răng à?", aVi: "Không, thứ Tư cơ.", image: img("dentist") },
          { pick: [2, 1], q: "[be:Is] [who:Libby] [key:making] [plain:a bird feeder] [plain:on Friday]?", a: "[plain:No,] [who:she] [be:isn’t]. [plain:She’s making it on Thursday.]", qVi: "Thứ Sáu Libby làm máng ăn cho chim à?", aVi: "Không, thứ Năm cơ.", image: img("bird-feeder-make") },
          { pick: [2, 2], q: "[ask:What] [be:is] [who:Kate] [key:doing] [plain:on Friday]?", a: "[who:She|be:’s] [key:playing] [plain:in a concert].", qVi: "Thứ Sáu Kate định làm gì?", aVi: "Bạn ấy biểu diễn trong buổi hòa nhạc.", image: img("concert") },
        ],
        legend: [["ask", "What"], ["be", "am / is / are"], ["who", "who"], ["key", "verb-ing"]],
      },
      oops: { wrong: "What you are doing on Saturday?", right: "What are you doing on Saturday?", tip: "In a question, are comes before you.", tipVi: "Trong câu hỏi, are đứng trước you." },
    },

    /* ---------- Lesson 5 · Reading: As good as new (page 52) ---------- */
    {
      id: "5", title: "As good as new", titleVi: "Tốt như mới", sub: "What can we make from old things?", subVi: "Từ đồ cũ có thể làm ra những gì?",
      stop: img("fleece-jacket"), page: 52, cols: 4,
      words: [
        w("plastic bottles", "chai nhựa", "plastic-bottles", "Factories make jackets from plastic bottles.", "Nhà máy làm áo khoác từ chai nhựa.", { tag: "plastic" }),
        w("a fleece jacket", "áo khoác nỉ", "fleece-jacket", "My warm fleece jacket is made from old bottles.", "Áo khoác nỉ ấm của mình làm từ chai cũ.", { tag: "plastic" }),
        w("old tires", "lốp xe cũ", "old-tires", "Don’t throw away old tires.", "Đừng vứt lốp xe cũ.", { tag: "metal" }),
        w("a swing", "cái xích đu", "tire-swing", "Old tires can be made into swings.", "Lốp xe cũ có thể làm thành xích đu.", { tag: "metal" }),
        w("glass jars", "lọ thủy tinh", "glass-jars", "We wash the glass jars and use them again.", "Chúng mình rửa lọ thủy tinh và dùng lại.", { tag: "glass" }),
        w("a lamp", "cái đèn", "jar-lamp", "This lamp is made from a glass jar.", "Cái đèn này làm từ một cái lọ thủy tinh.", { tag: "glass" }),
        w("juice cartons", "hộp nước trái cây", "juice-cartons", "Juice cartons can be made into pencil cases.", "Hộp nước trái cây có thể làm thành hộp bút.", { tag: "paper" }),
        w("old jeans", "quần bò cũ", "old-jeans", "My mom made a bag from old jeans.", "Mẹ mình làm một cái túi từ quần bò cũ.", { tag: "paper" }),
      ],
      reading: {
        title: "As good as new", titleVi: "Tốt như mới",
        source: "Our own text on the page 52 topic. The book's text was not available to us.",
        paras: [
          { image: img("throw-away"), en: "Do you throw old things away? Wait! Many old things can be as good as new. Look at these great ideas.", vi: "Em có vứt đồ cũ đi không? Khoan đã! Nhiều đồ cũ vẫn có thể tốt như mới. Hãy xem những ý tưởng hay này." },
          { image: img("fleece-jacket"), en: "Factories cut up old plastic bottles and make them into thread. Then they make warm fleece jackets from the thread.", vi: "Nhà máy cắt nhỏ chai nhựa cũ và làm thành sợi. Rồi họ làm áo khoác nỉ ấm từ sợi đó." },
          { image: img("tire-swing"), en: "Old tires are very strong. In many parks, they are made into swings, and children love them!", vi: "Lốp xe cũ rất chắc. Ở nhiều công viên, lốp được làm thành xích đu và trẻ em rất thích!" },
          { image: img("jar-lamp"), en: "You can put a small light in a glass jar and make a pretty lamp. Juice cartons can become pencil cases.", vi: "Em có thể đặt một bóng đèn nhỏ vào lọ thủy tinh để làm một cái đèn xinh xắn. Hộp nước trái cây có thể thành hộp bút." },
          { image: img("jeans-bag"), en: "Old jeans make strong bags. Next time, think before you throw something away: can I reuse it?", vi: "Quần bò cũ làm thành túi rất bền. Lần sau, hãy nghĩ trước khi vứt: mình có thể dùng lại không?" },
        ],
      },
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · made into · Làm thành", title: "Old things become new things", titleVi: "Đồ cũ thành đồ mới", formula: "Old tires + can be made into + swings",
          arrows: [["old tires → swings", "Old tires can be made into swings.", "Đồ cũ + can be made into + đồ mới."], ["can be make", "can be made", "Sau can be, dùng made."]],
          en: "can be made into + the new thing.", vi: "can be made into + đồ mới (có thể làm thành).", images: [img("old-tires"), img("tire-swing")],
          examples: [["Old tires can be made into swings.", "Lốp xe cũ có thể làm thành xích đu."], ["Juice cartons can be made into pencil cases.", "Hộp nước trái cây có thể làm thành hộp bút."]] },
        { step: "Step 2 · made from · Làm từ", title: "Say what it is made from", titleVi: "Nói nó được làm từ gì", formula: "This lamp + is made from + a glass jar",
          arrows: [["a lamp / a glass jar", "This lamp is made from a glass jar.", "Đồ mới + is made from + đồ cũ."], ["These jackets is", "These jackets are made from …", "Nhiều vật → are."]],
          en: "made from + the old thing.", vi: "made from + đồ cũ (được làm từ).", images: [img("glass-jars"), img("jar-lamp")],
          examples: [["This lamp is made from a glass jar.", "Cái đèn này làm từ một cái lọ thủy tinh."], ["Fleece jackets are made from plastic bottles.", "Áo khoác nỉ làm từ chai nhựa."]] },
        { step: "Step 3 · as good as new · Tốt như mới", title: "Say it’s still good", titleVi: "Nói đồ vẫn còn tốt", formula: "It’s + as good as new",
          arrows: [["It is good. It is like new.", "It’s as good as new!", "Tốt như mới → as good as new."]],
          en: "as good as new = still very good, like new.", vi: "as good as new = vẫn rất tốt, như mới.", image: img("jeans-bag"),
          examples: [["My old bike is as good as new.", "Xe đạp cũ của mình vẫn tốt như mới."]] },
      ], slides: [
        { step: 1, images: [img("old-tires"), img("tire-swing")], top: "Old → new", build: [["[who:Old tires]", "lốp xe cũ"], ["[be:can be]", "có thể được"], ["[key:made into]", "làm thành"], ["[plain:swings].", "xích đu"]], vi: "Lốp xe cũ có thể làm thành xích đu." },
        { step: 1, images: [img("plastic-bottles"), img("fleece-jacket")], line: "[who:Plastic bottles] [be:can be] [key:made into] [plain:jackets].", vi: "Chai nhựa có thể làm thành áo khoác." },
        { step: 2, images: [img("glass-jars"), img("jar-lamp")], top: "Made from", build: [["[who:This lamp]", "cái đèn này"], ["[be:is]", "được"], ["[key:made from]", "làm từ"], ["[plain:a glass jar].", "một cái lọ thủy tinh"]], vi: "Cái đèn này làm từ một cái lọ thủy tinh." },
        { step: 2, pair: ["made into", "made from"], mark: "≠", vi: "into + đồ mới · from + đồ cũ", say: "made into. made from." },
        { step: 3, image: img("jeans-bag"), top: "Still good!", build: [["[who:It|be:’s]", "nó"], ["[key:as good as new]!", "tốt như mới"]], vi: "Nó vẫn tốt như mới!" },
        { step: 1, image: img("juice-cartons"), ask: { q: "[ask:What] [be:can] [who:juice cartons] [key:be made into]?", a: "[who:They] [be:can be] [key:made into] [plain:pencil cases]." }, vi: "Hộp nước trái cây có thể làm thành gì?", aVi: "Có thể làm thành hộp bút." },
        { step: 2, image: img("fleece-jacket"), ask: { q: "[ask:What] [be:are] [who:fleece jackets] [key:made from]?", a: "[who:They|be:’re] [key:made from] [plain:plastic bottles]." }, vi: "Áo khoác nỉ làm từ gì?", aVi: "Làm từ chai nhựa." },
      ] },
      oops: { wrong: "This lamp is made into a glass jar.", right: "This lamp is made from a glass jar.", tip: "made from + the old thing; made into + the new thing.", tipVi: "made from + đồ cũ; made into + đồ mới." },
    },

    /* ---------- Lesson 6 · Listening and speaking (page 53) ---------- */
    {
      id: "6", title: "The Reuse Fair", titleVi: "Hội chợ Tái sử dụng", sub: "Listen to Kate’s school fair, put it in order, then interview a friend", subVi: "Nghe về hội chợ ở trường của Kate, sắp xếp thứ tự, rồi phỏng vấn bạn",
      stop: img("reuse-fair"), page: 53, cols: 3,
      words: [
        w("a flower pot", "chậu hoa", "boot-pot", "This flower pot is made from an old boot.", "Chậu hoa này làm từ một chiếc ủng cũ.", { tag: "glass" }),
        w("a bird feeder", "máng ăn cho chim", "bottle-feeder", "We made a bird feeder from a bottle.", "Chúng mình làm máng ăn cho chim từ một cái chai.", { tag: "plastic" }),
        w("a pencil holder", "ống đựng bút", "can-holder", "My pencil holder is made from a can.", "Ống đựng bút của mình làm từ một cái lon.", { tag: "metal" }),
        w("a box robot", "rô-bốt bằng hộp giấy", "box-robot", "Ed made a box robot from old boxes.", "Ed làm một con rô-bốt từ hộp giấy cũ.", { tag: "paper" }),
        w("a sock puppet", "con rối bằng tất", "sock-puppet", "Libby made a sock puppet from an old sock.", "Libby làm con rối từ một chiếc tất cũ.", { tag: "plastic" }),
        w("a T-shirt bag", "túi làm từ áo phông", "tshirt-bag", "This T-shirt bag is great for shopping.", "Cái túi làm từ áo phông này rất tiện để đi chợ.", { tag: "paper" }),
      ],
      /* our own listening: Kate tells her grandpa about the fair. Each of Kate's lines matches one step of the fair. */
      listen: {
        title: "Kate’s Reuse Fair", titleVi: "Hội chợ Tái sử dụng của Kate", source: OUR,
        lines: [
          ["Grandpa", "How was the Reuse Fair, Kate?", "Hội chợ Tái sử dụng thế nào, Kate?"],
          ["Kate", "Great! First, we collected old things from our homes.", "Tuyệt lắm ạ! Đầu tiên, chúng cháu gom đồ cũ ở nhà.", "collect"],
          ["Kate", "Then we washed everything. The bottles were very dirty!", "Rồi chúng cháu rửa sạch mọi thứ. Mấy cái chai bẩn lắm!", "wash"],
          ["Kate", "Next, we made new things. I made a flower pot from an old boot.", "Tiếp theo, chúng cháu làm đồ mới. Cháu làm chậu hoa từ một chiếc ủng cũ.", "make"],
          ["Kate", "After that, we sold them at the fair. Ed’s box robot was very popular!", "Sau đó, chúng cháu bán chúng ở hội chợ. Rô-bốt hộp giấy của Ed được nhiều người thích lắm!", "sell"],
          ["Kate", "Finally, we gave the money to the animal shelter.", "Cuối cùng, chúng cháu tặng tiền cho trạm cứu hộ động vật.", "give"],
        ],
        order: [["collect", "collect old things", "gom đồ cũ"], ["wash", "wash everything", "rửa sạch mọi thứ"], ["make", "make new things", "làm đồ mới"], ["sell", "sell them at the fair", "bán ở hội chợ"], ["give", "give the money to the animal shelter", "tặng tiền cho trạm cứu hộ"]],
        pics: { collect: img("fair-collect"), wash: img("fair-wash"), make: img("fair-make"), sell: img("reuse-fair"), give: img("fair-give") },
      },
      /* interview a partner: question, Vietnamese, a model answer */
      interview: [
        ["Do you recycle paper at home?", "Ở nhà bạn có tái chế giấy không?", "Yes, I do. / No, I don’t."],
        ["What do you do with old clothes?", "Bạn làm gì với quần áo cũ?", "I give them to my cousin."],
        ["Do you take a bag to the store?", "Bạn có mang túi khi đi mua hàng không?", "Yes, I do. I take a T-shirt bag."],
        ["What will you make from an old bottle?", "Bạn sẽ làm gì từ một cái chai cũ?", "I’ll make a bird feeder."],
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Do you …? · Bạn có … không?", title: "Interview a friend", titleVi: "Phỏng vấn bạn", formula: "Do + you + verb + …? → Yes, I do. · No, I don’t.",
          arrows: [["You recycle paper.", "Do you recycle paper?", "Câu hỏi → thêm Do ở đầu."], ["Yes, I recycle.", "Yes, I do.", "Trả lời ngắn → do / don’t."]],
          en: "Ask Do you …? Answer Yes, I do or No, I don’t.", vi: "Hỏi Do you …? Trả lời Yes, I do hoặc No, I don’t.", image: img("paper"),
          examples: [["Do you recycle paper at home? Yes, I do.", "Ở nhà bạn có tái chế giấy không? Có."]] },
        { step: "Step 2 · What do you do with …?", title: "Ask about old things", titleVi: "Hỏi về đồ cũ", formula: "What + do you do + with + old things? → I + verb + them",
          arrows: [["old clothes", "What do you do with old clothes?", "Hỏi cách xử lý → What do you do with …?"], ["old clothes", "I give them to my cousin.", "them = old clothes."]],
          en: "Use them for the things in the question.", vi: "Dùng them để thay cho đồ vật trong câu hỏi.", image: img("tshirt-bag"),
          examples: [["What do you do with old clothes? I give them to my cousin.", "Bạn làm gì với quần áo cũ? Mình tặng cho em họ."]] },
        { step: "Step 3 · First, then · Đầu tiên, rồi", title: "Tell it in order", titleVi: "Kể theo thứ tự", formula: "First, + … · Then, + … · Next, + … · Finally, + …",
          arrows: [["We collected old things.", "First, we collected old things.", "Việc đầu tiên → First."], ["We gave the money.", "Finally, we gave the money …", "Việc cuối cùng → Finally."]],
          en: "Use First, Then, Next, After that, Finally.", vi: "Dùng First, Then, Next, After that, Finally để kể theo thứ tự.", image: img("reuse-fair"),
          examples: [["First, we collected old things. Then we washed everything.", "Đầu tiên chúng mình gom đồ cũ. Rồi chúng mình rửa sạch mọi thứ."]] },
      ], slides: [
        { step: 1, image: img("paper"), top: "Interview", build: [["[be:Do]", "có … không"], ["[who:you]", "bạn"], ["[key:recycle]", "tái chế"], ["[plain:paper]?", "giấy"]], vi: "Bạn có tái chế giấy không?" },
        { step: 1, line: "[plain:Yes,] [who:I] [be:do].", line2: "[plain:No,] [who:I] [be:don’t].", vi: "Có. / Không." },
        { step: 2, image: img("tshirt-bag"), top: "Old clothes", build: [["[ask:What] [be:do] [who:you] [key:do]", "bạn làm gì"], ["[plain:with old clothes]?", "với quần áo cũ"]], vi: "Bạn làm gì với quần áo cũ?" },
        { step: 2, image: img("tshirt-bag"), line: "[who:I] [key:give] [plain:them] [plain:to my cousin].", vi: "Mình tặng chúng cho em họ." },
        { step: 3, image: img("fair-collect"), top: "In order", build: [["[ask:First,]", "đầu tiên"], ["[who:we] [key:collected] [plain:old things].", "chúng mình gom đồ cũ"]], vi: "Đầu tiên, chúng mình gom đồ cũ." },
        { step: 3, image: img("fair-give"), line: "[ask:Finally,] [who:we] [key:gave] [plain:the money] [plain:to the animal shelter].", vi: "Cuối cùng, chúng mình tặng tiền cho trạm cứu hộ động vật." },
        { step: 1, image: img("bottle"), ask: { q: "[be:Do] [who:you] [key:reuse] [plain:bottles]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có dùng lại chai không?", aVi: "Có." },
        { step: 3, image: img("fair-wash"), ask: { q: "[ask:What] [be:did] [who:they] [key:do] [plain:after they collected old things]?", a: "[who:They] [key:washed] [plain:everything]." }, vi: "Sau khi gom đồ cũ, họ làm gì?", aVi: "Họ rửa sạch mọi thứ." },
      ] },
      oops: { wrong: "Do you recycle paper? Yes, I recycle.", right: "Do you recycle paper? Yes, I do.", tip: "Answer a Do you …? question with do or don’t.", tipVi: "Trả lời câu Do you …? bằng do hoặc don’t." },
    },

    /* ---------- Lesson 7 · Writing: Give your garbage a new home (page 54) ---------- */
    {
      id: "7", title: "Give your garbage a new home", titleVi: "Cho rác một ngôi nhà mới", sub: "Make suggestions and write a poster with captions", subVi: "Đưa ra gợi ý và viết áp phích có chú thích",
      stop: img("poster"), page: 54, cols: 3,
      words: [
        w("plant seeds in an egg box", "gieo hạt trong hộp đựng trứng", "egg-box-seeds", "Why don’t you plant seeds in an egg box?", "Sao bạn không gieo hạt trong hộp đựng trứng?", { tag: "paper" }),
        w("make a kite from a plastic bag", "làm diều từ túi nhựa", "bag-kite", "You could make a kite from a plastic bag.", "Bạn có thể làm diều từ túi nhựa.", { tag: "plastic" }),
        w("turn a bottle into a vase", "biến cái chai thành bình hoa", "bottle-vase", "Turn an old bottle into a vase.", "Hãy biến cái chai cũ thành bình hoa.", { tag: "glass" }),
        w("make a toy car from a box", "làm ô tô đồ chơi từ hộp giấy", "box-car", "Why don’t you make a toy car from a box?", "Sao bạn không làm ô tô đồ chơi từ hộp giấy?", { tag: "paper" }),
        w("give old toys away", "tặng lại đồ chơi cũ", "give-toys", "You could give old toys away to a younger child.", "Bạn có thể tặng đồ chơi cũ cho em nhỏ.", { tag: "glass" }),
        w("a caption", "lời chú thích", "poster", "Write a caption under each picture.", "Viết một lời chú thích dưới mỗi bức tranh.", { tag: "act" }),
      ],
      /* the writing: a poster. Each panel: old thing, the idea, the caption */
      poster: {
        title: "Give your garbage a new home!", titleVi: "Hãy cho rác một ngôi nhà mới!", source: OUR,
        panels: [
          { thing: "egg box", idea: "plant seeds in it", caption: "Don’t throw away your egg box. Why don’t you plant seeds in it?", vi: "Đừng vứt hộp đựng trứng. Sao bạn không gieo hạt trong đó?", image: img("egg-box-seeds") },
          { thing: "plastic bag", idea: "make a kite from it", caption: "Don’t throw away your plastic bag. You could make a kite from it!", vi: "Đừng vứt túi nhựa. Bạn có thể làm diều từ nó!", image: img("bag-kite") },
          { thing: "bottle", idea: "turn it into a vase", caption: "Don’t throw away your bottle. Turn it into a vase!", vi: "Đừng vứt cái chai. Hãy biến nó thành bình hoa!", image: img("bottle-vase") },
          { thing: "box", idea: "make a toy car from it", caption: "Don’t throw away your box. Why don’t you make a toy car from it?", vi: "Đừng vứt hộp giấy. Sao bạn không làm ô tô đồ chơi từ nó?", image: img("box-car") },
        ],
      },
      grammar: { title: "Making suggestions", titleVi: "Đưa ra lời gợi ý", steps: [
        { step: "Step 1 · Why don’t you …?", title: "Suggest with a question", titleVi: "Gợi ý bằng câu hỏi", formula: "Why don’t you + verb + …?",
          arrows: [["Plant seeds in an egg box.", "Why don’t you plant seeds in an egg box?", "Gợi ý lịch sự → Why don’t you + động từ?"], ["Why don’t you to plant", "Why don’t you plant", "Sau you, động từ không có to."]],
          en: "Why don’t you …? is a friendly idea.", vi: "Why don’t you …? là một lời gợi ý thân thiện.", image: img("egg-box-seeds"),
          examples: [["Why don’t you plant seeds in an egg box?", "Sao bạn không gieo hạt trong hộp đựng trứng?"]] },
        { step: "Step 2 · You could …", title: "Suggest with could", titleVi: "Gợi ý với could", formula: "You + could + verb",
          arrows: [["make a kite", "You could make a kite.", "Gợi ý → You could + động từ."], ["could makes", "could make", "Sau could, động từ giữ nguyên."]],
          en: "You could + verb: one good idea.", vi: "You could + động từ: một ý hay em gợi ý.", image: img("bag-kite"),
          examples: [["You could make a kite from a plastic bag.", "Bạn có thể làm diều từ túi nhựa."]] },
        { step: "Step 3 · Don’t … ! · Đừng …!", title: "Write a poster caption", titleVi: "Viết chú thích áp phích", formula: "Don’t throw away + your bottle. + Turn it into + a vase!",
          arrows: [["Throw away your bottle.", "Don’t throw away your bottle.", "Lời khuyên → Don’t + động từ."], ["your bottle", "Turn it into a vase!", "it = your bottle."]],
          en: "A caption is short: say what not to do, then the idea.", vi: "Chú thích thì ngắn: nói đừng làm gì, rồi nói ý tưởng.", image: img("bottle-vase"),
          examples: [["Don’t throw away your bottle. Turn it into a vase!", "Đừng vứt cái chai. Hãy biến nó thành bình hoa!"]] },
      ], slides: [
        { step: 1, image: img("egg-box-seeds"), top: "An idea", build: [["[ask:Why] [be:don’t] [who:you]", "sao bạn không"], ["[key:plant]", "gieo"], ["[plain:seeds]", "hạt"], ["[plain:in an egg box]?", "trong hộp đựng trứng"]], vi: "Sao bạn không gieo hạt trong hộp đựng trứng?" },
        { step: 1, image: img("box-car"), line: "[ask:Why] [be:don’t] [who:you] [key:make] [plain:a toy car] [plain:from a box]?", vi: "Sao bạn không làm ô tô đồ chơi từ hộp giấy?" },
        { step: 2, image: img("bag-kite"), top: "You could", build: [["[who:You]", "bạn"], ["[be:could]", "có thể"], ["[key:make]", "làm"], ["[plain:a kite from a plastic bag].", "diều từ túi nhựa"]], vi: "Bạn có thể làm diều từ túi nhựa." },
        { step: 2, bad: "You could makes a kite.", line: "[who:You] [be:could] [key:make] [plain:a kite].", vi: "Sau could, động từ giữ nguyên." },
        { step: 3, image: img("bottle-vase"), top: "My caption", build: [["[be:Don’t] [key:throw away]", "đừng vứt"], ["[plain:your bottle].", "cái chai của bạn"], ["[key:Turn] [who:it] [plain:into a vase]!", "hãy biến nó thành bình hoa"]], vi: "Đừng vứt cái chai. Hãy biến nó thành bình hoa!" },
        { step: 2, image: img("give-toys"), ask: { q: "[plain:I have old toys.] [ask:What] [be:can] [who:I] [key:do]?", a: "[who:You] [be:could] [key:give] [plain:them away]." }, vi: "Mình có đồ chơi cũ. Mình làm gì được?", aVi: "Bạn có thể tặng chúng đi." },
        { step: 3, image: img("egg-box-seeds"), ask: { q: "[plain:Write a caption for an egg box.]", a: "[be:Don’t] [key:throw away] [plain:your egg box]. [key:Plant] [plain:seeds in it]!" }, vi: "Viết chú thích cho hộp đựng trứng.", aVi: "Đừng vứt hộp đựng trứng. Hãy gieo hạt vào đó!" },
      ] },
      oops: { wrong: "Why don’t you to make a kite?", right: "Why don’t you make a kite?", tip: "After Why don’t you, use the verb with no to.", tipVi: "Sau Why don’t you, động từ không có to." },
    },

    /* ---------- Lesson 8 · Review, song and culture (pages 55–56) ---------- */
    {
      id: "8", title: "Reuse and recycle", titleVi: "Dùng lại và tái chế", sub: "The unit song, then modern art: make a trash animal", subVi: "Bài hát của bài học, rồi nghệ thuật hiện đại: làm con vật từ rác",
      stop: img("trash-animal"), page: 55, cols: 4,
      words: [
        w("an artist", "nghệ sĩ", "artist", "The artist makes animals from garbage.", "Người nghệ sĩ làm con vật từ rác.", { tag: "plastic" }),
        w("a sculpture", "tác phẩm điêu khắc", "sculpture", "This big fish sculpture is made from bottle tops.", "Tác phẩm cá lớn này làm từ nắp chai.", { tag: "glass" }),
        w("modern art", "nghệ thuật hiện đại", "modern-art", "We saw some modern art at the museum.", "Chúng mình xem nghệ thuật hiện đại ở bảo tàng.", { tag: "paper" }),
        w("a trash animal", "con vật làm từ rác", "trash-animal", "Let’s make a trash animal!", "Mình cùng làm con vật từ rác nhé!", { tag: "metal" }),
        w("bottle tops", "nắp chai", "bottle-tops", "Collect bottle tops for the eyes.", "Hãy gom nắp chai để làm mắt.", { tag: "plastic" }),
        w("cardboard", "bìa các-tông", "cardboard", "Cut the cardboard into a shape.", "Cắt bìa các-tông thành một hình.", { tag: "paper" }),
        w("cut out", "cắt ra", "cut-out", "Cut out the head and the tail.", "Cắt rời cái đầu và cái đuôi.", { tag: "act" }),
        w("stick on", "dán vào", "stick-on", "Stick on the eyes with glue.", "Dán mắt vào bằng keo.", { tag: "act" }),
      ],
      song: { title: "Reuse and recycle", titleVi: "Dùng lại và tái chế", page: 55,
        note: "Listen to the song with the class audio and the Student Book. Tap each word when you hear it.",
        noteVi: "Nghe bài hát bằng file nghe của lớp và Sách học sinh. Chạm vào mỗi từ khi em nghe thấy.",
        listenFor: [["reuse", img("reuse")], ["recycle", img("recycle")], ["bottle", img("bottle")], ["paper", img("paper")], ["metal", img("metal")], ["plastic bag", img("plastic-bag")]] },
      /* culture page 56: how to make a trash animal, step by step */
      make: {
        title: "Make a trash animal", titleVi: "Làm con vật từ rác", source: "Our own steps for the page 56 project.",
        steps: [
          { en: "First, collect clean garbage: boxes, bottles and bottle tops.", vi: "Đầu tiên, gom rác sạch: hộp, chai và nắp chai.", image: img("bottle-tops") },
          { en: "Then cut out the shapes from cardboard.", vi: "Rồi cắt các hình từ bìa các-tông.", image: img("cut-out") },
          { en: "Next, stick on the eyes, ears and tail.", vi: "Tiếp theo, dán mắt, tai và đuôi vào.", image: img("stick-on") },
          { en: "Finally, paint your animal and give it a name!", vi: "Cuối cùng, tô màu con vật và đặt tên cho nó!", image: img("trash-animal") },
        ],
      },
      grammar: { title: "Unit review", titleVi: "Ôn tập cả bài", steps: [
        { step: "Step 1 · will / won’t", title: "Predictions again", titleVi: "Ôn dự đoán", formula: "I think + we + will / won’t + verb",
          arrows: [["We recycle more.", "We will recycle more.", "Dự đoán → will + động từ."], ["will not", "won’t", "Phủ định → won’t."]],
          en: "will / won’t + verb for the future.", vi: "will / won’t + động từ để nói về tương lai.", image: img("recycle-everything"),
          examples: [["I think we will recycle everything.", "Mình nghĩ chúng ta sẽ tái chế mọi thứ."], ["We won’t use plastic bags.", "Chúng ta sẽ không dùng túi nhựa."]] },
        { step: "Step 2 · Plans · Kế hoạch", title: "Plans again", titleVi: "Ôn kế hoạch", formula: "We’re + verb-ing + on + day",
          arrows: [["We make a trash animal.", "We’re making a trash animal on Friday.", "Kế hoạch đã định → be + -ing + thời gian."], ["Friday", "on Friday", "Ngày → on + ngày."]],
          en: "be + verb-ing + a day for a plan.", vi: "be + động từ -ing + ngày cho kế hoạch.", image: img("trash-animal"),
          examples: [["We’re making a trash animal on Friday.", "Thứ Sáu chúng mình sẽ làm con vật từ rác."]] },
        { step: "Step 3 · re- and made from", title: "Recycling words again", titleVi: "Ôn từ về tái chế", formula: "re + verb · is made from + old thing",
          arrows: [["use again", "reuse", "re- = lại."], ["a sculpture / bottle tops", "The sculpture is made from bottle tops.", "made from + đồ cũ."]],
          en: "re- means again; made from tells the old thing.", vi: "re- nghĩa là lại; made from cho biết làm từ đồ cũ nào.", image: img("sculpture"),
          examples: [["The sculpture is made from bottle tops.", "Tác phẩm điêu khắc làm từ nắp chai."], ["Let’s reuse this box.", "Mình dùng lại cái hộp này nhé."]] },
      ], slides: [
        { step: 1, image: img("recycle-everything"), top: "The future", build: [["[who:I] [key:think]", "mình nghĩ"], ["[who:we] [be:will]", "chúng ta sẽ"], ["[key:recycle] [plain:everything].", "tái chế mọi thứ"]], vi: "Mình nghĩ chúng ta sẽ tái chế mọi thứ." },
        { step: 1, image: img("plastic-shopping"), line: "[who:We] [be:won’t] [key:use] [plain:plastic bags].", vi: "Chúng ta sẽ không dùng túi nhựa." },
        { step: 2, image: img("trash-animal"), top: "Our plan", build: [["[who:We|be:’re]", "chúng mình sẽ"], ["[key:making]", "làm"], ["[plain:a trash animal]", "con vật từ rác"], ["[plain:on Friday].", "vào thứ Sáu"]], vi: "Thứ Sáu chúng mình sẽ làm con vật từ rác." },
        { step: 3, image: img("sculpture"), top: "Made from", build: [["[who:The sculpture]", "tác phẩm"], ["[be:is] [key:made from]", "làm từ"], ["[plain:bottle tops].", "nắp chai"]], vi: "Tác phẩm điêu khắc làm từ nắp chai." },
        { step: 3, pair: ["use again", "reuse"], mark: "→", vi: "re- = lại", say: "use again. reuse." },
        { step: 1, bad: "We will to recycle more.", line: "[who:We] [be:will] [key:recycle] [plain:more].", vi: "Sau will không có to." },
        { step: 2, image: img("artist"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing] [plain:this weekend]?", a: "[who:I|be:’m] [key:visiting] [plain:the art museum]." }, vi: "Cuối tuần này bạn định làm gì?", aVi: "Mình sẽ đi bảo tàng nghệ thuật." },
        { step: 3, image: img("trash-animal"), ask: { q: "[ask:What] [be:is] [who:the trash animal] [key:made from]?", a: "[who:It|be:’s] [key:made from] [plain:boxes and bottle tops]." }, vi: "Con vật từ rác làm từ gì?", aVi: "Làm từ hộp và nắp chai." },
      ] },
      oops: { wrong: "We’re make a trash animal on Friday.", right: "We’re making a trash animal on Friday.", tip: "A plan with we’re needs verb + ing.", tipVi: "Kế hoạch với we’re cần động từ thêm -ing." },
    },
  ];

  /* the five bins at the depot (the presentation's sorting game and the page's sorting line use them) */
  const bins = [
    { id: "paper", name: "Paper", vi: "Giấy", color: "#2d6cdf" },
    { id: "plastic", name: "Plastic", vi: "Nhựa", color: "#f5d547" },
    { id: "metal", name: "Metal", vi: "Kim loại", color: "#8796a3" },
    { id: "glass", name: "Glass", vi: "Thủy tinh", color: "#23845a" },
    { id: "danger", name: "Batteries and oil", vi: "Pin và dầu", color: "#ff6f4e" },
  ];
  /* things to sort: picture, which bin, and the second life it can have */
  const sort = [
    { word: "plastic bottles", vi: "chai nhựa", image: img("plastic-bottles"), bin: "plastic", life: "They will become fleece jackets.", lifeVi: "Chúng sẽ thành áo khoác nỉ." },
    { word: "newspapers", vi: "báo cũ", image: img("paper"), bin: "paper", life: "They will become new paper.", lifeVi: "Chúng sẽ thành giấy mới." },
    { word: "cans", vi: "lon", image: img("metal"), bin: "metal", life: "They will become bike parts.", lifeVi: "Chúng sẽ thành các bộ phận xe đạp." },
    { word: "glass jars", vi: "lọ thủy tinh", image: img("glass-jars"), bin: "glass", life: "They will become new jars.", lifeVi: "Chúng sẽ thành lọ mới." },
    { word: "batteries", vi: "pin", image: img("battery"), bin: "danger", life: "The metal inside will be used again.", lifeVi: "Kim loại bên trong sẽ được dùng lại." },
    { word: "a plastic bag", vi: "túi nhựa", image: img("plastic-bag"), bin: "plastic", life: "It will become a park bench.", lifeVi: "Nó sẽ thành một băng ghế công viên." },
    { word: "juice cartons", vi: "hộp nước trái cây", image: img("juice-cartons"), bin: "paper", life: "They will become pencil cases.", lifeVi: "Chúng sẽ thành hộp bút." },
    { word: "old oil", vi: "dầu cũ", image: img("oil"), bin: "danger", life: "It won’t go into the river.", lifeVi: "Nó sẽ không chảy xuống sông." },
    { word: "a bottle", vi: "cái chai", image: img("bottle"), bin: "plastic", life: "It will become a bird feeder.", lifeVi: "Nó sẽ thành máng ăn cho chim." },
    { word: "cardboard", vi: "bìa các-tông", image: img("cardboard"), bin: "paper", life: "It will become new boxes.", lifeVi: "Nó sẽ thành hộp mới." },
  ];

  /* ---------- questions: 9 or 10 per lesson plus a mixed set ---------- */
  const Q = [];
  const mc = (id, lesson, prompt, answer, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept, extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: accept || [answer], ...extra });
  const scr = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* 1 · story */
  mc("l1-01", "1", "What is the club doing next Saturday?", "cleaning up the beach", ["cleaning up the beach", "going to the zoo", "having a party"], { image: img("story-1") });
  mc("l1-02", "1", "What will Kate bring?", "gloves and garbage bags", ["gloves and garbage bags", "sandwiches", "a camera"], { image: img("story-1"), hint: "Kate says: I’ll bring some …" });
  tf("l1-03", "1", "There is a lot of garbage on the beach.", true, { image: img("story-2") });
  mc("l1-04", "1", "Ed says: “Let’s sort it. Plastic in this bag, ___ in that bag.”", "metal", ["metal", "sand", "birds"], { image: img("story-2") });
  mc("l1-05", "1", "What is the bird caught in?", "a plastic bag", ["a plastic bag", "a tree", "a box"], { image: img("story-3") });
  tf("l1-06", "1", "Fin pulls the bird out of the bag.", false, { image: img("story-4"), hint: "Fin says: Don’t pull it. I’ll cut the plastic." });
  mc("l1-07", "1", "Fin says: “Be careful! ___ pull it.”", "Don’t", ["Don’t", "Not", "No"], { image: img("story-4") });
  tf("l1-08", "1", "At the end, the bird flies away.", true, { image: img("story-5") });
  mc("l1-09", "1", "Where are they taking everything?", "to the recycling center", ["to the recycling center", "to the sea", "to school"], { image: img("story-6") });
  scr("l1-10", "1", "Plastic bags are dangerous for birds.", { image: img("story-5") });

  /* 2 · words and re- */
  mc("l2-01", "2", "These cans are made of ___.", "metal", ["metal", "paper", "oil"], { image: img("metal") });
  mc("l2-02", "2", "Newspapers are made of ___.", "paper", ["paper", "metal", "glass"], { image: img("paper") });
  mc("l2-03", "2", "We take old things to the ___.", "recycling center", ["recycling center", "dentist", "station"], { image: img("recycling-center") });
  mc("l2-04", "2", "My flashlight needs a new ___.", "battery", ["battery", "bottle", "paper"], { image: img("battery") });
  tf("l2-05", "2", "Chemicals are good for animals and plants.", false, { image: img("chemicals"), hint: "Chemicals can hurt them." });
  tf("l2-06", "2", "We can put batteries in the garbage.", false, { image: img("battery"), hint: "Take them to the recycling center." });
  mc("l2-07", "2", "reuse means ___.", "use again", ["use again", "never use", "use first"], { image: img("reuse"), hint: "re- means again." });
  mc("l2-08", "2", "My bottle is empty. I need to ___ it.", "refill", ["refill", "rewrite", "repaint"], { image: img("refill") });
  blank("l2-09", "2", "Don’t throw away your plastic ___. Use it again.", "bag", ["bag"], { image: img("plastic-bag") });
  blank("l2-10", "2", "Never pour ___ into the sink.", "oil", ["oil"], { image: img("oil") });

  /* 3 · will and won’t */
  mc("l3-01", "3", "In the future, people ___ drive electric cars.", "will", ["will", "are", "do"], { image: img("electric-car") });
  mc("l3-02", "3", "People will ___ food in the city.", "grow", ["grow", "grows", "growing"], { image: img("city-farm"), hint: "After will, the verb stays the same." });
  mc("l3-03", "3", "We ___ use plastic bags. They hurt the sea.", "won’t", ["won’t", "aren’t", "doesn’t"], { image: img("plastic-shopping"), hint: "will not = won’t" });
  mc("l3-04", "3", "Will people live in space? Yes, they ___.", "will", ["will", "do", "are"], { image: img("space-home") });
  mc("l3-05", "3", "Will the oceans be dirty? No, they ___.", "won’t", ["won’t", "don’t", "aren’t"], { image: img("clean-ocean") });
  tf("l3-06", "3", "won’t means will not.", true, { image: img("plastic-shopping") });
  mc("l3-07", "3", "___ families have robot helpers?", "Will", ["Will", "Are", "Does"], { image: img("robot-helper") });
  blank("l3-08", "3", "Every house ___ use solar power. (It is going to happen.)", "will", ["will"], { image: img("solar-power") });
  scr("l3-09", "3", "I think we will recycle everything.", { image: img("recycle-everything") });
  scr("l3-10", "3", "Will people drive electric cars?", { image: img("electric-car") });

  /* 4 · present progressive for plans */
  mc("l4-01", "4", "I ___ visiting the recycling center on Monday.", "am", ["am", "is", "are"], { image: img("visit-center") });
  mc("l4-02", "4", "Kate ___ playing in a concert on Friday.", "is", ["is", "am", "are"], { image: img("concert") });
  mc("l4-03", "4", "We’re ___ a yard sale on Tuesday.", "having", ["having", "have", "had"], { image: img("yard-sale") });
  mc("l4-04", "4", "What is Ed doing on Wednesday?", "He’s going to the dentist.", ["He’s going to the dentist.", "He’s going swimming.", "He’s playing in a concert."], { image: img("dentist") });
  mc("l4-05", "4", "What ___ you doing on Saturday?", "are", ["are", "do", "is"], { image: img("swimming") });
  tf("l4-06", "4", "Libby is making a bird feeder on Thursday.", true, { image: img("bird-feeder-make") });
  tf("l4-07", "4", "Fin is meeting his grandma at the school on Sunday.", false, { image: img("station-grandma"), hint: "He’s meeting her at the station." });
  mc("l4-08", "4", "Is Ed going swimming on Wednesday? No, he ___.", "isn’t", ["isn’t", "doesn’t", "won’t"], { image: img("dentist") });
  blank("l4-09", "4", "I’m ___ going to school on Saturday. (I’m staying home.)", "not", ["not"], { image: img("weekend") });
  scr("l4-10", "4", "We’re going swimming on Saturday.", { image: img("swimming") });

  /* 5 · reading */
  mc("l5-01", "5", "Factories make plastic bottles into ___.", "thread", ["thread", "glass", "oil"], { image: img("fleece-jacket"), passage: "Factories cut up old plastic bottles and make them into thread." });
  mc("l5-02", "5", "What are fleece jackets made from?", "plastic bottles", ["plastic bottles", "old tires", "glass jars"], { image: img("fleece-jacket") });
  tf("l5-03", "5", "Old tires are very strong.", true, { image: img("old-tires") });
  mc("l5-04", "5", "In many parks, old tires are made into ___.", "swings", ["swings", "lamps", "bags"], { image: img("tire-swing") });
  mc("l5-05", "5", "You can make a pretty lamp from a ___.", "glass jar", ["glass jar", "juice carton", "plastic bag"], { image: img("jar-lamp") });
  mc("l5-06", "5", "Juice cartons can become ___.", "pencil cases", ["pencil cases", "swings", "jackets"], { image: img("juice-cartons") });
  tf("l5-07", "5", "Old jeans make weak bags.", false, { image: img("jeans-bag"), hint: "Old jeans make strong bags." });
  mc("l5-08", "5", "This lamp is made ___ a glass jar.", "from", ["from", "into", "at"], { image: img("jar-lamp"), hint: "made from + the old thing" });
  blank("l5-09", "5", "Old tires can be made ___ swings.", "into", ["into"], { image: img("tire-swing"), hint: "made into + the new thing" });

  /* 6 · listening and speaking */
  mc("l6-01", "6", "Kate’s flower pot is made from an old ___.", "boot", ["boot", "bottle", "box"], { image: img("boot-pot") });
  mc("l6-02", "6", "What did the class do first?", "They collected old things.", ["They collected old things.", "They sold things.", "They washed everything."], { image: img("fair-collect") });
  mc("l6-03", "6", "What did they do after they collected old things?", "They washed everything.", ["They washed everything.", "They gave the money away.", "They went home."], { image: img("fair-wash") });
  tf("l6-04", "6", "Ed’s box robot was very popular.", true, { image: img("box-robot") });
  mc("l6-05", "6", "Who did they give the money to?", "the animal shelter", ["the animal shelter", "the school", "Grandpa"], { image: img("fair-give") });
  mc("l6-06", "6", "Do you recycle paper? Yes, I ___.", "do", ["do", "recycle", "am"], { image: img("paper") });
  mc("l6-07", "6", "What do you do ___ old clothes?", "with", ["with", "at", "for"], { image: img("tshirt-bag") });
  mc("l6-08", "6", "A ___ is made from an old sock.", "sock puppet", ["sock puppet", "bird feeder", "pencil holder"], { image: img("sock-puppet") });
  blank("l6-09", "6", "___, we gave the money to the animal shelter. (the last thing)", "Finally", ["Finally"], { image: img("fair-give") });

  /* 7 · suggestions and captions */
  mc("l7-01", "7", "Why don’t you ___ seeds in an egg box?", "plant", ["plant", "to plant", "planting"], { image: img("egg-box-seeds") });
  mc("l7-02", "7", "You could ___ a kite from a plastic bag.", "make", ["make", "makes", "making"], { image: img("bag-kite"), hint: "After could, the verb stays the same." });
  mc("l7-03", "7", "Don’t throw away your bottle. Turn it ___ a vase!", "into", ["into", "from", "of"], { image: img("bottle-vase") });
  mc("l7-04", "7", "A short line under a picture on a poster is a ___.", "caption", ["caption", "sculpture", "battery"], { image: img("poster") });
  tf("l7-05", "7", "“Why don’t you make a toy car from a box?” is a suggestion.", true, { image: img("box-car") });
  mc("l7-06", "7", "I have some old toys. You could ___ them away.", "give", ["give", "gives", "giving"], { image: img("give-toys") });
  blank("l7-07", "7", "___ throw away your egg box. Plant seeds in it!", "Don’t", ["Don’t", "Dont", "Do not"], { image: img("egg-box-seeds") });
  scr("l7-08", "7", "Why don’t you make a kite?", { image: img("bag-kite") });
  scr("l7-09", "7", "You could turn it into a vase.", { image: img("bottle-vase") });

  /* 8 · song, culture and review */
  mc("l8-01", "8", "A person who makes art is an ___.", "artist", ["artist", "dentist", "audience"], { image: img("artist") });
  mc("l8-02", "8", "This fish ___ is made from bottle tops.", "sculpture", ["sculpture", "battery", "caption"], { image: img("sculpture") });
  mc("l8-03", "8", "First, collect clean garbage. Then ___ the shapes from cardboard.", "cut out", ["cut out", "stick on", "throw away"], { image: img("cut-out") });
  mc("l8-04", "8", "___ on the eyes with glue.", "Stick", ["Stick", "Cut", "Pour"], { image: img("stick-on") });
  tf("l8-05", "8", "A trash animal is made from garbage.", true, { image: img("trash-animal") });
  mc("l8-06", "8", "We’re ___ a trash animal on Friday.", "making", ["making", "make", "made"], { image: img("trash-animal") });
  mc("l8-07", "8", "I think we ___ recycle everything one day.", "will", ["will", "are", "do"], { image: img("recycle-everything") });
  blank("l8-08", "8", "re- means ___. (reuse = use ___)", "again", ["again"], { image: img("reuse") });
  scr("l8-09", "8", "The sculpture is made from bottle tops.", { image: img("sculpture") });

  /* mixed */
  mc("mx-01", "mix", "Put the newspaper in the ___ bin.", "paper", ["paper", "metal", "glass"], { image: img("paper") });
  mc("mx-02", "mix", "Will we use plastic bags in the future? No, we ___.", "won’t", ["won’t", "don’t", "aren’t"], { image: img("plastic-bag") });
  mc("mx-03", "mix", "We’re ___ the recycling center on Monday.", "visiting", ["visiting", "visit", "visits"], { image: img("visit-center") });
  tf("mx-04", "mix", "Old tires can be made into swings.", true, { image: img("tire-swing") });
  mc("mx-05", "mix", "Why don’t you ___ your water bottle?", "refill", ["refill", "refills", "refilling"], { image: img("refill") });
  blank("mx-06", "mix", "Fleece jackets are made ___ plastic bottles.", "from", ["from"], { image: img("fleece-jacket") });

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve things on the sorting line: each sorted one shows one of these words on its bin */
  const collectIds = [["2", 0], ["2", 1], ["2", 3], ["2", 4], ["2", 6], ["3", 0], ["4", 1], ["5", 3], ["5", 5], ["6", 1], ["7", 2], ["8", 3]];

  window.PEA_UNIT = {
    meta: { id: "ff5-unit5-second-chance-depot", title: "Second Chance Depot", titleWords: ["Second", "Chance", "Depot"], course: "Family and Friends 5 · Unit 5", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "the town recycling depot where old things get a second chance: galvanised steel, coloured sorting bins, stencilled signs and a conveyor belt, after the club's beach clean-up",
      navigation: "colour-coded recycling bins standing side by side, one per lesson; sorted scraps pile up inside each bin as its words get sounded, and the chosen bin tips its lid back; loading docks follow for the sorting belt, the bale store and the remake yard",
      signature: "words on stamped cardboard tags that get a SORTED stamp; a re- machine that turns a verb into its re- word; a fridge calendar for plans; old-to-new makeover cards for the reading; the big review runs twelve things along a conveyor belt into their bins",
      fonts: ["Oswald", "Be Vietnam Pro", "Shantell Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["stencilled signs", "corrugated cardboard", "galvanised steel and rivets", "recycling arrows", "conveyor belt"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A bright town recycling depot in the morning: a conveyor belt, rows of colored bins and the DSD Club in work gloves sorting bottles, cans and paper",
      line: "Give old things a second chance: sort, reuse and recycle in eight bays.", lineVi: "Cho đồ cũ một cơ hội thứ hai: phân loại, dùng lại và tái chế qua tám khu.", start: "Open the depot", focus: "50% 55%" },
    guide: { name: "Kate", image: img("kate"), alt: "Kate in work gloves holding a plastic bottle and smiling",
      hello: "Hi, I’m Kate! Twelve things are on the belt. Answer a question and I’ll sort one into its bin!", helloVi: "Chào, mình là Kate! Có mười hai món đồ trên băng chuyền. Trả lời một câu hỏi và mình sẽ bỏ một món vào đúng thùng!" },
    lessons,
    bins, sort,
    final: {
      intro: "Twelve old things are riding the sorting line. Answer a question to sort each one into its bin and give it a second chance.",
      introVi: "Mười hai món đồ cũ đang chạy trên băng chuyền phân loại. Trả lời đúng để bỏ từng món vào đúng thùng và cho nó một cơ hội thứ hai.",
      summary: [
        { lesson: "A bird in trouble", lessonVi: "Chú chim gặp nạn", cue: "What are you doing next Saturday?", cueVi: "Thứ Bảy tới bạn làm gì?", reply: "We’re cleaning up the beach.", replyVi: "Chúng mình dọn sạch bãi biển.", key: "Be careful! Don’t + verb", keyVi: "Cẩn thận! Don’t + động từ (đừng …)" },
        { lesson: "What goes where?", lessonVi: "Rác nào bỏ đâu?", cue: "What is this can made of?", cueVi: "Cái lon này làm bằng gì?", reply: "It’s made of metal.", replyVi: "Nó làm bằng kim loại.", key: "re- + verb = again", keyVi: "re- + động từ = làm lại" },
        { lesson: "In the future", lessonVi: "Trong tương lai", cue: "Will people live in space?", cueVi: "Con người sẽ sống trong vũ trụ chứ?", reply: "Yes, they will. / No, they won’t.", replyVi: "Có. / Không.", key: "will / won’t + verb", keyVi: "will / won’t + động từ" },
        { lesson: "Our busy week", lessonVi: "Tuần bận rộn", cue: "What are you doing on Saturday?", cueVi: "Thứ Bảy bạn định làm gì?", reply: "I’m going swimming.", replyVi: "Mình đi bơi.", key: "be + verb-ing + on + day", keyVi: "be + động từ -ing + on + ngày" },
        { lesson: "As good as new", lessonVi: "Tốt như mới", cue: "What can old tires be made into?", cueVi: "Lốp xe cũ có thể làm thành gì?", reply: "They can be made into swings.", replyVi: "Có thể làm thành xích đu.", key: "made into (new) · made from (old)", keyVi: "made into (đồ mới) · made from (đồ cũ)" },
        { lesson: "The Reuse Fair", lessonVi: "Hội chợ Tái sử dụng", cue: "Do you recycle paper?", cueVi: "Bạn có tái chế giấy không?", reply: "Yes, I do. / No, I don’t.", replyVi: "Có. / Không.", key: "First, Then, Next, Finally", keyVi: "Đầu tiên, Rồi, Tiếp theo, Cuối cùng" },
        { lesson: "Give your garbage a new home", lessonVi: "Cho rác một ngôi nhà mới", cue: "I have an old bottle.", cueVi: "Mình có một cái chai cũ.", reply: "Why don’t you turn it into a vase?", replyVi: "Sao bạn không biến nó thành bình hoa?", key: "Why don’t you …? · You could …", keyVi: "Why don’t you …? · You could … (gợi ý)" },
        { lesson: "Reuse and recycle", lessonVi: "Dùng lại và tái chế", cue: "What is the sculpture made from?", cueVi: "Tác phẩm điêu khắc làm từ gì?", reply: "It’s made from bottle tops.", replyVi: "Nó làm từ nắp chai.", key: "First, cut out … Then stick on …", keyVi: "Đầu tiên cắt … Rồi dán …" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "belt",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} things sorted", boardVi: "Đã phân loại {n}/{total} món",
      got: "Sorted! {word} gets a second chance!", gotVi: "Đã phân loại! {vi} có cơ hội thứ hai!",
      all: "The belt is empty! Everything has a second chance.", allVi: "Băng chuyền trống rồi! Món nào cũng có cơ hội thứ hai.",
      some: "Keep going: there are more things on the belt.", someVi: "Tiếp tục nào: trên băng chuyền vẫn còn đồ.",
      again: "Run the belt again", againVi: "Chạy lại băng chuyền",
      how: "Answer the question. A right answer sorts the next thing into its bin.",
      finish: "Sorted, reused, recycled!", cheerAll: "Super sorter!", cheerSome: "Good sorting!",
    },
    questions: Q,
  };
})();
