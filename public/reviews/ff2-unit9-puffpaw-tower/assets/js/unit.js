/* Puffpaw Tower, Family and Friends 2 Unit 9 "Where does she work?" (Student Book pages 72-77).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/tower.js.
   The words, sounds and grammar follow the book. The story, the chant, the listening, the reading wording and the
   writing lines are written for this review (the book's own texts and recordings are not copied); the song is only named.
   The pictures in assets/img/ are blank placeholders until the real ones are made: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi) => ({ word, vi, image: img(image), model, modelVi });

  /* the places: key, word, a/an, meaning */
  const PLACE = {
    hospital: ["hospital", "a hospital", "bệnh viện"],
    school: ["school", "a school", "trường học"],
    airport: ["airport", "an airport", "sân bay"],
    "police-station": ["police station", "a police station", "đồn cảnh sát"],
    "fire-station": ["fire station", "a fire station", "trạm cứu hỏa"],
    store: ["store", "a store", "cửa hàng"],
    station: ["station", "a station", "nhà ga"],
    zoo: ["zoo", "a zoo", "sở thú"],
    supermarket: ["supermarket", "a supermarket", "siêu thị"],
    bank: ["bank", "a bank", "ngân hàng"],
    garage: ["garage", "a garage", "xưởng sửa xe"],
  };
  const PRO = { she: ["She", "she", "Cô ấy"], he: ["He", "he", "Chú ấy"] };

  /* the people who live and work in the tower: picture, name, job, job meaning, he/she, workplace */
  const STAFF = [
    ["doctor", "Dr. Poppy", "doctor", "bác sĩ", "she", "hospital"],
    ["teacher", "Mr. Reed", "teacher", "giáo viên", "he", "school"],
    ["pilot", "Captain Sky", "pilot", "phi công", "she", "airport"],
    ["police-officer", "Officer Bruno", "police officer", "cảnh sát", "he", "police-station"],
    ["firefighter", "Rusty", "firefighter", "lính cứu hỏa", "he", "fire-station"],
    ["baker", "Grandma Pearl", "baker", "thợ làm bánh", "she", "store"],
    ["station-guard", "Sam", "station guard", "nhân viên nhà ga", "he", "station"],
    ["zookeeper", "Molly", "zookeeper", "người chăm sóc thú", "she", "zoo"],
    ["cashier", "Nina", "cashier", "thu ngân", "she", "supermarket"],
    ["bank-teller", "Tilly", "bank teller", "giao dịch viên ngân hàng", "she", "bank"],
    ["mechanic", "Gus", "mechanic", "thợ sửa xe", "he", "garage"],
  ].map(([pic, name, job, jobVi, p, place]) => ({ pic, name, job, jobVi, p, place }));
  const workLine = (s) => `${PRO[s.p][0]} works in ${PLACE[s.place][1]}.`;
  const workVi = (s) => `${PRO[s.p][2]} làm việc ở ${PLACE[s.place][2]}.`;

  /* lesson 2: the lift. Six people, six floors, every pair has a true answer */
  const SIX = STAFF.slice(0, 6);
  const rows = [];
  SIX.forEach((s, i) => SIX.forEach((t, j) => {
    const [Pro, low, viPro] = PRO[s.p], yes = i === j;
    rows.push({
      pick: [i, j], image: img(t.place), who: img(s.pic), yes,
      q: `[be:Does] [who:${s.name}] [key:work] [plain:in ${PLACE[t.place][1]}]?`,
      a: yes ? `[plain:Yes,] [who:${low}] [be:does].` : `[plain:No,] [who:${low}] [be:doesn’t]. [who:${Pro}] [key:works] [plain:in ${PLACE[s.place][1]}].`,
      qVi: `${s.name} có làm việc ở ${PLACE[t.place][2]} không?`,
      aVi: yes ? `Có, ${viPro.toLowerCase()} làm ở đó.` : `Không. ${viPro} làm việc ở ${PLACE[s.place][2]}.`,
    });
  }));

  const pic = (name, more = {}) => ({ image: img(name), ...more });

  const lessons = [
    /* ---------------- 1: words and a story (p. 72) ---------------- */
    {
      id: "1", title: "Floor by floor", titleVi: "Mỗi tầng một nơi làm việc", sub: "Words and a story", subVi: "Từ vựng và truyện", page: "72", cols: 3, stop: img("hospital"),
      words: [
        w("hospital", "bệnh viện", "hospital", "A doctor works in a hospital.", "Bác sĩ làm việc ở bệnh viện."),
        w("school", "trường học", "school", "A teacher works in a school.", "Giáo viên làm việc ở trường học."),
        w("airport", "sân bay", "airport", "A pilot works in an airport.", "Phi công làm việc ở sân bay."),
        w("police station", "đồn cảnh sát", "police-station", "A police officer works in a police station.", "Cảnh sát làm việc ở đồn cảnh sát."),
        w("fire station", "trạm cứu hỏa", "fire-station", "A firefighter works in a fire station.", "Lính cứu hỏa làm việc ở trạm cứu hỏa."),
        w("store", "cửa hàng", "store", "A baker works in a store.", "Thợ làm bánh làm việc ở cửa hàng."),
      ],
      story: { title: "Where does he work?", titleVi: "Chú ấy làm việc ở đâu?", right: ["Milo", "Grandma"], source: "Retold for this review from the story on Student Book page 72. The names are ours.", sourceVi: "Truyện kể lại theo trang 72. Tên nhân vật do trang ôn tập đặt.", panels: [
        { image: img("story-1"), alt: "Mimi and Milo look at a photo of Milo’s dad in a police uniform", lines: [["Mimi", "What does your dad do, Milo?", "Bố bạn làm nghề gì, Milo?"], ["Milo", "My dad’s a police officer. He works in a police station.", "Bố mình là cảnh sát. Bố làm ở đồn cảnh sát."]] },
        { image: img("story-2"), alt: "Milo’s mom plays with a baby kitten at home", lines: [["Mimi", "Does your mom work?", "Mẹ bạn có đi làm không?"], ["Milo", "No, she doesn’t. She’s at home with the baby.", "Không. Mẹ ở nhà với em bé."]] },
        { image: img("story-3"), alt: "Milo points to his grandma’s cake store", lines: [["Mimi", "Does your grandma work?", "Bà bạn có đi làm không?"], ["Milo", "Yes, she does. She works in a store.", "Có. Bà làm ở một cửa hàng."]] },
        { image: img("story-4"), alt: "Grandma Pearl offers the two kittens cakes in her store", lines: [["Milo", "Look! There are lots of cakes here.", "Nhìn kìa! Ở đây nhiều bánh quá."], ["Grandma", "Have a cake, you two.", "Hai đứa ăn bánh đi."], ["Mimi", "Oh, thank you!", "Ồ, cháu cảm ơn bà!"]] },
        { image: img("story-5"), alt: "Mimi smiles, holding a cake, and everyone laughs", lines: [["Milo", "Do you like cakes, Mimi?", "Bạn thích bánh không, Mimi?"], ["Mimi", "Yes, I do. My mom works in a cake store!", "Có chứ. Mẹ mình làm ở tiệm bánh mà!"]] },
      ] },
      grammar: { kind: "talk", title: "Talk like the story", titleVi: "Nói như trong truyện", steps: [
        { step: "Step 1 · The job · Nghề", title: "Say the job", titleVi: "Nói nghề của người thân", formula: "My + person + ’s a + job.",
          arrows: [["dad", "My dad", "Thêm My phía trước: bố của mình."], ["My dad is", "My dad’s", "dad is viết ngắn thành dad’s."], ["police officer", "a police officer", "Một người, một nghề → thêm a."]],
          en: "Say who, then the job.", vi: "Nói người trước, rồi đến nghề.", image: img("police-officer"), examples: [["My dad’s a police officer.", "Bố mình là cảnh sát."], ["My mom’s a teacher.", "Mẹ mình là giáo viên."]] },
        { step: "Step 2 · The place · Nơi làm", title: "Say where they work", titleVi: "Nói nơi người ấy làm việc", formula: "He / She + works in a + place.",
          arrows: [["police station", "in a police station", "Nơi chốn → thêm in a phía trước."], ["My dad", "He", "Nói lại bố → He, mẹ hoặc bà → She."]],
          en: "Use in a before the place.", vi: "Dùng in a trước nơi làm việc.", image: img("police-station"), examples: [["He works in a police station.", "Chú ấy làm việc ở đồn cảnh sát."], ["She works in a store.", "Cô ấy làm việc ở cửa hàng."]] },
        { step: "Step 3 · Be kind · Lịch sự", title: "Offer and say thank you", titleVi: "Mời và cảm ơn", formula: "Have a + food.\nThank you!",
          arrows: [["a cake", "Have a cake.", "Mời ai ăn gì: Have a …"], ["Have a cake.", "Thank you!", "Được mời thì nói cảm ơn."]],
          en: "Say Have a…, then Thank you.", vi: "Mời bằng Have a…, đáp bằng Thank you.", image: img("story-4"), examples: [["Have a cake. Oh, thank you!", "Ăn bánh đi. Ồ, cảm ơn ạ!"]] },
      ], slides: [
        { step: 1, image: img("police-officer"), top: "His job", build: [["[who:My dad|be:’s]", "bố mình là"], ["[key:a police officer].", "cảnh sát"]], vi: "Bố mình là cảnh sát." },
        { step: 1, image: img("police-officer"), pair: ["dad is", "dad’s"], vi: "dad’s là cách viết ngắn của dad is.", say: "dad is. dad’s." },
        { step: 2, image: img("police-station"), build: [["[who:He]", "chú ấy"], ["[key:works]", "làm việc"], ["[plain:in a police station].", "ở đồn cảnh sát"]], vi: "Chú ấy làm việc ở đồn cảnh sát." },
        { step: 2, image: img("story-3"), line: "[who:She] [key:works] [plain:in a store].", vi: "Cô ấy làm việc ở cửa hàng." },
        { step: 3, image: img("story-4"), line: "[key:Have] [plain:a cake].", line2: "[plain:Oh,] [key:thank] [who:you]!", vi: "Ăn bánh đi. Ồ, cảm ơn ạ!" },
        { step: 3, image: img("story-5"), ask: { q: "[ask:Where] [be:does] [who:your mom] [key:work]?", a: "[who:My mom] [key:works] [plain:in a cake store]." }, vi: "Mẹ bạn làm việc ở đâu?", aVi: "Mẹ mình làm ở tiệm bánh." },
      ] },
      oops: { wrong: "My dad’s police officer.", right: "My dad’s a police officer.", tip: "A job for one person needs a.", tipVi: "Nghề của một người cần có a." },
    },

    /* ---------------- 2: grammar (p. 73) ---------------- */
    {
      id: "2", title: "Where does she work?", titleVi: "Cô ấy làm việc ở đâu?", sub: "Ask about work", subVi: "Hỏi về nơi làm việc", page: "73", cols: 3, stop: img("doctor"), lift: true,
      words: SIX.map((s) => w(s.job, s.jobVi, s.pic, `${PRO[s.p][0]}’s a ${s.job}. ${workLine(s)}`, `${PRO[s.p][2]} là ${s.jobVi}. ${workVi(s)}`)),
      grammar: { steps: [
        { step: "Step 1 · Where · Ở đâu", title: "Where does he work?", titleVi: "Chú ấy làm việc ở đâu?", formula: "Where does + he / she + work?",
          arrows: [["He works.", "Where does he work?", "Hỏi chỗ làm: bắt đầu bằng Where."], ["works", "does … work", "Có does rồi thì work bỏ s."], ["he", "she", "Hỏi về cô thì dùng she."]],
          en: "Ask with Where does. Work has no s.", vi: "Hỏi bằng Where does. Work không thêm s.", images: [img("teacher"), img("doctor")],
          examples: [["Where does he work?", "Chú ấy làm việc ở đâu?"], ["Where does she work?", "Cô ấy làm việc ở đâu?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "He works in a school", titleVi: "Chú ấy làm việc ở trường", formula: "He / She + works + in a + place.",
          arrows: [["work", "works", "He, She → động từ thêm s."], ["hospital", "in a hospital", "Một nơi → in a + nơi đó."], ["airport", "in an airport", "Bắt đầu bằng âm a → dùng an."]],
          en: "Answer with works in a.", vi: "Trả lời bằng works in a.", images: [img("school"), img("hospital")],
          examples: [["He works in a school.", "Chú ấy làm việc ở trường."], ["She works in a hospital.", "Cô ấy làm việc ở bệnh viện."]] },
        { step: "Step 3 · Yes, no · Có, không", title: "Does she work in a school?", titleVi: "Cô ấy có làm ở trường không?", formula: "Does + he / she + work in a + place?\nYes, she does. / No, she doesn’t.",
          arrows: [["She works in a school.", "Does she work in a school?", "Đưa Does lên đầu, works → work."], ["Does she …?", "Yes, she does.", "Đúng → Yes, … does."], ["Does she …?", "No, she doesn’t.", "Sai → No, … doesn’t."]],
          en: "Ask with Does. Answer with does or doesn’t.", vi: "Hỏi bằng Does. Trả lời does hoặc doesn’t.", images: [img("doctor"), img("school")],
          examples: [["Does she work in a hospital? Yes, she does.", "Cô ấy có làm ở bệnh viện không? Có."], ["Does she work in a school? No, she doesn’t.", "Cô ấy có làm ở trường không? Không."]] },
      ], slides: [
        { step: 1, image: img("teacher"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:does]", "(từ để hỏi)"], ["[who:he]", "chú ấy"], ["[key:work]?", "làm việc"]], vi: "Chú ấy làm việc ở đâu?" },
        { step: 1, image: img("doctor"), line: "[ask:Where] [be:does] [who:she] [key:work]?", vi: "Cô ấy làm việc ở đâu?" },
        { step: 2, image: img("school"), build: [["[who:He]", "chú ấy"], ["[key:works]", "làm việc"], ["[plain:in a school].", "ở trường học"]], vi: "Chú ấy làm việc ở trường." },
        { step: 2, image: img("hospital"), bad: "She work in a hospital.", line: "[who:She] [key:works] [plain:in a hospital].", vi: "He, She: nhớ thêm s." },
        { step: 2, image: img("airport"), pair: ["airport", "an airport"], mark: "→", vi: "Trước airport dùng an.", say: "airport. an airport." },
        { step: 2, image: img("firefighter"), ask: { q: "[ask:Where] [be:does] [who:he] [key:work]?", a: "[who:He] [key:works] [plain:in a fire station]." }, vi: "Chú ấy làm việc ở đâu?", aVi: "Chú ấy làm ở trạm cứu hỏa." },
        { step: 3, image: img("doctor"), top: "Yes or no?", build: [["[be:Does]", "có … không"], ["[who:she]", "cô ấy"], ["[key:work]", "làm việc"], ["[plain:in a hospital]?", "ở bệnh viện"]], vi: "Cô ấy có làm ở bệnh viện không?" },
        { step: 3, image: img("hospital"), line: "[plain:Yes,] [who:she] [be:does].", vi: "Có, cô ấy làm ở đó." },
        { step: 3, image: img("school"), line: "[plain:No,] [who:she] [be:doesn’t].", vi: "Không, cô ấy không làm ở đó." },
        { step: 3, image: img("police-officer"), bad: "Does he works in a store?", line: "[be:Does] [who:he] [key:work] [plain:in a store]?", vi: "Sau Does, work không có s." },
        { step: 3, image: img("pilot"), ask: { q: "[be:Does] [who:she] [key:work] [plain:in an airport]?", a: "[plain:Yes,] [who:she] [be:does]." }, vi: "Cô ấy có làm ở sân bay không?", aVi: "Có, cô ấy làm ở đó." },
        { step: 3, image: img("police-officer"), ask: { q: "[be:Does] [who:he] [key:work] [plain:in a school]?", a: "[plain:No,] [who:he] [be:doesn’t]." }, vi: "Chú ấy có làm ở trường không?", aVi: "Không." },
      ] },
      builder: {
        how: "Choose a worker. Then press a floor. The lift doors open. Is it their workplace?", howVi: "Chọn một người. Rồi bấm một tầng. Cửa thang máy mở ra. Đó có phải nơi họ làm không?",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: SIX.map((s) => ({ label: s.name, image: img(s.pic) })) },
          { label: "Which floor?", labelVi: "Tầng nào?", options: SIX.map((s) => ({ label: PLACE[s.place][0], image: img(s.place) })) },
        ],
        rows,
        legend: [["be", "does / doesn’t"], ["who", "who"], ["key", "work"], ["plain", "the place"]],
      },
      oops: { wrong: "Where does she works?", right: "Where does she work?", tip: "After does, work has no s.", tipVi: "Sau does, work không thêm s." },
    },

    /* ---------------- 3: more places and the song (p. 74) ---------------- */
    {
      id: "3", title: "Places to go", titleVi: "Những nơi mình đến", sub: "More places and a song", subVi: "Thêm địa điểm và bài hát", page: "74", cols: 3, stop: img("station"),
      words: [
        w("station", "nhà ga", "station", "We see the trains at the station.", "Chúng mình xem tàu ở nhà ga."),
        w("zoo", "sở thú", "zoo", "We see the animals at the zoo.", "Chúng mình xem thú ở sở thú."),
        w("supermarket", "siêu thị", "supermarket", "We buy food at the supermarket.", "Chúng mình mua đồ ăn ở siêu thị."),
        w("bank", "ngân hàng", "bank", "My mom works in a bank.", "Mẹ mình làm ở ngân hàng."),
        w("garage", "xưởng sửa xe", "garage", "He fixes cars in a garage.", "Chú ấy sửa xe ở xưởng sửa xe."),
        w("park", "công viên", "park", "We play in the park.", "Chúng mình chơi ở công viên."),
      ],
      song: { title: "Places to go", titleVi: "Những nơi để đi", page: "74", note: "Listen to the song from the book. Put your hand up when you hear one of these words.", noteVi: "Nghe bài hát trong sách. Giơ tay khi nghe thấy một trong các từ này.",
        listenFor: ["bank", "park", "zoo", "planes", "station", "trains", "mom"] },
      grammar: { title: "Going places", titleVi: "Đi đây đi đó", steps: [
        { step: "Step 1 · go to · Đi đến", title: "We go to the zoo", titleVi: "Chúng mình đi sở thú", formula: "We go to the + place.",
          arrows: [["the zoo", "to the zoo", "Đi đến đâu → thêm to."], ["I go", "We go", "Cả mình và người khác → We."]],
          en: "Use to the before the place.", vi: "Dùng to the trước nơi đến.", image: img("zoo"), examples: [["We go to the zoo.", "Chúng mình đi sở thú."], ["We go to the bank.", "Chúng mình đi ngân hàng."]] },
        { step: "Step 2 · see · Nhìn thấy", title: "We see the trains", titleVi: "Chúng mình thấy tàu hỏa", formula: "We see the + things + at the + place.",
          arrows: [["train", "trains", "Nhiều đoàn tàu → thêm s."], ["the station", "at the station", "Ở đâu → at the + nơi chốn."]],
          en: "Add s for many things.", vi: "Nhiều thứ thì thêm s.", image: img("station"), examples: [["We see the trains at the station.", "Chúng mình xem tàu ở nhà ga."], ["We see the animals at the zoo.", "Chúng mình xem thú ở sở thú."]] },
        { step: "Step 3 · Let’s · Rủ đi", title: "Let’s go to the park!", titleVi: "Đi công viên nào!", formula: "Let’s go to the + place!",
          arrows: [["We go.", "Let’s go!", "Rủ nhau cùng đi → Let’s."], ["Let’s go!", "Let’s go to the park!", "Muốn đi đâu → thêm to the …"]],
          en: "Say Let’s to ask a friend to come.", vi: "Dùng Let’s để rủ bạn.", image: img("park"), examples: [["Let’s go to the park!", "Đi công viên nào!"], ["Let’s go to the supermarket!", "Đi siêu thị nào!"]] },
      ], slides: [
        { step: 1, image: img("zoo"), top: "Go", build: [["[who:We]", "chúng mình"], ["[key:go]", "đi"], ["[plain:to the zoo].", "đến sở thú"]], vi: "Chúng mình đi sở thú." },
        { step: 1, image: img("supermarket"), line: "[who:We] [key:go] [plain:to the supermarket].", vi: "Chúng mình đi siêu thị." },
        { step: 2, image: img("station"), build: [["[who:We]", "chúng mình"], ["[key:see]", "thấy"], ["[plain:the trains]", "những đoàn tàu"], ["[plain:at the station].", "ở nhà ga"]], vi: "Chúng mình xem tàu ở nhà ga." },
        { step: 2, image: img("station"), pair: ["train", "trains"], mark: "→", vi: "Nhiều thì thêm s.", say: "train. trains." },
        { step: 3, image: img("park"), top: "Let’s!", build: [["[be:Let’s]", "chúng mình hãy"], ["[key:go]", "đi"], ["[plain:to the park]!", "công viên"]], vi: "Đi công viên nào!" },
        { step: 3, image: img("garage"), ask: { q: "[ask:Where] [be:does] [who:Gus] [key:work]?", a: "[who:He] [key:works] [plain:in a garage]." }, vi: "Gus làm việc ở đâu?", aVi: "Chú ấy làm ở xưởng sửa xe." },
        { step: 3, image: img("bank"), ask: { q: "[be:Does] [who:Tilly] [key:work] [plain:in a bank]?", a: "[plain:Yes,] [who:she] [be:does]." }, vi: "Tilly có làm ở ngân hàng không?", aVi: "Có." },
      ] },
      oops: { wrong: "We go zoo.", right: "We go to the zoo.", tip: "Go to the + place.", tipVi: "Đi đâu cần có to the." },
    },

    /* ---------------- 4: phonics a_e (p. 75) ---------------- */
    {
      id: "4", title: "The magic e", titleVi: "Chữ e phép thuật", sub: "a and a_e", subVi: "Âm a ngắn và a dài", page: "75", cols: 3, stop: img("lake"),
      words: [
        w("lake", "cái hồ", "lake", "The duck is on the lake.", "Con vịt ở trên hồ."),
        w("gate", "cái cổng", "gate", "Please close the gate.", "Làm ơn đóng cổng lại."),
        w("face", "khuôn mặt", "face", "Wash your face.", "Rửa mặt đi nào."),
        w("plane", "máy bay", "plane", "The plane is in the sky.", "Máy bay ở trên trời."),
        w("cake", "bánh ngọt", "cake", "I like chocolate cake.", "Mình thích bánh sô-cô-la."),
        w("game", "trò chơi", "game", "Let’s play a game.", "Mình chơi trò chơi đi."),
      ],
      chant: { title: "A plane over the lake", titleVi: "Máy bay trên mặt hồ", image: img("chant"), source: "A chant written for this review. The book’s chant is on page 75.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài vè trong sách ở trang 75.", lines: [
        ["A plane flies over the lake.", "Máy bay bay qua mặt hồ.", "plane"],
        ["A cat waits at the gate.", "Một chú mèo đợi ở cổng.", "gate"],
        ["She has a smile on her face,", "Trên mặt bạn ấy là nụ cười,", "face"],
        ["and a cake for our game!", "và một chiếc bánh cho trò chơi!", "cake"],
      ] },
      grammar: { title: "a and magic e", titleVi: "a ngắn, a dài", steps: [
        { step: "Step 1 · Short a · a ngắn", title: "a in cat and van", titleVi: "a trong cat và van", formula: "c + a + t → cat",
          arrows: [["c … a … t", "cat", "Đọc từng âm rồi ghép liền."], ["v … a … n", "van", "a ở giữa đọc ngắn."]],
          en: "Here a says /a/ as in cat.", vi: "Ở đây a đọc ngắn như trong cat.", images: [img("cat"), img("van")], examples: [["c, a, t, cat.", "c, a, t, con mèo."], ["v, a, n, van.", "v, a, n, xe tải nhỏ."]] },
        { step: "Step 2 · Magic e · e phép thuật", title: "e makes a say its name", titleVi: "e làm a đọc thành “ây”", formula: "a + sound + e → a_e",
          arrows: [["lak", "lake", "Thêm chữ e ở cuối."], ["a (ngắn)", "a (ây)", "Có e cuối, a đọc như tên chữ."], ["e", "im lặng", "Chữ e cuối không đọc."]],
          en: "The e is quiet. It makes a say its name.", vi: "e không đọc, nhưng làm a đọc thành “ây”.", images: [img("lake"), img("cake")], examples: [["l, a, k, e, lake.", "lake là cái hồ."], ["c, a, k, e, cake.", "cake là bánh ngọt."]] },
        { step: "Step 3 · a_e words · Từ a_e", title: "gate, face, plane, game", titleVi: "Đọc các từ a_e", formula: "g + a_e + t → gate",
          arrows: [["g … t", "gate", "a_e đọc “ây”."], ["f … c", "face", "c đứng trước e đọc như s."], ["pl … n", "plane", "p và l đọc liền nhau."]],
          en: "Read the two ends, then add the long a.", vi: "Đọc hai đầu rồi chêm âm a dài vào giữa.", images: [img("gate"), img("plane")], examples: [["gate, face, plane, game.", "cổng, mặt, máy bay, trò chơi."]] },
      ], slides: [
        { step: 1, image: img("cat"), top: "Short a", build: [["[who:c]", "âm đầu"], ["[key:a]", "a ngắn"], ["[who:t]", "âm cuối"]], vi: "c + a + t = cat" },
        { step: 1, image: img("van"), pair: ["v + an", "van"], mark: "→", vi: "xe tải nhỏ", say: "v. an. van." },
        { step: 2, image: img("lake"), pair: ["lak + e", "lake"], mark: "→", vi: "Thêm e, a đọc thành ây.", say: "lake." },
        { step: 2, image: img("cake"), build: [["[who:c]", "âm đầu"], ["[key:a_e]", "a dài: ây"], ["[who:k]", "âm cuối"]], vi: "c + a_e + k = cake" },
        { step: 2, image: img("lake"), ask: { q: "[ask:Which] [be:is] [who:it]? [plain:lak] [key:or] [plain:lake]?", a: "[key:lake]!" }, vi: "Từ nào đúng?", aVi: "lake: cái hồ." },
        { step: 3, image: img("gate"), pair: ["g + ate", "gate"], mark: "→", vi: "cái cổng", say: "g. ate. gate." },
        { step: 3, image: img("face"), pair: ["f + ace", "face"], mark: "→", vi: "khuôn mặt", say: "f. ace. face." },
        { step: 3, image: img("plane"), pair: ["pl + ane", "plane"], mark: "→", vi: "máy bay", say: "pl. ane. plane." },
        { step: 3, image: img("game"), pair: ["g + ame", "game"], mark: "→", vi: "trò chơi", say: "g. ame. game." },
        { step: 3, image: img("plane"), ask: { q: "[ask:What] [be:is] [plain:in the sky]?", a: "[who:It|be:’s] [plain:a] [key:plane]." }, vi: "Trên trời có gì?", aVi: "Đó là máy bay." },
      ] },
      oops: { wrong: "pan (in the sky)", right: "plane (in the sky)", tip: "Plane has l and a magic e.", tipVi: "plane có chữ l và chữ e ở cuối." },
    },

    /* ---------------- 5: reading (p. 76) ---------------- */
    {
      id: "5", title: "She works at a zoo!", titleVi: "Cô ấy làm việc ở sở thú!", sub: "Read and understand", subVi: "Đọc hiểu", page: "76", cols: 3, stop: img("reading-1"),
      words: [
        w("elephant", "con voi", "elephant", "The elephant is very big.", "Con voi rất to."),
        w("giraffe", "hươu cao cổ", "giraffe", "The giraffe is very tall.", "Hươu cao cổ rất cao."),
        w("lion", "sư tử", "lion", "The lion eats meat.", "Sư tử ăn thịt."),
        w("tiger", "con hổ", "tiger", "The tiger has stripes.", "Hổ có sọc."),
        w("meat", "thịt", "meat", "Tigers eat meat.", "Hổ ăn thịt."),
        w("vegetables", "rau củ", "vegetables", "Giraffes eat vegetables.", "Hươu cao cổ ăn rau củ."),
      ],
      reading: { title: "She works at a zoo!", titleVi: "Cô ấy làm việc ở sở thú!", source: "Retold for this review from the interview on Student Book page 76.", sourceVi: "Bài đọc kể lại theo bài phỏng vấn trang 76.",
        topic: "Who looks after the big animals?", topicVi: "Ai chăm sóc những con thú to?",
        paras: [
          { en: "I’m at the zoo today with Molly. Molly works at the zoo. She looks after the big animals.", vi: "Hôm nay mình ở sở thú với cô Molly. Cô làm việc ở đây, chăm những con thú to.", image: img("reading-1") },
          { en: "She looks after the elephants, giraffes, lions and tigers.", vi: "Cô chăm voi, hươu cao cổ, sư tử và hổ.", image: img("reading-2") },
          { en: "Her favorite animals are the elephants. There are six elephants.", vi: "Cô thích nhất là voi. Có sáu con voi.", image: img("reading-3") },
          { en: "Molly gets up at six o’clock. She starts work at seven o’clock.", vi: "Cô Molly dậy lúc sáu giờ. Bảy giờ cô bắt đầu làm việc.", image: img("reading-4") },
          { en: "First she feeds the lions and tigers. They eat meat. Then she feeds the giraffes and elephants. They eat vegetables.", vi: "Trước tiên cô cho sư tử và hổ ăn thịt. Sau đó cho hươu và voi ăn rau.", image: img("reading-5") },
          { en: "Molly goes home at three o’clock. She is always happy. She loves her job!", vi: "Ba giờ cô về nhà. Cô lúc nào cũng vui. Cô yêu công việc của mình!", image: img("reading-6") },
        ],
        ideas: [["feed lions", img("lion")], ["elephants", img("elephant")], ["start work", img("reading-4")], ["fly a plane", img("pilot")], ["make cakes", img("baker")], ["meat", img("meat")]] },
      grammar: { steps: [
        { step: "Step 1 · She · Cô ấy", title: "She looks after the animals", titleVi: "Cô ấy chăm sóc thú", formula: "She / He + verb + s",
          arrows: [["look after", "looks after", "She → thêm s vào look."], ["feed", "feeds", "feed → feeds."], ["love", "loves", "love → loves."]],
          en: "After she or he, add s.", vi: "Sau she, he thêm s.", images: [img("reading-1"), img("reading-5")], examples: [["She looks after the elephants.", "Cô ấy chăm những con voi."], ["She loves her job.", "Cô ấy yêu công việc."]] },
        { step: "Step 2 · at · Lúc", title: "She starts work at seven", titleVi: "Bảy giờ cô ấy làm việc", formula: "She + starts work + at + time.",
          arrows: [["She starts work.", "She starts work at seven o’clock.", "Trước giờ dùng at."], ["go", "goes", "go thêm es: She goes home."]],
          en: "Put at before the time.", vi: "Trước giờ dùng at.", images: [img("reading-4"), img("reading-6")], examples: [["She starts work at seven o’clock.", "Cô ấy làm việc lúc bảy giờ."], ["She goes home at three o’clock.", "Ba giờ cô ấy về nhà."]] },
        { step: "Step 3 · They · Chúng", title: "Lions eat meat", titleVi: "Sư tử ăn thịt", formula: "Animals + eat + food.",
          arrows: [["The lion eats.", "Lions eat.", "Nhiều con → eat không thêm s."], ["lion", "lions", "Nói cả loài → thêm s vào con vật."]],
          en: "With many animals, eat has no s.", vi: "Nhiều con vật thì eat không có s.", images: [img("lion"), img("giraffe")], examples: [["Lions eat meat.", "Sư tử ăn thịt."], ["Giraffes eat vegetables.", "Hươu cao cổ ăn rau củ."]] },
      ], slides: [
        { step: 1, image: img("reading-1"), top: "Molly", build: [["[who:She]", "cô ấy"], ["[key:looks after]", "chăm sóc"], ["[plain:the big animals].", "những con thú to"]], vi: "Cô ấy chăm những con thú to." },
        { step: 1, image: img("reading-5"), bad: "Molly feed the lions.", line: "[who:Molly] [key:feeds] [plain:the lions].", vi: "Molly là she: thêm s." },
        { step: 1, image: img("reading-3"), ask: { q: "[ask:What] [be:are] [who:her favorite animals]?", a: "[who:They|be:’re] [key:elephants]." }, vi: "Cô ấy thích nhất con gì?", aVi: "Voi." },
        { step: 2, image: img("reading-4"), build: [["[who:She]", "cô ấy"], ["[key:starts work]", "bắt đầu làm"], ["[plain:at seven o’clock].", "lúc bảy giờ"]], vi: "Bảy giờ cô ấy làm việc." },
        { step: 2, image: img("reading-6"), ask: { q: "[ask:What time] [be:does] [who:Molly] [key:go home]?", a: "[who:She] [key:goes home] [plain:at three o’clock]." }, vi: "Molly về nhà lúc mấy giờ?", aVi: "Lúc ba giờ." },
        { step: 3, image: img("lion"), build: [["[who:Lions]", "sư tử"], ["[key:eat]", "ăn"], ["[plain:meat].", "thịt"]], vi: "Sư tử ăn thịt." },
        { step: 3, image: img("elephant"), ask: { q: "[ask:What] [be:do] [who:elephants] [key:eat]?", a: "[who:They] [key:eat] [plain:vegetables]." }, vi: "Voi ăn gì?", aVi: "Chúng ăn rau củ." },
      ] },
      oops: { wrong: "She work at a zoo.", right: "She works at a zoo.", tip: "She: works, feeds, loves.", tipVi: "Với she: thêm s." },
    },

    /* ---------------- 6: listening, speaking, writing (p. 77) ---------------- */
    {
      id: "6", title: "Ben’s day at the zoo", titleVi: "Ben đi sở thú", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "77", cols: 3, stop: img("ben"),
      words: [
        w("monkey", "con khỉ", "monkey", "The monkey can climb.", "Con khỉ biết leo trèo."),
        w("parrot", "con vẹt", "parrot", "The parrot can talk.", "Con vẹt biết nói."),
        w("zebra", "ngựa vằn", "zebra", "The zebra is black and white.", "Ngựa vằn có màu đen trắng."),
        w("sandwich", "bánh mì kẹp", "sandwich", "I have a sandwich.", "Mình có bánh mì kẹp."),
        w("drink", "đồ uống", "drink", "I have a drink.", "Mình có đồ uống."),
        w("cookie", "bánh quy", "cookie", "I have a cookie.", "Mình có bánh quy."),
      ],
      listening: { title: "Ben at the zoo", titleVi: "Ben ở sở thú", source: "Written for this review. The book’s recording is for page 77.", sourceVi: "Viết riêng cho trang ôn tập. Bài nghe trong sách ở trang 77.", items: [
        { say: "Hello! I’m Ben. My favorite animals are monkeys.", vi: "Chào bạn! Mình là Ben. Mình thích nhất là khỉ.", image: img("ben"), ask: "What are Ben’s favorite animals?", askVi: "Ben thích nhất con gì?", options: ["monkeys", "parrots", "zebras"], answer: "monkeys" },
        { say: "Look! There are five monkeys in the tree.", vi: "Nhìn kìa! Có năm con khỉ trên cây.", image: img("listen-monkeys"), ask: "How many monkeys are there?", askVi: "Có mấy con khỉ?", options: ["three", "five", "seven"], answer: "five" },
        { say: "The zebras don’t eat meat. They eat vegetables.", vi: "Ngựa vằn không ăn thịt. Chúng ăn rau củ.", image: img("listen-zebras"), ask: "What do the zebras eat?", askVi: "Ngựa vằn ăn gì?", options: ["meat", "cake", "vegetables"], answer: "vegetables" },
        { say: "In my lunchbox I have a sandwich, a drink, and a cookie.", vi: "Trong hộp cơm mình có bánh mì kẹp, đồ uống và bánh quy.", image: img("lunchbox"), ask: "What is in Ben’s lunchbox?", askVi: "Hộp cơm của Ben có gì?", options: ["bread, cheese, and yogurt", "a sandwich, a drink, and a cookie", "a cake and a drink"], answer: "a sandwich, a drink, and a cookie" },
      ] },
      writing: { title: "Write about your family", titleVi: "Viết về gia đình em", how: "Choose words for each line, then read your writing aloud.", howVi: "Chọn từ cho mỗi dòng rồi đọc to bài viết của em.", lines: [
        { en: "My mom works in a ___.", options: ["hospital", "bank", "store"] },
        { en: "My dad works in a ___.", options: ["school", "police station", "garage"] },
        { en: "I like ___.", options: ["lions, tigers, and monkeys", "parrots, zebras, and elephants"] },
        { en: "In my lunchbox I have ___.", options: ["a sandwich, a drink, and a cookie", "bread, cheese, and yogurt"] },
      ] },
      /* where do the commas and “and” go? tap them into place */
      commas: [
        { things: ["lions", "tigers", "monkeys", "zebras"], start: "I like", vi: "Mình thích sư tử, hổ, khỉ và ngựa vằn." },
        { things: ["bread", "cheese", "yogurt"], start: "For breakfast I eat", vi: "Bữa sáng mình ăn bánh mì, phô mai và sữa chua." },
        { things: ["a sandwich", "a drink", "a cookie"], start: "In my lunchbox I have", vi: "Hộp cơm mình có bánh mì kẹp, đồ uống và bánh quy." },
      ],
      grammar: { title: "Favorite, how many, commas", titleVi: "Thích nhất, bao nhiêu, dấu phẩy", steps: [
        { step: "Step 1 · Favorite · Thích nhất", title: "What are his favorite animals?", titleVi: "Bạn ấy thích nhất con gì?", formula: "What are + his / her + favorite animals?\nThey’re + animals.",
          arrows: [["Ben", "his", "Bạn trai → his; bạn gái → her."], ["They are", "They’re", "Viết ngắn thành They’re."]],
          en: "Use his for a boy, her for a girl.", vi: "Bạn trai dùng his, bạn gái dùng her.", image: img("monkey"), examples: [["What are Ben’s favorite animals? They’re monkeys.", "Ben thích nhất con gì? Là khỉ."]] },
        { step: "Step 2 · How many · Bao nhiêu", title: "How many monkeys are there?", titleVi: "Có mấy con khỉ?", formula: "How many + animals + are there?\nThere are + number.",
          arrows: [["a monkey", "monkeys", "Sau How many dùng số nhiều."], ["There is", "There are", "Từ hai con trở lên → are."]],
          en: "Answer with There are and a number.", vi: "Trả lời bằng There are và con số.", image: img("listen-monkeys"), examples: [["How many monkeys are there? There are five.", "Có mấy con khỉ? Có năm con."]] },
        { step: "Step 3 · Commas · Dấu phẩy", title: "bread, cheese, and yogurt", titleVi: "Kể nhiều thứ", formula: "thing, + thing, + and + thing",
          arrows: [["bread cheese yogurt", "bread, cheese, yogurt", "Giữa các thứ đặt dấu phẩy."], ["cheese, yogurt", "cheese, and yogurt", "Trước thứ cuối thêm and."]],
          en: "Put commas between things and and before the last.", vi: "Dấu phẩy ở giữa, and trước thứ cuối.", images: [img("sandwich"), img("cookie")], examples: [["For breakfast I eat bread, cheese, and yogurt.", "Bữa sáng mình ăn bánh mì, phô mai và sữa chua."], ["She looks after elephants, giraffes, lions, and tigers.", "Cô ấy chăm voi, hươu, sư tử và hổ."]] },
      ], slides: [
        { step: 1, image: img("ben"), top: "Favorite", build: [["[ask:What]", "cái gì"], ["[be:are]", "là"], ["[who:his]", "của bạn ấy"], ["[key:favorite animals]?", "con thú thích nhất"]], vi: "Bạn ấy thích nhất con gì?" },
        { step: 1, image: img("monkey"), build: [["[who:They|be:’re]", "chúng là"], ["[key:monkeys].", "khỉ"]], vi: "Là khỉ." },
        { step: 2, image: img("listen-monkeys"), top: "How many?", build: [["[ask:How many]", "bao nhiêu"], ["[key:monkeys]", "con khỉ"], ["[be:are] [who:there]?", "có"]], vi: "Có mấy con khỉ?" },
        { step: 2, image: img("listen-monkeys"), line: "[who:There] [be:are] [key:five].", vi: "Có năm con." },
        { step: 2, image: img("parrot"), ask: { q: "[ask:What] [be:are] [who:your] [key:favorite animals]?", a: "[who:They|be:’re] [key:parrots]." }, vi: "Bạn thích nhất con gì?", aVi: "Là vẹt." },
        { step: 3, image: img("sandwich"), top: "Commas", line: "[plain:bread,] [plain:cheese,] [key:and] [plain:yogurt]", vi: "Phẩy, phẩy, rồi and." },
        { step: 3, image: img("zebra"), bad: "I like lions tigers zebras.", line: "[who:I] [be:like] [plain:lions, tigers,] [key:and] [plain:zebras].", vi: "Nhớ dấu phẩy và and." },
        { step: 3, image: img("lunchbox"), ask: { q: "[ask:What] [be:is] [plain:in your lunchbox]?", a: "[who:I] [be:have] [plain:a sandwich, a drink,] [key:and] [plain:a cookie]." }, vi: "Hộp cơm bạn có gì?", aVi: "Mình có bánh mì kẹp, đồ uống và bánh quy." },
      ] },
      oops: { wrong: "How many monkey is there?", right: "How many monkeys are there?", tip: "Many monkeys: add s and use are.", tipVi: "Nhiều con: thêm s và dùng are." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q001", lesson: "1", mode: "mc", prompt: "What is this?", answer: "hospital", options: ["hospital", "school", "store"], image: "assets/img/hospital.webp" },
    { id: "q002", lesson: "1", mode: "mc", prompt: "What is this?", answer: "school", options: ["school", "airport", "fire station"], image: "assets/img/school.webp" },
    { id: "q003", lesson: "1", mode: "mc", prompt: "What is this?", answer: "airport", options: ["airport", "police station", "hospital"], image: "assets/img/airport.webp" },
    { id: "q004", lesson: "1", mode: "mc", prompt: "What is this?", answer: "police station", options: ["police station", "fire station", "school"], image: "assets/img/police-station.webp" },
    { id: "q005", lesson: "1", mode: "mc", prompt: "What is this?", answer: "fire station", options: ["fire station", "police station", "store"], image: "assets/img/fire-station.webp" },
    { id: "q006", lesson: "1", mode: "mc", prompt: "What is this?", answer: "store", options: ["store", "airport", "hospital"], image: "assets/img/store.webp" },
    { id: "q007", lesson: "1", mode: "mc", prompt: "What does Milo’s dad do?", passage: "Mimi: What does your dad do, Milo? Milo: My dad’s a police officer. He works in a police station.", answer: "He’s a police officer.", options: ["He’s a police officer.", "He’s a teacher.", "He’s a doctor."], hint: "Read what Milo says." },
    { id: "q008", lesson: "1", mode: "mc", prompt: "Where does Milo’s grandma work?", passage: "Mimi: Does your grandma work? Milo: Yes, she does. She works in a store.", answer: "in a store", options: ["in a store", "in a school", "in a hospital"], hint: "Read what Milo says." },
    { id: "q009", lesson: "1", mode: "mc", prompt: "Where is Milo’s mom?", passage: "Mimi: Does your mom work? Milo: No, she doesn’t. She’s at home with the baby.", answer: "at home", options: ["at home", "in a store", "in a hospital"], image: "assets/img/story-2.webp", hint: "Read what Milo says." },
    { id: "q010", lesson: "1", mode: "mc", prompt: "What is in Grandma’s store?", passage: "Milo: Look! There are lots of cakes here. Grandma: Have a cake, you two. Mimi: Oh, thank you!", answer: "cakes", options: ["cakes", "books", "toys"], hint: "There are lots of …" },
    { id: "q011", lesson: "1", mode: "blank", prompt: "My dad’s ___ police officer.", answer: "a", accept: ["a"], image: "assets/img/police-officer.webp" },
    { id: "q012", lesson: "1", mode: "blank", prompt: "He works ___ a police station.", answer: "in", accept: ["in"], image: "assets/img/police-station.webp" },
    { id: "q013", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "She works in a store.", words: ["She", "works", "in", "a", "store."], image: "assets/img/story-3.webp" },
    { id: "q014", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "My dad is a police officer.", words: ["My", "dad", "is", "a", "police", "officer."], image: "assets/img/police-officer.webp" },
    /* lesson 2 */
    { id: "q015", lesson: "2", mode: "mc", prompt: "Where does Dr. Poppy work?", answer: "She works in a hospital.", options: ["She works in a hospital.", "She works in a school.", "He works in a hospital."], image: "assets/img/doctor.webp" },
    { id: "q016", lesson: "2", mode: "mc", prompt: "Where does Mr. Reed work?", answer: "He works in a school.", options: ["He works in a school.", "He works in a store.", "She works in a school."], image: "assets/img/teacher.webp" },
    { id: "q017", lesson: "2", mode: "mc", prompt: "Where does Captain Sky work?", answer: "She works in an airport.", options: ["She works in an airport.", "She works in a fire station.", "She works in a store."], image: "assets/img/pilot.webp" },
    { id: "q018", lesson: "2", mode: "mc", prompt: "Where ___ he work?", answer: "does", options: ["does", "do", "is"], image: "assets/img/firefighter.webp" },
    { id: "q019", lesson: "2", mode: "mc", prompt: "Does she work in a school?", answer: "No, she doesn’t.", options: ["No, she doesn’t.", "No, she don’t.", "No, she isn’t."], image: "assets/img/baker.webp" },
    { id: "q020", lesson: "2", mode: "mc", prompt: "Does he work in a police station?", answer: "Yes, he does.", options: ["Yes, he does.", "Yes, he is.", "Yes, he works."], image: "assets/img/police-officer.webp" },
    { id: "q021", lesson: "2", mode: "mc", prompt: "She ___ in a store.", answer: "works", options: ["works", "work", "working"], image: "assets/img/baker.webp" },
    { id: "q022", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Where does she work?", options: ["Where does she work?", "Where do she work?", "Where does she works?"], image: "assets/img/doctor.webp", hint: "does + work" },
    { id: "q023", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "Does he work in a school?", options: ["Does he work in a school?", "Does he works in a school?", "Do he work in a school?"], image: "assets/img/teacher.webp", hint: "does + work" },
    { id: "q024", lesson: "2", mode: "tf", prompt: "True or False: A firefighter works in a fire station.", answer: "True", image: "assets/img/firefighter.webp" },
    { id: "q025", lesson: "2", mode: "blank", prompt: "Does your mom ___ in a hospital?", answer: "work", accept: ["work"], image: "assets/img/hospital.webp" },
    { id: "q026", lesson: "2", mode: "blank", prompt: "Does he work in a store? No, he ___.", answer: "doesn’t", accept: ["doesn’t", "doesn't", "does not"], image: "assets/img/teacher.webp" },
    { id: "q027", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Where does he work?", words: ["Where", "does", "he", "work?"], image: "assets/img/police-officer.webp" },
    { id: "q028", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Does she work in a hospital?", words: ["Does", "she", "work", "in", "a", "hospital?"], image: "assets/img/doctor.webp" },
    /* lesson 3 */
    { id: "q029", lesson: "3", mode: "mc", prompt: "What is this?", answer: "station", options: ["station", "zoo", "bank"], image: "assets/img/station.webp" },
    { id: "q030", lesson: "3", mode: "mc", prompt: "What is this?", answer: "zoo", options: ["zoo", "park", "garage"], image: "assets/img/zoo.webp" },
    { id: "q031", lesson: "3", mode: "mc", prompt: "What is this?", answer: "supermarket", options: ["supermarket", "station", "bank"], image: "assets/img/supermarket.webp" },
    { id: "q032", lesson: "3", mode: "mc", prompt: "What is this?", answer: "bank", options: ["bank", "garage", "zoo"], image: "assets/img/bank.webp" },
    { id: "q033", lesson: "3", mode: "mc", prompt: "What is this?", answer: "garage", options: ["garage", "supermarket", "park"], image: "assets/img/garage.webp" },
    { id: "q034", lesson: "3", mode: "mc", prompt: "What is this?", answer: "park", options: ["park", "station", "bank"], image: "assets/img/park.webp" },
    { id: "q035", lesson: "3", mode: "mc", prompt: "Where do we see trains?", answer: "at the station", options: ["at the station", "at the bank", "at the supermarket"], image: "assets/img/station.webp" },
    { id: "q036", lesson: "3", mode: "mc", prompt: "We ___ to the zoo.", answer: "go", options: ["go", "goes", "going"], image: "assets/img/zoo.webp" },
    { id: "q037", lesson: "3", mode: "tf", prompt: "True or False: We buy food at the supermarket.", answer: "True", image: "assets/img/supermarket.webp" },
    { id: "q038", lesson: "3", mode: "tf", prompt: "True or False: We see planes at the bank.", answer: "False", image: "assets/img/bank.webp", hint: "Planes are at the airport." },
    { id: "q039", lesson: "3", mode: "blank", prompt: "Let’s go ___ the park!", answer: "to", accept: ["to"], image: "assets/img/park.webp" },
    { id: "q040", lesson: "3", mode: "blank", prompt: "He fixes cars in a ___.", answer: "garage", accept: ["garage"], image: "assets/img/garage.webp", hint: "g…" },
    { id: "q041", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We go to the zoo.", words: ["We", "go", "to", "the", "zoo."], image: "assets/img/zoo.webp" },
    { id: "q042", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s go to the park!", words: ["Let’s", "go", "to", "the", "park!"], image: "assets/img/park.webp" },
    /* lesson 4 */
    { id: "q043", lesson: "4", mode: "mc", prompt: "What is this?", answer: "lake", options: ["lake", "gate", "cake"], image: "assets/img/lake.webp" },
    { id: "q044", lesson: "4", mode: "mc", prompt: "What is this?", answer: "gate", options: ["gate", "game", "face"], image: "assets/img/gate.webp" },
    { id: "q045", lesson: "4", mode: "mc", prompt: "What is this?", answer: "face", options: ["face", "cake", "plane"], image: "assets/img/face.webp" },
    { id: "q046", lesson: "4", mode: "mc", prompt: "What is this?", answer: "plane", options: ["plane", "van", "lake"], image: "assets/img/plane.webp" },
    { id: "q047", lesson: "4", mode: "mc", prompt: "What is this?", answer: "cake", options: ["cake", "cat", "gate"], image: "assets/img/cake.webp" },
    { id: "q048", lesson: "4", mode: "mc", prompt: "What is this?", answer: "game", options: ["game", "gate", "face"], image: "assets/img/game.webp" },
    { id: "q049", lesson: "4", mode: "mc", prompt: "Which word has the long a sound, like “cake”?", answer: "lake", options: ["lake", "cat", "van"] },
    { id: "q050", lesson: "4", mode: "mc", prompt: "Which word has the short a sound, like “cat”?", answer: "van", options: ["van", "plane", "gate"] },
    { id: "q051", lesson: "4", mode: "mc", prompt: "Do we say the last e in “cake”?", answer: "No, it’s quiet.", options: ["No, it’s quiet.", "Yes, we do."], image: "assets/img/cake.webp", hint: "c-a-k …" },
    { id: "q052", lesson: "4", mode: "mc", prompt: "Which word has the same a sound as “gate”?", answer: "face", options: ["face", "cat", "van"], image: "assets/img/gate.webp", hint: "g-ā-t" },
    { id: "q053", lesson: "4", mode: "blank", prompt: "It’s my birthday. We have a big ___. (bánh kem)", answer: "cake", image: "assets/img/cake.webp", accept: ["cake"] },
    { id: "q054", lesson: "4", mode: "blank", prompt: "The ___ is in the sky.", answer: "plane", accept: ["plane"], image: "assets/img/plane.webp", hint: "pl…" },
    { id: "q055", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Please close the gate.", words: ["Please", "close", "the", "gate."], image: "assets/img/gate.webp" },
    { id: "q056", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s play a game.", words: ["Let’s", "play", "a", "game."], image: "assets/img/game.webp" },
    /* lesson 5 */
    { id: "q057", lesson: "5", mode: "mc", prompt: "Where does Molly work?", passage: "I’m at the zoo today with Molly. Molly works at the zoo. She looks after the big animals.", answer: "at a zoo", options: ["at a zoo", "in a school", "in a bank"] },
    { id: "q058", lesson: "5", mode: "mc", prompt: "What are Molly’s favorite animals?", passage: "Her favorite animals are the elephants. There are six elephants.", answer: "elephants", options: ["elephants", "lions", "monkeys"] },
    { id: "q059", lesson: "5", mode: "mc", prompt: "How many elephants are there?", passage: "Her favorite animals are the elephants. There are six elephants.", answer: "six", options: ["six", "three", "ten"] },
    { id: "q060", lesson: "5", mode: "mc", prompt: "What time does Molly start work?", passage: "Molly gets up at six o’clock. She starts work at seven o’clock.", answer: "at seven o’clock", options: ["at seven o’clock", "at six o’clock", "at three o’clock"] },
    { id: "q061", lesson: "5", mode: "mc", prompt: "What do lions and tigers eat?", passage: "First she feeds the lions and tigers. They eat meat. Then she feeds the giraffes and elephants. They eat vegetables.", answer: "meat", options: ["meat", "vegetables", "cake"], image: "assets/img/lion.webp" },
    { id: "q062", lesson: "5", mode: "mc", prompt: "What time does Molly go home?", passage: "Molly goes home at three o’clock. She is always happy. She loves her job!", answer: "at three o’clock", options: ["at three o’clock", "at seven o’clock", "at nine o’clock"] },
    { id: "q063", lesson: "5", mode: "mc", prompt: "She ___ after the big animals.", answer: "looks", options: ["looks", "look", "looking"], image: "assets/img/reading-2.webp" },
    { id: "q064", lesson: "5", mode: "tf", prompt: "True or False: Molly gets up at six o’clock.", passage: "Molly gets up at six o’clock. She starts work at seven o’clock.", answer: "True", image: "assets/img/reading-4.webp" },
    { id: "q065", lesson: "5", mode: "tf", prompt: "True or False: Giraffes and elephants eat vegetables.", passage: "First she feeds the lions and tigers. They eat meat. Then she feeds the giraffes and elephants. They eat vegetables.", answer: "True", hint: "Read the last two sentences." },
    { id: "q066", lesson: "5", mode: "tf", prompt: "True or False: Molly loves her job.", passage: "Molly goes home at three o’clock. She is always happy. She loves her job!", answer: "True", image: "assets/img/reading-6.webp" },
    { id: "q067", lesson: "5", mode: "blank", prompt: "Molly works ___ a zoo.", answer: "at", accept: ["at"], image: "assets/img/reading-1.webp" },
    { id: "q068", lesson: "5", mode: "blank", prompt: "Lions eat ___.", answer: "meat", accept: ["meat"], image: "assets/img/meat.webp", hint: "not vegetables" },
    { id: "q069", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "She looks after the lions.", words: ["She", "looks", "after", "the", "lions."], image: "assets/img/lion.webp" },
    { id: "q070", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "There are six elephants.", words: ["There", "are", "six", "elephants."], image: "assets/img/reading-3.webp" },
    { id: "q092", lesson: "5", mode: "mc", prompt: "What does Molly do first?", passage: "First she feeds the lions and tigers. They eat meat. Then she feeds the giraffes and elephants. They eat vegetables.", answer: "feed the lions and tigers", options: ["feed the lions and tigers", "feed the giraffes", "go home"], hint: "Find the word First." },
    /* lesson 6 */
    { id: "q071", lesson: "6", mode: "mc", prompt: "What is this?", answer: "monkey", options: ["monkey", "parrot", "zebra"], image: "assets/img/monkey.webp" },
    { id: "q072", lesson: "6", mode: "mc", prompt: "What is this?", answer: "parrot", options: ["parrot", "tiger", "monkey"], image: "assets/img/parrot.webp" },
    { id: "q073", lesson: "6", mode: "mc", prompt: "What is this?", answer: "zebra", options: ["zebra", "giraffe", "parrot"], image: "assets/img/zebra.webp" },
    { id: "q074", lesson: "6", mode: "mc", prompt: "What is this?", answer: "sandwich", options: ["sandwich", "cookie", "drink"], image: "assets/img/sandwich.webp" },
    { id: "q075", lesson: "6", mode: "mc", prompt: "___ many monkeys are there?", answer: "How", options: ["How", "What", "Where"], image: "assets/img/monkey.webp" },
    { id: "q076", lesson: "6", mode: "mc", prompt: "How many parrots are there? ___ two.", answer: "There are", options: ["There are", "They’re", "There is"] },
    { id: "q077", lesson: "6", mode: "mc", prompt: "Mia likes zebras. What are her favorite animals? ___ zebras.", answer: "They’re", options: ["They’re", "There are", "She’s"], image: "assets/img/zebra.webp" },
    { id: "q078", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "I like lions, tigers, and monkeys.", options: ["I like lions, tigers, and monkeys.", "I like lions tigers and monkeys.", "I like, lions tigers and monkeys."], image: "assets/img/monkey.webp", hint: "Put a comma between the animals." },
    { id: "q079", lesson: "6", mode: "mc", prompt: "For lunch I have bread, ___ and yogurt.", answer: "cheese", options: ["cheese", "monkey", "a store"], image: "assets/img/sandwich.webp", hint: "You can eat it." },
    { id: "q080", lesson: "6", mode: "mc", prompt: "Ben likes monkeys. They are ___ favorite animals.", answer: "his", options: ["his", "her", "he"], image: "assets/img/ben.webp", hint: "Ben is a boy." },
    { id: "q081", lesson: "6", mode: "blank", prompt: "I have a sandwich, a drink, ___ a cookie.", answer: "and", accept: ["and"], image: "assets/img/cookie.webp" },
    { id: "q082", lesson: "6", mode: "blank", prompt: "How many ___ are there? (monkey)", answer: "monkeys", accept: ["monkeys"], image: "assets/img/listen-monkeys.webp" },
    { id: "q083", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "How many monkeys are there?", words: ["How", "many", "monkeys", "are", "there?"], image: "assets/img/monkey.webp" },
    { id: "q084", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What are his favorite animals?", words: ["What", "are", "his", "favorite", "animals?"], image: "assets/img/ben.webp" },
    { id: "q091", lesson: "6", mode: "mc", prompt: "What is in Ben’s lunchbox?", passage: "Ben: In my lunchbox I have a sandwich, a drink, and a cookie.", answer: "a sandwich, a drink and a cookie", options: ["a sandwich, a drink and a cookie", "a cake and a drink", "bread, cheese and yogurt"], hint: "In my lunchbox I have …" },
    /* mixed */
    { id: "q085", lesson: "mix", mode: "mc", prompt: "Where does a pilot work?", answer: "in an airport", options: ["in an airport", "in a bank", "in a garage"], image: "assets/img/pilot.webp" },
    { id: "q086", lesson: "mix", mode: "mc", prompt: "Who works in a hospital?", answer: "a doctor", options: ["a doctor", "a baker", "a pilot"], image: "assets/img/hospital.webp" },
    { id: "q087", lesson: "mix", mode: "blank", prompt: "She works ___ an airport.", answer: "in", accept: ["in", "at"], image: "assets/img/airport.webp" },
    { id: "q088", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "He works in a fire station.", words: ["He", "works", "in", "a", "fire", "station."], image: "assets/img/firefighter.webp" },
    { id: "q089", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "My mom works in a cake store.", words: ["My", "mom", "works", "in", "a", "cake", "store."], image: "assets/img/store.webp" },
    { id: "q090", lesson: "mix", mode: "mc", prompt: "Which two words have the same a sound?", answer: "lake and game", options: ["lake and game", "lake and cat", "game and van"], image: "assets/img/lake.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit9-puffpaw-tower", title: "Puffpaw Tower", titleWords: ["Puffpaw", "Tower"], course: "Family and Friends 2 · Unit 9", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "a dollhouse tower block of plush animals where each floor is somebody’s workplace; brick walls, a brass lift plate and sliding doors frame the lessons",
      navigation: "a brass lift panel: one round floor button per lesson whose ring lights up when that floor’s words are heard, with a dial needle that swings to the open floor; then rooftop, mail room and playroom",
      signature: "the lift: choose a worker, press a floor, the doors slide open on that workplace and the class asks Does she work in a …?; the big review delivers eleven workers to their floors",
      fonts: ["Potta One", "Be Vietnam Pro"],
      palette: ["#642515", "#eec25a", "#1f6f6a", "#f29b7f", "#35589a", "#fbf1e6"],
      motifs: ["brick tower", "brass lift plate and floor dial", "sliding lift doors", "staff name badges", "little lit windows"],
    },
    theme: { colors: { deep: "#642515", accent1: "#eec25a", accent2: "#1f6f6a", accent3: "#f29b7f", accent4: "#35589a", sky: "#f6d9c4", paper: "#fbf1e6", ink: "#2c1c18" } },
    hero: { image: img("hero"), alt: "A tall toy tower block with a lit room on every floor and plush animals at work", line: "Everybody has a floor. Where does she work?", lineVi: "Mỗi người một tầng. Cô ấy làm việc ở đâu?", start: "Ride the lift", focus: "50% 40%" },
    guide: { name: "Biscuit", image: img("biscuit"), alt: "Biscuit, a puppy lift operator with a red cap", hello: "Hi, I’m Biscuit. I drive the lift. Which floor?", helloVi: "Chào, mình là Biscuit. Mình lái thang máy. Tầng mấy ạ?" },
    lessons,
    final: {
      intro: "Ride through every floor again, then take each worker to the right floor.", introVi: "Đi lại từng tầng, rồi đưa mỗi người đến đúng tầng làm việc.",
      stop: img("hero"),
      summary: [
        { lesson: "Floor by floor", lessonVi: "Mỗi tầng một nơi", cue: "What does your dad do?", cueVi: "Bố bạn làm nghề gì?", reply: "My dad’s a police officer.", replyVi: "Bố mình là cảnh sát.", key: "He / She + works in a + place", keyVi: "works in a + nơi làm" },
        { lesson: "Where does she work?", lessonVi: "Cô ấy làm ở đâu?", cue: "Does she work in a hospital?", cueVi: "Cô ấy làm ở bệnh viện phải không?", reply: "Yes, she does.", replyVi: "Đúng vậy.", key: "Does … work? does / doesn’t", keyVi: "Sau Does, work bỏ s" },
        { lesson: "Places to go", lessonVi: "Những nơi mình đến", cue: "Let’s go to the park!", cueVi: "Đi công viên nào!", reply: "We go to the zoo.", replyVi: "Chúng mình đi sở thú.", key: "go to the + place", keyVi: "Đi đâu: to the" },
        { lesson: "The magic e", lessonVi: "Chữ e phép thuật", cue: "cat, van", cueVi: "a ngắn", reply: "lake, gate, plane", replyVi: "a dài", key: "a_e: the e is quiet", keyVi: "e cuối không đọc, a đọc là ây" },
        { lesson: "She works at a zoo!", lessonVi: "Ở sở thú", cue: "Where does Molly work?", cueVi: "Molly làm ở đâu?", reply: "She works at a zoo.", replyVi: "Cô ấy làm ở sở thú.", key: "She looks after the animals.", keyVi: "She: động từ thêm s" },
        { lesson: "Ben’s day at the zoo", lessonVi: "Ben đi sở thú", cue: "How many monkeys are there?", cueVi: "Có mấy con khỉ?", reply: "There are five.", replyVi: "Có năm con.", key: "lions, tigers, and monkeys", keyVi: "Dấu phẩy và and" },
      ],
      stories: [{ title: lessons[0].story.title, titleVi: lessons[0].story.titleVi, right: lessons[0].story.right, lines: lessons[0].story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "fog",
      /* one worker per floor, ground floor first */
      items: STAFF.map((s) => ({ word: s.name, vi: s.jobVi, image: img(s.pic), place: PLACE[s.place][0], placeVi: PLACE[s.place][2], placeImage: img(s.place), job: s.job, p: s.p, line: workLine(s), lineVi: workVi(s) })),
      board: "At work: {n} of {total}", boardVi: "Đã đi làm: {n}/{total} người",
      got: "Ding! {word} is at work.", gotVi: "Đinh! Một {vi} đã đến chỗ làm.",
      all: "Every floor is busy!", allVi: "Tầng nào cũng có người làm việc rồi!",
      some: "Keep going!", someVi: "Tiếp tục nào!", again: "Start a new morning", againVi: "Bắt đầu buổi sáng mới",
      how: "Answer to take one more worker up in the lift.", finish: "To the rooftop", cheerAll: "What a team!", cheerSome: "Good try!",
    },
    questions: QUESTIONS,
  };
})();
