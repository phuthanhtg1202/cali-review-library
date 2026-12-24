/* Pulse Kingdom, Family and Friends 1 (Cali Book 1) Unit 3 “This is my nose!” (Student Book pages 24–29).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/glass.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 3): arms, nose, face, legs, ears; This is / These are and
   plural -s; the song “Ten fingers on my hands” with fingers, hands, eyes, eyebrows, shoulders; the letters I–L (ink, jelly, kite,
   lion); a reading that follows picture steps to make a paper lion; animals told from their features, and whole sentences.
   The Student Book pages were not available, so the story, the action rhyme, the chant, the reading and the listening lines on
   this page are our own short texts built from those words. The book's song is named by its title only; its words are not
   copied here, and no audio track numbers are given. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras.
     zoom: [x %, y %, scale] is where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* questions: multiple choice, true/false, typed, scramble */
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  const colors = { deep: "#0e170e", accent1: "#f6c445", accent2: "#d34f3f", accent3: "#b3a0ee", accent4: "#27449b", paper: "#fdf7ef", ink: "#1f1410" };

  const story = {
    title: "Face paint at the fair", titleVi: "Vẽ mặt ở hội chợ", right: ["Mom", "Tim"],
    panels: [
      { image: img("story-1"), alt: "At the Pulse Kingdom fair, Mom sits at a face-painting stall under a stained-glass arch; Rosy runs up first", lines: [
        ["Mom", "Who’s first?", "Ai vẽ trước nào?"],
        ["Rosy", "Me! Paint my face, please.", "Con ạ! Mẹ vẽ lên mặt con nhé."]] },
      { image: img("story-2"), alt: "Rosy has a butterfly on her face; Tim shows tiger stripes on his arms", lines: [
        ["Rosy", "Look! This is my face. I’m a butterfly!", "Nhìn này! Đây là khuôn mặt của em. Em là con bướm!"],
        ["Tim", "These are my arms. Grr! I’m a tiger!", "Đây là hai cánh tay của anh. Grừ! Anh là con hổ!"]] },
      { image: img("story-3"), alt: "Billy holds out his legs; Mom paints round spots on them; Rosy wears a headband with paper cat ears", lines: [
        ["Billy", "Paint my legs, please!", "Mẹ vẽ lên chân con nhé!"],
        ["Rosy", "And these are my ears. Meow!", "Còn đây là hai cái tai của em. Meo!"]] },
      { image: img("story-4"), alt: "Billy looks in a round mirror and laughs: his nose is painted bright red; Tim laughs too", lines: [
        ["Billy", "Ha ha! This is my nose!", "Ha ha! Đây là cái mũi của con!"],
        ["Tim", "A red nose! Silly Billy!", "Mũi đỏ! Billy ngốc nghếch!"]] },
    ],
  };

  /* the glass child (Lesson 2): body part, plural, Vietnamese one, Vietnamese two, picture */
  const PARTS = [["ear", "ears", "cái tai", "hai cái tai", "ears"], ["eye", "eyes", "con mắt", "hai con mắt", "eyes"], ["arm", "arms", "cánh tay", "hai cánh tay", "arms"],
    ["hand", "hands", "bàn tay", "hai bàn tay", "hands"], ["leg", "legs", "cái chân", "hai cái chân", "legs"], ["shoulder", "shoulders", "bờ vai", "hai bờ vai", "shoulders"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 24) ---------- */
    {
      id: "1", title: "This is my nose!", titleVi: "Đây là cái mũi của mình!", sub: "Face paint at the kingdom fair: whose red nose is it?", subVi: "Vẽ mặt ở hội chợ vương quốc: mũi đỏ là của ai?",
      stop: img("story-4"), page: 24, cols: 3,
      words: [
        w("face", "khuôn mặt", "face", "This is my face.", "Đây là khuôn mặt của mình.", { tag: "ruby", zoom: [50, 40, 2.2] }),
        w("nose", "cái mũi", "nose", "This is my nose.", "Đây là cái mũi của mình.", { tag: "amber", zoom: [50, 50, 2.6] }),
        w("ears", "hai cái tai", "ears", "These are my ears.", "Đây là hai cái tai của mình.", { tag: "cobalt", zoom: [22, 45, 2.4] }),
        w("arms", "hai cánh tay", "arms", "These are my arms.", "Đây là hai cánh tay của mình.", { tag: "mint", zoom: [30, 45, 2.0] }),
        w("legs", "hai cái chân", "legs", "These are my legs.", "Đây là hai cái chân của mình.", { tag: "violet", zoom: [50, 70, 2.0] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · One · Một", title: "This is my face.", titleVi: "Đây là khuôn mặt của em.", formula: "This is + my + body part.",
          arrows: [["body part", "face", "Chọn một bộ phận cơ thể."], ["This is face.", "This is my face.", "Của em → thêm my."]], fix: [1],
          en: "Show one part of you.", vi: "Chỉ vào một bộ phận của em.", image: img("story-2"),
          examples: [["Look! This is my face.", "Nhìn này! Đây là khuôn mặt của em."], ["This is my nose!", "Đây là cái mũi của con!"]] },
        { step: "Step 2 · Two · Hai", title: "These are my arms.", titleVi: "Đây là hai cánh tay của anh.", formula: "These are + my + body part + s.",
          arrows: [["arm", "arms", "Hai cánh tay → thêm s."], ["This is my arms.", "These are my arms.", "Hai cái trở lên → These are."]], fix: [1],
          en: "Show two of them.", vi: "Chỉ vào hai bộ phận giống nhau.", image: img("arms"),
          examples: [["These are my arms.", "Đây là hai cánh tay của anh."], ["These are my ears.", "Đây là hai cái tai của em."]] },
        { step: "Step 3 · Ask · Nhờ", title: "Paint my legs, please!", titleVi: "Mẹ vẽ lên chân con nhé!", formula: "Paint + my + body part, + please!",
          arrows: [["legs", "my legs", "Chân của em → my legs."], ["Paint my legs!", "Paint my legs, please!", "Nhờ ai → thêm please cho lịch sự."]],
          en: "Say please when you ask.", vi: "Nhờ ai làm gì thì nói please.", image: img("story-3"),
          examples: [["Paint my face, please.", "Mẹ vẽ lên mặt con nhé."], ["Paint my legs, please!", "Mẹ vẽ lên chân con nhé!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "One", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[plain:my]", "của em"], ["[key:face].", "khuôn mặt"]], vi: "Đây là khuôn mặt của em." },
        { step: 1, image: img("story-4"), top: "My nose!", line: "[who:This] [be:is] [plain:my] [key:nose]!", vi: "Đây là cái mũi của con!" },
        { step: 2, image: img("arms"), top: "Two", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:my]", "của anh"], ["[key:arm|ask:s].", "hai cánh tay"]], vi: "Đây là hai cánh tay của anh." },
        { step: 2, bad: "This is my arms.", line: "[who:These] [be:are] [plain:my] [key:arms].", vi: "Hai cánh tay → These are." },
        { step: 3, image: img("story-3"), top: "Please!", build: [["[be:Paint]", "vẽ"], ["[plain:my]", "của con"], ["[key:legs],", "chân"], ["[ask:please]!", "nhé, làm ơn"]], vi: "Mẹ vẽ lên chân con nhé!" },
        { step: 1, image: img("nose"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:This] [be:is] [plain:my] [key:nose]." }, vi: "Đây là gì?", aVi: "Đây là cái mũi của mình." },
        { step: 2, image: img("ears"), ask: { q: "[ask:What] [be:are] [who:these]?", a: "[who:These] [be:are] [plain:my] [key:ears]." }, vi: "Đây là những gì?", aVi: "Đây là hai cái tai của mình." },
      ] },
      story,
      oops: { wrong: "This is my legs.", right: "These are my legs.", tip: "Two legs: say These are.", tipVi: "Hai cái chân thì nói These are." },
    },

    /* ---------- Lesson 2 · Grammar (page 25) ---------- */
    {
      id: "2", title: "One nose, two ears", titleVi: "Một cái mũi, hai cái tai", sub: "This is for one. These are for two or more: add s.", subVi: "This is cho một. These are cho hai trở lên: thêm s.",
      stop: img("mirror"), page: 25, cols: 3,
      words: [
        w("This is", "đây là (một)", "this-is", "This is my nose.", "Đây là cái mũi của mình.", { tag: "ruby", say: "This is my nose." }),
        w("These are", "đây là (nhiều)", "these-are", "These are my ears.", "Đây là hai cái tai của mình.", { tag: "cobalt", say: "These are my ears." }),
        w("one ear", "một cái tai", "one-ear", "This is my ear.", "Đây là cái tai của mình.", { tag: "amber" }),
        w("two ears", "hai cái tai", "two-ears", "These are my ears.", "Đây là hai cái tai của mình.", { tag: "amber" }),
        w("one arm", "một cánh tay", "one-arm", "This is my arm.", "Đây là cánh tay của mình.", { tag: "mint" }),
        w("two arms", "hai cánh tay", "two-arms", "These are my arms.", "Đây là hai cánh tay của mình.", { tag: "mint" }),
      ],
      grammar: { title: "This is … / These are …", titleVi: "Đây là … (một) / Đây là … (nhiều)", steps: [
        { step: "Step 1 · One · Một", title: "This is my nose.", titleVi: "Đây là cái mũi của mình.", formula: "This is + my + thing.",
          arrows: [["nose", "my nose", "Của mình → thêm my."], ["my nose", "This is my nose.", "Một vật → This is."]],
          en: "One thing: This is.", vi: "Một vật: dùng This is.", image: img("this-is"),
          examples: [["This is my nose.", "Đây là cái mũi của mình."], ["This is my face.", "Đây là khuôn mặt của mình."]] },
        { step: "Step 2 · Two · Hai", title: "These are my ears.", titleVi: "Đây là hai cái tai của mình.", formula: "These are + my + thing + s.",
          arrows: [["This is", "These are", "Hai vật trở lên → These are."], ["ear", "ears", "Nhiều vật → thêm s."]],
          en: "Two or more: These are.", vi: "Hai vật trở lên: dùng These are.", image: img("these-are"),
          examples: [["These are my ears.", "Đây là hai cái tai của mình."], ["These are my legs.", "Đây là hai cái chân của mình."]] },
        { step: "Step 3 · Add s · Thêm s", title: "one arm, two arms", titleVi: "một cánh tay, hai cánh tay", formula: "one + thing → two + thing + s",
          arrows: [["one ear", "two ears", "Hai cái → thêm s."], ["one leg", "two legs", "Hai cái → thêm s."], ["two arm", "two arms", "Từ hai trở lên phải có s."]], fix: [2],
          en: "More than one: add s.", vi: "Nhiều hơn một: thêm s.", images: [img("one-arm"), img("two-arms")],
          examples: [["one arm, two arms", "một cánh tay, hai cánh tay"], ["one ear, two ears", "một cái tai, hai cái tai"]] },
        { step: "Step 4 · is or are · is hay are", title: "This is … These are …", titleVi: "Một: is. Nhiều: are.", formula: "This + is + one thing\nThese + are + things",
          arrows: [["This are my ears.", "These are my ears.", "ears có s → These are."], ["These is my nose.", "This is my nose.", "Một cái mũi → This is."]], fix: [0, 1],
          en: "One goes with is. Two go with are.", vi: "Một đi với is. Nhiều đi với are.", images: [img("nose"), img("ears")],
          examples: [["This is my nose. These are my ears.", "Đây là cái mũi của mình. Đây là hai cái tai của mình."]] },
      ], slides: [
        { step: 1, image: img("this-is"), top: "One", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[plain:my]", "của mình"], ["[key:nose].", "cái mũi"]], vi: "Đây là cái mũi của mình." },
        { step: 1, image: img("face"), top: "One", line: "[who:This] [be:is] [plain:my] [key:face].", vi: "Đây là khuôn mặt của mình." },
        { step: 2, image: img("these-are"), top: "Two", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:my]", "của mình"], ["[key:ear|ask:s].", "hai cái tai"]], vi: "Đây là hai cái tai của mình." },
        { step: 2, pair: ["This is", "These are"], mark: "→", vi: "Một vật → nhiều vật.", say: "This is. These are." },
        { step: 3, images: [img("one-ear"), img("two-ears")], top: "Add s", line: "[plain:one] [key:ear]", line2: "[plain:two] [key:ear|ask:s]", vi: "Một cái tai → hai cái tai: thêm s." },
        { step: 3, images: [img("one-arm"), img("two-arms")], top: "Add s", line: "[plain:one] [key:arm]", line2: "[plain:two] [key:arm|ask:s]", vi: "Một cánh tay → hai cánh tay: thêm s." },
        { step: 3, bad: "two leg", line: "[plain:two] [key:leg|ask:s]", vi: "Hai cái chân → legs." },
        { step: 4, bad: "This are my ears.", line: "[who:These] [be:are] [plain:my] [key:ears].", vi: "ears có s → These are." },
        { step: 4, bad: "These is my nose.", line: "[who:This] [be:is] [plain:my] [key:nose].", vi: "Một cái mũi → This is." },
        { step: 2, image: img("legs"), ask: { q: "[who:This is] [plain:or] [who:These are]? [plain:… my legs.]", a: "[who:These] [be:are] [plain:my] [key:legs]." }, vi: "This is hay These are?", aVi: "Đây là hai cái chân của mình." },
        { step: 1, image: img("nose"), ask: { q: "[who:This is] [plain:or] [who:These are]? [plain:… my nose.]", a: "[who:This] [be:is] [plain:my] [key:nose]." }, vi: "This is hay These are?", aVi: "Đây là cái mũi của mình." },
      ] },
      builder: {
        how: "Pick a body part and one or two. The glass child lights up. Tap the line to hear it.", howVi: "Chọn bộ phận cơ thể và một hay hai. Bạn nhỏ bằng kính sẽ sáng lên. Chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a body part", labelVi: "Chọn bộ phận cơ thể", options: PARTS.map(([one, , , , pic]) => ({ label: one, image: img(pic) })) },
          { label: "One or two?", labelVi: "Một hay hai?", options: [{ label: "One" }, { label: "Two" }] },
        ],
        rows: PARTS.flatMap(([one, , v1, v2, pic], i) => [
          { pick: [i, 0], q: `[who:This] [be:is] [plain:my] [key:${one}].`, qVi: `Đây là ${v1} của mình.`, image: img(pic), tag: "one" },
          { pick: [i, 1], q: `[who:These] [be:are] [plain:my] [key:${one}|ask:s].`, qVi: `Đây là ${v2} của mình.`, image: img(pic), tag: "two" },
        ]),
        legend: [["who", "This / These"], ["be", "is / are"], ["key", "body part"], ["ask", "s: more than one"]],
        askLabel: "Say", askLabelVi: "Nói",
      },
      oops: { wrong: "These are my ear.", right: "These are my ears.", tip: "These are: add s to the body part.", tipVi: "These are thì bộ phận cơ thể phải thêm s." },
    },

    /* ---------- Lesson 3 · Song and words (page 26) ---------- */
    {
      id: "3", title: "Ten fingers on my hands", titleVi: "Mười ngón tay trên bàn tay em", sub: "Point, sing and count: fingers, hands, eyes, eyebrows, shoulders.", subVi: "Chỉ, hát và đếm: ngón tay, bàn tay, mắt, lông mày, vai.",
      stop: img("song-1"), page: 26, cols: 3,
      words: [
        w("fingers", "các ngón tay", "fingers", "These are my fingers.", "Đây là các ngón tay của mình.", { tag: "amber", zoom: [50, 35, 2.3] }),
        w("hands", "hai bàn tay", "hands", "These are my hands.", "Đây là hai bàn tay của mình.", { tag: "ruby", zoom: [35, 50, 2.0] }),
        w("eyes", "hai con mắt", "eyes", "These are my eyes.", "Đây là hai con mắt của mình.", { tag: "cobalt", zoom: [50, 48, 2.6] }),
        w("eyebrows", "hai hàng lông mày", "eyebrows", "These are my eyebrows.", "Đây là hai hàng lông mày của mình.", { tag: "violet", zoom: [50, 38, 2.6] }),
        w("shoulders", "hai bờ vai", "shoulders", "These are my shoulders.", "Đây là hai bờ vai của mình.", { tag: "mint", zoom: [50, 45, 1.9] }),
      ],
      song: {
        title: "Ten fingers on my hands", titleVi: "Mười ngón tay trên bàn tay em", page: 26, image: img("song-1"),
        note: "Sing the song from Student Book page 26 with the book’s audio. Tap each word when you hear it.", noteVi: "Hát bài hát ở Sách học sinh trang 26 cùng băng của sách. Chạm vào từ khi em nghe thấy.",
        listenFor: ["fingers", "hands", "eyes", "eyebrows", "shoulders"],
        source: "The book’s song is named by its title only; its words are not copied here.",
      },
      rhyme: {
        title: "Point and say", titleVi: "Chỉ và nói", image: img("song-2"),
        source: "Our own action rhyme with the lesson’s words (not the book’s song).", sourceVi: "Bài vè hành động tự viết với các từ của bài (không phải bài hát trong sách).",
        lines: [
          ["These are my eyes. Blink, blink, blink!", "Đây là hai con mắt. Chớp, chớp, chớp!", "eyes"],
          ["These are my eyebrows. Up, up, up!", "Đây là hai hàng lông mày. Nhướn, nhướn, nhướn!", "eyebrows"],
          ["These are my shoulders. Up and down!", "Đây là hai bờ vai. Lên rồi xuống!", "shoulders"],
          ["These are my hands. Clap, clap, clap!", "Đây là hai bàn tay. Vỗ, vỗ, vỗ!", "hands"],
          ["These are my fingers. One to ten!", "Đây là các ngón tay. Từ một đến mười!", "fingers"],
        ],
      },
      grammar: { title: "These are my eyes.", titleVi: "Đây là hai con mắt của mình.", steps: [
        { step: "Step 1 · Two · Hai", title: "These are my eyes.", titleVi: "Đây là hai con mắt của mình.", formula: "These are + my + thing + s.",
          arrows: [["eye", "eyes", "Hai con mắt → thêm s."], ["These are my eye.", "These are my eyes.", "These are → từ luôn có s."]], fix: [1],
          en: "Two eyes, two hands: These are.", vi: "Hai mắt, hai tay: dùng These are.", image: img("eyes"),
          examples: [["These are my eyes.", "Đây là hai con mắt của mình."], ["These are my shoulders.", "Đây là hai bờ vai của mình."]] },
        { step: "Step 2 · Count · Đếm", title: "ten fingers", titleVi: "mười ngón tay", formula: "number + thing + s",
          arrows: [["one finger", "ten fingers", "Mười ngón → thêm s."], ["two hand", "two hands", "Hai bàn tay → hands."]], fix: [1],
          en: "Count, then add s.", vi: "Đếm xong thì thêm s.", images: [img("hands"), img("fingers")],
          examples: [["two hands", "hai bàn tay"], ["ten fingers", "mười ngón tay"]] },
        { step: "Step 3 · Where · Ở đâu", title: "ten fingers on my hands", titleVi: "mười ngón tay trên bàn tay em", formula: "thing + on + my + place",
          arrows: [["ten fingers", "ten fingers on my hands", "Ngón tay ở đâu? → on my hands."], ["eyebrows", "eyebrows on my face", "Lông mày ở đâu? → on my face."]],
          en: "Say where with on my.", vi: "Nói ở đâu bằng on my.", image: img("song-1"),
          examples: [["ten fingers on my hands", "mười ngón tay trên bàn tay em"], ["two eyebrows on my face", "hai hàng lông mày trên mặt em"]] },
      ], slides: [
        { step: 1, image: img("eyes"), top: "Two eyes", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:my]", "của mình"], ["[key:eye|ask:s].", "hai con mắt"]], vi: "Đây là hai con mắt của mình." },
        { step: 1, image: img("eyebrows"), top: "Two", line: "[who:These] [be:are] [plain:my] [key:eyebrow|ask:s].", vi: "Đây là hai hàng lông mày của mình." },
        { step: 1, bad: "These are my eye.", line: "[who:These] [be:are] [plain:my] [key:eye|ask:s].", vi: "These are → thêm s." },
        { step: 2, images: [img("hands"), img("fingers")], top: "Count", line: "[plain:two] [key:hand|ask:s]", line2: "[plain:ten] [key:finger|ask:s]", vi: "Hai bàn tay, mười ngón tay." },
        { step: 3, image: img("song-1"), top: "Where?", build: [["[plain:ten]", "mười"], ["[key:fingers]", "ngón tay"], ["[be:on]", "trên"], ["[who:my hands]", "bàn tay em"]], vi: "Mười ngón tay trên bàn tay em." },
        { step: 1, image: img("shoulders"), ask: { q: "[ask:What] [be:are] [who:these]?", a: "[who:These] [be:are] [plain:my] [key:shoulders]." }, vi: "Đây là những gì?", aVi: "Đây là hai bờ vai của mình." },
        { step: 2, image: img("fingers"), ask: { q: "[ask:How many] [key:fingers]?", a: "[plain:ten] [key:finger|ask:s]" }, vi: "Có bao nhiêu ngón tay?", aVi: "Mười ngón tay." },
      ] },
      oops: { wrong: "ten finger", right: "ten fingers", tip: "Ten of them: add s.", tipVi: "Mười cái thì thêm s." },
    },

    /* ---------- Lesson 4 · Phonics: I, J, K, L (page 27) ---------- */
    {
      id: "4", title: "Ink, jelly, kite, lion", titleVi: "Mực, thạch, diều, sư tử", sub: "Four letters, four sounds: I, J, K, L.", subVi: "Bốn chữ cái, bốn âm: I, J, K, L.",
      stop: img("chant"), page: 27, cols: 4,
      words: [
        w("ink", "mực", "ink", "i, i, ink!", "i, i, mực!", { tag: "cobalt", letter: "I", zoom: [50, 55, 2.4] }),
        w("jelly", "thạch", "jelly", "j, j, jelly!", "j, j, thạch!", { tag: "ruby", letter: "J", zoom: [50, 50, 2.2] }),
        w("kite", "con diều", "kite", "k, k, kite!", "k, k, con diều!", { tag: "amber", letter: "K", zoom: [50, 35, 2.2] }),
        w("lion", "sư tử", "lion", "l, l, lion!", "l, l, sư tử!", { tag: "mint", letter: "L", zoom: [50, 40, 2.4] }),
      ],
      chant: {
        title: "I, J, K, L", titleVi: "I, J, K, L", image: img("chant"),
        lines: [["I is for ink. i, i, ink!", "I là ink (mực). i, i, ink!"], ["J is for jelly. j, j, jelly!", "J là jelly (thạch). j, j, jelly!"],
          ["K is for kite. k, k, kite!", "K là kite (con diều). k, k, kite!"], ["L is for lion. l, l, lion!", "L là lion (sư tử). l, l, lion!"],
          ["Look! A lion with a kite!", "Nhìn kìa! Một chú sư tử với con diều!"]],
        find: "Say the chant. Tap each picture word: ink, jelly, kite, lion.", findVi: "Đọc bài vè. Chạm vào các từ có hình: ink, jelly, kite, lion.",
        note: "Our own chant with the lesson’s letters and words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các chữ cái và từ của bài.",
      },
      sort: {
        title: "Which letter?", titleVi: "Chữ cái nào?", how: "Tap a picture, then tap its first letter.", howVi: "Chạm vào một hình, rồi chạm vào chữ cái đầu của nó.",
        bins: [["I i", "chữ I"], ["J j", "chữ J"], ["K k", "chữ K"], ["L l", "chữ L"]],
        items: [["lion", "lion", 3], ["ink", "ink", 0], ["kite", "kite", 2], ["jelly", "jelly", 1], ["legs", "legs", 3]],
      },
      grammar: { title: "The letters I, J, K, L", titleVi: "Các chữ cái I, J, K, L", steps: [
        { step: "Step 1 · I and J · I và J", title: "i: ink, j: jelly", titleVi: "i: mực, j: thạch", formula: "letter + sound → word",
          arrows: [["i", "ink", "i đọc /ɪ/ như trong ink."], ["j", "jelly", "j đọc /dʒ/ như trong jelly."]],
          en: "Say the sound, then the word.", vi: "Đọc âm trước, rồi đọc từ.", images: [img("ink"), img("jelly")],
          examples: [["i, i, ink!", "i, i, mực!"], ["j, j, jelly!", "j, j, thạch!"]] },
        { step: "Step 2 · K and L · K và L", title: "k: kite, l: lion", titleVi: "k: con diều, l: sư tử", formula: "letter + sound → word",
          arrows: [["k", "kite", "k đọc /k/ như trong kite."], ["l", "lion", "l đọc /l/ như trong lion."], ["l", "legs", "legs cũng bắt đầu bằng l."]],
          en: "k and l start these words.", vi: "k và l đứng đầu các từ này.", images: [img("kite"), img("lion")],
          examples: [["k, k, kite!", "k, k, con diều!"], ["l, l, lion!", "l, l, sư tử!"]] },
        { step: "Step 3 · Big and small · Hoa và thường", title: "I i, J j, K k, L l", titleVi: "chữ hoa và chữ thường", formula: "big letter + small letter",
          arrows: [["I", "i", "Chữ hoa I, chữ thường i."], ["J", "j", "Chữ hoa J, chữ thường j."], ["K", "k", "Chữ hoa K, chữ thường k."], ["L", "l", "Chữ hoa L, chữ thường l."]],
          en: "Each letter has a big and a small shape.", vi: "Mỗi chữ cái có chữ hoa và chữ thường.", images: [img("ink"), img("kite"), img("lion")],
          examples: [["I is for ink.", "I là ink."], ["L is for lion.", "L là lion."]] },
      ], slides: [
        { step: 1, image: img("ink"), top: "i", build: [["[key:i]", "âm i"], ["[key:i|plain:nk]", "ink: mực"]], vi: "i, i, ink!" },
        { step: 1, image: img("jelly"), top: "j", build: [["[key:j]", "âm j"], ["[key:j|plain:elly]", "jelly: thạch"]], vi: "j, j, jelly!" },
        { step: 2, image: img("kite"), top: "k", build: [["[key:k]", "âm k"], ["[key:k|plain:ite]", "kite: con diều"]], vi: "k, k, kite!" },
        { step: 2, image: img("lion"), top: "l", build: [["[key:l]", "âm l"], ["[key:l|plain:ion]", "lion: sư tử"]], vi: "l, l, lion!" },
        { step: 2, image: img("legs"), top: "l", line: "[key:l|plain:egs]", vi: "legs cũng bắt đầu bằng l." },
        { step: 3, pair: ["L", "l"], vi: "Chữ hoa L và chữ thường l.", say: "Big L. Small l." },
        { step: 3, pair: ["J", "j"], vi: "Chữ hoa J và chữ thường j.", say: "Big J. Small j." },
        { step: 1, image: img("ink"), ask: { q: "[plain:_ nk]", a: "[key:i|plain:nk]" }, vi: "Chữ nào ở đầu từ mực?", aVi: "ink: mực." },
        { step: 2, image: img("kite"), ask: { q: "[plain:_ ite]", a: "[key:k|plain:ite]" }, vi: "Chữ nào ở đầu từ con diều?", aVi: "kite: con diều." },
      ] },
      oops: { right: "I ink · J jelly · K kite · L lion", rightVi: "I mực · J thạch · K diều · L sư tử", tip: "Say the sound first: i, j, k, l.", tipVi: "Đọc âm trước: i, j, k, l." },
    },

    /* ---------- Lesson 5 · Reading (page 28) ---------- */
    {
      id: "5", title: "Make a paper lion", titleVi: "Làm chú sư tử bằng giấy", sub: "Read the picture steps and make a lion.", subVi: "Đọc các bước có hình và làm một chú sư tử.",
      stop: img("paper-lion"), page: 28, cols: 4,
      words: [
        w("paper plate", "đĩa giấy", "paper-plate", "This is a paper plate.", "Đây là một cái đĩa giấy.", { tag: "amber", zoom: [50, 50, 1.8] }),
        w("draw", "vẽ", "draw", "Draw two eyes.", "Vẽ hai con mắt.", { tag: "cobalt", zoom: [55, 45, 2.2] }),
        w("cut", "cắt", "cut", "Cut two ears.", "Cắt hai cái tai.", { tag: "ruby", zoom: [45, 50, 2.2] }),
        w("stick", "dán", "stick", "Stick the ears on the face.", "Dán hai cái tai lên mặt.", { tag: "mint", zoom: [50, 45, 2.2] }),
      ],
      reading: {
        title: "Make a paper lion", titleVi: "Làm chú sư tử bằng giấy", image: img("paper-lion"),
        intro: ["Follow the pictures. Make a lion!", "Làm theo các hình. Cùng làm một chú sư tử nào!"],
        before: ["What do you need?", "Em cần những gì?"],
        need: [["paper plate", "đĩa giấy", "paper-plate"], ["crayons", "bút sáp", "draw"], ["scissors", "cái kéo", "cut"], ["glue", "hồ dán", "stick"]],
        parts: [
          { name: "Step 1", image: img("lion-step-1"), en: "Take a paper plate. This is the lion’s face.", vi: "Lấy một cái đĩa giấy. Đây là khuôn mặt sư tử.", key: "paper plate" },
          { name: "Step 2", image: img("lion-step-2"), en: "Draw two eyes and a big nose.", vi: "Vẽ hai con mắt và một cái mũi to.", key: "two eyes" },
          { name: "Step 3", image: img("lion-step-3"), en: "Cut two ears. Stick the ears on the face.", vi: "Cắt hai cái tai. Dán hai cái tai lên mặt.", key: "two ears" },
          { name: "Step 4", image: img("lion-step-4"), en: "Cut four legs. Stick the legs on the plate.", vi: "Cắt bốn cái chân. Dán các chân lên đĩa.", key: "four legs" },
          { name: "Step 5", image: img("lion-step-5"), en: "Look! This is my lion. Roar!", vi: "Nhìn này! Đây là chú sư tử của mình. Gừm!", key: "This is my lion" },
        ],
        source: "Lesson 5 reading: our own picture steps with the unit’s words (the book’s text is not copied here).", sourceVi: "Bài đọc tự viết với các từ của bài.",
      },
      grammar: { title: "Draw … Cut … Stick …", titleVi: "Vẽ … Cắt … Dán …", steps: [
        { step: "Step 1 · Do it · Làm đi", title: "Draw two eyes.", titleVi: "Vẽ hai con mắt.", formula: "action + how many + thing + s.",
          arrows: [["draw", "Draw two eyes.", "Câu hướng dẫn bắt đầu bằng động từ."], ["two eye", "two eyes", "Hai → thêm s."]], fix: [1],
          en: "Start with the action word.", vi: "Bắt đầu bằng từ chỉ hành động.", image: img("lion-step-2"),
          examples: [["Draw two eyes and a big nose.", "Vẽ hai con mắt và một cái mũi to."], ["Cut four legs.", "Cắt bốn cái chân."]] },
        { step: "Step 2 · Where · Ở đâu", title: "Stick the ears on the face.", titleVi: "Dán hai cái tai lên mặt.", formula: "Stick + the + thing + on + the + place.",
          arrows: [["Stick the ears.", "Stick the ears on the face.", "Dán ở đâu → on the face."], ["ears", "the ears", "Những cái tai vừa cắt → the ears."]],
          en: "Say where with on.", vi: "Nói ở đâu bằng on.", image: img("lion-step-3"),
          examples: [["Stick the ears on the face.", "Dán hai cái tai lên mặt."], ["Stick the legs on the plate.", "Dán các chân lên đĩa."]] },
        { step: "Step 3 · Show it · Khoe", title: "Look! This is my lion.", titleVi: "Nhìn này! Đây là chú sư tử của mình.", formula: "Look! + This is + my + thing.",
          arrows: [["a lion", "my lion", "Sư tử em làm → my lion."], ["This is my lion.", "Look! This is my lion.", "Muốn khoe → nói Look! trước."]],
          en: "Show what you made.", vi: "Khoe thứ em đã làm.", image: img("lion-step-5"),
          examples: [["Look! This is my lion. Roar!", "Nhìn này! Đây là chú sư tử của mình. Gừm!"]] },
      ], slides: [
        { step: 1, image: img("lion-step-2"), top: "Draw", build: [["[be:Draw]", "vẽ"], ["[plain:two]", "hai"], ["[key:eye|ask:s]", "con mắt"], ["[plain:and a big nose].", "và một cái mũi to"]], vi: "Vẽ hai con mắt và một cái mũi to." },
        { step: 1, image: img("lion-step-4"), top: "Cut", line: "[be:Cut] [plain:four] [key:leg|ask:s].", vi: "Cắt bốn cái chân." },
        { step: 2, image: img("lion-step-3"), top: "Stick", build: [["[be:Stick]", "dán"], ["[key:the ears]", "hai cái tai"], ["[who:on]", "lên"], ["[plain:the face].", "mặt"]], vi: "Dán hai cái tai lên mặt." },
        { step: 3, image: img("lion-step-5"), top: "Look!", build: [["[ask:Look!]", "nhìn này"], ["[who:This] [be:is]", "đây là"], ["[plain:my]", "của mình"], ["[key:lion].", "chú sư tử"]], vi: "Nhìn này! Đây là chú sư tử của mình." },
        { step: 1, bad: "Draw two eye.", line: "[be:Draw] [plain:two] [key:eye|ask:s].", vi: "Hai con mắt → eyes." },
        { step: 2, image: img("lion-step-3"), ask: { q: "[be:Stick] [key:the ears] [who:…] [plain:the face].", a: "[be:Stick] [key:the ears] [who:on] [plain:the face]." }, vi: "Dán hai cái tai … mặt.", aVi: "Dán hai cái tai lên mặt." },
        { step: 1, image: img("lion-step-4"), ask: { q: "[ask:What] [be:do] [plain:you] [be:cut]?", a: "[be:Cut] [plain:four] [key:legs]." }, vi: "Em cắt gì?", aVi: "Cắt bốn cái chân." },
      ] },
      oops: { wrong: "Stick the ears the face.", right: "Stick the ears on the face.", tip: "Say where: on the face.", tipVi: "Nói ở đâu: on the face." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 29) ---------- */
    {
      id: "6", title: "Who am I?", titleVi: "Mình là ai?", sub: "Listen to the animals, then write whole sentences about you.", subVi: "Nghe các con vật nói, rồi viết câu hoàn chỉnh về em.",
      stop: img("riddle"), page: 29, cols: 3,
      words: [
        w("elephant", "con voi", "elephant", "This is my nose. It’s long.", "Đây là cái mũi của mình. Nó dài.", { tag: "violet", zoom: [40, 55, 2.2] }),
        w("rabbit", "con thỏ", "rabbit", "These are my ears. They’re long.", "Đây là hai cái tai của mình. Chúng dài.", { tag: "ruby", zoom: [50, 25, 2.4] }),
        w("giraffe", "con hươu cao cổ", "giraffe", "These are my legs. They’re long.", "Đây là các cái chân của mình. Chúng dài.", { tag: "amber", zoom: [50, 75, 2.0] }),
        w("monkey", "con khỉ", "monkey", "These are my arms. They’re long.", "Đây là hai cánh tay của mình. Chúng dài.", { tag: "mint", zoom: [35, 45, 2.2] }),
        w("big", "to", "big", "These are my ears. They’re big.", "Đây là hai cái tai của mình. Chúng to.", { tag: "cobalt", zoom: [30, 40, 2.0] }),
        w("long", "dài", "long", "This is my nose. It’s long.", "Đây là cái mũi của mình. Nó dài.", { tag: "violet", zoom: [50, 60, 2.0] }),
      ],
      listen: {
        title: "Listen: who am I?", titleVi: "Nghe: mình là ai?", image: img("riddle"),
        how: "Tap a window to hear an animal. Then pick the animal.", howVi: "Chạm vào ô cửa để nghe một con vật. Rồi chọn con vật đó.",
        items: [
          { answer: "elephant", vi: "con voi", image: img("elephant"), line: "This is my nose. It’s long. These are my ears. They’re big. Who am I?", lineVi: "Đây là cái mũi của mình. Nó dài. Đây là hai cái tai của mình. Chúng to. Mình là ai?", reply: "You’re an elephant!" },
          { answer: "rabbit", vi: "con thỏ", image: img("rabbit"), line: "These are my ears. They’re long. This is my nose. It’s small. Who am I?", lineVi: "Đây là hai cái tai của mình. Chúng dài. Đây là cái mũi của mình. Nó nhỏ. Mình là ai?", reply: "You’re a rabbit!" },
          { answer: "giraffe", vi: "con hươu cao cổ", image: img("giraffe"), line: "These are my legs. They’re long. Look at me! Who am I?", lineVi: "Đây là các cái chân của mình. Chúng dài. Nhìn mình này! Mình là ai?", reply: "You’re a giraffe!" },
          { answer: "monkey", vi: "con khỉ", image: img("monkey"), line: "These are my arms. They’re long. These are my hands. Who am I?", lineVi: "Đây là hai cánh tay của mình. Chúng dài. Đây là hai bàn tay của mình. Mình là ai?", reply: "You’re a monkey!" },
          { answer: "lion", vi: "sư tử", image: img("lion"), line: "This is my face. It’s big. These are my ears. They’re small. Who am I?", lineVi: "Đây là khuôn mặt của mình. Nó to. Đây là hai cái tai của mình. Chúng nhỏ. Mình là ai?", reply: "You’re a lion!" },
        ],
        note: "Our own listening lines built from the unit’s words (the book’s recording is not copied here).", noteVi: "Lời nghe tự viết với các từ của bài.",
      },
      writing: {
        title: "My body", titleVi: "Cơ thể của em", image: img("my-body"),
        how: "Tap the whole sentence: a big letter at the start and a full stop at the end.", howVi: "Chạm vào câu hoàn chỉnh: chữ hoa ở đầu và dấu chấm ở cuối.",
        pairs: [
          [["This is my nose.", true], ["this is my nose", false]],
          [["These are my", false], ["These are my legs.", true]],
          [["these are my eyes", false], ["These are my eyes.", true]],
          [["This is my face.", true], ["This is my", false]],
        ],
        one: [["nose", "cái mũi"], ["face", "khuôn mặt"]],
        many: [["eyes", "hai con mắt"], ["ears", "hai cái tai"], ["arms", "hai cánh tay"], ["hands", "hai bàn tay"], ["legs", "hai cái chân"], ["fingers", "các ngón tay"]],
        source: "Workbook writing “My body”: write about yourself with This is my … and These are my ….", sourceVi: "Bài viết “Cơ thể của em” trong sách bài tập.",
      },
      speak: { cue: "These are my ears. They’re long. Who am I?", cueVi: "Đây là hai cái tai của mình. Chúng dài. Mình là ai?", reply: "You’re a rabbit!", replyVi: "Bạn là con thỏ!" },
      grammar: { title: "It’s long. They’re big.", titleVi: "Nó dài. Chúng to.", steps: [
        { step: "Step 1 · One · Một", title: "This is my nose. It’s long.", titleVi: "Đây là cái mũi của mình. Nó dài.", formula: "This is + my + part. → It’s + long / big.",
          arrows: [["This is my nose.", "It’s long.", "Nói tiếp về một vật: It’s + từ miêu tả."], ["It is", "It’s", "Viết ngắn: It’s."]],
          en: "One thing: It’s.", vi: "Một vật: dùng It’s.", image: img("elephant"),
          examples: [["This is my nose. It’s long.", "Đây là cái mũi của mình. Nó dài."], ["This is my face. It’s big.", "Đây là khuôn mặt của mình. Nó to."]] },
        { step: "Step 2 · Two · Hai", title: "These are my ears. They’re big.", titleVi: "Đây là hai cái tai của mình. Chúng to.", formula: "These are + my + parts. → They’re + big / long.",
          arrows: [["These are my ears.", "They’re big.", "Nói tiếp về nhiều vật: They’re."], ["They are", "They’re", "Viết ngắn: They’re."]],
          en: "Two or more: They’re.", vi: "Nhiều vật: dùng They’re.", image: img("big"),
          examples: [["These are my ears. They’re big.", "Đây là hai cái tai của mình. Chúng to."], ["These are my legs. They’re long.", "Đây là các cái chân của mình. Chúng dài."]] },
        { step: "Step 3 · Guess · Đoán", title: "Who am I? You’re a rabbit!", titleVi: "Mình là ai? Bạn là con thỏ!", formula: "Who am I? → You’re + a / an + animal!",
          arrows: [["You are", "You’re", "Viết ngắn: You’re."], ["elephant", "an elephant", "Từ bắt đầu bằng e → an."]],
          en: "Guess the animal.", vi: "Đoán con vật.", images: [img("rabbit"), img("elephant")],
          examples: [["Who am I?", "Mình là ai?"], ["You’re a rabbit!", "Bạn là con thỏ!"], ["You’re an elephant!", "Bạn là con voi!"]] },
        { step: "Step 4 · Write · Viết", title: "This is my nose.", titleVi: "Câu hoàn chỉnh", formula: "Big letter + words + full stop.",
          arrows: [["this is my nose", "This is my nose.", "Câu bắt đầu bằng chữ hoa, cuối câu có dấu chấm."], ["These are my", "These are my legs.", "Câu phải đủ ý, không bỏ dở."]], fix: [0, 1],
          en: "A whole sentence: big letter, full stop.", vi: "Câu hoàn chỉnh: chữ hoa ở đầu, dấu chấm ở cuối.", image: img("my-body"),
          examples: [["This is my face.", "Đây là khuôn mặt của em."], ["These are my hands.", "Đây là hai bàn tay của em."]] },
      ], slides: [
        { step: 1, image: img("elephant"), top: "It’s long", line: "[who:This] [be:is] [plain:my] [key:nose].", build: [["[who:It’s]", "nó"], ["[key:long].", "dài"]], vi: "Đây là cái mũi của mình. Nó dài." },
        { step: 1, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 2, image: img("big"), top: "They’re big", line: "[who:These] [be:are] [plain:my] [key:ears].", build: [["[who:They’re]", "chúng"], ["[key:big].", "to"]], vi: "Đây là hai cái tai của mình. Chúng to." },
        { step: 2, pair: ["They’re", "They are"], vi: "They’re là cách viết ngắn của They are.", say: "They’re. They are." },
        { step: 3, image: img("rabbit"), top: "Guess!", line: "[ask:Who] [be:am] [who:I]?", line2: "[who:You’re] [plain:a] [key:rabbit]!", vi: "Mình là ai? Bạn là con thỏ!" },
        { step: 3, bad: "You’re a elephant!", line: "[who:You’re] [plain:an] [key:elephant]!", vi: "elephant bắt đầu bằng e → an." },
        { step: 4, bad: "this is my nose", line: "[who:This] [be:is] [plain:my] [key:nose].", vi: "Chữ hoa ở đầu, dấu chấm ở cuối." },
        { step: 2, image: img("giraffe"), ask: { q: "[who:These] [be:are] [plain:my] [key:legs]. [plain:…]", a: "[who:They’re] [key:long]." }, vi: "Đây là các cái chân của mình. …", aVi: "Chúng dài." },
        { step: 3, image: img("monkey"), ask: { q: "[who:These] [be:are] [plain:my] [key:arms]. [ask:Who] [be:am] [who:I]?", a: "[who:You’re] [plain:a] [key:monkey]!" }, vi: "Mình là ai?", aVi: "Bạn là con khỉ!" },
      ] },
      oops: { wrong: "these are my legs", right: "These are my legs.", tip: "A big letter first, a full stop at the end.", tipVi: "Chữ hoa ở đầu, dấu chấm ở cuối." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What’s this?", "nose", ["nose", "face", "ears"], "nose"),
    mc("l1-02", "1", "What’s this?", "face", ["arms", "face", "legs"], "face"),
    mc("l1-03", "1", "What are these?", "ears", ["ears", "arms", "legs"], "ears"),
    mc("l1-04", "1", "What are these?", "arms", ["legs", "nose", "arms"], "arms"),
    mc("l1-05", "1", "What are these?", "legs", ["legs", "ears", "face"], "legs"),
    tf("l1-06", "1", "Rosy is first at the face paint.", "True", "story-1"),
    tf("l1-07", "1", "Tim is a butterfly.", "False", "story-2", { hint: "Tim says: I’m a tiger!" }),
    tf("l1-08", "1", "Billy has a red nose.", "True", "story-4"),
    mc("l1-09", "1", "Rosy: Look! This is my ___. I’m a butterfly!", "face", ["face", "legs", "arms"], "story-2"),
    mc("l1-10", "1", "Tim: These are my ___. Grr!", "arms", ["arms", "nose", "face"], "story-2"),
    mc("l1-11", "1", "Billy: Paint my legs, ___!", "please", ["please", "Grr", "Meow"], "story-3"),
    mc("l1-12", "1", "Whose nose is red?", "Billy’s", ["Billy’s", "Rosy’s", "Tim’s"], "story-4"),
    mc("l1-13", "1", "Billy: Ha ha! This is my ___!", "nose", ["nose", "ears", "legs"], "story-4"),
    sc("l1-14", "1", "These are my ears."),
    bl("l1-15", "1", "This is my ___. (cái mũi)", "nose", ["nose"], "nose"),

    /* Lesson 2 */
    mc("l2-01", "2", "___ my nose.", "This is", ["This is", "These are", "This are"], "nose"),
    mc("l2-02", "2", "___ my ears.", "These are", ["These are", "This is", "These is"], "ears"),
    mc("l2-03", "2", "___ my face.", "This is", ["This is", "These are", "These is"], "face"),
    mc("l2-04", "2", "___ my legs.", "These are", ["This is", "These are", "This are"], "legs"),
    mc("l2-05", "2", "one arm, two ___", "arms", ["arms", "arm", "an arm"], "two-arms"),
    mc("l2-06", "2", "one ear, two ___", "ears", ["ear", "ears", "an ear"], "two-ears"),
    mc("l2-07", "2", "These are my ___.", "eyes", ["eyes", "eye", "nose"], "eyes"),
    mc("l2-08", "2", "This is my ___.", "arm", ["arm", "arms", "legs"], "one-arm"),
    tf("l2-09", "2", "We say These are my ears.", "True", "these-are"),
    tf("l2-10", "2", "We say This are my nose.", "False", "this-is", { hint: "One nose: This is my nose." }),
    mc("l2-11", "2", "Which one is right?", "These are my legs.", ["These are my legs.", "This is my legs.", "These are my leg."], "legs"),
    mc("l2-12", "2", "Which one is right?", "This is my nose.", ["This is my nose.", "These are my nose.", "This are my nose."], "nose"),
    bl("l2-13", "2", "one leg, two ___", "legs", ["legs"], "legs"),
    sc("l2-14", "2", "This is my face."),
    sc("l2-15", "2", "These are my arms."),

    /* Lesson 3 */
    mc("l3-01", "3", "What are these?", "fingers", ["fingers", "hands", "arms"], "fingers"),
    mc("l3-02", "3", "What are these?", "hands", ["hands", "fingers", "legs"], "hands"),
    mc("l3-03", "3", "What are these?", "eyes", ["ears", "eyes", "eyebrows"], "eyes"),
    mc("l3-04", "3", "What are these?", "eyebrows", ["eyebrows", "eyes", "shoulders"], "eyebrows"),
    mc("l3-05", "3", "What are these?", "shoulders", ["arms", "shoulders", "hands"], "shoulders"),
    mc("l3-06", "3", "The song is “Ten ___ on my hands”.", "fingers", ["fingers", "eyes", "shoulders"], "song-1"),
    mc("l3-07", "3", "Rhyme: These are my ___. Clap, clap, clap!", "hands", ["hands", "eyes", "eyebrows"], "song-2"),
    mc("l3-08", "3", "Rhyme: These are my eyes. ___, blink, blink!", "Blink", ["Blink", "Clap", "Up"], "eyes"),
    mc("l3-09", "3", "How many fingers?", "ten", ["ten", "two", "four"], "fingers"),
    mc("l3-10", "3", "Which one is right?", "These are my eyebrows.", ["These are my eyebrows.", "These are my eyebrow.", "This is my eyebrows."], "eyebrows"),
    tf("l3-11", "3", "We have two shoulders.", "True", "shoulders"),
    tf("l3-12", "3", "We say ten finger.", "False", "fingers", { hint: "Ten of them: add s. ten fingers" }),
    bl("l3-13", "3", "These are my ___. (hai bàn tay)", "hands", ["hands"], "hands"),
    sc("l3-14", "3", "These are my shoulders."),

    /* Lesson 4 */
    mc("l4-01", "4", "What’s this?", "ink", ["ink", "kite", "lion"], "ink"),
    mc("l4-02", "4", "What’s this?", "jelly", ["jelly", "ink", "kite"], "jelly"),
    mc("l4-03", "4", "What’s this?", "kite", ["lion", "kite", "jelly"], "kite"),
    mc("l4-04", "4", "What’s this?", "lion", ["lion", "ink", "kite"], "lion"),
    mc("l4-05", "4", "_ ion", "l", ["l", "k", "j"], "lion"),
    mc("l4-06", "4", "_ elly", "j", ["j", "i", "l"], "jelly"),
    mc("l4-07", "4", "_ ite", "k", ["k", "l", "i"], "kite"),
    mc("l4-08", "4", "_ nk", "i", ["i", "j", "k"], "ink"),
    mc("l4-09", "4", "Which word starts with l?", "legs", ["legs", "arms", "nose"], "legs"),
    tf("l4-10", "4", "kite starts with k.", "True", "kite"),
    tf("l4-11", "4", "jelly starts with i.", "False", "jelly", { hint: "j, j, jelly!" }),
    mc("l4-12", "4", "Chant: K is for ___.", "kite", ["kite", "lion", "ink"], "chant"),
    bl("l4-13", "4", "Type the first letter: _ ion", "l", ["l", "L"], "lion"),
    sc("l4-14", "4", "L is for lion."),

    /* Lesson 5 */
    mc("l5-01", "5", "What’s this?", "paper plate", ["paper plate", "kite", "jelly"], "paper-plate"),
    mc("l5-02", "5", "Step 1: The paper plate is the lion’s ___.", "face", ["face", "nose", "legs"], "lion-step-1"),
    mc("l5-03", "5", "Step 2: Draw two eyes and a big ___.", "nose", ["nose", "kite", "ear"], "lion-step-2"),
    mc("l5-04", "5", "Step 3: Cut two ___.", "ears", ["ears", "eyes", "arms"], "lion-step-3"),
    mc("l5-05", "5", "Step 4: How many legs?", "four", ["four", "two", "ten"], "lion-step-4"),
    mc("l5-06", "5", "Step 5: Look! This is my lion. ___!", "Roar", ["Roar", "Meow", "Blink"], "lion-step-5"),
    tf("l5-07", "5", "You draw the ears.", "False", "lion-step-3", { hint: "Cut two ears. Stick the ears on the face." }),
    tf("l5-08", "5", "You stick the legs on the plate.", "True", "lion-step-4"),
    tf("l5-09", "5", "The lion has two eyes.", "True", "lion-step-2"),
    mc("l5-10", "5", "Stick the ears ___ the face.", "on", ["on", "is", "are"], "lion-step-3"),
    mc("l5-11", "5", "What do you do with scissors?", "cut", ["cut", "draw", "stick"], "cut"),
    mc("l5-12", "5", "What do you do with crayons?", "draw", ["draw", "cut", "stick"], "draw"),
    bl("l5-13", "5", "Look! This is my ___. Roar! (sư tử)", "lion", ["lion"], "paper-lion"),
    sc("l5-14", "5", "Stick the ears on the face."),

    /* Lesson 6 */
    mc("l6-01", "6", "What’s this?", "elephant", ["elephant", "monkey", "rabbit"], "elephant"),
    mc("l6-02", "6", "What’s this?", "rabbit", ["giraffe", "rabbit", "lion"], "rabbit"),
    mc("l6-03", "6", "What’s this?", "giraffe", ["giraffe", "elephant", "monkey"], "giraffe"),
    mc("l6-04", "6", "What’s this?", "monkey", ["monkey", "lion", "rabbit"], "monkey"),
    mc("l6-05", "6", "Listen: This is my nose. It’s long. These are my ears. They’re big. Who am I?", "an elephant", ["an elephant", "a rabbit", "a monkey"], "riddle", { speak: "This is my nose. It’s long. These are my ears. They’re big. Who am I?" }),
    mc("l6-06", "6", "Listen: These are my legs. They’re long. Who am I?", "a giraffe", ["a giraffe", "a lion", "a rabbit"], "riddle", { speak: "These are my legs. They’re long. Who am I?" }),
    mc("l6-07", "6", "These are my ears. ___ big.", "They’re", ["They’re", "It’s", "This is"], "big"),
    mc("l6-08", "6", "This is my nose. ___ long.", "It’s", ["It’s", "They’re", "These are"], "long"),
    mc("l6-09", "6", "Which is a whole sentence?", "These are my hands.", ["These are my hands.", "these are my hands", "These are my"], "hands"),
    mc("l6-10", "6", "Which is a whole sentence?", "This is my face.", ["This is my face.", "this is my face", "This is my"], "face"),
    tf("l6-11", "6", "A sentence starts with a big letter.", "True", "my-body"),
    tf("l6-12", "6", "A rabbit has long ears.", "True", "rabbit"),
    bl("l6-13", "6", "Who am I? You’re ___ elephant! (a / an)", "an", ["an"], "elephant"),
    sc("l6-14", "6", "These are my legs. They’re long."),

    /* mixed */
    mc("mx-01", "mix", "Which one is on your face?", "nose", ["nose", "legs", "shoulders"], "nose"),
    mc("mx-02", "mix", "How many ears?", "two", ["two", "ten", "four"], "two-ears"),
    mc("mx-03", "mix", "___ my eyebrows.", "These are", ["These are", "This is", "This are"], "eyebrows"),
    mc("mx-04", "mix", "Which word starts with k?", "kite", ["kite", "lion", "ink"], "kite"),
    tf("mx-05", "mix", "ink, jelly, kite and lion start with i, j, k and l.", "True", "chant"),
    sc("mx-06", "mix", "This is my nose."),
    bl("mx-07", "mix", "one hand, two ___", "hands", ["hands"], "hands"),
    mc("mx-08", "mix", "Who has a long nose?", "elephant", ["elephant", "rabbit", "lion"], "elephant"),
    mc("mx-09", "mix", "Paint my face, ___.", "please", ["please", "Roar", "They’re"], "story-1"),
    mc("mx-10", "mix", "Which one is right?", "These are my shoulders.", ["These are my shoulders.", "This is my shoulders.", "These are my shoulder."], "shoulders"),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit3-pulse-kingdom", title: "Pulse Kingdom", titleWords: ["Pulse", "Kingdom"], course: "Family and Friends 1, Unit 3",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Pulse Kingdom, a stained-glass castle: each body part owns a tower lancet, and the learner follows body signals from tower to tower, lighting coloured glass",
      navigation: "six pointed lancets on a stone rampart, one per lesson, built of one glass pane per vocabulary item, each pane tinted ruby, amber or cobalt by listening; then the great rose, the bell tower and the courtyard",
      signature: "the glass child: a stained-glass figure whose body panes light up as the child builds This is my … / These are my … (one pane or two); the big review lights the twelve petals of the great rose window",
      fonts: ["Arima", "Lexend"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["dark lead lines between coloured panes", "pointed lancet arches", "round rose windows with petals", "small round signal lamps", "light falling through coloured glass onto the floor"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim and Billy in a bright stained-glass hall of the Pulse Kingdom, coloured light falling on the floor", line: "Follow the body signals: light every window in the kingdom.", lineVi: "Đi theo tín hiệu cơ thể: thắp sáng mọi ô cửa kính trong vương quốc.", start: "Follow the signals", focus: "50% 45%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy in a paper crown, pointing at her nose and smiling", hello: "Hi, I’m Rosy! This is my nose. Let’s follow the signals!", helloVi: "Chào em, mình là Rosy! Đây là cái mũi của mình. Cùng đi theo tín hiệu nào!" },
    lessons,
    final: {
      intro: "The great rose window: every right answer lights one petal.", introVi: "Cửa sổ hoa hồng lớn: mỗi câu đúng thắp sáng một cánh hoa.",
      stop: img("kingdom"),
      summary: [
        { lesson: "This is my nose!", lessonVi: "Đây là cái mũi của mình!", cue: "Paint my face, please.", cueVi: "Mẹ vẽ lên mặt con nhé.", reply: "Ha ha! This is my nose!", replyVi: "Ha ha! Đây là cái mũi của con!", key: "face, nose, ears, arms, legs", keyVi: "mặt, mũi, tai, tay, chân" },
        { lesson: "One nose, two ears", lessonVi: "Một cái mũi, hai cái tai", cue: "This is my nose.", cueVi: "Đây là cái mũi của mình.", reply: "These are my ears.", replyVi: "Đây là hai cái tai của mình.", key: "one: This is · two: These are + s", keyVi: "một: This is · nhiều: These are + s" },
        { lesson: "Ten fingers on my hands", lessonVi: "Mười ngón tay trên bàn tay em", cue: "These are my eyes. Blink, blink, blink!", cueVi: "Đây là hai con mắt. Chớp, chớp, chớp!", reply: "These are my hands. Clap, clap, clap!", replyVi: "Đây là hai bàn tay. Vỗ, vỗ, vỗ!", key: "two hands, ten fingers", keyVi: "đếm xong thì thêm s" },
        { lesson: "Ink, jelly, kite, lion", lessonVi: "Mực, thạch, diều, sư tử", cue: "I is for ink. J is for jelly.", cueVi: "I là mực. J là thạch.", reply: "K is for kite. L is for lion.", replyVi: "K là diều. L là sư tử.", key: "I i · J j · K k · L l", keyVi: "chữ hoa và chữ thường" },
        { lesson: "Make a paper lion", lessonVi: "Làm chú sư tử bằng giấy", cue: "Cut two ears. Stick the ears on the face.", cueVi: "Cắt hai cái tai. Dán lên mặt.", reply: "Look! This is my lion. Roar!", replyVi: "Nhìn này! Đây là chú sư tử của mình. Gừm!", key: "Draw … Cut … Stick … on …", keyVi: "Câu hướng dẫn bắt đầu bằng động từ." },
        { lesson: "Who am I?", lessonVi: "Mình là ai?", cue: "These are my ears. They’re long. Who am I?", cueVi: "Đây là hai cái tai của mình. Chúng dài. Mình là ai?", reply: "You’re a rabbit!", replyVi: "Bạn là con thỏ!", key: "It’s long. They’re big. Big letter, full stop.", keyVi: "Câu hoàn chỉnh: chữ hoa, dấu chấm." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "rose window",
      items: [
        { word: "nose", vi: "cái mũi", image: img("nose") }, { word: "face", vi: "khuôn mặt", image: img("face") }, { word: "ears", vi: "hai cái tai", image: img("ears") },
        { word: "arms", vi: "hai cánh tay", image: img("arms") }, { word: "legs", vi: "hai cái chân", image: img("legs") }, { word: "eyes", vi: "hai con mắt", image: img("eyes") },
        { word: "eyebrows", vi: "hai hàng lông mày", image: img("eyebrows") }, { word: "shoulders", vi: "hai bờ vai", image: img("shoulders") }, { word: "hands", vi: "hai bàn tay", image: img("hands") },
        { word: "fingers", vi: "các ngón tay", image: img("fingers") }, { word: "lion", vi: "sư tử", image: img("lion") }, { word: "elephant", vi: "con voi", image: img("elephant") },
      ],
      board: "{n} of {total} petals lit", boardVi: "Đã thắp {n}/{total} cánh hoa",
      got: "A petal lights up: {word}!", gotVi: "Một cánh hoa sáng lên: {vi}!",
      all: "The great rose window is bright. The whole kingdom is lit!", allVi: "Cửa sổ hoa hồng đã sáng rực. Cả vương quốc bừng sáng!",
      some: "Keep going: answer to light a petal.", someVi: "Tiếp tục nào: trả lời đúng để thắp một cánh hoa.",
      again: "Dim the window and play again", againVi: "Tắt đèn và chơi lại",
      how: "Answer the question. A right answer lights one petal.",
      finish: "The kingdom is lit!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
