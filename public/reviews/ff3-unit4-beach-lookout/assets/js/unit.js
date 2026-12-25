/* Lifeguard Lookout, Family and Friends 3 Unit 4 “We’re having fun at the beach!” (Student Book pages 32–37).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/lookout.js.
   Words, grammar, sounds, adjectives and exercise answers follow Teacher's Book 3, Unit 4. The story, song, chant,
   brochure and listening lines are NEW texts written for this review (the Student Book's own texts are not copied);
   each one says so in `source`.
   Every picture and icon under assets/img/ is a blank placeholder: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this review, not the book’s text.";
  const OURS_VI = "Bài do trang ôn tập viết, không phải nguyên văn trong sách.";

  const colors = { deep: "#8c1d18", accent1: "#8ee6d8", accent2: "#0a6c86", accent3: "#ff9a4d", accent4: "#17406b", paper: "#fff4dc", ink: "#10243a" };

  /* ---------- Lesson 1 · story ---------- */
  const panel = (n, alt, lines) => ({ image: img(`story-${n}`), alt, lines });
  const story = {
    title: "A day at the beach", titleVi: "Một ngày ở bãi biển", right: ["Mom", "Leo"],
    source: `${OURS} Student Book page 32.`,
    panels: [
      panel(1, "Amy and Mom arrive at the beach with a big beach bag", [
        ["Amy", "Look, Mom! We’re at the beach!", "Mẹ nhìn kìa! Mình ra biển rồi!"],
        ["Mom", "What a lovely day!", "Hôm nay đẹp trời quá!"]]),
      panel(2, "Amy points at Max swimming in the blue sea", [
        ["Mom", "Where’s Max?", "Max đâu rồi?"],
        ["Amy", "He’s in the sea. He’s swimming.", "Bạn ấy ở dưới biển. Bạn ấy đang bơi."]]),
      panel(3, "Holly snorkels among small orange fish", [
        ["Amy", "And Holly is snorkeling.", "Còn Holly đang lặn ống thở."],
        ["Holly", "Look! I can see lots of fish!", "Nhìn này! Mình thấy rất nhiều cá!"]]),
      panel(4, "Leo stands on the sand holding a surfboard", [
        ["Mom", "Is Leo snorkeling, too?", "Leo cũng đang lặn à?"],
        ["Amy", "No, he isn’t. He doesn’t like snorkeling.", "Không ạ. Bạn ấy không thích lặn ống thở."],
        ["Leo", "I’m surfing today!", "Hôm nay mình lướt sóng!"]]),
      panel(5, "Leo does a handstand on his surfboard in shallow water", [
        ["Leo", "Look at me! I’m standing on my hands!", "Nhìn mình này! Mình đang trồng cây chuối!"],
        ["Amy", "Be careful, Leo!", "Cẩn thận nhé, Leo!"]]),
      panel(6, "Leo tumbles into the water with a big splash while everyone laughs", [
        ["Mom", "Oh no! He’s falling!", "Ôi không! Bạn ấy đang ngã!"],
        ["Leo", "I’m OK! I’m not surfing now. I’m swimming!", "Con không sao! Con không lướt sóng nữa. Con đang bơi!"]]),
    ],
  };

  /* ---------- Lesson 2 · the sentence maker ---------- */
  const SUBJECTS = [
    { label: "I", short: "[who:I|be:’m]", not: "[who:I|be:’m] [be:not]", vi: "Mình" },
    { label: "He", short: "[who:He|be:’s]", not: "[who:He] [be:isn’t]", vi: "Bạn trai ấy" },
    { label: "She", short: "[who:She|be:’s]", not: "[who:She] [be:isn’t]", vi: "Bạn gái ấy" },
    { label: "We", short: "[who:We|be:’re]", not: "[who:We] [be:aren’t]", vi: "Chúng mình" },
    { label: "They", short: "[who:They|be:’re]", not: "[who:They] [be:aren’t]", vi: "Các bạn ấy" },
  ];
  const ACTIONS = [
    { label: "swimming", vi: "bơi", image: img("swimming") },
    { label: "surfing", vi: "lướt sóng", image: img("surfing") },
    { label: "sailing", vi: "chèo thuyền buồm", image: img("sailing") },
    { label: "snorkeling", vi: "lặn ống thở", image: img("snorkeling") },
  ];
  const builder = {
    how: "Pick who, what and yes or no. Then tap the sentence to hear your lookout report.",
    howVi: "Chọn người, hành động và có hay không. Chạm vào câu để nghe báo cáo.",
    pickers: [
      { label: "Who?", labelVi: "Ai?", options: SUBJECTS.map((s) => ({ label: s.label })) },
      { label: "Doing what?", labelVi: "Đang làm gì?", options: ACTIONS.map((a) => ({ label: a.label, image: a.image })) },
      { label: "Is it true?", labelVi: "Có đang làm không?", options: [{ label: "Yes" }, { label: "No" }] },
    ],
    rows: SUBJECTS.flatMap((s, i) => ACTIONS.flatMap((a, j) => [0, 1].map((n) => ({
      pick: [i, j, n],
      q: `${n ? s.not : s.short} [key:${a.label}].`,
      qVi: `${s.vi} ${n ? "không đang" : "đang"} ${a.vi}.`,
      /* a "No" sentence shows the child doing something else */
      image: n ? ACTIONS[(j + 1) % ACTIONS.length].image : a.image,
    })))),
    legend: [["who", "who"], ["be", "am / is / are (not)"], ["key", "verb + ing"]],
    askLabel: "Say", askLabelVi: "Nói",
  };

  /* small helpers for the grammar slides */
  const say = (step, image, top, line, vi, extra = {}) => ({ step, image: img(image), top, line, vi, ...extra });
  const build = (step, image, top, pieces, vi) => ({ step, image: img(image), top, build: pieces, vi });
  const ask = (step, image, q, a, vi, aVi) => ({ step, image: img(image), ask: { q, a }, vi, aVi });

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 32) ---------- */
    {
      id: "1", title: "Water sports", titleVi: "Môn thể thao dưới nước", sub: "Eight water sports and a story at the beach", subVi: "Tám môn thể thao nước và một câu chuyện ở biển",
      stop: img("surf"), page: 32, cols: 4,
      words: [
        w("swim", "bơi", "swim", "I can swim in the sea.", "Mình có thể bơi ở biển."),
        w("sail", "chèo thuyền buồm", "sail", "We can sail a boat.", "Chúng mình có thể lái thuyền buồm."),
        w("dive", "lặn, nhảy xuống nước", "dive", "He can dive into the water.", "Bạn ấy có thể nhảy xuống nước."),
        w("surf", "lướt sóng", "surf", "She likes to surf.", "Bạn ấy thích lướt sóng."),
        w("kayak", "chèo thuyền kayak", "kayak", "They kayak on the bay.", "Họ chèo kayak trên vịnh."),
        w("windsurf", "lướt ván buồm", "windsurf", "Can you windsurf?", "Bạn biết lướt ván buồm không?"),
        w("snorkel", "lặn ống thở", "snorkel", "I snorkel and look at fish.", "Mình lặn ống thở và ngắm cá."),
        w("waterski", "trượt nước", "waterski", "Dad can waterski.", "Bố mình biết trượt nước."),
      ],
      grammar: { kind: "talk", title: "Beach talk", titleVi: "Câu nói ở bãi biển", steps: [
        { step: "Step 1 · Where? · Ở đâu?", title: "Ask where someone is", titleVi: "Hỏi ai đó ở đâu", formula: "Where’s + name? → He’s / She’s + in the sea.",
          en: "Use Where’s to look for one person.", vi: "Dùng Where’s để tìm một người.", image: img("story-2"),
          arrows: [["Max", "Where’s Max?", "Thêm Where’s trước tên để hỏi ở đâu."], ["Max", "He’s in the sea.", "Trả lời: bạn trai dùng He, bạn gái dùng She."]],
          examples: [["Where’s Max?", "Max đâu rồi?"], ["He’s in the sea.", "Bạn ấy ở dưới biển."]] },
        { step: "Step 2 · Look! · Nhìn này!", title: "Show what you are doing", titleVi: "Khoe việc đang làm", formula: "Look at me! + I’m + verb + ing",
          en: "Say Look at me! before you show something.", vi: "Nói Look at me! trước khi khoe điều gì.", image: img("story-5"),
          arrows: [["me", "Look at me!", "Gọi mọi người nhìn mình."], ["stand", "I’m standing", "Đang làm ngay lúc này thì thêm -ing."]],
          examples: [["Look at me! I’m standing on my hands!", "Nhìn mình này! Mình đang trồng cây chuối!"]] },
        { step: "Step 3 · Careful! · Cẩn thận!", title: "Warn a friend", titleVi: "Nhắc bạn cẩn thận", formula: "Be + careful + , + name!",
          en: "Say Be careful when something is not safe.", vi: "Nói Be careful khi có điều không an toàn.", image: img("story-6"),
          arrows: [["careful", "Be careful!", "Thêm Be phía trước để nhắc nhở."], ["Be careful!", "Be careful, Leo!", "Thêm tên bạn ở cuối."]],
          examples: [["Be careful, Leo!", "Cẩn thận nhé, Leo!"]] },
      ], slides: [
        build(1, "story-2", "Where?", [["[ask:Where|be:’s]", "ở đâu"], ["[who:Max]?", "Max"]], "Max đâu rồi?"),
        say(1, "swimming", "In the sea", "[who:He|be:’s] [key:in the sea].", "Bạn ấy ở dưới biển."),
        ask(1, "snorkeling", "[ask:Where|be:’s] [who:Holly]?", "[who:She|be:’s] [key:in the sea].", "Holly đâu rồi?", "Bạn ấy ở dưới biển."),
        build(2, "story-5", "Look!", [["[plain:Look at me]!", "nhìn mình này"], ["[who:I|be:’m]", "mình đang"], ["[key:standing]", "đứng"], ["[plain:on my hands].", "bằng hai tay"]], "Nhìn này! Mình đang trồng cây chuối!"),
        say(3, "story-5", "Careful!", "[be:Be] [key:careful], [who:Leo]!", "Cẩn thận nhé, Leo!"),
        ask(3, "story-6", "[who:Leo|be:’s] [key:falling]! [ask:Is] [who:he] [key:OK]?", "[plain:Yes,] [who:he] [be:is].", "Leo ngã rồi! Bạn ấy có sao không?", "Bạn ấy không sao."),
      ] },
      story,
      oops: { wrong: "Where Max?", right: "Where’s Max?", tip: "We need ’s (is) after Where.", tipVi: "Sau Where phải có ’s (is)." },
    },

    /* ---------- Lesson 2 · Grammar (page 33) ---------- */
    {
      id: "2", title: "What’s happening now?", titleVi: "Chuyện đang diễn ra", sub: "I’m swimming. She isn’t snorkeling.", subVi: "Mình đang bơi. Bạn ấy không đang lặn.",
      stop: img("sailing"), page: 33, cols: 3,
      words: [
        w("swimming", "đang bơi", "swimming", "I’m swimming.", "Mình đang bơi."),
        w("surfing", "đang lướt sóng", "surfing", "He’s surfing.", "Bạn ấy đang lướt sóng."),
        w("sailing", "đang lái thuyền buồm", "sailing", "We’re sailing.", "Chúng mình đang lái thuyền buồm."),
        w("snorkeling", "đang lặn ống thở", "snorkeling", "She’s snorkeling.", "Bạn ấy đang lặn ống thở."),
        w("waterskiing", "đang trượt nước", "waterskiing", "They’re waterskiing.", "Họ đang trượt nước."),
        w("diving", "đang lặn xuống", "diving", "She’s diving.", "Bạn ấy đang lặn xuống."),
      ],
      grammar: { title: "Right now", titleVi: "Ngay lúc này", steps: [
        { step: "Step 1 · I · Mình", title: "Say what you are doing", titleVi: "Nói việc mình đang làm", formula: "I + am + verb + ing",
          en: "Use I’m + verb-ing for you, right now.", vi: "Dùng I’m + động từ thêm -ing để nói mình đang làm gì.", image: img("swimming"),
          arrows: [["I am", "I’m", "Viết tắt cho gọn."], ["swim", "swimming", "Đang làm thì thêm -ing (m viết hai lần)."]],
          examples: [["I’m swimming.", "Mình đang bơi."], ["I’m surfing.", "Mình đang lướt sóng."]] },
        { step: "Step 2 · He, we, they · Người khác", title: "Say what others are doing", titleVi: "Nói người khác đang làm gì", formula: "he / she + is + verb + ing\nwe / they + are + verb + ing",
          en: "One person uses is. More people use are.", vi: "Một người dùng is. Nhiều người dùng are.", image: img("sailing"),
          arrows: [["he is", "he’s", "Một bạn → is, viết tắt ’s."], ["we are", "we’re", "Nhiều bạn → are, viết tắt ’re."], ["they are", "they’re", "Họ, các bạn ấy → they’re."]],
          examples: [["He’s surfing.", "Bạn ấy đang lướt sóng."], ["We’re sailing.", "Chúng mình đang lái thuyền."], ["They’re diving.", "Họ đang lặn."]] },
        { step: "Step 3 · Not · Không", title: "Say what is not happening", titleVi: "Nói việc không đang làm", formula: "am / is / are + not + verb + ing",
          en: "Put not after am, is or are.", vi: "Thêm not sau am, is, are.", image: img("reading-boy"),
          arrows: [["I’m", "I’m not", "Thêm not phía sau."], ["is not", "isn’t", "Một người: isn’t."], ["are not", "aren’t", "Nhiều người: aren’t."]],
          examples: [["I’m not swimming.", "Mình không đang bơi."], ["He isn’t snorkeling.", "Bạn ấy không đang lặn."], ["They aren’t waterskiing.", "Họ không đang trượt nước."]] },
        { step: "Step 4 · Spelling · Chính tả", title: "Spell the -ing word", titleVi: "Viết từ có đuôi -ing", formula: "verb + ing",
          en: "Some words change before -ing.", vi: "Một số từ đổi một chút trước khi thêm -ing.", image: img("diving"),
          arrows: [["surf", "surfing", "Phần lớn: chỉ thêm ing."], ["dive", "diving", "Bỏ e cuối rồi thêm ing."], ["swim", "swimming", "Viết hai lần chữ cuối rồi thêm ing."]],
          examples: [["dive, diving", "lặn, đang lặn"], ["swim, swimming", "bơi, đang bơi"]] },
      ], slides: [
        say(1, "swimming", "Now!", "[who:I|be:’m] [key:swimming].", "Mình đang bơi."),
        { step: 1, pair: ["I am", "I’m"], vi: "I’m là cách viết ngắn của I am", say: "I am. I’m." },
        build(1, "surfing", "Me", [["[who:I|be:’m]", "mình đang"], ["[key:surfing].", "lướt sóng"]], "Mình đang lướt sóng."),
        build(2, "surfing", "One boy", [["[who:He|be:’s]", "bạn ấy đang"], ["[key:surfing].", "lướt sóng"]], "Bạn ấy đang lướt sóng."),
        build(2, "sailing", "Us", [["[who:We|be:’re]", "chúng mình đang"], ["[key:sailing].", "lái thuyền buồm"]], "Chúng mình đang lái thuyền buồm."),
        ask(2, "waterskiing", "[who:They] [ask:…] [key:waterskiing]. [plain:is or are?]", "[who:They|be:’re] [key:waterskiing].", "Chọn is hay are?", "Nhiều người dùng are."),
        build(3, "reading-boy", "Not", [["[who:He]", "bạn ấy"], ["[be:isn’t]", "không đang"], ["[key:snorkeling].", "lặn ống thở"]], "Bạn ấy không đang lặn ống thở."),
        build(3, "sailing", "Not, more people", [["[who:They]", "họ"], ["[be:aren’t]", "không đang"], ["[key:waterskiing].", "trượt nước"]], "Họ không đang trượt nước."),
        { step: 3, image: img("diving"), top: "Watch out", bad: "She isn’t swim.", line: "[who:She] [be:isn’t] [key:swimming].", vi: "Sau isn’t vẫn phải có -ing." },
        { step: 4, image: img("diving"), pair: ["dive", "diving"], mark: "→", vi: "Bỏ e rồi thêm ing", say: "dive. diving." },
        { step: 4, image: img("swimming"), pair: ["swim", "swimming"], mark: "→", vi: "Viết hai chữ m", say: "swim. swimming." },
        ask(4, "sailing", "[ask:sail] [plain:+ ing = ?]", "[key:sailing]", "Thêm ing vào sail thành gì?", "Chỉ cần thêm ing."),
      ] },
      builder,
      oops: { wrong: "I swimming.", right: "I’m swimming.", tip: "Don’t forget am, is or are before verb-ing.", tipVi: "Đừng quên am, is, are trước động từ -ing." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 34) ---------- */
    {
      id: "3", title: "Spot it and sing it", titleVi: "Tìm hành động và hát", sub: "Who is doing what? Then sing about the beach.", subVi: "Ai đang làm gì? Rồi cùng hát về bãi biển.",
      stop: img("beach-a"), page: 34, cols: 3,
      words: [
        w("sunglasses", "kính râm", "sunglasses", "She’s wearing sunglasses.", "Bạn ấy đang đeo kính râm."),
        w("a sun hat", "mũ che nắng", "sun-hat", "He’s wearing a sun hat.", "Bạn ấy đang đội mũ che nắng."),
        w("the sun", "mặt trời", "sun", "The sun is shining.", "Mặt trời đang chiếu sáng."),
        w("a little boat", "chiếc thuyền nhỏ", "little-boat", "They’re sitting in a little boat.", "Họ đang ngồi trong chiếc thuyền nhỏ."),
        w("sit", "ngồi", "sit", "The girl is sitting on the sand.", "Bạn gái đang ngồi trên cát."),
        w("look at", "nhìn vào", "look-at", "He’s looking at a shell.", "Bạn ấy đang ngắm một vỏ sò."),
      ],
      grammar: { title: "Find the action", titleVi: "Tìm hành động", steps: [
        { step: "Step 1 · Wearing · Đang mặc", title: "Say what someone is wearing", titleVi: "Tả ai đang mặc, đội gì", formula: "he / she + is + wearing + thing",
          en: "Use is wearing to find a person.", vi: "Dùng is wearing để tìm một người trong tranh.", image: img("sun-hat"),
          arrows: [["wear", "wearing", "Đang mặc → thêm ing."], ["he is", "he’s", "Viết tắt cho gọn."], ["a hat", "a sun hat", "Thêm từ tả cho rõ hơn."]],
          examples: [["He’s wearing a sun hat.", "Bạn ấy đang đội mũ."], ["She’s wearing sunglasses.", "Bạn ấy đang đeo kính râm."]] },
        { step: "Step 2 · Is or isn’t · Đúng hay sai", title: "Say yes and no about a picture", titleVi: "Nói đúng và sai về bức tranh", formula: "he / she + isn’t + verb + ing\nhe / she + is + verb + ing",
          en: "First say what is not true. Then say what is true.", vi: "Nói điều không đúng trước, rồi nói điều đúng.", image: img("reading-boy"),
          arrows: [["He’s swimming.", "He isn’t swimming.", "Tranh không phải vậy → isn’t."], ["He isn’t swimming.", "He’s reading.", "Rồi nói việc bạn ấy đang làm."]],
          examples: [["He isn’t swimming. He’s reading.", "Bạn ấy không bơi. Bạn ấy đang đọc sách."]] },
        { step: "Step 3 · They · Nhiều người", title: "Talk about two or more", titleVi: "Nói về hai người trở lên", formula: "they + are / aren’t + verb + ing",
          en: "Use are or aren’t for more than one.", vi: "Hai người trở lên dùng are hoặc aren’t.", image: img("playing-ball"),
          arrows: [["He’s playing.", "They’re playing.", "Thêm một bạn → they’re."], ["They’re playing.", "They aren’t sleeping.", "Nói việc họ không làm → aren’t."]],
          examples: [["They’re playing with a ball.", "Họ đang chơi bóng."], ["They aren’t sleeping.", "Họ không đang ngủ."]] },
      ], slides: [
        build(1, "sun-hat", "Wearing", [["[who:He|be:’s]", "bạn ấy đang"], ["[key:wearing]", "đội"], ["[plain:a sun hat].", "mũ che nắng"]], "Bạn ấy đang đội mũ che nắng."),
        say(1, "sunglasses", "Look", "[who:She|be:’s] [key:wearing] [plain:sunglasses].", "Bạn ấy đang đeo kính râm."),
        ask(1, "sun-hat", "[ask:What] [be:is] [who:he] [key:wearing]?", "[who:He|be:’s] [key:wearing] [plain:a sun hat].", "Bạn ấy đang đội gì?", "Bạn ấy đang đội mũ che nắng."),
        build(2, "reading-boy", "No", [["[who:He]", "bạn ấy"], ["[be:isn’t]", "không đang"], ["[key:swimming].", "bơi"]], "Bạn ấy không đang bơi."),
        say(2, "reading-boy", "Yes", "[who:He|be:’s] [key:reading].", "Bạn ấy đang đọc sách."),
        ask(2, "sit", "[who:She] [ask:…] [key:running]. [plain:is or isn’t?]", "[who:She] [be:isn’t] [key:running].", "Bạn gái này có đang chạy không?", "Không, bạn ấy đang ngồi."),
        build(3, "playing-ball", "They", [["[who:They|be:’re]", "họ đang"], ["[key:playing]", "chơi"], ["[plain:with a ball].", "với quả bóng"]], "Họ đang chơi bóng."),
        say(3, "playing-ball", "Not", "[who:They] [be:aren’t] [key:sleeping].", "Họ không đang ngủ."),
        ask(3, "little-boat", "[who:They] [ask:…] [key:sitting] [plain:in a boat].", "[who:They|be:’re] [key:sitting] [plain:in a boat].", "Điền are hay is?", "Nhiều người dùng are."),
      ] },
      /* two beach pictures to tell apart: say a sentence, the class says A or B */
      lookout: {
        title: "Picture A or picture B?", titleVi: "Tranh A hay tranh B?",
        pics: [["A", img("beach-a"), "Beach A: a boy swims, a girl in sunglasses reads, two children play ball"],
          ["B", img("beach-b"), "Beach B: a boy reads under an umbrella, a girl surfs, two children sit in a little boat"]],
        lines: [
          ["The boy is swimming.", "Bạn trai đang bơi.", "A"],
          ["The girl is surfing.", "Bạn gái đang lướt sóng.", "B"],
          ["Two children are sitting in a little boat.", "Hai bạn đang ngồi trong thuyền nhỏ.", "B"],
          ["The girl is wearing sunglasses and reading.", "Bạn gái đeo kính râm đang đọc sách.", "A"],
          ["The boy isn’t swimming. He’s reading.", "Bạn trai không bơi. Bạn ấy đang đọc sách.", "B"],
          ["Two children are playing with a ball.", "Hai bạn đang chơi bóng.", "A"],
        ],
      },
      song: {
        title: "Fun in the sun", titleVi: "Vui dưới nắng", page: 34, source: `${OURS} Student Book page 34.`, sourceVi: OURS_VI,
        listenFor: ["swimming", "surfing", "sailing", "diving", "snorkeling", "ball"],
        lines: [
          { line: "We’re ___, we’re swimming in the sea.", answer: "swimming", image: img("swimming"), vi: "Chúng mình đang bơi ngoài biển." },
          { line: "She’s ___, she’s surfing, come with me.", answer: "surfing", image: img("surfing"), vi: "Bạn ấy đang lướt sóng, đi cùng mình nào." },
          { line: "He’s ___, he’s sailing in a boat.", answer: "sailing", image: img("sailing"), vi: "Bạn ấy đang lái thuyền buồm." },
          { line: "They’re ___, they’re diving, then they float.", answer: "diving", image: img("diving"), vi: "Họ đang lặn, rồi nổi lên." },
          { line: "I’m ___, I can see a ball.", answer: "snorkeling", image: img("snorkeling"), vi: "Mình đang lặn và thấy một quả bóng." },
          { line: "We’re having ___, there’s fun for all!", answer: "fun", image: img("cover-3"), vi: "Chúng mình vui lắm, ai cũng vui!" },
        ],
      },
      oops: { wrong: "They’s playing with a ball.", right: "They’re playing with a ball.", tip: "They goes with are (’re), not is.", tipVi: "They đi với are (’re), không đi với is." },
    },

    /* ---------- Lesson 4 · Phonics (page 35) ---------- */
    {
      id: "4", title: "The all sound", titleVi: "Âm /ɔːl/", sub: "ball, mall, wall, tall, small", subVi: "Năm từ có đuôi -all và một bài chant",
      stop: img("ball"), page: 35, cols: 3,
      words: [
        w("ball", "quả bóng", "ball", "The ball is red.", "Quả bóng màu đỏ."),
        w("mall", "trung tâm mua sắm", "mall", "Let’s go to the mall.", "Mình đi trung tâm mua sắm nhé."),
        w("wall", "bức tường", "wall", "The ball is on the wall.", "Quả bóng ở trên tường."),
        w("tall", "cao", "tall", "The wall is tall.", "Bức tường cao."),
        w("small", "nhỏ, bé", "small", "The boy is small.", "Cậu bé thì nhỏ."),
        w("all", "tất cả", "all", "I want them all!", "Mình muốn lấy tất cả!"),
      ],
      grammar: { kind: "talk", title: "Sound it out", titleVi: "Đánh vần âm -all", steps: [
        { step: "Step 1 · all · Âm /ɔːl/", title: "Hear the all sound", titleVi: "Nghe âm -all", formula: "a + l + l → all",
          en: "The letters all say /ɔːl/.", vi: "Ba chữ a, l, l đọc là /ɔːl/.", image: img("all"),
          arrows: [["a, l, l", "all", "Ghép ba chữ thành một âm."], ["all", "/ɔːl/", "Đọc tròn môi và kéo dài."]],
          examples: [["all", "tất cả"]] },
        { step: "Step 2 · b, m, w · Ghép đầu từ", title: "Add one sound in front", titleVi: "Thêm một âm ở đầu", formula: "b + all → ball",
          en: "Put a sound in front of all.", vi: "Thêm âm đầu vào trước all.", image: img("ball"),
          arrows: [["b + all", "ball", "Âm b đứng trước."], ["m + all", "mall", "Đổi sang âm m."], ["w + all", "wall", "Đổi sang âm w."]],
          examples: [["ball, mall, wall", "bóng, trung tâm mua sắm, tường"]] },
        { step: "Step 3 · t, sm · Tả vật", title: "Say tall or small", titleVi: "Tả cao hay nhỏ", formula: "The + thing + is + tall / small",
          en: "Use tall and small to describe.", vi: "Dùng tall và small để tả.", image: img("tall"),
          arrows: [["t + all", "tall", "Âm t đứng trước."], ["sm + all", "small", "Hai phụ âm s, m đứng trước."]],
          examples: [["The wall is tall.", "Bức tường cao."], ["The ball is small.", "Quả bóng nhỏ."]] },
      ], slides: [
        say(1, "all", "Listen", "[key:all]", "Đọc là /ɔːl/"),
        build(2, "ball", "Add b", [["[ask:b]", "âm b"], ["[key:all]", "all"], ["[plain:ball]", "quả bóng"]], "b + all = ball"),
        build(2, "mall", "Add m", [["[ask:m]", "âm m"], ["[key:all]", "all"], ["[plain:mall]", "trung tâm mua sắm"]], "m + all = mall"),
        build(2, "wall", "Add w", [["[ask:w]", "âm w"], ["[key:all]", "all"], ["[plain:wall]", "bức tường"]], "w + all = wall"),
        ask(2, "ball", "[ask:b] [plain:+] [key:all] [plain:= ?]", "[plain:ball]", "b + all là từ gì?", "Là ball, quả bóng."),
        build(3, "tall", "Tall", [["[who:The wall]", "bức tường"], ["[be:is]", "thì"], ["[key:tall].", "cao"]], "Bức tường cao."),
        say(3, "small", "Small", "[who:The boy] [be:is] [key:small].", "Cậu bé thì nhỏ."),
        ask(3, "tall", "[ask:Which word] [plain:has t + all?]", "[key:tall]", "Từ nào gồm t và all?", "Là tall, nghĩa là cao."),
      ] },
      chant: {
        title: "At the mall", titleVi: "Ở trung tâm mua sắm", page: 35, source: `${OURS} Student Book page 35.`, sourceVi: OURS_VI,
        image: img("chant-mall"),
        lines: [
          ["At the mall, at the mall,", "Ở trung tâm mua sắm,"],
          ["I can see a ball, ball, ball.", "Mình thấy quả bóng."],
          ["Is it big or is it small?", "Nó to hay nhỏ nhỉ?"],
          ["I don’t know. I like them all!", "Mình không biết. Mình thích hết!"],
          ["The boy is small, the wall is tall,", "Cậu bé thì nhỏ, bức tường thì cao,"],
          ["The ball is up there on the wall!", "Quả bóng nằm trên tường kìa!"],
        ],
      },
      oops: { wrong: "bal", right: "ball", tip: "The all sound ends with two l’s.", tipVi: "Âm -all viết hai chữ l." },
    },

    /* ---------- Lesson 5 · Reading (page 36) ---------- */
    {
      id: "5", title: "Dolphin Bay", titleVi: "Vịnh Cá Heo", sub: "Read a holiday brochure and describe places", subVi: "Đọc tờ quảng cáo du lịch và tả nơi chốn",
      stop: img("dolphin"), page: 36, cols: 4,
      words: [
        w("a dolphin", "cá heo", "dolphin", "The dolphin is friendly.", "Chú cá heo rất thân thiện."),
        w("clean", "sạch", "clean", "The water is clean.", "Nước sạch."),
        w("polluted", "bị ô nhiễm", "polluted", "The river is polluted.", "Dòng sông bị ô nhiễm."),
        w("safe", "an toàn", "safe", "The beach is safe.", "Bãi biển an toàn."),
        w("dangerous", "nguy hiểm", "dangerous", "Big waves are dangerous.", "Sóng to thì nguy hiểm."),
        w("beautiful", "đẹp", "beautiful", "What a beautiful bay!", "Vịnh đẹp quá!"),
        w("ugly", "xấu xí", "ugly", "That old wall is ugly.", "Bức tường cũ đó xấu."),
      ],
      grammar: { title: "Describe a place", titleVi: "Tả một nơi", steps: [
        { step: "Step 1 · It’s · Nó thì", title: "Say what a place is like", titleVi: "Nói nơi đó thế nào", formula: "It’s + describing word",
          en: "Put the describing word after It’s.", vi: "Đặt từ miêu tả sau It’s.", image: img("clean"),
          arrows: [["The water", "It", "Đã nhắc rồi thì gọi là It."], ["It is", "It’s", "Viết tắt cho gọn."]],
          examples: [["It’s clean.", "Nó sạch."], ["It’s beautiful.", "Nó đẹp."]] },
        { step: "Step 2 · Isn’t · Không phải", title: "Use the opposite", titleVi: "Dùng từ trái nghĩa", formula: "It isn’t + word → It’s + opposite",
          en: "Say what it isn’t, then the opposite.", vi: "Nói nó không thế nào, rồi dùng từ ngược lại.", image: img("polluted"),
          arrows: [["polluted", "clean", "bị ô nhiễm ↔ sạch"], ["dangerous", "safe", "nguy hiểm ↔ an toàn"], ["ugly", "beautiful", "xấu ↔ đẹp"]],
          examples: [["It isn’t polluted. It’s clean.", "Nó không ô nhiễm. Nó sạch."], ["It isn’t dangerous. It’s safe.", "Nó không nguy hiểm. Nó an toàn."]] },
        { step: "Step 3 · Is it? · Có phải?", title: "Ask about a place", titleVi: "Hỏi về một nơi", formula: "Is it + describing word? → Yes, it is. / No, it isn’t.",
          en: "Move Is to the front to ask.", vi: "Đưa Is lên đầu để hỏi.", image: img("safe"),
          arrows: [["It is safe.", "Is it safe?", "Đưa Is lên trước It."], ["Is it safe?", "Yes, it is.", "Trả lời ngắn."]],
          examples: [["Is it safe? Yes, it is.", "Có an toàn không? Có."]] },
      ], slides: [
        build(1, "clean", "It’s", [["[who:It|be:’s]", "nó thì"], ["[key:clean].", "sạch"]], "Nó sạch."),
        say(1, "beautiful", "Wow!", "[who:It|be:’s] [key:beautiful].", "Nó đẹp."),
        ask(1, "ugly", "[ask:What] [be:is] [who:it] [ask:like]?", "[who:It|be:’s] [key:ugly].", "Nó trông thế nào?", "Nó xấu."),
        { step: 2, image: img("polluted"), pair: ["polluted", "clean"], mark: "↔", vi: "bị ô nhiễm ↔ sạch", say: "polluted. clean." },
        { step: 2, image: img("dangerous"), pair: ["dangerous", "safe"], mark: "↔", vi: "nguy hiểm ↔ an toàn", say: "dangerous. safe." },
        build(2, "safe", "Opposite", [["[who:It]", "nó"], ["[be:isn’t]", "không"], ["[key:dangerous].", "nguy hiểm"]], "Nó không nguy hiểm."),
        say(2, "safe", "So", "[who:It|be:’s] [key:safe].", "Nó an toàn."),
        build(3, "safe", "Ask", [["[be:Is]", "có phải"], ["[who:it]", "nó"], ["[key:safe]?", "an toàn"]], "Nó có an toàn không?"),
        ask(3, "polluted", "[be:Is] [who:it] [key:clean]?", "[plain:No,] [who:it] [be:isn’t].", "Nước này có sạch không?", "Không, nó không sạch."),
      ] },
      reading: {
        title: "Dolphin Bay Holidays", titleVi: "Kỳ nghỉ ở Vịnh Cá Heo", source: `${OURS} Student Book page 36.`, sourceVi: OURS_VI,
        before: ["What can you do with the dolphins?", "Em có thể làm gì cùng cá heo?"],
        guesses: [["swim with them", "bơi cùng cá heo", img("swim-dolphin")], ["ride a bike with them", "đạp xe cùng cá heo", img("bike-dolphin")], ["play with them", "chơi cùng cá heo", img("play-dolphin")]],
        paras: [
          { en: "Do you dream of dolphins? Come to Dolphin Bay! Our beach is beautiful. The water is clean. It isn’t polluted.", vi: "Bạn có mơ được gặp cá heo không? Hãy đến Vịnh Cá Heo! Bãi biển của chúng tôi rất đẹp. Nước sạch, không bị ô nhiễm.", image: img("brochure-1") },
          { en: "You can swim and play with our friendly dolphins. They like playing with people. Dolphins can’t breathe under water. They come up for air.", vi: "Bạn có thể bơi và chơi với những chú cá heo thân thiện. Chúng thích chơi với người. Cá heo không thở được dưới nước. Chúng ngoi lên để lấy không khí.", image: img("brochure-2") },
          { en: "Is it dangerous? No! You are safe here. Our lifeguards are always watching. Book your holiday today!", vi: "Có nguy hiểm không? Không! Ở đây rất an toàn. Đội cứu hộ luôn quan sát. Đặt kỳ nghỉ ngay hôm nay!", image: img("brochure-3") },
        ],
        gaps: [["The beach is ___.", "beautiful"], ["The water isn’t ___.", "polluted"], ["The water is ___.", "clean"], ["It isn’t ___. You are safe.", "dangerous"]],
      },
      oops: { wrong: "It’s a clean.", right: "It’s clean.", tip: "No a before a describing word on its own.", tipVi: "Không dùng a khi chỉ có từ miêu tả." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 37) ---------- */
    {
      id: "6", title: "What do you like doing?", titleVi: "Bạn thích làm gì?", sub: "Listen, ask a friend and write -ing words", subVi: "Nghe, hỏi bạn và viết từ có đuôi -ing",
      stop: img("writing"), page: 37, cols: 3,
      words: [
        w("watching", "đang xem", "watching", "I like watching dolphins.", "Mình thích ngắm cá heo."),
        w("taking photos", "chụp ảnh", "taking-photos", "I like taking photos.", "Mình thích chụp ảnh."),
        w("cooking", "nấu ăn", "cooking", "I like cooking with Dad.", "Mình thích nấu ăn với bố."),
        w("writing", "viết", "writing", "I like writing postcards.", "Mình thích viết bưu thiếp."),
        w("listening to music", "nghe nhạc", "listening", "I like listening to music.", "Mình thích nghe nhạc."),
        w("reading", "đọc sách", "reading", "I like reading on the beach.", "Mình thích đọc sách trên bãi biển."),
      ],
      grammar: { title: "Likes", titleVi: "Sở thích", steps: [
        { step: "Step 1 · I like · Mình thích", title: "Say what you like doing", titleVi: "Nói việc mình thích làm", formula: "I like + verb + ing",
          en: "After like, use verb + ing.", vi: "Sau like dùng động từ thêm -ing.", image: img("swimming"),
          arrows: [["swim", "swimming", "Sau like → thêm ing."], ["I like", "I don’t like", "Không thích thì thêm don’t."]],
          examples: [["I like swimming.", "Mình thích bơi."], ["I don’t like surfing.", "Mình không thích lướt sóng."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Ask a friend", titleVi: "Hỏi bạn mình", formula: "What do you like doing + place? → I like + verb + ing.",
          en: "Ask with What do you like doing?", vi: "Hỏi bằng What do you like doing?", image: img("kayak"),
          arrows: [["you like", "do you like", "Câu hỏi thêm do."], ["kayak", "kayaking", "Câu trả lời dùng verb + ing."]],
          examples: [["What do you like doing at the beach?", "Bạn thích làm gì ở biển?"], ["I like kayaking.", "Mình thích chèo kayak."]] },
        { step: "Step 3 · Spelling · Chính tả", title: "Write the -ing word", titleVi: "Viết từ -ing", formula: "verb + ing",
          en: "Drop the last e before ing.", vi: "Bỏ chữ e cuối trước khi thêm ing.", image: img("writing"),
          arrows: [["watch", "watching", "Chỉ thêm ing."], ["take", "taking", "Bỏ e rồi thêm ing."], ["write", "writing", "Bỏ e rồi thêm ing."]],
          examples: [["take, taking", "lấy, chụp"], ["write, writing", "viết, đang viết"]] },
      ], slides: [
        build(1, "swimming", "I like", [["[who:I]", "mình"], ["[be:like]", "thích"], ["[key:swimming].", "bơi"]], "Mình thích bơi."),
        say(1, "surfing", "No", "[who:I] [be:don’t like] [key:surfing].", "Mình không thích lướt sóng."),
        ask(1, "snorkeling", "[who:I] [be:like] [ask:…]. [plain:(snorkel)]", "[who:I] [be:like] [key:snorkeling].", "Điền dạng đúng của snorkel.", "Thêm ing: snorkeling."),
        build(2, "kayak", "Ask", [["[ask:What]", "cái gì"], ["[be:do]", "trợ từ"], ["[who:you]", "bạn"], ["[key:like doing]?", "thích làm"]], "Bạn thích làm gì?"),
        ask(2, "kayak", "[ask:What] [be:do] [who:you] [key:like doing]?", "[who:I] [be:like] [key:kayaking].", "Bạn thích làm gì?", "Mình thích chèo kayak."),
        { step: 3, image: img("taking-photos"), pair: ["take", "taking"], mark: "→", vi: "Bỏ e, thêm ing", say: "take. taking." },
        { step: 3, image: img("writing"), pair: ["write", "writing"], mark: "→", vi: "Bỏ e, thêm ing", say: "write. writing." },
        { step: 3, image: img("cooking"), top: "Watch out", bad: "I like cook.", line: "[who:I] [be:like] [key:cooking].", vi: "Sau like phải là cooking." },
      ] },
      listening: {
        title: "Beach chat", titleVi: "Trò chuyện ở bãi biển", source: `${OURS} Student Book page 37.`, sourceVi: OURS_VI,
        task: "Listen and number the pictures from 1 to 5.", taskVi: "Nghe rồi đánh số các tranh từ 1 đến 5.",
        pics: [["a", "swimming", img("swim")], ["b", "surfing", img("surf")], ["c", "kayaking", img("kayak")], ["d", "waterskiing", img("waterski")], ["e", "snorkeling", img("snorkel")]],
        clips: [
          { who: "Lily", en: "Hi, I’m Lily. I like snorkeling. I like looking at the fish.", answer: "e" },
          { who: "Ben", en: "I’m Ben. I like waterskiing. It’s very fast!", answer: "d" },
          { who: "Mai", en: "My name’s Mai. I like kayaking with my dad.", answer: "c" },
          { who: "Jack", en: "I’m Jack. I like surfing on big waves.", answer: "b" },
          { who: "Sara", en: "I’m Sara. I like swimming in the sea every day.", answer: "a" },
        ],
      },
      writing: {
        title: "Write the -ing word", titleVi: "Viết từ có đuôi -ing",
        verbs: [["watch", "watching", "watching"], ["take", "taking", "taking-photos"], ["cook", "cooking", "cooking"], ["write", "writing", "writing"], ["listen", "listening", "listening"], ["read", "reading", "reading"]],
        postcard: { image: img("postcard"), lines: ["Dear Grandma,", "I’m at the beach.", "I like ___.", "My friend is ___.", "We’re having fun!"],
          vi: "Bà thân yêu, cháu đang ở biển. Cháu thích… Bạn cháu đang… Chúng cháu vui lắm!" },
      },
      oops: { wrong: "I’m takeing photos.", right: "I’m taking photos.", tip: "Take loses its e before ing.", tipVi: "Take bỏ chữ e trước khi thêm ing." },
    },
  ];

  const item = (word, vi, image) => ({ word, vi, image: img(image) });
  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Which sport uses a board on the waves?", answer: "surf", options: ["surf", "sail", "swim"], hint: "You stand up on a board.", image: "assets/img/surf.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Which sport uses a little boat and a paddle?", answer: "kayak", options: ["kayak", "dive", "waterski"], hint: "You sit and paddle.", image: "assets/img/kayak.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "A boat pulls you across the water. You ___.", answer: "waterski", options: ["waterski", "snorkel", "dive"], hint: "You wear skis.", image: "assets/img/waterski.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "You look at fish with a mask and a tube. You ___.", answer: "snorkel", options: ["snorkel", "sail", "surf"], hint: "The tube helps you breathe.", image: "assets/img/snorkel.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Where is Max in the story?", passage: "Mom: Where’s Max? Amy: He’s in the sea. He’s swimming.", answer: "in the sea", options: ["in the sea", "at the mall", "in bed"], hint: "Read panel 2." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What can Holly see?", passage: "Amy: And Holly is snorkeling. Holly: Look! I can see lots of fish!", answer: "lots of fish", options: ["lots of fish", "a dolphin", "a ball"], hint: "Read panel 3." },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Leo likes snorkeling.", passage: "Mom: Is Leo snorkeling, too? Amy: No, he isn’t. He doesn’t like snorkeling. Leo: I’m surfing today!", answer: "False", hint: "Read panel 4.", image: "assets/img/story-4.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: Holly is snorkeling.", passage: "Amy: And Holly is snorkeling. Holly: Look! I can see lots of fish!", answer: "True", hint: "Read panel 3.", image: "assets/img/story-3.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Leo do now?", passage: "Mom: Oh no! He’s falling! Leo: I’m OK! I’m not surfing now. I’m swimming!", answer: "He’s swimming.", options: ["He’s swimming.", "He’s surfing.", "He’s sleeping."], hint: "Read Leo’s last words." },
    { id: "l1-10", lesson: "1", mode: "blank", prompt: "It’s dangerous! ___ careful!", answer: "Be", hint: "… careful!", accept: ["Be"] },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What is Leo standing on?", passage: "Leo: Look at me! I’m standing on my hands! Amy: Be careful, Leo!", answer: "his hands", options: ["his hands", "a boat", "a wall"], hint: "Read what Leo says." },
    { id: "l1-12", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Where is Max?", words: ["Where", "is", "Max?"], hint: "Start with Where.", image: "assets/img/story-2.webp" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Look at me! ___ swimming.", answer: "I’m", options: ["I’m", "He’s", "They’re"], hint: "You talk about yourself.", image: "assets/img/swimming.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "He ___ surfing.", answer: "is", options: ["is", "am", "are"], hint: "One boy.", image: "assets/img/surfing.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "We ___ sailing.", answer: "are", options: ["are", "is", "am"], hint: "We = more than one.", image: "assets/img/sailing.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "They ___ waterskiing. They’re swimming.", answer: "aren’t", options: ["aren’t", "isn’t", "’m not"], hint: "They goes with are.", image: "assets/img/swimming.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "She ___ snorkeling. She’s diving.", answer: "isn’t", options: ["isn’t", "aren’t", "’m not"], hint: "One girl.", image: "assets/img/diving.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Which spelling is right?", answer: "swimming", options: ["swimming", "swiming", "swimeing"], hint: "Two m’s.", image: "assets/img/swimming.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "dive + ing = ___", answer: "diving", options: ["diving", "diveing", "divving"], hint: "Drop the e.", image: "assets/img/diving.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "I’m not surfing. What does it mean?", answer: "I am not on a surfboard now.", options: ["I am not on a surfboard now.", "I am on a surfboard now.", "I like surfing."], hint: "not = không" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "They are sailing. ___ sailing.", answer: "They’re", options: ["They’re", "Their", "There"], image: "assets/img/sailing.webp" },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "I ___ not waterskiing. (am / is)", answer: "am", hint: "It goes with I.", image: "assets/img/swimming.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "They ___ snorkeling. (not)", answer: "aren’t", hint: "are + not", image: "assets/img/sailing.webp", accept: ["aren’t", "are not"] },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "She isn’t swimming.", words: ["She", "isn’t", "swimming."], hint: "Start with She.", image: "assets/img/diving.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We’re sailing today.", words: ["We’re", "sailing", "today."], hint: "Start with We’re.", image: "assets/img/sailing.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "She’s ___ sunglasses.", answer: "wearing", options: ["wearing", "wear", "wears"], hint: "Right now: add ing.", image: "assets/img/sunglasses.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "He isn’t swimming. He’s ___.", answer: "reading", options: ["reading", "read", "reads"], hint: "Right now: add ing.", image: "assets/img/reading-boy.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "They ___ playing with a ball.", answer: "are", options: ["are", "is", "am"], hint: "Two children.", image: "assets/img/playing-ball.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What protects your eyes from the sun?", answer: "sunglasses", options: ["sunglasses", "a little boat", "a ball"], hint: "You wear them on your face.", image: "assets/img/sunglasses.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "The girl is ___.", answer: "surfing", options: ["surfing", "reading", "sleeping"], image: "assets/img/beach-b.webp" },
    { id: "l3-06", lesson: "3", mode: "tf", prompt: "True or False: The boy is swimming.", answer: "True", image: "assets/img/beach-a.webp" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: Two children are playing with a ball.", answer: "False", image: "assets/img/beach-b.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "They ___ sleeping. They’re playing.", answer: "aren’t", options: ["aren’t", "isn’t", "don’t"], hint: "Look at “they”.", image: "assets/img/playing-ball.webp" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "He’s wearing a sun ___.", answer: "hat", hint: "It goes on your head.", image: "assets/img/sun-hat.webp" },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "The girl is ___ on the sand. (sit)", answer: "sitting", hint: "Two t’s.", image: "assets/img/sit.webp" },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "They’re sitting in a boat.", words: ["They’re", "sitting", "in", "a", "boat."], hint: "Start with They’re.", image: "assets/img/little-boat.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "He isn’t swimming.", words: ["He", "isn’t", "swimming."], hint: "Start with He.", image: "assets/img/reading-boy.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has the all sound?", answer: "wall", options: ["wall", "boat", "sun"], hint: "Listen for /ɔːl/.", image: "assets/img/wall.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Where do you go shopping?", answer: "the mall", options: ["the mall", "the wall", "the ball"], hint: "Many shops are there.", image: "assets/img/mall.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "The boy is not big. He is ___.", answer: "small", options: ["small", "tall", "all"], hint: "The opposite of big.", image: "assets/img/small.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "You can throw and catch a ___.", answer: "ball", options: ["ball", "mall", "wall"], hint: "It is round.", image: "assets/img/ball.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word is the odd one out?", answer: "boat", options: ["boat", "ball", "tall"], hint: "It has no all.", image: "assets/img/little-boat.webp" },
    { id: "l4-06", lesson: "4", mode: "tf", prompt: "True or False: “Tall” and “small” have the same ending.", answer: "True", hint: "Both end in all.", image: "assets/img/tall.webp" },
    { id: "l4-07", lesson: "4", mode: "tf", prompt: "True or False: You can buy things at the mall.", answer: "True", image: "assets/img/mall.webp" },
    { id: "l4-08", lesson: "4", mode: "blank", prompt: "The ball is on the w___.", answer: "wall", hint: "The end is all.", image: "assets/img/wall.webp", accept: ["wall", "all"] },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "A giraffe is very t___.", answer: "tall", hint: "The end is all.", image: "assets/img/tall.webp", accept: ["tall", "all"] },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "I don’t want one. I want them ___.", answer: "all", hint: "Everything.", image: "assets/img/all.webp" },
    { id: "l4-11", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The wall is tall.", words: ["The", "wall", "is", "tall."], hint: "Start with The.", image: "assets/img/tall.webp" },
    { id: "l4-12", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "I can see a ball.", words: ["I", "can", "see", "a", "ball."], hint: "Start with I.", image: "assets/img/ball.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "The water has lots of rubbish. It is ___.", answer: "polluted", options: ["polluted", "clean", "safe"], hint: "Dirty water.", image: "assets/img/polluted.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Big waves and sharp rocks. It is ___.", answer: "dangerous", options: ["dangerous", "safe", "clean"], hint: "You can get hurt.", image: "assets/img/dangerous.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "The opposite of beautiful is ___.", answer: "ugly", options: ["ugly", "safe", "clean"], hint: "Not nice to look at.", image: "assets/img/ugly.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "The opposite of dangerous is ___.", answer: "safe", options: ["safe", "ugly", "polluted"], hint: "Nothing can hurt you.", image: "assets/img/safe.webp" },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Where can you play with dolphins?", passage: "Do you dream of dolphins? Come to Dolphin Bay! Our beach is beautiful. The water is clean. It isn’t polluted. You can swim and play with our friendly dolphins. They like playing with people. Dolphins can’t breathe under water. They come up for air.", answer: "at Dolphin Bay", options: ["at Dolphin Bay", "at the mall", "in a river"], hint: "Come to …!" },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: The water at Dolphin Bay is polluted.", passage: "Do you dream of dolphins? Come to Dolphin Bay! Our beach is beautiful. The water is clean. It isn’t polluted.", answer: "False", hint: "Read the last two sentences." },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Dolphins like playing with people.", passage: "You can swim and play with our friendly dolphins. They like playing with people. Dolphins can’t breathe under water. They come up for air.", answer: "True", hint: "Read part 2.", image: "assets/img/brochure-2.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Why do dolphins come up?", passage: "You can swim and play with our friendly dolphins. They like playing with people. Dolphins can’t breathe under water. They come up for air.", answer: "for air", options: ["for air", "for food", "for the sun"], hint: "Read the last sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "Who is watching the swimmers?", passage: "Is it dangerous? No! You are safe here. Our lifeguards are always watching. Book your holiday today!", answer: "the lifeguards", options: ["the lifeguards", "the dolphins", "the fish"], hint: "Read the third sentence." },
    { id: "l5-10", lesson: "5", mode: "blank", prompt: "The beach is ___. I love it! (not ugly)", answer: "beautiful", hint: "Very nice to look at.", image: "assets/img/beautiful.webp" },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "This river isn’t polluted. It’s ___.", answer: "clean", hint: "The opposite of polluted.", image: "assets/img/clean.webp" },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The water is clean.", words: ["The", "water", "is", "clean."], hint: "Start with The.", image: "assets/img/clean.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "I like ___ dolphins.", answer: "watching", options: ["watching", "watch", "watches"], hint: "After like, add ing.", image: "assets/img/watching.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Which is right?", answer: "taking", options: ["taking", "takeing", "takking"], hint: "Drop the e.", image: "assets/img/taking-photos.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Which is right?", answer: "writing", options: ["writing", "writeing", "writting"], hint: "Drop the e, one t.", image: "assets/img/writing.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What do you like doing at the beach?", answer: "I like swimming.", options: ["I like swimming.", "I like swim.", "I swimming."], hint: "like + verb-ing.", image: "assets/img/swimming.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Who likes kayaking?", passage: "Lily: I like snorkeling. Ben: I like waterskiing. Mai: I like kayaking with my dad.", answer: "Mai", options: ["Mai", "Ben", "Lily"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Why does Ben like waterskiing?", passage: "I’m Ben. I like waterskiing. It’s very fast!", answer: "It’s very fast.", options: ["It’s very fast.", "It’s very slow.", "It’s very safe."] },
    { id: "l6-07", lesson: "6", mode: "tf", prompt: "True or False: Sara likes swimming.", passage: "I’m Sara. I like swimming in the sea every day.", answer: "True" },
    { id: "l6-08", lesson: "6", mode: "blank", prompt: "I like ___ . (cook)", answer: "cooking", hint: "Add ing.", image: "assets/img/cooking.webp" },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "I like ___ . (listen) to music.", answer: "listening", hint: "Add ing.", image: "assets/img/listening.webp" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "I like ___ . (read)", answer: "reading", hint: "Add ing.", image: "assets/img/reading.webp" },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I like taking photos.", words: ["I", "like", "taking", "photos."], hint: "Start with I.", image: "assets/img/taking-photos.webp" },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What do you like doing?", words: ["What", "do", "you", "like", "doing?"], hint: "Start with What.", image: "assets/img/writing.webp" },
  ];

  window.PEA_UNIT = {
    meta: {
      id: "ff3-unit4-beach-lookout",
      title: "Lifeguard Lookout",
      titleWords: ["Lifeguard", "Lookout"],
      course: "Family and Friends 3, Unit 4",
      home: "../../Family-and-Friends.html#book-3",
    },
    design: {
      concept: "A junior lifeguard’s first day on the lookout tower: watch Coral Bay and report what everyone is doing right now",
      navigation: "a rack of surfboards standing in the sand, one board per watch, then the splash report, the radio questions and the games",
      signature: "round spyglass word views, a lifeguard whiteboard for grammar, and twelve buoys that fill the bay until the badge is earned",
      fonts: ["Rowdies", "Signika", "Itim"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["surfboards", "spyglass rounds", "lifeguard whiteboard", "buoys"],
    },
    theme: { colors },
    hero: {
      image: img("hero"), alt: "A sunny bay seen from a lifeguard tower, with children swimming, surfing and sailing",
      line: "Climb the tower and say what everyone is doing right now.",
      lineVi: "Lên tháp canh và nói xem mọi người đang làm gì.",
      start: "Climb the tower", focus: "50% 55%",
    },
    guide: {
      name: "Coco", image: img("coco"), alt: "Coco the little lifeguard crab",
      hello: "Lifeguard, what can you see?", helloVi: "Đội cứu hộ ơi, bạn thấy gì nào?",
    },
    lessons,
    questions: QUESTIONS,
    final: {
      intro: "Look back at all six watches, then fill the bay with buoys.",
      introVi: "Ôn lại sáu ca trực rồi thả đủ phao trên vịnh.",
      stop: img("cover-big"),
      summary: [
        { lesson: "Water sports", lessonVi: "Thể thao nước", cue: "Where’s Max?", cueVi: "Max đâu rồi?", reply: "He’s in the sea.", replyVi: "Bạn ấy ở dưới biển.", key: "swim, sail, dive, surf", keyVi: "bơi, thuyền buồm, lặn, lướt sóng" },
        { lesson: "Right now", lessonVi: "Ngay lúc này", cue: "I’m swimming.", cueVi: "Mình đang bơi.", reply: "She isn’t snorkeling.", replyVi: "Bạn ấy không đang lặn.", key: "am / is / are + verb-ing", keyVi: "đang làm gì" },
        { lesson: "Spot it", lessonVi: "Tìm hành động", cue: "He isn’t swimming.", cueVi: "Bạn ấy không đang bơi.", reply: "He’s reading.", replyVi: "Bạn ấy đang đọc sách.", key: "They’re playing.", keyVi: "Họ đang chơi." },
        { lesson: "The all sound", lessonVi: "Âm -all", cue: "The wall is tall.", cueVi: "Bức tường cao.", reply: "The ball is small.", replyVi: "Quả bóng nhỏ.", key: "ball, mall, wall", keyVi: "bóng, trung tâm mua sắm, tường" },
        { lesson: "Dolphin Bay", lessonVi: "Vịnh Cá Heo", cue: "Is it safe?", cueVi: "Có an toàn không?", reply: "Yes, it is.", replyVi: "Có.", key: "clean, safe, beautiful", keyVi: "sạch, an toàn, đẹp" },
        { lesson: "Likes", lessonVi: "Sở thích", cue: "What do you like doing?", cueVi: "Bạn thích làm gì?", reply: "I like kayaking.", replyVi: "Mình thích chèo kayak.", key: "like + verb-ing", keyVi: "thích làm gì" },
      ],
    },
    collect: {
      items: [
        item("surf", "lướt sóng", "surf"), item("sail", "thuyền buồm", "sail"), item("dive", "lặn", "dive"), item("kayak", "chèo kayak", "kayak"),
        item("snorkel", "lặn ống thở", "snorkel"), item("waterski", "trượt nước", "waterski"), item("sunglasses", "kính râm", "sunglasses"), item("ball", "quả bóng", "ball"),
        item("dolphin", "cá heo", "dolphin"), item("clean", "sạch", "clean"), item("safe", "an toàn", "safe"), item("taking photos", "chụp ảnh", "taking-photos"),
      ],
      board: "{n} of {total} buoys are out", boardVi: "Đã thả {n}/{total} phao",
      got: "You found a buoy: {word}!", gotVi: "Em tìm được phao: {vi}!",
      all: "The bay is safe. You are a Junior Lifeguard!", allVi: "Vịnh đã an toàn. Em là Đội viên cứu hộ nhí!",
      some: "Keep watching!", someVi: "Tiếp tục canh nhé!",
      again: "Start a new watch", againVi: "Trực ca mới",
      how: "Answer a question. Each right answer puts one buoy in the bay.", finish: "Badge", cheerAll: "Great watch!", cheerSome: "Good try!",
      badge: img("badge"),
    },
  };
})();
