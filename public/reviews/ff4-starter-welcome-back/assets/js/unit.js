/* Look How We've Grown, Family and Friends 4, Starter “Welcome back!” (Student Book pages 4–7).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/growchart.js.
   IMPORTANT: the Student Book was not at hand when this unit was built. The lessons, the story, the chant, the
   timetable and every example were written from what we know of the Family and Friends 4 Starter (back to school
   after the summer: the summer holiday in the past simple, daily routines and the time, school subjects and days,
   ordinal numbers and dates). Check them against the book and change what differs.
   Pictures: the scene and word pictures under assets/img/ are placeholders until the artwork is made
   (ART-PROMPTS.md has the prompt for each); the calendar pages date-*.webp and the clocks clock-*.webp are drawn
   by code, so their numbers and times are exact. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (zoom: [x %, y %, scale] for the close-up) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* ---------- Lesson 1 · Welcome back! (page 4) ---------- */
  const story = {
    title: "The first day back", titleVi: "Ngày đầu tiên trở lại trường", right: ["Max", "Leo"],
    panels: [
      { image: img("story-1"), alt: "Holly, Max, Amy and Leo run into their classroom on the first morning back", lines: [
        ["Holly", "Hooray! We’re back at school!", "Hoan hô! Bọn mình quay lại trường rồi!"],
        ["Max", "Welcome back, everyone!", "Chào mừng mọi người quay lại!"]] },
      { image: img("story-2"), alt: "Amy and Leo stand by the height chart on the classroom wall and talk", lines: [
        ["Amy", "What did you do in the summer, Leo?", "Anh đã làm gì vào mùa hè vậy, Leo?"],
        ["Leo", "I went camping with Dad. It was great!", "Anh đi cắm trại với bố. Vui lắm!"]] },
      { image: img("story-3"), alt: "Max shows a photo of a lake on his tablet while Holly listens", lines: [
        ["Holly", "We visited our grandma. We swam in the lake every day.", "Bọn mình về thăm bà. Ngày nào bọn mình cũng bơi ở hồ."],
        ["Max", "And I rode my new bike!", "Còn anh thì đạp chiếc xe đạp mới!"]] },
      { image: img("story-4"), alt: "The four children stand against the height chart while the teacher draws pencil lines above their heads", lines: [
        ["Amy", "I read a lot of books. Look! We’re all taller now.", "Em đọc rất nhiều sách. Nhìn kìa! Bọn mình đều cao hơn rồi."],
        ["Leo", "Hello, new school year!", "Xin chào, năm học mới!"]] },
    ],
  };

  const summer = [
    w("went to the beach", "đi biển", "beach", "I went to the beach.", "Mình đã đi biển.", { zoom: [50, 40, 2.2] }),
    w("visited my grandma", "thăm bà", "grandma", "I visited my grandma.", "Mình đã đi thăm bà.", { zoom: [42, 34, 2.2] }),
    w("went camping", "đi cắm trại", "camping", "Leo went camping with Dad.", "Leo đã đi cắm trại với bố.", { zoom: [55, 50, 2.2] }),
    w("rode my bike", "đạp xe đạp", "bike", "Max rode his new bike.", "Max đã đạp chiếc xe đạp mới.", { zoom: [50, 60, 2.2] }),
    w("played soccer", "chơi bóng đá", "soccer", "We played soccer in the park.", "Bọn mình đã chơi bóng đá ở công viên.", { zoom: [48, 62, 2.2] }),
    w("swam in the lake", "bơi ở hồ", "lake", "We swam in the lake every day.", "Ngày nào bọn mình cũng bơi ở hồ.", { zoom: [50, 55, 2.2] }),
    w("read books", "đọc sách", "books", "Amy read a lot of books.", "Amy đã đọc rất nhiều sách.", { zoom: [50, 45, 2.2] }),
    w("watched movies", "xem phim", "movies", "We watched movies at home.", "Bọn mình đã xem phim ở nhà.", { zoom: [50, 40, 2.2] }),
  ];

  /* ---------- Lesson 2 · My day (page 5) ---------- */
  const day = [
    w("get up", "thức dậy", "get-up", "I get up at seven o’clock.", "Mình thức dậy lúc bảy giờ.", { time: "7:00" }),
    w("get dressed", "mặc quần áo", "get-dressed", "I get dressed at seven fifteen.", "Mình mặc quần áo lúc bảy giờ mười lăm.", { time: "7:15" }),
    w("have breakfast", "ăn sáng", "breakfast", "I have breakfast at half past seven.", "Mình ăn sáng lúc bảy giờ rưỡi.", { time: "7:30" }),
    w("go to school", "đi học", "go-to-school", "I go to school at eight o’clock.", "Mình đi học lúc tám giờ.", { time: "8:00" }),
    w("have lunch", "ăn trưa", "lunch", "We have lunch at twelve o’clock.", "Bọn mình ăn trưa lúc mười hai giờ.", { time: "12:00" }),
    w("go home", "về nhà", "go-home", "I go home at four o’clock.", "Mình về nhà lúc bốn giờ.", { time: "4:00" }),
    w("do my homework", "làm bài tập về nhà", "homework", "I do my homework at five o’clock.", "Mình làm bài tập về nhà lúc năm giờ.", { time: "5:00" }),
    w("go to bed", "đi ngủ", "bed", "I go to bed at nine o’clock.", "Mình đi ngủ lúc chín giờ.", { time: "9:00" }),
  ];

  /* ---------- Lesson 3 · School days (page 6) ---------- */
  const subjects = [
    w("English", "tiếng Anh", "english", "We have English on Monday.", "Bọn mình học tiếng Anh vào thứ Hai."),
    w("math", "toán", "math", "We have math on Tuesday.", "Bọn mình học toán vào thứ Ba."),
    w("science", "khoa học", "science", "Science is my favorite subject.", "Khoa học là môn mình thích nhất."),
    w("art", "mỹ thuật", "art", "We have art on Thursday.", "Bọn mình học mỹ thuật vào thứ Năm."),
    w("music", "âm nhạc", "music", "We sing in music.", "Bọn mình hát trong giờ âm nhạc."),
    w("P.E.", "thể dục", "pe", "We have P.E. on Friday.", "Bọn mình học thể dục vào thứ Sáu.", { say: "P E" }),
    w("history", "lịch sử", "history", "We learn about the past in history.", "Bọn mình học về ngày xưa trong giờ lịch sử."),
    w("geography", "địa lý", "geography", "We look at maps in geography.", "Bọn mình xem bản đồ trong giờ địa lý."),
  ];
  /* Leo's class timetable: the timetable slide of the presentation and the timetable card on the page */
  const timetable = {
    title: "Leo’s timetable", titleVi: "Thời khóa biểu của Leo",
    days: [["Monday", "Thứ Hai"], ["Tuesday", "Thứ Ba"], ["Wednesday", "Thứ Tư"], ["Thursday", "Thứ Năm"], ["Friday", "Thứ Sáu"]],
    rows: [ /* two lessons a day, morning then afternoon */
      ["English", "math", "science", "art", "P.E."],
      ["music", "history", "geography", "English", "math"],
    ],
    source: "Our own timetable, written for this review.", sourceVi: "Thời khóa biểu do chúng mình tự soạn cho bài ôn này.",
  };

  /* ---------- Lesson 4 · Dates (page 7) ---------- */
  const dates = [
    w("first", "thứ nhất (ngày mùng 1)", "date-1st", "School starts on the first of September.", "Năm học bắt đầu vào ngày mùng một tháng Chín.", { short: "1st", fit: true }),
    w("second", "thứ hai (ngày mùng 2)", "date-2nd", "My birthday is on the second of May.", "Sinh nhật mình vào ngày mùng hai tháng Năm.", { short: "2nd", fit: true }),
    w("third", "thứ ba (ngày mùng 3)", "date-3rd", "Max’s birthday is on the third of June.", "Sinh nhật Max vào ngày mùng ba tháng Sáu.", { short: "3rd", fit: true }),
    w("fourth", "thứ tư (ngày mùng 4)", "date-4th", "The party is on the fourth of July.", "Bữa tiệc vào ngày mùng bốn tháng Bảy.", { short: "4th", fit: true }),
    w("fifth", "thứ năm (ngày mùng 5)", "date-5th", "Holly’s birthday is on the fifth of March.", "Sinh nhật Holly vào ngày mùng năm tháng Ba.", { short: "5th", fit: true }),
    w("tenth", "thứ mười (ngày mùng 10)", "date-10th", "The school trip is on the tenth of October.", "Chuyến dã ngoại của trường vào ngày mùng mười tháng Mười.", { short: "10th", fit: true }),
    w("twelfth", "thứ mười hai (ngày 12)", "date-12th", "Amy’s birthday is on the twelfth of April.", "Sinh nhật Amy vào ngày mười hai tháng Tư.", { short: "12th", fit: true }),
    w("twentieth", "thứ hai mươi (ngày 20)", "date-20th", "Leo’s birthday is on the twentieth of November.", "Sinh nhật Leo vào ngày hai mươi tháng Mười Một.", { short: "20th", fit: true }),
  ];

  const lessons = [
    {
      id: "1", title: "Welcome back!", titleVi: "Chào mừng trở lại!", sub: "What did the children do in the summer?", subVi: "Các bạn nhỏ đã làm gì vào mùa hè?",
      stop: img("story-1"), page: 4, cols: 4,
      words: summer,
      story,
      grammar: { title: "Talk about the summer", titleVi: "Kể về mùa hè", steps: [
        { step: "Step 1 · Was / were · Đã là", title: "Say how it was", titleVi: "Nói mọi thứ đã thế nào", formula: "It + was + adjective\nWe / They + were + place",
          arrows: [["It is sunny.", "It was sunny.", "Chuyện đã qua → is đổi thành was."],
            ["We are at the beach.", "We were at the beach.", "Đã qua, nhiều người → are đổi thành were."],
            ["We was happy.", "We were happy.", "We, you, they → dùng were, không dùng was."]],
          en: "For the past, say was or were.", vi: "Nói về chuyện đã qua thì dùng was hoặc were.", image: img("beach"),
          examples: [["It was great!", "Vui lắm!"], ["We were at the beach.", "Bọn mình đã ở bãi biển."]] },
        { step: "Step 2 · Past verbs · Động từ quá khứ", title: "Say what you did", titleVi: "Nói em đã làm gì", formula: "I / He / We + past verb + the rest",
          arrows: [["visit", "visited", "Động từ có quy tắc → thêm ed."],
            ["play", "played", "play → played, watch → watched."],
            ["go", "went", "Động từ bất quy tắc → học thuộc: go → went."],
            ["swim, ride, read", "swam, rode, read", "swim → swam, ride → rode, read → read (đọc là “red”)."]],
          en: "Past verbs often end in ed. Some verbs change.", vi: "Động từ quá khứ thường thêm ed. Một số động từ đổi hẳn.", image: img("camping"),
          examples: [["I visited my grandma.", "Mình đã đi thăm bà."], ["Leo went camping with Dad.", "Leo đã đi cắm trại với bố."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about the summer", titleVi: "Hỏi về mùa hè", formula: "What + did + you + do? → I + past verb\nDid + you + verb? → Yes, I did. / No, I didn’t.",
          arrows: [["You went camping.", "Did you go camping?", "Câu hỏi → Did đứng đầu, động từ về dạng gốc (go)."],
            ["Did you went?", "Did you go?", "Đã có did → không dùng went."],
            ["Yes, I went.", "Yes, I did.", "Trả lời ngắn → Yes, I did. / No, I didn’t."]],
          en: "Ask with did. The verb after did does not change.", vi: "Hỏi với did. Động từ sau did để nguyên dạng.", image: img("story-2"),
          examples: [["What did you do in the summer?", "Bạn đã làm gì vào mùa hè?"], ["Did you go to the beach? Yes, I did.", "Bạn có đi biển không? Có."]] },
      ], slides: [
        { step: 1, image: img("beach"), top: "Then, not now", pair: ["It is sunny.", "It was sunny."], mark: "→", vi: "Chuyện đã qua: is → was", say: "It is sunny. It was sunny." },
        { step: 1, image: img("beach"), top: "How was it?", build: [["[who:It]", "trời, nó"], ["[be:was]", "đã"], ["[key:sunny].", "nắng"]], vi: "Trời đã nắng." },
        { step: 1, image: img("lake"), top: "Many people", build: [["[who:We]", "bọn mình"], ["[be:were]", "đã ở"], ["[plain:at the lake].", "ở hồ"]], vi: "Bọn mình đã ở hồ." },
        { step: 1, bad: "We was happy.", line: "[who:We] [be:were] [key:happy].", vi: "We đi với were." },
        { step: 2, image: img("grandma"), top: "Add ed", pair: ["visit", "visited"], mark: "→", vi: "Thêm ed: visit → visited", say: "visit. visited." },
        { step: 2, image: img("grandma"), build: [["[who:I]", "mình"], ["[key:visited]", "đã thăm"], ["[plain:my grandma].", "bà của mình"]], vi: "Mình đã đi thăm bà." },
        { step: 2, image: img("camping"), top: "It changes!", pair: ["go", "went"], mark: "→", vi: "go → went (không thêm ed)", say: "go. went." },
        { step: 2, image: img("camping"), build: [["[who:Leo]", "Leo"], ["[key:went]", "đã đi"], ["[plain:camping].", "cắm trại"]], vi: "Leo đã đi cắm trại." },
        { step: 2, image: img("lake"), top: "It changes!", pair: ["swim", "swam"], mark: "→", vi: "swim → swam", say: "swim. swam." },
        { step: 2, bad: "I goed to the beach.", line: "[who:I] [key:went] [plain:to the beach].", vi: "go → went, không phải goed." },
        { step: 3, image: img("story-2"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:did]", "đã"], ["[who:you]", "bạn"], ["[key:do]?", "làm"]], vi: "Bạn đã làm gì?" },
        { step: 3, image: img("bike"), top: "Yes or no?", build: [["[be:Did]", "có … không"], ["[who:you]", "bạn"], ["[key:ride]", "đạp"], ["[plain:your bike]?", "xe đạp của bạn"]], vi: "Bạn có đạp xe không?" },
        { step: 3, pair: ["didn’t", "did not"], vi: "didn’t là cách viết ngắn của did not", say: "didn’t. did not." },
        { step: 3, bad: "Did you went camping?", line: "[be:Did] [who:you] [key:go] [plain:camping]?", vi: "Sau did, động từ để nguyên: go." },
        { step: 3, image: img("soccer"), ask: { q: "[ask:What] [be:did] [who:you] [key:do]?", a: "[who:I] [key:played] [plain:soccer]." }, vi: "Bạn đã làm gì?", aVi: "Mình đã chơi bóng đá." },
        { step: 3, image: img("beach"), ask: { q: "[be:Did] [who:you] [key:go] [plain:to the beach]?", a: "[plain:Yes,] [who:I] [be:did]." }, vi: "Bạn có đi biển không?", aVi: "Có, mình có đi." },
      ] },
      oops: { wrong: "Did you went to the beach?", right: "Did you go to the beach?", tip: "After did, the verb doesn’t change.", tipVi: "Sau did, động từ giữ nguyên dạng gốc." },
    },
    {
      id: "2", title: "My day", titleVi: "Một ngày của em", sub: "What time do you get up?", subVi: "Em thức dậy lúc mấy giờ?",
      stop: img("morning-rush"), page: 5, cols: 4,
      words: day,
      chant: {
        title: "The tick-tock chant", titleVi: "Bài vè tích tắc",
        lines: [
          ["Tick tock, tick tock, it’s seven o’clock.", "Tích tắc, tích tắc, bảy giờ rồi.", "seven"],
          ["I get up, I get dressed, I have breakfast with the rest.", "Mình thức dậy, mặc quần áo, ăn sáng cùng cả nhà.", "get up"],
          ["Tick tock, tick tock, it’s eight o’clock.", "Tích tắc, tích tắc, tám giờ rồi.", "eight"],
          ["I go to school, I say hello, and off to class we go!", "Mình đi học, mình chào bạn, rồi cả lớp vào học!", "go to school"],
          ["Tick tock, tick tock, it’s nine o’clock.", "Tích tắc, tích tắc, chín giờ rồi.", "nine"],
          ["I go to bed and close my eyes. Good night, stars up in the sky!", "Mình đi ngủ và nhắm mắt. Chúc ngủ ngon, những vì sao trên trời!", "go to bed"],
        ],
        source: "Our own chant, written for this review (not the book’s).", sourceVi: "Bài vè do chúng mình tự soạn cho bài ôn này (không phải bài trong sách).",
      },
      grammar: { title: "Times and routines", titleVi: "Giờ giấc và việc hằng ngày", steps: [
        { step: "Step 1 · The time · Giờ", title: "Say the time", titleVi: "Nói giờ", formula: "It’s + number + o’clock\nIt’s + half past + number",
          arrows: [["7:00", "It’s seven o’clock.", "Giờ đúng → số + o’clock."],
            ["7:30", "It’s half past seven.", "Rưỡi → half past + số."],
            ["It seven o’clock.", "It’s seven o’clock.", "Cần ’s (is) sau It."]],
          en: "Say o’clock for the hour and half past for thirty.", vi: "Giờ đúng dùng o’clock, giờ rưỡi dùng half past.", images: [img("clock-0700"), img("clock-0730")],
          examples: [["It’s seven o’clock.", "Bây giờ là bảy giờ."], ["It’s half past seven.", "Bây giờ là bảy giờ rưỡi."]] },
        { step: "Step 2 · I · Em", title: "Say when you do it", titleVi: "Nói em làm việc đó lúc nào", formula: "I / We + verb + at + time",
          arrows: [["I get up. 7:00", "I get up at seven o’clock.", "Nói giờ → thêm at trước giờ."],
            ["I get up in seven.", "I get up at seven.", "Giờ giấc đi với at, không dùng in."]],
          en: "Put at before the time.", vi: "Đặt at trước giờ.", image: img("get-up"),
          examples: [["I get up at seven o’clock.", "Mình thức dậy lúc bảy giờ."], ["We have lunch at twelve o’clock.", "Bọn mình ăn trưa lúc mười hai giờ."]] },
        { step: "Step 3 · He / She · Bạn ấy", title: "Say what someone does", titleVi: "Nói bạn khác làm gì", formula: "He / She + verb + s + at + time",
          arrows: [["I get up.", "He gets up.", "He, she → động từ thêm s."],
            ["I go to school.", "She goes to school.", "go → goes, do → does (thêm es)."],
            ["I have lunch.", "He has lunch.", "have → has."]],
          en: "With he or she, the verb takes s.", vi: "Với he hoặc she, động từ thêm s.", image: img("go-to-school"),
          examples: [["Holly gets up at seven o’clock.", "Holly thức dậy lúc bảy giờ."], ["Max goes to school at eight o’clock.", "Max đi học lúc tám giờ."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Ask about the time", titleVi: "Hỏi giờ", formula: "What time + do + you + verb? → I + verb + at + time",
          arrows: [["You get up at seven.", "What time do you get up?", "Hỏi giờ → What time + do + you + động từ."],
            ["What time you get up?", "What time do you get up?", "Câu hỏi cần do."],
            ["What time does he get up?", "He gets up at seven.", "Hỏi về he, she → does; trả lời có s."]],
          en: "Ask What time do you …? Answer with at.", vi: "Hỏi What time do you …? Trả lời với at.", image: img("breakfast"),
          examples: [["What time do you have breakfast?", "Bạn ăn sáng lúc mấy giờ?"], ["I have breakfast at half past seven.", "Mình ăn sáng lúc bảy giờ rưỡi."]] },
      ], slides: [
        { step: 1, image: img("clock-0700"), top: "On the hour", build: [["[who:It|be:’s]", "bây giờ là"], ["[key:seven]", "bảy"], ["[plain:o’clock].", "giờ"]], vi: "Bây giờ là bảy giờ." },
        { step: 1, image: img("clock-0730"), top: "Half past", build: [["[who:It|be:’s]", "bây giờ là"], ["[plain:half past]", "rưỡi, quá nửa"], ["[key:seven].", "bảy"]], vi: "Bây giờ là bảy giờ rưỡi." },
        { step: 1, pair: ["It’s", "It is"], vi: "It’s là cách nói ngắn của It is", say: "It’s. It is." },
        { step: 1, image: img("clock-1200"), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:twelve] [plain:o’clock]." }, vi: "Bây giờ là mấy giờ?", aVi: "Bây giờ là mười hai giờ." },
        { step: 2, image: img("get-up"), top: "At + time", build: [["[who:I]", "mình"], ["[key:get up]", "thức dậy"], ["[plain:at]", "lúc"], ["[plain:seven o’clock].", "bảy giờ"]], vi: "Mình thức dậy lúc bảy giờ." },
        { step: 2, image: img("lunch"), build: [["[who:We]", "bọn mình"], ["[key:have lunch]", "ăn trưa"], ["[plain:at twelve o’clock].", "lúc mười hai giờ"]], vi: "Bọn mình ăn trưa lúc mười hai giờ." },
        { step: 2, bad: "I get up in seven o’clock.", line: "[who:I] [key:get up] [plain:at seven o’clock].", vi: "Giờ giấc đi với at." },
        { step: 3, image: img("get-up"), top: "Add s", pair: ["I get up.", "Holly gets up."], mark: "→", vi: "He, she → thêm s", say: "I get up. Holly gets up." },
        { step: 3, image: img("go-to-school"), build: [["[who:Max]", "Max"], ["[key:goes]", "đi"], ["[plain:to school]", "học"], ["[plain:at eight o’clock].", "lúc tám giờ"]], vi: "Max đi học lúc tám giờ." },
        { step: 3, image: img("homework"), top: "do → does", pair: ["I do my homework.", "She does her homework."], mark: "→", vi: "do → does, my → her", say: "I do my homework. She does her homework." },
        { step: 3, bad: "Leo have lunch at twelve.", line: "[who:Leo] [key:has] [plain:lunch at twelve].", vi: "He, she → have đổi thành has." },
        { step: 4, image: img("breakfast"), top: "Ask", build: [["[ask:What time]", "mấy giờ"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:have breakfast]?", "ăn sáng"]], vi: "Bạn ăn sáng lúc mấy giờ?" },
        { step: 4, image: img("bed"), ask: { q: "[ask:What time] [be:do] [who:you] [key:go to bed]?", a: "[who:I] [key:go to bed] [plain:at nine o’clock]." }, vi: "Bạn đi ngủ lúc mấy giờ?", aVi: "Mình đi ngủ lúc chín giờ." },
        { step: 4, image: img("go-home"), ask: { q: "[ask:What time] [be:does] [who:Amy] [key:go home]?", a: "[who:She] [key:goes home] [plain:at four o’clock]." }, vi: "Amy về nhà lúc mấy giờ?", aVi: "Bạn ấy về nhà lúc bốn giờ." },
      ] },
      oops: { wrong: "She get up at seven o’clock.", right: "She gets up at seven o’clock.", tip: "He or she: the verb takes s.", tipVi: "He hoặc she: động từ phải thêm s." },
    },
    {
      id: "3", title: "School days", titleVi: "Những ngày đi học", sub: "What do we have on Monday?", subVi: "Thứ Hai mình học môn gì?",
      stop: img("classroom"), page: 6, cols: 4,
      words: subjects,
      timetable,
      grammar: { title: "Subjects and days", titleVi: "Môn học và các thứ", steps: [
        { step: "Step 1 · On · Vào thứ", title: "Say the day", titleVi: "Nói môn học vào thứ mấy", formula: "We + have + subject + on + day",
          arrows: [["We have math. Tuesday", "We have math on Tuesday.", "Thứ trong tuần → on + thứ."],
            ["on monday", "on Monday", "Tên thứ luôn viết hoa chữ đầu."],
            ["We have English in Monday.", "We have English on Monday.", "Thứ đi với on, không dùng in."]],
          en: "Put on before the day.", vi: "Đặt on trước thứ trong tuần.", image: img("math"),
          examples: [["We have math on Tuesday.", "Bọn mình học toán vào thứ Ba."], ["We have art on Thursday.", "Bọn mình học mỹ thuật vào thứ Năm."]] },
        { step: "Step 2 · When · Khi nào", title: "Ask when", titleVi: "Hỏi khi nào", formula: "When + do + we + have + subject? → On + day.",
          arrows: [["We have art on Thursday.", "When do we have art?", "Hỏi thứ mấy → When do we have …?"],
            ["When we have art?", "When do we have art?", "Câu hỏi cần do."],
            ["We have art on Thursday.", "On Thursday.", "Trả lời ngắn → On + thứ."]],
          en: "Ask When do we have …? Answer On + the day.", vi: "Hỏi When do we have …? Trả lời On + thứ.", image: img("art"),
          examples: [["When do we have art? On Thursday.", "Khi nào bọn mình học mỹ thuật? Vào thứ Năm."], ["When do we have P.E.? On Friday.", "Khi nào bọn mình học thể dục? Vào thứ Sáu."]] },
        { step: "Step 3 · Favorite · Thích nhất", title: "Say your favorite subject", titleVi: "Nói môn em thích nhất", formula: "What’s + your + favorite subject? → My favorite subject + is + subject.",
          arrows: [["I like science best.", "My favorite subject is science.", "Môn thích nhất → My favorite subject is …"],
            ["My favorite subject science.", "My favorite subject is science.", "Cần is trước tên môn học."],
            ["your", "my", "Hỏi your (của bạn) → trả lời my (của mình)."]],
          en: "Say My favorite subject is …", vi: "Nói My favorite subject is …", image: img("science"),
          examples: [["What’s your favorite subject?", "Môn học bạn thích nhất là gì?"], ["My favorite subject is science.", "Môn mình thích nhất là khoa học."]] },
      ], slides: [
        { step: 1, image: img("math"), top: "On + day", build: [["[who:We]", "bọn mình"], ["[be:have]", "có, học"], ["[key:math]", "môn toán"], ["[plain:on Tuesday].", "vào thứ Ba"]], vi: "Bọn mình học toán vào thứ Ba." },
        { step: 1, top: "Capital letter", pair: ["monday", "Monday"], mark: "→", vi: "Tên thứ viết hoa chữ đầu", say: "Monday." },
        { step: 1, image: img("pe"), build: [["[who:We]", "bọn mình"], ["[be:have]", "học"], ["[key:P.E.]", "thể dục"], ["[plain:on Friday].", "vào thứ Sáu"]], vi: "Bọn mình học thể dục vào thứ Sáu.", say: "We have P E on Friday." },
        { step: 1, bad: "We have English in Monday.", line: "[who:We] [be:have] [key:English] [plain:on Monday].", vi: "Thứ đi với on." },
        { step: 2, image: img("art"), top: "Ask", build: [["[ask:When]", "khi nào"], ["[be:do]", "(trợ động từ)"], ["[who:we]", "bọn mình"], ["[plain:have]", "học"], ["[key:art]?", "mỹ thuật"]], vi: "Khi nào bọn mình học mỹ thuật?" },
        { step: 2, image: img("art"), top: "Answer", line: "[plain:On] [key:Thursday].", vi: "Vào thứ Năm." },
        { step: 2, image: img("music"), ask: { q: "[ask:When] [be:do] [who:we] [plain:have] [key:music]?", a: "[plain:On] [key:Monday]." }, vi: "Khi nào bọn mình học âm nhạc?", aVi: "Vào thứ Hai." },
        { step: 3, image: img("science"), top: "Ask", build: [["[ask:What|be:’s]", "là gì"], ["[who:your]", "của bạn"], ["[plain:favorite subject]?", "môn học thích nhất"]], vi: "Môn học bạn thích nhất là gì?" },
        { step: 3, image: img("science"), build: [["[who:My]", "của mình"], ["[plain:favorite subject]", "môn thích nhất"], ["[be:is]", "là"], ["[key:science].", "khoa học"]], vi: "Môn mình thích nhất là khoa học." },
        { step: 3, bad: "My favorite subject science.", line: "[who:My] [plain:favorite subject] [be:is] [key:science].", vi: "Cần is trước tên môn." },
        { step: 3, image: img("geography"), ask: { q: "[ask:What|be:’s] [who:your] [plain:favorite subject]?", a: "[who:My] [plain:favorite subject] [be:is] [key:geography]." }, vi: "Môn học bạn thích nhất là gì?", aVi: "Môn mình thích nhất là địa lý." },
      ] },
      oops: { wrong: "We have art in Thursday.", right: "We have art on Thursday.", tip: "Days take on.", tipVi: "Thứ trong tuần đi với on." },
    },
    {
      id: "4", title: "Dates", titleVi: "Ngày tháng", sub: "When’s your birthday?", subVi: "Sinh nhật em vào ngày nào?",
      stop: img("birthday"), page: 7, cols: 4,
      words: dates,
      grammar: { title: "Say the date", titleVi: "Nói ngày tháng", steps: [
        { step: "Step 1 · Order · Thứ tự", title: "Number to order word", titleVi: "Từ số sang số thứ tự", formula: "number + th\none → first, two → second, three → third",
          arrows: [["four", "fourth", "Phần lớn số → thêm th."],
            ["one, two, three", "first, second, third", "Ba số đầu đổi hẳn: 1st, 2nd, 3rd."],
            ["five, twelve", "fifth, twelfth", "ve → f rồi thêm th."],
            ["twenty", "twentieth", "y → ie rồi thêm th."]],
          en: "Order words tell the place: first, second, third …", vi: "Số thứ tự cho biết vị trí: thứ nhất, thứ hai, thứ ba …", images: [img("date-1st"), img("date-2nd"), img("date-3rd")], fit: true,
          examples: [["first, second, third, fourth, fifth", "thứ nhất, thứ hai, thứ ba, thứ tư, thứ năm"], ["tenth, twelfth, twentieth", "thứ mười, thứ mười hai, thứ hai mươi"]] },
        { step: "Step 2 · The date · Ngày", title: "Say a date", titleVi: "Đọc một ngày", formula: "the + order word + of + month",
          arrows: [["5 March", "the fifth of March", "Đọc ngày → the + số thứ tự + of + tháng."],
            ["the five of March", "the fifth of March", "Ngày dùng số thứ tự (fifth), không dùng five."],
            ["march", "March", "Tên tháng viết hoa chữ đầu."]],
          en: "Say the fifth of March.", vi: "Đọc là the fifth of March.", image: img("date-5th"), fit: true,
          examples: [["the fifth of March", "ngày mùng năm tháng Ba"], ["the twentieth of November", "ngày hai mươi tháng Mười Một"]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about birthdays", titleVi: "Hỏi về sinh nhật", formula: "When’s + your + birthday? → It’s on + the + order word + of + month.",
          arrows: [["When is your birthday?", "When’s your birthday?", "When’s là cách nói ngắn của When is."],
            ["It’s the fifth of March.", "It’s on the fifth of March.", "Ngày cụ thể → on."],
            ["My birthday is in March.", "My birthday is on the fifth of March.", "Chỉ tháng → in; có ngày → on."]],
          en: "Answer with on and the date.", vi: "Trả lời với on và ngày tháng.", image: img("birthday"),
          examples: [["When’s your birthday?", "Sinh nhật bạn vào ngày nào?"], ["It’s on the fifth of March.", "Vào ngày mùng năm tháng Ba."]] },
      ], slides: [
        { step: 1, image: img("date-1st"), top: "It changes!", pair: ["one", "first"], mark: "→", vi: "1 → thứ nhất", say: "one. first." },
        { step: 1, image: img("date-2nd"), top: "It changes!", pair: ["two", "second"], mark: "→", vi: "2 → thứ hai", say: "two. second." },
        { step: 1, image: img("date-3rd"), top: "It changes!", pair: ["three", "third"], mark: "→", vi: "3 → thứ ba", say: "three. third." },
        { step: 1, image: img("date-4th"), top: "Add th", pair: ["four", "fourth"], mark: "→", vi: "Phần lớn số → thêm th", say: "four. fourth." },
        { step: 1, image: img("date-20th"), top: "y → ie", pair: ["twenty", "twentieth"], mark: "→", vi: "twenty → twentieth", say: "twenty. twentieth." },
        { step: 2, image: img("date-5th"), top: "Say the date", build: [["[plain:the]", "ngày"], ["[key:fifth]", "mùng năm"], ["[plain:of]", "của"], ["[plain:March]", "tháng Ba"]], vi: "ngày mùng năm tháng Ba" },
        { step: 2, bad: "the five of March", line: "[plain:the] [key:fifth] [plain:of March]", vi: "Ngày dùng số thứ tự." },
        { step: 2, image: img("date-12th"), ask: { q: "[ask:How] [be:do] [who:we] [key:say] [plain:12 April]?", a: "[plain:the] [key:twelfth] [plain:of April]" }, vi: "12/4 đọc thế nào?", aVi: "ngày mười hai tháng Tư" },
        { step: 3, image: img("birthday"), top: "Ask", build: [["[ask:When|be:’s]", "khi nào"], ["[who:your]", "của bạn"], ["[key:birthday]?", "sinh nhật"]], vi: "Sinh nhật bạn vào ngày nào?" },
        { step: 3, image: img("birthday"), build: [["[who:It|be:’s]", "là"], ["[plain:on]", "vào"], ["[plain:the]", "ngày"], ["[key:fifth]", "mùng năm"], ["[plain:of March].", "tháng Ba"]], vi: "Vào ngày mùng năm tháng Ba." },
        { step: 3, bad: "It’s the fifth of March.", line: "[who:It|be:’s] [plain:on] [plain:the] [key:fifth] [plain:of March].", vi: "Ngày cụ thể → on." },
        { step: 3, image: img("date-20th"), ask: { q: "[ask:When|be:’s] [who:Leo’s] [key:birthday]?", a: "[who:It|be:’s] [plain:on the] [key:twentieth] [plain:of November]." }, vi: "Sinh nhật Leo vào ngày nào?", aVi: "Vào ngày hai mươi tháng Mười Một." },
      ] },
      oops: { wrong: "My birthday is on the five of May.", right: "My birthday is on the fifth of May.", tip: "Dates use order words.", tipVi: "Ngày tháng dùng số thứ tự: fifth, không phải five." },
    },
  ];

  /* ---------- questions (14 a lesson, 8 mixed) ---------- */
  let n = 0;
  const q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${++n}`, lesson, mode, prompt, answer, ...more });
  const questions = [
    /* Lesson 1 */
    q("1", "mc", "Leo ___ camping with Dad.", "went", { options: ["went", "goed", "go"], image: img("camping"), hint: "go changes in the past." }),
    q("1", "mc", "I ___ my grandma in the summer.", "visited", { options: ["visited", "visit", "visiting"], image: img("grandma"), hint: "Most past verbs end in ed." }),
    q("1", "mc", "It ___ sunny at the beach.", "was", { options: ["was", "were", "are"], image: img("beach"), hint: "It takes was." }),
    q("1", "mc", "We ___ at the lake.", "were", { options: ["were", "was", "is"], image: img("lake"), hint: "We takes were." }),
    q("1", "mc", "What did you ___ in the summer?", "do", { options: ["do", "did", "does"], hint: "After did, the verb doesn’t change." }),
    q("1", "mc", "Did you ride your bike? Yes, I ___.", "did", { options: ["did", "do", "does"], image: img("bike"), hint: "A short answer: Yes, I did." }),
    q("1", "mc", "What did they do?", "watched movies", { options: ["watched movies", "read books", "played soccer"], image: img("movies"), hint: "Look at the screen." }),
    q("1", "mc", "What did they do?", "swam in the lake", { options: ["swam in the lake", "went camping", "rode my bike"], image: img("lake"), hint: "Look at the water." }),
    q("1", "tf", "True or False: Leo went camping with Dad.", "True", { hint: "Read Leo’s line in the story." }),
    q("1", "tf", "True or False: Amy played soccer in the summer.", "False", { hint: "Amy read a lot of books." }),
    q("1", "tf", "True or False: Holly and Max visited their grandma.", "True", { hint: "They swam in the lake every day." }),
    q("1", "blank", "Type the past: swim → ___", "swam", { accept: ["swam"], hint: "It changes: s _ a m." }),
    q("1", "scramble", "Make a sentence.", "I played soccer in the park.", { words: ["I", "played", "soccer", "in", "the", "park."], hint: "Start with I." }),
    q("1", "scramble", "Make a question.", "What did you do?", { words: ["What", "did", "you", "do?"], hint: "Start with What." }),
    /* Lesson 2 */
    q("2", "mc", "7:00 · It’s seven ___.", "o’clock", { options: ["o’clock", "half", "past"], image: img("clock-0700"), hint: "On the hour: o’clock." }),
    q("2", "mc", "7:30 · It’s ___ seven.", "half past", { options: ["half past", "o’clock", "at"], image: img("clock-0730"), hint: "Thirty minutes: half past." }),
    q("2", "mc", "I get up ___ seven o’clock.", "at", { options: ["at", "in", "on"], image: img("get-up"), hint: "Times take at." }),
    q("2", "mc", "Holly ___ up at seven o’clock.", "gets", { options: ["gets", "get", "getting"], image: img("get-up"), hint: "She: add s." }),
    q("2", "mc", "Max ___ to school at eight o’clock.", "goes", { options: ["goes", "go", "gos"], image: img("go-to-school"), hint: "go becomes goes." }),
    q("2", "mc", "Leo ___ lunch at twelve o’clock.", "has", { options: ["has", "have", "haves"], image: img("lunch"), hint: "have becomes has." }),
    q("2", "mc", "What time ___ you go to bed?", "do", { options: ["do", "does", "are"], image: img("bed"), hint: "With you, ask with do." }),
    q("2", "mc", "Which words go with the picture?", "do my homework", { options: ["do my homework", "go to bed", "get dressed"], image: img("homework"), hint: "Look at the books and the pencil." }),
    q("2", "mc", "Which words go with the picture?", "have breakfast", { options: ["have breakfast", "go home", "get up"], image: img("breakfast"), hint: "Look at the table." }),
    q("2", "tf", "True or False: 12:00 is twelve o’clock.", "True", { image: img("clock-1200"), hint: "Look at both hands." }),
    q("2", "tf", "True or False: In the chant, I go to school at nine o’clock.", "False", { hint: "At eight o’clock I go to school." }),
    q("2", "blank", "She ___ her homework at five o’clock. (do)", "does", { accept: ["does"], hint: "do becomes does." }),
    q("2", "scramble", "Make a question.", "What time do you get up?", { words: ["What", "time", "do", "you", "get", "up?"], hint: "Start with What time." }),
    q("2", "scramble", "Make a sentence.", "I go to bed at nine o’clock.", { words: ["I", "go", "to", "bed", "at", "nine", "o’clock."], hint: "Start with I." }),
    /* Lesson 3 */
    q("3", "mc", "We have math ___ Tuesday.", "on", { options: ["on", "in", "at"], image: img("math"), hint: "Days take on." }),
    q("3", "mc", "___ do we have art? On Thursday.", "When", { options: ["When", "What", "Who"], image: img("art"), hint: "The answer is a day." }),
    q("3", "mc", "My favorite subject ___ science.", "is", { options: ["is", "are", "am"], image: img("science"), hint: "One subject: is." }),
    q("3", "mc", "What subject is it?", "geography", { options: ["geography", "history", "music"], image: img("geography"), hint: "Look at the map." }),
    q("3", "mc", "What subject is it?", "P.E.", { options: ["P.E.", "art", "math"], image: img("pe"), hint: "They run and jump.", speak: "P E" }),
    q("3", "mc", "What subject is it?", "history", { options: ["history", "English", "science"], image: img("history"), hint: "Long ago: kings and castles." }),
    q("3", "mc", "Look at Leo’s timetable. What do they have on Monday morning?", "English", { options: ["English", "art", "math"], hint: "Monday, the first lesson." }),
    q("3", "mc", "Look at Leo’s timetable. When do they have art?", "On Thursday", { options: ["On Thursday", "On Monday", "On Tuesday"], hint: "Find art on the timetable." }),
    q("3", "tf", "True or False: On Leo’s timetable, they have P.E. on Friday.", "True", { hint: "Look at Friday morning." }),
    q("3", "tf", "True or False: On Leo’s timetable, they have music on Wednesday.", "False", { hint: "Music is on Monday afternoon." }),
    q("3", "tf", "True or False: We write Monday with a capital M.", "True", { hint: "Days start with a capital letter." }),
    q("3", "blank", "What’s ___ favorite subject? My favorite subject is art.", "your", { accept: ["your"], hint: "Asked your, answer my." }),
    q("3", "scramble", "Make a question.", "When do we have music?", { words: ["When", "do", "we", "have", "music?"], hint: "Start with When." }),
    q("3", "scramble", "Make a sentence.", "We have P.E. on Friday.", { words: ["We", "have", "P.E.", "on", "Friday."], hint: "Start with We." }),
    /* Lesson 4 */
    q("4", "mc", "1st is ___.", "first", { options: ["first", "one", "oneth"], image: img("date-1st"), hint: "1 changes: first." }),
    q("4", "mc", "2nd is ___.", "second", { options: ["second", "twoth", "two"], image: img("date-2nd"), hint: "2 changes: second." }),
    q("4", "mc", "3rd is ___.", "third", { options: ["third", "threeth", "three"], image: img("date-3rd"), hint: "3 changes: third." }),
    q("4", "mc", "5th is ___.", "fifth", { options: ["fifth", "fiveth", "five"], image: img("date-5th"), hint: "ve becomes f, then th." }),
    q("4", "mc", "12th is ___.", "twelfth", { options: ["twelfth", "twelveth", "twelve"], image: img("date-12th"), hint: "ve becomes f, then th." }),
    q("4", "mc", "20th is ___.", "twentieth", { options: ["twentieth", "twentyth", "twenty"], image: img("date-20th"), hint: "y becomes ie, then th." }),
    q("4", "mc", "My birthday is ___ the fifth of March.", "on", { options: ["on", "in", "at"], image: img("birthday"), hint: "A date takes on." }),
    q("4", "mc", "___ your birthday? It’s on the second of May.", "When’s", { options: ["When’s", "What’s", "Who’s"], image: img("birthday"), hint: "The answer is a date." }),
    q("4", "tf", "True or False: We say the fourth of July.", "True", { image: img("date-4th"), hint: "the + order word + of + month." }),
    q("4", "tf", "True or False: We say the ten of October.", "False", { image: img("date-10th"), hint: "Say the tenth of October." }),
    q("4", "tf", "True or False: Leo’s birthday is on the twentieth of November.", "True", { image: img("date-20th"), hint: "Look at Leo’s calendar page." }),
    q("4", "blank", "Type the order word: 4 → ___", "fourth", { accept: ["fourth", "4th"], hint: "Add th." }),
    q("4", "scramble", "Make a question.", "When’s your birthday?", { words: ["When’s", "your", "birthday?"], hint: "Start with When’s." }),
    q("4", "scramble", "Make a sentence.", "It’s on the fifth of March.", { words: ["It’s", "on", "the", "fifth", "of", "March."], hint: "Start with It’s." }),
    /* mixed */
    q("mix", "mc", "Last summer, Max ___ his new bike.", "rode", { options: ["rode", "rides", "ride"], image: img("bike"), hint: "Last summer: the past." }),
    q("mix", "mc", "Every day, Max ___ his bike to school.", "rides", { options: ["rides", "rode", "ride"], image: img("bike"), hint: "Every day, he: add s." }),
    q("mix", "mc", "What time ___ Holly get up?", "does", { options: ["does", "do", "did"], image: img("get-up"), hint: "She: does." }),
    q("mix", "mc", "We have music ___ Monday ___ two o’clock.", "on … at", { options: ["on … at", "at … on", "in … in"], image: img("music"), hint: "Days on, times at." }),
    q("mix", "mc", "It’s ___ of June.", "the third", { options: ["the third", "the three", "third"], image: img("date-3rd"), hint: "the + order word." }),
    q("mix", "tf", "True or False: Did you go camping? Yes, I went.", "False", { hint: "Say Yes, I did." }),
    q("mix", "tf", "True or False: She goes to school at eight o’clock.", "True", { image: img("go-to-school"), hint: "She: goes." }),
    q("mix", "scramble", "Make a sentence.", "We were at the beach.", { words: ["We", "were", "at", "the", "beach."], hint: "Start with We." }),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-starter-welcome-back", title: "Look How We’ve Grown", titleWords: ["Look How", "We’ve Grown"], course: "Family and Friends 4, Starter",
      home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "the height chart on the wall beside the door on the first morning after the summer holidays: Holly, Max, Amy and Leo stand against it, back to back, and see how much taller they are",
      navigation: "a birch-wood measuring stick along the top with centimetre ticks: four graphite height notches of rising length, one per lesson, each carrying a tag with Holly’s, Max’s, Amy’s or Leo’s name; three more tags follow for the sunflower photo, the question cards and recess; a red pencil points to where you are and a completed notch wins a star sticker",
      signature: "words are height tags taped to graph paper, each grammar step is a measuring card with a ruler along its top that gets a red pencil line once measured, a clock face the child sets, and in the big review every right answer grows the class sunflower one leaf up the height chart until it flowers at the top",
      fonts: ["Mitr", "Plus Jakarta Sans"],
      palette: ["#29471f", "#ffd23f", "#c2410c", "#e5d4ff", "#7c3aed", "#e2b36b", "#fbf6ea"],
      motifs: ["graph-paper wall", "birch ruler with centimetre ticks", "pencil height lines and name tags", "pink eraser tape", "a climbing sunflower"],
    },
    theme: {
      colors: { deep: "#29471f", accent1: "#ffd23f", accent2: "#c2410c", accent3: "#e5d4ff", accent4: "#7c3aed", paper: "#fbf6ea", ink: "#241a2e", wood: "#e2b36b" },
    },
    hero: { image: img("hero"), alt: "Holly, Max, Amy and Leo stand in a row against a wooden height chart on the classroom wall, grinning, on the first day of the new school year",
      line: "Summer is over! See how much Holly, Max, Amy and Leo have grown.", lineVi: "Mùa hè đã hết! Xem Holly, Max, Amy và Leo đã lớn thêm bao nhiêu nhé.",
      start: "Let’s measure!", focus: "50% 50%" },

    lessons,

    final: {
      intro: "Help the class sunflower grow to the top of the height chart. Each right answer grows one leaf.", introVi: "Giúp cây hướng dương của lớp mọc lên tới đỉnh thước đo. Mỗi câu đúng mọc thêm một chiếc lá.",
      summary: [
        { lesson: "Welcome back!", lessonVi: "Chào mừng trở lại!", cue: "What did you do in the summer?", cueVi: "Bạn đã làm gì vào mùa hè?", reply: "I went to the beach. It was great!", replyVi: "Mình đã đi biển. Vui lắm!", key: "go → went, visit → visited", keyVi: "Động từ quá khứ" },
        { lesson: "My day", lessonVi: "Một ngày của em", cue: "What time do you get up?", cueVi: "Bạn thức dậy lúc mấy giờ?", reply: "I get up at seven o’clock.", replyVi: "Mình thức dậy lúc bảy giờ.", key: "at + time; he gets up", keyVi: "at + giờ; he/she thêm s" },
        { lesson: "School days", lessonVi: "Những ngày đi học", cue: "When do we have art?", cueVi: "Khi nào bọn mình học mỹ thuật?", reply: "On Thursday.", replyVi: "Vào thứ Năm.", key: "on + day", keyVi: "on + thứ" },
        { lesson: "Dates", lessonVi: "Ngày tháng", cue: "When’s your birthday?", cueVi: "Sinh nhật bạn vào ngày nào?", reply: "It’s on the fifth of March.", replyVi: "Vào ngày mùng năm tháng Ba.", key: "the fifth of March", keyVi: "the + số thứ tự + of + tháng" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("class-photo"),
    },
    collect: {
      lock: "grown",
      items: [summer[0], summer[2], summer[3], day[0], day[3], day[7], subjects[1], subjects[2], dates[0], dates[4]].map((x) => ({ word: x.word, vi: x.vi, image: x.image })),
      board: "{n} of {total} leaves", boardVi: "Đã mọc {n}/{total} lá",
      got: "A new leaf: “{word}”!", gotVi: "Thêm một chiếc lá: “{vi}”!",
      all: "The sunflower has reached the top. Look how we’ve grown!", allVi: "Hướng dương đã lên tới đỉnh. Nhìn xem bọn mình lớn thế nào!",
      some: "Some leaves are still to grow.", someVi: "Vẫn còn vài chiếc lá chưa mọc.",
      again: "Grow it again", againVi: "Trồng lại từ đầu",
    },
    questions,
  };
})();
