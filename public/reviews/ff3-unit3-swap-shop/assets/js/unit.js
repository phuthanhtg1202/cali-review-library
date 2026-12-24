/* Octopus Swap Shop, Family and Friends 3 (American) Unit 3 “My things” (Student Book pages 24–29).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/shop.js.
   The library's Lesson Guide gives each lesson's words and grammar. The story, the reading, the chant, the listening
   and the writing below were written for this review: they are NOT the Student Book's texts, and each says so.
   Every picture and icon under assets/img/ is a blank placeholder: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one shelf item: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this review, not the Student Book text.";
  const OURS_VI = "Bài viết riêng cho trang ôn này, không phải bài trong sách.";

  const story = {
    title: "Movie day at the shop", titleVi: "Ngày xem phim ở cửa hàng", right: ["Mia", "Zoe"], source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "Ollie the octopus welcomes Mia and Ben into the Swap Shop", lines: [
        ["Mia", "Look at all these things!", "Nhìn bao nhiêu đồ này!"],
        ["Ollie", "Welcome to the Swap Shop! You can borrow our things.", "Chào mừng đến Swap Shop! Các em có thể mượn đồ của cửa hàng."]] },
      { image: img("story-2"), alt: "Ben points at a camera and asks Ollie", lines: [
        ["Ben", "Can I use your camera, please?", "Cho cháu mượn máy ảnh của bạn được không ạ?"],
        ["Ollie", "Yes, you can. Here you are.", "Được chứ. Của cháu đây."]] },
      { image: img("story-3"), alt: "Mia asks Ollie to turn on the TV", lines: [
        ["Mia", "Can you turn on the TV, please?", "Bạn bật ti vi giúp mình được không?"],
        ["Ollie", "Sure!", "Được thôi!"]] },
      { image: img("story-4"), alt: "Leo and Zoe arrive holding their DVD", lines: [
        ["Zoe", "This is our DVD. Can we watch it, too?", "Đây là đĩa DVD của bọn mình. Cho bọn mình xem với nhé?"],
        ["Mia", "Yes! Your movie looks great.", "Được! Phim của các bạn trông hay quá."]] },
      { image: img("story-5"), alt: "Ben covers his ears next to a loud CD player", lines: [
        ["Ben", "Oh no! The CD player is very loud.", "Ôi! Máy nghe đĩa to quá."],
        ["Mia", "Can you turn it off, please?", "Bạn tắt nó đi giúp mình được không?"]] },
      { image: img("story-6"), alt: "Everyone watches the movie together and Ollie holds popcorn", lines: [
        ["Ollie", "Thank you for asking first!", "Cảm ơn các em đã hỏi trước khi dùng!"],
        ["Ben", "Thank you, Ollie!", "Cảm ơn Ollie!"]] },
    ],
  };

  const reading = {
    title: "Our class project: my collection", titleVi: "Dự án của lớp: bộ sưu tập của mình", source: OURS, sourceVi: OURS_VI,
    paras: [
      { who: "Mia", image: img("post-mia"), en: "I’m Mia. I collect stickers. I have fifty stickers. My favorite sticker is a star.", vi: "Mình là Mia. Mình sưu tầm hình dán. Mình có năm mươi hình dán. Hình mình thích nhất là một ngôi sao.", key: "stickers" },
      { who: "Ben", image: img("post-ben"), en: "I’m Ben. I collect comics. My comics are funny. You can read them, but please ask first.", vi: "Mình là Ben. Mình sưu tầm truyện tranh. Truyện của mình rất vui. Bạn có thể đọc, nhưng nhớ hỏi trước.", key: "comics" },
      { who: "Leo", image: img("post-leo"), en: "My name is Leo. I collect posters. My posters have bright colors. They are on my wall.", vi: "Mình tên Leo. Mình sưu tầm áp phích. Áp phích của mình màu rực rỡ. Chúng ở trên tường.", key: "posters" },
      { who: "Zoe", image: img("post-zoe"), en: "Hi, I’m Zoe. I collect pins. I put my pins on my bag. I have twelve.", vi: "Chào, mình là Zoe. Mình sưu tầm huy hiệu cài. Mình gắn huy hiệu lên cặp. Mình có mười hai cái.", key: "pins" },
      { who: "Mia and Ben", image: img("post-shells"), en: "We collect shells. Our shells are from the beach. Some are big and some are small.", vi: "Bọn mình sưu tầm vỏ sò. Vỏ sò của bọn mình lấy từ bãi biển. Có cái to, có cái nhỏ.", key: "shells" },
      { who: "Leo and Zoe", image: img("post-postcards"), en: "Leo and Zoe collect postcards. Their postcards are from many countries.", vi: "Leo và Zoe sưu tầm bưu thiếp. Bưu thiếp của hai bạn đến từ nhiều nước.", key: "postcards" },
    ],
    ideas: [["stickers", img("stickers")], ["posters", img("posters")], ["comics", img("comics")], ["postcards", img("postcards")], ["pins", img("pins")], ["shells", img("shells")]],
    who: [
      { line: "Someone has a picture of a star on a sticker.", vi: "Có bạn có hình dán ngôi sao.", answer: "Mia", proof: "My favorite sticker is a star." },
      { line: "Someone says: ask before you read.", vi: "Có bạn nói: hỏi trước khi đọc.", answer: "Ben", proof: "please ask first" },
      { line: "Someone’s things hang on a wall.", vi: "Đồ của bạn nào treo trên tường?", answer: "Leo", proof: "They are on my wall." },
      { line: "Someone’s things go on a bag.", vi: "Đồ của bạn nào gắn trên cặp?", answer: "Zoe", proof: "I put my pins on my bag." },
    ],
  };

  const song = {
    title: "The song on page 26", titleVi: "Bài hát trang 26", page: 26,
    note: "Play the song from your book. Tap a phrase when you hear it.", noteVi: "Bật bài hát trong sách. Chạm vào cụm từ khi em nghe thấy.",
    listenFor: ["Can you …?", "Can I …?", "please", "turn on", "turn off", "thank you", "your", "our"],
  };

  const chant = {
    title: "The star chant", titleVi: "Bài vè âm ar", source: OURS, sourceVi: OURS_VI,
    lines: [
      ["A shark in a car,", "Một con cá mập trong ô tô,"],
      ["A scarf and a star.", "Một chiếc khăn và một ngôi sao."],
      ["The car’s in the park,", "Ô tô ở trong công viên,"],
      ["It isn’t very far!", "Không xa lắm đâu!"],
    ],
  };

  /* the listening: the browser voice reads each clip; the child picks the picture before any question */
  const listening = {
    title: "Who collects what?", titleVi: "Ai sưu tầm gì?", source: OURS, sourceVi: OURS_VI,
    clips: [
      { say: "Hello, I’m Lan. I collect postcards. I have thirty postcards.", answer: "postcards", options: ["postcards", "posters", "pins"], vi: "Lan sưu tầm bưu thiếp." },
      { say: "I’m Nam. I like the beach. I collect shells. I have nine shells.", answer: "shells", options: ["stickers", "shells", "comics"], vi: "Nam sưu tầm vỏ sò." },
      { say: "My name is Kim. I put them on my jacket. I collect pins.", answer: "pins", options: ["posters", "comics", "pins"], vi: "Kim sưu tầm huy hiệu cài." },
    ],
  };

  const writing = {
    title: "My collection", titleVi: "Bộ sưu tập của em",
    marks: [
      { text: "What do you collect", mark: "?", vi: "Câu hỏi: dùng dấu hỏi." },
      { text: "I collect shells", mark: ".", vi: "Câu kể: dùng dấu chấm." },
      { text: "I have stickers", mark: ",", after: "pins and shells.", vi: "Kể nhiều thứ: dùng dấu phẩy." },
      { text: "How many comics do you have", mark: "?", vi: "Câu hỏi: dùng dấu hỏi." },
      { text: "My favorite shell is pink", mark: ".", vi: "Câu kể: dùng dấu chấm." },
    ],
    choices: {
      thing: [["stickers", "hình dán"], ["posters", "áp phích"], ["comics", "truyện tranh"], ["postcards", "bưu thiếp"], ["pins", "huy hiệu"], ["shells", "vỏ sò"]],
      count: [["ten", "mười"], ["twenty", "hai mươi"], ["thirty", "ba mươi"], ["fifty", "năm mươi"]],
      color: [["red", "đỏ"], ["blue", "xanh dương"], ["yellow", "vàng"], ["pink", "hồng"]],
    },
    model: ["I collect {thing}.", "I have {count} {thing}.", "My favorite color is {color}."],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 24) ---------- */
    {
      id: "1", title: "Turn it on!", titleVi: "Bật lên nào!", sub: "Six devices, turn on and turn off", subVi: "Sáu thiết bị, bật và tắt",
      stop: img("camera"), page: 24, cols: 4,
      words: [
        w("a computer", "máy vi tính", "computer", "This is a computer.", "Đây là máy vi tính."),
        w("a TV", "cái ti vi", "tv", "Turn on the TV, please.", "Bật ti vi giúp nhé."),
        w("a DVD player", "đầu đĩa DVD", "dvd-player", "The DVD player is new.", "Đầu đĩa DVD còn mới."),
        w("a CD player", "máy nghe đĩa CD", "cd-player", "The CD player is very loud.", "Máy nghe đĩa to quá."),
        w("an MP3 player", "máy nghe nhạc MP3", "mp3-player", "I have an MP3 player.", "Mình có máy nghe nhạc MP3."),
        w("a camera", "máy ảnh", "camera", "I take photos with a camera.", "Mình chụp ảnh bằng máy ảnh."),
        w("turn on", "bật", "turn-on", "Turn on the computer.", "Bật máy tính lên."),
        w("turn off", "tắt", "turn-off", "Turn off the TV.", "Tắt ti vi đi."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · On · Bật", title: "Switch something on", titleVi: "Bật một thiết bị", formula: "Turn on + the + thing",
          arrows: [["the TV", "Turn on the TV.", "Đặt turn on trước đồ vật."], ["a camera", "the camera", "Nói đúng cái đó thì dùng the."]],
          en: "Say turn on to start it.", vi: "Nói turn on để bật.", image: img("turn-on"),
          examples: [["Turn on the TV.", "Bật ti vi lên."], ["Turn on the computer.", "Bật máy tính lên."]] },
        { step: "Step 2 · Off · Tắt", title: "Switch something off", titleVi: "Tắt một thiết bị", formula: "Turn off + the + thing",
          arrows: [["Turn on", "Turn off", "Muốn tắt thì đổi on thành off."], ["the CD player", "Turn off the CD player.", "Đặt turn off trước đồ vật."]],
          en: "Say turn off to stop it.", vi: "Nói turn off để tắt.", image: img("turn-off"),
          examples: [["Turn off the CD player.", "Tắt máy nghe đĩa đi."], ["Turn off the DVD player.", "Tắt đầu đĩa đi."]] },
      ], slides: [
        { step: 1, image: img("turn-on"), top: "On", build: [["[key:Turn on]", "bật"], ["[plain:the TV].", "cái ti vi"]], vi: "Bật ti vi lên." },
        { step: 1, image: img("computer"), top: "On", line: "[key:Turn on] [plain:the computer].", vi: "Bật máy tính lên." },
        { step: 2, image: img("turn-off"), top: "Off", build: [["[key:Turn off]", "tắt"], ["[plain:the TV].", "cái ti vi"]], vi: "Tắt ti vi đi." },
        { step: 1, image: img("camera"), ask: { q: "[ask:What] [be:is] [who:it]?", a: "[who:It] [be:is] [plain:a camera]." }, vi: "Đó là gì?", aVi: "Đó là máy ảnh." },
        { step: 2, image: img("cd-player"), ask: { q: "[plain:It’s loud!]", a: "[key:Turn off] [plain:the CD player]." }, vi: "Ồn quá! Em nói gì?", aVi: "Tắt máy nghe đĩa đi." },
      ] },
      story,
      oops: { wrong: "Turn the on TV.", right: "Turn on the TV.", tip: "Keep turn on together, then say the thing.", tipVi: "turn on đi liền nhau, rồi mới đến đồ vật." },
    },

    /* ---------- Lesson 2 · Grammar: your, our, their + Can I…? (page 25) ---------- */
    {
      id: "2", title: "Whose is it?", titleVi: "Của ai đấy?", sub: "your, our, their and Can I …?", subVi: "your, our, their và Can I …?",
      stop: img("our-computer"), page: 25, cols: 4,
      words: [
        w("my MP3 player", "máy MP3 của mình", "my-mp3", "This is my MP3 player.", "Đây là máy MP3 của mình."),
        w("your camera", "máy ảnh của bạn", "your-camera", "Is this your camera?", "Đây có phải máy ảnh của bạn không?"),
        w("our computer", "máy tính của chúng mình", "our-computer", "This is our computer.", "Đây là máy tính của chúng mình."),
        w("their TV", "ti vi của họ", "their-tv", "That is their TV.", "Kia là ti vi của họ."),
        w("Can I use it?", "Mình dùng được không?", "can-i", "Can I use your camera, please?", "Cho mình mượn máy ảnh của bạn được không?", { scene: true }),
        w("Yes, you can.", "Được, bạn dùng đi.", "yes-can", "Yes, you can. Here you are.", "Được chứ. Của bạn đây.", { scene: true }),
        w("No, you can’t.", "Không, chưa được.", "no-cant", "No, sorry, you can’t.", "Không, xin lỗi, chưa được.", { scene: true }),
        w("Here you are.", "Của bạn đây.", "here-you-are", "Here you are. Please be careful.", "Của bạn đây. Cẩn thận nhé.", { scene: true }),
      ],
      grammar: { title: "Whose things?", titleVi: "Đồ của ai?", steps: [
        { step: "Step 1 · your · của bạn", title: "Your thing", titleVi: "Đồ của bạn", formula: "Is this + your + thing?",
          arrows: [["you", "your", "you (bạn) → your (của bạn)."], ["This is a camera.", "Is this your camera?", "Đưa is lên đầu để hỏi."]],
          en: "Use your for the person you talk to.", vi: "Dùng your cho đồ của người đang nghe.", image: img("your-camera"),
          examples: [["Is this your camera?", "Đây là máy ảnh của bạn à?"], ["Your MP3 player is cool.", "Máy MP3 của bạn hay quá."]] },
        { step: "Step 2 · our · của chúng mình", title: "Our thing", titleVi: "Đồ của chúng mình", formula: "This is + our + thing",
          arrows: [["we", "our", "we (chúng mình) → our (của chúng mình)."], ["my computer + your computer", "our computer", "Đồ dùng chung thì là our."]],
          en: "Use our for your thing and my thing.", vi: "Dùng our cho đồ của mình và bạn.", image: img("our-computer"),
          examples: [["This is our computer.", "Đây là máy tính của chúng mình."], ["Our TV is big.", "Ti vi của chúng mình to."]] },
        { step: "Step 3 · their · của họ", title: "Their thing", titleVi: "Đồ của họ", formula: "That is + their + thing",
          arrows: [["they", "their", "they (họ) → their (của họ)."], ["Leo’s and Zoe’s TV", "their TV", "Nói về hai người khác thì dùng their."]],
          en: "Use their for other people’s things.", vi: "Dùng their cho đồ của người khác.", image: img("their-tv"),
          examples: [["That is their TV.", "Kia là ti vi của họ."], ["Their DVD player is new.", "Đầu đĩa của họ còn mới."]] },
        { step: "Step 4 · Can I …? · Xin phép", title: "Ask before you use it", titleVi: "Hỏi trước khi dùng", formula: "Can + I + use + your + thing?",
          arrows: [["I can use it.", "Can I use it?", "Đưa can lên đầu để xin phép."], ["Can I use your camera?", "Yes, you can.", "Đồng ý: Yes, you can."], ["Can I use your camera?", "No, you can’t.", "Không đồng ý: No, you can’t."]],
          en: "Ask Can I …? and wait for the answer.", vi: "Hỏi Can I …? rồi chờ câu trả lời.", image: img("can-i"),
          examples: [["Can I use your camera, please?", "Cho mình mượn máy ảnh được không?"], ["Yes, you can.", "Được, bạn dùng đi."]] },
      ], slides: [
        { step: 1, image: img("your-camera"), top: "Your", build: [["[be:Is] [who:this]", "đây có phải"], ["[key:your]", "của bạn"], ["[plain:camera]?", "máy ảnh"]], vi: "Đây là máy ảnh của bạn à?" },
        { step: 2, image: img("our-computer"), top: "Our", build: [["[who:This] [be:is]", "đây là"], ["[key:our]", "của chúng mình"], ["[plain:computer].", "máy tính"]], vi: "Đây là máy tính của chúng mình." },
        { step: 3, image: img("their-tv"), top: "Their", build: [["[who:That] [be:is]", "kia là"], ["[key:their]", "của họ"], ["[plain:TV].", "ti vi"]], vi: "Kia là ti vi của họ." },
        { step: 3, pair: ["they", "their"], mark: "→", vi: "họ → của họ", say: "they. their." },
        { step: 4, image: img("can-i"), top: "Ask nicely", build: [["[be:Can] [who:I]", "mình có thể"], ["[key:use]", "dùng"], ["[plain:your camera],", "máy ảnh của bạn"], ["[ask:please]?", "nhé"]], vi: "Cho mình dùng máy ảnh của bạn được không?" },
        { step: 4, image: img("yes-can"), line: "[plain:Yes,] [who:you] [be:can].", vi: "Được, bạn dùng đi." },
        { step: 4, image: img("no-cant"), line: "[plain:No,] [who:you] [be:can’t].", vi: "Không, chưa được." },
        { step: 1, bad: "Is this you camera?", line: "[be:Is] [who:this] [key:your] [plain:camera]?", vi: "Trước đồ vật dùng your, không dùng you." },
        { step: 4, image: img("here-you-are"), ask: { q: "[be:Can] [who:I] [key:use] [plain:your TV]?", a: "[plain:Yes,] [who:you] [be:can]." }, vi: "Mình dùng ti vi của bạn được không?", aVi: "Được chứ." },
      ] },
      builder: {
        how: "Pick a thing and an answer, then tap a sentence to hear it.", howVi: "Chọn một món đồ và câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Borrow", labelVi: "Mượn", options: [
            { label: "camera", image: img("camera") }, { label: "computer", image: img("computer") },
            { label: "CD player", image: img("cd-player") }, { label: "MP3 player", image: img("mp3-player") }] },
          { label: "Answer", labelVi: "Trả lời", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["camera", "máy ảnh"], ["computer", "máy tính"], ["CD player", "máy nghe đĩa"], ["MP3 player", "máy MP3"]].flatMap(([t, tv], i) => [
          { pick: [i, 0], q: `[be:Can] [who:I] [key:use] [plain:your ${t}]?`, a: "[plain:Yes,] [who:you] [be:can].", qVi: `Cho mình dùng ${tv} của bạn được không?`, aVi: "Được, bạn dùng đi." },
          { pick: [i, 1], q: `[be:Can] [who:I] [key:use] [plain:your ${t}]?`, a: "[plain:No,] [who:you] [be:can’t].", qVi: `Cho mình dùng ${tv} của bạn được không?`, aVi: "Không, chưa được." },
        ]),
        legend: [["be", "can / can’t"], ["who", "I / you"], ["key", "use"], ["plain", "the thing"]],
      },
      oops: { wrong: "Can I to use your camera?", right: "Can I use your camera?", tip: "After can, use the verb with no to.", tipVi: "Sau can, động từ đi thẳng, không thêm to." },
    },

    /* ---------- Lesson 3 · Grammar and song: Can you…? (page 26) ---------- */
    {
      id: "3", title: "Can you help?", titleVi: "Bạn giúp mình nhé?", sub: "Ask for help with Can you …?", subVi: "Nhờ giúp bằng Can you …?",
      stop: img("ask-help"), page: 26, cols: 4,
      words: [
        w("Can you turn on the TV?", "Bạn bật ti vi giúp nhé?", "ask-tv-on", "Can you turn on the TV, please?", "Bạn bật ti vi giúp mình được không?", { scene: true }),
        w("Can you turn off the computer?", "Bạn tắt máy tính giúp nhé?", "ask-computer-off", "Can you turn off the computer, please?", "Bạn tắt máy tính giúp mình được không?", { scene: true }),
        w("Can you open the box?", "Bạn mở hộp giúp nhé?", "ask-open", "Can you open the box, please?", "Bạn mở hộp giúp mình được không?", { scene: true }),
        w("Can you help me?", "Bạn giúp mình nhé?", "ask-help", "Can you help me, please?", "Bạn giúp mình được không?", { scene: true }),
        w("Sure!", "Được thôi!", "sure", "Sure! Here you are.", "Được thôi! Của bạn đây.", { scene: true }),
        w("Sorry, I can’t.", "Xin lỗi, mình không được.", "sorry", "Sorry, I can’t. I’m busy.", "Xin lỗi, mình không được. Mình đang bận.", { scene: true }),
        w("please", "làm ơn", "please", "Can I have it, please?", "Cho mình xin được không?"),
        w("Thank you!", "Cảm ơn!", "thank-you", "Thank you for your help!", "Cảm ơn bạn đã giúp!", { scene: true }),
      ],
      grammar: { title: "Requests", titleVi: "Lời nhờ", steps: [
        { step: "Step 1 · Can you …? · Nhờ", title: "Ask someone to do it", titleVi: "Nhờ người khác làm", formula: "Can + you + do it + please?",
          arrows: [["Turn on the TV.", "Can you turn on the TV?", "Thêm Can you phía trước thành lời nhờ."], ["Can you turn on the TV?", "Can you turn on the TV, please?", "Thêm please cho lịch sự."]],
          en: "Use Can you …? to ask for help.", vi: "Dùng Can you …? để nhờ giúp.", image: img("ask-tv-on"),
          examples: [["Can you turn on the TV, please?", "Bạn bật ti vi giúp mình nhé?"], ["Can you help me, please?", "Bạn giúp mình nhé?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Say yes or sorry", titleVi: "Đồng ý hoặc xin lỗi", formula: "Sure! / Sorry, + I can’t",
          arrows: [["Can you help me?", "Sure!", "Đồng ý giúp: Sure!"], ["Can you help me?", "Sorry, I can’t.", "Không giúp được: nói Sorry trước."]],
          en: "Answer kindly.", vi: "Trả lời lịch sự.", image: img("sure"),
          examples: [["Sure!", "Được thôi!"], ["Sorry, I can’t.", "Xin lỗi, mình không được."]] },
        { step: "Step 3 · I or you · Ai làm?", title: "Can I or Can you?", titleVi: "Can I hay Can you?", formula: "Can I + use it? / Can you + do it?",
          arrows: [["I use it.", "Can I use it?", "Mình làm → xin phép: Can I."], ["You open it.", "Can you open it?", "Bạn làm → nhờ: Can you."]],
          en: "Can I is for me. Can you is for you.", vi: "Can I là mình làm, Can you là bạn làm.", images: [img("can-i"), img("ask-open")],
          examples: [["Can I use your computer?", "Mình dùng máy tính của bạn được không?"], ["Can you open the box?", "Bạn mở hộp giúp nhé?"]] },
        { step: "Step 4 · Ask first · Hỏi trước", title: "Ask before you take it", titleVi: "Hỏi trước khi lấy", formula: "Ask first + then + use it",
          arrows: [["take it", "ask first", "Đồ của người khác: hỏi trước."], ["ask first", "say thank you", "Dùng xong thì cảm ơn."]],
          en: "Always ask before you use their things.", vi: "Luôn hỏi trước khi dùng đồ của người khác.", image: img("thank-you"),
          examples: [["Can I use your camera, please?", "Cho mình mượn máy ảnh được không?"], ["Thank you!", "Cảm ơn!"]] },
      ], slides: [
        { step: 1, image: img("ask-tv-on"), top: "Please help", build: [["[be:Can] [who:you]", "bạn có thể"], ["[key:turn on]", "bật"], ["[plain:the TV],", "ti vi"], ["[ask:please]?", "nhé"]], vi: "Bạn bật ti vi giúp mình được không?" },
        { step: 1, image: img("ask-computer-off"), line: "[be:Can] [who:you] [key:turn off] [plain:the computer]?", vi: "Bạn tắt máy tính giúp nhé?" },
        { step: 2, image: img("sure"), top: "Yes!", line: "[key:Sure!]", vi: "Được thôi!" },
        { step: 2, image: img("sorry"), top: "Sorry", line: "[plain:Sorry,] [who:I] [be:can’t].", vi: "Xin lỗi, mình không được." },
        { step: 3, images: [img("can-i"), img("ask-open")], line: "[be:Can] [who:I] [key:use it]?", line2: "[be:Can] [who:you] [key:open it]?", vi: "mình dùng · bạn mở" },
        { step: 4, image: img("please"), top: "Ask first", line: "[be:Can] [who:I] [key:use] [plain:it], [ask:please]?", vi: "Cho mình dùng được không?" },
        { step: 4, image: img("thank-you"), line: "[key:Thank you!]", vi: "Cảm ơn!" },
        { step: 1, image: img("ask-help"), ask: { q: "[plain:This box is heavy!]", a: "[be:Can] [who:you] [key:help] [plain:me], [ask:please]?" }, vi: "Hộp nặng quá! Em nhờ thế nào?", aVi: "Bạn giúp mình được không?" },
        { step: 3, image: img("camera"), ask: { q: "[plain:You want a camera.]", a: "[be:Can] [who:I] [key:use] [plain:your camera]?" }, vi: "Em muốn mượn máy ảnh. Hỏi sao?", aVi: "Cho mình mượn máy ảnh được không?" },
      ] },
      builder: {
        how: "Pick an action and a thing, then tap a sentence to hear it.", howVi: "Chọn việc và đồ vật, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Do what?", labelVi: "Làm gì?", options: [{ label: "turn on" }, { label: "turn off" }] },
          { label: "Which thing?", labelVi: "Cái nào?", options: [
            { label: "the TV", image: img("tv") }, { label: "the computer", image: img("computer") },
            { label: "the CD player", image: img("cd-player") }, { label: "the DVD player", image: img("dvd-player") }] },
        ],
        rows: [["turn on", "bật"], ["turn off", "tắt"]].flatMap(([v, vv], i) => [["the TV", "ti vi"], ["the computer", "máy tính"], ["the CD player", "máy nghe đĩa"], ["the DVD player", "đầu đĩa"]].map(([t, tv], j) => (
          { pick: [i, j], q: `[be:Can] [who:you] [key:${v}] [plain:${t}], [ask:please]?`, a: "[key:Sure!]", qVi: `Bạn ${vv} ${tv} giúp mình nhé?`, aVi: "Được thôi!",
            image: img(["tv", "computer", "cd-player", "dvd-player"][j]) }))),
        legend: [["be", "can"], ["who", "you"], ["key", "turn on / off"], ["plain", "the thing"], ["ask", "please"]],
      },
      song,
      oops: { wrong: "Can you to open the box?", right: "Can you open the box?", tip: "No to after Can you.", tipVi: "Sau Can you không có to." },
    },

    /* ---------- Lesson 4 · Phonics ar (page 27) ---------- */
    {
      id: "4", title: "Star sounds", titleVi: "Âm ar", sub: "car, park, shark, star and scarf", subVi: "car, park, shark, star và scarf",
      stop: img("star"), page: 27, cols: 5,
      words: [
        w("car", "ô tô", "car", "The car is in the park.", "Ô tô ở trong công viên."),
        w("park", "công viên", "park", "We play in the park.", "Chúng mình chơi ở công viên."),
        w("shark", "cá mập", "shark", "A shark in a car!", "Một con cá mập trong ô tô!"),
        w("star", "ngôi sao", "star", "I can see a star.", "Mình nhìn thấy một ngôi sao."),
        w("scarf", "khăn quàng", "scarf", "My scarf is red.", "Khăn quàng của mình màu đỏ."),
      ],
      grammar: { title: "The ar sound", titleVi: "Âm ar", steps: [
        { step: "Step 1 · a + r · Ghép âm", title: "a and r make one sound", titleVi: "a và r đọc thành một âm", formula: "a + r → ar",
          arrows: [["c + ar", "car", "Ghép c với ar."], ["st + ar", "star", "Ghép st với ar."]],
          en: "Say ar like in car.", vi: "Đọc ar dài như trong car.", image: img("car"),
          examples: [["car", "ô tô"], ["star", "ngôi sao"]] },
        { step: "Step 2 · In the middle · Ở giữa", title: "ar in the middle", titleVi: "ar nằm giữa từ", formula: "letters + ar + letters",
          arrows: [["p + ar + k", "park", "ar ở giữa, k ở cuối."], ["sh + ar + k", "shark", "Thêm sh phía trước."], ["sc + ar + f", "scarf", "sc trước, f sau."]],
          en: "Read the start, then ar, then the end.", vi: "Đọc âm đầu, rồi ar, rồi âm cuối.", image: img("shark"),
          examples: [["park", "công viên"], ["shark", "cá mập"], ["scarf", "khăn quàng"]] },
      ], slides: [
        { step: 1, image: img("car"), top: "c + ar", build: [["[plain:c]", "âm c"], ["[key:ar]", "âm ar"]], vi: "car: ô tô" },
        { step: 1, image: img("star"), top: "st + ar", build: [["[plain:st]", "âm st"], ["[key:ar]", "âm ar"]], vi: "star: ngôi sao" },
        { step: 2, image: img("park"), top: "p · ar · k", line: "[plain:p] [key:ar] [plain:k]", vi: "park: công viên", say: "park." },
        { step: 2, image: img("shark"), top: "sh · ar · k", line: "[plain:sh] [key:ar] [plain:k]", vi: "shark: cá mập", say: "shark." },
        { step: 2, image: img("scarf"), top: "sc · ar · f", line: "[plain:sc] [key:ar] [plain:f]", vi: "scarf: khăn quàng", say: "scarf." },
        { step: 1, image: img("star"), ask: { q: "[plain:st] + [key:ar] → ?", a: "[key:star]" }, vi: "Ghép lại thành từ gì?", aVi: "ngôi sao" },
      ] },
      chant,
      oops: { wrong: "shak", right: "shark", tip: "Don’t forget the r.", tipVi: "Đừng quên chữ r." },
    },

    /* ---------- Lesson 5 · Reading: collections (page 28) ---------- */
    {
      id: "5", title: "My collection", titleVi: "Bộ sưu tập của mình", sub: "Read about six collections", subVi: "Đọc về sáu bộ sưu tập",
      stop: img("shells"), page: 28, cols: 4,
      words: [
        w("stickers", "hình dán", "stickers", "I collect stickers.", "Mình sưu tầm hình dán."),
        w("posters", "áp phích", "posters", "My posters are on the wall.", "Áp phích của mình ở trên tường."),
        w("comics", "truyện tranh", "comics", "His comics are funny.", "Truyện tranh của bạn ấy rất vui."),
        w("postcards", "bưu thiếp", "postcards", "Their postcards are pretty.", "Bưu thiếp của họ rất đẹp."),
        w("pins", "huy hiệu cài", "pins", "I put pins on my bag.", "Mình gắn huy hiệu lên cặp."),
        w("shells", "vỏ sò", "shells", "Our shells are from the beach.", "Vỏ sò của chúng mình lấy từ bãi biển."),
        w("collect", "sưu tầm", "collect", "What do you collect?", "Bạn sưu tầm gì?"),
        w("a collection", "một bộ sưu tập", "collection", "This is my collection.", "Đây là bộ sưu tập của mình."),
      ],
      grammar: { title: "Talking about collections", titleVi: "Nói về bộ sưu tập", steps: [
        { step: "Step 1 · I collect · Mình sưu tầm", title: "Say what you collect", titleVi: "Nói em sưu tầm gì", formula: "I / We + collect + things",
          arrows: [["a sticker", "stickers", "Sưu tầm nhiều cái → thêm s."], ["I collect", "We collect", "Nhiều người cùng sưu tầm → We."]],
          en: "Use collect with many things.", vi: "Sau collect nói nhiều đồ (thêm s).", image: img("stickers"),
          examples: [["I collect stickers.", "Mình sưu tầm hình dán."], ["We collect shells.", "Chúng mình sưu tầm vỏ sò."]] },
        { step: "Step 2 · Whose? · Của ai?", title: "our and their again", titleVi: "Lại là our và their", formula: "Our / Their + things + are + where or what",
          arrows: [["We collect shells.", "Our shells are pretty.", "we → our."], ["They collect postcards.", "Their postcards are pretty.", "they → their."]],
          en: "Then talk about the things.", vi: "Rồi nói thêm về đồ đó.", image: img("shells"),
          examples: [["Our shells are from the beach.", "Vỏ sò của chúng mình lấy từ bãi biển."], ["Their postcards are from many countries.", "Bưu thiếp của họ từ nhiều nước."]] },
        { step: "Step 3 · Favorite · Thích nhất", title: "Your favorite one", titleVi: "Cái em thích nhất", formula: "My favorite + thing + is + a …",
          arrows: [["I like the star sticker best.", "My favorite sticker is a star.", "like … best = favorite."], ["sticker", "My favorite sticker", "favorite đứng trước đồ vật."]],
          en: "Say favorite for the one you like best.", vi: "Dùng favorite cho cái thích nhất.", image: img("collection"),
          examples: [["My favorite sticker is a star.", "Hình dán mình thích nhất là ngôi sao."]] },
      ], slides: [
        { step: 1, image: img("stickers"), top: "I collect", build: [["[who:I]", "mình"], ["[key:collect]", "sưu tầm"], ["[plain:stickers].", "hình dán"]], vi: "Mình sưu tầm hình dán." },
        { step: 1, image: img("comics"), line: "[who:I] [key:collect] [plain:comics].", vi: "Mình sưu tầm truyện tranh." },
        { step: 2, image: img("shells"), top: "Our", build: [["[who:Our shells]", "vỏ sò của chúng mình"], ["[be:are]", "thì"], ["[key:pretty].", "đẹp"]], vi: "Vỏ sò của chúng mình đẹp." },
        { step: 2, image: img("postcards"), top: "Their", line: "[who:Their postcards] [be:are] [key:pretty].", vi: "Bưu thiếp của họ đẹp." },
        { step: 3, image: img("collection"), top: "Favorite", build: [["[who:My favorite]", "của mình thích nhất"], ["[plain:sticker]", "hình dán"], ["[be:is]", "là"], ["[key:a star].", "ngôi sao"]], vi: "Hình dán mình thích nhất là ngôi sao." },
        { step: 1, image: img("pins"), ask: { q: "[ask:What] [be:do] [who:you] [key:collect]?", a: "[who:I] [key:collect] [plain:pins]." }, vi: "Bạn sưu tầm gì?", aVi: "Mình sưu tầm huy hiệu." },
      ] },
      reading,
      oops: { wrong: "I collect a sticker.", right: "I collect stickers.", tip: "You collect many, so add s.", tipVi: "Sưu tầm là nhiều cái, nên thêm s." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 29) ---------- */
    {
      id: "6", title: "Shop interview", titleVi: "Phỏng vấn ở cửa hàng", sub: "Ask, listen, and write your own collection", subVi: "Hỏi, nghe và viết về bộ sưu tập của em",
      stop: img("what-collect"), page: 29, cols: 4,
      words: [
        w("What do you collect?", "Bạn sưu tầm gì?", "what-collect", "What do you collect?", "Bạn sưu tầm gì?", { scene: true }),
        w("I collect …", "Mình sưu tầm …", "i-collect", "I collect postcards.", "Mình sưu tầm bưu thiếp.", { scene: true, say: "I collect postcards." }),
        w("How many?", "Bao nhiêu?", "how-many", "How many comics do you have?", "Bạn có bao nhiêu truyện?", { scene: true }),
        w("favorite", "thích nhất", "favorite", "This is my favorite pin.", "Đây là huy hiệu mình thích nhất."),
        w("comma", "dấu phẩy", "comma", "Pins, shells and stamps.", "Huy hiệu, vỏ sò và tem."),
        w("period", "dấu chấm", "period", "I collect pins.", "Mình sưu tầm huy hiệu."),
        w("question mark", "dấu hỏi", "question-mark", "What is this?", "Đây là gì?"),
        w("write", "viết", "write", "Write about your collection.", "Viết về bộ sưu tập của em."),
      ],
      grammar: { title: "Interview and punctuation", titleVi: "Hỏi đáp và dấu câu", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask about a collection", titleVi: "Hỏi về bộ sưu tập", formula: "What + do + you + collect?",
          arrows: [["You collect pins.", "What do you collect?", "Đổi pins thành What, thêm do."], ["What do you collect?", "I collect pins.", "Trả lời: bắt đầu bằng I collect."]],
          en: "Use do you in the question.", vi: "Câu hỏi có do you.", image: img("what-collect"),
          examples: [["What do you collect?", "Bạn sưu tầm gì?"], ["I collect pins.", "Mình sưu tầm huy hiệu."]] },
        { step: "Step 2 · How many? · Bao nhiêu?", title: "Ask how many", titleVi: "Hỏi số lượng", formula: "How many + things + do you have?",
          arrows: [["ten comics", "How many comics?", "Hỏi số lượng: How many + đồ vật có s."], ["How many comics do you have?", "I have ten.", "Trả lời: I have + số."]],
          en: "Use How many with plural things.", vi: "Sau How many là danh từ số nhiều.", image: img("how-many"),
          examples: [["How many comics do you have?", "Bạn có bao nhiêu truyện?"], ["I have ten.", "Mình có mười cuốn."]] },
        { step: "Step 3 · , . ? · Dấu câu", title: "End with the right mark", titleVi: "Đặt đúng dấu câu", formula: "Sentence + the right mark",
          arrows: [["What do you collect", "What do you collect?", "Câu hỏi: dấu hỏi."], ["I collect pins", "I collect pins.", "Câu kể: dấu chấm."], ["pins shells comics", "pins, shells and comics", "Liệt kê: dấu phẩy."]],
          en: "A question ends with a question mark.", vi: "Câu hỏi kết thúc bằng dấu hỏi.", image: img("question-mark"),
          examples: [["What do you collect?", "Bạn sưu tầm gì?"], ["I collect pins, shells and comics.", "Mình sưu tầm huy hiệu, vỏ sò và truyện."]] },
      ], slides: [
        { step: 1, image: img("what-collect"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:do] [who:you]", "bạn"], ["[key:collect]?", "sưu tầm"]], vi: "Bạn sưu tầm gì?" },
        { step: 1, image: img("i-collect"), line: "[who:I] [key:collect] [plain:postcards].", vi: "Mình sưu tầm bưu thiếp." },
        { step: 2, image: img("how-many"), top: "How many", build: [["[ask:How many]", "bao nhiêu"], ["[plain:comics]", "truyện"], ["[be:do] [who:you] [key:have]?", "bạn có"]], vi: "Bạn có bao nhiêu truyện?" },
        { step: 3, image: img("question-mark"), top: "Question", line: "[ask:What] [be:do] [who:you] [key:collect]?", vi: "Câu hỏi: dấu hỏi" },
        { step: 3, image: img("period"), top: "Sentence", line: "[who:I] [key:collect] [plain:pins].", vi: "Câu kể: dấu chấm" },
        { step: 3, image: img("comma"), top: "A list", line: "[plain:pins,] [plain:shells] [key:and] [plain:comics]", vi: "Liệt kê: dấu phẩy" },
        { step: 3, image: img("write"), ask: { q: "[plain:How many pins do you have]", a: "[key:?]" }, vi: "Cuối câu đặt dấu gì?", aVi: "dấu hỏi" },
      ] },
      listening, writing,
      oops: { wrong: "What do you collect.", right: "What do you collect?", tip: "A question needs a question mark.", tipVi: "Câu hỏi phải có dấu hỏi." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const add = (lesson, mode, prompt, answer, options, extra = {}) => Q.push({ id: `l${lesson}-${String(Q.length + 1).padStart(2, "0")}`, lesson: String(lesson), mode, prompt, answer, ...(options ? { options } : {}), ...extra });
  const tf = (lesson, prompt, answer, extra) => add(lesson, "tf", `True or False: ${prompt}`, answer ? "True" : "False", null, extra);
  const whats = (lesson, pic, answer, others, hint) => add(lesson, "mc", "What’s this?", answer, [answer, ...others], { image: img(pic), hint });

  whats(1, "camera", "a camera", ["a computer", "a TV"], "You take photos with it.");
  whats(1, "tv", "a TV", ["a CD player", "a camera"], "You watch it.");
  whats(1, "computer", "a computer", ["a DVD player", "an MP3 player"], "It has a keyboard.");
  whats(1, "dvd-player", "a DVD player", ["a TV", "a camera"], "It plays movies from a disc.");
  whats(1, "cd-player", "a CD player", ["a computer", "a TV"], "It plays music from a disc.");
  whats(1, "mp3-player", "an MP3 player", ["a DVD player", "a computer"], "It is small and plays songs.");
  add(1, "mc", "I want to watch a show. Please ___ the TV.", "turn on", ["turn on", "turn off", "close"], { image: img("turn-on"), hint: "The screen is dark now." });
  add(1, "mc", "It’s bedtime. Please ___ the TV.", "turn off", ["turn off", "turn on", "open"], { image: img("turn-off"), hint: "We stop watching." });
  tf(1, "We take photos with a camera.", true);
  tf(1, "We watch movies on a camera bag.", false, { hint: "We watch movies on a TV." });
  add(1, "mc", "In the story, what does Ben ask to use?", "a camera", ["a camera", "a TV", "a computer"], { hint: "Look at picture 2." });
  add(1, "mc", "Who says “Welcome to the Swap Shop!”?", "Ollie", ["Ollie", "Mia", "Ben"]);
  tf(1, "In the story, the CD player is very loud.", true, { hint: "Look at picture 5." });
  add(1, "blank", "Write the word: We listen to songs on a CD ___.", "player", null, { hint: "p _ _ _ _ _" });
  add(1, "scramble", "Make the sentence.", "Turn off the computer.", null, { words: ["Turn", "off", "the", "computer."] });

  add(2, "mc", "We have a computer. It is ___ computer.", "our", ["our", "we", "us"], { image: img("our-computer"), hint: "we → our" });
  add(2, "mc", "They have a TV. It is ___ TV.", "their", ["their", "they", "them"], { image: img("their-tv"), hint: "they → their" });
  add(2, "mc", "You have a camera. Is it ___ camera?", "your", ["your", "you", "yours"], { image: img("your-camera"), hint: "you → your" });
  add(2, "mc", "I have an MP3 player. It is ___ MP3 player.", "my", ["my", "I", "me"], { image: img("my-mp3"), hint: "I → my" });
  add(2, "mc", "___ I use your camera, please?", "Can", ["Can", "Am", "Is"], { image: img("can-i") });
  add(2, "mc", "Can I use your CD player? Yes, ___.", "you can", ["you can", "you are", "you do"], { image: img("yes-can") });
  add(2, "mc", "Can I use your TV? No, you ___.", "can’t", ["can’t", "aren’t", "don’t"], { image: img("no-cant") });
  add(2, "mc", "You give a friend the camera. What do you say?", "Here you are.", ["Here you are.", "Good night.", "Goodbye."], { image: img("here-you-are") });
  tf(2, "“our” is for your things and my things together.", true);
  tf(2, "We say “their” about our own things.", false, { hint: "their is for other people." });
  add(2, "blank", "Can I use ___ computer, please? (you)", "your", null, { hint: "you → your" });
  add(2, "scramble", "Make the question.", "Can I use your camera, please?", null, { words: ["Can", "I", "use", "your", "camera,", "please?"] });
  add(2, "mc", "Mia and Ben talk about their own computer: “___ computer is new.”", "Our", ["Our", "Their", "Your"], { image: img("our-computer"), hint: "They are speaking." });

  add(3, "mc", "___ you turn on the TV, please?", "Can", ["Can", "Are", "Is"], { image: img("ask-tv-on") });
  add(3, "mc", "I want to watch. Can you turn ___ the TV, please?", "on", ["on", "off", "in"], { image: img("ask-tv-on") });
  add(3, "mc", "It’s very loud! Can you turn ___ the CD player, please?", "off", ["off", "on", "in"], { image: img("cd-player") });
  add(3, "mc", "Which is a nice way to ask?", "Can you help me, please?", ["Can you help me, please?", "Help me now!", "You help."], { image: img("ask-help") });
  add(3, "mc", "Can you open the box? ___!", "Sure", ["Sure", "Thank you", "Goodbye"], { image: img("sure") });
  tf(3, "We say “please” when we ask for help.", true);
  tf(3, "It’s OK to take a friend’s camera and not ask.", false, { hint: "Ask first." });
  add(3, "mc", "It’s time for bed. Can you ___ the computer, please?", "turn off", ["turn off", "turn on", "open"], { image: img("ask-computer-off") });
  add(3, "mc", "Can you open the box? Sorry, I ___.", "can’t", ["can’t", "am not", "don’t"], { image: img("sorry") });
  add(3, "blank", "Can ___ help me, please? (bạn)", "you", null, { hint: "bạn = y _ _" });
  add(3, "scramble", "Make the request.", "Can you turn off the TV, please?", null, { words: ["Can", "you", "turn", "off", "the", "TV,", "please?"] });
  add(3, "mc", "A friend helps you. What do you say?", "Thank you!", ["Thank you!", "Sorry, I can’t.", "No!"], { image: img("thank-you") });

  whats(4, "car", "a car", ["a star", "a park"], "It has four wheels.");
  whats(4, "shark", "a shark", ["a scarf", "a car"], "It lives in the sea.");
  whats(4, "star", "a star", ["a car", "a shark"], "You see it at night.");
  whats(4, "scarf", "a scarf", ["a shark", "a star"], "You wear it.");
  add(4, "mc", "We play in the ___.", "park", ["park", "shark", "scarf"], { image: img("park") });
  add(4, "mc", "Which word has “ar”?", "star", ["star", "sea", "stop"]);
  add(4, "mc", "Which word does NOT have “ar”?", "shell", ["shell", "car", "scarf"]);
  tf(4, "“car”, “park” and “shark” have the sound “ar”.", true);
  tf(4, "“comic” has the sound “ar”.", false);
  add(4, "blank", "Put them together: sh + ar + k = ___", "shark", null, { image: img("shark") });
  add(4, "blank", "Put them together: sc + ar + f = ___", "scarf", null, { image: img("scarf") });
  add(4, "mc", "Which letters are missing? p _ _ k", "ar", ["ar", "or", "er"], { image: img("park") });

  add(5, "mc", "What are these?", "stickers", ["stickers", "shells", "comics"], { image: img("stickers") });
  add(5, "mc", "What are these?", "shells", ["shells", "pins", "posters"], { image: img("shells") });
  add(5, "mc", "What are these?", "postcards", ["postcards", "posters", "stickers"], { image: img("postcards") });
  add(5, "mc", "Who collects stickers?", "Mia", ["Mia", "Ben", "Leo"], { passage: "I’m Mia. I collect stickers. I have fifty stickers." });
  add(5, "mc", "What does Leo collect?", "posters", ["posters", "pins", "comics"], { passage: "My name is Leo. I collect posters. They are on my wall." });
  add(5, "mc", "What do Mia and Ben collect together?", "shells", ["shells", "stickers", "pins"], { passage: "We collect shells. Our shells are from the beach." });
  tf(5, "Zoe collects pins.", true, { passage: "Hi, I’m Zoe. I collect pins. I put my pins on my bag." });
  tf(5, "Leo and Zoe collect comics.", false, { passage: "Leo and Zoe collect postcards. Their postcards are from many countries." });
  add(5, "mc", "Leo and Zoe have postcards. These are ___ postcards.", "their", ["their", "they", "them"], { image: img("postcards") });
  add(5, "mc", "Where are their shells from?", "the beach", ["the beach", "the shop", "the school"], { passage: "We collect shells. Our shells are from the beach." });
  add(5, "blank", "A group of things you collect is a ___.", "collection", null, { hint: "c _ _ _ _ _ _ _ _ _" });
  add(5, "mc", "My ___ sticker is a star. I like it best.", "favorite", ["favorite", "collect", "many"], { image: img("collection") });

  add(6, "mc", "What ___ you collect?", "do", ["do", "are", "is"], { image: img("what-collect") });
  add(6, "mc", "I ___ postcards.", "collect", ["collect", "collects", "collecting"], { image: img("i-collect") });
  add(6, "mc", "Which mark goes at the end? “What do you collect”", "question mark ?", ["question mark ?", "period .", "comma ,"], { image: img("question-mark") });
  add(6, "mc", "Which mark goes at the end? “I collect stickers”", "period .", ["period .", "question mark ?", "comma ,"], { image: img("period") });
  add(6, "mc", "Which mark goes after “pins”? “I collect pins ___ shells and comics.”", "comma ,", ["comma ,", "period .", "question mark ?"], { image: img("comma") });
  add(6, "mc", "How many comics do you have?", "I have twenty.", ["I have twenty.", "Yes, I do.", "It is blue."], { image: img("how-many") });
  tf(6, "A question ends with a question mark.", true);
  tf(6, "We put a comma at the end of every sentence.", false);
  add(6, "blank", "How ___ stickers do you have?", "many", null, { hint: "m _ _ _" });
  add(6, "scramble", "Make the question.", "What do you collect?", null, { words: ["What", "do", "you", "collect?"] });
  add(6, "scramble", "Make the sentence.", "My favorite color is pink.", null, { words: ["My", "favorite", "color", "is", "pink."] });

  add("mix", "mc", "Can I use your camera? Yes, you ___.", "can", ["can", "are", "do"]);
  add("mix", "mc", "We collect shells. These are ___ shells.", "our", ["our", "we", "us"]);
  add("mix", "mc", "Can you ___ the CD player, please? It’s too loud!", "turn off", ["turn off", "turn on", "collect"]);
  add("mix", "mc", "Which thing plays music?", "a CD player", ["a CD player", "a scarf", "a shell"]);
  add("mix", "mc", "They have stickers. ___ stickers are new.", "Their", ["Their", "They", "Them"]);
  tf("mix", "We ask first before we use a friend’s things.", true);

  /* the eight borrowed things of the big review: who each one goes back to */
  const back = (word, vi, image, owner, ownerVi) => ({ word, vi, image: img(image), owner, ownerVi });

  window.PEA_UNIT = {
    meta: {
      id: "ff3-unit3-swap-shop", title: "Octopus Swap Shop", titleWords: ["Octopus", "Swap Shop"],
      course: "Family and Friends 3, Unit 3",
    },
    design: {
      concept: "A swap shop where Ollie the octopus lends things: every lesson is a shop cubby and every word is a thing on its shelf",
      navigation: "a wall of numbered cubbies, then the return desk, the question counter and the play corner",
      signature: "switch it on: a shelf thing stays dim until it is tapped; the big review returns eight borrowed things until the shop opens",
      fonts: ["Baloo 2", "Andika"],
      palette: ["#14387f", "#ffc531", "#087682", "#ff8a70", "#6d35b5", "#eefaf8"],
      motifs: ["shop cubbies", "loan tags", "power switch", "shelves"],
    },
    theme: {
      colors: { deep: "#14387f", accent1: "#ffc531", accent2: "#087682", accent3: "#ff8a70", accent4: "#6d35b5", paper: "#eefaf8", ink: "#10292d" },
    },
    hero: {
      image: img("hero"), alt: "Ollie the purple octopus behind the counter of a bright shop full of cameras, players and screens",
      line: "Borrow things, ask nicely and give them back.", lineVi: "Mượn đồ, hỏi lịch sự và nhớ trả lại.",
      start: "Open the shop", focus: "60% 50%",
    },
    guide: { name: "Ollie", image: img("ollie"), face: img("ollie-face"), alt: "Ollie the octopus shopkeeper", hello: "I forgot who borrowed what. Help me give everything back!", helloVi: "Mình quên ai mượn gì rồi. Giúp mình trả lại hết nhé!" },
    lessons,
    final: {
      intro: "Give eight borrowed things back to their owners. One right answer returns one thing.", introVi: "Trả tám món đồ về đúng chủ. Mỗi câu đúng trả được một món.",
      stop: img("return-desk"),
      summary: [
        { lesson: "Turn it on!", lessonVi: "Bật lên nào!", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a camera.", replyVi: "Đó là máy ảnh.", key: "turn on · turn off", keyVi: "bật · tắt" },
        { lesson: "Whose is it?", lessonVi: "Của ai đấy?", cue: "Can I use your camera?", cueVi: "Cho mình mượn máy ảnh nhé?", reply: "Yes, you can.", replyVi: "Được chứ.", key: "your · our · their", keyVi: "của bạn · của chúng mình · của họ" },
        { lesson: "Can you help?", lessonVi: "Bạn giúp mình nhé?", cue: "Can you turn on the TV, please?", cueVi: "Bạn bật ti vi giúp nhé?", reply: "Sure!", replyVi: "Được thôi!", key: "Can you …, please?", keyVi: "nhờ giúp lịch sự" },
        { lesson: "Star sounds", lessonVi: "Âm ar", cue: "sh + ar + k", cueVi: "ghép âm", reply: "shark", replyVi: "cá mập", key: "car · park · shark · star · scarf", keyVi: "âm ar" },
        { lesson: "My collection", lessonVi: "Bộ sưu tập", cue: "What do they collect?", cueVi: "Họ sưu tầm gì?", reply: "Their postcards!", replyVi: "Bưu thiếp của họ!", key: "I collect + things", keyVi: "sưu tầm + đồ vật" },
        { lesson: "Shop interview", lessonVi: "Phỏng vấn", cue: "How many pins do you have?", cueVi: "Bạn có bao nhiêu huy hiệu?", reply: "I have twelve.", replyVi: "Mình có mười hai.", key: "? . ,", keyVi: "dấu hỏi, dấu chấm, dấu phẩy" },
      ],
      stories: [],
    },
    collect: {
      lock: "bars",
      items: [
        back("a camera", "máy ảnh", "camera", "Ben", "Ben"),
        back("an MP3 player", "máy MP3", "mp3-player", "Mia", "Mia"),
        back("a computer", "máy tính", "computer", "Mia and Ben", "Mia và Ben"),
        back("comics", "truyện tranh", "comics", "Ben", "Ben"),
        back("posters", "áp phích", "posters", "Leo", "Leo"),
        back("pins", "huy hiệu", "pins", "Zoe", "Zoe"),
        back("shells", "vỏ sò", "shells", "Mia and Ben", "Mia và Ben"),
        back("postcards", "bưu thiếp", "postcards", "Leo and Zoe", "Leo và Zoe"),
      ],
      board: "Returned {n} of {total}", boardVi: "Đã trả {n}/{total}",
      got: "Yes! Give back {word}.", gotVi: "Đúng rồi! Trả {vi}.",
      all: "Everything is back. The shop is open!", allVi: "Trả hết rồi. Cửa hàng mở cửa!",
      some: "Some things are still on the desk.", someVi: "Vẫn còn đồ trên quầy.",
      again: "Lend them again", againVi: "Cho mượn lại",
      how: "Answer to return the next thing.", howVi: "Trả lời để trả món tiếp theo.",
      finish: "Finish", cheerAll: "Great shopkeeping!", cheerSome: "Nearly there!",
    },
    questions: Q,
  };
})();
