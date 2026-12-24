/* Picnic Trail, Family and Friends 3 Unit 2 “My weekend” (Student Book pages 16–21, Teacher’s Book pages 40–45).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js, assets/js/trail.js and assets/js/present.js.
   Word lists, sentence patterns, answers and character names follow the Teacher's Book. The story, song, chant,
   pen-pal webpage, listening talk and email model are NEW texts written for this review (the Student Book's own
   wording is not used); change them here if the class should read the book's text.
   Every picture and icon under assets/img/ is a blank placeholder: ART-PROMPTS.md has a prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#5c1f1e", accent1: "#f2b84b", accent2: "#566b2f", accent3: "#cf7a45", accent4: "#3d5480", paper: "#fbf5e8", ink: "#2a201c" };

  /* ---------- words ---------- */
  const HOBBY = [
    w("read comics", "đọc truyện tranh", "read-comics", "I like reading comics.", "Mình thích đọc truyện tranh."),
    w("skateboard", "trượt ván", "skateboard", "He likes skateboarding.", "Bạn ấy thích trượt ván."),
    w("do gymnastics", "tập thể dục dụng cụ", "gymnastics", "She likes doing gymnastics.", "Bạn ấy thích tập thể dục dụng cụ."),
    w("play chess", "chơi cờ vua", "chess", "Do you like playing chess?", "Bạn có thích chơi cờ vua không?"),
    w("fish", "câu cá", "fish", "Max likes fishing.", "Max thích câu cá."),
    w("play basketball", "chơi bóng rổ", "basketball", "I don’t like playing basketball.", "Mình không thích chơi bóng rổ."),
    w("take photos", "chụp ảnh", "take-photos", "Amy likes taking photos.", "Amy thích chụp ảnh."),
    w("play volleyball", "chơi bóng chuyền", "volleyball", "They like playing volleyball.", "Họ thích chơi bóng chuyền."),
  ];
  const ING = [
    w("reading comics", "việc đọc truyện tranh", "read-comics", "I like reading comics.", "Mình thích đọc truyện tranh."),
    w("fishing", "việc câu cá", "fish", "I don’t like fishing.", "Mình không thích câu cá."),
    w("playing chess", "việc chơi cờ vua", "chess", "Do you like playing chess?", "Bạn có thích chơi cờ vua không?"),
    w("skateboarding", "việc trượt ván", "skateboard", "He doesn’t like skateboarding.", "Bạn ấy không thích trượt ván."),
    w("taking photos", "việc chụp ảnh", "take-photos", "She likes taking photos.", "Bạn ấy thích chụp ảnh."),
    w("doing gymnastics", "việc tập thể dục dụng cụ", "gymnastics", "He likes doing gymnastics.", "Bạn ấy thích tập thể dục dụng cụ."),
  ];
  const SONGW = [
    w("play tennis", "chơi quần vợt", "tennis", "I like playing tennis.", "Mình thích chơi quần vợt."),
    w("draw pictures", "vẽ tranh", "draw", "She likes drawing pictures.", "Bạn ấy thích vẽ tranh."),
    w("the weekend", "cuối tuần", "weekend", "I’m happy it’s the weekend!", "Mình vui vì đến cuối tuần rồi!"),
    w("happy", "vui", "happy", "We are happy.", "Chúng mình rất vui."),
    w("have fun", "vui chơi", "have-fun", "We like having fun together.", "Chúng mình thích vui chơi cùng nhau."),
    w("lots to do", "nhiều việc để làm", "lots-to-do", "There’s lots to do.", "Có nhiều việc để làm lắm."),
  ];
  const PHON = [
    w("face", "khuôn mặt", "face", "Smile, what a face!", "Cười nào, khuôn mặt dễ thương quá!", { sound: "a_e" }),
    w("space", "không gian, chỗ trống", "space", "Find a cube in a space.", "Tìm khối vuông trong chỗ trống.", { sound: "a_e" }),
    w("kite", "con diều", "kite", "Fly a kite!", "Thả diều nào!", { sound: "i_e" }),
    w("bike", "xe đạp", "bike", "We ride a bike.", "Chúng mình đạp xe.", { sound: "i_e" }),
    w("rope", "dây thừng", "rope", "Jump a rope!", "Nhảy dây nào!", { sound: "o_e" }),
    w("stone", "hòn đá", "stone", "I see a little stone.", "Mình thấy một hòn đá nhỏ.", { sound: "o_e" }),
    w("June", "tháng Sáu", "june", "June is sunny.", "Tháng Sáu trời nắng.", { sound: "u_e" }),
    w("cube", "khối lập phương", "cube", "It’s a red cube.", "Đó là một khối vuông màu đỏ.", { sound: "u_e" }),
  ];
  const READW = [
    w("play the guitar", "chơi đàn ghi-ta", "guitar", "Kelly likes playing the guitar.", "Kelly thích chơi ghi-ta."),
    w("shop", "đi mua sắm", "shop", "Kelly likes shopping.", "Kelly thích đi mua sắm."),
    w("cook", "nấu ăn", "cook", "Nuria likes cooking.", "Nuria thích nấu ăn."),
    w("paint", "vẽ bằng cọ", "paint", "Nuria likes painting.", "Nuria thích vẽ màu."),
    w("play the piano", "chơi đàn piano", "piano", "Carlos likes playing the piano.", "Carlos thích chơi piano."),
    w("visit family", "thăm gia đình", "visit-family", "Carlos likes visiting family.", "Carlos thích thăm gia đình."),
  ];
  const LISTENW = [
    w("play soccer", "chơi bóng đá", "soccer", "Ivan likes playing soccer.", "Ivan thích đá bóng."),
    w("cook", "nấu ăn", "cook", "Mai likes cooking.", "Mai thích nấu ăn."),
    w("fish", "câu cá", "fish", "Mike likes fishing.", "Mike thích câu cá."),
    w("play chess", "chơi cờ vua", "chess", "Tina likes playing chess.", "Tina thích chơi cờ vua."),
    w("a pen pal", "bạn qua thư", "pen-pal", "I have a pen pal in Spain.", "Mình có một bạn qua thư ở Tây Ban Nha."),
    w("an email", "thư điện tử", "email", "I write an email to my pen pal.", "Mình viết email cho bạn qua thư."),
  ];

  /* ---------- story, song, chant, reading, listening, writing ---------- */
  const story = {
    title: "A day by the lake", titleVi: "Một ngày bên hồ", right: ["Dad"],
    panels: [
      { image: img("story-1"), alt: "Dad, Leo, Amy and Max arrive at a lake with fishing rods", lines: [
        ["Dad", "Let’s go fishing!", "Chúng ta đi câu cá nào!"],
        ["Leo", "Great! I like fishing.", "Tuyệt! Con thích câu cá."],
        ["Max", "I don’t like fishing.", "Con không thích câu cá."]] },
      { image: img("story-2"), alt: "Amy takes a photo of Max, who sits looking bored by the water", lines: [
        ["Amy", "Look, Max! I like taking photos.", "Nhìn này Max! Mình thích chụp ảnh."],
        ["Max", "You can take my photo.", "Bạn chụp ảnh mình đi."]] },
      { image: img("story-3"), alt: "Max’s fishing rod bends hard and Max nearly falls", lines: [
        ["Max", "Oh! Help! Help!", "Ôi! Cứu với! Cứu với!"],
        ["Dad", "You can do it, Max!", "Con làm được mà, Max!"]] },
      { image: img("story-4"), alt: "Max holds up a big shiny fish while Amy takes a photo", lines: [
        ["Max", "Wow! Look at my fish!", "Ôi! Nhìn con cá của mình này!"],
        ["Amy", "Great! Smile for a photo!", "Tuyệt! Cười để chụp ảnh nào!"]] },
      { image: img("story-5"), alt: "The family eats a picnic lunch on a checked blanket", lines: [
        ["Dad", "It’s time for lunch.", "Đến giờ ăn trưa rồi."],
        ["Leo", "Great! I like picnic lunch!", "Tuyệt! Con thích ăn trưa dã ngoại!"]] },
      { image: img("story-6"), alt: "At sunset Max holds the fishing rod and does not want to leave", lines: [
        ["Dad", "Time to go home.", "Đến giờ về nhà rồi."],
        ["Max", "Can we stay? I like fishing now!", "Mình ở lại được không? Giờ con thích câu cá rồi!"]] },
    ],
  };
  const SOURCE = "Written for this review; not the Student Book text.", SOURCE_VI = "Viết riêng cho bài ôn này, không phải nguyên văn trong sách.";
  const song = {
    title: "I’m happy it’s the weekend!", titleVi: "Mình vui vì đến cuối tuần rồi!", image: img("song"), source: SOURCE, sourceVi: SOURCE_VI,
    lines: [
      ["I’m happy it’s the weekend!", "Mình vui vì đến cuối tuần rồi!"],
      ["Hip, hooray! Hip, hooray!", "Hu-ra! Hu-ra!"],
      ["I like playing basketball.", "Mình thích chơi bóng rổ."],
      ["I like playing all day.", "Mình thích chơi cả ngày."],
      ["I like playing tennis.", "Mình thích chơi quần vợt."],
      ["I like playing chess.", "Mình thích chơi cờ vua."],
      ["I like taking photos.", "Mình thích chụp ảnh."],
      ["My dad likes fishing, yes!", "Bố mình thích câu cá, đúng rồi!"],
      ["I like drawing pictures.", "Mình thích vẽ tranh."],
      ["There’s lots to do and play.", "Có nhiều việc để làm và chơi."],
    ],
    listenFor: ["basketball", "tennis", "chess", "photos", "fishing", "drawing"],
  };
  const chant = {
    title: "Fly a kite!", titleVi: "Thả diều nào!", image: img("chant"), source: SOURCE, sourceVi: SOURCE_VI,
    lines: [
      ["Fly a kite, kite, kite!", "Thả diều, diều, diều!", "kite"],
      ["Jump a rope, rope, rope!", "Nhảy dây, dây, dây!", "rope"],
      ["Find a cube, cube, cube,", "Tìm khối vuông nào,", "cube"],
      ["In a space, space, space!", "Trong chỗ trống nhé!", "space"],
      ["June and I, we ride a bike.", "Bạn June và mình cùng đạp xe.", "bike"],
      ["Smile, smile, what a face!", "Cười lên, khuôn mặt vui ghê!", "face"],
    ],
  };
  const reading = {
    title: "Pen pals around the world", titleVi: "Bạn qua thư khắp thế giới", source: SOURCE, sourceVi: SOURCE_VI,
    topic: "What do these children like doing?", topicVi: "Các bạn này thích làm gì?",
    posts: [
      { who: "Kelly", image: img("kelly"), key: "playing the guitar", en: "Hi! I’m Kelly. I’m from the U.S.A. I like playing the guitar and shopping. I don’t like cooking.", vi: "Chào! Mình là Kelly, đến từ Mỹ. Mình thích chơi ghi-ta và đi mua sắm. Mình không thích nấu ăn." },
      { who: "Nuria", image: img("nuria"), key: "cooking and painting", en: "Hello! I’m Nuria. I’m from Spain. I like cooking and painting. I don’t like shopping.", vi: "Xin chào! Mình là Nuria, đến từ Tây Ban Nha. Mình thích nấu ăn và vẽ màu. Mình không thích mua sắm." },
      { who: "Carlos", image: img("carlos"), key: "playing the piano", en: "Hi! My name’s Carlos. I’m from Mexico. I like playing the piano. At the weekend, I like visiting family.", vi: "Chào! Mình tên Carlos, đến từ Mexico. Mình thích chơi piano. Cuối tuần, mình thích thăm gia đình." },
    ],
    who: [
      { line: "This child likes music and the shops.", vi: "Bạn này thích âm nhạc và đi mua sắm.", answer: "Kelly", proof: "playing the guitar and shopping" },
      { line: "This child likes making food and pictures.", vi: "Bạn này thích làm đồ ăn và vẽ tranh.", answer: "Nuria", proof: "cooking and painting" },
      { line: "This child likes seeing family at the weekend.", vi: "Bạn này thích gặp gia đình cuối tuần.", answer: "Carlos", proof: "visiting family" },
    ],
  };
  const listening = {
    title: "What do they like?", titleVi: "Các bạn thích gì?", source: SOURCE, sourceVi: SOURCE_VI,
    people: [
      { who: "Ivan", image: img("ivan"), pic: img("soccer"), answer: "play soccer", say: "Hi Ivan! What do you like doing? I like playing soccer. It’s great!", vi: "Chào Ivan! Bạn thích làm gì? Mình thích đá bóng. Vui lắm!" },
      { who: "Mai", image: img("mai"), pic: img("cook"), answer: "cook", say: "Mai, what do you like doing? I like cooking with my mum.", vi: "Mai ơi, bạn thích làm gì? Mình thích nấu ăn với mẹ." },
      { who: "Mike", image: img("mike"), pic: img("fish"), answer: "fish", say: "And you, Mike? I like fishing with my dad at the weekend.", vi: "Còn bạn, Mike? Mình thích câu cá với bố vào cuối tuần." },
      { who: "Tina", image: img("tina"), pic: img("chess"), answer: "play chess", say: "Tina, do you like playing chess? Yes, I do. I love it!", vi: "Tina ơi, bạn có thích chơi cờ vua không? Có, mình mê lắm!" },
    ],
  };
  const writing = {
    title: "Write to a pen pal", titleVi: "Viết thư cho bạn qua thư", source: SOURCE, sourceVi: SOURCE_VI, image: img("email"),
    model: ["Hello! My name’s Lan. I’m from Vietnam.", "I like reading comics and cooking.", "I don’t like playing chess.", "Do you like taking photos?", "Write soon!"],
    modelVi: ["Xin chào! Mình tên Lan, đến từ Việt Nam.", "Mình thích đọc truyện tranh và nấu ăn.", "Mình không thích chơi cờ vua.", "Bạn có thích chụp ảnh không?", "Viết thư lại nhé!"],
    frame: ["Hello! My name’s ___ . I’m from ___ .", "I like ___ and ___ .", "I don’t like ___ .", "Do you like ___ ?"],
    caps: { text: "my name’s lan. i’m from vietnam.", answer: "My name’s Lan. I’m from Vietnam." },
  };

  const lessons = [
    /* ---------- Lesson 1 · Words & story (page 16) ---------- */
    {
      id: "1", title: "Hobby picnic", titleVi: "Những sở thích", sub: "Eight things to do at the weekend, and a day by the lake.", subVi: "Tám việc để làm cuối tuần và một ngày bên hồ.",
      stop: img("fish"), page: 16, words: HOBBY,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Invite · Rủ", title: "Invite a friend", titleVi: "Rủ bạn cùng làm", formula: "Let’s + action",
          en: "Say Let’s… to start something together.", vi: "Nói Let’s… để rủ bạn làm cùng.", image: img("story-1"),
          arrows: [["go fishing", "Let’s go fishing!", "Thêm Let’s trước việc muốn rủ."], ["take photos", "Let’s take photos!", "Let’s + động từ nguyên mẫu."]],
          examples: [["Let’s go fishing!", "Chúng ta đi câu cá nào!"], ["Let’s take photos!", "Chúng ta chụp ảnh nào!"]] },
        { step: "Step 2 · Time · Đến giờ", title: "Say what time it is for", titleVi: "Báo đến giờ làm gì", formula: "It’s time for + noun",
          en: "Say It’s time for lunch.", vi: "It’s time for … : đến giờ … rồi.", image: img("story-5"),
          arrows: [["lunch", "It’s time for lunch.", "Danh từ đi sau for."], ["home", "It’s time to go home.", "Với việc làm thì dùng to."]],
          examples: [["It’s time for lunch.", "Đến giờ ăn trưa rồi."], ["It’s time to go home.", "Đến giờ về nhà rồi."]] },
        { step: "Step 3 · Ask · Xin", title: "Ask to stay", titleVi: "Xin ở lại thêm", formula: "Can we + action?",
          en: "Ask Can we …? for permission.", vi: "Hỏi Can we …? để xin phép.", image: img("story-6"),
          arrows: [["We stay.", "Can we stay?", "Đưa Can lên đầu câu thành câu hỏi."], ["stay", "Yes, we can.", "Trả lời ngắn."]],
          examples: [["Can we stay?", "Mình ở lại được không?"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Invite", build: [["[ask:Let’s]", "chúng ta hãy"], ["[key:go fishing!]", "đi câu cá"]], vi: "Chúng ta đi câu cá nào!" },
        { step: 2, image: img("story-5"), top: "Lunch time", build: [["[who:It’s]", "đến"], ["[plain:time for]", "giờ"], ["[key:lunch.]", "ăn trưa"]], vi: "Đến giờ ăn trưa rồi." },
        { step: 3, image: img("story-6"), top: "Ask", build: [["[be:Can]", "được không"], ["[who:we]", "chúng ta"], ["[key:stay?]", "ở lại"]], vi: "Mình ở lại được không?" },
        { step: 3, image: img("story-6"), ask: { q: "[be:Can] [who:we] [key:stay]?", a: "[plain:Yes,] [who:we] [be:can]." }, vi: "Mình ở lại được không?", aVi: "Được, mình ở lại được." },
      ] },
      story,
      oops: { wrong: "Let’s to go fishing.", right: "Let’s go fishing.", tip: "No to after Let’s.", tipVi: "Sau Let’s không dùng to." },
    },
    /* ---------- Lesson 2 · Grammar (page 17) ---------- */
    {
      id: "2", title: "I like … ing", titleVi: "Mình thích làm gì", sub: "Say what you like and don’t like.", subVi: "Nói điều em thích và không thích.",
      stop: img("chess"), page: 17, words: ING,
      grammar: { title: "Like + verb-ing", titleVi: "like + động từ thêm -ing", steps: [
        { step: "Step 1 · Like · Thích", title: "Say what you like", titleVi: "Nói điều mình thích", formula: "I like + verb + ing",
          en: "After like, add -ing to the action.", vi: "Sau like, động từ thêm -ing.", image: img("read-comics"),
          arrows: [["read", "reading", "Sau like, động từ thêm -ing."], ["take", "taking", "take bỏ e rồi thêm -ing."], ["I read.", "I like reading.", "Thêm like trước việc đó."]],
          examples: [["I like reading comics.", "Mình thích đọc truyện tranh."]] },
        { step: "Step 2 · Don’t · Không thích", title: "Say what you don’t like", titleVi: "Nói điều mình không thích", formula: "I don’t like + verb + ing",
          en: "Put don’t before like.", vi: "Thêm don’t trước like.", image: img("fish"),
          arrows: [["like", "don’t like", "Câu phủ định: don’t trước like."], ["fish", "fishing", "Động từ vẫn thêm -ing."]],
          examples: [["I don’t like fishing.", "Mình không thích câu cá."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask a friend", titleVi: "Hỏi bạn", formula: "Do you like + verb + ing? → Yes, I do. / No, I don’t.",
          en: "Start with Do. Answer with do or don’t.", vi: "Bắt đầu bằng Do. Trả lời bằng do hoặc don’t.", image: img("chess"),
          arrows: [["You like chess.", "Do you like …?", "Thêm Do lên đầu câu."], ["yes", "Yes, I do.", "Không lặp lại like."], ["no", "No, I don’t.", "don’t = do not."]],
          examples: [["Do you like playing chess?", "Bạn có thích chơi cờ vua không?"], ["Yes, I do.", "Có."], ["No, I don’t.", "Không."]] },
        { step: "Step 4 · He / She", title: "Talk about one person", titleVi: "Nói về một người", formula: "He / She + likes + verb + ing",
          en: "With he or she, add s: likes, doesn’t like.", vi: "Với he/she: likes, doesn’t like.", image: img("skateboard"),
          arrows: [["I like", "He likes", "Một người: like thêm s."], ["don’t like", "doesn’t like", "He/She dùng doesn’t."], ["doesn’t likes", "doesn’t like", "Sau doesn’t, like không thêm s."]],
          examples: [["He likes fishing.", "Bạn ấy thích câu cá."], ["She doesn’t like playing chess.", "Bạn ấy không thích chơi cờ vua."]] },
      ], slides: [
        { step: 1, image: img("read-comics"), top: "Like", build: [["[who:I]", "mình"], ["[key:like]", "thích"], ["[plain:reading comics.]", "đọc truyện tranh"]], vi: "Mình thích đọc truyện tranh." },
        { step: 1, pair: ["read", "reading"], mark: "=", vi: "read thêm -ing thành reading", say: "read. reading." },
        { step: 2, image: img("fish"), build: [["[who:I]", "mình"], ["[be:don’t]", "không"], ["[key:like]", "thích"], ["[plain:fishing.]", "câu cá"]], vi: "Mình không thích câu cá." },
        { step: 3, image: img("chess"), top: "Ask", build: [["[be:Do]", "có"], ["[who:you]", "bạn"], ["[key:like]", "thích"], ["[plain:playing chess?]", "chơi cờ vua"]], vi: "Bạn có thích chơi cờ vua không?" },
        { step: 3, image: img("chess"), ask: { q: "[be:Do] [who:you] [key:like] [plain:playing chess]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có thích chơi cờ không?", aVi: "Có, mình thích." },
        { step: 4, image: img("skateboard"), build: [["[who:He]", "bạn ấy"], ["[key:likes]", "thích"], ["[plain:skateboarding.]", "trượt ván"]], vi: "Bạn ấy thích trượt ván." },
        { step: 4, bad: "She doesn’t likes chess.", line: "[who:She] [be:doesn’t] [key:like] [plain:playing chess].", vi: "Sau doesn’t, like không thêm s." },
        { step: 4, image: img("fish"), ask: { q: "[be:Does] [who:Max] [key:like] [plain:fishing]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Max có thích câu cá không?", aVi: "Có, bạn ấy thích." },
      ] },
      builder: {
        how: "Pick a hobby and yes or no. Tap a coloured block to hear it.",
        pickers: [
          { label: "Pick a hobby", labelVi: "Chọn sở thích", options: [{ label: "reading comics", image: img("read-comics") }, { label: "fishing", image: img("fish") }, { label: "playing chess", image: img("chess") }, { label: "skateboarding", image: img("skateboard") }] },
          { label: "Do you like it?", labelVi: "Em có thích không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["reading comics", "đọc truyện tranh"], ["fishing", "câu cá"], ["playing chess", "chơi cờ vua"], ["skateboarding", "trượt ván"]].flatMap(([en, v], i) => [
          { pick: [i, 0], q: `[be:Do] [who:you] [key:like] [plain:${en}]?`, a: "[plain:Yes,] [who:I] [be:do].", qVi: `Bạn có thích ${v} không?`, aVi: "Có." },
          { pick: [i, 1], q: `[be:Do] [who:you] [key:like] [plain:${en}]?`, a: "[plain:No,] [who:I] [be:don’t].", qVi: `Bạn có thích ${v} không?`, aVi: "Không." },
        ]),
        legend: [["be", "do / don’t"], ["who", "who"], ["key", "like"], ["plain", "the hobby"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "I like fish on Sunday.", right: "I like fishing.", tip: "Like + verb + ing to talk about hobbies.", tipVi: "Nói sở thích: like + động từ thêm -ing." },
    },
    /* ---------- Lesson 3 · Grammar & song (page 18) ---------- */
    {
      id: "3", title: "Does he like it?", titleVi: "Bạn ấy có thích không?", sub: "Ask about one friend, then sing about the weekend.", subVi: "Hỏi về một bạn, rồi hát về cuối tuần.",
      stop: img("tennis"), page: 18, words: SONGW, song,
      chart: {
        hobbies: [["fishing", "fish"], ["skateboarding", "skateboard"], ["playing basketball", "basketball"]],
        people: [["Alex", "alex", [1, 1, 0]], ["Max", "max", [1, 0, 1]], ["Jack", "jack", [1, 1, 1]], ["Lee", "lee", [0, 1, 0]]],
      },
      grammar: { title: "Does + like + -ing?", titleVi: "Hỏi người thứ ba", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask about him or her", titleVi: "Hỏi về bạn khác", formula: "Does + he / she + like + verb + ing?",
          en: "For he or she, ask with Does.", vi: "Với he/she, hỏi bằng Does.", image: img("alex"),
          arrows: [["He likes fishing.", "Does he like fishing?", "Does lên đầu, likes về like."], ["she", "Does she like …?", "He/She đều dùng Does."]],
          examples: [["Does Alex like fishing?", "Alex có thích câu cá không?"]] },
        { step: "Step 2 · Answer · Đáp", title: "Answer yes or no", titleVi: "Trả lời có hay không", formula: "Yes, he does. / No, he doesn’t.",
          en: "Answer with does or doesn’t.", vi: "Trả lời bằng does hoặc doesn’t.", image: img("max"),
          arrows: [["yes", "Yes, he does.", "Không lặp lại like."], ["no", "No, he doesn’t.", "doesn’t = does not."]],
          examples: [["Yes, he does.", "Có."], ["No, he doesn’t.", "Không."]] },
        { step: "Step 3 · Write · Viết", title: "Write about a boy", titleVi: "Viết về một bạn", formula: "He likes + verb + ing / He doesn’t like + verb + ing",
          en: "Say likes and doesn’t like.", vi: "Dùng likes và doesn’t like.", image: img("lee"),
          arrows: [["like", "likes", "He thích: thêm s."], ["not like", "doesn’t like", "He không thích: doesn’t + like."]],
          examples: [["Lee doesn’t like playing basketball.", "Lee không thích chơi bóng rổ."]] },
      ], slides: [
        { step: 1, image: img("alex"), top: "Ask", build: [["[be:Does]", "có"], ["[who:Alex]", "bạn Alex"], ["[key:like]", "thích"], ["[plain:fishing?]", "câu cá"]], vi: "Alex có thích câu cá không?" },
        { step: 1, bad: "Does he likes fishing?", line: "[be:Does] [who:he] [key:like] [plain:fishing]?", vi: "Sau does, like không thêm s." },
        { step: 2, image: img("max"), build: [["[plain:No,]", "không"], ["[who:he]", "bạn ấy"], ["[be:doesn’t.]", "không thích"]], vi: "Không, bạn ấy không thích." },
        { step: 2, image: img("jack"), ask: { q: "[be:Does] [who:Jack] [key:like] [plain:skateboarding]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Jack có thích trượt ván không?", aVi: "Có, bạn ấy thích." },
        { step: 3, image: img("lee"), build: [["[who:Lee]", "bạn Lee"], ["[be:doesn’t]", "không"], ["[key:like]", "thích"], ["[plain:fishing.]", "câu cá"]], vi: "Lee không thích câu cá." },
        { step: 3, image: img("lee"), ask: { q: "[be:Does] [who:Lee] [key:like] [plain:skateboarding]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Lee có thích trượt ván không?", aVi: "Có, bạn ấy thích." },
      ] },
      builder: {
        how: "Pick a boy and a hobby. Look at the chart, then hear the answer.",
        pickers: [
          { label: "Pick a boy", labelVi: "Chọn một bạn", options: [{ label: "Alex", image: img("alex") }, { label: "Max", image: img("max") }, { label: "Jack", image: img("jack") }, { label: "Lee", image: img("lee") }] },
          { label: "Pick a hobby", labelVi: "Chọn sở thích", options: [{ label: "fishing", image: img("fish") }, { label: "skateboarding", image: img("skateboard") }, { label: "playing basketball", image: img("basketball") }] },
        ],
        rows: [["Alex", [1, 1, 0]], ["Max", [1, 0, 1]], ["Jack", [1, 1, 1]], ["Lee", [0, 1, 0]]].flatMap(([who, likes], i) => [["fishing", "câu cá", "fish"], ["skateboarding", "trượt ván", "skateboard"], ["playing basketball", "chơi bóng rổ", "basketball"]].map(([en, v, pic], j) => ({
          pick: [i, j], image: img(pic), q: `[be:Does] [who:${who}] [key:like] [plain:${en}]?`,
          a: likes[j] ? "[plain:Yes,] [who:he] [be:does]." : "[plain:No,] [who:he] [be:doesn’t].",
          qVi: `${who} có thích ${v} không?`, aVi: likes[j] ? "Có." : "Không.", tag: likes[j] ? "likes it" : "doesn’t like it",
        }))),
        legend: [["be", "does / doesn’t"], ["who", "who"], ["key", "like"], ["plain", "the hobby"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Does he likes chess?", right: "Does he like playing chess?", tip: "After Does, like has no s. Then verb + ing.", tipVi: "Sau Does, like không có s; động từ thêm -ing." },
    },
    /* ---------- Lesson 4 · Phonics (page 19) ---------- */
    {
      id: "4", title: "Magic e", titleVi: "Chữ e thần kỳ", sub: "One e at the end changes the sound.", subVi: "Một chữ e cuối từ làm âm đổi đi.",
      stop: img("kite"), page: 19, words: PHON, chant,
      cloze: [["k_t_", "kite", "kite", "i_e"], ["c_b_", "cube", "cube", "u_e"], ["r_p_", "rope", "rope", "o_e"], ["f_c_", "face", "face", "a_e"], ["b_k_", "bike", "bike", "i_e"], ["st_n_", "stone", "stone", "o_e"]],
      grammar: { title: "The magic e", titleVi: "Quy tắc chữ e câm", steps: [
        { step: "Step 1 · a_e · i_e", title: "a and i say their names", titleVi: "a và i đọc thành tên chữ", formula: "consonant + a / i + consonant + e",
          en: "The e is silent. It makes a and i long.", vi: "Chữ e không đọc, làm a và i đọc dài.", images: [img("face"), img("kite")],
          arrows: [["fac", "face", "Thêm e: a đọc /eɪ/."], ["kit", "kite", "Thêm e: i đọc /aɪ/."]],
          examples: [["face", "khuôn mặt"], ["kite", "con diều"]] },
        { step: "Step 2 · o_e · u_e", title: "o and u too", titleVi: "o và u cũng thế", formula: "consonant + o / u + consonant + e",
          en: "The e makes o and u long.", vi: "Chữ e làm o và u đọc dài.", images: [img("rope"), img("cube")],
          arrows: [["hop", "rope", "o_e đọc /əʊ/."], ["cub", "cube", "u_e đọc /uː/ hoặc /juː/."]],
          examples: [["rope", "dây thừng"], ["cube", "khối lập phương"]] },
      ], slides: [
        { step: 1, image: img("kite"), top: "Magic e", build: [["[plain:kit]", "một từ ngắn"], ["[ask:+ e]", "thêm e"], ["[key:= kite]", "con diều"]], vi: "kit thêm e thành kite", say: "kit. kite." },
        { step: 1, image: img("face"), line: "[plain:f][key:a][plain:c][ask:e]", vi: "a đọc như tên chữ A.", say: "face" },
        { step: 2, image: img("cube"), top: "Magic e", build: [["[plain:cub]", "một từ ngắn"], ["[ask:+ e]", "thêm e"], ["[key:= cube]", "khối vuông"]], vi: "cub thêm e thành cube", say: "cub. cube." },
        { step: 2, image: img("rope"), ask: { q: "[plain:r] [ask:_] [plain:p] [ask:_]", a: "[key:rope]" }, vi: "Điền chữ còn thiếu (o_e).", aVi: "rope: dây thừng" },
      ] },
      oops: { wrong: "kit (con diều)", right: "kite (con diều)", tip: "Do not forget the silent e.", tipVi: "Đừng quên chữ e câm ở cuối." },
    },
    /* ---------- Lesson 5 · Reading (page 20) ---------- */
    {
      id: "5", title: "Pen pals", titleVi: "Bạn qua thư", sub: "Read about three children and their hobbies.", subVi: "Đọc về ba bạn và sở thích của họ.",
      stop: img("guitar"), page: 20, words: READW, reading,
      grammar: { title: "What do they like?", titleVi: "Hỏi về sở thích trên trang mạng", steps: [
        { step: "Step 1 · Who · Ai", title: "Say who and where from", titleVi: "Nói ai, từ đâu đến", formula: "I’m + name / I’m from + country",
          en: "Say your name, then your country.", vi: "Nói tên, rồi nói nước mình đến.", image: img("kelly"),
          arrows: [["Kelly", "I’m Kelly.", "Thêm I’m trước tên."], ["the U.S.A.", "I’m from the U.S.A.", "I’m from + nước."]],
          examples: [["I’m from Spain.", "Mình đến từ Tây Ban Nha."]] },
        { step: "Step 2 · Two · Hai việc", title: "Join two hobbies", titleVi: "Nối hai sở thích", formula: "I like + verb + ing + and + verb + ing",
          en: "Use and to join two things.", vi: "Dùng and để nối hai việc.", image: img("paint"),
          arrows: [["cooking, painting", "cooking and painting", "Nối bằng and."], ["cook", "cooking", "Sau like, thêm -ing."]],
          examples: [["I like cooking and painting.", "Mình thích nấu ăn và vẽ màu."]] },
      ], slides: [
        { step: 1, image: img("kelly"), top: "Who", build: [["[who:I’m]", "mình là"], ["[key:Kelly.]", "bạn Kelly"]], vi: "Mình là Kelly." },
        { step: 1, image: img("kelly"), build: [["[who:I’m]", "mình"], ["[plain:from]", "đến từ"], ["[key:the U.S.A.]", "nước Mỹ"]], vi: "Mình đến từ Mỹ." },
        { step: 2, image: img("cook"), top: "And", build: [["[who:I]", "mình"], ["[key:like]", "thích"], ["[plain:cooking]", "nấu ăn"], ["[ask:and]", "và"], ["[plain:painting.]", "vẽ màu"]], vi: "Mình thích nấu ăn và vẽ màu." },
        { step: 2, image: img("piano"), ask: { q: "[be:Does] [who:Carlos] [key:like] [plain:playing the piano]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Carlos có thích chơi piano không?", aVi: "Có, bạn ấy thích." },
      ] },
      oops: { wrong: "I like cook and paint.", right: "I like cooking and painting.", tip: "Both actions take -ing after like.", tipVi: "Sau like, cả hai việc đều thêm -ing." },
    },
    /* ---------- Lesson 6 · Listen, speak & write (page 21) ---------- */
    {
      id: "6", title: "Choose a pen pal", titleVi: "Chọn bạn qua thư", sub: "Listen, match, and write short forms.", subVi: "Nghe, nối, rồi viết dạng rút gọn.",
      stop: img("email"), page: 21, words: LISTENW, listening, writing,
      grammar: { title: "Short forms", titleVi: "Dạng rút gọn", steps: [
        { step: "Step 1 · Not · Phủ định", title: "Short forms with not", titleVi: "Rút gọn với not", formula: "be / do + not → be / do + n’t",
          en: "The apostrophe takes the place of o.", vi: "Dấu ’ thay cho chữ o.", image: img("email"),
          arrows: [["is not", "isn’t", "Bỏ o, thêm dấu ’."], ["does not", "doesn’t", "Cũng như vậy."], ["are not", "aren’t", "Cũng như vậy."]],
          examples: [["Yusuf isn’t from the U.K.", "Yusuf không đến từ Anh."]] },
        { step: "Step 2 · Be · is / are", title: "Short forms of be", titleVi: "Rút gọn của be", formula: "He / They + be → He’s / They’re",
          en: "The apostrophe takes the place of the missing letter.", vi: "Dấu ’ đứng thay chữ bị bỏ.", image: img("pen-pal"),
          arrows: [["He is", "He’s", "Bỏ chữ i."], ["They are", "They’re", "Bỏ chữ a."], ["I am", "I’m", "Bỏ chữ a."]],
          examples: [["He’s Egyptian.", "Bạn ấy là người Ai Cập."], ["They’re happy.", "Họ rất vui."]] },
      ], slides: [
        { step: 1, pair: ["is not", "isn’t"], vi: "isn’t là viết tắt của is not", say: "is not. isn’t." },
        { step: 1, pair: ["does not", "doesn’t"], vi: "doesn’t là viết tắt của does not", say: "does not. doesn’t." },
        { step: 1, image: img("email"), ask: { q: "[who:Tina] [be:does not] [key:like] [plain:fishing].", a: "[who:Tina] [be:doesn’t] [key:like] [plain:fishing]." }, vi: "Viết dạng rút gọn của does not.", aVi: "doesn’t" },
        { step: 2, pair: ["He is", "He’s"], vi: "He’s là viết tắt của He is", say: "he is. he’s." },
        { step: 2, pair: ["They are", "They’re"], vi: "They’re là viết tắt của They are", say: "they are. they’re." },
        { step: 2, image: img("pen-pal"), build: [["[who:He’s]", "bạn ấy là"], ["[key:my pen pal.]", "bạn qua thư của mình"]], vi: "Bạn ấy là bạn qua thư của mình." },
        { step: 2, image: img("pen-pal"), ask: { q: "[who:They] [be:are not] [plain:from Spain].", a: "[who:They] [be:aren’t] [plain:from Spain]." }, vi: "Viết dạng rút gọn của are not.", aVi: "aren’t" },
      ] },
      oops: { wrong: "He doesnt like chess.", right: "He doesn’t like chess.", tip: "Do not forget the apostrophe.", tipVi: "Đừng quên dấu ’." },
    },
  ];

  /* ---------- big review ---------- */
  const collectItems = [
    ["read comics", "đọc truyện tranh", "read-comics"], ["skateboard", "trượt ván", "skateboard"], ["play chess", "chơi cờ vua", "chess"],
    ["fish", "câu cá", "fish"], ["take photos", "chụp ảnh", "take-photos"], ["play tennis", "chơi quần vợt", "tennis"],
    ["draw pictures", "vẽ tranh", "draw"], ["play the guitar", "chơi ghi-ta", "guitar"], ["cook", "nấu ăn", "cook"],
    ["paint", "vẽ màu", "paint"], ["play soccer", "đá bóng", "soccer"], ["kite", "con diều", "kite"],
  ].map(([word, vi, image]) => ({ word, vi, image: img(image) }));

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What is it?", answer: "read comics", options: ["read comics", "play chess", "skateboard"], image: "assets/img/read-comics.webp", hint: "It’s a comic book." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is it?", answer: "do gymnastics", options: ["do gymnastics", "take photos", "fish"], image: "assets/img/gymnastics.webp", hint: "Look at the body." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What is it?", answer: "play volleyball", options: ["play volleyball", "play basketball", "play chess"], image: "assets/img/volleyball.webp", hint: "There is a net." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What is it?", answer: "take photos", options: ["take photos", "skateboard", "read comics"], image: "assets/img/take-photos.webp", hint: "Look at the camera." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What does Dad want to do?", passage: "Dad: Let’s go fishing! Leo: Great! I like fishing. Max: I don’t like fishing.", answer: "go fishing", options: ["go fishing", "go home", "take photos"], hint: "Let’s …" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Who doesn’t like fishing?", passage: "Dad: Let’s go fishing! Leo: Great! I like fishing. Max: I don’t like fishing.", answer: "Max", options: ["Max", "Leo", "Dad"], hint: "Read all the names." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What does Amy like?", passage: "Amy: Look, Max! I like taking photos. Max: You can take my photo.", answer: "taking photos", options: ["taking photos", "playing chess", "skateboarding"], hint: "Look at her camera." },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "What does Max get?", passage: "Max: Oh! Help! Help! Dad: You can do it, Max! Max: Wow! Look at my fish! Amy: Great! Smile for a photo!", answer: "a fish", options: ["a fish", "a photo", "a comic"], hint: "Look at my …!" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: At the end, Max wants to stay.", passage: "Dad: Time to go home. Max: Can we stay? I like fishing now!", answer: "True", hint: "Read what Max says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "It’s time ___ lunch.", answer: "for", options: ["for", "to", "at"] },
    { id: "l1-11", lesson: "1", mode: "blank", prompt: "I don’t want to go home. Can we ___? (ở lại)", answer: "stay", hint: "It starts with st.", accept: ["stay"] },
    { id: "l1-12", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s go fishing!", words: ["Let’s", "go", "fishing!"], image: "assets/img/story-1.webp", hint: "Start with Let’s." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I like ___ comics.", answer: "reading", options: ["reading", "read", "reads"], image: "assets/img/read-comics.webp", hint: "After like, add -ing." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "I don’t like ___.", answer: "fishing", options: ["fishing", "fish", "fishes"], image: "assets/img/fish.webp", hint: "verb + ing" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "___ you like playing chess?", answer: "Do", options: ["Do", "Does", "Is"], image: "assets/img/chess.webp", hint: "you: Do" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Do you like skateboarding? Yes, ___.", answer: "I do", options: ["I do", "I does", "I am"], image: "assets/img/skateboard.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "He ___ taking photos.", answer: "likes", options: ["likes", "like", "liking"], image: "assets/img/take-photos.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "She ___ playing chess.", answer: "doesn’t like", options: ["doesn’t like", "don’t like", "doesn’t likes"], image: "assets/img/chess.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "They ___ playing volleyball.", answer: "like", options: ["like", "likes", "doesn’t like"], image: "assets/img/volleyball.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "I like fishing.", options: ["I like fishing.", "I liking fish.", "I likes fishing."], image: "assets/img/fish.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "He likes skateboarding.", options: ["He likes skateboarding.", "He like skateboarding.", "He likes skateboard."], image: "assets/img/skateboard.webp", hint: "he → likes + -ing" },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "Write the -ing word: take becomes ___", answer: "taking", accept: ["taking"], image: "assets/img/take-photos.webp", hint: "Drop the e." },
    { id: "l2-11", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Do you like playing chess?", words: ["Do", "you", "like", "playing", "chess?"], image: "assets/img/chess.webp" },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She doesn’t like fishing.", words: ["She", "doesn’t", "like", "fishing."], image: "assets/img/fish.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "Does Alex like fishing?", passage: "Alex likes fishing and playing chess. He doesn’t like skateboarding.", answer: "Yes, he does.", options: ["Yes, he does.", "No, he doesn’t.", "Yes, he do."], hint: "Find the word fishing." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Does Max like skateboarding?", passage: "Max likes playing basketball. He doesn’t like skateboarding.", answer: "No, he doesn’t.", options: ["No, he doesn’t.", "Yes, he does.", "No, he don’t."], hint: "Find the word skateboarding." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Does Lee like playing basketball?", passage: "Lee likes skateboarding. He doesn’t like fishing or playing basketball.", answer: "No, he doesn’t.", options: ["No, he doesn’t.", "Yes, he does.", "Yes, he is."], hint: "Find the word basketball." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Who doesn’t like fishing?", passage: "Alex and Jack like fishing. Lee doesn’t like fishing. He likes skateboarding.", answer: "Lee", options: ["Lee", "Alex", "Jack"] },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "___ he like playing basketball?", answer: "Does", options: ["Does", "Do", "Is"], image: "assets/img/basketball.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Does she like ___ pictures?", answer: "drawing", options: ["drawing", "draw", "draws"], image: "assets/img/draw.webp", hint: "like + verb + ing" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: Jack likes skateboarding.", passage: "Jack likes skateboarding and fishing. He doesn’t like playing basketball.", answer: "True" },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: Max likes playing basketball.", passage: "Max likes playing basketball. He doesn’t like skateboarding.", answer: "True" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "I don’t go to school on Saturday and Sunday. It’s the ___!", answer: "weekend", options: ["weekend", "morning", "picnic"] },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "What does Dad like?", passage: "I like playing chess. I like taking photos. My dad likes fishing, yes!", answer: "fishing", options: ["fishing", "playing tennis", "taking photos"], hint: "Find the word dad." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "Write: No, he does not = No, he ___.", answer: "doesn’t", accept: ["doesn’t", "doesn't"], image: "assets/img/max.webp", alt: ["doesn't"] },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Does he like playing tennis?", words: ["Does", "he", "like", "playing", "tennis?"], image: "assets/img/tennis.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What is it?", answer: "kite", options: ["kite", "kit", "kit e"], image: "assets/img/kite.webp", hint: "Magic e." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What is it?", answer: "cube", options: ["cube", "cub", "cute"], image: "assets/img/cube.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What is it?", answer: "rope", options: ["rope", "ripe", "rop"], image: "assets/img/rope.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has a_e?", answer: "face", options: ["face", "kite", "rope"], image: "assets/img/face.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word has i_e?", answer: "bike", options: ["bike", "space", "stone"], image: "assets/img/bike.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word has u_e?", answer: "June", options: ["June", "kite", "face"], image: "assets/img/june.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which letter is quiet in “stone”?", answer: "e", options: ["e", "o", "t"], image: "assets/img/stone.webp", hint: "We don’t say it." },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word has o_e?", answer: "rope", options: ["rope", "space", "cube"], hint: "r-o-p-e" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Complete: k_t_ (i_e) = ___", answer: "kite", accept: ["kite"], image: "assets/img/kite.webp" },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Complete: f_c_ (a_e) = ___", answer: "face", accept: ["face"], image: "assets/img/face.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Complete: st_n_ (o_e) = ___", answer: "stone", accept: ["stone"], image: "assets/img/stone.webp" },
    { id: "l4-12", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Fly a kite in June!", words: ["Fly", "a", "kite", "in", "June!"], image: "assets/img/kite.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What does Kelly like?", passage: "Kelly: Hi! I’m Kelly. I’m from the U.S.A. I like playing the guitar and shopping. I don’t like cooking.", answer: "playing the guitar and shopping", options: ["playing the guitar and shopping", "cooking and painting", "playing chess"] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Where is Nuria from?", passage: "Nuria: Hello! I’m Nuria. I’m from Spain. I like cooking and painting. I don’t like shopping.", answer: "Spain", options: ["Spain", "Mexico", "the U.S.A."] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What does Carlos play?", passage: "Carlos: Hi! My name’s Carlos. I’m from Mexico. I like playing the piano. At the weekend, I like visiting family.", answer: "the piano", options: ["the piano", "the guitar", "volleyball"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who likes visiting family?", passage: "Kelly: Hi! I’m Kelly. I’m from the U.S.A. I like playing the guitar and shopping. I don’t like cooking. Nuria: Hello! I’m Nuria. I’m from Spain. I like cooking and painting. I don’t like shopping. Carlos: Hi! My name’s Carlos. I’m from Mexico. I like playing the piano. At the weekend, I like visiting family.", answer: "Carlos", options: ["Carlos", "Kelly", "Nuria"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "She likes ___ and ___. (cook, paint)", answer: "cooking, painting", options: ["cooking, painting", "cook, paint", "cooks, paints"], image: "assets/img/paint.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What is it?", answer: "play the piano", options: ["play the piano", "play the guitar", "play volleyball"], image: "assets/img/piano.webp" },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Nuria likes shopping.", passage: "Nuria: Hello! I’m Nuria. I’m from Spain. I like cooking and painting. I don’t like shopping.", answer: "False", image: "assets/img/nuria.webp", hint: "Read: I don’t like shopping." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: Kelly doesn’t like cooking.", passage: "Kelly: Hi! I’m Kelly. I’m from the U.S.A. I like playing the guitar and shopping. I don’t like cooking.", answer: "True", image: "assets/img/kelly.webp" },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: Carlos is from Mexico.", passage: "Carlos: Hi! My name’s Carlos. I’m from Mexico. I like playing the piano. At the weekend, I like visiting family.", answer: "True", image: "assets/img/carlos.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Does Kelly like playing the guitar?", passage: "Kelly: Hi! I’m Kelly. I’m from the U.S.A. I like playing the guitar and shopping. I don’t like cooking.", answer: "Yes, she does.", options: ["Yes, she does.", "No, she doesn’t.", "Yes, she do."], image: "assets/img/guitar.webp" },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "Write: I like ___ (shop).", answer: "shopping", accept: ["shopping"], image: "assets/img/shop.webp", hint: "shop: double p" },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I like visiting family.", words: ["I", "like", "visiting", "family."], image: "assets/img/visit-family.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What does Ivan like?", passage: "Hi Ivan! What do you like doing? — I like playing soccer. It’s great!", answer: "playing soccer", options: ["playing soccer", "cooking", "playing chess"] },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What does Mai like?", passage: "Mai, what do you like doing? — I like cooking with my mum.", answer: "cooking", options: ["cooking", "fishing", "playing soccer"] },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Who does Mike go fishing with?", passage: "And you, Mike? — I like fishing with my dad at the weekend.", answer: "his dad", options: ["his dad", "his mum", "his friend"] },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Does Tina like playing chess?", passage: "Tina, do you like playing chess? — Yes, I do. I love it!", answer: "Yes, she does.", options: ["Yes, she does.", "No, she doesn’t.", "Yes, he does."] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Short form: He is", answer: "He’s", options: ["He’s", "He’re", "Hes"], image: "assets/img/pen-pal.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Short form: They are", answer: "They’re", options: ["They’re", "They’s", "Theyre"], image: "assets/img/pen-pal.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Short form: does not", answer: "doesn’t", options: ["doesn’t", "don’t", "doesnt"], image: "assets/img/email.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "It is not my email. It ___ my email.", answer: "isn’t", options: ["isn’t", "aren’t", "don’t"], image: "assets/img/email.webp", hint: "is + not" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "When does Mike go fishing?", passage: "Mike: I like fishing with my dad at the weekend.", answer: "at the weekend", options: ["at the weekend", "every morning", "in winter"] },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "Write the short form: are not = ___", answer: "aren’t", accept: ["aren’t", "aren't"], image: "assets/img/pen-pal.webp", alt: ["aren't"] },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "Write the short form: do not = ___", answer: "don’t", accept: ["don’t", "don't"], image: "assets/img/email.webp", alt: ["don't"] },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I write to my pen pal.", words: ["I", "write", "to", "my", "pen", "pal."], image: "assets/img/email.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit2-picnic-trail", title: "Picnic Trail", titleWords: ["Picnic", "Trail"], course: "Family and Friends 3, Unit 2", home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    design: {
      concept: "an ink-and-watercolour weekend picnic trail: six trail stops lead the class past the hobbies to a lake picnic",
      navigation: "wooden trail signposts in one row, one per lesson, then the picnic blanket, the question basket and the games",
      signature: "word pictures served on round picnic plates; grammar on stacked trail sign boards; the big review fills a picnic blanket with twelve hobby stickers",
      fonts: ["Mali", "Quicksand"],
      palette: ["#5c1f1e", "#f2b84b", "#566b2f", "#cf7a45", "#3d5480", "#fbf5e8"],
      motifs: ["watercolour wash", "trail signposts", "picnic plates", "checked blanket"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A family walking a picnic trail beside a lake in ink and watercolour", line: "Walk the picnic trail and say what you like doing at the weekend.", lineVi: "Đi theo đường mòn dã ngoại và nói em thích làm gì cuối tuần.", start: "Start the walk", focus: "50% 45%" },
    lessons,
    final: {
      intro: "Fill the picnic blanket! Answer to win a hobby sticker.", introVi: "Trải đầy khăn picnic! Trả lời đúng để nhận một sticker sở thích.",
      summary: [
        { lesson: "1", lessonVi: "Bài 1", cue: "Let’s go fishing!", cueVi: "Chúng ta đi câu cá nào!", reply: "Great!", replyVi: "Tuyệt!" },
        { lesson: "2", lessonVi: "Bài 2", cue: "Do you like playing chess?", cueVi: "Bạn có thích chơi cờ vua không?", reply: "Yes, I do.", replyVi: "Có." },
        { lesson: "3", lessonVi: "Bài 3", cue: "Does he like skateboarding?", cueVi: "Bạn ấy có thích trượt ván không?", reply: "No, he doesn’t.", replyVi: "Không." },
        { lesson: "4", lessonVi: "Bài 4", cue: "kite, rope, cube, face", cueVi: "diều, dây, khối vuông, khuôn mặt", reply: "Magic e!", replyVi: "Chữ e thần kỳ!" },
        { lesson: "5", lessonVi: "Bài 5", cue: "I like cooking and painting.", cueVi: "Mình thích nấu ăn và vẽ màu.", reply: "Me too!", replyVi: "Mình cũng vậy!" },
        { lesson: "6", lessonVi: "Bài 6", cue: "He’s my pen pal. He doesn’t like chess.", cueVi: "Bạn ấy là bạn qua thư. Bạn ấy không thích cờ vua.", reply: "Write soon!", replyVi: "Viết thư lại nhé!" },
      ],
      stories: [],
      skip: [],
      stop: img("blanket"),
    },
    collect: {
      items: collectItems,
      board: "Stickers: {n} of {total}", boardVi: "Sticker: {n}/{total}",
      got: "You got {word}!", gotVi: "Em được sticker: {vi}!",
      all: "Your picnic blanket is full!", allVi: "Khăn picnic đầy rồi!",
      some: "Good walk! Try again for the rest.", someVi: "Đi giỏi lắm! Thử lại để lấy phần còn thiếu.",
      again: "Walk again", againVi: "Đi lại", how: "Answer a question to put a sticker on the blanket.", finish: "See my blanket",
      cheerAll: "Amazing walker!", cheerSome: "Nice walking!",
    },
    questions: QUESTIONS,
  };
})();
