/* The Family Quilt, Family and Friends 3, Starter “My family” (Student Book pages 4–7).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/quilt.js.
   The pictures under assets/img/ are the finished artwork (ART-PROMPTS.md has the prompt behind each), and the
   number pictures num-*.webp are base-ten block drawings made by code, so their counts are exact. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#4c2a3f", accent1: "#f2b84b", accent2: "#2f6f8f", accent3: "#f29a8a", accent4: "#5b7f3a", paper: "#fbf4e6", ink: "#2a1d25" };

  /* ---------- Lesson 1 · My family (page 4) ---------- */
  const story = {
    title: "Meet the family", titleVi: "Gặp gỡ gia đình", right: ["Amy", "Max"],
    panels: [
      { image: img("leo"), alt: "Leo smiles and waves", lines: [
        ["Leo", "Hello. I’m Leo and I’m 11. Amy is my sister. We have a big family.", "Xin chào. Mình là Leo, mình 11 tuổi. Amy là em gái mình. Nhà mình là một đại gia đình."]] },
      { image: img("amy"), alt: "Amy smiles next to Leo", lines: [
        ["Amy", "Hi. I’m Amy. I’m Leo’s sister. I have an aunt and an uncle and I have two cousins.", "Chào các bạn. Mình là Amy. Mình là em gái của Leo. Mình có một cô, một chú và hai anh chị em họ."]] },
      { image: img("holly"), alt: "Holly holds up seven fingers", lines: [
        ["Holly", "Hi. I’m Holly. I’m seven. Max is my brother. He’s nine.", "Chào các bạn. Mình là Holly. Mình bảy tuổi. Max là anh trai mình. Anh ấy chín tuổi."]] },
      { image: img("max"), alt: "Max points at Holly next to him", lines: [
        ["Max", "Hello. I’m Max. I have a sister. Her name is Holly. She’s seven. We have two cousins. Their names are Amy and Leo.", "Xin chào. Mình là Max. Mình có một em gái. Em ấy tên là Holly. Em ấy bảy tuổi. Bọn mình có hai anh chị em họ. Tên của họ là Amy và Leo."]] },
    ],
  };

  /* rel: who the person is to Max (the presentation's “Who is it to Max?” slide and the family tree on the page) */
  const family = [
    w("grandma", "bà", "grandma", "This is my grandma.", "Đây là bà của mình.", { rel: "She", tree: "top" }),
    w("grandpa", "ông", "grandpa", "This is my grandpa.", "Đây là ông của mình.", { rel: "He", tree: "top" }),
    w("mom", "mẹ", "mom", "This is my mom.", "Đây là mẹ của mình.", { rel: "She", tree: "mid" }),
    w("dad", "bố", "dad", "This is my dad.", "Đây là bố của mình.", { rel: "He", tree: "mid" }),
    w("aunt", "cô, dì, bác gái", "aunt", "I have an aunt and an uncle.", "Mình có một cô và một chú.", { rel: "She", tree: "mid" }),
    w("uncle", "chú, cậu, bác trai", "uncle", "Uncle Tom is my dad’s brother.", "Chú Tom là em trai của bố mình.", { rel: "He", tree: "mid" }),
    w("brother", "anh trai, em trai", "brother", "Max is my brother.", "Max là anh trai mình.", { rel: "He", who: "Holly", tree: "low" }),
    w("sister", "chị gái, em gái", "sister", "Amy is my sister.", "Amy là em gái mình.", { rel: "She", who: "Leo", tree: "low" }),
    w("cousin", "anh chị em họ", "cousins", "We have two cousins.", "Bọn mình có hai anh chị em họ.", { rel: "They", plural: "cousins", tree: "low" }),
  ];

  const lessons = [
    {
      id: "1", title: "My family", titleVi: "Gia đình em", sub: "Who is in Max and Holly’s family?", subVi: "Gia đình của Max và Holly có những ai?",
      stop: img("family-tree"), page: 4, cols: 3,
      words: family,
      story,
      grammar: { title: "Talk about your family", titleVi: "Nói về gia đình", steps: [
        { step: "Step 1 · Me · Em", title: "Say your name and age", titleVi: "Nói tên và tuổi", formula: "I’m + name\nI’m + age",
          arrows: [["I Leo.", "I’m Leo.", "Cần ’m (am) sau I.", "Put ’m (am) after I.", "fix"],
            ["I have eleven.", "I’m eleven.", "Nói tuổi → dùng I’m, không dùng have.", "Say your age with I’m, not have.", "fix"],
            ["I am", "I’m", "I’m là cách nói ngắn của I am.", "I’m is short for I am.", "change"]],
          en: "Use I’m for your name and your age.", vi: "Dùng I’m để nói tên và tuổi của em.", image: img("leo"),
          examples: [["I’m Leo and I’m 11.", "Mình là Leo, mình 11 tuổi."], ["I’m seven.", "Mình bảy tuổi."]] },
        { step: "Step 2 · Who · Ai", title: "Say who someone is", titleVi: "Nói ai là ai", formula: "name + is my + family word",
          arrows: [["Amy my sister.", "Amy is my sister.", "Cần is giữa tên và my.", "Put is after the name.", "fix"],
            ["He is nine.", "He’s nine.", "He’s là cách nói ngắn của He is.", "He’s is short for He is.", "change"]],
          en: "Name + is my + a family word.", vi: "Tên + is my + từ chỉ người trong gia đình.", image: img("holly"),
          examples: [["Amy is my sister.", "Amy là em gái mình."], ["Max is my brother. He’s nine.", "Max là anh trai mình. Anh ấy chín tuổi."]] },
        { step: "Step 3 · Have · Có", title: "Say who you have", titleVi: "Nói em có những ai", formula: "I have + a / an + family word\nI have + two + family words",
          arrows: [["I have a aunt.", "I have an aunt.", "aunt bắt đầu bằng a, e, i, o, u → dùng an.", "aunt starts with a vowel: say an.", "fix"],
            ["two cousin", "two cousins", "Hai người trở lên → thêm s.", "Two or more: add s.", "fix"]],
          en: "I have + one person or two people.", vi: "I have + một người hoặc hai người.", image: img("amy"),
          examples: [["I have an aunt and an uncle.", "Mình có một cô và một chú."], ["We have two cousins.", "Bọn mình có hai anh chị em họ."]] },
        { step: "Step 4 · Names · Tên", title: "Her name, their names", titleVi: "Tên của bạn ấy, tên của họ", formula: "Her / His name + is + name\nTheir names + are + names",
          arrows: [["She name is Holly.", "Her name is Holly.", "Tên của bạn nữ → Her name.", "A girl’s name: Her name.", "fix"],
            ["Their names is Amy and Leo.", "Their names are Amy and Leo.", "Hai tên → are.", "Two names: are.", "fix"]],
          en: "Her name is … for one. Their names are … for two or more.", vi: "Một người: Her name is … Nhiều người: Their names are …", image: img("max"),
          examples: [["Her name is Holly. She’s seven.", "Em ấy tên là Holly. Em ấy bảy tuổi."], ["Their names are Amy and Leo.", "Tên của họ là Amy và Leo."]] },
      ], slides: [
        { step: 1, image: img("leo"), top: "Me", build: [["[who:I|be:’m]", "mình là"], ["[key:Leo]", "Leo"], ["[plain:and]", "và"], ["[who:I|be:’m] [key:11].", "mình 11 tuổi"]], vi: "Mình là Leo, mình 11 tuổi." },
        { step: 1, pair: ["I’m", "I am"], vi: "I’m là cách nói ngắn của I am.", say: "I’m. I am." },
        { step: 1, bad: "I have eleven.", line: "[who:I|be:’m] [key:eleven].", vi: "Nói tuổi: I’m + số." },
        { step: 2, image: img("leo"), top: "My sister", build: [["[key:Amy]", "Amy"], ["[be:is]", "là"], ["[plain:my]", "của mình"], ["[key:sister].", "em gái"]], vi: "Amy là em gái mình." },
        { step: 2, image: img("holly"), top: "My brother", line: "[key:Max] [be:is] [plain:my] [key:brother]. [who:He|be:’s] [plain:nine].", vi: "Max là anh trai mình. Anh ấy chín tuổi." },
        { step: 3, image: img("amy"), top: "I have …", build: [["[who:I] [be:have]", "mình có"], ["[plain:an] [key:aunt]", "một cô"], ["[plain:and]", "và"], ["[plain:an] [key:uncle].", "một chú"]], vi: "Mình có một cô và một chú." },
        { step: 3, bad: "I have a aunt.", line: "[who:I] [be:have] [plain:an] [key:aunt].", vi: "aunt → an aunt." },
        { step: 3, image: img("cousins"), top: "Two", line: "[who:We] [be:have] [plain:two] [key:cousin|plain:s].", vi: "Hai người → thêm s: cousins." },
        { step: 4, image: img("max"), top: "Her name", build: [["[who:Her] [key:name]", "tên em ấy"], ["[be:is]", "là"], ["[key:Holly].", "Holly"]], vi: "Em ấy tên là Holly." },
        { step: 4, image: img("cousins"), top: "Their names", line: "[who:Their] [key:names] [be:are] [plain:Amy and Leo].", vi: "Tên của họ là Amy và Leo." },
        { step: 4, bad: "Their names is Amy and Leo.", line: "[who:Their] [key:names] [be:are] [plain:Amy and Leo].", vi: "Hai tên → are." },
        { step: 2, image: img("grandma"), ask: { q: "[ask:Who’s] [who:she]?", a: "[who:She|be:’s] [plain:my] [key:grandma]." }, vi: "Bà ấy là ai?", aVi: "Đó là bà của mình." },
        { step: 1, image: img("holly"), ask: { q: "[ask:How old] [be:is] [who:Holly]?", a: "[who:She|be:’s] [key:seven]." }, vi: "Holly mấy tuổi?", aVi: "Em ấy bảy tuổi." },
      ] },
      builder: {
        how: "Max shows you his family. Pick a person, then tap a line to hear it.", howVi: "Max giới thiệu gia đình. Chọn một người, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a person", labelVi: "Chọn một người", options: [
          ["grandma", "grandma"], ["grandpa", "grandpa"], ["mom", "mom"], ["dad", "dad"], ["aunt", "aunt"], ["uncle", "uncle"],
          ["Holly", "holly"], ["Leo", "leo"], ["Amy", "amy"]].map(([label, pic]) => ({ label, image: img(pic) })) }],
        rows: [
          ["she", "She", "grandma", "Bà ấy", "bà"], ["he", "He", "grandpa", "Ông ấy", "ông"], ["she", "She", "mom", "Cô ấy", "mẹ"],
          ["he", "He", "dad", "Chú ấy", "bố"], ["she", "She", "aunt", "Cô ấy", "cô"], ["he", "He", "uncle", "Chú ấy", "chú"],
          ["she", "She", "sister", "Bạn ấy", "em gái"], ["he", "He", "cousin", "Bạn ấy", "anh họ"], ["she", "She", "cousin", "Bạn ấy", "em họ"],
        ].map(([q, a, word, whoVi, rv], i) => ({ pick: [i],
          q: `[ask:Who’s] [who:${q}]?`, a: `[who:${a}|be:’s] [plain:my] [key:${word}].`,
          qVi: `${whoVi} là ai?`, aVi: `${whoVi} là ${rv} của mình.` })),
        legend: [["ask", "Who’s …?"], ["who", "he / she"], ["be", "’s = is"], ["key", "the family word"], ["plain", "my"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Max says", answerLabelVi: "Max nói",
      },
      oops: { wrong: "I have a aunt.", right: "I have an aunt.", tip: "aunt starts with a, so say an aunt.", tipVi: "aunt bắt đầu bằng chữ a, nên nói an aunt." },
    },

    /* ---------- Lesson 2 · Bigger, faster (page 5) ---------- */
    {
      id: "2", title: "Bigger and faster", titleVi: "To hơn, nhanh hơn", sub: "Which one is bigger? How was the weekend?", subVi: "Con nào to hơn? Cuối tuần thế nào?",
      stop: img("elephant-monkey"), page: 5, cols: 4,
      words: [
        w("elephant", "con voi", "elephant", "The elephant is bigger than the monkey.", "Con voi to hơn con khỉ.", { zoom: [16, 22, 2.4] }),
        w("monkey", "con khỉ", "monkey", "The monkey is smaller than the elephant.", "Con khỉ nhỏ hơn con voi.", { zoom: [62, 30, 2.6] }),
        w("giraffe", "hươu cao cổ", "giraffe", "The giraffe is taller than the zebra.", "Con hươu cao cổ cao hơn con ngựa vằn.", { zoom: [42, 42, 2.6] }),
        w("zebra", "ngựa vằn", "zebra", "The zebra is shorter than the giraffe.", "Con ngựa vằn thấp hơn con hươu cao cổ.", { zoom: [45, 50, 2.4] }),
        w("donkey", "con lừa", "donkey", "The donkey is faster than the cow.", "Con lừa nhanh hơn con bò.", { zoom: [72, 16, 2.6] }),
        w("cow", "con bò", "cow", "The cow is slower than the donkey.", "Con bò chậm hơn con lừa.", { zoom: [62, 42, 2.4] }),
        w("goat", "con dê", "goat", "The goat is smaller than the horse.", "Con dê nhỏ hơn con ngựa.", { zoom: [50, 14, 2.6] }),
        w("horse", "con ngựa", "horse", "The horse is bigger than the goat.", "Con ngựa to hơn con dê.", { zoom: [40, 18, 2.6] }),
      ],
      grammar: { title: "Comparing, and was / were", titleVi: "So sánh hơn, và was / were", steps: [
        { step: "Step 1 · -er · So sánh", title: "Make the word bigger", titleVi: "Thêm er vào tính từ", formula: "adjective + er",
          arrows: [["tall", "taller", "Tính từ ngắn → thêm er.", "A short adjective: add er.", "change"],
            ["big", "bigger", "big → gấp đôi chữ g rồi thêm er.", "big: double the g, then add er.", "change"],
            ["more big", "bigger", "Tính từ ngắn không dùng more.", "Short words don’t use more.", "fix"]],
          en: "Add er to compare two things.", vi: "Thêm er để so sánh hai vật.", images: [img("elephant"), img("monkey")],
          examples: [["big, bigger", "to, to hơn"], ["tall, taller", "cao, cao hơn"], ["fast, faster", "nhanh, nhanh hơn"]] },
        { step: "Step 2 · than · hơn", title: "Compare two things", titleVi: "So sánh hai vật", formula: "the + A + is + adjective-er + than + the + B",
          arrows: [["The giraffe is taller the zebra.", "The giraffe is taller than the zebra.", "Cần than trước vật thứ hai.", "Put than before the second thing.", "fix"],
            ["The red car is fast.", "The red car is faster than the green car.", "Hai vật → -er + than.", "Two things: -er + than.", "change"]],
          en: "Use than between the two things.", vi: "Dùng than giữa hai vật.", image: img("cars"),
          examples: [["The elephant is bigger than the monkey.", "Con voi to hơn con khỉ."], ["The red car is faster than the green car.", "Xe màu đỏ nhanh hơn xe màu xanh lá."]] },
        { step: "Step 3 · was / were · đã", title: "Last weekend at the beach", titleVi: "Cuối tuần trước ở bãi biển", formula: "It / he / she + was + adjective\nwe / you / they + were + adjective",
          arrows: [["It is sunny.", "It was sunny.", "Chuyện đã qua → is thành was.", "In the past, is becomes was.", "change"],
            ["The children was happy.", "The children were happy.", "Nhiều người → were.", "More than one person: were.", "fix"],
            ["Mom and Dad was hot.", "Mom and Dad were hot.", "Hai người → were.", "Two people: were.", "fix"]],
          en: "was for one, were for two or more.", vi: "was cho một người hay một vật, were cho nhiều người.", image: img("beach"),
          examples: [["It was sunny.", "Trời nắng."], ["The children were happy.", "Các bạn nhỏ rất vui."], ["The boy was thirsty.", "Cậu bé khát nước."]] },
      ], slides: [
        { step: 1, images: [img("elephant"), img("monkey")], top: "big, bigger", pair: ["big", "bigger"], vi: "big → bigger (gấp đôi g).", say: "big. bigger." },
        { step: 1, image: img("giraffe"), top: "tall, taller", pair: ["tall", "taller"], vi: "tall → taller.", say: "tall. taller." },
        { step: 1, bad: "The horse is more big.", line: "[who:The horse] [be:is] [key:bigg|plain:er].", vi: "Không dùng more với big." },
        { step: 2, images: [img("elephant"), img("monkey")], top: "Compare", build: [["[who:The elephant]", "con voi"], ["[be:is]", "thì"], ["[key:bigger]", "to hơn"], ["[ask:than]", "so với"], ["[plain:the monkey].", "con khỉ"]], vi: "Con voi to hơn con khỉ." },
        { step: 2, image: img("cars"), top: "Faster", build: [["[who:The red car]", "xe đỏ"], ["[be:is]", "thì"], ["[key:faster]", "nhanh hơn"], ["[ask:than] [plain:the green car].", "so với xe xanh lá"]], vi: "Xe đỏ nhanh hơn xe xanh lá." },
        { step: 2, bad: "The giraffe is taller the zebra.", line: "[who:The giraffe] [be:is] [key:taller] [ask:than] [plain:the zebra].", vi: "Đừng quên than." },
        { step: 3, image: img("beach"), top: "Last weekend", build: [["[who:It]", "trời"], ["[be:was]", "đã (thì quá khứ)"], ["[key:sunny].", "nắng"]], vi: "Trời nắng." },
        { step: 3, image: img("beach"), top: "were", build: [["[who:The children]", "các bạn nhỏ"], ["[be:were]", "đã"], ["[key:happy].", "vui"]], vi: "Các bạn nhỏ rất vui." },
        { step: 3, bad: "The children was happy.", line: "[who:The children] [be:were] [key:happy].", vi: "Nhiều người → were." },
        { step: 2, images: [img("goat"), img("horse")], ask: { q: "[who:The goat] [be:is] [key:___] [ask:than] [plain:the horse]. [plain:(small)]", a: "[who:The goat] [be:is] [key:smaller] [ask:than] [plain:the horse]." }, vi: "Con dê … hơn con ngựa.", aVi: "Con dê nhỏ hơn con ngựa." },
        { step: 3, image: img("beach"), ask: { q: "[ask:Was] [who:the boy] [key:thirsty]?", a: "[plain:Yes,] [who:he] [be:was]." }, vi: "Cậu bé có khát không?", aVi: "Có, cậu ấy khát." },
      ] },
      builder: {
        how: "Pick two animals, then tap a line to hear it.", howVi: "Chọn hai con vật, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a pair", labelVi: "Chọn một cặp", options: [
          { label: "elephant and monkey", image: img("elephant-monkey") }, { label: "giraffe and zebra", image: img("giraffe-zebra") },
          { label: "donkey and cow", image: img("donkey-cow") }, { label: "goat and horse", image: img("goat-horse") }] }],
        rows: [
          ["elephant", "bigger", "monkey", "Con voi to hơn con khỉ."], ["giraffe", "taller", "zebra", "Hươu cao cổ cao hơn ngựa vằn."],
          ["donkey", "faster", "cow", "Con lừa nhanh hơn con bò."], ["goat", "smaller", "horse", "Con dê nhỏ hơn con ngựa."],
        ].map(([a, adj, b, v], i) => ({ pick: [i],
          q: `[ask:Which] [be:is] [key:${adj}]?`, a: `[who:The ${a}] [be:is] [key:${adj}] [ask:than] [plain:the ${b}].`,
          qVi: "Con nào hơn?", aVi: v })),
        legend: [["who", "the first animal"], ["be", "is"], ["key", "adjective + er"], ["ask", "than"], ["plain", "the second animal"]],
      },
      beach: { image: img("beach"), alt: "Holly, Max, Mom and Dad on a hot, sunny day at the beach",
        lines: [["It was sunny.", "Trời nắng.", true], ["The children were sad.", "Các bạn nhỏ buồn.", false], ["The girl was hungry.", "Cô bé đói.", true],
          ["The boy was thirsty.", "Cậu bé khát nước.", true], ["Mom and Dad were cold.", "Bố mẹ bị lạnh.", false]] },
      oops: { wrong: "The children was happy.", right: "The children were happy.", tip: "Two or more people: were.", tipVi: "Hai người trở lên: dùng were." },
    },

    /* ---------- Lesson 3 · Twelve months in a year (page 6) ---------- */
    {
      id: "3", title: "Twelve months", titleVi: "Mười hai tháng", sub: "When’s your birthday?", subVi: "Sinh nhật em vào tháng nào?",
      stop: img("birthday"), page: 6, cols: 4,
      words: [
        ["January", "tháng Một", "january"], ["February", "tháng Hai", "february"], ["March", "tháng Ba", "march"], ["April", "tháng Tư", "april"],
        ["May", "tháng Năm", "may"], ["June", "tháng Sáu", "june"], ["July", "tháng Bảy", "july"], ["August", "tháng Tám", "august"],
        ["September", "tháng Chín", "september"], ["October", "tháng Mười", "october"], ["November", "tháng Mười Một", "november"], ["December", "tháng Mười Hai", "december"],
      ].map(([m, v, pic]) => w(m, v, pic, `My birthday is in ${m}.`, `Sinh nhật mình vào ${v}.`)),
      song: { title: "Twelve months in a year", titleVi: "Mười hai tháng trong năm", verses: [
        ["January, February, March, and April,", "January, February, March, and April,", "January, February, March, and April,", "Twelve months in a year!"],
        ["May, June, July, then August and September,", "May, June, July, then August and September,", "May, June, July, then August and September,", "Twelve months in a year!"],
        ["October, November, and December,", "October, November, and December,", "October, November, and December,", "Twelve months in a year!"]] },
      grammar: { kind: "talk", title: "Ask and answer about you", titleVi: "Hỏi và trả lời về em", steps: [
        { step: "Step 1 · Birthday · Sinh nhật", title: "Ask about a birthday", titleVi: "Hỏi về ngày sinh nhật", formula: "When’s + your birthday? → My birthday is + in + month",
          arrows: [["My birthday is on June.", "My birthday is in June.", "Trước tên tháng → dùng in.", "Before a month, say in.", "fix"],
            ["june", "June", "Tên tháng luôn viết hoa.", "A month starts with a capital letter.", "fix"],
            ["When is", "When’s", "When’s là cách nói ngắn của When is.", "When’s is short for When is.", "change"]],
          en: "When’s your birthday? asks for the month.", vi: "When’s your birthday? hỏi tháng sinh nhật.", image: img("birthday"),
          examples: [["When’s your birthday?", "Sinh nhật bạn vào tháng nào?"], ["My birthday is in June.", "Sinh nhật mình vào tháng Sáu."]] },
        { step: "Step 2 · Age · Tuổi", title: "Ask about age", titleVi: "Hỏi tuổi", formula: "How old + are you? → I’m + number",
          arrows: [["I have nine.", "I’m nine.", "Nói tuổi → dùng I’m.", "Say your age with I’m.", "fix"],
            ["I am nine years old.", "I’m nine.", "Có thể trả lời ngắn: I’m nine.", "You can give a short answer.", "change"]],
          en: "How old are you? asks for your age.", vi: "How old are you? hỏi tuổi của em.", image: img("birthday"),
          examples: [["How old are you?", "Bạn bao nhiêu tuổi?"], ["I’m nine.", "Mình chín tuổi."]] },
        { step: "Step 3 · Order · Thứ tự", title: "Say the months in order", titleVi: "Đọc các tháng theo thứ tự", formula: "month + comes after + month",
          arrows: [["Febuary", "February", "Nhớ chữ r: Feb-ru-ary.", "Don’t forget the r: Feb-ru-ary.", "fix"],
            ["April comes after June.", "June comes after May.", "Đọc theo thứ tự trong bài hát.", "Use the order in the song.", "fix"]],
          en: "There are twelve months in a year.", vi: "Một năm có mười hai tháng.", images: [img("january"), img("june"), img("december")],
          examples: [["There are twelve months in a year.", "Một năm có mười hai tháng."], ["February comes after January.", "Tháng Hai đến sau tháng Một."]] },
      ], slides: [
        { step: 1, image: img("birthday"), top: "Ask", build: [["[ask:When|be:’s]", "khi nào là"], ["[who:your]", "của bạn"], ["[key:birthday]?", "sinh nhật"]], vi: "Sinh nhật bạn vào tháng nào?" },
        { step: 1, image: img("june"), top: "Answer", build: [["[who:My] [key:birthday]", "sinh nhật của mình"], ["[be:is]", "là"], ["[ask:in]", "vào"], ["[key:June].", "tháng Sáu"]], vi: "Sinh nhật mình vào tháng Sáu." },
        { step: 1, pair: ["When’s", "When is"], vi: "When’s = When is.", say: "When’s. When is." },
        { step: 1, bad: "My birthday is on june.", line: "[who:My] [key:birthday] [be:is] [ask:in] [key:June].", vi: "in + tháng, viết hoa tên tháng." },
        { step: 2, image: img("birthday"), top: "Age", build: [["[ask:How old]", "bao nhiêu tuổi"], ["[be:are]", "thì"], ["[who:you]?", "bạn"]], vi: "Bạn bao nhiêu tuổi?" },
        { step: 2, image: img("max"), top: "I’m nine", line: "[who:I|be:’m] [key:nine].", vi: "Mình chín tuổi." },
        { step: 2, bad: "I have nine.", line: "[who:I|be:’m] [key:nine].", vi: "Tuổi: I’m + số." },
        { step: 3, images: [img("january"), img("february"), img("march")], top: "In order", line: "[key:January], [key:February], [key:March] …", vi: "Tháng Một, tháng Hai, tháng Ba …" },
        { step: 3, image: img("february"), top: "After", line: "[key:February] [be:comes] [ask:after] [key:January].", vi: "Tháng Hai đến sau tháng Một." },
        { step: 1, image: img("december"), ask: { q: "[ask:When|be:’s] [who:your] [key:birthday]?", a: "[who:My] [key:birthday] [be:is] [ask:in] [key:December]." }, vi: "Sinh nhật bạn vào tháng nào? (tháng Mười Hai)", aVi: "Sinh nhật mình vào tháng Mười Hai." },
        { step: 3, image: img("may"), ask: { q: "[ask:What] [be:comes] [ask:after] [key:May]?", a: "[key:June] [be:comes] [ask:after] [key:May]." }, vi: "Tháng nào đến sau tháng Năm?", aVi: "Tháng Sáu đến sau tháng Năm." },
      ] },
      builder: {
        how: "Pick your birthday month, then tap a line to hear it.", howVi: "Chọn tháng sinh nhật của em, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a month", labelVi: "Chọn một tháng", options: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
          .map((m) => ({ label: m, image: img(m.toLowerCase()) })) }],
        rows: [["January", "tháng Một"], ["February", "tháng Hai"], ["March", "tháng Ba"], ["April", "tháng Tư"], ["May", "tháng Năm"], ["June", "tháng Sáu"],
          ["July", "tháng Bảy"], ["August", "tháng Tám"], ["September", "tháng Chín"], ["October", "tháng Mười"], ["November", "tháng Mười Một"], ["December", "tháng Mười Hai"]]
          .map(([m, v], i) => ({ pick: [i], q: "[ask:When|be:’s] [who:your] [key:birthday]?", a: `[who:My] [key:birthday] [be:is] [ask:in] [key:${m}].`,
            qVi: "Sinh nhật bạn vào tháng nào?", aVi: `Sinh nhật mình vào ${v}.` })),
        legend: [["ask", "When / in"], ["who", "your / my"], ["be", "is"], ["key", "birthday / the month"]],
      },
      oops: { wrong: "My birthday is on june.", right: "My birthday is in June.", tip: "Say in before a month, and start the month with a capital letter.", tipVi: "Dùng in trước tên tháng, và viết hoa chữ cái đầu của tháng." },
    },

    /* ---------- Lesson 4 · Numbers 10–100 (page 7) ---------- */
    {
      id: "4", title: "Numbers 10 to 100", titleVi: "Số từ 10 đến 100", sub: "Count in tens and do the sums.", subVi: "Đếm theo chục và làm phép cộng.",
      stop: img("num-50"), page: 7, cols: 5,
      words: [
        ["ten", "mười", 10, "I have ten fingers.", "Mình có mười ngón tay."],
        ["twenty", "hai mươi", 20, "Ten plus ten is twenty.", "Mười cộng mười là hai mươi."],
        ["thirty", "ba mươi", 30, "Ten plus twenty is thirty.", "Mười cộng hai mươi là ba mươi."],
        ["forty", "bốn mươi", 40, "Twenty plus twenty is forty.", "Hai mươi cộng hai mươi là bốn mươi."],
        ["fifty", "năm mươi", 50, "Ten plus forty is fifty.", "Mười cộng bốn mươi là năm mươi."],
        ["sixty", "sáu mươi", 60, "Twenty plus forty is sixty.", "Hai mươi cộng bốn mươi là sáu mươi."],
        ["seventy", "bảy mươi", 70, "Thirty plus forty is seventy.", "Ba mươi cộng bốn mươi là bảy mươi."],
        ["eighty", "tám mươi", 80, "Thirty plus fifty is eighty.", "Ba mươi cộng năm mươi là tám mươi."],
        ["ninety", "chín mươi", 90, "Forty plus fifty is ninety.", "Bốn mươi cộng năm mươi là chín mươi."],
        ["one hundred", "một trăm", 100, "Seventy plus thirty is one hundred.", "Bảy mươi cộng ba mươi là một trăm."],
      ].map(([word, v, n, m, mv]) => w(word, v, `num-${n}`, m, mv, { num: n, fit: true })),
      more: [[21, "twenty-one", "hai mươi mốt"], [38, "thirty-eight", "ba mươi tám"], [45, "forty-five", "bốn mươi lăm"], [59, "fifty-nine", "năm mươi chín"],
        [62, "sixty-two", "sáu mươi hai"], [77, "seventy-seven", "bảy mươi bảy"], [86, "eighty-six", "tám mươi sáu"], [94, "ninety-four", "chín mươi tư"]],
      /* Exercise 3, “Write the answers.” The answers are the Teacher's Book's; the sums are written to give them. */
      sums: [["ten", "ten", "twenty"], ["twenty", "forty", "sixty"], ["thirty", "fifty", "eighty"], ["ten", "thirty", "forty"], ["ninety", "four", "ninety-four"],
        ["fifty", "nine", "fifty-nine"], ["seventy", "thirty", "one hundred"], ["sixty", "twenty", "eighty"], ["thirty", "eight", "thirty-eight"]],
      grammar: { title: "Big numbers", titleVi: "Số lớn", steps: [
        { step: "Step 1 · Tens · Số tròn chục", title: "Count in tens", titleVi: "Đếm theo chục", formula: "number + ty",
          arrows: [["six", "sixty", "Thêm ty → số tròn chục.", "Add ty to make the tens.", "change"],
            ["fourty", "forty", "forty không có chữ u.", "forty has no u.", "fix"],
            ["fivety", "fifty", "five → fifty.", "five changes to fifty.", "fix"]],
          en: "ty means tens: sixty is six tens.", vi: "ty nghĩa là chục: sixty là sáu chục.", images: [img("num-10"), img("num-60")],
          examples: [["ten, twenty, thirty, forty, fifty", "mười, hai mươi, ba mươi, bốn mươi, năm mươi"], ["sixty, seventy, eighty, ninety, one hundred", "sáu mươi, bảy mươi, tám mươi, chín mươi, một trăm"]] },
        { step: "Step 2 · Tens and ones · Chục và đơn vị", title: "Say a number like 21", titleVi: "Đọc số như 21", formula: "tens + - + ones",
          arrows: [["twenty one", "twenty-one", "Nối chục và đơn vị bằng dấu gạch nối.", "Join the tens and the ones with a hyphen.", "fix"],
            ["21", "twenty-one", "Đọc chục trước, rồi đến đơn vị.", "Say the tens first, then the ones.", "change"]],
          en: "Tens first, then ones, with a hyphen.", vi: "Đọc chục trước, đơn vị sau, có dấu gạch nối.", image: img("num-20"),
          examples: [["twenty-one", "hai mươi mốt"], ["thirty-eight", "ba mươi tám"], ["ninety-four", "chín mươi tư"]] },
        { step: "Step 3 · Sums · Phép cộng", title: "Do the sums", titleVi: "Làm phép cộng", formula: "number + plus + number + is + number",
          arrows: [["ten + ten = twenty", "Ten plus ten is twenty.", "+ đọc là plus, = đọc là is.", "Say + as plus and = as is.", "change"],
            ["It twenty.", "It’s twenty.", "Cần ’s (is).", "Don’t forget ’s.", "fix"]],
          en: "Say + as plus and = as is.", vi: "Dấu + đọc là plus, dấu = đọc là is.", images: [img("num-10"), img("num-20")],
          examples: [["What’s ten plus twenty?", "Mười cộng hai mươi bằng bao nhiêu?"], ["It’s thirty.", "Là ba mươi."]] },
      ], slides: [
        { step: 1, image: img("num-60"), top: "six, sixty", pair: ["six", "sixty"], vi: "six → sixty (sáu chục).", say: "six. sixty." },
        { step: 1, image: img("num-40"), top: "forty", bad: "fourty", line: "[key:forty]", vi: "forty không có u." },
        { step: 1, image: img("num-50"), top: "fifty", bad: "fivety", line: "[key:fifty]", vi: "five → fifty." },
        { step: 2, image: img("num-20"), top: "21", build: [["[key:twenty|plain:-]", "hai mươi"], ["[who:one]", "một"]], vi: "hai mươi mốt" },
        { step: 2, top: "94", build: [["[key:ninety|plain:-]", "chín mươi"], ["[who:four]", "bốn"]], vi: "chín mươi tư" },
        { step: 2, bad: "twenty one", line: "[key:twenty|plain:-|who:one]", vi: "Cần dấu gạch nối." },
        { step: 3, images: [img("num-10"), img("num-20")], top: "Plus", build: [["[key:Ten]", "mười"], ["[ask:plus]", "cộng"], ["[key:twenty]", "hai mươi"], ["[be:is] [key:thirty].", "bằng ba mươi"]], vi: "Mười cộng hai mươi là ba mươi." },
        { step: 3, top: "Ask", line: "[ask:What|be:’s] [key:ten] [ask:plus] [key:ten]?", line2: "[who:It|be:’s] [key:twenty].", vi: "Mười cộng mười bằng bao nhiêu? Là hai mươi." },
        { step: 3, images: [img("num-70"), img("num-30")], ask: { q: "[key:seventy] [ask:plus] [key:thirty] [be:is] …?", a: "[who:It|be:’s] [key:one hundred]." }, vi: "Bảy mươi cộng ba mươi là bao nhiêu?", aVi: "Là một trăm." },
        { step: 2, ask: { q: "[ask:How] [be:do] [who:you] [key:say] 59?", a: "[key:fifty|plain:-|who:nine]" }, vi: "Đọc số 59 thế nào?", aVi: "năm mươi chín" },
      ] },
      oops: { wrong: "fourty", right: "forty", tip: "four has a u, but forty doesn’t.", tipVi: "four có chữ u, nhưng forty thì không." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "Who is Holly’s brother?", ["Max", "Leo", "Amy"], { image: img("holly"), hint: "Holly says, “… is my brother.”" });
  mc("l1-02", "1", "How old is Leo?", ["eleven", "nine", "seven"], { image: img("leo"), hint: "Leo says, “I’m 11.”" });
  mc("l1-03", "1", "Amy is Leo’s ___.", ["sister", "brother", "cousin"], { image: img("amy"), hint: "Amy is a girl. They are in one family." });
  mc("l1-04", "1", "Max and Holly’s cousins are ___.", ["Amy and Leo", "Mom and Dad", "Grandma and Grandpa"], { image: img("cousins"), hint: "Read what Max says." });
  mc("l1-05", "1", "Your mom’s mom is your ___.", ["grandma", "aunt", "sister"], { image: img("grandma"), hint: "She is older than your mom." });
  mc("l1-06", "1", "Your dad’s brother is your ___.", ["uncle", "cousin", "grandpa"], { image: img("uncle"), hint: "Uncle Tom." });
  mc("l1-07", "1", "Who is this?", ["aunt", "grandma", "sister"], { image: img("aunt"), hint: "Aunt Sue is Leo and Amy’s mom." });
  mc("l1-08", "1", "How old is Holly?", ["seven", "nine", "eleven"], { image: img("holly"), hint: "Holly says, “I’m seven.”" });
  tf("l1-09", "1", "Max is eleven.", false, { image: img("max"), hint: "Holly says, “He’s nine.”" });
  tf("l1-10", "1", "Amy has two cousins.", true, { image: img("amy"), hint: "“I have two cousins.”" });
  tf("l1-11", "1", "Leo has a brother.", false, { image: img("leo"), hint: "Amy is his sister." });
  tf("l1-12", "1", "Max has a sister. Her name is Holly.", true, { image: img("max"), hint: "Read what Max says." });
  blank("l1-13", "1", "I have ___ aunt and an uncle.", "an", [], { image: img("aunt"), hint: "aunt starts with a." });
  blank("l1-14", "1", "Her ___ is Holly.", "name", [], { image: img("holly"), hint: "Her … is Holly." });
  scramble("l1-15", "1", "Amy is my sister.", { image: img("leo"), hint: "Start with Amy." });
  scramble("l1-16", "1", "We have two cousins.", { image: img("cousins"), hint: "Start with We." });

  mc("l2-01", "2", "The elephant is ___ than the monkey.", ["bigger", "big", "more big"], { image: img("elephant-monkey"), hint: "big → bigger" });
  mc("l2-02", "2", "The giraffe is ___ than the zebra.", ["taller", "tall", "more tall"], { image: img("giraffe-zebra"), hint: "tall + er" });
  mc("l2-03", "2", "The donkey is ___ than the cow.", ["faster", "fast", "more fast"], { image: img("donkey-cow"), hint: "fast + er" });
  mc("l2-04", "2", "The goat is ___ than the horse.", ["smaller", "small", "more small"], { image: img("goat-horse"), hint: "small + er" });
  mc("l2-05", "2", "Last weekend, it ___ sunny.", ["was", "were", "is"], { image: img("beach"), hint: "It + was" });
  mc("l2-06", "2", "The children ___ happy.", ["were", "was", "is"], { image: img("beach"), hint: "Two children: were." });
  tf("l2-07", "2", "The red car is bigger than the blue car.", true, { image: img("cars"), hint: "The blue car is the small one." });
  tf("l2-08", "2", "The green car is faster than the red car.", false, { image: img("cars"), hint: "The red car is in front." });
  tf("l2-09", "2", "The blue car is slower than the red car.", true, { image: img("cars"), hint: "The red car is the fastest." });
  tf("l2-10", "2", "The children were sad.", false, { image: img("beach"), hint: "Look at their faces." });
  tf("l2-11", "2", "The boy was thirsty.", true, { image: img("beach"), hint: "He has a big bottle of water." });
  tf("l2-12", "2", "Mom and Dad were cold.", false, { image: img("beach"), hint: "It was a hot day." });
  blank("l2-13", "2", "The monkey is ___ than the elephant. (small)", "smaller", [], { image: img("elephant-monkey"), hint: "small + er" });
  blank("l2-14", "2", "The girl ___ hungry.", "was", [], { image: img("beach"), hint: "One girl: was." });
  scramble("l2-15", "2", "The giraffe is taller than the zebra.", { image: img("giraffe-zebra"), hint: "Start with The giraffe." });
  scramble("l2-16", "2", "It was sunny.", { image: img("beach"), hint: "Start with It." });

  mc("l3-01", "3", "Which month comes after January?", ["February", "March", "December"], { image: img("january"), hint: "Sing the song." });
  mc("l3-02", "3", "Which month comes after May?", ["June", "July", "April"], { image: img("may"), hint: "May, June, July …" });
  mc("l3-03", "3", "Which month comes before December?", ["November", "October", "January"], { image: img("december"), hint: "October, November, and December." });
  mc("l3-04", "3", "How many months are in a year?", ["twelve", "ten", "eleven"], { image: img("birthday"), hint: "Twelve months in a year!" });
  mc("l3-05", "3", "When’s your birthday?", ["My birthday is in June.", "I’m nine.", "It’s my birthday."], { image: img("birthday"), hint: "Answer with a month." });
  mc("l3-06", "3", "How old are you?", ["I’m nine.", "My birthday is in June.", "I have nine."], { image: img("max"), hint: "Answer with I’m." });
  mc("l3-07", "3", "Which month comes after August?", ["September", "July", "October"], { image: img("august"), hint: "… then August and September." });
  tf("l3-08", "3", "April comes before March.", false, { image: img("april"), hint: "March, and April." });
  tf("l3-09", "3", "There are twelve months in a year.", true, { image: img("birthday"), hint: "The song says it." });
  tf("l3-10", "3", "October comes after September.", true, { image: img("october"), hint: "September, October …" });
  blank("l3-11", "3", "My birthday is ___ June.", "in", [], { image: img("june"), hint: "Before a month: in." });
  blank("l3-12", "3", "October, November, and ___.", "December", [], { image: img("december"), hint: "The last month." });
  scramble("l3-13", "3", "When’s your birthday?", { image: img("birthday"), hint: "Start with When’s." });
  scramble("l3-14", "3", "My birthday is in May.", { image: img("may"), hint: "Start with My." });

  const sum = (id, a, b, ans, wrong) => mc(id, "4", `${a} + ${b} = ?`, [ans, ...wrong], { image: img("num-10"), hint: "Count in tens." });
  sum("l4-01", "ten", "ten", "twenty", ["thirty", "eleven"]);
  sum("l4-02", "twenty", "forty", "sixty", ["fifty", "seventy"]);
  sum("l4-03", "thirty", "fifty", "eighty", ["seventy", "ninety"]);
  sum("l4-04", "ten", "thirty", "forty", ["fourty", "fourteen"]);
  sum("l4-05", "ninety", "four", "ninety-four", ["forty-nine", "ninety"]);
  sum("l4-06", "fifty", "nine", "fifty-nine", ["ninety-five", "fifty"]);
  sum("l4-07", "seventy", "thirty", "one hundred", ["ninety", "eighty"]);
  sum("l4-08", "sixty", "twenty", "eighty", ["seventy", "ninety"]);
  sum("l4-09", "thirty", "eight", "thirty-eight", ["eighty-three", "thirty"]);
  mc("l4-10", "4", "Which is 50?", ["fifty", "fifteen", "five"], { image: img("num-50"), hint: "five tens" });
  tf("l4-11", "4", "Forty is 40.", true, { image: img("num-40"), hint: "four tens" });
  tf("l4-12", "4", "Sixty is 16.", false, { image: img("num-60"), hint: "sixty = six tens" });
  blank("l4-13", "4", "21 = twenty-___", "one", [], { image: img("num-20"), hint: "twenty and one" });
  blank("l4-14", "4", "40 = ___", "forty", [], { image: img("num-40"), hint: "No u!" });
  scramble("l4-15", "4", "Ten plus ten is twenty.", { image: img("num-20"), hint: "Start with Ten." });

  mc("mx-01", "mix", "Holly is seven. Leo is eleven. Leo is ___ than Holly.", ["older", "younger", "smaller"], { image: img("leo"), hint: "old + er" });
  mc("mx-02", "mix", "How many cousins do Max and Holly have?", ["two", "one", "three"], { image: img("cousins"), hint: "Amy and Leo." });
  mc("mx-03", "mix", "ninety + ten = ?", ["one hundred", "eighty", "ninety-ten"], { image: img("num-100"), hint: "ten tens" });
  tf("mx-04", "mix", "December is the last month of the year.", true, { image: img("december"), hint: "October, November, and December." });
  tf("mx-05", "mix", "The horse is smaller than the goat.", false, { image: img("goat-horse"), hint: "The goat is the small one." });
  scramble("mx-06", "mix", "Their names are Amy and Leo.", { image: img("cousins"), hint: "Start with Their." });

  /* the big review: twelve quilt squares, each one a word from the unit */
  const collectWords = [["1", 0], ["1", 1], ["1", 8], ["1", 7], ["2", 0], ["2", 2], ["2", 7], ["3", 0], ["3", 5], ["3", 11], ["4", 4], ["4", 9]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff3-starter-family-quilt", title: "The Family Quilt", titleWords: ["The Family", "Quilt"], course: "Family and Friends 3 · Starter", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "Grandma’s patchwork quilt for the family: every lesson is one quilt block she stitches with the children, from tacked pieces to a finished square",
      navigation: "a sewing tape measure across the top, with a big sewing button sewn on at each lesson, then the quilt, the button tin and the games",
      signature: "word patches whose dashed tacking stitches turn into solid stitching once heard; grammar in embroidery hoops; a family tree stitched on the lesson 1 block; a twelve-square quilt that fills in as the child answers",
      fonts: ["Gluten", "Nunito", "Pangolin"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["patchwork", "running stitches", "sewing buttons", "tape measure", "embroidery hoops", "gingham"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Grandma sits on a sofa stitching a big patchwork quilt; Max, Holly, Leo and Amy sit round her and hold up the corners",
      line: "Stitch four quilt squares with Grandma, then finish the family quilt.", lineVi: "Cùng bà khâu bốn ô chăn, rồi hoàn thành tấm chăn của cả nhà.", start: "Open the sewing basket", focus: "50% 45%" },
    guide: { name: "Grandma", image: img("grandma-guide"), alt: "Grandma with a needle, thread and a quilt square",
      hello: "Hello, dear! I’m making a quilt for the whole family. Every word you learn is a new square. Shall we sew together?",
      helloVi: "Chào cháu yêu! Bà đang khâu một tấm chăn cho cả nhà. Mỗi từ cháu học là một ô chăn mới. Mình cùng khâu nhé?" },
    lessons,
    final: {
      intro: "Grandma’s quilt has twelve squares. Answer a question to sew each square on.",
      introVi: "Tấm chăn của bà có mười hai ô. Trả lời đúng để khâu từng ô vào chăn.",
      summary: [
        { lesson: "My family", lessonVi: "Gia đình em", cue: "Who’s she?", cueVi: "Cô ấy là ai?", reply: "She’s my sister. Her name is Holly.", replyVi: "Đó là em gái mình. Em ấy tên là Holly.", key: "name + is my + family word · I have + an aunt", keyVi: "tên + is my + từ chỉ người thân · I have + an aunt" },
        { lesson: "Bigger and faster", lessonVi: "To hơn, nhanh hơn", cue: "Which is bigger?", cueVi: "Con nào to hơn?", reply: "The elephant is bigger than the monkey.", replyVi: "Con voi to hơn con khỉ.", key: "adjective + er + than · was / were", keyVi: "tính từ + er + than · was / were" },
        { lesson: "Twelve months", lessonVi: "Mười hai tháng", cue: "When’s your birthday?", cueVi: "Sinh nhật bạn vào tháng nào?", reply: "My birthday is in June. I’m nine.", replyVi: "Sinh nhật mình vào tháng Sáu. Mình chín tuổi.", key: "in + month · I’m + age", keyVi: "in + tháng · I’m + tuổi" },
        { lesson: "Numbers 10 to 100", lessonVi: "Số từ 10 đến 100", cue: "What’s seventy plus thirty?", cueVi: "Bảy mươi cộng ba mươi là bao nhiêu?", reply: "It’s one hundred.", replyVi: "Là một trăm.", key: "number + ty · twenty-one", keyVi: "số + ty · twenty-one" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "quilt",
      items: collectWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} squares sewn", boardVi: "Đã khâu {n}/{total} ô",
      got: "Sewn on! The {word} square is in the quilt.", gotVi: "Đã khâu xong ô: {vi}!",
      all: "The family quilt is finished! Grandma says thank you.", allVi: "Tấm chăn của cả nhà đã xong! Bà cảm ơn cháu.",
      some: "Keep sewing: more squares to go.", someVi: "Khâu tiếp nào: còn vài ô nữa.",
      again: "Sew a new quilt", againVi: "Khâu tấm chăn mới",
      how: "Answer the question. A right answer sews the next square on.",
      finish: "The quilt is finished!", cheerAll: "What a quilter!", cheerSome: "Nice sewing!",
    },
    questions: Q,
  };
})();
