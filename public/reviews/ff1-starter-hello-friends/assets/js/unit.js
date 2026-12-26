/* Hello Balloons, Family and Friends 1 (Cali Book 1) Starter “Hello!”.
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/balloons.js.
   Source: the Student Book's Starter pages were not available (not in the repository, and Lesson-Guide.csv starts at Unit 1),
   so the content follows what the Family and Friends 1 Starter usually covers: saying hello and your name, numbers one to ten
   and How old are you?, the colours, and classroom instructions. The story, the counting chant and the colour song are our
   own short texts built from those words; check them against the Student Book and change any line that differs.
   Pictures: num-*.webp, the colour balloons, count-party, colour-arch and hero are drawn by code (counts and colours exact);
   rosy, tim, billy, teacher, hello, goodbye, rosy-guide, story-1, story-3, story-4, hello-friends, open-book, class-door and
   listen are copies of finished Cali Book 1 pictures; story-2, stand-up, sit-down, close-book and point are placeholders.
   ART-PROMPTS.md has the source or the prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras
     (zoom: [x %, y %, scale] is where the presentation's close-up aims) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* grape night (deep), sunny yellow, raspberry, mint, teal, party cream */
  const colors = { deep: "#2b1d5c", accent1: "#ffcc33", accent2: "#c2255c", accent3: "#7bdcb5", accent4: "#16708c", paper: "#fff7ef", ink: "#231a45", sky: "#cfe8ff" };

  /* ---------- Lesson 1 · Hello! ---------- */
  const story = {
    title: "The welcome party", titleVi: "Bữa tiệc chào mừng", right: ["Tim", "Teacher"],
    panels: [
      { image: img("story-1"), alt: "Rosy and Tim sit on a rug and talk; Rosy smiles and waves her hand", lines: [
        ["Rosy", "Hello! I’m Rosy. This is Tim.", "Xin chào! Mình là Rosy. Đây là Tim."],
        ["Tim", "Hello! I’m Tim.", "Xin chào! Mình là Tim."]] },
      { image: img("story-2"), alt: "The teacher smiles at Rosy at the classroom door", lines: [
        ["Teacher", "Hello! What’s your name?", "Xin chào! Em tên là gì?"],
        ["Rosy", "I’m Rosy.", "Em là Rosy."],
        ["Teacher", "Hello, Rosy! Welcome!", "Chào Rosy! Chào mừng em!"]] },
      { image: img("story-3"), alt: "Rosy, Tim and little Billy play in the park with a puppy", lines: [
        ["Rosy", "And this is Billy.", "Còn đây là Billy."],
        ["Billy", "Hello! Hello!", "Xin chào! Xin chào!"]] },
      { image: img("story-4"), alt: "Tim walks home with his school bag and waves", lines: [
        ["Tim", "Goodbye!", "Tạm biệt!"],
        ["Teacher", "Goodbye, Tim! See you tomorrow.", "Tạm biệt Tim! Mai gặp lại em nhé."]] },
    ],
  };

  const NUMS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const NUMS_VI = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
  const COLOURS = [["red", "màu đỏ"], ["yellow", "màu vàng"], ["pink", "màu hồng"], ["green", "màu xanh lá"], ["purple", "màu tím"], ["orange", "màu cam"], ["blue", "màu xanh dương"]];

  const lessons = [
    {
      id: "1", title: "Hello!", titleVi: "Xin chào!", sub: "Say hello, say your name, say goodbye.", subVi: "Chào hỏi, nói tên và chào tạm biệt.",
      stop: img("hello-friends"), cols: 3,
      words: [
        w("hello", "xin chào", "hello", "Hello! I’m Rosy.", "Xin chào! Mình là Rosy.", { zoom: [33, 30, 2.2] }),
        w("goodbye", "tạm biệt", "goodbye", "Goodbye, Billy!", "Tạm biệt Billy!", { zoom: [36, 22, 2.2] }),
        w("Rosy", "bạn Rosy", "rosy", "Hello! I’m Rosy.", "Xin chào! Mình là Rosy.", { zoom: [50, 30, 2.4] }),
        w("Tim", "bạn Tim", "tim", "This is Tim.", "Đây là Tim.", { zoom: [50, 26, 2.4] }),
        w("Billy", "bạn Billy", "billy", "This is Billy.", "Đây là Billy.", { zoom: [50, 34, 2.4] }),
        w("teacher", "cô giáo", "teacher", "Hello, teacher!", "Chào cô ạ!", { zoom: [56, 26, 2.4] }),
      ],
      story,
      grammar: { kind: "talk", title: "Say hello", titleVi: "Chào hỏi", steps: [
        { step: "Step 1 · Hello · Chào", title: "Hello! I’m Rosy.", titleVi: "Xin chào! Mình là Rosy.", formula: "Hello! + I’m + name.",
          arrows: [["I am Rosy.", "I’m Rosy.", "I’m là cách nói ngắn của I am."],
            ["name", "Rosy", "Điền tên của em vào chỗ name."]],
          en: "Say hello, then your name.", vi: "Chào, rồi nói tên của em.", image: img("hello"),
          examples: [["Hello! I’m Rosy.", "Xin chào! Mình là Rosy."], ["Hello! I’m Tim.", "Xin chào! Mình là Tim."]] },
        { step: "Step 2 · Name · Tên", title: "What’s your name?", titleVi: "Bạn tên là gì?", formula: "What’s + your name? → I’m + name.",
          arrows: [["What is", "What’s", "What’s là cách nói ngắn của What is."],
            ["your name", "I’m Tim.", "Hỏi your name → trả lời I’m + tên."]],
          en: "Ask a friend’s name. Answer with I’m.", vi: "Hỏi tên bạn. Trả lời bằng I’m.", image: img("story-2"),
          examples: [["What’s your name?", "Bạn tên là gì?"], ["I’m Rosy.", "Mình là Rosy."]] },
        { step: "Step 3 · This is · Đây là", title: "This is Billy.", titleVi: "Đây là Billy.", formula: "This is + name.",
          arrows: [["Billy", "This is Billy.", "Giới thiệu một bạn → This is + tên."],
            ["Goodbye", "Goodbye, Tim!", "Lúc ra về → Goodbye + tên."]],
          en: "Show a friend, and say goodbye.", vi: "Giới thiệu một bạn, và chào tạm biệt.", image: img("billy"),
          examples: [["This is Billy.", "Đây là Billy."], ["Goodbye, Tim!", "Tạm biệt Tim!"]] },
      ], slides: [
        { step: 1, image: img("hello"), top: "Hello!", build: [["[key:Hello!]", "xin chào"], ["[who:I|be:’m]", "mình là"], ["[plain:Rosy].", "Rosy"]], vi: "Xin chào! Mình là Rosy." },
        { step: 1, pair: ["I’m", "I am"], vi: "I’m là cách nói ngắn của I am.", say: "I’m. I am." },
        { step: 1, bad: "I Rosy.", line: "[who:I|be:’m] [plain:Rosy].", vi: "Đừng quên ’m." },
        { step: 2, image: img("story-2"), top: "Ask", build: [["[ask:What|be:’s]", "là gì"], ["[who:your]", "của bạn"], ["[key:name]?", "tên"]], vi: "Bạn tên là gì?" },
        { step: 2, image: img("tim"), top: "Answer", line: "[who:I|be:’m] [plain:Tim].", vi: "Mình là Tim." },
        { step: 2, pair: ["What’s", "What is"], vi: "What’s = What is.", say: "What’s. What is." },
        { step: 3, image: img("billy"), top: "This is …", build: [["[ask:This]", "đây"], ["[be:is]", "là"], ["[plain:Billy].", "Billy"]], vi: "Đây là Billy." },
        { step: 3, image: img("goodbye"), top: "Goodbye!", line: "[key:Goodbye], [plain:Tim]!", vi: "Tạm biệt Tim!" },
        { step: 2, image: img("rosy"), ask: { q: "[ask:What|be:’s] [who:your] [key:name]?", a: "[who:I|be:’m] [plain:Rosy]." }, vi: "Bạn tên là gì?", aVi: "Mình là Rosy." },
        { step: 3, image: img("tim"), ask: { q: "[ask:Who] [be:is] [plain:this]?", a: "[ask:This] [be:is] [plain:Tim]." }, vi: "Đây là ai?", aVi: "Đây là Tim." },
      ] },
      builder: {
        how: "Pick a friend, then tap a line to hear it.", howVi: "Chọn một bạn, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a friend", labelVi: "Chọn một bạn", options: [["Rosy", "rosy"], ["Tim", "tim"], ["Billy", "billy"]].map(([label, pic]) => ({ label, image: img(pic) })) }],
        rows: ["Rosy", "Tim", "Billy"].map((n, i) => ({ pick: [i], q: "[key:Hello!] [ask:What|be:’s] [who:your] [plain:name]?", a: `[key:Hello!] [who:I|be:’m] [plain:${n}].`,
          qVi: "Xin chào! Bạn tên là gì?", aVi: `Xin chào! Mình là ${n}.` })),
        legend: [["key", "Hello!"], ["ask", "What’s …?"], ["who", "I / your"], ["be", "’m / ’s"], ["plain", "the name"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Your friend says", answerLabelVi: "Bạn nói",
      },
      oops: { wrong: "I Rosy.", right: "I’m Rosy.", tip: "Say I’m before your name.", tipVi: "Nói I’m trước tên của em." },
    },

    /* ---------- Lesson 2 · Numbers 1 to 10 ---------- */
    {
      id: "2", title: "One to ten", titleVi: "Từ một đến mười", sub: "Count the balloons. How old are you?", subVi: "Đếm bóng bay. Em mấy tuổi?",
      stop: img("count-party"), cols: 5,
      words: NUMS.map((n, i) => w(n, NUMS_VI[i], `num-${i + 1}`, i ? `${n[0].toUpperCase() + n.slice(1)} balloons.` : "One balloon.",
        i ? `${NUMS_VI[i][0].toUpperCase() + NUMS_VI[i].slice(1)} quả bóng bay.` : "Một quả bóng bay.", { num: i + 1, fit: true })),
      chant: { title: "Count the balloons", titleVi: "Đếm bóng bay", source: "Our own chant, written for this page.", sourceVi: "Bài vè do chúng mình viết cho trang này.",
        lines: [["One, two, three. Balloons for me!", "Một, hai, ba. Bóng bay cho mình!", 3],
          ["Four, five, six. Count them, quick!", "Bốn, năm, sáu. Đếm nhanh nào!", 6],
          ["Seven, eight, nine. Stand in line!", "Bảy, tám, chín. Xếp hàng nào!", 9],
          ["Ten balloons! Hello, friends!", "Mười quả bóng bay! Chào các bạn!", 10]] },
      grammar: { title: "Count and say your age", titleVi: "Đếm và nói tuổi", steps: [
        { step: "Step 1 · Count · Đếm", title: "Count one to ten", titleVi: "Đếm từ một đến mười", formula: "number + balloons",
          arrows: [["one balloon", "two balloons", "Hai trở lên → thêm s."],
            ["two balloon", "two balloons", "Đừng quên s."]],
          en: "One balloon, two balloons.", vi: "Một quả bóng: balloon. Hai quả trở lên: balloons.", images: [img("num-1"), img("num-2")],
          examples: [["One balloon.", "Một quả bóng bay."], ["Three balloons.", "Ba quả bóng bay."]] },
        { step: "Step 2 · How many · Bao nhiêu", title: "How many balloons?", titleVi: "Có bao nhiêu quả bóng?", formula: "How many + balloons? → number.",
          arrows: [["How many balloon?", "How many balloons?", "How many → thêm s."],
            ["balloons?", "Five.", "Trả lời bằng một con số."]],
          en: "Ask How many? Answer with a number.", vi: "Hỏi How many? Trả lời bằng một con số.", image: img("num-5"),
          examples: [["How many balloons?", "Có bao nhiêu quả bóng bay?"], ["Five.", "Năm."]] },
        { step: "Step 3 · Age · Tuổi", title: "How old are you?", titleVi: "Bạn mấy tuổi?", formula: "How old + are you? → I’m + number.",
          arrows: [["I have seven.", "I’m seven.", "Nói tuổi → dùng I’m."],
            ["number", "seven", "Điền tuổi của em."]],
          en: "Say your age with I’m.", vi: "Nói tuổi bằng I’m.", image: img("rosy"),
          examples: [["How old are you?", "Bạn mấy tuổi?"], ["I’m seven.", "Mình bảy tuổi."]] },
      ], slides: [
        { step: 1, images: [img("num-1"), img("num-2"), img("num-3")], top: "Count", line: "[key:one], [key:two], [key:three] …", vi: "một, hai, ba …" },
        { step: 1, image: img("num-1"), top: "One", line: "[key:One] [plain:balloon].", vi: "Một quả bóng bay." },
        { step: 1, image: img("num-3"), top: "Two or more", line: "[key:Three] [plain:balloon|who:s].", vi: "Hai trở lên → thêm s." },
        { step: 1, bad: "two balloon", line: "[key:two] [plain:balloon|who:s]", vi: "Đừng quên s." },
        { step: 2, image: img("num-5"), top: "Ask", build: [["[ask:How many]", "bao nhiêu"], ["[plain:balloons]?", "quả bóng bay"]], vi: "Có bao nhiêu quả bóng bay?" },
        { step: 2, image: img("num-5"), top: "Answer", line: "[key:Five].", vi: "Năm." },
        { step: 3, image: img("rosy"), top: "Age", build: [["[ask:How old]", "mấy tuổi"], ["[be:are]", "thì"], ["[who:you]?", "bạn"]], vi: "Bạn mấy tuổi?" },
        { step: 3, image: img("rosy"), top: "I’m seven", build: [["[who:I|be:’m]", "mình"], ["[key:seven].", "bảy tuổi"]], vi: "Mình bảy tuổi." },
        { step: 3, bad: "I have seven.", line: "[who:I|be:’m] [key:seven].", vi: "Tuổi: I’m + số." },
        { step: 2, image: img("num-8"), ask: { q: "[ask:How many] [plain:balloons]?", a: "[key:Eight]." }, vi: "Có bao nhiêu quả bóng bay?", aVi: "Tám." },
        { step: 3, image: img("tim"), ask: { q: "[ask:How old] [be:are] [who:you]? [plain:(8)]", a: "[who:I|be:’m] [key:eight]." }, vi: "Bạn mấy tuổi? (8)", aVi: "Mình tám tuổi." },
      ] },
      builder: {
        how: "Pick a bunch of balloons, then tap a line to hear it.", howVi: "Chọn một chùm bóng, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a bunch", labelVi: "Chọn một chùm bóng", options: NUMS.map((n, i) => ({ label: String(i + 1), image: img(`num-${i + 1}`) })) }],
        rows: NUMS.map((n, i) => ({ pick: [i], q: "[ask:How many] [plain:balloons]?", a: `[key:${n[0].toUpperCase() + n.slice(1)}] [plain:${i ? "balloons" : "balloon"}].`,
          qVi: "Có bao nhiêu quả bóng bay?", aVi: `${NUMS_VI[i][0].toUpperCase() + NUMS_VI[i].slice(1)} quả bóng bay.` })),
        legend: [["ask", "How many …?"], ["key", "the number"], ["plain", "balloon / balloons"]],
      },
      oops: { wrong: "I have seven.", right: "I’m seven.", tip: "Say your age with I’m.", tipVi: "Nói tuổi bằng I’m, không dùng have." },
    },

    /* ---------- Lesson 3 · Colours ---------- */
    {
      id: "3", title: "Colours", titleVi: "Màu sắc", sub: "What colour is the balloon?", subVi: "Quả bóng màu gì?",
      stop: img("colour-arch"), cols: 4,
      words: COLOURS.map(([c, v]) => w(c, v, c, `It’s ${c}.`, `Nó ${v}.`, { fit: true })),
      song: { title: "Up, up, balloons!", titleVi: "Bay lên nào, bóng bay!", source: "Our own song, written for this page.", sourceVi: "Bài hát do chúng mình viết cho trang này.",
        lines: [["Red balloon, yellow balloon, up, up, up!", "Bóng đỏ, bóng vàng, bay lên, lên, lên!", "red"],
          ["Pink balloon, green balloon, up, up, up!", "Bóng hồng, bóng xanh lá, bay lên, lên, lên!", "pink"],
          ["Purple, orange, blue balloon, up in the sky!", "Bóng tím, bóng cam, bóng xanh dương, bay lên trời!", "purple"],
          ["Wave hello and wave goodbye!", "Vẫy tay chào và vẫy tay tạm biệt!", "blue"]],
        listenFor: ["red", "yellow", "pink", "green", "purple", "orange", "blue"] },
      grammar: { title: "Say the colour", titleVi: "Nói màu sắc", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What colour is it?", titleVi: "Nó màu gì?", formula: "What colour + is it? → It’s + colour.",
          arrows: [["It is red.", "It’s red.", "It’s là cách nói ngắn của It is."],
            ["What colour is it?", "It’s blue.", "Hỏi màu → trả lời It’s + màu."]],
          en: "Ask about a colour. Answer with It’s.", vi: "Hỏi màu sắc. Trả lời bằng It’s.", image: img("blue"),
          examples: [["What colour is it?", "Nó màu gì?"], ["It’s blue.", "Nó màu xanh dương."]] },
        { step: "Step 2 · Colour + thing · Màu + vật", title: "A red balloon", titleVi: "Một quả bóng màu đỏ", formula: "a + colour + balloon",
          arrows: [["a balloon red", "a red balloon", "Màu đứng trước vật."],
            ["balloon", "a pink balloon", "Thêm màu vào giữa a và balloon."]],
          en: "Say the colour before the thing.", vi: "Nói màu trước tên đồ vật.", images: [img("red"), img("pink")],
          examples: [["a red balloon", "một quả bóng màu đỏ"], ["It’s a green balloon.", "Đó là một quả bóng màu xanh lá."]] },
      ], slides: [
        { step: 1, image: img("blue"), top: "Ask", build: [["[ask:What colour]", "màu gì"], ["[be:is]", "thì"], ["[who:it]?", "nó"]], vi: "Nó màu gì?" },
        { step: 1, image: img("blue"), top: "Answer", build: [["[who:It|be:’s]", "nó"], ["[key:blue].", "màu xanh dương"]], vi: "Nó màu xanh dương." },
        { step: 1, pair: ["It’s", "It is"], vi: "It’s = It is.", say: "It’s. It is." },
        { step: 1, images: [img("red"), img("yellow"), img("green")], top: "Colours", line: "[key:red], [key:yellow], [key:green] …", vi: "đỏ, vàng, xanh lá …" },
        { step: 2, image: img("red"), top: "A red balloon", build: [["[plain:a]", "một"], ["[key:red]", "màu đỏ"], ["[plain:balloon]", "quả bóng bay"]], vi: "một quả bóng bay màu đỏ" },
        { step: 2, bad: "a balloon red", line: "[plain:a] [key:red] [plain:balloon]", vi: "Màu đứng trước vật." },
        { step: 2, image: img("green"), top: "It’s …", line: "[who:It|be:’s] [plain:a] [key:green] [plain:balloon].", vi: "Đó là một quả bóng màu xanh lá." },
        { step: 1, image: img("orange"), ask: { q: "[ask:What colour] [be:is] [who:it]?", a: "[who:It|be:’s] [key:orange]." }, vi: "Nó màu gì?", aVi: "Nó màu cam." },
        { step: 2, image: img("purple"), ask: { q: "[ask:What] [be:is] [who:it]?", a: "[who:It|be:’s] [plain:a] [key:purple] [plain:balloon]." }, vi: "Đó là gì?", aVi: "Đó là một quả bóng màu tím." },
      ] },
      builder: {
        how: "Pick a balloon, then tap a line to hear it.", howVi: "Chọn một quả bóng, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a balloon", labelVi: "Chọn một quả bóng", options: COLOURS.map(([c]) => ({ label: c, image: img(c) })) }],
        rows: COLOURS.map(([c, v], i) => ({ pick: [i], q: "[ask:What colour] [be:is] [who:it]?", a: `[who:It|be:’s] [key:${c}].`, qVi: "Nó màu gì?", aVi: `Nó ${v}.` })),
        legend: [["ask", "What colour …?"], ["be", "is / ’s"], ["who", "it"], ["key", "the colour"]],
      },
      oops: { wrong: "a balloon red", right: "a red balloon", tip: "Say the colour first, then the thing.", tipVi: "Nói màu trước, rồi đến đồ vật." },
    },

    /* ---------- Lesson 4 · In the classroom ---------- */
    {
      id: "4", title: "In class", titleVi: "Trong lớp học", sub: "Listen to the teacher and do it.", subVi: "Nghe cô giáo nói và làm theo.",
      stop: img("class-door"), cols: 3,
      words: [
        w("stand up", "đứng lên", "stand-up", "Stand up, please.", "Các em đứng lên nào."),
        w("sit down", "ngồi xuống", "sit-down", "Sit down, please.", "Các em ngồi xuống nào."),
        w("open your book", "mở sách ra", "open-book", "Open your book, please.", "Các em mở sách ra nào."),
        w("close your book", "gấp sách lại", "close-book", "Close your book, please.", "Các em gấp sách lại nào."),
        w("listen", "lắng nghe", "listen", "Listen, please.", "Các em lắng nghe nào."),
        w("point", "chỉ vào", "point", "Point to the red balloon.", "Chỉ vào quả bóng màu đỏ."),
      ],
      grammar: { title: "Do what the teacher says", titleVi: "Làm theo lời cô", steps: [
        { step: "Step 1 · Up and down · Lên và xuống", title: "Stand up. Sit down.", titleVi: "Đứng lên. Ngồi xuống.", formula: "action + up / down",
          arrows: [["stand", "stand up", "Đứng lên → thêm up."],
            ["sit", "sit down", "Ngồi xuống → thêm down."]],
          en: "Start with the action word.", vi: "Câu bắt đầu bằng từ chỉ hành động.", images: [img("stand-up"), img("sit-down")],
          examples: [["Stand up!", "Đứng lên!"], ["Sit down!", "Ngồi xuống!"]] },
        { step: "Step 2 · Your book · Sách của em", title: "Open your book.", titleVi: "Mở sách ra.", formula: "open / close + your book",
          arrows: [["Open book.", "Open your book.", "Cần your trước book."],
            ["open", "close", "Ngược lại của open là close."]],
          en: "Open your book. Close your book.", vi: "Mở sách. Gấp sách.", images: [img("open-book"), img("close-book")],
          examples: [["Open your book.", "Mở sách ra."], ["Close your book.", "Gấp sách lại."]] },
        { step: "Step 3 · Please · Nhé", title: "Sit down, please.", titleVi: "Ngồi xuống nhé.", formula: "action + , please.",
          arrows: [["Listen.", "Listen, please.", "Thêm please cho lịch sự."],
            ["Point the balloon.", "Point to the balloon.", "Point + to."]],
          en: "Add please at the end.", vi: "Thêm please ở cuối câu.", image: img("teacher"),
          examples: [["Listen, please.", "Các em lắng nghe nhé."], ["Point to the blue balloon.", "Chỉ vào quả bóng màu xanh dương."]] },
      ], slides: [
        { step: 1, image: img("stand-up"), top: "Up", build: [["[key:Stand]", "đứng"], ["[plain:up]!", "lên"]], vi: "Đứng lên!" },
        { step: 1, image: img("sit-down"), top: "Down", build: [["[key:Sit]", "ngồi"], ["[plain:down]!", "xuống"]], vi: "Ngồi xuống!" },
        { step: 1, pair: ["Stand up!", "Sit down!"], mark: "↔", vi: "lên ↔ xuống", say: "Stand up! Sit down!" },
        { step: 2, image: img("open-book"), top: "Open", build: [["[key:Open]", "mở"], ["[who:your]", "của em"], ["[plain:book].", "sách"]], vi: "Mở sách ra." },
        { step: 2, image: img("close-book"), top: "Close", line: "[key:Close] [who:your] [plain:book].", vi: "Gấp sách lại." },
        { step: 2, bad: "Open book.", line: "[key:Open] [who:your] [plain:book].", vi: "Cần your." },
        { step: 3, image: img("listen"), top: "Please", build: [["[key:Listen],", "lắng nghe"], ["[ask:please].", "nhé"]], vi: "Các em lắng nghe nhé." },
        { step: 3, image: img("point"), top: "Point to …", line: "[key:Point] [be:to] [plain:the blue balloon].", vi: "Chỉ vào quả bóng màu xanh dương." },
        { step: 3, image: img("teacher"), ask: { q: "[plain:The teacher wants quiet. She says …]", a: "[key:Listen], [ask:please]." }, vi: "Cô muốn cả lớp im lặng. Cô nói …", aVi: "Các em lắng nghe nhé." },
        { step: 2, image: img("close-book"), ask: { q: "[plain:The lesson ends. The teacher says …]", a: "[key:Close] [who:your] [plain:book], [ask:please]." }, vi: "Hết giờ học. Cô nói …", aVi: "Các em gấp sách lại nhé." },
      ] },
      builder: {
        how: "Be the teacher: pick an action, then tap the line to hear it.", howVi: "Làm cô giáo: chọn một hành động, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick an action", labelVi: "Chọn hành động", options: [["stand up", "stand-up"], ["sit down", "sit-down"], ["open your book", "open-book"], ["close your book", "close-book"], ["listen", "listen"], ["point", "point"]]
          .map(([label, pic]) => ({ label, image: img(pic) })) }],
        rows: [["Stand", "up", "Các em đứng lên nhé."], ["Sit", "down", "Các em ngồi xuống nhé."], ["Open", "your book", "Các em mở sách ra nhé."],
          ["Close", "your book", "Các em gấp sách lại nhé."], ["Listen", "", "Các em lắng nghe nhé."], ["Point", "to the red balloon", "Các em chỉ vào quả bóng màu đỏ nhé."]]
          .map(([v, rest, vv], i) => ({ pick: [i], q: `[key:${v}]${rest ? ` [plain:${rest}]` : ""}, [ask:please].`, qVi: vv })),
        legend: [["key", "the action"], ["plain", "up / down / your book"], ["ask", "please"]],
        askLabel: "The teacher says", askLabelVi: "Cô giáo nói",
      },
      oops: { wrong: "Open book.", right: "Open your book.", tip: "Say your before book.", tipVi: "Nói your trước book." },
    },
  ];

  /* the big review: twelve balloons on the welcome arch, each one a word from the unit */
  const collectWords = [["1", 0], ["1", 2], ["1", 5], ["1", 1], ["2", 2], ["2", 6], ["2", 9], ["3", 0], ["3", 2], ["3", 6], ["4", 0], ["4", 2]];
  const L = (id) => lessons.find((x) => x.id === id);
  const P = (n) => `assets/img/${n}.webp`;
  const STORY1 = "Rosy: Hello! I’m Rosy. This is Tim. Tim: Hello! I’m Tim.";
  const STORY2 = "Teacher: Hello! What’s your name? Rosy: I’m Rosy. Teacher: Hello, Rosy! Welcome!";
  const STORY3 = "Rosy: And this is Billy. Billy: Hello! Hello!";
  const STORY4 = "Tim: Goodbye! Teacher: Goodbye, Tim! See you tomorrow.";

  /* ---------- questions ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Rosy meets a friend. She says …", answer: "Hello!", options: ["Hello!", "Goodbye!", "Sit down!"], image: P("hello"), hint: "You say it when you meet someone." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Tim goes home. He says …", answer: "Goodbye!", options: ["Goodbye!", "Hello!", "Stand up!"], image: P("story-4"), hint: "You say it when you go." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s your name?", answer: "I’m Rosy.", options: ["I’m Rosy.", "I’m seven.", "It’s red."], image: P("rosy"), hint: "Answer with your name." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "Who is this?", answer: "Tim", options: ["Tim", "Billy", "Rosy"], image: P("tim") },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Who is this?", answer: "Billy", options: ["Billy", "Tim", "Rosy"], image: P("billy") },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Who is this?", answer: "teacher", options: ["teacher", "Rosy", "Billy"], image: P("teacher") },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What does the teacher ask Rosy?", passage: STORY2, answer: "What’s your name?", options: ["What’s your name?", "How old are you?", "What colour is it?"], hint: "Rosy answers I’m Rosy." },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Who says “Hello! Hello!”?", passage: STORY3, answer: "Billy", options: ["Billy", "Tim", "the teacher"] },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Rosy says “This is Tim.”", passage: STORY1, answer: "True", image: P("story-1") },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Tim says “Hello! I’m Billy.”", passage: STORY1, answer: "False", image: P("story-1"), hint: "Tim says his own name." },
    { id: "l1-11", lesson: "1", mode: "tf", prompt: "True or False: The teacher says “Goodbye, Tim!”", passage: STORY4, answer: "True", image: P("story-4") },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "Hello! I’m ___. (Rosy)", answer: "Rosy", accept: ["Rosy"], image: P("rosy") },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "What’s your ___?", answer: "name", accept: ["name"], image: P("story-2"), hint: "I’m Rosy. That is my …" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "What’s your name?", words: ["What’s", "your", "name?"], image: P("story-2"), hint: "Start with What’s." },
    { id: "l1-15", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "This is Billy.", words: ["This", "is", "Billy."], image: P("billy"), hint: "Start with This." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "How many balloons?", answer: "three", options: ["three", "two", "four"], image: P("num-3") },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "How many balloons?", answer: "six", options: ["six", "seven", "five"], image: P("num-6") },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "How many balloons?", answer: "nine", options: ["nine", "eight", "ten"], image: P("num-9") },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Which is 4?", answer: "four", options: ["four", "five", "fourteen"] },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Which is 8?", answer: "eight", options: ["eight", "three", "six"] },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "How old are you?", answer: "I’m seven.", options: ["I’m seven.", "I’m Rosy.", "It’s pink."], image: P("rosy"), hint: "Answer with a number." },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "one, two, three, ___", answer: "four", options: ["four", "five", "six"], hint: "Count on." },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "seven, eight, nine, ___", answer: "ten", options: ["ten", "six", "one"], hint: "Count on." },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: There are five balloons.", answer: "True", image: P("num-5") },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: There are two balloons.", answer: "False", image: P("num-7"), hint: "Count them again." },
    { id: "l2-11", lesson: "2", mode: "tf", prompt: "True or False: There is one balloon.", answer: "True", image: P("num-1") },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "I’m ___. (7)", answer: "seven", accept: ["seven", "7"], image: P("rosy"), hint: "Say the number in English." },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "Two balloon___.", answer: "s", accept: ["s"], image: P("num-2"), hint: "Two or more: add s." },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "How old are you?", words: ["How", "old", "are", "you?"], image: P("tim"), hint: "Start with How." },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "How many balloons?", words: ["How", "many", "balloons?"], image: P("num-4"), hint: "Start with How." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What colour is it?", answer: "It’s red.", options: ["It’s red.", "It’s blue.", "It’s green."], image: P("red") },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What colour is it?", answer: "It’s yellow.", options: ["It’s yellow.", "It’s orange.", "It’s pink."], image: P("yellow") },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What colour is it?", answer: "It’s purple.", options: ["It’s purple.", "It’s blue.", "It’s red."], image: P("purple") },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What colour is it?", answer: "It’s green.", options: ["It’s green.", "It’s yellow.", "It’s pink."], image: P("green") },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Which is right?", answer: "a pink balloon", options: ["a pink balloon", "a balloon pink", "pink a balloon"], image: P("pink"), hint: "The colour comes first." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Which colour is in the song after “Red balloon”?", passage: "Red balloon, yellow balloon, up, up, up!", answer: "yellow", options: ["yellow", "green", "blue"] },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: It’s orange.", answer: "True", image: P("orange") },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: It’s pink.", answer: "False", image: P("blue"), hint: "Look at the colour again." },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: It’s blue.", answer: "True", image: P("blue") },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "It’s ___. (đỏ)", answer: "red", accept: ["red"], image: P("red") },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "What ___ is it? It’s green.", answer: "colour", accept: ["colour", "color"], image: P("green") },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What colour is it?", words: ["What", "colour", "is", "it?"], image: P("orange"), hint: "Start with What." },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a red balloon.", words: ["It’s", "a", "red", "balloon."], image: P("red"), hint: "Start with It’s." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What does the teacher say?", answer: "Stand up, please.", options: ["Stand up, please.", "Sit down, please.", "Close your book, please."], image: P("stand-up") },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What does the teacher say?", answer: "Sit down, please.", options: ["Sit down, please.", "Stand up, please.", "Listen, please."], image: P("sit-down") },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What does the teacher say?", answer: "Open your book, please.", options: ["Open your book, please.", "Close your book, please.", "Point, please."], image: P("open-book") },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What does the teacher say?", answer: "Close your book, please.", options: ["Close your book, please.", "Open your book, please.", "Stand up, please."], image: P("close-book") },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What does the teacher say?", answer: "Listen, please.", options: ["Listen, please.", "Point, please.", "Sit down, please."], image: P("listen") },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Point ___ the red balloon.", answer: "to", options: ["to", "up", "down"], image: P("point") },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Stand up. Sit ___.", answer: "down", options: ["down", "up", "to"] },
    { id: "l4-08", lesson: "4", mode: "tf", prompt: "True or False: The opposite of open is close.", answer: "True" },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: The children open their books.", answer: "True", image: P("open-book") },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: “Stand down” is right.", answer: "False", hint: "Stand up. Sit down." },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Open ___ book.", answer: "your", accept: ["your"], image: P("open-book") },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Sit down, ___.", answer: "please", accept: ["please"], image: P("sit-down"), hint: "Be polite." },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Close your book, please.", words: ["Close", "your", "book,", "please."], image: P("close-book"), hint: "Start with Close." },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Stand up, please.", words: ["Stand", "up,", "please."], image: P("stand-up"), hint: "Start with Stand." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Hello! What’s your name?", answer: "I’m Tim.", options: ["I’m Tim.", "I’m eight.", "It’s blue."], image: P("tim") },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "How many red balloons?", answer: "three", options: ["three", "two", "one"], image: P("red"), hint: "Count the red balloons." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Point to the ___ balloon. (xanh lá)", answer: "green", options: ["green", "blue", "yellow"], image: P("green") },
    { id: "mx-04", lesson: "mix", mode: "tf", prompt: "True or False: Tim is eight. He says “I’m eight.”", answer: "True", image: P("tim") },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Rosy is going home. She says …", answer: "Goodbye!", options: ["Goodbye!", "Hello!", "Open your book!"], image: P("goodbye") },
    { id: "mx-06", lesson: "mix", mode: "blank", prompt: "What colour ___ it? It’s yellow.", answer: "is", accept: ["is"], image: P("yellow") },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-starter-hello-friends", title: "Hello Balloons", titleWords: ["Hello", "Balloons"], course: "Family and Friends 1 · Starter", home: "../../Family-and-Friends.html#book-1" },
    design: {
      concept: "a first-day welcome party under a balloon arch: every lesson is one bunch of balloons Rosy blows up with the class, and the big review ties twelve balloons onto the welcome arch",
      navigation: "a garland of four big round balloons on a ribbon, one per lesson, each filling with colour from the bottom up as its words are heard, then three party tags: the balloon arch, the question jar and the games",
      signature: "the Hello name badge: pick a friend and the sticker badge fills in Hello! I’m … as the question is built; word cards are balloons tied on with a string that get a bow once heard; grammar in round speech bubbles; the big review ties twelve balloons onto the welcome arch",
      fonts: ["Pattaya", "Mitr"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["balloons and strings", "a balloon arch", "bunting flags", "confetti dots", "sticker name badges", "curled ribbon bows"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy and Billy wave hello under a rainbow balloon arch with bunting on a sunny hill",
      line: "Blow up four bunches of balloons with Rosy, then tie them all on the welcome arch.", lineVi: "Cùng Rosy thổi bốn chùm bóng bay, rồi buộc tất cả lên cổng chào.", start: "Come to the party", focus: "50% 55%" },
    guide: { name: "Rosy", image: img("rosy-guide"), alt: "Rosy waves and holds up a gold star badge",
      hello: "Hello! I’m Rosy. Welcome to our party! Every word you learn is a new balloon. Let’s tie them on the arch!",
      helloVi: "Xin chào! Mình là Rosy. Chào mừng bạn đến bữa tiệc! Mỗi từ bạn học là một quả bóng mới. Cùng buộc bóng lên cổng nhé!" },
    lessons,
    final: {
      intro: "The welcome arch has twelve empty strings. Answer a question to tie a balloon on each one.",
      introVi: "Cổng chào có mười hai sợi dây trống. Trả lời đúng để buộc một quả bóng vào mỗi sợi dây.",
      summary: [
        { lesson: "Hello!", lessonVi: "Xin chào!", cue: "What’s your name?", cueVi: "Bạn tên là gì?", reply: "Hello! I’m Rosy.", replyVi: "Xin chào! Mình là Rosy.", key: "Hello! + I’m + name · This is + name", keyVi: "Hello! + I’m + tên · This is + tên" },
        { lesson: "One to ten", lessonVi: "Từ một đến mười", cue: "How old are you?", cueVi: "Bạn mấy tuổi?", reply: "I’m seven.", replyVi: "Mình bảy tuổi.", key: "How many? → number · I’m + age", keyVi: "How many? → số · I’m + tuổi" },
        { lesson: "Colours", lessonVi: "Màu sắc", cue: "What colour is it?", cueVi: "Nó màu gì?", reply: "It’s red.", replyVi: "Nó màu đỏ.", key: "It’s + colour · a + colour + balloon", keyVi: "It’s + màu · a + màu + balloon" },
        { lesson: "In class", lessonVi: "Trong lớp học", cue: "What does the teacher say?", cueVi: "Cô giáo nói gì?", reply: "Open your book, please.", replyVi: "Các em mở sách ra nhé.", key: "action + up / down · open / close + your book", keyVi: "hành động + up / down · open / close + your book" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "arch",
      items: collectWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} balloons tied on", boardVi: "Đã buộc {n}/{total} quả bóng",
      got: "Tied on! The {word} balloon is on the arch.", gotVi: "Đã buộc xong bóng: {vi}!",
      all: "The welcome arch is ready! Rosy says thank you.", allVi: "Cổng chào đã xong! Rosy cảm ơn bạn.",
      some: "Keep going: more balloons to tie.", someVi: "Tiếp tục nào: còn vài quả bóng nữa.",
      again: "Blow up new balloons", againVi: "Thổi bóng mới",
      how: "Answer the question. A right answer ties the next balloon on.",
      finish: "The arch is ready!", cheerAll: "What a party!", cheerSome: "Nice work!",
    },
    questions: QUESTIONS,
  };
})();
