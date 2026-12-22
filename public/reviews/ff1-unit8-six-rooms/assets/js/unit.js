/* Six Rooms, Family and Friends 1 (Cali Book 1) Unit 8 “Where’s Grandma?” (Student Book pages 64–69).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/gingerbread.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the lesson outline in public/Lesson-Guide.csv (Book 1, Unit 8): rooms (kitchen, living room, dining room,
   bedroom, bathroom, yard); Where…? Is he/she…? Are they…? with short answers; the song “Come into my house” (upstairs,
   downstairs, house, apartment, front door); the sound sh (shoes, sheep, fish); Andy’s webpage about his apartment;
   listening for where rooms are, and the vowels. The Student Book pages were not available as text, so the story, the
   chants, the webpage text and the listening lines are our own short texts built from those words. The book's song is
   named by its title and its words only: its lyrics are not copied or made up here. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras
     (extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims: the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* questions: multiple choice, true/false, typed, scramble */
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* icing pink and candy mint lead; ginger brown is the accent; a raspberry-jam deep carries white text */
  const colors = { deep: "#9a1f6e", accent1: "#ffc4d8", accent2: "#8f4a1c", accent3: "#a6e8d2", accent4: "#1d6b84", paper: "#fff7f1", ink: "#3a1c12" };

  /* the six rooms of the house: word, Vietnamese, picture */
  const ROOMS = [["kitchen", "nhà bếp", "kitchen"], ["living room", "phòng khách", "living-room"], ["dining room", "phòng ăn", "dining-room"],
    ["bedroom", "phòng ngủ", "bedroom"], ["bathroom", "phòng tắm", "bathroom"], ["yard", "sân", "yard"]];
  const ROOM_LINES = [["Mom is in the kitchen.", "Mẹ ở trong bếp."], ["Dad is in the living room.", "Bố ở phòng khách."], ["We eat in the dining room.", "Chúng mình ăn ở phòng ăn."],
    ["My bed is in the bedroom.", "Giường của mình ở phòng ngủ."], ["Tim is in the bathroom.", "Tim ở trong phòng tắm."], ["Grandma is in the yard.", "Bà ở ngoài sân."]];
  const ROOM_ZOOM = [[52, 40, 2.2], [46, 52, 2.1], [50, 48, 2.2], [42, 56, 2.0], [55, 46, 2.3], [48, 60, 2.0]];
  /* the people who hide: name, pronoun, verb, Vietnamese name, picture */
  const PEOPLE = [["Grandma", "She", "is", "Bà", "she"], ["Dad", "He", "is", "Bố", "dad"], ["Tim and Billy", "They", "are", "Tim và Billy", "they"]];

  const story = {
    title: "Where’s Grandma?", titleVi: "Bà đâu rồi?", right: ["Mom", "Dad", "Tim", "Grandma"],
    source: "Our own story with the unit’s words (the book’s story is not copied here).",
    panels: [
      { image: img("story-1"), alt: "Rosy and Billy in the hall of their little house; Rosy holds a cake box with a pink ribbon", lines: [
        ["Rosy", "Look! A cake for Grandma. Where’s Grandma?", "Nhìn này! Một cái bánh cho bà. Bà đâu rồi?"],
        ["Billy", "Is she in the kitchen?", "Bà ở trong bếp à?"]] },
      { image: img("story-2"), alt: "In the kitchen Mom stirs a pot; Rosy and Billy look in at the door", lines: [
        ["Mom", "No, she isn’t. Look in the living room.", "Không, bà không ở đây. Các con tìm ở phòng khách xem."]] },
      { image: img("story-3"), alt: "In the living room Dad reads in an armchair; Rosy asks him, Billy peeks behind the sofa", lines: [
        ["Rosy", "Dad, is Grandma in the living room?", "Bố ơi, bà có ở phòng khách không ạ?"],
        ["Dad", "No, she isn’t. Is she in the bedroom?", "Không, bà không ở đây. Bà ở phòng ngủ à?"]] },
      { image: img("story-4"), alt: "Upstairs: Billy looks in an empty bedroom; Tim with a toothbrush stands at the bathroom door", lines: [
        ["Billy", "She isn’t in the bedroom!", "Bà không ở phòng ngủ!"],
        ["Rosy", "Tim, is Grandma in the bathroom?", "Anh Tim ơi, bà có ở phòng tắm không?"],
        ["Tim", "No, she isn’t.", "Không, bà không ở đây."]] },
      { image: img("story-5"), alt: "Rosy and Billy look out of the back window: Grandma and Grandpa plant flowers in the yard and wave", lines: [
        ["Billy", "Look! There she is! She’s in the yard!", "Nhìn kìa! Bà kia rồi! Bà ở ngoài sân!"],
        ["Grandma", "Hello! Oh, a cake! Thank you!", "Chào các cháu! Ôi, bánh! Cảm ơn các cháu!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 64) ---------- */
    {
      id: "1", title: "Where’s Grandma?", titleVi: "Bà đâu rồi?", sub: "Six rooms, one cake, and no Grandma. Look room by room!", subVi: "Sáu căn phòng, một chiếc bánh, mà không thấy bà. Tìm từng phòng nào!",
      stop: img("story-1"), page: 64, cols: 3,
      words: ROOMS.map(([word, vi, pic], i) => w(word, vi, pic, ROOM_LINES[i][0], ROOM_LINES[i][1], { zoom: ROOM_ZOOM[i] })),
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Where’s Grandma?", titleVi: "Bà đâu rồi?", formula: "Where’s + person?",
          arrows: [["Where is", "Where’s", "Viết ngắn: Where’s."], ["person", "Grandma", "Hỏi một người đang ở đâu."]],
          en: "Ask where a person is.", vi: "Hỏi một người đang ở đâu.", image: img("story-1"),
          examples: [["Where’s Grandma?", "Bà đâu rồi?"], ["Where’s Dad?", "Bố đâu rồi?"]] },
        { step: "Step 2 · Is she…? · Có phải…?", title: "Is she in the kitchen?", titleVi: "Bà ở trong bếp à?", formula: "Is + she + in the + room? → No, + she isn’t.",
          arrows: [["Grandma", "she", "Bà là nữ → dùng she."], ["room", "in the kitchen", "Trước tên phòng: in the."], ["is not", "isn’t", "Không phải: No, she isn’t."]],
          en: "Ask about one room. Answer No, she isn’t.", vi: "Hỏi về một phòng. Trả lời No, she isn’t.", image: img("story-3"),
          examples: [["Is she in the kitchen?", "Bà ở trong bếp à?"], ["No, she isn’t.", "Không, bà không ở đó."]] },
        { step: "Step 3 · Found! · Tìm thấy!", title: "She’s in the yard!", titleVi: "Bà ở ngoài sân!", formula: "She’s + in the + room.",
          arrows: [["She is", "She’s", "Viết ngắn: She’s."], ["Look!", "There she is!", "Tìm thấy rồi thì nói There she is!"]],
          en: "Say the room when you find her.", vi: "Tìm thấy bà thì nói bà ở phòng nào.", image: img("story-5"),
          examples: [["There she is! She’s in the yard!", "Bà kia rồi! Bà ở ngoài sân!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Ask", build: [["[ask:Where’s]", "ở đâu"], ["[who:Grandma]?", "bà"]], vi: "Bà đâu rồi?" },
        { step: 1, pair: ["Where’s", "Where is"], vi: "Where’s là cách viết ngắn của Where is.", say: "Where’s. Where is." },
        { step: 2, image: img("story-2"), top: "Is she…?", build: [["[be:Is]", "có phải"], ["[who:she]", "bà"], ["[key:in]", "ở trong"], ["[plain:the kitchen]?", "nhà bếp"]], vi: "Bà ở trong bếp à?" },
        { step: 2, image: img("story-3"), top: "No!", line: "[plain:No,] [who:she] [be:isn’t].", vi: "Không, bà không ở đó." },
        { step: 3, image: img("story-5"), top: "Found!", build: [["[who:She|be:’s]", "bà ở"], ["[key:in]", "trong"], ["[plain:the yard]!", "sân"]], vi: "Bà ở ngoài sân!" },
        { step: 2, image: img("bathroom"), ask: { q: "[be:Is] [who:she] [key:in] [plain:the bathroom]?", a: "[plain:No,] [who:she] [be:isn’t]." }, vi: "Bà ở phòng tắm à?", aVi: "Không, bà không ở đó." },
      ] },
      story,
      oops: { wrong: "Where Grandma?", right: "Where’s Grandma?", tip: "Ask with Where’s: Where is.", tipVi: "Hỏi bằng Where’s (Where is), đừng quên ’s." },
    },

    /* ---------- Lesson 2 · Grammar (page 65) ---------- */
    {
      id: "2", title: "Is he in the bedroom?", titleVi: "Ông ấy ở phòng ngủ à?", sub: "He, she or they? Ask and answer where people are.", subVi: "He, she hay they? Hỏi và trả lời mọi người đang ở đâu.",
      stop: img("she"), page: 65, cols: 3,
      words: [
        w("she", "cô ấy, bà ấy (nữ)", "she", "She’s in the kitchen.", "Bà ấy ở trong bếp."),
        w("he", "anh ấy, ông ấy (nam)", "he", "He’s in the bedroom.", "Ông ấy ở phòng ngủ."),
        w("they", "họ, các bạn ấy", "they", "They’re in the yard.", "Các bạn ấy ở ngoài sân."),
        w("Where’s …?", "… ở đâu?", "where", "Where’s Dad?", "Bố ở đâu?", { say: "Where’s Dad?" }),
        w("Yes, she is.", "Đúng vậy.", "yes-she-is", "Is she in the dining room? Yes, she is.", "Bà ở phòng ăn à? Đúng vậy."),
        w("No, he isn’t.", "Không phải.", "no-he-isnt", "Is he in the bathroom? No, he isn’t.", "Ông ở phòng tắm à? Không phải."),
      ],
      grammar: { title: "Where’s …? Is he / she …? Are they …?", titleVi: "… ở đâu? Có phải … ở …?", steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Where’s Grandma? She’s in the kitchen.", titleVi: "Bà đâu rồi? Bà ở trong bếp.", formula: "Where’s + person? → He’s / She’s + in the + room.",
          arrows: [["Grandma", "She", "Người nữ → She."], ["Grandpa", "He", "Người nam → He."], ["She is", "She’s", "Viết ngắn: She’s, He’s."]],
          en: "Use he for a boy or a man, she for a girl or a woman.", vi: "Dùng he cho nam, she cho nữ.", images: [img("she"), img("he")],
          examples: [["Where’s Grandma? She’s in the kitchen.", "Bà đâu rồi? Bà ở trong bếp."], ["Where’s Grandpa? He’s in the bedroom.", "Ông đâu rồi? Ông ở phòng ngủ."]] },
        { step: "Step 2 · Is…? · Có phải…?", title: "Is he in the bathroom? No, he isn’t.", titleVi: "Ông ở phòng tắm à? Không phải.", formula: "Is + he / she + in the + room? → Yes, + he / she + is. / No, + he / she + isn’t.",
          arrows: [["He’s in the bathroom.", "Is he in the bathroom?", "Muốn hỏi: đưa Is lên đầu."], ["is not", "isn’t", "isn’t là viết tắt của is not."], ["Yes, she’s.", "Yes, she is.", "Trả lời Yes thì không viết tắt."]], fix: [2],
          en: "Ask with Is. Answer Yes, she is or No, she isn’t.", vi: "Hỏi bằng Is. Trả lời Yes, she is hoặc No, she isn’t.", images: [img("yes-she-is"), img("no-he-isnt")],
          examples: [["Is she in the dining room? Yes, she is.", "Bà ở phòng ăn à? Đúng vậy."], ["Is he in the bathroom? No, he isn’t.", "Ông ở phòng tắm à? Không phải."]] },
        { step: "Step 3 · They · Họ", title: "Where are Tim and Billy? They’re in the yard.", titleVi: "Tim và Billy đâu rồi? Các bạn ấy ở ngoài sân.", formula: "Where are + people? → They’re + in the + room.\nAre + they + in the + room? → Yes, + they are. / No, + they aren’t.",
          arrows: [["Tim and Billy", "They", "Hai người trở lên → They."], ["Where’s Tim and Billy?", "Where are Tim and Billy?", "Nhiều người → dùng are."], ["are not", "aren’t", "No, they aren’t."]], fix: [1],
          en: "Two or more people: they and are.", vi: "Hai người trở lên: dùng they và are.", image: img("they"),
          examples: [["Where are Tim and Billy? They’re in the yard.", "Tim và Billy đâu rồi? Các bạn ấy ở ngoài sân."], ["Are they in the kitchen? No, they aren’t.", "Các bạn ấy ở trong bếp à? Không phải."]] },
      ], slides: [
        { step: 1, images: [img("she"), img("he")], top: "He or she?", line: "[who:Grandma] → [who:she]", line2: "[who:Grandpa] → [who:he]", vi: "Bà → she. Ông → he.", say: "Grandma, she. Grandpa, he." },
        { step: 1, image: img("she"), top: "Where?", build: [["[ask:Where’s]", "ở đâu"], ["[who:Grandma]?", "bà"]], vi: "Bà đâu rồi?" },
        { step: 1, image: img("she"), top: "She’s …", build: [["[who:She|be:’s]", "bà ở"], ["[key:in]", "trong"], ["[plain:the kitchen].", "nhà bếp"]], vi: "Bà ở trong bếp." },
        { step: 1, image: img("he"), top: "He’s …", line: "[who:He|be:’s] [key:in] [plain:the bedroom].", vi: "Ông ở phòng ngủ." },
        { step: 2, image: img("no-he-isnt"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "ông"], ["[key:in]", "ở trong"], ["[plain:the bathroom]?", "phòng tắm"]], vi: "Ông ở phòng tắm à?" },
        { step: 2, image: img("no-he-isnt"), top: "No", line: "[plain:No,] [who:he] [be:isn’t].", vi: "Không phải." },
        { step: 2, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 2, bad: "Yes, she’s.", line: "[plain:Yes,] [who:she] [be:is].", vi: "Trả lời Yes thì nói đủ: she is." },
        { step: 3, image: img("they"), top: "They", build: [["[ask:Where]", "ở đâu"], ["[be:are]", "là"], ["[who:Tim and Billy]?", "Tim và Billy"]], vi: "Tim và Billy đâu rồi?" },
        { step: 3, image: img("they"), top: "They’re …", line: "[who:They|be:’re] [key:in] [plain:the yard].", vi: "Các bạn ấy ở ngoài sân." },
        { step: 3, pair: ["They’re", "They are"], vi: "They’re là cách viết ngắn của They are.", say: "They’re. They are." },
        { step: 3, bad: "Where’s Tim and Billy?", line: "[ask:Where] [be:are] [who:Tim and Billy]?", vi: "Hai người → Where are." },
        { step: 2, image: img("dining-room"), ask: { q: "[be:Is] [who:she] [key:in] [plain:the dining room]?", a: "[plain:Yes,] [who:she] [be:is]." }, vi: "Bà ở phòng ăn à?", aVi: "Đúng vậy." },
        { step: 3, image: img("kitchen"), ask: { q: "[be:Are] [who:they] [key:in] [plain:the kitchen]?", a: "[plain:No,] [who:they] [be:aren’t]." }, vi: "Các bạn ấy ở trong bếp à?", aVi: "Không phải." },
      ] },
      builder: {
        how: "Pick a person and a room, then tap the lines to hear them.", howVi: "Chọn một người và một phòng, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: PEOPLE.map(([name, , , , pic]) => ({ label: name, image: img(pic) })) },
          { label: "Which room?", labelVi: "Phòng nào?", options: ROOMS.map(([room, , pic]) => ({ label: room, image: img(pic) })) },
        ],
        rows: PEOPLE.flatMap(([name, pro, be, nameVi], i) => ROOMS.map(([room, roomVi, pic], j) => ({
          pick: [i, j],
          q: be === "are" ? `[ask:Where] [be:are] [who:${name}]?` : `[ask:Where’s] [who:${name}]?`,
          a: `[who:${pro}|be:${be === "are" ? "’re" : "’s"}] [key:in] [plain:the ${room}].`,
          qVi: `${nameVi} đâu rồi?`, aVi: `${pro === "They" ? "Các bạn ấy" : nameVi} ở ${roomVi}.`, image: img(pic),
        }))),
        legend: [["ask", "Where"], ["be", "is / are"], ["who", "he / she / they"], ["key", "in"], ["plain", "the room"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      /* the hide-and-seek house (the page's signature and the presentation's knock slide): who hides and in which room */
      seek: {
        title: "Hide and seek", titleVi: "Trốn tìm",
        how: "Someone is hiding. Tap a room and ask: Is she in the …?", howVi: "Có người đang trốn. Chạm vào một phòng và hỏi: Is she in the …?",
        rounds: [["Grandma", "she", "dining-room"], ["Dad", "he", "bathroom"], ["Tim and Billy", "they", "yard"], ["Grandpa", "he", "bedroom"]],
      },
      oops: { wrong: "Is Tim and Billy in the yard?", right: "Are Tim and Billy in the yard?", tip: "Two people: ask with Are.", tipVi: "Hai người thì hỏi bằng Are." },
    },

    /* ---------- Lesson 3 · Song and words (page 66) ---------- */
    {
      id: "3", title: "Come into my house", titleVi: "Mời vào nhà mình", sub: "Up the stairs, down the stairs, and in at the front door.", subVi: "Lên cầu thang, xuống cầu thang, và vào qua cửa trước.",
      stop: img("song"), page: 66, cols: 3,
      words: [
        w("upstairs", "ở tầng trên", "upstairs", "Billy is upstairs.", "Billy ở tầng trên.", { zoom: [50, 30, 2.1] }),
        w("downstairs", "ở tầng dưới", "downstairs", "Rosy is downstairs.", "Rosy ở tầng dưới.", { zoom: [50, 66, 2.1] }),
        w("house", "ngôi nhà", "house", "This is my house.", "Đây là nhà của mình.", { zoom: [50, 46, 1.9] }),
        w("apartment", "căn hộ", "apartment", "I live in an apartment.", "Mình sống trong một căn hộ.", { zoom: [56, 40, 2.0] }),
        w("front door", "cửa trước", "front-door", "Come in! This is the front door.", "Mời vào! Đây là cửa trước.", { zoom: [50, 50, 2.2] }),
      ],
      song: {
        title: "Come into my house", titleVi: "Mời vào nhà mình", page: 66,
        note: "The words and the music are in the Student Book on page 66. Sing it from the book; tap each word when you hear it.",
        noteVi: "Lời và nhạc có trong sách học sinh trang 66. Hát theo sách; nghe thấy từ nào thì chạm vào từ đó.",
        listenFor: ["house", "front door", "upstairs", "downstairs", "apartment"],
        image: img("song"),
      },
      chant: {
        title: "Up and down", titleVi: "Lên rồi xuống", image: img("up-down"),
        lines: [["Up, up, up the stairs.", "Lên, lên, lên cầu thang."], ["Where’s Billy? He’s upstairs!", "Billy đâu rồi? Bạn ấy ở tầng trên!"],
          ["Down, down, down the stairs.", "Xuống, xuống, xuống cầu thang."], ["Where’s Rosy? She’s downstairs!", "Rosy đâu rồi? Bạn ấy ở tầng dưới!"],
          ["Knock, knock! The front door!", "Cốc, cốc! Cửa trước!"], ["Come into my house!", "Mời vào nhà mình!"]],
        note: "Our own chant with the song’s words (it is not the book’s song).", noteVi: "Bài vè tự viết với các từ của bài hát (không phải bài hát trong sách).",
      },
      grammar: { title: "upstairs, downstairs; a house, an apartment", titleVi: "tầng trên, tầng dưới; nhà, căn hộ", steps: [
        { step: "Step 1 · Up or down · Trên hay dưới", title: "He’s upstairs.", titleVi: "Bạn ấy ở tầng trên.", formula: "He’s / She’s + upstairs / downstairs.",
          arrows: [["He’s in the upstairs.", "He’s upstairs.", "upstairs không cần in the."], ["bedroom", "upstairs", "Phòng ngủ ở tầng trên → He’s upstairs."], ["kitchen", "downstairs", "Bếp ở tầng dưới → She’s downstairs."]], fix: [0],
          en: "Say upstairs or downstairs with no in the.", vi: "Nói upstairs hoặc downstairs, không cần in the.", images: [img("upstairs"), img("downstairs")],
          examples: [["Where’s Billy? He’s upstairs.", "Billy đâu rồi? Bạn ấy ở tầng trên."], ["Where’s Rosy? She’s downstairs.", "Rosy đâu rồi? Bạn ấy ở tầng dưới."]] },
        { step: "Step 2 · My home · Nhà em", title: "I live in a house.", titleVi: "Mình sống trong một ngôi nhà.", formula: "I live in + a house / an apartment.",
          arrows: [["house", "a house", "house bắt đầu bằng h → a."], ["a apartment", "an apartment", "apartment bắt đầu bằng a → an."]], fix: [1],
          en: "Say an before a, e, i, o, u.", vi: "Đọc an trước từ bắt đầu bằng a, e, i, o, u.", images: [img("house"), img("apartment")],
          examples: [["I live in a house.", "Mình sống trong một ngôi nhà."], ["I live in an apartment.", "Mình sống trong một căn hộ."], ["Come into my house!", "Mời vào nhà mình!"]] },
      ], slides: [
        { step: 1, image: img("upstairs"), top: "Up!", build: [["[who:He|be:’s]", "bạn ấy ở"], ["[key:upstairs].", "tầng trên"]], vi: "Bạn ấy ở tầng trên." },
        { step: 1, image: img("downstairs"), top: "Down!", line: "[who:She|be:’s] [key:downstairs].", vi: "Bạn ấy ở tầng dưới." },
        { step: 1, bad: "He’s in the upstairs.", line: "[who:He|be:’s] [key:upstairs].", vi: "upstairs không cần in the." },
        { step: 2, image: img("house"), top: "A house", build: [["[who:I]", "mình"], ["[be:live]", "sống"], ["[key:in]", "trong"], ["[plain:a house].", "một ngôi nhà"]], vi: "Mình sống trong một ngôi nhà." },
        { step: 2, images: [img("house"), img("apartment")], top: "a or an", line: "[plain:a] [key:house]", line2: "[plain:an] [key:apartment]", vi: "a house nhưng an apartment." },
        { step: 2, image: img("front-door"), top: "Come in!", line: "[be:Come] [key:into] [plain:my house]!", vi: "Mời vào nhà mình!" },
        { step: 1, image: img("upstairs"), ask: { q: "[ask:Where’s] [who:Billy]?", a: "[who:He|be:’s] [key:upstairs]." }, vi: "Billy đâu rồi?", aVi: "Bạn ấy ở tầng trên." },
        { step: 2, image: img("apartment"), ask: { q: "[who:I] [be:live] [key:in] [plain:… apartment].", a: "[who:I] [be:live] [key:in] [plain:an apartment]." }, vi: "a hay an?", aVi: "Mình sống trong một căn hộ." },
      ] },
      oops: { wrong: "She’s in the downstairs.", right: "She’s downstairs.", tip: "No in the before upstairs and downstairs.", tipVi: "Không dùng in the trước upstairs và downstairs." },
    },

    /* ---------- Lesson 4 · Phonics: sh (page 67) ---------- */
    {
      id: "4", title: "Shh! The sheep!", titleVi: "Suỵt! Con cừu!", sub: "The sound sh: shoes, sheep, fish, dish, shower.", subVi: "Âm sh: shoes, sheep, fish, dish, shower.",
      stop: img("sh-chant"), page: 67, cols: 3,
      words: [
        w("shoes", "đôi giày", "shoes", "Where are my shoes?", "Giày của mình đâu rồi?", { zoom: [50, 56, 2.0] }),
        w("sheep", "con cừu", "sheep", "The sheep is in the shower.", "Con cừu ở trong vòi sen.", { zoom: [44, 40, 2.2] }),
        w("fish", "con cá", "fish", "The fish is in the dish.", "Con cá ở trong đĩa.", { zoom: [56, 48, 2.3] }),
        w("dish", "cái đĩa", "dish", "A fish on a dish!", "Một con cá trên đĩa!", { zoom: [50, 52, 2.0] }),
        w("shower", "vòi sen", "shower", "The shower is in the bathroom.", "Vòi sen ở trong phòng tắm.", { zoom: [50, 30, 2.2] }),
      ],
      chant: {
        title: "Shh! The sheep!", titleVi: "Suỵt! Con cừu!", image: img("sh-chant"),
        lines: [["Shh, shh, shh!", "Suỵt, suỵt, suỵt!"], ["The sheep is in the shower.", "Con cừu ở trong vòi sen."], ["Shh, shh, shh!", "Suỵt, suỵt, suỵt!"], ["The fish is in the dish.", "Con cá ở trong đĩa."],
          ["Shoes, shoes, shoes!", "Giày, giày, giày!"], ["Where are my shoes?", "Giày của mình đâu rồi?"], ["Shh! They’re in the shower!", "Suỵt! Chúng ở trong vòi sen!"]],
        find: "Read the chant again. Tap every word with sh.", findVi: "Đọc lại bài vè. Chạm vào mọi từ có sh.",
        note: "Our own chant with the lesson’s sh words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với các từ có sh của bài.",
      },
      sort: {
        title: "Where is sh?", titleVi: "sh nằm ở đâu?", how: "Tap a word, then tap where sh is: at the start or at the end.", howVi: "Chạm vào một từ, rồi chọn sh ở đầu từ hay cuối từ.",
        bins: [["at the start", "ở đầu từ"], ["at the end", "ở cuối từ"]],
        items: [["shoes", "shoes", 0], ["fish", "fish", 1], ["sheep", "sheep", 0], ["dish", "dish", 1], ["shower", "shower", 0], ["she", "she", 0]],
      },
      grammar: { title: "The sound sh", titleVi: "Âm sh", steps: [
        { step: "Step 1 · Start · Đầu từ", title: "sh at the start", titleVi: "sh ở đầu từ", formula: "sh + letters",
          arrows: [["_ eep", "sheep", "Thêm sh ở đầu: sh-eep."], ["_ oes", "shoes", "Đọc: sh-oes, shoes."], ["_ e", "she", "she cũng bắt đầu bằng sh."]],
          en: "Say sh like this: shh! Be quiet!", vi: "Đọc sh như khi bảo ai đó im lặng: suỵt!", images: [img("sheep"), img("shoes"), img("shower")],
          examples: [["sheep, shoes, shower, she", "con cừu, đôi giày, vòi sen, cô ấy"]] },
        { step: "Step 2 · End · Cuối từ", title: "sh at the end", titleVi: "sh ở cuối từ", formula: "letters + sh",
          arrows: [["fi _", "fish", "sh ở cuối: fi-sh."], ["di _", "dish", "sh ở cuối: di-sh."]],
          en: "sh can be at the end, too.", vi: "sh cũng có thể ở cuối từ.", images: [img("fish"), img("dish")],
          examples: [["fish, dish", "con cá, cái đĩa"], ["The fish is in the dish.", "Con cá ở trong đĩa."]] },
      ], slides: [
        { step: 1, images: [img("sheep"), img("shoes")], top: "sh", build: [["[key:sh]", "âm sh"], ["[key:sh|plain:eep]", "sheep"], ["[key:sh|plain:oes]", "shoes"]], vi: "sh đọc như khi nói suỵt!" },
        { step: 1, image: img("shower"), top: "Start", line: "[plain:The] [key:sh|plain:eep] [be:is] [plain:in the] [key:sh|plain:ower].", vi: "Con cừu ở trong vòi sen." },
        { step: 2, image: img("fish"), top: "End", line: "[plain:fi|key:sh]", vi: "sh ở cuối từ fish." },
        { step: 2, image: img("dish"), top: "End", line: "[plain:The] [plain:fi|key:sh] [be:is] [plain:in the] [plain:di|key:sh].", vi: "Con cá ở trong đĩa." },
        { step: 1, image: img("sheep"), ask: { q: "[plain:_ eep]", a: "[key:sh|plain:eep]" }, vi: "Thêm âm nào để thành con cừu?", aVi: "sheep: con cừu." },
        { step: 2, image: img("dish"), ask: { q: "[plain:di _]", a: "[plain:di|key:sh]" }, vi: "Thêm âm nào để thành cái đĩa?", aVi: "dish: cái đĩa." },
      ] },
      oops: { right: "sh = sheep, shoes, fish", rightVi: "sh: sheep, shoes, fish", tip: "s and h together make one quiet sound: sh.", tipVi: "Hai chữ s và h đi cùng nhau tạo thành một âm: sh." },
    },

    /* ---------- Lesson 5 · Reading (page 68) ---------- */
    {
      id: "5", title: "Andy’s webpage", titleVi: "Trang web của Andy", sub: "Read Andy’s webpage. Who is in which room?", subVi: "Đọc trang web của Andy. Ai ở phòng nào?",
      stop: img("webpage"), page: 68, cols: 4,
      words: [
        w("webpage", "trang web", "webpage", "This is my webpage.", "Đây là trang web của mình.", { zoom: [50, 44, 2.0] }),
        w("cat", "con mèo", "cat", "Where’s my cat?", "Con mèo của mình đâu rồi?", { zoom: [50, 42, 2.3] }),
        w("big", "to, lớn", "big", "This house is big.", "Ngôi nhà này to."),
        w("small", "nhỏ", "small", "My home is small.", "Nhà của mình nhỏ."),
      ],
      reading: {
        title: "Andy’s webpage: My home", titleVi: "Trang web của Andy: Nhà của mình", image: img("webpage"),
        source: "Lesson 5 reading: our own webpage text with the unit’s words (the book’s text is not copied here).",
        before: "What can you see on Andy’s webpage? Guess!", beforeVi: "Em thấy gì trên trang web của Andy? Đoán xem!",
        guesses: [["a kitchen", "kitchen", true], ["a yard", "yard", false], ["a cat", "cat", true], ["a bedroom", "bedroom", true]],
        parts: [
          { head: "Hello!", image: img("andy"), en: "Hello! I’m Andy. This is my webpage. This is my home. It’s an apartment.", vi: "Xin chào! Mình là Andy. Đây là trang web của mình. Đây là nhà của mình. Đó là một căn hộ.", find: "It’s an apartment." },
          { head: "My apartment", image: img("andy-apartment"), en: "My apartment is upstairs. My home is small, but I love it!", vi: "Căn hộ của mình ở tầng trên. Nhà mình nhỏ, nhưng mình rất yêu nó!", find: "My home is small" },
          { head: "The kitchen", image: img("andy-kitchen"), en: "This is the kitchen. My mom is in the kitchen.", vi: "Đây là nhà bếp. Mẹ mình ở trong bếp.", find: "My mom is in the kitchen." },
          { head: "The living room", image: img("andy-living"), en: "This is the living room. My dad is in the living room.", vi: "Đây là phòng khách. Bố mình ở phòng khách.", find: "My dad is in the living room." },
          { head: "My bedroom", image: img("andy-bedroom"), en: "This is my bedroom. Where’s my cat? She’s in my bedroom!", vi: "Đây là phòng ngủ của mình. Con mèo của mình đâu rồi? Nó ở trong phòng ngủ của mình!", find: "She’s in my bedroom!" },
        ],
        /* after reading: is it on the webpage? the words that prove it */
        checks: [
          { line: "Andy lives in a house.", vi: "Andy sống trong một ngôi nhà.", answer: false, proof: "It’s an apartment." },
          { line: "Andy’s apartment is upstairs.", vi: "Căn hộ của Andy ở tầng trên.", answer: true, proof: "My apartment is upstairs." },
          { line: "Andy’s mom is in the kitchen.", vi: "Mẹ của Andy ở trong bếp.", answer: true, proof: "My mom is in the kitchen." },
          { line: "The cat is in the living room.", vi: "Con mèo ở phòng khách.", answer: false, proof: "She’s in my bedroom!" },
        ],
      },
      grammar: { title: "This is the kitchen. My mom is in the kitchen.", titleVi: "Đây là nhà bếp. Mẹ mình ở trong bếp.", steps: [
        { step: "Step 1 · Show · Giới thiệu", title: "This is the kitchen.", titleVi: "Đây là nhà bếp.", formula: "This is + the + room.",
          arrows: [["room", "the kitchen", "Thêm the trước tên phòng."], ["This is the bedroom.", "This is my bedroom.", "Phòng của mình thì dùng my."]],
          en: "Show a room on your webpage.", vi: "Giới thiệu một căn phòng trên trang web.", image: img("andy-kitchen"),
          examples: [["This is the kitchen.", "Đây là nhà bếp."], ["This is my bedroom.", "Đây là phòng ngủ của mình."]] },
        { step: "Step 2 · Who’s where · Ai ở đâu", title: "My mom is in the kitchen.", titleVi: "Mẹ mình ở trong bếp.", formula: "My + person + is + in the + room.",
          arrows: [["My mom is in the kitchen.", "She’s in the kitchen.", "Nói lại lần nữa: My mom → She’s."], ["My dad is in the living room.", "He’s in the living room.", "My dad → He’s."]],
          en: "Say who is in each room.", vi: "Nói ai đang ở phòng nào.", image: img("andy-living"),
          examples: [["My mom is in the kitchen.", "Mẹ mình ở trong bếp."], ["My dad is in the living room.", "Bố mình ở phòng khách."]] },
        { step: "Step 3 · Big or small · To hay nhỏ", title: "My home is small.", titleVi: "Nhà mình nhỏ.", formula: "My home + is + big / small.",
          arrows: [["My home is small.", "It’s small.", "Nói lại: My home → It’s."], ["big", "small", "big và small trái nghĩa nhau."]],
          en: "Say if your home is big or small.", vi: "Nói nhà em to hay nhỏ.", images: [img("big"), img("small")],
          examples: [["My home is small.", "Nhà mình nhỏ."], ["This house is big.", "Ngôi nhà này to."]] },
      ], slides: [
        { step: 1, image: img("andy-kitchen"), top: "This is …", build: [["[ask:This is]", "đây là"], ["[plain:the kitchen].", "nhà bếp"]], vi: "Đây là nhà bếp." },
        { step: 1, image: img("andy-bedroom"), top: "my", line: "[ask:This is] [who:my] [plain:bedroom].", vi: "Đây là phòng ngủ của mình." },
        { step: 2, image: img("andy-kitchen"), top: "Who’s where?", build: [["[who:My mom]", "mẹ mình"], ["[be:is]", "thì"], ["[key:in]", "ở trong"], ["[plain:the kitchen].", "nhà bếp"]], vi: "Mẹ mình ở trong bếp." },
        { step: 2, image: img("andy-living"), top: "→ He’s", pair: ["My dad is …", "He’s …"], mark: "→", vi: "My dad → He’s.", say: "My dad is in the living room. He’s in the living room." },
        { step: 3, images: [img("big"), img("small")], top: "big, small", line: "[plain:This house] [be:is] [key:big].", line2: "[who:My home] [be:is] [key:small].", vi: "Ngôi nhà này to. Nhà mình nhỏ." },
        { step: 2, image: img("andy-bedroom"), ask: { q: "[ask:Where’s] [who:Andy’s cat]?", a: "[who:She|be:’s] [key:in] [plain:the bedroom]." }, vi: "Con mèo của Andy đâu rồi?", aVi: "Nó ở trong phòng ngủ." },
        { step: 3, image: img("andy-apartment"), ask: { q: "[be:Is] [who:Andy’s home] [key:big]?", a: "[plain:No,] [who:it] [be:isn’t]. [who:It|be:’s] [key:small]." }, vi: "Nhà của Andy có to không?", aVi: "Không. Nó nhỏ." },
      ] },
      oops: { wrong: "My mom is in kitchen.", right: "My mom is in the kitchen.", tip: "Say in the before the room.", tipVi: "Nhớ nói in the trước tên phòng." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 69) ---------- */
    {
      id: "6", title: "My home", titleVi: "Nhà của em", sub: "Listen: upstairs or downstairs? Find the vowels and write about your home.", subVi: "Nghe: tầng trên hay tầng dưới? Tìm nguyên âm và viết về nhà em.",
      stop: img("listen"), page: 69, cols: 4,
      words: [
        w("home", "nhà, tổ ấm", "home", "This is my home.", "Đây là nhà của mình.", { zoom: [50, 50, 1.9] }),
        w("stairs", "cầu thang", "stairs", "Go up the stairs.", "Đi lên cầu thang.", { zoom: [46, 54, 2.1] }),
        w("window", "cửa sổ", "window", "Look in the window!", "Nhìn vào cửa sổ kìa!", { zoom: [50, 44, 2.2] }),
        w("roof", "mái nhà", "roof", "The roof is red.", "Mái nhà màu đỏ.", { zoom: [50, 26, 2.0] }),
      ],
      listen: {
        title: "Listen: upstairs or downstairs?", titleVi: "Nghe: tầng trên hay tầng dưới?", image: img("listen"),
        how: "Tap a room to hear where it is. Then choose upstairs or downstairs.", howVi: "Chạm vào phòng để nghe nó ở đâu. Rồi chọn tầng trên hay tầng dưới.",
        items: [
          ["kitchen", "kitchen", "downstairs", "Where’s the kitchen? It’s downstairs.", "Nhà bếp ở đâu? Ở tầng dưới."],
          ["bathroom", "bathroom", "upstairs", "Where’s the bathroom? It’s upstairs.", "Phòng tắm ở đâu? Ở tầng trên."],
          ["living room", "living-room", "downstairs", "Where’s the living room? It’s downstairs.", "Phòng khách ở đâu? Ở tầng dưới."],
          ["bedroom", "bedroom", "upstairs", "Where’s the bedroom? It’s upstairs.", "Phòng ngủ ở đâu? Ở tầng trên."],
          ["dining room", "dining-room", "downstairs", "Where’s the dining room? It’s downstairs.", "Phòng ăn ở đâu? Ở tầng dưới."],
        ],
        note: "Our own listening lines with the unit’s words (no book audio here).", noteVi: "Lời nghe tự viết với các từ của bài.",
      },
      vowels: {
        title: "Find the vowels", titleVi: "Tìm nguyên âm", how: "a, e, i, o and u are vowels. Tap every vowel in the word.", howVi: "a, e, i, o, u là nguyên âm. Chạm vào mọi nguyên âm trong từ.",
        words: [["bed", "bed-vowel"], ["yard", "yard"], ["kitchen", "kitchen"], ["house", "house"], ["bathroom", "bathroom"]],
      },
      writing: {
        title: "Write about my home", titleVi: "Viết về nhà em", image: img("my-home"),
        how: "Pick a room and upstairs or downstairs. Copy the sentence: a capital letter at the start, a full stop at the end.",
        howVi: "Chọn một phòng và tầng trên hay tầng dưới. Chép câu: viết hoa chữ đầu, chấm câu ở cuối.",
        rooms: [["bedroom", "phòng ngủ", "bedroom"], ["bathroom", "phòng tắm", "bathroom"], ["kitchen", "nhà bếp", "kitchen"], ["living room", "phòng khách", "living-room"]],
        places: [["upstairs", "ở tầng trên"], ["downstairs", "ở tầng dưới"]],
      },
      speak: { cue: "Where’s the bathroom?", cueVi: "Phòng tắm ở đâu?", reply: "It’s upstairs.", replyVi: "Ở tầng trên." },
      grammar: { title: "Where’s the kitchen? It’s downstairs.", titleVi: "Nhà bếp ở đâu? Ở tầng dưới.", steps: [
        { step: "Step 1 · Rooms · Phòng", title: "Where’s the kitchen? It’s downstairs.", titleVi: "Nhà bếp ở đâu? Ở tầng dưới.", formula: "Where’s + the + room? → It’s + upstairs / downstairs.",
          arrows: [["Where’s Grandma?", "Where’s the kitchen?", "Hỏi phòng: Where’s the + phòng?"], ["the kitchen", "It", "Một căn phòng → It."], ["It is", "It’s", "Viết ngắn: It’s."]],
          en: "Ask where a room is. Answer with It’s.", vi: "Hỏi một phòng ở đâu. Trả lời bằng It’s.", image: img("listen"),
          examples: [["Where’s the kitchen? It’s downstairs.", "Nhà bếp ở đâu? Ở tầng dưới."], ["Where’s the bathroom? It’s upstairs.", "Phòng tắm ở đâu? Ở tầng trên."]] },
        { step: "Step 2 · Vowels · Nguyên âm", title: "a, e, i, o, u", titleVi: "Năm nguyên âm", formula: "a + e + i + o + u",
          arrows: [["bed", "b e d", "Một nguyên âm: e."], ["kitchen", "k i tch e n", "Hai nguyên âm: i và e."], ["yard", "y a rd", "Một nguyên âm: a."]],
          en: "Every word has a vowel: a, e, i, o or u.", vi: "Mỗi từ đều có nguyên âm: a, e, i, o hoặc u.", images: [img("bed-vowel"), img("kitchen")],
          examples: [["bed: e", "giường: e"], ["kitchen: i, e", "nhà bếp: i, e"]] },
        { step: "Step 3 · Write · Viết", title: "My bedroom is upstairs.", titleVi: "Phòng ngủ của mình ở tầng trên.", formula: "My + room + is + upstairs / downstairs.",
          arrows: [["my bedroom is upstairs", "My bedroom is upstairs", "Chữ đầu câu viết hoa: My."], ["My bedroom is upstairs", "My bedroom is upstairs.", "Cuối câu có dấu chấm."]], fix: [0],
          en: "Start with a capital letter. End with a full stop.", vi: "Viết hoa chữ đầu câu. Cuối câu có dấu chấm.", image: img("my-home"),
          examples: [["My bedroom is upstairs.", "Phòng ngủ của mình ở tầng trên."], ["My kitchen is downstairs.", "Bếp nhà mình ở tầng dưới."]] },
      ], slides: [
        { step: 1, image: img("listen"), top: "Where?", build: [["[ask:Where’s]", "ở đâu"], ["[who:the kitchen]?", "nhà bếp"]], vi: "Nhà bếp ở đâu?" },
        { step: 1, image: img("kitchen"), top: "It’s …", build: [["[who:It|be:’s]", "nó ở"], ["[key:downstairs].", "tầng dưới"]], vi: "Ở tầng dưới." },
        { step: 1, image: img("bathroom"), top: "Up", line: "[who:It|be:’s] [key:upstairs].", vi: "Ở tầng trên." },
        { step: 2, image: img("bed-vowel"), top: "Vowels", line: "[plain:b|key:e|plain:d]", vi: "bed có một nguyên âm: e." },
        { step: 2, image: img("kitchen"), top: "Vowels", line: "[plain:k|key:i|plain:tch|key:e|plain:n]", vi: "kitchen có hai nguyên âm: i và e." },
        { step: 3, image: img("my-home"), top: "Write", build: [["[who:My bedroom]", "phòng ngủ của mình"], ["[be:is]", "thì"], ["[key:upstairs].", "ở tầng trên"]], vi: "Phòng ngủ của mình ở tầng trên." },
        { step: 3, bad: "my bedroom is upstairs", line: "[who:My bedroom] [be:is] [key:upstairs].", vi: "Viết hoa M, thêm dấu chấm." },
        { step: 1, image: img("bedroom"), ask: { q: "[ask:Where’s] [who:the bedroom]?", a: "[who:It|be:’s] [key:upstairs]." }, vi: "Phòng ngủ ở đâu?", aVi: "Ở tầng trên." },
        { step: 2, image: img("yard"), ask: { q: "[plain:yard]: [key:?]", a: "[plain:y|key:a|plain:rd]" }, vi: "Nguyên âm trong yard là chữ nào?", aVi: "a." },
      ] },
      oops: { wrong: "Where’s the kitchen? She’s downstairs.", right: "Where’s the kitchen? It’s downstairs.", tip: "A room is it, not she.", tipVi: "Căn phòng thì dùng it, không dùng she." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "What room is this?", "kitchen", ["kitchen", "bedroom", "yard"], "kitchen"),
    mc("l1-02", "1", "What room is this?", "living room", ["dining room", "living room", "bathroom"], "living-room"),
    mc("l1-03", "1", "What room is this?", "dining room", ["dining room", "kitchen", "bedroom"], "dining-room"),
    mc("l1-04", "1", "What room is this?", "bedroom", ["bathroom", "yard", "bedroom"], "bedroom"),
    mc("l1-05", "1", "What room is this?", "bathroom", ["bathroom", "living room", "kitchen"], "bathroom"),
    mc("l1-06", "1", "What is this?", "yard", ["yard", "dining room", "bedroom"], "yard"),
    tf("l1-07", "1", "Mom is in the kitchen.", "True", "story-2"),
    tf("l1-08", "1", "Grandma is in the living room.", "False", "story-3", { hint: "Dad says: No, she isn’t." }),
    tf("l1-09", "1", "Dad is in the living room.", "True", "story-3"),
    mc("l1-10", "1", "Rosy: Where’s ___?", "Grandma", ["Grandma", "Dad", "Billy"], "story-1"),
    mc("l1-11", "1", "Is she in the bathroom? No, she ___.", "isn’t", ["isn’t", "is", "aren’t"], "story-4"),
    mc("l1-12", "1", "Where’s Grandma at the end of the story?", "She’s in the yard.", ["She’s in the yard.", "She’s in the kitchen.", "She’s in the bedroom."], "story-5"),
    mc("l1-13", "1", "Billy: Look! There she ___!", "is", ["is", "are", "isn’t"], "story-5"),
    sc("l1-14", "1", "Where’s Grandma?"),
    bl("l1-15", "1", "She’s in the ___. (sân)", "yard", ["yard"], "yard"),

    /* Lesson 2 */
    mc("l2-01", "2", "Where’s Grandma? ___ in the kitchen.", "She’s", ["She’s", "He’s", "They’re"], "she"),
    mc("l2-02", "2", "Where’s Grandpa? ___ in the bedroom.", "He’s", ["He’s", "She’s", "They’re"], "he"),
    mc("l2-03", "2", "Where are Tim and Billy? ___ in the yard.", "They’re", ["They’re", "He’s", "She’s"], "they"),
    mc("l2-04", "2", "Is Grandma in the dining room? Yes, ___.", "she is", ["she is", "he is", "they are"], "yes-she-is"),
    mc("l2-05", "2", "Is Grandpa in the bathroom? No, ___.", "he isn’t", ["he isn’t", "she isn’t", "they aren’t"], "no-he-isnt"),
    mc("l2-06", "2", "Are they in the yard? Yes, ___.", "they are", ["they are", "they is", "she is"], "they"),
    mc("l2-07", "2", "___ Tim and Billy?", "Where are", ["Where are", "Where’s", "Is"], "they"),
    tf("l2-08", "2", "We say: Grandma → she.", "True", "she"),
    tf("l2-09", "2", "We say: Yes, she’s.", "False", "yes-she-is", { hint: "Say Yes, she is." }),
    mc("l2-10", "2", "Which one is right?", "Is he in the bedroom?", ["Is he in the bedroom?", "He is in the bedroom?", "Is he the bedroom?"], "he"),
    mc("l2-11", "2", "isn’t = ___", "is not", ["is not", "are not", "it not"]),
    mc("l2-12", "2", "aren’t = ___", "are not", ["are not", "is not", "and not"]),
    bl("l2-13", "2", "Where’s Dad? ___ in the living room. (Bố)", "He’s", ["He’s", "He's", "He is"], "dad"),
    sc("l2-14", "2", "Is she in the dining room?"),
    sc("l2-15", "2", "They’re in the yard."),

    /* Lesson 3 */
    mc("l3-01", "3", "Where’s Billy?", "He’s upstairs.", ["He’s upstairs.", "He’s downstairs.", "He’s in the yard."], "upstairs"),
    mc("l3-02", "3", "Where’s Rosy?", "She’s downstairs.", ["She’s downstairs.", "She’s upstairs.", "She’s in the bathroom."], "downstairs"),
    mc("l3-03", "3", "What’s this?", "house", ["house", "apartment", "front door"], "house"),
    mc("l3-04", "3", "What’s this?", "apartment", ["house", "apartment", "yard"], "apartment"),
    mc("l3-05", "3", "What’s this?", "front door", ["front door", "window", "house"], "front-door"),
    mc("l3-06", "3", "The song’s name: Come into my ___", "house", ["house", "bed", "yard"], "song"),
    tf("l3-07", "3", "We say: He’s in the upstairs.", "False", "upstairs", { hint: "Say: He’s upstairs. No in the." }),
    mc("l3-08", "3", "I live in ___ apartment.", "an", ["an", "a", "the"], "apartment"),
    mc("l3-09", "3", "I live in ___ house.", "a", ["a", "an", "in"], "house"),
    tf("l3-10", "3", "An apartment is a home.", "True", "apartment"),
    mc("l3-11", "3", "Which one is right?", "She’s downstairs.", ["She’s downstairs.", "She’s in downstairs.", "She downstairs."], "downstairs"),
    bl("l3-12", "3", "He’s ___. (ở tầng trên)", "upstairs", ["upstairs"], "upstairs"),
    sc("l3-13", "3", "I live in an apartment."),
    sc("l3-14", "3", "He’s upstairs."),

    /* Lesson 4 */
    mc("l4-01", "4", "What are these?", "shoes", ["shoes", "sheep", "fish"], "shoes"),
    mc("l4-02", "4", "What’s this?", "sheep", ["sheep", "shoes", "dish"], "sheep"),
    mc("l4-03", "4", "What’s this?", "fish", ["dish", "fish", "shower"], "fish"),
    mc("l4-04", "4", "What’s this?", "dish", ["dish", "fish", "sheep"], "dish"),
    mc("l4-05", "4", "What’s this?", "shower", ["shower", "shoes", "sheep"], "shower"),
    mc("l4-06", "4", "_ _ eep", "sh", ["sh", "s", "ch"], "sheep"),
    mc("l4-07", "4", "fi _ _", "sh", ["sh", "ch", "s"], "fish"),
    tf("l4-08", "4", "fish ends with sh.", "True", "fish"),
    tf("l4-09", "4", "sheep starts with ch.", "False", "sheep", { hint: "sheep starts with sh." }),
    mc("l4-10", "4", "Chant: The fish is in the ___.", "dish", ["dish", "shower", "shoes"], "sh-chant"),
    mc("l4-11", "4", "Chant: The sheep is in the ___.", "shower", ["shower", "dish", "yard"], "sh-chant"),
    mc("l4-12", "4", "Which word does NOT have sh?", "cat", ["cat", "shoes", "dish"]),
    bl("l4-13", "4", "Type the missing letters: di _ _", "sh", ["sh"], "dish"),
    sc("l4-14", "4", "The fish is in the dish."),

    /* Lesson 5 */
    mc("l5-01", "5", "Andy’s home is ___.", "an apartment", ["an apartment", "a house", "a yard"], "andy-apartment", { passage: "Hello! I’m Andy. This is my home. It’s an apartment." }),
    mc("l5-02", "5", "Where’s Andy’s mom?", "She’s in the kitchen.", ["She’s in the kitchen.", "She’s in the bedroom.", "She’s in the yard."], "andy-kitchen"),
    mc("l5-03", "5", "Where’s Andy’s dad?", "He’s in the living room.", ["He’s in the living room.", "He’s in the kitchen.", "He’s in the bathroom."], "andy-living"),
    mc("l5-04", "5", "Where’s Andy’s cat?", "She’s in the bedroom.", ["She’s in the bedroom.", "She’s in the living room.", "She’s in the kitchen."], "andy-bedroom"),
    tf("l5-05", "5", "Andy’s apartment is upstairs.", "True", "andy-apartment"),
    tf("l5-06", "5", "Andy’s home is big.", "False", "andy-apartment", { hint: "Andy says: My home is small." }),
    tf("l5-07", "5", "Andy’s dad is in the kitchen.", "False", "andy-living", { hint: "Andy says: My dad is in the living room." }),
    mc("l5-08", "5", "What’s this?", "webpage", ["webpage", "window", "door"], "webpage"),
    mc("l5-09", "5", "What’s this?", "cat", ["cat", "fish", "sheep"], "cat"),
    mc("l5-10", "5", "Is this house big or small?", "big", ["big", "small"], "big"),
    mc("l5-11", "5", "My home is ___. (nhỏ)", "small", ["small", "big", "cat"], "small"),
    mc("l5-12", "5", "This ___ the kitchen.", "is", ["is", "are", "in"], "andy-kitchen"),
    bl("l5-13", "5", "My mom is in the ___. (nhà bếp)", "kitchen", ["kitchen"], "andy-kitchen"),
    sc("l5-14", "5", "My dad is in the living room."),

    /* Lesson 6 */
    mc("l6-01", "6", "What’s this?", "stairs", ["stairs", "window", "roof"], "stairs"),
    mc("l6-02", "6", "What’s this?", "window", ["window", "roof", "home"], "window"),
    mc("l6-03", "6", "What’s this?", "roof", ["roof", "stairs", "window"], "roof"),
    mc("l6-04", "6", "This is my ___. I love it!", "home", ["home", "roof", "stairs"], "home"),
    mc("l6-05", "6", "Listen: Where’s the bathroom? It’s ___.", "upstairs", ["upstairs", "downstairs"], "bathroom", { passage: "Where’s the bathroom? It’s upstairs." }),
    mc("l6-06", "6", "Listen: Where’s the kitchen? It’s ___.", "downstairs", ["downstairs", "upstairs"], "kitchen", { passage: "Where’s the kitchen? It’s downstairs." }),
    mc("l6-07", "6", "Which letter is a vowel?", "e", ["e", "k", "t"]),
    mc("l6-08", "6", "Which letter is a vowel?", "a", ["a", "b", "d"]),
    tf("l6-09", "6", "a, e, i, o and u are vowels.", "True"),
    tf("l6-10", "6", "bed has two vowels.", "False", "bed-vowel", { hint: "bed has one vowel: e." }),
    mc("l6-11", "6", "How many vowels are in kitchen?", "two", ["two", "one", "three"], "kitchen", { hint: "k-i-tch-e-n: i and e." }),
    mc("l6-12", "6", "Which one is right?", "My bedroom is upstairs.", ["My bedroom is upstairs.", "my bedroom is upstairs", "My bedroom upstairs."], "my-home"),
    bl("l6-13", "6", "Where’s the living room? ___ downstairs.", "It’s", ["It’s", "It's", "It is"], "living-room"),
    sc("l6-14", "6", "Where’s the bathroom?"),
    sc("l6-15", "6", "My kitchen is downstairs."),

    /* mixed */
    mc("mx-01", "mix", "Which one is a room?", "kitchen", ["kitchen", "sheep", "roof"], "kitchen"),
    mc("mx-02", "mix", "Where’s Grandma?", "She’s in the yard.", ["She’s in the yard.", "He’s in the yard.", "They’re in the yard."], "story-5"),
    mc("mx-03", "mix", "Which word has sh?", "fish", ["fish", "yard", "bed"], "fish"),
    mc("mx-04", "mix", "Are Tim and Billy in the yard? Yes, ___.", "they are", ["they are", "he is", "she is"], "they"),
    tf("mx-05", "mix", "We cook in the kitchen.", "True", "kitchen"),
    tf("mx-06", "mix", "We sleep in the bathroom.", "False", "bathroom", { hint: "We sleep in the bedroom." }),
    sc("mx-07", "mix", "Is he in the living room?"),
    bl("mx-08", "mix", "I live in ___ apartment.", "an", ["an"], "apartment"),
    mc("mx-09", "mix", "We eat dinner in the ___.", "dining room", ["dining room", "bathroom", "yard"], "dining-room"),
    mc("mx-10", "mix", "She isn’t = She ___", "is not", ["is not", "are not", "not is"]),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit8-six-rooms", title: "Six Rooms", titleWords: ["Six", "Rooms"], course: "Family and Friends 1, Unit 8",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a tiny gingerbread house on the kitchen table, six biscuit rooms where the class hunts for Grandma room by room, with icing lines and candy trims",
      navigation: "the gingerbread house facade: six arched iced panes, an upper row and a lower row, one per lesson, each rimmed with sugar beads that go pink as its cookies are listened to; under the house a candy-cane path sign, a cookie jar and a swing",
      signature: "hide and seek in the gingerbread house: someone hides, the child taps a room and asks Is she in the …? until the room answers Yes, she is!; words are round iced cookies that get a gumdrop once heard; the big review lays twelve candy stepping stones across the yard until Grandma is found",
      fonts: ["Pacifico", "Nunito"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["white icing piping and scallops", "gumdrops and sugar beads", "biscuit walls with a ginger crumb", "candy-cane stripes", "candy stepping stones"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A tiny gingerbread house with six lit rooms on a kitchen table; Rosy and Billy peek in at the windows, holding a cake box", line: "Six rooms, one Grandma. Look in every room and find her!", lineVi: "Sáu căn phòng, một người bà. Tìm trong từng phòng để thấy bà nhé!", start: "Open the front door", startVi: "Mở cửa trước nào", focus: "60% 45%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding a cake box with a pink ribbon and smiling", hello: "Hi, I’m Rosy! Where’s Grandma? Help me find her!", helloVi: "Chào em, mình là Rosy! Bà đâu rồi? Giúp mình tìm bà nhé!" },
    lessons,
    final: {
      intro: "The candy path: every right answer lays one candy stone across the yard to Grandma.", introVi: "Con đường kẹo: mỗi câu đúng đặt một viên kẹo trên sân để đến chỗ bà.",
      stop: img("trail"),
      summary: [
        { lesson: "Where’s Grandma?", lessonVi: "Bà đâu rồi?", cue: "Where’s Grandma? Is she in the kitchen?", cueVi: "Bà đâu rồi? Bà ở trong bếp à?", reply: "No, she isn’t. She’s in the yard!", replyVi: "Không. Bà ở ngoài sân!", key: "kitchen, living room, dining room, bedroom, bathroom, yard", keyVi: "sáu nơi trong nhà" },
        { lesson: "Is he in the bedroom?", lessonVi: "Ông ấy ở phòng ngủ à?", cue: "Is he in the bedroom?", cueVi: "Ông ấy ở phòng ngủ à?", reply: "Yes, he is.", replyVi: "Đúng vậy.", key: "he, she, they · isn’t, aren’t", keyVi: "isn’t = is not, aren’t = are not" },
        { lesson: "Come into my house", lessonVi: "Mời vào nhà mình", cue: "Where’s Billy?", cueVi: "Billy đâu rồi?", reply: "He’s upstairs.", replyVi: "Bạn ấy ở tầng trên.", key: "a house, an apartment", keyVi: "upstairs, downstairs: không có in the" },
        { lesson: "Shh! The sheep!", lessonVi: "Suỵt! Con cừu!", cue: "The sheep is in the shower.", cueVi: "Con cừu ở trong vòi sen.", reply: "The fish is in the dish.", replyVi: "Con cá ở trong đĩa.", key: "sh: sheep, shoes, shower, fish, dish", keyVi: "Âm sh ở đầu hoặc cuối từ." },
        { lesson: "Andy’s webpage", lessonVi: "Trang web của Andy", cue: "This is the kitchen.", cueVi: "Đây là nhà bếp.", reply: "My mom is in the kitchen.", replyVi: "Mẹ mình ở trong bếp.", key: "My home is small.", keyVi: "Nhà mình nhỏ." },
        { lesson: "My home", lessonVi: "Nhà của em", cue: "Where’s the bathroom?", cueVi: "Phòng tắm ở đâu?", reply: "It’s upstairs.", replyVi: "Ở tầng trên.", key: "vowels: a, e, i, o, u", keyVi: "năm nguyên âm" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "candy stones",
      items: [
        { word: "kitchen", vi: "nhà bếp", image: img("kitchen") }, { word: "living room", vi: "phòng khách", image: img("living-room") }, { word: "dining room", vi: "phòng ăn", image: img("dining-room") },
        { word: "bedroom", vi: "phòng ngủ", image: img("bedroom") }, { word: "bathroom", vi: "phòng tắm", image: img("bathroom") }, { word: "yard", vi: "sân", image: img("yard") },
        { word: "house", vi: "ngôi nhà", image: img("house") }, { word: "apartment", vi: "căn hộ", image: img("apartment") }, { word: "front door", vi: "cửa trước", image: img("front-door") },
        { word: "sheep", vi: "con cừu", image: img("sheep") }, { word: "fish", vi: "con cá", image: img("fish") }, { word: "shoes", vi: "đôi giày", image: img("shoes") },
      ],
      board: "{n} of {total} candy stones on the path", boardVi: "Đã đặt {n}/{total} viên kẹo trên đường",
      got: "A candy stone: {word}!", gotVi: "Thêm một viên kẹo: {vi}!",
      all: "The candy path is finished. There she is! Grandma is in the yard!", allVi: "Con đường kẹo đã xong. Bà kia rồi! Bà ở ngoài sân!",
      some: "Keep going: answer to lay a candy stone.", someVi: "Tiếp tục nào: trả lời đúng để đặt một viên kẹo.",
      again: "Pick up the stones and play again", againVi: "Nhặt kẹo lên và chơi lại",
      how: "Answer the question. A right answer lays one candy stone.",
      finish: "You found Grandma!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
