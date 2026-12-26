/* The Club Pass, Family and Friends 5, Starter (Student Book pages 4–7).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/pass.js.
   IMPORTANT: the Student Book's Starter pages were not available when this page was built. The four lessons,
   the story, every sentence and every question are written for PEA to welcome the class back and review the
   main language of Family and Friends 4 (present simple and progressive, past simple, will, present perfect),
   which Book 5 Unit 1 builds on. Check them against the book and change what differs.
   The pictures under assets/img/ are placeholders for now; ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#262357", accent1: "#ffc93c", accent2: "#c23a63", accent3: "#8fd9cb", accent4: "#1f6f7d", paper: "#fff8ec", ink: "#1d1b3a", sky: "#e9e6ff" };

  /* ---------- Lesson 1 · Back at the Kids’ Club (page 4) ---------- */
  const story = {
    title: "Welcome back!", titleVi: "Chào mừng trở lại!", right: ["Tom", "Max"],
    panels: [
      { image: img("story-1"), alt: "Lucy runs up to the open door of the Kids’ Club hut; Tom waves from the doorway", lines: [
        ["Lucy", "Hooray! The Kids’ Club is open again!", "Hoan hô! Câu lạc bộ Thiếu nhi mở cửa lại rồi!"],
        ["Tom", "Welcome back, Lucy! How was your summer?", "Chào mừng cậu trở lại, Lucy! Mùa hè của cậu thế nào?"]] },
      { image: img("story-2"), alt: "Max holds up his camera and takes a photo of Lucy and Tom", lines: [
        ["Max", "Smile, please! I take photos of the club every week.", "Cười lên nào! Tuần nào mình cũng chụp ảnh câu lạc bộ."],
        ["Lucy", "Hi, Max! It’s great to see you.", "Chào Max! Gặp lại cậu vui quá."]] },
      { image: img("story-3"), alt: "Tom sits at a table and glues a model boat together; Lucy watches", lines: [
        ["Tom", "Look! I’m building a model boat.", "Nhìn này! Mình đang lắp một mô hình thuyền."],
        ["Lucy", "Do you build models every week?", "Tuần nào cậu cũng lắp mô hình à?"],
        ["Tom", "Yes, I do. I love it!", "Ừ, đúng vậy. Mình rất thích!"]] },
      { image: img("story-4"), alt: "Lucy plants flowers in a window box outside the hut, a paint box beside her", lines: [
        ["Lucy", "I usually paint pictures. But today I’m planting flowers.", "Mình thường vẽ tranh. Nhưng hôm nay mình đang trồng hoa."],
        ["Max", "They’re beautiful, Lucy!", "Hoa đẹp quá, Lucy!"]] },
      { image: img("story-5"), alt: "Max plays the guitar on a bean bag; Tom claps", lines: [
        ["Tom", "What are you doing, Max?", "Cậu đang làm gì thế, Max?"],
        ["Max", "I’m playing the guitar. I play it every day after school.", "Mình đang chơi đàn ghi-ta. Ngày nào tan học mình cũng chơi."]] },
      { image: img("story-6"), alt: "The three friends hold up new club passes in front of the club noticeboard", lines: [
        ["Lucy", "Let’s make our new club passes!", "Mình cùng làm thẻ thành viên mới nhé!"],
        ["Tom", "This year is going to be great!", "Năm nay sẽ tuyệt lắm đây!"],
        ["Max", "Welcome back, everyone!", "Chào mừng mọi người trở lại!"]] },
    ],
  };

  const club = [
    w("paint pictures", "vẽ tranh", "paint-pictures", "Lucy usually paints pictures.", "Lucy thường vẽ tranh."),
    w("play the guitar", "chơi đàn ghi-ta", "play-guitar", "Max plays the guitar every day.", "Max chơi đàn ghi-ta mỗi ngày."),
    w("take photos", "chụp ảnh", "take-photos", "Max takes photos of the club.", "Max chụp ảnh câu lạc bộ."),
    w("act in plays", "diễn kịch", "act-plays", "We sometimes act in plays.", "Thỉnh thoảng bọn mình diễn kịch."),
    w("build models", "lắp mô hình", "build-models", "Tom builds models every week.", "Tuần nào Tom cũng lắp mô hình."),
    w("bake cakes", "nướng bánh", "bake-cakes", "We bake cakes on Fridays.", "Bọn mình nướng bánh vào các ngày thứ Sáu."),
    w("plant flowers", "trồng hoa", "plant-flowers", "Today Lucy is planting flowers.", "Hôm nay Lucy đang trồng hoa."),
    w("read comics", "đọc truyện tranh", "read-comics", "I never read comics at dinner.", "Mình không bao giờ đọc truyện tranh trong bữa tối."),
  ];

  /* the club members on their passes: what they usually do, and what they are doing today (the presentation's own slide) */
  const members = [
    { name: "Lucy", image: img("member-lucy"), usually: "Lucy usually paints pictures.", usuallyVi: "Lucy thường vẽ tranh.", now: "Today she’s planting flowers.", nowVi: "Hôm nay bạn ấy đang trồng hoa." },
    { name: "Tom", image: img("member-tom"), usually: "Tom builds models every week.", usuallyVi: "Tuần nào Tom cũng lắp mô hình.", now: "Today he’s building a model boat.", nowVi: "Hôm nay bạn ấy đang lắp một mô hình thuyền." },
    { name: "Max", image: img("member-max"), usually: "Max takes photos of the club.", usuallyVi: "Max thường chụp ảnh câu lạc bộ.", now: "Today he’s playing the guitar.", nowVi: "Hôm nay bạn ấy đang chơi đàn ghi-ta." },
    { name: "Ana", image: img("member-ana"), usually: "Ana sometimes bakes cakes.", usuallyVi: "Thỉnh thoảng Ana nướng bánh.", now: "Today she’s reading comics.", nowVi: "Hôm nay bạn ấy đang đọc truyện tranh." },
  ];

  /* ---------- Lesson 2 · My summer (page 5) ---------- */
  const summer = [
    w("went camping", "đã đi cắm trại", "went-camping", "We went camping in the mountains.", "Nhà mình đã đi cắm trại trên núi."),
    w("visited my grandma", "đã thăm bà", "visited-grandma", "I visited my grandma in July.", "Mình đã thăm bà vào tháng Bảy."),
    w("went to the beach", "đã đi biển", "went-beach", "Lucy went to the beach.", "Lucy đã đi biển."),
    w("rode a horse", "đã cưỡi ngựa", "rode-horse", "Max rode a horse on a farm.", "Max đã cưỡi ngựa ở một trang trại."),
    w("flew a kite", "đã thả diều", "flew-kite", "Tom flew a kite in the park.", "Tom đã thả diều ở công viên."),
    w("took a boat trip", "đã đi thuyền", "boat-trip", "We took a boat trip on the river.", "Nhà mình đã đi thuyền trên sông."),
    w("swam in a lake", "đã bơi ở hồ", "swam-lake", "I swam in a lake. It was cold!", "Mình đã bơi ở hồ. Nước lạnh lắm!"),
    w("made a sandcastle", "đã xây lâu đài cát", "sandcastle", "Lucy made a big sandcastle.", "Lucy đã xây một lâu đài cát to."),
  ];

  /* ---------- Lesson 3 · This year (page 6) ---------- */
  const plans = [
    w("join a club", "tham gia câu lạc bộ", "join-club", "I’ll join the music club.", "Mình sẽ tham gia câu lạc bộ âm nhạc."),
    w("make new friends", "kết bạn mới", "new-friends", "We’ll make new friends this year.", "Năm nay bọn mình sẽ kết bạn mới."),
    w("learn to swim", "học bơi", "learn-swim", "Max will learn to swim.", "Max sẽ học bơi."),
    w("go on a school trip", "đi dã ngoại cùng trường", "school-trip", "We’ll go on a school trip next month.", "Tháng sau bọn mình sẽ đi dã ngoại cùng trường."),
    w("win a prize", "giành giải thưởng", "win-prize", "Will Tom win a prize? Yes, he will!", "Tom sẽ giành giải chứ? Có chứ!"),
    w("sing in a concert", "hát trong buổi biểu diễn", "sing-concert", "Lucy will sing in a concert.", "Lucy sẽ hát trong một buổi biểu diễn."),
    w("do a science project", "làm dự án khoa học", "science-project", "We’ll do a science project soon.", "Sắp tới bọn mình sẽ làm một dự án khoa học."),
    w("read more books", "đọc nhiều sách hơn", "more-books", "I won’t watch TV. I’ll read more books.", "Mình sẽ không xem TV. Mình sẽ đọc nhiều sách hơn."),
  ];

  /* ---------- Lesson 4 · Have you ever been …? (page 7) ---------- */
  const places = [
    w("island", "hòn đảo", "island", "I’ve been to an island.", "Mình đã từng đến một hòn đảo."),
    w("volcano", "núi lửa", "volcano", "Have you ever seen a volcano?", "Bạn đã bao giờ thấy núi lửa chưa?"),
    w("cave", "hang động", "cave", "Max has been to a big cave.", "Max đã từng đến một hang động lớn."),
    w("desert", "sa mạc", "desert", "I’ve never been to a desert.", "Mình chưa bao giờ đến sa mạc."),
    w("rainforest", "rừng mưa nhiệt đới", "rainforest", "Have you ever been to a rainforest?", "Bạn đã bao giờ đến rừng mưa nhiệt đới chưa?"),
    w("ocean", "đại dương", "ocean", "Tom has swum in the ocean.", "Tom đã từng bơi ở đại dương."),
    w("village", "ngôi làng", "village", "My grandma lives in a village.", "Bà mình sống ở một ngôi làng."),
    w("capital city", "thủ đô", "capital-city", "Hà Nội is the capital city of Việt Nam.", "Hà Nội là thủ đô của Việt Nam."),
  ];

  const lessons = [
    {
      id: "1", title: "Back at the Kids’ Club", titleVi: "Trở lại Câu lạc bộ Thiếu nhi", sub: "What do the friends usually do? What are they doing today?", subVi: "Các bạn thường làm gì? Hôm nay các bạn đang làm gì?",
      stop: img("story-1"), page: 4, cols: 4,
      words: club,
      story,
      members,
      grammar: { title: "Every day and right now", titleVi: "Hằng ngày và ngay lúc này", steps: [
        { step: "Step 1 · Every day · Hằng ngày", title: "What we usually do", titleVi: "Việc chúng ta thường làm", formula: "I / you / we / they + verb\nhe / she + verb + s",
          arrows: [["Tom build models.", "Tom builds models.", "Một người (he / she) → động từ thêm s.", "One person (he / she): add s to the verb.", "fix"],
            ["Lucy paints pictures.", "Lucy usually paints pictures.", "usually, always, sometimes, never đứng trước động từ.", "usually, always, sometimes, never go before the verb.", "change"],
            ["Max play the guitar every day.", "Max plays the guitar every day.", "Có every day → việc lặp lại → hiện tại đơn.", "every day: it happens again and again.", "fix"]],
          en: "Use the simple present for things you do again and again.", vi: "Dùng thì hiện tại đơn cho việc em làm thường xuyên.", image: img("build-models"),
          examples: [["Lucy usually paints pictures.", "Lucy thường vẽ tranh."], ["Tom builds models every week.", "Tuần nào Tom cũng lắp mô hình."], ["We sometimes act in plays.", "Thỉnh thoảng bọn mình diễn kịch."]] },
        { step: "Step 2 · Right now · Ngay lúc này", title: "What we are doing now", titleVi: "Việc chúng ta đang làm", formula: "I + am + verb + ing\nhe / she + is + verb + ing\nyou / we / they + are + verb + ing",
          arrows: [["She plants flowers now.", "She’s planting flowers now.", "Đang làm ngay lúc này → is + động từ thêm ing.", "Happening now: is + verb + ing.", "fix"],
            ["take", "taking", "Động từ tận cùng bằng e → bỏ e rồi thêm ing.", "Verb ends in e: drop e, add ing.", "change"],
            ["I am", "I’m", "I’m là cách nói ngắn của I am.", "I’m is short for I am.", "change"]],
          en: "Use am, is or are + verb + ing for things happening now.", vi: "Dùng am, is, are + động từ thêm ing cho việc đang diễn ra.", image: img("plant-flowers"),
          examples: [["Today Lucy is planting flowers.", "Hôm nay Lucy đang trồng hoa."], ["I’m building a model boat.", "Mình đang lắp một mô hình thuyền."], ["They’re baking cakes.", "Các bạn ấy đang nướng bánh."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about every day and now", titleVi: "Hỏi về hằng ngày và bây giờ", formula: "What + does + he / she + do?\nWhat + is + he / she + doing?",
          arrows: [["He plays the guitar.", "What does he do?", "Hỏi về thói quen → What does … do?", "Ask about habits: What does … do?", "change"],
            ["What does he plays?", "What does he play?", "Sau does → động từ không thêm s.", "After does, no s on the verb.", "fix"],
            ["He’s acting.", "What is he doing?", "Hỏi việc đang làm → What is … doing?", "Ask about now: What is … doing?", "change"]],
          en: "does … do? asks about habits. is … doing? asks about now.", vi: "does … do? hỏi thói quen. is … doing? hỏi việc đang làm.", image: img("play-guitar"),
          examples: [["What does Max do after school? He plays the guitar.", "Max làm gì sau giờ học? Bạn ấy chơi đàn ghi-ta."], ["What is Lucy doing? She’s planting flowers.", "Lucy đang làm gì? Bạn ấy đang trồng hoa."]] },
      ], slides: [
        { step: 1, image: img("paint-pictures"), top: "Every day", build: [["[who:Lucy]", "Lucy"], ["[plain:usually]", "thường"], ["[key:paint|be:s]", "vẽ"], ["[plain:pictures].", "tranh"]], vi: "Lucy thường vẽ tranh." },
        { step: 1, bad: "Tom build models.", line: "[who:Tom] [key:build|be:s] [plain:models].", vi: "Một người → động từ thêm s." },
        { step: 1, image: img("act-plays"), top: "We", line: "[who:We] [plain:sometimes] [key:act] [plain:in plays].", vi: "We → động từ giữ nguyên." },
        { step: 2, image: img("plant-flowers"), top: "Right now", build: [["[plain:Today]", "hôm nay"], ["[who:Lucy]", "Lucy"], ["[be:is]", "đang"], ["[key:planting]", "trồng"], ["[plain:flowers].", "hoa"]], vi: "Hôm nay Lucy đang trồng hoa." },
        { step: 2, pair: ["I’m", "I am"], vi: "I’m là cách nói ngắn của I am.", say: "I’m. I am." },
        { step: 2, image: img("take-photos"), top: "take → taking", line: "[who:Max] [be:is] [key:taking] [plain:photos].", vi: "take → bỏ e → taking." },
        { step: 3, image: img("play-guitar"), top: "Habits", build: [["[ask:What]", "cái gì"], ["[be:does]", "(trợ động từ)"], ["[who:Max]", "Max"], ["[key:do]?", "làm"]], vi: "Max thường làm gì?" },
        { step: 3, bad: "What does he plays?", line: "[ask:What] [be:does] [who:he] [key:play]?", vi: "Sau does → không thêm s." },
        { step: 3, image: img("story-4"), ask: { q: "[ask:What] [be:is] [who:Lucy] [key:doing]?", a: "[who:She|be:’s] [key:planting] [plain:flowers]." }, vi: "Lucy đang làm gì?", aVi: "Bạn ấy đang trồng hoa." },
        { step: 1, image: img("build-models"), ask: { q: "[ask:What] [be:does] [who:Tom] [key:do] [plain:every week]?", a: "[who:He] [key:build|be:s] [plain:models]." }, vi: "Tom làm gì mỗi tuần?", aVi: "Bạn ấy lắp mô hình." },
      ] },
      oops: { wrong: "She plant flowers every day.", right: "She plants flowers every day.", tip: "He or she + every day: add s to the verb.", tipVi: "He / she + every day: động từ thêm s." },
    },

    {
      id: "2", title: "My summer", titleVi: "Mùa hè của em", sub: "What did you do in the summer?", subVi: "Em đã làm gì vào mùa hè?",
      stop: img("went-beach"), page: 5, cols: 4,
      words: summer,
      grammar: { title: "Talk about the summer", titleVi: "Kể về mùa hè", steps: [
        { step: "Step 1 · -ed · Thêm ed", title: "Regular verbs", titleVi: "Động từ có quy tắc", formula: "verb + ed\nverb (ends in e) + d",
          arrows: [["visit", "visited", "Việc đã xong trong quá khứ → thêm ed.", "Finished in the past: add ed.", "change"],
            ["stay", "stayed", "Đa số động từ chỉ cần thêm ed.", "Most verbs just add ed.", "change"],
            ["dance", "danced", "Động từ tận cùng bằng e → chỉ thêm d.", "Verb ends in e: just add d.", "change"]],
          en: "Most verbs add ed in the past.", vi: "Hầu hết động từ thêm ed ở thì quá khứ.", image: img("visited-grandma"),
          examples: [["I visited my grandma in July.", "Mình đã thăm bà vào tháng Bảy."], ["We played on the beach.", "Bọn mình đã chơi trên bãi biển."]] },
        { step: "Step 2 · Irregular · Bất quy tắc", title: "Irregular verbs", titleVi: "Động từ bất quy tắc", formula: "go → went · ride → rode\nfly → flew · take → took",
          arrows: [["go", "went", "go không thêm ed → went.", "go does not add ed: went.", "change"],
            ["Max rided a horse.", "Max rode a horse.", "ride là động từ bất quy tắc → rode.", "ride is irregular: rode.", "fix"],
            ["swim · make", "swam · made", "Học thuộc các động từ bất quy tắc.", "Learn the irregular verbs by heart.", "change"]],
          en: "Some verbs change in the past. Learn them!", vi: "Một số động từ đổi hẳn ở quá khứ. Hãy học thuộc nhé!", image: img("rode-horse"),
          examples: [["We went camping.", "Nhà mình đã đi cắm trại."], ["Tom flew a kite.", "Tom đã thả diều."], ["Lucy made a sandcastle.", "Lucy đã xây lâu đài cát."]] },
        { step: "Step 3 · Did …? · Có … không?", title: "Ask with Did", titleVi: "Hỏi với Did", formula: "Did + you + verb … ? → Yes, I did. / No, I didn’t.",
          arrows: [["You went camping.", "Did you go camping?", "Câu hỏi với Did → động từ về nguyên mẫu.", "With Did, use the base verb.", "change"],
            ["No, I didn’t went.", "No, I didn’t go.", "Sau didn’t → động từ nguyên mẫu.", "After didn’t, use the base verb.", "fix"],
            ["did not", "didn’t", "didn’t là cách nói ngắn của did not.", "didn’t is short for did not.", "change"]],
          en: "Did + you + base verb? Answer Yes, I did or No, I didn’t.", vi: "Did + you + động từ nguyên mẫu? Trả lời Yes, I did hoặc No, I didn’t.", image: img("flew-kite"),
          examples: [["Did you fly a kite? Yes, I did.", "Bạn đã thả diều phải không? Đúng vậy."], ["Did you swim in a lake? No, I didn’t.", "Bạn đã bơi ở hồ phải không? Không."]] },
        { step: "Step 4 · Where · Ở đâu", title: "Where did you go?", titleVi: "Bạn đã đi đâu?", formula: "Where + did + you + go? → I went to + place.\nWhat + did + you + do? → I + past verb …",
          arrows: [["Where you went?", "Where did you go?", "Câu hỏi Wh- → Where + did + you + go.", "Wh- question: Where + did + you + go.", "fix"],
            ["place", "I went to the beach.", "Trả lời → went to + nơi chốn.", "Answer with went to + a place.", "change"],
            ["What did you do?", "I rode a horse.", "Trả lời bằng động từ quá khứ.", "Answer with a past verb.", "change"]],
          en: "Ask Where or What with did, then answer with a past verb.", vi: "Hỏi Where hoặc What với did, rồi trả lời bằng động từ quá khứ.", image: img("went-beach"),
          examples: [["Where did you go? I went to the beach.", "Bạn đã đi đâu? Mình đã đi biển."], ["What did you do? I made a sandcastle.", "Bạn đã làm gì? Mình đã xây lâu đài cát."]] },
      ], slides: [
        { step: 1, image: img("visited-grandma"), top: "visit → visited", build: [["[who:I]", "mình"], ["[key:visit|be:ed]", "đã thăm"], ["[plain:my grandma]", "bà"], ["[plain:in July].", "vào tháng Bảy"]], vi: "Mình đã thăm bà vào tháng Bảy." },
        { step: 1, image: img("swam-lake"), top: "+ ed", line: "[key:play] → [key:play|be:ed]", line2: "[key:stay] → [key:stay|be:ed]", vi: "Đa số động từ thêm ed.", say: "play, played. stay, stayed." },
        { step: 2, image: img("went-camping"), top: "go → went", line: "[who:We] [key:went] [plain:camping].", vi: "go → went." },
        { step: 2, bad: "Max rided a horse.", line: "[who:Max] [key:rode] [plain:a horse].", vi: "ride → rode." },
        { step: 2, image: img("flew-kite"), top: "fly → flew", line: "[who:Tom] [key:flew] [plain:a kite].", vi: "fly → flew." },
        { step: 3, image: img("flew-kite"), top: "Did …?", build: [["[be:Did]", "có … không"], ["[who:you]", "bạn"], ["[key:fly]", "thả"], ["[plain:a kite]?", "diều"]], vi: "Bạn đã thả diều phải không?" },
        { step: 3, pair: ["didn’t", "did not"], vi: "didn’t là cách nói ngắn của did not.", say: "didn’t. did not." },
        { step: 3, bad: "No, I didn’t went.", line: "[plain:No,] [who:I] [be:didn’t] [key:go].", vi: "Sau didn’t → động từ nguyên mẫu." },
        { step: 4, image: img("went-beach"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:go]?", "đi"]], vi: "Bạn đã đi đâu?" },
        { step: 4, image: img("sandcastle"), ask: { q: "[ask:What] [be:did] [who:Lucy] [key:do]?", a: "[who:She] [key:made] [plain:a sandcastle]." }, vi: "Lucy đã làm gì?", aVi: "Bạn ấy đã xây lâu đài cát." },
        { step: 3, image: img("rode-horse"), ask: { q: "[be:Did] [who:Max] [key:ride] [plain:a horse]?", a: "[plain:Yes,] [who:he] [be:did]." }, vi: "Max đã cưỡi ngựa phải không?", aVi: "Đúng vậy." },
      ] },
      oops: { wrong: "Did you went to the beach?", right: "Did you go to the beach?", tip: "Did already says past. Keep the verb short: go.", tipVi: "Did đã cho biết là quá khứ. Động từ giữ nguyên: go." },
    },

    {
      id: "3", title: "This year", titleVi: "Năm học này", sub: "What will you do this year?", subVi: "Năm nay em sẽ làm gì?",
      stop: img("join-club"), page: 6, cols: 4,
      words: plans,
      grammar: { title: "Plans and predictions", titleVi: "Dự định và dự đoán", steps: [
        { step: "Step 1 · Will · Sẽ", title: "Say what will happen", titleVi: "Nói điều sẽ xảy ra", formula: "I / you / he / she / we / they + will (’ll) + verb",
          arrows: [["I join a club.", "I’ll join a club.", "Việc sẽ làm trong tương lai → will + động từ.", "In the future: will + verb.", "change"],
            ["She will sings.", "She will sing.", "Sau will → động từ nguyên mẫu, không thêm s.", "After will: no s on the verb.", "fix"],
            ["I will", "I’ll", "I’ll là cách nói ngắn của I will.", "I’ll is short for I will.", "change"]],
          en: "Use will + verb for the future.", vi: "Dùng will + động từ nguyên mẫu cho tương lai.", image: img("join-club"),
          examples: [["I’ll join the music club.", "Mình sẽ tham gia câu lạc bộ âm nhạc."], ["Lucy will sing in a concert.", "Lucy sẽ hát trong một buổi biểu diễn."]] },
        { step: "Step 2 · Won’t · Sẽ không", title: "Say what won’t happen", titleVi: "Nói điều sẽ không xảy ra", formula: "subject + won’t + verb",
          arrows: [["will not", "won’t", "won’t là cách nói ngắn của will not.", "won’t is short for will not.", "change"],
            ["I’ll watch TV.", "I won’t watch TV.", "Phủ định → won’t + động từ.", "Say no: won’t + verb.", "change"],
            ["Max won’t wins.", "Max won’t win.", "Sau won’t → động từ nguyên mẫu.", "After won’t: the base verb.", "fix"]],
          en: "won’t + verb says no about the future.", vi: "won’t + động từ: điều sẽ không xảy ra.", image: img("more-books"),
          examples: [["I won’t watch TV. I’ll read more books.", "Mình sẽ không xem TV. Mình sẽ đọc nhiều sách hơn."], ["It won’t rain tomorrow.", "Ngày mai trời sẽ không mưa."]] },
        { step: "Step 3 · Will …? · Sẽ … chứ?", title: "Ask with Will", titleVi: "Hỏi với Will", formula: "Will + you + verb … ? → Yes, I will. / No, I won’t.",
          arrows: [["You will learn to swim.", "Will you learn to swim?", "Câu hỏi → đưa Will lên đầu.", "Question: Will goes first.", "change"],
            ["Yes, I’ll.", "Yes, I will.", "Câu trả lời ngắn → không viết tắt: Yes, I will.", "Short answer: say Yes, I will in full.", "fix"]],
          en: "Will + you + verb? Answer Yes, I will or No, I won’t.", vi: "Will + you + động từ? Trả lời Yes, I will hoặc No, I won’t.", image: img("learn-swim"),
          examples: [["Will you learn to swim? Yes, I will.", "Bạn sẽ học bơi chứ? Có, mình sẽ học."], ["Will Tom win a prize? No, he won’t.", "Tom sẽ giành giải chứ? Không, bạn ấy sẽ không."]] },
        { step: "Step 4 · When · Khi nào", title: "Say when", titleVi: "Nói khi nào", formula: "will + verb + time\nsoon · next week · this year · in two weeks",
          arrows: [["We’ll go on a school trip.", "We’ll go on a school trip next month.", "Thêm thời gian vào cuối câu.", "Add the time at the end.", "change"],
            ["We go on a trip next month.", "We’ll go on a trip next month.", "next month là tương lai → cần will.", "next month is the future: use will.", "fix"]],
          en: "Put the time at the end: soon, next week, this year.", vi: "Đặt thời gian ở cuối câu: soon, next week, this year.", image: img("school-trip"),
          examples: [["We’ll go on a school trip next month.", "Tháng sau bọn mình sẽ đi dã ngoại cùng trường."], ["We’ll do a science project soon.", "Sắp tới bọn mình sẽ làm một dự án khoa học."]] },
      ], slides: [
        { step: 1, image: img("join-club"), top: "Will", build: [["[who:I|be:’ll]", "mình sẽ"], ["[key:join]", "tham gia"], ["[plain:the music club].", "câu lạc bộ âm nhạc"]], vi: "Mình sẽ tham gia câu lạc bộ âm nhạc." },
        { step: 1, pair: ["I’ll", "I will"], vi: "I’ll là cách nói ngắn của I will.", say: "I’ll. I will." },
        { step: 1, bad: "She will sings.", line: "[who:She] [be:will] [key:sing].", vi: "Sau will → không thêm s." },
        { step: 2, image: img("more-books"), top: "Won’t", build: [["[who:I]", "mình"], ["[be:won’t]", "sẽ không"], ["[key:watch]", "xem"], ["[plain:TV].", "TV"]], vi: "Mình sẽ không xem TV." },
        { step: 2, pair: ["won’t", "will not"], vi: "won’t là cách nói ngắn của will not.", say: "won’t. will not." },
        { step: 3, image: img("learn-swim"), top: "Will you …?", build: [["[be:Will]", "sẽ … chứ"], ["[who:you]", "bạn"], ["[key:learn]", "học"], ["[plain:to swim]?", "bơi"]], vi: "Bạn sẽ học bơi chứ?" },
        { step: 3, image: img("win-prize"), top: "Short answers", line: "[plain:Yes,] [who:he] [be:will].", line2: "[plain:No,] [who:he] [be:won’t].", vi: "Có, bạn ấy sẽ. / Không, bạn ấy sẽ không." },
        { step: 4, image: img("school-trip"), top: "When?", build: [["[who:We|be:’ll]", "bọn mình sẽ"], ["[key:go]", "đi"], ["[plain:on a school trip]", "dã ngoại cùng trường"], ["[plain:next month].", "tháng sau"]], vi: "Tháng sau bọn mình sẽ đi dã ngoại cùng trường." },
        { step: 3, image: img("sing-concert"), ask: { q: "[be:Will] [who:Lucy] [key:sing] [plain:in a concert]?", a: "[plain:Yes,] [who:she] [be:will]." }, vi: "Lucy sẽ hát trong buổi biểu diễn chứ?", aVi: "Có, bạn ấy sẽ hát." },
        { step: 1, image: img("new-friends"), ask: { q: "[ask:What] [be:will] [who:you] [key:do] [plain:this year]?", a: "[who:I|be:’ll] [key:make] [plain:new friends]." }, vi: "Năm nay bạn sẽ làm gì?", aVi: "Mình sẽ kết bạn mới." },
      ] },
      oops: { wrong: "Yes, I’ll.", right: "Yes, I will.", tip: "Short answers keep will in full.", tipVi: "Câu trả lời ngắn giữ nguyên will, không viết tắt." },
    },

    {
      id: "4", title: "Have you ever been …?", titleVi: "Bạn đã bao giờ đến …?", sub: "Places you have been to, and places you haven’t", subVi: "Những nơi em đã từng đến và chưa từng đến",
      stop: img("island"), page: 7, cols: 4,
      words: places,
      grammar: { title: "Have you ever …?", titleVi: "Bạn đã bao giờ …?", steps: [
        { step: "Step 1 · Been · Đã từng đến", title: "Say where you have been", titleVi: "Nói nơi em đã từng đến", formula: "I / you / we / they + have (’ve) + been to + a place",
          arrows: [["I go to an island.", "I’ve been to an island.", "Kinh nghiệm đã có (không nói khi nào) → have + been.", "An experience, no time: have + been.", "change"],
            ["I have", "I’ve", "I’ve là cách nói ngắn của I have.", "I’ve is short for I have.", "change"],
            ["a island", "an island", "island bắt đầu bằng nguyên âm → an.", "island starts with a vowel: an.", "fix"]],
          en: "have + been to talks about places you have visited in your life.", vi: "have + been to: nói về nơi em đã từng đến trong đời.", image: img("island"),
          examples: [["I’ve been to an island.", "Mình đã từng đến một hòn đảo."], ["We’ve been to the capital city.", "Bọn mình đã từng đến thủ đô."]] },
        { step: "Step 2 · Ever · Bao giờ", title: "Ask Have you ever …?", titleVi: "Hỏi Have you ever …?", formula: "Have + you + ever + been to + place? → Yes, I have. / No, I haven’t.",
          arrows: [["You have been to a cave.", "Have you ever been to a cave?", "Câu hỏi → Have lên đầu, ever trước been.", "Question: Have first, ever before been.", "change"],
            ["Yes, I’ve.", "Yes, I have.", "Câu trả lời ngắn → không viết tắt.", "Short answer: say I have in full.", "fix"],
            ["have not", "haven’t", "haven’t là cách nói ngắn của have not.", "haven’t is short for have not.", "change"]],
          en: "Ask Have you ever been to …? Answer Yes, I have or No, I haven’t.", vi: "Hỏi Have you ever been to …? Trả lời Yes, I have hoặc No, I haven’t.", image: img("cave"),
          examples: [["Have you ever been to a cave? Yes, I have.", "Bạn đã bao giờ vào hang động chưa? Rồi."], ["Have you ever been to a desert? No, I haven’t.", "Bạn đã bao giờ đến sa mạc chưa? Chưa."]] },
        { step: "Step 3 · Never · Chưa bao giờ", title: "Say never", titleVi: "Nói chưa bao giờ", formula: "I + have (’ve) + never + been to + place",
          arrows: [["I haven’t been to a desert.", "I’ve never been to a desert.", "never = chưa bao giờ, đứng sau have.", "never goes after have.", "change"],
            ["I haven’t never been there.", "I’ve never been there.", "Không dùng never với haven’t.", "Don’t use never with haven’t.", "fix"]],
          en: "have + never + been: you have not been there in your life.", vi: "have + never + been: em chưa từng đến đó lần nào.", image: img("desert"),
          examples: [["I’ve never been to a desert.", "Mình chưa bao giờ đến sa mạc."], ["We’ve never seen a volcano.", "Bọn mình chưa bao giờ thấy núi lửa."]] },
        { step: "Step 4 · He / She · Bạn ấy", title: "He has, she has", titleVi: "He has, she has", formula: "he / she + has (’s) + been to + place\nHas + he / she + ever … ? → Yes, he has.",
          arrows: [["Max have been to a cave.", "Max has been to a cave.", "Một người (he / she) → has.", "One person (he / she): has.", "fix"],
            ["She has", "She’s", "She’s có thể là She has.", "She’s can mean She has.", "change"],
            ["Has Tom ever been to the ocean?", "Yes, he has.", "Trả lời ngắn → he has / he hasn’t.", "Short answer: he has / he hasn’t.", "change"]],
          en: "He or she: use has, not have.", vi: "He hoặc she: dùng has, không dùng have.", image: img("ocean"),
          examples: [["Max has been to a big cave.", "Max đã từng đến một hang động lớn."], ["Has Tom ever swum in the ocean? Yes, he has.", "Tom đã bao giờ bơi ở đại dương chưa? Rồi."]] },
      ], slides: [
        { step: 1, image: img("island"), top: "I’ve been", build: [["[who:I|be:’ve]", "mình đã"], ["[key:been]", "từng đến"], ["[plain:to]", "(tới)"], ["[plain:an island].", "một hòn đảo"]], vi: "Mình đã từng đến một hòn đảo." },
        { step: 1, pair: ["I’ve", "I have"], vi: "I’ve là cách nói ngắn của I have.", say: "I’ve. I have." },
        { step: 2, image: img("cave"), top: "Ever?", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "bạn"], ["[plain:ever]", "bao giờ"], ["[key:been]", "từng đến"], ["[plain:to a cave]?", "hang động"]], vi: "Bạn đã bao giờ vào hang động chưa?" },
        { step: 2, image: img("rainforest"), top: "Short answers", line: "[plain:Yes,] [who:I] [be:have].", line2: "[plain:No,] [who:I] [be:haven’t].", vi: "Rồi. / Chưa." },
        { step: 3, image: img("desert"), top: "Never", build: [["[who:I|be:’ve]", "mình"], ["[plain:never]", "chưa bao giờ"], ["[key:been]", "đến"], ["[plain:to a desert].", "sa mạc"]], vi: "Mình chưa bao giờ đến sa mạc." },
        { step: 3, bad: "I haven’t never been there.", line: "[who:I|be:’ve] [plain:never] [key:been] [plain:there].", vi: "Không dùng never với haven’t." },
        { step: 4, image: img("cave"), top: "He has", line: "[who:Max] [be:has] [key:been] [plain:to a big cave].", vi: "Max đã từng đến một hang động lớn." },
        { step: 4, bad: "Max have been to a cave.", line: "[who:Max] [be:has] [key:been] [plain:to a cave].", vi: "Một người → has." },
        { step: 2, image: img("volcano"), ask: { q: "[be:Have] [who:you] [plain:ever] [key:seen] [plain:a volcano]?", a: "[plain:No,] [who:I] [be:haven’t]." }, vi: "Bạn đã bao giờ thấy núi lửa chưa?", aVi: "Chưa." },
        { step: 4, image: img("ocean"), ask: { q: "[be:Has] [who:Tom] [plain:ever] [key:swum] [plain:in the ocean]?", a: "[plain:Yes,] [who:he] [be:has]." }, vi: "Tom đã bao giờ bơi ở đại dương chưa?", aVi: "Rồi." },
      ] },
      oops: { wrong: "Max have been to a cave.", right: "Max has been to a cave.", tip: "One person (he, she, Max): has.", tipVi: "Một người (he, she, Max): dùng has." },
    },
  ];

  const collectWords = [["1", 0], ["1", 1], ["1", 4], ["2", 0], ["2", 3], ["2", 4], ["3", 0], ["3", 4], ["3", 5], ["4", 0], ["4", 1], ["4", 2]];
  const L = (id) => lessons.find((x) => x.id === id);
  const P1 = (i) => story.panels[i].lines.map(([who, en]) => `${who}: ${en}`).join(" ");

  /* ---------- questions ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What does Max do every week?", passage: P1(1), answer: "He takes photos of the club.", options: ["He takes photos of the club.", "He builds models.", "He bakes cakes."], hint: "Max says, “I take photos …”" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is Tom doing?", passage: P1(2), answer: "He’s building a model boat.", options: ["He’s building a model boat.", "He’s reading comics.", "He’s painting pictures."], hint: "Tom says, “Look! I’m …”" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What does Lucy usually do?", passage: P1(3), answer: "She paints pictures.", options: ["She paints pictures.", "She plants flowers.", "She plays the guitar."], hint: "Find the word usually." },
    { id: "l1-04", lesson: "1", mode: "tf", prompt: "True or False: Today Lucy is painting pictures.", passage: P1(3), answer: "False", hint: "Today she is planting flowers." },
    { id: "l1-05", lesson: "1", mode: "tf", prompt: "True or False: Max plays the guitar every day after school.", passage: P1(4), answer: "True", image: "assets/img/play-guitar.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What are they doing?", answer: "bake cakes", options: ["bake cakes", "read comics", "act in plays"], image: "assets/img/bake-cakes.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What is she doing?", answer: "plant flowers", options: ["plant flowers", "take photos", "build models"], image: "assets/img/plant-flowers.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Tom ___ models every week.", answer: "builds", options: ["builds", "build", "is building"], hint: "Tom is one person + every week." },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "Look! Lucy ___ flowers now.", answer: "is planting", options: ["is planting", "plants", "plant"], hint: "now: is + verb + ing." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What ___ Max do after school?", answer: "does", options: ["does", "is", "do"] },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What is she ___? She’s reading comics.", answer: "doing", options: ["doing", "do", "does"] },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "We sometimes ___ (act) in plays.", answer: "act", accept: ["act"] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "I’m ___ (take) photos of the club.", answer: "taking", accept: ["taking"], hint: "take: drop e, add ing." },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Make a sentence.", answer: "Lucy usually paints pictures.", words: ["Lucy", "usually", "paints", "pictures."] },
    { id: "l1-15", lesson: "1", mode: "scramble", prompt: "Make a question.", answer: "What are you doing?", words: ["What", "are", "you", "doing?"] },

    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What did they do?", answer: "went camping", options: ["went camping", "flew a kite", "rode a horse"], image: "assets/img/went-camping.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "What did he do?", answer: "rode a horse", options: ["rode a horse", "swam in a lake", "took a boat trip"], image: "assets/img/rode-horse.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What did she do?", answer: "made a sandcastle", options: ["made a sandcastle", "visited my grandma", "went camping"], image: "assets/img/sandcastle.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "The past of go is ___.", answer: "went", options: ["went", "goed", "gone"] },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "The past of fly is ___.", answer: "flew", options: ["flew", "flied", "flyed"] },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "I ___ my grandma in July.", answer: "visited", options: ["visited", "visit", "visiting"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Did you swim in a lake? No, I ___.", answer: "didn’t", options: ["didn’t", "don’t", "wasn’t"] },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Where ___ you go? I went to the beach.", answer: "did", options: ["did", "do", "were"] },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Did Tom ___ a kite?", answer: "fly", options: ["fly", "flew", "flies"], hint: "After Did: the base verb." },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: The past of take is took.", answer: "True" },
    { id: "l2-11", lesson: "2", mode: "tf", prompt: "True or False: “Did you went to the beach?” is right.", answer: "False", hint: "Did + go." },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "Max ___ (ride) a horse on a farm.", answer: "rode", accept: ["rode"] },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "We ___ (take) a boat trip on the river.", answer: "took", accept: ["took"] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Make a question.", answer: "Where did you go?", words: ["Where", "did", "you", "go?"] },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Make a sentence.", answer: "We went to the beach.", words: ["We", "went", "to", "the", "beach."] },

    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What will they do?", answer: "go on a school trip", options: ["go on a school trip", "win a prize", "learn to swim"], image: "assets/img/school-trip.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What will she do?", answer: "sing in a concert", options: ["sing in a concert", "read more books", "join a club"], image: "assets/img/sing-concert.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What will he do?", answer: "learn to swim", options: ["learn to swim", "make new friends", "do a science project"], image: "assets/img/learn-swim.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "I ___ join the music club.", answer: "will", options: ["will", "am", "did"] },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Lucy will ___ in a concert.", answer: "sing", options: ["sing", "sings", "singing"], hint: "After will: no s." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "I ___ watch TV. I’ll read more books.", answer: "won’t", options: ["won’t", "will", "don’t will"] },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Will you learn to swim? Yes, I ___.", answer: "will", options: ["will", "’ll", "do"] },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Will Tom win a prize? No, he ___.", answer: "won’t", options: ["won’t", "doesn’t", "isn’t"] },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "We’ll go on a school trip ___.", answer: "next month", options: ["next month", "last month", "yesterday"], hint: "will: the future." },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: won’t is short for will not.", answer: "True" },
    { id: "l3-11", lesson: "3", mode: "tf", prompt: "True or False: “She will sings.” is right.", answer: "False", hint: "After will: sing." },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "I will not = I ___.", answer: "won’t", accept: ["won't", "won’t"] },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "We’ll ___ (make) new friends this year.", answer: "make", accept: ["make"] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Make a question.", answer: "Will you join a club?", words: ["Will", "you", "join", "a", "club?"] },
    { id: "l3-15", lesson: "3", mode: "scramble", prompt: "Make a sentence.", answer: "I’ll read more books.", words: ["I’ll", "read", "more", "books."] },

    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What place is this?", answer: "volcano", options: ["volcano", "village", "island"], image: "assets/img/volcano.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What place is this?", answer: "desert", options: ["desert", "ocean", "rainforest"], image: "assets/img/desert.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What place is this?", answer: "cave", options: ["cave", "capital city", "island"], image: "assets/img/cave.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Hà Nội is the ___ of Việt Nam.", answer: "capital city", options: ["capital city", "village", "desert"] },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "I’ve ___ to an island.", answer: "been", options: ["been", "go", "went"] },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "___ you ever been to a cave?", answer: "Have", options: ["Have", "Did", "Are"] },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Have you ever been to a desert? No, I ___.", answer: "haven’t", options: ["haven’t", "didn’t", "don’t"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Max ___ been to a big cave.", answer: "has", options: ["has", "have", "is"], hint: "Max is one person." },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "I’ve ___ been to a rainforest.", answer: "never", options: ["never", "ever", "not"] },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: “I haven’t never been there.” is right.", answer: "False", hint: "Say I’ve never been there." },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: An island has water all around it.", answer: "True", image: "assets/img/island.webp" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Has Tom ever swum in the ocean? Yes, he ___.", answer: "has", accept: ["has"] },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "I have = I___", answer: "’ve", accept: ["'ve", "’ve", "ve"] },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Make a question.", answer: "Have you ever been to an island?", words: ["Have", "you", "ever", "been", "to", "an", "island?"] },
    { id: "l4-15", lesson: "4", mode: "scramble", prompt: "Make a sentence.", answer: "I’ve never been to a desert.", words: ["I’ve", "never", "been", "to", "a", "desert."] },

    /* mixed: the whole Starter */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Choose the right sentence.", answer: "Yesterday I visited my grandma.", options: ["Yesterday I visited my grandma.", "Yesterday I visit my grandma.", "Yesterday I will visit my grandma."] },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Choose the right sentence.", answer: "Next week we’ll go on a school trip.", options: ["Next week we’ll go on a school trip.", "Next week we went on a school trip.", "Next week we go on a school trip yesterday."] },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Look! Max ___ the guitar.", answer: "is playing", options: ["is playing", "played", "will play"] },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Have you ever ___ to a volcano?", answer: "been", options: ["been", "went", "go"] },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Lucy ___ a sandcastle last summer.", answer: "made", options: ["made", "makes", "will make"] },
    { id: "mx-06", lesson: "mix", mode: "tf", prompt: "True or False: “Did you go camping?” asks about the past.", answer: "True" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff5-starter-welcome-back", title: "The Club Pass", titleWords: ["The Club", "Pass"], course: "Family and Friends 5 · Starter", home: "../../Family-and-Friends.html#book-5" },
    /* this unit's design, recorded so the next unit can choose something different (check-page --list prints them) */
    design: {
      concept: "Back at the Kids’ Club after the summer: the page is a member’s club pass, a laminated card on an indigo lanyard, and every lesson is one stamp page inside it",
      navigation: "lanyard ID cards clipped to a steel hook bar, one card per lesson with its photo; when every word on a card has been listened to, its punched slot gets a yellow metal eyelet; three more cards lead to the members’ wall, the kiosk and the games",
      signature: "a sticker sheet that peels: each word is a die-cut sticker, the grammar is a pass you slide through a card reader, and the big review sticks every earned sticker onto the club pass",
      fonts: ["Mitr", "Work Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["lanyards and clips", "die-cut stickers", "hole punches", "laminated card corners", "barcode stripes"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Lucy, Tom and Max run through the open door of the Kids’ Club hut on the first day back, holding new club passes on lanyards",
      line: "Your club pass is ready! Fill four pages with stickers, then stick them all on your pass.", lineVi: "Thẻ thành viên của em đã sẵn sàng! Dán đầy bốn trang nhãn dán, rồi dán tất cả lên thẻ.", start: "Open my club pass", focus: "50% 45%" },
    guide: { name: "Lucy", image: img("guide-lucy"), alt: "Lucy waving, a club pass on a lanyard round her neck",
      hello: "Hi! I’m Lucy. Welcome back to the Kids’ Club! Every word you hear gives you a sticker for your pass.",
      helloVi: "Chào em! Mình là Lucy. Chào mừng em trở lại Câu lạc bộ Thiếu nhi! Mỗi từ em nghe sẽ cho em một nhãn dán để dán lên thẻ." },
    lessons,
    final: {
      intro: "Your club pass has twelve sticker spaces. Answer a question to stick each one on.",
      introVi: "Thẻ thành viên của em có mười hai ô dán. Trả lời đúng để dán từng nhãn vào thẻ.",
      summary: [
        { lesson: "Back at the Kids’ Club", lessonVi: "Trở lại Câu lạc bộ Thiếu nhi", cue: "What does Lucy usually do? What is she doing today?", cueVi: "Lucy thường làm gì? Hôm nay bạn ấy đang làm gì?", reply: "She usually paints pictures. Today she’s planting flowers.", replyVi: "Bạn ấy thường vẽ tranh. Hôm nay bạn ấy đang trồng hoa.", key: "he / she + verb + s · is + verb + ing", keyVi: "he / she + động từ thêm s · is + động từ thêm ing" },
        { lesson: "My summer", lessonVi: "Mùa hè của em", cue: "Where did you go in the summer?", cueVi: "Mùa hè bạn đã đi đâu?", reply: "I went to the beach. I made a sandcastle.", replyVi: "Mình đã đi biển. Mình đã xây lâu đài cát.", key: "verb + ed · go → went · Did you …?", keyVi: "động từ + ed · go → went · Did you …?" },
        { lesson: "This year", lessonVi: "Năm học này", cue: "What will you do this year?", cueVi: "Năm nay bạn sẽ làm gì?", reply: "I’ll join a club. I won’t watch TV.", replyVi: "Mình sẽ tham gia câu lạc bộ. Mình sẽ không xem TV.", key: "will + verb · won’t + verb", keyVi: "will + động từ · won’t + động từ" },
        { lesson: "Have you ever been …?", lessonVi: "Bạn đã bao giờ đến …?", cue: "Have you ever been to an island?", cueVi: "Bạn đã bao giờ đến một hòn đảo chưa?", reply: "Yes, I have. I’ve never been to a desert.", replyVi: "Rồi. Mình chưa bao giờ đến sa mạc.", key: "have + been to · has + been to · never", keyVi: "have + been to · has + been to · never" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("club-pass"),
    },
    collect: {
      lock: "stickers",
      items: collectWords.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} stickers on your pass", boardVi: "Đã dán {n}/{total} nhãn lên thẻ",
      got: "Stuck on! The {word} sticker is on your pass.", gotVi: "Đã dán nhãn: {vi}!",
      all: "Your club pass is full! You’re a Kids’ Club member again.", allVi: "Thẻ thành viên của em đã đầy! Em lại là thành viên Câu lạc bộ Thiếu nhi rồi.",
      some: "Keep going: more stickers to stick.", someVi: "Tiếp tục nào: còn vài nhãn nữa.",
      again: "Start a new pass", againVi: "Làm thẻ mới",
      how: "Answer the question. A right answer sticks the next sticker on your pass.",
      finish: "Your pass is full!", cheerAll: "Welcome back, member!", cheerSome: "Nice sticking!",
    },
    questions: QUESTIONS,
  };
})();
