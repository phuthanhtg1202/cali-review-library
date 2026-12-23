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

  /* ---------- questions ---------- */
  const Q = [];
  const add = (lesson, mode, prompt, answer, more = {}) => Q.push({ id: `l${lesson}-${String(Q.filter((q) => q.lesson === lesson).length + 1).padStart(2, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => add(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => add(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, accept, more) => add(l, "blank", prompt, answer, { accept, ...more });
  const scr = (l, answer, more) => add(l, "scramble", "Put the words in order.", answer, { words: answer.split(" "), ...more });

  // Lesson 1
  mc("1", "What’s this?", "printer", ["printer", "screen", "speakers"], { image: img("printer") });
  mc("1", "What’s this?", "mouse", ["mouse", "memory stick", "printer"], { image: img("mouse") });
  mc("1", "What’s this?", "speakers", ["speakers", "screen", "mouse"], { image: img("speakers") });
  mc("1", "What’s this?", "memory stick", ["memory stick", "mouse", "speakers"], { image: img("memory-stick") });
  mc("1", "You look at the ___ to see the pictures.", "screen", ["screen", "speakers", "mouse"], { image: img("screen") });
  mc("1", "Look at the picture. What is she doing?", "searching the Internet", ["searching the Internet", "saving a document", "logging on"], { image: img("search-the-internet") });
  mc("1", "Type your name to ___.", "log on", ["log on", "print", "click"], { image: img("log-on") });
  mc("1", "Save the document ___ your memory stick.", "on", ["on", "at", "for"], { image: img("save-a-document") });
  tf("1", "Holly is searching the Internet for pictures of cats.", false, { hint: "She’s looking for pictures of birds.", image: img("story-2") });
  tf("1", "Max plays music on the speakers.", true, { image: img("story-3") });
  tf("1", "The printer isn’t working because there isn’t any paper.", true, { image: img("story-4") });
  mc("1", "What has Max printed?", "a picture of a fat cat", ["a picture of a fat cat", "his homework", "a bird"], { image: img("story-5") });
  blank("1", "Dad, can I ___ the computer? (use)", "use", ["use"]);
  scr("1", "I’ve printed my homework!");

  // Lesson 2
  mc("2", "I ___ printed my homework.", "have", ["have", "has", "am"], { image: img("pp-printed") });
  mc("2", "She ___ saved the document.", "has", ["has", "have", "is"], { image: img("pp-saved") });
  mc("2", "We’ve ___ our homework.", "finished", ["finished", "finish", "finishing"], { image: img("pp-finished") });
  mc("2", "They’ve ___ their homework.", "done", ["done", "do", "doing"], { image: img("pp-done") });
  mc("2", "He’s ___ the books on the shelves.", "put", ["put", "putted", "puts"], { image: img("pp-put") });
  mc("2", "I have → ___", "I’ve", ["I’ve", "I’s", "I’m"]);
  mc("2", "save → ___", "saved", ["saved", "saveed", "saves"]);
  mc("2", "tidy → ___", "tidied", ["tidied", "tidyed", "tided"]);
  tf("2", "“Max have finished his homework.” is right.", false, { hint: "Max is one person: has." });
  tf("2", "“He’s logged on.” means “He has logged on.”", true, { image: img("pp-logged") });
  blank("2", "Holly ___ printed a picture. (have / has)", "has", ["has"]);
  blank("2", "I’ve ___ the document. (save)", "saved", ["saved"]);
  scr("2", "We have finished our homework.");
  scr("2", "She has saved the document.");

  // Lesson 3
  mc("3", "___ you seen my new speakers?", "Have", ["Have", "Has", "Do"], { image: img("speakers") });
  mc("3", "___ Ryan fed the cat?", "Has", ["Has", "Have", "Is"], { image: img("chore-cat") });
  mc("3", "Have you done your homework? Yes, I ___.", "have", ["have", "has", "do"]);
  mc("3", "Has Ryan washed the dishes? No, he ___.", "hasn’t", ["hasn’t", "haven’t", "isn’t"], { image: img("chore-dishes") });
  mc("3", "Look at Ryan’s chart. Has he made his bed?", "Yes, he has.", ["Yes, he has.", "No, he hasn’t.", "Yes, he does."], { image: img("chore-bed") });
  mc("3", "Look at Ryan’s chart. Has he walked the dog?", "No, he hasn’t.", ["No, he hasn’t.", "Yes, he has.", "No, he isn’t."], { image: img("chore-dog") });
  mc("3", "He hasn’t ___ his room.", "tidied", ["tidied", "tidy", "tidying"], { image: img("chore-room") });
  mc("3", "has not → ___", "hasn’t", ["hasn’t", "haven’t", "isn’t"]);
  tf("3", "Ryan has watered the plants.", true, { image: img("chore-plants") });
  tf("3", "“Has he walk the dog?” is right.", false, { hint: "Use the done-word: walked." });
  tf("3", "The song on page 82 is called “I’ve really tried!”", true);
  blank("3", "I ___ printed the document. (have not)", "haven’t", ["haven’t", "have not"]);
  blank("3", "Has she done her homework? Yes, she ___.", "has", ["has"]);
  scr("3", "Have you seen my new speakers?");
  scr("3", "He hasn’t walked the dog.");

  // Lesson 4
  mc("4", "Which letters?  g _ _ l", "ir", ["ir", "ur"], { image: img("girl"), speak: "girl" });
  mc("4", "Which letters?  n _ _ se", "ur", ["ur", "ir"], { image: img("nurse"), speak: "nurse" });
  mc("4", "Which letters?  b _ _ d", "ir", ["ir", "ur"], { image: img("bird"), speak: "bird" });
  mc("4", "Which letters?  h _ _ t", "ur", ["ur", "ir"], { image: img("hurt"), speak: "hurt" });
  mc("4", "What’s this?", "curtains", ["curtains", "circle", "shirt"], { image: img("curtains") });
  mc("4", "What’s this?", "shirt", ["shirt", "girl", "nurse"], { image: img("shirt") });
  mc("4", "Which word is spelled right?", "Thursday", ["Thursday", "Thirsday", "Thersday"]);
  mc("4", "Which word is spelled right?", "circle", ["circle", "curcle", "sircle"]);
  tf("4", "nurse and girl have the same sound.", true);
  tf("4", "bird is spelled with ur.", false, { hint: "b, i, r, d: bird." });
  blank("4", "sh___t (you wear it)", "ir", ["ir", "shirt"], { image: img("shirt") });
  blank("4", "c___tains (at the window)", "ur", ["ur", "curtains"], { image: img("curtains") });
  scr("4", "The girl has hurt her arm.");

  // Lesson 5
  mc("5", "An email is a ___ on a computer.", "message", ["message", "printer", "mouse"], { image: img("email") });
  mc("5", "What do you do first?", "Log on and click on New message.", ["Log on and click on New message.", "Click on Send.", "Attach a photo."], { image: img("log-on") });
  mc("5", "What do you do last?", "Click on Send.", ["Click on Send.", "Type the email address.", "Write the subject."], { image: img("send-a-message") });
  mc("5", "The ___ says what the email is about.", "subject", ["subject", "address", "photo"], { image: img("subject") });
  mc("5", "Look at the picture. What is she doing?", "attaching a photo", ["attaching a photo", "typing the email address", "printing a photo"], { image: img("attach-a-photo") });
  mc("5", "Who is Holly’s email to?", "Grandma", ["Grandma", "Max", "Dad"], { image: img("email") });
  mc("5", "What has Holly attached?", "a photo of a robin", ["a photo of a robin", "a picture of a cat", "her homework"]);
  tf("5", "You type the email address after you click on Send.", false, { hint: "First the address. Send comes last." });
  tf("5", "Holly’s subject is “My bird homework”.", true);
  mc("5", "___ forget the subject!", "Don’t", ["Don’t", "Not", "No"]);
  mc("5", "___, click on Send.", "Finally", ["Finally", "First", "Then"], { hint: "It is the last step." });
  blank("5", "___ the email address. (type)", "Type", ["Type", "type"]);
  scr("5", "First, type the email address.");
  scr("5", "Don’t forget the subject!");

  // Lesson 6
  mc("6", "What does Amy use a computer for?", "to make pictures", ["to make pictures", "to play games", "to watch videos"], { image: img("amy") });
  mc("6", "When does Leo play games?", "on Saturdays", ["on Saturdays", "every day", "twice a week"], { image: img("leo") });
  mc("6", "What has Max watched this week?", "a video about sharks", ["a video about sharks", "a space game", "a picture of a cat"], { image: img("max") });
  mc("6", "Who does Ryan talk to on a video call?", "Grandma", ["Grandma", "Dad", "Leo"], { image: img("ryan") });
  mc("6", "Which word is a noun?", "printer", ["printer", "type", "fast"]);
  mc("6", "Which word is a verb?", "click", ["click", "screen", "new"]);
  mc("6", "Which word is an adjective?", "brilliant", ["brilliant", "mouse", "send"]);
  mc("6", "I use a computer ___ send emails.", "to", ["to", "for", "and"], { image: img("use-emails") });
  tf("6", "In “a new printer”, new is an adjective.", true);
  tf("6", "“a printer new” is right.", false, { hint: "The adjective goes before the noun: a new printer." });
  mc("6", "Look at the picture. What is he doing?", "listening to music", ["listening to music", "playing games", "making pictures"], { image: img("use-music") });
  blank("6", "Leo uses a computer to ___ games. (play)", "play", ["play"]);
  scr("6", "I use a computer to do my homework.");

  // mixed
  const mix = (mode, prompt, answer, more) => Q.push({ id: `mix-${String(Q.filter((q) => q.lesson === "mix").length + 1).padStart(2, "0")}`, lesson: "mix", mode, prompt, answer, ...more });
  mix("mc", "Have you saved the document? Yes, I ___.", "have", { options: ["have", "has", "am"], image: img("save-a-document") });
  mix("mc", "Which word has the same sound as bird?", "nurse", { options: ["nurse", "boat", "cat"] });
  mix("mc", "She ___ printed the email.", "hasn’t", { options: ["hasn’t", "haven’t", "don’t"], image: img("printer") });
  mix("mc", "Type the address. ___, write the subject.", "Next", { options: ["Next", "First", "Don’t"], image: img("subject") });
  mix("mc", "I’m ___ the Internet.", "searching", { options: ["searching", "search", "searched"], image: img("search-the-internet") });
  mix("tf", "True or False: “He’s put the books on the shelves.” is right.", "True", { image: img("pp-put") });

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
    questions: Q,
  };
})();
