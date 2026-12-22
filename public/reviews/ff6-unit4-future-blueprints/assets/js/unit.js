/* Future Blueprints, Family and Friends 6 Unit 4 “Transportation of the future!” (Student Book pages 38–45).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/blueprint.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (way = land, water or air) */
  /* extras may hold zoom: [x %, y %, scale], where the presentation’s close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#1c4f8f", accent1: "#ff7a45", accent2: "#1787c4", accent3: "#ffd44d", accent4: "#2f8f68", paper: "#eef4fa", ink: "#10233f" };

  const story = {
    title: "The competition", titleVi: "Cuộc thi", right: ["Mr. Martin", "Kate"],
    panels: [
      { image: img("story-1"), alt: "Fin brings a visitor, Mr. Martin from the Museum of Inventions, into the club room", lines: [
        ["Fin", "Hello, everyone. Mr. Martin is from the Museum of Inventions. He’d like to talk to you about a competition for local clubs and schools.", "Chào các em. Ông Martin đến từ Bảo tàng Phát minh. Ông muốn nói với các em về một cuộc thi cho các câu lạc bộ và trường học ở địa phương."]] },
      { image: img("story-2"), alt: "Mr. Martin smiles and talks to the children", lines: [
        ["Mr. Martin", "Hello! Fin told me you’re very good at competitions! Well, our competition is about transportation.", "Chào các em! Thầy Fin nói các em thi rất giỏi! Cuộc thi của chúng tôi nói về phương tiện giao thông."]] },
      { image: img("story-3"), alt: "Mr. Martin explains; Libby puts up her hand to ask a question", lines: [
        ["Mr. Martin", "We want you to draw a form of transportation for the future.", "Chúng tôi muốn các em vẽ một phương tiện giao thông của tương lai."],
        ["Libby", "How long do we have?", "Chúng em có bao lâu ạ?"],
        ["Mr. Martin", "You have two weeks.", "Các em có hai tuần."]] },
      { image: img("story-4"), alt: "Mr. Martin shows a poster of a hot-air balloon; Tom is excited", lines: [
        ["Ed", "What’s the first prize?", "Giải nhất là gì ạ?"],
        ["Mr. Martin", "It’s a ride in a hot-air balloon.", "Là một chuyến bay bằng khinh khí cầu."],
        ["Tom", "Wow! Fantastic!", "Ồ! Tuyệt quá!"]] },
      { image: img("story-5"), alt: "Later, the friends sit round a table with paper and pencils and share ideas", lines: [
        ["Tom", "How about a car that travels at a thousand kilometers an hour?", "Hay là một chiếc ô tô chạy một nghìn ki-lô-mét một giờ?"],
        ["Ed", "Or a motorcycle that doesn’t need gas?", "Hoặc một chiếc xe máy không cần xăng?"],
        ["Kate", "Or a truck that can travel on water?", "Hoặc một chiếc xe tải chạy được trên mặt nước?"]] },
      { image: img("story-6"), alt: "Libby looks unsure; Tom points at the clock and wants to hurry", lines: [
        ["Libby", "I’m not sure. Maybe we should look around the Museum of Inventions.", "Mình không chắc. Có lẽ chúng ta nên đi tham quan Bảo tàng Phát minh."],
        ["Tom", "Good idea! But we’ll have to hurry. We only have two weeks and I really want to win that trip!", "Ý hay đấy! Nhưng chúng ta phải nhanh lên. Chỉ có hai tuần thôi và mình rất muốn thắng chuyến bay đó!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 38) ---------- */
    {
      id: "1", title: "The competition", titleVi: "Cuộc thi", sub: "What do the friends have to draw?", subVi: "Các bạn phải vẽ gì?",
      stop: img("story-4"), page: 38,
      words: [
        w("a competition", "cuộc thi", "story-1", "He’d like to talk to you about a competition.", "Ông ấy muốn nói với các em về một cuộc thi.", { scene: true }),
        w("transportation", "phương tiện giao thông", "story-2", "Our competition is about transportation.", "Cuộc thi của chúng tôi nói về phương tiện giao thông.", { scene: true }),
        w("How long do we have?", "Chúng ta có bao lâu?", "story-3", "How long do we have? You have two weeks.", "Chúng em có bao lâu? Các em có hai tuần.", { scene: true }),
        w("the first prize", "giải nhất", "story-4", "The first prize is a ride in a hot-air balloon.", "Giải nhất là một chuyến bay bằng khinh khí cầu.", { scene: true }),
        w("How about …?", "Hay là …?", "story-5", "How about a car that travels at a thousand kilometers an hour?", "Hay là một chiếc ô tô chạy một nghìn ki-lô-mét một giờ?", { scene: true }),
        w("Maybe we should …", "Có lẽ chúng ta nên …", "story-6", "Maybe we should look around the Museum of Inventions.", "Có lẽ chúng ta nên đi tham quan Bảo tàng Phát minh.", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Want · Muốn", title: "Say what someone wants, politely", titleVi: "Nói ai đó muốn gì (lịch sự)", formula: "He’d like + to + verb",
          arrows: [["He’d like talk to you.", "He’d like to talk to you.", "Sau ’d like cần có to.", "After ’d like, put to.", "fix"],
            ["He’d", "He would", "He’d = He would.", "He’d is short for He would.", "change"]],
          en: "He’d like to means he wants to, politely.", vi: "He’d like to nghĩa là ông ấy muốn (lịch sự).", image: img("story-1"),
          examples: [["He’d like to talk to you about a competition.", "Ông ấy muốn nói với các em về một cuộc thi."]] },
        { step: "Step 2 · How long? · Bao lâu?", title: "Ask how much time", titleVi: "Hỏi có bao nhiêu thời gian", formula: "How long + do we have? → You have + time",
          arrows: [["How long we have?", "How long do we have?", "Câu hỏi cần do.", "A question needs do.", "fix"],
            ["two weeks", "You have two weeks.", "Trả lời bằng câu đầy đủ.", "Answer with a full sentence.", "change"]],
          en: "How long? asks about time.", vi: "How long? hỏi về thời gian.", image: img("story-3"),
          examples: [["How long do we have?", "Chúng em có bao lâu ạ?"], ["You have two weeks.", "Các em có hai tuần."]] },
        { step: "Step 3 · Idea · Ý tưởng", title: "Give an idea", titleVi: "Đưa ra ý tưởng", formula: "How about + a + noun + that + verb?",
          arrows: [["How about a car that travel fast?", "How about a car that travels fast?", "a car … that → travels (thêm s).", "One car: travels, with s.", "fix"],
            ["A truck. It travels on water.", "Or a truck that can travel on water?", "Dùng that để nối hai ý.", "Use that to join the ideas.", "change"]],
          en: "How about …? gives an idea. that tells what it does.", vi: "How about …? đưa ra ý tưởng. that cho biết nó làm gì.", image: img("story-5"),
          examples: [["How about a car that travels at a thousand kilometers an hour?", "Hay là một chiếc ô tô chạy một nghìn ki-lô-mét một giờ?"], ["Or a motorcycle that doesn’t need gas?", "Hoặc một chiếc xe máy không cần xăng?"]] },
        { step: "Step 4 · Should · Nên", title: "Say what we should do", titleVi: "Nói chúng ta nên làm gì", formula: "Maybe + we + should + verb",
          arrows: [["Maybe we should to look around.", "Maybe we should look around.", "Sau should: động từ nguyên mẫu, không có to.", "After should, use the base verb, no to.", "fix"]],
          en: "Maybe we should … is a kind way to say a plan.", vi: "Maybe we should … là cách nói nhẹ nhàng một đề xuất.", image: img("story-6"),
          examples: [["Maybe we should look around the Museum of Inventions.", "Có lẽ chúng ta nên đi tham quan Bảo tàng Phát minh."], ["We’ll have to hurry.", "Chúng ta phải nhanh lên."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "He’d like to …", build: [["[who:He|be:’d like]", "ông ấy muốn"], ["[key:to talk]", "nói"], ["[plain:to you]", "với các em"], ["[plain:about a competition].", "về một cuộc thi"]], vi: "Ông ấy muốn nói với các em về một cuộc thi." },
        { step: 1, bad: "He’d like talk to you.", line: "[who:He|be:’d like] [key:to talk] [plain:to you].", vi: "’d like + to + động từ." },
        { step: 2, image: img("story-3"), top: "How long?", build: [["[ask:How long]", "bao lâu"], ["[be:do]", "(trợ động từ)"], ["[who:we]", "chúng em"], ["[key:have]?", "có"]], vi: "Chúng em có bao lâu ạ?" },
        { step: 2, image: img("story-3"), top: "Two weeks", line: "[who:You] [be:have] [key:two weeks].", vi: "Các em có hai tuần." },
        { step: 3, image: img("story-5"), top: "An idea", build: [["[ask:How about]", "hay là"], ["[plain:a car]", "một chiếc ô tô"], ["[key:that]", "mà"], ["[be:travels] [plain:very fast]?", "chạy rất nhanh"]], vi: "Hay là một chiếc ô tô chạy rất nhanh?" },
        { step: 3, bad: "How about a car that travel fast?", line: "[ask:How about] [plain:a car] [key:that] [be:travels] [plain:fast]?", vi: "a car → travels (thêm s)." },
        { step: 4, image: img("story-6"), top: "Maybe …", build: [["[plain:Maybe]", "có lẽ"], ["[who:we]", "chúng ta"], ["[be:should]", "nên"], ["[key:look around] [plain:the museum].", "tham quan bảo tàng"]], vi: "Có lẽ chúng ta nên tham quan bảo tàng." },
        { step: 4, bad: "Maybe we should to look around.", line: "[plain:Maybe] [who:we] [be:should] [key:look around].", vi: "should + động từ nguyên mẫu." },
        { step: 2, image: img("story-4"), ask: { q: "[ask:What’s] [key:the first prize]?", a: "[who:It|be:’s] [plain:a ride in a] [key:hot-air balloon]." }, vi: "Giải nhất là gì?", aVi: "Là một chuyến bay bằng khinh khí cầu." },
        { step: 3, image: img("story-5"), ask: { q: "[ask:How about] [plain:a truck …] [plain:(travel on water)]", a: "[ask:How about] [plain:a truck] [key:that] [be:can travel] [plain:on water]?" }, vi: "Nói ý tưởng của Kate.", aVi: "Hay là một chiếc xe tải chạy được trên mặt nước?" },
      ] },
      story,
      oops: { right: "Draw it, then check it!", rightVi: "Vẽ ra rồi kiểm tra lại!", tip: "The friends have two weeks to draw a form of transportation for the future.", tipVi: "Các bạn có hai tuần để vẽ một phương tiện giao thông của tương lai." },
    },

    /* ---------- Lesson 2 · Words (page 39) ---------- */
    {
      id: "2", title: "Ways to travel", titleVi: "Các phương tiện", sub: "Eight kinds of transportation, and phrasal verbs with look", subVi: "Tám phương tiện, và cụm động từ với look",
      stop: img("hot-air-balloon"), page: 39, cols: 4,
      words: [
        w("hot-air balloon", "khinh khí cầu", "hot-air-balloon", "A hot-air balloon is a very big, round, light object full of hot gas that carries people through the air.", "Khinh khí cầu là một vật rất to, tròn, nhẹ, chứa đầy khí nóng, chở người bay trên không.", { way: "air" }),
        w("helicopter", "máy bay trực thăng", "helicopter", "A helicopter is a flying vehicle with no wings, but with two long, thin parts on top that turn around very fast.", "Trực thăng là phương tiện bay không có cánh, nhưng có hai cánh quạt dài, mỏng ở trên quay rất nhanh.", { way: "air" }),
        w("submarine", "tàu ngầm", "submarine", "A submarine is a type of closed boat that travels under the water.", "Tàu ngầm là một loại tàu kín đi dưới nước.", { way: "water" }),
        w("yacht", "du thuyền buồm", "yacht", "A yacht is a boat with a sail, often used for racing.", "Du thuyền buồm là thuyền có buồm, thường dùng để đua.", { way: "water" }),
        w("bus", "xe buýt", "bus", "A bus is a motor vehicle that travels long distances.", "Xe buýt là xe có động cơ đi được quãng đường dài.", { way: "land" }),
        w("barge", "sà lan", "barge", "A barge is a type of long, flat boat used in the past to carry things along canals and rivers.", "Sà lan là loại thuyền dài, đáy phẳng, ngày xưa dùng để chở hàng trên kênh và sông.", { way: "water" }),
        w("truck", "xe tải", "truck", "A truck is a big, strong motor vehicle used for carrying things by road.", "Xe tải là xe to, khỏe, dùng để chở hàng trên đường bộ.", { way: "land" }),
        w("motorcycle", "xe máy", "motorcycle", "A motorcycle is a motor vehicle with two wheels, that one or two people can ride on.", "Xe máy là xe có động cơ, hai bánh, một hoặc hai người ngồi được.", { way: "land" }),
      ],
      phrasal: [
        { word: "look after", vi: "trông nom, chăm sóc", image: img("look-after"), means: "to stay with someone and make sure they are safe", meansVi: "ở cùng ai đó và giữ cho họ an toàn",
          model: "I can’t go out this evening because I’m looking after my little brother.", modelVi: "Tối nay mình không đi chơi được vì mình phải trông em trai." },
        { word: "look around", vi: "đi xem quanh, tham quan", image: img("look-around"), means: "to walk around a place looking at things", meansVi: "đi quanh một nơi để ngắm mọi thứ",
          model: "My parents looked around the museum this morning.", modelVi: "Sáng nay bố mẹ mình đi tham quan bảo tàng." },
        { word: "look forward to", vi: "mong chờ", image: img("look-forward"), means: "to feel excited about something that is going to happen in the future", meansVi: "háo hức chờ một điều sắp xảy ra",
          model: "I’m really looking forward to my birthday party tomorrow!", modelVi: "Mình rất mong đến bữa tiệc sinh nhật ngày mai!" },
        { word: "look up", vi: "tra (từ)", image: img("look-up"), means: "to find a word in a book or on a computer to learn its meaning", meansVi: "tìm một từ trong sách hoặc trên máy tính để biết nghĩa",
          model: "Can you look up this word in your dictionary, please?", modelVi: "Bạn tra từ này trong từ điển giúp mình nhé?" },
      ],
      grammar: { title: "Words that explain", titleVi: "Từ để giải thích", steps: [
        { step: "Step 1 · that · Mà", title: "Explain a word with that", titleVi: "Giải thích một từ với that", formula: "a + noun + that + verb",
          arrows: [["A submarine is a boat. It travels under the water.", "A submarine is a boat that travels under the water.", "Dùng that để nối hai câu.", "Use that to join the two sentences.", "change"],
            ["a boat that travel under the water", "a boat that travels under the water", "a boat → travels (thêm s).", "One boat: travels, with s.", "fix"]],
          en: "A definition says what kind of thing it is, then what it does.", vi: "Định nghĩa nói đó là loại gì, rồi nó làm gì.", images: [img("submarine"), img("hot-air-balloon")],
          examples: [["A submarine is a type of closed boat that travels under the water.", "Tàu ngầm là một loại tàu kín đi dưới nước."], ["A bus is a motor vehicle that travels long distances.", "Xe buýt là xe có động cơ đi được quãng đường dài."]] },
        { step: "Step 2 · look after · Trông nom", title: "look after someone", titleVi: "look after + người", formula: "be + looking after + someone",
          arrows: [["I’m looking my little brother.", "I’m looking after my little brother.", "Trông nom ai → look after.", "To keep someone safe: look after.", "fix"]],
          en: "look after = keep someone safe.", vi: "look after = trông nom, giữ ai đó an toàn.", image: img("look-after"),
          examples: [["I’m looking after my little brother.", "Mình đang trông em trai."]] },
        { step: "Step 3 · look up / around · Tra / Tham quan", title: "look up and look around", titleVi: "look up và look around", formula: "look up + a word · look around + a place",
          arrows: [["Can you look this word in your dictionary?", "Can you look up this word in your dictionary?", "Tra từ → look up.", "To find a word: look up.", "fix"],
            ["My parents looked the museum.", "My parents looked around the museum.", "Đi xem quanh một nơi → look around.", "To walk around a place: look around.", "fix"]],
          en: "look up a word; look around a place.", vi: "look up một từ; look around một nơi.", images: [img("look-up"), img("look-around")],
          examples: [["Can you look up this word in your dictionary, please?", "Bạn tra từ này trong từ điển giúp mình nhé?"], ["My parents looked around the museum this morning.", "Sáng nay bố mẹ mình đi tham quan bảo tàng."]] },
        { step: "Step 4 · look forward to · Mong chờ", title: "look forward to", titleVi: "look forward to", formula: "be + looking forward to + something",
          arrows: [["I’m looking forward my party.", "I’m looking forward to my party.", "Đừng quên to.", "Don’t forget to.", "fix"]],
          en: "look forward to = feel excited about the future.", vi: "look forward to = háo hức chờ điều sắp tới.", image: img("look-forward"),
          examples: [["I’m really looking forward to my birthday party tomorrow!", "Mình rất mong đến bữa tiệc sinh nhật ngày mai!"]] },
      ], slides: [
        { step: 1, image: img("submarine"), top: "What is it?", build: [["[who:A submarine]", "tàu ngầm"], ["[be:is]", "là"], ["[plain:a type of closed boat]", "một loại tàu kín"], ["[key:that]", "mà"], ["[be:travels] [plain:under the water].", "đi dưới nước"]], vi: "Tàu ngầm là một loại tàu kín đi dưới nước." },
        { step: 1, image: img("yacht"), top: "A yacht", line: "[plain:a boat] [key:with a sail]", vi: "thuyền có buồm" },
        { step: 1, bad: "a boat that travel under the water", line: "[plain:a boat] [key:that] [be:travels] [plain:under the water]", vi: "a boat → travels." },
        { step: 2, image: img("look-after"), top: "look after", build: [["[who:I|be:’m]", "mình đang"], ["[key:looking after]", "trông nom"], ["[plain:my little brother].", "em trai"]], vi: "Mình đang trông em trai." },
        { step: 3, image: img("look-up"), top: "look up", line: "[be:Can] [who:you] [key:look up] [plain:this word]?", vi: "Bạn tra từ này giúp mình nhé?" },
        { step: 3, image: img("look-around"), top: "look around", line: "[who:My parents] [key:looked around] [plain:the museum].", vi: "Bố mẹ mình đi tham quan bảo tàng." },
        { step: 4, image: img("look-forward"), top: "look forward to", build: [["[who:I|be:’m]", "mình đang"], ["[key:looking forward to]", "mong chờ"], ["[plain:my birthday party]!", "bữa tiệc sinh nhật"]], vi: "Mình rất mong đến bữa tiệc sinh nhật!" },
        { step: 4, bad: "I’m looking forward my party.", line: "[who:I|be:’m] [key:looking forward to] [plain:my party].", vi: "look forward + to." },
        { step: 1, image: img("helicopter"), ask: { q: "[plain:a flying vehicle with no wings …] [key:?]", a: "[key:a helicopter]" }, vi: "Đó là phương tiện gì?", aVi: "máy bay trực thăng" },
        { step: 3, image: img("look-around"), ask: { q: "[plain:My parents looked] [key:…] [plain:the museum.]", a: "[plain:My parents looked] [key:around] [plain:the museum.]" }, vi: "Điền từ còn thiếu.", aVi: "Bố mẹ mình đi tham quan bảo tàng." },
      ] },
      oops: { wrong: "I’m looking forward my party.", right: "I’m looking forward to my party.", tip: "look forward to: don’t forget to.", tipVi: "look forward to: đừng quên to." },
    },

    /* ---------- Lesson 3 · Present perfect progressive: still happening (page 40) ---------- */
    {
      id: "3", title: "Lions on the runway", titleVi: "Sư tử trên đường băng", sub: "have been + -ing with for and since", subVi: "Thì hiện tại hoàn thành tiếp diễn với for và since",
      stop: img("lions-runway"), page: 40,
      words: [
        w("lions on the runway", "sư tử trên đường băng", "lions-runway", "The lions have been lying on the runway since 9:00 a.m.", "Đàn sư tử đã nằm trên đường băng từ 9 giờ sáng."),
        w("passengers", "hành khách", "passengers", "Passengers have been waiting for five hours!", "Hành khách đã chờ suốt năm tiếng!"),
        w("make a cake", "làm bánh", "make-cake", "She’s been making a cake all morning.", "Cô ấy đã làm bánh cả buổi sáng."),
        w("play the piano", "chơi đàn piano", "play-piano", "He’s been playing the piano all afternoon.", "Cậu ấy đã chơi piano cả buổi chiều."),
        w("talk on the phone", "nói chuyện điện thoại", "talk-phone", "She’s been talking on the phone for three hours.", "Cô ấy đã nói chuyện điện thoại suốt ba tiếng."),
        w("sleep", "ngủ", "sleep", "The baby has been sleeping since 12:00 p.m.", "Em bé đã ngủ từ 12 giờ trưa."),
      ],
      report: {
        title: "News just in!", titleVi: "Tin nóng!", source: "Student Book page 40 (track 36)", image: img("lions-runway"), alt: "A group of lions lies in the sun on an airport runway while planes wait",
        lines: [
          ["News just in! There is a group of lions lying on the runway at a small airport in South Africa.", "Tin nóng! Có một đàn sư tử đang nằm trên đường băng ở một sân bay nhỏ tại Nam Phi."],
          ["Planes can’t leave because the lions are in the way!", "Máy bay không cất cánh được vì đàn sư tử chắn đường!"],
          ["The lions have been lying there since 9:00 a.m., but no one wants to move them!", "Đàn sư tử đã nằm đó từ 9 giờ sáng, nhưng không ai dám đuổi chúng đi!"],
          ["Passengers have been waiting for five hours!", "Hành khách đã chờ suốt năm tiếng!"],
          ["The manager of the airport says that it is too dangerous to move the lions. He thinks they are enjoying the sun and will move when the sun goes down. Until then, everyone must wait!", "Quản lý sân bay nói rằng đuổi sư tử đi thì quá nguy hiểm. Ông nghĩ chúng đang tắm nắng và sẽ đi khi mặt trời lặn. Đến lúc đó, mọi người phải chờ!"],
        ],
      },
      grammar: { title: "Present perfect progressive", titleVi: "Thì hiện tại hoàn thành tiếp diễn", steps: [
        { step: "Step 1 · Still · Vẫn đang", title: "Started before, still going on", titleVi: "Bắt đầu trước đây, vẫn đang tiếp diễn", formula: "have / has + been + verb-ing",
          arrows: [["The lions are lying there.", "The lions have been lying there since 9:00 a.m.", "Bắt đầu từ trước và vẫn đang diễn ra → have been + -ing.", "Started before and still happening: have been + -ing.", "change"],
            ["The lions have lying there.", "The lions have been lying there.", "Đừng quên been.", "Don’t forget been.", "fix"]],
          en: "Use it for an action that started in the past and is still happening.", vi: "Dùng cho việc bắt đầu trong quá khứ và vẫn đang diễn ra.", image: img("lions-runway"),
          examples: [["The lions have been lying there since 9:00 a.m.", "Đàn sư tử đã nằm đó từ 9 giờ sáng."]] },
        { step: "Step 2 · since · Từ khi", title: "since + a starting time", titleVi: "since + mốc thời gian", formula: "have / has + been + verb-ing + since + time",
          arrows: [["They have been swimming for twelve o’clock.", "They have been swimming since twelve o’clock.", "Mốc giờ → since.", "A clock time takes since.", "fix"]],
          en: "since + when it started.", vi: "since + lúc bắt đầu.", image: img("sleep"),
          examples: [["We have been watching the movie since eight o’clock.", "Chúng mình đã xem phim từ tám giờ."], ["The baby has been sleeping since 12:00 p.m.", "Em bé đã ngủ từ 12 giờ trưa."]] },
        { step: "Step 3 · for · Trong", title: "for + how long", titleVi: "for + khoảng thời gian", formula: "have / has + been + verb-ing + for + how long",
          arrows: [["Passengers have been waiting since five hours.", "Passengers have been waiting for five hours.", "Khoảng thời gian → for.", "A length of time takes for.", "fix"]],
          en: "for + how long it has gone on.", vi: "for + đã kéo dài bao lâu.", image: img("passengers"),
          examples: [["Passengers have been waiting for five hours!", "Hành khách đã chờ suốt năm tiếng!"], ["Tim has been running for an hour now.", "Tim đã chạy được một tiếng rồi."]] },
        { step: "Step 4 · all · Cả", title: "all morning, all day, all week", titleVi: "cả buổi sáng, cả ngày, cả tuần", formula: "have / has + been + verb-ing + all + morning / day / week",
          arrows: [["She’s been making a cake all the morning.", "She’s been making a cake all morning.", "Nói all morning, không có the.", "Say all morning, no the.", "fix"],
            ["She’s", "She has", "She’s been = She has been.", "She’s been means She has been.", "change"]],
          en: "all morning means the whole morning.", vi: "all morning nghĩa là cả buổi sáng.", image: img("make-cake"),
          examples: [["We’ve been doing our homework all morning.", "Chúng mình đã làm bài tập cả buổi sáng."], ["Jenny has been cleaning her room all morning.", "Jenny đã dọn phòng cả buổi sáng."]] },
      ], slides: [
        { step: 1, image: img("lions-runway"), top: "Still there", build: [["[who:The lions]", "đàn sư tử"], ["[be:have been]", "đã (và vẫn)"], ["[key:lying]", "nằm"], ["[plain:there since 9:00 a.m.]", "ở đó từ 9 giờ sáng"]], vi: "Đàn sư tử đã nằm đó từ 9 giờ sáng." },
        { step: 1, top: "The pattern", line: "[be:have / has] [be:been] [key:verb + ing]", vi: "have / has + been + động từ -ing" },
        { step: 1, bad: "The lions have lying there.", line: "[who:The lions] [be:have been] [key:lying] [plain:there].", vi: "Đừng quên been." },
        { step: 2, image: img("sleep"), top: "since", build: [["[who:The baby]", "em bé"], ["[be:has been]", "đã"], ["[key:sleeping]", "ngủ"], ["[ask:since] [plain:12:00 p.m.]", "từ 12 giờ trưa"]], vi: "Em bé đã ngủ từ 12 giờ trưa." },
        { step: 3, image: img("passengers"), top: "for", build: [["[who:Passengers]", "hành khách"], ["[be:have been]", "đã"], ["[key:waiting]", "chờ"], ["[ask:for] [plain:five hours]!", "suốt năm tiếng"]], vi: "Hành khách đã chờ suốt năm tiếng!" },
        { step: 3, bad: "Passengers have been waiting since five hours.", line: "[who:Passengers] [be:have been] [key:waiting] [ask:for] [plain:five hours].", vi: "Khoảng thời gian → for." },
        { step: 4, image: img("make-cake"), top: "all morning", build: [["[who:She|be:’s been]", "cô ấy đã"], ["[key:making]", "làm"], ["[plain:a cake]", "bánh"], ["[ask:all morning].", "cả buổi sáng"]], vi: "Cô ấy đã làm bánh cả buổi sáng." },
        { step: 4, pair: ["She’s been", "She has been"], vi: "She’s = She has", say: "She’s been. She has been." },
        { step: 3, image: img("talk-phone"), ask: { q: "[plain:talk on the phone] [ask:three hours]", a: "[who:She|be:’s been] [key:talking] [plain:on the phone] [ask:for] [plain:three hours]." }, vi: "Nói câu với for.", aVi: "Cô ấy đã nói chuyện điện thoại suốt ba tiếng." },
        { step: 2, image: img("play-tennis"), ask: { q: "[plain:play tennis] [ask:one o’clock]", a: "[who:They|be:’ve been] [key:playing] [plain:tennis] [ask:since] [plain:one o’clock]." }, vi: "Nói câu với since.", aVi: "Các bạn ấy đã chơi tennis từ một giờ." },
      ] },
      builder: {
        how: "Pick an activity and how long, then tap a line to hear it.", howVi: "Chọn một hoạt động và thời gian, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick an activity", labelVi: "Chọn hoạt động", options: [
            { label: "make a cake", image: img("make-cake") }, { label: "play the piano", image: img("play-piano") },
            { label: "play tennis", image: img("play-tennis") }, { label: "run", image: img("run") }] },
          { label: "How long?", labelVi: "Bao lâu?", options: [{ label: "all morning" }, { label: "since one o’clock" }, { label: "for two hours" }] },
        ],
        rows: [["making a cake", "làm bánh", "She"], ["playing the piano", "chơi piano", "He"], ["playing tennis", "chơi tennis", "They"], ["running", "chạy", "He"]].flatMap(([ing, v, who], i) =>
          [["all morning", "cả buổi sáng"], ["since one o’clock", "từ một giờ"], ["for two hours", "suốt hai tiếng"]].map(([t, tv], j) => {
            const [k, ...rest] = t.split(" "), be = who === "They" ? "’ve been" : "’s been", has = who === "They" ? "have" : "has", whoVi = { She: "Cô ấy", He: "Cậu ấy", They: "Các bạn ấy" }[who];
            return {
              pick: [i, j],
              q: `[ask:What] [be:${has}] [who:${who.toLowerCase()}] [be:been] [key:doing]?`,
              a: `[who:${who}|be:${be}] [key:${ing}] [ask:${k}] [plain:${rest.join(" ")}].`,
              qVi: `${whoVi} đã làm gì vậy?`, aVi: `${whoVi} đã ${v} ${tv}.`,
            };
          })),
        legend: [["be", "have / has been"], ["who", "who"], ["key", "verb + ing"], ["ask", "for / since / all"], ["plain", "the rest"]],
      },
      oops: { wrong: "The lions have lying there.", right: "The lions have been lying there.", tip: "have / has + been + verb-ing.", tipVi: "have / has + been + động từ -ing." },
    },

    /* ---------- Lesson 4 · Present perfect progressive: recently stopped (page 41) ---------- */
    {
      id: "4", title: "The car that cleans itself", titleVi: "Chiếc ô tô tự rửa", sub: "What have you been doing? There’s evidence!", subVi: "Bạn vừa làm gì vậy? Có dấu hiệu kìa!",
      stop: img("chip-3"), page: 41,
      words: [
        w("tired", "mệt", "tired", "Max is tired because he has been playing tennis.", "Max mệt vì bạn ấy vừa chơi tennis."),
        w("cold", "lạnh", "cold", "The boys are cold because they have been swimming in the pool.", "Các cậu bé lạnh vì vừa bơi ở hồ."),
        w("not hungry", "không đói", "not-hungry", "The children aren’t hungry because they have been eating chocolate.", "Bọn trẻ không đói vì vừa ăn sô-cô-la."),
        w("wet", "ướt", "wet", "I’m wet because I have been cleaning my dad’s car.", "Mình bị ướt vì vừa rửa xe cho bố."),
        w("dirty", "bẩn", "dirty", "We’re dirty because we have been working hard in the garden.", "Chúng mình lấm lem vì vừa làm vườn chăm chỉ."),
        w("happy", "vui", "happy", "Ella’s happy because she has been making cakes.", "Ella vui vì vừa làm bánh."),
      ],
      story: {
        title: "Professor and Chip: the special car", titleVi: "Giáo sư và Chip: chiếc ô tô đặc biệt", right: ["Chip"],
        panels: [
          { image: img("chip-1"), alt: "The tired Professor stands next to a red car with a big glass dome and many little brushes; Chip looks at him", lines: [
            ["Chip", "You look tired. What have you been doing?", "Trông ông mệt quá. Ông vừa làm gì vậy?"],
            ["Professor", "I’m tired because I’ve been working on a new invention.", "Ta mệt vì ta vừa làm một phát minh mới."]] },
          { image: img("chip-2"), alt: "The Professor proudly shows the red car, holding a yellow towel", lines: [
            ["Professor", "I’ve been making a special car that cleans itself.", "Ta vừa làm một chiếc ô tô đặc biệt tự rửa được."]] },
          { image: img("chip-3"), alt: "Chip is dripping wet; the car’s sprayers are spraying water at him", lines: [
            ["Professor", "Hey! What have you been doing? Why are you wet? Have you been swimming?", "Ơ! Cháu vừa làm gì vậy? Sao cháu ướt thế? Cháu vừa đi bơi à?"],
            ["Chip", "No, I haven’t! I’m wet because your special car has been spraying water at me!", "Không ạ! Cháu ướt vì chiếc ô tô đặc biệt của ông vừa phun nước vào cháu!"]] },
        ],
      },
      grammar: { title: "What have you been doing?", titleVi: "Bạn vừa làm gì vậy?", steps: [
        { step: "Step 1 · Evidence · Dấu hiệu", title: "It stopped, but we can see it", titleVi: "Vừa dừng, nhưng vẫn thấy dấu hiệu", formula: "I’m + tired / wet + because + I’ve been + verb-ing",
          arrows: [["I’m tired because I worked.", "I’m tired because I’ve been working.", "Vừa làm xong và vẫn thấy dấu hiệu → have been + -ing.", "It just stopped and you can see it: have been + -ing.", "change"]],
          en: "Use it for an action that has just stopped, when you can see the evidence.", vi: "Dùng cho việc vừa mới dừng, khi còn thấy dấu hiệu.", image: img("chip-1"),
          examples: [["I’m tired because I’ve been working on a new invention.", "Ta mệt vì ta vừa làm một phát minh mới."], ["I’m wet because your special car has been spraying water at me!", "Cháu ướt vì chiếc ô tô của ông vừa phun nước vào cháu!"]] },
        { step: "Step 2 · has · Ngôi thứ ba", title: "he, she, it → has been", titleVi: "he, she, it → has been", formula: "he / she / it + has been + verb-ing",
          arrows: [["Max have been playing tennis.", "Max has been playing tennis.", "Một người (Max) → has.", "One person: has.", "fix"],
            ["The boys has been swimming.", "The boys have been swimming.", "Nhiều người → have.", "More than one: have.", "fix"]],
          en: "he, she, it take has; I, you, we, they take have.", vi: "he, she, it dùng has; I, you, we, they dùng have.", image: img("tired"),
          examples: [["Max is tired because he has been playing tennis.", "Max mệt vì bạn ấy vừa chơi tennis."], ["The boys are cold because they have been swimming.", "Các cậu bé lạnh vì vừa bơi."]] },
        { step: "Step 3 · What? · Gì?", title: "Ask what someone has been doing", titleVi: "Hỏi ai đó vừa làm gì", formula: "What + have + you + been + doing?",
          arrows: [["What you have been doing?", "What have you been doing?", "Câu hỏi: have đứng trước you.", "In a question, have comes before you.", "fix"]],
          en: "What have you been doing? asks about a recent action.", vi: "What have you been doing? hỏi việc vừa làm.", image: img("chip-3"),
          examples: [["You look tired. What have you been doing?", "Trông ông mệt quá. Ông vừa làm gì vậy?"]] },
        { step: "Step 4 · Yes / No · Có / Không", title: "Have you been …? Yes, I have.", titleVi: "Have you been …? Yes, I have.", formula: "Have + you + been + verb-ing? → Yes, I have. / No, I haven’t.",
          arrows: [["Have you been swimming? Yes, I did.", "Have you been swimming? Yes, I have.", "Trả lời ngắn dùng have.", "Short answer: Yes, I have.", "fix"],
            ["No, I don’t.", "No, I haven’t.", "Trả lời ngắn dùng haven’t.", "Short answer: No, I haven’t.", "fix"]],
          en: "Answer with have or haven’t.", vi: "Trả lời bằng have hoặc haven’t.", image: img("wet"),
          examples: [["Have you been swimming? No, I haven’t!", "Cháu vừa đi bơi à? Không ạ!"]] },
      ], slides: [
        { step: 1, image: img("chip-1"), top: "Why tired?", build: [["[who:I|be:’m]", "ta"], ["[plain:tired]", "mệt"], ["[ask:because]", "vì"], ["[who:I|be:’ve been]", "ta vừa"], ["[key:working].", "làm việc"]], vi: "Ta mệt vì ta vừa làm việc." },
        { step: 1, image: img("chip-2"), top: "The invention", line: "[who:I|be:’ve been] [key:making] [plain:a special car].", vi: "Ta vừa làm một chiếc ô tô đặc biệt." },
        { step: 2, image: img("tired"), top: "has been", build: [["[who:Max]", "Max"], ["[plain:is tired]", "mệt"], ["[ask:because]", "vì"], ["[who:he] [be:has been]", "bạn ấy vừa"], ["[key:playing] [plain:tennis].", "chơi tennis"]], vi: "Max mệt vì bạn ấy vừa chơi tennis." },
        { step: 2, bad: "Max have been playing tennis.", line: "[who:Max] [be:has been] [key:playing] [plain:tennis].", vi: "Max → has." },
        { step: 2, image: img("cold"), line: "[who:The boys] [be:have been] [key:swimming].", vi: "Các cậu bé vừa bơi." },
        { step: 3, image: img("chip-3"), top: "What?", build: [["[ask:What]", "gì"], ["[be:have]", "đã"], ["[who:you]", "cháu"], ["[be:been] [key:doing]?", "vừa làm"]], vi: "Cháu vừa làm gì vậy?" },
        { step: 4, image: img("wet"), top: "Swimming?", line: "[be:Have] [who:you] [be:been] [key:swimming]?", line2: "[plain:No,] [who:I] [be:haven’t]!", vi: "Cháu vừa đi bơi à? Không ạ!" },
        { step: 4, bad: "Have you been swimming? Yes, I did.", line: "[plain:Yes,] [who:I] [be:have].", vi: "Trả lời ngắn dùng have." },
        { step: 1, image: img("dirty"), ask: { q: "[ask:Why] [be:are] [who:you] [plain:dirty]? [plain:(work in the garden)]", a: "[ask:Because] [who:we|be:’ve been] [key:working] [plain:in the garden]." }, vi: "Sao các bạn lấm lem vậy?", aVi: "Vì chúng mình vừa làm vườn." },
        { step: 2, image: img("ben-bike"), ask: { q: "[plain:Ben:] [plain:ride / his bike]", a: "[who:He|be:’s been] [key:riding] [plain:his bike]." }, vi: "Ben vừa làm gì?", aVi: "Bạn ấy vừa đạp xe." },
      ] },
      builder: {
        how: "Pick a friend and a question, then tap a line to hear it.", howVi: "Chọn một bạn và câu hỏi, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a friend", labelVi: "Chọn một bạn", options: [
            { label: "Ben", image: img("ben-bike") }, { label: "Anna", image: img("make-cake") }, { label: "Tim", image: img("tim-soccer") },
            { label: "Liz", image: img("liz-race") }, { label: "Alex", image: img("alex-homework") }, { label: "Meg", image: img("play-tennis") }] },
          { label: "Ask", labelVi: "Hỏi", options: [{ label: "What …?" }, { label: "Soccer?" }] },
        ],
        rows: [
          ["Ben", "He", "riding his bike", "đạp xe"], ["Anna", "She", "making a cake", "làm bánh"], ["Tim", "He", "playing soccer", "đá bóng"],
          ["Liz", "She", "running a race", "chạy đua"], ["Alex", "He", "doing homework", "làm bài tập"], ["Meg", "She", "playing tennis", "chơi tennis"],
        ].flatMap(([name, who, ing, v], i) => [
          { pick: [i, 0], q: `[ask:What] [be:has] [who:${name}] [be:been] [key:doing]?`, a: `[who:${who}|be:’s been] [key:${ing}].`, qVi: `${name} vừa làm gì vậy?`, aVi: `Bạn ấy vừa ${v}.` },
          { pick: [i, 1], q: `[be:Has] [who:${name}] [be:been] [key:playing soccer]?`,
            a: name === "Tim" ? `[plain:Yes,] [who:he] [be:has].` : `[plain:No,] [who:${who.toLowerCase()}] [be:hasn’t]. [who:${who}|be:’s been] [key:${ing}].`,
            qVi: `${name} vừa đá bóng à?`, aVi: name === "Tim" ? "Đúng vậy." : `Không. Bạn ấy vừa ${v}.` },
        ]),
        legend: [["ask", "what"], ["be", "has been / hasn’t"], ["who", "who"], ["key", "verb + ing"], ["plain", "the rest"]],
      },
      oops: { wrong: "Have you been swimming? Yes, I did.", right: "Have you been swimming? Yes, I have.", tip: "Answer with have or haven’t.", tipVi: "Trả lời bằng have hoặc haven’t." },
    },

    /* ---------- Lesson 5 · Reading: a book extract (page 42) ---------- */
    {
      id: "5", title: "Transportation around the world", titleVi: "Phương tiện khắp thế giới", sub: "Read a book extract", subVi: "Đọc một đoạn trích sách",
      stop: img("camels"), page: 42,
      words: [
        w("camels", "lạc đà", "camels", "In desert areas, camels have traditionally been used as a form of transportation.", "Ở sa mạc, lạc đà từ lâu đã được dùng làm phương tiện đi lại.", { way: "land" }),
        w("the desert", "sa mạc", "desert", "Camels can survive for a week or more without water in the desert.", "Lạc đà sống được một tuần hoặc hơn mà không cần nước ở sa mạc.", { way: "land" }),
        w("a gondola", "thuyền gondola", "gondola", "The gondola is a traditional row boat.", "Gondola là một loại thuyền chèo truyền thống.", { way: "water" }),
        w("a water bus", "xe buýt nước", "water-bus", "Most local people travel by water buses or private boats.", "Hầu hết người dân địa phương đi xe buýt nước hoặc thuyền riêng.", { way: "water" }),
        w("elephants", "voi", "elephant", "Elephants walk on their toes, so they can keep their balance even on wet mud.", "Voi đi bằng đầu ngón chân nên giữ thăng bằng được cả trên bùn ướt.", { way: "land" }),
        w("a thick forest", "rừng rậm", "forest", "Large areas in Asia have thick forests that are difficult to explore on foot.", "Nhiều vùng rộng lớn ở châu Á có rừng rậm khó đi bộ khám phá.", { way: "land" }),
      ],
      reading: {
        title: "Transportation Around the World", titleVi: "Phương tiện giao thông khắp thế giới", source: "A book extract, Student Book page 42 (track 38)",
        intro: ["The environment is different all around the world. Some people live in places where there is lots of snow, some people live in deserts and some people live near the water. People around the world have developed different kinds of transportation to help them travel around the environment they live in.",
          "Môi trường sống khắp thế giới rất khác nhau. Có người sống ở nơi nhiều tuyết, có người sống ở sa mạc, có người sống gần nước. Con người khắp nơi đã tạo ra nhiều loại phương tiện để đi lại trong môi trường của mình."],
        parts: [
          { name: "Camels", nameVi: "Lạc đà", image: img("camels"), way: "land",
            en: "In desert areas, camels have traditionally been used as a form of transportation. They are ideal for traveling across the desert because they can survive for a week or more without water. Also, their ears and noses can shut tightly to stop sand going into them. They are known as “the ships of the desert” because of their ability to carry heavy loads for long distances. There isn’t any other animal that could survive so long in the desert, carrying heavy things.",
            vi: "Ở sa mạc, lạc đà từ lâu đã được dùng làm phương tiện đi lại. Chúng rất lý tưởng để băng qua sa mạc vì sống được một tuần hoặc hơn mà không cần nước. Tai và mũi của chúng còn khép chặt được để cát không lọt vào. Chúng được gọi là “con tàu của sa mạc” vì chở được hàng nặng đi rất xa. Không có con vật nào khác sống lâu như vậy ở sa mạc mà vẫn chở được đồ nặng." },
          { name: "Venice", nameVi: "Venice", image: img("gondola"), way: "water",
            en: "The city of Venice was built on a group of 118 islands. There are about 400 bridges which connect the islands. The only way to get around is on foot or on the water. There are no cars or trucks. The gondola is a traditional row boat and for centuries gondolas were the main form of transportation. Today, they are still popular with tourists but most local people travel by water buses or private boats.",
            vi: "Thành phố Venice được xây trên 118 hòn đảo. Có khoảng 400 cây cầu nối các đảo với nhau. Chỉ có thể đi bộ hoặc đi trên mặt nước, không có ô tô hay xe tải. Gondola là thuyền chèo truyền thống và suốt nhiều thế kỷ là phương tiện chính. Ngày nay khách du lịch vẫn thích gondola, nhưng hầu hết người dân địa phương đi xe buýt nước hoặc thuyền riêng." },
          { name: "Elephants", nameVi: "Voi", image: img("elephant"), way: "land",
            en: "Large areas in Asia have thick forests that are difficult to explore on foot. For thousands of years, humans have used elephants to help them go into these places. Elephants walk on their toes which means they can keep their balance even on wet mud. They are strong, so they can clear a path through plants and bushes. Today, people still use elephants to transport logs in areas where it’s difficult for trucks to go.",
            vi: "Nhiều vùng rộng lớn ở châu Á có rừng rậm khó đi bộ khám phá. Hàng nghìn năm nay, con người đã nhờ voi đưa mình vào những nơi đó. Voi đi bằng đầu ngón chân nên giữ thăng bằng được cả trên bùn ướt. Voi khỏe nên mở được lối đi qua cây cối, bụi rậm. Ngày nay người ta vẫn dùng voi chở gỗ ở những nơi xe tải khó vào." },
        ],
        /* Exercise 3: the word in bold is wrong. [before, wrong word, after, right word] */
        fixes: [
          ["People used", "horses", "to travel across the desert.", "camels"],
          ["Camels can survive for a", "year", "without water.", "week (or more)"],
          ["You can explore Venice", "by car", "and on the water.", "on foot"],
          ["Local people in Venice travel by water buses or by private", "gondolas", ".", "boats"],
          ["Elephants help people in Asia farm and clear land in the", "mountains", ".", "forests"],
          ["People also use elephants to transport", "machines", ".", "logs"],
        ],
      },
      grammar: { kind: "talk", title: "Talking about transportation", titleVi: "Nói về phương tiện", steps: [
        { step: "Step 1 · Used · Được dùng", title: "Say how something is used", titleVi: "Nói vật gì được dùng thế nào", formula: "Camels + have been used + as + a form of transportation",
          arrows: [["Camels have been use as transportation.", "Camels have been used as transportation.", "Sau been: used (V3).", "After been, use used.", "fix"]],
          en: "have been used = people have used them.", vi: "have been used = đã được dùng.", image: img("camels"),
          examples: [["In desert areas, camels have traditionally been used as a form of transportation.", "Ở sa mạc, lạc đà từ lâu đã được dùng làm phương tiện đi lại."]] },
        { step: "Step 2 · Because · Vì", title: "Give the reason", titleVi: "Nêu lý do", formula: "They are ideal for + verb-ing + because + they can …",
          arrows: [["They are ideal for travel across the desert.", "They are ideal for traveling across the desert.", "Sau for: động từ thêm ing.", "After for, add ing.", "fix"]],
          en: "Say why it is good with because.", vi: "Nói vì sao nó tốt bằng because.", image: img("desert"),
          examples: [["They are ideal for traveling across the desert because they can survive for a week or more without water.", "Chúng rất lý tưởng để băng qua sa mạc vì sống được một tuần hoặc hơn mà không cần nước."]] },
        { step: "Step 3 · By / On · Đi bằng", title: "How people travel", titleVi: "Mọi người đi bằng gì", formula: "travel + by + water bus / boat · on + foot",
          arrows: [["They travel by foot.", "They travel on foot.", "Đi bộ → on foot.", "Walking: on foot.", "fix"],
            ["boats", "by private boats", "Đi bằng phương tiện → by.", "With a vehicle, use by.", "change"]],
          en: "by bus, by boat, but on foot.", vi: "by bus, by boat, nhưng on foot.", image: img("water-bus"),
          examples: [["The only way to get around is on foot or on the water.", "Chỉ có thể đi bộ hoặc đi trên mặt nước."], ["Most local people travel by water buses or private boats.", "Hầu hết người dân đi xe buýt nước hoặc thuyền riêng."]] },
        { step: "Step 4 · So · Nên", title: "Say the result with so", titleVi: "Nói kết quả với so", formula: "They are strong, + so + they can + verb",
          arrows: [["They are strong. They can clear a path.", "They are strong, so they can clear a path.", "so nối nguyên nhân với kết quả.", "so joins the reason and the result.", "change"]],
          en: "so tells what happens because of it.", vi: "so cho biết kết quả.", image: img("elephant"),
          examples: [["They are strong, so they can clear a path through plants and bushes.", "Voi khỏe nên mở được lối đi qua cây cối, bụi rậm."]] },
      ], slides: [
        { step: 1, image: img("camels"), top: "Used as …", build: [["[who:Camels]", "lạc đà"], ["[be:have been used]", "đã được dùng"], ["[key:as a form of transportation].", "làm phương tiện đi lại"]], vi: "Lạc đà đã được dùng làm phương tiện đi lại." },
        { step: 2, image: img("desert"), top: "Why camels?", build: [["[who:They] [be:are]", "chúng"], ["[key:ideal]", "rất lý tưởng"], ["[plain:for traveling across the desert]", "để băng qua sa mạc"], ["[ask:because] [plain:they can survive without water].", "vì sống được mà không cần nước"]], vi: "Chúng rất lý tưởng để băng qua sa mạc vì sống được mà không cần nước." },
        { step: 3, image: img("gondola"), top: "Venice", line: "[key:on foot] [plain:or] [key:on the water]", vi: "Ở Venice chỉ có thể đi bộ hoặc đi trên mặt nước." },
        { step: 3, bad: "They travel by foot.", line: "[who:They] [be:travel] [key:on foot].", vi: "Đi bộ → on foot." },
        { step: 3, image: img("water-bus"), line: "[who:Local people] [be:travel] [key:by water buses].", vi: "Người dân địa phương đi xe buýt nước." },
        { step: 4, image: img("elephant"), top: "so", build: [["[who:They] [be:are] [plain:strong],", "chúng khỏe"], ["[ask:so]", "nên"], ["[who:they] [be:can] [key:clear a path].", "mở được lối đi"]], vi: "Voi khỏe nên mở được lối đi." },
        { step: 2, image: img("camels"), ask: { q: "[ask:Why] [be:are] [who:camels] [key:“the ships of the desert”]?", a: "[ask:Because] [who:they] [be:can carry] [key:heavy loads] [plain:for long distances]." }, vi: "Vì sao lạc đà là “con tàu của sa mạc”?", aVi: "Vì chúng chở được hàng nặng đi rất xa." },
        { step: 3, image: img("gondola"), ask: { q: "[ask:How] [be:do] [who:local people in Venice] [key:travel]?", a: "[who:They] [be:travel] [key:by water buses] [plain:or private boats]." }, vi: "Người dân Venice đi lại bằng gì?", aVi: "Đi xe buýt nước hoặc thuyền riêng." },
      ] },
      oops: { wrong: "You can explore Venice by car.", right: "You can explore Venice on foot and on the water.", tip: "There are no cars or trucks in Venice.", tipVi: "Ở Venice không có ô tô hay xe tải." },
    },

    /* ---------- Lesson 6 · Words in context, listening, speaking (page 43) ---------- */
    {
      id: "6", title: "Ideal for the job", titleVi: "Lý tưởng cho công việc", sub: "Words from the extract, a pilot, then ask and answer", subVi: "Từ trong bài đọc, một phi công, rồi hỏi và trả lời",
      stop: img("balance"), page: 43, cols: 4,
      words: [
        w("connect", "nối, kết nối", "connect", "About 400 bridges connect the islands of Venice.", "Khoảng 400 cây cầu nối các đảo ở Venice.", { zoom: [50, 55, 2.2] }),
        w("private", "riêng, tư nhân", "private", "This is a private boat. It isn’t for everyone to use.", "Đây là thuyền riêng. Không phải ai cũng được dùng.", { zoom: [55, 55, 2] }),
        w("ideal", "lý tưởng", "ideal", "Camels are ideal for traveling across the desert.", "Lạc đà rất lý tưởng để băng qua sa mạc.", { zoom: [45, 42, 2] }),
        w("local", "địa phương", "local", "Most local people travel by water buses.", "Hầu hết người dân địa phương đi xe buýt nước.", { zoom: [50, 42, 2] }),
        w("mud", "bùn", "mud", "Elephants can keep their balance even on wet mud.", "Voi giữ thăng bằng được cả trên bùn ướt."),
        w("log", "khúc gỗ", "log", "People use elephants to transport logs.", "Người ta dùng voi để chở gỗ."),
        w("balance", "sự thăng bằng", "balance", "She keeps her balance on the rope.", "Cô ấy giữ thăng bằng trên sợi dây."),
        w("loads", "hàng hóa (chở)", "loads", "Camels carry heavy loads for long distances.", "Lạc đà chở hàng nặng đi rất xa."),
      ],
      listening: {
        title: "What does Mr. Jones do?", titleVi: "Ông Jones làm nghề gì?", image: img("helicopter-pilot"), alt: "Mr. Jones, a smiling helicopter pilot, stands by his helicopter", source: "Listening, Student Book page 43 (track 39)",
        facts: [["His job", "a helicopter pilot", "Nghề", "phi công trực thăng"], ["He flies", "a helicopter", "Ông lái", "máy bay trực thăng"]],
        checks: [
          "Mr. Jones has been flying helicopters since he was 18.",
          "He sometimes takes people to the hospital.",
          "He dislikes working with famous people.",
          "He took an African prince to his house.",
          "He hates being so high in the sky.",
          "Some of his work starts very early.",
        ],
        listen: "Listen to track 39 in class. Is each sentence true or false?",
        listenVi: "Nghe bài 39 trên lớp. Mỗi câu đúng hay sai?",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Would like · Muốn", title: "Which would you like to travel on?", titleVi: "Em muốn đi phương tiện nào?", formula: "I’d like to travel + on / in + a + transportation",
          arrows: [["I’d like travel on a camel.", "I’d like to travel on a camel.", "Nhớ có to sau like.", "Don’t forget to after like.", "fix"],
            ["on a helicopter", "in a helicopter", "Ngồi bên trong → in.", "You sit inside it: in.", "change"]],
          en: "on a camel, on an elephant, in a gondola, in a helicopter, in a hot-air balloon.", vi: "on a camel, on an elephant (ngồi trên); in a gondola, in a helicopter, in a hot-air balloon (ngồi trong).", image: img("hot-air-balloon"),
          examples: [["Which form of transportation would you like to travel on?", "Em muốn đi phương tiện nào?"], ["I’d like to travel in a hot-air balloon.", "Mình muốn đi khinh khí cầu."]] },
        { step: "Step 2 · Why? · Vì sao?", title: "Say why", titleVi: "Nói lý do", formula: "Because + it would be + fun / amazing / exciting / fast / interesting",
          arrows: [["Because it will be fun.", "Because it would be fun.", "Nói điều tưởng tượng → would be.", "Imagining: it would be.", "fix"]],
          en: "it would be = I imagine it is.", vi: "it would be = mình tưởng tượng là sẽ …", image: img("camels"),
          examples: [["Why? Because it would be exciting.", "Vì sao? Vì sẽ rất thú vị."]] },
        { step: "Step 3 · Normally · Thường ngày", title: "How you normally travel", titleVi: "Thường ngày em đi bằng gì", formula: "I normally travel + on foot / by + car / bus / train / bike",
          arrows: [["I normally travel by the bus.", "I normally travel by bus.", "by + phương tiện, không có the.", "by bus, no the.", "fix"]],
          en: "by bus, by car, by bike, but on foot.", vi: "by bus, by car, by bike, nhưng on foot.", image: img("bus"),
          examples: [["How do you normally travel to school?", "Em thường đi học bằng gì?"], ["I normally travel by bike.", "Mình thường đi xe đạp."]] },
        { step: "Step 4 · Have you? · Đã từng", title: "Things you’ve traveled on", titleVi: "Phương tiện em đã từng đi", formula: "I’ve traveled on + a + boat / plane / train",
          arrows: [["I’ve travel on a plane.", "I’ve traveled on a plane.", "Sau I’ve: traveled (V3).", "After I’ve, use traveled.", "fix"]],
          en: "Use the present perfect for things in your life.", vi: "Dùng hiện tại hoàn thành cho trải nghiệm trong đời.", image: img("plane"),
          examples: [["What other forms of transportation have you traveled on?", "Em đã từng đi những phương tiện nào khác?"], ["I’ve traveled on a boat and a train.", "Mình đã từng đi thuyền và tàu hỏa."]] },
      ], slides: [
        { step: 1, image: img("hot-air-balloon"), top: "I’d like to …", build: [["[who:I|be:’d like]", "mình muốn"], ["[key:to travel]", "đi"], ["[plain:in a hot-air balloon].", "khinh khí cầu"]], vi: "Mình muốn đi khinh khí cầu." },
        { step: 1, top: "on or in?", line: "[key:on] [plain:a camel]", line2: "[ask:in] [plain:a helicopter]", vi: "Ngồi trên → on · ngồi trong → in" },
        { step: 2, image: img("camels"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:it] [be:would be]", "sẽ"], ["[key:exciting].", "rất thú vị"]], vi: "Vì sẽ rất thú vị." },
        { step: 2, bad: "Because it will be fun.", line: "[ask:Because] [who:it] [be:would be] [key:fun].", vi: "Tưởng tượng → would be." },
        { step: 3, image: img("bus"), top: "Normally", line: "[who:I] [plain:normally] [be:travel] [key:by bus].", vi: "Mình thường đi xe buýt." },
        { step: 3, bad: "I normally travel by the bus.", line: "[who:I] [plain:normally] [be:travel] [key:by bus].", vi: "by bus, không có the." },
        { step: 4, image: img("plane"), top: "Traveled on", build: [["[who:I|be:’ve]", "mình đã"], ["[key:traveled on]", "từng đi"], ["[plain:a plane].", "máy bay"]], vi: "Mình đã từng đi máy bay." },
        { step: 1, image: img("gondola"), ask: { q: "[ask:Which] [plain:form of transportation] [be:would] [who:you] [key:like to travel on]?", a: "[who:I|be:’d like] [key:to travel] [plain:in a gondola] [ask:because] [who:it] [be:would be] [key:fun]." }, vi: "Em muốn đi phương tiện nào?", aVi: "Mình muốn đi gondola vì sẽ rất vui." },
      ] },
      builder: {
        how: "Pick a way to travel and a reason, then tap a line to hear it.", howVi: "Chọn một phương tiện và lý do, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a way to travel", labelVi: "Chọn phương tiện", options: [
            { label: "a camel", image: img("camels") }, { label: "a gondola", image: img("gondola") }, { label: "an elephant", image: img("elephant") },
            { label: "a helicopter", image: img("helicopter") }, { label: "a hot-air balloon", image: img("hot-air-balloon") }] },
          { label: "Why?", labelVi: "Vì sao?", options: [{ label: "fun" }, { label: "amazing" }, { label: "exciting" }, { label: "fast" }, { label: "interesting" }] },
        ],
        rows: [["on a camel", "cưỡi lạc đà"], ["in a gondola", "đi thuyền gondola"], ["on an elephant", "cưỡi voi"], ["in a helicopter", "đi trực thăng"], ["in a hot-air balloon", "đi khinh khí cầu"]].flatMap(([t, tv], i) =>
          [["fun", "rất vui"], ["amazing", "tuyệt vời"], ["exciting", "rất thú vị"], ["fast", "rất nhanh"], ["interesting", "rất hay"]].map(([r, rv], j) => ({
            pick: [i, j],
            q: "[ask:Which] [plain:form of transportation] [be:would] [who:you] [key:like to travel on]?",
            a: `[who:I|be:’d like] [key:to travel] [plain:${t}] [ask:because] [who:it] [be:would be] [key:${r}].`,
            qVi: "Em muốn đi phương tiện nào?", aVi: `Mình muốn ${tv} vì sẽ ${rv}.`,
          }))),
        legend: [["ask", "which / because"], ["be", "would"], ["who", "who"], ["key", "to travel / the reason"], ["plain", "the rest"]],
      },
      oops: { wrong: "I normally travel by the bus.", right: "I normally travel by bus.", tip: "by bus, by car, by bike: no the. Walking is on foot.", tipVi: "by bus, by car, by bike: không có the. Đi bộ là on foot." },
    },

    /* ---------- Lesson 7 · Writing: a process diagram (page 44) ---------- */
    {
      id: "7", title: "How a balloon works", titleVi: "Khinh khí cầu hoạt động thế nào", sub: "Write a process diagram", subVi: "Viết sơ đồ quy trình",
      stop: img("balloon-up"), page: 44,
      words: [
        w("the burner", "đầu đốt", "burners", "The burner heats the gas.", "Đầu đốt làm nóng khí."),
        w("gas tanks", "bình khí", "gas-tanks", "The gas comes from the gas tanks.", "Khí được lấy từ các bình khí."),
        w("the basket", "giỏ (khinh khí cầu)", "basket", "The pilot and the passengers stand in the basket.", "Phi công và hành khách đứng trong giỏ."),
        w("the envelope", "túi khí (khinh khí cầu)", "envelope", "The envelope is the big balloon full of hot gas.", "Túi khí là quả bóng lớn chứa đầy khí nóng."),
        w("a rope", "sợi dây", "rope", "The pilot pulls a rope to move the balloon down.", "Phi công kéo dây để hạ khinh khí cầu xuống."),
        w("the wind", "gió", "wind", "The balloon goes in the same direction as the wind.", "Khinh khí cầu bay theo cùng hướng với gió."),
      ],
      process: {
        title: "Hot-air Balloons", titleVi: "Khinh khí cầu", source: "A process diagram, Student Book page 44",
        intro: ["People have been flying hot-air balloons for over 200 years. But how do they work?", "Con người đã bay khinh khí cầu hơn 200 năm. Nhưng nó hoạt động thế nào?"],
        labels: [["envelope", "túi khí"], ["burners", "đầu đốt"], ["rope", "dây"], ["basket", "giỏ"], ["gas tanks", "bình khí"]],
        steps: [
          { title: "Up", titleVi: "Bay lên", image: img("balloon-up"),
            en: "To move the balloon up, the pilot releases gas. The burner heats it. Hot gas moves up, so the balloon lifts off the ground. The more gas that is released, the higher the balloon goes.",
            vi: "Để bay lên, phi công xả khí. Đầu đốt làm nóng khí. Khí nóng bốc lên, nên khinh khí cầu rời mặt đất. Càng xả nhiều khí, khinh khí cầu càng bay cao." },
          { title: "Down", titleVi: "Hạ xuống", image: img("balloon-down"),
            en: "To move the balloon down, the pilot pulls a rope. The rope opens the envelope and hot gas goes out of the balloon. When there is less hot gas in the balloon, the balloon moves down.",
            vi: "Để hạ xuống, phi công kéo một sợi dây. Dây mở túi khí và khí nóng thoát ra ngoài. Khi trong khinh khí cầu ít khí nóng hơn, nó hạ xuống." },
          { title: "Turning", titleVi: "Đổi hướng", image: img("balloon-wind"),
            en: "The pilot can’t turn the balloon. The balloon goes in the same direction as the wind. However, the wind blows in different directions at different heights. If the pilot wants to move one way, he can go up or down until he finds a wind blowing in that direction.",
            vi: "Phi công không lái rẽ được. Khinh khí cầu bay theo hướng gió. Tuy nhiên, ở mỗi độ cao gió thổi theo hướng khác nhau. Muốn đi về một hướng, phi công có thể bay lên hoặc hạ xuống cho đến khi gặp luồng gió thổi về hướng đó." },
        ],
        tips: [
          ["Process diagrams show how something complicated works.", "Sơ đồ quy trình cho biết một thứ phức tạp hoạt động thế nào."],
          ["Write an introduction.", "Viết phần mở đầu."],
          ["Draw a diagram and write labels.", "Vẽ sơ đồ và ghi nhãn."],
          ["Use however to show a different idea.", "Dùng however để nói một ý trái ngược."],
          ["Use so to show a result.", "Dùng so để nói kết quả."],
        ],
      },
      grammar: { title: "Writing a process diagram", titleVi: "Viết sơ đồ quy trình", steps: [
        { step: "Step 1 · Intro · Mở đầu", title: "Start with an introduction", titleVi: "Mở đầu bằng phần giới thiệu", formula: "People have been + verb-ing + for + time. → But how + do they work?",
          arrows: [["Balloons.", "People have been flying hot-air balloons for over 200 years. But how do they work?", "Mở đầu: giới thiệu và đặt câu hỏi.", "Introduce it, then ask a question.", "change"]],
          en: "Say what it is, then ask how it works.", vi: "Nói đó là gì, rồi hỏi nó hoạt động thế nào.", image: img("hot-air-balloon"),
          examples: [["People have been flying hot-air balloons for over 200 years. But how do they work?", "Con người đã bay khinh khí cầu hơn 200 năm. Nhưng nó hoạt động thế nào?"]] },
        { step: "Step 2 · To … · Để …", title: "Say how to do each step", titleVi: "Nói cách làm từng bước", formula: "To + verb + …, + the pilot + verb-s",
          arrows: [["The pilot releases gas. The balloon goes up.", "To move the balloon up, the pilot releases gas.", "To + động từ = để làm gì.", "To + verb tells the purpose.", "change"],
            ["To move the balloon down, the pilot pull a rope.", "To move the balloon down, the pilot pulls a rope.", "the pilot → pulls (thêm s).", "One pilot: pulls, with s.", "fix"]],
          en: "Start each step with To … to say what it is for.", vi: "Mở đầu mỗi bước bằng To … để nói mục đích.", images: [img("balloon-up"), img("balloon-down")],
          examples: [["To move the balloon up, the pilot releases gas.", "Để bay lên, phi công xả khí."], ["To move the balloon down, the pilot pulls a rope.", "Để hạ xuống, phi công kéo một sợi dây."]] },
        { step: "Step 3 · so · Nên", title: "so shows a result", titleVi: "so cho biết kết quả", formula: "reason + , so + result",
          arrows: [["Hot gas moves up, however the balloon lifts off.", "Hot gas moves up, so the balloon lifts off the ground.", "Kết quả → so.", "A result: so.", "fix"]],
          en: "so tells what happens next.", vi: "so cho biết chuyện gì xảy ra tiếp theo.", image: img("burners"),
          examples: [["Hot gas moves up, so the balloon lifts off the ground.", "Khí nóng bốc lên, nên khinh khí cầu rời mặt đất."], ["I was bored, so I visited my friend.", "Mình chán, nên mình đi thăm bạn."]] },
        { step: "Step 4 · however · Tuy nhiên", title: "however shows a different idea", titleVi: "however nói ý trái ngược", formula: "sentence. + However, + a different idea",
          arrows: [["The balloon goes with the wind. So, the wind blows in different directions.", "The balloon goes with the wind. However, the wind blows in different directions at different heights.", "Ý trái ngược → However.", "A different idea: However.", "fix"]],
          en: "However, … starts a new sentence with a different idea.", vi: "However, … mở đầu câu mới với ý trái ngược.", image: img("balloon-wind"),
          examples: [["Barges were built to move things by river. However, trucks are used more often now.", "Sà lan được đóng để chở hàng trên sông. Tuy nhiên, ngày nay xe tải được dùng nhiều hơn."]] },
      ], slides: [
        { step: 1, image: img("hot-air-balloon"), top: "Intro", line: "[who:People] [be:have been] [key:flying] [plain:balloons] [ask:for 200 years].", vi: "Con người đã bay khinh khí cầu hơn 200 năm." },
        { step: 1, top: "Then ask", line: "[plain:But] [ask:how] [be:do] [who:they] [key:work]?", vi: "Nhưng nó hoạt động thế nào?" },
        { step: 2, image: img("balloon-up"), top: "Up", build: [["[key:To move the balloon up],", "để bay lên"], ["[who:the pilot]", "phi công"], ["[be:releases]", "xả"], ["[plain:gas].", "khí"]], vi: "Để bay lên, phi công xả khí." },
        { step: 2, image: img("balloon-down"), top: "Down", build: [["[key:To move it down],", "để hạ xuống"], ["[who:the pilot]", "phi công"], ["[be:pulls]", "kéo"], ["[plain:a rope].", "một sợi dây"]], vi: "Để hạ xuống, phi công kéo một sợi dây." },
        { step: 2, bad: "To move the balloon down, the pilot pull a rope.", line: "[who:the pilot] [be:pulls] [plain:a rope].", vi: "the pilot → pulls." },
        { step: 3, image: img("burners"), top: "so", build: [["[who:Hot gas] [be:moves] [plain:up],", "khí nóng bốc lên"], ["[ask:so]", "nên"], ["[who:the balloon] [key:lifts off the ground].", "khinh khí cầu rời mặt đất"]], vi: "Khí nóng bốc lên, nên khinh khí cầu rời mặt đất." },
        { step: 4, image: img("balloon-wind"), top: "however", line: "[ask:However], [who:the wind] [be:blows] [key:in different directions].", vi: "Tuy nhiên, gió thổi theo nhiều hướng khác nhau." },
        { step: 3, ask: { q: "[plain:I was bored,] [key:so / however] [plain:I visited my friend.]", a: "[plain:I was bored,] [key:so] [plain:I visited my friend.]" }, vi: "So hay however?", aVi: "Mình chán, nên mình đi thăm bạn." },
        { step: 4, image: img("submarine"), ask: { q: "[plain:Submarines can travel under the water or on top.] [key:So / However], [plain:they travel faster underwater.]", a: "[ask:However], [plain:they travel faster when they are underwater.]" }, vi: "So hay however?", aVi: "Tuy nhiên, chúng đi nhanh hơn khi ở dưới nước." },
      ] },
      builder: {
        how: "Pick a reason and a word, then tap the sentence to hear it.", howVi: "Chọn một lý do và từ nối, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a fact", labelVi: "Chọn sự việc", options: [
            { label: "camel milk", image: img("camels") }, { label: "barges", image: img("barge") }, { label: "submarines", image: img("submarine") }, { label: "wind speed", image: img("wind") }] },
          { label: "Which word?", labelVi: "Từ nối nào?", options: [{ label: "So" }, { label: "However" }] },
        ],
        rows: [
          ["The milk from camels is full of vitamins that are good for our bodies.", "So", "this milk is a very healthy drink.", "Sữa lạc đà có nhiều vitamin tốt cho cơ thể. Vì vậy, sữa này là thức uống rất tốt.", "Sữa lạc đà có nhiều vitamin. Từ đúng là So (kết quả)."],
          ["Barges were built to move things around the country by river.", "However", "trucks are used more often now.", "Sà lan được đóng để chở hàng trên sông. Tuy nhiên, ngày nay xe tải được dùng nhiều hơn.", "Ý trái ngược → However."],
          ["Submarines can travel under the water or on top of the water.", "However", "they travel faster when they are underwater.", "Tàu ngầm đi được dưới nước hoặc trên mặt nước. Tuy nhiên, chúng đi nhanh hơn khi ở dưới nước.", "Ý trái ngược → However."],
          ["Wind speed is very important when flying hot-air balloons.", "So", "the pilot must always check wind speeds and the weather before flying.", "Tốc độ gió rất quan trọng khi bay khinh khí cầu. Vì vậy, phi công luôn phải kiểm tra gió và thời tiết trước khi bay.", "Kết quả → So."],
        ].flatMap(([a, right, b, vi, why], i) => ["So", "However"].map((word, j) => ({
          pick: [i, j],
          q: `[plain:${a}] [${word === right ? "key" : "ask"}:${word},] [plain:${b}]`,
          a: word === right ? "" : `[key:${right},] [plain:${b}]`,
          qVi: word === right ? `✓ ${vi}` : `✗ ${why}`, aVi: word === right ? "" : vi,
        }))),
        legend: [["key", "the right word"], ["ask", "the wrong word"], ["plain", "the sentences"]],
      },
      oops: { wrong: "I was bored, however I visited my friend.", right: "I was bored, so I visited my friend.", tip: "so = a result. however = a different idea.", tipVi: "so = kết quả. however = ý trái ngược." },
    },

    /* ---------- Lesson 8 · Review and the song (page 45) ---------- */
    {
      id: "8", title: "My friend told me", titleVi: "Bạn tôi bảo tôi", sub: "The unit quiz, then sing", subVi: "Đố vui cả bài, rồi hát",
      stop: img("plane"), page: 45, cols: 4,
      words: [
        w("trains", "tàu hỏa", "trains", "To ride in trains, some fast and some slow.", "Đi tàu hỏa, có chuyến nhanh, có chuyến chậm.", { way: "land" }),
        w("fields", "cánh đồng", "fields", "To see the fields and touch the snow.", "Ngắm cánh đồng và chạm vào tuyết.", { way: "land" }),
        w("snow", "tuyết", "snow", "To see the fields and touch the snow.", "Ngắm cánh đồng và chạm vào tuyết.", { way: "land" }),
        w("a yacht", "du thuyền buồm", "yacht", "To sail in a yacht and look for old caves.", "Đi du thuyền buồm và tìm những hang động cổ.", { way: "water" }),
        w("old caves", "hang động cổ", "caves", "To sail in a yacht and look for old caves.", "Đi du thuyền buồm và tìm những hang động cổ.", { way: "water" }),
        w("waves", "sóng", "waves", "To feel the wind and see the waves.", "Đón gió và ngắm sóng.", { way: "water" }),
        w("a plane", "máy bay", "plane", "To fly in a plane and have lots of fun.", "Bay trên máy bay và thật vui.", { way: "air" }),
        w("clouds", "mây", "clouds", "To see the clouds and feel the sun.", "Ngắm mây và đón nắng.", { way: "air" }),
      ],
      quiz: [
        ["(noun) a type of boat that travels under the water. What is the word?", "submarine", "(danh từ) một loại tàu đi dưới nước. Đó là từ gì?"],
        ["What is first prize in the museum’s competition in the story?", "a ride in a hot-air balloon", "Giải nhất trong cuộc thi của bảo tàng là gì?"],
        ["(verb) to walk around a place looking at things. What is the verb?", "look around", "(động từ) đi quanh một nơi để ngắm mọi thứ. Đó là động từ gì?"],
        ["Correct the sentence: We’ve been learn about transportation this morning.", "We’ve been learning about transportation this morning.", "Sửa câu sai."],
        ["Correct the sentence: I’ve been waiting here since twenty minutes.", "I’ve been waiting here for twenty minutes.", "Sửa câu sai."],
        ["Correct the sentence: He’s all morning been playing tennis.", "He’s been playing tennis all morning.", "Sửa câu sai."],
        ["What’s the name of the traditional boats in Venice?", "gondolas", "Tên loại thuyền truyền thống ở Venice là gì?"],
        ["(adj) not for everyone to use. What is the word?", "private", "(tính từ) không phải ai cũng được dùng. Đó là từ gì?"],
        ["What can you use a process diagram for?", "to show how something complicated works", "Sơ đồ quy trình dùng để làm gì?"],
        ["Circle the correct word: I was bored, so / however I visited my friend.", "so", "Chọn từ đúng: so hay however?"],
      ],
      song: {
        title: "My friend told me", titleVi: "Bạn tôi bảo tôi", source: "Song, Student Book page 45 (track 40). The book prints the lines in a mixed order: listen to track 40 in class to check the order.",
        lines: [
          ["My friend told me to travel far.", null, "fields"],
          ["To see the fields and touch the ___,", "snow", "snow"],
          ["To ride in ___, some fast and some slow.", "trains", "trains"],
          ["He told me to go across the sea.", null, "caves"],
          ["To feel the wind and see the ___,", "waves", "waves"],
          ["To sail in a ___ and look for old caves.", "yacht", "yacht"],
          ["He told me to go across the sky.", null, "clouds"],
          ["To see the clouds and feel the ___,", "sun", "clouds"],
          ["To fly in a ___ and have lots of fun.", "plane", "plane"],
        ].map(([line, answer, pic]) => ({ line, answer, image: img(pic) })),
      },
      grammar: { title: "Fix the sentence", titleVi: "Sửa câu sai", steps: [
        { step: "Step 1 · been + -ing", title: "Don’t forget -ing", titleVi: "Đừng quên -ing", formula: "have / has + been + verb-ing",
          arrows: [["We’ve been learn about transportation.", "We’ve been learning about transportation.", "Sau been: động từ thêm ing.", "After been, add ing.", "fix"]],
          en: "been is always followed by verb-ing here.", vi: "Sau been luôn là động từ -ing.", image: img("bus"),
          examples: [["We’ve been learning about transportation this morning.", "Sáng nay chúng mình học về phương tiện giao thông."]] },
        { step: "Step 2 · for / since", title: "for or since?", titleVi: "for hay since?", formula: "for + how long · since + a starting time",
          arrows: [["I’ve been waiting here since twenty minutes.", "I’ve been waiting here for twenty minutes.", "twenty minutes là khoảng thời gian → for.", "Twenty minutes is how long: for.", "fix"]],
          en: "for how long; since when it started.", vi: "for + bao lâu; since + lúc bắt đầu.", image: img("passengers"),
          examples: [["I’ve been waiting here for twenty minutes.", "Mình đã chờ ở đây hai mươi phút."]] },
        { step: "Step 3 · Word order · Trật tự", title: "all morning goes last", titleVi: "all morning đứng cuối", formula: "has + been + verb-ing + … + all morning",
          arrows: [["He’s all morning been playing tennis.", "He’s been playing tennis all morning.", "all morning đứng cuối câu.", "all morning goes at the end.", "fix"]],
          en: "Keep has been + -ing together; the time goes last.", vi: "Giữ has been + -ing liền nhau; thời gian đứng cuối.", image: img("play-tennis"),
          examples: [["He’s been playing tennis all morning.", "Cậu ấy đã chơi tennis cả buổi sáng."]] },
        { step: "Step 4 · so / however", title: "so or however?", titleVi: "so hay however?", formula: "so + a result · However, + a different idea",
          arrows: [["I was bored, however I visited my friend.", "I was bored, so I visited my friend.", "Kết quả → so.", "A result: so.", "fix"]],
          en: "so for a result; however for a different idea.", vi: "so cho kết quả; however cho ý trái ngược.", image: img("look-around"),
          examples: [["I was bored, so I visited my friend.", "Mình chán, nên mình đi thăm bạn."]] },
      ], slides: [
        { step: 1, bad: "We’ve been learn about transportation.", line: "[who:We|be:’ve been] [key:learning] [plain:about transportation].", vi: "been + -ing." },
        { step: 2, bad: "I’ve been waiting here since twenty minutes.", line: "[who:I|be:’ve been] [key:waiting] [plain:here] [ask:for] [plain:twenty minutes].", vi: "Khoảng thời gian → for." },
        { step: 2, top: "for or since?", line: "[ask:for] [plain:twenty minutes]", line2: "[ask:since] [plain:9:00 a.m.]", vi: "for + khoảng · since + mốc" },
        { step: 3, bad: "He’s all morning been playing tennis.", line: "[who:He|be:’s been] [key:playing] [plain:tennis] [ask:all morning].", vi: "all morning đứng cuối." },
        { step: 4, bad: "I was bored, however I visited my friend.", line: "[plain:I was bored,] [ask:so] [plain:I visited my friend].", vi: "Kết quả → so." },
        { step: 3, image: img("play-tennis"), top: "In order", build: [["[who:He|be:’s been]", "cậu ấy đã"], ["[key:playing]", "chơi"], ["[plain:tennis]", "tennis"], ["[ask:all morning].", "cả buổi sáng"]], vi: "Cậu ấy đã chơi tennis cả buổi sáng." },
        { step: 2, ask: { q: "[who:I|be:’ve been] [key:reading] [plain:this book] [ask:…] [plain:two o’clock].", a: "[who:I|be:’ve been] [key:reading] [plain:this book] [ask:since] [plain:two o’clock]." }, vi: "for hay since?", aVi: "Mình đã đọc cuốn sách này từ hai giờ." },
        { step: 4, image: img("submarine"), ask: { q: "[plain:(noun) a type of boat that travels under the water]", a: "[key:a submarine]" }, vi: "Đó là từ gì?", aVi: "tàu ngầm" },
      ] },
      oops: { wrong: "I’ve been waiting here since twenty minutes.", right: "I’ve been waiting here for twenty minutes.", tip: "for + how long; since + a starting time.", tipVi: "for + khoảng thời gian; since + mốc thời gian." },
    },
  ];

  /* questions: 10 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "What is the competition about?", ["transportation", "food", "festivals"], { image: img("story-2"), hint: "Read what Mr. Martin says." });
  mc("l1-02", "1", "Where is Mr. Martin from?", ["the Museum of Inventions", "a school", "the airport"], { image: img("story-1"), hint: "Read Fin’s line." });
  mc("l1-03", "1", "How long do the friends have?", ["two weeks", "two days", "two months"], { image: img("story-3"), hint: "“You have …”" });
  mc("l1-04", "1", "What is the first prize?", ["a ride in a hot-air balloon", "a new car", "a trip to the museum"], { image: img("story-4"), hint: "Tom says, “Wow! Fantastic!”" });
  mc("l1-05", "1", "Whose idea is a truck that can travel on water?", ["Kate’s", "Tom’s", "Ed’s"], { image: img("story-5"), passage: "Tom: How about a car that travels at a thousand kilometers an hour? Ed: Or a motorcycle that doesn’t need gas? Kate: Or a truck that can travel on water?", hint: "Read the three ideas." });
  tf("l1-06", "1", "Mr. Martin is from the Museum of Inventions.", true, { image: img("story-1"), hint: "Fin says so." });
  tf("l1-07", "1", "The competition is only for schools.", false, { hint: "It’s for local clubs and schools." });
  tf("l1-08", "1", "Tom doesn’t want to win the trip.", false, { image: img("story-6"), hint: "“I really want to win that trip!”" });
  blank("l1-09", "1", "Maybe we ___ look around the Museum of Inventions.", "should", [], { image: img("story-6"), hint: "Libby gives a kind idea." });
  scramble("l1-10", "1", "How long do we have?", { image: img("story-3"), hint: "Start with How long." });

  mc("l2-01", "2", "a type of closed boat that travels under the water", ["submarine", "yacht", "barge"], { image: img("submarine"), hint: "It goes under the water." });
  mc("l2-02", "2", "a boat with a sail, often used for racing", ["yacht", "barge", "submarine"], { image: img("yacht"), hint: "Look for the sail." });
  mc("l2-03", "2", "a motor vehicle with two wheels, that one or two people can ride on", ["motorcycle", "truck", "bus"], { image: img("motorcycle"), hint: "Two wheels." });
  mc("l2-04", "2", "a type of long, flat boat used in the past to carry things along canals and rivers", ["barge", "yacht", "submarine"], { image: img("barge"), hint: "Long and flat." });
  mc("l2-05", "2", "a flying vehicle with no wings, but with two long, thin parts on top that turn around very fast", ["helicopter", "hot-air balloon", "plane"], { image: img("helicopter"), hint: "No wings." });
  tf("l2-06", "2", "A truck is used for carrying things by road.", true, { image: img("truck"), hint: "Big and strong." });
  tf("l2-07", "2", "A hot-air balloon travels under the water.", false, { image: img("hot-air-balloon"), hint: "It carries people through the air." });
  mc("l2-08", "2", "I can’t go out this evening because I’m looking ___ my little brother.", ["after", "up", "around"], { image: img("look-after"), hint: "Keep him safe." });
  mc("l2-09", "2", "Can you look ___ this word in your dictionary, please?", ["up", "after", "forward to"], { image: img("look-up"), hint: "Find a word’s meaning." });
  blank("l2-10", "2", "I’m really looking forward ___ my birthday party tomorrow!", "to", [], { image: img("look-forward"), hint: "look forward …" });

  mc("l3-01", "3", "The lions have been lying there ___ 9:00 a.m.", ["since", "for", "all"], { image: img("lions-runway"), hint: "9:00 a.m. is a starting time." });
  mc("l3-02", "3", "Passengers have been waiting ___ five hours!", ["for", "since", "all"], { image: img("passengers"), hint: "five hours is how long." });
  mc("l3-03", "3", "Mom ___ cutting onions for the past ten minutes.", ["has been", "have been", "is been"], { hint: "Mom → has." });
  mc("l3-04", "3", "They have been ___ since twelve o’clock.", ["swimming", "swim", "swam"], { hint: "been + -ing" });
  mc("l3-05", "3", "Jenny has been cleaning her room ___.", ["all morning", "since two hours", "for nine o’clock"], { hint: "the whole morning" });
  tf("l3-06", "3", "Planes can’t leave the airport because of the lions.", true, { image: img("lions-runway"), hint: "The lions are in the way." });
  tf("l3-07", "3", "The manager wants to move the lions now.", false, { hint: "It’s too dangerous to move them." });
  tf("l3-08", "3", "The lions will move when the sun goes down.", true, { image: img("lions-runway"), hint: "Read the end of the news." });
  blank("l3-09", "3", "She’s been ___ a cake all morning. (make)", "making", [], { image: img("make-cake"), hint: "make → making (drop the e)." });
  scramble("l3-10", "3", "Tim has been running for an hour.", { image: img("run"), hint: "Start with Tim." });

  mc("l4-01", "4", "What has Professor invented?", ["a car that cleans itself", "a flying car", "a robot"], { image: img("chip-2"), hint: "Read panel 2." });
  mc("l4-02", "4", "Why is Chip wet?", ["The car has been spraying water at him.", "He has been swimming.", "It has been raining."], { image: img("chip-3"), hint: "Read Chip’s answer." });
  mc("l4-03", "4", "Max is tired because he ___ tennis.", ["has been playing", "have been playing", "has been play"], { image: img("tired"), hint: "he → has been + -ing" });
  mc("l4-04", "4", "The boys are cold because they ___ in the pool.", ["have been swimming", "has been swimming", "have been swim"], { image: img("cold"), hint: "they → have" });
  mc("l4-05", "4", "Have you been swimming? — No, I ___.", ["haven’t", "didn’t", "don’t"], { image: img("wet"), hint: "Answer with have." });
  tf("l4-06", "4", "The Professor is tired because he has been working on an invention.", true, { image: img("chip-1"), hint: "Read panel 1." });
  tf("l4-07", "4", "Chip has been swimming.", false, { image: img("chip-3"), hint: "“No, I haven’t!”" });
  mc("l4-08", "4", "Look at Ben. What has he been doing?", ["He’s been riding his bike.", "He’s been making a cake.", "He’s been running a race."], { image: img("ben-bike"), hint: "Look at the picture." });
  blank("l4-09", "4", "I’m wet because I have been ___ my dad’s car. (clean)", "cleaning", [], { image: img("wet"), hint: "been + -ing" });
  scramble("l4-10", "4", "What have you been doing?", { image: img("chip-1"), hint: "Start with What." });

  mc("l5-01", "5", "What did people use to travel across the desert?", ["camels", "horses", "elephants"], { image: img("camels"), hint: "“the ships of the desert”" });
  mc("l5-02", "5", "How long can camels survive without water?", ["a week or more", "a year", "a day"], { image: img("desert"), hint: "Read paragraph 1." });
  mc("l5-03", "5", "How can you explore Venice?", ["on foot and on the water", "by car", "by train"], { image: img("gondola"), hint: "There are no cars or trucks." });
  mc("l5-04", "5", "How do most local people in Venice travel today?", ["by water buses or private boats", "by gondola", "by truck"], { image: img("water-bus"), hint: "Gondolas are popular with tourists." });
  mc("l5-05", "5", "What do people use elephants to transport?", ["logs", "machines", "water"], { image: img("elephant"), hint: "Read the last sentence." });
  tf("l5-06", "5", "There are about 400 bridges in Venice.", true, { image: img("gondola"), hint: "Read paragraph 2." });
  tf("l5-07", "5", "Elephants help people go into the mountains.", false, { image: img("forest"), hint: "Thick forests, not mountains." });
  tf("l5-08", "5", "Camels can shut their ears and noses to stop sand going in.", true, { image: img("camels"), hint: "Read paragraph 1." });
  blank("l5-09", "5", "Elephants walk on their ___, so they can keep their balance on wet mud.", "toes", [], { image: img("elephant"), hint: "Not on their whole feet." });
  scramble("l5-10", "5", "Camels can carry heavy loads.", { image: img("camels"), hint: "Start with Camels." });

  mc("l6-01", "6", "(adj) not for everyone to use", ["private", "local", "ideal"], { image: img("private"), hint: "Only for some people." });
  mc("l6-02", "6", "(verb) to join two places so that you can go from one to the other", ["connect", "balance", "transport"], { image: img("connect"), hint: "Bridges do this." });
  mc("l6-03", "6", "(adj) the best possible thing", ["ideal", "private", "local"], { image: img("ideal"), hint: "Camels are … for the desert." });
  mc("l6-04", "6", "(adj) they live in the place you are talking about", ["local", "ideal", "private"], { image: img("local"), hint: "… people" });
  mc("l6-05", "6", "Elephants can keep their ___ even on wet mud.", ["balance", "loads", "logs"], { image: img("balance"), hint: "They don’t fall over." });
  tf("l6-06", "6", "This is mud.", true, { image: img("mud"), hint: "Wet, soft earth." });
  tf("l6-07", "6", "A log is a kind of boat.", false, { image: img("log"), hint: "It’s a big piece of a tree." });
  tf("l6-08", "6", "Mr. Jones is a helicopter pilot.", true, { image: img("helicopter-pilot"), hint: "The listening, track 39." });
  blank("l6-09", "6", "I normally travel to school ___ foot.", "on", [], { hint: "Walking: … foot." });
  scramble("l6-10", "6", "I’d like to travel in a hot-air balloon.", { image: img("hot-air-balloon"), hint: "Start with I’d." });

  mc("l7-01", "7", "What does a process diagram show?", ["how something complicated works", "a story about a trip", "a letter to a friend"], { image: img("balloon-up"), hint: "Read the tips." });
  mc("l7-02", "7", "To move the balloon up, the pilot ___ gas.", ["releases", "pulls", "turns"], { image: img("balloon-up"), hint: "The burner heats it." });
  mc("l7-03", "7", "To move the balloon down, the pilot pulls a ___.", ["rope", "burner", "basket"], { image: img("rope"), hint: "It opens the envelope." });
  mc("l7-04", "7", "Hot gas moves up, ___ the balloon lifts off the ground.", ["so", "however", "because"], { image: img("burners"), hint: "A result." });
  mc("l7-05", "7", "Barges were built to move things by river. ___, trucks are used more often now.", ["However", "So", "Because"], { image: img("barge"), hint: "A different idea." });
  tf("l7-06", "7", "The pilot can turn the balloon.", false, { image: img("balloon-wind"), hint: "It goes with the wind." });
  tf("l7-07", "7", "People and the pilot stand in the basket.", true, { image: img("basket"), hint: "Look at the diagram." });
  tf("l7-08", "7", "The wind blows in different directions at different heights.", true, { image: img("wind"), hint: "Read step 3." });
  blank("l7-09", "7", "Wind speed is very important. ___, the pilot must always check it before flying.", "So", ["so"], { image: img("wind"), hint: "A result." });
  scramble("l7-10", "7", "The burner heats the gas.", { image: img("burners"), hint: "Start with The burner." });

  mc("l8-01", "8", "(noun) a type of boat that travels under the water", ["submarine", "yacht", "gondola"], { image: img("submarine"), hint: "Under the water." });
  mc("l8-02", "8", "(verb) to walk around a place looking at things", ["look around", "look up", "look after"], { image: img("look-around"), hint: "In a museum …" });
  mc("l8-03", "8", "Which sentence is correct?", ["We’ve been learning about transportation this morning.", "We’ve been learn about transportation this morning.", "We’ve learning about transportation this morning."], { hint: "been + -ing" });
  mc("l8-04", "8", "I’ve been waiting here ___ twenty minutes.", ["for", "since", "all"], { image: img("passengers"), hint: "How long?" });
  mc("l8-05", "8", "Which sentence is correct?", ["He’s been playing tennis all morning.", "He’s all morning been playing tennis.", "He’s been all morning playing tennis."], { image: img("play-tennis"), hint: "all morning goes last." });
  mc("l8-06", "8", "What’s the name of the traditional boats in Venice?", ["gondolas", "barges", "yachts"], { image: img("gondola"), hint: "Tourists love them." });
  mc("l8-07", "8", "I was bored, ___ I visited my friend.", ["so", "however", "but"], { hint: "A result." });
  tf("l8-08", "8", "“Private” means for everyone to use.", false, { image: img("private"), hint: "Not for everyone." });
  blank("l8-09", "8", "To sail in a ___ and look for old caves.", "yacht", [], { image: img("yacht"), hint: "The song: a boat with a sail." });
  blank("l8-10", "8", "To fly in a ___ and have lots of fun.", "plane", [], { image: img("plane"), hint: "The song: across the sky." });

  mc("mx-01", "mix", "Which travels on water?", ["a barge", "a truck", "a helicopter"], { image: img("barge"), hint: "Canals and rivers." });
  mc("mx-02", "mix", "Which travels in the air?", ["a hot-air balloon", "a submarine", "a bus"], { image: img("hot-air-balloon"), hint: "Up in the sky." });
  mc("mx-03", "mix", "The friends have been ___ ideas all afternoon.", ["drawing", "draw", "drew"], { image: img("story-5"), hint: "been + -ing" });
  tf("mx-04", "mix", "A gondola is a traditional row boat.", true, { image: img("gondola"), hint: "Venice." });
  mc("mx-05", "mix", "Has Tim been playing soccer? — Yes, he ___.", ["has", "is", "did"], { image: img("tim-soccer"), hint: "Answer with has." });
  scramble("mx-06", "mix", "The balloon goes with the wind.", { image: img("balloon-wind"), hint: "Start with The balloon." });

  /* the big review draws the prize balloon part by part, then the land, water and sky it flies over: each part is a word from the unit */
  const collectWords = [["7", 2, "basket"], ["7", 1, "tanks"], ["7", 0, "burner"], ["7", 4, "ropes"], ["7", 3, "envelope"], ["7", 5, "wind"],
    ["8", 7, "clouds"], ["2", 1, "helicopter"], ["8", 6, "plane"], ["2", 3, "yacht"], ["2", 2, "submarine"], ["8", 0, "train"]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff6-unit4-future-blueprints", title: "Future Blueprints", titleWords: ["Future", "Blueprints"], course: "Family and Friends 6 · Unit 4", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "the Museum of Inventions competition: the child drafts a transport invention on blueprint paper, one numbered drawing sheet per lesson",
      navigation: "an engineering drawing’s title block: a row of numbered sheet cells (SHEET 01 to 08), then the balloon build, the parts bin and the games",
      signature: "word spec cards get an inspector’s CHECKED stamp once heard; grammar drawn as diagrams with dimension arrows; a blueprint hot-air balloon assembled part by part in the big review",
      fonts: ["Chakra Petch", "Signika", "Itim"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["blueprint grid", "registration marks", "title block", "dimension lines", "rubber stamps"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Libby, Tom, Ed and Kate spread big blueprint drawings on a table at the Museum of Inventions, with a hot-air balloon outside the window",
      line: "Draw eight blueprint sheets and build the prize balloon with Libby.", lineVi: "Vẽ tám bản vẽ kỹ thuật và cùng Libby lắp khinh khí cầu giải thưởng.", start: "Open the drawings", focus: "50% 45%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby holding a pencil and a rolled-up blueprint",
      hello: "Hi, I’m Libby! We only have two weeks to finish our invention. Help me check every part, and we can build the balloon!", helloVi: "Chào, mình là Libby! Chúng mình chỉ có hai tuần để hoàn thành phát minh. Giúp mình kiểm tra từng bộ phận để lắp khinh khí cầu nhé!" },
    lessons,
    final: {
      intro: "The prize balloon is still only a blueprint. Answer a question to build each of its twelve parts.",
      introVi: "Khinh khí cầu giải thưởng mới chỉ là bản vẽ. Trả lời đúng để lắp từng bộ phận trong mười hai bộ phận.",
      summary: [
        { lesson: "The competition", lessonVi: "Cuộc thi", cue: "How long do we have?", cueVi: "Chúng em có bao lâu?", reply: "You have two weeks. Maybe we should look around the museum.", replyVi: "Các em có hai tuần. Có lẽ chúng ta nên tham quan bảo tàng.", key: "He’d like to + verb · should + verb", keyVi: "He’d like to + động từ · should + động từ" },
        { lesson: "Ways to travel", lessonVi: "Các phương tiện", cue: "What’s a submarine?", cueVi: "Tàu ngầm là gì?", reply: "It’s a type of closed boat that travels under the water.", replyVi: "Là một loại tàu kín đi dưới nước.", key: "a + noun + that … · look after / up / around / forward to", keyVi: "a + danh từ + that … · các cụm với look" },
        { lesson: "Lions on the runway", lessonVi: "Sư tử trên đường băng", cue: "How long have the passengers been waiting?", cueVi: "Hành khách đã chờ bao lâu?", reply: "They’ve been waiting for five hours.", replyVi: "Họ đã chờ suốt năm tiếng.", key: "have been + -ing · for / since / all morning", keyVi: "have been + -ing · for / since / all morning" },
        { lesson: "The car that cleans itself", lessonVi: "Chiếc ô tô tự rửa", cue: "Why are you wet? Have you been swimming?", cueVi: "Sao cháu ướt thế? Cháu vừa đi bơi à?", reply: "No, I haven’t! The car has been spraying water at me!", replyVi: "Không ạ! Chiếc ô tô vừa phun nước vào cháu!", key: "evidence now → has been + -ing", keyVi: "còn dấu hiệu → has been + -ing" },
        { lesson: "Transportation around the world", lessonVi: "Phương tiện khắp thế giới", cue: "Why are camels ideal for the desert?", cueVi: "Vì sao lạc đà lý tưởng cho sa mạc?", reply: "Because they can survive for a week or more without water.", replyVi: "Vì chúng sống được một tuần hoặc hơn mà không cần nước.", key: "on foot · by water bus · so", keyVi: "on foot · by + phương tiện · so" },
        { lesson: "Ideal for the job", lessonVi: "Lý tưởng cho công việc", cue: "Which would you like to travel on?", cueVi: "Em muốn đi phương tiện nào?", reply: "I’d like to travel on a camel because it would be fun.", replyVi: "Mình muốn cưỡi lạc đà vì sẽ rất vui.", key: "I’d like to travel on / in … · it would be …", keyVi: "I’d like to travel on / in … · it would be …" },
        { lesson: "How a balloon works", lessonVi: "Khinh khí cầu hoạt động thế nào", cue: "How do you move the balloon down?", cueVi: "Làm sao để hạ khinh khí cầu?", reply: "To move the balloon down, the pilot pulls a rope.", replyVi: "Để hạ xuống, phi công kéo một sợi dây.", key: "so = a result · However = a different idea", keyVi: "so = kết quả · However = ý trái ngược" },
        { lesson: "My friend told me", lessonVi: "Bạn tôi bảo tôi", cue: "Correct it: I’ve been waiting since twenty minutes.", cueVi: "Sửa câu: I’ve been waiting since twenty minutes.", reply: "I’ve been waiting for twenty minutes.", replyVi: "Mình đã chờ hai mươi phút.", key: "twenty minutes → for", keyVi: "twenty minutes → for" },
      ],
      stories: [
        { title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) },
        { title: lessons[3].story.title, titleVi: lessons[3].story.titleVi, right: lessons[3].story.right, lines: lessons[3].story.panels.flatMap((p) => p.lines) },
      ],
      stop: img("hero"),
    },
    collect: {
      lock: "blueprint",
      items: collectWords.map(([l, i, part]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, part }; }),
      board: "{n} of {total} parts built", boardVi: "Đã lắp {n}/{total} bộ phận",
      got: "Built! {word} is checked.", gotVi: "Đã lắp: {vi}!",
      all: "The balloon is ready! Up, up and away!", allVi: "Khinh khí cầu đã sẵn sàng! Bay lên nào!",
      some: "Keep building: more parts to check.", someVi: "Lắp tiếp nào: còn bộ phận chưa kiểm tra.",
      again: "Build it again", againVi: "Lắp lại từ đầu",
      how: "Answer the question. A right answer builds the next part.",
      finish: "The balloon is ready!", cheerAll: "What an inventor!", cheerSome: "Nice building!",
    },
    questions: Q,
  };
})();
