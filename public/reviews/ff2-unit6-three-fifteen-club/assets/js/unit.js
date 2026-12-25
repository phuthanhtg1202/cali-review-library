/* The 3:15 Club, Family and Friends 2 Unit 6 "Let's play after school!".
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/clubhouse.js and present.js.
   Pictures: made from the prompts in ART-PROMPTS.md (same file names).
   The story, chants and the four club accounts are written for this review; they use the unit's words and patterns,
   not the book's text. The song is the book's (page 50): only the words to listen for are listed. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => Object.assign({ word, vi, image: img(image), model, modelVi }, extra);

  /* the unit's after-school activities: [id, words after "I", Vietnamese, he/she form] */
  const ACT = {
    "help-mom": ["help my mom", "giúp mẹ", "helps her mom"],
    homework: ["do my homework", "làm bài tập về nhà", "does her homework"],
    grandma: ["visit my grandma", "thăm bà", "visits her grandma"],
    swimming: ["go swimming", "đi bơi", "goes swimming"],
    "music-lesson": ["have a music lesson", "học nhạc", "has a music lesson"],
    "watch-tv": ["watch TV", "xem TV", "watches TV"],
    "listen-music": ["listen to music", "nghe nhạc", "listens to music"],
    "play-friends": ["play with friends", "chơi với bạn", "plays with friends"],
    "read-book": ["read a book", "đọc sách", "reads a book"],
    "write-email": ["write an email", "viết thư điện tử", "writes an email"],
  };
  const SIX = ["help-mom", "homework", "grandma", "swimming", "music-lesson", "watch-tv"];

  /* ---------- lesson 2: I do / I don't, one line for every activity ---------- */
  const sayRows = [];
  SIX.forEach((id, i) => ["do", "don't"].forEach((way, j) => {
    const [en, viText] = ACT[id];
    sayRows.push({
      pick: [i, j], image: img(id),
      q: j ? `[who:I] [be:don’t] [key:${en}].` : `[who:I] [key:${en}].`,
      qVi: j ? `Mình không ${viText}.` : `Mình ${viText}.`,
    });
  }));

  /* ---------- lesson 5: what does each friend do? ---------- */
  const KIDS = [
    ["Nina", "read-nina", "she", "does her homework and draws pictures", "làm bài tập rồi vẽ tranh"],
    ["Kai", "read-kai", "he", "plays soccer and rides his bike", "chơi bóng đá và đi xe đạp"],
    ["Zoe", "read-zoe", "she", "helps her dad and writes stories", "giúp bố và viết truyện"],
    ["Theo", "read-theo", "he", "goes swimming and plays tennis", "đi bơi và chơi quần vợt"],
  ];
  const whatRows = KIDS.map(([name, pic, he, does, viDoes], i) => {
    const He = he === "he" ? "He" : "She";
    return {
      pick: [i], image: img(pic),
      q: `[ask:What] [be:does] [who:${name}] [key:do]?`, qVi: `${name} làm gì?`,
      a: `[who:${He}] [key:${does}].`, aVi: `${name} ${viDoes}.`,
    };
  });

  /* ---------- lesson 6: what do you do after school? ---------- */
  const DOES = ["read-book", "watch-tv", "swimming", "write-email", "play-friends", "homework"];
  const youRows = [];
  DOES.forEach((id, i) => ["I do", "I don’t"].forEach((way, j) => {
    const [en, viText] = ACT[id];
    youRows.push({
      pick: [i, j], image: img(id),
      q: `[ask:What] [be:do] [who:you] [key:do] [plain:after school]?`, qVi: "Sau giờ học bạn làm gì?",
      a: j ? `[who:I] [be:don’t] [key:${en}].` : `[who:I] [key:${en}].`, aVi: j ? `Mình không ${viText}.` : `Mình ${viText}.`,
    });
  }));

  /* ---------- lessons ---------- */
  const lessons = [
    {
      id: "1", title: "After school", titleVi: "Sau giờ học", sub: "Six things to do and a story", subVi: "Sáu việc làm và một câu chuyện", page: "48", cols: 3, stop: img("play-friends"),
      words: [
        w("help my mom", "giúp mẹ", "help-mom", "I help my mom.", "Mình giúp mẹ."),
        w("do my homework", "làm bài tập về nhà", "homework", "I do my homework.", "Mình làm bài tập về nhà."),
        w("visit my grandma", "thăm bà", "grandma", "I visit my grandma.", "Mình thăm bà."),
        w("go swimming", "đi bơi", "swimming", "I go swimming.", "Mình đi bơi."),
        w("have a music lesson", "học nhạc", "music-lesson", "I have a music lesson on Monday.", "Thứ Hai mình học nhạc."),
        w("watch TV", "xem TV", "watch-tv", "I watch TV.", "Mình xem TV."),
      ],
      grammar: { kind: "talk", title: "Can you play after school?", titleVi: "Tan học bạn chơi được không?", steps: [
        { title: "Ask a friend to play", titleVi: "Rủ bạn chơi", formula: "Can you play after school on + day?", en: "Use on before a day.", vi: "Trước tên thứ trong tuần dùng on.", image: img("play-friends"),
          examples: [["Can you play after school on Monday?", "Thứ Hai tan học bạn chơi được không?"], ["Can you play after school on Friday?", "Thứ Sáu tan học bạn chơi được không?"]] },
        { title: "Say yes", titleVi: "Đồng ý", formula: "Yes, I can.", en: "Say yes when you are free.", vi: "Rảnh thì nói Yes, I can.", image: img("play-friends"),
          examples: [["Yes, I can. Let’s play!", "Được. Mình chơi thôi!"]] },
        { title: "Say sorry, no", titleVi: "Xin lỗi, không được", formula: "Sorry, no. I + activity + every + day.", en: "Say why you are busy.", vi: "Nói lý do mình bận.", image: img("music-lesson"),
          examples: [["Sorry, no. I have a music lesson every Monday.", "Xin lỗi, không được. Thứ Hai nào mình cũng học nhạc."], ["Sorry, no. I go swimming every Thursday.", "Xin lỗi, không được. Thứ Năm nào mình cũng đi bơi."]] },
      ], slides: [
        { step: 1, image: img("play-friends"), top: "Ask", build: [["[be:Can] [who:you] [key:play]", "bạn chơi được không"], ["[plain:after school]", "sau giờ học"], ["[plain:on Monday]?", "vào thứ Hai"]], vi: "Thứ Hai tan học bạn chơi được không?" },
        { step: 2, image: img("play-friends"), ask: { q: "[be:Can] [who:you] [key:play]?", a: "[plain:Yes,] [who:I] [be:can]." }, vi: "Bạn chơi được không?", aVi: "Được." },
        { step: 3, image: img("music-lesson"), top: "Busy", build: [["[plain:Sorry, no.]", "xin lỗi, không được"], ["[who:I] [key:have a music lesson]", "mình học nhạc"], ["[plain:every Monday].", "thứ Hai hằng tuần"]], vi: "Xin lỗi, thứ Hai nào mình cũng học nhạc." },
        { step: 3, image: img("swimming"), ask: { q: "[be:Can] [who:you] [key:play] [plain:on Thursday]?", a: "[plain:Sorry, no.] [who:I] [key:go swimming]." }, vi: "Thứ Năm bạn chơi được không?", aVi: "Không được. Mình đi bơi." },
      ] },
      story: { title: "The door in the tree", titleVi: "Cánh cửa trên cây", right: ["Kai", "Zoe", "Theo"], panels: [
        { image: img("story-1"), alt: "Nina and Hoot the owl look at a tree house with a closed door", lines: [["Nina", "Look, a tree house! Can I come in?", "Nhìn kìa, nhà trên cây! Mình vào được không?"], ["Hoot", "Friends who do something together can come in.", "Bạn bè cùng làm một việc thì được vào."]] },
        { image: img("story-2"), alt: "Kai holds a violin and shakes his head", lines: [["Nina", "Kai, can you play after school on Monday?", "Kai ơi, thứ Hai tan học bạn chơi được không?"], ["Kai", "Sorry, no. I have a music lesson.", "Xin lỗi, không được. Mình học nhạc."]] },
        { image: img("story-3"), alt: "Zoe waves from her grandma’s gate", lines: [["Nina", "Zoe, can you play on Tuesday?", "Zoe ơi, thứ Ba bạn chơi được không?"], ["Zoe", "Sorry, no. I visit my grandma every Tuesday.", "Xin lỗi, thứ Ba nào mình cũng thăm bà."]] },
        { image: img("story-4"), alt: "Theo stands by the swimming pool with his towel", lines: [["Nina", "Theo, what about Friday?", "Theo ơi, thứ Sáu thì sao?"], ["Theo", "Yes! I don’t go swimming on Friday.", "Được! Thứ Sáu mình không đi bơi."]] },
        { image: img("story-5"), alt: "All four friends play inside the open tree house", lines: [["Kai", "I don’t have a music lesson on Friday!", "Thứ Sáu mình không học nhạc!"], ["Hoot", "Then open the door. Welcome to the 3:15 Club!", "Vậy mở cửa thôi. Chào mừng đến Câu lạc bộ 3:15!"]] },
      ] },
      oops: { wrong: "I have music lesson.", right: "I have a music lesson.", tip: "Don’t forget a.", tipVi: "Đừng quên a trước music lesson." },
    },
    {
      id: "2", title: "I do, I don’t", titleVi: "Mình làm, mình không làm", sub: "Talk about your week", subVi: "Nói về tuần của em", page: "49", cols: 3, stop: img("grandma"),
      words: [
        w("I visit my grandma.", "Mình thăm bà.", "grandma", "I visit my grandma every Tuesday.", "Thứ Ba nào mình cũng thăm bà.", { tag: "do" }),
        w("I go swimming.", "Mình đi bơi.", "swimming", "I go swimming every Thursday.", "Thứ Năm nào mình cũng đi bơi.", { tag: "do" }),
        w("I help my mom.", "Mình giúp mẹ.", "help-mom", "I help my mom every Wednesday.", "Thứ Tư nào mình cũng giúp mẹ.", { tag: "do" }),
        w("I don’t watch TV.", "Mình không xem TV.", "no-tv", "I don’t watch TV on Monday.", "Thứ Hai mình không xem TV.", { tag: "dont" }),
        w("I don’t have a music lesson.", "Mình không học nhạc.", "no-music", "I don’t have a music lesson on Friday.", "Thứ Sáu mình không học nhạc.", { tag: "dont" }),
        w("I don’t go swimming.", "Mình không đi bơi.", "no-swim", "I don’t go swimming on Friday.", "Thứ Sáu mình không đi bơi.", { tag: "dont" }),
      ],
      grammar: { title: "I …, I don’t …", titleVi: "Câu khẳng định và phủ định", steps: [
        { title: "Say what you do", titleVi: "Nói việc mình làm", formula: "I + activity + every + day.", en: "I + the action word. every means each week.", vi: "I + động từ. every + thứ nghĩa là tuần nào cũng vậy.", image: img("grandma"),
          arrows: [["visit my grandma", "I visit my grandma.", "Thêm I ở đầu câu."], ["on Tuesday", "every Tuesday", "Tuần nào cũng làm → every."]],
          examples: [["I visit my grandma every Tuesday.", "Thứ Ba nào mình cũng thăm bà."], ["I go swimming every Thursday.", "Thứ Năm nào mình cũng đi bơi."]] },
        { title: "Say what you don’t do", titleVi: "Nói việc mình không làm", formula: "I + don’t + activity.", en: "Put don’t before the action word.", vi: "Đặt don’t trước động từ.", image: img("no-tv"),
          arrows: [["I watch TV.", "I don’t watch TV.", "Câu không → thêm don’t."], ["do not", "don’t", "Viết gọn: bỏ o, thêm dấu ’."]],
          examples: [["I don’t watch TV.", "Mình không xem TV."], ["I don’t have a music lesson.", "Mình không học nhạc."]] },
        { title: "He and she", titleVi: "Cậu ấy, cô ấy", formula: "He / She + action + s / es.", en: "For one other person, add s or es.", vi: "Nói về một người khác thì động từ thêm s / es.", image: img("watch-tv"),
          arrows: [["I watch TV.", "She watches TV.", "watch → thêm es."], ["I do my homework.", "He does his homework.", "do → does, my → his."], ["I have", "she has", "have → has."]],
          examples: [["She watches TV every Saturday.", "Thứ Bảy nào bạn ấy (nữ) cũng xem TV."], ["He goes swimming.", "Bạn ấy (nam) đi bơi."]] },
      ], slides: [
        { step: 1, image: img("grandma"), top: "I do", build: [["[who:I]", "mình"], ["[key:visit my grandma]", "thăm bà"], ["[plain:every Tuesday].", "thứ Ba hằng tuần"]], vi: "Thứ Ba nào mình cũng thăm bà." },
        { step: 1, image: img("swimming"), ask: { q: "[be:Can] [who:you] [key:play] [plain:on Thursday]?", a: "[plain:No.] [who:I] [key:go swimming] [plain:every Thursday]." }, vi: "Thứ Năm bạn chơi được không?", aVi: "Không. Thứ Năm nào mình cũng đi bơi." },
        { step: 2, image: img("no-tv"), top: "I don’t", build: [["[who:I]", "mình"], ["[be:don’t]", "không"], ["[key:watch TV].", "xem TV"]], vi: "Mình không xem TV." },
        { step: 2, image: img("no-music"), bad: "I no have a music lesson.", line: "[who:I] [be:don’t] [key:have a music lesson].", vi: "Phải dùng don’t, không dùng no." },
        { step: 2, pair: ["do not", "don’t"], vi: "don’t là viết gọn của do not.", say: "do not. don’t." },
        { step: 3, image: img("watch-tv"), top: "She", build: [["[who:She]", "bạn ấy"], ["[key:watches TV].", "xem TV"]], vi: "Bạn ấy xem TV." },
        { step: 3, image: img("homework"), ask: { q: "[ask:What] [be:does] [who:he] [key:do]?", a: "[who:He] [key:does] [plain:his homework]." }, vi: "Bạn ấy làm gì?", aVi: "Bạn ấy làm bài tập." },
      ] },
      builder: {
        title: "Say it: do or don’t", titleVi: "Nói: làm hay không làm",
        how: "Pick an activity and do or don’t. Then tap the sentence to hear it.", howVi: "Chọn việc và chọn do hay don’t. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Activity", labelVi: "Việc làm", options: SIX.map((id) => ({ label: ACT[id][0], image: img(id) })) },
          { label: "Yes or no", labelVi: "Có hay không", options: [{ label: "do" }, { label: "don’t" }] },
        ],
        rows: sayRows,
        legend: [["who", "I"], ["be", "don’t"], ["key", "the activity"]],
      },
      oops: { wrong: "I don’t watches TV.", right: "I don’t watch TV.", tip: "After don’t, use the plain word.", tipVi: "Sau don’t, động từ giữ nguyên." },
    },
    {
      id: "3", title: "The after-school song", titleVi: "Bài hát sau giờ học", sub: "Four more things to do", subVi: "Thêm bốn việc làm", page: "50", cols: 4, stop: img("listen-music"),
      words: [
        w("listen to music", "nghe nhạc", "listen-music", "I listen to music.", "Mình nghe nhạc."),
        w("play with friends", "chơi với bạn", "play-friends", "Then I play with friends.", "Rồi mình chơi với bạn."),
        w("read a book", "đọc sách", "read-book", "I read a book.", "Mình đọc sách."),
        w("write an email", "viết thư điện tử", "write-email", "I write an email to Grandma.", "Mình viết thư điện tử cho bà."),
      ],
      grammar: { kind: "talk", title: "After school, I …", titleVi: "Sau giờ học, mình …", steps: [
        { title: "Start with After school", titleVi: "Bắt đầu bằng After school", formula: "After school, + I + activity.", en: "Say when, then what you do.", vi: "Nói lúc nào rồi nói làm gì.", image: img("read-book"),
          examples: [["After school, I read a book.", "Sau giờ học, mình đọc sách."]] },
        { title: "Then", titleVi: "Rồi sau đó", formula: "Then + I + activity.", en: "Then means next.", vi: "Then nghĩa là rồi sau đó.", image: img("play-friends"),
          examples: [["Then I play with friends.", "Rồi mình chơi với bạn."]] },
        { title: "I enjoy it", titleVi: "Mình thích lắm", formula: "I enjoy + thing.", en: "enjoy means like a lot.", vi: "enjoy nghĩa là rất thích.", image: img("listen-music"),
          examples: [["I enjoy music.", "Mình rất thích âm nhạc."], ["I play with my friends. I enjoy it!", "Mình chơi với bạn. Mình thích lắm!"]] },
      ], slides: [
        { step: 1, image: img("read-book"), top: "After", build: [["[plain:After school,]", "sau giờ học"], ["[who:I]", "mình"], ["[key:read a book].", "đọc sách"]], vi: "Sau giờ học, mình đọc sách." },
        { step: 2, image: img("play-friends"), top: "Then", build: [["[ask:Then]", "rồi"], ["[who:I]", "mình"], ["[key:play with friends].", "chơi với bạn"]], vi: "Rồi mình chơi với bạn." },
        { step: 3, image: img("listen-music"), top: "Enjoy", build: [["[who:I] [be:enjoy]", "mình thích"], ["[key:music].", "âm nhạc"]], vi: "Mình rất thích âm nhạc." },
        { step: 1, image: img("write-email"), ask: { q: "[ask:What] [be:do] [who:you] [key:do]?", a: "[who:I] [key:write an email]." }, vi: "Bạn làm gì?", aVi: "Mình viết thư điện tử." },
      ] },
      song: { title: "After school", titleVi: "Sau giờ học", page: "50", note: "Play the book’s song.", noteVi: "Mở bài hát trong sách.",
        listenFor: ["homework", "mom", "friends", "fun", "book", "music", "cook"] },
      chant: { title: "Three fifteen chant", titleVi: "Bài vè ba giờ mười lăm", image: img("cover-3"), source: "A chant written for this review.", lines: [
        ["Three fifteen, the school is done!", "Ba giờ mười lăm, tan học rồi!", "play-friends"],
        ["I read a book, a book for fun.", "Mình đọc một cuốn sách cho vui.", "read-book"],
        ["I listen to music, la la la!", "Mình nghe nhạc, la la la!", "listen-music"],
        ["I write an email to Grandma.", "Mình viết thư cho bà.", "write-email"],
        ["I play with friends till half past four.", "Mình chơi với bạn đến bốn rưỡi.", "play-friends"],
      ] },
      oops: { wrong: "I listen music.", right: "I listen to music.", tip: "listen needs to.", tipVi: "Sau listen phải có to." },
    },
    {
      id: "4", title: "fl, pl, bl", titleVi: "Ba âm fl, pl, bl", sub: "Two sounds together", subVi: "Hai âm đi liền nhau", page: "51", cols: 3, stop: img("plum"),
      words: [
        w("flower", "bông hoa", "flower", "It’s a flower.", "Đó là bông hoa.", { tag: "fl" }),
        w("flag", "lá cờ", "flag", "The flag is on the tree house.", "Lá cờ ở trên nhà cây.", { tag: "fl" }),
        w("plum", "quả mận", "plum", "A plum for me!", "Một quả mận cho mình!", { tag: "pl" }),
        w("plate", "cái đĩa", "plate", "The plums are on a plate.", "Mận ở trên đĩa.", { tag: "pl" }),
        w("blanket", "cái chăn", "blanket", "There’s a blanket on the floor.", "Có một cái chăn trên sàn.", { tag: "bl" }),
        w("blue", "màu xanh dương", "blue", "The blanket is blue.", "Cái chăn màu xanh dương.", { tag: "bl" }),
      ],
      sounds: { title: "Three baskets", titleVi: "Ba chiếc giỏ", list: [["fl", "flower", "flower"], ["fl", "flag", "flag"], ["pl", "plum", "plum"], ["pl", "plate", "plate"], ["bl", "blanket", "blanket"], ["bl", "blue", "blue"]] },
      grammar: { kind: "talk", title: "What’s this? Is it blue?", titleVi: "Đây là gì? Có màu xanh không?", steps: [
        { title: "What’s this?", titleVi: "Đây là gì?", formula: "What’s this? → It’s a + thing.", en: "Name one thing with It’s a.", vi: "Gọi tên một vật bằng It’s a.", image: img("flower"),
          examples: [["What’s this? It’s a flower.", "Đây là gì? Đó là bông hoa."]] },
        { title: "Is it blue?", titleVi: "Nó màu xanh à?", formula: "Is the + thing + blue? → Yes, it is. / No, it isn’t.", en: "Start the question with Is.", vi: "Câu hỏi bắt đầu bằng Is.", image: img("blanket"),
          examples: [["Is the blanket blue? Yes, it is.", "Cái chăn màu xanh à? Đúng."], ["Is the plum blue? No, it isn’t.", "Quả mận màu xanh à? Không."]] },
      ], slides: [
        { step: 1, image: img("flower"), top: "What", build: [["[ask:What’s]", "là gì"], ["[key:this]?", "đây"]], vi: "Đây là gì?" },
        { step: 1, image: img("plate"), ask: { q: "[ask:What’s] [key:this]?", a: "[be:It’s] [plain:a plate]." }, vi: "Đây là gì?", aVi: "Đó là cái đĩa." },
        { step: 2, image: img("blanket"), top: "Is it?", build: [["[be:Is]", "có phải"], ["[plain:the blanket]", "cái chăn"], ["[key:blue]?", "màu xanh"]], vi: "Cái chăn màu xanh à?" },
        { step: 2, image: img("blanket"), ask: { q: "[be:Is] [plain:the blanket] [key:blue]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Cái chăn màu xanh à?", aVi: "Đúng vậy." },
      ] },
      chant: { title: "Flags, plums and blankets", titleVi: "Cờ, mận và chăn", image: img("cover-4"), source: "A chant written for this review.", lines: [
        ["Flip, flap, a flag and a flower too!", "Phất phơ, một lá cờ và một bông hoa!", "flag"],
        ["A plum on a plate, a plate for you.", "Một quả mận trên đĩa, đĩa này cho bạn.", "plum"],
        ["A blue, blue blanket on the floor.", "Một cái chăn xanh thật xanh trên sàn.", "blanket"],
        ["Flower, plate, blanket, say it once more!", "Hoa, đĩa, chăn, đọc lại lần nữa!", "flower"],
      ] },
      oops: { wrong: "fower", right: "flower", tip: "f and l go together: fl.", tipVi: "f và l đi liền nhau: fl." },
    },
    {
      id: "5", title: "Four club friends", titleVi: "Bốn bạn trong câu lạc bộ", sub: "Read about their afternoons", subVi: "Đọc về buổi chiều của các bạn", page: "52", cols: 3, stop: img("read-nina"),
      words: [
        w("draw pictures", "vẽ tranh", "act-draw", "Nina draws pictures.", "Nina vẽ tranh."),
        w("play soccer", "chơi bóng đá", "act-soccer", "Kai plays soccer.", "Kai chơi bóng đá."),
        w("ride a bike", "đi xe đạp", "act-bike", "Kai rides his bike home.", "Kai đạp xe về nhà."),
        w("play tennis", "chơi quần vợt", "act-tennis", "Theo plays tennis.", "Theo chơi quần vợt."),
        w("skate", "trượt ván, trượt patin", "act-skate", "I skate in the park.", "Mình trượt ở công viên."),
      ],
      reading: { title: "What do they do after school?", titleVi: "Tan học các bạn làm gì?", source: "Four short texts written for this review.", paras: [
        { who: "Nina", image: img("read-nina"), en: "My name’s Nina. After school, I do my homework. Then I draw pictures. I don’t watch TV.", vi: "Mình là Nina. Tan học, mình làm bài tập. Rồi mình vẽ tranh. Mình không xem TV." },
        { who: "Kai", image: img("read-kai"), en: "I’m Kai. I like sports. After school, I play soccer in the park. Then I ride my bike home.", vi: "Mình là Kai. Mình thích thể thao. Tan học, mình đá bóng ở công viên. Rồi mình đạp xe về nhà." },
        { who: "Zoe", image: img("read-zoe"), en: "I’m Zoe. After school, I help my dad. Then I read a book and I write stories.", vi: "Mình là Zoe. Tan học, mình giúp bố. Rồi mình đọc sách và viết truyện." },
        { who: "Theo", image: img("read-theo"), en: "My name’s Theo. I go swimming every Monday. I play tennis with my sister every Thursday.", vi: "Mình là Theo. Thứ Hai nào mình cũng đi bơi. Thứ Năm nào mình cũng chơi quần vợt với chị." },
      ] },
      who: [
        ["draws pictures", "vẽ tranh", "Nina", "Then I draw pictures."],
        ["plays soccer", "chơi bóng đá", "Kai", "I play soccer in the park."],
        ["writes stories", "viết truyện", "Zoe", "I write stories."],
        ["goes swimming", "đi bơi", "Theo", "I go swimming every Monday."],
        ["rides a bike", "đi xe đạp", "Kai", "Then I ride my bike home."],
        ["doesn’t watch TV", "không xem TV", "Nina", "I don’t watch TV."],
        ["helps Dad", "giúp bố", "Zoe", "I help my dad."],
        ["plays tennis", "chơi quần vợt", "Theo", "I play tennis with my sister."],
      ],
      grammar: { title: "What does he do? What does she do?", titleVi: "Hỏi cậu ấy, cô ấy làm gì", steps: [
        { title: "Ask about one person", titleVi: "Hỏi về một người", formula: "What does + he / she + do?", en: "Use does for he and she.", vi: "Với he, she thì dùng does.", image: img("read-nina"),
          arrows: [["What do you do?", "What does she do?", "you → she thì do đổi thành does."], ["she", "Nina", "Có thể dùng tên bạn đó."]],
          examples: [["What does she do?", "Bạn ấy (nữ) làm gì?"], ["What does Kai do?", "Kai làm gì?"]] },
        { title: "Answer with s", titleVi: "Trả lời, nhớ thêm s", formula: "He / She + action + s + …", en: "Add s to the action word.", vi: "Thêm s vào sau động từ.", image: img("read-kai"),
          arrows: [["I play soccer.", "He plays soccer.", "Thêm s."], ["I ride my bike.", "He rides his bike.", "Thêm s, my → his."], ["I go swimming.", "He goes swimming.", "go → goes."]],
          examples: [["He plays soccer.", "Bạn ấy (nam) đá bóng."], ["She draws pictures.", "Bạn ấy (nữ) vẽ tranh."]] },
      ], slides: [
        { step: 1, image: img("read-nina"), top: "Ask", build: [["[ask:What]", "gì"], ["[be:does]", "(hỏi)"], ["[who:she]", "bạn ấy"], ["[key:do]?", "làm"]], vi: "Bạn ấy làm gì?" },
        { step: 2, image: img("read-kai"), top: "He", build: [["[who:He]", "bạn ấy"], ["[key:plays]", "chơi (thêm s)"], ["[plain:soccer].", "bóng đá"]], vi: "Bạn ấy đá bóng." },
        { step: 2, image: img("read-zoe"), bad: "She help her dad.", line: "[who:She] [key:helps] [plain:her dad].", vi: "She thì động từ thêm s." },
        { step: 2, image: img("read-theo"), ask: { q: "[ask:What] [be:does] [who:Theo] [key:do] [plain:on Monday]?", a: "[who:He] [key:goes swimming]." }, vi: "Thứ Hai Theo làm gì?", aVi: "Bạn ấy đi bơi." },
      ] },
      builder: {
        title: "What does your friend do?", titleVi: "Bạn ấy làm gì?",
        how: "Pick a friend. Ask, then show the answer.", howVi: "Chọn một bạn. Hỏi rồi xem câu trả lời.",
        pickers: [{ label: "Friend", labelVi: "Bạn nào", options: KIDS.map(([name, pic]) => ({ label: name, image: img(pic) })) }],
        rows: whatRows,
        legend: [["ask", "what"], ["be", "does"], ["who", "the friend"], ["key", "the activity"]],
      },
      oops: { wrong: "He play soccer.", right: "He plays soccer.", tip: "He and she take s.", tipVi: "He, she thì động từ thêm s." },
    },
    {
      id: "6", title: "What do you do?", titleVi: "Bạn làm gì?", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "53", cols: 3, stop: img("write-email"),
      words: [
        w("read", "đọc", "read-book", "I read a book.", "Mình đọc sách.", { tag: "verb" }),
        w("ride", "cưỡi, đạp (xe)", "act-bike", "I ride my bike.", "Mình đạp xe.", { tag: "verb" }),
        w("play", "chơi", "play-friends", "I play with friends.", "Mình chơi với bạn.", { tag: "verb" }),
        w("watch", "xem", "watch-tv", "I watch TV.", "Mình xem TV.", { tag: "verb" }),
        w("write", "viết", "write-email", "I write an email.", "Mình viết thư điện tử.", { tag: "verb" }),
        w("swim", "bơi", "swimming", "I swim in the pool.", "Mình bơi ở bể bơi.", { tag: "verb" }),
      ],
      grammar: { title: "What do you do after school?", titleVi: "Tan học bạn làm gì?", steps: [
        { title: "Ask a friend", titleVi: "Hỏi bạn", formula: "What do you do after school?", en: "Use do with you.", vi: "Hỏi người nghe thì dùng do … you.", image: img("play-friends"),
          arrows: [["you do …", "What do you do?", "Câu hỏi: What + do + you."], ["after school", "… after school?", "Thời gian để cuối câu."]],
          examples: [["What do you do after school?", "Sau giờ học bạn làm gì?"]] },
        { title: "Tell two things", titleVi: "Nói hai việc", formula: "I + action + and I + action.", en: "Join two things with and.", vi: "Nối hai việc bằng and.", image: img("help-mom"),
          arrows: [["I help my mom. I watch TV.", "I help my mom and I watch TV.", "Nối hai câu bằng and."]],
          examples: [["I help my mom and I watch TV.", "Mình giúp mẹ và xem TV."]] },
        { title: "Say what you don’t do", titleVi: "Nói việc không làm", formula: "I + don’t + action.", en: "Verbs are doing words.", vi: "Động từ là từ chỉ việc làm.", image: img("act-bike"),
          arrows: [["I ride a bike.", "I don’t ride a bike.", "Thêm don’t trước động từ ride."]],
          examples: [["I read a book. I don’t ride a bike.", "Mình đọc sách. Mình không đạp xe."]] },
      ], slides: [
        { step: 1, image: img("play-friends"), top: "Ask", build: [["[ask:What]", "gì"], ["[be:do] [who:you]", "bạn"], ["[key:do]", "làm"], ["[plain:after school]?", "sau giờ học"]], vi: "Sau giờ học bạn làm gì?" },
        { step: 2, image: img("help-mom"), top: "And", build: [["[who:I] [key:help my mom]", "mình giúp mẹ"], ["[ask:and]", "và"], ["[who:I] [key:watch TV].", "mình xem TV"]], vi: "Mình giúp mẹ và xem TV." },
        { step: 3, image: img("act-bike"), top: "Don’t", build: [["[who:I]", "mình"], ["[be:don’t]", "không"], ["[key:ride a bike].", "đạp xe"]], vi: "Mình không đạp xe." },
        { step: 3, image: img("read-book"), ask: { q: "[ask:What] [be:do] [who:you] [key:do]?", a: "[who:I] [key:read a book]." }, vi: "Bạn làm gì?", aVi: "Mình đọc sách." },
      ] },
      builder: {
        title: "Your turn to tell", titleVi: "Đến lượt em kể",
        how: "Pick an activity and do or don’t. Ask, then answer.", howVi: "Chọn việc và chọn do hay don’t. Hỏi rồi trả lời.",
        pickers: [
          { label: "Activity", labelVi: "Việc làm", options: DOES.map((id) => ({ label: ACT[id][0], image: img(id) })) },
          { label: "Yes or no", labelVi: "Có hay không", options: [{ label: "do" }, { label: "don’t" }] },
        ],
        rows: youRows,
        legend: [["ask", "what"], ["be", "do / don’t"], ["who", "you / I"], ["key", "the activity"]],
      },
      listening: { title: "Listen: ✔ or ✘", titleVi: "Nghe: đúng hay sai", lines: [
        { en: "I read a book.", vi: "Mình đọc sách.", image: "read-book", yes: true },
        { en: "I don’t ride a bike.", vi: "Mình không đạp xe.", image: "act-bike", yes: false },
        { en: "I play soccer.", vi: "Mình đá bóng.", image: "act-soccer", yes: true },
        { en: "I don’t listen to music.", vi: "Mình không nghe nhạc.", image: "listen-music", yes: false },
        { en: "I write an email.", vi: "Mình viết thư điện tử.", image: "write-email", yes: true },
        { en: "I don’t watch TV.", vi: "Mình không xem TV.", image: "watch-tv", yes: false },
      ] },
      writing: { title: "What I do after school", titleVi: "Việc mình làm sau giờ học", how: "Choose in each line. Then copy your page into your notebook.", howVi: "Chọn ở mỗi dòng. Rồi chép vào vở.", lines: [
        { en: "After school, I ___.", vi: "Tan học, mình …", options: ["do my homework", "help my mom", "visit my grandma", "read a book"] },
        { en: "Then I ___.", vi: "Rồi mình …", options: ["play with friends", "watch TV", "listen to music", "ride my bike"] },
        { en: "I don’t ___.", vi: "Mình không …", options: ["watch TV", "go swimming", "play soccer", "write emails"] },
        { en: "I enjoy ___.", vi: "Mình rất thích …", options: ["music", "books", "swimming", "soccer"] },
      ] },
      oops: { wrong: "What you do after school?", right: "What do you do after school?", tip: "A question needs do.", tipVi: "Câu hỏi cần thêm do." },
    },
  ];

  /* "What does this child do?" with three activities; the right one moves around */

/* 6 */
/* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q1", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "help my mom", options: ["help my mom", "go swimming", "watch TV"], image: "assets/img/help-mom.webp" },
    { id: "q2", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "do my homework", options: ["visit my grandma", "do my homework", "go swimming"], image: "assets/img/homework.webp" },
    { id: "q3", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "visit my grandma", options: ["do my homework", "watch TV", "visit my grandma"], image: "assets/img/grandma.webp" },
    { id: "q4", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "go swimming", options: ["go swimming", "help my mom", "have a music lesson"], image: "assets/img/swimming.webp" },
    { id: "q5", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "have a music lesson", options: ["do my homework", "have a music lesson", "visit my grandma"], image: "assets/img/music-lesson.webp" },
    { id: "q6", lesson: "1", mode: "mc", prompt: "What does this child do after school?", answer: "watch TV", options: ["help my mom", "have a music lesson", "watch TV"], image: "assets/img/watch-tv.webp" },
    { id: "q7", lesson: "1", mode: "mc", prompt: "I ___ my homework.", answer: "do", options: ["do", "does", "doing"] },
    { id: "q8", lesson: "1", mode: "mc", prompt: "Can you play after school ___ Monday?", answer: "on", options: ["in", "on", "at"] },
    { id: "q9", lesson: "1", mode: "mc", prompt: "Sorry, no. I ___ a music lesson every Monday.", answer: "have", options: ["has", "have", "am"] },
    { id: "q10", lesson: "1", mode: "mc", prompt: "Why can’t Kai play on Monday?", passage: "Nina: Kai, can you play after school on Monday? Kai: Sorry, no. I have a music lesson.", answer: "He has a music lesson.", options: ["He goes swimming.", "He has a music lesson.", "He visits his grandma."], hint: "Read what Kai says." },
    { id: "q11", lesson: "1", mode: "tf", prompt: "True or False: Zoe visits her grandma every Tuesday.", passage: "Nina: Zoe, can you play on Tuesday? Zoe: Sorry, no. I visit my grandma every Tuesday.", answer: "True", image: "assets/img/story-3.webp", hint: "Read what Zoe says." },
    { id: "q12", lesson: "1", mode: "tf", prompt: "True or False: Theo goes swimming on Friday.", passage: "Nina: Theo, what about Friday? Theo: Yes! I don’t go swimming on Friday.", answer: "False", hint: "Find the word don’t." },
    { id: "q13", lesson: "1", mode: "tf", prompt: "True or False: The boy goes swimming.", answer: "True", image: "assets/img/swimming.webp" },
    { id: "q14", lesson: "1", mode: "tf", prompt: "True or False: The girl helps her mom.", answer: "True", image: "assets/img/help-mom.webp" },
    { id: "q15", lesson: "1", mode: "blank", prompt: "I ___ my grandma on Sunday. (thăm)", answer: "visit", image: "assets/img/grandma.webp", accept: ["visit"], hint: "It starts with v." },
    { id: "q16", lesson: "1", mode: "blank", prompt: "I do my ___ after school. (bài tập về nhà)", answer: "homework", image: "assets/img/homework.webp", accept: ["homework"], hint: "home + work" },
    { id: "q17", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I have a music lesson.", words: ["I", "have", "a", "music", "lesson."] },
    { id: "q18", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Can you play after school?", words: ["Can", "you", "play", "after", "school?"] },
    /* lesson 2 */
    { id: "q19", lesson: "2", mode: "mc", prompt: "I ___ watch TV on Monday.", answer: "don’t", options: ["don’t", "doesn’t", "not"], image: "assets/img/no-tv.webp" },
    { id: "q20", lesson: "2", mode: "mc", prompt: "I ___ swimming every Thursday.", answer: "go", options: ["goes", "go", "going"], image: "assets/img/swimming.webp" },
    { id: "q21", lesson: "2", mode: "mc", prompt: "I don’t ___ a music lesson.", answer: "have", options: ["has", "having", "have"], image: "assets/img/no-music.webp" },
    { id: "q22", lesson: "2", mode: "mc", prompt: "She ___ TV every Saturday.", answer: "watches", options: ["watch", "watches", "watching"], image: "assets/img/watch-tv.webp" },
    { id: "q23", lesson: "2", mode: "mc", prompt: "He ___ his homework.", answer: "does", options: ["do", "does", "doing"], image: "assets/img/homework.webp" },
    { id: "q24", lesson: "2", mode: "mc", prompt: "I visit my grandma ___ Tuesday.", answer: "every", options: ["every", "in", "at"], image: "assets/img/grandma.webp" },
    { id: "q25", lesson: "2", mode: "mc", prompt: "Which one is the same as “I do not go swimming”?", answer: "I don’t go swimming.", options: ["I go swimming.", "I don’t go swimming.", "I can go swimming."], image: "assets/img/no-swim.webp" },
    { id: "q26", lesson: "2", mode: "mc", prompt: "I have homework ___ do.", answer: "to", options: ["to", "at", "on"], image: "assets/img/homework.webp" },
    { id: "q27", lesson: "2", mode: "mc", prompt: "I ___ like TV. I like books.", answer: "don’t", options: ["don’t", "doesn’t", "isn’t"], hint: "Look at “I”." },
    { id: "q28", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "I don’t watch TV.", options: ["I don’t watch TV.", "I doesn’t watch TV.", "I not watch TV."], hint: "I → don’t", image: "assets/img/no-tv.webp" },
    { id: "q29", lesson: "2", mode: "mc", prompt: "I like helping. I ___ my mom every day.", answer: "help", options: ["help", "helps", "helping"], image: "assets/img/help-mom.webp" },
    { id: "q30", lesson: "2", mode: "blank", prompt: "Write the short form. I do not have a bike. I ___ have a bike.", answer: "don’t", accept: ["don’t", "don't"], hint: "do + n’t" },
    { id: "q31", lesson: "2", mode: "blank", prompt: "She _____ TV. (watch)", answer: "watches", image: "assets/img/watch-tv.webp" },
    { id: "q32", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t watch TV.", words: ["I", "don’t", "watch", "TV."] },
    { id: "q33", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I visit my grandma every Tuesday.", words: ["I", "visit", "my", "grandma", "every", "Tuesday."] },
    { id: "q34", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t have a music lesson.", words: ["I", "don’t", "have", "a", "music", "lesson."] },
    /* lesson 3 */
    { id: "q35", lesson: "3", mode: "mc", prompt: "What does this child do after school?", answer: "listen to music", options: ["listen to music", "read a book", "write an email"], image: "assets/img/listen-music.webp" },
    { id: "q36", lesson: "3", mode: "mc", prompt: "What does this child do after school?", answer: "play with friends", options: ["listen to music", "play with friends", "read a book"], image: "assets/img/play-friends.webp" },
    { id: "q37", lesson: "3", mode: "mc", prompt: "What does this child do after school?", answer: "read a book", options: ["play with friends", "write an email", "read a book"], image: "assets/img/read-book.webp" },
    { id: "q38", lesson: "3", mode: "mc", prompt: "What does this child do after school?", answer: "write an email", options: ["write an email", "play with friends", "listen to music"], image: "assets/img/write-email.webp" },
    { id: "q39", lesson: "3", mode: "mc", prompt: "I ___ to music.", answer: "listen", options: ["listen", "read", "write"], image: "assets/img/listen-music.webp" },
    { id: "q40", lesson: "3", mode: "mc", prompt: "I ___ an email.", answer: "write", options: ["listen", "write", "play"], image: "assets/img/write-email.webp" },
    { id: "q41", lesson: "3", mode: "mc", prompt: "I ___ with my friends.", answer: "play", options: ["play", "read", "write"], image: "assets/img/play-friends.webp" },
    { id: "q42", lesson: "3", mode: "mc", prompt: "I listen ___ music.", answer: "to", options: ["to", "at", "on"], image: "assets/img/listen-music.webp" },
    { id: "q43", lesson: "3", mode: "mc", prompt: "After school, I read ___ book.", answer: "a", options: ["a", "an", "two"], image: "assets/img/read-book.webp" },
    { id: "q44", lesson: "3", mode: "mc", prompt: "Three fifteen, the school is done! What time is it?", passage: "Three fifteen, the school is done!", answer: "3:15", options: ["3:15", "3:50", "5:30"], hint: "fifteen = 15" },
    { id: "q45", lesson: "3", mode: "tf", prompt: "True or False: The child is reading a book.", answer: "True", image: "assets/img/read-book.webp" },
    { id: "q46", lesson: "3", mode: "tf", prompt: "True or False: The child is writing an email.", answer: "False", image: "assets/img/listen-music.webp" },
    { id: "q47", lesson: "3", mode: "blank", prompt: "I ___ a book. (đọc)", answer: "read", image: "assets/img/read-book.webp", accept: ["read"] },
    { id: "q48", lesson: "3", mode: "blank", prompt: "I ___ an email. (viết)", answer: "write", image: "assets/img/write-email.webp", accept: ["write"] },
    { id: "q49", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I listen to music.", words: ["I", "listen", "to", "music."] },
    { id: "q50", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Then I play with friends.", words: ["Then", "I", "play", "with", "friends."] },
    /* lesson 4 */
    { id: "q51", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "flower", options: ["flower", "flag", "plate"], image: "assets/img/flower.webp" },
    { id: "q52", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "flag", options: ["plum", "flag", "flower"], image: "assets/img/flag.webp" },
    { id: "q53", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "plum", options: ["blanket", "plate", "plum"], image: "assets/img/plum.webp" },
    { id: "q54", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "plate", options: ["plate", "blanket", "plum"], image: "assets/img/plate.webp" },
    { id: "q55", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "blanket", options: ["flag", "blanket", "plate"], image: "assets/img/blanket.webp" },
    { id: "q56", lesson: "4", mode: "mc", prompt: "Which word starts with fl?", answer: "flag", options: ["flag", "plum", "blue"] },
    { id: "q57", lesson: "4", mode: "mc", prompt: "Which word starts with pl?", answer: "plate", options: ["flower", "plate", "blanket"] },
    { id: "q58", lesson: "4", mode: "mc", prompt: "Which word starts with bl?", answer: "blue", options: ["flag", "plum", "blue"] },
    { id: "q59", lesson: "4", mode: "mc", prompt: "Which word has the same first sound as flag?", answer: "flower", options: ["flower", "blue", "plate"] },
    { id: "q60", lesson: "4", mode: "mc", prompt: "What color is the blanket?", passage: "A blue, blue blanket on the floor.", answer: "blue", options: ["blue", "red", "yellow"], image: "assets/img/blanket.webp", hint: "A …, … blanket" },
    { id: "q61", lesson: "4", mode: "tf", prompt: "True or False: This is a plum.", answer: "True", image: "assets/img/plum.webp" },
    { id: "q62", lesson: "4", mode: "tf", prompt: "True or False: This is a flag.", answer: "False", image: "assets/img/flower.webp" },
    { id: "q63", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "flower", image: "assets/img/flower.webp", accept: ["flower"] },
    { id: "q64", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "blanket", image: "assets/img/blanket.webp", accept: ["blanket"] },
    { id: "q65", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "plate", image: "assets/img/plate.webp", accept: ["plate"] },
    { id: "q66", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Is the blanket blue?", words: ["Is", "the", "blanket", "blue?"] },
    { id: "q67", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "It’s a flower.", words: ["It’s", "a", "flower."] },
    /* lesson 5 */
    { id: "q68", lesson: "5", mode: "mc", prompt: "What does Nina do after her homework?", passage: "Nina: My name’s Nina. After school, I do my homework. Then I draw pictures. I don’t watch TV.", answer: "She draws pictures.", options: ["She draws pictures.", "She watches TV.", "She plays soccer."] },
    { id: "q69", lesson: "5", mode: "mc", prompt: "Where does Kai play soccer?", passage: "Kai: I’m Kai. I like sports. After school, I play soccer in the park. Then I ride my bike home.", answer: "in the park", options: ["at school", "in the park", "at home"], image: "assets/img/read-kai.webp" },
    { id: "q70", lesson: "5", mode: "mc", prompt: "Who helps their dad?", passage: "Nina: My name’s Nina. After school, I do my homework. Then I draw pictures. I don’t watch TV. Zoe: I’m Zoe. After school, I help my dad. Then I read a book and I write stories. Theo: My name’s Theo. I go swimming every Monday. I play tennis with my sister every Thursday.", answer: "Zoe", options: ["Nina", "Zoe", "Theo"], image: "assets/img/read-zoe.webp" },
    { id: "q71", lesson: "5", mode: "mc", prompt: "When does Theo go swimming?", passage: "Theo: My name’s Theo. I go swimming every Monday. I play tennis with my sister every Thursday.", answer: "every Monday", options: ["every Monday", "every Thursday", "every Sunday"], image: "assets/img/read-theo.webp" },
    { id: "q72", lesson: "5", mode: "mc", prompt: "Who rides a bike home?", passage: "Kai: I’m Kai. I like sports. After school, I play soccer in the park. Then I ride my bike home. Zoe: I’m Zoe. After school, I help my dad. Then I read a book and I write stories. Theo: My name’s Theo. I go swimming every Monday. I play tennis with my sister every Thursday.", answer: "Kai", options: ["Kai", "Theo", "Zoe"], hint: "Find the word bike." },
    { id: "q73", lesson: "5", mode: "mc", prompt: "What ___ Zoe do after school?", answer: "does", options: ["do", "does", "is"], hint: "Zoe → she" },
    { id: "q74", lesson: "5", mode: "mc", prompt: "He ___ soccer.", answer: "plays", options: ["play", "plays", "playing"], image: "assets/img/act-soccer.webp" },
    { id: "q75", lesson: "5", mode: "mc", prompt: "She ___ pictures.", answer: "draws", options: ["draw", "drawing", "draws"], image: "assets/img/act-draw.webp" },
    { id: "q76", lesson: "5", mode: "mc", prompt: "I ___ in the park.", answer: "skate", options: ["skate", "skates", "skating"], image: "assets/img/act-skate.webp" },
    { id: "q77", lesson: "5", mode: "tf", prompt: "True or False: Nina watches TV after school.", passage: "Nina: My name’s Nina. After school, I do my homework. Then I draw pictures. I don’t watch TV.", answer: "False", image: "assets/img/read-nina.webp" },
    { id: "q78", lesson: "5", mode: "tf", prompt: "True or False: Theo plays tennis with his sister.", passage: "Theo: My name’s Theo. I go swimming every Monday. I play tennis with my sister every Thursday.", answer: "True", image: "assets/img/read-theo.webp" },
    { id: "q79", lesson: "5", mode: "tf", prompt: "True or False: Zoe writes stories.", passage: "Zoe: I’m Zoe. After school, I help my dad. Then I read a book and I write stories.", answer: "True", image: "assets/img/read-zoe.webp" },
    { id: "q80", lesson: "5", mode: "blank", prompt: "He ___ his bike home. (ride)", answer: "rides", image: "assets/img/act-bike.webp", accept: ["rides"], hint: "he → + s" },
    { id: "q81", lesson: "5", mode: "blank", prompt: "She ___ her homework. (do)", answer: "does", image: "assets/img/homework.webp", accept: ["does"], hint: "Look at “she”." },
    { id: "q82", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "What does he do?", words: ["What", "does", "he", "do?"] },
    { id: "q83", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "He plays soccer in the park.", words: ["He", "plays", "soccer", "in", "the", "park."] },
    { id: "q99", lesson: "5", mode: "mc", prompt: "What does Nina do first after school?", passage: "Nina: My name’s Nina. After school, I do my homework. Then I draw pictures. I don’t watch TV.", answer: "her homework", options: ["her homework", "draw pictures", "watch TV"], hint: "After school, I …" },
    /* lesson 6 */
    { id: "q84", lesson: "6", mode: "mc", prompt: "What do you do after school?", answer: "I read a book.", options: ["I read a book.", "I’m a book.", "Yes, I do."], image: "assets/img/read-book.webp" },
    { id: "q85", lesson: "6", mode: "mc", prompt: "___ do you do after school?", answer: "What", options: ["What", "Who", "Where"] },
    { id: "q86", lesson: "6", mode: "mc", prompt: "What ___ you do after school?", answer: "do", options: ["does", "do", "are"] },
    { id: "q87", lesson: "6", mode: "mc", prompt: "I help my mom ___ I watch TV.", answer: "and", options: ["and", "to", "on"], image: "assets/img/help-mom.webp" },
    { id: "q88", lesson: "6", mode: "mc", prompt: "Which word is a verb?", answer: "ride", options: ["bike", "ride", "park"], image: "assets/img/act-bike.webp" },
    { id: "q89", lesson: "6", mode: "mc", prompt: "Which word is NOT a verb?", answer: "book", options: ["read", "book", "write"], image: "assets/img/read-book.webp" },
    { id: "q90", lesson: "6", mode: "mc", prompt: "I don’t ___ a bike.", answer: "ride", options: ["rides", "riding", "ride"], image: "assets/img/act-bike.webp" },
    { id: "q91", lesson: "6", mode: "mc", prompt: "I ___ a book in the evening.", answer: "read", options: ["read", "do", "play"], image: "assets/img/homework.webp" },
    { id: "q92", lesson: "6", mode: "mc", prompt: "Which three words are things you do?", answer: "read, ride, play", options: ["read, ride, play", "read, bike, park", "book, play, TV"], hint: "I can …" },
    { id: "q93", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "What do you do after school?", options: ["What do you do after school?", "What you do after school?", "What does you do after school?"], hint: "you → do" },
    { id: "q94", lesson: "6", mode: "blank", prompt: "I ___ TV with my dad. (xem)", answer: "watch", image: "assets/img/watch-tv.webp", accept: ["watch"] },
    { id: "q95", lesson: "6", mode: "blank", prompt: "I ___ an email to my friend. (viết)", answer: "write", image: "assets/img/write-email.webp", accept: ["write"] },
    { id: "q96", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What do you do after school?", words: ["What", "do", "you", "do", "after", "school?"] },
    { id: "q97", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t ride my bike.", words: ["I", "don’t", "ride", "my", "bike."] },
    { id: "q98", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I help my mom and I watch TV.", words: ["I", "help", "my", "mom", "and", "I", "watch", "TV."] },
  ];

  window.PEA_UNIT = {
    meta: {
      id: "ff2-unit6-three-fifteen-club",
      title: "The 3:15 Club",
      titleWords: ["The", "3:15", "Club"],
      course: "Family and Friends 2, Unit 6",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/",
    },
    design: {
      concept: "a tree house drawn in colored pencils: school is out at 3:15, and the club door opens for friends who find something to do together",
      navigation: "a pencil tin: six standing colored pencils, one for each lesson, each filling with color from its point as the class listens to the words",
      signature: "the club door: listen to what a friend does and doesn’t do, pick the thing you can do together and the door swings open; the big review colors a pencil-sketch tree house part by part",
      fonts: ["Mynerve", "Andika"],
      palette: ["#4a2c0f", "#ffab4a", "#95601c", "#a9d66b", "#c2452f", "#fbf6ea"],
      motifs: ["colored-pencil strokes", "sketchbook paper with spiral holes", "a pencil tin", "a pencil-circle when a word is heard", "a wooden club door"],
    },
    theme: {
      colors: { deep: "#4a2c0f", accent1: "#ffab4a", accent2: "#95601c", accent3: "#a9d66b", accent4: "#c2452f", paper: "#fbf6ea", ink: "#2c2118" },
    },
    hero: { image: img("hero"), alt: "Four children climb to a wooden tree house after school, drawn in colored pencils", line: "School’s out! Find something to do together and open the tree house.", lineVi: "Tan học rồi! Tìm việc làm chung để mở cửa nhà cây.", start: "Climb up", focus: "55% 45%" },
    guide: { name: "Hoot", image: img("hoot"), alt: "Hoot, a small brown owl with a red key", hello: "Hoot hoot! I keep the club door. Tell me what you do after school.", helloVi: "Cú cú! Mình giữ cửa câu lạc bộ. Tan học bạn làm gì, kể mình nghe." },

    lessons,

    /* the signature: the club door. A friend says one thing they do and one they don't; pick the thing you can do together */
    door: {
      rounds: [
        { lesson: "1", who: "Nina", face: img("read-nina"), line: "I do my homework. I don’t go swimming.", vi: "Mình làm bài tập. Mình không đi bơi.", choices: ["swimming", "homework", "music-lesson"], answer: "homework", after: "Me too! I do my homework.", afterVi: "Mình cũng thế!" },
        { lesson: "1", who: "Kai", face: img("read-kai"), line: "I watch TV. I don’t help my mom.", vi: "Mình xem TV. Mình không giúp mẹ.", choices: ["help-mom", "grandma", "watch-tv"], answer: "watch-tv", after: "Me too! I watch TV.", afterVi: "Mình cũng thế!" },
        { lesson: "2", who: "Zoe", face: img("read-zoe"), line: "I don’t watch TV. I visit my grandma.", vi: "Mình không xem TV. Mình thăm bà.", choices: ["grandma", "watch-tv", "swimming"], answer: "grandma", after: "Me too! I visit my grandma.", afterVi: "Mình cũng thế!" },
        { lesson: "2", who: "Theo", face: img("read-theo"), line: "I don’t have a music lesson. I go swimming.", vi: "Mình không học nhạc. Mình đi bơi.", choices: ["music-lesson", "help-mom", "swimming"], answer: "swimming", after: "Me too! I go swimming.", afterVi: "Mình cũng thế!" },
        { lesson: "3", who: "Nina", face: img("read-nina"), line: "I don’t write emails. I listen to music.", vi: "Mình không viết thư. Mình nghe nhạc.", choices: ["write-email", "listen-music", "read-book"], answer: "listen-music", after: "Me too! I listen to music.", afterVi: "Mình cũng thế!" },
        { lesson: "3", who: "Zoe", face: img("read-zoe"), line: "I don’t play soccer. I read a book.", vi: "Mình không đá bóng. Mình đọc sách.", choices: ["act-soccer", "read-book", "play-friends"], answer: "read-book", after: "Me too! I read a book.", afterVi: "Mình cũng thế!" },
        { lesson: "5", who: "Kai", face: img("read-kai"), line: "I don’t draw. I ride my bike.", vi: "Mình không vẽ. Mình đạp xe.", choices: ["act-draw", "act-tennis", "act-bike"], answer: "act-bike", after: "Me too! I ride my bike.", afterVi: "Mình cũng thế!" },
        { lesson: "5", who: "Theo", face: img("read-theo"), line: "I don’t skate. I play tennis.", vi: "Mình không trượt patin. Mình chơi quần vợt.", choices: ["act-tennis", "act-skate", "act-bike"], answer: "act-tennis", after: "Me too! I play tennis.", afterVi: "Mình cũng thế!" },
        { lesson: "6", who: "Nina", face: img("read-nina"), line: "I don’t watch TV. I write an email.", vi: "Mình không xem TV. Mình viết thư điện tử.", choices: ["watch-tv", "write-email", "swimming"], answer: "write-email", after: "Me too! I write an email.", afterVi: "Mình cũng thế!" },
        { lesson: "6", who: "Kai", face: img("read-kai"), line: "I don’t do my homework now. I play with friends.", vi: "Bây giờ mình chưa làm bài tập. Mình chơi với bạn.", choices: ["homework", "read-book", "play-friends"], answer: "play-friends", after: "Me too! I play with friends.", afterVi: "Mình cũng thế!" },
      ],
    },

    final: {
      intro: "Answer to color the tree house. Twelve right answers open the door.",
      introVi: "Trả lời đúng để tô màu nhà cây. Đúng 12 câu thì cửa mở.",
      stop: img("cover-big"),
      summary: [
        { lesson: "After school", lessonVi: "Sau giờ học", cue: "Can you play after school on Monday?", cueVi: "Thứ Hai tan học bạn chơi được không?", reply: "Sorry, no. I have a music lesson.", replyVi: "Không được. Mình học nhạc.", key: "Can you play …? Yes, I can. / Sorry, no.", keyVi: "Rủ bạn chơi" },
        { lesson: "I do, I don’t", lessonVi: "Làm, không làm", cue: "Do you watch TV?", cueVi: "Bạn có xem TV không?", reply: "No. I don’t watch TV.", replyVi: "Không. Mình không xem TV.", key: "I …, I don’t …", keyVi: "Khẳng định và phủ định" },
        { lesson: "The song", lessonVi: "Bài hát", cue: "After school, what’s fun?", cueVi: "Tan học có gì vui?", reply: "I enjoy music.", replyVi: "Mình rất thích âm nhạc.", key: "After school, I … Then I …", keyVi: "Kể theo thứ tự" },
        { lesson: "Sounds", lessonVi: "Âm", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a plum.", replyVi: "Đó là quả mận.", key: "fl, pl, bl", keyVi: "flower, plate, blanket" },
        { lesson: "Four friends", lessonVi: "Bốn bạn", cue: "What does Kai do?", cueVi: "Kai làm gì?", reply: "He plays soccer.", replyVi: "Bạn ấy đá bóng.", key: "He / She + verb + s", keyVi: "Nhớ thêm s" },
        { lesson: "What do you do?", lessonVi: "Bạn làm gì?", cue: "What do you do after school?", cueVi: "Tan học bạn làm gì?", reply: "I read a book.", replyVi: "Mình đọc sách.", key: "What do you do after school?", keyVi: "Hỏi và đáp" },
      ],
      stories: [],
    },
    collect: {
      lock: "sketch",
      items: [
        ["help my mom", "giúp mẹ", "help-mom"], ["do my homework", "làm bài tập", "homework"], ["visit my grandma", "thăm bà", "grandma"], ["go swimming", "đi bơi", "swimming"],
        ["have a music lesson", "học nhạc", "music-lesson"], ["watch TV", "xem TV", "watch-tv"], ["listen to music", "nghe nhạc", "listen-music"], ["play with friends", "chơi với bạn", "play-friends"],
        ["read a book", "đọc sách", "read-book"], ["write an email", "viết thư điện tử", "write-email"], ["ride a bike", "đi xe đạp", "act-bike"], ["play soccer", "chơi bóng đá", "act-soccer"],
      ].map(([word, vi, pic]) => ({ word, vi, image: img(pic) })),
      board: "Colored {n} of {total}", boardVi: "Đã tô {n} trên {total}",
      got: "You colored a part! {word}", gotVi: "Em tô được một phần! {vi}",
      all: "The door is open. You’re in the club!", allVi: "Cửa mở rồi. Em vào câu lạc bộ rồi!",
      again: "Sketch it again", againVi: "Vẽ lại",
      how: "Answer to color a part.", howVi: "Trả lời để tô màu một phần.",
    },
    questions: QUESTIONS,
  };
})();
