/* Cat Comics, Family and Friends 2 Unit 12 “You’re sleeping!” (Student Book pages 96-101).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/comic.js.
   Words, grammar, names and lesson order follow the teacher's six Unit 12 reminder sheets and the library's
   Lesson Guide. The story, chant, email, listening and writing are written for this review (the book's own texts and
   recordings are not copied); the book's song is only named. The cast is a family of cats.
   The pictures in assets/img/ are blank placeholders until the real ones are made: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* ---------- lesson 2: who is doing what ---------- */
  const WHO = [
    { low: "he", Who: "He", name: "Billy", key: "billy", be: "’s", askBe: "is", vi: "Billy", pic: "billy-dance" },
    { low: "she", Who: "She", name: "Rosy", key: "rosy", be: "’s", askBe: "is", vi: "Rosy", pic: "rosy-dance" },
    { low: "they", Who: "They", name: "Mom and Dad", key: "momdad", be: "’re", askBe: "are", vi: "Bố mẹ", pic: "momdad-dance" },
  ];
  const DO = [
    { base: "dance", ing: "dancing", vi: "đang nhảy", key: "dance" },
    { base: "eat the cake", ing: "eating the cake", vi: "đang ăn bánh", key: "eat" },
    { base: "watch TV", ing: "watching TV", vi: "đang xem TV", key: "tv" },
    { base: "sleep", ing: "sleeping", vi: "đang ngủ", key: "sleep" },
  ];
  const rows = [];
  WHO.forEach((p, i) => DO.forEach((d, j) => rows.push({
    pick: [i, j], image: img(`${p.key}-${d.key}`),
    q: `[ask:What] [be:${p.askBe}] [who:${p.low}] [key:doing]?`,
    a: `[who:${p.Who}|be:${p.be}] [key:${d.ing}].`,
    qVi: `${p.vi} đang làm gì?`, aVi: `${p.vi} ${d.vi}.`,
  })));

  let n = 0;
  const Q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${String(++n).padStart(3, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => Q(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => Q(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, more) => Q(l, "blank", prompt, answer, { accept: [answer], ...more });
  const order = (l, answer, more) => Q(l, "scramble", "Put the words in order.", answer, { words: answer.split(" "), ...more });
  const pic = (name, more = {}) => ({ image: img(name), ...more });

  const story = {
    title: "Billy, you’re sleeping!", titleVi: "Billy, em đang ngủ kìa!", right: ["Tim", "Billy"],
    source: "Written for this review. The book’s story is on Student Book page 96.",
    sourceVi: "Truyện viết riêng cho trang ôn tập. Truyện trong sách ở trang 96.",
    panels: [
      { image: img("story-1"), alt: "Guests arrive at a garden wedding while Rosy holds a camera", lines: [
        ["Mom", "Look! The guests are coming.", "Nhìn kìa! Khách đang đến."], ["Rosy", "I’m taking photos!", "Con đang chụp ảnh!"]] },
      { image: img("story-2"), alt: "Aunt May the bride walks under a flower arch", lines: [
        ["Rosy", "Look at Aunt May! She’s wearing a white dress.", "Nhìn cô May kìa! Cô đang mặc váy trắng."], ["Tim", "She’s the bride!", "Cô ấy là cô dâu!"]] },
      { image: img("story-3"), alt: "The band plays and Rosy and Tim dance", lines: [
        ["Tim", "The band is playing. Let’s dance!", "Ban nhạc đang chơi. Mình nhảy đi!"], ["Rosy", "Look! I’m dancing!", "Nhìn này! Chị đang nhảy!"]] },
      { image: img("story-4"), alt: "Rosy and Tim look for Billy next to the big wedding cake", lines: [
        ["Rosy", "Where’s Billy? Is he eating the cake?", "Billy đâu rồi? Em ấy đang ăn bánh à?"], ["Tim", "No, he isn’t. The cake is here.", "Không. Bánh vẫn còn đây."]] },
      { image: img("story-5"), alt: "Billy is asleep under the table with a flower on his nose", lines: [
        ["Tim", "Look under the table!", "Nhìn dưới gầm bàn kìa!"], ["Rosy", "Billy! You’re sleeping!", "Billy! Em đang ngủ kìa!"]] },
      { image: img("story-6"), alt: "Aunt May cuts the cake and Billy jumps up", lines: [
        ["Aunt May", "It’s time for the cake!", "Đến giờ cắt bánh rồi!"], ["Billy", "Cake? I’m not sleeping now!", "Bánh á? Em hết ngủ rồi!"]] },
    ],
  };

  const lessons = [
    /* ---------------- 1: party words and a story (p. 96) ---------------- */
    {
      id: "1", title: "A wedding day", titleVi: "Một ngày cưới", sub: "Party words and a story", subVi: "Từ về đám cưới và truyện", page: "96", cols: 3, stop: img("wedding"),
      words: [
        w("wedding", "đám cưới", "wedding", "It’s Aunt May’s wedding.", "Đó là đám cưới của cô May."),
        w("guests", "khách mời", "guests", "There are four guests.", "Có bốn vị khách."),
        w("cake", "cái bánh", "cake", "The cake is on the table.", "Bánh ở trên bàn."),
        w("bride", "cô dâu", "bride", "The bride is wearing a white dress.", "Cô dâu đang mặc váy trắng."),
        w("band", "ban nhạc", "band", "The band is playing music.", "Ban nhạc đang chơi nhạc."),
        w("invitation", "thiệp mời", "invitation", "This is an invitation.", "Đây là một tấm thiệp mời."),
      ],
      story,
      grammar: { kind: "talk", title: "Look at the party", titleVi: "Nhìn bữa tiệc", steps: [
        { step: "Step 1 · Count · Đếm", title: "There are four guests", titleVi: "Có bốn vị khách", formula: "There are + number + things",
          arrows: [["guest", "guests", "Từ hai người trở lên → thêm s."], ["guests", "four guests", "Đếm rồi đặt số phía trước."], ["four guests", "There are four guests.", "Bắt đầu câu bằng There are."]],
          en: "Count, then say There are.", vi: "Đếm xong rồi nói There are.", image: img("guests"),
          examples: [["There are four guests.", "Có bốn vị khách."], ["There are two cakes.", "Có hai cái bánh."]] },
        { step: "Step 2 · Now · Đang làm", title: "The bride is wearing a white dress", titleVi: "Cô dâu đang mặc váy trắng", formula: "one person + is + verb-ing",
          arrows: [["wear", "wearing", "Đang làm → thêm ing."], ["The bride wearing", "The bride is wearing", "Một người → thêm is."]],
          en: "Use is and -ing for something happening now.", vi: "Việc đang diễn ra: is + động từ-ing.", image: img("bride"),
          examples: [["The bride is wearing a white dress.", "Cô dâu đang mặc váy trắng."], ["The band is playing music.", "Ban nhạc đang chơi nhạc."]] },
        { step: "Step 3 · Look · Nhìn này", title: "Look! The guests are coming", titleVi: "Nhìn kìa! Khách đang đến", formula: "Look! + who + are + verb-ing",
          arrows: [["The guests are coming.", "Look! The guests are coming.", "Nói Look! để bạn nhìn theo."]],
          en: "Say Look! to show something.", vi: "Nói Look! để chỉ cho bạn xem.", image: img("story-1"),
          examples: [["Look! The guests are coming.", "Nhìn kìa! Khách đang đến."], ["Look! I’m dancing.", "Nhìn này! Mình đang nhảy."]] },
      ], slides: [
        { step: 1, image: img("guests"), top: "Count", build: [["[be:There are]", "có"], ["[key:four]", "bốn"], ["[plain:guests].", "vị khách"]], vi: "Có bốn vị khách." },
        { step: 1, image: img("guests"), pair: ["guest", "guests"], mark: "→", vi: "Nhiều người thì thêm s.", say: "guest. guests." },
        { step: 1, image: img("cake"), ask: { q: "[ask:How many] [plain:cakes] [be:are] [plain:there]?", a: "[be:There is] [key:one] [plain:cake]." }, vi: "Có mấy cái bánh?", aVi: "Có một cái bánh." },
        { step: 2, image: img("bride"), top: "Now", build: [["[who:The bride]", "cô dâu"], ["[be:is]", "đang"], ["[key:wearing]", "mặc"], ["[plain:a white dress].", "một chiếc váy trắng"]], vi: "Cô dâu đang mặc váy trắng." },
        { step: 2, image: img("band"), line: "[who:The band] [be:is] [key:playing] [plain:music].", vi: "Ban nhạc đang chơi nhạc." },
        { step: 2, image: img("band"), bad: "The band playing music.", line: "[who:The band] [be:is] [key:playing] [plain:music].", vi: "Đừng quên is." },
        { step: 3, image: img("story-1"), top: "Look!", build: [["[plain:Look!]", "nhìn kìa"], ["[who:The guests]", "khách"], ["[be:are]", "đang"], ["[key:coming].", "đến"]], vi: "Nhìn kìa! Khách đang đến." },
        { step: 3, image: img("story-3"), ask: { q: "[ask:What] [be:is] [who:the band] [key:doing]?", a: "[who:It|be:’s] [key:playing] [plain:music]." }, vi: "Ban nhạc đang làm gì?", aVi: "Ban nhạc đang chơi nhạc." },
      ] },
      oops: { wrong: "There is four guests.", right: "There are four guests.", tip: "More than one: There are.", tipVi: "Từ hai trở lên: There are." },
    },

    /* ---------------- 2: what are you doing? (p. 97) ---------------- */
    {
      id: "2", title: "What are you doing?", titleVi: "Bạn đang làm gì?", sub: "Ask and answer about now", subVi: "Hỏi và đáp việc đang làm", page: "97", cols: 3, stop: img("rosy-dance"),
      words: [
        w("dancing", "đang nhảy", "rosy-dance", "I’m dancing.", "Mình đang nhảy."),
        w("eating", "đang ăn", "billy-eat", "He’s eating the cake.", "Bạn ấy đang ăn bánh."),
        w("talking", "đang nói chuyện", "talk", "They’re talking.", "Họ đang nói chuyện."),
        w("sleeping", "đang ngủ", "billy-sleep", "You’re sleeping!", "Bạn đang ngủ kìa!"),
        w("watching", "đang xem", "watch", "We’re watching the wedding.", "Chúng mình đang xem đám cưới."),
        w("playing", "đang chơi (nhạc)", "band", "The band is playing.", "Ban nhạc đang chơi."),
      ],
      grammar: { steps: [
        { step: "Step 1 · I, you · Mình, bạn", title: "What are you doing?", titleVi: "Bạn đang làm gì?", formula: "What are you doing?\nI’m + verb-ing.",
          arrows: [["dance", "dancing", "Đang làm → thêm ing."], ["I am", "I’m", "I am viết ngắn thành I’m."], ["What are you doing?", "I’m dancing.", "Người ta hỏi you, mình trả lời I’m."]],
          en: "Ask with are you. Answer with I’m.", vi: "Hỏi bằng are you, trả lời bằng I’m.", image: img("rosy-dance"),
          examples: [["What are you doing? I’m dancing.", "Bạn đang làm gì? Mình đang nhảy."], ["What are you doing? I’m watching TV.", "Bạn đang làm gì? Mình đang xem TV."]] },
        { step: "Step 2 · He, she · Bạn ấy", title: "What’s he doing?", titleVi: "Bạn ấy đang làm gì?", formula: "What’s he / she doing?\nHe’s / She’s + verb-ing.",
          arrows: [["What is", "What’s", "What is viết ngắn thành What’s."], ["you", "he / she", "Hỏi về người khác thì đổi you."], ["He is eating.", "He’s eating.", "He is viết ngắn thành He’s."]],
          en: "For one other person, use is.", vi: "Hỏi về một người khác thì dùng is.", image: img("billy-eat"),
          examples: [["What’s he doing? He’s eating the cake.", "Bạn ấy (trai) đang làm gì? Đang ăn bánh."], ["What’s she doing? She’s sleeping.", "Bạn ấy (gái) đang làm gì? Đang ngủ."]] },
        { step: "Step 3 · They · Họ", title: "What are they doing?", titleVi: "Họ đang làm gì?", formula: "What are they doing?\nThey’re + verb-ing.",
          arrows: [["he / she", "they", "Từ hai người → they."], ["is", "are", "they đi với are."], ["They are", "They’re", "Viết ngắn thành They’re."]],
          en: "For two or more people, use are.", vi: "Hai người trở lên thì dùng are.", image: img("talk"),
          examples: [["What are they doing? They’re talking.", "Họ đang làm gì? Họ đang nói chuyện."], ["What are they doing? They’re dancing.", "Họ đang làm gì? Họ đang nhảy."]] },
        { step: "Step 4 · We · Chúng mình", title: "We’re watching the wedding", titleVi: "Chúng mình đang xem đám cưới", formula: "We’re + verb-ing.",
          arrows: [["I’m", "We’re", "Mình và bạn → We."], ["watch", "watching", "Đang làm → thêm ing."]],
          en: "Say We’re for you and me.", vi: "Mình và bạn thì nói We’re.", image: img("watch"),
          examples: [["We’re watching the wedding.", "Chúng mình đang xem đám cưới."], ["We’re eating.", "Chúng mình đang ăn."]] },
      ], slides: [
        { step: 1, image: img("rosy-dance"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:are]", "đang"], ["[who:you]", "bạn"], ["[key:doing]?", "làm"]], vi: "Bạn đang làm gì?" },
        { step: 1, image: img("rosy-dance"), pair: ["I am", "I’m"], vi: "I’m là cách viết ngắn của I am.", say: "I am. I’m." },
        { step: 1, image: img("rosy-dance"), build: [["[who:I|be:’m]", "mình đang"], ["[key:dancing].", "nhảy"]], vi: "Mình đang nhảy." },
        { step: 1, image: img("rosy-tv"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing]?", a: "[who:I|be:’m] [key:watching TV]." }, vi: "Bạn đang làm gì?", aVi: "Mình đang xem TV." },
        { step: 2, image: img("billy-eat"), top: "He", build: [["[ask:What|be:’s]", "cái gì đang"], ["[who:he]", "bạn ấy"], ["[key:doing]?", "làm"]], vi: "Bạn ấy đang làm gì?" },
        { step: 2, image: img("billy-eat"), build: [["[who:He|be:’s]", "bạn ấy đang"], ["[key:eating]", "ăn"], ["[plain:the cake].", "bánh"]], vi: "Bạn ấy đang ăn bánh." },
        { step: 2, image: img("billy-sleep"), bad: "He sleeping.", line: "[who:He|be:’s] [key:sleeping].", vi: "Đừng quên ’s." },
        { step: 2, image: img("rosy-sleep"), ask: { q: "[ask:What|be:’s] [who:she] [key:doing]?", a: "[who:She|be:’s] [key:sleeping]." }, vi: "Bạn ấy (gái) đang làm gì?", aVi: "Bạn ấy đang ngủ." },
        { step: 3, image: img("talk"), top: "They", build: [["[ask:What]", "cái gì"], ["[be:are]", "đang"], ["[who:they]", "họ"], ["[key:doing]?", "làm"]], vi: "Họ đang làm gì?" },
        { step: 3, image: img("talk"), line: "[who:They|be:’re] [key:talking].", vi: "Họ đang nói chuyện." },
        { step: 3, image: img("momdad-dance"), ask: { q: "[ask:What] [be:are] [who:they] [key:doing]?", a: "[who:They|be:’re] [key:dancing]." }, vi: "Họ đang làm gì?", aVi: "Họ đang nhảy." },
        { step: 4, image: img("watch"), top: "We", build: [["[who:We|be:’re]", "chúng mình đang"], ["[key:watching]", "xem"], ["[plain:the wedding].", "đám cưới"]], vi: "Chúng mình đang xem đám cưới." },
        { step: 4, image: img("momdad-eat"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing]?", a: "[who:We|be:’re] [key:eating the cake]." }, vi: "Các bạn đang làm gì?", aVi: "Chúng mình đang ăn bánh." },
      ] },
      builder: {
        how: "Pick who and what. Look at the picture, then tap a coloured line to hear it.", howVi: "Chọn người và việc. Nhìn tranh rồi chạm vào câu màu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: WHO.map((p) => ({ label: p.name, image: img(p.pic) })) },
          { label: "What?", labelVi: "Việc gì?", options: DO.map((d) => ({ label: d.base })) },
        ],
        rows,
        legend: [["ask", "question"], ["be", "is / are"], ["who", "who"], ["key", "the action + ing"]],
      },
      oops: { wrong: "He eating the cake.", right: "He’s eating the cake.", tip: "Do not lose ’s before -ing.", tipVi: "Trước động từ-ing phải có am, is, are." },
    },

    /* ---------------- 3: getting ready: song and words (p. 98) ---------------- */
    {
      id: "3", title: "Getting ready", titleVi: "Chuẩn bị đám cưới", sub: "A song and action words", subVi: "Bài hát và từ chỉ việc làm", page: "98", cols: 3, stop: img("make-cake"),
      words: [
        w("make a cake", "làm bánh", "make-cake", "Mom is making a cake.", "Mẹ đang làm bánh."),
        w("wash the car", "rửa xe", "wash-car", "Dad is washing the car.", "Bố đang rửa xe."),
        w("brush my hair", "chải tóc", "brush-hair", "Tim is brushing his hair.", "Tim đang chải tóc."),
        w("take photos", "chụp ảnh", "take-photos", "Rosy is taking photos.", "Rosy đang chụp ảnh."),
        w("choose a dress", "chọn váy", "choose-dress", "Grace is choosing a dress.", "Grace đang chọn váy."),
      ],
      song: { title: "We’re getting ready for the wedding!", titleVi: "Cả nhà chuẩn bị đi đám cưới!", page: "98", note: "Play the song from the book. Tap a word when the class hears it.", noteVi: "Mở bài hát trong sách. Chạm vào từ khi cả lớp nghe thấy.",
        listenFor: ["wedding", "cake", "car", "hair", "photos", "dress"] },
      chant: { title: "We’re getting ready", titleVi: "Cả nhà đang chuẩn bị", image: img("getting-ready"),
        source: "A chant written for this review. The book’s song is on page 98.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài hát trong sách ở trang 98.", lines: [
          ["Mom is making, making a cake.", "Mẹ đang làm, làm bánh.", "make-cake"],
          ["Dad is washing, washing the car.", "Bố đang rửa, rửa xe.", "wash-car"],
          ["Tim is brushing, brushing his hair.", "Tim đang chải, chải tóc.", "brush-hair"],
          ["Rosy is taking, taking a photo.", "Rosy đang chụp, chụp ảnh.", "take-photos"],
          ["Grace is choosing, choosing a dress.", "Grace đang chọn, chọn váy.", "choose-dress"],
          ["We’re getting ready. Here we are!", "Cả nhà chuẩn bị xong. Đến rồi đây!", "getting-ready"],
        ] },
      grammar: { title: "Add -ing", titleVi: "Thêm -ing", steps: [
        { step: "Step 1 · Add ing · Thêm ing", title: "wash → washing", titleVi: "wash thành washing", formula: "verb + ing",
          arrows: [["wash", "washing", "Giữ nguyên chữ, thêm ing."], ["brush", "brushing", "Cũng chỉ thêm ing."]],
          en: "Most verbs just add ing.", vi: "Phần lớn động từ chỉ cần thêm ing.", images: [img("wash-car"), img("brush-hair")],
          examples: [["Dad is washing the car.", "Bố đang rửa xe."], ["I’m brushing my hair.", "Mình đang chải tóc."]] },
        { step: "Step 2 · Drop e · Bỏ e", title: "make → making", titleVi: "make thành making", formula: "verb ending in e → no e + ing",
          arrows: [["make", "making", "Bỏ e rồi thêm ing."], ["take", "taking", "Bỏ e rồi thêm ing."], ["choose", "choosing", "Bỏ e cuối, giữ oo."]],
          en: "Drop the last e, then add ing.", vi: "Bỏ chữ e cuối rồi thêm ing.", images: [img("make-cake"), img("take-photos"), img("choose-dress")],
          examples: [["Mom is making a cake.", "Mẹ đang làm bánh."], ["She’s taking photos.", "Bạn ấy đang chụp ảnh."]] },
        { step: "Step 3 · my, his, her · Của ai", title: "He’s brushing his hair", titleVi: "Bạn ấy đang chải tóc", formula: "my → his / her",
          arrows: [["brush my hair", "He’s brushing his hair.", "Nói về bạn trai: my đổi thành his."], ["brush my hair", "She’s brushing her hair.", "Nói về bạn gái: my đổi thành her."]],
          en: "Change my to his or her.", vi: "Nói về người khác thì đổi my thành his hoặc her.", image: img("brush-hair"),
          examples: [["Tim is brushing his hair.", "Tim đang chải tóc (của bạn ấy)."], ["Grace is brushing her hair.", "Grace đang chải tóc (của bạn ấy)."]] },
      ], slides: [
        { step: 1, image: img("wash-car"), top: "Add ing", pair: ["wash", "washing"], mark: "→", vi: "wash thêm ing.", say: "wash. washing." },
        { step: 1, image: img("wash-car"), build: [["[who:Dad]", "bố"], ["[be:is]", "đang"], ["[key:washing]", "rửa"], ["[plain:the car].", "xe"]], vi: "Bố đang rửa xe." },
        { step: 1, image: img("brush-hair"), ask: { q: "[ask:What|be:’s] [who:he] [key:doing]?", a: "[who:He|be:’s] [key:brushing] [plain:his hair]." }, vi: "Bạn ấy đang làm gì?", aVi: "Bạn ấy đang chải tóc." },
        { step: 2, image: img("make-cake"), top: "Drop e", pair: ["make", "making"], mark: "→", vi: "Bỏ e, thêm ing.", say: "make. making." },
        { step: 2, image: img("take-photos"), pair: ["take", "taking"], mark: "→", vi: "Bỏ e, thêm ing.", say: "take. taking." },
        { step: 2, image: img("make-cake"), bad: "Mom is makeing a cake.", line: "[who:Mom] [be:is] [key:making] [plain:a cake].", vi: "Nhớ bỏ e." },
        { step: 2, image: img("choose-dress"), ask: { q: "[ask:What|be:’s] [who:she] [key:doing]?", a: "[who:She|be:’s] [key:choosing] [plain:a dress]." }, vi: "Bạn ấy (gái) đang làm gì?", aVi: "Bạn ấy đang chọn váy." },
        { step: 3, image: img("brush-hair"), top: "his", build: [["[who:He|be:’s]", "bạn ấy đang"], ["[key:brushing]", "chải"], ["[plain:his hair].", "tóc của bạn ấy"]], vi: "Bạn ấy đang chải tóc." },
        { step: 3, image: img("take-photos"), ask: { q: "[ask:What|be:’s] [who:Rosy] [key:doing]?", a: "[who:She|be:’s] [key:taking] [plain:photos]." }, vi: "Rosy đang làm gì?", aVi: "Bạn ấy đang chụp ảnh." },
      ] },
      oops: { wrong: "She is makeing a cake.", right: "She is making a cake.", tip: "make: drop the e, then ing.", tipVi: "make: bỏ e rồi mới thêm ing." },
    },

    /* ---------------- 4: phonics u_e (p. 99) ---------------- */
    {
      id: "4", title: "Magic e: u_e", titleVi: "Chữ e phép thuật", sub: "The long u sound", subVi: "Âm u dài", page: "99", cols: 4, stop: img("flute"),
      words: [
        w("June", "tháng Sáu", "june", "The wedding is in June.", "Đám cưới vào tháng Sáu."),
        w("flute", "cây sáo", "flute", "It’s a flute.", "Đó là cây sáo."),
        w("tube", "cái ống", "tube", "It’s a tube.", "Đó là cái ống."),
        w("cube", "khối lập phương", "cube", "These are two cubes.", "Đây là hai khối lập phương."),
      ],
      chant: { title: "A tune in June", titleVi: "Khúc nhạc tháng Sáu", image: img("tune"),
        source: "A chant written for this review. The book’s chant is on page 99.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài vè trong sách ở trang 99.", lines: [
          ["In June, in June, we play a tune.", "Tháng Sáu, tháng Sáu, mình chơi một khúc nhạc.", "june"],
          ["A flute, a flute, toot, toot, toot!", "Cây sáo, cây sáo, tút tút tút!", "flute"],
          ["A cube on the table, a tube on the floor.", "Khối vuông trên bàn, cái ống dưới sàn.", "cube"],
          ["The magic e says u once more!", "Chữ e phép thuật làm u đọc dài thêm lần nữa!", "tube"],
        ] },
      grammar: { title: "Magic e", titleVi: "Chữ e phép thuật", steps: [
        { step: "Step 1 · Magic e · Chữ e", title: "cub → cube", titleVi: "cub thành cube", formula: "u + letter + e → long u",
          arrows: [["cub", "cube", "Thêm e ở cuối."], ["u", "you", "u đọc dài giống tên chữ U."]],
          en: "The e is quiet. It makes u long.", vi: "Chữ e không đọc, nó làm u đọc dài.", images: [img("cub"), img("cube")],
          examples: [["cub, cube.", "Sư tử con, khối vuông."], ["These are two cubes.", "Đây là hai khối vuông."]] },
        { step: "Step 2 · Long u · u dài", title: "June, flute, tube", titleVi: "June, flute, tube", formula: "u_e → oo / you",
          arrows: [["J + une", "June", "Ghép âm đầu với une."], ["fl + ute", "flute", "Ghép fl với ute."], ["t + ube", "tube", "Ghép t với ube."]],
          en: "Read the u long. Do not say the e.", vi: "Đọc u dài. Không đọc chữ e.", images: [img("june"), img("flute"), img("tube")],
          examples: [["June, June.", "Tháng Sáu."], ["flute, tube.", "Sáo, ống."]] },
        { step: "Step 3 · Say · Nói", title: "What’s this?", titleVi: "Đây là cái gì?", formula: "What’s this?\nIt’s a + thing.",
          arrows: [["a flute", "It’s a flute.", "Trả lời bằng It’s."], ["two cubes", "These are two cubes.", "Nhiều vật thì dùng These are."]],
          en: "One thing: It’s. Two or more: These are.", vi: "Một vật: It’s. Nhiều vật: These are.", image: img("flute"),
          examples: [["What’s this? It’s a flute.", "Đây là gì? Đó là cây sáo."], ["These are two cubes.", "Đây là hai khối vuông."]] },
      ], slides: [
        { step: 1, image: img("cub"), top: "cub", line: "[key:cub]", vi: "sư tử con: u đọc ngắn." },
        { step: 1, images: [img("cub"), img("cube")], pair: ["cub", "cube"], mark: "→", vi: "Thêm e: u đọc dài.", say: "cub. cube." },
        { step: 2, image: img("june"), top: "June", build: [["[plain:J]", "âm J"], ["[key:u]", "u dài"], ["[plain:n]", "âm n"], ["[be:e]", "không đọc"]], vi: "June: tháng Sáu." },
        { step: 2, image: img("flute"), build: [["[plain:fl]", "âm fl"], ["[key:u]", "u dài"], ["[plain:t]", "âm t"], ["[be:e]", "không đọc"]], vi: "flute: cây sáo." },
        { step: 2, image: img("tube"), build: [["[plain:t]", "âm t"], ["[key:u]", "u dài"], ["[plain:b]", "âm b"], ["[be:e]", "không đọc"]], vi: "tube: cái ống." },
        { step: 3, image: img("flute"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [key:a flute]." }, vi: "Đây là cái gì?", aVi: "Đó là cây sáo." },
        { step: 3, image: img("cube"), ask: { q: "[ask:What] [be:are] [who:these]?", a: "[who:They|be:’re] [key:cubes]." }, vi: "Đây là những cái gì?", aVi: "Đó là các khối vuông." },
      ] },
      oops: { wrong: "flut", right: "flute", tip: "Keep the magic e at the end.", tipVi: "Nhớ chữ e ở cuối từ." },
    },

    /* ---------------- 5: reading an email (p. 100) ---------------- */
    {
      id: "5", title: "Bella’s email", titleVi: "Email của Bella", sub: "Read about a party", subVi: "Đọc về một bữa tiệc", page: "100", cols: 3, stop: img("bella-write"),
      words: [
        w("email", "thư điện tử", "bella-write", "Bella is writing an email.", "Bella đang viết thư điện tử."),
        w("wedding day", "ngày cưới", "wedding", "It’s our wedding day!", "Hôm nay là ngày cưới của nhà mình!"),
        w("making a cake", "đang làm bánh", "bella-cake", "Mom is making a cake.", "Mẹ đang làm bánh."),
        w("washing the car", "đang rửa xe", "bella-car", "Dad is washing the car.", "Bố đang rửa xe."),
        w("choosing a dress", "đang chọn váy", "bella-sister", "My sister is choosing a dress.", "Chị mình đang chọn váy."),
        w("pink and white", "màu hồng và trắng", "pink-cake", "The cake is pink and white.", "Cái bánh màu hồng và trắng."),
      ],
      reading: { title: "Bella’s email to Hannah", titleVi: "Thư Bella gửi Hannah", topic: "What is Bella’s family doing?", topicVi: "Nhà Bella đang làm gì?",
        source: "Written for this review. The book’s email is on Student Book page 100.", sourceVi: "Thư viết riêng cho trang ôn tập. Thư trong sách ở trang 100.",
        paras: [
          { image: img("bella-write"), en: "Dear Hannah, It’s our wedding day! My aunt is getting married.", vi: "Hannah thân mến, hôm nay nhà mình có đám cưới! Dì của mình lấy chồng." },
          { image: img("bella-cake"), en: "Mom is making a cake. I’m helping her.", vi: "Mẹ đang làm bánh. Mình đang giúp mẹ." },
          { image: img("bella-car"), en: "Dad is washing the car.", vi: "Bố đang rửa xe." },
          { image: img("bella-sister"), en: "My sister is choosing a dress.", vi: "Chị mình đang chọn váy." },
          { image: img("pink-cake"), en: "Look at the cake! It’s pink and white.", vi: "Nhìn cái bánh này! Nó màu hồng và trắng." },
          { image: img("band"), en: "The band plays at six o’clock. Love, Bella", vi: "Ban nhạc chơi lúc sáu giờ. Thương, Bella" },
        ] },
      grammar: { kind: "talk", title: "Write an email", titleVi: "Viết một email", steps: [
        { step: "Step 1 · Start and end · Mở và kết", title: "Dear … Love, …", titleVi: "Mở đầu và kết thư", formula: "Dear + name,\nLove, + your name",
          arrows: [["Hannah", "Dear Hannah,", "Mở thư bằng Dear và tên bạn."], ["Bella", "Love, Bella", "Kết thư bằng Love và tên mình."]],
          en: "Start with Dear. End with Love.", vi: "Mở bằng Dear, kết bằng Love.", image: img("bella-write"),
          examples: [["Dear Hannah,", "Hannah thân mến,"], ["Love, Bella", "Thương, Bella"]] },
        { step: "Step 2 · Who is doing what · Ai làm gì", title: "My sister is choosing a dress", titleVi: "Chị mình đang chọn váy", formula: "My + person + is + verb-ing",
          arrows: [["sister", "My sister", "Thêm My: của mình."], ["choose", "is choosing", "Một người → is + động từ-ing."]],
          en: "Say who, then what they are doing.", vi: "Nói ai, rồi nói đang làm gì.", image: img("bella-sister"),
          examples: [["Mom is making a cake.", "Mẹ đang làm bánh."], ["My sister is choosing a dress.", "Chị mình đang chọn váy."]] },
        { step: "Step 3 · Help · Giúp", title: "I’m helping her", titleVi: "Mình đang giúp mẹ", formula: "I’m helping + him / her",
          arrows: [["Mom", "her", "Mẹ (nữ) → her."], ["Dad", "him", "Bố (nam) → him."]],
          en: "Use her for a girl or woman, him for a boy or man.", vi: "Nữ dùng her, nam dùng him.", images: [img("bella-cake"), img("bella-car")],
          examples: [["I’m helping her.", "Mình đang giúp mẹ."], ["I’m helping him.", "Mình đang giúp bố."]] },
      ], slides: [
        { step: 1, image: img("bella-write"), top: "Start", build: [["[plain:Dear]", "thân mến"], ["[key:Hannah],", "tên bạn"]], vi: "Hannah thân mến," },
        { step: 1, image: img("bella-write"), top: "End", build: [["[plain:Love],", "thương"], ["[key:Bella]", "tên mình"]], vi: "Thương, Bella" },
        { step: 2, image: img("bella-sister"), top: "Who", build: [["[who:My sister]", "chị mình"], ["[be:is]", "đang"], ["[key:choosing]", "chọn"], ["[plain:a dress].", "váy"]], vi: "Chị mình đang chọn váy." },
        { step: 2, image: img("bella-car"), ask: { q: "[ask:What|be:’s] [who:Dad] [key:doing]?", a: "[who:He|be:’s] [key:washing] [plain:the car]." }, vi: "Bố đang làm gì?", aVi: "Bố đang rửa xe." },
        { step: 3, image: img("bella-cake"), build: [["[who:I|be:’m]", "mình đang"], ["[key:helping]", "giúp"], ["[plain:her].", "mẹ"]], vi: "Mình đang giúp mẹ." },
        { step: 3, image: img("bella-car"), ask: { q: "[be:Are] [who:you] [key:helping] [plain:Dad]?", a: "[plain:Yes,] [who:I|be:’m] [key:helping] [plain:him]." }, vi: "Bạn đang giúp bố à?", aVi: "Vâng, mình đang giúp bố." },
      ] },
      oops: { wrong: "Mom are making a cake.", right: "Mom is making a cake.", tip: "Mom is one person: is.", tipVi: "Mẹ là một người: dùng is." },
    },

    /* ---------------- 6: listen, speak and write (p. 101) ---------------- */
    {
      id: "6", title: "Party photos", titleVi: "Ảnh bữa tiệc", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "101", cols: 3, stop: img("grace-photo"),
      words: [
        w("eating a cake", "đang ăn bánh", "tim-eat", "Tim is eating a cake.", "Tim đang ăn bánh."),
        w("dancing", "đang nhảy", "rosy-dance", "Rosy is dancing.", "Rosy đang nhảy."),
        w("taking photos", "đang chụp ảnh", "grace-photo", "Grace is taking photos.", "Grace đang chụp ảnh."),
        w("drinking juice", "đang uống nước ép", "ben-juice", "Ben is drinking juice.", "Ben đang uống nước ép."),
        w("talking", "đang nói chuyện", "lily-mia", "Lily and Mia are talking.", "Lily và Mia đang nói chuyện."),
      ],
      listening: { title: "Photo A or photo B?", titleVi: "Ảnh A hay ảnh B?", source: "Written for this review. The book’s recording is for page 101.", sourceVi: "Viết riêng cho trang ôn tập. Bài nghe trong sách ở trang 101.",
        photos: [{ name: "A", image: img("photo-a") }, { name: "B", image: img("photo-b") }],
        items: [
          { say: "Rosy is dancing.", vi: "Rosy đang nhảy.", photo: "A" },
          { say: "Billy is sleeping.", vi: "Billy đang ngủ.", photo: "B" },
          { say: "Billy is eating the cake.", vi: "Billy đang ăn bánh.", photo: "A" },
          { say: "Rosy is taking photos.", vi: "Rosy đang chụp ảnh.", photo: "B" },
          { say: "Grandma and Grandpa are dancing.", vi: "Ông bà đang nhảy.", photo: "B" },
          { say: "Grandma and Grandpa are talking.", vi: "Ông bà đang nói chuyện.", photo: "A" },
        ] },
      writing: { title: "Write about a party", titleVi: "Viết về một bữa tiệc", how: "Choose words for each line, then read your writing aloud.", howVi: "Chọn từ cho mỗi dòng rồi đọc to bài viết.", lines: [
        { en: "At the party, Tim is ___.", options: ["eating a cake", "dancing", "drinking juice"] },
        { en: "Rosy is ___.", options: ["dancing", "taking photos", "sleeping"] },
        { en: "Lily and Mia are ___.", options: ["talking", "dancing", "eating"] },
        { en: "I am ___ too!", options: ["dancing", "singing", "eating"] },
      ] },
      grammar: { title: "He, she, they + -ing", titleVi: "Ôn -ing", steps: [
        { step: "Step 1 · He, she · Một người", title: "He’s dancing. She’s talking.", titleVi: "Một người đang làm gì", formula: "He / She + is + verb-ing",
          arrows: [["Ben is drinking juice.", "He’s drinking juice.", "Ben (nam) → He’s."], ["Rosy is dancing.", "She’s dancing.", "Rosy (nữ) → She’s."]],
          en: "One person: he’s or she’s.", vi: "Một người: he’s hoặc she’s.", image: img("ben-juice"),
          examples: [["He’s drinking juice.", "Bạn ấy đang uống nước ép."], ["She’s taking photos.", "Bạn ấy đang chụp ảnh."]] },
        { step: "Step 2 · They · Nhiều người", title: "They’re eating the cake", titleVi: "Họ đang ăn bánh", formula: "They + are + verb-ing",
          arrows: [["Lily and Mia", "they", "Hai người → they."], ["is", "are", "they đi với are."]],
          en: "Two people or more: they’re.", vi: "Từ hai người: they’re.", image: img("lily-mia"),
          examples: [["They’re talking.", "Họ đang nói chuyện."], ["They’re eating the cake.", "Họ đang ăn bánh."]] },
        { step: "Step 3 · Ask · Hỏi", title: "What’s Ben doing?", titleVi: "Ben đang làm gì?", formula: "What’s + name + doing?",
          arrows: [["What’s he doing?", "What’s Ben doing?", "Có thể thay he bằng tên."], ["He’s drinking juice.", "Ben is drinking juice.", "Trả lời bằng tên hoặc He’s."]],
          en: "Ask with a name, answer with He’s or She’s.", vi: "Hỏi bằng tên, trả lời He’s hoặc She’s.", image: img("grace-photo"),
          examples: [["What’s Ben doing? He’s drinking juice.", "Ben đang làm gì? Đang uống nước ép."], ["What’s Grace doing? She’s taking photos.", "Grace đang làm gì? Đang chụp ảnh."]] },
      ], slides: [
        { step: 1, image: img("ben-juice"), top: "He", build: [["[who:He|be:’s]", "bạn ấy đang"], ["[key:drinking]", "uống"], ["[plain:juice].", "nước ép"]], vi: "Bạn ấy đang uống nước ép." },
        { step: 1, image: img("grace-photo"), line: "[who:She|be:’s] [key:taking] [plain:photos].", vi: "Bạn ấy đang chụp ảnh." },
        { step: 2, image: img("lily-mia"), top: "They", build: [["[who:They|be:’re]", "họ đang"], ["[key:talking].", "nói chuyện"]], vi: "Họ đang nói chuyện." },
        { step: 2, image: img("lily-mia"), bad: "They is talking.", line: "[who:They] [be:are] [key:talking].", vi: "they đi với are." },
        { step: 3, image: img("tim-eat"), ask: { q: "[ask:What|be:’s] [who:Tim] [key:doing]?", a: "[who:He|be:’s] [key:eating] [plain:a cake]." }, vi: "Tim đang làm gì?", aVi: "Bạn ấy đang ăn bánh." },
        { step: 3, image: img("rosy-dance"), ask: { q: "[ask:What|be:’s] [who:Rosy] [key:doing]?", a: "[who:She|be:’s] [key:dancing]." }, vi: "Rosy đang làm gì?", aVi: "Bạn ấy đang nhảy." },
      ] },
      oops: { wrong: "They is dancing.", right: "They are dancing.", tip: "they goes with are.", tipVi: "they đi với are." },
    },
  ];

  /* ---------- questions ---------- */
  const questions = [
    mc("1", "Who is wearing a long white dress?", "the bride", ["the bride", "the band", "the guest"], pic("bride")),
    mc("1", "What can you see?", "a cake", ["a cake", "a band", "a bride"], pic("cake")),
    mc("1", "Who is playing music?", "the band", ["the band", "the cake", "the invitation"], pic("band")),
    mc("1", "What is this?", "an invitation", ["an invitation", "a wedding", "a flute"], pic("invitation")),
    mc("1", "There ___ four guests.", "are", ["are", "is", "am"], pic("guests")),
    mc("1", "The bride ___ wearing a white dress.", "is", ["is", "are", "am"], pic("bride")),
    tf("1", "There are four guests.", true, pic("guests")),
    tf("1", "In the story, Billy is under the table.", true, pic("story-5")),
    tf("1", "In the story, Billy is eating the cake.", false, pic("story-5")),
    blank("1", "Aunt May is the ___.", "bride", pic("bride")),
    order("1", "The band is playing music.", pic("band")),
    order("1", "There are four guests.", pic("guests")),

    mc("2", "What are you doing? ___ dancing.", "I’m", ["I’m", "He’s", "They’re"], pic("rosy-dance")),
    mc("2", "What’s he doing? He’s ___ the cake.", "eating", ["eating", "eat", "eats"], pic("billy-eat")),
    mc("2", "What ___ they doing?", "are", ["are", "is", "am"], pic("talk")),
    mc("2", "What is she doing?", "She’s sleeping.", ["She’s sleeping.", "She’s dancing.", "She’s eating."], pic("rosy-sleep")),
    mc("2", "What are they doing?", "They’re dancing.", ["They’re dancing.", "They’re sleeping.", "He’s dancing."], pic("momdad-dance")),
    mc("2", "___ watching the wedding.", "We’re", ["We’re", "I’m", "She’s"], pic("watch")),
    tf("2", "He’s sleeping.", true, pic("billy-sleep")),
    tf("2", "They’re eating the cake.", false, pic("momdad-tv")),
    blank("2", "What’s he doing? He’s ___ TV.", "watching", pic("billy-tv")),
    order("2", "What are you doing?"),
    order("2", "He’s eating the cake.", pic("billy-eat")),
    order("2", "They’re talking.", pic("talk")),

    mc("3", "Mom is ___ a cake.", "making", ["making", "make", "makeing"], pic("make-cake")),
    mc("3", "Dad is washing the ___.", "car", ["car", "cake", "dress"], pic("wash-car")),
    mc("3", "What’s Tim doing?", "He’s brushing his hair.", ["He’s brushing his hair.", "He’s taking photos.", "He’s making a cake."], pic("brush-hair")),
    mc("3", "What’s Rosy doing?", "She’s taking photos.", ["She’s taking photos.", "She’s choosing a dress.", "She’s washing the car."], pic("take-photos")),
    mc("3", "What’s Grace doing?", "She’s choosing a dress.", ["She’s choosing a dress.", "She’s brushing her hair.", "She’s sleeping."], pic("choose-dress")),
    mc("3", "“take” + ing is …", "taking", ["taking", "takeing", "takking"], pic("take-photos")),
    tf("3", "Dad is washing the car.", true, pic("wash-car")),
    tf("3", "Mom is taking photos.", false, pic("make-cake")),
    blank("3", "Tim is brushing ___ hair.", "his", pic("brush-hair")),
    order("3", "Mom is making a cake.", pic("make-cake")),
    order("3", "Dad is washing the car.", pic("wash-car")),
    order("3", "Grace is choosing a dress.", pic("choose-dress")),

    mc("4", "What’s this?", "a flute", ["a flute", "a tube", "a cube"], pic("flute")),
    mc("4", "What’s this?", "a tube", ["a tube", "a flute", "June"], pic("tube")),
    mc("4", "What’s this?", "a cube", ["a cube", "a cub", "a cake"], pic("cube")),
    mc("4", "Which word has a long u?", "cube", ["cube", "cub", "bus"], pic("cube")),
    mc("4", "cub + e = ___", "cube", ["cube", "cubs", "cue"], pic("cube")),
    mc("4", "Which month has a long u?", "June", ["June", "May", "April"], pic("june")),
    tf("4", "In “flute”, the e at the end is quiet.", true, pic("flute")),
    tf("4", "“June” and “tube” have the same u sound.", true, pic("june")),
    tf("4", "“cub” and “cube” sound the same.", false, pic("cub")),
    blank("4", "Write the word: f l _ t e", "flute", pic("flute")),
    blank("4", "Write the word: c u b _", "cube", pic("cube")),
    order("4", "It’s a flute.", pic("flute")),

    mc("5", "Who is writing the email?", "Bella", ["Bella", "Hannah", "Rosy"], pic("bella-write")),
    mc("5", "Who is the email to?", "Hannah", ["Hannah", "Bella", "May"], pic("bella-write")),
    mc("5", "What is Mom doing?", "She’s making a cake.", ["She’s making a cake.", "She’s washing the car.", "She’s choosing a dress."], pic("bella-cake")),
    mc("5", "What is Dad doing?", "He’s washing the car.", ["He’s washing the car.", "He’s making a cake.", "He’s sleeping."], pic("bella-car")),
    mc("5", "What colour is the cake?", "pink and white", ["pink and white", "blue and green", "red and black"], pic("pink-cake")),
    mc("5", "When does the band play?", "at six o’clock", ["at six o’clock", "at one o’clock", "at ten o’clock"], pic("band")),
    tf("5", "My sister is choosing a dress.", true, pic("bella-sister")),
    tf("5", "Dad is making a cake.", false, pic("bella-car")),
    blank("5", "Dear Hannah, It’s our wedding ___!", "day", pic("wedding")),
    mc("5", "I’m helping ___. (Mom)", "her", ["her", "him", "them"], pic("bella-cake")),
    order("5", "My sister is choosing a dress.", pic("bella-sister")),
    order("5", "I’m helping her.", pic("bella-cake")),

    mc("6", "What’s Tim doing?", "He’s eating a cake.", ["He’s eating a cake.", "He’s dancing.", "He’s drinking juice."], pic("tim-eat")),
    mc("6", "What’s Ben doing?", "He’s drinking juice.", ["He’s drinking juice.", "He’s taking photos.", "He’s eating."], pic("ben-juice")),
    mc("6", "What’s Grace doing?", "She’s taking photos.", ["She’s taking photos.", "She’s talking.", "She’s dancing."], pic("grace-photo")),
    mc("6", "What are Lily and Mia doing?", "They’re talking.", ["They’re talking.", "They’re dancing.", "They’re sleeping."], pic("lily-mia")),
    mc("6", "Lily and Mia ___ talking.", "are", ["are", "is", "am"], pic("lily-mia")),
    mc("6", "___ Ben doing?", "What’s", ["What’s", "Who’s", "Where’s"], pic("ben-juice")),
    tf("6", "Rosy is drinking juice.", false, pic("rosy-dance")),
    tf("6", "Tim is eating a cake.", true, pic("tim-eat")),
    blank("6", "They’re ___ the cake. (eat)", "eating", pic("momdad-eat")),
    order("6", "What’s Ben doing?", pic("ben-juice")),
    order("6", "She’s taking photos.", pic("grace-photo")),
    order("6", "Lily and Mia are talking.", pic("lily-mia")),

    mc("mix", "Look! You’re ___!", "sleeping", ["sleeping", "sleep", "sleeps"], pic("billy-sleep")),
    mc("mix", "I ___ dancing.", "am", ["am", "is", "are"], pic("rosy-dance")),
    order("mix", "We’re getting ready for the wedding.", pic("getting-ready")),
    tf("mix", "“making” has no e before ing.", true, pic("make-cake")),
  ];

  const all = (id, name) => { const x = lessons.find((l) => l.id === id).words.find((y) => y.word === name); return { word: x.word, vi: x.vi, image: x.image }; };
  const item = (id, name, line, lineVi) => ({ ...all(id, name), line, lineVi });

  window.PEA_UNIT = {
    meta: { id: "ff2-unit12-cat-comics", title: "Cat Comics", titleWords: ["Cat", "Comics"], course: "Family and Friends 2 · Unit 12", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a two-colour manga about a family of cats on their aunt’s wedding day: each lesson is one chapter of the comic, told in inked panels with screentone",
      navigation: "six slanted comic panels in a row, one per chapter; the sleeping cat drawn in each panel wakes when every word of that chapter is tapped, and the last page, the letter box and the games sit beside them",
      signature: "wake the cat: a tap on a panel prints the action as a manga speech balloon (I’m dancing!), and the big review inks the final comic page panel by panel until the whole story is told",
      fonts: ["Potta One", "Andika"],
      palette: ["#d9303f", "#2b1c28", "#ffa8c0", "#ffffff", "#f4d35e", "#35527a"],
      motifs: ["inked panels with slanted gutters", "screentone dots", "speed lines", "speech balloons", "sleeping cat faces", "paw prints"],
    },
    theme: { colors: { deep: "#d9303f", accent1: "#ffa8c0", accent2: "#b8243a", accent3: "#f4d35e", accent4: "#2b1c28", sky: "#fde7ee", paper: "#fffaf7", ink: "#241a22" } },
    hero: { image: img("hero"), alt: "A family of cats getting ready for a garden wedding, one kitten asleep on a chair", line: "Finish the comic: what is everyone doing?", lineVi: "Hoàn thành truyện tranh: mọi người đang làm gì?", start: "Open the comic", focus: "60% 40%" },
    lessons,
    final: {
      intro: "Read every chapter again, then answer to ink the last page of the comic.", introVi: "Đọc lại từng chương, rồi trả lời để vẽ trang truyện cuối.",
      stop: img("cover-big"),
      summary: [
        { lesson: "A wedding day", lessonVi: "Một ngày cưới", cue: "There are four guests.", cueVi: "Có bốn vị khách.", reply: "The bride is wearing a white dress.", replyVi: "Cô dâu đang mặc váy trắng.", key: "There are … · is + -ing", keyVi: "Đếm người · việc đang làm" },
        { lesson: "What are you doing?", lessonVi: "Bạn đang làm gì?", cue: "What are you doing?", cueVi: "Bạn đang làm gì?", reply: "I’m dancing.", replyVi: "Mình đang nhảy.", key: "am / is / are + verb-ing", keyVi: "Việc đang diễn ra" },
        { lesson: "Getting ready", lessonVi: "Chuẩn bị", cue: "What’s Mom doing?", cueVi: "Mẹ đang làm gì?", reply: "She’s making a cake.", replyVi: "Mẹ đang làm bánh.", key: "make → making", keyVi: "Bỏ e rồi thêm ing" },
        { lesson: "Magic e: u_e", lessonVi: "Chữ e phép thuật", cue: "June, flute, tube, cube.", cueVi: "Tháng Sáu, sáo, ống, khối vuông.", reply: "u says its name.", replyVi: "Chữ u đọc dài.", key: "u + letter + e", keyVi: "e không đọc" },
        { lesson: "Bella’s email", lessonVi: "Email của Bella", cue: "What’s Dad doing?", cueVi: "Bố đang làm gì?", reply: "He’s washing the car.", replyVi: "Bố đang rửa xe.", key: "Dear … Love, …", keyVi: "Mở và kết email" },
        { lesson: "Party photos", lessonVi: "Ảnh bữa tiệc", cue: "What are they doing?", cueVi: "Họ đang làm gì?", reply: "They’re talking.", replyVi: "Họ đang nói chuyện.", key: "He’s · She’s · They’re", keyVi: "Một người và nhiều người" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "fog",
      items: [
        item("1", "invitation", "This is an invitation.", "Đây là thiệp mời."),
        item("3", "make a cake", "Mom is making a cake.", "Mẹ đang làm bánh."),
        item("3", "wash the car", "Dad is washing the car.", "Bố đang rửa xe."),
        item("3", "choose a dress", "Grace is choosing a dress.", "Grace đang chọn váy."),
        item("3", "brush my hair", "Tim is brushing his hair.", "Tim đang chải tóc."),
        item("1", "guests", "The guests are coming.", "Khách đang đến."),
        item("1", "bride", "The bride is wearing a white dress.", "Cô dâu đang mặc váy trắng."),
        item("1", "band", "The band is playing music.", "Ban nhạc đang chơi nhạc."),
        item("2", "sleeping", "Billy is sleeping.", "Billy đang ngủ."),
        item("1", "cake", "They’re eating the cake.", "Họ đang ăn bánh."),
      ],
      board: "Panels inked: {n} of {total}", boardVi: "Đã vẽ {n}/{total} khung",
      got: "A new panel: {word}!", gotVi: "Thêm một khung: {vi}!",
      all: "The comic is finished. The End!", allVi: "Truyện tranh đã xong. Hết!",
      some: "Keep inking!", someVi: "Vẽ tiếp nào!", again: "Draw the page again", againVi: "Vẽ lại trang",
      how: "Answer to ink one more panel.", finish: "The End", cheerAll: "You finished the comic!", cheerSome: "Good try!",
    },
    questions,
  };
})();
