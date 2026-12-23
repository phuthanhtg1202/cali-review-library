/* Sun Clock, Family and Friends 4 Unit 14 “We were fishing” (Student Book pages 112–117).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/sunclock.js.
   Source: the Lesson Guide of this library (public/Lesson-Guide.csv, Book 4 Unit 14), the Student Book's scope and
   sequence, and the Unit 14 test of the Testing and Evaluation Book (the eight family words). The Student Book pages
   of this unit could not be read, so the story, the song, the chant, the reading, the listening and the poem frame are
   our own practice texts (the book's texts are not copied).
   Every picture under assets/img/ is a placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one lightbox card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const colors = { deep: "#2b1e5c", accent1: "#ffd27a", accent2: "#a8432a", accent3: "#89c9e8", accent4: "#7c2e6e", paper: "#fff4e3", ink: "#1e1638", lake: "#2f6f8f", sun: "#ffb23e" };

  const story = {
    title: "We were fishing!", titleVi: "Hồi đó ông bà đang câu cá!", right: ["Grandpa", "Mom"],
    panels: [
      { image: img("story-1"), alt: "Lena and Grandpa open an old photo album on the sofa", lines: [
        ["Lena", "Grandpa, look! Who’s this?", "Ông ơi, nhìn này! Ai đây ạ?"],
        ["Grandpa", "That’s me with my wife, Grandma May. We were fishing at the lake.", "Đó là ông với vợ ông, bà May. Ông bà đang câu cá ở hồ."]] },
      { image: img("story-2"), alt: "An old photo of a boy holding a tiny fish", lines: [
        ["Lena", "And who’s the boy with the tiny fish?", "Còn cậu bé cầm con cá tí hon là ai ạ?"],
        ["Grandpa", "That’s our son. It’s your dad!", "Đó là con trai của ông bà. Chính là bố cháu!"]] },
      { image: img("story-3"), alt: "An old photo of a girl eating a sandwich on the grass", lines: [
        ["Lena", "What was the girl doing?", "Cô bé kia đang làm gì vậy ạ?"],
        ["Grandpa", "That’s our daughter, Aunt Rosa. She was eating a sandwich.", "Đó là con gái ông bà, cô Rosa. Cô ấy đang ăn bánh mì kẹp."]] },
      { image: img("story-4"), alt: "Mom comes in with tea and smiles at Grandpa", lines: [
        ["Mom", "I know this lake! Grandpa is my father-in-law.", "Mẹ biết cái hồ này! Ông là bố chồng của mẹ."],
        ["Lena", "And Grandma May is your mother-in-law!", "Và bà May là mẹ chồng của mẹ!"]] },
      { image: img("story-5"), alt: "A photo of Aunt Rosa, Uncle Ben, cousin Kai and Lena at the lake", lines: [
        ["Grandpa", "Here’s Aunt Rosa with her husband, Uncle Ben, and their son, Kai.", "Đây là cô Rosa với chồng, chú Ben, và con trai họ, Kai."],
        ["Lena", "Kai is Dad’s nephew, and I’m Aunt Rosa’s niece!", "Kai là cháu trai của bố, còn cháu là cháu gái của cô Rosa!"]] },
      { image: img("story-6"), alt: "An old photo of young Dad falling into the lake with a splash", lines: [
        ["Lena", "What were you doing here, Grandpa?", "Ở bức ảnh này ông đang làm gì vậy?"],
        ["Grandpa", "We were fishing, and your dad fell in the lake! Splash!", "Cả nhà đang câu cá thì bố cháu ngã xuống hồ! Tõm!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 112) ---------- */
    {
      id: "1", title: "Grandpa’s photo album", titleVi: "Cuốn album của ông", sub: "Who is who in Lena’s family?", subVi: "Ai là ai trong gia đình Lena?",
      stop: img("cover-1"), page: 112, time: "6 AM", timeVi: "6 giờ sáng", cols: 4,
      words: [
        w("son", "con trai", "son", "Dad is Grandpa’s son.", "Bố là con trai của ông."),
        w("daughter", "con gái", "daughter", "Aunt Rosa is Grandpa’s daughter.", "Cô Rosa là con gái của ông."),
        w("husband", "chồng", "husband", "Uncle Ben is Aunt Rosa’s husband.", "Chú Ben là chồng của cô Rosa."),
        w("wife", "vợ", "wife", "Grandma May is Grandpa’s wife.", "Bà May là vợ của ông."),
        w("nephew", "cháu trai", "nephew", "Kai is Dad’s nephew.", "Kai là cháu trai của bố."),
        w("niece", "cháu gái", "niece", "Lena is Aunt Rosa’s niece.", "Lena là cháu gái của cô Rosa."),
        w("mother-in-law", "mẹ chồng / mẹ vợ", "mother-in-law", "Grandma May is Mom’s mother-in-law.", "Bà May là mẹ chồng của mẹ."),
        w("father-in-law", "bố chồng / bố vợ", "father-in-law", "Grandpa is Mom’s father-in-law.", "Ông là bố chồng của mẹ."),
      ],
      grammar: { kind: "talk", title: "Talking about family", titleVi: "Nói về gia đình", steps: [
        { step: "Step 1 · Who? · Ai?", title: "Ask about a photo", titleVi: "Hỏi về một bức ảnh", formula: "Who’s + this? → That’s + person",
          arrows: [["Who is this?", "Who’s this?", "Nói gọn: Who is → Who’s."], ["this", "That’s my dad.", "Trả lời bằng That’s + người."]],
          en: "Ask who is in the photo.", vi: "Hỏi ai ở trong ảnh.", image: img("story-1"),
          examples: [["Who’s this?", "Đây là ai?"], ["That’s my grandma.", "Đó là bà của mình."]] },
        { step: "Step 2 · ’s · Của ai", title: "Whose son? Whose niece?", titleVi: "Con của ai? Cháu của ai?", formula: "person + ’s + family word",
          arrows: [["Grandpa", "Grandpa’s son", "Của ai → thêm ’s sau tên người."], ["the son of Grandpa", "Grandpa’s son", "Tiếng Anh nói người trước, từ gia đình sau."]],
          en: "Add ’s to show the family link.", vi: "Thêm ’s để chỉ quan hệ gia đình.", images: [img("son"), img("niece")],
          examples: [["Dad is Grandpa’s son.", "Bố là con trai của ông."], ["I’m Aunt Rosa’s niece.", "Mình là cháu gái của cô Rosa."]] },
        { step: "Step 3 · In-law · Họ hàng bên chồng / vợ", title: "Family by marriage", titleVi: "Họ hàng qua hôn nhân", formula: "mother / father + -in-law",
          arrows: [["Dad’s mother", "Mom’s mother-in-law", "Mẹ của chồng → mẹ chồng: thêm -in-law."], ["Dad’s father", "Mom’s father-in-law", "Bố của chồng → bố chồng."]],
          en: "Your husband’s or wife’s parents are your in-laws.", vi: "Bố mẹ của chồng hoặc vợ là bố mẹ chồng, bố mẹ vợ.", images: [img("mother-in-law"), img("father-in-law")],
          examples: [["Grandpa is Mom’s father-in-law.", "Ông là bố chồng của mẹ."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Who?", build: [["[ask:Who’s]", "ai là"], ["[key:this]?", "người này"]], vi: "Đây là ai?" },
        { step: 1, image: img("story-1"), top: "That’s …", line: "[who:That’s] [key:my grandma].", vi: "Đó là bà của mình." },
        { step: 1, pair: ["Who’s", "Who is"], vi: "Who’s là cách nói ngắn của Who is", say: "Who’s. Who is." },
        { step: 2, image: img("son"), top: "Grandpa’s …", build: [["[who:Dad]", "bố"], ["[be:is]", "là"], ["[plain:Grandpa|key:’s]", "của ông"], ["[key:son].", "con trai"]], vi: "Bố là con trai của ông." },
        { step: 2, image: img("nephew"), top: "Dad’s …", line: "[who:Kai] [be:is] [plain:Dad|key:’s] [key:nephew].", vi: "Kai là cháu trai của bố." },
        { step: 2, image: img("story-5"), top: "Wrong way", bad: "Kai is nephew Dad.", line: "[who:Kai] [be:is] [plain:Dad|key:’s] [key:nephew].", vi: "Tên người + ’s đứng trước từ gia đình." },
        { step: 3, image: img("mother-in-law"), top: "-in-law", pair: ["Dad’s mother", "Mom’s mother-in-law"], mark: "→", vi: "Mẹ của bố → mẹ chồng của mẹ", say: "Dad’s mother. Mom’s mother-in-law." },
        { step: 3, image: img("father-in-law"), top: "Father-in-law", build: [["[who:Grandpa]", "ông"], ["[be:is]", "là"], ["[plain:Mom’s]", "của mẹ"], ["[key:father-in-law].", "bố chồng"]], vi: "Ông là bố chồng của mẹ." },
        { step: 2, image: img("daughter"), ask: { q: "[ask:Who’s] [plain:Aunt Rosa]?", a: "[who:She’s] [plain:Grandpa|key:’s] [key:daughter]." }, vi: "Cô Rosa là ai?", aVi: "Cô ấy là con gái của ông." },
        { step: 2, image: img("niece"), ask: { q: "[ask:Who’s] [plain:Lena]?", a: "[who:She’s] [plain:Aunt Rosa|key:’s] [key:niece]." }, vi: "Lena là ai?", aVi: "Bạn ấy là cháu gái của cô Rosa." },
        { step: 3, image: img("wife"), ask: { q: "[ask:Who’s] [plain:Grandma May]?", a: "[who:She’s] [plain:Grandpa|key:’s] [key:wife]." }, vi: "Bà May là ai?", aVi: "Bà là vợ của ông." },
      ] },
      story,
      oops: { right: "son, nephew: boys · daughter, niece: girls", rightVi: "con trai, cháu trai · con gái, cháu gái", tip: "Nephew is a boy. Niece is a girl.", tipVi: "Nephew là cháu trai. Niece là cháu gái." },
    },

    /* ---------- Lesson 2 · Grammar: past progressive (page 113) ---------- */
    {
      id: "2", title: "What were you doing?", titleVi: "Lúc đó bạn đang làm gì?", sub: "Stop the sun clock and say what was happening.", subVi: "Dừng đồng hồ mặt trời và kể việc đang diễn ra.",
      stop: img("cover-2"), page: 113, time: "9 AM", timeVi: "9 giờ sáng", cols: 3,
      words: [
        w("fishing", "câu cá", "fishing", "Grandpa was fishing.", "Ông đang câu cá."),
        w("having a picnic", "ăn dã ngoại", "picnic", "We were having a picnic.", "Cả nhà đang ăn dã ngoại."),
        w("taking photos", "chụp ảnh", "taking-photos", "Mom was taking photos.", "Mẹ đang chụp ảnh."),
        w("swimming", "bơi", "swimming", "Kai and Lena were swimming.", "Kai và Lena đang bơi."),
        w("sleeping", "ngủ", "sleeping", "Dad was sleeping under a tree.", "Bố đang ngủ dưới gốc cây."),
        w("looking at photos", "xem ảnh", "looking-at-photos", "I was looking at photos.", "Mình đang xem ảnh."),
      ],
      grammar: { title: "The past progressive", titleVi: "Thì quá khứ tiếp diễn", steps: [
        { step: "Step 1 · was · Một người", title: "I, he, she + was", titleVi: "I, he, she + was", formula: "I / he / she + was + verb + ing",
          arrows: [["He is fishing.", "He was fishing.", "Đang làm lúc đó (trong quá khứ) → is đổi thành was."], ["fish", "fishing", "Động từ luôn thêm -ing."]],
          en: "Use was + -ing for one person at a time in the past.", vi: "Một người đang làm gì vào lúc đó trong quá khứ: was + V-ing.", image: img("fishing"),
          examples: [["Grandpa was fishing.", "Ông đang câu cá."], ["I was looking at photos.", "Mình đang xem ảnh."]] },
        { step: "Step 2 · were · Nhiều người", title: "You, we, they + were", titleVi: "You, we, they + were", formula: "you / we / they + were + verb + ing",
          arrows: [["They are swimming.", "They were swimming.", "Nhiều người → are đổi thành were."], ["Kai and Lena", "they", "Hai người trở lên → dùng were."]],
          en: "Use were for you, we and they.", vi: "Dùng were cho you, we, they.", image: img("swimming"),
          examples: [["We were having a picnic.", "Chúng mình đang ăn dã ngoại."], ["They were swimming.", "Họ đang bơi."]] },
        { step: "Step 3 · not · Không", title: "wasn’t, weren’t", titleVi: "wasn’t, weren’t", formula: "person + wasn’t / weren’t + verb + ing",
          arrows: [["was not", "wasn’t", "Phủ định → thêm not, nói gọn wasn’t."], ["were not", "weren’t", "were not → weren’t."]],
          en: "Add not to say what wasn’t happening.", vi: "Thêm not để nói việc không diễn ra.", image: img("sleeping"),
          examples: [["Dad wasn’t fishing. He was sleeping!", "Bố không câu cá. Bố đang ngủ!"], ["We weren’t swimming.", "Chúng mình không bơi."]] },
        { step: "Step 4 · Ask · Hỏi", title: "What were you doing?", titleVi: "Lúc đó bạn đang làm gì?", formula: "What + were + you + doing? → I + was + verb + ing",
          arrows: [["You were fishing.", "Were you fishing?", "Câu hỏi Yes/No → đưa were lên đầu."], ["Were you …?", "What were you doing?", "Hỏi việc gì → What + were + you + doing?"], ["Yes, I was fishing.", "Yes, I was.", "Trả lời ngắn: Yes, I was. / No, I wasn’t."]],
          en: "Put was or were before the person to ask.", vi: "Muốn hỏi → đặt was / were trước người.", image: img("looking-at-photos"),
          examples: [["What were you doing?", "Lúc đó bạn đang làm gì?"], ["I was looking at photos.", "Mình đang xem ảnh."], ["Were you swimming? No, I wasn’t.", "Bạn đang bơi à? Không."]] },
      ], slides: [
        { step: 1, image: img("fishing"), top: "One person", build: [["[who:Grandpa]", "ông"], ["[be:was]", "đã đang"], ["[key:fishing].", "câu cá"]], vi: "Ông đang câu cá." },
        { step: 1, image: img("fishing"), top: "Now → then", pair: ["He is fishing.", "He was fishing."], mark: "→", vi: "Bây giờ → lúc đó (quá khứ)", say: "He is fishing. He was fishing." },
        { step: 1, image: img("taking-photos"), top: "She", line: "[who:Mom] [be:was] [key:taking] [plain:photos].", vi: "Mẹ đang chụp ảnh." },
        { step: 1, image: img("looking-at-photos"), top: "Missing -ing", bad: "I was look at photos.", line: "[who:I] [be:was] [key:looking] [plain:at photos].", vi: "Sau was luôn có V-ing." },
        { step: 2, image: img("swimming"), top: "Two or more", build: [["[who:Kai and Lena]", "Kai và Lena"], ["[be:were]", "đã đang"], ["[key:swimming].", "bơi"]], vi: "Kai và Lena đang bơi." },
        { step: 2, image: img("picnic"), top: "We", line: "[who:We] [be:were] [key:having] [plain:a picnic].", vi: "Chúng mình đang ăn dã ngoại." },
        { step: 2, image: img("swimming"), top: "was or were?", bad: "They was swimming.", line: "[who:They] [be:were] [key:swimming].", vi: "They đi với were." },
        { step: 3, image: img("sleeping"), top: "Not", build: [["[who:Dad]", "bố"], ["[be:wasn’t]", "không đang"], ["[key:fishing].", "câu cá"]], vi: "Bố không câu cá." },
        { step: 3, image: img("sleeping"), top: "He was …", line: "[who:He] [be:was] [key:sleeping]!", vi: "Bố đang ngủ!" },
        { step: 3, pair: ["weren’t", "were not"], vi: "weren’t là cách viết ngắn của were not", say: "weren’t. were not." },
        { step: 4, image: img("looking-at-photos"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:were]", "đã đang"], ["[who:you]", "bạn"], ["[key:doing]?", "làm"]], vi: "Lúc đó bạn đang làm gì?" },
        { step: 4, image: img("looking-at-photos"), top: "Answer", line: "[who:I] [be:was] [key:looking] [plain:at photos].", vi: "Mình đang xem ảnh." },
        { step: 4, image: img("swimming"), top: "Yes or no", line: "[be:Were] [who:you] [key:swimming]?", line2: "[plain:No,] [who:I] [be:wasn’t].", vi: "Bạn đang bơi à? Không." },
        { step: 1, image: img("taking-photos"), ask: { q: "[ask:What] [be:was] [who:Mom] [key:doing]?", a: "[who:She] [be:was] [key:taking] [plain:photos]." }, vi: "Lúc đó mẹ đang làm gì?", aVi: "Mẹ đang chụp ảnh." },
        { step: 2, image: img("picnic"), ask: { q: "[ask:What] [be:were] [who:they] [key:doing]?", a: "[who:They] [be:were] [key:having] [plain:a picnic]." }, vi: "Lúc đó họ đang làm gì?", aVi: "Họ đang ăn dã ngoại." },
        { step: 4, image: img("sleeping"), ask: { q: "[be:Was] [who:Dad] [key:fishing]?", a: "[plain:No,] [who:he] [be:wasn’t]. [who:He] [be:was] [key:sleeping]." }, vi: "Bố đang câu cá à?", aVi: "Không. Bố đang ngủ." },
      ] },
      builder: {
        how: "Stop the clock: pick a person and an action. Then tap a sentence to hear it.", howVi: "Dừng đồng hồ: chọn một người và một hoạt động. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Grandpa", image: img("grandpa") }, { label: "Kai and Lena", image: img("kai-and-lena") }, { label: "you", image: img("guide-lena") }] },
          { label: "Doing what?", labelVi: "Đang làm gì?", options: [{ label: "fishing", image: img("fishing") }, { label: "swimming", image: img("swimming") }, { label: "taking photos", image: img("taking-photos") }, { label: "sleeping", image: img("sleeping") }] },
        ],
        rows: [
          ["Grandpa", "was", "was", "He", "ông", "Ông"],
          ["Kai and Lena", "were", "were", "They", "Kai và Lena", "Hai bạn"],
          ["you", "were", "was", "I", "bạn", "Mình"],
        ].flatMap(([who, qBe, aBe, pro, viWho, viPro], i) => [
          ["fishing", "", "fishing", "câu cá"], ["swimming", "", "swimming", "bơi"], ["taking", "photos", "taking-photos", "chụp ảnh"], ["sleeping", "", "sleeping", "ngủ"],
        ].map(([ing, rest, pic, vn], j) => ({ pick: [i, j], image: img(pic),
          q: `[ask:What] [be:${qBe}] [who:${who}] [key:doing]?`,
          a: `[who:${pro}] [be:${aBe}] [key:${ing}]${rest ? ` [plain:${rest}]` : ""}.`,
          qVi: `Lúc đó ${viWho} đang làm gì?`, aVi: `${viPro} đang ${vn}.` }))),
        legend: [["ask", "What"], ["be", "was / were"], ["who", "person"], ["key", "verb + ing"], ["plain", "the rest"]],
      },
      oops: { wrong: "We was fishing.", right: "We were fishing.", tip: "I, he, she: was. You, we, they: were.", tipVi: "I, he, she đi với was. You, we, they đi với were." },
    },

    /* ---------- Lesson 3 · Grammar and song: dates and “was born” (page 114) ---------- */
    {
      id: "3", title: "When were you born?", titleVi: "Bạn sinh khi nào?", sub: "Read dates and say when people were born.", subVi: "Đọc ngày tháng và nói mọi người sinh khi nào.",
      stop: img("cover-3"), page: 114, time: "12 PM", timeVi: "12 giờ trưa", cols: 3,
      words: [
        w("January 1st", "ngày 1 tháng 1", "date-jan-1", "Grandpa was born on January 1st.", "Ông sinh ngày 1 tháng 1.", { say: "January first" }),
        w("March 2nd", "ngày 2 tháng 3", "date-mar-2", "Aunt Rosa was born on March 2nd.", "Cô Rosa sinh ngày 2 tháng 3.", { say: "March second" }),
        w("May 22nd", "ngày 22 tháng 5", "date-may-22", "Lena was born on May 22nd.", "Lena sinh ngày 22 tháng 5.", { say: "May twenty-second" }),
        w("July 9th", "ngày 9 tháng 7", "date-jul-9", "Dad was born on July 9th.", "Bố sinh ngày 9 tháng 7.", { say: "July ninth" }),
        w("October 3rd", "ngày 3 tháng 10", "date-oct-3", "Kai was born on October 3rd.", "Kai sinh ngày 3 tháng 10.", { say: "October third" }),
        w("December 15th", "ngày 15 tháng 12", "date-dec-15", "Mom was born on December 15th.", "Mẹ sinh ngày 15 tháng 12.", { say: "December fifteenth" }),
      ],
      grammar: { title: "Dates and “I was born …”", titleVi: "Ngày tháng và “Mình sinh …”", steps: [
        { step: "Step 1 · Dates · Ngày", title: "Say the date", titleVi: "Đọc ngày tháng", formula: "month + 1st / 2nd / 3rd / 9th …",
          arrows: [["July 9", "July 9th → July ninth", "Ngày đọc bằng số thứ tự: ninth, không phải nine."], ["1, 2, 3", "1st, 2nd, 3rd", "first, second, third: ba ngày đặc biệt."], ["22", "22nd → twenty-second", "Số tận cùng là 1, 2, 3 cũng đổi theo."]],
          en: "Dates use first, second, third, ninth …", vi: "Ngày tháng dùng số thứ tự: first, second, third, ninth…", images: [img("date-jul-9"), img("date-may-22")],
          examples: [["July 9th", "ngày 9 tháng 7"], ["May 22nd", "ngày 22 tháng 5"], ["October 3rd", "ngày 3 tháng 10"]] },
        { step: "Step 2 · in · Năm", title: "in + year", titleVi: "in + năm", formula: "person + was born + in + year",
          arrows: [["1971", "in 1971", "Chỉ có năm → dùng in."], ["1971", "nineteen seventy-one", "Năm 19.. đọc thành hai cặp số."], ["2016", "two thousand sixteen", "Năm 20.. thường đọc two thousand …"]],
          en: "Use in with a year.", vi: "Dùng in với năm.", image: img("born-1971"),
          examples: [["My dad was born in 1971.", "Bố mình sinh năm 1971."], ["I was born in 2016.", "Mình sinh năm 2016."]] },
        { step: "Step 3 · on · Ngày", title: "on + date", titleVi: "on + ngày", formula: "person + was born + on + month + day",
          arrows: [["in July", "on July 9th", "Có ngày cụ thể → đổi in thành on."], ["on July 9th", "on July 9th, 1971", "Thêm năm ở cuối, sau dấu phẩy."]],
          en: "Use on with a day.", vi: "Dùng on với ngày cụ thể.", image: img("date-jul-9"),
          examples: [["He was born on July 9th, 1971.", "Bố sinh ngày 9 tháng 7 năm 1971."], ["Lena was born on May 22nd.", "Lena sinh ngày 22 tháng 5."]] },
        { step: "Step 4 · Ask · Hỏi", title: "When were you born?", titleVi: "Bạn sinh khi nào?", formula: "When + were + you + born? → I + was + born + on / in …",
          arrows: [["you", "When were you born?", "Hỏi bạn → were you."], ["he / she", "When was he born?", "Hỏi về một người khác → was he / was she."], ["I", "I was born on …", "Trả lời: I was born + on / in."]],
          en: "Ask with When, answer with was born.", vi: "Hỏi bằng When, trả lời bằng was born.", image: img("song"),
          examples: [["When were you born?", "Bạn sinh khi nào?"], ["I was born on May 22nd.", "Mình sinh ngày 22 tháng 5."], ["When was your dad born?", "Bố bạn sinh khi nào?"]] },
      ], slides: [
        { step: 1, image: img("date-jul-9"), top: "Say it", pair: ["July 9th", "July ninth"], vi: "Ngày 9 tháng 7", say: "July ninth." },
        { step: 1, image: img("date-jan-1"), top: "1st, 2nd, 3rd", line: "[key:1st] [plain:first] · [key:2nd] [plain:second] · [key:3rd] [plain:third]", vi: "thứ nhất, thứ hai, thứ ba", say: "first. second. third." },
        { step: 1, image: img("date-may-22"), top: "Not two!", bad: "May twenty-two", line: "[plain:May] [key:twenty-second]", vi: "Ngày dùng số thứ tự.", say: "May twenty-second." },
        { step: 2, image: img("born-1971"), top: "Year", build: [["[who:My dad]", "bố mình"], ["[be:was born]", "được sinh ra"], ["[key:in]", "vào (năm)"], ["[plain:1971].", "1971"]], vi: "Bố mình sinh năm 1971.", say: "My dad was born in nineteen seventy-one." },
        { step: 2, image: img("born-1971"), top: "Say the year", pair: ["1971", "nineteen seventy-one"], vi: "Năm đọc thành hai cặp số", say: "nineteen seventy-one." },
        { step: 3, image: img("date-jul-9"), top: "Day", build: [["[who:He]", "bố"], ["[be:was born]", "sinh"], ["[key:on]", "vào (ngày)"], ["[plain:July 9th, 1971].", "9/7/1971"]], vi: "Bố sinh ngày 9 tháng 7 năm 1971.", say: "He was born on July ninth, nineteen seventy-one." },
        { step: 3, image: img("date-may-22"), top: "in or on?", bad: "Lena was born in May 22nd.", line: "[who:Lena] [be:was born] [key:on] [plain:May 22nd].", vi: "Có ngày cụ thể → on.", say: "Lena was born on May twenty-second." },
        { step: 4, image: img("song"), top: "Ask", build: [["[ask:When]", "khi nào"], ["[be:were]", "đã"], ["[who:you]", "bạn"], ["[key:born]?", "được sinh ra"]], vi: "Bạn sinh khi nào?" },
        { step: 4, image: img("date-may-22"), top: "Answer", line: "[who:I] [be:was born] [key:on] [plain:May 22nd].", vi: "Mình sinh ngày 22 tháng 5.", say: "I was born on May twenty-second." },
        { step: 2, image: img("born-2016"), ask: { q: "[ask:When] [be:was] [who:Lena] [key:born]?", a: "[who:She] [be:was born] [key:in] [plain:2016]." }, vi: "Lena sinh năm nào?", aVi: "Bạn ấy sinh năm 2016.", say: "When was Lena born? She was born in two thousand sixteen." },
        { step: 3, image: img("date-oct-3"), ask: { q: "[ask:When] [be:was] [who:Kai] [key:born]?", a: "[who:He] [be:was born] [key:on] [plain:October 3rd]." }, vi: "Kai sinh ngày nào?", aVi: "Kai sinh ngày 3 tháng 10.", say: "When was Kai born? He was born on October third." },
        { step: 4, image: img("date-dec-15"), ask: { q: "[ask:When] [be:was] [who:Mom] [key:born]?", a: "[who:She] [be:was born] [key:on] [plain:December 15th]." }, vi: "Mẹ sinh ngày nào?", aVi: "Mẹ sinh ngày 15 tháng 12.", say: "When was Mom born? She was born on December fifteenth." },
      ] },
      builder: {
        how: "Pick a person and a year or a day. Then tap a sentence to hear it.", howVi: "Chọn một người và năm hoặc ngày. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Dad", image: img("son") }, { label: "Lena", image: img("guide-lena") }, { label: "Kai", image: img("nephew") }] },
          { label: "Year or day?", labelVi: "Năm hay ngày?", options: [{ label: "in + year" }, { label: "on + day" }] },
        ],
        rows: [
          ["Dad", "He", "1971", "July 9th", "Bố", "1971", "9 tháng 7", "date-jul-9", "born-1971"],
          ["Lena", "She", "2016", "May 22nd", "Lena", "2016", "22 tháng 5", "date-may-22", "born-2016"],
          ["Kai", "He", "2015", "October 3rd", "Kai", "2015", "3 tháng 10", "date-oct-3", "born-2015"],
        ].flatMap(([name, pro, year, day, vn, yv, dv, dayImg, yearImg], i) => [
          { pick: [i, 0], image: img(yearImg), q: `[ask:When] [be:was] [who:${name}] [key:born]?`, a: `[who:${pro}] [be:was born] [key:in] [plain:${year}].`, qVi: `${vn} sinh năm nào?`, aVi: `Sinh năm ${yv}.` },
          { pick: [i, 1], image: img(dayImg), q: `[ask:When] [be:was] [who:${name}] [key:born]?`, a: `[who:${pro}] [be:was born] [key:on] [plain:${day}].`, qVi: `${vn} sinh ngày nào?`, aVi: `Sinh ngày ${dv}.` },
        ]),
        legend: [["ask", "When"], ["be", "was (born)"], ["who", "person"], ["key", "in / on"], ["plain", "year or date"]],
      },
      song: { title: "Born on a sunny day", titleVi: "Sinh vào một ngày nắng", page: 114, image: img("song"),
        note: "Listen, then sing. Tap born every time you hear it.", noteVi: "Nghe rồi hát. Chạm vào born mỗi khi em nghe thấy.",
        listenFor: ["born", "when"],
        verses: [
          [["When was baby Lena born?", "Em bé Lena sinh khi nào?"], ["She was born on May the twenty-second.", "Em sinh vào ngày hai mươi hai tháng Năm."], ["The sun was shining, birds were singing,", "Nắng đang chiếu, chim đang hót,"], ["on a sunny day in spring.", "vào một ngày nắng mùa xuân."]],
          [["When was Grandpa born?", "Ông sinh khi nào?"], ["He was born on January first!", "Ông sinh vào ngày mùng một tháng Giêng!"], ["The snow was falling, bells were ringing,", "Tuyết đang rơi, chuông đang ngân,"], ["on a happy New Year’s Day.", "vào một ngày đầu năm vui vẻ."]],
          [["When were you born? When were you born?", "Bạn sinh khi nào? Bạn sinh khi nào?"], ["Tell me the day and tell me the year!", "Hãy cho mình biết ngày và năm nhé!"], ["I was born in two thousand sixteen,", "Mình sinh năm hai nghìn không trăm mười sáu,"], ["and we’re all together here!", "và giờ cả nhà ở đây bên nhau!"]],
        ],
        source: "Our own practice song. The book’s song “When Sally was born” is on page 114.", sourceVi: "Bài hát luyện tập do trung tâm soạn. Bài hát “When Sally was born” trong sách ở trang 114." },
      oops: { wrong: "I was born on 2016.", right: "I was born in 2016.", tip: "in + year · on + day", tipVi: "in đi với năm · on đi với ngày" },
    },

    /* ---------- Lesson 4 · Phonics: -tion and -shion (page 115) ---------- */
    {
      id: "4", title: "The station of sounds", titleVi: "Nhà ga âm thanh", sub: "-tion and -shion both say /ʃən/.", subVi: "-tion và -shion đều đọc là /ʃən/.",
      stop: img("cover-4"), page: 115, time: "3 PM", timeVi: "3 giờ chiều", cols: 3,
      words: [
        w("addition", "phép cộng", "addition", "Two plus two is an addition.", "Hai cộng hai là một phép cộng.", { tag: "tion" }),
        w("subtraction", "phép trừ", "subtraction", "Five minus two is a subtraction.", "Năm trừ hai là một phép trừ.", { tag: "tion" }),
        w("invitation", "thiệp mời", "invitation", "I got an invitation to a party.", "Mình nhận được thiệp mời dự tiệc.", { tag: "tion" }),
        w("station", "nhà ga", "station", "We met Grandpa at the station.", "Cả nhà đón ông ở nhà ga.", { tag: "tion" }),
        w("fashion", "thời trang", "fashion", "Aunt Rosa loves fashion.", "Cô Rosa thích thời trang.", { tag: "shion" }),
        w("cushion", "cái gối tựa", "cushion", "The cat is on the cushion.", "Con mèo nằm trên gối tựa.", { tag: "shion" }),
      ],
      grammar: { title: "-tion and -shion", titleVi: "Đuôi -tion và -shion", steps: [
        { step: "Step 1 · -tion", title: "-tion says /ʃən/", titleVi: "-tion đọc là /ʃən/", formula: "add + i + tion → addition",
          arrows: [["add + i + tion", "addition", "tion không đọc là “ti-ôn” mà là /ʃən/."], ["sta + tion", "station", "Trọng âm rơi vào âm ngay trước -tion."]],
          en: "t-i-o-n says /ʃən/.", vi: "Bốn chữ t-i-o-n đọc là /ʃən/.", images: [img("addition"), img("station")],
          examples: [["addition", "phép cộng"], ["station", "nhà ga"], ["invitation", "thiệp mời"]] },
        { step: "Step 2 · -shion", title: "-shion says /ʃən/ too", titleVi: "-shion cũng đọc là /ʃən/", formula: "fa + shion → fashion",
          arrows: [["fa + shion", "fashion", "shion đọc giống tion: /ʃən/."], ["cu + shion", "cushion", "Chỉ vài từ viết -shion: nhớ fashion, cushion."]],
          en: "Only a few words end in -shion.", vi: "Chỉ một số ít từ kết thúc bằng -shion.", images: [img("fashion"), img("cushion")],
          examples: [["fashion", "thời trang"], ["cushion", "gối tựa"]] },
        { step: "Step 3 · Spell · Viết", title: "Same sound, two spellings", titleVi: "Một âm, hai cách viết", formula: "/ʃən/ → -tion (most words) / -shion (fashion, cushion)",
          arrows: [["/ʃən/", "-tion", "Hầu hết các từ viết -tion."], ["fashion, cushion", "-shion", "Hai từ của bài này viết -shion."]],
          en: "Most words use -tion.", vi: "Đa số từ viết -tion.", images: [img("subtraction"), img("cushion")],
          examples: [["subtraction", "phép trừ"], ["cushion", "gối tựa"]] },
      ], slides: [
        { step: 1, image: img("addition"), top: "-tion", build: [["[plain:ad]", "âm ad"], ["[plain:di]", "âm đi"], ["[key:tion]", "/ʃən/"]], vi: "addition: phép cộng", say: "addition" },
        { step: 1, image: img("station"), top: "-tion", line: "[plain:sta] [key:tion] → [plain:station]", vi: "station: nhà ga", say: "station" },
        { step: 1, image: img("invitation"), top: "-tion", line: "[plain:in] [plain:vi] [plain:ta] [key:tion] → [plain:invitation]", vi: "invitation: thiệp mời", say: "invitation" },
        { step: 1, image: img("subtraction"), top: "-tion", line: "[plain:sub] [plain:trac] [key:tion] → [plain:subtraction]", vi: "subtraction: phép trừ", say: "subtraction" },
        { step: 2, image: img("fashion"), top: "-shion", build: [["[plain:fa]", "âm fa"], ["[key:shion]", "/ʃən/"]], vi: "fashion: thời trang", say: "fashion" },
        { step: 2, image: img("cushion"), top: "-shion", line: "[plain:cu] [key:shion] → [plain:cushion]", vi: "cushion: gối tựa", say: "cushion" },
        { step: 3, image: img("cushion"), top: "Spelling", bad: "cushtion", line: "[plain:cu] [key:shion]", vi: "Viết cushion, không có chữ t.", say: "cushion" },
        { step: 1, image: img("station"), ask: { q: "[plain:sta] [ask:____]", a: "[plain:sta] [key:tion]" }, vi: "Điền phần còn thiếu.", aVi: "tion: station", say: "station" },
        { step: 2, image: img("fashion"), ask: { q: "[plain:fa] [ask:_____]", a: "[plain:fa] [key:shion]" }, vi: "Điền phần còn thiếu.", aVi: "shion: fashion", say: "fashion" },
        { step: 3, image: img("invitation"), ask: { q: "[plain:invita] [ask:____]", a: "[plain:invita] [key:tion]" }, vi: "Điền phần còn thiếu.", aVi: "tion: invitation", say: "invitation" },
      ] },
      chant: { title: "Tick-tock, station clock", titleVi: "Tích tắc, đồng hồ nhà ga", image: img("chant"), note: "Clap on every /ʃən/ ending.", noteVi: "Vỗ tay mỗi khi nghe âm /ʃən/ ở cuối từ.",
        lines: [["Tick-tock, at the station,", "Tích tắc, ở nhà ga,"], ["I’ve got an invitation!", "mình có một thiệp mời!"], ["Addition, subtraction,", "Phép cộng, phép trừ,"], ["a cushion full of fashion!", "một gối tựa thật thời trang!"]],
        sounds: ["station", "invitation", "addition", "subtraction", "cushion", "fashion"], source: "Our own practice chant. The book’s page is 115.", sourceVi: "Bài đọc nhịp do trung tâm soạn. Trang sách: 115." },
      oops: { right: "-tion and -shion say /ʃən/.", rightVi: "-tion và -shion đều đọc là /ʃən/.", tip: "Say station, fashion, cushion.", tipVi: "Hãy đọc station, fashion, cushion." },
    },

    /* ---------- Lesson 5 · Reading: My relatives are coming! (page 116) ---------- */
    {
      id: "5", title: "My relatives are coming!", titleVi: "Họ hàng mình sắp đến!", sub: "How did Lena’s family get ready for the visit?", subVi: "Gia đình Lena đã chuẩn bị đón khách thế nào?",
      stop: img("cover-5"), page: 116, time: "5 PM", timeVi: "5 giờ chiều", cols: 3,
      words: [
        w("relatives", "họ hàng", "relatives", "Our relatives are coming tonight!", "Họ hàng nhà mình đến tối nay!"),
        w("guest room", "phòng cho khách", "guest-room", "Dad was cleaning the guest room.", "Bố đang dọn phòng cho khách."),
        w("make the beds", "dọn giường", "make-beds", "Lena was making the beds.", "Lena đang dọn giường."),
        w("bake a cake", "nướng bánh", "bake-cake", "Mom was baking a cake.", "Mẹ đang nướng bánh."),
        w("buy flowers", "mua hoa", "buy-flowers", "Grandpa was buying flowers.", "Ông đang mua hoa."),
        w("hang a banner", "treo băng rôn", "hang-banner", "We were hanging a banner.", "Cả nhà đang treo băng rôn."),
      ],
      grammar: { title: "Getting ready, hour by hour", titleVi: "Chuẩn bị theo từng giờ", steps: [
        { step: "Step 1 · Time · Thời gian", title: "At … o’clock", titleVi: "Lúc … giờ", formula: "At + time, + person + was / were + verb + ing",
          arrows: [["Mom was baking a cake.", "At ten o’clock, Mom was baking a cake.", "Nói rõ lúc nào → thêm At + giờ ở đầu câu."], ["At ten o’clock", "At ten o’clock,", "Sau phần thời gian có dấu phẩy."]],
          en: "Say the time first, then what was happening.", vi: "Nói giờ trước, rồi nói việc đang diễn ra.", image: img("read-2"),
          examples: [["At ten o’clock, Mom was baking a cake.", "Lúc mười giờ, mẹ đang nướng bánh."]] },
        { step: "Step 2 · Busy · Bận rộn", title: "Everyone was busy", titleVi: "Ai cũng bận rộn", formula: "person + was / were + verb + ing + thing",
          arrows: [["bake", "was baking", "bake bỏ e rồi thêm -ing: baking."], ["make", "were making", "make → making (bỏ e)."], ["buy", "was buying", "buy → buying (thêm -ing)."]],
          en: "Some verbs drop e before -ing.", vi: "Một số động từ bỏ e trước khi thêm -ing.", images: [img("bake-cake"), img("make-beds")],
          examples: [["Lena was making the beds.", "Lena đang dọn giường."], ["Grandpa was buying flowers.", "Ông đang mua hoa."]] },
        { step: "Step 3 · Family · Gia đình", title: "Who are the relatives?", titleVi: "Họ hàng là ai?", formula: "person + ’s + son / husband = my + cousin / uncle",
          arrows: [["Aunt Rosa’s son", "my cousin", "Con của cô → anh chị em họ."], ["Aunt Rosa’s husband", "my uncle", "Chồng của cô → chú, dượng."]],
          en: "Relatives are all the people in your family.", vi: "Relatives là tất cả họ hàng trong gia đình.", image: img("relatives"),
          examples: [["Aunt Rosa’s son is my cousin.", "Con trai của cô Rosa là anh họ của mình."], ["Her husband is my uncle.", "Chồng cô ấy là chú của mình."]] },
      ], slides: [
        { step: 1, image: img("read-2"), top: "At ten", build: [["[plain:At ten o’clock,]", "lúc mười giờ"], ["[who:Mom]", "mẹ"], ["[be:was]", "đang"], ["[key:baking]", "nướng"], ["[plain:a cake].", "bánh"]], vi: "Lúc mười giờ, mẹ đang nướng bánh." },
        { step: 1, image: img("read-3"), top: "At twelve", line: "[plain:At twelve o’clock,] [who:we] [be:were] [key:hanging] [plain:a banner].", vi: "Lúc mười hai giờ, cả nhà đang treo băng rôn." },
        { step: 2, image: img("bake-cake"), top: "bake", pair: ["bake", "baking"], mark: "→", vi: "Bỏ e, thêm -ing", say: "bake. baking." },
        { step: 2, image: img("make-beds"), top: "make", pair: ["make", "making"], mark: "→", vi: "Bỏ e, thêm -ing", say: "make. making." },
        { step: 2, image: img("bake-cake"), top: "Spelling", bad: "Mom was bakeing a cake.", line: "[who:Mom] [be:was] [key:baking] [plain:a cake].", vi: "baking: không có chữ e." },
        { step: 2, image: img("buy-flowers"), top: "buy", line: "[who:Grandpa] [be:was] [key:buying] [plain:flowers].", vi: "Ông đang mua hoa." },
        { step: 3, image: img("relatives"), top: "Cousin", build: [["[who:Aunt Rosa’s son]", "con trai của cô Rosa"], ["[be:is]", "là"], ["[plain:my]", "của mình"], ["[key:cousin].", "anh/em họ"]], vi: "Con trai của cô Rosa là anh họ của mình." },
        { step: 3, image: img("relatives"), top: "Uncle", line: "[who:Her husband] [be:is] [plain:my] [key:uncle].", vi: "Chồng cô ấy là chú của mình." },
        { step: 1, image: img("read-1"), ask: { q: "[ask:What] [be:was] [who:Dad] [key:doing] [plain:at nine o’clock]?", a: "[who:He] [be:was] [key:cleaning] [plain:the guest room]." }, vi: "Lúc chín giờ bố đang làm gì?", aVi: "Bố đang dọn phòng cho khách." },
        { step: 2, image: img("make-beds"), ask: { q: "[ask:What] [be:was] [who:Lena] [key:doing]?", a: "[who:She] [be:was] [key:making] [plain:the beds]." }, vi: "Lena đang làm gì?", aVi: "Bạn ấy đang dọn giường." },
        { step: 3, image: img("read-4"), ask: { q: "[ask:Who’s] [plain:Kai]?", a: "[who:He’s] [plain:Lena|key:’s] [key:cousin]." }, vi: "Kai là ai?", aVi: "Kai là anh họ của Lena." },
      ] },
      reading: { title: "Lena’s diary: My relatives are coming!", titleVi: "Nhật ký của Lena: Họ hàng mình sắp đến!", topic: "What do you do when relatives come to visit?", topicVi: "Khi họ hàng đến chơi, nhà em làm gì?",
        ideas: [["bake a cake", img("bake-cake")], ["make the beds", img("make-beds")], ["buy flowers", img("buy-flowers")], ["hang a banner", img("hang-banner")]],
        paras: [
          { image: img("read-1"), q: "Saturday morning", qVi: "Sáng thứ Bảy", en: "Our relatives were coming for Grandpa’s birthday! At nine o’clock, Dad was cleaning the guest room and I was making the beds.", vi: "Họ hàng nhà mình sắp đến dự sinh nhật ông! Lúc chín giờ, bố đang dọn phòng cho khách còn mình đang dọn giường." },
          { image: img("read-2"), q: "Ten o’clock", qVi: "Mười giờ", en: "At ten o’clock, Mom was baking a big chocolate cake. Grandpa wasn’t helping. He was buying flowers at the market.", vi: "Lúc mười giờ, mẹ đang nướng một chiếc bánh sô-cô-la to. Ông không giúp. Ông đang mua hoa ở chợ." },
          { image: img("read-3"), q: "Twelve o’clock", qVi: "Mười hai giờ", en: "At twelve o’clock, we were hanging a banner. It said “Happy Birthday, Grandpa!” The cat was sleeping on a cushion.", vi: "Lúc mười hai giờ, cả nhà đang treo băng rôn “Chúc mừng sinh nhật ông!”. Con mèo đang ngủ trên gối tựa." },
          { image: img("read-4"), q: "Five o’clock", qVi: "Năm giờ", en: "At five o’clock, the doorbell rang. Aunt Rosa, her husband Uncle Ben and my cousin Kai were at the door. Hooray!", vi: "Lúc năm giờ, chuông cửa reo. Cô Rosa, chồng cô là chú Ben và anh họ Kai của mình đang đứng ở cửa. Hoan hô!" },
        ],
        check: [["The relatives came for Grandpa’s birthday.", true, "Our relatives were coming for Grandpa’s birthday!"], ["At ten o’clock, Grandpa was baking a cake.", false, "He was buying flowers at the market."], ["The cat was sleeping on a cushion.", true, "The cat was sleeping on a cushion."], ["Kai is Lena’s brother.", false, "my cousin Kai"]],
        source: "Our own practice text. The book’s reading “My relatives are coming!” is on page 116.", sourceVi: "Bài đọc luyện tập do trung tâm soạn. Bài “My relatives are coming!” trong sách ở trang 116." },
      oops: { wrong: "Mom was bakeing.", right: "Mom was baking.", tip: "bake → baking, make → making: drop the e.", tipVi: "bake → baking, make → making: bỏ chữ e." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 117) ---------- */
    {
      id: "6", title: "My favorite memory", titleVi: "Kỷ niệm đẹp nhất của mình", sub: "Listen to four memories, share yours and write a poem.", subVi: "Nghe bốn kỷ niệm, kể kỷ niệm của em và viết một bài thơ.",
      stop: img("cover-6"), page: 117, time: "7 PM", timeVi: "7 giờ tối", cols: 3,
      words: [
        w("memory", "kỷ niệm", "memory", "My favorite memory is the lake.", "Kỷ niệm đẹp nhất của mình là cái hồ.", { scene: true }),
        w("a birthday party", "bữa tiệc sinh nhật", "mem-party", "I was having a birthday party.", "Mình đang dự tiệc sinh nhật.", { scene: true }),
        w("a trip to the beach", "chuyến đi biển", "mem-beach", "We were building sandcastles on the beach.", "Chúng mình đang xây lâu đài cát trên bãi biển.", { scene: true }),
        w("a snowy day", "một ngày tuyết rơi", "mem-snow", "We were making a snowman.", "Chúng mình đang làm người tuyết.", { scene: true }),
        w("the school play", "vở kịch ở trường", "mem-play", "I was singing in the school play.", "Mình đang hát trong vở kịch ở trường.", { scene: true }),
        w("my first day at school", "ngày đầu tiên đi học", "mem-school", "I was holding Mom’s hand.", "Mình đang nắm tay mẹ.", { scene: true }),
      ],
      grammar: { title: "Sharing a memory", titleVi: "Kể một kỷ niệm", steps: [
        { step: "Step 1 · What? · Cái gì?", title: "Name your memory", titleVi: "Nói kỷ niệm của em", formula: "My favorite memory + is + event",
          arrows: [["the beach", "My favorite memory is a trip to the beach.", "Bắt đầu bằng My favorite memory is …"]],
          en: "Start with your favorite memory.", vi: "Mở đầu bằng kỷ niệm em thích nhất.", image: img("mem-beach"),
          examples: [["My favorite memory is a trip to the beach.", "Kỷ niệm đẹp nhất của mình là chuyến đi biển."]] },
        { step: "Step 2 · When? · Khi nào?", title: "Say how old you were", titleVi: "Nói lúc đó em mấy tuổi", formula: "I + was + number + years old",
          arrows: [["I am six.", "I was six years old.", "Chuyện đã qua → am đổi thành was."]],
          en: "Say how old you were.", vi: "Nói lúc đó em bao nhiêu tuổi.", image: img("mem-school"),
          examples: [["I was six years old.", "Lúc đó mình sáu tuổi."]] },
        { step: "Step 3 · Doing · Đang làm", title: "Say what was happening", titleVi: "Kể việc đang diễn ra", formula: "We + were + verb + ing + …",
          arrows: [["We build sandcastles.", "We were building sandcastles.", "Đang làm lúc đó → were + V-ing."], ["The sun shines.", "The sun was shining.", "Tả khung cảnh lúc đó → was + V-ing."]],
          en: "Use was / were + -ing to paint the picture.", vi: "Dùng was / were + V-ing để tả lại khung cảnh.", images: [img("mem-beach"), img("mem-snow")],
          examples: [["We were building sandcastles.", "Chúng mình đang xây lâu đài cát."], ["The sun was shining.", "Mặt trời đang chiếu sáng."]] },
      ], slides: [
        { step: 1, image: img("mem-beach"), top: "My memory", build: [["[who:My favorite memory]", "kỷ niệm đẹp nhất của mình"], ["[be:is]", "là"], ["[key:a trip to the beach].", "chuyến đi biển"]], vi: "Kỷ niệm đẹp nhất của mình là chuyến đi biển." },
        { step: 1, image: img("mem-party"), top: "Another one", line: "[who:My favorite memory] [be:is] [key:my birthday party].", vi: "Kỷ niệm đẹp nhất của mình là bữa tiệc sinh nhật." },
        { step: 2, image: img("mem-school"), top: "How old?", build: [["[who:I]", "mình"], ["[be:was]", "đã"], ["[key:six years old].", "sáu tuổi"]], vi: "Lúc đó mình sáu tuổi." },
        { step: 2, image: img("mem-school"), top: "am → was", pair: ["I am six.", "I was six."], mark: "→", vi: "Bây giờ → hồi đó", say: "I am six. I was six." },
        { step: 3, image: img("mem-beach"), top: "We were …", build: [["[who:We]", "chúng mình"], ["[be:were]", "đang"], ["[key:building]", "xây"], ["[plain:sandcastles].", "lâu đài cát"]], vi: "Chúng mình đang xây lâu đài cát." },
        { step: 3, image: img("mem-snow"), top: "The scene", line: "[who:The snow] [be:was] [key:falling].", vi: "Tuyết đang rơi." },
        { step: 3, image: img("mem-snow"), top: "We were …", line: "[who:We] [be:were] [key:making] [plain:a snowman].", vi: "Chúng mình đang làm người tuyết." },
        { step: 1, image: img("mem-play"), ask: { q: "[ask:What’s] [who:your favorite memory]?", a: "[who:It’s] [key:the school play]." }, vi: "Kỷ niệm đẹp nhất của bạn là gì?", aVi: "Là vở kịch ở trường." },
        { step: 3, image: img("mem-play"), ask: { q: "[ask:What] [be:were] [who:you] [key:doing]?", a: "[who:I] [be:was] [key:singing] [plain:a song]." }, vi: "Lúc đó bạn đang làm gì?", aVi: "Mình đang hát một bài hát." },
      ] },
      listening: { title: "Favorite memories", titleVi: "Những kỷ niệm đẹp nhất", image: img("listen-family"), intro: "Listen to the family. Which memory is it?", introVi: "Nghe cả nhà kể. Đó là kỷ niệm nào?",
        days: [["Kai", "Kai", "My favorite memory is a snowy day. I was five. We were making a big snowman.", img("mem-snow"), "a snowy day"],
          ["Mom", "Mẹ", "My favorite memory is the school play. I was eight. I was singing a song and everyone was clapping.", img("mem-play"), "the school play"],
          ["Grandpa", "Ông", "My favorite memory is a trip to the beach. The sun was shining and we were building sandcastles.", img("mem-beach"), "the beach"],
          ["Lena", "Lena", "My favorite memory is my birthday party. I was seven. My friends were dancing and laughing.", img("mem-party"), "a party"]],
        source: "Our own practice listening. The book’s page is 117.", sourceVi: "Bài nghe luyện tập do trung tâm soạn. Trang sách: 117." },
      writing: { title: "My memory poem", titleVi: "Bài thơ kỷ niệm của em", image: img("poem"), how: "A poem has a title and short lines. Pick one end for each line. Then copy your poem in your notebook.", howVi: "Bài thơ có tên bài và các dòng ngắn. Chọn một cách kết thúc cho mỗi dòng. Rồi chép bài thơ vào vở.",
        lines: [["My favorite memory is", "Kỷ niệm đẹp nhất của mình là", ["a trip to the beach.", "a snowy day.", "my birthday party."]], ["I was", "Lúc đó mình", ["six years old.", "seven years old.", "eight years old."]],
          ["The sun was", "Mặt trời", ["shining.", "setting.", "going down."]], ["We were", "Cả nhà đang", ["laughing and playing.", "fishing at the lake.", "singing songs."]], ["I felt", "Mình cảm thấy", ["happy.", "so happy!", "warm and happy."]]],
        art: "Poem tips: give it a title, start each line with a capital letter, and draw your memory next to it.", artVi: "Mẹo viết thơ: đặt tên bài, viết hoa chữ đầu mỗi dòng và vẽ kỷ niệm bên cạnh." },
      oops: { right: "A poem has a title and short lines.", rightVi: "Bài thơ có tên bài và các dòng ngắn.", tip: "Each new line starts with a capital letter.", tipVi: "Mỗi dòng mới bắt đầu bằng chữ in hoa." },
    },
  ];

  /* ---------- questions ---------- */
  const Q = [];
  const add = (lesson, mode, prompt, answer, extra = {}) => { const n = Q.filter((q) => q.lesson === lesson).length + 1; Q.push({ id: `${lesson === "mix" ? "mix" : `l${lesson}`}-${String(n).padStart(2, "0")}`, lesson, mode, prompt, answer, ...extra }); };
  const mc = (l, p, a, others, image, hint) => add(l, "mc", p, a, { options: [a, ...others], ...(image ? { image: img(image) } : {}), ...(hint ? { hint } : {}) });
  const tf = (l, p, a, image) => add(l, "tf", `True or False: ${p}`, a ? "True" : "False", image ? { image: img(image) } : {});
  const blank = (l, p, a, image, accept) => add(l, "blank", p, a, { ...(image ? { image: img(image) } : {}), ...(accept ? { accept } : {}) });
  const sc = (l, s) => add(l, "scramble", "Put the words in order.", s, { words: s.split(" ") });

  mc("1", "Dad is Grandpa’s ___.", "son", ["daughter", "niece"], "son");
  mc("1", "Aunt Rosa is Grandpa’s ___.", "daughter", ["son", "nephew"], "daughter");
  mc("1", "Grandma May is Grandpa’s ___.", "wife", ["husband", "niece"], "wife");
  mc("1", "Uncle Ben is Aunt Rosa’s ___.", "husband", ["wife", "daughter"], "husband");
  mc("1", "Kai is a boy. He is Dad’s ___.", "nephew", ["niece", "wife"], "nephew");
  mc("1", "Lena is a girl. She is Aunt Rosa’s ___.", "niece", ["nephew", "husband"], "niece");
  mc("1", "Grandpa is Mom’s ___.", "father-in-law", ["mother-in-law", "nephew"], "father-in-law");
  tf("1", "Grandma May is Mom’s mother-in-law.", true, "mother-in-law");
  tf("1", "In the photo, Aunt Rosa was swimming.", false, "story-3");
  tf("1", "Dad fell in the lake.", true, "story-6");
  blank("1", "Lena’s dad is Grandpa’s ___. (con trai)", "son", "son");
  sc("1", "Kai is Dad’s nephew.");

  mc("2", "Grandpa ___ fishing.", "was", ["were", "be"], "fishing", "One person: was.");
  mc("2", "Kai and Lena ___ swimming.", "were", ["was", "be"], "swimming", "Two people: were.");
  mc("2", "Mom was ___ photos.", "taking", ["take", "takes"], "taking-photos");
  mc("2", "What were you doing? I ___ looking at photos.", "was", ["were", "be"], "looking-at-photos");
  mc("2", "Was Dad fishing? No, he ___. He was sleeping.", "wasn’t", ["weren’t", "didn’t"], "sleeping");
  mc("2", "What ___ they doing? They were having a picnic.", "were", ["was", "did"], "picnic");
  tf("2", "“We was fishing.” is correct.", false);
  tf("2", "“They were swimming.” is correct.", true, "swimming");
  blank("2", "Dad was ___ under a tree. (sleep)", "sleeping", "sleeping");
  blank("2", "We ___ having a picnic. (was / were)", "were", "picnic");
  sc("2", "What were you doing?");
  sc("2", "Grandpa was fishing at the lake.");

  mc("3", "How do you say “July 9th”?", "July ninth", ["July nine", "July nineteen"], "date-jul-9");
  mc("3", "How do you say “May 22nd”?", "May twenty-second", ["May twenty-two", "May second"], "date-may-22");
  mc("3", "My dad was born ___ 1971.", "in", ["on", "at"], "born-1971", "A year: in.");
  mc("3", "Lena was born ___ May 22nd.", "on", ["in", "at"], "date-may-22", "A day: on.");
  mc("3", "When ___ you born?", "were", ["was", "are"], "song");
  mc("3", "When was Kai born?", "He was born on October 3rd.", ["He is born October.", "He born in October 3rd."], "date-oct-3");
  tf("3", "“1st” says “first”.", true, "date-jan-1");
  tf("3", "We say “in” before a date like July 9th.", false, "date-jul-9");
  blank("3", "Grandpa was born on January ___. (1st, in words)", "first", "date-jan-1", ["first", "1st"]);
  blank("3", "I was born ___ 2016. (in / on)", "in", "born-2016");
  sc("3", "When were you born?");
  sc("3", "She was born on May 22nd.");

  mc("4", "Which word ends in -shion?", "fashion", ["station", "addition"], "fashion");
  mc("4", "Which word ends in -tion?", "invitation", ["cushion", "fashion"], "invitation");
  mc("4", "2 + 3 = 5 is an ___.", "addition", ["subtraction", "station"], "addition");
  mc("4", "7 − 2 = 5 is a ___.", "subtraction", ["addition", "cushion"], "subtraction");
  mc("4", "You can sit on it. It’s soft.", "cushion", ["station", "invitation"], "cushion");
  mc("4", "Trains stop here.", "station", ["fashion", "addition"], "station");
  tf("4", "-tion and -shion say the same sound.", true);
  tf("4", "“Cushion” ends in -tion.", false, "cushion");
  blank("4", "invita___ (thiệp mời): write four letters.", "tion", "invitation", ["tion", "invitation"]);
  blank("4", "fa___ (thời trang): write five letters.", "shion", "fashion", ["shion", "fashion"]);
  blank("4", "We met Grandpa at the train ___. (nhà ga)", "station", "station");
  sc("4", "I got an invitation to a party.");

  mc("5", "All the people in your family are your ___.", "relatives", ["cushions", "flowers"], "relatives");
  mc("5", "Visitors sleep in the ___.", "guest room", ["station", "cake"], "guest-room");
  mc("5", "Why were the relatives coming?", "for Grandpa’s birthday", ["for a picnic", "for the school play"], "read-1");
  mc("5", "What was Mom doing at ten o’clock?", "She was baking a cake.", ["She was making the beds.", "She was buying flowers."], "read-2");
  mc("5", "Where was Grandpa at ten o’clock?", "at the market", ["in the guest room", "at the lake"], "buy-flowers");
  mc("5", "Who was at the door at five o’clock?", "Aunt Rosa, Uncle Ben and Kai", ["Grandma and Grandpa", "Lena’s friends"], "read-4");
  tf("5", "Lena was making the beds at nine o’clock.", true, "make-beds");
  tf("5", "The cat was hanging the banner.", false, "read-3");
  blank("5", "Mom was ___ a cake. (bake)", "baking", "bake-cake");
  blank("5", "At twelve o’clock, we were ___ a banner. (hang)", "hanging", "hang-banner");
  sc("5", "At ten o’clock, Mom was baking a cake.");
  sc("5", "My relatives are coming!");

  mc("6", "What is Kai’s favorite memory?", "a snowy day", ["the school play", "the beach"], "mem-snow");
  mc("6", "What was Mom doing in the school play?", "She was singing a song.", ["She was making a snowman.", "She was dancing on the beach."], "mem-play");
  mc("6", "Whose favorite memory is a trip to the beach?", "Grandpa’s", ["Lena’s", "Kai’s"], "mem-beach");
  mc("6", "How old was Lena at her party?", "seven", ["five", "eight"], "mem-party");
  mc("6", "My favorite memory ___ my first day at school.", "is", ["are", "were"], "mem-school");
  mc("6", "When I was six, I ___ holding Mom’s hand.", "was", ["were", "be"], "mem-school");
  tf("6", "A poem has short lines.", true, "poem");
  tf("6", "Kai was building sandcastles in his memory.", false, "mem-snow");
  blank("6", "I ___ six years old. (am → past)", "was", "mem-school");
  blank("6", "The sun was ___. (shine)", "shining", "mem-beach");
  sc("6", "My favorite memory is a snowy day.");
  sc("6", "We were building sandcastles.");

  mc("mix", "Kai is Aunt Rosa’s ___.", "son", ["daughter", "niece"], "story-5");
  mc("mix", "At five o’clock, we ___ fishing.", "were", ["was", "be"], "fishing");
  mc("mix", "He was born ___ July 9th, 1971.", "on", ["in", "at"], "date-jul-9");
  tf("mix", "“station” and “fashion” end with the same sound.", true);
  sc("mix", "We were fishing at sunset.");

  const item = ([word, vi, image]) => ({ word, vi, image: img(image) });

  window.PEA_UNIT = {
    meta: { id: "ff4-unit14-sun-clock", title: "Sun Clock", titleWords: ["Sun", "Clock"], course: "Family and Friends 4, Unit 14", home: "https://pea-review-library.phuthanhtg1202.workers.dev/" },
    design: {
      concept: "Grandpa’s sun clock: a layered paper lightbox of one long family day at the lake, from sunrise to sunset; each lesson is one hour the child stops the clock at to see what everyone was doing",
      navigation: "a half-circle sun dial across the top: six hour marks from sunrise to sunset with a paper sun on the open hour, then three night marks for the album, the questions and the games",
      signature: "lightbox word frames that switch on once heard; grammar as round clock plates; the big review turns the clock back from sunset to sunrise, lighting one photo of the day for each right answer",
      fonts: ["Merienda", "Nunito", "Mansalva"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["layered paper cut-outs", "back-lit lightbox frames", "sun dial hour marks", "lake ripples"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Lena and Grandpa look at an old photo album beside a lake at sunset", line: "Stop the sun clock at each hour. What was everyone doing?", lineVi: "Dừng đồng hồ mặt trời ở mỗi giờ. Lúc đó mọi người đang làm gì?", start: "Start the clock", focus: "62% 50%" },
    guide: { name: "Lena", image: img("guide-lena"), alt: "Lena holding Grandpa’s old photo album", hello: "Turn back the clock and light every photo of our day!", helloVi: "Quay ngược đồng hồ và thắp sáng mọi bức ảnh trong ngày nhé!" },
    lessons,
    final: {
      intro: "Turn back the clock, from sunset to sunrise.", introVi: "Quay ngược đồng hồ, từ hoàng hôn về bình minh.", stop: img("cover-big"),
      summary: [
        { lesson: "Grandpa’s photo album", lessonVi: "Album của ông", cue: "Who’s this?", cueVi: "Đây là ai?", reply: "That’s Grandpa’s son, my dad.", replyVi: "Đó là con trai của ông, bố mình.", key: "son, daughter, niece, nephew", keyVi: "con trai, con gái, cháu gái, cháu trai" },
        { lesson: "What were you doing?", lessonVi: "Lúc đó đang làm gì?", cue: "What were you doing?", cueVi: "Lúc đó bạn đang làm gì?", reply: "I was fishing.", replyVi: "Mình đang câu cá.", key: "was / were + verb + ing", keyVi: "was / were + V-ing" },
        { lesson: "When were you born?", lessonVi: "Sinh khi nào?", cue: "When were you born?", cueVi: "Bạn sinh khi nào?", reply: "I was born on May 22nd.", replyVi: "Mình sinh ngày 22 tháng 5.", key: "in + year, on + day", keyVi: "in + năm, on + ngày" },
        { lesson: "The station of sounds", lessonVi: "Âm -tion, -shion", cue: "station, invitation", cueVi: "nhà ga, thiệp mời", reply: "fashion, cushion", replyVi: "thời trang, gối tựa", key: "-tion, -shion: /ʃən/", keyVi: "đều đọc /ʃən/" },
        { lesson: "My relatives are coming!", lessonVi: "Họ hàng sắp đến", cue: "What was Mom doing at ten?", cueVi: "Lúc mười giờ mẹ đang làm gì?", reply: "She was baking a cake.", replyVi: "Mẹ đang nướng bánh.", key: "relatives, guest room, bake a cake", keyVi: "họ hàng, phòng khách, nướng bánh" },
        { lesson: "My favorite memory", lessonVi: "Kỷ niệm đẹp nhất", cue: "What’s your favorite memory?", cueVi: "Kỷ niệm đẹp nhất của bạn là gì?", reply: "A snowy day. We were making a snowman.", replyVi: "Một ngày tuyết rơi. Cả nhà đang làm người tuyết.", key: "My favorite memory is …", keyVi: "Kỷ niệm đẹp nhất của mình là …" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "dark",
      items: [["son", "con trai", "son"], ["daughter", "con gái", "daughter"], ["niece", "cháu gái", "niece"], ["nephew", "cháu trai", "nephew"], ["fishing", "câu cá", "fishing"],
        ["swimming", "bơi", "swimming"], ["July 9th", "ngày 9 tháng 7", "date-jul-9"], ["invitation", "thiệp mời", "invitation"], ["cushion", "gối tựa", "cushion"], ["bake a cake", "nướng bánh", "bake-cake"]].map(item),
      board: "Photos lit: {n} of {total}", boardVi: "Ảnh đã sáng: {n}/{total}",
      got: "The clock turns back: “{word}” lights up!", gotVi: "Đồng hồ quay ngược: “{vi}” sáng lên!",
      all: "Every photo is lit. It’s sunrise again!", allVi: "Mọi bức ảnh đã sáng. Bình minh lại lên rồi!",
      again: "Wind the clock again", againVi: "Lên dây đồng hồ lại",
      how: "Answer a question to turn the clock back one hour.", howVi: "Trả lời đúng để quay ngược đồng hồ một giờ.",
      some: "Keep turning!", someVi: "Quay tiếp nhé!", finish: "Finish", cheerAll: "Well done!", cheerSome: "Good work!",
    },
    questions: Q,
  };
})();
