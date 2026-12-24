/* Lunchbox Festival, Family and Friends 1 (Cali Book 1) Unit 9 “Lunchtime!” (Student Book pages 72–77).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/lunchbox.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the unit's words, grammar and sounds follow the Workbook answer key for Unit 9 (pages 72–77): lunchbox, drink,
   cookie, banana, sandwich, orange; I have / I don’t have; a and an; two sandwiches; pear, grapes, tomato (cherries and
   pineapple from Review 3); the sound ch (Charlie, chick, chair, teacher, lunchbox); Is this a ball? No, it isn’t. It’s an apple.
   The Student Book pages were not available as text, so the story, the song, the chant, the reading and the listening on
   this page are our own short texts built from those words, and no audio track numbers are given. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#5b2a8a", accent1: "#ffe066", accent2: "#c0392b", accent3: "#a5d86e", accent4: "#00838f", paper: "#fff8ec", ink: "#2a1640" };

  const story = {
    title: "Lunchtime!", titleVi: "Đến giờ ăn trưa!", right: ["Billy", "Mom"],
    panels: [
      { image: img("story-1"), alt: "Rosy, Tim and Billy sit on a picnic blanket at the school lunchbox festival; Tim opens his lunchbox", lines: [
        ["Rosy", "It’s lunchtime! Let’s open our lunchboxes.", "Đến giờ ăn trưa rồi! Cùng mở hộp cơm nào."],
        ["Tim", "I have a sandwich and a banana.", "Anh có một cái bánh mì kẹp và một quả chuối."]] },
      { image: img("story-2"), alt: "Rosy shows her lunchbox: a sandwich, an orange and two cookies", lines: [
        ["Rosy", "I have a sandwich, too. And I have an orange and two cookies.", "Em cũng có một cái bánh mì kẹp. Và em có một quả cam với hai cái bánh quy."]] },
      { image: img("story-3"), alt: "Billy looks in his bag, worried: no lunchbox; Tim holds out a cookie", lines: [
        ["Billy", "Oh no! I don’t have my lunchbox!", "Ôi không! Em không có hộp cơm!"],
        ["Tim", "Here, Billy. Have a cookie.", "Đây Billy. Ăn bánh quy này."]] },
      { image: img("story-4"), alt: "Mom runs up with Billy’s red lunchbox; Billy smiles and holds up an apple and a drink", lines: [
        ["Mom", "Billy! Here’s your lunchbox!", "Billy ơi! Hộp cơm của con đây!"],
        ["Billy", "Thank you, Mom! I have a drink and an apple. Yum!", "Con cảm ơn mẹ! Con có đồ uống và một quả táo. Ngon quá!"]] },
    ],
  };

  /* the lunchbox packer (Lesson 2): food, its article, its Vietnamese, its picture */
  const FOODS = [["banana", "a", "một quả chuối", "banana"], ["sandwich", "a", "một cái bánh mì kẹp", "sandwich"], ["cookie", "a", "một cái bánh quy", "cookie"],
    ["drink", "a", "đồ uống", "drink"], ["apple", "an", "một quả táo", "apple"], ["orange", "an", "một quả cam", "orange"], ["egg", "an", "một quả trứng", "egg"], ["pear", "a", "một quả lê", "pear"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 72) ---------- */
    {
      id: "1", title: "Lunchtime!", titleVi: "Đến giờ ăn trưa!", sub: "Billy can’t find his lunchbox at the festival.", subVi: "Billy không tìm thấy hộp cơm ở ngày hội hộp cơm.",
      stop: img("story-1"), page: 72, cols: 3,
      words: [
        w("lunchbox", "hộp cơm trưa", "lunchbox", "This is my lunchbox.", "Đây là hộp cơm trưa của mình.", { tag: "red", zoom: [50, 42, 2.2] }),
        w("sandwich", "bánh mì kẹp", "sandwich", "I have a sandwich.", "Mình có một cái bánh mì kẹp.", { tag: "yellow", zoom: [48, 52, 2.4] }),
        w("drink", "đồ uống", "drink", "I have a drink.", "Mình có đồ uống.", { tag: "blue", zoom: [50, 30, 2.0] }),
        w("banana", "quả chuối", "banana", "I have a banana.", "Mình có một quả chuối.", { tag: "yellow", zoom: [62, 40, 2.3] }),
        w("cookie", "bánh quy", "cookie", "Have a cookie.", "Ăn bánh quy này.", { tag: "orange", zoom: [50, 50, 2.5] }),
        w("orange", "quả cam", "orange", "I have an orange.", "Mình có một quả cam.", { tag: "orange", zoom: [44, 34, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Have · Có", title: "I have a sandwich.", titleVi: "Mình có một cái bánh mì kẹp.", formula: "I + have + a + food.",
          arrows: [["food", "a sandwich", "Một món: thêm a phía trước."], ["I have a sandwich.", "I have a sandwich and a banana.", "Hai món: nối bằng and."]],
          en: "Say what is in your lunchbox.", vi: "Nói trong hộp cơm của em có gì.", image: img("story-1"),
          examples: [["I have a sandwich and a banana.", "Anh có một cái bánh mì kẹp và một quả chuối."], ["I have a sandwich, too.", "Em cũng có một cái bánh mì kẹp."]] },
        { step: "Step 2 · Not · Không có", title: "I don’t have my lunchbox!", titleVi: "Em không có hộp cơm!", formula: "I + don’t have + my + thing.",
          arrows: [["I have my lunchbox.", "I don’t have my lunchbox.", "Không có: thêm don’t trước have."], ["do not", "don’t", "don’t là viết tắt của do not."]],
          en: "Say don’t have when it isn’t there.", vi: "Không có thì nói don’t have.", image: img("story-3"),
          examples: [["Oh no! I don’t have my lunchbox!", "Ôi không! Em không có hộp cơm!"]] },
        { step: "Step 3 · Give · Đưa", title: "Here’s your lunchbox!", titleVi: "Hộp cơm của con đây!", formula: "Here’s + your + thing. → Thank you!",
          arrows: [["Here is", "Here’s", "Viết ngắn: Here’s."], ["thing", "your lunchbox", "Thứ mình đưa cho bạn."], ["Here’s your lunchbox!", "Thank you!", "Được đưa đồ thì nói cảm ơn."]],
          en: "Say Here’s your … when you give something.", vi: "Nói Here’s your … khi đưa đồ cho ai.", image: img("story-4"),
          examples: [["Billy! Here’s your lunchbox!", "Billy ơi! Hộp cơm của con đây!"], ["Thank you, Mom!", "Con cảm ơn mẹ!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "I have", build: [["[who:I]", "mình"], ["[be:have]", "có"], ["[key:a]", "một"], ["[plain:sandwich].", "bánh mì kẹp"]], vi: "Mình có một cái bánh mì kẹp." },
        { step: 1, images: [img("sandwich"), img("banana")], top: "and", line: "[who:I] [be:have] [key:a] [plain:sandwich] [plain:and] [key:a] [plain:banana].", vi: "Mình có một cái bánh mì kẹp và một quả chuối." },
        { step: 2, image: img("story-3"), top: "Oh no!", build: [["[who:I]", "em"], ["[be:don’t have]", "không có"], ["[plain:my lunchbox]!", "hộp cơm của em"]], vi: "Em không có hộp cơm!" },
        { step: 2, pair: ["don’t", "do not"], vi: "don’t là cách viết ngắn của do not.", say: "don’t. do not." },
        { step: 3, image: img("story-4"), top: "Give", build: [["[ask:Here’s]", "đây là"], ["[who:your]", "của con"], ["[key:lunchbox]!", "hộp cơm"]], vi: "Hộp cơm của con đây!" },
        { step: 1, image: img("cookie"), ask: { q: "[ask:What] [be:do] [who:you] [be:have]?", a: "[who:I] [be:have] [key:a] [plain:cookie]." }, vi: "Bạn có gì?", aVi: "Mình có một cái bánh quy." },
      ] },
      story,
      oops: { wrong: "I have a banana and a orange.", right: "I have a banana and an orange.", tip: "orange starts with o: say an orange.", tipVi: "orange bắt đầu bằng chữ o nên nói an orange." },
    },

    /* ---------- Lesson 2 · Grammar (page 73) ---------- */
    {
      id: "2", title: "I have an apple", titleVi: "Mình có một quả táo", sub: "Pack your lunchbox: a or an, have or don’t have.", subVi: "Xếp hộp cơm: a hay an, có hay không có.",
      stop: img("have"), page: 73, cols: 3,
      words: [
        w("apple", "quả táo", "apple", "I have an apple.", "Mình có một quả táo.", { tag: "red" }),
        w("egg", "quả trứng", "egg", "I have an egg.", "Mình có một quả trứng.", { tag: "yellow" }),
        w("two sandwiches", "hai cái bánh mì kẹp", "two-sandwiches", "I have two sandwiches.", "Mình có hai cái bánh mì kẹp.", { tag: "orange" }),
        w("two apples", "hai quả táo", "two-apples", "I have two apples.", "Mình có hai quả táo.", { tag: "green" }),
        w("I have", "mình có", "have", "I have a banana.", "Mình có một quả chuối.", { tag: "green", say: "I have." }),
        w("I don’t have", "mình không có", "dont-have", "I don’t have a cookie.", "Mình không có bánh quy.", { tag: "red", say: "I don’t have." }),
      ],
      grammar: { title: "I have … / I don’t have …", titleVi: "Mình có … / Mình không có …", steps: [
        { step: "Step 1 · Have · Có", title: "I have a banana.", titleVi: "Mình có một quả chuối.", formula: "I + have + a + food.",
          arrows: [["food", "banana", "Chọn một món ăn."], ["banana", "a banana", "Một món: thêm a phía trước."]],
          en: "Say what you have.", vi: "Nói món em có.", image: img("have"),
          examples: [["I have a banana.", "Mình có một quả chuối."], ["I have a sandwich and a cookie.", "Mình có một cái bánh mì kẹp và một cái bánh quy."]] },
        { step: "Step 2 · a or an · a hay an", title: "an apple, an orange", titleVi: "an trước a, e, i, o, u", formula: "a + banana → an + apple",
          arrows: [["a apple", "an apple", "Từ bắt đầu bằng a, e, i, o, u → dùng an."], ["a egg", "an egg", "egg bắt đầu bằng e → an egg."], ["banana", "a banana", "Các chữ khác → dùng a."]], fix: [0, 1],
          en: "Say an before a, e, i, o, u.", vi: "Đọc an trước từ bắt đầu bằng a, e, i, o, u.", images: [img("banana"), img("apple"), img("egg")],
          examples: [["I have an apple.", "Mình có một quả táo."], ["I have an orange.", "Mình có một quả cam."], ["I have an egg.", "Mình có một quả trứng."]] },
        { step: "Step 3 · Not · Không có", title: "I don’t have a cookie.", titleVi: "Mình không có bánh quy.", formula: "I + don’t have + a / an + food.",
          arrows: [["I have a cookie.", "I don’t have a cookie.", "Không có: thêm don’t trước have."], ["I not have an apple.", "I don’t have an apple.", "Không dùng not một mình."]], fix: [1],
          en: "Use don’t have for no.", vi: "Dùng don’t have khi không có.", image: img("dont-have"),
          examples: [["I don’t have a cookie.", "Mình không có bánh quy."], ["I have an apple. I don’t have a banana.", "Mình có một quả táo. Mình không có chuối."]] },
        { step: "Step 4 · Two · Hai", title: "two sandwiches", titleVi: "hai cái bánh mì kẹp", formula: "two + food + s / es",
          arrows: [["an apple", "two apples", "Nhiều món: bỏ a / an, thêm s."], ["a sandwich", "two sandwiches", "Từ tận cùng ch: thêm es."]],
          en: "Two or more: add s.", vi: "Từ hai trở lên: thêm s (hoặc es).", images: [img("two-sandwiches"), img("two-apples")],
          examples: [["I have two sandwiches and two apples.", "Mình có hai cái bánh mì kẹp và hai quả táo."]] },
      ], slides: [
        { step: 1, image: img("have"), top: "I have", build: [["[who:I]", "mình"], ["[be:have]", "có"], ["[key:a]", "một"], ["[plain:banana].", "quả chuối"]], vi: "Mình có một quả chuối." },
        { step: 2, images: [img("banana"), img("apple")], top: "a or an", line: "[key:a] [plain:banana]", line2: "[key:an] [plain:apple]", vi: "a banana nhưng an apple." },
        { step: 2, bad: "I have a apple.", line: "[who:I] [be:have] [key:an] [plain:apple].", vi: "apple bắt đầu bằng a → an apple." },
        { step: 2, image: img("egg"), top: "an egg", build: [["[who:I]", "mình"], ["[be:have]", "có"], ["[key:an]", "một"], ["[plain:egg].", "quả trứng"]], vi: "Mình có một quả trứng." },
        { step: 3, image: img("dont-have"), top: "Not!", build: [["[who:I]", "mình"], ["[be:don’t have]", "không có"], ["[key:a]", "một"], ["[plain:cookie].", "bánh quy"]], vi: "Mình không có bánh quy." },
        { step: 3, bad: "I not have an apple.", line: "[who:I] [be:don’t have] [key:an] [plain:apple].", vi: "Không có: dùng don’t have." },
        { step: 4, images: [img("sandwich"), img("two-sandwiches")], top: "Two", line: "[key:a] [plain:sandwich]", line2: "[key:two] [plain:sandwich|key:es]", vi: "Một cái bánh → hai cái bánh: thêm es." },
        { step: 4, image: img("two-apples"), top: "Two", line: "[who:I] [be:have] [key:two] [plain:apple|key:s].", vi: "Mình có hai quả táo." },
        { step: 2, image: img("orange"), ask: { q: "[key:a] [plain:or] [key:an]? [plain:orange]", a: "[who:I] [be:have] [key:an] [plain:orange]." }, vi: "a hay an?", aVi: "Mình có một quả cam." },
        { step: 3, image: img("drink"), ask: { q: "[who:I] [be:don’t have] [plain:…] [plain:drink].", a: "[who:I] [be:don’t have] [key:a] [plain:drink]." }, vi: "Mình không có … đồ uống.", aVi: "Mình không có đồ uống." },
      ] },
      builder: {
        how: "Pick a food and a tick or a cross, then tap the line to hear it.", howVi: "Chọn món ăn và dấu tích hoặc dấu chéo, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a food", labelVi: "Chọn món ăn", options: FOODS.map(([label, , , pic]) => ({ label, image: img(pic) })) },
          { label: "In the lunchbox?", labelVi: "Có trong hộp cơm không?", options: [{ label: "Yes ✓" }, { label: "No ✗" }] },
        ],
        rows: FOODS.flatMap(([food, art, fv, pic], i) => [
          { pick: [i, 0], q: `[who:I] [be:have] [key:${art}] [plain:${food}].`, qVi: `Mình có ${fv}.`, image: img(pic), tag: "have" },
          { pick: [i, 1], q: `[who:I] [be:don’t have] [key:${art}] [plain:${food}].`, qVi: `Mình không có ${fv.replace(/^một (quả|cái) /, "")}.`, image: img(pic), tag: "don’t have" },
        ]),
        legend: [["who", "I"], ["be", "have / don’t have"], ["key", "a / an"], ["plain", "the food"]],
        askLabel: "Say", askLabelVi: "Nói",
      },
      oops: { wrong: "I have two sandwich.", right: "I have two sandwiches.", tip: "Two or more: add es to sandwich.", tipVi: "Hai cái trở lên: sandwich thêm es." },
    },

    /* ---------- Lesson 3 · Words and song (page 74) ---------- */
    {
      id: "3", title: "Fruit for the festival", titleVi: "Trái cây cho ngày hội", sub: "More food for the lunchbox, and a song to sing.", subVi: "Thêm món cho hộp cơm, và một bài hát.",
      stop: img("song-1"), page: 74, cols: 3,
      words: [
        w("pear", "quả lê", "pear", "I have a pear.", "Mình có một quả lê.", { tag: "green" }),
        w("grapes", "quả nho", "grapes", "I have grapes.", "Mình có nho.", { tag: "green" }),
        w("tomato", "quả cà chua", "tomato", "I have a tomato.", "Mình có một quả cà chua.", { tag: "red" }),
        w("cherries", "quả anh đào", "cherries", "I have cherries.", "Mình có quả anh đào.", { tag: "red" }),
        w("pineapple", "quả dứa", "pineapple", "I have a big pineapple.", "Mình có một quả dứa to.", { tag: "yellow" }),
      ],
      song: {
        title: "What’s in your lunchbox?", titleVi: "Trong hộp cơm của bạn có gì?", source: "Lesson 3 song: our own words to sing with the class (the book’s song is not copied here).",
        verses: [
          ["What’s in your lunchbox?", "What’s in your lunchbox?", "I have a pear,", "I have a pear,", "And grapes for me!"],
          ["What’s in your lunchbox?", "What’s in your lunchbox?", "I have a tomato,", "I have a tomato,", "And cherries for me!"],
          ["What’s in your lunchbox?", "What’s in your lunchbox?", "I have a pineapple,", "A big pineapple,", "Lunch for you and me!"],
        ],
        lines: [
          { line: "I have a ___,", answer: "pear", image: img("song-1") },
          { line: "And ___ for me!", answer: "grapes", image: img("song-1") },
          { line: "I have a ___,", answer: "tomato", image: img("song-2") },
          { line: "And ___ for me!", answer: "cherries", image: img("song-2") },
          { line: "A big ___,", answer: "pineapple", image: img("song-3") },
        ],
      },
      grammar: { title: "What’s in your lunchbox?", titleVi: "Trong hộp cơm của bạn có gì?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s in your lunchbox?", titleVi: "Trong hộp cơm của bạn có gì?", formula: "What’s + in + your lunchbox? → I have + food.",
          arrows: [["What is", "What’s", "Viết ngắn: What’s."], ["What’s in your lunchbox?", "I have a pear.", "Trả lời bằng I have + món ăn."]],
          en: "Ask a friend about their lunch.", vi: "Hỏi bạn về bữa trưa của bạn.", image: img("song-1"),
          examples: [["What’s in your lunchbox?", "Trong hộp cơm của bạn có gì?"], ["I have a pear and grapes.", "Mình có một quả lê và nho."]] },
        { step: "Step 2 · One or many · Một hay nhiều", title: "a pear, grapes", titleVi: "một quả lê, nho", formula: "a + food → food + s",
          arrows: [["a grape", "grapes", "Nho có nhiều quả: thêm s."], ["a cherry", "cherries", "cherry → cherries: y đổi thành ies."], ["a grapes", "grapes", "Nhiều thì bỏ a."]], fix: [2],
          en: "One: a. Many: add s and no a.", vi: "Một: dùng a. Nhiều: thêm s, bỏ a.", images: [img("pear"), img("grapes"), img("cherries")],
          examples: [["I have a pear.", "Mình có một quả lê."], ["I have grapes and cherries.", "Mình có nho và anh đào."]] },
      ], slides: [
        { step: 1, image: img("song-1"), top: "Ask", build: [["[ask:What’s]", "cái gì"], ["[plain:in]", "ở trong"], ["[who:your]", "của bạn"], ["[key:lunchbox]?", "hộp cơm"]], vi: "Trong hộp cơm của bạn có gì?" },
        { step: 1, pair: ["What’s", "What is"], vi: "What’s là cách viết ngắn của What is.", say: "What’s. What is." },
        { step: 1, image: img("pear"), top: "Answer", line: "[who:I] [be:have] [key:a] [plain:pear].", vi: "Mình có một quả lê." },
        { step: 2, images: [img("pear"), img("grapes")], top: "One or many", line: "[key:a] [plain:pear]", line2: "[plain:grape|key:s]", vi: "Một quả lê, nhiều quả nho." },
        { step: 2, bad: "I have a grapes.", line: "[who:I] [be:have] [plain:grape|key:s].", vi: "Nhiều thì bỏ a." },
        { step: 2, image: img("cherries"), ask: { q: "[ask:What’s] [plain:in] [who:your] [key:lunchbox]?", a: "[who:I] [be:have] [plain:cherr|key:ies]." }, vi: "Trong hộp cơm của bạn có gì?", aVi: "Mình có quả anh đào." },
        { step: 1, image: img("pineapple"), ask: { q: "[ask:What’s] [plain:in] [who:your] [key:lunchbox]?", a: "[who:I] [be:have] [key:a] [plain:pineapple]." }, vi: "Trong hộp cơm của bạn có gì?", aVi: "Mình có một quả dứa." },
      ] },
      oops: { wrong: "I have a cherries.", right: "I have cherries.", tip: "Many cherries: no a.", tipVi: "Nhiều quả anh đào thì không dùng a." },
    },

    /* ---------- Lesson 4 · Phonics: ch (page 75) ---------- */
    {
      id: "4", title: "Charlie’s chick", titleVi: "Chú gà con của Charlie", sub: "The sound ch: chick, chair, teacher, lunchbox.", subVi: "Âm ch: chick, chair, teacher, lunchbox.",
      stop: img("chant"), page: 75, cols: 3,
      words: [
        w("Charlie", "Charlie (tên bạn nam)", "charlie", "Charlie has a chick.", "Charlie có một chú gà con.", { tag: "blue" }),
        w("chick", "gà con", "chick", "The chick is on a chair.", "Chú gà con ở trên ghế.", { tag: "yellow" }),
        w("chair", "cái ghế", "chair", "Sit on the chair.", "Ngồi lên ghế nhé.", { tag: "orange" }),
        w("teacher", "giáo viên", "teacher", "The teacher has a lunchbox.", "Cô giáo có một hộp cơm trưa.", { tag: "green" }),
        w("lunchbox", "hộp cơm trưa", "lunchbox", "Lunch, lunch, lunch!", "Bữa trưa, bữa trưa, bữa trưa!", { tag: "red" }),
      ],
      chant: {
        title: "Charlie’s chick", titleVi: "Chú gà con của Charlie", image: img("chant"),
        lines: [["Charlie has a chick,", "Charlie có một chú gà con,"], ["Chick, chick, chick!", "Gà con, gà con, gà con!"], ["The chick is on a chair,", "Chú gà con ở trên ghế,"], ["Chair, chair, chair!", "Ghế, ghế, ghế!"],
          ["The teacher has a lunchbox,", "Cô giáo có một hộp cơm trưa,"], ["Lunch, lunch, lunch!", "Bữa trưa, bữa trưa, bữa trưa!"], ["Charlie and the chick,", "Charlie và chú gà con,"], ["Munch, munch, munch!", "Nhóp nhép, nhóp nhép, nhóp nhép!"]],
        find: "Read the chant again. Tap every word with ch.", findVi: "Đọc lại bài vè. Chạm vào mọi từ có ch.",
        note: "Our own chant with the lesson’s ch words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các từ có ch của bài.",
      },
      sort: {
        title: "Where is ch?", titleVi: "ch nằm ở đâu?", how: "Tap a word, then tap where ch is: at the start or inside the word.", howVi: "Chạm vào một từ, rồi chọn ch ở đầu từ hay ở trong từ.",
        bins: [["at the start", "ở đầu từ"], ["inside", "ở trong từ"]],
        items: [["chick", "chick", 0], ["chair", "chair", 0], ["Charlie", "charlie", 0], ["teacher", "teacher", 1], ["lunchbox", "lunchbox", 1], ["lunch", "sandwich", 1]],
      },
      grammar: { title: "The sound ch", titleVi: "Âm ch", steps: [
        { step: "Step 1 · Start · Đầu từ", title: "ch at the start", titleVi: "ch ở đầu từ", formula: "ch + letters",
          arrows: [["_ ick", "chick", "Thêm ch ở đầu: ch-i-ck."], ["_ air", "chair", "Đọc: ch-air, chair."], ["_ arlie", "Charlie", "Tên riêng viết hoa: Charlie."]],
          en: "Say ch like a little train: ch, ch, ch.", vi: "Đọc ch như tiếng tàu hỏa nhỏ: ch, ch, ch.", images: [img("chick"), img("chair"), img("charlie")],
          examples: [["chick, chair, Charlie", "gà con, cái ghế, Charlie"]] },
        { step: "Step 2 · Inside · Trong từ", title: "ch inside a word", titleVi: "ch ở trong từ", formula: "letters + ch + letters",
          arrows: [["tea _ er", "teacher", "ch ở giữa: tea-ch-er."], ["lun _ box", "lunchbox", "ch ở giữa: lun-ch-box."], ["mun _", "munch", "ch ở cuối: mun-ch."]],
          en: "ch can be inside a word, too.", vi: "ch cũng có thể nằm trong từ.", images: [img("teacher"), img("lunchbox")],
          examples: [["teacher, lunchbox, lunch", "giáo viên, hộp cơm, bữa trưa"], ["The teacher has a lunchbox.", "Cô giáo có một hộp cơm trưa."]] },
      ], slides: [
        { step: 1, images: [img("chick"), img("chair")], top: "ch", build: [["[key:ch]", "âm ch"], ["[key:ch|plain:ick]", "chick"], ["[key:ch|plain:air]", "chair"]], vi: "ch đọc như tiếng tàu nhỏ: ch, ch, ch." },
        { step: 1, image: img("charlie"), top: "Charlie", line: "[key:Ch|plain:arlie] [be:has] [plain:a] [key:ch|plain:ick].", vi: "Charlie có một chú gà con." },
        { step: 2, image: img("teacher"), top: "Inside", line: "[plain:tea|key:ch|plain:er]", vi: "ch ở giữa từ teacher." },
        { step: 2, image: img("lunchbox"), top: "Inside", line: "[plain:lun|key:ch|plain:box]", vi: "ch ở giữa từ lunchbox." },
        { step: 1, image: img("chair"), ask: { q: "[plain:_ air]", a: "[key:ch|plain:air]" }, vi: "Thêm âm nào để thành cái ghế?", aVi: "chair: cái ghế." },
        { step: 2, image: img("teacher"), ask: { q: "[plain:tea _ er]", a: "[plain:tea|key:ch|plain:er]" }, vi: "Thêm âm nào để thành giáo viên?", aVi: "teacher: giáo viên." },
      ] },
      oops: { right: "ch = chick, chair, teacher", rightVi: "ch: chick, chair, teacher", tip: "c and h together make one sound: ch.", tipVi: "Hai chữ c và h đi cùng nhau tạo thành một âm: ch." },
    },

    /* ---------- Lesson 5 · Reading (page 76) ---------- */
    {
      id: "5", title: "Lucy and Sam’s lunch", titleVi: "Bữa trưa của Lucy và Sam", sub: "Read about two lunchboxes. Who has a cookie?", subVi: "Đọc về hai hộp cơm. Ai có bánh quy?",
      stop: img("picnic"), page: 76, cols: 4,
      words: [
        w("lunchtime", "giờ ăn trưa", "picnic", "It’s lunchtime at school.", "Đến giờ ăn trưa ở trường.", { tag: "blue", scene: true }),
        w("orange juice", "nước cam", "orange-juice", "My drink is orange juice.", "Đồ uống của mình là nước cam.", { tag: "orange" }),
        w("Yum!", "Ngon quá!", "lucy", "I have orange juice. Yum!", "Mình có nước cam. Ngon quá!", { tag: "yellow", say: "Yum!" }),
        w("Oh no!", "Ôi không!", "sam", "I don’t have a drink. Oh no!", "Mình không có đồ uống. Ôi không!", { tag: "red", say: "Oh no!" }),
      ],
      reading: {
        title: "My lunchbox", titleVi: "Hộp cơm của mình", source: "Lesson 5 reading: our own text with the unit’s words (the book’s text is not copied here).",
        people: [
          { name: "Lucy", image: img("lucy"), en: "Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum!",
            vi: "Chào các bạn, mình là Lucy. Đến giờ ăn trưa ở trường rồi. Đây là hộp cơm của mình. Mình có một cái bánh mì kẹp và một quả táo. Mình cũng có nho. Mình không có bánh quy. Mình có đồ uống. Đó là nước cam. Ngon quá!" },
          { name: "Sam", image: img("sam"), en: "Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!",
            vi: "Chào các bạn, mình là Sam. Đây là hộp cơm của mình. Mình có hai cái bánh mì kẹp. Mình có một quả chuối và một quả cam. Mình không có táo. Mình có một cái bánh quy! Mình không có đồ uống. Ôi không!" },
        ],
      },
      chart: {
        title: "What do Lucy and Sam have?", titleVi: "Lucy và Sam có gì?",
        foods: [["sandwich", "bánh mì kẹp", "sandwich"], ["apple", "táo", "apple"], ["grapes", "nho", "grapes"], ["banana", "chuối", "banana"], ["cookie", "bánh quy", "cookie"], ["drink", "đồ uống", "drink"]],
        rows: [["Lucy", ["yes", "yes", "yes", "-", "no", "yes"]], ["Sam", ["yes", "no", "-", "yes", "yes", "no"]]],
      },
      grammar: { title: "I have … and … / I don’t have …", titleVi: "Mình có … và … / Mình không có …", steps: [
        { step: "Step 1 · and · Và", title: "I have a sandwich and an apple.", titleVi: "Mình có bánh mì kẹp và táo.", formula: "I + have + food + and + food.",
          arrows: [["I have a sandwich. I have an apple.", "I have a sandwich and an apple.", "Hai câu giống nhau → nối bằng and."], ["food", "an apple", "Nhớ a / an trước mỗi món."]],
          en: "Use and to join two foods.", vi: "Dùng and để nối hai món.", image: img("lucy"),
          examples: [["I have a sandwich and an apple.", "Mình có một cái bánh mì kẹp và một quả táo."], ["I have a banana and an orange.", "Mình có một quả chuối và một quả cam."]] },
        { step: "Step 2 · too · Cũng", title: "I have grapes, too.", titleVi: "Mình cũng có nho.", formula: "I + have + food, + too.",
          arrows: [["I have grapes.", "I have grapes, too.", "Thêm một món nữa: thêm , too ở cuối."], ["I too have grapes.", "I have grapes, too.", "too đứng ở cuối câu."]], fix: [1],
          en: "Put too at the end.", vi: "too đứng ở cuối câu.", image: img("grapes"),
          examples: [["I have grapes, too.", "Mình cũng có nho."]] },
        { step: "Step 3 · Not · Không có", title: "I don’t have a drink.", titleVi: "Mình không có đồ uống.", formula: "I + don’t have + a / an + food.",
          arrows: [["I have an apple.", "I don’t have an apple.", "Không có: thêm don’t trước have."], ["I don’t have a drink.", "Oh no!", "Không có đồ uống thì buồn lắm."]],
          en: "Say what is not in the lunchbox.", vi: "Nói món không có trong hộp cơm.", image: img("sam"),
          examples: [["I don’t have an apple.", "Mình không có táo."], ["I don’t have a drink. Oh no!", "Mình không có đồ uống. Ôi không!"]] },
      ], slides: [
        { step: 1, image: img("lucy"), top: "and", build: [["[who:I] [be:have]", "mình có"], ["[key:a] [plain:sandwich]", "một bánh mì kẹp"], ["[plain:and]", "và"], ["[key:an] [plain:apple].", "một quả táo"]], vi: "Mình có một cái bánh mì kẹp và một quả táo." },
        { step: 2, image: img("grapes"), top: "too", line: "[who:I] [be:have] [plain:grapes], [key:too].", vi: "Mình cũng có nho." },
        { step: 3, image: img("sam"), top: "Oh no!", build: [["[who:I]", "mình"], ["[be:don’t have]", "không có"], ["[key:a] [plain:drink].", "đồ uống"]], vi: "Mình không có đồ uống." },
        { step: 1, image: img("sam"), ask: { q: "[who:Sam:] [who:I] [be:have] [key:a] [plain:banana] [plain:and] [plain:…]", a: "[plain:…] [key:an] [plain:orange]." }, vi: "Sam: Mình có một quả chuối và …", aVi: "… một quả cam." },
        { step: 3, image: img("lucy"), ask: { q: "[who:Lucy:] [who:I] [be:don’t have] [plain:…]", a: "[who:I] [be:don’t have] [key:a] [plain:cookie]." }, vi: "Lucy không có món gì?", aVi: "Mình không có bánh quy." },
      ] },
      oops: { wrong: "I have grapes too and a apple.", right: "I have an apple and grapes, too.", tip: "an apple; too goes at the end.", tipVi: "an apple; too đứng ở cuối câu." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 77) ---------- */
    {
      id: "6", title: "What’s in the bag?", titleVi: "Trong túi có gì?", sub: "Guess, listen and write: a or an?", subVi: "Đoán, nghe và viết: a hay an?",
      stop: img("mystery-bag"), page: 77, cols: 4,
      words: [
        w("ball", "quả bóng", "ball", "Is this a ball?", "Đây có phải quả bóng không?", { tag: "blue" }),
        w("umbrella", "cái ô", "umbrella", "It’s an umbrella.", "Đó là một cái ô.", { tag: "red" }),
        w("kite", "con diều", "kite", "It’s a kite.", "Đó là một con diều.", { tag: "green" }),
        w("ice cream", "kem", "ice-cream", "It’s an ice cream.", "Đó là một cây kem.", { tag: "orange" }),
      ],
      listen: {
        title: "Listen: a or an?", titleVi: "Nghe: a hay an?", image: img("mystery-bag"),
        how: "Tap a bag to hear the guess. Then choose a or an.", howVi: "Chạm vào túi để nghe đoán. Rồi chọn a hoặc an.",
        items: [
          ["apple", "apple", "an", "Is this a ball? No, it isn’t. It’s an apple."],
          ["ball", "ball", "a", "Is this an orange? No, it isn’t. It’s a ball."],
          ["egg", "egg", "an", "Is this a cookie? No, it isn’t. It’s an egg."],
          ["banana", "banana", "a", "Is this a banana? Yes, it is. It’s a banana."],
          ["orange", "orange", "an", "Is this a ball? No, it isn’t. It’s an orange."],
          ["kite", "kite", "a", "Is this an umbrella? No, it isn’t. It’s a kite."],
        ],
        note: "Our own listening lines, made from the Workbook’s example: Is this a ball? No, it isn’t. It’s an apple.", noteVi: "Lời nghe tự viết, theo câu mẫu trong sách bài tập.",
      },
      writing: {
        title: "Write a or an", titleVi: "Viết a hoặc an", how: "Tap a picture, then tap a or an.", howVi: "Chạm vào một hình, rồi chọn a hoặc an.",
        bins: [["a", "a"], ["an", "an"]],
        items: [["umbrella", "umbrella", 1], ["sandwich", "sandwich", 0], ["ice cream", "ice-cream", 1], ["cookie", "cookie", 0], ["egg", "egg", 1], ["kite", "kite", 0]],
      },
      speak: { cue: "Is this a ball?", cueVi: "Đây có phải quả bóng không?", reply: "No, it isn’t. It’s an apple.", replyVi: "Không phải. Đó là một quả táo." },
      grammar: { title: "Is this a …?", titleVi: "Đây có phải là … không?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Is this a ball?", titleVi: "Đây có phải quả bóng không?", formula: "Is + this + a / an + thing?",
          arrows: [["This is a ball.", "Is this a ball?", "Muốn hỏi thì đưa Is lên đầu."], ["thing", "an apple", "Nhớ a / an."]],
          en: "Ask about a thing in the bag.", vi: "Hỏi về đồ vật trong túi.", image: img("mystery-bag"),
          examples: [["Is this a ball?", "Đây có phải quả bóng không?"], ["Is this an orange?", "Đây có phải quả cam không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, it is. / No, it isn’t.", titleVi: "Phải. / Không phải.", formula: "Yes, + it is. → No, + it isn’t.",
          arrows: [["is not", "isn’t", "isn’t là viết tắt của is not."], ["Yes, it’s.", "Yes, it is.", "Trả lời Yes thì không viết tắt it’s."]], fix: [1],
          en: "Answer short with is or isn’t.", vi: "Trả lời ngắn bằng is hoặc isn’t.", images: [img("banana"), img("apple")],
          examples: [["Yes, it is.", "Phải."], ["No, it isn’t.", "Không phải."]] },
        { step: "Step 3 · Say it · Nói", title: "It’s an apple.", titleVi: "Đó là một quả táo.", formula: "It’s + a / an + thing.",
          arrows: [["It is", "It’s", "Viết ngắn: It’s."], ["No, it isn’t.", "No, it isn’t. It’s an apple.", "Nói thêm đó là cái gì."]],
          en: "Say what it is.", vi: "Nói đó là cái gì.", image: img("apple"),
          examples: [["No, it isn’t. It’s an apple.", "Không phải. Đó là một quả táo."], ["It’s a kite.", "Đó là một con diều."]] },
      ], slides: [
        { step: 1, image: img("mystery-bag"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:this]", "cái này"], ["[key:a]", "một"], ["[plain:ball]?", "quả bóng"]], vi: "Đây có phải quả bóng không?" },
        { step: 2, image: img("banana"), top: "Yes!", line: "[plain:Yes,] [who:it] [be:is].", vi: "Phải." },
        { step: 2, image: img("apple"), top: "No!", line: "[plain:No,] [who:it] [be:isn’t].", vi: "Không phải." },
        { step: 2, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 3, image: img("apple"), top: "It’s …", build: [["[who:It’s]", "đó là"], ["[key:an]", "một"], ["[plain:apple].", "quả táo"]], vi: "Đó là một quả táo." },
        { step: 3, bad: "It’s a umbrella.", line: "[who:It’s] [key:an] [plain:umbrella].", vi: "umbrella bắt đầu bằng u → an umbrella." },
        { step: 1, image: img("kite"), ask: { q: "[be:Is] [who:this] [key:an] [plain:umbrella]?", a: "[plain:No,] [who:it] [be:isn’t]. [who:It’s] [key:a] [plain:kite]." }, vi: "Đây có phải cái ô không?", aVi: "Không phải. Đó là một con diều." },
      ] },
      oops: { wrong: "It’s a egg.", right: "It’s an egg.", tip: "egg starts with e: an egg.", tipVi: "egg bắt đầu bằng e nên dùng an." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "lunchbox", options: ["lunchbox", "sandwich", "cookie"], image: "assets/img/lunchbox.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "sandwich", options: ["banana", "sandwich", "drink"], image: "assets/img/sandwich.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "drink", options: ["drink", "orange", "cookie"], image: "assets/img/drink.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "banana", options: ["orange", "lunchbox", "banana"], image: "assets/img/banana.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "cookie", options: ["cookie", "sandwich", "banana"], image: "assets/img/cookie.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "orange", options: ["drink", "orange", "lunchbox"], image: "assets/img/orange.webp" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Tim has a sandwich and a banana.", passage: "Rosy: It’s lunchtime! Let’s open our lunchboxes. Tim: I have a sandwich and a banana.", answer: "True", image: "assets/img/story-1.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: Rosy has two cookies.", passage: "Rosy: I have a sandwich, too. And I have an orange and two cookies.", answer: "True", image: "assets/img/story-2.webp", hint: "Read to the end." },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Billy has his lunchbox.", passage: "Billy: Oh no! I don’t have my lunchbox! Tim: Here, Billy. Have a cookie.", answer: "False", image: "assets/img/story-3.webp", hint: "Oh no! …" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Billy isn’t happy. Why?", passage: "Billy: Oh no! I don’t have my lunchbox! Tim: Here, Billy. Have a cookie.", answer: "He doesn’t have his lunchbox.", options: ["He doesn’t have his lunchbox.", "He doesn’t have a cookie.", "He has two lunchboxes."], image: "assets/img/story-3.webp", hint: "Read what Billy says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What does Mom have for Billy?", passage: "Mom: Billy! Here’s your lunchbox! Billy: Thank you, Mom! I have a drink and an apple. Yum!", answer: "his lunchbox", options: ["his lunchbox", "an orange", "a banana"], image: "assets/img/story-4.webp", hint: "Here’s your …!" },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "What does Tim give Billy?", passage: "Billy: Oh no! I don’t have my lunchbox! Tim: Here, Billy. Have a cookie.", answer: "a cookie", options: ["a cookie", "a drink", "a lunchbox"], image: "assets/img/story-3.webp", hint: "Have a …" },
    { id: "l1-13", lesson: "1", mode: "mc", prompt: "What does Billy have in his lunchbox?", passage: "Mom: Billy! Here’s your lunchbox! Billy: Thank you, Mom! I have a drink and an apple. Yum!", answer: "a drink and an apple", options: ["a drink and an apple", "two cookies", "a sandwich and a banana"], image: "assets/img/story-4.webp" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I have a sandwich and a banana.", words: ["I", "have", "a", "sandwich", "and", "a", "banana."] },
    { id: "l1-15", lesson: "1", mode: "blank", prompt: "Here’s your lunchbox! Billy: Thank ___!", answer: "you", image: "assets/img/lunchbox.webp", accept: ["you"], hint: "Thank ___!" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "I have ___ apple.", answer: "an", options: ["an", "a", "two"], image: "assets/img/apple.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "I have ___ banana.", answer: "a", options: ["a", "an", "two"], image: "assets/img/banana.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "I have ___ egg.", answer: "an", options: ["a", "an", "two"], image: "assets/img/egg.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "I have ___ orange.", answer: "an", options: ["an", "a", "two"], image: "assets/img/orange.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "I have ___ cookie.", answer: "a", options: ["an", "a", "two"], image: "assets/img/cookie.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "I have two ___.", answer: "sandwiches", options: ["sandwiches", "sandwich", "a sandwich"], image: "assets/img/two-sandwiches.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "I have two ___.", answer: "apples", options: ["apple", "apples", "an apple"], image: "assets/img/two-apples.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "✗ I ___ have a cookie.", answer: "don’t", options: ["don’t", "not", "am"], image: "assets/img/dont-have.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "an apple and an egg", options: ["an apple and an egg", "a apple and a egg", "an apple and a egg"], image: "assets/img/apple.webp", hint: "a, e → an" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "a banana", options: ["a banana", "an banana", "a bananas"], image: "assets/img/banana.webp" },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "I have an orange.", options: ["I have an orange.", "I have a orange.", "I has an orange."], image: "assets/img/orange.webp" },
    { id: "l2-12", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "I don’t have a drink.", options: ["I don’t have a drink.", "I not have a drink.", "I don’t have an drink."], image: "assets/img/drink.webp" },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "a or an? I have ___ egg.", answer: "an", accept: ["an"], image: "assets/img/egg.webp" },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t have a banana.", words: ["I", "don’t", "have", "a", "banana."] },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "I have two apples.", words: ["I", "have", "two", "apples."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "pear", options: ["pear", "tomato", "orange"], image: "assets/img/pear.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What are these?", answer: "grapes", options: ["cherries", "grapes", "bananas"], image: "assets/img/grapes.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "tomato", options: ["apple", "tomato", "pear"], image: "assets/img/tomato.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What are these?", answer: "cherries", options: ["cherries", "grapes", "cookies"], image: "assets/img/cherries.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "pineapple", options: ["banana", "pineapple", "orange"], image: "assets/img/pineapple.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What two fruits are in the lunchbox?", passage: "What’s in your lunchbox? What’s in your lunchbox? I have a pear, I have a pear, And grapes for me!", answer: "a pear and grapes", options: ["a pear and grapes", "a pear and cookies", "grapes and cherries"], image: "assets/img/song-1.webp", hint: "I have a … And …" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "What do they have with the tomato?", passage: "What’s in your lunchbox? What’s in your lunchbox? I have a tomato, I have a tomato, And cherries for me!", answer: "cherries", options: ["cherries", "grapes", "pears"], image: "assets/img/song-2.webp", hint: "And … for me!" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "What’s ___ your lunchbox?", answer: "in", options: ["in", "on", "is"], image: "assets/img/song-1.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "I have grapes.", options: ["I have grapes.", "I have a grapes.", "I have an grapes."], image: "assets/img/grapes.webp" },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: A pineapple is big.", answer: "True", image: "assets/img/pineapple.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "I have ___.", answer: "cherries", options: ["cherries", "a cherries", "an cherries"], image: "assets/img/cherries.webp", hint: "More than one: no a / an." },
    { id: "l3-12", lesson: "3", mode: "mc", prompt: "What’s in your lunchbox?", answer: "I have a pear.", options: ["I have a pear.", "Yes, it is.", "It’s lunchtime."], image: "assets/img/pear.webp" },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "What’s in your lunchbox? I have a ___. (quả dứa)", answer: "pineapple", accept: ["pineapple"], image: "assets/img/pineapple.webp" },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "What’s in your lunchbox?", words: ["What’s", "in", "your", "lunchbox?"] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has ch?", answer: "chick", options: ["chick", "kite", "duck"], image: "assets/img/chick.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "chair", options: ["chair", "chick", "teacher"], image: "assets/img/chair.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Who is this?", answer: "teacher", options: ["teacher", "Charlie", "chick"], image: "assets/img/teacher.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "_ _ ick", answer: "ch", options: ["ch", "sh", "th"], image: "assets/img/chick.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "tea _ _ er", answer: "ch", options: ["ch", "sh", "th"], image: "assets/img/teacher.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "lun _ _ box", answer: "ch", options: ["ch", "sh", "th"], image: "assets/img/lunchbox.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which two words start with ch?", answer: "chick and chair", options: ["chick and chair", "chick and teacher", "chair and cat"], hint: "Say them." },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "What does the teacher have?", passage: "The teacher has a lunchbox, Lunch, lunch, lunch!", answer: "a lunchbox", options: ["a lunchbox", "a chick", "a chair"], image: "assets/img/teacher.webp", hint: "The teacher has a …" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Where is the chick?", passage: "The chick is on a chair,", answer: "on a chair", options: ["on a chair", "in a lunchbox", "on the teacher"], image: "assets/img/chant.webp", hint: "The chick is on …" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Who has a chick?", passage: "Charlie has a chick, The teacher has a lunchbox,", answer: "Charlie", options: ["Charlie", "the teacher", "Rosy"], image: "assets/img/chant.webp", hint: "Read the first line." },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "Which word does NOT have ch?", answer: "banana", options: ["banana", "lunch", "Charlie"] },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "chair", image: "assets/img/chair.webp", accept: ["chair"] },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Charlie has a chick.", words: ["Charlie", "has", "a", "chick."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who has an apple?", passage: "Lucy: Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum! Sam: Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!", answer: "Lucy", options: ["Lucy", "Sam", "Lucy and Sam"], hint: "Look for “I have … an apple”." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Who has a cookie?", passage: "Lucy: Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum! Sam: Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!", answer: "Sam", options: ["Sam", "Lucy", "Lucy and Sam"], hint: "Look for “I have a cookie”." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What is Lucy’s drink?", passage: "Lucy: Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum!", answer: "orange juice", options: ["orange juice", "milk", "water"], hint: "Read the last two sentences." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "How many sandwiches does Sam have?", passage: "Sam: Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!", answer: "two", options: ["two", "one", "three"], hint: "Find the word sandwiches." },
    { id: "l5-05", lesson: "5", mode: "tf", prompt: "True or False: Lucy has grapes.", passage: "Lucy: Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum!", answer: "True", image: "assets/img/grapes.webp" },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: Sam has a drink.", passage: "Sam: Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!", answer: "False", image: "assets/img/sam.webp", hint: "Sam says: I don’t have a drink. Oh no!" },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Sam has a banana and an orange.", passage: "Sam: Hi, I’m Sam. This is my lunchbox. I have two sandwiches. I have a banana and an orange. I don’t have an apple. I have a cookie! I don’t have a drink. Oh no!", answer: "True", image: "assets/img/banana.webp" },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: Lucy has a cookie.", passage: "Lucy: Hi, I’m Lucy. It’s lunchtime at school. This is my lunchbox. I have a sandwich and an apple. I have grapes, too. I don’t have a cookie. I have a drink. It’s orange juice. Yum!", answer: "False", image: "assets/img/cookie.webp", hint: "Lucy says: I don’t have a cookie." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "I have a sandwich ___ an apple.", answer: "and", options: ["and", "too", "don’t"], image: "assets/img/sandwich.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "I have grapes, ___.", answer: "too", options: ["too", "and", "a"], image: "assets/img/grapes.webp" },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "We eat lunch now. It’s ___!", answer: "lunchtime", options: ["lunchtime", "a lunchbox", "a teacher"], image: "assets/img/picnic.webp", hint: "The time for lunch." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "I don’t have a drink. Oh ___!", answer: "no", accept: ["no"], hint: "You say it when you are sad." },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I have a banana and an orange.", words: ["I", "have", "a", "banana", "and", "an", "orange."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "ball", options: ["ball", "kite", "umbrella"], image: "assets/img/ball.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "umbrella", options: ["umbrella", "ice cream", "ball"], image: "assets/img/umbrella.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "kite", options: ["kite", "ball", "cookie"], image: "assets/img/kite.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "ice cream", options: ["ice cream", "orange", "egg"], image: "assets/img/ice-cream.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Is this a ball?", answer: "No, it isn’t.", options: ["No, it isn’t.", "Yes, it is.", "No, it is."], image: "assets/img/apple.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Is this a banana?", answer: "Yes, it is.", options: ["Yes, it is.", "No, it isn’t.", "Yes, it’s."], image: "assets/img/banana.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "It’s ___ umbrella.", answer: "an", options: ["an", "a", "two"], image: "assets/img/umbrella.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "It’s ___ kite.", answer: "a", options: ["a", "an", "two"], image: "assets/img/kite.webp" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "It’s ___ ice cream.", answer: "an", options: ["an", "a", "two"], image: "assets/img/ice-cream.webp" },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "isn’t = ___", answer: "is not", options: ["is not", "do not", "are not"] },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "It’s an umbrella.", options: ["It’s an umbrella.", "It’s a umbrella.", "It’s umbrella."], image: "assets/img/umbrella.webp", hint: "u → an" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Is this an egg? Yes, it ___.", answer: "is", accept: ["is"], image: "assets/img/egg.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Is this a ball?", words: ["Is", "this", "a", "ball?"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It’s an apple.", words: ["It’s", "an", "apple."] },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one is a drink?", answer: "orange juice", options: ["orange juice", "cookie", "pear"], image: "assets/img/orange-juice.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which one is a fruit?", answer: "pear", options: ["pear", "sandwich", "cookie"], image: "assets/img/pear.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "I have ___ orange and ___ banana.", answer: "an, a", options: ["an, a", "a, an", "an, an"], image: "assets/img/orange.webp" },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Which word has ch?", answer: "lunchbox", options: ["lunchbox", "sandwich", "apple"], image: "assets/img/lunchbox.webp" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Which word ends with ch?", answer: "lunch", options: ["lunch", "chick", "chair"], hint: "Say the end of the word." },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "I don’t have my lunchbox.", words: ["I", "don’t", "have", "my", "lunchbox."] },
    { id: "mx-07", lesson: "mix", mode: "blank", prompt: "I have two ___. (bánh mì kẹp)", answer: "sandwiches", accept: ["sandwiches"], image: "assets/img/two-sandwiches.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "Is this an apple? (✓)", answer: "Yes, it is.", options: ["Yes, it is.", "No, it isn’t.", "Yes, I do."], image: "assets/img/apple.webp" },
    { id: "mx-09", lesson: "mix", mode: "mc", prompt: "Here’s your lunchbox!", answer: "Thank you!", options: ["Thank you!", "Oh no!", "I don’t have."], image: "assets/img/story-4.webp" },
    { id: "mx-10", lesson: "mix", mode: "mc", prompt: "What’s in your lunchbox?", answer: "I have cherries.", options: ["I have cherries.", "I have a cherries.", "It’s cherries."], image: "assets/img/cherries.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit9-lunchbox-festival", title: "Lunchbox Festival", titleWords: ["Lunchbox", "Festival"], course: "Family and Friends 1, Unit 9",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a school lunchbox fair on the playground where the child packs a two-row bento box, one compartment per lesson",
      navigation: "the purple lid of a bento box seen from the top: six food compartments in two rows that fill up as the child listens, then three small tabs for the big review, the quiz bank and the games",
      signature: "the lunchbox packer: the child puts a food in the open lunchbox or crosses it out and builds I have a … / I don’t have an … with a and an lit; the big review lines up twelve lunchboxes on the festival table, and each right answer opens one",
      fonts: ["Montserrat Alternates", "Nunito"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["bento compartments with rounded corners", "food picks with little flags", "folded lunch notes", "bunting over the festival table", "elastic band round the lunchbox"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim and Billy at the school lunchbox festival, with lunchboxes on a long table under bunting", line: "Pack your lunchbox: open every word, and say what you have.", lineVi: "Xếp hộp cơm của em: mở từng từ mới và nói em có gì.", start: "Open the lunchbox", focus: "50% 45%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding up her lunchbox and smiling", hello: "Hi, I’m Rosy! Let’s pack a lunchbox.", helloVi: "Chào em, mình là Rosy! Cùng xếp hộp cơm nhé." },
    lessons,
    final: {
      intro: "The festival table: every right answer opens one lunchbox.", introVi: "Bàn tiệc ngày hội: mỗi câu đúng mở được một hộp cơm.",
      stop: img("festival"),
      summary: [
        { lesson: "Lunchtime!", lessonVi: "Đến giờ ăn trưa!", cue: "Oh no! I don’t have my lunchbox!", cueVi: "Ôi không! Em không có hộp cơm!", reply: "Billy! Here’s your lunchbox!", replyVi: "Billy ơi! Hộp cơm của con đây!", key: "I have a sandwich and a banana.", keyVi: "Mình có bánh mì kẹp và chuối." },
        { lesson: "I have an apple", lessonVi: "Mình có một quả táo", cue: "I have an apple.", cueVi: "Mình có một quả táo.", reply: "I don’t have a banana.", replyVi: "Mình không có chuối.", key: "a banana, an apple, two apples", keyVi: "a trước phụ âm, an trước a, e, i, o, u" },
        { lesson: "Fruit for the festival", lessonVi: "Trái cây cho ngày hội", cue: "What’s in your lunchbox?", cueVi: "Trong hộp cơm của bạn có gì?", reply: "I have a pear and grapes.", replyVi: "Mình có một quả lê và nho.", key: "a pear, grapes, cherries", keyVi: "Một: a. Nhiều: thêm s." },
        { lesson: "Charlie’s chick", lessonVi: "Chú gà con của Charlie", cue: "Charlie has a chick.", cueVi: "Charlie có một chú gà con.", reply: "The chick is on a chair.", replyVi: "Chú gà con ở trên ghế.", key: "ch: chick, chair, teacher, lunchbox", keyVi: "Âm ch ở đầu hoặc trong từ." },
        { lesson: "Lucy and Sam’s lunch", lessonVi: "Bữa trưa của Lucy và Sam", cue: "I have a sandwich and an apple.", cueVi: "Mình có bánh mì kẹp và táo.", reply: "I have grapes, too.", replyVi: "Mình cũng có nho.", key: "and joins, too goes at the end", keyVi: "and để nối, too ở cuối câu." },
        { lesson: "What’s in the bag?", lessonVi: "Trong túi có gì?", cue: "Is this a ball?", cueVi: "Đây có phải quả bóng không?", reply: "No, it isn’t. It’s an apple.", replyVi: "Không phải. Đó là một quả táo.", key: "Yes, it is. / No, it isn’t.", keyVi: "isn’t = is not" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "lunchbox",
      items: [
        { word: "sandwich", vi: "bánh mì kẹp", image: img("sandwich") }, { word: "banana", vi: "quả chuối", image: img("banana") }, { word: "cookie", vi: "bánh quy", image: img("cookie") },
        { word: "orange", vi: "quả cam", image: img("orange") }, { word: "drink", vi: "đồ uống", image: img("drink") }, { word: "apple", vi: "quả táo", image: img("apple") },
        { word: "egg", vi: "quả trứng", image: img("egg") }, { word: "pear", vi: "quả lê", image: img("pear") }, { word: "grapes", vi: "quả nho", image: img("grapes") },
        { word: "tomato", vi: "quả cà chua", image: img("tomato") }, { word: "cherries", vi: "quả anh đào", image: img("cherries") }, { word: "pineapple", vi: "quả dứa", image: img("pineapple") },
      ],
      board: "{n} of {total} lunchboxes open", boardVi: "Đã mở {n}/{total} hộp cơm",
      got: "Yum! A lunchbox opens: {word}!", gotVi: "Ngon quá! Một hộp cơm mở ra: {vi}!",
      all: "Every lunchbox is open. Happy lunchbox festival!", allVi: "Mọi hộp cơm đều đã mở. Chúc mừng ngày hội hộp cơm!",
      some: "Keep going: answer to open a lunchbox.", someVi: "Tiếp tục nào: trả lời đúng để mở hộp cơm.",
      again: "Close them and play again", againVi: "Đóng lại và chơi lại",
      how: "Answer the question. A right answer opens one lunchbox.",
      finish: "Happy lunchtime!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions: QUESTIONS,
  };
})();
