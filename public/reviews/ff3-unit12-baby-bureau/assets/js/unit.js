/* Baby Genius Bureau, Family and Friends 3 Unit 12 “A clever baby!” (Student Book pages 96–101).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/bureau.js.
   Words, grammar points and sounds follow public/Lesson-Guide.csv. The story, song, chant, poem and listening text were
   written for this review; they are not the book's texts.
   Every picture and icon under assets/img/ is a blank placeholder: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this review.", OURS_VI = "Bài viết riêng cho trang ôn tập này.";

  const colors = { deep: "#535a42", accent1: "#f6c6a8", accent2: "#2c6472", accent3: "#e9b949", accent4: "#a94535", paper: "#fbf5e9", ink: "#23202a" };

  /* ================= Lesson 1 · Words & story (page 96) ================= */
  const story = {
    title: "The photo album", titleVi: "Quyển album ảnh", right: ["Grandma"],
    panels: [
      { image: img("story-1"), alt: "Grandma Rose opens a big photo album on the sofa with Mia and Leo", lines: [
        ["Grandma", "Look! This is our old photo album.", "Nhìn này! Đây là quyển album cũ của nhà mình."],
        ["Mia", "Wow! Can we look, please?", "Ôi! Chúng cháu xem được không ạ?"]] },
      { image: img("story-2"), alt: "Mia points at an old photo of a tall boy standing behind a chair", lines: [
        ["Mia", "Who’s that tall boy?", "Cậu bé cao kia là ai ạ?"],
        ["Grandma", "That’s your dad! He was tall and very shy.", "Bố cháu đấy! Hồi đó bố cao và rất nhút nhát."]] },
      { image: img("story-3"), alt: "Leo holds an old photo of Grandma as a young woman with flowers", lines: [
        ["Leo", "Is that you, Grandma? You were pretty!", "Bà đấy ạ? Hồi đó bà xinh quá!"],
        ["Grandma", "Thank you, Leo. I was young then!", "Cảm ơn cháu, Leo. Lúc đó bà còn trẻ mà!"]] },
      { image: img("story-4"), alt: "A baby photo: a curly-haired baby with a box of blocks on a yellow blanket", lines: [
        ["Mia", "Who’s this baby? She has a box of blocks.", "Em bé này là ai ạ? Em ấy có một hộp đồ chơi xếp hình."],
        ["Grandma", "That’s you, Mia!", "Cháu đấy, Mia!"]] },
      { image: img("story-5"), alt: "Baby Mia builds a very tall tower of blocks while Dad stares in surprise", lines: [
        ["Grandma", "Your towers were very tall. Your dad was surprised!", "Tháp cháu xếp cao lắm. Bố cháu ngạc nhiên luôn!"],
        ["Leo", "Was she a clever baby?", "Hồi bé em ấy có thông minh không ạ?"],
        ["Grandma", "Yes! She was a very clever baby.", "Có chứ! Em cháu là một em bé rất thông minh."]] },
      { image: img("story-6"), alt: "A photo of baby Leo crying loudly; Mia laughs and Leo hides his face", lines: [
        ["Mia", "And what about Leo?", "Thế còn anh Leo ạ?"],
        ["Grandma", "Leo was a noisy baby!", "Leo là một em bé ồn ào lắm!"],
        ["Leo", "Oh no!", "Ôi không!"]] },
    ],
  };

  /* ================= Lesson 3 · the song ================= */
  const song = {
    title: "When Grandpa was small", titleVi: "Hồi ông còn bé", page: 98, image: img("song"),
    note: "Sing it, then tap was, had and wasn’t when you hear them.", noteVi: "Hát theo, rồi chỉ vào was, had và wasn’t khi nghe thấy.",
    listenFor: ["was", "had", "wasn’t"],
    verses: [
      [["When Grandpa was a little boy,", "Khi ông là một cậu bé,"], ["he was short, he wasn’t tall.", "ông thấp, ông không cao."], ["He had big eyes and curly hair,", "Ông có đôi mắt to và tóc xoăn,"], ["he had a big red ball.", "ông có một quả bóng đỏ to."]],
      [["Was he quiet? No, he wasn’t!", "Ông có trầm lặng không? Không đâu!"], ["Was he shy? Oh no!", "Ông có nhút nhát không? Ồ không!"], ["He was noisy, he was happy,", "Ông ồn ào, ông vui vẻ,"], ["a long, long time ago.", "từ rất, rất lâu rồi."]],
    ],
    source: OURS, sourceVi: OURS_VI,
  };

  /* ================= Lesson 4 · the chant ================= */
  const chant = {
    title: "Night light chant", titleVi: "Bài đọc nhịp đèn ngủ", page: 99, image: img("chant"),
    lines: [["Night, night, turn on the light!", "Ngủ ngon, ngủ ngon, bật đèn lên nào!"], ["A kite is high, high in the sky.", "Con diều bay cao, cao trên trời."],
      ["Smile, smile, ride your bike.", "Cười lên, cười lên, đạp xe nào."], ["Fly, fly! Don’t cry. Bye-bye!", "Bay đi, bay đi! Đừng khóc. Tạm biệt!"]],
    sounds: ["night", "light", "high", "sky", "fly", "cry", "smile", "bike", "kite"],
    source: OURS, sourceVi: OURS_VI,
  };

  /* ================= Lesson 5 · the poem ================= */
  const poem = {
    title: "My Grandma", titleVi: "Bà của em", page: 100,
    topic: "What was your grandma like when she was little?", topicVi: "Hồi nhỏ bà của em là người thế nào?",
    verses: [
      { image: img("poem-1"), lines: [["My grandma has a photo,", "Bà em có một tấm ảnh,"], ["she keeps it by her chair.", "bà để bên cạnh ghế."], ["She was a little girl then,", "Hồi đó bà là một cô bé,"], ["with ribbons in her hair.", "tóc cài nơ xinh."]] },
      { image: img("poem-2"), lines: [["She wasn’t tall, she wasn’t shy,", "Bà không cao, bà không nhút nhát,"], ["she had a cheerful face.", "bà có gương mặt tươi vui."], ["She had a kite, and she ran", "Bà có một con diều, và bà chạy"], ["all round the market place.", "khắp khu chợ."]] },
      { image: img("poem-3"), lines: [["Sometimes she was worried,", "Đôi khi bà lo lắng,"], ["sometimes she was sad,", "đôi khi bà buồn,"], ["but she was never mean to friends:", "nhưng bà không bao giờ xấu tính với bạn:"], ["she shared the things she had.", "bà chia sẻ những gì bà có."]] },
      { image: img("poem-4"), lines: [["Now Grandma sits relaxed at night,", "Giờ đây buổi tối bà ngồi thư thái,"], ["she’s generous and kind.", "bà rộng rãi và tốt bụng."], ["And in her smile the little girl", "Và trong nụ cười của bà, cô bé ấy"], ["is easy still to find.", "vẫn thật dễ nhận ra."]] },
    ],
    checks: [
      { line: "Grandma keeps the photo by her bed.", answer: "False", proof: "she keeps it by her chair." },
      { line: "She was a little girl in the photo.", answer: "True", proof: "She was a little girl then," },
      { line: "She was tall.", answer: "False", proof: "She wasn’t tall, she wasn’t shy," },
      { line: "She had a kite.", answer: "True", proof: "She had a kite, and she ran" },
      { line: "She was mean to her friends.", answer: "False", proof: "but she was never mean to friends:" },
      { line: "Now she is generous.", answer: "True", proof: "she’s generous and kind." },
    ],
    source: OURS, sourceVi: OURS_VI,
  };

  /* ================= Lesson 6 · listening and writing ================= */
  const listen = {
    title: "Leo’s dad at eight", titleVi: "Bố của Leo lúc tám tuổi", page: 101, image: img("listen-dad"),
    speaker: "Leo",
    lines: [["This is a photo of my dad. He was eight.", "Đây là ảnh bố mình. Lúc đó bố tám tuổi."], ["He was short and friendly.", "Bố thấp và thân thiện."],
      ["He had black hair.", "Bố có tóc đen."], ["He had a kite, but he didn’t have a bike.", "Bố có một con diều, nhưng không có xe đạp."], ["He wasn’t shy. He was very noisy!", "Bố không nhút nhát. Bố rất ồn ào!"]],
    facts: [
      { line: "He was eight.", answer: "True" }, { line: "He was tall.", answer: "False", fix: "He was short." },
      { line: "He had black hair.", answer: "True" }, { line: "He had a bike.", answer: "False", fix: "He didn’t have a bike." },
      { line: "He was shy.", answer: "False", fix: "He wasn’t shy." }, { line: "He was noisy.", answer: "True" },
    ],
    source: OURS, sourceVi: OURS_VI,
  };
  const writing = {
    title: "My family", titleVi: "Gia đình em", page: 101, image: img("writing-family"),
    note: "Choose words, then read your three sentences. Write them in your notebook.", noteVi: "Chọn từ, đọc ba câu của em, rồi chép vào vở.",
    who: [["My grandma", "Bà em", "She"], ["My grandpa", "Ông em", "He"], ["My mum", "Mẹ em", "She"], ["My dad", "Bố em", "He"]],
    like: [["short", "thấp"], ["friendly", "thân thiện"], ["shy", "nhút nhát"], ["noisy", "ồn ào"], ["cheerful", "vui vẻ"]],
    had: [["long hair", "tóc dài"], ["short hair", "tóc ngắn"], ["a teddy bear", "gấu bông"], ["a kite", "con diều"], ["a bike", "xe đạp"]],
  };

  /* ================= the six lessons ================= */
  const lessons = [
    /* ---------- 1 · Words & story ---------- */
    {
      id: "1", title: "The photo album", titleVi: "Quyển album ảnh", sub: "Who is who in Grandma’s old photos?", subVi: "Ai là ai trong ảnh cũ của bà?",
      stop: img("story-1"), page: 96,
      words: [
        w("old", "già", "old", "Grandpa is old now.", "Bây giờ ông đã già."),
        w("young", "trẻ", "young", "Grandma was young then.", "Lúc đó bà còn trẻ."),
        w("handsome", "đẹp trai", "handsome", "My dad is handsome.", "Bố em đẹp trai."),
        w("pretty", "xinh đẹp", "pretty", "My mum is pretty.", "Mẹ em xinh."),
        w("short", "thấp", "short", "I was short when I was four.", "Hồi bốn tuổi em thấp."),
        w("tall", "cao", "tall", "Leo is tall now.", "Bây giờ Leo cao."),
        w("shy", "nhút nhát", "shy", "Dad was a shy boy.", "Bố từng là cậu bé nhút nhát."),
        w("friendly", "thân thiện", "friendly", "She was a friendly girl.", "Cô ấy từng là cô bé thân thiện."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Who? · Ai?", title: "Ask who is in the photo", titleVi: "Hỏi ai ở trong ảnh", formula: "Who’s + that + person? → That’s + name",
          arrows: [["Who is", "Who’s", "Nói tắt của who is."], ["That is your dad.", "That’s your dad.", "Nói tắt của that is."]],
          en: "Ask about one person in a photo.", vi: "Hỏi về một người trong ảnh.", image: img("story-2"), examples: [["Who’s that tall boy?", "Cậu bé cao kia là ai?"], ["That’s your dad!", "Bố cháu đấy!"]] },
        { step: "Step 2 · Then · Hồi đó", title: "Say what someone was like", titleVi: "Nói ai đó hồi trước thế nào", formula: "He / She + was + adjective",
          arrows: [["He is tall.", "He was tall.", "Chuyện ngày xưa → was."], ["She is pretty.", "She was pretty.", "is → was."]],
          en: "Use was for the past.", vi: "Dùng was khi nói chuyện đã qua.", image: img("story-3"), examples: [["He was tall and very shy.", "Ông ấy cao và rất nhút nhát."], ["I was young then!", "Lúc đó bà còn trẻ!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "Ask who", build: [["[ask:Who’s]", "ai là"], ["[who:that]", "kia"], ["[plain:tall boy]?", "cậu bé cao"]], vi: "Cậu bé cao kia là ai?" },
        { step: 1, image: img("story-2"), line: "[who:That’s] [key:your dad]!", vi: "Bố cháu đấy!" },
        { step: 1, image: img("pretty"), ask: { q: "[ask:Who’s] [who:that] [plain:pretty woman]?", a: "[who:That’s] [key:my mum]." }, vi: "Người phụ nữ xinh đẹp kia là ai?", aVi: "Mẹ mình đấy." },
        { step: 2, image: img("story-3"), build: [["[who:He]", "ông ấy"], ["[be:was]", "đã (là)"], ["[key:tall].", "cao"]], vi: "Ông ấy hồi đó cao." },
        { step: 2, pair: ["is", "was"], mark: "→", vi: "Bây giờ → hồi đó", say: "is. was." },
        { step: 2, image: img("shy"), ask: { q: "[who:Dad] [be:___] [key:shy].", a: "[who:Dad] [be:was] [key:shy]." }, vi: "Hồi đó bố nhút nhát.", aVi: "Bố từng nhút nhát." },
      ] },
      story,
      oops: { wrong: "Who’s that? That’s was my dad.", right: "That’s my dad.", tip: "That’s already has a verb: is.", tipVi: "That’s đã có is rồi, không thêm was." },
    },

    /* ---------- 2 · Grammar: was / were, had ---------- */
    {
      id: "2", title: "Baby Mia", titleVi: "Bé Mia", sub: "was, were and had: what was true then", subVi: "was, were và had: chuyện hồi đó",
      stop: img("story-4"), page: 97,
      words: [
        w("clever", "thông minh", "clever", "Mia was a clever baby.", "Mia từng là một em bé thông minh."),
        w("a baby", "em bé", "baby", "She was a happy baby.", "Em ấy từng là một em bé vui vẻ."),
        w("a box of blocks", "hộp đồ chơi xếp hình", "blocks", "She had a box of blocks.", "Em ấy có một hộp đồ chơi xếp hình."),
        w("a teddy bear", "gấu bông", "teddy", "Leo had a teddy bear.", "Leo có một con gấu bông."),
        w("a blanket", "cái chăn", "blanket", "Mia had a yellow blanket.", "Mia có một cái chăn màu vàng."),
        w("curly hair", "tóc xoăn", "curly-hair", "She had curly hair.", "Em ấy có tóc xoăn."),
      ],
      grammar: { title: "was, were and had", titleVi: "was, were và had", steps: [
        { step: "Step 1 · was · một người", title: "I, he, she + was", titleVi: "I, he, she đi với was", formula: "I / He / She + was + word",
          arrows: [["am", "was", "Bây giờ → hồi đó."], ["is", "was", "Một người → was."], ["She is a baby.", "She was a baby.", "Chỉ cần đổi is thành was."]],
          en: "One person in the past: was.", vi: "Một người trong quá khứ: dùng was.", image: img("baby"),
          examples: [["I was a happy baby.", "Mình từng là em bé vui vẻ."], ["She was a clever baby.", "Bạn ấy từng là em bé thông minh."]] },
        { step: "Step 2 · were · nhiều người", title: "you, we, they + were", titleVi: "you, we, they đi với were", formula: "You / We / They + were + word",
          arrows: [["are", "were", "Bây giờ → hồi đó."], ["They are small.", "They were small.", "Nhiều người → were."]],
          en: "More than one person: were.", vi: "Nhiều người: dùng were.", image: img("twins"),
          examples: [["They were small babies.", "Họ từng là những em bé nhỏ xíu."], ["We were very noisy.", "Chúng mình từng rất ồn."]] },
        { step: "Step 3 · not · không", title: "wasn’t and weren’t", titleVi: "wasn’t và weren’t", formula: "He + wasn’t + word\nThey + weren’t + word",
          arrows: [["was not", "wasn’t", "Phủ định: thêm not."], ["were not", "weren’t", "Phủ định: thêm not."]],
          en: "Add n’t to say no.", vi: "Thêm n’t để nói “không”.", image: img("story-6"),
          examples: [["Leo wasn’t a quiet baby.", "Leo không phải em bé yên lặng."], ["They weren’t sad.", "Họ không buồn."]] },
        { step: "Step 4 · had · đã có", title: "had and didn’t have", titleVi: "had và didn’t have", formula: "She + had + thing\nShe + didn’t have + thing",
          arrows: [["has / have", "had", "Mọi chủ ngữ đều dùng had."], ["had", "didn’t have", "Phủ định: didn’t + have."]],
          en: "had is the same for everyone.", vi: "had dùng chung cho mọi người.", image: img("blocks"),
          examples: [["She had a box of blocks.", "Em ấy có một hộp đồ chơi xếp hình."], ["She didn’t have a bike.", "Em ấy không có xe đạp."]] },
      ], slides: [
        { step: 1, pair: ["is", "was"], mark: "→", vi: "Bây giờ → hồi đó", say: "is. was." },
        { step: 1, image: img("baby"), build: [["[who:She]", "em ấy"], ["[be:was]", "đã (là)"], ["[plain:a]", "một"], ["[key:clever baby].", "em bé thông minh"]], vi: "Em ấy từng là một em bé thông minh." },
        { step: 1, image: img("friendly"), ask: { q: "[who:I] [be:___] [key:happy].", a: "[who:I] [be:was] [key:happy]." }, vi: "Hồi đó mình vui.", aVi: "Hồi đó mình vui." },
        { step: 2, pair: ["are", "were"], mark: "→", vi: "Bây giờ → hồi đó", say: "are. were." },
        { step: 2, image: img("twins"), build: [["[who:They]", "họ"], ["[be:were]", "đã (là)"], ["[key:small babies].", "những em bé nhỏ"]], vi: "Họ từng là những em bé nhỏ." },
        { step: 2, image: img("twins"), ask: { q: "[who:We] [be:___] [key:noisy].", a: "[who:We] [be:were] [key:noisy]." }, vi: "Hồi đó chúng mình ồn.", aVi: "Hồi đó chúng mình ồn." },
        { step: 3, pair: ["was not", "wasn’t"], vi: "wasn’t là cách viết ngắn của was not", say: "was not. wasn’t." },
        { step: 3, image: img("story-6"), build: [["[who:Leo]", "Leo"], ["[be:wasn’t]", "không phải"], ["[key:a quiet baby].", "em bé yên lặng"]], vi: "Leo không phải em bé yên lặng." },
        { step: 3, image: img("friendly"), top: "Say no", ask: { q: "[who:They] [be:___] [key:sad].", a: "[who:They] [be:weren’t] [key:sad]." }, vi: "Họ không buồn.", aVi: "Họ không buồn." },
        { step: 4, image: img("blocks"), build: [["[who:She]", "em ấy"], ["[be:had]", "đã có"], ["[plain:a box of blocks].", "hộp đồ chơi xếp hình"]], vi: "Em ấy có một hộp đồ chơi xếp hình." },
        { step: 4, image: img("teddy"), build: [["[who:She]", "em ấy"], ["[be:didn’t have]", "không có"], ["[plain:a teddy bear].", "gấu bông"]], vi: "Em ấy không có gấu bông." },
        { step: 4, bad: "She didn’t had a bike.", line: "[who:She] [be:didn’t have] [plain:a bike].", vi: "Sau didn’t dùng have." },
        { step: 4, image: img("blanket"), ask: { q: "[who:Mia] [be:___] [plain:a yellow blanket].", a: "[who:Mia] [be:had] [plain:a yellow blanket]." }, vi: "Mia có một cái chăn vàng.", aVi: "Mia có một cái chăn vàng." },
      ] },
      builder: {
        how: "Pick a person and yes or no, then tap the sentence to hear it.", howVi: "Chọn một người và có hay không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Mia", image: img("story-4") }, { label: "Leo", image: img("story-6") }, { label: "the twins", image: img("twins") }] },
          { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          ["Mia", "Mia", "a box of blocks", "hộp đồ chơi xếp hình"],
          ["Leo", "Leo", "a teddy bear", "gấu bông"],
          ["The twins", "Cặp sinh đôi", "a blanket", "cái chăn"],
        ].flatMap(([who, whoVi, thing, thingVi], i) => [
          { pick: [i, 0], q: `[who:${who}] [be:had] [plain:${thing}].`, qVi: `${whoVi} có ${thingVi}.` },
          { pick: [i, 1], q: `[who:${who}] [be:didn’t have] [plain:${thing}].`, qVi: `${whoVi} không có ${thingVi}.` },
        ]),
        legend: [["who", "who"], ["be", "had / didn’t have"], ["plain", "the thing"]],
      },
      oops: { wrong: "She didn’t had a blanket.", right: "She didn’t have a blanket.", tip: "After didn’t, use have.", tipVi: "Sau didn’t dùng have, không dùng had." },
    },

    /* ---------- 3 · Grammar & song: What was he like? ---------- */
    {
      id: "3", title: "Then and now", titleVi: "Ngày ấy và bây giờ", sub: "What was he like? What did she have?", subVi: "Hồi đó ông thế nào? Hồi đó bà có gì?",
      stop: img("then-grandpa"), page: 98,
      words: [
        w("big eyes", "mắt to", "big-eyes", "He had big eyes.", "Ông ấy có mắt to."),
        w("long hair", "tóc dài", "long-hair", "She had long hair.", "Bà ấy có tóc dài."),
        w("short hair", "tóc ngắn", "short-hair", "Dad had short hair.", "Bố có tóc ngắn."),
        w("little hands", "bàn tay bé xíu", "little-hands", "The baby had little hands.", "Em bé có bàn tay bé xíu."),
        w("a big smile", "nụ cười tươi", "big-smile", "She had a big smile.", "Bà ấy có nụ cười tươi."),
        w("noisy", "ồn ào", "noisy", "He was a noisy boy.", "Ông ấy từng là cậu bé ồn ào."),
        w("quiet", "trầm lặng", "quiet", "She was a quiet girl.", "Bà ấy từng là cô bé trầm lặng."),
      ],
      grammar: { title: "What was he like?", titleVi: "Hỏi người đó thế nào", steps: [
        { step: "Step 1 · like? · thế nào?", title: "Ask what someone was like", titleVi: "Hỏi ai đó thế nào", formula: "What + was + he / she + like? → He / She + was + word",
          arrows: [["He was noisy.", "What was he like?", "Đưa was lên trước, hỏi bằng What … like."], ["What is she like?", "What was she like?", "Chuyện ngày xưa → was."]],
          en: "Ask about a person in the past.", vi: "Hỏi về một người trong quá khứ.", image: img("then-grandpa"),
          examples: [["What was he like? He was noisy.", "Ông ấy thế nào? Ông ấy ồn ào."], ["What was she like? She was quiet.", "Bà ấy thế nào? Bà ấy trầm lặng."]] },
        { step: "Step 2 · Was …? · Có phải?", title: "Yes or no questions", titleVi: "Câu hỏi có hay không", formula: "Was + he / she + word? → Yes, he was. / No, he wasn’t.",
          arrows: [["He was shy.", "Was he shy?", "Đổi chỗ was và he."], ["No, he was not.", "No, he wasn’t.", "Trả lời ngắn."]],
          en: "Move was to the front.", vi: "Đưa was lên đầu câu.", image: img("shy"),
          examples: [["Was he shy? No, he wasn’t.", "Ông ấy nhút nhát không? Không."], ["Was she pretty? Yes, she was.", "Bà ấy xinh không? Có."]] },
        { step: "Step 3 · had · đã có", title: "Say what someone had", titleVi: "Nói ai đó đã có gì", formula: "He / She + had + thing",
          arrows: [["She has long hair.", "She had long hair.", "has → had."], ["He had a bike.", "He didn’t have a bike.", "Phủ định: didn’t have."]],
          en: "Use had for what people had then.", vi: "Dùng had để nói hồi đó có gì.", image: img("long-hair"),
          examples: [["She had long hair.", "Bà ấy có tóc dài."], ["He didn’t have a bike.", "Ông ấy không có xe đạp."]] },
      ], slides: [
        { step: 1, image: img("then-grandpa"), build: [["[ask:What]", "cái gì"], ["[be:was]", "đã (là)"], ["[who:he]", "ông ấy"], ["[key:like]?", "như thế nào"]], vi: "Ông ấy là người thế nào?" },
        { step: 1, image: img("noisy"), line: "[who:He] [be:was] [key:noisy].", vi: "Ông ấy ồn ào." },
        { step: 1, image: img("quiet"), ask: { q: "[ask:What] [be:was] [who:she] [key:like]?", a: "[who:She] [be:was] [key:quiet]." }, vi: "Bà ấy thế nào?", aVi: "Bà ấy trầm lặng." },
        { step: 2, image: img("shy"), build: [["[be:Was]", "có phải"], ["[who:he]", "ông ấy"], ["[key:shy]?", "nhút nhát"]], vi: "Ông ấy có nhút nhát không?" },
        { step: 2, image: img("shy"), line: "[plain:No,] [who:he] [be:wasn’t].", vi: "Không, ông ấy không nhút nhát." },
        { step: 2, image: img("then-grandma"), ask: { q: "[be:Was] [who:she] [key:pretty]?", a: "[plain:Yes,] [who:she] [be:was]." }, vi: "Bà ấy có xinh không?", aVi: "Có, bà ấy xinh." },
        { step: 3, image: img("long-hair"), build: [["[who:She]", "bà ấy"], ["[be:had]", "đã có"], ["[key:long hair].", "tóc dài"]], vi: "Bà ấy có tóc dài." },
        { step: 3, image: img("short-hair"), line: "[who:He] [be:didn’t have] [key:long hair].", vi: "Ông ấy không có tóc dài." },
        { step: 3, image: img("big-eyes"), ask: { q: "[ask:What] [be:did] [who:he] [key:have]?", a: "[who:He] [be:had] [plain:big eyes]." }, vi: "Ông ấy có gì?", aVi: "Ông ấy có mắt to." },
      ] },
      thenNow: [
        { who: "Grandpa Joe", vi: "Ông Joe", then: img("then-grandpa"), now: img("old"), thenLine: "He was short. He had curly hair.", thenVi: "Ông thấp. Ông có tóc xoăn.", nowLine: "Now he is old. He is friendly.", nowVi: "Bây giờ ông già. Ông thân thiện." },
        { who: "Grandma Rose", vi: "Bà Rose", then: img("then-grandma"), now: img("now-grandma"), thenLine: "She was quiet. She had long hair.", thenVi: "Bà trầm lặng. Bà có tóc dài.", nowLine: "Now she is old. She is cheerful.", nowVi: "Bây giờ bà đã già. Bà vui vẻ." },
        { who: "Dad", vi: "Bố", then: img("then-dad"), now: img("handsome"), thenLine: "He was shy. He had big glasses.", thenVi: "Bố nhút nhát. Bố đeo kính to.", nowLine: "Now he is tall and handsome.", nowVi: "Bây giờ bố cao và đẹp trai." },
        { who: "Mum", vi: "Mẹ", then: img("then-mum"), now: img("pretty"), thenLine: "She was noisy. She had a big smile.", thenVi: "Mẹ ồn ào. Mẹ có nụ cười tươi.", nowLine: "Now she is pretty.", nowVi: "Bây giờ mẹ xinh." },
      ],
      song,
      oops: { wrong: "What did he like? He was noisy.", right: "What was he like? He was noisy.", tip: "To ask about a person, use What was … like?", tipVi: "Hỏi người đó thế nào: What was … like?" },
    },

    /* ---------- 4 · Phonics: long i ---------- */
    {
      id: "4", title: "Night light sounds", titleVi: "Âm i dài", sub: "igh, y and i…e all say the long i", subVi: "igh, y và i…e đều đọc là /ai/",
      stop: img("chant"), page: 99,
      words: [
        w("night", "ban đêm", "night", "Good night, baby.", "Ngủ ngon nhé, bé."),
        w("light", "đèn", "light", "Turn on the light.", "Bật đèn lên."),
        w("high", "cao", "high", "The kite is high.", "Con diều bay cao."),
        w("sky", "bầu trời", "sky", "The sky is blue.", "Bầu trời màu xanh."),
        w("fly", "bay", "fly", "Birds can fly.", "Chim biết bay."),
        w("cry", "khóc", "cry", "Babies cry.", "Em bé khóc."),
        w("smile", "cười", "smile", "Mia has a big smile.", "Mia có nụ cười tươi."),
        w("bike", "xe đạp", "bike", "I can ride a bike.", "Mình biết đi xe đạp."),
        w("kite", "con diều", "kite", "Look at my kite!", "Nhìn diều của mình này!"),
      ],
      grammar: { title: "Three spellings, one sound", titleVi: "Ba cách viết, một âm", steps: [
        { step: "Step 1 · igh · giữa từ", title: "igh says long i", titleVi: "igh đọc là /ai/", formula: "n / l / h + igh + t",
          arrows: [["n + igh + t", "night", "gh không đọc."], ["l + igh + t", "light", "Ba chữ igh chỉ đọc một âm."]],
          en: "In igh, the g and h are silent.", vi: "Trong igh, chữ g và h không đọc.", image: img("light"), examples: [["night, light, high", "ban đêm, đèn, cao"]] },
        { step: "Step 2 · y · cuối từ", title: "y at the end", titleVi: "y ở cuối từ", formula: "sk / fl / cr + y",
          arrows: [["sk + y", "sky", "y ở cuối đọc /ai/."], ["fl + y", "fly", "y thay cho chữ i."]],
          en: "y at the end of a short word says long i.", vi: "y ở cuối từ ngắn đọc là /ai/.", image: img("sky"), examples: [["sky, fly, cry", "bầu trời, bay, khóc"]] },
        { step: "Step 3 · i…e · chữ e câm", title: "i, a letter, then e", titleVi: "i + phụ âm + e", formula: "i + consonant + e",
          arrows: [["k + i + t + e", "kite", "e cuối không đọc."], ["bik", "bike", "e làm chữ i đọc /ai/."]],
          en: "The e is silent, and i says its name.", vi: "Chữ e câm, chữ i đọc là /ai/.", image: img("kite"), examples: [["smile, bike, kite", "cười, xe đạp, con diều"]] },
      ], slides: [
        { step: 1, image: img("night"), build: [["[plain:n]", "n"], ["[key:igh]", "đọc /ai/"], ["[plain:t]", "t"]], vi: "night: ban đêm", say: "night." },
        { step: 1, image: img("light"), pair: ["l + igh + t", "light"], mark: "→", vi: "đèn", say: "light." },
        { step: 1, image: img("high"), ask: { q: "[plain:h] + [key:igh] → ?", a: "[plain:h|key:igh]" }, vi: "Ghép lại đọc là gì?", aVi: "high: cao" },
        { step: 2, image: img("sky"), build: [["[plain:sk]", "sk"], ["[key:y]", "đọc /ai/"]], vi: "sky: bầu trời", say: "sky." },
        { step: 2, image: img("fly"), pair: ["fl + y", "fly"], mark: "→", vi: "bay", say: "fly." },
        { step: 2, image: img("cry"), ask: { q: "[plain:cr] + [key:y] → ?", a: "[plain:cr|key:y]" }, vi: "Ghép lại đọc là gì?", aVi: "cry: khóc" },
        { step: 3, image: img("kite"), build: [["[plain:k]", "k"], ["[key:i]", "đọc /ai/"], ["[plain:t]", "t"], ["[be:e]", "e câm"]], vi: "kite: con diều", say: "kite." },
        { step: 3, image: img("bike"), pair: ["b + i + k + e", "bike"], mark: "→", vi: "xe đạp", say: "bike." },
        { step: 3, image: img("smile"), ask: { q: "[plain:sm] + [key:i] + [plain:l] + [be:e] → ?", a: "[plain:sm|key:i|plain:le]" }, vi: "Ghép lại đọc là gì?", aVi: "smile: cười" },
      ] },
      chant,
      oops: { wrong: "The kit is high in the ski.", right: "The kite is high in the sky.", tip: "kit has a short i. Add e to make kite.", tipVi: "kit đọc i ngắn. Thêm e thành kite." },
    },

    /* ---------- 5 · Reading: the poem ---------- */
    {
      id: "5", title: "My Grandma", titleVi: "Bà của em", sub: "A poem about a little girl who grew up", subVi: "Bài thơ về một cô bé đã lớn lên",
      stop: img("poem-1"), page: 100,
      words: [
        w("cheerful", "vui vẻ", "cheerful", "She had a cheerful face.", "Bà có gương mặt vui vẻ."),
        w("sad", "buồn", "sad", "Sometimes she was sad.", "Đôi khi bà buồn."),
        w("relaxed", "thư thái", "relaxed", "Grandma sits relaxed at night.", "Buổi tối bà ngồi thư thái."),
        w("worried", "lo lắng", "worried", "Sometimes she was worried.", "Đôi khi bà lo lắng."),
        w("mean", "xấu tính, keo kiệt", "mean", "She was never mean to friends.", "Bà không bao giờ xấu tính với bạn."),
        w("generous", "rộng rãi, hào phóng", "generous", "She’s generous and kind.", "Bà rộng rãi và tốt bụng."),
      ],
      grammar: { title: "Say how someone was", titleVi: "Nói ai đó cảm thấy thế nào", steps: [
        { step: "Step 1 · was + feeling · cảm xúc", title: "She was + a feeling", titleVi: "She was + tính từ", formula: "He / She + was + feeling",
          arrows: [["She is sad.", "She was sad.", "Chuyện đã qua → was."], ["They are happy.", "They were happy.", "Nhiều người → were."]],
          en: "Put the feeling after was.", vi: "Đặt từ chỉ cảm xúc sau was.", image: img("worried"), examples: [["She was worried.", "Bà ấy lo lắng."], ["He was cheerful.", "Ông ấy vui vẻ."]] },
        { step: "Step 2 · Opposites · Trái nghĩa", title: "wasn’t this, was that", titleVi: "Không thế này, mà thế kia", formula: "She + wasn’t + feeling, she + was + opposite",
          arrows: [["cheerful", "sad", "vui vẻ ↔ buồn."], ["relaxed", "worried", "thư thái ↔ lo lắng."], ["mean", "generous", "keo kiệt ↔ hào phóng."]],
          en: "Use two opposite words.", vi: "Dùng hai từ trái nghĩa.", images: [img("cheerful"), img("sad")], examples: [["She wasn’t mean, she was generous.", "Bà ấy không keo kiệt, bà ấy hào phóng."]] },
      ], slides: [
        { step: 1, image: img("worried"), build: [["[who:She]", "bà ấy"], ["[be:was]", "đã (thấy)"], ["[key:worried].", "lo lắng"]], vi: "Bà ấy lo lắng." },
        { step: 1, image: img("cheerful"), line: "[who:He] [be:was] [key:cheerful].", vi: "Ông ấy vui vẻ." },
        { step: 1, image: img("sad"), ask: { q: "[ask:How] [be:was] [who:she]?", a: "[who:She] [be:was] [key:sad]." }, vi: "Bà ấy thấy thế nào?", aVi: "Bà ấy buồn." },
        { step: 2, pair: ["relaxed", "worried"], mark: "↔", images: [img("relaxed"), img("worried")], vi: "thư thái ↔ lo lắng", say: "relaxed. worried." },
        { step: 2, image: img("generous"), build: [["[who:She]", "bà ấy"], ["[be:wasn’t]", "không"], ["[key:mean].", "keo kiệt"]], vi: "Bà ấy không keo kiệt." },
        { step: 2, image: img("cheerful"), ask: { q: "[who:He] [be:wasn’t] [key:sad]. [who:He] [be:was] …", a: "[who:He] [be:was] [key:cheerful]." }, vi: "Ông ấy không buồn. Ông ấy…", aVi: "Ông ấy vui vẻ." },
      ] },
      reading: poem,
      oops: { wrong: "She was generous to friends: she shared nothing.", right: "She was generous: she shared her things.", tip: "generous people give and share; mean people don’t.", tipVi: "Người generous biết chia sẻ; người mean thì không." },
    },

    /* ---------- 6 · Listen, speak & write ---------- */
    {
      id: "6", title: "Check the facts", titleVi: "Kiểm tra sự thật", sub: "and, but, or: put two ideas together", subVi: "and, but, or: nối hai ý",
      stop: img("listen-dad"), page: 101,
      words: [
        w("grandpa", "ông", "fam-grandpa", "My grandpa had a dog.", "Ông mình có một con chó."),
        w("grandma", "bà", "fam-grandma", "My grandma was quiet.", "Bà mình từng trầm lặng."),
        w("dad", "bố", "fam-dad", "My dad was noisy.", "Bố mình từng ồn ào."),
        w("mum", "mẹ", "fam-mum", "My mum had long hair.", "Mẹ mình từng có tóc dài."),
        w("brother", "anh, em trai", "fam-brother", "My brother is tall.", "Anh trai mình cao."),
        w("sister", "chị, em gái", "fam-sister", "My sister is clever.", "Em gái mình thông minh."),
      ],
      grammar: { title: "and, but, or", titleVi: "and, but, or", steps: [
        { step: "Step 1 · and · và", title: "and adds one more", titleVi: "and thêm một ý", formula: "He was + word + and + word",
          arrows: [["He was short. He was friendly.", "He was short and friendly.", "Hai ý giống hướng → and."]],
          en: "Use and to add.", vi: "Dùng and để thêm ý.", image: img("friendly"), examples: [["He was short and friendly.", "Ông ấy thấp và thân thiện."]] },
        { step: "Step 2 · but · nhưng", title: "but shows a change", titleVi: "but nối hai ý ngược", formula: "He had + thing + , but + he didn’t have + thing",
          arrows: [["He had a kite. He didn’t have a bike.", "He had a kite, but he didn’t have a bike.", "Một ý có, một ý không → but."]],
          en: "Use but when the second idea is different.", vi: "Dùng but khi ý sau trái với ý trước.", images: [img("kite"), img("bike")], examples: [["I was small, but I was noisy.", "Mình nhỏ, nhưng mình ồn."]] },
        { step: "Step 3 · or · hoặc", title: "or gives a choice", titleVi: "or đưa ra lựa chọn", formula: "Was he + word + or + word?",
          arrows: [["Was he shy? Was he noisy?", "Was he shy or noisy?", "Chọn một trong hai → or."], ["He wasn’t tall. He wasn’t shy.", "He wasn’t tall or shy.", "Sau wasn’t dùng or."]],
          en: "Use or to choose, or after not.", vi: "Dùng or để chọn, hoặc sau câu phủ định.", images: [img("shy"), img("noisy")], examples: [["Was he shy or noisy?", "Ông ấy nhút nhát hay ồn ào?"]] },
      ], slides: [
        { step: 1, image: img("friendly"), build: [["[who:He]", "ông ấy"], ["[be:was]", "đã"], ["[key:short]", "thấp"], ["[ask:and]", "và"], ["[key:friendly].", "thân thiện"]], vi: "Ông ấy thấp và thân thiện." },
        { step: 1, image: img("big-smile"), ask: { q: "[who:She] [be:was] [key:clever] … [key:pretty].", a: "[who:She] [be:was] [key:clever] [ask:and] [key:pretty]." }, vi: "Bà ấy thông minh và xinh.", aVi: "Bà ấy thông minh và xinh." },
        { step: 2, images: [img("kite"), img("bike")], build: [["[who:He] [be:had] [plain:a kite],", "ông ấy có diều"], ["[ask:but]", "nhưng"], ["[who:he] [be:didn’t have] [plain:a bike].", "không có xe đạp"]], vi: "Ông ấy có diều, nhưng không có xe đạp." },
        { step: 2, image: img("noisy"), ask: { q: "[who:I] [be:was] [key:small] … [who:I] [be:was] [key:noisy].", a: "[who:I] [be:was] [key:small], [ask:but] [who:I] [be:was] [key:noisy]." }, vi: "Mình nhỏ … mình ồn.", aVi: "Mình nhỏ, nhưng mình ồn." },
        { step: 3, images: [img("shy"), img("noisy")], build: [["[be:Was]", "có phải"], ["[who:he]", "ông ấy"], ["[key:shy]", "nhút nhát"], ["[ask:or]", "hay"], ["[key:noisy]?", "ồn ào"]], vi: "Ông ấy nhút nhát hay ồn ào?" },
        { step: 3, image: img("quiet"), ask: { q: "[who:She] [be:wasn’t] [key:tall] … [key:noisy].", a: "[who:She] [be:wasn’t] [key:tall] [ask:or] [key:noisy]." }, vi: "Bà ấy không cao cũng không ồn.", aVi: "Bà ấy không cao cũng không ồn." },
      ] },
      listen,
      writing,
      oops: { wrong: "He had a kite, and he didn’t have a bike.", right: "He had a kite, but he didn’t have a bike.", tip: "Yes then no: use but.", tipVi: "Ý trước “có”, ý sau “không”: dùng but." },
    },
  ];

  /* ================= the mystery: eight babies are ruled out, one is Mia ================= */
  const suspect = (file, word, vi, clue, clueVi) => ({ word, vi, image: img(file), clue, clueVi });
  const suspects = [
    suspect("suspect-bald", "the bald baby", "em bé không có tóc", "Mia wasn’t bald. She had hair.", "Mia không trọc. Bạn ấy có tóc."),
    suspect("suspect-red", "the red-haired baby", "em bé tóc đỏ", "Mia didn’t have red hair. Her hair was black.", "Mia không có tóc đỏ. Tóc bạn ấy màu đen."),
    suspect("suspect-crying", "the crying baby", "em bé đang khóc", "Mia wasn’t sad. She was cheerful.", "Mia không buồn. Bạn ấy vui vẻ."),
    suspect("suspect-blue", "the baby with a blue blanket", "em bé có chăn xanh", "Mia didn’t have a blue blanket.", "Mia không có chăn màu xanh."),
    suspect("suspect-teddy", "the baby with a teddy", "em bé ôm gấu bông", "Mia didn’t have a teddy bear. She had blocks.", "Mia không có gấu bông. Bạn ấy có đồ xếp hình."),
    suspect("suspect-sleeping", "the sleeping baby", "em bé đang ngủ", "Mia wasn’t sleepy. She was busy.", "Mia không buồn ngủ. Bạn ấy đang bận chơi."),
    suspect("suspect-straight", "the straight-haired baby", "em bé tóc thẳng", "Mia’s hair wasn’t straight. It was curly.", "Tóc Mia không thẳng. Tóc bạn ấy xoăn."),
    suspect("suspect-hat", "the baby with a hat", "em bé đội mũ", "Mia didn’t have a hat.", "Mia không đội mũ."),
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q1", lesson: "1", mode: "mc", prompt: "Grandpa is 75. He is …", answer: "old", options: ["old", "young", "little", "new"], image: "assets/img/old.webp", hint: "Ông đã 75 tuổi." },
    { id: "q2", lesson: "1", mode: "mc", prompt: "My cousin is two. He is …", answer: "young", options: ["young", "old", "tall", "handsome"], image: "assets/img/young.webp" },
    { id: "q3", lesson: "1", mode: "mc", prompt: "Leo can touch the top of the door. He is …", answer: "tall", options: ["tall", "short", "shy", "young"], image: "assets/img/tall.webp" },
    { id: "q4", lesson: "1", mode: "mc", prompt: "She hides behind her mum. She is …", answer: "shy", options: ["shy", "friendly", "tall", "old"], image: "assets/img/shy.webp" },
    { id: "q5", lesson: "1", mode: "mc", prompt: "He says hello to everyone. He is …", answer: "friendly", options: ["friendly", "shy", "old", "short"], image: "assets/img/friendly.webp" },
    { id: "q6", lesson: "1", mode: "mc", prompt: "Who is the tall boy in the photo?", passage: "Mia: Who’s that tall boy? Grandma: That’s your dad! He was tall and very shy.", answer: "Dad", options: ["Dad", "Leo", "Grandpa", "Mia"], hint: "Read what Grandma says." },
    { id: "q7", lesson: "1", mode: "mc", prompt: "Who’s that tall boy? … your dad!", answer: "That’s", options: ["That’s", "Who’s", "Those are", "There"] },
    { id: "q8", lesson: "1", mode: "mc", prompt: "What was Dad like when he was a boy?", passage: "Mia: Who’s that tall boy? Grandma: That’s your dad! He was tall and very shy.", answer: "tall and shy", options: ["tall and shy", "short and noisy", "old and friendly", "shy and short"], hint: "Read the last sentence." },
    { id: "q9", lesson: "1", mode: "tf", prompt: "True or False: Grandma was young in the photo.", passage: "Leo: Is that you, Grandma? You were pretty! Grandma: Thank you, Leo. I was young then!", answer: "True", hint: "Read what Grandma says." },
    { id: "q10", lesson: "1", mode: "tf", prompt: "True or False: Leo was a noisy baby.", passage: "Mia: And what about Leo? Grandma: Leo was a noisy baby! Leo: Oh no!", answer: "True" },
    { id: "q11", lesson: "1", mode: "blank", prompt: "The opposite of old is ___.", answer: "young", hint: "y…" },
    { id: "q12", lesson: "1", mode: "blank", prompt: "The opposite of tall is ___.", answer: "short", hint: "s…" },
    { id: "q13", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "He was tall and shy.", words: ["He", "was", "tall", "and", "shy."] },
    { id: "q14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Is that you, Grandma?", words: ["Is", "that", "you,", "Grandma?"] },
    /* lesson 2 */
    { id: "q15", lesson: "2", mode: "mc", prompt: "Mia ___ a clever baby.", answer: "was", options: ["was", "were", "are", "am"], image: "assets/img/baby.webp", hint: "Mia is one person." },
    { id: "q16", lesson: "2", mode: "mc", prompt: "The twins ___ small babies.", answer: "were", options: ["were", "was", "is", "am"], image: "assets/img/twins.webp", hint: "Two people." },
    { id: "q17", lesson: "2", mode: "mc", prompt: "I ___ a happy baby.", answer: "was", options: ["was", "were", "are", "be"] },
    { id: "q18", lesson: "2", mode: "mc", prompt: "We ___ very noisy when we were little.", answer: "were", options: ["were", "was", "is", "am"] },
    { id: "q19", lesson: "2", mode: "mc", prompt: "She ___ a box of blocks then.", answer: "had", options: ["had", "has", "have", "having"], image: "assets/img/blocks.webp", hint: "then = hồi đó" },
    { id: "q20", lesson: "2", mode: "mc", prompt: "He didn’t ___ a bike.", answer: "have", options: ["have", "had", "has", "having"] },
    { id: "q21", lesson: "2", mode: "mc", prompt: "Leo ___ a quiet baby. He was noisy!", answer: "wasn’t", options: ["wasn’t", "weren’t", "didn’t", "hadn’t"] },
    { id: "q22", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "They were sad.", options: ["They were sad.", "They was sad.", "They had sad.", "They are sad yesterday."], hint: "they → were" },
    { id: "q23", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "She didn’t have a blanket.", options: ["She didn’t have a blanket.", "She didn’t had a blanket.", "She doesn’t had a blanket.", "She not have a blanket."], hint: "didn’t + have" },
    { id: "q24", lesson: "2", mode: "mc", prompt: "You ___ a baby in this photo. Now you are ten!", answer: "were", options: ["were", "was", "are", "is"], hint: "Look at “you”." },
    { id: "q25", lesson: "2", mode: "blank", prompt: "They ___ sad. They were happy. (were not)", answer: "weren’t", accept: ["weren’t", "weren't", "were not"] },
    { id: "q26", lesson: "2", mode: "blank", prompt: "Leo ___ a teddy bear. (have, in the past)", answer: "had", image: "assets/img/teddy.webp" },
    { id: "q27", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She had a yellow blanket.", words: ["She", "had", "a", "yellow", "blanket."], image: "assets/img/blanket.webp" },
    { id: "q28", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I didn’t have curly hair.", words: ["I", "didn’t", "have", "curly", "hair."] },
    /* lesson 3 */
    { id: "q29", lesson: "3", mode: "mc", prompt: "What ___ he like? He was noisy.", answer: "was", options: ["was", "did", "were", "had"] },
    { id: "q30", lesson: "3", mode: "mc", prompt: "What was she like? …", answer: "She was quiet.", options: ["She was quiet.", "She had a kite.", "She likes cakes.", "Yes, she was."], image: "assets/img/quiet.webp" },
    { id: "q31", lesson: "3", mode: "mc", prompt: "Was he shy? No, he …", answer: "wasn’t", options: ["wasn’t", "weren’t", "didn’t", "hadn’t"] },
    { id: "q32", lesson: "3", mode: "mc", prompt: "Was she pretty? Yes, she …", answer: "was", options: ["was", "were", "had", "did"] },
    { id: "q33", lesson: "3", mode: "mc", prompt: "___ your grandpa noisy?", answer: "Was", options: ["Was", "Were", "Did", "Had"] },
    { id: "q34", lesson: "3", mode: "mc", prompt: "She ___ long hair then.", answer: "had", options: ["had", "was", "were", "has"], image: "assets/img/long-hair.webp" },
    { id: "q35", lesson: "3", mode: "mc", prompt: "What did he have? …", answer: "He had big eyes.", options: ["He had big eyes.", "He was big.", "Yes, he did.", "He was eight."], image: "assets/img/big-eyes.webp" },
    { id: "q36", lesson: "3", mode: "tf", prompt: "True or False: Grandpa was short.", passage: "When Grandpa was a little boy, he was short, he wasn’t tall. He had big eyes and curly hair, he had a big red ball.", answer: "True", hint: "Read the first line." },
    { id: "q37", lesson: "3", mode: "tf", prompt: "True or False: Grandpa was quiet.", passage: "Was he quiet? No, he wasn’t! Was he shy? Oh no! He was noisy, he was happy, a long, long time ago.", answer: "False", hint: "Read the first two sentences." },
    { id: "q38", lesson: "3", mode: "mc", prompt: "What color was Grandpa’s ball?", passage: "When Grandpa was a little boy, he was short, he wasn’t tall. He had big eyes and curly hair, he had a big red ball.", answer: "red", options: ["red", "blue", "yellow", "green"], hint: "Read the last words." },
    { id: "q39", lesson: "3", mode: "blank", prompt: "He ___ tall. He was short. (was not)", answer: "wasn’t", accept: ["wasn’t", "wasn't", "was not"] },
    { id: "q40", lesson: "3", mode: "blank", prompt: "The baby had little ___.", answer: "hands", image: "assets/img/little-hands.webp", hint: "h…" },
    { id: "q41", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What was she like?", words: ["What", "was", "she", "like?"] },
    { id: "q42", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "He had big eyes.", words: ["He", "had", "big", "eyes."] },
    /* lesson 4 */
    { id: "q43", lesson: "4", mode: "mc", prompt: "Which word has igh?", answer: "night", options: ["night", "sky", "kite", "bike"], image: "assets/img/night.webp" },
    { id: "q44", lesson: "4", mode: "mc", prompt: "Which word ends with y and says long i?", answer: "fly", options: ["fly", "smile", "light", "kite"], image: "assets/img/fly.webp" },
    { id: "q45", lesson: "4", mode: "mc", prompt: "Which word has i…e?", answer: "smile", options: ["smile", "sky", "high", "cry"], image: "assets/img/smile.webp" },
    { id: "q46", lesson: "4", mode: "mc", prompt: "Look at the picture. Which word is it?", answer: "kite", options: ["kite", "kit", "kate", "cat"], image: "assets/img/kite.webp" },
    { id: "q47", lesson: "4", mode: "mc", prompt: "Look at the picture. Which spelling is right?", answer: "light", options: ["light", "lite", "ligt", "lyt"], image: "assets/img/light.webp" },
    { id: "q48", lesson: "4", mode: "mc", prompt: "Look at the picture. Which spelling is right?", answer: "sky", options: ["sky", "skigh", "ski", "skie"], image: "assets/img/sky.webp" },
    { id: "q49", lesson: "4", mode: "mc", prompt: "Which word does NOT have the long i?", answer: "six", options: ["six", "cry", "bike", "high"] },
    { id: "q50", lesson: "4", mode: "mc", prompt: "Which letters are quiet in “night”?", answer: "gh", options: ["gh", "ni", "ht", "nt"], hint: "We don’t say them." },
    { id: "q51", lesson: "4", mode: "mc", prompt: "Which word has the same sound as “high”?", answer: "sky", options: ["sky", "big", "day", "he"] },
    { id: "q52", lesson: "4", mode: "mc", prompt: "Which letter is quiet in “bike”?", answer: "e", options: ["e", "b", "i", "k"], hint: "We don’t say it." },
    { id: "q53", lesson: "4", mode: "blank", prompt: "It’s dark. Please turn on the ___. (đèn)", answer: "light", accept: ["light"], hint: "It has igh." },
    { id: "q54", lesson: "4", mode: "blank", prompt: "I can ride a ___.", answer: "bike", image: "assets/img/bike.webp" },
    { id: "q55", lesson: "4", mode: "blank", prompt: "When babies are hungry or sad, they ___. (khóc)", answer: "cry", accept: ["cry"], hint: "It ends with y." },
    { id: "q56", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The kite is high in the sky.", words: ["The", "kite", "is", "high", "in", "the", "sky."], image: "assets/img/kite.webp" },
    /* lesson 5 */
    { id: "q57", lesson: "5", mode: "mc", prompt: "She is smiling and singing. She is …", answer: "cheerful", options: ["cheerful", "worried", "sad", "mean"], image: "assets/img/cheerful.webp" },
    { id: "q58", lesson: "5", mode: "mc", prompt: "He can’t find his mum. He is …", answer: "worried", options: ["worried", "relaxed", "generous", "cheerful"], image: "assets/img/worried.webp" },
    { id: "q59", lesson: "5", mode: "mc", prompt: "She shares all her sweets. She is …", answer: "generous", options: ["generous", "mean", "sad", "worried"], image: "assets/img/generous.webp" },
    { id: "q60", lesson: "5", mode: "mc", prompt: "He won’t share his toys. He is …", answer: "mean", options: ["mean", "generous", "cheerful", "relaxed"], image: "assets/img/mean.webp" },
    { id: "q61", lesson: "5", mode: "mc", prompt: "Grandpa is resting with a cup of tea. He is …", answer: "relaxed", options: ["relaxed", "worried", "sad", "mean"], image: "assets/img/relaxed.webp" },
    { id: "q62", lesson: "5", mode: "mc", prompt: "Where does Grandma keep the photo?", passage: "My grandma has a photo, she keeps it by her chair. She was a little girl then, with ribbons in her hair.", answer: "by her chair", options: ["by her chair", "by her bed", "in her bag", "on the wall"], hint: "Read the first line." },
    { id: "q63", lesson: "5", mode: "mc", prompt: "What did the little girl have?", passage: "She wasn’t tall, she wasn’t shy, she had a cheerful face. She had a kite, and she ran all round the market place.", answer: "a kite", options: ["a kite", "a dog", "a bike", "a ball"], hint: "She had …" },
    { id: "q64", lesson: "5", mode: "tf", prompt: "True or False: The little girl was shy.", passage: "She wasn’t tall, she wasn’t shy, she had a cheerful face. She had a kite, and she ran all round the market place.", answer: "False", hint: "Read the first line." },
    { id: "q65", lesson: "5", mode: "tf", prompt: "True or False: Sometimes the little girl was sad.", passage: "Sometimes she was worried, sometimes she was sad, but she was never mean to friends: she shared the things she had.", answer: "True", hint: "Read the first line." },
    { id: "q66", lesson: "5", mode: "mc", prompt: "What is Grandma like now?", passage: "Now Grandma sits relaxed at night, she’s generous and kind. And in her smile the little girl is easy still to find.", answer: "generous and kind", options: ["generous and kind", "worried and sad", "mean and shy", "noisy and short"], hint: "Find the word Now." },
    { id: "q67", lesson: "5", mode: "blank", prompt: "The opposite of happy is ___.", answer: "sad", image: "assets/img/sad.webp" },
    { id: "q68", lesson: "5", mode: "mc", prompt: "What did the little girl have in her hair?", passage: "My grandma has a photo, she keeps it by her chair. She was a little girl then, with ribbons in her hair.", answer: "ribbons", options: ["ribbons", "flowers", "a hat", "blocks"], hint: "Read the last words." },
    { id: "q69", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "She had a cheerful face.", words: ["She", "had", "a", "cheerful", "face."] },
    { id: "q70", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "She wasn’t mean to friends.", words: ["She", "wasn’t", "mean", "to", "friends."] },
    /* lesson 6 */
    { id: "q71", lesson: "6", mode: "mc", prompt: "He was short ___ friendly.", answer: "and", options: ["and", "but", "or"], hint: "Hai ý cùng hướng." },
    { id: "q72", lesson: "6", mode: "mc", prompt: "He had a kite, ___ he didn’t have a bike.", answer: "but", options: ["but", "and", "or"], image: "assets/img/kite.webp", hint: "Có … nhưng không …" },
    { id: "q73", lesson: "6", mode: "mc", prompt: "Was she quiet ___ noisy?", answer: "or", options: ["or", "and", "but"], hint: "Chọn một trong hai." },
    { id: "q74", lesson: "6", mode: "mc", prompt: "She wasn’t tall ___ shy.", answer: "or", options: ["or", "but", "so"] },
    { id: "q75", lesson: "6", mode: "mc", prompt: "I was small, ___ I was very clever!", answer: "but", options: ["but", "or", "so", "then"] },
    { id: "q76", lesson: "6", mode: "mc", prompt: "My dad’s dad is my …", answer: "grandpa", options: ["grandpa", "grandma", "brother", "sister"], image: "assets/img/fam-grandpa.webp" },
    { id: "q77", lesson: "6", mode: "mc", prompt: "My mum’s mum is my …", answer: "grandma", options: ["grandma", "grandpa", "sister", "mum"], image: "assets/img/fam-grandma.webp" },
    { id: "q78", lesson: "6", mode: "tf", prompt: "True or False: Mia’s dad was tall when he was eight.", passage: "This is a photo of my dad. He was eight. He was short and friendly.", answer: "False", hint: "He was short and …" },
    { id: "q79", lesson: "6", mode: "tf", prompt: "True or False: Leo’s dad had a kite.", passage: "He had a kite, but he didn’t have a bike.", answer: "True" },
    { id: "q80", lesson: "6", mode: "tf", prompt: "True or False: Mia’s dad was noisy.", passage: "He wasn’t shy. He was very noisy!", answer: "True", hint: "Read the last sentence." },
    { id: "q81", lesson: "6", mode: "blank", prompt: "My mum’s son is my ___.", answer: "brother", image: "assets/img/fam-brother.webp" },
    { id: "q82", lesson: "6", mode: "blank", prompt: "He had black hair ___ big eyes. (add one more)", answer: "and" },
    { id: "q83", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "He was short and friendly.", words: ["He", "was", "short", "and", "friendly."] },
    { id: "q84", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Was she shy or noisy?", words: ["Was", "she", "shy", "or", "noisy?"] },
    /* mixed */
    { id: "q85", lesson: "mix", mode: "mc", prompt: "When I was a baby, I ___ a teddy bear.", answer: "had", options: ["had", "was", "were", "has"], image: "assets/img/teddy.webp" },
    { id: "q86", lesson: "mix", mode: "mc", prompt: "Grandma and Grandpa ___ young then.", answer: "were", options: ["were", "was", "is", "had"] },
    { id: "q87", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Was he a clever baby?", words: ["Was", "he", "a", "clever", "baby?"] },
  ];

  window.PEA_UNIT = {
    meta: {
      id: "ff3-unit12-baby-bureau",
      title: "Baby Genius Bureau", titleWords: ["Baby Genius", "Bureau"],
      course: "Family and Friends 3, Unit 12",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/",
    },
    design: {
      concept: "a little detective bureau on watercolour cream paper: the child opens family case files and finds which baby was Mia",
      navigation: "a side rail of six case folders (a row grid on phones), with line-up, question desk and games folders",
      signature: "then-and-now photo pairs that turn over, and a nine-baby line-up where every right answer gives a was / had clue",
      fonts: ["Bellota", "Andika"],
      palette: ["#535a42", "#a94535", "#e9b949", "#2c6472", "#f6c6a8", "#fbf5e9"],
      motifs: ["photo album", "case folders", "clue notes", "watercolour paper"],
    },
    theme: { colors },
    hero: {
      image: img("hero"), alt: "Detective Momo looks at a wall of baby photos with a magnifying glass while Mia and Leo hold a family album",
      line: "Open the family files and find the clever baby.", lineVi: "Mở hồ sơ gia đình và tìm ra em bé thông minh.",
      start: "Open file 1", focus: "60% 50%",
    },
    guide: { name: "Detective Momo", image: img("momo"), face: img("momo-face"), alt: "Detective Momo, a small red panda with a magnifying glass", hello: "Let’s find the clever baby!" },
    lessons,
    final: {
      intro: "Nine baby photos. One is Mia. Answer to get a clue and rule out a baby.",
      introVi: "Chín tấm ảnh em bé. Một là Mia. Trả lời đúng để nhận manh mối và loại một bạn.",
      summary: [
        { lesson: "The photo album", lessonVi: "Quyển album ảnh", cue: "Who’s that tall boy?", cueVi: "Cậu bé cao kia là ai?", reply: "That’s my dad. He was shy.", replyVi: "Bố mình đấy. Bố từng nhút nhát.", key: "That’s … / He was …", keyVi: "giới thiệu người trong ảnh" },
        { lesson: "Baby Mia", lessonVi: "Bé Mia", cue: "Mia was a clever baby.", cueVi: "Mia từng là em bé thông minh.", reply: "She had a box of blocks.", replyVi: "Bạn ấy có hộp đồ chơi xếp hình.", key: "was / were / had", keyVi: "thì quá khứ" },
        { lesson: "Then and now", lessonVi: "Ngày ấy và bây giờ", cue: "What was he like?", cueVi: "Ông ấy thế nào?", reply: "He was noisy. He had curly hair.", replyVi: "Ông ồn ào. Ông có tóc xoăn.", key: "What was … like?", keyVi: "hỏi tính cách, ngoại hình" },
        { lesson: "Night light sounds", lessonVi: "Âm i dài", cue: "night, sky, smile", cueVi: "đêm, trời, cười", reply: "The kite is high in the sky.", replyVi: "Con diều bay cao trên trời.", key: "igh, y, i…e", keyVi: "ba cách viết âm /ai/" },
        { lesson: "My Grandma", lessonVi: "Bà của em", cue: "Was she mean?", cueVi: "Bà có xấu tính không?", reply: "No, she wasn’t. She was generous.", replyVi: "Không. Bà hào phóng.", key: "feelings", keyVi: "từ chỉ cảm xúc" },
        { lesson: "Check the facts", lessonVi: "Kiểm tra sự thật", cue: "Did he have a bike?", cueVi: "Ông ấy có xe đạp không?", reply: "He had a kite, but he didn’t have a bike.", replyVi: "Ông có diều, nhưng không có xe đạp.", key: "and, but, or", keyVi: "từ nối" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("lineup"),
      mia: img("story-4"),
      /* the order the nine photos hang in: 8 is Mia */
      order: [2, 6, 8, 0, 4, 7, 1, 5, 3],
    },
    collect: {
      lock: "suspects",
      items: suspects,
      board: "{n} of {total} babies ruled out", boardVi: "Đã loại {n}/{total} em bé",
      got: "Clue found! Not {word}.", gotVi: "Có manh mối! Không phải {vi}.",
      all: "You found Mia!", allVi: "Em tìm ra Mia rồi!",
      some: "Keep looking: more clues to find.", someVi: "Tìm tiếp nào: còn manh mối nữa.",
      again: "Open the case again", againVi: "Phá án lại",
      how: "Answer the question. A right answer gives you a clue.",
      finish: "Case closed. She was a clever baby!", cheerAll: "Super detective!", cheerSome: "Good detective work!",
    },
    questions: QUESTIONS,
  };
})();
