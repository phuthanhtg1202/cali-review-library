/* Deep-Sea Cable, Family and Friends 6 Unit 6 “You’ve won a computer!” (Student Book pages 58–65).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/cable.js.
   Words and grammar follow the Student Book and the class reminder sheets (Dặn dò) for Unit 6.
   The story is retold in short lines; the reading, the listening, the report and the chant are written for this page
   (the book's own texts and song are in the Student Book). Every picture under assets/img/ is a blank placeholder
   for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one message capsule: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the capsule's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#061423", accent1: "#ffc15e", accent2: "#0d7482", accent3: "#ff9ec4", accent4: "#6a44c2", paper: "#e8f5f4", ink: "#0c1a20" };

  const story = {
    title: "The flying bike", titleVi: "Chiếc xe đạp bay", right: ["Fin"],
    note: "The story retold in short lines. The full story is on Student Book page 58.",
    noteVi: "Truyện được kể lại bằng câu ngắn. Truyện đầy đủ ở sách học sinh trang 58.",
    panels: [
      { image: img("story-1"), alt: "Kate shows the club a big drawing of a bike with a balloon on the back", lines: [
        ["Kate", "This is our design for the competition. It’s a bike that can fly!", "Đây là bản thiết kế dự thi của tụi mình. Một chiếc xe đạp biết bay!"],
        ["Tom", "Wow! How does it work?", "Ồ! Nó hoạt động thế nào?"]] },
      { image: img("story-2"), alt: "Ed pedals the bike backwards and the balloon on the back fills with air", lines: [
        ["Ed", "When you pedal backwards, air will be pushed into the balloon.", "Khi bạn đạp ngược, không khí sẽ được bơm vào khinh khí cầu."],
        ["Kate", "Then the bike lifts into the air!", "Rồi chiếc xe bay lên không trung!"]] },
      { image: img("story-3"), alt: "Ed points to a small button on the handlebars; Fin smiles", lines: [
        ["Ed", "When you want to land, you push this device and the air comes out.", "Khi muốn hạ cánh, bạn bấm thiết bị này và không khí thoát ra."],
        ["Fin", "So it avoids traffic, and it’s good for the environment, too!", "Vậy là nó tránh được kẹt xe, lại tốt cho môi trường nữa!"]] },
      { image: img("story-4"), alt: "Some days later, Fin opens a letter from the museum while the friends wait", lines: [
        ["Fin", "I have a letter from the museum. The competition has been judged.", "Thầy có thư từ bảo tàng. Cuộc thi đã được chấm xong rồi."],
        ["Fin", "He says the designs were all very imaginative.", "Ông ấy nói các bản thiết kế đều rất giàu trí tưởng tượng."]] },
      { image: img("story-5"), alt: "Tom asks a question; Fin shakes his head kindly", lines: [
        ["Tom", "Did we win the trip in the hot-air balloon?", "Tụi em có thắng chuyến đi khinh khí cầu không ạ?"],
        ["Fin", "I’m afraid not. But your flying bike came in second!", "Tiếc là không. Nhưng chiếc xe đạp bay của các em đạt giải nhì!"]] },
      { image: img("story-6"), alt: "The friends cheer around a new computer in the clubhouse", lines: [
        ["Fin", "That means you’ve won a new computer for our club!", "Nghĩa là các em đã thắng một chiếc máy tính mới cho câu lạc bộ!"],
        ["Libby", "Hooray! Now we can upload our photos!", "Hoan hô! Giờ tụi mình có thể tải ảnh lên rồi!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 58) ---------- */
    {
      id: "1", title: "You’ve won!", titleVi: "Các em đã thắng!", sub: "The flying bike, the letter from the museum and the prize", subVi: "Xe đạp bay, lá thư từ bảo tàng và giải thưởng",
      stop: img("story-6"), page: 58, app: "story",
      story,
      words: [
        w("a design", "bản thiết kế", "story-1", "This is our design for the competition.", "Đây là bản thiết kế dự thi của tụi mình.", { scene: true, tag: "story" }),
        w("pedal backwards", "đạp ngược", "story-2", "When you pedal backwards, air will be pushed into the balloon.", "Khi bạn đạp ngược, không khí sẽ được bơm vào khinh khí cầu.", { scene: true, tag: "action" }),
        w("a device", "thiết bị", "story-3", "You push this device and the air comes out.", "Bạn bấm thiết bị này và không khí thoát ra.", { scene: true, tag: "thing" }),
        w("judged", "được chấm (chọn người thắng)", "story-4", "The competition has been judged.", "Cuộc thi đã được chấm xong.", { scene: true, tag: "action" }),
        w("came in second", "đạt giải nhì", "story-5", "Your flying bike came in second!", "Chiếc xe đạp bay của các em đạt giải nhì!", { scene: true, tag: "story" }),
        w("won a computer", "thắng một chiếc máy tính", "story-6", "You’ve won a new computer for our club!", "Các em đã thắng một chiếc máy tính mới cho câu lạc bộ!", { scene: true, tag: "thing" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · How it works · Cách hoạt động", title: "Say how it works", titleVi: "Nói cách nó hoạt động", formula: "When you + pedal backwards, + air + will be pushed + into the balloon",
          en: "Use When you … to explain a machine.", vi: "Dùng When you … để giải thích một cỗ máy.", image: img("story-2"),
          examples: [["When you pedal backwards, air will be pushed into the balloon.", "Khi bạn đạp ngược, không khí sẽ được bơm vào khinh khí cầu."], ["When you want to land, you push this device.", "Khi muốn hạ cánh, bạn bấm thiết bị này."]] },
        { step: "Step 2 · Bad news · Tin không vui", title: "Say no kindly", titleVi: "Nói “không” nhẹ nhàng", formula: "Did we win? → I’m afraid not.",
          en: "I’m afraid not is a kind way to say no.", vi: "I’m afraid not là cách nói “không” lịch sự.", image: img("story-5"),
          examples: [["Did we win the trip? I’m afraid not.", "Tụi em có thắng chuyến đi không? Tiếc là không."]] },
        { step: "Step 3 · The place · Thứ hạng", title: "Say the place", titleVi: "Nói thứ hạng", formula: "You + came in + first / second / third",
          en: "came in second = got second place.", vi: "came in second = đạt hạng nhì.", image: img("story-5"),
          examples: [["Your flying bike came in second!", "Chiếc xe đạp bay của các em đạt giải nhì!"]] },
        { step: "Step 4 · The prize · Giải thưởng", title: "Say the prize", titleVi: "Nói giải thưởng", formula: "You’ve won + a new computer",
          en: "You’ve won … tells the good news.", vi: "You’ve won … báo tin vui: bạn đã thắng …", image: img("story-6"),
          examples: [["You’ve won a new computer for our club!", "Các em đã thắng một chiếc máy tính mới cho câu lạc bộ!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "How it works", build: [["[ask:When] [who:you]", "khi bạn"], ["[key:pedal backwards],", "đạp ngược"], ["[who:air]", "không khí"], ["[be:will be pushed]", "sẽ được bơm"], ["[plain:into the balloon].", "vào khinh khí cầu"]], vi: "Khi bạn đạp ngược, không khí sẽ được bơm vào khinh khí cầu." },
        { step: 1, image: img("story-3"), top: "To land", line: "[ask:When] [who:you] [key:want to land], [who:you] [key:push] [plain:this device].", vi: "Khi muốn hạ cánh, bạn bấm thiết bị này." },
        { step: 2, image: img("story-5"), top: "Did we win?", line: "[be:Did] [who:we] [key:win]?", line2: "[who:I|be:’m] [key:afraid] [plain:not].", vi: "Tụi mình thắng không? Tiếc là không." },
        { step: 3, image: img("story-5"), top: "Second place", build: [["[who:Your flying bike]", "chiếc xe đạp bay của các em"], ["[key:came in]", "đạt (hạng)"], ["[plain:second]!", "nhì"]], vi: "Chiếc xe đạp bay của các em đạt giải nhì!" },
        { step: 4, image: img("story-6"), top: "Good news!", build: [["[who:You|be:’ve]", "các em đã"], ["[key:won]", "thắng"], ["[plain:a new computer]!", "một chiếc máy tính mới"]], vi: "Các em đã thắng một chiếc máy tính mới!" },
        { step: 4, pair: ["You’ve won", "You have won"], vi: "You’ve là cách viết ngắn của You have.", say: "You’ve won. You have won." },
        { step: 3, image: img("story-5"), ask: { q: "[be:Did] [who:the bike] [key:come in] [plain:first]?", a: "[plain:No.] [who:It] [key:came in] [plain:second]." }, vi: "Chiếc xe có đạt giải nhất không?", aVi: "Không. Nó đạt giải nhì." },
        { step: 4, image: img("story-6"), ask: { q: "[ask:What] [be:have] [who:they] [key:won]?", a: "[who:They|be:’ve] [key:won] [plain:a new computer]." }, vi: "Các bạn đã thắng gì?", aVi: "Các bạn đã thắng một chiếc máy tính mới." },
      ] },
    },

    /* ---------- Lesson 2 · Words & word study (page 59) ---------- */
    {
      id: "2", title: "Computer verbs", titleVi: "Động từ về máy tính", sub: "Eight things you do on a computer, and words with two meanings", subVi: "Tám việc em làm trên máy tính, và từ có hai nghĩa",
      stop: img("log-on"), page: 59, app: "verbs", cols: 4,
      words: [
        w("log on", "đăng nhập", "log-on", "She logs on to her email with a password.", "Bạn ấy đăng nhập email bằng mật khẩu.", { tag: "start" }),
        w("connect", "kết nối", "connect", "I connect my computer to the Internet.", "Mình kết nối máy tính với Internet.", { tag: "start" }),
        w("surf", "lướt (web)", "surf", "He surfs the Internet to find music websites.", "Cậu ấy lướt Internet để tìm trang web âm nhạc.", { tag: "web" }),
        w("download", "tải xuống", "download", "She downloads a song onto her computer.", "Bạn ấy tải một bài hát xuống máy tính.", { tag: "web" }),
        w("upload", "tải lên", "upload", "Mia uploads her drawings onto her webpage.", "Mia tải tranh của mình lên trang web.", { tag: "web" }),
        w("attach", "đính kèm", "attach", "I attach a photo to the email.", "Mình đính kèm một tấm ảnh vào email.", { tag: "mail" }),
        w("disconnect", "ngắt kết nối", "disconnect", "Disconnect the computer from the Internet.", "Ngắt kết nối máy tính khỏi Internet.", { tag: "end" }),
        w("log off", "đăng xuất", "log-off", "Don’t forget to log off when you finish.", "Đừng quên đăng xuất khi dùng xong.", { tag: "end" }),
      ],
      grammar: { title: "Working with words", titleVi: "Làm việc với từ", steps: [
        { step: "Step 1 · to or from · to hay from", title: "Where does it go?", titleVi: "Đi đến đâu, từ đâu?", formula: "connect / upload + something + to + place → download + something + from + place",
          arrows: [["connect my computer", "connect my computer to the Internet", "Nối với cái gì → dùng to."], ["upload photos", "upload photos to a website", "Tải lên đâu → to."], ["download a song", "download a song from the Internet", "Tải xuống từ đâu → from."]],
          en: "Use to for where it goes, from for where it comes from.", vi: "to = đến (nơi nhận); from = từ (nơi lấy).", images: [img("connect"), img("upload"), img("download")],
          examples: [["I connect my computer to the Internet.", "Mình kết nối máy tính với Internet."], ["I download songs from the Internet.", "Mình tải bài hát từ Internet."]] },
        { step: "Step 2 · Opposites · Từ trái nghĩa", title: "Pairs of opposites", titleVi: "Những cặp trái nghĩa", formula: "log on → log off",
          arrows: [["log on", "log off", "on → off: bắt đầu → kết thúc."], ["connect", "disconnect", "Thêm dis- phía trước → nghĩa ngược lại."], ["upload", "download", "up (lên) → down (xuống)."]],
          en: "Six of the verbs make three pairs.", vi: "Sáu động từ ghép thành ba cặp trái nghĩa.", images: [img("log-on"), img("log-off")],
          examples: [["Log on with your password.", "Đăng nhập bằng mật khẩu."], ["Log off when you finish.", "Đăng xuất khi dùng xong."]] },
        { step: "Step 3 · Homonyms · Từ đồng âm", title: "One word, two meanings", titleVi: "Một từ, hai nghĩa", formula: "same word + different meanings",
          arrows: [["a mouse", "a small animal with a long tail", "Nghĩa 1: con chuột."], ["a mouse", "the thing you move to use a computer", "Nghĩa 2: chuột máy tính."], ["a bug", "a small insect / a problem in a computer", "bug: con bọ, hoặc lỗi máy tính."]],
          en: "Homonyms are spelled the same but mean different things.", vi: "Từ đồng âm viết giống nhau nhưng nghĩa khác nhau.", images: [img("mouse-animal"), img("mouse-computer")],
          examples: [["The mouse ate the cheese.", "Con chuột ăn miếng phô mai."], ["Move the mouse to click.", "Di chuột để nhấp."]] },
        { step: "Step 4 · right and left", title: "right and left", titleVi: "right và left", formula: "right = correct / on the right side · left = past of leave / on the left side",
          arrows: [["Turn right.", "right = bên phải", "Chỉ hướng."], ["That’s the right answer.", "right = đúng", "Nói về đáp án."], ["He left at six.", "left = đã rời đi", "left là quá khứ của leave."]],
          en: "Read the whole sentence to find the meaning.", vi: "Đọc cả câu để biết từ mang nghĩa nào.", images: [img("turn-right"), img("right-answer")],
          examples: [["Turn right at the museum.", "Rẽ phải ở bảo tàng."], ["That is the right answer.", "Đó là đáp án đúng."], ["He left at six.", "Anh ấy rời đi lúc sáu giờ."]] },
      ], slides: [
        { step: 1, image: img("connect"), top: "to", build: [["[who:I]", "mình"], ["[key:connect]", "kết nối"], ["[plain:my computer]", "máy tính của mình"], ["[ask:to]", "với"], ["[plain:the Internet].", "Internet"]], vi: "Mình kết nối máy tính với Internet." },
        { step: 1, image: img("download"), top: "from", line: "[who:I] [key:download] [plain:songs] [ask:from] [plain:the Internet].", vi: "Mình tải bài hát từ Internet." },
        { step: 2, images: [img("log-on"), img("log-off")], top: "Opposites", pair: ["log on", "log off"], vi: "đăng nhập ↔ đăng xuất", say: "log on. log off." },
        { step: 2, images: [img("connect"), img("disconnect")], top: "Add dis-", pair: ["connect", "disconnect"], vi: "Thêm dis- → nghĩa ngược lại.", say: "connect. disconnect." },
        { step: 2, images: [img("upload"), img("download")], top: "Up and down", pair: ["upload", "download"], vi: "tải lên ↔ tải xuống", say: "upload. download." },
        { step: 3, images: [img("mouse-animal"), img("mouse-computer")], top: "Two mice!", line: "[who:The mouse] [key:ate] [plain:the cheese].", line2: "[key:Move] [who:the mouse] [plain:to click].", vi: "Cùng một từ mouse, hai nghĩa khác nhau." },
        { step: 4, image: img("turn-right"), top: "Which way?", line: "[key:Turn] [ask:right] [plain:at the museum].", vi: "right = bên phải" },
        { step: 4, image: img("right-answer"), top: "Correct!", line: "[who:That] [be:is] [plain:the] [ask:right] [plain:answer].", vi: "right = đúng" },
        { step: 2, image: img("log-off"), ask: { q: "[plain:The opposite of] [key:log on] [plain:is …]", a: "[key:log off]" }, vi: "Từ trái nghĩa của log on là gì?", aVi: "log off (đăng xuất)" },
        { step: 1, image: img("upload"), ask: { q: "[who:Mia] [key:uploads] [plain:her drawings] [ask:to / from] [plain:her webpage].", a: "[who:Mia] [key:uploads] [plain:her drawings] [ask:to] [plain:her webpage]." }, vi: "to hay from?", aVi: "Mia tải tranh lên trang web của bạn ấy." },
      ] },
      oops: { wrong: "I download a song to the Internet.", right: "I download a song from the Internet.", tip: "We download from the Internet and upload to it.", tipVi: "Tải xuống TỪ (from) Internet, tải lên ĐẾN (to) Internet." },
    },

    /* ---------- Lesson 3 · Grammar 1 (page 60) ---------- */
    {
      id: "3", title: "The museum trip", titleVi: "Chuyến đi bảo tàng", sub: "The passive (future): will be + past participle", subVi: "Câu bị động tương lai: will be + quá khứ phân từ",
      stop: img("bus-collect"), page: 60, app: "future", cols: 4,
      words: [
        w("laptops", "máy tính xách tay", "laptops", "You will be given ten new laptops.", "Các bạn sẽ được tặng mười máy tính xách tay mới.", { tag: "thing" }),
        w("software", "phần mềm", "software", "You won’t be given any software.", "Các bạn sẽ không được tặng phần mềm nào.", { tag: "thing" }),
        w("sent", "được gửi", "computers-sent", "Will the computers be sent to our school?", "Máy tính sẽ được gửi đến trường mình chứ?", { tag: "action", say: "sent. be sent." }),
        w("collected", "được đón", "bus-collect", "The children will be collected by bus at nine o’clock.", "Các bạn sẽ được xe buýt đón lúc chín giờ.", { tag: "action", say: "collected. be collected." }),
        w("a packed lunch", "bữa trưa mang theo", "packed-lunch", "Lunch won’t be provided, so please bring a packed lunch.", "Trường không cung cấp bữa trưa, nên hãy mang theo đồ ăn.", { tag: "thing" }),
        w("filmed", "được quay phim", "trip-filmed", "The trip will be filmed by the teachers.", "Chuyến đi sẽ được các thầy cô quay phim.", { tag: "action", say: "filmed. be filmed." }),
        w("shown", "được chiếu", "film-shown", "The film will be shown at school next week.", "Bộ phim sẽ được chiếu ở trường tuần sau.", { tag: "action", say: "shown. be shown." }),
        w("a tour", "chuyến tham quan", "museum-tour", "The class will be taken on a tour of the museum.", "Cả lớp sẽ được dẫn đi tham quan bảo tàng.", { tag: "place" }),
      ],
      grammar: { title: "The passive (future)", titleVi: "Câu bị động (tương lai)", steps: [
        { step: "Step 1 · will be · sẽ được", title: "It will be done", titleVi: "Việc đó sẽ được làm", formula: "thing / person + will be + past participle",
          arrows: [["They will give you laptops.", "You will be given laptops.", "Người nhận đứng đầu câu."], ["give", "be given", "Sau will là be + quá khứ phân từ."], ["send", "will be sent", "send → sent (quá khứ phân từ)."]],
          en: "We don’t say who does it. We say what happens.", vi: "Không cần nói ai làm, chỉ nói việc gì sẽ xảy ra.", image: img("laptops"),
          examples: [["You will be given ten new laptops.", "Các bạn sẽ được tặng mười máy tính xách tay mới."], ["The children will be collected at nine o’clock.", "Các bạn sẽ được đón lúc chín giờ."]] },
        { step: "Step 2 · won’t be · sẽ không được", title: "It won’t be done", titleVi: "Việc đó sẽ không được làm", formula: "thing / person + won’t be + past participle",
          arrows: [["will be given", "won’t be given", "Phủ định: will → won’t."], ["won’t", "will not", "won’t là cách viết ngắn của will not."]],
          en: "won’t be makes the sentence negative.", vi: "won’t be làm câu thành phủ định.", image: img("software"),
          examples: [["You won’t be given any software.", "Các bạn sẽ không được tặng phần mềm nào."], ["Lunch won’t be provided.", "Bữa trưa sẽ không được cung cấp."]] },
        { step: "Step 3 · Will …? · Có … không?", title: "Ask with Will … be …?", titleVi: "Hỏi với Will … be …?", formula: "Will + thing + be + past participle? → Yes, it will. / No, it won’t.",
          arrows: [["The computers will be sent.", "Will the computers be sent?", "Đưa will lên đầu câu."], ["Will they be sent?", "Yes, they will.", "Trả lời ngắn: Yes, … will."], ["Will it be filmed?", "No, it won’t.", "Hoặc: No, … won’t."]],
          en: "Put will first to make a question.", vi: "Đặt will lên đầu để tạo câu hỏi.", image: img("computers-sent"),
          examples: [["Will the computers be sent to our school? Yes, they will.", "Máy tính sẽ được gửi đến trường mình chứ? Có."], ["Will the film be shown at school? Yes, it will.", "Bộ phim sẽ được chiếu ở trường chứ? Có."]] },
        { step: "Step 4 · by · bởi ai", title: "Say who does it", titleVi: "Nói ai làm", formula: "… will be + past participle + by + person",
          arrows: [["The trip will be filmed.", "The trip will be filmed by the teachers.", "Muốn nói ai làm → thêm by + người."], ["by bus", "collected by bus", "by + phương tiện: đón bằng gì."]],
          en: "Add by when it is important who does it.", vi: "Thêm by khi cần nói ai (cái gì) làm.", image: img("trip-filmed"),
          examples: [["The trip will be filmed by the teachers.", "Chuyến đi sẽ được các thầy cô quay phim."]] },
      ], slides: [
        { step: 1, image: img("laptops"), top: "will be", build: [["[who:You]", "các bạn"], ["[be:will be]", "sẽ được"], ["[key:given]", "tặng"], ["[plain:ten new laptops].", "mười máy tính xách tay mới"]], vi: "Các bạn sẽ được tặng mười máy tính xách tay mới." },
        { step: 1, image: img("bus-collect"), top: "will be", line: "[who:The children] [be:will be] [key:collected] [plain:at nine o’clock].", vi: "Các bạn sẽ được đón lúc chín giờ." },
        { step: 1, bad: "The computers will sent to our school.", line: "[who:The computers] [be:will be] [key:sent] [plain:to our school].", vi: "Đừng quên be: will be sent." },
        { step: 2, image: img("software"), top: "won’t be", build: [["[who:You]", "các bạn"], ["[be:won’t be]", "sẽ không được"], ["[key:given]", "tặng"], ["[plain:any software].", "phần mềm nào"]], vi: "Các bạn sẽ không được tặng phần mềm nào." },
        { step: 2, pair: ["won’t", "will not"], vi: "won’t là cách viết ngắn của will not.", say: "won’t. will not." },
        { step: 3, image: img("computers-sent"), top: "Ask", build: [["[be:Will]", "có … không"], ["[who:the computers]", "máy tính"], ["[be:be]", "được"], ["[key:sent]", "gửi"], ["[plain:to our school]?", "đến trường mình"]], vi: "Máy tính sẽ được gửi đến trường mình chứ?" },
        { step: 3, image: img("film-shown"), top: "Short answer", line: "[be:Will] [who:the film] [be:be] [key:shown] [plain:at school]?", line2: "[plain:Yes,] [who:it] [be:will].", vi: "Bộ phim sẽ được chiếu ở trường chứ? Có." },
        { step: 4, image: img("trip-filmed"), top: "by …", build: [["[who:The trip]", "chuyến đi"], ["[be:will be]", "sẽ được"], ["[key:filmed]", "quay phim"], ["[ask:by] [plain:the teachers].", "bởi các thầy cô"]], vi: "Chuyến đi sẽ được các thầy cô quay phim." },
        { step: 3, image: img("packed-lunch"), ask: { q: "[be:Will] [who:lunch] [be:be] [key:provided]?", a: "[plain:No,] [who:it] [be:won’t]. [plain:Bring a packed lunch.]" }, vi: "Bữa trưa có được cung cấp không?", aVi: "Không. Hãy mang theo đồ ăn trưa." },
        { step: 1, image: img("museum-tour"), ask: { q: "[who:The class] [be:will be] [key:take / taken] [plain:on a tour].", a: "[who:The class] [be:will be] [key:taken] [plain:on a tour]." }, vi: "take hay taken?", aVi: "Cả lớp sẽ được dẫn đi tham quan." },
      ] },
      oops: { wrong: "The computers will sent to our school.", right: "The computers will be sent to our school.", tip: "In the future passive, be always comes after will.", tipVi: "Trong bị động tương lai, luôn có be sau will." },
    },

    /* ---------- Lesson 4 · Grammar 2 (page 61) ---------- */
    {
      id: "4", title: "Fix Chip!", titleVi: "Sửa Chip nào!", sub: "The passive (perfect): have / has been + past participle", subVi: "Câu bị động hoàn thành: have / has been + quá khứ phân từ",
      stop: img("chip-fixed"), page: 61, app: "repair", cols: 4,
      words: [
        w("switched off", "bị tắt", "chip-off", "I haven’t been switched off.", "Mình chưa bị tắt.", { tag: "end" }),
        w("disconnected", "bị ngắt kết nối", "wires-disconnected", "These wires have been disconnected!", "Những sợi dây này đã bị ngắt kết nối!", { tag: "end" }),
        w("taken out", "bị lấy ra", "battery-out", "Has your battery been taken out?", "Pin của cậu có bị lấy ra không?", { tag: "action" }),
        w("fixed", "được sửa", "chip-fixed", "Welcome back, Chip! You have been fixed.", "Chào mừng trở lại, Chip! Cậu đã được sửa xong.", { tag: "start" }),
        w("collected", "được thu gom", "garbage-collected", "Has the garbage been collected today?", "Hôm nay rác đã được thu gom chưa?", { tag: "action" }),
        w("cleaned", "được lau dọn", "floor-cleaned", "Has the floor been cleaned? No, it hasn’t.", "Sàn nhà đã được lau chưa? Chưa.", { tag: "action" }),
        w("eaten", "được ăn", "cookies-eaten", "Have the cookies been eaten? Yes, they have.", "Bánh quy đã được ăn chưa? Rồi.", { tag: "thing" }),
        w("closed", "được đóng cửa", "store-closed", "Has the store been closed? Yes, it has.", "Cửa hàng đã đóng cửa chưa? Rồi.", { tag: "place" }),
      ],
      grammar: { title: "The passive (perfect)", titleVi: "Câu bị động (hoàn thành)", steps: [
        { step: "Step 1 · has been · đã được", title: "One thing: has been", titleVi: "Một vật: has been", formula: "it / he / she + has been + past participle",
          arrows: [["Someone has fixed Chip.", "Chip has been fixed.", "Vật bị tác động đứng đầu câu."], ["fix", "has been fixed", "has been + quá khứ phân từ."]],
          en: "It has happened. We don’t say who did it.", vi: "Việc đã xảy ra rồi, không cần nói ai làm.", image: img("chip-fixed"),
          examples: [["You have been fixed, Chip!", "Chip, cậu đã được sửa xong!"], ["The garbage has been collected.", "Rác đã được thu gom."]] },
        { step: "Step 2 · have been · đã được", title: "Many things: have been", titleVi: "Nhiều vật: have been", formula: "they / we / you + have been + past participle",
          arrows: [["The wire has been …", "The wires have been …", "Nhiều vật (số nhiều) → have."], ["disconnect", "have been disconnected", "have been + quá khứ phân từ."]],
          en: "Many things take have, one thing takes has.", vi: "Số nhiều dùng have, số ít dùng has.", images: [img("wires-disconnected"), img("cookies-eaten")],
          examples: [["These wires have been disconnected!", "Những sợi dây này đã bị ngắt kết nối!"], ["The cookies have been eaten.", "Bánh quy đã được ăn hết."]] },
        { step: "Step 3 · not · chưa", title: "It hasn’t been done", titleVi: "Việc đó chưa được làm", formula: "… + hasn’t / haven’t been + past participle",
          arrows: [["has been", "hasn’t been", "Phủ định: has → hasn’t."], ["have been", "haven’t been", "have → haven’t."]],
          en: "Add not to say it hasn’t happened.", vi: "Thêm not để nói việc chưa xảy ra.", image: img("chip-off"),
          examples: [["I haven’t been switched off.", "Mình chưa bị tắt."], ["The floor hasn’t been cleaned.", "Sàn nhà chưa được lau."]] },
        { step: "Step 4 · Has …? · … chưa?", title: "Ask with Has / Have … been …?", titleVi: "Hỏi với Has / Have … been …?", formula: "Has / Have + thing + been + past participle? → Yes, it has. / No, it hasn’t.",
          arrows: [["The store has been closed.", "Has the store been closed?", "Đưa has lên đầu câu."], ["Has it been closed?", "Yes, it has.", "Trả lời ngắn với has."], ["Have they been eaten?", "No, they haven’t.", "Số nhiều → have / haven’t."]],
          en: "Put has or have first to ask.", vi: "Đặt has hoặc have lên đầu để hỏi.", image: img("store-closed"),
          examples: [["Has your battery been taken out? No, it hasn’t.", "Pin của cậu có bị lấy ra không? Không."], ["Have the cookies been eaten? Yes, they have.", "Bánh quy đã được ăn chưa? Rồi."]] },
      ], slides: [
        { step: 1, image: img("chip-fixed"), top: "has been", build: [["[who:Chip]", "Chip"], ["[be:has been]", "đã được"], ["[key:fixed].", "sửa"]], vi: "Chip đã được sửa xong." },
        { step: 1, image: img("garbage-collected"), top: "has been", line: "[who:The garbage] [be:has been] [key:collected].", vi: "Rác đã được thu gom." },
        { step: 2, image: img("wires-disconnected"), top: "have been", build: [["[who:These wires]", "những sợi dây này"], ["[be:have been]", "đã bị"], ["[key:disconnected]!", "ngắt kết nối"]], vi: "Những sợi dây này đã bị ngắt kết nối!" },
        { step: 2, bad: "The cookies has been eaten.", line: "[who:The cookies] [be:have been] [key:eaten].", vi: "cookies là số nhiều → have." },
        { step: 3, image: img("chip-off"), top: "Not yet", build: [["[who:I]", "mình"], ["[be:haven’t been]", "chưa bị"], ["[key:switched off].", "tắt"]], vi: "Mình chưa bị tắt." },
        { step: 3, pair: ["hasn’t", "has not"], vi: "hasn’t là cách viết ngắn của has not.", say: "hasn’t. has not." },
        { step: 4, image: img("battery-out"), top: "Ask", build: [["[be:Has]", "… chưa / có … không"], ["[who:your battery]", "pin của cậu"], ["[be:been]", "bị"], ["[key:taken out]?", "lấy ra"]], vi: "Pin của cậu có bị lấy ra không?" },
        { step: 4, image: img("store-closed"), top: "Short answer", line: "[be:Has] [who:the store] [be:been] [key:closed]?", line2: "[plain:Yes,] [who:it] [be:has].", vi: "Cửa hàng đã đóng cửa chưa? Rồi." },
        { step: 4, image: img("floor-cleaned"), ask: { q: "[be:Has] [who:the floor] [be:been] [key:cleaned]?", a: "[plain:No,] [who:it] [be:hasn’t]. [who:It|be:’s] [plain:very dirty]." }, vi: "Sàn nhà đã được lau chưa?", aVi: "Chưa. Nó rất bẩn." },
        { step: 2, image: img("cookies-eaten"), ask: { q: "[ask:Has / Have] [who:the cookies] [be:been] [key:eaten]?", a: "[be:Have] [who:the cookies] [be:been] [key:eaten]?" }, vi: "has hay have?", aVi: "Bánh quy đã được ăn chưa?" },
      ] },
      builder: {
        how: "Pick a thing and an answer, then tap a block to hear it.", howVi: "Chọn một vật và câu trả lời, rồi chạm vào khối câu để nghe.",
        pickers: [
          { label: "What does the Professor ask about?", labelVi: "Giáo sư hỏi về cái gì?", options: [
            { label: "the floor", image: img("floor-cleaned") }, { label: "the garbage", image: img("garbage-collected") },
            { label: "the cookies", image: img("cookies-eaten") }, { label: "the wires", image: img("wires-disconnected") }] },
          { label: "Chip’s answer", labelVi: "Chip trả lời", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[be:Has] [who:the floor] [be:been] [key:cleaned]?", a: "[plain:Yes,] [who:it] [be:has].", qVi: "Sàn nhà đã được lau chưa?", aVi: "Rồi." },
          { pick: [0, 1], q: "[be:Has] [who:the floor] [be:been] [key:cleaned]?", a: "[plain:No,] [who:it] [be:hasn’t].", qVi: "Sàn nhà đã được lau chưa?", aVi: "Chưa.", tag: "hasn’t" },
          { pick: [1, 0], q: "[be:Has] [who:the garbage] [be:been] [key:collected]?", a: "[plain:Yes,] [who:it] [be:has].", qVi: "Rác đã được thu gom chưa?", aVi: "Rồi." },
          { pick: [1, 1], q: "[be:Has] [who:the garbage] [be:been] [key:collected]?", a: "[plain:No,] [who:it] [be:hasn’t].", qVi: "Rác đã được thu gom chưa?", aVi: "Chưa.", tag: "hasn’t" },
          { pick: [2, 0], q: "[be:Have] [who:the cookies] [be:been] [key:eaten]?", a: "[plain:Yes,] [who:they] [be:have].", qVi: "Bánh quy đã được ăn chưa?", aVi: "Rồi.", count: 2 },
          { pick: [2, 1], q: "[be:Have] [who:the cookies] [be:been] [key:eaten]?", a: "[plain:No,] [who:they] [be:haven’t].", qVi: "Bánh quy đã được ăn chưa?", aVi: "Chưa.", count: 2, tag: "haven’t" },
          { pick: [3, 0], q: "[be:Have] [who:the wires] [be:been] [key:disconnected]?", a: "[plain:Yes,] [who:they] [be:have].", qVi: "Dây đã bị ngắt kết nối chưa?", aVi: "Rồi.", count: 2 },
          { pick: [3, 1], q: "[be:Have] [who:the wires] [be:been] [key:disconnected]?", a: "[plain:No,] [who:they] [be:haven’t].", qVi: "Dây đã bị ngắt kết nối chưa?", aVi: "Chưa.", count: 2, tag: "haven’t" },
        ],
        legend: [["be", "has / have / been"], ["who", "the thing"], ["key", "past participle"], ["plain", "the rest"]],
        askLabel: "The Professor", askLabelVi: "Giáo sư", answerLabel: "Chip", answerLabelVi: "Chip",
      },
      oops: { wrong: "The cookies has been eaten.", right: "The cookies have been eaten.", tip: "Many things → have been. One thing → has been.", tipVi: "Nhiều vật → have been. Một vật → has been." },
    },

    /* ---------- Lesson 5 · Reading (page 62) ---------- */
    {
      id: "5", title: "Computers: fun facts", titleVi: "Máy tính: những điều thú vị", sub: "A website about the first computers, the first mouse and the Web", subVi: "Trang web về những chiếc máy tính đầu tiên, con chuột đầu tiên và mạng toàn cầu",
      stop: img("huge-computer"), page: 62, app: "facts", cols: 4,
      reading: {
        title: "Computers – fun facts", titleVi: "Máy tính – những điều thú vị",
        note: "A short summary written for this page. Read the full article on Student Book page 62.",
        noteVi: "Bản tóm tắt ngắn viết cho trang này. Bài đầy đủ ở sách học sinh trang 62.",
        paras: [
          { head: "A math machine", headVi: "Cỗ máy làm toán", image: img("inventor"), en: "Charles Babbage was a British inventor. He made plans for a math machine, but he died before he finished it.", vi: "Charles Babbage là một nhà phát minh người Anh. Ông lên kế hoạch làm một cỗ máy tính toán, nhưng ông mất trước khi làm xong." },
          { head: "A huge computer", headVi: "Chiếc máy tính khổng lồ", image: img("huge-computer"), en: "The first computer was huge. It filled a large room and it weighed the same as six adult elephants!", vi: "Chiếc máy tính đầu tiên rất to. Nó chiếm cả một căn phòng lớn và nặng bằng sáu con voi trưởng thành!" },
          { head: "The first mouse", headVi: "Con chuột đầu tiên", image: img("first-mouse"), en: "The first computer mouse was a small wooden box with wheels. It was called a mouse because the wire looked like a tail.", vi: "Con chuột máy tính đầu tiên là một hộp gỗ nhỏ có bánh xe. Nó được gọi là chuột vì sợi dây trông như cái đuôi." },
          { head: "The World Wide Web", headVi: "Mạng toàn cầu", image: img("www"), en: "The World Wide Web was invented in 1990. In four years, 50 million people were using it!", vi: "Mạng toàn cầu được phát minh năm 1990. Chỉ trong bốn năm, 50 triệu người đã dùng nó!" },
        ],
        facts: [
          ["Who was Charles Babbage?", "Charles Babbage là ai?", "A British inventor. He planned a math machine.", "Một nhà phát minh người Anh. Ông lên kế hoạch làm cỗ máy tính toán."],
          ["How big was the first computer?", "Chiếc máy tính đầu tiên to cỡ nào?", "Huge! It filled a large room.", "Rất to! Nó chiếm cả một căn phòng lớn."],
          ["Why is it called a mouse?", "Vì sao gọi là con chuột?", "Because the wire looked like a tail.", "Vì sợi dây trông như cái đuôi."],
          ["What is a mouse made of now?", "Bây giờ chuột máy tính làm bằng gì?", "Plastic.", "Bằng nhựa."],
          ["When was the World Wide Web invented?", "Mạng toàn cầu được phát minh khi nào?", "In 1990.", "Năm 1990."],
          ["How many people were using it after four years?", "Sau bốn năm có bao nhiêu người dùng?", "50 million people.", "50 triệu người."],
        ],
      },
      words: [
        w("an inventor", "nhà phát minh", "inventor", "Charles Babbage was a British inventor.", "Charles Babbage là một nhà phát minh người Anh.", { tag: "person" }),
        w("a machine", "cỗ máy", "machine", "He made plans for a math machine.", "Ông lên kế hoạch làm một cỗ máy tính toán.", { tag: "thing" }),
        w("huge", "rất to lớn", "huge-computer", "The first computer was huge. It filled a large room.", "Chiếc máy tính đầu tiên rất to. Nó chiếm cả một căn phòng lớn.", { tag: "thing" }),
        w("a computer mouse", "chuột máy tính", "first-mouse", "The first computer mouse was a small wooden box with wheels.", "Con chuột máy tính đầu tiên là một hộp gỗ nhỏ có bánh xe.", { tag: "thing" }),
        w("a wire", "sợi dây điện", "wire", "The wire looked like a tail.", "Sợi dây trông như cái đuôi.", { tag: "thing" }),
        w("plastic", "nhựa", "plastic", "Today a computer mouse is made of plastic.", "Ngày nay chuột máy tính làm bằng nhựa.", { tag: "thing" }),
        w("a cursor", "con trỏ chuột", "cursor", "You move the mouse to move the cursor around the screen.", "Em di chuột để di chuyển con trỏ trên màn hình.", { tag: "web" }),
        w("the World Wide Web", "mạng toàn cầu", "www", "The World Wide Web has changed the world.", "Mạng toàn cầu đã thay đổi thế giới.", { tag: "web" }),
      ],
      grammar: { title: "Reading tools", titleVi: "Công cụ đọc hiểu", steps: [
        { step: "Step 1 · was / were", title: "Talk about the past", titleVi: "Nói về quá khứ", formula: "The first computer + was + huge",
          arrows: [["The computer is huge.", "The computer was huge.", "Chuyện ngày xưa → is đổi thành was."], ["50 million people are …", "50 million people were …", "Số nhiều → were."]],
          en: "The facts are about the past, so we use was and were.", vi: "Các sự kiện ở quá khứ nên dùng was và were.", image: img("huge-computer"),
          examples: [["The first computer was huge.", "Chiếc máy tính đầu tiên rất to."], ["50 million people were using it.", "50 triệu người đã dùng nó."]] },
        { step: "Step 2 · was called / was invented", title: "The past passive", titleVi: "Bị động quá khứ", formula: "thing + was + past participle",
          arrows: [["They called it a mouse.", "It was called a mouse.", "Vật đứng đầu → was + quá khứ phân từ."], ["invent", "was invented", "Không cần nói ai phát minh."]],
          en: "was + past participle says what happened to it.", vi: "was + quá khứ phân từ nói việc gì đã xảy ra với nó.", image: img("www"),
          examples: [["It was called a mouse.", "Nó được gọi là chuột."], ["The Web was invented in 1990.", "Mạng toàn cầu được phát minh năm 1990."]] },
        { step: "Step 3 · because", title: "Give a reason", titleVi: "Nêu lý do", formula: "It was called a mouse + because + the wire looked like a tail",
          arrows: [["Why is it called a mouse?", "because the wire looked like a tail", "Hỏi Why → trả lời bằng because."], ["It was called a mouse.", "It was called a mouse because …", "because nối lý do vào câu."]],
          en: "because answers the question Why?", vi: "because trả lời cho câu hỏi Why? (Vì sao?)", image: img("first-mouse"),
          examples: [["It was called a mouse because the wire looked like a tail.", "Nó được gọi là chuột vì sợi dây trông như cái đuôi."]] },
      ], slides: [
        { step: 1, image: img("huge-computer"), top: "In the past", build: [["[who:The first computer]", "chiếc máy tính đầu tiên"], ["[be:was]", "(đã) thì"], ["[key:huge].", "rất to"]], vi: "Chiếc máy tính đầu tiên rất to." },
        { step: 1, pair: ["is → was", "are → were"], vi: "Hiện tại → quá khứ", say: "is, was. are, were." },
        { step: 2, image: img("first-mouse"), top: "was called", build: [["[who:It]", "nó"], ["[be:was]", "đã được"], ["[key:called]", "gọi là"], ["[plain:a mouse].", "con chuột"]], vi: "Nó được gọi là chuột." },
        { step: 2, image: img("www"), top: "was invented", line: "[who:The World Wide Web] [be:was] [key:invented] [plain:in 1990].", vi: "Mạng toàn cầu được phát minh năm 1990." },
        { step: 3, image: img("wire"), top: "Why?", line: "[ask:Why] [be:was] [who:it] [key:called] [plain:a mouse]?", line2: "[ask:Because] [who:the wire] [key:looked like] [plain:a tail].", vi: "Vì sao gọi là chuột? Vì sợi dây trông như cái đuôi." },
        { step: 1, image: img("inventor"), ask: { q: "[who:Charles Babbage] [be:is / was] [plain:a British inventor].", a: "[who:Charles Babbage] [be:was] [plain:a British inventor]." }, vi: "is hay was?", aVi: "Charles Babbage là một nhà phát minh người Anh." },
        { step: 2, image: img("plastic"), ask: { q: "[ask:What] [be:is] [who:a mouse] [key:made of] [plain:now]?", a: "[who:It|be:’s] [key:made of] [plain:plastic]." }, vi: "Bây giờ chuột làm bằng gì?", aVi: "Nó làm bằng nhựa." },
      ] },
      oops: { wrong: "It was call a mouse.", right: "It was called a mouse.", tip: "After was, use the past participle: called.", tipVi: "Sau was dùng quá khứ phân từ: called." },
    },

    /* ---------- Lesson 6 · Listen & speak (page 63) ---------- */
    {
      id: "6", title: "Online every day?", titleVi: "Ngày nào cũng lên mạng?", sub: "What do you do on your computer, and how often?", subVi: "Em làm gì trên máy tính, và bao lâu một lần?",
      stop: img("video-chat"), page: 63, app: "survey", cols: 4,
      listening: {
        title: "Libby’s computer survey", titleVi: "Khảo sát máy tính của Libby", image: img("survey"),
        note: "A short talk written for this page. The book’s listening is on Student Book page 63 (play the class audio).",
        noteVi: "Đoạn hội thoại ngắn viết cho trang này. Bài nghe của sách ở trang 63 (nghe đĩa trên lớp).",
        lines: [
          ["Libby", "Ed, how often do you play games online?", "Ed, bạn chơi game trực tuyến bao lâu một lần?"],
          ["Ed", "Only on Saturdays, so once a week. I search for information for my homework every day.", "Chỉ thứ Bảy thôi, tức là mỗi tuần một lần. Ngày nào mình cũng tìm thông tin để làm bài tập."],
          ["Libby", "And you, Kate? Do you watch videos?", "Còn Kate? Bạn có xem video không?"],
          ["Kate", "Yes, every day! And I video chat with my cousin once a week. I never play games online.", "Có, ngày nào cũng xem! Mỗi tuần mình gọi video với chị họ một lần. Mình không bao giờ chơi game trực tuyến."],
        ],
        table: { people: ["Ed", "Kate"], rows: [
          ["play games online", "chơi game trực tuyến", ["once a week", "never"]],
          ["search for information", "tìm thông tin", ["every day", "—"]],
          ["watch videos", "xem video", ["—", "every day"]],
          ["video chat", "gọi video", ["—", "once a week"]],
        ] },
      },
      words: [
        w("send an email", "gửi email", "email", "I send an email to my grandma every week.", "Mình gửi email cho bà mỗi tuần.", { tag: "mail" }),
        w("play games online", "chơi game trực tuyến", "games-online", "Ed plays games online once a week.", "Ed chơi game trực tuyến mỗi tuần một lần.", { tag: "web" }),
        w("watch videos", "xem video", "videos", "Kate watches videos every day.", "Kate xem video mỗi ngày.", { tag: "web" }),
        w("video chat", "gọi video", "video-chat", "I video chat with my cousin once a week.", "Mình gọi video với chị họ mỗi tuần một lần.", { tag: "mail" }),
        w("search for information", "tìm thông tin", "search", "I search for information for my homework.", "Mình tìm thông tin để làm bài tập.", { tag: "web" }),
        w("do homework", "làm bài tập", "homework", "I do my homework on the computer.", "Mình làm bài tập trên máy tính.", { tag: "start" }),
        w("every day", "mỗi ngày", "every-day", "I go online every day.", "Ngày nào mình cũng lên mạng.", { tag: "time" }),
        w("once a week", "mỗi tuần một lần", "once-a-week", "I play games online once a week.", "Mình chơi game trực tuyến mỗi tuần một lần.", { tag: "time" }),
      ],
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · How often? · Bao lâu một lần?", title: "Ask how often", titleVi: "Hỏi bao lâu một lần", formula: "How often + do you + activity?",
          en: "How often asks about habits.", vi: "How often hỏi về thói quen (bao lâu một lần).", image: img("games-online"),
          examples: [["How often do you play games online?", "Bạn chơi game trực tuyến bao lâu một lần?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Say how often", titleVi: "Nói bao lâu một lần", formula: "I + activity + every day / once a week",
          en: "Put every day or once a week at the end.", vi: "Đặt every day hoặc once a week ở cuối câu.", images: [img("every-day"), img("once-a-week")],
          examples: [["I watch videos every day.", "Mình xem video mỗi ngày."], ["I play games online once a week.", "Mình chơi game trực tuyến mỗi tuần một lần."]] },
        { step: "Step 3 · never · không bao giờ", title: "Say never", titleVi: "Nói không bao giờ", formula: "I + never + activity",
          en: "never goes before the verb.", vi: "never đứng trước động từ.", image: img("games-online"),
          examples: [["I never play games online.", "Mình không bao giờ chơi game trực tuyến."]] },
        { step: "Step 4 · Like · Thích", title: "Say what you like", titleVi: "Nói điều em thích", formula: "What do you like doing online? → I like + verb-ing",
          en: "After like, add -ing to the verb.", vi: "Sau like, động từ thêm -ing.", image: img("video-chat"),
          examples: [["What do you like doing online? I like watching videos.", "Bạn thích làm gì trên mạng? Mình thích xem video."]] },
      ], slides: [
        { step: 1, image: img("games-online"), top: "Ask", build: [["[ask:How often]", "bao lâu một lần"], ["[be:do] [who:you]", "bạn"], ["[key:play games online]?", "chơi game trực tuyến"]], vi: "Bạn chơi game trực tuyến bao lâu một lần?" },
        { step: 2, image: img("videos"), top: "Every day", build: [["[who:I]", "mình"], ["[key:watch videos]", "xem video"], ["[ask:every day].", "mỗi ngày"]], vi: "Mình xem video mỗi ngày." },
        { step: 2, image: img("once-a-week"), top: "Once a week", line: "[who:I] [key:video chat] [plain:with my cousin] [ask:once a week].", vi: "Mình gọi video với chị họ mỗi tuần một lần." },
        { step: 3, bad: "I play never games online.", line: "[who:I] [ask:never] [key:play] [plain:games online].", vi: "never đứng trước động từ." },
        { step: 4, image: img("video-chat"), top: "I like …", line: "[ask:What] [be:do] [who:you] [key:like doing] [plain:online]?", line2: "[who:I] [key:like watching] [plain:videos].", vi: "Bạn thích làm gì trên mạng? Mình thích xem video." },
        { step: 1, image: img("email"), ask: { q: "[ask:How often] [be:do] [who:you] [key:send an email]?", a: "[who:I] [key:send an email] [ask:once a week]." }, vi: "Bạn gửi email bao lâu một lần?", aVi: "Mình gửi email mỗi tuần một lần." },
        { step: 3, image: img("search"), ask: { q: "[be:Does] [who:Kate] [key:play games online] [ask:every day]?", a: "[plain:No.] [who:She] [ask:never] [key:plays games online]." }, vi: "Kate có chơi game mỗi ngày không?", aVi: "Không. Bạn ấy không bao giờ chơi game trực tuyến." },
      ] },
      oops: { wrong: "I play never games online.", right: "I never play games online.", tip: "never goes before the verb.", tipVi: "never đứng trước động từ." },
      builder: {
        how: "Pick an activity and how often, then tap a block to hear it. Then say it about you!", howVi: "Chọn một hoạt động và tần suất, rồi chạm vào khối câu để nghe. Sau đó nói về chính em!",
        pickers: [
          { label: "What do you do?", labelVi: "Em làm gì?", options: [
            { label: "watch videos", image: img("videos") }, { label: "play games online", image: img("games-online") },
            { label: "send an email", image: img("email") }, { label: "video chat", image: img("video-chat") }] },
          { label: "How often?", labelVi: "Bao lâu một lần?", options: [{ label: "every day", image: img("every-day") }, { label: "once a week", image: img("once-a-week") }, { label: "never" }] },
        ],
        rows: [
          ["watch videos", "xem video"], ["play games online", "chơi game trực tuyến"], ["send an email", "gửi email"], ["video chat", "gọi video"],
        ].flatMap(([act, actVi], i) => [
          { pick: [i, 0], q: `[ask:How often] [be:do] [who:you] [key:${act}]?`, a: `[who:I] [key:${act}] [ask:every day].`, qVi: `Bạn ${actVi} bao lâu một lần?`, aVi: `Mình ${actVi} mỗi ngày.` },
          { pick: [i, 1], q: `[ask:How often] [be:do] [who:you] [key:${act}]?`, a: `[who:I] [key:${act}] [ask:once a week].`, qVi: `Bạn ${actVi} bao lâu một lần?`, aVi: `Mình ${actVi} mỗi tuần một lần.` },
          { pick: [i, 2], q: `[ask:How often] [be:do] [who:you] [key:${act}]?`, a: `[who:I] [ask:never] [key:${act}].`, qVi: `Bạn ${actVi} bao lâu một lần?`, aVi: `Mình không bao giờ ${actVi}.`, tag: "never" },
        ]),
        legend: [["ask", "how often"], ["be", "do"], ["who", "you / I"], ["key", "the activity"]],
      },
    },

    /* ---------- Lesson 7 · Writing (page 64) ---------- */
    {
      id: "7", title: "My research report", titleVi: "Báo cáo nghiên cứu của mình", sub: "How does the Internet work? Headings, questions and facts", subVi: "Internet hoạt động thế nào? Tiêu đề, câu hỏi và dữ kiện",
      stop: img("ocean-cable"), page: 64, app: "report", cols: 4,
      report: {
        title: "My research project: How does the Internet work?", titleVi: "Dự án nghiên cứu: Internet hoạt động thế nào?", image: img("report"),
        note: "A model report written for this page. The book’s report is on Student Book page 64.",
        noteVi: "Bài báo cáo mẫu viết cho trang này. Bài của sách ở trang 64.",
        intro: ["I wanted to find out how the Internet works, so I read about it on the Web and in books at the library.", "Mình muốn tìm hiểu Internet hoạt động thế nào, nên mình đã đọc trên mạng và đọc sách ở thư viện."],
        sections: [
          { heading: "How are computers connected?", headingVi: "Máy tính được kết nối thế nào?", image: img("cable"),
            en: "Computers around the world are connected by cables. The cables go to every country, and they lie on the bottom of the ocean!", vi: "Máy tính trên khắp thế giới được nối với nhau bằng cáp. Cáp đi đến mọi quốc gia, và nằm dưới đáy đại dương!" },
          { heading: "Why do cables break?", headingVi: "Vì sao cáp bị đứt?", image: img("earthquake"),
            en: "A cable can break because of earthquakes, fishing nets or even shark bites. Cables break every year at some point.", vi: "Cáp có thể đứt vì động đất, lưới đánh cá, thậm chí cá mập cắn. Năm nào cáp cũng bị đứt ở đâu đó." },
          { heading: "Who repairs the cables?", headingVi: "Ai sửa cáp?", image: img("robot-repair"),
            en: "A robot goes down and repairs the break. There are lots of cables, so the Internet doesn’t stop when one cable breaks.", vi: "Một con robot lặn xuống sửa chỗ đứt. Có rất nhiều cáp, nên Internet không ngừng khi một sợi cáp bị đứt." },
        ],
      },
      words: [
        w("an introduction", "phần mở đầu", "introduction", "First, write an introduction to explain what the report is about.", "Trước hết, viết phần mở đầu để nói báo cáo viết về gì.", { tag: "doc" }),
        w("a heading", "tiêu đề", "heading", "Use a question as a heading.", "Dùng một câu hỏi làm tiêu đề.", { tag: "doc" }),
        w("a fact", "dữ kiện", "fact", "Put facts in the report, but check that they are true.", "Đưa dữ kiện vào báo cáo, nhưng phải kiểm tra xem có đúng không.", { tag: "doc" }),
        w("a cable", "dây cáp", "cable", "Computers are connected by cables.", "Máy tính được nối bằng dây cáp.", { tag: "thing" }),
        w("the bottom of the ocean", "đáy đại dương", "ocean-cable", "The cables lie on the bottom of the ocean.", "Dây cáp nằm dưới đáy đại dương.", { tag: "place" }),
        w("an earthquake", "trận động đất", "earthquake", "A cable can break because of an earthquake.", "Cáp có thể bị đứt vì động đất.", { tag: "place" }),
        w("a fishing net", "lưới đánh cá", "fishing-net", "Fishing nets can break the cables.", "Lưới đánh cá có thể làm đứt cáp.", { tag: "thing" }),
        w("repair", "sửa chữa", "robot-repair", "A robot repairs the break in the cable.", "Một con robot sửa chỗ đứt của dây cáp.", { tag: "action" }),
      ],
      grammar: { title: "Writing a report", titleVi: "Viết báo cáo", steps: [
        { step: "Step 1 · Introduction · Mở đầu", title: "Start with an introduction", titleVi: "Bắt đầu bằng phần mở đầu", formula: "I wanted to find out + what the report is about",
          arrows: [["How does the Internet work?", "I wanted to find out how the Internet works.", "Câu đầu nói báo cáo viết về gì."], ["does … work?", "how it works", "Trong câu kể: bỏ does, động từ thêm s."]],
          en: "Tell the reader what the report is about.", vi: "Cho người đọc biết báo cáo viết về điều gì.", image: img("introduction"),
          examples: [["I wanted to find out how the Internet works.", "Mình muốn tìm hiểu Internet hoạt động thế nào."]] },
        { step: "Step 2 · Question headings · Tiêu đề là câu hỏi", title: "Use a question as a heading", titleVi: "Dùng câu hỏi làm tiêu đề", formula: "Heading: + question? → the section gives the answer",
          arrows: [["Cables and robots", "Who repairs the cables?", "Tiêu đề là câu hỏi → đoạn bên dưới trả lời."], ["Who repairs the cables?", "A robot repairs them.", "Đoạn văn trả lời câu hỏi ở tiêu đề."]],
          en: "Each section answers its heading.", vi: "Mỗi đoạn trả lời câu hỏi ở tiêu đề của nó.", image: img("heading"),
          examples: [["How do robots repair breaks in the cable?", "Robot sửa chỗ đứt của dây cáp như thế nào?"]] },
        { step: "Step 3 · Facts · Dữ kiện", title: "Put in facts, and check them", titleVi: "Đưa dữ kiện vào và kiểm tra", formula: "fact + (check it is true!)",
          arrows: [["I think cables never break.", "Cables break every year at some point.", "Dùng dữ kiện thật, không đoán."], ["a fact", "check it in a book or on a website", "Kiểm tra lại trong sách hoặc trang web."]],
          en: "Facts and quotes make a report strong. Check they are true.", vi: "Dữ kiện và trích dẫn làm báo cáo thuyết phục. Nhớ kiểm tra xem có đúng không.", image: img("fact"),
          examples: [["Cables break every year at some point.", "Năm nào cáp cũng bị đứt ở đâu đó."]] },
        { step: "Step 4 · Order words · Từ chỉ thứ tự", title: "Tell a story in order", titleVi: "Kể chuyện theo thứ tự", formula: "First, … → Then, … → After that, … → At last, …",
          arrows: [["First, Mia took a photo.", "Then, she attached it to an email.", "First → Then: việc tiếp theo."], ["After that, she clicked send.", "At last, Grandma saw the photo.", "At last: việc cuối cùng."]],
          en: "Order words help you write a story from three pictures.", vi: "Từ chỉ thứ tự giúp em viết truyện theo ba bức tranh.", image: img("email"),
          examples: [["First, Mia took a photo of her cat. Then, she attached it to an email. At last, Grandma saw it.", "Đầu tiên, Mia chụp ảnh con mèo. Sau đó, bạn ấy đính kèm ảnh vào email. Cuối cùng, bà đã xem được ảnh."]] },
      ], slides: [
        { step: 1, image: img("introduction"), top: "Introduction", build: [["[who:I]", "mình"], ["[key:wanted to find out]", "muốn tìm hiểu"], ["[ask:how]", "như thế nào"], ["[plain:the Internet works].", "Internet hoạt động"]], vi: "Mình muốn tìm hiểu Internet hoạt động thế nào." },
        { step: 2, image: img("heading"), top: "Heading", line: "[ask:Who] [key:repairs] [plain:the cables]?", line2: "[who:A robot] [key:repairs] [plain:them].", vi: "Tiêu đề là câu hỏi, đoạn văn trả lời." },
        { step: 2, image: img("cable"), top: "Heading", line: "[ask:How] [be:are] [who:computers] [key:connected]?", vi: "Máy tính được kết nối thế nào?" },
        { step: 3, image: img("fact"), top: "A fact", build: [["[who:Cables]", "dây cáp"], ["[key:break]", "bị đứt"], ["[ask:every year]", "mỗi năm"], ["[plain:at some point].", "ở đâu đó"]], vi: "Năm nào cáp cũng bị đứt ở đâu đó." },
        { step: 4, image: img("email"), top: "In order", line: "[ask:First,] [who:Mia] [key:took] [plain:a photo].", line2: "[ask:Then,] [who:she] [key:attached] [plain:it to an email].", vi: "Đầu tiên, Mia chụp ảnh. Sau đó, bạn ấy đính kèm vào email." },
        { step: 2, image: img("earthquake"), ask: { q: "[plain:Which heading?] [plain:“A cable can break because of earthquakes.”]", a: "[ask:Why] [be:do] [who:cables] [key:break]?" }, vi: "Tiêu đề nào phù hợp?", aVi: "Vì sao cáp bị đứt?" },
        { step: 4, ask: { q: "[ask:First,] [plain:…] [ask:Then,] [plain:… ___ , …]", a: "[ask:At last,] [plain:…]" }, vi: "Từ nào chỉ việc cuối cùng?", aVi: "At last (cuối cùng)" },
      ] },
    },

    /* ---------- Lesson 8 · Review & song (page 65) ---------- */
    {
      id: "8", title: "Power-up review", titleVi: "Ôn tập tăng tốc", sub: "Our computer chant, and a quiz on the whole unit", subVi: "Bài vè máy tính, và câu đố ôn cả bài",
      stop: img("keyboard"), page: 65, app: "chant", cols: 4,
      words: [
        w("a password", "mật khẩu", "password", "Type your password to log on.", "Gõ mật khẩu để đăng nhập.", { tag: "start" }),
        w("a keyboard", "bàn phím", "keyboard", "I type on the keyboard.", "Mình gõ trên bàn phím.", { tag: "thing" }),
        w("a screen", "màn hình", "screen", "Look at the screen.", "Nhìn vào màn hình.", { tag: "thing" }),
        w("a webpage", "trang web", "webpage", "Mia’s drawings are on her webpage.", "Tranh của Mia ở trên trang web của bạn ấy.", { tag: "web" }),
        w("photos", "ảnh", "photos", "I upload my photos to share them.", "Mình tải ảnh lên để chia sẻ.", { tag: "mail" }),
        w("music", "âm nhạc", "music", "She downloads music from the Internet.", "Bạn ấy tải nhạc từ Internet.", { tag: "web" }),
        w("the Internet", "mạng Internet", "internet", "We have wifi, so we can connect to the Internet.", "Nhà mình có wifi nên có thể kết nối Internet.", { tag: "web" }),
        w("a printer", "máy in", "printer", "My report has been printed on the printer.", "Bài báo cáo của mình đã được in bằng máy in.", { tag: "thing" }),
      ],
      chant: {
        title: "What can you do on your computer?", titleVi: "Em làm được gì trên máy tính?",
        note: "Our own chant for practice, not the song in the book. Sing the book’s song with the class audio (Student Book page 65).",
        noteVi: "Bài vè luyện tập của trang này, không phải bài hát trong sách. Hát bài trong sách với đĩa trên lớp (trang 65).",
        lines: [
          { line: "Type your password and ___ on.", answer: "log", image: img("password") },
          { line: "___ to the Internet, the wifi is on.", answer: "Connect", image: img("internet") },
          { line: "___ the Web for a song or two.", answer: "Surf", image: img("surf") },
          { line: "___ the music, it’s all for you!", answer: "Download", image: img("music") },
          { line: "Take a photo, ___ it to a mail.", answer: "attach", image: img("photos") },
          { line: "___ your drawings, show them all.", answer: "Upload", image: img("webpage") },
          { line: "When you’re finished, log ___, too.", answer: "off", image: img("log-off") },
        ],
        last: "That’s what a computer can do!",
      },
      quiz: {
        title: "The unit quiz", titleVi: "Câu đố ôn tập",
        items: [
          ["(verb) to send a photo or a file with an email. What is the word?", "attach"],
          ["What does the club win in the story?", "a new computer"],
          ["What is the opposite of connect?", "disconnect"],
          ["Correct the sentence: You will given ten new laptops.", "You will be given ten new laptops."],
          ["Correct the sentence: The cookies has been eaten.", "The cookies have been eaten."],
          ["Make a question: The film will be shown at school.", "Will the film be shown at school?"],
          ["Why was the first mouse called a mouse?", "Because the wire looked like a tail."],
          ["Where do the Internet cables lie?", "On the bottom of the ocean."],
          ["What are two meanings of right?", "correct, and the opposite of left"],
          ["How often do you watch videos?", "Answer about you! For example: I watch videos every day."],
        ],
      },
      grammar: { title: "Fix the sentence", titleVi: "Sửa câu", steps: [
        { step: "Step 1 · will be", title: "Don’t forget be", titleVi: "Đừng quên be", formula: "will + be + past participle",
          arrows: [["will given", "will be given", "Thiếu be → thêm be."], ["will been given", "will be given", "Sau will dùng be, không dùng been."]],
          en: "The future passive always has will be.", vi: "Bị động tương lai luôn có will be.", image: img("laptops"),
          examples: [["You will be given ten new laptops.", "Các bạn sẽ được tặng mười máy tính xách tay mới."]] },
        { step: "Step 2 · has or have", title: "One or many?", titleVi: "Một hay nhiều?", formula: "one thing + has been · many things + have been",
          arrows: [["The cookies has been eaten.", "The cookies have been eaten.", "cookies số nhiều → have."], ["The floor have been cleaned.", "The floor has been cleaned.", "floor số ít → has."]],
          en: "Check the thing: one or many?", vi: "Xem vật đó là một hay nhiều.", images: [img("cookies-eaten"), img("floor-cleaned")],
          examples: [["The cookies have been eaten.", "Bánh quy đã được ăn hết."]] },
        { step: "Step 3 · Questions", title: "Will or Has first", titleVi: "Will hoặc Has đứng đầu", formula: "Will + thing + be + participle? · Has + thing + been + participle?",
          arrows: [["The film will be shown.", "Will the film be shown?", "will lên đầu câu."], ["The store has been closed.", "Has the store been closed?", "has lên đầu câu."]],
          en: "Move will or has to the front.", vi: "Đưa will hoặc has lên đầu câu.", image: img("film-shown"),
          examples: [["Will the film be shown at school?", "Bộ phim sẽ được chiếu ở trường chứ?"], ["Has the store been closed?", "Cửa hàng đã đóng cửa chưa?"]] },
      ], slides: [
        { step: 1, bad: "You will given ten new laptops.", line: "[who:You] [be:will be] [key:given] [plain:ten new laptops].", vi: "Các bạn sẽ được tặng mười máy tính xách tay mới." },
        { step: 2, bad: "The cookies has been eaten.", line: "[who:The cookies] [be:have been] [key:eaten].", vi: "Bánh quy đã được ăn hết." },
        { step: 2, bad: "The floor have been cleaned.", line: "[who:The floor] [be:has been] [key:cleaned].", vi: "Sàn nhà đã được lau." },
        { step: 3, image: img("film-shown"), top: "Will …?", build: [["[be:Will]", "có … không"], ["[who:the film]", "bộ phim"], ["[be:be] [key:shown]", "được chiếu"], ["[plain:at school]?", "ở trường"]], vi: "Bộ phim sẽ được chiếu ở trường chứ?" },
        { step: 3, image: img("store-closed"), ask: { q: "[who:The store] [be:has been] [key:closed]. → ?", a: "[be:Has] [who:the store] [be:been] [key:closed]?" }, vi: "Đổi thành câu hỏi.", aVi: "Cửa hàng đã đóng cửa chưa?" },
        { step: 1, image: img("printer"), ask: { q: "[who:My report] [be:will / will be] [key:printed] [plain:tomorrow].", a: "[who:My report] [be:will be] [key:printed] [plain:tomorrow]." }, vi: "Chọn đúng: will hay will be?", aVi: "Bài báo cáo của mình sẽ được in vào ngày mai." },
      ] },
      oops: { wrong: "Has the cookies been eaten?", right: "Have the cookies been eaten?", tip: "Many things: ask with Have.", tipVi: "Nhiều vật: hỏi bằng Have." },
    },
  ];

  /* questions: 9 or 10 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "What is the children’s design?", ["a bike that can fly", "a robot", "a computer game"], { image: img("story-1"), hint: "Look at Kate’s drawing." });
  mc("l1-02", "1", "What happens when you pedal backwards?", ["Air is pushed into the balloon.", "The bike stops.", "The computer turns on."], { image: img("story-2"), hint: "Read Ed’s line in panel 2." });
  mc("l1-03", "1", "How do you land the flying bike?", ["You push a device.", "You pedal faster.", "You jump off."], { image: img("story-3"), hint: "Read panel 3." });
  tf("l1-04", "1", "The flying bike is good for the environment.", true, { image: img("story-3"), hint: "Fin says so in panel 3." });
  tf("l1-05", "1", "The children won the trip in the hot-air balloon.", false, { image: img("story-5"), hint: "Fin says, “I’m afraid not.”" });
  mc("l1-06", "1", "Which place did the flying bike get?", ["second", "first", "third"], { image: img("story-5"), hint: "It came in …" });
  mc("l1-07", "1", "What has the club won?", ["a new computer", "a hot-air balloon", "a flying bike"], { image: img("story-6"), hint: "Read the last panel." });
  mc("l1-08", "1", "Who is the letter from?", ["the man at the museum", "Kate’s mom", "the school"], { image: img("story-4"), hint: "Fin has a letter from the museum." });
  tf("l1-09", "1", "The man at the museum says the designs were all very imaginative.", true, { image: img("story-4"), hint: "Read panel 4." });
  scramble("l1-10", "1", "You’ve won a new computer!", { image: img("story-6"), hint: "Start with You’ve." });

  mc("l2-01", "2", "I give my password to start using the computer. I ___.", ["log on", "log off", "disconnect"], { image: img("log-on"), hint: "To start." });
  mc("l2-02", "2", "I stop using the computer and my email. I ___.", ["log off", "log on", "upload"], { image: img("log-off"), hint: "To finish." });
  mc("l2-03", "2", "I send a photo with my email. I ___ it.", ["attach", "surf", "connect"], { image: img("attach"), hint: "It goes with the email." });
  mc("l2-04", "2", "She copies a song from the Internet onto her computer. She ___ it.", ["downloads", "uploads", "attaches"], { image: img("download"), hint: "From the Internet to her computer." });
  mc("l2-05", "2", "He puts his drawings from his computer onto his webpage. He ___ them.", ["uploads", "downloads", "logs off"], { image: img("upload"), hint: "From his computer to the Internet." });
  mc("l2-06", "2", "I look at lots of different websites. I ___ the Internet.", ["surf", "attach", "log off"], { image: img("surf"), hint: "Like riding waves." });
  tf("l2-07", "2", "disconnect is the opposite of connect.", true, { image: img("disconnect"), hint: "dis- makes the opposite." });
  mc("l2-08", "2", "Which sentence uses mouse as an animal?", ["The mouse ate the cheese.", "Click with the mouse.", "My mouse has a wire."], { image: img("mouse-animal"), hint: "Animals eat." });
  mc("l2-09", "2", "“That is the right answer.” Here, right means ___.", ["correct", "on the right side", "left"], { image: img("right-answer"), hint: "Not a direction." });
  blank("l2-10", "2", "I connect my computer ___ the Internet.", "to", [], { image: img("connect"), hint: "connect … to …" });

  mc("l3-01", "3", "You will ___ given ten new laptops.", ["be", "been", "being"], { image: img("laptops"), hint: "will + be + past participle." });
  mc("l3-02", "3", "You ___ given any software.", ["won’t be", "won’t", "aren’t be"], { image: img("software"), hint: "Negative: won’t be." });
  mc("l3-03", "3", "___ the computers be sent to our school?", ["Will", "Are", "Have"], { image: img("computers-sent"), hint: "Future question." });
  mc("l3-04", "3", "Will the film be shown at school? Yes, it ___.", ["will", "is", "does"], { image: img("film-shown"), hint: "Short answer with will." });
  mc("l3-05", "3", "The children will be collected ___ bus at nine o’clock.", ["by", "with", "on"], { image: img("bus-collect"), hint: "by + how." });
  mc("l3-06", "3", "The trip will be ___ by the teachers.", ["filmed", "film", "filming"], { image: img("trip-filmed"), hint: "Past participle." });
  tf("l3-07", "3", "“Lunch won’t be provided” means the school will give us lunch.", false, { image: img("packed-lunch"), hint: "won’t = will not." });
  mc("l3-08", "3", "Will we be given a map? Yes, we ___.", ["will", "won’t be", "are"], { image: img("museum-tour"), hint: "Yes, … will." });
  blank("l3-09", "3", "The class will be ___ on a tour of the museum. (take)", "taken", [], { image: img("museum-tour"), hint: "take → taken." });
  scramble("l3-10", "3", "Will the computers be sent to our school?", { image: img("computers-sent"), hint: "Start with Will." });

  mc("l4-01", "4", "Chip ___ been fixed.", ["has", "have", "is"], { image: img("chip-fixed"), hint: "One robot → has." });
  mc("l4-02", "4", "These wires ___ been disconnected!", ["have", "has", "are"], { image: img("wires-disconnected"), hint: "Many wires → have." });
  mc("l4-03", "4", "Has your battery been ___ out?", ["taken", "take", "took"], { image: img("battery-out"), hint: "Past participle of take." });
  mc("l4-04", "4", "Has the floor been cleaned? No, it ___. It is very dirty.", ["hasn’t", "haven’t", "isn’t"], { image: img("floor-cleaned"), hint: "it → has / hasn’t." });
  mc("l4-05", "4", "Have the cookies been eaten? Yes, they ___.", ["have", "has", "are"], { image: img("cookies-eaten"), hint: "they → have." });
  mc("l4-06", "4", "I ___ been switched off.", ["haven’t", "hasn’t", "isn’t"], { image: img("chip-off"), hint: "I → have / haven’t." });
  tf("l4-07", "4", "The garbage has been collected today.", true, { image: img("garbage-collected"), hint: "The Professor took it out this morning." });
  mc("l4-08", "4", "Why isn’t Chip working?", ["His wires have been disconnected.", "He has been eaten.", "The store has been closed."], { image: img("wires-disconnected"), hint: "Look at the wires." });
  blank("l4-09", "4", "The store has been ___. It closes at six o’clock. (close)", "closed", [], { image: img("store-closed"), hint: "Add -d." });
  scramble("l4-10", "4", "Has the garbage been collected today?", { image: img("garbage-collected"), hint: "Start with Has." });

  mc("l5-01", "5", "Who was Charles Babbage?", ["a British inventor", "a computer mouse", "a museum"], { image: img("inventor"), hint: "Read paragraph 1." });
  mc("l5-02", "5", "What did Charles Babbage plan?", ["a math machine", "a flying bike", "a webpage"], { image: img("machine"), hint: "Read paragraph 1." });
  mc("l5-03", "5", "The first computer was ___. It filled a large room.", ["huge", "plastic", "tiny"], { image: img("huge-computer"), hint: "Very, very big." });
  tf("l5-04", "5", "The first computer weighed the same as six adult elephants.", true, { image: img("huge-computer"), hint: "Read paragraph 2." });
  mc("l5-05", "5", "What was the first computer mouse?", ["a small wooden box with wheels", "a plastic toy", "a big machine"], { image: img("first-mouse"), hint: "Read paragraph 3." });
  mc("l5-06", "5", "Why was it called a mouse?", ["The wire looked like a tail.", "It was very small.", "It was gray."], { image: img("wire"), hint: "Look at the wire." });
  mc("l5-07", "5", "Today a computer mouse is made of ___.", ["plastic", "wood", "paper"], { image: img("plastic"), hint: "Light and made in a factory." });
  mc("l5-08", "5", "You move the mouse to move the ___ around the screen.", ["cursor", "wire", "machine"], { image: img("cursor"), hint: "The little arrow." });
  tf("l5-09", "5", "The World Wide Web was invented in 1990.", true, { image: img("www"), hint: "Read paragraph 4." });
  blank("l5-10", "5", "In four years, 50 ___ people were using the Web!", "million", [], { image: img("www"), hint: "50 000 000." });

  mc("l6-01", "6", "How often does Ed play games online?", ["once a week", "every day", "never"], { image: img("games-online"), hint: "Only on Saturdays." });
  mc("l6-02", "6", "What does Ed do every day?", ["He searches for information.", "He plays games online.", "He video chats."], { image: img("search"), hint: "For his homework." });
  tf("l6-03", "6", "Kate watches videos every day.", true, { image: img("videos"), hint: "Read Kate’s answer." });
  tf("l6-04", "6", "Kate plays games online every day.", false, { image: img("games-online"), hint: "She says never." });
  mc("l6-05", "6", "Who does Kate video chat with?", ["her cousin", "her teacher", "Ed"], { image: img("video-chat"), hint: "Once a week." });
  mc("l6-06", "6", "___ often do you send an email?", ["How", "What", "Where"], { image: img("email"), hint: "How often …?" });
  mc("l6-07", "6", "Which is right?", ["I never play games online.", "I play never games online.", "I play games never online."], { hint: "never before the verb." });
  mc("l6-08", "6", "What do you like doing online? I like ___ videos.", ["watching", "watch", "watches"], { image: img("videos"), hint: "like + -ing." });
  blank("l6-09", "6", "I play games online ___ a week.", "once", [], { image: img("once-a-week"), hint: "One time." });
  scramble("l6-10", "6", "How often do you watch videos?", { image: img("videos"), hint: "Start with How." });

  mc("l7-01", "7", "What do you write first in a report?", ["an introduction", "the end", "a song"], { image: img("introduction"), hint: "It says what the report is about." });
  mc("l7-02", "7", "Which is a good question heading?", ["Who repairs the cables?", "Cables.", "I like cables."], { image: img("heading"), hint: "A heading can be a question." });
  mc("l7-03", "7", "How are computers around the world connected?", ["by cables", "by fishing nets", "by robots"], { image: img("cable"), hint: "Read the first section." });
  mc("l7-04", "7", "Where do the cables lie?", ["on the bottom of the ocean", "in the sky", "on top of mountains"], { image: img("ocean-cable"), hint: "Under the water." });
  tf("l7-05", "7", "Shark bites can break the cables.", true, { image: img("fishing-net"), hint: "Read the second section." });
  tf("l7-06", "7", "The Internet stops when one cable breaks.", false, { image: img("robot-repair"), hint: "There are lots of cables." });
  mc("l7-07", "7", "Who repairs the break in the cable?", ["a robot", "a fish", "a shark"], { image: img("robot-repair"), hint: "Read the last section." });
  mc("l7-08", "7", "Which words come last in a story?", ["At last,", "First,", "Then,"], { image: img("email"), hint: "Last = cuối cùng." });
  blank("l7-09", "7", "Put facts in the report, but check that they are ___.", "true", [], { image: img("fact"), hint: "Not false." });

  mc("l8-01", "8", "(verb) to send a photo or a file with an email. What is the word?", ["attach", "surf", "log off"], { image: img("photos"), hint: "Quiz question 1." });
  mc("l8-02", "8", "Which sentence is right?", ["You will be given ten new laptops.", "You will given ten new laptops.", "You will been given ten new laptops."], { image: img("laptops"), hint: "will + be + past participle." });
  mc("l8-03", "8", "Which sentence is right?", ["The cookies have been eaten.", "The cookies has been eaten.", "The cookies have eaten been."], { image: img("cookies-eaten"), hint: "Many cookies → have." });
  mc("l8-04", "8", "Make a question: “The film will be shown at school.”", ["Will the film be shown at school?", "Will be the film shown at school?", "The film will shown at school?"], { image: img("film-shown"), hint: "Will first." });
  mc("l8-05", "8", "I type my ___ to log on.", ["password", "printer", "cable"], { image: img("password"), hint: "A secret word." });
  mc("l8-06", "8", "What do you type on?", ["a keyboard", "a screen", "a cursor"], { image: img("keyboard"), hint: "It has letters." });
  blank("l8-07", "8", "Type your password and ___ on.", "log", [], { image: img("password"), hint: "The chant, line 1." });
  blank("l8-08", "8", "My report has been ___ on the printer. (print)", "printed", [], { image: img("printer"), hint: "Add -ed." });
  tf("l8-09", "8", "upload is the opposite of download.", true, { image: img("upload"), hint: "up and down." });
  scramble("l8-10", "8", "Has the store been closed?", { image: img("store-closed"), hint: "Start with Has." });

  mc("mx-01", "mix", "Which verb means “to look at lots of websites”?", ["surf", "attach", "log off"], { image: img("surf"), hint: "Lesson 2." });
  mc("mx-02", "mix", "The computers ___ sent to our school next week.", ["will be", "have been", "was"], { image: img("computers-sent"), hint: "next week = future." });
  mc("mx-03", "mix", "Look! The garbage ___ collected.", ["has been", "will been", "have been"], { image: img("garbage-collected"), hint: "It’s done now; garbage is one thing." });
  tf("mx-04", "mix", "The flying bike came in first.", false, { image: img("story-5"), hint: "The story." });
  mc("mx-05", "mix", "What was the first computer mouse made of?", ["wood", "plastic", "glass"], { image: img("first-mouse"), hint: "A small wooden box." });
  scramble("mx-06", "mix", "The trip will be filmed by the teachers.", { image: img("trip-filmed"), hint: "Start with The trip." });

  const collectIds = [["1", 5], ["2", 0], ["2", 3], ["2", 5], ["3", 0], ["4", 3], ["5", 2], ["5", 3], ["6", 3], ["7", 3], ["7", 7], ["8", 1]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff6-unit6-deep-sea-cable", title: "Deep-Sea Cable", titleWords: ["Deep-Sea", "Cable"], course: "Family and Friends 6 · Unit 6", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "a message from the club’s new computer travels along the Internet cable on the bottom of the ocean: dive down and follow it from one repeater station to the next, one station per lesson",
      navigation: "a map of the cable itself: one repeater station per lesson strung along a cable line that turns amber as each station’s words are played; then the repair dive, the question log and the games",
      signature: "words are message capsules that light up when heard; grammar is read off a sonar screen; the big review sends a repair robot to mend twelve breaks in the cable until the signal reaches the far shore",
      fonts: ["Maven Pro", "Nunito Sans"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["a glowing cable on the sea floor", "repeater stations", "message capsules", "sonar rings", "bubbles"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Under the sea, a long Internet cable glows with light pulses as it runs across the ocean floor past fish and seaweed, while Chip follows it in a little yellow submarine",
      line: "The club’s photos are on their way. Dive down, follow the cable past eight stations and mend every break.", lineVi: "Ảnh của câu lạc bộ đang được gửi đi. Lặn xuống, đi theo dây cáp qua tám trạm và nối lại mọi chỗ đứt.", start: "Dive in", focus: "50% 55%" },
    guide: { name: "Chip", image: img("chip"), alt: "Chip, a small round helper robot, waving",
      hello: "Hi, I’m Chip! The cable has been broken in twelve places. Answer the questions and it will be repaired!", helloVi: "Chào, mình là Chip! Dây cáp bị đứt ở mười hai chỗ. Trả lời câu hỏi để nối lại nhé!" },
    lessons,
    final: {
      intro: "The cable on the bottom of the ocean has been broken in twelve places. Answer a question to mend each break.",
      introVi: "Dây cáp dưới đáy đại dương bị đứt ở mười hai chỗ. Trả lời đúng để nối lại từng chỗ.",
      summary: [
        { lesson: "You’ve won!", lessonVi: "Các em đã thắng!", cue: "Did we win the trip?", cueVi: "Tụi em có thắng chuyến đi không?", reply: "I’m afraid not. But you’ve won a new computer!", replyVi: "Tiếc là không. Nhưng các em đã thắng một chiếc máy tính mới!", key: "I’m afraid not · You’ve won …", keyVi: "I’m afraid not (tiếc là không) · You’ve won … (bạn đã thắng …)" },
        { lesson: "Computer verbs", lessonVi: "Động từ về máy tính", cue: "What do you do first?", cueVi: "Bạn làm gì trước tiên?", reply: "I log on and connect to the Internet.", replyVi: "Mình đăng nhập và kết nối Internet.", key: "download from · upload to", keyVi: "tải xuống từ · tải lên đến" },
        { lesson: "The museum trip", lessonVi: "Chuyến đi bảo tàng", cue: "Will the trip be filmed?", cueVi: "Chuyến đi sẽ được quay phim chứ?", reply: "Yes, it will. It will be filmed by the teachers.", replyVi: "Có. Các thầy cô sẽ quay phim.", key: "will be + past participle", keyVi: "will be + quá khứ phân từ" },
        { lesson: "Fix Chip!", lessonVi: "Sửa Chip nào!", cue: "Has Chip been fixed?", cueVi: "Chip đã được sửa chưa?", reply: "Yes, he has. The wires have been connected.", replyVi: "Rồi. Dây đã được nối lại.", key: "has / have been + past participle", keyVi: "has / have been + quá khứ phân từ" },
        { lesson: "Computers: fun facts", lessonVi: "Máy tính: điều thú vị", cue: "Why was it called a mouse?", cueVi: "Vì sao gọi là con chuột?", reply: "Because the wire looked like a tail.", replyVi: "Vì sợi dây trông như cái đuôi.", key: "was called · was invented", keyVi: "được gọi là · được phát minh" },
        { lesson: "Online every day?", lessonVi: "Ngày nào cũng lên mạng?", cue: "How often do you watch videos?", cueVi: "Bạn xem video bao lâu một lần?", reply: "I watch videos every day.", replyVi: "Mình xem video mỗi ngày.", key: "every day · once a week · never", keyVi: "mỗi ngày · mỗi tuần một lần · không bao giờ" },
        { lesson: "My research report", lessonVi: "Báo cáo nghiên cứu", cue: "How does the Internet work?", cueVi: "Internet hoạt động thế nào?", reply: "Computers are connected by cables on the bottom of the ocean.", replyVi: "Máy tính được nối bằng cáp dưới đáy đại dương.", key: "introduction · question headings · facts", keyVi: "mở đầu · tiêu đề là câu hỏi · dữ kiện" },
        { lesson: "Power-up review", lessonVi: "Ôn tập tăng tốc", cue: "What can you do on your computer?", cueVi: "Em làm được gì trên máy tính?", reply: "I can surf the Web and download music.", replyVi: "Mình có thể lướt web và tải nhạc.", key: "Will … be …? · Has … been …?", keyVi: "Will … be …? · Has … been …?" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "broken",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} breaks mended", boardVi: "Đã nối {n}/{total} chỗ đứt",
      got: "Break mended: {word}!", gotVi: "Đã nối xong: {vi}!",
      all: "Cable repaired! The signal has reached the far shore.", allVi: "Dây cáp đã được sửa! Tín hiệu đã đến bờ bên kia.",
      some: "Keep going: more breaks to mend.", someVi: "Tiếp tục nào: còn chỗ đứt chưa nối.",
      again: "Dive again", againVi: "Lặn lại từ đầu",
      how: "Answer the question. A right answer mends the next break.",
      finish: "The club’s photos have arrived on the other side of the ocean!", cheerAll: "Signal restored!", cheerSome: "Good progress!",
    },
    questions: Q,
  };
})();
