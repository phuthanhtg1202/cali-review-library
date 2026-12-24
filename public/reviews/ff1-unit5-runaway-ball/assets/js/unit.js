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

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "seesaw", options: ["seesaw", "slide", "swing"], image: "assets/img/seesaw.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "slide", options: ["tree", "slide", "goal"], image: "assets/img/slide.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "goal", options: ["goal", "ball", "seesaw"], image: "assets/img/goal.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "swing", options: ["slide", "tree", "swing"], image: "assets/img/swing.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "tree", options: ["tree", "goal", "slide"], image: "assets/img/tree.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What’s this?", answer: "ball", options: ["swing", "ball", "tree"], image: "assets/img/ball.webp" },
    { id: "l1-07", lesson: "1", mode: "tf", prompt: "True or False: Pip’s ball is on the slide.", passage: "Pip: Woof! Where’s my ball? Rosy: Is it on the slide? Tim: No, it isn’t.", answer: "False", image: "assets/img/story-2.webp", hint: "Tim says: No, it isn’t." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: The ball is in the goal.", passage: "Billy: Is it under the seesaw? Rosy: No, it isn’t. Is it in the goal? Tim: No, it isn’t.", answer: "False", image: "assets/img/story-4.webp", hint: "Read what Tim says." },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What does Pip want?", passage: "Pip: Woof! Where’s my ball? Rosy: Is it on the slide? Tim: No, it isn’t.", answer: "his ball", options: ["his ball", "a slide", "a tree"], image: "assets/img/story-2.webp", hint: "Read what Pip says." },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Is the ball under the seesaw?", passage: "Billy: Is it under the seesaw? Rosy: No, it isn’t. Is it in the goal? Tim: No, it isn’t.", answer: "No, it isn’t.", options: ["No, it isn’t.", "Yes, it is.", "No, it is."], image: "assets/img/story-3.webp", hint: "Read what Rosy says first." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "Is it on the slide? No, it ___.", answer: "isn’t", options: ["isn’t", "is", "it"], image: "assets/img/slide.webp", hint: "Look at “no”." },
    { id: "l1-12", lesson: "1", mode: "mc", prompt: "Where is Pip’s ball at the end?", passage: "Rosy: Look! It’s in the tree! Pip: Woof! Thank you, Tim!", answer: "in the tree", options: ["in the tree", "in the goal", "on the slide"], image: "assets/img/story-4.webp" },
    { id: "l1-13", lesson: "1", mode: "mc", prompt: "Who gets the ball for Pip?", passage: "Rosy: Look! It’s in the tree! Pip: Woof! Thank you, Tim!", answer: "Tim", options: ["Tim", "Billy", "Rosy"], image: "assets/img/story-4.webp", hint: "Who does Pip thank?" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s my ball?", words: ["Where’s", "my", "ball?"] },
    { id: "l1-15", lesson: "1", mode: "blank", prompt: "Rosy: Look! It’s in the ___! (cái cây)", answer: "tree", accept: ["tree"], image: "assets/img/story-4.webp" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "Where’s the ball? It’s ___ the box.", answer: "in", options: ["in", "on", "under"], image: "assets/img/in.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "Where’s the ball? It’s ___ the box.", answer: "on", options: ["under", "on", "in"], image: "assets/img/on.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Where’s the ball? It’s ___ the box.", answer: "under", options: ["on", "in", "under"], image: "assets/img/under.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "bag", options: ["bag", "box", "hat"], image: "assets/img/bag.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "What’s this?", answer: "hat", options: ["box", "hat", "bag"], image: "assets/img/hat.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "___ the ball?", answer: "Where’s", options: ["Where’s", "It’s", "Is"], image: "assets/img/hide.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "It’s in the bag.", options: ["It’s in the bag.", "It’s in bag.", "It in the bag."], image: "assets/img/bag.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "Where’s the ball?", answer: "It’s under the hat.", options: ["It’s under the hat.", "Yes, it is.", "It’s a hat."], image: "assets/img/hat.webp" },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: The ball is under the box.", answer: "True", image: "assets/img/under.webp", hint: "Look: where is the ball?" },
    { id: "l2-10", lesson: "2", mode: "tf", prompt: "True or False: The ball is in the box.", answer: "False", image: "assets/img/on.webp", hint: "Look: where is the ball?" },
    { id: "l2-11", lesson: "2", mode: "mc", prompt: "It’s = ___", answer: "It is", options: ["It is", "It has", "Is it"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "Where’s the ball? It’s ___ the box. (ở trong)", answer: "in", accept: ["in"], image: "assets/img/in.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "It’s on the box.", words: ["It’s", "on", "the", "box."] },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s the ball?", words: ["Where’s", "the", "ball?"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "pool", options: ["pool", "frisbee", "armbands"], image: "assets/img/pool.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What are these?", answer: "armbands", options: ["armbands", "ice cream", "frisbee"], image: "assets/img/armbands.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "ice cream", options: ["frisbee", "ice cream", "pool"], image: "assets/img/ice-cream.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "frisbee", options: ["jungle gym", "pool", "frisbee"], image: "assets/img/frisbee.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "What’s this?", answer: "jungle gym", options: ["jungle gym", "slide", "swing"], image: "assets/img/jungle-gym.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "We play ___ the park.", answer: "at", options: ["at", "on", "under"], hint: "at school, at the …" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Is it in the pool? Yes, it ___.", answer: "is", options: ["is", "isn’t", "it’s"], image: "assets/img/pool.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Is it under the jungle gym? No, it ___.", answer: "isn’t", options: ["isn’t", "is", "it"], image: "assets/img/jungle-gym.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Yes, it is.", options: ["Yes, it is.", "Yes, it’s.", "Yes, is it."], image: "assets/img/pool.webp" },
    { id: "l3-10", lesson: "3", mode: "tf", prompt: "True or False: We put on armbands for the pool.", answer: "True", image: "assets/img/armbands.webp" },
    { id: "l3-11", lesson: "3", mode: "tf", prompt: "True or False: You eat a frisbee.", answer: "False", image: "assets/img/frisbee.webp", hint: "You throw it." },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "Where’s the frisbee? It’s ___ the jungle gym. (ở trên)", answer: "on", accept: ["on"], image: "assets/img/jungle-gym.webp" },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Is it in the pool?", words: ["Is", "it", "in", "the", "pool?"] },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s the frisbee?", words: ["Where’s", "the", "frisbee?"] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "_ ueen", answer: "q", options: ["q", "r", "t"], image: "assets/img/queen.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "_ abbit", answer: "r", options: ["s", "r", "u"], image: "assets/img/rabbit.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "_ ofa", answer: "s", options: ["s", "t", "q"], image: "assets/img/sofa.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "_ iger", answer: "t", options: ["r", "u", "t"], image: "assets/img/tiger.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "_ mbrella", answer: "u", options: ["u", "q", "s"], image: "assets/img/umbrella.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Which word starts with t?", answer: "tiger", options: ["tiger", "sofa", "rabbit"] },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word starts with s?", answer: "sofa", options: ["queen", "sofa", "umbrella"] },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Where is the queen?", passage: "Q, q, q! The queen is on the sofa.", answer: "on the sofa", options: ["on the sofa", "in the box", "in the tree"], image: "assets/img/chant.webp", hint: "The queen is on …" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Where is the tiger?", passage: "T, t, t! The tiger is in the tree.", answer: "in the tree", options: ["in the tree", "in the box", "on the sofa"], image: "assets/img/chant.webp", hint: "The tiger is in …" },
    { id: "l4-10", lesson: "4", mode: "tf", prompt: "True or False: rabbit starts with r.", answer: "True", image: "assets/img/rabbit.webp" },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: umbrella starts with q.", answer: "False", image: "assets/img/umbrella.webp", hint: "u, u, umbrella!" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "Type the first letter: _ ueen", answer: "q", accept: ["q", "Q"], image: "assets/img/queen.webp" },
    { id: "l4-13", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The rabbit is in the box.", words: ["The", "rabbit", "is", "in", "the", "box."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "kite", options: ["kite", "cap", "bike"], image: "assets/img/kite.webp" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "teddy", options: ["bike", "teddy", "kite"], image: "assets/img/teddy.webp" },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "bike", options: ["cap", "kite", "bike"], image: "assets/img/bike.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What’s this?", answer: "cap", options: ["cap", "teddy", "ball"], image: "assets/img/cap.webp" },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "Where’s the kite?", passage: "The kite is in the tree. The teddy is on the swing.", answer: "in the tree", options: ["in the tree", "on the swing", "under the slide"], image: "assets/img/puzzle.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Where’s the teddy?", passage: "The teddy is on the swing. The cap is on the seesaw.", answer: "on the swing", options: ["on the seesaw", "on the swing", "in the pool"], image: "assets/img/puzzle.webp" },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What is under the jungle gym?", passage: "The bike is under the jungle gym.", answer: "the bike", options: ["the bike", "the cap", "the kite"], image: "assets/img/puzzle.webp" },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Where is Pip’s red ball?", passage: "Clue 5: And Pip’s red ball? It’s in the pool!", answer: "in the pool", options: ["in the pool", "in the tree", "on the seesaw"], image: "assets/img/puzzle.webp", hint: "Read the last words." },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: The cap is on the swing.", passage: "The teddy is on the swing. The cap is on the seesaw.", answer: "False", image: "assets/img/cap.webp" },
    { id: "l5-10", lesson: "5", mode: "tf", prompt: "True or False: The bike is on the jungle gym.", passage: "The bike is under the jungle gym.", answer: "False", image: "assets/img/bike.webp", hint: "Read clue 4: under the jungle gym." },
    { id: "l5-11", lesson: "5", mode: "mc", prompt: "The teddy ___ on the swing.", answer: "is", options: ["is", "are", "am"], image: "assets/img/teddy.webp" },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "The kite is in the ___. (cái cây)", passage: "Clue 1: The kite is in the tree.", answer: "tree", accept: ["tree"], image: "assets/img/kite.webp" },
    { id: "l5-13", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "The cap is on the seesaw.", words: ["The", "cap", "is", "on", "the", "seesaw."] },
    { id: "l5-14", lesson: "5", mode: "mc", prompt: "Which toy is on the seesaw?", passage: "Clue 1: The kite is in the tree. Clue 2: The teddy is on the swing. Clue 3: The cap is on the seesaw.", answer: "the cap", options: ["the cap", "the teddy", "the kite"], hint: "Find the word seesaw." },
    { id: "l5-15", lesson: "5", mode: "tf", prompt: "True or False: The teddy is in the tree.", passage: "Clue 1: The kite is in the tree. Clue 2: The teddy is on the swing.", answer: "False", hint: "Read Clue 2." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "car", options: ["car", "train", "doll"], image: "assets/img/car.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "doll", options: ["robot", "doll", "car"], image: "assets/img/doll.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "train", options: ["train", "car", "robot"], image: "assets/img/train.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s this?", answer: "robot", options: ["doll", "train", "robot"], image: "assets/img/robot.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Where’s Billy’s car?", passage: "Billy: Where’s my car? Mom: It’s under the sofa.", answer: "under the sofa", options: ["under the sofa", "in the box", "on the slide"], image: "assets/img/car.webp", hint: "Read what Mom says." },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Where’s Rosy’s doll?", passage: "Rosy: Where’s my doll? Tim: It’s in the box.", answer: "in the box", options: ["in the bag", "in the box", "on the sofa"], image: "assets/img/doll.webp", hint: "Read what Tim says." },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Where’s Pip’s ball?", passage: "Pip: Woof! Where’s my ball? Billy: It’s under the slide!", answer: "under the slide", options: ["under the slide", "in the tree", "on the sofa"], image: "assets/img/ball.webp", hint: "Read what Billy says." },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "Which name is right?", answer: "Rosy", options: ["Rosy", "rosy", "rOSY"], hint: "The first letter is big." },
    { id: "l6-09", lesson: "6", mode: "mc", prompt: "Which sentence is right?", answer: "Tim is on the swing.", options: ["Tim is on the swing.", "tim is on the swing.", "Tim on the swing."] },
    { id: "l6-10", lesson: "6", mode: "mc", prompt: "Which word needs a big letter? “This is my dog, pip.”", answer: "pip", options: ["pip", "dog", "my"], hint: "Find the name." },
    { id: "l6-11", lesson: "6", mode: "mc", prompt: "Where’s ___ robot? It’s on the sofa.", answer: "my", options: ["my", "it", "is"], image: "assets/img/robot.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "Write the name with a capital letter: pip", answer: "Pip", accept: ["Pip"], image: "assets/img/write.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Where’s my car?", words: ["Where’s", "my", "car?"] },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It’s under the sofa.", words: ["It’s", "under", "the", "sofa."] },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Where’s the ball?", answer: "It’s in the tree.", options: ["It’s in the tree.", "It’s a tree.", "Yes, it is."], image: "assets/img/tree.webp" },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "Which one is at the park?", answer: "slide", options: ["slide", "sofa", "queen"], image: "assets/img/slide.webp" },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "Which word starts with s?", answer: "swing", options: ["swing", "tree", "goal"], image: "assets/img/swing.webp" },
    { id: "mx-04", lesson: "mix", mode: "tf", prompt: "True or False: Pip has his ball now.", passage: "Rosy: Look! It’s in the tree! Pip: Woof! Thank you, Tim!", answer: "True", image: "assets/img/found.webp" },
    { id: "mx-05", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "It’s under the hat.", words: ["It’s", "under", "the", "hat."] },
    { id: "mx-06", lesson: "mix", mode: "mc", prompt: "Is it on the seesaw? No, it ___.", answer: "isn’t", options: ["isn’t", "is", "not"], image: "assets/img/seesaw.webp" },
    { id: "mx-07", lesson: "mix", mode: "blank", prompt: "Where’s the frisbee? It’s ___ the pool. (ở trong)", answer: "in", accept: ["in"], image: "assets/img/pool.webp" },
    { id: "mx-08", lesson: "mix", mode: "mc", prompt: "Which one is right?", answer: "Billy is on the slide.", options: ["Billy is on the slide.", "billy is on the slide.", "Billy on is the slide."], image: "assets/img/slide.webp", hint: "Names start with a big letter." },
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
    questions: QUESTIONS,
  };
})();
