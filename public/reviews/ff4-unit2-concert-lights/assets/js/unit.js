/* Concert Lights, Family and Friends 4 Unit 2 “We had a concert” (Student Book pages 16–21).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/stage.js.
   Every picture under assets/img/ is a blank placeholder with its file name on it: ART-PROMPTS.md has the prompt for each.
   Source: the Student Book, Unit 2 (pages 16–21). The words, the grammar boxes, Lucy's calendar, the long vowel words,
   the speaking table and the spelling rule come from the book. The story, the reading and the chant are our own short
   versions of the book's texts (not copied), the song's words stay in the book, and the listening is our own, because the
   book's recording is audio only. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#24123a", accent1: "#ffc94a", accent2: "#6b2e8a", accent3: "#ff8a65", accent4: "#17677f", paper: "#fbf4ea", ink: "#1d1029" };

  const story = {
    title: "We had a concert", titleVi: "Chúng mình đã có một buổi hòa nhạc", right: ["Holly", "Max"],
    panels: [
      { image: img("story-1"), alt: "Amy shows Holly and Max a photo album of a concert in a garden in Australia", lines: [
        ["Amy", "Look! Two years ago, we had a concert at our house in Australia.", "Nhìn này! Hai năm trước, nhà mình đã tổ chức một buổi hòa nhạc ở Úc."],
        ["Amy", "All our family and friends were there.", "Cả gia đình và bạn bè đều có mặt."]] },
      { image: img("story-2"), alt: "Leo points at a photo of himself playing the drums; Holly points at Amy in another photo", lines: [
        ["Leo", "That’s me! I played the drums.", "Đó là mình! Mình đã chơi trống."],
        ["Holly", "Amy, you played the guitar!", "Amy, bạn đã chơi đàn ghi-ta kìa!"]] },
      { image: img("story-3"), alt: "Amy shakes her head and smiles; Holly looks closely at the photo of the little instrument", lines: [
        ["Amy", "No, I don’t play the guitar. That isn’t a guitar!", "Không, mình không chơi ghi-ta. Đó không phải đàn ghi-ta!"],
        ["Holly", "So, what instrument is it? It looks like a little guitar.", "Vậy đó là nhạc cụ gì? Trông như một cây ghi-ta nhỏ."]] },
      { image: img("story-4"), alt: "Amy holds a violin under her chin, on her shoulder, next to a big guitar on a stand", lines: [
        ["Amy", "It’s a violin! Look, it’s on my shoulder.", "Đó là đàn vi-ô-lông! Nhìn này, nó đặt trên vai mình."],
        ["Amy", "It’s much smaller than a guitar!", "Nó nhỏ hơn đàn ghi-ta nhiều!"]] },
      { image: img("story-5"), alt: "Leo talks about the audience cheering; Max has a big idea and Amy claps", lines: [
        ["Leo", "Everyone was great. The audience clapped and cheered.", "Mọi người đều tuyệt vời. Khán giả vỗ tay và reo hò."],
        ["Max", "I have an idea. Let’s have a concert here, for our family and friends!", "Mình có ý này. Mình tổ chức một buổi hòa nhạc ở đây cho gia đình và bạn bè đi!"],
        ["Amy", "Great idea!", "Ý hay đó!"]] },
    ],
  };

  /* Lesson 2 builder: who played what at the concert */
  const players = [
    { label: "Mom", vi: "Mẹ" }, { label: "Amy", vi: "Amy" }, { label: "Leo", vi: "Leo" }, { label: "Tom", vi: "Tom" },
  ];
  const instruments = [
    { label: "the piano", vi: "đàn piano", image: img("piano") },
    { label: "the violin", vi: "đàn vi-ô-lông", image: img("violin") },
    { label: "the drums", vi: "trống", image: img("drums") },
    { label: "the trumpet", vi: "kèn trumpet", image: img("trumpet") },
  ];
  const playRows = [];
  players.forEach((p, i) => instruments.forEach((t, j) => playRows.push({
    pick: [i, j],
    q: `[ask:What] [be:did] [who:${p.label}] [key:play]?`,
    a: `[who:${p.label}] [key:played] [plain:${t.label}].`,
    qVi: `${p.vi} đã chơi nhạc cụ gì?`,
    aVi: `${p.vi} đã chơi ${t.vi}.`,
    image: t.image, tag: "played",
  })));

  /* Lesson 3: Lucy's calendar (Student Book page 18). Today is the 31st. */
  const calendar = {
    title: "Lucy’s calendar", titleVi: "Lịch của Lucy", month: "May", today: 31, first: 0, days: 31,
    events: [
      { day: 30, name: "Birthday", nameVi: "Sinh nhật", when: "yesterday", image: img("lucy-birthday"),
        en: "Yesterday, it was Lucy’s birthday. She was ten.", vi: "Hôm qua là sinh nhật Lucy. Bạn ấy tròn mười tuổi." },
      { day: 24, name: "Concert", nameVi: "Hòa nhạc", when: "last week", image: img("lucy-concert"),
        en: "Lucy had a family concert last week. She played her recorder.", vi: "Tuần trước Lucy có buổi hòa nhạc gia đình. Bạn ấy thổi sáo dọc." },
      { day: 26, name: "Jane’s party", nameVi: "Tiệc của Jane", when: "five days ago", image: img("lucy-party"),
        en: "Five days ago, her friend Jane had a party at her house.", vi: "Năm ngày trước, bạn Jane của Lucy tổ chức tiệc ở nhà." },
      { day: 3, name: "Dinner at Grandma’s", nameVi: "Ăn tối nhà bà", when: "four weeks ago", image: img("lucy-dinner"),
        en: "Four weeks ago, they had dinner at Grandma’s house.", vi: "Bốn tuần trước, cả nhà ăn tối ở nhà bà." },
    ],
  };

  /* Lesson 6 speaking: choose a girl (Student Book page 21). true = yes, false = no */
  const girls = [
    { name: "Mary", image: img("mary"), piano: true, drums: false, singing: true, classical: false, pop: true },
    { name: "Susan", image: img("susan"), piano: false, drums: false, singing: false, classical: true, pop: true },
    { name: "Pam", image: img("pam"), piano: true, drums: false, singing: true, classical: true, pop: false },
    { name: "Liz", image: img("liz"), piano: false, drums: true, singing: true, classical: false, pop: true },
  ];
  const asks = [
    { key: "piano", label: "play the piano", can: true, image: img("piano"), vi: "chơi đàn piano" },
    { key: "drums", label: "play the drums", can: true, image: img("drums"), vi: "chơi trống" },
    { key: "singing", label: "like singing", can: false, image: img("singing"), vi: "thích hát" },
    { key: "classical", label: "like classical music", can: false, image: img("classical-music"), vi: "thích nhạc cổ điển" },
    { key: "pop", label: "like pop music", can: false, image: img("pop-music"), vi: "thích nhạc pop" },
  ];
  const girlRows = [];
  girls.forEach((g, i) => asks.forEach((k, j) => {
    const yes = g[k.key];
    girlRows.push({
      pick: [i, j],
      q: k.can ? `[be:Can] [who:${g.name}] [key:${k.label}]?` : `[be:Does] [who:${g.name}] [key:${k.label}]?`,
      a: k.can ? `[plain:${yes ? "Yes" : "No"},] [who:she] [be:${yes ? "can" : "can’t"}].` : `[plain:${yes ? "Yes" : "No"},] [who:she] [be:${yes ? "does" : "doesn’t"}].`,
      qVi: k.can ? `${g.name} có biết ${k.vi} không?` : `${g.name} có ${k.vi} không?`,
      aVi: yes ? (k.can ? "Có, bạn ấy biết." : "Có, bạn ấy thích.") : (k.can ? "Không, bạn ấy không biết." : "Không, bạn ấy không thích."),
      image: k.image, tag: yes ? "yes" : "no",
    });
  }));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 16) ---------- */
    {
      id: "1", title: "The concert", titleVi: "Buổi hòa nhạc", sub: "Words for a concert, and Amy’s photos of a family concert", subVi: "Từ vựng về buổi hòa nhạc và ảnh buổi hòa nhạc gia đình của Amy",
      stop: img("concert"), page: 16, cols: 5,
      words: [
        w("concert", "buổi hòa nhạc", "concert", "We had a concert at our house.", "Nhà mình đã tổ chức một buổi hòa nhạc.", { zoom: [50, 45, 2] }),
        w("drums", "trống", "drums", "Leo played the drums.", "Leo đã chơi trống.", { zoom: [50, 55, 2.2] }),
        w("instruments", "nhạc cụ", "instruments", "The children played their instruments.", "Các bạn nhỏ chơi nhạc cụ của mình.", { zoom: [40, 50, 2.2] }),
        w("violin", "đàn vi-ô-lông", "violin", "It’s a violin, not a guitar!", "Đó là đàn vi-ô-lông, không phải ghi-ta!", { zoom: [50, 45, 2.2] }),
        w("audience", "khán giả", "audience", "The audience clapped and cheered.", "Khán giả vỗ tay và reo hò.", { zoom: [50, 55, 2] }),
        w("recorder", "sáo dọc", "recorder", "Kate played the recorder.", "Kate đã thổi sáo dọc.", { zoom: [50, 40, 2.4] }),
        w("cheer", "reo hò", "cheer", "Everyone cheered at the end.", "Cuối buổi mọi người cùng reo hò.", { zoom: [50, 40, 2] }),
        w("stage", "sân khấu", "stage", "Tom was on stage next.", "Tiếp theo Tom bước lên sân khấu.", { zoom: [50, 60, 2] }),
        w("program", "chương trình (tờ in)", "program", "Here’s the program for the concert.", "Đây là tờ chương trình của buổi hòa nhạc.", { zoom: [50, 50, 2.4] }),
        w("trumpet", "kèn trumpet", "trumpet", "Tom played his trumpet.", "Tom đã thổi kèn trumpet.", { zoom: [55, 45, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Long ago · Ngày trước", title: "Tell about the past", titleVi: "Kể chuyện đã qua", formula: "Two years ago, + we had + a concert.",
          en: "Say when it happened, then what you had.", vi: "Nói khi nào, rồi nói chuyện đã có.", image: img("story-1"),
          examples: [["Two years ago, we had a concert.", "Hai năm trước, nhà mình đã có một buổi hòa nhạc."], ["All our family and friends were there.", "Cả gia đình và bạn bè đều có mặt."]] },
        { step: "Step 2 · Not that · Không phải", title: "Say what it is", titleVi: "Nói đúng tên vật", formula: "It isn’t + a guitar. → It’s + a violin!",
          en: "Say what it isn’t, then what it is.", vi: "Nói nó không phải là gì, rồi nói nó là gì.", image: img("story-3"),
          examples: [["That isn’t a guitar!", "Đó không phải đàn ghi-ta!"], ["It’s a violin!", "Đó là đàn vi-ô-lông!"]] },
        { step: "Step 3 · Much smaller · Nhỏ hơn nhiều", title: "Compare two things", titleVi: "So sánh hai vật", formula: "It’s + much + smaller + than + a guitar.",
          en: "Put much before -er to say a big difference.", vi: "Thêm much trước tính từ -er để nói khác nhau nhiều.", image: img("story-4"),
          examples: [["It’s much smaller than a guitar!", "Nó nhỏ hơn đàn ghi-ta nhiều!"], ["A trumpet is much louder than a recorder.", "Kèn trumpet to hơn sáo dọc nhiều."]] },
        { step: "Step 4 · Let’s · Cùng làm", title: "Make a plan", titleVi: "Rủ nhau làm", formula: "Let’s + have + a concert!",
          en: "Say Let’s + a verb to do something together.", vi: "Nói Let’s + động từ để rủ cùng làm.", image: img("story-5"),
          examples: [["Let’s have a concert here!", "Mình tổ chức buổi hòa nhạc ở đây đi!"], ["Great idea!", "Ý hay đó!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Long ago", build: [["[ask:Two years ago,]", "hai năm trước"], ["[who:we]", "chúng mình"], ["[key:had]", "đã có"], ["[plain:a concert]", "một buổi hòa nhạc"]], vi: "Hai năm trước, nhà mình đã có một buổi hòa nhạc." },
        { step: 2, image: img("story-3"), top: "Not a guitar", line: "[who:That] [be:isn’t] [plain:a guitar]!", vi: "Đó không phải đàn ghi-ta!" },
        { step: 2, image: img("violin"), top: "A violin", build: [["[who:It]", "nó"], ["[be:’s]", "là"], ["[key:a violin]!", "đàn vi-ô-lông"]], vi: "Đó là đàn vi-ô-lông!" },
        { step: 3, image: img("story-4"), top: "Much smaller", build: [["[who:It’s]", "nó"], ["[be:much]", "… hơn nhiều"], ["[key:smaller]", "nhỏ hơn"], ["[plain:than a guitar]!", "so với đàn ghi-ta"]], vi: "Nó nhỏ hơn đàn ghi-ta nhiều!" },
        { step: 3, bad: "It’s much small than a guitar.", line: "[who:It’s] [be:much] [key:smaller] [plain:than a guitar].", vi: "So sánh hơn: small → smaller." },
        { step: 4, image: img("story-5"), top: "A plan", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:have]", "tổ chức"], ["[plain:a concert]!", "một buổi hòa nhạc"]], vi: "Mình tổ chức một buổi hòa nhạc đi!" },
        { step: 4, bad: "Let’s to have a concert!", line: "[who:Let’s] [key:have] [plain:a concert]!", vi: "Sau Let’s không có to." },
        { step: 2, image: img("story-3"), ask: { q: "[ask:What] [be:is] [who:Amy’s instrument]?", a: "[who:It’s] [key:a violin]." }, vi: "Nhạc cụ của Amy là gì?", aVi: "Đó là đàn vi-ô-lông." },
        { step: 1, image: img("story-2"), ask: { q: "[ask:What] [be:did] [who:Leo] [key:play]?", a: "[who:He] [key:played] [plain:the drums]." }, vi: "Leo đã chơi nhạc cụ gì?", aVi: "Bạn ấy đã chơi trống." },
      ] },
      story,
      oops: { wrong: "Let’s to have a concert!", right: "Let’s have a concert!", tip: "No to after Let’s.", tipVi: "Sau Let’s không có to." },
    },

    /* ---------- Lesson 2 · Grammar 1 (page 17) ---------- */
    {
      id: "2", title: "We had a concert", titleVi: "Chúng mình đã có buổi hòa nhạc", sub: "Talk about the past with had, was, were and verbs with -ed", subVi: "Nói về quá khứ với had, was, were và động từ thêm -ed",
      stop: img("audience-clapped"), page: 17, cols: 3,
      words: [
        w("We had a concert at our house.", "Nhà mình đã có một buổi hòa nhạc.", "had-concert", "have → had", "have → had", { tag: "had" }),
        w("All our friends were there.", "Tất cả bạn bè mình đều có mặt.", "friends-there", "are → were", "are → were", { tag: "were" }),
        w("Everyone was great.", "Mọi người đều tuyệt vời.", "everyone-great", "is → was", "is → was", { tag: "was" }),
        w("Mom played the piano.", "Mẹ đã chơi đàn piano.", "mom-piano", "play → played", "play → played", { tag: "-ed" }),
        w("The audience clapped and cheered.", "Khán giả vỗ tay và reo hò.", "audience-clapped", "clap → clapped, cheer → cheered", "clap → clapped, cheer → cheered", { tag: "-ed" }),
        w("Tom tried the trumpet.", "Tom đã thử thổi kèn trumpet.", "tom-trumpet", "try → tried", "try → tried", { tag: "-ied" }),
      ],
      grammar: { title: "Simple past: have, be and -ed", titleVi: "Thì quá khứ đơn: have, be và -ed", steps: [
        { step: "Step 1 · had · Đã có", title: "have → had", titleVi: "have → had", formula: "I / you / he / she / we / they + had + a concert",
          arrows: [["have", "had", "Quá khứ của have là had, ngôi nào cũng vậy."], ["We have a concert.", "We had a concert.", "Chuyện đã xảy ra → have đổi thành had."]],
          en: "had is the past of have for everyone.", vi: "had là quá khứ của have, dùng cho mọi ngôi.", image: img("had-concert"),
          examples: [["We had a concert at our house.", "Nhà mình đã có một buổi hòa nhạc."], ["Jane had a party.", "Jane đã tổ chức một bữa tiệc."]] },
        { step: "Step 2 · was, were · Đã là, đã ở", title: "be → was / were", titleVi: "be → was / were", formula: "I / he / she / it + was\nyou / we / they + were",
          arrows: [["is", "was", "Một người, một vật → was."], ["are", "were", "Nhiều người, hoặc you → were."], ["All our friends are there.", "All our friends were there.", "Hôm đó → are đổi thành were."]],
          en: "One person or thing: was. More, or you: were.", vi: "Một người/vật dùng was; nhiều người hoặc you dùng were.", images: [img("everyone-great"), img("friends-there")],
          examples: [["Everyone was great.", "Mọi người đều tuyệt vời."], ["All our friends were there.", "Tất cả bạn bè mình đều có mặt."]] },
        { step: "Step 3 · -ed · Thêm -ed", title: "Regular verbs + ed", titleVi: "Động từ có quy tắc + ed", formula: "verb + ed",
          arrows: [["play", "played", "Thường chỉ cần thêm -ed."], ["clap", "clapped", "Một nguyên âm ngắn + một phụ âm cuối → gấp đôi phụ âm rồi thêm -ed."], ["try", "tried", "Phụ âm + y → bỏ y, thêm -ied."], ["cheer", "cheered", "Thêm -ed như play."]],
          en: "Add -ed to a verb to talk about the past.", vi: "Thêm -ed vào động từ để nói về quá khứ.", images: [img("mom-piano"), img("audience-clapped"), img("tom-trumpet")],
          examples: [["Mom played the piano.", "Mẹ đã chơi đàn piano."], ["The audience clapped and cheered.", "Khán giả vỗ tay và reo hò."], ["Tom tried the trumpet.", "Tom đã thử thổi kèn trumpet."]] },
      ], slides: [
        { step: 1, pair: ["have", "had"], mark: "→", vi: "Quá khứ của have là had.", say: "have. had." },
        { step: 1, image: img("had-concert"), top: "had", build: [["[who:We]", "chúng mình"], ["[key:had]", "đã có"], ["[plain:a concert]", "một buổi hòa nhạc"], ["[plain:at our house].", "ở nhà mình"]], vi: "Nhà mình đã có một buổi hòa nhạc." },
        { step: 2, pair: ["is", "was"], mark: "→", vi: "Một người, một vật: was.", say: "is. was." },
        { step: 2, pair: ["are", "were"], mark: "→", vi: "Nhiều người, hoặc you: were.", say: "are. were." },
        { step: 2, image: img("everyone-great"), top: "One: was", build: [["[who:Everyone]", "mọi người"], ["[be:was]", "đã"], ["[key:great].", "tuyệt vời"]], vi: "Mọi người đều tuyệt vời." },
        { step: 2, image: img("friends-there"), top: "Many: were", build: [["[who:All our friends]", "tất cả bạn bè mình"], ["[be:were]", "đã ở"], ["[key:there].", "ở đó"]], vi: "Tất cả bạn bè mình đều có mặt." },
        { step: 2, bad: "The concert were at home.", line: "[who:The concert] [be:was] [plain:at home].", vi: "Một buổi hòa nhạc → was." },
        { step: 3, pair: ["play", "played"], mark: "→", vi: "Thêm -ed.", say: "play. played." },
        { step: 3, pair: ["clap", "clapped"], mark: "→", vi: "Gấp đôi p rồi thêm -ed.", say: "clap. clapped." },
        { step: 3, pair: ["try", "tried"], mark: "→", vi: "Bỏ y, thêm -ied.", say: "try. tried." },
        { step: 3, image: img("mom-piano"), top: "-ed", build: [["[who:Mom]", "mẹ"], ["[key:played]", "đã chơi"], ["[plain:the piano].", "đàn piano"]], vi: "Mẹ đã chơi đàn piano." },
        { step: 3, image: img("audience-clapped"), top: "Two verbs", line: "[who:The audience] [key:clapped] [plain:and] [key:cheered].", vi: "Khán giả vỗ tay và reo hò." },
        { step: 3, bad: "The audience claped.", line: "[who:The audience] [key:clapped].", vi: "clap → clapped: gấp đôi p." },
        { step: 2, image: img("friends-there"), ask: { q: "[who:All our friends] [be:___] [plain:there. (was / were)]", a: "[who:All our friends] [be:were] [plain:there]." }, vi: "Chọn was hay were?", aVi: "Nhiều người → were." },
        { step: 3, image: img("tom-trumpet"), ask: { q: "[who:Tom] [key:___] [plain:the trumpet. (try)]", a: "[who:Tom] [key:tried] [plain:the trumpet]." }, vi: "Viết try ở quá khứ.", aVi: "try → tried." },
      ] },
      builder: {
        how: "Pick a player and an instrument. Tap a line to hear it.", howVi: "Chọn người chơi và nhạc cụ. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: players.map((p) => ({ label: p.label })) },
          { label: "What did they play?", labelVi: "Đã chơi nhạc cụ gì?", options: instruments.map((t) => ({ label: t.label, image: t.image })) },
        ],
        rows: playRows,
        legend: [["ask", "question word"], ["be", "did"], ["who", "who"], ["key", "play / played"], ["plain", "the instrument"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "The concert were at home.", right: "The concert was at home.", tip: "One concert: was. Many friends: were.", tipVi: "Một buổi hòa nhạc dùng was; nhiều bạn dùng were." },
    },

    /* ---------- Lesson 3 · Grammar 2 and song (page 18) ---------- */
    {
      id: "3", title: "Last week", titleVi: "Tuần trước", sub: "Say when it happened: yesterday, last night, two weeks ago", subVi: "Nói chuyện xảy ra khi nào: hôm qua, tối qua, hai tuần trước",
      stop: img("lucy-calendar"), page: 18, cols: 3,
      words: [
        w("yesterday", "hôm qua", "time-yesterday", "Yesterday, it was Lucy’s birthday.", "Hôm qua là sinh nhật Lucy.", { tag: "time" }),
        w("last night", "tối qua", "time-last-night", "Last night, I played my drums.", "Tối qua mình đã chơi trống.", { tag: "time" }),
        w("last week", "tuần trước", "time-last-week", "We had a concert last week.", "Tuần trước nhà mình có buổi hòa nhạc.", { tag: "time" }),
        w("five days ago", "năm ngày trước", "time-five-days", "Five days ago, Jane had a party.", "Năm ngày trước, Jane tổ chức tiệc.", { tag: "time" }),
        w("two weeks ago", "hai tuần trước", "time-two-weeks", "Two weeks ago, they had a party.", "Hai tuần trước, họ tổ chức tiệc.", { tag: "time" }),
        w("four weeks ago", "bốn tuần trước", "time-four-weeks", "Four weeks ago, we had dinner at Grandma’s.", "Bốn tuần trước, nhà mình ăn tối ở nhà bà.", { tag: "time" }),
      ],
      grammar: { title: "Time markers: simple past", titleVi: "Từ chỉ thời gian trong quá khứ", steps: [
        { step: "Step 1 · Where? · Đặt ở đâu?", title: "At the start or the end", titleVi: "Đầu câu hoặc cuối câu", formula: "Time word, + past sentence\npast sentence + time word",
          arrows: [["I played my drums.", "Last night, I played my drums.", "Từ chỉ thời gian đứng đầu câu (có dấu phẩy)…"], ["We had a concert.", "We had a concert last week.", "…hoặc đứng cuối câu."]],
          en: "Time words go at the start or the end of the sentence.", vi: "Từ chỉ thời gian đứng ở đầu hoặc cuối câu.", image: img("time-last-night"),
          examples: [["Last night, I played my drums.", "Tối qua mình đã chơi trống."], ["We had a concert last week.", "Tuần trước nhà mình có buổi hòa nhạc."]] },
        { step: "Step 2 · ago · Cách đây", title: "number + days / weeks + ago", titleVi: "số + ngày / tuần + ago", formula: "number + days / weeks + ago",
          arrows: [["two weeks", "two weeks ago", "ago đứng sau khoảng thời gian."], ["five days", "five days ago", "= cách đây năm ngày."]],
          en: "Put ago after the time.", vi: "ago đứng sau khoảng thời gian.", images: [img("time-five-days"), img("time-two-weeks")],
          examples: [["Five days ago, Jane had a party.", "Năm ngày trước, Jane tổ chức tiệc."], ["Two weeks ago, they had a party.", "Hai tuần trước, họ tổ chức tiệc."]] },
        { step: "Step 3 · last · Vừa qua", title: "yesterday, last + night / week", titleVi: "yesterday, last + night / week", formula: "yesterday · last + night / week",
          arrows: [["the day before today", "yesterday", "Hôm qua: dùng yesterday, không nói last day."], ["night", "last night", "last = vừa qua: tối qua."], ["week", "last week", "Tuần trước."]],
          en: "The day before today is yesterday. last means the one before this one.", vi: "Hôm qua là yesterday; last nghĩa là vừa qua.", images: [img("time-yesterday"), img("time-last-week")],
          examples: [["My birthday was yesterday.", "Sinh nhật mình là hôm qua."], ["We had a concert last week.", "Tuần trước nhà mình có buổi hòa nhạc."]] },
      ], slides: [
        { step: 1, image: img("time-last-night"), top: "At the start", build: [["[ask:Last night,]", "tối qua"], ["[who:I]", "mình"], ["[key:played]", "đã chơi"], ["[plain:my drums].", "trống của mình"]], vi: "Tối qua mình đã chơi trống." },
        { step: 1, image: img("time-last-week"), top: "At the end", build: [["[who:We]", "chúng mình"], ["[key:had]", "đã có"], ["[plain:a concert]", "buổi hòa nhạc"], ["[ask:last week].", "tuần trước"]], vi: "Tuần trước nhà mình có buổi hòa nhạc." },
        { step: 2, pair: ["two weeks", "two weeks ago"], mark: "→", vi: "Thêm ago sau khoảng thời gian.", say: "two weeks. two weeks ago." },
        { step: 2, image: img("time-five-days"), top: "ago", build: [["[ask:Five days ago,]", "năm ngày trước"], ["[who:Jane]", "Jane"], ["[key:had]", "đã tổ chức"], ["[plain:a party].", "một bữa tiệc"]], vi: "Năm ngày trước, Jane tổ chức tiệc." },
        { step: 2, bad: "We had a party ago two weeks.", line: "[who:We] [key:had] [plain:a party] [ask:two weeks ago].", vi: "ago đứng sau: two weeks ago." },
        { step: 3, pair: ["today", "yesterday"], mark: "→", vi: "Ngày trước hôm nay là yesterday.", say: "today. yesterday." },
        { step: 3, image: img("time-yesterday"), top: "yesterday", build: [["[who:My birthday]", "sinh nhật mình"], ["[be:was]", "là"], ["[ask:yesterday].", "hôm qua"]], vi: "Sinh nhật mình là hôm qua." },
        { step: 3, bad: "Last day, I played the recorder.", line: "[ask:Yesterday,] [who:I] [key:played] [plain:the recorder].", vi: "Không nói last day; nói yesterday." },
        { step: 3, image: img("lucy-calendar"), ask: { q: "[ask:When] [be:was] [who:Lucy’s birthday]?", a: "[who:It] [be:was] [ask:yesterday]." }, vi: "Sinh nhật Lucy là khi nào?", aVi: "Là hôm qua." },
        { step: 2, image: img("lucy-dinner"), ask: { q: "[ask:When] [be:did] [who:they] [key:have] [plain:dinner at Grandma’s]?", a: "[ask:Four weeks ago]." }, vi: "Họ ăn tối ở nhà bà khi nào?", aVi: "Bốn tuần trước." },
      ] },
      calendar,
      song: { title: "What a busy week it is!", titleVi: "Tuần này bận rộn quá!", page: 18, image: img("song-busy-week"),
        note: "Open Student Book page 18 and sing along. Tap a word when you hear it.", noteVi: "Mở Sách học sinh trang 18 và hát theo. Chạm vào từ khi em nghe thấy.",
        listenFor: ["yesterday", "last night", "today"] },
      oops: { wrong: "We had a party ago two weeks.", right: "We had a party two weeks ago.", tip: "ago comes after the time.", tipVi: "ago đứng sau khoảng thời gian." },
    },

    /* ---------- Lesson 4 · Phonics (page 19) ---------- */
    {
      id: "4", title: "Long i, o and u", titleVi: "Nguyên âm dài i, o, u", sub: "light, boat, blue: hear the long vowel sounds and see their spellings", subVi: "light, boat, blue: nghe các nguyên âm dài và cách viết",
      stop: img("moon"), page: 19, cols: 5,
      words: [
        w("light", "ánh đèn", "light", "I can see a bright light.", "Mình thấy một ánh đèn sáng.", { tag: "long i · igh" }),
        w("cry", "kêu, khóc", "cry", "I hear a cry in the sky.", "Mình nghe một tiếng kêu trên trời.", { tag: "long i · y" }),
        w("bike", "xe đạp", "bike", "I ride my bike to the park.", "Mình đạp xe ra công viên.", { tag: "long i · i_e" }),
        w("boat", "con thuyền", "boat", "I’m out in my boat.", "Mình đang ở trên thuyền.", { tag: "long o · oa" }),
        w("coat", "áo khoác", "coat", "I’m wearing a warm coat.", "Mình đang mặc áo khoác ấm.", { tag: "long o · oa" }),
        w("blow", "thổi", "blow", "The wind can blow.", "Gió có thể thổi.", { tag: "long o · ow" }),
        w("room", "căn phòng", "room", "There’s a light in the room.", "Có ánh đèn trong căn phòng.", { tag: "long u · oo" }),
        w("moon", "mặt trăng", "moon", "I can see the moon.", "Mình thấy mặt trăng.", { tag: "long u · oo" }),
        w("blue", "màu xanh dương", "blue", "The sky is dark blue.", "Bầu trời màu xanh thẫm.", { tag: "long u · ue" }),
        w("flute", "sáo ngang", "flute", "Sam plays the flute.", "Sam thổi sáo ngang.", { tag: "long u · u_e" }),
      ],
      grammar: { title: "Long i, long o, long u", titleVi: "Nguyên âm dài i, o, u", steps: [
        { step: "Step 1 · long i · /aɪ/", title: "igh, y, i_e", titleVi: "igh, y, i_e", formula: "igh / y / i_e → long i",
          arrows: [["l + igh + t", "light", "igh đọc là /aɪ/ (h câm)."], ["cr + y", "cry", "y ở cuối từ ngắn đọc là /aɪ/."], ["b + i + k + e", "bike", "e câm ở cuối làm i đọc dài /aɪ/."]],
          en: "igh, y and i_e can all say long i.", vi: "igh, y và i_e đều có thể đọc là /aɪ/.", images: [img("light"), img("cry"), img("bike")],
          examples: [["light, cry, bike", "ánh đèn, kêu, xe đạp"], ["I can see a bright light.", "Mình thấy một ánh đèn sáng."]] },
        { step: "Step 2 · long o · /oʊ/", title: "oa, ow", titleVi: "oa, ow", formula: "oa / ow → long o",
          arrows: [["b + oa + t", "boat", "oa đọc là /oʊ/."], ["bl + ow", "blow", "ow ở cuối từ thường đọc là /oʊ/."]],
          en: "oa and ow can say long o.", vi: "oa và ow có thể đọc là /oʊ/.", images: [img("boat"), img("coat"), img("blow")],
          examples: [["boat, coat, blow", "thuyền, áo khoác, thổi"], ["I’m out in my boat.", "Mình đang ở trên thuyền."]] },
        { step: "Step 3 · long u · /uː/", title: "oo, ue, u_e", titleVi: "oo, ue, u_e", formula: "oo / ue / u_e → long u",
          arrows: [["r + oo + m", "room", "oo đọc là /uː/."], ["bl + ue", "blue", "ue đọc là /uː/."], ["fl + u + t + e", "flute", "e câm ở cuối làm u đọc dài /uː/."]],
          en: "oo, ue and u_e can say long u.", vi: "oo, ue và u_e có thể đọc là /uː/.", images: [img("room"), img("blue"), img("flute")],
          examples: [["room, moon, blue, flute", "phòng, mặt trăng, xanh dương, sáo ngang"], ["The sky is dark blue.", "Bầu trời màu xanh thẫm."]] },
      ], slides: [
        { step: 1, image: img("light"), top: "igh", build: [["[plain:l]", "âm l"], ["[key:igh]", "/aɪ/"], ["[plain:t]", "âm t"]], vi: "light: igh đọc là /aɪ/.", say: "l. igh. t. light." },
        { step: 1, image: img("cry"), top: "y", line: "[plain:cr|key:y]", vi: "cry: y cuối từ đọc là /aɪ/.", say: "cry" },
        { step: 1, image: img("bike"), top: "i_e", line: "[plain:b|key:i|plain:k|key:e]", vi: "bike: e câm làm i đọc dài.", say: "bike" },
        { step: 2, image: img("boat"), top: "oa", build: [["[plain:b]", "âm b"], ["[key:oa]", "/oʊ/"], ["[plain:t]", "âm t"]], vi: "boat: oa đọc là /oʊ/.", say: "b. oa. t. boat." },
        { step: 2, image: img("blow"), top: "ow", line: "[plain:bl|key:ow]", vi: "blow: ow đọc là /oʊ/.", say: "blow" },
        { step: 3, image: img("room"), top: "oo", build: [["[plain:r]", "âm r"], ["[key:oo]", "/uː/"], ["[plain:m]", "âm m"]], vi: "room: oo đọc là /uː/.", say: "r. oo. m. room." },
        { step: 3, image: img("blue"), top: "ue", line: "[plain:bl|key:ue]", vi: "blue: ue đọc là /uː/.", say: "blue" },
        { step: 3, image: img("flute"), top: "u_e", line: "[plain:fl|key:u|plain:t|key:e]", vi: "flute: e câm làm u đọc dài.", say: "flute" },
        { step: 3, bad: "blow → long u", line: "[plain:bl|key:ow] [plain:= long o]", vi: "blow có âm o dài, không phải u.", say: "blow. long o." },
        { step: 1, image: img("moon"), ask: { q: "[plain:moon, room, blue,] [key:sky]: [ask:which one is different?]", a: "[key:sky] [plain:has long i.]" }, vi: "Từ nào có âm khác?", aVi: "sky có âm i dài." },
        { step: 2, image: img("coat"), ask: { q: "[plain:coat, boat, snow,] [key:night]: [ask:which one is different?]", a: "[key:night] [plain:has long i.]" }, vi: "Từ nào có âm khác?", aVi: "night có âm i dài." },
      ] },
      chant: { en: "A cold, dark night, a bright blue moon. I ride my bike, I hear a flute. I row my boat in a warm coat!", vi: "Một đêm lạnh và tối, một vầng trăng xanh sáng. Mình đạp xe, mình nghe tiếng sáo. Mình chèo thuyền trong chiếc áo khoác ấm!",
        image: img("night-poem"), marks: ["night", "bright", "ride", "bike", "blue", "moon", "flute", "row", "boat", "coat"], source: "Our own chant with the sounds of page 19.", sourceVi: "Bài đồng dao do chúng mình viết với các âm của trang 19." },
      oops: { right: "light, cry, bike: long i · boat, blow: long o · room, blue, flute: long u", rightVi: "light, cry, bike: i dài · boat, blow: o dài · room, blue, flute: u dài", tip: "One sound can have different spellings.", tipVi: "Một âm có thể có nhiều cách viết." },
    },

    /* ---------- Lesson 5 · Reading (page 20) ---------- */
    {
      id: "5", title: "Music in the park", titleVi: "Âm nhạc trong công viên", sub: "Read about a big concert in the park, from picnic to fireworks", subVi: "Đọc về một buổi hòa nhạc lớn trong công viên, từ dã ngoại tới pháo hoa",
      stop: img("park-concert"), page: 20, cols: 3,
      words: [
        w("orchestra", "dàn nhạc", "orchestra", "A famous orchestra is playing in the park.", "Một dàn nhạc nổi tiếng đang chơi trong công viên.", { zoom: [50, 50, 2] }),
        w("picnic", "buổi dã ngoại", "picnic", "We have a picnic on a blanket.", "Chúng mình ăn dã ngoại trên tấm chăn.", { zoom: [50, 60, 2.2] }),
        w("cymbals", "chũm chọe", "cymbals", "The cymbals clang.", "Chũm chọe kêu xoảng xoảng.", { zoom: [50, 45, 2.2] }),
        w("flashlight", "đèn pin", "flashlight", "Little flashlights shine in the dark.", "Những chiếc đèn pin nhỏ chiếu sáng trong bóng tối.", { zoom: [55, 45, 2.4] }),
        w("fireworks", "pháo hoa", "fireworks", "Fireworks burst in the sky.", "Pháo hoa nổ tung trên bầu trời.", { zoom: [50, 35, 2] }),
        w("crowd", "đám đông", "crowd", "The crowd claps and cheers.", "Đám đông vỗ tay và reo hò.", { zoom: [50, 60, 2] }),
      ],
      grammar: { kind: "talk", title: "Words in a poem", titleVi: "Từ ngữ trong bài thơ", steps: [
        { step: "Step 1 · Sounds · Âm thanh", title: "What do we hear?", titleVi: "Chúng mình nghe gì?", formula: "We hear + the + instrument + sound word",
          arrows: [["the drums", "the drums bang", "bang: tiếng trống thùng thùng."], ["the cymbals", "the cymbals clang", "clang: tiếng chũm chọe xoảng xoảng."]],
          en: "A poem uses sound words: bang, clang.", vi: "Bài thơ dùng từ chỉ âm thanh: bang, clang.", images: [img("drums"), img("cymbals")],
          examples: [["We hear the big drums bang.", "Chúng mình nghe trống lớn thùng thùng."], ["We hear the cymbals clang.", "Chúng mình nghe chũm chọe xoảng xoảng."]] },
        { step: "Step 2 · When · Khi nào", title: "When the music stops", titleVi: "Khi bản nhạc kết thúc", formula: "When + each piece ends, + people + clap and cheer",
          arrows: [["each piece ends", "When each piece ends,", "When + chuyện xảy ra trước…"], ["people clap and cheer", "When each piece ends, people clap and cheer.", "…rồi nói chuyện xảy ra sau."]],
          en: "When tells us the time something happens.", vi: "When cho biết lúc chuyện xảy ra.", image: img("crowd"),
          examples: [["When each piece ends, people clap and cheer.", "Khi mỗi bản nhạc kết thúc, mọi người vỗ tay và reo hò."]] },
        { step: "Step 3 · Now · Bây giờ", title: "What is happening now?", titleVi: "Điều gì đang diễn ra?", formula: "The sky + is getting + dark",
          arrows: [["The sky gets dark.", "The sky is getting dark.", "Đang diễn ra lúc này → is + động từ -ing."], ["The lights shine.", "The lights are shining.", "Nhiều vật → are + -ing."]],
          en: "The poem tells what is happening now.", vi: "Bài thơ kể điều đang diễn ra ngay lúc đó.", images: [img("flashlight"), img("fireworks")],
          examples: [["The sky is getting dark.", "Bầu trời đang tối dần."], ["The flashlights are shining.", "Những chiếc đèn pin đang chiếu sáng."]] },
      ], slides: [
        { step: 1, image: img("drums"), top: "bang", build: [["[who:We]", "chúng mình"], ["[be:hear]", "nghe"], ["[plain:the big drums]", "trống lớn"], ["[key:bang].", "thùng thùng"]], vi: "Chúng mình nghe trống lớn thùng thùng." },
        { step: 1, image: img("cymbals"), top: "clang", line: "[who:We] [be:hear] [plain:the cymbals] [key:clang].", vi: "Chúng mình nghe chũm chọe xoảng xoảng." },
        { step: 2, image: img("crowd"), top: "When", build: [["[ask:When each piece ends,]", "khi mỗi bản nhạc kết thúc"], ["[who:people]", "mọi người"], ["[key:clap and cheer].", "vỗ tay và reo hò"]], vi: "Khi mỗi bản nhạc kết thúc, mọi người vỗ tay và reo hò." },
        { step: 3, image: img("flashlight"), top: "Now", build: [["[who:The sky]", "bầu trời"], ["[be:is]", "đang"], ["[key:getting dark].", "tối dần"]], vi: "Bầu trời đang tối dần." },
        { step: 3, bad: "The fireworks is shooting.", line: "[who:The fireworks] [be:are] [key:shooting] [plain:into the sky].", vi: "Nhiều pháo hoa → are." },
        { step: 1, image: img("cymbals"), ask: { q: "[ask:What] [be:makes] [who:a clanging sound]?", a: "[who:The cymbals]." }, vi: "Cái gì kêu xoảng xoảng?", aVi: "Chũm chọe." },
        { step: 3, image: img("fireworks"), ask: { q: "[ask:What] [be:happens] [plain:near the end of the concert]?", a: "[who:Fireworks] [key:shoot] [plain:into the sky]." }, vi: "Gần cuối buổi hòa nhạc có gì?", aVi: "Pháo hoa bắn lên trời." },
      ] },
      reading: {
        title: "The concert in the park", titleVi: "Buổi hòa nhạc trong công viên", image: img("park-concert"),
        topic: "What can you see and hear at a concert in the park?", topicVi: "Ở buổi hòa nhạc trong công viên, em thấy và nghe gì?",
        paras: [
          { name: "Verse 1", image: img("park-concert"), key: "orchestra", en: "The park is full of people today. A famous orchestra is here to play.", vi: "Hôm nay công viên đông nghịt người. Một dàn nhạc nổi tiếng đến đây biểu diễn." },
          { name: "Verse 2", image: img("picnic"), key: "picnic", en: "We sit on a picnic blanket and eat. Cookies, cakes and sandwiches: what a yummy treat!", vi: "Chúng mình ngồi trên tấm chăn dã ngoại và ăn. Bánh quy, bánh ngọt và bánh mì kẹp: ngon quá!" },
          { name: "Verse 3", image: img("orchestra"), key: "cymbals clang", en: "Trumpets call and cymbals clang. Flutes and violins sing, and the big drums bang.", vi: "Kèn trumpet ngân vang, chũm chọe xoảng xoảng. Sáo và vi-ô-lông cất tiếng, trống lớn thùng thùng." },
          { name: "Verse 4", image: img("crowd"), key: "clap and cheer", en: "When each piece ends, people clap and cheer. The music is amazing. We’re happy to be here.", vi: "Khi mỗi bản nhạc kết thúc, mọi người vỗ tay và reo hò. Âm nhạc thật tuyệt. Chúng mình vui vì được ở đây." },
          { name: "Verse 5", image: img("flashlight"), key: "flashlights", en: "Now it’s evening and the sky is dark. Little flashlights are shining in the park.", vi: "Giờ trời đã tối. Những chiếc đèn pin nhỏ đang chiếu sáng khắp công viên." },
          { name: "Verse 6", image: img("fireworks"), key: "Fireworks", en: "The concert’s nearly over. Fireworks shoot into the sky. I want to stay, but it’s time to say goodbye.", vi: "Buổi hòa nhạc sắp kết thúc. Pháo hoa bắn lên trời. Mình muốn ở lại, nhưng đã đến lúc chào tạm biệt." },
        ],
        match: [
          { q: "Where is the concert?", a: "In the park.", vi: "Buổi hòa nhạc ở đâu?", aVi: "Trong công viên." },
          { q: "What is making a clanging sound?", a: "The cymbals.", vi: "Cái gì kêu xoảng xoảng?", aVi: "Chũm chọe." },
          { q: "What is making a banging sound?", a: "The drums.", vi: "Cái gì kêu thùng thùng?", aVi: "Trống." },
          { q: "When do people clap and cheer?", a: "At the end of each piece of music.", vi: "Khi nào mọi người vỗ tay và reo hò?", aVi: "Khi mỗi bản nhạc kết thúc." },
          { q: "What happens near the end of the concert?", a: "Fireworks shoot into the sky.", vi: "Gần cuối buổi hòa nhạc có gì?", aVi: "Pháo hoa bắn lên trời." },
        ],
        source: "Our own short version of the poem “The Concert” on Student Book page 20; the book’s poem is in the book.",
        sourceVi: "Bài thơ ngắn do chúng mình viết theo bài “The Concert” ở Sách học sinh trang 20; bài thơ gốc có trong sách.",
      },
      oops: { wrong: "We hear the cymbals bang and the drums clang.", right: "We hear the cymbals clang and the drums bang.", tip: "Cymbals clang. Drums bang.", tipVi: "Chũm chọe kêu clang, trống kêu bang." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 21) ---------- */
    {
      id: "6", title: "Can she play the piano?", titleVi: "Bạn ấy có biết chơi piano không?", sub: "Listen to a music festival story, ask about four girls and spell -ing words", subVi: "Nghe chuyện lễ hội âm nhạc, hỏi về bốn bạn gái và viết từ đuôi -ing",
      stop: img("festival"), page: 21, cols: 3,
      words: [
        w("piano", "đàn piano", "piano", "Can she play the piano?", "Bạn ấy có biết chơi piano không?", { zoom: [50, 50, 2] }),
        w("guitar", "đàn ghi-ta", "guitar", "I want to play the guitar.", "Mình muốn chơi đàn ghi-ta.", { zoom: [50, 45, 2.2] }),
        w("singing", "ca hát", "singing", "Mary likes singing.", "Mary thích ca hát.", { zoom: [50, 40, 2] }),
        w("classical music", "nhạc cổ điển", "classical-music", "Does she like classical music?", "Bạn ấy có thích nhạc cổ điển không?", { zoom: [50, 50, 2] }),
        w("pop music", "nhạc pop", "pop-music", "Liz likes pop music.", "Liz thích nhạc pop.", { zoom: [50, 50, 2] }),
        w("festival", "lễ hội", "festival", "There was a music festival in the park.", "Đã có một lễ hội âm nhạc trong công viên.", { zoom: [50, 45, 2] }),
      ],
      grammar: { title: "Can she …? Does she like …? and -ing", titleVi: "Can she …? Does she like …? và đuôi -ing", steps: [
        { step: "Step 1 · Can · Biết, có thể", title: "Can she play …?", titleVi: "Bạn ấy có biết chơi … không?", formula: "Can + she + play + the + instrument? → Yes, she can. / No, she can’t.",
          arrows: [["She can play the piano.", "Can she play the piano?", "Hỏi: đưa can lên đầu câu."], ["Can she …?", "Yes, she can. / No, she can’t.", "Trả lời ngắn bằng can / can’t."]],
          en: "Put can first to ask. Answer with can or can’t.", vi: "Đưa can lên đầu để hỏi; trả lời bằng can hoặc can’t.", images: [img("mary"), img("piano")],
          examples: [["Can she play the piano? Yes, she can.", "Bạn ấy biết chơi piano không? Có, bạn ấy biết."], ["Can she play the drums? No, she can’t.", "Bạn ấy biết chơi trống không? Không, bạn ấy không biết."]] },
        { step: "Step 2 · Does · Có … không", title: "Does she like …?", titleVi: "Bạn ấy có thích … không?", formula: "Does + she + like + music? → Yes, she does. / No, she doesn’t.",
          arrows: [["She likes pop music.", "Does she like pop music?", "Hỏi: thêm Does, likes → like."], ["Does she …?", "Yes, she does. / No, she doesn’t.", "Trả lời ngắn bằng does / doesn’t."]],
          en: "Use Does to ask about she or he. The verb loses its -s.", vi: "Dùng Does để hỏi về she/he; động từ bỏ -s.", images: [img("susan"), img("classical-music")],
          examples: [["Does she like classical music? Yes, she does.", "Bạn ấy có thích nhạc cổ điển không? Có."], ["Does she like singing? No, she doesn’t.", "Bạn ấy có thích hát không? Không."]] },
        { step: "Step 3 · -ing · Đuôi -ing", title: "Double the last letter", titleVi: "Gấp đôi chữ cuối", formula: "short word + last letter + ing",
          arrows: [["stop", "stopping", "1 âm tiết, 1 nguyên âm ngắn, tận cùng phụ âm → gấp đôi."], ["clap", "clapping", "clap → clapp + ing."], ["play", "playing", "Tận cùng y → chỉ thêm -ing."], ["drink", "drinking", "Hai phụ âm cuối → chỉ thêm -ing."]],
          en: "One syllable, one short vowel, one last consonant: double it.", vi: "Một âm tiết, một nguyên âm ngắn, tận cùng một phụ âm: gấp đôi phụ âm.", images: [img("stopping"), img("clapping"), img("tapping")],
          examples: [["The band is stopping.", "Ban nhạc đang dừng lại."], ["We’re clapping our hands.", "Chúng mình đang vỗ tay."], ["He’s tapping his foot.", "Bạn ấy đang gõ nhịp chân."]] },
      ], slides: [
        { step: 1, image: img("mary"), top: "Ask", build: [["[be:Can]", "có biết"], ["[who:she]", "bạn ấy"], ["[key:play]", "chơi"], ["[plain:the piano]?", "đàn piano"]], vi: "Bạn ấy có biết chơi piano không?" },
        { step: 1, image: img("piano"), top: "Answer", line: "[plain:Yes,] [who:she] [be:can].", line2: "[plain:No,] [who:she] [be:can’t].", vi: "Có, bạn ấy biết. / Không, bạn ấy không biết." },
        { step: 1, pair: ["can’t", "cannot"], vi: "can’t là cách viết ngắn của cannot.", say: "can’t. cannot." },
        { step: 2, image: img("susan"), top: "Ask", build: [["[be:Does]", "có … không"], ["[who:she]", "bạn ấy"], ["[key:like]", "thích"], ["[plain:classical music]?", "nhạc cổ điển"]], vi: "Bạn ấy có thích nhạc cổ điển không?" },
        { step: 2, bad: "Does she likes pop music?", line: "[be:Does] [who:she] [key:like] [plain:pop music]?", vi: "Sau Does, like không thêm s." },
        { step: 2, pair: ["doesn’t", "does not"], vi: "doesn’t là cách viết ngắn của does not.", say: "doesn’t. does not." },
        { step: 3, pair: ["stop", "stopping"], mark: "→", vi: "Gấp đôi p, thêm -ing.", say: "stop. stopping." },
        { step: 3, image: img("clapping"), top: "Double it", build: [["[who:We’re]", "chúng mình đang"], ["[key:clapping]", "vỗ"], ["[plain:our hands].", "tay"]], vi: "Chúng mình đang vỗ tay." },
        { step: 3, pair: ["play", "playing"], mark: "→", vi: "Tận cùng y: chỉ thêm -ing.", say: "play. playing." },
        { step: 3, bad: "He’s taping his foot.", line: "[who:He’s] [key:tapping] [plain:his foot].", vi: "tap → tapping: gấp đôi p." },
        { step: 1, image: img("liz"), ask: { q: "[be:Can] [who:Liz] [key:play] [plain:the drums]?", a: "[plain:Yes,] [who:she] [be:can]." }, vi: "Liz có biết chơi trống không?", aVi: "Có, bạn ấy biết." },
        { step: 2, image: img("pam"), ask: { q: "[be:Does] [who:Pam] [key:like] [plain:pop music]?", a: "[plain:No,] [who:she] [be:doesn’t]." }, vi: "Pam có thích nhạc pop không?", aVi: "Không, bạn ấy không thích." },
      ] },
      builder: {
        how: "Choose a girl and a question. Tap a line to hear it. Then play: can your friend guess the girl?", howVi: "Chọn một bạn gái và một câu hỏi. Chạm để nghe. Rồi chơi: bạn em có đoán ra ai không?",
        pickers: [
          { label: "Choose a girl", labelVi: "Chọn một bạn", options: girls.map((g) => ({ label: g.name, image: g.image })) },
          { label: "Ask about", labelVi: "Hỏi về", options: asks.map((k) => ({ label: k.label, image: k.image })) },
        ],
        rows: girlRows,
        legend: [["be", "can / does"], ["who", "who"], ["key", "play / like"], ["plain", "yes or no"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      listening: {
        title: "Sandy’s music week", titleVi: "Tuần âm nhạc của Sandy",
        how: "Listen to each part, then pick the picture.", howVi: "Nghe từng đoạn, rồi chọn bức tranh.",
        parts: [
          { image: img("listen-festival"), en: "Last month, there was a big music festival in our town. It was fun!", vi: "Tháng trước, thị trấn mình có một lễ hội âm nhạc lớn. Vui lắm!", pick: "festival" },
          { image: img("listen-cousins"), en: "My cousins played in the festival. They played the guitar and the drums.", vi: "Các anh chị họ của mình đã biểu diễn ở lễ hội. Họ chơi ghi-ta và trống.", pick: "cousins" },
          { image: img("listen-piano"), en: "I have piano lessons on Fridays. My teacher is very nice.", vi: "Mình học piano vào các ngày thứ Sáu. Cô giáo mình rất hiền.", pick: "piano" },
          { image: img("listen-park"), en: "Today, Pete and Lucy are going to the park. There’s a concert there tonight.", vi: "Hôm nay Pete và Lucy sẽ ra công viên. Tối nay ở đó có buổi hòa nhạc.", pick: "park" },
        ],
        checks: [
          { line: "The festival was last month.", vi: "Lễ hội diễn ra vào tháng trước.", answer: true },
          { line: "Pete and Lucy are going to a park.", vi: "Pete và Lucy sẽ ra công viên.", answer: true },
          { line: "Sandy’s piano lessons are on Mondays.", vi: "Sandy học piano vào thứ Hai.", answer: false, fix: "They’re on Fridays." },
          { line: "The cousins played in the festival.", vi: "Các anh chị họ đã biểu diễn ở lễ hội.", answer: true },
        ],
        source: "Our own short listening with the people of Student Book page 21 (the book’s recording is audio only).",
        sourceVi: "Bài nghe ngắn do chúng mình viết với các nhân vật của Sách học sinh trang 21 (bài nghe gốc chỉ có âm thanh).",
      },
      writing: {
        title: "Spelling -ing words", titleVi: "Viết từ có đuôi -ing", page: 21,
        rule: "One syllable, one short vowel, one last consonant: double the last letter.", ruleVi: "Một âm tiết, một nguyên âm ngắn, tận cùng một phụ âm: gấp đôi chữ cuối.",
        verbs: [
          { base: "drink", ing: "drinking", double: false, why: "two last consonants", whyVi: "hai phụ âm cuối" },
          { base: "clap", ing: "clapping", double: true, why: "one short vowel, one last consonant", whyVi: "một nguyên âm ngắn, một phụ âm cuối" },
          { base: "play", ing: "playing", double: false, why: "ends in y", whyVi: "tận cùng là y" },
          { base: "watch", ing: "watching", double: false, why: "two last consonants", whyVi: "hai phụ âm cuối" },
          { base: "tap", ing: "tapping", double: true, why: "one short vowel, one last consonant", whyVi: "một nguyên âm ngắn, một phụ âm cuối" },
          { base: "open", ing: "opening", double: false, why: "two syllables", whyVi: "hai âm tiết" },
        ],
        frame: "I’m ___ my hands. My friend is ___ her foot.", frameVi: "Mình đang … tay. Bạn mình đang … chân.",
        model: "I’m clapping my hands. My friend is tapping her foot.", modelVi: "Mình đang vỗ tay. Bạn mình đang gõ nhịp chân.",
      },
      oops: { wrong: "Does she likes pop music?", right: "Does she like pop music?", tip: "After Does, the verb has no -s.", tipVi: "Sau Does, động từ không thêm -s." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "violin", options: ["violin", "guitar", "trumpet"], image: "assets/img/violin.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "drums", options: ["drums", "recorder", "stage"], image: "assets/img/drums.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "trumpet", options: ["trumpet", "violin", "program"], image: "assets/img/trumpet.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "recorder", options: ["recorder", "drums", "audience"], image: "assets/img/recorder.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "The people who watch a concert are the ___.", answer: "audience", options: ["audience", "stage", "program"], image: "assets/img/audience.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "The players stand on the ___.", answer: "stage", options: ["stage", "audience", "concert"], image: "assets/img/stage.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "A paper that tells you the music at a concert is a ___.", answer: "program", options: ["program", "recorder", "cheer"], image: "assets/img/program.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Violins, drums and trumpets are ___.", answer: "instruments", options: ["instruments", "audiences", "concerts"], image: "assets/img/instruments.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "Where did Amy’s family have the concert?", passage: "Amy: Look! Two years ago, we had a concert at our house in Australia. Amy: All our family and friends were there.", answer: "at their house", options: ["at their house", "at school", "in the park"], hint: "Read what Amy says." },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Amy played the guitar.", passage: "Leo: That’s me! I played the drums. Holly: Amy, you played the guitar! Amy: No, I don’t play the guitar. That isn’t a guitar! Holly: So, what instrument is it? It looks like a little guitar. Amy: It’s a violin! Look, it’s on my shoulder. Amy: It’s much smaller than a guitar!", answer: "False", hint: "Read what Amy says." },
    { id: "l1-11", lesson: "1", mode: "tf", prompt: "True or False: Leo played the drums.", passage: "Leo: That’s me! I played the drums. Holly: Amy, you played the guitar!", answer: "True" },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "A violin is much ___ than a guitar.", passage: "Amy: It’s a violin! Look, it’s on my shoulder. Amy: It’s much smaller than a guitar!", answer: "smaller", options: ["smaller", "bigger", "small"] },
    { id: "l1-13", lesson: "1", mode: "mc", prompt: "What’s Max’s idea?", passage: "Leo: Everyone was great. The audience clapped and cheered. Max: I have an idea. Let’s have a concert here, for our family and friends! Amy: Great idea!", answer: "Let’s have a concert here!", options: ["Let’s have a concert here!", "Let’s go to Australia!", "Let’s play the guitar!"] },
    { id: "l1-14", lesson: "1", mode: "blank", prompt: "The audience ___ and clapped. (cheer)", answer: "cheered", accept: ["cheered"], hint: "Add -ed.", image: "assets/img/cheer.webp" },
    { id: "l1-15", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Two years ago, we had a concert.", words: ["Two", "years", "ago,", "we", "had", "a", "concert."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "We ___ a concert at our house.", answer: "had", options: ["had", "have", "has"], image: "assets/img/had-concert.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "All our friends ___ there.", answer: "were", options: ["were", "was", "is"], image: "assets/img/friends-there.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Everyone ___ great.", answer: "was", options: ["was", "were", "are"], image: "assets/img/everyone-great.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Mom ___ the piano.", answer: "played", options: ["played", "plaied", "play"], image: "assets/img/mom-piano.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "The audience ___ and cheered.", answer: "clapped", options: ["clapped", "claped", "clap"], image: "assets/img/audience-clapped.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Tom ___ the trumpet.", answer: "tried", options: ["tried", "tryed", "try"], image: "assets/img/tom-trumpet.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "The concert ___ at home.", answer: "was", options: ["was", "were", "had"] },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Kate and James ___ on stage first.", answer: "were", options: ["were", "was", "had"], image: "assets/img/stage.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "They were on stage.", options: ["They were on stage.", "They was on stage.", "They had on stage."], hint: "they → were" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "We ___ dinner at home last night.", answer: "had", options: ["had", "haved", "has"] },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "Which spelling is right?", answer: "clapped", options: ["clapped", "claped", "clappped"], hint: "clap: one more p" },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "The audience ___ the concert. (enjoy)", answer: "enjoyed", accept: ["enjoyed"] },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "Leo ___ the drums. (play)", answer: "played", accept: ["played"], image: "assets/img/drums.webp" },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "All our friends were there.", words: ["All", "our", "friends", "were", "there."] },
    { id: "l2-15", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "The audience clapped and cheered.", words: ["The", "audience", "clapped", "and", "cheered."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "The day before today is ___.", answer: "yesterday", options: ["yesterday", "last night", "two weeks ago"], image: "assets/img/time-yesterday.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "We had a concert last ___.", answer: "week", options: ["week", "day", "ago"], image: "assets/img/time-last-week.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Five days ___, Jane had a party.", answer: "ago", options: ["ago", "last", "yesterday"], image: "assets/img/time-five-days.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "___ night, I played my drums.", answer: "Last", options: ["Last", "Ago", "Yesterday"], image: "assets/img/time-last-night.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "When was Lucy’s birthday?", passage: "Yesterday, it was Lucy’s birthday. She was ten.", answer: "yesterday", options: ["yesterday", "last week", "four weeks ago"], image: "assets/img/lucy-birthday.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "When was the family concert?", passage: "Lucy had a family concert last week. She played her recorder.", answer: "last week", options: ["last week", "yesterday", "four weeks ago"], image: "assets/img/lucy-concert.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "When did Lucy have dinner at Grandma’s house?", passage: "Five days ago, Lucy’s friend Jane had a party. Four weeks ago, they had dinner at Grandma’s house.", answer: "four weeks ago", options: ["four weeks ago", "five days ago", "last night"], image: "assets/img/lucy-dinner.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Which sentence is right?", answer: "We had a party two weeks ago.", options: ["We had a party two weeks ago.", "We had a party ago two weeks.", "We had a party two ago weeks."] },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Last night, I played my drums.", options: ["Last night, I played my drums.", "I last night played my drums.", "I played last my drums night."], hint: "“Last night” goes at the start or the end." },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "How old is Lucy now?", passage: "Yesterday, it was Lucy’s birthday. She was ten.", answer: "ten", options: ["ten", "nine", "eleven"], image: "assets/img/lucy-birthday.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "What did Lucy play at the concert?", passage: "Lucy had a family concert last week. She played her recorder.", answer: "her recorder", options: ["her recorder", "her drums", "her violin"] },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "My birthday was ___. (the day before today)", answer: "yesterday", accept: ["yesterday"] },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Last night, I played my drums.", words: ["Last", "night,", "I", "played", "my", "drums."] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We had a concert last week.", words: ["We", "had", "a", "concert", "last", "week."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has long i?", answer: "light", options: ["light", "boat", "room"], image: "assets/img/light.webp", speak: "light" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word has long o?", answer: "boat", options: ["boat", "bike", "blue"], image: "assets/img/boat.webp", speak: "boat" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word has long u?", answer: "flute", options: ["flute", "coat", "cry"], image: "assets/img/flute.webp", speak: "flute" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which is different? moon, room, blue, sky", answer: "sky", options: ["sky", "moon", "room", "blue"] },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which is different? light, smile, soap, cry", answer: "soap", options: ["soap", "light", "smile", "cry"] },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which is different? bone, elbow, snow, moon", answer: "moon", options: ["moon", "bone", "elbow", "snow"] },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which is different? dry, boat, like, night", answer: "boat", options: ["boat", "dry", "like", "night"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "coat", options: ["coat", "boat", "room"], image: "assets/img/coat.webp" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "moon", options: ["moon", "light", "flute"], image: "assets/img/moon.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which word has the same sound as “cry”?", answer: "light", options: ["light", "boat", "moon"], image: "assets/img/cry.webp", hint: "long i" },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "Which two words have the same sound?", answer: "blow and boat", options: ["blow and boat", "blow and blue", "boat and boot"], hint: "long o" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "You can sail in it on the sea. It’s a ___. (thuyền)", answer: "boat", image: "assets/img/boat.webp", accept: ["boat"] },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "It’s dark. Turn on the ___. (đèn)", answer: "light", image: "assets/img/light.webp", accept: ["light"] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Where is the concert?", passage: "Verse 1: The park is full of people today. A famous orchestra is here to play.", answer: "In the park.", options: ["In the park.", "At school.", "At home."] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Which instruments clang?", passage: "Verse 3: Trumpets call and cymbals clang. Flutes and violins sing, and the big drums bang.", answer: "the cymbals", options: ["the cymbals", "the drums", "the flutes"], hint: "Find the word clang." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Which instruments bang?", passage: "Verse 3: Trumpets call and cymbals clang. Flutes and violins sing, and the big drums bang.", answer: "the drums", options: ["the drums", "the violins", "the cymbals"], hint: "Find the word bang." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "When do people clap and cheer?", passage: "Verse 4: When each piece ends, people clap and cheer. The music is amazing. We’re happy to be here.", answer: "when each piece ends", options: ["when each piece ends", "before the concert", "when they eat"], hint: "Read the first line." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What happens near the end of the concert?", passage: "Verse 6: The concert’s nearly over. Fireworks shoot into the sky. I want to stay, but it’s time to say goodbye.", answer: "Fireworks shoot into the sky.", options: ["Fireworks shoot into the sky.", "The orchestra goes home.", "It starts to rain."] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What do they eat on the picnic blanket?", passage: "Verse 2: We sit on a picnic blanket and eat. Cookies, cakes and sandwiches: what a yummy treat!", answer: "cookies, cakes and sandwiches", options: ["cookies, cakes and sandwiches", "pizza and fries", "rice and fish"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "orchestra", options: ["orchestra", "crowd", "picnic"], image: "assets/img/orchestra.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "flashlight", options: ["flashlight", "fireworks", "cymbals"], image: "assets/img/flashlight.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "What is the sky like in the evening?", passage: "Verse 5: Now it’s evening and the sky is dark. Little flashlights are shining in the park.", answer: "dark", options: ["dark", "blue", "full of stars"], hint: "Read the first line." },
    { id: "l5-10", lesson: "5", mode: "tf", prompt: "True or False: Little flashlights shine in the park.", passage: "Verse 5: Now it’s evening and the sky is dark. Little flashlights are shining in the park.", answer: "True" },
    { id: "l5-11", lesson: "5", mode: "tf", prompt: "True or False: The child wants to stay.", passage: "Verse 6: The concert’s nearly over. Fireworks shoot into the sky. I want to stay, but it’s time to say goodbye.", answer: "True", hint: "Read the last line." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "Many people together are a ___.", answer: "crowd", accept: ["crowd"], image: "assets/img/crowd.webp" },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "We hear the cymbals clang.", words: ["We", "hear", "the", "cymbals", "clang."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Can she play the piano? Yes, she ___.", answer: "can", options: ["can", "does", "is"], image: "assets/img/piano.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Does she like pop music? No, she ___.", answer: "doesn’t", options: ["doesn’t", "can’t", "isn’t"], image: "assets/img/pop-music.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "___ she like classical music?", answer: "Does", options: ["Does", "Can", "Is"], image: "assets/img/classical-music.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Who can play the drums?", answer: "Liz", options: ["Liz", "Mary", "Susan"], image: "assets/img/drums.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "She can’t play the piano. She likes classical music. Who is it?", answer: "Susan", options: ["Susan", "Pam", "Mary"], image: "assets/img/susan.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Which -ing word is spelled right?", answer: "clapping", options: ["clapping", "claping", "clappping"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Which -ing word is spelled right?", answer: "playing", options: ["playing", "playying", "plaing"] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "When are the piano lessons?", passage: "I have piano lessons on Fridays. My teacher is very nice.", answer: "on Fridays", options: ["on Fridays", "on Mondays", "on Sundays"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "When was the music festival?", passage: "Last month, there was a big music festival in our town. It was fun!", answer: "last month", options: ["last month", "last week", "yesterday"], hint: "Read the first two words." },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "drinking", options: ["drinking", "drinkking", "drinkeing"], hint: "drink + ing" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "tapping", options: ["tapping", "taping", "tappeing"], image: "assets/img/tapping.webp", hint: "tap: one more p" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "stop + ing = ___", answer: "stopping", accept: ["stopping"], image: "assets/img/stopping.webp" },
    { id: "l6-13", lesson: "6", mode: "blank", prompt: "watch + ing = ___", answer: "watching", accept: ["watching"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Can she play the piano?", words: ["Can", "she", "play", "the", "piano?"] },
    { id: "l6-15", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Does she like classical music?", words: ["Does", "she", "like", "classical", "music?"] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Yesterday, the audience ___ and cheered.", answer: "clapped", options: ["clapped", "claps", "clap"], image: "assets/img/audience-clapped.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "Two years ago, we ___ a concert.", answer: "had", options: ["had", "have", "has"], image: "assets/img/concert.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Which word has long o?", answer: "coat", options: ["coat", "cry", "room"] },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "What makes a banging sound?", answer: "the drums", options: ["the drums", "the cymbals", "the violin"], image: "assets/img/drums.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "Can Mary play the piano?", answer: "Yes, she can.", options: ["Yes, she can.", "Yes, she does.", "No, she can’t."], image: "assets/img/mary.webp" },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "The concert was great.", options: ["The concert was great.", "The concert were great.", "The concert had great."], hint: "one concert → was" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit2-concert-lights", title: "Concert Lights", titleWords: ["Concert", "Lights"], course: "Family and Friends 4 · Unit 2", unit: "We had a concert",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a garden concert after dark: Amy, Leo, Holly and Max put on a show for their families, and the learner works the stage lamps, act by act, until every spotlight is burning",
      navigation: "a sliding-fader lighting console below the top bar: one slider per lesson climbs with each word played, and a lamp above it switches on after the slider tops out; then the closing act, box office and encore",
      signature: "words on spotlight cards that light up when heard; grammar on music sheets with notes for the steps, opening the step-by-step slides drawn as a stage between velvet curtains with a row of footlights for progress; Lucy’s calendar to tap; a dark stage whose spotlights come on, one per right answer, in the finale",
      fonts: ["Lalezar", "Lexend", "Patrick Hand"],
      palette: ["#24123a", "#ffc94a", "#6b2e8a", "#ff8a65", "#17677f", "#fbf4ea"],
      motifs: ["mixing-desk faders", "spotlight cones", "velvet curtains", "music staff", "footlights", "concert tickets"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Amy, Leo, Holly and Max on a little garden stage at night under strings of lights, with their families in the audience", line: "Bring up the lights for the family concert, act by act.", lineVi: "Bật đèn sân khấu cho buổi hòa nhạc gia đình, từng tiết mục một.", start: "Lights up!", focus: "60% 50%" },
    guide: { name: "Amy", image: img("amy"), alt: "Amy holding her violin and waving", hello: "Hi, I’m Amy! Answer the questions and light up every spotlight on our stage.", helloVi: "Chào em, mình là Amy! Trả lời câu hỏi để bật sáng mọi đèn trên sân khấu nhé." },
    lessons,
    girls, asks,
    final: {
      intro: "Answer a question to switch on each spotlight. Light the whole stage!", introVi: "Trả lời câu hỏi để bật từng đèn sân khấu. Thắp sáng cả sân khấu nào!",
      stop: img("finale-stage"),
      summary: [
        { lesson: "The concert", lessonVi: "Buổi hòa nhạc", cue: "Two years ago, we had a concert.", cueVi: "Hai năm trước, nhà mình đã có buổi hòa nhạc.", reply: "It isn’t a guitar. It’s a violin!", replyVi: "Đó không phải ghi-ta. Đó là vi-ô-lông!", key: "concert · audience · stage", keyVi: "hòa nhạc · khán giả · sân khấu" },
        { lesson: "We had a concert", lessonVi: "Chúng mình đã có buổi hòa nhạc", cue: "All our friends were there.", cueVi: "Tất cả bạn bè đều có mặt.", reply: "The audience clapped and cheered.", replyVi: "Khán giả vỗ tay và reo hò.", key: "had · was / were · -ed", keyVi: "had · was / were · -ed" },
        { lesson: "Last week", lessonVi: "Tuần trước", cue: "When was your birthday?", cueVi: "Sinh nhật bạn là khi nào?", reply: "My birthday was yesterday.", replyVi: "Sinh nhật mình là hôm qua.", key: "yesterday · last week · two weeks ago", keyVi: "hôm qua · tuần trước · hai tuần trước" },
        { lesson: "Long i, o and u", lessonVi: "Nguyên âm dài i, o, u", cue: "light, cry, bike", cueVi: "i dài", reply: "boat, blow · room, blue, flute", replyVi: "o dài · u dài", key: "igh · oa · oo · ue", keyVi: "igh · oa · oo · ue" },
        { lesson: "Music in the park", lessonVi: "Âm nhạc trong công viên", cue: "What makes a clanging sound?", cueVi: "Cái gì kêu xoảng xoảng?", reply: "The cymbals clang and the drums bang.", replyVi: "Chũm chọe kêu xoảng, trống kêu thùng.", key: "orchestra · fireworks", keyVi: "dàn nhạc · pháo hoa" },
        { lesson: "Can she play the piano?", lessonVi: "Bạn ấy có biết chơi piano không?", cue: "Can she play the piano?", cueVi: "Bạn ấy có biết chơi piano không?", reply: "No, she can’t. But she likes classical music.", replyVi: "Không, nhưng bạn ấy thích nhạc cổ điển.", key: "stop → stopping", keyVi: "gấp đôi chữ cuối" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "spotlights",
      items: [
        { word: "violin", vi: "đàn vi-ô-lông", image: img("violin") },
        { word: "drums", vi: "trống", image: img("drums") },
        { word: "trumpet", vi: "kèn trumpet", image: img("trumpet") },
        { word: "recorder", vi: "sáo dọc", image: img("recorder") },
        { word: "piano", vi: "đàn piano", image: img("piano") },
        { word: "guitar", vi: "đàn ghi-ta", image: img("guitar") },
        { word: "cymbals", vi: "chũm chọe", image: img("cymbals") },
        { word: "flute", vi: "sáo ngang", image: img("flute") },
        { word: "audience", vi: "khán giả", image: img("audience") },
        { word: "fireworks", vi: "pháo hoa", image: img("fireworks") },
      ],
      board: "{n} of {total} spotlights on", boardVi: "Đã bật {n}/{total} đèn sân khấu",
      got: "Yes! The spotlight on the {word} is on.", gotVi: "Đúng rồi! Đèn chiếu vào {vi} đã sáng.",
      all: "Every spotlight is on. The concert can start!", allVi: "Mọi đèn đã sáng. Buổi hòa nhạc bắt đầu thôi!",
      again: "Lights down, and start again", againVi: "Tắt đèn và chơi lại",
      how: "Answer to switch on the next spotlight.",
      cheerAll: "The stage is lit!", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
