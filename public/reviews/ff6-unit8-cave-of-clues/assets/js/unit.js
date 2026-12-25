/* Cave of Clues, Family and Friends 6 Unit 8 “It’s a mystery!” (Student Book pages 78–85).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/torchlight.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Words and grammar follow the book and the Unit 8 reminder sheets (Dặn dò, Lessons 3–7). The story lines are retold in
   short words; the interview, the tour advert, the Stonehenge leaflet and the song were written for this review. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#211a14", accent1: "#ffc94a", accent2: "#1f7a6d", accent3: "#f08a5d", accent4: "#3b5ba5", paper: "#f3ead8", ink: "#1b1612" };

  const story = {
    title: "The cave in the storm", titleVi: "Hang động trong cơn bão", right: ["Tom", "Dad"],
    panels: [
      { image: img("story-1"), alt: "The four friends and Dad shelter from heavy rain just inside a dark cave; Libby hugs her arms", lines: [
        ["Libby", "It isn’t very comfortable in here. And it’s so dark. I don’t like it.", "Trong này chẳng dễ chịu chút nào. Lại tối nữa. Mình không thích."],
        ["Tom", "Let’s stay near the entrance. There’s more light there.", "Mình ở gần lối vào nhé. Ở đó sáng hơn."]] },
      { image: img("story-2"), alt: "Kate and Ed laugh as they remember a trip; a small thought cloud shows a map left on a car seat", lines: [
        ["Kate", "Do you remember the cave in Mexico, Ed?", "Anh Ed có nhớ cái hang ở Mexico không?"],
        ["Ed", "Yes! We had to leave when Dad realized he’d left the map in the car.", "Nhớ chứ! Cả nhà phải về khi bố nhận ra bố đã để quên bản đồ trên xe."]] },
      { image: img("story-3"), alt: "Tom unfolds a map; rain pours past the cave entrance behind Libby", lines: [
        ["Tom", "Well, we’ve got a map now. Let’s find this cave on it.", "Hôm nay có bản đồ rồi. Mình tìm cái hang này trên bản đồ nhé."],
        ["Libby", "It’s raining really hard now.", "Giờ mưa to lắm rồi."]] },
      { image: img("story-4"), alt: "Water pours through the back wall of the cave and stones fall; Dad holds his arms out to keep the children back", lines: [
        ["Kate", "Look! Water is coming through the back of the cave!", "Nhìn kìa! Nước chảy vào từ phía sau hang!"],
        ["Tom", "Look out! The cave wall is coming down!", "Coi chừng! Vách hang đang sập xuống!"],
        ["Dad", "Everyone, stand back!", "Mọi người lùi lại!"]] },
      { image: img("story-5"), alt: "Through a new hole in the rock, Ed’s torch shines on an old wooden chest in a hidden cave", lines: [
        ["Ed", "Hey! There’s another cave behind the wall.", "Ê! Có một cái hang khác sau vách đá."],
        ["Tom", "And there’s something in it. It looks like a treasure chest!", "Trong đó có gì kìa. Trông như một cái rương báu vật!"]] },
      { image: img("story-6"), alt: "The friends kneel around the dusty chest with carved symbols on its lid; everyone looks amazed", lines: [
        ["Ed", "Wow! It looks ancient!", "Ồ! Trông nó cổ xưa quá!"],
        ["Libby", "Where did it come from?", "Nó từ đâu ra vậy?"],
        ["Kate", "It’s very mysterious!", "Thật là bí ẩn!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 78) ---------- */
    {
      id: "1", title: "The cave in the storm", titleVi: "Hang động trong cơn bão", sub: "What do the children find in the cave?", subVi: "Các bạn tìm thấy gì trong hang?",
      stop: img("story-5"), page: 78,
      words: [
        w("near the entrance", "gần lối vào", "story-1", "Let’s stay near the entrance. There’s more light there.", "Mình ở gần lối vào nhé. Ở đó sáng hơn.", { scene: true }),
        w("left the map", "để quên bản đồ", "story-2", "Dad realized he’d left the map in the car.", "Bố nhận ra bố đã để quên bản đồ trên xe.", { scene: true }),
        w("raining really hard", "mưa rất to", "story-3", "It’s raining really hard now.", "Giờ mưa to lắm rồi.", { scene: true }),
        w("Look out!", "Coi chừng!", "story-4", "Look out! The cave wall is coming down!", "Coi chừng! Vách hang đang sập xuống!", { scene: true }),
        w("a treasure chest", "rương báu vật", "story-5", "It looks like a treasure chest!", "Trông như một cái rương báu vật!", { scene: true }),
        w("Where did it come from?", "Nó từ đâu ra?", "story-6", "It looks ancient! Where did it come from?", "Trông nó cổ xưa quá! Nó từ đâu ra vậy?", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Let’s · Mình cùng", title: "Make a plan", titleVi: "Rủ nhau làm gì", formula: "Let’s + verb + place",
          arrows: [["We stay near the entrance.", "Let’s stay near the entrance.", "Rủ cả nhóm → Let’s + động từ.", "To ask everyone to do it: Let’s + verb.", "change"],
            ["Let’s to find the cave.", "Let’s find the cave.", "Sau Let’s không có to.", "After Let’s, no to.", "fix"]],
          en: "Use Let’s + verb to make a plan for the group.", vi: "Dùng Let’s + động từ để rủ cả nhóm.", image: img("story-1"),
          examples: [["Let’s stay near the entrance.", "Mình ở gần lối vào nhé."], ["Let’s find this cave on the map.", "Mình tìm cái hang này trên bản đồ nhé."]] },
        { step: "Step 2 · Danger · Nguy hiểm", title: "Shout a warning", titleVi: "Hô lên cảnh báo", formula: "Look out! + The wall + is coming down!",
          arrows: [["The wall is falling.", "Look out! The wall is coming down!", "Có nguy hiểm → hô Look out! trước.", "Danger: shout Look out! first.", "change"],
            ["Everyone back!", "Everyone, stand back!", "Bảo mọi người lùi lại: stand back.", "To move people away: stand back.", "change"]],
          en: "Shout Look out! when something is dangerous.", vi: "Hô Look out! khi có nguy hiểm.", image: img("story-4"),
          examples: [["Look out! The cave wall is coming down!", "Coi chừng! Vách hang đang sập xuống!"], ["Everyone, stand back!", "Mọi người lùi lại!"]] },
        { step: "Step 3 · Looks like · Trông như", title: "Guess what you see", titleVi: "Đoán thứ mình thấy", formula: "It looks like + a + noun · It looks + adjective",
          arrows: [["It looks a treasure chest.", "It looks like a treasure chest.", "Trước danh từ → looks like.", "Before a noun, say looks like.", "fix"],
            ["It looks like ancient.", "It looks ancient.", "Trước tính từ → chỉ looks.", "Before an adjective, just looks.", "fix"]],
          en: "Say looks like before a noun, and looks before an adjective.", vi: "looks like + danh từ; looks + tính từ.", image: img("story-5"),
          examples: [["It looks like a treasure chest!", "Trông như một cái rương báu vật!"], ["Wow! It looks ancient!", "Ồ! Trông nó cổ xưa quá!"]] },
        { step: "Step 4 · First · Trước đó", title: "The thing that happened earlier", titleVi: "Việc xảy ra trước", formula: "Dad realized + he’d (he had) + left + the map",
          arrows: [["he left the map", "he’d left the map", "Việc xảy ra trước → had (’d) + V3.", "The earlier thing: had (’d) + past participle.", "change"],
            ["he’d", "he had", "he’d là cách viết ngắn của he had.", "he’d is short for he had.", "change"]],
          en: "He’d left = he had left. It happened before Dad realized.", vi: "He’d left = he had left: việc quên bản đồ xảy ra trước.", images: [img("left"), img("story-2")],
          examples: [["We had to leave when Dad realized he’d left the map in the car.", "Cả nhà phải về khi bố nhận ra bố đã để quên bản đồ trên xe."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "A plan", build: [["[key:Let’s]", "mình cùng"], ["[be:stay]", "ở lại"], ["[plain:near the entrance].", "gần lối vào"]], vi: "Mình ở gần lối vào nhé." },
        { step: 1, image: img("story-3"), top: "Another plan", line: "[key:Let’s] [be:find] [plain:this cave on the map].", vi: "Mình tìm cái hang này trên bản đồ nhé." },
        { step: 1, bad: "Let’s to find the cave.", line: "[key:Let’s] [be:find] [plain:the cave].", vi: "Sau Let’s không có to." },
        { step: 2, image: img("story-4"), top: "Danger!", build: [["[key:Look out!]", "coi chừng"], ["[who:The wall]", "vách hang"], ["[be:is coming down]!", "đang sập xuống"]], vi: "Coi chừng! Vách hang đang sập xuống!" },
        { step: 2, image: img("story-4"), top: "Move away", line: "[who:Everyone], [key:stand back]!", vi: "Mọi người lùi lại!" },
        { step: 3, image: img("story-5"), top: "A guess", build: [["[who:It]", "nó"], ["[be:looks like]", "trông giống"], ["[key:a treasure chest]!", "rương báu vật"]], vi: "Trông như một cái rương báu vật!" },
        { step: 3, image: img("story-6"), top: "No like", line: "[who:It] [be:looks] [key:ancient]!", vi: "Trông nó cổ xưa quá! (tính từ: không có like)" },
        { step: 4, image: img("story-2"), top: "Earlier", pair: ["he’d left", "he had left"], vi: "he’d = he had", say: "he’d left. he had left." },
        { step: 4, images: [img("left"), img("story-2")], top: "Which was first?", build: [["[who:Dad] [plain:realized]", "bố nhận ra"], ["[who:he] [be:had]", "bố đã"], ["[key:left] [plain:the map].", "để quên bản đồ"]], vi: "Bố nhận ra bố đã để quên bản đồ." },
        { step: 3, image: img("story-5"), ask: { q: "[ask:What] [be:does] [who:it] [key:look like]?", a: "[who:It] [be:looks like] [key:a treasure chest]." }, vi: "Nó trông giống cái gì?", aVi: "Nó trông như một cái rương báu vật." },
        { step: 1, image: img("story-1"), ask: { q: "[ask:Where] [be:does] [who:Tom] [key:want to stay]?", a: "[key:Near the entrance]. [who:Let’s] [be:stay] [plain:there]!" }, vi: "Tom muốn ở đâu?", aVi: "Gần lối vào. Mình ở đó nhé!" },
      ] },
      story,
      oops: { wrong: "It looks like ancient!", right: "It looks ancient!", tip: "looks + adjective, looks like + a noun.", tipVi: "looks + tính từ; looks like + danh từ." },
    },

    /* ---------- Lesson 2 · Words and word study (page 79) ---------- */
    {
      id: "2", title: "Mystery words", titleVi: "Từ vựng về điều bí ẩn", sub: "Eight words for a mystery, and verbs that become adjectives with -able", subVi: "Tám từ về điều bí ẩn, và động từ thêm -able thành tính từ",
      stop: img("artifact"), page: 79, cols: 4,
      words: [
        w("ancient", "cổ xưa", "ancient", "Ancient history is about things that happened very long ago.", "Lịch sử cổ đại kể về những chuyện xảy ra từ rất lâu."),
        w("artifact", "cổ vật", "artifact", "They found an interesting artifact in the cave.", "Họ tìm thấy một cổ vật thú vị trong hang."),
        w("evidence", "bằng chứng", "evidence", "There is evidence that people lived here long ago.", "Có bằng chứng cho thấy con người đã sống ở đây từ lâu."),
        w("fascinating", "hấp dẫn, rất thú vị", "fascinating", "I think it’s fascinating to learn how people lived long ago.", "Mình thấy tìm hiểu cách người xưa sống thật thú vị."),
        w("investigation", "cuộc điều tra", "investigation", "The police are doing an investigation into the robbery.", "Cảnh sát đang điều tra vụ trộm."),
        w("mysterious", "bí ẩn", "mysterious", "The story is very mysterious. No one can explain it.", "Câu chuyện rất bí ẩn. Không ai giải thích được."),
        w("site", "địa điểm, khu di tích", "site", "This is the site where the old stadium was.", "Đây là nơi sân vận động cũ từng đứng."),
        w("strange", "lạ lùng", "strange", "It is a very strange cave painting. There’s nothing else like it.", "Đó là một bức vẽ trong hang rất lạ. Không có bức nào giống nó."),
      ],
      grammar: { title: "Working with words", titleVi: "Học cách tạo từ", steps: [
        { step: "Step 1 · Describe · Miêu tả", title: "Mystery words in a sentence", titleVi: "Từ bí ẩn trong câu", formula: "a / an + adjective + noun · It + is + adjective",
          arrows: [["site", "an ancient site", "Tính từ đứng trước danh từ; ancient bắt đầu bằng a → an.", "The adjective goes before the noun; ancient starts with a, so an.", "change"],
            ["The story is mystery.", "The story is mysterious.", "Sau is cần tính từ: mysterious.", "After is, use the adjective: mysterious.", "fix"]],
          en: "Put the adjective before a noun, or after is.", vi: "Tính từ đứng trước danh từ hoặc sau is.", images: [img("ancient"), img("strange")],
          examples: [["It is a very strange cave painting.", "Đó là một bức vẽ trong hang rất lạ."], ["The story is very mysterious.", "Câu chuyện rất bí ẩn."]] },
        { step: "Step 2 · -able", title: "verb + -able → adjective", titleVi: "động từ + -able → tính từ", formula: "verb + able → adjective",
          arrows: [["comfort", "comfortable", "comfort + able → dễ chịu, thoải mái.", "comfort + able", "change"],
            ["accept", "acceptable", "accept + able → chấp nhận được.", "accept + able", "change"],
            ["reason", "reasonable", "reason + able → hợp lý.", "reason + able", "change"]],
          en: "Add -able to some verbs to make adjectives.", vi: "Thêm -able vào một số động từ để tạo tính từ.", image: img("comfortable"),
          examples: [["This chair’s very comfortable. I’d like to stay here all day.", "Cái ghế này rất êm. Mình muốn ngồi đây cả ngày."], ["We think the price for the car is acceptable.", "Chúng tôi thấy giá chiếc xe chấp nhận được."]] },
        { step: "Step 3 · Drop the -e · Bỏ -e", title: "A verb that ends in -e", titleVi: "Động từ tận cùng là -e", formula: "verb − e + able",
          arrows: [["use", "usable", "Bỏ -e rồi thêm -able.", "Drop the e, then add able.", "change"],
            ["believe", "believable", "believ(e) + able → tin được.", "believ(e) + able", "change"],
            ["adviseable", "advisable", "Đừng giữ lại chữ e.", "Don’t keep the e.", "fix"]],
          en: "When a verb ends in -e, take away the -e and add -able.", vi: "Động từ tận cùng là -e: bỏ -e rồi thêm -able.", images: [img("believable"), img("usable")],
          examples: [["Ted’s story was very believable.", "Câu chuyện của Ted rất đáng tin."], ["This old computer is still usable.", "Cái máy tính cũ này vẫn dùng được."]] },
      ], slides: [
        { step: 1, image: img("ancient"), top: "Very old", build: [["[plain:an]", "một"], ["[key:ancient]", "cổ xưa"], ["[plain:site]", "khu di tích"]], vi: "một khu di tích cổ" },
        { step: 1, image: img("strange"), line: "[who:It] [be:is] [plain:a very] [key:strange] [plain:cave painting].", vi: "Đó là một bức vẽ trong hang rất lạ." },
        { step: 1, image: img("mysterious"), bad: "The story is mystery.", line: "[who:The story] [be:is] [key:mysterious].", vi: "Sau is cần tính từ." },
        { step: 2, pair: ["comfort", "comfortable"], mark: "→", vi: "comfort + able = thoải mái, dễ chịu", say: "comfort. comfortable." },
        { step: 2, image: img("comfortable"), build: [["[who:This chair]", "cái ghế này"], ["[be:is]", "thì"], ["[plain:very]", "rất"], ["[key:comfort|plain:able].", "êm, dễ chịu"]], vi: "Cái ghế này rất êm." },
        { step: 2, top: "Three -able words", line: "[key:accept|plain:able] · [key:reason|plain:able] · [key:comfort|plain:able]", vi: "chấp nhận được · hợp lý · thoải mái" },
        { step: 3, pair: ["use", "usable"], mark: "→", vi: "bỏ -e rồi thêm -able", say: "use. usable." },
        { step: 3, image: img("believable"), build: [["[who:Ted’s story]", "câu chuyện của Ted"], ["[be:was]", "thì"], ["[key:believ|plain:able].", "đáng tin"]], vi: "Câu chuyện của Ted rất đáng tin." },
        { step: 3, bad: "It is adviseable to stay inside.", line: "[who:It] [be:is] [key:advis|plain:able] [plain:to stay inside].", vi: "advise → advisable (bỏ e)." },
        { step: 2, image: img("comfortable"), ask: { q: "[who:This chair] [be:is] [plain:very] [key:comfort / comfortable]?", a: "[who:This chair] [be:is] [plain:very] [key:comfortable]." }, vi: "Chọn từ đúng.", aVi: "Cái ghế này rất êm." },
        { step: 3, image: img("usable"), ask: { q: "[key:use] [plain:+ able] = ?", a: "[key:usable]" }, vi: "use + able thành từ gì?", aVi: "usable: dùng được" },
      ] },
      oops: { wrong: "The price is reasonabl.", right: "The price is reasonable.", tip: "reason + able: keep every letter of reason.", tipVi: "reason + able: giữ nguyên reason rồi thêm able." },
    },

    /* ---------- Lesson 3 · Grammar 1 (page 80) ---------- */
    {
      id: "3", title: "Which happened first?", titleVi: "Việc nào xảy ra trước?", sub: "The past perfect: had + past participle", subVi: "Thì quá khứ hoàn thành: had + phân từ quá khứ",
      stop: img("found"), page: 80, cols: 4,
      words: [
        w("found", "đã tìm thấy (find → found)", "found", "They had found the chest before the rain stopped.", "Các bạn đã tìm thấy cái rương trước khi tạnh mưa.", { say: "find, found" }),
        w("left", "đã để lại, đã rời đi (leave → left)", "left", "When we got to the station, the train had left.", "Khi chúng mình đến ga, tàu đã chạy mất rồi.", { say: "leave, left" }),
        w("taken", "đã lấy (take → taken)", "taken", "They discovered that somebody had taken the lifeboat.", "Họ phát hiện có người đã lấy chiếc xuồng cứu sinh.", { say: "take, taken" }),
        w("eaten", "đã ăn (eat → eaten)", "eaten", "The cat had eaten half of the cake!", "Con mèo đã ăn mất nửa cái bánh!", { say: "eat, eaten" }),
        w("drunk", "đã uống (drink → drunk)", "drunk", "When she arrived, the children had drunk half of the juice.", "Khi cô ấy đến, bọn trẻ đã uống hết nửa chỗ nước ép.", { say: "drink, drunk" }),
        w("finished", "đã làm xong (finish → finished)", "finished", "I went out after I had finished my homework.", "Mình ra ngoài sau khi đã làm xong bài tập.", { say: "finish, finished" }),
        w("gone", "đã đi (go → gone)", "gone", "When we arrived at the party, our friends had gone home.", "Khi chúng mình đến bữa tiệc, các bạn đã về nhà rồi.", { say: "go, gone" }),
        w("started", "đã bắt đầu (start → started)", "started", "The movie had already started when we arrived.", "Bộ phim đã bắt đầu khi chúng mình đến.", { say: "start, started" }),
      ],
      grammar: { title: "The past perfect", titleVi: "Thì quá khứ hoàn thành", steps: [
        { step: "Step 1 · had + V3", title: "How to make it", titleVi: "Cách tạo", formula: "subject + had + past participle",
          arrows: [["find", "had found", "had + phân từ quá khứ (V3).", "had + the past participle.", "change"],
            ["take", "had taken", "take → taken (động từ bất quy tắc).", "take is irregular: taken.", "change"],
            ["finish", "had finished", "Động từ có quy tắc: thêm -ed.", "A regular verb adds -ed.", "change"]],
          en: "Make the past perfect with had and the past participle.", vi: "Quá khứ hoàn thành = had + phân từ quá khứ (V3).", images: [img("found"), img("taken")],
          examples: [["They had found the chest.", "Họ đã tìm thấy cái rương."], ["Somebody had taken the lifeboat.", "Có người đã lấy chiếc xuồng cứu sinh."]] },
        { step: "Step 2 · Two times · Hai việc", title: "The earlier thing and the later thing", titleVi: "Việc trước và việc sau", formula: "When + later thing (simple past) + , + earlier thing (had + past participle)",
          arrows: [["The train left. We got to the station.", "When we got to the station, the train had left.", "Việc xảy ra trước dùng had + V3.", "The earlier thing takes had + past participle.", "change"],
            ["When she arrived, the children drank the juice.", "When she arrived, the children had drunk the juice.", "Uống trước khi cô ấy đến → had drunk.", "They drank it before she came: had drunk.", "fix"]],
          en: "The earlier thing: had + past participle. The later thing: simple past.", vi: "Việc trước: had + V3. Việc sau: quá khứ đơn.", images: [img("left"), img("drunk")],
          examples: [["When she arrived, the children had drunk half of the juice.", "Khi cô ấy đến, bọn trẻ đã uống hết nửa chỗ nước ép."], ["The movie had already started when we arrived.", "Bộ phim đã bắt đầu khi chúng mình đến."]] },
        { step: "Step 3 · After / before", title: "Join the two things", titleVi: "Nối hai việc", formula: "After + had + past participle + , + simple past",
          arrows: [["I finished my homework. I went out.", "After I had finished my homework, I went out.", "After + việc trước (had + V3).", "After + the earlier thing (had + past participle).", "change"],
            ["I went out after I finish my homework.", "I went out after I had finished my homework.", "Việc trước trong quá khứ → had finished.", "The earlier past thing: had finished.", "fix"]],
          en: "After or before shows which thing came first.", vi: "after hoặc before cho biết việc nào xảy ra trước.", images: [img("finished"), img("gone")],
          examples: [["After the crew had climbed onto the ship, they saw that nobody was there.", "Sau khi thủy thủ đoàn leo lên tàu, họ thấy không có ai ở đó."], ["I went out after I had finished my homework.", "Mình ra ngoài sau khi đã làm xong bài tập."]] },
      ], slides: [
        { step: 1, pair: ["find", "had found"], mark: "→", vi: "had + V3", say: "find. had found." },
        { step: 1, image: img("found"), top: "had + V3", build: [["[who:They]", "các bạn"], ["[be:had]", "đã"], ["[key:found]", "tìm thấy"], ["[plain:the chest].", "cái rương"]], vi: "Các bạn đã tìm thấy cái rương." },
        { step: 1, image: img("taken"), line: "[who:Somebody] [be:had] [key:taken] [plain:the lifeboat].", vi: "Có người đã lấy chiếc xuồng cứu sinh." },
        { step: 2, images: [img("train-left"), img("getting-there")], top: "First the train", line: "[plain:1] [who:The train] [be:had] [key:left].", line2: "[plain:2] [who:We] [plain:arrived].", vi: "Tàu chạy trước, chúng mình đến sau." },
        { step: 2, image: img("left"), build: [["[ask:When] [who:we] [plain:got to the station],", "khi chúng mình đến ga"], ["[who:the train]", "tàu"], ["[be:had]", "đã"], ["[key:left].", "chạy mất"]], vi: "Khi chúng mình đến ga, tàu đã chạy mất rồi." },
        { step: 2, image: img("drunk"), bad: "When she arrived, the children drank the juice.", line: "[ask:When] [who:she] [plain:arrived], [who:the children] [be:had] [key:drunk] [plain:the juice].", vi: "Bọn trẻ uống trước khi cô ấy đến." },
        { step: 3, image: img("finished"), build: [["[ask:After]", "sau khi"], ["[who:I] [be:had] [key:finished] [plain:my homework],", "mình đã làm xong bài tập"], ["[who:I] [plain:went out].", "mình ra ngoài"]], vi: "Sau khi làm xong bài tập, mình ra ngoài." },
        { step: 3, image: img("play-out"), line: "[who:I] [plain:went out] [ask:after] [who:I] [be:had] [key:finished] [plain:my homework].", vi: "after có thể đứng giữa câu." },
        { step: 2, image: img("started"), ask: { q: "[ask:When] [who:we] [plain:arrived], [who:the movie] [be:___] [key:already started].", a: "[ask:When] [who:we] [plain:arrived], [who:the movie] [be:had] [key:already started]." }, vi: "Điền từ còn thiếu.", aVi: "Khi chúng mình đến, phim đã bắt đầu." },
        { step: 1, image: img("eaten"), ask: { q: "[who:The cat] [be:had] [key:eat / eaten] [plain:the cake]?", a: "[who:The cat] [be:had] [key:eaten] [plain:the cake]." }, vi: "Chọn đúng dạng động từ.", aVi: "Con mèo đã ăn cái bánh." },
      ] },
      builder: {
        how: "Pick what happened first and what happened later. Then tap a coloured block to hear the sentence.", howVi: "Chọn việc xảy ra trước và việc xảy ra sau. Chạm vào khối màu để nghe câu.",
        pickers: [
          { label: "What happened first?", labelVi: "Việc nào xảy ra trước?", options: [{ label: "found the chest", image: img("found") }, { label: "eaten the cake", image: img("eaten") }, { label: "left the map in the car", image: img("left") }] },
          { label: "What happened later?", labelVi: "Việc nào xảy ra sau?", options: [{ label: "Dad arrived" }, { label: "the rain stopped" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[ask:When] [who:Dad] [plain:arrived], [who:they] [be:had] [key:found] [plain:the chest].", qVi: "Khi bố đến, các bạn đã tìm thấy cái rương.", a: "[plain:First:] [who:they] [be:had] [key:found] [plain:the chest]. [plain:Then: Dad arrived.]", aVi: "Trước: tìm thấy rương. Sau: bố đến." },
          { pick: [0, 1], q: "[ask:When] [who:the rain] [plain:stopped], [who:they] [be:had] [key:found] [plain:the chest].", qVi: "Khi tạnh mưa, các bạn đã tìm thấy cái rương.", a: "[plain:First:] [who:they] [be:had] [key:found] [plain:the chest]. [plain:Then: the rain stopped.]", aVi: "Trước: tìm thấy rương. Sau: tạnh mưa." },
          { pick: [1, 0], q: "[ask:When] [who:Dad] [plain:arrived], [who:they] [be:had] [key:eaten] [plain:the cake].", qVi: "Khi bố đến, các bạn đã ăn hết bánh ngọt.", a: "[plain:First:] [who:they] [be:had] [key:eaten] [plain:the cake]. [plain:Then: Dad arrived.]", aVi: "Trước: ăn bánh ngọt. Sau: bố đến." },
          { pick: [1, 1], q: "[ask:When] [who:the rain] [plain:stopped], [who:they] [be:had] [key:eaten] [plain:the cake].", qVi: "Khi tạnh mưa, các bạn đã ăn hết bánh ngọt.", a: "[plain:First:] [who:they] [be:had] [key:eaten] [plain:the cake]. [plain:Then: the rain stopped.]", aVi: "Trước: ăn bánh ngọt. Sau: tạnh mưa." },
          { pick: [2, 0], q: "[ask:When] [who:Dad] [plain:arrived], [who:they] [be:had] [key:left] [plain:the map in the car].", qVi: "Khi bố đến, các bạn đã để quên bản đồ trên xe.", a: "[plain:First:] [who:they] [be:had] [key:left] [plain:the map]. [plain:Then: Dad arrived.]", aVi: "Trước: quên bản đồ. Sau: bố đến." },
          { pick: [2, 1], q: "[ask:When] [who:the rain] [plain:stopped], [who:they] [be:had] [key:left] [plain:the map in the car].", qVi: "Khi tạnh mưa, các bạn đã để quên bản đồ trên xe.", a: "[plain:First:] [who:they] [be:had] [key:left] [plain:the map]. [plain:Then: the rain stopped.]", aVi: "Trước: quên bản đồ. Sau: tạnh mưa." },
        ],
        legend: [["ask", "when / after / before"], ["who", "who"], ["be", "had"], ["key", "past participle"], ["plain", "the rest"]],
      },
      oops: { wrong: "When we arrived, the movie already started.", right: "When we arrived, the movie had already started.", tip: "It started first, so use had + started.", tipVi: "Phim bắt đầu trước, nên dùng had + started." },
    },

    /* ---------- Lesson 4 · Grammar 2 (page 81) ---------- */
    {
      id: "4", title: "Had they …?", titleVi: "Họ đã … chưa?", sub: "Past perfect negatives, questions and short answers", subVi: "Quá khứ hoàn thành: câu phủ định, câu hỏi và câu trả lời ngắn",
      stop: img("pyramids"), page: 81,
      words: [
        w("the pyramids", "kim tự tháp", "pyramids", "People built the pyramids thousands of years ago.", "Con người xây kim tự tháp từ hàng nghìn năm trước."),
        w("trucks and trains", "xe tải và tàu hỏa", "trucks-trains", "They hadn’t invented trucks and trains before they built the pyramids.", "Họ chưa phát minh ra xe tải và tàu hỏa trước khi xây kim tự tháp."),
        w("woke up late", "dậy muộn", "woke-late", "I woke up late because I hadn’t gone to bed early.", "Mình dậy muộn vì mình đã không đi ngủ sớm."),
        w("breakfast", "bữa sáng", "no-breakfast", "I was hungry because I hadn’t eaten any breakfast.", "Mình đói vì mình chưa ăn sáng."),
        w("homework", "bài tập về nhà", "no-homework", "Had you done your homework? No, I hadn’t.", "Bạn đã làm bài tập chưa? Chưa."),
        w("the movie", "bộ phim", "movie-started", "Had the movie started when you arrived? Yes, it had.", "Phim đã bắt đầu khi bạn đến chưa? Rồi."),
      ],
      grammar: { title: "Hadn’t and Had …?", titleVi: "Hadn’t và Had …?", steps: [
        { step: "Step 1 · Not · Chưa", title: "Say it didn’t happen first", titleVi: "Nói việc đó chưa xảy ra", formula: "subject + hadn’t (had not) + past participle",
          arrows: [["They had invented trucks.", "They hadn’t invented trucks.", "Phủ định: had + not → hadn’t.", "Negative: had + not = hadn’t.", "change"],
            ["I hadn’t eat breakfast.", "I hadn’t eaten breakfast.", "Sau hadn’t vẫn dùng V3.", "After hadn’t, still use the past participle.", "fix"]],
          en: "Put not after had: hadn’t + past participle.", vi: "Thêm not sau had: hadn’t + V3.", images: [img("trucks-trains"), img("no-breakfast")],
          examples: [["They hadn’t invented trucks and trains before they built the pyramids.", "Họ chưa phát minh ra xe tải và tàu hỏa trước khi xây kim tự tháp."], ["I was hungry because I hadn’t eaten any breakfast.", "Mình đói vì chưa ăn sáng."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Ask with Had …?", titleVi: "Hỏi bằng Had …?", formula: "Had + subject + past participle + … ?",
          arrows: [["People had invented trains.", "Had people invented trains?", "Câu hỏi: đưa Had lên đầu.", "A question: Had goes first.", "change"],
            ["Did you had finished?", "Had you finished?", "Không dùng did; chỉ dùng Had.", "No did: just Had.", "fix"]],
          en: "Put Had at the start to ask a question.", vi: "Đưa Had lên đầu câu để hỏi.", images: [img("pyramids"), img("no-homework")],
          examples: [["Had people invented trucks and trains before they built the pyramids?", "Con người đã phát minh ra xe tải và tàu hỏa trước khi xây kim tự tháp chưa?"], ["Had you finished your homework?", "Bạn đã làm xong bài tập chưa?"]] },
        { step: "Step 3 · Short answers · Trả lời ngắn", title: "Yes, … had. No, … hadn’t.", titleVi: "Rồi. / Chưa.", formula: "Yes, + subject + had. · No, + subject + hadn’t.",
          arrows: [["Had the movie started? Yes, it did.", "Had the movie started? Yes, it had.", "Hỏi bằng Had → trả lời bằng had.", "A Had question takes had in the answer.", "fix"],
            ["Had you eaten? No, I didn’t.", "Had you eaten? No, I hadn’t.", "Chưa → hadn’t.", "Not yet: hadn’t.", "fix"]],
          en: "Answer a Had question with had or hadn’t.", vi: "Trả lời câu hỏi Had bằng had hoặc hadn’t.", image: img("movie-started"),
          examples: [["Had the movie started when you arrived? Yes, it had.", "Phim đã bắt đầu khi bạn đến chưa? Rồi."], ["Had you finished your homework? No, I hadn’t.", "Bạn làm xong bài tập chưa? Chưa."]] },
      ], slides: [
        { step: 1, pair: ["hadn’t", "had not"], vi: "hadn’t = had not", say: "hadn’t. had not." },
        { step: 1, image: img("trucks-trains"), build: [["[who:They]", "họ"], ["[be:hadn’t]", "chưa"], ["[key:invented]", "phát minh"], ["[plain:trucks and trains].", "xe tải và tàu hỏa"]], vi: "Họ chưa phát minh ra xe tải và tàu hỏa." },
        { step: 1, image: img("no-breakfast"), line: "[who:I] [plain:was hungry because] [who:I] [be:hadn’t] [key:eaten] [plain:any breakfast].", vi: "Mình đói vì chưa ăn sáng." },
        { step: 1, image: img("no-breakfast"), bad: "I hadn’t eat breakfast.", line: "[who:I] [be:hadn’t] [key:eaten] [plain:breakfast].", vi: "Sau hadn’t: V3." },
        { step: 2, image: img("pyramids"), top: "Ask", build: [["[be:Had]", "đã … chưa"], ["[who:people]", "con người"], ["[key:invented]", "phát minh"], ["[plain:trains]?", "tàu hỏa"]], vi: "Con người đã phát minh ra tàu hỏa chưa?" },
        { step: 2, image: img("no-homework"), bad: "Did you had finished your homework?", line: "[be:Had] [who:you] [key:finished] [plain:your homework]?", vi: "Không dùng did." },
        { step: 3, image: img("movie-started"), top: "Yes!", line: "[be:Had] [who:the movie] [key:started]?", line2: "[plain:Yes,] [who:it] [be:had].", vi: "Phim bắt đầu chưa? Rồi." },
        { step: 3, image: img("no-homework"), top: "Not yet", line: "[be:Had] [who:you] [key:done] [plain:your homework]?", line2: "[plain:No,] [who:I] [be:hadn’t].", vi: "Bạn làm bài tập chưa? Chưa." },
        { step: 3, image: img("woke-late"), ask: { q: "[be:Had] [who:Ben] [key:gone] [plain:to bed early]?", a: "[plain:No,] [who:he] [be:hadn’t]. [who:He] [plain:woke up late]." }, vi: "Ben có đi ngủ sớm không?", aVi: "Không. Bạn ấy dậy muộn." },
        { step: 2, image: img("pyramids"), ask: { q: "[be:Had] [who:people] [key:invented] [plain:trucks before the pyramids]?", a: "[plain:No,] [who:they] [be:hadn’t]." }, vi: "Người ta đã phát minh xe tải trước khi xây kim tự tháp chưa?", aVi: "Chưa." },
      ] },
      oops: { wrong: "Had you finished? Yes, I did.", right: "Had you finished? Yes, I had.", tip: "A question with Had gets an answer with had.", tipVi: "Hỏi bằng Had thì trả lời bằng had." },
    },

    /* ---------- Lesson 5 · Reading (page 82) ---------- */
    {
      id: "5", title: "The Nazca Lines", titleVi: "Các đường Nazca", sub: "An interview with a historian: what do we know, and what is only a guess?", subVi: "Phỏng vấn một nhà sử học: điều gì là chắc chắn, điều gì chỉ là phỏng đoán?",
      stop: img("drawing"), page: 82, cols: 4,
      words: [
        w("desert", "sa mạc", "desert", "The drawings are in the desert in Peru.", "Các bức vẽ nằm trên sa mạc ở Peru."),
        w("giant", "khổng lồ", "giant", "They made giant drawings on the ground.", "Họ vẽ những bức tranh khổng lồ trên mặt đất."),
        w("drawing", "bức vẽ", "drawing", "One drawing is a monkey with a curly tail.", "Một bức vẽ là con khỉ có cái đuôi xoắn."),
        w("plane", "máy bay", "plane", "People can only see them well from a plane.", "Người ta chỉ nhìn rõ chúng từ máy bay."),
        w("survive", "tồn tại, sống sót", "survive", "The drawings survived because it’s very dry there.", "Các bức vẽ còn tồn tại vì ở đó rất khô."),
        w("famous", "nổi tiếng", "famous", "The Nazca Lines are very famous.", "Các đường Nazca rất nổi tiếng."),
        w("probably", "có lẽ", "probably", "They probably took hundreds of years to finish.", "Có lẽ phải mất hàng trăm năm mới vẽ xong."),
        w("archeologist", "nhà khảo cổ học", "archeologist", "An archeologist studies ancient sites.", "Nhà khảo cổ học nghiên cứu các khu di tích cổ."),
      ],
      reading: {
        title: "An interview: The Nazca Lines", titleVi: "Bài phỏng vấn: Các đường Nazca", source: "Written for this review from the Unit 8 reminder sheets; the book’s interview is on Student Book page 82.",
        intro: ["Michael Jones is a historian. He has studied the Nazca Lines in Peru for many years. We asked him about this famous mystery.",
          "Michael Jones là một nhà sử học. Ông đã nghiên cứu các đường Nazca ở Peru nhiều năm. Chúng tôi hỏi ông về điều bí ẩn nổi tiếng này."],
        parts: [
          { name: "Who were the Nazca people?", nameVi: "Người Nazca là ai?", image: img("desert"),
            en: "The Nazca were an ancient people who lived in Peru about 2,000 years ago. They lived in a valley next to a big, dry desert.",
            vi: "Người Nazca là một dân tộc cổ sống ở Peru khoảng 2.000 năm trước. Họ sống trong một thung lũng cạnh một sa mạc lớn và khô." },
          { name: "What are the Nazca Lines?", nameVi: "Các đường Nazca là gì?", image: img("nazca-monkey"),
            en: "They are giant sketches on the desert floor. Some are long, straight lines, but there are also birds, animals and figures, like a monkey and a big spider.",
            vi: "Đó là những bản phác họa khổng lồ trên mặt sa mạc. Có đường thẳng dài, nhưng cũng có chim, thú và hình vẽ như con khỉ và con nhện lớn." },
          { name: "How did they make them?", nameVi: "Họ làm ra chúng bằng cách nào?", image: img("clear-away"),
            en: "The Nazca cleared away the dark red stones on top. The lighter soil underneath made the lines. The climate is very dry and there is little wind, so the drawings survived.",
            vi: "Người Nazca dọn lớp đá đỏ sẫm phía trên đi. Lớp đất sáng màu bên dưới tạo thành đường nét. Khí hậu rất khô và ít gió nên các bức vẽ còn tồn tại." },
          { name: "When were they discovered?", nameVi: "Chúng được phát hiện khi nào?", image: img("plane"),
            en: "People first saw the drawings in 1927, when a plane flew across the desert. Today, visitors look down on them from small planes.",
            vi: "Người ta thấy các bức vẽ lần đầu năm 1927, khi một chiếc máy bay bay ngang sa mạc. Ngày nay du khách nhìn xuống chúng từ những chiếc máy bay nhỏ." },
          { name: "Why did they make them?", nameVi: "Vì sao họ làm ra chúng?", image: img("nazca-spider"),
            en: "Nobody really knows. Some archeologists think they were a calendar. Others think they were a message to the gods in the sky. It’s still a mystery!",
            vi: "Không ai thật sự biết. Một số nhà khảo cổ nghĩ đó là một cuốn lịch. Người khác nghĩ đó là thông điệp gửi các vị thần trên trời. Đến giờ vẫn là một bí ẩn!" },
        ],
        /* evidence or a possible explanation: “We know” = evidence, “Maybe” = an idea nobody can prove */
        facts: [
          { en: "The Nazca people lived in Peru.", vi: "Người Nazca sống ở Peru.", answer: "know" },
          { en: "The lines were a calendar.", vi: "Các đường kẻ là một cuốn lịch.", answer: "maybe" },
          { en: "There is a drawing of a monkey.", vi: "Có một bức vẽ con khỉ.", answer: "know" },
          { en: "The drawings were a message to the gods.", vi: "Các bức vẽ là thông điệp gửi các vị thần.", answer: "maybe" },
          { en: "People first saw them from a plane in 1927.", vi: "Người ta thấy chúng lần đầu từ máy bay năm 1927.", answer: "know" },
        ],
      },
      grammar: { kind: "talk", title: "Facts and ideas", titleVi: "Sự thật và phỏng đoán", steps: [
        { step: "Step 1 · We know · Chắc chắn", title: "Say a fact", titleVi: "Nói một sự thật", formula: "The drawings + are / were + fact",
          arrows: [["drawings / desert", "The drawings are in the desert.", "Sự thật có bằng chứng → nói thẳng.", "A fact with evidence: just say it.", "change"],
            ["They discovered in 1927.", "They were discovered in 1927.", "Được phát hiện → were discovered.", "People discovered them: they were discovered.", "fix"]],
          en: "A fact has evidence. You can see it or check it.", vi: "Sự thật có bằng chứng: nhìn thấy hoặc kiểm tra được.", image: img("drawing"),
          examples: [["The drawings were first discovered in 1927.", "Các bức vẽ được phát hiện lần đầu năm 1927."], ["The Nazca people lived in Peru.", "Người Nazca sống ở Peru."]] },
        { step: "Step 2 · Maybe · Có lẽ", title: "Say an idea", titleVi: "Nói một phỏng đoán", formula: "Some people think + idea · They + probably + verb",
          arrows: [["The lines were a calendar.", "Some archeologists think the lines were a calendar.", "Chưa chứng minh → thêm think.", "Not proved: add think.", "change"],
            ["They took hundreds of years.", "They probably took hundreds of years.", "Không chắc → thêm probably.", "Not sure: add probably.", "change"]],
          en: "An idea is not proved. Say think, maybe or probably.", vi: "Phỏng đoán chưa được chứng minh: dùng think, maybe, probably.", image: img("probably"),
          examples: [["They probably took hundreds of years to finish.", "Có lẽ phải mất hàng trăm năm mới xong."], ["Nobody really knows why they made them.", "Không ai thật sự biết vì sao họ làm ra chúng."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about the text", titleVi: "Hỏi về bài đọc", formula: "When / Where / Who + were + … ?",
          arrows: [["They were discovered in 1927.", "When were they discovered? In 1927.", "Hỏi thời gian → When.", "To ask about a time: When.", "change"],
            ["The Nazca lived in Peru.", "Where did the Nazca live? In Peru.", "Hỏi nơi chốn → Where.", "To ask about a place: Where.", "change"]],
          en: "Ask with When, Where and Who, then find the answer.", vi: "Hỏi bằng When, Where, Who rồi tìm câu trả lời.", image: img("plane"),
          examples: [["When were the Nazca Lines discovered? In 1927.", "Các đường Nazca được phát hiện khi nào? Năm 1927."], ["Who were the Nazca people? An ancient people in Peru.", "Người Nazca là ai? Một dân tộc cổ ở Peru."]] },
      ], slides: [
        { step: 1, image: img("drawing"), top: "We know", build: [["[who:The drawings]", "các bức vẽ"], ["[be:are]", "thì"], ["[key:in the desert].", "trên sa mạc"]], vi: "Các bức vẽ nằm trên sa mạc." },
        { step: 1, image: img("plane"), line: "[who:They] [be:were] [key:discovered] [plain:in 1927].", vi: "Chúng được phát hiện năm 1927." },
        { step: 2, image: img("probably"), top: "Maybe", build: [["[who:They]", "chúng"], ["[key:probably]", "có lẽ"], ["[be:took]", "đã mất"], ["[plain:hundreds of years].", "hàng trăm năm"]], vi: "Có lẽ phải mất hàng trăm năm." },
        { step: 2, image: img("archeologist"), line: "[who:Some archeologists] [key:think] [plain:the lines were a calendar].", vi: "Một số nhà khảo cổ nghĩ đó là cuốn lịch." },
        { step: 2, image: img("nazca-spider"), top: "A mystery", line: "[key:Nobody really knows] [ask:why] [who:they] [plain:made them].", vi: "Không ai thật sự biết vì sao." },
        { step: 3, image: img("plane"), top: "Ask", line: "[ask:When] [be:were] [who:they] [key:discovered]?", line2: "[plain:In 1927.]", vi: "Chúng được phát hiện khi nào? Năm 1927." },
        { step: 3, image: img("desert"), ask: { q: "[ask:Where] [be:did] [who:the Nazca people] [key:live]?", a: "[who:They] [key:lived] [plain:in Peru]." }, vi: "Người Nazca sống ở đâu?", aVi: "Họ sống ở Peru." },
        { step: 2, image: img("nazca-monkey"), ask: { q: "[plain:The lines were a calendar.] [ask:Fact or idea]?", a: "[key:An idea]. [who:Some people] [key:think] [plain:so]." }, vi: "Sự thật hay phỏng đoán?", aVi: "Phỏng đoán. Một số người nghĩ vậy." },
      ] },
      oops: { wrong: "The drawings discovered in 1927.", right: "The drawings were discovered in 1927.", tip: "People discovered them: they were discovered.", tipVi: "Chúng được (người ta) phát hiện: were discovered." },
    },

    /* ---------- Lesson 6 · Listening and speaking (page 83) ---------- */
    {
      id: "6", title: "Mystery tours", titleVi: "Tour khám phá bí ẩn", sub: "Nazca words, a tour advert, and talking about mysteries", subVi: "Từ về Nazca, quảng cáo tour, và nói về những điều bí ẩn",
      stop: img("tour-ad"), page: 83, cols: 4,
      words: [
        w("historian", "nhà sử học", "historian", "Michael Jones is a historian. He studies the past.", "Michael Jones là nhà sử học. Ông nghiên cứu quá khứ."),
        w("clear away", "dọn đi", "clear-away", "The Nazca cleared away the top soil.", "Người Nazca dọn lớp đất phía trên đi."),
        w("climate", "khí hậu", "climate", "The area has a very dry climate.", "Vùng này có khí hậu rất khô."),
        w("incredible", "khó tin, tuyệt vời", "incredible", "It’s incredible! You can only see it from the air.", "Thật khó tin! Chỉ nhìn thấy được từ trên không."),
        w("sketch", "bản phác họa", "sketch", "He makes a sketch of each drawing in his notebook.", "Ông phác họa từng bức vẽ vào sổ."),
        w("figure", "hình vẽ, hình người", "figure", "Every figure is different: a monkey, a spider, a bird.", "Mỗi hình vẽ một khác: khỉ, nhện, chim."),
        w("soil", "đất", "soil", "Under the red stones, there is a lighter yellow soil.", "Dưới lớp đá đỏ là lớp đất vàng sáng màu hơn."),
        w("underneath", "bên dưới", "underneath", "The soil underneath is lighter.", "Lớp đất bên dưới sáng màu hơn."),
      ],
      listening: {
        title: "Listen: Mystery Tours advert", titleVi: "Nghe: quảng cáo Mystery Tours", image: img("tour-ad"), alt: "A tour guide with a megaphone stands by a small plane on a desert airstrip", source: "Written for this review; the book’s listening is on Student Book page 83.",
        script: "Do you love mysteries? Come on a Mystery Tour! Fly over the incredible Nazca Lines in a small plane. Tours leave every morning at nine o’clock. The flight takes thirty minutes. Tickets cost eighty dollars, and children under twelve pay half price. Bring a hat and some water: the desert is very hot!",
        scriptVi: "Bạn có thích những điều bí ẩn không? Hãy tham gia Mystery Tour! Bay ngang các đường Nazca kỳ diệu trên máy bay nhỏ. Tour khởi hành mỗi sáng lúc chín giờ. Chuyến bay kéo dài ba mươi phút. Vé giá tám mươi đô la, trẻ em dưới mười hai tuổi được giảm nửa giá. Mang theo mũ và nước nhé: sa mạc rất nóng!",
        facts: [["What?", "a flight over the Nazca Lines", "Cái gì?", "chuyến bay ngắm các đường Nazca"], ["When?", "every morning at nine o’clock", "Khi nào?", "mỗi sáng lúc chín giờ"],
          ["How long?", "thirty minutes", "Bao lâu?", "ba mươi phút"], ["How much?", "eighty dollars, half price for children under twelve", "Giá bao nhiêu?", "tám mươi đô la, trẻ dưới mười hai tuổi nửa giá"], ["Bring", "a hat and some water", "Mang theo", "mũ và nước"]],
        listen: "Listen to the advert. Then say each detail of the tour.", listenVi: "Nghe quảng cáo. Rồi nói từng thông tin của tour.",
        qs: [
          { q: "What time do the tours leave?", qVi: "Tour khởi hành lúc mấy giờ?", options: ["at nine o’clock", "at noon", "at five o’clock"], answer: "at nine o’clock" },
          { q: "How long is the flight?", qVi: "Chuyến bay kéo dài bao lâu?", options: ["thirty minutes", "three hours", "a whole day"], answer: "thirty minutes" },
          { q: "How much is a ticket for an adult?", qVi: "Vé người lớn giá bao nhiêu?", options: ["eighty dollars", "eight dollars", "eighteen dollars"], answer: "eighty dollars" },
          { q: "What should you bring?", qVi: "Em nên mang theo gì?", options: ["a hat and some water", "a coat and boots", "a camera and a map"], answer: "a hat and some water" },
        ],
      },
      grammar: { kind: "talk", title: "Talk about mysteries", titleVi: "Nói về những điều bí ẩn", steps: [
        { step: "Step 1 · Would you like …?", title: "Ask about a visit", titleVi: "Hỏi bạn có muốn đi không", formula: "Would you like to + visit + place? → Yes, I would. / No, I wouldn’t.",
          arrows: [["Would you like visit the Nazca Lines?", "Would you like to visit the Nazca Lines?", "Sau would like cần to.", "After would like, put to.", "fix"],
            ["Yes, I like.", "Yes, I would.", "Trả lời ngắn: Yes, I would.", "Short answer: Yes, I would.", "fix"]],
          en: "Ask Would you like to …? and answer Yes, I would. or No, I wouldn’t.", vi: "Hỏi Would you like to …? và trả lời Yes, I would. / No, I wouldn’t.", image: img("plane"),
          examples: [["Would you like to visit the Nazca Lines? Yes, I would.", "Bạn có muốn đến thăm các đường Nazca không? Có."]] },
        { step: "Step 2 · Why? · Vì sao?", title: "Give a reason", titleVi: "Nêu lý do", formula: "Why? → Because + I’m interested in + topic",
          arrows: [["I like ancient culture.", "Because I’m interested in ancient culture.", "Trả lời Why? → Because …", "Answer Why? with Because …", "change"],
            ["I’m interested on history.", "I’m interested in history.", "interested đi với in.", "Say interested in.", "fix"]],
          en: "Answer Why? with Because.", vi: "Trả lời Why? bằng Because.", image: img("historian"),
          examples: [["Why would you like to visit them? Because I’m interested in ancient culture.", "Vì sao bạn muốn đến đó? Vì mình thích văn hóa cổ xưa."]] },
        { step: "Step 3 · A mystery · Điều bí ẩn", title: "Say why it is mysterious", titleVi: "Nói vì sao nó bí ẩn", formula: "Because + nobody really knows + who / what / why …",
          arrows: [["It’s mysterious.", "It’s mysterious because nobody really knows who made it.", "Thêm lý do: nobody really knows …", "Add the reason: nobody really knows …", "change"],
            ["Nobody really know.", "Nobody really knows.", "nobody + động từ thêm s.", "nobody takes knows, with s.", "fix"]],
          en: "Say what nobody knows.", vi: "Nói điều không ai biết.", image: img("mary-celeste"),
          examples: [["Why is the Mary Celeste mysterious? Because nobody really knows what happened to the people.", "Vì sao tàu Mary Celeste bí ẩn? Vì không ai thật sự biết chuyện gì đã xảy ra với những người trên tàu."]] },
      ], slides: [
        { step: 1, image: img("plane"), top: "Ask", build: [["[be:Would] [who:you] [key:like to]", "bạn có muốn"], ["[plain:visit]", "đến thăm"], ["[plain:the Nazca Lines]?", "các đường Nazca"]], vi: "Bạn có muốn đến thăm các đường Nazca không?" },
        { step: 1, image: img("incredible"), line: "[plain:Yes,] [who:I] [be:would].", line2: "[plain:No,] [who:I] [be:wouldn’t].", vi: "Có. / Không." },
        { step: 1, bad: "Would you like visit them?", line: "[be:Would] [who:you] [key:like to] [plain:visit them]?", vi: "Nhớ có to." },
        { step: 2, image: img("historian"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:I’m]", "mình"], ["[key:interested in]", "thích, quan tâm"], ["[plain:ancient culture].", "văn hóa cổ xưa"]], vi: "Vì mình thích văn hóa cổ xưa." },
        { step: 3, image: img("mary-celeste"), top: "A mystery", build: [["[ask:Because]", "vì"], ["[who:nobody]", "không ai"], ["[key:really knows]", "thật sự biết"], ["[plain:what happened].", "chuyện gì đã xảy ra"]], vi: "Vì không ai thật sự biết chuyện gì đã xảy ra." },
        { step: 3, image: img("figure"), line: "[who:It’s] [key:mysterious] [ask:because] [who:nobody] [key:really knows] [plain:who made it].", vi: "Nó bí ẩn vì không ai biết ai làm ra nó." },
        { step: 2, image: img("incredible"), ask: { q: "[ask:Why] [be:would] [who:you] [key:like to] [plain:visit the Nazca Lines]?", a: "[ask:Because] [who:they] [be:are] [key:incredible]!" }, vi: "Vì sao bạn muốn đến thăm?", aVi: "Vì chúng tuyệt vời quá!" },
        { step: 3, image: img("mary-celeste"), ask: { q: "[ask:Why] [be:is] [who:the Mary Celeste] [key:mysterious]?", a: "[ask:Because] [who:nobody] [key:really knows] [plain:what happened to the people]." }, vi: "Vì sao tàu Mary Celeste bí ẩn?", aVi: "Vì không ai biết chuyện gì xảy ra với mọi người." },
      ] },
      oops: { wrong: "Nobody really know who made it.", right: "Nobody really knows who made it.", tip: "nobody is like he or she: knows, with s.", tipVi: "nobody giống he/she: động từ thêm s." },
    },

    /* ---------- Lesson 7 · Writing (page 84) ---------- */
    {
      id: "7", title: "Visit Stonehenge!", titleVi: "Hãy đến thăm Stonehenge!", sub: "A tourist leaflet: the history, what to see and the practical details", subVi: "Tờ rơi du lịch: lịch sử, điểm tham quan và thông tin cần biết",
      stop: img("stonehenge"), page: 84,
      words: [
        w("Stonehenge", "Stonehenge (vòng tròn đá cổ ở Anh)", "stonehenge", "Stonehenge is a huge and mysterious circle of stones.", "Stonehenge là một vòng tròn đá khổng lồ và bí ẩn."),
        w("leaflet", "tờ rơi", "brochure", "We read a tourist leaflet about the site.", "Chúng mình đọc một tờ rơi du lịch về khu di tích."),
        w("opening times", "giờ mở cửa", "opening-times", "The opening times are from nine to five.", "Giờ mở cửa là từ chín giờ đến năm giờ."),
        w("ticket prices", "giá vé", "tickets", "Ticket prices: adults $20, children $12.", "Giá vé: người lớn 20 đô, trẻ em 12 đô."),
        w("visitor center", "trung tâm du khách", "visitor-center", "Start your visit at the visitor center.", "Bắt đầu chuyến tham quan ở trung tâm du khách."),
        w("getting there", "cách đi đến đó", "getting-there", "Getting there: take the tour bus from the station.", "Cách đến: đi xe buýt du lịch từ nhà ga."),
      ],
      writing: {
        title: "A tourist leaflet", titleVi: "Tờ rơi du lịch", source: "The leaflet text was written for this review; the book’s model is “Visit Stonehenge!” on Student Book page 84.",
        leaflet: [
          { label: "Heading", labelVi: "Tiêu đề", en: "Visit Stonehenge!", vi: "Hãy đến thăm Stonehenge!", image: img("stonehenge") },
          { label: "History", labelVi: "Lịch sử", en: "Stonehenge is a huge and mysterious circle of stones. It is thought that people started to build it about 5,000 years ago.", vi: "Stonehenge là một vòng tròn đá khổng lồ và bí ẩn. Người ta cho rằng con người bắt đầu xây nó khoảng 5.000 năm trước.", image: img("ancient") },
          { label: "Mystery", labelVi: "Điều bí ẩn", en: "Historians think it was a calendar, but nobody really knows.", vi: "Các nhà sử học nghĩ đó là một cuốn lịch, nhưng không ai thật sự biết.", image: img("historian") },
          { label: "What to see", labelVi: "Có gì để xem", en: "Walk around the stones, then visit the visitor center to see ancient artifacts.", vi: "Đi dạo quanh các khối đá, rồi vào trung tâm du khách xem các cổ vật.", image: img("visitor-center") },
          { label: "Opening times", labelVi: "Giờ mở cửa", en: "Open every day from 9 a.m. to 5 p.m.", vi: "Mở cửa hằng ngày từ 9 giờ sáng đến 5 giờ chiều.", image: img("opening-times") },
          { label: "Prices", labelVi: "Giá vé", en: "Adults $20, children $12.", vi: "Người lớn 20 đô, trẻ em 12 đô.", image: img("tickets") },
          { label: "Getting there", labelVi: "Cách đi đến", en: "Take the tour bus from the train station.", vi: "Đi xe buýt du lịch từ ga tàu.", image: img("getting-there") },
        ],
        /* the class writes its own leaflet for a made-up site: pick the parts, they become sentences */
        plan: {
          place: [["the Old Stone Site", "Khu di tích Đá Cổ", img("site")], ["the Giant Drawings", "Những bức vẽ khổng lồ", img("giant")], ["the Hidden Cave", "Hang động bí mật", img("story-5")]],
          history: [["about 4,000 years ago", "khoảng 4.000 năm trước"], ["about 2,000 years ago", "khoảng 2.000 năm trước"]],
          open: [["9 a.m. to 5 p.m.", "9 giờ sáng đến 5 giờ chiều"], ["10 a.m. to 4 p.m.", "10 giờ sáng đến 4 giờ chiều"]],
          price: [["$10", "10 đô"], ["$15", "15 đô"]],
        },
        /* Flyers Part 7 from the reminder: a story from three pictures */
        story: { title: "The strange box", titleVi: "Chiếc hộp lạ", images: [img("box-1"), img("box-2"), img("box-3")],
          useful: ["ancient", "site", "strange", "artifact", "several"],
          model: [["First, Tom and Kate visited an ancient site.", "Đầu tiên, Tom và Kate đến thăm một khu di tích cổ."],
            ["Then, they found a strange box under a big stone.", "Sau đó, các bạn tìm thấy một chiếc hộp lạ dưới một tảng đá lớn."],
            ["At last, they opened it. There were several old artifacts inside!", "Cuối cùng, các bạn mở hộp. Bên trong có vài cổ vật!"]] },
      },
      grammar: { kind: "talk", title: "Writing a leaflet and a story", titleVi: "Viết tờ rơi và kể chuyện", steps: [
        { step: "Step 1 · History · Lịch sử", title: "Explain the history", titleVi: "Giải thích lịch sử", formula: "It is thought that + people + built it + time",
          arrows: [["People built it 5,000 years ago.", "It is thought that people built it 5,000 years ago.", "Chưa chắc chắn → It is thought that …", "Not sure: It is thought that …", "change"],
            ["Historian think it was a calendar.", "Historians think it was a calendar.", "Nhiều nhà sử học → Historians.", "More than one: Historians.", "fix"]],
          en: "Use It is thought that … or Historians think … for the history.", vi: "Dùng It is thought that … hoặc Historians think … khi nói về lịch sử.", image: img("stonehenge"),
          examples: [["It is thought that people started to build it about 5,000 years ago.", "Người ta cho rằng con người bắt đầu xây nó khoảng 5.000 năm trước."], ["Historians think it was a calendar.", "Các nhà sử học nghĩ đó là một cuốn lịch."]] },
        { step: "Step 2 · Details · Thông tin", title: "Give the practical details", titleVi: "Ghi thông tin cần biết", formula: "Open + from + time + to + time · Tickets cost + price",
          arrows: [["9 a.m. 5 p.m.", "Open from 9 a.m. to 5 p.m.", "Khoảng thời gian: from … to …", "A time span: from … to …", "change"],
            ["Tickets cost to $20.", "Tickets cost $20.", "cost + giá tiền, không có to.", "cost + the price, no to.", "fix"]],
          en: "Tell visitors when, how much and how to get there.", vi: "Cho du khách biết khi nào, bao nhiêu tiền và cách đến.", images: [img("opening-times"), img("tickets")],
          examples: [["Open every day from 9 a.m. to 5 p.m.", "Mở cửa hằng ngày từ 9 giờ sáng đến 5 giờ chiều."], ["Tickets cost $20 for adults.", "Vé người lớn giá 20 đô."]] },
        { step: "Step 3 · A story · Kể chuyện", title: "Tell a story from three pictures", titleVi: "Kể chuyện theo ba bức tranh", formula: "First, + … · Then, + … · At last, + …",
          arrows: [["They visited a site. They found a box.", "First, they visited a site. Then, they found a box.", "Sắp xếp thứ tự: First, Then.", "Put things in order: First, Then.", "change"],
            ["At last they open it.", "At last, they opened it.", "Kể chuyện quá khứ → opened.", "A story in the past: opened.", "fix"]],
          en: "Use First, Then and At last. Write 20 words or more.", vi: "Dùng First, Then, At last. Viết từ 20 từ trở lên.", images: [img("box-1"), img("box-3")],
          examples: [["First, Tom and Kate visited an ancient site.", "Đầu tiên, Tom và Kate đến thăm một khu di tích cổ."], ["At last, they opened the strange box.", "Cuối cùng, các bạn mở chiếc hộp lạ."]] },
      ], slides: [
        { step: 1, image: img("stonehenge"), top: "History", build: [["[key:It is thought that]", "người ta cho rằng"], ["[who:people]", "con người"], ["[be:built]", "đã xây"], ["[plain:it 5,000 years ago].", "nó 5.000 năm trước"]], vi: "Người ta cho rằng con người xây nó 5.000 năm trước." },
        { step: 1, image: img("historian"), line: "[who:Historians] [key:think] [plain:it was a calendar].", vi: "Các nhà sử học nghĩ đó là một cuốn lịch." },
        { step: 2, image: img("opening-times"), top: "When?", build: [["[be:Open]", "mở cửa"], ["[ask:from]", "từ"], ["[key:9 a.m.]", "9 giờ sáng"], ["[ask:to] [key:5 p.m.]", "đến 5 giờ chiều"]], vi: "Mở cửa từ 9 giờ sáng đến 5 giờ chiều." },
        { step: 2, image: img("tickets"), bad: "Tickets cost to $20.", line: "[who:Tickets] [be:cost] [key:$20].", vi: "cost + giá tiền." },
        { step: 2, image: img("getting-there"), line: "[key:Getting there]: [be:take] [plain:the tour bus from the station].", vi: "Cách đến: đi xe buýt du lịch từ nhà ga." },
        { step: 3, images: [img("box-1"), img("box-2"), img("box-3")], top: "In order", build: [["[ask:First,] [plain:they visited a site].", "đầu tiên"], ["[ask:Then,] [plain:they found a box].", "sau đó"], ["[ask:At last,] [plain:they opened it].", "cuối cùng"]], vi: "Đầu tiên … Sau đó … Cuối cùng …" },
        { step: 3, image: img("box-3"), ask: { q: "[ask:What] [be:was] [key:in the box]?", a: "[plain:There were] [key:several old artifacts]!" }, vi: "Trong hộp có gì?", aVi: "Có vài cổ vật!" },
        { step: 2, image: img("opening-times"), ask: { q: "[ask:When] [be:is] [who:it] [key:open]?", a: "[be:Open] [ask:from] [key:9 a.m.] [ask:to] [key:5 p.m.]" }, vi: "Mở cửa khi nào?", aVi: "Từ 9 giờ sáng đến 5 giờ chiều." },
      ] },
      oops: { wrong: "Tickets cost to $20.", right: "Tickets cost $20.", tip: "cost + the price.", tipVi: "cost + giá tiền, không có to." },
    },

    /* ---------- Lesson 8 · Review and song (page 85) ---------- */
    {
      id: "8", title: "Mysteries of the ancient world", titleVi: "Những bí ẩn của thế giới cổ đại", sub: "The song, the unit quiz and a time capsule", subVi: "Bài hát, câu đố ôn tập và hộp thời gian",
      stop: img("song"), page: 85,
      words: [
        w("the Nazca Lines", "các đường Nazca", "drawing", "The Nazca Lines are giant drawings in the desert.", "Các đường Nazca là những bức vẽ khổng lồ trên sa mạc."),
        w("Stonehenge", "Stonehenge", "stonehenge", "Nobody really knows why they built Stonehenge.", "Không ai thật sự biết vì sao người ta xây Stonehenge."),
        w("the pyramids", "kim tự tháp", "pyramids", "They hadn’t invented trucks before they built the pyramids.", "Họ chưa có xe tải khi xây kim tự tháp."),
        w("the Mary Celeste", "con tàu Mary Celeste", "mary-celeste", "When the sailors climbed onto the Mary Celeste, everyone had gone.", "Khi thủy thủ leo lên tàu Mary Celeste, mọi người đã biến mất."),
        w("a time capsule", "hộp thời gian", "time-capsule", "We put a letter and a photo in our time capsule.", "Chúng mình bỏ một lá thư và một tấm ảnh vào hộp thời gian."),
      ],
      song: {
        title: "Mysteries of the ancient world", titleVi: "Những bí ẩn của thế giới cổ đại", page: 85,
        note: "The book’s song is on Student Book page 85. These lines were written for this review, to sing to a simple tune.", noteVi: "Bài hát của sách ở trang 85. Những dòng này viết riêng cho bài ôn tập, hát theo một giai điệu đơn giản.",
        source: "Song lines written for this review; the book’s song is on Student Book page 85.",
        listenFor: ["ancient", "mysterious", "evidence", "had"],
        lines: [
          { line: "Giant drawings in the desert sand,", image: img("drawing") },
          { line: "Who had made them? Nobody ___!", answer: "knows", image: img("figure") },
          { line: "Stones in a circle, ___ and tall,", answer: "ancient", image: img("stonehenge") },
          { line: "Why did they build them? It’s ___!", answer: "mysterious", image: img("mysterious") },
          { line: "The sailors climbed on, but the crew had ___,", answer: "gone", image: img("mary-celeste") },
          { line: "We’re looking for ___ all day long!", answer: "evidence", image: img("evidence") },
        ],
      },
      quiz: [
        ["very old (adj). What is the word?", "ancient", "rất cũ, rất lâu đời"],
        ["comfort + able = ?", "comfortable", "comfort thêm able"],
        ["use + able = ?", "usable (drop the e)", "use thêm able"],
        ["When we arrived, the train ___ left.", "had", "Khi chúng mình đến, tàu ___ chạy."],
        ["___ you finished your homework? No, I hadn’t.", "Had", "Bạn làm xong bài tập chưa?"],
        ["Where are the Nazca Lines?", "In the desert in Peru.", "Các đường Nazca ở đâu?"],
        ["What is Stonehenge?", "A huge, mysterious circle of stones.", "Stonehenge là gì?"],
      ],
      grammar: { title: "Unit review", titleVi: "Ôn tập cả bài", steps: [
        { step: "Step 1 · First and then · Trước và sau", title: "Past perfect for the earlier thing", titleVi: "Quá khứ hoàn thành cho việc xảy ra trước", formula: "When + simple past + , + had + past participle",
          arrows: [["When the sailors climbed on, everyone went.", "When the sailors climbed on, everyone had gone.", "Mọi người đi trước → had gone.", "Everyone went first: had gone.", "fix"],
            ["go", "had gone", "go → gone.", "go is irregular: gone.", "change"]],
          en: "Had + past participle for what happened first.", vi: "had + V3 cho việc xảy ra trước.", image: img("mary-celeste"),
          examples: [["When the sailors climbed onto the ship, everyone had gone.", "Khi thủy thủ leo lên tàu, mọi người đã biến mất."]] },
        { step: "Step 2 · Not and questions · Phủ định và câu hỏi", title: "hadn’t and Had …?", titleVi: "hadn’t và Had …?", formula: "hadn’t + past participle · Had + subject + past participle?",
          arrows: [["They had invented trucks.", "They hadn’t invented trucks.", "Phủ định → hadn’t.", "Negative: hadn’t.", "change"],
            ["They hadn’t invented trucks.", "Had they invented trucks?", "Câu hỏi → Had lên đầu.", "Question: Had first.", "change"]],
          en: "Make it negative with hadn’t. Ask with Had.", vi: "Phủ định với hadn’t. Hỏi với Had.", image: img("pyramids"),
          examples: [["Had they invented trucks before they built the pyramids? No, they hadn’t.", "Họ đã phát minh xe tải trước khi xây kim tự tháp chưa? Chưa."]] },
        { step: "Step 3 · -able", title: "Make adjectives with -able", titleVi: "Tạo tính từ với -able", formula: "verb + able · verb − e + able",
          arrows: [["believe", "believable", "Bỏ -e rồi thêm -able.", "Drop the e, add able.", "change"],
            ["accept", "acceptable", "Giữ nguyên rồi thêm -able.", "Just add able.", "change"]],
          en: "Add -able to some verbs. Drop a final -e first.", vi: "Thêm -able vào một số động từ; bỏ -e cuối trước.", image: img("believable"),
          examples: [["The story was very believable.", "Câu chuyện rất đáng tin."]] },
      ], slides: [
        { step: 1, image: img("mary-celeste"), top: "Who went first?", build: [["[ask:When] [who:the sailors] [plain:climbed on],", "khi thủy thủ leo lên"], ["[who:everyone]", "mọi người"], ["[be:had]", "đã"], ["[key:gone].", "biến mất"]], vi: "Khi thủy thủ leo lên, mọi người đã biến mất." },
        { step: 1, image: img("time-capsule"), line: "[ask:Before] [who:we] [plain:closed it], [who:we] [be:had] [key:put] [plain:a letter in it].", vi: "Trước khi đóng hộp, chúng mình đã bỏ một lá thư vào." },
        { step: 2, image: img("pyramids"), build: [["[be:Had]", "đã … chưa"], ["[who:they]", "họ"], ["[key:invented]", "phát minh"], ["[plain:trucks]?", "xe tải"]], vi: "Họ đã phát minh ra xe tải chưa?" },
        { step: 2, image: img("pyramids"), line: "[plain:No,] [who:they] [be:hadn’t].", vi: "Chưa." },
        { step: 3, pair: ["believe", "believable"], mark: "→", vi: "bỏ -e, thêm -able", say: "believe. believable." },
        { step: 3, image: img("comfortable"), line: "[who:The chair] [be:is] [key:comfort|plain:able].", vi: "Cái ghế rất êm." },
        { step: 1, image: img("time-capsule"), ask: { q: "[ask:When] [who:we] [plain:opened the capsule], [who:it] [be:___] [key:been] [plain:there for ten years].", a: "[ask:When] [who:we] [plain:opened the capsule], [who:it] [be:had] [key:been] [plain:there for ten years]." }, vi: "Khi mở hộp, nó đã ở đó mười năm.", aVi: "had been: đã ở đó trước khi mở." },
      ] },
      oops: { wrong: "When we got there, everyone went home.", right: "When we got there, everyone had gone home.", tip: "They went home first: had gone.", tipVi: "Mọi người về trước: had gone." },
    },
  ];

  /* which happened first? pairs for the presentation's timeline slide: the earlier thing, the later thing, the sentence */
  const timelines = {
    1: [{ first: "Dad left the map in the car.", firstImg: img("left"), then: "They got to the cave in Mexico.", thenImg: img("story-2"), line: "When they got to the cave in Mexico, Dad had left the map in the car.", vi: "Khi đến hang ở Mexico, bố đã để quên bản đồ trên xe." },
      { first: "The wall came down.", firstImg: img("story-4"), then: "Ed saw the hidden cave.", thenImg: img("story-5"), line: "After the wall had come down, Ed saw the hidden cave.", vi: "Sau khi vách hang sập, Ed nhìn thấy cái hang bí mật." }],
    3: [{ first: "The cat ate the cake.", firstImg: img("eaten"), then: "Mom came home.", thenImg: img("mom-home"), line: "When Mom came home, the cat had eaten the cake.", vi: "Khi mẹ về nhà, con mèo đã ăn mất cái bánh." },
      { first: "The train left.", firstImg: img("train-left"), then: "We got to the station.", thenImg: img("getting-there"), line: "When we got to the station, the train had left.", vi: "Khi chúng mình đến ga, tàu đã chạy mất." },
      { first: "I finished my homework.", firstImg: img("finished"), then: "I went out to play.", thenImg: img("play-out"), line: "After I had finished my homework, I went out to play.", vi: "Sau khi làm xong bài tập, mình ra ngoài chơi." },
      { first: "The movie started.", firstImg: img("started"), then: "We arrived.", thenImg: img("movie-started"), line: "When we arrived, the movie had already started.", vi: "Khi chúng mình đến, phim đã bắt đầu rồi." }],
    8: [{ first: "Everyone left the ship.", firstImg: img("taken"), then: "The sailors climbed onto the Mary Celeste.", thenImg: img("mary-celeste"), line: "When the sailors climbed onto the Mary Celeste, everyone had left.", vi: "Khi thủy thủ leo lên tàu Mary Celeste, mọi người đã rời đi." },
      { first: "We put a letter in the box.", firstImg: img("time-capsule"), then: "We buried the time capsule.", thenImg: img("bury-capsule"), line: "We buried the time capsule after we had put a letter in it.", vi: "Chúng mình chôn hộp thời gian sau khi đã bỏ lá thư vào." }],
    big: [{ first: "The Nazca made the drawings.", firstImg: img("drawing"), then: "A plane flew over the desert in 1927.", thenImg: img("plane"), line: "When the plane flew over the desert, the drawings had been there for hundreds of years.", vi: "Khi máy bay bay ngang sa mạc, các bức vẽ đã ở đó hàng trăm năm." },
      { first: "The rain stopped.", firstImg: img("story-3"), then: "They carried the chest out of the cave.", thenImg: img("chest-closed"), line: "After the rain had stopped, they carried the chest out of the cave.", vi: "Sau khi tạnh mưa, các bạn mang cái rương ra khỏi hang." }],
  };

  /* questions: about 10 per lesson plus a mixed set. One right answer each; texts are asked only in their own lesson. */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "Why do the friends go into the cave?", ["It’s raining really hard.", "They want to sleep.", "They are looking for Dad."], { image: img("story-3"), hint: "Look at the weather." });
  mc("l1-02", "1", "Where does Tom want to stay?", ["near the entrance", "at the back of the cave", "in the car"], { image: img("story-1"), hint: "There’s more light there." });
  mc("l1-03", "1", "What had Dad left in the car in Mexico?", ["the map", "the torch", "the food"], { image: img("story-2"), hint: "Ed remembers it." });
  mc("l1-04", "1", "What does Tom shout when the wall comes down?", ["Look out!", "Well done!", "Here she is!"], { image: img("story-4"), hint: "It’s a warning." });
  mc("l1-05", "1", "What do they find in the hidden cave?", ["a treasure chest", "a map", "a car"], { image: img("story-5"), hint: "Ed’s torch shines on it." });
  tf("l1-06", "1", "Libby likes the dark cave.", false, { image: img("story-1"), hint: "Libby says, “I don’t like it.”" });
  tf("l1-07", "1", "Kate and Ed explored a cave in Mexico before.", true, { image: img("story-2"), hint: "Kate asks Ed if he remembers." });
  tf("l1-08", "1", "Dad tells everyone to stand back.", true, { image: img("story-4"), hint: "Read Dad’s line." });
  mc("l1-09", "1", "Wow! It looks ___!", ["ancient", "like ancient", "an ancient"], { image: img("story-6"), hint: "looks + adjective" });
  scramble("l1-10", "1", "It looks like a treasure chest!", { image: img("story-5"), hint: "Start with It." });

  mc("l2-01", "2", "Which word means “very old”?", ["ancient", "strange", "fascinating"], { image: img("ancient"), hint: "Ancient history is very long ago." });
  mc("l2-02", "2", "Facts that make you believe something is true are …", ["evidence", "a site", "an artifact"], { image: img("evidence"), hint: "The police look for it." });
  mc("l2-03", "2", "The police are doing an ___ into the robbery.", ["investigation", "artifact", "evidence"], { image: img("investigation"), hint: "They try to find out what happened." });
  mc("l2-04", "2", "An object that a person made long ago is an …", ["artifact", "investigation", "evidence"], { image: img("artifact"), hint: "You can see one in a museum." });
  mc("l2-05", "2", "This chair’s very ___. I’d like to stay here all day.", ["comfortable", "comfort", "comforting"], { image: img("comfortable"), hint: "comfort + able" });
  mc("l2-06", "2", "use + able = ?", ["usable", "useable", "usible"], { image: img("usable"), hint: "Drop the e." });
  mc("l2-07", "2", "Ted’s story was very ___.", ["believable", "believe", "believeable"], { image: img("believable"), hint: "believ(e) + able" });
  tf("l2-08", "2", "“Mysterious” means that no one can understand or explain it.", true, { image: img("mysterious"), hint: "Look at the word card." });
  tf("l2-09", "2", "A site is a very interesting story.", false, { image: img("site"), hint: "A site is a place." });
  blank("l2-10", "2", "We think the price for the car is ___. (accept)", "acceptable", [], { hint: "accept + able" });

  mc("l3-01", "3", "When we got to the station, the train ___ left.", ["had", "has", "have"], { image: img("train-left"), hint: "The train left first." });
  mc("l3-02", "3", "find → had ___", ["found", "find", "finded"], { image: img("found"), hint: "find is irregular." });
  mc("l3-03", "3", "Somebody had ___ the lifeboat.", ["taken", "took", "take"], { image: img("taken"), hint: "had + past participle" });
  mc("l3-04", "3", "When she arrived, the children ___ half of the juice.", ["had drunk", "drink", "have drunk"], { image: img("drunk"), hint: "They drank it before she came." });
  mc("l3-05", "3", "I went out after I ___ my homework.", ["had finished", "finish", "will finish"], { image: img("finished"), hint: "The homework came first." });
  tf("l3-06", "3", "In “When we arrived, the movie had started”, the movie started first.", true, { image: img("started"), hint: "had started = earlier" });
  tf("l3-07", "3", "In “After I had eaten, I played soccer”, I played soccer first.", false, { image: img("eaten"), hint: "had eaten = earlier" });
  mc("l3-08", "3", "When we arrived at the party, our friends had ___ home.", ["gone", "went", "go"], { image: img("gone"), hint: "go → gone" });
  blank("l3-09", "3", "The cat had ___ half of the cake! (eat)", "eaten", [], { image: img("eaten"), hint: "eat → eaten" });
  scramble("l3-10", "3", "They had found the chest.", { image: img("found"), hint: "Start with They." });

  mc("l4-01", "4", "They ___ invented trucks and trains before they built the pyramids.", ["hadn’t", "didn’t had", "haven’t"], { image: img("trucks-trains"), hint: "had + not" });
  mc("l4-02", "4", "___ you finished your homework?", ["Had", "Did", "Has"], { image: img("no-homework"), hint: "Past perfect question." });
  mc("l4-03", "4", "Had the movie started when you arrived? Yes, it ___.", ["had", "did", "was"], { image: img("movie-started"), hint: "Answer with had." });
  mc("l4-04", "4", "Had you eaten breakfast? No, I ___.", ["hadn’t", "didn’t", "wasn’t"], { image: img("no-breakfast"), hint: "Answer with hadn’t." });
  mc("l4-05", "4", "I was hungry because I hadn’t ___ any breakfast.", ["eaten", "eat", "ate"], { image: img("no-breakfast"), hint: "hadn’t + past participle" });
  mc("l4-06", "4", "Which question is right?", ["Had people invented trains?", "Did people had invented trains?", "Had people invent trains?"], { image: img("pyramids"), hint: "Had + subject + past participle" });
  tf("l4-07", "4", "hadn’t means had not.", true, { hint: "a short form" });
  tf("l4-08", "4", "Ben woke up late because he had gone to bed early.", false, { image: img("woke-late"), hint: "He hadn’t gone to bed early." });
  blank("l4-09", "4", "Had your friends gone home when you got there? No, they ___.", "hadn’t", ["hadn't", "had not"], { hint: "a short answer" });
  scramble("l4-10", "4", "Had you done your homework?", { image: img("no-homework"), hint: "Start with Had." });

  mc("l5-01", "5", "Who were the Nazca people?", ["an ancient people in Peru", "a group of pilots", "modern artists in Mexico"], { image: img("desert"), hint: "Read the first answer." });
  mc("l5-02", "5", "Where are the Nazca Lines?", ["in the desert", "in the sea", "in a forest"], { image: img("drawing"), hint: "They are sketches on the ground." });
  mc("l5-03", "5", "Which animal is one of the drawings?", ["a monkey", "a horse", "a shark"], { image: img("nazca-monkey"), hint: "Read the second answer." });
  mc("l5-04", "5", "Why did the drawings survive?", ["The climate is dry and there is little wind.", "People cleaned them every day.", "They are under the sea."], { image: img("survive"), hint: "Read the third answer." });
  mc("l5-05", "5", "When did people first see them?", ["in 1927", "in 1827", "2,000 years ago"], { image: img("plane"), hint: "A plane flew across the desert." });
  tf("l5-06", "5", "Michael Jones is a historian.", true, { image: img("historian"), hint: "Read the start of the interview." });
  tf("l5-07", "5", "Everyone knows why the Nazca made the lines.", false, { image: img("nazca-spider"), hint: "It’s still a mystery." });
  mc("l5-08", "5", "“The lines were a calendar.” This is …", ["an idea", "a fact"], { image: img("archeologist"), hint: "Some archeologists think so." });
  mc("l5-09", "5", "People can only see the drawings well from a ___.", ["plane", "plate", "plant"], { image: img("plane"), hint: "It flies." });
  blank("l5-10", "5", "They ___ took hundreds of years to finish. (maybe)", "probably", [], { image: img("probably"), hint: "p _ _ _ _ _ _ y" });

  mc("l6-01", "6", "A person who studies history is a …", ["historian", "figure", "sketch"], { image: img("historian"), hint: "history + ian" });
  mc("l6-02", "6", "The normal weather of a place is its …", ["climate", "soil", "figure"], { image: img("climate"), hint: "dry, wet, hot or cold" });
  mc("l6-03", "6", "The Nazca ___ the top soil.", ["cleared away", "cleaned up", "climbed on"], { image: img("clear-away"), hint: "They moved it to another place." });
  mc("l6-04", "6", "The soil ___ is lighter.", ["underneath", "incredible", "sketch"], { image: img("underneath"), hint: "under it" });
  mc("l6-05", "6", "In the advert, what time do the tours leave?", ["at nine o’clock", "at noon", "at five o’clock"], { image: img("tour-ad"), hint: "Listen again: every morning." });
  mc("l6-06", "6", "In the advert, how much do children under twelve pay?", ["half price", "nothing", "eighty dollars"], { image: img("tickets"), hint: "Listen for children." });
  mc("l6-07", "6", "Would you like to visit the Nazca Lines? Yes, I ___.", ["would", "like", "do"], { image: img("plane"), hint: "a short answer" });
  mc("l6-08", "6", "Why is it mysterious? Because nobody really ___ who made it.", ["knows", "know", "knowing"], { image: img("figure"), hint: "nobody + verb-s" });
  tf("l6-09", "6", "In the advert, the flight takes three hours.", false, { image: img("tour-ad"), hint: "thirty minutes" });
  tf("l6-10", "6", "“Incredible” means really amazing.", true, { image: img("incredible"), hint: "Look at the word card." });

  mc("l7-01", "7", "What is Stonehenge?", ["a huge circle of stones", "a giant drawing", "an old ship"], { image: img("stonehenge"), hint: "Read the leaflet." });
  mc("l7-02", "7", "___ that people started to build it about 5,000 years ago.", ["It is thought", "It thinks", "They think it"], { image: img("ancient"), hint: "It is thought that …" });
  mc("l7-03", "7", "When is it open?", ["from 9 a.m. to 5 p.m.", "only at night", "only on Sundays"], { image: img("opening-times"), hint: "Look at Opening times." });
  mc("l7-04", "7", "How much is a ticket for a child?", ["$12", "$20", "$5"], { image: img("tickets"), hint: "Look at Prices." });
  mc("l7-05", "7", "How can you get there?", ["Take the tour bus from the train station.", "Fly in a small plane.", "Take a boat."], { image: img("getting-there"), hint: "Look at Getting there." });
  mc("l7-06", "7", "Which goes first in a story?", ["First,", "Then,", "At last,"], { image: img("box-1"), hint: "the start" });
  tf("l7-07", "7", "In the leaflet, historians know for sure what Stonehenge was for.", false, { image: img("historian"), hint: "nobody really knows" });
  tf("l7-08", "7", "A leaflet gives practical details like prices and opening times.", true, { image: img("brochure"), hint: "what visitors need" });
  mc("l7-09", "7", "Tickets ___ $20 for adults.", ["cost", "cost to", "costs to"], { image: img("tickets"), hint: "cost + price" });
  scramble("l7-10", "7", "At last, they opened the strange box.", { image: img("box-3"), hint: "Start with At last," });

  mc("l8-01", "8", "In the song: Who had made them? Nobody ___!", ["knows", "know", "known"], { image: img("figure"), hint: "Sing the second line." });
  mc("l8-02", "8", "In the song: Stones in a circle, ___ and tall.", ["ancient", "comfortable", "usable"], { image: img("stonehenge"), hint: "very old" });
  mc("l8-03", "8", "Which word is right? “reason + able”", ["reasonable", "reasonble", "reasonabel"], { hint: "Keep reason, add able." });
  mc("l8-04", "8", "When the sailors climbed onto the ship, everyone ___ gone.", ["had", "has", "was"], { image: img("mary-celeste"), hint: "Everyone went first." });
  mc("l8-05", "8", "___ they invented trucks before the pyramids? No, they hadn’t.", ["Had", "Did", "Were"], { image: img("pyramids"), hint: "a past perfect question" });
  mc("l8-06", "8", "What can you put in a time capsule?", ["a letter and a photo", "the weather", "the desert"], { image: img("time-capsule"), hint: "things you can hold" });
  tf("l8-07", "8", "The Nazca Lines are in the desert in Peru.", true, { image: img("drawing"), hint: "Lesson 5" });
  tf("l8-08", "8", "use + able = useable.", false, { image: img("usable"), hint: "Drop the e: usable." });
  blank("l8-09", "8", "We’re looking for ___ all day long! (facts that show it’s true)", "evidence", [], { image: img("evidence"), hint: "e _ _ _ _ _ _ e" });
  scramble("l8-10", "8", "Everyone had gone home.", { image: img("gone"), hint: "Start with Everyone." });

  mc("mx-01", "mix", "Which word means “very interesting”?", ["fascinating", "strange", "ancient"], { image: img("fascinating"), hint: "Lesson 2." });
  mc("mx-02", "mix", "After they ___ the chest, they called Dad.", ["had found", "find", "have found"], { image: img("found"), hint: "Finding came first." });
  mc("mx-03", "mix", "Had you seen the drawings before? No, I ___.", ["hadn’t", "didn’t", "haven’t"], { image: img("drawing"), hint: "Answer with hadn’t." });
  tf("mx-04", "mix", "In the story, the friends find a treasure chest behind the cave wall.", true, { image: img("story-5"), hint: "Lesson 1." });
  mc("mx-05", "mix", "An archeologist studies …", ["ancient sites", "the weather", "new cars"], { image: img("archeologist"), hint: "Lesson 5." });
  scramble("mx-06", "mix", "It is a very mysterious site.", { image: img("site"), hint: "Start with It." });

  const collectIds = [["2", 0], ["2", 1], ["2", 2], ["2", 5], ["3", 0], ["4", 0], ["5", 1], ["5", 7], ["6", 4], ["6", 5], ["7", 0], ["8", 4]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff6-unit8-cave-of-clues", title: "Cave of Clues", titleWords: ["Cave", "of", "Clues"], course: "Family and Friends 6 · Unit 8", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "the cave from the story on a stormy night: the child follows Ed’s torch deeper into the rock, one chamber per lesson, collecting clues about the ancient chest",
      navigation: "a climbing rope hung down the left side (a row of knots along the top on phones): eight knots, Chamber 1 at the cave mouth to Chamber 8 at the deepest, each knot’s little lamp filling with torchlight as its words are heard; then the chest, the clue box and the games",
      signature: "clue cards that sit in the dark until a tap swings the torch beam over them; grammar on a two-stone timeline (1st, then 2nd) for which thing happened first; the big review lights twelve carved symbols on the chest lid until it opens",
      fonts: ["Saira Stencil One", "Roboto Slab"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["torch beam", "climbing rope and knots", "carved stone symbols", "chalk marks on rock"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Inside a big cave at night: rain falls past the entrance, Ed’s torch beam shines on an old wooden chest with carved symbols, and the four friends look on",
      line: "Follow the torch through eight chambers, collect the clues and open the ancient chest.", lineVi: "Đi theo ánh đèn pin qua tám gian hang, thu thập manh mối và mở chiếc rương cổ.", start: "Light the torch", focus: "50% 45%" },
    guide: { name: "Ed", image: img("ed"), alt: "Ed holding up a torch",
      hello: "Hi, I’m Ed! There’s an ancient chest behind the cave wall. Help me find the clues and open it!", helloVi: "Chào, mình là Ed! Có một chiếc rương cổ sau vách hang. Giúp mình tìm manh mối và mở nó nhé!" },
    lessons,
    timelines,
    final: {
      intro: "Twelve symbols are carved on the lid of the ancient chest, all still dark. Answer a question to light each one, then lift the lid.",
      introVi: "Mười hai ký hiệu khắc trên nắp rương cổ, tất cả còn tối. Trả lời đúng để thắp sáng từng ký hiệu, rồi mở nắp rương.",
      summary: [
        { lesson: "The cave in the storm", lessonVi: "Hang động trong cơn bão", cue: "Look out! The wall is coming down!", cueVi: "Coi chừng! Vách hang đang sập!", reply: "It looks like a treasure chest!", replyVi: "Trông như rương báu vật!", key: "Let’s … · looks like + noun", keyVi: "Let’s … · looks like + danh từ" },
        { lesson: "Mystery words", lessonVi: "Từ vựng về điều bí ẩn", cue: "What is it like?", cueVi: "Nó thế nào?", reply: "It’s ancient and very mysterious.", replyVi: "Nó cổ xưa và rất bí ẩn.", key: "verb + able → adjective", keyVi: "động từ + able → tính từ" },
        { lesson: "Which happened first?", lessonVi: "Việc nào xảy ra trước?", cue: "When we got to the station, …", cueVi: "Khi chúng mình đến ga, …", reply: "… the train had left.", replyVi: "… tàu đã chạy mất.", key: "had + past participle = earlier", keyVi: "had + V3 = việc trước" },
        { lesson: "Had they …?", lessonVi: "Họ đã … chưa?", cue: "Had you finished your homework?", cueVi: "Bạn làm xong bài tập chưa?", reply: "No, I hadn’t.", replyVi: "Chưa.", key: "hadn’t · Had …? · Yes, … had.", keyVi: "hadn’t · Had …? · Yes, … had." },
        { lesson: "The Nazca Lines", lessonVi: "Các đường Nazca", cue: "When were they discovered?", cueVi: "Chúng được phát hiện khi nào?", reply: "In 1927. Nobody really knows why they made them.", replyVi: "Năm 1927. Không ai biết vì sao họ làm ra chúng.", key: "a fact or an idea?", keyVi: "sự thật hay phỏng đoán?" },
        { lesson: "Mystery tours", lessonVi: "Tour khám phá bí ẩn", cue: "Would you like to visit the Nazca Lines?", cueVi: "Bạn có muốn đến thăm các đường Nazca không?", reply: "Yes, I would. Because I’m interested in ancient culture.", replyVi: "Có. Vì mình thích văn hóa cổ xưa.", key: "Would you like to …? · Because …", keyVi: "Would you like to …? · Because …" },
        { lesson: "Visit Stonehenge!", lessonVi: "Hãy đến thăm Stonehenge!", cue: "When is it open?", cueVi: "Mở cửa khi nào?", reply: "It’s open from 9 a.m. to 5 p.m.", replyVi: "Mở từ 9 giờ sáng đến 5 giờ chiều.", key: "It is thought that … · First, Then, At last", keyVi: "It is thought that … · First, Then, At last" },
        { lesson: "Mysteries of the ancient world", lessonVi: "Những bí ẩn của thế giới cổ đại", cue: "Who had made them?", cueVi: "Ai đã làm ra chúng?", reply: "Nobody knows! It’s mysterious!", replyVi: "Không ai biết! Thật bí ẩn!", key: "had · hadn’t · -able", keyVi: "had · hadn’t · -able" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("chest-closed"),
    },
    collect: {
      lock: "symbols",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} symbols lit", boardVi: "Đã thắp {n}/{total} ký hiệu",
      got: "A symbol lights up: {word}!", gotVi: "Một ký hiệu sáng lên: {vi}!",
      all: "Every symbol is glowing. The lid opens!", allVi: "Mọi ký hiệu đều sáng. Nắp rương mở ra!",
      some: "Keep going: more symbols to light.", someVi: "Tiếp tục nào: còn ký hiệu chưa sáng.",
      again: "Close the chest and start again", againVi: "Đóng rương và chơi lại",
      how: "Answer the question. A right answer lights the next symbol.",
      finish: "The chest is open!", cheerAll: "Master explorer!", cheerSome: "Good clues!",
    },
    questions: Q,
  };
})();
