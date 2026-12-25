/* Portrait Hall, Family and Friends 1 (Cali Book 1) Unit 6 “Billy’s teddy bear!” (Student Book pages 48–53).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/gallery.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline for Book 1 Unit 6 (public/Lesson-Guide.csv): family words (mom, dad, sister, brother, grandma,
   grandpa), a name + ’s for ownership, the song “In my family” with aunt, uncle and cousin, the letters V–Z (van, window,
   box, yo-yo, zebra; x at the end of box), Beth’s picture story about a family outing and a hat, and Who’s this? with a
   question mark for questions (Workbook writing: my family’s belongings).
   The Student Book pages were not available as text, so the story, the family chant, the V–Z chant, Beth’s reading and the
   listening lines on this page are our own short texts built from those words. The book’s song is named by its title only;
   its words are not copied. Aunt Jenny, Uncle Joe, cousin Ella, Beth and her cousin Leo are our own characters. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* deep is the hall's burgundy damask wall (the theme colour), walnut the frames and the picture rail */
  const colors = { deep: "#8a4236", walnut: "#3a2418", accent1: "#e8b84a", accent2: "#4d6b3c", accent3: "#f2d6c9", accent4: "#2c4a7a", paper: "#faf3e6", ink: "#2b1a14" };

  /* the family in the portraits: name → how the class says it with ’s, its Vietnamese, the portrait */
  const PEOPLE = {
    Billy: ["Billy’s", "của Billy", "billy"], Rosy: ["Rosy’s", "của Rosy", "sister"], Tim: ["Tim’s", "của Tim", "brother"],
    Mom: ["Mom’s", "của mẹ", "mom"], Dad: ["Dad’s", "của bố", "dad"], Grandma: ["Grandma’s", "của bà", "grandma"], Grandpa: ["Grandpa’s", "của ông", "grandpa"],
    "Aunt Jenny": ["Aunt Jenny’s", "của dì Jenny", "aunt"], "Uncle Joe": ["Uncle Joe’s", "của chú Joe", "uncle"], Ella: ["Ella’s", "của Ella", "cousin"],
  };
  const FAMILY = ["Billy", "Rosy", "Tim", "Mom", "Dad", "Grandma", "Grandpa"];
  /* the lost things in the hall and whose each one is (the builder, the big review and the presentation's Whose is it?) */
  const THINGS = [
    ["teddy bear", "gấu bông", "teddy-bear", "Billy"], ["hat", "cái mũ", "hat", "Grandpa"], ["bag", "cái túi", "bag", "Mom"],
    ["book", "quyển sách", "book", "Dad"], ["doll", "búp bê", "doll", "Rosy"], ["ball", "quả bóng", "ball", "Tim"],
    ["guitar", "đàn ghi-ta", "guitar", "Aunt Jenny"], ["van", "xe tải nhỏ", "van", "Uncle Joe"], ["bike", "xe đạp", "bike", "Ella"],
    ["photo", "bức ảnh", "photo", "Grandma"], ["car", "ô tô", "car", "Dad"], ["yo-yo", "cái yo-yo", "yo-yo", "Billy"],
  ];
  const owners = THINGS.map(([thing, vi, image, who]) => ({ thing, vi, image: img(image), who, whose: PEOPLE[who][0], whoseVi: PEOPLE[who][1], face: img(PEOPLE[who][2]) }));

  const story = {
    title: "Billy’s teddy bear!", titleVi: "Gấu bông của Billy!", right: ["Billy", "Grandma"],
    panels: [
      { image: img("story-1"), alt: "The whole family walks into the Portrait Hall; Billy hugs his brown teddy bear", lines: [
        ["Rosy", "This is my family!", "Đây là gia đình mình!"],
        ["Billy", "And this is my teddy bear!", "Còn đây là gấu bông của em!"]] },
      { image: img("story-2"), alt: "Tim points at an oil portrait of a grandma and a grandpa; Billy puts his teddy bear down on a bench", lines: [
        ["Tim", "Look! It’s a grandma and a grandpa.", "Nhìn kìa! Đó là một bà và một ông."],
        ["Grandma", "Like me and Grandpa!", "Giống bà với ông nhỉ!"]] },
      { image: img("story-3"), alt: "Billy looks around, worried: the bench is empty; Mom bends down to him", lines: [
        ["Billy", "Oh no! Where’s my teddy bear?", "Ôi không! Gấu bông của em đâu rồi?"],
        ["Mom", "Is it in your bag, Billy?", "Có phải ở trong túi của con không, Billy?"],
        ["Billy", "No, it isn’t!", "Không phải ạ!"]] },
      { image: img("story-4"), alt: "Rosy finds the teddy bear under a big portrait; Tim points; Billy hugs it, smiling", lines: [
        ["Rosy", "Look! Here’s a teddy bear.", "Nhìn kìa! Có một chú gấu bông ở đây."],
        ["Tim", "It’s Billy’s teddy bear!", "Đó là gấu bông của Billy!"],
        ["Billy", "Thank you, Rosy!", "Em cảm ơn chị Rosy!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 48) ---------- */
    {
      id: "1", title: "Billy’s teddy bear!", titleVi: "Gấu bông của Billy!", sub: "Meet the family in the Portrait Hall. Where’s Billy’s teddy bear?", subVi: "Gặp cả nhà trong phòng tranh chân dung. Gấu bông của Billy đâu rồi?",
      stop: img("story-1"), page: 48, cols: 3,
      words: [
        w("mom", "mẹ", "mom", "This is my mom.", "Đây là mẹ của mình.", { zoom: [50, 34, 2.3] }),
        w("dad", "bố", "dad", "This is my dad.", "Đây là bố của mình.", { zoom: [50, 30, 2.4] }),
        w("sister", "chị gái, em gái", "sister", "This is my sister, Rosy.", "Đây là chị gái của mình, Rosy.", { zoom: [46, 30, 2.4] }),
        w("brother", "anh trai, em trai", "brother", "This is my brother, Tim.", "Đây là anh trai của mình, Tim.", { zoom: [50, 28, 2.4] }),
        w("grandma", "bà", "grandma", "This is my grandma.", "Đây là bà của mình.", { zoom: [50, 30, 2.5] }),
        w("grandpa", "ông", "grandpa", "This is my grandpa.", "Đây là ông của mình.", { zoom: [52, 34, 2.5] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Show · Giới thiệu", title: "This is my mom.", titleVi: "Đây là mẹ của mình.", formula: "This is + my + family word.",
          arrows: [["mom", "my mom", "Người trong nhà mình → thêm my phía trước."], ["This is my mom.", "This is my dad.", "Giới thiệu người khác: chỉ đổi từ cuối."]],
          en: "Point and say who it is.", vi: "Chỉ vào tranh và nói đó là ai.", image: img("story-1"),
          examples: [["This is my family!", "Đây là gia đình mình!"], ["This is my grandma.", "Đây là bà của mình."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Where’s my teddy bear?", titleVi: "Gấu bông của em đâu rồi?", formula: "Where’s + my + thing?",
          arrows: [["Where is", "Where’s", "Viết ngắn: Where’s."], ["thing", "my teddy bear", "Đồ của mình: my + đồ vật."]],
          en: "Ask when you can’t find a thing.", vi: "Hỏi khi em không tìm thấy đồ.", image: img("story-3"),
          examples: [["Oh no! Where’s my teddy bear?", "Ôi không! Gấu bông của em đâu rồi?"], ["Is it in your bag? No, it isn’t!", "Có ở trong túi không? Không phải!"]] },
        { step: "Step 3 · Whose · Của ai", title: "It’s Billy’s teddy bear!", titleVi: "Đó là gấu bông của Billy!", formula: "It’s + name’s + thing.",
          arrows: [["Billy", "Billy’s", "Của ai: thêm ’s sau tên."], ["a teddy bear", "Billy’s teddy bear", "Có tên + ’s thì bỏ a."]],
          en: "Say whose it is with ’s.", vi: "Nói đồ của ai bằng ’s.", image: img("story-4"),
          examples: [["Look! Here’s a teddy bear.", "Nhìn kìa! Có một chú gấu bông ở đây."], ["It’s Billy’s teddy bear!", "Đó là gấu bông của Billy!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "This is …", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[key:my]", "của mình"], ["[plain:family]!", "gia đình"]], vi: "Đây là gia đình mình!" },
        { step: 1, images: [img("mom"), img("dad")], top: "my", line: "[who:This] [be:is] [key:my] [plain:mom].", line2: "[who:This] [be:is] [key:my] [plain:dad].", vi: "Đây là mẹ của mình. Đây là bố của mình." },
        { step: 2, image: img("story-3"), top: "Oh no!", build: [["[ask:Where’s]", "ở đâu"], ["[key:my]", "của em"], ["[plain:teddy bear]?", "gấu bông"]], vi: "Gấu bông của em đâu rồi?" },
        { step: 2, pair: ["Where’s", "Where is"], vi: "Where’s là cách viết ngắn của Where is.", say: "Where’s. Where is." },
        { step: 3, image: img("story-4"), top: "Whose?", build: [["[be:It’s]", "đó là"], ["[who:Billy|key:’s]", "của Billy"], ["[plain:teddy bear]!", "gấu bông"]], vi: "Đó là gấu bông của Billy!" },
        { step: 3, bad: "It’s Billy’s a teddy bear.", line: "[be:It’s] [who:Billy|key:’s] [plain:teddy bear].", vi: "Có Billy’s thì không dùng a." },
        { step: 1, image: img("grandpa"), ask: { q: "[ask:Who’s] [who:this]?", a: "[who:This] [be:is] [key:my] [plain:grandpa]." }, vi: "Đây là ai?", aVi: "Đây là ông của mình." },
      ] },
      story,
      oops: { wrong: "This is my a mom.", right: "This is my mom.", tip: "my and a never go together.", tipVi: "Có my thì không dùng a." },
    },

    /* ---------- Lesson 2 · Grammar (page 49) ---------- */
    {
      id: "2", title: "Grandpa’s hat", titleVi: "Chiếc mũ của ông", sub: "Lost things in the hall! Say whose they are: a name + ’s.", subVi: "Đồ bị bỏ quên trong phòng tranh! Nói đó là đồ của ai: tên + ’s.",
      stop: img("lost-things"), page: 49, cols: 3,
      words: [
        w("teddy bear", "gấu bông", "teddy-bear", "It’s Billy’s teddy bear.", "Đó là gấu bông của Billy.", { zoom: [50, 36, 2.2] }),
        w("hat", "cái mũ", "hat", "It’s Grandpa’s hat.", "Đó là mũ của ông.", { zoom: [50, 40, 2.2] }),
        w("bag", "cái túi", "bag", "It’s Mom’s bag.", "Đó là túi của mẹ.", { zoom: [50, 45, 2.2] }),
        w("book", "quyển sách", "book", "It’s Dad’s book.", "Đó là sách của bố.", { zoom: [50, 50, 2.2] }),
        w("doll", "búp bê", "doll", "It’s Rosy’s doll.", "Đó là búp bê của Rosy.", { zoom: [50, 30, 2.3] }),
        w("ball", "quả bóng", "ball", "It’s Tim’s ball.", "Đó là quả bóng của Tim.", { zoom: [50, 50, 2.1] }),
      ],
      grammar: { title: "name + ’s", titleVi: "tên + ’s: đồ của ai", steps: [
        { step: "Step 1 · ’s · Của ai", title: "Billy’s teddy bear", titleVi: "gấu bông của Billy", formula: "name + ’s + thing",
          arrows: [["Billy", "Billy’s", "Thêm ’s sau tên để nói đồ của ai."], ["Billy’s + teddy bear", "Billy’s teddy bear", "Tên + ’s đứng trước đồ vật."], ["Mom", "Mom’s bag", "Mom, Dad, Grandma cũng thêm ’s."]],
          en: "Add ’s to the name. The thing comes after.", vi: "Thêm ’s vào sau tên người. Đồ vật đứng sau.", images: [img("billy"), img("teddy-bear")],
          examples: [["Billy’s teddy bear", "gấu bông của Billy"], ["Mom’s bag", "túi của mẹ"], ["Grandpa’s hat", "mũ của ông"]] },
        { step: "Step 2 · It’s · Đó là", title: "It’s Grandpa’s hat.", titleVi: "Đó là mũ của ông.", formula: "It’s + name’s + thing.",
          arrows: [["It is", "It’s", "Viết ngắn: It’s."], ["It’s a hat.", "It’s Grandpa’s hat.", "Biết của ai: thay a bằng tên + ’s."]],
          en: "Say whose it is.", vi: "Nói đó là đồ của ai.", images: [img("grandpa"), img("hat")],
          examples: [["It’s Grandpa’s hat.", "Đó là mũ của ông."], ["It’s Tim’s ball.", "Đó là quả bóng của Tim."]] },
        { step: "Step 3 · This is · Đây là", title: "This is Rosy’s doll.", titleVi: "Đây là búp bê của Rosy.", formula: "This is + name’s + thing.",
          arrows: [["This is a doll.", "This is Rosy’s doll.", "Biết chủ: a → Rosy’s."], ["Rosy’s a doll", "Rosy’s doll", "Có ’s thì bỏ a."]], fix: [1],
          en: "No a after the name with ’s.", vi: "Sau tên có ’s thì không dùng a.", images: [img("sister"), img("doll")],
          examples: [["This is Rosy’s doll.", "Đây là búp bê của Rosy."], ["This is Dad’s book.", "Đây là sách của bố."]] },
      ], slides: [
        { step: 1, images: [img("billy"), img("teddy-bear")], top: "’s", build: [["[who:Billy|key:’s]", "của Billy"], ["[plain:teddy bear]", "gấu bông"]], vi: "gấu bông của Billy" },
        { step: 1, images: [img("mom"), img("bag")], top: "Mom’s", line: "[who:Mom|key:’s] [plain:bag]", vi: "túi của mẹ" },
        { step: 1, images: [img("grandpa"), img("hat")], top: "Grandpa’s", line: "[who:Grandpa|key:’s] [plain:hat]", vi: "mũ của ông" },
        { step: 2, image: img("hat"), top: "It’s …", build: [["[be:It’s]", "đó là"], ["[who:Grandpa|key:’s]", "của ông"], ["[plain:hat].", "cái mũ"]], vi: "Đó là mũ của ông." },
        { step: 2, pair: ["It’s a hat.", "It’s Grandpa’s hat."], mark: "→", vi: "Một cái mũ → mũ của ông.", say: "It’s a hat. It’s Grandpa’s hat." },
        { step: 2, image: img("ball"), top: "Tim’s", line: "[be:It’s] [who:Tim|key:’s] [plain:ball].", vi: "Đó là quả bóng của Tim." },
        { step: 3, image: img("doll"), top: "This is …", build: [["[be:This is]", "đây là"], ["[who:Rosy|key:’s]", "của Rosy"], ["[plain:doll].", "búp bê"]], vi: "Đây là búp bê của Rosy." },
        { step: 3, bad: "This is Rosy’s a doll.", line: "[be:This is] [who:Rosy|key:’s] [plain:doll].", vi: "Có Rosy’s thì bỏ a." },
        { step: 3, bad: "This is Dad book.", line: "[be:This is] [who:Dad|key:’s] [plain:book].", vi: "Nhớ thêm ’s: Dad’s book." },
        { step: 2, image: img("bag"), ask: { q: "[who:Mom] + [plain:bag]", a: "[be:It’s] [who:Mom|key:’s] [plain:bag]." }, vi: "Mẹ + cái túi: em nói thế nào?", aVi: "Đó là túi của mẹ." },
        { step: 3, image: img("book"), ask: { q: "[who:Dad] + [plain:book]", a: "[be:This is] [who:Dad|key:’s] [plain:book]." }, vi: "Bố + quyển sách: em nói thế nào?", aVi: "Đây là sách của bố." },
      ] },
      builder: {
        how: "Pick a thing and a person, then tap the line to hear it.", howVi: "Chọn một đồ vật và một người, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a thing", labelVi: "Chọn đồ vật", options: THINGS.slice(0, 6).map(([label, , pic]) => ({ label, image: img(pic) })) },
          { label: "Whose is it?", labelVi: "Của ai?", options: FAMILY.map((label) => ({ label, image: img(PEOPLE[label][2]) })) },
        ],
        rows: THINGS.slice(0, 6).flatMap(([thing, tv, pic], i) => FAMILY.map((who, j) => ({
          pick: [i, j], q: `[be:It’s] [who:${who}|key:’s] [plain:${thing}].`, qVi: `Đó là ${tv} ${PEOPLE[who][1]}.`, image: img(pic), tag: PEOPLE[who][0],
        }))),
        legend: [["be", "It’s"], ["who", "the person"], ["key", "’s = của"], ["plain", "the thing"]],
        askLabel: "Say", askLabelVi: "Nói",
      },
      oops: { wrong: "It’s Grandpa hat.", right: "It’s Grandpa’s hat.", tip: "Whose? Add ’s to the name.", tipVi: "Của ai? Thêm ’s sau tên." },
    },

    /* ---------- Lesson 3 · Song and words (page 50) ---------- */
    {
      id: "3", title: "In my family", titleVi: "Trong gia đình mình", sub: "Meet Aunt Jenny, Uncle Joe and cousin Ella, and sing the family song.", subVi: "Gặp dì Jenny, chú Joe và em họ Ella, và hát bài hát về gia đình.",
      stop: img("family"), page: 50, cols: 4,
      words: [
        w("aunt", "cô, dì", "aunt", "This is my aunt, Aunt Jenny.", "Đây là dì của mình, dì Jenny.", { zoom: [50, 30, 2.4] }),
        w("uncle", "chú, bác, cậu", "uncle", "This is my uncle, Uncle Joe.", "Đây là chú của mình, chú Joe.", { zoom: [50, 30, 2.4] }),
        w("cousin", "anh chị em họ", "cousin", "This is my cousin, Ella.", "Đây là em họ của mình, Ella.", { zoom: [48, 32, 2.4] }),
        w("family", "gia đình", "family", "I love my family.", "Mình yêu gia đình của mình.", { scene: true }),
      ],
      song: {
        title: "In my family", titleVi: "Trong gia đình mình", page: 50, image: img("song"),
        note: "Play the song from the Student Book (page 50). Its words are in the book; this page does not copy them.", noteVi: "Mở bài hát trong sách học sinh (trang 50). Lời bài hát có trong sách.",
        listenFor: ["family", "aunt", "uncle", "cousin"],
        /* our own short family chant, said after the song (not the book's words) */
        chant: { title: "Who’s in my family?", titleVi: "Gia đình mình có ai?", source: "Our own chant with the lesson’s words (not the book’s song).", sourceVi: "Bài vè tự viết với các từ của bài (không phải lời bài hát trong sách).",
          lines: [["My mom, my dad,", "Mẹ của mình, bố của mình,", "mom"], ["My grandma and grandpa, too!", "Cả bà và ông nữa!", "grandma"],
            ["My aunt, my uncle,", "Dì của mình, chú của mình,", "aunt"], ["My cousin, Ella, too!", "Cả em họ Ella nữa!", "cousin"],
            ["My brother, my sister,", "Anh trai, chị gái của mình,", "brother"], ["I love my family. Yes, I do!", "Mình yêu gia đình mình. Thật đấy!", "family"]] },
      },
      grammar: { title: "This is my aunt.", titleVi: "Đây là dì của mình.", steps: [
        { step: "Step 1 · my · Của mình", title: "This is my aunt.", titleVi: "Đây là dì của mình.", formula: "This is + my + family word.",
          arrows: [["aunt", "my aunt", "Người trong nhà mình → thêm my."], ["This is my mom.", "This is my aunt.", "Đổi người: chỉ đổi từ cuối."]],
          en: "Show the family portrait and say who it is.", vi: "Chỉ vào tranh gia đình và nói đó là ai.", image: img("family"),
          examples: [["This is my aunt.", "Đây là dì của mình."], ["This is my uncle.", "Đây là chú của mình."], ["This is my cousin.", "Đây là em họ của mình."]] },
        { step: "Step 2 · He’s / She’s · Anh ấy / Cô ấy", title: "She’s my cousin.", titleVi: "Bạn ấy là em họ của mình.", formula: "He’s / She’s + my + family word.",
          arrows: [["Uncle Joe", "He’s my uncle.", "Con trai, đàn ông → He’s."], ["Aunt Jenny", "She’s my aunt.", "Con gái, phụ nữ → She’s."], ["She is", "She’s", "Viết ngắn: She’s, He’s."]],
          en: "A boy or a man: he. A girl or a woman: she.", vi: "Con trai, đàn ông: he. Con gái, phụ nữ: she.", images: [img("uncle"), img("aunt"), img("cousin")],
          examples: [["He’s my uncle.", "Chú ấy là chú của mình."], ["She’s my aunt.", "Cô ấy là dì của mình."], ["She’s my cousin, Ella.", "Bạn ấy là em họ của mình, Ella."]] },
      ], slides: [
        { step: 1, image: img("aunt"), top: "my aunt", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[key:my]", "của mình"], ["[plain:aunt].", "dì"]], vi: "Đây là dì của mình." },
        { step: 1, image: img("uncle"), top: "my uncle", line: "[who:This] [be:is] [key:my] [plain:uncle].", vi: "Đây là chú của mình." },
        { step: 1, image: img("cousin"), top: "my cousin", line: "[who:This] [be:is] [key:my] [plain:cousin], [plain:Ella].", vi: "Đây là em họ của mình, Ella." },
        { step: 2, images: [img("uncle"), img("aunt")], top: "he or she", line: "[who:He’s] [key:my] [plain:uncle].", line2: "[who:She’s] [key:my] [plain:aunt].", vi: "Chú ấy là chú của mình. Cô ấy là dì của mình." },
        { step: 2, pair: ["She’s", "She is"], vi: "She’s là cách viết ngắn của She is.", say: "She’s. She is." },
        { step: 2, bad: "She’s my uncle.", line: "[who:He’s] [key:my] [plain:uncle].", vi: "Chú Joe là đàn ông → He’s." },
        { step: 2, image: img("cousin"), ask: { q: "[ask:Who’s] [who:this]?", a: "[who:She’s] [key:my] [plain:cousin]." }, vi: "Đây là ai?", aVi: "Bạn ấy là em họ của mình." },
        { step: 1, image: img("uncle"), ask: { q: "[ask:Who’s] [who:this]?", a: "[who:This] [be:is] [key:my] [plain:uncle]." }, vi: "Đây là ai?", aVi: "Đây là chú của mình." },
      ] },
      oops: { wrong: "He’s my aunt.", right: "She’s my aunt.", tip: "An aunt is a woman: she.", tipVi: "Dì là phụ nữ nên dùng she." },
    },

    /* ---------- Lesson 4 · Phonics V–Z (page 51) ---------- */
    {
      id: "4", title: "Van, window, box", titleVi: "Âm v, w, x, y, z", sub: "The letters v, w, x, y and z. Listen: x is at the end of box.", subVi: "Các chữ v, w, x, y và z. Nghe nhé: x nằm ở cuối từ box.",
      stop: img("chant"), page: 51, cols: 3,
      words: [
        w("van", "xe tải nhỏ", "van", "v, v, van!", "v, v, xe tải nhỏ!"),
        w("window", "cửa sổ", "window", "w, w, window!", "w, w, cửa sổ!"),
        w("box", "cái hộp", "box", "x, x, box!", "x, x, cái hộp!"),
        w("yo-yo", "cái yo-yo", "yo-yo", "y, y, yo-yo!", "y, y, yo-yo!"),
        w("zebra", "ngựa vằn", "zebra", "z, z, zebra!", "z, z, ngựa vằn!"),
      ],
      chant: {
        title: "A fox in a box", titleVi: "Chú cáo trong hộp", image: img("chant"),
        lines: [["A van, a van,", "Một chiếc xe tải nhỏ,"], ["A red van!", "Một chiếc xe tải nhỏ màu đỏ!"], ["A window, a window,", "Một ô cửa sổ,"], ["A big window!", "Một ô cửa sổ to!"],
          ["A box, a box,", "Một cái hộp,"], ["A fox in a box!", "Một chú cáo trong hộp!"], ["A yo-yo, a zebra,", "Một cái yo-yo, một chú ngựa vằn,"], ["Zip, zip, zoom!", "Vèo, vèo, vù!"]],
        find: "Read the chant again. Tap every word with v, w, x, y or z.", findVi: "Đọc lại bài vè. Chạm vào mọi từ có v, w, x, y hoặc z.",
        note: "Our own chant with the lesson’s V–Z words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các từ V–Z của bài.",
      },
      sort: {
        title: "Where is the letter?", titleVi: "Chữ cái nằm ở đâu?", how: "Tap a word, then tap where its letter is: at the start or at the end.", howVi: "Chạm vào một từ, rồi chọn chữ cái ở đầu từ hay ở cuối từ.",
        bins: [["at the start", "ở đầu từ"], ["at the end", "ở cuối từ"]],
        items: [["van", "van", 0], ["window", "window", 0], ["box", "box", 1], ["yo-yo", "yo-yo", 0], ["zebra", "zebra", 0], ["fox", "fox", 1]],
      },
      grammar: { title: "The letters v, w, x, y, z", titleVi: "Các chữ v, w, x, y, z", steps: [
        { step: "Step 1 · v and w · v và w", title: "v: van, w: window", titleVi: "v trong van, w trong window", formula: "v + an → van\nw + indow → window",
          arrows: [["_an", "van", "v: răng trên chạm môi dưới, rung: vvv."], ["_indow", "window", "w: tròn môi như thổi nến: w-w."]],
          en: "v buzzes on your lip. w makes your mouth round.", vi: "v rung ở môi dưới. w làm miệng tròn lại.", images: [img("van"), img("window")],
          examples: [["van, van, a red van", "xe tải nhỏ, một chiếc xe tải nhỏ màu đỏ"], ["window, a big window", "cửa sổ, một ô cửa sổ to"]] },
        { step: "Step 2 · x at the end · x ở cuối", title: "x: box, fox", titleVi: "x ở cuối box, fox", formula: "bo + x → box",
          arrows: [["bo_", "box", "x đứng ở cuối từ, đọc /ks/."], ["fo_", "fox", "fox cũng kết thúc bằng x."]],
          en: "Listen for x at the end: bo-x.", vi: "Nghe âm x ở cuối từ: bo-x.", images: [img("box"), img("fox")],
          examples: [["box, fox", "cái hộp, con cáo"], ["A fox in a box!", "Một chú cáo trong hộp!"]] },
        { step: "Step 3 · y and z · y và z", title: "y: yo-yo, z: zebra", titleVi: "y trong yo-yo, z trong zebra", formula: "y + o → yo-yo\nz + ebra → zebra",
          arrows: [["_o-_o", "yo-yo", "y đọc lướt nhẹ: yơ."], ["_ebra", "zebra", "z kêu zzz như con ong."]],
          en: "y says yuh. z buzzes like a bee: zzz.", vi: "y đọc lướt: yơ. z kêu như con ong: zzz.", images: [img("yo-yo"), img("zebra")],
          examples: [["yo-yo, zebra", "cái yo-yo, ngựa vằn"], ["Zip, zip, zoom!", "Vèo, vèo, vù!"]] },
      ], slides: [
        { step: 1, image: img("van"), top: "v", build: [["[key:v]", "âm v"], ["[key:v|plain:an]", "van"]], vi: "v-an: van, xe tải nhỏ." },
        { step: 1, image: img("window"), top: "w", build: [["[key:w]", "âm w"], ["[key:w|plain:indow]", "window"]], vi: "w-indow: window, cửa sổ." },
        { step: 2, image: img("box"), top: "x at the end", line: "[plain:bo|key:x]", vi: "x ở cuối từ box." },
        { step: 2, image: img("fox"), top: "x at the end", line: "[plain:fo|key:x]", vi: "x ở cuối từ fox." },
        { step: 2, images: [img("box"), img("fox")], top: "fox, box", line: "[plain:A] [plain:fo|key:x] [plain:in a] [plain:bo|key:x]!", vi: "Một chú cáo trong hộp!" },
        { step: 3, image: img("yo-yo"), top: "y", line: "[key:y|plain:o]-[key:y|plain:o]", vi: "yo-yo: hai chữ y.", say: "yo-yo" },
        { step: 3, image: img("zebra"), top: "z", build: [["[key:z]", "âm z"], ["[key:z|plain:ebra]", "zebra"]], vi: "z-ebra: zebra, ngựa vằn." },
        { step: 1, image: img("van"), ask: { q: "[plain:_ an]", a: "[key:v|plain:an]" }, vi: "Thêm chữ nào để thành xe tải nhỏ?", aVi: "van: xe tải nhỏ." },
        { step: 2, image: img("box"), ask: { q: "[plain:bo _]", a: "[plain:bo|key:x]" }, vi: "Chữ nào ở cuối từ cái hộp?", aVi: "box: cái hộp." },
        { step: 3, image: img("zebra"), ask: { q: "[plain:_ ebra]", a: "[key:z|plain:ebra]" }, vi: "Thêm chữ nào để thành ngựa vằn?", aVi: "zebra: ngựa vằn." },
      ] },
      oops: { right: "box, fox: x at the end", rightVi: "box, fox: x ở cuối từ", tip: "Most words start with their letter, but x likes the end: box.", tipVi: "Nhiều từ bắt đầu bằng chữ của nó, nhưng x thường ở cuối từ: box." },
    },

    /* ---------- Lesson 5 · Reading (page 52) ---------- */
    {
      id: "5", title: "Beth’s family day", titleVi: "Ngày vui của gia đình Beth", sub: "Read Beth’s picture story. Where’s Grandpa’s hat?", subVi: "Đọc truyện tranh của Beth. Mũ của ông đâu rồi?",
      stop: img("beth-3"), page: 52, cols: 4,
      words: [
        w("park", "công viên", "park", "We’re at the park.", "Chúng mình đang ở công viên.", { scene: true }),
        w("picnic", "buổi dã ngoại", "picnic", "We have a picnic.", "Chúng mình đi dã ngoại.", { zoom: [50, 55, 2.2] }),
        w("wind", "gió", "wind", "Oh no! The wind!", "Ôi không! Gió kìa!", { zoom: [42, 40, 2.0] }),
        w("tree", "cái cây", "tree", "It’s in the tree!", "Nó ở trên cây!", { zoom: [50, 32, 2.2] }),
      ],
      reading: {
        title: "Beth’s family day", titleVi: "Ngày vui của gia đình Beth", source: "Lesson 5 reading: our own picture story with the unit’s words (the book’s text is not copied here).",
        topic: "What can happen at the park?", topicVi: "Ở công viên có thể xảy ra chuyện gì?",
        parts: [
          { image: img("beth-1"), en: "Hi, I’m Beth. This is my family. We’re at the park. We have a picnic.", vi: "Chào các bạn, mình là Beth. Đây là gia đình mình. Chúng mình đang ở công viên. Chúng mình đi dã ngoại.",
            find: "Where are they?", findVi: "Cả nhà đang ở đâu?", key: "at the park" },
          { image: img("beth-2"), en: "This is my grandpa. This is Grandpa’s hat. It’s a big blue hat.", vi: "Đây là ông của mình. Đây là mũ của ông. Đó là một chiếc mũ to màu xanh dương.",
            find: "Whose hat is it?", findVi: "Chiếc mũ là của ai?", key: "Grandpa’s hat" },
          { image: img("beth-3"), en: "Oh no! The wind! Where’s Grandpa’s hat? It’s in the tree!", vi: "Ôi không! Gió kìa! Mũ của ông đâu rồi? Nó ở trên cây!",
            find: "Where’s the hat?", findVi: "Chiếc mũ ở đâu?", key: "in the tree" },
          { image: img("beth-4"), en: "This is my cousin, Leo. He’s tall. “Here’s your hat, Grandpa!” Grandpa is happy.", vi: "Đây là anh họ của mình, Leo. Anh ấy cao. “Mũ của ông đây ạ!” Ông rất vui.",
            find: "Who gets the hat?", findVi: "Ai lấy được chiếc mũ?", key: "my cousin, Leo" },
        ],
        /* before reading: what will the story say? [idea, Vietnamese, picture, the sentence that says so ("" = the text doesn't)] */
        ideas: [["a picnic", "buổi dã ngoại", img("picnic"), "We have a picnic."], ["a zebra", "ngựa vằn", img("zebra"), ""], ["a hat", "cái mũ", img("hat"), "This is Grandpa’s hat."],
          ["the wind", "gió", img("wind"), "Oh no! The wind!"], ["a van", "xe tải nhỏ", img("van"), ""], ["a tree", "cái cây", img("tree"), "It’s in the tree!"]],
      },
      grammar: { title: "Beth’s grandpa, Grandpa’s hat", titleVi: "Ông của Beth, mũ của ông", steps: [
        { step: "Step 1 · People · Người", title: "Beth’s grandpa", titleVi: "ông của Beth", formula: "name’s + family word",
          arrows: [["Beth + grandpa", "Beth’s grandpa", "Ông của Beth: Beth’s grandpa."], ["Beth + cousin", "Beth’s cousin", "’s cũng dùng cho người trong nhà."]],
          en: "’s works for people, too.", vi: "’s cũng dùng để nói người thân của ai.", image: img("beth-1"),
          examples: [["Leo is Beth’s cousin.", "Leo là anh họ của Beth."], ["This is Beth’s grandpa.", "Đây là ông của Beth."]] },
        { step: "Step 2 · Where · Ở đâu", title: "Where’s Grandpa’s hat?", titleVi: "Mũ của ông đâu rồi?", formula: "Where’s + name’s + thing? → It’s + in / on / under + the + place.",
          arrows: [["Where’s the hat?", "Where’s Grandpa’s hat?", "Nói rõ của ai: the → Grandpa’s."], ["Where’s Grandpa’s hat?", "It’s in the tree!", "Trả lời bằng It’s + in / on / under."]],
          en: "Ask where it is. Answer with in, on or under.", vi: "Hỏi đồ ở đâu. Trả lời bằng in, on hoặc under.", image: img("beth-3"),
          examples: [["Where’s Grandpa’s hat? It’s in the tree!", "Mũ của ông đâu rồi? Nó ở trên cây!"], ["Here’s your hat, Grandpa!", "Mũ của ông đây ạ!"]] },
      ], slides: [
        { step: 1, image: img("beth-2"), top: "Beth’s grandpa", build: [["[who:Beth|key:’s]", "của Beth"], ["[plain:grandpa]", "ông"]], vi: "ông của Beth" },
        { step: 1, image: img("beth-4"), top: "Beth’s cousin", line: "[who:Leo] [be:is] [who:Beth|key:’s] [plain:cousin].", vi: "Leo là anh họ của Beth." },
        { step: 2, image: img("beth-3"), top: "Where?", build: [["[ask:Where’s]", "ở đâu"], ["[who:Grandpa|key:’s]", "của ông"], ["[plain:hat]?", "cái mũ"]], vi: "Mũ của ông đâu rồi?" },
        { step: 2, image: img("tree"), top: "In the tree!", line: "[be:It’s] [key:in] [plain:the tree]!", vi: "Nó ở trên cây!" },
        { step: 2, bad: "Where’s Grandpa hat?", line: "[ask:Where’s] [who:Grandpa|key:’s] [plain:hat]?", vi: "Nhớ ’s: Grandpa’s hat." },
        { step: 2, image: img("beth-4"), ask: { q: "[ask:Where’s] [who:Grandpa|key:’s] [plain:hat] [plain:now]?", a: "[be:It’s] [key:on] [who:Grandpa|key:’s] [plain:head]!" }, vi: "Bây giờ mũ của ông ở đâu?", aVi: "Nó ở trên đầu ông!" },
        { step: 1, image: img("beth-4"), ask: { q: "[ask:Who’s] [who:Leo]?", a: "[who:He’s] [who:Beth|key:’s] [plain:cousin]." }, vi: "Leo là ai?", aVi: "Anh ấy là anh họ của Beth." },
      ] },
      oops: { wrong: "Where’s Grandpa hat?", right: "Where’s Grandpa’s hat?", tip: "Whose hat? Grandpa’s: add ’s.", tipVi: "Mũ của ai? Của ông: thêm ’s." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 53) ---------- */
    {
      id: "6", title: "Who’s this?", titleVi: "Đây là ai?", sub: "Listen to Rosy’s photo album, ask Who’s this? and choose ? or .", subVi: "Nghe Rosy kể về album ảnh, hỏi Who’s this? và chọn dấu ? hay dấu .",
      stop: img("album"), page: 53, cols: 4,
      words: [
        w("photo", "bức ảnh", "photo", "It’s Grandma’s photo.", "Đó là bức ảnh của bà.", { zoom: [50, 45, 2.2] }),
        w("car", "ô tô", "car", "It’s Dad’s car.", "Đó là ô tô của bố.", { zoom: [50, 52, 2.0] }),
        w("bike", "xe đạp", "bike", "It’s Ella’s bike.", "Đó là xe đạp của Ella.", { zoom: [50, 50, 2.0] }),
        w("guitar", "đàn ghi-ta", "guitar", "It’s Aunt Jenny’s guitar.", "Đó là đàn ghi-ta của dì Jenny.", { zoom: [50, 40, 2.2] }),
      ],
      listen: {
        title: "Rosy’s photo album", titleVi: "Album ảnh của Rosy", image: img("album"),
        how: "Tap a photo to hear Rosy. Then tap the person.", howVi: "Chạm vào ảnh để nghe Rosy kể. Rồi chạm vào đúng người.",
        /* [who, portrait, the thing, the line heard] */
        items: [
          ["uncle", "uncle", "van", "Who’s this? This is my uncle. It’s Uncle Joe’s van."],
          ["aunt", "aunt", "guitar", "Who’s this? This is my aunt. It’s Aunt Jenny’s guitar."],
          ["cousin", "cousin", "bike", "Who’s this? This is my cousin, Ella. It’s Ella’s bike."],
          ["grandma", "grandma", "photo", "Who’s this? This is my grandma. It’s Grandma’s photo."],
          ["dad", "dad", "car", "Who’s this? This is my dad. It’s Dad’s car."],
        ],
        note: "Our own listening lines with the unit’s words (the book’s recording is not copied here).", noteVi: "Lời nghe tự viết với các từ của bài.",
      },
      writing: {
        title: "? or .", titleVi: "Dấu hỏi hay dấu chấm?", how: "Tap a line, then tap ? or .", howVi: "Chạm vào một câu, rồi chọn dấu ? hoặc dấu .",
        bins: [["?", "dấu chấm hỏi: câu hỏi"], [".", "dấu chấm: câu kể"]],
        items: [["Who’s this", "album", 0], ["This is my uncle", "uncle", 1], ["Is this Ella’s bike", "bike", 0], ["It’s Dad’s car", "car", 1], ["Where’s Grandpa’s hat", "hat", 0], ["This is my cousin", "cousin", 1]],
        /* then the child's own sentence about a family belonging (Workbook writing: My family’s belongings) */
        frame: { title: "My family’s things", titleVi: "Đồ của gia đình mình", who: ["mom", "dad", "grandma", "grandpa", "aunt", "uncle", "cousin"], what: ["bag", "car", "hat", "guitar", "bike", "photo", "book"] },
      },
      speak: { cue: "Who’s this?", cueVi: "Đây là ai?", reply: "This is my aunt. It’s Aunt Jenny’s guitar.", replyVi: "Đây là dì của mình. Đó là đàn ghi-ta của dì Jenny." },
      grammar: { title: "Who’s this?", titleVi: "Đây là ai?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Who’s this?", titleVi: "Đây là ai?", formula: "Who’s + this? → This is + my + family word.",
          arrows: [["Who is", "Who’s", "Viết ngắn: Who’s."], ["Who’s this?", "This is my uncle.", "Trả lời bằng This is my + người."]],
          en: "Point at a photo and ask.", vi: "Chỉ vào ảnh và hỏi.", image: img("album"),
          examples: [["Who’s this?", "Đây là ai?"], ["This is my uncle.", "Đây là chú của mình."]] },
        { step: "Step 2 · ? or . · Hỏi hay kể", title: "Who’s this? / This is my aunt.", titleVi: "Câu hỏi có dấu ?, câu kể có dấu .", formula: "question + ? → sentence + .",
          arrows: [["Who’s this", "Who’s this?", "Câu hỏi → dấu chấm hỏi ?"], ["This is my aunt", "This is my aunt.", "Câu kể → dấu chấm ."]],
          en: "A question ends with ?. A sentence ends with .", vi: "Câu hỏi kết thúc bằng dấu ?. Câu kể kết thúc bằng dấu .", images: [img("album"), img("aunt")],
          examples: [["Is this Ella’s bike?", "Đây có phải xe đạp của Ella không?"], ["It’s Dad’s car.", "Đó là ô tô của bố."]] },
        { step: "Step 3 · My family’s things · Đồ của nhà mình", title: "This is my dad’s car.", titleVi: "Đây là ô tô của bố mình.", formula: "This is + my + family word + ’s + thing.",
          arrows: [["my dad + car", "my dad’s car", "Ô tô của bố mình: my dad’s car."], ["my aunt + guitar", "my aunt’s guitar", "Đàn của dì mình: my aunt’s guitar."]],
          en: "Write about your family’s things.", vi: "Viết về đồ của người trong nhà em.", images: [img("dad"), img("car")],
          examples: [["This is my dad’s car.", "Đây là ô tô của bố mình."], ["This is my grandma’s photo.", "Đây là bức ảnh của bà mình."]] },
      ], slides: [
        { step: 1, image: img("album"), top: "Ask", build: [["[ask:Who’s]", "ai"], ["[who:this]?", "đây"]], vi: "Đây là ai?" },
        { step: 1, pair: ["Who’s", "Who is"], vi: "Who’s là cách viết ngắn của Who is.", say: "Who’s. Who is." },
        { step: 1, image: img("uncle"), top: "Answer", line: "[who:This] [be:is] [key:my] [plain:uncle].", vi: "Đây là chú của mình." },
        { step: 2, images: [img("album"), img("aunt")], top: "? or .", line: "[ask:Who’s] [who:this]?", line2: "[who:This] [be:is] [key:my] [plain:aunt].", vi: "Câu hỏi: dấu ?. Câu kể: dấu ." },
        { step: 2, bad: "Who’s this.", line: "[ask:Who’s] [who:this]?", vi: "Câu hỏi phải có dấu ?" },
        { step: 3, image: img("car"), top: "my dad’s car", build: [["[be:This is]", "đây là"], ["[key:my]", "của mình"], ["[who:dad|key:’s]", "của bố"], ["[plain:car].", "ô tô"]], vi: "Đây là ô tô của bố mình." },
        { step: 3, image: img("guitar"), top: "my aunt’s guitar", line: "[be:This is] [key:my] [who:aunt|key:’s] [plain:guitar].", vi: "Đây là đàn ghi-ta của dì mình." },
        { step: 1, image: img("cousin"), ask: { q: "[ask:Who’s] [who:this]?", a: "[who:This] [be:is] [key:my] [plain:cousin], [plain:Ella]." }, vi: "Đây là ai?", aVi: "Đây là em họ của mình, Ella." },
        { step: 2, image: img("bike"), ask: { q: "[be:Is] [who:this] [who:Ella|key:’s] [plain:bike] …", a: "[be:Is] [who:this] [who:Ella|key:’s] [plain:bike]?" }, vi: "Dấu ? hay dấu .?", aVi: "Câu hỏi → dấu ?" },
      ] },
      oops: { wrong: "Who’s this.", right: "Who’s this?", tip: "A question ends with a question mark.", tipVi: "Câu hỏi kết thúc bằng dấu chấm hỏi." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "mom", options: ["mom", "dad", "grandpa"], image: "assets/img/mom.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "dad", options: ["grandma", "dad", "sister"], image: "assets/img/dad.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "sister", options: ["sister", "brother", "mom"], image: "assets/img/sister.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "brother", options: ["grandpa", "sister", "brother"], image: "assets/img/brother.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "grandma", options: ["grandma", "mom", "sister"], image: "assets/img/grandma.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Who’s this?", answer: "grandpa", options: ["dad", "grandpa", "brother"], image: "assets/img/grandpa.webp" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Billy has a teddy bear.", passage: "Rosy: This is my family! Billy: And this is my teddy bear!", answer: "True", image: "assets/img/story-1.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: The teddy bear is in Billy’s bag.", passage: "Billy: Oh no! Where’s my teddy bear? Mom: Is it in your bag, Billy? Billy: No, it isn’t!", answer: "False", image: "assets/img/story-3.webp", hint: "Billy says: No, it isn’t!" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Billy lose?", passage: "Billy: Oh no! Where’s my teddy bear? Mom: Is it in your bag, Billy? Billy: No, it isn’t!", answer: "his teddy bear", options: ["his teddy bear", "his bag", "his hat"], image: "assets/img/story-3.webp", hint: "Oh no! Where’s my …?" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Whose teddy bear is it?", passage: "Rosy: Look! Here’s a teddy bear. Tim: It’s Billy’s teddy bear! Billy: Thank you, Rosy!", answer: "Billy’s", options: ["Billy’s", "Tim’s", "Rosy’s"], image: "assets/img/story-4.webp", hint: "Read what Tim says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Who finds the teddy bear?", passage: "Rosy: Look! Here’s a teddy bear. Tim: It’s Billy’s teddy bear! Billy: Thank you, Rosy!", answer: "Rosy", options: ["Rosy", "Mom", "Grandpa"], image: "assets/img/story-4.webp" },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "Rosy: This is ___ family!", answer: "my", options: ["my", "a", "is"], image: "assets/img/story-1.webp" },
    { id: "l1-13", lesson: "1", mode: "tf", prompt: "True or False: Grandma is a woman.", answer: "True", image: "assets/img/grandma.webp" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "This is my grandma.", words: ["This", "is", "my", "grandma."] },
    { id: "l1-15", lesson: "1", mode: "blank", prompt: "Here’s your teddy bear! Billy: Thank ___!", answer: "you", image: "assets/img/teddy-bear.webp", accept: ["you"], hint: "Thank ___!" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "teddy bear", options: ["teddy bear", "doll", "ball"], image: "assets/img/teddy-bear.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "hat", options: ["bag", "hat", "book"], image: "assets/img/hat.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "bag", options: ["bag", "ball", "hat"], image: "assets/img/bag.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "doll", options: ["teddy bear", "book", "doll"], image: "assets/img/doll.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "It’s ___ hat. (ông)", answer: "Grandpa’s", options: ["Grandpa’s", "Grandpa", "Grandma’s"], image: "assets/img/hat.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "It’s ___ bag. (mẹ)", answer: "Mom’s", options: ["Mom’s", "Mom", "Dad’s"], image: "assets/img/bag.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "It’s Tim’s ___. (quả bóng)", answer: "ball", options: ["ball", "doll", "book"], image: "assets/img/ball.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "This is Rosy’s doll.", options: ["This is Rosy’s doll.", "This is Rosy doll.", "This is doll Rosy’s."], image: "assets/img/doll.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "It’s Dad’s book.", options: ["It’s Dad’s book.", "It’s Dad book.", "It’s a Dad’s book."], image: "assets/img/book.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Whose hat is it?", answer: "It’s Grandpa’s hat.", options: ["It’s Grandpa’s hat.", "It’s Grandpa hat.", "It’s hat Grandpa’s."], image: "assets/img/hat.webp", hint: "Add ’s to the name." },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "The bag is for Mom. It’s ___ bag.", answer: "Mom’s", options: ["Mom’s", "Mom", "Moms"], image: "assets/img/bag.webp", hint: "Add ’s." },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "It’s ___ bag. (Mom + ’s)", answer: "Mom’s", accept: ["Mom’s", "Mom's", "Moms"], image: "assets/img/bag.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "It’s Billy’s teddy bear.", words: ["It’s", "Billy’s", "teddy", "bear."] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "This is Tim’s ball.", words: ["This", "is", "Tim’s", "ball."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "Who’s this?", answer: "aunt", options: ["aunt", "uncle", "cousin"], image: "assets/img/aunt.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Who’s this?", answer: "uncle", options: ["cousin", "uncle", "grandpa"], image: "assets/img/uncle.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Who’s this?", answer: "cousin", options: ["aunt", "sister", "cousin"], image: "assets/img/cousin.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Who is Ella?", passage: "My mom, my dad, my grandma and grandpa, too! My aunt, my uncle, my cousin, Ella, too! My brother, my sister, I love my family. Yes, I do!", answer: "my cousin", options: ["my cousin", "my sister", "my aunt"], hint: "Find the name Ella." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "Who’s this? (Uncle Joe) ___ my uncle.", answer: "He’s", options: ["He’s", "She’s", "It’s"], image: "assets/img/uncle.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Who’s this? (Aunt Jenny) ___ my aunt.", answer: "She’s", options: ["She’s", "He’s", "It’s"], image: "assets/img/aunt.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Who’s this? (Ella) She’s my ___.", answer: "cousin", options: ["cousin", "uncle", "brother"], image: "assets/img/cousin.webp" },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: An uncle is a man.", answer: "True", image: "assets/img/uncle.webp" },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: An aunt is a man.", answer: "False", image: "assets/img/aunt.webp", hint: "An aunt is a woman: she." },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Who is your mom’s brother?", answer: "my uncle", options: ["my uncle", "my aunt", "my sister"], image: "assets/img/uncle.webp", hint: "He is a man." },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "Mom, Dad, my brother and me. This is my ___.", answer: "family", options: ["family", "van", "picnic"], image: "assets/img/family.webp" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "This is my ___. (dì)", answer: "aunt", accept: ["aunt"], image: "assets/img/aunt.webp" },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "She’s my cousin.", words: ["She’s", "my", "cousin."] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "This is my uncle.", words: ["This", "is", "my", "uncle."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "van", options: ["van", "box", "zebra"], image: "assets/img/van.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "window", options: ["window", "yo-yo", "van"], image: "assets/img/window.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "zebra", options: ["box", "zebra", "window"], image: "assets/img/zebra.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "_ an", answer: "v", options: ["v", "w", "z"], image: "assets/img/van.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "_ indow", answer: "w", options: ["w", "v", "y"], image: "assets/img/window.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "bo _", answer: "x", options: ["x", "z", "y"], image: "assets/img/box.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "_ ebra", answer: "z", options: ["z", "x", "v"], image: "assets/img/zebra.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "_ o- _ o", answer: "y", options: ["y", "w", "z"], image: "assets/img/yo-yo.webp" },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: box ends with x.", answer: "True", image: "assets/img/box.webp" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: zebra starts with v.", answer: "False", image: "assets/img/zebra.webp", hint: "z, z, zebra!" },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "Where is the fox?", passage: "A box, a box, A fox in a box!", answer: "in a box", options: ["in a box", "in a van", "in a window"], image: "assets/img/chant.webp", hint: "A fox in a …!" },
    { id: "l4-12", lesson: "4", mode: "mc", prompt: "Which word ends with x?", answer: "fox", options: ["fox", "van", "zebra"], image: "assets/img/fox.webp" },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "Type the missing letter: _ an", answer: "v", accept: ["v"], image: "assets/img/van.webp" },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "A fox in a box!", words: ["A", "fox", "in", "a", "box!"] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Where are Beth and her family?", passage: "Hi, I’m Beth. This is my family. We’re at the park. We have a picnic.", answer: "at the park", options: ["at the park", "at school", "in the kitchen"], image: "assets/img/beth-1.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Whose hat is it?", passage: "This is my grandpa. This is Grandpa’s hat. It’s a big blue hat.", answer: "Grandpa’s", options: ["Grandpa’s", "Beth’s", "Leo’s"], image: "assets/img/beth-2.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What color is the hat?", passage: "This is Grandpa’s hat. It’s a big blue hat.", answer: "blue", options: ["blue", "red", "green"], image: "assets/img/beth-2.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Where’s Grandpa’s hat?", passage: "Oh no! The wind! Where’s Grandpa’s hat? It’s in the tree!", answer: "in the tree", options: ["in the tree", "in the bag", "on the van"], image: "assets/img/beth-3.webp" },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Who is Leo?", passage: "This is my cousin, Leo. He’s tall.", answer: "Beth’s cousin", options: ["Beth’s cousin", "Beth’s brother", "Beth’s dad"], image: "assets/img/beth-4.webp" },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: Beth’s family has a picnic.", passage: "Hi, I’m Beth. This is my family. We’re at the park. We have a picnic.", answer: "True", image: "assets/img/picnic.webp" },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: The hat is small.", passage: "This is my grandpa. This is Grandpa’s hat. It’s a big blue hat.", answer: "False", image: "assets/img/beth-2.webp", hint: "Beth says: It’s a big blue hat." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: Leo is tall.", passage: "This is my cousin, Leo. He’s tall. “Here’s your hat, Grandpa!” Grandpa is happy.", answer: "True", image: "assets/img/beth-4.webp" },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: Grandpa is happy at the end.", passage: "This is my cousin, Leo. He’s tall. “Here’s your hat, Grandpa!” Grandpa is happy.", answer: "True", image: "assets/img/beth-4.webp", hint: "Read the last words." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Why is the hat in the tree?", passage: "Oh no! The wind! Where’s Grandpa’s hat? It’s in the tree!", answer: "The wind takes it.", options: ["The wind takes it.", "Leo puts it there.", "Beth puts it there."], image: "assets/img/wind.webp", hint: "Oh no! The …!" },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "tree", options: ["tree", "picnic", "park"], image: "assets/img/tree.webp" },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "Where’s ___ hat? (Grandpa + ’s)", answer: "Grandpa’s", accept: ["Grandpa’s", "Grandpa's", "Grandpas"], image: "assets/img/beth-3.webp" },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s Grandpa’s hat?", words: ["Where’s", "Grandpa’s", "hat?"] },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It’s in the tree!", words: ["It’s", "in", "the", "tree!"] },
    { id: "l5-15", lesson: "5", mode: "mc", prompt: "Who gives Grandpa his hat?", passage: "This is my cousin, Leo. He’s tall. “Here’s your hat, Grandpa!” Grandpa is happy.", answer: "Leo", options: ["Leo", "Beth", "Mom"], hint: "Read: Here’s your hat!" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "photo", options: ["photo", "book", "box"], image: "assets/img/photo.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "guitar", options: ["guitar", "bike", "car"], image: "assets/img/guitar.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "bike", options: ["car", "bike", "van"], image: "assets/img/bike.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What is Uncle Joe’s?", passage: "Who’s this? This is my uncle. It’s Uncle Joe’s van.", answer: "the van", options: ["the van", "the car", "the guitar"], image: "assets/img/uncle.webp", hint: "Read the last words." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Whose guitar is it?", passage: "Who’s this? This is my aunt. It’s Aunt Jenny’s guitar.", answer: "Aunt Jenny’s", options: ["Aunt Jenny’s", "Ella’s", "Dad’s"], image: "assets/img/guitar.webp", hint: "Read the last sentence." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Whose car is it?", passage: "Who’s this? This is my dad. It’s Dad’s car.", answer: "Dad’s", options: ["Dad’s", "Grandma’s", "Uncle Joe’s"], image: "assets/img/car.webp", hint: "Read the last sentence." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Who’s this ___", answer: "?", options: ["?", "."], image: "assets/img/album.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "This is my aunt ___", answer: ".", options: [".", "?"], image: "assets/img/aunt.webp" },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Is this Ella’s bike ___", answer: "?", options: ["?", "."], image: "assets/img/bike.webp" },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Who’s this?", answer: "This is my cousin.", options: ["This is my cousin.", "It’s a cousin’s.", "Yes, it is."], image: "assets/img/cousin.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Which one is a question?", answer: "Who’s this?", options: ["Who’s this?", "This is my aunt.", "She’s my cousin."], hint: "Look at the end: ?" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "___ this? This is my grandma.", answer: "Who’s", accept: ["Who’s", "Who's", "Who is"], image: "assets/img/grandma.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Who’s this?", words: ["Who’s", "this?"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "This is my dad’s car.", words: ["This", "is", "my", "dad’s", "car."] },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one is a family word?", answer: "cousin", options: ["cousin", "zebra", "window"], image: "assets/img/cousin.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which one is a toy?", answer: "teddy bear", options: ["teddy bear", "aunt", "tree"], image: "assets/img/teddy-bear.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "It’s ___ teddy bear!", answer: "Billy’s", options: ["Billy’s", "Billy", "a Billy"], image: "assets/img/teddy-bear.webp" },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Which word starts with z?", answer: "zebra", options: ["zebra", "box", "van"], image: "assets/img/zebra.webp" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Which one is NOT a family word?", answer: "window", options: ["window", "uncle", "sister"] },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s my teddy bear?", words: ["Where’s", "my", "teddy", "bear?"] },
    { id: "mx-07", lesson: "mix", mode: "blank", prompt: "This is my ___. (ông)", answer: "grandpa", accept: ["grandpa"], image: "assets/img/grandpa.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "Whose van is it?", passage: "Who’s this? This is my uncle. It’s Uncle Joe’s van.", answer: "Uncle Joe’s", options: ["Uncle Joe’s", "Aunt Jenny’s", "Ella’s"], image: "assets/img/van.webp", hint: "Look for the word van." },
    { id: "mx-09", lesson: "mix", mode: "mc", prompt: "Who’s this? (Ella)", answer: "She’s my cousin.", options: ["She’s my cousin.", "He’s my cousin.", "It’s my cousin’s."], image: "assets/img/cousin.webp" },
    { id: "mx-10", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "Where’s Grandma’s photo?", options: ["Where’s Grandma’s photo?", "Where’s Grandma photo?", "Where Grandma’s photo?"], image: "assets/img/photo.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit6-portrait-hall", title: "Portrait Hall", titleWords: ["Portrait", "Hall"], course: "Family and Friends 1, Unit 6",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a museum’s family portrait gallery where Billy’s teddy bear goes missing: the class walks from gallery to gallery, looks at oil portraits of the family and works out whose each lost thing is",
      navigation: "a salon hang: six frames of different shapes (oval, tall, wide, square) dangle on cords on the damask, one per lesson; a frame’s nameplate shines golden as its portraits get played; to the right, museum tickets for the toy trolley, the audio tour and the museum garden",
      signature: "word cards are little oil portraits in gilt frames with a museum wall label that gets a red ‘seen’ dot once heard; the Whose is it? tag maker ties a lost thing to its owner’s portrait and builds It’s Grandpa’s hat; grammar slides are painted on an easel with palette dabs for progress; the big review wheels a trolley of twelve lost things back to their owners’ portraits until Billy has his teddy bear",
      fonts: ["Lora", "Andika"],
      palette: [colors.deep, colors.walnut, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["gilded picture frames", "damask wallpaper", "brass name plaques", "museum wall labels with red dots", "velvet rope and brass posts", "painter’s easel and palette"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim, Billy and their family in a grand museum hall full of gilded family portraits; Billy hugs his teddy bear", line: "Walk the Portrait Hall: meet the family and find the toy’s owner.", lineVi: "Đi dạo phòng tranh chân dung: gặp cả nhà và tìm chủ của món đồ chơi.", start: "Enter the hall", focus: "55% 45%" },
    guide: { name: "Rosy", image: img("rosy-guide"), alt: "Rosy holding a museum map and smiling", hello: "Hi, I’m Rosy! Whose things are these? Let’s find out.", helloVi: "Chào em, mình là Rosy! Những đồ này là của ai? Cùng tìm nhé." },
    lessons,
    /* the lost things and their owners (the builder, the toy trolley and the presentation's Whose is it?) */
    owners,
    final: {
      intro: "The toy trolley: every right answer carries one lost thing back to its owner’s portrait.", introVi: "Xe đẩy đồ thất lạc: mỗi câu đúng mang một món đồ về đúng bức chân dung của chủ nó.",
      stop: img("lost-toys"),
      summary: [
        { lesson: "Billy’s teddy bear!", lessonVi: "Gấu bông của Billy!", cue: "Oh no! Where’s my teddy bear?", cueVi: "Ôi không! Gấu bông của em đâu rồi?", reply: "It’s Billy’s teddy bear!", replyVi: "Đó là gấu bông của Billy!", key: "mom, dad, sister, brother, grandma, grandpa", keyVi: "mẹ, bố, chị/em gái, anh/em trai, bà, ông" },
        { lesson: "Grandpa’s hat", lessonVi: "Chiếc mũ của ông", cue: "It’s Grandpa’s hat.", cueVi: "Đó là mũ của ông.", reply: "This is Rosy’s doll.", replyVi: "Đây là búp bê của Rosy.", key: "name + ’s + thing", keyVi: "tên + ’s + đồ vật = đồ của ai" },
        { lesson: "In my family", lessonVi: "Trong gia đình mình", cue: "This is my aunt.", cueVi: "Đây là dì của mình.", reply: "She’s my cousin, Ella.", replyVi: "Bạn ấy là em họ của mình, Ella.", key: "aunt, uncle, cousin", keyVi: "dì, chú, anh chị em họ" },
        { lesson: "Van, window, box", lessonVi: "Âm v, w, x, y, z", cue: "A fox in a box!", cueVi: "Một chú cáo trong hộp!", reply: "van, window, yo-yo, zebra", replyVi: "xe tải nhỏ, cửa sổ, yo-yo, ngựa vằn", key: "x at the end: box", keyVi: "x ở cuối từ: box" },
        { lesson: "Beth’s family day", lessonVi: "Ngày vui của gia đình Beth", cue: "Where’s Grandpa’s hat?", cueVi: "Mũ của ông đâu rồi?", reply: "It’s in the tree!", replyVi: "Nó ở trên cây!", key: "Beth’s grandpa, Grandpa’s hat", keyVi: "ông của Beth, mũ của ông" },
        { lesson: "Who’s this?", lessonVi: "Đây là ai?", cue: "Who’s this?", cueVi: "Đây là ai?", reply: "This is my uncle.", replyVi: "Đây là chú của mình.", key: "? for questions, . for sentences", keyVi: "Câu hỏi dùng ?, câu kể dùng ." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "owners",
      items: owners.map((o) => ({ word: o.thing, vi: o.vi, image: o.image, who: o.who, whose: o.whose, whoseVi: o.whoseVi, face: o.face })),
      board: "{n} of {total} things back with their owners", boardVi: "Đã trả {n}/{total} món đồ về cho chủ",
      got: "Back on the wall: {word}!", gotVi: "Đã treo về tranh: {vi}!",
      all: "Every thing is back with its owner, and Billy has his teddy bear!", allVi: "Mọi món đồ đã về với chủ, và Billy đã có lại gấu bông!",
      some: "Keep going: answer to carry a thing home.", someVi: "Tiếp tục nào: trả lời đúng để mang một món đồ về nhà.",
      again: "Put them back on the trolley", againVi: "Xếp lại lên xe đẩy",
      how: "Answer the question. A right answer carries one thing back to its owner.",
      finish: "Every toy has its owner!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions: QUESTIONS,
  };
})();
