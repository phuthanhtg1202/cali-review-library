/* Postcard Pinboard, Family and Friends 4 Unit 11 “Have you ever been …?” (Student Book pages 88–93).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/pinboard.js.
   Every picture under assets/img/ is still a blank placeholder with its file name on it: ART-PROMPTS.md has the
   prompt for each one. Make the picture, save it as WebP under the same name, and the page picks it up.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 4 Unit 11) and the book's scope and
   sequence, which give each lesson's words, grammar, song title, phonics words, reading title and writing task.
   Pages 88–93 of the Student Book copy we had could not be read, so the story, the “Everest Expeditions” account,
   the explorer interview, the chant and the blog entry are our own short versions, and the song's words are not
   copied. Zoe, Kai, Grandma Rosa, Anna, Pemba and Nora Hill are our own characters. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one postcard on the board: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3f585a", accent1: "#ffcf6e", accent2: "#a8402f", accent3: "#c7e3a8", accent4: "#5b4a8c", paper: "#f4ead8", ink: "#1f2a2b" };

  const story = {
    title: "Grandma’s postcards", titleVi: "Những tấm bưu thiếp của bà", right: ["Grandma Rosa"],
    panels: [
      { image: img("story-1"), alt: "Grandma Rosa opens her old suitcase in the living room and lots of postcards fall out; Zoe and Kai run over", lines: [
        ["Zoe", "Grandma, you have so many postcards!", "Bà ơi, bà có nhiều bưu thiếp quá!"],
        ["Grandma Rosa", "I love travelling. Look at all the places!", "Bà rất thích đi du lịch. Nhìn tất cả những nơi này xem!"]] },
      { image: img("story-2"), alt: "Kai holds up a postcard of a sandy desert with a small green oasis and palm trees", lines: [
        ["Kai", "Is this a desert?", "Đây là sa mạc ạ?"],
        ["Grandma Rosa", "Yes. And that’s an oasis. It has water and palm trees.", "Đúng rồi. Còn kia là ốc đảo. Ở đó có nước và cây cọ."]] },
      { image: img("story-3"), alt: "Zoe looks at a postcard of a smoking volcano on a green island in a blue ocean", lines: [
        ["Zoe", "Wow! A volcano on an island!", "Ồ! Một ngọn núi lửa trên hòn đảo!"],
        ["Grandma Rosa", "I went there on a boat across the ocean.", "Bà đến đó bằng thuyền, băng qua đại dương."]] },
      { image: img("story-4"), alt: "A postcard of a small village of wooden houses among tall rainforest trees", lines: [
        ["Kai", "What’s this place?", "Nơi này là đâu ạ?"],
        ["Grandma Rosa", "It’s a village in the rainforest. The people were very kind.", "Đó là một ngôi làng trong rừng mưa nhiệt đới. Mọi người rất tốt bụng."]] },
      { image: img("story-5"), alt: "Grandma Rosa points at two postcards side by side: a busy capital city and a quiet little town", lines: [
        ["Zoe", "Have you ever been to a capital city?", "Bà đã bao giờ đến một thủ đô chưa ạ?"],
        ["Grandma Rosa", "Yes, I have. But I like little towns, too.", "Rồi, bà đến rồi. Nhưng bà cũng thích những thị trấn nhỏ."]] },
      { image: img("story-6"), alt: "Kai holds a postcard of a dark cave; Grandma Rosa laughs and puts on a hiking hat", lines: [
        ["Kai", "Have you ever been to a cave, Grandma?", "Bà đã bao giờ vào hang động chưa ạ?"],
        ["Grandma Rosa", "No, I haven’t. Let’s go to a cave together!", "Chưa, bà chưa vào bao giờ. Mình cùng đi khám phá hang động nhé!"]] },
    ],
  };

  /* Lesson 2 builder: who has been where (our own answers, the same every time) */
  const people = [
    { name: "you", label: "you (Zoe)", image: img("zoe"), ask: "Have", who: "you", he: "I", has: "have", hasnt: "haven’t", viAsk: "Bạn", viHe: "Mình" },
    { name: "Grandma Rosa", label: "Grandma Rosa", image: img("grandma"), ask: "Has", who: "Grandma Rosa", he: "she", has: "has", hasnt: "hasn’t", viAsk: "Bà Rosa", viHe: "Bà" },
    { name: "Kai", label: "Kai", image: img("kai"), ask: "Has", who: "Kai", he: "he", has: "has", hasnt: "hasn’t", viAsk: "Kai", viHe: "Cậu ấy" },
  ];
  const places = [
    { word: "a desert", vi: "sa mạc", image: img("desert") },
    { word: "an island", vi: "hòn đảo", image: img("island") },
    { word: "a rainforest", vi: "rừng mưa nhiệt đới", image: img("rainforest") },
    { word: "a cave", vi: "hang động", image: img("cave") },
  ];
  /* yes or no for each person and place */
  const been = [[false, true, false, false], [true, true, true, false], [false, true, true, false]];
  const everRows = [];
  people.forEach((p, i) => places.forEach((pl, j) => {
    const yes = been[i][j];
    everRows.push({
      pick: [i, j],
      q: `[be:${p.ask}] [who:${p.who}] [ask:ever] [key:been to] [plain:${pl.word}]?`,
      a: yes ? `[plain:Yes,] [who:${p.he}] [be:${p.has}].` : `[plain:No,] [who:${p.he}] [be:${p.hasnt}].`,
      qVi: `${p.viAsk} đã bao giờ đến ${pl.vi} chưa?`,
      aVi: yes ? `Rồi, ${p.viHe.toLowerCase()} đến rồi.` : `Chưa, ${p.viHe.toLowerCase()} chưa đến bao giờ.`,
      image: pl.image, tag: yes ? "yes" : "no",
    });
  }));

  /* Lesson 3 builder: never + past participle */
  const neverWho = [
    { label: "I", image: img("zoe"), short: "I’ve", full: "I have", vi: "Mình" },
    { label: "Kai", image: img("kai"), short: "He’s", full: "He has", vi: "Kai" },
    { label: "Zoe and Kai", image: img("story-1"), short: "They’ve", full: "They have", vi: "Hai bạn ấy" },
  ];
  const deeds = [
    { label: "climb a mountain", v3: "climbed a mountain", vi: "leo núi", image: img("climbed-mountain") },
    { label: "ride a camel", v3: "ridden a camel", vi: "cưỡi lạc đà", image: img("ridden-camel") },
    { label: "sleep in a tent", v3: "slept in a tent", vi: "ngủ trong lều", image: img("slept-tent") },
    { label: "see a whale", v3: "seen a whale", vi: "nhìn thấy cá voi", image: img("seen-whale") },
  ];
  const neverRows = [];
  neverWho.forEach((p, i) => deeds.forEach((d, j) => {
    const [subj, contr] = p.short.split("’"), [full1, full2] = p.full.split(" "), [v3, ...rest] = d.v3.split(" ");
    neverRows.push({
      pick: [i, j],
      q: `[who:${subj}|be:’${contr}] [ask:never] [key:${v3}] [plain:${rest.join(" ")}].`,
      a: `[who:${full1}] [be:${full2}] [ask:never] [key:${v3}] [plain:${rest.join(" ")}].`,
      qVi: `${p.vi} chưa bao giờ ${d.vi}.`,
      aVi: `${p.full} = ${p.short}`,
      image: d.image, tag: v3,
    });
  }));

  /* Lesson 5 reading: our own short account, in Anna's words */
  const account = [
    { en: "My name is Anna and I’m a climber. Last spring, I went on an expedition to Mount Everest in Nepal. It’s the highest mountain in the world.",
      vi: "Tôi tên là Anna và tôi là một nhà leo núi. Mùa xuân năm ngoái, tôi tham gia một chuyến thám hiểm đến đỉnh Everest ở Nepal. Đó là ngọn núi cao nhất thế giới.", image: img("read-1"), find: "the highest mountain in the world", head: "Who and where?", headVi: "Ai và ở đâu?" },
    { en: "First, we flew to Kathmandu, the capital city of Nepal. Then we walked for ten days to base camp. Our guide, Pemba, has climbed Everest six times!",
      vi: "Đầu tiên, chúng tôi bay đến Kathmandu, thủ đô của Nepal. Sau đó chúng tôi đi bộ mười ngày đến trại chính. Người dẫn đường của chúng tôi, Pemba, đã leo Everest sáu lần!", image: img("read-2"), find: "has climbed Everest six times", head: "The journey", headVi: "Hành trình" },
    { en: "At base camp, we slept in tents. It was very cold and windy. We had heavy coats, hats and gloves.",
      vi: "Ở trại chính, chúng tôi ngủ trong lều. Trời rất lạnh và nhiều gió. Chúng tôi có áo khoác dày, mũ và găng tay.", image: img("read-3"), find: "very cold and windy", head: "Base camp", headVi: "Trại chính" },
    { en: "Climbing was slow and hard. We used ropes, and we always helped each other. We’ve never fallen in the mountains, because we are very careful.",
      vi: "Leo núi rất chậm và vất vả. Chúng tôi dùng dây thừng và luôn giúp đỡ nhau. Chúng tôi chưa bao giờ bị ngã trên núi vì chúng tôi rất cẩn thận.", image: img("read-4"), find: "We’ve never fallen in the mountains", head: "The climb", headVi: "Leo núi" },
    { en: "After six weeks, we stood on the summit. I’ve never seen anything so beautiful! Have you ever been on a high mountain?",
      vi: "Sau sáu tuần, chúng tôi đứng trên đỉnh núi. Tôi chưa bao giờ thấy cảnh nào đẹp như vậy! Bạn đã bao giờ lên một ngọn núi cao chưa?", image: img("read-5"), find: "we stood on the summit", head: "The summit", headVi: "Đỉnh núi" },
  ];

  /* Lesson 6 listening: our own interview with an explorer */
  const interview = [
    { q: "Have you ever been to a desert?", qVi: "Cô đã bao giờ đến sa mạc chưa?", yes: true, a: "Yes, I have. I’ve crossed a big desert on a camel.", aVi: "Rồi. Cô đã băng qua một sa mạc lớn trên lưng lạc đà.", image: img("nora-desert"), place: "desert", sum: "Nora has been to a desert." },
    { q: "Have you ever seen a volcano?", qVi: "Cô đã bao giờ nhìn thấy núi lửa chưa?", yes: true, a: "Yes, I have. I’ve seen a volcano on an island in the ocean.", aVi: "Rồi. Cô đã thấy một ngọn núi lửa trên hòn đảo giữa đại dương.", image: img("nora-volcano"), place: "volcano", sum: "Nora has seen a volcano." },
    { q: "Have you ever slept in a cave?", qVi: "Cô đã bao giờ ngủ trong hang động chưa?", yes: true, a: "Yes, I have! It was very dark and very quiet.", aVi: "Rồi! Trong đó rất tối và rất yên tĩnh.", image: img("nora-cave"), place: "cave", sum: "Nora has slept in a cave." },
    { q: "Have you ever climbed Mount Everest?", qVi: "Cô đã bao giờ leo đỉnh Everest chưa?", yes: false, a: "No, I haven’t. I’ve never climbed it, but one day soon!", aVi: "Chưa. Cô chưa bao giờ leo, nhưng một ngày gần đây thôi!", image: img("nora-everest"), place: "Mount Everest", sum: "Nora has never climbed Mount Everest." },
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 88) ---------- */
    {
      id: "1", title: "Places", titleVi: "Các địa điểm", sub: "Ten places in the world, and the story of Grandma’s postcards", subVi: "Mười địa điểm trên thế giới và câu chuyện những tấm bưu thiếp của bà",
      stop: img("volcano"), page: 88, cols: 5,
      words: [
        w("town", "thị trấn", "town", "Grandma likes little towns.", "Bà thích những thị trấn nhỏ.", { tag: "people", zoom: [45, 55, 2.2] }),
        w("ocean", "đại dương", "ocean", "She went across the ocean on a boat.", "Bà đi thuyền băng qua đại dương.", { tag: "water", zoom: [50, 60, 2] }),
        w("volcano", "núi lửa", "volcano", "There’s a volcano on the island.", "Có một ngọn núi lửa trên đảo.", { tag: "land", zoom: [50, 28, 2.2] }),
        w("village", "ngôi làng", "village", "It’s a village in the rainforest.", "Đó là một ngôi làng trong rừng mưa.", { tag: "people", zoom: [50, 62, 2.2] }),
        w("oasis", "ốc đảo", "oasis", "An oasis has water and palm trees.", "Ốc đảo có nước và cây cọ.", { tag: "water", zoom: [50, 58, 2.4] }),
        w("rainforest", "rừng mưa nhiệt đới", "rainforest", "It rains a lot in the rainforest.", "Trời mưa rất nhiều trong rừng mưa nhiệt đới.", { tag: "land", zoom: [40, 40, 2.2] }),
        w("capital city", "thủ đô", "capital-city", "Hanoi is the capital city of Vietnam.", "Hà Nội là thủ đô của Việt Nam.", { tag: "people", zoom: [50, 45, 2.2] }),
        w("desert", "sa mạc", "desert", "It’s very hot and dry in the desert.", "Sa mạc rất nóng và khô.", { tag: "land", zoom: [55, 55, 2.2] }),
        w("island", "hòn đảo", "island", "An island has water all around it.", "Hòn đảo có nước bao quanh.", { tag: "water", zoom: [50, 52, 2.2] }),
        w("cave", "hang động", "cave", "It’s dark in the cave.", "Trong hang động rất tối.", { tag: "land", zoom: [50, 50, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Where is it? · Ở đâu?", title: "Say where a place is", titleVi: "Nói một nơi ở đâu", formula: "It’s + a village + in the rainforest.",
          en: "Say It’s a … in / on the … .", vi: "Nói It’s a … in / on the … để tả nơi đó ở đâu.", image: img("story-4"),
          examples: [["It’s a village in the rainforest.", "Đó là một ngôi làng trong rừng mưa nhiệt đới."], ["There’s a volcano on the island.", "Có một ngọn núi lửa trên đảo."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Ask about a trip", titleVi: "Hỏi về chuyến đi", formula: "Have you ever been to + a place? → Yes, I have. / No, I haven’t.",
          en: "Ask Have you ever been to …? Answer Yes, I have or No, I haven’t.", vi: "Hỏi Have you ever been to …? Đáp Yes, I have hoặc No, I haven’t.", image: img("story-5"),
          examples: [["Have you ever been to a capital city? Yes, I have.", "Bà đã bao giờ đến thủ đô chưa? Rồi, bà đến rồi."], ["Have you ever been to a cave? No, I haven’t.", "Bà đã bao giờ vào hang động chưa? Chưa, bà chưa vào."]] },
        { step: "Step 3 · Let’s go! · Cùng đi!", title: "Make a plan", titleVi: "Rủ nhau đi", formula: "Let’s + go to + a cave + together!",
          en: "Say Let’s go to … together! to make a plan.", vi: "Nói Let’s go to … together! để rủ nhau đi.", image: img("story-6"),
          examples: [["Let’s go to a cave together!", "Mình cùng đi khám phá hang động nhé!"], ["Let’s go to the island!", "Mình cùng ra đảo nhé!"]] },
      ], slides: [
        { step: 1, image: img("story-4"), top: "Where is it?", build: [["[who:It’s]", "đó là"], ["[key:a village]", "một ngôi làng"], ["[plain:in the rainforest].", "trong rừng mưa"]], vi: "Đó là một ngôi làng trong rừng mưa nhiệt đới." },
        { step: 1, image: img("story-3"), line: "[who:There’s] [key:a volcano] [plain:on the island].", vi: "Có một ngọn núi lửa trên đảo." },
        { step: 2, image: img("story-5"), top: "Ask", build: [["[be:Have] [who:you]", "bạn có"], ["[ask:ever]", "bao giờ"], ["[key:been to]", "đến"], ["[plain:a capital city]?", "một thủ đô"]], vi: "Bà đã bao giờ đến một thủ đô chưa?" },
        { step: 2, image: img("story-5"), line: "[plain:Yes,] [who:I] [be:have].", vi: "Rồi, bà đến rồi." },
        { step: 2, image: img("story-6"), line: "[plain:No,] [who:I] [be:haven’t].", vi: "Chưa, bà chưa đến bao giờ." },
        { step: 3, image: img("story-6"), top: "A plan", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:go to]", "đi đến"], ["[plain:a cave] [plain:together]!", "hang động cùng nhau"]], vi: "Mình cùng đi khám phá hang động nhé!" },
        { step: 3, bad: "Let’s to go to a cave!", line: "[who:Let’s] [key:go to] [plain:a cave]!", vi: "Sau Let’s không có to." },
        { step: 1, image: img("story-2"), ask: { q: "[ask:What] [be:does] [who:an oasis] [key:have]?", a: "[who:It] [key:has] [plain:water and palm trees]." }, vi: "Ốc đảo có gì?", aVi: "Có nước và cây cọ." },
        { step: 2, image: img("story-6"), ask: { q: "[be:Has] [who:Grandma] [ask:ever] [key:been to] [plain:a cave]?", a: "[plain:No,] [who:she] [be:hasn’t]." }, vi: "Bà đã bao giờ vào hang động chưa?", aVi: "Chưa, bà chưa vào bao giờ." },
      ] },
      story,
      oops: { wrong: "Grandma went there on a boat across the desert.", right: "Grandma went there on a boat across the ocean.", tip: "A boat goes on water: the ocean. A desert is hot and dry sand.", tipVi: "Thuyền đi trên nước: đại dương. Sa mạc là cát nóng và khô." },
    },

    /* ---------- Lesson 2 · Grammar (page 89) ---------- */
    {
      id: "2", title: "Have you ever …?", titleVi: "Bạn đã bao giờ …?", sub: "Ask about things people have done in their lives", subVi: "Hỏi về những điều ai đó đã từng làm trong đời",
      stop: img("ever-island"), page: 89, cols: 3,
      words: [
        w("Have you ever been to an island?", "Bạn đã bao giờ đến một hòn đảo chưa?", "ever-island", "Yes, I have.", "Rồi, mình đến rồi.", { tag: "ever" }),
        w("Have you ever seen a volcano?", "Bạn đã bao giờ nhìn thấy núi lửa chưa?", "ever-volcano", "No, I haven’t.", "Chưa, mình chưa thấy bao giờ.", { tag: "ever" }),
        w("Have you ever visited a capital city?", "Bạn đã bao giờ đến thăm một thủ đô chưa?", "ever-city", "Yes, I have. I’ve visited Hanoi.", "Rồi. Mình đã đến thăm Hà Nội.", { tag: "ever" }),
        w("Has Grandma ever been to a desert?", "Bà đã bao giờ đến sa mạc chưa?", "ever-desert", "Yes, she has.", "Rồi, bà đến rồi.", { tag: "has" }),
        w("Has Kai ever been to a cave?", "Kai đã bao giờ vào hang động chưa?", "ever-cave", "No, he hasn’t.", "Chưa, cậu ấy chưa vào bao giờ.", { tag: "has" }),
        w("Have they ever swum in the ocean?", "Họ đã bao giờ bơi ở biển chưa?", "ever-ocean", "Yes, they have.", "Rồi, họ bơi rồi.", { tag: "have" }),
      ],
      grammar: { title: "Present perfect: ever", titleVi: "Thì hiện tại hoàn thành: ever", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Have you ever …?", titleVi: "Bạn đã bao giờ …?", formula: "Have + you + ever + been to + place?",
          arrows: [["Did you go to a desert?", "Have you ever been to a desert?", "Hỏi trải nghiệm trong đời (không nói lúc nào) → Have you ever …?"], ["go", "been to", "Đã từng đến một nơi → been to."], ["see · visit", "seen · visited", "Sau have dùng động từ dạng V3 (quá khứ phân từ)."]],
          en: "Ask about any time in someone’s life with Have you ever + V3?", vi: "Hỏi về trải nghiệm bất kỳ lúc nào trong đời: Have you ever + V3?", images: [img("ever-island"), img("ever-volcano")],
          examples: [["Have you ever been to an island?", "Bạn đã bao giờ đến một hòn đảo chưa?"], ["Have you ever seen a volcano?", "Bạn đã bao giờ nhìn thấy núi lửa chưa?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, I have. No, I haven’t.", titleVi: "Rồi. / Chưa.", formula: "Yes, + I + have. · No, + I + haven’t.",
          arrows: [["Yes, I did.", "Yes, I have.", "Câu hỏi bắt đầu bằng Have → trả lời bằng have."], ["No, I have not.", "No, I haven’t.", "have not viết ngắn → haven’t."]],
          en: "Answer with have or haven’t. Don’t use did.", vi: "Trả lời bằng have hoặc haven’t, không dùng did.", images: [img("ever-city"), img("ever-cave")],
          examples: [["Have you ever visited a capital city? Yes, I have.", "Bạn đã bao giờ đến thăm thủ đô chưa? Rồi."], ["Have you ever been to a cave? No, I haven’t.", "Bạn đã bao giờ vào hang động chưa? Chưa."]] },
        { step: "Step 3 · He / She · Anh ấy, cô ấy", title: "Has she ever …?", titleVi: "Cô ấy đã bao giờ …?", formula: "Has + he / she + ever + been to + place? → Yes, she has. / No, he hasn’t.",
          arrows: [["Have Grandma", "Has Grandma", "He / She / một người → has."], ["Yes, she have.", "Yes, she has.", "Câu trả lời cũng dùng has."], ["No, he has not.", "No, he hasn’t.", "has not viết ngắn → hasn’t."]],
          en: "Use has for he, she or one person.", vi: "Dùng has với he, she hoặc một người.", images: [img("grandma"), img("ever-desert")],
          examples: [["Has Grandma ever been to a desert? Yes, she has.", "Bà đã bao giờ đến sa mạc chưa? Rồi, bà đến rồi."], ["Has Kai ever been to a cave? No, he hasn’t.", "Kai đã bao giờ vào hang động chưa? Chưa."]] },
      ], slides: [
        { step: 1, image: img("ever-island"), top: "Ask", build: [["[be:Have]", "có… (trợ động từ)"], ["[who:you]", "bạn"], ["[ask:ever]", "bao giờ"], ["[key:been to]", "đến"], ["[plain:an island]?", "một hòn đảo"]], vi: "Bạn đã bao giờ đến một hòn đảo chưa?" },
        { step: 1, pair: ["go · see · visit", "been to · seen · visited"], mark: "→", vi: "Sau have dùng V3.", say: "go, been to. see, seen. visit, visited." },
        { step: 1, image: img("ever-volcano"), line: "[be:Have] [who:you] [ask:ever] [key:seen] [plain:a volcano]?", vi: "Bạn đã bao giờ nhìn thấy núi lửa chưa?" },
        { step: 1, bad: "Have you ever see a volcano?", line: "[be:Have] [who:you] [ask:ever] [key:seen] [plain:a volcano]?", vi: "see → seen (V3)." },
        { step: 2, image: img("ever-city"), top: "Yes!", build: [["[plain:Yes,]", "vâng / rồi"], ["[who:I]", "mình"], ["[be:have].", "đã từng"]], vi: "Rồi, mình đến rồi." },
        { step: 2, pair: ["have not", "haven’t"], vi: "haven’t là cách viết ngắn của have not.", say: "have not. haven’t." },
        { step: 2, image: img("ever-cave"), line: "[plain:No,] [who:I] [be:haven’t].", vi: "Chưa, mình chưa đến bao giờ." },
        { step: 2, bad: "Have you ever been to a cave? Yes, I did.", line: "[plain:Yes,] [who:I] [be:have].", vi: "Hỏi Have → trả lời have." },
        { step: 3, images: [img("grandma"), img("ever-desert")], top: "She", build: [["[be:Has]", "có… (trợ động từ)"], ["[who:Grandma]", "bà"], ["[ask:ever]", "bao giờ"], ["[key:been to]", "đến"], ["[plain:a desert]?", "sa mạc"]], vi: "Bà đã bao giờ đến sa mạc chưa?" },
        { step: 3, image: img("ever-desert"), line: "[plain:Yes,] [who:she] [be:has].", vi: "Rồi, bà đến rồi." },
        { step: 3, bad: "Have Kai ever been to a cave?", line: "[be:Has] [who:Kai] [ask:ever] [key:been to] [plain:a cave]?", vi: "Một người → Has." },
        { step: 1, image: img("ever-ocean"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:swum] [plain:in the ocean]?", a: "[plain:Yes,] [who:I] [be:have]. / [plain:No,] [who:I] [be:haven’t]." }, vi: "Bạn đã bao giờ bơi ở biển chưa?", aVi: "Rồi. / Chưa." },
        { step: 3, images: [img("kai"), img("ever-cave")], ask: { q: "[be:Has] [who:Kai] [ask:ever] [key:been to] [plain:a cave]?", a: "[plain:No,] [who:he] [be:hasn’t]." }, vi: "Kai đã bao giờ vào hang động chưa?", aVi: "Chưa, cậu ấy chưa vào bao giờ." },
      ] },
      builder: {
        how: "Pick a person and a place, then tap a line to hear it.", howVi: "Chọn một người và một nơi, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: people.map((p) => ({ label: p.label, image: p.image })) },
          { label: "Where?", labelVi: "Ở đâu?", options: places.map((p) => ({ label: p.word, image: p.image })) },
        ],
        rows: everRows,
        legend: [["be", "have / has"], ["who", "who"], ["ask", "ever"], ["key", "been to"], ["plain", "the place"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Have you ever been to a desert? Yes, I did.", right: "Have you ever been to a desert? Yes, I have.", tip: "A question with Have gets an answer with have.", tipVi: "Câu hỏi với Have thì trả lời với have." },
    },

    /* ---------- Lesson 3 · Grammar and song (page 90) ---------- */
    {
      id: "3", title: "I’ve never …", titleVi: "Mình chưa bao giờ …", sub: "Say what you have never done with never and a V3 verb", subVi: "Nói điều em chưa bao giờ làm với never và động từ V3",
      stop: img("climbed-mountain"), page: 90, cols: 3,
      words: [
        w("climbed a mountain", "leo núi", "climbed-mountain", "I’ve never climbed a mountain.", "Mình chưa bao giờ leo núi.", { tag: "v3", base: "climb" }),
        w("ridden a camel", "cưỡi lạc đà", "ridden-camel", "Kai has never ridden a camel.", "Kai chưa bao giờ cưỡi lạc đà.", { tag: "v3", base: "ride" }),
        w("slept in a tent", "ngủ trong lều", "slept-tent", "We’ve never slept in a tent.", "Chúng mình chưa bao giờ ngủ trong lều.", { tag: "v3", base: "sleep" }),
        w("seen a whale", "nhìn thấy cá voi", "seen-whale", "Zoe has never seen a whale.", "Zoe chưa bao giờ nhìn thấy cá voi.", { tag: "v3", base: "see" }),
        w("swum in a lake", "bơi ở hồ", "swum-lake", "I’ve never swum in a lake.", "Mình chưa bao giờ bơi ở hồ.", { tag: "v3", base: "swim" }),
        w("eaten a coconut", "ăn dừa", "eaten-coconut", "Kai has never eaten a coconut.", "Kai chưa bao giờ ăn dừa.", { tag: "v3", base: "eat" }),
      ],
      song: { title: "One day soon", titleVi: "Một ngày gần đây", page: 90, listenFor: ["never", "one day soon"],
        note: "Sing the song with the class from the Student Book. Listen for never and one day soon, and put your hand up when you hear them.",
        noteVi: "Hát bài hát cùng cả lớp theo sách học sinh. Lắng nghe never và one day soon, giơ tay khi nghe thấy." },
      grammar: { title: "Present perfect: never", titleVi: "Thì hiện tại hoàn thành: never", steps: [
        { step: "Step 1 · I’ve never · Mình chưa bao giờ", title: "I’ve never + V3", titleVi: "Mình chưa bao giờ + V3", formula: "I + have + never + V3 + thing → I’ve never climbed a mountain.",
          arrows: [["I didn’t climb a mountain.", "I’ve never climbed a mountain.", "Cả đời chưa làm việc đó → have never + V3."], ["I have never", "I’ve never", "I have viết ngắn → I’ve."], ["climb", "climbed", "Động từ có quy tắc → thêm ed."]],
          en: "Say I’ve never + V3 for something you have not done in your life.", vi: "Nói I’ve never + V3 cho điều cả đời em chưa từng làm.", images: [img("climbed-mountain"), img("zoe")],
          examples: [["I’ve never climbed a mountain.", "Mình chưa bao giờ leo núi."], ["We’ve never slept in a tent.", "Chúng mình chưa bao giờ ngủ trong lều."]] },
        { step: "Step 2 · He’s never · Cậu ấy chưa bao giờ", title: "He’s never / She’s never", titleVi: "Cậu ấy / cô ấy chưa bao giờ", formula: "He / She + has + never + V3 → He’s never ridden a camel.",
          arrows: [["I’ve never", "He’s never", "He / She → has never."], ["He has never", "He’s never", "He has viết ngắn → He’s."], ["He’s never ride", "He’s never ridden", "Sau never vẫn dùng V3."]],
          en: "For he, she or one person, say has never or ’s never.", vi: "Với he, she hoặc một người, nói has never hoặc ’s never.", images: [img("kai"), img("ridden-camel")],
          examples: [["Kai has never ridden a camel.", "Kai chưa bao giờ cưỡi lạc đà."], ["She’s never seen a whale.", "Cô ấy chưa bao giờ nhìn thấy cá voi."]] },
        { step: "Step 3 · V3 words · Động từ V3", title: "Some V3 words are different", titleVi: "Một số V3 đặc biệt", formula: "verb → V3 · climb → climbed · see → seen · swim → swum",
          arrows: [["climb · visit", "climbed · visited", "Có quy tắc: thêm ed."], ["see · eat · ride", "seen · eaten · ridden", "Bất quy tắc: phải học thuộc."], ["swim · sleep · be", "swum · slept · been", "Học từng từ một nhé."]],
          en: "Many V3 words end in -ed, but some are different. Learn them!", vi: "Nhiều V3 có đuôi -ed, nhưng một số đặc biệt. Học thuộc nhé!", images: [img("swum-lake"), img("eaten-coconut")],
          examples: [["I’ve never swum in a lake.", "Mình chưa bao giờ bơi ở hồ."], ["Kai has never eaten a coconut.", "Kai chưa bao giờ ăn dừa."]] },
      ], slides: [
        { step: 1, image: img("climbed-mountain"), top: "Never", build: [["[who:I|be:’ve]", "mình đã (I have)"], ["[ask:never]", "chưa bao giờ"], ["[key:climbed]", "leo"], ["[plain:a mountain].", "núi"]], vi: "Mình chưa bao giờ leo núi." },
        { step: 1, pair: ["I have never", "I’ve never"], vi: "I’ve là cách viết ngắn của I have.", say: "I have never. I’ve never." },
        { step: 1, image: img("slept-tent"), line: "[who:We|be:’ve] [ask:never] [key:slept] [plain:in a tent].", vi: "Chúng mình chưa bao giờ ngủ trong lều." },
        { step: 1, bad: "I’ve never climb a mountain.", line: "[who:I|be:’ve] [ask:never] [key:climbed] [plain:a mountain].", vi: "Sau never dùng V3: climbed." },
        { step: 2, images: [img("kai"), img("ridden-camel")], top: "He", build: [["[who:Kai]", "Kai"], ["[be:has]", "đã (has)"], ["[ask:never]", "chưa bao giờ"], ["[key:ridden]", "cưỡi"], ["[plain:a camel].", "lạc đà"]], vi: "Kai chưa bao giờ cưỡi lạc đà." },
        { step: 2, pair: ["He has never", "He’s never"], vi: "He’s = He has.", say: "He has never. He’s never." },
        { step: 2, image: img("seen-whale"), line: "[who:She|be:’s] [ask:never] [key:seen] [plain:a whale].", vi: "Cô ấy chưa bao giờ nhìn thấy cá voi." },
        { step: 2, bad: "Kai have never ridden a camel.", line: "[who:Kai] [be:has] [ask:never] [key:ridden] [plain:a camel].", vi: "Một người → has." },
        { step: 3, pair: ["climb · visit", "climbed · visited"], mark: "→", vi: "Có quy tắc: thêm ed.", say: "climb, climbed. visit, visited." },
        { step: 3, pair: ["see · eat · swim", "seen · eaten · swum"], mark: "→", vi: "Bất quy tắc: học thuộc.", say: "see, seen. eat, eaten. swim, swum." },
        { step: 3, image: img("swum-lake"), line: "[who:I|be:’ve] [ask:never] [key:swum] [plain:in a lake].", vi: "Mình chưa bao giờ bơi ở hồ." },
        { step: 1, image: img("climbed-mountain"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:climbed] [plain:a mountain]?", a: "[plain:No,] [who:I|be:’ve] [ask:never] [key:climbed] [plain:a mountain]." }, vi: "Bạn đã bao giờ leo núi chưa?", aVi: "Chưa, mình chưa bao giờ leo núi." },
        { step: 3, image: img("eaten-coconut"), ask: { q: "[plain:eat] → ?", a: "[key:eaten]" }, vi: "V3 của eat là gì?", aVi: "eaten" },
      ] },
      builder: {
        how: "Pick who and what, then tap a line to hear the short and the long way.", howVi: "Chọn ai và việc gì, rồi chạm vào câu để nghe cách nói ngắn và dài.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: neverWho.map((p) => ({ label: p.label, image: p.image })) },
          { label: "Never done", labelVi: "Chưa bao giờ làm", options: deeds.map((d) => ({ label: d.label, image: d.image })) },
        ],
        rows: neverRows,
        legend: [["who", "who"], ["be", "have / has"], ["ask", "never"], ["key", "V3"], ["plain", "the rest"]],
        askLabel: "Short", askLabelVi: "Viết ngắn", answerLabel: "Long", answerLabelVi: "Viết đầy đủ",
      },
      oops: { wrong: "I’ve never see a whale.", right: "I’ve never seen a whale.", tip: "After have / has never, use the V3: seen.", tipVi: "Sau have / has never dùng V3: seen." },
    },

    /* ---------- Lesson 4 · Phonics and spelling (page 91) ---------- */
    {
      id: "4", title: "ea and e", titleVi: "ea và e", sub: "Short e can be spelled ea or e", subVi: "Âm e ngắn có thể viết là ea hoặc e",
      stop: img("feather"), page: 91, cols: 4,
      words: [
        w("feather", "lông vũ", "feather", "There’s a feather in Grandma’s hat.", "Có một chiếc lông vũ trên mũ của bà.", { tag: "ea" }),
        w("bread", "bánh mì", "bread", "We have bread for breakfast.", "Chúng mình ăn bánh mì vào bữa sáng.", { tag: "ea" }),
        w("head", "cái đầu", "head", "Put the hat on your head.", "Đội mũ lên đầu đi.", { tag: "ea" }),
        w("heavy", "nặng", "heavy", "The suitcase is very heavy.", "Chiếc vali rất nặng.", { tag: "ea" }),
        w("spend", "tiêu (tiền), dành (thời gian)", "spend", "I spend my money on postcards.", "Mình tiêu tiền vào bưu thiếp.", { tag: "e" }),
        w("tent", "cái lều", "tent", "We sleep in a tent at base camp.", "Chúng mình ngủ trong lều ở trại chính.", { tag: "e" }),
        w("present", "món quà", "present", "Grandma has a present for Kai.", "Bà có một món quà cho Kai.", { tag: "e" }),
        w("help", "giúp đỡ", "help", "Can you help me with my bag?", "Bạn giúp mình mang túi được không?", { tag: "e" }),
      ],
      chant: { en: "A feather on my head, some bread in my bag, a heavy present in my tent. Help! Help!", vi: "Một chiếc lông trên đầu, ít bánh mì trong túi, một món quà nặng trong lều. Cứu với! Cứu với!" },
      grammar: { title: "Hear short e", titleVi: "Nghe âm e ngắn", steps: [
        { step: "Step 1 · ea", title: "ea can say e", titleVi: "ea có thể đọc là e", formula: "br + ea + d → bread",
          arrows: [["b … r … ea … d", "bread", "Ở đây ea đọc là e ngắn, như trong bed."], ["h + ea + d", "head", "Cùng âm e ngắn."], ["f + ea + ther", "feather", "ea ở giữa từ, đọc ngắn."]],
          en: "In these words, ea says a short e.", vi: "Trong những từ này, ea đọc là e ngắn.", images: [img("bread"), img("head")],
          examples: [["ea, ea, bread", "ea, ea, bánh mì"], ["ea, ea, head", "ea, ea, cái đầu"], ["ea, ea, heavy", "ea, ea, nặng"]] },
        { step: "Step 2 · e", title: "e says e", titleVi: "e đọc là e", formula: "t + e + nt → tent",
          arrows: [["t … e … nt", "tent", "Một chữ e giữa hai phụ âm → e ngắn."], ["h + e + lp", "help", "Cùng một âm e ngắn."]],
          en: "One e between other letters says a short e, too.", vi: "Một chữ e nằm giữa các phụ âm cũng đọc là e ngắn.", images: [img("tent"), img("help")],
          examples: [["e, e, tent", "e, e, cái lều"], ["e, e, help", "e, e, giúp đỡ"], ["e, e, spend", "e, e, tiêu tiền"]] },
        { step: "Step 3 · Spell it · Viết đúng", title: "Same sound, two spellings", titleVi: "Cùng âm, hai cách viết", formula: "ea · e → the same short e",
          arrows: [["bread", "ea", "Nghe giống nhau → phải nhớ từ nào viết ea."], ["present", "e", "present viết e, không viết preasent."]],
          en: "Listen, then remember how each word is spelled.", vi: "Nghe giống nhau, nên phải nhớ cách viết từng từ.", images: [img("feather"), img("present")],
          examples: [["feather: e, a", "lông vũ: e, a"], ["present: e", "món quà: e"]] },
      ], slides: [
        { step: 1, image: img("bread"), top: "ea", build: [["[plain:br]", "phần đầu"], ["[key:ea]", "đọc là e"], ["[plain:br|key:ea|plain:d]", "bánh mì"]], vi: "br + ea + d = bread", say: "br. ea. bread." },
        { step: 1, image: img("head"), top: "ea", line: "[plain:h|key:ea|plain:d]", vi: "cái đầu", say: "head." },
        { step: 1, image: img("heavy"), top: "ea", line: "[plain:h|key:ea|plain:vy]", vi: "nặng", say: "heavy." },
        { step: 1, image: img("feather"), top: "ea", line: "[plain:f|key:ea|plain:ther]", vi: "lông vũ", say: "feather." },
        { step: 2, image: img("tent"), top: "e", build: [["[plain:t]", "phần đầu"], ["[be:e]", "đọc là e"], ["[plain:t|be:e|plain:nt]", "cái lều"]], vi: "t + e + nt = tent", say: "t. e. tent." },
        { step: 2, image: img("help"), top: "e", line: "[plain:h|be:e|plain:lp]", vi: "giúp đỡ", say: "help." },
        { step: 2, image: img("spend"), top: "e", line: "[plain:sp|be:e|plain:nd]", vi: "tiêu tiền", say: "spend." },
        { step: 3, pair: ["bred", "bread"], vi: "Âm giống e nhưng viết là ea.", say: "bread. b, r, e, a, d." },
        { step: 3, pair: ["preasent", "present"], vi: "present chỉ có e.", say: "present. p, r, e, s, e, n, t." },
        { step: 3, images: [img("feather"), img("head"), img("tent")], top: "Say it!", line: "[plain:f|key:ea|plain:ther] [plain:on my] [plain:h|key:ea|plain:d]", vi: "Lông vũ trên đầu.", say: "feather on my head." },
        { step: 1, image: img("heavy"), ask: { q: "[plain:h _ _ vy]: [key:ea] [plain:or] [be:e]?", a: "[plain:h|key:ea|plain:vy]" }, vi: "Từ này viết ea hay e?", aVi: "heavy: viết ea.", say: "heavy. ea or e?" },
        { step: 2, image: img("present"), ask: { q: "[plain:pr _ sent]: [key:ea] [plain:or] [be:e]?", a: "[plain:pr|be:e|plain:sent]" }, vi: "Từ này viết ea hay e?", aVi: "present: viết e.", say: "present. ea or e?" },
      ] },
      oops: { wrong: "bred, hed, preasent", right: "bread, head, present", tip: "The sound is the same. Remember the spelling of each word.", tipVi: "Âm giống nhau. Hãy nhớ cách viết của từng từ." },
    },

    /* ---------- Lesson 5 · Reading (page 92) ---------- */
    {
      id: "5", title: "Everest Expeditions", titleVi: "Những chuyến thám hiểm Everest", sub: "Read a climber’s account and follow the journey to the summit", subVi: "Đọc bài kể của một nhà leo núi và theo hành trình lên đỉnh",
      stop: img("summit"), page: 92, cols: 3,
      words: [
        w("expedition", "chuyến thám hiểm", "expedition", "Anna went on an expedition to Everest.", "Anna tham gia chuyến thám hiểm đến Everest.", { tag: "read" }),
        w("climber", "nhà leo núi", "climber", "Anna is a climber.", "Anna là một nhà leo núi.", { tag: "read" }),
        w("guide", "người dẫn đường", "guide", "Pemba is a mountain guide.", "Pemba là người dẫn đường trên núi.", { tag: "read" }),
        w("base camp", "trại chính", "base-camp", "They slept in tents at base camp.", "Họ ngủ trong lều ở trại chính.", { tag: "read" }),
        w("rope", "dây thừng", "rope", "Climbers use ropes on the mountain.", "Nhà leo núi dùng dây thừng trên núi.", { tag: "read" }),
        w("summit", "đỉnh núi", "summit", "After six weeks, they stood on the summit.", "Sau sáu tuần, họ đứng trên đỉnh núi.", { tag: "read" }),
      ],
      reading: {
        title: "Everest Expeditions", titleVi: "Những chuyến thám hiểm Everest", kind: "account",
        topic: "What do you need on a high mountain?", topicVi: "Lên núi cao em cần những gì?",
        paras: account,
        source: "Our own short account for the reading on Student Book page 92.",
        sourceVi: "Bài kể ngắn do chúng mình viết cho bài đọc trang 92.",
      },
      grammar: { title: "Read an account", titleVi: "Đọc một bài kể", steps: [
        { step: "Step 1 · In order · Theo thứ tự", title: "First, Then, After", titleVi: "Đầu tiên, Sau đó, Sau khi", formula: "First, + we flew. → Then + we walked. → After six weeks, + we stood on the summit.",
          arrows: [["We flew. We walked.", "First, we flew. Then we walked.", "Kể theo thứ tự → First, Then."], ["six weeks later", "After six weeks,", "Nói thời gian đã qua → After + thời gian."]],
          en: "An account tells the story in order. Look for First, Then and After.", vi: "Bài kể kể lại mọi việc theo thứ tự. Tìm First, Then và After.", images: [img("read-2"), img("read-5")],
          examples: [["First, we flew to Kathmandu.", "Đầu tiên, chúng tôi bay đến Kathmandu."], ["Then we walked for ten days to base camp.", "Sau đó chúng tôi đi bộ mười ngày đến trại chính."], ["After six weeks, we stood on the summit.", "Sau sáu tuần, chúng tôi đứng trên đỉnh núi."]] },
        { step: "Step 2 · Our life so far · Từ trước đến nay", title: "has climbed, have never fallen", titleVi: "đã leo, chưa bao giờ ngã", formula: "Pemba + has + climbed + Everest six times. · We + have never + fallen.",
          arrows: [["Pemba climbs Everest.", "Pemba has climbed Everest six times.", "Đếm số lần đã làm trong đời → has + V3."], ["We didn’t fall.", "We’ve never fallen.", "Chưa bao giờ xảy ra → have never + V3."], ["fall", "fallen", "fall → fallen (bất quy tắc)."]],
          en: "Use the present perfect for things in someone’s life so far.", vi: "Dùng hiện tại hoàn thành cho những điều đã (hoặc chưa) xảy ra trong đời đến bây giờ.", images: [img("guide"), img("rope")],
          examples: [["Our guide, Pemba, has climbed Everest six times!", "Người dẫn đường Pemba đã leo Everest sáu lần!"], ["We’ve never fallen in the mountains.", "Chúng tôi chưa bao giờ bị ngã trên núi."]] },
      ], slides: [
        { step: 1, image: img("read-2"), top: "First", build: [["[ask:First,]", "đầu tiên"], ["[who:we]", "chúng tôi"], ["[key:flew]", "bay"], ["[plain:to Kathmandu].", "đến Kathmandu"]], vi: "Đầu tiên, chúng tôi bay đến Kathmandu." },
        { step: 1, image: img("base-camp"), line: "[ask:Then] [who:we] [key:walked] [plain:for ten days to base camp].", vi: "Sau đó chúng tôi đi bộ mười ngày đến trại chính." },
        { step: 1, image: img("read-5"), line: "[ask:After six weeks,] [who:we] [key:stood] [plain:on the summit].", vi: "Sau sáu tuần, chúng tôi đứng trên đỉnh núi." },
        { step: 2, images: [img("guide"), img("summit")], top: "Six times!", build: [["[who:Pemba]", "Pemba"], ["[be:has]", "đã"], ["[key:climbed]", "leo"], ["[plain:Everest] [ask:six times]!", "Everest sáu lần"]], vi: "Pemba đã leo Everest sáu lần!" },
        { step: 2, pair: ["fall", "fallen"], mark: "→", vi: "V3 của fall là fallen.", say: "fall. fallen." },
        { step: 2, image: img("rope"), line: "[who:We|be:’ve] [ask:never] [key:fallen] [plain:in the mountains].", vi: "Chúng tôi chưa bao giờ bị ngã trên núi." },
        { step: 1, image: img("read-3"), ask: { q: "[ask:Where] [be:did] [who:they] [key:sleep] [plain:at base camp]?", a: "[who:They] [key:slept] [plain:in tents]." }, vi: "Ở trại chính họ ngủ ở đâu?", aVi: "Họ ngủ trong lều." },
        { step: 2, image: img("guide"), ask: { q: "[ask:How many times] [be:has] [who:Pemba] [key:climbed] [plain:Everest]?", a: "[who:He] [be:has] [key:climbed] [plain:it] [ask:six times]." }, vi: "Pemba đã leo Everest bao nhiêu lần?", aVi: "Sáu lần." },
      ] },
      oops: { wrong: "We’ve never fall in the mountains.", right: "We’ve never fallen in the mountains.", tip: "fall → fallen: the V3 comes after have never.", tipVi: "fall → fallen: sau have never là V3." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 93) ---------- */
    {
      id: "6", title: "Interview an explorer", titleVi: "Phỏng vấn nhà thám hiểm", sub: "Listen to an explorer, ask about her trips and write a blog entry", subVi: "Nghe nhà thám hiểm, hỏi về các chuyến đi của cô và viết một bài blog",
      stop: img("explorer"), page: 93, cols: 3,
      words: [
        w("explorer", "nhà thám hiểm", "explorer", "Nora Hill is an explorer.", "Nora Hill là một nhà thám hiểm.", { tag: "trip" }),
        w("interview", "cuộc phỏng vấn", "interview", "Zoe does an interview with Nora.", "Zoe phỏng vấn cô Nora.", { tag: "talk" }),
        w("map", "bản đồ", "map", "Nora looks at the map.", "Cô Nora xem bản đồ.", { tag: "trip" }),
        w("compass", "la bàn", "compass", "A compass shows the way north.", "La bàn chỉ hướng bắc.", { tag: "trip" }),
        w("backpack", "ba lô", "backpack", "Her backpack is very heavy.", "Ba lô của cô ấy rất nặng.", { tag: "trip" }),
        w("blog", "trang blog", "blog", "Zoe writes a blog about places.", "Zoe viết blog về các địa điểm.", { tag: "talk" }),
      ],
      listen: interview,
      writing: {
        title: "A blog entry", titleVi: "Một bài blog",
        topics: ["I love visiting new places.", "I’ve had some amazing trips.", "My family likes travelling."],
        been: ["an island", "a capital city", "a village", "a rainforest"],
        likes: ["The beach was beautiful.", "The food was really good.", "The people were very kind."],
        never: ["a desert", "a volcano", "a cave", "an oasis"],
      },
      grammar: { title: "Interview and blog", titleVi: "Phỏng vấn và viết blog", steps: [
        { step: "Step 1 · Interview · Phỏng vấn", title: "Ask, then ask for more", titleVi: "Hỏi, rồi hỏi thêm", formula: "Have you ever + V3 …? → Yes, I have. + I’ve + V3 …",
          arrows: [["Yes, I have.", "Yes, I have. I’ve crossed a big desert.", "Trả lời rồi kể thêm một câu với I’ve + V3."], ["No, I haven’t.", "No, I haven’t. I’ve never climbed it.", "Trả lời chưa → kể thêm với I’ve never."]],
          en: "In an interview, answer the question and say one more thing.", vi: "Khi phỏng vấn, trả lời câu hỏi rồi nói thêm một ý.", images: [img("interview"), img("explorer")],
          examples: [["Have you ever been to a desert? Yes, I have. I’ve crossed a big desert on a camel.", "Cô đã bao giờ đến sa mạc chưa? Rồi. Cô đã băng qua một sa mạc lớn trên lưng lạc đà."], ["Have you ever climbed Mount Everest? No, I haven’t.", "Cô đã bao giờ leo Everest chưa? Chưa."]] },
        { step: "Step 2 · Topic sentence · Câu chủ đề", title: "The first sentence tells the topic", titleVi: "Câu đầu tiên nói chủ đề", formula: "Topic sentence + detail + detail",
          arrows: [["I’ve been to an island.", "I love visiting new places. I’ve been to an island.", "Đoạn văn mở đầu bằng câu chủ đề: nói cả đoạn viết về gì."], ["the details", "after the topic sentence", "Các câu sau kể chi tiết cho câu chủ đề."]],
          en: "A topic sentence comes first. It says what the paragraph is about.", vi: "Câu chủ đề đứng đầu đoạn, cho biết đoạn văn nói về điều gì.", images: [img("blog"), img("map")],
          examples: [["I love visiting new places. I’ve been to an island. I’ve never been to a desert, but one day soon!", "Mình thích đến những nơi mới. Mình đã đến một hòn đảo. Mình chưa bao giờ đến sa mạc, nhưng một ngày gần đây thôi!"]] },
      ], slides: [
        { step: 1, images: [img("interview"), img("nora-desert")], top: "Ask", build: [["[be:Have] [who:you]", "cô có"], ["[ask:ever]", "bao giờ"], ["[key:been to]", "đến"], ["[plain:a desert]?", "sa mạc"]], vi: "Cô đã bao giờ đến sa mạc chưa?" },
        { step: 1, image: img("nora-desert"), line: "[plain:Yes,] [who:I] [be:have].", line2: "[who:I|be:’ve] [key:crossed] [plain:a desert]!", vi: "Rồi. Cô đã băng qua sa mạc!" },
        { step: 1, image: img("nora-everest"), line: "[plain:No,] [who:I] [be:haven’t].", line2: "[who:I|be:’ve] [ask:never] [key:climbed] [plain:it]!", vi: "Chưa. Cô chưa bao giờ leo." },
        { step: 2, image: img("blog"), top: "Topic sentence", build: [["[ask:I love visiting new places.]", "câu chủ đề"], ["[plain:I’ve been to an island.]", "chi tiết"], ["[plain:I’ve never been to a desert, but one day soon!]", "chi tiết"]], vi: "Câu chủ đề đứng đầu, sau đó là chi tiết." },
        { step: 2, bad: "I’ve been to an island. I love visiting new places.", line: "[ask:I love visiting new places.] [plain:I’ve been to an island.]", vi: "Câu chủ đề đứng đầu đoạn." },
        { step: 1, image: img("nora-cave"), ask: { q: "[be:Has] [who:Nora] [ask:ever] [key:slept] [plain:in a cave]?", a: "[plain:Yes,] [who:she] [be:has]." }, vi: "Cô Nora đã bao giờ ngủ trong hang chưa?", aVi: "Rồi, cô ấy ngủ rồi." },
        { step: 2, image: img("map"), ask: { q: "[ask:Which] [plain:is the topic sentence]?", a: "[ask:I love visiting new places.]" }, vi: "Câu nào là câu chủ đề?", aVi: "I love visiting new places." },
      ] },
      oops: { wrong: "Has she ever climbed Everest? No, she didn’t.", right: "Has she ever climbed Everest? No, she hasn’t.", tip: "A question with Has gets an answer with has or hasn’t.", tipVi: "Câu hỏi với Has thì trả lời với has hoặc hasn’t." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this place?", answer: "volcano", options: ["volcano", "village", "cave"], image: "assets/img/volcano.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this place?", answer: "oasis", options: ["oasis", "ocean", "island"], image: "assets/img/oasis.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this place?", answer: "rainforest", options: ["rainforest", "desert", "town"], image: "assets/img/rainforest.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this place?", answer: "cave", options: ["cave", "capital city", "island"], image: "assets/img/cave.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this place?", answer: "capital city", options: ["capital city", "village", "volcano"], image: "assets/img/capital-city.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Land with water all around it is an ___.", answer: "island", options: ["island", "oasis", "ocean"], image: "assets/img/island.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "A very hot, dry place with lots of sand is a ___.", answer: "desert", options: ["desert", "rainforest", "town"], image: "assets/img/desert.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "A small place in the country with a few houses is a ___.", answer: "village", options: ["village", "capital city", "volcano"], image: "assets/img/village.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Grandma Rosa love?", passage: "Zoe: Grandma, you have so many postcards! Grandma Rosa: I love travelling. Look at all the places!", answer: "travelling", options: ["travelling", "swimming", "cooking"], hint: "I love …" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What does the oasis have?", passage: "Kai: Is this a desert? Grandma Rosa: Yes. And that’s an oasis. It has water and palm trees.", answer: "water and palm trees", options: ["water and palm trees", "a volcano and sand", "houses and shops"], hint: "Read what Grandma says." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "How did Grandma go to the volcano?", passage: "Zoe: Wow! A volcano on an island! Grandma Rosa: I went there on a boat across the ocean.", answer: "on a boat", options: ["on a boat", "on a bus", "on a camel"], hint: "Read what Grandma says." },
    { id: "l1-12", lesson: "1", mode: "tf", prompt: "True or False: Grandma has been to a cave.", passage: "Kai: Have you ever been to a cave, Grandma? Grandma Rosa: No, I haven’t. Let’s go to a cave together!", answer: "False", hint: "No, she hasn’t. Let’s go to a cave together!" },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "Hanoi is the ___ city of Vietnam. (thủ đô)", answer: "capital", image: "assets/img/capital-city.webp", accept: ["capital"] },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s go to a cave together!", words: ["Let’s", "go", "to", "a", "cave", "together!"] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "___ you ever been to an island?", answer: "Have", options: ["Have", "Has", "Did"], image: "assets/img/ever-island.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "Has Grandma ever ___ to a desert?", answer: "been", options: ["been", "go", "went"], image: "assets/img/ever-desert.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Have you ever ___ a volcano?", answer: "seen", options: ["seen", "see", "saw"], image: "assets/img/ever-volcano.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Have you ever visited a capital city? Yes, I ___.", answer: "have", options: ["have", "did", "has"], image: "assets/img/ever-city.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Has Kai ever been to a cave? No, he ___.", answer: "hasn’t", options: ["hasn’t", "haven’t", "didn’t"], image: "assets/img/ever-cave.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "___ Kai ever swum in the ocean?", answer: "Has", options: ["Has", "Have", "Is"], image: "assets/img/ever-ocean.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "“Has Grandma ever been to a rainforest?” “___”", answer: "Yes, she has.", options: ["Yes, she has.", "Yes, she have.", "Yes, she did."], image: "assets/img/rainforest.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "“Have you ever been to an island?” “___”", answer: "Yes, I have.", options: ["Yes, I have.", "Yes, I did.", "Yes, I am."], hint: "Have you …? → have", image: "assets/img/ever-island.webp" },
    { id: "l2-09", lesson: "2", mode: "mc", prompt: "___ Zoe and Kai ever seen a whale?", answer: "Have", options: ["Have", "Has", "Are"], hint: "two people", image: "assets/img/seen-whale.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "I ___ been to a desert. I want to go one day!", answer: "haven’t", options: ["haven’t", "hasn’t", "didn’t"] },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Have you ever ___ to a desert? (be)", answer: "been", accept: ["been"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "Has she ever ___ a whale? (see)", answer: "seen", accept: ["seen"] },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Have you ever been to an island?", words: ["Have", "you", "ever", "been", "to", "an", "island?"] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Has Grandma ever been to a desert?", words: ["Has", "Grandma", "ever", "been", "to", "a", "desert?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "I’ve never ___ a mountain.", answer: "climbed", options: ["climbed", "climb", "climbing"], image: "assets/img/climbed-mountain.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Kai ___ never ridden a camel.", answer: "has", options: ["has", "have", "is"], image: "assets/img/ridden-camel.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "We’ve never ___ in a tent.", answer: "slept", options: ["slept", "sleep", "sleeping"], image: "assets/img/slept-tent.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "She’s never ___ a whale.", answer: "seen", options: ["seen", "see", "saw"], image: "assets/img/seen-whale.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "I’ve never ___ in a lake.", answer: "swum", options: ["swum", "swim", "swims"], image: "assets/img/swum-lake.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "I’ve never ___ a coconut.", answer: "eaten", options: ["eaten", "ate", "eated"], image: "assets/img/eaten-coconut.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "I’ve never = I ___ never", answer: "have", options: ["have", "has", "had"] },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "“He’s never ridden a camel.” What does ’s mean here?", answer: "has", options: ["has", "is", "was"], image: "assets/img/ridden-camel.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which word goes with “I’ve never …”?", answer: "seen", options: ["seen", "see", "saw"], image: "assets/img/seen-whale.webp" },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "I’ve never seen a whale.", options: ["I’ve never seen a whale.", "I’ve never see a whale.", "I never have saw a whale."], image: "assets/img/seen-whale.webp" },
    { id: "l3-11", lesson: "3", mode: "mc", prompt: "I’ve never climbed a mountain, but I want to go ___!", answer: "one day", options: ["one day", "yesterday", "last week"], image: "assets/img/climbed-mountain.webp" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "Zoe has never ___ a coconut. (eat)", answer: "eaten", accept: ["eaten"], image: "assets/img/eaten-coconut.webp" },
    { id: "l3-13", lesson: "3", mode: "blank", prompt: "I’ve ___ ridden a camel. (= not ever)", answer: "never", accept: ["never"] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I’ve never climbed a mountain.", words: ["I’ve", "never", "climbed", "a", "mountain."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which spelling? h___d", answer: "ea", options: ["ea", "e"], image: "assets/img/head.webp", speak: "head" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which spelling? t___nt", answer: "e", options: ["e", "ea"], image: "assets/img/tent.webp", speak: "tent" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which spelling? br___d", answer: "ea", options: ["ea", "e"], image: "assets/img/bread.webp", speak: "bread" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which spelling? h___lp", answer: "e", options: ["e", "ea"], image: "assets/img/help.webp", speak: "help" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "feather", options: ["feather", "bread", "present"], image: "assets/img/feather.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "present", options: ["present", "tent", "head"], image: "assets/img/present.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "heavy", options: ["heavy", "hevy", "heavey"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word is spelled right?", answer: "present", options: ["present", "preasent", "presant"] },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which word has the same sound as bread?", answer: "tent", options: ["tent", "tree", "train"], image: "assets/img/bread.webp" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "spend", options: ["spend", "speand", "spand"] },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "A bird has lots of these. This is one ___. (lông vũ)", answer: "feather", image: "assets/img/feather.webp", accept: ["feather"], hint: "It has ea." },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "We sleep in a ___ at camp. (cái lều)", answer: "tent", image: "assets/img/tent.webp", accept: ["tent"], hint: "It has e." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Where is Mount Everest?", passage: "My name is Anna and I’m a climber. Last spring, I went on an expedition to Mount Everest in Nepal. It’s the highest mountain in the world.", answer: "in Nepal", options: ["in Nepal", "in Vietnam", "on an island"] },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Mount Everest is the ___ mountain in the world.", passage: "My name is Anna and I’m a climber. Last spring, I went on an expedition to Mount Everest in Nepal. It’s the highest mountain in the world.", answer: "highest", options: ["highest", "smallest", "hottest"], hint: "Read the last sentence." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What is the capital city of Nepal?", passage: "First, we flew to Kathmandu, the capital city of Nepal. Then we walked for ten days to base camp. Our guide, Pemba, has climbed Everest six times!", answer: "Kathmandu", options: ["Kathmandu", "Everest", "Pemba"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "How many times has Pemba climbed Everest?", passage: "First, we flew to Kathmandu, the capital city of Nepal. Then we walked for ten days to base camp. Our guide, Pemba, has climbed Everest six times!", answer: "six times", options: ["six times", "ten times", "once"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "How did they get to base camp?", passage: "First, we flew to Kathmandu, the capital city of Nepal. Then we walked for ten days to base camp. Our guide, Pemba, has climbed Everest six times!", answer: "They walked for ten days.", options: ["They walked for ten days.", "They flew in a plane.", "They went on a boat."] },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Where did they sleep at base camp?", passage: "At base camp, we slept in tents. It was very cold and windy. We had heavy coats, hats and gloves.", answer: "in tents", options: ["in tents", "in a cave", "in a town"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What did they use when they climbed?", passage: "Climbing was slow and hard. We used ropes, and we always helped each other. We’ve never fallen in the mountains, because we are very careful.", answer: "ropes", options: ["ropes", "boats", "camels"] },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "The top of a mountain is the ___.", answer: "summit", options: ["summit", "base camp", "cave"], image: "assets/img/summit.webp" },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "What was it like at base camp?", passage: "At base camp, we slept in tents. It was very cold and windy. We had heavy coats, hats and gloves.", answer: "cold and windy", options: ["cold and windy", "hot and sunny", "warm and rainy"], hint: "Read the second sentence." },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Why have they never fallen?", passage: "Climbing was slow and hard. We used ropes, and we always helped each other. We’ve never fallen in the mountains, because we are very careful.", answer: "They are very careful.", options: ["They are very careful.", "They are very fast.", "They use a boat."], hint: "Find the word because." },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "When did they stand on the summit?", passage: "After six weeks, we stood on the summit. I’ve never seen anything so beautiful! Have you ever been on a high mountain?", answer: "after six weeks", options: ["after six weeks", "after ten days", "after one day"], hint: "Read the first sentence." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "Anna is a ___. She climbs mountains.", answer: "climber", accept: ["climber"], image: "assets/img/climber.webp" },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "We’ve never fallen in the mountains.", words: ["We’ve", "never", "fallen", "in", "the", "mountains."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "A person who travels to new places to learn about them is an ___.", answer: "explorer", options: ["explorer", "interview", "island"], image: "assets/img/explorer.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "compass", options: ["compass", "map", "backpack"], image: "assets/img/compass.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "backpack", options: ["backpack", "blog", "compass"], image: "assets/img/backpack.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Has Nora ever been to a desert?", passage: "Nora, have you ever been to a desert? — Yes, I have. I’ve crossed a big desert on a camel.", answer: "Yes, she has.", options: ["Yes, she has.", "No, she hasn’t.", "Yes, she did."] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Has Nora ever climbed Mount Everest?", passage: "Nora, have you ever climbed Mount Everest? — No, I haven’t. I’ve never climbed it, but one day soon!", answer: "No, she hasn’t.", options: ["No, she hasn’t.", "Yes, she has.", "No, she didn’t."] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Where has Nora seen a volcano?", passage: "Nora, have you ever seen a volcano? — Yes, I have. I’ve seen a volcano on an island in the ocean.", answer: "on an island", options: ["on an island", "in a capital city", "in the desert"] },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "You write about your trips. Which sentence goes first?", answer: "I love visiting new places.", options: ["I love visiting new places.", "It was dark there.", "Yes, I have."], hint: "It says what the paragraph is about." },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Which is the topic sentence?", passage: "I love visiting new places. I’ve been to an island. I’ve never been to a desert, but one day soon!", answer: "I love visiting new places.", options: ["I love visiting new places.", "I’ve been to an island.", "I’ve never been to a desert."], hint: "It goes at the start." },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "How did Nora cross the desert?", passage: "Nora, have you ever been to a desert? — Yes, I have. I’ve crossed a big desert on a camel.", answer: "on a camel", options: ["on a camel", "on a boat", "in a car"] },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "What was it like in the cave?", passage: "Nora, have you ever slept in a cave? — Yes, I have! It was very dark and very quiet.", answer: "dark and quiet", options: ["dark and quiet", "noisy and hot", "cold and windy"] },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "Have you ever been to a cave? Yes, I ___.", answer: "have", accept: ["have"] },
    { id: "l6-12", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I love visiting new places.", words: ["I", "love", "visiting", "new", "places."] },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Have you ever ___ to an oasis?", answer: "been", options: ["been", "go", "went"], image: "assets/img/oasis.webp" },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "Kai has never ___ a camel.", answer: "ridden", options: ["ridden", "ride", "rode"], image: "assets/img/ridden-camel.webp" },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Which word has a short e spelled ea?", answer: "head", options: ["head", "tent", "help"] },
    { id: "mix-04", lesson: "mix", mode: "mc", prompt: "Pemba has ___ Everest six times.", answer: "climbed", options: ["climbed", "climb", "climbing"], image: "assets/img/guide.webp" },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "“Has Grandma ever been to a cave?” “___”", answer: "No, she hasn’t.", options: ["No, she hasn’t.", "No, she didn’t.", "No, she isn’t."], image: "assets/img/cave.webp" },
    { id: "mix-06", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "I’ve never climbed a mountain.", options: ["I’ve never climbed a mountain.", "I’ve never climb a mountain.", "I’ve never climbing a mountain."], image: "assets/img/climbed-mountain.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit11-postcard-pinboard", title: "Postcard Pinboard", titleWords: ["Postcard", "Pinboard"], course: "Family and Friends 4 · Unit 11", unit: "Have you ever been …?",
      home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "Grandma Rosa’s cork pinboard of postcards from around the world, printed like hand-cut linocuts: the child asks Have you ever been …? and pins up one postcard from every place, from the oasis to the summit",
      navigation: "a strip of cork along the top with a length of red yarn running from pushpin to pushpin, one pinned postcard per lesson; a postcard gets a round red postmark once all its words are heard; then the world map, the post office and the playroom",
      signature: "word postcards with a picture side and a stamp corner that gets postmarked when heard; grammar written as letters on lined writing paper that open step-by-step slides shaped like a postcard with a row of stamps for progress; a postcard rack builder; a big world pinboard that fills with postcards in the big review",
      fonts: ["Bevan", "Encode Sans", "Dancing Script"],
      palette: ["#3f585a", "#ffcf6e", "#a8402f", "#c7e3a8", "#5b4a8c", "#f4ead8"],
      motifs: ["cork board", "red yarn and pushpins", "postage stamps with perforated edges", "round postmarks", "linocut print texture", "lined letter paper"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Zoe and Kai stand in front of Grandma Rosa’s big cork pinboard covered in postcards from deserts, islands, volcanoes and mountains, joined by red yarn", line: "Ask Have you ever been …? and pin a postcard from every place.", lineVi: "Hỏi Have you ever been …? và ghim bưu thiếp từ mọi nơi lên bảng.", start: "Pin the first postcard", focus: "60% 45%" },
    guide: { name: "Zoe", image: img("zoe"), alt: "Zoe holding a postcard and waving", hello: "Hi, I’m Zoe! Let’s fill Grandma’s board with postcards.", helloVi: "Chào em, mình là Zoe! Cùng ghim đầy bảng bưu thiếp của bà nhé." },
    people, places, neverWho, deeds, account, interview,
    lessons,
    final: {
      intro: "Answer a question to pin each postcard on the world board.", introVi: "Trả lời câu hỏi để ghim từng tấm bưu thiếp lên bảng thế giới.",
      stop: img("pinboard"),
      summary: [
        { lesson: "Places", lessonVi: "Các địa điểm", cue: "Have you ever been to a capital city?", cueVi: "Bà đã bao giờ đến một thủ đô chưa?", reply: "Yes, I have. But I like little towns, too.", replyVi: "Rồi. Nhưng bà cũng thích những thị trấn nhỏ.", key: "ten places", keyVi: "mười địa điểm" },
        { lesson: "Have you ever …?", lessonVi: "Bạn đã bao giờ …?", cue: "Has Grandma ever been to a desert?", cueVi: "Bà đã bao giờ đến sa mạc chưa?", reply: "Yes, she has.", replyVi: "Rồi, bà đến rồi.", key: "Have / Has + ever + V3", keyVi: "Have / Has + ever + V3" },
        { lesson: "I’ve never …", lessonVi: "Mình chưa bao giờ …", cue: "Have you ever climbed a mountain?", cueVi: "Bạn đã bao giờ leo núi chưa?", reply: "No, I’ve never climbed a mountain.", replyVi: "Chưa, mình chưa bao giờ leo núi.", key: "have / has + never + V3", keyVi: "have / has + never + V3" },
        { lesson: "ea and e", lessonVi: "ea và e", cue: "feather, bread, tent, help", cueVi: "lông vũ, bánh mì, cái lều, giúp đỡ", reply: "A feather on my head, a heavy present in my tent.", replyVi: "Một chiếc lông trên đầu, một món quà nặng trong lều.", key: "ea · e: short e", keyVi: "ea · e: âm e ngắn" },
        { lesson: "Everest Expeditions", lessonVi: "Thám hiểm Everest", cue: "How many times has Pemba climbed Everest?", cueVi: "Pemba đã leo Everest bao nhiêu lần?", reply: "He has climbed it six times.", replyVi: "Anh ấy đã leo sáu lần.", key: "First · Then · After", keyVi: "Đầu tiên · Sau đó · Sau khi" },
        { lesson: "Interview an explorer", lessonVi: "Phỏng vấn nhà thám hiểm", cue: "Have you ever slept in a cave?", cueVi: "Cô đã bao giờ ngủ trong hang chưa?", reply: "Yes, I have! It was very dark and very quiet.", replyVi: "Rồi! Trong đó rất tối và rất yên tĩnh.", key: "topic sentence first", keyVi: "câu chủ đề đứng đầu" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "board",
      items: [
        { word: "desert", vi: "sa mạc", image: img("desert") },
        { word: "oasis", vi: "ốc đảo", image: img("oasis") },
        { word: "island", vi: "hòn đảo", image: img("island") },
        { word: "volcano", vi: "núi lửa", image: img("volcano") },
        { word: "ocean", vi: "đại dương", image: img("ocean") },
        { word: "rainforest", vi: "rừng mưa nhiệt đới", image: img("rainforest") },
        { word: "village", vi: "ngôi làng", image: img("village") },
        { word: "capital city", vi: "thủ đô", image: img("capital-city") },
        { word: "town", vi: "thị trấn", image: img("town") },
        { word: "cave", vi: "hang động", image: img("cave") },
        { word: "base camp", vi: "trại chính", image: img("base-camp") },
        { word: "summit", vi: "đỉnh núi", image: img("summit") },
      ],
      board: "{n} of {total} postcards pinned", boardVi: "Đã ghim {n}/{total} bưu thiếp",
      got: "Yes! The {word} postcard is on the board.", gotVi: "Đúng rồi! Bưu thiếp {vi} đã lên bảng.",
      all: "The board is full. You’ve been everywhere!", allVi: "Bảng đã đầy. Em đã đi khắp nơi rồi!",
      again: "Take the postcards down and start again", againVi: "Gỡ bưu thiếp xuống và chơi lại",
      how: "Answer to pin the next postcard.",
      cheerAll: "What a trip!", cheerSome: "Keep going!",
    },
    questions: QUESTIONS,
  };
})();
