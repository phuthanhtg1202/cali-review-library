/* Present Shop, Family and Friends 2 Unit 7 “Let’s buy presents!” (Student Book pages 56–61).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/giftshop.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 2 Unit 7), which lists each lesson's words,
   grammar, song title, phonics and reading topic. The Student Book copy we had could not be read, so the story,
   the reading steps and the listening people are our own short versions, and the song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one price tag on the shop shelf: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#4a1f4f", accent1: "#f7c873", accent2: "#a3255b", accent3: "#8fd9c2", accent4: "#3157a8", paper: "#fff6ec", ink: "#2a1530", ribbon: "#d6336c" };

  const story = {
    title: "Grandma’s birthday", titleVi: "Sinh nhật bà", right: ["Mom", "Grandma"],
    panels: [
      { image: img("story-1"), alt: "Rosy and Tim look at a calendar on the kitchen wall; tomorrow has a drawing of a cake", lines: [
        ["Rosy", "It’s Grandma’s birthday tomorrow!", "Ngày mai là sinh nhật bà!"],
        ["Tim", "Let’s buy presents!", "Mình đi mua quà đi!"]] },
      { image: img("story-2"), alt: "Rosy and Tim with Mom inside a bright gift shop full of shelves", lines: [
        ["Tim", "Look! Chocolate and candy!", "Nhìn kìa! Sô-cô-la và kẹo!"],
        ["Rosy", "Grandma likes chocolate.", "Bà thích sô-cô-la."]] },
      { image: img("story-3"), alt: "Rosy holds a birthday card and Tim holds a red balloon", lines: [
        ["Rosy", "Let’s buy a card, too.", "Mình mua thêm một tấm thiệp nữa."],
        ["Tim", "And a balloon!", "Và một quả bóng bay!"]] },
      { image: img("story-4"), alt: "Mom points at a birthday cake in the shop window", lines: [
        ["Tim", "What about a cake?", "Còn bánh kem thì sao?"],
        ["Mom", "Good idea! Grandma likes cake.", "Ý hay đấy! Bà thích bánh kem."]] },
      { image: img("story-5"), alt: "Grandma smiles at the door as Rosy and Tim give her a wrapped present, a card and a balloon", lines: [
        ["Rosy", "Happy birthday, Grandma! This present is for you.", "Chúc mừng sinh nhật bà! Món quà này là của bà."],
        ["Grandma", "Thank you! I love it!", "Cảm ơn các cháu! Bà thích lắm!"]] },
    ],
  };

  /* who likes what (Lesson 2 builder, the like-o-meter): person, he/she, picture */
  const people = [
    { name: "Grandpa", he: "He", him: "he", image: img("grandpa"), vi: "ông", viHe: "Ông" },
    { name: "Grandma", he: "She", him: "she", image: img("grandma"), vi: "bà", viHe: "Bà" },
  ];
  const treats = [
    { word: "cake", vi: "bánh kem", image: img("cake") },
    { word: "candy", vi: "kẹo", image: img("candy") },
    { word: "chocolate", vi: "sô-cô-la", image: img("chocolate") },
    { word: "balloons", vi: "bóng bay", image: img("balloon") },
  ];
  const likeRows = [];
  people.forEach((p, i) => treats.forEach((t, j) => [true, false].forEach((yes, k) => likeRows.push({
    pick: [i, j, k],
    q: `[ask:What] [be:does] [who:${p.him}] [key:like]?`,
    a: yes ? `[who:${p.he}] [key:like|be:s] [plain:${t.word}].` : `[who:${p.he}] [be:doesn’t] [key:like] [plain:${t.word}].`,
    qVi: `${p.viHe} thích gì?`,
    aVi: yes ? `${p.viHe} thích ${t.vi}.` : `${p.viHe} không thích ${t.vi}.`,
    image: t.image, tag: yes ? "likes" : "doesn’t like",
  }))));

  /* Mom's presents (Lesson 6 builder): does she like it? */
  const gifts = [
    { word: "flowers", vi: "hoa", image: img("flowers") },
    { word: "books", vi: "sách", image: img("book") },
    { word: "scarves", vi: "khăn quàng", image: img("scarf") },
    { word: "teddy bears", vi: "gấu bông", image: img("teddy-bear") },
  ];
  const momRows = [];
  gifts.forEach((g, j) => [true, false].forEach((yes, k) => momRows.push({
    pick: [j, k],
    q: `[be:Does] [who:Mom] [key:like] [plain:${g.word}]?`,
    a: yes ? "[plain:Yes,] [who:she] [be:does]." : "[plain:No,] [who:she] [be:doesn’t].",
    qVi: `Mẹ có thích ${g.vi} không?`, aVi: yes ? "Có, mẹ thích." : "Không, mẹ không thích.",
    image: g.image, tag: yes ? "yes" : "no",
  })));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 56) ---------- */
    {
      id: "1", title: "Special days", titleVi: "Những ngày đặc biệt", sub: "Words for a birthday, and the story of Grandma’s present", subVi: "Từ vựng về sinh nhật và câu chuyện món quà cho bà",
      stop: img("present"), page: 56, cols: 3,
      words: [
        w("chocolate", "sô-cô-la", "chocolate", "Grandma likes chocolate.", "Bà thích sô-cô-la.", { tag: "sweet" }),
        w("candy", "kẹo", "candy", "Look! Candy!", "Nhìn kìa! Kẹo!", { tag: "sweet" }),
        w("balloon", "bóng bay", "balloon", "This balloon is red.", "Quả bóng bay này màu đỏ.", { tag: "party" }),
        w("present", "món quà", "present", "This present is for you.", "Món quà này là của bạn.", { tag: "party" }),
        w("cake", "bánh kem", "cake", "Let’s buy a cake!", "Mình mua bánh kem đi!", { tag: "sweet" }),
        w("card", "thiệp", "card", "Let’s buy a card, too.", "Mình mua thêm một tấm thiệp nữa.", { tag: "party" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Let’s · Cùng làm", title: "Make a plan", titleVi: "Rủ nhau làm", formula: "Let’s + buy + presents!",
          en: "Say Let’s + a verb to do something together.", vi: "Nói Let’s + động từ để rủ cùng làm.", image: img("story-1"),
          examples: [["Let’s buy presents!", "Mình đi mua quà đi!"], ["Let’s buy a card, too.", "Mình mua thêm một tấm thiệp nữa."]] },
        { step: "Step 2 · Look! · Nhìn kìa!", title: "Show something", titleVi: "Chỉ cho bạn xem", formula: "Look! + thing + and + thing!",
          en: "Say Look! to show your friend something.", vi: "Nói Look! để chỉ cho bạn xem.", image: img("story-2"),
          examples: [["Look! Chocolate and candy!", "Nhìn kìa! Sô-cô-la và kẹo!"]] },
        { step: "Step 3 · Give · Tặng quà", title: "Give a present", titleVi: "Tặng quà", formula: "This present + is + for you. → Thank you!",
          en: "Say This present is for you. Say Thank you! back.", vi: "Nói This present is for you. Người nhận nói Thank you!", image: img("story-5"),
          examples: [["Happy birthday, Grandma! This present is for you.", "Chúc mừng sinh nhật bà! Món quà này là của bà."], ["Thank you! I love it!", "Cảm ơn các cháu! Bà thích lắm!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "A plan", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:buy]", "mua"], ["[plain:presents]!", "quà"]], vi: "Mình đi mua quà đi!" },
        { step: 1, bad: "Let’s to buy a cake!", line: "[who:Let’s] [key:buy] [plain:a cake]!", vi: "Sau Let’s không có to." },
        { step: 2, image: img("story-2"), top: "Look!", build: [["[ask:Look]!", "nhìn kìa"], ["[key:Chocolate]", "sô-cô-la"], ["[plain:and]", "và"], ["[key:candy]!", "kẹo"]], vi: "Nhìn kìa! Sô-cô-la và kẹo!" },
        { step: 3, image: img("story-5"), top: "For you", build: [["[who:This present]", "món quà này"], ["[be:is]", "là"], ["[key:for you].", "dành cho bạn"]], vi: "Món quà này là của bạn." },
        { step: 3, image: img("story-5"), top: "Say thanks", line: "[key:Thank you]! [who:I] [be:love] [plain:it]!", vi: "Cảm ơn! Mình thích lắm!" },
        { step: 1, image: img("story-3"), ask: { q: "[ask:What] [be:do] [who:they] [key:buy]?", a: "[who:They] [key:buy] [plain:a card and a balloon]." }, vi: "Hai bạn mua gì?", aVi: "Hai bạn mua một tấm thiệp và một quả bóng bay." },
        { step: 3, image: img("story-5"), ask: { q: "[who:This present] [be:is] [key:for you].", a: "[key:Thank you]!" }, vi: "Em đáp lại thế nào?", aVi: "Cảm ơn!" },
      ] },
      story,
      oops: { wrong: "Let’s to buy presents!", right: "Let’s buy presents!", tip: "After Let’s, put the verb. No to.", tipVi: "Sau Let’s là động từ, không có to." },
    },

    /* ---------- Lesson 2 · Grammar (page 57) ---------- */
    {
      id: "2", title: "What does he like?", titleVi: "Bạn ấy thích gì?", sub: "Say what someone likes and doesn’t like", subVi: "Nói ai đó thích và không thích gì",
      stop: img("grandpa"), page: 57, cols: 3,
      words: [
        w("He likes cake.", "Ông ấy thích bánh kem.", "likes-cake", "What does he like? He likes cake.", "Ông thích gì? Ông thích bánh kem.", { tag: "like" }),
        w("She likes balloons.", "Bà ấy thích bóng bay.", "likes-balloons", "What does she like? She likes balloons.", "Bà thích gì? Bà thích bóng bay.", { tag: "like" }),
        w("He likes chocolate.", "Ông ấy thích sô-cô-la.", "likes-chocolate", "Grandpa likes chocolate.", "Ông thích sô-cô-la.", { tag: "like" }),
        w("He doesn’t like candy.", "Ông ấy không thích kẹo.", "not-candy", "Grandpa doesn’t like candy.", "Ông không thích kẹo.", { tag: "not" }),
        w("She doesn’t like cake.", "Bà ấy không thích bánh kem.", "not-cake", "Grandma doesn’t like cake.", "Bà không thích bánh kem.", { tag: "not" }),
        w("She likes candy.", "Bà ấy thích kẹo.", "likes-candy", "Grandma likes candy.", "Bà thích kẹo.", { tag: "like" }),
      ],
      grammar: { title: "Likes and doesn’t like", titleVi: "Thích và không thích", steps: [
        { step: "Step 1 · Likes · Thích", title: "He likes, she likes", titleVi: "Anh ấy thích, cô ấy thích", formula: "He / She + likes + thing",
          arrows: [["I like", "He likes", "Một người (he, she) → like thêm s."], ["like cake", "likes cake", "Grandpa, Grandma cũng là một người → likes."]],
          en: "For he or she, put s on like.", vi: "Với he hoặc she, thêm s vào like.", images: [img("grandpa"), img("cake")],
          examples: [["He likes cake.", "Ông ấy thích bánh kem."], ["She likes balloons.", "Bà ấy thích bóng bay."]] },
        { step: "Step 2 · Doesn’t like · Không thích", title: "He doesn’t like", titleVi: "Anh ấy không thích", formula: "He / She + doesn’t + like + thing",
          arrows: [["He likes candy.", "He doesn’t like candy.", "Câu phủ định → thêm doesn’t."], ["doesn’t likes", "doesn’t like", "Sau doesn’t, like không có s."]],
          en: "Put doesn’t before like. Like has no s.", vi: "Đặt doesn’t trước like. Like không thêm s.", images: [img("grandpa"), img("candy")],
          examples: [["He doesn’t like candy.", "Ông ấy không thích kẹo."], ["She doesn’t like cake.", "Bà ấy không thích bánh kem."]] },
        { step: "Step 3 · Ask · Hỏi", title: "What does he like?", titleVi: "Anh ấy thích gì?", formula: "What + does + he / she + like? → He / She + likes + thing.",
          arrows: [["He likes …", "What does he like?", "Muốn hỏi → What does + he + like?"], ["does he likes", "does he like", "Có does thì like không có s."], ["What does she like?", "She likes chocolate.", "Trả lời bằng likes + món đồ."]],
          en: "Ask with What does … like? Answer with likes.", vi: "Hỏi bằng What does … like? Trả lời bằng likes.", images: [img("grandma"), img("chocolate")],
          examples: [["What does he like? He likes cake.", "Ông thích gì? Ông thích bánh kem."], ["What does she like? She likes chocolate.", "Bà thích gì? Bà thích sô-cô-la."]] },
      ], slides: [
        { step: 1, pair: ["I like", "He likes"], vi: "Một người (he, she) thì like thêm s.", say: "I like. He likes." },
        { step: 1, images: [img("grandpa"), img("cake")], top: "He likes", build: [["[who:He]", "ông ấy"], ["[key:like|be:s]", "thích"], ["[plain:cake].", "bánh kem"]], vi: "Ông ấy thích bánh kem." },
        { step: 1, images: [img("grandma"), img("balloon")], top: "She likes", line: "[who:She] [key:like|be:s] [plain:balloons].", vi: "Bà ấy thích bóng bay." },
        { step: 2, images: [img("grandpa"), img("candy")], top: "Not this one", build: [["[who:He]", "ông ấy"], ["[be:doesn’t]", "không"], ["[key:like]", "thích"], ["[plain:candy].", "kẹo"]], vi: "Ông ấy không thích kẹo." },
        { step: 2, pair: ["doesn’t", "does not"], vi: "doesn’t là cách viết ngắn của does not.", say: "doesn’t. does not." },
        { step: 2, bad: "She doesn’t likes cake.", line: "[who:She] [be:doesn’t] [key:like] [plain:cake].", vi: "Sau doesn’t, like không thêm s." },
        { step: 3, image: img("grandma"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:does]", "(trợ động từ)"], ["[who:she]", "bà ấy"], ["[key:like]?", "thích"]], vi: "Bà ấy thích gì?" },
        { step: 3, image: img("chocolate"), top: "Answer", line: "[who:She] [key:like|be:s] [plain:chocolate].", vi: "Bà ấy thích sô-cô-la." },
        { step: 3, bad: "What does he likes?", line: "[ask:What] [be:does] [who:he] [key:like]?", vi: "Có does thì like không có s." },
        { step: 3, images: [img("grandpa"), img("cake")], ask: { q: "[ask:What] [be:does] [who:he] [key:like]?", a: "[who:He] [key:like|be:s] [plain:cake]." }, vi: "Ông ấy thích gì?", aVi: "Ông ấy thích bánh kem." },
        { step: 2, images: [img("grandma"), img("cake")], ask: { q: "[be:Does] [who:she] [key:like] [plain:cake]?", a: "[plain:No.] [who:She] [be:doesn’t] [key:like] [plain:cake]." }, vi: "Bà ấy có thích bánh kem không?", aVi: "Không. Bà ấy không thích bánh kem." },
      ] },
      builder: {
        how: "Pick a person, a treat and likes or doesn’t like, then tap a line to hear it.", howVi: "Chọn một người, một món và thích hay không thích, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: people.map((p) => ({ label: p.name, image: p.image })) },
          { label: "Which treat?", labelVi: "Món nào?", options: treats.map((t) => ({ label: t.word, image: t.image })) },
          { label: "Like it?", labelVi: "Có thích không?", options: [{ label: "likes" }, { label: "doesn’t like" }] },
        ],
        rows: likeRows,
        legend: [["ask", "What"], ["be", "does / doesn’t / s"], ["who", "he / she"], ["key", "like"], ["plain", "the thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "She doesn’t likes cake.", right: "She doesn’t like cake.", tip: "doesn’t + like, with no s.", tipVi: "doesn’t + like, không thêm s." },
    },

    /* ---------- Lesson 3 · Song and words (page 58) ---------- */
    {
      id: "3", title: "Our neighbors", titleVi: "Hàng xóm của chúng mình", sub: "Buy presents for the neighbors and sing the song", subVi: "Mua quà cho hàng xóm và hát bài hát",
      stop: img("neighbor"), page: 58, cols: 3,
      words: [
        w("neighbor", "hàng xóm", "neighbor", "Our neighbor likes pastries.", "Hàng xóm của chúng mình thích bánh ngọt.", { tag: "people" }),
        w("pastries", "bánh ngọt", "pastries", "She likes pastries.", "Cô ấy thích bánh ngọt.", { tag: "sweet" }),
        w("nuts", "các loại hạt", "nuts", "He likes nuts.", "Chú ấy thích các loại hạt.", { tag: "sweet" }),
        w("tie", "cà vạt", "tie", "Let’s buy a tie for Dad.", "Mình mua cà vạt cho bố đi.", { tag: "party" }),
        w("buy", "mua", "buy", "Let’s buy presents for our neighbors.", "Mình mua quà cho hàng xóm đi.", { tag: "act" }),
      ],
      song: { title: "Our neighbors", titleVi: "Hàng xóm của chúng mình", page: 58,
        note: "Sing the song with the class from the Student Book. Listen for neighbor, pastries, nuts, tie and buy.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe các từ neighbor, pastries, nuts, tie và buy.",
        listenFor: [["neighbor", img("neighbor")], ["pastries", img("pastries")], ["nuts", img("nuts")], ["tie", img("tie")], ["buy", img("buy")]] },
      neighbors: [
        { who: "Mrs. Green", vi: "Cô Green", he: "She", image: img("mrs-green"), likes: "pastries", likesVi: "bánh ngọt", gift: "pastries", gift1: img("pastries") },
        { who: "Mr. Hill", vi: "Chú Hill", he: "He", image: img("mr-hill"), likes: "nuts", likesVi: "các loại hạt", gift: "nuts", gift1: img("nuts") },
        { who: "Dad", vi: "Bố", he: "He", image: img("dad"), likes: "ties", likesVi: "cà vạt", gift: "a tie", gift1: img("tie") },
      ],
      grammar: { title: "Presents for people", titleVi: "Quà cho mọi người", steps: [
        { step: "Step 1 · For · Cho ai", title: "Buy something for someone", titleVi: "Mua gì đó cho ai", formula: "Let’s + buy + a thing + for + person",
          arrows: [["Let’s buy a tie.", "Let’s buy a tie for Dad.", "Muốn nói quà cho ai → thêm for + người."], ["for she", "for her", "Sau for dùng him, her, them."]],
          en: "Say for + a person to say who the present is for.", vi: "Nói for + người để cho biết quà dành cho ai.", images: [img("tie"), img("dad")],
          examples: [["Let’s buy a tie for Dad.", "Mình mua cà vạt cho bố đi."], ["Let’s buy pastries for our neighbor.", "Mình mua bánh ngọt cho hàng xóm đi."]] },
        { step: "Step 2 · Many · Nhiều", title: "Likes + many things", titleVi: "Thích + nhiều thứ", formula: "He / She + likes + things",
          arrows: [["a nut", "nuts", "Thích một loại đồ nói chung → dùng số nhiều, thêm s."], ["a pastry", "pastries", "y đổi thành ies."], ["a tie", "ties", "Đồ vật cũng thêm s."]],
          en: "Say likes + a word with s for things in general.", vi: "Nói likes + danh từ số nhiều để nói thích nói chung.", images: [img("nuts"), img("pastries")],
          examples: [["Mr. Hill likes nuts.", "Chú Hill thích các loại hạt."], ["Mrs. Green likes pastries.", "Cô Green thích bánh ngọt."]] },
      ], slides: [
        { step: 1, images: [img("tie"), img("dad")], top: "For Dad", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:buy]", "mua"], ["[plain:a tie]", "một cái cà vạt"], ["[be:for] [plain:Dad].", "cho bố"]], vi: "Mình mua cà vạt cho bố đi." },
        { step: 1, bad: "Let’s buy pastries for she.", line: "[who:Let’s] [key:buy] [plain:pastries] [be:for] [plain:her].", vi: "Sau for dùng her, không dùng she." },
        { step: 2, pair: ["a pastry", "pastries"], vi: "y đổi thành ies khi có nhiều.", say: "a pastry. pastries." },
        { step: 2, images: [img("mr-hill"), img("nuts")], top: "Mr. Hill", build: [["[who:He]", "chú ấy"], ["[key:like|be:s]", "thích"], ["[plain:nuts].", "các loại hạt"]], vi: "Chú ấy thích các loại hạt." },
        { step: 2, images: [img("mrs-green"), img("pastries")], ask: { q: "[ask:What] [be:does] [who:Mrs. Green] [key:like]?", a: "[who:She] [key:like|be:s] [plain:pastries]." }, vi: "Cô Green thích gì?", aVi: "Cô ấy thích bánh ngọt." },
        { step: 1, images: [img("dad"), img("tie")], ask: { q: "[ask:What] [be:can] [who:we] [key:buy] [be:for] [plain:Dad]?", a: "[who:Let’s] [key:buy] [plain:a tie] [be:for] [plain:Dad]!" }, vi: "Mình mua gì cho bố?", aVi: "Mình mua cà vạt cho bố đi!" },
      ] },
      oops: { wrong: "He likes nut.", right: "He likes nuts.", tip: "Likes + things in general: add s.", tipVi: "Thích một loại nói chung: thêm s." },
    },

    /* ---------- Lesson 4 · Phonics (page 59) ---------- */
    {
      id: "4", title: "cl, gl, sl", titleVi: "Âm ghép cl, gl, sl", sub: "Two letters, one quick sound at the start", subVi: "Hai chữ cái đọc liền ở đầu từ",
      stop: img("clock"), page: 59, cols: 3,
      words: [
        w("clock", "đồng hồ", "clock", "A clock for Grandpa.", "Một chiếc đồng hồ tặng ông.", { tag: "cl" }),
        w("gloves", "găng tay", "gloves", "Gloves for Mom.", "Đôi găng tay tặng mẹ.", { tag: "gl" }),
        w("slippers", "dép đi trong nhà", "slippers", "Slippers for Dad.", "Đôi dép đi trong nhà tặng bố.", { tag: "sl" }),
        w("clap", "vỗ tay", "clap", "Clap, clap, clap!", "Vỗ tay, vỗ tay, vỗ tay!", { tag: "cl", extra: true }),
        w("glass", "cái cốc thủy tinh", "glass", "A glass of milk.", "Một cốc sữa.", { tag: "gl", extra: true }),
        w("slide", "cầu trượt", "slide", "I like the slide.", "Mình thích cầu trượt.", { tag: "sl", extra: true }),
      ],
      chant: { en: "A clock, gloves and slippers. Presents for my family!", vi: "Đồng hồ, găng tay và dép. Quà cho gia đình mình!",
        title: "Presents for my family", titleVi: "Quà cho gia đình mình",
        lines: [["Clap, clap, clap! Here is a clock.", "Vỗ tay nào! Đây là cái đồng hồ.", img("clock")],
          ["Look at the gloves and the glass.", "Nhìn đôi găng tay và cái cốc.", img("gloves")],
          ["Slippers, slippers, by the slide.", "Dép ơi dép, ở cạnh cầu trượt.", img("slippers")],
          ["A clock, gloves and slippers. Presents for my family!", "Đồng hồ, găng tay và dép. Quà cho gia đình mình!", img("present")]] },
      grammar: { title: "Blend the sounds", titleVi: "Đọc liền hai âm", steps: [
        { step: "Step 1 · cl", title: "c + l = cl", titleVi: "c + l = cl", formula: "c + l + ock → clock",
          arrows: [["c … l", "cl", "Đọc c và l thật nhanh, liền nhau."], ["cl + ock", "clock", "Ghép cl với phần còn lại."]],
          en: "Say c and l together, fast.", vi: "Đọc c và l liền nhau thật nhanh.", image: img("clock"),
          examples: [["cl, cl, clock", "cl, cl, đồng hồ"], ["cl, cl, clap", "cl, cl, vỗ tay"]] },
        { step: "Step 2 · gl", title: "g + l = gl", titleVi: "g + l = gl", formula: "g + l + oves → gloves",
          arrows: [["g … l", "gl", "Đọc g và l liền nhau."], ["gl + oves", "gloves", "Ghép gl với phần còn lại."]],
          en: "Say g and l together.", vi: "Đọc g và l liền nhau.", image: img("gloves"),
          examples: [["gl, gl, gloves", "gl, gl, găng tay"], ["gl, gl, glass", "gl, gl, cốc thủy tinh"]] },
        { step: "Step 3 · sl", title: "s + l = sl", titleVi: "s + l = sl", formula: "s + l + ippers → slippers",
          arrows: [["s … l", "sl", "Đọc s và l liền nhau."], ["sl + ippers", "slippers", "Ghép sl với phần còn lại."]],
          en: "Say s and l together.", vi: "Đọc s và l liền nhau.", image: img("slippers"),
          examples: [["sl, sl, slippers", "sl, sl, dép đi trong nhà"], ["sl, sl, slide", "sl, sl, cầu trượt"]] },
      ], slides: [
        { step: 1, image: img("clock"), top: "c + l", build: [["[key:c]", "âm c"], ["[key:l]", "âm l"], ["[key:cl|plain:ock]", "đồng hồ"]], vi: "c + l = cl: clock", say: "c. l. cl. clock." },
        { step: 1, image: img("clap"), top: "cl", line: "[key:cl|plain:ap]", vi: "vỗ tay", say: "cl. clap." },
        { step: 2, image: img("gloves"), top: "g + l", build: [["[be:g]", "âm g"], ["[be:l]", "âm l"], ["[be:gl|plain:oves]", "găng tay"]], vi: "g + l = gl: gloves", say: "g. l. gl. gloves." },
        { step: 2, image: img("glass"), top: "gl", line: "[be:gl|plain:ass]", vi: "cốc thủy tinh", say: "gl. glass." },
        { step: 3, image: img("slippers"), top: "s + l", build: [["[who:s]", "âm s"], ["[who:l]", "âm l"], ["[who:sl|plain:ippers]", "dép đi trong nhà"]], vi: "s + l = sl: slippers", say: "s. l. sl. slippers." },
        { step: 3, image: img("slide"), top: "sl", line: "[who:sl|plain:ide]", vi: "cầu trượt", say: "sl. slide." },
        { step: 3, images: [img("clock"), img("gloves"), img("slippers")], top: "Say it!", line: "[plain:A] [key:cl|plain:ock], [be:gl|plain:oves] [plain:and] [who:sl|plain:ippers].", vi: "Đồng hồ, găng tay và dép.", say: "A clock, gloves and slippers." },
        { step: 1, image: img("clock"), ask: { q: "[plain:_ _ ock]: [key:cl], [be:gl] [plain:or] [who:sl]?", a: "[key:cl|plain:ock]" }, vi: "Từ này bắt đầu bằng âm gì?", aVi: "clock: bắt đầu bằng cl.", say: "Which sound? clock." },
        { step: 3, image: img("slide"), ask: { q: "[plain:_ _ ide]: [key:cl], [be:gl] [plain:or] [who:sl]?", a: "[who:sl|plain:ide]" }, vi: "Từ này bắt đầu bằng âm gì?", aVi: "slide: bắt đầu bằng sl.", say: "Which sound? slide." },
      ] },
      oops: { right: "cl · gl · sl", rightVi: "cl · gl · sl", tip: "Read the two letters together, with no sound between them.", tipVi: "Đọc hai chữ liền nhau, không chen âm ở giữa (không đọc “cờ-lờ”)." },
    },

    /* ---------- Lesson 5 · Reading (page 60) ---------- */
    {
      id: "5", title: "Make a card for Mom", titleVi: "Làm thiệp tặng mẹ", sub: "Follow the steps to make a card", subVi: "Làm theo các bước để làm một tấm thiệp",
      stop: img("card-done"), page: 60, cols: 3,
      words: [
        w("paper", "giấy", "paper", "Take some paper.", "Lấy một tờ giấy.", { tag: "craft" }),
        w("fold", "gấp", "fold", "Fold the paper.", "Gấp tờ giấy lại.", { tag: "act" }),
        w("draw", "vẽ", "draw", "Draw a flower.", "Vẽ một bông hoa.", { tag: "act" }),
        w("color", "tô màu", "color", "Color the flower.", "Tô màu bông hoa.", { tag: "act" }),
        w("write", "viết", "write", "Write Happy Birthday, Mom.", "Viết Chúc mừng sinh nhật mẹ.", { tag: "act" }),
        w("give", "tặng, đưa", "give", "Give the card to Mom.", "Tặng tấm thiệp cho mẹ.", { tag: "act" }),
      ],
      reading: {
        title: "How to make a card", titleVi: "Cách làm thiệp",
        paras: [
          { en: "First, take some paper and fold it.", vi: "Đầu tiên, lấy một tờ giấy và gấp lại.", image: img("fold") },
          { en: "Then, draw a big flower on the front.", vi: "Sau đó, vẽ một bông hoa to ở mặt trước.", image: img("draw") },
          { en: "Next, color the flower.", vi: "Tiếp theo, tô màu bông hoa.", image: img("color") },
          { en: "Then, write “Happy Birthday, Mom!” inside.", vi: "Sau đó, viết “Chúc mừng sinh nhật mẹ!” ở bên trong.", image: img("write") },
          { en: "Last, give the card to Mom.", vi: "Cuối cùng, tặng tấm thiệp cho mẹ.", image: img("give") },
        ],
        source: "Our own short steps for the reading on Student Book page 60.",
        sourceVi: "Các bước do chúng mình viết ngắn gọn cho bài đọc trang 60.",
      },
      grammar: { title: "Giving steps", titleVi: "Nói các bước làm", steps: [
        { step: "Step 1 · Do it · Làm đi", title: "Start with the verb", titleVi: "Bắt đầu bằng động từ", formula: "Verb + the thing.",
          arrows: [["You fold the paper.", "Fold the paper.", "Hướng dẫn → bỏ you, bắt đầu bằng động từ."], ["Draws a flower.", "Draw a flower.", "Động từ giữ nguyên, không thêm s."]],
          en: "To tell someone what to do, start with the verb.", vi: "Để hướng dẫn, câu bắt đầu bằng động từ.", image: img("fold"),
          examples: [["Fold the paper.", "Gấp tờ giấy lại."], ["Draw a flower.", "Vẽ một bông hoa."]] },
        { step: "Step 2 · Order · Thứ tự", title: "First, then, last", titleVi: "Đầu tiên, sau đó, cuối cùng", formula: "First, + step. → Then, + step. → Last, + step.",
          arrows: [["step 1", "First, …", "Bước đầu → First."], ["step 2, 3", "Then, … / Next, …", "Bước giữa → Then hoặc Next."], ["the end", "Last, …", "Bước cuối → Last."]],
          en: "Say First, Then, Next and Last to put the steps in order.", vi: "Dùng First, Then, Next, Last để nói thứ tự các bước.", images: [img("fold"), img("color"), img("give")],
          examples: [["First, fold the paper.", "Đầu tiên, gấp tờ giấy."], ["Last, give the card to Mom.", "Cuối cùng, tặng thiệp cho mẹ."]] },
      ], slides: [
        { step: 1, image: img("fold"), top: "Do it!", build: [["[key:Fold]", "gấp"], ["[plain:the paper].", "tờ giấy"]], vi: "Gấp tờ giấy lại." },
        { step: 1, bad: "You draws a flower.", line: "[key:Draw] [plain:a flower].", vi: "Hướng dẫn: bắt đầu bằng động từ." },
        { step: 1, image: img("write"), line: "[key:Write] [plain:Happy Birthday, Mom].", vi: "Viết “Chúc mừng sinh nhật mẹ”." },
        { step: 2, images: [img("fold"), img("draw")], top: "In order", build: [["[ask:First],", "đầu tiên"], ["[key:fold] [plain:the paper].", "gấp tờ giấy"]], vi: "Đầu tiên, gấp tờ giấy." },
        { step: 2, image: img("color"), line: "[ask:Next], [key:color] [plain:the flower].", vi: "Tiếp theo, tô màu bông hoa." },
        { step: 2, image: img("give"), line: "[ask:Last], [key:give] [plain:the card to Mom].", vi: "Cuối cùng, tặng thiệp cho mẹ." },
        { step: 2, image: img("draw"), ask: { q: "[plain:Fold the paper.] [ask:Then] …?", a: "[ask:Then], [key:draw] [plain:a flower]." }, vi: "Gấp xong thì làm gì?", aVi: "Sau đó, vẽ một bông hoa." },
      ] },
      oops: { wrong: "You folds the paper.", right: "Fold the paper.", tip: "Steps start with the verb.", tipVi: "Câu hướng dẫn bắt đầu bằng động từ." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 61) ---------- */
    {
      id: "6", title: "Presents for Mom", titleVi: "Quà tặng mẹ", sub: "Ask what someone likes, then write about a present", subVi: "Hỏi ai đó thích gì, rồi viết về món quà",
      stop: img("flowers"), page: 61, cols: 4,
      words: [
        w("flowers", "hoa", "flowers", "Mom likes flowers.", "Mẹ thích hoa.", { tag: "gift" }),
        w("a book", "một quyển sách", "book", "Dad likes books.", "Bố thích sách.", { tag: "gift" }),
        w("a scarf", "khăn quàng", "scarf", "Grandma likes scarves.", "Bà thích khăn quàng.", { tag: "gift" }),
        w("a teddy bear", "gấu bông", "teddy-bear", "Billy likes teddy bears.", "Billy thích gấu bông.", { tag: "gift" }),
      ],
      listen: [
        { who: "Dad", vi: "Bố", he: "He", image: img("dad"), likes: "books", likesVi: "sách", not: "flowers", notVi: "hoa", gift: "a book", giftVi: "một quyển sách", giftImage: img("book") },
        { who: "Grandma", vi: "Bà", he: "She", image: img("grandma"), likes: "scarves", likesVi: "khăn quàng", not: "teddy bears", notVi: "gấu bông", gift: "a scarf", giftVi: "khăn quàng", giftImage: img("scarf") },
        { who: "Billy", vi: "Billy", he: "He", image: img("billy"), likes: "teddy bears", likesVi: "gấu bông", not: "books", notVi: "sách", gift: "a teddy bear", giftVi: "gấu bông", giftImage: img("teddy-bear") },
      ],
      writing: {
        title: "Presents for Mom", titleVi: "Quà tặng mẹ",
        likes: ["flowers", "books", "scarves", "chocolate", "cake"],
        notLikes: ["candy", "balloons", "nuts", "ties", "slippers"],
        gift: ["flowers", "a book", "a scarf", "chocolate", "a cake"],
      },
      grammar: { title: "Does she like …?", titleVi: "Cô ấy có thích … không?", steps: [
        { step: "Step 1 · Yes or no · Có hay không", title: "Does she like flowers?", titleVi: "Mẹ có thích hoa không?", formula: "Does + he / she + like + things? → Yes, she does. · No, she doesn’t.",
          arrows: [["She likes flowers.", "Does she like flowers?", "Hỏi có/không → Does ở đầu, likes bỏ s."], ["Yes, she likes.", "Yes, she does.", "Trả lời ngắn dùng does."], ["No, she not.", "No, she doesn’t.", "Không → doesn’t."]],
          en: "Ask with Does … like …? Answer Yes, she does or No, she doesn’t.", vi: "Hỏi bằng Does … like …? Đáp Yes, she does hoặc No, she doesn’t.", images: [img("mom"), img("flowers")],
          examples: [["Does Mom like flowers? Yes, she does.", "Mẹ có thích hoa không? Có, mẹ thích."], ["Does Dad like flowers? No, he doesn’t.", "Bố có thích hoa không? Không, bố không thích."]] },
        { step: "Step 2 · Short forms · Dạng rút gọn", title: "Full and short forms", titleVi: "Dạng đầy đủ và rút gọn", formula: "does + not → doesn’t",
          arrows: [["does not", "doesn’t", "Bỏ o, thêm dấu ’."], ["let us", "let’s", "Bỏ u, thêm dấu ’."], ["it is", "it’s", "Bỏ i, thêm dấu ’."]],
          en: "The short form has ’ where a letter goes away.", vi: "Dạng rút gọn có dấu ’ ở chỗ bỏ chữ cái.", image: img("mom"),
          examples: [["She does not like candy. She doesn’t like candy.", "Mẹ không thích kẹo."], ["Let us buy flowers. Let’s buy flowers.", "Mình mua hoa đi."]] },
      ], slides: [
        { step: 1, images: [img("mom"), img("flowers")], top: "Ask", build: [["[be:Does]", "có … không"], ["[who:she]", "mẹ"], ["[key:like]", "thích"], ["[plain:flowers]?", "hoa"]], vi: "Mẹ có thích hoa không?" },
        { step: 1, image: img("flowers"), top: "Yes!", line: "[plain:Yes,] [who:she] [be:does].", vi: "Có, mẹ thích." },
        { step: 1, image: img("candy"), top: "No!", line: "[plain:No,] [who:she] [be:doesn’t].", vi: "Không, mẹ không thích." },
        { step: 1, bad: "Does she likes flowers?", line: "[be:Does] [who:she] [key:like] [plain:flowers]?", vi: "Có Does thì like không có s." },
        { step: 2, pair: ["does not", "doesn’t"], vi: "Bỏ o, thêm dấu ’.", say: "does not. doesn’t." },
        { step: 2, pair: ["let us", "let’s"], vi: "Bỏ u, thêm dấu ’.", say: "let us. let’s." },
        { step: 2, pair: ["it is", "it’s"], vi: "Bỏ i, thêm dấu ’.", say: "it is. it’s." },
        { step: 1, images: [img("dad"), img("book")], ask: { q: "[be:Does] [who:Dad] [key:like] [plain:books]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Bố có thích sách không?", aVi: "Có, bố thích." },
        { step: 2, image: img("mom"), ask: { q: "[plain:does not] → ?", a: "[be:doesn’t]" }, vi: "Dạng rút gọn là gì?", aVi: "doesn’t" },
      ] },
      builder: {
        how: "Pick a present and yes or no, then tap a line to hear it.", howVi: "Chọn một món quà và có hay không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Which present?", labelVi: "Món quà nào?", options: gifts.map((g) => ({ label: g.word, image: g.image })) },
          { label: "Does Mom like it?", labelVi: "Mẹ có thích không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: momRows,
        legend: [["be", "does / doesn’t"], ["who", "Mom / she"], ["key", "like"], ["plain", "the present"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Yes, she likes.", right: "Yes, she does.", tip: "Short answers use does or doesn’t.", tipVi: "Câu trả lời ngắn dùng does hoặc doesn’t." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "chocolate", options: ["chocolate", "candy", "cake"], image: "assets/img/chocolate.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "balloon", options: ["balloon", "card", "present"], image: "assets/img/balloon.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "present", options: ["present", "cake", "balloon"], image: "assets/img/present.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "card", options: ["card", "candy", "chocolate"], image: "assets/img/card.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "cake", options: ["cake", "card", "candy"], image: "assets/img/cake.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "candy", options: ["candy", "present", "balloon"], image: "assets/img/candy.webp" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: It’s Grandma’s birthday tomorrow.", passage: "Rosy: It’s Grandma’s birthday tomorrow! Tim: Let’s buy presents!", answer: "True", image: "assets/img/story-1.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: Grandma likes chocolate.", passage: "Tim: Look! Chocolate and candy! Rosy: Grandma likes chocolate.", answer: "True", hint: "Read what Rosy says.", image: "assets/img/story-2.webp" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Tim wants a balloon.", passage: "Rosy: Let’s buy a card, too. Tim: And a balloon!", answer: "True", image: "assets/img/story-3.webp" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Let’s ___ presents!", answer: "buy", options: ["buy", "to buy", "buys"], hint: "After Let’s, use the verb with no to." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Does Grandma like the present?", passage: "Rosy: Happy birthday, Grandma! This present is for you. Grandma: Thank you! I love it!", answer: "Yes. She loves it.", options: ["Yes. She loves it.", "No. She likes cake.", "No. She wants a card."], hint: "Read what Grandma says." },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "Happy birthday! This present is ___ you.", answer: "for", accept: ["for"], image: "assets/img/present.webp" },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s buy a card, too.", words: ["Let’s", "buy", "a", "card,", "too."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What does he like? He ___ cake.", answer: "likes", options: ["likes", "like", "doesn’t"], image: "assets/img/likes-cake.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "She ___ like cake.", answer: "doesn’t", options: ["doesn’t", "don’t", "not"], image: "assets/img/not-cake.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What ___ she like?", answer: "does", options: ["does", "do", "is"] },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "He doesn’t ___ chocolate.", answer: "like", options: ["like", "likes", "liking"] },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "He likes cake.", options: ["He likes cake.", "He like cake.", "He liking cake."], hint: "he → likes", image: "assets/img/likes-cake.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "She doesn’t like cake.", options: ["She doesn’t like cake.", "She doesn’t likes cake.", "She don’t like cake."], hint: "doesn’t + like", image: "assets/img/not-cake.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "What does she like?", answer: "She likes balloons.", options: ["She likes balloons.", "She likes cake.", "She likes books."], image: "assets/img/likes-balloons.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which sentence is right?", answer: "He doesn’t like candy.", options: ["He doesn’t like candy.", "He likes candy.", "She likes candy."], image: "assets/img/not-candy.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which sentence is right?", answer: "She doesn’t like cake.", options: ["She doesn’t like cake.", "She likes cake.", "He doesn’t like cake."], image: "assets/img/not-cake.webp" },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "He ___ cake. (like)", answer: "likes", accept: ["likes"], hint: "he → + s", image: "assets/img/likes-cake.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "She doesn’t ___ cake. (thích)", answer: "like", accept: ["like"], hint: "After doesn’t: no s.", image: "assets/img/not-cake.webp" },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "What does he like?", words: ["What", "does", "he", "like?"] },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She doesn’t like cake.", words: ["She", "doesn’t", "like", "cake."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "pastries", options: ["pastries", "nuts", "tie"], image: "assets/img/pastries.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "nuts", options: ["nuts", "pastries", "neighbor"], image: "assets/img/nuts.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "tie", options: ["tie", "nuts", "card"], image: "assets/img/tie.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "The person in the house next to you is your ___.", answer: "neighbor", options: ["neighbor", "tie", "present"], image: "assets/img/neighbor.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Let’s ___ a tie for Dad.", answer: "buy", options: ["buy", "buys", "likes"] },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What does Mrs. Green like?", passage: "Mrs. Green is our neighbor. She likes pastries. Let’s buy pastries for her!", answer: "pastries", options: ["pastries", "nuts", "ties"] },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "What does Mr. Hill like?", passage: "Mr. Hill is our neighbor, too. He likes nuts. Let’s buy nuts for him!", answer: "nuts", options: ["nuts", "pastries", "ties"] },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: Dad likes ties.", passage: "Dad likes ties. He has a blue tie and a red tie.", answer: "True" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "One pastry, two ___", answer: "pastries", options: ["pastries", "pastry", "pastrys"], hint: "y → ies", image: "assets/img/pastries.webp" },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Mrs. Green likes pastries. Let’s buy pastries for ___.", answer: "her", options: ["her", "she", "he"], hint: "Mrs. = a woman" },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "Mr. Hill likes to eat ___. (các loại hạt)", answer: "nuts", accept: ["nuts"], hint: "More than one.", image: "assets/img/nuts.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s buy a tie for Dad.", words: ["Let’s", "buy", "a", "tie", "for", "Dad."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which sound does this word start with?", answer: "cl", options: ["cl", "gl", "sl"], image: "assets/img/clock.webp", speak: "clock" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which sound does this word start with?", answer: "gl", options: ["gl", "cl", "sl"], image: "assets/img/gloves.webp", speak: "gloves" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which sound does this word start with?", answer: "sl", options: ["sl", "gl", "cl"], image: "assets/img/slippers.webp", speak: "slippers" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "clock", options: ["clock", "gloves", "slippers"], image: "assets/img/clock.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "gloves", options: ["gloves", "glass", "clock"], image: "assets/img/gloves.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "slippers", options: ["slippers", "slide", "gloves"], image: "assets/img/slippers.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word starts with sl?", answer: "slide", options: ["slide", "clap", "glass"], image: "assets/img/slide.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word starts with cl?", answer: "clap", options: ["clap", "glass", "slide"], image: "assets/img/clap.webp" },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: glass starts with gl.", answer: "True", image: "assets/img/glass.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which word starts like clock?", answer: "clap", options: ["clap", "glass", "slide"], hint: "cl, cl", image: "assets/img/clock.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "clock", image: "assets/img/clock.webp", accept: ["clock"] },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "gloves", image: "assets/img/gloves.webp", accept: ["gloves"] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What do you do first?", passage: "First, take some paper and fold it. Then, draw a big flower on the front. Next, color the flower.", answer: "Fold the paper.", options: ["Fold the paper.", "Give the card to Mom.", "Color the flower."], hint: "Find the word First." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What do you do last?", passage: "Next, color the flower. Then, write “Happy Birthday, Mom!” inside. Last, give the card to Mom.", answer: "Give the card to Mom.", options: ["Give the card to Mom.", "Fold the paper.", "Draw a flower."], hint: "Find the word Last." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What do you draw on the card?", passage: "Then, draw a big flower on the front.", answer: "a big flower", options: ["a big flower", "a cake", "a balloon"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What do you write in the card?", passage: "Then, write “Happy Birthday, Mom!” inside.", answer: "Happy Birthday, Mom!", options: ["Happy Birthday, Mom!", "Thank you, Dad!", "I like flowers!"], hint: "Look for “ ”." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "paper", options: ["paper", "card", "present"], image: "assets/img/paper.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Which step is it?", answer: "Fold the paper.", options: ["Fold the paper.", "Color the flower.", "Give the card to Mom."], image: "assets/img/fold.webp" },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What do you do after you draw the flower?", passage: "Then, draw a big flower on the front. Next, color the flower.", answer: "color it", options: ["color it", "fold it", "give it to Mom"], hint: "Find the word Next." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: The card is for Mom.", passage: "Last, give the card to Mom.", answer: "True", image: "assets/img/card-done.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "___ a flower.", answer: "Draw", options: ["Draw", "Draws", "Drawing"], image: "assets/img/draw.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "First, fold the paper. ___, draw a flower.", answer: "Then", options: ["Then", "Last", "First"] },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "___ the card to Mom. (give)", answer: "Give", accept: ["Give", "give"] },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Color the flower.", words: ["Color", "the", "flower."] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Last, give the card to Mom.", words: ["Last,", "give", "the", "card", "to", "Mom."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "flowers", options: ["flowers", "a book", "a scarf"], image: "assets/img/flowers.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "a scarf", options: ["a scarf", "a teddy bear", "flowers"], image: "assets/img/scarf.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "a teddy bear", options: ["a teddy bear", "a book", "a scarf"], image: "assets/img/teddy-bear.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Dad likes books. He doesn’t like flowers. Which present is for Dad?", answer: "a book", options: ["a book", "flowers", "a teddy bear"], image: "assets/img/dad.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Grandma likes scarves. Which present is for Grandma?", answer: "a scarf", options: ["a scarf", "a book", "candy"], image: "assets/img/grandma.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Billy likes teddy bears. He doesn’t like books. Which present is for Billy?", answer: "a teddy bear", options: ["a teddy bear", "a book", "a tie"], image: "assets/img/billy.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Does Mom like flowers? Yes, she ___.", answer: "does", options: ["does", "likes", "is"], image: "assets/img/flowers.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Does Dad like flowers? No, he ___.", answer: "doesn’t", options: ["doesn’t", "don’t", "isn’t"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "She does not like cake. She ___ like cake.", answer: "doesn’t", options: ["doesn’t", "don’t", "does’nt"] },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Let us buy a card. ___ buy a card.", answer: "Let’s", options: ["Let’s", "Lets", "Lets’"], image: "assets/img/card.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "It’s a present.", options: ["It’s a present.", "Its a present.", "Its’ a present."], hint: "It is → It’s", image: "assets/img/present.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Write the short form. Let us buy flowers. ___ buy flowers.", answer: "Let’s", accept: ["Let’s", "Let's"], image: "assets/img/flowers.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Does Mom like flowers?", words: ["Does", "Mom", "like", "flowers?"] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Which present is for Grandpa’s feet?", answer: "slippers", options: ["slippers", "gloves", "a tie"], image: "assets/img/slippers.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "Grandma likes chocolate. Which present is for her?", answer: "chocolate", options: ["chocolate", "nuts", "a tie"], image: "assets/img/grandma.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "What does he like? He ___ nuts.", answer: "likes", options: ["likes", "like", "doesn’t"], image: "assets/img/mr-hill.webp" },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "Let’s buy a ___ for Grandma’s birthday.", answer: "cake", options: ["cake", "clap", "fold"], image: "assets/img/cake.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "Which word starts like gloves?", answer: "glass", options: ["glass", "clock", "slide"] },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "What does she like?", options: ["What does she like?", "What does she likes?", "What do she like?"], hint: "does + like" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit7-present-shop", title: "Present Shop", titleWords: ["Present", "Shop"], course: "Family and Friends 2 · Unit 7", unit: "Let’s buy presents!",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "the neighborhood present shop the day before Grandma’s birthday: the child shops aisle by aisle and fills a gift basket for her",
      navigation: "a row of wrapped gift boxes on the shop counter, one per lesson, each tied with a ribbon once its words are heard; then the gift basket, the question jar and the games",
      signature: "words on hanging price tags that get a ribbon bow once heard; grammar on folded greeting cards that open into the step-by-step slides; a like-o-meter (smile or frown) for who likes what; a gift basket the child fills and ties up in the big review",
      fonts: ["Coiny", "Mulish", "Sriracha"],
      palette: ["#4a1f4f", "#f7c873", "#a3255b", "#8fd9c2", "#3157a8", "#fff6ec", "#d6336c"],
      motifs: ["wrapping paper dots", "ribbon bows", "price tags on string", "greeting cards", "gift basket"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy and Tim inside a bright neighborhood gift shop, holding a shopping basket in front of shelves of presents, balloons and cakes", line: "Help Rosy and Tim buy presents for Grandma’s birthday.", lineVi: "Giúp Rosy và Tim mua quà sinh nhật cho bà.", start: "Open the shop", focus: "60% 50%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding a wrapped present with a big bow", hello: "Hi, I’m Rosy! Let’s fill Grandma’s gift basket.", helloVi: "Chào em, mình là Rosy! Cùng lấp đầy giỏ quà cho bà nhé." },
    people, treats, gifts,
    lessons,
    final: {
      intro: "Answer a question to put each present into Grandma’s gift basket.", introVi: "Trả lời câu hỏi để bỏ từng món quà vào giỏ quà của bà.",
      stop: img("basket"),
      summary: [
        { lesson: "Special days", lessonVi: "Những ngày đặc biệt", cue: "Let’s buy presents!", cueVi: "Mình đi mua quà đi!", reply: "This present is for you. Thank you!", replyVi: "Món quà này là của bạn. Cảm ơn!", key: "Let’s + verb", keyVi: "Let’s + động từ" },
        { lesson: "What does he like?", lessonVi: "Bạn ấy thích gì?", cue: "What does he like?", cueVi: "Ông thích gì?", reply: "He likes cake. He doesn’t like candy.", replyVi: "Ông thích bánh kem. Ông không thích kẹo.", key: "likes / doesn’t like", keyVi: "thích / không thích" },
        { lesson: "Our neighbors", lessonVi: "Hàng xóm", cue: "What does Mrs. Green like?", cueVi: "Cô Green thích gì?", reply: "She likes pastries. Let’s buy pastries for her.", replyVi: "Cô ấy thích bánh ngọt. Mình mua bánh ngọt cho cô ấy đi.", key: "buy … for + person", keyVi: "mua … cho + người" },
        { lesson: "cl, gl, sl", lessonVi: "Âm ghép", cue: "clock, gloves, slippers", cueVi: "đồng hồ, găng tay, dép", reply: "A clock, gloves and slippers. Presents for my family!", replyVi: "Đồng hồ, găng tay và dép. Quà cho gia đình mình!", key: "cl · gl · sl", keyVi: "đọc liền hai âm" },
        { lesson: "Make a card for Mom", lessonVi: "Làm thiệp tặng mẹ", cue: "First, fold the paper.", cueVi: "Đầu tiên, gấp tờ giấy.", reply: "Last, give the card to Mom.", replyVi: "Cuối cùng, tặng thiệp cho mẹ.", key: "First, Then, Next, Last", keyVi: "thứ tự các bước" },
        { lesson: "Presents for Mom", lessonVi: "Quà tặng mẹ", cue: "Does Mom like flowers?", cueVi: "Mẹ có thích hoa không?", reply: "Yes, she does.", replyVi: "Có, mẹ thích.", key: "does not = doesn’t", keyVi: "dạng rút gọn" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "basket",
      items: [
        { word: "chocolate", vi: "sô-cô-la", image: img("chocolate") },
        { word: "cake", vi: "bánh kem", image: img("cake") },
        { word: "card", vi: "thiệp", image: img("card") },
        { word: "balloon", vi: "bóng bay", image: img("balloon") },
        { word: "pastries", vi: "bánh ngọt", image: img("pastries") },
        { word: "nuts", vi: "các loại hạt", image: img("nuts") },
        { word: "gloves", vi: "găng tay", image: img("gloves") },
        { word: "slippers", vi: "dép đi trong nhà", image: img("slippers") },
        { word: "flowers", vi: "hoa", image: img("flowers") },
        { word: "a scarf", vi: "khăn quàng", image: img("scarf") },
      ],
      board: "{n} of {total} presents in the basket", boardVi: "Đã có {n}/{total} món quà trong giỏ",
      got: "Yes! The {word} goes in the basket.", gotVi: "Đúng rồi! Bỏ {vi} vào giỏ nào.",
      all: "The basket is full! Tie the ribbon and give it to Grandma.", allVi: "Giỏ quà đầy rồi! Thắt nơ và tặng bà thôi.",
      again: "Fill a new basket", againVi: "Làm giỏ quà mới",
      how: "Answer to put the next present in the basket.",
      cheerAll: "Happy birthday, Grandma!", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
