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

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "doll", options: ["doll", "ball", "car"], image: "assets/img/doll.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "ball", options: ["puzzle", "ball", "doll"], image: "assets/img/ball.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "teddy bear", options: ["teddy bear", "car", "puzzle"], image: "assets/img/teddy-bear.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "puzzle", options: ["ball", "doll", "puzzle"], image: "assets/img/puzzle.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "car", options: ["car", "teddy bear", "ball"], image: "assets/img/car.webp" },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: There is a doll at Grandpa’s Toyworks.", passage: "Grandpa: Welcome to my Toyworks! Rosy: Look! A doll, a puzzle and a car! Billy: And a ball!", answer: "True", image: "assets/img/story-1.webp", hint: "Read what Rosy says." },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: The teddy bear is Tim’s.", passage: "Grandpa: Billy, is this your teddy bear? Billy: Yes, it is! Thank you, Grandpa!", answer: "False", image: "assets/img/story-2.webp", hint: "Grandpa asks Billy: Is this your teddy bear? Billy: Yes, it is!" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: The doll is Rosy’s.", passage: "Tim: Is this my doll? Rosy: No, it isn’t! It’s my doll!", answer: "True", image: "assets/img/story-3.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Grandpa ask Billy?", passage: "Grandpa: Billy, is this your teddy bear? Billy: Yes, it is! Thank you, Grandpa!", answer: "Is this your teddy bear?", options: ["Is this your teddy bear?", "Is this your car?", "Is this my doll?"], image: "assets/img/story-2.webp", hint: "Read Grandpa’s words." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Whose doll is it?", passage: "Tim: Is this my doll? Rosy: No, it isn’t! It’s my doll!", answer: "Rosy’s", options: ["Rosy’s", "Tim’s", "Billy’s"], image: "assets/img/story-3.webp", hint: "Who says “my doll”?" },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What does Tim lose?", passage: "Tim: Oh no! My car! Billy: Here’s your car, Tim!", answer: "his car", options: ["his car", "his ball", "his puzzle"], image: "assets/img/story-4.webp", hint: "Read what Tim says." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "Who has Tim’s car?", passage: "Tim: Oh no! My car! Billy: Here’s your car, Tim!", answer: "Billy", options: ["Billy", "Rosy", "Grandpa"], image: "assets/img/story-4.webp", hint: "Who says “Here’s your car”?" },
    { id: "l1-13", lesson: "1", mode: "mc", prompt: "Rosy: Look! A doll, a puzzle ___ a car!", answer: "and", options: ["and", "is", "it"], image: "assets/img/story-1.webp" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Is this your teddy bear?", words: ["Is", "this", "your", "teddy", "bear?"] },
    { id: "l1-15", lesson: "1", mode: "blank", prompt: "Billy, here’s your ball! Billy: Thank ___!", answer: "you", image: "assets/img/ball.webp", accept: ["you"], hint: "Thank ___!" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Rosy (her doll): This is ___ doll.", answer: "my", options: ["my", "your", "it"], image: "assets/img/my-doll.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "Rosy (Tim’s car): This is ___ car.", answer: "your", options: ["my", "your", "is"], image: "assets/img/your-car.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "___ this your ball?", answer: "Is", options: ["Is", "It", "My"], image: "assets/img/is-this-your.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Is this your teddy bear? (✓)", answer: "Yes, it is.", options: ["Yes, it is.", "No, it isn’t.", "Yes, it’s."], image: "assets/img/yes-it-is.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Is this your doll? (✗)", answer: "No, it isn’t.", options: ["No, it isn’t.", "Yes, it is.", "No, it is."], image: "assets/img/no-it-isnt.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "isn’t = ___", answer: "is not", options: ["is not", "it not", "is it"] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Is this your kite?", options: ["Is this your kite?", "This your is kite?", "Is your this kite?"], image: "assets/img/kite.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Yes, it is.", options: ["Yes, it is.", "Yes, it’s.", "Yes, is it."], image: "assets/img/yes-it-is.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "This is my car. Is this ___ car, too?", answer: "your", options: ["your", "you", "I"], image: "assets/img/car.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Is this your ball?", options: ["Is this your ball?", "Is this you ball?", "Is your this ball?"], image: "assets/img/ball.webp" },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "No, it ___. It’s my doll!", answer: "isn’t", options: ["isn’t", "is", "it’s"], hint: "Look at “no”.", image: "assets/img/doll.webp" },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "Is this your puzzle? No, it ___.", answer: "isn’t", accept: ["isn’t", "isn't", "is not"], image: "assets/img/puzzle.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Is this your ball?", words: ["Is", "this", "your", "ball?"] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "This is my doll.", words: ["This", "is", "my", "doll."] },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "No, it isn’t.", words: ["No,", "it", "isn’t."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "kite", options: ["kite", "bike", "game"], image: "assets/img/kite.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "bike", options: ["train", "bike", "scooter"], image: "assets/img/bike.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "train", options: ["car", "game", "train"], image: "assets/img/train.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "game", options: ["game", "puzzle", "kite"], image: "assets/img/game.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "scooter", options: ["bike", "scooter", "car"], image: "assets/img/scooter.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "The children sing about toys. Which toy is in the song?", passage: "Wind it up, wind it up, round and round! A kite, a bike and a train! Wind it up, wind it up, round and round! A game and a scooter! Is this your scooter? Yes, it is! My scooter!", answer: "a scooter", options: ["a scooter", "a doll", "a ball"], image: "assets/img/song.webp", hint: "Read the song again." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "What’s this? ___ a train.", answer: "It’s", options: ["It’s", "Is", "My"], image: "assets/img/train.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "This is ___ bike.", answer: "my", options: ["my", "a my", "is"], image: "assets/img/bike.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "This is my kite.", options: ["This is my kite.", "This is my a kite.", "This my is kite."], image: "assets/img/kite.webp" },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: You ride a scooter.", answer: "True", image: "assets/img/scooter.webp" },
    { id: "l3-11", lesson: "3", mode: "tf", prompt: "True or False: You ride a kite.", answer: "False", image: "assets/img/kite.webp", hint: "It goes up in the sky." },
    { id: "l3-12", lesson: "3", mode: "mc", prompt: "A kite, a bike and a ___!", answer: "train", options: ["train", "game", "scooter"], image: "assets/img/train.webp", hint: "Look at the picture." },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "What’s this? It’s a ___. (con diều)", answer: "kite", accept: ["kite"], image: "assets/img/kite.webp" },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Is this your scooter?", words: ["Is", "this", "your", "scooter?"] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which letter? _gg", answer: "e", options: ["e", "f", "h"], image: "assets/img/egg.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which letter? _ig", answer: "f", options: ["g", "f", "e"], image: "assets/img/fig.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which letter? _oat", answer: "g", options: ["h", "g", "f"], image: "assets/img/goat.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which letter? _at", answer: "h", options: ["h", "e", "g"], image: "assets/img/hat.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "goat", options: ["goat", "hat", "egg"], image: "assets/img/goat.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "fig", options: ["egg", "fig", "goat"], image: "assets/img/fig.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "H is for ___.", answer: "hat", options: ["hat", "egg", "fig"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "E is for ___.", answer: "egg", options: ["goat", "egg", "hat"] },
    { id: "l4-09", lesson: "4", mode: "tf", prompt: "True or False: goat starts with g.", answer: "True", image: "assets/img/goat.webp" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: fig starts with h.", answer: "False", image: "assets/img/fig.webp", hint: "fig starts with f: f-i-g." },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "Who is in the hat?", passage: "Look! A goat in a hat! A goat, a hat, an egg and a fig!", answer: "a goat", options: ["a goat", "an egg", "a fig"], image: "assets/img/chant.webp", hint: "Read the first line." },
    { id: "l4-12", lesson: "4", mode: "mc", prompt: "Which word starts with g?", answer: "game", options: ["game", "kite", "ball"] },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "Type the missing letter: _at", answer: "h", accept: ["h"], image: "assets/img/hat.webp" },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Look! A goat in a hat!", words: ["Look!", "A", "goat", "in", "a", "hat!"] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Rosy’s poem: What’s her favorite toy?", passage: "It’s soft and it’s brown. It’s on my bed. I love it, I do!", answer: "teddy bear", options: ["teddy bear", "car", "ball"], image: "assets/img/poem-rosy.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Tim’s poem: What’s his favorite toy?", passage: "It’s red and it’s fast. Zoom, zoom, zoom! Wind it up, and off it goes!", answer: "car", options: ["kite", "car", "doll"], image: "assets/img/poem-tim.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Billy’s poem: What’s his favorite toy?", passage: "It’s round and it’s blue. Bounce, bounce, bounce! I kick it, I do!", answer: "ball", options: ["puzzle", "teddy bear", "ball"], image: "assets/img/poem-billy.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What color is Tim’s favorite toy?", passage: "It’s red and it’s fast. Zoom, zoom, zoom! Wind it up, and off it goes! What’s my favorite toy?", answer: "red", options: ["red", "blue", "brown"], hint: "Read the first line." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What color is Billy’s ball?", passage: "It’s round and it’s blue. Bounce, bounce, bounce! I kick it, I do! What’s my favorite toy?", answer: "blue", options: ["blue", "red", "brown"], hint: "Read the first line." },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: Rosy’s teddy bear is on her bed.", passage: "It’s soft and it’s brown. It’s on my bed. I love it, I do! What’s my favorite toy?", answer: "True", image: "assets/img/poem-rosy.webp" },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Tim’s car is slow.", passage: "It’s red and it’s fast. Zoom, zoom, zoom! Wind it up, and off it goes! What’s my favorite toy?", answer: "False", image: "assets/img/poem-tim.webp", hint: "Tim says: It’s red and it’s fast." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: Billy kicks his ball.", passage: "It’s round and it’s blue. Bounce, bounce, bounce! I kick it, I do! What’s my favorite toy?", answer: "True", image: "assets/img/poem-billy.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "A ball is ___.", answer: "round", options: ["round", "soft", "fast"], image: "assets/img/round.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "A teddy bear is ___.", answer: "soft", options: ["fast", "soft", "round"], image: "assets/img/soft.webp" },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "It’s my ___ toy.", answer: "favorite", options: ["favorite", "fast", "poem"], image: "assets/img/favorite.webp" },
    { id: "l5-12", lesson: "5", mode: "mc", prompt: "Which one is right?", answer: "It’s my favorite toy.", options: ["It’s my favorite toy.", "It’s my toy favorite.", "It’s favorite my toy."], image: "assets/img/favorite.webp" },
    { id: "l5-13", lesson: "5", mode: "blank", prompt: "It’s soft ___ it’s brown.", answer: "and", accept: ["and"], image: "assets/img/soft.webp" },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It’s round and it’s blue.", words: ["It’s", "round", "and", "it’s", "blue."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Mai: “Hi, I’m Mai. My favorite toy is my bike.” What does Mai like?", answer: "her bike", options: ["her bike", "her kite", "her doll"], hint: "Find the toy word." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Leo: “Hello, I’m Leo. My favorite toy is my train.” What does Leo like?", answer: "his train", options: ["his car", "his train", "his ball"], hint: "Find the toy word." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Anna: “Hi, I’m Anna. My favorite toy is my puzzle.” What does Anna like?", answer: "her puzzle", options: ["her game", "her puzzle", "her teddy bear"], hint: "Find the toy word." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s your favorite toy?", answer: "My favorite toy is my kite.", options: ["My favorite toy is my kite.", "Yes, it is.", "It’s your kite."], image: "assets/img/kite.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "___ your favorite toy?", answer: "What’s", options: ["What’s", "Is", "It’s"], image: "assets/img/partner.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "mydoll = ___", answer: "my doll", options: ["my doll", "myd oll", "m ydoll"], image: "assets/img/space.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "yourcar = ___", answer: "your car", options: ["you rcar", "your car", "yourc ar"], image: "assets/img/space.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "This is my kite.", options: ["This is my kite.", "this is my kite.", "This is my kite"], image: "assets/img/kite.webp", hint: "Big letter first, full stop last." },
    { id: "l6-09", lesson: "6", mode: "tf", prompt: "True or False: Billy’s favorite toy is his train.", passage: "I’m Billy. My favorite toy is my teddy bear.", answer: "False", image: "assets/img/billy-face.webp", hint: "Read the last words." },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "How many words? My favorite toy", answer: "three", options: ["three", "two", "four"], image: "assets/img/word.webp", hint: "Count the words." },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "How many words? My favorite toy is my train.", answer: "six", options: ["six", "five", "seven"], image: "assets/img/word.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Find the words: mybike", answer: "my bike", accept: ["my bike"], image: "assets/img/bike.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What’s your favorite toy?", words: ["What’s", "your", "favorite", "toy?"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "My favorite toy is my train.", words: ["My", "favorite", "toy", "is", "my", "train."] },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which one is a toy?", answer: "puzzle", options: ["puzzle", "egg", "fig"], image: "assets/img/puzzle.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which one is NOT a toy?", answer: "goat", options: ["goat", "kite", "train"], image: "assets/img/goat.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Is this your car? (✗)", answer: "No, it isn’t.", options: ["No, it isn’t.", "Yes, it is.", "No, it is."], image: "assets/img/car.webp" },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Which word starts with h?", answer: "hat", options: ["hat", "egg", "bike"] },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Which word starts with f?", answer: "fig", options: ["fig", "hat", "goat"], hint: "f, f, …" },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "It’s my favorite toy.", words: ["It’s", "my", "favorite", "toy."] },
    { id: "mx-07", lesson: "mix", mode: "blank", prompt: "This is ___ teddy bear. (của mình)", answer: "my", accept: ["my"], image: "assets/img/teddy-bear.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "Is this your bike? (✓)", answer: "Yes, it is.", options: ["Yes, it is.", "No, it isn’t.", "Yes, it’s."], image: "assets/img/bike.webp" },
    { id: "mx-09", lesson: "mix", mode: "mc", prompt: "Here’s your car!", answer: "Thank you!", options: ["Thank you!", "Oh no!", "No, it isn’t."], image: "assets/img/story-4.webp" },
    { id: "mx-10", lesson: "mix", mode: "mc", prompt: "What’s this?", answer: "It’s a scooter.", options: ["It’s a scooter.", "It’s scooter a.", "Is a scooter."], image: "assets/img/scooter.webp" },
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
    questions: QUESTIONS,
  };
})();
