/* Sunrise Station, Family and Friends 3 Unit 6 “Jim’s day” (Student Book pages 48–53).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/station.js.
   Words, grammar and times follow the Teacher’s Book and Workbook answer key. The story, song, chant, reading and
   listening texts are written for this review (they are not the book’s own words).
   Every picture and icon under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has a prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const icon = (name) => `assets/img/icons/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#5a2410", accent1: "#ffb238", accent2: "#66752f", accent3: "#c4501c", accent4: "#4b3f8f", paper: "#fff6e8", ink: "#2a1a10" };

  const OWN = "Written for this review (not the book’s words).";
  const OWNVI = "Lời do bài ôn soạn (không phải nguyên văn trong sách).";

  /* ---------- the story ---------- */
  const story = {
    title: "An email from Jim", titleVi: "Thư điện tử của Jim", right: ["Max", "Leo"],
    source: OWN, sourceVi: OWNVI,
    panels: [
      { image: img("story-1"), alt: "Amy looks happily at an email on a tablet with Max, Leo and Holly", lines: [
        ["Amy", "Look! I’ve got an email from my cousin Jim.", "Nhìn này! Mình có thư của anh họ Jim."],
        ["Max", "Where does he live?", "Anh ấy sống ở đâu?"],
        ["Amy", "He lives in Australia. He’s a jackaroo!", "Anh ấy sống ở Úc. Anh ấy là một jackaroo!"]] },
      { image: img("story-2"), alt: "A young man in a wide hat stands on a big sheep farm", lines: [
        ["Holly", "What’s a jackaroo?", "Jackaroo là gì?"],
        ["Amy", "He works on a sheep farm. That’s his job.", "Anh ấy làm việc ở trang trại cừu. Đó là công việc của anh ấy."]] },
      { image: img("story-3"), alt: "Jim gets out of bed while it is still dark outside", lines: [
        ["Jim", "I get up early. I get up at five o’clock!", "Anh dậy sớm. Anh dậy lúc năm giờ!"],
        ["Leo", "Five o’clock? That’s very early!", "Năm giờ á? Sớm thật đấy!"]] },
      { image: img("story-4"), alt: "Jim rides a brown horse beside a flock of sheep", lines: [
        ["Jim", "Then I ride my horse and look after the sheep.", "Sau đó anh cưỡi ngựa và chăm cừu."],
        ["Max", "Lucky Jim!", "Jim sướng quá!"]] },
      { image: img("story-5"), alt: "A snake on a rock; Jim steps back", lines: [
        ["Jim", "Sometimes I see a snake. I don’t like snakes!", "Đôi khi anh thấy rắn. Anh không thích rắn!"],
        ["Holly", "Oh no!", "Ôi không!"]] },
      { image: img("story-6"), alt: "Amy wears a big hat and yawns; her friends laugh", lines: [
        ["Amy", "I want to be a jackaroo!", "Em muốn làm jackaroo!"],
        ["Max", "Do you get up early?", "Bạn có dậy sớm không?"],
        ["Amy", "Um … no, I don’t!", "Ừm … không!"]] },
    ],
  };

  /* ---------- lessons ---------- */
  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 48) ---------- */
    {
      id: "1", time: "Sunrise", timeVi: "Bình minh", title: "Jim’s morning", titleVi: "Buổi sáng của Jim", sub: "Eight things we do every morning, and an email from Jim", subVi: "Tám việc buổi sáng và thư của Jim",
      stop: img("time-1"), page: 48, cols: 4,
      words: [
        w("get up", "thức dậy", "get-up", "I get up early.", "Mình dậy sớm."),
        w("have a shower", "tắm vòi sen", "have-a-shower", "I have a shower.", "Mình tắm vòi sen."),
        w("get dressed", "mặc quần áo", "get-dressed", "I get dressed in my room.", "Mình mặc quần áo trong phòng."),
        w("have breakfast", "ăn sáng", "have-breakfast", "I have breakfast with my family.", "Mình ăn sáng cùng gia đình."),
        w("brush my teeth", "đánh răng", "brush-my-teeth", "I brush my teeth after breakfast.", "Mình đánh răng sau bữa sáng."),
        w("brush my hair", "chải đầu", "brush-my-hair", "I brush my hair.", "Mình chải đầu."),
        w("catch the bus", "đón xe buýt", "catch-the-bus", "I catch the bus.", "Mình đón xe buýt."),
        w("walk to school", "đi bộ đến trường", "walk-to-school", "I walk to school with my friend.", "Mình đi bộ đến trường cùng bạn."),
      ],
      story,
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Morning · Buổi sáng", title: "Say what you do", titleVi: "Nói việc em làm", formula: "I + get up + early",
          arrows: [["get up", "I get up.", "Thêm I phía trước."], ["early", "I get up early.", "early đứng cuối câu."]],
          en: "Start with I, then the action.", vi: "Bắt đầu bằng I rồi đến hành động.", image: img("get-up"),
          examples: [["I get up early.", "Mình dậy sớm."], ["I have a shower.", "Mình tắm vòi sen."]] },
        { step: "Step 2 · Email · Thư", title: "Say who it’s from", titleVi: "Nói thư của ai", formula: "I’ve got + an email + from + my cousin Jim",
          arrows: [["an email", "an email from Jim", "from = của (ai gửi)."], ["Jim", "my cousin Jim", "Thêm my cousin để giới thiệu."]],
          en: "Use from for the person who sends it.", vi: "Dùng from cho người gửi.", image: img("story-1"),
          examples: [["I’ve got an email from my cousin Jim.", "Mình có thư của anh họ Jim."]] },
        { step: "Step 3 · Surprise · Ngạc nhiên", title: "Say you are surprised", titleVi: "Nói em ngạc nhiên", formula: "Five o’clock? + That’s + very early!",
          arrows: [["five o’clock", "Five o’clock?", "Hỏi lại để tỏ ra ngạc nhiên."], ["early", "very early", "very = rất."]],
          en: "Repeat the time, then say That’s very early.", vi: "Nhắc lại giờ rồi nói That’s very early.", image: img("story-3"),
          examples: [["Five o’clock? That’s very early!", "Năm giờ á? Sớm thật đấy!"]] },
      ], slides: [
        { step: 1, image: img("get-up"), top: "Every morning", build: [["[who:I]", "mình"], ["[key:get up]", "thức dậy"], ["[plain:early].", "sớm"]], vi: "Mình dậy sớm." },
        { step: 1, image: img("have-a-shower"), line: "[who:I] [key:have a shower].", vi: "Mình tắm vòi sen." },
        { step: 1, images: [img("brush-my-teeth"), img("brush-my-hair")], top: "Brush", line: "[key:brush my teeth]", line2: "[key:brush my hair]", vi: "đánh răng · chải đầu" },
        { step: 2, image: img("story-1"), top: "An email", build: [["[who:I|be:’ve got]", "mình có"], ["[key:an email]", "một thư"], ["[plain:from Jim].", "của Jim"]], vi: "Mình có thư của Jim." },
        { step: 3, image: img("story-3"), top: "So early!", line: "[ask:Five o’clock]?", line2: "[who:That|be:’s] [key:very early]!", vi: "Năm giờ á? Sớm thật đấy!" },
        { step: 1, image: img("catch-the-bus"), ask: { q: "[be:Do] [who:you] [key:catch the bus]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có đón xe buýt không?", aVi: "Có." },
        { step: 1, image: img("walk-to-school"), ask: { q: "[be:Do] [who:you] [key:walk to school]?", a: "[plain:No,] [who:I] [be:don’t]." }, vi: "Bạn có đi bộ đến trường không?", aVi: "Không." },
      ] },
      oops: { wrong: "I brush the teeth.", right: "I brush my teeth.", tip: "Use my for your own teeth and hair.", tipVi: "Nói răng và tóc của mình thì dùng my." },
    },

    /* ---------- Lesson 2 · Grammar: simple present (page 49) ---------- */
    {
      id: "2", time: "Morning", timeVi: "Buổi sáng", title: "Jim’s life", titleVi: "Cuộc sống của Jim", sub: "I get up early. He doesn’t get up late.", subVi: "Thì hiện tại đơn: khẳng định, phủ định, câu hỏi",
      stop: img("time-2"), page: 49,
      words: [
        w("start work", "bắt đầu làm việc", "start-work", "Jim starts work early.", "Jim bắt đầu làm việc sớm."),
        w("ride a horse", "cưỡi ngựa", "ride-a-horse", "He rides a horse.", "Anh ấy cưỡi ngựa."),
        w("look after sheep", "chăm cừu", "look-after-sheep", "He looks after sheep.", "Anh ấy chăm cừu."),
        w("live in a big house", "sống trong nhà lớn", "big-house", "They live in a big house.", "Họ sống trong một ngôi nhà lớn."),
        w("get up late", "dậy muộn", "get-up-late", "He doesn’t get up late.", "Anh ấy không dậy muộn."),
        w("catch the train", "đón tàu hỏa", "catch-the-train", "They don’t catch the train.", "Họ không đón tàu hỏa."),
      ],
      grammar: { title: "Simple present", titleVi: "Thì hiện tại đơn", steps: [
        { step: "Step 1 · I / We / They · Tôi, chúng ta, họ", title: "I, you, we, they", titleVi: "I, you, we, they giữ nguyên động từ", formula: "I / You / We / They + verb",
          arrows: [["get up", "I get up.", "Sau I, động từ giữ nguyên."], ["catch", "We catch the bus.", "we, you, they cũng giữ nguyên."]],
          en: "After I, you, we and they, the verb does not change.", vi: "Sau I, you, we, they, động từ không đổi.", image: img("have-breakfast"),
          examples: [["I have breakfast at eight o’clock.", "Mình ăn sáng lúc tám giờ."], ["We catch the bus.", "Chúng mình đón xe buýt."]] },
        { step: "Step 2 · He / She · Một người", title: "He, she: add s", titleVi: "he, she: thêm s hoặc es", formula: "He / She + verb + s",
          arrows: [["get up", "He gets up.", "Một người → thêm s."], ["brush", "She brushes her hair.", "Đuôi sh, ch → thêm es."], ["have", "He has breakfast.", "have đổi thành has."]],
          en: "After he and she, add s or es to the verb.", vi: "Sau he, she, thêm s hoặc es vào động từ.", image: img("start-work"),
          examples: [["He gets up early.", "Anh ấy dậy sớm."], ["She has a shower.", "Cô ấy tắm vòi sen."]] },
        { step: "Step 3 · Not · Không", title: "don’t and doesn’t", titleVi: "don’t và doesn’t", formula: "I / We / They + don’t + verb → He / She + doesn’t + verb",
          arrows: [["I have", "I don’t have", "Thêm don’t trước động từ."], ["He gets up", "He doesn’t get up", "Đã có doesn’t → động từ bỏ s."]],
          en: "Use don’t or doesn’t, then the plain verb.", vi: "Dùng don’t hoặc doesn’t, rồi động từ nguyên mẫu.", image: img("get-up-late"),
          examples: [["I don’t have breakfast at seven o’clock.", "Mình không ăn sáng lúc bảy giờ."], ["He doesn’t get up late.", "Anh ấy không dậy muộn."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Do … ? Does … ?", titleVi: "Câu hỏi với Do và Does", formula: "Does + he / she + verb + ? → Yes, he does.",
          arrows: [["He lives", "Does he live … ?", "Đưa Does lên đầu, động từ bỏ s."], ["You walk", "Do you walk … ?", "you, they dùng Do."], ["Yes / No", "Yes, he does.", "Trả lời ngắn bằng does / doesn’t."]],
          en: "Start the question with Do or Does.", vi: "Bắt đầu câu hỏi bằng Do hoặc Does.", image: img("big-house"),
          examples: [["Does he live in a big house?", "Anh ấy có sống trong nhà lớn không?"], ["Do you walk to school?", "Bạn có đi bộ đến trường không?"]] },
      ], slides: [
        { step: 1, image: img("have-breakfast"), top: "I, we, they", build: [["[who:I]", "mình"], ["[key:have]", "ăn"], ["[plain:breakfast]", "bữa sáng"], ["[plain:at eight o’clock].", "lúc tám giờ"]], vi: "Mình ăn sáng lúc tám giờ." },
        { step: 1, image: img("catch-the-bus"), line: "[who:We] [key:catch] [plain:the bus].", vi: "Chúng mình đón xe buýt." },
        { step: 2, pair: ["get up", "gets up"], mark: "→", vi: "He / She → thêm s", say: "get up. gets up." },
        { step: 2, image: img("start-work"), top: "He + s", build: [["[who:He]", "anh ấy"], ["[key:start|plain:s]", "bắt đầu"], ["[plain:work early].", "làm việc sớm"]], vi: "Anh ấy bắt đầu làm sớm." },
        { step: 2, images: [img("brush-my-hair"), img("have-breakfast")], line: "[who:She] [key:brush|plain:es] [plain:her hair].", line2: "[who:He] [key:has] [plain:breakfast].", vi: "brush → brushes · have → has" },
        { step: 3, image: img("get-up-late"), top: "He doesn’t", build: [["[who:He]", "anh ấy"], ["[be:doesn’t]", "không"], ["[key:get up]", "dậy"], ["[plain:late].", "muộn"]], vi: "Anh ấy không dậy muộn." },
        { step: 3, image: img("catch-the-train"), line: "[who:They] [be:don’t] [key:catch] [plain:the train].", vi: "Họ không đón tàu hỏa." },
        { step: 3, bad: "He doesn’t gets up late.", line: "[who:He] [be:doesn’t] [key:get up] [plain:late].", vi: "Sau doesn’t, động từ không có s." },
        { step: 4, image: img("big-house"), top: "Ask", build: [["[be:Does]", "có … không"], ["[who:he]", "anh ấy"], ["[key:live]", "sống"], ["[plain:in a big house]?", "trong nhà lớn"]], vi: "Anh ấy có sống trong nhà lớn không?" },
        { step: 4, image: img("start-work"), line: "[ask:What time] [be:does] [who:he] [key:start] [plain:work]?", vi: "Mấy giờ anh ấy bắt đầu làm?" },
        { step: 4, image: img("ride-a-horse"), ask: { q: "[be:Does] [who:he] [key:ride] [plain:a horse]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Anh ấy có cưỡi ngựa không?", aVi: "Có." },
        { step: 3, image: img("walk-to-school"), ask: { q: "[be:Do] [who:they] [key:walk] [plain:to school]?", a: "[plain:No,] [who:they] [be:don’t]." }, vi: "Họ có đi bộ đến trường không?", aVi: "Không." },
      ] },
      builder: {
        how: "Pick a person, a thing and yes or no. Then tap a sentence to hear it.", howVi: "Chọn người, việc và có hay không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Jim" }, { label: "Amy" }, { label: "Max and Leo" }] },
          { label: "What?", labelVi: "Việc gì?", options: [{ label: "get up early", image: img("get-up") }, { label: "walk to school", image: img("walk-to-school") }, { label: "catch the train", image: img("catch-the-train") }] },
          { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [["Jim", "Jim", "he", "Does", "does", "doesn’t"], ["Amy", "Amy", "she", "Does", "does", "doesn’t"], ["Max and Leo", "Max và Leo", "they", "Do", "do", "don’t"]].flatMap(([name, nameVi, pro, aux, yes, not], i) =>
          [["get up", "gets up", "early", "dậy sớm"], ["walk", "walks", "to school", "đi bộ đến trường"], ["catch", "catches", "the train", "đón tàu hỏa"]].flatMap(([verb, third, tail, meanVi], j) => [0, 1].map((k) => ({
            pick: [i, j, k],
            q: `[be:${aux}] [who:${name}] [key:${verb}] [plain:${tail}]?`,
            a: k === 0 ? `[plain:Yes,] [who:${pro}] [be:${yes}].` : `[plain:No,] [who:${pro}] [be:${not}].`,
            qVi: `${nameVi} có ${meanVi} không?`, aVi: k === 0 ? "Có." : "Không.",
            tag: third,
          })))),
        legend: [["be", "do / does"], ["who", "who"], ["key", "the action"], ["plain", "the rest"]],
      },
      oops: { wrong: "Does he gets up early?", right: "Does he get up early?", tip: "After Does, the verb has no s.", tipVi: "Sau Does, động từ không thêm s." },
    },

    /* ---------- Lesson 3 · Grammar and song: times (page 50) ---------- */
    {
      id: "3", time: "Late morning", timeVi: "Gần trưa", title: "What time?", titleVi: "Mấy giờ rồi?", sub: "Ask what time, say the time, and sing about a day", subVi: "Hỏi giờ, nói giờ và hát về một ngày",
      stop: img("time-3"), page: 50,
      words: [
        w("half past seven", "bảy giờ rưỡi", "clock-0730", "Tom gets up at half past seven.", "Tom dậy lúc bảy giờ rưỡi."),
        w("quarter to eight", "tám giờ kém mười lăm", "clock-0745", "He has a shower at a quarter to eight.", "Bạn ấy tắm lúc tám giờ kém mười lăm."),
        w("eight o’clock", "tám giờ đúng", "clock-0800", "He gets dressed at eight o’clock.", "Bạn ấy mặc quần áo lúc tám giờ."),
        w("quarter past eight", "tám giờ mười lăm", "clock-0815", "He has breakfast at a quarter past eight.", "Bạn ấy ăn sáng lúc tám giờ mười lăm."),
        w("half past eight", "tám giờ rưỡi", "clock-0830", "He brushes his teeth at half past eight.", "Bạn ấy đánh răng lúc tám giờ rưỡi."),
        w("quarter to nine", "chín giờ kém mười lăm", "clock-0845", "He catches the bus at a quarter to nine.", "Bạn ấy đón xe buýt lúc chín giờ kém mười lăm."),
      ],
      schedule: {
        title: "Tom’s morning", titleVi: "Buổi sáng của Tom", who: "Tom",
        rows: [
          { base: "get up", do: "gets up", time: "half past seven", clock: img("clock-0730"), image: img("get-up") },
          { base: "have a shower", do: "has a shower", time: "a quarter to eight", clock: img("clock-0745"), image: img("have-a-shower") },
          { base: "get dressed", do: "gets dressed", time: "eight o’clock", clock: img("clock-0800"), image: img("get-dressed") },
          { base: "have breakfast", do: "has breakfast", time: "a quarter past eight", clock: img("clock-0815"), image: img("have-breakfast") },
          { base: "brush his teeth", do: "brushes his teeth", time: "half past eight", clock: img("clock-0830"), image: img("brush-my-teeth") },
          { base: "catch the bus", do: "catches the bus", time: "a quarter to nine", clock: img("clock-0845"), image: img("catch-the-bus") },
        ],
      },
      song: {
        title: "My busy day", titleVi: "Một ngày bận rộn", source: OWN, sourceVi: OWNVI,
        lines: [
          { line: "I get up early every ___,", answer: "day", other: "night", image: img("get-up") },
          { line: "I have a shower and I’m on my ___.", answer: "way", other: "bed", image: img("have-a-shower") },
          { line: "I have my breakfast, I catch the ___,", answer: "bus", other: "train", image: img("catch-the-bus") },
          { line: "I see my friends, they wait for ___.", answer: "us", other: "him", image: img("meet-friends") },
          { line: "I have my lessons, one, two, ___,", answer: "three", other: "four", image: img("lessons") },
          { line: "I do my homework, then it’s time for ___.", answer: "me", other: "you", image: img("homework") },
          { line: "Then I go outside and ___,", answer: "play", other: "sleep", image: img("play-outside") },
          { line: "Busy, busy, all day ___!", answer: "long", other: "late", image: img("time-6") },
        ],
      },
      grammar: { title: "What time … ?", titleVi: "Hỏi mấy giờ", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What time does he … ?", titleVi: "Hỏi giờ của một người", formula: "What time + does + he / she + verb + ?",
          arrows: [["He gets up.", "Does he get up?", "Thêm does, động từ bỏ s."], ["Does he get up?", "What time does he get up?", "Thêm What time lên đầu."]],
          en: "Put What time before does.", vi: "Đặt What time trước does.", image: img("clock-0730"),
          examples: [["What time does Tom get up?", "Mấy giờ Tom dậy?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "He + verb + s + at + time", titleVi: "Trả lời bằng at + giờ", formula: "He / She + verb + s + at + time",
          arrows: [["get up", "He gets up", "Người khác → thêm s."], ["half past seven", "at half past seven", "Giờ đứng sau at."]],
          en: "Say at before the time.", vi: "Nói at trước giờ.", image: img("get-up"),
          examples: [["He gets up at half past seven.", "Bạn ấy dậy lúc bảy giờ rưỡi."]] },
        { step: "Step 3 · Clock · Đồng hồ", title: "Half past, quarter past, quarter to", titleVi: "Cách nói giờ", formula: "half past / quarter past / quarter to + hour",
          arrows: [["7:30", "half past seven", "Kim dài chỉ số 6: rưỡi."], ["8:15", "quarter past eight", "past = qua: 8 giờ qua 15."], ["8:45", "quarter to nine", "to = kém: 9 giờ kém 15."]],
          en: "Past looks back at the hour. To looks at the next hour.", vi: "past tính theo giờ vừa qua, to tính theo giờ sắp tới.", image: img("clock-0815"),
          examples: [["It’s a quarter past eight.", "Tám giờ mười lăm."], ["It’s a quarter to nine.", "Chín giờ kém mười lăm."]] },
      ], slides: [
        { step: 1, image: img("clock-0730"), top: "What time?", build: [["[ask:What time]", "mấy giờ"], ["[be:does]", "…"], ["[who:Tom]", "Tom"], ["[key:get up]?", "thức dậy"]], vi: "Mấy giờ Tom dậy?" },
        { step: 2, image: img("get-up"), top: "Answer", build: [["[who:He]", "bạn ấy"], ["[key:get|plain:s] [key:up]", "thức dậy"], ["[be:at]", "lúc"], ["[plain:half past seven].", "bảy giờ rưỡi"]], vi: "Bạn ấy dậy lúc bảy giờ rưỡi." },
        { step: 3, image: img("clock-0800"), line: "[plain:eight] [key:o’clock]", vi: "tám giờ đúng" },
        { step: 3, image: img("clock-0830"), line: "[key:half past] [plain:eight]", vi: "tám giờ rưỡi" },
        { step: 3, image: img("clock-0815"), line: "[key:quarter past] [plain:eight]", vi: "tám giờ mười lăm" },
        { step: 3, image: img("clock-0845"), line: "[key:quarter to] [plain:nine]", vi: "chín giờ kém mười lăm" },
        { step: 1, image: img("clock-0745"), ask: { q: "[ask:What time] [be:does] [who:he] [key:have a shower]?", a: "[who:He] [key:has a shower] [be:at] [plain:a quarter to eight]." }, vi: "Mấy giờ bạn ấy tắm?", aVi: "Lúc tám giờ kém mười lăm." },
        { step: 2, image: img("clock-0845"), ask: { q: "[ask:What time] [be:does] [who:he] [key:catch the bus]?", a: "[who:He] [key:catches the bus] [be:at] [plain:a quarter to nine]." }, vi: "Mấy giờ bạn ấy đón xe buýt?", aVi: "Lúc chín giờ kém mười lăm." },
      ] },
      builder: {
        how: "Pick something Tom does, then tap a sentence to hear it.", howVi: "Chọn một việc Tom làm, rồi chạm vào câu để nghe.",
        pickers: [{ label: "Tom’s morning", labelVi: "Buổi sáng của Tom", options: [
          { label: "get up", image: img("get-up") }, { label: "have a shower", image: img("have-a-shower") }, { label: "get dressed", image: img("get-dressed") },
          { label: "have breakfast", image: img("have-breakfast") }, { label: "catch the bus", image: img("catch-the-bus") }] }],
        rows: [["get up", "gets up", "half past seven", "dậy", "bảy giờ rưỡi", "clock-0730"], ["have a shower", "has a shower", "a quarter to eight", "tắm", "tám giờ kém mười lăm", "clock-0745"],
          ["get dressed", "gets dressed", "eight o’clock", "mặc quần áo", "tám giờ", "clock-0800"], ["have breakfast", "has breakfast", "a quarter past eight", "ăn sáng", "tám giờ mười lăm", "clock-0815"],
          ["catch the bus", "catches the bus", "a quarter to nine", "đón xe buýt", "chín giờ kém mười lăm", "clock-0845"]].map(([v, third, time, vv, tv, c], i) => ({
          pick: [i], image: img(c),
          q: `[ask:What time] [be:does] [who:Tom] [key:${v}]?`, a: `[who:He] [key:${third}] [be:at] [plain:${time}].`,
          qVi: `Mấy giờ Tom ${vv}?`, aVi: `Lúc ${tv}.`,
        })),
        legend: [["ask", "What time"], ["be", "does / at"], ["who", "Tom / he"], ["key", "the action"]],
      },
      oops: { wrong: "He gets up on half past seven.", right: "He gets up at half past seven.", tip: "Use at with a time.", tipVi: "Trước giờ dùng at." },
    },

    /* ---------- Lesson 4 · Phonics oy and oi (page 51) ---------- */
    {
      id: "4", time: "Noon", timeVi: "Giữa trưa", title: "oy and oi", titleVi: "Âm oy và oi", sub: "Two spellings, one sound: boy, coin, oil", subVi: "Hai cách viết, một âm",
      stop: img("time-4"), page: 51, cols: 3,
      words: [
        w("boy", "cậu bé", "boy", "Roy is a boy.", "Roy là một cậu bé."),
        w("toy", "đồ chơi", "toy", "The boy has a toy.", "Cậu bé có một món đồ chơi."),
        w("oyster", "con hàu", "oyster", "Look at these oysters!", "Nhìn mấy con hàu này!"),
        w("coin", "đồng xu", "coin", "I’ve got three coins.", "Mình có ba đồng xu."),
        w("oil", "dầu ăn", "oil", "Can I have some oil on my salad?", "Cho mình ít dầu lên rau trộn nhé?"),
        w("soil", "đất trồng", "soil", "I’ve got soil on my shoes.", "Giày mình dính đất."),
      ],
      chant: {
        title: "Roy the boy", titleVi: "Cậu bé Roy", source: OWN, sourceVi: OWNVI, image: img("chant-roy"),
        lines: [
          "Roy is a boy with a brand new toy.",
          "A toy for a boy! Oh, what joy!",
          "The boy drops a coin, a coin in the soil.",
          "Dig in the soil, boy! Find your coin!",
          "An oyster, some oil and a toy on the floor,",
          "Roy the boy wants to play some more!",
        ],
      },
      sounds: [["b", "", "oy", "boy"], ["t", "", "oy", "toy"], ["", "ster", "oy", "oyster"], ["c", "n", "oi", "coin"], ["", "l", "oi", "oil"], ["s", "l", "oi", "soil"]],
      grammar: { title: "oy or oi?", titleVi: "oy hay oi?", steps: [
        { step: "Step 1 · End · Cuối từ", title: "oy at the end", titleVi: "oy thường ở cuối từ", formula: "letter + oy",
          arrows: [["b + oy", "boy", "Cuối từ viết oy."], ["t + oy", "toy", "Cùng một âm /ɔɪ/."]],
          en: "We often write oy at the end of a word.", vi: "Ở cuối từ thường viết oy.", images: [img("boy"), img("toy")],
          examples: [["boy, toy", "cậu bé, đồ chơi"]] },
        { step: "Step 2 · Middle · Giữa từ", title: "oi in the middle", titleVi: "oi thường ở giữa từ", formula: "letter + oi + letter",
          arrows: [["c + oi + n", "coin", "Giữa hai chữ viết oi."], ["s + oi + l", "soil", "Âm vẫn là /ɔɪ/."]],
          en: "We often write oi before a consonant.", vi: "Trước một phụ âm thường viết oi.", images: [img("coin"), img("soil")],
          examples: [["coin, soil, oil", "đồng xu, đất, dầu"]] },
        { step: "Step 3 · Start · Đầu từ", title: "oyster", titleVi: "Từ oyster", formula: "oy + ster",
          arrows: [["oy + ster", "oyster", "oyster viết oy ở đầu."], ["oi + l", "oil", "oil viết oi ở đầu."]],
          en: "Learn these two: oyster and oil.", vi: "Nhớ hai từ: oyster và oil.", images: [img("oyster"), img("oil")],
          examples: [["An oyster. Some oil.", "Một con hàu. Ít dầu."]] },
      ], slides: [
        { step: 1, image: img("boy"), top: "oy", build: [["[plain:b]", "b"], ["[key:oy]", "âm oy"]], vi: "boy = cậu bé" },
        { step: 1, image: img("toy"), top: "oy", build: [["[plain:t]", "t"], ["[key:oy]", "âm oy"]], vi: "toy = đồ chơi" },
        { step: 2, image: img("coin"), top: "oi", build: [["[plain:c]", "c"], ["[key:oi]", "âm oi"], ["[plain:n]", "n"]], vi: "coin = đồng xu" },
        { step: 2, image: img("soil"), line: "[plain:s|key:oi|plain:l]", vi: "soil = đất" },
        { step: 3, images: [img("oyster"), img("oil")], line: "[key:oy|plain:ster]", line2: "[key:oi|plain:l]", vi: "con hàu · dầu ăn" },
        { step: 1, image: img("boy"), ask: { q: "[plain:b _ _] → [ask:oy] [plain:or] [ask:oi]?", a: "[plain:b|key:oy]" }, vi: "boy viết oy hay oi?", aVi: "oy" },
        { step: 2, image: img("coin"), ask: { q: "[plain:c _ _ n] → [ask:oy] [plain:or] [ask:oi]?", a: "[plain:c|key:oi|plain:n]" }, vi: "coin viết oy hay oi?", aVi: "oi" },
      ] },
      oops: { wrong: "boi", right: "boy", tip: "At the end, write oy.", tipVi: "Ở cuối từ viết oy." },
    },

    /* ---------- Lesson 5 · Reading (page 52) ---------- */
    {
      id: "5", time: "Afternoon", timeVi: "Buổi chiều", title: "Cyber school", titleVi: "Trường học qua mạng", sub: "Ellie lives a long way from town. She has lessons at home.", subVi: "Ellie ở rất xa thị trấn, bạn ấy học ở nhà",
      stop: img("time-5"), page: 52,
      words: [
        w("cyber school", "trường học qua mạng", "cyber-school", "I go to cyber school.", "Mình học trường qua mạng."),
        w("a long way from", "cách rất xa", "long-way", "My home is a long way from town.", "Nhà mình cách thị trấn rất xa."),
        w("at home", "ở nhà", "at-home", "I have my lessons at home.", "Mình học ở nhà."),
        w("on the Internet", "trên mạng", "internet", "I talk to my teacher on the Internet.", "Mình nói chuyện với cô trên mạng."),
        w("sports day", "ngày hội thể thao", "sports-day", "We have a sports day.", "Chúng mình có ngày hội thể thao."),
        w("on the weekend", "vào cuối tuần", "weekend-sheep", "On the weekend, I help with the sheep.", "Cuối tuần mình giúp chăm cừu."),
      ],
      reading: {
        title: "Cyber School", titleVi: "Trường học qua mạng", who: "Ellie", source: OWN, sourceVi: OWNVI,
        paras: [
          { en: "Hi! I’m Ellie. I live on a sheep farm in Australia.", vi: "Chào! Mình là Ellie. Mình sống ở một trang trại cừu ở Úc.", image: img("farm-australia") },
          { en: "My school is a long way from my home, so I don’t catch a bus. I go to cyber school!", vi: "Trường cách nhà mình rất xa nên mình không đón xe buýt. Mình học trường qua mạng!", image: img("long-way") },
          { en: "Every day, I get up early. First, I feed the chickens. Then I have a shower and get dressed.", vi: "Ngày nào mình cũng dậy sớm. Đầu tiên mình cho gà ăn. Rồi mình tắm và mặc quần áo.", image: img("feed-chickens") },
          { en: "Next, I have breakfast. Finally, I turn on my computer and school starts. I talk to my teacher on the Internet.", vi: "Tiếp theo mình ăn sáng. Cuối cùng mình bật máy tính và vào học. Mình nói chuyện với cô trên mạng.", image: img("cyber-school") },
          { en: "On the weekend, I help my dad with the sheep. Sometimes we have a sports day and all the students play together.", vi: "Cuối tuần mình giúp bố chăm cừu. Thỉnh thoảng có ngày hội thể thao, học sinh chơi cùng nhau.", image: img("weekend-sheep") },
        ],
        check: [
          { q: "Ellie lives in a town.", answer: false, proof: "I live on a sheep farm" },
          { q: "Ellie doesn’t catch a bus to school.", answer: true, proof: "I don’t catch a bus" },
          { q: "First, Ellie has breakfast.", answer: false, proof: "First, I feed the chickens" },
          { q: "She talks to her teacher on the Internet.", answer: true, proof: "I talk to my teacher on the Internet" },
          { q: "On the weekend, Ellie helps her dad.", answer: true, proof: "I help my dad with the sheep" },
        ],
        order: ["First, I feed the chickens.", "Then I have a shower and get dressed.", "Next, I have breakfast.", "Finally, I turn on my computer."],
      },
      grammar: { title: "First, then, next, finally", titleVi: "Từ nối theo thứ tự", steps: [
        { step: "Step 1 · Order · Thứ tự", title: "First, then, next, finally", titleVi: "Đầu tiên, rồi, tiếp theo, cuối cùng", formula: "First / Then / Next / Finally + I + verb",
          arrows: [["I get up.", "First, I get up.", "Việc đầu tiên thêm First."], ["I have breakfast.", "Next, I have breakfast.", "Việc tiếp theo thêm Next."], ["I go to school.", "Finally, I go to school.", "Việc cuối thêm Finally."]],
          en: "Use these words to tell what happens in order.", vi: "Dùng các từ này để kể theo thứ tự.", image: img("feed-chickens"),
          examples: [["First, I feed the chickens.", "Đầu tiên mình cho gà ăn."], ["Finally, school starts.", "Cuối cùng là vào học."]] },
        { step: "Step 2 · How often · Bao lâu một lần", title: "every day, on the weekend", titleVi: "mỗi ngày, vào cuối tuần", formula: "I + verb + every day / on the weekend",
          arrows: [["I get up early.", "I get up early every day.", "every day đứng cuối câu."], ["every day", "on the weekend", "on the weekend = thứ Bảy, Chủ nhật."]],
          en: "Say when at the end, or at the start with a comma.", vi: "Nói thời gian ở cuối câu, hoặc đầu câu có dấu phẩy.", image: img("weekend-sheep"),
          examples: [["I get up early every day.", "Ngày nào mình cũng dậy sớm."], ["On the weekend, I help my dad.", "Cuối tuần mình giúp bố."]] },
      ], slides: [
        { step: 1, image: img("feed-chickens"), top: "First", build: [["[ask:First],", "đầu tiên"], ["[who:I]", "mình"], ["[key:feed]", "cho ăn"], ["[plain:the chickens].", "đàn gà"]], vi: "Đầu tiên mình cho gà ăn." },
        { step: 1, image: img("get-dressed"), line: "[ask:Then] [who:I] [key:get dressed].", vi: "Rồi mình mặc quần áo." },
        { step: 1, image: img("have-breakfast"), line: "[ask:Next], [who:I] [key:have] [plain:breakfast].", vi: "Tiếp theo mình ăn sáng." },
        { step: 1, image: img("cyber-school"), line: "[ask:Finally], [who:I] [key:turn on] [plain:my computer].", vi: "Cuối cùng mình bật máy tính." },
        { step: 2, image: img("get-up"), line: "[who:I] [key:get up] [plain:early] [ask:every day].", vi: "Ngày nào mình cũng dậy sớm." },
        { step: 2, image: img("weekend-sheep"), line: "[ask:On the weekend], [who:I] [key:help] [plain:my dad].", vi: "Cuối tuần mình giúp bố." },
        { step: 1, images: [img("feed-chickens"), img("have-a-shower")], ask: { q: "[plain:the chickens] → [ask:First] [plain:or] [ask:Then]?", a: "[ask:First], [who:I] [key:feed] [plain:the chickens]." }, vi: "Việc cho gà ăn là First hay Then?", aVi: "First" },
      ] },
      oops: { wrong: "First I get up, after finally I go.", right: "First, I get up. Finally, I go to school.", tip: "Put First at the start and Finally at the end.", tipVi: "First đặt đầu chuỗi, Finally đặt cuối." },
    },

    /* ---------- Lesson 6 · Listening, speaking and writing (page 53) ---------- */
    {
      id: "6", time: "Sunset", timeVi: "Hoàng hôn", title: "Ellie’s day", titleVi: "Một ngày của Ellie", sub: "Listen to Ellie’s day, ask about yours, and use capital letters", subVi: "Nghe, hỏi đáp và viết hoa tên riêng",
      stop: img("time-6"), page: 53,
      words: [
        w("feed the chickens", "cho gà ăn", "feed-chickens", "I feed the chickens.", "Mình cho gà ăn."),
        w("start school", "bắt đầu học", "start-school", "I start school at half past eight.", "Mình vào học lúc tám giờ rưỡi."),
        w("finish school", "tan học", "finish-school", "I finish school at three o’clock.", "Mình tan học lúc ba giờ."),
        w("watch a film", "xem phim", "watch-film", "I watch a film with my family.", "Mình xem phim cùng gia đình."),
        w("do my homework", "làm bài tập", "homework", "I do my homework every day.", "Ngày nào mình cũng làm bài tập."),
        w("play outside", "chơi ngoài trời", "play-outside", "Then I go outside and play.", "Rồi mình ra ngoài chơi."),
      ],
      listening: {
        title: "Ellie’s day", titleVi: "Ngày của Ellie", source: OWN, sourceVi: OWNVI,
        script: ["Hello, it’s Ellie.", "I get up at six o’clock. First, I feed the chickens.", "Then I have breakfast at seven o’clock.", "School starts at half past eight.", "I finish school at three o’clock.", "In the evening, I watch a film with my family."],
        /* pictures a–e in the order they are shown; `at` = the place each has in the recording (1–5) */
        pics: [
          { letter: "a", image: img("start-school"), label: "School starts", at: 3 },
          { letter: "b", image: img("watch-film"), label: "Watch a film", at: 5 },
          { letter: "c", image: img("feed-chickens"), label: "Feed the chickens", at: 1 },
          { letter: "d", image: img("finish-school"), label: "Finish school", at: 4 },
          { letter: "e", image: img("ellie-breakfast"), label: "Breakfast", at: 2 },
        ],
      },
      writing: {
        title: "Capital letters", titleVi: "Viết hoa tên riêng",
        note: "Names of people, places and films start with a capital letter.", noteVi: "Tên người, tên nơi và tên phim viết hoa chữ đầu.",
        items: [
          { words: ["ellie", "lives", "on", "a", "farm", "in", "australia."], caps: [0, 6] },
          { words: ["mrs.", "brown", "is", "my", "teacher."], caps: [0, 1] },
          { words: ["carlos", "comes", "from", "mexico."], caps: [0, 3] },
          { words: ["my", "friends", "are", "amy", "and", "max."], caps: [0, 3, 5] },
          { words: ["we", "watch", "finding", "nemo."], caps: [0, 2, 3] },
        ],
      },
      grammar: { title: "Ask about your day", titleVi: "Hỏi về một ngày của bạn", steps: [
        { step: "Step 1 · Ask you · Hỏi bạn", title: "What time do you … ?", titleVi: "Hỏi giờ của bạn", formula: "What time + do + you + verb + ?",
          arrows: [["You get up.", "Do you get up?", "you → dùng Do."], ["Do you get up?", "What time do you get up?", "Thêm What time lên đầu."]],
          en: "Ask a friend with do you.", vi: "Hỏi bạn thì dùng do you.", image: img("clock-0745"),
          examples: [["What time do you get up?", "Mấy giờ bạn dậy?"]] },
        { step: "Step 2 · Say yours · Nói của em", title: "I … at …", titleVi: "Trả lời với at", formula: "I + verb + at + time",
          arrows: [["He gets up", "I get up", "Nói về mình: không thêm s."], ["six o’clock", "at six o’clock", "Trước giờ dùng at."]],
          en: "Answer with I and at.", vi: "Trả lời bằng I và at.", image: img("get-up"),
          examples: [["I get up at six o’clock.", "Mình dậy lúc sáu giờ."]] },
        { step: "Step 3 · Names · Tên riêng", title: "Proper nouns", titleVi: "Danh từ riêng viết hoa", formula: "Name / Country / Film → Capital letter",
          arrows: [["ellie", "Ellie", "Tên người viết hoa."], ["australia", "Australia", "Tên nước viết hoa."], ["sheep", "sheep", "Danh từ chung không viết hoa."]],
          en: "Names of people and places start with a capital letter.", vi: "Tên người, tên nước viết hoa chữ đầu.", image: img("farm-australia"),
          examples: [["Ellie lives in Australia.", "Ellie sống ở Úc."]] },
      ], slides: [
        { step: 1, image: img("get-up"), top: "Ask me", build: [["[ask:What time]", "mấy giờ"], ["[be:do]", "…"], ["[who:you]", "bạn"], ["[key:get up]?", "thức dậy"]], vi: "Mấy giờ bạn dậy?" },
        { step: 2, image: img("clock-0730"), top: "You answer", build: [["[who:I]", "mình"], ["[key:get up]", "thức dậy"], ["[be:at]", "lúc"], ["[plain:half past seven].", "bảy giờ rưỡi"]], vi: "Mình dậy lúc bảy giờ rưỡi." },
        { step: 3, pair: ["ellie", "Ellie"], mark: "→", vi: "Tên người → viết hoa", say: "Ellie." },
        { step: 3, pair: ["australia", "Australia"], mark: "→", vi: "Tên nước → viết hoa", say: "Australia." },
        { step: 3, image: img("watch-film"), line: "[who:Max] [key:likes] [plain:Finding Nemo].", vi: "Tên phim cũng viết hoa." },
        { step: 1, image: img("finish-school"), ask: { q: "[ask:What time] [be:do] [who:you] [key:finish school]?", a: "[who:I] [key:finish school] [be:at] [plain:three o’clock]." }, vi: "Mấy giờ bạn tan học?", aVi: "Mình tan học lúc ba giờ." },
        { step: 3, ask: { q: "[plain:carlos, mexico, song]: [ask:capital letters?]", a: "[key:Carlos,] [key:Mexico,] [plain:song]" }, vi: "Từ nào viết hoa?", aVi: "Carlos và Mexico viết hoa, song thì không." },
      ] },
      builder: {
        how: "Pick something you do and a time. Say the sentence about yourself.", howVi: "Chọn một việc và một giờ, rồi tập nói về mình.",
        pickers: [
          { label: "What?", labelVi: "Việc gì?", options: [{ label: "get up", image: img("get-up") }, { label: "have breakfast", image: img("have-breakfast") }, { label: "do my homework", image: img("homework") }] },
          { label: "When?", labelVi: "Lúc nào?", options: [{ label: "six o’clock" }, { label: "half past seven" }, { label: "five o’clock" }] },
        ],
        rows: [["get up", "dậy"], ["have breakfast", "ăn sáng"], ["do my homework", "làm bài tập"]].flatMap(([v, vv], i) =>
          [["six o’clock", "sáu giờ"], ["half past seven", "bảy giờ rưỡi"], ["five o’clock", "năm giờ"]].map(([t, tv], j) => ({
            pick: [i, j],
            q: `[ask:What time] [be:do] [who:you] [key:${v.replace(" my ", " your ")}]?`, a: `[who:I] [key:${v}] [be:at] [plain:${t}].`,
            qVi: `Mấy giờ bạn ${vv}?`, aVi: `Mình ${vv} lúc ${tv}.`,
          }))),
        legend: [["ask", "What time"], ["be", "do / at"], ["who", "I / you"], ["key", "the action"]],
      },
      oops: { wrong: "ellie lives in australia.", right: "Ellie lives in Australia.", tip: "Names and countries need capital letters.", tipVi: "Tên người và tên nước phải viết hoa." },
    },
  ];

  /* ---------- questions: about 10 for each lesson, plus a mixed round ---------- */
  const Q = [];
  const add = (mode, id, lesson, prompt, answer, more = {}) => Q.push({ id, lesson, mode, prompt, answer, ...more });
  const mc = (id, lesson, prompt, answer, others, more) => add("mc", id, lesson, prompt, answer, { options: [answer, ...others], ...more });
  const tf = (id, lesson, prompt, ok, more) => add("tf", id, lesson, `True or False: ${prompt}`, ok ? "True" : "False", more);
  const blank = (id, lesson, prompt, answer, more) => add("blank", id, lesson, prompt, answer, more);
  const scr = (id, lesson, answer, prompt = "Put the words in order.", more = {}) => add("scramble", id, lesson, prompt, answer, { words: answer.split(" "), ...more });

  /* lesson 1 */
  mc("l1-01", "1", "What is she doing?", "She is getting up.", ["She is catching the bus.", "She is brushing her hair."], { image: img("get-up") });
  mc("l1-02", "1", "Which one is this?", "brush my teeth", ["brush my hair", "get dressed"], { image: img("brush-my-teeth") });
  mc("l1-03", "1", "Which one is this?", "walk to school", ["catch the bus", "have a shower"], { image: img("walk-to-school") });
  mc("l1-04", "1", "I ___ breakfast with my family.", "have", ["brush", "catch"], { image: img("have-breakfast") });
  mc("l1-05", "1", "I ___ my hair.", "brush", ["have", "walk"], { image: img("brush-my-hair") });
  tf("l1-06", "1", "Amy’s cousin Jim is a jackaroo.", true, { image: img("story-2") });
  tf("l1-07", "1", "Jim gets up very late.", false, { image: img("story-3"), hint: "He gets up at five o’clock." });
  mc("l1-08", "1", "Who is the email from?", "Jim", ["Holly", "Max"], { image: img("story-1") });
  blank("l1-09", "1", "I catch the ___ to school.", "bus", { image: img("catch-the-bus"), hint: "b _ s" });
  scr("l1-10", "1", "I have a shower every morning.");

  /* lesson 2 */
  mc("l2-01", "2", "He ___ up early.", "gets", ["get", "getting"], { image: img("get-up") });
  mc("l2-02", "2", "I ___ breakfast at eight o’clock.", "have", ["has", "having"], { image: img("have-breakfast") });
  mc("l2-03", "2", "She ___ breakfast at seven o’clock.", "has", ["have", "haves"], { image: img("have-breakfast") });
  mc("l2-04", "2", "___ he live in a big house?", "Does", ["Do", "Is"], { image: img("big-house") });
  mc("l2-05", "2", "Do you walk to school? Yes, I ___.", "do", ["does", "am"], { image: img("walk-to-school") });
  mc("l2-06", "2", "They ___ catch the train.", "don’t", ["doesn’t", "isn’t"], { image: img("catch-the-train") });
  tf("l2-07", "2", "“He doesn’t gets up late” is correct.", false, { hint: "After doesn’t, the verb has no s." });
  blank("l2-08", "2", "Does she brush her hair? Yes, she ___.", "does", { image: img("brush-my-hair") });
  scr("l2-09", "2", "What time does he start work?", "Put the question in order.", { image: img("start-work") });
  scr("l2-10", "2", "We catch the bus to school.", "Put the words in order.", { image: img("catch-the-bus") });

  /* lesson 3 */
  mc("l3-01", "3", "What time is it?", "half past seven", ["quarter past seven", "seven o’clock"], { image: img("clock-0730") });
  mc("l3-02", "3", "What time is it?", "quarter to eight", ["quarter past eight", "half past eight"], { image: img("clock-0745") });
  mc("l3-03", "3", "What time is it?", "quarter past eight", ["quarter to eight", "eight o’clock"], { image: img("clock-0815") });
  mc("l3-04", "3", "What time is it?", "quarter to nine", ["quarter past nine", "half past nine"], { image: img("clock-0845") });
  mc("l3-05", "3", "___ time does Tom get up?", "What", ["Where", "Who"]);
  mc("l3-06", "3", "Tom gets up ___ half past seven.", "at", ["on", "in"]);
  tf("l3-07", "3", "Tom catches the bus at a quarter to nine.", true, { image: img("catch-the-bus") });
  tf("l3-08", "3", "Tom has breakfast at eight o’clock.", false, { image: img("have-breakfast"), hint: "He has breakfast at a quarter past eight." });
  blank("l3-09", "3", "He gets dressed at eight ___.", "o’clock", { accept: ["o’clock", "o'clock", "oclock"], image: img("clock-0800") });
  scr("l3-10", "3", "What time does he have a shower?", "Put the question in order.");

  /* lesson 4 */
  mc("l4-01", "4", "Which word is this?", "boy", ["coin", "soil"], { image: img("boy") });
  mc("l4-02", "4", "Which word is this?", "oyster", ["oil", "toy"], { image: img("oyster") });
  mc("l4-03", "4", "c ___ n", "oi", ["oy", "ay"], { image: img("coin") });
  mc("l4-04", "4", "t ___", "oy", ["oi", "or"], { image: img("toy") });
  mc("l4-05", "4", "Which word has oi?", "soil", ["boy", "toy"]);
  mc("l4-06", "4", "Which word has oy?", "oyster", ["coin", "oil"]);
  tf("l4-07", "4", "“oy” and “oi” make the same sound.", true);
  tf("l4-08", "4", "“boi” is the right spelling.", false, { image: img("boy") });
  blank("l4-09", "4", "s ___ l (in the garden)", "oi", { image: img("soil") });
  scr("l4-10", "4", "The boy has a new toy.", "Put the words in order.", { image: img("toy") });

  /* lesson 5 */
  mc("l5-01", "5", "Ellie lives on a ___ farm.", "sheep", ["fish", "horse"], { image: img("farm-australia"), passage: "I live on a sheep farm in Australia." });
  mc("l5-02", "5", "Where are Ellie’s lessons?", "at home", ["in town", "on the bus"], { image: img("at-home"), passage: "My school is a long way from my home. I go to cyber school." });
  mc("l5-03", "5", "___, I feed the chickens.", "First", ["Finally", "Every"], { image: img("feed-chickens") });
  mc("l5-04", "5", "I play with my friends ___ the weekend.", "on", ["at", "in"], { image: img("play-outside") });
  tf("l5-05", "5", "Ellie catches a bus to school.", false, { passage: "My school is a long way from my home, so I don’t catch a bus." });
  tf("l5-06", "5", "Ellie talks to her teacher on the Internet.", true, { image: img("cyber-school") });
  mc("l5-07", "5", "Which word comes last?", "Finally", ["First", "Then"]);
  blank("l5-08", "5", "I get up early every ___.", "day", { image: img("get-up") });
  scr("l5-09", "5", "Then I have a shower and get dressed.", "Put the words in order.");
  scr("l5-10", "5", "On the weekend, I help my dad.", "Put the words in order.", { image: img("weekend-sheep") });

  /* lesson 6 */
  mc("l6-01", "6", "What does Ellie do first?", "She feeds the chickens.", ["She watches a film.", "She finishes school."], { image: img("feed-chickens"), passage: "I get up at six o’clock. First, I feed the chickens." });
  mc("l6-02", "6", "What time does Ellie finish school?", "three o’clock", ["half past eight", "seven o’clock"], { image: img("finish-school"), passage: "School starts at half past eight. I finish school at three o’clock." });
  mc("l6-03", "6", "What time do you get up? ___ get up at seven.", "I", ["He", "Does"]);
  mc("l6-04", "6", "Which word needs a capital letter?", "australia", ["sheep", "farm"]);
  mc("l6-05", "6", "Which sentence is right?", "Ellie lives in Australia.", ["ellie lives in Australia.", "Ellie lives in australia."]);
  tf("l6-06", "6", "“sheep” is a proper noun.", false);
  tf("l6-07", "6", "Ellie watches a film with her family in the evening.", true, { passage: "In the evening, I watch a film with my family." });
  blank("l6-08", "6", "I do my ___ every day.", "homework", { image: img("homework") });
  scr("l6-09", "6", "What time do you get up?", "Put the question in order.");
  scr("l6-10", "6", "I watch a film with my family.", "Put the words in order.", { image: img("watch-film") });

  /* mixed */
  mc("mx-01", "mix", "He ___ his teeth after breakfast.", "brushes", ["brush", "brushing"], { image: img("brush-my-teeth") });
  mc("mx-02", "mix", "He ___ the bus at eight.", "catches", ["catch", "catching"], { image: img("catch-the-bus") });
  mc("mx-03", "mix", "Which one do you do first?", "get up", ["catch the bus", "finish school"]);
  mc("mx-04", "mix", "___ she walk to school?", "Does", ["Do", "Are"]);
  tf("mx-05", "mix", "Jim looks after sheep.", true, { image: img("look-after-sheep") });
  tf("mx-06", "mix", "“oyster” has the oy sound.", true, { image: img("oyster") });
  scr("mx-07", "mix", "Does Jim ride a horse?", "Put the question in order.", { image: img("ride-a-horse") });
  blank("mx-08", "mix", "She gets up at half ___ six.", "past");

  /* the twelve pictures of the big review: each right answer brings one sheep home */
  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["1", 0], ["1", 1], ["1", 3], ["1", 6], ["2", 1], ["2", 2], ["3", 1], ["3", 5], ["4", 3], ["5", 0], ["6", 0], ["6", 3]];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit6-sunrise-station", title: "Sunrise Station", titleWords: ["Sunrise", "Station"], course: "Family and Friends 3, Unit 6", home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "Jim’s sheep station in Australia: the child spends one whole day there, sunrise to night, one time of day for each lesson",
      navigation: "six round time-of-day pictures set along the sun’s path, with the sun over the one you are at; then the sheep muster, the question shed and the games",
      signature: "Jim’s emails as an inbox, a day diary for grammar, and a muster where every right answer brings a sheep into the pen before night",
      fonts: ["Sigmar One", "Andika", "Mali"],
      palette: ["#5a2410", "#ffb238", "#66752f", "#c4501c", "#4b3f8f", "#fff6e8"],
      motifs: ["sun path", "time-of-day pictures", "diary pages", "sheep"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Sunrise over a sheep station: Jim on his horse among the sheep", line: "Wake up with Jim on his sheep farm. What time do you get up?", lineVi: "Thức dậy cùng Jim ở trang trại cừu. Bạn dậy lúc mấy giờ?", start: "Start the day", focus: "60% 50%" },
    guide: { name: "Jim", image: img("jim"), face: img("jim-face"), alt: "Jim the jackaroo", hello: "G’day! Come and spend a day with me." },
    icons: Object.fromEntries(["back", "next", "up", "close", "listen", "ear", "hand", "box", "check", "cross", "star", "arrow", "arrow-down", "present", "map", "fullscreen", "bar", "pin", "sun", "play", "again", "eye", "flag", "crest", "game-match", "game-fill", "game-trail", "game-joust", "knight-a", "knight-b", "castle", "favicon"].map((n) => [n, icon(n)])),
    lessons,
    final: {
      intro: "Bring the sheep home before night. Every right answer brings one sheep into the pen.",
      introVi: "Đưa đàn cừu về trước khi trời tối. Mỗi câu đúng đưa một chú cừu vào chuồng.",
      summary: [
        { lesson: "Jim’s morning", lessonVi: "Buổi sáng của Jim", cue: "What do you do every morning?", cueVi: "Buổi sáng bạn làm gì?", reply: "I get up and have breakfast.", replyVi: "Mình thức dậy và ăn sáng.", key: "get up · have a shower · get dressed", keyVi: "thức dậy · tắm · mặc đồ" },
        { lesson: "Jim’s life", lessonVi: "Cuộc sống của Jim", cue: "Does he get up late?", cueVi: "Anh ấy có dậy muộn không?", reply: "No, he doesn’t. He gets up early.", replyVi: "Không. Anh ấy dậy sớm.", key: "He gets up. He doesn’t get up.", keyVi: "he / she thêm s; doesn’t + động từ nguyên" },
        { lesson: "What time?", lessonVi: "Mấy giờ?", cue: "What time does Tom get up?", cueVi: "Mấy giờ Tom dậy?", reply: "He gets up at half past seven.", replyVi: "Bạn ấy dậy lúc bảy giờ rưỡi.", key: "at + time", keyVi: "at + giờ" },
        { lesson: "oy and oi", lessonVi: "Âm oy và oi", cue: "How do you spell it?", cueVi: "Đánh vần thế nào?", reply: "boy and coin", replyVi: "boy và coin", key: "oy at the end, oi in the middle", keyVi: "oy cuối từ, oi giữa từ" },
        { lesson: "Cyber school", lessonVi: "Trường qua mạng", cue: "What does Ellie do first?", cueVi: "Ellie làm gì đầu tiên?", reply: "First, she feeds the chickens.", replyVi: "Đầu tiên bạn ấy cho gà ăn.", key: "first → then → next → finally", keyVi: "đầu tiên → rồi → tiếp theo → cuối cùng" },
        { lesson: "Ellie’s day", lessonVi: "Một ngày của Ellie", cue: "What time do you get up?", cueVi: "Mấy giờ bạn dậy?", reply: "I get up at six o’clock.", replyVi: "Mình dậy lúc sáu giờ.", key: "Ellie · Australia · Mrs. Brown", keyVi: "tên riêng viết hoa" },
      ],
      skip: [],
      stop: img("night"),
    },
    collect: {
      lock: "pen",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "Sheep home: {n} of {total}", boardVi: "Cừu đã về: {n}/{total}",
      got: "A sheep for “{word}”!", gotVi: "Một chú cừu cho “{vi}”!",
      all: "All the sheep are home. Good night, station!", allVi: "Đàn cừu đã về hết. Chúc trạm ngủ ngon!",
      some: "{n} sheep are home. Try again for the rest.", someVi: "{n} chú cừu đã về. Thử lại để gọi nốt nhé.",
      again: "Muster again", againVi: "Lùa cừu lại",
      how: "Answer the question to call a sheep home.", finish: "Finish the day", cheerAll: "What a day!", cheerSome: "Nice work!",
    },
    questions: Q,
  };
})();
