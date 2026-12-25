/* Ticket to Yesterday: Family and Friends 3, Unit 11 “In the museum”. Content only; the design lives in museum.js / museum.css.
   Word lists, grammar points, phonics spellings and the lesson order follow the Teacher’s Book 3 lesson guide (Student Book
   pages 88–93). The story, the song, the chant, the retelling of the first Thanksgiving and the listening clues are our own
   practice texts, written for this page: they are not the book’s own wording or recordings. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const colors = { deep: "#38361b", accent1: "#e7a32c", accent2: "#2747a8", accent3: "#9dbb8b", accent4: "#8c2f39", paper: "#f3ead7", ink: "#201f14" };
  const W = (word, vi, model, modelVi, name = word) => ({ word, vi, model, modelVi, image: img(name.replace(/ /g, "-")) });

  /* ---------- grammar slide helpers ---------- */
  const ask = (step, q, a, vi, aVi, image) => ({ step, ask: { q, a }, vi, aVi, ...(image ? { image: img(image) } : {}) });

  /* ---------- then and now: three places, the same view twice ---------- */
  const PAIRS = [
    { id: "street", title: "The street", titleVi: "Con phố", then: img("then-street"), now: img("now-street"),
      lines: [["There were lots of bikes.", "Có rất nhiều xe đạp."], ["There weren’t any taxis.", "Không có chiếc taxi nào."]],
      nowLines: [["There are lots of taxis.", "Có rất nhiều taxi."], ["There are some bikes.", "Có vài chiếc xe đạp."]] },
    { id: "river", title: "The river", titleVi: "Dòng sông", then: img("then-river"), now: img("now-river"),
      lines: [["There was a ferry.", "Đã có một chiếc phà."], ["There wasn’t a bridge.", "Chưa có cây cầu."]],
      nowLines: [["There is a bridge.", "Có một cây cầu."], ["There are some buses on it.", "Trên đó có vài chiếc xe buýt."]] },
    { id: "station", title: "The station", titleVi: "Nhà ga", then: img("then-station"), now: img("now-station"),
      lines: [["There was an old train.", "Đã có một đoàn tàu cũ."], ["There weren’t any buses.", "Không có chiếc xe buýt nào."]],
      nowLines: [["There is a fast train.", "Có một đoàn tàu nhanh."], ["There are lots of people.", "Có rất nhiều người."]] },
  ];

  /* ================= Lesson 1: words and story ================= */
  const L1 = {
    id: "1", title: "On the move", titleVi: "Xe cộ quanh ta", sub: "Transport words and a museum story", subVi: "Từ vựng giao thông và truyện", page: "88", cols: 4, stop: img("trolley"),
    words: [
      W("ferry", "phà", "There’s a big ferry.", "Có một chiếc phà to."),
      W("bus", "xe buýt", "There’s a red bus.", "Có một chiếc xe buýt đỏ."),
      W("helicopter", "máy bay trực thăng", "There’s a helicopter.", "Có một chiếc trực thăng."),
      W("motorcycle", "xe máy", "There’s a motorcycle.", "Có một chiếc xe máy."),
      W("plane", "máy bay", "There’s a silver plane.", "Có một chiếc máy bay màu bạc."),
      W("taxi", "xe taxi", "There’s a yellow taxi.", "Có một chiếc taxi vàng."),
      W("train", "tàu hỏa", "There’s a long train.", "Có một đoàn tàu dài."),
      W("trolley", "xe điện", "There’s an old trolley.", "Có một chiếc xe điện cũ."),
    ],
    story: {
      title: "The old trolley", titleVi: "Chiếc xe điện cũ", right: ["Ben", "Grandpa Tu"],
      source: "Our own practice story, not the book’s text.", sourceVi: "Truyện luyện tập tự viết, không phải bài trong sách.",
      panels: [
        { image: img("story-1"), alt: "Linh and Ben walk into a transport museum with a plane hanging above", lines: [["Linh", "Look, Ben! There’s a plane!", "Nhìn kìa Ben! Có một chiếc máy bay!"], ["Ben", "It’s very big!", "Nó to quá!"]] },
        { image: img("story-2"), alt: "Grandpa Tu shows them an old red trolley", lines: [["Ben", "What’s this?", "Đây là gì ạ?"], ["Grandpa Tu", "It’s a trolley. It’s very old.", "Đây là xe điện. Nó cũ lắm rồi."]] },
        { image: img("story-3"), alt: "Grandpa Tu holds an old photo of a busy street", lines: [["Linh", "Were there buses then?", "Hồi đó có xe buýt không ạ?"], ["Grandpa Tu", "No, there weren’t. There were trolleys.", "Không. Hồi đó có xe điện."]] },
        { image: img("story-4"), alt: "The three of them sit inside the old trolley and Ben rings the bell", lines: [["Grandpa Tu", "I was the driver.", "Ông từng là người lái."], ["Ben", "Wow! Ding, ding!", "Ôi! Keng, keng!"]] },
        { image: img("story-5"), alt: "Linh finds an old cap under a seat", lines: [["Linh", "There’s a cap under the seat!", "Có cái mũ dưới ghế này!"], ["Grandpa Tu", "My old cap!", "Mũ cũ của ông!"]] },
        { image: img("story-6"), alt: "Grandpa Tu wears the old cap and they all smile", lines: [["Ben", "You look great, Grandpa Tu!", "Ông trông tuyệt quá!"], ["Grandpa Tu", "Thank you. What a happy day!", "Cảm ơn cháu. Một ngày thật vui!"]] },
      ],
    },
    grammar: {
      title: "There’s … and There are …", titleVi: "Có một … và có nhiều …",
      steps: [
        { step: "Step 1 · One · Một chiếc", title: "There’s a …", titleVi: "Có một …", formula: "There’s + a + thing",
          arrows: [["ferry", "a ferry", "Một chiếc → thêm a phía trước."], ["There is", "There’s", "There is viết ngắn là There’s."]],
          en: "For one thing, say There’s a …", vi: "Có một thứ: There’s a …", image: img("ferry"),
          examples: [["There’s a ferry.", "Có một chiếc phà."], ["There’s a taxi.", "Có một chiếc taxi."]] },
        { step: "Step 2 · Many · Nhiều chiếc", title: "There are …s", titleVi: "Có nhiều …", formula: "There are + number + things",
          arrows: [["train", "trains", "Nhiều chiếc → thêm s."], ["bus", "buses", "Tận cùng là s → thêm es."], ["There’s", "There are", "Nhiều → dùng There are."]],
          en: "For two or more, say There are … and add s or es.", vi: "Từ hai trở lên: There are + số + danh từ thêm s hoặc es.", image: img("story-1"),
          examples: [["There are two trains.", "Có hai đoàn tàu."], ["There are three buses.", "Có ba chiếc xe buýt."]] },
      ],
      slides: [
        { step: 1, image: img("ferry"), top: "One thing", build: [["[who:There’s]", "Có"], ["[plain:a]", "một"], ["[key:ferry].", "chiếc phà"]], vi: "Có một chiếc phà." },
        { step: 1, pair: ["There is", "There’s"], vi: "There’s là cách viết ngắn của There is.", say: "There is. There’s." },
        ask(1, "[plain:What’s in the room? (a taxi)]", "[who:There’s] [plain:a] [key:taxi].", "Trong phòng có gì?", "Có một chiếc taxi.", "taxi"),
        { step: 2, image: img("story-1"), top: "Two or more", build: [["[who:There are]", "Có"], ["[plain:two]", "hai"], ["[key:planes].", "chiếc máy bay"]], vi: "Có hai chiếc máy bay." },
        { step: 2, mark: "→", pair: ["one bus", "two buses"], vi: "bus thêm es.", say: "one bus. two buses." },
        { step: 2, bad: "There’s two trains.", line: "[who:There are] [plain:two] [key:trains].", vi: "Hai trở lên dùng There are." },
        ask(2, "[plain:How many taxis? (three)]", "[who:There are] [plain:three] [key:taxis].", "Có mấy chiếc taxi?", "Có ba chiếc taxi.", "taxi"),
      ],
    },
    oops: { right: "Look, but don’t touch the old things.", rightVi: "Chỉ ngắm, đừng chạm vào đồ cổ.", tip: "Walk quietly in a museum.", tipVi: "Đi nhẹ nhàng trong bảo tàng.", image: img("story-2") },
  };

  /* ================= Lesson 2: there was / there were ================= */
  const ROOMS = [
    { label: "Red room", vi: "Phòng đỏ", image: img("room-red"), has: ["ferry", "buses"] },
    { label: "Blue room", vi: "Phòng xanh", image: img("room-blue"), has: ["helicopter", "motorcycles"] },
    { label: "Yellow room", vi: "Phòng vàng", image: img("room-yellow"), has: ["plane", "taxis"] },
    { label: "Green room", vi: "Phòng lá", image: img("room-green"), has: ["train", "trolleys"] },
  ];
  const THINGS = [["ferry", false, "chiếc phà"], ["buses", true, "chiếc xe buýt"], ["helicopter", false, "chiếc trực thăng"], ["trolleys", true, "chiếc xe điện"]];
  const roomRows = ROOMS.flatMap((r, i) => THINGS.map(([thing, many, tv], j) => {
    const yes = r.has.includes(thing);
    return {
      pick: [i, j], image: r.image,
      q: many ? `[be:Were] [who:there] [plain:any] [key:${thing}]?` : `[be:Was] [who:there] [plain:a] [key:${thing}]?`,
      a: yes ? `[plain:Yes,] [who:there] [be:${many ? "were" : "was"}].` : `[plain:No,] [who:there] [be:${many ? "weren’t" : "wasn’t"}].`,
      qVi: many ? `Hôm qua có ${tv} nào không?` : `Hôm qua có ${tv} không?`,
      aVi: yes ? "Có." : "Không có.",
    };
  }));
  const L2 = {
    id: "2", title: "Yesterday at the museum", titleVi: "Hôm qua ở bảo tàng", sub: "There was and there were, yes and no", subVi: "There was, there were, có và không", page: "89", cols: 3, stop: img("yesterday"),
    words: [
      W("yesterday", "hôm qua", "There was a ferry yesterday.", "Hôm qua có một chiếc phà."),
      W("last night", "tối qua", "There was a taxi here last night.", "Tối qua có một chiếc taxi ở đây."),
      W("last week", "tuần trước", "There were two buses last week.", "Tuần trước có hai chiếc xe buýt."),
      W("last year", "năm ngoái", "There was a plane here last year.", "Năm ngoái ở đây có một chiếc máy bay."),
      W("two days ago", "hai ngày trước", "There was a train two days ago.", "Hai ngày trước có một đoàn tàu."),
      W("a long time ago", "ngày xưa", "There were trolleys a long time ago.", "Ngày xưa có xe điện."),
    ],
    grammar: {
      title: "There was … There were …", titleVi: "Đã có …",
      steps: [
        { step: "Step 1 · One · Một", title: "There was a …", titleVi: "Đã có một …", formula: "There was + a + thing",
          arrows: [["There is", "There was", "Chuyện đã qua → is đổi thành was."], ["today", "yesterday", "Từ chỉ thời gian quá khứ."]],
          en: "For one thing in the past, say There was a …", vi: "Một thứ trong quá khứ: There was a …", image: img("yesterday"),
          examples: [["There was a ferry yesterday.", "Hôm qua có một chiếc phà."], ["There was a taxi last night.", "Tối qua có một chiếc taxi."]] },
        { step: "Step 2 · Many · Nhiều", title: "There were …s", titleVi: "Đã có nhiều …", formula: "There were + number + things",
          arrows: [["There are", "There were", "Chuyện đã qua → are đổi thành were."], ["a bus", "two buses", "Nhiều → thêm s hoặc es."]],
          en: "For two or more in the past, say There were …", vi: "Nhiều thứ trong quá khứ: There were …", image: img("last-week"),
          examples: [["There were two buses last week.", "Tuần trước có hai chiếc xe buýt."], ["There were lots of trolleys.", "Đã có rất nhiều xe điện."]] },
        { step: "Step 3 · No · Không có", title: "There wasn’t a … There weren’t any …", titleVi: "Đã không có …", formula: "There wasn’t + a + thing → There weren’t + any + things",
          arrows: [["was not", "wasn’t", "was not viết ngắn là wasn’t."], ["were not", "weren’t", "were not viết ngắn là weren’t."], ["a bus", "any buses", "Phủ định số nhiều → dùng any."]],
          en: "Use wasn’t a for one and weren’t any for more.", vi: "Một thứ: wasn’t a. Nhiều thứ: weren’t any.", images: [img("then-river"), img("then-station")],
          examples: [["There wasn’t a bridge.", "Đã không có cây cầu."], ["There weren’t any taxis.", "Đã không có chiếc taxi nào."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Was there …? Were there …?", titleVi: "Đã có … không?", formula: "Was there + a …? → Were there + any …?",
          arrows: [["There was", "Was there", "Đưa Was lên đầu để hỏi."], ["There were", "Were there", "Đưa Were lên đầu để hỏi."]],
          en: "Put Was or Were first to ask.", vi: "Đưa Was hoặc Were lên đầu để hỏi.", image: img("room-red"),
          examples: [["Was there a ferry? Yes, there was.", "Có phà không? Có."], ["Were there any trains? No, there weren’t.", "Có tàu không? Không."]] },
      ],
      slides: [
        { step: 1, image: img("yesterday"), top: "In the past", build: [["[who:There]", "từ mở đầu câu"], ["[be:was]", "đã có"], ["[plain:a ferry]", "một chiếc phà"], ["[key:yesterday].", "hôm qua"]], vi: "Hôm qua có một chiếc phà." },
        { step: 1, mark: "→", pair: ["is", "was"], vi: "Hôm nay là is, hôm qua là was.", say: "is. was." },
        ask(1, "[plain:Yesterday: a train. Say it.]", "[who:There] [be:was] [plain:a] [key:train].", "Hôm qua: một đoàn tàu. Em nói sao?", "Đã có một đoàn tàu.", "train"),
        { step: 2, image: img("last-week"), top: "Two or more", build: [["[who:There]", "từ mở đầu câu"], ["[be:were]", "đã có"], ["[plain:two buses]", "hai xe buýt"], ["[key:last week].", "tuần trước"]], vi: "Tuần trước có hai chiếc xe buýt." },
        { step: 2, bad: "There was two buses.", line: "[who:There] [be:were] [plain:two buses].", vi: "Nhiều thì dùng were." },
        ask(2, "[plain:Last year: three planes. Say it.]", "[who:There] [be:were] [plain:three] [key:planes].", "Năm ngoái: ba máy bay. Em nói sao?", "Đã có ba chiếc máy bay.", "plane"),
        { step: 3, image: img("then-river"), top: "No bridge", build: [["[who:There]", "từ mở đầu câu"], ["[be:wasn’t]", "đã không có"], ["[plain:a]", "một"], ["[key:bridge].", "cây cầu"]], vi: "Đã không có cây cầu." },
        { step: 3, image: img("then-station"), top: "No buses", build: [["[who:There]", "từ mở đầu câu"], ["[be:weren’t]", "đã không có"], ["[plain:any]", "nào"], ["[key:buses].", "xe buýt"]], vi: "Đã không có chiếc xe buýt nào." },
        ask(3, "[plain:Then: no taxis. Say it.]", "[who:There] [be:weren’t] [plain:any] [key:taxis].", "Hồi đó không có taxi. Em nói sao?", "Đã không có chiếc taxi nào.", "then-street"),
        { step: 4, image: img("room-red"), top: "Ask", build: [["[be:Was]", "có … không"], ["[who:there]", "ở đó"], ["[plain:a]", "một"], ["[key:ferry]?", "chiếc phà"]], vi: "Đã có một chiếc phà không?" },
        ask(4, "[be:Was] [who:there] [plain:a] [key:helicopter]? [plain:(the blue room)]", "[plain:Yes,] [who:there] [be:was].", "Phòng xanh có trực thăng không?", "Có.", "room-blue"),
      ],
    },
    builder: {
      how: "Pick a room, pick a question, guess, then lift the cloth.", howVi: "Chọn phòng, chọn câu hỏi, đoán rồi kéo tấm vải ra xem.",
      pickers: [
        { label: "Pick a room", labelVi: "Chọn phòng", options: ROOMS.map((r) => ({ label: r.label })) },
        { label: "Ask about", labelVi: "Hỏi về", options: THINGS.map(([t]) => ({ label: t })) },
      ],
      rows: roomRows,
      legend: [["be", "was / were"], ["who", "there"], ["key", "the thing"], ["plain", "a / any / Yes / No"]],
    },
    oops: { wrong: "There was two buses.", right: "There were two buses.", tip: "Two or more take were.", tipVi: "Từ hai trở lên dùng were." },
  };

  /* ================= Lesson 3: lots of, some, any ================= */
  const L3 = {
    id: "3", title: "Lots, some, any", titleVi: "Nhiều, vài, chẳng có", sub: "Compare two pictures of the same place", subVi: "So sánh hai bức tranh cùng một nơi", page: "90", cols: 3, stop: img("bike"),
    words: [
      W("bike", "xe đạp", "There were lots of bikes.", "Đã có rất nhiều xe đạp."),
      W("boat", "con thuyền", "There were some boats.", "Đã có vài con thuyền."),
      W("cart", "xe kéo", "There was a cart.", "Đã có một chiếc xe kéo."),
      W("car", "ô tô", "There weren’t any cars.", "Đã không có chiếc ô tô nào."),
      W("horse", "con ngựa", "There were some horses.", "Đã có vài con ngựa."),
      W("people", "người", "There were lots of people.", "Đã có rất nhiều người."),
    ],
    grammar: {
      title: "lots of · some · any", titleVi: "rất nhiều · vài · (không) nào",
      steps: [
        { step: "Step 1 · Many · Rất nhiều", title: "lots of", titleVi: "rất nhiều", formula: "There were + lots of + things",
          arrows: [["two bikes", "lots of bikes", "Đếm không xuể → lots of."], ["bike", "bikes", "Sau lots of thêm s."]],
          en: "Use lots of for a big number.", vi: "Dùng lots of khi có rất nhiều.", image: img("bike"),
          examples: [["There were lots of bikes.", "Đã có rất nhiều xe đạp."], ["There were lots of people.", "Đã có rất nhiều người."]] },
        { step: "Step 2 · A few · Một vài", title: "some", titleVi: "một vài", formula: "There were + some + things",
          arrows: [["lots of boats", "some boats", "Chỉ vài chiếc → some."], ["boat", "boats", "Sau some cũng thêm s."]],
          en: "Use some for a few.", vi: "Dùng some khi chỉ có vài cái.", image: img("boat"),
          examples: [["There were some boats.", "Đã có vài con thuyền."], ["There were some horses.", "Đã có vài con ngựa."]] },
        { step: "Step 3 · None · Không có cái nào", title: "any", titleVi: "(không) … nào", formula: "There weren’t + any + things → Were there + any + things?",
          arrows: [["some cars", "not any cars", "Câu phủ định → some đổi thành any."], ["There were", "Were there", "Câu hỏi cũng dùng any."]],
          en: "Use any after weren’t and in questions.", vi: "Dùng any sau weren’t và trong câu hỏi.", image: img("car"),
          examples: [["There weren’t any cars.", "Đã không có chiếc ô tô nào."], ["Were there any horses?", "Có con ngựa nào không?"]] },
      ],
      slides: [
        { step: 1, image: img("then-street"), top: "A big number", build: [["[who:There]", "từ mở đầu câu"], ["[be:were]", "đã có"], ["[plain:lots of]", "rất nhiều"], ["[key:bikes].", "xe đạp"]], vi: "Đã có rất nhiều xe đạp." },
        ask(1, "[plain:So many people! Say it.]", "[who:There] [be:were] [plain:lots of] [key:people].", "Đông người quá! Em nói sao?", "Đã có rất nhiều người.", "people"),
        { step: 2, image: img("boat"), top: "Just a few", build: [["[who:There]", "từ mở đầu câu"], ["[be:were]", "đã có"], ["[plain:some]", "vài"], ["[key:boats].", "con thuyền"]], vi: "Đã có vài con thuyền." },
        ask(2, "[plain:Three horses. Use some.]", "[who:There] [be:were] [plain:some] [key:horses].", "Ba con ngựa. Dùng some.", "Đã có vài con ngựa.", "horse"),
        { step: 3, image: img("then-street"), top: "None", build: [["[who:There]", "từ mở đầu câu"], ["[be:weren’t]", "đã không có"], ["[plain:any]", "nào"], ["[key:cars].", "ô tô"]], vi: "Đã không có chiếc ô tô nào." },
        { step: 3, bad: "There weren’t some cars.", line: "[who:There] [be:weren’t] [plain:any] [key:cars].", vi: "Sau weren’t dùng any." },
        ask(3, "[be:Were] [who:there] [plain:any] [key:horses]? [plain:(yes)]", "[plain:Yes,] [who:there] [be:were].", "Có con ngựa nào không?", "Có.", "horse"),
      ],
    },
    song: {
      title: "Yesterday at the station", titleVi: "Hôm qua ở nhà ga", page: "90",
      note: "Sing it slowly. Choose the missing word in each line.", noteVi: "Hát chậm. Chọn từ còn thiếu ở mỗi dòng.",
      source: "Our own practice song, not the book’s song. Sing the book’s song with its own audio.", sourceVi: "Bài hát luyện tập tự viết, không phải bài hát trong sách.",
      listenFor: ["lots", "some", "any", "was"],
      lines: [
        { line: "Yesterday, yesterday, there were ___ of bikes.", answer: "lots", vi: "Hôm qua, hôm qua, có rất nhiều xe đạp.", image: img("bike") },
        { line: "There were ___ little boats with flags and stripes.", answer: "some", vi: "Có vài con thuyền nhỏ cắm cờ kẻ sọc.", image: img("boat") },
        { line: "There weren’t ___ cars, beep, beep, not one!", answer: "any", vi: "Không có chiếc ô tô nào, bíp bíp, chẳng một chiếc!", image: img("car") },
        { line: "There ___ an old horse cart. Oh, what fun!", answer: "was", vi: "Có một chiếc xe ngựa cũ. Vui quá!", image: img("cart") },
      ],
    },
    oops: { wrong: "There weren’t some cars.", right: "There weren’t any cars.", tip: "After weren’t, say any.", tipVi: "Sau weren’t, nói any." },
  };

  /* ================= Lesson 4: ea, ee, y ================= */
  const L4 = {
    id: "4", title: "ea, ee and y", titleVi: "Âm i dài: ea, ee, y", sub: "Three spellings, one long e", subVi: "Ba cách viết, một âm i dài", page: "91", cols: 3, stop: img("dream"),
    words: [
      W("dream", "giấc mơ", "I had a happy dream.", "Tớ đã mơ một giấc mơ vui."),
      W("sea", "biển", "The ferry is on the sea.", "Chiếc phà ở trên biển."),
      W("leaf", "chiếc lá", "There’s a leaf on the bus.", "Có chiếc lá trên xe buýt."),
      W("green", "màu xanh lá", "The train is green.", "Đoàn tàu màu xanh lá."),
      W("tree", "cái cây", "There was a tall tree.", "Đã có một cái cây cao."),
      W("three", "số ba", "There were three boats.", "Đã có ba con thuyền."),
      W("happy", "vui vẻ", "Grandpa Tu is happy.", "Ông Tư đang vui."),
      W("baby", "em bé", "The baby is in the taxi.", "Em bé ở trong taxi."),
      W("city", "thành phố", "This city is very big.", "Thành phố này rất to."),
    ],
    sounds: [
      { key: "ea", say: "e", vi: "chữ ea", words: ["dream", "sea", "leaf"] },
      { key: "ee", say: "e", vi: "chữ ee", words: ["green", "tree", "three"] },
      { key: "y", say: "e", vi: "chữ y ở cuối", words: ["happy", "baby", "city"] },
    ],
    grammar: {
      title: "The long e in dream, green and happy", titleVi: "Âm i dài trong dream, green, happy",
      steps: [
        { step: "Step 1 · ea · Chữ ea", title: "ea", titleVi: "dream, sea, leaf", formula: "dr + ea + m",
          arrows: [["dr · ea · m", "dream", "ea nằm ở giữa từ."], ["s · ea", "sea", "ea nằm ở cuối từ."]],
          en: "The letters ea say a long e.", vi: "Hai chữ ea đọc thành âm i dài.", images: [img("dream"), img("sea"), img("leaf")],
          examples: [["a dream", "một giấc mơ"], ["the sea", "biển"], ["a leaf", "một chiếc lá"]] },
        { step: "Step 2 · ee · Chữ ee", title: "ee", titleVi: "green, tree, three", formula: "gr + ee + n",
          arrows: [["gr · ee · n", "green", "Hai chữ e đi cùng nhau."], ["thr · ee", "three", "thr đọc liền rồi đến ee."]],
          en: "Two letters e say the same long e.", vi: "Hai chữ ee cũng đọc như vậy.", images: [img("green"), img("tree"), img("three")],
          examples: [["a green train", "một đoàn tàu xanh"], ["a tall tree", "một cây cao"], ["three boats", "ba con thuyền"]] },
        { step: "Step 3 · y · Chữ y ở cuối", title: "y", titleVi: "happy, baby, city", formula: "happ + y",
          arrows: [["happ · y", "happy", "y ở cuối từ đọc như i dài."], ["bab · y", "baby", "city, baby cũng vậy."]],
          en: "A y at the end says a long e too.", vi: "Chữ y ở cuối từ cũng đọc là i dài.", images: [img("happy"), img("baby"), img("city")],
          examples: [["a happy day", "một ngày vui"], ["a baby", "một em bé"], ["a big city", "một thành phố lớn"]] },
      ],
      slides: [
        { step: 1, image: img("dream"), top: "Listen: ea", build: [["[plain:dr]", "dr"], ["[key:ea]", "âm i dài"], ["[plain:m]", "m"]], vi: "dream: giấc mơ", say: "d r, ee, m. dream." },
        ask(1, "[plain:s] [key:__]", "[plain:s] [key:ea]", "Chữ nào còn thiếu trong biển?", "sea: biển", "sea"),
        { step: 2, image: img("green"), top: "Listen: ee", build: [["[plain:gr]", "gr"], ["[key:ee]", "âm i dài"], ["[plain:n]", "n"]], vi: "green: màu xanh lá", say: "g r, ee, n. green." },
        ask(2, "[plain:thr] [key:__]", "[plain:thr] [key:ee]", "Chữ nào còn thiếu trong số ba?", "three: số ba", "three"),
        { step: 3, image: img("happy"), top: "Listen: y", build: [["[plain:happ]", "happ"], ["[key:y]", "âm i dài"]], vi: "happy: vui vẻ", say: "hap, ee. happy." },
        { step: 3, bad: "citee", line: "[plain:cit][key:y]", vi: "Thành phố viết là city." },
        ask(3, "[plain:bab] [key:__]", "[plain:bab] [key:y]", "Chữ nào còn thiếu trong em bé?", "baby: em bé", "baby"),
      ],
    },
    chant: {
      title: "The green train chant", titleVi: "Bài đọc nhịp đoàn tàu xanh", page: "91",
      source: "Our own practice chant, not the book’s.", sourceVi: "Bài đọc nhịp tự viết, không phải bài trong sách.",
      lines: [["Green train, green train, by the sea.", "Đoàn tàu xanh, đoàn tàu xanh, cạnh biển."],
        ["Three leaves, three leaves, on a tree.", "Ba chiếc lá, ba chiếc lá, trên cây."],
        ["A happy baby has a dream.", "Một em bé vui đang mơ."],
        ["A happy city, clean and green!", "Một thành phố vui, sạch và xanh!"]],
    },
    oops: { wrong: "grean", right: "green", tip: "green is spelled with ee.", tipVi: "green viết với ee." },
  };

  /* ================= Lesson 5: The first Thanksgiving ================= */
  const L5 = {
    id: "5", title: "The First Thanksgiving", titleVi: "Lễ Tạ Ơn đầu tiên", sub: "Read about a long journey and follow the way", subVi: "Đọc về chuyến đi xa và lần theo đường", page: "92", cols: 3, stop: img("feast"),
    words: [
      W("along", "dọc theo", "They walked along the beach.", "Họ đi dọc bãi biển."),
      W("through", "xuyên qua", "They walked through the forest.", "Họ đi xuyên qua rừng."),
      W("between", "ở giữa", "The village was between the sea and the forest.", "Ngôi làng ở giữa biển và rừng."),
      W("inside", "bên trong", "They slept inside small houses.", "Họ ngủ trong những căn nhà nhỏ."),
      W("ship", "con tàu biển", "They sailed on a ship.", "Họ đi trên một con tàu."),
      W("feast", "bữa tiệc lớn", "There was a big feast.", "Đã có một bữa tiệc lớn."),
    ],
    reading: {
      title: "The First Thanksgiving", titleVi: "Lễ Tạ Ơn đầu tiên", topic: "Who helped the new people find food?", topicVi: "Ai đã giúp những người mới đến tìm thức ăn?",
      source: "A true event from 1620–1621 in North America, told simply in our own words for this page. Not the book’s text.", sourceVi: "Sự kiện có thật năm 1620–1621 ở Bắc Mỹ, kể đơn giản bằng lời của trang này. Không phải bản trong sách.",
      paras: [
        { image: img("read-1"), en: "In 1620, a ship sailed across the sea. It was called the Mayflower. There were about one hundred passengers on it.", vi: "Năm 1620, một con tàu vượt biển. Nó tên là Mayflower. Trên tàu có khoảng một trăm hành khách." },
        { image: img("read-2"), en: "In the winter, they arrived. They walked along the beach and through the forest. It was very cold.", vi: "Họ đến nơi vào mùa đông. Họ đi dọc bãi biển và xuyên qua rừng. Trời rất lạnh." },
        { image: img("read-3"), en: "They built a village between the sea and the forest. There wasn’t much food.", vi: "Họ dựng một ngôi làng giữa biển và rừng. Không có nhiều thức ăn." },
        { image: img("read-4"), en: "In spring, the Wampanoag people helped them. A man called Squanto showed them how to plant corn.", vi: "Mùa xuân, người Wampanoag giúp họ. Một người tên Squanto chỉ cho họ cách trồng ngô." },
        { image: img("read-5"), en: "In autumn 1621, there was lots of corn. There were some ducks and some deer, too.", vi: "Mùa thu năm 1621, có rất nhiều ngô. Cũng có vài con vịt và hươu." },
        { image: img("read-6"), en: "There was a big feast, outside and inside the houses. The Wampanoag came, and they all ate together.", vi: "Đã có một bữa tiệc lớn, ngoài trời và trong nhà. Người Wampanoag đến, và mọi người cùng ăn." },
      ],
      who: [
        { line: "I sailed across the sea.", vi: "Tôi đã vượt biển.", answer: "the new people", proof: "a ship sailed across the sea", part: 1 },
        { line: "I showed them how to plant corn.", vi: "Tôi chỉ họ trồng ngô.", answer: "Squanto", proof: "Squanto showed them how to plant corn", part: 4 },
        { line: "We didn’t have much food in winter.", vi: "Mùa đông chúng tôi không có nhiều thức ăn.", answer: "the new people", proof: "There wasn’t much food.", part: 3 },
        { line: "I am one of the Wampanoag people.", vi: "Tôi là người Wampanoag.", answer: "Squanto", proof: "the Wampanoag people helped them. A man called Squanto", part: 4 },
      ],
      choices: ["the new people", "Squanto"],
    },
    grammar: {
      title: "along · through · between · inside", titleVi: "Từ chỉ đường đi và vị trí",
      steps: [
        { step: "Step 1 · Go · Đi", title: "along and through", titleVi: "dọc theo, xuyên qua", formula: "They walked + along / through + the place",
          arrows: [["walk", "walked", "Chuyện đã qua → thêm ed."], ["the beach", "along the beach", "Đi dọc một đường dài → along."], ["the forest", "through the forest", "Đi xuyên vào giữa → through."]],
          en: "Use along and through for the way you go.", vi: "Dùng along, through để nói đường đi.", images: [img("along"), img("through")],
          examples: [["They walked along the beach.", "Họ đi dọc bãi biển."], ["They walked through the forest.", "Họ đi xuyên qua rừng."]] },
        { step: "Step 2 · Where · Ở đâu", title: "between and inside", titleVi: "ở giữa, bên trong", formula: "It was + between / inside + the place",
          arrows: [["sea · village · forest", "between the sea and the forest", "Ở giữa hai thứ → between … and …"], ["the house", "inside the house", "Ở trong → inside."]],
          en: "Use between and inside for where something is.", vi: "Dùng between, inside để nói vị trí.", images: [img("between"), img("inside")],
          examples: [["The village was between the sea and the forest.", "Ngôi làng ở giữa biển và rừng."], ["They slept inside the houses.", "Họ ngủ trong nhà."]] },
      ],
      slides: [
        { step: 1, image: img("along"), top: "The way", build: [["[who:They]", "Họ"], ["[be:walked]", "đã đi"], ["[key:along]", "dọc theo"], ["[plain:the beach].", "bãi biển"]], vi: "Họ đi dọc bãi biển." },
        ask(1, "[plain:Into the trees and out again?]", "[who:They] [be:walked] [key:through] [plain:the forest].", "Đi vào rừng rồi ra phía bên kia?", "Họ đi xuyên qua rừng.", "through"),
        { step: 2, image: img("between"), top: "Where", build: [["[who:It]", "Nó"], ["[be:was]", "đã ở"], ["[key:between]", "ở giữa"], ["[plain:the sea and the forest].", "biển và rừng"]], vi: "Nó ở giữa biển và rừng." },
        ask(2, "[plain:Where did they sleep?]", "[who:They] [be:slept] [key:inside] [plain:the houses].", "Họ ngủ ở đâu?", "Họ ngủ trong nhà.", "inside"),
      ],
    },
    oops: { right: "Say thank you to the people who help you.", rightVi: "Hãy cảm ơn những người giúp mình.", tip: "Friends share food.", tipVi: "Bạn bè chia sẻ thức ăn.", image: img("read-6") },
  };

  /* ================= Lesson 6: listen, speak and write ================= */
  const L6 = {
    id: "6", title: "Then and now", titleVi: "Xưa và nay", sub: "Listen about life long ago, then write two paragraphs", subVi: "Nghe về cuộc sống ngày xưa rồi viết hai đoạn", page: "93", cols: 3, stop: img("then-street"),
    words: [
      W("house", "ngôi nhà", "There was a small house.", "Đã có một ngôi nhà nhỏ."),
      W("farm", "nông trại", "There was a farm.", "Đã có một nông trại."),
      W("fire", "bếp lửa", "There was a warm fire.", "Đã có bếp lửa ấm."),
      W("candle", "cây nến", "There were some candles.", "Đã có vài cây nến."),
      W("well", "cái giếng", "There was a well for water.", "Đã có một cái giếng lấy nước."),
      W("forest", "khu rừng", "There was a big forest.", "Đã có một khu rừng lớn."),
    ],
    listening: {
      title: "Which picture?", titleVi: "Bức tranh nào?",
      note: "Listen, then tap the picture that matches.", noteVi: "Nghe rồi chạm vào bức tranh đúng.",
      source: "Our own listening clues, read aloud by the browser. Not the book’s recording.", sourceVi: "Câu gợi ý tự viết, trình duyệt đọc. Không phải băng của sách.",
      frames: [
        { image: img("frame-1"), en: "There was a small wooden house next to a big tree.", vi: "Có một ngôi nhà gỗ nhỏ cạnh một cây to." },
        { image: img("frame-2"), en: "There were two children. They carried water from the well.", vi: "Có hai đứa trẻ. Các bạn xách nước từ giếng." },
        { image: img("frame-3"), en: "There was a fire. A woman cooked soup inside the house.", vi: "Có bếp lửa. Một người phụ nữ nấu súp trong nhà." },
        { image: img("frame-4"), en: "There were some candles on the table at night.", vi: "Buổi tối có vài cây nến trên bàn." },
        { image: img("frame-5"), en: "There was a farm with lots of corn.", vi: "Có một nông trại với rất nhiều ngô." },
        { image: img("frame-6"), en: "There weren’t any cars. A man walked through the forest.", vi: "Không có ô tô nào. Một người đàn ông đi xuyên qua rừng." },
      ],
    },
    writing: {
      title: "My town then and now", titleVi: "Thị trấn của em xưa và nay", page: "93",
      note: "Choose, then copy your two paragraphs into your notebook.", noteVi: "Chọn xong thì chép hai đoạn vào vở.",
      image: img("writing"),
      slots: [
        { group: "then", frame: "A long time ago, there was a ___.", vi: "Ngày xưa có một …", choices: ["farm", "ferry", "trolley", "well"] },
        { group: "then", frame: "There weren’t any ___.", vi: "Không có … nào.", choices: ["cars", "planes", "taxis", "buses"] },
        { group: "now", frame: "Now there is a ___.", vi: "Bây giờ có một …", choices: ["bridge", "station", "museum", "school"] },
        { group: "now", frame: "There are lots of ___.", vi: "Có rất nhiều …", choices: ["cars", "people", "motorcycles", "buses"] },
      ],
    },
    grammar: {
      title: "Two paragraphs: then and now", titleVi: "Hai đoạn văn: xưa và nay",
      steps: [
        { step: "Step 1 · Then · Ngày xưa", title: "A long time ago, there was …", titleVi: "Đoạn 1: chuyện ngày xưa", formula: "A long time ago, + there was / there were …",
          arrows: [["new idea", "new paragraph", "Ý mới → xuống dòng, viết đoạn mới."], ["there is", "there was", "Đoạn ngày xưa dùng was, were."]],
          en: "Put all the old things in the first paragraph.", vi: "Gom mọi chuyện ngày xưa vào đoạn một.", image: img("then-street"),
          examples: [["A long time ago, there was a farm.", "Ngày xưa có một nông trại."], ["There weren’t any cars.", "Không có ô tô nào."]] },
        { step: "Step 2 · Now · Ngày nay", title: "Now there is …", titleVi: "Đoạn 2: chuyện bây giờ", formula: "Now + there is / there are …",
          arrows: [["A long time ago", "Now", "Đổi thời gian → sang đoạn mới."], ["there was", "there is", "Đoạn bây giờ dùng is, are."]],
          en: "Put all the new things in the second paragraph.", vi: "Gom mọi chuyện bây giờ vào đoạn hai.", image: img("now-street"),
          examples: [["Now there is a school.", "Bây giờ có một ngôi trường."], ["There are lots of motorcycles.", "Có rất nhiều xe máy."]] },
      ],
      slides: [
        { step: 1, image: img("then-street"), top: "Paragraph 1: then", build: [["[key:A long time ago],", "ngày xưa"], ["[who:there] [be:was]", "đã có"], ["[plain:a farm].", "một nông trại"]], vi: "Ngày xưa có một nông trại." },
        ask(1, "[plain:A long time ago … (no cars)]", "[who:There] [be:weren’t] [plain:any cars].", "Ngày xưa … (không có ô tô)", "Không có ô tô nào.", "then-street"),
        { step: 2, image: img("now-street"), top: "Paragraph 2: now", build: [["[key:Now]", "bây giờ"], ["[who:there] [be:is]", "có"], ["[plain:a school].", "một ngôi trường"]], vi: "Bây giờ có một ngôi trường." },
        { step: 2, bad: "Now there was a school.", line: "[key:Now] [who:there] [be:is] [plain:a school].", vi: "Bây giờ thì dùng is." },
        ask(2, "[plain:Now … (lots of motorcycles)]", "[who:There] [be:are] [plain:lots of motorcycles].", "Bây giờ … (rất nhiều xe máy)", "Có rất nhiều xe máy.", "now-street"),
      ],
    },
    oops: { wrong: "A long time ago there is a farm.", right: "A long time ago there was a farm.", tip: "Long ago takes was.", tipVi: "Ngày xưa dùng was." },
  };

  const lessons = [L1, L2, L3, L4, L5, L6];

  /* ---------- the big review ---------- */
  const collectWords = [
    ["ferry", "phà"], ["bus", "xe buýt"], ["helicopter", "trực thăng"], ["motorcycle", "xe máy"], ["plane", "máy bay"], ["taxi", "xe taxi"],
    ["train", "tàu hỏa"], ["trolley", "xe điện"], ["bike", "xe đạp"], ["green", "màu xanh lá"], ["ship", "con tàu biển"], ["house", "ngôi nhà"],
  ].map(([word, vi]) => ({ word, vi, image: img(word) }));

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a ferry", options: ["a ferry", "a train", "a taxi"], image: "assets/img/ferry.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a helicopter", options: ["a helicopter", "a plane", "a motorcycle"], image: "assets/img/helicopter.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a trolley", options: ["a trolley", "a bus", "a ferry"], image: "assets/img/trolley.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What is it?", answer: "a motorcycle", options: ["a motorcycle", "a taxi", "a helicopter"], image: "assets/img/motorcycle.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "You pay the driver and the car takes you home. What is it?", answer: "a taxi", options: ["a taxi", "a train", "a trolley"] },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "It flies and it has big wings. What is it?", answer: "a plane", options: ["a plane", "a ferry", "a bus"] },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "There ___ two buses.", answer: "are", options: ["are", "is", "am"], image: "assets/img/bus.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: There’s a train.", answer: "True", image: "assets/img/train.webp" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: There’s a ferry.", answer: "True", image: "assets/img/ferry.webp" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "Who was the driver of the trolley?", passage: "Grandpa Tu: I was the driver. Ben: Wow! Ding, ding!", answer: "Grandpa Tu", options: ["Grandpa Tu", "Ben", "Linh"], hint: "Read who says “I was …”." },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What does Linh find?", passage: "Linh: There’s a cap under the seat! Grandpa Tu: My old cap! Ben: You look great, Grandpa Tu! Grandpa Tu: Thank you. What a happy day!", answer: "a cap", options: ["a cap", "a ticket", "a bus"], hint: "There’s … under the seat!" },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "It flies, but it isn’t a plane. It’s a ___. (trực thăng)", answer: "helicopter", image: "assets/img/helicopter.webp", accept: ["helicopter"] },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Make a sentence.", answer: "There are two trains.", words: ["There", "are", "two", "trains."], image: "assets/img/train.webp" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "There ___ a ferry yesterday.", answer: "was", options: ["was", "were", "is"], image: "assets/img/yesterday.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "There ___ two buses last week.", answer: "were", options: ["were", "was", "are"], image: "assets/img/last-week.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "There ___ a bridge a long time ago.", answer: "wasn’t", options: ["wasn’t", "weren’t", "isn’t"], image: "assets/img/then-river.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "There weren’t ___ taxis.", answer: "any", options: ["any", "a", "some"], image: "assets/img/then-street.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "___ there a helicopter? Yes, there was.", answer: "Was", options: ["Was", "Were", "Is"], image: "assets/img/room-blue.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "___ there any trolleys? No, there weren’t.", answer: "Were", options: ["Were", "Was", "Are"], image: "assets/img/room-red.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Which word tells about the past?", answer: "last year", options: ["last year", "now", "today"] },
    { id: "l2-08", lesson: "2", mode: "tf", prompt: "True or False: There was a plane in the yellow room.", answer: "True", image: "assets/img/room-yellow.webp" },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: There were buses in the green room.", answer: "False", image: "assets/img/room-green.webp" },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "is → ___ (past)", answer: "was", accept: ["was"], image: "assets/img/yesterday.webp", hint: "One thing." },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "There ___ three planes last year.", answer: "were", accept: ["were"], image: "assets/img/plane.webp", hint: "Three is more than one." },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Make a sentence.", answer: "There was a taxi last night.", words: ["There", "was", "a", "taxi", "last", "night."], image: "assets/img/last-night.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Make a sentence.", answer: "There weren’t any buses.", words: ["There", "weren’t", "any", "buses."], image: "assets/img/then-station.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "There were ___ bikes. (a very big number)", answer: "lots of", options: ["lots of", "any", "a"], image: "assets/img/bike.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "There were ___ boats. (a few)", answer: "some", options: ["some", "any", "a"], image: "assets/img/boat.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "There weren’t ___ cars.", answer: "any", options: ["any", "some", "lots"], image: "assets/img/car.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "Were there ___ horses?", answer: "any", options: ["any", "a", "much"], image: "assets/img/horse.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "___ there lots of people?", answer: "Were", options: ["Were", "Was", "Is"], image: "assets/img/people.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "There ___ a cart.", answer: "was", options: ["was", "were", "are"], image: "assets/img/cart.webp" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: There weren’t any taxis in the old street.", answer: "True", image: "assets/img/then-street.webp" },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: There was a bridge over the old river.", answer: "False", image: "assets/img/then-river.webp" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "There were ___ of people.", answer: "lots", accept: ["lots"], image: "assets/img/people.webp", hint: "A very big number." },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "There ___ any cars a long time ago. (were not)", answer: "weren’t", image: "assets/img/car.webp", accept: ["weren’t", "weren't"] },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Make a sentence.", answer: "There were some horses.", words: ["There", "were", "some", "horses."], image: "assets/img/horse.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Make a sentence.", answer: "Were there any boats?", words: ["Were", "there", "any", "boats?"], image: "assets/img/boat.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has ea?", answer: "sea", options: ["sea", "tree", "baby"], image: "assets/img/sea.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word has ee?", answer: "tree", options: ["tree", "leaf", "city"], image: "assets/img/tree.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word ends with y?", answer: "city", options: ["city", "green", "dream"], image: "assets/img/city.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Choose the letters: dr__m", answer: "ea", options: ["ea", "ee", "ai"], image: "assets/img/dream.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Choose the letters: thr__", answer: "ee", options: ["ee", "ea", "ey"], image: "assets/img/three.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Choose the letter: happ_", answer: "y", options: ["y", "a", "o"], image: "assets/img/happy.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word has the same sound as leaf?", answer: "green", options: ["green", "baby", "train"], image: "assets/img/leaf.webp", hint: "ea = ee" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which spelling is right?", answer: "baby", options: ["baby", "babee", "babey"], image: "assets/img/baby.webp", hint: "It ends with y." },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "green", accept: ["green"], image: "assets/img/green.webp", hint: "A colour. It has ee." },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "dream", accept: ["dream"], image: "assets/img/dream.webp", hint: "You see it when you sleep. It has ea." },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "baby", accept: ["baby"], image: "assets/img/baby.webp", hint: "Very, very young. It ends with y." },
    { id: "l4-12", lesson: "4", mode: "scramble", prompt: "Make a sentence.", answer: "The train is green.", words: ["The", "train", "is", "green."], image: "assets/img/green.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What was the Mayflower?", passage: "In 1620, a ship sailed across the sea. It was called the Mayflower. There were about one hundred passengers on it.", answer: "a ship", options: ["a ship", "a village", "a forest"], hint: "Read the first two sentences." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Where did they walk?", passage: "In the winter, they arrived. They walked along the beach and through the forest. It was very cold.", answer: "along the beach", options: ["along the beach", "along the river", "inside the ship"], hint: "Find the word walked." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "They walked ___ the forest.", answer: "through", options: ["through", "inside", "on"], image: "assets/img/through.webp" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Where was the village?", passage: "They built a village between the sea and the forest. There wasn’t much food.", answer: "between the sea and the forest", options: ["between the sea and the forest", "inside the forest", "next to a city"], hint: "Read the first sentence." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "It’s cold, so they sleep ___ the house.", answer: "inside", options: ["inside", "along", "between"], image: "assets/img/inside.webp" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Who showed them how to plant corn?", passage: "In spring, the Wampanoag people helped them. A man called Squanto showed them how to plant corn.", answer: "Squanto", options: ["Squanto", "Grandpa Tu", "Ben"] },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "How many passengers were on the Mayflower?", passage: "In 1620, a ship sailed across the sea. It was called the Mayflower. There were about one hundred passengers on it.", answer: "about one hundred", options: ["about one hundred", "about twenty", "about one thousand"], hint: "Read the last sentence." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: There wasn’t much food in the first winter.", passage: "In the winter, they arrived. They walked along the beach and through the forest. It was very cold. They built a village between the sea and the forest. There wasn’t much food.", answer: "True", hint: "Read the last sentence." },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: The Wampanoag people came to the feast.", passage: "There was a big feast, outside and inside the houses. The Wampanoag came, and they all ate together.", answer: "True" },
    { id: "l5-10", lesson: "5", mode: "blank", prompt: "There was lots of food and they all ate together. It was a big ___. (bữa tiệc lớn)", answer: "feast", image: "assets/img/feast.webp", accept: ["feast"] },
    { id: "l5-11", lesson: "5", mode: "scramble", prompt: "Make a sentence.", answer: "They walked through the forest.", words: ["They", "walked", "through", "the", "forest."], image: "assets/img/through.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Which sentence matches?", answer: "There was a small wooden house.", options: ["There was a small wooden house.", "There was a big ship.", "There was a plane."], image: "assets/img/frame-1.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Which sentence matches?", answer: "There were some candles.", options: ["There were some candles.", "There were some taxis.", "There was a ferry."], image: "assets/img/frame-4.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Which sentence matches?", answer: "There was a farm with lots of corn.", options: ["There was a farm with lots of corn.", "There was a station.", "There weren’t any plants."], image: "assets/img/frame-5.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Which starts the “then” paragraph?", answer: "A long time ago,", options: ["A long time ago,", "Now", "Today"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "A new idea starts a new ___.", answer: "paragraph", options: ["paragraph", "letter", "word"] },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Now there ___ a big school here.", answer: "is", options: ["is", "was", "were"], image: "assets/img/now-street.webp" },
    { id: "l6-07", lesson: "6", mode: "tf", prompt: "True or False: There weren’t any cars.", passage: "There weren’t any cars. A man walked through the forest.", answer: "True", hint: "Read the first sentence." },
    { id: "l6-08", lesson: "6", mode: "blank", prompt: "A long time ago, there ___ a well.", answer: "was", accept: ["was"], image: "assets/img/well.webp", hint: "Long ago, one thing." },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "Now there ___ lots of people.", answer: "are", accept: ["are"], image: "assets/img/now-station.webp", hint: "Now, many." },
    { id: "l6-10", lesson: "6", mode: "scramble", prompt: "Make a sentence.", answer: "There was a warm fire.", words: ["There", "was", "a", "warm", "fire."], image: "assets/img/fire.webp" },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Make a sentence.", answer: "Now there is a school.", words: ["Now", "there", "is", "a", "school."], image: "assets/img/now-street.webp" },
    { id: "l6-12", lesson: "6", mode: "mc", prompt: "How did the children get water?", passage: "There were two children. They carried water from the well.", answer: "They carried it from the well.", options: ["They carried it from the well.", "They walked to the sea.", "They cooked it."], hint: "Find the word water." },
    /* mixed */
    { id: "lm-01", lesson: "mix", mode: "mc", prompt: "___ there any trolleys yesterday?", answer: "Were", options: ["Were", "Was", "Did"], image: "assets/img/trolley.webp" },
    { id: "lm-02", lesson: "mix", mode: "mc", prompt: "There are lots of ___.", answer: "motorcycles", options: ["motorcycles", "motorcycle", "a motorcycle"], image: "assets/img/motorcycle.webp" },
    { id: "lm-03", lesson: "mix", mode: "mc", prompt: "Which one flies?", answer: "helicopter", options: ["helicopter", "ferry", "trolley"], image: "assets/img/helicopter.webp" },
    { id: "lm-04", lesson: "mix", mode: "tf", prompt: "True or False: A ferry goes on water.", answer: "True", image: "assets/img/ferry.webp" },
    { id: "lm-05", lesson: "mix", mode: "mc", prompt: "Which word has ee?", answer: "three", options: ["three", "sea", "happy"], image: "assets/img/three.webp" },
    { id: "lm-06", lesson: "mix", mode: "blank", prompt: "There weren’t ___ trolleys.", answer: "any", accept: ["any"], image: "assets/img/trolley.webp" },
    { id: "lm-07", lesson: "mix", mode: "scramble", prompt: "Make a sentence.", answer: "There were lots of bikes.", words: ["There", "were", "lots", "of", "bikes."], image: "assets/img/bike.webp" },
    { id: "lm-08", lesson: "mix", mode: "scramble", prompt: "Make a sentence.", answer: "Was there a train?", words: ["Was", "there", "a", "train?"], image: "assets/img/train.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit11-ticket-to-yesterday", title: "Ticket to Yesterday", titleWords: ["Ticket to", "Yesterday"], course: "Family and Friends 3, Unit 11" },
    design: {
      concept: "a transport museum drawn as mid-century screen-print travel posters: the child holds a ticket to yesterday and compares how places were then with how they are now",
      navigation: "a museum ticket along the bottom edge of the screen: six tear-off stubs that get punched one by one, then stubs for the last hall, the desk and the games",
      signature: "a then-and-now time lever that wipes one picture into the other while the sentences change from there was to there is; dust cloths over exhibits; a split-flap board for the grammar",
      fonts: ["Paytone One", "Quicksand"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent4, colors.accent3, colors.paper],
      motifs: ["tear-off tickets", "split-flap departure board", "screen-print posters"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A poster of a transport museum hall with an old trolley, a plane hanging from the roof and two children holding tickets",
      line: "What was there a long time ago? Take your ticket and see.", lineVi: "Ngày xưa có gì? Cầm vé và đi xem nào.", start: "Get your ticket", focus: "50% 50%" },
    guide: { name: "Grandpa Tu", image: img("guide"), alt: "Grandpa Tu, an old trolley driver, smiling and holding a ticket punch", hello: "Answer a question and I will punch your ticket!", helloVi: "Trả lời đúng là ông bấm vé cho!" },
    pairs: PAIRS,
    lessons,
    questions: QUESTIONS,
    final: {
      intro: "Punch all twelve holes in your ticket by answering questions from the whole unit.", introVi: "Trả lời câu hỏi cả bài để bấm đủ mười hai lỗ trên vé.",
      stop: img("hero"),
      summary: [
        { lesson: "On the move", lessonVi: "Xe cộ quanh ta", cue: "What’s in the room?", cueVi: "Trong phòng có gì?", reply: "There’s a helicopter.", replyVi: "Có một chiếc trực thăng.", key: "There’s a … / There are …s", keyVi: "Một: There’s a … / Nhiều: There are …s" },
        { lesson: "Yesterday at the museum", lessonVi: "Hôm qua ở bảo tàng", cue: "Was there a ferry?", cueVi: "Có phà không?", reply: "Yes, there was.", replyVi: "Có.", key: "There was · There were", keyVi: "Một: was · Nhiều: were" },
        { lesson: "Lots, some, any", lessonVi: "Nhiều, vài, chẳng có", cue: "Were there any cars?", cueVi: "Có ô tô nào không?", reply: "No, there weren’t.", replyVi: "Không có.", key: "lots of · some · any", keyVi: "rất nhiều · vài · (không) nào" },
        { lesson: "ea, ee and y", lessonVi: "Âm i dài", cue: "dream · green · happy", cueVi: "giấc mơ · xanh lá · vui", reply: "sea · tree · city", replyVi: "biển · cây · thành phố", key: "ea, ee and y say a long e.", keyVi: "ea, ee và y đọc là i dài." },
        { lesson: "The First Thanksgiving", lessonVi: "Lễ Tạ Ơn đầu tiên", cue: "Where was the village?", cueVi: "Ngôi làng ở đâu?", reply: "Between the sea and the forest.", replyVi: "Giữa biển và rừng.", key: "along · through · between · inside", keyVi: "dọc theo · xuyên qua · ở giữa · bên trong" },
        { lesson: "Then and now", lessonVi: "Xưa và nay", cue: "What was there a long time ago?", cueVi: "Ngày xưa có gì?", reply: "There was a farm.", replyVi: "Có một nông trại.", key: "Then: was, were · Now: is, are", keyVi: "Xưa: was, were · Nay: is, are" },
      ],
      stories: [
        { title: "The old trolley", titleVi: "Chiếc xe điện cũ", right: ["Ben", "Grandpa Tu"], lines: L1.story.panels.flatMap((p) => p.lines) },
      ],
    },
    collect: {
      lock: "holes", items: collectWords,
      board: "{n} of {total} holes punched", boardVi: "Đã bấm {n}/{total} lỗ",
      got: "Punch! The {word} is yours.", gotVi: "Bấm! Em đã có {vi}.",
      all: "Your ticket is full. Well travelled!", allVi: "Vé đã bấm kín. Em đi giỏi lắm!",
      some: "Keep travelling.", someVi: "Đi tiếp nhé.", again: "Take a new ticket", againVi: "Lấy vé mới",
      how: "Answer to punch the next hole.", howVi: "Trả lời để bấm lỗ tiếp theo.", finish: "Ticket checked", cheerAll: "Museum expert!", cheerSome: "Good visit!",
    },
  };
})();
