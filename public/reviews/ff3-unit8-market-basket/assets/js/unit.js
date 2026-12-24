/* Market Basket, Family and Friends 3 Unit 8 “I’d like a melon!” (Student Book pages 64–71, Science Time included).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/market.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one.
   Source: American Family and Friends 3, 2nd edition, Student Book. The story, song, chant and recipe lines are the book's. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one product card: word, Vietnamese, picture, model sentence, its Vietnamese, extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#5c3d00", accent1: "#f9a03f", accent2: "#4f7f1b", accent3: "#f78fb3", accent4: "#3949ab", paper: "#fffaf0", ink: "#2a1a14" };

  const story = {
    title: "I’d like a melon!", titleVi: "Mình muốn một quả dưa!", right: ["Max", "Mom"],
    panels: [
      { image: img("story-1"), alt: "Amy and Max walk into a big supermarket with a shopping cart", lines: [
        ["Amy", "Wow! This is a big supermarket!", "Ồ! Siêu thị này to quá!"],
        ["Max", "I like shopping at the supermarket. Mom and I come here every week.", "Mình thích đi siêu thị. Mẹ và mình đến đây mỗi tuần."]] },
      { image: img("story-2"), alt: "Mom holds a shopping list; Amy points at the bread", lines: [
        ["Mom", "We need a lot of things today. Can you help me, please?", "Hôm nay chúng ta cần nhiều thứ lắm. Các con giúp mẹ nhé?"],
        ["Amy", "Sure.", "Dạ được ạ."],
        ["Mom", "We need some noodles and some bread.", "Chúng ta cần ít mì và ít bánh mì."],
        ["Amy", "The bread is over there.", "Bánh mì ở đằng kia ạ."]] },
      { image: img("story-3"), alt: "Max puts onions in the cart; Amy looks at a tall stack of melons", lines: [
        ["Mom", "Can you get me some onions and a cucumber, please?", "Con lấy giúp mẹ ít hành tây và một quả dưa leo nhé?"],
        ["Max", "OK.", "Dạ."],
        ["Amy", "Oh, there are melons, too. I’d like a melon.", "Ồ, có cả dưa nữa. Mình muốn một quả dưa."]] },
      { image: img("story-4"), alt: "Amy pulls a melon from the bottom of the stack and the melons roll away", lines: [
        ["Max", "No, Amy! Don’t take that melon! Take one from the top!", "Không, Amy! Đừng lấy quả dưa đó! Lấy quả ở trên cùng ấy!"],
        ["Amy", "Oh, no! Sorry!", "Ôi không! Xin lỗi!"]] },
    ],
  };

  const lessons = [
    /* ---------- Aisle 1 · Words and story (page 64) ---------- */
    {
      id: "1", title: "At the supermarket", titleVi: "Ở siêu thị", sub: "Eight food words, and Amy wants a melon", subVi: "Tám từ đồ ăn, và Amy muốn một quả dưa",
      page: 64, stop: img("story-1"), cols: 4,
      words: [
        w("noodles", "mì", "noodles", "We need some noodles.", "Chúng ta cần ít mì."),
        w("bread", "bánh mì", "bread", "The bread is over there.", "Bánh mì ở đằng kia."),
        w("cereal", "ngũ cốc ăn sáng", "cereal", "I’d like some cereal.", "Mình muốn ít ngũ cốc."),
        w("meat", "thịt", "meat", "We need some meat.", "Chúng ta cần ít thịt."),
        w("cucumber", "dưa leo", "cucumber", "Can you get me a cucumber, please?", "Con lấy giúp mẹ một quả dưa leo nhé?"),
        w("onion", "hành tây", "onion", "Can you get me some onions, please?", "Con lấy giúp mẹ ít hành tây nhé?"),
        w("lemon", "chanh vàng", "lemon", "I’d like a lemon.", "Mình muốn một quả chanh."),
        w("melon", "dưa lưới", "melon", "I’d like a melon.", "Mình muốn một quả dưa."),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Help · Nhờ giúp", title: "Ask for help", titleVi: "Nhờ ai đó giúp", formula: "Can you + get me + some onions + please? → Sure. / OK.",
          arrows: [["Get me some onions.", "Can you get me some onions, please?", "Thêm Can you … please? cho lịch sự."], ["Can you help me?", "Sure.", "Đồng ý giúp: Sure. hoặc OK."]],
          en: "Ask nicely with Can you … please?", vi: "Nhờ lịch sự bằng Can you … please?", image: img("story-2"),
          examples: [["Can you help me, please?", "Các con giúp mẹ nhé?"], ["Can you get me some onions and a cucumber, please?", "Con lấy giúp mẹ ít hành tây và một quả dưa leo nhé?"]] },
        { step: "Step 2 · Want · Muốn", title: "Say what you want", titleVi: "Nói điều mình muốn", formula: "I’d like + a melon",
          arrows: [["I want a melon.", "I’d like a melon.", "I’d like lịch sự hơn I want."], ["melon", "a melon", "Một quả → thêm a."]],
          en: "Say I’d like … for things you want.", vi: "Nói I’d like … khi muốn một thứ gì.", image: img("story-3"),
          examples: [["I’d like a melon.", "Mình muốn một quả dưa."]] },
        { step: "Step 3 · Stop! · Đừng!", title: "Tell a friend to stop", titleVi: "Bảo bạn đừng làm", formula: "Don’t + take + that melon! → Take + one + from the top!",
          arrows: [["Take that melon!", "Don’t take that melon!", "Thêm Don’t ở đầu → bảo đừng làm."], ["that melon", "one from the top", "Chỉ cho bạn cách làm đúng."]],
          en: "Don’t … tells someone to stop.", vi: "Don’t … dùng để bảo ai đó đừng làm.", image: img("story-4"),
          examples: [["Don’t take that melon!", "Đừng lấy quả dưa đó!"], ["Take one from the top!", "Lấy quả ở trên cùng ấy!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "Ask nicely", build: [["[be:Can]", "có thể"], ["[who:you]", "con"], ["[key:help]", "giúp"], ["[plain:me,]", "mẹ"], ["[plain:please]?", "nhé"]], vi: "Các con giúp mẹ nhé?" },
        { step: 1, image: img("onion"), top: "Get me …", line: "[be:Can] [who:you] [key:get me] [plain:some onions,] [plain:please]?", vi: "Con lấy giúp mẹ ít hành tây nhé?" },
        { step: 1, top: "Say yes", pair: ["Sure.", "OK."], vi: "Đồng ý giúp: Sure. hoặc OK.", say: "Sure. OK." },
        { step: 2, image: img("melon"), top: "I want …", build: [["[who:I]", "mình"], ["[be:’d like]", "muốn"], ["[plain:a melon].", "một quả dưa"]], vi: "Mình muốn một quả dưa." },
        { step: 2, top: "Short and long", pair: ["I’d like", "I would like"], vi: "I’d like là cách viết ngắn của I would like.", say: "I’d like. I would like." },
        { step: 3, image: img("story-4"), top: "Stop!", build: [["[key:Don’t]", "đừng"], ["[be:take]", "lấy"], ["[plain:that melon]!", "quả dưa đó"]], vi: "Đừng lấy quả dưa đó!" },
        { step: 3, image: img("story-4"), top: "Do this", line: "[be:Take] [plain:one] [key:from the top]!", vi: "Lấy quả ở trên cùng ấy!" },
        { step: 2, image: img("lemon"), ask: { q: "[ask:What] [be:would] [who:you] [key:like]?", a: "[who:I] [be:’d like] [plain:a lemon]." }, vi: "Bạn muốn gì?", aVi: "Mình muốn một quả chanh." },
      ] },
      oops: { wrong: "Take that melon from the bottom!", right: "Take one from the top!", tip: "Take the top melon, or they all fall down.", tipVi: "Lấy quả trên cùng, không thì cả chồng dưa sẽ đổ." },
    },

    /* ---------- Aisle 2 · a, an, some (page 65) ---------- */
    {
      id: "2", title: "a, an, or some?", titleVi: "a, an hay some?", sub: "Countable and uncountable nouns, Would you like …?", subVi: "Danh từ đếm được và không đếm được, Would you like …?",
      page: 65, stop: img("some-melons"), cols: 4,
      words: [
        w("an apple", "một quả táo", "apple", "Would you like an apple?", "Bạn có muốn một quả táo không?", { zoom: [50, 22, 2.2] }),
        w("an egg", "một quả trứng", "egg", "I’d like an egg.", "Mình muốn một quả trứng.", { zoom: [50, 25, 2.2] }),
        w("an orange", "một quả cam", "orange", "She would like an orange.", "Bạn ấy muốn một quả cam.", { zoom: [50, 25, 2.2] }),
        w("a banana", "một quả chuối", "banana", "Would you like a banana? No, thanks.", "Bạn có muốn một quả chuối không? Không, cảm ơn.", { zoom: [18, 25, 2.2] }),
        w("some bread", "ít bánh mì", "bread-slices", "I’d like some bread.", "Mình muốn ít bánh mì.", { zoom: [38, 62, 2.2] }),
        w("some rice", "ít cơm", "rice", "We’d like some rice.", "Chúng mình muốn ít cơm.", { zoom: [55, 22, 2.4] }),
        w("some water", "ít nước", "water", "Would you like some water?", "Bạn có muốn ít nước không?", { zoom: [55, 35, 2] }),
        w("some salad", "ít rau trộn", "salad", "I’d like some salad, please.", "Cho mình ít rau trộn nhé.", { zoom: [55, 35, 2.2] }),
      ],
      grammar: { title: "a, an, some", titleVi: "a, an, some", steps: [
        { step: "Step 1 · One · Một", title: "a + one thing", titleVi: "a + một vật", formula: "a + noun",
          arrows: [["melon", "a melon", "Một quả dưa → thêm a phía trước."], ["banana", "a banana", "Từ bắt đầu bằng phụ âm → a."]],
          en: "Use a for one thing.", vi: "Dùng a trước một vật đếm được.", images: [img("one-melon"), img("banana")],
          examples: [["I’d like a melon.", "Mình muốn một quả dưa."], ["Would you like a banana?", "Bạn có muốn một quả chuối không?"]] },
        { step: "Step 2 · a, e, i, o, u", title: "an before a, e, i, o, u", titleVi: "an trước a, e, i, o, u", formula: "an + a / e / i / o / u word",
          arrows: [["a apple", "an apple", "Từ bắt đầu bằng nguyên âm → dùng an."], ["egg", "an egg", "e là nguyên âm → an."]],
          en: "Use an when the word starts with a, e, i, o, or u.", vi: "Dùng an khi từ bắt đầu bằng a, e, i, o, u.", images: [img("apple"), img("egg"), img("orange")],
          examples: [["She would like an apple.", "Bạn ấy muốn một quả táo."], ["I’d like an egg.", "Mình muốn một quả trứng."]] },
        { step: "Step 3 · Some · Một ít", title: "some for many, and for bread, rice, water", titleVi: "some cho nhiều vật, và cho bánh mì, cơm, nước", formula: "some + things / some + bread",
          arrows: [["a melons", "some melons", "Nhiều quả → dùng some, không dùng a."], ["a bread", "some bread", "bread không đếm được → some."], ["water", "some water", "Nước không đếm được → some."]],
          en: "Use some for many things, and for things you can’t count.", vi: "Dùng some cho nhiều vật, và cho thứ không đếm được.", images: [img("some-melons"), img("bread-slices")],
          examples: [["We’d like some noodles.", "Chúng mình muốn ít mì."], ["I’d like some bread.", "Mình muốn ít bánh mì."]] },
        { step: "Step 4 · Offer · Mời", title: "Would you like …? Yes, please. / No, thanks.", titleVi: "Bạn có muốn …? Vâng ạ. / Không, cảm ơn.", formula: "Would + you + like + some cereal? → Yes, please. / No, thanks.",
          arrows: [["You’d like some cereal.", "Would you like some cereal?", "Đưa Would lên đầu → câu hỏi mời."], ["Yes.", "Yes, please.", "Thêm please cho lịch sự."], ["No.", "No, thanks.", "Từ chối lịch sự: No, thanks."]],
          en: "Offer food with Would you like …?", vi: "Mời ai đó ăn bằng Would you like …?", image: img("banana-offer"),
          examples: [["Would you like a banana? No, thanks.", "Bạn có muốn một quả chuối không? Không, cảm ơn."], ["Would you like some cereal? Yes, please.", "Bạn có muốn ít ngũ cốc không? Vâng ạ."]] },
      ], slides: [
        { step: 1, image: img("one-melon"), top: "One", build: [["[who:I]", "mình"], ["[be:’d like]", "muốn"], ["[key:a]", "một"], ["[plain:melon].", "quả dưa"]], vi: "Mình muốn một quả dưa." },
        { step: 1, image: img("banana"), top: "One banana", line: "[key:a] [plain:banana]", vi: "một quả chuối" },
        { step: 2, image: img("apple"), top: "a, e, i, o, u", bad: "a apple", line: "[key:an] [plain:apple]", vi: "apple bắt đầu bằng a → dùng an." },
        { step: 2, images: [img("egg"), img("orange")], top: "an", line: "[key:an] [plain:egg]", line2: "[key:an] [plain:orange]", vi: "egg, orange bắt đầu bằng nguyên âm → an." },
        { step: 3, images: [img("one-melon"), img("two-melons"), img("some-melons")], top: "Many", line: "[plain:one] [key:melon] → [plain:two] [key:melon|plain:s]", vi: "Nhiều quả thì thêm s." },
        { step: 3, image: img("some-melons"), top: "Some", build: [["[who:We]", "chúng mình"], ["[be:’d like]", "muốn"], ["[key:some]", "vài"], ["[plain:melons].", "quả dưa"]], vi: "Chúng mình muốn vài quả dưa." },
        { step: 3, image: img("bread-slices"), top: "Can’t count", bad: "I’d like a bread.", line: "[who:I] [be:’d like] [key:some] [plain:bread].", vi: "bread không đếm được → dùng some." },
        { step: 4, image: img("banana-offer"), top: "Offer", build: [["[be:Would]", "có muốn"], ["[who:you]", "bạn"], ["[key:like]", "thích"], ["[plain:a banana]?", "một quả chuối"]], vi: "Bạn có muốn một quả chuối không?" },
        { step: 4, top: "Yes or no", pair: ["Yes, please.", "No, thanks."], vi: "Vâng ạ. / Không, cảm ơn.", say: "Yes, please. No, thanks." },
        { step: 2, image: img("orange"), ask: { q: "[ask:a] [plain:or] [ask:an]? [plain:… orange]", a: "[key:an] [plain:orange]" }, vi: "a hay an?", aVi: "an orange (o là nguyên âm)." },
        { step: 3, image: img("rice"), ask: { q: "[be:Would] [who:you] [key:like] [plain:___ rice]?", a: "[be:Would] [who:you] [key:like] [key:some] [plain:rice]?" }, vi: "Điền a, an hay some?", aVi: "some rice (cơm không đếm được)." },
      ] },
      builder: {
        how: "Pick a food and an answer, then tap a block to hear it.", howVi: "Chọn món ăn và câu trả lời, rồi chạm vào khối chữ để nghe.",
        pickers: [
          { label: "Pick a food", labelVi: "Chọn món ăn", options: [
            { label: "melon", image: img("melon") }, { label: "apple", image: img("apple") }, { label: "egg", image: img("egg") }, { label: "banana", image: img("banana") },
            { label: "bread", image: img("bread-slices") }, { label: "rice", image: img("rice") }, { label: "noodles", image: img("noodles") }, { label: "cereal", image: img("cereal") }] },
          { label: "Your answer", labelVi: "Em trả lời", options: [{ label: "Yes, please." }, { label: "No, thanks." }] },
        ],
        rows: (() => {
          const foods = [["a melon", "một quả dưa"], ["an apple", "một quả táo"], ["an egg", "một quả trứng"], ["a banana", "một quả chuối"],
            ["some bread", "ít bánh mì"], ["some rice", "ít cơm"], ["some noodles", "ít mì"], ["some cereal", "ít ngũ cốc"]];
          const rows = [];
          foods.forEach(([f, fv], i) => {
            const [art, ...rest] = f.split(" ");
            [["[key:Yes,] [plain:please].", "Vâng ạ."], ["[key:No,] [plain:thanks].", "Không, cảm ơn."]].forEach(([a, aVi], j) =>
              rows.push({ pick: [i, j], q: `[be:Would] [who:you] [key:like] [ask:${art}] [plain:${rest.join(" ")}]?`, a, qVi: `Bạn có muốn ${fv} không?`, aVi }));
          });
          return rows;
        })(),
        legend: [["be", "Would"], ["who", "you"], ["key", "like / yes, no"], ["ask", "a, an, some"], ["plain", "the food"]],
      },
      oops: { wrong: "I’d like a apple.", right: "I’d like an apple.", tip: "apple starts with a, so use an.", tipVi: "apple bắt đầu bằng a nên dùng an." },
    },

    /* ---------- Aisle 3 · He’d like … and the song (page 66) ---------- */
    {
      id: "3", title: "Ollie’s shopping basket", titleVi: "Giỏ đi chợ của Ollie", sub: "He’d like …, She’d like …, and the song At the supermarket", subVi: "He’d like …, She’d like …, và bài hát Ở siêu thị",
      page: 66, stop: img("ollie"), cols: 3,
      words: [
        w("supermarket", "siêu thị", "supermarket", "At the supermarket, we buy things to eat.", "Ở siêu thị, chúng ta mua đồ ăn."),
        w("apples", "những quả táo", "apples", "I would like some apples.", "Mình muốn vài quả táo."),
        w("cookies", "bánh quy", "cookies", "Apples, bread, and cookies.", "Táo, bánh mì và bánh quy."),
        w("fresh", "tươi", "fresh", "They’re very fresh and sweet.", "Chúng rất tươi và ngọt."),
        w("sweet", "ngọt", "sweet", "The melon is sweet.", "Quả dưa ngọt."),
        w("healthy", "tốt cho sức khỏe", "healthy", "They’re healthy and they’re nice.", "Chúng tốt cho sức khỏe và ngon."),
      ],
      grammar: { title: "He’d like … / She’d like …", titleVi: "Cậu ấy muốn … / Cô ấy muốn …", steps: [
        { step: "Step 1 · He, she · Cậu ấy, cô ấy", title: "He’d like, she’d like", titleVi: "He’d like, she’d like", formula: "He / She + ’d like + some meat",
          arrows: [["I’d like", "He’d like", "Nói về bạn trai → He."], ["He would like", "He’d like", "would viết ngắn thành ’d."]],
          en: "He’d like and she’d like tell what a friend wants.", vi: "He’d like, she’d like nói điều bạn mình muốn.", image: img("ollie"),
          examples: [["It’s Ollie! He’d like some meat, a melon, and a cucumber.", "Là Ollie! Cậu ấy muốn ít thịt, một quả dưa và một quả dưa leo."]] },
        { step: "Step 2 · A list · Liệt kê", title: "Three things in a list", titleVi: "Liệt kê ba thứ", formula: "some meat + , + a melon + , and + a cucumber",
          arrows: [["some meat a melon a cucumber", "some meat, a melon, and a cucumber", "Dấu phẩy giữa các món, and trước món cuối."], ["meat", "some meat", "Mỗi món giữ a, an hoặc some."]],
          en: "Put commas between things and and before the last one.", vi: "Đặt dấu phẩy giữa các món và and trước món cuối.", images: [img("meat"), img("melon"), img("cucumber")],
          examples: [["He’d like some meat, a melon, and a cucumber.", "Cậu ấy muốn ít thịt, một quả dưa và một quả dưa leo."]] },
        { step: "Step 3 · Write · Viết", title: "Write it with the name", titleVi: "Viết với tên bạn", formula: "Name + would like + some meat, a melon, and a cucumber",
          arrows: [["He’d like", "Ollie would like", "Khi viết, dùng tên bạn và would like."], ["It’s Ollie!", "Ollie would like …", "Câu viết bắt đầu bằng tên."]],
          en: "When you write, use the name and would like.", vi: "Khi viết, dùng tên bạn và would like.", image: img("ollie"),
          examples: [["Ollie would like some meat, a melon, and a cucumber.", "Ollie muốn ít thịt, một quả dưa và một quả dưa leo."]] },
      ], slides: [
        { step: 1, image: img("ollie"), top: "It’s Ollie!", build: [["[who:He]", "cậu ấy"], ["[be:’d like]", "muốn"], ["[plain:some meat].", "ít thịt"]], vi: "Cậu ấy muốn ít thịt." },
        { step: 1, top: "Short and long", pair: ["He’d like", "He would like"], vi: "He’d like = He would like", say: "He’d like. He would like." },
        { step: 1, image: img("apples"), top: "She", line: "[who:She] [be:’d like] [plain:some apples].", vi: "Cô ấy muốn vài quả táo." },
        { step: 2, images: [img("meat"), img("melon"), img("cucumber")], top: "A list", build: [["[plain:some meat,]", "ít thịt"], ["[plain:a melon,]", "một quả dưa"], ["[key:and] [plain:a cucumber].", "và một quả dưa leo"]], vi: "ít thịt, một quả dưa và một quả dưa leo" },
        { step: 3, image: img("ollie"), top: "Write it", build: [["[who:Ollie]", "Ollie"], ["[be:would like]", "muốn"], ["[plain:some meat, …]", "ít thịt, …"]], vi: "Ollie muốn ít thịt, một quả dưa và một quả dưa leo." },
        { step: 1, image: img("cookies"), ask: { q: "[ask:What] [be:would] [who:she] [key:like]?", a: "[who:She] [be:’d like] [plain:some cookies]." }, vi: "Cô ấy muốn gì?", aVi: "Cô ấy muốn ít bánh quy." },
      ] },
      song: {
        title: "At the supermarket", titleVi: "Ở siêu thị", source: "Song, Student Book page 66 (track 78)",
        lines: [
          { line: "I would like some ___,", answer: "lemons", image: img("lemon") },
          { line: "I would like some ___.", answer: "meat", image: img("meat") },
          { line: "I would like a ___,", answer: "melon", image: img("melon") },
          { line: "They’re very fresh and ___.", answer: "sweet", image: img("sweet") },
          { line: "At the ___, we buy things to eat.", answer: "supermarket", image: img("supermarket") },
          { line: "Apples, bread, and ___, noodles, rice, and meat.", answer: "cookies", image: img("cookies") },
          { line: "I would like some ___,", answer: "onions", image: img("onion") },
          { line: "I would like some ___.", answer: "rice", image: img("rice") },
          { line: "I would like some ___,", answer: "apples", image: img("apples") },
          { line: "They’re ___ and they’re nice.", answer: "healthy", image: img("healthy") },
        ],
      },
      oops: { wrong: "He’d like some meat a melon and a cucumber.", right: "He’d like some meat, a melon, and a cucumber.", tip: "Commas between the things, and before the last one.", tipVi: "Dấu phẩy giữa các món, and trước món cuối." },
    },

    /* ---------- Aisle 4 · Phonics ld and lt (page 67) ---------- */
    {
      id: "4", title: "ld and lt endings", titleVi: "Âm cuối ld và lt", sub: "child, shield, field, belt, quilt, adult", subVi: "child, shield, field, belt, quilt, adult",
      page: 67, stop: img("chant"), cols: 3,
      words: [
        w("child", "đứa trẻ", "child", "The child has a shield.", "Đứa trẻ có một cái khiên."),
        w("shield", "cái khiên", "shield", "The shield is gray.", "Cái khiên màu xám."),
        w("field", "cánh đồng", "field", "They are standing in a field.", "Họ đang đứng trên cánh đồng."),
        w("belt", "thắt lưng", "belt", "My belt is brown.", "Thắt lưng của mình màu nâu."),
        w("quilt", "chăn bông", "quilt", "The quilt is red.", "Cái chăn màu đỏ."),
        w("adult", "người lớn", "adult", "The adult sits down.", "Người lớn ngồi xuống."),
      ],
      grammar: { kind: "talk", title: "Sounds at the end", titleVi: "Âm ở cuối từ", steps: [
        { step: "Step 1 · ld", title: "Words that end in ld", titleVi: "Từ kết thúc bằng ld", formula: "chi + ld → child",
          arrows: [["chi", "child", "Thêm ld: đọc nhẹ l rồi d."], ["fie", "field", "fie + ld → field."]],
          en: "Say l, then a soft d at the end.", vi: "Đọc l rồi d nhẹ ở cuối từ.", images: [img("child"), img("shield"), img("field")],
          examples: [["child, shield, field", "đứa trẻ, cái khiên, cánh đồng"]] },
        { step: "Step 2 · lt", title: "Words that end in lt", titleVi: "Từ kết thúc bằng lt", formula: "be + lt → belt",
          arrows: [["be", "belt", "Thêm lt: đọc l rồi t."], ["qui", "quilt", "qui + lt → quilt."]],
          en: "Say l, then a short t at the end.", vi: "Đọc l rồi t ngắn ở cuối từ.", images: [img("belt"), img("quilt"), img("adult")],
          examples: [["belt, quilt, adult", "thắt lưng, chăn bông, người lớn"]] },
      ], slides: [
        { step: 1, image: img("child"), top: "ld", build: [["[plain:chi]", "chi"], ["[key:ld]", "ld"]], vi: "child: đứa trẻ", say: "child" },
        { step: 1, images: [img("shield"), img("field")], top: "ld", line: "[plain:shie|key:ld] · [plain:fie|key:ld]", vi: "shield, field", say: "shield. field." },
        { step: 2, image: img("belt"), top: "lt", build: [["[plain:be]", "be"], ["[key:lt]", "lt"]], vi: "belt: thắt lưng", say: "belt" },
        { step: 2, images: [img("quilt"), img("adult")], top: "lt", line: "[plain:qui|key:lt] · [plain:adu|key:lt]", vi: "quilt, adult", say: "quilt. adult." },
        { step: 2, image: img("quilt"), ask: { q: "[plain:qui___]: [key:ld] [plain:or] [key:lt]?", a: "[plain:qui|key:lt]" }, vi: "ld hay lt?", aVi: "quilt (lt)" },
      ] },
      chant: {
        title: "Chant: A child and an adult", titleVi: "Bài vè: Đứa trẻ và người lớn", source: "Chant, Student Book page 67 (track 80)", image: img("chant"),
        lines: [
          ["A child and an adult are standing in a field.", "Một đứa trẻ và một người lớn đang đứng trên cánh đồng."],
          ["The adult has a quilt. The child has a shield.", "Người lớn có một cái chăn. Đứa trẻ có một cái khiên."],
          ["The quilt is red, the shield is gray.", "Cái chăn màu đỏ, cái khiên màu xám."],
          ["The adult sits down, but the child wants to play.", "Người lớn ngồi xuống, nhưng đứa trẻ muốn chơi."],
        ],
      },
      oops: { wrong: "quild", right: "quilt", tip: "quilt ends in lt, child ends in ld.", tipVi: "quilt kết thúc bằng lt, child kết thúc bằng ld." },
    },

    /* ---------- Aisle 5 · Reading: a recipe (page 68) ---------- */
    {
      id: "5", title: "My favorite dish", titleVi: "Món ăn yêu thích của mình", sub: "Six food words and a recipe poem", subVi: "Sáu từ đồ ăn và bài thơ công thức nấu ăn",
      page: 68, stop: img("fish-pie"), cols: 3,
      words: [
        w("potato", "khoai tây", "potato", "You need two big potatoes.", "Bạn cần hai củ khoai tây to."),
        w("butter", "bơ", "butter", "You need some milk and butter.", "Bạn cần ít sữa và bơ."),
        w("cheese", "phô mai", "cheese", "You put the cheese on top.", "Bạn rắc phô mai lên trên."),
        w("salt", "muối", "salt", "You need some salt and pepper.", "Bạn cần ít muối và tiêu."),
        w("pepper", "hạt tiêu", "pepper", "You need some salt and pepper.", "Bạn cần ít muối và tiêu."),
        w("peas", "đậu Hà Lan", "peas", "You need some nice fresh peas.", "Bạn cần ít đậu Hà Lan tươi ngon."),
      ],
      reading: {
        title: "My Favorite Dish", titleVi: "Món ăn yêu thích của mình", source: "A recipe poem, Student Book page 68 (track 82)",
        paras: [
          { en: "Today I want to tell you, how to make my favorite dish. You need two big potatoes, and you need a piece of fish.", vi: "Hôm nay mình muốn kể bạn nghe cách làm món mình thích. Bạn cần hai củ khoai tây to và một miếng cá.", image: img("recipe-things") },
          { en: "You need some milk and butter, and you need a lot of cheese. You need some salt and pepper, and you need some nice fresh peas.", vi: "Bạn cần ít sữa và bơ, và thật nhiều phô mai. Bạn cần ít muối và tiêu, và ít đậu Hà Lan tươi ngon.", image: img("butter") },
          { en: "You cook the two potatoes, and you mash them in a pot. You cook the peas in water, and you make them nice and hot.", vi: "Bạn luộc hai củ khoai rồi nghiền chúng trong nồi. Bạn luộc đậu trong nước cho thật nóng.", image: img("mash") },
          { en: "You cook the fish in milk now, and you put it in a dish. You take the peas and butter, and you mix them with the fish.", vi: "Giờ bạn nấu cá trong sữa rồi cho vào đĩa. Bạn lấy đậu và bơ trộn với cá.", image: img("mix") },
          { en: "You add the mashed potatoes, and you put the cheese on top. You cook it in the oven. When it’s brown on top, you stop!", vi: "Bạn thêm khoai nghiền và rắc phô mai lên trên. Bạn nướng trong lò. Khi mặt trên vàng nâu là xong!", image: img("fish-pie") },
        ],
      },
      grammar: { kind: "talk", title: "How to make it", titleVi: "Cách làm món ăn", steps: [
        { step: "Step 1 · Need · Cần", title: "What you need", titleVi: "Cần những gì", formula: "You need + two big potatoes / some butter / a piece of fish",
          arrows: [["fish", "a piece of fish", "Một miếng cá → a piece of fish."], ["cheese", "a lot of cheese", "Nhiều phô mai → a lot of cheese."]],
          en: "Say what you need with You need …", vi: "Nói những thứ cần có bằng You need …", image: img("recipe-things"),
          examples: [["You need two big potatoes, and you need a piece of fish.", "Bạn cần hai củ khoai tây to và một miếng cá."]] },
        { step: "Step 2 · Do · Làm", title: "What you do", titleVi: "Làm gì", formula: "You + cook / mash / mix / add / put + the potatoes",
          arrows: [["cook the potatoes", "You cook the potatoes.", "Bắt đầu bằng You + động từ."], ["the potatoes", "them", "Không nhắc lại: dùng them."]],
          en: "Each step starts with You and a doing word.", vi: "Mỗi bước bắt đầu bằng You và một động từ.", images: [img("mash"), img("mix")],
          examples: [["You cook the two potatoes, and you mash them in a pot.", "Bạn luộc hai củ khoai rồi nghiền chúng trong nồi."]] },
      ], slides: [
        { step: 1, image: img("potato"), top: "You need", build: [["[who:You]", "bạn"], ["[be:need]", "cần"], ["[plain:two big potatoes].", "hai củ khoai tây to"]], vi: "Bạn cần hai củ khoai tây to." },
        { step: 1, image: img("recipe-things"), top: "A piece", line: "[who:You] [be:need] [key:a piece of] [plain:fish].", vi: "Bạn cần một miếng cá." },
        { step: 2, image: img("mash"), top: "Mash", build: [["[who:You]", "bạn"], ["[be:mash]", "nghiền"], ["[key:them]", "chúng"], ["[plain:in a pot].", "trong nồi"]], vi: "Bạn nghiền chúng trong nồi." },
        { step: 2, image: img("fish-pie"), top: "On top", line: "[who:You] [be:put] [plain:the cheese] [key:on top].", vi: "Bạn rắc phô mai lên trên." },
        { step: 2, image: img("peas"), ask: { q: "[ask:Where] [be:do] [who:you] [key:cook] [plain:the peas]?", a: "[who:You] [key:cook] [plain:the peas in water]." }, vi: "Bạn luộc đậu ở đâu?", aVi: "Bạn luộc đậu trong nước." },
      ] },
      oops: { wrong: "You cook the peas in milk.", right: "You cook the peas in water.", tip: "The fish goes in milk; the peas go in water.", tipVi: "Cá nấu trong sữa; đậu luộc trong nước." },
    },

    /* ---------- Aisle 6 · Listening, speaking, writing (page 69) ---------- */
    {
      id: "6", title: "What would you like?", titleVi: "Bạn muốn ăn gì?", sub: "Order at Max Munchies, and big, red tomatoes", subVi: "Gọi món ở quán Max Munchies, và cà chua to màu đỏ",
      page: 69, stop: img("cafe-menu"), cols: 3,
      words: [
        w("big, red tomatoes", "cà chua to màu đỏ", "big-red-tomatoes", "You need two big, red tomatoes.", "Bạn cần hai quả cà chua to màu đỏ."),
        w("a little, pink hat", "chiếc mũ nhỏ màu hồng", "little-pink-hat", "Mom is wearing a little, pink hat.", "Mẹ đang đội một chiếc mũ nhỏ màu hồng."),
        w("tall, green trees", "những cây cao màu xanh", "tall-green-trees", "Look at the tall, green trees.", "Nhìn những cái cây cao màu xanh kìa."),
        w("a small, blue boat", "chiếc thuyền nhỏ màu xanh dương", "small-blue-boat", "We’re sailing in a small, blue boat.", "Chúng mình đang đi trên một chiếc thuyền nhỏ màu xanh dương.", { zoom: [60, 75, 2.2] }),
        w("a big, white bird", "con chim to màu trắng", "big-white-bird", "I can see a big, white bird.", "Mình nhìn thấy một con chim to màu trắng.", { zoom: [55, 15, 2.4] }),
        w("What would you like?", "Bạn muốn gì?", "order-food", "What would you like? I’d like some potatoes, please.", "Bạn muốn gì? Cho mình ít khoai tây nhé.", { scene: true, zoom: [68, 35, 2.2] }),
      ],
      grammar: { title: "Size before color", titleVi: "Kích cỡ đứng trước màu sắc", steps: [
        { step: "Step 1 · Order · Thứ tự", title: "Size, then color", titleVi: "Kích cỡ rồi đến màu", formula: "a + size + , + color + noun",
          arrows: [["a white, big bird", "a big, white bird", "Kích cỡ (big) đứng trước màu (white)."], ["red, big tomatoes", "big, red tomatoes", "big trước red."]],
          en: "Put the size word before the color word.", vi: "Từ chỉ kích cỡ đứng trước từ chỉ màu sắc.", image: img("big-white-bird"),
          examples: [["I can see a big, white bird.", "Mình nhìn thấy một con chim to màu trắng."], ["You need two big, red tomatoes.", "Bạn cần hai quả cà chua to màu đỏ."]] },
        { step: "Step 2 · Sort · Phân loại", title: "Size words and color words", titleVi: "Từ kích cỡ và từ màu sắc", formula: "size: big, small, little, tall · color: red, green, pink, blue",
          arrows: [["tall", "size", "tall nói về kích cỡ (cao)."], ["pink", "color", "pink nói về màu sắc."]],
          en: "Sort the words: size or color?", vi: "Phân loại: từ kích cỡ hay từ màu sắc?", images: [img("tall-green-trees"), img("little-pink-hat")],
          examples: [["Look at the tall, green trees.", "Nhìn những cái cây cao màu xanh kìa."]] },
        { step: "Step 3 · Order food · Gọi món", title: "Ask and answer at the café", titleVi: "Hỏi và trả lời ở quán", formula: "What would you like? → I’d like + some potatoes + , please",
          arrows: [["I want potatoes.", "I’d like some potatoes, please.", "Gọi món lịch sự: I’d like … please."], ["And …", "And I’d like …", "Gọi thêm món với And I’d like …"]],
          en: "Order food with I’d like …, please.", vi: "Gọi món bằng I’d like …, please.", image: img("order-food"),
          examples: [["What would you like?", "Bạn muốn gì?"], ["I’d like some potatoes, please. And I’d like some fish.", "Cho mình ít khoai tây. Và cho mình ít cá."]] },
      ], slides: [
        { step: 1, image: img("big-white-bird"), top: "Size, then color", build: [["[plain:a]", "một"], ["[key:big,]", "to"], ["[ask:white]", "màu trắng"], ["[plain:bird]", "con chim"]], vi: "một con chim to màu trắng" },
        { step: 1, image: img("big-red-tomatoes"), top: "Not this", bad: "two red, big tomatoes", line: "[plain:two] [key:big,] [ask:red] [plain:tomatoes]", vi: "big (kích cỡ) trước red (màu)." },
        { step: 2, images: [img("tall-green-trees"), img("small-blue-boat")], top: "Size or color?", line: "[key:tall] [key:small] → [plain:size]", line2: "[ask:green] [ask:blue] → [plain:color]", vi: "Kích cỡ: tall, small. Màu: green, blue." },
        { step: 3, image: img("order-food"), top: "At the café", build: [["[ask:What]", "gì"], ["[be:would]", "có muốn"], ["[who:you]", "bạn"], ["[key:like]?", "thích"]], vi: "Bạn muốn gì?" },
        { step: 3, image: img("potato"), top: "Order", line: "[who:I] [be:’d like] [plain:some potatoes,] [key:please].", vi: "Cho mình ít khoai tây nhé." },
        { step: 1, image: img("little-pink-hat"), ask: { q: "[plain:a] [key:___] [plain:hat]?", a: "[plain:a] [key:little,] [ask:pink] [plain:hat]" }, vi: "Sắp xếp hai từ: pink, little", aVi: "a little, pink hat (kích cỡ trước màu)." },
      ] },
      order: {
        title: "Size before color", titleVi: "Kích cỡ trước màu sắc",
        items: [
          { image: img("big-red-tomatoes"), before: "You need two", after: "tomatoes.", right: "big, red", wrong: "red, big" },
          { image: img("little-pink-hat"), before: "Mom is wearing a", after: "hat.", right: "little, pink", wrong: "pink, little" },
          { image: img("tall-green-trees"), before: "Look at the", after: "trees.", right: "tall, green", wrong: "green, tall" },
          { image: img("small-blue-boat"), before: "We’re sailing in a", after: "boat.", right: "small, blue", wrong: "blue, small" },
        ],
      },
      oops: { wrong: "I can see a white, big bird.", right: "I can see a big, white bird.", tip: "Size comes before color.", tipVi: "Kích cỡ đứng trước màu sắc." },
    },

    /* ---------- Science Time · Food groups (pages 70–71) ---------- */
    {
      id: "7", title: "Food groups", titleVi: "Các nhóm thực phẩm", sub: "Science Time: grains, dairy, meat and fish, fruit and vegetables", subVi: "Giờ Khoa học: ngũ cốc, sữa, thịt cá, trái cây và rau củ",
      page: 70, stop: img("food-pyramid"), cols: 3,
      words: [
        w("fruit", "trái cây", "fruit", "Fruit keeps your body healthy.", "Trái cây giúp cơ thể khỏe mạnh."),
        w("vegetables", "rau củ", "vegetables", "Vegetables give you lots of vitamins.", "Rau củ cho bạn nhiều vitamin."),
        w("grains", "ngũ cốc", "grains", "Grains give us energy.", "Ngũ cốc cho chúng ta năng lượng."),
        w("meat", "thịt", "meat-group", "Meat helps you build healthy muscles.", "Thịt giúp cơ bắp khỏe mạnh."),
        w("dairy", "sữa và chế phẩm từ sữa", "dairy", "Dairy foods keep your bones and teeth strong.", "Đồ ăn từ sữa giúp xương và răng chắc khỏe."),
        w("seafood", "hải sản", "seafood", "Fish and seafood help you build healthy bones.", "Cá và hải sản giúp xương khỏe mạnh."),
      ],
      grammar: { kind: "talk", title: "What food does for us", titleVi: "Thực phẩm giúp gì cho ta", steps: [
        { step: "Step 1 · Give · Cho", title: "Grains give us energy", titleVi: "Ngũ cốc cho ta năng lượng", formula: "Grains + give us + energy",
          arrows: [["bread, pasta, cereal", "grains", "Bánh mì, mì Ý, ngũ cốc thuộc nhóm ngũ cốc."], ["energy", "active all day", "Có năng lượng → năng động cả ngày."]],
          en: "Grains give us energy.", vi: "Ngũ cốc cho chúng ta năng lượng.", image: img("grains"),
          examples: [["Grains give us energy so that we can be active all day.", "Ngũ cốc cho chúng ta năng lượng để năng động cả ngày."]] },
        { step: "Step 2 · Keep · Giữ", title: "Food keeps us healthy", titleVi: "Thực phẩm giữ ta khỏe", formula: "Dairy foods + keep + your bones and teeth + strong",
          arrows: [["milk, yogurt, cheese", "dairy", "Sữa, sữa chua, phô mai là đồ ăn từ sữa."], ["fruit and vegetables", "keep your body healthy", "Trái cây và rau giữ cơ thể khỏe mạnh."]],
          en: "Dairy keeps bones strong; fruit and vegetables keep you healthy.", vi: "Sữa giúp xương chắc; trái cây và rau giúp cơ thể khỏe.", images: [img("dairy"), img("fruit")],
          examples: [["Dairy foods help to keep your bones and teeth strong.", "Đồ ăn từ sữa giúp xương và răng chắc khỏe."], ["Fruit and vegetables keep your body healthy.", "Trái cây và rau giữ cơ thể khỏe mạnh."]] },
      ], slides: [
        { step: 1, image: img("grains"), top: "Energy", build: [["[who:Grains]", "ngũ cốc"], ["[be:give]", "cho"], ["[plain:us]", "chúng ta"], ["[key:energy].", "năng lượng"]], vi: "Ngũ cốc cho chúng ta năng lượng." },
        { step: 2, image: img("dairy"), top: "Strong", line: "[who:Dairy foods] [be:keep] [plain:your bones and teeth] [key:strong].", vi: "Đồ ăn từ sữa giúp xương và răng chắc khỏe." },
        { step: 2, images: [img("fruit"), img("vegetables")], top: "Healthy", line: "[who:Fruit and vegetables] [be:keep] [plain:your body] [key:healthy].", vi: "Trái cây và rau giữ cơ thể khỏe mạnh." },
        { step: 2, image: img("cheese"), ask: { q: "[ask:Which] [plain:food group] [be:is] [key:cheese]?", a: "[plain:Cheese is] [key:dairy]." }, vi: "Phô mai thuộc nhóm nào?", aVi: "Phô mai thuộc nhóm đồ ăn từ sữa." },
      ] },
      sort: {
        title: "Sort the food", titleVi: "Phân loại thực phẩm", source: "Science Time, Student Book page 70, exercise 3",
        groups: [["Fruit", "Trái cây"], ["Vegetables", "Rau củ"], ["Grains", "Ngũ cốc"], ["Meat / Fish", "Thịt / Cá"], ["Dairy", "Sữa"]],
        foods: [["lemon", 0], ["melon", 0], ["potato", 1], ["cucumber", 1], ["bread", 2], ["pasta", 2], ["hamburgers", 3], ["chicken", 3], ["butter", 4], ["cheese", 4]],
      },
      oops: { wrong: "Cheese is a grain food.", right: "Cheese is a dairy food.", tip: "Milk, yogurt, cheese, cream, and butter are dairy.", tipVi: "Sữa, sữa chua, phô mai, kem và bơ thuộc nhóm đồ ăn từ sữa." },
    },
  ];

  /* ids per lesson: l1-01, l1-02 … mix-01 */

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What is this?", answer: "noodles", options: ["noodles", "bread", "cereal"], image: "assets/img/noodles.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is this?", answer: "a cucumber", options: ["a cucumber", "a lemon", "an onion"], image: "assets/img/cucumber.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What is this?", answer: "a lemon", options: ["a lemon", "a melon", "an onion"], image: "assets/img/lemon.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What is this?", answer: "meat", options: ["meat", "bread", "noodles"], image: "assets/img/meat.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What is this?", answer: "cereal", options: ["cereal", "noodles", "meat"], image: "assets/img/cereal.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Where are Amy and Max?", passage: "Amy: Wow! This is a big supermarket! Max: I like shopping at the supermarket. Mom and I come here every week.", answer: "at the supermarket", options: ["at the supermarket", "at school", "at the beach"] },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What does Mom need?", passage: "Mom: We need a lot of things today. Can you help me, please? Amy: Sure. Mom: We need some noodles and some bread. Amy: The bread is over there.", answer: "noodles and bread", options: ["noodles and bread", "melons and lemons", "meat and rice"], hint: "We need some …" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "What would Amy like?", passage: "Mom: Can you get me some onions and a cucumber, please? Max: OK. Amy: Oh, there are melons, too. I’d like a melon.", answer: "a melon", options: ["a melon", "a lemon", "some bread"], hint: "I’d like …" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "Mom: “Can you help me, please?” You want to help. What do you say?", answer: "Sure.", options: ["Sure.", "No, thanks.", "Yes, I am."] },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Max and Mom come to the supermarket every week.", passage: "Amy: Wow! This is a big supermarket! Max: I like shopping at the supermarket. Mom and I come here every week.", answer: "True" },
    { id: "l1-11", lesson: "1", mode: "tf", prompt: "True or False: Mom asks Max to get some onions.", passage: "Mom: Can you get me some onions and a cucumber, please? Max: OK. Amy: Oh, there are melons, too. I’d like a melon.", answer: "True", hint: "Read what Mom says." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "Which melon can Amy take?", passage: "Max: No, Amy! Don’t take that melon! Take one from the top! Amy: Oh, no! Sorry!", answer: "one from the top", options: ["one from the top", "one from the bottom", "a small one"], hint: "Read what Max says." },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "Amy, don’t ___ that melon! (lấy)", answer: "take", accept: ["take"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I’d like a melon.", words: ["I’d", "like", "a", "melon."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I’d like ___ apple.", answer: "an", options: ["a", "an", "some"], image: "assets/img/apple.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "I’d like ___ banana.", answer: "a", options: ["a", "an", "some"], image: "assets/img/banana.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "I’d like ___ bread.", answer: "some", options: ["a", "an", "some"], image: "assets/img/bread-slices.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Would you like ___ egg?", answer: "an", options: ["a", "an", "some"], image: "assets/img/egg.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "We’d like ___ noodles.", answer: "some", options: ["a", "an", "some"], image: "assets/img/noodles.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "She would like ___ orange.", answer: "an", options: ["a", "an", "some"], image: "assets/img/orange.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Would you like some cereal? (yes)", answer: "Yes, please.", options: ["Yes, please.", "Yes, I do.", "I’m fine."] },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Would you like a banana? (no)", answer: "No, thanks.", options: ["No, thanks.", "No, I can’t.", "No, it isn’t."] },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one can’t you count?", answer: "water", options: ["water", "melon", "apple"] },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Edward would like ___ sandwich.", answer: "a", options: ["a", "an", "some"] },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "a melon", options: ["a melon", "an melon", "a melons"], image: "assets/img/melon.webp" },
    { id: "l2-12", lesson: "2", mode: "mc", prompt: "I’d like some ___.", answer: "rice", options: ["rice", "egg", "apple"], hint: "You can’t count it.", image: "assets/img/rice.webp" },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "The children would like ___ pastries.", answer: "some", accept: ["some"] },
    { id: "l2-14", lesson: "2", mode: "blank", prompt: "I’d like = I ___ like", answer: "would", accept: ["would"] },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Would you like some cereal?", words: ["Would", "you", "like", "some", "cereal?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "Ollie would like some meat, a melon and a cucumber. What do you say?", answer: "He’d like some meat, a melon and a cucumber.", options: ["He’d like some meat, a melon and a cucumber.", "She’d like some meat, a melon and a cucumber.", "He’d like a meat, some melon and a cucumber."], image: "assets/img/ollie.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "He’d like = He ___ like", answer: "would", options: ["would", "did", "does"] },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "At the supermarket, we buy things to ___.", answer: "eat", options: ["eat", "read", "sing"], image: "assets/img/supermarket.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What do they buy for a sweet snack?", answer: "cookies", options: ["cookies", "meat", "noodles"], image: "assets/img/cookies.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "I like this melon. It’s very fresh and ___.", answer: "sweet", options: ["sweet", "sad", "late"] },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Eat lots of apples. They’re ___ food.", answer: "healthy", options: ["healthy", "polluted", "loud"] },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Which sentence is right?", answer: "She’d like some apples.", options: ["She’d like some apples.", "She’d like a apples.", "She like some apples."] },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: You buy food at the supermarket.", answer: "True", image: "assets/img/supermarket.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Ollie would like some meat, a melon, and a cucumber.", options: ["Ollie would like some meat, a melon, and a cucumber.", "Ollie would like some meat a melon and a cucumber.", "Ollie would like, some meat a melon and, a cucumber."], hint: "Use a comma between the things." },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "Ollie ___ like some meat, a melon, and a cucumber.", answer: "would", accept: ["would"] },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "He’d like some meat and a melon.", words: ["He’d", "like", "some", "meat", "and", "a", "melon."] },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "She’d like some cookies.", words: ["She’d", "like", "some", "cookies."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word ends in ld?", answer: "child", options: ["child", "belt", "quilt"], image: "assets/img/child.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word ends in lt?", answer: "belt", options: ["belt", "field", "shield"], image: "assets/img/belt.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What is this?", answer: "a shield", options: ["a shield", "a quilt", "a belt"], image: "assets/img/shield.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What is this?", answer: "a quilt", options: ["a quilt", "a field", "a shield"], image: "assets/img/quilt.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "qui + ___", answer: "lt", options: ["lt", "ld"] },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "fie + ___", answer: "ld", options: ["ld", "lt"] },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "adu + ___", answer: "lt", options: ["lt", "ld"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "What color is the quilt?", passage: "The quilt is red, the shield is gray.", answer: "red", options: ["red", "gray", "blue"], hint: "Find the word quilt." },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "What does the child have?", passage: "The adult has a quilt. The child has a shield.", answer: "a shield", options: ["a shield", "a quilt", "a belt"], hint: "The child has …" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: In the chant, the shield is gray.", passage: "The quilt is red, the shield is gray.", answer: "True" },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: In the chant, the child wants to play.", passage: "The adult sits down, but the child wants to play.", answer: "True" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Horses run in a green ___. (cánh đồng)", answer: "field", accept: ["field"] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What is this?", answer: "cheese", options: ["cheese", "butter", "bread"], image: "assets/img/cheese.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What are these?", answer: "peas", options: ["peas", "potatoes", "pepper"], image: "assets/img/peas.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What is this?", answer: "a potato", options: ["a potato", "a lemon", "an onion"], image: "assets/img/potato.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Which two things do you need?", passage: "You need some milk and butter, and you need a lot of cheese. You need some salt and pepper, and you need some nice fresh peas.", answer: "salt and pepper", options: ["salt and pepper", "salt and lemons", "sugar and pepper"], hint: "You need some … and …" },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "How many potatoes do you need?", passage: "Today I want to tell you, how to make my favorite dish. You need two big potatoes, and you need a piece of fish.", answer: "two", options: ["two", "four", "one"], hint: "Find the word potatoes." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "You cook the two potatoes, and you ___ them in a pot.", answer: "mash", options: ["mash", "mix", "eat"], image: "assets/img/mash.webp" },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "You cook the fish in ___.", passage: "You cook the fish in milk now, and you put it in a dish. You take the peas and butter, and you mix them with the fish.", answer: "milk", options: ["milk", "water", "butter"] },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: You need a piece of fish.", passage: "Today I want to tell you, how to make my favorite dish. You need two big potatoes, and you need a piece of fish.", answer: "True", hint: "Read to the end." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "What do you do with the peas and butter?", passage: "You cook the fish in milk now, and you put it in a dish. You take the peas and butter, and you mix them with the fish.", answer: "Mix them with the fish.", options: ["Mix them with the fish.", "Put them on top.", "Mash them in a pot."], hint: "Read the last sentence." },
    { id: "l5-10", lesson: "5", mode: "tf", prompt: "True or False: You need some butter.", passage: "You need some milk and butter, and you need a lot of cheese. You need some salt and pepper, and you need some nice fresh peas.", answer: "True" },
    { id: "l5-11", lesson: "5", mode: "tf", prompt: "True or False: You cook the peas in water.", passage: "You cook the two potatoes, and you mash them in a pot. You cook the peas in water, and you make them nice and hot.", answer: "True", hint: "Find the word peas." },
    { id: "l5-12", lesson: "5", mode: "mc", prompt: "When do you stop cooking?", passage: "You add the mashed potatoes, and you put the cheese on top. You cook it in the oven. When it’s brown on top, you stop!", answer: "when it is brown on top", options: ["when it is brown on top", "when it is cold", "when the cheese is white"], hint: "Read the last sentence." },
    { id: "l5-13", lesson: "5", mode: "mc", prompt: "What do you put on top?", passage: "You add the mashed potatoes, and you put the cheese on top. You cook it in the oven. When it’s brown on top, you stop!", answer: "the cheese", options: ["the cheese", "the fish", "the peas"], hint: "Find “on top”." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "You need two ___ tomatoes.", answer: "big, red", options: ["big, red", "red, big"], image: "assets/img/big-red-tomatoes.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Mom is wearing a ___ hat.", answer: "little, pink", options: ["little, pink", "pink, little"], image: "assets/img/little-pink-hat.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Look at the ___ trees.", answer: "tall, green", options: ["tall, green", "green, tall"], image: "assets/img/tall-green-trees.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "We’re sailing in a ___ boat.", answer: "small, blue", options: ["small, blue", "blue, small"], image: "assets/img/small-blue-boat.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Which is a size word?", answer: "tall", options: ["tall", "pink", "green"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Which is a color word?", answer: "blue", options: ["blue", "little", "big"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "“What would you like?” What do you say?", answer: "I’d like some potatoes, please.", options: ["I’d like some potatoes, please.", "I like potatoes.", "Yes, please."], image: "assets/img/order-food.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "a big, white bird", options: ["a big, white bird", "a white, big bird", "a bird big, white"], hint: "size, then color" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "two small, red apples", options: ["two small, red apples", "two red, small apples", "two apples small, red"], hint: "size, then color", image: "assets/img/apple.webp" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "What ___ you like?", answer: "would", accept: ["would"] },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I can see a big, white bird.", words: ["I", "can", "see", "a", "big,", "white", "bird."] },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What would you like?", words: ["What", "would", "you", "like?"] },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "Bread, pasta, and cereal are ___.", answer: "grains", options: ["grains", "dairy", "fruit"], image: "assets/img/grains.webp" },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "Milk, yogurt, and cheese are ___ foods.", answer: "dairy", options: ["dairy", "grain", "seafood"], image: "assets/img/dairy.webp" },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "Which food group is a lemon?", answer: "fruit", options: ["fruit", "vegetables", "dairy"], image: "assets/img/lemon.webp" },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "Which food group is a cucumber?", answer: "vegetables", options: ["vegetables", "fruit", "grains"], image: "assets/img/cucumber.webp" },
    { id: "l7-05", lesson: "7", mode: "mc", prompt: "Which food group is chicken?", answer: "meat and fish", options: ["meat and fish", "dairy", "grains"] },
    { id: "l7-06", lesson: "7", mode: "mc", prompt: "Bread and rice give you ___. You can run and play!", answer: "energy", options: ["energy", "teeth", "hair"] },
    { id: "l7-07", lesson: "7", mode: "mc", prompt: "Dairy foods keep your bones and ___ strong.", answer: "teeth", options: ["teeth", "hair", "eyes"] },
    { id: "l7-08", lesson: "7", mode: "tf", prompt: "True or False: Fruit and vegetables keep your body healthy.", answer: "True" },
    { id: "l7-09", lesson: "7", mode: "mc", prompt: "Butter and milk are ___ foods.", answer: "dairy", options: ["dairy", "grain", "seafood"] },
    { id: "l7-10", lesson: "7", mode: "mc", prompt: "You don’t eat meat. What can you eat?", answer: "beans, eggs and nuts", options: ["beans, eggs and nuts", "only candy", "only bread"] },
    { id: "l7-11", lesson: "7", mode: "blank", prompt: "Fish and shrimp come from the sea. They are ___. (hải sản)", answer: "seafood", accept: ["seafood"] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Would you like ___ orange?", answer: "an", options: ["an", "a", "some"] },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "Where can Amy take a melon from?", passage: "Max: No, Amy! Don’t take that melon! Take one from the top! Amy: Oh, no! Sorry!", answer: "the top", options: ["the top", "the bottom", "the box"], hint: "Read what Max says." },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Which word ends in ld?", answer: "field", options: ["field", "adult", "quilt"] },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "You want to eat something green. You need some ___.", answer: "peas", options: ["peas", "cookies", "noodles"] },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "I’d like some ___.", answer: "milk", options: ["milk", "apple", "egg"], hint: "You can’t count it." },
    { id: "mix-06", lesson: "mix", mode: "tf", prompt: "True or False: Cheese is a vegetable.", answer: "False", hint: "Cheese is a dairy food." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit8-market-basket", title: "Market Basket", titleWords: ["Market", "Basket"], course: "Family and Friends 3, Unit 8",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    design: {
      concept: "a shopping trip through Max’s neighbourhood supermarket: the child pushes a basket from aisle to aisle, one aisle per lesson, then pays at the checkout",
      navigation: "hanging aisle signs above a shelf rail, each with a small basket that fills as its words are heard; then the checkout, the help desk and the games",
      signature: "product cards with price tags that turn to “in the basket” once heard; grammar on a shopping-list notepad; the big review scans twelve foods into the basket and prints a till receipt",
      fonts: ["Coiny", "Quicksand"],
      palette: ["#5c3d00", "#f9a03f", "#4f7f1b", "#f78fb3", "#3949ab", "#fffaf0"],
      motifs: ["aisle signs", "price tags", "shopping-list notepad", "till receipt", "gingham shelf paper"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Max, Amy and Mom pushing a shopping cart past colourful fruit and vegetable stands in a bright supermarket",
      line: "Push the basket down every aisle and fill it with English food words.", lineVi: "Đẩy giỏ qua từng dãy hàng và bỏ đầy giỏ những từ tiếng Anh về đồ ăn.",
      start: "Grab a basket", focus: "60% 50%" },
    guide: { name: "Max", image: img("max"), alt: "Max holding a shopping basket", hello: "Hi, I’m Max! Mom and I shop here every week. Come and help!", helloVi: "Chào, mình là Max! Mẹ và mình đi siêu thị ở đây mỗi tuần. Đến giúp nhé!" },
    lessons,
    final: {
      intro: "Answer a question for every food, scan it into the basket, and get your receipt.", introVi: "Trả lời một câu hỏi cho mỗi món, quét món vào giỏ và nhận hóa đơn.",
      stop: img("hero"),
      summary: [
        { lesson: "At the supermarket", lessonVi: "Ở siêu thị", cue: "Can you get me some onions, please?", cueVi: "Con lấy giúp mẹ ít hành tây nhé?", reply: "Sure.", replyVi: "Dạ được ạ.", key: "Can you … please? asks nicely.", keyVi: "Can you … please? để nhờ lịch sự." },
        { lesson: "a, an, or some?", lessonVi: "a, an hay some?", cue: "Would you like an apple?", cueVi: "Bạn có muốn một quả táo không?", reply: "Yes, please. No, thanks.", replyVi: "Vâng ạ. / Không, cảm ơn.", key: "a for one, an before a, e, i, o, u, some for many.", keyVi: "a cho một vật, an trước nguyên âm, some cho nhiều vật." },
        { lesson: "Ollie’s shopping basket", lessonVi: "Giỏ đi chợ của Ollie", cue: "It’s Ollie!", cueVi: "Là Ollie!", reply: "He’d like some meat, a melon, and a cucumber.", replyVi: "Cậu ấy muốn ít thịt, một quả dưa và một quả dưa leo.", key: "He’d like = He would like.", keyVi: "He’d like = He would like." },
        { lesson: "ld and lt endings", lessonVi: "Âm cuối ld và lt", cue: "The adult has a quilt.", cueVi: "Người lớn có một cái chăn.", reply: "The child has a shield.", replyVi: "Đứa trẻ có một cái khiên.", key: "child, field, shield · belt, quilt, adult", keyVi: "ld: child, field, shield · lt: belt, quilt, adult" },
        { lesson: "My favorite dish", lessonVi: "Món ăn yêu thích của mình", cue: "What do you need?", cueVi: "Bạn cần gì?", reply: "You need two big potatoes and a piece of fish.", replyVi: "Bạn cần hai củ khoai tây to và một miếng cá.", key: "You need … / You cook …", keyVi: "You need … / You cook …" },
        { lesson: "What would you like?", lessonVi: "Bạn muốn ăn gì?", cue: "What would you like?", cueVi: "Bạn muốn gì?", reply: "I’d like some potatoes, please.", replyVi: "Cho mình ít khoai tây nhé.", key: "Size before color: a big, white bird.", keyVi: "Kích cỡ trước màu: a big, white bird." },
        { lesson: "Food groups", lessonVi: "Các nhóm thực phẩm", cue: "What do grains give us?", cueVi: "Ngũ cốc cho chúng ta gì?", reply: "Grains give us energy.", replyVi: "Ngũ cốc cho chúng ta năng lượng.", key: "Grains, dairy, meat and fish, fruit and vegetables.", keyVi: "Ngũ cốc, sữa, thịt cá, trái cây và rau." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "basket",
      items: [
        { word: "noodles", vi: "mì", image: img("noodles") }, { word: "bread", vi: "bánh mì", image: img("bread") },
        { word: "melon", vi: "dưa lưới", image: img("melon") }, { word: "lemon", vi: "chanh vàng", image: img("lemon") },
        { word: "cucumber", vi: "dưa leo", image: img("cucumber") }, { word: "onion", vi: "hành tây", image: img("onion") },
        { word: "an apple", vi: "một quả táo", image: img("apple") }, { word: "an egg", vi: "một quả trứng", image: img("egg") },
        { word: "cookies", vi: "bánh quy", image: img("cookies") }, { word: "potato", vi: "khoai tây", image: img("potato") },
        { word: "cheese", vi: "phô mai", image: img("cheese") }, { word: "peas", vi: "đậu Hà Lan", image: img("peas") },
      ],
      board: "{n} of {total} in the basket", boardVi: "{n}/{total} món trong giỏ",
      got: "Beep! The {word} is in the basket.", gotVi: "Bíp! {vi} đã vào giỏ.",
      how: "Answer to scan the next food.", all: "The basket is full! Here is your receipt.", allVi: "Giỏ đầy rồi! Đây là hóa đơn của em.",
      again: "Shop again", againVi: "Đi siêu thị lại",
    },
    questions: QUESTIONS,
  };
})();
