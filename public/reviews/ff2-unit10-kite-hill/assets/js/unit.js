/* Kite Hill Weather, Family and Friends 2 Unit 10 “It’s hot today!” (Student Book pages 80–86).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/kite.js.
   Words, sentences and characters follow the Cali English reminder sheets for FF2 U10 (Lessons 1–6 and Fluency Time).
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one window card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#353a86", accent1: "#ffc531", accent2: "#1c69b0", accent3: "#ff8a5c", accent4: "#1b744d", paper: "#f2f8ff", ink: "#14223c" };

  /* ---------- lesson 1: the little story ---------- */
  const hill = {
    title: "Billy’s sun hat", titleVi: "Chiếc mũ che nắng của Billy", right: ["Grace"],
    panels: [
      { image: img("story-1"), alt: "Billy and Grace run onto a sunny hill; Billy wears a sun hat", lines: [
        ["Billy", "Look! It’s sunny.", "Nhìn này! Trời nắng."],
        ["Grace", "Yes, it is. Let’s go outside!", "Đúng vậy. Ra ngoài thôi!"]] },
      { image: img("story-2"), alt: "A strong wind blows Billy’s sun hat into the air", lines: [
        ["Grace", "Oh! It’s windy now.", "Ôi! Bây giờ trời có gió."],
        ["Billy", "My sun hat is flying!", "Mũ che nắng của tớ đang bay!"]] },
      { image: img("story-3"), alt: "Dark clouds and rain; Grace holds her umbrella over both children", lines: [
        ["Billy", "Now it’s raining!", "Giờ trời lại mưa!"],
        ["Grace", "Here’s my umbrella. Let’s go home.", "Dù của tớ đây. Về nhà thôi."]] },
      { image: img("story-4"), alt: "Billy and Grace look out of a window at the rain", lines: [
        ["Grace", "Is it sunny now?", "Bây giờ trời có nắng không?"],
        ["Billy", "No, it isn’t. It’s raining.", "Không. Trời đang mưa."]] },
    ],
  };

  /* ---------- lesson 5: the weather report ---------- */
  const report = {
    title: "Here is the weather", titleVi: "Bản tin thời tiết", right: [],
    panels: [
      { image: img("report-1"), alt: "Early morning: the clock shows six, Rosy is in her coat in the frosty garden", lines: [
        ["Rosy", "It’s six o’clock in the morning. It’s very cold outside. Put on your coat.", "Sáu giờ sáng. Bên ngoài rất lạnh. Hãy mặc áo khoác."]] },
      { image: img("report-2"), alt: "Nine o’clock: rain falls on the street", lines: [
        ["Rosy", "At nine o’clock, it’s raining. Put on your coat.", "Lúc chín giờ, trời mưa. Hãy mặc áo khoác."]] },
      { image: img("report-3"), alt: "Two o’clock: a hot bright afternoon in the park", lines: [
        ["Rosy", "At two o’clock in the afternoon, it’s hot. Put on your sun hat.", "Hai giờ chiều, trời nóng. Hãy đội mũ che nắng."]] },
      { image: img("report-4"), alt: "Seven o’clock: an evening wind bends the trees", lines: [
        ["Rosy", "At seven o’clock in the evening, it’s windy.", "Bảy giờ tối, trời có gió."]] },
      { image: img("report-5"), alt: "Night: snow falls on the houses", lines: [
        ["Rosy", "At night, it’s snowing.", "Vào ban đêm, trời có tuyết."]] },
    ],
  };

  /* ---------- fluency time: making plans ---------- */
  const plans = {
    title: "Are you free?", titleVi: "Bạn rảnh không?", right: ["Grace"],
    panels: [
      { image: img("plan-1"), alt: "At the school gate Tim asks Grace to play; Grace has a music book", lines: [
        ["Tim", "Are you free after school today?", "Hôm nay tan học bạn rảnh không?"],
        ["Grace", "Sorry, I’m not free today.", "Xin lỗi, hôm nay tớ không rảnh."]] },
      { image: img("plan-2"), alt: "Tim points at Tuesday on a wall calendar with no words; Grace smiles", lines: [
        ["Tim", "How about Tuesday?", "Thứ Ba thì sao?"],
        ["Grace", "Yes, that’s fine. I’ll ask my mom.", "Được đó. Tớ sẽ hỏi mẹ."]] },
      { image: img("plan-3"), alt: "Tim and Grace throw a ball to each other in the garden while Grace’s mom waves", lines: [
        ["Grace", "My mom says yes! Let’s play catch.", "Mẹ tớ đồng ý rồi! Chơi ném bắt bóng nào."],
        ["Tim", "Great!", "Tuyệt!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Monday · Weather words (page 80) ---------- */
    {
      id: "1", title: "Weather words", titleVi: "Từ chỉ thời tiết", sub: "Say six kinds of weather, and the weather on a day.", subVi: "Nói sáu kiểu thời tiết và thời tiết của một ngày.",
      day: "Monday", dayVi: "Thứ Hai", sky: "sun", stop: img("sunny"), page: 80, cols: 3,
      words: [
        w("sunny", "có nắng", "sunny", "It’s sunny on Monday.", "Thứ Hai trời nắng."),
        w("raining", "đang mưa", "raining", "It’s raining on Tuesday.", "Thứ Ba trời mưa."),
        w("windy", "có gió", "windy", "It’s windy today.", "Hôm nay trời có gió."),
        w("snowing", "đang có tuyết", "snowing", "It’s snowing on Thursday.", "Thứ Năm trời có tuyết."),
        w("hot", "nóng", "hot", "It’s hot on Friday.", "Thứ Sáu trời nóng."),
        w("cold", "lạnh", "cold", "It’s cold today.", "Hôm nay trời lạnh."),
      ],
      grammar: { title: "Say the weather", titleVi: "Nói về thời tiết", steps: [
        { step: "Step 1 · It’s … · Trời …", title: "It’s + weather", titleVi: "It’s + thời tiết", formula: "It’s + weather word",
          arrows: [["sunny", "It’s sunny.", "Thêm It’s trước từ chỉ thời tiết."], ["hot", "It’s hot.", "It’s = It is."]],
          en: "Start with It’s.", vi: "Bắt đầu bằng It’s.", image: img("sunny"),
          examples: [["It’s sunny.", "Trời nắng."], ["It’s cold.", "Trời lạnh."]] },
        { step: "Step 2 · -ing · Đang …", title: "Rain and snow", titleVi: "Mưa và tuyết", formula: "It’s + verb + ing",
          arrows: [["rain", "raining", "Đang rơi → thêm ing."], ["snow", "snowing", "Đang rơi → thêm ing."]],
          en: "Rain and snow take -ing.", vi: "Mưa và tuyết đang rơi thì thêm -ing.", image: img("raining"),
          examples: [["It’s raining.", "Trời đang mưa."], ["It’s snowing.", "Trời đang có tuyết."]] },
        { step: "Step 3 · on · Vào", title: "Say the day", titleVi: "Nói ngày", formula: "It’s + weather + on + day",
          arrows: [["It’s windy.", "It’s windy on Monday.", "Nói ngày → thêm on ở cuối."]],
          en: "Use on before a day.", vi: "Dùng on trước thứ trong tuần.", image: img("windy"),
          examples: [["It’s sunny on Monday.", "Thứ Hai trời nắng."], ["It’s raining on Tuesday.", "Thứ Ba trời mưa."]] },
        { step: "Step 4 · Is it …? · Có … không?", title: "Ask yes or no", titleVi: "Hỏi có hay không", formula: "Is it + weather + ? → Yes, it is. / No, it isn’t.",
          arrows: [["It’s sunny.", "Is it sunny?", "Đưa Is lên trước it để hỏi."], ["Yes", "Yes, it is.", "Đúng thì nói it is."], ["No", "No, it isn’t.", "Sai thì nói it isn’t."]],
          en: "Ask with Is it …?", vi: "Hỏi bằng Is it …?", image: img("story-4"),
          examples: [["Is it sunny? Yes, it is.", "Trời nắng không? Có."], ["Is it windy? No, it isn’t.", "Trời có gió không? Không."]] },
      ], slides: [
        { step: 1, image: img("sunny"), top: "The weather", build: [["[who:It|be:’s]", "trời thì"], ["[key:sunny].", "nắng"]], vi: "Trời nắng." },
        { step: 1, image: img("cold"), ask: { q: "[ask:What|be:’s] [who:the weather] [plain:like]?", a: "[who:It|be:’s] [key:cold]." }, vi: "Thời tiết thế nào?", aVi: "Trời lạnh." },
        { step: 2, pair: ["rain", "raining"], vi: "mưa → đang mưa", say: "rain. raining." },
        { step: 2, image: img("snowing"), build: [["[who:It|be:’s]", "trời"], ["[key:snow|plain:ing].", "đang có tuyết"]], vi: "Trời đang có tuyết." },
        { step: 2, bad: "It’s rain.", line: "[who:It|be:’s] [key:rain|plain:ing].", vi: "Đang mưa thì nói raining." },
        { step: 3, image: img("windy"), build: [["[who:It|be:’s]", "trời"], ["[key:windy]", "có gió"], ["[plain:on Monday].", "vào thứ Hai"]], vi: "Thứ Hai trời có gió." },
        { step: 4, image: img("story-4"), build: [["[be:Is]", "có phải"], ["[who:it]", "trời"], ["[key:sunny]?", "nắng"]], vi: "Trời có nắng không?" },
        { step: 4, image: img("raining"), ask: { q: "[be:Is] [who:it] [key:sunny]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Trời có nắng không?", aVi: "Không." },
      ] },
      story: hill,
      oops: { wrong: "It’s rain.", right: "It’s raining.", tip: "Say raining when the rain is falling.", tipVi: "Mưa đang rơi thì nói raining." },
    },

    /* ---------- Lesson 2 · Tuesday · What's the weather like? (page 81) ---------- */
    {
      id: "2", title: "What to put on", titleVi: "Nên mặc gì", sub: "Ask about the weather. Say what to put on.", subVi: "Hỏi về thời tiết. Nói nên mặc gì.",
      day: "Tuesday", dayVi: "Thứ Ba", sky: "rain", stop: img("umbrella"), page: 81, cols: 3,
      words: [
        w("a coat", "áo khoác", "coat", "It’s cold, so I put on my coat.", "Trời lạnh nên tớ mặc áo khoác."),
        w("a sun hat", "mũ che nắng", "sun-hat", "It’s sunny, so I put on my sun hat.", "Trời nắng nên tớ đội mũ che nắng."),
        w("an umbrella", "cái ô (dù)", "umbrella", "It’s raining, so Grace has an umbrella.", "Trời mưa nên Grace có ô."),
        w("Put on your coat.", "Hãy mặc áo khoác vào.", "put-on", "It’s cold. Put on your coat.", "Trời lạnh. Hãy mặc áo khoác.", { scene: true }),
        w("Don’t put on your coat.", "Đừng mặc áo khoác.", "dont-put-on", "It’s hot. Don’t put on your coat.", "Trời nóng. Đừng mặc áo khoác.", { scene: true }),
      ],
      grammar: { title: "Put on · Don’t put on", titleVi: "Hãy mặc · Đừng mặc", steps: [
        { step: "Step 1 · What’s …? · Thế nào?", title: "Ask about the weather", titleVi: "Hỏi về thời tiết", formula: "What’s the weather like? → It’s + weather",
          arrows: [["the weather", "What’s the weather like?", "Hỏi thời tiết thế nào."], ["windy", "It’s windy.", "Trả lời bằng It’s."]],
          en: "Ask with What’s the weather like?", vi: "Hỏi bằng What’s the weather like?", image: img("windy"),
          examples: [["What’s the weather like? It’s windy.", "Thời tiết thế nào? Trời có gió."]] },
        { step: "Step 2 · Put on · Mặc vào", title: "Say what to do", titleVi: "Nói nên làm gì", formula: "Put on + your + clothes",
          arrows: [["coat", "your coat", "Đồ của bạn → thêm your."], ["your coat", "Put on your coat.", "Bảo ai mặc → Put on đứng đầu."]],
          en: "Start with Put on.", vi: "Bắt đầu bằng Put on.", image: img("put-on"),
          examples: [["Put on your sun hat.", "Hãy đội mũ che nắng."], ["Put on your coat.", "Hãy mặc áo khoác."]] },
        { step: "Step 3 · Don’t · Đừng", title: "Say what not to do", titleVi: "Nói không nên làm gì", formula: "Don’t + put on + your + clothes",
          arrows: [["Put on your coat.", "Don’t put on your coat.", "Thêm Don’t ở đầu → đừng làm."]],
          en: "Add Don’t for no.", vi: "Thêm Don’t để nói đừng.", image: img("dont-put-on"),
          examples: [["Don’t put on your coat.", "Đừng mặc áo khoác."]] },
        { step: "Step 4 · so · Nên", title: "Say why with so", titleVi: "Dùng so: nên, vì vậy", formula: "It’s + weather + , so I + action",
          arrows: [["It’s cold.", "It’s cold, so …", "Nguyên nhân đứng trước so."], ["I put on my coat.", "so I put on my coat.", "Kết quả đứng sau so."]],
          en: "so shows what happens next.", vi: "so cho biết kết quả.", image: img("coat"),
          examples: [["It’s cold, so I put on my coat.", "Trời lạnh nên tớ mặc áo khoác."], ["It’s sunny, so I put on my sun hat.", "Trời nắng nên tớ đội mũ."]] },
      ], slides: [
        { step: 1, image: img("windy"), top: "Ask", build: [["[ask:What|be:’s]", "… gì"], ["[who:the weather]", "thời tiết"], ["[plain:like]?", "thế nào"]], vi: "Thời tiết thế nào?" },
        { step: 2, image: img("put-on"), top: "Do it", build: [["[key:Put on]", "hãy mặc"], ["[who:your]", "của bạn"], ["[plain:coat].", "áo khoác"]], vi: "Hãy mặc áo khoác vào." },
        { step: 2, image: img("sun-hat"), line: "[key:Put on] [who:your] [plain:sun hat].", vi: "Hãy đội mũ che nắng." },
        { step: 3, image: img("dont-put-on"), top: "Don’t", build: [["[be:Don’t]", "đừng"], ["[key:put on]", "mặc"], ["[plain:your coat].", "áo khoác của bạn"]], vi: "Đừng mặc áo khoác." },
        { step: 3, bad: "No put on your coat.", line: "[be:Don’t] [key:put on] [plain:your coat].", vi: "Nói đừng thì dùng Don’t." },
        { step: 4, image: img("coat"), build: [["[who:It|be:’s] [plain:cold],", "trời lạnh"], ["[ask:so]", "nên"], ["[who:I] [key:put on] [plain:my coat].", "tớ mặc áo khoác"]], vi: "Trời lạnh nên tớ mặc áo khoác." },
        { step: 1, image: img("hot"), ask: { q: "[ask:What|be:’s] [who:the weather] [plain:like]?", a: "[who:It|be:’s] [key:hot]." }, vi: "Thời tiết thế nào?", aVi: "Trời nóng." },
        { step: 3, image: img("hot"), ask: { q: "[who:It|be:’s] [plain:hot]. [key:Put on] [plain:your coat]?", a: "[plain:No!] [be:Don’t] [key:put on] [plain:your coat]." }, vi: "Trời nóng thì có mặc áo khoác không?", aVi: "Không! Đừng mặc áo khoác." },
      ] },
      builder: {
        how: "Pick the weather, then Put on or Don’t. Tap a sentence to hear it.", howVi: "Chọn thời tiết, rồi Put on hoặc Don’t. Chạm vào câu để nghe.",
        pickers: [
          { label: "The weather", labelVi: "Thời tiết", options: ["sunny", "hot", "cold", "snowing", "raining", "windy"].map((n) => ({ label: n, image: img(n) })) },
          { label: "Put on or Don’t?", labelVi: "Mặc hay đừng mặc?", options: [{ label: "Put on" }, { label: "Don’t put on" }] },
        ],
        rows: [
          ["sunny", "Trời nắng", "sun hat", "coat"], ["hot", "Trời nóng", "sun hat", "coat"], ["cold", "Trời lạnh", "coat", "sun hat"],
          ["snowing", "Trời có tuyết", "coat", "sun hat"], ["raining", "Trời mưa", "coat", "sun hat"], ["windy", "Trời có gió", "coat", "sun hat"],
        ].flatMap(([wx, wxVi, yes, no], i) => {
          const q = "[ask:What|be:’s] [who:the weather] [plain:like]?", vi = { "sun hat": ["đội mũ che nắng", "sun-hat"], coat: ["mặc áo khoác", "coat"] };
          return [
            { pick: [i, 0], q, a: `[who:It|be:’s] [plain:${wx}]. [key:Put on] [plain:your ${yes}].`, qVi: "Thời tiết thế nào?", aVi: `${wxVi}. Hãy ${vi[yes][0]}.`, image: img(vi[yes][1]) },
            { pick: [i, 1], q, a: `[who:It|be:’s] [plain:${wx}]. [be:Don’t] [key:put on] [plain:your ${no}].`, qVi: "Thời tiết thế nào?", aVi: `${wxVi}. Đừng ${vi[no][0]}.`, image: img(no === "coat" ? "dont-put-on" : "dont-put-on-hat") },
          ];
        }),
        legend: [["ask", "What"], ["who", "the weather"], ["key", "put on"], ["be", "Don’t"]],
      },
      oops: { wrong: "No put on your coat.", right: "Don’t put on your coat.", tip: "Use Don’t to say what not to do.", tipVi: "Dùng Don’t để bảo đừng làm." },
    },

    /* ---------- Lesson 3 · Wednesday · Weather fun (page 82) ---------- */
    {
      id: "3", title: "Weather fun", titleVi: "Vui chơi theo thời tiết", sub: "Say what we do in each kind of weather.", subVi: "Nói chúng ta làm gì khi thời tiết khác nhau.",
      day: "Wednesday", dayVi: "Thứ Tư", sky: "snow", stop: img("make-a-snowman"), page: 82, cols: 3,
      words: [
        w("fly a kite", "thả diều", "fly-a-kite", "When it’s windy, we fly a kite.", "Khi trời có gió, chúng tớ thả diều."),
        w("make a snowman", "đắp người tuyết", "make-a-snowman", "When it’s snowing, we make a snowman.", "Khi có tuyết, chúng tớ đắp người tuyết."),
        w("wear coats", "mặc áo khoác", "wear-coats", "We wear coats and go outside.", "Chúng tớ mặc áo khoác và ra ngoài."),
        w("go outside", "ra ngoài", "go-outside", "It’s sunny. Let’s go outside!", "Trời nắng. Ra ngoài thôi!"),
        w("go ice skating", "đi trượt băng", "go-ice-skating", "When it’s cold, we go ice skating.", "Khi trời lạnh, chúng tớ đi trượt băng."),
      ],
      grammar: { title: "What we do", titleVi: "Chúng ta làm gì", steps: [
        { step: "Step 1 · When … · Khi …", title: "Weather, then action", titleVi: "Thời tiết rồi đến hoạt động", formula: "When it’s + weather + , we + action",
          arrows: [["It’s windy.", "When it’s windy, …", "Thêm When → khi trời …"], ["fly a kite", "we fly a kite.", "Sau dấu phẩy là việc mình làm."]],
          en: "When tells the time of the action.", vi: "When nghĩa là khi.", image: img("fly-a-kite"),
          examples: [["When it’s windy, we fly a kite.", "Khi trời có gió, chúng tớ thả diều."], ["When it’s snowing, we make a snowman.", "Khi có tuyết, chúng tớ đắp người tuyết."]] },
        { step: "Step 2 · and · Và", title: "Two actions", titleVi: "Hai hoạt động", formula: "We + wear coats + and + go outside",
          arrows: [["We wear coats. We go outside.", "We wear coats and go outside.", "Nối hai việc bằng and."]],
          en: "and joins two actions.", vi: "and nối hai việc làm.", image: img("wear-coats"),
          examples: [["We wear coats and go outside.", "Chúng tớ mặc áo khoác và ra ngoài."]] },
        { step: "Step 3 · Let’s · Cùng … nào", title: "Ask a friend", titleVi: "Rủ bạn", formula: "Let’s + action",
          arrows: [["go outside", "Let’s go outside!", "Rủ bạn → thêm Let’s ở đầu."], ["make a snowman", "Let’s make a snowman.", "Sau Let’s, động từ giữ nguyên."]],
          en: "Say Let’s to ask a friend.", vi: "Nói Let’s để rủ bạn.", image: img("go-outside"),
          examples: [["It’s snowing. Let’s go outside!", "Có tuyết rồi. Ra ngoài thôi!"], ["OK! Let’s make a snowman.", "Được! Đắp người tuyết nào."]] },
      ], slides: [
        { step: 1, image: img("fly-a-kite"), top: "When?", build: [["[ask:When]", "khi"], ["[who:it|be:’s] [plain:windy],", "trời có gió"], ["[who:we] [key:fly a kite].", "chúng tớ thả diều"]], vi: "Khi trời có gió, chúng tớ thả diều." },
        { step: 1, image: img("make-a-snowman"), line: "[ask:When] [who:it|be:’s] [plain:snowing], [who:we] [key:make a snowman].", vi: "Khi có tuyết, chúng tớ đắp người tuyết." },
        { step: 1, image: img("go-ice-skating"), ask: { q: "[ask:When] [who:it|be:’s] [plain:cold], [who:we] …", a: "[key:go ice skating]." }, vi: "Khi trời lạnh, chúng tớ…", aVi: "đi trượt băng." },
        { step: 2, image: img("wear-coats"), build: [["[who:We] [key:wear coats]", "chúng tớ mặc áo khoác"], ["[ask:and]", "và"], ["[key:go outside].", "ra ngoài"]], vi: "Chúng tớ mặc áo khoác và ra ngoài." },
        { step: 3, image: img("go-outside"), top: "Let’s!", build: [["[be:Let’s]", "cùng … nào"], ["[key:go outside]!", "ra ngoài"]], vi: "Ra ngoài thôi!" },
        { step: 3, bad: "Let’s making a snowman.", line: "[be:Let’s] [key:make a snowman].", vi: "Sau Let’s không thêm -ing." },
        { step: 3, image: img("make-a-snowman"), ask: { q: "[who:It|be:’s] [plain:snowing]. [be:Let’s] …", a: "[be:Let’s] [key:make a snowman]!" }, vi: "Có tuyết rồi. Cùng…", aVi: "Đắp người tuyết nào!" },
      ] },
      oops: { wrong: "Let’s making a snowman.", right: "Let’s make a snowman.", tip: "After Let’s, use the plain verb.", tipVi: "Sau Let’s dùng động từ nguyên mẫu." },
    },

    /* ---------- Lesson 4 · Thursday · Phonics i_e (page 83) ---------- */
    {
      id: "4", title: "Magic e", titleVi: "Chữ e thần kỳ", sub: "i + e: the i says its name. bike, white, kite, line, nine.", subVi: "i + e: chữ i đọc âm dài.",
      day: "Thursday", dayVi: "Thứ Năm", sky: "wind", stop: img("kite"), page: 83, cols: 3,
      words: [
        w("bike", "xe đạp", "bike", "This is a bike.", "Đây là chiếc xe đạp."),
        w("white", "màu trắng", "white", "The snowman is white.", "Người tuyết màu trắng."),
        w("kite", "con diều", "kite", "What’s this? It’s a kite.", "Đây là gì? Đó là con diều."),
        w("line", "hàng, đường kẻ", "line", "This is a line.", "Đây là một đường kẻ."),
        w("nine", "số chín", "nine", "This is nine.", "Đây là số chín."),
      ],
      grammar: { title: "Magic e: i_e", titleVi: "Âm i dài: i_e", steps: [
        { step: "Step 1 · i_e · Âm i dài", title: "i + e says /aɪ/", titleVi: "i + e đọc là /aɪ/", formula: "i + consonant + e",
          arrows: [["kit", "kite", "Thêm e → i đọc âm dài."], ["i", "/aɪ/", "i đọc giống tên chữ cái."]],
          en: "The e makes i say its name.", vi: "Chữ e làm i đọc âm dài.", image: img("kite"),
          examples: [["kite, bike", "con diều, xe đạp"], ["line, nine", "đường kẻ, số chín"]] },
        { step: "Step 2 · quiet e · e câm", title: "The e is quiet", titleVi: "Chữ e không đọc", formula: "l + i + n + e → line",
          arrows: [["bike", "b – i – k", "Chữ e ở cuối không phát âm."], ["white", "wh – i – t", "Chữ e ở cuối không phát âm."]],
          en: "Do not say the last e.", vi: "Không đọc chữ e cuối.", image: img("line"),
          examples: [["white, nine", "màu trắng, số chín"]] },
        { step: "Step 3 · This · These", title: "One or two", titleVi: "Một hay nhiều", formula: "This is a + thing → These are two + thing + s",
          arrows: [["This is a kite.", "These are two kites.", "Hai vật → These are, thêm s."]],
          en: "One: This is. Two: These are.", vi: "Một: This is. Nhiều: These are.", image: img("bike"),
          examples: [["This is a kite.", "Đây là con diều."], ["These are two bikes.", "Đây là hai chiếc xe đạp."]] },
      ], slides: [
        { step: 1, image: img("kite"), top: "Magic e", pair: ["kit", "kite"], vi: "thêm e → i đọc âm dài", say: "kit. kite." },
        { step: 1, image: img("kite"), build: [["[plain:k]", "âm k"], ["[key:i]", "âm i dài"], ["[plain:t]", "âm t"], ["[be:e]", "e câm"]], vi: "kite: con diều", say: "kite" },
        { step: 2, image: img("bike"), line: "[plain:b|key:i|plain:k|be:e]", vi: "bike: xe đạp", say: "bike" },
        { step: 2, images: [img("line"), img("nine")], top: "Say it", line: "[plain:l|key:i|plain:n|be:e]", line2: "[plain:n|key:i|plain:n|be:e]", vi: "đường kẻ · số chín", say: "line. nine." },
        { step: 3, image: img("kite"), build: [["[who:This] [be:is]", "đây là"], ["[plain:a]", "một"], ["[key:kite].", "con diều"]], vi: "Đây là con diều." },
        { step: 3, bad: "These are two kite.", line: "[who:These] [be:are] [plain:two] [key:kite|plain:s].", vi: "Hai con diều → kites." },
        { step: 1, image: img("white"), ask: { q: "[plain:wh] + [plain:i] + [plain:t] + [plain:e] = ?", a: "[key:white]" }, vi: "Ghép lại đọc là gì?", aVi: "màu trắng" },
      ] },
      oops: { wrong: "nin", right: "nine", tip: "Add the magic e at the end.", tipVi: "Nhớ thêm chữ e ở cuối." },
    },

    /* ---------- Lesson 5 · Friday · The weather report (page 84) ---------- */
    {
      id: "5", title: "Here is the weather", titleVi: "Bản tin thời tiết", sub: "Read the report: what is the weather at each time?", subVi: "Đọc bản tin: mỗi thời điểm trời thế nào?",
      day: "Friday", dayVi: "Thứ Sáu", sky: "night", stop: img("report-3"), page: 84, cols: 3,
      words: [
        w("in the morning", "vào buổi sáng", "report-1", "It’s six o’clock in the morning.", "Sáu giờ sáng.", { scene: true }),
        w("at nine o’clock", "lúc chín giờ", "report-2", "At nine o’clock, it’s raining.", "Lúc chín giờ, trời mưa.", { scene: true }),
        w("in the afternoon", "vào buổi chiều", "report-3", "At two o’clock in the afternoon, it’s hot.", "Hai giờ chiều, trời nóng.", { scene: true }),
        w("in the evening", "vào buổi tối", "report-4", "At seven o’clock in the evening, it’s windy.", "Bảy giờ tối, trời có gió.", { scene: true }),
        w("at night", "vào ban đêm", "report-5", "At night, it’s snowing.", "Ban đêm, trời có tuyết.", { scene: true }),
      ],
      grammar: { title: "Time and weather", titleVi: "Giờ và thời tiết", steps: [
        { step: "Step 1 · o’clock · giờ", title: "Say the time", titleVi: "Nói giờ", formula: "It’s + number + o’clock + in the morning",
          arrows: [["6", "six o’clock", "Giờ đúng → thêm o’clock."], ["six o’clock", "six o’clock in the morning", "Buổi → thêm in the morning."]],
          en: "Use o’clock for the hour.", vi: "Dùng o’clock cho giờ đúng.", image: img("report-1"),
          examples: [["It’s six o’clock in the morning.", "Bây giờ là sáu giờ sáng."]] },
        { step: "Step 2 · very · rất", title: "Very cold", titleVi: "Rất lạnh", formula: "It’s + very + weather + outside",
          arrows: [["cold", "very cold", "Rất → thêm very trước."], ["very cold", "very cold outside", "Ở ngoài trời → thêm outside."]],
          en: "very makes it stronger.", vi: "very nghĩa là rất.", image: img("cold"),
          examples: [["It’s very cold outside.", "Bên ngoài rất lạnh."]] },
        { step: "Step 3 · At · Lúc", title: "Weather at a time", titleVi: "Thời tiết vào một lúc", formula: "At + time + , it’s + weather",
          arrows: [["nine o’clock", "At nine o’clock,", "Lúc mấy giờ → At đứng trước."], ["it’s raining", "At nine o’clock, it’s raining.", "Sau dấu phẩy là thời tiết."]],
          en: "Use at with a time.", vi: "Dùng at trước giờ.", image: img("report-2"),
          examples: [["At nine o’clock, it’s raining.", "Lúc chín giờ, trời mưa."], ["At night, it’s snowing.", "Ban đêm, trời có tuyết."]] },
      ], slides: [
        { step: 1, image: img("report-1"), top: "What time?", build: [["[who:It|be:’s]", "bây giờ là"], ["[key:six o’clock]", "sáu giờ"], ["[plain:in the morning].", "buổi sáng"]], vi: "Sáu giờ sáng." },
        { step: 2, image: img("cold"), build: [["[who:It|be:’s]", "trời"], ["[ask:very]", "rất"], ["[key:cold]", "lạnh"], ["[plain:outside].", "bên ngoài"]], vi: "Bên ngoài rất lạnh." },
        { step: 3, image: img("report-2"), build: [["[ask:At] [plain:nine o’clock],", "lúc chín giờ"], ["[who:it|be:’s]", "trời"], ["[key:raining].", "đang mưa"]], vi: "Lúc chín giờ, trời mưa." },
        { step: 3, image: img("report-3"), ask: { q: "[ask:What|be:’s] [who:the weather] [plain:in the afternoon]?", a: "[who:It|be:’s] [key:hot]." }, vi: "Buổi chiều trời thế nào?", aVi: "Trời nóng." },
        { step: 3, image: img("report-5"), ask: { q: "[ask:What|be:’s] [who:the weather] [plain:at night]?", a: "[who:It|be:’s] [key:snowing]." }, vi: "Ban đêm trời thế nào?", aVi: "Trời có tuyết." },
      ] },
      story: report,
      oops: { wrong: "In nine o’clock, it’s raining.", right: "At nine o’clock, it’s raining.", tip: "Use at with a time on the clock.", tipVi: "Giờ trên đồng hồ đi với at." },
    },

    /* ---------- Lesson 6 · Saturday · Weather week (page 85) ---------- */
    {
      id: "6", title: "A week of weather", titleVi: "Một tuần thời tiết", sub: "Say the weather and what someone does, with so.", subVi: "Nói thời tiết và việc làm, dùng so.",
      day: "Saturday", dayVi: "Thứ Bảy", sky: "cloud", stop: img("week-mon"), page: 85, cols: 3,
      words: [
        w("Monday", "thứ Hai", "week-mon", "It’s windy on Monday, so Tim flies a kite.", "Thứ Hai trời có gió nên Tim thả diều.", { scene: true }),
        w("Tuesday", "thứ Ba", "week-tue", "It’s snowing on Tuesday, so Ben makes a snowman.", "Thứ Ba có tuyết nên Ben đắp người tuyết.", { scene: true }),
        w("Wednesday", "thứ Tư", "week-wed", "It’s sunny on Wednesday, so Grace goes outside.", "Thứ Tư trời nắng nên Grace ra ngoài.", { scene: true }),
        w("Thursday", "thứ Năm", "week-thu", "It’s raining on Thursday, so Rosy goes home.", "Thứ Năm trời mưa nên Rosy về nhà.", { scene: true }),
        w("Friday", "thứ Sáu", "week-fri", "It’s cold on Friday, so Lily goes ice skating.", "Thứ Sáu trời lạnh nên Lily đi trượt băng.", { scene: true }),
      ],
      grammar: { title: "so · verbs · adjectives", titleVi: "so · động từ · tính từ", steps: [
        { step: "Step 1 · so I … · nên tớ …", title: "Weather, so I …", titleVi: "Thời tiết, nên tớ …", formula: "It’s + weather + , so I + verb",
          arrows: [["It’s snowing.", "It’s snowing, so …", "Thời tiết đứng trước so."], ["I make a snowman.", "so I make a snowman.", "Việc làm đứng sau so."]],
          en: "so shows what you do.", vi: "so cho biết mình làm gì.", image: img("make-a-snowman"),
          examples: [["It’s snowing, so I make a snowman.", "Có tuyết nên tớ đắp người tuyết."], ["It’s raining, so I put on my coat.", "Trời mưa nên tớ mặc áo khoác."]] },
        { step: "Step 2 · he, she + s", title: "Tim flies, Grace goes", titleVi: "Một người: thêm s", formula: "It’s + weather + , so + name + verb + s",
          arrows: [["I fly", "Tim flies", "Một người → thêm s, fly → flies."], ["I make", "Ben makes", "Một người → thêm s."], ["I go", "Grace goes", "go → goes."]],
          en: "One person: add s.", vi: "Một người thì động từ thêm s.", image: img("week-mon"),
          examples: [["It’s windy, so Tim flies a kite.", "Trời gió nên Tim thả diều."], ["It’s sunny, so Grace goes outside.", "Trời nắng nên Grace ra ngoài."]] },
        { step: "Step 3 · verb or adjective", title: "Doing word or describing word", titleVi: "Động từ hay tính từ", formula: "adjective = It’s + windy → verb = we + fly",
          arrows: [["windy, cold", "adjective", "Tả thời tiết thế nào → tính từ."], ["fly, make, go", "verb", "Việc mình làm → động từ."]],
          en: "Verbs do. Adjectives describe.", vi: "Động từ là việc làm, tính từ là từ miêu tả.", image: img("fly-a-kite"),
          examples: [["It’s windy. (windy = adjective)", "windy là tính từ."], ["We fly a kite. (fly = verb)", "fly là động từ."]] },
      ], slides: [
        { step: 1, image: img("make-a-snowman"), top: "so", build: [["[who:It|be:’s] [plain:snowing],", "có tuyết"], ["[ask:so]", "nên"], ["[who:I] [key:make a snowman].", "tớ đắp người tuyết"]], vi: "Có tuyết nên tớ đắp người tuyết." },
        { step: 2, image: img("week-mon"), top: "Tim", build: [["[who:It|be:’s] [plain:windy],", "trời có gió"], ["[ask:so]", "nên"], ["[who:Tim] [key:flie|plain:s] [plain:a kite].", "Tim thả diều"]], vi: "Trời gió nên Tim thả diều." },
        { step: 2, pair: ["I go", "she goes"], vi: "một người → goes", say: "I go. She goes." },
        { step: 2, bad: "Ben make a snowman.", line: "[who:Ben] [key:make|plain:s] [plain:a snowman].", vi: "Ben là một người → makes." },
        { step: 3, image: img("windy"), line: "[plain:windy] = [ask:adjective]", vi: "windy là tính từ (miêu tả)", say: "windy. adjective." },
        { step: 3, image: img("fly-a-kite"), line: "[key:fly] = [ask:verb]", vi: "fly là động từ (hành động)", say: "fly. verb." },
        { step: 3, image: img("cold"), ask: { q: "[plain:cold:] [plain:verb] [ask:or] [plain:adjective?]", a: "[key:adjective]" }, vi: "cold là loại từ gì?", aVi: "tính từ" },
      ] },
      builder: {
        how: "Pick the weather and who, then tap a sentence to hear it.", howVi: "Chọn thời tiết và người, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "The weather", labelVi: "Thời tiết", options: ["windy", "snowing", "sunny", "raining", "cold"].map((n) => ({ label: n, image: img(n) })) },
          { label: "Who?", labelVi: "Ai?", options: [{ label: "I" }, { label: "Tim" }] },
        ],
        rows: [
          ["windy", "Trời có gió", "[key:fly] [plain:my kite]", "[key:flie|plain:s] [plain:a kite]", "thả diều", "fly-a-kite"],
          ["snowing", "Trời có tuyết", "[key:make] [plain:a snowman]", "[key:make|plain:s] [plain:a snowman]", "đắp người tuyết", "make-a-snowman"],
          ["sunny", "Trời nắng", "[key:go] [plain:outside]", "[key:goe|plain:s] [plain:outside]", "ra ngoài", "go-outside"],
          ["raining", "Trời mưa", "[key:put on] [plain:my coat]", "[key:put|plain:s] [plain:on his coat]", "mặc áo khoác", "coat"],
          ["cold", "Trời lạnh", "[key:go] [plain:ice skating]", "[key:goe|plain:s] [plain:ice skating]", "đi trượt băng", "go-ice-skating"],
        ].flatMap(([wx, wxVi, me, tim, act, pic], i) => [me, tim].map((verb, j) => ({
          pick: [i, j], q: "[ask:What|be:’s] [who:the weather] [plain:like]?", a: `[who:It|be:’s] [plain:${wx}], [ask:so] [who:${j ? "Tim" : "I"}] ${verb}.`,
          qVi: "Thời tiết thế nào?", aVi: `${wxVi} nên ${j ? "Tim" : "tớ"} ${act}.`, image: img(pic),
        }))),
        legend: [["ask", "so"], ["who", "who"], ["key", "verb"], ["plain", "the rest"]],
      },
      oops: { wrong: "It’s windy, so Tim fly a kite.", right: "It’s windy, so Tim flies a kite.", tip: "One person: add s to the verb.", tipVi: "Một người thì động từ thêm s." },
    },

    /* ---------- Fluency Time · Sunday · Making plans (page 86) ---------- */
    {
      id: "7", title: "Making plans", titleVi: "Hẹn đi chơi", sub: "Ask a friend to play. Say yes or no politely.", subVi: "Rủ bạn chơi. Đồng ý hoặc từ chối lịch sự.",
      day: "Sunday", dayVi: "Chủ nhật", sky: "sunset", stop: img("play-catch"), page: 86, cols: 3,
      words: [
        w("free", "rảnh", "free", "Are you free after school today?", "Hôm nay tan học bạn rảnh không?"),
        w("sorry", "xin lỗi", "sorry", "Sorry, I’m not free today.", "Xin lỗi, hôm nay tớ không rảnh."),
        w("ask", "hỏi, xin phép", "ask", "I’ll ask my mom.", "Tớ sẽ hỏi mẹ."),
        w("play catch", "chơi ném bắt bóng", "play-catch", "Let’s play catch on Tuesday.", "Thứ Ba chơi ném bắt bóng nhé."),
        w("fine", "được, ổn", "fine", "Yes, that’s fine.", "Được đó."),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask a friend", titleVi: "Rủ bạn", formula: "Are you free + after school + today?",
          arrows: [["You are free.", "Are you free?", "Đưa Are lên đầu để hỏi."], ["Are you free?", "Are you free after school today?", "Thêm lúc nào ở cuối."]],
          en: "Ask if your friend is free.", vi: "Hỏi bạn có rảnh không.", image: img("plan-1"),
          examples: [["Are you free after school today?", "Hôm nay tan học bạn rảnh không?"]] },
        { step: "Step 2 · No · Từ chối", title: "Say no kindly", titleVi: "Từ chối lịch sự", formula: "Sorry, + I’m not free + today",
          arrows: [["No.", "Sorry, I’m not free today.", "Nói Sorry trước cho lịch sự."]],
          en: "Say Sorry first.", vi: "Nói Sorry trước.", image: img("sorry"),
          examples: [["Sorry, I’m not free today.", "Xin lỗi, hôm nay tớ không rảnh."]] },
        { step: "Step 3 · New day · Ngày khác", title: "Try another day", titleVi: "Đề nghị ngày khác", formula: "How about + day + ?",
          arrows: [["Tuesday", "How about Tuesday?", "Đề nghị ngày khác bằng How about."]],
          en: "Ask about a new day.", vi: "Đề nghị một ngày khác.", image: img("plan-2"),
          examples: [["How about Tuesday?", "Thứ Ba thì sao?"]] },
        { step: "Step 4 · Yes · Đồng ý", title: "Say yes", titleVi: "Đồng ý", formula: "Yes, that’s fine. + I’ll ask my mom",
          arrows: [["Yes.", "Yes, that’s fine.", "Đồng ý với ngày đó."], ["I ask.", "I’ll ask my mom.", "I’ll = I will: tớ sẽ."]],
          en: "Agree, then ask a parent.", vi: "Đồng ý rồi xin phép bố mẹ.", image: img("plan-3"),
          examples: [["Yes, that’s fine.", "Được đó."], ["I’ll ask my mom.", "Tớ sẽ hỏi mẹ."]] },
      ], slides: [
        { step: 1, image: img("plan-1"), top: "Ask", build: [["[be:Are]", "có … không"], ["[who:you]", "bạn"], ["[key:free]", "rảnh"], ["[plain:after school today]?", "sau giờ học hôm nay"]], vi: "Hôm nay tan học bạn rảnh không?" },
        { step: 2, image: img("sorry"), build: [["[key:Sorry],", "xin lỗi"], ["[who:I|be:’m] [plain:not free today].", "hôm nay tớ không rảnh"]], vi: "Xin lỗi, hôm nay tớ không rảnh." },
        { step: 3, image: img("plan-2"), build: [["[ask:How about]", "… thì sao"], ["[key:Tuesday]?", "thứ Ba"]], vi: "Thứ Ba thì sao?" },
        { step: 4, image: img("fine"), line: "[plain:Yes,] [who:that|be:’s] [key:fine].", vi: "Được đó." },
        { step: 4, image: img("ask"), line: "[who:I|be:’ll] [key:ask] [plain:my mom].", vi: "Tớ sẽ hỏi mẹ." },
        { step: 1, image: img("free"), ask: { q: "[be:Are] [who:you] [key:free] [plain:today]?", a: "[plain:Sorry, I’m not.] [plain:How about Tuesday?]" }, vi: "Hôm nay bạn rảnh không?", aVi: "Xin lỗi, không. Thứ Ba được không?" },
      ] },
      story: plans,
      oops: { wrong: "You are free today?", right: "Are you free today?", tip: "In a question, Are comes first.", tipVi: "Câu hỏi thì Are đứng đầu." },
    },
  ];

  /* ---------- questions ---------- */
  const q = [];
  const pic = (n) => ({ image: img(n) });

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What’s the weather like?", answer: "It’s sunny.", options: ["It’s sunny.", "It’s raining.", "It’s snowing."], image: "assets/img/sunny.webp", hint: "Look at the sun." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What’s the weather like?", answer: "It’s raining.", options: ["It’s raining.", "It’s windy.", "It’s hot."], image: "assets/img/raining.webp", hint: "Water is falling." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What’s the weather like?", answer: "It’s windy.", options: ["It’s windy.", "It’s cold.", "It’s snowing."], image: "assets/img/windy.webp", hint: "Look at the trees." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What’s the weather like?", answer: "It’s snowing.", options: ["It’s snowing.", "It’s sunny.", "It’s raining."], image: "assets/img/snowing.webp", hint: "White and cold." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "It’s very ___. Let’s have an ice cream!", answer: "hot", options: ["hot", "cold", "windy"], image: "assets/img/hot.webp" },
    { id: "l1-06", lesson: "1", mode: "tf", prompt: "True or False: There is a snowman outside. It’s cold.", answer: "True", image: "assets/img/make-a-snowman.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What is flying?", passage: "Grace: Oh! It’s windy now. Billy: My sun hat is flying!", answer: "Billy’s sun hat", options: ["Billy’s sun hat", "Grace’s umbrella", "a kite"], hint: "Read what Billy says." },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: It is sunny now.", passage: "Grace: Is it sunny now? Billy: No, it isn’t. It’s raining.", answer: "False", hint: "Read what Billy says." },
    { id: "l1-09", lesson: "1", mode: "blank", prompt: "I have my umbrella. It’s ___! (trời đang mưa)", answer: "raining", accept: ["raining"], image: "assets/img/raining.webp" },
    { id: "l1-10", lesson: "1", mode: "blank", prompt: "Is it sunny? Yes, it ___.", answer: "is", accept: ["is"], image: "assets/img/sunny.webp" },
    { id: "l1-11", lesson: "1", mode: "blank", prompt: "Is it windy? No, it ___.", answer: "isn’t", accept: ["isn’t", "isn't"], image: "assets/img/sunny.webp" },
    { id: "l1-12", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "It’s sunny on Monday.", words: ["It’s", "sunny", "on", "Monday."] },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "It’s cold. What do you say?", answer: "Put on your coat.", options: ["Put on your coat.", "Put on your sun hat.", "Don’t put on your coat."], image: "assets/img/cold.webp", hint: "You need to be warm." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "It’s sunny. What do you say?", answer: "Put on your sun hat.", options: ["Put on your sun hat.", "Put on your coat.", "Don’t put on your sun hat."], image: "assets/img/sunny.webp", hint: "Cover your head." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "It’s hot. What do you say?", answer: "Don’t put on your coat.", options: ["Don’t put on your coat.", "Put on your coat.", "It’s snowing."], image: "assets/img/hot.webp", hint: "A coat is too warm." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "What do you ask about the weather?", answer: "What’s the weather like?", options: ["What’s the weather like?", "What time is it?", "Do you like weather?"], hint: "It ends with like?" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "What does Grace have?", passage: "Billy: Now it’s raining! Grace: Here’s my umbrella. Let’s go home.", answer: "an umbrella", options: ["an umbrella", "a kite", "a sun hat"], hint: "Read what Grace says." },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "It’s cold, ___ I put on my coat.", answer: "so", options: ["so", "but", "no"], hint: "It shows the result." },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "It’s hot. ___ put on your coat!", answer: "Don’t", options: ["Don’t", "Let’s", "So"], image: "assets/img/hot.webp" },
    { id: "l2-08", lesson: "2", mode: "mc", prompt: "It’s sunny, ___ I put on my sun hat.", answer: "so", options: ["so", "but", "or"], image: "assets/img/sun-hat.webp" },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "___ on your coat. It’s cold.", answer: "Put", hint: "___ on = wear." },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "___ put on your coat. It’s hot.", answer: "Don’t", accept: ["Don’t", "Don't", "Do not"], hint: "Say no." },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "What’s the weather ___?", answer: "like", hint: "What’s the weather …?" },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Put on your sun hat.", words: ["Put", "on", "your", "sun", "hat."] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "When it’s windy, we ___.", answer: "fly a kite", options: ["fly a kite", "make a snowman", "go ice skating"], image: "assets/img/windy.webp", hint: "Wind lifts it up." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "When it’s snowing, we ___.", answer: "make a snowman", options: ["make a snowman", "fly a kite", "put on a sun hat"], image: "assets/img/snowing.webp", hint: "Use the snow." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What are they doing?", answer: "go ice skating", options: ["go ice skating", "go outside", "fly a kite"], image: "assets/img/go-ice-skating.webp", hint: "Ice!" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "We wear coats ___ go outside.", answer: "and", options: ["and", "so", "but"], hint: "Two actions." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "It’s sunny. ___ go outside!", answer: "Let’s", options: ["Let’s", "Don’t", "It’s"], image: "assets/img/go-outside.webp" },
    { id: "l3-06", lesson: "3", mode: "tf", prompt: "True or False: We need wind to fly a kite.", answer: "True", image: "assets/img/fly-a-kite.webp" },
    { id: "l3-07", lesson: "3", mode: "tf", prompt: "True or False: We wear coats when it’s very hot.", answer: "False", image: "assets/img/wear-coats.webp", hint: "Coats are warm." },
    { id: "l3-08", lesson: "3", mode: "blank", prompt: "___ it’s windy, we fly a kite.", answer: "When", hint: "khi = ___" },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "Let’s ___ a snowman.", answer: "make", hint: "Not making." },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "We wear coats and go outside.", words: ["We", "wear", "coats", "and", "go", "outside."] },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Let’s make a snowman.", words: ["Let’s", "make", "a", "snowman."] },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "kite", options: ["kite", "bike", "line"], image: "assets/img/kite.webp", hint: "It flies." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "bike", options: ["bike", "nine", "white"], image: "assets/img/bike.webp", hint: "You ride it." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What number is this?", answer: "nine", options: ["nine", "line", "kite"], image: "assets/img/nine.webp", hint: "Count them." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has the long i sound?", answer: "white", options: ["white", "sit", "pig"], hint: "Look for i … e." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What’s this?", answer: "line", options: ["line", "slide", "nine"], image: "assets/img/line.webp", hint: "It is long and straight." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Do we say the last e in “kite”?", answer: "No, it’s quiet.", options: ["No, it’s quiet.", "Yes, we do."] },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which two words have the same i sound?", answer: "bike and line", options: ["bike and line", "bike and pig", "line and sit"], hint: "long i" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "These are two ___.", answer: "kites", options: ["kites", "kite", "a kite"], image: "assets/img/kite.webp", hint: "More than one: add -s." },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "It’s windy. I can fly my ___. (con diều)", answer: "kite", accept: ["kite"] },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "seven, eight, ___, ten", answer: "nine", accept: ["nine"] },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "These are two ___. (bike)", answer: "bikes", hint: "Two → add s." },
    { id: "l4-12", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "What’s this? It’s a kite.", words: ["What’s", "this?", "It’s", "a", "kite."] },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What’s the weather like at six o’clock in the morning?", passage: "Rosy: It’s six o’clock in the morning. It’s very cold outside. Put on your coat.", answer: "very cold", options: ["very cold", "hot", "windy"], hint: "Read the second sentence." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "What’s the weather at nine o’clock?", passage: "Rosy: At nine o’clock, it’s raining. Put on your coat.", answer: "raining", options: ["raining", "snowing", "sunny"], hint: "Put on your coat." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What’s the weather in the afternoon?", passage: "Rosy: At two o’clock in the afternoon, it’s hot. Put on your sun hat.", answer: "hot", options: ["hot", "cold", "raining"], hint: "Put on your sun hat." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What’s the weather in the evening?", passage: "Rosy: At seven o’clock in the evening, it’s windy.", answer: "windy", options: ["windy", "hot", "snowing"], hint: "Look at the trees." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What’s the weather at night?", passage: "Rosy: At night, it’s snowing.", answer: "snowing", options: ["snowing", "sunny", "windy"], hint: "It’s white." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "What do you put on at two o’clock?", passage: "Rosy: At nine o’clock, it’s raining. Put on your coat. Rosy: At two o’clock in the afternoon, it’s hot. Put on your sun hat.", answer: "a sun hat", options: ["a sun hat", "a coat", "boots"], hint: "Find “two o’clock”." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "When is it windy?", passage: "Rosy: At two o’clock in the afternoon, it’s hot. Put on your sun hat. Rosy: At seven o’clock in the evening, it’s windy. Rosy: At night, it’s snowing.", answer: "in the evening", options: ["in the evening", "in the morning", "at night"], image: "assets/img/report-5.webp", hint: "Find the word windy." },
    { id: "l5-08", lesson: "5", mode: "blank", prompt: "___ nine o’clock, it’s raining.", answer: "At", hint: "Use it with a time." },
    { id: "l5-09", lesson: "5", mode: "blank", prompt: "It’s six ___ in the morning.", answer: "o’clock", accept: ["o’clock", "o'clock", "oclock"], hint: "giờ đúng" },
    { id: "l5-10", lesson: "5", mode: "blank", prompt: "It’s very cold ___. Don’t go out!", answer: "outside", hint: "not inside", accept: ["outside"] },
    { id: "l5-11", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It’s very cold outside.", words: ["It’s", "very", "cold", "outside."] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "It’s windy, so Tim ___.", answer: "flies a kite", options: ["flies a kite", "makes a snowman", "puts on a sun hat"], image: "assets/img/week-mon.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "It’s snowing, so Ben ___.", answer: "makes a snowman", options: ["makes a snowman", "flies a kite", "puts on a sun hat"], image: "assets/img/week-tue.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "It’s raining, so Rosy ___.", answer: "goes home", options: ["goes home", "goes ice skating", "flies a kite"], image: "assets/img/week-thu.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Which word is something you do?", answer: "fly", options: ["fly", "windy", "cold"] },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Which word tells you about the weather?", answer: "windy", options: ["windy", "make", "go"] },
    { id: "l6-06", lesson: "6", mode: "tf", prompt: "True or False: It’s sunny, so Grace goes outside.", answer: "True", image: "assets/img/week-wed.webp" },
    { id: "l6-07", lesson: "6", mode: "tf", prompt: "True or False: Lily is flying a kite.", answer: "False", image: "assets/img/week-fri.webp" },
    { id: "l6-08", lesson: "6", mode: "blank", prompt: "It’s snowing, ___ I make a snowman.", answer: "so", hint: "nên" },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "It’s windy, so Grace ___ a kite. (fly)", answer: "flies", hint: "fly → fli_s" },
    { id: "l6-10", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "It’s raining, so I put on my coat.", words: ["It’s", "raining,", "so", "I", "put", "on", "my", "coat."] },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "You want to play with a friend. What do you say?", answer: "Are you free after school today?", options: ["Are you free after school today?", "What’s the weather like?", "I’ll ask my mom."], image: "assets/img/plan-1.webp" },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "You can’t play. What do you say?", answer: "Sorry, I’m not free today.", options: ["Sorry, I’m not free today.", "Yes, that’s fine.", "How about Tuesday?"], image: "assets/img/sorry.webp", hint: "Say sorry." },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "How ___ Tuesday?", answer: "about", options: ["about", "are", "like"] },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "Yes, that’s ___.", answer: "fine", options: ["fine", "free", "sorry"], image: "assets/img/fine.webp" },
    { id: "l7-05", lesson: "7", mode: "mc", prompt: "Who does Grace ask?", passage: "Tim: How about Tuesday? Grace: Yes, that’s fine. I’ll ask my mom.", answer: "her mom", options: ["her mom", "her dad", "Tim"], hint: "I’ll ask …" },
    { id: "l7-06", lesson: "7", mode: "tf", prompt: "True or False: Grace can play after school today.", passage: "Tim: Are you free after school today? Grace: Sorry, I’m not free today.", answer: "False", hint: "Read what Grace says." },
    { id: "l7-07", lesson: "7", mode: "mc", prompt: "When do Tim and Grace play?", passage: "Tim: Are you free after school today? Grace: Sorry, I’m not free today. Tim: How about Tuesday? Grace: Yes, that’s fine. I’ll ask my mom. Grace: My mom says yes! Let’s play catch. Tim: Great!", answer: "on Tuesday", options: ["on Tuesday", "today", "on Monday"], hint: "How about …?" },
    { id: "l7-08", lesson: "7", mode: "blank", prompt: "Are you ___ after school today?", answer: "free", hint: "rảnh" },
    { id: "l7-09", lesson: "7", mode: "blank", prompt: "I’ll ___ my mom.", answer: "ask", hint: "hỏi" },
    { id: "l7-10", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "Are you free after school today?", words: ["Are", "you", "free", "after", "school", "today?"] },
    { id: "l7-11", lesson: "7", mode: "mc", prompt: "What do Tim and Grace play?", passage: "Grace: My mom says yes! Let’s play catch. Tim: Great!", answer: "catch", options: ["catch", "tennis", "soccer"], hint: "Let’s play …" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit10-kite-hill", title: "Kite Hill Weather", titleWords: ["Kite Hill", "Weather"], course: "Family and Friends 2, Unit 10" },
    design: {
      concept: "a little weather station on a windy hill: the children report seven days of weather, one day per lesson, and fly the big kite at the end",
      navigation: "a seven-day forecast strip, Monday to Sunday, each day with its own sky that changes the whole page",
      signature: "word windows that open onto the weather; a weather-machine sentence builder; a kite that climbs one bow higher for every right answer",
      fonts: ["Paytone One", "Quicksand"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["weather icons", "window frames", "kite bows", "forecast cards"],
    },
    theme: { colors: { ...colors, sky: "#cfe6ff" } },
    hero: {
      image: img("hero"), alt: "Four children at a little weather station on a grassy hill, a red kite high in a changing sky",
      line: "Watch the sky and tell the weather.", lineVi: "Nhìn bầu trời và nói về thời tiết.", start: "See the forecast", focus: "60% 50%",
    },
    guide: { name: "Puff", image: img("guide"), alt: "Puff, a small smiling cloud with a tiny yellow weather flag", hello: "Hi, I’m Puff! Help me fly the big kite.", helloVi: "Chào bạn, mình là Puff! Giúp mình thả con diều to nhé." },
    lessons,
    final: {
      intro: "Answer to add a bow to the kite. Fly it to the top of the sky.", introVi: "Trả lời đúng để thêm nơ vào đuôi diều. Đưa diều lên đỉnh trời.",
      stop: img("hero"),
      summary: [
        { lesson: "Weather words", lessonVi: "Từ chỉ thời tiết", cue: "What’s the weather like?", cueVi: "Thời tiết thế nào?", reply: "It’s sunny.", replyVi: "Trời nắng.", key: "It’s + weather", keyVi: "It’s + thời tiết" },
        { lesson: "What to put on", lessonVi: "Nên mặc gì", cue: "It’s cold.", cueVi: "Trời lạnh.", reply: "Put on your coat.", replyVi: "Mặc áo khoác vào.", key: "Put on … / Don’t put on …", keyVi: "Hãy mặc / Đừng mặc" },
        { lesson: "Weather fun", lessonVi: "Vui chơi", cue: "It’s snowing.", cueVi: "Trời có tuyết.", reply: "Let’s make a snowman!", replyVi: "Đắp người tuyết nào!", key: "Let’s + verb", keyVi: "Let’s + động từ" },
        { lesson: "Magic e", lessonVi: "Chữ e thần kỳ", cue: "What’s this?", cueVi: "Đây là gì?", reply: "It’s a kite.", replyVi: "Đó là con diều.", key: "i_e = long i", keyVi: "i_e đọc âm i dài" },
        { lesson: "Weather report", lessonVi: "Bản tin", cue: "What’s the weather at night?", cueVi: "Ban đêm trời thế nào?", reply: "It’s snowing.", replyVi: "Trời có tuyết.", key: "At + time", keyVi: "At + giờ" },
        { lesson: "Weather week", lessonVi: "Tuần thời tiết", cue: "It’s windy.", cueVi: "Trời có gió.", reply: "So Tim flies a kite.", replyVi: "Nên Tim thả diều.", key: "…, so …", keyVi: "so = nên" },
        { lesson: "Making plans", lessonVi: "Hẹn đi chơi", cue: "Are you free today?", cueVi: "Hôm nay bạn rảnh không?", reply: "Sorry, I’m not free.", replyVi: "Xin lỗi, tớ không rảnh.", key: "How about …?", keyVi: "… thì sao?" },
      ],
      stories: [hill, report, plans].map((s) => ({ title: s.title, titleVi: s.titleVi, right: s.right, lines: s.panels.flatMap((p) => p.lines) })),
    },
    collect: {
      lock: "kite",
      items: [
        ["sunny", "có nắng", "sunny"], ["raining", "đang mưa", "raining"], ["a sun hat", "mũ che nắng", "sun-hat"], ["an umbrella", "cái ô", "umbrella"],
        ["fly a kite", "thả diều", "fly-a-kite"], ["make a snowman", "đắp người tuyết", "make-a-snowman"], ["bike", "xe đạp", "bike"], ["nine", "số chín", "nine"],
        ["at night", "vào ban đêm", "report-5"], ["Friday", "thứ Sáu", "week-fri"], ["play catch", "ném bắt bóng", "play-catch"], ["fine", "được, ổn", "fine"],
      ].map(([word, vi, n]) => ({ word, vi, image: img(n) })),
      board: "{n} of {total} bows on the kite", boardVi: "{n}/{total} chiếc nơ trên diều",
      got: "A new bow: {word}!", gotVi: "Thêm một nơ: {vi}!",
      all: "Twelve bows! The kite is above the clouds.", allVi: "Đủ mười hai nơ! Diều bay trên mây rồi.",
      again: "Fly it again", againVi: "Thả lại",
      how: "Each right answer ties one bow on the tail.",
    },
    questions: QUESTIONS,
  };
})();
