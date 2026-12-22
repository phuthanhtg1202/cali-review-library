/* The Runaway Ball, Family and Friends 1 (Cali Book 1) Unit 5 “Where’s the ball?” (Student Book pages 40–45).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/feltbook.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 5): at the park (seesaw, slide, goal, swing, tree);
   Where’s the …? It’s in / on / under the …; the song “At the park!” (pool, armbands, ice cream, frisbee, jungle gym); initial
   q, r, s, t, u (queen, rabbit, sofa, tiger, umbrella); a park picture puzzle with written location clues; finding things from
   spoken clues, asking where a toy is, capital letters for people’s names; Workbook writing “The park”.
   The Student Book pages were not available as text, so the story, the chant, the reading, the listening and the writing frame
   on this page are our own short texts built from those words. The book’s song is named by its title only (its words are in
   the Student Book); no audio track numbers are given. */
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

  /* a felt park: night-dark pine green, rose-pink felt, the theme's grass green, sunny mustard felt and Pip's red ball on oatmeal felt */
  const colors = { deep: "#061a11", accent1: "#f4a6b8", accent2: "#198454", accent3: "#f7c948", accent4: "#cf3a1e", paper: "#f6efe0", ink: "#1d2b24" };

  const story = {
    title: "Where’s my ball?", titleVi: "Bóng của mình đâu rồi?", right: ["Pip", "Tim"],
    panels: [
      { image: img("story-1"), alt: "Rosy, Tim, Billy and Pip the felt puppy arrive at the park; Tim kicks Pip’s red ball and it flies away high", lines: [
        ["Billy", "Look! A slide and a swing!", "Nhìn kìa! Cầu trượt và xích đu!"],
        ["Tim", "Pip, get the ball!", "Pip ơi, bắt bóng nào!"]] },
      { image: img("story-2"), alt: "Pip looks around, sad; Rosy looks up at the slide", lines: [
        ["Pip", "Woof! Where’s my ball?", "Gâu! Bóng của mình đâu rồi?"],
        ["Rosy", "Is it on the slide?", "Có phải nó ở trên cầu trượt không?"],
        ["Tim", "No, it isn’t.", "Không, không phải."]] },
      { image: img("story-3"), alt: "Billy looks under the seesaw and Rosy looks in the goal; no ball", lines: [
        ["Billy", "Is it under the seesaw?", "Có phải nó ở dưới bập bênh không?"],
        ["Rosy", "No, it isn’t. Is it in the goal?", "Không phải. Có phải nó ở trong khung thành không?"],
        ["Tim", "No, it isn’t.", "Không, không phải."]] },
      { image: img("story-4"), alt: "Rosy points up: the red ball is in the tree; Tim reaches up and gets it; Pip jumps for joy", lines: [
        ["Rosy", "Look! It’s in the tree!", "Nhìn kìa! Nó ở trên cây!"],
        ["Pip", "Woof! Thank you, Tim!", "Gâu! Cảm ơn anh Tim!"]] },
    ],
  };

  /* the hide-the-ball board (Lesson 2): place, its Vietnamese, its picture */
  const PLACES = [["box", "cái hộp", "box"], ["bag", "cái túi", "bag"], ["hat", "cái mũ", "hat"]];
  const PREPS = [["in", "trong"], ["on", "trên"], ["under", "dưới"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 40) ---------- */
    {
      id: "1", title: "Where’s my ball?", titleVi: "Bóng của mình đâu rồi?", sub: "Pip’s red ball runs away at the park.", subVi: "Quả bóng đỏ của Pip lăn mất ở công viên.",
      stop: img("story-2"), page: 40, cols: 3,
      words: [
        w("seesaw", "cái bập bênh", "seesaw", "Billy is on the seesaw.", "Billy đang ngồi trên bập bênh.", { zoom: [30, 55, 2.3] }),
        w("slide", "cầu trượt", "slide", "Is it on the slide?", "Có phải nó ở trên cầu trượt không?", { zoom: [62, 40, 2.2] }),
        w("goal", "khung thành", "goal", "Is it in the goal?", "Có phải nó ở trong khung thành không?", { zoom: [50, 35, 2.4] }),
        w("swing", "xích đu", "swing", "Look! A swing!", "Nhìn kìa! Một cái xích đu!", { zoom: [50, 62, 2.4] }),
        w("tree", "cái cây", "tree", "It’s in the tree!", "Nó ở trên cây!", { zoom: [48, 30, 2.2] }),
        w("ball", "quả bóng", "ball", "Where’s my ball?", "Bóng của mình đâu rồi?", { zoom: [50, 50, 2.6] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Where’s my ball?", titleVi: "Bóng của mình đâu rồi?", formula: "Where’s + my + thing?",
          arrows: [["Where is", "Where’s", "Viết ngắn: Where is → Where’s."], ["thing", "my ball", "Đồ của mình: my + đồ vật."]],
          en: "Ask where your thing is.", vi: "Hỏi đồ của em ở đâu.", image: img("story-2"),
          examples: [["Woof! Where’s my ball?", "Gâu! Bóng của mình đâu rồi?"]] },
        { step: "Step 2 · Guess · Đoán", title: "Is it on the slide? No, it isn’t.", titleVi: "Nó ở trên cầu trượt à? Không phải.", formula: "Is it + on + the + place? → No, it isn’t.",
          arrows: [["It is on the slide.", "Is it on the slide?", "Muốn hỏi thì đưa Is lên trước it."], ["place", "the slide", "Thêm the trước chỗ."], ["is not", "isn’t", "isn’t là viết tắt của is not."]],
          en: "Guess a place. Say No, it isn’t.", vi: "Đoán một chỗ. Sai thì nói No, it isn’t.", image: img("story-3"),
          examples: [["Is it on the slide?", "Có phải nó ở trên cầu trượt không?"], ["Is it under the seesaw?", "Có phải nó ở dưới bập bênh không?"], ["No, it isn’t.", "Không, không phải."]] },
        { step: "Step 3 · Found it · Tìm thấy", title: "Look! It’s in the tree!", titleVi: "Nhìn kìa! Nó ở trên cây!", formula: "Look! + It’s + in + the + place!",
          arrows: [["It is", "It’s", "Viết ngắn: It is → It’s."], ["place", "the tree", "Chỗ tìm thấy: the + chỗ."], ["It’s in the tree!", "Thank you!", "Được giúp thì nói cảm ơn."]],
          en: "Say Look! when you find it.", vi: "Tìm thấy thì nói Look!", image: img("story-4"),
          examples: [["Look! It’s in the tree!", "Nhìn kìa! Nó ở trên cây!"], ["Woof! Thank you, Tim!", "Gâu! Cảm ơn anh Tim!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:my]", "của mình"], ["[key:ball]?", "quả bóng"]], vi: "Bóng của mình đâu rồi?" },
        { step: 1, pair: ["Where’s", "Where is"], vi: "Where’s là cách viết ngắn của Where is.", say: "Where’s. Where is." },
        { step: 2, image: img("slide"), top: "Guess", build: [["[be:Is]", "có phải"], ["[who:it]", "nó"], ["[key:on]", "ở trên"], ["[plain:the slide]?", "cầu trượt"]], vi: "Có phải nó ở trên cầu trượt không?" },
        { step: 2, image: img("story-3"), top: "No!", line: "[plain:No,] [who:it] [be:isn’t].", vi: "Không, không phải." },
        { step: 2, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 3, image: img("story-4"), top: "Found it!", build: [["[plain:Look!]", "nhìn kìa"], ["[who:It|be:’s]", "nó ở"], ["[key:in]", "trong"], ["[plain:the tree]!", "cái cây"]], vi: "Nhìn kìa! Nó ở trên cây!" },
        { step: 2, image: img("seesaw"), ask: { q: "[be:Is] [who:it] [key:under] [plain:the seesaw]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Có phải nó ở dưới bập bênh không?", aVi: "Không, không phải." },
        { step: 3, image: img("tree"), ask: { q: "[ask:Where’s] [who:my] [key:ball]?", a: "[plain:Look!] [who:It|be:’s] [key:in] [plain:the tree]!" }, vi: "Bóng của mình đâu rồi?", aVi: "Nhìn kìa! Nó ở trên cây!" },
      ] },
      story,
      oops: { wrong: "Where my ball?", right: "Where’s my ball?", tip: "Say Where’s: Where is.", tipVi: "Phải có ’s (is): Where’s my ball?" },
    },

    /* ---------- Lesson 2 · Grammar (page 41) ---------- */
    {
      id: "2", title: "In, on, under", titleVi: "Trong, trên, dưới", sub: "Hide the ball. Ask and say where it is.", subVi: "Giấu quả bóng. Hỏi và nói nó ở đâu.",
      stop: img("under"), page: 41, cols: 3,
      words: [
        w("in", "ở trong", "in", "It’s in the box.", "Nó ở trong hộp.", { zoom: [50, 45, 2.2] }),
        w("on", "ở trên", "on", "It’s on the box.", "Nó ở trên hộp.", { zoom: [50, 30, 2.2] }),
        w("under", "ở dưới", "under", "It’s under the box.", "Nó ở dưới hộp.", { zoom: [50, 72, 2.2] }),
        w("box", "cái hộp", "box", "It’s in the box.", "Nó ở trong hộp.", { zoom: [50, 50, 2.0] }),
        w("bag", "cái túi", "bag", "It’s in the bag.", "Nó ở trong túi.", { zoom: [50, 45, 2.2] }),
        w("hat", "cái mũ", "hat", "It’s under the hat.", "Nó ở dưới cái mũ.", { zoom: [50, 40, 2.3] }),
      ],
      grammar: { title: "Where’s the ball? It’s in / on / under …", titleVi: "Quả bóng ở đâu? Nó ở trong / trên / dưới …", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Where’s the ball?", titleVi: "Quả bóng ở đâu?", formula: "Where’s + the + thing?",
          arrows: [["Where is", "Where’s", "Viết ngắn: Where’s."], ["thing", "the ball", "Hỏi về một đồ vật: the + đồ vật."]],
          en: "Ask Where’s the …?", vi: "Hỏi đồ vật ở đâu: Where’s the …?", image: img("hide"),
          examples: [["Where’s the ball?", "Quả bóng ở đâu?"], ["Where’s the hat?", "Cái mũ ở đâu?"]] },
        { step: "Step 2 · in, on, under · Vị trí", title: "in · on · under", titleVi: "trong · trên · dưới", formula: "in / on / under + the + place",
          arrows: [["in", "in the box", "in: ở bên trong."], ["on", "on the box", "on: ở bên trên, chạm vào mặt trên."], ["under", "under the box", "under: ở bên dưới."]],
          en: "Three little words show the place.", vi: "Ba từ nhỏ cho biết vị trí.", images: [img("in"), img("on"), img("under")],
          examples: [["in the box", "ở trong hộp"], ["on the box", "ở trên hộp"], ["under the box", "ở dưới hộp"]] },
        { step: "Step 3 · Answer · Trả lời", title: "It’s under the hat.", titleVi: "Nó ở dưới cái mũ.", formula: "Where’s the + thing? → It’s + in / on / under + the + place.",
          arrows: [["the ball", "It", "Không nhắc lại the ball: dùng It."], ["It is", "It’s", "Viết ngắn: It’s."], ["It’s in box.", "It’s in the box.", "Nhớ thêm the trước chỗ."]], fix: [2],
          en: "Answer with It’s and the place.", vi: "Trả lời bằng It’s và vị trí.", image: img("hat"),
          examples: [["Where’s the ball? It’s under the hat.", "Quả bóng ở đâu? Nó ở dưới cái mũ."], ["It’s in the bag.", "Nó ở trong túi."]] },
      ], slides: [
        { step: 1, image: img("hide"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:the ball]?", "quả bóng"]], vi: "Quả bóng ở đâu?" },
        { step: 2, image: img("in"), top: "in", line: "[key:in] [plain:the box]", vi: "ở trong hộp" },
        { step: 2, image: img("on"), top: "on", line: "[key:on] [plain:the box]", vi: "ở trên hộp" },
        { step: 2, image: img("under"), top: "under", line: "[key:under] [plain:the box]", vi: "ở dưới hộp" },
        { step: 3, image: img("hat"), top: "Answer", build: [["[who:It|be:’s]", "nó ở"], ["[key:under]", "dưới"], ["[plain:the hat].", "cái mũ"]], vi: "Nó ở dưới cái mũ." },
        { step: 3, pair: ["It’s", "It is"], vi: "It’s là cách viết ngắn của It is.", say: "It’s. It is." },
        { step: 3, bad: "It’s in box.", line: "[who:It|be:’s] [key:in] [plain:the box].", vi: "Nhớ thêm the: in the box." },
        { step: 2, image: img("bag"), ask: { q: "[ask:Where’s] [who:the ball]?", a: "[who:It|be:’s] [key:in] [plain:the bag]." }, vi: "Quả bóng ở đâu?", aVi: "Nó ở trong túi." },
        { step: 3, image: img("on"), ask: { q: "[ask:Where’s] [who:the ball]?", a: "[who:It|be:’s] [key:on] [plain:the box]." }, vi: "Quả bóng ở đâu?", aVi: "Nó ở trên hộp." },
      ] },
      builder: {
        how: "Pick a place and in, on or under. The red ball moves. Tap the lines to hear them.", howVi: "Chọn một chỗ và in, on hoặc under. Quả bóng đỏ sẽ di chuyển. Chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a place", labelVi: "Chọn chỗ", options: PLACES.map(([label, , pic]) => ({ label, image: img(pic) })) },
          { label: "Where is the ball?", labelVi: "Quả bóng ở đâu?", options: PREPS.map(([label]) => ({ label })) },
        ],
        rows: PLACES.flatMap(([place, pv, pic], i) => PREPS.map(([prep, prv], j) => ({
          pick: [i, j], q: "[ask:Where’s] [who:the ball]?", qVi: "Quả bóng ở đâu?",
          a: `[who:It|be:’s] [key:${prep}] [plain:the ${place}].`, aVi: `Nó ở ${prv} ${pv.replace(/^cái /, "")}.`, image: img(pic), tag: prep }))),
        legend: [["ask", "Where’s"], ["who", "the ball / It"], ["be", "’s (is)"], ["key", "in / on / under"], ["plain", "the place"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "It’s in box.", right: "It’s in the box.", tip: "Put the before the place.", tipVi: "Thêm the trước chỗ: in the box." },
    },

    /* ---------- Lesson 3 · Song and words (page 42) ---------- */
    {
      id: "3", title: "At the park!", titleVi: "Ở công viên!", sub: "More things at the park, and a song to sing.", subVi: "Thêm đồ vật ở công viên, và một bài hát.",
      stop: img("song"), page: 42, cols: 3,
      words: [
        w("pool", "bể bơi", "pool", "Is it in the pool?", "Có phải nó ở trong bể bơi không?"),
        w("armbands", "phao tay", "armbands", "Put on your armbands!", "Đeo phao tay vào nhé!"),
        w("ice cream", "kem", "ice-cream", "Look! An ice cream!", "Nhìn kìa! Một cây kem!"),
        w("frisbee", "đĩa ném", "frisbee", "Where’s the frisbee?", "Cái đĩa ném ở đâu?"),
        w("jungle gym", "khung leo trèo", "jungle-gym", "It’s on the jungle gym.", "Nó ở trên khung leo trèo."),
      ],
      song: {
        title: "At the park!", titleVi: "Ở công viên!", page: 42, image: img("song"),
        listenFor: ["pool", "armbands", "ice cream", "frisbee", "jungle gym"],
        note: "Sing the song with the Student Book, page 42. Tap each park word when you hear it.", noteVi: "Hát bài hát theo Sách học sinh trang 42. Chạm vào từng từ khi em nghe thấy.",
        source: "The song’s words and music are in the Student Book; this page only names the song and its park words.",
      },
      grammar: { title: "Where’s the frisbee? Is it in the pool?", titleVi: "Đĩa ném ở đâu? Nó ở trong bể bơi à?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Where’s the frisbee? It’s on the jungle gym.", titleVi: "Đĩa ném ở đâu? Nó ở trên khung leo trèo.", formula: "Where’s the + thing? → It’s + in / on / under + the + place.",
          arrows: [["the frisbee", "It", "Trả lời: dùng It thay cho the frisbee."], ["place", "the jungle gym", "Chỗ ở công viên: the + chỗ."]],
          en: "Ask about things at the park.", vi: "Hỏi về đồ vật ở công viên.", image: img("frisbee"),
          examples: [["Where’s the frisbee? It’s on the jungle gym.", "Đĩa ném ở đâu? Nó ở trên khung leo trèo."], ["Where’s the ice cream? It’s on the seesaw.", "Cây kem ở đâu? Nó ở trên bập bênh."]] },
        { step: "Step 2 · Yes or no · Có hay không", title: "Is it in the pool? Yes, it is.", titleVi: "Nó ở trong bể bơi à? Đúng vậy.", formula: "Is it + in / on / under + the + place? → Yes, it is. / No, it isn’t.",
          arrows: [["It’s in the pool.", "Is it in the pool?", "Hỏi có/không: đưa Is lên trước it."], ["Yes, it’s.", "Yes, it is.", "Trả lời Yes thì không viết tắt it’s."], ["is not", "isn’t", "No, it isn’t = No, it is not."]], fix: [1],
          en: "Guess, then answer Yes, it is or No, it isn’t.", vi: "Đoán, rồi trả lời Yes, it is hoặc No, it isn’t.", images: [img("pool"), img("jungle-gym")],
          examples: [["Is it in the pool? Yes, it is.", "Nó ở trong bể bơi à? Đúng vậy."], ["Is it under the jungle gym? No, it isn’t.", "Nó ở dưới khung leo trèo à? Không phải."]] },
      ], slides: [
        { step: 1, image: img("frisbee"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:the frisbee]?", "cái đĩa ném"]], vi: "Cái đĩa ném ở đâu?" },
        { step: 1, image: img("jungle-gym"), top: "Answer", build: [["[who:It|be:’s]", "nó ở"], ["[key:on]", "trên"], ["[plain:the jungle gym].", "khung leo trèo"]], vi: "Nó ở trên khung leo trèo." },
        { step: 2, image: img("pool"), top: "Guess", build: [["[be:Is]", "có phải"], ["[who:it]", "nó"], ["[key:in]", "ở trong"], ["[plain:the pool]?", "bể bơi"]], vi: "Có phải nó ở trong bể bơi không?" },
        { step: 2, images: [img("pool"), img("jungle-gym")], top: "Yes or no", line: "[plain:Yes,] [who:it] [be:is].", line2: "[plain:No,] [who:it] [be:isn’t].", vi: "Đúng vậy. / Không phải." },
        { step: 2, bad: "Yes, it’s.", line: "[plain:Yes,] [who:it] [be:is].", vi: "Trả lời Yes: không viết tắt." },
        { step: 1, image: img("ice-cream"), ask: { q: "[ask:Where’s] [who:the ice cream]?", a: "[who:It|be:’s] [key:on] [plain:the seesaw]." }, vi: "Cây kem ở đâu?", aVi: "Nó ở trên bập bênh." },
        { step: 2, image: img("armbands"), ask: { q: "[be:Is] [who:the frisbee] [key:in] [plain:the pool]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Đĩa ném ở trong bể bơi à?", aVi: "Không phải." },
      ] },
      oops: { wrong: "Is it in the pool? Yes, it’s.", right: "Is it in the pool? Yes, it is.", tip: "Short answer: Yes, it is.", tipVi: "Câu trả lời ngắn: Yes, it is (không viết tắt)." },
    },

    /* ---------- Lesson 4 · Phonics: q, r, s, t, u (page 43) ---------- */
    {
      id: "4", title: "Queen, rabbit, sofa", titleVi: "Nữ hoàng, thỏ, ghế sofa", sub: "The first sounds q, r, s, t and u.", subVi: "Âm đầu q, r, s, t và u.",
      stop: img("chant"), page: 43, cols: 3,
      words: [
        w("queen", "nữ hoàng", "queen", "q, q, queen!", "q, q, nữ hoàng!", { letter: "q", zoom: [50, 25, 2.4] }),
        w("rabbit", "con thỏ", "rabbit", "r, r, rabbit!", "r, r, con thỏ!", { letter: "r", zoom: [50, 30, 2.4] }),
        w("sofa", "ghế sofa", "sofa", "s, s, sofa!", "s, s, ghế sofa!", { letter: "s", zoom: [50, 55, 2.2] }),
        w("tiger", "con hổ", "tiger", "t, t, tiger!", "t, t, con hổ!", { letter: "t", zoom: [45, 35, 2.4] }),
        w("umbrella", "cái ô", "umbrella", "u, u, umbrella!", "u, u, cái ô!", { letter: "u", zoom: [50, 30, 2.2] }),
      ],
      chant: {
        title: "Q, r, s, t, u!", titleVi: "Q, r, s, t, u!", image: img("chant"),
        lines: [
          ["Q, q, q! The queen is on the sofa.", "Q, q, q! Nữ hoàng ngồi trên ghế sofa."],
          ["R, r, r! The rabbit is in the box.", "R, r, r! Con thỏ ở trong hộp."],
          ["S, s, s! The sofa is soft.", "S, s, s! Ghế sofa thật êm."],
          ["T, t, t! The tiger is in the tree.", "T, t, t! Con hổ ở trên cây."],
          ["U, u, u! The umbrella is up, up, up!", "U, u, u! Chiếc ô bay lên, lên, lên!"],
        ],
        find: "Say the chant. Tap each word that starts with q, r, s, t or u.", findVi: "Đọc bài vè. Chạm vào từng từ bắt đầu bằng q, r, s, t hoặc u.",
        note: "Our own chant with the lesson’s sounds (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các âm của bài.",
      },
      sounds: {
        title: "Which letter?", titleVi: "Chữ cái nào?", how: "Tap a picture to hear it, then tap its first letter.", howVi: "Chạm vào hình để nghe, rồi chọn chữ cái đầu tiên.",
        letters: ["q", "r", "s", "t", "u"],
        items: [["queen", "queen", "q"], ["rabbit", "rabbit", "r"], ["sofa", "sofa", "s"], ["tiger", "tiger", "t"], ["umbrella", "umbrella", "u"], ["tree", "tree", "t"], ["swing", "swing", "s"]],
      },
      grammar: { title: "First sounds: q, r, s, t, u", titleVi: "Âm đầu: q, r, s, t, u", steps: [
        { step: "Step 1 · q and r · q và r", title: "queen, rabbit", titleVi: "nữ hoàng, con thỏ", formula: "first letter + the rest → word",
          arrows: [["_ ueen", "queen", "q đọc /kw/, luôn đi với u: queen."], ["_ abbit", "rabbit", "r đọc /r/: r-abbit."]],
          en: "Say the first sound, then the word.", vi: "Đọc âm đầu, rồi đọc cả từ.", images: [img("queen"), img("rabbit")],
          examples: [["q, q, queen", "q, q, nữ hoàng"], ["r, r, rabbit", "r, r, con thỏ"]] },
        { step: "Step 2 · s and t · s và t", title: "sofa, tiger", titleVi: "ghế sofa, con hổ", formula: "first letter + the rest → word",
          arrows: [["_ ofa", "sofa", "s đọc /s/ như tiếng rắn: sss-ofa."], ["_ iger", "tiger", "t đọc /t/: t-iger."], ["_ ree", "tree", "tree cũng bắt đầu bằng t."]],
          en: "s hisses like a snake; t taps like a drum.", vi: "s kêu xì như con rắn; t gõ như cái trống.", images: [img("sofa"), img("tiger")],
          examples: [["s, s, sofa", "s, s, ghế sofa"], ["t, t, tiger", "t, t, con hổ"]] },
        { step: "Step 3 · u · u", title: "umbrella, up", titleVi: "cái ô, lên trên", formula: "first letter + the rest → word",
          arrows: [["_ mbrella", "umbrella", "u đọc /ʌ/: u-mbrella."], ["_ p", "up", "up cũng bắt đầu bằng u."]],
          en: "u says u, like in up.", vi: "u đọc như trong từ up.", image: img("umbrella"),
          examples: [["u, u, umbrella", "u, u, cái ô"], ["The umbrella is up, up, up!", "Chiếc ô bay lên, lên, lên!"]] },
      ], slides: [
        { step: 1, image: img("queen"), top: "q", build: [["[key:q]", "âm q"], ["[key:q|plain:ueen]", "queen"]], vi: "q, q, queen: nữ hoàng." },
        { step: 1, image: img("rabbit"), top: "r", build: [["[key:r]", "âm r"], ["[key:r|plain:abbit]", "rabbit"]], vi: "r, r, rabbit: con thỏ." },
        { step: 2, image: img("sofa"), top: "s", build: [["[key:s]", "âm s"], ["[key:s|plain:ofa]", "sofa"]], vi: "s, s, sofa: ghế sofa." },
        { step: 2, image: img("tiger"), top: "t", build: [["[key:t]", "âm t"], ["[key:t|plain:iger]", "tiger"]], vi: "t, t, tiger: con hổ." },
        { step: 3, image: img("umbrella"), top: "u", build: [["[key:u]", "âm u"], ["[key:u|plain:mbrella]", "umbrella"]], vi: "u, u, umbrella: cái ô." },
        { step: 3, image: img("chant"), top: "up!", line: "[who:The umbrella] [be:is] [key:u|plain:p]!", vi: "Chiếc ô bay lên!" },
        { step: 2, image: img("tiger"), ask: { q: "[plain:_ iger]", a: "[key:t|plain:iger]" }, vi: "Thêm chữ nào để thành con hổ?", aVi: "tiger: con hổ." },
        { step: 1, image: img("queen"), ask: { q: "[plain:_ ueen]", a: "[key:q|plain:ueen]" }, vi: "Thêm chữ nào để thành nữ hoàng?", aVi: "queen: nữ hoàng." },
      ] },
      oops: { right: "q r s t u: queen, rabbit, sofa, tiger, umbrella", rightVi: "q r s t u: nữ hoàng, thỏ, ghế sofa, hổ, cái ô", tip: "q almost always comes with u: qu-een.", tipVi: "Chữ q gần như luôn đi với u: qu-een." },
    },

    /* ---------- Lesson 5 · Reading (page 44) ---------- */
    {
      id: "5", title: "Pip’s park puzzle", titleVi: "Câu đố công viên của Pip", sub: "Read the clues and find the toys in the park.", subVi: "Đọc gợi ý và tìm đồ chơi trong công viên.",
      stop: img("puzzle"), page: 44, cols: 4,
      words: [
        w("kite", "con diều", "kite", "The kite is in the tree.", "Con diều ở trên cây.", { zoom: [50, 35, 2.3] }),
        w("teddy", "gấu bông", "teddy", "The teddy is on the swing.", "Gấu bông ở trên xích đu.", { zoom: [50, 30, 2.4] }),
        w("bike", "xe đạp", "bike", "The bike is under the jungle gym.", "Xe đạp ở dưới khung leo trèo.", { zoom: [35, 60, 2.2] }),
        w("cap", "mũ lưỡi trai", "cap", "The cap is on the seesaw.", "Mũ lưỡi trai ở trên bập bênh.", { zoom: [50, 45, 2.3] }),
      ],
      reading: {
        title: "Pip’s park puzzle", titleVi: "Câu đố công viên của Pip", image: img("puzzle"),
        intro: ["Pip is at the park. Read the clues. Find the toys!", "Pip đang ở công viên. Đọc gợi ý. Tìm đồ chơi nào!"],
        topic: "Look at the park. What toys can you see?", topicVi: "Nhìn công viên. Em thấy những đồ chơi nào?",
        parts: [
          { name: "Clue 1", en: "The kite is in the tree.", vi: "Con diều ở trên cây.", thing: "kite", prep: "in", place: "tree", image: img("kite") },
          { name: "Clue 2", en: "The teddy is on the swing.", vi: "Gấu bông ở trên xích đu.", thing: "teddy", prep: "on", place: "swing", image: img("teddy") },
          { name: "Clue 3", en: "The cap is on the seesaw.", vi: "Mũ lưỡi trai ở trên bập bênh.", thing: "cap", prep: "on", place: "seesaw", image: img("cap") },
          { name: "Clue 4", en: "The bike is under the jungle gym.", vi: "Xe đạp ở dưới khung leo trèo.", thing: "bike", prep: "under", place: "jungle gym", image: img("bike") },
          { name: "Clue 5", en: "And Pip’s red ball? It’s in the pool!", vi: "Còn quả bóng đỏ của Pip? Nó ở trong bể bơi!", thing: "ball", prep: "in", place: "pool", image: img("ball") },
        ],
        places: [["tree", "tree"], ["swing", "swing"], ["seesaw", "seesaw"], ["jungle gym", "jungle-gym"], ["pool", "pool"], ["slide", "slide"]],
        source: "Lesson 5 reading: our own clues with the unit’s words (the book’s puzzle text is not copied here).",
      },
      grammar: { title: "The kite is in the tree.", titleVi: "Con diều ở trên cây.", steps: [
        { step: "Step 1 · Read a clue · Đọc gợi ý", title: "The kite is in the tree.", titleVi: "Con diều ở trên cây.", formula: "The + thing + is + in / on / under + the + place.",
          arrows: [["thing", "The kite", "Bắt đầu bằng đồ vật: The kite."], ["is", "is in the tree", "Sau đồ vật là is và vị trí."], ["The kite in the tree.", "The kite is in the tree.", "Đừng quên is."]], fix: [2],
          en: "A clue tells the thing and the place.", vi: "Gợi ý nói đồ vật và vị trí của nó.", image: img("kite"),
          examples: [["The kite is in the tree.", "Con diều ở trên cây."], ["The teddy is on the swing.", "Gấu bông ở trên xích đu."]] },
        { step: "Step 2 · Ask and answer · Hỏi và đáp", title: "Where’s the bike? It’s under the jungle gym.", titleVi: "Xe đạp ở đâu? Nó ở dưới khung leo trèo.", formula: "The + thing + is … → Where’s the + thing? → It’s …",
          arrows: [["The bike is under the jungle gym.", "Where’s the bike?", "Hỏi lại gợi ý bằng Where’s."], ["The bike is", "It’s", "Trả lời: The bike is → It’s."]],
          en: "Turn the clue into a question.", vi: "Biến gợi ý thành câu hỏi.", image: img("bike"),
          examples: [["Where’s the bike? It’s under the jungle gym.", "Xe đạp ở đâu? Nó ở dưới khung leo trèo."], ["Where’s the cap? It’s on the seesaw.", "Mũ lưỡi trai ở đâu? Nó ở trên bập bênh."]] },
      ], slides: [
        { step: 1, image: img("kite"), top: "A clue", build: [["[who:The kite]", "con diều"], ["[be:is]", "thì ở"], ["[key:in]", "trong"], ["[plain:the tree].", "cái cây"]], vi: "Con diều ở trên cây." },
        { step: 1, bad: "The kite in the tree.", line: "[who:The kite] [be:is] [key:in] [plain:the tree].", vi: "Đừng quên is." },
        { step: 1, image: img("teddy"), top: "Clue 2", line: "[who:The teddy] [be:is] [key:on] [plain:the swing].", vi: "Gấu bông ở trên xích đu." },
        { step: 2, image: img("bike"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:the bike]?", "xe đạp"]], vi: "Xe đạp ở đâu?" },
        { step: 2, pair: ["The bike is under the jungle gym.", "It’s under the jungle gym."], mark: "→", vi: "Trả lời ngắn: dùng It’s.", say: "The bike is under the jungle gym. It’s under the jungle gym." },
        { step: 2, image: img("cap"), ask: { q: "[ask:Where’s] [who:the cap]?", a: "[who:It|be:’s] [key:on] [plain:the seesaw]." }, vi: "Mũ lưỡi trai ở đâu?", aVi: "Nó ở trên bập bênh." },
        { step: 1, image: img("ball"), ask: { q: "[who:The ball] [be:is] [plain:…] [plain:the pool].", a: "[who:The ball] [be:is] [key:in] [plain:the pool]." }, vi: "Quả bóng … bể bơi.", aVi: "Quả bóng ở trong bể bơi." },
      ] },
      oops: { wrong: "The teddy on the swing.", right: "The teddy is on the swing.", tip: "Put is after the thing.", tipVi: "Thêm is sau đồ vật." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 45) ---------- */
    {
      id: "6", title: "Where’s my car?", titleVi: "Ô tô của mình đâu?", sub: "Listen and find the toys. Hide a ball. Write names with a capital letter.", subVi: "Nghe và tìm đồ chơi. Giấu bóng. Viết hoa tên người.",
      stop: img("listen"), page: 45, cols: 4,
      words: [
        w("car", "ô tô đồ chơi", "car", "Where’s my car?", "Ô tô của mình đâu?", { zoom: [45, 55, 2.3] }),
        w("doll", "búp bê", "doll", "It’s in the box.", "Nó ở trong hộp."),
        w("train", "tàu hỏa đồ chơi", "train", "It’s in the bag.", "Nó ở trong túi."),
        w("robot", "rô-bốt", "robot", "It’s on the sofa.", "Nó ở trên ghế sofa.", { zoom: [50, 30, 2.4] }),
      ],
      listen: {
        title: "Where is it?", titleVi: "Nó ở đâu?", image: img("listen"),
        how: "Listen. Then tap the place.", howVi: "Nghe. Rồi chạm vào chỗ đúng.",
        places: [["sofa", "sofa"], ["box", "box"], ["bag", "bag"], ["slide", "slide"]],
        items: [
          { who: "Billy", toy: "car", image: img("car"), place: "sofa", line: "Billy: Where’s my car? Mom: It’s under the sofa.", lineVi: "Billy: Ô tô của con đâu? Mẹ: Nó ở dưới ghế sofa." },
          { who: "Rosy", toy: "doll", image: img("doll"), place: "box", line: "Rosy: Where’s my doll? Tim: It’s in the box.", lineVi: "Rosy: Búp bê của em đâu? Tim: Nó ở trong hộp." },
          { who: "Tim", toy: "train", image: img("train"), place: "bag", line: "Tim: Where’s my train? Rosy: It’s in the bag.", lineVi: "Tim: Tàu hỏa của anh đâu? Rosy: Nó ở trong túi." },
          { who: "Billy", toy: "robot", image: img("robot"), place: "sofa", line: "Billy: Where’s my robot? Dad: It’s on the sofa.", lineVi: "Billy: Rô-bốt của con đâu? Bố: Nó ở trên ghế sofa." },
          { who: "Pip", toy: "ball", image: img("ball"), place: "slide", line: "Pip: Woof! Where’s my ball? Billy: It’s under the slide!", lineVi: "Pip: Gâu! Bóng của mình đâu? Billy: Nó ở dưới cầu trượt!" },
        ],
        note: "Our own listening lines with the unit’s words (the book’s recording is not copied here).", noteVi: "Lời nghe tự viết với từ của bài.",
      },
      speak: { cue: "Where’s the ball?", cueVi: "Quả bóng ở đâu?", reply: "It’s under the bag.", replyVi: "Nó ở dưới cái túi.", how: "Hide a ball. Ask a friend, Where’s the ball?", howVi: "Giấu một quả bóng. Hỏi bạn: Where’s the ball?" },
      writing: {
        title: "The park", titleVi: "Công viên", source: "Workbook writing: The park. Our own sentences to copy and finish.",
        capitals: {
          how: "Names start with a capital letter. Tap the words that need one.", howVi: "Tên người viết hoa chữ cái đầu. Chạm vào những từ cần viết hoa.",
          lines: [["pip is at the park.", "Pip ở công viên."], ["rosy is on the swing.", "Rosy ở trên xích đu."], ["tim and billy are on the seesaw.", "Tim và Billy ở trên bập bênh."]],
          names: ["pip", "rosy", "tim", "billy"],
        },
        frame: {
          how: "Choose the words. Then write the sentence in your notebook.", howVi: "Chọn từ. Rồi viết câu vào vở.",
          things: [["ball", "quả bóng"], ["kite", "con diều"], ["teddy", "gấu bông"]],
          preps: [["in", "trong"], ["on", "trên"], ["under", "dưới"]],
          places: [["tree", "cái cây", "tree"], ["slide", "cầu trượt", "slide"], ["swing", "xích đu", "swing"]],
        },
      },
      grammar: { title: "Where’s my …? Names with capitals", titleVi: "… của mình đâu? Viết hoa tên người", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Where’s my car?", titleVi: "Ô tô của mình đâu?", formula: "Where’s + my + toy?",
          arrows: [["Where’s the car?", "Where’s my car?", "Đồ chơi của mình: dùng my."], ["toy", "my robot", "Đổi đồ chơi: my + đồ chơi."]],
          en: "Ask where your toy is.", vi: "Hỏi đồ chơi của em ở đâu.", image: img("car"),
          examples: [["Where’s my car?", "Ô tô của mình đâu?"], ["Where’s my doll?", "Búp bê của mình đâu?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "It’s under the sofa.", titleVi: "Nó ở dưới ghế sofa.", formula: "It’s + in / on / under + the + place.",
          arrows: [["my car", "It", "Trả lời: dùng It."], ["place", "under the sofa", "Vị trí: in / on / under + the + chỗ."]],
          en: "Say where it is.", vi: "Nói nó ở đâu.", image: img("sofa"),
          examples: [["It’s under the sofa.", "Nó ở dưới ghế sofa."], ["It’s in the box.", "Nó ở trong hộp."]] },
        { step: "Step 3 · Capital letters · Viết hoa", title: "Pip, Rosy, Tim, Billy", titleVi: "Tên người viết hoa", formula: "name → Name",
          arrows: [["tim", "Tim", "Tên người: viết hoa chữ cái đầu."], ["pip", "Pip", "Tên con vật cưng cũng viết hoa."], ["the kite is in the tree.", "The kite is in the tree.", "Chữ đầu câu cũng viết hoa."]], fix: [0, 1],
          en: "Names start with a big letter.", vi: "Tên người bắt đầu bằng chữ in hoa.", image: img("write"),
          examples: [["Rosy is on the swing.", "Rosy ở trên xích đu."], ["Pip is at the park.", "Pip ở công viên."]] },
      ], slides: [
        { step: 1, image: img("car"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:my]", "của mình"], ["[key:car]?", "ô tô"]], vi: "Ô tô của mình đâu?" },
        { step: 2, image: img("sofa"), top: "Answer", build: [["[who:It|be:’s]", "nó ở"], ["[key:under]", "dưới"], ["[plain:the sofa].", "ghế sofa"]], vi: "Nó ở dưới ghế sofa." },
        { step: 3, pair: ["tim", "Tim"], mark: "→", vi: "Tên người: viết hoa chữ cái đầu.", say: "Tim." },
        { step: 3, bad: "rosy is on the swing.", line: "[who:Rosy] [be:is] [key:on] [plain:the swing].", vi: "Rosy là tên người: viết hoa R." },
        { step: 1, image: img("doll"), ask: { q: "[ask:Where’s] [who:my] [key:doll]?", a: "[who:It|be:’s] [key:in] [plain:the box]." }, vi: "Búp bê của mình đâu?", aVi: "Nó ở trong hộp." },
        { step: 3, image: img("write"), ask: { q: "[plain:billy is on the slide.]", a: "[who:Billy] [be:is] [key:on] [plain:the slide]." }, vi: "Từ nào cần viết hoa?", aVi: "Billy là tên người: viết hoa B." },
      ] },
      oops: { wrong: "tim is on the seesaw.", right: "Tim is on the seesaw.", tip: "Names start with a capital letter.", tipVi: "Tên người viết hoa chữ cái đầu." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What’s this?", "seesaw", ["seesaw", "slide", "swing"], "seesaw"),
    mc("l1-02", "1", "What’s this?", "slide", ["tree", "slide", "goal"], "slide"),
    mc("l1-03", "1", "What’s this?", "goal", ["goal", "ball", "seesaw"], "goal"),
    mc("l1-04", "1", "What’s this?", "swing", ["slide", "tree", "swing"], "swing"),
    mc("l1-05", "1", "What’s this?", "tree", ["tree", "goal", "slide"], "tree"),
    mc("l1-06", "1", "What’s this?", "ball", ["swing", "ball", "tree"], "ball"),
    tf("l1-07", "1", "Pip’s ball is on the slide.", "False", "story-2", { hint: "Tim says: No, it isn’t." }),
    tf("l1-08", "1", "The ball is in the tree.", "True", "story-4"),
    mc("l1-09", "1", "Pip: Woof! Where’s my ___?", "ball", ["ball", "slide", "tree"], "story-2"),
    mc("l1-10", "1", "Billy: Is it ___ the seesaw?", "under", ["under", "is", "it"], "story-3"),
    mc("l1-11", "1", "Rosy: Is it on the slide? Tim: No, it ___.", "isn’t", ["isn’t", "is", "it"], "story-2"),
    mc("l1-12", "1", "Where is Pip’s ball at the end?", "in the tree", ["in the tree", "in the goal", "on the slide"], "story-4"),
    mc("l1-13", "1", "Pip: Woof! Thank ___, Tim!", "you", ["you", "it", "my"], "story-4"),
    sc("l1-14", "1", "Where’s my ball?"),
    bl("l1-15", "1", "Rosy: Look! It’s in the ___! (cái cây)", "tree", ["tree"], "story-4"),

    /* Lesson 2 */
    mc("l2-01", "2", "Where’s the ball? It’s ___ the box.", "in", ["in", "on", "under"], "in"),
    mc("l2-02", "2", "Where’s the ball? It’s ___ the box.", "on", ["under", "on", "in"], "on"),
    mc("l2-03", "2", "Where’s the ball? It’s ___ the box.", "under", ["on", "in", "under"], "under"),
    mc("l2-04", "2", "What’s this?", "bag", ["bag", "box", "hat"], "bag"),
    mc("l2-05", "2", "What’s this?", "hat", ["box", "hat", "bag"], "hat"),
    mc("l2-06", "2", "___ the ball?", "Where’s", ["Where’s", "It’s", "Is"], "hide"),
    mc("l2-07", "2", "Which one is right?", "It’s in the bag.", ["It’s in the bag.", "It’s in bag.", "It in the bag."], "bag"),
    mc("l2-08", "2", "Where’s the ball?", "It’s under the hat.", ["It’s under the hat.", "Yes, it is.", "It’s a hat."], "hat"),
    tf("l2-09", "2", "under means ở dưới.", "True", "under"),
    tf("l2-10", "2", "on means ở trong.", "False", "on", { hint: "on = ở trên. in = ở trong." }),
    mc("l2-11", "2", "It’s = ___", "It is", ["It is", "It has", "Is it"]),
    bl("l2-12", "2", "Where’s the ball? It’s ___ the box. (ở trong)", "in", ["in"], "in"),
    sc("l2-13", "2", "It’s on the box."),
    sc("l2-14", "2", "Where’s the ball?"),

    /* Lesson 3 */
    mc("l3-01", "3", "What’s this?", "pool", ["pool", "frisbee", "armbands"], "pool"),
    mc("l3-02", "3", "What are these?", "armbands", ["armbands", "ice cream", "frisbee"], "armbands"),
    mc("l3-03", "3", "What’s this?", "ice cream", ["frisbee", "ice cream", "pool"], "ice-cream"),
    mc("l3-04", "3", "What’s this?", "frisbee", ["jungle gym", "pool", "frisbee"], "frisbee"),
    mc("l3-05", "3", "What’s this?", "jungle gym", ["jungle gym", "slide", "swing"], "jungle-gym"),
    mc("l3-06", "3", "The song is called ___", "At the park!", ["At the park!", "Where’s my ball?", "In the pool!"], "song"),
    mc("l3-07", "3", "Is it in the pool? Yes, it ___.", "is", ["is", "isn’t", "it’s"], "pool"),
    mc("l3-08", "3", "Is it under the jungle gym? No, it ___.", "isn’t", ["isn’t", "is", "it"], "jungle-gym"),
    mc("l3-09", "3", "Which one is right?", "Yes, it is.", ["Yes, it is.", "Yes, it’s.", "Yes, is it."], "pool"),
    tf("l3-10", "3", "We put on armbands for the pool.", "True", "armbands"),
    tf("l3-11", "3", "A frisbee is a drink.", "False", "frisbee", { hint: "A frisbee is a flying disc: đĩa ném." }),
    bl("l3-12", "3", "Where’s the frisbee? It’s ___ the jungle gym. (ở trên)", "on", ["on"], "jungle-gym"),
    sc("l3-13", "3", "Is it in the pool?"),
    sc("l3-14", "3", "Where’s the frisbee?"),

    /* Lesson 4 */
    mc("l4-01", "4", "_ ueen", "q", ["q", "r", "t"], "queen"),
    mc("l4-02", "4", "_ abbit", "r", ["s", "r", "u"], "rabbit"),
    mc("l4-03", "4", "_ ofa", "s", ["s", "t", "q"], "sofa"),
    mc("l4-04", "4", "_ iger", "t", ["r", "u", "t"], "tiger"),
    mc("l4-05", "4", "_ mbrella", "u", ["u", "q", "s"], "umbrella"),
    mc("l4-06", "4", "Which word starts with t?", "tiger", ["tiger", "sofa", "rabbit"]),
    mc("l4-07", "4", "Which word starts with s?", "sofa", ["queen", "sofa", "umbrella"]),
    mc("l4-08", "4", "Chant: The queen is on the ___.", "sofa", ["sofa", "box", "tree"], "chant"),
    mc("l4-09", "4", "Chant: The tiger is in the ___.", "tree", ["tree", "box", "sofa"], "chant"),
    tf("l4-10", "4", "rabbit starts with r.", "True", "rabbit"),
    tf("l4-11", "4", "umbrella starts with q.", "False", "umbrella", { hint: "u, u, umbrella!" }),
    bl("l4-12", "4", "Type the first letter: _ ueen", "q", ["q", "Q"], "queen"),
    sc("l4-13", "4", "The rabbit is in the box."),

    /* Lesson 5 */
    mc("l5-01", "5", "What’s this?", "kite", ["kite", "cap", "bike"], "kite"),
    mc("l5-02", "5", "What’s this?", "teddy", ["bike", "teddy", "kite"], "teddy"),
    mc("l5-03", "5", "What’s this?", "bike", ["cap", "kite", "bike"], "bike"),
    mc("l5-04", "5", "What’s this?", "cap", ["cap", "teddy", "ball"], "cap"),
    mc("l5-05", "5", "Where’s the kite?", "in the tree", ["in the tree", "on the swing", "under the slide"], "puzzle", { passage: "The kite is in the tree. The teddy is on the swing." }),
    mc("l5-06", "5", "Where’s the teddy?", "on the swing", ["on the seesaw", "on the swing", "in the pool"], "puzzle", { passage: "The teddy is on the swing. The cap is on the seesaw." }),
    mc("l5-07", "5", "What is under the jungle gym?", "the bike", ["the bike", "the cap", "the kite"], "puzzle", { passage: "The bike is under the jungle gym." }),
    mc("l5-08", "5", "Where’s Pip’s red ball?", "in the pool", ["in the pool", "in the tree", "on the seesaw"], "puzzle", { passage: "And Pip’s red ball? It’s in the pool!" }),
    tf("l5-09", "5", "The cap is on the seesaw.", "True", "cap", { passage: "The cap is on the seesaw." }),
    tf("l5-10", "5", "The bike is on the jungle gym.", "False", "bike", { hint: "Read clue 4: under the jungle gym.", passage: "The bike is under the jungle gym." }),
    mc("l5-11", "5", "The teddy ___ on the swing.", "is", ["is", "it", "in"], "teddy"),
    bl("l5-12", "5", "The kite is in the ___. (cái cây)", "tree", ["tree"], "kite"),
    sc("l5-13", "5", "The cap is on the seesaw."),

    /* Lesson 6 */
    mc("l6-01", "6", "What’s this?", "car", ["car", "train", "doll"], "car"),
    mc("l6-02", "6", "What’s this?", "doll", ["robot", "doll", "car"], "doll"),
    mc("l6-03", "6", "What’s this?", "train", ["train", "car", "robot"], "train"),
    mc("l6-04", "6", "What’s this?", "robot", ["doll", "train", "robot"], "robot"),
    mc("l6-05", "6", "Listen: Where’s Billy’s car?", "under the sofa", ["under the sofa", "in the box", "on the slide"], "car", { passage: "Billy: Where’s my car? Mom: It’s under the sofa." }),
    mc("l6-06", "6", "Listen: Where’s Rosy’s doll?", "in the box", ["in the bag", "in the box", "on the sofa"], "doll", { passage: "Rosy: Where’s my doll? Tim: It’s in the box." }),
    mc("l6-07", "6", "Listen: Where’s Pip’s ball?", "under the slide", ["under the slide", "in the tree", "on the sofa"], "ball", { passage: "Pip: Woof! Where’s my ball? Billy: It’s under the slide!" }),
    mc("l6-08", "6", "Which name is right?", "Rosy", ["Rosy", "rosy", "rOSY"]),
    mc("l6-09", "6", "Which sentence is right?", "Tim is on the swing.", ["Tim is on the swing.", "tim is on the swing.", "Tim on the swing."]),
    tf("l6-10", "6", "We write names with a capital letter.", "True", "write"),
    mc("l6-11", "6", "Where’s ___ robot? It’s on the sofa.", "my", ["my", "it", "is"], "robot"),
    bl("l6-12", "6", "Write the name with a capital letter: pip", "Pip", ["Pip"], "write"),
    sc("l6-13", "6", "Where’s my car?"),
    sc("l6-14", "6", "It’s under the sofa."),

    /* mixed */
    mc("mx-01", "mix", "Where’s the ball?", "It’s in the tree.", ["It’s in the tree.", "It’s a tree.", "Yes, it is."], "tree"),
    mc("mx-02", "mix", "Which one is at the park?", "slide", ["slide", "sofa", "queen"], "slide"),
    mc("mx-03", "mix", "Which word starts with s?", "swing", ["swing", "tree", "goal"], "swing"),
    tf("mx-04", "mix", "Pip found his ball.", "True", "found"),
    sc("mx-05", "mix", "It’s under the hat."),
    mc("mx-06", "mix", "Is it on the seesaw? No, it ___.", "isn’t", ["isn’t", "is", "not"], "seesaw"),
    bl("mx-07", "mix", "Where’s the frisbee? It’s ___ the pool. (ở trong)", "in", ["in"], "pool"),
    mc("mx-08", "mix", "Which one is right?", "Billy is on the slide.", ["Billy is on the slide.", "billy is on the slide.", "Billy on the slide."], "slide"),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit5-runaway-ball", title: "The Runaway Ball", titleWords: ["The Runaway", "Ball"], course: "Family and Friends 1, Unit 5",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a soft felt quiet book set in the park: Pip, a little felt puppy, has lost his red ball, and each stitched page hides it in, on or under something",
      navigation: "six lift-the-flap felt pockets on a grassy hem, one per lesson; a flap folds up to uncover the red ball when all its words get listened to; then stitched patches for the big search, the quiz pouch and the toy box",
      signature: "the hide-the-ball board: pick a box, a bag or a hat and in, on or under, and the red felt ball hops there while Where’s the ball? It’s … builds; word cards tucked into felt pockets that get a red ball tag once heard; the big search lifts twelve felt flaps around the park, one per right answer, until Pip finds his ball",
      fonts: ["Lemonada", "Nunito"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["felt shapes with blanket-stitch edges", "button eyes", "lift-the-flap felt pockets", "a red felt ball", "wool fluff texture", "safety pins"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A felt park: Pip the felt puppy looks around while his red ball rolls away past a slide, a swing and a seesaw; Rosy, Tim and Billy run behind",
      line: "Help Pip find his ball: look in, on and under everything!", lineVi: "Giúp Pip tìm quả bóng: tìm trong, trên và dưới mọi thứ!", start: "Help Pip", focus: "50% 50%" },
    guide: { name: "Pip", image: img("pip"), alt: "Pip, a little felt puppy with button eyes, wagging his tail", hello: "Woof! I’m Pip. Where’s my ball?", helloVi: "Gâu! Mình là Pip. Bóng của mình đâu rồi?" },
    lessons,
    final: {
      intro: "The big search: every right answer lifts one felt flap in the park.", introVi: "Cuộc tìm kiếm lớn: mỗi câu đúng lật được một miếng vải trong công viên.",
      stop: img("park"),
      summary: [
        { lesson: "Where’s my ball?", lessonVi: "Bóng của mình đâu rồi?", cue: "Is it on the slide?", cueVi: "Có phải nó ở trên cầu trượt không?", reply: "No, it isn’t. Look! It’s in the tree!", replyVi: "Không phải. Nhìn kìa! Nó ở trên cây!", key: "seesaw, slide, goal, swing, tree", keyVi: "bập bênh, cầu trượt, khung thành, xích đu, cái cây" },
        { lesson: "In, on, under", lessonVi: "Trong, trên, dưới", cue: "Where’s the ball?", cueVi: "Quả bóng ở đâu?", reply: "It’s under the hat.", replyVi: "Nó ở dưới cái mũ.", key: "in, on, under + the + place", keyVi: "in, on, under + the + chỗ" },
        { lesson: "At the park!", lessonVi: "Ở công viên!", cue: "Is it in the pool?", cueVi: "Nó ở trong bể bơi à?", reply: "Yes, it is.", replyVi: "Đúng vậy.", key: "pool, armbands, ice cream, frisbee, jungle gym", keyVi: "Yes, it is. / No, it isn’t." },
        { lesson: "Queen, rabbit, sofa", lessonVi: "Nữ hoàng, thỏ, ghế sofa", cue: "q, q, queen!", cueVi: "q, q, nữ hoàng!", reply: "The umbrella is up, up, up!", replyVi: "Chiếc ô bay lên, lên, lên!", key: "q, r, s, t, u", keyVi: "Âm đầu: queen, rabbit, sofa, tiger, umbrella" },
        { lesson: "Pip’s park puzzle", lessonVi: "Câu đố công viên của Pip", cue: "The kite is in the tree.", cueVi: "Con diều ở trên cây.", reply: "Where’s the bike? It’s under the jungle gym.", replyVi: "Xe đạp ở đâu? Nó ở dưới khung leo trèo.", key: "The + thing + is + in / on / under …", keyVi: "Đồ vật + is + vị trí" },
        { lesson: "Where’s my car?", lessonVi: "Ô tô của mình đâu?", cue: "Where’s my car?", cueVi: "Ô tô của mình đâu?", reply: "It’s under the sofa.", replyVi: "Nó ở dưới ghế sofa.", key: "Pip, Rosy, Tim, Billy", keyVi: "Tên người viết hoa chữ cái đầu." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "flaps",
      items: [
        { word: "seesaw", vi: "cái bập bênh", image: img("seesaw") }, { word: "slide", vi: "cầu trượt", image: img("slide") }, { word: "swing", vi: "xích đu", image: img("swing") },
        { word: "goal", vi: "khung thành", image: img("goal") }, { word: "pool", vi: "bể bơi", image: img("pool") }, { word: "jungle gym", vi: "khung leo trèo", image: img("jungle-gym") },
        { word: "frisbee", vi: "đĩa ném", image: img("frisbee") }, { word: "box", vi: "cái hộp", image: img("box") }, { word: "bag", vi: "cái túi", image: img("bag") },
        { word: "hat", vi: "cái mũ", image: img("hat") }, { word: "tree", vi: "cái cây", image: img("tree") }, { word: "ball", vi: "quả bóng", image: img("ball") },
      ],
      board: "{n} of {total} flaps lifted", boardVi: "Đã lật {n}/{total} miếng vải",
      got: "Under this flap: {word}!", gotVi: "Dưới miếng vải là: {vi}!",
      all: "Pip found his ball! Woof, woof, hooray!", allVi: "Pip đã tìm thấy quả bóng! Gâu gâu, hoan hô!",
      some: "Keep looking: answer to lift a flap.", someVi: "Tìm tiếp nào: trả lời đúng để lật một miếng vải.",
      again: "Hide the ball again", againVi: "Giấu bóng lại",
      how: "Answer the question. A right answer lifts one flap.",
      finish: "Pip found his ball!", cheerAll: "Woof! Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
