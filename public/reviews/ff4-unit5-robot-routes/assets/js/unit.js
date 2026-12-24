/* Robot Routes, Family and Friends 4 (Cali Book 4) Unit 5 “Go back to the traffic lights” (Student Book pages 40–45).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/routes.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   The words, grammar and exercises follow the book. The story, the phonics text, the reading text and the chant are
   written for this page in our own words (the same plot and target language as the book), not copied from it. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one street sign: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#4a2318", accent1: "#ffcc33", accent2: "#1c6fb0", accent3: "#9ad0f5", accent4: "#2e7d32", paper: "#f7f1e6", ink: "#1f1410", road: "#3c3f45" };

  const story = {
    title: "Go back to the traffic lights", titleVi: "Quay lại chỗ đèn giao thông", right: ["Max", "Holly"],
    panels: [
      { image: img("story-1"), alt: "Mom, Max and Holly stop on a street next to a gas station; Mom looks around, puzzled", lines: [
        ["Mom", "Where’s the movie theater? I can’t see it. Are we lost?", "Rạp chiếu phim ở đâu nhỉ? Mẹ không thấy. Chúng ta bị lạc à?"],
        ["Max", "I think so. I thought it was near the gas station.", "Con nghĩ vậy. Con tưởng nó ở gần trạm xăng."]] },
      { image: img("story-2"), alt: "Mom opens a big map; Max points at it and looks sorry", lines: [
        ["Mom", "No, it’s near the train station! Let’s read the map.", "Không, nó ở gần ga tàu! Mình xem bản đồ nào."],
        ["Max", "Here it is, next to the train station. Oh no! Sorry, Mom.", "Nó đây rồi, cạnh ga tàu. Ôi không! Con xin lỗi mẹ."]] },
      { image: img("story-3"), alt: "Mom points back down the street at the traffic lights", lines: [
        ["Mom", "We have to go back to the traffic lights.", "Chúng ta phải quay lại chỗ đèn giao thông."],
        ["Mom", "Then we turn right.", "Rồi chúng ta rẽ phải."]] },
      { image: img("story-4"), alt: "Holly looks at her watch with a worried face; Mom starts to walk fast", lines: [
        ["Holly", "But the movie starts in five minutes. We’re going to be late!", "Nhưng năm phút nữa phim bắt đầu rồi. Chúng ta sẽ trễ mất!"],
        ["Mom", "Come on! We have to hurry!", "Nhanh lên nào! Chúng ta phải khẩn trương!"]] },
      { image: img("story-5"), alt: "A small car stops at a traffic circle; Uncle Tom waves from the window", lines: [
        ["Uncle Tom", "Hello! Are you going to the movie theater? Get in. We can take you!", "Chào cả nhà! Mọi người đi xem phim à? Lên xe đi. Chú chở cho!"]] },
      { image: img("story-6"), alt: "The family gets out of the car in front of the movie theater, smiling", lines: [
        ["Max", "Thank you, Uncle Tom! We got lost.", "Cảm ơn chú Tom! Cả nhà bị lạc ạ."],
        ["Holly", "And now we won’t be late!", "Và giờ thì chúng con sẽ không bị trễ!"]] },
    ],
  };

  /* the builder for have to / has to: every person × every job */
  const WHO = [["I", "Tôi", "have to"], ["We", "Chúng tôi", "have to"], ["They", "Họ", "have to"], ["He", "Cậu ấy", "has to"], ["She", "Cô ấy", "has to"]];
  const JOBS = [["hurry", "khẩn trương", "hurry"], ["read the map", "xem bản đồ", "read-a-map"], ["wait", "chờ", "wait"], ["stop", "dừng lại", "stop"]];
  const haveRows = [];
  WHO.forEach(([who, whoVi, have], i) => JOBS.forEach(([job, jobVi, pic], j) => haveRows.push({
    pick: [i, j], q: `[who:${who}] [be:${have}] [key:${job}].`, qVi: `${whoVi} phải ${jobVi}.`, image: img(pic), tag: have,
  })));

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 40) ---------- */
    {
      id: "1", title: "Lost in town", titleVi: "Lạc đường trong thành phố", sub: "Ten street words, and a family on the way to the movies", subVi: "Mười từ về đường phố, và một gia đình đi xem phim",
      stop: img("traffic-lights"), page: 40, cols: 5,
      words: [
        w("read a map", "xem bản đồ", "read-a-map", "Let’s read the map.", "Mình xem bản đồ nào.", { tag: "do" }),
        w("turn left", "rẽ trái", "turn-left", "Turn left at the gas station.", "Rẽ trái ở trạm xăng.", { tag: "way" }),
        w("go back", "quay lại", "go-back", "We have to go back.", "Chúng ta phải quay lại.", { tag: "way" }),
        w("traffic lights", "đèn giao thông", "traffic-lights", "Stop at the traffic lights.", "Dừng lại ở đèn giao thông.", { tag: "place" }),
        w("hurry", "khẩn trương, nhanh lên", "hurry", "Come on! We have to hurry!", "Nhanh lên! Chúng ta phải khẩn trương!", { tag: "do" }),
        w("traffic circle", "vòng xoay", "traffic-circle", "Turn right at the traffic circle.", "Rẽ phải ở vòng xoay.", { tag: "place" }),
        w("get lost", "bị lạc", "get-lost", "We got lost in town.", "Chúng tôi bị lạc trong thành phố.", { tag: "do" }),
        w("turn right", "rẽ phải", "turn-right", "Then we turn right.", "Rồi chúng ta rẽ phải.", { tag: "way" }),
        w("go straight", "đi thẳng", "go-straight", "Go straight at the traffic lights.", "Đi thẳng ở đèn giao thông.", { tag: "way" }),
        w("gas station", "trạm xăng", "gas-station", "The car is at the gas station.", "Chiếc xe ở trạm xăng.", { tag: "place" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Lost? · Lạc à?", title: "Ask if you are lost", titleVi: "Hỏi xem có bị lạc không", formula: "Are + we + lost? → I think so.",
          arrows: [["We are lost.", "Are we lost?", "Đưa Are lên đầu → thành câu hỏi."], ["Are we lost?", "I think so.", "Trả lời: Mình nghĩ vậy."]],
          en: "Ask Are we lost? when you can’t find the way.", vi: "Hỏi Are we lost? khi không tìm thấy đường.", image: img("story-1"),
          examples: [["Are we lost?", "Chúng ta bị lạc à?"], ["I think so.", "Mình nghĩ vậy."]] },
        { step: "Step 2 · The way · Đường đi", title: "Say the way to go", titleVi: "Nói đường đi", formula: "We have to + go back + to the place",
          arrows: [["go back", "go back to the traffic lights", "Thêm to + nơi chốn: quay lại đâu."], ["We go back.", "Then we turn right.", "Then = rồi sau đó (bước tiếp theo)."]],
          en: "Say each step of the way.", vi: "Nói từng bước của đường đi.", image: img("story-3"),
          examples: [["We have to go back to the traffic lights.", "Chúng ta phải quay lại chỗ đèn giao thông."], ["Then we turn right.", "Rồi chúng ta rẽ phải."]] },
        { step: "Step 3 · Late! · Trễ!", title: "Say you might be late", titleVi: "Nói sắp bị trễ", formula: "We’re going to + be late!",
          arrows: [["We are going to", "We’re going to", "We are viết gọn thành We’re."], ["be late", "We’re going to be late!", "going to + be late: sắp bị trễ."]],
          en: "Use going to for what will happen soon.", vi: "Dùng going to cho việc sắp xảy ra.", image: img("story-4"),
          examples: [["The movie starts in five minutes.", "Năm phút nữa phim bắt đầu."], ["We’re going to be late!", "Chúng ta sẽ trễ mất!"]] },
        { step: "Step 4 · Help · Giúp đỡ", title: "Offer help, say thank you", titleVi: "Đề nghị giúp, nói cảm ơn", formula: "We can + take you! → Thank you!",
          arrows: [["take", "We can take you!", "can + take: chú có thể chở cháu."], ["We get lost.", "We got lost.", "Kể chuyện đã qua: get → got."]],
          en: "Offer help with We can …", vi: "Đề nghị giúp bằng We can …", image: img("story-5"),
          examples: [["We can take you!", "Chú chở cho!"], ["Thank you! We got lost.", "Cảm ơn ạ! Cả nhà bị lạc."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Lost?", build: [["[be:Are]", "có phải"], ["[who:we]", "chúng ta"], ["[key:lost]?", "bị lạc"]], vi: "Chúng ta bị lạc à?" },
        { step: 1, image: img("get-lost"), top: "The answer", line: "[who:I] [be:think] [key:so].", vi: "Mình nghĩ vậy." },
        { step: 2, image: img("story-3"), top: "Go back", build: [["[who:We]", "chúng ta"], ["[be:have to]", "phải"], ["[key:go back]", "quay lại"], ["[plain:to the traffic lights].", "chỗ đèn giao thông"]], vi: "Chúng ta phải quay lại chỗ đèn giao thông." },
        { step: 2, image: img("turn-right"), top: "Then …", line: "[plain:Then] [who:we] [key:turn right].", vi: "Rồi chúng ta rẽ phải." },
        { step: 3, image: img("story-4"), top: "Late!", build: [["[who:We|be:’re going to]", "chúng ta sẽ"], ["[key:be late]!", "bị trễ"]], vi: "Chúng ta sẽ trễ mất!" },
        { step: 3, pair: ["We’re", "We are"], vi: "We’re là cách viết ngắn của We are", say: "We’re. We are." },
        { step: 4, image: img("story-5"), top: "A lift", line: "[who:We] [be:can] [key:take] [plain:you]!", vi: "Chú chở cho!" },
        { step: 4, image: img("story-6"), top: "Thank you!", line: "[plain:Thank you!] [who:We] [key:got lost].", vi: "Cảm ơn ạ! Cả nhà bị lạc." },
        { step: 2, image: img("traffic-lights"), ask: { q: "[ask:Where] [be:do] [who:we] [key:have to] [plain:go]?", a: "[plain:Back to the] [key:traffic lights]." }, vi: "Chúng ta phải đi đâu?", aVi: "Quay lại chỗ đèn giao thông." },
        { step: 3, image: img("story-4"), ask: { q: "[ask:When] [be:does] [who:the movie] [key:start]?", a: "[plain:In] [key:five minutes]." }, vi: "Khi nào phim bắt đầu?", aVi: "Năm phút nữa." },
      ] },
      story,
      oops: { wrong: "We have to go back the traffic lights.", right: "We have to go back to the traffic lights.", tip: "go back to + the place", tipVi: "go back to + nơi chốn (đừng quên to)." },
    },

    /* ---------- Lesson 2 · Grammar 1: have to, giving directions (page 41) ---------- */
    {
      id: "2", title: "Have to, turn left", titleVi: "Phải làm gì, rẽ trái", sub: "Say what you have to do, then give directions", subVi: "Nói việc phải làm, rồi chỉ đường",
      stop: img("route-park"), page: 41, cols: 4,
      words: [
        w("wait", "chờ, đợi", "wait", "I’m early. I have to wait.", "Mình đến sớm. Mình phải chờ.", { tag: "do" }),
        w("stop", "dừng lại", "stop", "The light is red. He has to stop.", "Đèn đỏ. Anh ấy phải dừng lại.", { tag: "do" }),
        w("bridge", "cây cầu", "bridge", "Go over the bridge.", "Đi qua cây cầu.", { tag: "place" }),
        w("in front of", "phía trước", "in-front-of", "The park is in front of the bus station.", "Công viên ở phía trước bến xe buýt.", { tag: "way" }),
        w("bus station", "bến xe buýt", "bus-station", "The bus station is behind the park.", "Bến xe buýt ở sau công viên.", { tag: "place" }),
        w("park", "công viên", "park", "Go straight to the park.", "Đi thẳng đến công viên.", { tag: "place" }),
        w("movie theater", "rạp chiếu phim", "movie-theater", "The movie theater is next to the train station.", "Rạp chiếu phim ở cạnh ga tàu.", { tag: "place" }),
        w("train station", "ga tàu", "train-station", "It’s near the train station.", "Nó ở gần ga tàu.", { tag: "place" }),
      ],
      grammar: { title: "Have to and directions", titleVi: "Have to và chỉ đường", steps: [
        { step: "Step 1 · Have to · Phải", title: "Say what is necessary", titleVi: "Nói việc cần phải làm", formula: "I / we / they + have to + verb",
          arrows: [["We hurry.", "We have to hurry.", "Việc cần thiết → thêm have to trước động từ."], ["have to + hurried", "have to + hurry", "Sau have to dùng động từ nguyên mẫu."]],
          en: "Use have to when something is necessary.", vi: "Dùng have to khi việc gì đó là cần thiết, bắt buộc.", images: [img("hurry"), img("read-a-map")],
          examples: [["We’re late! We have to hurry.", "Chúng ta trễ rồi! Chúng ta phải khẩn trương."], ["They’re lost. They have to read the map.", "Họ bị lạc. Họ phải xem bản đồ."]] },
        { step: "Step 2 · Has to · Một người", title: "He and she: has to", titleVi: "He, she: dùng has to", formula: "he / she + has to + verb",
          arrows: [["I have to", "he has to", "Một người (he, she, it) → have đổi thành has."], ["He has to stop.", "She has to wait.", "Sau has to vẫn là động từ nguyên mẫu."]],
          en: "With he and she, say has to.", vi: "Với he, she dùng has to.", images: [img("stop"), img("wait")],
          examples: [["The traffic light is red. He has to stop.", "Đèn giao thông đỏ. Anh ấy phải dừng lại."], ["She’s at the theater early. She has to wait.", "Cô ấy đến rạp sớm. Cô ấy phải chờ."]] },
        { step: "Step 3 · Had to · Quá khứ", title: "In the past: had to", titleVi: "Trong quá khứ: had to", formula: "person + had to + verb",
          arrows: [["have to / has to", "had to", "Chuyện đã qua → dùng had to cho mọi người."], ["We got lost.", "We had to go with Uncle Tom.", "Bị lạc → đã phải đi cùng chú Tom."]],
          en: "For the past, use had to.", vi: "Chuyện đã xảy ra thì dùng had to.", image: img("story-5"),
          examples: [["They had to hurry.", "Họ đã phải khẩn trương."], ["We got lost, so we had to go with Uncle Tom.", "Chúng tôi bị lạc nên đã phải đi cùng chú Tom."]] },
        { step: "Step 4 · Directions · Chỉ đường", title: "Give directions", titleVi: "Chỉ đường", formula: "Turn / Go + left, right, straight + at the place",
          arrows: [["You turn left.", "Turn left.", "Chỉ đường: bỏ You, bắt đầu bằng động từ."], ["Go straight.", "Go straight at the traffic lights.", "Thêm at + nơi chốn: ở đâu."], ["the bridge", "Go over the bridge.", "over = đi qua bên trên."]],
          en: "Start directions with the verb: Turn, Go.", vi: "Câu chỉ đường bắt đầu bằng động từ: Turn, Go.", image: img("route-park"),
          examples: [["Turn left.", "Rẽ trái."], ["Go straight at the traffic lights.", "Đi thẳng ở đèn giao thông."], ["The park is in front of the bus station.", "Công viên ở phía trước bến xe buýt."]] },
      ], slides: [
        { step: 1, image: img("hurry"), top: "It’s necessary", build: [["[who:We]", "chúng ta"], ["[be:have to]", "phải"], ["[key:hurry].", "khẩn trương"]], vi: "Chúng ta phải khẩn trương." },
        { step: 1, image: img("read-a-map"), top: "Lost?", line: "[who:They] [be:have to] [key:read the map].", vi: "Họ phải xem bản đồ." },
        { step: 1, bad: "We have to hurried.", line: "[who:We] [be:have to] [key:hurry].", vi: "Sau have to là động từ nguyên mẫu." },
        { step: 2, image: img("stop"), top: "One person", build: [["[who:He]", "anh ấy"], ["[be:has to]", "phải"], ["[key:stop].", "dừng lại"]], vi: "Anh ấy phải dừng lại." },
        { step: 2, pair: ["I have to", "he has to"], vi: "he, she → has to", say: "I have to. He has to." },
        { step: 2, image: img("wait"), top: "Too early", line: "[who:She] [be:has to] [key:wait].", vi: "Cô ấy phải chờ." },
        { step: 3, image: img("story-5"), top: "Yesterday", build: [["[who:We]", "chúng tôi"], ["[be:had to]", "đã phải"], ["[key:go]", "đi"], ["[plain:with Uncle Tom].", "cùng chú Tom"]], vi: "Chúng tôi đã phải đi cùng chú Tom." },
        { step: 3, pair: ["have to", "had to"], vi: "Quá khứ: have to → had to", say: "have to. had to." },
        { step: 4, image: img("turn-left"), top: "Directions", build: [["[key:Turn left]", "rẽ trái"], ["[plain:at the traffic lights].", "ở đèn giao thông"]], vi: "Rẽ trái ở đèn giao thông." },
        { step: 4, image: img("bridge"), top: "Over", line: "[key:Go] [plain:over the bridge].", vi: "Đi qua cây cầu." },
        { step: 4, image: img("in-front-of"), top: "Where is it?", line: "[who:The park] [be:is] [key:in front of] [plain:the bus station].", vi: "Công viên ở phía trước bến xe buýt." },
        { step: 2, image: img("stop"), ask: { q: "[ask:What] [be:does] [who:he] [key:have to] [plain:do]?", a: "[who:He] [be:has to] [key:stop]." }, vi: "Đèn đỏ. Anh ấy phải làm gì?", aVi: "Anh ấy phải dừng lại." },
        { step: 4, image: img("route-park"), ask: { q: "[ask:Where] [be:is] [who:the park]?", a: "[key:In front of] [plain:the bus station]." }, vi: "Công viên ở đâu?", aVi: "Ở phía trước bến xe buýt." },
      ] },
      builder: {
        how: "Pick a person and a job. Tap the sentence to hear it.", howVi: "Chọn một người và một việc. Chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: WHO.map(([label]) => ({ label })) },
          { label: "What do they have to do?", labelVi: "Họ phải làm gì?", options: JOBS.map(([label, , pic]) => ({ label, image: img(pic) })) },
        ],
        rows: haveRows,
        legend: [["who", "who"], ["be", "have to / has to"], ["key", "the job"]],
      },
      drive: {
        title: "Steer Bolt", titleVi: "Lái chú rô-bốt Bolt",
        how: "Give Bolt directions, one at a time. Get to the place on the card.", howVi: "Chỉ đường cho Bolt từng bước một. Hãy đến đúng nơi trên thẻ.",
        cols: 5, rows: 4, start: { x: 0, y: 3, dir: "N" },
        places: [
          { name: "movie theater", vi: "rạp chiếu phim", x: 4, y: 0, image: img("movie-theater") },
          { name: "gas station", vi: "trạm xăng", x: 4, y: 3, image: img("gas-station") },
          { name: "park", vi: "công viên", x: 1, y: 0, image: img("park") },
          { name: "train station", vi: "ga tàu", x: 2, y: 2, image: img("train-station") },
          { name: "bus station", vi: "bến xe buýt", x: 0, y: 1, image: img("bus-station") },
        ],
        lights: [{ x: 2, y: 3 }, { x: 2, y: 0 }],
        missions: ["park", "movie theater", "gas station", "train station"],
      },
      oops: { wrong: "He have to stop.", right: "He has to stop.", tip: "he / she → has to", tipVi: "Chủ ngữ he, she → dùng has to." },
    },

    /* ---------- Lesson 3 · Grammar 2 and song: why / because (page 42) ---------- */
    {
      id: "3", title: "Why? Because …", titleVi: "Tại sao? Bởi vì …", sub: "Ask why, answer with because, then say the chant", subVi: "Hỏi tại sao, trả lời bằng because, rồi đọc bài vè",
      stop: img("map-upside-down"), page: 42, cols: 3,
      words: [
        w("late", "trễ, muộn", "late", "Why were they late? Because they got lost.", "Tại sao họ trễ? Vì họ bị lạc.", { tag: "feel" }),
        w("get wet", "bị ướt", "get-wet", "Why did he get wet? Because he forgot his umbrella.", "Tại sao cậu ấy bị ướt? Vì cậu ấy quên ô.", { tag: "do" }),
        w("forget the umbrella", "quên cây dù (ô)", "umbrella", "She forgot her umbrella.", "Cô ấy quên cây dù.", { tag: "do" }),
        w("couldn’t read the map", "không đọc được bản đồ", "cant-read-map", "They got lost because they couldn’t read the map.", "Họ bị lạc vì không đọc được bản đồ.", { tag: "do", say: "couldn't read the map" }),
        w("the square", "quảng trường", "square", "They’re standing in the middle of the square.", "Họ đang đứng giữa quảng trường.", { tag: "place" }),
        w("upside down", "lộn ngược", "map-upside-down", "He’s holding the map upside down!", "Cậu ấy cầm bản đồ lộn ngược!", { tag: "way" }),
      ],
      grammar: { title: "Why and because", titleVi: "Why và because", steps: [
        { step: "Step 1 · Why? · Tại sao?", title: "Ask with why", titleVi: "Hỏi bằng why", formula: "Why + are / is + person + …?",
          arrows: [["We are lost.", "Are we lost?", "Câu hỏi: đưa are lên trước."], ["Are we lost?", "Why are we lost?", "Muốn hỏi lý do → thêm Why ở đầu."]],
          en: "Use why to ask for a reason.", vi: "Dùng why để hỏi lý do.", image: img("story-1"),
          examples: [["Why are we at this gas station?", "Tại sao chúng ta lại ở trạm xăng này?"], ["Why are we lost?", "Tại sao chúng ta bị lạc?"]] },
        { step: "Step 2 · Because · Bởi vì", title: "Answer with because", titleVi: "Trả lời bằng because", formula: "Why …? → Because + person + …",
          arrows: [["Why are we lost?", "Because we didn’t read the map.", "Trả lời lý do → bắt đầu bằng Because."], ["Because we lost.", "Because we’re lost.", "Sau because vẫn cần một câu đủ (có động từ)."]],
          en: "Use because for the answer.", vi: "Dùng because để trả lời lý do.", image: img("read-a-map"),
          examples: [["Because we’re lost.", "Vì chúng ta bị lạc."], ["Because we didn’t read the map carefully.", "Vì chúng ta không xem bản đồ kỹ."]] },
        { step: "Step 3 · The past · Quá khứ", title: "Why in the past", titleVi: "Why trong quá khứ", formula: "Why + were / did + person + …?",
          arrows: [["Why are they late?", "Why were they late?", "Quá khứ: are → were."], ["They got lost.", "Why did they get lost?", "Hỏi quá khứ với động từ thường: did + động từ nguyên mẫu."]],
          en: "For the past, use were or did.", vi: "Chuyện đã qua thì dùng were hoặc did.", image: img("late"),
          examples: [["Why were they late? Because they got lost.", "Tại sao họ trễ? Vì họ bị lạc."], ["Why did they get lost? Because they couldn’t read the map.", "Tại sao họ bị lạc? Vì họ không đọc được bản đồ."]] },
        { step: "Step 4 · Join · Nối câu", title: "One sentence with because", titleVi: "Nối thành một câu bằng because", formula: "what happened + because + the reason",
          arrows: [["They were late. They got lost.", "They were late because they got lost.", "Nối hai câu: chuyện xảy ra + because + lý do."], ["He got wet.", "He got wet because he forgot his umbrella.", "Lý do đứng sau because."]],
          en: "Join what happened and why with because.", vi: "Nối việc xảy ra với lý do bằng because.", images: [img("late"), img("get-wet")],
          examples: [["The woman and her son were late because they got lost.", "Người phụ nữ và con trai bị trễ vì họ bị lạc."], ["He got wet because he forgot his umbrella.", "Cậu ấy bị ướt vì quên ô."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "A reason?", build: [["[ask:Why]", "tại sao"], ["[be:are]", "lại"], ["[who:we]", "chúng ta"], ["[key:lost]?", "bị lạc"]], vi: "Tại sao chúng ta bị lạc?" },
        { step: 1, image: img("gas-station"), top: "Why here?", line: "[ask:Why] [be:are] [who:we] [plain:at this] [key:gas station]?", vi: "Tại sao chúng ta lại ở trạm xăng này?" },
        { step: 2, image: img("read-a-map"), top: "The reason", build: [["[ask:Because]", "bởi vì"], ["[who:we]", "chúng ta"], ["[be:didn’t]", "đã không"], ["[key:read the map].", "xem bản đồ"]], vi: "Vì chúng ta đã không xem bản đồ." },
        { step: 2, bad: "Because lost.", line: "[ask:Because] [who:we|be:’re] [key:lost].", vi: "Sau because cần một câu đủ." },
        { step: 3, image: img("late"), top: "Yesterday", line: "[ask:Why] [be:were] [who:they] [key:late]?", line2: "[ask:Because] [who:they] [be:got] [key:lost].", vi: "Tại sao họ trễ? Vì họ bị lạc." },
        { step: 3, pair: ["are", "were"], vi: "Quá khứ: are → were", say: "are. were." },
        { step: 3, image: img("cant-read-map"), top: "Why lost?", build: [["[ask:Why]", "tại sao"], ["[be:did]", "đã"], ["[who:they]", "họ"], ["[key:get lost]?", "bị lạc"]], vi: "Tại sao họ bị lạc?" },
        { step: 4, images: [img("get-wet"), img("umbrella")], top: "Join them", build: [["[who:He] [key:got wet]", "cậu ấy bị ướt"], ["[ask:because]", "vì"], ["[who:he] [be:forgot] [plain:his umbrella].", "cậu ấy quên ô"]], vi: "Cậu ấy bị ướt vì quên ô." },
        { step: 1, image: img("map-upside-down"), ask: { q: "[ask:Why] [be:are] [who:they] [key:lost]?", a: "[ask:Because] [who:they|be:’re] [key:holding the map upside down]." }, vi: "Tại sao họ bị lạc?", aVi: "Vì họ cầm bản đồ lộn ngược." },
        { step: 3, image: img("get-wet"), ask: { q: "[ask:Why] [be:did] [who:she] [key:get wet]?", a: "[ask:Because] [who:she] [be:forgot] [key:her umbrella]." }, vi: "Tại sao cô ấy bị ướt?", aVi: "Vì cô ấy quên dù." },
      ] },
      chant: {
        title: "Why is Bolt lost?", titleVi: "Tại sao Bolt bị lạc?",
        note: "Our own chant for this page, on the theme of the book’s song.", noteVi: "Bài vè viết riêng cho trang này, cùng chủ đề với bài hát trong sách.",
        lines: [
          { line: "Why is Bolt ___ in the middle of the square?", answer: "lost", image: img("square") },
          { line: "___ he can’t find the station. He thought it was there!", answer: "Because", image: img("train-station") },
          { line: "___ is Bolt lost in the middle of the town?", answer: "Why", image: img("cant-read-map") },
          { line: "Because he’s holding his ___ upside down!", answer: "map", image: img("map-upside-down") },
          { line: "Why is Bolt late? Because he turned ___, not right!", answer: "left", image: img("turn-left") },
        ],
      },
      oops: { wrong: "Why did they got lost?", right: "Why did they get lost?", tip: "did + verb (not the past form)", tipVi: "Sau did dùng động từ nguyên mẫu: get, không phải got." },
    },

    /* ---------- Lesson 4 · Phonics: s, z, iz (page 43) ---------- */
    {
      id: "4", title: "S, Z or IZ?", titleVi: "Âm s, z hay iz?", sub: "Hear the three sounds at the end of words with s", subVi: "Nghe ba cách đọc đuôi s ở cuối từ",
      stop: img("zebras"), page: 43, cols: 4,
      words: [
        w("bikes", "những chiếc xe đạp", "bikes", "They ride their bikes in the park.", "Họ đạp xe trong công viên.", { tag: "s", sound: "s" }),
        w("laughs", "cười (anh ấy cười)", "laughs", "He laughs a lot.", "Cậu ấy cười rất nhiều.", { tag: "s", sound: "s" }),
        w("walks", "đi bộ (cô ấy đi bộ)", "walks", "She walks to school.", "Cô ấy đi bộ đến trường.", { tag: "s", sound: "s" }),
        w("goats", "những con dê", "goats", "The goats are on the hill.", "Những con dê ở trên đồi.", { tag: "s", sound: "s" }),
        w("zebras", "những con ngựa vằn", "zebras", "He watches a show about zebras.", "Cậu ấy xem chương trình về ngựa vằn.", { tag: "z", sound: "z" }),
        w("plays", "chơi (cậu ấy chơi)", "plays", "He plays with his new toys.", "Cậu ấy chơi với đồ chơi mới.", { tag: "z", sound: "z" }),
        w("birds", "những con chim", "birds", "The birds are singing.", "Những chú chim đang hót.", { tag: "z", sound: "z" }),
        w("sandwiches", "những chiếc bánh mì kẹp", "sandwiches", "He eats sandwiches and cake.", "Cậu ấy ăn bánh mì kẹp và bánh ngọt.", { tag: "iz", sound: "iz" }),
        w("watches", "xem (cậu ấy xem)", "watches", "He watches a TV show.", "Cậu ấy xem một chương trình ti vi.", { tag: "iz", sound: "iz" }),
        w("foxes", "những con cáo", "foxes", "The foxes are very funny.", "Những con cáo rất buồn cười.", { tag: "iz", sound: "iz" }),
        w("boxes", "những cái hộp", "boxes", "There are three boxes.", "Có ba cái hộp.", { tag: "iz", sound: "iz" }),
        w("brushes", "chải (cô ấy chải)", "brushes", "She brushes her hair.", "Cô ấy chải tóc.", { tag: "iz", sound: "iz" }),
      ],
      grammar: { title: "Three sounds for s", titleVi: "Ba cách đọc đuôi s", steps: [
        { step: "Step 1 · /s/", title: "s says s", titleVi: "s đọc là /s/", formula: "k, p, t, f + s → /s/",
          arrows: [["bike", "bikes /s/", "Kết thúc bằng âm k → đọc /s/."], ["laugh", "laughs /s/", "Âm f → đọc /s/."], ["goat", "goats /s/", "Âm t → đọc /s/."]],
          en: "After a quiet sound, s says s.", vi: "Sau âm không rung (k, p, t, f), s đọc là /s/.", images: [img("bikes"), img("laughs"), img("goats")],
          examples: [["bikes", "những chiếc xe đạp"], ["laughs", "cười"], ["walks", "đi bộ"]] },
        { step: "Step 2 · /z/", title: "s says z", titleVi: "s đọc là /z/", formula: "voice sound + s → /z/",
          arrows: [["zebra", "zebras /z/", "Kết thúc bằng nguyên âm → đọc /z/."], ["play", "plays /z/", "Âm rung → đọc /z/."], ["bird", "birds /z/", "Âm d → đọc /z/."]],
          en: "After a vowel or a voiced sound, s says z.", vi: "Sau nguyên âm hoặc âm rung (b, d, g, l, m, n…), s đọc là /z/.", images: [img("zebras"), img("plays"), img("birds")],
          examples: [["zebras", "những con ngựa vằn"], ["plays", "chơi"], ["he’s", "cậu ấy là"]] },
        { step: "Step 3 · /iz/", title: "s says iz", titleVi: "s đọc là /iz/", formula: "s, x, sh, ch + es → /iz/",
          arrows: [["sandwich", "sandwiches /iz/", "Kết thúc bằng ch → thêm es, đọc /iz/."], ["fox", "foxes /iz/", "x → thêm es, đọc /iz/."], ["brush", "brushes /iz/", "sh → thêm es, đọc /iz/."]],
          en: "After s, x, sh or ch, es says iz.", vi: "Sau s, x, sh, ch thêm es và đọc là /iz/ (thêm một âm).", images: [img("sandwiches"), img("foxes"), img("brushes")],
          examples: [["sandwiches", "những chiếc bánh mì kẹp"], ["watches", "xem"], ["boxes", "những cái hộp"]] },
      ], slides: [
        { step: 1, image: img("bikes"), top: "/s/", build: [["[plain:bike]", "xe đạp"], ["[plain:bike|key:s]", "đọc /s/"]], vi: "bikes: đuôi s đọc /s/" },
        { step: 1, image: img("laughs"), top: "/s/", line: "[who:He] [key:laughs] [plain:a lot].", vi: "Cậu ấy cười rất nhiều. (laughs: /s/)" },
        { step: 2, image: img("zebras"), top: "/z/", build: [["[plain:zebra]", "ngựa vằn"], ["[plain:zebra|key:s]", "đọc /z/"]], vi: "zebras: đuôi s đọc /z/" },
        { step: 2, image: img("plays"), top: "/z/", line: "[who:He] [key:plays] [plain:with his toys].", vi: "Cậu ấy chơi với đồ chơi. (plays: /z/)" },
        { step: 3, image: img("foxes"), top: "/iz/", build: [["[plain:fox]", "con cáo"], ["[plain:fox|key:es]", "đọc /iz/"]], vi: "foxes: đuôi es đọc /iz/" },
        { step: 3, bad: "foxs", line: "[plain:fox|key:es]", vi: "Sau x phải thêm es." },
        { step: 3, image: img("watches"), top: "/iz/", line: "[who:He] [key:watches] [plain:a TV show].", vi: "Cậu ấy xem ti vi. (watches: /iz/)" },
        { step: 1, image: img("walks"), ask: { q: "[key:walks]: [plain:s, z or iz]?", a: "[key:/s/]" }, vi: "walks đọc đuôi thế nào?", aVi: "Đọc /s/." },
        { step: 2, image: img("birds"), ask: { q: "[key:birds]: [plain:s, z or iz]?", a: "[key:/z/]" }, vi: "birds đọc đuôi thế nào?", aVi: "Đọc /z/." },
        { step: 3, image: img("boxes"), ask: { q: "[key:boxes]: [plain:s, z or iz]?", a: "[key:/iz/]" }, vi: "boxes đọc đuôi thế nào?", aVi: "Đọc /iz/." },
      ] },
      text: {
        title: "Sam’s birthday", titleVi: "Sinh nhật của Sam", image: img("birthday"),
        note: "Our own short text for this page, with the same sound words as the book.", noteVi: "Đoạn văn ngắn viết riêng cho trang này, dùng các từ luyện âm như trong sách.",
        paras: [
          ["Today is Sam’s birthday and he’s very happy. In the morning, he eats sandwiches with his friend Mia. Then they ride their bikes to the zoo.", "Hôm nay là sinh nhật Sam và cậu ấy rất vui. Buổi sáng, cậu ấy ăn bánh mì kẹp với bạn Mia. Rồi họ đạp xe đến sở thú."],
          ["At the zoo, Sam watches the zebras and the foxes. The goats are funny and he laughs a lot. In the evening, he plays with his new toys.", "Ở sở thú, Sam xem ngựa vằn và cáo. Những con dê rất buồn cười và cậu ấy cười rất nhiều. Buổi tối, cậu ấy chơi với đồ chơi mới."],
        ],
      },
      oops: { right: "s → /s/ · /z/ · /iz/", rightVi: "đuôi s có ba cách đọc", tip: "Put your hand on your throat: a buzz means /z/. After s, x, sh, ch you hear one more sound: /iz/.", tipVi: "Đặt tay lên cổ: thấy rung là /z/. Sau s, x, sh, ch nghe thêm một âm: /iz/." },
    },

    /* ---------- Lesson 5 · Reading: shadow puppet theater (page 44) ---------- */
    {
      id: "5", title: "Shadow puppet theater", titleVi: "Múa rối bóng", sub: "Read about puppets made of shadows, then make a tiger with your hands", subVi: "Đọc về những con rối bằng bóng, rồi tạo con hổ bằng tay",
      stop: img("shadow-puppet"), page: 44, cols: 4,
      words: [
        w("shadow puppet", "con rối bóng", "shadow-puppet", "Shadow puppets are very old.", "Rối bóng có từ rất lâu đời.", { tag: "show" }),
        w("popular", "được ưa chuộng, phổ biến", "popular", "Shadow puppet shows are still popular today.", "Rối bóng ngày nay vẫn được yêu thích.", { tag: "feel" }),
        w("event", "sự kiện", "event", "A puppet show is a fun event.", "Buổi diễn rối là một sự kiện vui.", { tag: "show" }),
        w("stick", "que, gậy", "stick", "A person uses sticks to move the puppets.", "Một người dùng que để điều khiển con rối.", { tag: "show" }),
        w("screen", "màn chiếu", "screen", "The shadows fall on a white screen.", "Bóng hiện lên trên màn trắng.", { tag: "show" }),
        w("voice", "giọng nói", "voice", "One person does all the voices.", "Một người nói giọng của tất cả nhân vật.", { tag: "show" }),
        w("lift up", "nhấc lên", "lift-up", "Lift up your thumb for the tiger’s ear.", "Nhấc ngón cái lên làm tai hổ.", { tag: "do" }),
        w("hand shadow", "bóng bằng tay", "hand-tiger", "You can make a tiger with your hands.", "Em có thể làm con hổ bằng hai tay.", { tag: "do" }),
      ],
      reading: {
        title: "Shadow puppet theater", titleVi: "Nhà hát múa rối bóng",
        note: "Our own text for this page, with the facts and words of the book’s webpage.", noteVi: "Bài đọc viết riêng cho trang này, theo các ý và từ vựng của bài trong sách.",
        paras: [
          { image: img("shadow-puppet"), en: "Shadow puppet theater started in China a very long time ago. Today it is still popular in many countries.", vi: "Múa rối bóng bắt đầu ở Trung Quốc từ rất lâu. Ngày nay nó vẫn được yêu thích ở nhiều nước." },
          { image: img("stick"), en: "The puppets are usually made from animal skin. These puppets come from Indonesia. Each one has sticks to move it.", vi: "Con rối thường làm bằng da động vật. Những con rối này đến từ In-đô-nê-xi-a. Mỗi con có que để điều khiển." },
          { image: img("screen"), en: "At the show, it is dark. A bright light shines on the puppets and makes shadows on a screen. One person moves the sticks and does the voices. Other people sing or play music.", vi: "Khi diễn, trời tối. Ánh đèn sáng chiếu vào con rối tạo bóng trên màn. Một người điều khiển que và lồng tiếng. Những người khác hát hoặc chơi nhạc." },
          { image: img("hand-tiger"), en: "You can make shadows at home with your hands! You need a white wall and a bright light. Make a C shape with your left hand. Put your right hand on top. Lift up your right thumb for the tiger’s ear.", vi: "Em có thể tạo bóng ở nhà bằng tay! Em cần một bức tường trắng và đèn sáng. Làm hình chữ C bằng tay trái. Đặt tay phải lên trên. Nhấc ngón cái tay phải lên làm tai hổ." },
        ],
      },
      grammar: { kind: "talk", title: "Reading language", titleVi: "Mẫu câu trong bài đọc", steps: [
        { step: "Step 1 · Made from · Làm bằng", title: "Say what it is made from", titleVi: "Nói vật làm bằng gì", formula: "The puppets + are made from + material",
          arrows: [["animal skin", "They are made from animal skin.", "are made from + chất liệu: được làm bằng."], ["plastic?", "They aren’t made from plastic.", "Phủ định: aren’t made from."]],
          en: "Say what something is made from.", vi: "Nói đồ vật được làm bằng chất liệu gì.", image: img("shadow-puppet"),
          examples: [["The puppets are usually made from animal skin.", "Con rối thường được làm bằng da động vật."]] },
        { step: "Step 2 · To move · Để làm gì", title: "Say what a thing is for", titleVi: "Nói vật dùng để làm gì", formula: "person + uses + thing + to + verb",
          arrows: [["sticks", "A person uses sticks.", "uses + đồ vật: dùng cái gì."], ["uses sticks", "uses sticks to move the puppets", "to + động từ: để làm gì."]],
          en: "Use to + verb to say why.", vi: "Dùng to + động từ để nói mục đích.", image: img("stick"),
          examples: [["A person uses sticks to move the puppets.", "Một người dùng que để điều khiển con rối."], ["A bright light makes shadows on a screen.", "Ánh đèn tạo bóng trên màn."]] },
        { step: "Step 3 · Instructions · Hướng dẫn", title: "Tell how to make it", titleVi: "Hướng dẫn cách làm", formula: "Verb + … (one step on each line)",
          arrows: [["You make a C shape.", "Make a C shape.", "Hướng dẫn: bỏ You, bắt đầu bằng động từ."], ["Put … / Lift up …", "one line for each step", "Mỗi bước viết một dòng mới."]],
          en: "Start each step with a verb.", vi: "Mỗi bước bắt đầu bằng một động từ.", image: img("hand-tiger"),
          examples: [["Make a C shape with your left hand.", "Làm hình chữ C bằng tay trái."], ["Put your right hand on top.", "Đặt tay phải lên trên."], ["Lift up your right thumb.", "Nhấc ngón cái tay phải lên."]] },
      ], slides: [
        { step: 1, image: img("shadow-puppet"), top: "Made from …", build: [["[who:The puppets]", "những con rối"], ["[be:are made from]", "được làm bằng"], ["[key:animal skin].", "da động vật"]], vi: "Con rối được làm bằng da động vật." },
        { step: 2, image: img("stick"), top: "Why sticks?", build: [["[who:A person]", "một người"], ["[be:uses]", "dùng"], ["[plain:sticks]", "que"], ["[key:to move] [plain:the puppets].", "để điều khiển con rối"]], vi: "Một người dùng que để điều khiển con rối." },
        { step: 2, image: img("screen"), top: "Shadows", line: "[who:A bright light] [be:makes] [key:shadows] [plain:on a screen].", vi: "Ánh đèn tạo bóng trên màn." },
        { step: 3, image: img("hand-tiger"), top: "Step 1", line: "[key:Make] [plain:a C shape].", vi: "Làm hình chữ C." },
        { step: 3, image: img("lift-up"), top: "Step 3", line: "[key:Lift up] [plain:your thumb].", vi: "Nhấc ngón cái lên." },
        { step: 3, bad: "You lift up your thumb.", line: "[key:Lift up] [plain:your thumb].", vi: "Hướng dẫn bắt đầu bằng động từ." },
        { step: 1, image: img("shadow-puppet"), ask: { q: "[ask:What] [be:are] [who:the puppets] [key:made from]?", a: "[plain:They are made from] [key:animal skin]." }, vi: "Con rối làm bằng gì?", aVi: "Bằng da động vật." },
        { step: 2, image: img("voice"), ask: { q: "[ask:Who] [key:does] [plain:the voices]?", a: "[who:The person] [plain:with the sticks]." }, vi: "Ai lồng tiếng?", aVi: "Người cầm que điều khiển." },
      ] },
      oops: { wrong: "Shadow puppet theater started in Turkey.", right: "Shadow puppet theater started in China.", tip: "Read again: it started in China.", tipVi: "Đọc lại: múa rối bóng bắt đầu ở Trung Quốc." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing: directions at school (page 45) ---------- */
    {
      id: "6", title: "Around my school", titleVi: "Quanh trường em", sub: "Give a visitor directions inside the school", subVi: "Chỉ đường cho khách trong trường",
      stop: img("entrance"), page: 45, cols: 5,
      words: [
        w("entrance", "lối vào, cổng", "entrance", "Start at the school entrance.", "Bắt đầu ở lối vào của trường.", { tag: "place" }),
        w("go upstairs", "đi lên lầu", "go-upstairs", "Go upstairs to the art room.", "Đi lên lầu đến phòng mỹ thuật.", { tag: "way" }),
        w("go downstairs", "đi xuống lầu", "go-downstairs", "Go downstairs to the playground.", "Đi xuống lầu ra sân chơi.", { tag: "way" }),
        w("the second door", "cánh cửa thứ hai", "doors", "It’s the second door on the right.", "Đó là cánh cửa thứ hai bên phải.", { tag: "way" }),
        w("next to", "bên cạnh", "next-to", "The art room is next to the computer room.", "Phòng mỹ thuật ở cạnh phòng máy tính.", { tag: "way" }),
        w("behind", "phía sau", "behind", "The playground is behind the school.", "Sân chơi ở phía sau trường.", { tag: "way" }),
        w("classroom", "phòng học", "classroom", "Where’s your classroom?", "Phòng học của bạn ở đâu?", { tag: "place" }),
        w("art room", "phòng mỹ thuật", "art-room", "The art room is upstairs.", "Phòng mỹ thuật ở trên lầu.", { tag: "place" }),
        w("computer room", "phòng máy tính", "computer-room", "It’s the third door on the left.", "Đó là cánh cửa thứ ba bên trái.", { tag: "place" }),
        w("playground", "sân chơi", "playground", "The playground is behind the school.", "Sân chơi ở phía sau trường.", { tag: "place" }),
      ],
      school: {
        title: "Ask the way at school", titleVi: "Hỏi đường trong trường",
        how: "Start at the entrance. Say the way first, then open the card to check.", howVi: "Bắt đầu từ lối vào. Em nói đường trước, rồi mở thẻ để kiểm tra.",
        items: [
          { place: "classroom", image: img("classroom"), q: "Where’s your classroom?", a: "Go straight. Go upstairs. It’s the second door on the right.", aVi: "Đi thẳng. Lên lầu. Đó là cánh cửa thứ hai bên phải." },
          { place: "playground", image: img("playground"), q: "Where’s the playground?", a: "Go straight. Turn left. The playground is behind the school.", aVi: "Đi thẳng. Rẽ trái. Sân chơi ở phía sau trường." },
          { place: "art room", image: img("art-room"), q: "Where’s the art room?", a: "Go upstairs. Turn right. It’s the first door, next to the computer room.", aVi: "Lên lầu. Rẽ phải. Đó là cánh cửa đầu tiên, cạnh phòng máy tính." },
          { place: "computer room", image: img("computer-room"), q: "Where’s the computer room?", a: "Go upstairs. Turn right. It’s the second door on the left.", aVi: "Lên lầu. Rẽ phải. Đó là cánh cửa thứ hai bên trái." },
        ],
        note: "These answers are for one example school. Your own school may be different!", noteVi: "Đây chỉ là một trường ví dụ. Trường của em có thể khác!",
      },
      writing: {
        title: "Writing: instructions", titleVi: "Viết: câu hướng dẫn", image: img("paper-bag-rabbit"),
        how: "Instructions start with a verb. Put a new line for each step. Tap a line to hear it.", howVi: "Câu hướng dẫn bắt đầu bằng động từ. Mỗi bước một dòng. Chạm vào dòng để nghe.",
        lines: [["Take", "an empty, white paper bag."], ["Turn", "it upside down and fold the corners to make the head."], ["Cut out", "ears and paws and glue them on."], ["Draw", "the rabbit’s eyes and nose."]],
      },
      grammar: { kind: "talk", title: "Giving directions at school", titleVi: "Chỉ đường trong trường", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask where a room is", titleVi: "Hỏi một phòng ở đâu", formula: "Where’s + the room?",
          arrows: [["Where is", "Where’s", "Where is viết gọn là Where’s."], ["the art room", "Where’s the art room?", "Thêm tên phòng → câu hỏi đường."]],
          en: "Ask with Where’s …?", vi: "Hỏi đường bằng Where’s …?", image: img("entrance"),
          examples: [["Where’s your classroom?", "Phòng học của bạn ở đâu?"], ["Where’s the computer room?", "Phòng máy tính ở đâu?"]] },
        { step: "Step 2 · The way · Đường đi", title: "Say each step", titleVi: "Nói từng bước", formula: "Go straight. + Go upstairs. + Turn right.",
          arrows: [["You go upstairs.", "Go upstairs.", "Chỉ đường: bắt đầu bằng động từ."], ["Go upstairs. Turn right.", "one step, one sentence", "Mỗi bước một câu ngắn."]],
          en: "One short sentence for each step.", vi: "Mỗi bước một câu ngắn.", images: [img("go-upstairs"), img("go-downstairs")],
          examples: [["Go straight. Go upstairs.", "Đi thẳng. Lên lầu."], ["Go downstairs. Turn left.", "Xuống lầu. Rẽ trái."]] },
        { step: "Step 3 · The door · Cánh cửa", title: "Say which door", titleVi: "Nói cánh cửa nào", formula: "It’s the + first / second / third + door + on the left / right",
          arrows: [["door 2", "the second door", "Số thứ tự: first (1), second (2), third (3)."], ["the second door", "the second door on the right", "on the left / on the right: bên trái / bên phải."]],
          en: "Count the doors: first, second, third.", vi: "Đếm cửa: first, second, third.", image: img("doors"),
          examples: [["It’s the second door on the right.", "Đó là cánh cửa thứ hai bên phải."], ["It’s the first door, next to the art room.", "Đó là cánh cửa đầu tiên, cạnh phòng mỹ thuật."]] },
      ], slides: [
        { step: 1, image: img("entrance"), top: "Ask", build: [["[ask:Where|be:’s]", "ở đâu"], ["[who:your classroom]?", "phòng học của bạn"]], vi: "Phòng học của bạn ở đâu?" },
        { step: 1, pair: ["Where’s", "Where is"], vi: "Where’s = Where is", say: "Where’s. Where is." },
        { step: 2, image: img("go-upstairs"), top: "The way", build: [["[key:Go straight].", "đi thẳng"], ["[key:Go upstairs].", "lên lầu"]], vi: "Đi thẳng. Lên lầu." },
        { step: 2, image: img("go-downstairs"), top: "Down", line: "[key:Go downstairs]. [key:Turn left].", vi: "Xuống lầu. Rẽ trái." },
        { step: 3, image: img("doors"), top: "Which door?", build: [["[who:It|be:’s]", "đó là"], ["[plain:the] [key:second door]", "cánh cửa thứ hai"], ["[plain:on the right].", "bên phải"]], vi: "Đó là cánh cửa thứ hai bên phải." },
        { step: 3, image: img("next-to"), top: "Next to", line: "[who:The art room] [be:is] [key:next to] [plain:the computer room].", vi: "Phòng mỹ thuật ở cạnh phòng máy tính." },
        { step: 3, image: img("art-room"), ask: { q: "[ask:Where|be:’s] [who:the art room]?", a: "[key:Go upstairs]. [who:It|be:’s] [plain:the] [key:first door]." }, vi: "Phòng mỹ thuật ở đâu?", aVi: "Lên lầu. Đó là cánh cửa đầu tiên." },
        { step: 2, image: img("playground"), ask: { q: "[ask:Where|be:’s] [who:the playground]?", a: "[who:It|be:’s] [key:behind] [plain:the school]." }, vi: "Sân chơi ở đâu?", aVi: "Nó ở phía sau trường." },
      ] },
      oops: { wrong: "It’s the two door on the right.", right: "It’s the second door on the right.", tip: "Use first, second, third for doors in a row.", tipVi: "Cửa theo thứ tự dùng first, second, third." },
    },
  ];

  /* ---------- questions: 13 or more per lesson plus a mixed set ---------- */
  const mc = (lesson, prompt, answer, options, image, hint) => ({ lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...(hint ? { hint } : {}) });
  const tf = (lesson, prompt, answer, image, hint) => ({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...(hint ? { hint } : {}) });
  const blank = (lesson, prompt, answer, accept, image, hint) => ({ lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...(hint ? { hint } : {}) });
  const scr = (lesson, answer, image) => ({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...(image ? { image: img(image) } : {}) });

  const Q = [
    // Lesson 1
    mc("1", "What can you see?", "traffic lights", ["traffic lights", "gas station", "traffic circle"], "traffic-lights", "Red, yellow and green."),
    mc("1", "What can you see?", "traffic circle", ["traffic circle", "traffic lights", "bridge"], "traffic-circle", "The cars go round and round."),
    mc("1", "What can you see?", "gas station", ["gas station", "train station", "movie theater"], "gas-station", "Cars get gas here."),
    mc("1", "What is the girl doing?", "read a map", ["read a map", "hurry", "go back"], "read-a-map", "Look at the paper in her hands."),
    mc("1", "Which way is the car going?", "turn left", ["turn left", "turn right", "go straight"], "turn-left", "Look at the arrow."),
    mc("1", "Which way is the car going?", "go straight", ["go straight", "turn left", "go back"], "go-straight", "The arrow points up."),
    mc("1", "Where are Mom, Max and Holly going?", "to the movie theater", ["to the movie theater", "to the gas station", "to school"], "story-1", "Read the first panel."),
    mc("1", "Where is the movie theater?", "near the train station", ["near the train station", "near the gas station", "near the park"], "story-2", "Mom says it."),
    mc("1", "Who takes them in the car?", "Uncle Tom", ["Uncle Tom", "Max", "Holly"], "story-5", "He says “We can take you!”"),
    tf("1", "Max thought the movie theater was near the gas station.", "True", "story-1"),
    tf("1", "The movie starts in fifty minutes.", "False", "story-4", "It starts in five minutes."),
    tf("1", "In the end, they are late for the movie.", "False", "story-6", "Holly says they won’t be late."),
    blank("1", "We have to go ___ to the traffic lights.", "back", ["back"], "go-back", "Not straight: the other way."),
    scr("1", "Then we turn right.", "turn-right"),

    // Lesson 2
    mc("2", "We’re late! We have to ___.", "hurry", ["hurry", "wait", "stop"], "hurry", "Late means go fast."),
    mc("2", "They’re lost. They have to ___.", "read the map", ["read the map", "hurry", "wait"], "read-a-map", "A map shows the way."),
    mc("2", "The traffic light is red. He has to ___.", "stop", ["stop", "hurry", "go straight"], "stop", "Red means …"),
    mc("2", "I’m at the theater early. I have to ___.", "wait", ["wait", "hurry", "stop"], "wait", "Early: the movie isn’t on yet."),
    mc("2", "She ___ to wait.", "has", ["has", "have", "having"], "wait", "she → has to"),
    mc("2", "We ___ to hurry.", "have", ["have", "has", "having"], "hurry", "we → have to"),
    mc("2", "Yesterday we got lost, so we ___ to go with Uncle Tom.", "had", ["had", "have", "has"], "story-5", "Yesterday = the past."),
    mc("2", "Go ___ the bridge.", "over", ["over", "in", "at"], "bridge", "Above the water."),
    mc("2", "The park is ___ the bus station.", "in front of", ["in front of", "over", "at"], "in-front-of"),
    mc("2", "You are facing north. Turn right. Which way are you facing?", "East", ["East", "West", "South"], null, "Right of north is east."),
    tf("2", "“He have to stop.” is right.", "False", "stop", "he → has to"),
    tf("2", "We use had to for the past.", "True", "story-5"),
    blank("2", "Turn ___ at the traffic circle. (rẽ phải)", "right", ["right"], "turn-right"),
    scr("2", "Go straight at the traffic lights.", "go-straight"),
    scr("2", "She has to wait.", "wait"),

    // Lesson 3
    mc("3", "___ are we lost?", "Why", ["Why", "Because", "What"], "story-1", "We ask for a reason."),
    mc("3", "Why are we lost? ___ we didn’t read the map.", "Because", ["Because", "Why", "So"], "read-a-map", "The answer gives a reason."),
    mc("3", "Why ___ they late yesterday?", "were", ["were", "are", "did"], "late", "Yesterday: are → were."),
    mc("3", "Why did they ___ lost?", "get", ["get", "got", "getting"], "cant-read-map", "did + verb"),
    mc("3", "Why did he get wet?", "Because he forgot his umbrella.", ["Because he forgot his umbrella.", "Because he got lost.", "Because he was early."], "get-wet"),
    mc("3", "Why are they lost? Because they’re holding the map ___.", "upside down", ["upside down", "in front of", "next to"], "map-upside-down"),
    mc("3", "Where are they standing?", "in the middle of the square", ["in the middle of the square", "at the gas station", "on the bridge"], "square"),
    tf("3", "We use because for questions.", "False", null, "Why for questions, because for answers."),
    tf("3", "“They were late because they got lost.” is one sentence with a reason.", "True", "late"),
    tf("3", "She got wet because she forgot her umbrella.", "True", "get-wet"),
    blank("3", "They got lost ___ they couldn’t read the map.", "because", ["because"], "cant-read-map"),
    scr("3", "Why were they late?", "late"),
    scr("3", "Because they got lost.", "get-lost"),

    // Lesson 4
    mc("4", "bikes: the s says …", "/s/", ["/s/", "/z/", "/iz/"], "bikes", "bike ends in a k sound."),
    mc("4", "zebras: the s says …", "/z/", ["/z/", "/s/", "/iz/"], "zebras", "zebra ends in a vowel."),
    mc("4", "foxes: the es says …", "/iz/", ["/iz/", "/s/", "/z/"], "foxes", "fox ends in x."),
    mc("4", "laughs: the s says …", "/s/", ["/s/", "/z/", "/iz/"], "laughs"),
    mc("4", "birds: the s says …", "/z/", ["/z/", "/s/", "/iz/"], "birds"),
    mc("4", "watches: the es says …", "/iz/", ["/iz/", "/s/", "/z/"], "watches"),
    mc("4", "Which word ends in /iz/?", "boxes", ["boxes", "goats", "plays"], "boxes"),
    mc("4", "Which word ends in /s/?", "walks", ["walks", "birds", "noses"], "walks"),
    mc("4", "Which word ends in /z/?", "plays", ["plays", "bikes", "brushes"], "plays"),
    tf("4", "In noses, the s at the end says /iz/.", "True", null, "nose ends in an s sound, so we hear one more sound."),
    tf("4", "In goats, the s says /z/.", "False", "goats", "goat ends in t: /s/."),
    tf("4", "Sam watches the zebras and the foxes at the zoo.", "True", "birthday"),
    blank("4", "one fox, two ___", "foxes", ["foxes"], "foxes", "x → add es"),
    blank("4", "one sandwich, three ___", "sandwiches", ["sandwiches"], "sandwiches", "ch → add es"),

    // Lesson 5
    mc("5", "Where did shadow puppet theater start?", "in China", ["in China", "in Turkey", "in Indonesia"], "shadow-puppet"),
    mc("5", "What are the puppets usually made from?", "animal skin", ["animal skin", "plastic", "paper"], "shadow-puppet"),
    mc("5", "What makes the puppets move?", "sticks", ["sticks", "strings", "wheels"], "stick"),
    mc("5", "Where do the shadows go?", "on a screen", ["on a screen", "on the floor", "in a box"], "screen"),
    mc("5", "Who does the voices?", "the person with the sticks", ["the person with the sticks", "the puppets", "the audience"], "voice"),
    mc("5", "What do you need for hand shadows at home?", "a white wall and a bright light", ["a white wall and a bright light", "a screen and sticks", "a map and a car"], "hand-tiger"),
    mc("5", "Lift ___ your thumb for the tiger’s ear.", "up", ["up", "down", "back"], "lift-up"),
    mc("5", "Lots of people like it. It is ___.", "popular", ["popular", "dark", "late"], "popular"),
    tf("5", "Shadow puppet theater started in Turkey.", "False", "shadow-puppet", "It started in China."),
    tf("5", "Shadow puppet shows are still popular today.", "True", "popular"),
    tf("5", "The puppets are usually made from plastic.", "False", "stick", "They are made from animal skin."),
    tf("5", "You can make a tiger’s mouth move.", "True", "hand-tiger", "Move your fingers and thumb."),
    blank("5", "A bright light makes shadows on a ___.", "screen", ["screen"], "screen"),
    scr("5", "Make a C shape with your left hand.", "hand-tiger"),

    // Lesson 6
    mc("6", "Where do you start?", "at the school entrance", ["at the school entrance", "in the art room", "on the playground"], "entrance"),
    mc("6", "The art room is upstairs. You have to ___.", "go upstairs", ["go upstairs", "go downstairs", "go back"], "go-upstairs"),
    mc("6", "The playground is downstairs. You have to ___.", "go downstairs", ["go downstairs", "go upstairs", "turn right"], "go-downstairs"),
    mc("6", "It’s the ___ door on the right. (cánh cửa thứ hai)", "second", ["second", "two", "third"], "doors", "1 first, 2 second, 3 third"),
    mc("6", "It’s the ___ door. (cánh cửa đầu tiên)", "first", ["first", "one", "second"], "doors"),
    mc("6", "The playground is ___ the school.", "behind", ["behind", "upstairs", "over"], "behind"),
    mc("6", "The art room is ___ the computer room.", "next to", ["next to", "over", "upside down"], "next-to"),
    mc("6", "Which is an instruction?", "Draw the rabbit’s eyes.", ["Draw the rabbit’s eyes.", "The rabbit has eyes.", "I like rabbits."], "paper-bag-rabbit", "It starts with a verb."),
    tf("6", "Instructions usually start with a verb.", "True", "paper-bag-rabbit"),
    tf("6", "We write all the instructions on one line.", "False", null, "A new line for each step."),
    tf("6", "“Where’s the computer room?” asks the way.", "True", "computer-room"),
    blank("6", "___ the computer room? (Phòng máy tính ở đâu?)", "Where’s", ["Where’s", "Where's", "Where is"], "computer-room"),
    scr("6", "It’s the second door on the right.", "doors"),
    scr("6", "Go straight. Go upstairs.", "go-upstairs"),

    // mixed
    mc("mix", "The light is red. We ___ stop.", "have to", ["have to", "has to", "had to"], "stop"),
    mc("mix", "Why did you get lost? ___ we couldn’t read the map.", "Because", ["Because", "Why", "Then"], "cant-read-map"),
    mc("mix", "Which word ends in /iz/?", "watches", ["watches", "laughs", "zebras"], "watches"),
    mc("mix", "Turn left at the ___. (đèn giao thông)", "traffic lights", ["traffic lights", "traffic circle", "screen"], "traffic-lights"),
    tf("mix", "Bolt turns right two times. Now he is facing the other way.", "True", null, "Right, right: a U-turn."),
    tf("mix", "Shadows fall on a screen.", "True", "screen"),
    blank("mix", "Yesterday he ___ to hurry. (đã phải)", "had", ["had"], "hurry"),
    scr("mix", "We have to go back to the traffic lights.", "traffic-lights"),
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["1", 3], ["1", 9], ["1", 5], ["2", 6], ["2", 2], ["3", 2], ["4", 4], ["5", 0], ["6", 9], ["2", 7]];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit5-robot-routes", title: "Robot Routes", titleWords: ["Robot", "Routes"], course: "Family and Friends 4 · Unit 5", home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "a toy-town street map seen from above: Bolt the little delivery robot drives from block to block, one block per lesson, and the child gives him directions",
      navigation: "a strip of asphalt at the top with a circular traffic sign for each lesson block; Bolt parks on the sign you are on, and each sign's ring fills as its words are played; then the delivery route, the garage of practice cards and the games park",
      signature: "a steer-the-robot grid where the child taps Go straight / Turn left / Turn right / Go back to drive Bolt to a place; words are street signs; grammar on route cards with arrows; the big review delivers ten parcels along Bolt's route, one stop per right answer",
      fonts: ["Bai Jamjuree", "Mulish"],
      palette: ["#4a2318", "#ffcc33", "#1c6fb0", "#9ad0f5", "#2e7d32", "#f7f1e6"],
      motifs: ["street grid map", "round road signs", "traffic lights", "dashed lane lines", "parcels"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A sunny toy town seen from above, with roads, traffic lights, a traffic circle, a gas station and a movie theater; Bolt the little robot drives along a street",
      line: "Help Bolt find the way across town, block by block.", lineVi: "Giúp Bolt tìm đường đi khắp thành phố, từng khu phố một.", start: "Start the engine", focus: "50% 50%" },
    guide: { name: "Bolt", image: img("bolt"), alt: "Bolt, a small round blue delivery robot on wheels, holding a map",
      hello: "Beep! I’m Bolt. I deliver parcels, but I always get lost. Can you help me?", helloVi: "Bíp! Mình là Bolt. Mình đi giao hàng nhưng toàn bị lạc. Bạn giúp mình nhé?" },
    lessons,
    final: {
      intro: "Bolt has ten parcels to deliver before the movie starts. Answer a question to drive him to the next stop.",
      introVi: "Bolt có mười kiện hàng phải giao trước khi phim bắt đầu. Trả lời đúng để Bolt chạy đến điểm tiếp theo.",
      summary: [
        { lesson: "Lost in town", lessonVi: "Lạc đường trong thành phố", cue: "Are we lost?", cueVi: "Chúng ta bị lạc à?", reply: "We have to go back to the traffic lights.", replyVi: "Chúng ta phải quay lại chỗ đèn giao thông.", key: "go back to · turn right · go straight", keyVi: "quay lại · rẽ phải · đi thẳng" },
        { lesson: "Have to, turn left", lessonVi: "Phải làm gì, rẽ trái", cue: "The light is red. What does he have to do?", cueVi: "Đèn đỏ. Anh ấy phải làm gì?", reply: "He has to stop.", replyVi: "Anh ấy phải dừng lại.", key: "have to · has to · had to", keyVi: "have to · has to (he, she) · had to (quá khứ)" },
        { lesson: "Why? Because …", lessonVi: "Tại sao? Bởi vì …", cue: "Why were they late?", cueVi: "Tại sao họ trễ?", reply: "Because they got lost.", replyVi: "Vì họ bị lạc.", key: "Why? → Because …", keyVi: "Why để hỏi · Because để trả lời" },
        { lesson: "S, Z or IZ?", lessonVi: "Âm s, z hay iz?", cue: "bikes · zebras · foxes", cueVi: "xe đạp · ngựa vằn · cáo", reply: "/s/ · /z/ · /iz/", replyVi: "ba cách đọc đuôi s", key: "s, x, sh, ch → es /iz/", keyVi: "s, x, sh, ch → thêm es, đọc /iz/" },
        { lesson: "Shadow puppet theater", lessonVi: "Múa rối bóng", cue: "What are the puppets made from?", cueVi: "Con rối làm bằng gì?", reply: "They are made from animal skin.", replyVi: "Chúng được làm bằng da động vật.", key: "uses sticks to move", keyVi: "dùng que để điều khiển" },
        { lesson: "Around my school", lessonVi: "Quanh trường em", cue: "Where’s your classroom?", cueVi: "Phòng học của bạn ở đâu?", reply: "Go upstairs. It’s the second door on the right.", replyVi: "Lên lầu. Đó là cánh cửa thứ hai bên phải.", key: "first · second · third door", keyVi: "cửa thứ nhất · thứ hai · thứ ba" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "parcel",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} parcels delivered", boardVi: "Đã giao {n}/{total} kiện hàng",
      got: "Delivered: {word}!", gotVi: "Đã giao: {vi}!",
      all: "Every parcel is delivered, and Bolt is just in time for the movie!", allVi: "Đã giao hết hàng, và Bolt đến rạp vừa kịp giờ chiếu phim!",
      some: "Keep driving: more parcels to deliver.", someVi: "Chạy tiếp nào: còn hàng chưa giao.",
      again: "Drive the route again", againVi: "Chạy lại từ đầu",
      how: "Answer the question. A right answer drives Bolt to the next stop.",
      finish: "Route complete!", cheerAll: "Super driver!", cheerSome: "Nice driving!",
    },
    questions: Q,
  };
})();
