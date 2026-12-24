/* Dino Bike Park, Family and Friends 2 (American, 2nd edition) Unit 3 “I can ride a bike!” (Student Book pages 24–29).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/park.js.
   The story, chant and reading texts are new ones written for this review around the unit's words and patterns.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word sticker: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the sticker's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const colors = { deep: "#16335b", accent1: "#ffc928", accent2: "#1e8a4c", accent3: "#e8492f", accent4: "#1877c9", paper: "#fff9ec", ink: "#1b2433" };

  const story = {
    title: "Ride, Tim, ride!", titleVi: "Đạp xe đi, Tim!", right: ["Grandpa"],
    panels: [
      { image: img("story-1"), alt: "Tim holds his skateboard and looks at a red bike", lines: [
        ["Tim", "Look, Grandpa! I can skate. I can skateboard, too.", "Ông nhìn này! Cháu biết trượt patin. Cháu biết trượt ván nữa."],
        ["Tim", "But I can’t ride a bike.", "Nhưng cháu không biết đi xe đạp."]] },
      { image: img("story-2"), alt: "Grandpa smiles and pats the bike seat", lines: [
        ["Tim", "Can you help me, please?", "Ông giúp cháu được không ạ?"],
        ["Grandpa", "Yes, I can. Put on your helmet. Let’s go!", "Được chứ. Cháu đội mũ bảo hiểm vào. Đi nào!"]] },
      { image: img("story-3"), alt: "Tim sits on the bike, worried, and Grandpa holds the seat", lines: [
        ["Tim", "Oh! I’m scared.", "Ôi! Cháu sợ."],
        ["Grandpa", "Be brave. I can hold your bike.", "Can đảm lên. Ông giữ xe cho."]] },
      { image: img("story-4"), alt: "Tim pedals and looks ahead while Grandpa lets go", lines: [
        ["Tim", "Grandpa, are you there?", "Ông ơi, ông còn đó không?"],
        ["Grandpa", "Yes! Don’t stop, Tim!", "Ông đây! Đừng dừng lại, Tim!"]] },
      { image: img("story-5"), alt: "Tim has stopped with one foot down and looks sad", lines: [
        ["Tim", "I can’t do it. I can’t ride a bike.", "Cháu không làm được. Cháu không biết đi xe đạp."],
        ["Grandpa", "Try again. You can do it!", "Thử lại nào. Cháu làm được mà!"]] },
      { image: img("story-6"), alt: "Tim rides happily on his own and Grandpa cheers", lines: [
        ["Grandpa", "Look! You can ride a bike now!", "Nhìn kìa! Giờ cháu biết đi xe đạp rồi!"],
        ["Tim", "Wow! I can! Thank you, Grandpa!", "Oa! Cháu làm được rồi! Cháu cảm ơn ông!"]] },
    ],
  };

  /* who can do what: 1 = can, 0 = can't. Used by the chart, the sentence maker, the questions and the slides. */
  const KIDS = [
    { name: "Tim", who: "he", Who: "He", image: "tim-face" },
    { name: "Rosy", who: "she", Who: "She", image: "rosy" },
    { name: "Billy", who: "he", Who: "He", image: "billy" },
  ];
  const DO = [
    { en: "ride a bike", vi: "đi xe đạp", image: "ride-a-bike", can: [1, 1, 0] },
    { en: "ride a horse", vi: "cưỡi ngựa", image: "ride-a-horse", can: [0, 1, 0] },
    { en: "skate", vi: "trượt patin", image: "skate", can: [1, 1, 0] },
    { en: "skateboard", vi: "trượt ván", image: "skateboard", can: [1, 0, 1] },
    { en: "play tennis", vi: "chơi quần vợt", image: "play-tennis", can: [0, 1, 0] },
    { en: "play soccer", vi: "chơi bóng đá", image: "play-soccer", can: [1, 0, 1] },
  ];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 24) ---------- */
    {
      id: "1", title: "Out to play", titleVi: "Ra ngoài chơi", sub: "Six outdoor activities, and Tim learns to ride a bike", subVi: "Sáu hoạt động ngoài trời, và Tim tập đi xe đạp",
      stop: img("ride-a-bike"), page: 24,
      words: [
        w("ride a bike", "đi xe đạp", "ride-a-bike", "I can ride a bike.", "Tớ biết đi xe đạp.", { tag: "move" }),
        w("ride a horse", "cưỡi ngựa", "ride-a-horse", "I can ride a horse.", "Tớ biết cưỡi ngựa.", { tag: "move" }),
        w("skate", "trượt patin", "skate", "I can skate.", "Tớ biết trượt patin.", { tag: "move" }),
        w("skateboard", "trượt ván", "skateboard", "I can skateboard.", "Tớ biết trượt ván.", { tag: "move" }),
        w("play tennis", "chơi quần vợt", "play-tennis", "I can play tennis.", "Tớ biết chơi quần vợt.", { tag: "sport" }),
        w("play soccer", "chơi bóng đá", "play-soccer", "I can play soccer.", "Tớ biết chơi bóng đá.", { tag: "sport" }),
      ],
      story,
      grammar: { title: "I can, I can’t", titleVi: "Tớ biết, tớ không biết", steps: [
        { step: "Step 1 · can", title: "Say what you can do", titleVi: "Nói điều em làm được", formula: "I + can + ride a bike",
          en: "Say I can and then the activity.", vi: "Nói I can rồi đến hoạt động.", image: img("ride-a-bike"),
          examples: [["I can ride a bike.", "Tớ biết đi xe đạp."], ["I can skate.", "Tớ biết trượt patin."]] },
        { step: "Step 2 · can’t", title: "Say what you can’t do", titleVi: "Nói điều em không làm được", formula: "I + can’t + ride a horse",
          en: "can’t means cannot.", vi: "can’t là không thể, không biết.", image: img("cant-ride"),
          examples: [["I can’t ride a horse.", "Tớ không biết cưỡi ngựa."], ["I can’t ride a bike.", "Tớ không biết đi xe đạp."]] },
        { step: "Step 3 · help", title: "Ask for help", titleVi: "Nhờ giúp đỡ", formula: "Can you + help me + please?",
          en: "Say please when you ask.", vi: "Nhờ ai thì nhớ nói please.", image: img("story-2"),
          examples: [["Can you help me, please?", "Bạn giúp tớ được không?"], ["Be brave. You can do it!", "Can đảm lên. Bạn làm được mà!"]] },
      ], slides: [
        { step: 1, image: img("ride-a-bike"), top: "I can", build: [["[who:I]", "tớ"], ["[be:can]", "biết, có thể"], ["[key:ride a bike].", "đi xe đạp"]], vi: "Tớ biết đi xe đạp." },
        { step: 1, image: img("play-soccer"), line: "[who:I] [be:can] [key:play soccer].", vi: "Tớ biết chơi bóng đá." },
        { step: 2, image: img("cant-ride"), top: "I can’t", build: [["[who:I]", "tớ"], ["[be:can’t]", "không biết"], ["[key:ride a bike].", "đi xe đạp"]], vi: "Tớ không biết đi xe đạp." },
        { step: 3, image: img("story-2"), top: "Help, please!", line: "[ask:Can] [who:you] [key:help] [plain:me], [plain:please]?", vi: "Bạn giúp tớ được không?" },
        { step: 1, image: img("skate"), ask: { q: "[ask:Can] [who:you] [key:skate]?", a: "[plain:Yes,] [who:I] [be:can]." }, vi: "Bạn biết trượt patin không?", aVi: "Có, tớ biết." },
        { step: 2, image: img("ride-a-horse"), ask: { q: "[ask:Can] [who:you] [key:ride a horse]?", a: "[plain:No,] [who:I] [be:can’t]." }, vi: "Bạn biết cưỡi ngựa không?", aVi: "Không, tớ không biết." },
      ] },
      oops: { wrong: "I can riding a bike.", right: "I can ride a bike.", tip: "After can, say ride, not riding.", tipVi: "Sau can, dùng ride, không thêm -ing." },
    },

    /* ---------- Lesson 2 · Grammar: can / can't, Can he…? (page 25) ---------- */
    {
      id: "2", title: "Can he? Can she?", titleVi: "Bạn ấy có biết không?", sub: "He can, she can’t, and questions with Can", subVi: "He can, she can’t, và câu hỏi với Can",
      stop: img("rosy"), page: 25,
      words: [
        w("He can skate.", "Cậu ấy biết trượt patin.", "skate", "He can skate.", "Cậu ấy biết trượt patin.", { scene: true, tag: "move" }),
        w("She can play tennis.", "Cô ấy biết chơi quần vợt.", "play-tennis", "She can play tennis.", "Cô ấy biết chơi quần vợt.", { scene: true, tag: "sport" }),
        w("He can’t ride a bike.", "Cậu ấy không biết đi xe đạp.", "cant-ride", "He can’t ride a bike.", "Cậu ấy không biết đi xe đạp.", { scene: true, tag: "sad" }),
        w("Can he ride a bike?", "Cậu ấy biết đi xe đạp không?", "ride-a-bike", "Can he ride a bike? Yes, he can.", "Cậu ấy biết đi xe đạp không? Có.", { scene: true, tag: "ask" }),
        w("Can she ride a horse?", "Cô ấy biết cưỡi ngựa không?", "ride-a-horse", "Can she ride a horse? Yes, she can.", "Cô ấy biết cưỡi ngựa không? Có.", { scene: true, tag: "ask" }),
        w("No, she can’t.", "Không, cô ấy không biết.", "cant-skateboard", "Can she skateboard? No, she can’t.", "Cô ấy biết trượt ván không? Không.", { scene: true, tag: "sad" }),
      ],
      chart: { title: "Who can do it?", titleVi: "Ai làm được?", cols: KIDS.map((k) => [k.name, "", k.image]),
        how: "Guess first: can they? Then tap to check.", howVi: "Đoán trước: bạn ấy có làm được không? Rồi chạm để xem.",
        rows: DO.map((d) => [d.en, d.vi, d.can.map((c, i) => (c ? `Yes, ${KIDS[i].who} can.` : `No, ${KIDS[i].who} can’t.`)), KIDS.map((k) => `Can ${k.name} ${d.en}?`)]) },
      grammar: { title: "can / can’t", titleVi: "Biết / không biết làm gì", steps: [
        { step: "Step 1 · can", title: "He can, she can", titleVi: "Cậu ấy biết, cô ấy biết", formula: "He / She / They + can + skate",
          en: "can stays the same. No -s!", vi: "can không đổi. Không thêm -s!", image: img("skate"),
          examples: [["He can skate.", "Cậu ấy biết trượt patin."], ["She can play tennis.", "Cô ấy biết chơi quần vợt."]] },
        { step: "Step 2 · can’t", title: "He can’t, she can’t", titleVi: "Cậu ấy không biết, cô ấy không biết", formula: "He / She / They + can’t + ride a bike",
          en: "Use can’t for no.", vi: "Dùng can’t khi không làm được.", image: img("cant-ride"),
          examples: [["He can’t ride a bike.", "Cậu ấy không biết đi xe đạp."], ["She can’t skateboard.", "Cô ấy không biết trượt ván."]] },
        { step: "Step 3 · Can …?", title: "Ask with Can", titleVi: "Hỏi bằng Can", formula: "Can + he / she / they + play soccer?",
          en: "Put Can at the start.", vi: "Đưa Can lên đầu câu.", image: img("play-soccer"),
          examples: [["Can he play soccer?", "Cậu ấy biết chơi bóng đá không?"], ["Can they ride a bike?", "Các bạn ấy biết đi xe đạp không?"]] },
        { step: "Step 4 · Yes / No", title: "Short answers", titleVi: "Trả lời ngắn", formula: "Yes, + she + can. → No, + she + can’t.",
          en: "Answer with can or can’t.", vi: "Trả lời bằng can hoặc can’t.", image: img("ride-a-horse"),
          examples: [["Yes, she can.", "Có, cô ấy biết."], ["No, he can’t.", "Không, cậu ấy không biết."]] },
      ], slides: [
        { step: 1, image: img("skate"), top: "He can", build: [["[who:He]", "cậu ấy"], ["[be:can]", "biết"], ["[key:skate].", "trượt patin"]], vi: "Cậu ấy biết trượt patin." },
        { step: 1, image: img("play-tennis"), line: "[who:She] [be:can] [key:play tennis].", vi: "Cô ấy biết chơi quần vợt." },
        { step: 1, image: img("play-tennis"), bad: "She cans play tennis.", line: "[who:She] [be:can] [key:play tennis].", vi: "can không bao giờ thêm -s." },
        { step: 2, image: img("cant-ride"), top: "He can’t", build: [["[who:He]", "cậu ấy"], ["[be:can’t]", "không biết"], ["[key:ride a bike].", "đi xe đạp"]], vi: "Cậu ấy không biết đi xe đạp." },
        { step: 3, image: img("play-soccer"), top: "Ask", build: [["[ask:Can]", "có biết … không"], ["[who:he]", "cậu ấy"], ["[key:play soccer]?", "chơi bóng đá"]], vi: "Cậu ấy biết chơi bóng đá không?" },
        { step: 4, image: img("play-soccer"), top: "Yes!", line: "[plain:Yes,] [who:he] [be:can].", vi: "Có, cậu ấy biết." },
        { step: 4, image: img("cant-skateboard"), top: "No!", line: "[plain:No,] [who:she] [be:can’t].", vi: "Không, cô ấy không biết." },
        { step: 3, image: img("ride-a-bike"), ask: { q: "[ask:Can] [who:he] [key:ride a bike]?", a: "[plain:Yes,] [who:he] [be:can]." }, vi: "Cậu ấy biết đi xe đạp không?", aVi: "Có." },
        { step: 4, image: img("ride-a-horse"), ask: { q: "[ask:Can] [who:she] [key:ride a horse]?", a: "[plain:Yes,] [who:she] [be:can]." }, vi: "Cô ấy biết cưỡi ngựa không?", aVi: "Có." },
      ] },
      builder: {
        how: "Pick a friend and an activity, then tap a sentence to hear it.", howVi: "Chọn một bạn và một hoạt động, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: KIDS.map((k) => ({ label: k.name, image: img(k.image) })) },
          { label: "What?", labelVi: "Làm gì?", options: DO.map((d) => ({ label: d.en, image: img(d.image) })) },
        ],
        rows: KIDS.flatMap((k, i) => DO.map((d, j) => ({
          pick: [i, j], image: img(d.image),
          q: `[ask:Can] [who:${k.name}] [key:${d.en}]?`, qVi: `${k.name} biết ${d.vi} không?`,
          a: d.can[i] ? `[plain:Yes,] [who:${k.who}] [be:can].` : `[plain:No,] [who:${k.who}] [be:can’t].`,
          aVi: d.can[i] ? "Có, bạn ấy biết." : "Không, bạn ấy không biết.",
        }))),
        legend: [["ask", "Can …?"], ["who", "the person"], ["key", "the activity"], ["be", "can / can’t"]],
      },
      oops: { wrong: "Can he rides a bike?", right: "Can he ride a bike?", tip: "After Can he, say ride. No -s.", tipVi: "Sau Can he, dùng ride, không thêm -s." },
    },

    /* ---------- Lesson 3 · Song: where is Teddy? (page 26) ---------- */
    {
      id: "3", title: "Where is Teddy?", titleVi: "Gấu bông ở đâu?", sub: "behind, in front of, next to, between", subVi: "phía sau, phía trước, bên cạnh, ở giữa",
      stop: img("behind"), page: 26, cols: 4,
      words: [
        w("behind", "phía sau", "behind", "Teddy is behind the door.", "Gấu bông ở phía sau cánh cửa.", { tag: "place" }),
        w("in front of", "phía trước", "in-front-of", "Teddy is in front of the sofa.", "Gấu bông ở phía trước ghế sô-pha.", { tag: "place" }),
        w("next to", "bên cạnh", "next-to", "Teddy is next to the toy box.", "Gấu bông ở bên cạnh hộp đồ chơi.", { tag: "place" }),
        w("between", "ở giữa", "between", "Teddy is between two chairs.", "Gấu bông ở giữa hai cái ghế.", { tag: "place" }),
      ],
      song: {
        title: "Hide-and-seek chant", titleVi: "Bài đọc nhịp trốn tìm", source: "A new chant for this review. The class song is on Student Book page 26.",
        how: "Look at the picture, choose the word, then chant.", howVi: "Nhìn hình, chọn từ đúng rồi đọc theo nhịp.",
        lines: [
          { line: "Teddy, are you ___ the door?", answer: "behind", image: img("behind") },
          { line: "Teddy, are you ___ the sofa?", answer: "in front of", image: img("in-front-of") },
          { line: "Teddy, are you ___ the box?", answer: "next to", image: img("next-to") },
          { line: "Teddy, are you ___ the chairs?", answer: "between", image: img("between") },
        ],
      },
      grammar: { title: "Where is it?", titleVi: "Nó ở đâu?", steps: [
        { step: "Step 1 · Where?", title: "Ask where", titleVi: "Hỏi ở đâu", formula: "Where’s + my teddy bear?",
          en: "Where’s means where is.", vi: "Where’s là where is.", image: img("teddy"),
          examples: [["Where’s my teddy bear?", "Gấu bông của tớ đâu?"]] },
        { step: "Step 2 · behind, in front of", title: "behind and in front of", titleVi: "phía sau và phía trước", formula: "It’s + behind / in front of + the sofa",
          en: "behind is at the back. in front of is at the front.", vi: "behind là đằng sau. in front of là đằng trước.", image: img("behind"),
          examples: [["It’s behind the door.", "Nó ở phía sau cánh cửa."], ["It’s in front of the sofa.", "Nó ở phía trước ghế sô-pha."]] },
        { step: "Step 3 · next to, between", title: "next to and between", titleVi: "bên cạnh và ở giữa", formula: "It’s + next to / between + the chairs",
          en: "between needs two things.", vi: "between cần hai vật ở hai bên.", image: img("between"),
          examples: [["It’s next to the toy box.", "Nó ở bên cạnh hộp đồ chơi."], ["It’s between the chairs.", "Nó ở giữa hai cái ghế."]] },
      ], slides: [
        { step: 1, image: img("teddy"), top: "Where?", build: [["[ask:Where’s]", "ở đâu"], ["[who:my teddy bear]?", "gấu bông của tớ"]], vi: "Gấu bông của tớ đâu?" },
        { step: 2, image: img("behind"), top: "At the back", line: "[who:It] [be:’s] [key:behind] [plain:the door].", vi: "Nó ở phía sau cánh cửa." },
        { step: 2, image: img("in-front-of"), top: "At the front", line: "[who:It] [be:’s] [key:in front of] [plain:the sofa].", vi: "Nó ở phía trước ghế sô-pha." },
        { step: 3, image: img("next-to"), top: "At the side", line: "[who:It] [be:’s] [key:next to] [plain:the toy box].", vi: "Nó ở bên cạnh hộp đồ chơi." },
        { step: 3, image: img("between"), top: "In the middle", line: "[who:It] [be:’s] [key:between] [plain:the chairs].", vi: "Nó ở giữa hai cái ghế." },
        { step: 2, image: img("behind"), ask: { q: "[ask:Where’s] [who:Teddy]?", a: "[who:He] [be:’s] [key:behind] [plain:the door]." }, vi: "Gấu bông ở đâu?", aVi: "Ở phía sau cánh cửa." },
        { step: 3, image: img("between"), ask: { q: "[ask:Where’s] [who:Teddy]?", a: "[who:He] [be:’s] [key:between] [plain:the chairs]." }, vi: "Gấu bông ở đâu?", aVi: "Ở giữa hai cái ghế." },
      ] },
      builder: {
        how: "Hide Teddy! Pick a place, then tap a sentence to hear it.", howVi: "Giấu gấu bông! Chọn một chỗ, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Where?", labelVi: "Ở đâu?", options: [
          { label: "behind", image: img("behind") }, { label: "in front of", image: img("in-front-of") },
          { label: "next to", image: img("next-to") }, { label: "between", image: img("between") }] }],
        rows: [["behind", "the door", "phía sau cánh cửa", "behind"], ["in front of", "the sofa", "phía trước ghế sô-pha", "in-front-of"],
          ["next to", "the toy box", "bên cạnh hộp đồ chơi", "next-to"], ["between", "the chairs", "ở giữa hai cái ghế", "between"]]
          .map(([p, t, v, pic], i) => ({ pick: [i], image: img(pic), q: "[ask:Where’s] [who:Teddy]?", qVi: "Gấu bông ở đâu?",
            a: `[who:He] [be:’s] [key:${p}] [plain:${t}].`, aVi: `${cap(v)}.` })),
        legend: [["ask", "Where’s …?"], ["who", "Teddy / He"], ["be", "is"], ["key", "the place word"]],
      },
      oops: { wrong: "Teddy is in front the sofa.", right: "Teddy is in front of the sofa.", tip: "in front of has three words.", tipVi: "in front of có ba từ, đừng quên of." },
    },

    /* ---------- Lesson 4 · Phonics: short a e i o u (page 27) ---------- */
    {
      id: "4", title: "Middle sounds", titleVi: "Âm ở giữa", sub: "Short a, e, i, o, u in three-letter words", subVi: "Âm ngắn a, e, i, o, u trong từ ba chữ cái",
      stop: img("cat"), page: 27, cols: 5,
      words: [
        w("cat", "con mèo", "cat", "The cat is in the van.", "Con mèo ở trong xe tải nhỏ.", { tag: "a" }),
        w("van", "xe tải nhỏ", "van", "It’s a red van.", "Đó là chiếc xe tải nhỏ màu đỏ.", { tag: "a" }),
        w("pen", "bút mực", "pen", "My pen is on the bed.", "Bút của tớ ở trên giường.", { tag: "e" }),
        w("bed", "cái giường", "bed", "This is my bed.", "Đây là giường của tớ.", { tag: "e" }),
        w("pig", "con heo", "pig", "The pig has a fig.", "Con heo có một quả sung.", { tag: "i" }),
        w("fig", "quả sung", "fig", "I can see a fig.", "Tớ thấy một quả sung.", { tag: "i" }),
        w("mop", "cây lau nhà", "mop", "The fox has a mop.", "Con cáo có cây lau nhà.", { tag: "o" }),
        w("fox", "con cáo", "fox", "The fox can run.", "Con cáo biết chạy.", { tag: "o" }),
        w("bus", "xe buýt", "bus", "A bug is on the bus.", "Con bọ ở trên xe buýt.", { tag: "u" }),
        w("bug", "con bọ", "bug", "The bug can fly.", "Con bọ biết bay.", { tag: "u" }),
      ],
      song: {
        title: "Which sound is in the middle?", titleVi: "Âm nào ở giữa?", source: "Words from Student Book page 27.",
        how: "Look, say the word, then choose the middle letter.", howVi: "Nhìn hình, đọc từ rồi chọn chữ cái ở giữa.",
        lines: [["c", "a", "t", "cat"], ["p", "e", "n", "pen"], ["p", "i", "g", "pig"], ["f", "o", "x", "fox"], ["b", "u", "s", "bus"],
          ["v", "a", "n", "van"], ["b", "e", "d", "bed"], ["f", "i", "g", "fig"], ["m", "o", "p", "mop"], ["b", "u", "g", "bug"]]
          .map(([a, v, z, word]) => ({ line: `${a} ___ ${z}`, answer: v, say: word, image: img(word) })),
      },
      grammar: { title: "Five middle sounds", titleVi: "Năm âm ở giữa", steps: [
        { step: "Step 1 · a, e", title: "a in cat, e in pen", titleVi: "a trong cat, e trong pen", formula: "c + a + t → cat",
          en: "Say each sound, then say the word.", vi: "Đọc từng âm rồi ghép thành từ.", image: img("cat"),
          examples: [["a: cat, van", "âm a"], ["e: pen, bed", "âm e"]] },
        { step: "Step 2 · i, o", title: "i in pig, o in fox", titleVi: "i trong pig, o trong fox", formula: "p + i + g → pig",
          en: "Listen for the sound in the middle.", vi: "Nghe kỹ âm ở giữa.", image: img("pig"),
          examples: [["i: pig, fig", "âm i"], ["o: mop, fox", "âm o"]] },
        { step: "Step 3 · u", title: "u in bus", titleVi: "u trong bus", formula: "b + u + s → bus",
          en: "a, e, i, o, u are vowels.", vi: "a, e, i, o, u là nguyên âm.", image: img("bus"),
          examples: [["u: bus, bug", "âm u"]] },
      ], slides: [
        { step: 1, image: img("cat"), top: "a", pair: ["c – a – t", "cat"], vi: "con mèo", say: "cat." },
        { step: 1, image: img("pen"), top: "e", pair: ["p – e – n", "pen"], vi: "bút mực", say: "pen." },
        { step: 2, image: img("pig"), top: "i", pair: ["p – i – g", "pig"], vi: "con heo", say: "pig." },
        { step: 2, image: img("fox"), top: "o", pair: ["f – o – x", "fox"], vi: "con cáo", say: "fox." },
        { step: 3, image: img("bus"), top: "u", pair: ["b – u – s", "bus"], vi: "xe buýt", say: "bus." },
        { step: 1, image: img("van"), ask: { q: "[plain:v] [ask:?] [plain:n]", a: "[plain:v|key:a|plain:n]" }, vi: "Âm nào ở giữa?", aVi: "xe tải nhỏ" },
        { step: 2, image: img("mop"), ask: { q: "[plain:m] [ask:?] [plain:p]", a: "[plain:m|key:o|plain:p]" }, vi: "Âm nào ở giữa?", aVi: "cây lau nhà" },
        { step: 3, image: img("bug"), ask: { q: "[plain:b] [ask:?] [plain:g]", a: "[plain:b|key:u|plain:g]" }, vi: "Âm nào ở giữa?", aVi: "con bọ" },
      ] },
      oops: { wrong: "I write with a pin.", right: "I write with a pen.", tip: "pen has the sound e, not i.", tipVi: "pen đọc âm e, không phải âm i." },
    },

    /* ---------- Lesson 5 · Reading: outdoor toys (page 28) ---------- */
    {
      id: "5", title: "The toy shop", titleVi: "Cửa hàng đồ chơi", sub: "Read about four outdoor toys and check the facts", subVi: "Đọc về bốn đồ chơi ngoài trời và kiểm tra thông tin",
      stop: img("toy-swing"), page: 28,
      words: [
        w("a bike", "xe đạp", "toy-bike", "This bike has big wheels.", "Xe đạp này có bánh to.", { tag: "move" }),
        w("a scooter", "xe trượt scooter", "toy-scooter", "This scooter is fast.", "Xe scooter này chạy nhanh.", { tag: "move" }),
        w("skates", "giày trượt patin", "toy-skates", "These skates have four wheels.", "Đôi giày này có bốn bánh.", { tag: "sport" }),
        w("a swing", "cái xích đu", "toy-swing", "There are two swings.", "Có hai cái xích đu.", { tag: "place" }),
        w("a wheel", "bánh xe", "wheel", "A bike has two wheels.", "Xe đạp có hai bánh.", { tag: "ask" }),
        w("a seat", "chỗ ngồi, yên xe", "seat", "The seat is blue.", "Yên xe màu xanh.", { tag: "sad" }),
      ],
      reading: { title: "Toys for outside", titleVi: "Đồ chơi ngoài trời", source: "New toy cards for this review. The class reading is on Student Book page 28.",
        how: "Tap a toy card to hear it.", howVi: "Chạm vào thẻ đồ chơi để nghe.",
        paras: [
          { image: img("toy-bike"), en: "Here is a red bike. It has two big wheels. You can ride it in the park or on the sand.", vi: "Đây là xe đạp đỏ. Nó có hai bánh to. Bạn có thể đạp trong công viên hoặc trên cát." },
          { image: img("toy-scooter"), en: "This green scooter is fast and fun. It has two small wheels. It is easy to ride.", vi: "Xe scooter xanh lá này nhanh và vui. Nó có hai bánh nhỏ. Rất dễ đi." },
          { image: img("toy-skates"), en: "These are new skates. Each skate has four wheels. They are good for new skaters.", vi: "Đây là đôi giày trượt mới. Mỗi chiếc có bốn bánh. Rất hợp cho người mới tập." },
          { image: img("toy-swing"), en: "This swing set is for your yard. It has two seats. Two children can play.", vi: "Bộ xích đu này để trong sân. Nó có hai chỗ ngồi. Hai bạn cùng chơi được." },
        ] },
      chart: { title: "Check the facts", titleVi: "Kiểm tra thông tin", cols: [["bike", "xe đạp", "toy-bike"], ["scooter", "scooter", "toy-scooter"], ["skates", "giày trượt", "toy-skates"], ["swing", "xích đu", "toy-swing"]],
        how: "Read the cards. Yes or no? Tap to check.", howVi: "Đọc các thẻ. Đúng hay sai? Chạm để xem.",
        rows: [
          ["It has wheels.", "Có bánh xe.", ["Yes", "Yes", "Yes", "No"]],
          ["It has big wheels.", "Có bánh to.", ["Yes", "No", "No", "No"]],
          ["It has small wheels.", "Có bánh nhỏ.", ["No", "Yes", "Yes", "No"]],
          ["It has two seats.", "Có hai chỗ ngồi.", ["No", "No", "No", "Yes"]],
          ["You can ride it.", "Có thể lái, đạp.", ["Yes", "Yes", "No", "No"]],
        ] },
      grammar: { title: "Talk about a toy", titleVi: "Nói về đồ chơi", steps: [
        { step: "Step 1 · It has", title: "What does it have?", titleVi: "Nó có gì?", formula: "It + has + two big wheels",
          en: "Say It has for one toy.", vi: "Một đồ chơi thì nói It has.", image: img("toy-bike"),
          examples: [["It has two big wheels.", "Nó có hai bánh to."]] },
        { step: "Step 2 · You can", title: "What can you do?", titleVi: "Bạn làm được gì?", formula: "You + can + ride it",
          en: "it is the toy.", vi: "it chỉ món đồ chơi.", image: img("toy-scooter"),
          examples: [["You can ride it.", "Bạn có thể đi nó."], ["It is easy to ride.", "Nó dễ đi."]] },
        { step: "Step 3 · There are", title: "How many?", titleVi: "Bao nhiêu?", formula: "There are + two + swings",
          en: "Two or more: There are.", vi: "Từ hai trở lên: There are.", image: img("toy-swing"),
          examples: [["There are two swings.", "Có hai cái xích đu."]] },
      ], slides: [
        { step: 1, image: img("toy-bike"), top: "It has", build: [["[who:It]", "nó"], ["[be:has]", "có"], ["[key:two big wheels].", "hai bánh to"]], vi: "Nó có hai bánh to." },
        { step: 2, image: img("toy-scooter"), top: "You can", line: "[who:You] [be:can] [key:ride it].", vi: "Bạn có thể đi nó." },
        { step: 3, image: img("toy-swing"), top: "Two!", line: "[plain:There] [be:are] [key:two swings].", vi: "Có hai cái xích đu." },
        { step: 1, image: img("toy-skates"), ask: { q: "[ask:How many] [plain:wheels on one skate]?", a: "[key:Four] [plain:wheels]." }, vi: "Một chiếc giày có mấy bánh?", aVi: "Bốn bánh." },
        { step: 2, image: img("toy-scooter"), ask: { q: "[ask:Can] [who:you] [key:ride] [plain:a scooter]?", a: "[plain:Yes,] [who:you] [be:can]." }, vi: "Bạn đi scooter được không?", aVi: "Được." },
      ] },
      oops: { wrong: "It have two wheels.", right: "It has two wheels.", tip: "With it, say has.", tipVi: "Với it, dùng has." },
    },

    /* ---------- Lesson 6 · Listen, speak and write: Where's the…? a / an (page 29) ---------- */
    {
      id: "6", title: "Find it!", titleVi: "Tìm xem nào!", sub: "Where’s the skateboard? And a or an", subVi: "Ván trượt ở đâu? Và a hay an",
      stop: img("skateboard-table"), page: 29,
      words: [
        w("a table", "cái bàn", "table", "The skateboard is in front of the table.", "Ván trượt ở phía trước cái bàn.", { tag: "place" }),
        w("a ball", "quả bóng", "ball-bed", "The ball is next to the bed.", "Quả bóng ở bên cạnh cái giường.", { tag: "move" }),
        w("an apple", "một quả táo", "apple", "This is an apple.", "Đây là một quả táo.", { tag: "sad" }),
        w("an orange bike", "một chiếc xe đạp màu cam", "orange-bike", "I have an orange bike.", "Tớ có một chiếc xe đạp màu cam.", { tag: "sport" }),
        w("an umbrella", "một cái ô", "umbrella", "She has an umbrella.", "Cô ấy có một cái ô.", { tag: "ask" }),
        w("a banana", "một quả chuối", "banana", "He has a banana.", "Cậu ấy có một quả chuối.", { tag: "sport" }),
      ],
      song: {
        title: "a or an?", titleVi: "a hay an?", source: "Words from Student Book page 29.",
        how: "Look at the first letter, then choose a or an.", howVi: "Nhìn chữ cái đầu tiên rồi chọn a hoặc an.", bank: ["a", "an"],
        lines: [
          { line: "This is ___ apple.", answer: "an", image: img("apple") },
          { line: "He has ___ banana.", answer: "a", image: img("banana") },
          { line: "She has ___ umbrella.", answer: "an", image: img("umbrella") },
          { line: "This is ___ skateboard.", answer: "a", image: img("skateboard-table") },
          { line: "I have ___ orange bike.", answer: "an", image: img("orange-bike") },
          { line: "It’s ___ blue swing.", answer: "a", image: img("toy-swing") },
        ],
      },
      grammar: { title: "Where’s the…? · a / an", titleVi: "… ở đâu? · a / an", steps: [
        { step: "Step 1 · One", title: "Where’s the…?", titleVi: "Một vật ở đâu?", formula: "Where’s + the skateboard? → It’s + in front of + the table",
          en: "One thing: Where’s? It’s…", vi: "Một vật: Where’s? It’s…", image: img("skateboard-table"),
          examples: [["Where’s the skateboard?", "Ván trượt ở đâu?"], ["It’s in front of the table.", "Nó ở phía trước cái bàn."]] },
        { step: "Step 2 · Two or more", title: "Where are the…?", titleVi: "Nhiều vật ở đâu?", formula: "Where are + the skates? → They’re + next to + the bed",
          en: "Two or more: Where are? They’re…", vi: "Nhiều vật: Where are? They’re…", image: img("skates-bed"),
          examples: [["Where are the skates?", "Đôi giày trượt đâu?"], ["They’re next to the bed.", "Chúng ở cạnh giường."]] },
        { step: "Step 3 · a or an", title: "an before a, e, i, o, u", titleVi: "an đứng trước a, e, i, o, u", formula: "an + apple → a + banana",
          en: "Use an before a vowel.", vi: "Dùng an trước nguyên âm a, e, i, o, u.", image: img("apple"),
          examples: [["an apple, an umbrella", "một quả táo, một cái ô"], ["a banana, a skateboard", "một quả chuối, một ván trượt"]] },
      ], slides: [
        { step: 1, image: img("skateboard-table"), top: "One", build: [["[who:It]", "nó"], ["[be:’s]", "ở"], ["[key:in front of]", "phía trước"], ["[plain:the table].", "cái bàn"]], vi: "Nó ở phía trước cái bàn." },
        { step: 2, image: img("skates-bed"), top: "Two", line: "[who:They] [be:’re] [key:next to] [plain:the bed].", vi: "Chúng ở cạnh giường." },
        { step: 3, image: img("apple"), top: "a, e, i, o, u", line: "[key:an] [plain:apple]", line2: "[key:a] [plain:banana]", vi: "một quả táo · một quả chuối" },
        { step: 3, image: img("orange-bike"), bad: "a orange bike", line: "[key:an] [plain:orange bike]", vi: "orange bắt đầu bằng o, nên dùng an." },
        { step: 1, image: img("skateboard-table"), ask: { q: "[ask:Where’s] [who:the skateboard]?", a: "[who:It] [be:’s] [key:in front of] [plain:the table]." }, vi: "Ván trượt ở đâu?", aVi: "Ở phía trước cái bàn." },
        { step: 2, image: img("skates-bed"), ask: { q: "[ask:Where are] [who:the skates]?", a: "[who:They] [be:’re] [key:next to] [plain:the bed]." }, vi: "Đôi giày trượt đâu?", aVi: "Ở cạnh giường." },
        { step: 3, image: img("umbrella"), ask: { q: "[ask:a / an] [plain:umbrella]", a: "[key:an] [plain:umbrella]" }, vi: "a hay an?", aVi: "một cái ô" },
      ] },
      quiz: {
        title: "Can you remember?", titleVi: "Em còn nhớ không?",
        items: [
          ["Who helps Tim ride a bike?", "Grandpa"],
          ["Can Rosy ride a horse?", "Yes, she can."],
          ["Can Billy ride a bike?", "No, he can’t."],
          ["Where’s the skateboard?", "It’s in front of the table."],
          ["a or an: ___ orange bike", "an orange bike"],
          ["Say a word with the sound u.", "bus"],
          ["How many wheels are on one skate?", "Four."],
          ["Can you skate?", "Yes, I can. / No, I can’t."],
        ],
      },
      oops: { wrong: "This is a apple.", right: "This is an apple.", tip: "apple starts with a, so say an.", tipVi: "apple bắt đầu bằng a nên dùng an." },
    },

    /* ---------- Extra · Starters sport words (Lesson 3 reminder) ---------- */
    {
      id: "7", extra: true, title: "Sports corner", titleVi: "Góc thể thao", sub: "Extra Starters words: four sports, hit and kick", subVi: "Từ mở rộng Starters: bốn môn thể thao, hit và kick",
      stop: img("badminton"),
      words: [
        w("badminton", "cầu lông", "badminton", "I can play badminton.", "Tớ biết chơi cầu lông.", { tag: "sport" }),
        w("baseball", "bóng chày", "baseball", "He can play baseball.", "Cậu ấy biết chơi bóng chày.", { tag: "sport" }),
        w("hockey", "khúc côn cầu", "hockey", "She can play hockey.", "Cô ấy biết chơi khúc côn cầu.", { tag: "sport" }),
        w("table tennis", "bóng bàn", "table-tennis", "They can play table tennis.", "Các bạn ấy biết chơi bóng bàn.", { tag: "sport" }),
        w("hit", "đánh, đập", "hit", "I can hit the ball.", "Tớ đánh trúng bóng được.", { tag: "move" }),
        w("kick", "đá", "kick", "I can kick the ball.", "Tớ đá bóng được.", { tag: "move" }),
      ],
      grammar: { title: "play, hit, kick", titleVi: "chơi, đánh, đá", steps: [
        { step: "Step 1 · play", title: "play + a sport", titleVi: "play + môn thể thao", formula: "I + can + play badminton",
          en: "Say play before a sport.", vi: "Trước tên môn thể thao dùng play.", image: img("badminton"),
          examples: [["I can play badminton.", "Tớ biết chơi cầu lông."], ["She can play hockey.", "Cô ấy biết chơi khúc côn cầu."]] },
        { step: "Step 2 · hit, kick", title: "hit or kick?", titleVi: "đánh hay đá?", formula: "I + can + kick the ball",
          en: "Kick with your foot. Hit with a bat or your hand.", vi: "kick là đá bằng chân. hit là đánh bằng gậy hoặc tay.", image: img("kick"),
          examples: [["I can kick the ball.", "Tớ đá bóng được."], ["I can hit the ball.", "Tớ đánh trúng bóng được."]] },
      ], slides: [
        { step: 1, image: img("badminton"), top: "play", build: [["[who:I]", "tớ"], ["[be:can]", "biết"], ["[key:play badminton].", "chơi cầu lông"]], vi: "Tớ biết chơi cầu lông." },
        { step: 2, images: [img("hit"), img("kick")], top: "hit · kick", line: "[key:hit]", line2: "[key:kick]", vi: "đánh · đá" },
        { step: 1, image: img("table-tennis"), ask: { q: "[ask:Can] [who:you] [key:play table tennis]?", a: "[plain:Yes,] [who:I] [be:can]." }, vi: "Bạn biết chơi bóng bàn không?", aVi: "Có." },
        { step: 2, image: img("kick"), ask: { q: "[ask:Can] [who:you] [key:kick] [plain:the ball]?", a: "[plain:Yes,] [who:I] [be:can]." }, vi: "Bạn đá bóng được không?", aVi: "Được." },
      ] },
      oops: { wrong: "I can badminton.", right: "I can play badminton.", tip: "Don’t forget play.", tipVi: "Đừng quên play." },
    },
  ];

  const collectIds = [["1", 0], ["1", 1], ["1", 3], ["1", 4], ["3", 0], ["3", 3], ["4", 0], ["4", 7], ["5", 1], ["5", 3], ["6", 4], ["7", 0]];
  const L = (id) => lessons.find((x) => x.id === id);

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this activity?", answer: "ride a horse", options: ["ride a horse", "ride a bike", "skate"], image: "assets/img/ride-a-horse.webp", hint: "Look at the animal." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this activity?", answer: "skateboard", options: ["skateboard", "skate", "play soccer"], image: "assets/img/skateboard.webp", hint: "One long board." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this activity?", answer: "play tennis", options: ["play tennis", "play soccer", "ride a bike"], image: "assets/img/play-tennis.webp", hint: "Look at the racket." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What can’t Tim do?", passage: "Tim: Look, Grandpa! I can skate. I can skateboard, too. Tim: But I can’t ride a bike.", answer: "ride a bike", options: ["ride a bike", "skate", "skateboard"], hint: "But I can’t …" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Who helps Tim?", passage: "Tim: Can you help me, please? Grandpa: Yes, I can. Put on your helmet. Let’s go!", answer: "Grandpa", options: ["Grandpa", "Rosy", "Billy"], hint: "Read who says “Yes, I can”." },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: Tim is scared on the bike.", passage: "Tim: Oh! I’m scared. Grandpa: Be brave. I can hold your bike.", answer: "True", image: "assets/img/story-3.webp", hint: "He says, “I’m scared.”" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: At the end, Tim can ride a bike.", passage: "Grandpa: Look! You can ride a bike now! Tim: Wow! I can! Thank you, Grandpa!", answer: "True", image: "assets/img/story-6.webp", hint: "Look at the last picture." },
    { id: "l1-08", lesson: "1", mode: "blank", prompt: "I can ___ a bike.", answer: "ride", accept: ["ride"], image: "assets/img/ride-a-bike.webp", hint: "r _ d e" },
    { id: "l1-09", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "I can play soccer.", words: ["I", "can", "play", "soccer."], image: "assets/img/play-soccer.webp", hint: "Start with I." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Can Tim ride a bike now?", passage: "Grandpa: Look! You can ride a bike now! Tim: Wow! I can! Thank you, Grandpa!", answer: "Yes, he can.", options: ["Yes, he can.", "No, he can’t.", "Yes, she can."], hint: "Read what Grandpa says." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "She ___ play tennis.", answer: "can", options: ["can", "cans", "is"], image: "assets/img/play-tennis.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "___ he skateboard?", answer: "Can", options: ["Can", "Is", "Does"], image: "assets/img/skateboard.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Can Billy ride a horse?", passage: "Billy can play soccer. He can’t ride a horse and he can’t ride a bike.", answer: "No, he can’t.", options: ["No, he can’t.", "No, she can’t.", "Yes, he can."], image: "assets/img/billy.webp", hint: "Billy is a boy." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Can Rosy ride a horse?", passage: "Rosy can ride a horse. She can skate and she can play tennis, too.", answer: "Yes, she can.", options: ["Yes, she can.", "No, she can’t.", "Yes, he can."], image: "assets/img/rosy.webp", hint: "Rosy is a girl." },
    { id: "l2-06", lesson: "2", mode: "tf", prompt: "True or False: Billy can ride a bike.", passage: "Billy can play soccer. He can’t ride a horse and he can’t ride a bike.", answer: "False", image: "assets/img/billy.webp", hint: "Find the word bike." },
    { id: "l2-07", lesson: "2", mode: "tf", prompt: "True or False: Rosy can skate.", passage: "Rosy can ride a horse. She can skate and she can play tennis, too.", answer: "True", image: "assets/img/rosy.webp", hint: "Find the word skate." },
    { id: "l2-08", lesson: "2", mode: "blank", prompt: "Can he ride a bike? No, he ___.", answer: "can’t", accept: ["can’t", "can't", "cannot"], image: "assets/img/cant-ride.webp", hint: "The answer is no." },
    { id: "l2-09", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Can she play tennis?", words: ["Can", "she", "play", "tennis?"], image: "assets/img/play-tennis.webp", hint: "Start with Can." },
    { id: "l2-10", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "He can’t ride a horse.", words: ["He", "can’t", "ride", "a", "horse."], image: "assets/img/ride-a-horse.webp", hint: "Start with He." },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "Where’s Teddy?", answer: "behind the door", options: ["behind the door", "in front of the door", "between the chairs"], image: "assets/img/behind.webp", hint: "He is at the back." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Where’s Teddy?", answer: "in front of the sofa", options: ["in front of the sofa", "behind the sofa", "next to the box"], image: "assets/img/in-front-of.webp", hint: "He is at the front." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "Where’s Teddy?", answer: "next to the toy box", options: ["next to the toy box", "behind the toy box", "between the chairs"], image: "assets/img/next-to.webp", hint: "He is at the side." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Teddy is ___ the two chairs.", answer: "between", options: ["between", "behind", "next"], image: "assets/img/between.webp", hint: "In the middle." },
    { id: "l3-05", lesson: "3", mode: "tf", prompt: "True or False: Teddy is behind the sofa.", answer: "False", image: "assets/img/in-front-of.webp", hint: "Look: front or back?" },
    { id: "l3-06", lesson: "3", mode: "tf", prompt: "True or False: Teddy is between the chairs.", answer: "True", image: "assets/img/between.webp", hint: "One chair here, one chair there." },
    { id: "l3-07", lesson: "3", mode: "blank", prompt: "Teddy is next ___ the box.", answer: "to", accept: ["to"], image: "assets/img/next-to.webp", hint: "next _" },
    { id: "l3-08", lesson: "3", mode: "blank", prompt: "Teddy is in front ___ the sofa.", answer: "of", accept: ["of"], image: "assets/img/in-front-of.webp", hint: "in front _ _" },
    { id: "l3-09", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Where is my teddy bear?", words: ["Where", "is", "my", "teddy", "bear?"], image: "assets/img/teddy.webp", hint: "Start with Where." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "cat", options: ["cat", "van", "bus"], image: "assets/img/cat.webp", hint: "It says meow." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "pen", options: ["pen", "pig", "mop"], image: "assets/img/pen.webp", hint: "You write with it." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word has the sound o?", answer: "fox", options: ["fox", "fig", "bug"], hint: "Say each word slowly." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has the sound i?", answer: "pig", options: ["pig", "bed", "bus"], hint: "Say each word slowly." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Which word has the sound u?", answer: "bug", options: ["bug", "bed", "cat"], hint: "Like in bus." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which two words have the same middle sound?", answer: "bed and pen", options: ["bed and pen", "bed and pig", "pen and bus"], hint: "b-e-d" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word has the same middle sound as van?", answer: "cat", options: ["cat", "fox", "fig"], image: "assets/img/van.webp", hint: "v-a-n" },
    { id: "l4-08", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "mop", accept: ["mop"], image: "assets/img/mop.webp", hint: "m _ p" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "bus", accept: ["bus"], image: "assets/img/bus.webp", hint: "b _ s" },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "fig", accept: ["fig"], image: "assets/img/fig.webp", hint: "f _ g" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Which toy has two big wheels?", passage: "Here is a red bike. It has two big wheels. You can ride it in the park or on the sand. This green scooter is fast and fun. It has two small wheels. It is easy to ride.", answer: "the bike", options: ["the bike", "the scooter", "the swing"], hint: "Find the words big wheels." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Which toy is green, fast and fun?", passage: "Here is a red bike. It has two big wheels. You can ride it in the park or on the sand. This green scooter is fast and fun. It has two small wheels. It is easy to ride. These are new skates. Each skate has four wheels. They are good for new skaters.", answer: "the scooter", options: ["the scooter", "the bike", "the skates"], hint: "Find the word green." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "How many wheels does one skate have?", passage: "These are new skates. Each skate has four wheels. They are good for new skaters.", answer: "four", options: ["four", "two", "three"], image: "assets/img/toy-skates.webp", hint: "Read card 3." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "How many children can play on the swing set?", passage: "This swing set is for your yard. It has two seats. Two children can play.", answer: "two", options: ["two", "one", "four"], hint: "Read the last sentence." },
    { id: "l5-05", lesson: "5", mode: "tf", prompt: "True or False: You can ride the bike on the sand.", passage: "Here is a red bike. It has two big wheels. You can ride it in the park or on the sand.", answer: "True", image: "assets/img/toy-bike.webp", hint: "Read card 1." },
    { id: "l5-06", lesson: "5", mode: "tf", prompt: "True or False: The scooter has big wheels.", passage: "This green scooter is fast and fun. It has two small wheels. It is easy to ride.", answer: "False", image: "assets/img/toy-scooter.webp", hint: "Read card 2." },
    { id: "l5-07", lesson: "5", mode: "tf", prompt: "True or False: The swing set is for the yard.", passage: "This swing set is for your yard. It has two seats. Two children can play.", answer: "True", image: "assets/img/toy-swing.webp", hint: "Read the first sentence." },
    { id: "l5-08", lesson: "5", mode: "blank", prompt: "Look at my scooter! It ___ two wheels.", answer: "has", image: "assets/img/toy-scooter.webp", hint: "Look at “it”.", accept: ["has"] },
    { id: "l5-09", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "You can ride it.", words: ["You", "can", "ride", "it."], image: "assets/img/toy-bike.webp", hint: "Start with You." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Where’s the skateboard?", answer: "in front of the table", options: ["in front of the table", "behind the table", "on the bed"], image: "assets/img/skateboard-table.webp", hint: "Look: front or back?" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Where’s the ball?", answer: "next to the bed", options: ["next to the bed", "behind the bed", "between the chairs"], image: "assets/img/ball-bed.webp", hint: "Look at its side." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Where are the skates? ___ next to the bed.", answer: "They’re", options: ["They’re", "It’s", "He’s"], image: "assets/img/skates-bed.webp", hint: "Two skates." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "This is ___ apple.", answer: "an", options: ["an", "a", "the two"], image: "assets/img/apple.webp", hint: "apple starts with a." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "She has ___ umbrella.", answer: "an", options: ["an", "a", "are"], image: "assets/img/umbrella.webp", hint: "umbrella starts with u." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "He has ___ banana.", answer: "a", options: ["a", "an", "are"], image: "assets/img/banana.webp", hint: "banana starts with b." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "This is ___ orange bike.", answer: "an", options: ["an", "a", "two"], image: "assets/img/orange-bike.webp", hint: "orange starts with o." },
    { id: "l6-08", lesson: "6", mode: "blank", prompt: "___ is the skateboard? It’s in front of the table.", answer: "Where", image: "assets/img/skateboard-table.webp", accept: ["Where"] },
    { id: "l6-09", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "The ball is next to the bed.", words: ["The", "ball", "is", "next", "to", "the", "bed."], image: "assets/img/ball-bed.webp", hint: "Start with The ball." },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "What sport is this?", answer: "badminton", options: ["badminton", "baseball", "hockey"], image: "assets/img/badminton.webp", hint: "A shuttlecock." },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "What sport is this?", answer: "baseball", options: ["baseball", "badminton", "table tennis"], image: "assets/img/baseball.webp", hint: "A bat and a ball." },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "What sport is this?", answer: "hockey", options: ["hockey", "baseball", "soccer"], image: "assets/img/hockey.webp", hint: "A long curved stick." },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "I can ___ the ball with my foot.", answer: "kick", options: ["kick", "hit", "ride"], image: "assets/img/kick.webp", hint: "Use your foot." },
    { id: "l7-05", lesson: "7", mode: "tf", prompt: "True or False: We play table tennis on a table.", answer: "True", image: "assets/img/table-tennis.webp", hint: "Look at the picture." },
    { id: "l7-06", lesson: "7", mode: "blank", prompt: "I can ___ badminton.", answer: "play", accept: ["play"], image: "assets/img/badminton.webp", hint: "p _ a _" },
    { id: "l7-07", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "She can play hockey.", words: ["She", "can", "play", "hockey."], image: "assets/img/hockey.webp", hint: "Start with She." },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Can a fish ride a bike?", answer: "No, it can’t.", options: ["No, it can’t.", "Yes, it can.", "No, they aren’t."], hint: "Think!" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which word is a place word?", answer: "between", options: ["between", "skate", "bus"], hint: "Lesson 3." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "I ___ ride a horse, but I can ride a bike.", answer: "can’t", options: ["can’t", "can", "am"], image: "assets/img/ride-a-horse.webp", hint: "but: the first part is no." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "Grandpa says, “Try again.” What does he want?", passage: "Tim: I can’t do it. I can’t ride a bike. Grandpa: Try again. You can do it!", answer: "Tim rides the bike again.", options: ["Tim rides the bike again.", "Tim goes home.", "Tim plays tennis."], image: "assets/img/story-4.webp", hint: "You can do it!" },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "Which one can you ride?", answer: "a scooter", options: ["a scooter", "an apple", "a banana"], image: "assets/img/toy-scooter.webp", hint: "It has wheels." },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Can you help me, please?", words: ["Can", "you", "help", "me,", "please?"], image: "assets/img/story-2.webp", hint: "Start with Can." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit3-dino-bike-park", title: "Dino Bike Park", titleWords: ["Dino", "Bike", "Park"], course: "Family and Friends 2 · Unit 3", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a dinosaur park with a bike path: the child rides from stop to stop with a baby dinosaur, one stop per lesson",
      navigation: "a bike path across the top with one round wheel badge per lesson that fills as its words are heard",
      signature: "word stickers, road-sign grammar, and a big review where each right answer moves the bike to the next flag until the finish line",
      fonts: ["Baloo 2", "Lexend", "Patrick Hand"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["bike path", "wheels", "park signs", "flags", "dinosaur footprints"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A dinosaur park where Tim rides a red bike beside a friendly baby dinosaur, with Rosy, Billy and Grandpa",
      line: "Ride through Dino Park, stop at each sign and get to the finish line.", lineVi: "Đạp xe qua công viên khủng long, ghé từng biển báo và về đích nào.", start: "Go to stop 1", focus: "50% 55%" },
    guide: { name: "Tim", image: img("tim"), alt: "Tim with his helmet, next to a friendly baby dinosaur",
      hello: "Hi, I’m Tim! I can ride a bike now. Ride with me and Dino to the finish line!", helloVi: "Chào, mình là Tim! Giờ mình biết đi xe đạp rồi. Cùng mình và Dino đạp về đích nhé!" },
    lessons,
    final: {
      intro: "There are twelve flags on the path. Answer a question to ride to the next flag.",
      introVi: "Trên đường có mười hai lá cờ. Trả lời đúng để đạp đến lá cờ tiếp theo.",
      summary: [
        { lesson: "Out to play", lessonVi: "Ra ngoài chơi", cue: "What can you do?", cueVi: "Bạn làm được gì?", reply: "I can ride a bike.", replyVi: "Tớ biết đi xe đạp.", key: "I can · I can’t", keyVi: "biết · không biết" },
        { lesson: "Can he? Can she?", lessonVi: "Bạn ấy có biết không?", cue: "Can she play tennis?", cueVi: "Cô ấy biết chơi quần vợt không?", reply: "Yes, she can.", replyVi: "Có.", key: "Can he …? No, he can’t.", keyVi: "can không thêm -s" },
        { lesson: "Where is Teddy?", lessonVi: "Gấu bông ở đâu?", cue: "Where’s Teddy?", cueVi: "Gấu bông đâu?", reply: "He’s behind the door.", replyVi: "Ở phía sau cánh cửa.", key: "behind · in front of · next to · between", keyVi: "sau · trước · bên cạnh · giữa" },
        { lesson: "Middle sounds", lessonVi: "Âm ở giữa", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a pig.", replyVi: "Đó là con heo.", key: "a e i o u", keyVi: "năm nguyên âm" },
        { lesson: "The toy shop", lessonVi: "Cửa hàng đồ chơi", cue: "Tell me about the bike.", cueVi: "Kể về chiếc xe đạp đi.", reply: "It has two big wheels.", replyVi: "Nó có hai bánh to.", key: "It has · You can", keyVi: "Nó có · Bạn có thể" },
        { lesson: "Find it!", lessonVi: "Tìm xem nào!", cue: "Where are the skates?", cueVi: "Đôi giày trượt đâu?", reply: "They’re next to the bed.", replyVi: "Chúng ở cạnh giường.", key: "an apple · a banana", keyVi: "an trước nguyên âm" },
        { lesson: "Sports corner", lessonVi: "Góc thể thao", cue: "Can you play badminton?", cueVi: "Bạn chơi cầu lông được không?", reply: "Yes, I can.", replyVi: "Được.", key: "play + sport · hit · kick", keyVi: "play + môn thể thao" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "flag",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} flags", boardVi: "Đã qua {n}/{total} lá cờ",
      got: "You got a flag: {word}!", gotVi: "Đã qua một lá cờ: {vi}!",
      all: "You are at the finish line! Hooray!", allVi: "Về đích rồi! Hoan hô!",
      some: "Keep riding!", someVi: "Đạp tiếp nào!",
      again: "Ride again", againVi: "Đạp lại từ đầu",
      how: "Answer the question. A right answer moves the bike.",
      finish: "What a great ride!", cheerAll: "Champion rider!", cheerSome: "Good riding!",
    },
    questions: QUESTIONS,
  };
})();
