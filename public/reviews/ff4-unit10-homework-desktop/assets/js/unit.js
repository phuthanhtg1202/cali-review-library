/* Homework Desktop, Family and Friends 4 Unit 10 “I’ve printed my homework” (Student Book pages 80–85).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/desktop.js.
   Every picture under assets/img/ is a blank placeholder with its file name on it: ART-PROMPTS.md has the prompt for each.
   Source: the Student Book's own contents page for Unit 10 (the words of Lesson 1 and Lesson 5, the two grammar boxes,
   the ur / ir phonics words, the song title, the reading, listening, speaking and writing topics). The pages of the unit
   itself could not be read, so the story, the chores chart, the chant, the email text, the listening children and the
   writing frame are our own short versions, and the song's words are not copied. Holly, Max, Amy and Leo are the book's
   children; Ryan (Lesson 3) is the boy of the book's chores activity, as the class reminder sheet names him. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one file on the desktop: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* a dark old monitor with green screen light, and the printer inks: magenta, yellow, blue */
  const colors = { deep: "#111807", accent1: "#8df27a", accent2: "#b5179e", accent3: "#ffd23f", accent4: "#3651c9", paper: "#f3f1e7", ink: "#141a10" };

  const story = {
    title: "I’ve printed my homework!", titleVi: "Mình in xong bài tập rồi!", right: ["Dad", "Max"],
    panels: [
      { image: img("story-1"), alt: "Holly sits at the family computer with her schoolbag; Dad leans in and points at the screen", lines: [
        ["Holly", "Dad, can I use the computer? I have to do my homework.", "Bố ơi, con dùng máy tính được không? Con phải làm bài tập."],
        ["Dad", "Yes, of course. Log on with your name.", "Được chứ. Con đăng nhập bằng tên của con nhé."]] },
      { image: img("story-2"), alt: "Holly holds the mouse and looks at bird pictures on the screen while Max points excitedly", lines: [
        ["Holly", "I’m searching the Internet for pictures of birds.", "Mình đang tìm ảnh chim trên mạng."],
        ["Max", "Click on that one! It’s brilliant!", "Bấm vào ảnh kia đi! Đẹp tuyệt!"]] },
      { image: img("story-3"), alt: "Holly puts a memory stick into the computer; Max plays music on the speakers and dances", lines: [
        ["Holly", "Now I’ll save the document on my memory stick.", "Giờ mình sẽ lưu tài liệu vào thẻ nhớ."],
        ["Max", "Can I play some music on the speakers?", "Anh cho em mở nhạc trên loa nhé?"]] },
      { image: img("story-4"), alt: "Holly looks worried at the printer; Dad opens the empty paper tray", lines: [
        ["Holly", "Oh no! The printer isn’t working!", "Ôi không! Máy in không chạy!"],
        ["Dad", "Look! There isn’t any paper in it.", "Nhìn này! Trong máy hết giấy rồi."]] },
      { image: img("story-5"), alt: "Holly holds up her printed homework with a bird picture; Max holds a print of a fat orange cat; Dad smiles", lines: [
        ["Holly", "Hooray! I’ve printed my homework!", "Hoan hô! Mình in xong bài tập rồi!"],
        ["Max", "And I’ve printed a picture of a fat cat!", "Còn em in được một bức ảnh con mèo mập!"]] },
    ],
  };

  /* Lesson 2 builder: who has done what (present perfect, short and long form) */
  const doers = [
    { label: "I", short: "I’ve", long: "I have", pos: "my", vi: "Mình", image: img("holly") },
    { label: "Max (he)", short: "He’s", long: "He has", pos: "his", vi: "Max", image: img("max") },
    { label: "Holly (she)", short: "She’s", long: "She has", pos: "her", vi: "Holly", image: img("pp-saved") },
    { label: "We", short: "We’ve", long: "We have", pos: "our", vi: "Tụi mình", image: img("pp-finished") },
  ];
  const deeds = [
    { label: "print homework", done: "printed", thing: (p) => `${p} homework`, vi: "in xong bài tập", image: img("pp-printed") },
    { label: "save the document", done: "saved", thing: () => "the document", vi: "lưu tài liệu rồi", image: img("pp-saved") },
    { label: "finish homework", done: "finished", thing: (p) => `${p} homework`, vi: "làm xong bài tập", image: img("pp-finished") },
    { label: "put the books away", done: "put", thing: () => "the books on the shelves", vi: "đã cất sách lên giá", image: img("pp-put") },
  ];
  const doneRows = [];
  doers.forEach((d, i) => deeds.forEach((x, j) => {
    const [who, aux] = d.short.split("’");
    doneRows.push({
      pick: [i, j],
      q: `[who:${who}|be:’${aux}] [key:${x.done}] [plain:${x.thing(d.pos)}].`,
      a: `[who:${d.long.split(" ")[0]}] [be:${d.long.split(" ")[1]}] [key:${x.done}] [plain:${x.thing(d.pos)}].`,
      qVi: `${d.vi} ${x.vi}.`, aVi: `${d.vi} ${x.vi}.`, image: x.image, tag: x.done,
    });
  }));

  /* Lesson 3: Ryan's chores chart (ours): three done, three not yet */
  const chores = [
    { label: "make his bed", done: "made", thing: "his bed", vi: "dọn giường", ok: true, image: img("chore-bed") },
    { label: "tidy his room", done: "tidied", thing: "his room", vi: "dọn phòng", ok: false, image: img("chore-room") },
    { label: "feed the cat", done: "fed", thing: "the cat", vi: "cho mèo ăn", ok: true, image: img("chore-cat") },
    { label: "wash the dishes", done: "washed", thing: "the dishes", vi: "rửa bát đĩa", ok: false, image: img("chore-dishes") },
    { label: "water the plants", done: "watered", thing: "the plants", vi: "tưới cây", ok: true, image: img("chore-plants") },
    { label: "walk the dog", done: "walked", thing: "the dog", vi: "dắt chó đi dạo", ok: false, image: img("chore-dog") },
  ];
  const choreRows = [];
  chores.forEach((c, i) => [true, false].forEach((yes, j) => choreRows.push({
    pick: [i, j],
    q: `[be:Has] [who:Ryan] [key:${c.done}] [plain:${c.thing}]?`,
    a: yes ? `[plain:Yes,] [who:he] [be:has]. [who:He|be:’s] [key:${c.done}] [plain:${c.thing}].`
      : `[plain:No,] [who:he] [be:hasn’t]. [who:He] [be:hasn’t] [key:${c.done}] [plain:${c.thing}].`,
    qVi: `Ryan ${c.vi} chưa?`, aVi: yes ? `Rồi. Bạn ấy ${c.vi} rồi.` : `Chưa. Bạn ấy chưa ${c.vi}.`,
    image: c.image, tag: yes ? "✓" : "✗",
  })));

  /* Lesson 6 listening (ours): four children say how they use a computer, and what they've done this week */
  const users = [
    { who: "Amy", vi: "Amy", he: "She", image: img("amy"), use: "to make pictures", useVi: "để vẽ tranh", often: "every day", oftenVi: "mỗi ngày",
      week: "I’ve made a picture of my cat.", weekVi: "Tuần này mình đã vẽ một bức tranh con mèo của mình.", pic: img("use-pictures") },
    { who: "Leo", vi: "Leo", he: "He", image: img("leo"), use: "to play games", useVi: "để chơi trò chơi", often: "on Saturdays", oftenVi: "vào thứ Bảy",
      week: "I’ve played a new space game.", weekVi: "Tuần này mình đã chơi một trò chơi vũ trụ mới.", pic: img("use-games") },
    { who: "Max", vi: "Max", he: "He", image: img("max"), use: "to watch videos", useVi: "để xem video", often: "twice a week", oftenVi: "hai lần một tuần",
      week: "I’ve watched a video about sharks.", weekVi: "Tuần này mình đã xem một video về cá mập.", pic: img("use-videos") },
    { who: "Ryan", vi: "Ryan", he: "He", image: img("ryan"), use: "to talk to Grandma on a video call", useVi: "để gọi video cho bà", often: "every Sunday", oftenVi: "mỗi Chủ nhật",
      week: "I’ve told Grandma about my new dog.", weekVi: "Tuần này mình đã kể cho bà về chú chó mới.", pic: img("use-videocall") },
  ];

  /* Lesson 5 reading (ours): what is an email, and how to send one */
  const emailSteps = [
    { en: "An email is a message. You write it on a computer and send it on the Internet.", vi: "Email là một tin nhắn. Em viết nó trên máy tính và gửi qua mạng Internet.", image: img("email"), key: "message", tag: "What?" },
    { en: "First, log on and click on New message.", vi: "Đầu tiên, đăng nhập và bấm vào Thư mới.", image: img("log-on"), key: "First", tag: "1" },
    { en: "Then, type the email address. Check every letter!", vi: "Sau đó, gõ địa chỉ email. Kiểm tra từng chữ cái nhé!", image: img("email-address"), key: "type the email address", tag: "2" },
    { en: "Next, write the subject. It says what the email is about.", vi: "Tiếp theo, viết tiêu đề. Tiêu đề cho biết email nói về điều gì.", image: img("subject"), key: "the subject", tag: "3" },
    { en: "Type your message. You can attach a photo, too.", vi: "Gõ nội dung thư. Em cũng có thể đính kèm một tấm ảnh.", image: img("attach-a-photo"), key: "attach a photo", tag: "4" },
    { en: "Finally, click on Send. Your message goes to your friend in a second!", vi: "Cuối cùng, bấm Gửi. Thư đến chỗ bạn em chỉ trong một giây!", image: img("send-a-message"), key: "click on Send", tag: "5" },
  ];
  const holly = { to: "Grandma", subject: "My bird homework", lines: [
    ["Hi Grandma!", "Bà ơi!"],
    ["I’ve finished my homework about birds.", "Cháu đã làm xong bài tập về các loài chim."],
    ["I’ve printed it, and I’ve attached a photo of a robin in our garden.", "Cháu đã in nó ra, và cháu đính kèm ảnh một chú chim cổ đỏ trong vườn nhà mình."],
    ["Love, Holly", "Thương bà, Holly"]] };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 80) ---------- */
    {
      id: "1", title: "Computers", titleVi: "Máy tính", sub: "Computer words, and the story of Holly’s homework", subVi: "Từ vựng về máy tính và câu chuyện bài tập của Holly",
      stop: img("printer"), page: 80, cols: 3, app: "Explorer",
      words: [
        w("printer", "máy in", "printer", "The printer isn’t working!", "Máy in không chạy!", { zoom: [50, 40, 2.2] }),
        w("screen", "màn hình", "screen", "Look at the bird on the screen.", "Nhìn chú chim trên màn hình kìa.", { zoom: [50, 45, 2.2] }),
        w("mouse", "chuột máy tính", "mouse", "Holly moves the mouse.", "Holly di chuyển con chuột.", { zoom: [50, 55, 2.4] }),
        w("log on", "đăng nhập", "log-on", "Log on with your name.", "Đăng nhập bằng tên của em.", { zoom: [50, 42, 2.2] }),
        w("speakers", "loa", "speakers", "Max plays music on the speakers.", "Max mở nhạc trên loa.", { zoom: [40, 50, 2.2] }),
        w("click on", "bấm vào", "click-on", "Click on that picture!", "Bấm vào bức ảnh kia đi!", { zoom: [55, 50, 2.4] }),
        w("save a document", "lưu tài liệu", "save-a-document", "Save the document before you print it.", "Lưu tài liệu trước khi in nhé.", { zoom: [50, 45, 2.2] }),
        w("memory stick", "thẻ nhớ USB", "memory-stick", "My homework is on my memory stick.", "Bài tập của mình ở trong thẻ nhớ.", { zoom: [50, 50, 2.4] }),
        w("search the Internet", "tìm kiếm trên mạng", "search-the-internet", "I’m searching the Internet for pictures of birds.", "Mình đang tìm ảnh chim trên mạng.", { zoom: [50, 40, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Xin phép", title: "Can I use the computer?", titleVi: "Con dùng máy tính được không?", formula: "Can I + use + the computer?",
          en: "Ask Can I …? when you want to use something.", vi: "Hỏi Can I …? khi em muốn xin dùng một thứ gì đó.", image: img("story-1"),
          examples: [["Dad, can I use the computer?", "Bố ơi, con dùng máy tính được không?"], ["Can I play some music on the speakers?", "Anh cho em mở nhạc trên loa nhé?"]] },
        { step: "Step 2 · Right now · Ngay lúc này", title: "I’m searching the Internet.", titleVi: "Mình đang tìm trên mạng.", formula: "I’m + verb-ing + the Internet.",
          en: "Say what you are doing now with I’m + verb-ing.", vi: "Nói việc em đang làm với I’m + động từ thêm -ing.", image: img("story-2"),
          examples: [["I’m searching the Internet for pictures of birds.", "Mình đang tìm ảnh chim trên mạng."], ["The printer isn’t working!", "Máy in không chạy!"]] },
        { step: "Step 3 · Done! · Xong rồi!", title: "I’ve printed my homework!", titleVi: "Mình in xong bài tập rồi!", formula: "I’ve + printed + my homework!",
          en: "Say I’ve + printed when the job is finished.", vi: "Nói I’ve + printed khi việc đã làm xong.", image: img("story-5"),
          examples: [["Hooray! I’ve printed my homework!", "Hoan hô! Mình in xong bài tập rồi!"], ["I’ve printed a picture of a fat cat!", "Em in được một bức ảnh con mèo mập!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[be:Can]", "có thể … không"], ["[who:I]", "con"], ["[key:use]", "dùng"], ["[plain:the computer]?", "máy tính"]], vi: "Con dùng máy tính được không?" },
        { step: 1, bad: "Can I uses the computer?", line: "[be:Can] [who:I] [key:use] [plain:the computer]?", vi: "Sau can là động từ nguyên mẫu: use." },
        { step: 2, image: img("story-2"), top: "Right now", build: [["[who:I’m]", "mình đang"], ["[key:searching]", "tìm kiếm"], ["[plain:the Internet]", "trên mạng"]], vi: "Mình đang tìm trên mạng." },
        { step: 2, image: img("story-4"), top: "Oh no!", line: "[who:The printer] [be:isn’t] [key:working]!", vi: "Máy in không chạy!" },
        { step: 3, image: img("story-5"), top: "Done!", build: [["[who:I’ve]", "mình đã"], ["[key:printed]", "in"], ["[plain:my homework]!", "bài tập của mình"]], vi: "Mình in xong bài tập rồi!" },
        { step: 3, pair: ["I’ve", "I have"], vi: "I’ve là cách viết ngắn của I have.", say: "I’ve. I have." },
        { step: 1, image: img("story-3"), ask: { q: "[ask:What] [be:does] [who:Max] [key:play] [plain:on the speakers]?", a: "[who:He] [key:plays] [plain:music]." }, vi: "Max mở gì trên loa?", aVi: "Bạn ấy mở nhạc." },
        { step: 3, image: img("story-4"), ask: { q: "[ask:Why] [be:isn’t] [who:the printer] [key:working]?", a: "[who:There] [be:isn’t] [plain:any paper] [key:in it]." }, vi: "Tại sao máy in không chạy?", aVi: "Vì trong máy hết giấy." },
      ] },
      story,
      oops: { wrong: "I search the Internet now.", right: "I’m searching the Internet now.", tip: "For right now, use I’m + verb-ing.", tipVi: "Việc đang làm ngay lúc này → I’m + động từ -ing." },
    },

    /* ---------- Lesson 2 · Grammar: present perfect, affirmative (page 81) ---------- */
    {
      id: "2", title: "I have done it!", titleVi: "Mình đã làm xong!", sub: "Say what someone has done with have / has + a past participle", subVi: "Nói điều ai đó đã làm xong với have / has + động từ phân từ",
      stop: img("pp-printed"), page: 81, cols: 3, app: "Writer",
      words: [
        w("I’ve printed my homework.", "Mình đã in xong bài tập.", "pp-printed", "I have printed my homework.", "Mình đã in xong bài tập.", { base: "print" }),
        w("She’s saved the document.", "Bạn ấy đã lưu tài liệu.", "pp-saved", "Holly has saved the document.", "Holly đã lưu tài liệu.", { base: "save" }),
        w("We’ve finished our homework.", "Tụi mình đã làm xong bài tập.", "pp-finished", "We have finished our homework.", "Tụi mình đã làm xong bài tập.", { base: "finish" }),
        w("He’s put the books on the shelves.", "Bạn ấy đã cất sách lên giá.", "pp-put", "Max has put the books on the shelves.", "Max đã cất sách lên giá.", { base: "put" }),
        w("They’ve done their homework.", "Họ đã làm xong bài tập.", "pp-done", "Amy and Leo have done their homework.", "Amy và Leo đã làm xong bài tập.", { base: "do" }),
        w("He’s logged on.", "Bạn ấy đã đăng nhập.", "pp-logged", "Dad has logged on.", "Bố đã đăng nhập.", { base: "log on" }),
      ],
      grammar: { title: "have / has + done", titleVi: "have / has + động từ phân từ", steps: [
        { step: "Step 1 · have / has", title: "Something is done", titleVi: "Việc đã làm xong", formula: "I / you / we / they + have + printed\nhe / she / it + has + printed",
          arrows: [["I print it.", "I have printed it.", "Việc đã làm xong → have + động từ phân từ."], ["We print it.", "We have printed it.", "I, you, we, they → have."], ["She print it.", "She has printed it.", "He, she, it → has."]],
          en: "Use have or has + a done-word to say a job is finished.", vi: "Dùng have hoặc has + động từ phân từ để nói việc đã xong.", images: [img("pp-printed"), img("pp-saved")],
          examples: [["I have printed my homework.", "Mình đã in xong bài tập."], ["She has saved the document.", "Bạn ấy đã lưu tài liệu."]] },
        { step: "Step 2 · Short forms · Viết ngắn", title: "I’ve, she’s, we’ve", titleVi: "I’ve, she’s, we’ve", formula: "I have → I’ve\nhe has → he’s",
          arrows: [["I have", "I’ve", "have → ’ve."], ["we have", "we’ve", "Nói nhanh → viết ngắn."], ["he has", "he’s", "has → ’s."]],
          en: "When we talk, we say the short forms.", vi: "Khi nói, mình thường dùng dạng viết ngắn.", images: [img("pp-finished"), img("pp-logged")],
          examples: [["We’ve finished our homework.", "Tụi mình đã làm xong bài tập."], ["He’s logged on.", "Bạn ấy đã đăng nhập."]] },
        { step: "Step 3 · -ed", title: "print → printed", titleVi: "print → printed", formula: "verb + ed → printed",
          arrows: [["print", "printed", "Hầu hết động từ → thêm ed."], ["save", "saved", "Tận cùng là e → chỉ thêm d."], ["tidy", "tidied", "Phụ âm + y → bỏ y, thêm ied."]],
          en: "Most verbs add -ed.", vi: "Hầu hết động từ thêm -ed.", images: [img("pp-saved"), img("chore-room")],
          examples: [["print, printed", "in, đã in"], ["save, saved", "lưu, đã lưu"], ["finish, finished", "làm xong, đã làm xong"]] },
        { step: "Step 4 · Special verbs · Động từ đặc biệt", title: "do → done, put → put", titleVi: "do → done, put → put", formula: "do → done · put → put",
          arrows: [["do", "done", "Động từ bất quy tắc → phải học thuộc."], ["put", "put", "put giữ nguyên, không thêm ed."]],
          en: "Some verbs change in a special way. Learn them.", vi: "Một số động từ đổi theo cách riêng. Em hãy học thuộc nhé.", images: [img("pp-done"), img("pp-put")],
          examples: [["They’ve done their homework.", "Họ đã làm xong bài tập."], ["He’s put the books on the shelves.", "Bạn ấy đã cất sách lên giá."]] },
      ], slides: [
        { step: 1, image: img("pp-printed"), top: "Done!", build: [["[who:I]", "mình"], ["[be:have]", "đã"], ["[key:printed]", "in"], ["[plain:my homework].", "bài tập của mình"]], vi: "Mình đã in xong bài tập." },
        { step: 1, image: img("pp-saved"), top: "She → has", build: [["[who:She]", "bạn ấy"], ["[be:has]", "đã"], ["[key:saved]", "lưu"], ["[plain:the document].", "tài liệu"]], vi: "Bạn ấy đã lưu tài liệu." },
        { step: 1, bad: "She have saved the document.", line: "[who:She] [be:has] [key:saved] [plain:the document].", vi: "He, she, it đi với has." },
        { step: 2, pair: ["I’ve", "I have"], vi: "I’ve = I have", say: "I’ve. I have." },
        { step: 2, pair: ["he’s", "he has"], vi: "he’s = he has", say: "he’s. he has." },
        { step: 2, image: img("pp-finished"), top: "Short", line: "[who:We|be:’ve] [key:finished] [plain:our homework].", vi: "Tụi mình đã làm xong bài tập." },
        { step: 3, pair: ["print", "printed"], mark: "→", vi: "Thêm ed.", say: "print. printed." },
        { step: 3, pair: ["save", "saved"], mark: "→", vi: "Tận cùng e → thêm d.", say: "save. saved." },
        { step: 4, pair: ["do", "done"], mark: "→", vi: "Động từ đặc biệt.", say: "do. done." },
        { step: 4, image: img("pp-put"), top: "put → put", build: [["[who:He|be:’s]", "bạn ấy đã"], ["[key:put]", "đặt, cất"], ["[plain:the books on the shelves].", "sách lên giá"]], vi: "Bạn ấy đã cất sách lên giá." },
        { step: 4, bad: "He’s putted the books on the shelves.", line: "[who:He|be:’s] [key:put] [plain:the books on the shelves].", vi: "put giữ nguyên: put, put." },
        { step: 1, image: img("pp-done"), ask: { q: "[ask:What] [be:have] [who:they] [key:done]?", a: "[who:They|be:’ve] [key:done] [plain:their homework]." }, vi: "Họ đã làm gì?", aVi: "Họ đã làm xong bài tập." },
        { step: 2, image: img("pp-logged"), ask: { q: "[ask:What] [be:has] [who:Dad] [key:done]?", a: "[who:He|be:’s] [key:logged on]." }, vi: "Bố đã làm gì?", aVi: "Bố đã đăng nhập." },
      ] },
      builder: {
        how: "Pick a person and a job. The document shows the short and the long sentence. Tap a line to hear it.", howVi: "Chọn một người và một việc. Tài liệu hiện câu viết ngắn và câu đầy đủ. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: doers.map((d) => ({ label: d.label, image: d.image })) },
          { label: "What is done?", labelVi: "Việc gì đã xong?", options: deeds.map((x) => ({ label: x.label, image: x.image })) },
        ],
        rows: doneRows,
        legend: [["who", "who"], ["be", "have / has"], ["key", "the done-word"], ["plain", "the thing"]],
        askLabel: "Short", askLabelVi: "Viết ngắn", answerLabel: "Long", answerLabelVi: "Đầy đủ",
      },
      oops: { wrong: "Max have finished his homework.", right: "Max has finished his homework.", tip: "One person (he, she, Max) → has.", tipVi: "Một người (he, she, Max) → has." },
    },

    /* ---------- Lesson 3 · Grammar: questions and negatives, song (page 82) ---------- */
    {
      id: "3", title: "Have you …?", titleVi: "Bạn đã … chưa?", sub: "Ask Have you …? and say what someone hasn’t done yet", subVi: "Hỏi Have you …? và nói điều ai đó chưa làm",
      stop: img("ryan"), page: 82, cols: 3, app: "Checklist",
      words: [
        w("make his bed", "dọn giường", "chore-bed", "Ryan has made his bed.", "Ryan đã dọn giường.", { base: "made" }),
        w("tidy his room", "dọn phòng", "chore-room", "Ryan hasn’t tidied his room.", "Ryan chưa dọn phòng.", { base: "tidied" }),
        w("feed the cat", "cho mèo ăn", "chore-cat", "Ryan has fed the cat.", "Ryan đã cho mèo ăn.", { base: "fed" }),
        w("wash the dishes", "rửa bát đĩa", "chore-dishes", "Ryan hasn’t washed the dishes.", "Ryan chưa rửa bát đĩa.", { base: "washed" }),
        w("water the plants", "tưới cây", "chore-plants", "Ryan has watered the plants.", "Ryan đã tưới cây.", { base: "watered" }),
        w("walk the dog", "dắt chó đi dạo", "chore-dog", "Ryan hasn’t walked the dog.", "Ryan chưa dắt chó đi dạo.", { base: "walked" }),
      ],
      chores,
      song: { title: "I’ve really tried!", titleVi: "Mình đã cố gắng thật mà!", page: 82,
        note: "Sing the song with the class from the Student Book. Listen for I’ve, really and tried.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe các từ I’ve, really và tried.",
        listenFor: ["I’ve", "really", "tried"] },
      grammar: { title: "Have you …? / I haven’t …", titleVi: "Bạn đã … chưa? / Mình chưa …", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Have you seen …?", titleVi: "Bạn đã thấy … chưa?", formula: "Have + you + seen + my speakers?\nHas + he / she + done + the job?",
          arrows: [["You have seen my speakers.", "Have you seen my speakers?", "Câu hỏi → đưa have lên đầu câu."], ["He has fed the cat.", "Has he fed the cat?", "has cũng lên đầu câu."]],
          en: "To ask, put have or has first.", vi: "Muốn hỏi, đưa have hoặc has lên đầu câu.", images: [img("speakers"), img("chore-cat")],
          examples: [["Have you seen my new speakers?", "Bạn đã thấy cái loa mới của mình chưa?"], ["Has Ryan fed the cat?", "Ryan đã cho mèo ăn chưa?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, I have. No, I haven’t.", titleVi: "Rồi. / Chưa.", formula: "Yes, + I + have. · No, + I + haven’t.",
          arrows: [["Have you …?", "Yes, I have.", "Hỏi have → đáp have."], ["Has he …?", "No, he hasn’t.", "Hỏi has → đáp has / hasn’t."], ["Yes, I have seen.", "Yes, I have.", "Trả lời ngắn → không lặp lại động từ."]],
          en: "Answer short. Don’t say the verb again.", vi: "Trả lời ngắn, không nhắc lại động từ.", images: [img("chore-bed"), img("chore-dishes")],
          examples: [["Has Ryan made his bed? Yes, he has.", "Ryan đã dọn giường chưa? Rồi."], ["Has Ryan washed the dishes? No, he hasn’t.", "Ryan đã rửa bát chưa? Chưa."]] },
        { step: "Step 3 · Not yet · Chưa làm", title: "He hasn’t walked the dog.", titleVi: "Bạn ấy chưa dắt chó đi dạo.", formula: "I / you / we / they + haven’t + walked\nhe / she / it + hasn’t + walked",
          arrows: [["have not", "haven’t", "have + not → haven’t."], ["has not", "hasn’t", "has + not → hasn’t."], ["He has walked the dog.", "He hasn’t walked the dog.", "Phủ định → hasn’t + động từ phân từ."]],
          en: "Say haven’t or hasn’t for a job that is not done.", vi: "Dùng haven’t hoặc hasn’t cho việc chưa làm.", images: [img("chore-dog"), img("chore-room")],
          examples: [["He hasn’t walked the dog.", "Bạn ấy chưa dắt chó đi dạo."], ["She hasn’t printed the document.", "Bạn ấy chưa in tài liệu."]] },
      ], slides: [
        { step: 1, image: img("speakers"), top: "Ask", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "bạn"], ["[key:seen]", "thấy"], ["[plain:my new speakers]?", "cái loa mới của mình"]], vi: "Bạn đã thấy cái loa mới của mình chưa?" },
        { step: 1, pair: ["You have seen …", "Have you seen …?"], mark: "→", vi: "have lên đầu câu.", say: "You have seen. Have you seen?" },
        { step: 1, image: img("chore-cat"), top: "has first", build: [["[be:Has]", "đã … chưa"], ["[who:Ryan]", "Ryan"], ["[key:fed]", "cho ăn"], ["[plain:the cat]?", "con mèo"]], vi: "Ryan đã cho mèo ăn chưa?" },
        { step: 2, image: img("chore-bed"), top: "Yes", line: "[be:Has] [who:Ryan] [key:made] [plain:his bed]?", line2: "[plain:Yes,] [who:he] [be:has].", vi: "Rồi, bạn ấy dọn rồi." },
        { step: 2, image: img("chore-dishes"), top: "No", line: "[be:Has] [who:Ryan] [key:washed] [plain:the dishes]?", line2: "[plain:No,] [who:he] [be:hasn’t].", vi: "Chưa, bạn ấy chưa rửa." },
        { step: 2, bad: "Yes, he has washed.", line: "[plain:Yes,] [who:he] [be:has].", vi: "Trả lời ngắn: không lặp lại động từ." },
        { step: 3, pair: ["hasn’t", "has not"], vi: "hasn’t = has not", say: "hasn’t. has not." },
        { step: 3, image: img("chore-dog"), top: "Not yet", build: [["[who:He]", "bạn ấy"], ["[be:hasn’t]", "chưa"], ["[key:walked]", "dắt đi dạo"], ["[plain:the dog].", "con chó"]], vi: "Bạn ấy chưa dắt chó đi dạo." },
        { step: 3, bad: "He hasn’t walk the dog.", line: "[who:He] [be:hasn’t] [key:walked] [plain:the dog].", vi: "Sau hasn’t vẫn là động từ phân từ: walked." },
        { step: 2, image: img("chore-plants"), ask: { q: "[be:Has] [who:Ryan] [key:watered] [plain:the plants]?", a: "[plain:Yes,] [who:he] [be:has]." }, vi: "Ryan đã tưới cây chưa?", aVi: "Rồi, bạn ấy tưới rồi." },
        { step: 3, image: img("chore-room"), ask: { q: "[be:Has] [who:Ryan] [key:tidied] [plain:his room]?", a: "[plain:No,] [who:he] [be:hasn’t]." }, vi: "Ryan đã dọn phòng chưa?", aVi: "Chưa. Bạn ấy chưa dọn phòng." },
      ] },
      builder: {
        how: "Pick a job on Ryan’s chart, then tick or cross it. Tap a line to hear the question and the answer.", howVi: "Chọn một việc trong bảng của Ryan, rồi đánh dấu đã làm hoặc chưa làm. Chạm vào câu để nghe hỏi và đáp.",
        pickers: [
          { label: "Which job?", labelVi: "Việc nào?", options: chores.map((c) => ({ label: c.label, image: c.image })) },
          { label: "Has he done it?", labelVi: "Bạn ấy làm chưa?", options: [{ label: "Yes ✓" }, { label: "No ✗" }] },
        ],
        rows: choreRows,
        legend: [["be", "has / hasn’t"], ["who", "who"], ["key", "the done-word"], ["plain", "the thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Has he walk the dog?", right: "Has he walked the dog?", tip: "After have or has, use the done-word: walked, fed, made.", tipVi: "Sau have / has dùng động từ phân từ: walked, fed, made." },
    },

    /* ---------- Lesson 4 · Phonics: ur and ir (page 83) ---------- */
    {
      id: "4", title: "ur and ir", titleVi: "Vần ur và ir", sub: "Two spellings, one sound", subVi: "Hai cách viết, cùng một âm",
      stop: img("bird"), page: 83, cols: 4, app: "Sound",
      words: [
        w("hurt", "đau, bị thương", "hurt", "The girl has hurt her arm.", "Bạn gái bị đau tay.", { tag: "ur", zoom: [50, 45, 2.2] }),
        w("Thursday", "thứ Năm", "thursday", "We have computers on Thursday.", "Thứ Năm tụi mình học máy tính.", { tag: "ur", zoom: [50, 40, 2] }),
        w("nurse", "y tá", "nurse", "The nurse helps the girl.", "Cô y tá giúp bạn gái.", { tag: "ur", zoom: [50, 35, 2.2] }),
        w("curtains", "rèm cửa", "curtains", "The curtains are purple.", "Rèm cửa màu tím.", { tag: "ur", zoom: [45, 40, 2] }),
        w("circle", "hình tròn", "circle", "Click on the red circle.", "Bấm vào hình tròn màu đỏ.", { tag: "ir", zoom: [50, 50, 2.2] }),
        w("girl", "bạn gái, cô bé", "girl", "The girl is in a purple shirt.", "Cô bé mặc áo sơ mi màu tím.", { tag: "ir", zoom: [50, 30, 2.2] }),
        w("shirt", "áo sơ mi", "shirt", "My shirt is on the chair.", "Áo sơ mi của mình ở trên ghế.", { tag: "ir", zoom: [50, 45, 2.2] }),
        w("bird", "con chim", "bird", "There’s a bird on the screen.", "Có một chú chim trên màn hình.", { tag: "ir", zoom: [50, 45, 2.4] }),
      ],
      chant: { en: "On Thursday, the girl in the purple shirt hurt her arm. The nurse drew a circle for the bird by the curtains.", vi: "Vào thứ Năm, cô bé mặc áo sơ mi tím bị đau tay. Cô y tá vẽ một hình tròn cho chú chim bên rèm cửa.",
        source: "Our own chant with the ur and ir words of Student Book page 83.", sourceVi: "Bài vè do chúng mình viết với các từ ur, ir của trang 83." },
      grammar: { title: "Hear ur and ir", titleVi: "Nghe vần ur và ir", steps: [
        { step: "Step 1 · ur", title: "h + ur + t = hurt", titleVi: "h + ur + t = hurt", formula: "h + ur + t → hurt",
          arrows: [["h … ur … t", "hurt", "ur đọc là /ɜː/, kéo dài như “ơ”."], ["n + ur + se", "nurse", "Cùng âm ur ở giữa từ."]],
          en: "ur says one long sound, like “er”.", vi: "ur đọc thành một âm dài, giống “ơ”.", images: [img("hurt"), img("nurse")],
          examples: [["ur, ur, hurt", "ur, ur, đau"], ["ur, ur, nurse", "ur, ur, y tá"], ["ur, ur, Thursday", "ur, ur, thứ Năm"]] },
        { step: "Step 2 · ir", title: "g + ir + l = girl", titleVi: "g + ir + l = girl", formula: "g + ir + l → girl",
          arrows: [["g … ir … l", "girl", "ir cũng đọc là /ɜː/."], ["b + ir + d", "bird", "Cùng một âm với ur."]],
          en: "ir says the same sound as ur.", vi: "ir đọc giống hệt ur.", images: [img("girl"), img("bird")],
          examples: [["ir, ir, girl", "ir, ir, cô bé"], ["ir, ir, bird", "ir, ir, con chim"], ["ir, ir, shirt", "ir, ir, áo sơ mi"]] },
        { step: "Step 3 · Spell it · Viết đúng", title: "Same sound, two spellings", titleVi: "Cùng âm, hai cách viết", formula: "ur · ir → the same sound",
          arrows: [["/ɜː/ in hurt", "u, r", "Nghe giống nhau → phải nhớ cách viết."], ["/ɜː/ in circle", "i, r", "circle viết i, r, không viết curcle."]],
          en: "Listen, then remember each spelling.", vi: "Nghe giống nhau, nên em nhớ cách viết của từng từ.", images: [img("curtains"), img("circle")],
          examples: [["curtains: u, r", "rèm cửa: u, r"], ["circle: i, r", "hình tròn: i, r"]] },
      ], slides: [
        { step: 1, image: img("hurt"), top: "ur", build: [["[plain:h]", "âm đầu"], ["[key:ur]", "vần ur"], ["[plain:h|key:ur|plain:t]", "đau"]], vi: "h + ur + t = hurt", say: "h. ur. hurt." },
        { step: 1, image: img("nurse"), top: "ur", build: [["[plain:n]", "âm đầu"], ["[key:ur]", "vần ur"], ["[plain:n|key:ur|plain:se]", "y tá"]], vi: "n + ur + se = nurse", say: "n. ur. nurse." },
        { step: 1, image: img("thursday"), top: "ur", line: "[plain:Th|key:ur|plain:sday]", vi: "Thursday: thứ Năm", say: "Thursday." },
        { step: 2, image: img("girl"), top: "ir", build: [["[plain:g]", "âm đầu"], ["[key:ir]", "vần ir"], ["[plain:g|key:ir|plain:l]", "cô bé"]], vi: "g + ir + l = girl", say: "g. ir. girl." },
        { step: 2, image: img("bird"), top: "ir", build: [["[plain:b]", "âm đầu"], ["[key:ir]", "vần ir"], ["[plain:b|key:ir|plain:d]", "con chim"]], vi: "b + ir + d = bird", say: "b. ir. bird." },
        { step: 2, image: img("shirt"), top: "ir", line: "[plain:sh|key:ir|plain:t]", vi: "shirt: áo sơ mi", say: "shirt." },
        { step: 3, pair: ["hurt", "shirt"], mark: "·", vi: "Cùng âm, khác cách viết: ur và ir.", say: "hurt. shirt." },
        { step: 3, bad: "curcle", line: "[plain:c|key:ir|plain:cle]", vi: "circle viết với ir.", say: "circle." },
        { step: 3, image: img("curtains"), ask: { q: "[plain:c _ _ tains:] [key:ur] [plain:or] [key:ir]?", a: "[plain:c|key:ur|plain:tains]" }, vi: "Rèm cửa viết ur hay ir?", aVi: "curtains: u, r" },
        { step: 3, image: img("circle"), ask: { q: "[plain:c _ _ cle:] [key:ur] [plain:or] [key:ir]?", a: "[plain:c|key:ir|plain:cle]" }, vi: "Hình tròn viết ur hay ir?", aVi: "circle: i, r" },
      ] },
      oops: { wrong: "gurl, burd", right: "girl, bird", tip: "They sound like ur, but they are spelled ir.", tipVi: "Nghe giống ur nhưng viết là ir." },
    },

    /* ---------- Lesson 5 · Skills: reading, sending an email (page 84) ---------- */
    {
      id: "5", title: "Sending an email", titleVi: "Gửi một email", sub: "Read how to write and send an email", subVi: "Đọc cách viết và gửi một email",
      stop: img("send-a-message"), page: 84, cols: 3, app: "Mail",
      words: [
        w("email", "thư điện tử", "email", "An email is a message on a computer.", "Email là một tin nhắn trên máy tính.", { tag: "mail" }),
        w("type the email address", "gõ địa chỉ email", "email-address", "Type the email address. Check every letter!", "Gõ địa chỉ email. Kiểm tra từng chữ cái nhé!", { tag: "mail" }),
        w("subject", "tiêu đề", "subject", "The subject says what the email is about.", "Tiêu đề cho biết email nói về điều gì.", { tag: "mail" }),
        w("attach a photo", "đính kèm ảnh", "attach-a-photo", "Holly attaches a photo of a bird.", "Holly đính kèm một tấm ảnh chim.", { tag: "mail" }),
        w("send a message", "gửi tin nhắn", "send-a-message", "Click on Send to send a message.", "Bấm Gửi để gửi tin nhắn.", { tag: "mail" }),
      ],
      reading: {
        title: "What is an email?", titleVi: "Email là gì?",
        paras: emailSteps.map((s) => ({ en: s.en, vi: s.vi, image: s.image, key: s.key, tag: s.tag })),
        letter: holly,
        source: "Our own short text for the reading on Student Book page 84 (the book’s text could not be read).",
        sourceVi: "Bài đọc ngắn do chúng mình viết cho trang 84 (chưa đọc được bài trong sách).",
      },
      grammar: { title: "How to … (instructions)", titleVi: "Cách làm … (câu hướng dẫn)", steps: [
        { step: "Step 1 · A verb first · Động từ đứng đầu", title: "Type the email address.", titleVi: "Gõ địa chỉ email.", formula: "Verb + the email address.",
          arrows: [["You type the address.", "Type the address.", "Câu hướng dẫn → bỏ you, bắt đầu bằng động từ."], ["You click on Send.", "Click on Send.", "Động từ giữ nguyên, không thêm s."]],
          en: "Instructions start with a verb.", vi: "Câu hướng dẫn bắt đầu bằng động từ.", images: [img("email-address"), img("send-a-message")],
          examples: [["Type the email address.", "Gõ địa chỉ email."], ["Attach a photo.", "Đính kèm một tấm ảnh."], ["Click on Send.", "Bấm Gửi."]] },
        { step: "Step 2 · In order · Theo thứ tự", title: "First, then, next, finally", titleVi: "Đầu tiên, sau đó, tiếp theo, cuối cùng", formula: "First, + verb … → Then, + verb … → Finally, + verb …",
          arrows: [["step 1", "First, log on.", "Bước đầu tiên → First."], ["step 2, 3", "Then, … / Next, …", "Các bước tiếp → Then, Next."], ["the last step", "Finally, click on Send.", "Bước cuối → Finally."]],
          en: "Order words tell you what to do first and last.", vi: "Từ chỉ thứ tự cho biết làm gì trước, làm gì sau.", images: [img("log-on"), img("subject")],
          examples: [["First, log on.", "Đầu tiên, đăng nhập."], ["Next, write the subject.", "Tiếp theo, viết tiêu đề."], ["Finally, click on Send.", "Cuối cùng, bấm Gửi."]] },
        { step: "Step 3 · Don’t · Đừng", title: "Don’t forget the subject!", titleVi: "Đừng quên tiêu đề!", formula: "Don’t + verb + …!",
          arrows: [["Forget the subject.", "Don’t forget the subject!", "Bảo ai đừng làm → Don’t + động từ."], ["do not", "don’t", "do + not → don’t."]],
          en: "Say Don’t + a verb to stop a mistake.", vi: "Nói Don’t + động từ để nhắc đừng làm sai.", images: [img("subject"), img("email")],
          examples: [["Don’t forget the subject!", "Đừng quên tiêu đề nhé!"], ["Don’t click on Send yet!", "Đừng bấm Gửi vội!"]] },
      ], slides: [
        { step: 1, image: img("email-address"), top: "A verb first", build: [["[key:Type]", "gõ"], ["[plain:the email address].", "địa chỉ email"]], vi: "Gõ địa chỉ email." },
        { step: 1, pair: ["You click on Send.", "Click on Send."], mark: "→", vi: "Bỏ you, bắt đầu bằng động từ.", say: "You click on Send. Click on Send." },
        { step: 1, bad: "Clicks on Send.", line: "[key:Click on] [plain:Send].", vi: "Động từ giữ nguyên, không thêm s." },
        { step: 2, image: img("log-on"), top: "First", build: [["[ask:First,]", "đầu tiên"], ["[key:log on].", "đăng nhập"]], vi: "Đầu tiên, đăng nhập." },
        { step: 2, image: img("subject"), top: "Next", build: [["[ask:Next,]", "tiếp theo"], ["[key:write]", "viết"], ["[plain:the subject].", "tiêu đề"]], vi: "Tiếp theo, viết tiêu đề." },
        { step: 2, image: img("send-a-message"), top: "Finally", build: [["[ask:Finally,]", "cuối cùng"], ["[key:click on]", "bấm vào"], ["[plain:Send].", "Gửi"]], vi: "Cuối cùng, bấm Gửi." },
        { step: 3, pair: ["don’t", "do not"], vi: "don’t = do not", say: "don’t. do not." },
        { step: 3, image: img("subject"), top: "Don’t!", build: [["[be:Don’t]", "đừng"], ["[key:forget]", "quên"], ["[plain:the subject]!", "tiêu đề"]], vi: "Đừng quên tiêu đề nhé!" },
        { step: 2, image: img("attach-a-photo"), ask: { q: "[ask:What] [be:can] [who:you] [key:attach]?", a: "[who:You] [be:can] [key:attach] [plain:a photo]." }, vi: "Em có thể đính kèm gì?", aVi: "Em có thể đính kèm một tấm ảnh." },
        { step: 2, image: img("send-a-message"), ask: { q: "[ask:What] [be:do] [who:you] [key:click on] [plain:last]?", a: "[ask:Finally,] [key:click on] [plain:Send]." }, vi: "Bước cuối em bấm vào đâu?", aVi: "Cuối cùng, bấm Gửi." },
      ] },
      oops: { wrong: "Finally, type the email address.", right: "First, type the email address.", tip: "The email address comes first. Send comes last.", tipVi: "Địa chỉ email gõ trước. Bấm Gửi sau cùng." },
    },

    /* ---------- Lesson 6 · Skills: listening, speaking, writing (page 85) ---------- */
    {
      id: "6", title: "How I use a computer", titleVi: "Mình dùng máy tính thế nào", sub: "Listen, talk and write about using a computer; nouns, verbs and adjectives", subVi: "Nghe, nói và viết về việc dùng máy tính; danh từ, động từ và tính từ",
      stop: img("use-homework"), page: 85, cols: 4, app: "Paint",
      words: [
        w("do my homework", "làm bài tập", "use-homework", "I use a computer to do my homework.", "Mình dùng máy tính để làm bài tập.", { tag: "use" }),
        w("play games", "chơi trò chơi", "use-games", "Leo uses a computer to play games.", "Leo dùng máy tính để chơi trò chơi.", { tag: "use" }),
        w("send emails", "gửi email", "use-emails", "Holly sends emails to Grandma.", "Holly gửi email cho bà.", { tag: "use" }),
        w("watch videos", "xem video", "use-videos", "Max watches videos about animals.", "Max xem video về động vật.", { tag: "use" }),
        w("listen to music", "nghe nhạc", "use-music", "We listen to music on the speakers.", "Tụi mình nghe nhạc bằng loa.", { tag: "use" }),
        w("make pictures", "vẽ tranh", "use-pictures", "Amy makes pictures on the computer.", "Amy vẽ tranh trên máy tính.", { tag: "use" }),
        w("video call", "cuộc gọi video", "use-videocall", "Ryan talks to Grandma on a video call.", "Ryan nói chuyện với bà qua cuộc gọi video.", { tag: "use" }),
      ],
      listen: users,
      writing: {
        title: "How I use a computer", titleVi: "Mình dùng máy tính thế nào",
        uses: ["do my homework", "play games", "send emails", "watch videos", "make pictures"],
        often: ["every day", "twice a week", "on Saturdays"],
        week: ["printed a picture of a bird", "sent an email to Grandma", "saved my homework on a memory stick", "searched the Internet for space facts"],
        adjectives: ["new", "old", "fast", "brilliant"],
        source: "Our own writing frame for the writing task on Student Book page 85.", sourceVi: "Khung viết do chúng mình soạn cho phần viết trang 85.",
      },
      grammar: { title: "Nouns, verbs and adjectives", titleVi: "Danh từ, động từ và tính từ", steps: [
        { step: "Step 1 · Noun · Danh từ", title: "A noun is a thing", titleVi: "Danh từ là tên một vật", formula: "a / the + noun → a computer",
          arrows: [["computer", "a computer", "Danh từ = tên người, đồ vật, nơi chốn."], ["printer", "two printers", "Nhiều → thêm s."]],
          en: "Nouns name people, things and places.", vi: "Danh từ gọi tên người, đồ vật và nơi chốn.", images: [img("printer"), img("screen")],
          examples: [["computer, printer, screen", "máy tính, máy in, màn hình"], ["I’ve got a new computer.", "Mình có một chiếc máy tính mới."]] },
        { step: "Step 2 · Verb · Động từ", title: "A verb is an action", titleVi: "Động từ là hành động", formula: "I + verb + … → I type emails.",
          arrows: [["type", "I type emails.", "Động từ = việc mình làm."], ["print", "I’ve printed it.", "Động từ đổi dạng theo câu."], ["to + verb", "I use it to play games.", "Nói mục đích → to + động từ."]],
          en: "Verbs say what you do.", vi: "Động từ nói việc em làm.", images: [img("use-games"), img("use-emails")],
          examples: [["type, click, print, play", "gõ, bấm, in, chơi"], ["I use a computer to play games.", "Mình dùng máy tính để chơi trò chơi."]] },
        { step: "Step 3 · Adjective · Tính từ", title: "An adjective describes", titleVi: "Tính từ để miêu tả", formula: "adjective + noun → a new printer",
          arrows: [["printer", "a new printer", "Tính từ đứng trước danh từ."], ["The printer is …", "The printer is fast.", "Hoặc đứng sau is."]],
          en: "Adjectives tell you more about a noun.", vi: "Tính từ cho biết thêm về danh từ.", images: [img("use-pictures"), img("use-videos")],
          examples: [["new, old, fast, brilliant", "mới, cũ, nhanh, tuyệt vời"], ["My computer is old, but it’s fast.", "Máy tính của mình cũ nhưng chạy nhanh."]] },
      ], slides: [
        { step: 1, image: img("printer"), top: "Noun", line: "[plain:a] [key:printer]", vi: "Danh từ: tên một đồ vật.", say: "a printer." },
        { step: 1, pair: ["printer", "printers"], mark: "→", vi: "Nhiều → thêm s.", say: "printer. printers." },
        { step: 2, image: img("use-emails"), top: "Verb", build: [["[who:I]", "mình"], ["[key:send]", "gửi"], ["[plain:emails].", "email"]], vi: "Mình gửi email." },
        { step: 2, image: img("use-games"), top: "to + verb", build: [["[who:I]", "mình"], ["[key:use]", "dùng"], ["[plain:a computer]", "máy tính"], ["[be:to] [key:play] [plain:games].", "để chơi trò chơi"]], vi: "Mình dùng máy tính để chơi trò chơi." },
        { step: 2, bad: "I use a computer for play games.", line: "[who:I] [key:use] [plain:a computer] [be:to] [key:play] [plain:games].", vi: "Nói mục đích → to + động từ." },
        { step: 3, image: img("use-pictures"), top: "Adjective", build: [["[plain:a]", "một"], ["[ask:brilliant]", "tuyệt vời"], ["[key:picture]", "bức tranh"]], vi: "một bức tranh tuyệt vời" },
        { step: 3, bad: "a printer new", line: "[plain:a] [ask:new] [key:printer]", vi: "Tính từ đứng trước danh từ." },
        { step: 2, image: img("use-videos"), ask: { q: "[plain:Max watches videos.] [ask:Which word] [be:is] [who:the verb]?", a: "[key:watches]" }, vi: "Từ nào là động từ?", aVi: "watches (xem)" },
        { step: 3, image: img("screen"), ask: { q: "[plain:The screen is big.] [ask:Which word] [be:is] [who:the adjective]?", a: "[ask:big]" }, vi: "Từ nào là tính từ?", aVi: "big (to)" },
      ] },
      oops: { wrong: "I use a computer for send emails.", right: "I use a computer to send emails.", tip: "Say why with to + a verb.", tipVi: "Nói mục đích với to + động từ." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "printer", options: ["printer", "screen", "speakers"], image: "assets/img/printer.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "mouse", options: ["mouse", "memory stick", "printer"], image: "assets/img/mouse.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "speakers", options: ["speakers", "screen", "mouse"], image: "assets/img/speakers.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "memory stick", options: ["memory stick", "mouse", "speakers"], image: "assets/img/memory-stick.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "You look at the ___ to see the pictures.", answer: "screen", options: ["screen", "speakers", "mouse"], image: "assets/img/screen.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Look at the picture. What is she doing?", answer: "searching the Internet", options: ["searching the Internet", "saving a document", "logging on"], image: "assets/img/search-the-internet.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "Type your name to ___.", answer: "log on", options: ["log on", "print", "click"], image: "assets/img/log-on.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Save the document ___ your memory stick.", answer: "on", options: ["on", "at", "for"], image: "assets/img/save-a-document.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What is Holly looking for on the Internet?", passage: "Holly: I’m searching the Internet for pictures of birds. Max: Click on that one! It’s brilliant!", answer: "pictures of birds", options: ["pictures of birds", "pictures of cats", "some music"], hint: "Read what Holly says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What does Max want to do?", passage: "Holly: Now I’ll save the document on my memory stick. Max: Can I play some music on the speakers?", answer: "play some music", options: ["play some music", "print a photo", "feed the birds"], hint: "Read what Max says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Why isn’t the printer working?", passage: "Holly: Oh no! The printer isn’t working! Dad: Look! There isn’t any paper in it.", answer: "There isn’t any paper.", options: ["There isn’t any paper.", "There isn’t a mouse.", "It’s very old."], hint: "Read what Dad says." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "What has Max printed?", passage: "Holly: Hooray! I’ve printed my homework! Max: And I’ve printed a picture of a fat cat!", answer: "a picture of a fat cat", options: ["a picture of a fat cat", "his homework", "a bird"] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "Dad, can I ___ the computer? (use)", answer: "use", accept: ["use"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I’ve printed my homework!", words: ["I’ve", "printed", "my", "homework!"] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I ___ printed my homework.", answer: "have", options: ["have", "has", "am"], image: "assets/img/pp-printed.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "She ___ saved the document.", answer: "has", options: ["has", "have", "is"], image: "assets/img/pp-saved.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "We’ve ___ our homework.", answer: "finished", options: ["finished", "finish", "finishing"], image: "assets/img/pp-finished.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "They’ve ___ their homework.", answer: "done", options: ["done", "do", "doing"], image: "assets/img/pp-done.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "He’s ___ the books on the shelves.", answer: "put", options: ["put", "putted", "puts"], image: "assets/img/pp-put.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "I have → ___", answer: "I’ve", options: ["I’ve", "I’s", "I’m"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "save → ___", answer: "saved", options: ["saved", "saveed", "saves"] },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "tidy → ___", answer: "tidied", options: ["tidied", "tidyed", "tided"] },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Max has finished his homework.", options: ["Max has finished his homework.", "Max have finished his homework.", "Max has finish his homework."], hint: "Max → has", image: "assets/img/pp-finished.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "“He’s logged on.” What does ’s mean here?", answer: "has", options: ["has", "is", "his"], image: "assets/img/pp-logged.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Holly ___ printed a picture. (have / has)", answer: "has", accept: ["has"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "I’ve ___ the document. (save)", answer: "saved", accept: ["saved"] },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We have finished our homework.", words: ["We", "have", "finished", "our", "homework."] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She has saved the document.", words: ["She", "has", "saved", "the", "document."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "___ you seen my new speakers?", answer: "Have", options: ["Have", "Has", "Do"], image: "assets/img/speakers.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "___ Ryan fed the cat?", answer: "Has", options: ["Has", "Have", "Is"], image: "assets/img/chore-cat.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Have you done your homework? Yes, I ___.", answer: "have", options: ["have", "has", "do"] },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Has Ryan washed the dishes? No, he ___.", answer: "hasn’t", options: ["hasn’t", "haven’t", "isn’t"], image: "assets/img/chore-dishes.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Has Ryan made his bed?", passage: "Ryan has made his bed, fed the cat and watered the plants. He hasn’t tidied his room, washed the dishes or walked the dog.", answer: "Yes, he has.", options: ["Yes, he has.", "No, he hasn’t.", "Yes, he does."], hint: "Find the word bed." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Has Ryan walked the dog?", passage: "Ryan has made his bed, fed the cat and watered the plants. He hasn’t tidied his room, washed the dishes or walked the dog.", answer: "No, he hasn’t.", options: ["No, he hasn’t.", "Yes, he has.", "No, he isn’t."], hint: "Find the word dog." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "He hasn’t ___ his room.", answer: "tidied", options: ["tidied", "tidy", "tidying"], image: "assets/img/chore-room.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "has not → ___", answer: "hasn’t", options: ["hasn’t", "haven’t", "isn’t"] },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "What has Ryan done?", passage: "Ryan has made his bed, fed the cat and watered the plants. He hasn’t tidied his room, washed the dishes or walked the dog.", answer: "He has watered the plants.", options: ["He has watered the plants.", "He has washed the dishes.", "He has tidied his room."], hint: "Read the first sentence." },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Has he walked the dog?", options: ["Has he walked the dog?", "Has he walk the dog?", "Have he walked the dog?"], image: "assets/img/chore-dog.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "I’ve put the books on the shelves.", options: ["I’ve put the books on the shelves.", "I’ve putted the books on the shelves.", "I’ve putting the books on the shelves."], hint: "put → put", image: "assets/img/pp-put.webp" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "I ___ printed the document. (have not)", answer: "haven’t", accept: ["haven’t", "have not"] },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "Has she done her homework? Yes, she ___.", answer: "has", accept: ["has"] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Have you seen my new speakers?", words: ["Have", "you", "seen", "my", "new", "speakers?"] },
    { id: "l3-15", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "He hasn’t walked the dog.", words: ["He", "hasn’t", "walked", "the", "dog."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which letters?  g _ _ l", answer: "ir", options: ["ir", "ur"], image: "assets/img/girl.webp", speak: "girl" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which letters?  n _ _ se", answer: "ur", options: ["ur", "ir"], image: "assets/img/nurse.webp", speak: "nurse" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which letters?  b _ _ d", answer: "ir", options: ["ir", "ur"], image: "assets/img/bird.webp", speak: "bird" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which letters?  h _ _ t", answer: "ur", options: ["ur", "ir"], image: "assets/img/hurt.webp", speak: "hurt" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "curtains", options: ["curtains", "circle", "shirt"], image: "assets/img/curtains.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "shirt", options: ["shirt", "girl", "nurse"], image: "assets/img/shirt.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "Thursday", options: ["Thursday", "Thirsday", "Thersday"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "circle", options: ["circle", "curcle", "sircle"] },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which word has the same sound as girl?", answer: "nurse", options: ["nurse", "hat", "train"], hint: "ir = ur", image: "assets/img/girl.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "bird", options: ["bird", "burd", "berd"], image: "assets/img/bird.webp" },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "I’m wearing a new white ___. (áo sơ mi)", answer: "shirt", image: "assets/img/shirt.webp", accept: ["shirt"], hint: "It has ir." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "It’s dark in here. Open the ___. (rèm cửa)", answer: "curtains", image: "assets/img/curtains.webp", accept: ["curtains"], hint: "It has ur." },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The girl has hurt her arm.", words: ["The", "girl", "has", "hurt", "her", "arm."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "An email is a ___ on a computer.", answer: "message", options: ["message", "printer", "mouse"], image: "assets/img/email.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What do you do first?", passage: "First, log on and click on New message. Then, type the email address. Check every letter! Next, write the subject. It says what the email is about.", answer: "log on and click on New message", options: ["log on and click on New message", "click on Send", "attach a photo"], hint: "Find the word First." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What do you do last?", passage: "Next, write the subject. It says what the email is about. Type your message. You can attach a photo, too. Finally, click on Send. Your message goes to your friend in a second!", answer: "click on Send", options: ["click on Send", "type the email address", "write the subject"], hint: "Finally = last" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "The ___ says what the email is about.", passage: "Next, write the subject. It says what the email is about.", answer: "subject", options: ["subject", "address", "photo"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Look at the picture. What is she doing?", answer: "attaching a photo", options: ["attaching a photo", "typing the email address", "printing a photo"], image: "assets/img/attach-a-photo.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Who is Holly’s email to?", passage: "To: Grandma. Subject: My bird homework. Hi Grandma, I’ve finished my homework about birds. I’ve printed it, and I’ve attached a photo of a robin in our garden. Love, Holly", answer: "Grandma", options: ["Grandma", "Max", "Dad"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What has Holly attached?", passage: "To: Grandma. Subject: My bird homework. Hi Grandma, I’ve finished my homework about birds. I’ve printed it, and I’ve attached a photo of a robin in our garden. Love, Holly", answer: "a photo of a robin", options: ["a photo of a robin", "a picture of a cat", "her homework"], hint: "I’ve attached …" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "What must you check?", passage: "Then, type the email address. Check every letter!", answer: "every letter of the address", options: ["every letter of the address", "the printer", "the speakers"], hint: "Read the second sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "What is Holly’s email about?", passage: "To: Grandma. Subject: My bird homework. Hi Grandma, I’ve finished my homework about birds. I’ve printed it, and I’ve attached a photo of a robin in our garden. Love, Holly", answer: "her bird homework", options: ["her bird homework", "her cat", "her new printer"], hint: "Read the subject." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "___ forget the subject!", answer: "Don’t", options: ["Don’t", "Not", "No"] },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "___, click on Send.", answer: "Finally", options: ["Finally", "First", "Then"], hint: "It is the last step." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "___ the email address. (type)", answer: "Type", accept: ["Type", "type"] },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "First, type the email address.", words: ["First,", "type", "the", "email", "address."] },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Don’t forget the subject!", words: ["Don’t", "forget", "the", "subject!"] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What does Amy use a computer for?", passage: "Amy uses a computer to make pictures. She uses it every day. This week she has made a picture of her cat.", answer: "to make pictures", options: ["to make pictures", "to play games", "to watch videos"] },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "When does Leo play games?", passage: "Leo uses a computer to play games on Saturdays. This week he has played a new space game.", answer: "on Saturdays", options: ["on Saturdays", "every day", "twice a week"] },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What has Max watched this week?", passage: "Max uses a computer to watch videos twice a week. This week he has watched a video about sharks.", answer: "a video about sharks", options: ["a video about sharks", "a video about cats", "a space movie"] },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Who does Ryan talk to on a video call?", passage: "Ryan uses a computer to talk to Grandma on a video call every Sunday. This week he has told Grandma about his new dog.", answer: "Grandma", options: ["Grandma", "Dad", "Leo"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Which word is a noun?", answer: "printer", options: ["printer", "type", "fast"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Which word is a verb?", answer: "click", options: ["click", "screen", "new"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Which word is an adjective?", answer: "brilliant", options: ["brilliant", "mouse", "send"] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "I use a computer ___ send emails.", answer: "to", options: ["to", "for", "and"], image: "assets/img/use-emails.webp" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "“We have a new printer.” Which word tells you about the printer?", answer: "new", options: ["new", "have", "we"], hint: "an adjective" },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "a new printer", options: ["a new printer", "a printer new", "new a printer"], image: "assets/img/printer.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Look at the picture. What is he doing?", answer: "listening to music", options: ["listening to music", "playing games", "making pictures"], image: "assets/img/use-music.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Leo uses a computer to ___ games. (play)", answer: "play", accept: ["play"] },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I use a computer to do my homework.", words: ["I", "use", "a", "computer", "to", "do", "my", "homework."] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Have you saved the document? Yes, I ___.", answer: "have", options: ["have", "has", "am"], image: "assets/img/save-a-document.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "Which word has the same sound as bird?", answer: "nurse", options: ["nurse", "boat", "cat"] },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "She ___ printed the email.", answer: "hasn’t", options: ["hasn’t", "haven’t", "don’t"], image: "assets/img/printer.webp" },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "Type the address. ___, write the subject.", answer: "Next", options: ["Next", "First", "Don’t"], image: "assets/img/subject.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "I’m ___ the Internet.", answer: "searching", options: ["searching", "search", "searched"], image: "assets/img/search-the-internet.webp" },
    { id: "mix-06", lesson: "mix", mode: "tf", prompt: "True or False: “He’s put the books on the shelves.” is right.", answer: "True", image: "assets/img/pp-put.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit10-homework-desktop", title: "Homework Desktop", titleWords: ["Homework", "Desktop"], course: "Family and Friends 4 · Unit 10", unit: "I’ve printed my homework",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a home computer desktop: log on, open an app per lesson, and finish by printing the homework sheet by sheet",
      navigation: "browser tabs with app icons; a loading bar fills per tab as its words are tapped, then shows a Saved tick; extra tabs lead to the print queue, the search box and the games folder",
      signature: "words as desktop file icons that get a Saved stamp once heard; grammar as a word-processor document whose step-by-step slides come out of a printer slot, with a stack of printed pages for progress; builders as a document window and a checklist app; a big review where each right answer prints one page of the homework",
      fonts: ["Tektur", "Inter", "Space Mono"],
      palette: ["#111807", "#8df27a", "#b5179e", "#ffd23f", "#3651c9", "#f3f1e7"],
      motifs: ["printer ink CMYK dots", "app windows with title bars", "file icons", "progress bars", "printer paper with tractor holes", "circuit-board lines"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Holly and Max at the family computer in a cosy study, the printer beside them pushing out a page with a bird picture", line: "Help Holly finish her homework on the computer and print it.", lineVi: "Giúp Holly làm xong bài tập trên máy tính và in ra.", start: "Log on", focus: "62% 50%" },
    guide: { name: "Holly", image: img("holly"), alt: "Holly holding a printed page and waving", hello: "Hi, I’m Holly! Help me print all my homework pages.", helloVi: "Chào em, mình là Holly! Giúp mình in hết các trang bài tập nhé." },
    chores, users, emailSteps,
    lessons,
    final: {
      intro: "Answer a question to print each page of Holly’s homework.", introVi: "Trả lời câu hỏi để in từng trang bài tập của Holly.",
      stop: img("print-room"),
      summary: [
        { lesson: "Computers", lessonVi: "Máy tính", cue: "Dad, can I use the computer?", cueVi: "Bố ơi, con dùng máy tính được không?", reply: "Hooray! I’ve printed my homework!", replyVi: "Hoan hô! Mình in xong bài tập rồi!", key: "printer · screen · mouse", keyVi: "máy in · màn hình · chuột" },
        { lesson: "I have done it!", lessonVi: "Mình đã làm xong!", cue: "What has she done?", cueVi: "Bạn ấy đã làm gì?", reply: "She’s saved the document.", replyVi: "Bạn ấy đã lưu tài liệu.", key: "have / has + done-word", keyVi: "have / has + động từ phân từ" },
        { lesson: "Have you …?", lessonVi: "Bạn đã … chưa?", cue: "Has Ryan walked the dog?", cueVi: "Ryan đã dắt chó đi dạo chưa?", reply: "No, he hasn’t.", replyVi: "Chưa, bạn ấy chưa dắt.", key: "Have …? · haven’t · hasn’t", keyVi: "câu hỏi và phủ định" },
        { lesson: "ur and ir", lessonVi: "Vần ur và ir", cue: "hurt, nurse, girl, bird", cueVi: "đau, y tá, cô bé, con chim", reply: "The girl in the purple shirt hurt her arm.", replyVi: "Cô bé mặc áo sơ mi tím bị đau tay.", key: "ur · ir", keyVi: "cùng âm, hai cách viết" },
        { lesson: "Sending an email", lessonVi: "Gửi một email", cue: "What do you do first?", cueVi: "Đầu tiên em làm gì?", reply: "First, type the email address.", replyVi: "Đầu tiên, gõ địa chỉ email.", key: "First · Next · Finally", keyVi: "đầu tiên · tiếp theo · cuối cùng" },
        { lesson: "How I use a computer", lessonVi: "Mình dùng máy tính thế nào", cue: "What do you use a computer for?", cueVi: "Em dùng máy tính để làm gì?", reply: "I use a computer to do my homework.", replyVi: "Mình dùng máy tính để làm bài tập.", key: "noun · verb · adjective", keyVi: "danh từ · động từ · tính từ" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "printer",
      items: [
        { word: "printer", vi: "máy in", image: img("printer") },
        { word: "screen", vi: "màn hình", image: img("screen") },
        { word: "mouse", vi: "chuột máy tính", image: img("mouse") },
        { word: "speakers", vi: "loa", image: img("speakers") },
        { word: "memory stick", vi: "thẻ nhớ USB", image: img("memory-stick") },
        { word: "email", vi: "thư điện tử", image: img("email") },
        { word: "attach a photo", vi: "đính kèm ảnh", image: img("attach-a-photo") },
        { word: "nurse", vi: "y tá", image: img("nurse") },
        { word: "bird", vi: "con chim", image: img("bird") },
        { word: "shirt", vi: "áo sơ mi", image: img("shirt") },
        { word: "feed the cat", vi: "cho mèo ăn", image: img("chore-cat") },
        { word: "play games", vi: "chơi trò chơi", image: img("use-games") },
      ],
      board: "{n} of {total} pages printed", boardVi: "Đã in {n}/{total} trang",
      got: "Yes! The {word} page is printed.", gotVi: "Đúng rồi! Đã in trang {vi}.",
      all: "Every page is printed. Holly’s homework is ready!", allVi: "Đã in hết các trang. Bài tập của Holly xong rồi!",
      again: "Empty the tray and print again", againVi: "Dọn khay giấy và in lại",
      how: "Answer to print the next page.",
      cheerAll: "I’ve printed my homework!", cheerSome: "Keep printing!",
    },
    questions: QUESTIONS,
  };
})();
