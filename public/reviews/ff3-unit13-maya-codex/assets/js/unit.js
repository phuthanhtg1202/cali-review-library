/* The Secret Maya Book: Family and Friends 3, Unit 13 “The Ancient Mayans” (Student Book pages 104–109).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/codex.js.
   Words, grammar points and topics follow the book's six lessons (Teacher's Book pages 128–133). The story, song, chant,
   reading, listening and writing texts were written for this review: they are not the book's own texts.
   Every picture and icon under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word stone: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3a2016", accent1: "#f2b823", accent2: "#2c6e49", accent3: "#ee7b5c", accent4: "#0d6b8a", paper: "#e8ece3", ink: "#22150f" };

  const OURS = "A text written for this review. The book has its own.";
  const OURS_VI = "Bài do giáo viên soạn để ôn tập, không phải bài trong sách.";

  const story = {
    title: "The secret message", titleVi: "Lời nhắn bí mật", right: ["Max"], source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "Amy holds an old folded book; Max and Holly look at it", lines: [
        ["Amy", "Look! It’s a very old message.", "Nhìn này! Một lời nhắn rất cổ."],
        ["Max", "We can’t read it. There are only pictures!", "Mình không đọc được. Toàn là hình!"],
        ["Holly", "The Ancient Mayans used pictures to write.", "Người Maya cổ đại dùng hình để viết."]] },
      { image: img("story-2"), alt: "Holly points at a picture of a pot in the old book", lines: [
        ["Holly", "Look. This picture is a pot of soup.", "Nhìn này. Hình này là một nồi súp."],
        ["Amy", "And this picture is a fire.", "Còn hình này là ngọn lửa."],
        ["Max", "I want to know more!", "Mình muốn biết thêm!"]] },
      { image: img("story-3"), alt: "The three friends cut vegetables in a kitchen", lines: [
        ["Amy", "Let’s cook the soup!", "Mình cùng nấu súp đi!"],
        ["Holly", "I love cooking!", "Mình thích nấu ăn lắm!"],
        ["Max", "Oh no. I hate beans.", "Ôi không. Mình ghét đậu."]] },
      { image: img("story-4"), alt: "A big pot of soup on the table; Max looks worried", lines: [
        ["Amy", "We finished the soup!", "Chúng mình nấu xong súp rồi!"],
        ["Holly", "Try it, Max.", "Ăn thử đi, Max."]] },
      { image: img("story-5"), alt: "Max smiles with a spoon; Amy and Holly laugh", lines: [
        ["Max", "Wow! I didn’t hate it. I loved it!", "Ồ! Mình không ghét đâu. Mình thích lắm!"],
        ["Holly", "You wanted beans after all!", "Hóa ra bạn cũng muốn ăn đậu!"]] },
      { image: img("story-6"), alt: "The friends read the last page of the old book and cheer", lines: [
        ["Amy", "The message says: We lived here. We cooked here. We laughed here.", "Lời nhắn viết: Chúng tôi đã sống ở đây. Đã nấu ăn ở đây. Đã cười ở đây."],
        ["Max", "We read the secret message!", "Chúng mình đọc được lời nhắn bí mật rồi!"]] },
    ],
  };

  const song = {
    title: "My birthday yesterday", titleVi: "Sinh nhật hôm qua của mình", source: OURS, sourceVi: OURS_VI,
    note: "Read it with a beat and clap.", noteVi: "Đọc theo nhịp và vỗ tay.",
    listenFor: ["played", "danced", "laughed", "didn’t"],
    lines: [
      ["Yesterday was my birthday, hooray!", "Hôm qua là sinh nhật mình, hoan hô!"],
      ["I played with my friends all day.", "Mình chơi với bạn cả ngày."],
      ["We danced, we laughed, we clapped along,", "Chúng mình nhảy, cười và vỗ tay,"],
      ["and then we sang a birthday song.", "rồi cùng hát bài mừng sinh nhật."],
      ["I didn’t work, I didn’t cook,", "Mình không làm việc, không nấu ăn,"],
      ["I didn’t open any book.", "mình không mở cuốn sách nào."],
      ["I opened presents, big and small.", "Mình mở quà to, quà nhỏ."],
      ["Yesterday was best of all!", "Hôm qua là ngày vui nhất!"],
    ],
    gaps: [
      { line: "I ___ with my friends all day.", answer: "played", other: "stayed" },
      { line: "We ___, we laughed, we clapped along.", answer: "danced", other: "jumped" },
      { line: "I ___ work, I didn’t cook.", answer: "didn’t", other: "did" },
      { line: "I ___ presents, big and small.", answer: "opened", other: "open" },
    ],
  };

  const chant = {
    title: "Snow on my nose", titleVi: "Tuyết trên mũi mình", source: OURS, sourceVi: OURS_VI,
    lines: [
      ["Snow on my nose, snow on my coat,", "Tuyết trên mũi, tuyết trên áo khoác,"],
      ["snow on a goat in a little boat!", "tuyết trên chú dê ngồi trong thuyền nhỏ!"],
      ["Snow on a stone, snow on a bone,", "Tuyết trên hòn đá, tuyết trên khúc xương,"],
      ["throw a snowball, then go home!", "ném quả bóng tuyết rồi về nhà!"],
    ],
  };

  const reading = {
    title: "Hammocks", titleVi: "Những chiếc võng", source: OURS, sourceVi: OURS_VI,
    ideas: [
      { line: "People made hammocks from the bark of trees.", vi: "Người ta làm võng từ vỏ cây.", yes: true, proof: 1 },
      { line: "Sailors used hammocks on their ships.", vi: "Thủy thủ dùng võng trên tàu.", yes: true, proof: 2 },
      { line: "Hammocks are very heavy.", vi: "Võng rất nặng.", yes: false, proof: 2 },
    ],
    parts: [
      { heading: "What is a hammock?", headingVi: "Võng là gì?", image: img("read-1"),
        en: "A hammock is a bed. It hangs between two trees. It is soft and it moves gently.",
        vi: "Võng là một loại giường. Nó mắc giữa hai cái cây. Nó mềm và đung đưa nhẹ nhàng." },
      { heading: "Mayan life", headingVi: "Đời sống người Maya", image: img("read-2"),
        en: "A long time ago, the Ancient Mayans used hammocks. They made them from the bark of trees. The hammocks were light, so it was easy to carry them.",
        vi: "Ngày xưa, người Maya cổ đại dùng võng. Họ làm võng từ vỏ cây. Võng nhẹ nên mang đi rất dễ." },
      { heading: "Hammocks in Europe", headingVi: "Võng đến châu Âu", image: img("read-3"),
        en: "Later, sailors from Europe saw hammocks. They used them on their ships. Wooden beds were heavy and hard. Hammocks were light and soft.",
        vi: "Sau này, thủy thủ châu Âu nhìn thấy võng. Họ dùng võng trên tàu. Giường gỗ thì nặng và cứng. Võng thì nhẹ và mềm." },
      { heading: "Hammocks today", headingVi: "Võng ngày nay", image: img("read-4"),
        en: "Today, people love hammocks. They put them in their backyards. It is difficult to get up from a soft hammock!",
        vi: "Ngày nay, người ta rất thích võng. Họ mắc võng ở sân sau. Nằm võng êm quá nên khó mà dậy được!" },
    ],
  };

  const listening = {
    title: "Yesterday at school", titleVi: "Hôm qua ở trường", source: OURS, sourceVi: OURS_VI,
    script: [
      "Yesterday at school was a funny day.",
      "First, we played soccer in the yard.",
      "Then we had math. The question was very difficult!",
      "After that, I painted a picture of a Mayan city.",
      "At the end of the day, my friend told a joke and we laughed and laughed.",
    ],
    pictures: [
      { id: "a", image: img("listen-a"), alt: "A boy paints a picture of a stone city", order: 3, en: "I painted a picture." },
      { id: "b", image: img("listen-b"), alt: "Two friends laugh together", order: 4, en: "We laughed." },
      { id: "c", image: img("listen-c"), alt: "Children play soccer in a school yard", order: 1, en: "We played soccer." },
      { id: "d", image: img("listen-d"), alt: "A boy looks hard at a math question on the board", order: 2, en: "We had math." },
    ],
    speaking: [
      { image: img("day-1"), alt: "Tom cooks eggs", en: "Tom cooked breakfast.", vi: "Tom đã nấu bữa sáng." },
      { image: img("day-2"), alt: "Tom walks to school", en: "Tom walked to school.", vi: "Tom đã đi bộ đến trường." },
      { image: img("day-3"), alt: "Tom uses a computer", en: "Tom used a computer.", vi: "Tom đã dùng máy tính." },
      { image: img("day-4"), alt: "Tom plays the guitar", en: "Tom played the guitar.", vi: "Tom đã chơi ghi-ta." },
      { image: img("day-5"), alt: "Tom watches TV", en: "Tom watched TV.", vi: "Tom đã xem TV." },
      { image: img("day-6"), alt: "Tom listens to music", en: "Tom listened to music.", vi: "Tom đã nghe nhạc." },
    ],
  };

  const writing = {
    title: "Then and now", titleVi: "Ngày xưa và ngày nay",
    note: "Choose words to build your paragraph. Then copy it into your notebook.", noteVi: "Chọn từ để ghép đoạn văn, rồi chép vào vở.",
    frames: [
      { before: "A long time ago, the Mayans slept in", after: ".", options: ["hammocks", "stone houses"] },
      { before: "They cooked", after: ".", options: ["corn soup", "beans"] },
      { before: "They didn’t use", after: ".", options: ["computers", "cars"] },
      { before: "Today, I use", after: ".", options: ["a computer", "a phone"] },
      { before: "Yesterday, I played", after: ".", options: ["soccer", "chess"] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words & story (page 104) ---------- */
    {
      id: "1", title: "The secret message", titleVi: "Lời nhắn bí mật", sub: "Eight verbs, and a message made of pictures", subVi: "Tám động từ và một lời nhắn bằng hình",
      stop: img("story-1"), page: 104, cols: 4,
      words: [
        w("start", "bắt đầu", "start", "We start school at eight.", "Chúng mình bắt đầu học lúc tám giờ."),
        w("finish", "làm xong, kết thúc", "finish", "I finish my homework.", "Mình làm xong bài tập."),
        w("love", "rất thích, yêu", "love", "I love corn soup.", "Mình rất thích súp ngô."),
        w("hate", "ghét", "hate", "Max hates beans.", "Max ghét đậu."),
        w("want", "muốn", "want", "I want a new book.", "Mình muốn một cuốn sách mới."),
        w("use", "dùng", "use", "We use a pencil to draw.", "Chúng mình dùng bút chì để vẽ."),
        w("laugh", "cười", "laugh", "We laugh at the funny monkey.", "Chúng mình cười chú khỉ ngộ nghĩnh."),
        w("live", "sống", "live", "I live in a small house.", "Mình sống trong một ngôi nhà nhỏ."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask what it is", titleVi: "Hỏi đó là gì", formula: "What’s + this? → It’s + a message.",
          arrows: [["this", "What’s this?", "Muốn biết vật gì: hỏi What’s this?"], ["a message", "It’s a message.", "Trả lời bằng It’s + tên vật."]],
          en: "Ask What’s this? to find out.", vi: "Hỏi What’s this? để tìm hiểu.", image: img("story-1"),
          examples: [["What’s this?", "Đây là gì?"], ["It’s a very old message.", "Đó là một lời nhắn rất cổ."]] },
        { step: "Step 2 · Like · Thích", title: "Say love or hate", titleVi: "Nói thích hay ghét", formula: "I + love / hate + soup.",
          arrows: [["soup", "I love soup.", "Rất thích: thêm I love phía trước."], ["beans", "I hate beans.", "Rất không thích: I hate."]],
          en: "Use love and hate for feelings.", vi: "Dùng love và hate để nói cảm xúc.", image: img("love"),
          examples: [["I love cooking!", "Mình thích nấu ăn lắm!"], ["I hate beans.", "Mình ghét đậu."]] },
        { step: "Step 3 · Want · Muốn", title: "Say what you want", titleVi: "Nói em muốn gì", formula: "I + want to + know more.",
          arrows: [["I know.", "I want to know.", "Muốn làm gì: thêm want to trước động từ."], ["I cook.", "I want to cook.", "Sau want to là động từ nguyên mẫu."]],
          en: "Say I want to before a verb.", vi: "Dùng I want to trước một động từ.", image: img("want"),
          examples: [["I want to know more!", "Mình muốn biết thêm!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[ask:What’s]", "là cái gì"], ["[who:this]?", "đây"]], vi: "Đây là gì?" },
        { step: 1, image: img("story-1"), top: "Answer", build: [["[who:It|be:’s]", "đó là"], ["[plain:a]", "một"], ["[key:message].", "lời nhắn"]], vi: "Đó là một lời nhắn." },
        { step: 2, image: img("love"), top: "Love", build: [["[who:I]", "mình"], ["[key:love]", "rất thích"], ["[plain:soup].", "súp"]], vi: "Mình rất thích súp." },
        { step: 2, image: img("hate"), top: "Hate", line: "[who:I] [key:hate] [plain:beans].", vi: "Mình ghét đậu." },
        { step: 3, image: img("want"), top: "Want to", build: [["[who:I]", "mình"], ["[be:want to]", "muốn"], ["[key:know]", "biết"], ["[plain:more].", "thêm"]], vi: "Mình muốn biết thêm." },
        { step: 1, image: img("story-2"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It|be:’s] [plain:a pot of soup]." }, vi: "Đây là gì?", aVi: "Đó là một nồi súp." },
        { step: 2, image: img("story-3"), ask: { q: "[ask:What] [be:does] [who:Max] [key:hate]?", a: "[who:He] [key:hates] [plain:beans]." }, vi: "Max ghét gì?", aVi: "Bạn ấy ghét đậu." },
      ] },
      story,
      oops: { wrong: "He hate beans.", right: "He hates beans.", tip: "With he or she, add -s to the verb.", tipVi: "Với he hoặc she, thêm -s vào động từ." },
    },

    /* ---------- Lesson 2 · Grammar (page 105) ---------- */
    {
      id: "2", title: "A long time ago", titleVi: "Ngày xửa ngày xưa", sub: "Add -ed for the past, or say didn’t", subVi: "Thêm -ed cho quá khứ, hoặc nói didn’t",
      stop: img("long-ago"), page: 105, cols: 3,
      words: [
        w("a long time ago", "ngày xưa, lâu lắm rồi", "long-ago", "They lived here a long time ago.", "Họ đã sống ở đây từ rất lâu rồi."),
        w("apartment", "căn hộ", "apartment", "They didn’t live in apartments.", "Họ không sống trong căn hộ."),
        w("cook", "nấu ăn", "cook", "They cooked soup.", "Họ đã nấu súp."),
        w("work", "làm việc", "work", "They worked in the fields.", "Họ đã làm việc trên đồng."),
        w("play", "chơi", "play", "The children played ball.", "Trẻ em đã chơi bóng."),
        w("watch", "xem", "watch", "They didn’t watch TV.", "Họ không xem TV."),
      ],
      grammar: { title: "The past: -ed and didn’t", titleVi: "Quá khứ: -ed và didn’t", steps: [
        { step: "Step 1 · -ed · Thêm -ed", title: "Add -ed", titleVi: "Thêm -ed", formula: "They + verb + ed",
          arrows: [["work", "worked", "Chuyện đã qua: thêm ed."], ["play", "played", "Cũng thêm ed."], ["cook", "cooked", "Cũng thêm ed."]],
          en: "Add -ed to talk about the past.", vi: "Thêm -ed để nói về chuyện đã qua.", image: img("work"),
          examples: [["They worked in the fields.", "Họ đã làm việc trên đồng."], ["They cooked soup.", "Họ đã nấu súp."]] },
        { step: "Step 2 · -d · Chỉ thêm -d", title: "After e, add -d", titleVi: "Sau chữ e, thêm -d", formula: "They + verb with e + d",
          arrows: [["live", "lived", "Đã có chữ e: chỉ thêm d."], ["love", "loved", "Đã có chữ e: chỉ thêm d."], ["use", "used", "Đã có chữ e: chỉ thêm d."]],
          en: "If the verb ends in e, just add -d.", vi: "Nếu động từ tận cùng là e, chỉ thêm -d.", image: img("live"),
          examples: [["They lived 5,000 years ago.", "Họ đã sống cách đây 5.000 năm."], ["They used stones.", "Họ đã dùng đá."]] },
        { step: "Step 3 · didn’t · Không", title: "didn’t + verb", titleVi: "didn’t + động từ", formula: "They + didn’t + verb",
          arrows: [["They lived", "They didn’t live", "Câu phủ định: thêm didn’t."], ["lived", "live", "Sau didn’t, động từ bỏ -d."], ["did not", "didn’t", "Viết tắt của did not."]],
          en: "After didn’t, the verb has no -ed.", vi: "Sau didn’t, động từ không có -ed.", image: img("apartment"),
          examples: [["They didn’t live in apartments.", "Họ không sống trong căn hộ."], ["They didn’t watch TV.", "Họ không xem TV."]] },
      ], slides: [
        { step: 1, pair: ["work", "worked"], mark: "→", vi: "làm việc, đã làm việc", say: "work. worked." },
        { step: 1, image: img("cook"), top: "Add -ed", build: [["[who:They]", "họ"], ["[key:cook|be:ed]", "đã nấu"], ["[plain:soup].", "súp"]], vi: "Họ đã nấu súp." },
        { step: 1, image: img("play"), line: "[who:They] [key:play|be:ed] [plain:ball].", vi: "Họ đã chơi bóng." },
        { step: 2, pair: ["live", "lived"], mark: "→", vi: "Chỉ thêm -d", say: "live. lived." },
        { step: 2, image: img("live"), top: "Just -d", build: [["[who:They]", "họ"], ["[key:live|be:d]", "đã sống"], ["[plain:here].", "ở đây"]], vi: "Họ đã sống ở đây." },
        { step: 3, pair: ["did not", "didn’t"], vi: "didn’t là cách viết ngắn của did not", say: "did not. didn’t." },
        { step: 3, image: img("apartment"), top: "Didn’t", build: [["[who:They]", "họ"], ["[be:didn’t]", "đã không"], ["[key:live]", "sống"], ["[plain:in apartments].", "trong căn hộ"]], vi: "Họ không sống trong căn hộ." },
        { step: 3, bad: "They didn’t watched TV.", line: "[who:They] [be:didn’t] [key:watch] [plain:TV].", vi: "Sau didn’t, không thêm -ed." },
        { step: 1, image: img("work"), ask: { q: "[plain:work] → ?", a: "[key:work|be:ed]" }, vi: "Quá khứ của work là gì?", aVi: "đã làm việc" },
        { step: 2, image: img("love"), ask: { q: "[plain:love] → ?", a: "[key:love|be:d]" }, vi: "Quá khứ của love là gì?", aVi: "đã rất thích" },
        { step: 3, image: img("watch"), ask: { q: "[who:They] [key:watched] [plain:TV].", a: "[who:They] [be:didn’t] [key:watch] [plain:TV]." }, vi: "Đổi sang câu phủ định.", aVi: "Họ không xem TV." },
      ] },
      builder: {
        how: "Pick a verb, then pick did or didn’t. Watch the small -ed stone.", howVi: "Chọn một động từ, rồi chọn có hay không. Để ý viên đá -ed nhỏ.",
        pickers: [
          { label: "Pick a verb", labelVi: "Chọn động từ", options: [
            { label: "live", image: img("live") }, { label: "cook", image: img("cook") }, { label: "work", image: img("work") },
            { label: "play", image: img("play") }, { label: "use", image: img("use") }, { label: "watch", image: img("watch") }] },
          { label: "Did they?", labelVi: "Họ có làm không?", options: [{ label: "did" }, { label: "didn’t" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[who:They] [key:live|be:d] [plain:in stone houses].", qVi: "Họ đã sống trong nhà đá." },
          { pick: [0, 1], q: "[who:They] [be:didn’t] [key:live] [plain:in apartments].", qVi: "Họ không sống trong căn hộ." },
          { pick: [1, 0], q: "[who:They] [key:cook|be:ed] [plain:corn soup].", qVi: "Họ đã nấu súp ngô." },
          { pick: [1, 1], q: "[who:They] [be:didn’t] [key:cook] [plain:pizza].", qVi: "Họ không nấu pizza." },
          { pick: [2, 0], q: "[who:They] [key:work|be:ed] [plain:in the fields].", qVi: "Họ đã làm việc trên đồng." },
          { pick: [2, 1], q: "[who:They] [be:didn’t] [key:work] [plain:in offices].", qVi: "Họ không làm việc ở văn phòng." },
          { pick: [3, 0], q: "[who:They] [key:play|be:ed] [plain:ball games].", qVi: "Họ đã chơi bóng." },
          { pick: [3, 1], q: "[who:They] [be:didn’t] [key:play] [plain:computer games].", qVi: "Họ không chơi game máy tính." },
          { pick: [4, 0], q: "[who:They] [key:use|be:d] [plain:stones].", qVi: "Họ đã dùng đá." },
          { pick: [4, 1], q: "[who:They] [be:didn’t] [key:use] [plain:phones].", qVi: "Họ không dùng điện thoại." },
          { pick: [5, 0], q: "[who:They] [key:watch|be:ed] [plain:the stars].", qVi: "Họ đã ngắm sao." },
          { pick: [5, 1], q: "[who:They] [be:didn’t] [key:watch] [plain:TV].", qVi: "Họ không xem TV." },
        ],
        legend: [["who", "who"], ["be", "-d, -ed, didn’t"], ["key", "the verb"], ["plain", "the rest"]],
      },
      oops: { wrong: "They didn’t lived in apartments.", right: "They didn’t live in apartments.", tip: "didn’t + verb. No -ed after didn’t.", tipVi: "didn’t + động từ nguyên mẫu. Không thêm -ed." },
    },

    /* ---------- Lesson 3 · Grammar & song (page 106) ---------- */
    {
      id: "3", title: "My yesterday", titleVi: "Ngày hôm qua của mình", sub: "Say what you did and didn’t do", subVi: "Nói việc em đã làm và không làm",
      stop: img("party"), page: 106, cols: 3,
      words: [
        w("birthday", "sinh nhật", "birthday", "Yesterday was my birthday.", "Hôm qua là sinh nhật mình."),
        w("party", "bữa tiệc", "party", "I had a party with my friends.", "Mình tổ chức tiệc với các bạn."),
        w("present", "món quà", "present", "I opened my presents.", "Mình đã mở quà."),
        w("balloon", "bóng bay", "balloon", "We played with balloons.", "Chúng mình đã chơi bóng bay."),
        w("dance", "nhảy múa", "dance", "We danced all day.", "Chúng mình nhảy cả ngày."),
        w("song", "bài hát", "song", "We sang a birthday song.", "Chúng mình đã hát bài mừng sinh nhật."),
      ],
      grammar: { title: "What I did yesterday", titleVi: "Hôm qua mình làm gì", steps: [
        { step: "Step 1 · Did · Đã làm", title: "Say what you did", titleVi: "Nói việc đã làm", formula: "I + verb + ed + yesterday",
          arrows: [["play soccer", "played soccer", "Hôm qua đã làm: thêm ed."], ["dance", "danced", "Có chữ e: thêm d."]],
          en: "Put yesterday at the end.", vi: "Đặt yesterday ở cuối câu.", image: img("play"),
          examples: [["I played soccer yesterday.", "Hôm qua mình chơi bóng đá."], ["I watched TV.", "Mình đã xem TV."]] },
        { step: "Step 2 · Didn’t · Không làm", title: "Say what you didn’t do", titleVi: "Nói việc không làm", formula: "I + didn’t + verb + yesterday",
          arrows: [["I cooked.", "I didn’t cook.", "Không làm: didn’t + động từ."], ["I helped.", "I didn’t help.", "Bỏ -ed sau didn’t."]],
          en: "Use didn’t + verb.", vi: "Dùng didn’t + động từ.", image: img("cook"),
          examples: [["I didn’t cook yesterday.", "Hôm qua mình không nấu ăn."], ["I didn’t listen to music.", "Mình không nghe nhạc."]] },
        { step: "Step 3 · But · Nhưng", title: "Join with but", titleVi: "Nối bằng but", formula: "I + verb + ed + , but I didn’t + verb",
          arrows: [["I played. I didn’t work.", "I played, but I didn’t work.", "Hai ý trái nhau: nối bằng but."]],
          en: "Use but for the other thing.", vi: "Dùng but cho việc trái ngược.", image: img("party"),
          examples: [["I danced, but I didn’t sing.", "Mình đã nhảy, nhưng không hát."]] },
      ], slides: [
        { step: 1, image: img("play"), top: "I did", build: [["[who:I]", "mình"], ["[key:play|be:ed]", "đã chơi"], ["[plain:soccer]", "bóng đá"], ["[ask:yesterday].", "hôm qua"]], vi: "Hôm qua mình chơi bóng đá." },
        { step: 1, image: img("dance"), line: "[who:We] [key:dance|be:d] [ask:yesterday].", vi: "Hôm qua chúng mình đã nhảy." },
        { step: 2, image: img("cook"), top: "I didn’t", build: [["[who:I]", "mình"], ["[be:didn’t]", "đã không"], ["[key:cook]", "nấu ăn"], ["[ask:yesterday].", "hôm qua"]], vi: "Hôm qua mình không nấu ăn." },
        { step: 2, image: img("work"), bad: "I didn’t worked.", line: "[who:I] [be:didn’t] [key:work].", vi: "Sau didn’t không có -ed." },
        { step: 3, image: img("party"), top: "But", build: [["[who:I]", "mình"], ["[key:dance|be:d],", "đã nhảy,"], ["[ask:but]", "nhưng"], ["[who:I]", "mình"], ["[be:didn’t]", "đã không"], ["[key:sing].", "hát"]], vi: "Mình đã nhảy, nhưng không hát." },
        { step: 1, image: img("watch"), ask: { q: "[ask:What] [be:did] [who:you] [key:watch]?", a: "[who:I] [key:watch|be:ed] [plain:TV]." }, vi: "Em đã xem gì?", aVi: "Mình đã xem TV." },
        { step: 2, image: img("balloon"), ask: { q: "[who:I] [key:cooked].", a: "[who:I] [be:didn’t] [key:cook]." }, vi: "Đổi sang câu phủ định.", aVi: "Mình không nấu ăn." },
      ] },
      song,
      oops: { wrong: "I didn’t played yesterday.", right: "I didn’t play yesterday.", tip: "didn’t already shows the past.", tipVi: "didn’t đã cho biết là quá khứ rồi." },
    },

    /* ---------- Lesson 4 · Phonics (page 107) ---------- */
    {
      id: "4", title: "Snow, boat, stone", titleVi: "Âm /əʊ/", sub: "One sound, three spellings: ow, oa, o_e", subVi: "Một âm, ba cách viết: ow, oa, o_e",
      stop: img("snow"), page: 107, cols: 3,
      words: [
        w("snow", "tuyết", "snow", "There is snow on my nose.", "Có tuyết trên mũi mình.", { sound: "ow" }),
        w("elbow", "khuỷu tay", "elbow", "This is my elbow.", "Đây là khuỷu tay của mình.", { sound: "ow" }),
        w("bowl", "cái bát", "bowl", "The soup is in the bowl.", "Súp ở trong bát.", { sound: "ow" }),
        w("coat", "áo khoác", "coat", "I have a warm coat.", "Mình có một chiếc áo khoác ấm.", { sound: "oa" }),
        w("soap", "xà phòng", "soap", "Wash your hands with soap.", "Rửa tay bằng xà phòng nhé.", { sound: "oa" }),
        w("boat", "cái thuyền", "boat", "The goat is in the boat.", "Chú dê ở trong thuyền.", { sound: "oa" }),
        w("nose", "cái mũi", "nose", "My nose is cold.", "Mũi mình lạnh quá.", { sound: "o_e" }),
        w("stone", "hòn đá", "stone", "The stone is heavy.", "Hòn đá nặng.", { sound: "o_e" }),
        w("bone", "khúc xương", "bone", "The dog has a bone.", "Con chó có một khúc xương.", { sound: "o_e" }),
      ],
      grammar: { title: "Three spellings for /əʊ/", titleVi: "Ba cách viết âm /əʊ/", steps: [
        { step: "Step 1 · ow", title: "ow says /əʊ/", titleVi: "ow đọc là /əʊ/", formula: "o + w → /əʊ/",
          arrows: [["sn", "snow", "Thêm ow vào sn thành snow."], ["elb", "elbow", "ow thường đứng cuối từ."], ["b + l", "bowl", "ow cũng có thể đứng giữa."]],
          en: "o and w say one sound.", vi: "o và w cùng đọc một âm.", image: img("snow"),
          examples: [["snow", "tuyết"], ["elbow", "khuỷu tay"]] },
        { step: "Step 2 · oa", title: "oa says /əʊ/", titleVi: "oa đọc là /əʊ/", formula: "o + a → /əʊ/",
          arrows: [["c + t", "coat", "oa đứng giữa từ."], ["s + p", "soap", "oa đứng giữa từ."], ["b + t", "boat", "oa đứng giữa từ."]],
          en: "oa is in the middle of a word.", vi: "oa thường đứng giữa từ.", image: img("coat"),
          examples: [["coat", "áo khoác"], ["soap", "xà phòng"]] },
        { step: "Step 3 · o_e", title: "Magic e", titleVi: "Chữ e thần kỳ", formula: "o + consonant + e → /əʊ/",
          arrows: [["not", "note", "Thêm e cuối: o đọc là /əʊ/."], ["hop", "hope", "Chữ e cuối không đọc."], ["con", "cone", "Chữ e đổi âm của o."]],
          en: "The e at the end is silent.", vi: "Chữ e ở cuối không đọc.", image: img("stone"),
          examples: [["nose", "cái mũi"], ["stone", "hòn đá"]] },
      ], slides: [
        { step: 1, image: img("snow"), top: "ow", build: [["[plain:sn]", "s + n"], ["[key:ow]", "/əʊ/"]], vi: "snow: tuyết" },
        { step: 1, images: [img("elbow"), img("bowl")], line: "[plain:elb|key:ow]", line2: "[plain:b|key:ow|plain:l]", vi: "khuỷu tay · cái bát" },
        { step: 2, image: img("coat"), top: "oa", build: [["[plain:c]", "/k/"], ["[key:oa]", "/əʊ/"], ["[plain:t]", "/t/"]], vi: "coat: áo khoác" },
        { step: 2, images: [img("soap"), img("boat")], line: "[plain:s|key:oa|plain:p]", line2: "[plain:b|key:oa|plain:t]", vi: "xà phòng · cái thuyền" },
        { step: 3, pair: ["not", "note"], mark: "→", vi: "Thêm e: âm o đổi thành /əʊ/", say: "not. note." },
        { step: 3, image: img("stone"), top: "o_e", build: [["[plain:st]", "s + t"], ["[key:o]", "/əʊ/"], ["[plain:n]", "/n/"], ["[key:e]", "không đọc"]], vi: "stone: hòn đá" },
        { step: 2, image: img("soap"), ask: { q: "[plain:s|key:__|plain:p]", a: "[plain:s|key:oa|plain:p]" }, vi: "xà phòng: ow, oa hay o_e?", aVi: "oa" },
        { step: 1, image: img("snow"), ask: { q: "[plain:sn|key:__]", a: "[plain:sn|key:ow]" }, vi: "tuyết: ow, oa hay o_e?", aVi: "ow" },
      ] },
      chant,
      oops: { wrong: "cote", right: "coat", tip: "coat is spelled with oa.", tipVi: "coat viết bằng oa." },
    },

    /* ---------- Lesson 5 · Reading (page 108) ---------- */
    {
      id: "5", title: "Hammocks", titleVi: "Những chiếc võng", sub: "Read about a bed between two trees", subVi: "Đọc về chiếc giường giữa hai cái cây",
      stop: img("hammock"), page: 108, cols: 4,
      words: [
        w("hammock", "cái võng", "hammock", "I like sleeping in a hammock.", "Mình thích ngủ võng."),
        w("bed", "cái giường", "bed", "A hammock is a bed.", "Võng là một loại giường."),
        w("heavy", "nặng", "heavy", "The stone is heavy.", "Hòn đá nặng."),
        w("light", "nhẹ", "light", "The feather is light.", "Cái lông chim nhẹ."),
        w("hard", "cứng", "hard", "The floor is hard.", "Sàn nhà cứng."),
        w("soft", "mềm", "soft", "The pillow is soft.", "Cái gối mềm."),
        w("easy", "dễ", "easy", "It is easy to carry.", "Mang đi rất dễ."),
        w("difficult", "khó", "difficult", "The question is difficult.", "Câu hỏi khó."),
      ],
      grammar: { title: "Say what things were like", titleVi: "Miêu tả đồ vật trong quá khứ", steps: [
        { step: "Step 1 · was, were", title: "was or were + adjective", titleVi: "was/were + tính từ", formula: "The hammock + was + light",
          arrows: [["is light", "was light", "Chuyện ngày xưa: is đổi thành was."], ["are heavy", "were heavy", "Nhiều vật: are đổi thành were."]],
          en: "Use was for one thing, were for more.", vi: "Một vật dùng was, nhiều vật dùng were.", image: img("light"),
          examples: [["The hammock was light.", "Chiếc võng nhẹ."], ["The beds were heavy.", "Những cái giường nặng."]] },
        { step: "Step 2 · Opposites · Trái nghĩa", title: "Say the opposite", titleVi: "Nói từ trái nghĩa", formula: "heavy ↔ light",
          arrows: [["heavy", "light", "nặng ↔ nhẹ"], ["hard", "soft", "cứng ↔ mềm"], ["easy", "difficult", "dễ ↔ khó"]],
          en: "These words go in pairs.", vi: "Các từ này đi thành cặp.", images: [img("heavy"), img("light")],
          examples: [["Stone is hard. A pillow is soft.", "Đá cứng. Gối mềm."]] },
        { step: "Step 3 · to", title: "easy to + verb", titleVi: "dễ để làm gì", formula: "It was + easy + to carry",
          arrows: [["carry it", "easy to carry", "Nói dễ làm gì: easy to + động từ."], ["get up", "difficult to get up", "Khó làm gì: difficult to + động từ."]],
          en: "Put to before the verb.", vi: "Đặt to trước động từ.", image: img("easy"),
          examples: [["It was easy to carry.", "Mang đi rất dễ."], ["It is difficult to get up.", "Khó mà dậy được."]] },
      ], slides: [
        { step: 1, image: img("light"), top: "One thing", build: [["[who:The hammock]", "chiếc võng"], ["[be:was]", "thì"], ["[key:light].", "nhẹ"]], vi: "Chiếc võng nhẹ." },
        { step: 1, image: img("heavy"), top: "Many things", build: [["[who:The beds]", "những cái giường"], ["[be:were]", "thì"], ["[key:heavy].", "nặng"]], vi: "Những cái giường nặng." },
        { step: 2, images: [img("heavy"), img("light")], pair: ["heavy", "light"], mark: "↔", vi: "nặng ↔ nhẹ", say: "heavy. light." },
        { step: 2, images: [img("hard"), img("soft")], pair: ["hard", "soft"], mark: "↔", vi: "cứng ↔ mềm", say: "hard. soft." },
        { step: 2, images: [img("easy"), img("difficult")], pair: ["easy", "difficult"], mark: "↔", vi: "dễ ↔ khó", say: "easy. difficult." },
        { step: 3, image: img("easy"), top: "Easy to", build: [["[who:It]", "nó"], ["[be:was]", "thì"], ["[key:easy]", "dễ"], ["[plain:to carry].", "mang đi"]], vi: "Mang đi rất dễ." },
        { step: 2, image: img("hard"), ask: { q: "[plain:The floor is not soft. It is …]", a: "[key:hard]." }, vi: "Trái nghĩa với soft là gì?", aVi: "cứng" },
        { step: 1, image: img("heavy"), ask: { q: "[plain:The beds] [be:__] [key:heavy].", a: "[plain:The beds] [be:were] [key:heavy]." }, vi: "was hay were?", aVi: "Nhiều cái giường nên dùng were." },
      ] },
      reading,
      oops: { wrong: "The beds was heavy.", right: "The beds were heavy.", tip: "More than one thing: were.", tipVi: "Nhiều vật thì dùng were." },
    },

    /* ---------- Lesson 6 · Listen, speak & write (page 109) ---------- */
    {
      id: "6", title: "Tell the day", titleVi: "Kể lại một ngày", sub: "Listen in order, say what happened, give paragraphs headings", subVi: "Nghe theo thứ tự, kể lại, đặt tiêu đề cho đoạn văn",
      stop: img("yesterday"), page: 109, cols: 3,
      words: [
        w("yesterday", "hôm qua", "yesterday", "Yesterday I played soccer.", "Hôm qua mình chơi bóng đá."),
        w("math", "môn toán", "math", "We had math at school.", "Chúng mình học toán ở trường."),
        w("question", "câu hỏi", "question", "The question was difficult.", "Câu hỏi khó."),
        w("artist", "họa sĩ", "artist", "The artist painted a city.", "Họa sĩ vẽ một thành phố."),
        w("writer", "nhà văn", "writer", "The writer used pictures.", "Người viết đã dùng hình vẽ."),
        w("living room", "phòng khách", "living-room", "I watched TV in the living room.", "Mình xem TV ở phòng khách."),
      ],
      grammar: { title: "Tell it in order", titleVi: "Kể theo thứ tự", steps: [
        { step: "Step 1 · First, then · Thứ tự", title: "First, Then, After that", titleVi: "Đầu tiên, Rồi, Sau đó", formula: "First / Then / After that + , + we + verb + ed",
          arrows: [["We played.", "First, we played.", "Việc đầu: thêm First."], ["We painted.", "Then, we painted.", "Việc tiếp theo: Then."], ["We laughed.", "After that, we laughed.", "Việc sau nữa: After that."]],
          en: "Order words tell what comes next.", vi: "Từ chỉ thứ tự cho biết việc gì đến trước.", image: img("listen-c"),
          examples: [["First, we played soccer.", "Đầu tiên, chúng mình chơi bóng."], ["Then we had math.", "Rồi chúng mình học toán."]] },
        { step: "Step 2 · Picture · Nhìn hình", title: "Say what Tom did", titleVi: "Nói Tom đã làm gì", formula: "Tom + verb + ed → He didn’t + verb",
          arrows: [["Tom cooks.", "Tom cooked.", "Kể chuyện đã qua: thêm ed."], ["watch TV", "didn’t watch TV", "Không làm: didn’t."]],
          en: "Look at the picture and say it in the past.", vi: "Nhìn hình và nói ở thì quá khứ.", image: img("day-1"),
          examples: [["Tom cooked breakfast.", "Tom đã nấu bữa sáng."], ["He didn’t watch TV.", "Bạn ấy không xem TV."]] },
        { step: "Step 3 · Heading · Tiêu đề", title: "One topic, one heading", titleVi: "Mỗi ý một tiêu đề", formula: "heading + paragraph about one thing",
          arrows: [["beds in Europe", "Hammocks in Europe", "Tiêu đề nói đoạn văn viết về gì."], ["hammocks now", "Hammocks today", "Mỗi đoạn chỉ một chủ đề."]],
          en: "A heading tells the topic.", vi: "Tiêu đề cho biết chủ đề của đoạn.", image: img("writer"),
          examples: [["Hammocks today", "Võng ngày nay"]] },
      ], slides: [
        { step: 1, image: img("listen-c"), top: "First", build: [["[ask:First],", "đầu tiên,"], ["[who:we]", "chúng mình"], ["[key:play|be:ed]", "đã chơi"], ["[plain:soccer].", "bóng đá"]], vi: "Đầu tiên, chúng mình chơi bóng đá." },
        { step: 1, image: img("listen-a"), top: "After that", build: [["[ask:After that],", "sau đó,"], ["[who:I]", "mình"], ["[key:paint|be:ed]", "đã vẽ"], ["[plain:a picture].", "một bức tranh"]], vi: "Sau đó, mình vẽ một bức tranh." },
        { step: 2, image: img("day-4"), line: "[who:Tom] [key:play|be:ed] [plain:the guitar].", vi: "Tom đã chơi ghi-ta." },
        { step: 2, image: img("day-5"), bad: "He didn’t watched TV.", line: "[who:He] [be:didn’t] [key:watch] [plain:TV].", vi: "Sau didn’t không có -ed." },
        { step: 3, image: img("writer"), top: "Heading", line: "[key:Hammocks today]", vi: "Một tiêu đề: đoạn này nói về võng ngày nay." },
        { step: 2, image: img("day-3"), ask: { q: "[ask:What] [be:did] [who:Tom] [key:use]?", a: "[who:He] [key:use|be:d] [plain:a computer]." }, vi: "Tom đã dùng gì?", aVi: "Bạn ấy đã dùng máy tính." },
        { step: 1, image: img("listen-b"), ask: { q: "[ask:First]… [ask:Then]… [ask:?]", a: "[ask:After that]…" }, vi: "Từ tiếp theo là gì?", aVi: "After that: sau đó" },
      ] },
      listening,
      writing,
      oops: { wrong: "First we play soccer yesterday.", right: "First we played soccer yesterday.", tip: "yesterday needs the past: played.", tipVi: "Có yesterday thì dùng quá khứ: played." },
    },
  ];

  /* ---------- the secret message: twelve glyph stones, one word on each ---------- */
  const glyph = (n, word, vi) => ({ word, vi, image: img(`glyph-${String(n).padStart(2, "0")}`) });
  const message = [
    glyph(1, "We", "chúng tôi"), glyph(2, "lived", "đã sống"), glyph(3, "here", "ở đây"), glyph(4, "long", "rất lâu"), glyph(5, "ago.", "trước đây."), glyph(6, "We", "chúng tôi"),
    glyph(7, "worked,", "đã làm việc,"), glyph(8, "we", "chúng tôi"), glyph(9, "played", "đã chơi"), glyph(10, "and", "và"), glyph(11, "we", "chúng tôi"), glyph(12, "laughed.", "đã cười."),
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q1", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "laugh", options: ["laugh", "start", "live", "use"], image: "assets/img/laugh.webp" },
    { id: "q2", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "start", options: ["start", "finish", "hate", "want"], image: "assets/img/start.webp" },
    { id: "q3", lesson: "1", mode: "mc", prompt: "“I don’t like it! It’s very bad!” Which word is it?", answer: "hate", options: ["hate", "love", "want", "use"] },
    { id: "q4", lesson: "1", mode: "mc", prompt: "Which word is the opposite of start?", answer: "finish", options: ["finish", "live", "use", "laugh"] },
    { id: "q5", lesson: "1", mode: "mc", prompt: "I ___ in a small house.", answer: "live", options: ["live", "lives", "living", "to live"], image: "assets/img/live.webp" },
    { id: "q6", lesson: "1", mode: "mc", prompt: "We ___ a pencil to draw.", answer: "use", options: ["use", "uses", "using", "to use"], image: "assets/img/use.webp" },
    { id: "q7", lesson: "1", mode: "mc", prompt: "Max says, “Yuck! I ___ beans.”", answer: "hate", options: ["hate", "love", "live", "laugh"], image: "assets/img/hate.webp" },
    { id: "q8", lesson: "1", mode: "mc", prompt: "I’m hungry. I ___ some soup.", answer: "want", options: ["want", "wants", "wanting", "to want"], image: "assets/img/want.webp" },
    { id: "q9", lesson: "1", mode: "mc", prompt: "What did the Mayans use to write?", passage: "Amy: Look! It’s a very old message. Max: We can’t read it. There are only pictures! Holly: The Ancient Mayans used pictures to write.", answer: "pictures", options: ["pictures", "letters", "numbers", "computers"], hint: "Read what Holly says." },
    { id: "q10", lesson: "1", mode: "mc", prompt: "What did they cook?", passage: "Amy: Let’s cook the soup! Holly: I love cooking! Max: Oh no. I hate beans. Amy: We finished the soup! Holly: Try it, Max.", answer: "soup", options: ["soup", "pizza", "fish", "rice"], hint: "We finished the …" },
    { id: "q11", lesson: "1", mode: "tf", prompt: "True or False: In the end, Max loved the soup.", passage: "Max: Wow! I didn’t hate it. I loved it! Holly: You wanted beans after all!", answer: "True", hint: "Read what Max says." },
    { id: "q12", lesson: "1", mode: "blank", prompt: "He ___ beans. (hate)", answer: "hates", hint: "he + verb + s" },
    { id: "q13", lesson: "1", mode: "blank", prompt: "I ___ to know more. (want)", answer: "want" },
    { id: "q14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I love corn soup.", words: ["I", "love", "corn", "soup."] },
    { id: "q15", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I want to know more.", words: ["I", "want", "to", "know", "more."] },
    /* lesson 2 */
    { id: "q16", lesson: "2", mode: "mc", prompt: "They ___ 5,000 years ago.", answer: "lived", options: ["lived", "live", "lives", "living"], image: "assets/img/live.webp" },
    { id: "q17", lesson: "2", mode: "mc", prompt: "Yesterday the men ___ in the fields.", answer: "worked", options: ["worked", "work", "works", "working"], image: "assets/img/work.webp" },
    { id: "q18", lesson: "2", mode: "mc", prompt: "They didn’t ___ in apartments.", answer: "live", options: ["live", "lived", "lives", "living"], image: "assets/img/apartment.webp" },
    { id: "q19", lesson: "2", mode: "mc", prompt: "A long time ago, they ___ watch TV.", answer: "didn’t", options: ["didn’t", "don’t", "aren’t", "wasn’t"], image: "assets/img/watch.webp" },
    { id: "q20", lesson: "2", mode: "mc", prompt: "The past of “love” is …", answer: "loved", options: ["loved", "loveed", "lovd", "loving"], image: "assets/img/love.webp" },
    { id: "q21", lesson: "2", mode: "mc", prompt: "The past of “use” is …", answer: "used", options: ["used", "useed", "usied", "using"], image: "assets/img/use.webp" },
    { id: "q22", lesson: "2", mode: "mc", prompt: "Which one goes with the past?", answer: "a long time ago", options: ["a long time ago", "tomorrow", "next week", "tonight"], image: "assets/img/long-ago.webp" },
    { id: "q23", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "They didn’t cook.", options: ["They didn’t cook.", "They didn’t cooked.", "They don’t cooked.", "They not cooked."], image: "assets/img/cook.webp", hint: "didn’t + cook" },
    { id: "q24", lesson: "2", mode: "mc", prompt: "We ___ watch TV yesterday. We played ball.", answer: "didn’t", options: ["didn’t", "don’t", "aren’t", "wasn’t"], hint: "did + not" },
    { id: "q25", lesson: "2", mode: "blank", prompt: "The children ___ ball yesterday. (play)", answer: "played", image: "assets/img/play.webp" },
    { id: "q26", lesson: "2", mode: "blank", prompt: "The women ___ soup yesterday. (cook)", answer: "cooked", image: "assets/img/cook.webp" },
    { id: "q27", lesson: "2", mode: "blank", prompt: "They didn’t ___ TV. (watch)", answer: "watch", image: "assets/img/watch.webp" },
    { id: "q28", lesson: "2", mode: "blank", prompt: "Write the short form. I did not cook. I ___ cook.", answer: "didn’t", accept: ["didn’t", "didn't"], hint: "did + n’t" },
    { id: "q29", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "They lived a long time ago.", words: ["They", "lived", "a", "long", "time", "ago."] },
    { id: "q30", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "They didn’t live in apartments.", words: ["They", "didn’t", "live", "in", "apartments."] },
    /* lesson 3 */
    { id: "q31", lesson: "3", mode: "mc", prompt: "Yesterday I ___ soccer.", answer: "played", options: ["played", "play", "plays", "playing"], image: "assets/img/play.webp" },
    { id: "q32", lesson: "3", mode: "mc", prompt: "I ___ cook yesterday.", answer: "didn’t", options: ["didn’t", "don’t", "not", "isn’t"], image: "assets/img/cook.webp" },
    { id: "q33", lesson: "3", mode: "mc", prompt: "I danced, ___ I didn’t sing.", answer: "but", options: ["but", "and", "so", "because"], image: "assets/img/dance.webp" },
    { id: "q34", lesson: "3", mode: "mc", prompt: "Which word is this?", answer: "balloon", options: ["balloon", "present", "birthday", "song"], image: "assets/img/balloon.webp" },
    { id: "q35", lesson: "3", mode: "mc", prompt: "Which word is this?", answer: "present", options: ["present", "party", "balloon", "song"], image: "assets/img/present.webp" },
    { id: "q36", lesson: "3", mode: "mc", prompt: "We ___ a birthday song yesterday.", answer: "sang", options: ["sang", "sing", "sings", "singing"], image: "assets/img/song.webp" },
    { id: "q37", lesson: "3", mode: "tf", prompt: "True or False: In the song, the child played with friends all day.", passage: "Yesterday was my birthday, hooray! I played with my friends all day.", answer: "True" },
    { id: "q38", lesson: "3", mode: "tf", prompt: "True or False: The child cooked yesterday.", passage: "Yesterday was my birthday, hooray! I didn’t work, I didn’t cook, I didn’t open any book.", answer: "False", hint: "Find the word cook." },
    { id: "q39", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "I didn’t play.", options: ["I didn’t play.", "I didn’t played.", "I don’t played.", "I not play."], hint: "didn’t + play" },
    { id: "q40", lesson: "3", mode: "blank", prompt: "I ___ TV last night. (watch)", answer: "watched", image: "assets/img/watch.webp" },
    { id: "q41", lesson: "3", mode: "blank", prompt: "We ___ all day. (dance)", answer: "danced", image: "assets/img/dance.webp" },
    { id: "q42", lesson: "3", mode: "blank", prompt: "I didn’t ___ my mom yesterday. (help)", answer: "help", accept: ["help"], hint: "After didn’t: no -ed." },
    { id: "q43", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I played soccer yesterday.", words: ["I", "played", "soccer", "yesterday."] },
    { id: "q44", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I didn’t listen to music.", words: ["I", "didn’t", "listen", "to", "music."] },
    /* lesson 4 */
    { id: "q45", lesson: "4", mode: "mc", prompt: "Which word has “ow”?", answer: "snow", options: ["snow", "coat", "nose", "stone"], image: "assets/img/snow.webp" },
    { id: "q46", lesson: "4", mode: "mc", prompt: "Which word has “oa”?", answer: "soap", options: ["soap", "bowl", "bone", "nose"], image: "assets/img/soap.webp" },
    { id: "q47", lesson: "4", mode: "mc", prompt: "Which word has “o_e”?", answer: "stone", options: ["stone", "boat", "elbow", "coat"], image: "assets/img/stone.webp" },
    { id: "q48", lesson: "4", mode: "mc", prompt: "Odd one out: which word is NOT spelled with “oa”?", answer: "bone", options: ["bone", "coat", "soap", "boat"] },
    { id: "q49", lesson: "4", mode: "mc", prompt: "Odd one out: which word is NOT spelled with “ow”?", answer: "nose", options: ["nose", "snow", "elbow", "bowl"] },
    { id: "q50", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "elbow", options: ["elbow", "nose", "bowl", "bone"], image: "assets/img/elbow.webp" },
    { id: "q51", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "coat", options: ["coat", "boat", "soap", "snow"], image: "assets/img/coat.webp" },
    { id: "q52", lesson: "4", mode: "mc", prompt: "Which word has the same sound as “snow”?", answer: "boat", options: ["boat", "cow", "noon", "stop"] },
    { id: "q53", lesson: "4", mode: "mc", prompt: "Which letter is quiet in “nose”?", answer: "e", options: ["e", "n", "o", "s"], image: "assets/img/nose.webp", hint: "We don’t say it." },
    { id: "q54", lesson: "4", mode: "blank", prompt: "Write the word: the dog has a b _ _ _ .", answer: "bone", image: "assets/img/bone.webp" },
    { id: "q55", lesson: "4", mode: "blank", prompt: "Write the word: sn _ _", answer: "snow", image: "assets/img/snow.webp", hint: "o + w" },
    { id: "q56", lesson: "4", mode: "blank", prompt: "Write the word: b _ _ t", answer: "boat", image: "assets/img/boat.webp", hint: "o + a" },
    { id: "q57", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "There is snow on my nose.", words: ["There", "is", "snow", "on", "my", "nose."] },
    { id: "q58", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The goat is in the boat.", words: ["The", "goat", "is", "in", "the", "boat."] },
    /* lesson 5 */
    { id: "q59", lesson: "5", mode: "mc", prompt: "What is a hammock?", passage: "A hammock is a bed. It hangs between two trees. It is soft and it moves gently.", answer: "a bed", options: ["a bed", "a boat", "a coat", "a bowl"] },
    { id: "q60", lesson: "5", mode: "mc", prompt: "The Mayans made hammocks from …", passage: "A long time ago, the Ancient Mayans used hammocks. They made them from the bark of trees. The hammocks were light, so it was easy to carry them.", answer: "the bark of trees", options: ["the bark of trees", "stones", "snow", "soap"] },
    { id: "q61", lesson: "5", mode: "mc", prompt: "Who used hammocks on ships?", passage: "Later, sailors from Europe saw hammocks. They used them on their ships. Wooden beds were heavy and hard. Hammocks were light and soft.", answer: "sailors from Europe", options: ["sailors from Europe", "math teachers", "artists", "writers"] },
    { id: "q62", lesson: "5", mode: "mc", prompt: "Where do people put hammocks today?", passage: "Today, people love hammocks. They put them in their backyards. It is difficult to get up from a soft hammock!", answer: "in their backyards", options: ["in their backyards", "in their bags", "on their noses", "in their bowls"] },
    { id: "q63", lesson: "5", mode: "mc", prompt: "The opposite of “heavy” is …", answer: "light", options: ["light", "hard", "easy", "soft"], image: "assets/img/heavy.webp" },
    { id: "q64", lesson: "5", mode: "mc", prompt: "The opposite of “hard” is …", answer: "soft", options: ["soft", "light", "difficult", "heavy"], image: "assets/img/hard.webp" },
    { id: "q65", lesson: "5", mode: "mc", prompt: "The opposite of “easy” is …", answer: "difficult", options: ["difficult", "soft", "light", "heavy"], image: "assets/img/easy.webp" },
    { id: "q66", lesson: "5", mode: "mc", prompt: "The beds ___ heavy.", answer: "were", options: ["were", "was", "is", "am"], image: "assets/img/heavy.webp" },
    { id: "q67", lesson: "5", mode: "tf", prompt: "True or False: Mayan hammocks were light.", passage: "A long time ago, the Ancient Mayans used hammocks. They made them from the bark of trees. The hammocks were light, so it was easy to carry them.", answer: "True" },
    { id: "q68", lesson: "5", mode: "tf", prompt: "True or False: Wooden beds were hard.", passage: "Later, sailors from Europe saw hammocks. They used them on their ships. Wooden beds were heavy and hard. Hammocks were light and soft.", answer: "True", hint: "Read the third sentence." },
    { id: "q69", lesson: "5", mode: "tf", prompt: "True or False: It is difficult to get up from a hammock.", passage: "Today, people love hammocks. They put them in their backyards. It is difficult to get up from a soft hammock!", answer: "True", hint: "Read the last sentence." },
    { id: "q70", lesson: "5", mode: "blank", prompt: "It was ___ to carry. (the opposite of difficult)", answer: "easy", image: "assets/img/easy.webp" },
    { id: "q71", lesson: "5", mode: "blank", prompt: "The pillow is ___. (the opposite of hard)", answer: "soft", image: "assets/img/soft.webp" },
    { id: "q72", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The hammock was light.", words: ["The", "hammock", "was", "light."] },
    { id: "q73", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It was easy to carry.", words: ["It", "was", "easy", "to", "carry."] },
    /* lesson 6 */
    { id: "q74", lesson: "6", mode: "mc", prompt: "What did they do first?", passage: "Yesterday at school was a funny day. First, we played soccer in the yard. Then we had math. The question was very difficult!", answer: "played soccer", options: ["played soccer", "had math", "painted a picture", "laughed"] },
    { id: "q75", lesson: "6", mode: "mc", prompt: "The math question was very …", passage: "Then we had math. The question was very difficult!", answer: "difficult", options: ["difficult", "easy", "soft", "light"] },
    { id: "q76", lesson: "6", mode: "mc", prompt: "What did the boy paint?", passage: "After that, I painted a picture of a Mayan city.", answer: "a Mayan city", options: ["a Mayan city", "a soccer ball", "a hammock", "a birthday cake"] },
    { id: "q77", lesson: "6", mode: "mc", prompt: "Which word is this?", answer: "artist", options: ["artist", "writer", "question", "math"], image: "assets/img/artist.webp" },
    { id: "q78", lesson: "6", mode: "mc", prompt: "Which word is this?", answer: "living room", options: ["living room", "math", "yesterday", "question"], image: "assets/img/living-room.webp" },
    { id: "q79", lesson: "6", mode: "mc", prompt: "Which heading fits? “Today, people love hammocks.”", answer: "Hammocks today", options: ["Hammocks today", "Mayan life", "What is a hammock?", "Hammocks in Europe"] },
    { id: "q80", lesson: "6", mode: "mc", prompt: "Which heading fits? “The Mayans made hammocks from bark.”", answer: "Mayan life", options: ["Mayan life", "Hammocks today", "What is a hammock?", "Hammocks in Europe"] },
    { id: "q81", lesson: "6", mode: "mc", prompt: "First, … Then, … ___ that, …", answer: "After", options: ["After", "Before", "Because", "But"] },
    { id: "q82", lesson: "6", mode: "mc", prompt: "Which one is a heading?", answer: "Mayan life", options: ["Mayan life", "They lived there.", "First, we played.", "I loved it!"], hint: "It is short. It goes at the top." },
    { id: "q83", lesson: "6", mode: "mc", prompt: "What did they do at the end of the day?", passage: "At the end of the day, my friend told a joke and we laughed and laughed.", answer: "They laughed.", options: ["They laughed.", "They cried.", "They cooked.", "They slept."], hint: "Read the last words." },
    { id: "q84", lesson: "6", mode: "blank", prompt: "Yesterday Tom ___ to music. (listen)", answer: "listened", image: "assets/img/day-6.webp" },
    { id: "q85", lesson: "6", mode: "blank", prompt: "Tom didn’t ___ TV. (watch)", answer: "watch", image: "assets/img/day-5.webp" },
    { id: "q86", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Tom walked to school.", words: ["Tom", "walked", "to", "school."], image: "assets/img/day-2.webp" },
    { id: "q87", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "First, we played soccer.", words: ["First,", "we", "played", "soccer."], image: "assets/img/listen-c.webp" },
    /* mixed */
    { id: "q88", lesson: "mix", mode: "mc", prompt: "A long time ago, people ___ in stone cities.", answer: "lived", options: ["lived", "live", "lives", "living"], image: "assets/img/long-ago.webp" },
    { id: "q89", lesson: "mix", mode: "mc", prompt: "They didn’t ___ computers.", answer: "use", options: ["use", "used", "uses", "using"], image: "assets/img/use.webp" },
    { id: "q90", lesson: "mix", mode: "mc", prompt: "Which three words have the same sound?", answer: "boat, bone, bowl", options: ["boat, bone, bowl", "boat, cow, bone", "bowl, book, boat", "bone, boot, snow"], hint: "ō" },
    { id: "q91", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "We lived and we laughed.", words: ["We", "lived", "and", "we", "laughed."] },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit13-maya-codex", title: "Secret Maya Book", titleWords: ["Secret", "Maya Book"], course: "Family and Friends 3, Unit 13", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "a folding book from an old jungle city: the child unfolds it one page per lesson and reads the secret message the Mayans left",
      navigation: "a zigzag screenfold strip, one folded page per lesson, then the last pages for the message, the question stones and the games",
      signature: "a carving bench where a small -ed stone joins the verb and drops off after didn’t; a twelve-stone secret message uncovered one right answer at a time",
      fonts: ["Bricolage Grotesque", "Andika"],
      palette: ["#3a2016", "#f2b823", "#2c6e49", "#ee7b5c", "#0d6b8a", "#e8ece3"],
      motifs: ["folded bark-paper pages", "carved square stones", "clay miniatures", "jungle leaves"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Amy, Max and Holly open an old folding book on the steps of a stone pyramid in the jungle",
      line: "Open the old book and find the Mayans’ secret message.", lineVi: "Mở cuốn sách cổ và tìm lời nhắn bí mật của người Maya.", start: "Open the book", focus: "65% 50%" },
    guide: { name: "Amy", image: img("amy"), alt: "Amy holding a folding book", hello: "Let’s read it!" },
    lessons,
    final: {
      intro: "Answer to uncover one stone of the secret message.", introVi: "Trả lời đúng để mở từng viên đá của lời nhắn bí mật.",
      summary: [
        { lesson: "I love it. I hate it.", lessonVi: "Thích và ghét", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a secret message.", replyVi: "Đó là một lời nhắn bí mật." },
        { lesson: "The past", lessonVi: "Thì quá khứ", cue: "They lived here.", cueVi: "Họ đã sống ở đây.", reply: "They didn’t live in apartments.", replyVi: "Họ không sống trong căn hộ." },
        { lesson: "Yesterday", lessonVi: "Hôm qua", cue: "I played soccer.", cueVi: "Mình đã chơi bóng đá.", reply: "I didn’t cook.", replyVi: "Mình không nấu ăn." },
        { lesson: "The /əʊ/ sound", lessonVi: "Âm /əʊ/", cue: "ow, oa, o_e", cueVi: "Ba cách viết", reply: "snow, boat, stone", replyVi: "tuyết, thuyền, đá" },
        { lesson: "Hammocks", lessonVi: "Những chiếc võng", cue: "Was it heavy?", cueVi: "Nó có nặng không?", reply: "No, it was light.", replyVi: "Không, nó nhẹ." },
        { lesson: "Tell the day", lessonVi: "Kể một ngày", cue: "First, we played.", cueVi: "Đầu tiên, chúng mình chơi.", reply: "Then we had math.", replyVi: "Rồi chúng mình học toán." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "stones", items: message,
      board: "{n} of {total} stones open", boardVi: "Đã mở {n} / {total} viên đá",
      got: "You opened the stone “{word}”.", gotVi: "Em đã mở viên đá “{vi}”.",
      all: "You read the whole message!", allVi: "Em đã đọc được cả lời nhắn!",
      some: "Some stones are still closed.", someVi: "Vẫn còn vài viên đá chưa mở.",
      again: "Try again", againVi: "Làm lại", how: "Each right answer opens one stone.", finish: "The message is complete.",
      cheerAll: "We lived here long ago. We worked, we played and we laughed.", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
