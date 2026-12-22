/* Toyworks, Family and Friends 1 (Cali Book 1) Unit 2 “Playtime!” (Student Book pages 16–21).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/toyworks.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 2): toys (doll, ball, teddy bear, puzzle, car);
   my and your, Is this your …? with a short answer; the song “Toys, toys, toys!” with kite, bike, train, game, scooter;
   initial E–H (egg, fig, goat, hat); clues in a poem about favorite things; listening for favorites, asking a partner, and
   separating a string of letters into words (writing: My favorite toys).
   The Student Book pages were not available as text, so the story, the chants, the poems, the listening lines and the
   writing strings on this page are our own short texts built from those words. The book's song is named by its title and
   its five toy words only; its lyrics are not copied or invented here. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras
     (zoom: [x %, y %, scale] aims the presentation's close-up at the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* questions: multiple choice, true/false, typed, scramble */
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* tin red leads (Unit 1 next door is purple), with brass, toy teal and the theme's purple as an accent */
  const colors = { deep: "#2f5e62", accent1: "#9be0d0", accent2: "#c8372d", accent3: "#f4c04e", accent4: "#8c4ab8", paper: "#fbf3e3", ink: "#1c2530", petrol: "#17394a" };

  const story = {
    title: "Grandpa’s Toyworks", titleVi: "Xưởng đồ chơi của ông", right: ["Rosy", "Billy"],
    panels: [
      { image: img("story-1"), alt: "Grandpa at his workbench in the toy workshop; Rosy, Tim and Billy come in and look at the wind-up toys", lines: [
        ["Grandpa", "Welcome to my Toyworks!", "Chào mừng các cháu đến xưởng đồ chơi của ông!"],
        ["Rosy", "Look! A doll, a puzzle and a car!", "Nhìn kìa! Một con búp bê, một bộ xếp hình và một chiếc ô tô!"],
        ["Billy", "And a ball!", "Và một quả bóng nữa!"]] },
      { image: img("story-2"), alt: "Grandpa holds out a wind-up teddy bear to Billy, who smiles and opens his arms", lines: [
        ["Grandpa", "Billy, is this your teddy bear?", "Billy ơi, đây có phải gấu bông của cháu không?"],
        ["Billy", "Yes, it is! Thank you, Grandpa!", "Dạ phải! Cháu cảm ơn ông!"]] },
      { image: img("story-3"), alt: "Tim holds up a tin doll; Rosy stands with her hands on her hips", lines: [
        ["Tim", "Is this my doll?", "Đây có phải búp bê của anh không?"],
        ["Rosy", "No, it isn’t! It’s my doll!", "Không phải! Đó là búp bê của em!"]] },
      { image: img("story-4"), alt: "A wind-up tin car races across the workshop floor; Tim runs after it and Billy catches it", lines: [
        ["Tim", "Oh no! My car!", "Ôi không! Ô tô của anh!"],
        ["Billy", "Here’s your car, Tim!", "Ô tô của anh đây, anh Tim!"]] },
    ],
  };

  /* who owns which toy at the Toyworks (Lesson 2's owner tags and the presentation's own slide) */
  const OWNERS = [["Rosy", "rosy-face"], ["Tim", "tim-face"], ["Billy", "billy-face"]];
  const TOYS = [["doll", "búp bê", "doll", 0], ["ball", "quả bóng", "ball", 1], ["teddy bear", "gấu bông", "teddy-bear", 2],
    ["puzzle", "bộ xếp hình", "puzzle", 2], ["car", "ô tô", "car", 1], ["kite", "con diều", "kite", 0]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 16) ---------- */
    {
      id: "1", title: "Grandpa’s Toyworks", titleVi: "Xưởng đồ chơi của ông", sub: "Grandpa makes wind-up toys. Whose toy is it?", subVi: "Ông làm đồ chơi lên dây cót. Đồ chơi này của ai?",
      stop: img("story-1"), page: 16, cols: 3,
      words: [
        w("doll", "búp bê", "doll", "This is my doll.", "Đây là búp bê của mình.", { tag: "red", zoom: [50, 30, 2.3] }),
        w("ball", "quả bóng", "ball", "Look! A ball!", "Nhìn kìa! Một quả bóng!", { tag: "teal", zoom: [46, 44, 2.2] }),
        w("teddy bear", "gấu bông", "teddy-bear", "Is this your teddy bear?", "Đây có phải gấu bông của bạn không?", { tag: "brass", zoom: [50, 32, 2.4] }),
        w("puzzle", "bộ xếp hình", "puzzle", "It’s a puzzle.", "Đó là một bộ xếp hình.", { tag: "purple", zoom: [56, 52, 2.4] }),
        w("car", "ô tô đồ chơi", "car", "Oh no! My car!", "Ôi không! Ô tô của mình!", { tag: "red", zoom: [36, 56, 2.2] }),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Look · Nhìn kìa", title: "Look! A doll and a car!", titleVi: "Nhìn kìa! Một con búp bê và một chiếc ô tô!", formula: "Look! + a + toy",
          arrows: [["toy", "a doll", "Một món đồ chơi: thêm a phía trước."], ["a doll", "a doll and a car", "Hai món: nối bằng and."]],
          en: "Say Look! and name the toys.", vi: "Nói Look! rồi gọi tên đồ chơi.", image: img("story-1"),
          examples: [["Look! A doll, a puzzle and a car!", "Nhìn kìa! Một con búp bê, một bộ xếp hình và một chiếc ô tô!"], ["And a ball!", "Và một quả bóng nữa!"]] },
        { step: "Step 2 · Yours? · Của cháu?", title: "Is this your teddy bear?", titleVi: "Đây có phải gấu bông của cháu không?", formula: "Is + this + your + toy? → Yes, it is!",
          arrows: [["teddy bear", "your teddy bear", "Hỏi đồ của người khác: thêm your."], ["Is this your teddy bear?", "Yes, it is!", "Đúng là của mình: Yes, it is!"]],
          en: "Ask whose toy it is.", vi: "Hỏi đồ chơi là của ai.", image: img("story-2"),
          examples: [["Billy, is this your teddy bear?", "Billy ơi, đây có phải gấu bông của cháu không?"], ["Yes, it is! Thank you, Grandpa!", "Dạ phải! Cháu cảm ơn ông!"]] },
        { step: "Step 3 · Mine! · Của em!", title: "No, it isn’t! It’s my doll!", titleVi: "Không phải! Đó là búp bê của em!", formula: "No, it isn’t! → It’s + my + toy!",
          arrows: [["Is this my doll?", "No, it isn’t!", "Không phải của bạn: No, it isn’t!"], ["toy", "my doll", "Đồ của mình: dùng my."]],
          en: "Say No and say whose toy it is.", vi: "Nói không phải, rồi nói đồ chơi đó của ai.", image: img("story-3"),
          examples: [["No, it isn’t! It’s my doll!", "Không phải! Đó là búp bê của em!"], ["Oh no! My car!", "Ôi không! Ô tô của anh!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Look!", build: [["[plain:Look!]", "nhìn kìa"], ["[key:A] [plain:doll],", "một con búp bê"], ["[key:a] [plain:puzzle]", "một bộ xếp hình"], ["[plain:and] [key:a] [plain:car]!", "và một chiếc ô tô"]], vi: "Nhìn kìa! Một con búp bê, một bộ xếp hình và một chiếc ô tô!" },
        { step: 1, images: [img("doll"), img("car")], top: "and", line: "[key:a] [plain:doll] [plain:and] [key:a] [plain:car]", vi: "Một con búp bê và một chiếc ô tô." },
        { step: 2, image: img("story-2"), top: "Yours?", build: [["[be:Is]", "có phải"], ["[who:this]", "cái này"], ["[key:your]", "của cháu"], ["[plain:teddy bear]?", "gấu bông"]], vi: "Đây có phải gấu bông của cháu không?" },
        { step: 2, image: img("teddy-bear"), top: "Yes!", line: "[plain:Yes,] [who:it] [be:is]!", vi: "Dạ phải!" },
        { step: 3, image: img("story-3"), top: "Mine!", build: [["[plain:No,] [who:it] [be:isn’t]!", "không phải"], ["[who:It’s]", "đó là"], ["[key:my]", "của em"], ["[plain:doll]!", "búp bê"]], vi: "Không phải! Đó là búp bê của em!" },
        { step: 3, image: img("story-4"), top: "Oh no!", line: "[plain:Oh no!] [key:My] [plain:car]!", vi: "Ôi không! Ô tô của anh!" },
        { step: 2, image: img("ball"), ask: { q: "[be:Is] [who:this] [key:your] [plain:ball]?", a: "[plain:Yes,] [who:it] [be:is]!" }, vi: "Đây có phải quả bóng của bạn không?", aVi: "Phải!" },
        { step: 3, image: img("puzzle"), ask: { q: "[be:Is] [who:this] [key:your] [plain:puzzle]?", a: "[plain:No,] [who:it] [be:isn’t]! [who:It’s] [key:my] [plain:puzzle]!" }, vi: "Đây có phải bộ xếp hình của bạn không?", aVi: "Không phải! Đó là bộ xếp hình của mình!" },
      ] },
      oops: { wrong: "Is this you car?", right: "Is this your car?", tip: "Say your car, not you car.", tipVi: "Nói your car (ô tô của bạn), không nói you car." },
    },

    /* ---------- Lesson 2 · Grammar (page 17) ---------- */
    {
      id: "2", title: "Is this your ball?", titleVi: "Đây có phải quả bóng của bạn không?", sub: "my and your: find the right owner for every toy.", subVi: "my và your: tìm đúng chủ cho từng món đồ chơi.",
      stop: img("is-this-your"), page: 17, cols: 3,
      words: [
        w("my", "của mình", "my-doll", "This is my doll.", "Đây là búp bê của mình.", { tag: "red", say: "my. my doll." }),
        w("your", "của bạn", "your-car", "This is your car.", "Đây là ô tô của bạn.", { tag: "teal", say: "your. your car." }),
        w("Is this your …?", "Đây có phải … của bạn không?", "is-this-your", "Is this your ball?", "Đây có phải quả bóng của bạn không?", { tag: "purple", say: "Is this your ball?" }),
        w("Yes, it is.", "Phải.", "yes-it-is", "Yes, it is. It’s my teddy bear.", "Phải. Đó là gấu bông của mình.", { tag: "brass" }),
        w("No, it isn’t.", "Không phải.", "no-it-isnt", "No, it isn’t. It’s my doll.", "Không phải. Đó là búp bê của mình.", { tag: "red" }),
      ],
      grammar: { title: "my, your · Is this your …?", titleVi: "của mình, của bạn · Đây có phải … của bạn không?", steps: [
        { step: "Step 1 · my, your · của mình, của bạn", title: "my doll, your car", titleVi: "búp bê của mình, ô tô của bạn", formula: "my + toy → your + toy",
          arrows: [["doll", "my doll", "Đồ của mình: my đứng trước tên đồ chơi."], ["car", "your car", "Đồ của bạn: your đứng trước tên đồ chơi."], ["Tim: my car", "Rosy: your car", "Cùng một chiếc ô tô: Tim nói my, Rosy nói your."]],
          en: "my = mine. your = yours.", vi: "my: của mình. your: của bạn.", images: [img("my-doll"), img("your-car")],
          examples: [["This is my doll.", "Đây là búp bê của mình."], ["This is your car.", "Đây là ô tô của bạn."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Is this your ball?", titleVi: "Đây có phải quả bóng của bạn không?", formula: "Is + this + your + toy?",
          arrows: [["This is your ball.", "Is this your ball?", "Muốn hỏi: đưa Is lên đầu câu."], ["toy", "your ball", "Hỏi đồ của bạn: dùng your."]],
          en: "Ask: is it your toy?", vi: "Hỏi: đó có phải đồ chơi của bạn không?", image: img("is-this-your"),
          examples: [["Is this your ball?", "Đây có phải quả bóng của bạn không?"], ["Is this your teddy bear?", "Đây có phải gấu bông của bạn không?"]] },
        { step: "Step 3 · Yes · Phải", title: "Yes, it is.", titleVi: "Phải.", formula: "Yes, + it + is.",
          arrows: [["Yes, it’s.", "Yes, it is.", "Trả lời Yes ngắn: không viết tắt it’s."], ["the ball", "it", "Dùng it thay cho món đồ chơi."]], fix: [0],
          en: "Yes: say Yes, it is.", vi: "Đúng là của mình: nói Yes, it is.", image: img("yes-it-is"),
          examples: [["Is this your teddy bear? Yes, it is.", "Đây có phải gấu bông của bạn không? Phải."]] },
        { step: "Step 4 · No · Không phải", title: "No, it isn’t.", titleVi: "Không phải.", formula: "No, + it + isn’t.",
          arrows: [["is not", "isn’t", "isn’t là cách viết ngắn của is not."], ["No, it isn’t.", "No, it isn’t. It’s my doll.", "Nói thêm: đó là đồ của mình."]],
          en: "No: say No, it isn’t.", vi: "Không phải của mình: nói No, it isn’t.", image: img("no-it-isnt"),
          examples: [["Is this your doll? No, it isn’t.", "Đây có phải búp bê của bạn không? Không phải."], ["No, it isn’t. It’s my doll.", "Không phải. Đó là búp bê của mình."]] },
      ], slides: [
        { step: 1, image: img("my-doll"), top: "my", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[key:my]", "của mình"], ["[plain:doll].", "búp bê"]], vi: "Đây là búp bê của mình." },
        { step: 1, image: img("your-car"), top: "your", line: "[who:This] [be:is] [key:your] [plain:car].", vi: "Đây là ô tô của bạn." },
        { step: 1, images: [img("my-doll"), img("your-car")], top: "my or your", line: "[key:my] [plain:doll]", line2: "[key:your] [plain:car]", vi: "Của mình: my. Của bạn: your." },
        { step: 2, image: img("is-this-your"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:this]", "cái này"], ["[key:your]", "của bạn"], ["[plain:ball]?", "quả bóng"]], vi: "Đây có phải quả bóng của bạn không?" },
        { step: 2, pair: ["This is your ball.", "Is this your ball?"], mark: "→", vi: "Muốn hỏi: đưa Is lên đầu.", say: "This is your ball. Is this your ball?" },
        { step: 3, image: img("yes-it-is"), top: "Yes!", line: "[plain:Yes,] [who:it] [be:is].", vi: "Phải." },
        { step: 3, bad: "Yes, it’s.", line: "[plain:Yes,] [who:it] [be:is].", vi: "Trả lời Yes: nói đủ it is." },
        { step: 4, image: img("no-it-isnt"), top: "No!", build: [["[plain:No,]", "không"], ["[who:it]", "nó"], ["[be:isn’t].", "không phải"]], vi: "Không phải." },
        { step: 4, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 4, image: img("story-3"), top: "Whose?", line: "[plain:No,] [who:it] [be:isn’t]. [who:It’s] [key:my] [plain:doll].", vi: "Không phải. Đó là búp bê của mình." },
        { step: 2, image: img("kite"), ask: { q: "[be:Is] [who:this] [key:your] [plain:kite]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Đây có phải con diều của bạn không? (Phải)", aVi: "Phải." },
        { step: 4, image: img("car"), ask: { q: "[be:Is] [who:this] [key:your] [plain:car]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Đây có phải ô tô của bạn không? (Không phải)", aVi: "Không phải." },
      ] },
      /* the owner tags: pick a toy and a child; Grandpa asks, the child answers */
      builder: {
        how: "Pick a toy and a child. Grandpa asks; tap the lines to hear them.", howVi: "Chọn một đồ chơi và một bạn nhỏ. Ông hỏi; chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a toy", labelVi: "Chọn đồ chơi", options: TOYS.map(([label, , pic]) => ({ label, image: img(pic) })) },
          { label: "Ask a child", labelVi: "Hỏi một bạn", options: OWNERS.map(([label, pic]) => ({ label, image: img(pic) })) },
        ],
        rows: TOYS.flatMap(([toy, tv, pic, own], i) => OWNERS.map((o, j) => (own === j
          ? { pick: [i, j], q: `[be:Is] [who:this] [key:your] [plain:${toy}]?`, a: `[plain:Yes,] [who:it] [be:is]. [who:It’s] [key:my] [plain:${toy}]!`,
            qVi: `Đây có phải ${tv} của cháu không?`, aVi: `Dạ phải. Đó là ${tv} của cháu!`, image: img(pic), tag: "Yes" }
          : { pick: [i, j], q: `[be:Is] [who:this] [key:your] [plain:${toy}]?`, a: "[plain:No,] [who:it] [be:isn’t].",
            qVi: `Đây có phải ${tv} của cháu không?`, aVi: "Dạ không phải.", image: img(pic), tag: "No" }))),
        legend: [["be", "Is / is / isn’t"], ["who", "this / it"], ["key", "my / your"], ["plain", "the toy"]],
        askLabel: "Grandpa", askLabelVi: "Ông hỏi", answerLabel: "Answer", answerLabelVi: "Trả lời",
      },
      owners: { list: OWNERS.map(([name, pic]) => ({ name, image: img(pic) })), toys: TOYS.map(([word, vi, pic, own]) => ({ word, vi, image: img(pic), owner: OWNERS[own][0] })) },
      oops: { wrong: "Yes, it’s.", right: "Yes, it is.", tip: "A short Yes answer ends with it is.", tipVi: "Câu trả lời ngắn Yes kết thúc bằng it is." },
    },

    /* ---------- Lesson 3 · Song and words (page 18) ---------- */
    {
      id: "3", title: "Toys, toys, toys!", titleVi: "Đồ chơi, đồ chơi, đồ chơi!", sub: "Sing the song and meet five more toys.", subVi: "Hát bài hát và làm quen năm đồ chơi mới.",
      stop: img("song"), page: 18, cols: 3,
      words: [
        w("kite", "con diều", "kite", "This is my kite.", "Đây là con diều của mình.", { tag: "teal", zoom: [55, 30, 2.2] }),
        w("bike", "xe đạp", "bike", "Is this your bike?", "Đây có phải xe đạp của bạn không?", { tag: "red", zoom: [30, 60, 2.2] }),
        w("train", "tàu hỏa đồ chơi", "train", "It’s a train.", "Đó là một đoàn tàu.", { tag: "brass", zoom: [28, 50, 2.3] }),
        w("game", "trò chơi (bàn cờ)", "game", "This is my game.", "Đây là trò chơi của mình.", { tag: "purple", zoom: [50, 50, 2.2] }),
        w("scooter", "xe trượt scooter", "scooter", "Is this your scooter?", "Đây có phải xe trượt của bạn không?", { tag: "teal", zoom: [50, 70, 2.3] }),
      ],
      song: {
        title: "Toys, toys, toys!", titleVi: "Đồ chơi, đồ chơi, đồ chơi!", page: 18, image: img("song"),
        note: "Play the song from the Student Book, page 18. Tap each toy when you hear it.", noteVi: "Mở bài hát trong Sách học sinh trang 18. Chạm vào đồ chơi khi em nghe thấy tên nó.",
        listenFor: ["kite", "bike", "train", "game", "scooter"],
        source: "The book’s song: only its title and its five toy words are used here (the lyrics are in the Student Book).",
        sourceVi: "Bài hát trong sách: ở đây chỉ dùng tên bài và năm từ đồ chơi (lời bài hát có trong Sách học sinh).",
        /* our own chant with the same toys, to say after the song */
        chant: {
          title: "Wind it up!", titleVi: "Lên dây cót nào!", image: img("chant-toys"),
          lines: [["Wind it up, wind it up, round and round!", "Lên dây cót, lên dây cót, quay vòng vòng!"], ["A kite, a bike and a train!", "Một con diều, một xe đạp và một đoàn tàu!"],
            ["Wind it up, wind it up, round and round!", "Lên dây cót, lên dây cót, quay vòng vòng!"], ["A game and a scooter!", "Một trò chơi và một xe trượt!"],
            ["Is this your scooter?", "Đây có phải xe trượt của bạn không?"], ["Yes, it is! My scooter!", "Phải rồi! Xe trượt của mình!"]],
          note: "Our own chant with the song’s toys (not the book’s song).", noteVi: "Bài vè tự viết với các đồ chơi trong bài hát (không phải lời bài hát trong sách).",
        },
      },
      grammar: { title: "It’s a kite. This is my kite.", titleVi: "Đó là con diều. Đây là con diều của mình.", steps: [
        { step: "Step 1 · What’s this? · Cái gì đây?", title: "What’s this? It’s a kite.", titleVi: "Cái gì đây? Đó là một con diều.", formula: "What’s + this? → It’s + a + toy.",
          arrows: [["What is", "What’s", "Viết ngắn: What’s."], ["It is a kite.", "It’s a kite.", "Viết ngắn: It’s."]],
          en: "Ask what it is. Answer with It’s a ….", vi: "Hỏi đó là gì. Trả lời bằng It’s a ….", image: img("kite"),
          examples: [["What’s this? It’s a kite.", "Cái gì đây? Đó là một con diều."], ["What’s this? It’s a train.", "Cái gì đây? Đó là một đoàn tàu."]] },
        { step: "Step 2 · Mine · Của mình", title: "This is my bike.", titleVi: "Đây là xe đạp của mình.", formula: "This + is + my + toy.",
          arrows: [["a bike", "my bike", "Đồ của mình: đổi a thành my."], ["This is my bike.", "This is your bike.", "Đồ của bạn: đổi my thành your."]],
          en: "my takes the place of a.", vi: "my đứng thay chỗ của a.", images: [img("bike"), img("game")],
          examples: [["This is my bike.", "Đây là xe đạp của mình."], ["This is my game.", "Đây là trò chơi của mình."]] },
        { step: "Step 3 · Yours? · Của bạn?", title: "Is this your scooter?", titleVi: "Đây có phải xe trượt của bạn không?", formula: "Is + this + your + toy? → Yes, it is. / No, it isn’t.",
          arrows: [["This is your scooter.", "Is this your scooter?", "Hỏi: đưa Is lên đầu câu."], ["Is this your scooter?", "Yes, it is.", "Trả lời ngắn: Yes, it is. hoặc No, it isn’t."]],
          en: "Ask a friend about a toy.", vi: "Hỏi bạn về một món đồ chơi.", image: img("scooter"),
          examples: [["Is this your scooter? Yes, it is.", "Đây có phải xe trượt của bạn không? Phải."], ["Is this your train? No, it isn’t.", "Đây có phải đoàn tàu của bạn không? Không phải."]] },
      ], slides: [
        { step: 1, image: img("kite"), top: "What’s this?", build: [["[ask:What’s]", "cái gì"], ["[who:this]?", "đây"]], vi: "Cái gì đây?" },
        { step: 1, image: img("kite"), top: "It’s …", build: [["[who:It’s]", "đó là"], ["[key:a]", "một"], ["[plain:kite].", "con diều"]], vi: "Đó là một con diều." },
        { step: 1, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 2, image: img("bike"), top: "my bike", build: [["[who:This]", "đây"], ["[be:is]", "là"], ["[key:my]", "của mình"], ["[plain:bike].", "xe đạp"]], vi: "Đây là xe đạp của mình." },
        { step: 2, bad: "This is my a bike.", line: "[who:This] [be:is] [key:my] [plain:bike].", vi: "Có my thì bỏ a." },
        { step: 3, image: img("scooter"), top: "Yours?", line: "[be:Is] [who:this] [key:your] [plain:scooter]?", line2: "[plain:Yes,] [who:it] [be:is].", vi: "Đây có phải xe trượt của bạn không? Phải." },
        { step: 1, image: img("train"), ask: { q: "[ask:What’s] [who:this]?", a: "[who:It’s] [key:a] [plain:train]." }, vi: "Cái gì đây?", aVi: "Đó là một đoàn tàu." },
        { step: 2, image: img("game"), ask: { q: "[who:This] [be:is] [plain:…] [plain:game].", a: "[who:This] [be:is] [key:my] [plain:game]." }, vi: "Đây là trò chơi … (của mình).", aVi: "Đây là trò chơi của mình." },
      ] },
      oops: { wrong: "This is my a kite.", right: "This is my kite.", tip: "With my, there is no a.", tipVi: "Đã có my thì không dùng a." },
    },

    /* ---------- Lesson 4 · Phonics: E, F, G, H (page 19) ---------- */
    {
      id: "4", title: "A goat in a hat", titleVi: "Chú dê đội mũ", sub: "The letters E, F, G and H: egg, fig, goat, hat.", subVi: "Các chữ E, F, G và H: egg, fig, goat, hat.",
      stop: img("chant"), page: 19, cols: 4,
      words: [
        w("egg", "quả trứng", "egg", "E is for egg.", "E là chữ đầu của egg (quả trứng).", { tag: "brass", letter: "E" }),
        w("fig", "quả sung", "fig", "F is for fig.", "F là chữ đầu của fig (quả sung).", { tag: "purple", letter: "F" }),
        w("goat", "con dê", "goat", "G is for goat.", "G là chữ đầu của goat (con dê).", { tag: "teal", letter: "G" }),
        w("hat", "cái mũ", "hat", "H is for hat.", "H là chữ đầu của hat (cái mũ).", { tag: "red", letter: "H" }),
      ],
      chant: {
        title: "A goat in a hat", titleVi: "Chú dê đội mũ", image: img("chant"),
        lines: [["E, e, egg!", "E, e, quả trứng!"], ["F, f, fig!", "F, f, quả sung!"], ["G, g, goat!", "G, g, con dê!"], ["H, h, hat!", "H, h, cái mũ!"],
          ["Look! A goat in a hat!", "Nhìn kìa! Một chú dê đội mũ!"], ["A goat, a hat, an egg and a fig!", "Con dê, cái mũ, quả trứng và quả sung!"]],
        find: "Read the chant again. Tap every word that starts with e, f, g or h.", findVi: "Đọc lại bài vè. Chạm vào mọi từ bắt đầu bằng e, f, g hoặc h.",
        note: "Our own chant with the lesson’s letters and words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các chữ cái và từ của bài.",
      },
      grammar: { title: "The letters E, F, G, H", titleVi: "Các chữ cái E, F, G, H", steps: [
        { step: "Step 1 · E, F · Chữ E, F", title: "E is for egg. F is for fig.", titleVi: "E: egg. F: fig.", formula: "letter + sound → word",
          arrows: [["E e", "egg", "Chữ E đọc là /e/: e-gg, egg."], ["F f", "fig", "Chữ F đọc là /f/: f-i-g, fig."]],
          en: "Say the sound, then the word.", vi: "Đọc âm trước, rồi đọc cả từ.", images: [img("egg"), img("fig")],
          examples: [["E, e, egg!", "E, e, quả trứng!"], ["F, f, fig!", "F, f, quả sung!"]] },
        { step: "Step 2 · G, H · Chữ G, H", title: "G is for goat. H is for hat.", titleVi: "G: goat. H: hat.", formula: "letter + sound → word",
          arrows: [["G g", "goat", "Chữ G đọc là /g/: g-oat, goat."], ["H h", "hat", "Chữ H đọc là /h/, nhẹ như hơi thở: h-a-t, hat."]],
          en: "g is strong, like in goat. h is a soft breath.", vi: "g đọc mạnh như trong goat. h đọc nhẹ như thở ra.", images: [img("goat"), img("hat")],
          examples: [["G, g, goat!", "G, g, con dê!"], ["H, h, hat!", "H, h, cái mũ!"]] },
        { step: "Step 3 · Big and small · Hoa và thường", title: "E e, F f, G g, H h", titleVi: "Chữ hoa và chữ thường", formula: "big letter + small letter",
          arrows: [["E", "e", "Chữ hoa E và chữ thường e là một chữ."], ["G", "goat", "Trong câu, từ thường viết chữ thường: goat."], ["look", "Look!", "Đầu câu thì viết hoa."]],
          en: "Every letter has a big and a small shape.", vi: "Mỗi chữ cái có dạng viết hoa và viết thường.", image: img("chant"),
          examples: [["Look! A goat in a hat!", "Nhìn kìa! Một chú dê đội mũ!"]] },
      ], slides: [
        { step: 1, image: img("egg"), top: "E", build: [["[key:E]", "chữ E"], ["[key:e]", "âm /e/"], ["[key:e|plain:gg]", "quả trứng"]], vi: "E, e, egg!" },
        { step: 1, image: img("fig"), top: "F", build: [["[key:F]", "chữ F"], ["[key:f]", "âm /f/"], ["[key:f|plain:ig]", "quả sung"]], vi: "F, f, fig!" },
        { step: 2, image: img("goat"), top: "G", build: [["[key:G]", "chữ G"], ["[key:g]", "âm /g/"], ["[key:g|plain:oat]", "con dê"]], vi: "G, g, goat!" },
        { step: 2, image: img("hat"), top: "H", line: "[key:H] [key:h] [key:h|plain:at]", vi: "H, h, hat!" },
        { step: 3, pair: ["E F G H", "e f g h"], vi: "Chữ hoa và chữ thường.", say: "E, F, G, H." },
        { step: 3, image: img("chant"), top: "Look!", line: "[plain:Look!] [plain:A] [key:g|plain:oat] [plain:in a] [key:h|plain:at]!", vi: "Nhìn kìa! Một chú dê đội mũ!" },
        { step: 1, image: img("egg"), ask: { q: "[plain:_ gg]", a: "[key:e|plain:gg]" }, vi: "Thêm chữ nào để thành quả trứng?", aVi: "egg: quả trứng." },
        { step: 2, image: img("hat"), ask: { q: "[plain:_ at]", a: "[key:h|plain:at]" }, vi: "Thêm chữ nào để thành cái mũ?", aVi: "hat: cái mũ." },
      ] },
      oops: { right: "E egg, F fig, G goat, H hat", rightVi: "E: egg, F: fig, G: goat, H: hat", tip: "Say the sound of the first letter, then the word.", tipVi: "Đọc âm của chữ cái đầu, rồi đọc cả từ." },
    },

    /* ---------- Lesson 5 · Reading: three toy poems (page 20) ---------- */
    {
      id: "5", title: "Guess my toy!", titleVi: "Đoán đồ chơi của mình!", sub: "Read three toy poems. Use the clues: what is the favorite toy?", subVi: "Đọc ba bài thơ về đồ chơi. Dùng gợi ý: đồ chơi yêu thích nhất là gì?",
      stop: img("poem"), page: 20, cols: 3,
      words: [
        w("poem", "bài thơ", "poem", "Read the poem.", "Đọc bài thơ nhé.", { tag: "purple", zoom: [50, 40, 2.2] }),
        w("favorite", "yêu thích nhất", "favorite", "It’s my favorite toy.", "Đó là đồ chơi mình thích nhất.", { tag: "red", zoom: [44, 36, 2.3] }),
        w("soft", "mềm", "soft", "It’s soft and brown.", "Nó mềm và có màu nâu.", { tag: "brass", zoom: [52, 44, 2.4] }),
        w("fast", "nhanh", "fast", "It’s red and it’s fast.", "Nó màu đỏ và chạy nhanh.", { tag: "red", zoom: [62, 58, 2.3] }),
        w("round", "tròn", "round", "It’s round and blue.", "Nó tròn và màu xanh dương.", { tag: "teal", zoom: [50, 50, 2.2] }),
      ],
      reading: {
        title: "My Favorite Toy", titleVi: "Đồ chơi yêu thích nhất của mình",
        source: "Lesson 5 reading: our own poems with the unit’s words (the book’s poem is not copied here).", sourceVi: "Bài đọc tự viết với các từ của bài.",
        ask: "What’s the favorite toy? Find the clues.", askVi: "Đồ chơi yêu thích nhất là gì? Tìm các gợi ý.",
        parts: [
          { name: "Rosy", image: img("poem-rosy"), answer: "teddy bear", answerImage: img("teddy-bear"), clues: ["soft", "brown", "bed"],
            lines: [["It’s soft and it’s brown.", "Nó mềm và có màu nâu."], ["It’s on my bed.", "Nó ở trên giường của mình."], ["I love it, I do!", "Mình thương nó lắm!"], ["What’s my favorite toy?", "Đồ chơi yêu thích nhất của mình là gì?"]],
            en: "It’s soft and it’s brown. It’s on my bed. I love it, I do! What’s my favorite toy?", vi: "Nó mềm và có màu nâu. Nó ở trên giường của mình. Mình thương nó lắm! Đồ chơi yêu thích nhất của mình là gì?" },
          { name: "Tim", image: img("poem-tim"), answer: "car", answerImage: img("car"), clues: ["red", "fast", "Zoom"],
            lines: [["It’s red and it’s fast.", "Nó màu đỏ và chạy nhanh."], ["Zoom, zoom, zoom!", "Vù, vù, vù!"], ["Wind it up, and off it goes!", "Lên dây cót là nó chạy!"], ["What’s my favorite toy?", "Đồ chơi yêu thích nhất của mình là gì?"]],
            en: "It’s red and it’s fast. Zoom, zoom, zoom! Wind it up, and off it goes! What’s my favorite toy?", vi: "Nó màu đỏ và chạy nhanh. Vù, vù, vù! Lên dây cót là nó chạy! Đồ chơi yêu thích nhất của mình là gì?" },
          { name: "Billy", image: img("poem-billy"), answer: "ball", answerImage: img("ball"), clues: ["round", "blue", "Bounce"],
            lines: [["It’s round and it’s blue.", "Nó tròn và màu xanh dương."], ["Bounce, bounce, bounce!", "Nảy, nảy, nảy!"], ["I kick it, I do!", "Mình đá nó đó!"], ["What’s my favorite toy?", "Đồ chơi yêu thích nhất của mình là gì?"]],
            en: "It’s round and it’s blue. Bounce, bounce, bounce! I kick it, I do! What’s my favorite toy?", vi: "Nó tròn và màu xanh dương. Nảy, nảy, nảy! Mình đá nó đó! Đồ chơi yêu thích nhất của mình là gì?" },
        ],
        guesses: [["teddy bear", "teddy-bear"], ["car", "car"], ["ball", "ball"], ["kite", "kite"]],
      },
      grammar: { title: "It’s soft. It’s my favorite toy.", titleVi: "Nó mềm. Đó là đồ chơi yêu thích nhất của mình.", steps: [
        { step: "Step 1 · Clues · Gợi ý", title: "It’s soft and it’s brown.", titleVi: "Nó mềm và có màu nâu.", formula: "It’s + clue + and + it’s + clue.",
          arrows: [["It is soft.", "It’s soft.", "Viết ngắn: It’s."], ["It’s soft. It’s brown.", "It’s soft and it’s brown.", "Hai gợi ý: nối bằng and."]],
          en: "Give two clues about a toy.", vi: "Đưa ra hai gợi ý về một món đồ chơi.", images: [img("soft"), img("round")],
          examples: [["It’s soft and it’s brown.", "Nó mềm và có màu nâu."], ["It’s round and it’s blue.", "Nó tròn và màu xanh dương."]] },
        { step: "Step 2 · Favorite · Thích nhất", title: "It’s my favorite toy.", titleVi: "Đó là đồ chơi yêu thích nhất của mình.", formula: "It’s + my + favorite + toy.",
          arrows: [["toy", "favorite toy", "favorite đứng trước tên đồ vật."], ["favorite toy", "my favorite toy", "my đứng đầu: của mình."]],
          en: "favorite = the one you like best.", vi: "favorite: thứ em thích nhất.", image: img("favorite"),
          examples: [["It’s my favorite toy.", "Đó là đồ chơi yêu thích nhất của mình."], ["My teddy bear is my favorite toy.", "Gấu bông là đồ chơi yêu thích nhất của mình."]] },
        { step: "Step 3 · Guess · Đoán", title: "What’s my favorite toy?", titleVi: "Đồ chơi yêu thích nhất của mình là gì?", formula: "What’s + my + favorite toy? → It’s + your + toy!",
          arrows: [["What is", "What’s", "Viết ngắn: What’s."], ["my favorite toy (Rosy)", "your teddy bear (bạn đoán)", "Rosy nói my, bạn đoán thì nói your."]],
          en: "Guess and say your …!", vi: "Đoán và nói your …!", image: img("poem-rosy"),
          examples: [["What’s my favorite toy?", "Đồ chơi yêu thích nhất của mình là gì?"], ["It’s your teddy bear!", "Đó là gấu bông của bạn!"]] },
      ], slides: [
        { step: 1, image: img("soft"), top: "Clue 1", build: [["[who:It’s]", "nó"], ["[key:soft]", "mềm"]], vi: "Nó mềm." },
        { step: 1, image: img("soft"), top: "and", line: "[who:It’s] [key:soft] [plain:and] [who:it’s] [key:brown].", vi: "Nó mềm và có màu nâu." },
        { step: 1, image: img("fast"), top: "Clue", line: "[who:It’s] [key:red] [plain:and] [who:it’s] [key:fast].", vi: "Nó màu đỏ và chạy nhanh." },
        { step: 2, image: img("favorite"), top: "favorite", build: [["[who:It’s]", "đó là"], ["[key:my]", "của mình"], ["[key:favorite]", "yêu thích nhất"], ["[plain:toy].", "đồ chơi"]], vi: "Đó là đồ chơi yêu thích nhất của mình." },
        { step: 2, bad: "It’s my toy favorite.", line: "[who:It’s] [key:my] [key:favorite] [plain:toy].", vi: "favorite đứng trước toy." },
        { step: 3, image: img("poem-rosy"), top: "Guess!", line: "[ask:What’s] [key:my] [key:favorite] [plain:toy]?", line2: "[who:It’s] [key:your] [plain:teddy bear]!", vi: "Đồ chơi yêu thích nhất của mình là gì? Đó là gấu bông của bạn!" },
        { step: 1, image: img("round"), ask: { q: "[who:It’s] [key:round] [plain:and] [who:it’s] [key:blue]. [ask:What’s] [who:this]?", a: "[who:It’s] [key:a] [plain:ball]!" }, vi: "Nó tròn và màu xanh dương. Đây là gì?", aVi: "Đó là một quả bóng!" },
        { step: 3, image: img("poem-tim"), ask: { q: "[who:Tim:] [ask:What’s] [key:my] [key:favorite] [plain:toy]?", a: "[who:It’s] [key:your] [plain:car]!" }, vi: "Tim: Đồ chơi yêu thích nhất của mình là gì?", aVi: "Đó là ô tô của bạn!" },
      ] },
      oops: { wrong: "It’s my toy favorite.", right: "It’s my favorite toy.", tip: "favorite comes before toy.", tipVi: "favorite đứng trước toy." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 21) ---------- */
    {
      id: "6", title: "My favorite toys", titleVi: "Đồ chơi yêu thích của mình", sub: "Listen for favorite toys, ask a partner, then find the words in a string of letters.", subVi: "Nghe tên đồ chơi yêu thích, hỏi bạn cùng cặp, rồi tìm các từ trong một chuỗi chữ cái.",
      stop: img("partner"), page: 21, cols: 4,
      words: [
        w("favorite toy", "đồ chơi yêu thích nhất", "favorite-toy", "My favorite toy is my bike.", "Đồ chơi yêu thích nhất của mình là xe đạp.", { tag: "red" }),
        w("partner", "bạn cùng cặp", "partner", "Ask your partner.", "Hỏi bạn cùng cặp nhé.", { tag: "teal" }),
        w("word", "từ", "word", "my doll: two words", "my doll: hai từ", { tag: "brass" }),
        w("space", "khoảng cách (giữa hai từ)", "space", "Put a space between the words.", "Để một khoảng cách giữa hai từ.", { tag: "purple" }),
      ],
      listening: {
        title: "Whose favorite toy?", titleVi: "Đồ chơi yêu thích nhất của ai?", image: img("listen"),
        how: "Listen. Tap the toy you hear.", howVi: "Nghe. Chạm vào đồ chơi em nghe thấy.",
        items: [
          { who: "Mai", image: img("mai"), toy: "bike", line: "Hi, I’m Mai. My favorite toy is my bike.", vi: "Chào các bạn, mình là Mai. Đồ chơi yêu thích nhất của mình là xe đạp.", options: ["bike", "kite", "doll"] },
          { who: "Leo", image: img("leo"), toy: "train", line: "Hello, I’m Leo. My favorite toy is my train.", vi: "Xin chào, mình là Leo. Đồ chơi yêu thích nhất của mình là đoàn tàu.", options: ["car", "train", "ball"] },
          { who: "Anna", image: img("anna"), toy: "puzzle", line: "Hi, I’m Anna. My favorite toy is my puzzle.", vi: "Chào các bạn, mình là Anna. Đồ chơi yêu thích nhất của mình là bộ xếp hình.", options: ["game", "teddy bear", "puzzle"] },
          { who: "Billy", image: img("billy-face"), toy: "teddy bear", line: "I’m Billy. My favorite toy is my teddy bear.", vi: "Mình là Billy. Đồ chơi yêu thích nhất của mình là gấu bông.", options: ["teddy bear", "scooter", "bike"] },
        ],
        note: "Our own listening lines with the unit’s words (no book audio is used).", noteVi: "Lời nghe tự viết với các từ của bài.",
      },
      speak: { cue: "What’s your favorite toy?", cueVi: "Đồ chơi yêu thích nhất của bạn là gì?", reply: "My favorite toy is my kite.", replyVi: "Đồ chơi yêu thích nhất của mình là con diều." },
      writing: {
        title: "Find the words", titleVi: "Tìm các từ", how: "Tap between two letters to put a space. Then check.", howVi: "Chạm vào giữa hai chữ cái để thêm khoảng cách. Rồi kiểm tra.",
        items: [["mydoll", "my doll"], ["yourcar", "your car"], ["myfavoritetoy", "my favorite toy"], ["isthisyourkite", "Is this your kite?"], ["myfavoritetoyismytrain", "My favorite toy is my train."]],
        write: { title: "My favorite toys", titleVi: "Đồ chơi yêu thích của mình", line: "My favorite toy is my ___.", lineVi: "Đồ chơi yêu thích nhất của mình là ___.", toys: ["doll", "ball", "teddy bear", "puzzle", "car", "kite", "bike", "train", "game", "scooter"] },
        note: "Our own letter strings with the unit’s words.", noteVi: "Chuỗi chữ cái tự viết với các từ của bài.",
      },
      grammar: { title: "What’s your favorite toy?", titleVi: "Đồ chơi yêu thích nhất của bạn là gì?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What’s your favorite toy?", titleVi: "Đồ chơi yêu thích nhất của bạn là gì?", formula: "What’s + your + favorite toy?",
          arrows: [["What is", "What’s", "Viết ngắn: What’s."], ["toy", "your favorite toy", "Hỏi bạn: your + favorite + toy."]],
          en: "Ask a partner.", vi: "Hỏi bạn cùng cặp.", image: img("partner"),
          examples: [["What’s your favorite toy?", "Đồ chơi yêu thích nhất của bạn là gì?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "My favorite toy is my bike.", titleVi: "Đồ chơi yêu thích nhất của mình là xe đạp.", formula: "My favorite toy + is + my + toy.",
          arrows: [["your favorite toy (hỏi)", "My favorite toy (trả lời)", "Bạn hỏi your, mình trả lời my."], ["toy", "my bike", "Đồ chơi của mình: my bike."]],
          en: "Answer with my.", vi: "Trả lời bằng my.", image: img("favorite-toy"),
          examples: [["My favorite toy is my bike.", "Đồ chơi yêu thích nhất của mình là xe đạp."], ["My favorite toy is my train.", "Đồ chơi yêu thích nhất của mình là đoàn tàu."]] },
        { step: "Step 3 · Write · Viết", title: "my doll: two words", titleVi: "my doll: hai từ", formula: "word + space + word",
          arrows: [["mydoll", "my doll", "Giữa hai từ có một khoảng cách."], ["isthisyourkite", "Is this your kite?", "Chữ đầu câu viết hoa, câu hỏi có dấu ?."], ["my favorite toy is my train", "My favorite toy is my train.", "Câu kể kết thúc bằng dấu chấm."]],
          en: "Leave a space between words.", vi: "Để một khoảng cách giữa các từ.", image: img("space"),
          examples: [["my doll", "búp bê của mình"], ["My favorite toy is my train.", "Đồ chơi yêu thích nhất của mình là đoàn tàu."]] },
      ], slides: [
        { step: 1, image: img("partner"), top: "Ask", build: [["[ask:What’s]", "là gì"], ["[key:your]", "của bạn"], ["[plain:favorite toy]?", "đồ chơi yêu thích nhất"]], vi: "Đồ chơi yêu thích nhất của bạn là gì?" },
        { step: 2, image: img("favorite-toy"), top: "Answer", build: [["[key:My] [plain:favorite toy]", "đồ chơi yêu thích nhất của mình"], ["[be:is]", "là"], ["[key:my] [plain:bike].", "xe đạp của mình"]], vi: "Đồ chơi yêu thích nhất của mình là xe đạp." },
        { step: 2, pair: ["your favorite toy?", "My favorite toy …"], mark: "→", vi: "Bạn hỏi your, mình trả lời my.", say: "What’s your favorite toy? My favorite toy is my bike." },
        { step: 3, image: img("space"), top: "Space", pair: ["mydoll", "my doll"], mark: "→", vi: "Thêm khoảng cách giữa hai từ.", say: "my doll" },
        { step: 3, bad: "isthisyourkite", line: "[be:Is] [who:this] [key:your] [plain:kite]?", vi: "Viết hoa chữ đầu, để khoảng cách, thêm dấu ?." },
        { step: 3, image: img("word"), top: "Six words", line: "[key:My] [plain:favorite] [plain:toy] [be:is] [key:my] [plain:train].", vi: "Sáu từ, năm khoảng cách.", say: "My favorite toy is my train." },
        { step: 1, image: img("mai"), ask: { q: "[ask:What’s] [key:your] [plain:favorite toy]?", a: "[key:My] [plain:favorite toy] [be:is] [key:my] [plain:bike]." }, vi: "Đồ chơi yêu thích nhất của bạn là gì? (Mai)", aVi: "Đồ chơi yêu thích nhất của mình là xe đạp." },
        { step: 3, image: img("space"), ask: { q: "[plain:yourcar]", a: "[key:your] [plain:car]" }, vi: "Tách thành hai từ.", aVi: "your car: ô tô của bạn." },
      ] },
      oops: { wrong: "myfavoritetoyismyball", right: "My favorite toy is my ball.", tip: "Big letter first, spaces between words, a full stop at the end.", tipVi: "Viết hoa chữ đầu, cách giữa các từ, dấu chấm ở cuối." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What’s this?", "doll", ["doll", "ball", "car"], "doll"),
    mc("l1-02", "1", "What’s this?", "ball", ["puzzle", "ball", "doll"], "ball"),
    mc("l1-03", "1", "What’s this?", "teddy bear", ["teddy bear", "car", "puzzle"], "teddy-bear"),
    mc("l1-04", "1", "What’s this?", "puzzle", ["ball", "doll", "puzzle"], "puzzle"),
    mc("l1-05", "1", "What’s this?", "car", ["car", "teddy bear", "ball"], "car"),
    tf("l1-06", "1", "Grandpa makes toys at his Toyworks.", "True", "story-1"),
    tf("l1-07", "1", "The teddy bear is Tim’s.", "False", "story-2", { hint: "Grandpa asks Billy: Is this your teddy bear? Billy: Yes, it is!" }),
    tf("l1-08", "1", "The doll is Rosy’s.", "True", "story-3"),
    mc("l1-09", "1", "Grandpa: Billy, is this your ___?", "teddy bear", ["teddy bear", "doll", "car"], "story-2"),
    mc("l1-10", "1", "Rosy: No, it isn’t! It’s ___ doll!", "my", ["my", "your", "a"], "story-3"),
    mc("l1-11", "1", "Tim: Oh no! My ___!", "car", ["car", "ball", "puzzle"], "story-4"),
    mc("l1-12", "1", "Who catches the car?", "Billy", ["Billy", "Rosy", "Grandpa"], "story-4"),
    mc("l1-13", "1", "Rosy: Look! A doll, a puzzle ___ a car!", "and", ["and", "is", "it"], "story-1"),
    sc("l1-14", "1", "Is this your teddy bear?"),
    bl("l1-15", "1", "Billy: Thank ___, Grandpa!", "you", ["you"], "story-2"),

    /* Lesson 2 */
    mc("l2-01", "2", "Rosy (her doll): This is ___ doll.", "my", ["my", "your", "it"], "my-doll"),
    mc("l2-02", "2", "Rosy (Tim’s car): This is ___ car.", "your", ["my", "your", "is"], "your-car"),
    mc("l2-03", "2", "___ this your ball?", "Is", ["Is", "It", "My"], "is-this-your"),
    mc("l2-04", "2", "Is this your teddy bear? (✓)", "Yes, it is.", ["Yes, it is.", "No, it isn’t.", "Yes, it’s."], "yes-it-is"),
    mc("l2-05", "2", "Is this your doll? (✗)", "No, it isn’t.", ["No, it isn’t.", "Yes, it is.", "No, it is."], "no-it-isnt"),
    mc("l2-06", "2", "isn’t = ___", "is not", ["is not", "it not", "is it"]),
    mc("l2-07", "2", "Which one is right?", "Is this your kite?", ["Is this your kite?", "This your is kite?", "Is your this kite?"], "kite"),
    mc("l2-08", "2", "Which one is right?", "Yes, it is.", ["Yes, it is.", "Yes, it’s.", "Yes, is it."], "yes-it-is"),
    tf("l2-09", "2", "We say: This is my car.", "True", "car"),
    tf("l2-10", "2", "We say: Is this you ball?", "False", "ball", { hint: "Say your ball, not you ball." }),
    tf("l2-11", "2", "No, it isn’t. = No, it is not.", "True"),
    bl("l2-12", "2", "Is this your puzzle? No, it ___.", "isn’t", ["isn’t", "isn't", "is not"], "puzzle"),
    sc("l2-13", "2", "Is this your ball?"),
    sc("l2-14", "2", "This is my doll."),
    sc("l2-15", "2", "No, it isn’t."),

    /* Lesson 3 */
    mc("l3-01", "3", "What’s this?", "kite", ["kite", "bike", "game"], "kite"),
    mc("l3-02", "3", "What’s this?", "bike", ["train", "bike", "scooter"], "bike"),
    mc("l3-03", "3", "What’s this?", "train", ["car", "game", "train"], "train"),
    mc("l3-04", "3", "What’s this?", "game", ["game", "puzzle", "kite"], "game"),
    mc("l3-05", "3", "What’s this?", "scooter", ["bike", "scooter", "car"], "scooter"),
    mc("l3-06", "3", "What’s the song called?", "Toys, toys, toys!", ["Toys, toys, toys!", "Wind it up!", "A goat in a hat"], "song"),
    mc("l3-07", "3", "What’s this? ___ a train.", "It’s", ["It’s", "Is", "My"], "train"),
    mc("l3-08", "3", "This is ___ bike.", "my", ["my", "a my", "is"], "bike"),
    mc("l3-09", "3", "Which one is right?", "This is my kite.", ["This is my kite.", "This is my a kite.", "This my is kite."], "kite"),
    tf("l3-10", "3", "A scooter has wheels.", "True", "scooter"),
    tf("l3-11", "3", "A kite has wheels.", "False", "kite", { hint: "A kite flies in the sky." }),
    mc("l3-12", "3", "Our chant: A kite, a bike and a ___!", "train", ["train", "game", "doll"], "chant-toys"),
    bl("l3-13", "3", "What’s this? It’s a ___. (con diều)", "kite", ["kite"], "kite"),
    sc("l3-14", "3", "Is this your scooter?"),

    /* Lesson 4 */
    mc("l4-01", "4", "Which letter? _gg", "e", ["e", "f", "h"], "egg"),
    mc("l4-02", "4", "Which letter? _ig", "f", ["g", "f", "e"], "fig"),
    mc("l4-03", "4", "Which letter? _oat", "g", ["h", "g", "f"], "goat"),
    mc("l4-04", "4", "Which letter? _at", "h", ["h", "e", "g"], "hat"),
    mc("l4-05", "4", "What’s this?", "goat", ["goat", "hat", "egg"], "goat"),
    mc("l4-06", "4", "What’s this?", "fig", ["egg", "fig", "goat"], "fig"),
    mc("l4-07", "4", "H is for ___.", "hat", ["hat", "egg", "fig"], "hat"),
    mc("l4-08", "4", "E is for ___.", "egg", ["goat", "egg", "hat"], "egg"),
    tf("l4-09", "4", "goat starts with g.", "True", "goat"),
    tf("l4-10", "4", "fig starts with h.", "False", "fig", { hint: "fig starts with f: f-i-g." }),
    mc("l4-11", "4", "Chant: Look! A goat in a ___!", "hat", ["hat", "fig", "egg"], "chant"),
    mc("l4-12", "4", "Which word starts with g?", "game", ["game", "kite", "ball"], "game"),
    bl("l4-13", "4", "Type the missing letter: _at", "h", ["h"], "hat"),
    sc("l4-14", "4", "Look! A goat in a hat!"),

    /* Lesson 5 */
    mc("l5-01", "5", "Rosy’s poem: What’s her favorite toy?", "teddy bear", ["teddy bear", "car", "ball"], "poem-rosy", { passage: "It’s soft and it’s brown. It’s on my bed. I love it, I do!" }),
    mc("l5-02", "5", "Tim’s poem: What’s his favorite toy?", "car", ["kite", "car", "doll"], "poem-tim", { passage: "It’s red and it’s fast. Zoom, zoom, zoom! Wind it up, and off it goes!" }),
    mc("l5-03", "5", "Billy’s poem: What’s his favorite toy?", "ball", ["puzzle", "teddy bear", "ball"], "poem-billy", { passage: "It’s round and it’s blue. Bounce, bounce, bounce! I kick it, I do!" }),
    mc("l5-04", "5", "What color is Tim’s favorite toy?", "red", ["red", "blue", "brown"], "fast"),
    mc("l5-05", "5", "What color is Billy’s ball?", "blue", ["blue", "red", "brown"], "round"),
    tf("l5-06", "5", "Rosy’s teddy bear is on her bed.", "True", "poem-rosy"),
    tf("l5-07", "5", "Tim’s car is slow.", "False", "poem-tim", { hint: "Tim says: It’s red and it’s fast." }),
    tf("l5-08", "5", "Billy kicks his ball.", "True", "poem-billy"),
    mc("l5-09", "5", "A ball is ___.", "round", ["round", "soft", "fast"], "round"),
    mc("l5-10", "5", "A teddy bear is ___.", "soft", ["fast", "soft", "round"], "soft"),
    mc("l5-11", "5", "It’s my ___ toy.", "favorite", ["favorite", "fast", "poem"], "favorite"),
    mc("l5-12", "5", "Which one is right?", "It’s my favorite toy.", ["It’s my favorite toy.", "It’s my toy favorite.", "It’s favorite my toy."], "favorite"),
    bl("l5-13", "5", "It’s soft ___ it’s brown.", "and", ["and"], "soft"),
    sc("l5-14", "5", "It’s round and it’s blue."),

    /* Lesson 6 */
    mc("l6-01", "6", "Mai: My favorite toy is my ___.", "bike", ["bike", "kite", "doll"], "mai"),
    mc("l6-02", "6", "Leo: My favorite toy is my ___.", "train", ["car", "train", "ball"], "leo"),
    mc("l6-03", "6", "Anna: My favorite toy is my ___.", "puzzle", ["game", "puzzle", "teddy bear"], "anna"),
    mc("l6-04", "6", "What’s your favorite toy?", "My favorite toy is my kite.", ["My favorite toy is my kite.", "Yes, it is.", "It’s your kite."], "kite"),
    mc("l6-05", "6", "___ your favorite toy?", "What’s", ["What’s", "Is", "It’s"], "partner"),
    mc("l6-06", "6", "mydoll = ___", "my doll", ["my doll", "myd oll", "m ydoll"], "space"),
    mc("l6-07", "6", "yourcar = ___", "your car", ["you rcar", "your car", "yourc ar"], "space"),
    mc("l6-08", "6", "Which one is right?", "Is this your kite?", ["Is this your kite?", "isthisyourkite", "is this your kite"], "kite"),
    tf("l6-09", "6", "Billy’s favorite toy is his teddy bear.", "True", "billy-face"),
    tf("l6-10", "6", "my favorite toy has two words.", "False", "word", { hint: "my · favorite · toy: three words." }),
    mc("l6-11", "6", "How many words? My favorite toy is my train.", "six", ["six", "five", "seven"], "word"),
    bl("l6-12", "6", "Find the words: mybike", "my bike", ["my bike"], "bike"),
    sc("l6-13", "6", "What’s your favorite toy?"),
    sc("l6-14", "6", "My favorite toy is my train."),

    /* mixed */
    mc("mx-01", "mix", "Which one is a toy?", "puzzle", ["puzzle", "egg", "fig"], "puzzle"),
    mc("mx-02", "mix", "Which one is NOT a toy?", "goat", ["goat", "kite", "train"], "goat"),
    mc("mx-03", "mix", "Is this your car? (✗)", "No, it isn’t.", ["No, it isn’t.", "Yes, it is.", "No, it is."], "car"),
    mc("mx-04", "mix", "Which word starts with h?", "hat", ["hat", "egg", "bike"], "hat"),
    tf("mx-05", "mix", "egg, fig, goat and hat start with e, f, g and h.", "True"),
    sc("mx-06", "mix", "It’s my favorite toy."),
    bl("mx-07", "mix", "This is ___ teddy bear. (của mình)", "my", ["my"], "teddy-bear"),
    mc("mx-08", "mix", "Is this your bike? (✓)", "Yes, it is.", ["Yes, it is.", "No, it isn’t.", "Yes, it’s."], "bike"),
    mc("mx-09", "mix", "Here’s your car!", "Thank you!", ["Thank you!", "Oh no!", "No, it isn’t."], "story-4"),
    mc("mx-10", "mix", "What’s this?", "It’s a scooter.", ["It’s a scooter.", "It’s scooter a.", "Is a scooter."], "scooter"),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit2-toyworks", title: "Toyworks", titleWords: ["Toyworks"], course: "Family and Friends 1, Unit 2",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Grandpa’s old-fashioned tin-toy workshop, where wind-up toys are made on the workbench and handed to their owners: the mission is to find the right toy for every child",
      navigation: "a workshop pegboard with six big wind-up keys on pegs, one per lesson; each key rotates a notch per word tapped, and a fully wound key wears a ringed number tag; then riveted tin labels for the toy parade, the parts cabinet of questions and the rug games",
      signature: "owner tags: hold a toy up to a child and ask Is this your …?; the child answers Yes, it is. or No, it isn’t., and a right owner gets the toy in a gift box; the big review is a still toy parade on the shelf, and every right answer winds up one tin toy",
      fonts: ["Chonburi", "Be Vietnam Pro"],
      palette: [colors.accent2, colors.deep, colors.accent3, colors.accent1, colors.accent4, colors.paper],
      motifs: ["printed tin with rivets", "brass wind-up keys", "pegboard holes", "toy boxes with a cellophane window", "assembly cards with bolts and cogs"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Grandpa’s toy workshop: shelves of tin wind-up toys, a workbench with tools, and Rosy, Tim and Billy looking at the toys", line: "Find the right toy for every child: wind up every word and ask Is this your …?", lineVi: "Tìm đúng đồ chơi cho từng bạn: lên dây cót từng từ mới và hỏi Is this your …?", start: "Open the workshop", focus: "50% 45%" },
    guide: { name: "Grandpa", image: img("grandpa"), alt: "Grandpa the toymaker holding a big brass wind-up key and smiling", hello: "Hello! I’m Grandpa. Let’s find the right toy for everyone!", helloVi: "Chào các cháu! Ông đây. Cùng tìm đúng đồ chơi cho mọi người nhé!" },
    lessons,
    final: {
      intro: "The toy parade: every right answer winds up one tin toy.", introVi: "Đoàn diễu hành đồ chơi: mỗi câu đúng lên dây cót cho một đồ chơi.",
      stop: img("parade"),
      summary: [
        { lesson: "Grandpa’s Toyworks", lessonVi: "Xưởng đồ chơi của ông", cue: "Billy, is this your teddy bear?", cueVi: "Billy ơi, đây có phải gấu bông của cháu không?", reply: "Yes, it is! Thank you, Grandpa!", replyVi: "Dạ phải! Cháu cảm ơn ông!", key: "doll, ball, teddy bear, puzzle, car", keyVi: "búp bê, quả bóng, gấu bông, bộ xếp hình, ô tô" },
        { lesson: "Is this your ball?", lessonVi: "Đây có phải quả bóng của bạn không?", cue: "Is this your ball?", cueVi: "Đây có phải quả bóng của bạn không?", reply: "No, it isn’t.", replyVi: "Không phải.", key: "my doll, your car", keyVi: "my: của mình, your: của bạn" },
        { lesson: "Toys, toys, toys!", lessonVi: "Đồ chơi, đồ chơi, đồ chơi!", cue: "What’s this?", cueVi: "Cái gì đây?", reply: "It’s a kite. This is my kite.", replyVi: "Đó là con diều. Đây là con diều của mình.", key: "kite, bike, train, game, scooter", keyVi: "con diều, xe đạp, tàu hỏa, trò chơi, xe trượt" },
        { lesson: "A goat in a hat", lessonVi: "Chú dê đội mũ", cue: "E, e, egg! F, f, fig!", cueVi: "E: quả trứng. F: quả sung.", reply: "G, g, goat! H, h, hat!", replyVi: "G: con dê. H: cái mũ.", key: "E egg, F fig, G goat, H hat", keyVi: "Âm của chữ cái đầu" },
        { lesson: "Guess my toy!", lessonVi: "Đoán đồ chơi của mình!", cue: "It’s soft and it’s brown.", cueVi: "Nó mềm và có màu nâu.", reply: "It’s my favorite toy.", replyVi: "Đó là đồ chơi yêu thích nhất của mình.", key: "soft, fast, round: clues", keyVi: "mềm, nhanh, tròn: các gợi ý" },
        { lesson: "My favorite toys", lessonVi: "Đồ chơi yêu thích của mình", cue: "What’s your favorite toy?", cueVi: "Đồ chơi yêu thích nhất của bạn là gì?", reply: "My favorite toy is my bike.", replyVi: "Đồ chơi yêu thích nhất của mình là xe đạp.", key: "my doll: a space between words", keyVi: "Khoảng cách giữa các từ" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "wind-up",
      items: [
        { word: "doll", vi: "búp bê", image: img("doll") }, { word: "ball", vi: "quả bóng", image: img("ball") }, { word: "teddy bear", vi: "gấu bông", image: img("teddy-bear") },
        { word: "puzzle", vi: "bộ xếp hình", image: img("puzzle") }, { word: "car", vi: "ô tô", image: img("car") }, { word: "kite", vi: "con diều", image: img("kite") },
        { word: "bike", vi: "xe đạp", image: img("bike") }, { word: "train", vi: "tàu hỏa", image: img("train") }, { word: "game", vi: "trò chơi", image: img("game") },
        { word: "scooter", vi: "xe trượt", image: img("scooter") },
      ],
      board: "{n} of {total} toys wound up", boardVi: "Đã lên dây cót {n}/{total} đồ chơi",
      got: "Click, click, whirr! The {word} joins the parade!", gotVi: "Tách, tách, rè rè! Đồ chơi {vi} nhập vào đoàn diễu hành!",
      all: "Every toy is wound up. The toy parade marches off!", allVi: "Mọi đồ chơi đã lên dây cót. Đoàn diễu hành đồ chơi xuất phát!",
      some: "Keep going: a right answer winds up a toy.", someVi: "Tiếp tục nào: câu đúng sẽ lên dây cót một đồ chơi.",
      again: "Stop the parade and play again", againVi: "Dừng diễu hành và chơi lại",
      how: "Answer the question. A right answer winds up one toy.",
      finish: "Hooray for the toy parade!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
