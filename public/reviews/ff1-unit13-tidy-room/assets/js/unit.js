/* Rosy’s Tidy Room, Family and Friends 1 Unit 13 “Clean up!” (Cali Book 1, Student Book pages 104–109).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/tidy.js.
   Most pictures under assets/img/ are the finished Cali Book 1 Unit 13 artwork; the number cards are drawn for this page;
   a few are still placeholders. ART-PROMPTS.md lists every picture and the prompt behind it. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#285619", accent1: "#ffb36b", accent2: "#7a3b69", accent3: "#9fd8cb", accent4: "#c2452d", paper: "#fff7ec", ink: "#2a1d18" };

  const story = {
    title: "Clean up!", titleVi: "Dọn dẹp nào!", right: ["Grandma"],
    panels: [
      { image: img("story-1"), alt: "A messy bedroom: a doll on the rug and books under the bed; Grandma points and Rosy looks at the mess", lines: [
        ["Grandma", "Look, there’s a doll on the rug. There are books under the bed.", "Nhìn kìa, có một con búp bê trên thảm. Có mấy quyển sách dưới gầm giường."],
        ["Rosy", "Sorry. I can clean up.", "Con xin lỗi. Con dọn được mà."]] },
      { image: img("story-2"), alt: "The same bedroom now tidy; Rosy shows Grandma, who smiles", lines: [
        ["Rosy", "Look, Grandma.", "Bà nhìn này."],
        ["Grandma", "Good girl, Rosy. Good job.", "Rosy ngoan quá. Giỏi lắm."]] },
      { image: img("story-3"), alt: "Grandma rests in an armchair; Rosy looks towards the kitchen in surprise", lines: [
        ["Grandma", "Now the apartment is clean.", "Bây giờ căn hộ sạch rồi."],
        ["Rosy", "No, it isn’t, Grandma. Look in the kitchen.", "Chưa đâu bà ơi. Bà nhìn trong bếp kìa."]] },
      { image: img("story-4"), alt: "Billy sits on the kitchen floor with a saucepan on his head and pots all around", lines: [
        ["Billy", "Do you like my hat?", "Mọi người có thích cái mũ của em không?"],
        ["Grandma", "Oh, Billy!", "Ôi, Billy!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 104) ---------- */
    {
      id: "1", title: "Clean up!", titleVi: "Dọn dẹp nào!", sub: "Things in my bedroom, and Rosy’s story", subVi: "Đồ vật trong phòng ngủ và câu chuyện của Rosy",
      stop: img("story-2"), page: 104, cols: 3,
      words: [
        w("rug", "tấm thảm", "rug", "There’s a doll on the rug.", "Có một con búp bê trên thảm.", { zoom: [20, 78, 2.4] }),
        w("bed", "cái giường", "bed", "There are books under the bed.", "Có mấy quyển sách dưới gầm giường.", { zoom: [65, 35, 2.2] }),
        w("cabinet", "cái tủ", "cabinet", "The doll is in the cabinet.", "Con búp bê ở trong tủ.", { zoom: [50, 50, 2.4] }),
        w("shelf", "cái kệ", "shelf", "The books are on the shelf.", "Mấy quyển sách ở trên kệ.", { zoom: [85, 58, 2.4] }),
        w("pillow", "cái gối", "pillow", "There’s a pillow on the bed.", "Có một cái gối trên giường.", { zoom: [85, 20, 2.4] }),
        w("blanket", "cái chăn", "blanket", "There’s a blanket on the bed.", "Có một cái chăn trên giường.", { zoom: [75, 60, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Look! · Nhìn kìa!", title: "Show what you see", titleVi: "Chỉ cho người khác thấy", formula: "Look, + there’s + a + thing + on the + place.",
          arrows: [["doll", "a doll", "Một đồ vật → thêm a.", "One thing: a.", "change"], ["rug", "on the rug", "Ở trên → on the.", "On top: on the.", "change"]],
          en: "Say Look! and show the thing.", vi: "Nói Look! rồi chỉ đồ vật.", image: img("story-1"),
          examples: [["Look, there’s a doll on the rug.", "Nhìn kìa, có một con búp bê trên thảm."], ["There are books under the bed.", "Có mấy quyển sách dưới gầm giường."]] },
        { step: "Step 2 · Sorry · Xin lỗi", title: "Say sorry and help", titleVi: "Xin lỗi và giúp đỡ", formula: "Sorry. + I can + clean up.",
          arrows: [["I clean up.", "I can clean up.", "Mình làm được → I can.", "I am able to: I can.", "change"], ["I can cleans up.", "I can clean up.", "Sau can không thêm s.", "After can, no s.", "fix"]],
          en: "Say sorry, then say what you can do.", vi: "Nói xin lỗi, rồi nói mình có thể làm gì.", image: img("story-inset"),
          examples: [["Sorry. I can clean up.", "Con xin lỗi. Con dọn được mà."]] },
        { step: "Step 3 · Well done · Giỏi lắm", title: "Say well done", titleVi: "Khen người khác", formula: "Good + girl / boy, + name. → Good job.",
          arrows: [["Rosy is a girl.", "Good girl, Rosy.", "Bạn gái → Good girl.", "A girl: Good girl.", "change"], ["Billy is a boy.", "Good boy, Billy.", "Bạn trai → Good boy.", "A boy: Good boy.", "change"]],
          en: "Praise a friend for good work.", vi: "Khen bạn đã làm tốt.", image: img("story-2"),
          examples: [["Good girl, Rosy. Good job.", "Rosy ngoan quá. Giỏi lắm."], ["Look, Grandma.", "Bà nhìn này."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Look!", build: [["[plain:Look,]", "nhìn kìa"], ["[be:there’s]", "có"], ["[key:a doll]", "một con búp bê"], ["[plain:on the rug].", "trên thảm"]], vi: "Nhìn kìa, có một con búp bê trên thảm." },
        { step: 1, image: img("books-bed"), top: "Many things", line: "[be:There are] [key:books] [plain:under the bed].", vi: "Có mấy quyển sách dưới gầm giường." },
        { step: 2, image: img("story-inset"), top: "Sorry", build: [["[plain:Sorry.]", "xin lỗi"], ["[who:I] [be:can]", "con có thể"], ["[key:clean up].", "dọn dẹp"]], vi: "Con xin lỗi. Con dọn được mà." },
        { step: 2, bad: "I can cleans up.", line: "[who:I] [be:can] [key:clean up].", vi: "Sau can không thêm s." },
        { step: 3, image: img("story-2"), top: "Well done!", line: "[key:Good girl], [who:Rosy]. [key:Good job].", vi: "Rosy ngoan quá. Giỏi lắm." },
        { step: 3, image: img("story-4"), top: "Oh no!", line: "[ask:Do] [who:you] [key:like] [plain:my hat]?", vi: "Mọi người có thích cái mũ của em không?" },
        { step: 1, image: img("doll-rug"), ask: { q: "[plain:Look,] [be:there’s] [key:a ___] [plain:on the rug].", a: "[plain:Look,] [be:there’s] [key:a doll] [plain:on the rug]." }, vi: "Có gì trên thảm?", aVi: "Nhìn kìa, có một con búp bê trên thảm.", say: "Look, there’s a, blank, on the rug." },
        { step: 2, image: img("story-1"), ask: { q: "[plain:Sorry.] [who:I] [be:can] [key:___].", a: "[plain:Sorry.] [who:I] [be:can] [key:clean up]." }, vi: "Rosy nói gì?", aVi: "Con xin lỗi. Con dọn được mà.", say: "Sorry. I can, blank." },
      ] },
      story,
      oops: { wrong: "I can cleans up.", right: "I can clean up.", tip: "After can, the action has no s.", tipVi: "Sau can, động từ không thêm s." },
    },

    /* ---------- Lesson 2 · Grammar: There’s / There are (page 105) ---------- */
    {
      id: "2", title: "There’s, there are", titleVi: "Có một, có nhiều", sub: "One thing or many things?", subVi: "Một đồ vật hay nhiều đồ vật?",
      stop: img("three-pillows"), page: 105, cols: 3,
      words: [
        w("a doll", "một con búp bê", "doll-rug", "There’s a doll on the rug.", "Có một con búp bê trên thảm."),
        w("three books", "ba quyển sách", "books-bed", "There are three books under the bed.", "Có ba quyển sách dưới gầm giường."),
        w("a blanket", "một cái chăn", "a-blanket", "There’s a blanket.", "Có một cái chăn."),
        w("three pillows", "ba cái gối", "three-pillows", "There are three pillows.", "Có ba cái gối."),
        w("two beds", "hai cái giường", "two-beds", "There are two beds.", "Có hai cái giường."),
        w("two rugs", "hai tấm thảm", "two-rugs", "There are two rugs.", "Có hai tấm thảm."),
      ],
      grammar: { title: "There’s and There are", titleVi: "There’s và There are", steps: [
        { step: "Step 1 · One · Một vật", title: "There’s + a + thing", titleVi: "There’s + a + đồ vật", formula: "There’s + a + thing.",
          arrows: [["There is", "There’s", "Viết ngắn: There is → There’s.", "The short form of There is.", "change"], ["blanket", "a blanket", "Một đồ vật → thêm a.", "One thing: a.", "change"], ["There’s a books.", "There’s a book.", "There’s đi với một đồ vật.", "There’s goes with one thing.", "fix"]],
          en: "One thing: There’s a …", vi: "Một đồ vật: There’s a …", image: img("a-blanket"),
          examples: [["There’s a blanket.", "Có một cái chăn."], ["There’s a doll on the rug.", "Có một con búp bê trên thảm."]] },
        { step: "Step 2 · Many · Nhiều vật", title: "There are + number + things", titleVi: "There are + số + đồ vật", formula: "There are + number + thing + s.",
          arrows: [["pillow", "pillows", "Nhiều đồ vật → thêm s.", "More than one: add s.", "change"], ["There’s", "There are", "Nhiều đồ vật → dùng There are.", "Many things: There are.", "change"], ["There are three pillow.", "There are three pillows.", "Nhớ thêm s.", "Don’t forget the s.", "fix"]],
          en: "Many things: There are …", vi: "Nhiều đồ vật: There are …", image: img("three-pillows"),
          examples: [["There are three pillows.", "Có ba cái gối."], ["There are two beds.", "Có hai cái giường."]] },
        { step: "Step 3 · How many? · Bao nhiêu?", title: "Ask How many?", titleVi: "Hỏi bao nhiêu", formula: "How many + things? → There’s one + thing. / There are + number + things.",
          arrows: [["blanket", "How many blankets?", "Hỏi số lượng → How many + đồ vật thêm s.", "Ask How many + things.", "change"], ["one", "There’s one blanket.", "Một cái → There’s one.", "One: There’s one.", "change"], ["two", "There are two rugs.", "Nhiều cái → There are + số.", "More: There are + the number.", "change"]],
          en: "Ask How many? Answer with the number.", vi: "Hỏi How many? Trả lời bằng con số.", images: [img("a-blanket"), img("two-rugs")],
          examples: [["How many blankets? There’s one blanket.", "Có bao nhiêu cái chăn? Có một cái chăn."], ["How many rugs? There are two rugs.", "Có bao nhiêu tấm thảm? Có hai tấm thảm."]] },
      ], slides: [
        { step: 1, pair: ["There’s", "There is"], vi: "There’s là cách viết ngắn của There is.", say: "There’s. There is." },
        { step: 1, image: img("doll-rug"), top: "One thing", build: [["[be:There’s]", "có"], ["[key:a doll]", "một con búp bê"], ["[plain:on the rug].", "trên thảm"]], vi: "Có một con búp bê trên thảm." },
        { step: 1, bad: "There’s a books.", line: "[be:There’s] [key:a book].", vi: "There’s đi với một đồ vật." },
        { step: 2, image: img("books-bed"), top: "Many things", build: [["[be:There are]", "có"], ["[key:three books]", "ba quyển sách"], ["[plain:under the bed].", "dưới gầm giường"]], vi: "Có ba quyển sách dưới gầm giường." },
        { step: 2, images: [img("a-blanket"), img("three-pillows")], top: "One or many?", line: "[be:There’s] [key:a blanket].", line2: "[be:There are] [key:three pillow|ask:s].", vi: "Một cái: There’s. Nhiều cái: There are." },
        { step: 2, bad: "There are two bed.", line: "[be:There are] [key:two bed|ask:s].", vi: "Nhiều cái thì thêm s." },
        { step: 3, image: img("a-blanket"), top: "How many?", build: [["[ask:How many]", "bao nhiêu"], ["[key:blankets]?", "cái chăn"]], vi: "Có bao nhiêu cái chăn?" },
        { step: 3, image: img("a-blanket"), top: "One", line: "[be:There’s] [key:one blanket].", vi: "Có một cái chăn." },
        { step: 3, image: img("two-rugs"), ask: { q: "[ask:How many] [key:rugs]?", a: "[be:There are] [key:two rugs]." }, vi: "Có bao nhiêu tấm thảm?", aVi: "Có hai tấm thảm." },
        { step: 3, image: img("a-cabinet"), ask: { q: "[ask:How many] [key:cabinets]?", a: "[be:There’s] [key:one cabinet]." }, vi: "Có bao nhiêu cái tủ?", aVi: "Có một cái tủ." },
      ] },
      builder: {
        how: "Pick a picture, then tap a coloured block to hear it.", howVi: "Chọn một tranh, rồi chạm vào khối màu để nghe.",
        pickers: [{ label: "Pick a picture", labelVi: "Chọn một tranh", options: [
          { label: "blanket", image: img("a-blanket") }, { label: "pillows", image: img("three-pillows") }, { label: "cabinet", image: img("a-cabinet") },
          { label: "beds", image: img("two-beds") }, { label: "rugs", image: img("two-rugs") }, { label: "shelf", image: img("a-shelf") }] }],
        rows: [
          { pick: [0], q: "[ask:How many] [key:blankets]?", a: "[be:There’s] [key:one blanket].", qVi: "Có bao nhiêu cái chăn?", aVi: "Có một cái chăn.", image: img("a-blanket") },
          { pick: [1], q: "[ask:How many] [key:pillows]?", a: "[be:There are] [key:three pillows].", qVi: "Có bao nhiêu cái gối?", aVi: "Có ba cái gối.", image: img("three-pillows") },
          { pick: [2], q: "[ask:How many] [key:cabinets]?", a: "[be:There’s] [key:one cabinet].", qVi: "Có bao nhiêu cái tủ?", aVi: "Có một cái tủ.", image: img("a-cabinet") },
          { pick: [3], q: "[ask:How many] [key:beds]?", a: "[be:There are] [key:two beds].", qVi: "Có bao nhiêu cái giường?", aVi: "Có hai cái giường.", image: img("two-beds") },
          { pick: [4], q: "[ask:How many] [key:rugs]?", a: "[be:There are] [key:two rugs].", qVi: "Có bao nhiêu tấm thảm?", aVi: "Có hai tấm thảm.", image: img("two-rugs") },
          { pick: [5], q: "[ask:How many] [key:shelves]?", a: "[be:There’s] [key:one shelf].", qVi: "Có bao nhiêu cái kệ?", aVi: "Có một cái kệ.", image: img("a-shelf") },
        ],
        legend: [["ask", "How many"], ["be", "There’s / There are"], ["key", "the number and the thing"]],
      },
      oops: { wrong: "There are a cabinet.", right: "There’s a cabinet.", tip: "One thing: There’s. Many things: There are.", tipVi: "Một đồ vật: There’s. Nhiều đồ vật: There are." },
    },

    /* ---------- Lesson 3 · Numbers 11–20 and the song (page 106) ---------- */
    {
      id: "3", title: "Numbers 11 to 20", titleVi: "Các số từ 11 đến 20", sub: "Count the teddy bears and sing", subVi: "Đếm gấu bông và hát",
      stop: img("teddies"), page: 106, cols: 5,
      words: [
        w("eleven", "mười một", "n11", "Eleven, twelve!", "Mười một, mười hai!"),
        w("twelve", "mười hai", "n12", "There are twelve in the bed.", "Có mười hai bạn trên giường."),
        w("thirteen", "mười ba", "n13", "Thirteen, fourteen!", "Mười ba, mười bốn!"),
        w("fourteen", "mười bốn", "n14", "There are fourteen in the bed.", "Có mười bốn bạn trên giường."),
        w("fifteen", "mười lăm", "n15", "Fifteen, sixteen!", "Mười lăm, mười sáu!"),
        w("sixteen", "mười sáu", "n16", "There are sixteen in the bed.", "Có mười sáu bạn trên giường."),
        w("seventeen", "mười bảy", "n17", "Seventeen, eighteen!", "Mười bảy, mười tám!"),
        w("eighteen", "mười tám", "n18", "There are eighteen in the bed.", "Có mười tám bạn trên giường."),
        w("nineteen", "mười chín", "n19", "Nineteen, twenty!", "Mười chín, hai mươi!"),
        w("twenty", "hai mươi", "n20", "Nineteen, twenty! Help!", "Mười chín, hai mươi! Cứu với!"),
      ],
      grammar: { kind: "talk", title: "Count and sing", titleVi: "Đếm và hát", steps: [
        { step: "Step 1 · How many? · Bao nhiêu?", title: "Say how many", titleVi: "Nói có bao nhiêu", formula: "There are + number + in the bed.",
          arrows: [["ten", "There are ten in the bed.", "Nhiều bạn → There are + số.", "Many: There are + the number.", "change"]],
          en: "Say the number with There are.", vi: "Nói con số với There are.", image: img("teddies"),
          examples: [["There are ten in the bed.", "Có mười bạn trên giường."], ["There are twelve in the bed.", "Có mười hai bạn trên giường."]] },
        { step: "Step 2 · Two more · Thêm hai", title: "Count on in twos", titleVi: "Đếm thêm hai", formula: "number + two more → the next two numbers",
          arrows: [["ten", "eleven, twelve", "Thêm hai bạn → đếm tiếp hai số.", "Two more: count on two.", "change"], ["twelve", "thirteen, fourteen", "Lại thêm hai.", "Two more again.", "change"]],
          en: "Two more get in: count on two numbers.", vi: "Thêm hai bạn: đếm tiếp hai số.", images: [img("n11"), img("n12")],
          examples: [["Two more get in. Eleven, twelve!", "Thêm hai bạn nữa. Mười một, mười hai!"], ["Nineteen, twenty! Help!", "Mười chín, hai mươi! Cứu với!"]] },
        { step: "Step 3 · -teen", title: "-teen and twenty", titleVi: "Đuôi -teen và số twenty", formula: "number + teen → 13 to 19",
          arrows: [["four", "fourteen", "Số 13–19 kết thúc bằng -teen.", "13 to 19 end in -teen.", "change"], ["fiveteen", "fifteen", "15 là fifteen.", "Say fifteen, not fiveteen.", "fix"], ["twoty", "twenty", "20 là twenty.", "20 is twenty.", "fix"]],
          en: "Thirteen to nineteen end in -teen.", vi: "Các số 13 đến 19 kết thúc bằng -teen.", images: [img("n14"), img("n15"), img("n20")],
          examples: [["thirteen, fourteen, fifteen", "mười ba, mười bốn, mười lăm"], ["nineteen, twenty", "mười chín, hai mươi"]] },
      ], slides: [
        { step: 1, image: img("teddies"), top: "How many?", build: [["[be:There are]", "có"], ["[key:ten]", "mười"], ["[plain:in the bed].", "trên giường"]], vi: "Có mười bạn trên giường." },
        { step: 2, images: [img("n11"), img("n12")], top: "Two more", build: [["[plain:Two more get in.]", "thêm hai bạn nữa"], ["[key:Eleven],", "mười một"], ["[key:twelve]!", "mười hai"]], vi: "Thêm hai bạn nữa. Mười một, mười hai!" },
        { step: 2, images: [img("n19"), img("n20")], top: "Help!", line: "[key:Nineteen], [key:twenty]! [plain:Help!]", vi: "Mười chín, hai mươi! Cứu với!" },
        { step: 3, pair: ["four", "fourteen"], vi: "4 → 14: thêm -teen.", say: "four. fourteen." },
        { step: 3, bad: "fiveteen", line: "[key:fif|plain:teen]", vi: "15 là fifteen.", say: "fifteen" },
        { step: 3, bad: "twoty", line: "[key:twenty]", vi: "20 là twenty.", say: "twenty" },
        { step: 1, image: img("n16"), ask: { q: "[ask:How many]?", a: "[be:There are] [key:sixteen]." }, vi: "Có bao nhiêu?", aVi: "Có mười sáu." },
        { step: 2, image: img("n14"), ask: { q: "[key:Thirteen], [key:___]?", a: "[key:Thirteen], [key:fourteen]!" }, vi: "Sau mười ba là số mấy?", aVi: "Mười ba, mười bốn!", say: "Thirteen, blank?" },
      ] },
      oops: { wrong: "fiveteen", right: "fifteen", tip: "15 is fifteen, with f.", tipVi: "Số 15 đọc là fifteen." },
      song: {
        title: "There are ten in the bed", titleVi: "Có mười bạn trên giường", source: "Student Book page 106",
        lines: [
          { line: "There are ten in the ___,", answer: "bed", image: img("teddies") },
          { line: "And the little one says, “Two more, two ___.”", answer: "more", image: img("teddies") },
          { line: "Two more get ___.", answer: "in", image: img("teddies") },
          { line: "Eleven, ___!", answer: "twelve", image: img("n12") },
          { line: "There are twelve in the bed, … Thirteen, ___!", answer: "fourteen", image: img("n14") },
          { line: "There are fourteen in the bed, … Fifteen, ___!", answer: "sixteen", image: img("n16") },
          { line: "There are sixteen in the bed, … Seventeen, ___!", answer: "eighteen", image: img("n18") },
          { line: "There are eighteen in the bed, … Nineteen, ___!", answer: "twenty", image: img("n20") },
        ],
      },
    },

    /* ---------- Lesson 4 · Phonics: short i (page 107) ---------- */
    {
      id: "4", title: "i in the middle", titleVi: "Âm i ở giữa từ", sub: "A big pin, a big fig and a pig", subVi: "Cây ghim to, quả sung to và chú heo",
      stop: img("pig"), page: 107, cols: 4,
      words: [
        w("pig", "con heo", "pig", "Give the fig to a pig.", "Đưa quả sung cho chú heo."),
        w("fig", "quả sung", "fig", "A big, big fig.", "Một quả sung thật to."),
        w("pin", "cây ghim", "pin", "Keep the big pin.", "Giữ lại cây ghim to."),
        w("big", "to, lớn", "big", "A big, big pin.", "Một cây ghim thật to.", { fit: true }),
      ],
      grammar: { title: "The i sound", titleVi: "Âm i", steps: [
        { step: "Step 1 · p-i-g", title: "Three sounds, one word", titleVi: "Ba âm thành một từ", formula: "p + i + g → pig\nf + i + g → fig",
          arrows: [["p, i, g", "pig", "Đọc liền ba âm.", "Say the three sounds together.", "change"], ["pig", "fig", "Đổi âm đầu → từ mới.", "Change the first sound: a new word.", "change"]],
          en: "Put the sounds together.", vi: "Ghép các âm lại với nhau.", images: [img("pig"), img("fig")],
          examples: [["pig", "con heo"], ["fig", "quả sung"]] },
        { step: "Step 2 · i in the middle", title: "i is in the middle", titleVi: "i ở giữa từ", formula: "sound + i + sound → pin, big",
          arrows: [["pig", "pin", "Đổi âm cuối g → n.", "Change the last sound: g to n.", "change"], ["pin", "big", "Từ nào cũng có i ở giữa.", "Each word has i in the middle.", "change"]],
          en: "Find the i in the middle of the word.", vi: "Tìm chữ i ở giữa từ.", images: [img("pin"), img("big")],
          examples: [["pin", "cây ghim"], ["big", "to, lớn"]] },
        { step: "Step 3 · i or e?", title: "pin or pen?", titleVi: "pin hay pen?", formula: "p + i + n → pin\np + e + n → pen",
          arrows: [["pin", "pen", "Đổi i thành e → từ khác.", "Change i to e: another word.", "change"], ["a big pen", "a big pin", "Cây ghim là pin, có i.", "The pin has i.", "fix"]],
          en: "i and e make different words.", vi: "i và e tạo ra hai từ khác nhau.", images: [img("pin"), img("pen")],
          examples: [["pin", "cây ghim"], ["pen", "cây bút"]] },
      ], slides: [
        { step: 1, image: img("pig"), top: "p-i-g", build: [["[plain:p]", "âm p"], ["[key:i]", "âm i"], ["[plain:g]", "âm g"]], vi: "pig: con heo", say: "p. i. g. pig." },
        { step: 1, image: img("fig"), top: "f-i-g", line: "[plain:f|key:i|plain:g]", vi: "fig: quả sung", say: "fig" },
        { step: 2, image: img("pin"), top: "p-i-n", line: "[plain:p|key:i|plain:n]", vi: "pin: cây ghim", say: "pin" },
        { step: 2, image: img("big"), top: "The chant", build: [["[plain:A] [plain:b|key:i|plain:g],", "một … to"], ["[plain:b|key:i|plain:g] [plain:p|key:i|plain:n].", "cây ghim to"]], vi: "Một cây ghim thật to.", say: "A big, big pin." },
        { step: 2, image: img("chant"), top: "The chant", line: "[plain:Give the] [plain:f|key:i|plain:g] [plain:to a] [plain:p|key:i|plain:g].", vi: "Đưa quả sung cho chú heo." },
        { step: 3, images: [img("pin"), img("pen")], top: "i or e?", pair: ["pin", "pen"], vi: "pin: cây ghim · pen: cây bút", say: "pin. pen." },
        { step: 3, bad: "a big pen", line: "[plain:a] [plain:b|key:i|plain:g] [plain:p|key:i|plain:n]", vi: "Cây ghim là pin.", say: "a big pin" },
        { step: 3, image: img("pig"), ask: { q: "[ask:What] [be:does] [who:the pig] [key:have]?", a: "[plain:A] [plain:p|key:i|plain:n]." }, vi: "Chú heo có gì?", aVi: "Một cây ghim." },
      ] },
      oops: { wrong: "a big pen", right: "a big pin", tip: "The pin has i in the middle: p-i-n.", tipVi: "Cây ghim có i ở giữa: p-i-n." },
      quiz: { title: "The chant", titleVi: "Bài vè", items: [
        ["A big, big ___ .", "A big, big pin."], ["And a big, big ___ .", "And a big, big fig."], ["Keep the big ___ .", "Keep the big pin."], ["Give the fig to a ___ .", "Give the fig to a pig."],
        ["What does the pig have?", "A pin."]] },
    },

    /* ---------- Lesson 5 · Reading: Jamie’s Star Letter (page 108) ---------- */
    {
      id: "5", title: "Jamie’s Star Letter", titleVi: "Lá thư Ngôi Sao của Jamie", sub: "A letter about a bedroom", subVi: "Lá thư kể về một phòng ngủ",
      stop: img("jamie-room"), page: 108, cols: 3,
      words: [
        w("bookshelf", "kệ sách", "bookshelf", "There is a bookshelf.", "Có một cái kệ sách."),
        w("toy box", "hộp đồ chơi", "toy-box", "I have lots of toys and a big toy box.", "Mình có nhiều đồ chơi và một hộp đồ chơi lớn."),
        w("soccer ball", "quả bóng đá", "soccer-ball", "There are soccer balls on my rug, too!", "Trên thảm của mình cũng có bóng đá nữa!"),
        w("toys", "đồ chơi", "toys", "I have lots of toys.", "Mình có nhiều đồ chơi."),
        w("clothes", "quần áo", "clothes", "My clothes are in my cabinet.", "Quần áo của mình ở trong tủ."),
      ],
      grammar: { title: "Jamie’s sentences", titleVi: "Các câu của Jamie", steps: [
        { step: "Step 1 · lots of · rất nhiều", title: "There is a … / There are lots of …", titleVi: "Có một … / Có rất nhiều …", formula: "There is + a + thing.\nThere are + lots of + things.",
          arrows: [["a soccer ball", "lots of soccer balls", "Rất nhiều → lots of + thêm s.", "Lots of: add s.", "change"], ["There is lots of toys.", "There are lots of toys.", "Nhiều đồ vật → There are.", "Many things: There are.", "fix"]],
          en: "One thing: There is a. Many things: There are lots of.", vi: "Một vật: There is a. Rất nhiều: There are lots of.", images: [img("bookshelf"), img("soccer-ball")],
          examples: [["There is a bed in my bedroom.", "Trong phòng ngủ của mình có một cái giường."], ["There are lots of soccer balls on my blanket.", "Trên chăn của mình có rất nhiều quả bóng đá."]] },
        { step: "Step 2 · I have · Mình có", title: "I have + number + things", titleVi: "Mình có + số + đồ vật", formula: "I have + number + things + on my + place.",
          arrows: [["twelve book", "twelve books", "Nhiều quyển → thêm s.", "More than one: add s.", "fix"], ["shelf", "on my shelf", "Trên kệ của mình → on my shelf.", "On my shelf.", "change"]],
          en: "Say what you have and where.", vi: "Nói mình có gì và để ở đâu.", image: img("jamie-room"),
          examples: [["I have twelve books on my shelf.", "Mình có mười hai quyển sách trên kệ."], ["Four books are about soccer.", "Bốn quyển nói về bóng đá."]] },
        { step: "Step 3 · My favorite · Mình thích nhất", title: "My favorite …", titleVi: "… mình thích nhất", formula: "My favorite + things + are + …",
          arrows: [["clothes", "My favorite clothes are …", "Nhiều đồ (clothes) → are.", "Clothes are many things: are.", "change"], ["shorts red", "red shorts", "Màu sắc đứng trước đồ vật.", "The colour comes before the thing.", "fix"]],
          en: "Say the things you like best.", vi: "Nói những thứ mình thích nhất.", images: [img("clothes"), img("jamie")],
          examples: [["My favorite clothes are my red shorts and red T-shirt for soccer.", "Quần áo mình thích nhất là quần đùi đỏ và áo phông đỏ để đá bóng."]] },
      ], slides: [
        { step: 1, image: img("jamie-room"), top: "One thing", line: "[be:There is] [key:a bed] [plain:in my bedroom].", vi: "Trong phòng ngủ của mình có một cái giường." },
        { step: 1, image: img("soccer-ball"), top: "Lots of", build: [["[be:There are]", "có"], ["[key:lots of soccer balls]", "rất nhiều quả bóng đá"], ["[plain:on my blanket].", "trên chăn của mình"]], vi: "Trên chăn của mình có rất nhiều quả bóng đá." },
        { step: 1, bad: "There is lots of toys.", line: "[be:There are] [key:lots of toys].", vi: "Nhiều đồ vật thì dùng There are." },
        { step: 2, image: img("bookshelf"), top: "I have", build: [["[who:I] [be:have]", "mình có"], ["[key:twelve books]", "mười hai quyển sách"], ["[plain:on my shelf].", "trên kệ"]], vi: "Mình có mười hai quyển sách trên kệ." },
        { step: 3, image: img("clothes"), top: "My favorite", line: "[who:My favorite clothes] [be:are] [key:my red shorts] [plain:and] [key:red T-shirt].", vi: "Quần áo mình thích nhất là quần đùi đỏ và áo phông đỏ." },
        { step: 2, image: img("jamie-room"), ask: { q: "[ask:How many] [key:books] [be:does] [who:Jamie] [key:have]?", a: "[who:He] [be:has] [key:twelve books]." }, vi: "Jamie có bao nhiêu quyển sách?", aVi: "Bạn ấy có mười hai quyển sách." },
        { step: 1, image: img("jamie-room"), ask: { q: "[ask:What] [be:is] [plain:next to Jamie’s bed]?", a: "[be:There is] [key:a blue rug] [plain:next to his bed]." }, vi: "Cạnh giường của Jamie có gì?", aVi: "Có một tấm thảm màu xanh cạnh giường." },
      ] },
      reading: {
        title: "Star Letter", titleVi: "Lá thư Ngôi Sao", source: "Student Book page 108 · Write to Junior Magazine, New York, New York, U.S.A.",
        how: "Jamie wrote to a magazine about his bedroom. Tap a part to hear it.", howVi: "Jamie viết thư cho một tạp chí về phòng ngủ của bạn ấy. Chạm vào từng đoạn để nghe.",
        images: [img("jamie-room"), img("bookshelf"), img("toy-box"), img("jamie")],
        paras: [
          ["Dear Junior Magazine, This is a picture of my bedroom. There is a bed in my bedroom. There are lots of soccer balls on my blanket and pillow.",
           "Gửi Tạp chí Thiếu Nhi, đây là bức tranh phòng ngủ của mình. Trong phòng có một cái giường. Trên chăn và gối của mình có rất nhiều quả bóng đá."],
          ["There is a bookshelf. I have twelve books on my shelf. Four books are about soccer. My clothes are in my cabinet.",
           "Có một cái kệ sách. Mình có mười hai quyển sách trên kệ. Bốn quyển nói về bóng đá. Quần áo của mình ở trong tủ."],
          ["My favorite clothes are my red shorts and red T-shirt for soccer. I have lots of toys and a big toy box.",
           "Quần áo mình thích nhất là quần đùi đỏ và áo phông đỏ để đá bóng. Mình có nhiều đồ chơi và một hộp đồ chơi lớn."],
          ["There is a blue rug next to my bed. There are soccer balls on my rug, too! I like my bedroom and I like soccer! Bye! From Jamie (age 7)",
           "Cạnh giường có một tấm thảm màu xanh. Trên thảm cũng có bóng đá nữa! Mình thích phòng ngủ của mình và mình thích bóng đá! Tạm biệt! Jamie (7 tuổi)"],
        ],
      },
      oops: { wrong: "There is lots of toys.", right: "There are lots of toys.", tip: "Lots of things: There are.", tipVi: "Rất nhiều đồ vật: dùng There are." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 109) ---------- */
    {
      id: "6", title: "Where is it?", titleVi: "Nó ở đâu?", sub: "Two bedrooms: A or B?", subVi: "Hai phòng ngủ: A hay B?",
      stop: img("bedroom-b"), page: 109, cols: 3,
      words: [
        w("shoes", "đôi giày", "shoes", "Where are the shoes? They’re on the rug.", "Đôi giày ở đâu? Ở trên thảm."),
        w("teddy bear", "gấu bông", "teddy-bear", "The teddy bear is on the bed.", "Gấu bông ở trên giường."),
        w("book", "quyển sách", "book", "The book is on the cabinet.", "Quyển sách ở trên tủ."),
        w("T-shirt", "áo phông", "t-shirt", "The T-shirt is on the chair.", "Áo phông ở trên ghế.", { say: "T shirt" }),
        w("ball", "quả bóng", "ball", "The ball is under the bed.", "Quả bóng ở dưới gầm giường."),
        w("bag", "cái túi", "bag", "The bag is under the table.", "Cái túi ở dưới gầm bàn."),
      ],
      grammar: { title: "Where is it?", titleVi: "Nó ở đâu?", steps: [
        { step: "Step 1 · One · Một vật", title: "Where’s the …? It’s …", titleVi: "… ở đâu? Nó ở …", formula: "Where’s + the + thing? → It’s + on / in / under + the + place.",
          arrows: [["Where is", "Where’s", "Viết ngắn: Where is → Where’s.", "The short form of Where is.", "change"], ["the bag", "It’s under the table.", "Một đồ vật → trả lời It’s.", "One thing: answer It’s.", "change"]],
          en: "Ask where one thing is.", vi: "Hỏi một đồ vật ở đâu.", image: img("bag"),
          examples: [["Where’s the bag? It’s under the table.", "Cái túi ở đâu? Ở dưới gầm bàn."], ["Where’s the teddy bear? It’s on the bed.", "Gấu bông ở đâu? Ở trên giường."]] },
        { step: "Step 2 · Many · Nhiều vật", title: "Where are the …? They’re …", titleVi: "… ở đâu? Chúng ở …", formula: "Where are + the + things? → They’re + on / in / under + the + place.",
          arrows: [["Where’s the shoes?", "Where are the shoes?", "Nhiều đồ vật → Where are.", "Many things: Where are.", "fix"], ["They are", "They’re", "Viết ngắn: They are → They’re.", "The short form of They are.", "change"]],
          en: "Ask where many things are.", vi: "Hỏi nhiều đồ vật ở đâu.", image: img("shoes"),
          examples: [["Where are the shoes? They’re on the rug.", "Đôi giày ở đâu? Ở trên thảm."]] },
        { step: "Step 3 · ? or . · Dấu ? hay dấu .", title: "Question mark or full stop", titleVi: "Dấu chấm hỏi hay dấu chấm", formula: "question + ?\nanswer + .",
          arrows: [["Where’s my pillow", "Where’s my pillow?", "Câu hỏi → dấu ?", "A question ends with ?", "change"], ["It’s on your cabinet", "It’s on your cabinet.", "Câu trả lời → dấu chấm.", "An answer ends with a full stop.", "change"]],
          en: "Questions end with ?, other sentences with a full stop.", vi: "Câu hỏi kết thúc bằng ?, câu khác bằng dấu chấm.", image: img("pillow"),
          examples: [["Is it on my cabinet?", "Nó có ở trên tủ của mình không?"], ["Yes, it is.", "Có, đúng vậy."]] },
      ], slides: [
        { step: 1, image: img("bag"), top: "Where?", build: [["[ask:Where’s]", "ở đâu"], ["[key:the bag]?", "cái túi"]], vi: "Cái túi ở đâu?" },
        { step: 1, image: img("bedroom-a"), top: "Answer", build: [["[who:It’s]", "nó ở"], ["[be:under]", "dưới"], ["[key:the table].", "cái bàn"]], vi: "Nó ở dưới gầm bàn." },
        { step: 2, image: img("shoes"), top: "Many", build: [["[ask:Where are]", "ở đâu"], ["[key:the shoes]?", "đôi giày"]], vi: "Đôi giày ở đâu?" },
        { step: 2, image: img("bedroom-b"), top: "They’re", line: "[who:They’re] [be:on] [key:the rug].", vi: "Chúng ở trên thảm." },
        { step: 2, bad: "Where’s the shoes?", line: "[ask:Where are] [key:the shoes]?", vi: "Nhiều đồ vật thì dùng Where are." },
        { step: 3, image: img("pillow"), top: "? or .", line: "[ask:Where’s] [key:my pillow]?", line2: "[who:It’s] [be:on] [key:your cabinet].", vi: "Câu hỏi: dấu ?. Câu trả lời: dấu chấm." },
        { step: 1, image: img("teddy-bear"), ask: { q: "[ask:Where’s] [key:the teddy bear]?", a: "[who:It’s] [be:on] [key:the bed]." }, vi: "Gấu bông ở đâu?", aVi: "Nó ở trên giường." },
        { step: 3, image: img("jamie"), ask: { q: "[plain:His name’s Jamie] [key:? or .]", a: "[plain:His name’s Jamie] [key:.]" }, vi: "Dấu ? hay dấu chấm?", aVi: "Dấu chấm: đây không phải câu hỏi.", say: "His name’s Jamie. Question mark or full stop?" },
      ] },
      pictures: { title: "Bedroom A and bedroom B", titleVi: "Phòng ngủ A và phòng ngủ B", how: "Look at the two bedrooms. Where are the things?", howVi: "Nhìn hai phòng ngủ. Các đồ vật ở đâu?",
        items: [{ label: "A", image: img("bedroom-a"), alt: "Bedroom A: a pink cabinet, a bed with a teddy bear, books on a shelf, a bag under a pink table, a T-shirt on a rocking chair" },
          { label: "B", image: img("bedroom-b"), alt: "Bedroom B: bunk beds, a toy box on top, a ball under the bottom bunk, a book on a grey cabinet, shoes on an oval rug" }] },
      quiz: { title: "Look again: ask and answer", titleVi: "Nhìn lại: hỏi và trả lời", items: [
        ["Where are the shoes?", "They’re on the rug."], ["Where’s the teddy bear?", "It’s on the bed."], ["Where’s the bag?", "It’s under the table."],
        ["Where’s the ball?", "It’s under the bed."], ["Where’s the book?", "It’s on the cabinet."], ["Where’s the T-shirt?", "It’s on the chair."]] },
      oops: { wrong: "Where’s the shoes?", right: "Where are the shoes?", tip: "Many things: Where are …? They’re …", tipVi: "Nhiều đồ vật: Where are …? They’re …" },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  let n = 0;
  const qid = (l) => `l${l}-${String(++n).padStart(2, "0")}`;
  const mc = (l, prompt, answer, options, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "mc", prompt, answer, options, ...x });
  const tf = (l, prompt, answer, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "tf", prompt: `True or False: ${prompt}`, answer, options: ["True", "False"], ...x });
  const bl = (l, prompt, answer, accept, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "blank", prompt, answer, accept: accept || [answer], ...x });
  const sc = (l, prompt, answer, x = {}) => Q.push({ id: qid(l), lesson: String(l), mode: "scramble", prompt, answer, words: answer.split(" "), ...x });

  /* Lesson 1: words and the story */
  mc(1, "What is it?", "rug", ["rug", "bed", "shelf"], { image: img("rug"), hint: "It is on the floor." });
  mc(1, "What is it?", "bed", ["bed", "cabinet", "pillow"], { image: img("bed"), hint: "You sleep in it." });
  mc(1, "What is it?", "cabinet", ["cabinet", "shelf", "rug"], { image: img("cabinet"), hint: "It has two doors." });
  mc(1, "What is it?", "shelf", ["shelf", "bed", "blanket"], { image: img("shelf"), hint: "You put books on it." });
  mc(1, "What is it?", "pillow", ["pillow", "blanket", "rug"], { image: img("pillow"), hint: "Your head is on it in bed." });
  mc(1, "What is it?", "blanket", ["blanket", "pillow", "cabinet"], { image: img("blanket"), hint: "It keeps you warm in bed." });
  mc(1, "Where’s the doll?", "on the rug", ["on the rug", "on the bed", "in the kitchen"], { image: img("story-1"), hint: "Read Grandma’s line in picture 1." });
  mc(1, "Where are the books?", "under the bed", ["under the bed", "on the shelf", "on the rug"], { image: img("story-1"), hint: "Read picture 1 again." });
  mc(1, "What does Rosy say?", "Sorry. I can clean up.", ["Sorry. I can clean up.", "Do you like my hat?", "Good job."], { image: img("story-1") });
  mc(1, "Who makes a mess in the kitchen?", "Billy", ["Billy", "Rosy", "Grandma"], { image: img("story-4"), hint: "Look at picture 4." });
  tf(1, "Grandma says, “Good girl, Rosy.”", "True", { image: img("story-2") });
  tf(1, "The kitchen is clean.", "False", { image: img("story-4"), hint: "Look at the pots on the floor." });
  tf(1, "Billy has a saucepan on his head.", "True", { image: img("story-4") });
  bl(1, "Sorry. I can clean ___.", "up", ["up"], { image: img("story-inset") });
  sc(1, "Put the words in order.", "There are books under the bed.", { image: img("books-bed") });

  /* Lesson 2: There’s / There are */
  mc(2, "___ a blanket.", "There’s", ["There’s", "There are"], { image: img("a-blanket"), hint: "One blanket." });
  mc(2, "___ three pillows.", "There are", ["There are", "There’s"], { image: img("three-pillows"), hint: "Three pillows: more than one." });
  mc(2, "___ a cabinet.", "There’s", ["There’s", "There are"], { image: img("a-cabinet") });
  mc(2, "___ two beds.", "There are", ["There are", "There’s"], { image: img("two-beds") });
  mc(2, "___ two rugs.", "There are", ["There are", "There’s"], { image: img("two-rugs") });
  mc(2, "___ a shelf.", "There’s", ["There’s", "There are"], { image: img("a-shelf") });
  mc(2, "How many pillows?", "There are three pillows.", ["There are three pillows.", "There’s one pillow.", "There are two pillows."], { image: img("three-pillows") });
  mc(2, "How many blankets?", "There’s one blanket.", ["There’s one blanket.", "There are two blankets.", "There are three blankets."], { image: img("a-blanket") });
  mc(2, "There are three ___ under the bed.", "books", ["books", "book"], { image: img("books-bed"), hint: "Three: add s." });
  tf(2, "There’s a doll on the rug.", "True", { image: img("doll-rug") });
  tf(2, "There are four books under the bed.", "False", { image: img("books-bed"), hint: "Count the books." });
  tf(2, "There are two rugs.", "True", { image: img("two-rugs") });
  bl(2, "There ___ two beds.", "are", ["are"], { image: img("two-beds") });
  bl(2, "How ___ rugs? There are two rugs.", "many", ["many"], { image: img("two-rugs") });
  sc(2, "Put the words in order.", "There’s a doll on the rug.", { image: img("doll-rug") });

  /* Lesson 3: numbers 11–20 and the song */
  mc(3, "What number is it?", "eleven", ["eleven", "seven", "twelve"], { image: img("n11") });
  mc(3, "What number is it?", "thirteen", ["thirteen", "thirty", "three"], { image: img("n13") });
  mc(3, "What number is it?", "fifteen", ["fifteen", "fifty", "five"], { image: img("n15") });
  mc(3, "What number is it?", "eighteen", ["eighteen", "eighty", "eight"], { image: img("n18") });
  mc(3, "What number is it?", "twenty", ["twenty", "twelve", "two"], { image: img("n20") });
  mc(3, "Eleven, twelve, ___", "thirteen", ["thirteen", "fourteen", "twenty"], { hint: "Count on one." });
  mc(3, "Sixteen, ___, eighteen", "seventeen", ["seventeen", "fifteen", "nineteen"]);
  mc(3, "There are ten in the bed. Two more get in. How many now?", "twelve", ["twelve", "eleven", "twenty"], { image: img("teddies"), hint: "Ten and two." });
  mc(3, "What does the little one say?", "Two more, two more.", ["Two more, two more.", "Good job.", "Clean up!"], { image: img("teddies") });
  tf(3, "Nineteen comes after twenty.", "False", { hint: "Nineteen, twenty." });
  tf(3, "Fourteen is 14.", "True", { image: img("n14") });
  tf(3, "At the end of the song there are twenty in the bed.", "True", { image: img("teddies") });
  bl(3, "Nineteen, ___! Help!", "twenty", ["twenty", "20"], { image: img("n20") });
  bl(3, "There are ten in the ___.", "bed", ["bed"], { image: img("teddies") });
  sc(3, "Put the words in order.", "There are twelve in the bed.", { image: img("teddies") });

  /* Lesson 4: short i */
  mc(4, "What is it?", "pig", ["pig", "pin", "fig"], { image: img("pig") });
  mc(4, "What is it?", "fig", ["fig", "pig", "big"], { image: img("fig") });
  mc(4, "What is it?", "pin", ["pin", "pen", "pig"], { image: img("pin"), hint: "i in the middle." });
  mc(4, "What is it?", "pen", ["pen", "pin", "pig"], { image: img("pen"), hint: "e in the middle." });
  mc(4, "Which word has i in the middle?", "big", ["big", "bed", "pen"]);
  mc(4, "Which word has i in the middle?", "fig", ["fig", "red", "ten"]);
  mc(4, "Keep the big ___.", "pin", ["pin", "pen", "pig"], { image: img("big") });
  mc(4, "Give the fig to a ___.", "pig", ["pig", "pin", "big"], { image: img("chant") });
  mc(4, "What does the pig have?", "a pin", ["a pin", "a pen", "a fig"], { image: img("pig"), hint: "Follow the i sounds." });
  tf(4, "Pig and pin have the same middle sound.", "True");
  tf(4, "Pen has i in the middle.", "False", { image: img("pen"), hint: "p-e-n." });
  bl(4, "A big, big ___ and a big, big fig.", "pin", ["pin"], { image: img("big") });
  bl(4, "p _ g: which letter is missing?", "i", ["i"], { image: img("pig") });
  sc(4, "Put the words in order.", "Give the fig to a pig.", { image: img("chant") });

  /* Lesson 5: Jamie’s Star Letter (reading) */
  const letterText = "There is a bed in my bedroom. There are lots of soccer balls on my blanket and pillow. There is a bookshelf. I have twelve books on my shelf. Four books are about soccer. My clothes are in my cabinet. I have lots of toys and a big toy box. There is a blue rug next to my bed.";
  mc(5, "What is it?", "toy box", ["toy box", "bookshelf", "cabinet"], { image: img("toy-box") });
  mc(5, "What is it?", "bookshelf", ["bookshelf", "toy box", "rug"], { image: img("bookshelf") });
  mc(5, "What is it?", "soccer ball", ["soccer ball", "doll", "pillow"], { image: img("soccer-ball") });
  mc(5, "How many books does Jamie have?", "twelve", ["twelve", "twenty", "four"], { passage: letterText, hint: "I have twelve books on my shelf." });
  mc(5, "How many books are about soccer?", "four", ["four", "twelve", "two"], { passage: letterText });
  mc(5, "Where are Jamie’s clothes?", "in his cabinet", ["in his cabinet", "on his bed", "in his toy box"], { passage: letterText });
  mc(5, "What color is Jamie’s rug?", "blue", ["blue", "red", "green"], { passage: letterText });
  mc(5, "How old is Jamie?", "seven", ["seven", "eleven", "twelve"], { image: img("jamie"), hint: "From Jamie (age 7)." });
  tf(5, "There are photos on his blanket.", "False", { image: img("jamie-room"), hint: "There are soccer balls on his blanket." });
  tf(5, "Jamie has twenty books.", "False", { passage: letterText });
  tf(5, "He has lots of toys.", "True", { passage: letterText });
  tf(5, "Jamie has two cabinets.", "False", { image: img("jamie-room") });
  tf(5, "There are soccer balls on the rug.", "True", { image: img("jamie-room") });
  tf(5, "He likes his bedroom.", "True", { hint: "I like my bedroom and I like soccer!" });
  bl(5, "There ___ lots of toys.", "are", ["are"], { image: img("toys") });
  sc(5, "Put the words in order.", "I have twelve books on my shelf.", { image: img("bookshelf") });

  /* Lesson 6: where is it? (listening, speaking, writing) */
  mc(6, "What is it?", "teddy bear", ["teddy bear", "doll", "bag"], { image: img("teddy-bear") });
  mc(6, "What are they?", "shoes", ["shoes", "socks", "books"], { image: img("shoes") });
  mc(6, "What is it?", "T-shirt", ["T-shirt", "bag", "blanket"], { image: img("t-shirt"), speak: "T shirt" });
  mc(6, "What is it?", "bag", ["bag", "ball", "book"], { image: img("bag") });
  mc(6, "Where’s the teddy bear?", "It’s on the bed.", ["It’s on the bed.", "It’s under the bed.", "They’re on the rug."], { image: img("bedroom-a"), hint: "Look at picture A." });
  mc(6, "Where are the shoes?", "They’re on the rug.", ["They’re on the rug.", "It’s on the rug.", "They’re on the bed."], { image: img("bedroom-b"), hint: "Many things: They’re." });
  mc(6, "___ the shoes?", "Where are", ["Where are", "Where’s"], { image: img("shoes") });
  mc(6, "___ the bag?", "Where’s", ["Where’s", "Where are"], { image: img("bag") });
  mc(6, "Where’s my pillow ___", "?", ["?", "."], { hint: "It is a question." });
  mc(6, "It’s on your cabinet ___", ".", [".", "?"], { hint: "It is an answer." });
  mc(6, "Is it in the kitchen ___", "?", ["?", "."]);
  mc(6, "There are lots of toys ___", ".", [".", "?"]);
  tf(6, "In picture B, the ball is under the bed.", "True", { image: img("bedroom-b") });
  tf(6, "In picture A, the bag is on the bed.", "False", { image: img("bedroom-a"), hint: "Look under the table." });
  bl(6, "Where are the shoes? ___ on the rug.", "They’re", ["They’re", "They're", "They are"], { image: img("shoes") });
  sc(6, "Put the words in order.", "Where’s the teddy bear?", { image: img("teddy-bear") });

  /* mixed */
  mc("mix", "___ a pillow on the bed.", "There’s", ["There’s", "There are"], { image: img("pillow") });
  mc("mix", "How many are in the bed at the end of the song?", "twenty", ["twenty", "twelve", "ten"], { image: img("teddies") });
  tf("mix", "Rosy cleans up her bedroom.", "True", { image: img("story-2") });
  mc("mix", "Which word has i in the middle?", "pin", ["pin", "pen", "bed"]);

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve things to put away in the big review: [lesson, word index] */
  const tidyIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["2", 0], ["2", 1], ["4", 0], ["4", 1], ["4", 2], ["3", 9]];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit13-tidy-room", title: "Rosy’s Tidy Room", titleWords: ["Rosy’s", "Tidy Room"], course: "Family and Friends 1, Unit 13" },
    design: {
      concept: "a Saturday clean-up in a cluttered bedroom: Grandma points at the clutter, and the class sorts toys, books and bedding back to the shelf, the cabinet, the bed and the toy box",
      navigation: "Rosy’s chest of drawers across the top: each drawer front carries a little photo label, slides out for the current lesson, and its brass knob turns gold as soon as the drawer is finished; dashed paper tags beside it open the tidy-up chart, the toy box and the play rug",
      signature: "word cards lie tipped over on the floor rug and straighten onto the shelf with a gold star once heard; grammar printed on label-maker tape strips; the big review is a messy room where each right answer puts one thing back in its place until the room is clean",
      fonts: ["Fraunces", "Lexend", "Playpen Sans"],
      palette: ["#285619", "#ffb36b", "#7a3b69", "#9fd8cb", "#c2452d", "#fff7ec"],
      motifs: ["chest of drawers", "brass knobs", "label-maker tape", "striped rug", "gold star stickers", "wooden shelf"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy and Grandma in Rosy’s bedroom on a sunny morning, with a few toys still on the floor", line: "Help Rosy clean up her bedroom, one drawer at a time.", lineVi: "Giúp Rosy dọn phòng ngủ, từng ngăn kéo một.", start: "Let’s clean up", focus: "60% 50%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding a pillow, ready to clean up", hello: "Hi, I’m Rosy! My room is a mess. Can you help me clean up?", helloVi: "Chào, mình là Rosy! Phòng mình bừa quá. Bạn giúp mình dọn dẹp nhé?" },
    lessons,
    final: {
      intro: "The room is a mess again! Answer a question to put each thing back in its place.",
      introVi: "Phòng lại bừa rồi! Trả lời đúng để cất từng đồ vật về chỗ của nó.",
      summary: [
        { lesson: "Clean up!", lessonVi: "Dọn dẹp nào!", cue: "Look, there’s a doll on the rug.", cueVi: "Nhìn kìa, có một con búp bê trên thảm.", reply: "Sorry. I can clean up.", replyVi: "Con xin lỗi. Con dọn được mà.", key: "rug · bed · cabinet · shelf · pillow · blanket", keyVi: "thảm · giường · tủ · kệ · gối · chăn" },
        { lesson: "There’s, there are", lessonVi: "Có một, có nhiều", cue: "How many pillows?", cueVi: "Có bao nhiêu cái gối?", reply: "There are three pillows.", replyVi: "Có ba cái gối.", key: "There’s + a + thing · There are + number + things", keyVi: "There’s + a + đồ vật · There are + số + đồ vật" },
        { lesson: "Numbers 11 to 20", lessonVi: "Các số 11 đến 20", cue: "There are ten in the bed.", cueVi: "Có mười bạn trên giường.", reply: "Two more get in. Eleven, twelve!", replyVi: "Thêm hai bạn nữa. Mười một, mười hai!", key: "eleven … twenty", keyVi: "mười một … hai mươi" },
        { lesson: "i in the middle", lessonVi: "Âm i ở giữa từ", cue: "A big, big pin", cueVi: "Một cây ghim thật to", reply: "And a big, big fig.", replyVi: "Và một quả sung thật to.", key: "pig · fig · pin · big", keyVi: "pig · fig · pin · big" },
        { lesson: "Jamie’s Star Letter", lessonVi: "Lá thư Ngôi Sao", cue: "How many books do you have?", cueVi: "Bạn có bao nhiêu quyển sách?", reply: "I have twelve books on my shelf.", replyVi: "Mình có mười hai quyển sách trên kệ.", key: "There are lots of + things", keyVi: "There are lots of + đồ vật" },
        { lesson: "Where is it?", lessonVi: "Nó ở đâu?", cue: "Where are the shoes?", cueVi: "Đôi giày ở đâu?", reply: "They’re on the rug.", replyVi: "Ở trên thảm.", key: "Where’s …? It’s … · Where are …? They’re …", keyVi: "Where’s …? It’s … · Where are …? They’re …" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("story-2"),
    },
    collect: {
      lock: "mess",
      items: tidyIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} things put away", boardVi: "Đã cất {n}/{total} đồ vật",
      got: "Put away: {word}!", gotVi: "Đã cất: {vi}!",
      all: "The room is clean! Good job!", allVi: "Phòng sạch rồi! Giỏi lắm!",
      some: "Keep going: there are more things on the floor.", someVi: "Tiếp tục nào: dưới sàn còn đồ vật.",
      again: "Make a mess and tidy again", againVi: "Bày ra rồi dọn lại",
      how: "Answer the question. A right answer puts the next thing away.",
      finish: "Rosy’s room is tidy!", cheerAll: "Tidy-up star!", cheerSome: "Good work!",
    },
    questions: Q,
  };
})();
