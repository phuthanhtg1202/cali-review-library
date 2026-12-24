/* Crab Club Beach, Family and Friends 1 Unit 15 “Let’s play ball!” (Cali Book 1, Student Book pages 120–125).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/beach.js.
   The pictures under assets/img/ start as blank placeholders: ART-PROMPTS.md has the prompt for each one.
   The song (page 122), the phonics chant (page 123) and the postcard (page 124) are retold in our own words. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#8c3a10", accent1: "#ffe08a", accent2: "#0f6f86", accent3: "#9fe3d6", accent4: "#b0306a", paper: "#fff6e5", ink: "#2a1a14" };

  const story = {
    title: "Let’s play ball!", titleVi: "Cùng chơi bóng nào!", right: ["Rosy", "Grandma", "Dad"],
    panels: [
      { image: img("story-1"), alt: "The family has a picnic on the beach; Tim holds a red shovel and a pail and calls to Rosy", lines: [
        ["Tim", "Come on. Let’s make a sandcastle!", "Đi nào. Cùng xây lâu đài cát nhé!"],
        ["Rosy", "That’s a good idea.", "Ý hay đấy."]] },
      { image: img("story-2"), alt: "Billy holds up a big striped beach ball to Grandma in her deck chair, then throws it", lines: [
        ["Billy", "Let’s play ball, Grandma!", "Cùng chơi bóng đi bà ơi!"],
        ["Grandma", "Great. OK!", "Tuyệt. Được thôi!"],
        ["Billy", "Catch, Grandma!", "Bắt này, bà ơi!"],
        ["Grandma", "Wait, Billy!", "Đợi đã, Billy!"]] },
      { image: img("story-3"), alt: "The beach ball lands on the sandcastle and knocks it down; Tim is sad, Billy says sorry, Dad smiles", lines: [
        ["Tim", "Oh no.", "Ôi không."],
        ["Billy", "Sorry.", "Con xin lỗi."],
        ["Dad", "It’s OK. Let’s make another sandcastle together!", "Không sao đâu. Cả nhà cùng xây một lâu đài cát khác nào!"]] },
      { image: img("story-4"), alt: "The whole family stands proudly around a big new sandcastle with a white flag on top", lines: [
        ["Rosy", "Look at our sandcastle now!", "Nhìn lâu đài cát của chúng mình bây giờ này!"]] },
    ],
  };

  /* the Beach Bag builder: pick a beach game, then a friendly answer. Every combination has a row. */
  const games = [
    ["make a sandcastle", "make-sandcastle", "[key:make] [plain:a sandcastle]", "Cùng xây lâu đài cát nhé."],
    ["play ball", "play-ball", "[key:play] [plain:ball]", "Cùng chơi bóng nhé."],
    ["swim in the ocean", "swim-ocean", "[key:swim] [plain:in the ocean]", "Cùng bơi ở biển nhé."],
    ["find shells", "find-shells", "[key:find] [plain:shells]", "Cùng đi tìm vỏ sò nhé."],
  ];
  const replies = [["That’s a good idea.", "Ý hay đấy."], ["Great. OK!", "Tuyệt. Được thôi!"]];
  const builder = {
    how: "Pick a beach game, then an answer. Tap a coloured block to hear it.",
    howVi: "Chọn một trò chơi ở biển, rồi chọn câu đáp. Chạm vào khối màu để nghe.",
    pickers: [
      { label: "Pick a game", labelVi: "Chọn trò chơi", options: games.map((g) => ({ label: g[0], image: img(g[1]) })) },
      { label: "Say yes", labelVi: "Đồng ý", options: replies.map((r) => ({ label: r[0] })) },
    ],
    rows: games.flatMap((g, i) => replies.map((r, j) => ({
      pick: [i, j], q: `[who:Let|be:’s] ${g[2]}!`, a: j === 0 ? "[who:That|be:’s] [plain:a good idea]." : "[plain:Great.] [key:OK]!",
      qVi: g[3], aVi: r[1], image: img(g[1]), tag: g[0] }))),
    legend: [["who", "Let’s = let us"], ["key", "the doing word"], ["plain", "the rest"], ["be", "’s"]],
    askLabel: "Ask", askLabelVi: "Rủ", answerLabel: "Answer", answerLabelVi: "Đáp",
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 120) ---------- */
    {
      id: "1", title: "At the beach", titleVi: "Ở bãi biển", sub: "Beach words and the sandcastle story", subVi: "Từ vựng về biển và truyện lâu đài cát",
      stop: img("sandcastle"), page: 120, cols: 3,
      words: [
        w("sandcastle", "lâu đài cát", "sandcastle", "Let’s make a sandcastle!", "Cùng xây lâu đài cát nhé!"),
        w("beach", "bãi biển", "beach", "The beach is big.", "Bãi biển thật rộng."),
        w("crab", "con cua", "crab", "Look! A crab!", "Nhìn kìa! Một con cua!"),
        w("the ocean", "đại dương, biển", "ocean", "The ocean is blue.", "Biển màu xanh."),
        w("boat", "con thuyền", "boat", "I can see a boat.", "Mình nhìn thấy một con thuyền."),
        w("shell", "vỏ sò", "shell", "I have a pink shell.", "Mình có một vỏ sò màu hồng."),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Rủ bạn", title: "Let’s …!", titleVi: "Cùng … nhé!", formula: "Let’s + make + a sandcastle!",
          arrows: [["make a sandcastle", "Let’s make a sandcastle!", "Muốn rủ ai cùng làm → đặt Let’s ở đầu câu."], ["play ball", "Let’s play ball!", "Đổi việc làm, giữ nguyên Let’s."]],
          en: "Say Let’s to ask a friend to do it with you.", vi: "Nói Let’s để rủ bạn cùng làm.", image: img("story-1"),
          examples: [["Let’s make a sandcastle!", "Cùng xây lâu đài cát nhé!"], ["Let’s play ball, Grandma!", "Cùng chơi bóng đi bà ơi!"]] },
        { step: "Step 2 · Say yes · Đồng ý", title: "That’s a good idea.", titleVi: "Ý hay đấy.", formula: "Let’s …! → That’s a good idea. / Great. OK!",
          arrows: [["Let’s make a sandcastle!", "That’s a good idea.", "Bạn rủ → em đồng ý: That’s a good idea."], ["Let’s play ball!", "Great. OK!", "Cũng có thể đáp: Great. OK!"]],
          en: "Say yes in a happy way.", vi: "Đồng ý thật vui vẻ.", image: img("story-2"),
          examples: [["That’s a good idea.", "Ý hay đấy."], ["Great. OK!", "Tuyệt. Được thôi!"]] },
        { step: "Step 3 · Oops · Lỡ tay", title: "Sorry. It’s OK.", titleVi: "Xin lỗi. Không sao.", formula: "Sorry. → It’s OK.",
          arrows: [["Oops!", "Sorry.", "Lỡ làm hỏng → nói Sorry."], ["Sorry.", "It’s OK.", "Bạn xin lỗi → đáp It’s OK."]],
          en: "Say sorry, and say it’s OK.", vi: "Nói xin lỗi, và đáp không sao.", image: img("story-3"),
          examples: [["Sorry.", "Con xin lỗi."], ["It’s OK. Let’s make another sandcastle together!", "Không sao. Cùng xây lâu đài cát khác nào!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask a friend", build: [["[who:Let|be:’s]", "cùng … nhé"], ["[key:make]", "xây, làm"], ["[plain:a sandcastle]!", "một lâu đài cát"]], vi: "Cùng xây lâu đài cát nhé!" },
        { step: 1, pair: ["Let’s", "Let us"], vi: "Let’s là cách nói ngắn của Let us", say: "Let’s. Let us." },
        { step: 1, image: img("story-2"), top: "Play ball", line: "[who:Let|be:’s] [key:play] [plain:ball]!", vi: "Cùng chơi bóng nhé!" },
        { step: 2, image: img("story-1"), top: "Say yes", build: [["[who:That|be:’s]", "đó là"], ["[plain:a good idea].", "một ý hay"]], vi: "Ý hay đấy." },
        { step: 2, image: img("story-2"), top: "Say yes", line: "[plain:Great.] [key:OK]!", vi: "Tuyệt. Được thôi!" },
        { step: 3, image: img("story-3"), top: "Oops!", line: "[key:Sorry].", line2: "[who:It|be:’s] [plain:OK].", vi: "Xin lỗi. Không sao đâu." },
        { step: 1, image: img("story-4"), ask: { q: "[who:Let|be:’s] [key:…] [plain:a sandcastle]!", a: "[who:Let|be:’s] [key:make] [plain:a sandcastle]!" }, vi: "Cùng … lâu đài cát nhé!", aVi: "Cùng xây lâu đài cát nhé!" },
      ] },
      oops: { wrong: "Let’s makes a sandcastle!", right: "Let’s make a sandcastle!", tip: "After Let’s, the doing word has no s.", tipVi: "Sau Let’s, động từ không thêm s." },
    },

    /* ---------- Lesson 2 · Grammar (page 121) ---------- */
    {
      id: "2", title: "Let’s play!", titleVi: "Cùng chơi nào!", sub: "Ask a friend to play, and say yes", subVi: "Rủ bạn cùng chơi và đồng ý",
      stop: img("play-ball"), page: 121, cols: 4,
      words: [
        w("make a sandcastle", "xây lâu đài cát", "make-sandcastle", "Let’s make a sandcastle.", "Cùng xây lâu đài cát nhé."),
        w("play ball", "chơi bóng", "play-ball", "Let’s play ball.", "Cùng chơi bóng nhé."),
        w("swim in the ocean", "bơi ở biển", "swim-ocean", "Let’s swim in the ocean.", "Cùng bơi ở biển nhé."),
        w("find shells", "tìm vỏ sò", "find-shells", "Let’s find shells.", "Cùng đi tìm vỏ sò nhé."),
      ],
      builder,
      grammar: { title: "Let’s + doing word", titleVi: "Let’s + động từ", steps: [
        { step: "Step 1 · Let’s · Cùng … nhé", title: "Let’s make a sandcastle.", titleVi: "Cùng xây lâu đài cát nhé.", formula: "Let’s + doing word + thing",
          arrows: [["make", "Let’s make", "Đặt Let’s trước động từ."], ["Let’s make", "Let’s make a sandcastle.", "Thêm thứ em muốn làm."]],
          en: "Let’s, then the doing word.", vi: "Let’s, rồi đến động từ.", images: [img("make-sandcastle"), img("play-ball")],
          examples: [["Let’s make a sandcastle.", "Cùng xây lâu đài cát nhé."], ["Let’s play ball.", "Cùng chơi bóng nhé."]] },
        { step: "Step 2 · Where · Ở đâu", title: "Let’s swim in the ocean.", titleVi: "Cùng bơi ở biển nhé.", formula: "Let’s + doing word + in the + place",
          arrows: [["swim", "Let’s swim", "Let’s + động từ."], ["the ocean", "in the ocean", "Ở đâu → in the + nơi chốn."]],
          en: "Say where with in the.", vi: "Nói ở đâu bằng in the.", image: img("swim-ocean"),
          examples: [["Let’s swim in the ocean.", "Cùng bơi ở biển nhé."], ["Let’s find shells.", "Cùng đi tìm vỏ sò nhé."]] },
        { step: "Step 3 · Say yes · Đồng ý", title: "That’s a good idea.", titleVi: "Ý hay đấy.", formula: "Let’s + … → That’s a good idea. / Great. OK!",
          arrows: [["Let’s find shells.", "That’s a good idea.", "Bạn rủ → đáp That’s a good idea."], ["Let’s play ball.", "Great. OK!", "Hoặc đáp Great. OK!"]],
          en: "A friend asks. You say yes.", vi: "Bạn rủ. Em đồng ý.", images: [img("find-shells"), img("play-ball")],
          examples: [["Let’s find shells. That’s a good idea.", "Cùng tìm vỏ sò nhé. Ý hay đấy."], ["Let’s play ball. Great. OK!", "Cùng chơi bóng nhé. Tuyệt. Được thôi!"]] },
      ], slides: [
        { step: 1, image: img("make-sandcastle"), top: "Let’s", build: [["[who:Let|be:’s]", "cùng … nhé"], ["[key:make]", "xây"], ["[plain:a sandcastle].", "một lâu đài cát"]], vi: "Cùng xây lâu đài cát nhé." },
        { step: 1, image: img("play-ball"), top: "Play", line: "[who:Let|be:’s] [key:play] [plain:ball].", vi: "Cùng chơi bóng nhé." },
        { step: 1, bad: "Let’s to play ball.", line: "[who:Let|be:’s] [key:play] [plain:ball].", vi: "Không dùng to sau Let’s." },
        { step: 2, image: img("swim-ocean"), top: "In the ocean", build: [["[who:Let|be:’s]", "cùng … nhé"], ["[key:swim]", "bơi"], ["[plain:in the ocean].", "ở biển"]], vi: "Cùng bơi ở biển nhé." },
        { step: 2, image: img("find-shells"), top: "Find", line: "[who:Let|be:’s] [key:find] [plain:shells].", vi: "Cùng đi tìm vỏ sò nhé." },
        { step: 3, image: img("find-shells"), top: "Say yes", line: "[who:That|be:’s] [plain:a good idea].", vi: "Cùng tìm vỏ sò nhé? Ý hay đấy!" },
        { step: 3, image: img("play-ball"), ask: { q: "[who:Let|be:’s] [key:play] [plain:ball].", a: "[plain:Great.] [key:OK]!" }, vi: "Em đáp thế nào?", aVi: "Tuyệt. Được thôi!" },
        { step: 2, image: img("swim-ocean"), ask: { q: "[who:Let|be:’s] [key:swim] [plain:in the …].", a: "[who:Let|be:’s] [key:swim] [plain:in the ocean]." }, vi: "Cùng bơi ở … nhé.", aVi: "Cùng bơi ở biển nhé." },
      ] },
      oops: { wrong: "Let’s swim in ocean.", right: "Let’s swim in the ocean.", tip: "Say in the ocean.", tipVi: "Nói in the ocean (có the)." },
    },

    /* ---------- Lesson 3 · Song (page 122): new beach things; the song is retold in our own words ---------- */
    {
      id: "3", title: "My beach bag", titleVi: "Túi đồ đi biển", sub: "Things for a beach day, and a beach song", subVi: "Đồ dùng đi biển và bài hát về biển",
      stop: img("pail"), page: 122, cols: 5,
      words: [
        w("sunscreen", "kem chống nắng", "sunscreen", "Don’t forget your sunscreen.", "Đừng quên kem chống nắng nhé."),
        w("bat", "gậy bóng chày", "bat", "I have a ball and a bat.", "Mình có một quả bóng và một cây gậy."),
        w("ice pop", "kem que", "ice-pop", "I have an ice pop.", "Mình có một que kem."),
        w("pail", "cái xô", "pail", "This is my red pail.", "Đây là cái xô màu đỏ của mình."),
        w("shovel", "cái xẻng", "shovel", "This is my blue shovel.", "Đây là cái xẻng màu xanh của mình."),
      ],
      story: { title: "Our beach song", titleVi: "Bài hát đi biển của chúng mình", right: ["Class"], panels: [
        { image: img("song-1"), alt: "Rosy and Tim pack a beach bag with sunscreen, a hat, a pail and a shovel under a big sun", lines: [
          ["Singer", "Sun, sun, a sunny day! We go to the beach to play.", "Nắng ơi, ngày nắng đẹp! Chúng mình ra biển chơi."],
          ["Class", "Sunscreen on! Hat on, too! Pail and shovel, red and blue!", "Thoa kem chống nắng! Đội mũ nữa! Xô và xẻng, đỏ và xanh!"]] },
        { image: img("song-2"), alt: "The children play with a bat and ball on the sand and eat yellow and pink ice pops", lines: [
          ["Singer", "Bat and ball, one, two, three! Play with me by the sea!", "Gậy và bóng, một, hai, ba! Chơi với mình bên biển nhé!"],
          ["Class", "Ice pop, yellow! Ice pop, pink! Yum, yum, yum! Let’s have a drink!", "Kem que vàng! Kem que hồng! Ngon quá! Cùng uống nước nào!"]] },
      ] },
      grammar: { title: "My beach things", titleVi: "Đồ đi biển của mình", steps: [
        { step: "Step 1 · Remember · Nhớ mang", title: "Don’t forget your sunscreen.", titleVi: "Đừng quên kem chống nắng.", formula: "Don’t forget + your + thing",
          arrows: [["sunscreen", "your sunscreen", "Đồ của bạn → thêm your."], ["your sunscreen", "Don’t forget your sunscreen.", "Nhắc bạn mang theo → Don’t forget."]],
          en: "Tell a friend to take it.", vi: "Nhắc bạn mang theo đồ.", images: [img("sunscreen"), img("pail")],
          examples: [["Don’t forget your sunscreen.", "Đừng quên kem chống nắng nhé."], ["Don’t forget your pail.", "Đừng quên cái xô nhé."]] },
        { step: "Step 2 · a or an · a hay an", title: "a pail, an ice pop", titleVi: "a hay an", formula: "a + thing · an + a, e, i, o, u",
          arrows: [["pail", "a pail", "Một đồ vật → thêm a."], ["ice pop", "an ice pop", "Bắt đầu bằng a, e, i, o, u → dùng an."]],
          en: "Use an before a, e, i, o, u.", vi: "Dùng an trước a, e, i, o, u.", images: [img("pail"), img("ice-pop")],
          examples: [["I have a pail and a shovel.", "Mình có một cái xô và một cái xẻng."], ["I have an ice pop.", "Mình có một que kem."]] },
      ], slides: [
        { step: 1, image: img("sunscreen"), top: "Remember", build: [["[key:Don’t forget]", "đừng quên"], ["[who:your]", "của bạn"], ["[plain:sunscreen].", "kem chống nắng"]], vi: "Đừng quên kem chống nắng nhé." },
        { step: 1, pair: ["Don’t", "Do not"], vi: "Don’t là cách nói ngắn của Do not", say: "Don’t. Do not." },
        { step: 1, image: img("shovel"), top: "Your shovel", line: "[key:Don’t forget] [who:your] [plain:shovel].", vi: "Đừng quên cái xẻng nhé." },
        { step: 2, image: img("pail"), top: "a", line: "[plain:a] [key:pail]", vi: "một cái xô" },
        { step: 2, image: img("ice-pop"), top: "an", line: "[plain:an] [key:ice pop]", vi: "i đứng đầu → dùng an" },
        { step: 2, bad: "I have a ice pop.", line: "[who:I] [be:have] [plain:an] [key:ice pop].", vi: "ice bắt đầu bằng i → an." },
        { step: 2, image: img("bat"), ask: { q: "[who:I] [be:have] [plain:…] [key:bat].", a: "[who:I] [be:have] [plain:a] [key:bat]." }, vi: "a hay an?", aVi: "Mình có một cây gậy." },
      ] },
      oops: { wrong: "Don’t forget you sunscreen.", right: "Don’t forget your sunscreen.", tip: "Say your for a friend’s things.", tipVi: "Đồ của bạn thì nói your." },
    },

    /* ---------- Lesson 4 · Phonics (page 123): u in the middle; the chant is retold in our own words ---------- */
    {
      id: "4", title: "Bug on a rug", titleVi: "Con bọ trên tấm thảm", sub: "The sound u in the middle of a word", subVi: "Âm u ở giữa từ",
      stop: img("bug"), page: 123, cols: 3,
      words: [
        w("rug", "tấm thảm", "rug", "A bug is on the rug.", "Có một con bọ trên tấm thảm.", { tag: "u" }),
        w("bug", "con bọ", "bug", "Look at the bug.", "Nhìn con bọ kìa.", { tag: "u" }),
        w("sun", "mặt trời", "sun", "Here is the sun.", "Mặt trời đây rồi.", { tag: "u" }),
        w("fun", "vui", "fun", "Let’s have fun!", "Cùng vui chơi nào!", { tag: "u" }),
        w("pin", "cái ghim", "pin", "pin has i in the middle.", "pin có âm i ở giữa.", { tag: "i" }),
        w("pot", "cái nồi", "pot", "pot has o in the middle.", "pot có âm o ở giữa.", { tag: "o" }),
      ],
      story: { title: "The bug chant", titleVi: "Bài đồng dao con bọ", right: [], panels: [
        { image: img("chant-1"), alt: "Billy sits on a red rug in the garden and looks at a little black bug on his hand", lines: [
          ["Chant", "A bug, a bug, on my red rug.", "Một con bọ, con bọ, trên tấm thảm đỏ của mình."],
          ["Chant", "Hug, hug, hug the little bug!", "Ôm, ôm, ôm con bọ nhỏ nào!"]] },
        { image: img("chant-2"), alt: "Billy stands on the rug in the sunshine and the bug sits on his hand", lines: [
          ["Chant", "The sun, the sun, it’s time to run.", "Mặt trời, mặt trời, đến giờ chạy rồi."],
          ["Chant", "Run in the sun. Fun, fun, fun!", "Chạy dưới nắng. Vui, vui, vui!"]] },
      ] },
      grammar: { kind: "talk", title: "Sounds", titleVi: "Âm", steps: [
        { step: "Step 1 · u", title: "u in the middle", titleVi: "u ở giữa từ", formula: "letter + u + letter: r + u + g → rug",
          arrows: [["r _ g", "rug", "Nghe âm u ngắn ở giữa: /ʌ/."], ["b _ g", "bug", "Đổi chữ đầu, giữ u ở giữa."]],
          en: "Say u like a short uh.", vi: "Đọc u ngắn như “ă”.", images: [img("rug"), img("bug")],
          examples: [["rug", "tấm thảm"], ["bug", "con bọ"], ["Look at the bug.", "Nhìn con bọ kìa."]] },
        { step: "Step 2 · Blend · Ghép âm", title: "s – u – n", titleVi: "Ghép ba âm", formula: "s + u + n → sun · f + u + n → fun",
          arrows: [["s, u, n", "sun", "Đọc từng âm rồi ghép lại."], ["sun", "fun", "Đổi s thành f → fun."]],
          en: "Say the three sounds, then the word.", vi: "Đọc ba âm, rồi đọc cả từ.", images: [img("sun"), img("fun")],
          examples: [["sun", "mặt trời"], ["fun", "vui"], ["Run in the sun. Fun, fun, fun!", "Chạy dưới nắng. Vui, vui, vui!"]] },
        { step: "Step 3 · u, i or o? · u, i hay o?", title: "pin, pot, rug", titleVi: "Nghe âm giữa", formula: "p + i + n · p + o + t · r + u + g",
          arrows: [["pin", "i", "pin: âm giữa là i."], ["pot", "o", "pot: âm giữa là o."], ["rug", "u", "rug: âm giữa là u."]],
          en: "Listen for the middle sound.", vi: "Nghe âm ở giữa từ.", images: [img("pin"), img("pot"), img("rug")],
          examples: [["pin", "cái ghim"], ["pot", "cái nồi"], ["rug", "tấm thảm"]] },
      ], slides: [
        { step: 1, image: img("rug"), top: "u", build: [["[plain:r]", "r"], ["[key:u]", "u"], ["[plain:g]", "g"]], vi: "rug: tấm thảm", say: "r. u. g. rug." },
        { step: 1, image: img("bug"), top: "u", line: "[plain:b|key:u|plain:g]", vi: "bug: con bọ", say: "bug" },
        { step: 2, image: img("sun"), top: "Blend", build: [["[plain:s]", "s"], ["[key:u]", "u"], ["[plain:n]", "n"]], vi: "sun: mặt trời", say: "s. u. n. sun." },
        { step: 2, image: img("fun"), top: "Blend", line: "[plain:f|key:u|plain:n]", vi: "fun: vui", say: "fun" },
        { step: 3, images: [img("pin"), img("pot")], top: "i or o", line: "[plain:p|key:i|plain:n]", line2: "[plain:p|key:o|plain:t]", vi: "pin có i, pot có o", say: "pin. pot." },
        { step: 3, image: img("rug"), ask: { q: "[plain:r|key:?|plain:g]", a: "[plain:r|key:u|plain:g]" }, vi: "u, i hay o?", aVi: "rug: tấm thảm", say: "rug" },
        { step: 2, image: img("bug"), ask: { q: "[plain:b|key:?|plain:g]", a: "[plain:b|key:u|plain:g]" }, vi: "Âm nào ở giữa?", aVi: "bug: con bọ", say: "bug" },
      ] },
      oops: { right: "Run in the sun. Fun, fun, fun!", rightVi: "Chạy dưới nắng. Vui, vui, vui!", tip: "rug, bug, sun, fun, run: hear the u in the middle.", tipVi: "rug, bug, sun, fun, run: nghe âm u ở giữa." },
    },

    /* ---------- Lesson 5 · Reading (page 124): Robbie's postcard, retold in our own words ---------- */
    {
      id: "5", title: "A postcard", titleVi: "Tấm bưu thiếp", sub: "Read Robbie’s postcard from the beach", subVi: "Đọc bưu thiếp của Robbie gửi từ biển",
      stop: img("postcard"), page: 124, cols: 3,
      reading: { title: "Hi Ben!", to: ["Ben Jones", "Park Avenue", "New York City", "USA"], from: "Robbie", parts: [
        { name: "Who", en: "I’m on vacation at the beach with my sister, my mom and my dad.", vi: "Mình đang đi nghỉ ở biển với chị gái, mẹ và bố." },
        { name: "The beach", en: "The beach is long and sandy. I have a new pail and a new shovel. We make sandcastles. There are shells and crabs on the beach. I have a bat and a ball, too.", vi: "Bãi biển dài và nhiều cát. Mình có xô và xẻng mới. Chúng mình xây lâu đài cát. Trên bãi biển có vỏ sò và cua. Mình còn có gậy và bóng nữa." },
        { name: "The ocean", en: "The ocean is blue and clean. We can swim in the ocean. We can go in a boat, too. I like boats!", vi: "Biển xanh và sạch. Chúng mình có thể bơi ở biển, còn có thể đi thuyền nữa. Mình thích thuyền lắm!" },
        { name: "The hotel", en: "Our hotel is very nice. I can see the ocean from my bedroom. There is a swimming pool, too.", vi: "Khách sạn của chúng mình rất đẹp. Mình nhìn thấy biển từ phòng ngủ. Ở đó còn có bể bơi nữa." },
      ] },
      words: [
        w("postcard", "bưu thiếp", "postcard", "Robbie writes a postcard.", "Robbie viết một tấm bưu thiếp."),
        w("vacation", "kỳ nghỉ", "vacation", "Robbie is on vacation.", "Robbie đang đi nghỉ."),
        w("sister", "chị gái, em gái", "sister", "Robbie is with his sister.", "Robbie đi cùng chị gái."),
        w("sandy", "nhiều cát", "sandy", "The beach is long and sandy.", "Bãi biển dài và nhiều cát."),
        w("hotel", "khách sạn", "hotel", "The hotel is very nice.", "Khách sạn rất đẹp."),
        w("swimming pool", "bể bơi", "swimming-pool", "There is a swimming pool.", "Có một bể bơi."),
      ],
      story: { title: "Robbie’s postcard", titleVi: "Bưu thiếp của Robbie", right: [], panels: [
        { image: img("robbie-beach"), alt: "Robbie and his sister make a sandcastle on a long sandy beach; their mom and dad sit under a big umbrella", lines: [
          ["Robbie", "I’m on vacation at the beach with my sister, my mom and my dad.", "Mình đang đi nghỉ ở biển với chị gái, mẹ và bố."],
          ["Robbie", "There are shells and crabs on the beach.", "Trên bãi biển có vỏ sò và cua."]] },
        { image: img("robbie-hotel"), alt: "A white hotel by the ocean with a blue swimming pool, and a boat on the water", lines: [
          ["Robbie", "We can swim in the ocean. I like boats!", "Chúng mình có thể bơi ở biển. Mình thích thuyền lắm!"],
          ["Robbie", "I can see the ocean from my bedroom.", "Mình nhìn thấy biển từ phòng ngủ."]] },
      ] },
      grammar: { title: "Writing a postcard", titleVi: "Viết bưu thiếp", steps: [
        { step: "Step 1 · There are · Có", title: "There are shells.", titleVi: "Có vỏ sò.", formula: "There are + things + on the beach",
          arrows: [["shell", "shells", "Nhiều vật → thêm s."], ["shells", "There are shells.", "Có nhiều vật → There are."]],
          en: "There are for many things.", vi: "Dùng There are cho nhiều vật.", images: [img("shell"), img("crab")],
          examples: [["There are shells and crabs on the beach.", "Trên bãi biển có vỏ sò và cua."], ["There is a swimming pool.", "Có một bể bơi."]] },
        { step: "Step 2 · We can · Chúng mình có thể", title: "We can swim.", titleVi: "Chúng mình có thể bơi.", formula: "We can + doing word",
          arrows: [["swim", "We can swim", "Có thể làm → can + động từ."], ["We can swim", "We can swim in the ocean.", "Thêm nơi chốn: in the ocean."]],
          en: "Can, then the doing word.", vi: "can, rồi đến động từ.", images: [img("swim-ocean"), img("boat")],
          examples: [["We can swim in the ocean.", "Chúng mình có thể bơi ở biển."], ["We can go in a boat.", "Chúng mình có thể đi thuyền."]] },
        { step: "Step 3 · I like · Mình thích", title: "I like boats!", titleVi: "Mình thích thuyền!", formula: "I like + things",
          arrows: [["boat", "boats", "Thích cả loại → thêm s."], ["boats", "I like boats!", "I like + vật số nhiều."]],
          en: "Say what you like.", vi: "Nói điều em thích.", image: img("boat"),
          examples: [["I like boats!", "Mình thích thuyền lắm!"], ["I like crabs.", "Mình thích cua."]] },
      ], slides: [
        { step: 1, images: [img("shell"), img("crab")], top: "Many things", build: [["[who:There]", "có"], ["[be:are]", "(nhiều)"], ["[key:shells]", "vỏ sò"], ["[plain:on the beach].", "trên bãi biển"]], vi: "Trên bãi biển có vỏ sò." },
        { step: 1, pair: ["shell", "shells"], vi: "Nhiều vỏ sò → thêm s", say: "shell. shells." },
        { step: 1, image: img("swimming-pool"), top: "One thing", line: "[who:There] [be:is] [plain:a] [key:swimming pool].", vi: "Một vật → There is." },
        { step: 2, image: img("swim-ocean"), top: "We can", build: [["[who:We]", "chúng mình"], ["[be:can]", "có thể"], ["[key:swim]", "bơi"], ["[plain:in the ocean].", "ở biển"]], vi: "Chúng mình có thể bơi ở biển." },
        { step: 2, bad: "We can swims.", line: "[who:We] [be:can] [key:swim].", vi: "Sau can, động từ không thêm s." },
        { step: 3, image: img("boat"), top: "I like", line: "[who:I] [be:like] [key:boats]!", vi: "Mình thích thuyền lắm!" },
        { step: 3, image: img("crab"), ask: { q: "[who:I] [be:like] [key:crab…].", a: "[who:I] [be:like] [key:crabs]." }, vi: "crab hay crabs?", aVi: "Mình thích cua." },
      ] },
      oops: { wrong: "There are a swimming pool.", right: "There is a swimming pool.", tip: "One thing: There is. Many things: There are.", tipVi: "Một vật: There is. Nhiều vật: There are." },
    },

    /* ---------- Lesson 6 · Listening, speaking and writing (page 125) ---------- */
    {
      id: "6", title: "Beach games", titleVi: "Trò chơi trên biển", sub: "Listen, choose A or B, and find the doing words", subVi: "Nghe, chọn A hay B, và tìm động từ",
      stop: img("frisbee"), page: 125, cols: 4,
      words: [
        w("play soccer", "chơi bóng đá", "soccer", "Let’s play soccer.", "Cùng chơi bóng đá nhé.", { zoom: [50, 70, 2.2] }),
        w("play frisbee", "chơi ném đĩa", "frisbee", "Let’s play frisbee.", "Cùng chơi ném đĩa nhé.", { zoom: [50, 35, 2.2] }),
        w("put on sunscreen", "thoa kem chống nắng", "put-sunscreen", "Let’s put on sunscreen.", "Cùng thoa kem chống nắng nhé.", { zoom: [50, 45, 2] }),
        w("play with a bat and ball", "chơi gậy và bóng", "bat-ball", "Let’s play with a bat and ball.", "Cùng chơi gậy và bóng nhé.", { zoom: [42, 52, 2.2] }),
        w("find crabs and shells", "tìm cua và vỏ sò", "crabs-shells", "Let’s find crabs and shells.", "Cùng tìm cua và vỏ sò nhé."),
        w("run", "chạy", "run", "Let’s run.", "Cùng chạy nào."),
        w("walk", "đi bộ", "walk", "Let’s walk.", "Cùng đi bộ nào."),
        w("go in a boat", "đi thuyền", "go-boat", "Let’s go in a boat.", "Cùng đi thuyền nhé."),
      ],
      ab: {
        title: "Picture A or picture B?", titleVi: "Tranh A hay tranh B?",
        how: "Listen. Which picture is it? Tap A or B.", howVi: "Nghe câu. Đó là tranh nào? Chạm A hoặc B.",
        pictures: [
          { key: "A", image: img("scene-a"), alt: "Picture A: on the beach a boy hits a ball with a bat, children play frisbee, a mom puts sunscreen on a boy, a boy eats an ice pop" },
          { key: "B", image: img("scene-b"), alt: "Picture B: on the beach a boy makes a big sandcastle, children play soccer, a girl finds crabs and shells by a rock pool" },
        ],
        items: [
          ["Let’s play with a bat and ball.", "A", "Cùng chơi gậy và bóng nhé."],
          ["Let’s make a sandcastle.", "B", "Cùng xây lâu đài cát nhé."],
          ["Let’s play frisbee.", "A", "Cùng chơi ném đĩa nhé."],
          ["Let’s find crabs and shells.", "B", "Cùng tìm cua và vỏ sò nhé."],
          ["Let’s put on sunscreen.", "A", "Cùng thoa kem chống nắng nhé."],
          ["Let’s play soccer.", "B", "Cùng chơi bóng đá nhé."],
        ],
        note: "We wrote these six lines from the two pictures; the book’s own audio may say them in another order.",
        noteVi: "Sáu câu này viết theo hai bức tranh; băng của sách có thể đọc theo thứ tự khác.",
      },
      grammar: { title: "Doing words", titleVi: "Động từ (từ chỉ hành động)", steps: [
        { step: "Step 1 · Verbs · Động từ", title: "verbs = doing words", titleVi: "Động từ là từ chỉ hành động", formula: "Let’s + verb",
          arrows: [["Let’s run.", "run", "Từ chỉ việc làm = động từ (verb)."], ["Let’s go in a boat.", "go", "Động từ đứng ngay sau Let’s."]],
          en: "A verb is a doing word. It comes after Let’s.", vi: "Động từ là từ chỉ hành động. Nó đứng sau Let’s.", images: [img("run"), img("walk")],
          examples: [["Let’s run.", "Cùng chạy nào."], ["Let’s walk.", "Cùng đi bộ nào."], ["Let’s go in a boat.", "Cùng đi thuyền nhé."]] },
        { step: "Step 2 · Find the verb · Tìm động từ", title: "Circle the verb", titleVi: "Khoanh động từ", formula: "Let’s + verb + the rest",
          arrows: [["Let’s swim.", "swim", "Câu ngắn: động từ là swim."], ["Let’s put on sunscreen.", "put on", "Động từ có hai chữ: put on."], ["Let’s find shells.", "find", "shells là đồ vật, không phải động từ."]],
          en: "Look after Let’s to find the verb.", vi: "Nhìn ngay sau Let’s để tìm động từ.", images: [img("put-sunscreen"), img("crabs-shells")],
          examples: [["Let’s play ball.", "Cùng chơi bóng nhé."], ["Let’s find shells.", "Cùng tìm vỏ sò nhé."], ["Let’s make a sandcastle.", "Cùng xây lâu đài cát nhé."]] },
        { step: "Step 3 · Talk · Nói", title: "Let’s play soccer.", titleVi: "Cùng chơi bóng đá nhé.", formula: "Let’s + verb + game → Great. OK!",
          arrows: [["play soccer", "Let’s play soccer.", "Rủ bạn → Let’s + trò chơi."], ["Let’s play soccer.", "Great. OK!", "Bạn đồng ý → Great. OK!"]],
          en: "Point at a picture, ask, and say yes.", vi: "Chỉ vào tranh, rủ bạn, rồi đồng ý.", images: [img("soccer"), img("frisbee")],
          examples: [["Let’s play soccer. Great. OK!", "Cùng chơi bóng đá nhé. Tuyệt. Được thôi!"], ["Let’s play frisbee. That’s a good idea.", "Cùng chơi ném đĩa nhé. Ý hay đấy."]] },
      ], slides: [
        { step: 1, image: img("run"), top: "A doing word", build: [["[who:Let|be:’s]", "cùng … nhé"], ["[key:run].", "chạy"]], vi: "run là động từ" },
        { step: 1, image: img("go-boat"), top: "Go", line: "[who:Let|be:’s] [key:go] [plain:in a boat].", vi: "go là động từ" },
        { step: 2, image: img("put-sunscreen"), top: "Two words", build: [["[who:Let|be:’s]", "cùng … nhé"], ["[key:put on]", "thoa"], ["[plain:sunscreen].", "kem chống nắng"]], vi: "put on là động từ" },
        { step: 2, bad: "Let’s shells find.", line: "[who:Let|be:’s] [key:find] [plain:shells].", vi: "Động từ đứng ngay sau Let’s." },
        { step: 3, image: img("soccer"), top: "Ask", line: "[who:Let|be:’s] [key:play] [plain:soccer].", line2: "[plain:Great.] [key:OK]!", vi: "Cùng chơi bóng đá nhé. Tuyệt. Được thôi!" },
        { step: 2, image: img("walk"), ask: { q: "[who:Let|be:’s] [plain:walk].", a: "[who:Let|be:’s] [key:walk]." }, vi: "Từ nào là động từ?", aVi: "walk: đi bộ" },
        { step: 3, image: img("frisbee"), ask: { q: "[who:Let|be:’s] [key:…] [plain:frisbee].", a: "[who:Let|be:’s] [key:play] [plain:frisbee]." }, vi: "Cùng … ném đĩa nhé.", aVi: "Cùng chơi ném đĩa nhé." },
      ] },
      oops: { wrong: "Let’s to swim.", right: "Let’s swim.", tip: "No to after Let’s.", tipVi: "Không có to sau Let’s." },
    },
  ];

  const collectIds = [["1", 0], ["1", 2], ["1", 4], ["1", 5], ["3", 0], ["3", 2], ["3", 3], ["3", 4], ["4", 1], ["4", 2]];
  const L = (id) => lessons.find((x) => x.id === id);

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a sandcastle", options: ["a sandcastle", "a boat", "a shell"], image: "assets/img/sandcastle.webp", hint: "You make it with sand." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a crab", options: ["a crab", "a shell", "a boat"], image: "assets/img/crab.webp", hint: "It is red and it walks sideways." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a shell", options: ["a shell", "a crab", "a sandcastle"], image: "assets/img/shell.webp", hint: "You find it on the sand." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "a boat", options: ["a boat", "a beach", "a crab"], image: "assets/img/boat.webp", hint: "It goes on the water." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "It’s blue and very big. You can swim in it. What is it?", answer: "the ocean", options: ["the ocean", "a pail", "a sandcastle"], image: "assets/img/ocean.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What does Tim want to make?", passage: "Tim: Come on. Let’s make a sandcastle! Rosy: That’s a good idea.", answer: "a sandcastle", options: ["a sandcastle", "a boat", "a cake"], hint: "Let’s make …" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "Let’s make a sandcastle! — ___", answer: "That’s a good idea.", options: ["That’s a good idea.", "Sorry.", "Wait, Billy!"], image: "assets/img/story-1.webp", hint: "Rosy says yes." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: Billy plays ball with Grandma.", passage: "Billy: Let’s play ball, Grandma! Grandma: Great. OK! Billy: Catch, Grandma! Grandma: Wait, Billy!", answer: "True", image: "assets/img/story-2.webp", hint: "Read panel 2." },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Dad is angry with Billy.", passage: "Tim: Oh no. Billy: Sorry. Dad: It’s OK. Let’s make another sandcastle together!", answer: "False", image: "assets/img/story-3.webp", hint: "Read what Dad says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What do they do next?", passage: "Tim: Oh no. Billy: Sorry. Dad: It’s OK. Let’s make another sandcastle together! Rosy: Look at our sandcastle now!", answer: "make another sandcastle", options: ["make another sandcastle", "go home", "swim in the ocean"], image: "assets/img/story-3.webp", hint: "Read what Dad says." },
    { id: "l1-11", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s make a sandcastle!", words: ["Let’s", "make", "a", "sandcastle!"], image: "assets/img/sandcastle.webp", hint: "Start with Let’s." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Let’s make a ___.", answer: "sandcastle", options: ["sandcastle", "ice cream", "crab"], image: "assets/img/make-sandcastle.webp", hint: "Look at the picture." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "Let’s swim in the ___.", answer: "ocean", options: ["ocean", "house", "living room"], image: "assets/img/swim-ocean.webp", hint: "Where can you swim?" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Let’s find ___.", answer: "shells", options: ["shells", "a yogurt", "play"], image: "assets/img/find-shells.webp", hint: "You find them on the sand." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Let’s play ___.", answer: "ball", options: ["ball", "beach", "hat"], image: "assets/img/play-ball.webp", hint: "It is round." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Let’s play ball. — ___", answer: "Great. OK!", options: ["Great. OK!", "Sorry.", "Oh no."], image: "assets/img/play-ball.webp", hint: "Say yes." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Which is right?", answer: "Let’s swim.", options: ["Let’s swim.", "Let’s swims.", "Let’s to swim."] },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which one asks a friend to play?", answer: "Let’s play ball.", options: ["Let’s play ball.", "I play ball.", "He can play ball."], image: "assets/img/play-ball.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Let’s find shells! You want to. What do you say?", answer: "That’s a good idea.", options: ["That’s a good idea.", "No, thank you.", "Oh no."], image: "assets/img/find-shells.webp" },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "___ play ball!", answer: "Let’s", accept: ["Let’s", "Let's", "lets", "Let us"], image: "assets/img/play-ball.webp", hint: "L _ _ ’ s" },
    { id: "l2-10", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s swim in the ocean.", words: ["Let’s", "swim", "in", "the", "ocean."], image: "assets/img/swim-ocean.webp", hint: "Start with Let’s." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "sunscreen", options: ["sunscreen", "a pail", "a bat"], image: "assets/img/sunscreen.webp", hint: "You put it on your skin." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a bat", options: ["a bat", "a shovel", "an ice pop"], image: "assets/img/bat.webp", hint: "You hit a ball with it." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "an ice pop", options: ["an ice pop", "a pail", "sunscreen"], image: "assets/img/ice-pop.webp", hint: "It is cold and sweet." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a pail", options: ["a pail", "a bat", "a shovel"], image: "assets/img/pail.webp", hint: "You put sand in it." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "a shovel", options: ["a shovel", "a pail", "a bat"], image: "assets/img/shovel.webp", hint: "You dig with it." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "___ ice pop", answer: "an", options: ["an", "a", "the"], image: "assets/img/ice-pop.webp", hint: "ice starts with i." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "It’s very sunny. Put on your ___.", answer: "sunscreen", options: ["sunscreen", "shovel", "bat"], image: "assets/img/sunscreen.webp" },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: The ice pops are yellow and pink.", passage: "Bat and ball, one, two, three! Play with me by the sea! Ice pop, yellow! Ice pop, pink! Yum, yum, yum! Let’s have a drink!", answer: "True", image: "assets/img/song-2.webp", hint: "Find the colors." },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: You dig with a bat.", answer: "False", image: "assets/img/shovel.webp", hint: "You dig with a shovel." },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Don’t forget your sunscreen.", words: ["Don’t", "forget", "your", "sunscreen."], image: "assets/img/sunscreen.webp", hint: "Start with Don’t." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "rug: which sound is in the middle?", answer: "u", options: ["u", "i", "o"], image: "assets/img/rug.webp", hint: "r-u-g" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "bug: which sound is in the middle?", answer: "u", options: ["u", "o", "i"], image: "assets/img/bug.webp", hint: "b-u-g" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "pin: which sound is in the middle?", answer: "i", options: ["i", "u", "o"], image: "assets/img/pin.webp", hint: "p-i-n" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "pot: which sound is in the middle?", answer: "o", options: ["o", "u", "i"], image: "assets/img/pot.webp", hint: "p-o-t" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word has u in the middle?", answer: "sun", options: ["sun", "pin", "pot"], image: "assets/img/sun.webp", hint: "s-u-n" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word is it? s – u – n", answer: "sun", options: ["sun", "son", "sin"], image: "assets/img/sun.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word is it? f – u – n", answer: "fun", options: ["fun", "fan", "fin"], image: "assets/img/fun.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Where is the bug?", passage: "A bug, a bug, on my red rug. Hug, hug, hug the little bug!", answer: "on a rug", options: ["on a rug", "in the sun", "in a pot"], image: "assets/img/chant-1.webp", hint: "A bug on my …" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "b_g", answer: "u", accept: ["u"], image: "assets/img/bug.webp", hint: "u, i or o?" },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "r_g", answer: "u", accept: ["u"], image: "assets/img/rug.webp", hint: "u, i or o?" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who is Robbie on vacation with?", passage: "I’m Robbie. I’m on vacation at the beach with my sister, my mom and my dad.", answer: "his mom, dad and sister", options: ["his mom, dad and sister", "his mom, dad and brother", "his grandma and sister"], hint: "Read to the end." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What is the ocean like?", passage: "The ocean is blue and clean. We can swim in the ocean. We can go in a boat, too. I like boats!", answer: "blue and clean", options: ["blue and clean", "green and cold", "long and sandy"], hint: "Read the first sentence." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What is on the beach?", passage: "The beach is long and sandy. I have a new pail and a new shovel. We make sandcastles. There are shells and crabs on the beach. I have a bat and a ball, too.", answer: "shells and crabs", options: ["shells and crabs", "frisbees and boats", "bugs and rugs"], hint: "There are …" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What does Robbie like?", passage: "The ocean is blue and clean. We can swim in the ocean. We can go in a boat, too. I like boats!", answer: "boats", options: ["boats", "trains", "cars"], hint: "I like …" },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What can Robbie see from his bedroom?", passage: "Our hotel is very nice. I can see the ocean from my bedroom. There is a swimming pool, too.", answer: "the ocean", options: ["the ocean", "the beach games", "a crab"], hint: "I can see …" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What is the beach like?", passage: "The beach is long and sandy. I have a new pail and a new shovel. We make sandcastles. There are shells and crabs on the beach. I have a bat and a ball, too.", answer: "long and sandy", options: ["long and sandy", "blue and clean", "very small"], hint: "Read the first sentence." },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: Robbie has a new pail and shovel.", passage: "The beach is long and sandy. I have a new pail and a new shovel. We make sandcastles. There are shells and crabs on the beach. I have a bat and a ball, too.", answer: "True", image: "assets/img/pail.webp", hint: "Read about the beach." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: There is a swimming pool at the hotel.", passage: "Our hotel is very nice. I can see the ocean from my bedroom. There is a swimming pool, too.", answer: "True", image: "assets/img/swimming-pool.webp", hint: "Read about the hotel." },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: Robbie can go in a boat.", passage: "The ocean is blue and clean. We can swim in the ocean. We can go in a boat, too. I like boats!", answer: "True", hint: "We can …" },
    { id: "l5-10", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "We can swim in the ocean.", words: ["We", "can", "swim", "in", "the", "ocean."], image: "assets/img/swim-ocean.webp", hint: "Start with We." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Let’s play with a bat and ball. Picture A or B?", answer: "A", options: ["A", "B"], image: "assets/img/scene-a.webp", hint: "Look for the bat." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Let’s make a sandcastle. Picture A or B?", answer: "B", options: ["B", "A"], image: "assets/img/scene-b.webp", hint: "Look for the sandcastle." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Let’s play frisbee. Picture A or B?", answer: "A", options: ["A", "B"], image: "assets/img/scene-a.webp", hint: "Look for the frisbee." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Let’s find crabs and shells. Picture A or B?", answer: "B", options: ["B", "A"], image: "assets/img/scene-b.webp", hint: "Look by the rocks." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Let’s run. Which word is the verb?", answer: "run", options: ["run", "Let’s", "us"], image: "assets/img/run.webp", hint: "A doing word." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Let’s find shells. Which word is the verb?", answer: "find", options: ["find", "shells", "Let’s"], image: "assets/img/crabs-shells.webp", hint: "What do you do?" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Let’s put on sunscreen. Which words are the verb?", answer: "put on", options: ["put on", "sunscreen", "Let’s"], image: "assets/img/put-sunscreen.webp", hint: "Two words." },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Let’s play soccer. — ___", answer: "Great. OK!", options: ["Great. OK!", "Sorry.", "Oh no."], image: "assets/img/soccer.webp", hint: "Say yes." },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Which word is something you do?", answer: "walk", options: ["walk", "beach", "boat"], image: "assets/img/walk.webp" },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which word is NOT something you do?", answer: "boat", options: ["boat", "run", "swim"], image: "assets/img/go-boat.webp" },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s go in a boat.", words: ["Let’s", "go", "in", "a", "boat."], image: "assets/img/go-boat.webp", hint: "Start with Let’s." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "What’s this?", answer: "a shell", options: ["a shell", "a pail", "a rug"], image: "assets/img/shell.webp", hint: "Lesson 1." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Let’s ___ in the ocean.", answer: "swim", options: ["swim", "make", "find"], image: "assets/img/swim-ocean.webp", hint: "Lesson 2." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "I have ___ ice pop.", answer: "an", options: ["an", "a", "two"], image: "assets/img/ice-pop.webp", hint: "Lesson 3." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Which three words have u in the middle?", answer: "bug, rug, sun", options: ["bug, rug, sun", "bug, pin, pot", "sun, pot, pig"], image: "assets/img/bug.webp" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Sorry. — ___", answer: "It’s OK.", options: ["It’s OK.", "Catch!", "Let’s play ball."], image: "assets/img/story-3.webp", hint: "The story." },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "There are shells on the beach.", words: ["There", "are", "shells", "on", "the", "beach."], image: "assets/img/shell.webp", hint: "Start with There." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit15-crab-club-beach", title: "Crab Club Beach", titleWords: ["Crab Club", "Beach"], course: "Family and Friends 1 · Unit 15", home: "../../Family-and-Friends.html#book-1" },
    design: {
      concept: "a beach day with the Crab Club, drawn like a screen-printed seaside poster: flat inks, halftone dots and a wave band; Clara the crab welcomes the child to six beach spots and a sandcastle to build",
      navigation: "a row of six striped beach parasols on the sand, one per lesson; a crab moves in next to a parasol when every word of that lesson has been played; then the sandcastle, the lifeguard hut and the beach games",
      signature: "word cards are printed poster tiles whose shell fills with colour once heard; grammar on driftwood beach signs; the step-by-step slides drawn as a printed poster with a row of shells for progress; the big review builds a sandcastle block by block, one piece per right answer, until the flag goes up",
      fonts: ["Calistoga", "Andika"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["halftone dots", "striped parasols", "wave bands", "seashells", "driftwood signs", "sandcastle blocks"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A sunny beach drawn like a screen-printed poster: Rosy, Tim and Billy build a sandcastle, Grandma sits under a striped parasol and a red crab waves from the sand",
      line: "Visit six beach spots with the Crab Club, then build a sandcastle.", lineVi: "Đi qua sáu điểm trên bãi biển cùng Câu lạc bộ Cua, rồi xây một lâu đài cát.", start: "Go to the beach", focus: "50% 55%" },
    guide: { name: "Clara the crab", image: img("clara"), alt: "Clara, a friendly red crab in a little yellow sun hat, waving one claw",
      hello: "Hi! I’m Clara. Let’s build a sandcastle together!", helloVi: "Chào em! Mình là Clara. Cùng xây lâu đài cát nhé!" },
    lessons,
    final: {
      intro: "Build the Crab Club sandcastle! Every right answer puts one more piece on it.",
      introVi: "Xây lâu đài cát của Câu lạc bộ Cua! Mỗi câu trả lời đúng thêm một phần cho lâu đài.",
      summary: [
        { lesson: "At the beach", lessonVi: "Ở bãi biển", cue: "Let’s make a sandcastle!", cueVi: "Cùng xây lâu đài cát nhé!", reply: "That’s a good idea.", replyVi: "Ý hay đấy.", key: "Let’s …! · That’s a good idea.", keyVi: "Rủ bạn và đồng ý" },
        { lesson: "Let’s play!", lessonVi: "Cùng chơi nào!", cue: "Let’s swim in the ocean.", cueVi: "Cùng bơi ở biển nhé.", reply: "Great. OK!", replyVi: "Tuyệt. Được thôi!", key: "Let’s + doing word", keyVi: "Let’s + động từ" },
        { lesson: "My beach bag", lessonVi: "Túi đồ đi biển", cue: "Don’t forget your sunscreen.", cueVi: "Đừng quên kem chống nắng nhé.", reply: "I have an ice pop.", replyVi: "Mình có một que kem.", key: "a pail · an ice pop", keyVi: "an trước a, e, i, o, u" },
        { lesson: "Bug on a rug", lessonVi: "Con bọ trên tấm thảm", cue: "rug, bug, sun, fun", cueVi: "tấm thảm, con bọ, mặt trời, vui", key: "u in the middle", keyVi: "âm u ở giữa từ" },
        { lesson: "A postcard", lessonVi: "Tấm bưu thiếp", cue: "There are shells and crabs on the beach.", cueVi: "Trên bãi biển có vỏ sò và cua.", reply: "We can swim in the ocean.", replyVi: "Chúng mình có thể bơi ở biển.", key: "There are · We can · I like", keyVi: "There are · We can · I like" },
        { lesson: "Beach games", lessonVi: "Trò chơi trên biển", cue: "Let’s play soccer.", cueVi: "Cùng chơi bóng đá nhé.", reply: "Great. OK!", replyVi: "Tuyệt. Được thôi!", key: "verb = doing word", keyVi: "động từ = từ chỉ hành động" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "sandcastle",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} pieces on the sandcastle", boardVi: "Đã xây {n}/{total} phần lâu đài",
      got: "Pat, pat! One more piece: {word}!", gotVi: "Vỗ, vỗ! Thêm một phần nữa: {vi}!",
      all: "Look at our sandcastle now! The flag is up!", allVi: "Nhìn lâu đài cát của chúng mình này! Lá cờ đã cắm lên rồi!",
      some: "Keep going: the sandcastle needs more pieces.", someVi: "Tiếp tục nào: lâu đài cát còn thiếu vài phần.",
      again: "Build it again", againVi: "Xây lại lần nữa",
      how: "Answer the question. A right answer adds the next piece.",
      finish: "Crab Club star!", cheerAll: "Super sandcastle!", cheerSome: "Good building!",
    },
    questions: QUESTIONS,
  };
})();
