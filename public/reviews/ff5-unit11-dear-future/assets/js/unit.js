/* Dear Future, Family and Friends 5 Unit 11 “A message for the future” (Student Book pages 108–115).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/capsule.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   We had no readable copy of the Student Book pages, only the lesson guide (public/Lesson-Guide.csv): the words, the
   grammar points, the topics and the two films the book reviews follow the book; the story, both film reviews (in our own
   words), the film-club listening and every example sentence are our own short texts. The song “Leave a message for
   the future” is named, not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one catalogue tag: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#39203c", accent1: "#f2b48c", accent2: "#4a4f9a", accent3: "#d9c3f0", accent4: "#a8322d", paper: "#f4ecdd", ink: "#22190f", soil: "#6b4a2f", steel: "#9aa7b0", wax: "#a8322d" };

  const story = {
    title: "A message for the future", titleVi: "Lời nhắn gửi tương lai", right: ["Fin"],
    source: "Our own story for the lesson (the book’s story on page 108 is not copied here).",
    panels: [
      { image: img("story-1"), alt: "In the club room Fin holds up a shiny steel tube with a screw lid; the friends lean in to look", lines: [
        ["Fin", "Look at this! It’s a time capsule.", "Nhìn này! Đây là một hộp thời gian."],
        ["Kate", "What’s a time capsule?", "Hộp thời gian là gì ạ?"],
        ["Fin", "We put things from today inside it. People open it in the future.", "Chúng ta bỏ những đồ vật của ngày hôm nay vào trong. Người ở tương lai sẽ mở nó ra."]] },
      { image: img("story-2"), alt: "The friends sit round the table thinking, while Fin writes a list on a big sheet of paper", lines: [
        ["Libby", "What can we put in it?", "Chúng ta có thể bỏ gì vào?"],
        ["Fin", "Things that show our life today.", "Những thứ cho thấy cuộc sống của chúng ta hôm nay."],
        ["Ed", "I’ll bring my diary!", "Mình sẽ mang cuốn nhật ký của mình!"]] },
      { image: img("story-3"), alt: "The next day the table is covered with objects: a photo album, coins and a bank note, a stamp, a receipt and a memory stick", lines: [
        ["Libby", "Here’s a photo album of our club.", "Đây là một cuốn album ảnh của câu lạc bộ mình."],
        ["Ed", "And here’s some money: two coins and a note.", "Còn đây là ít tiền: hai đồng xu và một tờ tiền giấy."],
        ["Kate", "I’ve got a stamp and a receipt from the bookshop.", "Mình có một con tem và một tờ hóa đơn của hiệu sách."]] },
      { image: img("story-4"), alt: "Kate writes a letter at the table with a smile; Libby reads over her shoulder", lines: [
        ["Kate", "I’m writing a letter to the future.", "Mình đang viết một lá thư gửi tương lai."],
        ["Libby", "What does it say?", "Thư viết gì thế?"],
        ["Kate", "It says: Hello! What’s life like in 2076?", "Thư viết: Xin chào! Cuộc sống năm 2076 thế nào?"]] },
      { image: img("story-5"), alt: "In the park the friends dig a hole next to a huge old tree; Fin holds the capsule and Ed holds a hand-drawn map", lines: [
        ["Fin", "Let’s bury it here, next to the big tree.", "Hãy chôn nó ở đây, cạnh cái cây to."],
        ["Ed", "Don’t forget the map!", "Đừng quên tấm bản đồ nhé!"]] },
      { image: img("story-6"), alt: "The hole is filled in; a small stone marker stands by the tree and the friends wave goodbye to it", lines: [
        ["Libby", "Goodbye, time capsule! See you in fifty years.", "Tạm biệt hộp thời gian! Hẹn gặp lại sau năm mươi năm nữa."],
        ["Kate", "In fifty years’ time, we’ll be sixty-one!", "Năm mươi năm nữa, tụi mình sẽ sáu mươi mốt tuổi!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 108) ---------- */
    {
      id: "1", title: "Into the capsule", titleVi: "Bỏ vào hộp thời gian", sub: "The club fills a time capsule and buries it in the park", subVi: "Câu lạc bộ lấp đầy hộp thời gian và chôn nó trong công viên",
      stop: img("story-5"), page: 108,
      words: [
        w("a time capsule", "hộp thời gian", "story-1", "Look at this! It’s a time capsule.", "Nhìn này! Đây là một hộp thời gian.", { scene: true }),
        w("our life today", "cuộc sống của chúng ta hôm nay", "story-2", "We put in things that show our life today.", "Chúng ta bỏ vào những thứ cho thấy cuộc sống hôm nay.", { scene: true }),
        w("Here’s …", "Đây là …", "story-3", "Here’s a photo album of our club.", "Đây là một cuốn album ảnh của câu lạc bộ mình.", { scene: true }),
        w("a letter to the future", "lá thư gửi tương lai", "story-4", "I’m writing a letter to the future.", "Mình đang viết một lá thư gửi tương lai.", { scene: true }),
        w("Let’s bury it!", "Hãy chôn nó xuống!", "story-5", "Let’s bury it here, next to the big tree.", "Hãy chôn nó ở đây, cạnh cái cây to.", { scene: true }),
        w("in fifty years’ time", "năm mươi năm nữa", "story-6", "In fifty years’ time, we’ll be sixty-one!", "Năm mươi năm nữa, tụi mình sẽ sáu mươi mốt tuổi!", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Show it · Đưa ra", title: "Show what you’ve got", titleVi: "Đưa ra đồ vật em có", formula: "Here’s + a / some + thing",
          arrows: [["a photo album", "Here’s a photo album.", "Đưa đồ vật ra → Here’s + đồ vật."], ["Here is", "Here’s", "Here is viết tắt là Here’s."]],
          en: "Say Here’s … when you give or show something.", vi: "Nói Here’s … khi đưa hoặc cho xem một đồ vật.", image: img("story-3"),
          examples: [["Here’s a photo album of our club.", "Đây là một cuốn album ảnh của câu lạc bộ mình."], ["Here’s some money.", "Đây là ít tiền."]] },
        { step: "Step 2 · Let’s · Rủ nhau", title: "Make a plan together", titleVi: "Rủ cả nhóm cùng làm", formula: "Let’s + verb + it + place",
          arrows: [["bury it", "Let’s bury it.", "Rủ cả nhóm làm → Let’s + động từ."], ["here", "Let’s bury it here, next to the big tree.", "Thêm nơi chốn ở cuối câu."]],
          en: "Say Let’s … to plan something with friends.", vi: "Nói Let’s … để rủ các bạn cùng làm.", image: img("story-5"),
          examples: [["Let’s bury it here, next to the big tree.", "Hãy chôn nó ở đây, cạnh cái cây to."]] },
        { step: "Step 3 · Don’t forget · Đừng quên", title: "Remind a friend", titleVi: "Nhắc bạn", formula: "Don’t forget + the + thing!",
          arrows: [["the map", "Don’t forget the map!", "Nhắc ai đó → Don’t forget + đồ vật."], ["Do not", "Don’t", "Do not viết tắt là Don’t."]],
          en: "Say Don’t forget … to help a friend remember.", vi: "Nói Don’t forget … để nhắc bạn nhớ.", image: img("map"),
          examples: [["Don’t forget the map!", "Đừng quên tấm bản đồ nhé!"], ["Don’t forget your diary!", "Đừng quên cuốn nhật ký của cậu nhé!"]] },
        { step: "Step 4 · The future · Tương lai", title: "Talk about the future", titleVi: "Nói về tương lai", formula: "In + fifty years’ time, + we’ll be + age",
          arrows: [["fifty years later", "in fifty years’ time", "Năm mươi năm nữa → in fifty years’ time."], ["we will be", "we’ll be", "we will viết tắt là we’ll."]],
          en: "Say in … years’ time for the future.", vi: "Nói in … years’ time khi nói về tương lai.", image: img("story-6"),
          examples: [["In fifty years’ time, we’ll be sixty-one!", "Năm mươi năm nữa, tụi mình sẽ sáu mươi mốt tuổi!"]] },
      ], slides: [
        { step: 1, image: img("story-3"), top: "Show it", build: [["[key:Here|be:’s]", "đây là"], ["[plain:a photo album]", "một cuốn album ảnh"], ["[plain:of our club].", "của câu lạc bộ mình"]], vi: "Đây là một cuốn album ảnh của câu lạc bộ mình." },
        { step: 1, pair: ["Here’s", "Here is"], vi: "Here’s là cách viết ngắn của Here is.", say: "Here’s. Here is." },
        { step: 1, image: img("money"), line: "[key:Here|be:’s] [plain:some money].", vi: "Đây là ít tiền." },
        { step: 2, image: img("story-5"), top: "Plan it", build: [["[key:Let’s]", "hãy cùng"], ["[be:bury]", "chôn"], ["[who:it]", "nó"], ["[plain:here, next to the big tree].", "ở đây, cạnh cái cây to"]], vi: "Hãy chôn nó ở đây, cạnh cái cây to." },
        { step: 3, image: img("map"), top: "Remember!", build: [["[key:Don’t forget]", "đừng quên"], ["[plain:the map]!", "tấm bản đồ"]], vi: "Đừng quên tấm bản đồ nhé!" },
        { step: 3, bad: "Don’t forget take the map!", line: "[key:Don’t forget] [plain:the map]!", vi: "Don’t forget + đồ vật, không cần thêm take." },
        { step: 4, image: img("story-6"), top: "Fifty years", build: [["[plain:In fifty years’ time],", "năm mươi năm nữa"], ["[who:we|be:’ll be]", "tụi mình sẽ"], ["[key:sixty-one]!", "sáu mươi mốt tuổi"]], vi: "Năm mươi năm nữa, tụi mình sẽ sáu mươi mốt tuổi!" },
        { step: 4, pair: ["we’ll", "we will"], vi: "we’ll là cách viết ngắn của we will.", say: "we’ll. we will." },
        { step: 1, image: img("story-3"), ask: { q: "[ask:What] [be:does] [who:Libby] [key:bring]?", a: "[key:Here|be:’s] [plain:a photo album of our club]." }, vi: "Libby mang gì đến?", aVi: "Đây là một cuốn album ảnh của câu lạc bộ mình." },
        { step: 4, image: img("story-6"), ask: { q: "[ask:How old] [be:will] [who:Kate] [key:be] [plain:in fifty years’ time]?", a: "[who:She|be:’ll be] [key:sixty-one]!" }, vi: "Năm mươi năm nữa Kate sẽ bao nhiêu tuổi?", aVi: "Bạn ấy sẽ sáu mươi mốt tuổi!" },
      ] },
      story,
      oops: { wrong: "Let’s to bury it here.", right: "Let’s bury it here.", tip: "After Let’s, use the verb with no to.", tipVi: "Sau Let’s là động từ nguyên mẫu, không có to." },
    },

    /* ---------- Lesson 2 · Words and word study (page 109) ---------- */
    {
      id: "2", title: "Things from today", titleVi: "Đồ vật của hôm nay", sub: "Eight things for a time capsule, and words with two meanings", subVi: "Tám đồ vật cho hộp thời gian, và những từ có hai nghĩa",
      stop: img("time-capsule"), page: 109, cols: 4,
      words: [
        w("money", "tiền", "money", "Here’s some money: two coins and a note.", "Đây là ít tiền: hai đồng xu và một tờ tiền giấy.", { def: "coins and notes that you pay with" }),
        w("stamp", "con tem", "stamp", "A stamp is stuck on a letter.", "Con tem được dán lên lá thư.", { def: "a small piece of paper you put on a letter to send it" }),
        w("photo album", "album ảnh", "photo-album", "Our photos are kept in a photo album.", "Ảnh của tụi mình được giữ trong album ảnh.", { def: "a book for keeping photos in" }),
        w("diary", "nhật ký", "diary", "I write in my diary every night.", "Mình viết nhật ký mỗi tối.", { def: "a book where you write about your day" }),
        w("receipt", "hóa đơn, biên lai", "receipt", "The receipt shows the price of the book.", "Tờ hóa đơn cho biết giá của cuốn sách.", { def: "a piece of paper that shows what you paid" }),
        w("memory stick", "USB, thẻ nhớ", "memory-stick", "Our videos are saved on a memory stick.", "Các đoạn phim của tụi mình được lưu trong USB.", { def: "a small thing that keeps computer files" }),
        w("manual", "sách hướng dẫn", "manual", "The manual tells you how to use the camera.", "Sách hướng dẫn chỉ cho em cách dùng máy ảnh.", { def: "a small book that tells you how to use a machine" }),
        w("time capsule", "hộp thời gian", "time-capsule", "The time capsule is buried in the park.", "Hộp thời gian được chôn trong công viên.", { def: "a box of things from today for people in the future" }),
      ],
      grammar: { title: "One word, two meanings", titleVi: "Một từ, hai nghĩa", steps: [
        { step: "Step 1 · stamp · Con tem / dậm chân", title: "a stamp or stamp your feet", titleVi: "con tem hay dậm chân", formula: "a + stamp (a thing) → stamp + your feet (an action)",
          arrows: [["a stamp", "a stamp on a letter", "Có a phía trước → danh từ: con tem."], ["stamp", "stamp your feet", "Là hành động → động từ: dậm chân."]],
          en: "The same word can be a thing or an action.", vi: "Cùng một từ có thể chỉ đồ vật hoặc hành động.", images: [img("stamp"), img("stamp-feet")],
          examples: [["There’s a stamp on the letter.", "Có một con tem trên lá thư."], ["Stamp your feet to the music!", "Hãy dậm chân theo nhạc!"]] },
        { step: "Step 2 · watch · Đồng hồ / xem", title: "a watch or watch a film", titleVi: "đồng hồ đeo tay hay xem phim", formula: "a + watch (a thing) → watch + a film (an action)",
          arrows: [["a watch", "a new watch", "Có a → đồ vật: đồng hồ đeo tay."], ["watch", "watch a film", "Sau I / we / you → hành động: xem."]],
          en: "Look at the words around it to find the meaning.", vi: "Nhìn các từ xung quanh để tìm nghĩa.", images: [img("watch"), img("watch-film")],
          examples: [["Grandpa’s watch is in the capsule.", "Đồng hồ của ông ở trong hộp thời gian."], ["We watch a film every Friday.", "Tụi mình xem phim mỗi thứ Sáu."]] },
        { step: "Step 3 · Read the sentence · Đọc cả câu", title: "Find the meaning in the sentence", titleVi: "Tìm nghĩa trong câu", formula: "the word + the sentence → the meaning",
          arrows: [["play", "the school play", "Có the / a phía trước → danh từ: vở kịch."], ["play", "We play soccer.", "Đứng sau we → động từ: chơi."], ["ring", "a gold ring / ring the bell", "Chiếc nhẫn (vật) / rung chuông (hành động)."]],
          en: "Read the whole sentence, then choose the meaning.", vi: "Đọc cả câu rồi chọn nghĩa đúng.", images: [img("school-play"), img("play-soccer")],
          examples: [["Kate is the queen in the school play.", "Kate đóng vai nữ hoàng trong vở kịch của trường."], ["We play soccer after school.", "Tụi mình chơi bóng đá sau giờ học."]] },
      ], slides: [
        { step: 1, images: [img("stamp"), img("stamp-feet")], top: "Two meanings", pair: ["a stamp", "stamp your feet"], mark: "↔", vi: "con tem ↔ dậm chân", say: "a stamp. stamp your feet." },
        { step: 1, image: img("stamp"), top: "A thing", build: [["[plain:There’s]", "có"], ["[key:a stamp]", "một con tem"], ["[plain:on the letter].", "trên lá thư"]], vi: "Có một con tem trên lá thư." },
        { step: 1, image: img("stamp-feet"), top: "An action", line: "[key:Stamp] [plain:your feet to the music]!", vi: "Hãy dậm chân theo nhạc!" },
        { step: 2, images: [img("watch"), img("watch-film")], top: "Two meanings", pair: ["a watch", "watch a film"], mark: "↔", vi: "đồng hồ đeo tay ↔ xem phim", say: "a watch. watch a film." },
        { step: 2, image: img("watch-film"), build: [["[who:We]", "tụi mình"], ["[key:watch]", "xem"], ["[plain:a film]", "một bộ phim"], ["[plain:every Friday].", "mỗi thứ Sáu"]], vi: "Tụi mình xem phim mỗi thứ Sáu." },
        { step: 3, images: [img("school-play"), img("play-soccer")], top: "Read it all", pair: ["the school play", "We play soccer."], mark: "↔", vi: "vở kịch của trường ↔ chơi bóng đá", say: "the school play. We play soccer." },
        { step: 3, image: img("ring"), line: "[plain:Grandma’s] [key:ring] [be:is] [plain:made of gold].", vi: "Chiếc nhẫn của bà được làm bằng vàng." },
        { step: 3, image: img("ring-bell"), line: "[key:Ring] [plain:the bell, please]!", vi: "Hãy rung chuông nhé!" },
        { step: 2, image: img("watch"), ask: { q: "[plain:Grandpa’s] [key:watch] [plain:is in the capsule.] [ask:A thing or an action]?", a: "[plain:A thing:] [key:a watch]." }, vi: "Đồng hồ của ông ở trong hộp. Đồ vật hay hành động?", aVi: "Đồ vật: đồng hồ đeo tay." },
        { step: 3, image: img("play-soccer"), ask: { q: "[who:We] [key:play] [plain:soccer.] [ask:A thing or an action]?", a: "[plain:An action:] [key:play] [plain:= chơi]." }, vi: "Tụi mình chơi bóng đá. Đồ vật hay hành động?", aVi: "Hành động: chơi." },
      ] },
      builder: {
        how: "Pick a thing from the capsule, then tap the lines to hear what it is for.", howVi: "Chọn một đồ vật trong hộp, rồi chạm vào câu để nghe nó dùng để làm gì.",
        pickers: [
          { label: "Pick a thing", labelVi: "Chọn một đồ vật", options: [
            { label: "receipt", image: img("receipt") }, { label: "manual", image: img("manual") },
            { label: "memory stick", image: img("memory-stick") }, { label: "diary", image: img("diary") }] },
        ],
        rows: [
          { pick: [0], q: "[ask:What’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:receipt]. [who:It] [plain:shows what you paid].", qVi: "Đây là gì?", aVi: "Đó là tờ hóa đơn. Nó cho biết em đã trả bao nhiêu tiền." },
          { pick: [1], q: "[ask:What’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:manual]. [who:It] [plain:tells you how to use a machine].", qVi: "Đây là gì?", aVi: "Đó là sách hướng dẫn. Nó chỉ cho em cách dùng máy." },
          { pick: [2], q: "[ask:What’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:memory stick]. [who:It] [plain:keeps our photos and videos].", qVi: "Đây là gì?", aVi: "Đó là cái USB. Nó lưu ảnh và phim của tụi mình." },
          { pick: [3], q: "[ask:What’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:diary]. [who:I] [plain:write about my day in it].", qVi: "Đây là gì?", aVi: "Đó là cuốn nhật ký. Mình viết về một ngày của mình trong đó." },
        ],
        legend: [["ask", "What’s"], ["be", "is / ’s"], ["who", "it / I"], ["key", "the thing"]],
      },
      oops: { wrong: "I write my day in a manual.", right: "I write about my day in a diary.", tip: "A diary is for your day; a manual tells you how to use a machine.", tipVi: "Nhật ký để viết về một ngày; sách hướng dẫn chỉ cách dùng máy." },
    },

    /* ---------- Lesson 3 · Grammar 1 (page 110) ---------- */
    {
      id: "3", title: "What is it made of?", titleVi: "Nó được làm bằng gì?", sub: "The present passive: am, is, are + past participle", subVi: "Câu bị động ở hiện tại: am, is, are + quá khứ phân từ",
      stop: img("made-of-steel"), page: 110, cols: 4,
      words: [
        w("made of steel", "làm bằng thép", "made-of-steel", "The time capsule is made of steel.", "Hộp thời gian được làm bằng thép."),
        w("made of paper", "làm bằng giấy", "made-of-paper", "Stamps are made of paper.", "Tem được làm bằng giấy."),
        w("made of plastic", "làm bằng nhựa", "made-of-plastic", "The memory stick is made of plastic.", "Cái USB được làm bằng nhựa."),
        w("made of glass", "làm bằng thủy tinh", "made-of-glass", "The little jar is made of glass.", "Cái lọ nhỏ được làm bằng thủy tinh."),
        w("kept in a box", "được giữ trong hộp", "kept-in-a-box", "Old letters are kept in a box.", "Những lá thư cũ được giữ trong một cái hộp."),
        w("written by hand", "được viết tay", "written-by-hand", "Kate’s letter is written by hand.", "Lá thư của Kate được viết tay."),
        w("sent by mail", "được gửi qua bưu điện", "sent-by-mail", "Postcards are sent by mail.", "Bưu thiếp được gửi qua bưu điện."),
        w("sold in shops", "được bán ở cửa hàng", "sold-in-shops", "Diaries are sold in shops.", "Nhật ký được bán ở các cửa hàng."),
      ],
      grammar: { title: "The present passive", titleVi: "Câu bị động ở hiện tại", steps: [
        { step: "Step 1 · is · Một vật", title: "One thing: is + past participle", titleVi: "Một vật: is + quá khứ phân từ", formula: "The + thing + is + past participle + …",
          arrows: [["make", "made", "Động từ → quá khứ phân từ (cột 3)."], ["It make of steel.", "It is made of steel.", "Một vật → is + quá khứ phân từ."]],
          en: "Say what happens to one thing with is + past participle.", vi: "Nói điều xảy ra với một vật bằng is + quá khứ phân từ.", image: img("made-of-steel"),
          examples: [["The time capsule is made of steel.", "Hộp thời gian được làm bằng thép."], ["Kate’s letter is written by hand.", "Lá thư của Kate được viết tay."]] },
        { step: "Step 2 · are · Nhiều vật", title: "Many things: are + past participle", titleVi: "Nhiều vật: are + quá khứ phân từ", formula: "Things + are + past participle + …",
          arrows: [["photos", "Photos are kept in an album.", "Nhiều vật → are + quá khứ phân từ."], ["keep", "kept", "keep → kept (bất quy tắc)."], ["sell", "sold", "sell → sold (bất quy tắc)."]],
          en: "Use are for two or more things.", vi: "Dùng are cho hai vật trở lên.", image: img("kept-in-a-box"),
          examples: [["Old letters are kept in a box.", "Những lá thư cũ được giữ trong một cái hộp."], ["Diaries are sold in shops.", "Nhật ký được bán ở các cửa hàng."]] },
        { step: "Step 3 · am · Mình", title: "About me: am + past participle", titleVi: "Nói về mình: am + quá khứ phân từ", formula: "I + am + past participle + …",
          arrows: [["I", "I am called Kate.", "I → am + quá khứ phân từ."], ["call", "called", "Động từ có quy tắc → thêm -ed."]],
          en: "Use am with I.", vi: "Dùng am với I.", image: img("name-tag"),
          examples: [["I am called Kate.", "Mình tên là Kate."], ["I’m given a new diary every birthday.", "Sinh nhật nào mình cũng được tặng một cuốn nhật ký mới."]] },
        { step: "Step 4 · Ask and say no · Hỏi và phủ định", title: "Questions and not", titleVi: "Câu hỏi và câu phủ định", formula: "Is / Are + thing + past participle …? → Yes, it is. / No, it isn’t.",
          arrows: [["It is made of paper.", "Is it made of paper?", "Câu hỏi → đưa is / are lên đầu câu."], ["is not", "isn’t", "Phủ định → isn’t / aren’t."]],
          en: "Put is or are first to ask.", vi: "Đặt is hoặc are lên đầu để hỏi.", image: img("made-of-glass"),
          examples: [["Is the jar made of plastic? No, it isn’t. It’s made of glass.", "Cái lọ làm bằng nhựa à? Không. Nó làm bằng thủy tinh."], ["Are stamps made of paper? Yes, they are.", "Tem làm bằng giấy à? Đúng vậy."]] },
      ], slides: [
        { step: 1, image: img("made-of-steel"), top: "One thing", build: [["[who:The time capsule]", "hộp thời gian"], ["[be:is]", "thì"], ["[key:made]", "được làm"], ["[plain:of steel].", "bằng thép"]], vi: "Hộp thời gian được làm bằng thép." },
        { step: 1, pair: ["make", "made"], mark: "→", vi: "make (làm) → made (được làm)", say: "make. made." },
        { step: 1, image: img("written-by-hand"), line: "[who:Kate’s letter] [be:is] [key:written] [plain:by hand].", vi: "Lá thư của Kate được viết tay." },
        { step: 1, bad: "The capsule made of steel.", line: "[who:The capsule] [be:is] [key:made] [plain:of steel].", vi: "Nhớ có is trước made." },
        { step: 2, image: img("kept-in-a-box"), top: "Many things", build: [["[who:Old letters]", "những lá thư cũ"], ["[be:are]", "thì"], ["[key:kept]", "được giữ"], ["[plain:in a box].", "trong một cái hộp"]], vi: "Những lá thư cũ được giữ trong một cái hộp." },
        { step: 2, pair: ["keep", "kept"], mark: "→", vi: "keep (giữ) → kept (được giữ)", say: "keep. kept." },
        { step: 2, image: img("sold-in-shops"), line: "[who:Diaries] [be:are] [key:sold] [plain:in shops].", vi: "Nhật ký được bán ở các cửa hàng." },
        { step: 2, bad: "Postcards is sent by mail.", line: "[who:Postcards] [be:are] [key:sent] [plain:by mail].", vi: "Nhiều vật → are." },
        { step: 3, image: img("name-tag"), top: "About me", build: [["[who:I]", "mình"], ["[be:am]", "thì"], ["[key:called]", "được gọi là"], ["[plain:Kate].", "Kate"]], vi: "Mình tên là Kate." },
        { step: 4, image: img("made-of-glass"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:the jar]", "cái lọ"], ["[key:made]", "được làm"], ["[plain:of plastic]?", "bằng nhựa"]], vi: "Cái lọ làm bằng nhựa à?" },
        { step: 4, image: img("made-of-glass"), line: "[plain:No,] [who:it] [be:isn’t]. [who:It|be:’s] [key:made] [plain:of glass].", vi: "Không. Nó làm bằng thủy tinh." },
        { step: 2, image: img("made-of-paper"), ask: { q: "[ask:What] [be:are] [who:stamps] [key:made] [plain:of]?", a: "[who:They|be:’re] [key:made] [plain:of paper]." }, vi: "Tem được làm bằng gì?", aVi: "Tem được làm bằng giấy." },
        { step: 4, image: img("made-of-plastic"), ask: { q: "[be:Is] [who:the memory stick] [key:made] [plain:of plastic]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Cái USB làm bằng nhựa phải không?", aVi: "Đúng vậy." },
      ] },
      builder: {
        how: "Pick a thing from the capsule, then tap the lines to hear what it is made of.", howVi: "Chọn một đồ vật trong hộp, rồi chạm vào câu để nghe nó được làm bằng gì.",
        pickers: [
          { label: "Pick a thing", labelVi: "Chọn một đồ vật", options: [
            { label: "the capsule", image: img("made-of-steel") }, { label: "stamps", image: img("made-of-paper") },
            { label: "the memory stick", image: img("made-of-plastic") }, { label: "the jar", image: img("made-of-glass") }] },
        ],
        rows: [
          { pick: [0], q: "[ask:What] [be:is] [who:the capsule] [key:made] [plain:of]?", a: "[who:It|be:’s] [key:made] [plain:of steel].", qVi: "Hộp thời gian làm bằng gì?", aVi: "Nó được làm bằng thép.", tag: "is" },
          { pick: [1], q: "[ask:What] [be:are] [who:stamps] [key:made] [plain:of]?", a: "[who:They|be:’re] [key:made] [plain:of paper].", qVi: "Tem làm bằng gì?", aVi: "Tem được làm bằng giấy.", tag: "are" },
          { pick: [2], q: "[ask:What] [be:is] [who:the memory stick] [key:made] [plain:of]?", a: "[who:It|be:’s] [key:made] [plain:of plastic].", qVi: "Cái USB làm bằng gì?", aVi: "Nó được làm bằng nhựa.", tag: "is" },
          { pick: [3], q: "[ask:What] [be:is] [who:the jar] [key:made] [plain:of]?", a: "[who:It|be:’s] [key:made] [plain:of glass].", qVi: "Cái lọ làm bằng gì?", aVi: "Nó được làm bằng thủy tinh.", tag: "is" },
        ],
        legend: [["ask", "What"], ["be", "is / are"], ["who", "the thing"], ["key", "past participle"]],
      },
      oops: { wrong: "Stamps is made of paper.", right: "Stamps are made of paper.", tip: "One thing → is. Two or more things → are.", tipVi: "Một vật → is. Hai vật trở lên → are." },
    },

    /* ---------- Lesson 4 · Grammar 2 (page 111) ---------- */
    {
      id: "4", title: "Who did it? What happens?", titleVi: "Ai làm? Điều gì xảy ra?", sub: "Active or passive: is the person or the thing important?", subVi: "Chủ động hay bị động: người làm hay đồ vật quan trọng hơn?",
      stop: img("take-photo"), page: 111, cols: 4,
      words: [
        w("write", "viết", "write-letter", "Kate writes the letter. The letter is written by Kate.", "Kate viết lá thư. Lá thư được Kate viết."),
        w("take a photo", "chụp ảnh", "take-photo", "Ed takes the photos. The photos are taken by Ed.", "Ed chụp ảnh. Những bức ảnh được Ed chụp."),
        w("paint", "vẽ, sơn", "paint-picture", "Libby paints a picture. The picture is painted by Libby.", "Libby vẽ một bức tranh. Bức tranh được Libby vẽ."),
        w("build", "xây", "build-house", "Builders build houses. Houses are built by builders.", "Thợ xây xây nhà. Nhà được thợ xây xây."),
        w("grow", "trồng", "grow-rice", "Rice is grown in Vietnam.", "Lúa được trồng ở Việt Nam."),
        w("deliver", "giao, phát (thư)", "deliver-mail", "Letters are delivered every morning.", "Thư được phát mỗi buổi sáng."),
        w("make", "làm, sản xuất", "make-paper", "Paper is made from trees.", "Giấy được làm từ cây."),
        w("bury", "chôn", "bury-capsule", "The time capsule is buried in the park.", "Hộp thời gian được chôn trong công viên."),
      ],
      grammar: { title: "Active and passive", titleVi: "Câu chủ động và bị động", steps: [
        { step: "Step 1 · Active · Chủ động", title: "The person is important", titleVi: "Người làm là quan trọng", formula: "Who + verb + thing",
          arrows: [["Kate", "Kate writes the letter.", "Người làm (Kate) đứng đầu → câu chủ động."], ["write", "writes", "Một người → động từ thêm s."]],
          en: "Start with the person when the person is important.", vi: "Bắt đầu bằng người làm khi người làm là quan trọng.", image: img("write-letter"),
          examples: [["Kate writes the letter.", "Kate viết lá thư."], ["Ed takes the photos.", "Ed chụp ảnh."]] },
        { step: "Step 2 · Passive + by · Bị động có by", title: "The thing is important", titleVi: "Đồ vật là quan trọng", formula: "Thing + is / are + past participle + by + who",
          arrows: [["Kate writes the letter.", "The letter is written by Kate.", "Đưa đồ vật lên đầu → câu bị động."], ["writes", "is written", "write → is written."], ["Kate", "by Kate", "Người làm đứng sau by."]],
          en: "Start with the thing when the thing is important. Say who did it with by.", vi: "Bắt đầu bằng đồ vật khi đồ vật quan trọng. Nói ai làm bằng by.", image: img("take-photo"),
          examples: [["The letter is written by Kate.", "Lá thư được Kate viết."], ["The photos are taken by Ed.", "Những bức ảnh được Ed chụp."]] },
        { step: "Step 3 · Passive, no by · Bị động không có by", title: "We don’t know or don’t need who", titleVi: "Không biết hoặc không cần nói ai làm", formula: "Thing + is / are + past participle + place / time",
          arrows: [["People grow rice in Vietnam.", "Rice is grown in Vietnam.", "Không cần nói ai làm → bỏ by people."], ["grow", "is grown", "grow → grown."]],
          en: "Leave out by … when who did it is not important.", vi: "Bỏ by … khi không quan trọng ai làm.", image: img("grow-rice"),
          examples: [["Rice is grown in Vietnam.", "Lúa được trồng ở Việt Nam."], ["Letters are delivered every morning.", "Thư được phát mỗi buổi sáng."]] },
      ], slides: [
        { step: 1, image: img("write-letter"), top: "Who?", build: [["[who:Kate]", "Kate"], ["[key:writes]", "viết"], ["[plain:the letter].", "lá thư"]], vi: "Kate viết lá thư." },
        { step: 1, image: img("take-photo"), line: "[who:Ed] [key:takes] [plain:the photos].", vi: "Ed chụp ảnh." },
        { step: 2, pair: ["Kate writes the letter.", "The letter is written by Kate."], mark: "→", vi: "Chủ động → bị động", say: "Kate writes the letter. The letter is written by Kate." },
        { step: 2, image: img("write-letter"), top: "The thing first", build: [["[plain:The letter]", "lá thư"], ["[be:is]", "thì"], ["[key:written]", "được viết"], ["[who:by Kate].", "bởi Kate"]], vi: "Lá thư được Kate viết." },
        { step: 2, image: img("take-photo"), line: "[plain:The photos] [be:are] [key:taken] [who:by Ed].", vi: "Những bức ảnh được Ed chụp." },
        { step: 2, bad: "The photos are taken from Ed.", line: "[plain:The photos] [be:are] [key:taken] [who:by Ed].", vi: "Người làm đứng sau by, không dùng from." },
        { step: 3, pair: ["People grow rice in Vietnam.", "Rice is grown in Vietnam."], mark: "→", vi: "Không cần nói ai làm → bỏ by people.", say: "People grow rice in Vietnam. Rice is grown in Vietnam." },
        { step: 3, image: img("grow-rice"), top: "Not who", build: [["[plain:Rice]", "lúa"], ["[be:is]", "thì"], ["[key:grown]", "được trồng"], ["[plain:in Vietnam].", "ở Việt Nam"]], vi: "Lúa được trồng ở Việt Nam." },
        { step: 3, image: img("make-paper"), line: "[plain:Paper] [be:is] [key:made] [plain:from trees].", vi: "Giấy được làm từ cây." },
        { step: 2, image: img("paint-picture"), ask: { q: "[plain:Libby paints the picture.] [ask:Say it with the picture first].", a: "[plain:The picture] [be:is] [key:painted] [who:by Libby]." }, vi: "Libby vẽ bức tranh. Nói lại, bắt đầu bằng bức tranh.", aVi: "Bức tranh được Libby vẽ." },
        { step: 3, image: img("bury-capsule"), ask: { q: "[ask:Where] [be:is] [plain:the capsule] [key:buried]?", a: "[who:It|be:’s] [key:buried] [plain:in the park]." }, vi: "Hộp thời gian được chôn ở đâu?", aVi: "Nó được chôn trong công viên." },
      ] },
      oops: { wrong: "The letter is written from Kate.", right: "The letter is written by Kate.", tip: "In the passive, say who did it with by.", tipVi: "Trong câu bị động, người làm đứng sau by." },
    },

    /* ---------- Lesson 5 · Reading (page 112) ---------- */
    {
      id: "5", title: "A very bad day", titleVi: "Một ngày tồi tệ", sub: "Read a film review: what happens, and what the writer thinks", subVi: "Đọc bài nhận xét phim: chuyện gì xảy ra, và người viết nghĩ gì",
      stop: img("review-bad-day"), page: 112, cols: 4,
      words: [
        w("review", "bài nhận xét, bài đánh giá", "review", "Libby writes a review of a film for the club.", "Libby viết một bài nhận xét phim cho câu lạc bộ."),
        w("comedy", "phim hài", "comedy", "A comedy is a funny film.", "Phim hài là một bộ phim vui nhộn."),
        w("plot", "cốt truyện", "plot", "The plot tells you what happens.", "Cốt truyện cho em biết chuyện gì xảy ra."),
        w("opinion", "ý kiến", "opinion", "In my opinion, it’s a great film.", "Theo ý kiến của mình, đó là một bộ phim tuyệt vời."),
        w("terrible", "tồi tệ, khủng khiếp", "terrible-day", "Alexander has a terrible day.", "Alexander có một ngày thật tồi tệ."),
        w("wish", "điều ước, ước", "wish", "Alexander makes a wish at night.", "Alexander ước một điều vào buổi tối."),
        w("go wrong", "trục trặc, hỏng bét", "go-wrong", "Everything goes wrong for the family.", "Mọi thứ đều hỏng bét với cả gia đình."),
        w("stars", "số sao (điểm đánh giá)", "stars", "I give it four stars!", "Mình chấm bốn sao!"),
      ],
      reading: {
        title: "Alexander and the Terrible, Horrible, No Good, Very Bad Day: a review", titleVi: "Alexander và một ngày tồi tệ, khủng khiếp, chẳng tốt lành, rất tệ: bài nhận xét",
        by: "Libby, for the club newsletter",
        source: "Our own short review of the film the Student Book reviews on page 112, in our own words (the book’s text was not available).",
        paras: [
          { image: img("review-bad-day"), en: "Alexander and the Terrible, Horrible, No Good, Very Bad Day is a family comedy. The story comes from a famous children’s book.", vi: "Alexander và một ngày tồi tệ, khủng khiếp, chẳng tốt lành, rất tệ là một bộ phim hài gia đình. Câu chuyện lấy từ một cuốn sách thiếu nhi nổi tiếng." },
          { image: img("terrible-day"), en: "Alexander is a boy of eleven. One day, everything goes wrong for him. He wakes up with gum in his hair, and at school nothing goes right.", vi: "Alexander là một cậu bé mười một tuổi. Một ngày nọ, mọi thứ đều hỏng bét với cậu. Cậu thức dậy với kẹo cao su dính trên tóc, và ở trường chẳng có gì suôn sẻ." },
          { image: img("wish"), en: "That night, Alexander makes a wish: he wants his family to have a bad day too. The next morning, his wish comes true! Everything goes wrong for his mom, his dad, his brother and his sister.", vi: "Tối hôm đó, Alexander ước một điều: cậu muốn cả nhà cũng có một ngày tồi tệ. Sáng hôm sau, điều ước thành sự thật! Mọi thứ đều hỏng bét với mẹ, bố, anh trai và chị gái cậu." },
          { image: img("go-wrong"), en: "I think the film is really funny. My favorite part is when everything goes wrong at the same time. The actors are great, and the family is very kind to each other.", vi: "Mình nghĩ bộ phim rất vui. Đoạn mình thích nhất là khi mọi thứ cùng hỏng bét một lúc. Các diễn viên rất giỏi, và cả gia đình rất tốt với nhau." },
          { image: img("stars"), en: "In my opinion, it’s a great film for families. It shows that bad days happen to everyone. I give it four stars!", vi: "Theo ý kiến của mình, đây là bộ phim rất hay cho cả gia đình. Phim cho thấy ai cũng có những ngày tồi tệ. Mình chấm bốn sao!" },
        ],
        /* plot or opinion? the same review, one sentence at a time */
        sort: [
          ["Alexander is a boy of eleven.", "plot", "Alexander là một cậu bé mười một tuổi."],
          ["I think the film is really funny.", "opinion", "Mình nghĩ bộ phim rất vui."],
          ["He wakes up with gum in his hair.", "plot", "Cậu thức dậy với kẹo cao su dính trên tóc."],
          ["The actors are great.", "opinion", "Các diễn viên rất giỏi."],
          ["Alexander makes a wish.", "plot", "Alexander ước một điều."],
          ["In my opinion, it’s a great film for families.", "opinion", "Theo ý kiến của mình, đây là bộ phim hay cho cả gia đình."],
        ],
      },
      grammar: { title: "How a review works", titleVi: "Cách viết một bài nhận xét phim", steps: [
        { step: "Step 1 · The plot · Cốt truyện", title: "Tell what happens", titleVi: "Kể chuyện gì xảy ra", formula: "In the film, + person + verb-s + …",
          arrows: [["wake up", "He wakes up with gum in his hair.", "Kể cốt truyện → thì hiện tại đơn."], ["make", "makes", "Một người → động từ thêm s."]],
          en: "Tell the plot in the present simple.", vi: "Kể cốt truyện bằng thì hiện tại đơn.", image: img("terrible-day"),
          examples: [["Alexander makes a wish.", "Alexander ước một điều."], ["Everything goes wrong for his family.", "Mọi thứ đều hỏng bét với gia đình cậu."]] },
        { step: "Step 2 · Opinion · Ý kiến", title: "Say what you think", titleVi: "Nói em nghĩ gì", formula: "I think + the film + is + adjective",
          arrows: [["funny", "I think the film is really funny.", "Ý kiến → I think + nhận xét."], ["the best part", "My favorite part is when …", "Đoạn thích nhất → My favorite part is …"]],
          en: "Opinions start with I think, In my opinion or My favorite part is.", vi: "Ý kiến bắt đầu bằng I think, In my opinion hoặc My favorite part is.", image: img("opinion"),
          examples: [["I think the film is really funny.", "Mình nghĩ bộ phim rất vui."], ["My favorite part is when everything goes wrong.", "Đoạn mình thích nhất là khi mọi thứ hỏng bét."]] },
        { step: "Step 3 · Stars · Chấm điểm", title: "Give it stars", titleVi: "Chấm sao cho phim", formula: "It’s a great film for + people. → I give it + number + stars!",
          arrows: [["families", "It’s a great film for families.", "Phim hợp với ai → for + người xem."], ["4 ★", "I give it four stars!", "Chấm điểm → I give it + số + stars."]],
          en: "End the review with who it is for and how many stars.", vi: "Kết thúc bài bằng phim hợp với ai và mấy sao.", image: img("stars"),
          examples: [["It’s a great film for families.", "Đây là bộ phim hay cho cả gia đình."], ["I give it four stars!", "Mình chấm bốn sao!"]] },
      ], slides: [
        { step: 1, image: img("terrible-day"), top: "The plot", build: [["[who:Alexander]", "Alexander"], ["[key:wakes up]", "thức dậy"], ["[plain:with gum in his hair].", "với kẹo cao su trên tóc"]], vi: "Alexander thức dậy với kẹo cao su dính trên tóc." },
        { step: 1, image: img("wish"), line: "[who:He] [key:makes] [plain:a wish].", vi: "Cậu ước một điều." },
        { step: 1, bad: "Alexander make a wish.", line: "[who:Alexander] [key:makes] [plain:a wish].", vi: "Một người → động từ thêm s." },
        { step: 2, image: img("opinion"), top: "My opinion", build: [["[who:I] [be:think]", "mình nghĩ"], ["[plain:the film]", "bộ phim"], ["[be:is]", "thì"], ["[key:really funny].", "rất vui"]], vi: "Mình nghĩ bộ phim rất vui." },
        { step: 2, image: img("go-wrong"), line: "[who:My favorite part] [be:is] [key:when everything goes wrong].", vi: "Đoạn mình thích nhất là khi mọi thứ hỏng bét." },
        { step: 3, image: img("stars"), top: "Stars", build: [["[who:I]", "mình"], ["[be:give]", "cho"], ["[plain:it]", "nó"], ["[key:four stars]!", "bốn sao"]], vi: "Mình chấm bốn sao!" },
        { step: 3, image: img("comedy"), line: "[who:It|be:’s] [plain:a great film] [key:for families].", vi: "Đây là bộ phim hay cho cả gia đình." },
        { step: 1, image: img("plot"), ask: { q: "[plain:“He makes a wish.”] [ask:Plot or opinion]?", a: "[key:Plot]: [plain:it tells what happens]." }, vi: "“Cậu ước một điều.” Cốt truyện hay ý kiến?", aVi: "Cốt truyện: nó kể chuyện gì xảy ra." },
        { step: 2, image: img("opinion"), ask: { q: "[plain:“The actors are great.”] [ask:Plot or opinion]?", a: "[key:Opinion]: [plain:it tells what Libby thinks]." }, vi: "“Các diễn viên rất giỏi.” Cốt truyện hay ý kiến?", aVi: "Ý kiến: nó cho biết Libby nghĩ gì." },
      ] },
      oops: { wrong: "In the film, Alexander make a wish.", right: "In the film, Alexander makes a wish.", tip: "Tell the plot in the present simple: he makes, he wakes up.", tipVi: "Kể cốt truyện bằng hiện tại đơn: he makes, he wakes up." },
    },

    /* ---------- Lesson 6 · Listening and speaking (page 113) ---------- */
    {
      id: "6", title: "Film night", titleVi: "Tối xem phim", sub: "Film words, and what Kate and Ed think of a film", subVi: "Từ vựng về phim, và Kate với Ed nghĩ gì về một bộ phim",
      stop: img("film-night"), page: 113, cols: 4,
      words: [
        w("actor", "diễn viên", "actor", "The actors in Space Pirates are really funny.", "Các diễn viên trong phim Cướp biển vũ trụ rất vui."),
        w("character", "nhân vật", "character", "My favorite character is the little robot.", "Nhân vật mình thích nhất là chú rô-bốt nhỏ."),
        w("scene", "cảnh phim", "scene", "The best scene is the race through the stars.", "Cảnh hay nhất là cuộc đua giữa các vì sao."),
        w("special effects", "kỹ xảo", "special-effects", "The special effects are amazing.", "Kỹ xảo thật tuyệt vời."),
        w("soundtrack", "nhạc phim", "soundtrack", "The soundtrack is exciting.", "Nhạc phim rất sôi động."),
        w("action movie", "phim hành động", "action-movie", "An action movie is fast and exciting.", "Phim hành động nhanh và hồi hộp."),
        w("animated movie", "phim hoạt hình", "animated-movie", "The characters in an animated movie are drawn.", "Nhân vật trong phim hoạt hình được vẽ ra."),
        w("sci-fi movie", "phim khoa học viễn tưởng", "sci-fi-movie", "Space Pirates is a sci-fi movie.", "Cướp biển vũ trụ là phim khoa học viễn tưởng."),
      ],
      listening: {
        title: "What did you think of Space Pirates?", titleVi: "Bạn nghĩ gì về phim Cướp biển vũ trụ?", image: img("film-night"),
        source: "Our own short conversation about a made-up film, Space Pirates (the book’s recording on page 113 was not available).",
        lines: [
          ["Ed", "What did you think of Space Pirates?", "Cậu nghĩ gì về phim Cướp biển vũ trụ?"],
          ["Kate", "I thought it was great! The special effects were amazing.", "Mình thấy phim hay lắm! Kỹ xảo thật tuyệt vời."],
          ["Ed", "I agree. But the plot was a bit confusing.", "Mình đồng ý. Nhưng cốt truyện hơi khó hiểu."],
          ["Kate", "The soundtrack was exciting, and the actors were really funny.", "Nhạc phim sôi động, và các diễn viên rất vui."],
          ["Ed", "What was the best scene?", "Cảnh nào hay nhất?"],
          ["Kate", "The best scene was the race through the stars!", "Cảnh hay nhất là cuộc đua giữa các vì sao!"],
          ["Ed", "I thought the ending was sad.", "Mình thấy đoạn kết buồn."],
          ["Kate", "Me too. I give it four stars.", "Mình cũng vậy. Mình chấm bốn sao."],
        ],
        /* match each part of the film to what they thought of it; line = the line that says so */
        match: [
          { part: "the special effects", partVi: "kỹ xảo", answer: "amazing", line: 1, image: img("special-effects") },
          { part: "the plot", partVi: "cốt truyện", answer: "confusing", line: 2, image: img("plot") },
          { part: "the soundtrack", partVi: "nhạc phim", answer: "exciting", line: 3, image: img("soundtrack") },
          { part: "the actors", partVi: "các diễn viên", answer: "funny", line: 3, image: img("actor") },
          { part: "the ending", partVi: "đoạn kết", answer: "sad", line: 6, image: img("ending") },
        ],
        opinions: [["amazing", "tuyệt vời"], ["confusing", "khó hiểu"], ["exciting", "sôi động"], ["funny", "vui nhộn"], ["sad", "buồn"]],
      },
      grammar: { title: "Talking about a film", titleVi: "Nói về một bộ phim", steps: [
        { step: "Step 1 · Ask · Hỏi ý kiến", title: "Ask what a friend thought", titleVi: "Hỏi bạn nghĩ gì", formula: "What did you think of + film? → I thought + it was + adjective",
          arrows: [["Space Pirates", "What did you think of Space Pirates?", "Hỏi ý kiến về phim → What did you think of …?"], ["I think it is", "I thought it was", "Phim đã xem xong → dùng quá khứ."]],
          en: "Ask What did you think of …? and answer I thought it was …", vi: "Hỏi What did you think of …? và trả lời I thought it was …", image: img("film-night"),
          examples: [["What did you think of Space Pirates?", "Cậu nghĩ gì về phim Cướp biển vũ trụ?"], ["I thought it was great!", "Mình thấy phim hay lắm!"]] },
        { step: "Step 2 · The parts · Từng phần", title: "Say what you thought of each part", titleVi: "Nhận xét từng phần của phim", formula: "The + part + was / were + adjective",
          arrows: [["the plot", "The plot was confusing.", "Một thứ → was."], ["the special effects", "The special effects were amazing.", "Nhiều thứ → were."]],
          en: "Use was for one thing and were for many.", vi: "Dùng was cho một thứ, were cho nhiều thứ.", image: img("special-effects"),
          examples: [["The special effects were amazing.", "Kỹ xảo thật tuyệt vời."], ["The ending was sad.", "Đoạn kết buồn."]] },
        { step: "Step 3 · Agree or not · Đồng ý hay không", title: "Agree or disagree", titleVi: "Đồng ý hay không đồng ý", formula: "I agree. / Me too. → I don’t agree. + I thought + it was + adjective",
          arrows: [["Yes, same!", "I agree. / Me too.", "Cùng ý kiến → I agree / Me too."], ["No!", "I don’t agree. I thought it was boring.", "Khác ý kiến → I don’t agree + lý do."]],
          en: "Say if you agree, then give your opinion.", vi: "Nói em có đồng ý không, rồi nói ý kiến của em.", image: img("ending"),
          examples: [["I agree. The plot was a bit confusing.", "Mình đồng ý. Cốt truyện hơi khó hiểu."], ["I don’t agree. I thought it was boring.", "Mình không đồng ý. Mình thấy phim chán."]] },
      ], slides: [
        { step: 1, image: img("film-night"), top: "Ask", build: [["[ask:What] [be:did] [who:you]", "cậu đã"], ["[key:think of]", "nghĩ gì về"], ["[plain:Space Pirates]?", "phim Cướp biển vũ trụ"]], vi: "Cậu nghĩ gì về phim Cướp biển vũ trụ?" },
        { step: 1, image: img("sci-fi-movie"), line: "[who:I] [key:thought] [who:it] [be:was] [plain:great]!", vi: "Mình thấy phim hay lắm!" },
        { step: 1, pair: ["I think it is", "I thought it was"], mark: "→", vi: "Xem xong rồi → dùng quá khứ.", say: "I think it is. I thought it was." },
        { step: 2, image: img("special-effects"), top: "Many things", build: [["[who:The special effects]", "kỹ xảo"], ["[be:were]", "thì"], ["[key:amazing].", "tuyệt vời"]], vi: "Kỹ xảo thật tuyệt vời." },
        { step: 2, image: img("plot"), top: "One thing", line: "[who:The plot] [be:was] [key:a bit confusing].", vi: "Cốt truyện hơi khó hiểu." },
        { step: 2, bad: "The special effects was amazing.", line: "[who:The special effects] [be:were] [key:amazing].", vi: "Nhiều thứ → were." },
        { step: 3, image: img("ending"), top: "Agree", line: "[who:I] [key:agree]. [plain:The ending] [be:was] [plain:sad].", vi: "Mình đồng ý. Đoạn kết buồn." },
        { step: 3, image: img("boring"), top: "Don’t agree", build: [["[who:I] [key:don’t agree].", "mình không đồng ý"], ["[who:I] [be:thought]", "mình thấy"], ["[plain:it was boring].", "phim chán"]], vi: "Mình không đồng ý. Mình thấy phim chán." },
        { step: 2, image: img("soundtrack"), ask: { q: "[ask:What] [be:did] [who:Kate] [key:think of] [plain:the soundtrack]?", a: "[who:She] [key:thought] [who:it] [be:was] [plain:exciting]." }, vi: "Kate nghĩ gì về nhạc phim?", aVi: "Bạn ấy thấy nhạc phim sôi động." },
        { step: 1, image: img("animated-movie"), ask: { q: "[ask:What] [be:did] [who:you] [key:think of] [plain:your last film]?", a: "[who:I] [key:thought] [who:it] [be:was] [plain:funny / exciting / …]." }, vi: "Em nghĩ gì về bộ phim em xem gần nhất?", aVi: "Mình thấy nó vui / hồi hộp / …" },
      ] },
      builder: {
        how: "Pick a part of the film and an opinion, then tap the lines to hear them.", howVi: "Chọn một phần của phim và một ý kiến, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a part", labelVi: "Chọn một phần", options: [
            { label: "the special effects", image: img("special-effects") }, { label: "the soundtrack", image: img("soundtrack") },
            { label: "the actors", image: img("actor") }, { label: "the plot", image: img("plot") }] },
          { label: "What did you think?", labelVi: "Em nghĩ sao?", options: [{ label: "great" }, { label: "boring" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the special effects]?", a: "[who:They] [be:were] [key:amazing]!", qVi: "Em nghĩ gì về kỹ xảo?", aVi: "Kỹ xảo thật tuyệt vời!" },
          { pick: [0, 1], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the special effects]?", a: "[who:They] [be:were] [key:boring].", qVi: "Em nghĩ gì về kỹ xảo?", aVi: "Kỹ xảo chán lắm.", image: img("boring") },
          { pick: [1, 0], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the soundtrack]?", a: "[who:It] [be:was] [key:exciting]!", qVi: "Em nghĩ gì về nhạc phim?", aVi: "Nhạc phim sôi động lắm!" },
          { pick: [1, 1], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the soundtrack]?", a: "[who:It] [be:was] [key:boring].", qVi: "Em nghĩ gì về nhạc phim?", aVi: "Nhạc phim chán lắm.", image: img("boring") },
          { pick: [2, 0], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the actors]?", a: "[who:They] [be:were] [key:really funny]!", qVi: "Em nghĩ gì về các diễn viên?", aVi: "Các diễn viên rất vui!" },
          { pick: [2, 1], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the actors]?", a: "[who:They] [be:were] [key:boring].", qVi: "Em nghĩ gì về các diễn viên?", aVi: "Các diễn viên diễn chán lắm.", image: img("boring") },
          { pick: [3, 0], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the plot]?", a: "[who:It] [be:was] [key:great]!", qVi: "Em nghĩ gì về cốt truyện?", aVi: "Cốt truyện hay lắm!" },
          { pick: [3, 1], q: "[ask:What] [be:did] [who:you] [key:think of] [plain:the plot]?", a: "[who:It] [be:was] [key:boring].", qVi: "Em nghĩ gì về cốt truyện?", aVi: "Cốt truyện chán lắm.", image: img("boring") },
        ],
        legend: [["ask", "What did"], ["be", "was / were"], ["who", "you / it / they"], ["key", "the opinion"]],
      },
      oops: { wrong: "The special effects was amazing.", right: "The special effects were amazing.", tip: "Many things → were. One thing → was.", tipVi: "Nhiều thứ → were. Một thứ → was." },
    },

    /* ---------- Lesson 7 · Writing (page 114) ---------- */
    {
      id: "7", title: "The lost city", titleVi: "Thành phố đã mất", sub: "Write a film review: introduce it, tell the story, recommend it", subVi: "Viết bài nhận xét phim: giới thiệu, kể chuyện, giới thiệu cho người xem",
      stop: img("lost-city"), page: 114, cols: 4,
      words: [
        w("explorer", "nhà thám hiểm", "explorer", "Milo is a young explorer.", "Milo là một nhà thám hiểm trẻ."),
        w("journal", "cuốn sổ ghi chép", "journal", "He gets an old journal with a map.", "Cậu có được một cuốn sổ cũ có tấm bản đồ."),
        w("expedition", "chuyến thám hiểm", "expedition", "He goes on an expedition under the sea.", "Cậu tham gia một chuyến thám hiểm dưới biển."),
        w("submarine", "tàu ngầm", "submarine", "They travel in a giant submarine.", "Họ đi trên một chiếc tàu ngầm khổng lồ."),
        w("lost city", "thành phố đã mất", "lost-city", "Atlantis is a lost city under the sea.", "Atlantis là một thành phố đã mất dưới biển."),
        w("princess", "công chúa", "princess", "Milo meets Princess Kida.", "Milo gặp công chúa Kida."),
        w("crystal", "viên pha lê", "crystal", "A bad man wants to take the city’s crystal.", "Một kẻ xấu muốn lấy viên pha lê của thành phố."),
        w("recommend", "giới thiệu, khuyên xem", "recommend", "I recommend it to kids who like adventure.", "Mình giới thiệu phim cho các bạn thích phiêu lưu."),
      ],
      writing: {
        title: "Kate’s review of Atlantis: The Lost Empire", titleVi: "Bài nhận xét của Kate về phim Atlantis: Đế chế đã mất", image: img("lost-city"), who: "Kate’s film review",
        source: "Our own short review of the film the Student Book uses on page 114, in our own words (the book’s model text was not available).",
        parts: [["intro", "Introduce the film", "Giới thiệu phim"], ["summary", "Summarize the story", "Tóm tắt câu chuyện"], ["recommend", "Recommend it", "Giới thiệu cho người xem"]],
        notes: [
          { part: "intro", note: "Atlantis: The Lost Empire · animated adventure · 2001", image: img("lost-city"),
            line: "Atlantis: The Lost Empire is an animated adventure film from 2001.", lineVi: "Atlantis: Đế chế đã mất là một bộ phim hoạt hình phiêu lưu ra mắt năm 2001." },
          { part: "summary", note: "Milo · young explorer · old journal with a map", image: img("journal"),
            line: "Milo is a young explorer. He gets an old journal with a map to the lost city of Atlantis.", lineVi: "Milo là một nhà thám hiểm trẻ. Cậu có được một cuốn sổ cũ với tấm bản đồ đến thành phố đã mất Atlantis." },
          { part: "summary", note: "expedition · giant submarine · meets Princess Kida", image: img("submarine"),
            line: "He goes on an expedition in a giant submarine. Under the sea, he finds the city and meets Princess Kida.", lineVi: "Cậu tham gia chuyến thám hiểm trên một chiếc tàu ngầm khổng lồ. Dưới biển, cậu tìm thấy thành phố và gặp công chúa Kida." },
          { part: "summary", note: "the leader wants the crystal · Milo and Kida save Atlantis", image: img("crystal"),
            line: "But the leader of the expedition wants to take the city’s crystal. Milo and Kida have to save Atlantis.", lineVi: "Nhưng người chỉ huy chuyến thám hiểm muốn lấy viên pha lê của thành phố. Milo và Kida phải cứu Atlantis." },
          { part: "recommend", note: "exciting · beautiful pictures · kids who like adventure · ★★★★", image: img("recommend"),
            line: "I think the film is exciting, and the pictures are beautiful. I recommend it to kids who like adventure. I give it four stars!", lineVi: "Mình nghĩ bộ phim rất hồi hộp, và hình ảnh rất đẹp. Mình giới thiệu phim cho các bạn thích phiêu lưu. Mình chấm bốn sao!" },
        ],
      },
      grammar: { title: "Writing a film review", titleVi: "Viết bài nhận xét phim", steps: [
        { step: "Step 1 · Introduce · Giới thiệu", title: "Introduce the film", titleVi: "Giới thiệu bộ phim", formula: "Title + is + a / an + type + film + from + year",
          arrows: [["animated adventure", "an animated adventure film", "Trước nguyên âm a, e, i, o, u → an."], ["2001", "from 2001", "Năm ra mắt → from + năm."]],
          en: "Start with the title, the type of film and the year.", vi: "Mở đầu bằng tên phim, thể loại và năm ra mắt.", image: img("lost-city"),
          examples: [["Atlantis: The Lost Empire is an animated adventure film from 2001.", "Atlantis: Đế chế đã mất là phim hoạt hình phiêu lưu ra mắt năm 2001."]] },
        { step: "Step 2 · Summarize · Tóm tắt", title: "Tell the story in a few sentences", titleVi: "Kể câu chuyện trong vài câu", formula: "Person + verb-s + … → But + problem",
          arrows: [["Milo / get a journal", "Milo gets an old journal.", "Tóm tắt → hiện tại đơn, động từ thêm s."], ["a problem", "But the leader wants to take the crystal.", "Vấn đề của câu chuyện → bắt đầu bằng But."]],
          en: "Use the present simple and keep it short. Don’t tell the ending!", vi: "Dùng hiện tại đơn và viết ngắn gọn. Đừng kể đoạn kết!", image: img("submarine"),
          examples: [["Milo goes on an expedition in a giant submarine.", "Milo tham gia chuyến thám hiểm trên một chiếc tàu ngầm khổng lồ."], ["But the leader wants to take the city’s crystal.", "Nhưng người chỉ huy muốn lấy viên pha lê của thành phố."]] },
        { step: "Step 3 · Recommend · Khuyên xem", title: "Recommend the film", titleVi: "Giới thiệu phim cho người xem", formula: "I recommend it to + people + who like + thing",
          arrows: [["kids · adventure", "I recommend it to kids who like adventure.", "Phim hợp với ai → to + người + who like …"], ["★★★★", "I give it four stars!", "Kết bài bằng số sao."]],
          en: "Say who should watch it and give it stars.", vi: "Nói ai nên xem phim và chấm sao.", image: img("recommend"),
          examples: [["I recommend it to kids who like adventure.", "Mình giới thiệu phim cho các bạn thích phiêu lưu."], ["I give it four stars!", "Mình chấm bốn sao!"]] },
      ], slides: [
        { step: 1, image: img("lost-city"), top: "Introduce", build: [["[who:Atlantis: The Lost Empire]", "Atlantis: Đế chế đã mất"], ["[be:is]", "là"], ["[key:an animated adventure film]", "một phim hoạt hình phiêu lưu"], ["[plain:from 2001].", "ra mắt năm 2001"]], vi: "Atlantis: Đế chế đã mất là phim hoạt hình phiêu lưu ra mắt năm 2001." },
        { step: 1, bad: "It’s a animated film.", line: "[who:It|be:’s] [key:an animated film].", vi: "Trước animated (âm a) → an." },
        { step: 2, image: img("journal"), top: "The story", build: [["[who:Milo]", "Milo"], ["[key:gets]", "có được"], ["[plain:an old journal]", "một cuốn sổ cũ"], ["[plain:with a map].", "có tấm bản đồ"]], vi: "Milo có được một cuốn sổ cũ có tấm bản đồ." },
        { step: 2, image: img("princess"), line: "[who:He] [key:meets] [plain:Princess Kida].", vi: "Cậu gặp công chúa Kida." },
        { step: 2, image: img("crystal"), top: "The problem", line: "[key:But] [who:the leader] [be:wants to] [plain:take the crystal].", vi: "Nhưng người chỉ huy muốn lấy viên pha lê." },
        { step: 3, image: img("recommend"), top: "Recommend", build: [["[who:I]", "mình"], ["[key:recommend it]", "giới thiệu phim"], ["[plain:to kids]", "cho các bạn"], ["[plain:who like adventure].", "thích phiêu lưu"]], vi: "Mình giới thiệu phim cho các bạn thích phiêu lưu." },
        { step: 3, pair: ["★★★★", "I give it four stars!"], mark: "→", vi: "Ghi chú → câu đầy đủ.", say: "I give it four stars!" },
        { step: 2, image: img("submarine"), ask: { q: "[plain:Notes: expedition, submarine.] [ask:Say the sentence].", a: "[who:He] [key:goes] [plain:on an expedition in a giant submarine]." }, vi: "Ghi chú: chuyến thám hiểm, tàu ngầm. Nói thành câu.", aVi: "Cậu tham gia chuyến thám hiểm trên một chiếc tàu ngầm khổng lồ." },
        { step: 3, image: img("explorer"), ask: { q: "[ask:Who] [be:would] [who:you] [key:recommend] [plain:your film to]?", a: "[who:I] [key:recommend it] [plain:to kids who like …]." }, vi: "Em sẽ giới thiệu bộ phim của em cho ai?", aVi: "Mình giới thiệu phim cho các bạn thích …" },
      ] },
      oops: { wrong: "I recommend it to kids who likes adventure.", right: "I recommend it to kids who like adventure.", tip: "kids = many people, so who like (no s).", tipVi: "kids là nhiều người nên dùng who like (không thêm s)." },
    },

    /* ---------- Lesson 8 · Review and song (page 115) ---------- */
    {
      id: "8", title: "Leave a message", titleVi: "Để lại lời nhắn", sub: "Our own class time capsule: the whole unit with the song", subVi: "Hộp thời gian của lớp mình: ôn cả bài cùng bài hát",
      stop: img("class-capsule"), page: 115, cols: 4,
      words: [
        w("letter", "lá thư", "letter", "Every child writes a letter.", "Mỗi bạn viết một lá thư."),
        w("postcard", "bưu thiếp", "postcard", "Postcards are sent by mail.", "Bưu thiếp được gửi qua bưu điện."),
        w("coin", "đồng xu", "coin", "Coins are made of metal.", "Đồng xu được làm bằng kim loại."),
        w("ticket", "vé", "ticket", "Here’s a ticket from the cinema.", "Đây là tấm vé xem phim."),
        w("newspaper", "tờ báo", "newspaper", "Newspapers are read every morning.", "Báo được đọc mỗi buổi sáng."),
        w("drawing", "bức vẽ", "drawing", "This drawing is made by Libby.", "Bức vẽ này do Libby vẽ."),
        w("toy car", "ô tô đồ chơi", "toy-car", "The toy car is made of plastic.", "Chiếc ô tô đồ chơi được làm bằng nhựa."),
        w("key", "chìa khóa", "key", "The key is kept by Fin.", "Chìa khóa được Fin giữ."),
      ],
      song: { title: "Leave a message for the future", titleVi: "Để lại lời nhắn cho tương lai", page: 115,
        note: "Play the song from the Student Book. Tap the words you hear, then sing it again with your own message for the future.",
        noteVi: "Mở bài hát trong sách học sinh. Chạm vào những từ em nghe thấy, rồi hát lại với lời nhắn của riêng em gửi tương lai.",
        listenFor: ["message", "future", "letter", "photo", "time capsule", "fifty years"] },
      /* what is it? guess the thing from two passive clues */
      riddles: [
        { thing: "stamp", image: img("stamp"), clue: "It’s made of paper. It’s stuck on a letter.", clueVi: "Nó được làm bằng giấy. Nó được dán lên lá thư." },
        { thing: "coin", image: img("coin"), clue: "It’s made of metal. It’s used to pay for things.", clueVi: "Nó được làm bằng kim loại. Nó được dùng để trả tiền." },
        { thing: "key", image: img("key"), clue: "It’s made of metal. It’s used to open a door.", clueVi: "Nó được làm bằng kim loại. Nó được dùng để mở cửa." },
        { thing: "newspaper", image: img("newspaper"), clue: "It’s printed every day. It’s read in the morning.", clueVi: "Nó được in mỗi ngày. Nó được đọc vào buổi sáng." },
        { thing: "photo album", image: img("photo-album"), clue: "Photos are kept in it. It looks like a book.", clueVi: "Ảnh được giữ trong đó. Nó trông giống một cuốn sách." },
        { thing: "memory stick", image: img("memory-stick"), clue: "It’s made of plastic. Photos and videos are saved on it.", clueVi: "Nó được làm bằng nhựa. Ảnh và phim được lưu trên đó." },
      ],
      grammar: { title: "The whole unit", titleVi: "Ôn cả bài", steps: [
        { step: "Step 1 · made of · Làm bằng", title: "What things are made of", titleVi: "Đồ vật được làm bằng gì", formula: "Thing + is / are + made of + material",
          arrows: [["a coin · metal", "A coin is made of metal.", "Một vật → is made of."], ["coins · metal", "Coins are made of metal.", "Nhiều vật → are made of."]],
          en: "Say what things are made of with is or are made of.", vi: "Nói đồ vật làm bằng gì với is / are made of.", image: img("coin"),
          examples: [["Coins are made of metal.", "Đồng xu được làm bằng kim loại."], ["The toy car is made of plastic.", "Chiếc ô tô đồ chơi được làm bằng nhựa."]] },
        { step: "Step 2 · Active → passive · Chủ động → bị động", title: "Turn it round", titleVi: "Đổi câu", formula: "People + verb + thing → Thing + is / are + past participle",
          arrows: [["People read newspapers every morning.", "Newspapers are read every morning.", "Không cần nói ai làm → câu bị động."], ["Libby makes this drawing.", "This drawing is made by Libby.", "Muốn nói ai làm → by + người."]],
          en: "Put the thing first, then is or are + past participle.", vi: "Đưa đồ vật lên đầu, rồi is / are + quá khứ phân từ.", image: img("newspaper"),
          examples: [["Newspapers are read every morning.", "Báo được đọc mỗi buổi sáng."], ["This drawing is made by Libby.", "Bức vẽ này do Libby vẽ."]] },
        { step: "Step 3 · My opinion · Ý kiến của em", title: "Say what you thought", titleVi: "Nói em đã nghĩ gì", formula: "I thought + it + was + adjective → I give it + number + stars",
          arrows: [["the song · great", "I thought it was great.", "Nói ý kiến → I thought it was + tính từ."], ["5 ★", "I give it five stars!", "Chấm điểm → I give it + số + stars."]],
          en: "Give your opinion and some stars.", vi: "Nói ý kiến và chấm sao.", image: img("song"),
          examples: [["I thought the song was great.", "Mình thấy bài hát rất hay."], ["I give it five stars!", "Mình chấm năm sao!"]] },
      ], slides: [
        { step: 1, image: img("coin"), top: "Made of", build: [["[who:Coins]", "đồng xu"], ["[be:are]", "thì"], ["[key:made of]", "được làm bằng"], ["[plain:metal].", "kim loại"]], vi: "Đồng xu được làm bằng kim loại." },
        { step: 1, image: img("toy-car"), line: "[who:The toy car] [be:is] [key:made of] [plain:plastic].", vi: "Chiếc ô tô đồ chơi được làm bằng nhựa." },
        { step: 2, pair: ["People read newspapers every morning.", "Newspapers are read every morning."], mark: "→", vi: "Chủ động → bị động", say: "People read newspapers every morning. Newspapers are read every morning." },
        { step: 2, image: img("newspaper"), top: "Turn it round", build: [["[plain:Newspapers]", "báo"], ["[be:are]", "thì"], ["[key:read]", "được đọc"], ["[plain:every morning].", "mỗi buổi sáng"]], vi: "Báo được đọc mỗi buổi sáng." },
        { step: 2, image: img("drawing"), line: "[plain:This drawing] [be:is] [key:made] [who:by Libby].", vi: "Bức vẽ này do Libby vẽ." },
        { step: 2, bad: "The key is keep by Fin.", line: "[plain:The key] [be:is] [key:kept] [who:by Fin].", vi: "keep → kept (quá khứ phân từ)." },
        { step: 3, image: img("song"), top: "My opinion", build: [["[who:I] [be:thought]", "mình thấy"], ["[plain:the song]", "bài hát"], ["[be:was]", "thì"], ["[key:great].", "rất hay"]], vi: "Mình thấy bài hát rất hay." },
        { step: 1, image: img("key"), ask: { q: "[ask:What] [be:is] [who:a key] [key:made of]?", a: "[who:It|be:’s] [key:made of] [plain:metal]." }, vi: "Chìa khóa làm bằng gì?", aVi: "Nó được làm bằng kim loại." },
        { step: 2, image: img("postcard"), ask: { q: "[plain:People send postcards by mail.] [ask:Start with Postcards].", a: "[plain:Postcards] [be:are] [key:sent] [plain:by mail]." }, vi: "Người ta gửi bưu thiếp qua bưu điện. Bắt đầu bằng Postcards.", aVi: "Bưu thiếp được gửi qua bưu điện." },
      ] },
      oops: { wrong: "Coins is made of metal.", right: "Coins are made of metal.", tip: "Many things → are made of.", tipVi: "Nhiều vật → are made of." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  let n = 0;
  const q = (lesson, mode, prompt, answer, extra = {}) => Q.push({ id: `q${++n}`, lesson, mode, prompt, answer, ...extra });

  /* Lesson 1 · the story */
  q("1", "mc", "Fin has got a ___.", "time capsule", { options: ["time capsule", "submarine", "trophy"], image: img("story-1") });
  q("1", "mc", "What goes in a time capsule?", "things that show life today", { options: ["things that show life today", "food for the future", "new toys from a shop"], image: img("story-2") });
  q("1", "mc", "Ed says: “I’ll bring my ___!”", "diary", { options: ["diary", "manual", "watch"], image: img("story-2") });
  q("1", "mc", "___ a photo album of our club.", "Here’s", { options: ["Here’s", "Where’s", "There"], image: img("story-3") });
  q("1", "mc", "Kate is writing a letter to ___.", "the future", { options: ["the future", "her grandma", "Fin"], image: img("story-4") });
  q("1", "mc", "Let’s ___ it here, next to the big tree.", "bury", { options: ["bury", "to bury", "burying"], image: img("story-5") });
  q("1", "mc", "Don’t forget ___!", "the map", { options: ["the map", "to map", "map it"], image: img("map") });
  q("1", "tf", "True or False: The club buries the time capsule in the park.", "True", { image: img("story-5") });
  q("1", "tf", "True or False: They will open the capsule next week.", "False", { hint: "In fifty years’ time!", image: img("story-6") });
  q("1", "tf", "True or False: Kate’s letter asks about life in 2076.", "True", { image: img("story-4") });
  q("1", "blank", "In fifty years’ time, we’ll be sixty-___!", "one", { image: img("story-6") });
  q("1", "scramble", "Put the words in order.", "Let’s bury it next to the big tree.", { words: ["Let’s", "bury", "it", "next", "to", "the", "big", "tree."] });

  /* Lesson 2 · things for the capsule, two meanings */
  q("2", "mc", "It shows what you paid. It’s a ___.", "receipt", { options: ["receipt", "stamp", "diary"], image: img("receipt") });
  q("2", "mc", "It tells you how to use a machine. It’s a ___.", "manual", { options: ["manual", "photo album", "receipt"], image: img("manual") });
  q("2", "mc", "You put it on a letter. It’s a ___.", "stamp", { options: ["stamp", "coin", "memory stick"], image: img("stamp") });
  q("2", "mc", "Photos and videos are saved on a ___.", "memory stick", { options: ["memory stick", "diary", "stamp"], image: img("memory-stick") });
  q("2", "mc", "I write about my day in my ___.", "diary", { options: ["diary", "manual", "receipt"], image: img("diary") });
  q("2", "mc", "Coins and notes are ___.", "money", { options: ["money", "stamps", "receipts"], image: img("money") });
  q("2", "mc", "“Stamp your feet!” Here stamp is ___.", "an action", { options: ["an action", "a thing"], image: img("stamp-feet") });
  q("2", "mc", "“Grandpa’s watch is old.” Here watch is ___.", "a thing", { options: ["a thing", "an action"], image: img("watch") });
  q("2", "tf", "True or False: A photo album is a book for keeping photos in.", "True", { image: img("photo-album") });
  q("2", "tf", "True or False: In “the school play”, play means “chơi”.", "False", { hint: "Here a play is a show: vở kịch.", image: img("school-play") });
  q("2", "blank", "Our club photos are in a photo ___.", "album", { image: img("photo-album") });
  q("2", "scramble", "Put the words in order.", "The receipt shows the price of the book.", { words: ["The", "receipt", "shows", "the", "price", "of", "the", "book."] });

  /* Lesson 3 · the present passive */
  q("3", "mc", "The time capsule ___ made of steel.", "is", { options: ["is", "are", "am"], image: img("made-of-steel") });
  q("3", "mc", "Stamps ___ made of paper.", "are", { options: ["are", "is", "am"], image: img("made-of-paper") });
  q("3", "mc", "I ___ called Kate.", "am", { options: ["am", "is", "are"], image: img("name-tag") });
  q("3", "mc", "Old letters are ___ in a box.", "kept", { options: ["kept", "keep", "keeping"], image: img("kept-in-a-box") });
  q("3", "mc", "Kate’s letter is ___ by hand.", "written", { options: ["written", "write", "wrote"], image: img("written-by-hand") });
  q("3", "mc", "Diaries are ___ in shops.", "sold", { options: ["sold", "sell", "selled"], image: img("sold-in-shops") });
  q("3", "mc", "___ the jar made of plastic? No, it isn’t.", "Is", { options: ["Is", "Are", "Does"], image: img("made-of-glass") });
  q("3", "mc", "Are postcards sent by mail? Yes, they ___.", "are", { options: ["are", "is", "do"], image: img("sent-by-mail") });
  q("3", "tf", "True or False: The jar is made of glass.", "True", { image: img("made-of-glass") });
  q("3", "tf", "True or False: “The memory stick is made of plastic” is a passive sentence.", "True", { image: img("made-of-plastic") });
  q("3", "blank", "Postcards are ___ by mail. (send)", "sent", { image: img("sent-by-mail") });
  q("3", "scramble", "Put the words in order.", "The capsule is made of steel.", { words: ["The", "capsule", "is", "made", "of", "steel."] });

  /* Lesson 4 · active and passive */
  q("4", "mc", "Kate writes the letter. → The letter ___ by Kate.", "is written", { options: ["is written", "writes", "is write"], image: img("write-letter") });
  q("4", "mc", "The photos are taken ___ Ed.", "by", { options: ["by", "from", "of"], image: img("take-photo") });
  q("4", "mc", "Rice ___ in Vietnam.", "is grown", { options: ["is grown", "grows by", "are grown"], image: img("grow-rice") });
  q("4", "mc", "Paper ___ from trees.", "is made", { options: ["is made", "makes", "are made"], image: img("make-paper") });
  q("4", "mc", "Letters ___ every morning.", "are delivered", { options: ["are delivered", "is delivered", "deliver"], image: img("deliver-mail") });
  q("4", "mc", "Which sentence starts with the picture, not the painter?", "The picture is painted by Libby.", { options: ["The picture is painted by Libby.", "Libby paints the picture."], image: img("paint-picture") });
  q("4", "mc", "Who builds the houses? ___ build the houses.", "Builders", { options: ["Builders", "Houses", "Built"], image: img("build-house") });
  q("4", "tf", "True or False: “Ed takes the photos” is an active sentence.", "True", { image: img("take-photo") });
  q("4", "tf", "True or False: In “Rice is grown in Vietnam”, we say who grows it.", "False", { hint: "There is no by …: who grows it is not important.", image: img("grow-rice") });
  q("4", "blank", "The time capsule is ___ in the park. (bury)", "buried", { image: img("bury-capsule") });
  q("4", "scramble", "Put the words in order.", "The letter is written by Kate.", { words: ["The", "letter", "is", "written", "by", "Kate."] });

  /* Lesson 5 · the film review */
  q("5", "mc", "Alexander and the Terrible, Horrible, No Good, Very Bad Day is a ___.", "comedy", { options: ["comedy", "sci-fi movie", "action movie"], image: img("comedy") });
  q("5", "mc", "Alexander wakes up with ___ in his hair.", "gum", { options: ["gum", "paint", "sand"], image: img("terrible-day") });
  q("5", "mc", "What does Alexander wish?", "His family has a bad day too.", { options: ["His family has a bad day too.", "He has a great day at school.", "He gets a new bike."], image: img("wish") });
  q("5", "mc", "“I think the film is really funny.” This is ___.", "an opinion", { options: ["an opinion", "the plot"], image: img("opinion") });
  q("5", "mc", "“He makes a wish.” This is ___.", "the plot", { options: ["the plot", "an opinion"], image: img("plot") });
  q("5", "mc", "How many stars does Libby give the film?", "four", { options: ["four", "two", "five"], image: img("stars") });
  q("5", "tf", "True or False: The story comes from a famous children’s book.", "True", { image: img("review-bad-day") });
  q("5", "tf", "True or False: Everything goes right for Alexander’s family.", "False", { hint: "Everything goes wrong for them.", image: img("go-wrong") });
  q("5", "tf", "True or False: Libby thinks the family is kind to each other.", "True", { image: img("go-wrong") });
  q("5", "blank", "In my ___, it’s a great film for families.", "opinion", { image: img("opinion") });
  q("5", "scramble", "Put the words in order.", "Everything goes wrong for his family.", { words: ["Everything", "goes", "wrong", "for", "his", "family."] });

  /* Lesson 6 · film night */
  q("6", "mc", "What did Kate think of the special effects?", "They were amazing.", { options: ["They were amazing.", "They were boring.", "They were sad."], image: img("special-effects") });
  q("6", "mc", "What did Ed think of the plot?", "It was a bit confusing.", { options: ["It was a bit confusing.", "It was funny.", "It was exciting."], image: img("plot") });
  q("6", "mc", "The best scene was the race through the ___.", "stars", { options: ["stars", "sea", "city"], image: img("scene") });
  q("6", "mc", "The music in a film is the ___.", "soundtrack", { options: ["soundtrack", "scene", "character"], image: img("soundtrack") });
  q("6", "mc", "A person who plays a part in a film is an ___.", "actor", { options: ["actor", "explorer", "opinion"], image: img("actor") });
  q("6", "mc", "Space Pirates is a ___.", "sci-fi movie", { options: ["sci-fi movie", "comedy", "animated movie"], image: img("sci-fi-movie") });
  q("6", "mc", "The special effects ___ amazing.", "were", { options: ["were", "was", "is"], image: img("special-effects") });
  q("6", "tf", "True or False: Ed thought the ending was sad.", "True", { image: img("ending") });
  q("6", "tf", "True or False: Kate gives the film two stars.", "False", { hint: "She gives it four stars.", image: img("stars") });
  q("6", "blank", "What did you ___ of Space Pirates?", "think", { image: img("film-night") });
  q("6", "scramble", "Put the words in order.", "I thought it was great!", { words: ["I", "thought", "it", "was", "great!"] });

  /* Lesson 7 · the review of Atlantis */
  q("7", "mc", "Atlantis: The Lost Empire is an animated ___ film.", "adventure", { options: ["adventure", "comedy", "sport"], image: img("lost-city") });
  q("7", "mc", "Milo is a young ___.", "explorer", { options: ["explorer", "actor", "princess"], image: img("explorer") });
  q("7", "mc", "Milo gets an old ___ with a map.", "journal", { options: ["journal", "receipt", "ticket"], image: img("journal") });
  q("7", "mc", "They travel under the sea in a giant ___.", "submarine", { options: ["submarine", "car", "plane"], image: img("submarine") });
  q("7", "mc", "Who does Milo meet in Atlantis?", "Princess Kida", { options: ["Princess Kida", "Alexander", "Kate"], image: img("princess") });
  q("7", "mc", "Which part of a review is “I recommend it to kids who like adventure”?", "the recommendation", { options: ["the recommendation", "the introduction", "the summary"], image: img("recommend") });
  q("7", "mc", "It’s ___ animated film.", "an", { options: ["an", "a", "two"], image: img("lost-city") });
  q("7", "tf", "True or False: The leader of the expedition wants to take the crystal.", "True", { image: img("crystal") });
  q("7", "tf", "True or False: A summary tells the ending of the film.", "False", { hint: "Keep it short and don’t tell the ending!", image: img("expedition") });
  q("7", "blank", "I ___ it to kids who like adventure.", "recommend", { image: img("recommend") });
  q("7", "scramble", "Put the words in order.", "He goes on an expedition in a giant submarine.", { words: ["He", "goes", "on", "an", "expedition", "in", "a", "giant", "submarine."] });

  /* Lesson 8 · the class capsule and the song */
  q("8", "mc", "It’s made of metal. It’s used to open a door. It’s a ___.", "key", { options: ["key", "ticket", "postcard"], image: img("key") });
  q("8", "mc", "It’s printed every day. It’s read in the morning. It’s a ___.", "newspaper", { options: ["newspaper", "drawing", "coin"], image: img("newspaper") });
  q("8", "mc", "Coins ___ made of metal.", "are", { options: ["are", "is", "am"], image: img("coin") });
  q("8", "mc", "This drawing is made ___ Libby.", "by", { options: ["by", "of", "from"], image: img("drawing") });
  q("8", "mc", "People read newspapers every morning. → Newspapers ___ every morning.", "are read", { options: ["are read", "read", "is read"], image: img("newspaper") });
  q("8", "mc", "Here’s a ___ from the cinema.", "ticket", { options: ["ticket", "key", "coin"], image: img("ticket") });
  q("8", "tf", "True or False: The toy car is made of plastic.", "True", { image: img("toy-car") });
  q("8", "tf", "True or False: “The key is kept by Fin” means Fin has the key.", "True", { image: img("key") });
  q("8", "tf", "True or False: Postcards are sent by phone.", "False", { hint: "They are sent by mail.", image: img("postcard") });
  q("8", "blank", "Leave a ___ for the future!", "message", { image: img("song") });
  q("8", "scramble", "Put the words in order.", "Coins are made of metal.", { words: ["Coins", "are", "made", "of", "metal."] });

  /* mixed */
  q("mix", "mc", "The time capsule is ___ in the park.", "buried", { options: ["buried", "bury", "burying"], image: img("bury-capsule") });
  q("mix", "mc", "Which one is passive?", "Photos are kept in an album.", { options: ["Photos are kept in an album.", "Ed takes photos.", "We watch a film."], image: img("photo-album") });
  q("mix", "mc", "What did you think of the film? I ___ it was funny.", "thought", { options: ["thought", "think of", "thinking"], image: img("comedy") });
  q("mix", "tf", "True or False: A receipt tells you how to use a machine.", "False", { hint: "A manual does. A receipt shows what you paid.", image: img("receipt") });
  q("mix", "mc", "A film review has an introduction, a summary and a ___.", "recommendation", { options: ["recommendation", "receipt", "soundtrack"], image: img("review") });
  q("mix", "scramble", "Put the words in order.", "In fifty years’ time, the capsule is opened.", { words: ["In", "fifty", "years’", "time,", "the", "capsule", "is", "opened."] });

  const L = (id) => lessons.find((x) => x.id === id);
  /* the ten things unpacked on opening day: from the capsule in the story, the review and the class capsule */
  const collectIds = [["2", 0], ["2", 1], ["2", 2], ["2", 3], ["2", 4], ["2", 5], ["7", 1], ["8", 0], ["8", 3], ["8", 7]];

  window.PEA_UNIT = {
    meta: { id: "ff5-unit11-dear-future", title: "Dear Future", titleWords: ["Dear", "Future"], course: "Family and Friends 5 · Unit 11", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "the club’s time capsule: packed and buried under the big tree in the park in 2026, then dug up and opened on Opening Day in 2076",
      navigation: "a cut-away of the buried steel capsule lying in layers of soil: eight compartments in a row, one per lesson, each with a porthole onto its lesson and a tally of the words played; a red wax seal stamps a full compartment; then Opening Day, the archive and the games",
      signature: "words as brown museum catalogue tags tied with string; grammar punched out as raised label-maker tape; the story as postcards to the future with a postmark; the grammar slides as a cream letter sealed with wax; film reviews as cinema ticket stubs with stars; the big review is Opening Day 2076: each right answer lifts one object out of the capsule onto the museum table",
      fonts: ["Unbounded", "Bitter", "Dancing Script"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["soil layers and roots", "brushed steel with rivets", "string tags with item numbers", "embossed label-maker tape", "red wax seals and postmarks"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Golden evening in the park: the club friends stand round a hole under a huge old tree, holding a shiny steel time capsule ready to bury it",
      line: "Pack the capsule, bury it in the park, and leave a message for the future.", lineVi: "Xếp đồ vào hộp, chôn trong công viên, và để lại lời nhắn cho tương lai.", start: "Open the capsule", focus: "50% 55%" },
    guide: { name: "Ed", image: img("ed"), alt: "Ed holding the steel time capsule in both arms and smiling", hello: "It’s Opening Day, 2076! Answer ten questions to unpack the capsule.", helloVi: "Hôm nay là Ngày mở hộp, năm 2076! Trả lời mười câu hỏi để lấy đồ ra khỏi hộp nhé." },
    lessons,
    final: {
      intro: "Fifty years later, the capsule comes out of the ground. Answer a question to lift each thing out and put it on the museum table.",
      introVi: "Năm mươi năm sau, hộp thời gian được đào lên. Trả lời đúng để lấy từng đồ vật ra và đặt lên bàn bảo tàng.",
      summary: [
        { lesson: "Into the capsule", lessonVi: "Bỏ vào hộp thời gian", cue: "What can we put in it?", cueVi: "Chúng ta có thể bỏ gì vào?", reply: "Here’s a photo album. Let’s bury it here!", replyVi: "Đây là album ảnh. Hãy chôn nó ở đây!", key: "Here’s … · Let’s … · Don’t forget …!", keyVi: "Đây là … · Hãy … · Đừng quên …!" },
        { lesson: "Things from today", lessonVi: "Đồ vật của hôm nay", cue: "What’s a receipt?", cueVi: "Hóa đơn là gì?", reply: "It shows what you paid.", replyVi: "Nó cho biết em đã trả bao nhiêu tiền.", key: "a stamp ↔ stamp your feet", keyVi: "con tem ↔ dậm chân" },
        { lesson: "What is it made of?", lessonVi: "Nó được làm bằng gì?", cue: "What is the capsule made of?", cueVi: "Hộp thời gian làm bằng gì?", reply: "It’s made of steel.", replyVi: "Nó được làm bằng thép.", key: "am / is / are + past participle", keyVi: "am / is / are + quá khứ phân từ" },
        { lesson: "Who did it? What happens?", lessonVi: "Ai làm? Điều gì xảy ra?", cue: "Who writes the letter?", cueVi: "Ai viết lá thư?", reply: "The letter is written by Kate.", replyVi: "Lá thư được Kate viết.", key: "Kate writes it. → It is written by Kate.", keyVi: "chủ động → bị động" },
        { lesson: "A very bad day", lessonVi: "Một ngày tồi tệ", cue: "Is it the plot or an opinion?", cueVi: "Đó là cốt truyện hay ý kiến?", reply: "He makes a wish: plot. I think it’s funny: opinion.", replyVi: "Cậu ước một điều: cốt truyện. Mình nghĩ phim vui: ý kiến.", key: "I think … · In my opinion … · four stars", keyVi: "Mình nghĩ … · Theo ý mình … · bốn sao" },
        { lesson: "Film night", lessonVi: "Tối xem phim", cue: "What did you think of Space Pirates?", cueVi: "Cậu nghĩ gì về phim Cướp biển vũ trụ?", reply: "I thought it was great! The special effects were amazing.", replyVi: "Mình thấy phim hay lắm! Kỹ xảo thật tuyệt vời.", key: "was (one) · were (many) · I agree.", keyVi: "was (một) · were (nhiều) · Mình đồng ý." },
        { lesson: "The lost city", lessonVi: "Thành phố đã mất", cue: "Who do you recommend it to?", cueVi: "Bạn giới thiệu phim cho ai?", reply: "I recommend it to kids who like adventure.", replyVi: "Mình giới thiệu cho các bạn thích phiêu lưu.", key: "introduce → summarize → recommend", keyVi: "giới thiệu → tóm tắt → khuyên xem" },
        { lesson: "Leave a message", lessonVi: "Để lại lời nhắn", cue: "What are coins made of?", cueVi: "Đồng xu làm bằng gì?", reply: "Coins are made of metal.", replyVi: "Đồng xu được làm bằng kim loại.", key: "is / are made of · by …", keyVi: "được làm bằng · bởi …" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("opening-day"),
    },
    collect: {
      lock: "capsule",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} things unpacked", boardVi: "Đã lấy ra {n}/{total} đồ vật",
      got: "Out it comes: {word}!", gotVi: "Lấy ra rồi: {vi}!",
      all: "The capsule is empty! Every message from 2026 is on the museum table.", allVi: "Hộp đã trống! Mọi lời nhắn từ năm 2026 đã nằm trên bàn bảo tàng.",
      some: "Keep going: there are more things in the capsule.", someVi: "Tiếp tục nào: trong hộp vẫn còn đồ.",
      again: "Bury it and open it again", againVi: "Chôn lại và mở lần nữa",
      how: "Answer the question. A right answer lifts one thing out of the capsule.",
      finish: "Hello, future!", cheerAll: "Message received!", cheerSome: "Nice find!",
    },
    questions: Q,
  };
})();
