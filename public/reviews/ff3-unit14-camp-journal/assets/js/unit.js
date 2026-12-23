/* Camp Journal, Family and Friends 3 Unit 14 “Did you have a good day?” (Student Book pages 112–117).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/camp.js.
   The story, song, chant, interview and listening text are our own practice texts (the book's texts are not copied).
   Every picture and icon under assets/img/ is a placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one snapshot card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const colors = { deep: "#515940", accent1: "#e2b436", accent2: "#5d6827", accent3: "#e58c6c", accent4: "#913089", paper: "#f6ead2", ink: "#2a1f18" };
  const YES = "[plain:Yes,] [who:I] [be:did].", NO = "[plain:No,] [who:I] [be:didn’t].";

  const story = {
    title: "Did you have a good day?", titleVi: "Hôm nay con có vui không?", right: ["Mum", "Max"],
    panels: [
      { image: img("story-1"), alt: "Mum meets Poppy at the school gate", lines: [
        ["Mum", "Hi, Poppy! Did you have a good day?", "Chào Poppy! Hôm nay con có vui không?"],
        ["Poppy", "Yes, I did! I had a great day.", "Dạ có! Hôm nay con vui lắm."]] },
      { image: img("story-2"), alt: "Poppy shows red and blue paint on her T-shirt", lines: [
        ["Poppy", "We painted big pictures.", "Chúng con vẽ tranh thật to."],
        ["Mum", "Did you wear your apron?", "Con có đeo tạp dề không?"],
        ["Poppy", "No, I didn’t. Look at my T-shirt!", "Dạ không. Mẹ nhìn áo con này!"]] },
      { image: img("story-3"), alt: "Poppy holds up a calculator on the walk home", lines: [
        ["Mum", "What did you do after lunch?", "Sau bữa trưa con làm gì?"],
        ["Poppy", "We did maths. I used my new calculator.", "Chúng con học toán. Con dùng máy tính mới."]] },
      { image: img("story-4"), alt: "Poppy opens a dictionary and points to a word", lines: [
        ["Mum", "Did you use your dictionary?", "Con có dùng từ điển không?"],
        ["Poppy", "Yes, I did. I found the word “camp”!", "Dạ có. Con tìm được từ “camp”!"]] },
      { image: img("story-5"), alt: "Mum looks in Poppy’s backpack and the lunchbox is not there", lines: [
        ["Mum", "Where is your lunchbox?", "Hộp cơm của con đâu?"],
        ["Poppy", "Oh no! It isn’t in my backpack!", "Ôi không! Nó không có trong ba lô của con!"]] },
      { image: img("story-6"), alt: "Max runs after Poppy with her lunchbox", lines: [
        ["Max", "Poppy! Wait! Here’s your lunchbox!", "Poppy! Chờ đã! Hộp cơm của cậu đây!"],
        ["Poppy", "Thank you, Max! Now it’s a very good day.", "Cảm ơn Max! Giờ thì hôm nay thật tuyệt."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 112) ---------- */
    {
      id: "1", title: "My school bag", titleVi: "Cặp sách của em", sub: "What did Poppy take to school?", subVi: "Poppy đã mang gì đến trường?",
      stop: img("cover-1"), page: 112, time: "8:00", cols: 4,
      words: [
        w("paint", "màu vẽ", "paint", "I used red paint.", "Mình đã dùng màu đỏ."),
        w("paintbrush", "cọ vẽ", "paintbrush", "Did you use a paintbrush?", "Bạn có dùng cọ vẽ không?"),
        w("calculator", "máy tính bỏ túi", "calculator", "I used a calculator in maths.", "Mình dùng máy tính trong giờ toán."),
        w("lunchbox", "hộp cơm trưa", "lunchbox", "I ate the food in my lunchbox.", "Mình đã ăn đồ trong hộp cơm."),
        w("dictionary", "từ điển", "dictionary", "I found a word in my dictionary.", "Mình tìm được một từ trong từ điển."),
        w("P.E. clothes", "quần áo thể dục", "pe-clothes", "I wore my P.E. clothes.", "Mình đã mặc quần áo thể dục."),
        w("backpack", "ba lô", "backpack", "My backpack was heavy.", "Ba lô của mình nặng."),
        w("apron", "tạp dề", "apron", "I didn’t wear an apron.", "Mình đã không đeo tạp dề."),
      ],
      grammar: { kind: "talk", title: "Talking after school", titleVi: "Trò chuyện sau giờ học", steps: [
        { step: "Step 1 · Ask · Hỏi thăm", title: "Ask about the day", titleVi: "Hỏi thăm một ngày", formula: "Did + you + have + a good day?",
          arrows: [["You had a good day.", "Did you have a good day?", "Muốn hỏi → đặt Did ở đầu."], ["had", "have", "Sau Did, dùng động từ nguyên mẫu."]],
          en: "Ask a friend about today.", vi: "Hỏi bạn hôm nay thế nào.", image: img("story-1"),
          examples: [["Did you have a good day?", "Hôm nay bạn có vui không?"], ["Yes, I did!", "Có!"]] },
        { step: "Step 2 · Tell · Kể lại", title: "Say what you did", titleVi: "Kể việc đã làm", formula: "We + painted + big pictures",
          arrows: [["paint", "painted", "Việc đã xảy ra → thêm -ed."], ["do", "did", "Một số động từ đổi hẳn: do → did."]],
          en: "Use the past to tell your news.", vi: "Dùng thì quá khứ để kể chuyện.", image: img("story-2"),
          examples: [["We painted big pictures.", "Chúng mình vẽ tranh thật to."], ["We did maths.", "Chúng mình học toán."]] },
        { step: "Step 3 · Oh no! · Ôi không!", title: "Something is missing", titleVi: "Thiếu mất đồ", formula: "Oh no! + It isn’t + in my backpack",
          arrows: [["It is in my bag.", "It isn’t in my bag.", "Không có → isn’t."]],
          en: "Say when something isn’t there.", vi: "Nói khi đồ vật không có ở đó.", image: img("story-5"),
          examples: [["Oh no! It isn’t in my backpack!", "Ôi không! Nó không có trong ba lô!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[be:Did]", "có … không"], ["[who:you]", "bạn"], ["[key:have]", "có"], ["[plain:a good day]?", "một ngày vui"]], vi: "Hôm nay bạn có vui không?" },
        { step: 1, image: img("story-1"), top: "Answer", line: "[plain:Yes,] [who:I] [be:did]!", vi: "Có!" },
        { step: 2, image: img("story-2"), top: "Tell", build: [["[who:We]", "chúng mình"], ["[key:painted]", "đã vẽ"], ["[plain:big pictures].", "những bức tranh to"]], vi: "Chúng mình vẽ tranh thật to." },
        { step: 2, image: img("story-3"), top: "After lunch", line: "[who:We] [key:did] [plain:maths].", vi: "Chúng mình học toán." },
        { step: 3, image: img("story-5"), top: "Oh no!", build: [["[who:It]", "nó"], ["[be:isn’t]", "không có"], ["[plain:in my backpack].", "trong ba lô của mình"]], vi: "Nó không có trong ba lô của mình." },
        { step: 1, image: img("story-6"), ask: { q: "[be:Did] [who:Poppy] [key:have] [plain:a good day]?", a: "[plain:Yes,] [who:she] [be:did]." }, vi: "Poppy có một ngày vui không?", aVi: "Có." },
        { step: 2, image: img("story-2"), ask: { q: "[ask:What] [be:did] [who:they] [key:paint]?", a: "[who:They] [key:painted] [plain:big pictures]." }, vi: "Các bạn đã vẽ gì?", aVi: "Các bạn vẽ tranh thật to." },
      ] },
      story,
      oops: { right: "Look after your things.", rightVi: "Hãy giữ gìn đồ của mình.", tip: "Check your backpack before you go home.", tipVi: "Kiểm tra ba lô trước khi về nhà." },
    },

    /* ---------- Lesson 2 · Grammar: Did you…? (page 113) ---------- */
    {
      id: "2", title: "Did you…?", titleVi: "Bạn đã… chưa?", sub: "Ask, then answer Yes, I did or No, I didn’t.", subVi: "Hỏi rồi trả lời Yes, I did hoặc No, I didn’t.",
      stop: img("cover-2"), page: 113, time: "10:00", cols: 3,
      words: [
        w("play football", "chơi bóng đá", "play-football", "Did you play football?", "Bạn có chơi bóng đá không?"),
        w("eat lunch", "ăn trưa", "eat-lunch", "Did you eat lunch at school?", "Bạn có ăn trưa ở trường không?"),
        w("read a book", "đọc sách", "read-book", "Did you read a book?", "Bạn có đọc sách không?"),
        w("draw a picture", "vẽ một bức tranh", "draw-picture", "Did you draw a picture?", "Bạn có vẽ tranh không?"),
        w("do maths", "làm toán", "do-maths", "Did you do maths?", "Bạn có làm toán không?"),
        w("ride a bike", "đạp xe", "ride-bike", "Did you ride a bike?", "Bạn có đạp xe không?"),
      ],
      grammar: { title: "Past questions with Did", titleVi: "Câu hỏi quá khứ với Did", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Did comes first", titleVi: "Did đứng đầu câu", formula: "Did + you + verb + …?",
          arrows: [["You played football.", "Did you play football?", "Muốn hỏi → đặt Did ở đầu."], ["played", "play", "Sau Did, động từ trở về nguyên mẫu (bỏ -ed)."]],
          en: "After Did, use the base verb.", vi: "Sau Did, dùng động từ nguyên mẫu.", image: img("play-football"),
          examples: [["Did you play football?", "Bạn có chơi bóng đá không?"], ["Did you read a book?", "Bạn có đọc sách không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Short answers", titleVi: "Câu trả lời ngắn", formula: "Yes, I did. / No, I didn’t.",
          arrows: [["Yes, I played.", "Yes, I did.", "Trả lời ngắn → dùng did thay cho động từ."], ["did not", "didn’t", "Nói gọn lại thành didn’t."]],
          en: "Answer with did or didn’t.", vi: "Trả lời bằng did hoặc didn’t.", image: img("read-book"),
          examples: [["Yes, I did.", "Có."], ["No, I didn’t.", "Không."]] },
        { step: "Step 3 · He, she · Bạn ấy", title: "Ask about a friend", titleVi: "Hỏi về bạn khác", formula: "Did + he / she + verb + …?",
          arrows: [["you", "he / she", "Hỏi về người khác → đổi người."], ["Did", "Did", "He, she vẫn dùng Did (không phải Does)."]],
          en: "Did stays the same for everyone.", vi: "Did giống nhau cho mọi người.", image: img("ride-bike"),
          examples: [["Did she ride a bike?", "Bạn ấy (nữ) có đạp xe không?"], ["Yes, she did.", "Có."]] },
      ], slides: [
        { step: 1, image: img("play-football"), top: "Ask", build: [["[be:Did]", "có … không"], ["[who:you]", "bạn"], ["[key:play]", "chơi"], ["[plain:football]?", "bóng đá"]], vi: "Bạn có chơi bóng đá không?" },
        { step: 1, image: img("play-football"), top: "Base verb", bad: "Did you played football?", line: "[be:Did] [who:you] [key:play] [plain:football]?", vi: "Sau Did không thêm -ed." },
        { step: 2, image: img("read-book"), top: "Yes", build: [["[plain:Yes,]", "vâng"], ["[who:I]", "mình"], ["[be:did].", "có"]], vi: "Có, mình có." },
        { step: 2, image: img("eat-lunch"), top: "No", build: [["[plain:No,]", "không"], ["[who:I]", "mình"], ["[be:didn’t].", "không"]], vi: "Không, mình không." },
        { step: 2, pair: ["didn’t", "did not"], vi: "didn’t là cách viết ngắn của did not", say: "didn’t. did not." },
        { step: 3, image: img("ride-bike"), top: "She", build: [["[be:Did]", "có … không"], ["[who:she]", "bạn ấy"], ["[key:ride]", "đạp"], ["[plain:a bike]?", "xe đạp"]], vi: "Bạn ấy có đạp xe không?" },
        { step: 1, image: img("draw-picture"), ask: { q: "[be:Did] [who:you] [key:draw] [plain:a picture]?", a: YES }, vi: "Bạn có vẽ tranh không?", aVi: "Có." },
        { step: 2, image: img("do-maths"), ask: { q: "[be:Did] [who:you] [key:do] [plain:maths]?", a: NO }, vi: "Bạn có làm toán không?", aVi: "Không." },
        { step: 3, image: img("eat-lunch"), ask: { q: "[be:Did] [who:he] [key:eat] [plain:lunch]?", a: "[plain:Yes,] [who:he] [be:did]." }, vi: "Bạn ấy (nam) có ăn trưa không?", aVi: "Có." },
      ] },
      builder: {
        how: "Pick an action and Yes or No. Then tap a sentence to hear it.", howVi: "Chọn một việc và Yes hoặc No. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick an action", labelVi: "Chọn một việc", options: [{ label: "play football", image: img("play-football") }, { label: "eat lunch", image: img("eat-lunch") }, { label: "read a book", image: img("read-book") }, { label: "draw a picture", image: img("draw-picture") }, { label: "ride a bike", image: img("ride-bike") }] },
          { label: "Yes or No?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["play", "football", "chơi bóng đá"], ["eat", "lunch", "ăn trưa"], ["read", "a book", "đọc sách"], ["draw", "a picture", "vẽ tranh"], ["ride", "a bike", "đạp xe"]].flatMap(([v, o, vn], i) => [
          { pick: [i, 0], q: `[be:Did] [who:you] [key:${v}] [plain:${o}]?`, a: YES, qVi: `Bạn có ${vn} không?`, aVi: "Có." },
          { pick: [i, 1], q: `[be:Did] [who:you] [key:${v}] [plain:${o}]?`, a: NO, qVi: `Bạn có ${vn} không?`, aVi: "Không." }]),
        legend: [["be", "Did / didn’t"], ["who", "person"], ["key", "action"], ["plain", "the rest"]],
      },
      oops: { wrong: "Did you played football?", right: "Did you play football?", tip: "After Did, no -ed.", tipVi: "Sau Did, không thêm -ed." },
    },

    /* ---------- Lesson 3 · Grammar and song: What, where, when (page 114) ---------- */
    {
      id: "3", title: "Tell me more", titleVi: "Kể thêm đi", sub: "What, where and when did you…?", subVi: "Bạn đã làm gì, ở đâu, khi nào?",
      stop: img("cover-3"), page: 114, time: "12:00", cols: 3,
      words: [
        w("in the art room", "ở phòng mỹ thuật", "art-room", "I painted in the art room.", "Mình vẽ trong phòng mỹ thuật.", { scene: true }),
        w("in the library", "ở thư viện", "library", "I read a book in the library.", "Mình đọc sách trong thư viện.", { scene: true }),
        w("in the playground", "ở sân chơi", "playground", "We played in the playground.", "Chúng mình chơi ở sân.", { scene: true }),
        w("in the morning", "vào buổi sáng", "morning", "I painted in the morning.", "Mình vẽ vào buổi sáng.", { scene: true }),
        w("at lunchtime", "vào giờ ăn trưa", "lunchtime", "I read a book at lunchtime.", "Mình đọc sách vào giờ ăn trưa.", { scene: true }),
        w("in the afternoon", "vào buổi chiều", "afternoon", "We played in the afternoon.", "Chúng mình chơi vào buổi chiều.", { scene: true }),
      ],
      grammar: { title: "Wh- questions with did", titleVi: "Câu hỏi What, Where, When với did", steps: [
        { step: "Step 1 · What? · Cái gì?", title: "Ask what", titleVi: "Hỏi làm gì", formula: "What + did + you + do?",
          arrows: [["Did you paint?", "What did you do?", "Muốn biết việc gì → What đứng đầu."], ["I paint.", "I painted.", "Trả lời bằng thì quá khứ."]],
          en: "What asks about the thing you did.", vi: "What hỏi về việc em đã làm.", image: img("art-room"),
          examples: [["What did you do?", "Bạn đã làm gì?"], ["I painted a picture.", "Mình đã vẽ một bức tranh."]] },
        { step: "Step 2 · Where? · Ở đâu?", title: "Ask where", titleVi: "Hỏi ở đâu", formula: "Where + did + you + verb?",
          arrows: [["What", "Where", "Muốn biết nơi chốn → dùng Where."], ["a place", "In the library.", "Trả lời bằng một nơi."]],
          en: "Where asks about a place.", vi: "Where hỏi về nơi chốn.", image: img("library"),
          examples: [["Where did you read?", "Bạn đã đọc ở đâu?"], ["In the library.", "Ở thư viện."]] },
        { step: "Step 3 · When? · Khi nào?", title: "Ask when", titleVi: "Hỏi khi nào", formula: "When + did + you + verb?",
          arrows: [["Where", "When", "Muốn biết thời gian → dùng When."], ["a time", "In the afternoon.", "Trả lời bằng một thời điểm."]],
          en: "When asks about a time.", vi: "When hỏi về thời gian.", image: img("afternoon"),
          examples: [["When did you play?", "Bạn đã chơi khi nào?"], ["In the afternoon.", "Vào buổi chiều."]] },
      ], slides: [
        { step: 1, image: img("art-room"), top: "What?", build: [["[ask:What]", "cái gì"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:do]?", "làm"]], vi: "Bạn đã làm gì?" },
        { step: 1, image: img("art-room"), top: "Answer", line: "[who:I] [key:painted] [plain:a picture].", vi: "Mình đã vẽ một bức tranh." },
        { step: 2, image: img("library"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:read]?", "đọc"]], vi: "Bạn đã đọc ở đâu?" },
        { step: 2, image: img("library"), top: "A place", line: "[plain:In the library].", vi: "Ở thư viện." },
        { step: 3, image: img("afternoon"), top: "When?", build: [["[ask:When]", "khi nào"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:play]?", "chơi"]], vi: "Bạn đã chơi khi nào?" },
        { step: 3, image: img("afternoon"), top: "A time", line: "[plain:In the afternoon].", vi: "Vào buổi chiều." },
        { step: 1, image: img("playground"), ask: { q: "[ask:What] [be:did] [who:you] [key:do] [plain:in the playground]?", a: "[who:I] [key:played] [plain:football]." }, vi: "Bạn làm gì ở sân chơi?", aVi: "Mình chơi bóng đá." },
        { step: 2, image: img("art-room"), ask: { q: "[ask:Where] [be:did] [who:you] [key:paint]?", a: "[plain:In the art room]." }, vi: "Bạn vẽ ở đâu?", aVi: "Ở phòng mỹ thuật." },
        { step: 3, image: img("lunchtime"), ask: { q: "[ask:When] [be:did] [who:you] [key:read]?", a: "[plain:At lunchtime]." }, vi: "Bạn đọc khi nào?", aVi: "Vào giờ ăn trưa." },
      ] },
      builder: {
        how: "Pick a memory and a question word. Then tap a sentence to hear it.", howVi: "Chọn một kỷ niệm và một từ để hỏi. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a memory", labelVi: "Chọn kỷ niệm", options: [{ label: "painting", image: img("art-room") }, { label: "reading", image: img("library") }, { label: "playing", image: img("playground") }] },
          { label: "Pick a question", labelVi: "Chọn từ hỏi", options: [{ label: "What" }, { label: "Where" }, { label: "When" }] },
        ],
        rows: [
          ["paint", "I painted a picture.", "In the art room.", "In the morning.", "vẽ", "Mình vẽ một bức tranh.", "Ở phòng mỹ thuật.", "Vào buổi sáng.", "in the morning"],
          ["read", "I read a book.", "In the library.", "At lunchtime.", "đọc", "Mình đọc một quyển sách.", "Ở thư viện.", "Vào giờ ăn trưa.", "at lunchtime"],
          ["play", "I played football.", "In the playground.", "In the afternoon.", "chơi", "Mình chơi bóng đá.", "Ở sân chơi.", "Vào buổi chiều.", "in the afternoon"],
        ].flatMap(([v, a1, a2, a3, vn, a1v, a2v, a3v, time], i) => [
          { pick: [i, 0], q: `[ask:What] [be:did] [who:you] [key:do] [plain:${time}]?`, a: `[plain:${a1.slice(0, -1)}].`, qVi: "Bạn đã làm gì?", aVi: a1v },
          { pick: [i, 1], q: `[ask:Where] [be:did] [who:you] [key:${v}]?`, a: `[plain:${a2.slice(0, -1)}].`, qVi: `Bạn ${vn} ở đâu?`, aVi: a2v },
          { pick: [i, 2], q: `[ask:When] [be:did] [who:you] [key:${v}]?`, a: `[plain:${a3.slice(0, -1)}].`, qVi: `Bạn ${vn} khi nào?`, aVi: a3v }]),
        legend: [["ask", "question word"], ["be", "did"], ["who", "person"], ["key", "action"], ["plain", "the rest"]],
      },
      song: { title: "Did you have a good day?", titleVi: "Hôm nay bạn có vui không?", page: 114, image: img("song"),
        note: "Listen, then sing. Tap did every time you hear it.", noteVi: "Nghe rồi hát. Chạm vào did mỗi khi em nghe thấy.",
        listenFor: ["did", "what", "where", "when"],
        verses: [
          [["Did you have a good day?", "Hôm nay bạn có vui không?"], ["Yes, I did! Yes, I did!", "Có chứ! Có chứ!"], ["What did you do this morning?", "Sáng nay bạn làm gì?"], ["I painted with my brush.", "Mình vẽ bằng cọ."]],
          [["Where did you read your story?", "Bạn đọc truyện ở đâu?"], ["In the library, on a chair.", "Ở thư viện, trên ghế."], ["When did you play with your friends?", "Bạn chơi với bạn bè khi nào?"], ["In the afternoon, out there!", "Buổi chiều, ở ngoài kia!"]],
          [["Did you have a good day?", "Hôm nay bạn có vui không?"], ["Yes, I did! Yes, I did!", "Có chứ! Có chứ!"], ["I had a good, good day,", "Mình có một ngày thật vui,"], ["and now I’m going to bed!", "giờ mình đi ngủ đây!"]],
        ],
        source: "Our own practice song. The book’s song is on page 114.", sourceVi: "Bài hát luyện tập do trung tâm soạn. Bài hát trong sách ở trang 114." },
      oops: { wrong: "What you did?", right: "What did you do?", tip: "Put did after the question word.", tipVi: "Đặt did ngay sau từ để hỏi." },
    },

    /* ---------- Lesson 4 · Phonics: long u (page 115) ---------- */
    {
      id: "4", title: "Moon boots", titleVi: "Đôi ủng mặt trăng", sub: "One long sound, three spellings.", subVi: "Một âm u dài, ba cách viết.",
      stop: img("cover-4"), page: 115, time: "2:00", cols: 3,
      words: [
        w("moon", "mặt trăng", "moon", "I can see the moon.", "Mình nhìn thấy mặt trăng.", { tag: "oo" }),
        w("boot", "chiếc ủng", "boot", "Where is my boot?", "Chiếc ủng của mình đâu?", { tag: "oo" }),
        w("blue", "màu xanh dương", "blue", "My boot is blue.", "Ủng của mình màu xanh.", { tag: "ue" }),
        w("glue", "keo dán", "glue", "I used glue for my collage.", "Mình dùng keo để làm tranh cắt dán.", { tag: "ue" }),
        w("tune", "giai điệu", "tune", "I know this tune.", "Mình biết giai điệu này.", { tag: "u-e" }),
        w("tube", "cái tuýp", "tube", "The paint is in a tube.", "Màu vẽ ở trong tuýp.", { tag: "u-e" }),
      ],
      grammar: { title: "Long u: oo, ue, u_e", titleVi: "Âm u dài: oo, ue, u_e", steps: [
        { step: "Step 1 · oo · Hai chữ o", title: "oo says /uː/", titleVi: "oo đọc là u dài", formula: "m + oo + n → moon",
          arrows: [["m + oo + n", "moon", "Ghép âm: m, u dài, n."], ["b + oo + t", "boot", "oo ở giữa từ đọc u dài."]],
          en: "Two o letters can say a long u.", vi: "Hai chữ o có thể đọc thành u dài.", images: [img("moon"), img("boot")],
          examples: [["moon", "mặt trăng"], ["boot", "chiếc ủng"]] },
        { step: "Step 2 · ue · u và e", title: "ue says /uː/", titleVi: "ue đọc là u dài", formula: "bl + ue → blue",
          arrows: [["bl + ue", "blue", "ue ở cuối từ đọc u dài."], ["gl + ue", "glue", "Đổi bl thành gl → glue."]],
          en: "ue often comes at the end.", vi: "ue thường đứng cuối từ.", images: [img("blue"), img("glue")],
          examples: [["blue", "màu xanh dương"], ["glue", "keo dán"]] },
        { step: "Step 3 · u_e · Chữ e câm", title: "u_e says /uː/", titleVi: "u_e đọc là u dài", formula: "t + u + n + e → tune",
          arrows: [["tun", "tune", "Thêm e câm ở cuối → u đọc dài."], ["tub", "tube", "Chữ e không đọc."]],
          en: "The e at the end is silent.", vi: "Chữ e ở cuối không phát âm.", images: [img("tune"), img("tube")],
          examples: [["tune", "giai điệu"], ["tube", "cái tuýp"]] },
      ], slides: [
        { step: 1, image: img("moon"), top: "oo", build: [["[plain:m]", "âm mờ"], ["[key:oo]", "u dài"], ["[plain:n]", "âm nờ"]], vi: "moon: mặt trăng", say: "moon" },
        { step: 1, image: img("boot"), top: "oo", line: "[plain:b] [key:oo] [plain:t] → [plain:boot]", vi: "boot: chiếc ủng", say: "boot" },
        { step: 2, image: img("blue"), top: "ue", line: "[plain:bl] [key:ue] → [plain:blue]", vi: "blue: màu xanh dương", say: "blue" },
        { step: 2, image: img("glue"), top: "ue", line: "[plain:gl] [key:ue] → [plain:glue]", vi: "glue: keo dán", say: "glue" },
        { step: 3, image: img("tune"), top: "u_e", line: "[plain:t] [key:u] [plain:n] [key:e] → [plain:tune]", vi: "tune: giai điệu", say: "tune" },
        { step: 3, image: img("tube"), top: "u_e", line: "[plain:t] [key:u] [plain:b] [key:e] → [plain:tube]", vi: "tube: cái tuýp", say: "tube" },
        { step: 1, image: img("moon"), ask: { q: "[plain:m] [ask:__] [plain:n]", a: "[plain:m] [key:oo] [plain:n]" }, vi: "Điền chữ còn thiếu.", aVi: "oo: moon", say: "moon" },
        { step: 2, image: img("glue"), ask: { q: "[plain:gl] [ask:__]", a: "[plain:gl] [key:ue]" }, vi: "Điền chữ còn thiếu.", aVi: "ue: glue", say: "glue" },
        { step: 3, image: img("tube"), ask: { q: "[plain:t] [ask:__] [plain:b] [key:e]", a: "[plain:t] [key:u] [plain:b] [key:e]" }, vi: "Điền chữ còn thiếu.", aVi: "u: tube", say: "tube" },
      ] },
      chant: { title: "Blue boots on the moon", titleVi: "Ủng xanh trên mặt trăng", image: img("chant"), note: "Clap on every long u.", noteVi: "Vỗ tay mỗi khi có âm u dài.",
        lines: [["Blue boot, blue boot,", "Ủng xanh, ủng xanh,"], ["dancing to a tune.", "nhảy theo giai điệu."], ["Glue and a tube,", "Keo và cái tuýp,"], ["we’re going to the moon!", "mình bay lên mặt trăng!"]],
        sounds: ["blue", "boot", "tune", "glue", "tube", "moon"], source: "Our own practice chant. The book’s page is 115.", sourceVi: "Bài đọc nhịp do trung tâm soạn. Trang sách: 115." },
      oops: { right: "oo, ue and u_e can all say /uː/.", rightVi: "oo, ue và u_e đều có thể đọc là u dài.", tip: "Say moon, blue, tune.", tipVi: "Hãy đọc moon, blue, tune." },
    },

    /* ---------- Lesson 5 · Reading: a camping interview (page 116) ---------- */
    {
      id: "5", title: "The camping interview", titleVi: "Phỏng vấn đi cắm trại", sub: "Ben went camping. What did he take?", subVi: "Ben đi cắm trại. Bạn ấy đã mang gì?",
      stop: img("cover-5"), page: 116, time: "4:00", cols: 3,
      words: [
        w("tent", "cái lều", "tent", "We slept in a tent.", "Chúng mình ngủ trong lều."),
        w("sleeping bag", "túi ngủ", "sleeping-bag", "My sleeping bag was warm.", "Túi ngủ của mình ấm."),
        w("frying pan", "cái chảo", "frying-pan", "Dad cooked eggs in a frying pan.", "Bố rán trứng trong chảo."),
        w("matches", "que diêm", "matches", "Dad used matches to light the fire.", "Bố dùng diêm để nhóm lửa."),
        w("rope", "dây thừng", "rope", "We tied the tent with a rope.", "Chúng mình buộc lều bằng dây."),
        w("flashlight", "đèn pin", "flashlight", "I used my flashlight at night.", "Mình dùng đèn pin vào ban đêm."),
      ],
      grammar: { title: "Camping questions", titleVi: "Câu hỏi đi cắm trại", steps: [
        { step: "Step 1 · Where? · Ở đâu?", title: "Where did you put it?", titleVi: "Bạn đặt nó ở đâu?", formula: "Where + did + you + put + the tent?",
          arrows: [["We put the tent near the river.", "Where did you put the tent?", "Muốn hỏi nơi chốn → Where + did."], ["near the river", "Where", "Phần cần hỏi biến thành Where, đứng đầu."]],
          en: "Ask where with Where did you…?", vi: "Hỏi nơi chốn bằng Where did you…?", image: img("read-2"),
          examples: [["Where did you put the tent?", "Bạn đã đặt lều ở đâu?"], ["We put it near the river.", "Chúng mình đặt gần sông."]] },
        { step: "Step 2 · Past · Quá khứ", title: "Some verbs change", titleVi: "Vài động từ đổi hẳn", formula: "We + took / ate / slept + …",
          arrows: [["take", "took", "Không thêm -ed, đổi cả từ."], ["eat", "ate", "Học thuộc từng từ."], ["sleep", "slept", "Bỏ một e, thêm t."]],
          en: "Learn these past words by heart.", vi: "Học thuộc các từ quá khứ này.", image: img("read-1"),
          examples: [["We took a big tent.", "Chúng mình mang một cái lều to."], ["We ate eggs.", "Chúng mình ăn trứng."]] },
        { step: "Step 3 · No · Không", title: "Say what you didn’t do", titleVi: "Nói việc đã không làm", formula: "I + didn’t + verb",
          arrows: [["I touched.", "I didn’t touch.", "Thêm didn’t, bỏ -ed."], ["I slept well.", "I didn’t sleep well.", "slept → sleep sau didn’t."]],
          en: "After didn’t, use the base verb.", vi: "Sau didn’t, dùng động từ nguyên mẫu.", image: img("read-4"),
          examples: [["I didn’t touch the matches.", "Mình không chạm vào diêm."], ["No, I didn’t!", "Không!"]] },
      ], slides: [
        { step: 1, image: img("read-2"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:put]", "đặt"], ["[plain:the tent]?", "cái lều"]], vi: "Bạn đã đặt lều ở đâu?" },
        { step: 1, image: img("read-2"), top: "Answer", line: "[who:We] [key:put] [plain:it near the river].", vi: "Chúng mình đặt nó gần sông." },
        { step: 2, image: img("read-1"), top: "take", pair: ["take", "took"], mark: "→", vi: "mang → đã mang", say: "take. took." },
        { step: 2, image: img("read-3"), top: "eat", pair: ["eat", "ate"], mark: "→", vi: "ăn → đã ăn", say: "eat. ate." },
        { step: 2, image: img("read-4"), top: "sleep", pair: ["sleep", "slept"], mark: "→", vi: "ngủ → đã ngủ", say: "sleep. slept." },
        { step: 3, image: img("matches"), top: "Didn’t", build: [["[who:I]", "mình"], ["[be:didn’t]", "đã không"], ["[key:touch]", "chạm vào"], ["[plain:the matches].", "que diêm"]], vi: "Mình không chạm vào diêm." },
        { step: 1, image: img("read-2"), ask: { q: "[ask:Where] [be:did] [who:they] [key:put] [plain:the tent]?", a: "[who:They] [key:put] [plain:it near the river]." }, vi: "Họ đặt lều ở đâu?", aVi: "Gần sông." },
        { step: 2, image: img("frying-pan"), ask: { q: "[ask:What] [be:did] [who:Dad] [key:cook]?", a: "[who:He] [key:cooked] [plain:eggs]." }, vi: "Bố nấu món gì?", aVi: "Bố rán trứng." },
        { step: 3, image: img("flashlight"), ask: { q: "[be:Did] [who:Ben] [key:sleep] [plain:well]?", a: "[plain:No,] [who:he] [be:didn’t]." }, vi: "Ben ngủ có ngon không?", aVi: "Không." },
      ] },
      reading: { title: "School News: Ben goes camping", titleVi: "Báo trường: Ben đi cắm trại", topic: "What do you take when you go camping?", topicVi: "Đi cắm trại em mang theo gì?",
        ideas: [["tent", img("tent")], ["rope", img("rope")], ["flashlight", img("flashlight")], ["frying pan", img("frying-pan")]],
        paras: [
          { image: img("read-1"), q: "Did you go camping at the weekend?", qVi: "Cuối tuần bạn có đi cắm trại không?", en: "Yes, I did. I went with my family. We took a big tent, two sleeping bags and a rope.", vi: "Có. Mình đi cùng gia đình. Nhà mình mang một cái lều to, hai túi ngủ và một sợi dây." },
          { image: img("read-2"), q: "Where did you put the tent?", qVi: "Bạn đặt lều ở đâu?", en: "We put it near the river, under a tall tree.", vi: "Nhà mình đặt gần sông, dưới một cái cây cao." },
          { image: img("read-3"), q: "What did you eat?", qVi: "Bạn ăn gì?", en: "Dad cooked eggs in a frying pan. He lit the fire with matches. I didn’t touch the matches.", vi: "Bố rán trứng trong chảo. Bố nhóm lửa bằng diêm. Mình không chạm vào diêm." },
          { image: img("read-4"), q: "Did you sleep well?", qVi: "Bạn ngủ có ngon không?", en: "No, I didn’t! I heard a noise at night. I used my flashlight. It was only a frog!", vi: "Không! Mình nghe tiếng động trong đêm. Mình bật đèn pin. Hoá ra chỉ là một chú ếch!" },
        ],
        check: [["Ben went camping with his school.", false, "I went with my family."], ["They put the tent near the river.", true, "We put it near the river, under a tall tree."], ["Ben touched the matches.", false, "I didn’t touch the matches."], ["A frog made a noise.", true, "It was only a frog!"]],
        source: "Our own practice interview. The book’s reading is on page 116.", sourceVi: "Bài phỏng vấn luyện tập do trung tâm soạn. Bài đọc trong sách ở trang 116." },
      oops: { right: "Only grown-ups use matches.", rightVi: "Chỉ người lớn mới dùng diêm.", tip: "Stay safe at camp.", tipVi: "Giữ an toàn khi đi cắm trại." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 117) ---------- */
    {
      id: "6", title: "First, then, next", titleVi: "Đầu tiên, sau đó, tiếp theo", sub: "Put the day in order and write about yours.", subVi: "Sắp xếp một ngày theo thứ tự rồi viết về ngày của em.",
      stop: img("cover-6"), page: 117, time: "7:00", cols: 3,
      words: [
        w("first", "đầu tiên", "ev-tent", "First, we put up the tent.", "Đầu tiên, chúng mình dựng lều.", { scene: true }),
        w("then", "sau đó", "ev-fire", "Then, Dad made a fire.", "Sau đó, bố nhóm lửa.", { scene: true }),
        w("next", "tiếp theo", "ev-cook", "Next, we cooked sausages.", "Tiếp theo, chúng mình nướng xúc xích.", { scene: true }),
        w("after that", "sau đó nữa", "ev-songs", "After that, we sang songs.", "Sau đó nữa, chúng mình hát.", { scene: true }),
        w("finally", "cuối cùng", "ev-sleep", "Finally, we went to sleep.", "Cuối cùng, chúng mình đi ngủ.", { scene: true }),
      ],
      grammar: { title: "Say what happened in order", titleVi: "Kể theo thứ tự", steps: [
        { step: "Step 1 · Start · Bắt đầu", title: "Start with First", titleVi: "Mở đầu bằng First", formula: "First, + we + verb (past)",
          arrows: [["We put up the tent.", "First, we put up the tent.", "Việc đầu tiên → thêm First, ở đầu."]],
          en: "First tells the start.", vi: "First cho biết việc đầu tiên.", image: img("ev-tent"),
          examples: [["First, we put up the tent.", "Đầu tiên, chúng mình dựng lều."]] },
        { step: "Step 2 · Middle · Ở giữa", title: "Then, Next, After that", titleVi: "Rồi, tiếp theo, sau đó", formula: "Then / Next / After that, + we + verb (past)",
          arrows: [["We made a fire.", "Then, we made a fire.", "Việc tiếp theo → Then."], ["Then", "After that", "Đổi từ cho câu chuyện hay hơn."]],
          en: "Use them for the middle.", vi: "Dùng cho các việc ở giữa.", image: img("ev-cook"),
          examples: [["Then, Dad made a fire.", "Sau đó, bố nhóm lửa."], ["Next, we cooked sausages.", "Tiếp theo, chúng mình nướng xúc xích."]] },
        { step: "Step 3 · End · Kết thúc", title: "End with Finally", titleVi: "Kết thúc bằng Finally", formula: "Finally, + we + verb (past)",
          arrows: [["We went to sleep.", "Finally, we went to sleep.", "Việc cuối cùng → Finally."]],
          en: "Finally tells the end.", vi: "Finally cho biết việc cuối cùng.", image: img("ev-sleep"),
          examples: [["Finally, we went to sleep.", "Cuối cùng, chúng mình đi ngủ."]] },
      ], slides: [
        { step: 1, image: img("ev-tent"), top: "First", build: [["[ask:First,]", "đầu tiên"], ["[who:we]", "chúng mình"], ["[key:put up]", "dựng"], ["[plain:the tent].", "cái lều"]], vi: "Đầu tiên, chúng mình dựng lều." },
        { step: 2, image: img("ev-fire"), top: "Then", line: "[ask:Then,] [who:Dad] [key:made] [plain:a fire].", vi: "Sau đó, bố nhóm lửa." },
        { step: 2, image: img("ev-cook"), top: "Next", line: "[ask:Next,] [who:we] [key:cooked] [plain:sausages].", vi: "Tiếp theo, chúng mình nướng xúc xích." },
        { step: 2, image: img("ev-songs"), top: "After that", line: "[ask:After that,] [who:we] [key:sang] [plain:songs].", vi: "Sau đó nữa, chúng mình hát." },
        { step: 3, image: img("ev-sleep"), top: "Finally", build: [["[ask:Finally,]", "cuối cùng"], ["[who:we]", "chúng mình"], ["[key:went]", "đi"], ["[plain:to sleep].", "ngủ"]], vi: "Cuối cùng, chúng mình đi ngủ." },
        { step: 1, image: img("ev-tent"), ask: { q: "[ask:What] [be:did] [who:they] [key:do] [plain:first]?", a: "[who:They] [key:put up] [plain:the tent]." }, vi: "Đầu tiên họ làm gì?", aVi: "Họ dựng lều." },
        { step: 2, image: img("ev-songs"), ask: { q: "[ask:What] [be:did] [who:they] [key:do] [plain:after that]?", a: "[who:They] [key:sang] [plain:songs]." }, vi: "Sau đó nữa họ làm gì?", aVi: "Họ hát." },
        { step: 3, image: img("ev-sleep"), ask: { q: "[ask:What] [be:did] [who:they] [key:do] [plain:finally]?", a: "[who:They] [key:went] [plain:to sleep]." }, vi: "Cuối cùng họ làm gì?", aVi: "Họ đi ngủ." },
      ] },
      listening: { title: "Sam’s week", titleVi: "Một tuần của Sam", image: img("sam"), intro: "Listen to Sam. What did he do on each day?", introVi: "Nghe Sam kể. Mỗi ngày bạn ấy làm gì?",
        days: [["Monday", "Thứ Hai", "On Monday, I did P.E.", img("week-pe"), "P.E."], ["Tuesday", "Thứ Ba", "On Tuesday, I painted a picture.", img("week-paint"), "painting"],
          ["Wednesday", "Thứ Tư", "On Wednesday, I went to the library.", img("week-library"), "library"], ["Thursday", "Thứ Năm", "On Thursday, I played football.", img("week-football"), "football"]],
        source: "Our own practice listening. The book’s page is 117.", sourceVi: "Bài nghe luyện tập do trung tâm soạn. Trang sách: 117." },
      writing: { title: "My school day", titleVi: "Một ngày ở trường của em", image: img("school-day"), how: "Pick a picture for each line. Then copy your sentences in your notebook.", howVi: "Chọn một việc cho mỗi dòng. Rồi chép các câu vào vở.",
        lines: [["First,", "Đầu tiên,", ["I read a book.", "I did maths.", "I painted a picture."]], ["Then,", "Sau đó,", ["I ate lunch.", "I drew a picture.", "I did P.E."]], ["After that,", "Sau đó nữa,", ["I played football.", "I read a book.", "I sang a song."]], ["Finally,", "Cuối cùng,", ["I went home.", "I had a good day."]]],
        art: "Art: make a collage of your day. Use photos, paper and glue.", artVi: "Mỹ thuật: làm tranh cắt dán về một ngày của em bằng ảnh, giấy và keo." },
      oops: { right: "First, then, next, after that, finally.", rightVi: "Đầu tiên, sau đó, tiếp theo, sau đó nữa, cuối cùng.", tip: "Put these words at the start of a sentence.", tipVi: "Đặt các từ này ở đầu câu." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const add = (lesson, mode, prompt, answer, extra = {}) => { const n = Q.filter((q) => q.lesson === lesson).length + 1; Q.push({ id: `${lesson === "mix" ? "mix" : `l${lesson}`}-${String(n).padStart(2, "0")}`, lesson, mode, prompt, answer, ...extra }); };
  const mc = (l, p, a, others, image, hint) => add(l, "mc", p, a, { options: [a, ...others], ...(image ? { image: img(image) } : {}), ...(hint ? { hint } : {}) });
  const tf = (l, p, a, image) => add(l, "tf", `True or False: ${p}`, a ? "True" : "False", image ? { image: img(image) } : {});
  const blank = (l, p, a, image, accept) => add(l, "blank", p, a, { ...(image ? { image: img(image) } : {}), ...(accept ? { accept } : {}) });
  const sc = (l, s) => add(l, "scramble", "Put the words in order.", s, { words: s.split(" ") });

  mc("1", "You paint with this. It has soft hair.", "paintbrush", ["calculator", "dictionary"], "paintbrush");
  mc("1", "You use this to find a word.", "dictionary", ["apron", "lunchbox"], "dictionary");
  mc("1", "Your food is in this.", "lunchbox", ["backpack", "paint"], "lunchbox");
  mc("1", "You wear this when you paint.", "apron", ["calculator", "paint"], "apron");
  mc("1", "You use this in maths.", "calculator", ["paintbrush", "apron"], "calculator");
  mc("1", "You wear these for sport.", "P.E. clothes", ["a backpack", "a dictionary"], "pe-clothes");
  tf("1", "Poppy wore her apron.", false, "story-2");
  tf("1", "Poppy used her new calculator.", true, "story-3");
  tf("1", "Max had Poppy’s lunchbox.", true, "story-6");
  blank("1", "I put my books in my ___. (ba lô)", "backpack", "backpack");
  blank("1", "Did you have a good day? Yes, I ___.", "did", "story-1");
  sc("1", "Did you have a good day?");

  mc("2", "___ you play football?", "Did", ["Do you did", "Was"], "play-football", "The past question word.");
  mc("2", "Did you ___ a book?", "read", ["reads", "reading"], "read-book");
  mc("2", "Did she draw a picture? Yes, ___.", "she did", ["she does", "she was"], "draw-picture");
  mc("2", "Did you ride a bike? No, ___.", "I didn’t", ["I don’t", "I not"], "ride-bike");
  mc("2", "Did he ___ lunch?", "eat", ["ate", "eating"], "eat-lunch");
  tf("2", "“Did you played football?” is correct.", false);
  tf("2", "“No, I didn’t.” is a short answer.", true);
  blank("2", "Did you do maths? Yes, I ___.", "did", "do-maths");
  blank("2", "Did you see Tom? No, I ___.", "didn’t", "story-1", ["didn’t", "didn't", "did not"]);
  sc("2", "Did you play football?");
  sc("2", "Did she ride a bike?");
  sc("2", "No, I didn’t.");

  mc("3", "___ did you paint? In the art room.", "Where", ["What", "When"], "art-room");
  mc("3", "___ did you read? At lunchtime.", "When", ["What", "Where"], "lunchtime");
  mc("3", "___ did you do? I played football.", "What", ["Where", "When"], "playground");
  mc("3", "Where did you read a book?", "In the library.", ["At lunchtime.", "I read it."], "library");
  mc("3", "When did you play?", "In the afternoon.", ["In the playground.", "Yes, I did."], "afternoon");
  mc("3", "What did you ___?", "do", ["did", "does"], "morning");
  tf("3", "“When” asks about time.", true);
  tf("3", "“Where did you paint?” asks about a thing.", false);
  blank("3", "___ did you go? I went to the library.", "Where", "library");
  blank("3", "What did you do? I ___ a picture. (paint)", "painted", "art-room");
  sc("3", "What did you do?");
  sc("3", "Where did you read your book?");

  mc("4", "Which word has oo?", "moon", ["blue", "tune"], "moon");
  mc("4", "Which word has ue?", "glue", ["boot", "tube"], "glue");
  mc("4", "Which word has u_e?", "tune", ["moon", "blue"], "tune");
  mc("4", "Which word is a colour?", "blue", ["glue", "boot"], "blue");
  mc("4", "Which word does NOT have a long u?", "bus", ["boot", "tube"]);
  mc("4", "You wear it on your foot.", "boot", ["tube", "tune"], "boot");
  tf("4", "In “tube”, the e is silent.", true, "tube");
  tf("4", "“Moon” has a short u.", false, "moon");
  blank("4", "gl___ (keo dán): write two letters.", "ue", "glue", ["ue", "glue"]);
  blank("4", "m___n (mặt trăng): write two letters.", "oo", "moon", ["oo", "moon"]);
  blank("4", "The paint is in a ___. (tuýp)", "tube", "tube");
  sc("4", "My boot is blue.");

  mc("5", "You sleep inside this.", "tent", ["frying pan", "rope"], "tent");
  mc("5", "You use it to see at night.", "flashlight", ["matches", "rope"], "flashlight");
  mc("5", "Dad cooked eggs in a ___.", "frying pan", ["sleeping bag", "flashlight"], "frying-pan");
  mc("5", "Where did Ben’s family put the tent?", "near the river", ["near the school", "in the garden"], "read-2");
  mc("5", "Who did Ben go camping with?", "his family", ["his class", "his dog"], "read-1");
  mc("5", "What made the noise at night?", "a frog", ["a bear", "Ben’s dad"], "read-4");
  tf("5", "Ben slept very well.", false, "read-4");
  tf("5", "Ben’s dad cooked eggs.", true, "read-3");
  blank("5", "We took a tent. take → ___", "took", "read-1");
  blank("5", "I ___ touch the matches. (không)", "didn’t", "matches", ["didn’t", "didn't", "did not"]);
  sc("5", "Where did you put the tent?");
  sc("5", "We put it near the river.");

  mc("6", "Which word starts a story?", "First", ["Finally", "After that"], "ev-tent");
  mc("6", "Which word ends a story?", "Finally", ["First", "Then"], "ev-sleep");
  mc("6", "What did Sam do on Monday?", "He did P.E.", ["He painted.", "He played football."], "week-pe");
  mc("6", "What did Sam do on Tuesday?", "He painted a picture.", ["He did P.E.", "He went to the library."], "week-paint");
  mc("6", "When did Sam go to the library?", "On Wednesday.", ["On Monday.", "On Thursday."], "week-library");
  mc("6", "What did Sam do on Thursday?", "He played football.", ["He read a book.", "He cooked."], "week-football");
  tf("6", "“Next” and “then” are for the middle.", true);
  tf("6", "Sam painted on Monday.", false, "week-paint");
  blank("6", "___, we put up the tent. (đầu tiên)", "First", "ev-tent");
  blank("6", "After ___, we sang songs.", "that", "ev-songs");
  sc("6", "First, we put up the tent.");
  sc("6", "Finally, we went to sleep.");

  mc("mix", "Did you wear your ___ when you painted?", "apron", ["tent", "rope"], "apron");
  mc("mix", "Where did you put your ___? In the tent.", "sleeping bag", ["moon", "morning"], "sleeping-bag");
  mc("mix", "___ did you use your flashlight? At night.", "When", ["Where", "What"], "flashlight");
  tf("mix", "After “did”, we use the base verb.", true);
  sc("mix", "Did you have a good day at school?");

  const item = ([word, vi, image]) => ({ word, vi, image: img(image) });

  window.PEA_UNIT = {
    meta: { id: "ff3-unit14-camp-journal", title: "Camp Journal", titleWords: ["Camp", "Journal"], course: "Family and Friends 3, Unit 14", home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    design: {
      concept: "Poppy’s camp journal: the child follows one day on kraft paper, from the school bag at 8 o’clock to the campfire at night, and each lesson is one dated entry",
      navigation: "a day timeline of clock stamps, one time of day per lesson, then the collage, the question pages and the games",
      signature: "taped snapshot word cards; a “Did you…?” question maker; the big review sticks ten snapshots into a collage, one per right answer",
      fonts: ["Itim", "Mali", "Be Vietnam Pro"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["kraft paper", "washi tape", "clock stamps", "taped snapshots"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Poppy and Max beside a tent at sunset, writing in a journal", line: "Did you have a good day? Open the journal and remember it.", lineVi: "Hôm nay bạn có vui không? Mở nhật ký và nhớ lại nhé.", start: "Open the journal", focus: "65% 50%" },
    guide: { name: "Poppy", image: img("guide-poppy"), face: img("face-poppy"), alt: "Poppy holding her camp journal", hello: "Stick your best memories in the collage!", helloVi: "Dán những kỷ niệm đẹp vào tranh nhé!" },
    lessons,
    final: {
      intro: "Make the collage of your day.", introVi: "Làm bức tranh cắt dán về một ngày của em.", stop: img("cover-big"),
      summary: [
        { lesson: "My school bag", lessonVi: "Cặp sách", cue: "Did you have a good day?", cueVi: "Hôm nay bạn có vui không?", reply: "Yes, I did!", replyVi: "Có!", key: "paint, apron, lunchbox", keyVi: "màu vẽ, tạp dề, hộp cơm" },
        { lesson: "Did you…?", lessonVi: "Câu hỏi Did", cue: "Did you play football?", cueVi: "Bạn có chơi bóng đá không?", reply: "No, I didn’t.", replyVi: "Không.", key: "Did + you + verb?", keyVi: "Did + người + động từ?" },
        { lesson: "Tell me more", lessonVi: "Kể thêm", cue: "Where did you read?", cueVi: "Bạn đọc ở đâu?", reply: "In the library.", replyVi: "Ở thư viện.", key: "What, Where, When + did", keyVi: "từ hỏi + did" },
        { lesson: "Moon boots", lessonVi: "Âm u dài", cue: "moon, blue, tune", cueVi: "mặt trăng, xanh, giai điệu", reply: "oo, ue, u_e", replyVi: "đều đọc u dài", key: "boot, glue, tube", keyVi: "ủng, keo, tuýp" },
        { lesson: "The camping interview", lessonVi: "Phỏng vấn", cue: "Where did you put the tent?", cueVi: "Bạn đặt lều ở đâu?", reply: "Near the river.", replyVi: "Gần sông.", key: "tent, rope, flashlight", keyVi: "lều, dây, đèn pin" },
        { lesson: "First, then, next", lessonVi: "Thứ tự", cue: "What did you do first?", cueVi: "Đầu tiên bạn làm gì?", reply: "First, we put up the tent.", replyVi: "Đầu tiên, dựng lều.", key: "First, then, next, finally", keyVi: "đầu tiên, sau đó, tiếp theo, cuối cùng" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "frame",
      items: [["apron", "tạp dề", "apron"], ["lunchbox", "hộp cơm", "lunchbox"], ["play football", "chơi bóng đá", "play-football"], ["read a book", "đọc sách", "read-book"], ["in the library", "ở thư viện", "library"],
        ["moon", "mặt trăng", "moon"], ["glue", "keo dán", "glue"], ["tent", "cái lều", "tent"], ["flashlight", "đèn pin", "flashlight"], ["finally", "cuối cùng", "ev-sleep"]].map(item),
      board: "Snapshots: {n} of {total}", boardVi: "Ảnh đã dán: {n}/{total}",
      got: "You stuck in “{word}”!", gotVi: "Em đã dán “{vi}”!",
      all: "Your collage is full. What a good day!", allVi: "Tranh đã đầy. Thật là một ngày vui!",
      again: "Make a new collage", againVi: "Làm tranh mới",
      how: "Answer a question to stick one snapshot in.", howVi: "Trả lời đúng để dán một ảnh.",
      some: "Keep going!", someVi: "Tiếp tục nhé!", finish: "Finish", cheerAll: "Well done!", cheerSome: "Good work!",
    },
    questions: Q,
  };
})();
