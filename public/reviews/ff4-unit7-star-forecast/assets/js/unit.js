/* Star Forecast, Family and Friends 4 Unit 7 “Will it really happen?” (Student Book pages 56–61).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/observatory.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 4 Unit 7), which lists each lesson's words,
   grammar, song title, phonics and reading topic. The Student Book copy we had could not be read, so the story,
   the forum posts, the mission plan, the listening people and the chant are our own short versions,
   and the song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one star card on the sky chart: word, Vietnamese, picture, model sentence, its Vietnamese, then extras
     (zoom: [x %, y %, scale] is where the presentation's close-up aims, the part of the picture the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#302a7a", accent1: "#ffd166", accent2: "#c9446a", accent3: "#5ec8c0", accent4: "#7b6cf6", paper: "#f3f1fb", ink: "#151a33", dusk: "#26305e" };

  const story = {
    title: "A night at the observatory", titleVi: "Một đêm ở đài thiên văn", right: ["Dr. Ana"],
    panels: [
      { image: img("story-1"), alt: "Mia and Sam on a hill at night next to a white observatory dome, looking up at a sky full of stars and a big moon", lines: [
        ["Mia", "Look at the stars!", "Nhìn những ngôi sao kìa!"],
        ["Sam", "And the moon! It’s so big.", "Cả mặt trăng nữa! Nó to quá."]] },
      { image: img("story-2"), alt: "Dr. Ana helps Sam look through a big telescope at a red planet", lines: [
        ["Dr. Ana", "That red dot is Mars. It’s a planet.", "Chấm đỏ kia là sao Hỏa. Nó là một hành tinh."],
        ["Sam", "Will people travel to Mars in the future?", "Trong tương lai con người sẽ du hành lên sao Hỏa không ạ?"],
        ["Dr. Ana", "Yes, I think they will!", "Có, cô nghĩ là họ sẽ đi!"]] },
      { image: img("story-3"), alt: "A small bright light moves across the night sky; Mia points at it", lines: [
        ["Mia", "What’s that moving light?", "Ánh sáng đang di chuyển kia là gì vậy ạ?"],
        ["Dr. Ana", "It’s a satellite. It goes around the Earth.", "Đó là một vệ tinh. Nó bay quanh Trái Đất."]] },
      { image: img("story-4"), alt: "Inside the observatory, Sam stands by a model rocket and a poster of an astronaut, his arms up", lines: [
        ["Sam", "I want to be an astronaut. I’ll fly a spaceship to the moon!", "Em muốn làm phi hành gia. Em sẽ lái tàu vũ trụ lên mặt trăng!"],
        ["Mia", "Will it really happen?", "Chuyện đó có thật sự xảy ra không?"],
        ["Dr. Ana", "Maybe! Study hard and it will.", "Có thể lắm! Học chăm chỉ thì sẽ thành thật."]] },
      { image: img("story-5"), alt: "Morning: the sun comes up over the hill; Sam points at the sun and Mia laughs", lines: [
        ["Sam", "Look, the sun! One day, I’ll travel to the sun, too.", "Nhìn kìa, mặt trời! Một ngày nào đó, em cũng sẽ bay tới mặt trời."],
        ["Mia", "No, you won’t! The sun is too hot!", "Không đâu! Mặt trời nóng quá mà!"]] },
    ],
  };

  /* the forecast telescope (Lesson 2 builder): who, what, and will or won't */
  const who = [
    { name: "People", they: "they", image: img("people"), vi: "con người", viCap: "Con người" },
    { name: "Robots", they: "they", image: img("robot"), vi: "rô-bốt", viCap: "Rô-bốt" },
    { name: "Mia", they: "she", image: img("mia-portrait"), vi: "Mia", viCap: "Mia" },
    { name: "Sam", they: "he", image: img("sam-portrait"), vi: "Sam", viCap: "Sam" },
  ];
  const acts = [
    { verb: "travel", rest: "to Mars", vi: "du hành lên sao Hỏa", image: img("mars") },
    { verb: "live", rest: "on the moon", vi: "sống trên mặt trăng", image: img("moon-home") },
    { verb: "fly", rest: "a spaceship", vi: "lái tàu vũ trụ", image: img("spaceship") },
    { verb: "see", rest: "a satellite", vi: "nhìn thấy vệ tinh", image: img("satellite") },
  ];
  const forecastRows = [];
  who.forEach((p, i) => acts.forEach((a, j) => [true, false].forEach((yes, k) => forecastRows.push({
    pick: [i, j, k],
    q: `[be:Will] [who:${p.name === "People" || p.name === "Robots" ? p.name.toLowerCase() : p.name}] [key:${a.verb}] [plain:${a.rest}]?`,
    a: yes ? `[plain:Yes, ${p.they} will.] [who:${p.name}] [be:will] [key:${a.verb}] [plain:${a.rest}].`
      : `[plain:No, ${p.they} won’t.] [who:${p.name}] [be:won’t] [key:${a.verb}] [plain:${a.rest}].`,
    qVi: `${p.viCap} sẽ ${a.vi} chứ?`,
    aVi: yes ? `Có. ${p.viCap} sẽ ${a.vi}.` : `Không. ${p.viCap} sẽ không ${a.vi}.`,
    image: a.image, tag: yes ? "will" : "won’t",
  }))));

  /* the presentation's own slide (forecast): will it happen? the class says yes or no before the answer shows */
  const forecasts = [
    { image: img("mars"), q: "Will people travel to Mars?", qVi: "Con người sẽ du hành lên sao Hỏa chứ?", yes: true, a: "Yes, they will. People will travel to Mars.", aVi: "Có. Con người sẽ du hành lên sao Hỏa." },
    { image: img("wont-sun"), q: "Will we live on the sun?", qVi: "Chúng ta sẽ sống trên mặt trời chứ?", yes: false, a: "No, we won’t. The sun is too hot!", aVi: "Không. Mặt trời quá nóng!" },
    { image: img("robots-help"), q: "Will robots help us at home?", qVi: "Rô-bốt sẽ giúp chúng ta ở nhà chứ?", yes: true, a: "Yes, they will. Robots will help us.", aVi: "Có. Rô-bốt sẽ giúp chúng ta." },
    { image: img("wont-dogs"), q: "Will dogs drive cars?", qVi: "Chó sẽ lái ô tô chứ?", yes: false, a: "No, they won’t. Dogs won’t drive cars.", aVi: "Không. Chó sẽ không lái ô tô." },
    { image: img("moon-home"), q: "Will we live on the moon?", qVi: "Chúng ta sẽ sống trên mặt trăng chứ?", yes: true, a: "Yes, we will. Lan thinks there will be big cities there.", aVi: "Có. Lan nghĩ ở đó sẽ có những thành phố lớn." },
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 56) ---------- */
    {
      id: "1", title: "Space", titleVi: "Không gian vũ trụ", sub: "Space words, and a night at the observatory", subVi: "Từ vựng về vũ trụ và một đêm ở đài thiên văn",
      stop: img("rocket"), page: 56, cols: 5,
      words: [
        w("future", "tương lai", "future", "Will people travel to Mars in the future?", "Trong tương lai con người sẽ du hành lên sao Hỏa không?", { tag: "time", zoom: [65, 30, 2] }),
        w("travel", "du hành, đi xa", "travel", "I want to travel to the moon.", "Mình muốn đi lên mặt trăng.", { tag: "act", zoom: [68, 52, 2] }),
        w("satellite", "vệ tinh", "satellite", "A satellite goes around the Earth.", "Vệ tinh bay quanh Trái Đất.", { tag: "sky", zoom: [38, 45, 2.2] }),
        w("moon", "mặt trăng", "moon", "The moon is so big tonight.", "Tối nay mặt trăng to quá.", { tag: "sky", zoom: [50, 24, 2.4] }),
        w("sun", "mặt trời", "sun", "The sun is very hot.", "Mặt trời rất nóng.", { tag: "sky", zoom: [50, 40, 2] }),
        w("planets", "các hành tinh", "planets", "Mars and Earth are planets.", "Sao Hỏa và Trái Đất là các hành tinh.", { tag: "sky", zoom: [72, 45, 2.6] }),
        w("rocket", "tên lửa", "rocket", "The rocket goes up into space.", "Tên lửa bay lên vũ trụ.", { tag: "ship", zoom: [50, 38, 2.2] }),
        w("astronaut", "phi hành gia", "astronaut", "I want to be an astronaut.", "Mình muốn làm phi hành gia.", { tag: "ship", zoom: [40, 24, 2.6] }),
        w("star", "ngôi sao", "star", "Look at that bright star!", "Nhìn ngôi sao sáng kia kìa!", { tag: "sky", zoom: [50, 36, 2.4] }),
        w("spaceship", "tàu vũ trụ", "spaceship", "I’ll fly a spaceship to the moon.", "Mình sẽ lái tàu vũ trụ lên mặt trăng.", { tag: "ship", zoom: [60, 36, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Look at · Nhìn kìa", title: "Show the sky", titleVi: "Chỉ lên bầu trời", formula: "Look at + the + things!",
          en: "Say Look at + the thing to show your friend.", vi: "Nói Look at + vật để chỉ cho bạn xem.", image: img("story-1"),
          examples: [["Look at the stars!", "Nhìn những ngôi sao kìa!"], ["Look at the moon!", "Nhìn mặt trăng kìa!"]] },
        { step: "Want to be · Muốn làm", title: "Say your dream job", titleVi: "Nói nghề mơ ước", formula: "I + want to be + an astronaut.",
          en: "Say I want to be + a job.", vi: "Nói I want to be + nghề nghiệp.", image: img("story-4"),
          examples: [["I want to be an astronaut.", "Em muốn làm phi hành gia."], ["I want to be a teacher.", "Em muốn làm giáo viên."]] },
        { step: "Really? · Thật không?", title: "Will it really happen?", titleVi: "Có thật sự xảy ra không?", formula: "Will it really happen? → Maybe! · Yes, I think so.",
          en: "Ask Will it really happen? Answer Maybe! or Yes, I think so.", vi: "Hỏi Will it really happen? Đáp Maybe! hoặc Yes, I think so.", image: img("story-4"),
          examples: [["Will it really happen? Maybe!", "Chuyện đó có thật sự xảy ra không? Có thể lắm!"], ["Will people travel to Mars? Yes, I think so.", "Con người sẽ lên sao Hỏa chứ? Có, mình nghĩ vậy."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Look!", build: [["[ask:Look at]", "nhìn"], ["[plain:the]", "những"], ["[key:stars]!", "ngôi sao"]], vi: "Nhìn những ngôi sao kìa!" },
        { step: 1, bad: "Look the moon!", line: "[ask:Look at] [plain:the] [key:moon]!", vi: "Nhớ có at: Look at the moon!" },
        { step: 2, image: img("story-4"), top: "My dream", build: [["[who:I]", "em"], ["[be:want to be]", "muốn làm"], ["[key:an astronaut].", "phi hành gia"]], vi: "Em muốn làm phi hành gia." },
        { step: 2, bad: "I want to be a astronaut.", line: "[who:I] [be:want to be] [key:an astronaut].", vi: "astronaut bắt đầu bằng nguyên âm a → dùng an." },
        { step: 3, image: img("story-4"), top: "Really?", build: [["[be:Will]", "sẽ"], ["[who:it]", "chuyện đó"], ["[plain:really]", "thật sự"], ["[key:happen]?", "xảy ra"]], vi: "Chuyện đó có thật sự xảy ra không?" },
        { step: 3, image: img("story-2"), top: "Answer", line: "[plain:Maybe!] [plain:Yes,] [who:I] [key:think so].", vi: "Có thể lắm! Có, mình nghĩ vậy." },
        { step: 1, image: img("story-3"), ask: { q: "[ask:What’s] [plain:that moving light]?", a: "[who:It’s] [key:a satellite]." }, vi: "Ánh sáng di chuyển kia là gì?", aVi: "Đó là một vệ tinh." },
        { step: 2, image: img("astronaut"), ask: { q: "[ask:What] [be:do] [who:you] [key:want to be]?", a: "[who:I] [be:want to be] [key:an astronaut]." }, vi: "Em muốn làm nghề gì?", aVi: "Em muốn làm phi hành gia." },
      ] },
      story,
      oops: { wrong: "I want to be a astronaut.", right: "I want to be an astronaut.", tip: "Before a, e, i, o, u sounds, say an.", tipVi: "Trước âm a, e, i, o, u dùng an." },
    },

    /* ---------- Lesson 2 · Grammar (page 57) ---------- */
    {
      id: "2", title: "Will it happen?", titleVi: "Chuyện đó sẽ xảy ra chứ?", sub: "Make predictions with will and won’t", subVi: "Dự đoán với will và won’t",
      stop: img("mars"), page: 57, cols: 3,
      words: [
        w("People will travel to Mars.", "Con người sẽ du hành lên sao Hỏa.", "mars", "In the future, people will travel to Mars.", "Trong tương lai, con người sẽ du hành lên sao Hỏa.", { tag: "will" }),
        w("I will be an astronaut.", "Mình sẽ là phi hành gia.", "will-astronaut", "I’ll be an astronaut one day.", "Một ngày nào đó mình sẽ là phi hành gia.", { tag: "will" }),
        w("Robots will help us.", "Rô-bốt sẽ giúp chúng ta.", "robots-help", "Robots will help us at home.", "Rô-bốt sẽ giúp chúng ta ở nhà.", { tag: "will" }),
        w("We won’t live on the sun.", "Chúng ta sẽ không sống trên mặt trời.", "wont-sun", "We won’t live on the sun. It’s too hot!", "Chúng ta sẽ không sống trên mặt trời. Nó quá nóng!", { tag: "won’t" }),
        w("Dogs won’t drive cars.", "Chó sẽ không lái ô tô.", "wont-dogs", "Dogs won’t drive cars. That’s silly!", "Chó sẽ không lái ô tô. Thật buồn cười!", { tag: "won’t" }),
        w("Will we live on the moon?", "Chúng ta sẽ sống trên mặt trăng chứ?", "moon-home", "Will we live on the moon? Yes, we will.", "Chúng ta sẽ sống trên mặt trăng chứ? Có, chúng ta sẽ sống.", { tag: "ask" }),
      ],
      grammar: { title: "Will and won’t", titleVi: "Will và won’t", steps: [
        { step: "Will · Sẽ", title: "Say what will happen", titleVi: "Nói điều sẽ xảy ra", formula: "Person + will + verb",
          arrows: [["People travel.", "People will travel.", "Nói về tương lai → thêm will trước động từ."], ["will travels", "will travel", "Sau will, động từ giữ nguyên, không thêm s."], ["I will", "I’ll", "Dạng rút gọn: I’ll, you’ll, we’ll, they’ll."]],
          en: "Put will before the verb to talk about the future.", vi: "Đặt will trước động từ để nói về tương lai.", images: [img("people"), img("mars")],
          examples: [["People will travel to Mars.", "Con người sẽ du hành lên sao Hỏa."], ["I’ll be an astronaut.", "Mình sẽ là phi hành gia."]] },
        { step: "Won’t · Sẽ không", title: "Say what won’t happen", titleVi: "Nói điều sẽ không xảy ra", formula: "Person + won’t + verb",
          arrows: [["will not", "won’t", "will not viết ngắn là won’t."], ["We will live …", "We won’t live …", "Phủ định → won’t thay cho will."], ["won’t lives", "won’t live", "Sau won’t, động từ cũng giữ nguyên."]],
          en: "Put won’t before the verb for no.", vi: "Đặt won’t trước động từ để nói sẽ không.", images: [img("wont-sun")],
          examples: [["We won’t live on the sun.", "Chúng ta sẽ không sống trên mặt trời."], ["Dogs won’t drive cars.", "Chó sẽ không lái ô tô."]] },
        { step: "Will …? · Sẽ … chứ?", title: "Ask about the future", titleVi: "Hỏi về tương lai", formula: "Will + person + verb? → Yes, … will. · No, … won’t.",
          arrows: [["We will live …", "Will we live …?", "Muốn hỏi → đưa Will lên đầu câu."], ["Yes, we live.", "Yes, we will.", "Trả lời ngắn: Yes + người + will."], ["No, we not.", "No, we won’t.", "Không → No + người + won’t."]],
          en: "Put Will first to ask. Answer with will or won’t.", vi: "Đưa Will lên đầu để hỏi. Trả lời bằng will hoặc won’t.", images: [img("moon-home")],
          examples: [["Will we live on the moon? Yes, we will.", "Chúng ta sẽ sống trên mặt trăng chứ? Có."], ["Will dogs drive cars? No, they won’t.", "Chó sẽ lái ô tô chứ? Không."]] },
      ], slides: [
        { step: 1, pair: ["People travel.", "People will travel."], mark: "→", vi: "Nói về tương lai: thêm will.", say: "People travel. People will travel." },
        { step: 1, images: [img("people"), img("mars")], top: "The future", build: [["[who:People]", "con người"], ["[be:will]", "sẽ"], ["[key:travel]", "du hành"], ["[plain:to Mars].", "lên sao Hỏa"]], vi: "Con người sẽ du hành lên sao Hỏa." },
        { step: 1, pair: ["I will", "I’ll"], vi: "I will viết ngắn là I’ll.", say: "I will. I’ll." },
        { step: 1, bad: "Robots will helps us.", line: "[who:Robots] [be:will] [key:help] [plain:us].", vi: "Sau will, động từ không thêm s." },
        { step: 2, image: img("wont-sun"), top: "Not this!", build: [["[who:We]", "chúng ta"], ["[be:won’t]", "sẽ không"], ["[key:live]", "sống"], ["[plain:on the sun].", "trên mặt trời"]], vi: "Chúng ta sẽ không sống trên mặt trời." },
        { step: 2, pair: ["will not", "won’t"], vi: "will not viết ngắn là won’t.", say: "will not. won’t." },
        { step: 3, image: img("moon-home"), top: "Ask", build: [["[be:Will]", "sẽ … chứ"], ["[who:we]", "chúng ta"], ["[key:live]", "sống"], ["[plain:on the moon]?", "trên mặt trăng"]], vi: "Chúng ta sẽ sống trên mặt trăng chứ?" },
        { step: 3, image: img("moon-home"), top: "Yes!", line: "[plain:Yes,] [who:we] [be:will].", vi: "Có, chúng ta sẽ sống." },
        { step: 3, image: img("wont-dogs"), top: "No!", line: "[plain:No,] [who:they] [be:won’t].", vi: "Không, chúng sẽ không." },
        { step: 1, images: [img("robot"), img("robots-help")], ask: { q: "[ask:What] [be:will] [who:robots] [key:do]?", a: "[who:Robots] [be:will] [key:help] [plain:us]." }, vi: "Rô-bốt sẽ làm gì?", aVi: "Rô-bốt sẽ giúp chúng ta." },
        { step: 3, image: img("wont-dogs"), ask: { q: "[be:Will] [who:dogs] [key:drive] [plain:cars]?", a: "[plain:No,] [who:they] [be:won’t]." }, vi: "Chó sẽ lái ô tô chứ?", aVi: "Không, chúng sẽ không." },
      ] },
      builder: {
        how: "Pick who, what, and will or won’t. Tap a line to hear it.", howVi: "Chọn ai, làm gì, và will hay won’t. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: who.map((p) => ({ label: p.name, image: p.image })) },
          { label: "Do what?", labelVi: "Làm gì?", options: acts.map((a) => ({ label: `${a.verb} ${a.rest}`, image: a.image })) },
          { label: "Will it happen?", labelVi: "Có xảy ra không?", options: [{ label: "will" }, { label: "won’t" }] },
        ],
        rows: forecastRows,
        legend: [["be", "Will / will / won’t"], ["who", "who"], ["key", "the verb"], ["plain", "the rest"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Forecast", answerLabelVi: "Dự đoán",
      },
      oops: { wrong: "People will travels to Mars.", right: "People will travel to Mars.", tip: "will + verb, with no s.", tipVi: "will + động từ, không thêm s." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 58) ---------- */
    {
      id: "3", title: "When will it happen?", titleVi: "Khi nào chuyện đó sẽ xảy ra?", sub: "Time words for the future, and the song", subVi: "Từ chỉ thời gian trong tương lai và bài hát",
      stop: img("moon-landing"), page: 58, cols: 3,
      words: [
        w("tomorrow", "ngày mai", "tomorrow", "Tomorrow, we’ll pack our bags.", "Ngày mai, chúng mình sẽ xếp hành lý.", { tag: "soon" }),
        w("next week", "tuần sau", "next-week", "Next week, we’ll fly to the space station.", "Tuần sau, chúng mình sẽ bay tới trạm vũ trụ.", { tag: "later" }),
        w("in two weeks", "hai tuần nữa", "in-two-weeks", "We’ll land on the moon in two weeks.", "Hai tuần nữa chúng mình sẽ đáp xuống mặt trăng.", { tag: "later" }),
        w("soon", "sớm, chẳng bao lâu nữa", "soon", "The rocket will go up soon.", "Tên lửa sẽ sớm bay lên.", { tag: "soon" }),
        w("later", "lát nữa, sau đó", "later", "I’ll call you later.", "Lát nữa mình sẽ gọi cho bạn.", { tag: "soon" }),
        w("next year", "năm sau", "next-year", "Next year, we’ll come home.", "Năm sau, chúng mình sẽ về nhà.", { tag: "later" }),
      ],
      song: { title: "A trip to the moon!", titleVi: "Chuyến đi lên mặt trăng!", page: 58,
        note: "Sing the song with the class from the Student Book. Listen for will, tomorrow, soon and the moon.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe các từ will, tomorrow, soon và moon.", listenFor: ["will", "tomorrow", "soon", "the moon"] },
      plan: {
        title: "Our trip to the moon", titleVi: "Chuyến đi lên mặt trăng của chúng mình",
        steps: [
          { when: "Tomorrow", vi: "Ngày mai", en: "Tomorrow, we’ll pack our bags.", enVi: "Ngày mai, chúng mình sẽ xếp hành lý.", image: img("pack-bags") },
          { when: "Next week", vi: "Tuần sau", en: "Next week, we’ll fly to the space station.", enVi: "Tuần sau, chúng mình sẽ bay tới trạm vũ trụ.", image: img("space-station") },
          { when: "In two weeks", vi: "Hai tuần nữa", en: "In two weeks, we’ll land on the moon.", enVi: "Hai tuần nữa, chúng mình sẽ đáp xuống mặt trăng.", image: img("moon-landing") },
          { when: "Next year", vi: "Năm sau", en: "Next year, we’ll come home.", enVi: "Năm sau, chúng mình sẽ về nhà.", image: img("come-home") },
        ],
        source: "Our own mission plan, with the time words of Student Book page 58.",
        sourceVi: "Kế hoạch chuyến bay do chúng mình viết, dùng các từ chỉ thời gian của trang 58.",
      },
      grammar: { title: "Time words", titleVi: "Từ chỉ thời gian", steps: [
        { step: "When? · Khi nào?", title: "Add a time word", titleVi: "Thêm từ chỉ thời gian", formula: "Person + will + verb + time word",
          arrows: [["We’ll fly.", "We’ll fly next week.", "Nói khi nào → thêm từ chỉ thời gian ở cuối câu."], ["We’ll fly next week.", "Next week, we’ll fly.", "Có thể đưa lên đầu câu, nhớ thêm dấu phẩy."]],
          en: "Put the time word at the end, or at the start with a comma.", vi: "Đặt từ chỉ thời gian ở cuối câu, hoặc ở đầu câu kèm dấu phẩy.", images: [img("space-station"), img("next-week")],
          examples: [["We’ll fly to the space station next week.", "Tuần sau chúng mình sẽ bay tới trạm vũ trụ."], ["Tomorrow, we’ll pack our bags.", "Ngày mai, chúng mình sẽ xếp hành lý."]] },
        { step: "In … · … nữa", title: "In two weeks", titleVi: "Hai tuần nữa", formula: "in + number + days / weeks / years",
          arrows: [["two weeks", "in two weeks", "Tính từ hôm nay → thêm in."], ["in two week", "in two weeks", "Từ hai trở lên → weeks, days, years có s."], ["in one week", "next week", "Một tuần nữa → thường nói next week."]],
          en: "Say in + a number + weeks for a time from now.", vi: "Nói in + số + weeks để chỉ khoảng thời gian tính từ bây giờ.", images: [img("in-two-weeks"), img("moon-landing")],
          examples: [["We’ll land on the moon in two weeks.", "Hai tuần nữa chúng mình sẽ đáp xuống mặt trăng."], ["I’ll be ten in three days.", "Ba ngày nữa mình sẽ tròn mười tuổi."]] },
      ], slides: [
        { step: 1, images: [img("space-station")], top: "When?", build: [["[who:We]", "chúng mình"], ["[be:’ll]", "sẽ"], ["[key:fly]", "bay"], ["[plain:to the space station]", "tới trạm vũ trụ"], ["[ask:next week].", "tuần sau"]], vi: "Tuần sau chúng mình sẽ bay tới trạm vũ trụ." },
        { step: 1, image: img("pack-bags"), top: "At the start", line: "[ask:Tomorrow], [who:we] [be:’ll] [key:pack] [plain:our bags].", vi: "Ngày mai, chúng mình sẽ xếp hành lý." },
        { step: 1, image: img("soon"), line: "[who:The rocket] [be:will] [key:go up] [ask:soon].", vi: "Tên lửa sẽ sớm bay lên." },
        { step: 2, pair: ["two weeks", "in two weeks"], mark: "→", vi: "Tính từ hôm nay: thêm in.", say: "two weeks. in two weeks." },
        { step: 2, image: img("moon-landing"), top: "In two weeks", build: [["[who:We]", "chúng mình"], ["[be:’ll]", "sẽ"], ["[key:land]", "đáp xuống"], ["[plain:on the moon]", "mặt trăng"], ["[ask:in two weeks].", "hai tuần nữa"]], vi: "Hai tuần nữa chúng mình sẽ đáp xuống mặt trăng." },
        { step: 2, bad: "We’ll land in two week.", line: "[who:We] [be:’ll] [key:land] [ask:in two weeks].", vi: "two → weeks có s." },
        { step: 1, image: img("come-home"), ask: { q: "[ask:When] [be:will] [who:they] [key:come] [plain:home]?", a: "[who:They] [be:’ll] [key:come] [plain:home] [ask:next year]." }, vi: "Khi nào họ sẽ về nhà?", aVi: "Năm sau họ sẽ về nhà." },
        { step: 2, image: img("in-two-weeks"), ask: { q: "[plain:two weeks from now] = ?", a: "[ask:in two weeks]" }, vi: "Hai tuần nữa nói thế nào?", aVi: "in two weeks" },
      ] },
      oops: { wrong: "We will land on the moon in two week.", right: "We will land on the moon in two weeks.", tip: "in + two or more + weeks, with s.", tipVi: "in + từ hai trở lên + weeks, có s." },
    },

    /* ---------- Lesson 4 · Phonics (page 59) ---------- */
    {
      id: "4", title: "au, aw, or", titleVi: "Âm au, aw, or", sub: "Three spellings, one sound", subVi: "Ba cách viết, cùng một âm",
      stop: img("horse"), page: 59, cols: 3,
      words: [
        w("sauce", "nước sốt", "sauce", "Tomato sauce, please.", "Cho mình nước sốt cà chua nhé.", { tag: "au" }),
        w("caught", "đã bắt được", "caught", "Sam caught the ball.", "Sam đã bắt được quả bóng.", { tag: "au" }),
        w("saw", "đã nhìn thấy", "saw", "I saw a star last night.", "Tối qua mình đã nhìn thấy một ngôi sao.", { tag: "aw" }),
        w("paw", "bàn chân (con vật)", "paw", "The dog has a muddy paw.", "Chú chó có một bàn chân lấm bùn.", { tag: "aw" }),
        w("horse", "con ngựa", "horse", "The horse is brown.", "Con ngựa màu nâu.", { tag: "or" }),
        w("sport", "môn thể thao", "sport", "My favorite sport is soccer.", "Môn thể thao mình thích nhất là bóng đá.", { tag: "or" }),
        w("astronaut", "phi hành gia", "astronaut", "The astronaut is in space.", "Phi hành gia đang ở ngoài vũ trụ.", { tag: "au", extra: true }),
        w("draw", "vẽ", "draw", "Draw a rocket.", "Vẽ một tên lửa.", { tag: "aw", extra: true }),
        w("fork", "cái nĩa", "fork", "A fork and a spoon.", "Một cái nĩa và một cái thìa.", { tag: "or", extra: true }),
      ],
      chant: { en: "I saw a dog play a sport. It caught the ball with its paw!", vi: "Mình đã thấy một chú chó chơi thể thao. Nó bắt được quả bóng bằng chân!" },
      sorter: {
        title: "Sound craters", titleVi: "Hố âm thanh",
        how: "Tap the word to hear it, then pick its spelling.", howVi: "Chạm để nghe từ, rồi chọn cách viết của âm.",
        options: ["au", "aw", "or"],
        items: [
          { word: "sauce", vi: "nước sốt", answer: "au", image: img("sauce") },
          { word: "paw", vi: "bàn chân", answer: "aw", image: img("paw") },
          { word: "sport", vi: "thể thao", answer: "or", image: img("sport") },
          { word: "astronaut", vi: "phi hành gia", answer: "au", image: img("astronaut") },
          { word: "draw", vi: "vẽ", answer: "aw", image: img("draw") },
          { word: "fork", vi: "cái nĩa", answer: "or", image: img("fork") },
        ],
      },
      grammar: { title: "One sound, three spellings", titleVi: "Một âm, ba cách viết", steps: [
        { step: "au", title: "au in the middle", titleVi: "au ở giữa từ", formula: "s + au + ce → sauce",
          arrows: [["s … au … ce", "sauce", "au đọc là /ɔː/, giống âm “o” kéo dài."], ["au", "astronaut, caught", "au thường nằm ở giữa từ."]],
          en: "au says the long o sound, often in the middle.", vi: "au đọc như “o” kéo dài, thường ở giữa từ.", image: img("sauce"),
          examples: [["au, au, sauce", "au, au, nước sốt"], ["au, au, caught", "au, au, đã bắt được"]] },
        { step: "aw", title: "aw at the end", titleVi: "aw ở cuối từ", formula: "s + aw → saw",
          arrows: [["s … aw", "saw", "aw cũng đọc là /ɔː/."], ["aw", "paw, draw", "aw thường nằm ở cuối từ."]],
          en: "aw says the same sound, often at the end.", vi: "aw đọc giống hệt, thường ở cuối từ.", image: img("saw"),
          examples: [["aw, aw, saw", "aw, aw, đã nhìn thấy"], ["aw, aw, paw", "aw, aw, bàn chân"]] },
        { step: "or", title: "or before a letter", titleVi: "or trước một phụ âm", formula: "h + or + se → horse",
          arrows: [["h … or … se", "horse", "or cũng đọc là /ɔː/."], ["or", "sport, fork", "or thường đứng trước một phụ âm."]],
          en: "or says the same sound too.", vi: "or cũng đọc như vậy.", image: img("horse"),
          examples: [["or, or, horse", "or, or, con ngựa"], ["or, or, sport", "or, or, môn thể thao"]] },
      ], slides: [
        { step: 1, image: img("sauce"), top: "au", build: [["[key:s]", "âm s"], ["[be:au]", "âm /ɔː/"], ["[plain:s|be:au|plain:ce]", "nước sốt"]], vi: "s + au + ce = sauce", say: "s. au. sauce." },
        { step: 1, image: img("caught"), top: "au", line: "[plain:c|be:au|plain:ght]", vi: "đã bắt được", say: "au. caught." },
        { step: 2, image: img("saw"), top: "aw", build: [["[key:s]", "âm s"], ["[who:aw]", "âm /ɔː/"], ["[plain:s|who:aw]", "đã nhìn thấy"]], vi: "s + aw = saw", say: "s. aw. saw." },
        { step: 2, image: img("paw"), top: "aw", line: "[plain:p|who:aw]", vi: "bàn chân", say: "aw. paw." },
        { step: 3, image: img("horse"), top: "or", build: [["[key:h]", "âm h"], ["[ask:or]", "âm /ɔː/"], ["[plain:h|ask:or|plain:se]", "con ngựa"]], vi: "h + or + se = horse", say: "h. or. horse." },
        { step: 3, image: img("sport"), top: "or", line: "[plain:sp|ask:or|plain:t]", vi: "môn thể thao", say: "or. sport." },
        { step: 3, images: [img("saw"), img("sport")], top: "Say it!", line: "[plain:I] [who:saw] [plain:a dog play a] [ask:sport].", vi: "Mình đã thấy chú chó chơi thể thao.", say: "I saw a dog play a sport." },
        { step: 2, images: [img("caught"), img("paw")], top: "Say it!", line: "[plain:It] [be:caught] [plain:the ball with its] [who:paw]!", vi: "Nó bắt bóng bằng chân!", say: "It caught the ball with its paw!" },
        { step: 1, image: img("astronaut"), ask: { q: "[plain:astron _ _ t]: [be:au], [who:aw] [plain:or] [ask:or]?", a: "[plain:astron|be:au|plain:t]" }, vi: "Từ này viết bằng au, aw hay or?", aVi: "astronaut: viết bằng au.", say: "Which spelling? astronaut." },
        { step: 2, image: img("draw"), ask: { q: "[plain:dr _ _]: [be:au], [who:aw] [plain:or] [ask:or]?", a: "[plain:dr|who:aw]" }, vi: "Từ này viết bằng au, aw hay or?", aVi: "draw: viết bằng aw.", say: "Which spelling? draw." },
      ] },
      oops: { right: "au · aw · or", rightVi: "au · aw · or", tip: "Three spellings, one long o sound. aw likes the end of a word.", tipVi: "Ba cách viết, cùng một âm “o” kéo dài. aw hay đứng ở cuối từ." },
    },

    /* ---------- Lesson 5 · Reading (page 60) ---------- */
    {
      id: "5", title: "The Future forum", titleVi: "Diễn đàn Tương lai", sub: "Read children’s predictions online", subVi: "Đọc những dự đoán của các bạn trên mạng",
      stop: img("forum"), page: 60, cols: 3,
      words: [
        w("online forum", "diễn đàn trên mạng", "forum", "I read an online forum about the future.", "Mình đọc một diễn đàn trên mạng về tương lai.", { tag: "read" }),
        w("robot", "rô-bốt", "robot", "A robot will clean my room.", "Một con rô-bốt sẽ dọn phòng cho mình.", { tag: "thing" }),
        w("city", "thành phố", "city", "There will be a city on the moon.", "Sẽ có một thành phố trên mặt trăng.", { tag: "place" }),
        w("air", "không khí", "air", "There’s no air on the moon.", "Trên mặt trăng không có không khí.", { tag: "thing" }),
        w("flying car", "ô tô bay", "flying-car", "Cars will fly!", "Ô tô sẽ bay!", { tag: "thing" }),
        w("vacation", "kỳ nghỉ", "vacation", "We’ll go on vacation to space.", "Chúng mình sẽ đi nghỉ ở ngoài vũ trụ.", { tag: "place" }),
      ],
      forum: {
        title: "The Future", titleVi: "Tương lai",
        topic: "What will life be like in 50 years?", topicVi: "Cuộc sống sẽ như thế nào trong 50 năm nữa?",
        posts: [
          { who: "Lan", age: 10, image: img("lan"), en: "I think people will live on the moon in 50 years. There will be big cities there!", key: "people will live on the moon", vi: "Mình nghĩ 50 năm nữa con người sẽ sống trên mặt trăng. Sẽ có những thành phố lớn ở đó!" },
          { who: "Ben", age: 9, image: img("ben"), en: "I don’t think so. The moon is very cold and there’s no air. But I think robots will clean our houses.", key: "robots will clean our houses", to: "Lan", vi: "Mình không nghĩ vậy. Mặt trăng rất lạnh và không có không khí. Nhưng mình nghĩ rô-bốt sẽ dọn nhà cho chúng ta." },
          { who: "Kim", age: 11, image: img("kim"), en: "I think cars will fly! We won’t need roads.", key: "cars will fly", vi: "Mình nghĩ ô tô sẽ bay! Chúng ta sẽ không cần đường nữa." },
          { who: "Tom", age: 10, image: img("tom"), en: "I don’t think cars will fly. But we will go on vacation to space!", key: "we will go on vacation to space", to: "Kim", vi: "Mình không nghĩ ô tô sẽ bay. Nhưng chúng ta sẽ đi nghỉ ở ngoài vũ trụ!" },
        ],
        /* before reading: the ideas in the posts, as pictures. who: the same ideas in other words, and the words in the post that prove it */
        ideas: [["people on the moon", img("moon-home")], ["robots at home", img("robots-help")], ["flying cars", img("flying-car")], ["vacations in space", img("vacation")]],
        who: [
          { line: "Robots will do the housework.", vi: "Rô-bốt sẽ làm việc nhà.", answer: "Ben", proof: "robots will clean our houses" },
          { line: "The moon will have big cities.", vi: "Mặt trăng sẽ có những thành phố lớn.", answer: "Lan", proof: "There will be big cities there!" },
          { line: "Cars won’t use roads.", vi: "Ô tô sẽ không dùng đường nữa.", answer: "Kim", proof: "We won’t need roads." },
          { line: "Families will have vacations in space.", vi: "Các gia đình sẽ đi nghỉ ngoài vũ trụ.", answer: "Tom", proof: "we will go on vacation to space!" },
        ],
        source: "Our own short posts for the forum reading on Student Book page 60.",
        sourceVi: "Các bài viết ngắn do chúng mình viết cho bài đọc diễn đàn trang 60.",
      },
      grammar: { title: "What do you think?", titleVi: "Em nghĩ sao?", steps: [
        { step: "I think · Mình nghĩ", title: "Give a prediction", titleVi: "Đưa ra dự đoán", formula: "I think + person + will + verb",
          arrows: [["People will live on the moon.", "I think people will live on the moon.", "Nói ý kiến của mình → thêm I think ở đầu."], ["I think people live …", "I think people will live …", "Dự đoán tương lai → nhớ có will."]],
          en: "Say I think before your prediction.", vi: "Nói I think trước dự đoán của em.", images: [img("lan"), img("city")],
          examples: [["I think people will live on the moon.", "Mình nghĩ con người sẽ sống trên mặt trăng."], ["I think cars will fly.", "Mình nghĩ ô tô sẽ bay."]] },
        { step: "I don’t think · Mình không nghĩ", title: "Say you don’t agree", titleVi: "Nói mình không đồng ý", formula: "I don’t think + person + will + verb · I don’t think so.",
          arrows: [["I think cars won’t fly.", "I don’t think cars will fly.", "Người ta thường nói I don’t think … will."], ["Lan: … on the moon.", "Ben: I don’t think so.", "Không đồng ý với bạn → I don’t think so."]],
          en: "Say I don’t think … will, or just I don’t think so.", vi: "Nói I don’t think … will, hoặc chỉ cần I don’t think so.", images: [img("tom"), img("flying-car")],
          examples: [["I don’t think cars will fly.", "Mình không nghĩ ô tô sẽ bay."], ["I don’t think so.", "Mình không nghĩ vậy."]] },
      ], slides: [
        { step: 1, images: [img("lan"), img("city")], top: "Lan thinks", build: [["[ask:I think]", "mình nghĩ"], ["[who:people]", "con người"], ["[be:will]", "sẽ"], ["[key:live]", "sống"], ["[plain:on the moon].", "trên mặt trăng"]], vi: "Mình nghĩ con người sẽ sống trên mặt trăng." },
        { step: 1, image: img("kim"), top: "Kim thinks", line: "[ask:I think] [who:cars] [be:will] [key:fly]!", vi: "Mình nghĩ ô tô sẽ bay!" },
        { step: 1, bad: "I think robots clean our houses.", line: "[ask:I think] [who:robots] [be:will] [key:clean] [plain:our houses].", vi: "Dự đoán tương lai: nhớ có will." },
        { step: 2, image: img("ben"), top: "Ben", line: "[ask:I don’t think] [key:so].", vi: "Mình không nghĩ vậy." },
        { step: 2, images: [img("tom"), img("flying-car")], top: "Tom doesn’t think so", build: [["[ask:I don’t think]", "mình không nghĩ"], ["[who:cars]", "ô tô"], ["[be:will]", "sẽ"], ["[key:fly].", "bay"]], vi: "Mình không nghĩ ô tô sẽ bay." },
        { step: 2, pair: ["I think … won’t …", "I don’t think … will …"], mark: "→", vi: "Người ta thường nói I don’t think … will.", say: "I don’t think cars will fly." },
        { step: 1, image: img("tom"), ask: { q: "[ask:What] [be:does] [who:Tom] [key:think]?", a: "[who:He] [key:thinks] [who:we] [be:will] [key:go] [plain:on vacation to space]." }, vi: "Tom nghĩ gì?", aVi: "Bạn ấy nghĩ chúng ta sẽ đi nghỉ ở ngoài vũ trụ." },
        { step: 2, image: img("ben"), ask: { q: "[be:Does] [who:Ben] [key:think] [plain:people will live on the moon]?", a: "[plain:No. He says, “I don’t think so.”]" }, vi: "Ben có nghĩ con người sẽ sống trên mặt trăng không?", aVi: "Không. Bạn ấy nói: “Mình không nghĩ vậy.”" },
      ] },
      oops: { wrong: "I think cars fly in the future.", right: "I think cars will fly in the future.", tip: "A prediction needs will.", tipVi: "Câu dự đoán cần có will." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 61) ---------- */
    {
      id: "6", title: "My future", titleVi: "Tương lai của em", sub: "Listen to predictions, make compound nouns and write", subVi: "Nghe dự đoán, ghép danh từ và viết câu",
      stop: img("sunflower"), page: 61, cols: 3,
      words: [
        w("sunflower", "hoa hướng dương", "sunflower", "sun + flower = sunflower", "mặt trời + hoa = hoa hướng dương", { tag: "sun" }),
        w("sunglasses", "kính râm", "sunglasses", "sun + glasses = sunglasses", "mặt trời + kính = kính râm", { tag: "sun" }),
        w("moonlight", "ánh trăng", "moonlight", "moon + light = moonlight", "mặt trăng + ánh sáng = ánh trăng", { tag: "moon" }),
        w("starfish", "sao biển", "starfish", "star + fish = starfish", "ngôi sao + cá = sao biển", { tag: "star", zoom: [40, 55, 2.4] }),
        w("football", "quả bóng đá", "football", "foot + ball = football", "bàn chân + quả bóng = quả bóng đá", { tag: "more", zoom: [66, 56, 2.6] }),
        w("classroom", "lớp học", "classroom", "class + room = classroom", "lớp + phòng = lớp học", { tag: "more", zoom: [50, 34, 2] }),
      ],
      listen: [
        { who: "Lan", vi: "Lan", image: img("lan"), line: "I think I’ll be an astronaut.", lineVi: "Mình nghĩ mình sẽ làm phi hành gia.", gift: "an astronaut" },
        { who: "Ben", vi: "Ben", image: img("ben"), line: "I think I’ll live in a big city.", lineVi: "Mình nghĩ mình sẽ sống ở một thành phố lớn.", gift: "a big city" },
        { who: "Kim", vi: "Kim", image: img("kim"), line: "I think I’ll have a robot.", lineVi: "Mình nghĩ mình sẽ có một con rô-bốt.", gift: "a robot" },
      ],
      listenOptions: [
        { word: "an astronaut", image: img("astronaut") },
        { word: "a big city", image: img("city") },
        { word: "a robot", image: img("robot") },
      ],
      writing: {
        title: "In the future", titleVi: "Trong tương lai",
        when: ["2050", "ten years", "next year"],
        whenSay: ["In 2050,", "In ten years,", "Next year,"],
        who: ["people", "I", "robots"],
        what: ["live on the moon", "travel to Mars", "drive flying cars", "go on vacation to space"],
      },
      grammar: { title: "Notes and compound nouns", titleVi: "Ghi chú và danh từ ghép", steps: [
        { step: "Notes · Ghi chú", title: "Turn notes into a sentence", titleVi: "Viết ghi chú thành câu", formula: "In + time, + person + will + verb.",
          arrows: [["2050 / people / live on the moon", "In 2050, people will live on the moon.", "Thêm In, dấu phẩy và will."], ["in 2050 people …", "In 2050, people …", "Viết hoa chữ đầu, chấm câu ở cuối."]],
          en: "Add In, a comma, will and a full stop.", vi: "Thêm In, dấu phẩy, will và dấu chấm.", images: [img("moon-home")],
          examples: [["In 2050, people will live on the moon.", "Năm 2050, con người sẽ sống trên mặt trăng."], ["In ten years, I’ll be an astronaut.", "Mười năm nữa, mình sẽ là phi hành gia."]] },
        { step: "Word + word · Ghép từ", title: "Make a compound noun", titleVi: "Ghép danh từ", formula: "word + word → one word",
          arrows: [["sun + flower", "sunflower", "Hai từ ghép lại thành một từ mới."], ["sun flower", "sunflower", "Viết liền, không có khoảng trắng."], ["foot + ball", "football", "Từ sau cho biết đó là vật gì: một quả bóng."]],
          en: "Put two words together to make a new word.", vi: "Ghép hai từ lại thành một từ mới.", images: [img("sunflower"), img("starfish")],
          examples: [["sun plus flower: sunflower", "mặt trời + hoa: hoa hướng dương"], ["star plus fish: starfish", "ngôi sao + cá: sao biển"]] },
      ], slides: [
        { step: 1, image: img("moon-home"), top: "Notes", line: "[plain:2050 / people / live on the moon]", vi: "Ghi chú: 2050 / con người / sống trên mặt trăng" },
        { step: 1, image: img("moon-home"), top: "A sentence", build: [["[ask:In 2050],", "năm 2050"], ["[who:people]", "con người"], ["[be:will]", "sẽ"], ["[key:live]", "sống"], ["[plain:on the moon].", "trên mặt trăng"]], vi: "Năm 2050, con người sẽ sống trên mặt trăng." },
        { step: 1, bad: "in 2050 people live on the moon", line: "[ask:In 2050], [who:people] [be:will] [key:live] [plain:on the moon].", vi: "Viết hoa, thêm dấu phẩy, will và dấu chấm." },
        { step: 2, pair: ["sun + flower", "sunflower"], mark: "→", vi: "Hai từ thành một từ.", say: "sun. flower. sunflower." },
        { step: 2, image: img("moonlight"), top: "moon + light", line: "[key:moon|be:light]", vi: "ánh trăng", say: "moon. light. moonlight." },
        { step: 2, image: img("starfish"), top: "star + fish", line: "[key:star|be:fish]", vi: "sao biển", say: "star. fish. starfish." },
        { step: 2, image: img("sunglasses"), ask: { q: "[key:sun] + [be:glasses] = ?", a: "[key:sun|be:glasses]" }, vi: "Ghép lại thành từ gì?", aVi: "sunglasses: kính râm" },
        { step: 1, image: img("astronaut"), ask: { q: "[plain:ten years / I / be an astronaut]", a: "[ask:In ten years], [who:I] [be:’ll] [key:be] [plain:an astronaut]." }, vi: "Viết ghi chú thành câu.", aVi: "Mười năm nữa, mình sẽ là phi hành gia." },
      ] },
      oops: { wrong: "sun flower", right: "sunflower", tip: "A compound noun is one word.", tipVi: "Danh từ ghép viết liền thành một từ." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "rocket", options: ["rocket", "planets", "star"], image: "assets/img/rocket.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "satellite", options: ["satellite", "sun", "spaceship"], image: "assets/img/satellite.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Who is this?", answer: "astronaut", options: ["astronaut", "satellite", "moon"], image: "assets/img/astronaut.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What are these?", answer: "planets", options: ["planets", "stars", "rockets"], image: "assets/img/planets.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "spaceship", options: ["spaceship", "rocket", "satellite"], image: "assets/img/spaceship.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "It is very hot. We see it in the day. What is it?", answer: "the sun", options: ["the sun", "the moon", "a satellite"], image: "assets/img/sun.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What does Dr. Ana show them?", passage: "Dr. Ana: That red dot is Mars. It’s a planet. Sam: Will people travel to Mars in the future? Dr. Ana: Yes, I think they will! Mia: What’s that moving light? Dr. Ana: It’s a satellite. It goes around the Earth.", answer: "Mars and a satellite", options: ["Mars and a satellite", "a rocket and a horse", "a robot and a car"], hint: "That red dot is …" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "What is the red dot?", passage: "Dr. Ana: That red dot is Mars. It’s a planet. Sam: Will people travel to Mars in the future? Dr. Ana: Yes, I think they will!", answer: "Mars", options: ["Mars", "the moon", "the sun"], hint: "Read what Dr. Ana says." },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What goes around the Earth?", passage: "Mia: What’s that moving light? Dr. Ana: It’s a satellite. It goes around the Earth.", answer: "the satellite", options: ["the satellite", "the sun", "Mars"], hint: "Read the last sentence." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Sam wants to be ___ astronaut.", answer: "an", options: ["an", "a", "the"], image: "assets/img/astronaut.webp" },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Why won’t Sam travel to the sun?", passage: "Sam: Look, the sun! One day, I’ll travel to the sun, too. Mia: No, you won’t! The sun is too hot!", answer: "The sun is too hot.", options: ["The sun is too hot.", "The sun is too small.", "The sun is at night."] },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "It’s night. Look ___ the stars!", answer: "at", accept: ["at"], hint: "Look …", image: "assets/img/star.webp" },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Will it really happen?", words: ["Will", "it", "really", "happen?"] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "People ___ travel to Mars.", answer: "will", options: ["will", "wills", "are"], image: "assets/img/mars.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "We ___ live on the sun. It’s too hot!", answer: "won’t", options: ["won’t", "will", "don’t will"], image: "assets/img/wont-sun.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Robots will ___ us.", answer: "help", options: ["help", "helps", "helping"], image: "assets/img/robots-help.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Will we live on the moon? Yes, we ___.", answer: "will", options: ["will", "won’t", "are"], image: "assets/img/moon-home.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Will dogs drive cars? No, they ___.", answer: "won’t", options: ["won’t", "will", "don’t"], image: "assets/img/wont-dogs.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "We ___ live on the sun. (will not)", answer: "won’t", options: ["won’t", "willn’t", "don’t"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "___ be an astronaut one day. (I will)", answer: "I’ll", options: ["I’ll", "Il’l", "I’m"], image: "assets/img/will-astronaut.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Robots will help us.", options: ["Robots will help us.", "Robots will helps us.", "Robots will helping us."], hint: "will + help", image: "assets/img/robots-help.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is a question?", answer: "Will people travel to Mars?", options: ["Will people travel to Mars?", "People will travel to Mars.", "People won’t travel to Mars."], hint: "Will goes first.", image: "assets/img/mars.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Look at the picture. Which sentence is right?", answer: "I will be an astronaut.", options: ["I will be an astronaut.", "I won’t be an astronaut.", "I will be a dog."], image: "assets/img/will-astronaut.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Dogs ___ drive cars. (will not)", answer: "won’t", accept: ["won’t", "won't", "will not"], image: "assets/img/wont-dogs.webp" },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "People will travel to Mars.", words: ["People", "will", "travel", "to", "Mars."] },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Will we live on the moon?", words: ["Will", "we", "live", "on", "the", "moon?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "The day after today is ___.", answer: "tomorrow", options: ["tomorrow", "next year", "later"], image: "assets/img/tomorrow.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Seven days from now is ___.", answer: "next week", options: ["next week", "tomorrow", "next year"], image: "assets/img/next-week.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Fourteen days from now is ___.", answer: "in two weeks", options: ["in two weeks", "in two week", "next year"], image: "assets/img/in-two-weeks.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "The rocket will go up ___. Get ready!", answer: "soon", options: ["soon", "yesterday", "last year"], image: "assets/img/soon.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "We’ll land on the moon ___ two weeks.", answer: "in", options: ["in", "on", "at"], image: "assets/img/moon-landing.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "When will they come home?", passage: "Tomorrow, we’ll pack our bags. Next week, we’ll fly to the space station. In two weeks, we’ll land on the moon. Next year, we’ll come home.", answer: "next year", options: ["next year", "tomorrow", "next week"], hint: "Read the last sentence." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "What will they do tomorrow?", passage: "Tomorrow, we’ll pack our bags. Next week, we’ll fly to the space station. In two weeks, we’ll land on the moon.", answer: "pack their bags", options: ["pack their bags", "land on the moon", "come home"], hint: "Find the word Tomorrow." },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Where will they fly next week?", passage: "Tomorrow, we’ll pack our bags. Next week, we’ll fly to the space station. In two weeks, we’ll land on the moon.", answer: "to the space station", options: ["to the space station", "to the moon", "to the sun"], hint: "Find “Next week”." },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "We’ll land in two weeks.", options: ["We’ll land in two weeks.", "We’ll land in two week.", "We’ll landing two weeks."], image: "assets/img/moon-landing.webp" },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Yesterday was Monday. Today is Tuesday. ___ is Wednesday.", answer: "Tomorrow", options: ["Tomorrow", "Next week", "Later"] },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "I’ll call you ___. (not now)", answer: "later", accept: ["later", "soon"], image: "assets/img/later.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We’ll fly to the space station next week.", words: ["We’ll", "fly", "to", "the", "space", "station", "next", "week."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which spelling makes the sound in this word?", answer: "au", options: ["au", "aw", "or"], image: "assets/img/sauce.webp", speak: "sauce" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which spelling makes the sound in this word?", answer: "aw", options: ["aw", "au", "or"], image: "assets/img/paw.webp", speak: "paw" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which spelling makes the sound in this word?", answer: "or", options: ["or", "aw", "au"], image: "assets/img/horse.webp", speak: "horse" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "horse", options: ["horse", "sauce", "paw"], image: "assets/img/horse.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "sauce", options: ["sauce", "sport", "saw"], image: "assets/img/sauce.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word has aw?", answer: "draw", options: ["draw", "fork", "caught"], image: "assets/img/draw.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word has or?", answer: "sport", options: ["sport", "saw", "sauce"], image: "assets/img/sport.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Sam ___ the ball.", answer: "caught", options: ["caught", "cowt", "corght"], image: "assets/img/caught.webp" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which letters are in the word? astron _ _ t", answer: "au", options: ["au", "aw", "or"], image: "assets/img/astronaut.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which letters are in the word? f _ _ k", answer: "or", options: ["or", "aw", "au"], image: "assets/img/fork.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Last night I ___ a star. (see)", answer: "saw", image: "assets/img/star.webp", accept: ["saw"], hint: "It ends with aw." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "I eat noodles with a ___. (cái nĩa)", answer: "fork", image: "assets/img/fork.webp", accept: ["fork"], hint: "It has or." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who thinks people will live on the moon?", passage: "Lan: I think people will live on the moon in 50 years. There will be big cities there! Ben: I don’t think so. The moon is very cold and there’s no air. But I think robots will clean our houses.", answer: "Lan", options: ["Lan", "Ben", "Lan and Ben"], hint: "Read what they think." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Why doesn’t Ben think people will live on the moon?", passage: "Ben: I don’t think so. The moon is very cold and there’s no air. But I think robots will clean our houses.", answer: "It’s very cold and there’s no air.", options: ["It’s very cold and there’s no air.", "It’s too small.", "There are no robots."] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What does Ben think robots will do?", passage: "Ben: I don’t think so. The moon is very cold and there’s no air. But I think robots will clean our houses.", answer: "clean our houses", options: ["clean our houses", "drive cars", "go to school"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who thinks cars will fly?", passage: "Kim: I think cars will fly! We won’t need roads. Tom: I don’t think cars will fly. But we will go on vacation to space!", answer: "Kim", options: ["Kim", "Tom", "Kim and Tom"], hint: "Read what they think." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Where does Tom think we will go on vacation?", passage: "Tom: I don’t think cars will fly. But we will go on vacation to space!", answer: "to space", options: ["to space", "to the sun", "to the beach"] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "flying car", options: ["flying car", "rocket", "robot"], image: "assets/img/flying-car.webp" },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Tom thinks cars will fly.", passage: "Tom: I don’t think cars will fly. But we will go on vacation to space!", answer: "False", hint: "Read the first sentence." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Why does Kim say we won’t need roads?", passage: "Kim: I think cars will fly! We won’t need roads.", answer: "Cars will fly.", options: ["Cars will fly.", "There will be no cars.", "We will walk."], hint: "Read the first sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "I ___ people will live on the moon.", answer: "think", options: ["think", "thinks", "will think"] },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "I don’t think cars ___ fly.", answer: "will", options: ["will", "won’t", "are"] },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "“I think cars will fly.” “I don’t think ___. They’re too heavy.”", answer: "so", accept: ["so"], hint: "Tớ không nghĩ vậy." },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I think robots will clean our houses.", words: ["I", "think", "robots", "will", "clean", "our", "houses."] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t think cars will fly.", words: ["I", "don’t", "think", "cars", "will", "fly."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "sun + flower = ___", answer: "sunflower", options: ["sunflower", "sunglasses", "moonlight"], image: "assets/img/sunflower.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "star + fish = ___", answer: "starfish", options: ["starfish", "sunfish", "starlight"], image: "assets/img/starfish.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "moonlight", options: ["moonlight", "sunflower", "football"], image: "assets/img/moonlight.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What are these?", answer: "sunglasses", options: ["sunglasses", "classroom", "starfish"], image: "assets/img/sunglasses.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "What does Lan think she’ll be?", passage: "Lan: I think I’ll be an astronaut.", answer: "an astronaut", options: ["an astronaut", "a teacher", "a doctor"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "What does Kim think she’ll have?", passage: "Ben: I think I’ll live in a big city. Kim: I think I’ll have a robot.", answer: "a robot", options: ["a robot", "a horse", "a spaceship"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Notes: 2050 / people / live on the moon. Which sentence is right?", answer: "In 2050, people will live on the moon.", options: ["In 2050, people will live on the moon.", "in 2050 people live on the moon", "In 2050, people lives on the moon."] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Where does Ben think he’ll live?", passage: "Ben: I think I’ll live in a big city. Kim: I think I’ll have a robot.", answer: "in a big city", options: ["in a big city", "on the moon", "on a farm"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "sunflower", options: ["sunflower", "sun flower", "flowersun"], hint: "one word", image: "assets/img/sunflower.webp" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "foot + ball = ___", answer: "football", accept: ["football"], image: "assets/img/football.webp" },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "class + room = ___", answer: "classroom", accept: ["classroom"], image: "assets/img/classroom.webp" },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "In ten years, I’ll be an astronaut.", words: ["In", "ten", "years,", "I’ll", "be", "an", "astronaut."] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "An astronaut flies a ___.", answer: "spaceship", options: ["spaceship", "sunflower", "horse"], image: "assets/img/spaceship.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "I think robots ___ help us.", answer: "will", options: ["will", "is", "are"], image: "assets/img/robots-help.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Which word has the same sound as saw?", answer: "horse", options: ["horse", "sun", "star"] },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "We’ll land on the moon ___.", answer: "in two weeks", options: ["in two weeks", "yesterday", "last week"], image: "assets/img/moon-landing.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "moon + light = ___", answer: "moonlight", options: ["moonlight", "moonfish", "sunlight"], image: "assets/img/moonlight.webp" },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Will dogs drive cars?", answer: "No, they won’t.", options: ["No, they won’t.", "Yes, they won’t.", "No, they will."], image: "assets/img/wont-dogs.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit7-star-forecast", title: "Star Forecast", titleWords: ["Star", "Forecast"], course: "Family and Friends 4 · Unit 7", unit: "Will it really happen?",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a night at the hilltop observatory: the child reads the sky chart, makes a forecast for each lesson, and counts down a rocket launch to the moon",
      navigation: "planets riding a dotted orbit arc over the page, one per lesson; a planet gets its gold ring once all its words are heard; then the launch pad, the moon bank and the games",
      signature: "words as star cards that join into the lesson’s constellation, a line to the next star, once heard; grammar on round star-chart dials; a forecast telescope for will and won’t; the big review counts down from 10 and the rocket lifts off",
      fonts: ["Exo 2", "Asap", "Kodchasan"],
      palette: ["#302a7a", "#ffd166", "#c9446a", "#5ec8c0", "#7b6cf6", "#f3f1fb", "#26305e"],
      motifs: ["star field dots", "constellation lines", "planet rings", "round star-chart dials", "launch countdown"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Mia and Sam beside a big telescope at a hilltop observatory under a starry night sky, a rocket on a far launch pad", line: "Look at the stars with Mia and Sam, and forecast the future.", lineVi: "Cùng Mia và Sam ngắm sao và dự đoán tương lai.", start: "Open the dome", focus: "62% 50%" },
    guide: { name: "Mia", image: img("mia"), alt: "Mia in a space jacket holding a star chart", hello: "Hi, I’m Mia! Answer the questions and we’ll launch the rocket.", helloVi: "Chào em, mình là Mia! Trả lời câu hỏi để cùng phóng tên lửa nhé." },
    who, acts, forecasts,
    lessons,
    final: {
      intro: "Answer a question for each number of the countdown. At zero, the rocket goes to the moon.", introVi: "Trả lời một câu hỏi cho mỗi số đếm ngược. Đến số không, tên lửa bay lên mặt trăng.",
      stop: img("launch-pad"),
      summary: [
        { lesson: "Space", lessonVi: "Không gian vũ trụ", cue: "Look at the stars!", cueVi: "Nhìn những ngôi sao kìa!", reply: "I want to be an astronaut.", replyVi: "Em muốn làm phi hành gia.", key: "Look at … / I want to be …", keyVi: "Nhìn … / Em muốn làm …" },
        { lesson: "Will it happen?", lessonVi: "Sẽ xảy ra chứ?", cue: "Will we live on the moon?", cueVi: "Chúng ta sẽ sống trên mặt trăng chứ?", reply: "Yes, we will. We won’t live on the sun.", replyVi: "Có. Chúng ta sẽ không sống trên mặt trời.", key: "will / won’t + verb", keyVi: "will / won’t + động từ" },
        { lesson: "When will it happen?", lessonVi: "Khi nào?", cue: "When will we land on the moon?", cueVi: "Khi nào chúng ta sẽ đáp xuống mặt trăng?", reply: "We’ll land on the moon in two weeks.", replyVi: "Hai tuần nữa chúng ta sẽ đáp xuống mặt trăng.", key: "tomorrow, next week, in two weeks", keyVi: "từ chỉ thời gian" },
        { lesson: "au, aw, or", lessonVi: "Âm au, aw, or", cue: "sauce, saw, horse", cueVi: "nước sốt, đã thấy, con ngựa", reply: "I saw a dog play a sport. It caught the ball with its paw!", replyVi: "Mình đã thấy chú chó chơi thể thao. Nó bắt bóng bằng chân!", key: "au · aw · or", keyVi: "một âm, ba cách viết" },
        { lesson: "The Future forum", lessonVi: "Diễn đàn Tương lai", cue: "I think cars will fly.", cueVi: "Mình nghĩ ô tô sẽ bay.", reply: "I don’t think so.", replyVi: "Mình không nghĩ vậy.", key: "I think / I don’t think … will", keyVi: "mình nghĩ / mình không nghĩ" },
        { lesson: "My future", lessonVi: "Tương lai của em", cue: "2050 / people / live on the moon", cueVi: "2050 / con người / sống trên mặt trăng", reply: "In 2050, people will live on the moon.", replyVi: "Năm 2050, con người sẽ sống trên mặt trăng.", key: "sun + flower = sunflower", keyVi: "danh từ ghép" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "countdown",
      items: [
        { word: "astronaut", vi: "phi hành gia", image: img("astronaut") },
        { word: "spaceship", vi: "tàu vũ trụ", image: img("spaceship") },
        { word: "satellite", vi: "vệ tinh", image: img("satellite") },
        { word: "star", vi: "ngôi sao", image: img("star") },
        { word: "planets", vi: "các hành tinh", image: img("planets") },
        { word: "robot", vi: "rô-bốt", image: img("robot") },
        { word: "flying car", vi: "ô tô bay", image: img("flying-car") },
        { word: "sunglasses", vi: "kính râm", image: img("sunglasses") },
        { word: "horse", vi: "con ngựa", image: img("horse") },
        { word: "moon", vi: "mặt trăng", image: img("moon") },
      ],
      board: "{n} of {total} numbers counted", boardVi: "Đã đếm {n}/{total} số",
      got: "Yes! {word} is ready. The countdown goes on.", gotVi: "Đúng rồi! {vi} đã sẵn sàng. Tiếp tục đếm ngược.",
      all: "Zero! The rocket is on its way to the moon.", allVi: "Số không! Tên lửa đang bay lên mặt trăng.",
      again: "Count down again", againVi: "Đếm ngược lại",
      how: "Answer to count down the next number.",
      cheerAll: "Lift-off!", cheerSome: "Keep counting!",
    },
    questions: QUESTIONS,
  };
})();
