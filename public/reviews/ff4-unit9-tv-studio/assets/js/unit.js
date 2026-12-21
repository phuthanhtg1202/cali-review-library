/* Channel 9 Studio, Family and Friends 4 Unit 9 “Something new to watch!” (Student Book pages 72–77).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/studio.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 4 Unit 9), which lists each lesson's words,
   grammar, song title, phonics, reading topic and writing task. The Student Book copy we had could not be read, so the
   story, the TV guide in the reading, the listening people and the list of un- words are our own short versions, and the
   song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one little TV set in the studio: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#102a2c", accent1: "#ffcf3f", accent2: "#e5483b", accent3: "#2fb5a3", accent4: "#3d6fe0", paper: "#f3efe6", ink: "#0d1f20" };

  const story = {
    title: "Something new to watch!", titleVi: "Có thứ mới để xem rồi!", right: ["Theo", "Mom"],
    panels: [
      { image: img("story-1"), alt: "Theo on the sofa with the remote control, looking bored at the TV; Nina comes in with a big idea", lines: [
        ["Theo", "There’s nothing on TV! Only cartoons, the news and advertisements.", "Chẳng có gì trên TV cả! Chỉ có hoạt hình, tin tức và quảng cáo."],
        ["Nina", "Let’s make our own TV show!", "Mình tự làm một chương trình TV đi!"]] },
      { image: img("story-2"), alt: "Grandpa gives Nina an old camcorder from a box in the attic", lines: [
        ["Nina", "Grandpa has an old camcorder.", "Ông có một chiếc máy quay cũ."],
        ["Theo", "Cool! We can make a documentary.", "Hay quá! Mình có thể làm phim tài liệu."]] },
      { image: img("story-3"), alt: "Nina films birds in the garden with the camcorder while Theo whispers into a microphone", lines: [
        ["Nina", "I use the camcorder to film the birds.", "Mình dùng máy quay để quay những chú chim."],
        ["Theo", "Our documentary is about birds in our garden.", "Phim tài liệu của tụi mình nói về chim trong vườn nhà."]] },
      { image: img("story-4"), alt: "Grandpa switches off his radio and Mom calls Grandma on her cell phone", lines: [
        ["Grandpa", "I usually listen to the radio. But tonight I want to watch TV!", "Ông thường nghe đài. Nhưng tối nay ông muốn xem TV!"],
        ["Mom", "I’m calling Grandma on my cell phone. She can watch it, too!", "Mẹ đang gọi cho bà bằng điện thoại di động. Bà cũng xem được!"]] },
      { image: img("story-5"), alt: "The whole family on the sofa watching the children's bird film on the TV", lines: [
        ["Nina", "Our TV show is on Channel 9!", "Chương trình của tụi mình chiếu trên kênh 9!"],
        ["Grandpa", "Something new to watch! I love it!", "Có thứ mới để xem rồi! Ông thích lắm!"]] },
    ],
  };

  /* Lesson 2 builder: who does what, and why (to + verb) */
  const people = [
    { name: "I", he: "I", image: img("theo"), viWho: "Mình", viAsk: "bạn", ask: "do you", verbS: false },
    { name: "Grandpa", he: "He", image: img("grandpa"), viWho: "Ông", viAsk: "ông", ask: "does Grandpa", verbS: true },
    { name: "Nina", he: "She", image: img("nina"), viWho: "Nina", viAsk: "Nina", ask: "does Nina", verbS: true },
  ];
  const doings = [
    { label: "documentaries", verb: "watch", verbs: "watches", thing: "documentaries", why: "to learn about animals", actVi: "xem phim tài liệu", whyVi: "để tìm hiểu về động vật", image: img("why-learn") },
    { label: "the radio", verb: "listen", verbs: "listens", thing: "to the radio", why: "to hear the news", actVi: "nghe đài", whyVi: "để nghe tin tức", image: img("why-news") },
    { label: "a cell phone", verb: "use", verbs: "uses", thing: "a cell phone", why: "to call friends", actVi: "dùng điện thoại di động", whyVi: "để gọi cho bạn bè", image: img("why-call") },
    { label: "a camcorder", verb: "use", verbs: "uses", thing: "a camcorder", why: "to film birds", actVi: "dùng máy quay", whyVi: "để quay phim chim", image: img("why-film") },
  ];
  const whyRows = [];
  people.forEach((p, i) => doings.forEach((d, j) => whyRows.push({
    pick: [i, j],
    q: `[ask:Why] [be:${p.ask.split(" ")[0]}] [who:${p.ask.split(" ").slice(1).join(" ")}] [key:${d.verb}] [plain:${d.thing}]?`,
    a: `[who:${p.he}] [key:${p.verbS ? d.verbs : d.verb}] [plain:${d.thing}] [be:to] [ask:${d.why.replace(/^to /, "")}].`,
    qVi: `Tại sao ${p.viAsk} ${d.actVi}?`,
    aVi: `${p.viWho} ${d.actVi} ${d.whyVi}.`,
    image: d.image, tag: d.why,
  })));

  /* Lesson 3 builder: how often? */
  const shows = [
    { word: "cartoons", vi: "phim hoạt hình", image: img("cartoon") },
    { word: "the news", vi: "tin tức", image: img("news") },
    { word: "documentaries", vi: "phim tài liệu", image: img("documentary") },
    { word: "sports shows", vi: "chương trình thể thao", image: img("sports-show") },
  ];
  const often = [
    { word: "once a week", vi: "một lần một tuần", image: img("freq-once"), days: 1 },
    { word: "twice a week", vi: "hai lần một tuần", image: img("freq-twice"), days: 2 },
    { word: "three times a week", vi: "ba lần một tuần", image: img("freq-three"), days: 3 },
    { word: "several times a week", vi: "vài lần một tuần", image: img("freq-several"), days: 5 },
    { word: "every day", vi: "mỗi ngày", image: img("freq-every-day"), days: 7 },
  ];
  const oftenRows = [];
  shows.forEach((s, i) => often.forEach((o, j) => oftenRows.push({
    pick: [i, j],
    q: `[ask:How often] [be:do] [who:you] [key:watch] [plain:${s.word}]?`,
    a: `[who:I] [key:watch] [plain:${s.word}] [ask:${o.word}].`,
    qVi: `Bạn xem ${s.vi} bao lâu một lần?`,
    aVi: `Mình xem ${s.vi} ${o.vi}.`,
    image: s.image, tag: o.word, days: o.days,
  })));

  /* Lesson 5 reading: our own TV guide for tonight */
  const programs = [
    { time: "5:00", channel: "2", name: "Cartoon Club", kind: "cartoon", kindVi: "phim hoạt hình", desc: "Funny cartoons about Pip the puppy and Dot the duck.", descVi: "Phim hoạt hình vui nhộn về cún Pip và vịt Dot.", image: img("prog-cartoon-club") },
    { time: "6:00", channel: "4", name: "World News", kind: "news", kindVi: "tin tức", desc: "The news from around the world, and the weather.", descVi: "Tin tức khắp thế giới và dự báo thời tiết.", image: img("prog-world-news") },
    { time: "6:30", channel: "9", name: "Wild World", kind: "documentary", kindVi: "phim tài liệu", desc: "A documentary about baby elephants in Africa.", descVi: "Phim tài liệu về những chú voi con ở châu Phi.", image: img("prog-wild-world") },
    { time: "7:30", channel: "5", name: "Super Chefs", kind: "cooking show", kindVi: "chương trình nấu ăn", desc: "A cooking show. Today, three children make pizza.", descVi: "Chương trình nấu ăn. Hôm nay ba bạn nhỏ làm bánh pizza.", image: img("prog-super-chefs") },
    { time: "8:00", channel: "7", name: "Space Quiz", kind: "quiz show", kindVi: "chương trình đố vui", desc: "An exciting quiz show about planets and stars.", descVi: "Chương trình đố vui hấp dẫn về các hành tinh và vì sao.", image: img("prog-space-quiz") },
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 72) ---------- */
    {
      id: "1", title: "Media", titleVi: "Phương tiện truyền thông", sub: "Words for TV, radio and phones, and the story of the family TV show", subVi: "Từ vựng về TV, đài, điện thoại và câu chuyện chương trình TV của gia đình",
      stop: img("tv-show"), page: 72, cols: 5,
      words: [
        w("cartoon", "phim hoạt hình", "cartoon", "I like funny cartoons.", "Mình thích phim hoạt hình vui nhộn.", { tag: "show", zoom: [38, 42, 2.2] }),
        w("radio", "đài, radio", "radio", "Grandpa listens to the radio.", "Ông nghe đài.", { tag: "thing", zoom: [70, 48, 2.2] }),
        w("camcorder", "máy quay phim", "camcorder", "Grandpa has an old camcorder.", "Ông có một chiếc máy quay cũ.", { tag: "thing", zoom: [80, 52, 2.2] }),
        w("news", "tin tức", "news", "Dad watches the news at six.", "Bố xem tin tức lúc sáu giờ.", { tag: "show", zoom: [45, 42, 2.2] }),
        w("documentary", "phim tài liệu", "documentary", "We can make a documentary.", "Mình có thể làm phim tài liệu.", { tag: "show", zoom: [55, 58, 2.2] }),
        w("channel", "kênh", "channel", "Our TV show is on Channel 9!", "Chương trình của tụi mình chiếu trên kênh 9!", { tag: "tv", zoom: [55, 30, 2] }),
        w("advertisement", "quảng cáo", "advertisement", "There’s an advertisement for a new toy.", "Có quảng cáo một món đồ chơi mới.", { tag: "show", zoom: [45, 30, 2.2] }),
        w("remote control", "điều khiển từ xa", "remote-control", "Where’s the remote control?", "Cái điều khiển từ xa đâu rồi?", { tag: "thing", zoom: [42, 58, 2.2] }),
        w("TV show", "chương trình TV", "tv-show", "Let’s make our own TV show!", "Mình tự làm một chương trình TV đi!", { tag: "tv", zoom: [50, 48, 2] }),
        w("cell phone", "điện thoại di động", "cell-phone", "Mom calls Grandma on her cell phone.", "Mẹ gọi cho bà bằng điện thoại di động.", { tag: "thing", zoom: [42, 34, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Nothing on · Chẳng có gì", title: "Say there’s nothing good", titleVi: "Nói không có gì hay", formula: "There’s + nothing + on TV!",
          en: "Say There’s nothing on TV when no show is good.", vi: "Nói There’s nothing on TV khi không có chương trình nào hay.", image: img("story-1"),
          examples: [["There’s nothing on TV!", "Chẳng có gì trên TV cả!"], ["Only cartoons, the news and advertisements.", "Chỉ có hoạt hình, tin tức và quảng cáo."]] },
        { step: "Step 2 · Let’s · Cùng làm", title: "Make a plan", titleVi: "Rủ nhau làm", formula: "Let’s + make + our own TV show!",
          en: "Say Let’s + a verb to do something together.", vi: "Nói Let’s + động từ để rủ cùng làm.", image: img("story-2"),
          examples: [["Let’s make our own TV show!", "Mình tự làm một chương trình TV đi!"], ["We can make a documentary.", "Mình có thể làm phim tài liệu."]] },
        { step: "Step 3 · On Channel 9 · Trên kênh 9", title: "Say where a show is", titleVi: "Nói chương trình chiếu ở đâu", formula: "Our TV show + is + on Channel 9!",
          en: "Say on + Channel + a number.", vi: "Nói on + Channel + số kênh.", image: img("story-5"),
          examples: [["Our TV show is on Channel 9!", "Chương trình của tụi mình chiếu trên kênh 9!"], ["The news is on Channel 4.", "Tin tức chiếu trên kênh 4."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Nothing on", build: [["[who:There’s]", "có"], ["[key:nothing]", "không gì cả"], ["[plain:on TV]!", "trên TV"]], vi: "Chẳng có gì trên TV cả!" },
        { step: 2, image: img("story-2"), top: "A plan", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:make]", "làm"], ["[plain:our own TV show]!", "chương trình TV của riêng mình"]], vi: "Mình tự làm một chương trình TV đi!" },
        { step: 2, bad: "Let’s to make a TV show!", line: "[who:Let’s] [key:make] [plain:a TV show]!", vi: "Sau Let’s không có to." },
        { step: 3, image: img("story-5"), top: "Channel 9", build: [["[who:Our TV show]", "chương trình của tụi mình"], ["[be:is]", "thì"], ["[key:on] [plain:Channel 9]!", "trên kênh 9"]], vi: "Chương trình của tụi mình chiếu trên kênh 9!" },
        { step: 3, bad: "The news is in Channel 4.", line: "[who:The news] [be:is] [key:on] [plain:Channel 4].", vi: "Kênh TV đi với on, không dùng in." },
        { step: 2, image: img("story-3"), ask: { q: "[ask:What] [be:is] [who:their documentary] [key:about]?", a: "[who:It’s] [key:about] [plain:birds in their garden]." }, vi: "Phim tài liệu của hai bạn nói về gì?", aVi: "Nói về chim trong vườn nhà." },
        { step: 3, image: img("story-5"), ask: { q: "[ask:Which channel] [be:is] [who:their show] [key:on]?", a: "[who:It’s] [key:on] [plain:Channel 9]." }, vi: "Chương trình chiếu trên kênh nào?", aVi: "Trên kênh 9." },
      ] },
      story,
      oops: { wrong: "The cartoon is in Channel 2.", right: "The cartoon is on Channel 2.", tip: "TV channels go with on.", tipVi: "Kênh TV đi với on." },
    },

    /* ---------- Lesson 2 · Grammar (page 73) ---------- */
    {
      id: "2", title: "Why do you watch it?", titleVi: "Tại sao bạn xem nó?", sub: "Say why you do something with to + a verb", subVi: "Nói lý do làm việc gì với to + động từ",
      stop: img("why-learn"), page: 73, cols: 3,
      words: [
        w("I watch documentaries to learn about animals.", "Mình xem phim tài liệu để tìm hiểu về động vật.", "why-learn", "Why do you watch documentaries? To learn about animals.", "Tại sao bạn xem phim tài liệu? Để tìm hiểu về động vật.", { tag: "why" }),
        w("Grandpa listens to the radio to hear the news.", "Ông nghe đài để nghe tin tức.", "why-news", "Why does Grandpa listen to the radio? To hear the news.", "Tại sao ông nghe đài? Để nghe tin tức.", { tag: "why" }),
        w("I use my cell phone to call my friends.", "Mình dùng điện thoại để gọi cho bạn bè.", "why-call", "I use my cell phone to call my friends.", "Mình dùng điện thoại để gọi cho bạn bè.", { tag: "why" }),
        w("Nina uses the camcorder to film birds.", "Nina dùng máy quay để quay phim chim.", "why-film", "Nina uses the camcorder to film birds.", "Nina dùng máy quay để quay phim chim.", { tag: "why" }),
        w("I use the remote control to change the channel.", "Mình dùng điều khiển để chuyển kênh.", "why-channel", "I use the remote control to change the channel.", "Mình dùng điều khiển để chuyển kênh.", { tag: "why" }),
        w("Theo watches cartoons to laugh.", "Theo xem hoạt hình để cười.", "why-laugh", "Why does Theo watch cartoons? To laugh.", "Tại sao Theo xem hoạt hình? Để cười.", { tag: "why" }),
      ],
      grammar: { title: "Why? To + verb", titleVi: "Tại sao? To + động từ", steps: [
        { step: "Step 1 · To + verb · Để làm gì", title: "Say why with to", titleVi: "Nói lý do với to", formula: "I + verb + thing + to + verb",
          arrows: [["I watch the news. I want to learn.", "I watch the news to learn.", "Hai câu → nối bằng to + động từ để nói mục đích."], ["to learning", "to learn", "Sau to là động từ nguyên mẫu."], ["for learn", "to learn", "Nói mục đích của hành động → dùng to, không dùng for."]],
          en: "Say to + a verb to tell why you do it.", vi: "Nói to + động từ để cho biết mình làm việc đó để làm gì.", images: [img("documentary"), img("why-learn")],
          examples: [["I watch documentaries to learn about animals.", "Mình xem phim tài liệu để tìm hiểu về động vật."], ["I use the remote control to change the channel.", "Mình dùng điều khiển để chuyển kênh."]] },
        { step: "Step 2 · Why? · Tại sao?", title: "Ask why, answer with to", titleVi: "Hỏi tại sao, đáp bằng to", formula: "Why + do + you + verb + thing? → To + verb.",
          arrows: [["You watch cartoons.", "Why do you watch cartoons?", "Hỏi lý do → Why do you … ?"], ["Why …?", "To laugh.", "Trả lời ngắn → To + động từ."], ["Because to laugh.", "To laugh.", "Không cần Because khi đã có to."]],
          en: "Ask with Why do you …? Answer with To + a verb.", vi: "Hỏi bằng Why do you …? Đáp bằng To + động từ.", images: [img("cartoon"), img("why-laugh")],
          examples: [["Why do you watch cartoons? To laugh.", "Tại sao bạn xem hoạt hình? Để cười."], ["Why do you use a camcorder? To film birds.", "Tại sao bạn dùng máy quay? Để quay phim chim."]] },
        { step: "Step 3 · He / She · Anh ấy, cô ấy", title: "He listens … to hear", titleVi: "Ông ấy nghe … để nghe", formula: "He / She + verb + s + thing + to + verb",
          arrows: [["I listen", "He listens", "He / She → động từ chính thêm s."], ["to hears", "to hear", "Sau to, động từ không thêm s."], ["Why does he listens?", "Why does he listen?", "Có does thì động từ không thêm s."]],
          en: "For he or she, add s to the first verb. The verb after to has no s.", vi: "Với he/she, thêm s vào động từ đầu. Động từ sau to không thêm s.", images: [img("grandpa"), img("radio")],
          examples: [["Grandpa listens to the radio to hear the news.", "Ông nghe đài để nghe tin tức."], ["Nina uses the camcorder to film birds.", "Nina dùng máy quay để quay phim chim."]] },
      ], slides: [
        { step: 1, pair: ["I watch the news. I want to learn.", "I watch the news to learn."], vi: "Nối hai câu bằng to + động từ.", say: "I watch the news to learn." },
        { step: 1, images: [img("documentary"), img("why-learn")], top: "Why? To …", build: [["[who:I]", "mình"], ["[key:watch]", "xem"], ["[plain:documentaries]", "phim tài liệu"], ["[be:to] [ask:learn about animals].", "để tìm hiểu về động vật"]], vi: "Mình xem phim tài liệu để tìm hiểu về động vật." },
        { step: 1, image: img("why-channel"), line: "[who:I] [key:use] [plain:the remote control] [be:to] [ask:change the channel].", vi: "Mình dùng điều khiển để chuyển kênh." },
        { step: 1, bad: "I watch the news for learn.", line: "[who:I] [key:watch] [plain:the news] [be:to] [ask:learn].", vi: "Nói mục đích: dùng to + động từ." },
        { step: 2, images: [img("cartoon"), img("why-laugh")], top: "Ask", build: [["[ask:Why]", "tại sao"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:watch] [plain:cartoons]?", "xem hoạt hình"]], vi: "Tại sao bạn xem hoạt hình?" },
        { step: 2, image: img("why-laugh"), top: "Answer", line: "[be:To] [ask:laugh].", vi: "Để cười." },
        { step: 3, images: [img("grandpa"), img("radio")], top: "He", build: [["[who:Grandpa]", "ông"], ["[key:listens]", "nghe"], ["[plain:to the radio]", "đài"], ["[be:to] [ask:hear the news].", "để nghe tin tức"]], vi: "Ông nghe đài để nghe tin tức." },
        { step: 3, bad: "Nina uses the camcorder to films birds.", line: "[who:Nina] [key:uses] [plain:the camcorder] [be:to] [ask:film birds].", vi: "Sau to, động từ không thêm s." },
        { step: 2, images: [img("camcorder"), img("why-film")], ask: { q: "[ask:Why] [be:do] [who:you] [key:use] [plain:a camcorder]?", a: "[be:To] [ask:film birds]." }, vi: "Tại sao bạn dùng máy quay?", aVi: "Để quay phim chim." },
        { step: 3, images: [img("grandpa"), img("why-news")], ask: { q: "[ask:Why] [be:does] [who:Grandpa] [key:listen] [plain:to the radio]?", a: "[who:He] [key:listens] [plain:to the radio] [be:to] [ask:hear the news]." }, vi: "Tại sao ông nghe đài?", aVi: "Ông nghe đài để nghe tin tức." },
      ] },
      builder: {
        how: "Pick a person and a thing, then tap a line to hear why.", howVi: "Chọn một người và một thứ, rồi chạm vào câu để nghe lý do.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: people.map((p) => ({ label: p.name, image: p.image })) },
          { label: "What?", labelVi: "Cái gì?", options: doings.map((d) => ({ label: d.label, image: d.image })) },
        ],
        rows: whyRows,
        legend: [["ask", "Why / the reason"], ["be", "do / does / to"], ["who", "the person"], ["key", "the verb"], ["plain", "the thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "I use my cell phone for call Grandma.", right: "I use my cell phone to call Grandma.", tip: "To say why, use to + a verb.", tipVi: "Muốn nói mục đích, dùng to + động từ." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 74) ---------- */
    {
      id: "3", title: "How often?", titleVi: "Bao lâu một lần?", sub: "Ask how often and answer with once, twice or several times a week", subVi: "Hỏi bao lâu một lần và trả lời với once, twice, several times a week",
      stop: img("freq-twice"), page: 74, cols: 5,
      words: [
        w("once a week", "một lần một tuần", "freq-once", "I watch sports shows once a week.", "Mình xem thể thao một lần một tuần.", { tag: "often" }),
        w("twice a week", "hai lần một tuần", "freq-twice", "I watch cartoons twice a week.", "Mình xem hoạt hình hai lần một tuần.", { tag: "often" }),
        w("three times a week", "ba lần một tuần", "freq-three", "Nina watches documentaries three times a week.", "Nina xem phim tài liệu ba lần một tuần.", { tag: "often" }),
        w("several times a week", "vài lần một tuần", "freq-several", "Theo plays games several times a week.", "Theo chơi trò chơi vài lần một tuần.", { tag: "often" }),
        w("every day", "mỗi ngày", "freq-every-day", "Grandpa listens to the radio every day.", "Ông nghe đài mỗi ngày.", { tag: "often" }),
      ],
      song: { title: "How often…?", titleVi: "Bao lâu một lần…?", page: 74,
        note: "Sing the song with the class from the Student Book. Listen for How often, once, twice and several times a week.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe How often, once, twice và several times a week." },
      grammar: { title: "How often …?", titleVi: "Bao lâu một lần …?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "How often do you …?", titleVi: "Bạn … bao lâu một lần?", formula: "How often + do + you + watch + show? → I watch it + once / twice + a week.",
          arrows: [["Do you watch cartoons?", "How often do you watch cartoons?", "Hỏi bao lâu một lần → How often ở đầu câu."], ["one time", "once", "1 lần → once."], ["two times", "twice", "2 lần → twice."]],
          en: "Ask How often do you …? Answer with once or twice a week.", vi: "Hỏi How often do you …? Đáp với once hoặc twice a week.", images: [img("cartoon"), img("freq-twice")],
          examples: [["How often do you watch cartoons? I watch cartoons twice a week.", "Bạn có thường xem hoạt hình không? Mình xem hai lần một tuần."], ["How often do you watch the news? Once a week.", "Bạn xem tin tức bao lâu một lần? Một lần một tuần."]] },
        { step: "Step 2 · More times · Nhiều lần hơn", title: "three times, several times, every day", titleVi: "ba lần, vài lần, mỗi ngày", formula: "number + times + a week · every day",
          arrows: [["3 lần", "three times", "Từ 3 lần trở lên → số + times."], ["many times", "several times", "Vài lần, nhiều lần → several times."], ["seven times a week", "every day", "Ngày nào cũng làm → every day."]],
          en: "From three, say a number + times. Every day means all seven days.", vi: "Từ 3 lần trở lên nói số + times. Every day là cả bảy ngày.", images: [img("freq-three"), img("freq-every-day")],
          examples: [["Nina watches documentaries three times a week.", "Nina xem phim tài liệu ba lần một tuần."], ["Grandpa listens to the radio every day.", "Ông nghe đài mỗi ngày."]] },
        { step: "Step 3 · He / She · Anh ấy, cô ấy", title: "How often does she …?", titleVi: "Cô ấy … bao lâu một lần?", formula: "How often + does + he / she + watch …? → She + watches + it + twice a week.",
          arrows: [["do you", "does she", "He / She → does."], ["does she watches", "does she watch", "Có does thì watch không thêm es."], ["She watch", "She watches", "Câu trả lời: watch thêm es."]],
          en: "Ask with does for he or she. In the answer, add s or es.", vi: "Hỏi với does cho he/she. Câu trả lời thêm s hoặc es.", images: [img("nina"), img("documentary")],
          examples: [["How often does Nina watch documentaries? She watches them three times a week.", "Nina xem phim tài liệu bao lâu một lần? Ba lần một tuần."]] },
      ], slides: [
        { step: 1, images: [img("cartoon"), img("freq-twice")], top: "Ask", build: [["[ask:How often]", "bao lâu một lần"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:watch] [plain:cartoons]?", "xem hoạt hình"]], vi: "Bạn xem hoạt hình bao lâu một lần?" },
        { step: 1, image: img("freq-twice"), top: "Answer", build: [["[who:I]", "mình"], ["[key:watch] [plain:cartoons]", "xem hoạt hình"], ["[ask:twice a week].", "hai lần một tuần"]], vi: "Mình xem hoạt hình hai lần một tuần." },
        { step: 1, pair: ["one time · two times", "once · twice"], vi: "1 lần là once, 2 lần là twice.", say: "once. twice." },
        { step: 2, pair: ["3 lần · 4 lần", "three times · four times"], vi: "Từ 3 lần trở lên: số + times.", say: "three times. four times." },
        { step: 2, image: img("freq-every-day"), line: "[who:Grandpa] [key:listens] [plain:to the radio] [ask:every day].", vi: "Ông nghe đài mỗi ngày." },
        { step: 2, bad: "I watch the news two times a week.", line: "[who:I] [key:watch] [plain:the news] [ask:twice a week].", vi: "2 lần → twice." },
        { step: 3, images: [img("nina"), img("documentary")], top: "She", build: [["[ask:How often]", "bao lâu một lần"], ["[be:does]", "(trợ động từ)"], ["[who:Nina]", "Nina"], ["[key:watch] [plain:documentaries]?", "xem phim tài liệu"]], vi: "Nina xem phim tài liệu bao lâu một lần?" },
        { step: 3, image: img("freq-three"), line: "[who:She] [key:watches] [plain:them] [ask:three times a week].", vi: "Bạn ấy xem ba lần một tuần." },
        { step: 1, images: [img("news"), img("freq-once")], ask: { q: "[ask:How often] [be:do] [who:you] [key:watch] [plain:the news]?", a: "[who:I] [key:watch] [plain:it] [ask:once a week]." }, vi: "Bạn xem tin tức bao lâu một lần?", aVi: "Mình xem một lần một tuần." },
        { step: 3, images: [img("grandpa"), img("freq-every-day")], ask: { q: "[ask:How often] [be:does] [who:Grandpa] [key:listen] [plain:to the radio]?", a: "[who:He] [key:listens] [plain:to it] [ask:every day]." }, vi: "Ông nghe đài bao lâu một lần?", aVi: "Ông nghe mỗi ngày." },
      ] },
      builder: {
        how: "Pick a show and how often, then tap a line to hear it.", howVi: "Chọn một chương trình và số lần, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Which show?", labelVi: "Chương trình nào?", options: shows.map((s) => ({ label: s.word, image: s.image })) },
          { label: "How often?", labelVi: "Bao lâu một lần?", options: often.map((o) => ({ label: o.word })) },
        ],
        rows: oftenRows,
        legend: [["ask", "How often / how many times"], ["be", "do"], ["who", "you / I"], ["key", "watch"], ["plain", "the show"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "I watch cartoons two times a week.", right: "I watch cartoons twice a week.", tip: "Two times is twice. One time is once.", tipVi: "Hai lần là twice, một lần là once." },
    },

    /* ---------- Lesson 4 · Phonics and spelling (page 75) ---------- */
    {
      id: "4", title: "-er and -or", titleVi: "Đuôi -er và -or", sub: "Two endings, one soft sound", subVi: "Hai cách viết, cùng một âm nhẹ ở cuối từ",
      stop: img("actor"), page: 75, cols: 4,
      words: [
        w("mother", "mẹ", "mother", "My mother watches the news.", "Mẹ mình xem tin tức.", { tag: "er" }),
        w("father", "bố", "father", "My father listens to the radio.", "Bố mình nghe đài.", { tag: "er" }),
        w("visitor", "khách đến thăm", "visitor", "We have a visitor at the TV studio.", "Có một vị khách đến thăm trường quay.", { tag: "or" }),
        w("doctor", "bác sĩ", "doctor", "The doctor is on the news.", "Bác sĩ xuất hiện trên bản tin.", { tag: "or" }),
        w("actor", "diễn viên", "actor", "The actor is in a TV show.", "Diễn viên đóng một chương trình TV.", { tag: "or" }),
        w("teacher", "giáo viên", "teacher", "Our teacher likes documentaries.", "Cô giáo của tụi mình thích phim tài liệu.", { tag: "er", extra: true }),
        w("sailor", "thủy thủ", "sailor", "The sailor uses a radio on the boat.", "Thủy thủ dùng đài trên tàu.", { tag: "or", extra: true }),
      ],
      chant: { en: "My mother and my father, a doctor and an actor. Hello, visitor! Welcome to Channel 9!", vi: "Mẹ và bố, một bác sĩ và một diễn viên. Xin chào khách! Chào mừng đến kênh 9!" },
      grammar: { title: "Hear the ending", titleVi: "Nghe âm cuối", steps: [
        { step: "Step 1 · -er", title: "moth + er = mother", titleVi: "moth + er = mother", formula: "moth + er → mother",
          arrows: [["moth … er", "mother", "Đuôi -er đọc nhẹ, nhanh."], ["fath + er", "father", "Cùng một âm nhẹ ở cuối."]],
          en: "Say -er short and soft at the end.", vi: "Đuôi -er đọc ngắn và nhẹ ở cuối từ.", images: [img("mother"), img("father")],
          examples: [["er, er, mother", "er, er, mẹ"], ["er, er, father", "er, er, bố"]] },
        { step: "Step 2 · -or", title: "doct + or = doctor", titleVi: "doct + or = doctor", formula: "doct + or → doctor",
          arrows: [["doct … or", "doctor", "Đuôi -or ở cuối từ cũng đọc nhẹ như -er."], ["act + or", "actor", "Người làm nghề → nhiều từ có đuôi -or."]],
          en: "At the end of a word, -or sounds like -er.", vi: "Ở cuối từ, -or đọc giống -er.", images: [img("doctor"), img("actor")],
          examples: [["or, or, doctor", "or, or, bác sĩ"], ["or, or, actor", "or, or, diễn viên"], ["or, or, visitor", "or, or, khách"]] },
        { step: "Step 3 · Spell it · Viết đúng", title: "Same sound, two spellings", titleVi: "Cùng âm, hai cách viết", formula: "-er · -or → the same sound",
          arrows: [["mother", "-er", "Nghe giống nhau → phải nhớ cách viết của từng từ."], ["visitor", "-or", "visit + or, không viết visiter."]],
          en: "Listen, then remember how each word is spelled.", vi: "Nghe giống nhau, nên phải nhớ cách viết từng từ.", images: [img("teacher"), img("sailor")],
          examples: [["teacher: e, r", "giáo viên: e, r"], ["sailor: o, r", "thủy thủ: o, r"]] },
      ], slides: [
        { step: 1, image: img("mother"), top: "-er", build: [["[plain:moth]", "phần đầu"], ["[key:er]", "đuôi -er"], ["[plain:moth|key:er]", "mẹ"]], vi: "moth + er = mother", say: "moth. er. mother." },
        { step: 1, image: img("father"), top: "-er", line: "[plain:fath|key:er]", vi: "bố", say: "father." },
        { step: 2, image: img("doctor"), top: "-or", build: [["[plain:doct]", "phần đầu"], ["[be:or]", "đuôi -or"], ["[plain:doct|be:or]", "bác sĩ"]], vi: "doct + or = doctor", say: "doct. or. doctor." },
        { step: 2, image: img("actor"), top: "-or", line: "[plain:act|be:or]", vi: "diễn viên", say: "actor." },
        { step: 2, image: img("visitor"), top: "-or", line: "[plain:visit|be:or]", vi: "khách đến thăm", say: "visitor." },
        { step: 3, pair: ["visiter", "visitor"], vi: "Âm giống -er nhưng viết là -or.", say: "visitor. v, i, s, i, t, o, r." },
        { step: 3, images: [img("mother"), img("doctor"), img("actor")], top: "Say it!", line: "[plain:My] [plain:moth|key:er] [plain:and a] [plain:doct|be:or].", vi: "Mẹ mình và một bác sĩ.", say: "My mother and a doctor." },
        { step: 2, image: img("actor"), ask: { q: "[plain:act _ _]: [key:er] [plain:or] [be:or]?", a: "[plain:act|be:or]" }, vi: "Từ này viết đuôi gì?", aVi: "actor: viết -or.", say: "actor. er or or?" },
        { step: 1, image: img("teacher"), ask: { q: "[plain:teach _ _]: [key:er] [plain:or] [be:or]?", a: "[plain:teach|key:er]" }, vi: "Từ này viết đuôi gì?", aVi: "teacher: viết -er.", say: "teacher. er or or?" },
      ] },
      oops: { wrong: "visiter, docter", right: "visitor, doctor", tip: "They sound like -er, but they are spelled -or.", tipVi: "Nghe như -er nhưng viết là -or." },
    },

    /* ---------- Lesson 5 · Reading (page 76) ---------- */
    {
      id: "5", title: "Tonight’s TV!", titleVi: "TV tối nay!", sub: "Scan a TV guide for times, channels and shows", subVi: "Đọc lướt lịch phát sóng để tìm giờ, kênh và chương trình",
      stop: img("tv-guide"), page: 76, cols: 3,
      words: [
        w("TV guide", "lịch phát sóng TV", "tv-guide", "Let’s look at the TV guide.", "Mình xem lịch phát sóng đi.", { tag: "read" }),
        w("program", "chương trình", "program", "What’s your favorite program?", "Chương trình yêu thích của bạn là gì?", { tag: "read" }),
        w("quiz show", "chương trình đố vui", "quiz-show", "Space Quiz is a quiz show.", "Space Quiz là chương trình đố vui.", { tag: "show" }),
        w("cooking show", "chương trình nấu ăn", "cooking-show", "Super Chefs is a cooking show.", "Super Chefs là chương trình nấu ăn.", { tag: "show" }),
        w("tonight", "tối nay", "tonight", "What’s on TV tonight?", "Tối nay TV chiếu gì?", { tag: "time" }),
        w("funny", "vui nhộn, buồn cười", "funny", "Cartoon Club is very funny.", "Cartoon Club rất vui nhộn.", { tag: "read" }),
      ],
      reading: {
        title: "Tonight’s TV!", titleVi: "TV tối nay!",
        paras: programs.map((p) => ({ en: `${p.time} · Channel ${p.channel} · ${p.name}. ${p.desc}`, vi: `${p.time} · Kênh ${p.channel} · ${p.name}. ${p.descVi}`, image: p.image, time: p.time, channel: p.channel, name: p.name })),
        source: "Our own short TV guide for the reading on Student Book page 76.",
        sourceVi: "Lịch phát sóng ngắn do chúng mình viết cho bài đọc trang 76.",
      },
      programs,
      grammar: { title: "Read a TV guide", titleVi: "Đọc lịch phát sóng", steps: [
        { step: "Step 1 · What’s on? · Chiếu gì?", title: "What’s on … at …?", titleVi: "… lúc … chiếu gì?", formula: "What’s on + Channel 4 + at 6:00? → It’s + World News.",
          arrows: [["What is on", "What’s on", "Hỏi TV chiếu gì → What’s on …?"], ["at Channel 4", "on Channel 4", "Kênh → on; giờ → at."], ["It’s World News.", "It’s a news program.", "Có thể nói tên hoặc loại chương trình."]],
          en: "Ask What’s on … at …? Use on for the channel and at for the time.", vi: "Hỏi What’s on … at …? Dùng on cho kênh, at cho giờ.", images: [img("tv-guide"), img("prog-world-news")],
          examples: [["What’s on Channel 4 at six o’clock? It’s World News.", "Kênh 4 lúc sáu giờ chiếu gì? Bản tin World News."], ["What’s on TV tonight?", "Tối nay TV chiếu gì?"]] },
        { step: "Step 2 · What time? · Mấy giờ?", title: "What time is it on?", titleVi: "Mấy giờ chiếu?", formula: "What time + is + show + on? → It’s on + at + time.",
          arrows: [["When Wild World?", "What time is Wild World on?", "Hỏi giờ chiếu → What time is … on?"], ["It’s on 6:30.", "It’s on at 6:30.", "Trước giờ cần at."], ["6:30", "six thirty", "Đọc giờ: six thirty."]],
          en: "Ask What time is … on? Answer It’s on at + the time.", vi: "Hỏi What time is … on? Đáp It’s on at + giờ.", images: [img("prog-wild-world"), img("tonight")],
          examples: [["What time is Wild World on? It’s on at six thirty.", "Wild World chiếu lúc mấy giờ? Lúc sáu giờ rưỡi."], ["What time is Space Quiz on? It’s on at eight o’clock.", "Space Quiz chiếu lúc mấy giờ? Lúc tám giờ."]] },
      ], slides: [
        { step: 1, images: [img("tv-guide"), img("prog-world-news")], top: "What’s on?", build: [["[ask:What’s on]", "chiếu gì"], ["[key:on] [plain:Channel 4]", "trên kênh 4"], ["[be:at] [plain:six o’clock]?", "lúc sáu giờ"]], vi: "Kênh 4 lúc sáu giờ chiếu gì?" },
        { step: 1, image: img("prog-world-news"), line: "[who:It’s] [plain:World News].", vi: "Bản tin World News." },
        { step: 1, bad: "What’s on at Channel 4?", line: "[ask:What’s on] [key:on] [plain:Channel 4]?", vi: "Kênh đi với on." },
        { step: 2, image: img("prog-wild-world"), top: "What time?", build: [["[ask:What time]", "mấy giờ"], ["[be:is]", "thì"], ["[who:Wild World]", "Wild World"], ["[key:on]?", "chiếu"]], vi: "Wild World chiếu lúc mấy giờ?" },
        { step: 2, image: img("tonight"), line: "[who:It’s] [key:on] [be:at] [plain:six thirty].", vi: "Lúc sáu giờ rưỡi." },
        { step: 2, bad: "It’s on 8:00.", line: "[who:It’s] [key:on] [be:at] [plain:eight o’clock].", vi: "Trước giờ cần at." },
        { step: 1, image: img("prog-cartoon-club"), ask: { q: "[ask:What’s on] [key:on] [plain:Channel 2] [be:at] [plain:five o’clock]?", a: "[who:It’s] [plain:Cartoon Club]." }, vi: "Kênh 2 lúc năm giờ chiếu gì?", aVi: "Cartoon Club." },
        { step: 2, image: img("prog-super-chefs"), ask: { q: "[ask:What time] [be:is] [who:Super Chefs] [key:on]?", a: "[who:It’s] [key:on] [be:at] [plain:seven thirty]." }, vi: "Super Chefs chiếu lúc mấy giờ?", aVi: "Lúc bảy giờ rưỡi." },
      ] },
      oops: { wrong: "Space Quiz is on 8:00 at Channel 7.", right: "Space Quiz is on at 8:00 on Channel 7.", tip: "at + time, on + channel.", tipVi: "at + giờ, on + kênh." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 77) ---------- */
    {
      id: "6", title: "My favorite show", titleVi: "Chương trình yêu thích", sub: "Talk about favorite shows, make opposites with un-, and write a TV guide", subVi: "Nói về chương trình yêu thích, tạo từ trái nghĩa với un- và viết lịch phát sóng",
      stop: img("unhappy"), page: 77, cols: 3,
      words: [
        w("unhappy", "không vui", "unhappy", "Theo is unhappy. There’s nothing on TV.", "Theo không vui. Chẳng có gì trên TV.", { tag: "un", base: "happy" }),
        w("unkind", "không tử tế", "unkind", "The bad cat in the cartoon is unkind.", "Con mèo xấu trong phim hoạt hình không tử tế.", { tag: "un", base: "kind" }),
        w("untidy", "bừa bộn", "untidy", "The TV room is untidy.", "Phòng xem TV bừa bộn.", { tag: "un", base: "tidy" }),
        w("unlucky", "không may", "unlucky", "The quiz show player is unlucky.", "Người chơi đố vui không may mắn.", { tag: "un", base: "lucky" }),
        w("unhealthy", "không tốt cho sức khỏe", "unhealthy", "Watching TV all day is unhealthy.", "Xem TV cả ngày không tốt cho sức khỏe.", { tag: "un", base: "healthy" }),
        w("unusual", "lạ, khác thường", "unusual", "A documentary about a pink dolphin is unusual.", "Phim tài liệu về cá heo hồng thật lạ.", { tag: "un", base: "usual" }),
      ],
      listen: [
        { who: "Nina", vi: "Nina", he: "She", image: img("nina"), show: "Wild World", often: "every day", oftenVi: "mỗi ngày", why: "to learn about animals", whyVi: "để tìm hiểu về động vật" },
        { who: "Theo", vi: "Theo", he: "He", image: img("theo"), show: "Space Quiz", often: "twice a week", oftenVi: "hai lần một tuần", why: "to learn about planets", whyVi: "để tìm hiểu về các hành tinh" },
        { who: "Mom", vi: "Mẹ", he: "She", image: img("mom"), show: "Super Chefs", often: "once a week", oftenVi: "một lần một tuần", why: "to get new ideas for dinner", whyVi: "để có ý tưởng mới cho bữa tối" },
        { who: "Grandpa", vi: "Ông", he: "He", image: img("grandpa"), show: "World News", often: "every day", oftenVi: "mỗi ngày", why: "to hear the news", whyVi: "để nghe tin tức" },
      ],
      writing: {
        title: "A TV guide", titleVi: "Lịch phát sóng TV",
        names: ["Funny Farm", "Ocean Life", "Kids’ Kitchen", "Brain Quiz"],
        kinds: ["a funny cartoon about farm animals", "a documentary about dolphins", "a cooking show for children", "a quiz show about countries"],
        times: ["5:00", "6:30", "7:00", "8:00"],
        channels: ["2", "4", "7", "9"],
      },
      grammar: { title: "Opposites and favorites", titleVi: "Từ trái nghĩa và chương trình yêu thích", steps: [
        { step: "Step 1 · un-", title: "un + word = the opposite", titleVi: "un + từ = nghĩa ngược lại", formula: "un + happy → unhappy",
          arrows: [["happy", "unhappy", "Thêm un- ở đầu → nghĩa ngược lại."], ["not kind", "unkind", "un- nghĩa là not (không)."], ["un + tidy", "untidy", "Từ gốc giữ nguyên, chỉ thêm un-."]],
          en: "Put un- at the start to make the opposite.", vi: "Thêm un- ở đầu từ để có nghĩa ngược lại.", images: [img("unhappy"), img("untidy")],
          examples: [["happy, unhappy", "vui, không vui"], ["tidy, untidy", "gọn gàng, bừa bộn"], ["usual, unusual", "bình thường, khác thường"]] },
        { step: "Step 2 · My favorite · Yêu thích", title: "Talk about your favorite show", titleVi: "Nói về chương trình yêu thích", formula: "My favorite TV show + is + name. → I watch it + how often + to + verb.",
          arrows: [["I like Wild World most.", "My favorite TV show is Wild World.", "Nói chương trình thích nhất → My favorite TV show is …"], ["I watch it.", "I watch it every day.", "Thêm bao lâu một lần ở cuối câu."], ["I watch it every day.", "I watch it every day to learn about animals.", "Thêm to + động từ để nói lý do."]],
          en: "Say the name, how often you watch it and why.", vi: "Nói tên chương trình, bao lâu xem một lần và tại sao.", images: [img("nina"), img("prog-wild-world")],
          examples: [["My favorite TV show is Wild World. I watch it every day to learn about animals.", "Chương trình yêu thích của mình là Wild World. Mình xem mỗi ngày để tìm hiểu về động vật."]] },
      ], slides: [
        { step: 1, pair: ["happy", "unhappy"], vi: "Thêm un- → nghĩa ngược lại.", say: "happy. unhappy." },
        { step: 1, image: img("unhappy"), top: "un-", build: [["[key:un]", "không"], ["[plain:happy]", "vui"], ["[key:un|plain:happy]", "không vui"]], vi: "un + happy = unhappy", say: "un. happy. unhappy." },
        { step: 1, image: img("untidy"), line: "[who:The TV room] [be:is] [key:un|plain:tidy].", vi: "Phòng xem TV bừa bộn." },
        { step: 1, bad: "The cat is not happy-un.", line: "[who:The cat] [be:is] [key:un|plain:happy].", vi: "un- đứng ở đầu từ." },
        { step: 2, images: [img("nina"), img("prog-wild-world")], top: "My favorite", build: [["[who:My favorite TV show]", "chương trình yêu thích của mình"], ["[be:is]", "là"], ["[plain:Wild World].", "Wild World"]], vi: "Chương trình yêu thích của mình là Wild World." },
        { step: 2, image: img("freq-every-day"), line: "[who:I] [key:watch] [plain:it] [ask:every day] [be:to] [ask:learn about animals].", vi: "Mình xem mỗi ngày để tìm hiểu về động vật." },
        { step: 1, image: img("unlucky"), ask: { q: "[plain:lucky] → ?", a: "[key:un|plain:lucky]" }, vi: "Từ trái nghĩa của lucky là gì?", aVi: "unlucky: không may." },
        { step: 2, images: [img("theo"), img("prog-space-quiz")], ask: { q: "[ask:What’s] [who:your favorite TV show]?", a: "[who:My favorite TV show] [be:is] [plain:Space Quiz]." }, vi: "Chương trình yêu thích của bạn là gì?", aVi: "Chương trình yêu thích của mình là Space Quiz." },
      ] },
      oops: { wrong: "The room is not tidy-un.", right: "The room is untidy.", tip: "Put un- at the start of the word.", tipVi: "un- đứng ở đầu từ." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const add = (lesson, mode, prompt, answer, more = {}) => Q.push({ id: `l${lesson}-${String(Q.filter((q) => q.lesson === lesson).length + 1).padStart(2, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => add(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => add(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, accept, more) => add(l, "blank", prompt, answer, { accept, ...more });
  const scr = (l, answer, more) => add(l, "scramble", "Put the words in order.", answer, { words: answer.split(" "), ...more });

  // Lesson 1
  mc("1", "What’s this?", "camcorder", ["camcorder", "radio", "cell phone"], { image: img("camcorder") });
  mc("1", "What’s this?", "remote control", ["remote control", "cell phone", "channel"], { image: img("remote-control") });
  mc("1", "What’s this?", "radio", ["radio", "camcorder", "news"], { image: img("radio") });
  mc("1", "What’s this?", "cell phone", ["cell phone", "remote control", "radio"], { image: img("cell-phone") });
  mc("1", "What’s this?", "cartoon", ["cartoon", "documentary", "news"], { image: img("cartoon") });
  mc("1", "What’s this?", "advertisement", ["advertisement", "cartoon", "channel"], { image: img("advertisement") });
  mc("1", "A film about real animals or real places is a ___.", "documentary", ["documentary", "cartoon", "advertisement"], { image: img("documentary") });
  mc("1", "You press the numbers to change the ___.", "channel", ["channel", "radio", "news"], { image: img("channel") });
  tf("1", "Theo says, “There’s nothing on TV!”", true, { image: img("story-1") });
  tf("1", "The children make a cartoon about cats.", false, { hint: "They make a documentary about birds.", image: img("story-3") });
  tf("1", "Grandpa usually listens to the radio.", true, { image: img("story-4") });
  mc("1", "Their TV show is on Channel ___.", "9", ["9", "4", "2"], { image: img("story-5") });
  blank("1", "Let’s ___ our own TV show! (make)", "make", ["make"]);
  scr("1", "Our TV show is on Channel 9!");

  // Lesson 2
  mc("2", "I watch documentaries ___ learn about animals.", "to", ["to", "for", "and"], { image: img("why-learn") });
  mc("2", "Grandpa listens to the radio to ___ the news.", "hear", ["hear", "hears", "hearing"], { image: img("why-news") });
  mc("2", "Why do you watch cartoons?", "To laugh.", ["To laugh.", "For laugh.", "Laughs."], { image: img("why-laugh") });
  mc("2", "Nina ___ the camcorder to film birds.", "uses", ["uses", "use", "using"], { image: img("why-film") });
  mc("2", "Look at the picture. Why does he use the remote control?", "to change the channel", ["to change the channel", "to call his friends", "to hear the news"], { image: img("why-channel") });
  mc("2", "Look at the picture. Why does she use her cell phone?", "to call her friends", ["to call her friends", "to film birds", "to laugh"], { image: img("why-call") });
  tf("2", "“I use my cell phone for call Grandma.” is right.", false, { hint: "Use to + a verb: to call." });
  tf("2", "“Theo watches cartoons to laugh.” is right.", true);
  mc("2", "Why ___ Grandpa listen to the radio?", "does", ["does", "do", "is"]);
  blank("2", "I use the camcorder ___ film my cat.", "to", ["to"]);
  blank("2", "She uses the remote control to ___ the channel. (change)", "change", ["change"]);
  scr("2", "I watch documentaries to learn about animals.");
  scr("2", "Why do you watch cartoons?");

  // Lesson 3
  mc("3", "One time a week = ___ a week.", "once", ["once", "twice", "one"], { image: img("freq-once") });
  mc("3", "Two times a week = ___ a week.", "twice", ["twice", "once", "two"], { image: img("freq-twice") });
  mc("3", "Look at the week. How often does he watch cartoons?", "three times a week", ["three times a week", "twice a week", "every day"], { image: img("freq-three") });
  mc("3", "Look at the week. How often does she listen to the radio?", "every day", ["every day", "once a week", "twice a week"], { image: img("freq-every-day") });
  mc("3", "___ often do you watch the news?", "How", ["How", "What", "Why"]);
  mc("3", "How often ___ Nina watch documentaries?", "does", ["does", "do", "is"]);
  mc("3", "How often do you watch cartoons?", "I watch cartoons twice a week.", ["I watch cartoons twice a week.", "I watch cartoons to laugh.", "Yes, I do."]);
  tf("3", "“I watch TV two times a week.” is the best way to say it.", false, { hint: "Two times = twice." });
  tf("3", "Several times a week means more than two times.", true, { image: img("freq-several") });
  mc("3", "She ___ sports shows once a week.", "watches", ["watches", "watch", "watching"], { image: img("sports-show") });
  blank("3", "I watch the news every ___.", "day", ["day"]);
  blank("3", "three ___ a week", "times", ["times"]);
  scr("3", "How often do you watch cartoons?");

  // Lesson 4
  mc("4", "Which ending?  doct___", "or", ["or", "er"], { image: img("doctor"), speak: "doctor" });
  mc("4", "Which ending?  moth___", "er", ["er", "or"], { image: img("mother"), speak: "mother" });
  mc("4", "Which ending?  act___", "or", ["or", "er"], { image: img("actor"), speak: "actor" });
  mc("4", "Which ending?  fath___", "er", ["er", "or"], { image: img("father"), speak: "father" });
  mc("4", "Who is this?", "visitor", ["visitor", "doctor", "father"], { image: img("visitor") });
  mc("4", "Who is this?", "actor", ["actor", "mother", "sailor"], { image: img("actor") });
  mc("4", "Which word is spelled right?", "visitor", ["visitor", "visiter", "visittor"]);
  mc("4", "Which word is spelled right?", "doctor", ["doctor", "docter", "doktor"]);
  tf("4", "teacher ends with -er.", true, { image: img("teacher") });
  tf("4", "sailor ends with -er.", false, { hint: "s, a, i, l, o, r: sailor." });
  blank("4", "moth___ (a person in your family)", "er", ["er", "mother"], { image: img("mother") });
  blank("4", "doct___ (works in a hospital)", "or", ["or", "doctor"], { image: img("doctor") });

  // Lesson 5
  mc("5", "What time is Cartoon Club on?", "5:00", ["5:00", "6:00", "8:00"], { image: img("prog-cartoon-club") });
  mc("5", "Which channel is World News on?", "Channel 4", ["Channel 4", "Channel 9", "Channel 2"], { image: img("prog-world-news") });
  mc("5", "What’s on Channel 9 at 6:30?", "Wild World", ["Wild World", "Super Chefs", "Space Quiz"]);
  mc("5", "Which program is a cooking show?", "Super Chefs", ["Super Chefs", "Space Quiz", "World News"], { image: img("cooking-show") });
  mc("5", "Space Quiz is about ___.", "planets and stars", ["planets and stars", "baby elephants", "pizza"], { image: img("prog-space-quiz") });
  mc("5", "Wild World is a documentary about ___.", "baby elephants", ["baby elephants", "dolphins", "birds"], { image: img("prog-wild-world") });
  tf("5", "Super Chefs is on at 7:30.", true);
  tf("5", "Space Quiz is the first program tonight.", false, { hint: "Cartoon Club is first, at 5:00." });
  mc("5", "What’s this?", "TV guide", ["TV guide", "quiz show", "remote control"], { image: img("tv-guide") });
  mc("5", "What time is Wild World on? It’s on ___ 6:30.", "at", ["at", "on", "in"]);
  blank("5", "The news is ___ Channel 4. (at / on)", "on", ["on"]);
  scr("5", "What’s on TV tonight?");
  scr("5", "It’s on at six thirty.");

  // Lesson 6
  mc("6", "The opposite of happy is ___.", "unhappy", ["unhappy", "unkind", "untidy"], { image: img("unhappy") });
  mc("6", "The opposite of tidy is ___.", "untidy", ["untidy", "unlucky", "unusual"], { image: img("untidy") });
  mc("6", "Look at the picture. Which word?", "unlucky", ["unlucky", "unkind", "unhealthy"], { image: img("unlucky") });
  mc("6", "Look at the picture. Which word?", "unhealthy", ["unhealthy", "unhappy", "unusual"], { image: img("unhealthy") });
  mc("6", "un- means ___.", "not", ["not", "very", "again"]);
  mc("6", "What’s Nina’s favorite TV show?", "Wild World", ["Wild World", "Space Quiz", "Super Chefs"], { image: img("nina") });
  mc("6", "How often does Mom watch Super Chefs?", "once a week", ["once a week", "every day", "twice a week"], { image: img("mom") });
  mc("6", "Why does Grandpa watch World News?", "to hear the news", ["to hear the news", "to laugh", "to film birds"], { image: img("grandpa") });
  tf("6", "Theo watches Space Quiz twice a week.", true, { image: img("theo") });
  tf("6", "kind → kindun", false, { hint: "un- goes at the start: unkind." });
  blank("6", "usual → ___usual", "un", ["un", "unusual"], { image: img("unusual") });
  scr("6", "My favorite TV show is Wild World.");

  // mixed
  const mix = (mode, prompt, answer, more) => Q.push({ id: `mix-${String(Q.filter((q) => q.lesson === "mix").length + 1).padStart(2, "0")}`, lesson: "mix", mode, prompt, answer, ...more });
  mix("mc", "I use the remote control ___ change the channel.", "to", { options: ["to", "for", "at"], image: img("remote-control") });
  mix("mc", "How often does Grandpa listen to the radio?", "every day", { options: ["every day", "to hear the news", "on Channel 4"], image: img("radio") });
  mix("mc", "Which word ends with -or?", "actor", { options: ["actor", "mother", "teacher"] });
  mix("mc", "What time is Space Quiz on?", "8:00", { options: ["8:00", "6:30", "5:00"], image: img("prog-space-quiz") });
  mix("mc", "The opposite of kind is ___.", "unkind", { options: ["unkind", "unhappy", "unlucky"], image: img("unkind") });
  mix("tf", "True or False: “I watch cartoons two times a week.” is the best way to say it.", "False", { hint: "Two times = twice." });

  window.PEA_UNIT = {
    meta: { id: "ff4-unit9-tv-studio", title: "Channel 9 Studio", titleWords: ["Channel 9", "Studio"], course: "Family and Friends 4 · Unit 9", unit: "Something new to watch!",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "the family’s own little TV station, Channel 9: the child helps Nina and Theo put tonight’s programs on air, one program per lesson, until every screen on the studio’s video wall is on",
      navigation: "tonight’s TV guide as a strip of time slots under the top bar, one slot per lesson (5:00, 5:30, 6:00…) with its program name; a red ON AIR dot lights on the slot once its words are heard; then the big review screens, the quiz desk and the games",
      signature: "words on little old-style TV sets whose screens switch on once heard; grammar on a scrolling teleprompter that opens the step-by-step slides drawn as a TV screen with a colour test-bar progress strip; a remote control for the builders; a dark video wall whose screens switch on one by one in the big review",
      fonts: ["Dela Gothic One", "Quicksand", "Shantell Sans"],
      palette: ["#102a2c", "#ffcf3f", "#e5483b", "#2fb5a3", "#3d6fe0", "#f3efe6"],
      motifs: ["TV guide time slots", "old TV sets with antennas", "ON AIR light", "colour test bars", "teleprompter", "video wall"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Nina and Theo in a cosy home-made TV studio in their living room, Nina behind an old camcorder on a tripod and Theo at a little news desk, with a wall of old TV sets behind them", line: "Help Nina and Theo put tonight’s shows on Channel 9.", lineVi: "Giúp Nina và Theo phát sóng các chương trình tối nay trên kênh 9.", start: "Go on air", focus: "62% 50%" },
    guide: { name: "Nina", image: img("nina"), alt: "Nina holding an old camcorder and waving", hello: "Hi, I’m Nina! Let’s switch on every screen on the video wall.", helloVi: "Chào em, mình là Nina! Cùng bật sáng mọi màn hình trên bức tường TV nhé." },
    people, doings, shows, often, programs,
    lessons,
    final: {
      intro: "Answer a question to switch on each screen on the video wall.", introVi: "Trả lời câu hỏi để bật từng màn hình trên bức tường TV.",
      stop: img("video-wall"),
      summary: [
        { lesson: "Media", lessonVi: "Phương tiện truyền thông", cue: "There’s nothing on TV!", cueVi: "Chẳng có gì trên TV cả!", reply: "Let’s make our own TV show!", replyVi: "Mình tự làm một chương trình TV đi!", key: "on Channel 9", keyVi: "trên kênh 9" },
        { lesson: "Why do you watch it?", lessonVi: "Tại sao bạn xem nó?", cue: "Why do you watch documentaries?", cueVi: "Tại sao bạn xem phim tài liệu?", reply: "I watch documentaries to learn about animals.", replyVi: "Mình xem phim tài liệu để tìm hiểu về động vật.", key: "to + verb", keyVi: "to + động từ: để làm gì" },
        { lesson: "How often?", lessonVi: "Bao lâu một lần?", cue: "How often do you watch cartoons?", cueVi: "Bạn xem hoạt hình bao lâu một lần?", reply: "I watch cartoons twice a week.", replyVi: "Mình xem hoạt hình hai lần một tuần.", key: "once · twice · three times", keyVi: "một lần · hai lần · ba lần" },
        { lesson: "-er and -or", lessonVi: "Đuôi -er và -or", cue: "mother, father, doctor, actor", cueVi: "mẹ, bố, bác sĩ, diễn viên", reply: "My mother and my father, a doctor and an actor.", replyVi: "Mẹ và bố, một bác sĩ và một diễn viên.", key: "-er · -or", keyVi: "cùng âm, hai cách viết" },
        { lesson: "Tonight’s TV!", lessonVi: "TV tối nay!", cue: "What time is Wild World on?", cueVi: "Wild World chiếu lúc mấy giờ?", reply: "It’s on at six thirty on Channel 9.", replyVi: "Lúc sáu giờ rưỡi trên kênh 9.", key: "at + time, on + channel", keyVi: "at + giờ, on + kênh" },
        { lesson: "My favorite show", lessonVi: "Chương trình yêu thích", cue: "What’s your favorite TV show?", cueVi: "Chương trình yêu thích của bạn là gì?", reply: "My favorite TV show is Wild World. It isn’t unusual!", replyVi: "Chương trình yêu thích của mình là Wild World. Nó không lạ đâu!", key: "un- = not", keyVi: "un- = không" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "wall",
      items: [
        { word: "cartoon", vi: "phim hoạt hình", image: img("cartoon") },
        { word: "news", vi: "tin tức", image: img("news") },
        { word: "documentary", vi: "phim tài liệu", image: img("documentary") },
        { word: "advertisement", vi: "quảng cáo", image: img("advertisement") },
        { word: "quiz show", vi: "chương trình đố vui", image: img("quiz-show") },
        { word: "cooking show", vi: "chương trình nấu ăn", image: img("cooking-show") },
        { word: "sports show", vi: "chương trình thể thao", image: img("sports-show") },
        { word: "radio", vi: "đài", image: img("radio") },
        { word: "camcorder", vi: "máy quay phim", image: img("camcorder") },
        { word: "remote control", vi: "điều khiển từ xa", image: img("remote-control") },
        { word: "cell phone", vi: "điện thoại di động", image: img("cell-phone") },
        { word: "actor", vi: "diễn viên", image: img("actor") },
      ],
      board: "{n} of {total} screens on", boardVi: "Đã bật {n}/{total} màn hình",
      got: "Yes! The {word} screen is on.", gotVi: "Đúng rồi! Màn hình {vi} đã bật.",
      all: "Every screen is on. Channel 9 is on air!", allVi: "Mọi màn hình đã bật. Kênh 9 lên sóng rồi!",
      again: "Switch the wall off and start again", againVi: "Tắt bức tường và chơi lại",
      how: "Answer to switch on the next screen.",
      cheerAll: "We’re on air!", cheerSome: "Keep going!",
    },
    questions: Q,
  };
})();
