/* The Midnight Press, Family and Friends 5 Unit 12 “Be a part of history!” (Student Book pages 118–125).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/press.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Where this comes from: the lesson plan (Lesson-Guide.csv) gives each lesson's topic, the eight news words, the -ing
   adjectives, the grammar (the past passive and passive questions) and the titles of the forum, the writing model and the
   song. The Student Book text itself was not available, so the interview story, the forum posts, the radio interview,
   the opinion text and all example sentences are written for this page (each says so in `source`). The song's words
   are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence and its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this page (the Student Book text was not available).";
  const OURS_VI = "Bài do PEA viết cho trang này (không có bản chữ của sách).";

  /* ---------- Lesson 1 story: the club in the newspaper (our own) ---------- */
  const story = {
    title: "The club in the news", titleVi: "Câu lạc bộ lên báo", right: ["Ms. Hart", "Mr. Cole"],
    source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "A reporter and a photographer climb up to the club's tree house, where Lucy, Tom and Max wave", lines: [
        ["Ms. Hart", "Hello! I’m Ms. Hart from the Riverside News. Can I ask you some questions?", "Chào các em! Cô là Hart, phóng viên báo Riverside News. Cô hỏi các em vài câu được không?"],
        ["Lucy", "Of course! Come in, please.", "Dạ được ạ! Cô vào đi ạ."]] },
      { image: img("story-2"), alt: "Inside the tree house, Tom proudly shows the wooden walls while Ms. Hart writes in her notebook", lines: [
        ["Ms. Hart", "Tell me about your club’s projects.", "Kể cho cô nghe về các dự án của câu lạc bộ nhé."],
        ["Tom", "This tree house was built by our club last spring.", "Ngôi nhà trên cây này do câu lạc bộ tụi cháu xây vào mùa xuân năm ngoái."]] },
      { image: img("story-3"), alt: "Max holds up a photo of children picking up trash by a river", lines: [
        ["Max", "Look at this photo. It was taken at the river clean-up.", "Cô xem tấm ảnh này. Nó được chụp ở buổi dọn rác bên sông."],
        ["Lucy", "Fifty bags of trash were collected that day!", "Hôm đó tụi cháu nhặt được năm mươi túi rác!"]] },
      { image: img("story-4"), alt: "Tom points to a photo of a metal time capsule going into a hole in the park", lines: [
        ["Ms. Hart", "And what’s this?", "Còn đây là gì vậy?"],
        ["Tom", "That’s our time capsule. It was buried in the park.", "Đó là hộp thời gian của tụi cháu. Nó được chôn trong công viên."]] },
      { image: img("story-5"), alt: "Mr. Cole lifts a big camera with a flash; the children smile and squint", lines: [
        ["Mr. Cole", "Smile for the camera, everyone!", "Mọi người cười lên nào!"],
        ["Max", "Wow! That flash is really bright!", "Ồ! Đèn flash sáng quá!"]] },
      { image: img("story-6"), alt: "The next morning the children read a newspaper with their photo on the front page", lines: [
        ["Lucy", "Look! We’re in the newspaper!", "Nhìn kìa! Tụi mình lên báo rồi!"],
        ["Tom", "Our club is a part of history now!", "Câu lạc bộ mình giờ là một phần của lịch sử rồi!"]] },
    ],
  };

  /* ---------- Lesson 5 reading: the forum (our own posts, the book's topic) ---------- */
  const forum = {
    title: "Who deserves a high salary?", titleVi: "Ai xứng đáng được lương cao?",
    topic: "Who deserves a high salary? Tell us what you think, and why.", topicVi: "Ai xứng đáng được trả lương cao? Hãy cho chúng mình biết em nghĩ gì, và vì sao.",
    image: img("forum"),
    posts: [
      { who: "Ana", age: 11, image: img("ana"), key: "nurses deserve a high salary",
        en: "I think nurses deserve a high salary. They often work at night, and they help sick people every day. Their job is very important.",
        vi: "Mình nghĩ y tá xứng đáng được lương cao. Họ thường làm việc vào ban đêm và giúp người bệnh mỗi ngày. Công việc của họ rất quan trọng." },
      { who: "Jack", age: 12, image: img("jack"), to: "Ana", key: "millions of fans watch them",
        en: "I disagree with Ana a little. Footballers train very hard, and millions of fans watch them. That’s why they get high salaries.",
        vi: "Mình hơi không đồng ý với Ana. Cầu thủ bóng đá tập luyện rất vất vả, và hàng triệu người hâm mộ xem họ. Vì vậy họ được lương cao." },
      { who: "Mai", age: 10, image: img("mai"), key: "was taught by a teacher",
        en: "In my opinion, teachers deserve more money. Every doctor and every scientist was taught by a teacher!",
        vi: "Theo mình, giáo viên xứng đáng được trả nhiều tiền hơn. Mọi bác sĩ và mọi nhà khoa học đều đã được một giáo viên dạy dỗ!" },
      { who: "Oscar", age: 11, image: img("oscar"), to: "Mai", key: "farmers grow our food",
        en: "I agree with Mai. Film stars are famous, but farmers grow our food. I think farmers should get a high salary too.",
        vi: "Mình đồng ý với Mai. Ngôi sao điện ảnh thì nổi tiếng, nhưng nông dân trồng ra thức ăn cho chúng ta. Mình nghĩ nông dân cũng nên được lương cao." },
    ],
    /* before reading: the jobs as pictures. Which job do you think deserves the most? */
    ideas: [["nurses", img("nurse")], ["footballers", img("footballer")], ["teachers", img("teacher")], ["farmers", img("farmer")]],
    /* who thinks so? the same idea in other words; proof = the words in the post */
    who: [
      { line: "Nurses help people, even at night.", vi: "Y tá giúp mọi người, cả vào ban đêm.", answer: "Ana", proof: "They often work at night" },
      { line: "Lots of people watch footballers play.", vi: "Rất nhiều người xem cầu thủ thi đấu.", answer: "Jack", proof: "millions of fans watch them" },
      { line: "Doctors learned from teachers.", vi: "Bác sĩ đã học từ giáo viên.", answer: "Mai", proof: "Every doctor and every scientist was taught by a teacher" },
      { line: "Our food comes from farmers.", vi: "Thức ăn của chúng ta đến từ nông dân.", answer: "Oscar", proof: "farmers grow our food" },
    ],
    source: OURS, sourceVi: OURS_VI,
  };

  /* ---------- Lesson 6 listening: a radio interview about fame (our own) ---------- */
  const listening = {
    title: "Would you like to be famous?", titleVi: "Em có muốn nổi tiếng không?", source: OURS, sourceVi: OURS_VI, image: img("radio"),
    script: [
      ["Host", "Good morning! Today’s question is: would you like to be famous? Let’s ask Nina.", "Chào buổi sáng! Câu hỏi hôm nay là: em có muốn nổi tiếng không? Hãy hỏi Nina nhé."],
      ["Nina", "Yes, I would! I’d like to be a singer. I want to sing for thousands of fans.", "Có ạ! Em muốn làm ca sĩ. Em muốn hát cho hàng nghìn người hâm mộ."],
      ["Host", "What about you, Kai?", "Còn em thì sao, Kai?"],
      ["Kai", "No, I wouldn’t. Famous people can’t go shopping without photographers. I’d like to be a vet because I love animals.", "Không ạ. Người nổi tiếng không thể đi mua sắm mà không có thợ ảnh bám theo. Em muốn làm bác sĩ thú y vì em yêu động vật."],
      ["Host", "And Rosa?", "Còn Rosa?"],
      ["Rosa", "I’d like to be an astronaut. Astronauts are famous, but that isn’t why. I want to see the Earth from space!", "Em muốn làm phi hành gia. Phi hành gia thì nổi tiếng, nhưng không phải vì thế. Em muốn ngắm Trái Đất từ vũ trụ!"],
    ],
    /* the class hears it, then picks the child who wants to be famous */
    pictures: [
      { id: "A", image: img("pick-kai"), en: "Kai with a puppy", vi: "Kai và chú cún", right: false },
      { id: "B", image: img("pick-nina"), en: "Nina on a stage", vi: "Nina trên sân khấu", right: true },
      { id: "C", image: img("pick-rosa"), en: "Rosa in a space suit", vi: "Rosa mặc đồ phi hành gia", right: false },
    ],
    /* the interview notes the class fills in: label, Vietnamese, answer, choices */
    record: [
      ["Nina’s dream job", "Nghề mơ ước của Nina", "a singer", ["a singer", "an actor", "a vet"]],
      ["Kai’s dream job", "Nghề mơ ước của Kai", "a vet", ["a vet", "a farmer", "a singer"]],
      ["Rosa’s dream job", "Nghề mơ ước của Rosa", "an astronaut", ["an astronaut", "a scientist", "a pilot"]],
      ["Who doesn’t want to be famous?", "Ai không muốn nổi tiếng?", "Kai", ["Kai", "Nina", "Rosa"]],
      ["Why does Rosa want her job?", "Vì sao Rosa muốn làm nghề đó?", "to see the Earth from space", ["to see the Earth from space", "to be famous", "to meet fans"]],
    ],
  };

  /* ---------- Lesson 7 writing: an opinion text (our own model, the book's title) ---------- */
  const writing = {
    title: "Famous people in the news", titleVi: "Người nổi tiếng trên báo", source: OURS, sourceVi: OURS_VI, image: img("opinion-page"),
    note: "An opinion text says what you think, gives reasons and an example, then says it again at the end.",
    noteVi: "Bài nêu ý kiến nói em nghĩ gì, đưa ra lý do và ví dụ, rồi nhắc lại ý kiến ở cuối bài.",
    parts: [
      { name: "Title", nameVi: "Tiêu đề", en: "Famous people in the news", vi: "Người nổi tiếng trên báo" },
      { name: "My opinion", nameVi: "Ý kiến của em", en: "I think famous people can be good role models.", vi: "Mình nghĩ người nổi tiếng có thể là những tấm gương tốt." },
      { name: "Reason 1", nameVi: "Lý do 1", en: "First, many famous people help charities. For example, a new school in my town was built by a famous footballer.", vi: "Thứ nhất, nhiều người nổi tiếng giúp đỡ các tổ chức từ thiện. Ví dụ, một ngôi trường mới ở thị trấn mình đã được một cầu thủ nổi tiếng xây." },
      { name: "Reason 2", nameVi: "Lý do 2", en: "Also, they show us that hard work is important. Singers and athletes practice for hours every day.", vi: "Ngoài ra, họ cho chúng ta thấy chăm chỉ là quan trọng. Ca sĩ và vận động viên luyện tập hàng giờ mỗi ngày." },
      { name: "Conclusion", nameVi: "Kết luận", en: "In conclusion, I believe famous people in the news can help us be kind and hard-working.", vi: "Tóm lại, mình tin rằng người nổi tiếng trên báo có thể giúp chúng ta sống tử tế và chăm chỉ." },
    ],
    /* the plan: an opinion, two reasons, a conclusion; the class picks, then writes */
    frames: [
      { ask: "My opinion", askVi: "Ý kiến của em", options: ["I think famous people are good role models.", "In my opinion, scientists should be more famous.", "I don’t think famous people should be in the news every day."] },
      { ask: "Reason 1 (First, …)", askVi: "Lý do 1 (Thứ nhất, …)", options: ["First, they help charities.", "First, they work very hard.", "First, they invent important things."] },
      { ask: "Reason 2 (Also, …)", askVi: "Lý do 2 (Ngoài ra, …)", options: ["Also, children want to be like them.", "Also, they make people happy.", "Also, their work helps everyone."] },
      { ask: "Conclusion", askVi: "Kết luận", options: ["In conclusion, I believe we can learn from them.", "In conclusion, that’s what I think.", "That’s why I think so."] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 118) ---------- */
    {
      id: "1", title: "The club in the news", titleVi: "Câu lạc bộ lên báo", sub: "A reporter visits the tree house. Which old projects do the children talk about?", subVi: "Một phóng viên đến thăm ngôi nhà trên cây. Các bạn kể về những dự án cũ nào?",
      stop: img("story-5"), page: 118, cols: 3,
      words: [
        w("Can I ask you some questions?", "Cô hỏi các em vài câu được không?", "story-1", "Can I ask you some questions? — Of course!", "Tôi hỏi bạn vài câu được không? — Tất nhiên rồi!", { scene: true }),
        w("It was built by our club.", "Nó do câu lạc bộ mình xây.", "story-2", "This tree house was built by our club.", "Ngôi nhà trên cây này do câu lạc bộ mình xây.", { scene: true }),
        w("It was taken at the river.", "Nó được chụp ở bên sông.", "story-3", "This photo was taken at the river clean-up.", "Tấm ảnh này được chụp ở buổi dọn rác bên sông.", { scene: true }),
        w("It was buried in the park.", "Nó được chôn trong công viên.", "story-4", "Our time capsule was buried in the park.", "Hộp thời gian của tụi mình được chôn trong công viên.", { scene: true }),
        w("Smile for the camera!", "Cười lên nào!", "story-5", "Smile for the camera, everyone!", "Mọi người cười lên nào!", { scene: true }),
        w("We’re in the newspaper!", "Tụi mình lên báo rồi!", "story-6", "Look! We’re in the newspaper!", "Nhìn kìa! Tụi mình lên báo rồi!", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Xin phỏng vấn", title: "Ask for an interview", titleVi: "Xin được phỏng vấn", formula: "Can I + ask you + some questions? → Of course!",
          arrows: [["I ask you some questions.", "Can I ask you some questions?", "Xin phép lịch sự → Can I + động từ…?"], ["Can I ask you some questions?", "Of course!", "Đồng ý → Of course! (Tất nhiên rồi!)"]],
          en: "Ask politely with Can I…?", vi: "Hỏi xin phép lịch sự bằng Can I…?", image: img("story-1"),
          examples: [["Can I ask you some questions?", "Cô hỏi các em vài câu được không?"], ["Of course! Come in, please.", "Dạ được ạ! Cô vào đi ạ."]] },
        { step: "Step 2 · Old projects · Dự án cũ", title: "Say what was done", titleVi: "Kể việc đã được làm", formula: "It + was + built / taken / buried + (by our club)",
          arrows: [["We built the tree house.", "The tree house was built by our club.", "Nói về vật → vật đứng đầu câu + was + V3."], ["a photo", "It was taken at the river.", "Không cần nói ai chụp → bỏ by."]],
          en: "Talk about the thing, not the people who did it.", vi: "Nói về đồ vật, không phải người làm ra nó.", image: img("story-2"),
          examples: [["This tree house was built by our club.", "Ngôi nhà trên cây này do câu lạc bộ mình xây."], ["It was taken at the river clean-up.", "Nó được chụp ở buổi dọn rác bên sông."]] },
        { step: "Step 3 · Big news · Tin vui", title: "Share exciting news", titleVi: "Báo tin vui", formula: "Look! + We’re in + the newspaper!",
          arrows: [["We are in the newspaper.", "We’re in the newspaper!", "Viết tắt We are → We’re; dấu ! khi vui mừng."], ["the flash is bright", "Wow! That flash is really bright!", "Ngạc nhiên → Wow! + That + is + tính từ."]],
          en: "Start with Look! or Wow! to share big news.", vi: "Bắt đầu bằng Look! hoặc Wow! để báo tin vui.", image: img("story-6"),
          examples: [["Look! We’re in the newspaper!", "Nhìn kìa! Tụi mình lên báo rồi!"], ["Wow! That flash is really bright!", "Ồ! Đèn flash sáng quá!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask nicely", build: [["[be:Can] [who:I]", "tôi có thể"], ["[key:ask] [plain:you]", "hỏi bạn"], ["[plain:some questions]?", "vài câu hỏi"]], vi: "Tôi hỏi bạn vài câu được không?" },
        { step: 1, image: img("story-1"), top: "Answer", line: "[key:Of course]! [plain:Come in, please].", vi: "Tất nhiên rồi! Mời vào ạ." },
        { step: 2, image: img("story-2"), top: "The tree house", build: [["[who:This tree house]", "ngôi nhà trên cây này"], ["[be:was]", "đã được"], ["[key:built]", "xây"], ["[plain:by our club].", "bởi câu lạc bộ mình"]], vi: "Ngôi nhà trên cây này do câu lạc bộ mình xây." },
        { step: 2, image: img("story-3"), top: "The photo", line: "[who:It] [be:was] [key:taken] [plain:at the river].", vi: "Nó được chụp ở bên sông." },
        { step: 2, image: img("story-4"), top: "The time capsule", line: "[who:It] [be:was] [key:buried] [plain:in the park].", vi: "Nó được chôn trong công viên." },
        { step: 3, image: img("story-6"), top: "Big news!", build: [["[ask:Look]!", "nhìn kìa"], ["[who:We|be:’re]", "tụi mình"], ["[key:in the newspaper]!", "ở trên báo"]], vi: "Nhìn kìa! Tụi mình lên báo rồi!" },
        { step: 3, top: "Short form", pair: ["We are", "We’re"], vi: "We’re là cách viết ngắn của We are.", say: "We are. We’re." },
        { step: 2, image: img("story-2"), ask: { q: "[ask:Who] [be:was] [who:the tree house] [key:built] [plain:by]?", a: "[who:It] [be:was] [key:built] [plain:by the club]." }, vi: "Ngôi nhà trên cây do ai xây?", aVi: "Nó do câu lạc bộ xây." },
        { step: 1, image: img("story-5"), ask: { q: "[ask:What] [be:does] [who:Mr. Cole] [key:say]?", a: "[key:Smile] [plain:for the camera]!" }, vi: "Chú Cole nói gì?", aVi: "Cười lên nào!" },
      ] },
      story,
      oops: { wrong: "The tree house built by our club.", right: "The tree house was built by our club.", tip: "Don’t forget was before built.", tipVi: "Đừng quên was trước built." },
    },

    /* ---------- Lesson 2 · Words and word study (page 119) ---------- */
    {
      id: "2", title: "In the newsroom", titleVi: "Trong tòa soạn", sub: "Eight news words and six adjectives that end in -ing", subVi: "Tám từ về tin tức và sáu tính từ tận cùng bằng -ing",
      stop: img("microphone"), page: 119, cols: 4,
      words: [
        w("a photographer", "thợ chụp ảnh, nhiếp ảnh gia", "photographer", "The photographer took a photo of the club.", "Nhiếp ảnh gia đã chụp ảnh câu lạc bộ.", { tag: "people" }),
        w("a microphone", "micrô", "microphone", "The reporter speaks into a microphone.", "Phóng viên nói vào micrô.", { tag: "tools" }),
        w("a flash", "đèn flash", "flash", "The flash on the camera is very bright.", "Đèn flash trên máy ảnh rất sáng.", { tag: "tools" }),
        w("a lens", "ống kính", "lens", "This camera has a big lens.", "Chiếc máy ảnh này có ống kính to.", { tag: "tools" }),
        w("a reporter", "phóng viên", "reporter", "The reporter asked us some questions.", "Phóng viên hỏi tụi mình vài câu.", { tag: "people" }),
        w("an interview", "cuộc phỏng vấn", "interview", "Ms. Hart did an interview with our club.", "Cô Hart đã phỏng vấn câu lạc bộ tụi mình.", { tag: "news" }),
        w("an article", "bài báo", "article", "There’s an article about our club in the paper.", "Có một bài báo về câu lạc bộ mình trên báo.", { tag: "news" }),
        w("the news", "tin tức, bản tin", "news", "Grandpa watches the news every evening.", "Ông xem bản tin mỗi tối.", { tag: "news" }),
        w("exciting", "hấp dẫn, gây hào hứng", "exciting", "The football match was exciting.", "Trận bóng đá thật hấp dẫn.", { tag: "-ing" }),
        w("interesting", "thú vị", "interesting", "This article is very interesting.", "Bài báo này rất thú vị.", { tag: "-ing" }),
        w("amazing", "tuyệt vời, đáng kinh ngạc", "amazing", "The view from the tree house is amazing!", "Cảnh nhìn từ ngôi nhà trên cây thật tuyệt!", { tag: "-ing" }),
        w("surprising", "đáng ngạc nhiên", "surprising", "The news was surprising.", "Tin tức thật đáng ngạc nhiên.", { tag: "-ing" }),
        w("boring", "nhàm chán", "boring", "The film was long and boring.", "Bộ phim dài và nhàm chán.", { tag: "-ing" }),
        w("frightening", "đáng sợ", "frightening", "The storm was frightening.", "Cơn bão thật đáng sợ.", { tag: "-ing" }),
      ],
      grammar: { title: "News people and -ing words", titleVi: "Người làm báo và tính từ -ing", steps: [
        { step: "Step 1 · Jobs · Nghề", title: "People who make the news", titleVi: "Những người làm ra tin tức", formula: "verb + er → person · photo + grapher → person",
          arrows: [["report", "a reporter", "Người làm việc đó → thêm er."], ["photo", "a photographer", "Người chụp ảnh → photographer."], ["a reporter uses", "a microphone", "Phóng viên dùng micrô."]],
          en: "Many job words end in -er.", vi: "Nhiều từ chỉ nghề kết thúc bằng -er.", images: [img("reporter"), img("photographer")],
          examples: [["The reporter speaks into a microphone.", "Phóng viên nói vào micrô."], ["The photographer uses a flash.", "Nhiếp ảnh gia dùng đèn flash."]] },
        { step: "Step 2 · Make -ing · Thêm -ing", title: "Verb + ing = adjective", titleVi: "Động từ + ing = tính từ", formula: "verb + ing → adjective",
          arrows: [["interest", "interesting", "Thêm ing vào động từ."], ["excite", "exciting", "Động từ tận cùng là e → bỏ e rồi thêm ing."], ["surprise", "surprising", "surprise → bỏ e → surprising."]],
          en: "Add -ing to a verb to make an adjective.", vi: "Thêm -ing vào động từ để tạo tính từ.", images: [img("exciting"), img("surprising")],
          examples: [["exciting", "hấp dẫn"], ["interesting", "thú vị"]] },
        { step: "Step 3 · Describe · Miêu tả", title: "It was + -ing", titleVi: "Nó thật + tính từ -ing", formula: "The + thing + was + (very) + adjective-ing",
          arrows: [["The film bored me.", "The film was boring.", "Miêu tả sự vật → was + tính từ -ing."], ["The storm was frightening.", "The storm was very frightening.", "Muốn nhấn mạnh → thêm very."]],
          en: "The -ing word tells us what something is like.", vi: "Tính từ -ing cho biết sự vật đó như thế nào.", images: [img("boring"), img("frightening")],
          examples: [["The interview was exciting.", "Cuộc phỏng vấn thật hào hứng."], ["The film was very boring.", "Bộ phim rất nhàm chán."]] },
      ], slides: [
        { step: 1, top: "report → reporter", pair: ["report", "reporter"], mark: "→", vi: "Người đưa tin → reporter.", say: "report. reporter." },
        { step: 1, image: img("reporter"), top: "Who is it?", build: [["[who:The reporter]", "phóng viên"], ["[key:speaks]", "nói"], ["[plain:into a microphone].", "vào micrô"]], vi: "Phóng viên nói vào micrô." },
        { step: 1, image: img("photographer"), line: "[who:The photographer] [key:uses] [plain:a flash].", vi: "Nhiếp ảnh gia dùng đèn flash." },
        { step: 2, top: "Add -ing", pair: ["interest", "interesting"], mark: "→", vi: "Thêm ing.", say: "interest. interesting." },
        { step: 2, top: "Drop the e", pair: ["excite", "exciting"], mark: "→", vi: "Bỏ e rồi thêm ing.", say: "excite. exciting." },
        { step: 2, top: "Drop the e", pair: ["surprise", "surprising"], mark: "→", vi: "Bỏ e rồi thêm ing.", say: "surprise. surprising." },
        { step: 3, image: img("exciting"), top: "How was it?", build: [["[who:The match]", "trận đấu"], ["[be:was]", "thật"], ["[key:exciting]!", "hấp dẫn"]], vi: "Trận đấu thật hấp dẫn!" },
        { step: 3, image: img("boring"), line: "[who:The film] [be:was] [plain:very] [key:boring].", vi: "Bộ phim rất nhàm chán." },
        { step: 3, bad: "The storm was frighten.", line: "[who:The storm] [be:was] [key:frightening].", vi: "Nhớ thêm -ing." },
        { step: 2, image: img("amazing"), ask: { q: "[plain:amaze] → [key:___]?", a: "[key:amazing]" }, vi: "amaze thêm -ing thành gì?", aVi: "amazing: bỏ e, thêm ing." },
        { step: 3, image: img("interesting"), ask: { q: "[ask:How] [be:is] [who:the article]?", a: "[who:It|be:’s] [plain:very] [key:interesting]." }, vi: "Bài báo thế nào?", aVi: "Nó rất thú vị." },
      ] },
      oops: { wrong: "The news are exciting.", right: "The news is exciting.", tip: "news is one thing: use is, not are.", tipVi: "news là danh từ không đếm được: dùng is, không dùng are." },
    },

    /* ---------- Lesson 3 · Grammar 1: the past passive (page 120) ---------- */
    {
      id: "3", title: "It was printed!", titleVi: "Nó đã được in!", sub: "Say what was done in the past with was or were and the past participle", subVi: "Nói việc gì đã được làm trong quá khứ với was / were + quá khứ phân từ",
      stop: img("printed"), page: 120, cols: 3,
      words: [
        w("was built", "đã được xây", "built", "The tree house was built last spring.", "Ngôi nhà trên cây được xây vào mùa xuân năm ngoái.", { tag: "was" }),
        w("was taken", "đã được chụp", "taken", "This photo was taken in 1950.", "Tấm ảnh này được chụp năm 1950.", { tag: "was" }),
        w("was written", "đã được viết", "written", "The article was written by Ms. Hart.", "Bài báo do cô Hart viết.", { tag: "was" }),
        w("was painted", "đã được vẽ, sơn", "painted", "The mural was painted by the children.", "Bức tranh tường do các bạn nhỏ vẽ.", { tag: "was" }),
        w("were planted", "đã được trồng", "planted", "Ten trees were planted in the park.", "Mười cây đã được trồng trong công viên.", { tag: "were" }),
        w("were printed", "đã được in", "printed", "The newspapers were printed at midnight.", "Những tờ báo được in lúc nửa đêm.", { tag: "were" }),
      ],
      grammar: { title: "The past passive", titleVi: "Câu bị động ở quá khứ", steps: [
        { step: "Step 1 · One · Một vật", title: "was + past participle", titleVi: "was + quá khứ phân từ", formula: "one thing + was + past participle",
          arrows: [["The club built the tree house.", "The tree house was built.", "Đồ vật lên đầu câu, thêm was."], ["build", "built", "Động từ đổi sang quá khứ phân từ (V3)."]],
          en: "One thing: use was and the past participle.", vi: "Một vật: dùng was + quá khứ phân từ.", image: img("built"),
          examples: [["The tree house was built last spring.", "Ngôi nhà trên cây được xây vào mùa xuân năm ngoái."], ["The mural was painted in May.", "Bức tranh tường được vẽ vào tháng Năm."]] },
        { step: "Step 2 · Many · Nhiều vật", title: "were + past participle", titleVi: "were + quá khứ phân từ", formula: "many things + were + past participle",
          arrows: [["one tree was planted", "ten trees were planted", "Nhiều vật → dùng were."], ["The newspaper was printed.", "The newspapers were printed.", "Thêm s ở danh từ → was đổi thành were."]],
          en: "Many things: use were.", vi: "Nhiều vật: dùng were.", image: img("planted"),
          examples: [["Ten trees were planted in the park.", "Mười cây đã được trồng trong công viên."], ["The newspapers were printed at midnight.", "Những tờ báo được in lúc nửa đêm."]] },
        { step: "Step 3 · by · Bởi ai", title: "Who did it? Add by", titleVi: "Ai làm? Thêm by", formula: "thing + was / were + past participle + by + person",
          arrows: [["Ms. Hart wrote the article.", "The article was written by Ms. Hart.", "Người làm → đứng sau by."], ["by she", "by her", "Sau by dùng him / her / them."]],
          en: "Put the person who did it after by.", vi: "Người thực hiện hành động đứng sau by.", image: img("written"),
          examples: [["The article was written by Ms. Hart.", "Bài báo do cô Hart viết."], ["The photos were taken by Mr. Cole.", "Những tấm ảnh do chú Cole chụp."]] },
        { step: "Step 4 · Irregular · Bất quy tắc", title: "Special past participles", titleVi: "Quá khứ phân từ đặc biệt", formula: "regular: verb + ed\nirregular: take → taken · write → written · build → built",
          arrows: [["paint", "painted", "Có quy tắc → thêm ed."], ["take", "taken", "Bất quy tắc → phải học thuộc."], ["write", "written", "write → wrote → written."]],
          en: "Some verbs change in a special way. Learn them!", vi: "Một số động từ biến đổi đặc biệt. Hãy học thuộc nhé!", images: [img("taken"), img("written"), img("painted")],
          examples: [["This photo was taken in 1950.", "Tấm ảnh này được chụp năm 1950."], ["The mural was painted by the children.", "Bức tranh tường do các bạn nhỏ vẽ."]] },
      ], slides: [
        { step: 1, image: img("built"), top: "The club…", line: "[who:Our club] [key:built] [plain:the tree house].", vi: "Câu lạc bộ đã xây ngôi nhà trên cây." },
        { step: 1, image: img("built"), top: "The tree house…", build: [["[who:The tree house]", "ngôi nhà trên cây"], ["[be:was]", "đã được"], ["[key:built]", "xây"], ["[plain:last spring].", "mùa xuân năm ngoái"]], vi: "Ngôi nhà trên cây được xây vào mùa xuân năm ngoái." },
        { step: 1, top: "build → built", pair: ["build", "built"], mark: "→", vi: "Quá khứ phân từ của build là built.", say: "build. built." },
        { step: 2, image: img("planted"), top: "Many trees", build: [["[who:Ten trees]", "mười cây"], ["[be:were]", "đã được"], ["[key:planted]", "trồng"], ["[plain:in the park].", "trong công viên"]], vi: "Mười cây đã được trồng trong công viên." },
        { step: 2, top: "One or many?", pair: ["one thing → was", "many things → were"], mark: "·", vi: "Một vật → was. Nhiều vật → were.", say: "one thing, was. many things, were." },
        { step: 2, bad: "The newspapers was printed.", line: "[who:The newspapers] [be:were] [key:printed].", vi: "Nhiều tờ báo → were." },
        { step: 3, image: img("written"), top: "Ms. Hart wrote it", line: "[who:Ms. Hart] [key:wrote] [plain:the article].", vi: "Cô Hart đã viết bài báo." },
        { step: 3, image: img("written"), top: "Add by", build: [["[who:The article]", "bài báo"], ["[be:was] [key:written]", "đã được viết"], ["[plain:by Ms. Hart].", "bởi cô Hart"]], vi: "Bài báo do cô Hart viết." },
        { step: 4, top: "take → taken", pair: ["take", "taken"], mark: "→", vi: "take → took → taken", say: "take. taken." },
        { step: 4, top: "write → written", pair: ["write", "written"], mark: "→", vi: "write → wrote → written", say: "write. written." },
        { step: 4, image: img("painted"), line: "[who:The mural] [be:was] [key:painted] [plain:by the children].", vi: "Bức tranh tường do các bạn nhỏ vẽ." },
        { step: 2, image: img("printed"), ask: { q: "[plain:They printed the newspapers.] → [who:The newspapers] …", a: "[who:The newspapers] [be:were] [key:printed]." }, vi: "Đổi sang câu bị động.", aVi: "Những tờ báo đã được in." },
        { step: 3, image: img("taken"), ask: { q: "[who:Mr. Cole] [key:took] [plain:the photo]. → [who:The photo] …", a: "[who:The photo] [be:was] [key:taken] [plain:by Mr. Cole]." }, vi: "Đổi sang câu bị động, nhớ thêm by.", aVi: "Tấm ảnh do chú Cole chụp." },
      ] },
      /* the press: an active sentence goes in, the passive comes out; who did it moves behind by */
      builder: {
        how: "Pick a thing and when it happened, then tap a line to hear it go through the press.", howVi: "Chọn một đồ vật và thời gian, rồi chạm vào câu để nghe câu đi qua máy in.",
        pickers: [
          { label: "What?", labelVi: "Cái gì?", options: [
            { label: "the tree house", image: img("built") }, { label: "the photos", image: img("taken") },
            { label: "the article", image: img("written") }, { label: "the trees", image: img("planted") }] },
          { label: "When?", labelVi: "Khi nào?", options: [{ label: "last spring" }, { label: "yesterday" }] },
        ],
        rows: [
          ["Our club", "built", "the tree house", "The tree house", "was", "built", "by our club", "Câu lạc bộ mình đã xây ngôi nhà trên cây", "Ngôi nhà trên cây do câu lạc bộ mình xây"],
          ["Mr. Cole", "took", "the photos", "The photos", "were", "taken", "by Mr. Cole", "Chú Cole đã chụp những tấm ảnh", "Những tấm ảnh do chú Cole chụp"],
          ["Ms. Hart", "wrote", "the article", "The article", "was", "written", "by Ms. Hart", "Cô Hart đã viết bài báo", "Bài báo do cô Hart viết"],
          ["The children", "planted", "the trees", "The trees", "were", "planted", "by the children", "Các bạn nhỏ đã trồng cây", "Những cái cây do các bạn nhỏ trồng"],
        ].flatMap(([who, did, thing, Thing, be, v3, by, aVi, pVi], i) => [["last spring", "vào mùa xuân năm ngoái"], ["yesterday", "hôm qua"]].map(([when, whenVi], j) => ({
          pick: [i, j],
          q: `[who:${who}] [key:${did}] [plain:${thing}] [plain:${when}].`,
          a: `[who:${Thing}] [be:${be}] [key:${v3}] [plain:${by}] [plain:${when}].`,
          qVi: `${aVi} ${whenVi}.`, aVi: `${pVi} ${whenVi}.`,
          tag: be,
        }))),
        legend: [["who", "who or what the sentence is about"], ["be", "was / were"], ["key", "the verb (past participle)"], ["plain", "the rest"]],
        askLabel: "Goes in", askLabelVi: "Câu chủ động", answerLabel: "Comes out", answerLabelVi: "Câu bị động",
      },
      oops: { wrong: "The photos was taken by Mr. Cole.", right: "The photos were taken by Mr. Cole.", tip: "Many things? Use were.", tipVi: "Nhiều vật thì dùng were." },
    },

    /* ---------- Lesson 4 · Grammar 2: passive questions (page 121) ---------- */
    {
      id: "4", title: "Hold the front page!", titleVi: "Giữ trang nhất lại!", sub: "Ask when, where and who: questions in the past passive", subVi: "Hỏi khi nào, ở đâu và do ai: câu hỏi bị động ở quá khứ",
      stop: img("printing-press"), page: 121, cols: 3,
      words: [
        w("a printing press", "máy in", "printing-press", "The newspapers were printed on a big printing press.", "Những tờ báo được in trên một chiếc máy in lớn.", { tag: "press" }),
        w("the front page", "trang nhất", "front-page", "Our photo was on the front page!", "Ảnh của tụi mình nằm ở trang nhất!", { tag: "press" }),
        w("a headline", "tiêu đề bài báo", "headline", "The headline was written in big letters.", "Tiêu đề được viết bằng chữ to.", { tag: "press" }),
        w("a caption", "chú thích ảnh", "caption", "The caption says who is in the photo.", "Chú thích cho biết ai có trong ảnh.", { tag: "press" }),
        w("ink", "mực in", "ink", "The ink is still wet!", "Mực vẫn còn ướt!", { tag: "press" }),
        w("a deadline", "hạn chót", "deadline", "The deadline is midnight.", "Hạn chót là nửa đêm.", { tag: "press" }),
      ],
      grammar: { title: "Passive questions", titleVi: "Câu hỏi bị động", steps: [
        { step: "Step 1 · When? · Khi nào?", title: "When was it done?", titleVi: "Nó được làm khi nào?", formula: "When + was / were + thing + past participle? → It was + past participle + time",
          arrows: [["The photo was taken last year.", "When was the photo taken?", "Hỏi thời gian → When đứng đầu, was lên trước đồ vật."], ["When was the photo taken?", "It was taken last year.", "Trả lời: It was + V3 + thời gian."]],
          en: "Put When first, then was or were.", vi: "When đứng đầu, sau đó là was hoặc were.", image: img("front-page"),
          examples: [["When was the photo taken?", "Tấm ảnh được chụp khi nào?"], ["It was taken last year.", "Nó được chụp năm ngoái."]] },
        { step: "Step 2 · Where? · Ở đâu?", title: "Where was it done?", titleVi: "Nó được làm ở đâu?", formula: "Where + was / were + thing + past participle? → They were + past participle + place",
          arrows: [["the newspapers", "Where were the newspapers printed?", "Nhiều vật → Where + were."], ["Where were they printed?", "They were printed at the Midnight Press.", "Trả lời bằng nơi chốn."]],
          en: "Ask Where to find the place.", vi: "Hỏi Where để biết nơi chốn.", image: img("printing-press"),
          examples: [["Where were the newspapers printed?", "Những tờ báo được in ở đâu?"], ["They were printed at the Midnight Press.", "Chúng được in ở Nhà in Nửa Đêm."]] },
        { step: "Step 3 · Who … by? · Do ai?", title: "Who was it done by?", titleVi: "Nó do ai làm?", formula: "Who + was + it + past participle + by? → It was + past participle + by + person",
          arrows: [["The headline was written by Ms. Hart.", "Who was the headline written by?", "Hỏi người làm → Who … by? (by ở cuối câu)."], ["Who was it written by?", "It was written by Ms. Hart.", "Trả lời: by + người."]],
          en: "Who … by? asks for the person. by goes at the end.", vi: "Who … by? hỏi người làm. by đứng cuối câu.", image: img("headline"),
          examples: [["Who was the headline written by?", "Tiêu đề do ai viết?"], ["It was written by Ms. Hart.", "Nó do cô Hart viết."]] },
        { step: "Step 4 · Yes or no · Có hay không", title: "Was it…? Yes, it was.", titleVi: "Có phải… không? Đúng vậy.", formula: "Was / Were + thing + past participle? → Yes, it was. / No, it wasn’t.",
          arrows: [["The caption was written by Tom.", "Was the caption written by Tom?", "Câu hỏi Có/Không → Was lên đầu câu."], ["Was it written by Tom?", "No, it wasn’t.", "Trả lời ngắn: No, it wasn’t / Yes, it was."]],
          en: "Start with Was or Were. Answer with a short answer.", vi: "Bắt đầu bằng Was hoặc Were. Trả lời ngắn.", image: img("caption"),
          examples: [["Was the caption written by Tom?", "Chú thích có phải do Tom viết không?"], ["No, it wasn’t. It was written by Lucy.", "Không phải. Nó do Lucy viết."]] },
      ], slides: [
        { step: 1, image: img("front-page"), top: "Ask when", build: [["[ask:When]", "khi nào"], ["[be:was]", "đã được"], ["[who:the photo]", "tấm ảnh"], ["[key:taken]?", "chụp"]], vi: "Tấm ảnh được chụp khi nào?" },
        { step: 1, image: img("front-page"), top: "Answer", line: "[who:It] [be:was] [key:taken] [plain:last year].", vi: "Nó được chụp năm ngoái." },
        { step: 1, top: "Swap!", pair: ["The photo was taken.", "When was the photo taken?"], mark: "→", vi: "was lên trước đồ vật.", say: "The photo was taken. When was the photo taken?" },
        { step: 2, image: img("printing-press"), top: "Ask where", build: [["[ask:Where]", "ở đâu"], ["[be:were]", "đã được"], ["[who:the newspapers]", "những tờ báo"], ["[key:printed]?", "in"]], vi: "Những tờ báo được in ở đâu?" },
        { step: 2, image: img("printing-press"), line: "[who:They] [be:were] [key:printed] [plain:at the Midnight Press].", vi: "Chúng được in ở Nhà in Nửa Đêm." },
        { step: 3, image: img("headline"), top: "Ask who", build: [["[ask:Who]", "ai"], ["[be:was]", "đã"], ["[who:the headline]", "tiêu đề"], ["[key:written]", "viết"], ["[ask:by]?", "bởi"]], vi: "Tiêu đề do ai viết?" },
        { step: 3, image: img("headline"), line: "[who:It] [be:was] [key:written] [plain:by Ms. Hart].", vi: "Nó do cô Hart viết." },
        { step: 3, bad: "Who wrote by the headline?", line: "[ask:Who] [be:was] [who:the headline] [key:written] [ask:by]?", vi: "by đứng ở cuối câu hỏi." },
        { step: 4, image: img("caption"), top: "Yes or no?", build: [["[be:Was]", "có phải"], ["[who:the caption]", "chú thích"], ["[key:written]", "được viết"], ["[plain:by Tom]?", "bởi Tom"]], vi: "Chú thích có phải do Tom viết không?" },
        { step: 4, top: "Short answers", pair: ["Yes, it was.", "No, it wasn’t."], mark: "·", vi: "Đúng vậy. / Không phải.", say: "Yes, it was. No, it wasn’t." },
        { step: 1, image: img("ink"), ask: { q: "[who:The paper] [be:was] [key:printed] [plain:at midnight]. → [ask:When] …?", a: "[ask:When] [be:was] [who:the paper] [key:printed]?" }, vi: "Đặt câu hỏi với When.", aVi: "Tờ báo được in khi nào?" },
        { step: 3, image: img("story-6"), ask: { q: "[ask:Who] [be:was] [who:the photo] [key:taken] [ask:by]?", a: "[who:It] [be:was] [key:taken] [plain:by Mr. Cole]." }, vi: "Tấm ảnh do ai chụp?", aVi: "Nó do chú Cole chụp." },
      ] },
      oops: { wrong: "When was the photo take?", right: "When was the photo taken?", tip: "After was, use the past participle.", tipVi: "Sau was dùng quá khứ phân từ (V3)." },
    },

    /* ---------- Lesson 5 · Reading: the forum (page 122) ---------- */
    {
      id: "5", title: "The salary forum", titleVi: "Diễn đàn về tiền lương", sub: "Read four opinions and find each writer’s reason", subVi: "Đọc bốn ý kiến và tìm lý do của từng người viết",
      stop: img("forum"), page: 122, cols: 4,
      words: [
        w("a salary", "tiền lương", "salary", "Nurses should get a high salary.", "Y tá nên được trả lương cao.", { tag: "work" }),
        w("deserve", "xứng đáng", "deserve", "Teachers deserve more money.", "Giáo viên xứng đáng được nhiều tiền hơn.", { tag: "work" }),
        w("a footballer", "cầu thủ bóng đá", "footballer", "Footballers train very hard.", "Cầu thủ bóng đá tập luyện rất vất vả.", { tag: "jobs" }),
        w("a film star", "ngôi sao điện ảnh", "film-star", "The film star waved to her fans.", "Ngôi sao điện ảnh vẫy tay chào người hâm mộ.", { tag: "jobs" }),
        w("a nurse", "y tá", "nurse", "The nurse works at night.", "Cô y tá làm việc vào ban đêm.", { tag: "jobs" }),
        w("a teacher", "giáo viên", "teacher", "Every doctor was taught by a teacher.", "Mọi bác sĩ đều được một giáo viên dạy dỗ.", { tag: "jobs" }),
        w("a scientist", "nhà khoa học", "scientist", "The scientist made an important discovery.", "Nhà khoa học đã có một phát hiện quan trọng.", { tag: "jobs" }),
        w("a farmer", "nông dân", "farmer", "Farmers grow our food.", "Nông dân trồng ra thức ăn cho chúng ta.", { tag: "jobs" }),
      ],
      forum,
      grammar: { title: "Giving opinions", titleVi: "Nêu ý kiến", steps: [
        { step: "Step 1 · I think · Mình nghĩ", title: "Say what you think", titleVi: "Nói em nghĩ gì", formula: "I think + people + deserve + a high salary · In my opinion, + …",
          arrows: [["Nurses deserve a high salary.", "I think nurses deserve a high salary.", "Ý kiến của mình → thêm I think ở đầu."], ["I think teachers deserve more.", "In my opinion, teachers deserve more.", "Cách khác: In my opinion, …"]],
          en: "Start with I think or In my opinion.", vi: "Bắt đầu bằng I think hoặc In my opinion.", image: img("ana"),
          examples: [["I think nurses deserve a high salary.", "Mình nghĩ y tá xứng đáng được lương cao."], ["In my opinion, teachers deserve more money.", "Theo mình, giáo viên xứng đáng được nhiều tiền hơn."]] },
        { step: "Step 2 · Reasons · Lý do", title: "Give a reason", titleVi: "Đưa ra lý do", formula: "opinion + because + reason · reason. That’s why + …",
          arrows: [["Farmers deserve more. They grow our food.", "Farmers deserve more because they grow our food.", "Nối ý kiến và lý do bằng because."], ["Footballers train hard.", "That’s why they get high salaries.", "That’s why = vì vậy (kết quả)."]],
          en: "because tells us why.", vi: "because cho biết vì sao.", image: img("farmer"),
          examples: [["Farmers deserve more because they grow our food.", "Nông dân xứng đáng được nhiều hơn vì họ trồng ra thức ăn."], ["That’s why they get high salaries.", "Vì vậy họ được lương cao."]] },
        { step: "Step 3 · Agree? · Đồng ý?", title: "Agree or disagree", titleVi: "Đồng ý hay không đồng ý", formula: "I agree with + name · I disagree with + name",
          arrows: [["Mai thinks teachers deserve more.", "I agree with Mai.", "Cùng ý → I agree with + tên."], ["Ana thinks nurses deserve the most.", "I disagree with Ana.", "Khác ý → I disagree with + tên."]],
          en: "Say who you agree with.", vi: "Nói em đồng ý với ai.", images: [img("jack"), img("oscar")],
          examples: [["I agree with Mai.", "Mình đồng ý với Mai."], ["I disagree with Ana a little.", "Mình hơi không đồng ý với Ana."]] },
      ], slides: [
        { step: 1, image: img("nurse"), top: "My opinion", build: [["[ask:I think]", "mình nghĩ"], ["[who:nurses]", "y tá"], ["[key:deserve]", "xứng đáng"], ["[plain:a high salary].", "lương cao"]], vi: "Mình nghĩ y tá xứng đáng được lương cao." },
        { step: 1, image: img("teacher"), top: "Another way", line: "[ask:In my opinion], [who:teachers] [key:deserve] [plain:more money].", vi: "Theo mình, giáo viên xứng đáng được nhiều tiền hơn." },
        { step: 1, top: "Same idea", pair: ["I think", "In my opinion,"], vi: "Hai cách nói ý kiến của mình.", say: "I think. In my opinion." },
        { step: 2, image: img("farmer"), top: "Why?", build: [["[who:Farmers] [key:deserve] [plain:more]", "nông dân xứng đáng được nhiều hơn"], ["[ask:because]", "vì"], ["[who:they] [key:grow] [plain:our food].", "họ trồng ra thức ăn"]], vi: "Nông dân xứng đáng được nhiều hơn vì họ trồng ra thức ăn." },
        { step: 2, image: img("footballer"), top: "That’s why", line: "[ask:That’s why] [who:they] [key:get] [plain:high salaries].", vi: "Cầu thủ tập luyện vất vả. Vì vậy họ được lương cao.", say: "Footballers train hard. That’s why they get high salaries." },
        { step: 3, image: img("oscar"), top: "Same idea", build: [["[who:I]", "mình"], ["[key:agree]", "đồng ý"], ["[plain:with Mai].", "với Mai"]], vi: "Mình đồng ý với Mai." },
        { step: 3, image: img("jack"), top: "Different idea", line: "[who:I] [key:disagree] [plain:with Ana].", vi: "Mình không đồng ý với Ana." },
        { step: 3, bad: "I am agree with Mai.", line: "[who:I] [key:agree] [plain:with Mai].", vi: "Không dùng am trước agree." },
        { step: 2, image: img("scientist"), ask: { q: "[ask:Why] [be:do] [who:scientists] [key:deserve] [plain:a high salary]?", a: "[ask:Because] [who:they] [key:make] [plain:important discoveries]." }, vi: "Vì sao nhà khoa học xứng đáng được lương cao?", aVi: "Vì họ tạo ra những phát hiện quan trọng." },
        { step: 1, image: img("salary"), ask: { q: "[ask:Who] [key:deserves] [plain:a high salary]? [ask:What do you think]?", a: "[ask:I think] [who:nurses] [key:deserve] [plain:a high salary]." }, vi: "Theo em ai xứng đáng được lương cao?", aVi: "Mình nghĩ y tá xứng đáng được lương cao." },
      ] },
      oops: { wrong: "I am agree with Mai.", right: "I agree with Mai.", tip: "agree is a verb. Don’t put am before it.", tipVi: "agree là động từ, không đặt am phía trước." },
    },

    /* ---------- Lesson 6 · Listen and speak: fame and ambitions (page 123) ---------- */
    {
      id: "6", title: "On the radio", titleVi: "Trên sóng radio", sub: "Hear three children talk about fame, then talk about your dream job", subVi: "Nghe ba bạn nói về sự nổi tiếng, rồi nói về nghề mơ ước của em",
      stop: img("radio"), page: 123, cols: 4,
      words: [
        w("famous", "nổi tiếng", "famous", "The singer is very famous.", "Ca sĩ đó rất nổi tiếng.", { tag: "fame" }),
        w("a fan", "người hâm mộ", "fan", "The fans are waiting outside.", "Người hâm mộ đang chờ bên ngoài.", { tag: "fame" }),
        w("an autograph", "chữ ký (của người nổi tiếng)", "autograph", "Can I have your autograph, please?", "Cho mình xin chữ ký của bạn nhé?", { tag: "fame" }),
        w("an ambition", "ước mơ, hoài bão", "ambition", "My ambition is to be an astronaut.", "Ước mơ của mình là trở thành phi hành gia.", { tag: "fame" }),
        w("an actor", "diễn viên", "actor", "The actor was in a new film.", "Nam diễn viên đóng một bộ phim mới.", { tag: "jobs" }),
        w("a singer", "ca sĩ", "singer", "Nina would like to be a singer.", "Nina muốn làm ca sĩ.", { tag: "jobs" }),
        w("an astronaut", "phi hành gia", "astronaut", "Rosa would like to be an astronaut.", "Rosa muốn làm phi hành gia.", { tag: "jobs" }),
        w("a vet", "bác sĩ thú y", "vet", "Kai would like to be a vet.", "Kai muốn làm bác sĩ thú y.", { tag: "jobs" }),
      ],
      listening,
      grammar: { title: "Dream jobs", titleVi: "Nghề mơ ước", steps: [
        { step: "Step 1 · Would you? · Em có muốn?", title: "Would you like to be famous?", titleVi: "Em có muốn nổi tiếng không?", formula: "Would you like + to be + famous? → Yes, I would. / No, I wouldn’t.",
          arrows: [["Do you want to be famous?", "Would you like to be famous?", "Hỏi lịch sự → Would you like to…?"], ["Would you like…?", "Yes, I would. / No, I wouldn’t.", "Trả lời ngắn với would / wouldn’t."]],
          en: "Answer with I would or I wouldn’t.", vi: "Trả lời bằng I would hoặc I wouldn’t.", image: img("famous"),
          examples: [["Would you like to be famous?", "Em có muốn nổi tiếng không?"], ["No, I wouldn’t.", "Không, mình không muốn."]] },
        { step: "Step 2 · I’d like · Mình muốn", title: "Say your dream job", titleVi: "Nói nghề mơ ước", formula: "I’d like + to be + a / an + job",
          arrows: [["I would like", "I’d like", "Viết tắt: I would → I’d."], ["a astronaut", "an astronaut", "Nghề bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Use a or an before the job.", vi: "Dùng a hoặc an trước tên nghề.", images: [img("singer"), img("astronaut")],
          examples: [["I’d like to be a singer.", "Mình muốn làm ca sĩ."], ["I’d like to be an astronaut.", "Mình muốn làm phi hành gia."]] },
        { step: "Step 3 · Why? · Vì sao?", title: "Say why", titleVi: "Nói lý do", formula: "I’d like to be + job + because + reason · I want to + verb",
          arrows: [["I’d like to be a vet. I love animals.", "I’d like to be a vet because I love animals.", "Nối hai câu bằng because."], ["see the Earth from space", "I want to see the Earth from space.", "Nói điều em muốn làm → I want to + động từ."]],
          en: "Give a reason with because.", vi: "Nêu lý do bằng because.", image: img("vet"),
          examples: [["I’d like to be a vet because I love animals.", "Mình muốn làm bác sĩ thú y vì mình yêu động vật."], ["I want to see the Earth from space.", "Mình muốn ngắm Trái Đất từ vũ trụ."]] },
      ], slides: [
        { step: 1, image: img("famous"), top: "Ask", build: [["[be:Would] [who:you]", "bạn có"], ["[key:like]", "muốn"], ["[plain:to be famous]?", "nổi tiếng"]], vi: "Bạn có muốn nổi tiếng không?" },
        { step: 1, image: img("singer"), top: "Yes!", line: "[plain:Yes], [who:I] [be:would]!", vi: "Có, mình muốn!" },
        { step: 1, image: img("vet"), top: "No", line: "[plain:No], [who:I] [be:wouldn’t].", vi: "Không, mình không muốn." },
        { step: 2, top: "Short form", pair: ["I would like", "I’d like"], vi: "I’d like là cách viết ngắn của I would like.", say: "I would like. I’d like." },
        { step: 2, image: img("singer"), top: "My dream job", build: [["[who:I|be:’d]", "mình"], ["[key:like]", "muốn"], ["[plain:to be]", "trở thành"], ["[plain:a singer].", "ca sĩ"]], vi: "Mình muốn làm ca sĩ." },
        { step: 2, bad: "I’d like to be a astronaut.", line: "[who:I|be:’d] [key:like] [plain:to be an astronaut].", vi: "astronaut bắt đầu bằng a → dùng an." },
        { step: 3, image: img("vet"), top: "Why?", build: [["[who:I|be:’d] [key:like] [plain:to be a vet]", "mình muốn làm bác sĩ thú y"], ["[ask:because]", "vì"], ["[who:I] [key:love] [plain:animals].", "mình yêu động vật"]], vi: "Mình muốn làm bác sĩ thú y vì mình yêu động vật." },
        { step: 3, image: img("astronaut"), line: "[who:I] [key:want] [plain:to see the Earth from space].", vi: "Mình muốn ngắm Trái Đất từ vũ trụ." },
        { step: 1, image: img("autograph"), ask: { q: "[be:Would] [who:you] [key:like] [plain:to be famous]?", a: "[plain:Yes], [who:I] [be:would]. / [plain:No], [who:I] [be:wouldn’t]." }, vi: "Em có muốn nổi tiếng không?", aVi: "Có, mình muốn. / Không, mình không muốn." },
        { step: 3, image: img("ambition"), ask: { q: "[ask:What] [be:would] [who:you] [key:like] [plain:to be]? [ask:Why]?", a: "[who:I|be:’d] [key:like] [plain:to be an actor] [ask:because] [who:I] [key:love] [plain:films]." }, vi: "Em muốn làm nghề gì? Vì sao?", aVi: "Mình muốn làm diễn viên vì mình yêu phim ảnh." },
      ] },
      oops: { wrong: "Would you like to be famous? — Yes, I like.", right: "Would you like to be famous? — Yes, I would.", tip: "Answer Would you…? with I would.", tipVi: "Hỏi Would you…? thì trả lời I would." },
    },

    /* ---------- Lesson 7 · Writing: an opinion text (page 124) ---------- */
    {
      id: "7", title: "The opinion page", titleVi: "Trang ý kiến", sub: "Read an opinion about famous people, then plan your own", subVi: "Đọc một bài nêu ý kiến về người nổi tiếng, rồi lên dàn ý bài của em",
      stop: img("opinion-page"), page: 124, cols: 4,
      words: [
        w("an opinion", "ý kiến", "opinion", "In my opinion, famous people work hard.", "Theo ý kiến của mình, người nổi tiếng làm việc chăm chỉ.", { tag: "writing" }),
        w("a reason", "lý do", "reason", "Give two reasons for your opinion.", "Hãy đưa ra hai lý do cho ý kiến của em.", { tag: "writing" }),
        w("a role model", "tấm gương", "role-model", "My grandma is my role model.", "Bà là tấm gương của mình.", { tag: "writing" }),
        w("a charity", "tổ chức từ thiện", "charity", "The singer gives money to a charity.", "Ca sĩ đó quyên tiền cho một tổ chức từ thiện.", { tag: "writing" }),
        w("kind", "tốt bụng, tử tế", "kind", "She is kind to everyone.", "Cô ấy tốt bụng với mọi người.", { tag: "people" }),
        w("hard-working", "chăm chỉ", "hard-working", "Athletes are very hard-working.", "Vận động viên rất chăm chỉ.", { tag: "people" }),
        w("brave", "dũng cảm", "brave", "The firefighter was very brave.", "Chú lính cứu hỏa rất dũng cảm.", { tag: "people" }),
        w("generous", "hào phóng", "generous", "He is generous. He shares everything.", "Cậu ấy hào phóng. Cậu ấy chia sẻ mọi thứ.", { tag: "people" }),
      ],
      writing,
      grammar: { title: "Writing an opinion", titleVi: "Viết bài nêu ý kiến", steps: [
        { step: "Step 1 · Opinion · Ý kiến", title: "Say what you think", titleVi: "Nói em nghĩ gì", formula: "I think + … · In my opinion, + …",
          arrows: [["Famous people are good role models.", "I think famous people are good role models.", "Câu đầu tiên nêu rõ ý kiến."], ["I think", "In my opinion,", "Có thể dùng cách khác: In my opinion,"]],
          en: "The first sentence gives your opinion.", vi: "Câu đầu tiên nêu ý kiến của em.", image: img("opinion"),
          examples: [["I think famous people can be good role models.", "Mình nghĩ người nổi tiếng có thể là những tấm gương tốt."]] },
        { step: "Step 2 · Reasons · Lý do", title: "First, … Also, …", titleVi: "Thứ nhất, … Ngoài ra, …", formula: "First, + reason 1 · Also, + reason 2",
          arrows: [["They help charities.", "First, they help charities.", "Lý do thứ nhất → First,"], ["They work hard.", "Also, they work hard.", "Lý do thứ hai → Also,"]],
          en: "Give two reasons with First and Also.", vi: "Đưa ra hai lý do với First và Also.", image: img("reason"),
          examples: [["First, many famous people help charities.", "Thứ nhất, nhiều người nổi tiếng giúp đỡ tổ chức từ thiện."], ["Also, they show us that hard work is important.", "Ngoài ra, họ cho thấy chăm chỉ là quan trọng."]] },
        { step: "Step 3 · Example · Ví dụ", title: "For example, …", titleVi: "Ví dụ, …", formula: "For example, + a fact",
          arrows: [["They help charities.", "For example, a school was built by a footballer.", "Thêm ví dụ để lý do thuyết phục hơn."], ["A footballer built a school.", "A school was built by a footballer.", "Có thể dùng câu bị động trong ví dụ."]],
          en: "An example makes your reason strong.", vi: "Ví dụ làm cho lý do thuyết phục hơn.", image: img("charity"),
          examples: [["For example, a new school was built by a famous footballer.", "Ví dụ, một ngôi trường mới được một cầu thủ nổi tiếng xây."]] },
        { step: "Step 4 · Ending · Kết bài", title: "In conclusion, …", titleVi: "Tóm lại, …", formula: "In conclusion, + I believe + opinion again",
          arrows: [["I think they are good role models.", "In conclusion, I believe they are good role models.", "Kết bài: nhắc lại ý kiến."], ["I think", "I believe", "Đổi từ để không lặp lại."]],
          en: "Say your opinion again at the end.", vi: "Nhắc lại ý kiến ở cuối bài.", image: img("role-model"),
          examples: [["In conclusion, I believe famous people can help us be kind.", "Tóm lại, mình tin người nổi tiếng có thể giúp chúng ta sống tử tế."]] },
      ], slides: [
        { step: 1, image: img("opinion"), top: "Opinion", build: [["[ask:I think]", "mình nghĩ"], ["[who:famous people]", "người nổi tiếng"], ["[be:are]", "là"], ["[key:good role models].", "những tấm gương tốt"]], vi: "Mình nghĩ người nổi tiếng là những tấm gương tốt." },
        { step: 2, image: img("charity"), top: "Reason 1", line: "[ask:First], [who:they] [key:help] [plain:charities].", vi: "Thứ nhất, họ giúp đỡ các tổ chức từ thiện." },
        { step: 2, image: img("hard-working"), top: "Reason 2", line: "[ask:Also], [who:they] [key:work] [plain:very hard].", vi: "Ngoài ra, họ làm việc rất chăm chỉ." },
        { step: 2, top: "In order", line: "[ask:First] → [ask:Also]", vi: "Thứ nhất → Ngoài ra", say: "First. Also." },
        { step: 3, image: img("charity"), top: "Example", build: [["[ask:For example],", "ví dụ"], ["[who:a new school]", "một ngôi trường mới"], ["[be:was] [key:built]", "đã được xây"], ["[plain:by a footballer].", "bởi một cầu thủ"]], vi: "Ví dụ, một ngôi trường mới được một cầu thủ xây." },
        { step: 4, image: img("role-model"), top: "The end", build: [["[ask:In conclusion],", "tóm lại"], ["[who:I] [key:believe]", "mình tin"], ["[plain:they can help us].", "họ có thể giúp chúng ta"]], vi: "Tóm lại, mình tin họ có thể giúp chúng ta." },
        { step: 4, bad: "In conclusion, I like ice cream.", line: "[ask:In conclusion], [who:I] [key:believe] [plain:they are good role models].", vi: "Kết bài phải nhắc lại ý kiến, không nói chuyện khác." },
        { step: 2, image: img("brave"), ask: { q: "[ask:First], [who:firefighters] [be:are] [key:brave]. [ask:___], [who:they] [key:help] [plain:people].", a: "[ask:Also], [who:they] [key:help] [plain:people]." }, vi: "Lý do thứ hai bắt đầu bằng từ gì?", aVi: "Ngoài ra, họ giúp đỡ mọi người." },
        { step: 1, image: img("generous"), ask: { q: "[ask:What] [be:is] [who:your opinion]?", a: "[ask:In my opinion], [who:famous people] [be:should be] [key:generous]." }, vi: "Ý kiến của em là gì?", aVi: "Theo mình, người nổi tiếng nên hào phóng." },
      ] },
      oops: { wrong: "First they help charities.", right: "First, they help charities.", tip: "Put a comma after First, Also and In conclusion.", tipVi: "Đặt dấu phẩy sau First, Also và In conclusion." },
    },

    /* ---------- Lesson 8 · Review and song (page 125) ---------- */
    {
      id: "8", title: "Be a part of history", titleVi: "Hãy là một phần của lịch sử", sub: "Facts from history in the passive, and the unit’s song", subVi: "Những sự thật lịch sử ở thể bị động, và bài hát của bài học",
      stop: img("history"), page: 125, cols: 3,
      words: [
        w("history", "lịch sử", "history", "We learn about history at the museum.", "Tụi mình tìm hiểu lịch sử ở bảo tàng.", { tag: "history" }),
        w("a museum", "bảo tàng", "museum", "The old printing press is in a museum now.", "Chiếc máy in cũ giờ nằm trong bảo tàng.", { tag: "history" }),
        w("a statue", "bức tượng", "statue", "The statue was made in 1890.", "Bức tượng được làm năm 1890.", { tag: "history" }),
        w("an invention", "phát minh", "invention", "The telephone was a great invention.", "Điện thoại là một phát minh vĩ đại.", { tag: "history" }),
        w("a discovery", "khám phá, phát hiện", "discovery", "It was an important discovery.", "Đó là một khám phá quan trọng.", { tag: "history" }),
        w("an explorer", "nhà thám hiểm", "explorer", "The explorer crossed the ocean.", "Nhà thám hiểm đã vượt đại dương.", { tag: "history" }),
      ],
      song: { title: "Be a part of history", titleVi: "Hãy là một phần của lịch sử", page: 125, image: img("song"),
        note: "Sing the song from your Student Book, page 125. Before you sing, check the history facts. Tap a word card when you hear it.",
        noteVi: "Hát bài hát trong sách trang 125. Trước khi hát, cùng kiểm tra các sự thật lịch sử. Chạm vào thẻ từ khi em nghe thấy.",
        listenFor: ["part", "history"],
        source: "The song’s words are in the Student Book and are not copied here.", sourceVi: "Lời bài hát có trong sách, không chép lại ở đây.",
        /* history facts before singing (our own lines): line, Vietnamese, picture, is it true? */
        facts: [
          ["The telephone was invented by Alexander Graham Bell.", "Điện thoại do Alexander Graham Bell phát minh.", "invention", true],
          ["The Eiffel Tower was built in 1889.", "Tháp Eiffel được xây năm 1889.", "statue", true],
          ["The Mona Lisa was painted by a footballer.", "Bức Mona Lisa do một cầu thủ bóng đá vẽ.", "museum", false],
          ["Penicillin was discovered by Alexander Fleming.", "Thuốc penicillin do Alexander Fleming tìm ra.", "discovery", true],
          ["The first newspapers were printed on computers.", "Những tờ báo đầu tiên được in bằng máy tính.", "printing-press", false],
        ] },
      grammar: { title: "Facts from history", titleVi: "Sự thật lịch sử", steps: [
        { step: "Step 1 · Facts · Sự thật", title: "It was made in…", titleVi: "Nó được làm vào năm…", formula: "thing + was / were + past participle + in + year",
          arrows: [["They built the Eiffel Tower in 1889.", "The Eiffel Tower was built in 1889.", "Nói về công trình → câu bị động."], ["1889", "in 1889", "Năm → dùng in."]],
          en: "Use the past passive for facts from history.", vi: "Dùng câu bị động ở quá khứ để nói sự thật lịch sử.", image: img("statue"),
          examples: [["The Eiffel Tower was built in 1889.", "Tháp Eiffel được xây năm 1889."], ["The statue was made in 1890.", "Bức tượng được làm năm 1890."]] },
        { step: "Step 2 · Who by? · Do ai?", title: "Who was it invented by?", titleVi: "Nó do ai phát minh?", formula: "Who + was + thing + past participle + by? → It was + past participle + by + person",
          arrows: [["Bell invented the telephone.", "The telephone was invented by Bell.", "Người phát minh → sau by."], ["Who invented the telephone?", "Who was the telephone invented by?", "Câu hỏi bị động: by ở cuối."]],
          en: "Ask Who … by? to find the person.", vi: "Hỏi Who … by? để biết người làm.", image: img("invention"),
          examples: [["Who was the telephone invented by?", "Điện thoại do ai phát minh?"], ["It was invented by Alexander Graham Bell.", "Nó do Alexander Graham Bell phát minh."]] },
        { step: "Step 3 · Check · Kiểm tra", title: "Was it…? Were they…?", titleVi: "Có phải nó…? Có phải chúng…?", formula: "Was / Were + thing + past participle + …? → Yes, it was. / No, they weren’t.",
          arrows: [["The Mona Lisa was painted by a footballer.", "Was the Mona Lisa painted by a footballer?", "Hỏi Có/Không → Was lên đầu."], ["Was it…?", "No, it wasn’t. It was painted by Leonardo da Vinci.", "Trả lời ngắn rồi nói thông tin đúng."]],
          en: "Check a fact with Was or Were.", vi: "Kiểm tra một sự thật bằng Was hoặc Were.", image: img("museum"),
          examples: [["Was the Mona Lisa painted by Leonardo da Vinci?", "Bức Mona Lisa có phải do Leonardo da Vinci vẽ không?"], ["Yes, it was.", "Đúng vậy."]] },
      ], slides: [
        { step: 1, image: img("statue"), top: "A fact", build: [["[who:The Eiffel Tower]", "tháp Eiffel"], ["[be:was]", "đã được"], ["[key:built]", "xây"], ["[plain:in 1889].", "năm 1889"]], vi: "Tháp Eiffel được xây năm 1889." },
        { step: 1, top: "Years", pair: ["1889", "in 1889"], mark: "→", vi: "Trước năm dùng in.", say: "eighteen eighty-nine. in eighteen eighty-nine." },
        { step: 2, image: img("invention"), top: "Who by?", build: [["[ask:Who]", "ai"], ["[be:was]", "đã"], ["[who:the telephone]", "điện thoại"], ["[key:invented]", "phát minh"], ["[ask:by]?", "bởi"]], vi: "Điện thoại do ai phát minh?" },
        { step: 2, image: img("invention"), line: "[who:It] [be:was] [key:invented] [plain:by Alexander Graham Bell].", vi: "Nó do Alexander Graham Bell phát minh." },
        { step: 3, image: img("museum"), top: "Check it", build: [["[be:Was]", "có phải"], ["[who:the Mona Lisa]", "bức Mona Lisa"], ["[key:painted]", "được vẽ"], ["[plain:by a footballer]?", "bởi một cầu thủ"]], vi: "Bức Mona Lisa có phải do một cầu thủ vẽ không?" },
        { step: 3, image: img("museum"), line: "[plain:No], [who:it] [be:wasn’t]!", vi: "Không phải!" },
        { step: 3, bad: "Was the Mona Lisa paint by Leonardo?", line: "[be:Was] [who:the Mona Lisa] [key:painted] [plain:by Leonardo]?", vi: "Nhớ dùng quá khứ phân từ: painted." },
        { step: 2, image: img("discovery"), ask: { q: "[ask:Who] [be:was] [who:penicillin] [key:discovered] [ask:by]?", a: "[who:It] [be:was] [key:discovered] [plain:by Alexander Fleming]." }, vi: "Thuốc penicillin do ai tìm ra?", aVi: "Nó do Alexander Fleming tìm ra." },
        { step: 1, image: img("printing-press"), ask: { q: "[be:Were] [who:the first newspapers] [key:printed] [plain:on computers]?", a: "[plain:No], [who:they] [be:weren’t]." }, vi: "Những tờ báo đầu tiên có được in bằng máy tính không?", aVi: "Không phải." },
      ] },
      oops: { wrong: "The telephone invented by Bell.", right: "The telephone was invented by Bell.", tip: "The past passive needs was or were.", tipVi: "Câu bị động ở quá khứ cần was hoặc were." },
    },
  ];

  /* ---------- the question bank: 13–14 per lesson ---------- */
  const Q = [];
  const mc = (lesson, prompt, answer, options, extra = {}) => Q.push({ lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (lesson, prompt, answer, extra = {}) => Q.push({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False", ...extra });
  const blank = (lesson, prompt, answer, extra = {}) => Q.push({ lesson, mode: "blank", prompt, answer, accept: [answer], ...extra });
  const scramble = (lesson, answer, extra = {}) => Q.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* 1 story */
  mc("1", "Who is Ms. Hart?", "a reporter", ["a reporter", "a teacher", "a nurse"], { image: img("story-1") });
  mc("1", "Where does Ms. Hart do the interview?", "in the tree house", ["in the tree house", "at school", "at the river"], { image: img("story-2") });
  mc("1", "Who built the tree house?", "the children’s club", ["the children’s club", "Ms. Hart", "Mr. Cole"], { image: img("story-2") });
  mc("1", "Where was Max’s photo taken?", "at the river clean-up", ["at the river clean-up", "in the park", "at the museum"], { image: img("story-3") });
  mc("1", "How many bags of trash were collected?", "fifty", ["fifty", "fifteen", "five"], { image: img("story-3") });
  mc("1", "Where was the time capsule buried?", "in the park", ["in the park", "in the tree house", "at the river"], { image: img("story-4") });
  mc("1", "What does Mr. Cole say?", "Smile for the camera!", ["Smile for the camera!", "Call an ambulance!", "Be quiet, please!"], { image: img("story-5") });
  mc("1", "A reporter wants to talk to you. What does she say?", "Can I ask you some questions?", ["Can I ask you some questions?", "Can I have your bike?", "Can you swim?"]);
  mc("1", "“Can I ask you some questions?” — “___ Come in, please.”", "Of course!", ["Of course!", "Goodbye!", "I’m sorry."]);
  tf("1", "Mr. Cole is a photographer.", true, { image: img("story-5") });
  tf("1", "The tree house was built last winter.", false, { image: img("story-2") });
  tf("1", "The children are in the newspaper at the end.", true, { image: img("story-6") });
  blank("1", "This tree house ___ built by our club. (was / were)", "was");
  scramble("1", "It was taken at the river.");

  /* 2 words and -ing adjectives */
  mc("2", "This person takes photos for a newspaper.", "a photographer", ["a photographer", "a reporter", "a farmer"], { image: img("photographer") });
  mc("2", "The reporter speaks into a ___.", "microphone", ["microphone", "lens", "flash"], { image: img("microphone") });
  mc("2", "The ___ on the camera is very bright.", "flash", ["flash", "article", "news"], { image: img("flash") });
  mc("2", "You look through this part of a camera.", "a lens", ["a lens", "a microphone", "an interview"], { image: img("lens") });
  mc("2", "Ms. Hart wrote an ___ about the club.", "article", ["article", "flash", "lens"], { image: img("article") });
  mc("2", "Grandpa watches the ___ every evening.", "news", ["news", "lens", "flash"], { image: img("news") });
  mc("2", "excite → ___", "exciting", ["exciting", "exciteing", "excitting"]);
  mc("2", "The storm was very ___. I was scared!", "frightening", ["frightening", "boring", "interesting"], { image: img("frightening") });
  mc("2", "The film was long and ___. I fell asleep.", "boring", ["boring", "amazing", "exciting"], { image: img("boring") });
  mc("2", "The news ___ surprising.", "was", ["was", "were", "are"]);
  tf("2", "A reporter asks people questions.", true, { image: img("reporter") });
  tf("2", "“Boring” means very exciting.", false);
  blank("2", "surprise → ___ (bỏ e, thêm ing)", "surprising");
  scramble("2", "The interview was very interesting.");

  /* 3 the past passive */
  mc("3", "The tree house ___ built last spring.", "was", ["was", "were", "is"], { image: img("built") });
  mc("3", "Ten trees ___ planted in the park.", "were", ["were", "was", "did"], { image: img("planted") });
  mc("3", "The newspapers were ___ at midnight.", "printed", ["printed", "print", "printing"], { image: img("printed") });
  mc("3", "This photo was ___ in 1950.", "taken", ["taken", "took", "take"], { image: img("taken") });
  mc("3", "The article was ___ by Ms. Hart.", "written", ["written", "wrote", "write"], { image: img("written") });
  mc("3", "The mural was painted ___ the children.", "by", ["by", "of", "with"], { image: img("painted") });
  mc("3", "Ms. Hart wrote the article. → The article ___.", "was written by Ms. Hart", ["was written by Ms. Hart", "wrote by Ms. Hart", "were written by Ms. Hart"]);
  mc("3", "Mr. Cole took the photos. → The photos ___.", "were taken by Mr. Cole", ["were taken by Mr. Cole", "was taken by Mr. Cole", "took by Mr. Cole"]);
  mc("3", "Which sentence is correct?", "The newspapers were printed.", ["The newspapers were printed.", "The newspapers was printed.", "The newspapers were print."]);
  tf("3", "“was built” and “were built” are both past passive.", true);
  tf("3", "The past participle of “write” is “wrote”.", false);
  blank("3", "The trees ___ planted by the children. (was / were)", "were");
  blank("3", "build → built, take → ___", "taken");
  scramble("3", "The tree house was built by our club.");

  /* 4 passive questions */
  mc("4", "___ was the photo taken? — Last year.", "When", ["When", "Where", "Who"], { image: img("front-page") });
  mc("4", "___ were the newspapers printed? — At the Midnight Press.", "Where", ["Where", "When", "Who"], { image: img("printing-press") });
  mc("4", "Who was the headline written ___?", "by", ["by", "to", "at"], { image: img("headline") });
  mc("4", "When ___ the newspapers printed?", "were", ["were", "was", "did"], { image: img("printing-press") });
  mc("4", "When was the photo ___?", "taken", ["taken", "take", "took"]);
  mc("4", "Was the caption written by Tom? — No, it ___.", "wasn’t", ["wasn’t", "didn’t", "isn’t"], { image: img("caption") });
  mc("4", "Were the photos taken by Mr. Cole? — Yes, they ___.", "were", ["were", "was", "did"]);
  mc("4", "Which question asks for a person?", "Who was it written by?", ["Who was it written by?", "When was it written?", "Where was it written?"]);
  mc("4", "The paper must be ready by midnight. Midnight is the ___.", "deadline", ["deadline", "caption", "headline"], { image: img("deadline") });
  mc("4", "The words under a photo are the ___.", "caption", ["caption", "headline", "ink"], { image: img("caption") });
  tf("4", "A printing press prints newspapers.", true, { image: img("printing-press") });
  tf("4", "“When was the photo taken?” asks about a place.", false);
  blank("4", "___ was the article written by? — Ms. Hart.", "Who");
  scramble("4", "When was the photo taken?");

  /* 5 the forum (asked only after the posts are read) */
  const post = (i) => forum.posts[i].en;
  mc("5", "Who thinks nurses deserve a high salary?", "Ana", ["Ana", "Jack", "Oscar"], { passage: post(0) });
  mc("5", "Why does Ana think so?", "They work at night and help sick people.", ["They work at night and help sick people.", "They are famous.", "They train very hard."], { passage: post(0) });
  mc("5", "Who does Jack disagree with?", "Ana", ["Ana", "Mai", "Oscar"], { passage: post(1) });
  mc("5", "Why do footballers get high salaries, says Jack?", "They train hard and millions of fans watch them.", ["They train hard and millions of fans watch them.", "They grow our food.", "They teach doctors."], { passage: post(1) });
  mc("5", "Which job does Mai talk about?", "teachers", ["teachers", "footballers", "film stars"], { passage: post(2) });
  mc("5", "Every doctor ___ taught by a teacher.", "was", ["was", "were", "did"], { passage: post(2) });
  mc("5", "Who does Oscar agree with?", "Mai", ["Mai", "Jack", "Ana"], { passage: post(3) });
  mc("5", "“Farmers grow our food.” Whose idea is this?", "Oscar’s", ["Oscar’s", "Mai’s", "Jack’s"], { passage: post(3) });
  mc("5", "I think teachers deserve more ___ they teach everyone.", "because", ["because", "but", "or"]);
  mc("5", "Mai thinks so too. I ___ with Mai.", "agree", ["agree", "am agree", "agreeing"]);
  tf("5", "Jack thinks footballers train very hard.", true, { passage: post(1) });
  tf("5", "Oscar thinks film stars should get more money than farmers.", false, { passage: post(3) });
  blank("5", "In my ___, nurses deserve a high salary. (ý kiến)", "opinion");
  scramble("5", "I think farmers deserve a high salary.");

  /* 6 the radio interview (asked only after it is heard) */
  const RADIO = listening.script.map(([who, en]) => `${who}: ${en}`).join(" ");
  mc("6", "What would Nina like to be?", "a singer", ["a singer", "a vet", "an astronaut"], { passage: RADIO, image: img("pick-nina") });
  mc("6", "Would Kai like to be famous?", "No, he wouldn’t.", ["No, he wouldn’t.", "Yes, he would.", "Yes, he is."], { passage: RADIO, image: img("pick-kai") });
  mc("6", "Why would Kai like to be a vet?", "He loves animals.", ["He loves animals.", "He wants to be famous.", "He likes shopping."], { passage: RADIO });
  mc("6", "What does Rosa want to see?", "the Earth from space", ["the Earth from space", "a famous singer", "a new film"], { passage: RADIO, image: img("pick-rosa") });
  mc("6", "I’d like to be ___ astronaut.", "an", ["an", "a", "the"], { image: img("astronaut") });
  mc("6", "Would you like to be famous? — Yes, I ___.", "would", ["would", "like", "do"]);
  mc("6", "I would like = ___", "I’d like", ["I’d like", "I like", "I’ll like"]);
  mc("6", "A famous person writes their name for a fan. It’s an ___.", "autograph", ["autograph", "ambition", "article"], { image: img("autograph") });
  mc("6", "This person helps sick animals.", "a vet", ["a vet", "an actor", "a singer"], { image: img("vet") });
  mc("6", "My ___ is to be an actor one day.", "ambition", ["ambition", "autograph", "fan"], { image: img("ambition") });
  tf("6", "Rosa wants to be an astronaut because astronauts are famous.", false, { passage: RADIO });
  tf("6", "Fans like famous people.", true, { image: img("fan") });
  blank("6", "I’d like to be a vet ___ I love animals.", "because");
  scramble("6", "I’d like to be a singer.");

  /* 7 the opinion text */
  const OP = writing.parts.slice(1).map((p) => p.en).join(" ");
  mc("7", "What is the writer’s opinion?", "Famous people can be good role models.", ["Famous people can be good role models.", "Famous people are boring.", "Famous people should not be in the news."], { passage: OP });
  mc("7", "Which word starts the first reason?", "First", ["First", "Also", "In conclusion"], { passage: OP });
  mc("7", "Who built the new school, says the writer?", "a famous footballer", ["a famous footballer", "a famous singer", "a teacher"], { passage: OP });
  mc("7", "Which words start the last paragraph?", "In conclusion", ["In conclusion", "First", "For example"], { passage: OP });
  mc("7", "Singers and athletes practice for hours. They are ___.", "hard-working", ["hard-working", "boring", "frightening"], { image: img("hard-working") });
  mc("7", "She gives money and toys to children. She is ___.", "generous", ["generous", "boring", "famous"], { image: img("generous") });
  mc("7", "The firefighter ran into the fire to save a cat. He was ___.", "brave", ["brave", "boring", "generous"], { image: img("brave") });
  mc("7", "A ___ helps people who need money, food or homes.", "charity", ["charity", "lens", "deadline"], { image: img("charity") });
  mc("7", "My grandma is very kind. She is my ___.", "role model", ["role model", "headline", "salary"], { image: img("role-model") });
  mc("7", "Which sentence gives an example?", "For example, a school was built by a footballer.", ["For example, a school was built by a footballer.", "I think famous people are kind.", "In conclusion, I believe it."]);
  tf("7", "An opinion text gives reasons.", true, { image: img("reason") });
  tf("7", "The conclusion talks about something new.", false);
  blank("7", "___, they show us that hard work is important. (Ngoài ra)", "Also");
  scramble("7", "In conclusion, I believe they can help us.");

  /* 8 review and song */
  mc("8", "The Eiffel Tower ___ built in 1889.", "was", ["was", "were", "is"], { image: img("statue") });
  mc("8", "Who was the telephone invented ___?", "by", ["by", "with", "from"], { image: img("invention") });
  mc("8", "The telephone was invented by ___.", "Alexander Graham Bell", ["Alexander Graham Bell", "a footballer", "Ms. Hart"], { image: img("invention") });
  mc("8", "Was the Mona Lisa painted by a footballer? — No, it ___.", "wasn’t", ["wasn’t", "weren’t", "didn’t"], { image: img("museum") });
  mc("8", "You can see old things and learn about history in a ___.", "museum", ["museum", "salary", "caption"], { image: img("museum") });
  mc("8", "Penicillin was an important ___.", "discovery", ["discovery", "autograph", "deadline"], { image: img("discovery") });
  mc("8", "An ___ travels to new places to learn about them.", "explorer", ["explorer", "actor", "article"], { image: img("explorer") });
  mc("8", "What’s the name of the song on page 125?", "Be a part of history", ["Be a part of history", "Hold the front page", "Smile for the camera"]);
  mc("8", "___ were the first newspapers printed? — A long time ago.", "When", ["When", "Who", "Why"]);
  tf("8", "The first newspapers were printed on computers.", false, { image: img("printing-press") });
  tf("8", "A statue can be made of stone.", true, { image: img("statue") });
  blank("8", "The statue was ___ in 1890. (make)", "made");
  scramble("8", "Who was the telephone invented by?");

  /* mixed */
  mc("mix", "The photos ___ taken by Mr. Cole.", "were", ["were", "was", "did"]);
  mc("mix", "When was the article ___?", "written", ["written", "wrote", "writing"]);
  mc("mix", "The match was ___! Everybody cheered.", "exciting", ["exciting", "boring", "frightening"]);
  tf("mix", "A reporter writes articles for a newspaper.", true, { image: img("reporter") });
  scramble("mix", "The newspapers were printed at midnight.");

  window.PEA_UNIT = {
    meta: { id: "ff5-unit12-midnight-press", title: "The Midnight Press", titleWords: ["Midnight", "Press"], course: "Family and Friends 5, Unit 12" },
    design: {
      concept: "The Midnight Press: an old clockwork printing house at midnight, built from newspaper cuttings and brass gears; the collage fills the screen, then tomorrow's broadsheet unfolds over it and every lesson is a page of the paper",
      navigation: "a composing stick of eight wooden type sorts, one per lesson, each sort darkening with ink for every word the child listens to; then sorts for the Midnight Edition, the Archive and the Puzzle Page",
      signature: "the passive press: an active sentence is fed between two rollers and comes out as the past passive, with was or were inked in red and the doer moved behind by; the Midnight Edition sets the missing headline one type block per right answer",
      fonts: ["Old Standard TT", "Encode Sans", "Space Mono"],
      palette: ["#3a2414", "#e3c88f", "#a3261f", "#cf8a5c", "#3d4c66", "#f3ecdc"],
      motifs: ["newspaper columns and rules", "brass gears", "wooden type blocks", "proof-reader marks", "ink rollers", "torn newsprint"],
    },
    theme: {
      colors: { deep: "#3a2414", accent1: "#e3c88f", accent2: "#a3261f", accent3: "#cf8a5c", accent4: "#3d4c66", paper: "#f3ecdc", ink: "#1d1712", brass: "#b8862b", rust: "#8d5523" },
    },
    hero: { image: img("hero"), alt: "A huge clockwork printing press at midnight, made of brass gears and newspaper cuttings; fresh newspapers fly out under a full moon",
      line: "Run the press, ask the questions and print the missing headline before morning.", lineVi: "Chạy máy in, đặt câu hỏi và in xong tiêu đề còn thiếu trước khi trời sáng.",
      start: "Start the press", focus: "50% 45%" },
    lessons,
    final: {
      intro: "The Midnight Edition: the front page has no headline! Each right answer sets one type block. Set them all before the morning paper goes out.",
      introVi: "Số báo Nửa Đêm: trang nhất chưa có tiêu đề! Mỗi câu trả lời đúng xếp được một con chữ. Hãy xếp đủ trước khi báo sáng được phát hành.",
      stop: img("press-room"),
      summary: [
        { lesson: "The club in the news", lessonVi: "Câu lạc bộ lên báo", cue: "Can I ask you some questions?", cueVi: "Tôi hỏi bạn vài câu được không?", reply: "Of course! This tree house was built by our club.", replyVi: "Tất nhiên rồi! Ngôi nhà trên cây này do câu lạc bộ mình xây." },
        { lesson: "In the newsroom", lessonVi: "Trong tòa soạn", cue: "The photographer uses a flash.", cueVi: "Nhiếp ảnh gia dùng đèn flash.", reply: "The interview was exciting.", replyVi: "Cuộc phỏng vấn thật hào hứng.", key: "verb + ing → adjective", keyVi: "Động từ + ing → tính từ" },
        { lesson: "It was printed!", lessonVi: "Nó đã được in!", cue: "Ms. Hart wrote the article.", cueVi: "Cô Hart đã viết bài báo.", reply: "The article was written by Ms. Hart.", replyVi: "Bài báo do cô Hart viết.", key: "was / were + past participle", keyVi: "was / were + V3" },
        { lesson: "Hold the front page!", lessonVi: "Giữ trang nhất lại!", cue: "When was the photo taken?", cueVi: "Tấm ảnh được chụp khi nào?", reply: "Who was it taken by? It was taken by Mr. Cole.", replyVi: "Nó do ai chụp? Nó do chú Cole chụp.", key: "When / Where / Who … by?", keyVi: "Hỏi khi nào, ở đâu, do ai" },
        { lesson: "The salary forum", lessonVi: "Diễn đàn về tiền lương", cue: "I think nurses deserve a high salary.", cueVi: "Mình nghĩ y tá xứng đáng được lương cao.", reply: "I agree with you because they help sick people.", replyVi: "Mình đồng ý với bạn vì họ giúp người bệnh." },
        { lesson: "On the radio", lessonVi: "Trên sóng radio", cue: "Would you like to be famous?", cueVi: "Bạn có muốn nổi tiếng không?", reply: "No, I wouldn’t. I’d like to be a vet.", replyVi: "Không. Mình muốn làm bác sĩ thú y." },
        { lesson: "The opinion page", lessonVi: "Trang ý kiến", cue: "I think famous people can be good role models.", cueVi: "Mình nghĩ người nổi tiếng có thể là tấm gương tốt.", reply: "First, … Also, … In conclusion, …", replyVi: "Thứ nhất, … Ngoài ra, … Tóm lại, …" },
        { lesson: "Be a part of history", lessonVi: "Hãy là một phần của lịch sử", cue: "Who was the telephone invented by?", cueVi: "Điện thoại do ai phát minh?", reply: "It was invented by Alexander Graham Bell.", replyVi: "Nó do Alexander Graham Bell phát minh." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "type",
      headline: "THE PAPER IS OUT",
      items: [
        { word: "a photographer", vi: "nhiếp ảnh gia", image: img("photographer") }, { word: "a microphone", vi: "micrô", image: img("microphone") },
        { word: "a reporter", vi: "phóng viên", image: img("reporter") }, { word: "a printing press", vi: "máy in", image: img("printing-press") },
        { word: "a headline", vi: "tiêu đề bài báo", image: img("headline") }, { word: "the front page", vi: "trang nhất", image: img("front-page") },
        { word: "a nurse", vi: "y tá", image: img("nurse") }, { word: "an astronaut", vi: "phi hành gia", image: img("astronaut") },
        { word: "a role model", vi: "tấm gương", image: img("role-model") }, { word: "a statue", vi: "bức tượng", image: img("statue") },
      ],
      board: "{n} of {total} type blocks set", boardVi: "Đã xếp {n}/{total} con chữ",
      got: "Block set! It shows {word}.", gotVi: "Đã xếp một con chữ! Đó là {vi}.",
      all: "The headline is printed. The morning paper is out!", allVi: "Tiêu đề đã in xong. Báo sáng đã phát hành!",
      some: "Some blocks are still missing. Answer more questions!", someVi: "Vẫn còn thiếu con chữ. Trả lời thêm câu hỏi nhé!",
      again: "Print a new edition", againVi: "In một số báo mới",
      how: "Answer the question. A right answer sets one type block.", howVi: "Trả lời câu hỏi. Mỗi câu đúng xếp được một con chữ.",
      finish: "Stop the press", cheerAll: "The paper is out!", cheerSome: "Good work, editor!",
    },
    questions: Q,
  };
})();
