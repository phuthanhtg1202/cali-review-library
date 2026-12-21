/* Cardboard Main Street, Family and Friends 3 Unit 7 “Places to go!” (Student Book pages 56–61).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/cardboard.js.
   The pictures under assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one.
   Fluency Time! 3 (pages 62–63) comes after the unit in the book and is not part of this review. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* a reading paragraph: [English, Tiếng Việt], also readable as .en / .vi */
  const para = (en, vi) => Object.assign([en, vi], { en, vi });

  const colors = { deep: "#34401b", accent1: "#c6e04a", accent2: "#1f7a74", accent3: "#f7a8c4", accent4: "#2b59c3", paper: "#f3e7d3", kraft: "#d7b98a", ink: "#2a1a0e" };

  const story = {
    title: "Places to go!", titleVi: "Đi đâu chơi nhỉ?", right: ["Holly", "Max", "Max & Holly"],
    panels: [
      { image: img("story-1"), alt: "Saturday morning at home: Mom asks what the children want to do; Holly wants the shopping mall and Leo looks bored", lines: [
        ["Mom", "What do you want to do today?", "Hôm nay các con muốn làm gì?"],
        ["Holly", "Can we go to the shopping mall?", "Mình đi trung tâm mua sắm được không ạ?"],
        ["Leo", "Oh, no!", "Ôi, không!"]] },
      { image: img("story-2"), alt: "Amy points to the playground; Max is fed up", lines: [
        ["Amy", "Can we go to the playground?", "Mình đi sân chơi được không?"],
        ["Max", "But we always go to the playground!", "Nhưng lúc nào chúng ta cũng đi sân chơi rồi!"]] },
      { image: img("story-3"), alt: "Max holds a museum leaflet; Holly crosses her arms; Leo sighs", lines: [
        ["Max", "Can we go to the museum?", "Mình đi bảo tàng được không?"],
        ["Holly", "I don’t like museums!", "Mình không thích bảo tàng!"],
        ["Leo", "We never want to do the same thing!", "Chúng ta chẳng bao giờ muốn làm cùng một việc!"]] },
      { image: img("story-4"), alt: "Dad comes in with movie tickets and all the children cheer", lines: [
        ["Dad", "Surprise! I have tickets for the movie theater.", "Bất ngờ nè! Bố có vé xem phim ở rạp."],
        ["Amy & Leo", "Great!", "Tuyệt quá!"],
        ["Max & Holly", "Wow, thanks, Dad!", "Ôi, cảm ơn bố!"],
        ["Mom", "So, now you want to do the same thing!", "Vậy là giờ các con lại muốn làm cùng một việc rồi!"]] },
    ],
  };

  /* Lesson 2 builder: who × how often × where. One row for every combination. */
  const WHO = [["I", "go", "Mình"], ["She", "goes", "Bạn ấy"]];
  const HOW = [["always", "luôn luôn", "✓✓"], ["sometimes", "thỉnh thoảng", "✓"], ["never", "không bao giờ", "✗"]];
  const WHERE = [["the library", "thư viện", "place-library"], ["the swimming pool", "hồ bơi", "place-pool"], ["the movie theater", "rạp chiếu phim", "place-movie-theater"]];
  const builderRows = [];
  WHO.forEach(([who, verb, whoVi], a) => HOW.forEach(([how, howVi, mark], b) => WHERE.forEach(([where, whereVi, pic], c) => {
    builderRows.push({ pick: [a, b, c], q: `[who:${who}] [key:${how}] [be:${verb}] [plain:to ${where}].`, qVi: `${whoVi} ${howVi} đi ${whereVi}.`, image: img(pic), tag: mark });
  })));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 56) ---------- */
    {
      id: "1", title: "Places in town", titleVi: "Các địa điểm trong thị trấn", sub: "Eight places, and a family that can’t choose", subVi: "Tám địa điểm, và một gia đình không chọn được nơi đi",
      stop: img("place-movie-theater"), page: 56, cols: 4, roof: "gable",
      words: [
        w("café", "quán cà phê", "place-cafe", "We sometimes have lunch at the café.", "Thỉnh thoảng chúng mình ăn trưa ở quán cà phê.", { say: "cafe" }),
        w("library", "thư viện", "place-library", "I go to the library on Mondays.", "Mình đến thư viện vào các ngày thứ Hai."),
        w("museum", "bảo tàng", "place-museum", "Can we go to the museum?", "Mình đi bảo tàng được không?"),
        w("playground", "sân chơi", "place-playground", "We always go to the playground!", "Lúc nào chúng mình cũng đi sân chơi!"),
        w("shopping mall", "trung tâm mua sắm", "place-mall", "Can we go to the shopping mall?", "Mình đi trung tâm mua sắm được không?"),
        w("sports center", "trung tâm thể thao", "place-sports-center", "We always go to the sports center.", "Lúc nào chúng mình cũng đến trung tâm thể thao."),
        w("swimming pool", "hồ bơi", "place-pool", "I swim at the swimming pool on Saturdays.", "Mình bơi ở hồ bơi vào các ngày thứ Bảy."),
        w("movie theater", "rạp chiếu phim", "place-movie-theater", "Dad has tickets for the movie theater.", "Bố có vé xem phim ở rạp."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Plans · Kế hoạch", title: "Ask about the day", titleVi: "Hỏi về kế hoạch trong ngày", formula: "What + do you want + to do + today?",
          arrows: [["What do you want do today?", "What do you want to do today?", "Sau want cần có to.", "After want, put to.", "fix"],
            ["today", "on Saturday", "Có thể đổi thời gian.", "You can change the time.", "change"]],
          en: "Mom asks what the children want to do.", vi: "Mẹ hỏi các con muốn làm gì.", image: img("story-1"),
          examples: [["What do you want to do today?", "Hôm nay các con muốn làm gì?"]] },
        { step: "Step 2 · Ask · Xin phép", title: "Ask to go to a place", titleVi: "Xin đi đến một nơi", formula: "Can + we + go to + the + place?",
          arrows: [["Can we go the museum?", "Can we go to the museum?", "go + to + nơi chốn.", "go to a place.", "fix"],
            ["museum", "the museum", "Thêm the trước nơi chốn.", "Put the before the place.", "change"],
            ["the playground", "the shopping mall", "Đổi nơi chốn để hỏi đi chỗ khác.", "Change the place to ask again.", "change"]],
          en: "Can we go to …? asks to go somewhere.", vi: "Can we go to …? dùng để xin đi đâu đó.", images: [img("place-mall"), img("place-museum")],
          examples: [["Can we go to the shopping mall?", "Mình đi trung tâm mua sắm được không?"], ["Can we go to the playground?", "Mình đi sân chơi được không?"]] },
        { step: "Step 3 · Like · Thích", title: "Say what you don’t like", titleVi: "Nói điều mình không thích", formula: "I + don’t like + places",
          arrows: [["I don’t like museum.", "I don’t like museums!", "Nói chung về một loại nơi → thêm s.", "Talking about all museums: add s.", "fix"],
            ["I not like museums.", "I don’t like museums.", "Câu phủ định cần don’t.", "No: use don’t.", "fix"]],
          en: "Holly doesn’t like museums.", vi: "Holly không thích bảo tàng.", image: img("story-3"),
          examples: [["I don’t like museums!", "Mình không thích bảo tàng!"], ["We never want to do the same thing!", "Chúng ta chẳng bao giờ muốn làm cùng một việc!"]] },
        { step: "Step 4 · Surprise · Bất ngờ", title: "Give good news", titleVi: "Báo tin vui", formula: "I have + tickets + for + the + place",
          arrows: [["I have tickets to the movie theater.", "I have tickets for the movie theater.", "tickets for + nơi.", "tickets for a place.", "fix"],
            ["Thank you, Dad.", "Wow, thanks, Dad!", "Cảm ơn thân mật: thanks.", "A friendly thank you: thanks.", "change"]],
          en: "Dad has tickets, so everyone is happy.", vi: "Bố có vé, nên ai cũng vui.", image: img("story-4"),
          examples: [["Surprise! I have tickets for the movie theater.", "Bất ngờ nè! Bố có vé xem phim ở rạp."], ["Wow, thanks, Dad!", "Ôi, cảm ơn bố!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Today", build: [["[ask:What]", "cái gì"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "các con"], ["[key:want to do]", "muốn làm"], ["[plain:today]?", "hôm nay"]], vi: "Hôm nay các con muốn làm gì?" },
        { step: 1, bad: "What do you want do today?", line: "[ask:What] [be:do] [who:you] [key:want to do] [plain:today]?", vi: "want + to + làm gì." },
        { step: 2, image: img("place-mall"), top: "Can we go?", build: [["[be:Can]", "có thể"], ["[who:we]", "chúng ta"], ["[key:go to]", "đi đến"], ["[plain:the shopping mall]?", "trung tâm mua sắm"]], vi: "Mình đi trung tâm mua sắm được không?" },
        { step: 2, bad: "Can we go the museum?", line: "[be:Can] [who:we] [key:go to] [plain:the museum]?", vi: "go + to + nơi chốn." },
        { step: 3, image: img("story-3"), top: "Not me!", build: [["[who:I]", "mình"], ["[be:don’t like]", "không thích"], ["[key:museums]!", "bảo tàng"]], vi: "Mình không thích bảo tàng!" },
        { step: 4, image: img("story-4"), top: "Surprise!", build: [["[who:I]", "bố"], ["[be:have]", "có"], ["[key:tickets]", "vé"], ["[plain:for the movie theater].", "xem phim ở rạp"]], vi: "Bố có vé xem phim ở rạp." },
        { step: 2, image: img("place-playground"), ask: { q: "[plain:(the playground)]", a: "[be:Can] [who:we] [key:go to] [plain:the playground]?" }, vi: "Hỏi xin đi sân chơi.", aVi: "Mình đi sân chơi được không?" },
        { step: 3, image: img("place-mall"), ask: { q: "[plain:Leo doesn’t like the mall. He says:]", a: "[who:I] [be:don’t like] [key:shopping malls]!" }, vi: "Leo không thích trung tâm mua sắm. Bạn ấy nói gì?", aVi: "Mình không thích trung tâm mua sắm!" },
      ] },
      story,
      oops: { right: "Everyone wants to go to the movie theater!", rightVi: "Ai cũng muốn đi xem phim!", tip: "At first, the four children want four different places. Dad’s tickets make them agree.", tipVi: "Lúc đầu bốn bạn muốn bốn nơi khác nhau. Vé xem phim của bố làm mọi người cùng đồng ý." },
    },

    /* ---------- Lesson 2 · Grammar (page 57) ---------- */
    {
      id: "2", title: "Always, sometimes, never", titleVi: "Luôn luôn, thỉnh thoảng, không bao giờ", sub: "How often? And in, on, at for time", subVi: "Bao lâu một lần? Và in, on, at chỉ thời gian",
      stop: img("freq-always"), page: 57, cols: 3, roof: "flat",
      words: [
        w("always", "luôn luôn ✓✓", "freq-always", "We always go to the playground on Saturdays.", "Thứ Bảy nào chúng mình cũng đi sân chơi.", { week: 7 }),
        w("sometimes", "thỉnh thoảng ✓", "freq-sometimes", "I sometimes go to the library.", "Thỉnh thoảng mình đến thư viện.", { week: 3 }),
        w("never", "không bao giờ ✗", "freq-never", "She never goes to the shopping mall.", "Bạn ấy không bao giờ đi trung tâm mua sắm.", { week: 0 }),
        w("in May", "vào tháng Năm", "time-in-may", "My birthday is in May.", "Sinh nhật mình vào tháng Năm."),
        w("on Fridays", "vào các ngày thứ Sáu", "time-on-fridays", "He plays soccer on Fridays.", "Bạn ấy chơi bóng đá vào các ngày thứ Sáu."),
        w("at eight o’clock", "lúc tám giờ", "time-at-eight", "We get up at eight o’clock.", "Chúng mình thức dậy lúc tám giờ.", { say: "at eight o'clock" }),
      ],
      grammar: { title: "How often?", titleVi: "Bao lâu một lần?", steps: [
        { step: "Step 1 · How often · Tần suất", title: "always, sometimes, never", titleVi: "luôn luôn, thỉnh thoảng, không bao giờ", formula: "who + always / sometimes / never + verb",
          arrows: [["We go always to the sports center.", "We always go to the sports center.", "always đứng trước động từ.", "always goes before the verb.", "fix"],
            ["✓✓", "always", "Lần nào cũng làm.", "Every time.", "change"],
            ["✓", "sometimes", "Có lúc làm, có lúc không.", "Some days, not every day.", "change"],
            ["✗", "never", "Không lần nào.", "Not one time.", "change"]],
          en: "These words say how often. They go before the verb.", vi: "Các từ này nói bao lâu một lần. Chúng đứng trước động từ.", images: [img("freq-always"), img("freq-sometimes"), img("freq-never")],
          examples: [["We always go to the sports center.", "Lúc nào chúng mình cũng đến trung tâm thể thao."], ["I sometimes go to the library.", "Thỉnh thoảng mình đến thư viện."]] },
        { step: "Step 2 · He / She · Một người", title: "he / she + verb-s", titleVi: "he / she + động từ thêm s", formula: "he / she + always / sometimes / never + verb-s",
          arrows: [["She never go to the shopping mall.", "She never goes to the shopping mall.", "Một người (she) → động từ thêm s/es.", "She: add s or es to the verb.", "fix"],
            ["She doesn’t never go.", "She never goes.", "never đã có nghĩa phủ định, không thêm doesn’t.", "never already means no: no doesn’t.", "fix"],
            ["Billy rides his bike.", "Billy always rides his bike.", "Thêm từ chỉ tần suất trước động từ.", "Add how often before the verb.", "change"]],
          en: "One person: the verb gets s. never already means no.", vi: "Một người: động từ thêm s. never đã có nghĩa là không.", images: [img("freq-never"), img("place-mall")],
          examples: [["She never goes to the shopping mall.", "Bạn ấy không bao giờ đi trung tâm mua sắm."], ["Tom sometimes takes photos.", "Thỉnh thoảng Tom chụp ảnh."]] },
        { step: "Step 3 · When · Khi nào", title: "in, on, at", titleVi: "in, on, at", formula: "in + month · on + day · at + time",
          arrows: [["My birthday is on May.", "My birthday is in May.", "Tháng → in.", "Months: in.", "fix"],
            ["He plays soccer in Fridays.", "He plays soccer on Fridays.", "Ngày trong tuần → on.", "Days: on.", "fix"],
            ["We get up in eight o’clock.", "We get up at eight o’clock.", "Giờ → at.", "Clock times: at.", "fix"]],
          en: "in a month, on a day, at a time.", vi: "in + tháng, on + ngày, at + giờ.", images: [img("time-in-may"), img("time-on-fridays"), img("time-at-eight")],
          examples: [["My birthday is in May.", "Sinh nhật mình vào tháng Năm."], ["He plays soccer on Fridays.", "Bạn ấy chơi bóng đá vào các ngày thứ Sáu."], ["We get up at eight o’clock.", "Chúng mình thức dậy lúc tám giờ."]] },
      ], slides: [
        { step: 1, image: img("freq-always"), top: "Every time", pair: ["✓✓", "always"], vi: "always: lần nào cũng vậy", say: "always" },
        { step: 1, image: img("freq-sometimes"), top: "Some days", pair: ["✓", "sometimes"], vi: "sometimes: thỉnh thoảng", say: "sometimes" },
        { step: 1, image: img("freq-never"), top: "Not one time", pair: ["✗", "never"], vi: "never: không bao giờ", say: "never" },
        { step: 1, image: img("place-sports-center"), top: "Before the verb", build: [["[who:We]", "chúng mình"], ["[key:always]", "luôn luôn"], ["[be:go]", "đi"], ["[plain:to the sports center].", "đến trung tâm thể thao"]], vi: "Lúc nào chúng mình cũng đến trung tâm thể thao." },
        { step: 1, bad: "We go always to the sports center.", line: "[who:We] [key:always] [be:go] [plain:to the sports center].", vi: "always đứng trước go." },
        { step: 2, image: img("place-mall"), top: "She + s", build: [["[who:She]", "bạn ấy"], ["[key:never]", "không bao giờ"], ["[be:goes]", "đi"], ["[plain:to the shopping mall].", "đến trung tâm mua sắm"]], vi: "Bạn ấy không bao giờ đi trung tâm mua sắm." },
        { step: 2, bad: "She never go to the shopping mall.", line: "[who:She] [key:never] [be:go|key:es] [plain:to the shopping mall].", vi: "she → goes." },
        { step: 2, bad: "She doesn’t never go.", line: "[who:She] [key:never] [be:goes].", vi: "never đã là “không”." },
        { step: 3, image: img("time-in-may"), top: "Months", line: "[plain:My birthday is] [key:in] [plain:May].", vi: "Sinh nhật mình vào tháng Năm." },
        { step: 3, image: img("time-on-fridays"), top: "Days", line: "[who:He] [be:plays] [plain:soccer] [key:on] [plain:Fridays].", vi: "Bạn ấy chơi bóng đá vào các ngày thứ Sáu." },
        { step: 3, image: img("time-at-eight"), top: "Times", line: "[who:We] [be:get up] [key:at] [plain:eight o’clock].", vi: "Chúng mình thức dậy lúc tám giờ." },
        { step: 2, image: img("freq-sometimes"), ask: { q: "[who:Tom] [key:✓] [be:(take)] [plain:photos].", a: "[who:Tom] [key:sometimes] [be:takes] [plain:photos]." }, vi: "Tom ✓ chụp ảnh.", aVi: "Thỉnh thoảng Tom chụp ảnh." },
        { step: 3, image: img("time-at-eight"), ask: { q: "[plain:The children always go to bed] [key:…] [plain:nine o’clock].", a: "[plain:The children always go to bed] [key:at] [plain:nine o’clock]." }, vi: "in, on hay at?", aVi: "Bọn trẻ luôn đi ngủ lúc chín giờ." },
      ] },
      builder: {
        how: "Pick a person, how often and a place, then tap the sentence to hear it.", howVi: "Chọn người, tần suất và nơi chốn, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: WHO.map(([label]) => ({ label })) },
          { label: "How often?", labelVi: "Bao lâu một lần?", options: HOW.map(([label, , mark]) => ({ label: `${mark} ${label}` })) },
          { label: "Where?", labelVi: "Ở đâu?", options: WHERE.map(([label, , pic]) => ({ label, image: img(pic) })) },
        ],
        rows: builderRows,
        legend: [["who", "who"], ["key", "how often"], ["be", "the verb (she: goes)"], ["plain", "the place"]],
      },
      oops: { wrong: "She never go to the shopping mall.", right: "She never goes to the shopping mall.", tip: "he / she: the verb gets s or es, after always, sometimes and never too.", tipVi: "he / she: động từ thêm s hoặc es, kể cả sau always, sometimes, never." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 58) ---------- */
    {
      id: "3", title: "Come and play with me!", titleVi: "Đến chơi với mình nhé!", sub: "Say what a friend does, then sing", subVi: "Nói về việc bạn mình làm, rồi hát",
      stop: img("act-guitar"), page: 58, cols: 4, roof: "round",
      words: [
        w("play soccer", "chơi bóng đá", "act-soccer", "She sometimes plays soccer.", "Thỉnh thoảng bạn ấy chơi bóng đá."),
        w("play basketball", "chơi bóng rổ", "act-basketball", "She always plays basketball.", "Lúc nào bạn ấy cũng chơi bóng rổ."),
        w("play tennis", "chơi quần vợt", "act-tennis", "She never plays tennis.", "Bạn ấy không bao giờ chơi quần vợt."),
        w("ride my bike", "đạp xe của mình", "act-bike", "I always ride my bike.", "Lúc nào mình cũng đạp xe."),
        w("fly my kite", "thả diều của mình", "act-kite", "I sometimes fly my kite.", "Thỉnh thoảng mình thả diều."),
        w("snorkel", "lặn với ống thở", "act-snorkel", "I sometimes snorkel in the sea.", "Thỉnh thoảng mình lặn với ống thở ở biển."),
        w("surf the Internet", "lướt mạng", "act-internet", "I sometimes surf the Internet.", "Thỉnh thoảng mình lướt mạng."),
        w("play my guitar", "chơi đàn ghi-ta của mình", "act-guitar", "I always play my new guitar.", "Lúc nào mình cũng chơi cây đàn ghi-ta mới."),
      ],
      grammar: { title: "Talk about a friend", titleVi: "Nói về một người bạn", steps: [
        { step: "Step 1 · Me · Mình", title: "Say what you do", titleVi: "Nói việc mình làm", formula: "I + always / sometimes / never + verb",
          arrows: [["I ride always my bike.", "I always ride my bike.", "always trước động từ.", "always before the verb.", "fix"],
            ["I don’t never shop.", "I never shop or cook.", "never không đi cùng don’t.", "never: no don’t.", "fix"]],
          en: "I + how often + the verb.", vi: "I + tần suất + động từ.", images: [img("act-bike"), img("act-kite")],
          examples: [["I always ride my bike.", "Lúc nào mình cũng đạp xe."], ["I never shop or cook.", "Mình không bao giờ đi chợ hay nấu ăn."]] },
        { step: "Step 2 · She · Bạn ấy", title: "Say what a friend does", titleVi: "Nói việc bạn mình làm", formula: "she / he + always / sometimes / never + verb-s",
          arrows: [["She always play basketball.", "She always plays basketball.", "she → plays (thêm s).", "she: plays, with s.", "fix"],
            ["Katie", "She", "Lần sau dùng she thay cho tên.", "The next time, use she for the name.", "change"]],
          en: "A friend: the verb gets s.", vi: "Nói về một bạn: động từ thêm s.", images: [img("act-basketball"), img("act-soccer"), img("act-tennis")],
          examples: [["She always plays basketball.", "Lúc nào bạn ấy cũng chơi bóng rổ."], ["She sometimes plays soccer.", "Thỉnh thoảng bạn ấy chơi bóng đá."], ["She never plays tennis.", "Bạn ấy không bao giờ chơi quần vợt."]] },
        { step: "Step 3 · Guess · Đoán", title: "Guess who it is", titleVi: "Đoán xem là ai", formula: "she + verb-s … → It’s + name!",
          arrows: [["She always plays basketball. She never plays tennis.", "It’s Katie!", "Nghe các câu rồi đoán tên.", "Hear the sentences, then guess.", "change"],
            ["It Katie!", "It’s Katie!", "It’s = It is.", "It’s is short for It is.", "fix"]],
          en: "Think of a friend. Say three things. Your partner guesses.", vi: "Nghĩ về một bạn. Nói ba điều. Bạn kia đoán tên.", image: img("act-basketball"),
          examples: [["She always plays basketball. She sometimes plays soccer. She never plays tennis.", "Lúc nào bạn ấy cũng chơi bóng rổ. Thỉnh thoảng chơi bóng đá. Không bao giờ chơi quần vợt."], ["It’s Katie!", "Là Katie!"]] },
      ], slides: [
        { step: 1, image: img("act-bike"), top: "Me", build: [["[who:I]", "mình"], ["[key:always]", "luôn luôn"], ["[be:ride]", "đạp"], ["[plain:my bike].", "xe của mình"]], vi: "Lúc nào mình cũng đạp xe." },
        { step: 1, bad: "I don’t never shop.", line: "[who:I] [key:never] [be:shop] [plain:or cook].", vi: "Mình không bao giờ đi chợ hay nấu ăn." },
        { step: 2, image: img("act-basketball"), top: "A friend", build: [["[who:She]", "bạn ấy"], ["[key:always]", "luôn luôn"], ["[be:plays]", "chơi"], ["[plain:basketball].", "bóng rổ"]], vi: "Lúc nào bạn ấy cũng chơi bóng rổ." },
        { step: 2, bad: "She always play basketball.", line: "[who:She] [key:always] [be:play|key:s] [plain:basketball].", vi: "she → plays." },
        { step: 2, image: img("act-tennis"), top: "Never", line: "[who:She] [key:never] [be:plays] [plain:tennis].", vi: "Bạn ấy không bao giờ chơi quần vợt." },
        { step: 3, image: img("act-soccer"), top: "Who is it?", line: "[who:She] [key:sometimes] [be:plays] [plain:soccer].", line2: "[who:It|be:’s] [plain:Katie]!", vi: "Đoán xem: là Katie!" },
        { step: 2, image: img("act-kite"), ask: { q: "[who:Ben] [key:✓] [be:(fly)] [plain:his kite].", a: "[who:Ben] [key:sometimes] [be:flies] [plain:his kite]." }, vi: "Ben ✓ thả diều.", aVi: "Thỉnh thoảng Ben thả diều." },
        { step: 1, image: img("act-guitar"), ask: { q: "[who:I] [key:✓✓] [be:(play)] [plain:my new guitar].", a: "[who:I] [key:always] [be:play] [plain:my new guitar]." }, vi: "Mình ✓✓ chơi đàn ghi-ta mới.", aVi: "Lúc nào mình cũng chơi cây đàn ghi-ta mới." },
      ] },
      song: {
        title: "Come and play with me!", titleVi: "Đến chơi với mình nhé!", image: img("song"),
        lines: [
          { line: "I ___ play computer games,", answer: "sometimes" },
          { line: "I ___ ride my bike.", answer: "always" },
          { line: "I sometimes watch a DVD," },
          { line: "I sometimes fly my ___.", answer: "kite" },
          { line: "I sometimes snorkel in the ___,", answer: "sea" },
          { line: "I sometimes read a book." },
          { line: "I always play my new ___,", answer: "guitar" },
          { line: "I ___ shop or cook.", answer: "never" },
          { line: "I sometimes surf the Internet," },
          { line: "I sometimes watch TV." },
          { line: "I always have a lot of fun," },
          { line: "So come and play with me!" },
        ],
      },
      oops: { wrong: "She always play basketball.", right: "She always plays basketball.", tip: "Talking about a friend: plays, with s.", tipVi: "Nói về một bạn: plays, có s." },
    },

    /* ---------- Lesson 4 · Phonics (page 59) ---------- */
    {
      id: "4", title: "The clown’s house", titleVi: "Ngôi nhà của chú hề", sub: "ow and ou: one sound, two spellings", subVi: "ow và ou: một âm, hai cách viết",
      stop: img("chant"), page: 59, cols: 4, roof: "tent",
      words: [
        w("cow", "con bò", "ph-cow", "The cow is brown.", "Con bò màu nâu.", { sound: "ow" }),
        w("clown", "chú hề", "ph-clown", "The clown has flowers.", "Chú hề có những bông hoa.", { sound: "ow" }),
        w("flower", "bông hoa", "ph-flower", "The flowers are red and blue.", "Những bông hoa màu đỏ và xanh.", { sound: "ow" }),
        w("brown", "màu nâu", "ph-brown", "I have a brown dog.", "Mình có một con chó màu nâu.", { sound: "ow" }),
        w("house", "ngôi nhà", "ph-house", "He’s in his house.", "Chú ấy ở trong nhà.", { sound: "ou" }),
        w("mouse", "con chuột", "ph-mouse", "He’s scared of a mouse!", "Chú ấy sợ một con chuột!", { sound: "ou" }),
        w("round", "tròn", "ph-round", "He has a round nose.", "Chú ấy có cái mũi tròn.", { sound: "ou" }),
        w("cloud", "đám mây", "ph-cloud", "There’s a big white cloud.", "Có một đám mây trắng to.", { sound: "ou" }),
      ],
      grammar: { title: "ow and ou", titleVi: "ow và ou", steps: [
        { step: "Step 1 · ow", title: "The letters ow", titleVi: "Hai chữ ow", formula: "letters + ow + letters → word",
          arrows: [["c + ow", "cow", "ow đọc là /aʊ/.", "ow says /aʊ/.", "change"],
            ["cl + ow + n", "clown", "Ghép từng phần lại.", "Put the parts together.", "change"],
            ["fl + ow + er", "flower", "ow ở giữa từ.", "ow in the middle.", "change"]],
          en: "ow says /aʊ/, like “Ow!” when you hurt.", vi: "ow đọc là /aʊ/, như khi kêu “Ao!” vì đau.", images: [img("ph-cow"), img("ph-clown"), img("ph-flower")],
          examples: [["cow, clown, flower, brown", "con bò, chú hề, bông hoa, màu nâu"]] },
        { step: "Step 2 · ou", title: "The letters ou", titleVi: "Hai chữ ou", formula: "letters + ou + letters → word",
          arrows: [["h + ou + se", "house", "ou cũng đọc là /aʊ/.", "ou says /aʊ/ too.", "change"],
            ["m + ou + se", "mouse", "house và mouse vần với nhau.", "house and mouse rhyme.", "change"],
            ["r + ou + nd", "round", "ou ở giữa từ.", "ou in the middle.", "change"]],
          en: "ou says the same sound as ow.", vi: "ou đọc giống ow.", images: [img("ph-house"), img("ph-mouse"), img("ph-round")],
          examples: [["house, mouse, round, cloud", "ngôi nhà, con chuột, tròn, đám mây"]] },
        { step: "Step 3 · Spell it · Đánh vần", title: "ow or ou?", titleVi: "ow hay ou?", formula: "hear /aʊ/ → ow or ou?",
          arrows: [["brouwn", "brown", "Từ này viết với ow.", "This word has ow.", "fix"],
            ["clowd", "cloud", "Từ này viết với ou.", "This word has ou.", "fix"]],
          en: "Same sound, two spellings: learn each word.", vi: "Một âm, hai cách viết: nhớ từng từ.", images: [img("ph-brown"), img("ph-cloud")],
          examples: [["down, brown: ow", "đi xuống, màu nâu: ow"], ["out, shout, cloud: ou", "ra ngoài, hét, đám mây: ou"]] },
      ], slides: [
        { step: 1, image: img("ph-cow"), top: "ow", pair: ["c + ow", "cow"], vi: "ow đọc là /aʊ/.", say: "c, ow, cow" },
        { step: 1, image: img("ph-clown"), top: "ow", pair: ["cl + ow + n", "clown"], vi: "chú hề", say: "cl, ow, n, clown" },
        { step: 2, image: img("ph-house"), top: "ou", pair: ["h + ou + se", "house"], vi: "ou cũng đọc là /aʊ/.", say: "h, ou, se, house" },
        { step: 2, image: img("ph-mouse"), top: "ou", pair: ["m + ou + se", "mouse"], vi: "house và mouse vần với nhau.", say: "m, ou, se, mouse" },
        { step: 3, bad: "clowd", line: "[key:cloud]", vi: "cloud viết với ou." },
        { step: 3, image: img("chant"), top: "The chant", build: [["[plain:He’s]", "chú ấy"], ["[plain:in his]", "ở trong"], ["[key:house].", "ngôi nhà"]], vi: "Chú ấy ở trong nhà." },
        { step: 3, image: img("chant"), top: "Scared!", line: "[plain:He’s scared of a] [key:mouse]!", vi: "Chú ấy sợ một con chuột!" },
        { step: 3, image: img("ph-round"), ask: { q: "[key:r _ _ nd]: [plain:ow or ou]?", a: "[key:round]: [plain:ou]" }, vi: "Điền ow hay ou?", aVi: "round: ou" },
        { step: 3, image: img("ph-brown"), ask: { q: "[key:br _ _ n]: [plain:ow or ou]?", a: "[key:brown]: [plain:ow]" }, vi: "Điền ow hay ou?", aVi: "brown: ow" },
      ] },
      chant: {
        title: "The clown", titleVi: "Chú hề", image: img("chant"),
        lines: [
          { line: "The ___ has flowers,", answer: "clown" },
          { line: "Red and blue." },
          { line: "He has a ___ nose,", answer: "round" },
          { line: "But only one shoe." },
          { line: "He has orange hair," },
          { line: "He’s in his ___.", answer: "house" },
          { line: "He jumps on a chair," },
          { line: "He’s scared of a ___!", answer: "mouse" },
        ],
      },
      oops: { right: "ow and ou both say /aʊ/.", rightVi: "ow và ou đều đọc là /aʊ/.", tip: "Listen: cow, house. The same sound! Look: ow, ou. Two spellings.", tipVi: "Nghe: cow, house. Cùng một âm! Nhìn: ow, ou. Hai cách viết." },
    },

    /* ---------- Lesson 5 · Reading (page 60) ---------- */
    {
      id: "5", title: "Performances", titleVi: "Các buổi biểu diễn", sub: "Read a movie review", subVi: "Đọc một bài nhận xét phim",
      stop: img("show-theater"), page: 60, cols: 3, roof: "marquee",
      words: [
        w("singer", "ca sĩ", "show-singer", "The monsters are terrible singers.", "Những con quái vật hát rất dở.", { zoom: [52, 22, 2.4] }),
        w("play", "vở kịch", "show-play", "We watch a play at school.", "Chúng mình xem một vở kịch ở trường.", { zoom: [50, 38, 2] }),
        w("theater", "nhà hát", "show-theater", "The play is at the theater.", "Vở kịch diễn ở nhà hát.", { zoom: [55, 30, 2] }),
        w("concert", "buổi hòa nhạc", "show-concert", "I sometimes go to concerts.", "Thỉnh thoảng mình đi xem hòa nhạc.", { zoom: [42, 33, 2] }),
        w("actor", "diễn viên", "show-actor", "Real actors play their voices.", "Các diễn viên thật lồng tiếng cho chúng.", { zoom: [42, 35, 2.4] }),
        w("movie", "bộ phim", "show-movie", "Monsters University is a comedy movie.", "Monsters University là một bộ phim hài.", { zoom: [62, 50, 2] }),
      ],
      reading: {
        title: "Monsters University", titleVi: "Trường Đại học Quái vật", by: "Carl, aged 9", image: img("review-dvd"), image2: img("review-monsters"),
        intro: ["Carl writes about a movie he likes. Where can you see it?", "Carl viết về một bộ phim bạn ấy thích. Em có thể xem phim ở đâu?"],
        paras: [
          para("Monsters University is a comedy movie by Pixar, and now you can watch it on DVD!", "Monsters University là một bộ phim hài của Pixar, và giờ em có thể xem phim trên đĩa DVD!"),
          para("The characters in Monsters University are funny monsters. They’re 3D computer animations, but real actors play their voices.", "Các nhân vật trong phim là những con quái vật vui nhộn. Chúng là hoạt hình 3D làm trên máy tính, nhưng các diễn viên thật lồng tiếng cho chúng."),
          para("In the movie, Mike is a six-year-old monster. He lives in the monster world. One day, he visits a company called Monsters Inc. Lots of monsters work there. The monsters visit the human world at night. They scare children and they use the children’s screams to make energy! Mike wants to be a scary monster when he grows up.", "Trong phim, Mike là một chú quái vật sáu tuổi. Cậu sống ở thế giới quái vật. Một hôm, cậu đến thăm một công ty tên là Monsters Inc. Ở đó có rất nhiều quái vật làm việc. Ban đêm, các quái vật sang thế giới loài người. Chúng dọa trẻ con và dùng tiếng hét của trẻ để tạo ra năng lượng! Mike muốn lớn lên sẽ thành một quái vật đáng sợ."),
          para("When Mike is a teenager, he goes to Monsters University to learn how to be scary. He meets Sulley, but they are not friends at first. Sulley is very good at scaring people, but Mike is not very scary at all. One day, Mike and Sulley go to the human world and they can’t get back. They work together, and finally go home to the monster world. Now Mike and Sulley are friends. They get jobs at Monsters Inc., and they have fun working together.", "Khi Mike là thiếu niên, cậu vào trường Đại học Quái vật để học cách trở nên đáng sợ. Cậu gặp Sulley, nhưng lúc đầu hai bạn không phải là bạn bè. Sulley dọa người rất giỏi, còn Mike thì chẳng đáng sợ chút nào. Một hôm, Mike và Sulley sang thế giới loài người và không về được. Hai bạn cùng nhau cố gắng, và cuối cùng về được thế giới quái vật. Giờ Mike và Sulley là bạn bè. Hai bạn làm việc ở Monsters Inc. và làm việc cùng nhau rất vui."),
          para("Monsters University is very funny, and the actors’ voices are fantastic. There’s lots of cool music in the movie, too. I love the song “Monsters University.” The monsters are terrible singers, but the song is great!", "Phim rất buồn cười, và giọng của các diễn viên thật tuyệt. Phim cũng có nhiều nhạc hay. Mình rất thích bài hát “Monsters University”. Các con quái vật hát rất dở, nhưng bài hát thì tuyệt!"),
          para("Monsters University is lots of fun. Don’t miss it!", "Monsters University rất vui. Đừng bỏ lỡ nhé!"),
        ],
        checks: [
          ["Do the monsters work in a theater?", "No, they don’t.", "Các quái vật làm việc ở nhà hát phải không?", "Không."],
          ["Does Mike want to be scary?", "Yes, he does.", "Mike có muốn trở nên đáng sợ không?", "Có."],
          ["Can you see actors in the movie?", "No, you can’t. You can hear their voices.", "Em có thấy diễn viên trong phim không?", "Không. Em chỉ nghe giọng họ."],
          ["Are the monsters good singers?", "No, they aren’t. They’re terrible singers.", "Các quái vật hát hay không?", "Không, chúng hát rất dở."],
          ["Do Mike and Sulley like working together in the end?", "Yes, they do.", "Cuối phim Mike và Sulley có thích làm việc cùng nhau không?", "Có."],
          ["Is the movie funny?", "Yes, it is. It’s very funny.", "Bộ phim có buồn cười không?", "Có, rất buồn cười."],
        ],
      },
      grammar: { kind: "talk", title: "Talk about a movie", titleVi: "Nói về một bộ phim", steps: [
        { step: "Step 1 · What is it? · Phim gì?", title: "Say what kind of movie", titleVi: "Nói đó là loại phim gì", formula: "name + is + a + kind + movie",
          arrows: [["Monsters University is comedy movie.", "Monsters University is a comedy movie.", "Một bộ phim → thêm a.", "One movie: put a.", "fix"],
            ["a movie", "a comedy movie", "Thêm loại phim trước movie.", "Put the kind before movie.", "change"]],
          en: "Say the name and the kind of movie.", vi: "Nói tên phim và loại phim.", image: img("review-dvd"),
          examples: [["Monsters University is a comedy movie by Pixar.", "Monsters University là một bộ phim hài của Pixar."]] },
        { step: "Step 2 · Wants · Muốn", title: "Say what a character wants", titleVi: "Nói nhân vật muốn gì", formula: "he / she + wants to be + a + noun",
          arrows: [["Mike want to be scary.", "Mike wants to be scary.", "Mike (một người) → wants.", "Mike: wants, with s.", "fix"],
            ["Mike wants be scary.", "Mike wants to be scary.", "wants + to + động từ.", "wants to do something.", "fix"]],
          en: "Mike wants to be a scary monster.", vi: "Mike muốn trở thành một quái vật đáng sợ.", image: img("review-monsters"),
          examples: [["Mike wants to be a scary monster when he grows up.", "Mike muốn lớn lên sẽ thành một quái vật đáng sợ."]] },
        { step: "Step 3 · Opinion · Ý kiến", title: "Say what you think", titleVi: "Nói suy nghĩ của mình", formula: "It’s + very + adjective · Don’t miss it!",
          arrows: [["The movie very funny.", "The movie is very funny.", "Câu cần is.", "Use is.", "fix"],
            ["I like the song.", "I love the song!", "love mạnh hơn like.", "love is more than like.", "change"]],
          en: "End a review with what you think.", vi: "Kết thúc bài nhận xét bằng ý kiến của mình.", image: img("show-movie"),
          examples: [["Monsters University is very funny.", "Monsters University rất buồn cười."], ["Don’t miss it!", "Đừng bỏ lỡ nhé!"]] },
      ], slides: [
        { step: 1, image: img("review-dvd"), top: "What kind?", build: [["[who:Monsters University]", "Monsters University"], ["[be:is]", "là"], ["[plain:a]", "một"], ["[key:comedy movie].", "bộ phim hài"]], vi: "Monsters University là một bộ phim hài." },
        { step: 2, image: img("review-monsters"), top: "Mike wants …", build: [["[who:Mike]", "Mike"], ["[be:wants to be]", "muốn trở thành"], ["[key:a scary monster].", "quái vật đáng sợ"]], vi: "Mike muốn trở thành một quái vật đáng sợ." },
        { step: 2, bad: "Mike want to be scary.", line: "[who:Mike] [be:wants to be] [key:scary].", vi: "Mike → wants." },
        { step: 3, image: img("show-movie"), top: "I think …", build: [["[who:It|be:’s]", "nó"], ["[plain:very]", "rất"], ["[key:funny].", "buồn cười"]], vi: "Phim rất buồn cười." },
        { step: 3, image: img("show-singer"), top: "But …", line: "[plain:Terrible] [key:singers],", line2: "[plain:but a] [key:great] [plain:song]!", vi: "Quái vật hát dở, nhưng bài hát thì tuyệt!" },
        { step: 1, image: img("review-dvd"), ask: { q: "[ask:Where] [be:can] [who:you] [key:see] [plain:the movie]?", a: "[plain:On] [key:DVD]." }, vi: "Em có thể xem phim ở đâu?", aVi: "Trên đĩa DVD." },
        { step: 2, image: img("review-monsters"), ask: { q: "[be:Does] [who:Mike] [key:want to be] [plain:scary]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Mike có muốn trở nên đáng sợ không?", aVi: "Có." },
      ] },
      oops: { right: "Real actors play their voices.", rightVi: "Diễn viên thật lồng tiếng cho các nhân vật.", tip: "The monsters are 3D computer animations. You can’t see the actors, but you can hear them.", tipVi: "Các quái vật là hoạt hình 3D. Em không thấy diễn viên, nhưng em nghe được giọng họ." },
    },

    /* ---------- Lesson 6 · Speaking and writing (page 61) ---------- */
    {
      id: "6", title: "Do you ever go?", titleVi: "Bạn có bao giờ đi không?", sub: "Ask and answer about you, then verbs, adjectives and prepositions", subVi: "Hỏi và trả lời về bản thân, rồi động từ, tính từ và giới từ",
      stop: img("hobby-concerts"), page: 61, cols: 3, roof: "saw",
      words: [
        w("watching movies", "xem phim", "hobby-movies", "Do you like watching movies? Yes, I do.", "Bạn có thích xem phim không? Có, mình thích."),
        w("playing sports", "chơi thể thao", "hobby-sports", "I like playing sports. I always go to the sports center.", "Mình thích chơi thể thao. Lúc nào mình cũng đến trung tâm thể thao."),
        w("listening to music", "nghe nhạc", "hobby-music", "I like listening to music. I sometimes go to concerts.", "Mình thích nghe nhạc. Thỉnh thoảng mình đi xem hòa nhạc."),
        w("reading", "đọc sách", "hobby-reading", "I like reading. I sometimes go to the library.", "Mình thích đọc sách. Thỉnh thoảng mình đến thư viện."),
        w("shopping", "mua sắm", "hobby-shopping", "I don’t like shopping. I never go to the shopping mall.", "Mình không thích mua sắm. Mình không bao giờ đi trung tâm mua sắm."),
        w("go to concerts", "đi xem hòa nhạc", "hobby-concerts", "Do you ever go to concerts? Yes, I sometimes go to concerts.", "Bạn có bao giờ đi xem hòa nhạc không? Có, thỉnh thoảng mình đi."),
      ],
      grammar: { title: "Ask and answer about you", titleVi: "Hỏi và trả lời về bản thân", steps: [
        { step: "Step 1 · Like · Thích", title: "Do you like …?", titleVi: "Bạn có thích …?", formula: "Do you like + verb-ing? → Yes, I do. / No, I don’t.",
          arrows: [["Do you like watch movies?", "Do you like watching movies?", "like + động từ thêm -ing.", "like + verb-ing.", "fix"],
            ["Yes, I like.", "Yes, I do.", "Trả lời ngắn: Yes, I do.", "Short answer: Yes, I do.", "fix"]],
          en: "Ask what someone likes doing.", vi: "Hỏi ai đó thích làm gì.", image: img("hobby-movies"),
          examples: [["Do you like watching movies?", "Bạn có thích xem phim không?"], ["Yes, I do.", "Có, mình thích."]] },
        { step: "Step 2 · Ever · Có bao giờ", title: "Do you ever go …?", titleVi: "Bạn có bao giờ đi …?", formula: "Do you ever go to + the + place? → I + sometimes / never + go …",
          arrows: [["Do you go ever to the movie theater?", "Do you ever go to the movie theater?", "ever đứng trước go.", "ever before go.", "fix"],
            ["Yes.", "Yes, I sometimes go to the movie theater.", "Trả lời đầy đủ và nói bao lâu một lần.", "Answer in full and say how often.", "change"]],
          en: "ever means “at any time”.", vi: "ever nghĩa là “có lúc nào”.", images: [img("place-movie-theater"), img("hobby-concerts")],
          examples: [["Do you ever go to the movie theater?", "Bạn có bao giờ đi xem phim ở rạp không?"], ["Yes, I sometimes go to the movie theater.", "Có, thỉnh thoảng mình đi xem phim ở rạp."]] },
        { step: "Step 3 · Word kinds · Loại từ", title: "Verbs, adjectives, prepositions", titleVi: "Động từ, tính từ, giới từ", formula: "verb = action · adjective + noun · preposition + place / time",
          arrows: [["walk, read, cook", "verbs", "Động từ chỉ hành động.", "Verbs show actions.", "change"],
            ["big, old, nice", "adjectives", "Tính từ mô tả danh từ: big cake.", "Adjectives describe nouns: big cake.", "change"],
            ["on, at, to", "prepositions", "Giới từ chỉ nơi chốn, thời gian, chuyển động.", "Prepositions show place, time and movement.", "change"]],
          en: "Three kinds of words make a sentence.", vi: "Ba loại từ giúp tạo thành câu.", image: img("hobby-reading"),
          examples: [["I live in a small apartment.", "Mình sống trong một căn hộ nhỏ."], ["School starts at nine o’clock.", "Trường học bắt đầu lúc chín giờ."]] },
      ], slides: [
        { step: 1, image: img("hobby-movies"), top: "Like?", build: [["[be:Do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[plain:like]", "thích"], ["[key:watching movies]?", "xem phim"]], vi: "Bạn có thích xem phim không?" },
        { step: 1, bad: "Do you like watch movies?", line: "[be:Do] [who:you] [plain:like] [key:watching] [plain:movies]?", vi: "like + -ing." },
        { step: 1, image: img("hobby-movies"), top: "Answer", pair: ["Yes, I do.", "No, I don’t."], vi: "Có. / Không.", say: "Yes, I do. No, I don't." },
        { step: 2, image: img("place-movie-theater"), top: "Ever?", build: [["[be:Do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:ever]", "có bao giờ"], ["[plain:go to the movie theater]?", "đi rạp chiếu phim"]], vi: "Bạn có bao giờ đi xem phim ở rạp không?" },
        { step: 2, image: img("place-movie-theater"), top: "How often", line: "[plain:Yes,] [who:I] [key:sometimes] [be:go] [plain:to the movie theater].", vi: "Có, thỉnh thoảng mình đi xem phim ở rạp." },
        { step: 3, image: img("hobby-reading"), top: "Three kinds", line: "[be:verb] [plain:·] [key:adjective] [plain:·] [who:preposition]", vi: "động từ · tính từ · giới từ" },
        { step: 3, top: "Find them", line: "[who:I] [be:live] [who:in] [plain:a] [key:small] [plain:apartment].", vi: "live = động từ, small = tính từ, in = giới từ" },
        { step: 2, image: img("hobby-concerts"), ask: { q: "[be:Do] [who:you] [key:ever] [plain:go to concerts]?", a: "[plain:Yes,] [who:I] [key:sometimes] [be:go] [plain:to concerts]." }, vi: "Bạn có bao giờ đi xem hòa nhạc không?", aVi: "Có, thỉnh thoảng mình đi xem hòa nhạc." },
        { step: 3, ask: { q: "[plain:The cake] [key:?] [plain:the table is great.]", a: "[plain:The cake] [who:on] [plain:the table is great.]" }, vi: "Thêm một giới từ.", aVi: "Cái bánh trên bàn rất ngon." },
      ] },
      wordkinds: {
        title: "Verbs, adjectives, prepositions", titleVi: "Động từ, tính từ, giới từ",
        kinds: [["verb", "động từ", "Verbs show actions.", "walk · read · cook"], ["adjective", "tính từ", "Adjectives describe nouns.", "big cake · old house · nice day"], ["preposition", "giới từ", "Prepositions describe place, time and movement.", "on the table · at ten o’clock · to school"]],
        /* each sentence: [word, kind] pairs; kind "" = no colour */
        sentences: [
          [["My", ""], ["aunt", ""], ["and", ""], ["uncle", ""], ["live", "verb"], ["in", "preposition"], ["a", ""], ["big", "adjective"], ["city.", ""]],
          [["Jack", ""], ["is", ""], ["riding", "verb"], ["his", ""], ["new", "adjective"], ["bike", ""], ["to", "preposition"], ["school", ""], ["today.", ""]],
          [["I", ""], ["live", "verb"], ["in", "preposition"], ["a", ""], ["small", "adjective"], ["apartment.", ""]],
          [["I", ""], ["swim", "verb"], ["in", "preposition"], ["the", ""], ["ocean", ""], ["on", "preposition"], ["sunny", "adjective"], ["days.", ""]],
          [["School", ""], ["starts", "verb"], ["at", "preposition"], ["nine", ""], ["o’clock.", ""]],
          [["The", ""], ["cake", ""], ["on", "preposition"], ["the", ""], ["table", ""], ["is", ""], ["great.", "adjective"]],
        ],
      },
      oops: { wrong: "Do you like watch movies?", right: "Do you like watching movies?", tip: "like + verb-ing: watching, playing, listening, reading, shopping.", tipVi: "like + động từ đuôi -ing: watching, playing, listening, reading, shopping." },
    },
  ];

  /* questions: 10–12 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "Where can you borrow a book?", ["library", "café", "swimming pool"], { image: img("place-library"), hint: "Books live there." });
  mc("l1-02", "1", "Where can you watch a movie?", ["movie theater", "museum", "playground"], { image: img("place-movie-theater"), hint: "A big screen and seats." });
  mc("l1-03", "1", "Where can you swim?", ["swimming pool", "sports center", "shopping mall"], { image: img("place-pool"), hint: "Water!" });
  mc("l1-04", "1", "Where can you see dinosaur bones?", ["museum", "café", "library"], { image: img("place-museum"), hint: "Max wants to go there." });
  mc("l1-05", "1", "Which place does Holly want to go to first?", ["the shopping mall", "the museum", "the playground"], { image: img("story-1"), hint: "Read panel 1." });
  mc("l1-06", "1", "What does Dad have?", ["tickets for the movie theater", "a new bike", "a book from the library"], { image: img("story-4"), hint: "Read panel 4." });
  tf("l1-07", "1", "Holly likes museums.", false, { image: img("story-3"), hint: "“I don’t like museums!”" });
  tf("l1-08", "1", "Max says they always go to the playground.", true, { image: img("story-2"), hint: "Read panel 2." });
  tf("l1-09", "1", "In the end, everyone wants to go to the movie theater.", true, { image: img("story-4"), hint: "Mom says they want the same thing now." });
  blank("l1-10", "1", "Can we go ___ the museum?", "to", [], { image: img("place-museum"), hint: "go … the museum" });
  scramble("l1-11", "1", "What do you want to do today?", { image: img("story-1"), hint: "Start with What." });

  mc("l2-01", "2", "Billy ✓✓ rides his bike to school. Billy ___ rides his bike to school.", ["always", "sometimes", "never"], { image: img("freq-always"), hint: "✓✓ = every time" });
  mc("l2-02", "2", "They ✓ watch TV. They ___ watch TV.", ["sometimes", "always", "never"], { image: img("freq-sometimes"), hint: "✓ = some days" });
  mc("l2-03", "2", "Mom ✗ listens to music. Mom ___ listens to music.", ["never", "always", "sometimes"], { image: img("freq-never"), hint: "✗ = not one time" });
  mc("l2-04", "2", "She never ___ to the shopping mall.", ["goes", "go", "going"], { image: img("place-mall"), hint: "she → goes" });
  mc("l2-05", "2", "Emma’s birthday is ___ March.", ["in", "on", "at"], { image: img("time-in-may"), hint: "Months: in." });
  mc("l2-06", "2", "I always have lunch ___ one o’clock.", ["at", "in", "on"], { image: img("time-at-eight"), hint: "Clock times: at." });
  mc("l2-07", "2", "Dad never works ___ Saturdays.", ["on", "in", "at"], { image: img("time-on-fridays"), hint: "Days: on." });
  tf("l2-08", "2", "“We go always to the playground.” is right.", false, { hint: "always goes before the verb." });
  blank("l2-09", "2", "We sometimes go to the beach ___ August.", "in", [], { hint: "August is a month." });
  blank("l2-10", "2", "You never watch TV ___ Mondays.", "on", [], { hint: "Monday is a day." });
  scramble("l2-11", "2", "We always go to the playground on Saturdays.", { image: img("place-playground"), hint: "Start with We." });
  scramble("l2-12", "2", "The children always go to bed at nine o’clock.", { hint: "Start with The children." });

  mc("l3-01", "3", "Katie: basketball ✓✓. She ___ plays basketball.", ["always", "never", "sometimes"], { image: img("act-basketball"), hint: "✓✓" });
  mc("l3-02", "3", "Katie: tennis ✗. She never ___ tennis.", ["plays", "play", "playing"], { image: img("act-tennis"), hint: "she → plays" });
  mc("l3-03", "3", "She sometimes plays soccer. She never plays tennis. … It’s ___!", ["Katie", "a ball", "soccer"], { image: img("act-soccer"), hint: "Guess the name." });
  mc("l3-04", "3", "In the song: I always ride my ___.", ["bike", "kite", "guitar"], { image: img("act-bike"), hint: "Listen to line 2." });
  mc("l3-05", "3", "In the song: I never ___ or cook.", ["shop", "swim", "sing"], { hint: "Line 8 of the song." });
  mc("l3-06", "3", "In the song: I sometimes snorkel in the ___.", ["sea", "library", "house"], { image: img("act-snorkel"), hint: "Water." });
  tf("l3-07", "3", "In the song, the child always plays a new guitar.", true, { image: img("act-guitar"), hint: "“I always play my new guitar.”" });
  tf("l3-08", "3", "In the song, the child never watches TV.", false, { hint: "“I sometimes watch TV.”" });
  blank("l3-09", "3", "Ben sometimes ___ his kite. (fly)", "flies", [], { image: img("act-kite"), hint: "fly → flies" });
  scramble("l3-10", "3", "She always plays basketball.", { image: img("act-basketball"), hint: "Start with She." });

  mc("l4-01", "4", "Which word has ow?", ["clown", "house", "mouse"], { image: img("ph-clown"), hint: "c-l-o-w-n" });
  mc("l4-02", "4", "Which word has ou?", ["round", "cow", "flower"], { image: img("ph-round"), hint: "r-o-u-n-d" });
  mc("l4-03", "4", "Odd one out: cow, house, flower", ["house", "cow", "flower"], { hint: "Two words have ow." });
  mc("l4-04", "4", "Odd one out: clown, cow, round", ["round", "clown", "cow"], { hint: "Two words have ow." });
  mc("l4-05", "4", "Odd one out: flower, house, mouse", ["flower", "house", "mouse"], { hint: "Two words have ou." });
  mc("l4-06", "4", "Odd one out: house, round, clown", ["clown", "house", "round"], { hint: "Two words have ou." });
  mc("l4-07", "4", "The clown is scared of a ___!", ["mouse", "cow", "flower"], { image: img("chant"), hint: "The last line of the chant." });
  tf("l4-08", "4", "The clown has two shoes.", false, { image: img("chant"), hint: "“But only one shoe.”" });
  blank("l4-09", "4", "cl___d (a white one in the sky)", "ou", [], { image: img("ph-cloud"), hint: "ow or ou?" });
  blank("l4-10", "4", "br___n (a color)", "ow", [], { image: img("ph-brown"), hint: "ow or ou?" });

  mc("l5-01", "5", "What kind of movie is Monsters University?", ["a comedy movie", "a scary movie", "a sports movie"], { image: img("review-dvd"), hint: "Read the first sentence." });
  mc("l5-02", "5", "Where can you watch the movie now?", ["on DVD", "at the theater", "at a concert"], { image: img("review-dvd"), hint: "“now you can watch it on …”" });
  mc("l5-03", "5", "Who plays the monsters’ voices?", ["real actors", "real monsters", "children"], { hint: "Read paragraph 2." });
  mc("l5-04", "5", "What does Mike want to be?", ["a scary monster", "a singer", "a teacher"], { image: img("review-monsters"), hint: "“when he grows up”" });
  mc("l5-05", "5", "Who wrote the review?", ["Carl", "Mike", "Sulley"], { hint: "Look at the end." });
  tf("l5-06", "5", "The monsters work in a theater.", false, { hint: "They work at Monsters Inc." });
  tf("l5-07", "5", "Sulley is very good at scaring people.", true, { image: img("review-monsters"), hint: "Read paragraph 4." });
  tf("l5-08", "5", "The monsters are good singers.", false, { image: img("show-singer"), hint: "“The monsters are terrible singers.”" });
  tf("l5-09", "5", "Mike and Sulley are friends at the end.", true, { hint: "“Now Mike and Sulley are friends.”" });
  mc("l5-10", "5", "A person who sings is a ___.", ["singer", "actor", "theater"], { image: img("show-singer"), hint: "sing + er" });
  mc("l5-11", "5", "We watch a ___ at the theater.", ["play", "singer", "concert"], { image: img("show-play"), hint: "Actors are in it." });

  mc("l6-01", "6", "Do you like ___ movies?", ["watching", "watch", "watches"], { image: img("hobby-movies"), hint: "like + -ing" });
  mc("l6-02", "6", "Do you ___ go to concerts?", ["ever", "like", "are"], { image: img("hobby-concerts"), hint: "“at any time”" });
  mc("l6-03", "6", "Do you like reading? — Yes, I ___.", ["do", "like", "am"], { image: img("hobby-reading"), hint: "Short answer." });
  mc("l6-04", "6", "Which word is a verb? “I live in a small apartment.”", ["live", "small", "in"], { hint: "A verb shows an action." });
  mc("l6-05", "6", "Which word is an adjective? “Jack is riding his new bike.”", ["new", "riding", "bike"], { hint: "It describes the bike." });
  mc("l6-06", "6", "Which word is a preposition? “School starts at nine o’clock.”", ["at", "starts", "School"], { hint: "It shows time." });
  mc("l6-07", "6", "I like shopping. I sometimes go to the ___.", ["shopping mall", "swimming pool", "museum"], { image: img("hobby-shopping"), hint: "Where are the shops?" });
  tf("l6-08", "6", "“Do you like watch movies?” is right.", false, { hint: "like + watching" });
  tf("l6-09", "6", "In “The cake on the table is great,” on is a preposition.", true, { hint: "on shows a place." });
  scramble("l6-10", "6", "Do you ever go to the movie theater?", { image: img("place-movie-theater"), hint: "Start with Do." });
  scramble("l6-11", "6", "I sometimes go to the library.", { image: img("place-library"), hint: "Start with I." });

  mc("mx-01", "mix", "I like reading, so I sometimes go to the ___.", ["library", "swimming pool", "café"], { image: img("place-library"), hint: "Books." });
  mc("mx-02", "mix", "Holly ___ likes museums.", ["never", "always", "sometimes"], { image: img("story-3"), hint: "“I don’t like museums!”" });
  mc("mx-03", "mix", "My birthday is ___ May.", ["in", "on", "at"], { hint: "a month" });
  tf("mx-04", "mix", "cow and house have the same sound.", true, { hint: "ow and ou: /aʊ/" });
  blank("mx-05", "mix", "Mike ___ to be a scary monster. (want)", "wants", [], { image: img("review-monsters"), hint: "Mike → wants" });
  scramble("mx-06", "mix", "Can we go to the playground?", { image: img("place-playground"), hint: "Start with Can." });

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve windows of Main Street at night: [lesson, word index] */
  const lightWords = [["1", 0], ["1", 1], ["1", 2], ["1", 4], ["1", 5], ["1", 7], ["3", 0], ["3", 7], ["4", 4], ["5", 2], ["5", 3], ["6", 3]];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit7-cardboard-street", title: "Cardboard Main Street", titleWords: ["Cardboard", "Main Street"], course: "Family and Friends 3, Unit 7", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "Max and Holly’s cardboard model of Main Street on the living-room floor: every lesson is one box building on the street, cut from kraft card, with masking tape and felt-tip windows",
      navigation: "the model street itself: a row of box buildings on a felt-tip kerb, each with its own roof shape and a row of little windows that turn yellow as its words are heard, then the night street, the ticket booth and the playground",
      signature: "word cards are cardboard doors that swing open once heard; how-often words drawn as a week strip of seven tick boxes; in the big review each right answer switches on a window light along Main Street at dusk",
      fonts: ["Sigmar", "Comfortaa", "Patrick Hand"],
      palette: ["#34401b", "#d7b98a", "#c6e04a", "#1f7a74", "#f7a8c4", "#2b59c3", "#f3e7d3"],
      motifs: ["green cutting mat", "corrugated kraft card", "masking tape", "felt-tip lines", "paper awnings", "lit windows"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A cardboard model of a little town street on a living-room floor: box buildings for a café, a library, a museum, a movie theater and a swimming pool, with four children kneeling beside it", line: "Build Main Street, visit every place, and choose where to go!", lineVi: "Dựng phố chính, ghé thăm từng nơi và chọn chỗ đi chơi!", start: "Walk down Main Street", focus: "55% 55%" },
    guide: { name: "Max", image: img("max"), alt: "Max holding a little cardboard movie theater", hello: "Hi, I’m Max! We made our town out of boxes. Come and visit!", helloVi: "Chào, mình là Max! Bọn mình làm cả thị trấn bằng hộp giấy. Vào thăm nhé!" },
    lessons,
    final: {
      intro: "It’s getting dark on Main Street. Answer a question to switch on a light in each window.",
      introVi: "Phố chính đang tối dần. Trả lời đúng để bật đèn từng ô cửa sổ.",
      summary: [
        { lesson: "Places in town", lessonVi: "Các địa điểm", cue: "Can we go to the museum?", cueVi: "Mình đi bảo tàng được không?", reply: "I don’t like museums! Can we go to the movie theater?", replyVi: "Mình không thích bảo tàng! Mình đi xem phim được không?", key: "Can we go to + the + place?", keyVi: "Can we go to + nơi chốn?" },
        { lesson: "Always, sometimes, never", lessonVi: "Luôn luôn, thỉnh thoảng, không bao giờ", cue: "Do you go to the playground?", cueVi: "Bạn có đi sân chơi không?", reply: "We always go to the playground on Saturdays.", replyVi: "Thứ Bảy nào chúng mình cũng đi sân chơi.", key: "always / sometimes / never + verb · in / on / at", keyVi: "tần suất + động từ · in / on / at" },
        { lesson: "Come and play with me!", lessonVi: "Đến chơi với mình nhé!", cue: "What does Katie play?", cueVi: "Katie chơi gì?", reply: "She always plays basketball. She never plays tennis.", replyVi: "Lúc nào bạn ấy cũng chơi bóng rổ. Bạn ấy không bao giờ chơi quần vợt.", key: "she + always + verb-s", keyVi: "she + tần suất + động từ thêm s" },
        { lesson: "The clown’s house", lessonVi: "Ngôi nhà của chú hề", cue: "cow, clown, house, mouse", cueVi: "con bò, chú hề, ngôi nhà, con chuột", reply: "ow and ou say the same sound.", replyVi: "ow và ou đọc giống nhau.", key: "ow · ou = /aʊ/", keyVi: "ow · ou = /aʊ/" },
        { lesson: "Performances", lessonVi: "Các buổi biểu diễn", cue: "Is the movie funny?", cueVi: "Bộ phim có buồn cười không?", reply: "Yes, it is. Monsters University is very funny. Don’t miss it!", replyVi: "Có. Monsters University rất buồn cười. Đừng bỏ lỡ nhé!", key: "It’s a + kind + movie · It’s very + adjective", keyVi: "It’s a + loại phim · It’s very + tính từ" },
        { lesson: "Do you ever go?", lessonVi: "Bạn có bao giờ đi không?", cue: "Do you ever go to concerts?", cueVi: "Bạn có bao giờ đi xem hòa nhạc không?", reply: "Yes, I sometimes go to concerts.", replyVi: "Có, thỉnh thoảng mình đi xem hòa nhạc.", key: "Do you like + verb-ing? · Do you ever go to …?", keyVi: "Do you like + -ing? · Do you ever go to …?" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "lights",
      items: lightWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} windows lit", boardVi: "Đã bật đèn {n}/{total} ô cửa sổ",
      got: "A light is on! {word}", gotVi: "Đèn đã sáng: {vi}!",
      all: "Main Street is lit up! Time for the movie theater!", allVi: "Phố chính đã sáng đèn! Đi xem phim thôi!",
      some: "Keep going: some windows are still dark.", someVi: "Tiếp tục nào: còn vài ô cửa tối.",
      again: "Turn the lights off and play again", againVi: "Tắt đèn và chơi lại",
      how: "Answer the question. A right answer lights the next window.",
      finish: "Main Street is lit up!", cheerAll: "What a bright street!", cheerSome: "Nice work!",
    },
    questions: Q,
  };
})();
