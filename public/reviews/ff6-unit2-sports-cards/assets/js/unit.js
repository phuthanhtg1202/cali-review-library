/* Kate’s Sports Cards, Family and Friends 6 Unit 2 “Sports adventures!” (Student Book pages 18–25).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/cards.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (type = the card's element badge) */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#2a1842", accent1: "#d7f75b", accent2: "#0e7c66", accent3: "#ff9b54", accent4: "#c2185b", paper: "#f6f1e7", ink: "#1f1630" };

  const story = {
    title: "Who will draw?", titleVi: "Ai sẽ vẽ?", right: ["Ed", "Kate"],
    panels: [
      { image: img("story-1"), alt: "Four friends look at the shelves in the library", lines: [
        ["Libby", "Where should we start?", "Chúng ta nên bắt đầu từ đâu?"],
        ["Ed", "Let’s try this section!", "Thử khu này đi!"]] },
      { image: img("story-2"), alt: "Tom looks at a long shelf of books", lines: [
        ["Tom", "We don’t have time to look at all these books!", "Chúng ta không có thời gian xem hết chỗ sách này!"],
        ["Libby", "If we look through them quickly, we’ll get some ideas.", "Nếu xem lướt nhanh, chúng ta sẽ có ý tưởng."]] },
      { image: img("story-3"), alt: "Tom holds up a big book about sports", lines: [
        ["Tom", "This book is about sports around the world. How about drawing sports that are popular in different countries?", "Cuốn sách này nói về thể thao khắp thế giới. Hay là vẽ các môn thể thao phổ biến ở nhiều nước nhé?"]] },
      { image: img("story-4"), alt: "The friends look at sports pictures in an open book", lines: [
        ["Ed", "Great idea! We could have baseball for the U.S.A.", "Ý hay đấy! Bóng chày cho nước Mỹ."],
        ["Kate", "Yes, and ice hockey for Canada. Or soccer for Brazil.", "Ừ, khúc côn cầu trên băng cho Canada. Hoặc bóng đá cho Brazil."],
        ["Libby", "So, who is free this evening to draw our ideas?", "Vậy tối nay ai rảnh để vẽ ý tưởng của chúng ta?"]] },
      { image: img("story-5"), alt: "Ed shrugs; Tom points to himself and Libby", lines: [
        ["Ed", "Well, if I had the time, I’d do it. But I have too much homework.", "Nếu có thời gian thì mình sẽ làm. Nhưng mình có quá nhiều bài tập."],
        ["Tom", "And Libby and I have an ice skating lesson.", "Còn mình với Libby có buổi học trượt băng."]] },
      { image: img("story-6"), alt: "Kate looks surprised; everyone looks at her", lines: [
        ["Libby", "What about you, Kate?", "Còn bạn thì sao, Kate?"],
        ["Kate", "Me? Well, I don’t dislike art, but … I’m terrible at it!", "Mình á? Mình không ghét vẽ, nhưng… mình vẽ dở lắm!"],
        ["Ed", "You’ll have to do it, Kate. There’s no one else!", "Bạn phải làm thôi, Kate. Không còn ai khác cả!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 18) ---------- */
    {
      id: "1", title: "In the library", titleVi: "Trong thư viện", sub: "Who is free to draw the sports?", subVi: "Ai rảnh để vẽ các môn thể thao?",
      stop: img("story-4"), page: 18,
      words: [
        w("Where should we start?", "Chúng ta nên bắt đầu từ đâu?", "story-1", "Libby asks, “Where should we start?”", "Libby hỏi: “Chúng ta nên bắt đầu từ đâu?”", { scene: true, type: "story" }),
        w("look through", "xem lướt qua", "story-2", "If we look through the books quickly, we’ll get some ideas.", "Nếu xem lướt nhanh mấy cuốn sách, chúng ta sẽ có ý tưởng.", { scene: true, type: "story" }),
        w("How about drawing …?", "Hay là vẽ … nhé?", "story-3", "How about drawing sports from different countries?", "Hay là vẽ các môn thể thao của nhiều nước nhé?", { scene: true, type: "story", say: "How about drawing sports?" }),
        w("Who is free?", "Ai rảnh?", "story-4", "Who is free this evening to draw our ideas?", "Tối nay ai rảnh để vẽ ý tưởng của chúng ta?", { scene: true, type: "story" }),
        w("too much homework", "quá nhiều bài tập về nhà", "story-5", "If I had the time, I’d do it. But I have too much homework.", "Nếu có thời gian thì mình sẽ làm. Nhưng mình có quá nhiều bài tập.", { scene: true, type: "story" }),
        w("terrible at", "rất dở, rất kém", "story-6", "I don’t dislike art, but I’m terrible at it!", "Mình không ghét vẽ, nhưng mình vẽ dở lắm!", { scene: true, type: "story" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Start · Bắt đầu", title: "Ask where to start", titleVi: "Hỏi nên bắt đầu từ đâu", formula: "Where + should + we + start? → Let’s + try + this section!",
          en: "Ask with should. Answer with Let’s.", vi: "Hỏi bằng should, trả lời bằng Let’s.", image: img("story-1"),
          examples: [["Where should we start?", "Chúng ta nên bắt đầu từ đâu?"], ["Let’s try this section!", "Thử khu này đi!"]] },
        { step: "Step 2 · Idea · Gợi ý", title: "Suggest an idea", titleVi: "Gợi ý một ý tưởng", formula: "How about + verb-ing + ?",
          en: "After How about, add -ing.", vi: "Sau How about, động từ thêm -ing.", image: img("story-3"),
          examples: [["How about drawing sports?", "Hay là vẽ các môn thể thao nhé?"]] },
        { step: "Step 3 · Who? · Ai?", title: "Ask who is free", titleVi: "Hỏi ai rảnh", formula: "Who + is + free + this evening? → Me?",
          en: "Use Who to ask about a person.", vi: "Dùng Who để hỏi về một người.", image: img("story-4"),
          examples: [["Who is free this evening?", "Tối nay ai rảnh?"], ["What about you, Kate?", "Còn bạn thì sao, Kate?"]] },
        { step: "Step 4 · Say no · Từ chối", title: "Say why you can’t", titleVi: "Nói lý do không làm được", formula: "I + have + too much homework. / I’m + terrible at + it.",
          en: "Give a kind reason.", vi: "Nêu lý do một cách lịch sự.", image: img("story-5"),
          examples: [["I have too much homework.", "Mình có quá nhiều bài tập."], ["I’m terrible at it!", "Mình dở môn đó lắm!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Where to start?", build: [["[ask:Where]", "ở đâu"], ["[be:should]", "nên"], ["[who:we]", "chúng ta"], ["[key:start]?", "bắt đầu"]], vi: "Chúng ta nên bắt đầu từ đâu?" },
        { step: 1, image: img("story-1"), top: "An answer", line: "[key:Let’s] [be:try] [plain:this section]!", vi: "Thử khu này đi!" },
        { step: 2, image: img("story-3"), top: "An idea", build: [["[ask:How about]", "hay là"], ["[key:drawing]", "vẽ"], ["[plain:sports]?", "các môn thể thao"]], vi: "Hay là vẽ các môn thể thao nhé?" },
        { step: 2, bad: "How about draw sports?", line: "[ask:How about] [key:drawing] [plain:sports]?", vi: "Sau How about, động từ thêm -ing." },
        { step: 3, image: img("story-4"), top: "Who?", build: [["[ask:Who]", "ai"], ["[be:is]", "thì"], ["[key:free]", "rảnh"], ["[plain:this evening]?", "tối nay"]], vi: "Tối nay ai rảnh?" },
        { step: 4, image: img("story-5"), top: "I can’t", line: "[who:I] [be:have] [key:too much homework].", vi: "Mình có quá nhiều bài tập." },
        { step: 4, image: img("story-6"), top: "Not good at it", build: [["[who:I|be:’m]", "mình"], ["[key:terrible at]", "rất dở"], ["[plain:it]!", "môn đó"]], vi: "Mình dở môn đó lắm!" },
        { step: 2, image: img("skiing"), ask: { q: "[plain:Make an idea:] [key:go skiing]", a: "[ask:How about] [key:going] [plain:skiing]?" }, vi: "Gợi ý: đi trượt tuyết.", aVi: "Hay là đi trượt tuyết nhé?" },
        { step: 3, image: img("story-6"), ask: { q: "[ask:Who] [be:is] [key:free] [plain:to draw]?", a: "[who:Kate] [be:is]!" }, vi: "Ai rảnh để vẽ?", aVi: "Kate rảnh!" },
      ] },
      story,
      oops: { wrong: "How about draw sports?", right: "How about drawing sports?", tip: "After How about, use -ing.", tipVi: "Sau How about, dùng động từ thêm -ing." },
    },

    /* ---------- Lesson 2 · Words (page 19) ---------- */
    {
      id: "2", title: "Sports cards", titleVi: "Thẻ các môn thể thao", sub: "Eight adventure sports, and dis- / in-", subVi: "Tám môn thể thao mạo hiểm, và tiền tố dis- / in-",
      stop: img("paragliding"), page: 19, cols: 4,
      words: [
        w("ice skating", "trượt băng", "ice-skating", "Tom and Libby have an ice skating lesson.", "Tom và Libby có buổi học trượt băng.", { type: "ice", zoom: [48, 74, 2.2] }),
        w("skiing", "trượt tuyết", "skiing", "Skiing is a sport you do on snow in the mountains.", "Trượt tuyết là môn thể thao trên tuyết ở vùng núi.", { type: "snow", zoom: [50, 52, 2] }),
        w("baseball", "bóng chày", "baseball", "In baseball, you hit a ball with a bat.", "Trong bóng chày, em đánh bóng bằng gậy.", { type: "ball", zoom: [55, 40, 2.2] }),
        w("ice hockey", "khúc côn cầu trên băng", "ice-hockey", "Ice hockey players use an L-shaped stick.", "Cầu thủ khúc côn cầu dùng gậy hình chữ L.", { type: "ice", zoom: [50, 74, 2.2] }),
        w("mountain biking", "đạp xe địa hình", "mountain-biking", "In mountain biking, you ride fast down hills.", "Đạp xe địa hình là phóng nhanh xuống đồi bằng xe đạp.", { type: "rock", zoom: [50, 55, 1.8] }),
        w("caving", "thám hiểm hang động", "caving", "In caving, you go down under the ground to explore.", "Thám hiểm hang động là đi xuống lòng đất để khám phá.", { type: "cave", zoom: [50, 40, 2] }),
        w("paragliding", "bay dù lượn", "paragliding", "In paragliding, you jump off a hill and fly high in the air.", "Bay dù lượn là nhảy từ đồi xuống và bay lên cao.", { type: "air", zoom: [50, 25, 2] }),
        w("rock climbing", "leo núi đá", "rock-climbing", "In rock climbing, you climb mountains using ropes.", "Leo núi đá là leo lên núi bằng dây thừng.", { type: "rock", zoom: [50, 45, 2] }),
      ],
      grammar: { title: "Sports words", titleVi: "Từ về thể thao", steps: [
        { step: "Step 1 · go · go + môn -ing", title: "go + sport-ing", titleVi: "go + môn có -ing", formula: "go + skiing / caving / paragliding",
          en: "Use go with most -ing sports.", vi: "Dùng go với hầu hết các môn có đuôi -ing.", image: img("skiing"),
          examples: [["We go skiing in the mountains.", "Chúng mình đi trượt tuyết trên núi."]] },
        { step: "Step 2 · play · play + môn bóng", title: "play + ball games", titleVi: "play + môn chơi bóng", formula: "play + baseball / ice hockey",
          en: "Use play with ball and team games.", vi: "Dùng play với môn chơi bóng, chơi theo đội.", image: img("baseball"),
          examples: [["I play baseball after school.", "Mình chơi bóng chày sau giờ học."]] },
        { step: "Step 3 · dis- · Nghĩa ngược", title: "dis- makes a negative", titleVi: "dis- tạo nghĩa phủ định", formula: "dis + like → dislike",
          en: "Add dis- to honest, like and obey.", vi: "Thêm dis- vào honest, like và obey.", image: img("dislike"),
          examples: [["I really dislike cold weather.", "Mình rất không thích trời lạnh."]] },
        { step: "Step 4 · in- · Nghĩa ngược", title: "in- makes a negative", titleVi: "in- tạo nghĩa phủ định", formula: "in + correct → incorrect",
          en: "Add in- to correct, experienced and sensitive.", vi: "Thêm in- vào correct, experienced và sensitive.", image: img("beginner"),
          examples: [["He’s an inexperienced climber.", "Anh ấy là người leo núi thiếu kinh nghiệm."]] },
      ], slides: [
        { step: 1, image: img("skiing"), top: "go + -ing", build: [["[who:We]", "chúng mình"], ["[be:go]", "đi"], ["[key:skiing]", "trượt tuyết"], ["[plain:in the mountains].", "trên núi"]], vi: "Chúng mình đi trượt tuyết trên núi." },
        { step: 1, bad: "We play skiing.", line: "[who:We] [be:go] [key:skiing].", vi: "skiing đi với go, không đi với play." },
        { step: 2, image: img("baseball"), top: "play + ball", build: [["[who:I]", "mình"], ["[be:play]", "chơi"], ["[key:baseball]", "bóng chày"], ["[plain:after school].", "sau giờ học"]], vi: "Mình chơi bóng chày sau giờ học." },
        { step: 2, images: [img("ice-hockey"), img("baseball")], top: "Team games", line: "[be:play] [key:ice hockey]", line2: "[be:play] [key:baseball]", vi: "Môn chơi theo đội dùng play." },
        { step: 3, pair: ["like", "dislike"], vi: "thích → không thích", say: "like. dislike." },
        { step: 3, image: img("dislike"), build: [["[who:I]", "mình"], ["[key:dislike]", "không thích"], ["[plain:cold weather].", "trời lạnh"]], vi: "Mình không thích trời lạnh." },
        { step: 3, top: "Three dis- words", line: "[key:dis|plain:honest] [key:dis|plain:like] [key:dis|plain:obey]", vi: "không trung thực · không thích · không vâng lời" },
        { step: 4, pair: ["correct", "incorrect"], vi: "đúng → sai", say: "correct. incorrect." },
        { step: 4, image: img("beginner"), build: [["[who:He|be:’s]", "anh ấy là"], ["[plain:an]", "một"], ["[key:inexperienced]", "thiếu kinh nghiệm"], ["[plain:climber].", "người leo núi"]], vi: "Anh ấy là người leo núi thiếu kinh nghiệm." },
        { step: 4, bad: "Jack is so dissensitive.", line: "[who:Jack] [be:is] [plain:so] [key:in|plain:sensitive].", vi: "sensitive đi với in-." },
        { step: 3, ask: { q: "[plain:honest] → ?", a: "[key:dis|plain:honest]" }, vi: "Trái nghĩa của honest là gì?", aVi: "không trung thực" },
        { step: 4, ask: { q: "[plain:correct] → ?", a: "[key:in|plain:correct]" }, vi: "Trái nghĩa của correct là gì?", aVi: "sai" },
        { step: 1, image: img("caving"), ask: { q: "[who:We] [be:go / play] [key:caving]?", a: "[who:We] [be:go] [key:caving]." }, vi: "go hay play?", aVi: "Chúng mình đi thám hiểm hang động." },
      ] },
      builder: {
        how: "Pick a sport card and an answer, then tap a block to hear it.", howVi: "Chọn một thẻ và một câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a sport", labelVi: "Chọn môn", options: [
            { label: "ice skating", image: img("ice-skating") }, { label: "skiing", image: img("skiing") },
            { label: "paragliding", image: img("paragliding") }, { label: "baseball", image: img("baseball") }] },
          { label: "Do you like it?", labelVi: "Em có thích không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["ice skating", "trượt băng"], ["skiing", "trượt tuyết"], ["paragliding", "bay dù lượn"], ["baseball", "bóng chày"]].flatMap(([s, v], i) => [
          { pick: [i, 0], q: `[be:Do] [who:you] [key:like] [plain:${s}]?`, a: `[plain:Yes,] [who:I] [be:do]. [who:I] [key:like] [plain:${s}].`, qVi: `Bạn có thích ${v} không?`, aVi: `Có. Mình thích ${v}.` },
          { pick: [i, 1], q: `[be:Do] [who:you] [key:like] [plain:${s}]?`, a: `[plain:No,] [who:I] [be:don’t]. [who:I] [key:dislike] [plain:${s}].`, qVi: `Bạn có thích ${v} không?`, aVi: `Không. Mình không thích ${v}.` },
        ]),
        legend: [["be", "do / don’t"], ["who", "you / I"], ["key", "like / dislike"], ["plain", "the sport"]],
      },
      oops: { wrong: "We play skiing in the mountains.", right: "We go skiing in the mountains.", tip: "go + -ing sport; play + ball game.", tipVi: "go + môn có -ing; play + môn chơi bóng." },
    },

    /* ---------- Lesson 3 · First conditional (page 20) ---------- */
    {
      id: "3", title: "If the weather is good", titleVi: "Nếu trời đẹp", sub: "First conditional: things that might happen", subVi: "Câu điều kiện loại 1: điều có thể xảy ra",
      stop: img("good-weather"), page: 20,
      words: [
        w("the weather is good", "thời tiết đẹp", "good-weather", "If the weather is good, we’ll go paragliding.", "Nếu trời đẹp, chúng ta sẽ đi bay dù lượn.", { type: "air" }),
        w("rain", "mưa", "rain", "If it rains, we’ll stay at home.", "Nếu trời mưa, chúng ta sẽ ở nhà.", { type: "air" }),
        w("scared", "sợ", "scared", "What will I do if I’m scared?", "Con sẽ làm gì nếu con sợ?", { type: "story" }),
        w("score", "ghi bàn", "score", "If they don’t score, they won’t win the game.", "Nếu họ không ghi bàn, họ sẽ không thắng.", { type: "ball" }),
        w("new sneakers", "giày thể thao mới", "sneakers", "If I go shopping, I’ll buy some new sneakers.", "Nếu đi mua sắm, mình sẽ mua đôi giày thể thao mới.", { type: "city" }),
        w("an instructor", "người hướng dẫn", "instructor", "If she can’t find a good instructor, she won’t go rock climbing.", "Nếu không tìm được người hướng dẫn giỏi, cô ấy sẽ không đi leo núi.", { type: "rock" }),
      ],
      grammar: { title: "First conditional", titleVi: "Câu điều kiện loại 1", steps: [
        { step: "Step 1 · If … will · Nếu … sẽ", title: "A real chance", titleVi: "Điều có thể xảy ra", formula: "If + present + , + will + verb",
          en: "It might happen in the future.", vi: "Điều này có thể xảy ra trong tương lai.", image: img("good-weather"),
          examples: [["If the weather is good, we’ll go paragliding.", "Nếu trời đẹp, chúng ta sẽ đi bay dù lượn."]] },
        { step: "Step 2 · won’t · sẽ không", title: "Say no with won’t", titleVi: "Phủ định với won’t", formula: "If + don’t + verb + , + won’t + verb",
          en: "won’t means will not.", vi: "won’t là cách viết ngắn của will not.", image: img("scared"),
          examples: [["If you don’t like it, I won’t take you again.", "Nếu con không thích, bố sẽ không đưa con đi nữa."]] },
        { step: "Step 3 · Swap · Đổi chỗ", title: "The if part can go second", titleVi: "Vế if có thể đứng sau", formula: "will + verb + if + present",
          en: "No comma when if is in the middle.", vi: "Khi if đứng giữa câu thì không có dấu phẩy.", image: img("rain"),
          examples: [["I won’t take you again if you don’t like it.", "Bố sẽ không đưa con đi nữa nếu con không thích."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Questions with Will", titleVi: "Câu hỏi với Will", formula: "Will + you + verb + if + present? → Yes, I will. / No, I won’t.",
          en: "Start with Will. Answer with will or won’t.", vi: "Bắt đầu bằng Will, trả lời bằng will hoặc won’t.", image: img("good-weather"),
          examples: [["Will you come for a walk if the weather is good?", "Bạn có đi dạo cùng không nếu trời đẹp?"], ["Yes, I will. / No, I won’t.", "Có, mình sẽ đi. / Không, mình sẽ không đi."]] },
      ], slides: [
        { step: 1, image: img("good-weather"), top: "If …", build: [["[ask:If]", "nếu"], ["[who:the weather]", "thời tiết"], ["[be:is]", "thì"], ["[key:good],", "đẹp"]], vi: "Nếu trời đẹp," },
        { step: 1, image: img("good-weather"), top: "… will", line: "[ask:If] [who:the weather] [be:is] [key:good],", build: [["[who:we|be:’ll]", "chúng ta sẽ"], ["[plain:go paragliding].", "đi bay dù lượn"]], vi: "Nếu trời đẹp, chúng ta sẽ đi bay dù lượn." },
        { step: 1, pair: ["we’ll", "we will"], vi: "’ll là cách viết ngắn của will", say: "we’ll. we will." },
        { step: 1, bad: "If the weather will be good, we’ll go.", line: "[ask:If] [who:the weather] [be:is] [key:good], [who:we|be:’ll] [plain:go].", vi: "Sau if dùng thì hiện tại, không dùng will." },
        { step: 2, pair: ["won’t", "will not"], vi: "won’t = will not", say: "won’t. will not." },
        { step: 2, image: img("scared"), build: [["[ask:If] [who:you] [be:don’t] [key:like it],", "nếu con không thích"], ["[who:I] [be:won’t]", "bố sẽ không"], ["[plain:take you again].", "đưa con đi nữa"]], vi: "Nếu con không thích, bố sẽ không đưa con đi nữa." },
        { step: 3, image: img("rain"), top: "Swap it", line: "[who:I|be:’ll] [plain:stay in] [ask:if] [who:it] [key:rains].", vi: "Vế if đứng sau thì không có dấu phẩy." },
        { step: 4, image: img("good-weather"), top: "Ask", build: [["[be:Will]", "có … không"], ["[who:you]", "bạn"], ["[key:come for a walk]", "đi dạo"], ["[ask:if] [plain:the weather is good]?", "nếu trời đẹp"]], vi: "Bạn có đi dạo cùng không nếu trời đẹp?" },
        { step: 4, top: "Answer", line: "[plain:Yes,] [who:I] [be:will].", line2: "[plain:No,] [who:I] [be:won’t].", vi: "Có, mình sẽ đi. / Không, mình sẽ không đi." },
        { step: 1, image: img("sneakers"), ask: { q: "[ask:If] [who:I] [key:go shopping], …", a: "[who:I|be:’ll] [plain:buy some new sneakers]." }, vi: "Nếu mình đi mua sắm, …", aVi: "mình sẽ mua đôi giày thể thao mới." },
        { step: 2, image: img("score"), ask: { q: "[ask:If] [who:they] [be:don’t] [key:score], …", a: "[who:they] [be:won’t] [plain:win the game]." }, vi: "Nếu họ không ghi bàn, …", aVi: "họ sẽ không thắng trận." },
        { step: 4, image: img("instructor"), ask: { q: "[be:Will] [who:she] [key:go climbing] [ask:if] [plain:she finds an instructor]?", a: "[plain:Yes,] [who:she] [be:will]." }, vi: "Cô ấy có đi leo núi không nếu tìm được người hướng dẫn?", aVi: "Có, cô ấy sẽ đi." },
      ] },
      builder: {
        how: "Pick a plan and an answer, then tap a block to hear it.", howVi: "Chọn một kế hoạch và câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a plan", labelVi: "Chọn kế hoạch", options: [
            { label: "go paragliding", image: img("good-weather") }, { label: "stay at home", image: img("rain") }, { label: "go rock climbing", image: img("instructor") }] },
          { label: "Will you?", labelVi: "Em có làm không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          ["go paragliding", "the weather is good", "đi bay dù lượn", "trời đẹp"],
          ["stay at home", "it rains", "ở nhà", "trời mưa"],
          ["go rock climbing", "you find an instructor", "đi leo núi", "tìm được người hướng dẫn"],
        ].flatMap(([act, cond, actVi, condVi], i) => [
          { pick: [i, 0], q: `[be:Will] [who:you] [key:${act}] [ask:if] [plain:${cond}]?`, a: "[plain:Yes,] [who:I] [be:will].", qVi: `Bạn có ${actVi} không nếu ${condVi}?`, aVi: `Có, mình sẽ ${actVi}.` },
          { pick: [i, 1], q: `[be:Will] [who:you] [key:${act}] [ask:if] [plain:${cond}]?`, a: "[plain:No,] [who:I] [be:won’t].", qVi: `Bạn có ${actVi} không nếu ${condVi}?`, aVi: `Không, mình sẽ không ${actVi}.` },
        ]),
        legend: [["be", "will / won’t"], ["who", "who"], ["key", "the plan"], ["ask", "if"], ["plain", "the condition"]],
      },
      oops: { wrong: "If it will rain, we’ll stay at home.", right: "If it rains, we’ll stay at home.", tip: "After if, use the present.", tipVi: "Sau if dùng thì hiện tại." },
    },

    /* ---------- Lesson 4 · Second conditional (page 21) ---------- */
    {
      id: "4", title: "If I had a camera", titleVi: "Nếu mình có máy ảnh", sub: "Second conditional: things we imagine", subVi: "Câu điều kiện loại 2: điều ta tưởng tượng",
      stop: img("camera"), page: 21,
      words: [
        w("longer legs", "chân dài hơn", "robot-hoop", "If you had longer legs, you’d jump higher.", "Nếu cậu có chân dài hơn, cậu sẽ nhảy cao hơn.", { type: "ball" }),
        w("jump higher", "nhảy cao hơn", "springs", "With springs on its feet, the robot jumps higher.", "Gắn lò xo vào chân, chú rô-bốt nhảy cao hơn.", { type: "air" }),
        w("take a picture", "chụp ảnh", "camera", "If I had a camera, I’d take a picture.", "Nếu có máy ảnh, mình sẽ chụp một tấm ảnh.", { type: "city" }),
        w("live in the mountains", "sống ở vùng núi", "mountain-home", "If I lived in the mountains, I’d go skiing every weekend.", "Nếu sống ở vùng núi, mình sẽ đi trượt tuyết mỗi cuối tuần.", { type: "snow" }),
        w("a time machine", "cỗ máy thời gian", "time-machine", "Would he go to the future if he had a time machine?", "Nếu có cỗ máy thời gian, bạn ấy có tới tương lai không?", { type: "star" }),
        w("run away", "bỏ chạy", "spider", "Would he run away if he saw a spider?", "Nếu thấy con nhện, bạn ấy có bỏ chạy không?", { type: "story" }),
      ],
      grammar: { title: "Second conditional", titleVi: "Câu điều kiện loại 2", steps: [
        { step: "Step 1 · If … would · Nếu … sẽ", title: "Imagine it", titleVi: "Tưởng tượng", formula: "If + past + , + would + verb",
          en: "It is not real, or not likely.", vi: "Điều không có thật hoặc khó xảy ra.", image: img("camera"),
          examples: [["If I had a camera, I’d take a picture.", "Nếu có máy ảnh, mình sẽ chụp một tấm ảnh."]] },
        { step: "Step 2 · ’d / wouldn’t", title: "Short forms", titleVi: "Dạng viết ngắn", formula: "’d = would / wouldn’t = would not",
          en: "Say it short when you speak.", vi: "Khi nói, dùng dạng viết ngắn.", image: img("robot-hoop"),
          examples: [["If I had longer legs, I wouldn’t play so badly.", "Nếu chân dài hơn, mình sẽ không chơi dở như vậy."]] },
        { step: "Step 3 · Swap · Đổi chỗ", title: "The if part can go second", titleVi: "Vế if có thể đứng sau", formula: "would + verb + if + past",
          en: "No comma when if is in the middle.", vi: "Khi if đứng giữa câu thì không có dấu phẩy.", image: img("spider"),
          examples: [["I’d never speak to you again if you took a picture.", "Mình sẽ không bao giờ nói chuyện với cậu nữa nếu cậu chụp ảnh."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Questions with Would", titleVi: "Câu hỏi với Would", formula: "Would + you + verb + if + past? → Yes, I would. / No, I wouldn’t.",
          en: "Start with Would.", vi: "Bắt đầu câu hỏi bằng Would.", image: img("baseball"),
          examples: [["Would you play baseball if you lived in the U.S.A.?", "Bạn có chơi bóng chày không nếu bạn sống ở Mỹ?"], ["Yes, I would. / No, I wouldn’t.", "Có. / Không."]] },
      ], slides: [
        { step: 1, image: img("camera"), top: "Imagine", build: [["[ask:If]", "nếu"], ["[who:I]", "mình"], ["[key:had]", "có (giả định)"], ["[plain:a camera],", "máy ảnh"]], vi: "Giả sử mình có máy ảnh," },
        { step: 1, image: img("camera"), top: "… would", line: "[ask:If] [who:I] [key:had] [plain:a camera],", build: [["[who:I|be:’d]", "mình sẽ"], ["[plain:take a picture].", "chụp ảnh"]], vi: "Nếu có máy ảnh, mình sẽ chụp một tấm ảnh." },
        { step: 1, bad: "If I have a camera, I’d take a picture.", line: "[ask:If] [who:I] [key:had] [plain:a camera], [who:I|be:’d] [plain:take a picture].", vi: "Vế if dùng quá khứ: had." },
        { step: 2, pair: ["I’d", "I would"], vi: "’d = would", say: "I’d. I would." },
        { step: 2, pair: ["wouldn’t", "would not"], vi: "wouldn’t = would not", say: "wouldn’t. would not." },
        { step: 2, image: img("robot-hoop"), build: [["[ask:If] [who:I] [key:had] [plain:longer legs],", "nếu mình có chân dài hơn"], ["[who:I] [be:wouldn’t]", "mình sẽ không"], ["[plain:play so badly].", "chơi dở như vậy"]], vi: "Nếu chân dài hơn, mình sẽ không chơi dở như vậy." },
        { step: 3, image: img("spider"), line: "[ask:If] [who:I] [key:saw] [plain:a spider], [who:I|be:’d] [plain:run away].", vi: "Vế if đứng trước: có dấu phẩy." },
        { step: 3, image: img("spider"), top: "Swap it", line: "[who:I|be:’d] [plain:run away] [ask:if] [who:I] [key:saw] [plain:a spider].", vi: "Vế if đứng sau: không có dấu phẩy." },
        { step: 4, image: img("baseball"), top: "Ask", build: [["[be:Would]", "có … không"], ["[who:you]", "bạn"], ["[key:play baseball]", "chơi bóng chày"], ["[ask:if] [plain:you lived in the U.S.A.]?", "nếu bạn sống ở Mỹ"]], vi: "Bạn có chơi bóng chày không nếu bạn sống ở Mỹ?" },
        { step: 4, top: "Answer", line: "[plain:Yes,] [who:I] [be:would].", line2: "[plain:No,] [who:I] [be:wouldn’t].", vi: "Có, mình sẽ chơi. / Không, mình sẽ không chơi." },
        { step: 1, image: img("mountain-home"), ask: { q: "[ask:If] [who:I] [key:lived] [plain:in the mountains], …", a: "[who:I|be:’d] [plain:go skiing every weekend]." }, vi: "Nếu mình sống ở vùng núi, …", aVi: "mình sẽ đi trượt tuyết mỗi cuối tuần." },
        { step: 4, image: img("time-machine"), ask: { q: "[be:Would] [who:he] [key:go to the future] [ask:if] [plain:he had a time machine]?", a: "[plain:Yes,] [who:he] [be:would]." }, vi: "Nếu có cỗ máy thời gian, bạn ấy có tới tương lai không?", aVi: "Có, bạn ấy sẽ đi." },
      ] },
      builder: {
        how: "Pick a dream and an answer, then tap a block to hear it.", howVi: "Chọn một điều tưởng tượng và câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a dream", labelVi: "Chọn điều tưởng tượng", options: [
            { label: "run away", image: img("spider") }, { label: "go to the future", image: img("time-machine") }, { label: "take a picture", image: img("camera") }] },
          { label: "Would you?", labelVi: "Em có làm không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          ["run away", "you saw a spider", "bỏ chạy", "thấy con nhện"],
          ["go to the future", "you had a time machine", "đi tới tương lai", "có cỗ máy thời gian"],
          ["take a picture", "you had a camera", "chụp ảnh", "có máy ảnh"],
        ].flatMap(([act, cond, actVi, condVi], i) => [
          { pick: [i, 0], q: `[be:Would] [who:you] [key:${act}] [ask:if] [plain:${cond}]?`, a: "[plain:Yes,] [who:I] [be:would].", qVi: `Bạn có ${actVi} không nếu ${condVi}?`, aVi: `Có, mình sẽ ${actVi}.` },
          { pick: [i, 1], q: `[be:Would] [who:you] [key:${act}] [ask:if] [plain:${cond}]?`, a: "[plain:No,] [who:I] [be:wouldn’t].", qVi: `Bạn có ${actVi} không nếu ${condVi}?`, aVi: `Không, mình sẽ không ${actVi}.` },
        ]),
        legend: [["be", "would / wouldn’t"], ["who", "who"], ["key", "the action"], ["ask", "if"], ["plain", "the dream"]],
      },
      oops: { wrong: "If I have a camera, I’d take a picture.", right: "If I had a camera, I’d take a picture.", tip: "Imagine → use the past after if.", tipVi: "Tưởng tượng → sau if dùng quá khứ." },
    },

    /* ---------- Lesson 5 · Reading: a sports profile (page 22) ---------- */
    {
      id: "5", title: "A free-diver’s life", titleVi: "Cuộc đời vận động viên lặn tự do", sub: "Read about William Trubridge", subVi: "Đọc về William Trubridge",
      stop: img("free-diving"), page: 22,
      words: [
        w("free-diving", "lặn tự do", "free-diving", "Free-divers dive with no breathing equipment.", "Người lặn tự do lặn mà không có thiết bị thở.", { type: "water" }),
        w("a boat", "con thuyền", "boat", "His family sold their house and bought a boat.", "Gia đình anh bán nhà và mua một con thuyền.", { type: "water" }),
        w("a world record", "kỷ lục thế giới", "world-record", "In 2007, William broke his first world record.", "Năm 2007, William phá kỷ lục thế giới đầu tiên.", { type: "star" }),
        w("a blue hole", "hố xanh dưới biển", "blue-hole", "In 2010, he swam down 100 meters at Dean’s Blue Hole.", "Năm 2010, anh lặn xuống 100 mét ở hố xanh Dean.", { type: "water" }),
        w("Hector’s dolphin", "cá heo Hector", "dolphin", "He tells the world about Hector’s dolphin.", "Anh kể cho thế giới về loài cá heo Hector.", { type: "water" }),
        w("plastic bottles", "chai nhựa", "plastic-bottles", "He wants people to look after our oceans better.", "Anh muốn mọi người bảo vệ đại dương tốt hơn.", { type: "water" }),
      ],
      reading: {
        title: "William Trubridge", titleVi: "Bài đọc: William Trubridge", source: "A sports profile, Student Book page 22 (shortened)",
        stats: [["Born", "the U.K.", "Sinh ra", "nước Anh"], ["Sport", "free-diving", "Môn", "lặn tự do"], ["Record", "100 meters (2010)", "Kỷ lục", "100 mét (2010)"], ["Lives", "the Bahamas", "Sống ở", "Bahamas"]],
        paras: [
          ["William Trubridge was born in the U.K. When he was eighteen months old, his family sold their house and bought a boat.", "William Trubridge sinh ra ở Anh. Khi anh mười tám tháng tuổi, gia đình anh bán nhà và mua một con thuyền.", "boat"],
          ["They went on a long trip and arrived in New Zealand when he was five. He spent a lot of time in the water, swimming and snorkeling.", "Họ đi một chuyến dài và đến New Zealand khi anh năm tuổi. Anh dành nhiều thời gian dưới nước, bơi và lặn với ống thở.", "snorkeling"],
          ["Free-divers dive as deep as they can with no breathing equipment. They train hard, but they love the freedom.", "Người lặn tự do lặn sâu hết mức mà không có thiết bị thở. Họ tập luyện vất vả nhưng yêu cảm giác tự do.", "free-diving"],
          ["In 2003, he trained in Italy. In 2007, he broke his first world record: 81 meters. In 2010, he swam down 100 meters at Dean’s Blue Hole in the Bahamas.", "Năm 2003, anh tập luyện ở Ý. Năm 2007, anh phá kỷ lục thế giới đầu tiên: 81 mét. Năm 2010, anh lặn xuống 100 mét ở hố xanh Dean, Bahamas.", "blue-hole"],
          ["Today, he trains and teaches free-diving in the Bahamas. He wants to protect Hector’s dolphin and keep plastic bottles out of the ocean.", "Ngày nay, anh tập luyện và dạy lặn tự do ở Bahamas. Anh muốn bảo vệ cá heo Hector và giữ cho đại dương không có chai nhựa.", "dolphin"],
        ].map(([en, vi, pic]) => ({ en, vi, image: img(pic) })),
      },
      grammar: { kind: "talk", title: "Telling a life story", titleVi: "Kể về cuộc đời một người", steps: [
        { step: "Step 1 · Born · Sinh ra", title: "Where he was born", titleVi: "Nơi anh sinh ra", formula: "He + was born + in + the U.K.",
          en: "Use was born for a birthplace.", vi: "Dùng was born để nói nơi sinh.", image: img("boat"),
          examples: [["William was born in the U.K.", "William sinh ra ở Anh."]] },
        { step: "Step 2 · When · Khi", title: "When he was five", titleVi: "Khi anh năm tuổi", formula: "When + he + was + five, + past verb",
          en: "Tell the story with past verbs.", vi: "Kể chuyện bằng động từ quá khứ.", image: img("boat"),
          examples: [["When he was five, they arrived in New Zealand.", "Khi anh năm tuổi, họ đến New Zealand."]] },
        { step: "Step 3 · In + year · Năm", title: "Dates in a story", titleVi: "Mốc thời gian", formula: "In + 2007, + he + broke + a record",
          en: "Put In + the year at the start.", vi: "Đặt In + năm ở đầu câu.", image: img("world-record"),
          examples: [["In 2010, he swam down 100 meters.", "Năm 2010, anh lặn xuống 100 mét."]] },
        { step: "Step 4 · Today · Ngày nay", title: "His life today", titleVi: "Cuộc sống hôm nay", formula: "Today, + he + teaches / wants",
          en: "Use the present for today.", vi: "Dùng thì hiện tại để nói về ngày nay.", image: img("dolphin"),
          examples: [["Today, he teaches free-diving in the Bahamas.", "Ngày nay, anh dạy lặn tự do ở Bahamas."]] },
      ], slides: [
        { step: 1, image: img("boat"), top: "Born", build: [["[who:William]", "William"], ["[be:was born]", "được sinh ra"], ["[key:in the U.K.]", "ở Anh"]], vi: "William sinh ra ở Anh." },
        { step: 2, image: img("boat"), top: "When …", build: [["[ask:When] [who:he] [be:was] [key:five],", "khi anh năm tuổi"], ["[who:they] [be:arrived]", "họ đến"], ["[plain:in New Zealand].", "New Zealand"]], vi: "Khi anh năm tuổi, họ đến New Zealand." },
        { step: 3, image: img("world-record"), top: "In 2007", build: [["[ask:In 2007,]", "năm 2007"], ["[who:he] [be:broke]", "anh đã phá"], ["[key:his first world record].", "kỷ lục thế giới đầu tiên"]], vi: "Năm 2007, anh phá kỷ lục thế giới đầu tiên." },
        { step: 3, image: img("blue-hole"), top: "Two records", line: "[ask:In 2007,] [key:81 meters]", line2: "[ask:In 2010,] [key:100 meters]", vi: "Năm 2007: 81 mét. Năm 2010: 100 mét." },
        { step: 4, image: img("dolphin"), top: "Today", build: [["[ask:Today,]", "ngày nay"], ["[who:he] [be:teaches]", "anh dạy"], ["[key:free-diving]", "lặn tự do"], ["[plain:in the Bahamas].", "ở Bahamas"]], vi: "Ngày nay, anh dạy lặn tự do ở Bahamas." },
        { step: 4, image: img("plastic-bottles"), top: "He wants …", line: "[who:He] [be:wants] [plain:people] [key:to look after] [plain:our oceans].", vi: "Anh muốn mọi người bảo vệ đại dương." },
        { step: 1, image: img("boat"), ask: { q: "[ask:Where] [be:was] [who:William] [key:born]?", a: "[who:He] [be:was born] [key:in the U.K.]" }, vi: "William sinh ra ở đâu?", aVi: "Anh sinh ra ở Anh." },
        { step: 3, image: img("blue-hole"), ask: { q: "[ask:How deep] [be:did] [who:he] [key:dive] [plain:in 2010]?", a: "[key:100 meters]." }, vi: "Năm 2010 anh lặn sâu bao nhiêu?", aVi: "100 mét." },
      ] },
      oops: { wrong: "William born in the U.K.", right: "William was born in the U.K.", tip: "Say was born.", tipVi: "Nói was born (được sinh ra)." },
    },

    /* ---------- Lesson 6 · Words in context, listening, speaking (page 23) ---------- */
    {
      id: "6", title: "Ocean words", titleVi: "Từ vựng về biển", sub: "Words from the profile, then ask and answer", subVi: "Từ trong bài đọc, rồi hỏi và trả lời",
      stop: img("snorkeling"), page: 23, cols: 4,
      words: [
        w("pearl", "ngọc trai", "pearl", "Long ago, people dived deep to look for pearls.", "Ngày xưa, người ta lặn sâu để tìm ngọc trai.", { type: "water" }),
        w("freedom", "sự tự do", "freedom", "Free-divers love the feeling of freedom.", "Người lặn tự do yêu cảm giác tự do.", { type: "air" }),
        w("diving", "lặn", "diving", "He was very good at diving deep down into the ocean.", "Anh rất giỏi lặn sâu xuống đại dương.", { type: "water" }),
        w("environment", "môi trường", "environment", "He is interested in looking after the environment.", "Anh quan tâm đến việc bảo vệ môi trường.", { type: "star" }),
        w("equipment", "thiết bị", "equipment", "Long ago, divers had no equipment to help them breathe.", "Ngày xưa, thợ lặn không có thiết bị nào giúp thở.", { type: "water" }),
        w("talented", "tài năng", "talented", "William was very talented at free-diving.", "William rất có tài lặn tự do.", { type: "star" }),
        w("snorkeling", "lặn với ống thở", "snorkeling", "As a boy, he spent a lot of time snorkeling.", "Hồi nhỏ, anh dành nhiều thời gian lặn với ống thở.", { type: "water" }),
        w("wildlife", "động vật hoang dã", "wildlife", "He works hard to protect wildlife.", "Anh nỗ lực bảo vệ động vật hoang dã.", { type: "star" }),
      ],
      profile: {
        name: "Jon Parks", sport: "free-diving", source: "Listening, Student Book page 23 (track 20)",
        facts: [["Country", "Australia", "Quốc gia", "Úc"], ["Training", "running every day", "Tập luyện", "chạy bộ mỗi ngày"], ["Training", "the gym four times a week", "Tập luyện", "phòng tập bốn lần một tuần"], ["Diet", "fruit and vegetables", "Ăn uống", "trái cây và rau"], ["Next competition", "the Caribbean", "Cuộc thi tới", "vùng biển Caribe"]],
        listen: "Listen to track 20 in class for his age, how long he swims, his deepest dive and when the competition is.",
        listenVi: "Nghe bài 20 trên lớp để biết tuổi, thời gian bơi, độ sâu kỷ lục và thời gian thi của anh.",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Try? · Thử không?", title: "Ask about a new sport", titleVi: "Hỏi về một môn mới", formula: "Would you like + to try + free-diving? → Yes, I would. / No, I wouldn’t.",
          en: "Ask what a friend wants to try.", vi: "Hỏi bạn có muốn thử môn gì không.", image: img("snorkeling"),
          examples: [["Would you like to try free-diving?", "Bạn có muốn thử lặn tự do không?"], ["Yes, I would.", "Có, mình muốn."]] },
        { step: "Step 2 · Why? · Vì sao?", title: "Give a reason", titleVi: "Nêu lý do", formula: "Because + I think + it would be + exciting",
          en: "Use would be + a feeling word.", vi: "Dùng would be + từ chỉ cảm giác.", image: img("freedom"),
          examples: [["Because I think it would be exciting.", "Vì mình nghĩ nó sẽ rất thú vị."]] },
        { step: "Step 3 · Favorite · Yêu thích", title: "Your favorite sport", titleVi: "Môn em thích nhất", formula: "My favorite sport + is + soccer",
          en: "Say the sport you like best.", vi: "Nói môn em thích nhất.", image: img("soccer"),
          examples: [["My favorite sport is swimming.", "Môn thể thao yêu thích của mình là bơi."]] },
        { step: "Step 4 · I’d love to · Rất muốn", title: "A sport to try", titleVi: "Môn em muốn thử", formula: "I’d love + to try + paragliding",
          en: "I’d love to means I really want to.", vi: "I’d love to nghĩa là mình rất muốn.", image: img("paragliding"),
          examples: [["I’d love to try paragliding.", "Mình rất muốn thử bay dù lượn."]] },
      ], slides: [
        { step: 1, image: img("snorkeling"), top: "Try it?", build: [["[be:Would]", "có … không"], ["[who:you]", "bạn"], ["[key:like to try]", "muốn thử"], ["[plain:free-diving]?", "lặn tự do"]], vi: "Bạn có muốn thử lặn tự do không?" },
        { step: 1, top: "Answer", line: "[plain:Yes,] [who:I] [be:would].", line2: "[plain:No,] [who:I] [be:wouldn’t].", vi: "Có, mình muốn. / Không, mình không muốn." },
        { step: 1, bad: "Would you like try diving?", line: "[be:Would] [who:you] [key:like to try] [plain:diving]?", vi: "like to try: nhớ có to." },
        { step: 2, image: img("freedom"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:I] [be:think]", "mình nghĩ"], ["[who:it] [be:would be]", "nó sẽ"], ["[key:exciting].", "thú vị"]], vi: "Vì mình nghĩ nó sẽ rất thú vị." },
        { step: 2, top: "Feeling words", line: "[key:exciting] [key:amazing]", line2: "[key:scary] [key:difficult]", vi: "thú vị · tuyệt vời · đáng sợ · khó" },
        { step: 3, image: img("soccer"), top: "My favorite", build: [["[who:My favorite sport]", "môn yêu thích của mình"], ["[be:is]", "là"], ["[key:soccer].", "bóng đá"]], vi: "Môn thể thao yêu thích của mình là bóng đá." },
        { step: 4, image: img("paragliding"), top: "I’d love to", build: [["[who:I|be:’d love]", "mình rất muốn"], ["[key:to try]", "thử"], ["[plain:paragliding].", "bay dù lượn"]], vi: "Mình rất muốn thử bay dù lượn." },
        { step: 4, pair: ["I’d love to", "I would love to"], vi: "I’d = I would", say: "I’d love to. I would love to." },
        { step: 2, image: img("blue-hole"), ask: { q: "[ask:Why?] [plain:(scary)]", a: "[ask:Because] [who:I] [be:think] [who:it] [be:would be] [key:scary]." }, vi: "Vì sao? (đáng sợ)", aVi: "Vì mình nghĩ nó sẽ đáng sợ." },
        { step: 4, image: img("skiing"), ask: { q: "[ask:What other sports] [be:would] [who:you] [key:like to try]?", a: "[who:I|be:’d love] [key:to try] [plain:skiing]." }, vi: "Bạn còn muốn thử môn nào khác?", aVi: "Mình rất muốn thử trượt tuyết." },
      ] },
      builder: {
        how: "Pick a sport and an answer, then tap a block to hear it.", howVi: "Chọn môn và câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a sport", labelVi: "Chọn môn", options: [
            { label: "free-diving", image: img("free-diving") }, { label: "snorkeling", image: img("snorkeling") }, { label: "paragliding", image: img("paragliding") }] },
          { label: "Would you like to?", labelVi: "Em có muốn không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["free-diving", "lặn tự do"], ["snorkeling", "lặn với ống thở"], ["paragliding", "bay dù lượn"]].flatMap(([s, v], i) => [
          { pick: [i, 0], q: `[be:Would] [who:you] [key:like to try] [plain:${s}]?`, a: "[plain:Yes,] [who:I] [be:would]. [who:It] [be:would be] [key:exciting]!", qVi: `Bạn có muốn thử ${v} không?`, aVi: "Có, mình muốn. Chắc sẽ thú vị lắm!" },
          { pick: [i, 1], q: `[be:Would] [who:you] [key:like to try] [plain:${s}]?`, a: "[plain:No,] [who:I] [be:wouldn’t]. [who:It] [be:would be] [key:scary]!", qVi: `Bạn có muốn thử ${v} không?`, aVi: "Không, mình không muốn. Chắc sẽ đáng sợ lắm!" },
        ]),
        legend: [["be", "would"], ["who", "who"], ["key", "like to try / feeling"], ["plain", "the sport"]],
      },
      oops: { wrong: "Would you like try free-diving?", right: "Would you like to try free-diving?", tip: "like + to + verb.", tipVi: "like + to + động từ." },
    },

    /* ---------- Lesson 7 · Writing: a concept map (page 24) ---------- */
    {
      id: "7", title: "Caving brochure", titleVi: "Tờ giới thiệu hang động", sub: "Plan with a concept map, then write", subVi: "Lên ý bằng sơ đồ tư duy, rồi viết",
      stop: img("concept-map"), page: 24, cols: 4,
      words: [
        w("a concept map", "sơ đồ tư duy", "concept-map", "You can use a concept map to plan your writing.", "Em có thể dùng sơ đồ tư duy để lên ý cho bài viết.", { type: "plan" }),
        w("explore caves", "khám phá hang động", "caving", "Caving involves exploring caves with a group of people.", "Thám hiểm hang động là cùng một nhóm người khám phá các hang động.", { type: "cave" }),
        w("underground rivers", "sông ngầm", "underground-river", "You can see underground rivers, too.", "Em còn có thể thấy sông ngầm nữa.", { type: "cave" }),
        w("a helmet with a light", "mũ bảo hộ có đèn", "helmet", "Light is very important, so you need a helmet with a light.", "Ánh sáng rất quan trọng nên em cần mũ bảo hộ có đèn.", { type: "cave" }),
        w("warm clothes and boots", "quần áo ấm và ủng", "boots", "It’s very cold in caves, so wear warm clothes and boots.", "Trong hang rất lạnh nên hãy mặc quần áo ấm và đi ủng.", { type: "cave" }),
        w("a first aid kit", "bộ sơ cứu", "first-aid-kit", "You should also take a first aid kit.", "Em cũng nên mang theo bộ sơ cứu.", { type: "plan" }),
        w("join a club", "tham gia câu lạc bộ", "club", "After that, you should join a club.", "Sau đó, em nên tham gia một câu lạc bộ.", { type: "plan" }),
        w("go with a group", "đi theo nhóm", "group", "Never go caving alone. Always go with a group.", "Đừng bao giờ đi hang một mình. Luôn đi theo nhóm.", { type: "cave" }),
      ],
      map: {
        topic: "CAVING", topicVi: "THÁM HIỂM HANG ĐỘNG",
        branches: [
          { title: "What is caving?", vi: "Hang động là gì?", notes: ["an exciting adventure sport", "practiced all over the world", "exploring caves", "a way to see underground rivers"],
            write: "Caving is an exciting adventure sport. It involves exploring caves with a group of people.", writeVi: "Thám hiểm hang động là một môn mạo hiểm thú vị: cùng một nhóm người khám phá các hang động." },
          { title: "How to start", vi: "Bắt đầu thế nào", notes: ["look on the Internet", "join a club"],
            write: "The best way to start is to look on the Internet. After that, you should join a club.", writeVi: "Cách bắt đầu tốt nhất là tìm hiểu trên mạng. Sau đó, em nên tham gia một câu lạc bộ." },
          { title: "Safety", vi: "An toàn", notes: ["go with a group", "take the right equipment"],
            write: "Never go caving alone. Always go with a group and take the right equipment.", writeVi: "Đừng bao giờ đi hang một mình. Luôn đi theo nhóm và mang đúng thiết bị." },
          { title: "Equipment", vi: "Thiết bị", notes: ["a helmet with a light", "warm clothes and boots", "a first aid kit"],
            write: "You need a helmet with a light. Wear warm clothes and boots, and take a first aid kit.", writeVi: "Em cần mũ có đèn. Hãy mặc quần áo ấm, đi ủng và mang bộ sơ cứu." },
        ],
      },
      grammar: { kind: "talk", title: "Plan and write", titleVi: "Lên ý và viết", steps: [
        { step: "Step 1 · Topic · Chủ đề", title: "The topic in the middle", titleVi: "Chủ đề ở giữa", formula: "topic → CAVING",
          en: "Write the topic in the middle of the page.", vi: "Viết chủ đề ở giữa trang.", image: img("concept-map"),
          examples: [["The topic is caving.", "Chủ đề là thám hiểm hang động."]] },
        { step: "Step 2 · Ideas · Ý chính", title: "Ideas around it", titleVi: "Các ý xung quanh", formula: "What is caving? + How to start + Safety + Equipment",
          en: "Draw lines and write your ideas at the end.", vi: "Kẻ đường nối và viết các ý ở cuối đường.", image: img("concept-map"),
          examples: [["Safety, equipment, how to start.", "An toàn, thiết bị, cách bắt đầu."]] },
        { step: "Step 3 · Details · Chi tiết", title: "Details for each idea", titleVi: "Chi tiết cho từng ý", formula: "Equipment → a helmet with a light",
          en: "Add facts to each idea.", vi: "Thêm thông tin cho từng ý.", image: img("helmet"),
          examples: [["Equipment: a helmet with a light, warm clothes and boots.", "Thiết bị: mũ có đèn, quần áo ấm và ủng."]] },
        { step: "Step 4 · Write · Viết", title: "Notes into sentences", titleVi: "Biến ghi chú thành câu", formula: "You need + a helmet with a light. / Never + go caving alone.",
          en: "Turn each note into a sentence.", vi: "Biến mỗi ghi chú thành một câu.", image: img("group"),
          examples: [["Never go caving alone. Always go with a group.", "Đừng bao giờ đi hang một mình. Luôn đi theo nhóm."]] },
      ], slides: [
        { step: 1, image: img("concept-map"), top: "The topic", line: "[key:CAVING]", vi: "Chủ đề viết ở giữa trang." },
        { step: 2, top: "Four ideas", line: "[ask:What is caving?] [ask:How to start]", line2: "[ask:Safety] [ask:Equipment]", vi: "Bốn ý xung quanh chủ đề." },
        { step: 3, image: img("helmet"), top: "Equipment", build: [["[ask:Equipment] →", "thiết bị"], ["[key:a helmet with a light],", "mũ có đèn"], ["[key:warm clothes and boots]", "quần áo ấm và ủng"]], vi: "Thiết bị: mũ có đèn, quần áo ấm và ủng." },
        { step: 4, image: img("caving"), top: "What is it?", build: [["[who:Caving]", "thám hiểm hang động"], ["[be:involves]", "là"], ["[key:exploring caves]", "khám phá hang động"], ["[plain:with a group of people].", "cùng một nhóm người"]], vi: "Thám hiểm hang động là cùng một nhóm người khám phá hang động." },
        { step: 4, bad: "Caving involves explore caves.", line: "[who:Caving] [be:involves] [key:exploring] [plain:caves].", vi: "involves + động từ -ing" },
        { step: 4, image: img("helmet"), top: "You need …", build: [["[who:You] [be:need]", "em cần"], ["[key:a helmet with a light].", "mũ bảo hộ có đèn"]], vi: "Em cần mũ bảo hộ có đèn." },
        { step: 4, image: img("group"), top: "Safety", line: "[be:Never] [key:go caving alone].", line2: "[be:Always] [key:go with a group].", vi: "Đừng đi một mình. Luôn đi theo nhóm." },
        { step: 3, image: img("club"), ask: { q: "[ask:How to start] → ?", a: "[key:Look on the Internet.] [key:Join a club.]" }, vi: "Bắt đầu thế nào?", aVi: "Tìm hiểu trên mạng. Tham gia câu lạc bộ." },
        { step: 4, image: img("first-aid-kit"), ask: { q: "[who:You] [be:should] [plain:also] [key:take] [plain:a …]", a: "[who:You] [be:should] [plain:also] [key:take] [plain:a first aid kit]." }, vi: "Em cũng nên mang theo …", aVi: "Em cũng nên mang theo bộ sơ cứu." },
      ] },
      oops: { wrong: "Caving involves explore caves.", right: "Caving involves exploring caves.", tip: "involves + -ing.", tipVi: "involves + động từ thêm -ing." },
    },

    /* ---------- Lesson 8 · Review and the song (page 25) ---------- */
    {
      id: "8", title: "Crazy about sports", titleVi: "Mê thể thao", sub: "Will or would? Sing and review", subVi: "Will hay would? Hát và ôn tập",
      stop: img("race"), page: 25, cols: 4,
      words: [
        w("soccer", "bóng đá", "soccer", "I often play soccer or go for a run.", "Mình thường đá bóng hoặc chạy bộ.", { type: "ball" }),
        w("go for a run", "đi chạy bộ", "run", "I often play soccer or go for a run.", "Mình thường đá bóng hoặc chạy bộ.", { type: "city" }),
        w("skiing", "trượt tuyết", "skiing", "If I went skiing, I’d have lots of fun.", "Nếu đi trượt tuyết, mình sẽ rất vui.", { type: "snow" }),
        w("ice skate", "trượt băng", "ice-skating", "If I lived near a rink, I’d love to ice skate.", "Nếu sống gần sân băng, mình sẽ rất thích trượt băng.", { type: "ice" }),
        w("baseball", "bóng chày", "baseball", "I like to play baseball. It’s so fun to play.", "Mình thích chơi bóng chày. Chơi vui lắm.", { type: "ball" }),
        w("diving", "lặn", "diving", "If I lived by the ocean, I’d go diving all day.", "Nếu sống cạnh biển, mình sẽ đi lặn cả ngày.", { type: "water" }),
        w("jump high", "nhảy cao", "jump", "Run fast or jump high, I just love to try!", "Chạy nhanh hay nhảy cao, mình đều thích thử!", { type: "air" }),
        w("win or lose", "thắng hay thua", "race", "Win or lose races, I just love to try!", "Thắng hay thua, mình đều thích thử sức!", { type: "star" }),
      ],
      song: {
        title: "Crazy about sports", titleVi: "Mê thể thao", source: "Song, Student Book page 25 (track 21)",
        lines: [
          ["I often play ___ or go for a run.", "soccer", "soccer"],
          ["And if I went ___, I’d have lots of fun.", "skiing", "skiing"],
          ["If I lived near a rink, I’d love to ___.", "ice skate", "ice-skating"],
          ["I like to play ___. It’s so fun to play.", "baseball", "baseball"],
          ["If I lived by the ocean, I’d go ___ all day.", "diving", "diving"],
          ["Run fast or ___ high, I just love to try!", "jump", "jump"],
        ].map(([line, answer, pic]) => ({ line, answer, image: img(pic) })),
      },
      grammar: { title: "Will or would?", titleVi: "Will hay would?", steps: [
        { step: "Step 1 · Real · Có thật", title: "A real plan: will", titleVi: "Kế hoạch thật: will", formula: "If + present + , + will + verb",
          en: "It can happen.", vi: "Điều có thể xảy ra.", image: img("rain"),
          examples: [["If it rains this afternoon, we’ll stay at home.", "Nếu chiều nay trời mưa, chúng ta sẽ ở nhà."]] },
        { step: "Step 2 · Dream · Tưởng tượng", title: "A dream: would", titleVi: "Điều tưởng tượng: would", formula: "If + past + , + would + verb",
          en: "It is not real now.", vi: "Điều không có thật ở hiện tại.", image: img("ice-skating"),
          examples: [["If I lived near a rink, I’d love to ice skate.", "Nếu sống gần sân băng, mình sẽ rất thích trượt băng."]] },
        { step: "Step 3 · Fix it · Sửa lỗi", title: "No to after ’d", titleVi: "Sau ’d không có to", formula: "I’d + verb",
          en: "After would, use the verb with no to.", vi: "Sau would dùng động từ nguyên mẫu, không có to.", image: img("spider"),
          examples: [["I’d run away if I saw a snake.", "Nếu thấy rắn, mình sẽ bỏ chạy."]] },
        { step: "Step 4 · Ask · Hỏi", title: "What would you do?", titleVi: "Bạn sẽ làm gì?", formula: "What + would + you + do + if + you + met + …?",
          en: "Use the past after if.", vi: "Sau if dùng thì quá khứ.", image: img("camera"),
          examples: [["What would you do if you met your favorite actor?", "Bạn sẽ làm gì nếu gặp diễn viên yêu thích?"]] },
      ], slides: [
        { step: 1, image: img("rain"), top: "Real", line: "[ask:If] [who:it] [key:rains], [who:we|be:’ll] [plain:stay at home].", vi: "Có thể xảy ra → will." },
        { step: 1, bad: "If it rained, we’ll stay at home.", line: "[ask:If] [who:it] [key:rains], [who:we|be:’ll] [plain:stay at home].", vi: "Điều có thật: hiện tại + will." },
        { step: 2, image: img("ice-skating"), top: "A dream", build: [["[ask:If] [who:I] [key:lived]", "nếu mình sống"], ["[plain:near a rink],", "gần sân băng"], ["[who:I|be:’d love]", "mình sẽ rất thích"], ["[plain:to ice skate].", "trượt băng"]], vi: "Nếu sống gần sân băng, mình sẽ rất thích trượt băng." },
        { step: 2, image: img("skiing"), top: "Real", line: "[ask:If] [who:it] [key:snows], [who:I|be:’ll] [plain:ski].", vi: "Tuyết có thể rơi → will." },
        { step: 2, image: img("mountain-home"), top: "A dream", line: "[ask:If] [who:I] [key:lived] [plain:here], [who:I|be:’d] [plain:ski].", vi: "Mình không sống ở đây → would." },
        { step: 3, bad: "I’d to run away if I saw a snake.", line: "[who:I|be:’d] [key:run away] [ask:if] [who:I] [plain:saw a snake].", vi: "Sau ’d không có to." },
        { step: 4, bad: "What would you do if you meet your favorite actor?", line: "[ask:What] [be:would] [who:you] [key:do] [ask:if] [who:you] [plain:met your favorite actor]?", vi: "Sau if dùng met (quá khứ)." },
        { step: 4, image: img("camera"), ask: { q: "[ask:What] [be:would] [who:you] [key:do] [ask:if] [who:you] [plain:met your favorite actor]?", a: "[who:I|be:’d] [key:take a picture]!" }, vi: "Bạn sẽ làm gì nếu gặp diễn viên yêu thích?", aVi: "Mình sẽ chụp một tấm ảnh!" },
        { step: 2, image: img("diving"), ask: { q: "[ask:If] [who:I] [key:lived] [plain:by the ocean], [who:I|be:’d] [plain:go …]", a: "[who:I|be:’d] [plain:go] [key:diving] [plain:all day]." }, vi: "Nếu sống cạnh biển, mình sẽ …", aVi: "mình sẽ đi lặn cả ngày." },
      ] },
      oops: { wrong: "I’d to run away if I saw a snake.", right: "I’d run away if I saw a snake.", tip: "No to after ’d.", tipVi: "Sau ’d không có to." },
    },
  ];

  /* questions: 8 to 10 per lesson plus a mixed set. Compact rows: [id, lesson, mode, prompt, answer, options|accept|words, extras] */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "Where are the friends?", ["in the library", "at the ice rink", "in the park"], { image: img("story-1"), hint: "Look at the shelves." });
  mc("l1-02", "1", "Who says, “Let’s try this section!”?", ["Ed", "Kate", "Tom"], { hint: "It answers Libby’s question." });
  mc("l1-03", "1", "What is Tom’s book about?", ["sports around the world", "art", "homework"], { image: img("story-3"), hint: "Look at the cover." });
  mc("l1-04", "1", "Which sport is for Canada?", ["ice hockey", "baseball", "soccer"], { passage: "Kate: Yes, and ice hockey for Canada. Or soccer for Brazil.", hint: "Read Kate’s line." });
  tf("l1-05", "1", "Ed has time to draw this evening.", false, { hint: "He has too much homework." });
  tf("l1-06", "1", "Libby and Tom have an ice skating lesson.", true, { hint: "Read Tom’s line." });
  tf("l1-07", "1", "Kate thinks she is good at art.", false, { image: img("story-6"), hint: "She says she is terrible at it." });
  blank("l1-08", "1", "How about ___ sports? (draw)", "drawing", [], { hint: "After How about, add -ing.", speak: "How about drawing sports?" });
  scramble("l1-09", "1", "Who is free this evening?", { hint: "Start with Who." });

  mc("l2-01", "2", "What sport is this?", ["skiing", "ice skating", "caving"], { image: img("skiing"), hint: "Look at the snow." });
  mc("l2-02", "2", "A sport where you jump off a hill and fly high in the air.", ["paragliding", "rock climbing", "mountain biking"], { hint: "Think of a big wing." });
  mc("l2-03", "2", "A sport where you go down under the ground to explore.", ["caving", "skiing", "baseball"], { hint: "Think of a cave." });
  mc("l2-04", "2", "A team sport played with helmets and an L-shaped stick.", ["ice hockey", "baseball", "ice skating"], { hint: "It is on ice." });
  tf("l2-05", "2", "This sport is baseball.", true, { image: img("baseball"), hint: "Look at the bat." });
  tf("l2-06", "2", "This sport is mountain biking.", false, { image: img("rock-climbing"), hint: "Look at the rope." });
  mc("l2-07", "2", "Liz never tells the truth. She is a very ___ person.", ["dishonest", "inhonest", "unhonest"], { hint: "honest takes dis-." });
  mc("l2-08", "2", "This answer is ___. It isn’t thirty-two; it’s forty-two.", ["incorrect", "discorrect", "uncorrect"], { hint: "correct takes in-." });
  blank("l2-09", "2", "Children should never ___ their parents. (obey)", "disobey", [], { hint: "obey takes dis-." });
  blank("l2-10", "2", "My brother is a very ___ climber. He’s only climbed one mountain. (experienced)", "inexperienced", [], { hint: "experienced takes in-." });

  mc("l3-01", "3", "If the weather ___ good, we’ll go paragliding.", ["is", "will be", "was"], { image: img("good-weather"), hint: "After if, use the present." });
  mc("l3-02", "3", "If they don’t score, they ___ win the game.", ["won’t", "don’t", "wouldn’t"], { image: img("score"), hint: "A real chance: will or won’t." });
  mc("l3-03", "3", "Will we go swimming in the ocean ___ we go to the beach tomorrow?", ["if", "so", "but"], { hint: "Which word gives the condition?" });
  mc("l3-04", "3", "Will you come for a walk if the weather is good? — Yes, I ___.", ["will", "would", "do"], { hint: "Answer with the word in the question." });
  tf("l3-05", "3", "“If I go shopping, I’ll buy some new sneakers.” is the first conditional.", true, { image: img("sneakers"), hint: "if + present, will + verb." });
  tf("l3-06", "3", "“If it will rain, we’ll stay at home.” is correct.", false, { hint: "After if, use the present: If it rains." });
  blank("l3-07", "3", "If I ___ my homework, I’ll visit my friends. (finish)", "finish", [], { hint: "After if I, use the present." });
  blank("l3-08", "3", "You won’t win the race if you ___ run fast. (not)", "don’t", ["do not"], { hint: "Present negative: don’t." });
  scramble("l3-09", "3", "We’ll go to the park if it doesn’t rain.", { hint: "Start with We’ll." });

  mc("l4-01", "4", "If I ___ a camera, I’d take a picture.", ["had", "have", "will have"], { image: img("camera"), hint: "Imagine: use the past." });
  mc("l4-02", "4", "If I lived in the mountains, I ___ skiing every weekend.", ["would go", "will go", "go"], { image: img("mountain-home"), hint: "lived → would." });
  mc("l4-03", "4", "What does ’d mean in “I’d take a picture”?", ["would", "will", "did"], { hint: "Second conditional." });
  mc("l4-04", "4", "Would you play baseball if you lived in the U.S.A.? — No, I ___.", ["wouldn’t", "won’t", "don’t"], { hint: "Answer with would." });
  tf("l4-05", "4", "The second conditional is for things that are unreal or unlikely.", true, { hint: "Think of If I had a camera …" });
  tf("l4-06", "4", "“If I find a spider in my house, I’d put it outside.” is correct.", false, { image: img("spider"), hint: "Use the past: If I found …" });
  blank("l4-07", "4", "If I ___ a snake, I’d run away. (see)", "saw", [], { hint: "The past of see." });
  blank("l4-08", "4", "If Ben ___ a lot of money, he would buy a house for his parents. (have)", "had", [], { hint: "The past of have." });
  scramble("l4-09", "4", "I’d jump higher if I had longer legs.", { image: img("robot-hoop"), hint: "Start with I’d." });

  const profile = "William Trubridge was born in the U.K. He grew up on a boat and arrived in New Zealand when he was five. He trained in Italy, broke a world record in 2007 and dived 100 meters in 2010. Today he teaches free-diving in the Bahamas.";
  mc("l5-01", "5", "What is the best title for the article?", ["The life of a free-diver", "Working with animals", "The dangers of the ocean"], { image: img("free-diving"), hint: "What is it mostly about?" });
  mc("l5-02", "5", "Where was William born?", ["in the U.K.", "in New Zealand", "in Italy"], { passage: profile, hint: "Look at the first sentence." });
  mc("l5-03", "5", "How old was William when they arrived in New Zealand?", ["five", "eight", "eighteen"], { image: img("boat"), hint: "Find New Zealand in the text." });
  mc("l5-04", "5", "How deep did William dive in 2010?", ["100 meters", "81 meters", "18 meters"], { image: img("blue-hole"), hint: "81 meters was in 2007." });
  tf("l5-05", "5", "William lived in the U.K. and New Zealand.", true, { passage: profile, hint: "Born in the U.K., then New Zealand." });
  tf("l5-06", "5", "He disliked the water when he was young.", false, { hint: "He spent a lot of time swimming and snorkeling." });
  tf("l5-07", "5", "Free-divers dive without breathing equipment.", true, { image: img("free-diving"), hint: "No breathing equipment." });
  tf("l5-08", "5", "William first trained as a free-diver in the Bahamas.", false, { hint: "He trained in Italy." });
  tf("l5-09", "5", "He is interested in helping animals.", true, { image: img("dolphin"), hint: "Think of Hector’s dolphin." });

  mc("l6-01", "6", "What is it?", ["a pearl", "a helmet", "a dolphin"], { image: img("pearl"), hint: "It is inside a shell." });
  mc("l6-02", "6", "the feeling that you can do whatever you want to do", ["freedom", "wildlife", "equipment"], { hint: "free → …" });
  mc("l6-03", "6", "the natural world", ["environment", "freedom", "talented"], { hint: "Rivers, oceans, forests …" });
  mc("l6-04", "6", "very good at doing something", ["talented", "inexperienced", "dishonest"], { hint: "William at free-diving." });
  mc("l6-05", "6", "animals and birds", ["wildlife", "environment", "pearl"], { image: img("wildlife"), hint: "wild + life" });
  tf("l6-06", "6", "This is diving equipment.", true, { image: img("equipment"), hint: "Tank, mask and fins." });
  tf("l6-07", "6", "This person is skiing.", false, { image: img("snorkeling"), hint: "Look at the mask and the water." });
  mc("l6-08", "6", "Would you like to try free-diving? — Yes, I ___.", ["would", "will", "do"], { hint: "Answer with would." });
  blank("l6-09", "6", "Because I think it would ___ exciting. (be)", "be", [], { hint: "would + be" });
  scramble("l6-10", "6", "I’d love to try snorkeling.", { image: img("snorkeling"), hint: "Start with I’d." });

  mc("l7-01", "7", "What is Megan’s concept map about?", ["caving", "skiing", "diving"], { image: img("concept-map"), hint: "Look at the middle." });
  mc("l7-02", "7", "Where do you write the topic?", ["in the middle of the page", "at the end of a line", "on the back"], { hint: "Step 1 of a concept map." });
  mc("l7-03", "7", "Which note goes under “Equipment”?", ["a helmet with a light", "join a club", "go with a group"], { image: img("helmet"), hint: "Something you take or wear." });
  mc("l7-04", "7", "What kind of sport is caving?", ["an exciting adventure sport", "a team sport with a ball", "a sport on snow"], { hint: "Read “What is caving?”" });
  tf("l7-05", "7", "You should go caving alone.", false, { image: img("group"), hint: "Safety: go with a group." });
  tf("l7-06", "7", "It’s very cold in caves.", true, { image: img("boots"), hint: "That’s why you need warm clothes." });
  blank("l7-07", "7", "Caving involves ___ caves. (explore)", "exploring", [], { hint: "involves + -ing" });
  blank("l7-08", "7", "After that, you should join a ___.", "club", [], { image: img("club"), hint: "How to start." });
  scramble("l7-09", "7", "Never go caving alone.", { hint: "Start with Never." });

  mc("l8-01", "8", "A sport where you climb mountains using ropes. What is the word?", ["rock climbing", "caving", "skiing"], { image: img("rock-climbing"), hint: "ropes + rock" });
  mc("l8-02", "8", "Make the word negative: honest", ["dishonest", "inhonest", "unhonest"], { hint: "dis- or in-?" });
  mc("l8-03", "8", "Correct the sentence: If it ___ this afternoon, we’ll stay at home.", ["rains", "rained", "will rain"], { image: img("rain"), hint: "A real chance: present after if." });
  mc("l8-04", "8", "Correct the sentence: I’d ___ away if I saw a snake.", ["run", "to run", "ran"], { hint: "No to after ’d." });
  mc("l8-05", "8", "What would you do if you ___ your favorite actor?", ["met", "meet", "will meet"], { hint: "Past after if." });
  mc("l8-06", "8", "What job does William Trubridge do in the Bahamas?", ["He teaches free-diving.", "He teaches skiing.", "He sells boats."], { image: img("free-diving"), hint: "Lesson 5." });
  blank("l8-07", "8", "You can use a concept map to ___ information. (organize)", "organize", ["organise"], { hint: "Lesson 7." });
  blank("l8-08", "8", "If I lived near a rink, I’d love to ice ___.", "skate", [], { image: img("ice-skating"), hint: "ice + …" });
  tf("l8-09", "8", "“If I lived by the ocean, I’d go diving all day.” is about a dream.", true, { image: img("diving"), hint: "lived + would = imagine." });
  blank("l8-10", "8", "I often play ___ or go for a run.", "soccer", ["football"], { image: img("soccer"), hint: "The song." });

  mc("mx-01", "mix", "Which sport is on ice?", ["ice hockey", "caving", "paragliding"], { image: img("ice-hockey"), hint: "Look at the name." });
  mc("mx-02", "mix", "If it snows tomorrow, we ___ go skiing.", ["will", "would", "did"], { image: img("skiing"), hint: "A real chance." });
  mc("mx-03", "mix", "If I had wings, I ___ fly.", ["would", "will", "do"], { image: img("freedom"), hint: "Imagine." });
  tf("mx-04", "mix", "Kate draws the sports because there’s no one else.", true, { image: img("story-6"), hint: "The story, panel 6." });
  mc("mx-05", "mix", "Which prefix makes “obey” negative?", ["dis-", "in-", "un-"], { hint: "dis- or in-?" });
  scramble("mx-06", "mix", "Would you like to try paragliding?", { image: img("paragliding"), hint: "Start with Would." });

  const collectIds = [["2", 0], ["2", 1], ["2", 2], ["2", 3], ["2", 4], ["2", 5], ["2", 6], ["2", 7], ["5", 0], ["6", 6], ["5", 4], ["7", 3]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff6-unit2-sports-cards", title: "Kate’s Sports Cards", titleWords: ["Kate’s", "Sports", "Cards"], course: "Family and Friends 6 · Unit 2", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "Kate’s sports trading cards: nobody else is free, so Kate draws every sport as a collectible card and the child opens one card pack per lesson",
      navigation: "a rail of foil card packs, one per lesson, then the binder, the challenge deck and the games",
      signature: "trading cards that flip to a model sentence and turn holographic once heard; rule cards for grammar; a binder whose empty sleeves fill as the child answers",
      fonts: ["Bungee", "Nunito", "Playpen Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["foil card packs", "holographic shine", "card sleeves", "element badges"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Kate at a library table drawing sports trading cards, with finished cards of skiing, paragliding and diving around her",
      line: "Open eight card packs and help Kate draw every sport.", lineVi: "Mở tám gói thẻ và giúp Kate vẽ đủ các môn thể thao.", start: "Open pack 1", focus: "50% 45%" },
    guide: { name: "Kate", image: img("kate"), alt: "Kate holding a sketchbook and a marker",
      hello: "Hi, I’m Kate! Nobody else was free, so I’m drawing the sports cards. Will you help me?", helloVi: "Chào, mình là Kate! Không ai rảnh cả nên mình vẽ thẻ thể thao. Bạn giúp mình nhé?" },
    lessons,
    final: {
      intro: "Kate’s binder has twelve empty sleeves. Answer a question to slide each card in.",
      introVi: "Bìa sưu tập của Kate còn mười hai ô trống. Trả lời đúng để cài từng thẻ vào.",
      summary: [
        { lesson: "In the library", lessonVi: "Trong thư viện", cue: "Who is free this evening?", cueVi: "Tối nay ai rảnh?", reply: "How about drawing sports?", replyVi: "Hay là vẽ các môn thể thao nhé?", key: "How about + -ing", keyVi: "How about + động từ -ing" },
        { lesson: "Sports cards", lessonVi: "Thẻ thể thao", cue: "What sport is it?", cueVi: "Đây là môn gì?", reply: "We go skiing. We play baseball.", replyVi: "Chúng mình đi trượt tuyết. Chúng mình chơi bóng chày.", key: "go + -ing · play + ball · dis- / in-", keyVi: "go + môn -ing · play + môn bóng · dis- / in-" },
        { lesson: "If the weather is good", lessonVi: "Nếu trời đẹp", cue: "Will you go paragliding?", cueVi: "Bạn có đi bay dù lượn không?", reply: "If the weather is good, we’ll go paragliding.", replyVi: "Nếu trời đẹp, chúng ta sẽ đi bay dù lượn.", key: "If + present, will + verb", keyVi: "If + hiện tại, will + động từ" },
        { lesson: "If I had a camera", lessonVi: "Nếu mình có máy ảnh", cue: "What would you do?", cueVi: "Bạn sẽ làm gì?", reply: "If I had a camera, I’d take a picture.", replyVi: "Nếu có máy ảnh, mình sẽ chụp ảnh.", key: "If + past, would + verb", keyVi: "If + quá khứ, would + động từ" },
        { lesson: "A free-diver’s life", lessonVi: "Cuộc đời người lặn tự do", cue: "Where was William born?", cueVi: "William sinh ra ở đâu?", reply: "He was born in the U.K.", replyVi: "Anh sinh ra ở Anh.", key: "was born · In + year", keyVi: "was born · In + năm" },
        { lesson: "Ocean words", lessonVi: "Từ vựng về biển", cue: "Would you like to try free-diving?", cueVi: "Bạn có muốn thử lặn tự do không?", reply: "Yes, I would. I think it would be exciting.", replyVi: "Có. Mình nghĩ nó sẽ thú vị.", key: "Would you like to try …?", keyVi: "Would you like to try …? (muốn thử)" },
        { lesson: "Caving brochure", lessonVi: "Tờ giới thiệu hang động", cue: "What do you need?", cueVi: "Em cần gì?", reply: "You need a helmet with a light.", replyVi: "Em cần mũ bảo hộ có đèn.", key: "topic → ideas → details → sentences", keyVi: "chủ đề → ý → chi tiết → câu" },
        { lesson: "Crazy about sports", lessonVi: "Mê thể thao", cue: "Real or a dream?", cueVi: "Thật hay tưởng tượng?", reply: "If it snows, I’ll ski. If I lived by the ocean, I’d go diving.", replyVi: "Nếu tuyết rơi, mình sẽ trượt tuyết. Nếu sống cạnh biển, mình sẽ đi lặn.", key: "will = real · would = dream", keyVi: "will = có thật · would = tưởng tượng" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "sleeve",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, type: x.type }; }),
      board: "{n} of {total} cards in the binder", boardVi: "Đã cài {n}/{total} thẻ vào bìa",
      got: "Card in! {word} is in the binder.", gotVi: "Đã cài thẻ {vi} vào bìa!",
      all: "The binder is full! Kate’s set is complete.", allVi: "Bìa đã đầy! Bộ thẻ của Kate đã hoàn chỉnh.",
      some: "Keep going: more sleeves to fill.", someVi: "Tiếp tục nào: còn ô trống.",
      again: "Start the binder again", againVi: "Làm lại từ đầu",
      how: "Answer the question. A right answer slides the next card into its sleeve.",
      finish: "Kate’s set is complete!", cheerAll: "Amazing collector!", cheerSome: "Nice cards!",
    },
    questions: Q,
  };
})();
