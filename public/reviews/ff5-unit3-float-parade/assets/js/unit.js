/* Float Parade, Family and Friends 5 (American, 2nd edition) Unit 3 “The best party ever!” (Student Book pages 28–35).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/parade.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source notes: the Student Book text came as a scan read by OCR. Pages 30–35 (grammar, reading, writing) were readable
   enough to follow; the story page (28) could not be read, so Lesson 1 teaches the unit's eight parade words without
   the club story, and page 29 was only partly readable (the decorate → decoration word family). The reading and
   writing texts below are short retellings, not copies of the book. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word badge: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#5b1233", accent1: "#ff8fc6", accent2: "#6a3fc8", accent3: "#b8e35a", accent4: "#0a6cb3", paper: "#fff6ef", ink: "#2a1420" };

  /* Lesson 5's reading, retold in short lines (Student Book pages 32–33: “Lost at the parade”) */
  const story = {
    title: "Lost at the parade", titleVi: "Lạc ở cuộc diễu hành", right: ["Mom", "Harry"],
    panels: [
      { image: img("story-1"), alt: "Harry in a superhero costume with a long red cape and Emily dressed as a pop star stand with Mom and Dad at the parade", lines: [
        ["Narrator", "It was the sunniest day of the year. Harry and Emily were at the parade with Mom and Dad.", "Đó là ngày nắng đẹp nhất trong năm. Harry và Emily đi xem diễu hành cùng bố mẹ."],
        ["Narrator", "Harry was a superhero with a long red cape. Emily was dressed up as a pop star.", "Harry hóa trang thành siêu anh hùng với áo choàng đỏ dài. Emily hóa trang thành ngôi sao nhạc pop."]] },
      { image: img("story-2"), alt: "Dancers in masks and people on stilts come down the street between Harry and his family", lines: [
        ["Narrator", "They waved at the floats. Then dancers and people on stilts came down the street.", "Các bạn vẫy tay chào những xe diễu hành. Rồi các vũ công và những người đi cà kheo tiến xuống phố."],
        ["Narrator", "Harry tried to push through the crowd, but the dancers moved too fast.", "Harry cố chen qua đám đông, nhưng các vũ công di chuyển quá nhanh."]] },
      { image: img("story-3"), alt: "Harry stands on a moving float full of dancers and looks around for his family", lines: [
        ["Narrator", "Suddenly, Harry started to move. He wasn’t on a stage. He was on a float!", "Bỗng nhiên Harry thấy mình di chuyển. Cậu không đứng trên sân khấu. Cậu đang ở trên một xe diễu hành!"]] },
      { image: img("story-4"), alt: "Harry holds a microphone on the float and his voice comes out of big speakers", lines: [
        ["Narrator", "Harry picked up a microphone, and his voice came through the speakers.", "Harry cầm micrô lên, và giọng cậu vang ra từ loa."],
        ["Harry", "Hello! I’m Harry. Mom, Dad, Emily, where are you?", "Xin chào! Mình là Harry. Bố ơi, mẹ ơi, Emily ơi, mọi người ở đâu?"]] },
      { image: img("story-5"), alt: "Mom and Dad run through the crowd and hug Harry", lines: [
        ["Mom", "Where have you been?", "Con đã ở đâu vậy?"],
        ["Harry", "I don’t know! I thought Emily was lost!", "Con không biết! Con tưởng Emily bị lạc chứ!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Parade words (page 28) ---------- */
    {
      id: "1", title: "Parade words", titleVi: "Từ vựng diễu hành", sub: "Eight things you can see and hear at a parade", subVi: "Tám thứ em thấy và nghe ở cuộc diễu hành",
      stop: img("float"), page: 28,
      words: [
        w("parade", "cuộc diễu hành", "parade", "The parade is on Saturday.", "Cuộc diễu hành diễn ra vào thứ Bảy.", { tag: "party" }),
        w("float", "xe diễu hành", "float", "Look at the float! It’s a big dragon.", "Nhìn xe diễu hành kìa! Đó là một con rồng lớn.", { tag: "party" }),
        w("mask", "mặt nạ", "mask", "The dancer is wearing a gold mask.", "Vũ công đeo mặt nạ màu vàng.", { tag: "wear" }),
        w("dancers", "các vũ công", "dancers", "The dancers are dancing to the music.", "Các vũ công đang nhảy theo nhạc.", { tag: "people" }),
        w("stilts", "cà kheo", "stilts", "He is walking on stilts. He’s very tall!", "Anh ấy đi cà kheo. Anh ấy cao quá!", { tag: "people" }),
        w("crowd", "đám đông", "crowd", "There is a big crowd in the street.", "Có một đám đông lớn trên phố.", { tag: "people" }),
        w("microphone", "micrô", "microphone", "She is singing into a microphone.", "Cô ấy đang hát vào micrô.", { tag: "sound" }),
        w("speakers", "loa", "speakers", "The music comes out of the speakers.", "Tiếng nhạc phát ra từ loa.", { tag: "sound" }),
      ],
      grammar: { kind: "talk", title: "Talk about the parade", titleVi: "Nói về cuộc diễu hành", steps: [
        { step: "Step 1 · Look! · Nhìn kìa!", title: "Point at one thing", titleVi: "Chỉ vào một thứ", formula: "Look at + the + thing + !",
          arrows: [["float", "the float", "Một thứ cụ thể → thêm the."], ["the float", "Look at the float!", "Muốn bạn nhìn → Look at … !"]],
          en: "Say Look at the …! to show a friend something.", vi: "Nói Look at the …! để chỉ cho bạn thấy.", image: img("float"),
          examples: [["Look at the float!", "Nhìn xe diễu hành kìa!"], ["Look at the dancers!", "Nhìn các vũ công kìa!"]] },
        { step: "Step 2 · Lots · Rất nhiều", title: "Say there are many", titleVi: "Nói có rất nhiều", formula: "There are + lots of + people / things",
          arrows: [["dancers", "lots of dancers", "Nhiều người/vật → lots of + danh từ số nhiều."], ["lots of dancers", "There are lots of dancers.", "Số nhiều → There are."]],
          en: "Use There are lots of … for many people or things.", vi: "Dùng There are lots of … khi có rất nhiều người hoặc vật.", image: img("crowd"),
          examples: [["There are lots of people in the crowd.", "Có rất nhiều người trong đám đông."], ["There are lots of masks.", "Có rất nhiều mặt nạ."]] },
        { step: "Step 3 · on, in · trên, đeo", title: "Say what people use", titleVi: "Nói người ta dùng gì", formula: "people + on + stilts / dancers + in + masks",
          arrows: [["people", "people on stilts", "Đứng trên cà kheo → on stilts."], ["dancers", "dancers in masks", "Đeo/mặc thứ gì → in + đồ vật."]],
          en: "on stilts = standing on them; in masks = wearing them.", vi: "on stilts = đứng trên cà kheo; in masks = đeo mặt nạ.", image: img("stilts"),
          examples: [["Can you see the people on stilts?", "Bạn có thấy những người đi cà kheo không?"], ["The dancers in masks are amazing.", "Các vũ công đeo mặt nạ thật tuyệt."]] },
      ], slides: [
        { step: 1, image: img("float"), top: "Look!", build: [["[key:Look at]", "nhìn"], ["[plain:the float]!", "xe diễu hành"]], vi: "Nhìn xe diễu hành kìa!" },
        { step: 1, image: img("dancers"), top: "Look!", line: "[key:Look at] [plain:the dancers]!", vi: "Nhìn các vũ công kìa!" },
        { step: 2, image: img("crowd"), top: "Lots of people", build: [["[who:There]", "có"], ["[be:are]", "(số nhiều)"], ["[key:lots of]", "rất nhiều"], ["[plain:people].", "người"]], vi: "Có rất nhiều người." },
        { step: 2, bad: "There is lots of masks.", line: "[who:There] [be:are] [key:lots of] [plain:masks].", vi: "masks là số nhiều → are." },
        { step: 3, image: img("stilts"), top: "on stilts", build: [["[plain:people]", "những người"], ["[key:on]", "trên"], ["[plain:stilts]", "cà kheo"]], vi: "người đi cà kheo" },
        { step: 3, image: img("mask"), top: "in masks", line: "[plain:dancers] [key:in] [plain:masks]", vi: "vũ công đeo mặt nạ" },
        { step: 1, image: img("microphone"), ask: { q: "[ask:What] [be:is] [who:she] [key:holding]?", a: "[who:She|be:’s] [key:holding] [plain:a microphone]." }, vi: "Cô ấy đang cầm gì?", aVi: "Cô ấy đang cầm micrô." },
        { step: 2, image: img("speakers"), ask: { q: "[ask:Where] [be:does] [plain:the music] [key:come from]?", a: "[who:It] [key:comes] [plain:out of the speakers]." }, vi: "Tiếng nhạc phát ra từ đâu?", aVi: "Nó phát ra từ loa." },
      ] },
      oops: { wrong: "Look the float!", right: "Look at the float!", tip: "Look needs at before the thing.", tipVi: "Look cần có at trước đồ vật." },
    },

    /* ---------- Lesson 2 · Parade actions and word building (page 29) ---------- */
    {
      id: "2", title: "Clap, cheer and decorate", titleVi: "Vỗ tay, reo hò và trang trí", sub: "Action words, and verbs that become nouns with -ion", subVi: "Từ chỉ hành động, và động từ thêm -ion thành danh từ",
      stop: img("decorate"), page: 29,
      words: [
        w("clap", "vỗ tay", "clap", "The crowd claps for the dancers.", "Đám đông vỗ tay cho các vũ công.", { tag: "action" }),
        w("cheer", "reo hò", "cheer", "We cheer when the floats go past.", "Chúng mình reo hò khi các xe diễu hành đi qua.", { tag: "action" }),
        w("wave", "vẫy tay", "wave", "Wave to the people on the float!", "Vẫy tay chào những người trên xe diễu hành nào!", { tag: "action" }),
        w("plug in", "cắm điện", "plug-in", "Plug in the speakers, please.", "Bạn cắm điện cho loa giúp mình nhé.", { tag: "sound" }),
        w("decorate", "trang trí", "decorate", "Let’s decorate the float with flowers.", "Cùng trang trí xe diễu hành bằng hoa nào.", { tag: "action" }),
        w("decorations", "đồ trang trí", "decorations", "The decorations are beautiful.", "Đồ trang trí thật đẹp.", { tag: "party" }),
      ],
      grammar: { title: "Word building: -ion", titleVi: "Tạo từ: -ion", steps: [
        { step: "Step 1 · Verb · Động từ", title: "The action word", titleVi: "Từ chỉ hành động", formula: "Let’s + verb + the float",
          arrows: [["decorate", "Let’s decorate", "Rủ làm gì → Let’s + động từ."], ["Let’s decorate", "Let’s decorate the float.", "Làm cho vật gì → thêm vật đó sau động từ."]],
          en: "A verb is something you do.", vi: "Động từ là việc mình làm.", image: img("decorate"),
          examples: [["Let’s decorate the float.", "Cùng trang trí xe diễu hành nào."], ["We celebrate the end of the year.", "Chúng mình ăn mừng cuối năm."]] },
        { step: "Step 2 · Noun · Danh từ", title: "verb → noun with -ion", titleVi: "động từ → danh từ thêm -ion", formula: "verb – e + ion → noun",
          arrows: [["decorate", "decoration", "Bỏ e, thêm -ion → danh từ."], ["celebrate", "celebration", "Bỏ e, thêm -ion → danh từ."]],
          en: "Take off the e and add -ion to make a noun.", vi: "Bỏ chữ e và thêm -ion để tạo danh từ.", images: [img("decorate"), img("decorations")],
          examples: [["decorate, decoration", "trang trí, đồ trang trí"], ["celebrate, celebration", "ăn mừng, lễ kỷ niệm"]] },
        { step: "Step 3 · Use it · Dùng từ", title: "a / the + noun", titleVi: "a / the + danh từ", formula: "The + noun + s + are + adjective",
          arrows: [["decoration", "decorations", "Nhiều cái → thêm s."], ["decorations", "The decorations are beautiful.", "Danh từ làm chủ ngữ, đứng trước are."]],
          en: "Use the noun after a, the or my.", vi: "Dùng danh từ sau a, the hoặc my.", image: img("decorations"),
          examples: [["The decorations are beautiful.", "Đồ trang trí thật đẹp."], ["It’s a big celebration.", "Đó là một lễ kỷ niệm lớn."]] },
      ], slides: [
        { step: 1, image: img("decorate"), top: "Let’s …", build: [["[who:Let’s]", "cùng"], ["[key:decorate]", "trang trí"], ["[plain:the float].", "xe diễu hành"]], vi: "Cùng trang trí xe diễu hành nào." },
        { step: 1, image: img("wave"), top: "Do it!", line: "[key:Wave] [plain:to the dancers]!", vi: "Vẫy tay chào các vũ công nào!" },
        { step: 2, top: "-ion", pair: ["decorate", "decoration"], vi: "Bỏ e, thêm -ion", say: "decorate. decoration." },
        { step: 2, top: "-ion", pair: ["celebrate", "celebration"], vi: "Bỏ e, thêm -ion", say: "celebrate. celebration." },
        { step: 2, bad: "decorateion", line: "[key:decoration]", vi: "Bỏ chữ e trước khi thêm -ion." },
        { step: 3, image: img("decorations"), top: "The noun", build: [["[who:The decorations]", "đồ trang trí"], ["[be:are]", "thì"], ["[key:beautiful].", "đẹp"]], vi: "Đồ trang trí thật đẹp." },
        { step: 2, ask: { q: "[plain:celebrate →] [key:?]", a: "[plain:celebrate →] [key:celebration]" }, vi: "Danh từ của celebrate là gì?", aVi: "celebration: lễ kỷ niệm" },
        { step: 3, image: img("plug-in"), ask: { q: "[key:Plug in / Plug on] [plain:the speakers, please].", a: "[key:Plug in] [plain:the speakers, please]." }, vi: "Cắm điện cho loa.", aVi: "Bạn cắm điện cho loa giúp mình nhé." },
      ] },
      oops: { wrong: "The decorates are beautiful.", right: "The decorations are beautiful.", tip: "After the, use the noun: decoration.", tipVi: "Sau the dùng danh từ: decoration." },
    },

    /* ---------- Lesson 3 · Comparatives, superlatives, as … as (page 30) ---------- */
    {
      id: "3", title: "Bigger, best, as big as", titleVi: "Lớn hơn, tốt nhất, lớn bằng", sub: "Compare two carnivals with -er, the -est and as … as", subVi: "So sánh hai lễ hội hóa trang bằng -er, the -est và as … as",
      stop: img("carnival"), page: 30,
      words: [
        w("carnival", "lễ hội hóa trang", "carnival", "The carnival in New Orleans is very famous.", "Lễ hội hóa trang ở New Orleans rất nổi tiếng.", { tag: "party" }),
        w("famous", "nổi tiếng", "famous", "It’s the most famous carnival in the U.S.A.", "Đó là lễ hội hóa trang nổi tiếng nhất nước Mỹ.", { tag: "describe" }),
        w("colorful", "nhiều màu sắc", "colorful", "It’s as colorful as the carnival in Rio.", "Nó rực rỡ sắc màu như lễ hội ở Rio.", { tag: "describe" }),
        w("exciting", "sôi động, thú vị", "exciting", "It’s the most exciting event of the year.", "Đó là sự kiện sôi động nhất trong năm.", { tag: "describe" }),
        w("busy", "đông đúc, bận rộn", "busy", "The busiest time is the last five days.", "Thời gian đông đúc nhất là năm ngày cuối.", { tag: "describe" }),
        w("expensive", "đắt", "expensive", "This mask is more expensive than that one.", "Chiếc mặt nạ này đắt hơn chiếc kia.", { tag: "describe" }),
      ],
      grammar: { title: "Comparing", titleVi: "So sánh", steps: [
        { step: "Step 1 · Two things · Hai thứ", title: "-er than / more … than", titleVi: "-er than / more … than", formula: "A + is + adjective-er / more + adjective + than + B",
          arrows: [["big", "bigger than", "Từ ngắn → thêm -er + than."], ["exciting", "more exciting than", "Từ dài → more + tính từ + than."]],
          en: "Compare two things with -er than or more … than.", vi: "So sánh hai thứ bằng -er than hoặc more … than.", images: [img("float-small"), img("float")],
          examples: [["The red float is bigger than the blue float.", "Xe đỏ lớn hơn xe xanh."], ["The carnival is more exciting than ever.", "Lễ hội sôi động hơn bao giờ hết."]] },
        { step: "Step 2 · All · Trong nhóm", title: "the -est / the most", titleVi: "the -est / the most", formula: "A + is + the + adjective-est / the most + adjective",
          arrows: [["busy", "the busiest", "Từ ngắn → the + -est (y → i)."], ["famous", "the most famous", "Từ dài → the most + tính từ."], ["good", "the best", "Từ đặc biệt: good → better → the best."]],
          en: "Use the -est or the most for one thing out of many.", vi: "Dùng the -est hoặc the most cho một thứ nổi bật nhất trong nhiều thứ.", image: img("new-orleans"),
          examples: [["It’s the most famous carnival in the U.S.A.", "Đó là lễ hội hóa trang nổi tiếng nhất nước Mỹ."], ["It’s the best time to visit New Orleans.", "Đó là thời điểm tốt nhất để đến New Orleans."]] },
        { step: "Step 3 · The same · Giống nhau", title: "as … as", titleVi: "as … as", formula: "A + is + as + adjective + as + B",
          arrows: [["colorful", "as colorful as", "Hai thứ ngang nhau → as + tính từ + as."], ["as colorful as", "It’s as colorful as the carnival in Rio.", "Tính từ giữ nguyên, không thêm -er."]],
          en: "as … as means there is no difference.", vi: "as … as nghĩa là hai thứ giống nhau, không khác biệt.", images: [img("new-orleans"), img("rio")],
          examples: [["It’s as colorful as the carnival in Rio.", "Nó rực rỡ như lễ hội ở Rio."]] },
        { step: "Step 4 · Not the same · Khác nhau", title: "not as … as", titleVi: "not as … as", formula: "A + isn’t + as + adjective + as + B",
          arrows: [["is as big as", "isn’t as big as", "Thêm not → A kém hơn B."], ["isn’t as big as", "New Orleans isn’t as big as Rio.", "Nghĩa là: Rio lớn hơn New Orleans."]],
          en: "not as … as means the first thing is less.", vi: "not as … as nghĩa là thứ đầu tiên kém hơn.", images: [img("new-orleans"), img("rio")],
          examples: [["The New Orleans Carnival isn’t as big as the carnival in Rio.", "Lễ hội ở New Orleans không lớn bằng lễ hội ở Rio."]] },
      ], slides: [
        { step: 1, images: [img("float-small"), img("float")], top: "Two floats", build: [["[who:The red float]", "xe màu đỏ"], ["[be:is]", "thì"], ["[key:bigger]", "lớn hơn"], ["[plain:than the blue float].", "xe màu xanh"]], vi: "Xe đỏ lớn hơn xe xanh." },
        { step: 1, top: "Short or long?", line: "[plain:big →] [key:bigger than]", line2: "[plain:exciting →] [key:more exciting than]", vi: "Từ ngắn: -er · Từ dài: more" },
        { step: 1, bad: "It’s more big than the blue float.", line: "[who:It|be:’s] [key:bigger] [plain:than the blue float].", vi: "big là từ ngắn → bigger." },
        { step: 2, image: img("new-orleans"), top: "Number one", build: [["[who:It|be:’s]", "đó là"], ["[key:the most famous]", "nổi tiếng nhất"], ["[plain:carnival]", "lễ hội hóa trang"], ["[plain:in the U.S.A.]", "ở nước Mỹ"]], vi: "Đó là lễ hội nổi tiếng nhất nước Mỹ." },
        { step: 2, top: "Special words", pair: ["good, better", "the best"], vi: "good → better → the best", say: "good. better. the best." },
        { step: 2, image: img("busy"), top: "y → i", line: "[plain:busy →] [key:the busiest]", vi: "Bỏ y, thêm -iest." },
        { step: 3, images: [img("new-orleans"), img("rio")], top: "The same", build: [["[who:It|be:’s]", "nó"], ["[key:as colorful as]", "rực rỡ như"], ["[plain:the carnival in Rio].", "lễ hội ở Rio"]], vi: "Nó rực rỡ như lễ hội ở Rio." },
        { step: 4, images: [img("new-orleans"), img("rio")], top: "Not the same", build: [["[who:New Orleans]", "New Orleans"], ["[be:isn’t]", "không"], ["[key:as big as]", "lớn bằng"], ["[plain:Rio].", "Rio"]], vi: "New Orleans không lớn bằng Rio." },
        { step: 4, bad: "It isn’t as bigger as Rio.", line: "[who:It] [be:isn’t] [key:as big as] [plain:Rio].", vi: "Sau as giữ nguyên tính từ." },
        { step: 1, image: img("expensive"), ask: { q: "[who:The gold mask] [be:is] [key:expensive / more expensive] [plain:than the paper mask].", a: "[who:The gold mask] [be:is] [key:more expensive] [plain:than the paper mask]." }, vi: "Chọn từ đúng.", aVi: "Mặt nạ vàng đắt hơn mặt nạ giấy." },
        { step: 2, image: img("exciting"), ask: { q: "[who:It|be:’s] [key:the ___] [plain:day of the year (exciting)].", a: "[who:It|be:’s] [key:the most exciting] [plain:day of the year]." }, vi: "Điền dạng đúng của exciting.", aVi: "Đó là ngày sôi động nhất trong năm." },
        { step: 3, image: img("colorful"), ask: { q: "[who:This float] [be:is] [key:as colorful ___] [plain:that one].", a: "[who:This float] [be:is] [key:as colorful as] [plain:that one]." }, vi: "Điền từ còn thiếu.", aVi: "Xe diễu hành này rực rỡ như xe kia." },
      ] },
      builder: {
        how: "Pick a word and a way to compare, then tap the sentence to hear it.", howVi: "Chọn một từ và một cách so sánh, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a word", labelVi: "Chọn từ", options: [
            { label: "big", image: img("float") }, { label: "long", image: img("dragon-float") },
            { label: "colorful", image: img("colorful") }, { label: "exciting", image: img("exciting") }] },
          { label: "How do they compare?", labelVi: "So sánh thế nào?", options: [
            { label: "-er / more … than" }, { label: "the -est / the most" }, { label: "as … as" }, { label: "not as … as" }] },
        ],
        rows: (() => {
          const forms = { big: ["bigger", "the biggest", "big"], long: ["longer", "the longest", "long"], colorful: ["more colorful", "the most colorful", "colorful"], exciting: ["more exciting", "the most exciting", "exciting"] };
          const vis = { big: ["lớn hơn", "lớn nhất", "lớn bằng", "không lớn bằng"], long: ["dài hơn", "dài nhất", "dài bằng", "không dài bằng"], colorful: ["rực rỡ hơn", "rực rỡ nhất", "rực rỡ như", "không rực rỡ bằng"], exciting: ["sôi động hơn", "sôi động nhất", "sôi động như", "không sôi động bằng"] };
          const rows = [];
          ["big", "long", "colorful", "exciting"].forEach((adj, i) => {
            const [er, est, base] = forms[adj], v = vis[adj];
            rows.push({ pick: [i, 0], q: `[who:The red float] [be:is] [key:${er}] [plain:than the blue float].`, qVi: `Xe màu đỏ ${v[0]} xe màu xanh.` });
            rows.push({ pick: [i, 1], q: `[who:The red float] [be:is] [key:${est}] [plain:in the parade].`, qVi: `Xe màu đỏ ${v[1]} trong cuộc diễu hành.` });
            rows.push({ pick: [i, 2], q: `[who:The red float] [be:is] [key:as ${base} as] [plain:the blue float].`, qVi: `Xe màu đỏ ${v[2]} xe màu xanh.` });
            rows.push({ pick: [i, 3], q: `[who:The blue float] [be:isn’t] [key:as ${base} as] [plain:the red float].`, qVi: `Xe màu xanh ${v[3]} xe màu đỏ.` });
          });
          return rows;
        })(),
        legend: [["who", "the things"], ["be", "is / isn’t"], ["key", "the compare words"], ["plain", "the rest"]],
      },
      oops: { wrong: "It’s the most best time to visit.", right: "It’s the best time to visit.", tip: "good → better → the best. Don’t add most.", tipVi: "good → better → the best. Không thêm most." },
    },

    /* ---------- Lesson 4 · too and enough (page 31) ---------- */
    {
      id: "4", title: "Too loud, not tall enough", titleVi: "Quá to, không đủ cao", sub: "Professor Chip helps: too + adjective, not … enough", subVi: "Giáo sư Chip giúp đỡ: too + tính từ, not … enough",
      stop: img("professor-chip"), page: 31,
      words: [
        w("too loud", "quá to", "too-loud", "The music is too loud!", "Nhạc to quá!", { tag: "sound" }),
        w("too dark", "quá tối", "too-dark", "It’s too dark now. I can’t see.", "Bây giờ tối quá. Mình không nhìn thấy.", { tag: "describe" }),
        w("not enough light", "không đủ ánh sáng", "not-enough-light", "There isn’t enough light in here.", "Ở đây không đủ ánh sáng.", { tag: "describe", say: "not enough light" }),
        w("not tall enough", "không đủ cao", "not-tall-enough", "I’m not tall enough to see the parade.", "Mình không đủ cao để xem diễu hành.", { tag: "people" }),
        w("too heavy", "quá nặng", "too-heavy", "This box is too heavy for me.", "Cái hộp này nặng quá với mình.", { tag: "describe" }),
        w("too fast", "quá nhanh", "too-fast", "The dancers moved too fast.", "Các vũ công di chuyển quá nhanh.", { tag: "people" }),
      ],
      grammar: { title: "too and enough", titleVi: "too và enough", steps: [
        { step: "Step 1 · too · quá", title: "too + adjective", titleVi: "too + tính từ", formula: "It + is + too + adjective",
          arrows: [["loud", "too loud", "Nhiều hơn mức cần → too + tính từ."], ["too loud", "The music is too loud!", "Đây là vấn đề → không tốt."]],
          en: "too means more than you want. It’s a problem.", vi: "too nghĩa là nhiều hơn mức mình muốn. Đó là vấn đề.", image: img("too-loud"),
          examples: [["The music is too loud!", "Nhạc to quá!"], ["It’s too dark now.", "Bây giờ tối quá."]] },
        { step: "Step 2 · not … enough · không đủ", title: "not + adjective + enough", titleVi: "not + tính từ + enough", formula: "I + am not + adjective + enough",
          arrows: [["tall", "tall enough", "enough đứng SAU tính từ."], ["I’m tall enough.", "I’m not tall enough.", "Thêm not → chưa đủ, còn thiếu."]],
          en: "not … enough means less than you need.", vi: "not … enough nghĩa là ít hơn mức cần.", image: img("not-tall-enough"),
          examples: [["I’m not tall enough.", "Mình không đủ cao."], ["The cape isn’t long enough.", "Áo choàng không đủ dài."]] },
        { step: "Step 3 · enough + noun · đủ + danh từ", title: "enough + noun", titleVi: "enough + danh từ", formula: "There isn’t + enough + noun",
          arrows: [["light", "enough light", "Với danh từ, enough đứng TRƯỚC."], ["enough light", "There isn’t enough light in here.", "Không đủ → There isn’t enough …"]],
          en: "Put enough before a noun.", vi: "Đặt enough trước danh từ.", image: img("not-enough-light"),
          examples: [["There isn’t enough light in here.", "Ở đây không đủ ánh sáng."], ["We have enough masks for everyone.", "Chúng mình có đủ mặt nạ cho mọi người."]] },
        { step: "Step 4 · to + verb · để làm gì", title: "too / enough + to + verb", titleVi: "too / enough + to + động từ", formula: "too + adjective / adjective + enough + to + verb",
          arrows: [["too dark", "too dark to see", "Thêm to + động từ để nói không làm được gì."], ["tall enough", "tall enough to see the parade", "Đủ … để làm gì."]],
          en: "Add to + verb to say what you can or can’t do.", vi: "Thêm to + động từ để nói việc làm được hay không làm được.", image: img("too-heavy"),
          examples: [["It’s too dark to see.", "Tối quá không nhìn thấy được."], ["Harry isn’t tall enough to see the parade.", "Harry không đủ cao để xem diễu hành."]] },
      ], slides: [
        { step: 1, image: img("too-loud"), top: "A problem", build: [["[who:The music]", "tiếng nhạc"], ["[be:is]", "thì"], ["[ask:too]", "quá"], ["[key:loud]!", "to"]], vi: "Nhạc to quá!" },
        { step: 1, image: img("too-dark"), top: "too + …", line: "[who:It|be:’s] [ask:too] [key:dark] [plain:now].", vi: "Bây giờ tối quá." },
        { step: 2, image: img("not-tall-enough"), top: "Not enough", build: [["[who:I|be:’m]", "mình"], ["[be:not]", "không"], ["[key:tall]", "cao"], ["[ask:enough].", "đủ"]], vi: "Mình không đủ cao." },
        { step: 2, bad: "I’m not enough tall.", line: "[who:I|be:’m] [be:not] [key:tall] [ask:enough].", vi: "enough đứng sau tính từ." },
        { step: 3, image: img("not-enough-light"), top: "enough + noun", build: [["[who:There]", "có"], ["[be:isn’t]", "không"], ["[ask:enough]", "đủ"], ["[key:light]", "ánh sáng"], ["[plain:in here].", "ở đây"]], vi: "Ở đây không đủ ánh sáng." },
        { step: 3, top: "Where is enough?", line: "[key:tall] [ask:enough]", line2: "[ask:enough] [key:light]", vi: "Tính từ + enough · enough + danh từ" },
        { step: 4, image: img("too-heavy"), top: "to + verb", build: [["[who:It|be:’s]", "nó"], ["[ask:too]", "quá"], ["[key:heavy]", "nặng"], ["[plain:to lift].", "để nhấc lên"]], vi: "Nó nặng quá, không nhấc lên được." },
        { step: 1, image: img("too-fast"), ask: { q: "[who:The dancers] [be:moved] [ask:___] [key:fast]. [plain:Harry couldn’t follow them.]", a: "[who:The dancers] [be:moved] [ask:too] [key:fast]." }, vi: "Điền too hay enough?", aVi: "Các vũ công đi quá nhanh." },
        { step: 2, image: img("cape"), ask: { q: "[who:The cape] [be:isn’t] [key:long] [ask:___].", a: "[who:The cape] [be:isn’t] [key:long] [ask:enough]." }, vi: "Điền too hay enough?", aVi: "Áo choàng không đủ dài." },
        { step: 3, image: img("mask"), ask: { q: "[who:We] [be:have] [ask:enough / too] [key:masks] [plain:for everyone].", a: "[who:We] [be:have] [ask:enough] [key:masks] [plain:for everyone]." }, vi: "Chọn từ đúng.", aVi: "Chúng mình có đủ mặt nạ cho mọi người." },
      ] },
      builder: {
        meter: true,
        how: "Pick a thing, then set the meter: not enough, just right or too much. Tap the sentence to hear it.", howVi: "Chọn một thứ, rồi chọn mức: chưa đủ, vừa đủ hay quá nhiều. Chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a thing", labelVi: "Chọn một thứ", options: [
            { label: "the music", image: img("speakers") }, { label: "the cape", image: img("cape") },
            { label: "the light", image: img("not-enough-light") }, { label: "the costume", image: img("costume") }] },
          { label: "How much?", labelVi: "Mức độ thế nào?", options: [{ label: "not enough" }, { label: "just right" }, { label: "too much" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[who:The music] [be:isn’t] [key:loud] [ask:enough].", qVi: "Nhạc không đủ to.", tag: "not enough" },
          { pick: [0, 1], q: "[who:The music] [be:is] [key:loud] [ask:enough].", qVi: "Nhạc đủ to rồi.", tag: "just right" },
          { pick: [0, 2], q: "[who:The music] [be:is] [ask:too] [key:loud]!", qVi: "Nhạc to quá!", tag: "too much" },
          { pick: [1, 0], q: "[who:The cape] [be:isn’t] [key:long] [ask:enough].", qVi: "Áo choàng không đủ dài.", tag: "not enough" },
          { pick: [1, 1], q: "[who:The cape] [be:is] [key:long] [ask:enough].", qVi: "Áo choàng đủ dài rồi.", tag: "just right" },
          { pick: [1, 2], q: "[who:The cape] [be:is] [ask:too] [key:long]!", qVi: "Áo choàng dài quá!", tag: "too much" },
          { pick: [2, 0], q: "[who:There] [be:isn’t] [ask:enough] [key:light].", qVi: "Không đủ ánh sáng.", tag: "not enough" },
          { pick: [2, 1], q: "[who:There] [be:is] [ask:enough] [key:light] [plain:now].", qVi: "Bây giờ đủ ánh sáng rồi.", tag: "just right" },
          { pick: [2, 2], q: "[who:The light] [be:is] [ask:too] [key:bright]!", qVi: "Đèn chói quá!", tag: "too much" },
          { pick: [3, 0], q: "[who:The costume] [be:isn’t] [key:big] [ask:enough].", qVi: "Bộ trang phục không đủ rộng.", tag: "not enough" },
          { pick: [3, 1], q: "[who:The costume] [be:is] [key:big] [ask:enough].", qVi: "Bộ trang phục đủ rộng rồi.", tag: "just right" },
          { pick: [3, 2], q: "[who:The costume] [be:is] [ask:too] [key:big]!", qVi: "Bộ trang phục rộng quá!", tag: "too much" },
        ],
        legend: [["ask", "too / enough"], ["key", "adjective or noun"], ["be", "is / isn’t"], ["who", "the thing"]],
      },
      oops: { wrong: "The music is enough loud.", right: "The music is loud enough.", tip: "enough comes after the adjective.", tipVi: "enough đứng sau tính từ." },
    },

    /* ---------- Lesson 5 · Reading and listening: Lost at the parade (pages 32–33) ---------- */
    {
      id: "5", title: "Lost at the parade", titleVi: "Lạc ở cuộc diễu hành", sub: "Read about Harry, then talk about costumes", subVi: "Đọc truyện về Harry, rồi nói về trang phục hóa trang",
      stop: img("story-3"), page: "32–33",
      story,
      words: [
        w("costume", "trang phục hóa trang", "costume", "Harry had a superhero costume.", "Harry có bộ đồ siêu anh hùng.", { tag: "wear" }),
        w("cape", "áo choàng", "cape", "His costume had a long red cape.", "Bộ đồ của cậu có áo choàng đỏ dài.", { tag: "wear" }),
        w("superhero", "siêu anh hùng", "superhero", "I’m dressed up as a superhero.", "Mình hóa trang thành siêu anh hùng.", { tag: "people" }),
        w("pop star", "ngôi sao nhạc pop", "pop-star", "Emily was dressed up as a pop star.", "Emily hóa trang thành ngôi sao nhạc pop.", { tag: "people" }),
        w("stage", "sân khấu", "stage", "He wasn’t on a stage. He was on a float!", "Cậu không ở trên sân khấu. Cậu ở trên xe diễu hành!", { tag: "party" }),
        w("get lost", "bị lạc", "get-lost", "Stay with me. Don’t get lost!", "Ở cạnh mình nhé. Đừng để bị lạc!", { tag: "action" }),
      ],
      grammar: { kind: "talk", title: "Talk about the story", titleVi: "Nói về câu chuyện", steps: [
        { step: "Step 1 · Dress up · Hóa trang", title: "dressed up as", titleVi: "hóa trang thành", formula: "person + was dressed up as + a + character",
          arrows: [["a pop star", "as a pop star", "Hóa trang thành ai → as + a + nhân vật."], ["as a pop star", "Emily was dressed up as a pop star.", "Chuyện đã qua → was."]],
          en: "Say who someone looked like in their costume.", vi: "Nói ai đó hóa trang thành nhân vật gì.", image: img("pop-star"),
          examples: [["Emily was dressed up as a pop star.", "Emily hóa trang thành ngôi sao nhạc pop."], ["I’m dressed up as a superhero.", "Mình hóa trang thành siêu anh hùng."]] },
        { step: "Step 2 · tried · cố gắng", title: "tried to …, but …", titleVi: "cố …, nhưng …", formula: "person + tried to + verb + , but + problem",
          arrows: [["push", "tried to push", "Cố làm gì → tried to + động từ."], ["tried to push", "Harry tried to push through the crowd, but the dancers moved too fast.", "but nối với điều không như ý."]],
          en: "Use tried to …, but … when something goes wrong.", vi: "Dùng tried to …, but … khi việc không thành.", image: img("story-2"),
          examples: [["Harry tried to push through the crowd, but the dancers moved too fast.", "Harry cố chen qua đám đông, nhưng các vũ công đi quá nhanh."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Where have you been?", titleVi: "Con đã ở đâu?", formula: "Where + have + you + been?",
          arrows: [["Where are you?", "Where have you been?", "Hỏi về khoảng thời gian vừa qua → have been."]],
          en: "Ask this when someone comes back after a long time.", vi: "Hỏi câu này khi ai đó quay lại sau một lúc lâu.", image: img("story-5"),
          examples: [["Where have you been?", "Con đã ở đâu vậy?"], ["I don’t know!", "Con không biết!"]] },
      ], slides: [
        { step: 1, image: img("pop-star"), top: "Dress up", build: [["[who:Emily]", "Emily"], ["[be:was]", "đã"], ["[key:dressed up as]", "hóa trang thành"], ["[plain:a pop star].", "ngôi sao nhạc pop"]], vi: "Emily hóa trang thành ngôi sao nhạc pop." },
        { step: 1, image: img("superhero"), top: "Me!", line: "[who:I|be:’m] [key:dressed up as] [plain:a superhero].", vi: "Mình hóa trang thành siêu anh hùng." },
        { step: 2, image: img("story-2"), top: "It went wrong", build: [["[who:Harry]", "Harry"], ["[key:tried to push]", "cố chen"], ["[plain:through the crowd],", "qua đám đông"], ["[ask:but]", "nhưng"], ["[plain:the dancers moved too fast].", "các vũ công đi quá nhanh"]], vi: "Harry cố chen qua đám đông, nhưng các vũ công đi quá nhanh." },
        { step: 3, image: img("story-5"), top: "Mom asks", line: "[ask:Where] [be:have] [who:you] [key:been]?", vi: "Con đã ở đâu vậy?" },
        { step: 1, image: img("costume"), ask: { q: "[ask:What] [be:are] [who:you] [key:dressed up as]?", a: "[who:I|be:’m] [key:dressed up as] [plain:a superhero]." }, vi: "Bạn hóa trang thành gì?", aVi: "Mình hóa trang thành siêu anh hùng." },
        { step: 2, image: img("story-3"), ask: { q: "[ask:Where] [be:was] [who:Harry]? [plain:On a stage?]", a: "[plain:No.] [who:He] [be:was] [key:on a float]." }, vi: "Harry ở đâu? Trên sân khấu à?", aVi: "Không. Cậu ở trên xe diễu hành." },
      ] },
      oops: { wrong: "Emily was dressed up like a pop star.", right: "Emily was dressed up as a pop star.", tip: "dressed up as + who you are in the costume.", tipVi: "dressed up as + nhân vật mình hóa trang." },
    },

    /* ---------- Lesson 6 · Writing: story beginnings and endings (pages 34–35) ---------- */
    {
      id: "6", title: "Begin and end a story", titleVi: "Mở đầu và kết thúc truyện", sub: "Liam’s parade costume: how a story starts and how it ends", subVi: "Bộ trang phục diễu hành của Liam: truyện mở đầu và kết thúc thế nào",
      stop: img("liam-store"), page: "34–35",
      words: [
        w("costume store", "cửa hàng trang phục", "liam-store", "Liam was outside the costume store.", "Liam đứng bên ngoài cửa hàng trang phục.", { tag: "place" }),
        w("firefighter", "lính cứu hỏa", "firefighter", "There was a firefighter costume in the window.", "Có một bộ đồ lính cứu hỏa trong cửa sổ trưng bày.", { tag: "people" }),
        w("a label", "nhãn, tem", "label", "A label on the costume said “SOLD”.", "Tấm nhãn trên bộ đồ ghi “ĐÃ BÁN”.", { tag: "wear" }),
        w("too late", "quá muộn", "too-late", "Liam wanted the costume, but it was too late.", "Liam muốn bộ đồ đó, nhưng đã quá muộn.", { tag: "describe" }),
        w("a note", "mẩu giấy nhắn", "note", "There was a note: “To Liam, from Mom and Dad.”", "Có một mẩu giấy: “Gửi Liam, từ bố mẹ.”", { tag: "story" }),
        w("hug", "ôm", "hug", "He hugged his mom and dad.", "Cậu ôm bố mẹ.", { tag: "action" }),
      ],
      grammar: { kind: "talk", title: "Story beginnings and endings", titleVi: "Mở đầu và kết thúc truyện", steps: [
        { step: "Step 1 · When, where · Khi nào, ở đâu", title: "The beginning: when and where", titleVi: "Mở đầu: khi nào, ở đâu", formula: "It was + time + . + person + was + place",
          arrows: [["the day before the parade", "It was the day before the parade.", "Mở đầu nói thời gian."], ["Liam", "Liam was outside the costume store.", "Rồi nói nhân vật ở đâu."]],
          en: "A beginning says when, where and who.", vi: "Phần mở đầu nói khi nào, ở đâu và có ai.", image: img("liam-store"),
          examples: [["It was the day before the parade.", "Đó là ngày trước cuộc diễu hành."], ["Liam was outside the costume store.", "Liam đứng bên ngoài cửa hàng trang phục."]] },
        { step: "Step 2 · Feel, want · Cảm xúc", title: "The beginning: what they want or feel", titleVi: "Mở đầu: nhân vật muốn gì, cảm thấy gì", formula: "person + wanted + thing + , but + problem",
          arrows: [["wanted the costume", "Liam wanted the costume, but it was too late.", "Nói điều nhân vật muốn và vấn đề."]],
          en: "Say what the character is doing, thinking or feeling.", vi: "Nói nhân vật đang làm gì, nghĩ gì hoặc cảm thấy gì.", image: img("too-late"),
          examples: [["Liam wanted the costume, but it was too late.", "Liam muốn bộ đồ đó, nhưng đã quá muộn."]] },
        { step: "Step 3 · The end · Kết thúc", title: "The ending: what happens in the end", titleVi: "Kết thúc: cuối cùng chuyện gì xảy ra", formula: "person + did + thing + and + did + thing",
          arrows: [["put on the costume", "He put on the costume and ran downstairs.", "Kết thúc nói việc cuối cùng."], ["happy", "“You’re the best parents in the world!”", "Thường kết bằng cảm xúc vui hoặc bài học."]],
          en: "An ending says what happens in the end.", vi: "Phần kết thúc nói cuối cùng chuyện gì xảy ra.", image: img("hug"),
          examples: [["He put on the costume and ran downstairs.", "Cậu mặc bộ đồ và chạy xuống nhà."], ["“You’re the best parents in the world!” he said.", "“Bố mẹ là bố mẹ tuyệt nhất thế giới!” cậu nói."]] },
      ], slides: [
        { step: 1, image: img("liam-store"), top: "Start: when?", build: [["[who:It]", "đó"], ["[be:was]", "là"], ["[key:the day before the parade].", "ngày trước cuộc diễu hành"]], vi: "Đó là ngày trước cuộc diễu hành." },
        { step: 1, image: img("liam-store"), top: "Start: where?", line: "[who:Liam] [be:was] [key:outside the costume store].", vi: "Liam đứng bên ngoài cửa hàng trang phục." },
        { step: 2, image: img("too-late"), top: "Start: want", build: [["[who:Liam]", "Liam"], ["[key:wanted the costume],", "muốn bộ đồ"], ["[ask:but]", "nhưng"], ["[plain:it was too late].", "đã quá muộn"]], vi: "Liam muốn bộ đồ, nhưng đã quá muộn." },
        { step: 3, image: img("hug"), top: "The end", build: [["[who:He]", "cậu"], ["[key:put on the costume]", "mặc bộ đồ"], ["[ask:and]", "và"], ["[key:ran downstairs].", "chạy xuống nhà"]], vi: "Cậu mặc bộ đồ và chạy xuống nhà." },
        { step: 1, ask: { q: "[plain:It was a rainy Saturday afternoon.] [ask:Beginning or ending?]", a: "[key:Beginning]: [plain:it says when.]" }, vi: "Mở đầu hay kết thúc?", aVi: "Mở đầu: câu này nói thời gian." },
        { step: 3, ask: { q: "[plain:Lucy ran home to tell her parents about her day.] [ask:Beginning or ending?]", a: "[key:Ending]: [plain:it says what happens in the end.]" }, vi: "Mở đầu hay kết thúc?", aVi: "Kết thúc: câu này nói cuối cùng chuyện gì xảy ra." },
      ] },
      writing: {
        title: "Liam’s parade costume", titleVi: "Bộ trang phục diễu hành của Liam",
        parts: [
          { kind: "Beginning", kindVi: "Mở đầu", image: img("liam-store"), text: "It was the day before the parade. Liam was outside the costume store. There was a wonderful firefighter costume in the window. Liam wanted the costume, but it was too late. A label on it said “SOLD”.", vi: "Đó là ngày trước cuộc diễu hành. Liam đứng ngoài cửa hàng trang phục. Trong cửa sổ có một bộ đồ lính cứu hỏa tuyệt đẹp. Liam muốn bộ đồ đó, nhưng đã quá muộn. Tấm nhãn ghi “ĐÃ BÁN”." },
          { kind: "Middle", kindVi: "Thân bài", image: img("liam-home"), text: "At home, Liam made a parade costume, but it wasn’t as good as the costume in the store. He hung it on his bedroom door.", vi: "Ở nhà, Liam tự làm một bộ đồ diễu hành, nhưng nó không đẹp bằng bộ đồ ở cửa hàng. Cậu treo nó lên cửa phòng ngủ." },
          { kind: "Ending", kindVi: "Kết thúc", image: img("hug"), text: "The next morning, the firefighter costume was on his door with a note: “To Liam, from Mom and Dad.” He put on the costume and ran downstairs. “You’re the best parents in the world!” he said.", vi: "Sáng hôm sau, bộ đồ lính cứu hỏa treo trên cửa cùng một mẩu giấy: “Gửi Liam, từ bố mẹ.” Cậu mặc bộ đồ và chạy xuống nhà. “Bố mẹ là bố mẹ tuyệt nhất thế giới!” cậu nói." },
        ],
        sort: [
          ["It was a rainy Saturday afternoon. Billy and Kate were sitting in the living room.", "B"],
          ["Lucy was very happy. She ran home to tell her parents all about her exciting day.", "E"],
          ["It was a warm day. Julie was reading in the yard.", "B"],
          ["The two brothers felt very pleased, but they decided to be more careful next time.", "E"],
        ],
      },
      oops: { right: "Beginning: when, where, who. Ending: what happens in the end.", rightVi: "Mở đầu: khi nào, ở đâu, có ai. Kết thúc: cuối cùng chuyện gì xảy ra.", tip: "Plan both before you write.", tipVi: "Lên ý cả hai phần trước khi viết." },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["1", 6], ["1", 7], ["5", 1], ["5", 2]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "A big decorated truck in a parade is a ___.", answer: "float", options: ["float", "mask", "stage"], image: "assets/img/float.webp", hint: "It moves down the street." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "People walk on long sticks. They are on ___.", answer: "stilts", options: ["stilts", "speakers", "floats"], image: "assets/img/stilts.webp", hint: "They look very tall." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Lots of people together in the street are a ___.", answer: "crowd", options: ["crowd", "dancer", "parade"], image: "assets/img/crowd.webp", hint: "Many, many people." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "You sing or talk into a ___.", answer: "microphone", options: ["microphone", "mask", "float"], image: "assets/img/microphone.webp", hint: "It makes your voice loud." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "The music comes out of the ___.", answer: "speakers", options: ["speakers", "stilts", "masks"], image: "assets/img/speakers.webp", hint: "They make sound." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "You wear a mask on your ___.", answer: "face", options: ["face", "feet", "hands"], image: "assets/img/mask.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "The ___ move to the music in the parade.", answer: "dancers", options: ["dancers", "speakers", "masks"], image: "assets/img/dancers.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "___ the float! It’s a big dragon.", answer: "Look at", options: ["Look at", "Look", "See at"], image: "assets/img/dragon-float.webp" },
    { id: "l1-09", lesson: "1", mode: "blank", prompt: "There are lots of people in the street. It’s a big ___. (đám đông)", answer: "crowd", image: "assets/img/crowd.webp", accept: ["crowd"] },
    { id: "l1-10", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Can you see the people on stilts?", words: ["Can", "you", "see", "the", "people", "on", "stilts?"], image: "assets/img/stilts.webp", hint: "Start with Can." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "The crowd ___ their hands for the dancers.", answer: "clap", options: ["clap", "plug", "decorate"], image: "assets/img/clap.webp", hint: "You do it with your hands." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "We shout “Hooray!” We ___.", answer: "cheer", options: ["cheer", "wave", "plug in"], image: "assets/img/cheer.webp", hint: "A happy shout." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "___ the speakers, please. We need music!", answer: "Plug in", options: ["Plug in", "Wave", "Clap"], image: "assets/img/plug-in.webp", hint: "The speakers need electricity." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Let’s ___ the float with flowers.", answer: "decorate", options: ["decorate", "decoration", "decorations"], image: "assets/img/decorate.webp", hint: "After Let’s, use the verb." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "The ___ are beautiful.", answer: "decorations", options: ["decorations", "decorate", "decorated"], image: "assets/img/decorations.webp", hint: "After The, use the noun." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "We celebrate the New Year. It’s a big ___.", answer: "celebration", options: ["celebration", "celebrating", "celebrate"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "You see a friend in the parade. What do you do with your hand?", answer: "wave", options: ["wave", "plug in", "cheer"], image: "assets/img/wave.webp" },
    { id: "l2-08", lesson: "2", mode: "blank", prompt: "Look at the beautiful flower ___ on the float! (decorate)", answer: "decorations", accept: ["decorations", "decoration"], image: "assets/img/decorations.webp" },
    { id: "l2-09", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s decorate the float.", words: ["Let’s", "decorate", "the", "float."], image: "assets/img/decorate.webp", hint: "Start with Let’s." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "The red float is ___ than the blue float.", answer: "bigger", options: ["bigger", "big", "the biggest"], image: "assets/img/float.webp", hint: "Two things: -er than." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "It’s the ___ famous carnival in the U.S.A.", answer: "most", options: ["most", "more", "as"], image: "assets/img/new-orleans.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "It’s as colorful ___ the carnival in Rio.", answer: "as", options: ["as", "than", "like"], image: "assets/img/rio.webp", hint: "as … as" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Rio’s carnival is bigger. The carnival in New Orleans ___ as big as the carnival in Rio.", answer: "isn’t", options: ["isn’t", "is", "not"], image: "assets/img/new-orleans.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "The ___ time is the last five days.", answer: "busiest", options: ["busiest", "busyest", "most busy"], image: "assets/img/busy.webp", hint: "busy: y → i, + est." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "It’s the ___ time to visit New Orleans!", answer: "best", options: ["best", "goodest", "most good"], image: "assets/img/carnival.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "This mask is ___ expensive than that one.", answer: "more", options: ["more", "most", "as"], image: "assets/img/expensive.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Tom is 140 cm. Ann is 140 cm. Tom is ___ Ann.", answer: "as tall as", options: ["as tall as", "taller than", "not as tall as"], image: "assets/img/stilts.webp" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "My bag is ___ than your bag. (big)", answer: "bigger", accept: ["bigger"], hint: "Look at “big”." },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "It is the most exciting day of the year.", words: ["It", "is", "the", "most", "exciting", "day", "of", "the", "year."], image: "assets/img/exciting.webp", hint: "Start with It." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "The music is ___ loud! Turn it down.", answer: "too", options: ["too", "enough", "as"], image: "assets/img/too-loud.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "I’m not tall ___ to see the parade.", answer: "enough", options: ["enough", "too", "as"], image: "assets/img/not-tall-enough.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "There isn’t ___ light in here.", answer: "enough", options: ["enough", "too", "as"], image: "assets/img/not-enough-light.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "It’s too ___ now. I can’t see.", answer: "dark", options: ["dark", "light", "bright"], image: "assets/img/too-dark.webp", hint: "You can’t see." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "This box is ___ heavy for me. I can’t lift it.", answer: "too", options: ["too", "enough", "not"], image: "assets/img/too-heavy.webp", hint: "More than you can lift." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "My cape isn’t long enough. What does it mean?", answer: "It’s too short.", options: ["It’s too short.", "It’s too long.", "It’s just right."], image: "assets/img/cape.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which one is right?", answer: "I’m not tall enough.", options: ["I’m not tall enough.", "I’m not enough tall.", "I’m not too tall enough."], hint: "tall + enough", image: "assets/img/not-tall-enough.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Harry couldn’t follow the dancers. They moved ___.", answer: "too fast", options: ["too fast", "fast enough", "enough fast"], image: "assets/img/too-fast.webp" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Everyone can have a mask. We have ___ masks. (đủ)", answer: "enough", image: "assets/img/mask.webp", accept: ["enough"] },
    { id: "l4-10", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The music is too loud.", words: ["The", "music", "is", "too", "loud."], image: "assets/img/too-loud.webp", hint: "Start with The music." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What was Harry dressed up as?", passage: "It was the sunniest day of the year. Harry and Emily were at the parade with Mom and Dad. Harry was a superhero with a long red cape. Emily was dressed up as a pop star.", answer: "a superhero", options: ["a superhero", "a pop star", "a dancer"], hint: "He had a long red cape." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What was Emily dressed up as?", passage: "It was the sunniest day of the year. Harry and Emily were at the parade with Mom and Dad. Harry was a superhero with a long red cape. Emily was dressed up as a pop star.", answer: "a pop star", options: ["a pop star", "a superhero", "a firefighter"], hint: "Read panel 1." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Why couldn’t Harry push through the crowd?", passage: "They waved at the floats. Then dancers and people on stilts came down the street. Harry tried to push through the crowd, but the dancers moved too fast.", answer: "The dancers moved too fast.", options: ["The dancers moved too fast.", "It was too dark.", "He was too tired."], hint: "Read the last sentence." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Where was Harry?", passage: "Suddenly, Harry started to move. He wasn’t on a stage. He was on a float!", answer: "on a float", options: ["on a float", "on a stage", "at home"], hint: "It started to move." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "How did Harry’s family hear him?", passage: "Harry picked up a microphone, and his voice came through the speakers. Harry: Hello! I’m Harry. Mom, Dad, Emily, where are you?", answer: "His voice came through the speakers.", options: ["His voice came through the speakers.", "He used a phone.", "He waved a flag."], hint: "He had a microphone." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What was the weather like?", passage: "It was the sunniest day of the year. Harry and Emily were at the parade with Mom and Dad. Harry was a superhero with a long red cape. Emily was dressed up as a pop star.", answer: "sunny", options: ["sunny", "rainy", "snowy"], hint: "Read the first sentence." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What did Harry’s cape look like?", passage: "It was the sunniest day of the year. Harry and Emily were at the parade with Mom and Dad. Harry was a superhero with a long red cape. Emily was dressed up as a pop star.", answer: "long and red", options: ["long and red", "long and blue", "short and red"], hint: "Find the word cape." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Mom said, “Where have you ___?”", answer: "been", options: ["been", "be", "was"] },
    { id: "l5-09", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Emily was dressed up as a pop star.", words: ["Emily", "was", "dressed", "up", "as", "a", "pop", "star."], image: "assets/img/pop-star.webp", hint: "Start with Emily." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Where was Liam?", passage: "It was the day before the parade. Liam was outside the costume store. There was a wonderful firefighter costume in the window.", answer: "outside the costume store", options: ["outside the costume store", "at the parade", "in his bedroom"] },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What costume did Liam want?", passage: "There was a wonderful firefighter costume in the window. Liam wanted the costume, but it was too late. A label on it said “SOLD”.", answer: "a firefighter costume", options: ["a firefighter costume", "a superhero costume", "a pop star costume"] },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Why couldn’t Liam buy the costume?", passage: "There was a wonderful firefighter costume in the window. Liam wanted the costume, but it was too late. A label on it said “SOLD”.", answer: "It was sold.", options: ["It was sold.", "It was too big.", "It was too expensive."] },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Who gave Liam the costume?", passage: "The next morning, the firefighter costume was on his door with a note: “To Liam, from Mom and Dad.”", answer: "Mom and Dad", options: ["Mom and Dad", "the store", "his friend"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "“It was a rainy Saturday afternoon.” Where does this go in a story?", answer: "at the beginning", options: ["at the beginning", "at the end"], hint: "It tells you when." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "“She ran home to tell her parents all about her exciting day.” Where does this go in a story?", answer: "at the end", options: ["at the end", "at the beginning"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Which costume was better?", passage: "At home, Liam made a parade costume, but it wasn’t as good as the costume in the store. He hung it on his bedroom door.", answer: "the costume in the store", options: ["the costume in the store", "Liam’s costume"], hint: "It wasn’t as good as …" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Which one is a good story beginning?", answer: "One sunny morning, Liam was at the store.", options: ["One sunny morning, Liam was at the store.", "He was happy to be home again.", "“You’re the best parents in the world!” he said."], image: "assets/img/liam-store.webp", hint: "Who? Where? When?" },
    { id: "l6-09", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It was the day before the parade.", words: ["It", "was", "the", "day", "before", "the", "parade."], image: "assets/img/liam-store.webp", hint: "Start with It." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one can you see in a parade?", answer: "a float", options: ["a float", "a kitchen", "a classroom"], image: "assets/img/parade.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "This float is as colorful ___ that one.", answer: "as", options: ["as", "than", "like"], image: "assets/img/colorful.webp", hint: "as … as" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "The music is too ___.", answer: "loud", options: ["loud", "enough", "more"], image: "assets/img/too-loud.webp", hint: "too + adjective." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "decorate → ___", answer: "decoration", options: ["decoration", "decorateion", "decorating"], image: "assets/img/decorations.webp", hint: "the noun" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Who picked up a microphone?", passage: "Harry picked up a microphone, and his voice came through the speakers. Harry: Hello! I’m Harry. Mom, Dad, Emily, where are you?", answer: "Harry", options: ["Harry", "Emily", "Mom"], hint: "Read the first sentence." },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "It is the best party ever!", words: ["It", "is", "the", "best", "party", "ever!"], image: "assets/img/hero.webp", hint: "Start with It." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff5-unit3-float-parade", title: "Float Parade", titleWords: ["Float", "Parade"], course: "Family and Friends 5 · Unit 3", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "a street parade for “The best party ever!”: the child rides along the parade route, one decorated float per lesson, and builds the whole parade at the end",
      navigation: "a road along the bottom of the screen with a convoy of floats on wheels, one per lesson, each float filling with confetti as its words are heard; then the grand finale, the ticket booth and the games",
      signature: "words as round pin badges on ribbons; a comparing machine with a red float and a blue float; a too-or-enough meter; the grand finale rolls ten floats into the parade line, one per right answer",
      fonts: ["Sigmar", "Baloo Bhaijaan 2", "Pangolin"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["bunting", "floats on wheels", "pin badges", "confetti", "parade road"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A sunny street parade with decorated floats, dancers in masks, people on stilts and a cheering crowd, with the four friends waving from a float",
      line: "Ride six floats, collect the badges and build the best parade ever.", lineVi: "Đi qua sáu xe diễu hành, sưu tầm huy hiệu và dựng nên cuộc diễu hành tuyệt nhất.", start: "Join the parade", focus: "50% 45%" },
    guide: { name: "Chip", image: img("chip"), alt: "Chip, a small round robot, waving a parade flag",
      hello: "Beep! I’m Chip. The parade needs ten floats. Answer a question to roll each float onto the street!", helloVi: "Bíp! Mình là Chip. Cuộc diễu hành cần mười xe. Trả lời đúng để đưa từng xe ra phố nhé!" },
    lessons,
    final: {
      intro: "The street is ready, but the parade is empty. Every right answer rolls a float onto the road.",
      introVi: "Con phố đã sẵn sàng, nhưng chưa có xe diễu hành nào. Mỗi câu trả lời đúng đưa một xe ra đường.",
      summary: [
        { lesson: "Parade words", lessonVi: "Từ vựng diễu hành", cue: "Look at the float!", cueVi: "Nhìn xe diễu hành kìa!", reply: "There are lots of dancers on it.", replyVi: "Trên đó có rất nhiều vũ công.", key: "Look at the …! · There are lots of …", keyVi: "Look at the …! · There are lots of …" },
        { lesson: "Clap, cheer and decorate", lessonVi: "Vỗ tay, reo hò và trang trí", cue: "Let’s decorate the float.", cueVi: "Cùng trang trí xe diễu hành nào.", reply: "The decorations are beautiful!", replyVi: "Đồ trang trí đẹp quá!", key: "decorate → decoration", keyVi: "động từ bỏ e + ion → danh từ" },
        { lesson: "Bigger, best, as big as", lessonVi: "Lớn hơn, tốt nhất, lớn bằng", cue: "Is it as big as the carnival in Rio?", cueVi: "Nó có lớn bằng lễ hội ở Rio không?", reply: "No, it isn’t, but it’s the most famous carnival in the U.S.A.", replyVi: "Không, nhưng đó là lễ hội nổi tiếng nhất nước Mỹ.", key: "-er than · the -est · as … as", keyVi: "-er than · the -est · as … as" },
        { lesson: "Too loud, not tall enough", lessonVi: "Quá to, không đủ cao", cue: "Can you see the parade?", cueVi: "Bạn có thấy cuộc diễu hành không?", reply: "No, I’m not tall enough.", replyVi: "Không, mình không đủ cao.", key: "too + adj · adj + enough · enough + noun", keyVi: "too + tính từ · tính từ + enough · enough + danh từ" },
        { lesson: "Lost at the parade", lessonVi: "Lạc ở cuộc diễu hành", cue: "What were you dressed up as?", cueVi: "Bạn đã hóa trang thành gì?", reply: "I was dressed up as a superhero.", replyVi: "Mình hóa trang thành siêu anh hùng.", key: "dressed up as + a …", keyVi: "dressed up as + nhân vật" },
        { lesson: "Begin and end a story", lessonVi: "Mở đầu và kết thúc truyện", cue: "How does your story begin?", cueVi: "Truyện của bạn mở đầu thế nào?", reply: "It was the day before the parade.", replyVi: "Đó là ngày trước cuộc diễu hành.", key: "beginning: when, where, who · ending: what happens", keyVi: "mở đầu: khi nào, ở đâu, ai · kết thúc: chuyện gì xảy ra" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "road",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} floats in the parade", boardVi: "Đã có {n}/{total} xe diễu hành",
      got: "A new float joins the parade: {word}!", gotVi: "Thêm một xe diễu hành: {vi}!",
      all: "All ten floats are on the street. The best parade ever!", allVi: "Cả mười xe đã ra phố. Cuộc diễu hành tuyệt nhất!",
      some: "Keep going: more floats are waiting.", someVi: "Tiếp tục nào: còn xe đang chờ.",
      again: "Start a new parade", againVi: "Bắt đầu cuộc diễu hành mới",
      how: "Answer the question. A right answer rolls the next float onto the road.",
      finish: "The whole street is cheering!", cheerAll: "Parade star!", cheerSome: "Nice float!",
    },
    questions: QUESTIONS,
  };
})();
