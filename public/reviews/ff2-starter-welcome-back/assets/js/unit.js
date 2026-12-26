/* The Welcome-Back Bus, Family and Friends 2, Starter “Welcome back!”.
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/bus.js.

   IMPORTANT: the Student Book for this Starter was not available when this page was made, and no Book 2 Starter
   content was in the repository. The four lessons below are rebuilt from what is known of Family and Friends 2
   (2nd edition, Oxford): back-to-school greetings with Rosy, Tim and Billy, the Book 1 toys and colours, the days of
   the week, and numbers 11–20. Check them against the book (pages 4–7) and change the words, lines and questions
   where the book differs. The page and the slides say this too.

   Pictures: most are stand-ins copied from other Cali units (ART-PROMPTS.md lists where each came from and a prompt
   for new art); the day pictures are drawn by code and the number cards are the Book 1 Unit 13 cards. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (zoom: [x %, y %, scale]) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#6b2d12", accent1: "#ffc21a", accent2: "#1c7a70", accent3: "#ff8a5c", accent4: "#3f7a34", paper: "#fff8e7", ink: "#22262e" };
  const NOTE = "Rebuilt from what we know of Family and Friends 2 (2nd edition): check it against the Student Book.";
  const NOTE_VI = "Nội dung soạn lại theo hiểu biết về Family and Friends 2 (bản 2): cần đối chiếu với sách học sinh.";

  /* ---------- Lesson 1 · Hello again! ---------- */
  const story = {
    title: "Welcome back!", titleVi: "Chào mừng trở lại!", right: ["Tim", "Mom"],
    panels: [
      { image: img("our-bags"), alt: "Rosy and Tim hold up their school bags in the classroom", lines: [
        ["Rosy", "Hello! I’m Rosy. I’m seven.", "Xin chào! Mình là Rosy. Mình bảy tuổi."],
        ["Tim", "Hi! I’m Tim. I’m eight. Rosy is my sister.", "Chào các bạn! Mình là Tim. Mình tám tuổi. Rosy là em gái mình."]] },
      { image: img("billy"), alt: "Billy hugs his teddy bear and smiles", lines: [
        ["Rosy", "This is my little brother. His name’s Billy.", "Đây là em trai nhỏ của mình. Em ấy tên là Billy."],
        ["Billy", "I’m three!", "Em ba tuổi!"]] },
      { image: img("family"), alt: "Rosy’s whole family together in a big picture frame", lines: [
        ["Tim", "This is my mom and this is my dad.", "Đây là mẹ mình và đây là bố mình."],
        ["Rosy", "And this is my grandma and my grandpa.", "Còn đây là bà và ông của mình."]] },
      { image: img("hero"), alt: "Rosy, Tim and their friends walk in through the school gates", lines: [
        ["Mom", "Welcome back to school, children!", "Chào mừng các con trở lại trường!"],
        ["Tim", "Bye, Mom! Bye, Billy!", "Tạm biệt mẹ! Tạm biệt Billy!"]] },
    ],
  };

  const people = [
    w("Rosy", "Rosy (bạn gái)", "rosy", "Hello! I’m Rosy. I’m seven.", "Xin chào! Mình là Rosy. Mình bảy tuổi.", { age: 7, who: "She" }),
    w("Tim", "Tim (anh trai của Rosy)", "tim", "I’m Tim. I’m eight.", "Mình là Tim. Mình tám tuổi.", { age: 8, who: "He" }),
    w("Billy", "Billy (em trai nhỏ)", "billy", "This is my little brother, Billy.", "Đây là em trai nhỏ của mình, Billy.", { age: 3, who: "He" }),
    w("mom", "mẹ", "mom", "This is my mom.", "Đây là mẹ mình.", { who: "She" }),
    w("dad", "bố", "dad", "This is my dad.", "Đây là bố mình.", { who: "He" }),
    w("grandma", "bà", "grandma", "This is my grandma.", "Đây là bà của mình.", { who: "She" }),
    w("grandpa", "ông", "grandpa", "This is my grandpa.", "Đây là ông của mình.", { who: "He" }),
  ];

  const days = [
    ["Monday", "thứ Hai", "I go to school on Monday."], ["Tuesday", "thứ Ba", "Tuesday comes after Monday."],
    ["Wednesday", "thứ Tư", "It’s Wednesday today."], ["Thursday", "thứ Năm", "Thursday comes after Wednesday."],
    ["Friday", "thứ Sáu", "I go to school on Friday."], ["Saturday", "thứ Bảy", "I play on Saturday."],
    ["Sunday", "Chủ nhật", "I see Grandma on Sunday."],
  ];
  const daysVi = ["Mình đi học vào thứ Hai.", "Thứ Ba đến sau thứ Hai.", "Hôm nay là thứ Tư.", "Thứ Năm đến sau thứ Tư.",
    "Mình đi học vào thứ Sáu.", "Mình đi chơi vào thứ Bảy.", "Mình thăm bà vào Chủ nhật."];

  const nums = [
    [11, "eleven", "mười một", "Ten plus one is eleven."], [12, "twelve", "mười hai", "I have twelve balls."],
    [13, "thirteen", "mười ba", "Ten plus three is thirteen."], [14, "fourteen", "mười bốn", "There are fourteen cars."],
    [15, "fifteen", "mười lăm", "Fifteen teddy bears!"], [16, "sixteen", "mười sáu", "Ten plus six is sixteen."],
    [17, "seventeen", "mười bảy", "I can count to seventeen."], [18, "eighteen", "mười tám", "Eighteen dolls!"],
    [19, "nineteen", "mười chín", "Ten plus nine is nineteen."], [20, "twenty", "hai mươi", "Ten plus ten is twenty."],
  ];
  const numsVi = ["Mười cộng một là mười một.", "Mình có mười hai quả bóng.", "Mười cộng ba là mười ba.", "Có mười bốn chiếc ô tô.",
    "Mười lăm chú gấu bông!", "Mười cộng sáu là mười sáu.", "Mình đếm được đến mười bảy.", "Mười tám con búp bê!",
    "Mười cộng chín là mười chín.", "Mười cộng mười là hai mươi."];

  const lessons = [
    {
      id: "1", title: "Hello again!", titleVi: "Xin chào lần nữa!", sub: "Meet Rosy, Tim, Billy and their family.", subVi: "Gặp Rosy, Tim, Billy và gia đình các bạn.",
      stop: img("our-bags"), note: NOTE, noteVi: NOTE_VI,
      words: people,
      story,
      grammar: { title: "Say hello", titleVi: "Chào hỏi", steps: [
        { step: "Step 1 · Name · Tên", title: "Say your name", titleVi: "Nói tên của em", formula: "I’m + name\nMy name’s + name",
          arrows: [["I Rosy.", "I’m Rosy.", "Cần ’m (am) sau I."],
            ["My name Tim.", "My name’s Tim.", "Cần ’s (is) sau name."],
            ["My name is", "My name’s", "My name’s là cách nói ngắn của My name is."]],
          en: "Say I’m or My name’s, then your name.", vi: "Nói I’m hoặc My name’s, rồi đến tên của em.", image: img("rosy"),
          examples: [["Hello! I’m Rosy.", "Xin chào! Mình là Rosy."], ["What’s your name? My name’s Tim.", "Bạn tên là gì? Mình tên là Tim."]] },
        { step: "Step 2 · Age · Tuổi", title: "Ask and say your age", titleVi: "Hỏi và nói tuổi", formula: "How old + are + you?\nI’m + number",
          arrows: [["I have seven.", "I’m seven.", "Nói tuổi → dùng I’m, không dùng have."],
            ["How old you are?", "How old are you?", "Câu hỏi: are đứng trước you."]],
          en: "Ask How old are you? Answer I’m and a number.", vi: "Hỏi How old are you? Trả lời I’m + số tuổi.", image: img("tim"),
          examples: [["How old are you? I’m eight.", "Bạn mấy tuổi? Mình tám tuổi."], ["I’m seven.", "Mình bảy tuổi."]] },
        { step: "Step 3 · This is · Đây là", title: "Say who it is", titleVi: "Giới thiệu người thân", formula: "This is + my + family word",
          arrows: [["This my brother.", "This is my brother.", "Cần is sau This."],
            ["This is I mom.", "This is my mom.", "Của mình → my."],
            ["Who is this?", "Who’s this?", "Who’s là cách nói ngắn của Who is."]],
          en: "This is my, then the person.", vi: "This is my + người trong gia đình.", image: img("family"),
          examples: [["This is my mom.", "Đây là mẹ mình."], ["Who’s this? This is my grandpa.", "Đây là ai? Đây là ông của mình."]] },
      ], slides: [
        { step: 1, image: img("rosy"), top: "I’m …", build: [["[who:I|be:’m]", "mình là"], ["[key:Rosy].", "Rosy"]], vi: "Mình là Rosy." },
        { step: 1, image: img("tim"), top: "My name’s …", build: [["[who:My name|be:’s]", "tên mình là"], ["[key:Tim].", "Tim"]], vi: "Mình tên là Tim." },
        { step: 1, pair: ["My name’s", "My name is"], vi: "My name’s là cách nói ngắn của My name is.", say: "My name’s. My name is." },
        { step: 1, bad: "I Rosy.", line: "[who:I|be:’m] [key:Rosy].", vi: "Đừng quên ’m." },
        { step: 2, image: img("tim"), top: "How old?", build: [["[ask:How old]", "mấy tuổi"], ["[be:are]", "thì"], ["[who:you]?", "bạn"]], vi: "Bạn mấy tuổi?" },
        { step: 2, image: img("tim"), top: "I’m eight.", build: [["[who:I|be:’m]", "mình"], ["[key:eight].", "tám tuổi"]], vi: "Mình tám tuổi." },
        { step: 2, bad: "I have seven.", line: "[who:I|be:’m] [key:seven].", vi: "Nói tuổi: I’m + số." },
        { step: 3, image: img("mom"), top: "This is …", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[plain:my]", "của mình"], ["[key:mom].", "mẹ"]], vi: "Đây là mẹ mình." },
        { step: 3, image: img("billy"), top: "My brother", line: "[who:This] [be:is] [plain:my] [key:brother], [key:Billy].", vi: "Đây là em trai mình, Billy." },
        { step: 3, bad: "This my brother.", line: "[who:This] [be:is] [plain:my] [key:brother].", vi: "Cần is." },
        { step: 3, image: img("grandpa"), ask: { q: "[ask:Who|be:’s] [who:this]?", a: "[who:This] [be:is] [plain:my] [key:grandpa]." }, vi: "Đây là ai?", aVi: "Đây là ông của mình." },
        { step: 2, image: img("rosy"), ask: { q: "[ask:How old] [be:is] [who:Rosy]?", a: "[who:She|be:’s] [key:seven]." }, vi: "Rosy mấy tuổi?", aVi: "Bạn ấy bảy tuổi." },
      ] },
      builder: {
        how: "Rosy shows you her family. Pick a person, then tap a line to hear it.", howVi: "Rosy giới thiệu gia đình. Chọn một người, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a person", labelVi: "Chọn một người", options: [
          ["Tim", "tim"], ["Billy", "billy"], ["mom", "mom"], ["dad", "dad"], ["grandma", "grandma"], ["grandpa", "grandpa"]].map(([label, pic]) => ({ label, image: img(pic) })) }],
        rows: [["brother", "anh trai"], ["little brother", "em trai nhỏ"], ["mom", "mẹ"], ["dad", "bố"], ["grandma", "bà"], ["grandpa", "ông"]]
          .map(([word, rv], i) => ({ pick: [i], q: "[ask:Who|be:’s] [who:this]?", a: `[who:This] [be:is] [plain:my] [key:${word}].`, qVi: "Đây là ai?", aVi: `Đây là ${rv} của mình.` })),
        legend: [["ask", "Who’s …?"], ["who", "this"], ["be", "is"], ["key", "the person"], ["plain", "my"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Rosy says", answerLabelVi: "Rosy nói",
      },
      oops: { wrong: "I have seven.", right: "I’m seven.", tip: "Say your age with I’m, not I have.", tipVi: "Nói tuổi dùng I’m, không dùng I have." },
    },

    /* ---------- Lesson 2 · My toys ---------- */
    {
      id: "2", title: "My toys", titleVi: "Đồ chơi của em", sub: "What’s this? What colour is it?", subVi: "Đây là gì? Nó màu gì?",
      stop: img("lost-toys"), note: NOTE, noteVi: NOTE_VI,
      words: [
        w("ball", "quả bóng", "ball", "It’s a black and white ball.", "Đó là một quả bóng màu đen trắng.", { zoom: [40, 22, 2.4], colour: "black and white" }),
        w("doll", "búp bê", "doll", "It’s a doll. Her dress is pink.", "Đó là một con búp bê. Váy của bạn ấy màu hồng.", { zoom: [40, 20, 2.4], colour: "pink" }),
        w("teddy bear", "gấu bông", "teddy-bear", "I have a brown teddy bear.", "Mình có một chú gấu bông màu nâu.", { zoom: [62, 16, 2.6], colour: "brown" }),
        w("car", "ô tô", "car", "It’s a blue car.", "Đó là một chiếc ô tô màu xanh dương.", { zoom: [80, 74, 2.4], colour: "blue" }),
        w("bike", "xe đạp", "bike", "I have a purple bike.", "Mình có một chiếc xe đạp màu tím.", { zoom: [85, 64, 2.2], colour: "purple" }),
        w("yo-yo", "cái yo-yo", "yo-yo", "It’s a yellow yo-yo.", "Đó là một cái yo-yo màu vàng.", { zoom: [52, 16, 2.4], colour: "yellow" }),
      ],
      grammar: { title: "Toys and colours", titleVi: "Đồ chơi và màu sắc", steps: [
        { step: "Step 1 · What · Cái gì", title: "What’s this?", titleVi: "Đây là cái gì?", formula: "What’s + this?\nIt’s + a + toy",
          arrows: [["It a ball.", "It’s a ball.", "Cần ’s (is) sau It."],
            ["It’s ball.", "It’s a ball.", "Một đồ vật → thêm a."],
            ["What is", "What’s", "What’s là cách nói ngắn của What is."]],
          en: "Ask What’s this? Answer It’s a and the toy.", vi: "Hỏi What’s this? Trả lời It’s a + đồ chơi.", image: img("ball"),
          examples: [["What’s this? It’s a ball.", "Đây là cái gì? Đó là quả bóng."], ["It’s a teddy bear.", "Đó là một chú gấu bông."]] },
        { step: "Step 2 · Colour · Màu", title: "What colour is it?", titleVi: "Nó màu gì?", formula: "What colour + is + it?\nIt’s + colour",
          arrows: [["What colour it is?", "What colour is it?", "Câu hỏi: is đứng trước it."],
            ["It’s a car blue.", "It’s a blue car.", "Màu đứng trước đồ vật."]],
          en: "The colour comes before the toy: a blue car.", vi: "Màu đứng trước đồ vật: a blue car.", image: img("car"),
          examples: [["What colour is it? It’s blue.", "Nó màu gì? Nó màu xanh dương."], ["It’s a yellow yo-yo.", "Đó là một cái yo-yo màu vàng."]] },
        { step: "Step 3 · Have · Có", title: "Say what you have", titleVi: "Nói em có gì", formula: "I have + a + colour + toy",
          arrows: [["I has a doll.", "I have a doll.", "Với I → have."],
            ["I have a bike purple.", "I have a purple bike.", "Màu đứng trước đồ vật."]],
          en: "I have a, then the colour, then the toy.", vi: "I have a + màu + đồ chơi.", image: img("bike"),
          examples: [["I have a purple bike.", "Mình có một chiếc xe đạp màu tím."], ["I have a brown teddy bear.", "Mình có một chú gấu bông màu nâu."]] },
      ], slides: [
        { step: 1, image: img("ball"), top: "What’s this?", build: [["[ask:What|be:’s]", "cái gì"], ["[who:this]?", "đây là"]], vi: "Đây là cái gì?" },
        { step: 1, image: img("ball"), top: "It’s a ball.", build: [["[who:It|be:’s]", "đó là"], ["[plain:a]", "một"], ["[key:ball].", "quả bóng"]], vi: "Đó là một quả bóng." },
        { step: 1, bad: "It’s ball.", line: "[who:It|be:’s] [plain:a] [key:ball].", vi: "Một đồ vật → thêm a." },
        { step: 2, image: img("car"), top: "What colour?", build: [["[ask:What colour]", "màu gì"], ["[be:is]", "thì"], ["[who:it]?", "nó"]], vi: "Nó màu gì?" },
        { step: 2, image: img("car"), top: "Blue", build: [["[who:It|be:’s]", "đó là"], ["[plain:a]", "một"], ["[key:blue]", "màu xanh dương"], ["[plain:car].", "ô tô"]], vi: "Đó là một chiếc ô tô màu xanh dương." },
        { step: 2, bad: "It’s a car blue.", line: "[who:It|be:’s] [plain:a] [key:blue] [plain:car].", vi: "Màu đứng trước đồ vật." },
        { step: 3, image: img("bike"), top: "I have …", build: [["[who:I] [be:have]", "mình có"], ["[plain:a]", "một"], ["[key:purple]", "màu tím"], ["[plain:bike].", "xe đạp"]], vi: "Mình có một chiếc xe đạp màu tím." },
        { step: 3, bad: "I has a doll.", line: "[who:I] [be:have] [plain:a] [key:doll].", vi: "I → have." },
        { step: 1, image: img("yo-yo"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:yo-yo]." }, vi: "Đây là cái gì?", aVi: "Đó là một cái yo-yo." },
        { step: 2, image: img("teddy-bear"), ask: { q: "[ask:What colour] [be:is] [who:it]?", a: "[who:It|be:’s] [key:brown]." }, vi: "Nó màu gì?", aVi: "Nó màu nâu." },
      ] },
      builder: {
        how: "Pick a toy, then tap a line to hear it.", howVi: "Chọn một đồ chơi, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a toy", labelVi: "Chọn một đồ chơi", options: [
          ["ball", "ball"], ["doll", "doll"], ["teddy bear", "teddy-bear"], ["car", "car"], ["bike", "bike"], ["yo-yo", "yo-yo"]].map(([label, pic]) => ({ label, image: img(pic) })) }],
        rows: [["ball", "black and white", "quả bóng", "đen trắng"], ["doll", "pink", "búp bê", "hồng"], ["teddy bear", "brown", "gấu bông", "nâu"],
          ["car", "blue", "ô tô", "xanh dương"], ["bike", "purple", "xe đạp", "tím"], ["yo-yo", "yellow", "yo-yo", "vàng"]]
          .map(([t, c, tv, cv], i) => ({ pick: [i], q: "[ask:What|be:’s] [who:this]?", a: `[who:It|be:’s] [plain:a] [key:${c}] [plain:${t}].`, qVi: "Đây là cái gì?", aVi: `Đó là ${tv} màu ${cv}.` })),
        legend: [["ask", "What …?"], ["who", "it / this"], ["be", "’s = is"], ["key", "the colour"], ["plain", "a + toy"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Tim says", answerLabelVi: "Tim nói",
      },
      oops: { wrong: "It’s a car blue.", right: "It’s a blue car.", tip: "The colour comes before the toy.", tipVi: "Màu đứng trước đồ vật." },
    },

    /* ---------- Lesson 3 · Days of the week ---------- */
    {
      id: "3", title: "Days of the week", titleVi: "Các ngày trong tuần", sub: "What day is it today?", subVi: "Hôm nay là thứ mấy?",
      stop: img("week"), note: NOTE, noteVi: NOTE_VI,
      words: days.map(([word, v, m], i) => w(word, v, word.toLowerCase(), m, daysVi[i], { n: i + 1, fit: true })),
      grammar: { title: "Days", titleVi: "Ngày trong tuần", steps: [
        { step: "Step 1 · Today · Hôm nay", title: "What day is it today?", titleVi: "Hôm nay là thứ mấy?", formula: "What day + is + it today?\nIt’s + day",
          arrows: [["It Monday.", "It’s Monday.", "Cần ’s (is) sau It."],
            ["It’s monday.", "It’s Monday.", "Tên ngày luôn viết hoa chữ đầu."]],
          en: "Days start with a capital letter: Monday.", vi: "Tên ngày luôn viết hoa chữ cái đầu: Monday.", image: img("wake-up"),
          examples: [["What day is it today? It’s Monday.", "Hôm nay là thứ mấy? Hôm nay là thứ Hai."], ["It’s Saturday today.", "Hôm nay là thứ Bảy."]] },
        { step: "Step 2 · After · Sau", title: "Days in order", titleVi: "Các ngày theo thứ tự", formula: "day + comes after + day",
          arrows: [["Tuesday comes after Wednesday.", "Tuesday comes after Monday.", "Thứ tự: Monday, Tuesday, Wednesday …"],
            ["Tuesday come after Monday.", "Tuesday comes after Monday.", "Một ngày → comes (thêm s)."]],
          en: "Monday is the first day. Then Tuesday, Wednesday …", vi: "Monday là ngày đầu tuần. Rồi đến Tuesday, Wednesday …", image: img("week"),
          examples: [["Monday, Tuesday, Wednesday, Thursday.", "Thứ Hai, thứ Ba, thứ Tư, thứ Năm."], ["Friday, Saturday, Sunday.", "Thứ Sáu, thứ Bảy, Chủ nhật."], ["Tuesday comes after Monday.", "Thứ Ba đến sau thứ Hai."]] },
        { step: "Step 3 · On · Vào", title: "Say what you do on a day", titleVi: "Nói em làm gì vào ngày nào", formula: "I + verb + on + day",
          arrows: [["in Monday", "on Monday", "Trước tên ngày → dùng on."],
            ["I go to school on Sunday.", "I go to school on Monday.", "Đi học: thứ Hai đến thứ Sáu."]],
          en: "Use on before a day: on Monday.", vi: "Dùng on trước tên ngày: on Monday.", image: img("hero"),
          examples: [["I go to school on Monday.", "Mình đi học vào thứ Hai."], ["I play on Saturday.", "Mình đi chơi vào thứ Bảy."]] },
      ], slides: [
        { step: 1, image: img("wake-up"), top: "What day?", build: [["[ask:What day]", "thứ mấy"], ["[be:is]", "là"], ["[who:it] [plain:today]?", "hôm nay"]], vi: "Hôm nay là thứ mấy?" },
        { step: 1, image: img("monday"), top: "It’s Monday.", build: [["[who:It|be:’s]", "hôm nay là"], ["[key:Monday].", "thứ Hai"]], vi: "Hôm nay là thứ Hai." },
        { step: 1, bad: "It’s monday.", line: "[who:It|be:’s] [key:Monday].", vi: "Viết hoa chữ M." },
        { step: 2, image: img("week"), top: "In order", line: "[key:Monday], [key:Tuesday], [key:Wednesday], [key:Thursday] …", vi: "Thứ Hai, thứ Ba, thứ Tư, thứ Năm …" },
        { step: 2, image: img("week"), top: "The weekend", line: "[key:Friday], [key:Saturday], [key:Sunday].", vi: "Thứ Sáu, thứ Bảy, Chủ nhật." },
        { step: 2, image: img("tuesday"), top: "After", build: [["[key:Tuesday]", "thứ Ba"], ["[be:comes]", "đến"], ["[ask:after]", "sau"], ["[key:Monday].", "thứ Hai"]], vi: "Thứ Ba đến sau thứ Hai." },
        { step: 2, bad: "Tuesday come after Monday.", line: "[key:Tuesday] [be:comes] [ask:after] [key:Monday].", vi: "comes có s." },
        { step: 3, image: img("hero"), top: "On Monday", build: [["[who:I] [be:go]", "mình đi"], ["[plain:to school]", "học"], ["[ask:on]", "vào"], ["[key:Monday].", "thứ Hai"]], vi: "Mình đi học vào thứ Hai." },
        { step: 3, bad: "in Monday", line: "[ask:on] [key:Monday]", vi: "Trước tên ngày: on." },
        { step: 1, image: img("friday"), ask: { q: "[ask:What day] [be:is] [who:it] [plain:today]?", a: "[who:It|be:’s] [key:Friday]." }, vi: "Hôm nay là thứ mấy?", aVi: "Hôm nay là thứ Sáu." },
        { step: 2, image: img("sunday"), ask: { q: "[ask:What day] [be:comes] [ask:after] [key:Saturday]?", a: "[key:Sunday]." }, vi: "Ngày nào đến sau thứ Bảy?", aVi: "Chủ nhật." },
      ] },
      oops: { wrong: "It’s monday.", right: "It’s Monday.", tip: "Days always start with a capital letter.", tipVi: "Tên ngày luôn viết hoa chữ cái đầu." },
    },

    /* ---------- Lesson 4 · Numbers 11 to 20 ---------- */
    {
      id: "4", title: "Numbers 11 to 20", titleVi: "Số từ 11 đến 20", sub: "Count to twenty. How many?", subVi: "Đếm đến hai mươi. Có bao nhiêu?",
      stop: img("toys"), note: NOTE, noteVi: NOTE_VI,
      words: nums.map(([n, word, v, m], i) => w(word, v, `num-${n}`, m, numsVi[i], { num: n, fit: true })),
      grammar: { title: "Count to twenty", titleVi: "Đếm đến hai mươi", steps: [
        { step: "Step 1 · teen · Số mười mấy", title: "Numbers with teen", titleVi: "Số có đuôi teen", formula: "number + teen",
          arrows: [["threeteen", "thirteen", "three → thir + teen."],
            ["fiveteen", "fifteen", "five → fif + teen."],
            ["six", "sixteen", "Thêm teen → số mười mấy."]],
          en: "From 13 to 19, add teen. 11 and 12 are different: eleven, twelve.", vi: "Từ 13 đến 19 thêm teen. 11 và 12 khác: eleven, twelve.", images: [img("num-13"), img("num-16")],
          examples: [["thirteen, fourteen, fifteen", "mười ba, mười bốn, mười lăm"], ["sixteen, seventeen, eighteen, nineteen", "mười sáu, mười bảy, mười tám, mười chín"], ["eleven, twelve, twenty", "mười một, mười hai, hai mươi"]] },
        { step: "Step 2 · How many · Bao nhiêu", title: "How many?", titleVi: "Có bao nhiêu?", formula: "How many + things?\nnumber + things",
          arrows: [["How many ball?", "How many balls?", "How many + thêm s."],
            ["fifteen teddy bear", "fifteen teddy bears", "Nhiều hơn một → thêm s."]],
          en: "How many? Say the number and add s.", vi: "How many? Nói số và thêm s.", image: img("teddies"),
          examples: [["How many teddy bears? Fifteen teddy bears.", "Có bao nhiêu chú gấu bông? Mười lăm chú gấu bông."], ["How many balls? Twelve balls.", "Có bao nhiêu quả bóng? Mười hai quả bóng."]] },
        { step: "Step 3 · Plus · Cộng", title: "Do the sums", titleVi: "Làm phép cộng", formula: "number + plus + number + is + number",
          arrows: [["ten + one = eleven", "Ten plus one is eleven.", "+ đọc là plus, = đọc là is."],
            ["Ten plus two is twelf.", "Ten plus two is twelve.", "twelve có ve ở cuối."]],
          en: "Say + as plus and = as is.", vi: "Dấu + đọc là plus, dấu = đọc là is.", images: [img("num-11"), img("num-20")],
          examples: [["Ten plus one is eleven.", "Mười cộng một là mười một."], ["Ten plus ten is twenty.", "Mười cộng mười là hai mươi."]] },
      ], slides: [
        { step: 1, image: img("num-16"), top: "six, sixteen", pair: ["six", "sixteen"], vi: "six → sixteen (mười sáu).", say: "six. sixteen." },
        { step: 1, image: img("num-13"), top: "thirteen", bad: "threeteen", line: "[key:thir|plain:teen]", vi: "three → thirteen." },
        { step: 1, image: img("num-15"), top: "fifteen", bad: "fiveteen", line: "[key:fif|plain:teen]", vi: "five → fifteen." },
        { step: 1, image: img("num-12"), top: "11 and 12", line: "[key:eleven], [key:twelve]", vi: "11 và 12 không có teen." },
        { step: 2, image: img("teddies"), top: "How many?", build: [["[ask:How many]", "bao nhiêu"], ["[key:teddy bear|plain:s]?", "chú gấu bông"]], vi: "Có bao nhiêu chú gấu bông?" },
        { step: 2, image: img("teddies"), top: "Fifteen", build: [["[key:Fifteen]", "mười lăm"], ["[plain:teddy bears].", "chú gấu bông"]], vi: "Mười lăm chú gấu bông." },
        { step: 2, bad: "How many ball?", line: "[ask:How many] [key:ball|plain:s]?", vi: "How many + thêm s." },
        { step: 3, images: [img("num-11"), img("num-20")], top: "Plus", build: [["[key:Ten]", "mười"], ["[ask:plus]", "cộng"], ["[key:one]", "một"], ["[be:is] [key:eleven].", "là mười một"]], vi: "Mười cộng một là mười một." },
        { step: 3, image: img("num-20"), ask: { q: "[key:Ten] [ask:plus] [key:ten] [be:is] …?", a: "[who:It|be:’s] [key:twenty]." }, vi: "Mười cộng mười là bao nhiêu?", aVi: "Là hai mươi." },
        { step: 2, image: img("num-12"), ask: { q: "[ask:How many] [key:balls]?", a: "[key:Twelve] [plain:balls]." }, vi: "Có bao nhiêu quả bóng?", aVi: "Mười hai quả bóng." },
      ] },
      oops: { wrong: "fiveteen", right: "fifteen", tip: "five changes to fif: fifteen.", tipVi: "five đổi thành fif: fifteen." },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  /* the bus seats on the page's big review: twelve words, three from each lesson */
  const collectWords = [["1", 0], ["1", 1], ["1", 5], ["2", 0], ["2", 3], ["2", 4], ["3", 0], ["3", 4], ["3", 6], ["4", 1], ["4", 4], ["4", 9]];

  /* ---------- questions ---------- */
  const P1 = "Rosy: Hello! I’m Rosy. I’m seven. Tim: Hi! I’m Tim. I’m eight. Rosy is my sister.";
  const P2 = "Rosy: This is my little brother. His name’s Billy. Billy: I’m three!";
  const P3 = "Tim: This is my mom and this is my dad. Rosy: And this is my grandma and my grandpa.";
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "How old is Rosy?", passage: P1, answer: "seven", options: ["seven", "eight", "three"], hint: "Rosy says, “I’m seven.”" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "How old is Tim?", passage: P1, answer: "eight", options: ["eight", "seven", "three"], hint: "Tim says, “I’m eight.”" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Rosy is Tim’s ___.", passage: P1, answer: "sister", options: ["sister", "brother", "mom"], hint: "Tim says, “Rosy is my …”" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s his name?", passage: P2, answer: "Billy", options: ["Billy", "Tim", "Rosy"], image: img("billy") },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "How old is Billy?", passage: P2, answer: "three", options: ["three", "seven", "eight"], hint: "Billy says, “I’m …!”" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "grandma", options: ["grandma", "mom", "Rosy"], image: img("grandma") },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "dad", options: ["dad", "grandpa", "Tim"], image: img("dad") },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "grandpa", options: ["grandpa", "dad", "Billy"], image: img("grandpa") },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What’s your name? ___ Rosy.", answer: "My name’s", options: ["My name’s", "My name", "I"], image: img("rosy") },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Tim is seven.", passage: P1, answer: "False", image: img("tim"), hint: "Tim says, “I’m eight.”" },
    { id: "l1-11", lesson: "1", mode: "tf", prompt: "True or False: Billy is Rosy’s little brother.", passage: P2, answer: "True", image: img("billy") },
    { id: "l1-12", lesson: "1", mode: "tf", prompt: "True or False: This is Tim’s mom.", answer: "True", image: img("mom") },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "How old ___ you? I’m eight.", answer: "are", accept: ["are"], image: img("tim"), hint: "How old … you?" },
    { id: "l1-14", lesson: "1", mode: "blank", prompt: "This ___ my grandma.", answer: "is", accept: ["is"], image: img("grandma") },
    { id: "l1-15", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "This is my dad.", words: ["This", "is", "my", "dad."], image: img("dad"), hint: "Start with This." },
    { id: "l1-16", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "How old are you?", words: ["How", "old", "are", "you?"], image: img("tim"), hint: "Start with How." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "It’s a ball.", options: ["It’s a ball.", "It’s a doll.", "It’s a car."], image: img("ball") },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "It’s a teddy bear.", options: ["It’s a teddy bear.", "It’s a bike.", "It’s a yo-yo."], image: img("teddy-bear") },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What colour is the car?", answer: "blue", options: ["blue", "red", "green"], image: img("car") },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "What colour is the yo-yo?", answer: "yellow", options: ["yellow", "blue", "brown"], image: img("yo-yo") },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "What colour is the teddy bear?", answer: "brown", options: ["brown", "pink", "purple"], image: img("teddy-bear") },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "I have a ___ bike.", answer: "purple", options: ["purple", "yellow", "black"], image: img("bike") },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which is right?", answer: "It’s a blue car.", options: ["It’s a blue car.", "It’s a car blue.", "It blue car."], image: img("car") },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "It’s a doll.", options: ["It’s a doll.", "It’s a ball.", "It’s a bike."], image: img("doll") },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: It’s a bike.", answer: "False", image: img("car"), hint: "Look again: it has four wheels." },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: The doll’s dress is pink.", answer: "True", image: img("doll") },
    { id: "l2-11", lesson: "2", mode: "tf", prompt: "True or False: The ball is black and white.", answer: "True", image: img("ball") },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "It’s ___ yo-yo.", answer: "a", accept: ["a"], image: img("yo-yo"), hint: "One thing: …" },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "What colour ___ it? It’s brown.", answer: "is", accept: ["is"], image: img("teddy-bear") },
    { id: "l2-14", lesson: "2", mode: "blank", prompt: "I ___ a doll.", answer: "have", accept: ["have"], image: img("doll"), hint: "I + …" },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a yellow yo-yo.", words: ["It’s", "a", "yellow", "yo-yo."], image: img("yo-yo"), hint: "The colour comes before the toy." },
    { id: "l2-16", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "What colour is it?", words: ["What", "colour", "is", "it?"], image: img("car") },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What day comes after Monday?", answer: "Tuesday", options: ["Tuesday", "Sunday", "Friday"], image: img("week") },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What day comes after Saturday?", answer: "Sunday", options: ["Sunday", "Monday", "Friday"], image: img("week") },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What day comes after Wednesday?", answer: "Thursday", options: ["Thursday", "Tuesday", "Saturday"], image: img("week") },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What day is it today?", answer: "It’s Monday.", options: ["It’s Monday.", "It’s Sunday.", "It’s Friday."], image: img("monday"), hint: "The first day." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What day is it today?", answer: "It’s Friday.", options: ["It’s Friday.", "It’s Thursday.", "It’s Saturday."], image: img("friday"), hint: "The fifth day." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Which is right?", answer: "It’s Tuesday.", options: ["It’s Tuesday.", "It’s tuesday.", "It Tuesday."] },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "I go to school ___ Monday.", answer: "on", options: ["on", "in", "at"], image: img("hero") },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "How many days are there in a week?", answer: "seven", options: ["seven", "five", "twelve"], image: img("week") },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: Sunday comes after Saturday.", answer: "True", image: img("sunday") },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: Thursday comes after Friday.", answer: "False", image: img("thursday"), hint: "Thursday, then Friday." },
    { id: "l3-11", lesson: "3", mode: "tf", prompt: "True or False: Monday is the first day of the week.", answer: "True", image: img("monday") },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "Monday, Tuesday, ___, Thursday", answer: "Wednesday", accept: ["Wednesday", "wednesday"], image: img("wednesday") },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "Friday, Saturday, ___", answer: "Sunday", accept: ["Sunday", "sunday"], image: img("sunday") },
    { id: "l3-14", lesson: "3", mode: "blank", prompt: "What day is it today? It’s ___. (the sixth day)", answer: "Saturday", accept: ["Saturday", "saturday"], image: img("saturday") },
    { id: "l3-15", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What day is it today?", words: ["What", "day", "is", "it", "today?"], image: img("wake-up") },
    { id: "l3-16", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I play on Saturday.", words: ["I", "play", "on", "Saturday."], image: img("saturday") },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which is 13?", answer: "thirteen", options: ["thirteen", "thirty", "three"], image: img("num-13") },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which is 15?", answer: "fifteen", options: ["fifteen", "fiveteen", "fifty"], image: img("num-15") },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which is 12?", answer: "twelve", options: ["twelve", "twenty", "eleven"], image: img("num-12") },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which is 20?", answer: "twenty", options: ["twenty", "twelve", "two"], image: img("num-20") },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "ten + seven = ?", answer: "seventeen", options: ["seventeen", "seventy", "seven"], image: img("num-17") },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "ten + nine = ?", answer: "nineteen", options: ["nineteen", "ninety", "eighteen"], image: img("num-19") },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "What comes after fourteen?", answer: "fifteen", options: ["fifteen", "sixteen", "forty"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "How many balls? Twelve ___.", answer: "balls", options: ["balls", "ball", "a ball"], image: img("num-12") },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: Ten plus one is eleven.", answer: "True", image: img("num-11") },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: This is eighteen.", answer: "False", image: img("num-16"), hint: "Count the dots." },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: This is fourteen.", answer: "True", image: img("num-14") },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "eleven, twelve, ___, fourteen", answer: "thirteen", accept: ["thirteen"], image: img("num-13") },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "17 = seven___", answer: "teen", accept: ["teen"], image: img("num-17") },
    { id: "l4-14", lesson: "4", mode: "blank", prompt: "How ___ teddy bears? Fifteen teddy bears.", answer: "many", accept: ["many"], image: img("teddies") },
    { id: "l4-15", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Ten plus ten is twenty.", words: ["Ten", "plus", "ten", "is", "twenty."], image: img("num-20") },
    { id: "l4-16", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "How many teddy bears?", words: ["How", "many", "teddy", "bears?"], image: img("teddies") },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Rosy is seven. Tim is eight. Who is older?", answer: "Tim", options: ["Tim", "Rosy", "Billy"], image: img("our-bags") },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Who’s this?", passage: P3, answer: "mom", options: ["mom", "grandma", "Rosy"], image: img("mom") },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Billy has a ___ teddy bear.", answer: "brown", options: ["brown", "blue", "yellow"], image: img("billy") },
    { id: "mx-04", lesson: "mix", mode: "tf", prompt: "True or False: There are seven days in a week.", answer: "True", image: img("week") },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "ten + eight = ?", answer: "eighteen", options: ["eighteen", "eighty", "eight"], image: img("num-18") },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "I go to school on Monday.", words: ["I", "go", "to", "school", "on", "Monday."], image: img("hero"), hint: "Start with I." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-starter-welcome-back", title: "The Welcome-Back Bus", titleWords: ["Welcome", "Back Bus"], course: "Family and Friends 2 · Starter", home: "../../Family-and-Friends.html#book-2",
      note: NOTE, noteVi: NOTE_VI },
    design: {
      concept: "the yellow school bus on the first morning after the holidays: it drives round town picking up Rosy, Tim and their friends, one bus stop per lesson, and arrives at the school gates for the big review",
      navigation: "a strip of asphalt across the top with a red-ringed bus-stop sign for each lesson; the yellow bus waits beside the stop you are on; then the school gate (big review), the question box and the playground (games)",
      signature: "word cards are bus tickets that get a round hole punched once heard; grammar on a driver’s signboard; the step-by-step slides are bus windows with stops lit along the top; the big review fills twelve seats on the bus until it can drive through the school gates",
      fonts: ["Baloo Bhai 2", "Prompt"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["school bus", "bus-stop signs", "punched tickets", "dashed road lines", "zebra crossing", "chequered seat fabric"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim and their friends walk in through the school gates on a sunny morning",
      line: "Ride the welcome-back bus: four stops, then school!", lineVi: "Lên chuyến xe buýt chào mừng: bốn trạm dừng, rồi đến trường!", start: "All aboard!", focus: "50% 45%" },
    guide: { name: "Rosy", image: img("rosy-guide"), alt: "Rosy holding a book and smiling",
      hello: "Hi! I’m Rosy. It’s the first day back at school. Come on the bus with me and Tim!",
      helloVi: "Chào bạn! Mình là Rosy. Hôm nay là ngày đầu tiên trở lại trường. Lên xe buýt cùng mình và Tim nhé!" },
    lessons,
    final: {
      intro: "The bus has twelve seats. Answer a question to fill each seat, then drive to school.",
      introVi: "Xe buýt có mười hai ghế. Trả lời đúng để mời bạn lên từng ghế, rồi lái xe đến trường.",
      summary: [
        { lesson: "Hello again!", lessonVi: "Xin chào lần nữa!", cue: "What’s your name? How old are you?", cueVi: "Bạn tên là gì? Bạn mấy tuổi?", reply: "My name’s Rosy. I’m seven.", replyVi: "Mình tên là Rosy. Mình bảy tuổi.", key: "I’m + name · I’m + age · This is my + person", keyVi: "I’m + tên · I’m + tuổi · This is my + người thân" },
        { lesson: "My toys", lessonVi: "Đồ chơi của em", cue: "What’s this? What colour is it?", cueVi: "Đây là cái gì? Nó màu gì?", reply: "It’s a car. It’s blue.", replyVi: "Đó là ô tô. Nó màu xanh dương.", key: "It’s a + toy · colour before the toy", keyVi: "It’s a + đồ chơi · màu đứng trước đồ vật" },
        { lesson: "Days of the week", lessonVi: "Các ngày trong tuần", cue: "What day is it today?", cueVi: "Hôm nay là thứ mấy?", reply: "It’s Monday. I go to school on Monday.", replyVi: "Hôm nay là thứ Hai. Mình đi học vào thứ Hai.", key: "It’s + day · on + day · Capital letter", keyVi: "It’s + ngày · on + ngày · viết hoa" },
        { lesson: "Numbers 11 to 20", lessonVi: "Số từ 11 đến 20", cue: "How many teddy bears?", cueVi: "Có bao nhiêu chú gấu bông?", reply: "Fifteen teddy bears.", replyVi: "Mười lăm chú gấu bông.", key: "number + teen · How many + s?", keyVi: "số + teen · How many + s?" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("park"),
    },
    collect: {
      lock: "bus",
      items: collectWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} seats filled", boardVi: "Đã có {n}/{total} ghế",
      got: "All aboard! {word} has a seat.", gotVi: "Mời lên xe! {vi} đã có ghế.",
      all: "Every seat is full. Off to school!", allVi: "Kín chỗ rồi. Đến trường thôi!",
      some: "Keep going: more seats to fill.", someVi: "Tiếp tục nào: vẫn còn ghế trống.",
      again: "Start a new trip", againVi: "Bắt đầu chuyến mới",
      how: "Answer the question. A right answer fills the next seat on the bus.",
      finish: "We’re at school!", cheerAll: "Super driver!", cheerSome: "Nice driving!",
    },
    questions: QUESTIONS,
  };
})();
