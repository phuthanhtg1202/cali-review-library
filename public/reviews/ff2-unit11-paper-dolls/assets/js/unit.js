/* Paper Dolls, Family and Friends 2 Unit 11 "What are you wearing?" (Student Book pages 88-93).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/paperdoll.js.
   The words, sounds and grammar follow the syllabus and the class reminders. The story, the poem, the chant and the
   listening are written for this review (the book's own texts and recordings are not copied); the song is only named.
   The lesson 6 reading and the station text follow the teacher's reminder sheets.
   The .webp pictures in assets/img/ are blank placeholders until the real ones are made: ART-PROMPTS.md has a prompt
   for each. The clock pictures (.svg) are finished drawings, so their hands are exact. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const clockImg = (h, m) => `assets/img/clock-${h}-${String(m).padStart(2, "0")}.svg`;
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: image.includes("/") ? image : img(image), model, modelVi, ...extra });

  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const SO = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
  const MIN = [[0, "o’clock", ""], [15, "fifteen", " mười lăm"], [30, "thirty", " ba mươi"], [45, "forty-five", " bốn mươi lăm"]];
  const timeEn = (h, m) => `${NUM[h]} ${MIN.find((x) => x[0] === m)[1]}`;
  const timeVi = (h, m) => `${SO[h]} giờ${MIN.find((x) => x[0] === m)[2]}`;

  /* colours and clothes: the word, the meaning, the verb Vietnamese uses, and whether it takes "a" */
  const COLOURS = { red: "đỏ", blue: "xanh dương", yellow: "vàng", green: "xanh lá", white: "trắng", black: "đen", pink: "hồng", orange: "cam", brown: "nâu", purple: "tím" };
  const CLOTHES = {
    shirt: ["shirt", "áo sơ mi", "mặc", true], tshirt: ["T-shirt", "áo phông", "mặc", true], dress: ["dress", "váy liền", "mặc", true],
    skirt: ["skirt", "chân váy", "mặc", true], sweater: ["sweater", "áo len", "mặc", true], coat: ["coat", "áo khoác", "mặc", true],
    hat: ["hat", "mũ", "đội", true], scarf: ["scarf", "khăn quàng", "quàng", true], pants: ["pants", "quần dài", "mặc", false],
    jeans: ["jeans", "quần bò", "mặc", false], shorts: ["shorts", "quần đùi", "mặc", false], shoes: ["shoes", "giày", "đi", false],
    boots: ["boots", "ủng", "đi", false], socks: ["socks", "tất", "đi", false], gloves: ["gloves", "găng tay", "đeo", false],
  };
  const thing = (colour, c) => `${CLOTHES[c][3] ? "a " : ""}${colour} ${CLOTHES[c][0]}`;

  /* lesson 2 builder: dress a paper doll, then ask about it */
  const WHO = [["I", "I|be:’m", "you", "are", "Bạn", "Mình", "girl"], ["He", "He|be:’s", "he", "is", "Bạn ấy (trai)", "Bạn ấy (trai)", "boy"], ["She", "She|be:’s", "she", "is", "Bạn ấy (gái)", "Bạn ấy (gái)", "woman"]];
  const HUE = ["red", "blue", "yellow", "green"], WEAR = ["shirt", "tshirt", "coat", "hat", "pants", "shoes"];
  const dressRows = [];
  WHO.forEach(([label, subj, low, be, askVi, ansVi, kid], p) => HUE.forEach((c, i) => WEAR.forEach((g, j) => {
    const [, gVi, verb, a] = CLOTHES[g], [sw, sb] = subj.split("|be:");
    dressRows.push({
      pick: [p, i, j], who: kid, wear: `${g}:${c}`, image: img(`w-${g}`),
      q: `[ask:What] [be:${be}] [who:${low}] [key:wearing]?`,
      a: `[who:${sw}|be:${sb}] [key:wearing] [plain:${a ? "a " : ""}${c} ${CLOTHES[g][0]}].`,
      qVi: `${askVi} đang ${verb} gì?`, aVi: `${ansVi} đang ${verb} ${gVi} ${COLOURS[c]}.`,
    });
  })));

  /* lesson 3 builder: set the clock */
  const clockRows = [];
  for (let h = 1; h <= 12; h++) MIN.forEach(([m], j) => clockRows.push({
    pick: [h - 1, j], h, m, image: clockImg(h, m),
    q: "[ask:What time] [be:is] [who:it]?", a: `[who:It|be:’s] [key:${NUM[h]}] [plain:${MIN[j][1]}].`,
    qVi: "Mấy giờ rồi?", aVi: `${timeVi(h, m)[0].toUpperCase()}${timeVi(h, m).slice(1)}.`,
  }));

  let n = 0;
  const Q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${String(++n).padStart(3, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => Q(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => Q(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, more) => Q(l, "blank", prompt, answer, { accept: [answer], ...more });
  const order = (l, answer, words, more) => Q(l, "scramble", "Put the words in order.", answer, { words, ...more });
  const pic = (name, more = {}) => ({ image: img(name), ...more });
  const tpic = (h, m, more = {}) => ({ image: clockImg(h, m), ...more });

  const lessons = [
    /* ---------------- 1: clothes and a story (p. 88) ---------------- */
    {
      id: "1", title: "Rosy’s paper dolls", titleVi: "Búp bê giấy của Rosy", sub: "Clothes and a story", subVi: "Quần áo và truyện", page: "88", cols: 3, stop: img("w-scarf"),
      words: [
        w("skirt", "chân váy", "w-skirt", "She’s wearing a red skirt.", "Bạn ấy đang mặc chân váy đỏ."),
        w("scarf", "khăn quàng", "w-scarf", "He’s wearing a green scarf.", "Bạn ấy đang quàng khăn xanh."),
        w("gloves", "găng tay", "w-gloves", "She’s wearing yellow gloves.", "Bạn ấy đang đeo găng vàng."),
        w("jeans", "quần bò", "w-jeans", "He’s wearing blue jeans.", "Bạn ấy đang mặc quần bò xanh."),
        w("boots", "ủng, bốt", "w-boots", "She’s wearing black boots.", "Bạn ấy đang đi ủng đen."),
        w("shirt", "áo sơ mi", "w-shirt", "He’s wearing a white shirt.", "Bạn ấy đang mặc áo sơ mi trắng."),
      ],
      story: { title: "Rosy’s paper dolls", titleVi: "Búp bê giấy của Rosy", right: ["Billy"], source: "A story written for this review. The Student Book story is on page 88.", sourceVi: "Truyện viết riêng cho trang ôn tập. Truyện trong sách ở trang 88.", panels: [
        { image: img("story-1"), alt: "Rosy cuts out a paper doll at the kitchen table while Billy watches", lines: [["Billy", "What’s that?", "Cái gì thế?"], ["Rosy", "It’s a paper doll. She’s wearing a skirt.", "Búp bê giấy đó. Bạn ấy đang mặc chân váy."]] },
        { image: img("story-2"), alt: "Rosy puts a paper scarf on the doll", lines: [["Rosy", "It’s cold today.", "Hôm nay trời lạnh."], ["Rosy", "Now she’s wearing a scarf.", "Giờ bạn ấy quàng khăn."]] },
        { image: img("story-3"), alt: "Billy holds a paper doll of Grandma with yellow gloves", lines: [["Billy", "Look! It’s Grandma.", "Nhìn này! Là bà."], ["Billy", "She’s wearing yellow gloves.", "Bà đang đeo găng tay vàng."]] },
        { image: img("story-4"), alt: "Rosy shows Billy a paper doll that looks like him", lines: [["Rosy", "And this doll is you!", "Còn búp bê này là cậu!"], ["Rosy", "He’s wearing a shirt and jeans.", "Bạn ấy mặc áo sơ mi và quần bò."]] },
        { image: img("story-5"), alt: "Billy draws big black boots for his doll", lines: [["Billy", "I like boots!", "Tớ thích đi ủng!"], ["Billy", "Now he’s wearing big black boots.", "Giờ bạn ấy đi đôi ủng đen to."]] },
        { image: img("story-6"), alt: "Grandma at the door in a coat, scarf and gloves, holding Billy’s boots", lines: [["Grandma", "Get dressed, Billy! Aunt May is coming.", "Mặc đồ vào, Billy! Cô May sắp đến."], ["Billy", "Wait! Where are my boots?", "Chờ con! Ủng của con đâu rồi?"]] },
      ] },
      grammar: { title: "She’s wearing …", titleVi: "Bạn ấy đang mặc …", steps: [
        { step: "Step 1 · One thing · Một món", title: "She’s wearing a skirt", titleVi: "Bạn ấy đang mặc chân váy", formula: "He’s / She’s + wearing + a + thing.",
          arrows: [["She is", "She’s", "is viết ngắn thành ’s."], ["a skirt", "She’s wearing a skirt.", "Một món đồ thì có a."]],
          en: "One thing: put a before it.", vi: "Một món đồ: thêm a ở trước.", image: img("w-skirt"), examples: [["She’s wearing a skirt.", "Bạn ấy (gái) đang mặc chân váy."], ["He’s wearing a shirt.", "Bạn ấy (trai) đang mặc áo sơ mi."]] },
        { step: "Step 2 · Two things · Số nhiều", title: "He’s wearing jeans", titleVi: "Bạn ấy đang mặc quần bò", formula: "He’s / She’s + wearing + things.",
          arrows: [["one boot", "boots", "Một đôi, hai chiếc → thêm s."], ["He’s wearing a boots.", "He’s wearing boots.", "gloves, jeans, boots: không có a."]],
          en: "Gloves, jeans and boots: no a.", vi: "gloves, jeans, boots: không dùng a.", images: [img("w-jeans"), img("w-boots")], examples: [["He’s wearing jeans.", "Bạn ấy đang mặc quần bò."], ["She’s wearing gloves.", "Bạn ấy đang đeo găng tay."]] },
        { step: "Step 3 · and · Và", title: "a skirt and a scarf", titleVi: "Chân váy và khăn quàng", formula: "She’s wearing + thing + and + thing.",
          arrows: [["a skirt", "a skirt and a scarf", "Nối hai món bằng and."], ["a scarf and a gloves", "a scarf and gloves", "Sau and, gloves vẫn không có a."]],
          en: "Use and to join two things.", vi: "Dùng and để nối hai món.", images: [img("w-skirt"), img("w-scarf")], examples: [["She’s wearing a skirt and a scarf.", "Bạn ấy đang mặc chân váy và quàng khăn."], ["He’s wearing a shirt and jeans.", "Bạn ấy đang mặc áo sơ mi và quần bò."]] },
      ], slides: [
        { step: 1, image: img("w-skirt"), top: "She", build: [["[who:She|be:’s]", "bạn ấy (gái) đang"], ["[key:wearing]", "mặc"], ["[plain:a skirt].", "một chiếc chân váy"]], vi: "Bạn ấy đang mặc chân váy." },
        { step: 1, image: img("w-skirt"), pair: ["she is", "she’s"], vi: "she’s là cách viết ngắn của she is.", say: "she is. she’s." },
        { step: 1, image: img("w-shirt"), line: "[who:He|be:’s] [key:wearing] [plain:a shirt].", vi: "Bạn ấy (trai) đang mặc áo sơ mi." },
        { step: 1, image: img("w-scarf"), bad: "He’s wearing scarf.", line: "[who:He|be:’s] [key:wearing] [plain:a scarf].", vi: "Một chiếc khăn: nhớ a." },
        { step: 2, image: img("w-jeans"), top: "No a", build: [["[who:He|be:’s]", "bạn ấy đang"], ["[key:wearing]", "mặc"], ["[plain:jeans].", "quần bò"]], vi: "Bạn ấy đang mặc quần bò." },
        { step: 2, image: img("w-boots"), bad: "She’s wearing a boots.", line: "[who:She|be:’s] [key:wearing] [plain:boots].", vi: "boots là số nhiều: không có a." },
        { step: 2, image: img("w-gloves"), line: "[who:She|be:’s] [key:wearing] [plain:gloves].", vi: "Bạn ấy đang đeo găng tay." },
        { step: 3, image: img("story-2"), build: [["[who:She|be:’s]", "bạn ấy đang"], ["[key:wearing]", "mặc"], ["[plain:a skirt]", "chân váy"], ["[be:and]", "và"], ["[plain:a scarf].", "khăn quàng"]], vi: "Bạn ấy đang mặc chân váy và quàng khăn." },
        { step: 3, image: img("story-4"), ask: { q: "[be:Is] [who:he] [key:wearing] [plain:jeans]?", a: "[plain:Yes,] [who:he] [be:is]." }, vi: "Bạn ấy có mặc quần bò không?", aVi: "Có." },
      ] },
      oops: { wrong: "She’s wearing a boots.", right: "She’s wearing boots.", tip: "Boots, gloves, jeans: no a.", tipVi: "Với boots, gloves, jeans không dùng a." },
    },

    /* ---------------- 2: What are you wearing? (p. 89) ---------------- */
    {
      id: "2", title: "What are you wearing?", titleVi: "Bạn đang mặc gì?", sub: "Ask and answer about clothes", subVi: "Hỏi đáp về quần áo", page: "89", cols: 3, stop: img("w-coat"),
      words: [
        w("dress", "váy liền", "w-dress", "I’m wearing a pink dress.", "Mình đang mặc váy liền màu hồng."),
        w("T-shirt", "áo phông", "w-tshirt", "I’m wearing a purple T-shirt.", "Mình đang mặc áo phông tím."),
        w("pants", "quần dài", "w-pants", "He’s wearing black pants.", "Bạn ấy đang mặc quần đen."),
        w("coat", "áo khoác", "w-coat", "She’s wearing a blue coat.", "Bạn ấy đang mặc áo khoác xanh."),
        w("hat", "mũ", "w-hat", "He’s wearing a red hat.", "Bạn ấy đang đội mũ đỏ."),
        w("shoes", "giày", "w-shoes", "I’m wearing brown shoes.", "Mình đang đi giày nâu."),
      ],
      grammar: { steps: [
        { step: "Step 1 · you · Bạn", title: "What are you wearing?", titleVi: "Bạn đang mặc gì?", formula: "What are you wearing?\nI’m wearing + clothes.",
          arrows: [["you", "I’m", "Người ta hỏi you, mình trả lời I’m."], ["I am", "I’m", "am viết ngắn thành ’m."], ["What are you wearing?", "I’m wearing jeans.", "Đổi What thành tên món đồ, đặt ở cuối."]],
          en: "Ask with you. Answer with I.", vi: "Hỏi bằng you. Trả lời bằng I.", image: img("w-tshirt"), examples: [["What are you wearing? I’m wearing jeans.", "Bạn đang mặc gì? Mình đang mặc quần bò."], ["What are you wearing? I’m wearing a blue skirt.", "Bạn đang mặc gì? Mình đang mặc chân váy xanh."]] },
        { step: "Step 2 · he, she · Bạn ấy", title: "What’s he wearing?", titleVi: "Bạn ấy đang mặc gì?", formula: "What’s he / she wearing?\nHe’s / She’s wearing + clothes.",
          arrows: [["What is", "What’s", "is viết ngắn thành ’s."], ["are you", "is he", "Hỏi về người khác: dùng is, không dùng are."], ["What’s he wearing?", "He’s wearing a shirt.", "he hỏi thì he trả lời."]],
          en: "Use is with he and she.", vi: "Với he, she dùng is.", images: [img("w-shirt"), img("w-pants")], examples: [["What’s he wearing? He’s wearing a yellow shirt.", "Bạn ấy (trai) mặc gì? Áo sơ mi vàng."], ["What’s she wearing? She’s wearing red pants.", "Bạn ấy (gái) mặc gì? Quần đỏ."]] },
        { step: "Step 3 · Colour · Màu", title: "a yellow shirt", titleVi: "Áo sơ mi vàng", formula: "a + colour + thing\ncolour + things",
          arrows: [["a shirt yellow", "a yellow shirt", "Màu đứng TRƯỚC món đồ."], ["pants red", "red pants", "Số nhiều: màu rồi đến đồ, không có a."]],
          en: "Say the colour first.", vi: "Nói màu trước, rồi đến đồ.", images: [img("w-coat"), img("w-hat")], examples: [["a blue coat", "một chiếc áo khoác xanh"], ["brown shoes", "đôi giày nâu"]] },
      ], slides: [
        { step: 1, image: img("w-tshirt"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:are]", "đang"], ["[who:you]", "bạn"], ["[key:wearing]?", "mặc"]], vi: "Bạn đang mặc gì?" },
        { step: 1, image: img("w-jeans"), build: [["[who:I|be:’m]", "mình đang"], ["[key:wearing]", "mặc"], ["[plain:jeans].", "quần bò"]], vi: "Mình đang mặc quần bò." },
        { step: 1, image: img("w-jeans"), pair: ["I am", "I’m"], vi: "I’m là cách viết ngắn của I am.", say: "I am. I’m." },
        { step: 1, image: img("w-dress"), ask: { q: "[ask:What] [be:are] [who:you] [key:wearing]?", a: "[who:I|be:’m] [key:wearing] [plain:a pink dress]." }, vi: "Bạn đang mặc gì?", aVi: "Mình đang mặc váy hồng." },
        { step: 2, image: img("w-shirt"), top: "He", build: [["[ask:What|be:’s]", "cái gì đang"], ["[who:he]", "bạn ấy (trai)"], ["[key:wearing]?", "mặc"]], vi: "Bạn ấy đang mặc gì?" },
        { step: 2, image: img("w-shirt"), line: "[who:He|be:’s] [key:wearing] [plain:a white shirt].", vi: "Bạn ấy đang mặc áo sơ mi trắng." },
        { step: 2, image: img("w-coat"), top: "She", line: "[ask:What|be:’s] [who:she] [key:wearing]?", vi: "Bạn ấy đang mặc gì?" },
        { step: 2, image: img("w-coat"), line: "[who:She|be:’s] [key:wearing] [plain:a blue coat].", vi: "Bạn ấy đang mặc áo khoác xanh." },
        { step: 2, image: img("w-hat"), bad: "What are he wearing?", line: "[ask:What|be:’s] [who:he] [key:wearing]?", vi: "he đi với is." },
        { step: 3, image: img("w-hat"), pair: ["a hat red", "a red hat"], mark: "→", vi: "Màu đứng trước.", say: "a red hat." },
        { step: 3, image: img("w-shoes"), build: [["[who:I|be:’m]", "mình đang"], ["[key:wearing]", "đi"], ["[be:brown]", "màu nâu"], ["[plain:shoes].", "giày"]], vi: "Mình đang đi giày nâu." },
        { step: 3, image: img("w-pants"), ask: { q: "[ask:What|be:’s] [who:he] [key:wearing]?", a: "[who:He|be:’s] [key:wearing] [plain:black pants]." }, vi: "Bạn ấy đang mặc gì?", aVi: "Bạn ấy đang mặc quần đen." },
      ] },
      builder: {
        how: "Pick who, a colour and a thing. Dress the doll, then tap a coloured line to hear it.", howVi: "Chọn người, màu và món đồ. Mặc cho búp bê rồi chạm vào câu màu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: WHO.map((x) => ({ label: x[0] })) },
          { label: "Colour?", labelVi: "Màu gì?", options: HUE.map((c) => ({ label: c })) },
          { label: "What?", labelVi: "Đồ gì?", options: WEAR.map((g) => ({ label: CLOTHES[g][0], image: img(`w-${g}`) })) },
        ],
        rows: dressRows,
        legend: [["ask", "question"], ["be", "am / is / are"], ["who", "who"], ["key", "wearing"], ["plain", "clothes"]],
      },
      oops: { wrong: "He’s wearing a shirt yellow.", right: "He’s wearing a yellow shirt.", tip: "Colour first, then the thing.", tipVi: "Màu đứng trước món đồ." },
    },

    /* ---------------- 3: time and the song (p. 90) ---------------- */
    {
      id: "3", title: "What time is it?", titleVi: "Mấy giờ rồi?", sub: "Fifteen, thirty and a song", subVi: "Giờ, phút và bài hát", page: "90", cols: 4, stop: clockImg(2, 30), clock: true,
      words: [
        w("two o’clock", "hai giờ", clockImg(2, 0), "It’s two o’clock.", "Hai giờ rồi.", { time: [2, 0] }),
        w("two fifteen", "hai giờ mười lăm", clockImg(2, 15), "It’s two fifteen.", "Hai giờ mười lăm.", { time: [2, 15] }),
        w("two thirty", "hai giờ ba mươi", clockImg(2, 30), "It’s two thirty.", "Hai giờ ba mươi (hai rưỡi).", { time: [2, 30] }),
        w("two forty-five", "hai giờ bốn mươi lăm", clockImg(2, 45), "It’s two forty-five.", "Hai giờ bốn mươi lăm.", { time: [2, 45] }),
      ],
      song: { title: "What time is it?", titleVi: "Mấy giờ rồi?", page: "90", note: "Listen to the song from the book. Put your hand up when you hear one of these words.", noteVi: "Nghe bài hát trong sách. Giơ tay khi nghe thấy một trong các từ này.",
        listenFor: ["time", "o’clock", "fifteen", "thirty"] },
      grammar: { steps: [
        { step: "Step 1 · o’clock · Giờ đúng", title: "It’s two o’clock", titleVi: "Hai giờ rồi", formula: "It’s + number + o’clock.",
          arrows: [["2", "two", "Đọc số thành chữ."], ["two", "two o’clock", "Kim dài chỉ 12 → o’clock."], ["two o’clock", "It’s two o’clock.", "Trả lời bằng It’s."]],
          en: "The long hand on 12: say o’clock.", vi: "Kim dài chỉ số 12: nói o’clock.", image: clockImg(2, 0), examples: [["It’s two o’clock.", "Hai giờ rồi."], ["It’s eight o’clock.", "Tám giờ rồi."]] },
        { step: "Step 2 · Minutes · Phút", title: "two fifteen, two thirty", titleVi: "Hai giờ mười lăm, hai rưỡi", formula: "It’s + hour + minutes.",
          arrows: [["2:15", "two fifteen", "Giờ trước, phút sau."], ["2:30", "two thirty", "30 phút là thirty."], ["2:45", "two forty-five", "45 phút là forty-five."]],
          en: "Say the hour, then the minutes.", vi: "Nói giờ trước rồi đến phút.", images: [clockImg(2, 15), clockImg(2, 45)], examples: [["It’s two fifteen.", "Hai giờ mười lăm."], ["It’s two thirty.", "Hai giờ ba mươi."]] },
        { step: "Step 3 · Spell · Đánh vần", title: "fifteen, thirty, clock", titleVi: "Cách viết", formula: "f-i-f-t-e-e-n\nt-h-i-r-t-y\nc-l-o-c-k",
          arrows: [["five", "fifteen", "five đổi thành fif rồi thêm teen."], ["three", "thirty", "three đổi thành thir rồi thêm ty."]],
          en: "Say each letter, then the word.", vi: "Đọc từng chữ cái rồi đọc cả từ.", image: clockImg(2, 30), examples: [["fifteen", "mười lăm"], ["thirty", "ba mươi"]] },
      ], slides: [
        { step: 1, image: clockImg(2, 0), top: "Ask", build: [["[ask:What time]", "mấy giờ"], ["[be:is]", "là"], ["[who:it]?", "nó"]], vi: "Mấy giờ rồi?" },
        { step: 1, image: clockImg(2, 0), build: [["[who:It|be:’s]", "bây giờ là"], ["[key:two]", "hai"], ["[plain:o’clock].", "giờ đúng"]], vi: "Hai giờ rồi." },
        { step: 1, image: clockImg(8, 0), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:eight] [plain:o’clock]." }, vi: "Mấy giờ rồi?", aVi: "Tám giờ rồi." },
        { step: 2, image: clockImg(2, 15), build: [["[who:It|be:’s]", "bây giờ là"], ["[key:two]", "hai giờ"], ["[plain:fifteen].", "mười lăm"]], vi: "Hai giờ mười lăm." },
        { step: 2, image: clockImg(2, 30), line: "[who:It|be:’s] [key:two] [plain:thirty].", vi: "Hai giờ ba mươi." },
        { step: 2, image: clockImg(2, 45), line: "[who:It|be:’s] [key:two] [plain:forty-five].", vi: "Hai giờ bốn mươi lăm." },
        { step: 2, image: clockImg(2, 30), bad: "It’s two thirty o’clock.", line: "[who:It|be:’s] [key:two] [plain:thirty].", vi: "Có phút rồi thì không nói o’clock." },
        { step: 2, image: clockImg(7, 15), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:seven] [plain:fifteen]." }, vi: "Mấy giờ rồi?", aVi: "Bảy giờ mười lăm." },
        { step: 3, image: clockImg(2, 15), pair: ["f-i-f-t-e-e-n", "fifteen"], mark: "→", vi: "mười lăm", say: "f. i. f. t. e. e. n. fifteen." },
        { step: 3, image: clockImg(2, 30), pair: ["t-h-i-r-t-y", "thirty"], mark: "→", vi: "ba mươi", say: "t. h. i. r. t. y. thirty." },
        { step: 3, image: clockImg(3, 0), pair: ["c-l-o-c-k", "clock"], mark: "→", vi: "đồng hồ", say: "c. l. o. c. k. clock." },
      ] },
      builder: {
        how: "Pick the hour and the minutes. Watch the hands, then tap a coloured line to hear it.", howVi: "Chọn giờ và phút. Nhìn kim đồng hồ rồi chạm vào câu màu để nghe.",
        pickers: [
          { label: "Hour?", labelVi: "Giờ nào?", options: NUM.slice(1).map((_, i) => ({ label: String(i + 1) })) },
          { label: "Minutes?", labelVi: "Mấy phút?", options: MIN.map(([m, name]) => ({ label: m ? name : "o’clock" })) },
        ],
        rows: clockRows,
        legend: [["ask", "question"], ["be", "is"], ["who", "it"], ["key", "the hour"], ["plain", "the minutes"]],
      },
      oops: { wrong: "It’s two thirty o’clock.", right: "It’s two thirty.", tip: "Minutes or o’clock, not both.", tipVi: "Đã nói phút thì bỏ o’clock." },
    },

    /* ---------------- 4: phonics o and magic e (p. 91) ---------------- */
    {
      id: "4", title: "o and magic e", titleVi: "Chữ e phép thuật", sub: "The long o sound", subVi: "Âm o dài", page: "91", cols: 5, stop: img("w-bone"),
      words: [
        w("nose", "cái mũi", "w-nose", "This is my nose.", "Đây là mũi của mình."),
        w("rope", "dây thừng", "w-rope", "It’s a long rope.", "Đó là một sợi dây dài."),
        w("stone", "hòn đá", "w-stone", "It’s a big stone.", "Đó là một hòn đá to."),
        w("bone", "khúc xương", "w-bone", "What’s this? It’s a bone.", "Cái gì đây? Một khúc xương."),
        w("home", "nhà", "w-home", "We’re going home.", "Chúng mình đang về nhà."),
      ],
      chant: { title: "Rose and the bone", titleVi: "Rose và khúc xương", image: img("chant-rose"), source: "A chant written for this review. The book’s chant is on page 91.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài vè trong sách ở trang 91.", lines: [
        ["Rose the dog has got a bone.", "Chó Rose có một khúc xương.", "w-bone"],
        ["She puts it on a big grey stone.", "Nó đặt lên một hòn đá xám to.", "w-stone"],
        ["She pulls it with a long, long rope.", "Nó kéo bằng một sợi dây thật dài.", "w-rope"],
        ["Then off she goes, all the way home,", "Rồi nó đi một mạch về nhà,", "w-home"],
        ["with the bone on her nose!", "đội khúc xương trên mũi!", "w-nose"],
      ] },
      grammar: { title: "Magic e", titleVi: "Chữ e phép thuật", steps: [
        { step: "Step 1 · o + e", title: "Magic e makes o long", titleVi: "e làm o đọc dài", formula: "o + letter + e → long o",
          arrows: [["hop", "hope", "Thêm e: o đọc thành “âu”."], ["not", "note", "Chữ e đứng cuối, không đọc."], ["rob", "robe", "o đọc đúng tên của nó."]],
          en: "The e is quiet. It makes o say its name.", vi: "Chữ e im lặng và làm o đọc đúng tên mình.", images: [img("w-bone"), img("w-nose")], examples: [["b, o, ne, bone.", "khúc xương"], ["n, o, se, nose.", "cái mũi"]] },
        { step: "Step 2 · It’s a · Một cái", title: "What’s this? It’s a bone", titleVi: "Cái gì đây? Một khúc xương", formula: "What’s this?\nIt’s a + thing.",
          arrows: [["What is", "What’s", "is viết ngắn thành ’s."], ["bone", "It’s a bone.", "Một cái: It’s a + đồ vật."]],
          en: "One thing: It’s a …", vi: "Một cái: It’s a …", image: img("w-stone"), examples: [["What’s this? It’s a stone.", "Cái gì đây? Một hòn đá."], ["What’s this? It’s a rope.", "Cái gì đây? Một sợi dây."]] },
        { step: "Step 3 · These are · Nhiều cái", title: "These are two bones", titleVi: "Đây là hai khúc xương", formula: "These are + number + thing + s.",
          arrows: [["This is", "These are", "Nhiều cái: These are."], ["a bone", "two bones", "Thêm số và s ở cuối."]],
          en: "Two or more: These are …", vi: "Từ hai cái: These are …", image: img("w-bone"), examples: [["These are two bones.", "Đây là hai khúc xương."], ["These are two stones.", "Đây là hai hòn đá."]] },
      ], slides: [
        { step: 1, image: img("w-home"), pair: ["o + e", "long o"], mark: "→", vi: "e làm o đọc dài.", say: "o. oh." },
        { step: 1, image: img("w-rope"), pair: ["hop", "hope"], mark: "→", vi: "Thêm e: o đọc dài.", say: "hop. hope." },
        { step: 1, image: img("w-nose"), pair: ["not", "note"], mark: "→", vi: "Thêm e: o đọc dài.", say: "not. note." },
        { step: 1, image: img("w-bone"), top: "Build", build: [["[who:b]", "âm đầu"], ["[key:one]", "o dài + n"]], vi: "b + one = bone" },
        { step: 1, image: img("w-stone"), top: "Build", build: [["[who:st]", "âm đầu"], ["[key:one]", "o dài + n"]], vi: "st + one = stone" },
        { step: 1, image: img("w-rope"), top: "Build", build: [["[who:r]", "âm đầu"], ["[key:ope]", "o dài + p"]], vi: "r + ope = rope" },
        { step: 1, image: img("w-home"), top: "Build", build: [["[who:h]", "âm đầu"], ["[key:ome]", "o dài + m"]], vi: "h + ome = home" },
        { step: 1, image: img("w-nose"), top: "Build", build: [["[who:n]", "âm đầu"], ["[key:ose]", "o dài + z"]], vi: "n + ose = nose" },
        { step: 2, image: img("w-bone"), build: [["[ask:What|be:’s]", "cái gì là"], ["[who:this]?", "cái này"]], vi: "Cái gì đây?" },
        { step: 2, image: img("w-stone"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [plain:a] [key:stone]." }, vi: "Cái gì đây?", aVi: "Một hòn đá." },
        { step: 3, image: img("w-bone"), build: [["[who:These]", "những cái này"], ["[be:are]", "là"], ["[plain:two]", "hai"], ["[key:bones].", "khúc xương"]], vi: "Đây là hai khúc xương." },
      ] },
      oops: { wrong: "These is two bone.", right: "These are two bones.", tip: "Two things: These are … s.", tipVi: "Nhiều cái: These are và thêm s." },
    },

    /* ---------------- 5: reading (p. 92) ---------------- */
    {
      id: "5", title: "At the airport", titleVi: "Ở sân bay", sub: "A poem and a train station", subVi: "Đọc thơ và ở nhà ga", page: "92", cols: 3, stop: img("w-plane"),
      words: [
        w("airport", "sân bay", "w-airport", "We’re at the airport.", "Chúng mình đang ở sân bay."),
        w("plane", "máy bay", "w-plane", "The plane is here!", "Máy bay đến rồi!"),
        w("station", "nhà ga", "w-station", "We’re at the station.", "Chúng mình đang ở nhà ga."),
        w("train", "tàu hoả", "w-train", "The train is here!", "Tàu đến rồi!"),
        w("aunt", "cô, dì, bác gái", "w-aunt", "This is my aunt.", "Đây là cô của mình."),
        w("cousin", "anh chị em họ", "w-cousin", "He’s my cousin.", "Bạn ấy là anh họ của mình."),
      ],
      reading: { title: "At the airport", titleVi: "Ở sân bay", source: "A poem written for this review. The book’s poem is on page 92.", sourceVi: "Bài thơ viết riêng cho trang ôn tập. Bài thơ trong sách ở trang 92.",
        topic: "Who is coming?", topicVi: "Ai đang đến?",
        paras: [
          { en: "At the airport, it’s two thirty. Look! A plane is coming down.", vi: "Ở sân bay, hai giờ rưỡi. Nhìn kìa! Máy bay đang hạ xuống.", image: img("poem-1"), time: [2, 30] },
          { en: "Who is that with a long green scarf? It’s Aunt May. She’s come to town!", vi: "Ai quàng khăn xanh dài thế? Là cô May. Cô đã đến rồi!", image: img("poem-2") },
          { en: "She’s wearing a red skirt, she’s wearing black boots.", vi: "Cô mặc chân váy đỏ, cô đi ủng đen.", image: img("poem-3") },
          { en: "And who is that? It’s my cousin Ben! He’s wearing jeans and a yellow shirt.", vi: "Còn ai kia? Là anh họ Ben! Anh mặc quần bò và áo sơ mi vàng.", image: img("poem-4") },
        ] },
      station: { title: "At the train station", titleVi: "Ở nhà ga", image: img("station"), source: "From the class reminder sheet.", sourceVi: "Theo phiếu dặn dò của lớp.",
        lines: [["It’s two thirty. Billy and Grandma are at the station.", "Hai giờ rưỡi. Billy và bà đang ở nhà ga."], ["The train is here!", "Tàu đến rồi!"], ["Billy’s aunt is wearing a red skirt and black boots.", "Cô của Billy mặc chân váy đỏ và đi ủng đen."], ["His cousin is wearing jeans and a yellow shirt.", "Anh họ của Billy mặc quần bò và áo sơ mi vàng."]] },
      whois: { title: "Who is it?", titleVi: "Đó là ai?", people: [["Aunt May", "may|shirt:white skirt:red boots:black scarf:green"], ["Ben", "ben|shirt:yellow jeans:denim shoes:brown"], ["Grandma", "grandma|dress:purple coat:blue gloves:yellow shoes:black"], ["Billy", "billy|tshirt:purple shorts:green socks:white shoes:brown"]],
        rounds: [["She’s wearing a red skirt and black boots.", 0, "Cô ấy mặc chân váy đỏ và đi ủng đen."], ["He’s wearing jeans and a yellow shirt.", 1, "Bạn ấy mặc quần bò và áo sơ mi vàng."], ["She’s wearing a blue coat and yellow gloves.", 2, "Bà mặc áo khoác xanh và đeo găng vàng."], ["He’s wearing a purple T-shirt and green shorts.", 3, "Bạn ấy mặc áo phông tím và quần đùi xanh."]] },
      grammar: { steps: [
        { step: "Step 1 · Who · Ai", title: "Who is it?", titleVi: "Đó là ai?", formula: "Who is it?\nIt’s + person.",
          arrows: [["What", "Who", "Hỏi người thì dùng Who."], ["my aunt", "It’s my aunt.", "Trả lời bằng It’s + người."], ["Billy", "Billy’s aunt", "Của ai: thêm ’s sau tên."]],
          en: "Who asks about a person.", vi: "Who dùng để hỏi về người.", images: [img("w-aunt"), img("w-cousin")], examples: [["Who is it? It’s my aunt.", "Đó là ai? Là cô của mình."], ["Who is it? It’s my cousin.", "Đó là ai? Là anh họ của mình."]] },
        { step: "Step 2 · Clothes · Tả người", title: "She’s wearing a red skirt", titleVi: "Cô ấy mặc chân váy đỏ", formula: "She’s / He’s wearing + colour + thing + and + colour + thing.",
          arrows: [["a skirt", "a red skirt", "Màu đứng trước đồ."], ["a red skirt", "a red skirt and black boots", "boots số nhiều: không có a."]],
          en: "Find people by their clothes.", vi: "Nhận ra người nhờ quần áo.", images: [img("poem-3"), img("poem-4")], examples: [["She’s wearing a red skirt and black boots.", "Cô ấy mặc chân váy đỏ và đi ủng đen."], ["He’s wearing jeans and a yellow shirt.", "Anh ấy mặc quần bò và áo sơ mi vàng."]] },
        { step: "Step 3 · at · Ở đâu", title: "at the airport", titleVi: "Ở sân bay", formula: "We’re + at the + place.",
          arrows: [["We are", "We’re", "are viết ngắn thành ’re."], ["the station", "at the station", "Ở đâu: dùng at the."]],
          en: "Use at the before a place.", vi: "Dùng at the trước nơi chốn.", images: [img("w-airport"), img("w-station")], examples: [["We’re at the airport.", "Chúng mình ở sân bay."], ["We’re at the station.", "Chúng mình ở nhà ga."]] },
      ], slides: [
        { step: 1, image: img("w-aunt"), top: "Who", build: [["[ask:Who]", "ai"], ["[be:is]", "là"], ["[who:it]?", "đó"]], vi: "Đó là ai?" },
        { step: 1, image: img("w-aunt"), line: "[who:It|be:’s] [plain:my] [key:aunt].", vi: "Là cô của mình." },
        { step: 1, image: img("w-cousin"), ask: { q: "[ask:Who] [be:is] [who:it]?", a: "[who:It|be:’s] [plain:my] [key:cousin]." }, vi: "Đó là ai?", aVi: "Là anh họ của mình." },
        { step: 2, image: img("poem-3"), build: [["[who:She|be:’s]", "cô ấy đang"], ["[key:wearing]", "mặc"], ["[plain:a red skirt]", "chân váy đỏ"], ["[be:and]", "và"], ["[plain:black boots].", "ủng đen"]], vi: "Cô ấy mặc chân váy đỏ và đi ủng đen." },
        { step: 2, image: img("poem-4"), ask: { q: "[ask:What|be:’s] [who:he] [key:wearing]?", a: "[who:He|be:’s] [key:wearing] [plain:jeans and a yellow shirt]." }, vi: "Anh ấy mặc gì?", aVi: "Quần bò và áo sơ mi vàng." },
        { step: 3, image: img("w-airport"), build: [["[who:We|be:’re]", "chúng mình đang"], ["[key:at]", "ở"], ["[plain:the airport].", "sân bay"]], vi: "Chúng mình đang ở sân bay." },
        { step: 3, image: img("w-station"), pair: ["we are", "we’re"], vi: "we’re là cách viết ngắn của we are.", say: "we are. we’re." },
      ] },
      oops: { wrong: "What is it? It’s my aunt.", right: "Who is it? It’s my aunt.", tip: "People: Who. Things: What.", tipVi: "Hỏi người dùng Who, hỏi vật dùng What." },
    },

    /* ---------------- 6: listening, speaking, writing (p. 93) ---------------- */
    {
      id: "6", title: "Snow at school", titleVi: "Tuyết rơi ở trường", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "93", cols: 3, stop: img("w-snow"),
      words: [
        w("white shirt", "áo sơ mi trắng", "w-shirt", "He’s wearing a white shirt.", "Bạn ấy mặc áo sơ mi trắng."),
        w("blue skirt", "chân váy xanh", "rosy-1", "She’s wearing a blue skirt.", "Bạn ấy mặc chân váy xanh."),
        w("snowing", "tuyết đang rơi", "w-snow", "It’s snowing!", "Trời đang có tuyết!"),
        w("put on", "mặc vào, đeo vào", "rosy-2", "Rosy puts on her gloves.", "Rosy đeo găng tay vào."),
        w("snow boots", "ủng đi tuyết", "rosy-3", "These are my snow boots.", "Đây là đôi ủng đi tuyết của mình."),
        w("go home", "về nhà", "rosy-4", "I go home at two forty-five.", "Mình về nhà lúc hai giờ bốn mươi lăm."),
      ],
      reading: { title: "Rosy’s day", titleVi: "Một ngày của Rosy", source: "From the class reminder sheet.", sourceVi: "Theo phiếu dặn dò của lớp.",
        topic: "What is Rosy wearing?", topicVi: "Rosy đang mặc gì?",
        paras: [
          { en: "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt.", vi: "Tám giờ Rosy đi học. Bạn ấy mặc áo sơ mi trắng và chân váy xanh.", image: img("rosy-1"), time: [8, 0] },
          { en: "At two thirty, it’s snowing. Rosy puts on her gloves.", vi: "Hai giờ rưỡi trời đổ tuyết. Rosy đeo găng tay vào.", image: img("rosy-2"), time: [2, 30] },
          { en: "She puts on her boots for the snow.", vi: "Bạn ấy đi ủng để ra tuyết.", image: img("rosy-3") },
          { en: "At two forty-five, she goes home.", vi: "Hai giờ bốn mươi lăm, bạn ấy về nhà.", image: img("rosy-4"), time: [2, 45] },
        ] },
      listening: { title: "Listen and find", titleVi: "Nghe và tìm", source: "Sentences written for this review.", sourceVi: "Câu nghe viết riêng cho trang ôn tập.", items: [
        { say: "I’m wearing a red sweater and blue jeans.", vi: "Mình mặc áo len đỏ và quần bò xanh.", right: 1, dolls: ["boy|sweater:green jeans:denim shoes:black", "boy|sweater:red jeans:denim shoes:black", "boy|sweater:red pants:black shoes:black"] },
        { say: "I’m wearing a pink dress and white socks.", vi: "Mình mặc váy hồng và đi tất trắng.", right: 0, dolls: ["girl|dress:pink socks:white shoes:black", "girl|dress:yellow socks:white shoes:black", "girl|dress:pink boots:brown"] },
        { say: "He’s wearing a yellow coat and a green hat.", vi: "Bạn ấy mặc áo khoác vàng và đội mũ xanh lá.", right: 2, dolls: ["boy|coat:yellow pants:black hat:red shoes:brown", "boy|coat:blue pants:black hat:green shoes:brown", "boy|coat:yellow pants:black hat:green shoes:brown"] },
        { say: "She’s wearing purple gloves and black boots.", vi: "Bạn ấy đeo găng tím và đi ủng đen.", right: 1, dolls: ["girl|shirt:white skirt:blue gloves:purple boots:brown", "girl|shirt:white skirt:blue gloves:purple boots:black", "girl|shirt:white skirt:blue gloves:red boots:black"] },
      ] },
      writing: { title: "Write about your clothes", titleVi: "Viết về quần áo của em", how: "Tap the words that are true for you. Read your writing. Then write it in your notebook.", howVi: "Chọn các từ đúng với em. Đọc to, rồi chép vào vở.", lines: [
        { en: "It’s ___.", options: ["two o’clock", "two fifteen", "two thirty", "two forty-five", "eight o’clock"] },
        { en: "I’m wearing ___.", options: ["a white shirt", "a red T-shirt", "a blue sweater", "a pink dress"] },
        { en: "I’m wearing ___, too.", options: ["blue jeans", "a blue skirt", "black pants", "green shorts"] },
        { en: "I’m wearing ___.", options: ["white shoes", "brown boots", "black shoes", "red socks"] },
      ] },
      grammar: { steps: [
        { step: "Step 1 · At · Lúc", title: "At two thirty, …", titleVi: "Lúc hai rưỡi, …", formula: "At + time, + what happens.",
          arrows: [["It’s two thirty.", "At two thirty,", "Muốn nói lúc nào: At + giờ."], ["At two thirty", "At two thirty, it’s snowing.", "Sau giờ có dấu phẩy rồi kể việc."]],
          en: "Start with At and the time.", vi: "Bắt đầu bằng At và giờ.", images: [img("rosy-2"), clockImg(2, 30)], examples: [["At two thirty, it’s snowing.", "Lúc hai rưỡi trời đổ tuyết."], ["At two forty-five, she goes home.", "Hai giờ bốn mươi lăm bạn ấy về nhà."]] },
        { step: "Step 2 · puts on · Mặc vào", title: "Rosy puts on her gloves", titleVi: "Rosy đeo găng tay vào", formula: "He / She + puts on + his / her + clothes.",
          arrows: [["I put on", "She puts on", "She → put thêm s."], ["my gloves", "her gloves", "Của bạn gái: her. Của bạn trai: his."]],
          en: "Put on means start to wear.", vi: "put on là mặc vào, đeo vào.", images: [img("rosy-2"), img("rosy-3")], examples: [["Rosy puts on her gloves.", "Rosy đeo găng tay vào."], ["He puts on his hat.", "Bạn ấy đội mũ lên."]] },
        { step: "Step 3 · Write · Viết", title: "Time and clothes", titleVi: "Giờ và quần áo", formula: "It’s + time. I’m wearing + colour + clothes.",
          arrows: [["two thirty", "It’s two thirty.", "Câu 1: viết giờ."], ["a white shirt", "I’m wearing a white shirt.", "Câu 2: viết đồ đang mặc."]],
          en: "Write the time, then your clothes.", vi: "Viết giờ trước, rồi viết quần áo.", images: [clockImg(2, 30), img("w-shirt")], examples: [["It’s two thirty. I’m wearing a white shirt.", "Hai giờ rưỡi. Mình mặc áo sơ mi trắng."]] },
      ], slides: [
        { step: 1, image: img("rosy-2"), top: "When", build: [["[plain:At two thirty],", "lúc hai rưỡi"], ["[who:it|be:’s]", "trời đang"], ["[key:snowing].", "có tuyết"]], vi: "Lúc hai rưỡi trời đổ tuyết." },
        { step: 1, image: img("rosy-4"), line: "[plain:At two forty-five], [who:she] [key:goes home].", vi: "Hai giờ bốn mươi lăm bạn ấy về nhà." },
        { step: 2, image: img("rosy-2"), build: [["[who:Rosy]", "Rosy"], ["[key:puts on]", "đeo vào"], ["[plain:her gloves].", "găng tay của bạn ấy"]], vi: "Rosy đeo găng tay vào." },
        { step: 2, image: img("rosy-3"), bad: "She put on her boots.", line: "[who:She] [key:puts on] [plain:her boots].", vi: "She: put thêm s." },
        { step: 3, image: img("w-shirt"), line: "[who:It|be:’s] [plain:two thirty].", line2: "[who:I|be:’m] [key:wearing] [plain:a white shirt].", vi: "Hai giờ rưỡi. Mình mặc áo sơ mi trắng." },
        { step: 3, image: img("rosy-1"), ask: { q: "[ask:What|be:’s] [who:she] [key:wearing]?", a: "[who:She|be:’s] [key:wearing] [plain:a white shirt and a blue skirt]." }, vi: "Bạn ấy mặc gì?", aVi: "Áo sơ mi trắng và chân váy xanh." },
      ] },
      oops: { wrong: "She put on her gloves.", right: "She puts on her gloves.", tip: "He or she: puts.", tipVi: "Với he, she thêm s: puts." },
    },
  ];

  const P1 = "Billy and Grandma are at the station. The train is here! Billy’s aunt is wearing a red skirt and black boots. His cousin is wearing jeans and a yellow shirt.";
  const P6 = "Rosy goes to school at eight o’clock. She’s wearing a white shirt and a blue skirt. At two thirty, it’s snowing. Rosy puts on her gloves. She puts on her boots for the snow. At two forty-five, she goes home.";

  const questions = [
    /* lesson 1 */
    mc("1", "What is this?", "skirt", ["skirt", "scarf", "shirt"], pic("w-skirt")),
    mc("1", "What is this?", "scarf", ["scarf", "skirt", "gloves"], pic("w-scarf")),
    mc("1", "What are these?", "gloves", ["gloves", "boots", "jeans"], pic("w-gloves")),
    mc("1", "What are these?", "jeans", ["jeans", "boots", "gloves"], pic("w-jeans")),
    mc("1", "What are these?", "boots", ["boots", "jeans", "gloves"], pic("w-boots")),
    mc("1", "What is this?", "shirt", ["shirt", "skirt", "scarf"], pic("w-shirt")),
    mc("1", "She’s wearing ___.", "a skirt", ["a skirt", "skirt a", "a skirts"], pic("w-skirt")),
    mc("1", "He’s wearing ___.", "jeans", ["jeans", "a jeans", "a jean"], pic("w-jeans")),
    mc("1", "Where can you wear gloves?", "on your hands", ["on your hands", "on your feet", "on your head"], pic("w-gloves")),
    tf("1", "You wear boots on your feet.", true, pic("w-boots")),
    tf("1", "You say: She’s wearing a gloves.", false, pic("w-gloves", { hint: "Gloves: two of them." })),
    blank("1", "She’s wearing a skirt ___ a scarf.", "and", pic("story-2")),
    blank("1", "She’s ___ black boots.", "wearing", pic("w-boots")),
    order("1", "He’s wearing a white shirt.", ["He’s", "wearing", "a", "white", "shirt."], pic("w-shirt")),
    order("1", "She’s wearing yellow gloves.", ["She’s", "wearing", "yellow", "gloves."], pic("w-gloves")),
    /* lesson 2 */
    mc("2", "What is this?", "dress", ["dress", "coat", "T-shirt"], pic("w-dress")),
    mc("2", "What is this?", "coat", ["coat", "hat", "dress"], pic("w-coat")),
    mc("2", "What are these?", "shoes", ["shoes", "pants", "socks"], pic("w-shoes")),
    mc("2", "What are you wearing?", "I’m wearing jeans.", ["I’m wearing jeans.", "He’s wearing jeans.", "You’re wearing jeans."], pic("w-jeans")),
    mc("2", "What’s he wearing?", "He’s wearing a red hat.", ["He’s wearing a red hat.", "She’s wearing a red hat.", "I’m wearing a red hat."], pic("w-hat")),
    mc("2", "What’s she wearing?", "She’s wearing a blue coat.", ["She’s wearing a blue coat.", "She’s wearing a coat blue.", "She wearing a blue coat."], pic("w-coat")),
    mc("2", "___ are you wearing?", "What", ["What", "Who", "When"], pic("w-tshirt")),
    mc("2", "What ___ he wearing?", "is", ["is", "are", "am"], pic("w-pants")),
    mc("2", "Which is right?", "a yellow shirt", ["a yellow shirt", "a shirt yellow", "yellow a shirt"], pic("w-shirt")),
    tf("2", "“I’m” is short for “I am”.", true, pic("w-tshirt")),
    tf("2", "We say: He’s wearing pants red.", false, pic("w-pants", { hint: "Colour first." })),
    blank("2", "What are you ___?", "wearing", pic("w-dress")),
    blank("2", "I’m wearing ___ purple T-shirt.", "a", pic("w-tshirt", { hint: "One T-shirt." })),
    order("2", "What are you wearing?", ["What", "are", "you", "wearing?"], pic("w-coat")),
    order("2", "She’s wearing a pink dress.", ["She’s", "wearing", "a", "pink", "dress."], pic("w-dress")),
    /* lesson 3 */
    mc("3", "What time is it?", "It’s two o’clock.", ["It’s two o’clock.", "It’s two thirty.", "It’s twelve o’clock."], tpic(2, 0)),
    mc("3", "What time is it?", "It’s two fifteen.", ["It’s two fifteen.", "It’s three o’clock.", "It’s two forty-five."], tpic(2, 15)),
    mc("3", "What time is it?", "It’s two thirty.", ["It’s two thirty.", "It’s six o’clock.", "It’s two fifteen."], tpic(2, 30)),
    mc("3", "What time is it?", "It’s two forty-five.", ["It’s two forty-five.", "It’s nine o’clock.", "It’s three fifteen."], tpic(2, 45)),
    mc("3", "What time is it?", "It’s seven thirty.", ["It’s seven thirty.", "It’s six thirty.", "It’s seven fifteen."], tpic(7, 30)),
    mc("3", "What time is it?", "It’s nine fifteen.", ["It’s nine fifteen.", "It’s three forty-five.", "It’s nine forty-five."], tpic(9, 15)),
    mc("3", "How do you spell 15?", "fifteen", ["fifteen", "fiveteen", "fifty"]),
    mc("3", "How do you spell 30?", "thirty", ["thirty", "threety", "thirteen"]),
    tf("3", "This clock says four o’clock.", true, tpic(4, 0)),
    tf("3", "This clock says five thirty.", false, tpic(5, 15, { hint: "Look at the long hand." })),
    tf("3", "We say: It’s two thirty o’clock.", false, tpic(2, 30)),
    blank("3", "What ___ is it? It’s two o’clock.", "time", tpic(2, 0)),
    blank("3", "It’s eight ___.", "o’clock", tpic(8, 0, { accept: ["o’clock", "o'clock"] })),
    order("3", "What time is it?", ["What", "time", "is", "it?"], tpic(10, 0)),
    order("3", "It’s two forty-five.", ["It’s", "two", "forty-five."], tpic(2, 45)),
    /* lesson 4 */
    mc("4", "What’s this?", "nose", ["nose", "rope", "home"], pic("w-nose")),
    mc("4", "What’s this?", "rope", ["rope", "nose", "bone"], pic("w-rope")),
    mc("4", "What’s this?", "stone", ["stone", "bone", "home"], pic("w-stone")),
    mc("4", "What’s this?", "bone", ["bone", "stone", "rope"], pic("w-bone")),
    mc("4", "What’s this?", "home", ["home", "nose", "stone"], pic("w-home")),
    mc("4", "Which word has a long o?", "note", ["note", "not", "hot"]),
    mc("4", "Add e to “hop”. What do you get?", "hope", ["hope", "hoop", "hop"]),
    mc("4", "___ are two bones.", "These", ["These", "This", "It"], pic("w-bone")),
    mc("4", "Rose the dog has got a ___.", "bone", ["bone", "plane", "hat"], pic("chant-rose")),
    tf("4", "In “bone”, the e is quiet.", true, pic("w-bone")),
    tf("4", "“Nose” and “rope” have the same o sound.", true, pic("w-nose")),
    tf("4", "“Hot” has a magic e.", false, pic("w-home", { hint: "Look at the last letter." })),
    blank("4", "n _ s e: the missing letter is ___.", "o", pic("w-nose")),
    order("4", "What’s this?", ["What’s", "this?"], pic("w-stone")),
    order("4", "These are two stones.", ["These", "are", "two", "stones."], pic("w-stone")),
    /* lesson 5 */
    mc("5", "What is this?", "airport", ["airport", "station", "home"], pic("w-airport")),
    mc("5", "What is this?", "train", ["train", "plane", "bus"], pic("w-train")),
    mc("5", "Who is it? My mom’s sister is my ___.", "aunt", ["aunt", "cousin", "grandma"], pic("w-aunt")),
    mc("5", "Where are Billy and Grandma?", "at the station", ["at the station", "at school", "at home"], pic("station", { passage: P1 })),
    mc("5", "What time is it?", "It’s two thirty.", ["It’s two thirty.", "It’s two o’clock.", "It’s three thirty."], tpic(2, 30, { passage: P1 })),
    mc("5", "What’s Billy’s aunt wearing?", "a red skirt and black boots", ["a red skirt and black boots", "jeans and a yellow shirt", "a red coat and a hat"], pic("station", { passage: P1 })),
    mc("5", "What’s the cousin wearing?", "jeans and a yellow shirt", ["jeans and a yellow shirt", "a red skirt and black boots", "shorts and a blue shirt"], pic("station", { passage: P1 })),
    mc("5", "In the poem, where is the family?", "at the airport", ["at the airport", "at the park", "at the shop"], pic("poem-1")),
    mc("5", "In the poem, what color is the long scarf?", "green", ["green", "red", "yellow"], pic("poem-2")),
    tf("5", "The train is here.", true, pic("w-train", { passage: P1 })),
    tf("5", "The cousin is wearing a skirt.", false, pic("station", { passage: P1, hint: "Read the last line." })),
    tf("5", "In the poem, the cousin’s name is Ben.", true, pic("poem-4")),
    blank("5", "___ is it? It’s my aunt.", "Who", pic("w-aunt")),
    blank("5", "We’re ___ the airport.", "at", pic("w-airport")),
    order("5", "The train is here!", ["The", "train", "is", "here!"], pic("w-train")),
    order("5", "She’s wearing a long scarf.", ["She’s", "wearing", "a", "long", "scarf."], pic("poem-2")),
    /* lesson 6 */
    mc("6", "When does Rosy go to school?", "at eight o’clock", ["at eight o’clock", "at two thirty", "at two forty-five"], tpic(8, 0, { passage: P6 })),
    mc("6", "What’s Rosy wearing to school?", "a white shirt and a blue skirt", ["a white shirt and a blue skirt", "a blue shirt and jeans", "a pink dress"], pic("rosy-1", { passage: P6 })),
    mc("6", "What happens at two thirty?", "It’s snowing.", ["It’s snowing.", "It’s raining.", "Rosy goes to bed."], pic("w-snow", { passage: P6 })),
    mc("6", "Rosy puts on her ___.", "gloves", ["gloves", "sandals", "shorts"], pic("rosy-2", { passage: P6 })),
    mc("6", "When does Rosy go home?", "at two forty-five", ["at two forty-five", "at two fifteen", "at eight o’clock"], tpic(2, 45, { passage: P6 })),
    mc("6", "She’s wearing boots for the ___.", "snow", ["snow", "bed", "bath"], pic("rosy-3")),
    mc("6", "He puts on ___ hat.", "his", ["his", "her", "he"], pic("w-hat")),
    tf("6", "Rosy is wearing a white shirt.", true, pic("rosy-1", { passage: P6 })),
    tf("6", "Rosy goes home at two o’clock.", false, pic("rosy-4", { passage: P6, hint: "Read the last line." })),
    tf("6", "“Put on” means start to wear.", true, pic("rosy-2")),
    blank("6", "Rosy ___ on her gloves.", "puts", pic("rosy-2")),
    blank("6", "___ two thirty, it’s snowing.", "At", pic("w-snow")),
    order("6", "It’s two thirty.", ["It’s", "two", "thirty."], tpic(2, 30)),
    order("6", "I’m wearing a white shirt.", ["I’m", "wearing", "a", "white", "shirt."], pic("w-shirt")),
    /* mixed */
    mc("mix", "Which one do you wear on your head?", "hat", ["hat", "shoes", "skirt"], pic("w-hat")),
    mc("mix", "Which one do you wear on your feet?", "boots", ["boots", "gloves", "scarf"], pic("w-boots")),
    mc("mix", "What’s she wearing?", "She’s wearing a pink dress.", ["She’s wearing a pink dress.", "It’s two thirty.", "It’s a bone."], pic("w-dress")),
    blank("mix", "Who ___ it? It’s Grandma.", "is", pic("story-6")),
    order("mix", "What’s he wearing?", ["What’s", "he", "wearing?"], pic("w-jeans")),
    tf("mix", "“Home” and “bone” have a magic e.", true, pic("w-home")),
  ];

  /* the big review dresses three paper dolls for a family photo, one thing for each right answer */
  const item = (who, wear, word, vi, image, line) => ({ who, wear, word, vi, image: img(image), line });

  window.PEA_UNIT = {
    meta: { id: "ff2-unit11-paper-dolls", title: "Paper Dolls", titleWords: ["Paper", "Dolls"], course: "Family and Friends 2 · Unit 11", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a cut-out paper doll book lying open on a violet cutting mat: every page has dashed cut lines, fold tabs and dolls that are dressed with card clothes",
      navigation: "a chain of paper dolls standing on a table edge, one for each lesson; each doll gets its clothes on as that lesson’s word cards are listened to, and three folded tags lead to the photo review, the question envelope and play",
      signature: "dress the doll: pick who, a colour and a thing, the doll puts it on and the voice says He’s wearing a red shirt; the big review dresses three dolls for a family photo",
      fonts: ["Bricolage Grotesque", "Andika"],
      palette: ["#6e26d9", "#ffcc33", "#007a70", "#ffa3c4", "#c2410c", "#fdf8ee"],
      motifs: ["paper dolls", "a violet cutting mat grid", "dashed cut lines and scissors", "fold-over tabs", "a family photo with tape corners"],
    },
    theme: { colors: { deep: "#6e26d9", accent1: "#ffcc33", accent2: "#007a70", accent3: "#ffa3c4", accent4: "#c2410c", sky: "#e9ddfb", paper: "#fdf8ee", ink: "#2a2138" } },
    hero: { image: img("hero"), alt: "Rosy and Billy at a table full of paper dolls and tiny paper clothes", line: "Dress the dolls: what are they wearing?", lineVi: "Mặc đồ cho búp bê: các bạn ấy đang mặc gì?", start: "Open the doll book", focus: "60% 45%" },
    lessons,
    final: {
      intro: "Look through every page again, then answer to dress the dolls for a family photo.", introVi: "Xem lại từng trang, rồi trả lời để mặc đồ cho búp bê chụp ảnh gia đình.",
      stop: img("cover-big"),
      summary: [
        { lesson: "Rosy’s paper dolls", lessonVi: "Búp bê giấy", cue: "She’s wearing a skirt and a scarf.", cueVi: "Bạn ấy mặc chân váy và quàng khăn.", reply: "He’s wearing jeans and boots.", replyVi: "Bạn ấy mặc quần bò và đi ủng.", key: "one thing: a · jeans, boots, gloves: no a", keyVi: "Một món có a, đồ số nhiều không có a" },
        { lesson: "What are you wearing?", lessonVi: "Bạn đang mặc gì?", cue: "What are you wearing?", cueVi: "Bạn đang mặc gì?", reply: "I’m wearing a blue skirt.", replyVi: "Mình mặc chân váy xanh.", key: "I’m · He’s · She’s + wearing", keyVi: "Màu đứng trước đồ" },
        { lesson: "What time is it?", lessonVi: "Mấy giờ rồi?", cue: "What time is it?", cueVi: "Mấy giờ rồi?", reply: "It’s two thirty.", replyVi: "Hai giờ rưỡi.", key: "o’clock · fifteen · thirty · forty-five", keyVi: "Giờ trước, phút sau" },
        { lesson: "o and magic e", lessonVi: "Chữ e phép thuật", cue: "What’s this?", cueVi: "Cái gì đây?", reply: "It’s a bone.", replyVi: "Một khúc xương.", key: "nose · rope · stone · bone · home", keyVi: "e cuối làm o đọc dài" },
        { lesson: "At the airport", lessonVi: "Ở sân bay", cue: "Who is it?", cueVi: "Đó là ai?", reply: "It’s my aunt.", replyVi: "Là cô của mình.", key: "Who: people · What: things", keyVi: "Who hỏi người" },
        { lesson: "Snow at school", lessonVi: "Tuyết rơi ở trường", cue: "What happens at two thirty?", cueVi: "Hai rưỡi có chuyện gì?", reply: "It’s snowing.", replyVi: "Trời đổ tuyết.", key: "At + time · puts on", keyVi: "At + giờ; put on là mặc vào" },
      ],
      stories: [{ title: lessons[0].story.title, titleVi: lessons[0].story.titleVi, right: lessons[0].story.right, lines: lessons[0].story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "bars",
      items: [
        item("rosy", "shirt:white", "shirt", "áo sơ mi", "w-shirt", "She’s wearing a white shirt."),
        item("billy", "tshirt:purple", "T-shirt", "áo phông", "w-tshirt", "He’s wearing a purple T-shirt."),
        item("may", "dress:pink", "dress", "váy liền", "w-dress", "She’s wearing a pink dress."),
        item("rosy", "skirt:red", "skirt", "chân váy", "w-skirt", "She’s wearing a red skirt."),
        item("billy", "jeans:denim", "jeans", "quần bò", "w-jeans", "He’s wearing blue jeans."),
        item("may", "coat:blue", "coat", "áo khoác", "w-coat", "She’s wearing a blue coat."),
        item("rosy", "boots:black", "boots", "ủng", "w-boots", "She’s wearing black boots."),
        item("billy", "shoes:brown", "shoes", "giày", "w-shoes", "He’s wearing brown shoes."),
        item("may", "gloves:yellow", "gloves", "găng tay", "w-gloves", "She’s wearing yellow gloves."),
        item("rosy", "scarf:green", "scarf", "khăn quàng", "w-scarf", "She’s wearing a green scarf."),
        item("billy", "hat:red", "hat", "mũ", "w-hat", "He’s wearing a red hat."),
        item("may", "boots:black", "boots", "ủng", "w-boots", "She’s wearing black boots."),
      ],
      board: "Clothes on the dolls: {n} of {total}", boardVi: "Đã mặc {n}/{total} món",
      got: "Snip! The doll puts on the {word}.", gotVi: "Đúng rồi! Búp bê đã có {vi}.",
      all: "Everyone is dressed. Say cheese!", allVi: "Mọi người đã mặc xong. Cười lên nào!",
      some: "Keep going!", someVi: "Tiếp tục nào!", again: "Undress and play again", againVi: "Cởi ra, chơi lại",
      how: "Answer to put one more thing on a doll.", finish: "Take the photo", cheerAll: "Great photo!", cheerSome: "Good try!",
    },
    questions,
  };
})();
