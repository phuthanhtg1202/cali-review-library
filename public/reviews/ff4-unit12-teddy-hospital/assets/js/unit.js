/* Holly’s Teddy Hospital, Family and Friends 4 Unit 12 “What’s the matter?” (Student Book pages 96–101).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/ward.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the Student Book pages for this unit could not be read (the Drive copy's text stops at Review 3), so the
   words, grammar, page numbers and lesson goals come from the teacher's own Unit 12 reminder sheets
   (FF4_U12_L1–L6_Reminder). The story, the song note, the healthy-living leaflet, the listening and the writing
   notes are our own short versions, and no song words are copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#1f4729", accent1: "#ffc2a8", accent2: "#c03a4e", accent3: "#f7d76b", accent4: "#5a4ab8", paper: "#f3f7f2", ink: "#132a1a" };

  /* ---------- Lesson 1 story: our own short version ---------- */
  const story = {
    title: "Too many cupcakes!", titleVi: "Nhiều bánh cupcake quá!", right: ["Mom", "Holly"],
    panels: [
      { image: img("story-1"), alt: "At Grandma's birthday party Max eats a third cupcake while Holly frowns at him", lines: [
        ["Max", "These cupcakes are yummy! Can I have one more?", "Bánh cupcake ngon quá! Cho con thêm một cái nữa nhé?"],
        ["Holly", "Max, that’s your fourth cupcake!", "Max, đó là cái bánh thứ tư của em rồi!"]] },
      { image: img("story-2"), alt: "At dinner Max holds his stomach and pushes his plate away; Mom looks worried", lines: [
        ["Mom", "What’s the matter, Max? You aren’t eating your dinner.", "Con bị làm sao thế, Max? Con không ăn tối à."],
        ["Max", "I have a stomachache and a headache.", "Con bị đau bụng và đau đầu."]] },
      { image: img("story-3"), alt: "Max lies on the sofa looking pale; Mom gives him a spoon of medicine", lines: [
        ["Max", "I feel sick, and I feel dizzy.", "Con thấy buồn nôn và chóng mặt."],
        ["Mom", "Take this medicine. Then go to bed.", "Uống thuốc này đi con. Rồi đi ngủ nhé."]] },
      { image: img("story-4"), alt: "The next morning Holly has made a teddy hospital on Max's bed with bandages and a toy doctor's kit", lines: [
        ["Holly", "Welcome to my teddy hospital! Teddy has a cold and a cough.", "Chào mừng đến bệnh viện gấu bông của chị! Gấu Teddy bị cảm và ho."],
        ["Max", "And Bunny has an earache and a sore throat!", "Còn Thỏ thì bị đau tai và đau họng!"]] },
      { image: img("story-5"), alt: "Max sits up in bed, smiling and better, reaching for a cupcake; Holly gives him a glass of water instead", lines: [
        ["Max", "I feel better now. Can I have a cupcake?", "Giờ em thấy khỏe hơn rồi. Em ăn một cái bánh cupcake nhé?"],
        ["Holly", "No! Have some water, Doctor Max!", "Không được! Uống nước đi, bác sĩ Max!"]] },
    ],
  };

  /* ---------- Lesson 2 builder: the illness, then should or shouldn't ---------- */
  const ills = [
    { word: "a cold", vi: "cảm lạnh", image: img("cold"), should: "take medicine", shouldVi: "uống thuốc", shouldImg: img("take-medicine"), not: "play outside", notVi: "chơi ngoài trời", notImg: img("no-outside") },
    { word: "a headache", vi: "đau đầu", image: img("headache"), should: "go to bed", shouldVi: "đi ngủ", shouldImg: img("stay-in-bed"), not: "use the computer", notVi: "dùng máy tính", notImg: img("no-computer") },
    { word: "a stomachache", vi: "đau bụng", image: img("stomachache"), should: "drink some water", shouldVi: "uống chút nước", shouldImg: img("drink-water"), not: "eat lots of cupcakes", notVi: "ăn nhiều bánh cupcake", notImg: img("no-cupcakes") },
    { word: "a sore throat", vi: "đau họng", image: img("sore-throat"), should: "go to the doctor", shouldVi: "đi khám bác sĩ", shouldImg: img("go-doctor"), not: "eat ice cream", notVi: "ăn kem", notImg: img("no-ice-cream") },
  ];
  const adviceRows = [];
  ills.forEach((x, i) => [true, false].forEach((good, j) => adviceRows.push({
    pick: [i, j],
    q: `[who:I] [be:have] [plain:${x.word}].`,
    a: `[who:You] [key:${good ? "should" : "shouldn’t"}] [plain:${good ? x.should : x.not}].`,
    qVi: `Mình bị ${x.vi}.`,
    aVi: `Bạn ${good ? "nên" : "không nên"} ${good ? x.shouldVi : x.notVi}.`,
    image: good ? x.shouldImg : x.notImg, tag: good ? "should" : "shouldn’t",
  })));

  /* ---------- Lesson 3 builder: when Max was one, and when he was four ---------- */
  const ages = [
    { label: "one", image: img("max-baby"), when: "when you were one", whenI: "when I was one", vi: "lúc một tuổi" },
    { label: "four", image: img("max-four"), when: "when you were four", whenI: "when I was four", vi: "lúc bốn tuổi" },
  ];
  const acts = [
    { label: "walk", verb: "walk", vi: "đi bộ", image: img("walk"), can: [true, true] },
    { label: "talk", verb: "talk", vi: "nói", image: img("talk"), can: [false, true] },
    { label: "swim", verb: "swim", vi: "bơi", image: img("swim"), can: [false, true] },
    { label: "read", verb: "read", vi: "đọc", image: img("read"), can: [false, false] },
  ];
  const couldRows = [];
  ages.forEach((g, i) => acts.forEach((x, j) => couldRows.push({
    pick: [i, j],
    q: `[be:Could] [who:you] [key:${x.verb}] [plain:${g.when}]?`,
    a: x.can[i] ? "[plain:Yes,] [who:I] [be:could]." : "[plain:No,] [who:I] [be:couldn’t].",
    qVi: `${g.vi.replace(/^l/, "L")} em có ${x.vi} được không?`,
    aVi: x.can[i] ? "Có, em làm được." : "Không, em chưa làm được.",
    image: x.image, tag: x.can[i] ? "could" : "couldn’t",
  })));

  /* ---------- Lesson 5 reading: our own healthy-living leaflet ---------- */
  const leaflet = {
    title: "How to stay healthy", titleVi: "Cách giữ gìn sức khỏe", image: img("nurse"),
    intro: ["We all want to be fit and healthy. Here are four tips from the school nurse.", "Ai cũng muốn cân đối và khỏe mạnh. Đây là bốn lời khuyên của cô y tá trường."],
    paras: [
      { name: "Tip 1", image: img("tip-exercise"), key: "more energy",
        en: "Get lots of exercise. Walking, swimming and riding a bike make you fit, and they give you more energy.",
        vi: "Hãy tập thể dục nhiều. Đi bộ, bơi và đạp xe giúp em cân đối và cho em thêm năng lượng." },
      { name: "Tip 2", image: img("tip-vegetables"), key: "vegetables every day",
        en: "Eat a healthy diet. Eat fruit and vegetables, like cabbage and carrots, every day.",
        vi: "Ăn uống lành mạnh. Ăn trái cây và rau, như bắp cải và cà rốt, mỗi ngày." },
      { name: "Tip 3", image: img("tip-sugar"), key: "too much sugar",
        en: "Don’t eat lots of candy and chips. They have too much sugar and salt.",
        vi: "Đừng ăn nhiều kẹo và khoai tây chiên. Chúng có quá nhiều đường và muối." },
      { name: "Tip 4", image: img("tip-milk"), key: "bones strong",
        en: "Drink water and milk, and eat sardines. They have lots of calcium. It keeps your teeth and bones strong.",
        vi: "Uống nước và sữa, và ăn cá mòi. Chúng có nhiều canxi. Canxi giữ cho răng và xương chắc khỏe." },
    ],
    ideas: [["exercise", img("tip-exercise")], ["vegetables", img("tip-vegetables")], ["candy", img("tip-sugar")], ["milk", img("tip-milk")]],
    checks: [
      ["Swimming gives you more energy.", "Bơi cho em thêm năng lượng.", true, "they give you more energy"],
      ["You should eat candy every day.", "Em nên ăn kẹo mỗi ngày.", false, "too much sugar and salt"],
      ["Cabbage is a vegetable.", "Bắp cải là một loại rau.", true, "like cabbage and carrots"],
      ["Milk keeps your bones strong.", "Sữa giữ cho xương chắc khỏe.", true, "It keeps your teeth and bones strong"],
    ],
    source: "Our own short leaflet for the reading on Student Book page 100.",
    sourceVi: "Tờ thông tin ngắn do chúng mình viết cho bài đọc trang 100.",
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 96) ---------- */
    {
      id: "1", title: "Feeling ill", titleVi: "Bị ốm", sub: "Nine ways to say you feel ill, and the story of Max and the cupcakes", subVi: "Chín cách nói khi bị ốm và câu chuyện Max với bánh cupcake",
      stop: img("stomachache"), page: 96, cols: 3,
      words: [
        w("a headache", "đau đầu", "headache", "I have a headache.", "Mình bị đau đầu.", { tag: "have", zoom: [50, 35, 2.2] }),
        w("feel sick", "thấy buồn nôn", "feel-sick", "I feel sick.", "Mình thấy buồn nôn.", { tag: "feel", zoom: [50, 40, 2.2] }),
        w("feel dizzy", "thấy chóng mặt", "feel-dizzy", "Max feels dizzy.", "Max thấy chóng mặt.", { tag: "feel", zoom: [50, 35, 2.2] }),
        w("a cold", "cảm lạnh", "cold", "Teddy has a cold.", "Gấu Teddy bị cảm.", { tag: "have", zoom: [50, 40, 2.2] }),
        w("a cough", "ho", "cough", "Holly has a cough.", "Holly bị ho.", { tag: "have", zoom: [50, 40, 2.2] }),
        w("an earache", "đau tai", "earache", "Bunny has an earache.", "Thỏ bị đau tai.", { tag: "have", zoom: [45, 40, 2.4] }),
        w("a stomachache", "đau bụng", "stomachache", "Max has a stomachache.", "Max bị đau bụng.", { tag: "have", zoom: [50, 55, 2.2] }),
        w("a sore throat", "đau họng", "sore-throat", "I have a sore throat.", "Mình bị đau họng.", { tag: "have", zoom: [50, 45, 2.4] }),
        w("take medicine", "uống thuốc", "take-medicine", "Take this medicine, Max.", "Uống thuốc này đi, Max.", { tag: "do", zoom: [55, 45, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s the matter?", titleVi: "Bạn bị làm sao?", formula: "What’s + the matter? → I + have + a + illness.",
          arrows: [["What is the matter?", "What’s the matter?", "What is viết gọn → What’s."], ["I have headache.", "I have a headache.", "Một cơn đau → thêm a."], ["a earache", "an earache", "Từ bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Ask What’s the matter? Answer I have a … .", vi: "Hỏi What’s the matter? Đáp I have a … .", images: [img("story-2"), img("stomachache")],
          examples: [["What’s the matter? I have a headache.", "Bạn bị làm sao? Mình bị đau đầu."], ["I have an earache.", "Mình bị đau tai."]] },
        { step: "Step 2 · Feel · Cảm thấy", title: "I feel sick", titleVi: "Mình thấy buồn nôn", formula: "I + feel + sick / dizzy",
          arrows: [["I have sick.", "I feel sick.", "sick, dizzy đi với feel, không đi với have."], ["I feel", "Max feels", "He / She → feel thêm s."], ["I feel sick. I feel dizzy.", "I feel sick and dizzy.", "Hai cảm giác → nối bằng and."]],
          en: "Say I feel sick or I feel dizzy.", vi: "Nói I feel sick hoặc I feel dizzy.", images: [img("feel-sick"), img("feel-dizzy")],
          examples: [["I feel sick.", "Mình thấy buồn nôn."], ["Max feels dizzy.", "Max thấy chóng mặt."]] },
        { step: "Step 3 · Help · Giúp", title: "Take medicine", titleVi: "Uống thuốc", formula: "Take + medicine. → Then + go to bed.",
          arrows: [["drink medicine", "take medicine", "Uống thuốc → nói take medicine."], ["You take medicine.", "Take this medicine.", "Khuyên ai làm gì → bắt đầu bằng động từ."]],
          en: "Take medicine, then go to bed.", vi: "Uống thuốc rồi đi ngủ.", images: [img("story-3"), img("take-medicine")],
          examples: [["Take this medicine. Then go to bed.", "Uống thuốc này đi. Rồi đi ngủ nhé."], ["I take medicine for my cold.", "Mình uống thuốc trị cảm."]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "Ask", build: [["[ask:What’s]", "là gì"], ["[plain:the matter]?", "vấn đề, chuyện"]], vi: "Bạn bị làm sao?" },
        { step: 1, pair: ["What’s", "What is"], vi: "What’s là cách viết ngắn của What is.", say: "What’s. What is." },
        { step: 1, image: img("headache"), top: "Answer", build: [["[who:I]", "mình"], ["[be:have]", "bị"], ["[key:a headache].", "đau đầu"]], vi: "Mình bị đau đầu." },
        { step: 1, bad: "I have a earache.", line: "[who:I] [be:have] [key:an earache].", vi: "earache bắt đầu bằng e → dùng an." },
        { step: 2, image: img("feel-sick"), top: "Feel", build: [["[who:I]", "mình"], ["[be:feel]", "cảm thấy"], ["[key:sick].", "buồn nôn"]], vi: "Mình thấy buồn nôn." },
        { step: 2, bad: "I have dizzy.", line: "[who:I] [be:feel] [key:dizzy].", vi: "dizzy đi với feel." },
        { step: 2, image: img("feel-dizzy"), line: "[who:Max] [be:feels] [key:dizzy].", vi: "Max thấy chóng mặt." },
        { step: 3, image: img("take-medicine"), top: "Help", build: [["[be:Take]", "uống"], ["[key:this medicine].", "thuốc này"]], line2: "[plain:Then] [be:go] [plain:to bed].", vi: "Uống thuốc này đi. Rồi đi ngủ nhé." },
        { step: 1, image: img("cough"), ask: { q: "[ask:What’s] [plain:the matter]?", a: "[who:I] [be:have] [key:a cough]." }, vi: "Bạn bị làm sao?", aVi: "Mình bị ho." },
        { step: 1, image: img("sore-throat"), ask: { q: "[ask:What’s] [plain:the matter]?", a: "[who:I] [be:have] [key:a sore throat]." }, vi: "Bạn bị làm sao?", aVi: "Mình bị đau họng." },
      ] },
      story,
      oops: { wrong: "I have a earache.", right: "I have an earache.", tip: "earache starts with e, so say an.", tipVi: "earache bắt đầu bằng e nên dùng an." },
    },

    /* ---------- Lesson 2 · Grammar (page 97) ---------- */
    {
      id: "2", title: "You should rest", titleVi: "Bạn nên nghỉ ngơi", sub: "Give advice with should and shouldn’t", subVi: "Cho lời khuyên với should và shouldn’t",
      stop: img("drink-water"), page: 97, cols: 4,
      words: [
        w("drink some water", "uống chút nước", "drink-water", "You should drink some water.", "Bạn nên uống chút nước.", { tag: "should" }),
        w("go to bed", "đi ngủ", "stay-in-bed", "You should go to bed.", "Bạn nên đi ngủ.", { tag: "should" }),
        w("go to the doctor", "đi khám bác sĩ", "go-doctor", "You should go to the doctor.", "Bạn nên đi khám bác sĩ.", { tag: "should" }),
        w("eat lots of cupcakes", "ăn nhiều bánh cupcake", "no-cupcakes", "You shouldn’t eat lots of cupcakes.", "Bạn không nên ăn nhiều bánh cupcake.", { tag: "shouldn’t" }),
        w("play outside", "chơi ngoài trời", "no-outside", "You shouldn’t play outside.", "Bạn không nên chơi ngoài trời.", { tag: "shouldn’t" }),
        w("eat ice cream", "ăn kem", "no-ice-cream", "You shouldn’t eat ice cream.", "Bạn không nên ăn kem.", { tag: "shouldn’t" }),
        w("use the computer", "dùng máy tính", "no-computer", "You shouldn’t use the computer.", "Bạn không nên dùng máy tính.", { tag: "shouldn’t" }),
      ],
      grammar: { title: "should and shouldn’t", titleVi: "should và shouldn’t", steps: [
        { step: "Step 1 · should · Nên", title: "Good for you", titleVi: "Tốt cho bạn", formula: "You + should + verb",
          arrows: [["You drink water.", "You should drink water.", "Khuyên nên làm → thêm should trước động từ."], ["should drinks", "should drink", "Sau should, động từ giữ nguyên."], ["should to drink", "should drink", "Sau should không có to."]],
          en: "Say should + a verb for a good idea.", vi: "Nói should + động từ khi đó là ý tốt.", images: [img("stomachache"), img("drink-water")],
          examples: [["You should drink some water.", "Bạn nên uống chút nước."], ["You should go to the doctor.", "Bạn nên đi khám bác sĩ."]] },
        { step: "Step 2 · shouldn’t · Không nên", title: "Not good for you", titleVi: "Không tốt cho bạn", formula: "You + shouldn’t + verb",
          arrows: [["should not", "shouldn’t", "should not viết gọn → shouldn’t."], ["You should eat cupcakes.", "You shouldn’t eat lots of cupcakes.", "Không tốt → dùng shouldn’t."], ["shouldn’t plays", "shouldn’t play", "Sau shouldn’t, động từ giữ nguyên."]],
          en: "Say shouldn’t + a verb for a bad idea.", vi: "Nói shouldn’t + động từ khi đó là ý không tốt.", images: [img("no-cupcakes"), img("no-outside")],
          examples: [["You shouldn’t eat lots of cupcakes.", "Bạn không nên ăn nhiều bánh cupcake."], ["You shouldn’t play outside.", "Bạn không nên chơi ngoài trời."]] },
        { step: "Step 3 · Advice · Lời khuyên", title: "The illness, then the advice", titleVi: "Nói bệnh, rồi khuyên", formula: "I have + illness. → You + should / shouldn’t + verb.",
          arrows: [["I have an earache.", "You should go to the doctor.", "Nghe bệnh → đưa lời khuyên."], ["Should I go to school?", "No, you shouldn’t.", "Hỏi Should I …? → đáp Yes, you should. / No, you shouldn’t."]],
          en: "Hear the illness. Then say what is good or bad.", vi: "Nghe bệnh. Rồi nói điều nên hay không nên làm.", images: [img("cold"), img("take-medicine")],
          examples: [["I have a cold. You should take medicine.", "Mình bị cảm. Bạn nên uống thuốc."], ["Should I go to school? No, you shouldn’t. You should stay in bed.", "Mình có nên đi học không? Không, bạn nên nằm nghỉ trên giường."]] },
      ], slides: [
        { step: 1, images: [img("stomachache"), img("drink-water")], top: "Good idea", build: [["[who:You]", "bạn"], ["[key:should]", "nên"], ["[be:drink]", "uống"], ["[plain:some water].", "chút nước"]], vi: "Bạn nên uống chút nước." },
        { step: 1, bad: "You should drinks water.", line: "[who:You] [key:should] [be:drink] [plain:water].", vi: "Sau should, động từ không thêm s." },
        { step: 1, image: img("go-doctor"), line: "[who:You] [key:should] [be:go] [plain:to the doctor].", vi: "Bạn nên đi khám bác sĩ." },
        { step: 2, pair: ["shouldn’t", "should not"], vi: "shouldn’t là cách viết ngắn của should not.", say: "shouldn’t. should not." },
        { step: 2, image: img("no-cupcakes"), top: "Bad idea", build: [["[who:You]", "bạn"], ["[key:shouldn’t]", "không nên"], ["[be:eat]", "ăn"], ["[plain:lots of cupcakes].", "nhiều bánh cupcake"]], vi: "Bạn không nên ăn nhiều bánh cupcake." },
        { step: 2, bad: "You shouldn’t to play outside.", line: "[who:You] [key:shouldn’t] [be:play] [plain:outside].", vi: "Sau shouldn’t không có to." },
        { step: 3, images: [img("cold"), img("take-medicine")], top: "Advice", line: "[who:I] [be:have] [plain:a cold].", build: [["[who:You]", "bạn"], ["[key:should]", "nên"], ["[be:take] [plain:medicine].", "uống thuốc"]], vi: "Mình bị cảm. Bạn nên uống thuốc." },
        { step: 3, image: img("stay-in-bed"), line: "[key:Should] [who:I] [be:go] [plain:to school]?", line2: "[plain:No,] [who:you] [key:shouldn’t].", vi: "Mình có nên đi học không? Không, bạn không nên." },
        { step: 2, image: img("no-ice-cream"), top: "Sore throat", ask: { q: "[key:Should] [who:I] [be:eat] [plain:ice cream]?", a: "[plain:No,] [who:you] [key:shouldn’t]." }, vi: "Mình bị đau họng. Mình có nên ăn kem không?", aVi: "Không, bạn không nên." },
        { step: 3, image: img("headache"), top: "Headache", ask: { q: "[ask:What] [key:should] [who:I] [be:do]?", a: "[who:You] [key:should] [be:go] [plain:to bed]." }, vi: "Mình bị đau đầu. Mình nên làm gì?", aVi: "Bạn nên đi ngủ." },
      ] },
      builder: {
        how: "Pick an illness and a good or bad idea, then tap a line to hear the advice.", howVi: "Chọn một bệnh và ý tốt hay không tốt, rồi chạm vào câu để nghe lời khuyên.",
        pickers: [
          { label: "What’s the matter?", labelVi: "Bị làm sao?", options: ills.map((x) => ({ label: x.word, image: x.image })) },
          { label: "Good or bad?", labelVi: "Nên hay không nên?", options: [{ label: "should" }, { label: "shouldn’t" }] },
        ],
        rows: adviceRows,
        legend: [["who", "the person"], ["be", "the verb"], ["key", "should / shouldn’t"], ["plain", "the rest"]],
        askLabel: "Patient", askLabelVi: "Bệnh nhân", answerLabel: "Doctor", answerLabelVi: "Bác sĩ",
      },
      oops: { wrong: "You should to drink some water.", right: "You should drink some water.", tip: "No to after should.", tipVi: "Sau should không có to." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 98) ---------- */
    {
      id: "3", title: "When I was small", titleVi: "Hồi em còn nhỏ", sub: "Say what you could and couldn’t do, and three new health words", subVi: "Nói điều em làm được và chưa làm được, và ba từ mới về sức khỏe",
      stop: img("max-baby"), page: 98, cols: 3,
      words: [
        w("a toothache", "đau răng", "toothache", "I have a toothache.", "Mình bị đau răng.", { tag: "ill" }),
        w("stomach", "bụng, dạ dày", "stomach", "My stomach hurts.", "Bụng mình đau.", { tag: "ill" }),
        w("a temperature", "sốt, nhiệt độ cao", "temperature", "The doctor checks his temperature.", "Bác sĩ đo nhiệt độ cho bạn ấy.", { tag: "ill" }),
        w("walk", "đi bộ", "walk", "Max could walk when he was one.", "Max biết đi lúc một tuổi.", { tag: "could" }),
        w("talk", "nói", "talk", "Max couldn’t talk when he was one.", "Lúc một tuổi Max chưa biết nói.", { tag: "could" }),
        w("swim", "bơi", "swim", "I could swim when I was four.", "Mình biết bơi lúc bốn tuổi.", { tag: "could" }),
        w("read", "đọc", "read", "I couldn’t read when I was four.", "Hồi bốn tuổi mình chưa biết đọc.", { tag: "could" }),
      ],
      song: { title: "When I was small", titleVi: "Hồi em còn nhỏ", page: 98,
        note: "Sing the song with the class from the Student Book. Listen for could and couldn’t.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe could và couldn’t.",
        listenFor: ["could", "couldn’t", "walk", "talk", "swim", "read"] },
      grammar: { title: "could and couldn’t", titleVi: "could và couldn’t", steps: [
        { step: "Step 1 · could · Đã làm được", title: "The past of can", titleVi: "Quá khứ của can", formula: "I + could + verb + when I was + age",
          arrows: [["I can swim.", "I could swim when I was four.", "Nói về quá khứ → can đổi thành could."], ["could swam", "could swim", "Sau could, động từ giữ nguyên."], ["when I am four", "when I was four", "Hồi … tuổi → when I was …."]],
          en: "could is the past of can.", vi: "could là quá khứ của can.", images: [img("max-four"), img("swim")],
          examples: [["I could swim when I was four.", "Mình biết bơi lúc bốn tuổi."], ["Max could eat lots of cupcakes.", "Max ăn được rất nhiều bánh cupcake."]] },
        { step: "Step 2 · couldn’t · Chưa làm được", title: "The past of can’t", titleVi: "Quá khứ của can’t", formula: "He + couldn’t + verb",
          arrows: [["could not", "couldn’t", "could not viết gọn → couldn’t."], ["He can’t eat his dinner.", "He couldn’t eat his dinner.", "Chuyện đã qua → can’t đổi thành couldn’t."], ["couldn’t reads", "couldn’t read", "Với he/she, động từ sau couldn’t vẫn giữ nguyên."]],
          en: "couldn’t is the past of can’t.", vi: "couldn’t là quá khứ của can’t.", images: [img("story-2"), img("max-baby")],
          examples: [["Max couldn’t eat his dinner.", "Max không ăn nổi bữa tối."], ["I couldn’t read when I was four.", "Hồi bốn tuổi mình chưa biết đọc."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Could you …?", titleVi: "Bạn đã … được chưa?", formula: "Could + you + verb + when you were + age? → Yes, I could. / No, I couldn’t.",
          arrows: [["You could swim.", "Could you swim?", "Câu hỏi → đưa could lên đầu."], ["when you was four", "when you were four", "you đi với were."], ["Yes, I could swim.", "Yes, I could.", "Trả lời ngắn → Yes, I could. / No, I couldn’t."]],
          en: "Put could first to ask. Answer Yes, I could or No, I couldn’t.", vi: "Đưa could lên đầu để hỏi. Đáp Yes, I could hoặc No, I couldn’t.", images: [img("swim"), img("max-four")],
          examples: [["Could you swim when you were four? Yes, I could.", "Hồi bốn tuổi bạn biết bơi chưa? Rồi."], ["Could you read when you were four? No, I couldn’t.", "Hồi bốn tuổi bạn biết đọc chưa? Chưa."]] },
      ], slides: [
        { step: 1, pair: ["can", "could"], mark: "→", vi: "Nói về quá khứ: can đổi thành could.", say: "can. could." },
        { step: 1, images: [img("max-four"), img("swim")], top: "Back then", build: [["[who:I]", "mình"], ["[key:could]", "đã làm được"], ["[be:swim]", "bơi"], ["[plain:when I was four].", "lúc bốn tuổi"]], vi: "Mình biết bơi lúc bốn tuổi." },
        { step: 1, bad: "I could swam when I was four.", line: "[who:I] [key:could] [be:swim] [plain:when I was four].", vi: "Sau could, động từ giữ nguyên." },
        { step: 2, pair: ["couldn’t", "could not"], vi: "couldn’t là cách viết ngắn của could not.", say: "couldn’t. could not." },
        { step: 2, image: img("story-2"), top: "Not then", build: [["[who:Max]", "Max"], ["[key:couldn’t]", "không thể"], ["[be:eat]", "ăn"], ["[plain:his dinner].", "bữa tối của cậu ấy"]], vi: "Max không ăn nổi bữa tối." },
        { step: 2, image: img("read"), line: "[who:I] [key:couldn’t] [be:read] [plain:when I was four].", vi: "Hồi bốn tuổi mình chưa biết đọc." },
        { step: 3, image: img("swim"), top: "Ask", build: [["[key:Could]", "đã làm được"], ["[who:you]", "bạn"], ["[be:swim]", "bơi"], ["[plain:when you were four]?", "lúc bốn tuổi"]], vi: "Hồi bốn tuổi bạn biết bơi chưa?" },
        { step: 3, image: img("max-four"), line: "[plain:Yes,] [who:I] [key:could].", line2: "[plain:No,] [who:I] [key:couldn’t].", vi: "Rồi, mình biết. / Chưa, mình chưa biết." },
        { step: 3, image: img("talk"), ask: { q: "[key:Could] [who:Max] [be:talk] [plain:when he was one]?", a: "[plain:No,] [who:he] [key:couldn’t]." }, vi: "Lúc một tuổi Max biết nói chưa?", aVi: "Chưa, cậu ấy chưa biết." },
        { step: 1, image: img("walk"), ask: { q: "[ask:What] [key:could] [who:Max] [be:do] [plain:when he was one]?", a: "[who:He] [key:could] [be:walk]." }, vi: "Lúc một tuổi Max làm được gì?", aVi: "Cậu ấy biết đi." },
      ] },
      builder: {
        how: "Pick an age and an action, then tap a line to hear the question and Max’s answer.", howVi: "Chọn một độ tuổi và một hành động, rồi chạm vào câu để nghe câu hỏi và câu trả lời của Max.",
        pickers: [
          { label: "How old?", labelVi: "Mấy tuổi?", options: ages.map((g) => ({ label: g.label, image: g.image })) },
          { label: "What?", labelVi: "Làm gì?", options: acts.map((x) => ({ label: x.label, image: x.image })) },
        ],
        rows: couldRows,
        legend: [["be", "could / couldn’t"], ["who", "the person"], ["key", "the action"], ["plain", "the rest"]],
        askLabel: "Holly asks", askLabelVi: "Holly hỏi", answerLabel: "Max says", answerLabelVi: "Max đáp",
      },
      oops: { wrong: "When I was four, I can’t read.", right: "When I was four, I couldn’t read.", tip: "For the past, can’t becomes couldn’t.", tipVi: "Nói về quá khứ: can’t đổi thành couldn’t." },
    },

    /* ---------- Lesson 4 · Phonics (page 99) ---------- */
    {
      id: "4", title: "le and al", titleVi: "Vần le và al", sub: "Two endings with the same soft l sound", subVi: "Hai cách viết cùng một âm l nhẹ ở cuối từ",
      stop: img("castle"), page: 99, cols: 4,
      words: [
        w("candle", "cây nến", "candle", "There’s a candle on the cake.", "Có một cây nến trên bánh.", { tag: "le" }),
        w("castle", "lâu đài", "castle", "A king lives in the castle.", "Một vị vua sống trong lâu đài.", { tag: "le" }),
        w("table", "cái bàn", "table", "The cereal is on the table.", "Ngũ cốc ở trên bàn.", { tag: "le" }),
        w("people", "mọi người", "people", "People sit at the table.", "Mọi người ngồi quanh bàn.", { tag: "le" }),
        w("sandal", "dép xăng-đan", "sandal", "I wear sandals in summer.", "Mình đi dép xăng-đan vào mùa hè.", { tag: "al" }),
        w("animal", "con vật", "animal", "The vet helps a sick animal.", "Bác sĩ thú y giúp một con vật bị ốm.", { tag: "al" }),
        w("hospital", "bệnh viện", "hospital", "Teddy is in the hospital.", "Gấu Teddy đang ở bệnh viện.", { tag: "al" }),
        w("cereal", "ngũ cốc", "cereal", "I eat cereal with milk.", "Mình ăn ngũ cốc với sữa.", { tag: "al" }),
      ],
      phonics: {
        sets: [["le", "candle castle table people"], ["al", "sandal animal hospital cereal"]],
        lines: [
          ["People sit at the table with a candle in the castle.", "Mọi người ngồi quanh bàn có cây nến trong lâu đài."],
          ["An animal in a sandal eats cereal in the hospital.", "Một con vật đi dép xăng-đan ăn ngũ cốc trong bệnh viện."],
        ],
        source: "Our own two lines for the phonics stories on Student Book page 99.", sourceVi: "Hai câu do chúng mình viết cho phần ngữ âm trang 99.",
      },
      grammar: { title: "le and al at the end", titleVi: "le và al ở cuối từ", steps: [
        { step: "Step 1 · le", title: "Words with le", titleVi: "Từ có le", formula: "cand + le → candle",
          arrows: [["cand + le", "candle", "le ở cuối đọc là /l/ nhẹ."], ["castle", "cas(t)le", "Trong castle, chữ t không đọc."], ["peo + ple", "people", "people cũng kết thúc bằng le."]],
          en: "The ending le sounds like a soft l.", vi: "Vần le ở cuối từ đọc là /l/ nhẹ.", images: [img("candle"), img("castle"), img("table")],
          examples: [["candle, castle, table, people", "nến, lâu đài, bàn, mọi người"]] },
        { step: "Step 2 · al", title: "Words with al", titleVi: "Từ có al", formula: "anim + al → animal",
          arrows: [["anim + al", "animal", "al ở cuối cũng đọc là /l/ nhẹ."], ["sandle", "sandal", "Nghe giống nhau nhưng viết khác: sandal viết al."], ["hospitle", "hospital", "hospital viết bằng al."]],
          en: "The ending al sounds like a soft l, too.", vi: "Vần al ở cuối từ cũng đọc là /l/ nhẹ.", images: [img("sandal"), img("animal"), img("hospital")],
          examples: [["sandal, animal, hospital, cereal", "dép, con vật, bệnh viện, ngũ cốc"]] },
        { step: "Step 3 · Read · Đọc", title: "Read the sentence", titleVi: "Đọc cả câu", formula: "People + sit + at the table + with a candle.",
          arrows: [["people … table … candle", "People sit at the table with a candle.", "Ghép các từ có le thành một câu."], ["animal … hospital", "The animal is in the hospital.", "Ghép các từ có al thành một câu."]],
          en: "Read the sentence aloud. Listen for the soft l.", vi: "Đọc to cả câu. Lắng nghe âm l nhẹ.", images: [img("phonics-1"), img("phonics-2")],
          examples: [["People sit at the table with a candle.", "Mọi người ngồi ở bàn có một cây nến."], ["The animal is in the hospital.", "Con vật đang ở bệnh viện."]] },
      ], slides: [
        { step: 1, image: img("candle"), top: "le", line: "[plain:cand|key:le]", vi: "le ở cuối đọc là /l/.", say: "candle" },
        { step: 1, image: img("table"), line: "[plain:tab|key:le] [plain:peop|key:le]", vi: "table, people", say: "table. people." },
        { step: 1, image: img("castle"), line: "[plain:cast|key:le]", vi: "castle: chữ t không đọc.", say: "castle" },
        { step: 2, image: img("animal"), top: "al", line: "[plain:anim|key:al]", vi: "al ở cuối cũng đọc là /l/.", say: "animal" },
        { step: 2, image: img("hospital"), line: "[plain:hospit|key:al] [plain:cere|key:al]", vi: "hospital, cereal", say: "hospital. cereal." },
        { step: 2, bad: "sandle", line: "[plain:sand|key:al]", vi: "sandal viết bằng al.", say: "sandal" },
        { step: 3, image: img("phonics-1"), top: "Read it", build: [["[who:People]", "mọi người"], ["[be:sit]", "ngồi"], ["[plain:at the table]", "ở bàn"], ["[plain:with a candle].", "có một cây nến"]], vi: "Mọi người ngồi ở bàn có một cây nến." },
        { step: 3, image: img("phonics-2"), ask: { q: "[ask:Where] [be:is] [who:the animal]?", a: "[who:It|be:’s] [plain:in the hospital]." }, vi: "Con vật ở đâu?", aVi: "Nó ở trong bệnh viện." },
        { step: 1, image: img("cereal"), ask: { q: "[plain:cereal]: [ask:le or al]?", a: "[plain:cere|key:al]" }, vi: "cereal viết le hay al?", aVi: "al" },
      ] },
      oops: { wrong: "I wear my sandles.", right: "I wear my sandals.", tip: "sandal ends in al.", tipVi: "sandal kết thúc bằng al." },
    },

    /* ---------- Lesson 5 · Reading (page 100) ---------- */
    {
      id: "5", title: "How to stay healthy", titleVi: "Cách giữ gìn sức khỏe", sub: "Read a leaflet of health tips from the school nurse", subVi: "Đọc tờ thông tin về lời khuyên sức khỏe của cô y tá trường",
      stop: img("tip-exercise"), page: 100, cols: 4,
      words: [
        w("healthy", "khỏe mạnh", "healthy", "We all want to be healthy.", "Ai cũng muốn khỏe mạnh.", { tag: "read" }),
        w("fit", "cân đối, khỏe", "fit", "Swimming makes you fit.", "Bơi giúp em cân đối.", { tag: "read" }),
        w("energy", "năng lượng", "energy", "Exercise gives you more energy.", "Tập thể dục cho em thêm năng lượng.", { tag: "read" }),
        w("chips", "khoai tây chiên", "chips", "Chips have too much salt.", "Khoai tây chiên có quá nhiều muối.", { tag: "food" }),
        w("sugar", "đường", "sugar", "Candy has too much sugar.", "Kẹo có quá nhiều đường.", { tag: "food" }),
        w("cabbage", "bắp cải", "cabbage", "Cabbage is a healthy vegetable.", "Bắp cải là loại rau tốt cho sức khỏe.", { tag: "food" }),
        w("calcium", "canxi", "calcium", "Milk has lots of calcium.", "Sữa có nhiều canxi.", { tag: "food" }),
        w("sardine", "cá mòi", "sardine", "Sardines have calcium, too.", "Cá mòi cũng có canxi.", { tag: "food" }),
      ],
      reading: leaflet,
      grammar: { title: "Tips in a leaflet", titleVi: "Lời khuyên trong tờ thông tin", steps: [
        { step: "Step 1 · Do it · Hãy làm", title: "A tip starts with a verb", titleVi: "Lời khuyên bắt đầu bằng động từ", formula: "Verb + thing. → It + gives you + more + energy.",
          arrows: [["You get lots of exercise.", "Get lots of exercise.", "Lời khuyên trong tờ thông tin → bắt đầu bằng động từ."], ["You eat candy.", "Don’t eat lots of candy.", "Khuyên đừng làm → Don’t + động từ."], ["give you energy", "gives you more energy", "It → gives (thêm s)."]],
          en: "A tip starts with a verb: Get, Eat, Drink, Don’t.", vi: "Lời khuyên bắt đầu bằng động từ: Get, Eat, Drink, Don’t.", images: [img("tip-exercise"), img("energy")],
          examples: [["Get lots of exercise. It gives you more energy.", "Hãy tập thể dục nhiều. Nó cho em thêm năng lượng."], ["Don’t eat lots of candy.", "Đừng ăn nhiều kẹo."]] },
        { step: "Step 2 · too much · Quá nhiều", title: "Too much sugar", titleVi: "Quá nhiều đường", formula: "Thing + has / have + too much + sugar.",
          arrows: [["much sugar", "too much sugar", "Nhiều quá mức → too much."], ["Candy have", "Candy has", "Một thứ → has; nhiều thứ (candy and chips) → have."]],
          en: "too much = more than is good for you.", vi: "too much = nhiều hơn mức tốt cho em.", images: [img("tip-sugar"), img("sugar")],
          examples: [["Candy has too much sugar.", "Kẹo có quá nhiều đường."], ["Candy and chips have too much sugar and salt.", "Kẹo và khoai tây chiên có quá nhiều đường và muối."]] },
        { step: "Step 3 · keep · Giữ cho", title: "It keeps your bones strong", titleVi: "Nó giữ cho xương chắc khỏe", formula: "It + keeps + your bones + strong.",
          arrows: [["It keep", "It keeps", "It → keeps (thêm s)."], ["keeps strong your bones", "keeps your bones strong", "keep + thứ gì + tính từ."]],
          en: "keep + a thing + how it is.", vi: "keep + thứ gì + trạng thái của nó.", images: [img("tip-milk"), img("calcium")],
          examples: [["Milk has lots of calcium. It keeps your bones strong.", "Sữa có nhiều canxi. Nó giữ cho xương chắc khỏe."], ["Exercise keeps you fit.", "Tập thể dục giữ cho em cân đối."]] },
      ], slides: [
        { step: 1, image: img("tip-exercise"), top: "A tip", build: [["[be:Get]", "hãy có"], ["[plain:lots of exercise].", "nhiều bài tập thể dục"]], vi: "Hãy tập thể dục nhiều." },
        { step: 1, image: img("energy"), build: [["[who:It]", "nó"], ["[be:gives]", "cho"], ["[plain:you]", "em"], ["[key:more energy].", "thêm năng lượng"]], vi: "Nó cho em thêm năng lượng." },
        { step: 1, bad: "You don’t eat lots of candy!", line: "[be:Don’t eat] [plain:lots of candy].", vi: "Lời khuyên: bắt đầu bằng Don’t." },
        { step: 2, image: img("tip-sugar"), top: "Too much", build: [["[who:Candy]", "kẹo"], ["[be:has]", "có"], ["[key:too much]", "quá nhiều"], ["[plain:sugar].", "đường"]], vi: "Kẹo có quá nhiều đường." },
        { step: 2, bad: "Chips has too much salt.", line: "[who:Chips] [be:have] [key:too much] [plain:salt].", vi: "chips là nhiều thứ → have." },
        { step: 3, image: img("tip-milk"), top: "Keep", build: [["[who:Milk]", "sữa"], ["[be:keeps]", "giữ cho"], ["[plain:your bones]", "xương của em"], ["[key:strong].", "chắc khỏe"]], vi: "Sữa giữ cho xương chắc khỏe." },
        { step: 2, image: img("chips"), ask: { q: "[ask:What] [be:do] [who:chips] [be:have] [key:too much] [plain:of]?", a: "[who:They] [be:have] [key:too much] [plain:salt]." }, vi: "Khoai tây chiên có quá nhiều chất gì?", aVi: "Chúng có quá nhiều muối." },
        { step: 3, image: img("sardine"), ask: { q: "[ask:Why] [be:are] [who:sardines] [plain:good for you]?", a: "[who:They] [be:have] [plain:lots of] [key:calcium]." }, vi: "Tại sao cá mòi tốt cho em?", aVi: "Chúng có nhiều canxi." },
      ] },
      oops: { wrong: "Milk keeps strong your bones.", right: "Milk keeps your bones strong.", tip: "keep + the thing + strong.", tipVi: "keep + thứ gì + strong." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 101) ---------- */
    {
      id: "6", title: "Healthy habits", titleVi: "Thói quen lành mạnh", sub: "Talk about exercise and join ideas with because and so", subVi: "Nói về việc tập thể dục và nối ý bằng because và so",
      stop: img("go-for-a-walk"), page: 101, cols: 3,
      words: [
        w("go for a walk", "đi dạo", "go-for-a-walk", "We go for a walk on Sundays.", "Chúng mình đi dạo vào Chủ nhật.", { tag: "move" }),
        w("ride a bike", "đạp xe", "ride-bike", "I ride my bike after school.", "Mình đạp xe sau giờ học.", { tag: "move" }),
        w("go swimming", "đi bơi", "go-swimming", "Amy goes swimming twice a week.", "Amy đi bơi hai lần một tuần.", { tag: "move" }),
        w("play soccer", "chơi bóng đá", "play-soccer", "Leo plays soccer with his friends.", "Leo chơi bóng đá với các bạn.", { tag: "move" }),
        w("jump rope", "nhảy dây", "jump-rope", "Holly jumps rope in the yard.", "Holly nhảy dây ngoài sân.", { tag: "move" }),
        w("exercise", "tập thể dục", "exercise", "What exercise do you do?", "Bạn tập môn thể dục gì?", { tag: "move" }),
      ],
      listen: [
        { who: "Leo", vi: "Leo", he: "He", image: img("leo"), does: "play soccer", doesHe: "plays soccer", doesVi: "chơi bóng đá", pic: img("play-soccer"),
          line: "I play soccer with my friends because it’s fun.", lineVi: "Mình chơi bóng đá với các bạn vì nó vui." },
        { who: "Amy", vi: "Amy", he: "She", image: img("amy"), does: "go swimming", doesHe: "goes swimming", doesVi: "đi bơi", pic: img("go-swimming"),
          line: "I go swimming twice a week, so I’m very fit.", lineVi: "Mình đi bơi hai lần một tuần, nên mình rất khỏe." },
        { who: "Max", vi: "Max", he: "He", image: img("max"), does: "go for a walk", doesHe: "goes for a walk", doesVi: "đi dạo", pic: img("go-for-a-walk"),
          line: "I go for a walk with Grandpa on Sundays because he likes the park.", lineVi: "Mình đi dạo với ông vào Chủ nhật vì ông thích công viên." },
      ],
      writing: {
        title: "My healthy tips", titleVi: "Lời khuyên sức khỏe của em",
        notes: [
          { a: "I drink lots of milk", b: "I want strong bones", join: "because", vi: "Mình uống nhiều sữa vì mình muốn xương chắc khỏe.", image: img("tip-milk") },
          { a: "Candy has lots of sugar", b: "I don’t eat it every day", join: "so", vi: "Kẹo có nhiều đường, nên mình không ăn mỗi ngày.", image: img("tip-sugar") },
          { a: "I ride my bike every day", b: "it gives me energy", join: "because", vi: "Mình đạp xe mỗi ngày vì nó cho mình năng lượng.", image: img("ride-bike") },
          { a: "I want to be fit", b: "I go swimming on Saturdays", join: "so", vi: "Mình muốn khỏe mạnh, nên mình đi bơi vào thứ Bảy.", image: img("go-swimming") },
        ],
        source: "Our own notes for the writing task on Student Book page 101.", sourceVi: "Ghi chú do chúng mình viết cho bài viết trang 101.",
      },
      grammar: { title: "because and so", titleVi: "because và so", steps: [
        { step: "Step 1 · because · Vì", title: "because = the reason", titleVi: "because = lý do", formula: "What you do + because + the reason.",
          arrows: [["Milk is good. It has calcium.", "Milk is good because it has calcium.", "Hai câu → nối bằng because (vì)."], ["because the reason", "because it has calcium", "Sau because là một câu đủ chủ ngữ và động từ."]],
          en: "because tells you why.", vi: "because cho biết lý do.", images: [img("tip-milk"), img("calcium")],
          examples: [["Milk is good because it has lots of calcium.", "Sữa tốt vì có nhiều canxi."], ["I play soccer because it’s fun.", "Mình chơi bóng đá vì nó vui."]] },
        { step: "Step 2 · so · Nên", title: "so = the result", titleVi: "so = kết quả", formula: "The reason + , so + what happens.",
          arrows: [["I want to be fit. I go swimming.", "I want to be fit, so I go swimming.", "Lý do trước → so + kết quả."], ["I want to be fit so I go swimming.", "I want to be fit, so I go swimming.", "Có dấu phẩy trước so."], ["because ↔ so", "so", "because đứng trước lý do; so đứng trước kết quả."]],
          en: "so tells you what happens. Put a comma before so.", vi: "so cho biết điều xảy ra. Có dấu phẩy trước so.", images: [img("go-swimming"), img("fit")],
          examples: [["I want to be fit, so I go swimming.", "Mình muốn khỏe mạnh, nên mình đi bơi."], ["We want to be healthy, so here are some tips.", "Chúng ta muốn khỏe mạnh, nên đây là vài lời khuyên."]] },
        { step: "Step 3 · Talk · Nói", title: "What exercise do you do?", titleVi: "Bạn tập môn thể dục gì?", formula: "What exercise + do + you + do? → I + exercise + time.",
          arrows: [["What exercise you do?", "What exercise do you do?", "Câu hỏi cần do trước you."], ["I go walk.", "I go for a walk.", "Đi dạo → go for a walk."]],
          en: "Ask What exercise do you do? Answer with your sport.", vi: "Hỏi What exercise do you do? Đáp bằng môn thể thao của em.", images: [img("exercise"), img("go-for-a-walk")],
          examples: [["What exercise do you do? I ride my bike and I go swimming.", "Bạn tập môn thể dục gì? Mình đạp xe và đi bơi."], ["We go for a walk on Sundays.", "Chúng mình đi dạo vào Chủ nhật."]] },
      ], slides: [
        { step: 1, pair: ["Milk is good. It has calcium.", "Milk is good because it has calcium."], mark: "→", vi: "Nối hai câu bằng because.", say: "Milk is good because it has calcium." },
        { step: 1, image: img("tip-milk"), top: "Why?", build: [["[who:Milk]", "sữa"], ["[be:is]", "thì"], ["[plain:good]", "tốt"], ["[key:because]", "vì"], ["[plain:it has calcium].", "nó có canxi"]], vi: "Sữa tốt vì có canxi." },
        { step: 1, image: img("play-soccer"), line: "[who:I] [be:play] [plain:soccer] [key:because] [plain:it’s fun].", vi: "Mình chơi bóng đá vì nó vui." },
        { step: 2, image: img("go-swimming"), top: "So …", build: [["[who:I] [be:want] [plain:to be fit],", "mình muốn khỏe mạnh"], ["[key:so]", "nên"], ["[who:I] [be:go] [plain:swimming].", "mình đi bơi"]], vi: "Mình muốn khỏe mạnh, nên mình đi bơi." },
        { step: 2, bad: "I want to be fit so I go swimming.", line: "[who:I] [be:want] [plain:to be fit], [key:so] [who:I] [be:go] [plain:swimming].", vi: "Có dấu phẩy trước so." },
        { step: 2, image: img("tip-sugar"), line: "[who:Candy] [be:has] [plain:sugar], [key:so] [who:I] [be:don’t eat] [plain:lots].", vi: "Kẹo có đường, nên mình không ăn nhiều." },
        { step: 3, image: img("exercise"), top: "Ask", build: [["[ask:What exercise]", "môn thể dục gì"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:do]?", "tập"]], vi: "Bạn tập môn thể dục gì?" },
        { step: 3, image: img("go-for-a-walk"), line: "[who:We] [key:go for a walk] [plain:on Sundays].", vi: "Chúng mình đi dạo vào Chủ nhật." },
        { step: 1, image: img("ride-bike"), ask: { q: "[ask:Why] [be:do] [who:you] [key:ride] [plain:your bike]?", a: "[key:Because] [who:it] [be:gives] [plain:me energy]." }, vi: "Tại sao bạn đạp xe?", aVi: "Vì nó cho mình năng lượng." },
        { step: 2, image: img("jump-rope"), ask: { q: "[who:Holly] [be:wants] [plain:to be fit], … ?", a: "[key:so] [who:she] [be:jumps] [plain:rope] [plain:every day]." }, vi: "Holly muốn khỏe mạnh, nên …?", aVi: "… nên bạn ấy nhảy dây mỗi ngày." },
      ] },
      oops: { wrong: "I go swimming so it’s fun.", right: "I go swimming because it’s fun.", tip: "because = the reason, so = the result.", tipVi: "because = lý do, so = kết quả." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Your head hurts a lot. What do you have?", answer: "a headache", options: ["a headache", "an earache", "a cough"], image: "assets/img/headache.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Your ear hurts. What do you have?", answer: "an earache", options: ["an earache", "a sore throat", "a cold"], image: "assets/img/earache.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "You eat too many cupcakes. Now you have ___.", answer: "a stomachache", options: ["a stomachache", "a cough", "an earache"], image: "assets/img/stomachache.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "It hurts when you talk. You have ___.", answer: "a sore throat", options: ["a sore throat", "a headache", "a stomachache"], image: "assets/img/sore-throat.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Your nose is red and you sneeze. You have ___.", answer: "a cold", options: ["a cold", "an earache", "a headache"], image: "assets/img/cold.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "I ___ dizzy.", answer: "feel", options: ["feel", "have", "am have"], image: "assets/img/feel-dizzy.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "I have ___ earache.", answer: "an", options: ["an", "a", "the"] },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "You look sad. What’s ___ matter?", answer: "the", options: ["the", "a", "an"], image: "assets/img/story-2.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "How many cupcakes has Max had?", passage: "Max: These cupcakes are yummy! Can I have one more? Holly: Max, that’s your fourth cupcake!", answer: "four", options: ["four", "one", "fourteen"], hint: "Read what Holly says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What’s the matter with Max?", passage: "Mom: What’s the matter, Max? You aren’t eating your dinner. Max: I have a stomachache and a headache.", answer: "He has a stomachache and a headache.", options: ["He has a stomachache and a headache.", "He has an earache and a cough.", "He has a cold."], hint: "Read what Max says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What must Max do after he takes the medicine?", passage: "Max: I feel sick, and I feel dizzy. Mom: Take this medicine. Then go to bed.", answer: "go to bed", options: ["go to bed", "play outside", "eat a cupcake"], hint: "Read what Mom says." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "What’s the matter with Bunny?", passage: "Holly: Welcome to my teddy hospital! Teddy has a cold and a cough. Max: And Bunny has an earache and a sore throat!", answer: "an earache and a sore throat", options: ["an earache and a sore throat", "a cold and a cough", "a headache"], hint: "Read what Max says." },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "I feel ___. (buồn nôn)", answer: "sick", accept: ["sick"], image: "assets/img/feel-sick.webp" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "What’s the matter, Max?", words: ["What’s", "the", "matter,", "Max?"] },
    { id: "l1-15", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I have a sore throat.", words: ["I", "have", "a", "sore", "throat."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I have a stomachache. You ___ drink some water.", answer: "should", options: ["should", "shouldn’t", "could"], image: "assets/img/drink-water.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "I have a sore throat. You ___ eat ice cream.", answer: "shouldn’t", options: ["shouldn’t", "should", "can"], image: "assets/img/no-ice-cream.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "I have a cold. You shouldn’t ___ outside.", answer: "play", options: ["play", "plays", "to play"], image: "assets/img/no-outside.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "I have a headache. What should I do?", answer: "You should go to bed.", options: ["You should go to bed.", "You should use the computer.", "You shouldn’t go to bed."], image: "assets/img/stay-in-bed.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "I have a cough. Should I go to school?", answer: "No, you shouldn’t.", options: ["No, you shouldn’t.", "Yes, you have.", "No, you don’t."], image: "assets/img/cough.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "I have a cold. What should I do?", answer: "You should drink water and take medicine.", options: ["You should drink water and take medicine.", "You should eat lots of candy.", "You shouldn’t drink anything."], image: "assets/img/take-medicine.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "You should ___ to the doctor.", answer: "go", options: ["go", "goes", "going"], image: "assets/img/go-doctor.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "You feel sick. What shouldn’t you do?", answer: "eat lots of cupcakes", options: ["eat lots of cupcakes", "drink some water", "go to bed"], image: "assets/img/no-cupcakes.webp" },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: You have a headache. You should rest.", answer: "True", image: "assets/img/stay-in-bed.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "You have a cold. You ___ play outside. (should not)", answer: "shouldn’t", options: ["shouldn’t", "shouldnt", "don’t should"], image: "assets/img/no-outside.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "I have an earache. You ___ go to the doctor. (nên)", answer: "should", accept: ["should"], image: "assets/img/go-doctor.webp" },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "You ___ eat lots of cupcakes. (không nên)", answer: "shouldn’t", accept: ["shouldn’t", "shouldn't", "should not"], image: "assets/img/no-cupcakes.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "You should drink some water.", words: ["You", "should", "drink", "some", "water."] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "You shouldn’t play outside.", words: ["You", "shouldn’t", "play", "outside."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "When I was four, I ___ swim.", answer: "could", options: ["could", "can", "cans"], image: "assets/img/swim.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Max ___ eat his dinner. He had a stomachache.", answer: "couldn’t", options: ["couldn’t", "could", "can"] },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Could you read when you were four? No, I ___.", answer: "couldn’t", options: ["couldn’t", "could", "can’t read"], image: "assets/img/read.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Could Max walk when he was one? Yes, he ___.", answer: "could", options: ["could", "couldn’t", "can"], image: "assets/img/walk.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "I have a ___. My tooth hurts.", answer: "toothache", options: ["toothache", "temperature", "stomach"], image: "assets/img/toothache.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "The doctor checks his ___. He is very hot.", answer: "temperature", options: ["temperature", "toothache", "stomach"], image: "assets/img/temperature.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "My ___ hurts. I ate too many cupcakes.", answer: "stomach", options: ["stomach", "temperature", "toothache"], image: "assets/img/stomach.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Now I can swim. When I was one, I ___ swim.", answer: "couldn’t", options: ["couldn’t", "can’t", "could"], image: "assets/img/swim.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "What could Max do when he was one?", passage: "Max could walk when he was one. He couldn’t talk. He could swim when he was four.", answer: "walk", options: ["walk", "talk", "read"], hint: "Read the first sentence." },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "When could Max swim?", passage: "Max could walk when he was one. He couldn’t talk. He could swim when he was four.", answer: "when he was four", options: ["when he was four", "when he was one", "when he was two"], hint: "Find the word swim." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "I ___ read when I was two. (chưa thể)", answer: "couldn’t", accept: ["couldn’t", "couldn't", "could not"], image: "assets/img/read.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Could you swim when you were four?", words: ["Could", "you", "swim", "when", "you", "were", "four?"] },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Max couldn’t eat his dinner.", words: ["Max", "couldn’t", "eat", "his", "dinner."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "You see this on a birthday cake.", answer: "candle", options: ["candle", "castle", "cereal"], image: "assets/img/candle.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "A king and a queen live in this big old building.", answer: "castle", options: ["castle", "hospital", "table"], image: "assets/img/castle.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "You wear this on your foot in summer.", answer: "sandal", options: ["sandal", "candle", "animal"], image: "assets/img/sandal.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "A dog, a cat and a lion are all this.", answer: "animal", options: ["animal", "people", "cereal"], image: "assets/img/animal.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "You eat this with milk for breakfast.", answer: "cereal", options: ["cereal", "sandal", "castle"], image: "assets/img/cereal.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Doctors and nurses work here.", answer: "hospital", options: ["hospital", "castle", "table"], image: "assets/img/hospital.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word ends in al?", answer: "animal", options: ["animal", "table", "candle"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word ends in le?", answer: "people", options: ["people", "sandal", "hospital"] },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "castle", options: ["castle", "castal", "cassel"], image: "assets/img/castle.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "hospital", options: ["hospital", "hospitle", "hospitel"], image: "assets/img/hospital.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Please put the plates on the ___. (cái bàn)", answer: "table", image: "assets/img/table.webp", accept: ["table"], hint: "It ends with le." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Where is my other ___? I want to go to the beach. (dép quai hậu)", answer: "sandal", image: "assets/img/sandal.webp", accept: ["sandal"], hint: "It ends with al." },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "People sit at the table.", words: ["People", "sit", "at", "the", "table."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Walking and swimming make you fit, and they give you more ___.", passage: "Tip 1: Get lots of exercise. Walking, swimming and riding a bike make you fit, and they give you more energy.", answer: "energy", options: ["energy", "sugar", "salt"] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Candy and chips have too much ___.", passage: "Tip 3: Don’t eat lots of candy and chips. They have too much sugar and salt.", answer: "sugar", options: ["sugar", "calcium", "energy"] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Which one is a vegetable?", answer: "cabbage", options: ["cabbage", "chips", "sugar"], image: "assets/img/cabbage.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Milk has lots of ___. It keeps your bones strong.", passage: "Tip 4: Drink water and milk, and eat sardines. They have lots of calcium. It keeps your teeth and bones strong.", answer: "calcium", options: ["calcium", "sugar", "salt"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Which food has lots of calcium?", passage: "Tip 3: Don’t eat lots of candy and chips. They have too much sugar and salt. Tip 4: Drink water and milk, and eat sardines. They have lots of calcium. It keeps your teeth and bones strong.", answer: "sardines", options: ["sardines", "chips", "candy"], hint: "Read Tip 4." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Who gives the tips in the leaflet?", passage: "We all want to be fit and healthy. Here are four tips from the school nurse.", answer: "the school nurse", options: ["the school nurse", "Max", "a cook"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "I run and swim every day. I’m very ___.", answer: "fit", options: ["fit", "sick", "dizzy"], image: "assets/img/fit.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "When should you eat vegetables?", passage: "Tip 2: Eat a healthy diet. Eat fruit and vegetables, like cabbage and carrots, every day.", answer: "every day", options: ["every day", "on Sundays", "once a week"], hint: "Read the last words." },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: You should eat lots of candy and chips.", passage: "Tip 3: Don’t eat lots of candy and chips. They have too much sugar and salt.", answer: "False", hint: "Read the first sentence." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "What keeps your teeth and bones strong?", passage: "Tip 4: Drink water and milk, and eat sardines. They have lots of calcium. It keeps your teeth and bones strong.", answer: "calcium", options: ["calcium", "sugar", "salt"], hint: "Read the last two sentences." },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "Fruit and vegetables are good for you. They are ___ food. (tốt cho sức khỏe)", answer: "healthy", image: "assets/img/healthy.webp", accept: ["healthy"] },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Get lots of exercise.", words: ["Get", "lots", "of", "exercise."] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Candy has too much sugar.", words: ["Candy", "has", "too", "much", "sugar."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Milk is good ___ it has lots of calcium.", answer: "because", options: ["because", "so", "but"], image: "assets/img/tip-milk.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "I want to be fit, ___ I go swimming.", answer: "so", options: ["so", "because", "or"], image: "assets/img/go-swimming.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "There is a lot of sugar in candy, so you ___ eat it every day.", answer: "shouldn’t", options: ["shouldn’t", "should", "could"], image: "assets/img/tip-sugar.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "I like to ___ for a walk on Sundays.", answer: "go", options: ["go", "goes", "went"], image: "assets/img/go-for-a-walk.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What exercise do you do?", answer: "I ride my bike and I go swimming.", options: ["I ride my bike and I go swimming.", "I have a cold.", "Yes, I could."], image: "assets/img/exercise.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Leo plays soccer ___ it’s fun.", answer: "because", options: ["because", "so", "but"], image: "assets/img/play-soccer.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "What exercise does Amy do?", passage: "Amy: I go swimming twice a week, so I’m very fit.", answer: "She goes swimming.", options: ["She goes swimming.", "She plays soccer.", "She goes for a walk."] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Who goes for a walk with Grandpa?", passage: "Max: I go for a walk with Grandpa on Sundays because he likes the park. Leo: I play soccer with my friends.", answer: "Max", options: ["Max", "Amy", "Leo"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "How often does Amy go swimming?", passage: "Amy: I go swimming twice a week, so I’m very fit.", answer: "twice a week", options: ["twice a week", "every day", "on Sundays"] },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Why does Leo play soccer?", passage: "Leo: I play soccer with my friends because it’s fun.", answer: "It’s fun.", options: ["It’s fun.", "He feels sick.", "He likes the park."] },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "I ride my bike every day ___ it gives me energy.", answer: "because", accept: ["because"], image: "assets/img/ride-bike.webp" },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What exercise do you do?", words: ["What", "exercise", "do", "you", "do?"] },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I want to be fit, so I go swimming.", words: ["I", "want", "to", "be", "fit,", "so", "I", "go", "swimming."] },
    /* mixed */
    { id: "lmix-01", lesson: "mix", mode: "mc", prompt: "I have a cold. You ___ take medicine.", answer: "should", options: ["should", "shouldn’t", "couldn’t"], image: "assets/img/cold.webp" },
    { id: "lmix-02", lesson: "mix", mode: "mc", prompt: "When I was one, I ___ read.", answer: "couldn’t", options: ["couldn’t", "could", "should"], image: "assets/img/max-baby.webp" },
    { id: "lmix-03", lesson: "mix", mode: "mc", prompt: "Teddy is in the ___.", answer: "hospital", options: ["hospital", "castle", "cereal"], image: "assets/img/hospital.webp" },
    { id: "lmix-04", lesson: "mix", mode: "mc", prompt: "You have a toothache. You ___ eat candy.", answer: "shouldn’t", options: ["shouldn’t", "should", "could"], image: "assets/img/toothache.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit12-teddy-hospital", title: "Holly’s Teddy Hospital", titleWords: ["Teddy", "Hospital"], course: "Family and Friends 4, Unit 12" },
    design: {
      concept: "Max is ill in bed, so his sister Holly turns his bedroom into a cosy toy hospital: the children play junior doctors who look after the soft-toy patients and Max",
      navigation: "a row of six hospital beds with patchwork blankets, one bed per lesson, plus the get-well ward, the chart shelf and the playroom",
      signature: "word cards are toy patients that get a plaster sticker once heard; an advice prescription pad turns an illness into You should / You shouldn’t; the big review heals twelve toy patients one by one until the whole ward is well",
      fonts: ["Baloo Thambi 2", "Nunito", "Playpen Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["sticking plasters", "patient chart clipboards", "prescription pad", "hospital beds with patchwork blankets", "thermometer", "red first-aid cross"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Max sits up in bed in his cosy bedroom while Holly, in a toy doctor's coat with a toy stethoscope, looks after a row of teddy bears and soft toys lying in shoebox beds with bandages and plasters", line: "Help Holly look after Max and every toy patient in the teddy hospital.", lineVi: "Giúp Holly chăm sóc Max và mọi bệnh nhân gấu bông trong bệnh viện gấu.", start: "Open the hospital", focus: "60% 50%" },
    guide: { name: "Holly", image: img("holly"), alt: "Holly in a toy doctor's coat with a toy stethoscope, waving", hello: "Hi, I’m Doctor Holly! Let’s make every teddy well again.", helloVi: "Chào em, mình là bác sĩ Holly! Cùng chữa khỏi cho mọi chú gấu nhé." },
    ills, ages, acts,
    lessons,
    final: {
      intro: "Answer a question to heal each teddy in the ward.", introVi: "Trả lời câu hỏi để chữa khỏi cho từng chú gấu trong phòng bệnh.",
      stop: img("ward"),
      summary: [
        { lesson: "Feeling ill", lessonVi: "Bị ốm", cue: "What’s the matter?", cueVi: "Bạn bị làm sao?", reply: "I have a stomachache and a headache.", replyVi: "Mình bị đau bụng và đau đầu.", key: "have a … · feel sick / dizzy", keyVi: "have a … · feel sick / dizzy" },
        { lesson: "You should rest", lessonVi: "Bạn nên nghỉ ngơi", cue: "I have a cold.", cueVi: "Mình bị cảm.", reply: "You should take medicine. You shouldn’t play outside.", replyVi: "Bạn nên uống thuốc. Bạn không nên chơi ngoài trời.", key: "should / shouldn’t + verb", keyVi: "should / shouldn’t + động từ" },
        { lesson: "When I was small", lessonVi: "Hồi em còn nhỏ", cue: "Could you swim when you were four?", cueVi: "Hồi bốn tuổi bạn biết bơi chưa?", reply: "Yes, I could. But I couldn’t read.", replyVi: "Rồi. Nhưng mình chưa biết đọc.", key: "could / couldn’t + verb", keyVi: "could / couldn’t + động từ" },
        { lesson: "le and al", lessonVi: "Vần le và al", cue: "candle, castle, table, people", cueVi: "nến, lâu đài, bàn, mọi người", reply: "sandal, animal, hospital, cereal", replyVi: "dép, con vật, bệnh viện, ngũ cốc", key: "le · al = soft l", keyVi: "le · al đọc là /l/" },
        { lesson: "How to stay healthy", lessonVi: "Cách giữ gìn sức khỏe", cue: "Get lots of exercise.", cueVi: "Hãy tập thể dục nhiều.", reply: "It gives you more energy.", replyVi: "Nó cho em thêm năng lượng.", key: "too much sugar · keeps bones strong", keyVi: "quá nhiều đường · giữ xương chắc khỏe" },
        { lesson: "Healthy habits", lessonVi: "Thói quen lành mạnh", cue: "What exercise do you do?", cueVi: "Bạn tập môn thể dục gì?", reply: "I go swimming because it’s fun.", replyVi: "Mình đi bơi vì nó vui.", key: "because = why · so = result", keyVi: "because = lý do · so = kết quả" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "ward",
      items: [
        { word: "a headache", vi: "đau đầu", image: img("headache") },
        { word: "a cold", vi: "cảm lạnh", image: img("cold") },
        { word: "a cough", vi: "ho", image: img("cough") },
        { word: "an earache", vi: "đau tai", image: img("earache") },
        { word: "a stomachache", vi: "đau bụng", image: img("stomachache") },
        { word: "a sore throat", vi: "đau họng", image: img("sore-throat") },
        { word: "a toothache", vi: "đau răng", image: img("toothache") },
        { word: "a temperature", vi: "sốt", image: img("temperature") },
        { word: "feel dizzy", vi: "thấy chóng mặt", image: img("feel-dizzy") },
        { word: "feel sick", vi: "thấy buồn nôn", image: img("feel-sick") },
        { word: "take medicine", vi: "uống thuốc", image: img("take-medicine") },
        { word: "drink some water", vi: "uống chút nước", image: img("drink-water") },
      ],
      board: "{n} of {total} teddies are well", boardVi: "{n}/{total} chú gấu đã khỏe",
      got: "Yes! The teddy with {word} is well again.", gotVi: "Đúng rồi! Chú gấu bị {vi} đã khỏe lại.",
      all: "Every teddy is well. The hospital can close for today!", allVi: "Mọi chú gấu đã khỏe. Bệnh viện đóng cửa nghỉ hôm nay được rồi!",
      some: "Some teddies still need you.", someVi: "Vài chú gấu vẫn cần em.",
      again: "Open the ward again", againVi: "Mở lại phòng bệnh",
      how: "Answer to put a plaster on the next teddy.", howVi: "Trả lời để dán băng cho chú gấu tiếp theo.",
      finish: "Every teddy is well!", cheerAll: "Get well soon? No, all well now!", cheerSome: "Keep going, doctor!",
    },
    questions: QUESTIONS,
  };
})();
