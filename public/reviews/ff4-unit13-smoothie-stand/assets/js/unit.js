/* The Smoothie Stand, Family and Friends 4 Unit 13 “Can you help me?” (Student Book pages 104–109).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/stand.js.
   Every picture under assets/img/ is still a blank placeholder with its file name on it: ART-PROMPTS.md has the prompt
   for each one. Make the picture, save it as WebP under the same name, and the page picks it up.
   Sources: the book's contents page (words, grammar, phonics and skills of Unit 13), the Lesson Guide of this library
   (public/Lesson-Guide.csv, Book 4 Unit 13) and the teacher's own reminder sheets for FF4 Unit 13 (word lists and
   meanings). The Student Book pages 104–109 could not be read, so the story, the reading “Child Heroes”, the two
   phonics texts, the listening people and the interview are our own short versions, and the song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one paper cup at the stand: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#1d1147", accent1: "#ffb703", accent2: "#e63973", accent3: "#b5e655", accent4: "#7b4ae2", paper: "#fff6e9", ink: "#1b1030" };

  const story = {
    title: "Don’t forget the lid!", titleVi: "Đừng quên cái nắp!", right: ["Aunt Sue", "Leo"],
    panels: [
      { image: img("story-1"), alt: "A sunny morning at a little smoothie stand in the park; Amy points at the hot sun and Aunt Sue ties on her apron", lines: [
        ["Amy", "It’s so hot today! Let’s make smoothies for the stand.", "Hôm nay nóng quá! Mình làm sinh tố cho quầy đi."],
        ["Aunt Sue", "Good idea! Can you help me, Leo?", "Ý hay đấy! Leo giúp cô nhé?"]] },
      { image: img("story-2"), alt: "Leo takes a bottle of milk out of a small fridge under the counter", lines: [
        ["Aunt Sue", "Get the milk from the fridge, please.", "Lấy sữa trong tủ lạnh giúp cô nhé."],
        ["Leo", "OK! I’ll pour it in the blender.", "Vâng! Con sẽ rót sữa vào máy xay."]] },
      { image: img("story-3"), alt: "Amy peels a big mango and Max chops strawberries on a wooden board", lines: [
        ["Amy", "I’ll peel the mango.", "Mình sẽ gọt xoài."],
        ["Max", "And I’ll chop the strawberries.", "Còn mình sẽ thái dâu."]] },
      { image: img("story-4"), alt: "Leo presses the blender button; the blender has no lid and pink smoothie flies up into the air", lines: [
        ["Leo", "Ready? One, two, three … go!", "Sẵn sàng chưa? Một, hai, ba … bắt đầu!"],
        ["Amy", "Leo, stop! The lid!", "Leo, dừng lại! Cái nắp!"]] },
      { image: img("story-5"), alt: "Everyone is covered in pink smoothie and laughing; Aunt Sue points at Leo with a smile", lines: [
        ["Aunt Sue", "This is the boy who didn’t put the lid on!", "Đây là cậu bé đã không đậy nắp!"],
        ["Leo", "Sorry! Can you help me clean up, please?", "Con xin lỗi! Mọi người giúp con dọn dẹp nhé?"]] },
    ],
  };

  /* Lesson 2 builder: give someone a thing, then say it back with two object pronouns */
  const people = [
    { label: "Me", obj: "me", back: "you", viTo: "cho mình", viBack: "bạn", image: img("obj-me") },
    { label: "Leo", obj: "him", back: "him", viTo: "cho Leo", viBack: "cậu ấy", image: img("leo") },
    { label: "Holly", obj: "her", back: "her", viTo: "cho Holly", viBack: "cô bé", image: img("holly") },
    { label: "Max and Amy", obj: "them", back: "them", viTo: "cho Max và Amy", viBack: "hai bạn ấy", image: img("obj-them") },
    { label: "Us", obj: "us", back: "you", viTo: "cho chúng mình", viBack: "các bạn", image: img("obj-us") },
  ];
  const things = [
    { label: "the milk", it: "it", vi: "sữa", itVi: "nó", image: img("milk") },
    { label: "the strawberries", it: "them", vi: "chỗ dâu tây", itVi: "chúng", image: img("strawberry") },
  ];
  const giveRows = [];
  people.forEach((p, i) => things.forEach((t, j) => giveRows.push({
    pick: [i, j],
    q: `[plain:Please] [key:give] [who:${p.obj}] [plain:${t.label}].`,
    a: `[plain:OK! I’ll] [key:give] [be:${t.it}] [plain:to] [who:${p.back}].`,
    qVi: `Làm ơn đưa ${t.vi} ${p.viTo}.`,
    aVi: `Được! Mình sẽ đưa ${t.itVi} cho ${p.viBack}.`,
    image: p.image, tag: `${p.obj} · ${t.it}`,
  })));

  /* Lesson 3 builder: point at one, say who or what with who / that */
  const ones = [
    { label: "Leo", q: "[ask:Who] [be:is] [who:this]?", a: "[who:This is] [plain:the boy] [ask:who] [key:forgot the lid].", qVi: "Đây là ai?", aVi: "Đây là cậu bé đã quên đậy nắp.", image: img("who-boy-lid"), tag: "who" },
    { label: "Amy", q: "[ask:Who] [be:is] [who:this]?", a: "[who:This is] [plain:the girl] [ask:who] [key:peeled the mango].", qVi: "Đây là ai?", aVi: "Đây là cô bé đã gọt xoài.", image: img("who-girl-mango"), tag: "who" },
    { label: "Aunt Sue", q: "[ask:Who] [be:is] [who:this]?", a: "[who:This is] [plain:the woman] [ask:who] [key:cleaned the kitchen].", qVi: "Đây là ai?", aVi: "Đây là người phụ nữ đã lau dọn bếp.", image: img("who-woman-clean"), tag: "who" },
    { label: "the smoothie", q: "[ask:What] [be:is] [who:this]?", a: "[who:This is] [plain:the smoothie] [ask:that] [key:was in the blender].", qVi: "Đây là gì?", aVi: "Đây là ly sinh tố đã ở trong máy xay.", image: img("that-smoothie-blender"), tag: "that" },
    { label: "the cup", q: "[ask:What] [be:is] [who:this]?", a: "[who:This is] [plain:the cup] [ask:that] [key:has a straw].", qVi: "Đây là gì?", aVi: "Đây là cái cốc có ống hút.", image: img("that-cup-straw"), tag: "that" },
    { label: "the cat", q: "[ask:What] [be:is] [who:this]?", a: "[who:This is] [plain:the cat] [ask:that] [key:drank the milk].", qVi: "Đây là con gì?", aVi: "Đây là con mèo đã uống sữa.", image: img("that-cat-milk"), tag: "that" },
  ];
  const oneRows = ones.map((o, i) => ({ pick: [i], q: o.q, a: o.a, qVi: o.qVi, aVi: o.aVi, image: o.image, tag: o.tag }));

  /* who or that? a person or a thing, for the presentation's own slide and the page's sorting tray */
  const whothat = [
    { thing: "the boy", rest: "forgot the lid", answer: "who", image: img("who-boy-lid"), vi: "cậu bé đã quên đậy nắp" },
    { thing: "the smoothie", rest: "was in the blender", answer: "that", image: img("that-smoothie-blender"), vi: "ly sinh tố đã ở trong máy xay" },
    { thing: "the girl", rest: "peeled the mango", answer: "who", image: img("who-girl-mango"), vi: "cô bé đã gọt xoài" },
    { thing: "the cat", rest: "drank the milk", answer: "that", image: img("that-cat-milk"), vi: "con mèo đã uống sữa" },
    { thing: "the woman", rest: "cleaned the kitchen", answer: "who", image: img("who-woman-clean"), vi: "người phụ nữ đã lau dọn bếp" },
    { thing: "the cup", rest: "has a straw", answer: "that", image: img("that-cup-straw"), vi: "cái cốc có ống hút" },
    { thing: "the firefighter", rest: "helps people", answer: "who", image: img("firefighter"), vi: "người lính cứu hỏa giúp mọi người" },
    { thing: "the blender", rest: "made a big mess", answer: "that", image: img("blender"), vi: "cái máy xay đã làm bừa bộn" },
  ];

  /* what goes in the smoothie? for the presentation's own slide */
  const blender = [
    { word: "milk", image: img("milk"), goes: true, vi: "sữa" },
    { word: "a pencil", image: img("pencil"), goes: false, vi: "bút chì" },
    { word: "strawberries", image: img("strawberry"), goes: true, vi: "dâu tây" },
    { word: "a towel", image: img("towel"), goes: false, vi: "khăn tắm" },
    { word: "a mango", image: img("mango"), goes: true, vi: "xoài" },
    { word: "lentils", image: img("lentils"), goes: false, vi: "đậu lăng" },
  ];

  /* Lesson 5 reading: our own short version of two true stories of child heroes */
  const reading = {
    title: "Child Heroes", titleVi: "Những em nhỏ anh hùng",
    topic: "What makes a child a hero?", topicVi: "Điều gì làm một em nhỏ trở thành anh hùng?",
    ideas: [["helps people", img("carry")], ["is brave", img("brave")], ["is very big", img("collapse")], ["runs very fast", img("smoke")]],
    paras: [
      { who: "Lin Hao", en: "In 2008, a very strong earthquake hit China. Lin Hao was nine years old. His school collapsed.", vi: "Năm 2008, một trận động đất rất mạnh xảy ra ở Trung Quốc. Lin Hao khi ấy chín tuổi. Trường của cậu bị sập.", image: img("read-lin-1"), key: "His school collapsed" },
      { who: "Lin Hao", en: "Lin climbed out, but he went back. He carried two of his friends to a safe place. Later, he walked with the Chinese team at the Olympic Games.", vi: "Lin trèo ra ngoài, nhưng cậu quay lại. Cậu cõng hai người bạn đến nơi an toàn. Sau đó, cậu đi cùng đoàn Trung Quốc ở Thế vận hội.", image: img("read-lin-2"), key: "He carried two of his friends to a safe place" },
      { who: "Emilee", en: "Emilee was fourteen. One night, she was asleep. A fire started in her house, and there was smoke everywhere.", vi: "Emilee mười bốn tuổi. Một đêm, cô bé đang ngủ. Một đám cháy bắt đầu trong nhà, và khói ở khắp nơi.", image: img("read-emilee-1"), key: "she was asleep" },
      { who: "Emilee", en: "The smoke alarm woke her up. She woke her mom and dad, and she carried her little brother out of the house. Nobody was hurt.", vi: "Chuông báo khói đánh thức cô bé. Cô bé gọi bố mẹ dậy và bế em trai ra khỏi nhà. Không ai bị thương.", image: img("read-emilee-2"), key: "she carried her little brother out of the house" },
    ],
    who: [
      { line: "This hero helped at school.", vi: "Bạn anh hùng này đã giúp đỡ ở trường.", answer: "Lin Hao", proof: "His school collapsed" },
      { line: "This hero woke up the family.", vi: "Bạn anh hùng này đã gọi cả nhà dậy.", answer: "Emilee", proof: "She woke her mom and dad" },
      { line: "This hero went to the Olympic Games.", vi: "Bạn anh hùng này đã đến Thế vận hội.", answer: "Lin Hao", proof: "he walked with the Chinese team at the Olympic Games" },
      { line: "This hero carried a little child.", vi: "Bạn anh hùng này đã bế một em nhỏ.", answer: "Emilee", proof: "she carried her little brother" },
    ],
    source: "Our own short version of the two true stories in the reading on Student Book page 108.",
    sourceVi: "Bài đọc ngắn do chúng mình viết lại từ hai câu chuyện có thật ở trang 108.",
  };

  /* Lesson 6 listening: four helpers say how they help; the class picks the picture */
  const helpOptions = [
    { word: "puts out fires", vi: "dập lửa", image: img("help-fire") },
    { word: "helps sick animals", vi: "giúp con vật bị ốm", image: img("help-animals") },
    { word: "looks after sick people", vi: "chăm sóc người bệnh", image: img("help-sick") },
    { word: "helps swimmers at the beach", vi: "giúp người bơi ở bãi biển", image: img("help-beach") },
    { word: "helps lost children", vi: "giúp trẻ bị lạc", image: img("help-lost") },
  ];
  const listen = [
    { who: "Mr. Brown", vi: "Chú Brown", job: "firefighter", image: img("firefighter"), help: "puts out fires",
      line: "Hello! I’m Mr. Brown. I wear a big yellow uniform, and I help people when there’s a fire.", lineVi: "Xin chào! Chú là chú Brown. Chú mặc bộ đồng phục vàng to, và chú giúp mọi người khi có cháy." },
    { who: "Ms. Green", vi: "Cô Green", job: "vet", image: img("vet"), help: "helps sick animals",
      line: "Hi! I’m Ms. Green. I work with animals. I help cats and dogs that are sick.", lineVi: "Chào em! Cô là cô Green. Cô làm việc với động vật. Cô giúp những chú mèo, chú chó bị ốm." },
    { who: "Mrs. Diaz", vi: "Cô Diaz", job: "nurse", image: img("nurse"), help: "looks after sick people",
      line: "I’m Mrs. Diaz. I work in a hospital, and I look after people who are sick.", lineVi: "Cô là cô Diaz. Cô làm việc ở bệnh viện, và cô chăm sóc những người bị bệnh." },
    { who: "Sam", vi: "Anh Sam", job: "lifeguard", image: img("lifeguard"), help: "helps swimmers at the beach",
      line: "Hey! I’m Sam. I work at the beach. I help swimmers who are in trouble in the sea.", lineVi: "Chào! Anh là Sam. Anh làm việc ở bãi biển. Anh giúp những người bơi gặp nguy hiểm dưới biển." },
  ];

  /* Lesson 6 writing: an interview, built from choices */
  const writing = {
    title: "An interview", titleVi: "Một bài phỏng vấn",
    jobs: [
      { job: "firefighter", a: "a firefighter", image: img("firefighter"), uniform: true, help: "people when there’s a fire", helpVi: "mọi người khi có cháy", where: "at the fire station", whereVi: "ở trạm cứu hỏa" },
      { job: "vet", a: "a vet", image: img("vet"), uniform: false, help: "animals that are sick", helpVi: "những con vật bị ốm", where: "at an animal hospital", whereVi: "ở bệnh viện thú y" },
      { job: "nurse", a: "a nurse", image: img("nurse"), uniform: true, help: "people who are sick", helpVi: "những người bị bệnh", where: "at a hospital", whereVi: "ở bệnh viện" },
      { job: "lifeguard", a: "a lifeguard", image: img("lifeguard"), uniform: true, help: "swimmers at the beach", helpVi: "những người bơi ở bãi biển", where: "at the beach", whereVi: "ở bãi biển" },
    ],
    because: ["I like helping people", "every day is different", "I love my town"],
    becauseVi: ["tôi thích giúp đỡ mọi người", "mỗi ngày đều khác nhau", "tôi yêu thị trấn của mình"],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 104) ---------- */
    {
      id: "1", title: "Making smoothies", titleVi: "Làm sinh tố", sub: "Ten words for making a smoothie, and the story of the missing lid", subVi: "Mười từ để làm sinh tố và câu chuyện cái nắp bị quên",
      stop: img("smoothie"), page: 104, cols: 5,
      words: [
        w("smoothie", "sinh tố", "smoothie", "A mango smoothie, please!", "Cho mình một ly sinh tố xoài!", { tag: "thing", zoom: [50, 45, 2.2] }),
        w("milk", "sữa", "milk", "Get the milk from the fridge.", "Lấy sữa trong tủ lạnh.", { tag: "food", zoom: [50, 40, 2.2] }),
        w("fridge", "tủ lạnh", "fridge", "The milk is in the fridge.", "Sữa ở trong tủ lạnh.", { tag: "thing", zoom: [50, 35, 2] }),
        w("pour", "rót", "pour", "Pour the milk in the blender.", "Rót sữa vào máy xay.", { tag: "action", zoom: [50, 40, 2.2] }),
        w("blender", "máy xay", "blender", "Put the fruit in the blender.", "Cho trái cây vào máy xay.", { tag: "thing", zoom: [50, 50, 2] }),
        w("strawberry", "dâu tây", "strawberry", "I love strawberry smoothies.", "Mình rất thích sinh tố dâu.", { tag: "food", zoom: [50, 50, 2.4] }),
        w("chop", "thái, cắt nhỏ", "chop", "Max chops the strawberries.", "Max thái dâu tây.", { tag: "action", zoom: [50, 55, 2.2] }),
        w("lid", "nắp", "lid", "Don’t forget the lid!", "Đừng quên cái nắp!", { tag: "thing", zoom: [50, 40, 2.4] }),
        w("mango", "xoài", "mango", "This mango is big and yellow.", "Quả xoài này to và vàng.", { tag: "food", zoom: [50, 50, 2.2] }),
        w("peel", "gọt vỏ, bóc vỏ", "peel", "Amy peels the mango.", "Amy gọt vỏ xoài.", { tag: "action", zoom: [50, 50, 2.2] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask for help · Nhờ giúp", title: "Can you help me, please?", titleVi: "Giúp mình nhé?", formula: "Can you + help me + , please? → Sure!",
          en: "Ask Can you help me, please? Answer Sure! or Of course!", vi: "Hỏi Can you help me, please? Đáp Sure! hoặc Of course!", image: img("story-1"),
          examples: [["Can you help me, Leo?", "Leo giúp cô nhé?"], ["Sure! I’ll pour the milk.", "Được ạ! Con sẽ rót sữa."]] },
        { step: "Step 2 · Tell how · Chỉ cách làm", title: "Get the milk, pour it in", titleVi: "Lấy sữa, rót vào", formula: "Get + the milk + from the fridge. → Pour + it + in the blender.",
          en: "Start with the verb to say what to do.", vi: "Bắt đầu bằng động từ để nói cần làm gì.", image: img("story-2"),
          examples: [["Get the milk from the fridge, please.", "Lấy sữa trong tủ lạnh giúp cô nhé."], ["Peel the mango. Chop the strawberries.", "Gọt xoài. Thái dâu."]] },
        { step: "Step 3 · Don’t forget · Đừng quên", title: "Don’t forget the lid!", titleVi: "Đừng quên cái nắp!", formula: "Don’t + forget + the lid!",
          en: "Say Don’t forget … to help someone remember.", vi: "Nói Don’t forget … để nhắc ai nhớ làm gì.", image: img("story-4"),
          examples: [["Leo, stop! The lid!", "Leo, dừng lại! Cái nắp!"], ["Don’t forget the lid!", "Đừng quên cái nắp!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask for help", build: [["[ask:Can]", "có thể"], ["[who:you]", "bạn"], ["[key:help me], [plain:please]?", "giúp mình, nhé"]], vi: "Bạn giúp mình nhé?" },
        { step: 1, image: img("story-2"), top: "Say yes", line: "[key:Sure!] [plain:I’ll pour the milk.]", vi: "Được! Mình sẽ rót sữa." },
        { step: 2, image: img("story-2"), top: "What to do", build: [["[key:Get]", "lấy"], ["[plain:the milk]", "sữa"], ["[who:from the fridge].", "từ tủ lạnh"]], vi: "Lấy sữa trong tủ lạnh." },
        { step: 2, image: img("pour"), line: "[key:Pour] [plain:it] [who:in the blender].", vi: "Rót nó vào máy xay." },
        { step: 2, bad: "You peel the mango, please.", line: "[key:Peel] [plain:the mango], [plain:please].", vi: "Muốn chỉ cách làm, bắt đầu bằng động từ." },
        { step: 3, image: img("lid"), top: "Remember!", build: [["[ask:Don’t]", "đừng"], ["[key:forget]", "quên"], ["[plain:the lid]!", "cái nắp"]], vi: "Đừng quên cái nắp!" },
        { step: 1, image: img("story-5"), ask: { q: "[ask:What] [be:does] [who:Leo] [key:ask]?", a: "[ask:Can] [who:you] [key:help me] [plain:clean up], [plain:please]?" }, vi: "Leo nhờ gì?", aVi: "Mọi người giúp con dọn dẹp nhé?" },
        { step: 2, image: img("mango"), ask: { q: "[ask:What] [be:does] [who:Amy] [key:do]?", a: "[who:She] [key:peels] [plain:the mango]." }, vi: "Amy làm gì?", aVi: "Bạn ấy gọt xoài." },
      ] },
      story,
      oops: { wrong: "Don’t forget put the lid on!", right: "Don’t forget the lid!", tip: "Don’t forget + the thing.", tipVi: "Don’t forget + đồ vật cần nhớ." },
    },

    /* ---------- Lesson 2 · Grammar (page 105) ---------- */
    {
      id: "2", title: "Help me! Help him!", titleVi: "Giúp mình! Giúp cậu ấy!", sub: "Object pronouns after a verb: me, you, him, her, it, us, them", subVi: "Đại từ tân ngữ sau động từ: me, you, him, her, it, us, them",
      stop: img("obj-him"), page: 105, cols: 4,
      words: [
        w("me", "tôi, mình (sau động từ)", "obj-me", "Can you help me, please?", "Bạn giúp mình nhé?", { tag: "I → me" }),
        w("you", "bạn (sau động từ)", "obj-you", "Sure! I’ll help you.", "Được! Mình sẽ giúp bạn.", { tag: "you → you" }),
        w("him", "anh ấy, cậu ấy", "obj-him", "Leo needs help. Let’s help him.", "Leo cần giúp. Mình giúp cậu ấy đi.", { tag: "he → him" }),
        w("her", "cô ấy, bạn ấy (nữ)", "obj-her", "Holly is thirsty. Give her a smoothie.", "Holly khát. Đưa bạn ấy ly sinh tố.", { tag: "she → her" }),
        w("it", "nó (đồ vật)", "obj-it", "Here’s the milk. Pour it in.", "Sữa đây. Rót nó vào.", { tag: "it → it" }),
        w("us", "chúng mình", "obj-us", "Aunt Sue makes smoothies for us.", "Cô Sue làm sinh tố cho chúng mình.", { tag: "we → us" }),
        w("them", "họ, chúng", "obj-them", "Here are the strawberries. Chop them.", "Dâu đây. Thái chúng đi.", { tag: "they → them" }),
      ],
      grammar: { title: "Object pronouns", titleVi: "Đại từ tân ngữ", steps: [
        { step: "Step 1 · I, you · Tôi, bạn", title: "Help me! I’ll help you.", titleVi: "Giúp mình! Mình sẽ giúp bạn.", formula: "verb + me / you",
          arrows: [["Help I!", "Help me!", "Sau động từ, I đổi thành me."], ["I’ll help you.", "I’ll help you.", "you vẫn là you."], ["Can you help I?", "Can you help me?", "Người được giúp đứng sau help → me."]],
          en: "After a verb, I becomes me. You stays you.", vi: "Sau động từ, I đổi thành me, you vẫn là you.", images: [img("obj-me"), img("obj-you")],
          examples: [["Please help me.", "Làm ơn giúp mình."], ["I’ll help you.", "Mình sẽ giúp bạn."]] },
        { step: "Step 2 · he, she, it", title: "Help him, give her, pour it", titleVi: "Giúp cậu ấy, đưa cô bé, rót nó", formula: "verb + him / her / it",
          arrows: [["Leo", "him", "Một bạn nam (he) → him."], ["Holly", "her", "Một bạn nữ (she) → her."], ["the milk", "it", "Một đồ vật → it."]],
          en: "he becomes him, she becomes her, and it stays it.", vi: "he → him, she → her, it vẫn là it.", images: [img("obj-him"), img("obj-her"), img("obj-it")],
          examples: [["Leo needs help. Let’s help him.", "Leo cần giúp. Mình giúp cậu ấy đi."], ["Holly is thirsty. Give her a smoothie.", "Holly khát. Đưa bạn ấy ly sinh tố."], ["Here’s the milk. Pour it in.", "Sữa đây. Rót nó vào."]] },
        { step: "Step 3 · we, they", title: "Help us, chop them", titleVi: "Giúp chúng mình, thái chúng", formula: "verb + us / them",
          arrows: [["we", "us", "Chúng mình (we) → us."], ["the strawberries", "them", "Nhiều đồ vật → them."], ["Max and Amy", "them", "Nhiều người → cũng là them."]],
          en: "we becomes us, they becomes them. Them is for people and things.", vi: "we → us, they → them. them dùng cho cả người lẫn vật.", images: [img("obj-us"), img("obj-them")],
          examples: [["Aunt Sue makes smoothies for us.", "Cô Sue làm sinh tố cho chúng mình."], ["Here are the strawberries. Chop them.", "Dâu đây. Thái chúng đi."]] },
      ], slides: [
        { step: 1, pair: ["I", "me"], mark: "→", vi: "Sau động từ, I đổi thành me.", say: "I. me." },
        { step: 1, image: img("obj-me"), top: "Help me!", build: [["[ask:Can] [who:you]", "bạn có thể"], ["[key:help]", "giúp"], ["[be:me], [plain:please]?", "mình, nhé"]], vi: "Bạn giúp mình nhé?" },
        { step: 1, image: img("obj-you"), line: "[plain:Sure! I’ll] [key:help] [be:you].", vi: "Được! Mình sẽ giúp bạn." },
        { step: 1, bad: "Please help I.", line: "[plain:Please] [key:help] [be:me].", vi: "Sau help dùng me, không dùng I." },
        { step: 2, pair: ["he · she · it", "him · her · it"], mark: "→", vi: "he → him, she → her, it → it", say: "he, him. she, her. it, it." },
        { step: 2, image: img("obj-him"), top: "Leo → him", build: [["[plain:Leo needs help.]", "Leo cần giúp."], ["[plain:Let’s] [key:help]", "mình hãy giúp"], ["[be:him].", "cậu ấy"]], vi: "Leo cần giúp. Mình giúp cậu ấy đi." },
        { step: 2, image: img("obj-her"), line: "[key:Give] [be:her] [plain:a smoothie].", vi: "Đưa bạn ấy một ly sinh tố." },
        { step: 2, image: img("obj-it"), line: "[plain:Here’s the milk.] [key:Pour] [be:it] [plain:in].", vi: "Sữa đây. Rót nó vào." },
        { step: 2, bad: "Holly is thirsty. Give she a smoothie.", line: "[key:Give] [be:her] [plain:a smoothie].", vi: "Sau động từ: she → her." },
        { step: 3, pair: ["we · they", "us · them"], mark: "→", vi: "we → us, they → them", say: "we, us. they, them." },
        { step: 3, image: img("obj-us"), top: "we → us", build: [["[who:Aunt Sue]", "cô Sue"], ["[key:makes] [plain:smoothies]", "làm sinh tố"], ["[plain:for] [be:us].", "cho chúng mình"]], vi: "Cô Sue làm sinh tố cho chúng mình." },
        { step: 3, image: img("obj-them"), line: "[plain:Here are the strawberries.] [key:Chop] [be:them].", vi: "Dâu đây. Thái chúng đi." },
        { step: 2, image: img("leo"), ask: { q: "[plain:Leo is sad.] [plain:Can we] [key:help] [be:___]?", a: "[plain:Yes! Let’s] [key:help] [be:him]." }, vi: "Leo buồn. Mình giúp ___ được không?", aVi: "Được! Mình giúp cậu ấy đi." },
        { step: 3, image: img("strawberry"), ask: { q: "[plain:Here are the strawberries.] [key:Wash] [be:___].", a: "[key:Wash] [be:them]." }, vi: "Dâu đây. Rửa ___ đi.", aVi: "Rửa chúng đi." },
      ] },
      builder: {
        how: "Pick who gets it and what you give. Tap a line to hear it.", howVi: "Chọn người nhận và món em đưa. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who gets it?", labelVi: "Ai nhận?", options: people.map((p) => ({ label: p.label, image: p.image })) },
          { label: "What?", labelVi: "Món gì?", options: things.map((t) => ({ label: t.label, image: t.image })) },
        ],
        rows: giveRows,
        legend: [["who", "the person: me, him, her, us, them"], ["be", "the thing: it, them"], ["key", "the verb"], ["plain", "the rest"]],
        askLabel: "Ask", askLabelVi: "Nhờ", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Holly is thirsty. Give she a smoothie.", right: "Holly is thirsty. Give her a smoothie.", tip: "After a verb: me, you, him, her, it, us, them.", tipVi: "Sau động từ dùng me, you, him, her, it, us, them." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 106) ---------- */
    {
      id: "3", title: "The boy who …", titleVi: "Cậu bé đã …", sub: "Join two ideas with who for people and that for things", subVi: "Nối hai ý bằng who cho người và that cho vật",
      stop: img("who-boy-lid"), page: 106, cols: 3,
      words: [
        w("the boy who forgot the lid", "cậu bé đã quên đậy nắp", "who-boy-lid", "This is the boy who forgot the lid.", "Đây là cậu bé đã quên đậy nắp.", { tag: "who", zoom: [45, 40, 2] }),
        w("the girl who peeled the mango", "cô bé đã gọt xoài", "who-girl-mango", "This is the girl who peeled the mango.", "Đây là cô bé đã gọt xoài.", { tag: "who", zoom: [55, 50, 2] }),
        w("the woman who cleaned the kitchen", "người phụ nữ đã lau dọn bếp", "who-woman-clean", "This is the woman who cleaned the kitchen.", "Đây là người phụ nữ đã lau dọn bếp.", { tag: "who", zoom: [45, 45, 2] }),
        w("the smoothie that was in the blender", "ly sinh tố đã ở trong máy xay", "that-smoothie-blender", "This is the smoothie that was in the blender.", "Đây là ly sinh tố đã ở trong máy xay.", { tag: "that", zoom: [50, 50, 2] }),
        w("the cup that has a straw", "cái cốc có ống hút", "that-cup-straw", "I want the cup that has a straw.", "Mình muốn cái cốc có ống hút.", { tag: "that", zoom: [50, 35, 2.2] }),
        w("the cat that drank the milk", "con mèo đã uống sữa", "that-cat-milk", "This is the cat that drank the milk!", "Đây là con mèo đã uống sữa!", { tag: "that", zoom: [50, 55, 2.2] }),
      ],
      song: { title: "This is the boy …", titleVi: "Đây là cậu bé …", page: 106,
        note: "Sing the song with the class from the Student Book. Tap who and that each time you hear them.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Chạm vào who và that mỗi khi nghe thấy.",
        listenFor: ["This is", "the boy", "who", "that"] },
      grammar: { title: "who and that", titleVi: "who và that", steps: [
        { step: "Step 1 · who · Người", title: "who for people", titleVi: "who dùng cho người", formula: "This is + the boy + who + did something.",
          arrows: [["This is the boy. He forgot the lid.", "This is the boy who forgot the lid.", "Hai câu → nối bằng who."], ["the boy … he", "the boy who", "who thay cho he / she, nên bỏ he."], ["the girl", "the girl who", "Người (boy, girl, woman) → who."]],
          en: "Use who to say more about a person.", vi: "Dùng who để nói thêm về một người.", images: [img("who-boy-lid"), img("who-girl-mango")],
          examples: [["This is the boy who forgot the lid.", "Đây là cậu bé đã quên đậy nắp."], ["This is the girl who peeled the mango.", "Đây là cô bé đã gọt xoài."]] },
        { step: "Step 2 · that · Vật", title: "that for things", titleVi: "that dùng cho vật", formula: "This is + the smoothie + that + was in the blender.",
          arrows: [["This is the smoothie. It was in the blender.", "This is the smoothie that was in the blender.", "Hai câu → nối bằng that."], ["the smoothie … it", "the smoothie that", "that thay cho it, nên bỏ it."], ["the cat", "the cat that", "Đồ vật và con vật → that."]],
          en: "Use that to say more about a thing or an animal.", vi: "Dùng that để nói thêm về một đồ vật hay con vật.", images: [img("that-smoothie-blender"), img("that-cup-straw")],
          examples: [["This is the smoothie that was in the blender.", "Đây là ly sinh tố đã ở trong máy xay."], ["I want the cup that has a straw.", "Mình muốn cái cốc có ống hút."]] },
        { step: "Step 3 · Which one? · Cái nào?", title: "Which one? The one that …", titleVi: "Cái nào? Cái mà …", formula: "Which one + do you want? → The one + that + has a straw.",
          arrows: [["Which cup?", "Which one do you want?", "Chọn trong nhiều cái → Which one?"], ["The cup that has a straw.", "The one that has a straw.", "Không nhắc lại cup → nói the one."]],
          en: "Ask Which one? Answer The one that … or The one who …", vi: "Hỏi Which one? Đáp The one that … hoặc The one who …", images: [img("that-cup-straw"), img("smoothie")],
          examples: [["Which one do you want? The one that has a straw.", "Bạn muốn cái nào? Cái có ống hút."], ["Which boy is Leo? The one who forgot the lid!", "Bạn nào là Leo? Bạn đã quên đậy nắp!"]] },
      ], slides: [
        { step: 1, pair: ["This is the boy. He forgot the lid.", "This is the boy who forgot the lid."], mark: "→", vi: "Hai câu thành một câu với who.", say: "This is the boy who forgot the lid." },
        { step: 1, image: img("who-boy-lid"), top: "who = a person", build: [["[who:This is]", "đây là"], ["[plain:the boy]", "cậu bé"], ["[ask:who]", "người mà"], ["[key:forgot the lid].", "đã quên đậy nắp"]], vi: "Đây là cậu bé đã quên đậy nắp." },
        { step: 1, image: img("who-girl-mango"), line: "[who:This is] [plain:the girl] [ask:who] [key:peeled the mango].", vi: "Đây là cô bé đã gọt xoài." },
        { step: 1, bad: "This is the boy who he forgot the lid.", line: "[who:This is] [plain:the boy] [ask:who] [key:forgot the lid].", vi: "Đã có who thì bỏ he." },
        { step: 2, pair: ["This is the smoothie. It was in the blender.", "This is the smoothie that was in the blender."], mark: "→", vi: "Hai câu thành một câu với that.", say: "This is the smoothie that was in the blender." },
        { step: 2, image: img("that-smoothie-blender"), top: "that = a thing", build: [["[who:This is]", "đây là"], ["[plain:the smoothie]", "ly sinh tố"], ["[ask:that]", "cái mà"], ["[key:was in the blender].", "đã ở trong máy xay"]], vi: "Đây là ly sinh tố đã ở trong máy xay." },
        { step: 2, image: img("that-cat-milk"), line: "[who:This is] [plain:the cat] [ask:that] [key:drank the milk]!", vi: "Đây là con mèo đã uống sữa!" },
        { step: 2, bad: "This is the cup who has a straw.", line: "[who:This is] [plain:the cup] [ask:that] [key:has a straw].", vi: "Đồ vật dùng that, không dùng who." },
        { step: 3, image: img("that-cup-straw"), top: "Which one?", build: [["[ask:Which one]", "cái nào"], ["[be:do] [who:you]", "bạn"], ["[key:want]?", "muốn"]], vi: "Bạn muốn cái nào?" },
        { step: 3, image: img("that-cup-straw"), line: "[plain:The one] [ask:that] [key:has a straw].", vi: "Cái có ống hút." },
        { step: 1, image: img("who-woman-clean"), ask: { q: "[who:This is] [plain:the woman] [ask:___] [key:cleaned the kitchen].", a: "[who:This is] [plain:the woman] [ask:who] [key:cleaned the kitchen]." }, vi: "who hay that?", aVi: "who: người phụ nữ là một người." },
        { step: 2, image: img("blender"), ask: { q: "[who:This is] [plain:the blender] [ask:___] [key:made a big mess].", a: "[who:This is] [plain:the blender] [ask:that] [key:made a big mess]." }, vi: "who hay that?", aVi: "that: cái máy xay là một đồ vật." },
      ] },
      builder: {
        how: "Pick one. Tap a line to hear who or what it is.", howVi: "Chọn một. Chạm vào câu để nghe đó là ai hay cái gì.",
        pickers: [
          { label: "Point at one", labelVi: "Chỉ vào một", options: ones.map((o) => ({ label: o.label, image: o.image })) },
        ],
        rows: oneRows,
        legend: [["ask", "who (people) · that (things)"], ["who", "This is"], ["key", "what they did, what it has"], ["plain", "the person or thing"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "This is the cup who has a straw.", right: "This is the cup that has a straw.", tip: "who for people, that for things.", tipVi: "who cho người, that cho vật." },
    },

    /* ---------- Lesson 4 · Phonics and spelling (page 107) ---------- */
    {
      id: "4", title: "-el and -il", titleVi: "Đuôi -el và -il", sub: "Two spellings for one soft ending: camel, pencil", subVi: "Hai cách viết cho một âm cuối nhẹ: camel, pencil",
      stop: img("camel"), page: 107, cols: 4,
      words: [
        w("tunnel", "đường hầm", "tunnel", "The bus goes through a long tunnel.", "Xe buýt đi qua một đường hầm dài.", { tag: "el" }),
        w("camel", "lạc đà", "camel", "I can see a camel at the zoo.", "Mình nhìn thấy một con lạc đà ở sở thú.", { tag: "el" }),
        w("towel", "khăn tắm", "towel", "Dry your hands with a towel.", "Lau tay bằng khăn.", { tag: "el" }),
        w("travel", "đi du lịch, đi lại", "travel", "We travel by bus.", "Chúng mình đi bằng xe buýt.", { tag: "el" }),
        w("lentils", "đậu lăng", "lentils", "Mom makes soup with lentils.", "Mẹ nấu súp với đậu lăng.", { tag: "il" }),
        w("pencil", "bút chì", "pencil", "I write with a pencil.", "Mình viết bằng bút chì.", { tag: "il" }),
        w("April", "tháng Tư", "april", "My birthday is in April.", "Sinh nhật mình vào tháng Tư.", { tag: "il" }),
        w("pupil", "học sinh", "pupil", "I’m a pupil at Park School.", "Mình là học sinh trường Park.", { tag: "il" }),
      ],
      sorter: { options: ["el", "il"], items: [
        { word: "camel", answer: "el", vi: "lạc đà", image: img("camel") },
        { word: "pencil", answer: "il", vi: "bút chì", image: img("pencil") },
        { word: "towel", answer: "el", vi: "khăn tắm", image: img("towel") },
        { word: "pupil", answer: "il", vi: "học sinh", image: img("pupil") },
        { word: "tunnel", answer: "el", vi: "đường hầm", image: img("tunnel") },
        { word: "April", answer: "il", vi: "tháng Tư", image: img("april") },
      ] },
      texts: [
        { title: "A trip in April", titleVi: "Chuyến đi tháng Tư", en: "I’m a pupil. In April, we travel to the zoo by bus. The bus goes through a long, dark tunnel.", vi: "Mình là học sinh. Vào tháng Tư, chúng mình đi sở thú bằng xe buýt. Xe buýt đi qua một đường hầm dài và tối.", image: img("tunnel") },
        { title: "At the zoo", titleVi: "Ở sở thú", en: "At the zoo, there’s a camel with a towel on its back! At lunch, I eat lentils. Then I draw the camel with my pencil.", vi: "Ở sở thú có một con lạc đà vắt khăn trên lưng! Bữa trưa, mình ăn đậu lăng. Rồi mình vẽ con lạc đà bằng bút chì.", image: img("camel") },
      ],
      textsSource: "Two short texts of our own with the words of Student Book page 107.",
      textsSourceVi: "Hai đoạn văn ngắn do chúng mình viết với các từ của trang 107.",
      grammar: { title: "Hear the ending", titleVi: "Nghe âm cuối", steps: [
        { step: "Step 1 · -el", title: "cam + el = camel", titleVi: "cam + el = camel", formula: "cam + el → camel",
          arrows: [["cam … el", "camel", "Âm cuối đọc nhẹ, viết là -el."], ["tunn + el", "tunnel", "Cùng âm nhẹ ở cuối từ."], ["tow + el", "towel", "towel, travel: cũng viết -el."]],
          en: "Say the ending short and soft: -el.", vi: "Đuôi -el đọc ngắn và nhẹ ở cuối từ.", images: [img("camel"), img("tunnel")],
          examples: [["el, el, camel", "el, el, lạc đà"], ["el, el, tunnel", "el, el, đường hầm"], ["el, el, towel", "el, el, khăn tắm"]] },
        { step: "Step 2 · -il", title: "penc + il = pencil", titleVi: "penc + il = pencil", formula: "penc + il → pencil",
          arrows: [["penc … il", "pencil", "Âm cuối cũng nhẹ, nhưng viết là -il."], ["pup + il", "pupil", "pupil, April: viết -il."], ["lent + il + s", "lentils", "Nhiều hạt đậu → thêm s."]],
          en: "At the end of these words, -il sounds just like -el.", vi: "Ở cuối các từ này, -il đọc giống -el.", images: [img("pencil"), img("pupil")],
          examples: [["il, il, pencil", "il, il, bút chì"], ["il, il, pupil", "il, il, học sinh"], ["il, il, April", "il, il, tháng Tư"]] },
        { step: "Step 3 · Spell it · Viết đúng", title: "Same sound, two spellings", titleVi: "Cùng âm, hai cách viết", formula: "-el · -il → the same sound",
          arrows: [["camel", "-el", "Nghe giống nhau → phải nhớ cách viết của từng từ."], ["pencil", "-il", "penc + il, không viết pencel."]],
          en: "Listen, then remember how each word is spelled.", vi: "Nghe giống nhau, nên phải nhớ cách viết từng từ.", images: [img("towel"), img("april")],
          examples: [["towel: e, l", "khăn tắm: e, l"], ["April: i, l", "tháng Tư: i, l"]] },
      ], slides: [
        { step: 1, image: img("camel"), top: "-el", build: [["[plain:cam]", "phần đầu"], ["[key:el]", "đuôi -el"], ["[plain:cam|key:el]", "lạc đà"]], vi: "cam + el = camel", say: "cam. el. camel." },
        { step: 1, image: img("tunnel"), top: "-el", line: "[plain:tunn|key:el]", vi: "đường hầm", say: "tunnel." },
        { step: 1, image: img("towel"), top: "-el", line: "[plain:tow|key:el]", vi: "khăn tắm", say: "towel." },
        { step: 2, image: img("pencil"), top: "-il", build: [["[plain:penc]", "phần đầu"], ["[be:il]", "đuôi -il"], ["[plain:penc|be:il]", "bút chì"]], vi: "penc + il = pencil", say: "penc. il. pencil." },
        { step: 2, image: img("pupil"), top: "-il", line: "[plain:pup|be:il]", vi: "học sinh", say: "pupil." },
        { step: 2, image: img("april"), top: "-il", line: "[plain:Apr|be:il]", vi: "tháng Tư", say: "April." },
        { step: 3, pair: ["pencel", "pencil"], mark: "→", vi: "Âm giống -el nhưng viết là -il.", say: "pencil. p, e, n, c, i, l." },
        { step: 3, images: [img("pupil"), img("tunnel")], top: "Say it!", line: "[plain:A] [plain:pup|be:il] [plain:in a] [plain:tunn|key:el].", vi: "Một bạn học sinh trong đường hầm.", say: "A pupil in a tunnel." },
        { step: 1, image: img("travel"), ask: { q: "[plain:trav _ _]: [key:el] [plain:or] [be:il]?", a: "[plain:trav|key:el]" }, vi: "Từ này viết đuôi gì?", aVi: "travel: viết -el.", say: "travel. el or il?" },
        { step: 2, image: img("lentils"), ask: { q: "[plain:lent _ _ s]: [key:el] [plain:or] [be:il]?", a: "[plain:lent|be:il|plain:s]" }, vi: "Từ này viết đuôi gì?", aVi: "lentils: viết -il.", say: "lentils. el or il?" },
      ] },
      oops: { wrong: "pencel, camil", right: "pencil, camel", tip: "They sound the same at the end. Learn the spelling of each word.", tipVi: "Âm cuối giống nhau. Hãy nhớ cách viết của từng từ." },
    },

    /* ---------- Lesson 5 · Reading (page 108) ---------- */
    {
      id: "5", title: "Child Heroes", titleVi: "Những em nhỏ anh hùng", sub: "Read two true stories about brave children who helped others", subVi: "Đọc hai câu chuyện có thật về những em nhỏ dũng cảm đã giúp người khác",
      stop: img("word-hero"), page: 108, cols: 4,
      words: [
        w("hero", "người anh hùng", "word-hero", "Lin Hao is a hero.", "Lin Hao là một người anh hùng.", { tag: "person", zoom: [50, 40, 2] }),
        w("brave", "dũng cảm", "brave", "Emilee was very brave.", "Emilee đã rất dũng cảm.", { tag: "describe", zoom: [50, 40, 2] }),
        w("earthquake", "trận động đất", "earthquake", "There was an earthquake in China.", "Đã có một trận động đất ở Trung Quốc.", { tag: "event", zoom: [50, 55, 2] }),
        w("collapse", "sập, đổ sụp", "collapse", "The school collapsed.", "Ngôi trường bị sập.", { tag: "action", zoom: [50, 55, 2] }),
        w("carry", "mang, bế, cõng", "carry", "He carried his friends to a safe place.", "Cậu cõng bạn đến nơi an toàn.", { tag: "action", zoom: [50, 45, 2] }),
        w("fire", "đám cháy", "fire", "A fire started in the house.", "Một đám cháy bắt đầu trong nhà.", { tag: "event", zoom: [50, 50, 2] }),
        w("smoke", "khói", "smoke", "There was smoke everywhere.", "Khói ở khắp nơi.", { tag: "thing", zoom: [50, 35, 2] }),
        w("asleep", "đang ngủ", "asleep", "Emilee was asleep in bed.", "Emilee đang ngủ trên giường.", { tag: "describe", zoom: [50, 50, 2] }),
      ],
      reading,
      grammar: { title: "What did they do?", titleVi: "Các bạn ấy đã làm gì?", steps: [
        { step: "Step 1 · Past · Quá khứ", title: "He carried them.", titleVi: "Cậu ấy đã cõng họ.", formula: "He / She + verb in the past + them",
          arrows: [["carry", "carried", "Chuyện đã xảy ra → động từ ở quá khứ: y → ied."], ["wake", "woke", "Động từ bất quy tắc: wake → woke."], ["his friends", "them", "Không nhắc lại his friends → dùng them."]],
          en: "Tell the story in the past. Use him, her or them so you don’t say the name again.", vi: "Kể chuyện bằng thì quá khứ. Dùng him, her hay them để không nhắc lại tên.", images: [img("carry"), img("read-lin-2")],
          examples: [["Lin carried two friends. He carried them to a safe place.", "Lin cõng hai người bạn. Cậu cõng họ đến nơi an toàn."], ["Emilee woke her mom and dad. She woke them up.", "Emilee gọi bố mẹ dậy. Cô bé gọi họ dậy."]] },
        { step: "Step 2 · was · Đã từng", title: "She was asleep. He was brave.", titleVi: "Cô bé đang ngủ. Cậu ấy dũng cảm.", formula: "He / She + was + asleep / brave",
          arrows: [["She is asleep.", "She was asleep.", "Chuyện đã qua → is thành was."], ["He is brave.", "He was brave.", "was + tính từ: nói người đó lúc ấy thế nào."]],
          en: "Use was to say how someone was in the story.", vi: "Dùng was để nói một người lúc đó thế nào.", images: [img("asleep"), img("brave")],
          examples: [["Emilee was asleep.", "Emilee đang ngủ."], ["Lin Hao was very brave.", "Lin Hao đã rất dũng cảm."]] },
      ], slides: [
        { step: 1, pair: ["carry", "carried"], mark: "→", vi: "Quá khứ: y → ied", say: "carry. carried." },
        { step: 1, image: img("read-lin-2"), top: "What did Lin do?", build: [["[who:He]", "cậu ấy"], ["[key:carried]", "đã cõng"], ["[be:them]", "họ"], ["[plain:to a safe place].", "đến nơi an toàn"]], vi: "Cậu ấy cõng họ đến nơi an toàn." },
        { step: 1, pair: ["wake", "woke"], mark: "→", vi: "wake → woke (bất quy tắc)", say: "wake. woke." },
        { step: 1, image: img("read-emilee-2"), line: "[who:She] [key:woke] [be:them] [plain:up].", vi: "Cô bé gọi họ dậy." },
        { step: 1, bad: "Yesterday he carry his friends.", line: "[who:He] [key:carried] [be:them].", vi: "Chuyện đã qua → carried." },
        { step: 2, image: img("asleep"), top: "How was she?", build: [["[who:Emilee]", "Emilee"], ["[key:was]", "đã (lúc đó)"], ["[plain:asleep].", "đang ngủ"]], vi: "Emilee đang ngủ." },
        { step: 2, image: img("brave"), line: "[who:Lin Hao] [key:was] [plain:very brave].", vi: "Lin Hao đã rất dũng cảm." },
        { step: 1, image: img("read-lin-1"), ask: { q: "[ask:What] [be:did] [who:Lin] [key:do]?", a: "[who:He] [key:carried] [be:two friends] [plain:to a safe place]." }, vi: "Lin đã làm gì?", aVi: "Cậu cõng hai người bạn đến nơi an toàn." },
        { step: 2, image: img("read-emilee-1"), ask: { q: "[ask:Was] [who:Emilee] [key:asleep]?", a: "[plain:Yes, she] [key:was]." }, vi: "Emilee có đang ngủ không?", aVi: "Có, cô bé đang ngủ." },
      ] },
      oops: { wrong: "Yesterday Lin carry his friends.", right: "Yesterday Lin carried his friends.", tip: "The story happened in the past: carried, woke, was.", tipVi: "Câu chuyện đã xảy ra: carried, woke, was." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 109) ---------- */
    {
      id: "6", title: "People who help", titleVi: "Những người giúp đỡ", sub: "Listen to helpers, ask about jobs and write an interview", subVi: "Nghe những người giúp đỡ, hỏi về nghề nghiệp và viết một bài phỏng vấn",
      stop: img("firefighter"), page: 109, cols: 4,
      words: [
        w("firefighter", "lính cứu hỏa", "firefighter", "A firefighter helps people when there’s a fire.", "Lính cứu hỏa giúp mọi người khi có cháy.", { tag: "job" }),
        w("doctor", "bác sĩ", "doctor", "A doctor helps people who are sick.", "Bác sĩ giúp những người bị bệnh.", { tag: "job" }),
        w("nurse", "y tá", "nurse", "The nurse works in a hospital.", "Y tá làm việc ở bệnh viện.", { tag: "job" }),
        w("vet", "bác sĩ thú y", "vet", "The vet helps sick animals.", "Bác sĩ thú y giúp các con vật bị ốm.", { tag: "job" }),
        w("police officer", "cảnh sát", "police-officer", "The police officer helps lost children.", "Chú cảnh sát giúp những em bé bị lạc.", { tag: "job" }),
        w("lifeguard", "nhân viên cứu hộ", "lifeguard", "The lifeguard works at the beach.", "Nhân viên cứu hộ làm việc ở bãi biển.", { tag: "job" }),
        w("uniform", "đồng phục", "uniform", "Does she wear a uniform? Yes, she does.", "Cô ấy có mặc đồng phục không? Có.", { tag: "thing" }),
      ],
      listen, listenOptions: helpOptions,
      writing,
      grammar: { title: "Ask about jobs", titleVi: "Hỏi về nghề nghiệp", steps: [
        { step: "Step 1 · Does …? · Có … không?", title: "Does she wear a uniform?", titleVi: "Cô ấy có mặc đồng phục không?", formula: "Does + he / she + verb + …? → Yes, she does. · No, she doesn’t.",
          arrows: [["She wears a uniform.", "Does she wear a uniform?", "Câu hỏi → Does ở đầu, động từ bỏ s."], ["Yes.", "Yes, she does.", "Trả lời ngắn → Yes, he / she does."], ["No.", "No, he doesn’t.", "Không → No, he / she doesn’t."]],
          en: "Ask Does he/she …? Answer Yes, he does. or No, he doesn’t.", vi: "Hỏi Does he/she …? Đáp Yes, he does. hoặc No, he doesn’t.", images: [img("nurse"), img("uniform")],
          examples: [["Does she wear a uniform? Yes, she does.", "Cô ấy có mặc đồng phục không? Có."], ["Does he work with animals? No, he doesn’t.", "Anh ấy có làm việc với động vật không? Không."]] },
        { step: "Step 2 · a person who · Người mà", title: "A vet is a person who …", titleVi: "Bác sĩ thú y là người …", formula: "A + job + is a person + who + verb + s",
          arrows: [["a vet", "A vet is a person who …", "Giải thích một nghề → a person who …"], ["help", "helps", "a person → động từ thêm s."], ["who helps animals", "who helps sick animals", "Thêm chi tiết để rõ nghĩa hơn."]],
          en: "Say what a job is with a person who …", vi: "Giải thích một nghề bằng a person who …", images: [img("vet"), img("help-animals")],
          examples: [["A vet is a person who helps sick animals.", "Bác sĩ thú y là người giúp các con vật bị ốm."], ["A lifeguard is a person who helps swimmers.", "Nhân viên cứu hộ là người giúp người bơi."]] },
        { step: "Step 3 · because · Bởi vì", title: "I like my job because …", titleVi: "Tôi thích công việc vì …", formula: "I like my job + because + I help people.",
          arrows: [["I like my job. I help people.", "I like my job because I help people.", "Hai câu → nối bằng because để nói lý do."], ["because I help people", "because …", "Phần sau because không đứng một mình được."]],
          en: "Join a reason with because.", vi: "Nối lý do bằng because.", images: [img("firefighter"), img("help-fire")],
          examples: [["I like my job because I help people.", "Tôi thích công việc vì tôi giúp mọi người."], ["She likes her job because every day is different.", "Cô ấy thích công việc vì mỗi ngày đều khác nhau."]] },
      ], slides: [
        { step: 1, pair: ["She wears a uniform.", "Does she wear a uniform?"], mark: "→", vi: "Câu hỏi: Does + she + wear (bỏ s).", say: "Does she wear a uniform?" },
        { step: 1, image: img("nurse"), top: "Ask", build: [["[be:Does]", "có … không"], ["[who:she]", "cô ấy"], ["[key:wear]", "mặc"], ["[plain:a uniform]?", "đồng phục"]], vi: "Cô ấy có mặc đồng phục không?" },
        { step: 1, image: img("uniform"), line: "[plain:Yes,] [who:she] [be:does].", vi: "Có." },
        { step: 1, bad: "Does she wears a uniform?", line: "[be:Does] [who:she] [key:wear] [plain:a uniform]?", vi: "Có Does thì động từ không thêm s." },
        { step: 2, image: img("vet"), top: "What is a vet?", build: [["[who:A vet]", "bác sĩ thú y"], ["[be:is] [plain:a person]", "là người"], ["[ask:who]", "mà"], ["[key:helps] [plain:sick animals].", "giúp các con vật bị ốm"]], vi: "Bác sĩ thú y là người giúp các con vật bị ốm." },
        { step: 2, image: img("lifeguard"), line: "[who:A lifeguard] [be:is] [plain:a person] [ask:who] [key:helps] [plain:swimmers].", vi: "Nhân viên cứu hộ là người giúp người bơi." },
        { step: 3, image: img("firefighter"), top: "Why?", build: [["[who:I] [key:like] [plain:my job]", "tôi thích công việc"], ["[ask:because]", "bởi vì"], ["[who:I] [key:help] [plain:people].", "tôi giúp mọi người"]], vi: "Tôi thích công việc vì tôi giúp mọi người." },
        { step: 1, image: img("police-officer"), ask: { q: "[be:Does] [who:he] [key:work] [plain:with animals]?", a: "[plain:No,] [who:he] [be:doesn’t]. [who:He] [key:helps] [plain:lost children]." }, vi: "Chú ấy có làm việc với động vật không?", aVi: "Không. Chú ấy giúp những em bé bị lạc." },
        { step: 2, image: img("doctor"), ask: { q: "[ask:What] [be:is] [who:a doctor]?", a: "[who:A doctor] [be:is] [plain:a person] [ask:who] [key:helps] [plain:sick people]." }, vi: "Bác sĩ là gì?", aVi: "Bác sĩ là người giúp người bệnh." },
      ] },
      oops: { wrong: "Does he works in a hospital?", right: "Does he work in a hospital?", tip: "After Does, the verb has no s.", tipVi: "Sau Does, động từ không thêm s." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "blender", options: ["blender", "fridge", "lid"], image: "assets/img/blender.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "fridge", options: ["fridge", "blender", "milk"], image: "assets/img/fridge.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "mango", options: ["mango", "strawberry", "milk"], image: "assets/img/mango.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "lid", options: ["lid", "smoothie", "fridge"], image: "assets/img/lid.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What is he doing? He’s going to ___ the strawberries.", answer: "chop", options: ["chop", "pour", "drink"], image: "assets/img/chop.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What is she doing? She’s going to ___ the milk.", answer: "pour", options: ["pour", "peel", "chop"], image: "assets/img/pour.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "You put this on top of the blender. What is it?", answer: "the lid", options: ["the lid", "the fridge", "the milk"] },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "This is a big cold box in the kitchen. You keep milk in it.", answer: "fridge", options: ["fridge", "blender", "lid"] },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "Where is the milk?", passage: "Aunt Sue: Get the milk from the fridge, please. Leo: OK! I’ll pour it in the blender.", answer: "in the fridge", options: ["in the fridge", "in the blender", "on the table"], hint: "Read what Aunt Sue says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Who chops the strawberries?", passage: "Amy: I’ll peel the mango. Max: And I’ll chop the strawberries.", answer: "Max", options: ["Max", "Amy", "Leo"], hint: "Read the text again." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What does Leo forget?", passage: "Leo: Ready? One, two, three … go! Amy: Leo, stop! The lid! Aunt Sue: This is the boy who didn’t put the lid on! Leo: Sorry! Can you help me clean up, please?", answer: "the lid", options: ["the lid", "the milk", "the mango"], hint: "Read what Amy says." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "“Can you help me, please?” “___”", answer: "Sure!", options: ["Sure!", "It’s a blender.", "I’m hot."] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "Oh no! What a mess! We forgot to put the ___ on the blender. (cái nắp)", answer: "lid", image: "assets/img/lid.webp", accept: ["lid"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Get the milk from the fridge.", words: ["Get", "the", "milk", "from", "the", "fridge."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Can you help ___, please?", answer: "me", options: ["me", "I", "my"], image: "assets/img/obj-me.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "Leo needs help. Let’s help ___.", answer: "him", options: ["him", "he", "his"], image: "assets/img/obj-him.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Holly is thirsty. Give ___ a smoothie.", answer: "her", options: ["her", "she", "him"], image: "assets/img/obj-her.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Here’s the milk. Pour ___ in the blender.", answer: "it", options: ["it", "them", "him"], image: "assets/img/obj-it.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Here are the strawberries. Chop ___.", answer: "them", options: ["them", "it", "they"], image: "assets/img/obj-them.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Aunt Sue makes smoothies for Max and me. She makes them for ___.", answer: "us", options: ["us", "we", "they"], image: "assets/img/obj-us.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Can you help me? Sure! I’ll help ___.", answer: "you", options: ["you", "I", "your"], image: "assets/img/obj-you.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Max and Amy are here. Give ___ the cups.", answer: "them", options: ["them", "they", "their"] },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Please help me.", options: ["Please help me.", "Please help I.", "Please help my."], image: "assets/img/obj-me.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Give her a smoothie.", options: ["Give her a smoothie.", "Give she a smoothie.", "Give hers a smoothie."], image: "assets/img/obj-her.webp" },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "This is Amy. Can you see ___?", answer: "her", options: ["her", "him", "she"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "We need help! Please help ___. (we)", answer: "us", accept: ["us"], image: "assets/img/obj-us.webp" },
    { id: "l2-13", lesson: "2", mode: "blank", prompt: "Here’s the mango. Peel ___.", answer: "it", accept: ["it"], image: "assets/img/mango.webp" },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Can you help me, please?", words: ["Can", "you", "help", "me,", "please?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "This is the boy ___ forgot the lid.", answer: "who", options: ["who", "that", "what"], image: "assets/img/who-boy-lid.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "This is the smoothie ___ was in the blender.", answer: "that", options: ["that", "who", "where"], image: "assets/img/that-smoothie-blender.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "This is the girl ___ peeled the mango.", answer: "who", options: ["who", "that", "where"], image: "assets/img/who-girl-mango.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "This is the cat ___ drank the milk!", answer: "that", options: ["that", "who", "what"], image: "assets/img/that-cat-milk.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "This is the woman ___ cleaned the kitchen.", answer: "who", options: ["who", "that", "where"], image: "assets/img/who-woman-clean.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "I want the cup ___ has a straw.", answer: "that", options: ["that", "who", "where"], image: "assets/img/that-cup-straw.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Which one do you want?", answer: "The one that has a straw.", options: ["The one that has a straw.", "The one who has a straw.", "Yes, I do."], image: "assets/img/that-cup-straw.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Look at the picture. Who is this?", answer: "the boy who forgot the lid", options: ["the boy who forgot the lid", "the girl who peeled the mango", "the woman who cleaned the kitchen"], image: "assets/img/who-boy-lid.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "A nurse is a person ___ works in a hospital.", answer: "who", options: ["who", "that", "where"], image: "assets/img/nurse.webp" },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "The blender is the thing ___ makes smoothies.", answer: "that", options: ["that", "who", "where"], image: "assets/img/blender.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "This is the boy who forgot the lid.", options: ["This is the boy who forgot the lid.", "This is the boy who he forgot the lid.", "This is the boy forgot who the lid."], image: "assets/img/who-boy-lid.webp" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "A firefighter is a person ___ helps people. (who / that)", answer: "who", accept: ["who"], image: "assets/img/firefighter.webp" },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "This is the boy who forgot the lid.", words: ["This", "is", "the", "boy", "who", "forgot", "the", "lid."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which ending?  cam___", answer: "el", options: ["el", "il"], image: "assets/img/camel.webp", speak: "camel" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which ending?  penc___", answer: "il", options: ["il", "el"], image: "assets/img/pencil.webp", speak: "pencil" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which ending?  tow___", answer: "el", options: ["el", "il"], image: "assets/img/towel.webp", speak: "towel" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which ending?  pup___", answer: "il", options: ["il", "el"], image: "assets/img/pupil.webp", speak: "pupil" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "tunnel", options: ["tunnel", "travel", "towel"], image: "assets/img/tunnel.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What are these?", answer: "lentils", options: ["lentils", "pencils", "camels"], image: "assets/img/lentils.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "pencil", options: ["pencil", "pencel", "pensil"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "camel", options: ["camel", "camil", "kamel"] },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "The month after March is ___.", answer: "April", options: ["April", "Aprel", "pupil"], image: "assets/img/april.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which word ends with -el?", answer: "travel", options: ["travel", "April", "pencil"], image: "assets/img/travel.webp" },
    { id: "l4-11", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "pupil", options: ["pupil", "pupel", "pupile"], image: "assets/img/pupil.webp" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "The train goes through a long, dark ___. (đường hầm)", answer: "tunnel", image: "assets/img/tunnel.webp", accept: ["tunnel"], hint: "It ends with el." },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "I’m all wet! Can I have a ___? (khăn tắm)", answer: "towel", image: "assets/img/towel.webp", accept: ["towel"], hint: "It ends with el." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What happened in China in 2008?", passage: "Lin Hao: In 2008, a very strong earthquake hit China. Lin Hao was nine years old. His school collapsed.", answer: "an earthquake", options: ["an earthquake", "a fire", "a storm"] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "How old was Lin Hao?", passage: "Lin Hao: In 2008, a very strong earthquake hit China. Lin Hao was nine years old. His school collapsed.", answer: "nine", options: ["nine", "fourteen", "twelve"] },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What did Lin Hao do?", passage: "Lin Hao: Lin climbed out, but he went back. He carried two of his friends to a safe place. Later, he walked with the Chinese team at the Olympic Games.", answer: "He carried two friends to a safe place.", options: ["He carried two friends to a safe place.", "He woke up his mom and dad.", "He called the firefighters."] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Where did Lin Hao walk with the Chinese team?", passage: "Lin Hao: Lin climbed out, but he went back. He carried two of his friends to a safe place. Later, he walked with the Chinese team at the Olympic Games.", answer: "at the Olympic Games", options: ["at the Olympic Games", "on the beach", "at his school"], hint: "Read the last sentence." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What woke Emilee up?", passage: "Emilee: Emilee was fourteen. One night, she was asleep. A fire started in her house, and there was smoke everywhere. Emilee: The smoke alarm woke her up. She woke her mom and dad, and she carried her little brother out of the house. Nobody was hurt.", answer: "the smoke alarm", options: ["the smoke alarm", "her brother", "an earthquake"] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Who did Emilee carry out of the house?", passage: "Emilee: The smoke alarm woke her up. She woke her mom and dad, and she carried her little brother out of the house. Nobody was hurt.", answer: "her little brother", options: ["her little brother", "her friend", "her cat"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "smoke", options: ["smoke", "earthquake", "towel"], image: "assets/img/smoke.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Look at the picture. She is ___.", answer: "asleep", options: ["asleep", "a hero", "an earthquake"], image: "assets/img/asleep.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "How old was Emilee?", passage: "Emilee: Emilee was fourteen. One night, she was asleep. A fire started in her house, and there was smoke everywhere.", answer: "fourteen", options: ["fourteen", "four", "nine"], hint: "Read the first sentence." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "What happened to Lin Hao’s school?", passage: "Lin Hao: In 2008, a very strong earthquake hit China. Lin Hao was nine years old. His school collapsed.", answer: "It collapsed.", options: ["It collapsed.", "It was on fire.", "It was closed."], hint: "Read the last sentence." },
    { id: "l5-11", lesson: "5", mode: "tf", prompt: "True or False: Everybody in Emilee’s house was OK.", passage: "Emilee: The smoke alarm woke her up. She woke her mom and dad, and she carried her little brother out of the house. Nobody was hurt.", answer: "True", hint: "Read the last sentence." },
    { id: "l5-12", lesson: "5", mode: "mc", prompt: "Lin Hao went back to help his friends. He was ___.", answer: "brave", options: ["brave", "asleep", "sick"], image: "assets/img/brave.webp" },
    { id: "l5-13", lesson: "5", mode: "blank", prompt: "She ___ her little brother out of the house yesterday. (carry)", answer: "carried", accept: ["carried"] },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "He carried them to a safe place.", words: ["He", "carried", "them", "to", "a", "safe", "place."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Who is this?", answer: "firefighter", options: ["firefighter", "nurse", "vet"], image: "assets/img/firefighter.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Who is this?", answer: "vet", options: ["vet", "lifeguard", "firefighter"], image: "assets/img/vet.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Who is this?", answer: "lifeguard", options: ["lifeguard", "police officer", "nurse"], image: "assets/img/lifeguard.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Who helps sick animals?", passage: "Mr. Brown: I help people when there’s a fire. Ms. Green: I help cats and dogs that are sick. Mrs. Diaz: I look after people who are sick.", answer: "Ms. Green", options: ["Ms. Green", "Mr. Brown", "Mrs. Diaz"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Where does Sam work?", passage: "Hey! I’m Sam. I work at the beach. I help swimmers who are in trouble in the sea.", answer: "at the beach", options: ["at the beach", "in a hospital", "at a fire station"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "What does Mrs. Diaz do?", passage: "I’m Mrs. Diaz. I work in a hospital, and I look after people who are sick.", answer: "She looks after sick people.", options: ["She looks after sick people.", "She puts out fires.", "She helps swimmers."] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "“Does the nurse wear a uniform?” “___”", answer: "Yes, she does.", options: ["Yes, she does.", "Yes, she is.", "Yes, she wears."], image: "assets/img/nurse.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "___ he work with animals?", answer: "Does", options: ["Does", "Do", "Is"] },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "A doctor is a person ___ helps sick people.", answer: "who", options: ["who", "that", "what"], image: "assets/img/doctor.webp" },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "Does he work in a hospital?", options: ["Does he work in a hospital?", "Does he works in a hospital?", "Do he work in a hospital?"], image: "assets/img/doctor.webp" },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "What does Mr. Brown wear?", passage: "Hello! I’m Mr. Brown. I wear a big yellow uniform, and I help people when there’s a fire.", answer: "a big yellow uniform", options: ["a big yellow uniform", "a white hat", "a blue towel"] },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "I like my job ___ I help people. (because / so)", answer: "because", accept: ["because"] },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Does she wear a uniform?", words: ["Does", "she", "wear", "a", "uniform?"] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Here are the mangoes. Peel ___.", answer: "them", options: ["them", "it", "they"], image: "assets/img/mango.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "This is the vet ___ helped my dog.", answer: "who", options: ["who", "that", "where"], image: "assets/img/vet.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Which word ends with -il?", answer: "pencil", options: ["pencil", "camel", "towel"] },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "The girl is in bed. She is ___.", answer: "asleep", options: ["asleep", "brave", "a vet"], image: "assets/img/asleep.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "This is the blender ___ made a big mess.", answer: "that", options: ["that", "who", "him"], image: "assets/img/blender.webp" },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "Can you help us?", options: ["Can you help us?", "Can you help we?", "Can you help our?"], image: "assets/img/obj-us.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit13-smoothie-stand", title: "The Smoothie Stand", titleWords: ["Smoothie", "Stand"], course: "Family and Friends 4 · Unit 13", unit: "Can you help me?",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Aunt Sue’s little smoothie stand in the park on a hot Saturday: the child works behind the counter as a helper, takes six order slips, and blends one big smoothie for everyone without forgetting the lid",
      navigation: "an order rail across the top: six paper order slips hanging from wooden pegs on a string, one per lesson, each stamped SERVED once all its words are heard; then the big blend, the order book and the games",
      signature: "words on paper smoothie cups that fill with fruit colour from the bottom once heard; grammar as recipe cards with ingredient chips and a numbered method; grammar slides drawn as a recipe card on a cutting board with fruit-slice progress; a blender jar that fills scoop by scoop in the big review, and the lid that must go on before it blends",
      fonts: ["Gluten", "Nunito"],
      palette: ["#1d1147", "#ffb703", "#e63973", "#b5e655", "#7b4ae2", "#fff6e9"],
      motifs: ["striped stand awning", "paper cups with straws", "order slips on pegs", "recipe cards", "fruit slices", "SERVED stamp"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A small striped smoothie stand in a sunny park, with Amy, Leo and Max behind the counter making colourful smoothies while Aunt Sue holds a big blender", line: "Help Aunt Sue serve every order, and don’t forget the lid!", lineVi: "Giúp cô Sue phục vụ mọi đơn hàng, và đừng quên cái nắp nhé!", start: "Open the stand", focus: "55% 50%" },
    guide: { name: "Amy", image: img("amy"), alt: "Amy in an apron, holding a strawberry smoothie and waving", hello: "Hi, I’m Amy! Let’s fill the big blender. Remember the lid!", helloVi: "Chào em, mình là Amy! Cùng làm đầy máy xay lớn nhé. Nhớ đậy nắp!" },
    people, things, ones, whothat, blender,
    lessons,
    final: {
      intro: "Answer a question to put one more scoop in the big blender. When it’s full, put the lid on and blend!", introVi: "Trả lời một câu hỏi để cho thêm một muỗng vào máy xay lớn. Khi đầy, đậy nắp và xay nào!",
      stop: img("big-blend"),
      summary: [
        { lesson: "Making smoothies", lessonVi: "Làm sinh tố", cue: "Can you help me, please?", cueVi: "Bạn giúp mình nhé?", reply: "Sure! I’ll pour the milk in the blender.", replyVi: "Được! Mình sẽ rót sữa vào máy xay.", key: "Don’t forget the lid!", keyVi: "Đừng quên cái nắp!" },
        { lesson: "Help me! Help him!", lessonVi: "Giúp mình! Giúp cậu ấy!", cue: "Here are the strawberries.", cueVi: "Dâu đây.", reply: "Chop them, please. Then give Leo a cup. Give him a big one!", replyVi: "Thái chúng đi. Rồi đưa Leo một cốc. Đưa cậu ấy cốc to nhé!", key: "me · you · him · her · it · us · them", keyVi: "đại từ đứng sau động từ" },
        { lesson: "The boy who …", lessonVi: "Cậu bé đã …", cue: "Who is this?", cueVi: "Đây là ai?", reply: "This is the boy who forgot the lid.", replyVi: "Đây là cậu bé đã quên đậy nắp.", key: "who for people, that for things", keyVi: "who cho người, that cho vật" },
        { lesson: "-el and -il", lessonVi: "Đuôi -el và -il", cue: "camel, tunnel, pencil, pupil", cueVi: "lạc đà, đường hầm, bút chì, học sinh", reply: "A pupil with a pencil sees a camel in a tunnel.", replyVi: "Một bạn học sinh cầm bút chì nhìn thấy con lạc đà trong đường hầm.", key: "-el · -il", keyVi: "cùng âm, hai cách viết" },
        { lesson: "Child Heroes", lessonVi: "Những em nhỏ anh hùng", cue: "What did Lin Hao do?", cueVi: "Lin Hao đã làm gì?", reply: "He carried two friends to a safe place. He was very brave.", replyVi: "Cậu cõng hai người bạn đến nơi an toàn. Cậu rất dũng cảm.", key: "carried · woke · was", keyVi: "kể chuyện ở quá khứ" },
        { lesson: "People who help", lessonVi: "Những người giúp đỡ", cue: "Does she wear a uniform?", cueVi: "Cô ấy có mặc đồng phục không?", reply: "Yes, she does. A nurse is a person who looks after sick people.", replyVi: "Có. Y tá là người chăm sóc người bệnh.", key: "Does …? · a person who … · because", keyVi: "hỏi về nghề nghiệp" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "blender",
      items: [
        { word: "milk", vi: "sữa", image: img("milk") },
        { word: "strawberry", vi: "dâu tây", image: img("strawberry") },
        { word: "mango", vi: "xoài", image: img("mango") },
        { word: "smoothie", vi: "sinh tố", image: img("smoothie") },
        { word: "camel", vi: "lạc đà", image: img("camel") },
        { word: "pencil", vi: "bút chì", image: img("pencil") },
        { word: "towel", vi: "khăn tắm", image: img("towel") },
        { word: "hero", vi: "người anh hùng", image: img("word-hero") },
        { word: "firefighter", vi: "lính cứu hỏa", image: img("firefighter") },
        { word: "vet", vi: "bác sĩ thú y", image: img("vet") },
        { word: "nurse", vi: "y tá", image: img("nurse") },
        { word: "lifeguard", vi: "nhân viên cứu hộ", image: img("lifeguard") },
      ],
      board: "{n} of {total} scoops in the blender", boardVi: "Đã cho {n}/{total} muỗng vào máy xay",
      got: "Yes! In goes the {word} card.", gotVi: "Đúng rồi! Thẻ {vi} vào máy xay.",
      all: "The blender is full. Lid on? Then blend!", allVi: "Máy xay đầy rồi. Đậy nắp chưa? Xay thôi!",
      again: "Wash the blender and start again", againVi: "Rửa máy xay và chơi lại",
      how: "Answer to add the next scoop.",
      cheerAll: "Smoothies for everyone!", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
