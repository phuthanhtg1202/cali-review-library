/* Morning Gazette, Family and Friends 4 Unit 15 “Good news, bad news” (Student Book pages 120–125).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/gazette.js.
   The words, grammar, sounds and the topics of the reading, listening and writing follow the course syllabus and
   lesson notes for Unit 15. The Student Book itself could not be opened for this review, so the story, the song lines,
   the chant, the “Three Wishes” retelling and the listening script were written for this review (see each `source`).
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this review; it is not the Student Book text.";
  const OURS_VI = "Bài này được viết riêng cho trang ôn tập, không phải nguyên văn trong sách học sinh.";

  const colors = { deep: "#262626", accent1: "#f7e463", accent2: "#b5172b", accent3: "#f6a9bd", accent4: "#1f6f69", paper: "#f6f0e2", ink: "#1a1a1a" };

  /* ---------- Lesson 1: the story ---------- */
  const story = {
    title: "Mom’s big story", titleVi: "Bài báo lớn của mẹ", right: ["Ruby", "Ollie", "Grandma"],
    panels: [
      { image: img("story-1"), alt: "In a busy newspaper office, the boss smiles at Mom at her desk while the secretary answers the phone", lines: [
        ["Boss", "Good news! Your story about the zoo vet is on the front page tomorrow.", "Tin vui đây! Bài báo của cô về bác sĩ thú y ở sở thú sẽ lên trang nhất ngày mai."],
        ["Mom", "Wow! Thank you!", "Ồ! Cảm ơn sếp!"]] },
      { image: img("story-2"), alt: "At home in the evening, Mom tells Ruby and Ollie her news in the kitchen", lines: [
        ["Mom", "My story is in the newspaper tomorrow!", "Bài của mẹ được đăng báo ngày mai!"],
        ["Ruby", "That’s great news, Mom!", "Tin tuyệt quá, mẹ ơi!"]] },
      { image: img("story-3"), alt: "Next morning Ollie holds up a soaking wet newspaper at the front door in the rain", lines: [
        ["Ollie", "Bad news! It was raining when the newspaper came.", "Tin buồn! Lúc báo tới thì trời đang mưa."],
        ["Ruby", "Oh no! It’s all wet.", "Ôi không! Ướt hết rồi."]] },
      { image: img("story-4"), alt: "In his garage Dad, a mechanic, holds up a dry newspaper; a builder in a hard hat waves goodbye", lines: [
        ["Dad", "Don’t worry. I was fixing a car when a builder gave me his newspaper.", "Đừng lo. Lúc bố đang sửa xe thì một chú thợ xây đưa bố tờ báo của chú ấy."],
        ["Ollie", "Hooray!", "Hoan hô!"]] },
      { image: img("story-5"), alt: "In the dentist’s waiting room the receptionist shows Ruby the newspaper and the dentist smiles", lines: [
        ["Receptionist", "Look! Your mom’s story is in our newspaper, too.", "Nhìn này! Bài của mẹ cháu cũng có trong báo ở đây."],
        ["Ruby", "That’s my mom! She’s a journalist.", "Mẹ cháu đấy! Mẹ cháu là nhà báo."]] },
      { image: img("story-6"), alt: "The whole family reads the front page together on the sofa with Grandma", lines: [
        ["Grandma", "I’m an author, and I think it’s a very good story!", "Bà là nhà văn, và bà thấy đây là một bài rất hay!"],
        ["Ollie", "Good news at last!", "Cuối cùng cũng là tin vui!"]] },
    ],
  };

  /* ---------- Lesson 2: the builder (who was doing what × what happened) ---------- */
  const LONG = [
    { label: "Mom · write a story", image: img("was-writing"), line: "[who:Mom] [be:was] [key:writing] [plain:a story]", vi: "Mẹ đang viết bài", who: "Mẹ", q: "[ask:What] [be:was] [who:Mom] [key:doing]" },
    { label: "Dad · fix a car", image: img("was-fixing"), line: "[who:Dad] [be:was] [key:fixing] [plain:a car]", vi: "Bố đang sửa xe", who: "Bố", q: "[ask:What] [be:was] [who:Dad] [key:doing]" },
    { label: "Ruby and Ollie · play", image: img("were-playing"), line: "[who:Ruby and Ollie] [be:were] [key:playing] [plain:in the garden]", vi: "Ruby và Ollie đang chơi trong vườn", who: "Ruby và Ollie", q: "[ask:What] [be:were] [who:Ruby and Ollie] [key:doing]" },
  ];
  const SHORT = [
    { label: "the phone rang", image: img("phone-rang"), line: "[plain:the phone] [ask:rang]", vi: "thì điện thoại reo", when: "khi điện thoại reo" },
    { label: "it started to rain", image: img("started-rain"), line: "[plain:it] [ask:started] [plain:to rain]", vi: "thì trời bắt đầu mưa", when: "khi trời bắt đầu mưa" },
    { label: "the boss called", image: img("boss-called"), line: "[plain:the boss] [ask:called]", vi: "thì sếp gọi", when: "khi sếp gọi" },
  ];
  const builderRows = [];
  LONG.forEach((a, i) => SHORT.forEach((b, j) => builderRows.push({
    pick: [i, j], q: `${a.q} [plain:when] ${b.line}?`, a: `${a.line} [plain:when] ${b.line}.`,
    qVi: `${a.who} đang làm gì ${b.when}?`, aVi: `${a.vi} ${b.vi}.`, image: a.image,
  })));

  /* ---------- Lesson 3: song practice lines (our own lines, not the song's words) ---------- */
  const SONG_LINES = [
    { line: "Look at the hill! The bus is over ___.", answer: "there", vi: "Nhìn ngọn đồi kìa! Xe buýt ở đằng kia.", image: img("over-there") },
    { line: "The children are tired, but ___ happy.", answer: "they’re", vi: "Các bạn mệt nhưng vui.", image: img("theyre-happy") },
    { line: "They’re carrying ___ bags up the hill.", answer: "their", vi: "Các bạn đang mang túi của mình lên đồi.", image: img("their-bags") },
    { line: "___ almost at the top!", answer: "They’re", vi: "Các bạn sắp lên tới đỉnh rồi!", image: img("almost-there") },
    { line: "___ dog is running in front.", answer: "Their", vi: "Con chó của các bạn đang chạy phía trước.", image: img("their-dog") },
    { line: "Hooray! They’re almost ___!", answer: "there", vi: "Hoan hô! Các bạn sắp tới nơi rồi!", image: img("hilltop") },
  ];

  /* ---------- Lesson 4: homophone pairs ---------- */
  const PAIRS = [["see", "sea"], ["hear", "here"], ["wear", "where"], ["write", "right"]];

  /* ---------- Lesson 6: wishes in the listening: who, the right picture, the line, its Vietnamese, the three choices ---------- */
  const WISHES = [
    ["Ruby", "wish-fly", "I wish I could fly.", "Ước gì mình bay được.", ["wish-fly", "wish-puppy", "wish-snow"]],
    ["Ollie", "wish-puppy", "I wish I had a puppy.", "Ước gì mình có một chú cún.", ["wish-bike", "wish-puppy", "wish-fly"]],
    ["Grandma", "wish-snow", "I wish it would snow at Christmas.", "Ước gì Giáng sinh có tuyết rơi.", ["wish-snow", "wish-bike", "wish-puppy"]],
    ["Dad", "wish-bike", "I wish I had a new bike.", "Ước gì bố có một chiếc xe đạp mới.", ["wish-fly", "wish-snow", "wish-bike"]],
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 120) ---------- */
    {
      id: "1", title: "Good news, bad news", titleVi: "Tin vui, tin buồn", sub: "Jobs and places of work, and Mom’s big story", subVi: "Nghề nghiệp, nơi làm việc và bài báo lớn của mẹ",
      stop: img("journalist"), page: 120, cols: 5,
      words: [
        w("boss", "sếp", "boss", "The boss has good news.", "Sếp có tin vui."),
        w("office", "văn phòng", "office", "Mom works in an office.", "Mẹ làm việc ở văn phòng."),
        w("builder", "thợ xây", "builder", "The builder is building a house.", "Chú thợ xây đang xây nhà."),
        w("vet", "bác sĩ thú y", "vet", "The vet helps sick animals.", "Bác sĩ thú y chữa cho thú vật bị ốm."),
        w("journalist", "nhà báo", "journalist", "A journalist writes for a newspaper.", "Nhà báo viết bài cho báo."),
        w("secretary", "thư ký", "secretary", "The secretary answers the phone.", "Cô thư ký nghe điện thoại."),
        w("dentist", "nha sĩ", "dentist", "The dentist looks at my teeth.", "Nha sĩ khám răng cho mình."),
        w("receptionist", "lễ tân", "receptionist", "The receptionist says hello at the desk.", "Cô lễ tân chào khách ở quầy."),
        w("mechanic", "thợ sửa xe", "mechanic", "The mechanic fixes cars.", "Thợ sửa xe sửa ô tô."),
        w("author", "tác giả, nhà văn", "author", "An author writes books.", "Nhà văn viết sách."),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hay dùng", steps: [
        { step: "Step 1 · Good news · Tin vui", title: "Tell good news", titleVi: "Báo tin vui", formula: "Good news! + your news",
          en: "Say “Good news!” first, then the news.", vi: "Nói “Good news!” trước, rồi nói tin.", image: img("good-news"),
          examples: [["Good news! Your story is on the front page.", "Tin vui! Bài của cô lên trang nhất."], ["That’s great news!", "Tin tuyệt quá!"]] },
        { step: "Step 2 · Bad news · Tin buồn", title: "Tell bad news", titleVi: "Báo tin buồn", formula: "Bad news! + your news",
          en: "Say “Bad news!” first. A friend can say “Don’t worry.”", vi: "Nói “Bad news!” trước. Bạn có thể đáp “Don’t worry.”", image: img("bad-news"),
          examples: [["Bad news! The newspaper is wet.", "Tin buồn! Tờ báo bị ướt."], ["Oh no! Don’t worry.", "Ôi không! Đừng lo."]] },
        { step: "Step 3 · Jobs · Nghề nghiệp", title: "Say someone’s job", titleVi: "Nói nghề của ai đó", formula: "He / She + is + a / an + job",
          arrows: [["journalist", "She’s a journalist.", "Nói nghề: thêm She’s a phía trước."], ["author", "He’s an author.", "Nghề bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Use a or an before a job.", vi: "Dùng a hoặc an trước tên nghề.", image: img("journalist"),
          examples: [["She’s a journalist.", "Cô ấy là nhà báo."], ["Grandma is an author.", "Bà là nhà văn."]] },
      ], slides: [
        { step: 1, image: img("good-news"), top: "Good news!", build: [["[key:Good news!]", "tin vui"], ["[who:Your story] [be:is] [plain:on the front page].", "bài của cô lên trang nhất"]], vi: "Tin vui! Bài của cô lên trang nhất." },
        { step: 1, image: img("story-2"), top: "Answer", line: "[plain:That’s] [key:great news]!", vi: "Tin tuyệt quá!" },
        { step: 2, image: img("bad-news"), top: "Bad news!", build: [["[key:Bad news!]", "tin buồn"], ["[who:The newspaper] [be:is] [plain:wet].", "tờ báo bị ướt"]], vi: "Tin buồn! Tờ báo bị ướt." },
        { step: 2, image: img("story-4"), top: "Answer", line: "[plain:Don’t] [key:worry].", vi: "Đừng lo." },
        { step: 3, image: img("journalist"), top: "a job", build: [["[who:She|be:’s]", "cô ấy là"], ["[plain:a]", "một"], ["[key:journalist].", "nhà báo"]], vi: "Cô ấy là nhà báo." },
        { step: 3, image: img("author"), top: "an + a e i o u", line: "[who:Grandma] [be:is] [plain:an] [key:author].", vi: "Bà là nhà văn. author bắt đầu bằng a nên dùng an." },
        { step: 3, image: img("mechanic"), ask: { q: "[ask:What] [be:is] [who:Dad|be:’s] [key:job]?", a: "[who:He|be:’s] [plain:a] [key:mechanic]." }, vi: "Bố làm nghề gì?", aVi: "Bố là thợ sửa xe." },
        { step: 3, image: img("vet"), ask: { q: "[ask:Who] [plain:helps sick animals]?", a: "[plain:A] [key:vet]." }, vi: "Ai chữa cho thú vật bị ốm?", aVi: "Bác sĩ thú y." },
      ] },
      oops: { wrong: "She’s a author.", right: "She’s an author.", tip: "Use an before a, e, i, o, u.", tipVi: "Dùng an trước từ bắt đầu bằng a, e, i, o, u." },
    },
    /* ---------- Lesson 2 · Grammar: past progressive and simple past with when (page 121) ---------- */
    {
      id: "2", title: "What were you doing?", titleVi: "Lúc đó bạn đang làm gì?", sub: "A long action, then a short action: was writing … when the phone rang", subVi: "Một việc đang diễn ra thì việc khác xen vào",
      stop: img("phone-rang"), page: 121, cols: 3,
      words: [
        w("was writing", "đang viết", "was-writing", "Mom was writing a story.", "Mẹ đang viết bài."),
        w("was fixing", "đang sửa", "was-fixing", "Dad was fixing a car.", "Bố đang sửa xe."),
        w("were playing", "đang chơi", "were-playing", "Ruby and Ollie were playing in the garden.", "Ruby và Ollie đang chơi trong vườn."),
        w("the phone rang", "điện thoại reo", "phone-rang", "The phone rang.", "Điện thoại reo."),
        w("it started to rain", "trời bắt đầu mưa", "started-rain", "It started to rain.", "Trời bắt đầu mưa."),
        w("the boss called", "sếp gọi", "boss-called", "The boss called Mom.", "Sếp gọi cho mẹ."),
      ],
      grammar: { title: "Long action, short action", titleVi: "Việc đang diễn ra và việc xen vào", steps: [
        { step: "Step 1 · Long action · Việc đang diễn ra", title: "was / were + verb-ing", titleVi: "was / were + động từ thêm -ing", formula: "I / he / she + was + verb + ing",
          arrows: [["write", "was writing", "Việc kéo dài trong quá khứ: was + động từ thêm -ing."], ["they", "they were playing", "we / you / they → dùng were."]],
          en: "Use was or were + -ing for a long action in the past.", vi: "Dùng was / were + V-ing cho việc đang diễn ra trong quá khứ.", images: [img("was-writing"), img("were-playing")],
          examples: [["Mom was writing a story.", "Mẹ đang viết bài."], ["They were playing in the garden.", "Các bạn ấy đang chơi trong vườn."]] },
        { step: "Step 2 · Short action · Việc xen vào", title: "when + simple past", titleVi: "when + quá khứ đơn", formula: "when + subject + past verb",
          arrows: [["call", "called", "Động từ có quy tắc: thêm -ed."], ["ring", "rang", "Động từ bất quy tắc: học thuộc."], ["start", "started", "Việc ngắn, xảy ra một lần."]],
          en: "The short action uses the simple past.", vi: "Việc ngắn xen vào dùng thì quá khứ đơn.", images: [img("phone-rang"), img("boss-called")],
          examples: [["when the phone rang", "thì điện thoại reo"], ["when the boss called", "thì sếp gọi"]] },
        { step: "Step 3 · Together · Ghép lại", title: "Put them together", titleVi: "Ghép hai việc", formula: "subject + was / were + verb-ing + when + subject + past verb",
          arrows: [["Mom was writing.", "Mom was writing when the phone rang.", "Thêm when + việc ngắn vào sau."], ["When the phone rang,", "When the phone rang, Mom was writing.", "Đặt when lên đầu thì thêm dấu phẩy."]],
          en: "The long action was happening. Then the short action happened.", vi: "Việc dài đang diễn ra thì việc ngắn xảy ra.", image: img("was-writing"),
          examples: [["Mom was writing when the phone rang.", "Mẹ đang viết thì điện thoại reo."], ["It was raining when the newspaper came.", "Trời đang mưa khi báo tới."]] },
        { step: "Step 4 · Ask · Hỏi", title: "What were you doing?", titleVi: "Bạn đang làm gì?", formula: "What + was / were + subject + doing + when …?",
          arrows: [["He was fixing a car.", "What was he doing?", "Đảo was lên trước he, dùng doing."], ["you", "What were you doing?", "you → dùng were."]],
          en: "Ask about the long action with What … doing?", vi: "Hỏi việc đang làm bằng What … doing?", image: img("was-fixing"),
          examples: [["What was Dad doing when the phone rang?", "Bố đang làm gì khi điện thoại reo?"], ["He was fixing a car.", "Bố đang sửa xe."]] },
      ], slides: [
        { step: 1, image: img("was-writing"), top: "Long action", build: [["[who:Mom]", "mẹ"], ["[be:was]", "đã đang"], ["[key:writing]", "viết"], ["[plain:a story].", "một bài báo"]], vi: "Mẹ đang viết bài." },
        { step: 1, pair: ["write", "was writing"], mark: "→", vi: "Việc kéo dài trong quá khứ.", say: "write. was writing." },
        { step: 1, image: img("were-playing"), top: "They → were", line: "[who:They] [be:were] [key:playing] [plain:in the garden].", vi: "Các bạn ấy đang chơi trong vườn." },
        { step: 1, bad: "They was playing.", line: "[who:They] [be:were] [key:playing].", vi: "they đi với were." },
        { step: 2, image: img("phone-rang"), top: "Short action", line: "[plain:The phone] [ask:rang].", vi: "Điện thoại reo. ring → rang" },
        { step: 2, pair: ["call", "called"], mark: "→", vi: "Thêm -ed cho động từ có quy tắc.", say: "call. called." },
        { step: 2, pair: ["ring", "rang"], mark: "→", vi: "ring là động từ bất quy tắc.", say: "ring. rang." },
        { step: 3, image: img("was-writing"), top: "Together", line: "[who:Mom] [be:was] [key:writing]", build: [["[plain:when]", "thì"], ["[plain:the phone]", "điện thoại"], ["[ask:rang].", "reo"]], vi: "Mẹ đang viết thì điện thoại reo." },
        { step: 3, image: img("started-rain"), top: "Together", build: [["[who:It] [be:was] [key:raining]", "trời đang mưa"], ["[plain:when]", "khi"], ["[plain:the newspaper] [ask:came].", "báo tới"]], vi: "Trời đang mưa khi báo tới." },
        { step: 3, bad: "Mom wrote when the phone was ringing.", line: "[who:Mom] [be:was] [key:writing] [plain:when the phone] [ask:rang].", vi: "Việc dài dùng was + -ing, việc ngắn dùng quá khứ đơn." },
        { step: 4, image: img("was-fixing"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:was] [who:Dad]", "bố"], ["[key:doing]", "đang làm"], ["[plain:when the phone rang]?", "khi điện thoại reo"]], vi: "Bố đang làm gì khi điện thoại reo?" },
        { step: 4, image: img("was-fixing"), ask: { q: "[ask:What] [be:was] [who:Dad] [key:doing]?", a: "[who:He] [be:was] [key:fixing] [plain:a car]." }, vi: "Bố đang làm gì?", aVi: "Bố đang sửa xe." },
        { step: 4, image: img("were-playing"), ask: { q: "[ask:What] [be:were] [who:you] [key:doing] [plain:at seven o’clock]?", a: "[who:I] [be:was] [key:eating] [plain:dinner]." }, vi: "Lúc bảy giờ em đang làm gì?", aVi: "Mình đang ăn tối." },
      ] },
      builder: {
        how: "Pick who and what happened, then tap a coloured block to hear it.", howVi: "Chọn người và việc xảy ra, rồi chạm vào từng khối màu để nghe.",
        pickers: [
          { label: "Who was doing what?", labelVi: "Ai đang làm gì?", options: LONG.map((x) => ({ label: x.label, image: x.image })) },
          { label: "What happened?", labelVi: "Chuyện gì xảy ra?", options: SHORT.map((x) => ({ label: x.label, image: x.image })) },
        ],
        rows: builderRows,
        legend: [["ask", "short action (past)"], ["be", "was / were"], ["who", "who"], ["key", "verb + ing"], ["plain", "other words"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "I were reading when you called.", right: "I was reading when you called.", tip: "I, he, she, it → was. We, you, they → were.", tipVi: "I, he, she, it đi với was; we, you, they đi với were." },
    },
    /* ---------- Lesson 3 · there, they’re, their and the song (page 122) ---------- */
    {
      id: "3", title: "They’re almost there!", titleVi: "Các bạn sắp tới nơi rồi!", sub: "there, they’re and their sound the same", subVi: "there, they’re và their đọc giống nhau",
      stop: img("almost-there"), page: 122, cols: 3,
      words: [
        w("there", "ở đó, đằng kia", "there", "The bus is there.", "Xe buýt ở đằng kia."),
        w("over there", "ở đằng kia", "over-there", "Look! The hill is over there.", "Nhìn kìa! Ngọn đồi ở đằng kia."),
        w("they’re", "các bạn ấy là, đang (= they are)", "theyre-happy", "They’re happy.", "Các bạn ấy vui.", { say: "they're" }),
        w("they’re almost there", "các bạn sắp tới nơi", "almost-there", "They’re almost there!", "Các bạn sắp tới nơi rồi!", { say: "they're almost there" }),
        w("their", "của họ, của các bạn ấy", "their-bags", "These are their bags.", "Đây là túi của các bạn ấy."),
        w("their dog", "con chó của các bạn ấy", "their-dog", "Their dog is brown.", "Con chó của các bạn ấy màu nâu."),
      ],
      grammar: { title: "Same sound, three words", titleVi: "Cùng âm, ba từ", steps: [
        { step: "Step 1 · there · Nơi chốn", title: "there = a place", titleVi: "there = nơi chốn", formula: "noun + is + over there",
          arrows: [["here", "there", "Gần → here, xa → there."], ["The bus is.", "The bus is over there.", "Thêm over there để chỉ chỗ ở xa."]],
          en: "there tells us where.", vi: "there cho biết ở đâu.", image: img("over-there"),
          examples: [["The bus is over there.", "Xe buýt ở đằng kia."], ["There’s a dog!", "Có một con chó kìa!"]] },
        { step: "Step 2 · they’re · Họ là", title: "they’re = they are", titleVi: "they’re = they are", formula: "they are → they’re + adjective / verb + ing",
          arrows: [["they are", "they’re", "Viết tắt: bỏ a, thêm dấu ’."], ["They are tired.", "They’re tired.", "Câu vẫn cùng nghĩa."]],
          en: "they’re is short for they are.", vi: "they’re là dạng viết tắt của they are.", image: img("theyre-happy"),
          examples: [["They’re happy.", "Các bạn ấy vui."], ["They’re walking up the hill.", "Các bạn ấy đang đi lên đồi."]] },
        { step: "Step 3 · their · Của họ", title: "their = it belongs to them", titleVi: "their = của họ", formula: "their + noun",
          arrows: [["the children’s bags", "their bags", "Đồ của nhiều người → their."], ["his / her", "their", "Một người: his / her; nhiều người: their."]],
          en: "their comes before a thing that belongs to them.", vi: "their đứng trước đồ vật thuộc về họ.", image: img("their-bags"),
          examples: [["These are their bags.", "Đây là túi của các bạn ấy."], ["Their dog is running.", "Con chó của các bạn ấy đang chạy."]] },
      ], slides: [
        { step: 1, image: img("over-there"), top: "A place", build: [["[who:The bus]", "xe buýt"], ["[be:is]", "ở"], ["[key:over there].", "đằng kia"]], vi: "Xe buýt ở đằng kia." },
        { step: 1, pair: ["here", "there"], mark: "→", vi: "Gần: here. Xa: there.", say: "here. there." },
        { step: 2, pair: ["they’re", "they are"], vi: "they’re là cách viết ngắn của they are", say: "they're. they are." },
        { step: 2, image: img("theyre-happy"), top: "they’re", build: [["[who:They|be:’re]", "các bạn ấy"], ["[key:happy].", "vui"]], vi: "Các bạn ấy vui." },
        { step: 2, bad: "There happy.", line: "[who:They|be:’re] [key:happy].", vi: "they are → they’re, không phải there." },
        { step: 3, image: img("their-bags"), top: "It’s theirs", build: [["[plain:These are]", "đây là"], ["[key:their]", "của các bạn ấy"], ["[plain:bags].", "những cái túi"]], vi: "Đây là túi của các bạn ấy." },
        { step: 3, bad: "They’re dog is brown.", line: "[key:Their] [plain:dog] [be:is] [plain:brown].", vi: "Con chó thuộc về các bạn → their." },
        { step: 3, image: img("almost-there"), ask: { q: "[plain:___ almost ___!]", a: "[who:They|be:’re] [plain:almost] [key:there]!" }, vi: "Điền they’re và there.", aVi: "Các bạn sắp tới nơi rồi!", say: "They're almost there!" },
      ] },
      song: { title: "They’re almost there!", titleVi: "Các bạn sắp tới nơi rồi!", page: 122,
        note: "Sing the song from the Student Book. Then fill in our practice lines below.", noteVi: "Hát bài hát trong sách học sinh. Sau đó điền vào các câu luyện tập bên dưới.",
        listenFor: ["there", "they’re", "their"], lines: SONG_LINES, source: "The practice lines were written for this review; the song’s own words are in the Student Book.", sourceVi: OURS_VI },
      oops: { wrong: "Their almost there.", right: "They’re almost there.", tip: "they’re = they are. Try saying they are: if it works, write they’re.", tipVi: "they’re = they are. Thử thay bằng they are: nếu đúng nghĩa thì viết they’re." },
    },
    /* ---------- Lesson 4 · Phonics: homophones (page 123) ---------- */
    {
      id: "4", title: "Sound twins", titleVi: "Từ đồng âm", sub: "see and sea, hear and here, wear and where, write and right", subVi: "Hai từ đọc giống nhau nhưng viết khác và nghĩa khác",
      stop: img("sea"), page: 123, cols: 4,
      words: [
        w("see", "nhìn thấy", "see", "I can see a boat.", "Mình nhìn thấy một chiếc thuyền."),
        w("sea", "biển", "sea", "The sea is blue.", "Biển màu xanh."),
        w("hear", "nghe thấy", "hear", "I can hear the birds.", "Mình nghe thấy tiếng chim."),
        w("here", "ở đây", "here", "Come here, please.", "Lại đây nào."),
        w("wear", "mặc, đội", "wear", "I wear a hat in the sun.", "Mình đội mũ khi trời nắng."),
        w("where", "ở đâu", "where", "Where is my hat?", "Mũ của mình đâu?"),
        w("write", "viết", "write", "I write my name.", "Mình viết tên mình."),
        w("right", "đúng; bên phải", "right", "That’s right!", "Đúng rồi!"),
      ],
      pairs: PAIRS,
      oops: { wrong: "I can sea a boat.", right: "I can see a boat.", tip: "see = look with your eyes. sea = the water at the beach.", tipVi: "see là nhìn bằng mắt; sea là biển." },
      grammar: { title: "Sound twins", titleVi: "Từ đồng âm", steps: [
        { step: "Step 1 · Same sound · Cùng âm", title: "Two words, one sound", titleVi: "Hai từ, một âm", formula: "word 1 + same sound + word 2",
          arrows: [["see", "sea", "Đọc giống nhau: /siː/."], ["hear", "here", "Đọc giống nhau: /hɪə/."]],
          en: "Homophones sound the same.", vi: "Từ đồng âm đọc giống nhau.", images: [img("see"), img("sea")],
          examples: [["see, sea", "nhìn thấy, biển"], ["hear, here", "nghe thấy, ở đây"]] },
        { step: "Step 2 · Spelling · Cách viết", title: "Different spelling", titleVi: "Viết khác nhau", formula: "one sound → spelling 1 + spelling 2",
          arrows: [["/weə/", "wear · where", "Cùng âm nhưng viết khác."], ["/raɪt/", "write · right", "write có w câm ở đầu."]],
          en: "They are spelled in different ways.", vi: "Hai từ được viết khác nhau.", images: [img("wear"), img("where")],
          examples: [["wear, where", "mặc, ở đâu"], ["write, right", "viết, đúng"]] },
        { step: "Step 3 · Meaning · Nghĩa", title: "Choose by meaning", titleVi: "Chọn theo nghĩa", formula: "meaning → the right spelling",
          arrows: [["I can ___ a boat.", "see", "Nhìn bằng mắt → see."], ["The ___ is blue.", "sea", "Biển → sea."], ["Come ___!", "here", "Chỉ chỗ → here."]],
          en: "Think about the meaning, then pick the spelling.", vi: "Nghĩ về nghĩa rồi chọn cách viết.", images: [img("write"), img("right")],
          examples: [["I can see the sea.", "Mình nhìn thấy biển."], ["Write the right answer.", "Viết đáp án đúng."]] },
      ], slides: [
        { step: 1, images: [img("see"), img("sea")], top: "Same sound", pair: ["see", "sea"], vi: "Đọc giống nhau, nghĩa khác nhau.", say: "see. sea." },
        { step: 1, images: [img("hear"), img("here")], top: "Same sound", pair: ["hear", "here"], vi: "nghe thấy · ở đây", say: "hear. here." },
        { step: 2, images: [img("wear"), img("where")], top: "Spell it", line: "[key:w][plain:ear]", line2: "[key:wh][plain:ere]", vi: "wear: mặc · where: ở đâu", say: "wear. where." },
        { step: 2, images: [img("write"), img("right")], top: "Silent w", line: "[key:w][plain:rite]", line2: "[plain:r][key:igh][plain:t]", vi: "write có chữ w câm.", say: "write. right." },
        { step: 3, image: img("sea"), top: "Meaning", build: [["[who:I] [be:can] [key:see]", "mình nhìn thấy"], ["[plain:the] [key:sea].", "biển"]], vi: "Mình nhìn thấy biển." },
        { step: 3, bad: "Where a hat in the sun.", line: "[key:Wear] [plain:a hat in the sun].", vi: "Mặc / đội → wear." },
        { step: 3, image: img("hear"), ask: { q: "[who:I] [be:can] [key:___] [plain:the birds].", a: "[who:I] [be:can] [key:hear] [plain:the birds]." }, vi: "hear hay here?", aVi: "Mình nghe thấy tiếng chim.", say: "I can hear the birds." },
        { step: 3, image: img("write"), ask: { q: "[key:___] [plain:your name, please].", a: "[key:Write] [plain:your name, please]." }, vi: "write hay right?", aVi: "Hãy viết tên em.", say: "Write your name, please." },
      ] },
      chant: { title: "I can see the sea", titleVi: "Mình nhìn thấy biển", source: OURS, sourceVi: OURS_VI, image: img("chant"), words: ["see", "sea", "hear", "here", "wear", "where", "write", "right"],
        lines: [["I can see the sea,", "Mình nhìn thấy biển,"], ["I can hear the sea here.", "mình nghe tiếng biển ở đây."], ["Where is my hat?", "Mũ của mình đâu rồi?"], ["I wear it in the sun.", "Mình đội nó khi trời nắng."], ["I write a story,", "Mình viết một câu chuyện,"], ["and it’s all right!", "và mọi thứ đều ổn!"]] },
    },
    /* ---------- Lesson 5 · Reading: Three Wishes (page 124) ---------- */
    {
      id: "5", title: "Three Wishes", titleVi: "Ba điều ước", sub: "A fisherman catches a magic fish. What happens to his wishes?", subVi: "Một bác ngư dân bắt được con cá thần. Ba điều ước của bác ra sao?",
      stop: img("magic-fish"), page: 124, cols: 4,
      words: [
        w("fisherman", "ngư dân", "fisherman", "The fisherman was fishing in the sea.", "Bác ngư dân đang câu cá ngoài biển."),
        w("net", "cái lưới", "net", "There was a fish in his net.", "Có một con cá trong lưới của bác."),
        w("magic fish", "con cá thần", "magic-fish", "The magic fish could talk.", "Con cá thần biết nói."),
        w("wish", "điều ước; ước", "wish", "You can have three wishes.", "Ông được ba điều ước."),
        w("cottage", "căn nhà nhỏ", "cottage", "They lived in a little cottage.", "Họ sống trong một căn nhà nhỏ."),
        w("sausage", "xúc xích", "sausage", "I wish I had a big sausage!", "Ước gì tôi có một cái xúc xích to!"),
        w("nose", "cái mũi", "nose", "The sausage was on her nose.", "Cái xúc xích dính trên mũi bà."),
        w("angry", "tức giận", "angry", "The fisherman was angry.", "Bác ngư dân tức giận."),
      ],
      reading: {
        title: "Three Wishes", titleVi: "Ba điều ước", source: "We retold this old story for the review; it is not the Student Book text.", sourceVi: "Truyện cổ này được kể lại riêng cho trang ôn tập, không phải nguyên văn trong sách.",
        paras: [
          { en: "Once there was a poor fisherman. He lived in a little cottage by the sea with his wife, Ann.", vi: "Ngày xưa có một bác ngư dân nghèo. Bác sống trong căn nhà nhỏ cạnh biển cùng vợ là bà Ann.", image: img("cottage") },
          { en: "One day he was fishing when he caught a magic fish in his net. “Let me go,” said the fish, “and you can have three wishes.”", vi: "Một hôm bác đang câu cá thì bắt được một con cá thần trong lưới. “Thả tôi ra,” con cá nói, “và ông sẽ có ba điều ước.”", image: img("magic-fish") },
          { en: "The fisherman went home and told Ann. She was cooking dinner when she said, “I’m hungry. I wish I had a big sausage!” A big sausage came on her plate.", vi: "Bác về nhà kể cho bà Ann. Bà đang nấu bữa tối thì nói: “Tôi đói quá. Ước gì tôi có một cái xúc xích to!” Một cái xúc xích to xuất hiện trên đĩa.", image: img("sausage") },
          { en: "The fisherman was angry. “That was a silly wish!” he shouted. “I wish the sausage was on your nose!” And it was!", vi: "Bác ngư dân tức giận. “Thật là điều ước ngớ ngẩn!” bác hét lên. “Ước gì cái xúc xích dính lên mũi bà!” Và nó dính thật!", image: img("nose") },
          { en: "Ann was crying. They had one more wish. “I wish the sausage was on the plate again,” said the fisherman.", vi: "Bà Ann khóc. Họ chỉ còn một điều ước. “Ước gì cái xúc xích trở lại trên đĩa,” bác ngư dân nói.", image: img("crying") },
          { en: "The sausage came off her nose. They had no more wishes, but they ate the sausage for dinner and they were happy.", vi: "Cái xúc xích rời khỏi mũi bà. Họ không còn điều ước nào, nhưng họ ăn xúc xích cho bữa tối và rất vui vẻ.", image: img("dinner") },
        ],
        guesses: [["gold", "a lot of gold", false], ["sausage", "a sausage", true], ["big-house", "a big house", false], ["nose", "a sausage on a nose", true]],
        order: ["He caught a magic fish.", "Ann wished for a sausage.", "The fisherman wished the sausage was on her nose.", "He wished the sausage was on the plate again."],
      },
      grammar: { kind: "talk", title: "Talk about wishes", titleVi: "Nói về điều ước", steps: [
        { step: "Step 1 · Wish · Ước", title: "Make a wish", titleVi: "Nói điều ước", formula: "I wish + I had + a thing",
          en: "Say I wish I had … for something you want.", vi: "Dùng I wish I had … cho thứ em muốn có.", image: img("sausage"),
          examples: [["I wish I had a big sausage!", "Ước gì tôi có một cái xúc xích to!"], ["I wish I had a puppy.", "Ước gì mình có một chú cún."]] },
        { step: "Step 2 · Tell it · Kể lại", title: "Tell the story", titleVi: "Kể lại truyện", formula: "He + was + verb-ing + when + he + past verb",
          en: "Use was … -ing and when to tell the story.", vi: "Dùng was … -ing và when để kể lại.", image: img("fisherman"),
          examples: [["He was fishing when he caught a magic fish.", "Bác đang câu cá thì bắt được cá thần."], ["She was cooking when she made a wish.", "Bà đang nấu ăn thì nói ra điều ước."]] },
      ], slides: [
        { step: 1, image: img("sausage"), top: "A wish", build: [["[who:I]", "tôi"], ["[key:wish]", "ước"], ["[who:I] [be:had]", "tôi có"], ["[plain:a big sausage]!", "một cái xúc xích to"]], vi: "Ước gì tôi có một cái xúc xích to!" },
        { step: 1, image: img("wish-puppy"), ask: { q: "[ask:What] [be:do] [who:you] [key:wish] [plain:for]?", a: "[who:I] [key:wish] [who:I] [be:had] [plain:a puppy]." }, vi: "Em ước điều gì?", aVi: "Ước gì mình có một chú cún." },
        { step: 2, image: img("magic-fish"), top: "Tell it", build: [["[who:He] [be:was] [key:fishing]", "bác đang câu cá"], ["[plain:when]", "thì"], ["[who:he] [ask:caught] [plain:a magic fish].", "bắt được cá thần"]], vi: "Bác đang câu cá thì bắt được cá thần." },
        { step: 2, image: img("cottage"), ask: { q: "[ask:What] [be:was] [who:Ann] [key:doing] [plain:when she made a wish]?", a: "[who:She] [be:was] [key:cooking] [plain:dinner]." }, vi: "Bà Ann đang làm gì khi nói điều ước?", aVi: "Bà đang nấu bữa tối." },
      ] },
      oops: { right: "Three wishes: a sausage, a sausage on the nose, the sausage on the plate again.", rightVi: "Ba điều ước: cái xúc xích, xúc xích trên mũi, xúc xích trở lại đĩa.", tip: "Think before you make a wish!", tipVi: "Hãy suy nghĩ trước khi ước!" },
    },
    /* ---------- Lesson 6 · Listening, speaking, writing (page 125) ---------- */
    {
      id: "6", title: "Wishes and endings", titleVi: "Điều ước và kết truyện", sub: "Listen for wishes, use speech marks, write an ending for a story", subVi: "Nghe điều ước, dùng dấu ngoặc kép, viết đoạn kết cho truyện",
      stop: img("speech-marks"), page: 125, cols: 4,
      words: [
        w("speech marks", "dấu ngoặc kép", "speech-marks", "Put speech marks around the words people say.", "Đặt dấu ngoặc kép quanh lời người nói."),
        w("comma", "dấu phẩy", "comma", "“I’m hungry,” said Ann.", "“Tôi đói,” bà Ann nói."),
        w("question mark", "dấu chấm hỏi", "question-mark", "“Where’s my fish?” asked Tom.", "“Cá của tôi đâu?” Tom hỏi."),
        w("exclamation mark", "dấu chấm than", "exclamation-mark", "“Help!” shouted Ann.", "“Cứu với!” bà Ann hét lên."),
        w("said", "nói (quá khứ của say)", "said", "“Good morning,” said the fish.", "“Chào buổi sáng,” con cá nói."),
        w("asked", "hỏi (quá khứ của ask)", "asked", "“Can you help me?” asked the boy.", "“Bạn giúp mình được không?” cậu bé hỏi."),
        w("shouted", "hét lên (quá khứ của shout)", "shouted", "“Stop!” shouted the fisherman.", "“Dừng lại!” bác ngư dân hét lên."),
        w("ending", "đoạn kết", "ending", "Write a happy ending.", "Viết một đoạn kết vui."),
      ],
      listening: {
        title: "What do they wish for?", titleVi: "Mọi người ước gì?", image: img("radio"), source: OURS, sourceVi: OURS_VI,
        note: "Listen to the family. Then pick each person’s wish.", noteVi: "Nghe cả nhà nói chuyện. Sau đó chọn điều ước của từng người.",
        lines: [
          ["Mom", "Let’s play a game. If you had one wish, what would you wish for? Ruby?", "Chơi một trò nhé. Nếu có một điều ước, các con sẽ ước gì? Ruby?"],
          ["Ruby", "I wish I could fly. I want to fly over the sea!", "Con ước con bay được. Con muốn bay qua biển!"],
          ["Ollie", "I wish I had a puppy. A little brown puppy.", "Con ước con có một chú cún. Một chú cún nhỏ màu nâu."],
          ["Grandma", "I wish it would snow at Christmas. I love snow.", "Bà ước Giáng sinh có tuyết rơi. Bà thích tuyết lắm."],
          ["Dad", "My old bike is broken. I wish I had a new bike!", "Xe đạp cũ của bố hỏng rồi. Bố ước có một chiếc xe đạp mới!"],
        ],
        wishes: WISHES,
      },
      writing: {
        title: "Write an ending", titleVi: "Viết đoạn kết", image: img("ending"),
        items: [
          ["“I’m hungry,” said Ann.", "“I’m hungry, said Ann.", "I’m hungry,” said Ann."],
          ["“Where’s my fish?” asked Tom.", "“Where’s my fish asked Tom?”", "Where’s my fish? asked Tom."],
          ["“Help!” shouted Ann.", "Help! “shouted Ann.”", "“Help” shouted Ann!"],
          ["“Let me go,” said the fish.", "“Let me go said the fish.”", "Let me go, “said the fish.”"],
        ],
        endings: [
          ["They ate the sausage and laughed.", "Họ ăn xúc xích và cười vang.", "dinner"],
          ["The fisherman went back to the sea and said, “Thank you, fish!”", "Bác ngư dân quay lại biển và nói: “Cảm ơn cá nhé!”", "magic-fish"],
          ["Ann said, “Next time, we must think first!”", "Bà Ann nói: “Lần sau mình phải nghĩ trước đã!”", "cottage"],
        ],
      },
      grammar: { title: "Speech marks", titleVi: "Dấu ngoặc kép", steps: [
        { step: "Step 1 · Words people say · Lời nói", title: "Put speech marks around the words", titleVi: "Đặt dấu ngoặc kép quanh lời nói", formula: "“ + words + , ” + said + who",
          arrows: [["I’m hungry", "“I’m hungry,”", "Mở và đóng ngoặc kép quanh lời nói."], ["said Ann", "“I’m hungry,” said Ann.", "Dấu phẩy nằm trong ngoặc, dấu chấm ở cuối câu."]],
          en: "Speech marks go around the words someone says.", vi: "Dấu ngoặc kép bao quanh lời ai đó nói.", image: img("speech-marks"),
          examples: [["“I’m hungry,” said Ann.", "“Tôi đói,” bà Ann nói."], ["“Let me go,” said the fish.", "“Thả tôi ra,” con cá nói."]] },
        { step: "Step 2 · Questions · Câu hỏi", title: "A question: ? and asked", titleVi: "Câu hỏi: ? và asked", formula: "“ + question + ? ” + asked + who",
          arrows: [["said", "asked", "Câu hỏi thì dùng asked."], [",", "?", "Dấu ? nằm trong ngoặc kép, không dùng dấu phẩy."]],
          en: "Put the question mark inside the speech marks.", vi: "Dấu chấm hỏi nằm trong dấu ngoặc kép.", image: img("question-mark"),
          examples: [["“Where’s my fish?” asked Tom.", "“Cá của tôi đâu?” Tom hỏi."]] },
        { step: "Step 3 · Shouting · Hét lên", title: "A shout: ! and shouted", titleVi: "Câu hét: ! và shouted", formula: "“ + words + ! ” + shouted + who",
          arrows: [["said", "shouted", "Nói to, hét lên → shouted."], [",", "!", "Dấu ! nằm trong ngoặc kép."]],
          en: "A shout ends with an exclamation mark.", vi: "Câu hét kết thúc bằng dấu chấm than.", image: img("exclamation-mark"),
          examples: [["“Help!” shouted Ann.", "“Cứu với!” bà Ann hét lên."]] },
      ], slides: [
        { step: 1, image: img("speech-marks"), top: "Speech marks", build: [["[key:“]", "mở ngoặc"], ["[plain:I’m hungry]", "lời nói"], ["[key:,”]", "phẩy, đóng ngoặc"], ["[be:said] [who:Ann].", "bà Ann nói"]], vi: "“Tôi đói,” bà Ann nói." },
        { step: 1, bad: "I’m hungry, said Ann.", line: "[key:“][plain:I’m hungry][key:,”] [be:said] [who:Ann].", vi: "Thiếu dấu ngoặc kép." },
        { step: 2, image: img("question-mark"), top: "A question", build: [["[key:“][plain:Where’s my fish][key:?”]", "Cá của tôi đâu?"], ["[be:asked] [who:Tom].", "Tom hỏi"]], vi: "“Cá của tôi đâu?” Tom hỏi." },
        { step: 2, pair: ["said", "asked"], mark: "→", vi: "Câu hỏi → asked", say: "said. asked." },
        { step: 3, image: img("exclamation-mark"), top: "A shout", line: "[key:“][plain:Help][key:!”] [be:shouted] [who:Ann].", vi: "“Cứu với!” bà Ann hét lên." },
        { step: 3, image: img("shouted"), ask: { q: "[plain:Stop] [key:?] [be:shouted] [who:the fisherman].", a: "[key:“][plain:Stop][key:!”] [be:shouted] [who:the fisherman]." }, vi: "Thêm dấu cho câu này.", aVi: "“Dừng lại!” bác ngư dân hét lên.", say: "Stop! shouted the fisherman." },
      ] },
      oops: { wrong: "“Where’s my fish” asked Tom?", right: "“Where’s my fish?” asked Tom.", tip: "The question mark goes inside the speech marks.", tipVi: "Dấu chấm hỏi nằm bên trong dấu ngoặc kép." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const add = (mode, id, lesson, prompt, answer, extra = {}) => Q.push({ id, lesson, mode, prompt, answer, ...extra });
  const mc = (id, l, prompt, options, extra) => add("mc", id, l, prompt, options[0], { options, ...extra });
  const tf = (id, l, s, truth, extra) => add("tf", id, l, `True or False: ${s}`, truth ? "True" : "False", extra);
  const blank = (id, l, prompt, answer, extra) => add("blank", id, l, prompt, answer, extra);
  const scramble = (id, l, answer, extra) => add("scramble", id, l, "Put the words in order.", answer, { words: answer.split(" "), ...extra });

  /* Lesson 1 */
  mc("l1-01", "1", "Who is this?", ["a dentist", "a builder", "a vet"], { image: img("dentist"), hint: "This person looks at your teeth." });
  mc("l1-02", "1", "Who is this?", ["a mechanic", "an author", "a secretary"], { image: img("mechanic"), hint: "This person fixes cars." });
  mc("l1-03", "1", "Who helps sick animals?", ["a vet", "a boss", "a receptionist"], { image: img("vet") });
  mc("l1-04", "1", "Who writes books?", ["an author", "a builder", "a mechanic"], { image: img("author") });
  mc("l1-05", "1", "Who writes for a newspaper?", ["a journalist", "a dentist", "a vet"], { image: img("journalist") });
  mc("l1-06", "1", "Where does Mom work?", ["in an office", "in a garage", "in a zoo"], { image: img("office") });
  mc("l1-07", "1", "Who says hello at the front desk?", ["a receptionist", "a builder", "an author"], { image: img("receptionist") });
  tf("l1-08", "1", "A builder builds houses.", true, { image: img("builder") });
  tf("l1-09", "1", "In the story, Mom’s story is on the front page.", true, { image: img("story-1") });
  tf("l1-10", "1", "In the story, it was sunny when the newspaper came.", false, { image: img("story-3"), hint: "Look at the wet newspaper." });
  mc("l1-11", "1", "In the story, who gave Dad a newspaper?", ["a builder", "a vet", "the boss"], { image: img("story-4") });
  mc("l1-12", "1", "What does Ollie say at the end of the story?", ["Good news at last!", "Bad news!", "Don’t worry."], { image: img("story-6") });
  blank("l1-13", "1", "Grandma is an ______. She writes books.", "author", { image: img("author") });
  mc("l1-14", "1", "Choose the right one.", ["He’s an author.", "He’s a author.", "He an author."]);
  scramble("l1-15", "1", "Good news! Your story is on the front page.", { image: img("good-news") });

  /* Lesson 2 */
  mc("l2-01", "2", "Mom ___ writing a story.", ["was", "were", "are"], { image: img("was-writing") });
  mc("l2-02", "2", "Ruby and Ollie ___ playing in the garden.", ["were", "was", "is"], { image: img("were-playing") });
  mc("l2-03", "2", "Dad was ___ a car when the phone rang.", ["fixing", "fix", "fixed"], { image: img("was-fixing") });
  mc("l2-04", "2", "Mom was writing when the phone ___.", ["rang", "ringing", "ring"], { image: img("phone-rang") });
  mc("l2-05", "2", "It was raining when the newspaper ___.", ["came", "coming", "come"], { image: img("started-rain") });
  mc("l2-06", "2", "What ___ you doing when the boss called?", ["were", "was", "did"], { image: img("boss-called") });
  mc("l2-07", "2", "What was Dad doing when the phone rang?", ["He was fixing a car.", "He fixes a car.", "He fix a car."], { image: img("was-fixing") });
  tf("l2-08", "2", "“I were reading” is right.", false, { hint: "I → was" });
  tf("l2-09", "2", "The past of ring is rang.", true);
  blank("l2-10", "2", "They were ______ (play) when it started to rain.", "playing", { image: img("were-playing") });
  blank("l2-11", "2", "The boss ______ (call) when Mom was writing.", "called", { image: img("boss-called") });
  blank("l2-12", "2", "I ______ (be) eating dinner when you called.", "was");
  scramble("l2-13", "2", "Mom was writing when the phone rang.", { image: img("phone-rang") });
  scramble("l2-14", "2", "What were you doing yesterday?");

  /* Lesson 3 */
  mc("l3-01", "3", "Look! The bus is over ___.", ["there", "their", "they’re"], { image: img("over-there") });
  mc("l3-02", "3", "The children are tired, but ___ happy.", ["they’re", "their", "there"], { image: img("theyre-happy") });
  mc("l3-03", "3", "These are ___ bags.", ["their", "there", "they’re"], { image: img("their-bags") });
  mc("l3-04", "3", "___ dog is brown.", ["Their", "There", "They’re"], { image: img("their-dog") });
  mc("l3-05", "3", "___ almost there!", ["They’re", "Their", "There"], { image: img("almost-there") });
  mc("l3-06", "3", "What is they’re short for?", ["they are", "there is", "they were"]);
  tf("l3-07", "3", "there, their and they’re sound the same.", true);
  tf("l3-08", "3", "their tells us where something is.", false, { hint: "their = it belongs to them." });
  tf("l3-09", "3", "“They’re walking up the hill.” is right.", true, { image: img("almost-there") });
  blank("l3-10", "3", "They are happy. = ______ happy.", "They’re", { accept: ["They’re", "They're", "they're", "they’re"] });
  mc("l3-11", "3", "Which sentence is right?", ["Their bus is over there.", "There bus is over their.", "They’re bus is over there."]);
  scramble("l3-12", "3", "They’re carrying their bags.", { image: img("their-bags") });
  mc("l3-13", "3", "What is the name of the song in this lesson?", ["They’re almost there!", "Good news, bad news", "Three Wishes"]);

  /* Lesson 4 */
  mc("l4-01", "4", "Which word goes with this picture?", ["sea", "see"], { image: img("sea") });
  mc("l4-02", "4", "Which word goes with this picture?", ["hear", "here"], { image: img("hear") });
  mc("l4-03", "4", "I can ___ a boat on the sea.", ["see", "sea"], { image: img("see") });
  mc("l4-04", "4", "___ is my hat?", ["Where", "Wear"], { image: img("where") });
  mc("l4-05", "4", "I ___ a hat in the sun.", ["wear", "where"], { image: img("wear") });
  mc("l4-06", "4", "Please ___ your name.", ["write", "right"], { image: img("write") });
  mc("l4-07", "4", "That’s ___! Well done!", ["right", "write"], { image: img("right") });
  mc("l4-08", "4", "Come ___, please.", ["here", "hear"], { image: img("here") });
  tf("l4-09", "4", "see and sea sound the same.", true);
  tf("l4-10", "4", "see and sea mean the same.", false, { hint: "see: nhìn · sea: biển" });
  blank("l4-11", "4", "I can h _ _ r the birds.", "hear", { image: img("hear"), hint: "Use your ears." });
  mc("l4-12", "4", "Which word sounds the same as right?", ["write", "white", "light"]);
  mc("l4-13", "4", "Which word sounds the same as here?", ["hear", "her", "hair"]);

  /* Lesson 5 */
  mc("l5-01", "5", "Where did the fisherman live?", ["in a little cottage by the sea", "in a big castle", "in a city office"], { image: img("cottage") });
  mc("l5-02", "5", "What did he catch in his net?", ["a magic fish", "a sausage", "a boat"], { image: img("magic-fish") });
  mc("l5-03", "5", "How many wishes could they have?", ["three", "one", "five"], { image: img("wish") });
  mc("l5-04", "5", "What was Ann doing when she made a wish?", ["She was cooking dinner.", "She was fishing.", "She was sleeping."], { image: img("sausage") });
  mc("l5-05", "5", "What did Ann wish for?", ["a big sausage", "a new cottage", "a lot of gold"], { image: img("sausage") });
  mc("l5-06", "5", "Why was the fisherman angry?", ["It was a silly wish.", "The fish was big.", "Dinner was late."], { image: img("angry") });
  mc("l5-07", "5", "Where was the sausage after the second wish?", ["on Ann’s nose", "in the sea", "in the net"], { image: img("nose") });
  tf("l5-08", "5", "The magic fish could talk.", true, { image: img("magic-fish") });
  tf("l5-09", "5", "They had a lot of gold at the end.", false, { image: img("dinner") });
  tf("l5-10", "5", "They ate the sausage for dinner.", true, { image: img("dinner") });
  blank("l5-11", "5", "The fisherman was fishing ______ he caught a magic fish.", "when", { image: img("fisherman") });
  scramble("l5-12", "5", "I wish I had a big sausage!", { image: img("sausage") });
  mc("l5-13", "5", "What is the last wish?", ["The sausage is on the plate again.", "A big house.", "A new boat."], { image: img("crying") });

  /* Lesson 6 */
  mc("l6-01", "6", "What does Ruby wish for?", ["to fly", "a puppy", "a new bike"], { image: img("wish-fly") });
  mc("l6-02", "6", "What does Ollie wish for?", ["a puppy", "snow", "to fly"], { image: img("wish-puppy") });
  mc("l6-03", "6", "What does Grandma wish for?", ["snow at Christmas", "a new bike", "a puppy"], { image: img("wish-snow") });
  mc("l6-04", "6", "Why does Dad want a new bike?", ["His old bike is broken.", "He wants to fly.", "He likes snow."], { image: img("wish-bike") });
  mc("l6-05", "6", "Which one is right?", ["“I’m hungry,” said Ann.", "“I’m hungry, said Ann.", "I’m hungry,” said Ann."], { image: img("speech-marks") });
  mc("l6-06", "6", "Which one is right?", ["“Where’s my fish?” asked Tom.", "“Where’s my fish” asked Tom?", "Where’s my fish? asked Tom."], { image: img("question-mark") });
  mc("l6-07", "6", "“Help!” ___ Ann. She was very scared.", ["shouted", "asked", "wished"], { image: img("exclamation-mark") });
  mc("l6-08", "6", "“Can you help me?” ___ the boy.", ["asked", "shouted", "wished"], { image: img("asked"), hint: "It’s a question." });
  tf("l6-09", "6", "The comma goes inside the speech marks: “I’m hungry,” said Ann.", true);
  tf("l6-10", "6", "We use asked after a question.", true);
  mc("l6-11", "6", "What is this mark: ?", ["a question mark", "a comma", "an exclamation mark"], { image: img("question-mark") });
  blank("l6-12", "6", "“Good morning,” ______ the fish. (say)", "said", { image: img("said") });
  mc("l6-13", "6", "Which is a good ending for “Three Wishes”?", ["They ate the sausage and laughed.", "Once there was a poor fisherman.", "He caught a fish in his net."], { image: img("ending") });

  /* mixed */
  mc("mx-01", "mix", "Who fixes cars?", ["a mechanic", "a dentist", "a secretary"]);
  mc("mx-02", "mix", "She was cooking when the phone ___.", ["rang", "ringing", "was ring"]);
  mc("mx-03", "mix", "___ dog is running over ___.", ["Their · there", "There · their", "They’re · their"]);
  mc("mx-04", "mix", "I ___ a hat when I go to the beach.", ["wear", "where"]);
  tf("mx-05", "mix", "The fisherman’s wife wished for a sausage.", true);
  mc("mx-06", "mix", "What were you doing when it started to rain?", ["I was reading.", "I am read.", "I reading."]);
  mc("mx-07", "mix", "Which word sounds the same as sea?", ["see", "say", "she"]);
  mc("mx-08", "mix", "“What’s your job?” ___ Ruby.", ["asked", "shouted", "wished"]);

  const collectIds = [["1", 0], ["1", 2], ["1", 3], ["1", 4], ["1", 6], ["1", 8], ["1", 9], ["2", 3], ["3", 3], ["4", 1], ["5", 2], ["5", 5]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff4-unit15-morning-gazette", title: "Morning Gazette", titleWords: ["Morning", "Gazette"], course: "Family and Friends 4 · Unit 15", home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "the Morning Gazette, a children’s newspaper: the child joins Mom’s newsroom as a young reporter and makes one newspaper page per lesson, from the jobs page to the story page",
      navigation: "a newspaper contents column pinned at the left edge (a scrolling row of page tabs on phones): Page 1 to Page 6, each with a tiny headline thumbnail, then the big review, the puzzle corner and the fun page",
      signature: "press-card word cards that get a yellow highlighter swipe once heard; grammar set as a two-column news report with a long-action bar and a short-action flash; a good news or bad news headline over each story picture; in the big review every right answer prints one more column on the front page until the paper is ready",
      fonts: ["Bevan", "Manrope"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["newsprint columns and rules", "printer’s ink", "highlighter pen", "press card", "headline banners"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A busy, friendly children’s newsroom at sunrise: Ruby and Ollie with notebooks, Mom at a desk and a big printing press with fresh newspapers",
      line: "Join the newsroom and make today’s newspaper: good news and bad news!", lineVi: "Vào tòa soạn và làm tờ báo hôm nay: tin vui và tin buồn!", start: "Open the newspaper", focus: "50% 45%" },
    guide: { name: "Ruby", image: img("guide"), alt: "Ruby with a notebook and a pencil behind her ear",
      hello: "Hi, I’m Ruby! My mom is a journalist. Can you help me print the front page?", helloVi: "Chào bạn, mình là Ruby! Mẹ mình là nhà báo. Bạn giúp mình in trang nhất nhé?" },
    lessons,
    final: {
      intro: "The front page is still empty. Answer a question to print one more column, until the newspaper is ready.",
      introVi: "Trang nhất vẫn còn trống. Trả lời đúng để in thêm một cột, cho đến khi tờ báo hoàn thành.",
      summary: [
        { lesson: "Good news, bad news", lessonVi: "Tin vui, tin buồn", cue: "What’s her job?", cueVi: "Cô ấy làm nghề gì?", reply: "She’s a journalist.", replyVi: "Cô ấy là nhà báo.", key: "Good news! · Bad news! · Don’t worry.", keyVi: "Báo tin vui, tin buồn" },
        { lesson: "What were you doing?", lessonVi: "Lúc đó bạn đang làm gì?", cue: "What was Mom doing when the phone rang?", cueVi: "Mẹ đang làm gì khi điện thoại reo?", reply: "She was writing a story.", replyVi: "Mẹ đang viết bài.", key: "was / were + verb-ing + when + past verb", keyVi: "was / were + V-ing + when + quá khứ đơn" },
        { lesson: "They’re almost there!", lessonVi: "Các bạn sắp tới nơi rồi!", cue: "Where is their bus?", cueVi: "Xe buýt của các bạn ấy đâu?", reply: "It’s over there. They’re almost there!", replyVi: "Ở đằng kia. Các bạn sắp tới rồi!", key: "there · they’re · their", keyVi: "nơi chốn · họ là · của họ" },
        { lesson: "Sound twins", lessonVi: "Từ đồng âm", cue: "Which word sounds like sea?", cueVi: "Từ nào đọc giống sea?", reply: "See!", replyVi: "See!", key: "see/sea · hear/here · wear/where · write/right", keyVi: "Đọc giống, viết khác" },
        { lesson: "Three Wishes", lessonVi: "Ba điều ước", cue: "What did Ann wish for?", cueVi: "Bà Ann ước gì?", reply: "She wished for a big sausage.", replyVi: "Bà ước có cái xúc xích to.", key: "I wish I had …", keyVi: "Ước gì tôi có …" },
        { lesson: "Wishes and endings", lessonVi: "Điều ước và kết truyện", cue: "What do you wish for?", cueVi: "Em ước gì?", reply: "I wish I had a puppy.", replyVi: "Ước gì mình có một chú cún.", key: "“…,” said · “…?” asked · “…!” shouted", keyVi: "Dấu ngoặc kép trong lời nói" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("front-page"),
    },
    collect: {
      lock: "press",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} columns printed", boardVi: "Đã in {n}/{total} cột",
      got: "Printed: {word}!", gotVi: "Đã in: {vi}!",
      all: "The front page is ready. Read all about it!", allVi: "Trang nhất xong rồi. Mời cả nhà đọc báo!",
      some: "Keep going: there are still empty columns.", someVi: "Tiếp nào: vẫn còn cột trống.",
      again: "Start a new newspaper", againVi: "Làm tờ báo mới",
      how: "Answer the question. A right answer prints a new column on the front page.",
      finish: "Hot off the press!", cheerAll: "Star reporter!", cheerSome: "Good reporting!",
    },
    questions: Q,
  };
})();
