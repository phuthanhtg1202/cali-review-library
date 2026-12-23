/* Firefly Dispatch, Family and Friends 5 Unit 7 “Call an ambulance!” (Student Book pages 68–75).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/dispatch.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Where this comes from: the lesson plan (Lesson-Guide.csv) gives each lesson's topic, the eight first-aid words,
   the six word-study verbs, the grammar and the titles of the reading, the news report and the song. The Student Book
   text itself was not available, so the story, the firefighter reading, the emergency call, the news report and all
   example sentences are written for this page (each says so in `source`). The song's words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence and its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  const OURS = "Written for this page (the Student Book text was not available).";
  const OURS_VI = "Bài do PEA viết cho trang này (không có bản chữ của sách).";

  /* ---------- Lesson 1 story: the mystery skateboarder (our own) ---------- */
  const story = {
    title: "The mystery skateboarder", titleVi: "Người trượt ván bí ẩn", right: ["Mr. Hill", "Skater"],
    source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "Mia, Ben and Leo hold bandages at the end of a first-aid class; Mr. Hill smiles", lines: [
        ["Mr. Hill", "Well done, everyone! Now you can all help in an emergency.", "Giỏi lắm các em! Giờ các em đều biết giúp đỡ khi có tình huống khẩn cấp rồi."],
        ["Mia", "Thank you, Mr. Hill! The first-aid course was fun.", "Cảm ơn thầy Hill! Khóa sơ cứu vui lắm ạ."]] },
      { image: img("story-2"), alt: "The children walk through the park at sunset and turn at a loud crash", lines: [
        ["Ben", "What was that noise?", "Tiếng gì vậy?"],
        ["Leo", "Look! Someone has fallen off a skateboard!", "Nhìn kìa! Có người bị ngã ván trượt!"]] },
      { image: img("story-3"), alt: "A skateboarder in a big helmet and scarf sits on the path holding one arm", lines: [
        ["Mia", "Are you OK?", "Chú có sao không ạ?"],
        ["Skater", "I’ve hurt my arm, and I’ve got a cut on my knee.", "Chú bị đau tay, và đầu gối bị đứt một vết."]] },
      { image: img("story-4"), alt: "Ben talks on a phone while Mia points at him", lines: [
        ["Mia", "Call an ambulance, Ben!", "Gọi xe cứu thương đi Ben!"],
        ["Ben", "Hello? We need an ambulance at Green Park, please.", "A lô? Chúng cháu cần xe cứu thương ở công viên Green ạ."]] },
      { image: img("story-5"), alt: "Leo opens a first aid kit; Mia puts the skater's arm in a sling", lines: [
        ["Leo", "Don’t move. I’ll put a bandage on your knee.", "Chú đừng cử động. Cháu sẽ băng đầu gối cho chú."],
        ["Mia", "Let’s put your arm in a sling.", "Mình đặt tay chú vào dây đeo nhé."]] },
      { image: img("story-6"), alt: "The skater takes off the helmet: it is Mr. Hill; the children are amazed", lines: [
        ["Mr. Hill", "Thank you! You listened very well today!", "Cảm ơn các em! Hôm nay các em nghe giảng rất chăm!"],
        ["Ben", "Mr. Hill! It’s you!", "Thầy Hill! Hóa ra là thầy!"]] },
    ],
  };

  /* ---------- Lesson 5 reading: a firefighter's day (our own) ---------- */
  const reading = {
    title: "A day in the life of a firefighter", titleVi: "Một ngày làm việc của lính cứu hỏa", source: OURS, sourceVi: OURS_VI,
    image: img("read-1"),
    parts: [
      { name: "7:00 a.m.", time: "7:00", image: img("read-1"), heading: "The shift starts", headingVi: "Bắt đầu ca trực",
        en: "My name is Sam Reed, and I’m a firefighter. My shift starts at seven o’clock in the morning. First, I check the fire engine. The hoses and the ladders must be ready.",
        vi: "Tôi tên là Sam Reed, tôi là lính cứu hỏa. Ca trực của tôi bắt đầu lúc bảy giờ sáng. Đầu tiên, tôi kiểm tra xe cứu hỏa. Vòi nước và thang phải sẵn sàng." },
      { name: "9:00 a.m.", time: "9:00", image: img("read-2"), heading: "Training", headingVi: "Tập luyện",
        en: "Then we train. We climb ladders and carry heavy hoses. Firefighters have to be fast and strong.",
        vi: "Sau đó chúng tôi tập luyện. Chúng tôi leo thang và mang những chiếc vòi nặng. Lính cứu hỏa phải nhanh và khỏe." },
      { name: "12:30 p.m.", time: "12:30", image: img("read-3"), heading: "The alarm", headingVi: "Chuông báo động",
        en: "At lunchtime, the alarm rings! We put on our uniforms and helmets and jump into the fire engine in less than one minute.",
        vi: "Vào giờ ăn trưa, chuông báo động reo! Chúng tôi mặc đồng phục, đội mũ và nhảy lên xe cứu hỏa trong chưa đầy một phút." },
      { name: "1:00 p.m.", time: "1:00", image: img("read-4"), heading: "The fire", headingVi: "Đám cháy",
        en: "After that, we see smoke coming from a kitchen window. We put out the fire with the hose. Nobody is hurt, and the family’s cat is safe!",
        vi: "Sau đó, chúng tôi thấy khói bốc ra từ cửa sổ một căn bếp. Chúng tôi dập lửa bằng vòi nước. Không ai bị thương, và con mèo của gia đình cũng an toàn!" },
      { name: "6:00 p.m.", time: "6:00", image: img("read-5"), heading: "Back at the station", headingVi: "Trở về trạm",
        en: "Finally, we go back to the fire station. We clean the fire engine and write a report. I’m tired, but I’m happy.",
        vi: "Cuối cùng, chúng tôi trở về trạm cứu hỏa. Chúng tôi lau xe cứu hỏa và viết báo cáo. Tôi mệt, nhưng tôi vui." },
    ],
    /* before reading: guess, then check with the paragraph that says so (proof = paragraph index) */
    ideas: [
      { line: "Sam’s shift starts in the evening.", vi: "Ca trực của Sam bắt đầu vào buổi tối.", yes: false, proof: 0 },
      { line: "Firefighters train every day.", vi: "Lính cứu hỏa tập luyện mỗi ngày.", yes: true, proof: 1 },
      { line: "They are ready in less than one minute.", vi: "Họ sẵn sàng trong chưa đầy một phút.", yes: true, proof: 2 },
      { line: "Someone is hurt in the fire.", vi: "Có người bị thương trong đám cháy.", yes: false, proof: 3 },
    ],
  };

  /* ---------- Lesson 6 listening: an emergency call (our own) ---------- */
  const listening = {
    title: "An emergency call", titleVi: "Một cuộc gọi khẩn cấp", source: OURS, sourceVi: OURS_VI, image: img("call-operator"),
    script: [
      ["Operator", "Emergency. Which service do you need?", "Cấp cứu đây. Bạn cần dịch vụ nào?"],
      ["Holly", "Ambulance, please. There’s been an accident.", "Xe cứu thương ạ. Có một vụ tai nạn."],
      ["Operator", "What’s your name, and where are you?", "Bạn tên gì, và bạn đang ở đâu?"],
      ["Holly", "I’m Holly Green. I’m at 14 River Road, next to the school.", "Cháu là Holly Green. Cháu đang ở số 14 đường River, cạnh trường học."],
      ["Operator", "What happened? Is anyone hurt?", "Chuyện gì đã xảy ra? Có ai bị thương không?"],
      ["Holly", "A boy fell off his bike. He’s hurt his leg, and he can’t stand up.", "Một bạn trai bị ngã xe đạp. Bạn ấy bị đau chân và không đứng dậy được."],
      ["Operator", "OK, Holly. Don’t move him. The ambulance is coming now.", "Được rồi, Holly. Đừng di chuyển bạn ấy. Xe cứu thương đang đến ngay."],
    ],
    /* the class hears it, then picks the picture of what happened */
    pictures: [
      { id: "A", image: img("call-fire"), en: "A kitchen fire", vi: "Cháy nhà bếp", right: false },
      { id: "B", image: img("call-bike"), en: "A boy fell off his bike", vi: "Một bạn trai bị ngã xe đạp", right: true },
      { id: "C", image: img("call-cat"), en: "A cat in a tree", vi: "Con mèo mắc trên cây", right: false },
    ],
    /* the call record the class fills in: label, Vietnamese, answer, choices */
    record: [
      ["Service", "Dịch vụ", "ambulance", ["ambulance", "fire service", "police"]],
      ["Caller’s name", "Tên người gọi", "Holly Green", ["Holly Green", "Holly Brown", "Molly Green"]],
      ["Address", "Địa chỉ", "14 River Road", ["14 River Road", "40 River Road", "14 Hill Road"]],
      ["What happened?", "Chuyện gì xảy ra?", "A boy fell off his bike.", ["A boy fell off his bike.", "A girl fell off a skateboard.", "A boy fell out of a tree."]],
      ["Injured?", "Bị thương?", "Yes: his leg", ["Yes: his leg", "Yes: his arm", "No"]],
    ],
  };

  /* ---------- Lesson 7 writing: a news report (our own model, the book's title) ---------- */
  const writing = {
    title: "Basketball star saves family", titleVi: "Ngôi sao bóng rổ cứu một gia đình", source: OURS, sourceVi: OURS_VI, image: img("news-page"),
    note: "A news report has a headline, the facts first, then what people said.", noteVi: "Một bản tin có tiêu đề, các sự việc chính trước, rồi đến lời người trong cuộc.",
    parts: [
      { name: "Headline", nameVi: "Tiêu đề", en: "Basketball star saves family", vi: "Ngôi sao bóng rổ cứu một gia đình" },
      { name: "The facts", nameVi: "Sự việc chính", en: "Last Saturday evening, basketball star Jake Turner saved a family from a fire on Oak Street.", vi: "Tối thứ Bảy tuần trước, ngôi sao bóng rổ Jake Turner đã cứu một gia đình khỏi đám cháy trên phố Oak." },
      { name: "What happened", nameVi: "Diễn biến", en: "Jake was driving home after a game when he saw smoke. He called the fire service and helped Mrs. Grant and her two children out of the house.", vi: "Jake đang lái xe về nhà sau trận đấu thì thấy khói. Anh gọi đội cứu hỏa và giúp bà Grant cùng hai con ra khỏi nhà." },
      { name: "Quotations", nameVi: "Lời trích dẫn", en: "“I just did what anyone would do,” Jake said. “He’s a real hero,” said Mrs. Grant.", vi: "“Tôi chỉ làm điều mà ai cũng sẽ làm,” Jake nói. “Anh ấy là một người hùng thực sự,” bà Grant nói." },
      { name: "The end", nameVi: "Kết thúc", en: "Firefighters put out the fire. Nobody was hurt.", vi: "Lính cứu hỏa đã dập tắt đám cháy. Không ai bị thương." },
    ],
    /* the plan: Who? What? Where? When? and a quotation; the class picks, then writes */
    frames: [
      { ask: "Who?", askVi: "Ai?", options: ["A girl called Lily", "A bus driver", "Our teacher"] },
      { ask: "What?", askVi: "Làm gì?", options: ["saved a cat", "helped an old man", "found a lost dog"] },
      { ask: "Where?", askVi: "Ở đâu?", options: ["in the park", "at the river", "on Main Street"] },
      { ask: "When?", askVi: "Khi nào?", options: ["last Sunday", "yesterday morning", "on Monday"] },
      { ask: "Quotation", askVi: "Lời trích dẫn", options: ["“I was scared, but I helped.”", "“Anyone can help.”", "“I’m so happy.”"] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 68) ---------- */
    {
      id: "1", title: "The mystery skateboarder", titleVi: "Người trượt ván bí ẩn", sub: "After a first-aid class, the friends find a skateboarder who needs help. Who is it?", subVi: "Sau buổi học sơ cứu, ba bạn gặp một người trượt ván cần giúp đỡ. Đó là ai?",
      stop: img("story-3"), page: 68, cols: 3,
      words: [
        w("Are you OK?", "Bạn có sao không?", "story-3", "Are you OK? — I’ve hurt my arm.", "Bạn có sao không? — Mình bị đau tay.", { scene: true }),
        w("I’ve hurt my arm.", "Mình bị đau tay.", "story-3", "I’ve hurt my arm, and I’ve got a cut on my knee.", "Mình bị đau tay, và đầu gối bị đứt một vết.", { scene: true }),
        w("Call an ambulance!", "Gọi xe cứu thương đi!", "story-4", "Call an ambulance, Ben!", "Gọi xe cứu thương đi Ben!", { scene: true }),
        w("Don’t move.", "Đừng cử động.", "story-5", "Don’t move. I’ll put a bandage on your knee.", "Đừng cử động. Mình sẽ băng đầu gối cho bạn.", { scene: true }),
        w("I’ll put a bandage on it.", "Mình sẽ băng nó lại.", "story-5", "Your knee is bleeding. I’ll put a bandage on it.", "Đầu gối bạn chảy máu. Mình sẽ băng nó lại.", { scene: true }),
        w("It’s you!", "Hóa ra là bạn!", "story-6", "Mr. Hill! It’s you!", "Thầy Hill! Hóa ra là thầy!", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Are you OK? · Có sao không?", title: "Ask and say what hurts", titleVi: "Hỏi thăm và nói chỗ bị đau", formula: "Are you OK? → I’ve hurt + my + body part",
          arrows: [["Are you OK?", "I’ve hurt my arm.", "Trả lời bằng I’ve hurt + my + bộ phận cơ thể."], ["I have hurt", "I’ve hurt", "Viết tắt: I have → I’ve."]],
          en: "Ask Are you OK? Say what hurts with I’ve hurt my…", vi: "Hỏi Are you OK? Nói chỗ đau bằng I’ve hurt my…", image: img("story-3"),
          examples: [["Are you OK?", "Bạn có sao không?"], ["I’ve hurt my arm.", "Mình bị đau tay."]] },
        { step: "Step 2 · Orders · Câu ra lệnh", title: "Tell someone what to do", titleVi: "Bảo ai đó làm gì", formula: "Verb + …! · Don’t + verb!",
          arrows: [["You call an ambulance.", "Call an ambulance!", "Câu ra lệnh: bắt đầu bằng động từ, bỏ you."], ["You move.", "Don’t move!", "Bảo đừng làm: Don’t + động từ."]],
          en: "Start with the verb. Use Don’t to say stop.", vi: "Bắt đầu bằng động từ. Dùng Don’t để bảo đừng làm.", image: img("story-4"),
          examples: [["Call an ambulance!", "Gọi xe cứu thương đi!"], ["Don’t move.", "Đừng cử động."]] },
        { step: "Step 3 · Offers · Đề nghị giúp", title: "Offer to help", titleVi: "Đề nghị giúp đỡ", formula: "I’ll + verb · Let’s + verb",
          arrows: [["I will put", "I’ll put", "Quyết định giúp ngay lúc đó → I’ll + động từ."], ["We put your arm in a sling.", "Let’s put your arm in a sling.", "Rủ cùng làm → Let’s + động từ."]],
          en: "Say I’ll… when you decide to help now.", vi: "Nói I’ll… khi em quyết định giúp ngay.", image: img("story-5"),
          examples: [["I’ll put a bandage on your knee.", "Mình sẽ băng đầu gối cho bạn."], ["Let’s put your arm in a sling.", "Mình đặt tay bạn vào dây đeo nhé."]] },
      ], slides: [
        { step: 1, image: img("story-3"), top: "Ask", build: [["[be:Are]", "có … không"], ["[who:you]", "bạn"], ["[key:OK]?", "ổn"]], vi: "Bạn có sao không?" },
        { step: 1, image: img("story-3"), top: "What hurts?", build: [["[who:I|be:’ve]", "mình đã"], ["[key:hurt]", "làm đau"], ["[plain:my arm].", "tay mình"]], vi: "Mình bị đau tay." },
        { step: 1, top: "Short form", pair: ["I have hurt", "I’ve hurt"], vi: "I’ve là cách viết ngắn của I have.", say: "I have hurt. I’ve hurt." },
        { step: 2, image: img("story-4"), top: "Do it!", build: [["[key:Call]", "gọi"], ["[plain:an ambulance]!", "xe cứu thương"]], vi: "Gọi xe cứu thương đi!" },
        { step: 2, image: img("story-5"), top: "Stop!", line: "[be:Don’t] [key:move].", vi: "Đừng cử động." },
        { step: 2, bad: "You don’t move!", line: "[be:Don’t] [key:move]!", vi: "Câu ra lệnh không có you." },
        { step: 3, image: img("story-5"), top: "I’ll help", build: [["[who:I|be:’ll]", "mình sẽ"], ["[key:put]", "đặt"], ["[plain:a bandage]", "băng gạc"], ["[plain:on your knee].", "lên đầu gối bạn"]], vi: "Mình sẽ băng đầu gối cho bạn." },
        { step: 3, image: img("story-5"), top: "Let’s", line: "[be:Let’s] [key:put] [plain:your arm in a sling].", vi: "Mình đặt tay bạn vào dây đeo nhé." },
        { step: 1, image: img("story-6"), ask: { q: "[ask:Who] [be:is] [plain:the skater]?", a: "[who:It|be:’s] [key:Mr. Hill]!" }, vi: "Người trượt ván là ai?", aVi: "Là thầy Hill!" },
        { step: 2, image: img("story-4"), ask: { q: "[ask:What] [be:does] [who:Mia] [key:say] [plain:to Ben]?", a: "[key:Call] [plain:an ambulance]!" }, vi: "Mia nói gì với Ben?", aVi: "Gọi xe cứu thương đi!" },
      ] },
      story,
      oops: { wrong: "You don’t move!", right: "Don’t move!", tip: "Orders start with the verb, or with Don’t.", tipVi: "Câu ra lệnh bắt đầu bằng động từ hoặc Don’t." },
    },

    /* ---------- Lesson 2 · Words and word study (page 69) ---------- */
    {
      id: "2", title: "The first aid kit", titleVi: "Hộp sơ cứu", sub: "Eight first-aid words and six verbs with two parts", subVi: "Tám từ về sơ cứu và sáu cụm động từ hai phần",
      stop: img("first-aid-kit"), page: 69, cols: 4,
      words: [
        w("a bruise", "vết bầm tím", "bruise", "Leo has got a big bruise on his leg.", "Leo có một vết bầm to ở chân.", { tag: "hurt" }),
        w("a burn", "vết bỏng", "burn", "Put a burn under cool water.", "Hãy để vết bỏng dưới nước mát.", { tag: "hurt" }),
        w("a cut", "vết đứt, vết cắt", "cut", "I’ve got a cut on my finger.", "Mình bị đứt một vết ở ngón tay.", { tag: "hurt" }),
        w("a Band-Aid", "miếng băng dán cá nhân", "band-aid", "Put a Band-Aid on the cut.", "Dán một miếng băng cá nhân lên vết đứt.", { tag: "help" }),
        w("a bandage", "băng gạc", "bandage", "The nurse put a bandage on my knee.", "Cô y tá băng đầu gối cho mình.", { tag: "help" }),
        w("a sling", "dây đeo đỡ tay", "sling", "Ben’s arm is in a sling.", "Tay của Ben đang treo trong dây đeo.", { tag: "help" }),
        w("a patient", "bệnh nhân", "patient", "The patient is waiting for the doctor.", "Bệnh nhân đang chờ bác sĩ.", { tag: "people" }),
        w("a first aid kit", "hộp sơ cứu", "first-aid-kit", "There’s a first aid kit in the classroom.", "Trong lớp có một hộp sơ cứu.", { tag: "help" }),
        w("put on", "đặt lên, đeo vào", "put-on", "Put on the bandage, please.", "Hãy băng băng gạc vào nhé.", { tag: "verb" }),
        w("take off", "tháo ra, cởi ra", "take-off", "Take off your helmet.", "Tháo mũ bảo hiểm của bạn ra.", { tag: "verb" }),
        w("put away", "cất đi", "put-away", "Put the first aid kit away.", "Cất hộp sơ cứu đi.", { tag: "verb" }),
        w("get out", "lấy ra", "get-out", "Get out a Band-Aid, please.", "Lấy giúp mình một miếng băng dán nhé.", { tag: "verb" }),
        w("put down", "đặt xuống", "put-down", "Put the scissors down on the table.", "Đặt cái kéo xuống bàn.", { tag: "verb" }),
        w("pick up", "nhặt lên", "pick-up", "Pick up the bandage. It fell on the floor.", "Nhặt cuộn băng lên. Nó rơi xuống sàn rồi.", { tag: "verb" }),
      ],
      grammar: { title: "Hurts, helps and two-part verbs", titleVi: "Vết thương, đồ sơ cứu và động từ hai phần", steps: [
        { step: "Step 1 · I’ve got · Mình bị", title: "Say what you’ve got", titleVi: "Nói mình bị gì", formula: "I’ve got + a + hurt + on my + body part",
          arrows: [["bruise", "a bruise", "Một vết → thêm a phía trước."], ["leg", "on my leg", "Vết ở đâu → on + my + bộ phận."], ["He have got", "He’s got", "He / She → has got → ’s got."]],
          en: "Say I’ve got a cut on my finger.", vi: "Nói I’ve got a cut on my finger (Mình bị đứt tay).", images: [img("bruise"), img("burn"), img("cut")],
          examples: [["I’ve got a cut on my finger.", "Mình bị đứt một vết ở ngón tay."], ["Leo has got a big bruise on his leg.", "Leo có một vết bầm to ở chân."]] },
        { step: "Step 2 · Two parts · Hai phần", title: "Verbs with two parts", titleVi: "Động từ hai phần", formula: "put on + the thing · put + the thing + on",
          arrows: [["put on the bandage", "put the bandage on", "Tên đồ vật có thể đứng giữa hai phần."], ["take off your helmet", "take your helmet off", "Cả hai cách đều đúng."]],
          en: "The thing can go after the verb or in the middle.", vi: "Đồ vật có thể đứng sau hoặc ở giữa động từ.", image: img("put-on"),
          examples: [["Put on the bandage.", "Băng băng gạc vào."], ["Put the bandage on.", "Băng băng gạc vào."]] },
        { step: "Step 3 · it · them", title: "it and them go in the middle", titleVi: "it và them đứng ở giữa", formula: "put + it + on · pick + them + up",
          arrows: [["put on the bandage", "put it on", "Thay đồ vật bằng it → it phải đứng giữa."], ["pick up the Band-Aids", "pick them up", "Nhiều đồ vật → them, cũng đứng giữa."], ["put on it", "put it on", "Không nói put on it."]],
          en: "With it or them, the little word goes in the middle.", vi: "Với it hoặc them, từ nhỏ đó phải đứng ở giữa.", image: img("pick-up"),
          examples: [["Put it on.", "Đeo nó vào."], ["Pick them up, please.", "Nhặt chúng lên giúp mình nhé."]] },
        { step: "Step 4 · Opposites · Trái nghĩa", title: "Opposite pairs", titleVi: "Cặp trái nghĩa", formula: "put on ↔ take off\nget out ↔ put away\npick up ↔ put down",
          arrows: [["put on", "take off", "Đeo vào ↔ tháo ra."], ["get out", "put away", "Lấy ra ↔ cất đi."], ["pick up", "put down", "Nhặt lên ↔ đặt xuống."]],
          en: "Learn the verbs in pairs.", vi: "Học các động từ theo cặp trái nghĩa.", images: [img("get-out"), img("put-away")],
          examples: [["Get out the first aid kit.", "Lấy hộp sơ cứu ra."], ["Put the first aid kit away.", "Cất hộp sơ cứu đi."]] },
      ], slides: [
        { step: 1, image: img("cut"), top: "What’s wrong?", build: [["[who:I|be:’ve got]", "mình bị"], ["[key:a cut]", "một vết đứt"], ["[plain:on my finger].", "ở ngón tay"]], vi: "Mình bị đứt một vết ở ngón tay." },
        { step: 1, top: "He / she", pair: ["he has got", "he’s got"], vi: "He / She dùng has got, viết tắt ’s got.", say: "he has got. he’s got." },
        { step: 1, image: img("bruise"), line: "[who:Leo] [be:has got] [key:a bruise] [plain:on his leg].", vi: "Leo có một vết bầm ở chân." },
        { step: 2, image: img("put-on"), top: "Two parts", build: [["[key:Put]", "đặt"], ["[key:on]", "lên"], ["[plain:the bandage].", "băng gạc"]], vi: "Băng băng gạc vào." },
        { step: 2, image: img("put-on"), top: "Or…", line: "[key:Put] [plain:the bandage] [key:on].", vi: "Cách này cũng đúng." },
        { step: 2, image: img("take-off"), line: "[key:Take] [plain:your helmet] [key:off].", vi: "Tháo mũ bảo hiểm ra." },
        { step: 3, image: img("put-on"), top: "it in the middle", build: [["[key:Put]", "đặt"], ["[who:it]", "nó"], ["[key:on].", "vào"]], vi: "Đeo nó vào." },
        { step: 3, bad: "Put on it.", line: "[key:Put] [who:it] [key:on].", vi: "it luôn đứng giữa hai phần." },
        { step: 3, image: img("pick-up"), line: "[key:Pick] [who:them] [key:up], [plain:please].", vi: "Nhặt chúng lên giúp mình nhé." },
        { step: 4, top: "Opposites", pair: ["put on", "take off"], mark: "↔", vi: "đeo vào ↔ tháo ra", say: "put on. take off." },
        { step: 4, top: "Opposites", pair: ["get out", "put away"], mark: "↔", vi: "lấy ra ↔ cất đi", say: "get out. put away." },
        { step: 4, top: "Opposites", pair: ["pick up", "put down"], mark: "↔", vi: "nhặt lên ↔ đặt xuống", say: "pick up. put down." },
        { step: 3, image: img("take-off"), ask: { q: "[key:Take off] [plain:your helmet]. → [key:Take] [who:___] [key:off].", a: "[key:Take] [who:it] [key:off]." }, vi: "Thay your helmet bằng một từ nhỏ.", aVi: "Tháo nó ra." },
        { step: 4, image: img("put-away"), ask: { q: "[key:Get out] [plain:the kit]. [ask:Opposite]?", a: "[key:Put] [plain:the kit] [key:away]." }, vi: "Trái nghĩa của get out là gì?", aVi: "Cất hộp sơ cứu đi." },
      ] },
      oops: { wrong: "Put on it.", right: "Put it on.", tip: "it and them go between the two parts.", tipVi: "it và them đứng giữa hai phần của động từ." },
    },

    /* ---------- Lesson 3 · Grammar 1: reported statements (page 70) ---------- */
    {
      id: "3", title: "Pass on the message", titleVi: "Chuyển lời nhắn", sub: "Report what someone said: the person and the verb change", subVi: "Thuật lại lời ai đó nói: người và động từ thay đổi",
      stop: img("need-help"), page: 70, cols: 3,
      words: [
        w("need help", "cần giúp đỡ", "need-help", "“I need help,” said Ben. Ben said he needed help.", "Ben nói “Mình cần giúp đỡ.” → Ben nói rằng cậu ấy cần giúp đỡ.", { tag: "report" }),
        w("feel dizzy", "thấy chóng mặt", "feel-dizzy", "Mia said she felt dizzy.", "Mia nói rằng bạn ấy thấy chóng mặt.", { tag: "report" }),
        w("hurt my leg", "bị đau chân", "hurt-leg", "Leo said he had hurt his leg.", "Leo nói rằng cậu ấy đã bị đau chân.", { tag: "report" }),
        w("fall off a bike", "ngã xe đạp", "fall-bike", "The boy said he had fallen off his bike.", "Cậu bé nói rằng cậu đã bị ngã xe đạp.", { tag: "report" }),
        w("wear a helmet", "đội mũ bảo hiểm", "wear-helmet", "Holly said she was wearing a helmet.", "Holly nói rằng bạn ấy đang đội mũ bảo hiểm.", { tag: "report" }),
        w("call an ambulance", "gọi xe cứu thương", "call-ambulance", "Mia said she had called an ambulance.", "Mia nói rằng bạn ấy đã gọi xe cứu thương.", { tag: "report" }),
      ],
      grammar: { title: "Reported statements", titleVi: "Câu tường thuật", steps: [
        { step: "Step 1 · Who · Ai nói", title: "Change the person", titleVi: "Đổi người", formula: "“I + verb,” said + name → name + said + (that) + he / she + verb",
          arrows: [["“I need help,” said Ben.", "Ben said he needed help.", "Bỏ ngoặc kép, said lên trước."], ["I", "he / she", "I → he (con trai) / she (con gái)."], ["my leg", "his leg / her leg", "my → his / her."]],
          en: "Take away the quote marks. I becomes he or she.", vi: "Bỏ dấu ngoặc kép. I đổi thành he hoặc she.", images: [img("ben"), img("mia")],
          examples: [["Ben said he needed help.", "Ben nói rằng cậu ấy cần giúp đỡ."], ["Mia said that she was OK.", "Mia nói rằng bạn ấy ổn."]] },
        { step: "Step 2 · One step back · Lùi một thì", title: "Now → then: the simple past", titleVi: "Hiện tại đơn → quá khứ đơn", formula: "am / is → was · are → were · need → needed",
          arrows: [["“I am dizzy.”", "She said she was dizzy.", "am / is → was."], ["“I need a bandage.”", "He said he needed a bandage.", "Hiện tại đơn → quá khứ đơn."], ["“I feel sick.”", "She said she felt sick.", "Động từ bất quy tắc: feel → felt."]],
          en: "The verb takes one step back into the past.", vi: "Động từ lùi về quá khứ một bước.", image: img("feel-dizzy"),
          examples: [["Mia said she felt dizzy.", "Mia nói rằng bạn ấy thấy chóng mặt."]] },
        { step: "Step 3 · -ing · Đang", title: "am + -ing → was + -ing", titleVi: "Hiện tại tiếp diễn → quá khứ tiếp diễn", formula: "am / is + verb-ing → was + verb-ing",
          arrows: [["“I’m wearing a helmet.”", "Holly said she was wearing a helmet.", "am wearing → was wearing."], ["“We’re waiting.”", "They said they were waiting.", "are + -ing → were + -ing."]],
          en: "am or is with -ing becomes was with -ing.", vi: "am / is + -ing đổi thành was + -ing.", image: img("wear-helmet"),
          examples: [["Holly said she was wearing a helmet.", "Holly nói rằng bạn ấy đang đội mũ bảo hiểm."]] },
        { step: "Step 4 · Further back · Lùi xa hơn", title: "Past → had, can → could, will → would", titleVi: "Quá khứ → had, can → could, will → would", formula: "verb-ed → had + past participle\ncan → could · will → would",
          arrows: [["“I called an ambulance.”", "Mia said she had called an ambulance.", "Quá khứ đơn → had + V3."], ["“I can help.”", "He said he could help.", "can → could."], ["“I will stay here.”", "She said she would stay there.", "will → would."]],
          en: "The past goes further back with had.", vi: "Quá khứ lùi xa hơn với had.", image: img("call-ambulance"),
          examples: [["Mia said she had called an ambulance.", "Mia nói rằng bạn ấy đã gọi xe cứu thương."], ["Leo said he could help.", "Leo nói rằng cậu ấy có thể giúp."]] },
      ], slides: [
        { step: 1, image: img("ben"), top: "Ben says…", line: "“[who:I] [key:need] [plain:help],” [plain:said Ben].", vi: "Ben nói: “Mình cần giúp đỡ.”" },
        { step: 1, image: img("ben"), top: "Pass it on", build: [["[plain:Ben]", "Ben"], ["[be:said]", "nói rằng"], ["[who:he]", "cậu ấy"], ["[key:needed]", "cần"], ["[plain:help].", "giúp đỡ"]], vi: "Ben nói rằng cậu ấy cần giúp đỡ." },
        { step: 1, top: "I becomes…", pair: ["I", "he / she"], mark: "→", vi: "I đổi thành he hoặc she.", say: "I becomes he or she." },
        { step: 1, top: "my becomes…", pair: ["my", "his / her"], mark: "→", vi: "my đổi thành his hoặc her.", say: "my becomes his or her." },
        { step: 2, image: img("feel-dizzy"), top: "Mia says…", line: "“[who:I] [key:feel] [plain:dizzy],” [plain:said Mia].", vi: "Mia nói: “Mình thấy chóng mặt.”" },
        { step: 2, image: img("feel-dizzy"), top: "Pass it on", build: [["[plain:Mia] [be:said]", "Mia nói rằng"], ["[who:she]", "bạn ấy"], ["[key:felt]", "thấy"], ["[plain:dizzy].", "chóng mặt"]], vi: "Mia nói rằng bạn ấy thấy chóng mặt." },
        { step: 2, top: "One step back", pair: ["am / is", "was"], mark: "→", vi: "am / is lùi thành was.", say: "am, is. was." },
        { step: 2, bad: "Mia said she feels dizzy.", line: "[plain:Mia] [be:said] [who:she] [key:felt] [plain:dizzy].", vi: "Động từ phải lùi về quá khứ." },
        { step: 3, image: img("wear-helmet"), top: "Holly says…", line: "“[who:I|key:’m wearing] [plain:a helmet],” [plain:said Holly].", vi: "Holly nói: “Mình đang đội mũ bảo hiểm.”" },
        { step: 3, image: img("wear-helmet"), top: "Pass it on", build: [["[plain:Holly] [be:said]", "Holly nói rằng"], ["[who:she]", "bạn ấy"], ["[key:was wearing]", "đang đội"], ["[plain:a helmet].", "mũ bảo hiểm"]], vi: "Holly nói rằng bạn ấy đang đội mũ bảo hiểm." },
        { step: 4, image: img("call-ambulance"), top: "Further back", build: [["[plain:Mia] [be:said]", "Mia nói rằng"], ["[who:she]", "bạn ấy"], ["[key:had called]", "đã gọi"], ["[plain:an ambulance].", "xe cứu thương"]], vi: "Mia nói rằng bạn ấy đã gọi xe cứu thương." },
        { step: 4, top: "can → could", pair: ["“I can help.”", "He said he could help."], mark: "→", vi: "can lùi thành could.", say: "I can help. He said he could help." },
        { step: 4, top: "will → would", pair: ["“I will stay.”", "She said she would stay."], mark: "→", vi: "will lùi thành would.", say: "I will stay. She said she would stay." },
        { step: 4, image: img("hurt-leg"), ask: { q: "“[who:I|key:’ve hurt] [plain:my leg],” [plain:said Leo]. → [plain:Leo] [be:said] …", a: "[plain:Leo] [be:said] [who:he] [key:had hurt] [plain:his leg]." }, vi: "Thuật lại lời Leo.", aVi: "Leo nói rằng cậu ấy đã bị đau chân." },
        { step: 2, image: img("need-help"), ask: { q: "“[who:I] [key:am] [plain:at the park],” [plain:said Leo]. → [plain:Leo] [be:said] …", a: "[plain:Leo] [be:said] [who:he] [key:was] [plain:at the park]." }, vi: "Thuật lại lời Leo.", aVi: "Leo nói rằng cậu ấy đang ở công viên." },
      ] },
      /* the message relay: who said it and what they said; the line becomes reported speech */
      builder: {
        how: "Pick who called and what they said, then tap a line to hear the message passed on.", howVi: "Chọn ai gọi và họ nói gì, rồi chạm vào câu để nghe lời được chuyển lại.",
        pickers: [
          { label: "Who called?", labelVi: "Ai gọi?", options: [{ label: "Ben", image: img("ben") }, { label: "Mia", image: img("mia") }] },
          { label: "What did they say?", labelVi: "Họ nói gì?", options: [
            { label: "I need help.", image: img("need-help") }, { label: "I feel dizzy.", image: img("feel-dizzy") },
            { label: "I’m wearing a helmet.", image: img("wear-helmet") }, { label: "I called an ambulance.", image: img("call-ambulance") }] },
        ],
        rows: [["Ben", "he", "cậu ấy"], ["Mia", "she", "bạn ấy"]].flatMap(([name, he, heVi], i) => [
          ["[who:I] [key:need] [plain:help]", "[key:needed] [plain:help]", "cần giúp đỡ", "Mình cần giúp đỡ."],
          ["[who:I] [key:feel] [plain:dizzy]", "[key:felt] [plain:dizzy]", "thấy chóng mặt", "Mình thấy chóng mặt."],
          ["[who:I|key:’m wearing] [plain:a helmet]", "[key:was wearing] [plain:a helmet]", "đang đội mũ bảo hiểm", "Mình đang đội mũ bảo hiểm."],
          ["[who:I] [key:called] [plain:an ambulance]", "[key:had called] [plain:an ambulance]", "đã gọi xe cứu thương", "Mình đã gọi xe cứu thương."],
        ].map(([now, then, v, said], j) => ({
          pick: [i, j],
          q: `“${now},” [plain:said ${name}].`,
          a: `[plain:${name}] [be:said] [who:${he}] ${then}.`,
          qVi: `${name} nói: “${said}”`, aVi: `${name} nói rằng ${heVi} ${v}.`,
        }))),
        legend: [["who", "I → he / she"], ["key", "the verb steps back"], ["be", "said"], ["plain", "the rest"]],
        askLabel: "On the phone", askLabelVi: "Trên điện thoại", answerLabel: "Passed on", answerLabelVi: "Chuyển lời",
      },
      oops: { wrong: "Ben said I needed help.", right: "Ben said he needed help.", tip: "I becomes he or she when you pass the message on.", tipVi: "Khi chuyển lời, I đổi thành he hoặc she." },
    },

    /* ---------- Lesson 4 · Grammar 2: said or told, time words (page 71) ---------- */
    {
      id: "4", title: "Said or told?", titleVi: "Said hay told?", sub: "Report what the doctor said, and change today, tomorrow and here", subVi: "Thuật lại lời bác sĩ, và đổi today, tomorrow, here",
      stop: img("doctor"), page: 71, cols: 3,
      words: [
        w("a doctor", "bác sĩ", "doctor", "The doctor told Leo he needed an X-ray.", "Bác sĩ bảo Leo rằng cậu ấy cần chụp X-quang.", { tag: "hospital" }),
        w("a nurse", "y tá", "nurse", "The nurse said the X-ray was ready.", "Cô y tá nói rằng phim X-quang đã có.", { tag: "hospital" }),
        w("a hospital", "bệnh viện", "hospital", "Leo went to the hospital in an ambulance.", "Leo đến bệnh viện bằng xe cứu thương.", { tag: "hospital" }),
        w("an X-ray", "phim chụp X-quang", "x-ray", "The X-ray showed his leg wasn’t broken.", "Phim X-quang cho thấy chân cậu ấy không bị gãy.", { tag: "hospital" }),
        w("crutches", "nạng", "crutches", "The doctor told Leo to use crutches.", "Bác sĩ dặn Leo dùng nạng.", { tag: "hospital" }),
        w("a wheelchair", "xe lăn", "wheelchair", "The nurse brought a wheelchair.", "Cô y tá mang xe lăn đến.", { tag: "hospital" }),
      ],
      grammar: { title: "said or told? and time words", titleVi: "said hay told? và từ chỉ thời gian", steps: [
        { step: "Step 1 · said · nói", title: "said: no person after it", titleVi: "said: không có người nghe ngay sau", formula: "name + said + (that) + …",
          arrows: [["The nurse said me…", "The nurse said (that)…", "Sau said không có người nghe."], ["said Leo…", "said to Leo (that)…", "Muốn nói với ai → said to + người."]],
          en: "After said, we don’t say who heard it.", vi: "Sau said không nói người nghe.", image: img("nurse"),
          examples: [["The nurse said the X-ray was ready.", "Cô y tá nói rằng phim X-quang đã có."]] },
        { step: "Step 2 · told · bảo", title: "told: a person after it", titleVi: "told: luôn có người nghe", formula: "name + told + person + (that) + …",
          arrows: [["The doctor said…", "The doctor told Leo…", "told + người nghe (told me, told Leo)."], ["told that…", "told me that…", "Không nói told that; phải có người nghe."]],
          en: "After told, say who heard it.", vi: "Sau told phải có người nghe.", image: img("doctor"),
          examples: [["The doctor told Leo he needed an X-ray.", "Bác sĩ bảo Leo rằng cậu ấy cần chụp X-quang."], ["Mom told me that she was proud.", "Mẹ bảo mình rằng mẹ rất tự hào."]] },
        { step: "Step 3 · Time words · Thời gian", title: "today → that day, tomorrow → the next day", titleVi: "Đổi từ chỉ thời gian", formula: "today → that day · tomorrow → the next day\nyesterday → the day before · now → then",
          arrows: [["today", "that day", "Hôm nay → hôm đó."], ["tomorrow", "the next day", "Ngày mai → ngày hôm sau."], ["yesterday", "the day before", "Hôm qua → hôm trước đó."], ["now", "then", "Bây giờ → lúc đó."]],
          en: "Time words change when you report later.", vi: "Khi thuật lại sau đó, từ chỉ thời gian cũng đổi.", image: img("crutches"),
          examples: [["The doctor told Leo he could go home the next day.", "Bác sĩ bảo Leo rằng cậu ấy có thể về nhà vào ngày hôm sau."]] },
        { step: "Step 4 · Place · Nơi chốn", title: "here → there, this → that", titleVi: "here → there, this → that", formula: "here → there · this → that",
          arrows: [["“Wait here.”", "She told him to wait there.", "here → there."], ["“This wheelchair is for you.”", "She said that wheelchair was for him.", "this → that, you → him."]],
          en: "here and this change too.", vi: "here và this cũng thay đổi.", image: img("wheelchair"),
          examples: [["The nurse said the wheelchair was there.", "Cô y tá nói rằng xe lăn ở đó."]] },
      ], slides: [
        { step: 1, image: img("nurse"), top: "said", build: [["[plain:The nurse]", "cô y tá"], ["[be:said]", "nói rằng"], ["[plain:the X-ray]", "phim X-quang"], ["[key:was ready].", "đã có"]], vi: "Cô y tá nói rằng phim X-quang đã có." },
        { step: 1, bad: "The nurse said me the X-ray was ready.", line: "[plain:The nurse] [be:said] [plain:the X-ray] [key:was ready].", vi: "Sau said không có người nghe." },
        { step: 2, image: img("doctor"), top: "told + person", build: [["[plain:The doctor]", "bác sĩ"], ["[be:told]", "bảo"], ["[who:Leo]", "Leo"], ["[plain:he]", "cậu ấy"], ["[key:needed]", "cần"], ["[plain:an X-ray].", "chụp X-quang"]], vi: "Bác sĩ bảo Leo rằng cậu ấy cần chụp X-quang." },
        { step: 2, top: "said or told?", line: "[be:said] [plain:+ (that)]", line2: "[be:told] [who:+ person] [plain:+ (that)]", vi: "said + điều được nói · told + người nghe + điều được nói", say: "said, that. told, a person, that." },
        { step: 2, bad: "The doctor told that Leo needed an X-ray.", line: "[plain:The doctor] [be:told] [who:Leo] [plain:that he] [key:needed] [plain:an X-ray].", vi: "told phải có người nghe ngay sau." },
        { step: 3, top: "today", pair: ["today", "that day"], mark: "→", vi: "hôm nay → hôm đó", say: "today. that day." },
        { step: 3, top: "tomorrow", pair: ["tomorrow", "the next day"], mark: "→", vi: "ngày mai → ngày hôm sau", say: "tomorrow. the next day." },
        { step: 3, top: "yesterday", pair: ["yesterday", "the day before"], mark: "→", vi: "hôm qua → hôm trước đó", say: "yesterday. the day before." },
        { step: 3, image: img("crutches"), top: "The doctor says…", line: "“[who:You] [key:can go] [plain:home] [ask:tomorrow].”", vi: "“Cháu có thể về nhà vào ngày mai.”" },
        { step: 3, image: img("crutches"), top: "Pass it on", build: [["[plain:The doctor] [be:told] [who:Leo]", "bác sĩ bảo Leo"], ["[plain:he] [key:could go] [plain:home]", "cậu ấy có thể về nhà"], ["[ask:the next day].", "vào ngày hôm sau"]], vi: "Bác sĩ bảo Leo cậu ấy có thể về nhà vào ngày hôm sau." },
        { step: 4, top: "here", pair: ["here", "there"], mark: "→", vi: "ở đây → ở đó", say: "here. there." },
        { step: 4, top: "this", pair: ["this", "that"], mark: "→", vi: "cái này → cái đó", say: "this. that." },
        { step: 2, image: img("x-ray"), ask: { q: "[plain:The doctor] [be:___] [who:Leo] [plain:his leg wasn’t broken]. [ask:said or told]?", a: "[plain:The doctor] [be:told] [who:Leo] [plain:his leg wasn’t broken]." }, vi: "Chọn said hay told?", aVi: "Bác sĩ bảo Leo rằng chân cậu ấy không bị gãy." },
        { step: 3, image: img("hospital"), ask: { q: "“[who:I|key:’m going] [plain:to the hospital] [ask:today].” → [plain:Mia] [be:said] …", a: "[plain:Mia] [be:said] [who:she] [key:was going] [plain:to the hospital] [ask:that day]." }, vi: "Thuật lại lời Mia.", aVi: "Mia nói rằng hôm đó bạn ấy sẽ đến bệnh viện." },
      ] },
      oops: { wrong: "The doctor told that Leo needed an X-ray.", right: "The doctor told Leo that he needed an X-ray.", tip: "told needs a person: told me, told Leo.", tipVi: "told cần người nghe: told me, told Leo." },
    },

    /* ---------- Lesson 5 · Reading: a firefighter's day (page 72) ---------- */
    {
      id: "5", title: "A firefighter’s day", titleVi: "Một ngày của lính cứu hỏa", sub: "Read about Sam’s shift and put the events in order", subVi: "Đọc về ca trực của Sam và sắp xếp các sự việc theo thứ tự",
      stop: img("fire-engine"), page: 72, cols: 4,
      words: [
        w("a firefighter", "lính cứu hỏa", "firefighter", "Sam is a firefighter.", "Sam là lính cứu hỏa.", { tag: "fire" }),
        w("a fire station", "trạm cứu hỏa", "fire-station", "Sam works at the fire station.", "Sam làm việc ở trạm cứu hỏa.", { tag: "fire" }),
        w("a fire engine", "xe cứu hỏa", "fire-engine", "First, Sam checks the fire engine.", "Đầu tiên, Sam kiểm tra xe cứu hỏa.", { tag: "fire" }),
        w("a hose", "vòi nước", "hose", "They put out the fire with the hose.", "Họ dập lửa bằng vòi nước.", { tag: "fire" }),
        w("a ladder", "cái thang", "ladder", "Firefighters climb ladders every day.", "Lính cứu hỏa leo thang mỗi ngày.", { tag: "fire" }),
        w("smoke", "khói", "smoke", "There’s smoke coming from the window.", "Có khói bốc ra từ cửa sổ.", { tag: "fire" }),
        w("an alarm", "chuông báo động", "alarm", "At lunchtime, the alarm rings!", "Vào giờ ăn trưa, chuông báo động reo!", { tag: "fire" }),
        w("a uniform", "đồng phục", "uniform", "They put on their uniforms and helmets.", "Họ mặc đồng phục và đội mũ.", { tag: "fire" }),
      ],
      reading,
      grammar: { title: "Telling events in order", titleVi: "Kể sự việc theo thứ tự", steps: [
        { step: "Step 1 · First · Đầu tiên", title: "Start with First", titleVi: "Bắt đầu bằng First", formula: "First, + what happens",
          arrows: [["I check the fire engine.", "First, I check the fire engine.", "Việc đầu tiên → First, ở đầu câu."], ["First I check", "First, I check", "Có dấu phẩy sau First."]],
          en: "Use First for the first thing.", vi: "Dùng First cho việc đầu tiên.", image: img("read-1"),
          examples: [["First, I check the fire engine.", "Đầu tiên, tôi kiểm tra xe cứu hỏa."]] },
        { step: "Step 2 · Then · Sau đó", title: "Then, after that", titleVi: "Then, After that", formula: "Then + … · After that, + …",
          arrows: [["We train.", "Then we train.", "Việc tiếp theo → Then."], ["We see smoke.", "After that, we see smoke.", "Sau việc đó → After that,."]],
          en: "Use Then and After that for the next things.", vi: "Dùng Then và After that cho các việc tiếp theo.", image: img("read-2"),
          examples: [["Then we train.", "Sau đó chúng tôi tập luyện."], ["After that, we see smoke.", "Sau đó, chúng tôi thấy khói."]] },
        { step: "Step 3 · Finally · Cuối cùng", title: "End with Finally", titleVi: "Kết thúc bằng Finally", formula: "Finally, + the last thing",
          arrows: [["We go back to the station.", "Finally, we go back to the station.", "Việc cuối cùng → Finally,."], ["First … Then … After that …", "Finally …", "Finally luôn đứng cuối chuỗi."]],
          en: "Use Finally for the last thing.", vi: "Dùng Finally cho việc cuối cùng.", image: img("read-5"),
          examples: [["Finally, we go back to the fire station.", "Cuối cùng, chúng tôi trở về trạm cứu hỏa."]] },
        { step: "Step 4 · at + time · Lúc mấy giờ", title: "Say when with at", titleVi: "Nói thời gian với at", formula: "at + time · at + lunchtime",
          arrows: [["seven o’clock", "at seven o’clock", "Giờ cụ thể → at."], ["lunchtime", "at lunchtime", "Giờ ăn trưa → at lunchtime."], ["I start", "He starts", "Kể về Sam (he) → động từ thêm s."]],
          en: "Use at with a time.", vi: "Dùng at với giờ.", image: img("alarm"),
          examples: [["My shift starts at seven o’clock.", "Ca trực của tôi bắt đầu lúc bảy giờ."], ["Sam’s shift starts at seven.", "Ca trực của Sam bắt đầu lúc bảy giờ."]] },
      ], slides: [
        { step: 1, image: img("read-1"), top: "First", build: [["[ask:First],", "đầu tiên"], ["[who:I]", "tôi"], ["[key:check]", "kiểm tra"], ["[plain:the fire engine].", "xe cứu hỏa"]], vi: "Đầu tiên, tôi kiểm tra xe cứu hỏa." },
        { step: 2, image: img("read-2"), top: "Then", line: "[ask:Then] [who:we] [key:train].", vi: "Sau đó chúng tôi tập luyện." },
        { step: 2, image: img("read-4"), top: "After that", build: [["[ask:After that],", "sau đó"], ["[who:we]", "chúng tôi"], ["[key:see]", "thấy"], ["[plain:smoke].", "khói"]], vi: "Sau đó, chúng tôi thấy khói." },
        { step: 3, image: img("read-5"), top: "Finally", line: "[ask:Finally], [who:we] [key:go back] [plain:to the fire station].", vi: "Cuối cùng, chúng tôi trở về trạm cứu hỏa." },
        { step: 3, top: "In order", line: "[ask:First] → [ask:Then] → [ask:After that] → [ask:Finally]", vi: "Đầu tiên → Sau đó → Sau đó nữa → Cuối cùng", say: "First. Then. After that. Finally." },
        { step: 4, image: img("read-1"), top: "When?", build: [["[who:My shift]", "ca trực của tôi"], ["[key:starts]", "bắt đầu"], ["[ask:at seven o’clock].", "lúc bảy giờ"]], vi: "Ca trực của tôi bắt đầu lúc bảy giờ." },
        { step: 4, image: img("alarm"), line: "[ask:At lunchtime], [who:the alarm] [key:rings]!", vi: "Vào giờ ăn trưa, chuông báo động reo!" },
        { step: 4, top: "I → he", pair: ["I check", "Sam checks"], mark: "→", vi: "Kể về Sam → động từ thêm s.", say: "I check. Sam checks." },
        { step: 2, image: img("read-3"), ask: { q: "[ask:What] [be:happens] [ask:at lunchtime]?", a: "[who:The alarm] [key:rings]!" }, vi: "Chuyện gì xảy ra vào giờ ăn trưa?", aVi: "Chuông báo động reo!" },
        { step: 3, image: img("read-5"), ask: { q: "[ask:What] [be:does] [who:Sam] [key:do] [ask:finally]?", a: "[who:He] [key:goes back] [plain:to the fire station]." }, vi: "Cuối cùng Sam làm gì?", aVi: "Anh ấy trở về trạm cứu hỏa." },
      ] },
      oops: { wrong: "Finally, Sam checks the fire engine.", right: "First, Sam checks the fire engine.", tip: "Check the order: the fire engine comes first.", tipVi: "Xem lại thứ tự: kiểm tra xe là việc đầu tiên." },
    },

    /* ---------- Lesson 6 · Listen and speak: an emergency call (page 73) ---------- */
    {
      id: "6", title: "Emergency call", titleVi: "Cuộc gọi khẩn cấp", sub: "Emergency words, a call to listen to and a call record to fill in", subVi: "Từ về tình huống khẩn cấp, một cuộc gọi để nghe và một phiếu ghi cuộc gọi",
      stop: img("operator"), page: 73, cols: 4,
      words: [
        w("an emergency", "tình huống khẩn cấp", "emergency", "An emergency is when someone needs help fast.", "Tình huống khẩn cấp là khi có người cần giúp ngay.", { tag: "call" }),
        w("an accident", "tai nạn", "accident", "There’s been an accident on River Road.", "Có một vụ tai nạn trên đường River.", { tag: "call" }),
        w("injured", "bị thương", "injured", "The boy is injured. He’s hurt his leg.", "Cậu bé bị thương. Cậu ấy bị đau chân.", { tag: "call" }),
        w("an operator", "nhân viên tổng đài", "operator", "The operator answers emergency calls.", "Nhân viên tổng đài trả lời các cuộc gọi khẩn cấp.", { tag: "people" }),
        w("an address", "địa chỉ", "address", "Tell the operator your address.", "Hãy cho nhân viên tổng đài biết địa chỉ của em.", { tag: "call" }),
        w("the fire service", "đội cứu hỏa", "fire-service", "Call the fire service when there’s a fire.", "Gọi đội cứu hỏa khi có cháy.", { tag: "people" }),
        w("the police", "cảnh sát", "police", "Call the police when someone is in danger.", "Gọi cảnh sát khi có người gặp nguy hiểm.", { tag: "people" }),
        w("an ambulance", "xe cứu thương", "ambulance", "An ambulance takes injured people to the hospital.", "Xe cứu thương đưa người bị thương đến bệnh viện.", { tag: "people" }),
      ],
      listening,
      grammar: { title: "On the phone", titleVi: "Gọi điện khẩn cấp", steps: [
        { step: "Step 1 · Which? · Nào?", title: "Which service do you need?", titleVi: "Bạn cần dịch vụ nào?", formula: "Which + service + do you need? → service + please",
          arrows: [["Which service do you need?", "Ambulance, please.", "Trả lời ngắn: tên dịch vụ + please."], ["fire", "the fire service", "Có cháy → gọi đội cứu hỏa."]],
          en: "Say the service first: ambulance, fire service or police.", vi: "Nói dịch vụ trước: xe cứu thương, cứu hỏa hay cảnh sát.", images: [img("ambulance"), img("fire-service"), img("police")],
          examples: [["Which service do you need?", "Bạn cần dịch vụ nào?"], ["Ambulance, please.", "Xe cứu thương ạ."]] },
        { step: "Step 2 · Where? · Ở đâu?", title: "Give your name and address", titleVi: "Nói tên và địa chỉ", formula: "I’m + name · I’m at + number + street",
          arrows: [["Where are you?", "I’m at 14 River Road.", "Địa chỉ: at + số nhà + tên đường."], ["What’s your name?", "I’m Holly Green.", "Nói rõ họ tên."]],
          en: "Say where you are, slowly and clearly.", vi: "Nói chậm và rõ em đang ở đâu.", image: img("address"),
          examples: [["I’m at 14 River Road, next to the school.", "Cháu đang ở số 14 đường River, cạnh trường học."]] },
        { step: "Step 3 · What happened? · Chuyện gì?", title: "Say what happened", titleVi: "Kể chuyện gì đã xảy ra", formula: "There’s been + an accident · someone + has hurt + body part",
          arrows: [["an accident", "There’s been an accident.", "There has been → There’s been."], ["Is anyone hurt?", "He’s hurt his leg.", "Nói ai bị thương và bị ở đâu."]],
          en: "Say what happened and who is hurt.", vi: "Nói chuyện gì xảy ra và ai bị thương.", image: img("accident"),
          examples: [["There’s been an accident.", "Có một vụ tai nạn."], ["A boy fell off his bike. He’s hurt his leg.", "Một bạn trai bị ngã xe đạp. Bạn ấy bị đau chân."]] },
        { step: "Step 4 · Report it · Thuật lại", title: "Report the call", titleVi: "Thuật lại cuộc gọi", formula: "the caller + said + (that) + …",
          arrows: [["“I’m at 14 River Road.”", "Holly said she was at 14 River Road.", "Thuật lại: I → she, am → was."], ["“There’s been an accident.”", "She said there had been an accident.", "has been → had been."]],
          en: "Tell the ambulance what the caller said.", vi: "Thuật lại cho xe cứu thương lời người gọi.", image: img("operator"),
          examples: [["Holly said there had been an accident.", "Holly nói rằng đã có một vụ tai nạn."]] },
      ], slides: [
        { step: 1, image: img("operator"), top: "The operator", build: [["[ask:Which]", "nào"], ["[plain:service]", "dịch vụ"], ["[be:do] [who:you]", "bạn"], ["[key:need]?", "cần"]], vi: "Bạn cần dịch vụ nào?" },
        { step: 1, image: img("ambulance"), top: "Answer", line: "[key:Ambulance], [plain:please].", vi: "Xe cứu thương ạ." },
        { step: 1, images: [img("fire-service"), img("police")], top: "Fire? Danger?", line: "[key:Fire service], [plain:please].", line2: "[key:Police], [plain:please].", vi: "Đội cứu hỏa ạ. / Cảnh sát ạ." },
        { step: 2, image: img("address"), top: "Where?", build: [["[who:I|be:’m]", "cháu đang"], ["[ask:at]", "ở"], ["[key:14 River Road],", "số 14 đường River"], ["[plain:next to the school].", "cạnh trường học"]], vi: "Cháu đang ở số 14 đường River, cạnh trường học." },
        { step: 3, image: img("accident"), top: "What happened?", build: [["[who:There|be:’s been]", "đã có"], ["[key:an accident].", "một vụ tai nạn"]], vi: "Có một vụ tai nạn." },
        { step: 3, top: "Short form", pair: ["There has been", "There’s been"], vi: "There’s been là cách viết ngắn.", say: "There has been. There’s been." },
        { step: 3, image: img("injured"), line: "[who:He|be:’s] [key:hurt] [plain:his leg].", vi: "Bạn ấy bị đau chân." },
        { step: 4, image: img("operator"), top: "Report it", build: [["[plain:Holly] [be:said]", "Holly nói rằng"], ["[who:there]", "(đã có)"], ["[key:had been]", "đã có"], ["[plain:an accident].", "một vụ tai nạn"]], vi: "Holly nói rằng đã có một vụ tai nạn." },
        { step: 2, image: img("address"), ask: { q: "[ask:Where] [be:is] [who:Holly]?", a: "[who:She|be:’s] [ask:at] [key:14 River Road]." }, vi: "Holly đang ở đâu?", aVi: "Bạn ấy ở số 14 đường River." },
        { step: 1, image: img("fire-service"), ask: { q: "[plain:There’s a fire!] [ask:Which service] [be:do] [who:you] [key:need]?", a: "[key:The fire service], [plain:please]." }, vi: "Có cháy! Bạn cần dịch vụ nào?", aVi: "Đội cứu hỏa ạ." },
      ] },
      oops: { wrong: "I’m in 14 River Road.", right: "I’m at 14 River Road.", tip: "Use at with a house number and street.", tipVi: "Dùng at với số nhà và tên đường." },
    },

    /* ---------- Lesson 7 · Writing: a news report (page 74) ---------- */
    {
      id: "7", title: "Hot off the press", titleVi: "Tin nóng hổi", sub: "Read a news report, find its parts, then plan your own", subVi: "Đọc một bản tin, tìm các phần của nó, rồi lên dàn ý bản tin của em",
      stop: img("news-page"), page: 74, cols: 4,
      words: [
        w("a newspaper", "tờ báo", "newspaper", "Dad reads the newspaper every morning.", "Bố đọc báo mỗi sáng.", { tag: "news" }),
        w("a headline", "tiêu đề bài báo", "headline", "The headline says “Basketball star saves family.”", "Tiêu đề viết “Ngôi sao bóng rổ cứu một gia đình.”", { tag: "news" }),
        w("a reporter", "phóng viên", "reporter", "The reporter asked Jake some questions.", "Phóng viên hỏi Jake vài câu hỏi.", { tag: "news" }),
        w("a quotation", "lời trích dẫn", "quotation", "A quotation shows what someone said.", "Lời trích dẫn cho biết ai đó đã nói gì.", { tag: "news" }),
        w("a hero", "người hùng", "hero-jake", "“He’s a real hero,” said Mrs. Grant.", "“Anh ấy là một người hùng thực sự,” bà Grant nói.", { tag: "news" }),
        w("rescue", "giải cứu", "rescue", "Jake rescued a family from a fire.", "Jake đã giải cứu một gia đình khỏi đám cháy.", { tag: "news" }),
        w("a neighbor", "hàng xóm", "neighbor", "A neighbor called the fire service.", "Một người hàng xóm đã gọi đội cứu hỏa.", { tag: "news" }),
        w("an interview", "cuộc phỏng vấn", "interview", "Jake gave an interview after the fire.", "Jake trả lời phỏng vấn sau vụ cháy.", { tag: "news" }),
      ],
      writing,
      grammar: { title: "Writing a news report", titleVi: "Viết một bản tin", steps: [
        { step: "Step 1 · Headline · Tiêu đề", title: "A short headline", titleVi: "Tiêu đề ngắn", formula: "who + verb-s + what",
          arrows: [["Jake Turner saved a family.", "Basketball star saves family", "Tiêu đề ngắn, động từ ở hiện tại (saves)."], ["a family", "family", "Tiêu đề thường bỏ a / the."]],
          en: "Headlines are short. They use the present.", vi: "Tiêu đề ngắn, dùng thì hiện tại.", image: img("headline"),
          examples: [["Basketball star saves family", "Ngôi sao bóng rổ cứu một gia đình"], ["Girl finds lost dog", "Bé gái tìm thấy chú chó lạc"]] },
        { step: "Step 2 · The facts · Sự việc", title: "Who, what, where, when?", titleVi: "Ai, làm gì, ở đâu, khi nào?", formula: "when + who + did what + where",
          arrows: [["Who? What?", "Jake Turner saved a family", "Câu đầu tiên trả lời Ai? Làm gì?"], ["Where? When?", "on Oak Street, last Saturday", "Thêm ở đâu, khi nào."]],
          en: "The first sentence gives the main facts.", vi: "Câu đầu tiên nêu các sự việc chính.", image: img("newspaper"),
          examples: [["Last Saturday evening, basketball star Jake Turner saved a family from a fire on Oak Street.", "Tối thứ Bảy tuần trước, ngôi sao bóng rổ Jake Turner đã cứu một gia đình khỏi đám cháy trên phố Oak."]] },
        { step: "Step 3 · Quotations · Trích dẫn", title: "Write what people said", titleVi: "Viết lời người trong cuộc", formula: "“words,” + name + said",
          arrows: [["I just did what anyone would do", "“I just did what anyone would do,” Jake said.", "Lời nói nằm trong “ ”, dấu phẩy trước dấu đóng ngoặc."], ["Jake said", "said Mrs. Grant", "Có thể đảo: said + tên."]],
          en: "Put the words in quote marks.", vi: "Đặt lời nói trong dấu ngoặc kép.", image: img("quotation"),
          examples: [["“He’s a real hero,” said Mrs. Grant.", "“Anh ấy là một người hùng thực sự,” bà Grant nói."]] },
        { step: "Step 4 · Report it · Thuật lại", title: "Quotation → reported", titleVi: "Trích dẫn → tường thuật", formula: "“I + verb,” said + name → name + said + he / she + verb",
          arrows: [["“I was scared,” said Mrs. Grant.", "Mrs. Grant said she had been scared.", "was → had been."], ["“He’s a real hero.”", "She said he was a real hero.", "is → was."]],
          en: "A report can also pass on words without quote marks.", vi: "Bản tin cũng có thể thuật lại lời nói, không dùng ngoặc kép.", image: img("interview"),
          examples: [["Mrs. Grant said Jake was a real hero.", "Bà Grant nói rằng Jake là một người hùng thực sự."]] },
      ], slides: [
        { step: 1, image: img("headline"), top: "Headline", build: [["[who:Basketball star]", "ngôi sao bóng rổ"], ["[key:saves]", "cứu"], ["[plain:family]", "gia đình"]], vi: "Ngôi sao bóng rổ cứu một gia đình", say: "Basketball star saves family." },
        { step: 1, top: "Short!", pair: ["Jake Turner saved a family.", "Basketball star saves family"], mark: "→", vi: "Tiêu đề ngắn và dùng thì hiện tại.", say: "Jake Turner saved a family. Basketball star saves family." },
        { step: 2, image: img("newspaper"), top: "The facts", build: [["[ask:Last Saturday evening],", "tối thứ Bảy tuần trước"], ["[who:Jake Turner]", "Jake Turner"], ["[key:saved]", "đã cứu"], ["[plain:a family]", "một gia đình"], ["[ask:on Oak Street].", "trên phố Oak"]], vi: "Tối thứ Bảy tuần trước, Jake Turner đã cứu một gia đình trên phố Oak." },
        { step: 2, top: "Ask", line: "[ask:Who?] [ask:What?]", line2: "[ask:Where?] [ask:When?]", vi: "Câu đầu tiên trả lời bốn câu hỏi này.", say: "Who? What? Where? When?" },
        { step: 3, image: img("quotation"), top: "Quote marks", line: "“[who:I] [key:just did] [plain:what anyone would do],” [plain:Jake] [be:said].", vi: "“Tôi chỉ làm điều mà ai cũng sẽ làm,” Jake nói." },
        { step: 3, bad: "“He’s a real hero” said Mrs. Grant.", line: "“[who:He|be:’s] [key:a real hero],” [be:said] [plain:Mrs. Grant].", vi: "Nhớ dấu phẩy trước dấu đóng ngoặc." },
        { step: 4, image: img("interview"), top: "Pass it on", build: [["[plain:Mrs. Grant] [be:said]", "bà Grant nói rằng"], ["[who:she]", "bà ấy"], ["[key:had been]", "đã"], ["[plain:scared].", "sợ"]], vi: "Bà Grant nói rằng bà đã rất sợ." },
        { step: 1, image: img("hero-jake"), ask: { q: "[ask:Which] [be:is] [plain:a headline]? [plain:Girl finds lost dog] / [plain:A girl found a lost dog yesterday.]", a: "[who:Girl] [key:finds] [plain:lost dog]" }, vi: "Câu nào là tiêu đề?", aVi: "Bé gái tìm thấy chú chó lạc" },
        { step: 4, image: img("hero-jake"), ask: { q: "“[who:He|be:’s] [key:a real hero],” [plain:said Mrs. Grant]. → [plain:Mrs. Grant] [be:said] …", a: "[plain:Mrs. Grant] [be:said] [who:he] [key:was] [plain:a real hero]." }, vi: "Thuật lại lời bà Grant.", aVi: "Bà Grant nói rằng anh ấy là một người hùng thực sự." },
      ] },
      oops: { wrong: "Basketball star saved the family yesterday evening on Oak Street", right: "Basketball star saves family", tip: "A headline is short and uses the present.", tipVi: "Tiêu đề ngắn và dùng thì hiện tại." },
    },

    /* ---------- Lesson 8 · Review and song (page 75) ---------- */
    {
      id: "8", title: "Whenever you’re in danger", titleVi: "Bất cứ khi nào gặp nguy hiểm", sub: "Stay safe, sing the song and pass on every message", subVi: "Giữ an toàn, hát bài hát và chuyển lời mọi tin nhắn",
      stop: img("danger"), page: 75, cols: 3,
      words: [
        w("danger", "sự nguy hiểm", "danger", "Whenever you’re in danger, call for help.", "Bất cứ khi nào gặp nguy hiểm, hãy gọi giúp đỡ.", { tag: "safe" }),
        w("safe", "an toàn", "safe", "The family is safe now.", "Bây giờ cả gia đình đã an toàn.", { tag: "safe" }),
        w("stay calm", "giữ bình tĩnh", "stay-calm", "Stay calm and speak slowly.", "Hãy giữ bình tĩnh và nói chậm.", { tag: "safe" }),
        w("call for help", "gọi người giúp", "call-help", "Call for help if someone is hurt.", "Gọi người giúp nếu có ai bị thương.", { tag: "safe" }),
        w("the emergency number", "số điện thoại khẩn cấp", "emergency-number", "Learn the emergency number in your country.", "Hãy thuộc số điện thoại khẩn cấp ở nước em.", { tag: "safe" }),
        w("a grown-up", "người lớn", "grown-up", "Tell a grown-up when you see danger.", "Hãy báo cho người lớn khi em thấy nguy hiểm.", { tag: "safe" }),
      ],
      song: { title: "Whenever you’re in danger", titleVi: "Bất cứ khi nào gặp nguy hiểm", page: 75,
        note: "Sing the song from your Student Book, page 75. Before you sing, talk about how to stay safe. Tap a word card when you hear it.",
        noteVi: "Hát bài hát trong sách trang 75. Trước khi hát, cùng nói cách giữ an toàn. Chạm vào thẻ từ khi em nghe thấy.",
        listenFor: ["danger", "help"],
        source: "The song’s words are in the Student Book and are not copied here.", sourceVi: "Lời bài hát có trong sách, không chép lại ở đây.",
        /* safety talk before singing (our own lines): line, Vietnamese, picture, is it safe? */
        safety: [
          ["Stay calm.", "Giữ bình tĩnh.", "stay-calm", true], ["Run away and hide.", "Chạy đi trốn.", "danger", false],
          ["Call for help.", "Gọi người giúp.", "call-help", true], ["Tell a grown-up.", "Báo cho người lớn.", "grown-up", true],
          ["Move an injured person.", "Di chuyển người bị thương.", "injured", false], ["Say your address clearly.", "Nói rõ địa chỉ.", "address", true],
        ] },
      grammar: { title: "Pass on every message", titleVi: "Chuyển lại mọi lời nhắn", steps: [
        { step: "Step 1 · Report · Thuật lại", title: "Report a statement", titleVi: "Thuật lại một câu nói", formula: "name + said + (that) + he / she + verb (one step back)",
          arrows: [["“I’m safe.”", "She said she was safe.", "I → she, am → was."], ["“I called for help.”", "He said he had called for help.", "Quá khứ → had + V3."]],
          en: "Change the person and step the verb back.", vi: "Đổi người và lùi thì của động từ.", image: img("safe"),
          examples: [["Mia said she was safe.", "Mia nói rằng bạn ấy đã an toàn."]] },
        { step: "Step 2 · said / told", title: "said or told?", titleVi: "said hay told?", formula: "said + (that) · told + person + (that)",
          arrows: [["She said me…", "She told me…", "Có người nghe → told."], ["He told that…", "He said that…", "Không có người nghe → said."]],
          en: "told needs a person after it.", vi: "told cần người nghe ngay sau.", image: img("grown-up"),
          examples: [["Ben told his mom he was safe.", "Ben bảo mẹ rằng cậu ấy đã an toàn."]] },
        { step: "Step 3 · Time · Thời gian", title: "Change the time words", titleVi: "Đổi từ chỉ thời gian", formula: "today → that day · tomorrow → the next day · now → then",
          arrows: [["“I’ll call you tomorrow.”", "She said she would call me the next day.", "will → would, tomorrow → the next day."], ["“We’re safe now.”", "They said they were safe then.", "now → then."]],
          en: "Change the time words too.", vi: "Đổi cả từ chỉ thời gian.", image: img("emergency-number"),
          examples: [["Leo said he would visit the next day.", "Leo nói rằng cậu ấy sẽ đến thăm vào ngày hôm sau."]] },
      ], slides: [
        { step: 1, image: img("safe"), top: "Mia says…", line: "“[who:I|key:’m] [plain:safe],” [plain:said Mia].", vi: "Mia nói: “Mình an toàn rồi.”" },
        { step: 1, image: img("safe"), top: "Pass it on", build: [["[plain:Mia] [be:said]", "Mia nói rằng"], ["[who:she]", "bạn ấy"], ["[key:was]", "đã"], ["[plain:safe].", "an toàn"]], vi: "Mia nói rằng bạn ấy đã an toàn." },
        { step: 1, image: img("call-help"), top: "Further back", line: "[plain:Ben] [be:said] [who:he] [key:had called] [plain:for help].", vi: "Ben nói rằng cậu ấy đã gọi người giúp." },
        { step: 2, image: img("grown-up"), top: "told + person", build: [["[plain:Ben]", "Ben"], ["[be:told]", "bảo"], ["[who:his mom]", "mẹ cậu ấy"], ["[plain:he]", "rằng cậu"], ["[key:was]", "đã"], ["[plain:safe].", "an toàn"]], vi: "Ben bảo mẹ rằng cậu ấy đã an toàn." },
        { step: 2, bad: "Ben said his mom he was safe.", line: "[plain:Ben] [be:told] [who:his mom] [plain:he] [key:was] [plain:safe].", vi: "Có người nghe → dùng told." },
        { step: 3, image: img("emergency-number"), top: "Holly says…", line: "“[who:I|key:’ll call] [plain:you] [ask:tomorrow].”", vi: "Holly nói: “Mình sẽ gọi cho bạn vào ngày mai.”" },
        { step: 3, image: img("emergency-number"), top: "Pass it on", build: [["[plain:Holly] [be:said] [who:she]", "Holly nói rằng bạn ấy"], ["[key:would call] [plain:me]", "sẽ gọi cho mình"], ["[ask:the next day].", "vào ngày hôm sau"]], vi: "Holly nói rằng bạn ấy sẽ gọi cho mình vào ngày hôm sau." },
        { step: 3, top: "now", pair: ["now", "then"], mark: "→", vi: "bây giờ → lúc đó", say: "now. then." },
        { step: 1, image: img("stay-calm"), ask: { q: "“[who:I] [key:stay] [plain:calm],” [plain:said Holly]. → [plain:Holly] [be:said] …", a: "[plain:Holly] [be:said] [who:she] [key:stayed] [plain:calm]." }, vi: "Thuật lại lời Holly.", aVi: "Holly nói rằng bạn ấy giữ bình tĩnh." },
        { step: 2, image: img("grown-up"), ask: { q: "[plain:The nurse] [be:___] [who:us] [plain:to stay calm]. [ask:said or told]?", a: "[plain:The nurse] [be:told] [who:us] [plain:to stay calm]." }, vi: "said hay told?", aVi: "Cô y tá bảo chúng mình giữ bình tĩnh." },
      ] },
      oops: { wrong: "Ben said his mom he was safe.", right: "Ben told his mom he was safe.", tip: "A person after the verb? Use told.", tipVi: "Có người nghe sau động từ → dùng told." },
    },
  ];

  /* ---------- the question bank: 12–14 per lesson ---------- */
  const Q = [];
  const mc = (lesson, prompt, answer, options, extra = {}) => Q.push({ lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (lesson, prompt, answer, extra = {}) => Q.push({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False", ...extra });
  const blank = (lesson, prompt, answer, extra = {}) => Q.push({ lesson, mode: "blank", prompt, answer, accept: [answer], ...extra });
  const scramble = (lesson, answer, extra = {}) => Q.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* 1 story */
  mc("1", "Where were the children before the park?", "at a first-aid course", ["at a first-aid course", "at a basketball game", "at the hospital"], { image: img("story-1") });
  mc("1", "What did the skater fall off?", "a skateboard", ["a skateboard", "a bike", "a horse"], { image: img("story-2") });
  mc("1", "What has the skater hurt?", "his arm", ["his arm", "his head", "his eye"], { image: img("story-3") });
  mc("1", "Who calls the ambulance?", "Ben", ["Ben", "Mia", "Leo"], { image: img("story-4") });
  mc("1", "Who puts a bandage on the skater’s knee?", "Leo", ["Leo", "Ben", "Mr. Hill"], { image: img("story-5") });
  mc("1", "Who is the mystery skateboarder?", "Mr. Hill", ["Mr. Hill", "Ben’s dad", "a doctor"], { image: img("story-6") });
  mc("1", "Someone falls in front of you. What do you ask?", "Are you OK?", ["Are you OK?", "Are you hungry?", "Are you tall?"]);
  mc("1", "“___ move,” said Leo.", "Don’t", ["Don’t", "Not", "No"]);
  mc("1", "“I___ put a bandage on your knee.”", "’ll", ["’ll", "’m", "’s"]);
  tf("1", "The skater has got a cut on his knee.", true, { image: img("story-3") });
  tf("1", "Mia puts the skater’s arm in a sling.", true, { image: img("story-5") });
  tf("1", "The children don’t know the skater.", false);
  blank("1", "Call an ___! (Gọi xe cứu thương đi!)", "ambulance");
  scramble("1", "I’ve hurt my arm.");

  /* 2 words */
  mc("2", "What is this?", "a sling", ["a sling", "a bandage", "a burn"], { image: img("sling") });
  mc("2", "What is this?", "a first aid kit", ["a first aid kit", "a patient", "a bruise"], { image: img("first-aid-kit") });
  mc("2", "What is this?", "a bruise", ["a bruise", "a Band-Aid", "a sling"], { image: img("bruise") });
  mc("2", "You touch a hot pan. Now you’ve got a ___.", "burn", ["burn", "sling", "patient"]);
  mc("2", "Put a ___ on the small cut.", "Band-Aid", ["Band-Aid", "patient", "bruise"]);
  mc("2", "The opposite of put on is ___.", "take off", ["take off", "put away", "pick up"]);
  mc("2", "The opposite of get out is ___.", "put away", ["put away", "put down", "take off"]);
  mc("2", "The opposite of pick up is ___.", "put down", ["put down", "get out", "put on"]);
  mc("2", "Here’s your helmet. Put ___.", "it on", ["it on", "on it", "it"]);
  mc("2", "The Band-Aids are on the floor. Pick ___ up, please.", "them", ["them", "it", "they"]);
  tf("2", "A patient is a person who sees the doctor.", true, { image: img("patient") });
  tf("2", "You put a sling on your foot.", false);
  blank("2", "Leo has got a big ___ on his leg. (vết bầm)", "bruise");
  scramble("2", "Take your helmet off.");

  /* 3 reported statements */
  mc("3", "“I need help,” said Ben. Ben said he ___ help.", "needed", ["needed", "need", "needing"], { image: img("need-help") });
  mc("3", "“I feel dizzy,” said Mia. Mia said ___ felt dizzy.", "she", ["she", "I", "he"], { image: img("feel-dizzy") });
  mc("3", "“I am at the park,” said Leo. Leo said he ___ at the park.", "was", ["was", "is", "am"]);
  mc("3", "“I’m wearing a helmet,” said Holly. Holly said she ___ a helmet.", "was wearing", ["was wearing", "is wearing", "wear"], { image: img("wear-helmet") });
  mc("3", "“I called an ambulance,” said Mia. Mia said she ___ an ambulance.", "had called", ["had called", "calls", "has call"], { image: img("call-ambulance") });
  mc("3", "“I can help,” said Leo. Leo said he ___ help.", "could", ["could", "can", "cans"]);
  mc("3", "“I will stay,” said Mia. Mia said she ___ stay.", "would", ["would", "will", "wills"]);
  mc("3", "“I’ve hurt my leg,” said Ben. Ben said he had hurt ___ leg.", "his", ["his", "my", "her"], { image: img("hurt-leg") });
  tf("3", "“I need help,” said Ben. → Ben said I needed help.", false);
  tf("3", "“I feel sick,” said Mia. → Mia said she felt sick.", true);
  blank("3", "“I fell off my bike,” said Tom. Tom said he had ___ off his bike.", "fallen");
  blank("3", "“I am OK,” said Holly. Holly said she ___ OK.", "was");
  scramble("3", "Mia said she had called an ambulance.");
  scramble("3", "Ben said he needed help.");

  /* 4 said or told, time words */
  mc("4", "The doctor ___ Leo he needed an X-ray.", "told", ["told", "said", "says"], { image: img("doctor") });
  mc("4", "The nurse ___ the X-ray was ready.", "said", ["said", "told", "tell"], { image: img("nurse") });
  mc("4", "Mom ___ me that she was proud.", "told", ["told", "said", "say"]);
  mc("4", "“tomorrow” in a reported sentence becomes ___.", "the next day", ["the next day", "the day before", "that day"]);
  mc("4", "“yesterday” in a reported sentence becomes ___.", "the day before", ["the day before", "the next day", "today"]);
  mc("4", "“today” in a reported sentence becomes ___.", "that day", ["that day", "the next day", "tomorrow"]);
  mc("4", "“Wait here,” said the nurse. She told Leo to wait ___.", "there", ["there", "here", "this"]);
  mc("4", "What does Leo use to walk?", "crutches", ["crutches", "a wheelchair", "an X-ray"], { image: img("crutches") });
  tf("4", "“The doctor told that Leo needed an X-ray.” This sentence is right.", false);
  tf("4", "Leo went to the hospital in an ambulance.", true, { image: img("hospital") });
  blank("4", "“You can go home tomorrow.” The doctor told Leo he could go home the ___ day.", "next");
  blank("4", "The doctor ___ me to rest. (said / told)", "told");
  scramble("4", "The doctor told Leo he needed an X-ray.");

  /* 5 reading (asked only after the text is read) */
  const R5 = reading.parts.map((p) => p.en).join(" ");
  mc("5", "What time does Sam’s shift start?", "at seven o’clock", ["at seven o’clock", "at nine o’clock", "at six o’clock"], { passage: reading.parts[0].en });
  mc("5", "What does Sam do first?", "He checks the fire engine.", ["He checks the fire engine.", "He writes a report.", "He eats lunch."], { passage: R5 });
  mc("5", "What do the firefighters do at nine o’clock?", "They train.", ["They train.", "They go home.", "They put out a fire."], { passage: reading.parts[1].en });
  mc("5", "When does the alarm ring?", "at lunchtime", ["at lunchtime", "in the morning", "at night"], { passage: reading.parts[2].en });
  mc("5", "Where is the smoke coming from?", "a kitchen window", ["a kitchen window", "a school", "a car"], { passage: reading.parts[3].en });
  mc("5", "What do they put out the fire with?", "the hose", ["the hose", "the ladder", "the alarm"], { image: img("hose") });
  mc("5", "What does Sam do at the end of the day?", "He goes back to the fire station.", ["He goes back to the fire station.", "He checks the fire engine.", "He climbs ladders."], { passage: R5 });
  mc("5", "Which word comes first in a story?", "First", ["First", "Finally", "After that"]);
  tf("5", "Firefighters have to be fast and strong.", true, { passage: reading.parts[1].en });
  tf("5", "The family’s cat is hurt.", false, { passage: reading.parts[3].en });
  tf("5", "Sam is tired but happy at the end of the day.", true, { passage: reading.parts[4].en });
  mc("5", "What is this?", "a ladder", ["a ladder", "a hose", "a uniform"], { image: img("ladder") });
  blank("5", "My shift starts ___ seven o’clock.", "at");
  scramble("5", "Finally, we go back to the fire station.");

  /* 6 emergency call (asked only after the call is played) */
  const CALL = listening.script.map(([who, en]) => `${who}: ${en}`).join(" ");
  mc("6", "Which service does Holly need?", "an ambulance", ["an ambulance", "the fire service", "the police"], { passage: CALL });
  mc("6", "Where is Holly?", "at 14 River Road", ["at 14 River Road", "at 40 River Road", "at the hospital"], { passage: CALL });
  mc("6", "What happened?", "A boy fell off his bike.", ["A boy fell off his bike.", "There was a fire.", "A cat was in a tree."], { passage: CALL });
  mc("6", "What has the boy hurt?", "his leg", ["his leg", "his arm", "his head"], { passage: CALL });
  mc("6", "Who answers emergency calls?", "an operator", ["an operator", "a patient", "a reporter"], { image: img("operator") });
  mc("6", "There’s a fire! Which service do you need?", "the fire service", ["the fire service", "a doctor", "a newspaper"], { image: img("fire-service") });
  mc("6", "Someone is in danger. Call ___.", "the police", ["the police", "a reporter", "a patient"], { image: img("police") });
  mc("6", "“Where are you?” — “I’m ___ 14 River Road.”", "at", ["at", "on", "of"]);
  mc("6", "“There’s ___ an accident.”", "been", ["been", "be", "being"]);
  tf("6", "Your address is where you live.", true, { image: img("address") });
  tf("6", "An injured person is not hurt.", false);
  tf("6", "The operator tells Holly to move the boy.", false, { passage: CALL });
  blank("6", "Holly said there had been an ___. (tai nạn)", "accident");
  scramble("6", "Which service do you need?");

  /* 7 news report */
  const NEWS = writing.parts.map((p) => p.en).join(" ");
  mc("7", "Which is a headline?", "Basketball star saves family", ["Basketball star saves family", "Last Saturday evening, Jake saved a family.", "Nobody was hurt."]);
  mc("7", "Who saved the family?", "Jake Turner", ["Jake Turner", "Mrs. Grant", "a firefighter"], { passage: NEWS });
  mc("7", "Where was the fire?", "on Oak Street", ["on Oak Street", "on River Road", "at the stadium"], { passage: NEWS });
  mc("7", "When did it happen?", "last Saturday evening", ["last Saturday evening", "yesterday morning", "last Monday"], { passage: NEWS });
  mc("7", "“He’s a real hero,” said Mrs. Grant. This is a ___.", "quotation", ["quotation", "headline", "reporter"], { image: img("quotation") });
  mc("7", "Who writes news reports?", "a reporter", ["a reporter", "a patient", "an operator"], { image: img("reporter") });
  mc("7", "Headlines use the ___.", "present", ["present", "future", "question form"]);
  mc("7", "“I was scared,” said Mrs. Grant. → Mrs. Grant said she ___ scared.", "had been", ["had been", "is", "has be"]);
  tf("7", "The first sentence of a news report gives the main facts.", true);
  tf("7", "Somebody was hurt in the fire.", false, { passage: NEWS });
  tf("7", "Jake called the fire service.", true, { passage: NEWS });
  blank("7", "“I just did what anyone would do,” Jake ___. (nói)", "said");
  scramble("7", "Girl finds lost dog");

  /* 8 review and song */
  mc("8", "Someone is hurt. What do you do first?", "Stay calm and call for help.", ["Stay calm and call for help.", "Run away.", "Go home and watch TV."], { image: img("call-help") });
  mc("8", "Tell a ___ when you see danger.", "grown-up", ["grown-up", "headline", "hose"], { image: img("grown-up") });
  mc("8", "“I’m safe,” said Mia. Mia said she ___ safe.", "was", ["was", "is", "be"], { image: img("safe") });
  mc("8", "Ben ___ his mom he was safe.", "told", ["told", "said", "says"]);
  mc("8", "“I’ll call you tomorrow.” → She said she would call me ___.", "the next day", ["the next day", "tomorrow", "yesterday"]);
  mc("8", "“We’re safe now.” → They said they were safe ___.", "then", ["then", "now", "here"]);
  mc("8", "The opposite of safe is ___.", "in danger", ["in danger", "calm", "happy"], { image: img("danger") });
  mc("8", "What’s the name of the song on page 75?", "Whenever you’re in danger", ["Whenever you’re in danger", "Call an ambulance", "A day in the life"]);
  tf("8", "You should learn the emergency number.", true, { image: img("emergency-number") });
  tf("8", "You should move an injured person.", false);
  blank("8", "Stay ___ and speak slowly. (bình tĩnh)", "calm");
  blank("8", "“I called for help,” said Ben. Ben said he had ___ for help.", "called");
  scramble("8", "Ben told his mom he was safe.");

  /* mixed */
  mc("mix", "“I need a bandage,” said Leo. Leo said he ___ a bandage.", "needed", ["needed", "need", "needs"]);
  mc("mix", "The nurse ___ me to sit down.", "told", ["told", "said", "say"]);
  mc("mix", "Put the bandage ___ the cut.", "on", ["on", "off", "away"]);
  tf("mix", "An ambulance takes injured people to the hospital.", true, { image: img("ambulance") });
  scramble("mix", "Holly said she was wearing a helmet.");

  window.PEA_UNIT = {
    meta: { id: "ff5-unit7-firefly-dispatch", title: "Firefly Dispatch", titleWords: ["Firefly", "Dispatch"], course: "Family and Friends 5, Unit 7" },
    design: {
      concept: "Firefly Dispatch: the night desk of a hillside town’s emergency call centre, where fireflies carry every message; the glowing town at night fills the screen, then the dispatcher’s dark desk slides up over it",
      navigation: "a switchboard of call keys 1–8 below the top bar: each key holds a glass jar that fills with one firefly per word tried, and its lamp glows as soon as the jar is full; then switches for the patrol, the call log and the staff break",
      signature: "the message relay: a quote travels down a string of fireflies and changes at each hop (the quote marks go, I becomes he, need becomes needed) until it reaches the dispatcher as reported speech; the night shift lights one window of the dark town per answered call",
      fonts: ["Oswald", "Lexend"],
      palette: ["#0d2a3f", "#f2e85c", "#9e2a2b", "#ffb547", "#2f5fb0", "#eef3f6"],
      motifs: ["firefly glow dots", "call cards on a clipboard", "case-number stamps", "radio screen", "night hillside town"],
    },
    theme: {
      colors: { deep: "#0d2a3f", accent1: "#f2e85c", accent2: "#9e2a2b", accent3: "#ffb547", accent4: "#2f5fb0", paper: "#eef3f6", ink: "#0f2233", night: "#071827", glow: "#fbf6b0" },
    },
    hero: { image: img("hero"), alt: "A small hillside town at night; fireflies carry glowing notes from windows to a bright emergency call centre",
      line: "Answer the calls, help the patients and pass on every message.", lineVi: "Trả lời cuộc gọi, giúp bệnh nhân và chuyển lại mọi lời nhắn.",
      start: "Start the night shift", focus: "50% 55%" },
    lessons,
    final: {
      intro: "Night shift: answer one call for each window in the dark town. Every right answer sends a firefly with help.",
      introVi: "Ca trực đêm: trả lời mỗi cuộc gọi để thắp sáng một ô cửa sổ trong thị trấn. Mỗi câu đúng là một chú đom đóm mang sự giúp đỡ đến.",
      stop: img("night-town"),
      summary: [
        { lesson: "The mystery skateboarder", lessonVi: "Người trượt ván bí ẩn", cue: "Are you OK?", cueVi: "Bạn có sao không?", reply: "I’ve hurt my arm. Call an ambulance!", replyVi: "Mình bị đau tay. Gọi xe cứu thương đi!" },
        { lesson: "The first aid kit", lessonVi: "Hộp sơ cứu", cue: "Put on the bandage.", cueVi: "Băng băng gạc vào.", reply: "Put it on. Take it off.", replyVi: "Đeo nó vào. Tháo nó ra.", key: "it goes in the middle", keyVi: "it đứng giữa" },
        { lesson: "Pass on the message", lessonVi: "Chuyển lời nhắn", cue: "“I need help,” said Ben.", cueVi: "Ben nói: “Mình cần giúp đỡ.”", reply: "Ben said he needed help.", replyVi: "Ben nói rằng cậu ấy cần giúp đỡ.", key: "I → he, need → needed", keyVi: "Đổi người, lùi thì" },
        { lesson: "Said or told?", lessonVi: "Said hay told?", cue: "“You can go home tomorrow.”", cueVi: "“Cháu có thể về nhà vào ngày mai.”", reply: "The doctor told Leo he could go home the next day.", replyVi: "Bác sĩ bảo Leo cậu ấy có thể về nhà vào ngày hôm sau.", key: "told + person", keyVi: "told + người nghe" },
        { lesson: "A firefighter’s day", lessonVi: "Một ngày của lính cứu hỏa", cue: "First, Sam checks the fire engine.", cueVi: "Đầu tiên, Sam kiểm tra xe cứu hỏa.", reply: "Finally, he goes back to the fire station.", replyVi: "Cuối cùng, anh ấy trở về trạm cứu hỏa." },
        { lesson: "Emergency call", lessonVi: "Cuộc gọi khẩn cấp", cue: "Which service do you need?", cueVi: "Bạn cần dịch vụ nào?", reply: "Ambulance, please. I’m at 14 River Road.", replyVi: "Xe cứu thương ạ. Cháu ở số 14 đường River." },
        { lesson: "Hot off the press", lessonVi: "Tin nóng hổi", cue: "Basketball star saves family", cueVi: "Ngôi sao bóng rổ cứu một gia đình", reply: "“He’s a real hero,” said Mrs. Grant.", replyVi: "“Anh ấy là một người hùng thực sự,” bà Grant nói." },
        { lesson: "Whenever you’re in danger", lessonVi: "Bất cứ khi nào gặp nguy hiểm", cue: "Stay calm and call for help.", cueVi: "Giữ bình tĩnh và gọi người giúp.", reply: "Ben told his mom he was safe.", replyVi: "Ben bảo mẹ rằng cậu ấy đã an toàn." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "dark",
      items: [
        { word: "a bandage", vi: "băng gạc", image: img("bandage") }, { word: "a sling", vi: "dây đeo đỡ tay", image: img("sling") },
        { word: "a first aid kit", vi: "hộp sơ cứu", image: img("first-aid-kit") }, { word: "a doctor", vi: "bác sĩ", image: img("doctor") },
        { word: "crutches", vi: "nạng", image: img("crutches") }, { word: "a fire engine", vi: "xe cứu hỏa", image: img("fire-engine") },
        { word: "a ladder", vi: "cái thang", image: img("ladder") }, { word: "an ambulance", vi: "xe cứu thương", image: img("ambulance") },
        { word: "a reporter", vi: "phóng viên", image: img("reporter") }, { word: "a hero", vi: "người hùng", image: img("hero-jake") },
      ],
      board: "{n} of {total} windows lit", boardVi: "Đã thắp sáng {n}/{total} ô cửa",
      got: "Call answered! Help is coming: {word}.", gotVi: "Đã trả lời cuộc gọi! Sự giúp đỡ đang đến: {vi}.",
      all: "Every window is lit. The whole town is safe tonight!", allVi: "Mọi ô cửa đều sáng. Cả thị trấn an toàn đêm nay!",
      some: "Some windows are still dark. Answer more calls!", someVi: "Vẫn còn ô cửa tối. Trả lời thêm cuộc gọi nhé!",
      again: "Start a new night shift", againVi: "Bắt đầu ca trực mới",
      how: "Answer the call. A right answer lights a window.", howVi: "Trả lời cuộc gọi. Mỗi câu đúng thắp sáng một ô cửa.",
      finish: "End the shift", cheerAll: "Message received! The town is safe.", cheerSome: "Good work, dispatcher!",
    },
    questions: Q,
  };
})();
