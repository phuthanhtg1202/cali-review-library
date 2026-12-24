/* Ground Control, Family and Friends 6 Unit 11 “Space travel!” (Student Book pages 108–114).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/groundcontrol.js.
   Words, grammar and the story follow the teacher's own Cali reminder sheets for Lessons 1–7 of this unit.
   The two poems (Lessons 5 and 7) and the listening lines (Lesson 6) are short versions written for this review;
   the book's own texts and recordings are on pages 112–114. Every picture under assets/img/ is a blank placeholder
   for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the porthole's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#0e1030", accent1: "#8ff0dc", accent2: "#5b3fd4", accent3: "#ffb0c8", accent4: "#1d6f96", paper: "#f2f3ff", ink: "#14162b" };

  const story = {
    title: "The dolphin on the beach", titleVi: "Chú cá heo trên bãi biển", right: ["Libby", "Tom"],
    source: "The story as the class reads it on the Cali reminder sheet (Student Book page 108).",
    panels: [
      { image: img("story-1"), alt: "Kate and Tom stand on the beach in the evening and look at a grey fin in the water", lines: [
        ["Kate", "Do you really think it’s a shark?", "Bạn thật sự nghĩ đó là cá mập à?"]] },
      { image: img("story-2"), alt: "Ed points at a dolphin lying in the shallow water near the sand", lines: [
        ["Ed", "Look! It isn’t a shark. It’s a dolphin! It’s in trouble. Come on!", "Nhìn kìa! Đó không phải cá mập. Đó là cá heo! Nó đang gặp nguy. Đi nào!"]] },
      { image: img("story-3"), alt: "Libby kneels by the dolphin with a bottle of water while Ed and Kate run off along the beach", lines: [
        ["Libby", "Ed, Kate, please go and tell Fin!", "Ed, Kate, các bạn đi báo cho anh Fin nhé!"],
        ["Libby", "Tom, we must pour water on the dolphin.", "Tom, chúng ta phải đổ nước lên người cá heo."]] },
      { image: img("story-4"), alt: "Tom pours water while Libby explains; a small picture of a TV interview floats in a thought bubble", lines: [
        ["Tom", "How do you know what to do?", "Sao bạn biết phải làm gì?"],
        ["Libby", "I saw an interview on TV once. The host asked an expert what to do if there was a dolphin on the beach. He explained everything.", "Mình từng xem một buổi phỏng vấn trên TV. Người dẫn chương trình hỏi một chuyên gia phải làm gì nếu có cá heo mắc cạn. Ông ấy giải thích mọi thứ."]] },
      { image: img("story-5"), alt: "It is getting dark; Tom points at a bright light with a tail in the starry sky while Libby keeps pouring water", lines: [
        ["Tom", "Is that a comet or a shooting star?", "Kia là sao chổi hay sao băng vậy?"],
        ["Libby", "I don’t know, Tom. Let’s just keep putting water on the dolphin.", "Mình không biết, Tom ạ. Cứ tiếp tục đổ nước lên cá heo đã."]] },
      { image: img("story-6"), alt: "Under the stars, Libby and Tom look at the sea; the dolphin waits in the shallow water", lines: [
        ["Libby", "We need to move this dolphin back into the sea.", "Chúng ta cần đưa chú cá heo này trở lại biển."],
        ["Libby", "The others will come back soon, and they will help us.", "Các bạn kia sẽ sớm quay lại và giúp chúng ta."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 108) ---------- */
    {
      id: "1", title: "The dolphin on the beach", titleVi: "Chú cá heo trên bãi biển", sub: "It isn’t a shark. It’s a dolphin, and it’s in trouble!", subVi: "Đó không phải cá mập. Đó là cá heo, và nó đang gặp nguy!",
      stop: img("story-2"), page: 108,
      words: [
        w("a shark?", "cá mập?", "story-1", "Do you really think it’s a shark?", "Bạn thật sự nghĩ đó là cá mập à?", { scene: true, tag: "sea" }),
        w("It’s in trouble!", "Nó đang gặp nguy!", "story-2", "It isn’t a shark. It’s a dolphin! It’s in trouble.", "Đó không phải cá mập. Đó là cá heo! Nó đang gặp nguy.", { scene: true, tag: "sea" }),
        w("pour water", "đổ nước", "story-3", "We must pour water on the dolphin.", "Chúng ta phải đổ nước lên người cá heo.", { scene: true, tag: "sea" }),
        w("an interview", "buổi phỏng vấn", "story-4", "I saw an interview on TV once.", "Mình từng xem một buổi phỏng vấn trên TV.", { scene: true, tag: "talk" }),
        w("a comet or a shooting star?", "sao chổi hay sao băng?", "story-5", "Is that a comet or a shooting star?", "Kia là sao chổi hay sao băng vậy?", { scene: true, tag: "sky" }),
        w("back into the sea", "trở lại biển", "story-6", "We need to move this dolphin back into the sea.", "Chúng ta cần đưa chú cá heo này trở lại biển.", { scene: true, tag: "sea" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Not that · Không phải", title: "Say what it is", titleVi: "Nói đó là gì", formula: "It isn’t + a shark. → It’s + a dolphin!",
          en: "Say no, then say what it really is.", vi: "Nói không phải, rồi nói nó thật ra là gì.", image: img("story-2"),
          examples: [["It isn’t a shark. It’s a dolphin!", "Đó không phải cá mập. Đó là cá heo!"], ["Is that a comet or a shooting star?", "Kia là sao chổi hay sao băng?"]] },
        { step: "Step 2 · Must · Phải", title: "Say what we have to do", titleVi: "Nói việc phải làm", formula: "We + must + pour water + on the dolphin",
          en: "Use must + verb for something very important.", vi: "Dùng must + động từ cho việc rất quan trọng.", image: img("story-3"),
          examples: [["We must pour water on the dolphin.", "Chúng ta phải đổ nước lên người cá heo."], ["We need to move this dolphin back into the sea.", "Chúng ta cần đưa chú cá heo trở lại biển."]] },
        { step: "Step 3 · Keep going · Tiếp tục", title: "Don’t stop!", titleVi: "Đừng dừng lại!", formula: "Let’s + keep + verb-ing",
          en: "After keep, the verb ends in -ing.", vi: "Sau keep, động từ thêm -ing.", image: img("story-5"),
          examples: [["Let’s just keep putting water on the dolphin.", "Cứ tiếp tục đổ nước lên cá heo đã."]] },
        { step: "Step 4 · Soon · Sắp", title: "Say what will happen", titleVi: "Nói điều sẽ xảy ra", formula: "The others + will + come back + soon",
          en: "Use will for what you think will happen.", vi: "Dùng will cho điều em nghĩ sẽ xảy ra.", image: img("story-6"),
          examples: [["The others will come back soon.", "Các bạn kia sẽ sớm quay lại."], ["They will help us.", "Họ sẽ giúp chúng ta."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "A shark?", line: "[be:Is] [who:it] [plain:a] [key:shark]?", vi: "Đó là cá mập à?" },
        { step: 1, image: img("story-2"), top: "No!", build: [["[who:It] [be:isn’t] [plain:a shark].", "đó không phải cá mập"], ["[who:It|be:’s] [plain:a] [key:dolphin]!", "đó là cá heo"]], vi: "Đó không phải cá mập. Đó là cá heo!" },
        { step: 1, image: img("story-5"), top: "Which one?", line: "[be:Is] [who:that] [plain:a] [key:comet] [ask:or] [plain:a] [key:shooting star]?", vi: "Kia là sao chổi hay sao băng?" },
        { step: 2, image: img("story-3"), top: "Very important", build: [["[who:We]", "chúng ta"], ["[be:must]", "phải"], ["[key:pour water]", "đổ nước"], ["[plain:on the dolphin].", "lên cá heo"]], vi: "Chúng ta phải đổ nước lên cá heo." },
        { step: 2, bad: "We must to pour water.", line: "[who:We] [be:must] [key:pour] [plain:water].", vi: "Sau must không có to." },
        { step: 3, image: img("story-5"), top: "Keep going", build: [["[ask:Let’s]", "chúng ta hãy"], ["[be:keep]", "tiếp tục"], ["[key:putting] [plain:water on it].", "đổ nước lên nó"]], vi: "Cứ tiếp tục đổ nước lên nó." },
        { step: 3, pair: ["put", "keep putting"], mark: "→", vi: "keep + động từ thêm -ing", say: "put. keep putting." },
        { step: 4, image: img("story-6"), top: "Soon", build: [["[who:The others]", "các bạn kia"], ["[be:will]", "sẽ"], ["[key:come back] [plain:soon].", "sớm quay lại"]], vi: "Các bạn kia sẽ sớm quay lại." },
        { step: 1, image: img("story-2"), ask: { q: "[be:Is] [who:it] [plain:a] [key:shark]?", a: "[plain:No.] [who:It|be:’s] [plain:a] [key:dolphin]!" }, vi: "Đó là cá mập à?", aVi: "Không. Đó là cá heo!" },
        { step: 2, image: img("story-3"), ask: { q: "[ask:What] [be:must] [who:they] [key:do]?", a: "[who:They] [be:must] [key:pour water] [plain:on the dolphin]." }, vi: "Các bạn phải làm gì?", aVi: "Các bạn phải đổ nước lên cá heo." },
      ] },
      story,
      oops: { wrong: "Let’s keep put water on the dolphin.", right: "Let’s keep putting water on the dolphin.", tip: "After keep, add -ing to the verb.", tipVi: "Sau keep, động từ thêm -ing." },
    },

    /* ---------- Lesson 2 · Words (page 109) ---------- */
    {
      id: "2", title: "Space words", titleVi: "Từ vựng không gian", sub: "Eight space words, and come back, come in, come out, come over", subVi: "Tám từ về không gian, và come back, come in, come out, come over",
      stop: img("space-station"), page: 109, cols: 4,
      words: [
        w("a shooting star", "sao băng", "shooting-star", "A shooting star flew across the sky. Make a wish!", "Một ngôi sao băng bay ngang bầu trời. Ước đi!", { tag: "sky" }),
        w("the solar system", "hệ mặt trời", "solar-system", "The solar system is the sun and all the planets.", "Hệ mặt trời gồm mặt trời và tất cả các hành tinh.", { tag: "sky" }),
        w("a space station", "trạm không gian", "space-station", "Astronauts live and work on a space station.", "Phi hành gia sống và làm việc trên trạm không gian.", { tag: "ship" }),
        w("a comet", "sao chổi", "comet", "A comet looks like a bright star with a long tail.", "Sao chổi trông như ngôi sao sáng có đuôi dài.", { tag: "sky" }),
        w("a constellation", "chòm sao", "constellation", "A constellation is a group of stars with a name.", "Chòm sao là một nhóm sao có tên gọi.", { tag: "sky" }),
        w("a space shuttle", "tàu con thoi", "space-shuttle", "A space shuttle carries people into space and back.", "Tàu con thoi chở người lên vũ trụ rồi quay về.", { tag: "ship" }),
        w("an astronaut", "phi hành gia", "astronaut", "An astronaut is a person who travels in space.", "Phi hành gia là người du hành vũ trụ.", { tag: "talk" }),
        w("a telescope", "kính thiên văn", "telescope", "We looked at the stars through Jack’s telescope.", "Chúng mình ngắm sao qua kính thiên văn của Jack.", { tag: "ship" }),
        w("come back", "quay lại", "come-back", "Come back! You forgot your cell phone!", "Quay lại đi! Bạn quên điện thoại rồi!", { tag: "come" }),
        w("come in", "đi vào", "come-in", "Please come in and sit down.", "Mời vào và ngồi xuống.", { tag: "come" }),
        w("come out", "xuất hiện, ló ra", "come-out", "The sky was dark, and the stars started to come out.", "Trời tối và những vì sao bắt đầu xuất hiện.", { tag: "come" }),
        w("come over", "ghé chơi nhà", "come-over", "Can you come over this afternoon?", "Chiều nay bạn ghé nhà mình được không?", { tag: "come" }),
      ],
      grammar: { title: "Working with words: come + a little word", titleVi: "Làm việc với từ: come + một từ nhỏ", steps: [
        { step: "Step 1 · Back · Quay lại", title: "come back = return", titleVi: "come back = trở về", formula: "come + back → return",
          arrows: [["return", "come back", "Trở về một nơi → come back."], ["You forgot it!", "Come back!", "Gọi ai đó quay lại."]],
          en: "Come back means go to a place again.", vi: "Come back là quay lại một nơi.", image: img("come-back"),
          examples: [["Come back! You forgot your cell phone!", "Quay lại đi! Bạn quên điện thoại rồi!"], ["The others will come back soon.", "Các bạn kia sẽ sớm quay lại."]] },
        { step: "Step 2 · In · Vào", title: "come in = enter", titleVi: "come in = đi vào", formula: "come + in → enter a place",
          arrows: [["enter", "come in", "Bước vào một nơi → come in."], ["Hello!", "Come in and sit down!", "Mời khách vào nhà."]],
          en: "Come in means go into a room or a house.", vi: "Come in là đi vào phòng hoặc vào nhà.", image: img("come-in"),
          examples: [["Please come in and sit down.", "Mời vào và ngồi xuống."]] },
        { step: "Step 3 · Out · Ló ra", title: "come out = appear", titleVi: "come out = xuất hiện", formula: "the stars / the sun + come out",
          arrows: [["appear", "come out", "Hiện ra, ló ra → come out."], ["The sun comes out.", "The sun came out.", "Chuyện đã xảy ra → came (quá khứ của come)."]],
          en: "The sun, the moon and the stars come out.", vi: "Mặt trời, mặt trăng, các vì sao “come out” (ló ra).", image: img("come-out"),
          examples: [["The stars started to come out.", "Những vì sao bắt đầu ló ra."], ["The sun came out.", "Mặt trời ló ra."]] },
        { step: "Step 4 · Over · Ghé chơi", title: "come over = visit", titleVi: "come over = ghé thăm", formula: "Can you + come over + this afternoon?",
          arrows: [["visit my house", "come over", "Đến nhà ai chơi → come over."], ["Can you come over?", "Yes, I’d love to.", "Trả lời lời mời thật lịch sự."]],
          en: "Come over means visit someone at home.", vi: "Come over là ghé chơi nhà ai đó.", image: img("come-over"),
          examples: [["Can you come over this afternoon?", "Chiều nay bạn ghé nhà mình được không?"], ["Yes, I’d love to.", "Được, mình rất thích."]] },
      ], slides: [
        { step: 1, image: img("come-back"), top: "Return", pair: ["return", "come back"], vi: "come back = quay lại", say: "return. come back." },
        { step: 1, image: img("come-back"), build: [["[key:Come back]!", "quay lại đi"], ["[who:You] [be:forgot] [plain:your phone]!", "bạn quên điện thoại rồi"]], vi: "Quay lại đi! Bạn quên điện thoại rồi!" },
        { step: 2, image: img("come-in"), top: "Enter", pair: ["enter", "come in"], vi: "come in = đi vào", say: "enter. come in." },
        { step: 2, image: img("come-in"), build: [["[ask:Please]", "mời"], ["[key:come in]", "vào"], ["[plain:and sit down].", "và ngồi xuống"]], vi: "Mời vào và ngồi xuống." },
        { step: 3, image: img("come-out"), top: "Appear", pair: ["appear", "come out"], vi: "come out = ló ra, xuất hiện", say: "appear. come out." },
        { step: 3, image: img("come-out"), build: [["[who:The stars]", "các vì sao"], ["[be:started to]", "bắt đầu"], ["[key:come out].", "ló ra"]], vi: "Các vì sao bắt đầu ló ra." },
        { step: 4, image: img("come-over"), top: "Visit", pair: ["visit someone at home", "come over"], vi: "come over = ghé chơi nhà", say: "visit someone at home. come over." },
        { step: 4, image: img("come-over"), build: [["[be:Can] [who:you]", "bạn có thể"], ["[key:come over]", "ghé chơi nhà"], ["[plain:this afternoon]?", "chiều nay"]], vi: "Chiều nay bạn ghé nhà mình được không?" },
        { step: 3, image: img("shooting-star"), ask: { q: "[who:The stars] [be:started to] [key:come] [ask:___]. [plain:in / out]?", a: "[key:come out]." }, vi: "Các vì sao bắt đầu ló ra: in hay out?", aVi: "come out (ló ra)." },
        { step: 2, image: img("come-in"), ask: { q: "[ask:Knock knock!] [plain:What do you say?]", a: "[key:Come in]!" }, vi: "Có người gõ cửa. Em nói gì?", aVi: "Mời vào!" },
      ] },
      oops: { wrong: "Please come over and sit down in the classroom.", right: "Please come in and sit down.", tip: "Go into a room: come in. Visit a house: come over.", tipVi: "Vào phòng: come in. Ghé chơi nhà: come over." },
    },

    /* ---------- Lesson 3 · Reported questions (page 110) ---------- */
    {
      id: "3", title: "The reporter’s questions", titleVi: "Câu hỏi của phóng viên", sub: "A TV interview with an astronaut: what did the reporter ask?", subVi: "Buổi phỏng vấn phi hành gia trên TV: phóng viên đã hỏi gì?",
      stop: img("interview"), page: 110,
      words: [
        w("a reporter", "phóng viên", "reporter", "The reporter asked the astronaut some questions.", "Phóng viên hỏi phi hành gia vài câu.", { tag: "talk" }),
        w("an interview on TV", "buổi phỏng vấn trên TV", "interview", "Last night, I watched an interview on TV.", "Tối qua mình xem một buổi phỏng vấn trên TV.", { tag: "talk" }),
        w("do research", "làm nghiên cứu", "research", "The astronaut said he was doing some research.", "Phi hành gia nói anh ấy đang làm nghiên cứu.", { tag: "ship" }),
        w("fix a satellite", "sửa vệ tinh", "satellite", "He fixed a satellite last week.", "Tuần trước anh ấy đã sửa một vệ tinh.", { tag: "ship" }),
        w("land on Earth", "hạ cánh xuống Trái Đất", "landing", "He was landing back on Earth in four days.", "Bốn ngày nữa anh ấy sẽ hạ cánh về Trái Đất.", { tag: "sky" }),
        w("proud", "tự hào", "proud", "Dad said that he was very proud of me.", "Bố nói bố rất tự hào về mình.", { tag: "talk" }),
      ],
      grammar: { title: "Reported speech: Wh- questions", titleVi: "Câu tường thuật: câu hỏi Wh-", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "He asked him where he was", titleVi: "Anh ấy hỏi anh ta đang ở đâu", formula: "“Where are you?” → asked + him + where + he + was",
          arrows: [["Where are you?", "where he was", "Câu tường thuật không phải câu hỏi: he đứng trước was."], ["are", "was", "Lùi một thì: hiện tại → quá khứ."], ["you", "he", "Đổi đại từ theo người được hỏi."]],
          en: "In a reported question, he comes before was.", vi: "Trong câu hỏi tường thuật, he đứng trước was.", image: img("interview"),
          examples: [["“Where are you?” He asked him where he was.", "“Anh ở đâu?” Anh ấy hỏi anh ta đang ở đâu."]] },
        { step: "Step 2 · Why · Tại sao", title: "He asked him why he was in space", titleVi: "Anh ấy hỏi vì sao anh ta ở trên vũ trụ", formula: "“Why are you + in space?” → asked + him + why + he + was + in space",
          arrows: [["Why are you in space?", "why he was in space", "Giữ từ để hỏi why, rồi chủ ngữ + động từ."], ["?", ".", "Câu tường thuật kết thúc bằng dấu chấm."]],
          en: "Keep the question word, then he + was.", vi: "Giữ từ để hỏi, rồi he + was.", image: img("research"),
          examples: [["He asked him why he was in space.", "Anh ấy hỏi vì sao anh ta ở trên vũ trụ."]] },
        { step: "Step 3 · What … do · Làm gì", title: "He asked him what he did", titleVi: "Anh ấy hỏi anh ta làm gì", formula: "“What do you do?” → asked + him + what + he + did",
          arrows: [["do you do", "he did", "Bỏ trợ động từ do."], ["do", "did", "Hiện tại → quá khứ: do → did."]],
          en: "There is no do or does in a reported question.", vi: "Câu hỏi tường thuật không có do / does.", image: img("satellite"),
          examples: [["“What do you do every day?” He asked him what he did every day.", "“Hằng ngày anh làm gì?” Anh ấy hỏi anh ta hằng ngày làm gì."]] },
        { step: "Step 4 · Who, When · Ai, Khi nào", title: "Who else was there? When was he landing?", titleVi: "Còn ai ở đó? Khi nào hạ cánh?", formula: "asked + him + who else / when + subject + was …",
          arrows: [["Who else is at the space station?", "who else was at the space station", "is → was."], ["When are you landing?", "when he was landing", "are landing → was landing; he đứng trước was."]],
          en: "Who and when work the same way.", vi: "Who và when cũng làm như vậy.", image: img("landing"),
          examples: [["He asked him who else was at the space station.", "Anh ấy hỏi còn ai khác ở trạm không gian."], ["He asked him when he was landing.", "Anh ấy hỏi khi nào anh ta hạ cánh."]] },
      ], slides: [
        { step: 1, image: img("interview"), top: "The question", line: "“[ask:Where] [be:are] [who:you]?”", vi: "“Anh đang ở đâu?”" },
        { step: 1, image: img("interview"), top: "Report it", build: [["[who:He] [be:asked] [plain:him]", "anh ấy hỏi anh ta"], ["[ask:where]", "ở đâu"], ["[who:he]", "anh ta"], ["[key:was].", "đang ở"]], vi: "Anh ấy hỏi anh ta đang ở đâu." },
        { step: 1, pair: ["are you", "he was"], mark: "→", vi: "Đảo lại: he trước was; are → was.", say: "are you. he was." },
        { step: 1, bad: "He asked him where was he.", line: "[who:He] [be:asked] [plain:him] [ask:where] [who:he] [key:was].", vi: "he đứng trước was." },
        { step: 2, image: img("research"), top: "Why?", build: [["[who:He] [be:asked] [plain:him]", "anh ấy hỏi anh ta"], ["[ask:why]", "vì sao"], ["[who:he] [key:was]", "anh ta ở"], ["[plain:in space].", "trên vũ trụ"]], vi: "Anh ấy hỏi vì sao anh ta ở trên vũ trụ." },
        { step: 3, image: img("satellite"), top: "The question", line: "“[ask:What] [be:do] [who:you] [key:do]?”", vi: "“Anh làm gì?”" },
        { step: 3, image: img("satellite"), top: "No do!", line: "[who:He] [be:asked] [plain:him] [ask:what] [who:he] [key:did].", vi: "Bỏ do; do → did." },
        { step: 3, bad: "He asked him what did he do.", line: "[who:He] [be:asked] [plain:him] [ask:what] [who:he] [key:did].", vi: "Không có do / did ở giữa câu." },
        { step: 4, image: img("space-station"), top: "Who else?", build: [["[who:He] [be:asked] [plain:him]", "anh ấy hỏi anh ta"], ["[ask:who else]", "còn ai khác"], ["[key:was] [plain:at the station].", "ở trạm"]], vi: "Anh ấy hỏi còn ai khác ở trạm." },
        { step: 4, image: img("landing"), top: "When?", line: "[who:He] [be:asked] [plain:him] [ask:when] [who:he] [key:was landing].", vi: "Anh ấy hỏi khi nào anh ta hạ cánh." },
        { step: 1, image: img("reporter"), ask: { q: "“[ask:Where] [be:are] [who:you]?” → [who:She] [be:asked] [plain:me] …", a: "[ask:where] [who:I] [key:was]." }, vi: "“Bạn ở đâu?” → Cô ấy hỏi mình …", aVi: "… mình đang ở đâu." },
        { step: 3, image: img("astronaut"), ask: { q: "“[ask:What] [be:do] [who:you] [key:like]?” → [who:He] [be:asked] [plain:her] …", a: "[ask:what] [who:she] [key:liked]." }, vi: "“Bạn thích gì?” → Anh ấy hỏi cô ấy …", aVi: "… cô ấy thích gì." },
      ] },
      oops: { wrong: "The reporter asked him where was he.", right: "The reporter asked him where he was.", tip: "In a reported question, the person comes before the verb.", tipVi: "Trong câu hỏi tường thuật, người đứng trước động từ." },
    },

    /* ---------- Lesson 4 · Reported commands and requests (page 111) ---------- */
    {
      id: "4", title: "At the space show", titleVi: "Ở buổi trình diễn không gian", sub: "What did they tell us to do? Commands and requests", subVi: "Họ bảo chúng mình làm gì? Câu mệnh lệnh và lời nhờ",
      stop: img("told"), page: 111, cols: 4,
      words: [
        w("told", "đã bảo (ra lệnh)", "told", "Our teacher told us to turn off our cell phones.", "Cô giáo bảo chúng mình tắt điện thoại.", { tag: "talk" }),
        w("asked", "đã nhờ (yêu cầu)", "asked", "A woman asked us to take our seats quietly.", "Một cô nhờ chúng mình ngồi vào chỗ thật yên lặng.", { tag: "talk" }),
        w("a command", "câu mệnh lệnh", "command", "“Turn off your cell phone!” is a command.", "“Tắt điện thoại đi!” là một câu mệnh lệnh.", { tag: "talk" }),
        w("a request", "lời nhờ lịch sự", "request", "“Please leave quietly.” is a request.", "“Làm ơn ra về nhẹ nhàng.” là một lời nhờ.", { tag: "talk" }),
        w("quietly", "một cách yên lặng", "quietly", "Please take your seats quietly.", "Hãy ngồi vào chỗ thật yên lặng.", { tag: "show" }),
        w("leave", "rời đi", "leave", "After the show, we left quietly.", "Sau buổi diễn, chúng mình ra về nhẹ nhàng.", { tag: "show" }),
        w("touch", "chạm vào", "touch", "The teacher told Ben not to touch the machine.", "Cô giáo bảo Ben đừng chạm vào máy.", { tag: "show" }),
        w("turn off", "tắt", "turn-off", "My sister asked me to turn off my music.", "Chị mình nhờ mình tắt nhạc.", { tag: "show" }),
      ],
      grammar: { title: "Reported commands and requests", titleVi: "Tường thuật mệnh lệnh và lời nhờ", steps: [
        { step: "Step 1 · Told · Bảo", title: "A command: told + person + to", titleVi: "Mệnh lệnh: told + người + to", formula: "told + person + to + verb",
          arrows: [["Turn off your cell phones!", "told us to turn off", "Câu mệnh lệnh → told + người + to + động từ."], ["your", "our", "Đổi đại từ: your → our (chúng mình)."]],
          en: "For a command, use told + the person + to.", vi: "Với câu mệnh lệnh, dùng told + người + to.", image: img("told"),
          examples: [["“Turn off your cell phones!” He told us to turn off our cell phones.", "“Tắt điện thoại đi!” Ông ấy bảo chúng mình tắt điện thoại."]] },
        { step: "Step 2 · Asked · Nhờ", title: "A request: asked + person + to", titleVi: "Lời nhờ: asked + người + to", formula: "asked + person + to + verb",
          arrows: [["Please leave quietly.", "asked them to leave quietly", "Có please → lời nhờ → asked."], ["Please", "(no please)", "Bỏ please trong câu tường thuật."]],
          en: "For a polite request, use asked + the person + to.", vi: "Với lời nhờ lịch sự, dùng asked + người + to.", image: img("asked"),
          examples: [["“Please leave quietly.” He asked them to leave quietly.", "“Làm ơn ra về nhẹ nhàng.” Ông ấy nhờ họ ra về nhẹ nhàng."]] },
        { step: "Step 3 · Not to · Đừng", title: "Don’t …! → not to", titleVi: "Đừng …! → not to", formula: "told + person + not to + verb",
          arrows: [["Don’t touch", "not to touch", "Don’t → not to."], ["my computer", "his computer", "my → his (đồ của người nói)."]],
          en: "Don’t … becomes not to …", vi: "Don’t … chuyển thành not to …", image: img("touch"),
          examples: [["“Don’t touch my computer!” He told me not to touch his computer.", "“Đừng chạm vào máy tính của tôi!” Anh ấy bảo mình đừng chạm vào máy tính của anh ấy."], ["The teacher told the children not to talk.", "Cô giáo bảo các em đừng nói chuyện."]] },
        { step: "Step 4 · Who · Ai", title: "Say the person", titleVi: "Nói rõ người được bảo", formula: "told / asked + me / you / him / her / us / them + to …",
          arrows: [["told to leave", "told us to leave", "Sau told / asked luôn có người."], ["We", "us", "Người được bảo dùng me, us, them …"]],
          en: "After told or asked, say who: me, us, them …", vi: "Sau told hoặc asked, nói rõ ai: me, us, them …", image: img("leave"),
          examples: [["After the show, the woman told us to leave quietly.", "Sau buổi diễn, cô ấy bảo chúng mình ra về nhẹ nhàng."], ["A man asked us to wait outside.", "Một chú nhờ chúng mình đợi bên ngoài."]] },
      ], slides: [
        { step: 1, image: img("turn-off"), top: "A command", line: "“[key:Turn off] [plain:your cell phones]!”", vi: "“Tắt điện thoại đi!”" },
        { step: 1, image: img("told"), top: "Report it", build: [["[who:He] [be:told]", "ông ấy bảo"], ["[ask:us]", "chúng mình"], ["[key:to turn off]", "tắt"], ["[plain:our cell phones].", "điện thoại của chúng mình"]], vi: "Ông ấy bảo chúng mình tắt điện thoại." },
        { step: 2, image: img("asked"), top: "A request", line: "“[ask:Please] [key:leave] [plain:quietly].”", vi: "“Làm ơn ra về nhẹ nhàng.”" },
        { step: 2, image: img("leave"), build: [["[who:He] [be:asked]", "ông ấy nhờ"], ["[ask:them]", "họ"], ["[key:to leave]", "ra về"], ["[plain:quietly].", "nhẹ nhàng"]], vi: "Ông ấy nhờ họ ra về nhẹ nhàng." },
        { step: 2, pair: ["told", "asked"], mark: "→", vi: "Mệnh lệnh → told. Lời nhờ có please → asked.", say: "told. asked." },
        { step: 3, image: img("touch"), top: "Don’t!", line: "“[be:Don’t] [key:touch] [plain:my computer]!”", vi: "“Đừng chạm vào máy tính của tôi!”" },
        { step: 3, image: img("touch"), build: [["[who:He] [be:told] [ask:me]", "anh ấy bảo mình"], ["[key:not to touch]", "đừng chạm vào"], ["[plain:his computer].", "máy tính của anh ấy"]], vi: "Anh ấy bảo mình đừng chạm vào máy tính của anh ấy." },
        { step: 3, bad: "He told me don’t touch his computer.", line: "[who:He] [be:told] [ask:me] [key:not to touch] [plain:his computer].", vi: "Don’t → not to." },
        { step: 4, image: img("leave"), top: "Who?", line: "[who:The woman] [be:told] [ask:us] [key:to leave] [plain:quietly].", vi: "Cô ấy bảo chúng mình ra về nhẹ nhàng." },
        { step: 4, bad: "She told to leave quietly.", line: "[who:She] [be:told] [ask:us] [key:to leave] [plain:quietly].", vi: "Sau told phải có người: us." },
        { step: 1, image: img("quietly"), ask: { q: "“[key:Sit down] [plain:quietly]!” → [who:The teacher] [be:told] [ask:us] …", a: "[key:to sit down] [plain:quietly]." }, vi: "“Ngồi xuống yên lặng!” → Cô giáo bảo chúng mình …", aVi: "… ngồi xuống thật yên lặng." },
        { step: 3, image: img("command"), ask: { q: "“[be:Don’t] [key:be] [plain:late]!” → [who:Mom] [be:told] [ask:him] …", a: "[key:not to be] [plain:late]." }, vi: "“Đừng đến muộn!” → Mẹ bảo cậu ấy …", aVi: "… đừng đến muộn." },
      ] },
      oops: { wrong: "The teacher told us don’t talk.", right: "The teacher told us not to talk.", tip: "Don’t … becomes not to …", tipVi: "Don’t … chuyển thành not to …" },
    },

    /* ---------- Lesson 5 · Reading: Dreaming in a Spaceship (page 112) ---------- */
    {
      id: "5", title: "Dreaming in a spaceship", titleVi: "Giấc mơ trên tàu vũ trụ", sub: "A poem about a dream of space: what is real, and what is a dream?", subVi: "Bài thơ về giấc mơ vũ trụ: điều gì là thật, điều gì là mơ?",
      stop: img("spaceship"), page: 112, cols: 4,
      words: [
        w("a spaceship", "tàu vũ trụ", "spaceship", "In his dream, Ben flew in a spaceship.", "Trong mơ, Ben bay trên một con tàu vũ trụ.", { tag: "ship" }),
        w("shone", "đã chiếu sáng (shine)", "shone", "The moon shone like a pearl.", "Mặt trăng sáng như một viên ngọc trai.", { tag: "sky" }),
        w("admire", "ngắm nhìn, thán phục", "admire", "He admired the view of the Earth.", "Cậu ấy ngắm nhìn Trái Đất đầy thán phục.", { tag: "sky" }),
        w("bumpy", "gồ ghề", "bumpy", "The ground on the moon was very bumpy.", "Mặt đất trên mặt trăng rất gồ ghề.", { tag: "moon" }),
        w("safe", "an toàn", "safe", "In the morning, Ben was safe and cozy in his bed.", "Buổi sáng, Ben an toàn và ấm áp trên giường.", { tag: "home" }),
        w("the rings", "những vành đai (sao Thổ)", "rings", "He flew around Saturn and saw its rings.", "Cậu bay quanh sao Thổ và thấy các vành đai của nó.", { tag: "sky" }),
        w("a flag", "lá cờ", "flag", "He found a flag and a rock on the moon.", "Cậu tìm thấy một lá cờ và một hòn đá trên mặt trăng.", { tag: "moon" }),
        w("a pocket", "túi áo", "pocket", "He put a moon rock in his pocket.", "Cậu bỏ một hòn đá mặt trăng vào túi.", { tag: "home" }),
      ],
      reading: {
        title: "Dreaming in a Spaceship", titleVi: "Giấc mơ trên tàu vũ trụ", kind: "poem",
        source: "A short version written for this review. The poem in the book is on Student Book page 112: read it together in class.",
        sourceVi: "Bản ngắn viết cho trang ôn tập. Bài thơ trong sách ở trang 112: cả lớp đọc trong giờ học.",
        paras: [
          ["Last night I flew a spaceship\nPast a comet, bright and fast,\nThe stars were as bright as diamonds,\nAnd I headed off to Mars at last.", "Đêm qua mình lái tàu vũ trụ\nBay qua sao chổi sáng và nhanh,\nCác vì sao sáng như kim cương,\nVà cuối cùng mình lên đường tới sao Hỏa.", "spaceship", "dream"],
          ["The moon shone like a pearl,\nI landed with a little bump,\nThe ground was very bumpy,\nWith a rock on every hump.", "Mặt trăng sáng như ngọc trai,\nMình hạ cánh khẽ xóc một cái,\nMặt đất rất gồ ghề,\nMỗi mô đất có một hòn đá.", "bumpy", "dream"],
          ["I found a flag and a moon rock,\nI put it in my pocket, too,\nI flew round Saturn’s rings\nAnd admired the Earth so blue.", "Mình tìm thấy lá cờ và hòn đá mặt trăng,\nMình cũng bỏ nó vào túi,\nMình bay quanh vành đai sao Thổ\nVà ngắm Trái Đất xanh thật đẹp.", "rings", "dream"],
          ["In the morning I was safe,\nIn my cozy bed instead,\nMy pocket had no moon rock:\nThe trip was in my head!", "Buổi sáng mình vẫn an toàn,\nNằm trên chiếc giường ấm áp,\nTúi mình chẳng có hòn đá nào:\nChuyến đi chỉ là trong đầu thôi!", "safe", "real"],
        ].map(([en, vi, pic, real]) => ({ en, vi, image: img(pic), real })),
        /* clues: real or a dream? */
        clues: [
          ["I flew a spaceship past a comet.", "Mình lái tàu vũ trụ bay qua sao chổi.", "dream"],
          ["I put a moon rock in my pocket.", "Mình bỏ hòn đá mặt trăng vào túi.", "dream"],
          ["In the morning, I was in my cozy bed.", "Buổi sáng, mình nằm trên chiếc giường ấm áp.", "real"],
          ["My pocket had no moon rock.", "Túi mình chẳng có hòn đá nào.", "real"],
        ],
      },
      grammar: { kind: "talk", title: "Reading the poem", titleVi: "Đọc bài thơ", steps: [
        { step: "Step 1 · Then · Khi ấy", title: "The poem tells the past", titleVi: "Bài thơ kể chuyện đã qua", formula: "shine → shone · admire → admired · fly → flew",
          en: "The dream happened last night, so the verbs are in the past.", vi: "Giấc mơ là đêm qua nên động từ ở quá khứ.", image: img("shone"),
          examples: [["The moon shone like a pearl.", "Mặt trăng sáng như ngọc trai."], ["I admired the Earth.", "Mình ngắm nhìn Trái Đất."]] },
        { step: "Step 2 · Like what? · Như gì?", title: "Compare two things", titleVi: "So sánh hai thứ", formula: "as + bright + as + diamonds",
          en: "As … as and like compare two things.", vi: "as … as và like dùng để so sánh hai thứ.", image: img("spaceship"),
          examples: [["The stars were as bright as diamonds.", "Các vì sao sáng như kim cương."]] },
        { step: "Step 3 · What was it like? · Ra sao?", title: "Describe the moon", titleVi: "Tả mặt trăng", formula: "The ground + was + very + bumpy",
          en: "Use was + an adjective to say what it was like.", vi: "Dùng was + tính từ để tả nó thế nào.", image: img("bumpy"),
          examples: [["The ground was very bumpy.", "Mặt đất rất gồ ghề."], ["Everything was very quiet.", "Mọi thứ rất yên tĩnh."]] },
        { step: "Step 4 · Real or a dream? · Thật hay mơ?", title: "Find the clues", titleVi: "Tìm manh mối", formula: "In the morning + I was + safe + in bed → It was a dream!",
          en: "Look for clues: where is he in the morning?", vi: "Tìm manh mối: buổi sáng cậu ấy ở đâu?", image: img("safe"),
          examples: [["In the morning, I was safe and cozy in bed.", "Buổi sáng, mình an toàn và ấm áp trên giường."], ["It was only a dream.", "Đó chỉ là một giấc mơ."]] },
      ], slides: [
        { step: 1, image: img("shone"), top: "Last night", pair: ["shine", "shone"], mark: "→", vi: "shine → shone (quá khứ)", say: "shine. shone." },
        { step: 1, image: img("admire"), pair: ["admire", "admired"], mark: "→", vi: "admire → admired", say: "admire. admired." },
        { step: 2, image: img("spaceship"), top: "As … as", build: [["[who:The stars] [be:were]", "các vì sao"], ["[ask:as] [key:bright] [ask:as]", "sáng như"], ["[plain:diamonds].", "kim cương"]], vi: "Các vì sao sáng như kim cương." },
        { step: 2, image: img("shone"), top: "Like", line: "[who:The moon] [be:shone] [ask:like] [plain:a pearl].", vi: "Mặt trăng sáng như ngọc trai." },
        { step: 3, image: img("bumpy"), top: "On the moon", build: [["[who:The ground]", "mặt đất"], ["[be:was]", "thì"], ["[plain:very] [key:bumpy].", "rất gồ ghề"]], vi: "Mặt đất rất gồ ghề." },
        { step: 4, image: img("safe"), top: "A clue", line: "[ask:In the morning], [who:I] [be:was] [key:safe] [plain:in bed].", vi: "Buổi sáng, mình an toàn trên giường." },
        { step: 4, image: img("pocket"), line: "[who:My pocket] [be:had] [key:no moon rock].", line2: "[who:It] [be:was] [plain:a] [key:dream]!", vi: "Túi không có đá. Đó là giấc mơ!" },
        { step: 3, image: img("bumpy"), ask: { q: "[ask:What] [be:was] [who:the ground] [plain:like]?", a: "[who:It] [be:was] [plain:very] [key:bumpy]." }, vi: "Mặt đất thế nào?", aVi: "Rất gồ ghề." },
        { step: 4, image: img("safe"), ask: { q: "[be:Was] [who:the trip] [key:real]?", a: "[plain:No.] [who:It] [be:was] [plain:a] [key:dream]." }, vi: "Chuyến đi có thật không?", aVi: "Không. Đó là giấc mơ." },
      ] },
      oops: { wrong: "The moon shined like a pearl.", right: "The moon shone like a pearl.", tip: "shine → shone (not shined).", tipVi: "shine → shone (không phải shined)." },
    },

    /* ---------- Lesson 6 · Words in context, listening and speaking (page 113) ---------- */
    {
      id: "6", title: "Life as an astronaut", titleVi: "Cuộc sống phi hành gia", sub: "Words from the poem, then: would you like to be an astronaut?", subVi: "Từ trong bài thơ, rồi: em có muốn làm phi hành gia không?",
      stop: img("launch"), page: 113, cols: 4,
      words: [
        w("spun", "đã quay tròn (spin)", "spun", "The satellite spun around the Earth again and again.", "Vệ tinh quay quanh Trái Đất hết vòng này đến vòng khác.", { tag: "sky" }),
        w("precious", "quý giá", "precious", "A diamond is a very precious stone.", "Kim cương là một loại đá rất quý.", { tag: "home" }),
        w("headed off", "đã lên đường", "headed-off", "After the museum, the bus headed off to the park.", "Sau bảo tàng, xe buýt lên đường ra công viên.", { tag: "ship" }),
        w("cozy", "ấm cúng", "cozy", "I was safe and cozy in bed.", "Mình an toàn và ấm áp trên giường.", { tag: "home" }),
        w("a diamond", "kim cương", "diamond", "The museum had a very big diamond in a glass box.", "Bảo tàng có một viên kim cương rất lớn trong hộp kính.", { tag: "home" }),
        w("the surface", "bề mặt", "surface", "The surface of the moon is very bumpy.", "Bề mặt mặt trăng rất gồ ghề.", { tag: "moon" }),
        w("glow", "tỏa sáng dịu", "glow", "The stars glow in the dark sky.", "Các vì sao tỏa sáng dịu trên bầu trời tối.", { tag: "sky" }),
        w("launch", "phóng (tàu)", "launch", "Next week, a real spaceship will launch from Florida.", "Tuần sau, một con tàu vũ trụ thật sẽ được phóng từ Florida.", { tag: "ship" }),
      ],
      listening: {
        title: "Listen for the missing words", titleVi: "Nghe tìm từ còn thiếu", kind: "gaps",
        source: "Practice lines written for this review. In class, play the book’s recording on Student Book page 113.",
        sourceVi: "Các câu luyện tập viết cho trang ôn tập. Trên lớp, mở bài nghe ở trang 113 sách học sinh.",
        image: img("astronaut-talk"),
        lines: [
          { line: "The rocket is ready to ___.", answer: "launch", image: img("launch") },
          { line: "Our spaceship ___ around and around.", answer: "spun", image: img("spun") },
          { line: "We ___ to the moon at nine o’clock.", answer: "headed off", image: img("headed-off") },
          { line: "We walked on the ___ of the moon.", answer: "surface", image: img("surface") },
          { line: "The Earth was as blue as a ___.", answer: "diamond", image: img("diamond") },
          { line: "The stars ___ in the night sky.", answer: "glow", image: img("glow") },
        ],
        listen: "In class, listen to the recording on page 113 and tap the missing word when you hear it.",
        listenVi: "Trên lớp, nghe bài ở trang 113 và chạm vào từ còn thiếu khi em nghe thấy.",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Would you? · Em có muốn?", title: "Would you like to be an astronaut?", titleVi: "Em có muốn làm phi hành gia không?", formula: "Would you like + to be + an astronaut? → Yes, I would. / No, I wouldn’t.",
          en: "Answer with Yes, I would or No, I wouldn’t.", vi: "Trả lời Yes, I would hoặc No, I wouldn’t.", image: img("astronaut"),
          examples: [["Would you like to be an astronaut?", "Em có muốn làm phi hành gia không?"], ["Yes, I would.", "Có, mình muốn."], ["No, I wouldn’t.", "Không, mình không muốn."]] },
        { step: "Step 2 · Why? · Vì sao?", title: "Give a reason", titleVi: "Nêu lý do", formula: "Because + it would be + exciting",
          en: "Say why with Because it would be …", vi: "Nói lý do bằng Because it would be …", image: img("launch"),
          examples: [["Because it would be exciting.", "Vì sẽ rất thú vị."]] },
        { step: "Step 3 · Best and worst · Hay nhất, tệ nhất", title: "The best and the worst thing", titleVi: "Điều tuyệt nhất và tệ nhất", formula: "The best thing + would be + riding in a spaceship",
          en: "After would be, use a verb with -ing.", vi: "Sau would be, dùng động từ thêm -ing.", image: img("spaceship"),
          examples: [["The best thing would be riding in a spaceship.", "Điều tuyệt nhất là được đi tàu vũ trụ."], ["The worst thing would be feeling lonely.", "Điều tệ nhất là cảm thấy cô đơn."]] },
        { step: "Step 4 · See · Ngắm", title: "What would you most like to see?", titleVi: "Em muốn ngắm gì nhất?", formula: "I’d most like + to see + a comet",
          en: "Say what you would most like to see in space.", vi: "Nói điều em muốn ngắm nhất ngoài vũ trụ.", image: img("comet"),
          examples: [["What would you most like to see in space?", "Ngoài vũ trụ em muốn ngắm gì nhất?"], ["I’d most like to see a comet.", "Mình muốn ngắm sao chổi nhất."]] },
      ], slides: [
        { step: 1, image: img("astronaut"), top: "Would you?", build: [["[be:Would] [who:you] [key:like]", "em có muốn"], ["[plain:to be]", "trở thành"], ["[ask:an astronaut]?", "phi hành gia"]], vi: "Em có muốn làm phi hành gia không?" },
        { step: 1, top: "Yes or no", line: "[plain:Yes,] [who:I] [be:would].", line2: "[plain:No,] [who:I] [be:wouldn’t].", vi: "Có, mình muốn. / Không, mình không muốn." },
        { step: 2, image: img("launch"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:it] [be:would be]", "nó sẽ"], ["[key:exciting].", "rất thú vị"]], vi: "Vì sẽ rất thú vị." },
        { step: 3, image: img("spaceship"), top: "The best thing", build: [["[who:The best thing]", "điều tuyệt nhất"], ["[be:would be]", "sẽ là"], ["[key:riding] [plain:in a spaceship].", "được đi tàu vũ trụ"]], vi: "Điều tuyệt nhất là được đi tàu vũ trụ." },
        { step: 3, image: img("cozy"), top: "The worst thing", line: "[who:The worst thing] [be:would be] [key:feeling] [plain:lonely].", vi: "Điều tệ nhất là cảm thấy cô đơn." },
        { step: 3, pair: ["feel", "feeling"], mark: "→", vi: "Sau would be: động từ thêm -ing", say: "feel. feeling." },
        { step: 4, image: img("comet"), top: "Most of all", build: [["[who:I|be:’d]", "mình"], ["[key:most like]", "muốn nhất"], ["[plain:to see a comet].", "được ngắm sao chổi"]], vi: "Mình muốn ngắm sao chổi nhất." },
        { step: 2, image: img("astronaut"), ask: { q: "[be:Would] [who:you] [key:like] [plain:to be an astronaut]? [ask:Why]?", a: "[plain:Yes,] [who:I] [be:would]. [ask:Because] [who:it] [be:would be] [key:exciting]." }, vi: "Em có muốn làm phi hành gia không? Vì sao?", aVi: "Có. Vì sẽ rất thú vị." },
        { step: 4, image: img("constellation"), ask: { q: "[ask:What] [be:would] [who:you] [key:most like] [plain:to see]?", a: "[who:I|be:’d] [key:most like] [plain:to see a constellation]." }, vi: "Em muốn ngắm gì nhất?", aVi: "Mình muốn ngắm một chòm sao nhất." },
      ] },
      oops: { wrong: "The best thing would be ride in a spaceship.", right: "The best thing would be riding in a spaceship.", tip: "After would be, add -ing to the verb.", tipVi: "Sau would be, động từ thêm -ing." },
    },

    /* ---------- Lesson 7 · Writing: a poem with similes (page 114) ---------- */
    {
      id: "7", title: "In the sky", titleVi: "Trên bầu trời", sub: "Similes with like and as … as, then write a poem and a story", subVi: "So sánh với like và as … as, rồi viết bài thơ và câu chuyện",
      stop: img("moon-snow"), page: 114, cols: 4,
      words: [
        w("as white as snow", "trắng như tuyết", "moon-snow", "The moon is as white as snow.", "Mặt trăng trắng như tuyết.", { tag: "sky" }),
        w("as dark as black paint", "tối như sơn đen", "dark-sky", "The sky is as dark as black paint.", "Bầu trời tối như sơn đen.", { tag: "sky" }),
        w("sparkle like silver jewels", "lấp lánh như châu báu bạc", "stars-jewels", "The stars sparkle like silver jewels.", "Các vì sao lấp lánh như châu báu bạc.", { tag: "sky" }),
        w("as hot as burning fire", "nóng như lửa cháy", "sun-fire", "The sun is as hot as burning fire.", "Mặt trời nóng như lửa đang cháy.", { tag: "sky" }),
        w("as fluffy as newborn chicks", "bông xù như gà con mới nở", "clouds-chicks", "The clouds are as fluffy as newborn chicks.", "Những đám mây bông xù như gà con mới nở.", { tag: "sky" }),
        w("a verse", "khổ thơ", "verse", "Lisa writes four verses of four lines.", "Lisa viết bốn khổ thơ, mỗi khổ bốn dòng.", { tag: "write" }),
        w("rhyming words", "từ vần với nhau", "rhyme", "Snow and glow are rhyming words.", "Snow và glow là hai từ vần với nhau.", { tag: "write" }),
        w("a capital letter", "chữ in hoa", "capital", "Start each line with a capital letter.", "Bắt đầu mỗi dòng bằng chữ in hoa.", { tag: "write" }),
      ],
      reading: {
        title: "Lisa’s poem about the sky", titleVi: "Bài thơ về bầu trời của Lisa", kind: "poem",
        source: "Lisa’s lines from the Cali reminder sheet, set as two verses for this review. The poem “In the Sky” is on Student Book page 114.",
        sourceVi: "Các dòng thơ của Lisa trong phiếu dặn dò, xếp thành hai khổ cho trang ôn tập. Bài thơ “In the Sky” ở trang 114 sách học sinh.",
        paras: [
          ["The sky is as dark as black paint,\nThe moon is as white as snow,\nThe stars sparkle like silver jewels,\nAnd softly, softly glow.", "Bầu trời tối như sơn đen,\nMặt trăng trắng như tuyết,\nCác vì sao lấp lánh như châu báu bạc,\nVà nhè nhẹ tỏa sáng.", "dark-sky", "night"],
          ["The sun comes up as hot as fire,\nThe sky gets light and blue,\nThe clouds are as fluffy as newborn chicks,\nGood morning, sky, to you!", "Mặt trời lên nóng như lửa,\nBầu trời sáng và xanh,\nNhững đám mây bông xù như gà con mới nở,\nChào buổi sáng, bầu trời ơi!", "clouds-chicks", "day"],
        ].map(([en, vi, pic, time]) => ({ en, vi, image: img(pic), time })),
        clues: [
          ["The moon is as white as snow.", "Mặt trăng trắng như tuyết.", "night"],
          ["The stars sparkle like silver jewels.", "Các vì sao lấp lánh như châu báu bạc.", "night"],
          ["The sun comes up as hot as fire.", "Mặt trời lên nóng như lửa.", "day"],
          ["The clouds are as fluffy as newborn chicks.", "Những đám mây bông xù như gà con.", "day"],
        ],
      },
      writing: {
        title: "Sam and the stars", titleVi: "Sam và những vì sao",
        how: "Look at the three pictures. Tap the notes, then build the story. Write 20 words or more.",
        howVi: "Nhìn ba bức tranh. Chạm vào các ghi chú, rồi ghép thành câu chuyện. Viết từ 20 từ trở lên.",
        source: "Flyers-style writing from the Cali reminder sheet (Lesson 7, Task 1).",
        pictures: [
          { image: img("sam-1"), notes: ["Sam and his dad", "a hill at night"], line: "Sam and his dad went to a hill at night.", vi: "Sam và bố lên một ngọn đồi vào ban đêm." },
          { image: img("sam-2"), notes: ["Dad: put up a telescope", "Sam: look at the stars", "a bright shooting star"], line: "Dad put up a telescope, and Sam looked at the stars. He saw a bright shooting star.", vi: "Bố dựng kính thiên văn, Sam ngắm sao. Cậu thấy một ngôi sao băng rất sáng." },
          { image: img("sam-3"), notes: ["that night", "a dream", "in a spaceship"], line: "That night, Sam dreamed that he was in a spaceship.", vi: "Đêm đó, Sam mơ thấy mình ở trên một con tàu vũ trụ." },
        ],
        poem: {
          title: "My own sky poem", titleVi: "Bài thơ bầu trời của em",
          starts: [["The moon is as", "white as snow", "bright as a lamp"], ["The stars sparkle like", "silver jewels", "tiny diamonds"], ["The sun is as", "hot as burning fire", "yellow as a lemon"], ["The sky is as", "dark as black paint", "blue as the sea"]],
        },
      },
      grammar: { title: "Writing a poem", titleVi: "Viết một bài thơ", steps: [
        { step: "Step 1 · Like · Như", title: "A simile with like", titleVi: "So sánh với like", formula: "The stars + sparkle + like + silver jewels",
          arrows: [["The stars sparkle.", "The stars sparkle like silver jewels.", "Thêm like + thứ để so sánh."], ["silver jewels", "a picture in your head", "So sánh giúp người đọc tưởng tượng."]],
          en: "Use like + a noun to compare.", vi: "Dùng like + danh từ để so sánh.", image: img("stars-jewels"),
          examples: [["The stars sparkle like silver jewels.", "Các vì sao lấp lánh như châu báu bạc."]] },
        { step: "Step 2 · As … as · Như", title: "A simile with as … as", titleVi: "So sánh với as … as", formula: "The moon + is + as + white + as + snow",
          arrows: [["The moon is white.", "The moon is as white as snow.", "as + tính từ + as + danh từ."], ["hot", "as hot as burning fire", "Tính từ đứng giữa hai chữ as."]],
          en: "Put the adjective between as and as.", vi: "Đặt tính từ giữa hai chữ as.", image: img("moon-snow"),
          examples: [["The moon is as white as snow.", "Mặt trăng trắng như tuyết."], ["The sun is as hot as burning fire.", "Mặt trời nóng như lửa đang cháy."]] },
        { step: "Step 3 · Verses · Khổ thơ", title: "Four lines, capital letters", titleVi: "Bốn dòng, chữ in hoa", formula: "a verse = 4 lines · each line → a Capital letter",
          arrows: [["the moon is white", "The moon is white", "Mỗi dòng thơ bắt đầu bằng chữ in hoa."], ["one long poem", "verses of four lines", "Chia bài thơ thành các khổ bốn dòng."]],
          en: "Write verses of four lines. Start each line with a capital letter.", vi: "Viết các khổ bốn dòng. Mỗi dòng bắt đầu bằng chữ in hoa.", image: img("verse"),
          examples: [["The sky is as dark as black paint.", "Bầu trời tối như sơn đen."]] },
        { step: "Step 4 · Rhyme · Vần", title: "Rhyme lines 2 and 4", titleVi: "Gieo vần dòng 2 và 4", formula: "line 2: … snow → line 4: … glow",
          arrows: [["snow", "glow", "Hai từ có âm cuối giống nhau → vần."], ["line 2", "line 4", "Gieo vần ở dòng thứ hai và thứ tư."]],
          en: "Use rhyming words at the end of lines 2 and 4.", vi: "Dùng từ vần ở cuối dòng 2 và dòng 4.", image: img("rhyme"),
          examples: [["The moon is as white as snow, … and softly, softly glow.", "… trắng như tuyết, … nhè nhẹ tỏa sáng."]] },
      ], slides: [
        { step: 1, image: img("stars-jewels"), top: "Like", build: [["[who:The stars]", "các vì sao"], ["[be:sparkle]", "lấp lánh"], ["[ask:like]", "như"], ["[key:silver jewels].", "châu báu bạc"]], vi: "Các vì sao lấp lánh như châu báu bạc." },
        { step: 2, image: img("moon-snow"), top: "As … as", build: [["[who:The moon] [be:is]", "mặt trăng"], ["[ask:as] [plain:white] [ask:as]", "trắng như"], ["[key:snow].", "tuyết"]], vi: "Mặt trăng trắng như tuyết." },
        { step: 2, image: img("sun-fire"), line: "[who:The sun] [be:is] [ask:as] [plain:hot] [ask:as] [key:burning fire].", vi: "Mặt trời nóng như lửa đang cháy." },
        { step: 2, image: img("clouds-chicks"), line: "[who:The clouds] [be:are] [ask:as] [plain:fluffy] [ask:as] [key:newborn chicks].", vi: "Mây bông xù như gà con mới nở." },
        { step: 2, bad: "The moon is as white like snow.", line: "[who:The moon] [be:is] [ask:as] [plain:white] [ask:as] [key:snow].", vi: "as … as, không phải as … like." },
        { step: 3, image: img("capital"), top: "Capital letters", pair: ["the sky is dark", "The sky is dark"], mark: "→", vi: "Mỗi dòng bắt đầu bằng chữ in hoa.", say: "the sky is dark. The sky is dark." },
        { step: 3, image: img("verse"), top: "A verse", line: "[key:4] [plain:lines] [ask:=] [plain:1] [key:verse]", vi: "Bốn dòng là một khổ thơ." },
        { step: 4, image: img("rhyme"), top: "Rhyme", pair: ["snow", "glow"], vi: "snow và glow vần với nhau", say: "snow. glow." },
        { step: 2, image: img("dark-sky"), ask: { q: "[who:The sky] [be:is] [ask:as] [plain:dark] [ask:as] …", a: "[key:black paint]." }, vi: "Bầu trời tối như …", aVi: "… sơn đen." },
        { step: 4, image: img("rhyme"), ask: { q: "[plain:Which word rhymes with] [key:snow]: [plain:glow / sun]?", a: "[key:glow]." }, vi: "Từ nào vần với snow?", aVi: "glow" },
      ] },
      oops: { wrong: "The sun is hot as like fire.", right: "The sun is as hot as burning fire.", tip: "Use as … as, or like. Not both.", tipVi: "Dùng as … as, hoặc like. Không dùng cả hai." },
    },
  ];

  /* questions: 9 to 12 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "At first, what does Kate think the animal is?", ["a shark", "a dolphin", "a fish"], { image: img("story-1"), hint: "Read Kate’s question." });
  mc("l1-02", "1", "Who sees first that it is a dolphin?", ["Ed", "Tom", "Libby"], { image: img("story-2"), hint: "Who says “It’s a dolphin!”?" });
  mc("l1-03", "1", "Libby tells Tom, “We must ___ water on the dolphin.”", ["pour", "drink", "swim"], { image: img("story-3"), hint: "Make water go out of a bottle." });
  mc("l1-04", "1", "Where did Libby learn what to do?", ["in an interview on TV", "in a book at school", "from Fin"], { image: img("story-4"), hint: "Read Libby’s answer to Tom." });
  mc("l1-05", "1", "Who did the host ask?", ["an expert", "a reporter", "an astronaut"], { hint: "The host asked an … what to do." });
  tf("l1-06", "1", "Ed and Kate go to tell Fin.", true, { image: img("story-3"), hint: "Libby asks them to go." });
  tf("l1-07", "1", "One hour later, it is getting light.", false, { image: img("story-5"), hint: "The stars are bright." });
  tf("l1-08", "1", "Libby knows if it is a comet or a shooting star.", false, { hint: "She says, “I don’t know, Tom.”" });
  mc("l1-09", "1", "What do they need to do in the end?", ["move the dolphin back into the sea", "take the dolphin home", "call the TV host"], { image: img("story-6"), hint: "Read panel 6." });
  scramble("l1-10", "1", "Let’s keep putting water on the dolphin.", { hint: "Start with Let’s." });

  mc("l2-01", "2", "A person who travels in space is an ___.", ["astronaut", "artist", "actor"], { image: img("astronaut"), hint: "Lesson 2 word." });
  mc("l2-02", "2", "A tube that you look through to see things that are far away is a ___.", ["telescope", "television", "telephone"], { image: img("telescope"), hint: "You can see stars with it." });
  mc("l2-03", "2", "A group of stars that has a name is a ___.", ["constellation", "comet", "computer"], { image: img("constellation"), hint: "Con-stel-la-tion." });
  mc("l2-04", "2", "The sun and all the planets are the ___.", ["solar system", "space station", "shooting star"], { image: img("solar-system"), hint: "The sun is in the middle." });
  mc("l2-05", "2", "A place where people live and work in space is a ___.", ["space station", "space shuttle", "solar system"], { image: img("space-station"), hint: "People live there." });
  mc("l2-06", "2", "An object in space that looks like a bright star and has a long tail is a ___.", ["comet", "cloud", "coat"], { image: img("comet"), hint: "It has a long tail." });
  mc("l2-07", "2", "A special plane that carries people into space and back to Earth is a ___.", ["space shuttle", "space station", "telescope"], { image: img("space-shuttle"), hint: "It goes and comes back." });
  mc("l2-08", "2", "The sky was dark, and the stars started to come ___.", ["out", "in", "back"], { image: img("come-out"), hint: "come out = appear" });
  mc("l2-09", "2", "Please come ___ and sit down!", ["in", "out", "over"], { image: img("come-in"), hint: "come in = enter" });
  mc("l2-10", "2", "Can you come ___ to my house this evening?", ["over", "out", "back"], { image: img("come-over"), hint: "come over = visit" });
  blank("l2-11", "2", "to return = come ___", "back", [], { image: img("come-back"), hint: "Come ___! You forgot your phone!" });
  tf("l2-12", "2", "A shooting star burns with a bright light when it gets near Earth.", true, { image: img("shooting-star"), hint: "Make a wish!" });

  mc("l3-01", "3", "“Where are you?” He asked him where he ___.", ["was", "is", "were"], { image: img("interview"), hint: "are → was" });
  mc("l3-02", "3", "“Why are you in space?” He asked him ___ he was in space.", ["why", "who", "whose"], { image: img("research"), hint: "Keep the question word." });
  mc("l3-03", "3", "“What do you do?” He asked him what he ___.", ["did", "does", "do"], { image: img("satellite"), hint: "do → did, no do in the middle" });
  mc("l3-04", "3", "Which sentence is right?", ["He asked him where he was.", "He asked him where was he.", "He asked him where is he."], { hint: "he before was" });
  mc("l3-05", "3", "“Who else is at the space station?” He asked him who else ___ at the space station.", ["was", "were", "are"], { image: img("space-station"), hint: "is → was" });
  mc("l3-06", "3", "“When are you landing?” He asked him ___ he was landing.", ["when", "where", "what"], { image: img("landing"), hint: "A time question." });
  tf("l3-07", "3", "In a reported question, we use do or does.", false, { hint: "No do or does." });
  mc("l3-08", "3", "Dad asked me what I ___ to be one day.", ["wanted", "want", "wants"], { image: img("proud"), hint: "present → past" });
  blank("l3-09", "3", "“Where are you?” → She asked me where I ___.", "was", [], { image: img("reporter"), hint: "I + was" });
  scramble("l3-10", "3", "The reporter asked him why he was in space.", { hint: "Start with The reporter." });

  mc("l4-01", "4", "“Turn off your cell phones!” He ___ us to turn off our cell phones.", ["told", "said", "asked if"], { image: img("told"), hint: "A command." });
  mc("l4-02", "4", "“Please leave quietly.” He asked them ___ leave quietly.", ["to", "for", "not"], { image: img("asked"), hint: "asked + person + to" });
  mc("l4-03", "4", "“Don’t touch my computer!” He told me ___ touch his computer.", ["not to", "don’t", "to not"], { image: img("touch"), hint: "Don’t → not to" });
  mc("l4-04", "4", "“Please take your seats quietly.” She ___ us to take our seats quietly.", ["asked", "told not", "said"], { image: img("quietly"), hint: "It has please: a request." });
  mc("l4-05", "4", "The teacher told ___ not to talk.", ["the children", "to the children", "at the children"], { hint: "told + person" });
  tf("l4-06", "4", "“Please turn off your music.” is a request.", true, { image: img("request"), hint: "It has please." });
  tf("l4-07", "4", "“Don’t be late!” → She told him to be late.", false, { image: img("command"), hint: "Don’t → not to" });
  mc("l4-08", "4", "“Clean up your room!” → Mom told you to clean ___ up.", ["it", "your", "us"], { hint: "your room → it" });
  blank("l4-09", "4", "The teacher told Ben ___ to touch the machine.", "not", [], { image: img("touch"), hint: "Don’t touch → not to touch" });
  scramble("l4-10", "4", "She told us to turn off our phones.", { image: img("turn-off"), hint: "Start with She." });

  mc("l5-01", "5", "In the poem, the stars were as bright as ___.", ["diamonds", "pearls", "rocks"], { image: img("spaceship"), hint: "Read verse 1." });
  mc("l5-02", "5", "The moon ___ like a pearl.", ["shone", "shined", "shines"], { image: img("shone"), hint: "shine → shone" });
  mc("l5-03", "5", "What was the ground on the moon like?", ["very bumpy", "very flat", "very wet"], { image: img("bumpy"), hint: "Not flat." });
  mc("l5-04", "5", "What did the dreamer put in the pocket?", ["a moon rock", "a flag", "a star"], { image: img("pocket"), hint: "Read verse 3." });
  mc("l5-05", "5", "What did the dreamer see around Saturn?", ["its rings", "its flag", "its moon rocks"], { image: img("rings"), hint: "Saturn has these." });
  tf("l5-06", "5", "In the morning, the dreamer was safe in bed.", true, { image: img("safe"), hint: "Read verse 4." });
  tf("l5-07", "5", "The trip to the moon was real.", false, { image: img("pocket"), hint: "The pocket had no moon rock." });
  mc("l5-08", "5", "He ___ the view of the Earth. It was beautiful.", ["admired", "asked", "added"], { image: img("admire"), hint: "admire = look at and like" });
  blank("l5-09", "5", "not in danger = s _ _ e", "safe", [], { image: img("safe"), hint: "s-a-f-e" });
  scramble("l5-10", "5", "The ground was very bumpy.", { image: img("bumpy"), hint: "Start with The ground." });

  mc("l6-01", "6", "went around and around very fast = ___", ["spun", "glow", "launch"], { image: img("spun"), hint: "spin → spun" });
  mc("l6-02", "6", "very expensive and special = ___", ["precious", "cozy", "bumpy"], { image: img("precious"), hint: "A diamond is …" });
  mc("l6-03", "6", "started going in the direction of a place = ___", ["headed off", "came in", "spun"], { image: img("headed-off"), hint: "The bus … to the park." });
  mc("l6-04", "6", "Next week, a real spaceship will ___ from Florida.", ["launch", "glow", "spin"], { image: img("launch"), hint: "Send a rocket up." });
  mc("l6-05", "6", "The film showed the ___ of the moon.", ["surface", "pocket", "diamond"], { image: img("surface"), hint: "The top of the ground." });
  mc("l6-06", "6", "Would you like to be an astronaut? Yes, I ___.", ["would", "do", "will"], { image: img("astronaut"), hint: "Would you …? Yes, I …" });
  mc("l6-07", "6", "Why? Because it ___ be exciting.", ["would", "does", "is"], { image: img("launch"), hint: "it would be …" });
  mc("l6-08", "6", "The best thing would be ___ in a spaceship.", ["riding", "ride", "rode"], { image: img("spaceship"), hint: "would be + -ing" });
  tf("l6-09", "6", "A warm, safe bed is cozy.", true, { image: img("cozy"), hint: "cozy = warm and comfortable" });
  scramble("l6-10", "6", "I’d most like to see a comet.", { image: img("comet"), hint: "Start with I’d." });

  mc("l7-01", "7", "The moon is as white as ___.", ["snow", "fire", "paint"], { image: img("moon-snow"), hint: "Cold and white." });
  mc("l7-02", "7", "The stars sparkle ___ silver jewels.", ["like", "as", "than"], { image: img("stars-jewels"), hint: "sparkle like …" });
  mc("l7-03", "7", "The sun is ___ hot as burning fire.", ["as", "like", "so"], { image: img("sun-fire"), hint: "as … as" });
  mc("l7-04", "7", "The clouds are as fluffy as newborn ___.", ["chicks", "jewels", "fire"], { image: img("clouds-chicks"), hint: "Baby birds." });
  mc("l7-05", "7", "How many lines are there in each of Lisa’s verses?", ["four", "two", "six"], { image: img("verse"), hint: "A verse of … lines." });
  mc("l7-06", "7", "Which word rhymes with snow?", ["glow", "sun", "star"], { image: img("rhyme"), hint: "Same sound at the end." });
  tf("l7-07", "7", "Each line of a poem starts with a capital letter.", true, { image: img("capital"), hint: "The, A, And …" });
  tf("l7-08", "7", "A simile compares three things.", false, { hint: "It compares two things." });
  mc("l7-09", "7", "In the story, what did Dad put up on the hill?", ["a telescope", "a tent", "a flag"], { image: img("sam-2"), hint: "Look at picture 2." });
  blank("l7-10", "7", "The sky is as dark as black ___.", "paint", [], { image: img("dark-sky"), hint: "p-a-i-n-t" });
  scramble("l7-11", "7", "The moon is as white as snow.", { image: img("moon-snow"), hint: "Start with The moon." });

  mc("mx-01", "mix", "Which one has a long tail?", ["a comet", "a telescope", "a space station"], { image: img("comet"), hint: "Lesson 2." });
  mc("mx-02", "mix", "“Where do you live?” She asked me where I ___.", ["lived", "live", "do live"], { hint: "do live → lived" });
  mc("mx-03", "mix", "“Please wait outside.” A man asked us ___ outside.", ["to wait", "wait", "waiting"], { hint: "asked + us + to" });
  tf("mx-04", "mix", "Libby helps a dolphin on the beach.", true, { image: img("story-3"), hint: "The story." });
  mc("mx-05", "mix", "The stars were as bright ___ diamonds.", ["as", "like", "than"], { image: img("spaceship"), hint: "as … as" });
  scramble("mx-06", "mix", "He asked him when he was landing.", { image: img("landing"), hint: "Start with He." });

  const collectIds = [["2", 0], ["2", 1], ["2", 2], ["2", 3], ["2", 5], ["2", 6], ["2", 7], ["5", 0], ["5", 5], ["6", 7]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff6-unit11-ground-control", title: "Ground Control", titleWords: ["Ground", "Control"], course: "Family and Friends 6 · Unit 11", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "the radio room at Ground Control: Libby’s team talks to the crew in space, takes down each message and reports it on, one console per lesson, and finally brings the crew capsule home to the sea",
      navigation: "a radio tuner under the top bar: seven channel numbers with their frequencies, a needle on the open channel and signal bars that climb with every word played; then splashdown, the satellite bank and the games",
      signature: "word cards behind round spaceship portholes with rivets; grammar as radio transmissions on a console screen (what was said → what we report); the big review drops the capsule ten steps down to a splashdown, parachutes open",
      fonts: ["Goldman", "Lexend"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["portholes with rivets", "radio waveforms", "signal bars", "an altitude scale and parachutes", "mission patches"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A mission control radio room at night with a big window on the starry sky and the sea; the four friends sit at the glowing radio desks with headsets",
      line: "Take the messages from space, report them to the team, then bring the crew home to the sea.", lineVi: "Nhận tin nhắn từ vũ trụ, thuật lại cho cả đội, rồi đưa phi hành đoàn về nhà an toàn.", start: "Open console 1", focus: "50% 45%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby in a mission control headset, holding a clipboard",
      hello: "Hi, I’m Libby! I saw an interview on TV once, so I know how to ask good questions. Help me bring the crew home!", helloVi: "Chào, mình là Libby! Mình từng xem một buổi phỏng vấn trên TV nên biết cách đặt câu hỏi hay. Giúp mình đưa phi hành đoàn về nhà nhé!" },
    lessons,
    final: {
      intro: "The crew capsule is 100 km above the sea. Each right answer brings it 10 km lower, until the parachutes open and it splashes down.",
      introVi: "Khoang tàu đang ở độ cao 100 km. Mỗi câu trả lời đúng đưa nó xuống thấp 10 km, cho đến khi dù bung ra và khoang tàu đáp xuống biển.",
      summary: [
        { lesson: "The dolphin on the beach", lessonVi: "Chú cá heo trên bãi biển", cue: "Is it a shark?", cueVi: "Đó là cá mập à?", reply: "No! It isn’t a shark. It’s a dolphin!", replyVi: "Không! Đó không phải cá mập. Đó là cá heo!", key: "must · keep + -ing", keyVi: "must · keep + -ing" },
        { lesson: "Space words", lessonVi: "Từ vựng không gian", cue: "Can you come over this afternoon?", cueVi: "Chiều nay bạn ghé nhà mình được không?", reply: "Yes, I’d love to.", replyVi: "Được, mình rất thích.", key: "come back · in · out · over", keyVi: "come back · in · out · over" },
        { lesson: "The reporter’s questions", lessonVi: "Câu hỏi của phóng viên", cue: "“Where are you?”", cueVi: "“Anh ở đâu?”", reply: "He asked him where he was.", replyVi: "Anh ấy hỏi anh ta đang ở đâu.", key: "asked + where + he + was", keyVi: "asked + từ để hỏi + chủ ngữ + động từ" },
        { lesson: "At the space show", lessonVi: "Ở buổi trình diễn không gian", cue: "“Don’t touch my computer!”", cueVi: "“Đừng chạm vào máy tính của tôi!”", reply: "He told me not to touch his computer.", replyVi: "Anh ấy bảo mình đừng chạm vào máy tính của anh ấy.", key: "told / asked + person + (not) to", keyVi: "told / asked + người + (not) to" },
        { lesson: "Dreaming in a spaceship", lessonVi: "Giấc mơ trên tàu vũ trụ", cue: "Was the trip real?", cueVi: "Chuyến đi có thật không?", reply: "No. It was a dream. The moon shone like a pearl.", replyVi: "Không. Đó là giấc mơ. Mặt trăng sáng như ngọc trai.", key: "shine → shone", keyVi: "shine → shone" },
        { lesson: "Life as an astronaut", lessonVi: "Cuộc sống phi hành gia", cue: "Would you like to be an astronaut?", cueVi: "Em có muốn làm phi hành gia không?", reply: "Yes, I would. Because it would be exciting.", replyVi: "Có. Vì sẽ rất thú vị.", key: "would be + -ing", keyVi: "would be + -ing" },
        { lesson: "In the sky", lessonVi: "Trên bầu trời", cue: "What is the moon like?", cueVi: "Mặt trăng trông thế nào?", reply: "The moon is as white as snow.", replyVi: "Mặt trăng trắng như tuyết.", key: "as + adjective + as · like", keyVi: "as + tính từ + as · like" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("splashdown"),
    },
    collect: {
      lock: "altitude",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} steps down", boardVi: "Đã xuống {n}/{total} bước",
      got: "10 km lower: {word}!", gotVi: "Xuống thấp thêm 10 km: {vi}!",
      all: "Parachutes open … splashdown! The crew is home.", allVi: "Dù đã bung … đáp xuống biển! Phi hành đoàn đã về nhà.",
      some: "Keep going: the capsule is still high.", someVi: "Tiếp tục nào: khoang tàu vẫn còn cao.",
      again: "Fly a new mission", againVi: "Bay nhiệm vụ mới",
      how: "Answer the question. A right answer brings the capsule 10 km lower.",
      finish: "The crew is home safe!", cheerAll: "Mission complete!", cheerSome: "Good descent!",
    },
    questions: Q,
  };
})();
