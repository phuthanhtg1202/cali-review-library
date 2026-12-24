/* Passport Gates, Family and Friends 3 Unit 1 "They're from Australia!".
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/passport.js.
   Words, sentence patterns, phonics words and listening answers come from Teacher's Book 3. The story, song, chant,
   reading and listening texts here are written for this review (each says so in `source`); the book's own recordings
   are on the class CD. Every picture and icon in assets/img/ is a blank placeholder: ART-PROMPTS.md has its prompt. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* ---------- grammar slide helpers ---------- */
  const build = (step, image, top, pieces, vi, say) => ({ step, image: img(image), top, build: pieces, vi, say });
  const pair = (step, a, b, vi, say) => ({ step, pair: [a, b], vi, say: say || `${a}. ${b}.` });
  const ask = (step, image, q, a, vi, aVi) => ({ step, image: img(image), ask: { q, a }, vi, aVi });
  const bad = (step, wrong, line, vi) => ({ step, bad: wrong, line, vi });

  /* ---------- lessons ---------- */
  const lessons = [
    {
      oops: { wrong: "He from Australia.", right: "He’s from Australia.", tip: "He needs ’s.", tipVi: "Sau He phải có ’s." },
      id: "1", title: "Countries", titleVi: "Các nước", sub: "Meet the cousins at the airport", subVi: "Gặp anh chị em họ ở sân bay",
      stop: img("flag-australia"), cols: 4,
      words: [
        w("South Korea", "Hàn Quốc", "flag-south-korea", "She’s from South Korea.", "Bạn ấy đến từ Hàn Quốc."),
        w("Vietnam", "Việt Nam", "flag-vietnam", "I’m from Vietnam.", "Mình đến từ Việt Nam."),
        w("Mexico", "Mê-hi-cô", "flag-mexico", "He’s from Mexico.", "Bạn ấy đến từ Mê-hi-cô."),
        w("Spain", "Tây Ban Nha", "flag-spain", "He’s from Spain.", "Bạn ấy đến từ Tây Ban Nha."),
        w("Thailand", "Thái Lan", "flag-thailand", "She’s from Thailand.", "Bạn ấy đến từ Thái Lan."),
        w("Australia", "Úc", "flag-australia", "They’re from Australia!", "Các bạn ấy đến từ Úc!"),
        w("the U.S.A.", "Mỹ", "flag-usa", "They’re from the U.S.A.", "Các bạn ấy đến từ Mỹ.", { say: "the U S A" }),
        w("Brazil", "Bra-xin", "flag-brazil", "They’re from Brazil.", "Các bạn ấy đến từ Bra-xin."),
      ],
      grammar: {
        kind: "talk", title: "Meet and greet", titleVi: "Chào hỏi và giới thiệu",
        steps: [
          { step: "Step 1 · Meet · Gặp mặt", title: "Say hello", titleVi: "Chào hỏi", formula: "Hi! + I’m + name",
            arrows: [["name", "I’m Holly", "Nói tên mình: I’m + tên."], ["Holly", "Hi! I’m Holly", "Chào trước rồi nói tên."]],
            en: "Say hi and your name.", vi: "Chào và nói tên của em.", image: img("story-1"),
            examples: [["Hi! I’m Holly.", "Chào bạn! Mình là Holly."], ["Hi, Amy!", "Chào Amy!"]] },
          { step: "Step 2 · Friend · Giới thiệu", title: "This is my friend", titleVi: "Đây là bạn của mình", formula: "This is + my + friend / cousin",
            arrows: [["friend", "This is my friend", "Giới thiệu một người: This is + my + …"], ["my friend", "my cousin", "Đổi từ cuối: bạn → anh chị em họ."]],
            en: "Point and introduce.", vi: "Chỉ vào và giới thiệu.", image: img("story-2"),
            examples: [["This is my cousin.", "Đây là anh (chị) họ của mình."], ["Nice to meet you!", "Rất vui được gặp bạn!"]] },
          { step: "Step 3 · Country · Đất nước", title: "Say where from", titleVi: "Nói quê ở đâu", formula: "He’s / She’s + from + country",
            arrows: [["a boy", "He’s from …", "Con trai → He’s."], ["a girl", "She’s from …", "Con gái → She’s."], ["country", "Australia", "Nước viết hoa chữ đầu."]],
            en: "Say the country.", vi: "Nói tên nước.", image: img("flag-australia"),
            examples: [["He’s from Australia.", "Bạn ấy đến từ Úc."], ["Really?", "Thật à?"]] },
        ],
        slides: [
          build(1, "story-1", "Say hi", [["[plain:Hi!]", "chào"], ["[be:I’m]", "mình là"], ["[key:Holly].", "tên"]], "Chào bạn! Mình là Holly."),
          ask(1, "holly", "[plain:Hi!] [be:I’m] [key:Holly]. [ask:And you]?", "[plain:Hi!] [be:I’m] [key:Amy].", "Chào! Mình là Holly. Còn bạn?", "Chào! Mình là Amy."),
          build(2, "story-2", "Meet a friend", [["[who:This]", "đây"], ["[be:is]", "là"], ["[plain:my cousin].", "anh chị em họ của mình"]], "Đây là anh (chị) họ của mình."),
          ask(2, "story-2", "[plain:Nice to meet you]!", "[plain:Nice to meet you, too]!", "Rất vui được gặp bạn!", "Mình cũng vậy!"),
          build(3, "amy", "Where from?", [["[who:She|be:’s]", "bạn ấy (nữ)"], ["[key:from]", "đến từ"], ["[plain:Australia].", "nước Úc"]], "Bạn ấy đến từ Úc."),
          bad(3, "He from Australia.", "[who:He|be:’s] [key:from] [plain:Australia].", "Đừng quên ’s sau He."),
        ],
      },
      story: {
        title: "At the airport", titleVi: "Ở sân bay", right: ["Amy", "Leo"],
        source: "A short story written for this review. The book story is on page 8 of the Student Book (CD w 07).",
        panels: [
          { image: img("story-1"), alt: "Holly, Max and Mom wait at the airport with a sign",
            lines: [["Mom", "Look! Our cousins are here.", "Nhìn kìa! Anh chị họ của các con đến rồi."], ["Holly", "Hi! I’m Holly.", "Chào! Mình là Holly."]] },
          { image: img("story-2"), alt: "Amy and Leo wave with their suitcases",
            lines: [["Amy", "Hi, Holly! This is my brother, Leo.", "Chào Holly! Đây là anh mình, Leo."], ["Max", "Nice to meet you!", "Rất vui được gặp bạn!"]] },
          { image: img("story-3"), alt: "Leo shows a photo of a beach while Max looks surprised",
            lines: [["Leo", "We’re from Australia.", "Bọn mình đến từ Úc."], ["Max", "Really? That’s far!", "Thật à? Xa quá!"]] },
        ],
      },
    },
    {
      oops: { wrong: "They is from Spain.", right: "They’re from Spain.", tip: "They goes with are.", tipVi: "They đi với are." },
      id: "2", title: "I’m, he’s, they’re", titleVi: "I’m, he’s, they’re", sub: "Subject pronouns and short forms of be", subVi: "Đại từ và dạng ngắn của be",
      stop: img("pronoun-they"), cols: 4,
      words: [
        w("I", "tôi, mình", "pronoun-i", "I’m from Vietnam.", "Mình đến từ Việt Nam."),
        w("you", "bạn", "pronoun-you", "You’re from Spain.", "Bạn đến từ Tây Ban Nha."),
        w("he", "cậu ấy, anh ấy", "pronoun-he", "He’s from Brazil.", "Cậu ấy đến từ Bra-xin."),
        w("she", "cô ấy, chị ấy", "pronoun-she", "She’s from Thailand.", "Cô ấy đến từ Thái Lan."),
        w("it", "nó", "pronoun-it", "It’s from Australia.", "Nó đến từ Úc."),
        w("we", "chúng tôi, chúng mình", "pronoun-we", "We’re from Mexico.", "Chúng mình đến từ Mê-hi-cô."),
        w("they", "họ, chúng", "pronoun-they", "They’re from Mexico.", "Họ đến từ Mê-hi-cô."),
      ],
      grammar: { steps: [
        { step: "Step 1 · I · Mình", title: "I’m = I am", titleVi: "I’m là I am", formula: "I + am → I’m",
          arrows: [["I am", "I’m", "Viết gộp: bỏ chữ a, thêm dấu ’."], ["I’m", "I’m from + country", "Thêm from và tên nước."]],
          en: "Use I’m for yourself.", vi: "Dùng I’m để nói về mình.", image: img("pronoun-i"),
          examples: [["I’m from South Korea.", "Mình đến từ Hàn Quốc."], ["Where are you from?", "Bạn đến từ đâu?"]] },
        { step: "Step 2 · One · Một người", title: "he’s, she’s, it’s", titleVi: "Một người hoặc một vật", formula: "he / she / it + is → he’s",
          arrows: [["a boy", "he", "Con trai → he."], ["a girl", "she", "Con gái → she."], ["he is", "he’s", "Viết gộp: bỏ chữ i, thêm ’."]],
          en: "One person or thing: add ’s.", vi: "Một người, một vật: thêm ’s.", images: [img("pronoun-he"), img("pronoun-she"), img("pronoun-it")],
          examples: [["He’s from Brazil.", "Cậu ấy đến từ Bra-xin."], ["Where is he from?", "Cậu ấy đến từ đâu?"]] },
        { step: "Step 3 · Many · Nhiều người", title: "you’re, we’re, they’re", titleVi: "Bạn, chúng mình, họ", formula: "you / we / they + are → they’re",
          arrows: [["two people", "they", "Hai người trở lên → they."], ["me and you", "we", "Có mình trong đó → we."], ["they are", "they’re", "Viết gộp: bỏ chữ a, thêm ’."]],
          en: "Use ’re with you, we, they.", vi: "Dùng ’re với you, we, they.", images: [img("pronoun-you"), img("pronoun-we"), img("pronoun-they")],
          examples: [["They’re from Mexico.", "Họ đến từ Mê-hi-cô."], ["Where are they from?", "Họ đến từ đâu?"]] },
      ], slides: [
        pair(1, "I’m", "I am", "I’m là cách viết ngắn của I am."),
        build(1, "pronoun-i", "About me", [["[who:I|be:’m]", "mình là"], ["[key:from]", "đến từ"], ["[plain:Vietnam].", "Việt Nam"]], "Mình đến từ Việt Nam."),
        pair(2, "he’s", "he is", "he’s là cách viết ngắn của he is."),
        build(2, "pronoun-he", "One boy", [["[who:He|be:’s]", "cậu ấy"], ["[key:from]", "đến từ"], ["[plain:Brazil].", "Bra-xin"]], "Cậu ấy đến từ Bra-xin."),
        build(2, "pronoun-she", "One girl", [["[who:She|be:’s]", "cô ấy"], ["[key:from]", "đến từ"], ["[plain:Thailand].", "Thái Lan"]], "Cô ấy đến từ Thái Lan."),
        ask(2, "pronoun-it", "[ask:Where] [be:is] [who:it] [key:from]?", "[who:It|be:’s] [key:from] [plain:Australia].", "Nó đến từ đâu?", "Nó đến từ Úc."),
        pair(3, "they’re", "they are", "they’re là cách viết ngắn của they are."),
        build(3, "pronoun-they", "Two people", [["[ask:Where]", "ở đâu"], ["[be:are]", "thì"], ["[who:they]", "họ"], ["[key:from]?", "đến từ"]], "Họ đến từ đâu?"),
        build(3, "pronoun-we", "Me and you", [["[who:We|be:’re]", "chúng mình"], ["[key:from]", "đến từ"], ["[plain:Mexico].", "Mê-hi-cô"]], "Chúng mình đến từ Mê-hi-cô."),
        bad(3, "They is from Spain.", "[who:They|be:’re] [key:from] [plain:Spain].", "They đi với are, không đi với is."),
      ] },
      builder: {
        how: "Pick who and a country, then tap a sentence to hear it.", howVi: "Chọn người và nước, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Leo", image: img("leo") }, { label: "Amy", image: img("amy") }, { label: "Amy and Leo", image: img("amy-leo") }] },
          { label: "Where from?", labelVi: "Ở đâu?", options: [{ label: "Australia", image: img("flag-australia") }, { label: "Brazil", image: img("flag-brazil") }, { label: "Spain", image: img("flag-spain") }] },
        ],
        rows: (() => {
          const who = [["He", "Leo", "is", "he"], ["She", "Amy", "is", "she"], ["They", "Amy and Leo", "are", "they"]];
          const lands = [["Australia", "Úc"], ["Brazil", "Bra-xin"], ["Spain", "Tây Ban Nha"]];
          return who.flatMap(([P, , be, p], i) => lands.map(([land, landVi], j) => ({
            pick: [i, j], q: `[ask:Where] [be:${be}] [who:${p}] [key:from]?`, a: `[who:${P}|be:${be === "is" ? "’s" : "’re"}] [key:from] [plain:${land}].`,
            qVi: `${["Cậu ấy", "Cô ấy", "Họ"][i]} đến từ đâu?`, aVi: `${["Cậu ấy", "Cô ấy", "Họ"][i]} đến từ ${landVi}.`,
          })));
        })(),
        legend: [["ask", "where"], ["be", "am / is / are"], ["who", "who"], ["key", "from"], ["plain", "country"]],
      },
    },
    {
      oops: { wrong: "How old you are?", right: "How old are you?", tip: "In a question, are comes before you.", tipVi: "Trong câu hỏi, are đứng trước you." },
      id: "3", title: "Friends and ages", titleVi: "Bạn bè và tuổi", sub: "Ask, answer and sing", subVi: "Hỏi, trả lời và hát",
      stop: img("kid-ji-young"), cols: 4,
      words: [
        w("friend", "bạn", "friend", "This is my friend.", "Đây là bạn của mình."),
        w("cousin", "anh chị em họ", "cousin", "Leo is my cousin.", "Leo là anh họ của mình."),
        w("boy", "bạn trai", "boy", "He’s a boy.", "Cậu ấy là con trai."),
        w("girl", "bạn gái", "girl", "She’s a girl.", "Cô ấy là con gái."),
        w("photo", "bức ảnh", "photo", "This is a photo.", "Đây là một bức ảnh."),
        w("birthday", "sinh nhật", "birthday", "Her birthday is in June.", "Sinh nhật bạn ấy vào tháng Sáu."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Country · Đất nước", title: "Where is she from?", titleVi: "Cô ấy đến từ đâu?", formula: "Where + is / are + he / she / they + from?",
          arrows: [["She’s from Spain.", "Where is she from?", "Hỏi nơi đến: Where ở đầu câu."], ["she", "they", "Nhiều người → are they."]],
          en: "Ask where someone is from.", vi: "Hỏi quê của một người.", image: img("kid-ji-young"),
          examples: [["Where is she from?", "Cô ấy đến từ đâu?"], ["She’s from South Korea.", "Cô ấy đến từ Hàn Quốc."]] },
        { step: "Step 2 · Age · Tuổi", title: "How old are you?", titleVi: "Bạn mấy tuổi?", formula: "How old + are + you? → I’m + number",
          arrows: [["you", "he / she", "Hỏi người khác: How old is he?"], ["I’m eight.", "He’s eight.", "Một người khác → He’s / She’s."]],
          en: "Ask and tell the age.", vi: "Hỏi và nói tuổi.", image: img("birthday"),
          examples: [["How old are you?", "Bạn mấy tuổi?"], ["I’m eight.", "Mình tám tuổi."]] },
        { step: "Step 3 · Profile · Giới thiệu", title: "Write about a friend", titleVi: "Viết về một bạn", formula: "This is + name + . + He’s / She’s + number + . + He’s / She’s + from + country",
          arrows: [["name", "This is Jack.", "Câu 1: tên."], ["age", "He’s nine.", "Câu 2: tuổi."], ["country", "He’s from the U.S.A.", "Câu 3: nước."]],
          en: "Three short sentences.", vi: "Ba câu ngắn về bạn mình.", image: img("kid-jack"),
          examples: [["This is Ellie.", "Đây là Ellie."], ["She’s from Australia.", "Cô ấy đến từ Úc."]] },
      ], slides: [
        build(1, "kid-ji-young", "Ask", [["[ask:Where]", "ở đâu"], ["[be:is]", "thì"], ["[who:she]", "cô ấy"], ["[key:from]?", "đến từ"]], "Cô ấy đến từ đâu?"),
        build(1, "kid-ji-young", "Answer", [["[who:She|be:’s]", "cô ấy"], ["[key:from]", "đến từ"], ["[plain:South Korea].", "Hàn Quốc"]], "Cô ấy đến từ Hàn Quốc."),
        ask(1, "kid-ellie", "[ask:Where] [be:is] [who:Ellie] [key:from]?", "[who:She|be:’s] [key:from] [plain:Australia].", "Ellie đến từ đâu?", "Cô ấy đến từ Úc."),
        build(2, "birthday", "Age", [["[ask:How old]", "mấy tuổi"], ["[be:are]", "thì"], ["[who:you]?", "bạn"]], "Bạn mấy tuổi?"),
        build(2, "boy", "Answer", [["[who:I|be:’m]", "mình"], ["[key:eight].", "tám tuổi"]], "Mình tám tuổi."),
        ask(2, "kid-jack", "[ask:How old] [be:is] [who:he]?", "[who:He|be:’s] [key:nine].", "Cậu ấy mấy tuổi?", "Cậu ấy chín tuổi."),
        build(3, "kid-jack", "Name", [["[who:This]", "đây"], ["[be:is]", "là"], ["[plain:Jack].", "tên"]], "Đây là Jack."),
        build(3, "kid-jack", "Age", [["[who:He|be:’s]", "cậu ấy"], ["[key:nine].", "chín tuổi"]], "Cậu ấy chín tuổi."),
        build(3, "kid-jack", "Country", [["[who:He|be:’s]", "cậu ấy"], ["[key:from]", "đến từ"], ["[plain:the U.S.A.]", "Mỹ"]], "Cậu ấy đến từ Mỹ."),
        ask(3, "kid-eun-hee", "[ask:Who] [be:is] [who:this]?", "[who:This] [be:is] [plain:Eun-Hee].", "Đây là ai?", "Đây là Eun-Hee."),
      ] },
      /* the people in the pictures; ages and countries are made up for practice */
      profiles: [
        { name: "Ji-Young", age: "eight", country: "South Korea", image: img("kid-ji-young"), she: true },
        { name: "Eun-Hee", age: "nine", country: "South Korea", image: img("kid-eun-hee"), she: true },
        { name: "Ellie", age: "nine", country: "Australia", image: img("kid-ellie"), she: true },
        { name: "Zoe", age: "eight", country: "the U.S.A.", image: img("kid-zoe"), she: true },
        { name: "Jack", age: "nine", country: "the U.S.A.", image: img("kid-jack"), she: false },
        { name: "Carlos", age: "eight", country: "Mexico", image: img("kid-carlos"), she: false },
      ],
      song: {
        title: "Where are you from?", titleVi: "Bạn đến từ đâu?", image: img("song"),
        note: "A short song written for this review. The book’s song is on page 10 (CD w 08).", noteVi: "Bài hát ngắn viết riêng cho phần ôn. Bài trong sách ở trang 10.",
        listenFor: ["from", "friend", "hello"],
        lines: [["Hello, hello! Where are you from?", "Xin chào! Bạn đến từ đâu?"], ["I’m from Vietnam. I’m from Vietnam.", "Mình đến từ Việt Nam."],
          ["This is my friend. Where is he from?", "Đây là bạn mình. Cậu ấy đến từ đâu?"], ["He’s from Brazil. He’s from Brazil.", "Cậu ấy đến từ Bra-xin."],
          ["Hello, hello! How are you today?", "Xin chào! Hôm nay bạn khỏe không?"], ["It’s nice to meet you! Nice to meet you, too!", "Rất vui được gặp bạn!"]],
        actions: [["Draw a ? in the air", "Vẽ dấu ? trên không"], ["Point to yourself", "Chỉ vào mình"], ["Wave", "Vẫy tay"], ["Point to a friend", "Chỉ vào bạn"], ["Shake hands", "Bắt tay"]],
      },
    },
    {
      oops: { right: "Say the two letters together.", rightVi: "Đọc liền hai chữ cái.", tip: "Not “c … rayon”: say “crayon”.", tipVi: "Không đọc tách từng chữ." },
      id: "4", title: "Phonics: blends", titleVi: "Phát âm: âm ghép", sub: "cr, br, sp, sn, dr, pl", subVi: "cr, br, sp, sn, dr, pl",
      stop: img("crayon"), cols: 3,
      words: [
        w("crayon", "bút sáp màu", "crayon", "This is a red crayon.", "Đây là bút sáp đỏ.", { tag: "cr" }),
        w("brush", "bàn chải", "brush", "This is my brush.", "Đây là bàn chải của mình.", { tag: "br" }),
        w("spoon", "cái thìa", "spoon", "The spoon is in the cup.", "Cái thìa ở trong cốc.", { tag: "sp" }),
        w("snake", "con rắn", "snake", "Look at the snake.", "Nhìn con rắn kìa.", { tag: "sn" }),
        w("drink", "đồ uống, uống", "drink", "I drink juice.", "Mình uống nước ép.", { tag: "dr" }),
        w("play", "chơi", "play", "Let’s play!", "Chúng mình chơi nào!", { tag: "pl" }),
      ],
      grammar: { title: "Two letters, one start", titleVi: "Hai chữ cái, một âm đầu", steps: [
        { step: "Step 1 · With r · Có r", title: "cr, br, dr", titleVi: "cr, br, dr", formula: "c / b / d + r → cr / br / dr",
          arrows: [["c + r", "crayon", "Đọc liền c và r, không đọc tách."], ["b + r", "brush", "Đọc liền b và r."], ["d + r", "drink", "Đọc liền d và r."]],
          en: "Say two sounds together.", vi: "Đọc hai âm liền nhau.", images: [img("crayon"), img("brush"), img("drink")],
          examples: [["crayon", "bút sáp màu"], ["drink", "uống"]] },
        { step: "Step 2 · With s · Có s", title: "sp, sn", titleVi: "sp, sn", formula: "s + p / n → sp / sn",
          arrows: [["s + p", "spoon", "Âm s trước, rồi p."], ["s + n", "snake", "Âm s trước, rồi n."]],
          en: "Start with a long sss.", vi: "Bắt đầu bằng âm s.", images: [img("spoon"), img("snake")],
          examples: [["spoon", "cái thìa"], ["snake", "con rắn"]] },
        { step: "Step 3 · With l · Có l", title: "pl", titleVi: "pl", formula: "p + l → pl",
          arrows: [["p + l", "play", "Đọc p rồi nối ngay sang l."]],
          en: "p, then l.", vi: "Đọc p rồi l.", image: img("play"),
          examples: [["play", "chơi"], ["Let’s play!", "Chúng mình chơi nào!"]] },
      ], slides: [
        pair(1, "c + r", "cr", "Hai chữ cr đọc liền.", "c. r. cr. crayon."),
        build(1, "drink", "Say it", [["[key:dr]", "hai âm d + r"], ["[plain:ink]", "phần sau"]], "uống", "dr. drink."),
        { step: 1, image: img("crayon"), top: "cr", line: "[key:cr][plain:ayon]", vi: "bút sáp màu", say: "cr. crayon." },
        { step: 1, image: img("brush"), top: "br", line: "[key:br][plain:ush]", vi: "bàn chải", say: "br. brush." },
        { step: 1, image: img("drink"), top: "dr", line: "[key:dr][plain:ink]", vi: "uống", say: "dr. drink." },
        { step: 2, image: img("spoon"), top: "sp", line: "[key:sp][plain:oon]", vi: "cái thìa", say: "sp. spoon." },
        { step: 2, image: img("snake"), top: "sn", line: "[key:sn][plain:ake]", vi: "con rắn", say: "sn. snake." },
        { step: 3, image: img("play"), top: "pl", line: "[key:pl][plain:ay]", vi: "chơi", say: "pl. play." },
        ask(1, "drink", "[ask:What’s the word]?", "[key:dr][plain:ink]", "Từ này là gì?", "uống"),
        ask(2, "snake", "[ask:What’s the word]?", "[key:sn][plain:ake]", "Từ này là gì?", "con rắn"),
        ask(3, "play", "[ask:What’s the word]?", "[key:pl][plain:ay]", "Từ này là gì?", "chơi"),
      ] },
      chant: {
        title: "Drink and play chant", titleVi: "Bài đồng dao: uống và chơi", image: img("chant"),
        note: "A chant written for this review. The book’s chant is on page 11 (CD w 10).", noteVi: "Đồng dao viết riêng cho phần ôn. Bài trong sách ở trang 11.",
        lines: [["Drink, drink, drink from a cup.", "Uống, uống, uống từ cốc."], ["Spoon, spoon, pick it up.", "Cái thìa, nhặt lên nào."],
          ["Brush, brush, brush the floor.", "Chải, chải, chải sàn nhà."], ["Crayon, crayon, draw a door.", "Bút sáp, vẽ một cái cửa."],
          ["Snake, snake, slide away.", "Con rắn, trườn đi thôi."], ["Play, play, play all day!", "Chơi, chơi, chơi cả ngày!"]],
        words: ["drink", "spoon", "brush", "crayon", "snake", "play"],
      },
    },
    {
      oops: { wrong: "It’s hot in the summers.", right: "It’s hot in summer.", tip: "No “the” and no s with seasons here.", tipVi: "Nói: in summer." },
      id: "5", title: "Seasons and a bear", titleVi: "Bốn mùa và chú gấu", sub: "Read a story in order", subVi: "Đọc truyện theo thứ tự",
      stop: img("season-winter"), cols: 4,
      words: [
        w("spring", "mùa xuân", "season-spring", "It’s spring.", "Đang là mùa xuân."),
        w("summer", "mùa hè", "season-summer", "It’s hot in summer.", "Mùa hè trời nóng."),
        w("fall", "mùa thu", "season-fall", "It’s windy in fall.", "Mùa thu nhiều gió."),
        w("winter", "mùa đông", "season-winter", "It’s cold in winter.", "Mùa đông trời lạnh."),
        w("garden", "khu vườn", "garden", "The garden is green.", "Khu vườn xanh tốt."),
        w("season", "mùa trong năm", "seasons", "What’s your favorite season?", "Em thích mùa nào nhất?"),
        w("lazy", "lười", "lazy", "The bear is lazy.", "Chú gấu lười."),
        w("asleep", "đang ngủ", "asleep", "He’s asleep.", "Cậu ấy đang ngủ."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Season · Mùa", title: "It’s + weather", titleVi: "Thời tiết theo mùa", formula: "It’s + weather + in + season",
          arrows: [["hot", "It’s hot in summer.", "Thêm in + mùa ở cuối."], ["cold", "It’s cold in winter.", "Đổi thời tiết và mùa."]],
          en: "Talk about the season.", vi: "Nói về thời tiết theo mùa.", images: [img("season-summer"), img("season-winter")],
          examples: [["It’s hot in summer.", "Mùa hè trời nóng."], ["It’s cold in winter.", "Mùa đông trời lạnh."]] },
        { step: "Step 2 · The bear · Chú gấu", title: "He’s lazy", titleVi: "Cậu ấy lười", formula: "He’s / She’s + lazy / sleepy / asleep",
          arrows: [["Bruno is lazy.", "He’s lazy.", "Tên con trai → He."], ["awake", "asleep", "Thức ↔ ngủ."]],
          en: "Say how the bear is.", vi: "Nói chú gấu thế nào.", images: [img("lazy"), img("asleep")],
          examples: [["He’s asleep.", "Cậu ấy đang ngủ."], ["He’s awake.", "Cậu ấy thức rồi."]] },
      ], slides: [
        build(1, "season-summer", "Summer", [["[who:It|be:’s]", "trời"], ["[key:hot]", "nóng"], ["[plain:in summer].", "vào mùa hè"]], "Mùa hè trời nóng."),
        build(1, "season-winter", "Winter", [["[who:It|be:’s]", "trời"], ["[key:cold]", "lạnh"], ["[plain:in winter].", "vào mùa đông"]], "Mùa đông trời lạnh."),
        ask(1, "season-fall", "[ask:What] [be:is] [who:it] [plain:like in fall]?", "[who:It|be:’s] [key:windy] [plain:in fall].", "Mùa thu thế nào?", "Mùa thu nhiều gió."),
        build(2, "lazy", "The bear", [["[who:He|be:’s]", "cậu ấy"], ["[key:lazy].", "lười"]], "Cậu ấy lười."),
        pair(2, "asleep", "awake", "Ngủ và thức."),
        ask(2, "asleep", "[be:Is] [who:Bruno] [key:asleep]?", "[plain:Yes,] [who:he] [be:is].", "Bruno đang ngủ à?", "Đúng vậy."),
      ] },
      reading: {
        title: "Bruno the Sleepy Bear", titleVi: "Chú gấu Bruno ngái ngủ",
        source: "A story written for this review, about the season words and the bear in the book’s reading “The Lazy Bear” (page 12).", sourceVi: "Truyện viết riêng cho phần ôn tập.",
        paras: [
          { image: img("bear-1"), en: "It’s spring. The garden is green. Bruno is lazy. He’s asleep under a tree.", vi: "Mùa xuân. Vườn xanh. Bruno lười. Cậu ngủ dưới gốc cây.", order: "Bruno is asleep in the spring garden." },
          { image: img("bear-2"), en: "It’s summer. It’s hot. The birds are busy, but Bruno is asleep.", vi: "Mùa hè. Trời nóng. Chim bận rộn, còn Bruno thì ngủ.", order: "The birds are busy in summer." },
          { image: img("bear-3"), en: "It’s fall. It’s windy. The birds have food. Bruno has no food.", vi: "Mùa thu. Gió nhiều. Chim có đồ ăn. Bruno thì không.", order: "Bruno has no food in the fall." },
          { image: img("bear-4"), en: "It’s winter. It’s cold. Bruno is hungry and all alone.", vi: "Mùa đông. Trời lạnh. Bruno đói và cô đơn.", order: "Bruno is hungry in winter." },
          { image: img("bear-5"), en: "The birds give him food. “Thank you, friends!” says Bruno.", vi: "Chim chia đồ ăn. “Cảm ơn các bạn!”", order: "The birds give Bruno food." },
          { image: img("bear-6"), en: "It’s spring again. Bruno is awake. He works in the garden with his friends.", vi: "Xuân lại về. Bruno thức dậy. Cậu làm vườn cùng bạn.", order: "Bruno works in the garden with friends." },
        ],
      },
    },
    {
      oops: { wrong: "she is from thailand.", right: "She is from Thailand.", tip: "Start the sentence and the country with a capital.", tipVi: "Viết hoa đầu câu và tên nước." },
      id: "6", title: "About me", titleVi: "Về bản thân", sub: "Listen, ask and write", subVi: "Nghe, hỏi và viết",
      stop: img("katie"), cols: 3,
      words: [
        w("name", "tên", "name-tag", "My name is Katie.", "Tên mình là Katie."),
        w("country", "đất nước", "globe", "What’s your country?", "Nước của bạn là gì?"),
        w("favorite", "yêu thích nhất", "favorite", "Summer is my favorite season.", "Mùa hè là mùa mình thích nhất."),
        w("March", "tháng Ba", "month-march", "My birthday is in March.", "Sinh nhật mình vào tháng Ba."),
        w("June", "tháng Sáu", "month-june", "Her birthday is in June.", "Sinh nhật bạn ấy vào tháng Sáu."),
        w("December", "tháng Mười hai", "month-december", "It’s hot in Australia in December.", "Ở Úc, tháng Mười hai trời nóng."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Three questions", titleVi: "Ba câu hỏi", formula: "How old / Where / What’s your favorite + …?",
          arrows: [["age", "How old are you?", "Hỏi tuổi."], ["country", "Where are you from?", "Hỏi nước."], ["season", "What’s your favorite season?", "Hỏi mùa thích."]],
          en: "Ask about a friend.", vi: "Hỏi về bạn mình.", image: img("interview"),
          examples: [["What’s your favorite season?", "Bạn thích mùa nào nhất?"], ["My favorite season is summer.", "Mình thích mùa hè nhất."]] },
        { step: "Step 2 · Capital · Viết hoa", title: "Capital letters", titleVi: "Viết hoa", formula: "Name / Country / Month + first letter → CAPITAL",
          arrows: [["katie", "Katie", "Tên người viết hoa."], ["the u.s.a.", "the U.S.A.", "Tên nước viết hoa."], ["march", "March", "Tên tháng viết hoa."]],
          en: "Start names with a capital.", vi: "Tên riêng viết hoa chữ đầu.", image: img("writing"),
          examples: [["I’m from Spain.", "Mình đến từ Tây Ban Nha."], ["Her birthday is in June.", "Sinh nhật bạn ấy vào tháng Sáu."]] },
      ], slides: [
        build(1, "interview", "Age", [["[ask:How old]", "mấy tuổi"], ["[be:are]", "thì"], ["[who:you]?", "bạn"]], "Bạn mấy tuổi?"),
        build(1, "interview", "Season", [["[ask:What’s]", "là gì"], ["[who:your]", "của bạn"], ["[key:favorite season]?", "mùa thích nhất"]], "Bạn thích mùa nào nhất?"),
        ask(1, "katie", "[ask:Where] [be:are] [who:you] [key:from]?", "[who:I|be:’m] [key:from] [plain:the U.S.A.]", "Bạn đến từ đâu?", "Mình đến từ Mỹ."),
        bad(2, "i’m from spain.", "[who:I|be:’m] [key:from] [plain:Spain].", "I và Spain viết hoa."),
        pair(2, "march", "March", "Tên tháng viết hoa."),
        ask(2, "writing", "[plain:alex is from brazil.]", "[plain:Alex is from Brazil.]", "Em sửa câu này nhé.", "Alex đến từ Bra-xin."),
      ] },
      listening: {
        title: "Listen: Katie", titleVi: "Nghe: Katie", image: img("katie"),
        text: "Hi! I’m Katie. I’m eight. My birthday is in March. I’m from the U.S.A. My favorite season is summer.",
        source: "Our own version of the listening. The book’s recording is w 14.",
        rounds: [
          { q: "How old is Katie?", qVi: "Katie mấy tuổi?", options: [["seven", "cake-7"], ["eight", "cake-8"], ["nine", "cake-9"]], answer: "eight" },
          { q: "When is her birthday?", qVi: "Sinh nhật bạn ấy khi nào?", options: [["March", "month-march"], ["June", "month-june"], ["December", "month-december"]], answer: "March" },
          { q: "Where is she from?", qVi: "Bạn ấy đến từ đâu?", options: [["Brazil", "flag-brazil"], ["Australia", "flag-australia"], ["the U.S.A.", "flag-usa"]], answer: "the U.S.A." },
          { q: "What’s her favorite season?", qVi: "Bạn ấy thích mùa nào?", options: [["spring", "season-spring"], ["fall", "season-fall"], ["summer", "season-summer"]], answer: "summer" },
        ].map((r) => ({ ...r, options: r.options.map(([label, pic]) => ({ label, image: img(pic) })) })),
      },
      writing: {
        title: "About me", titleVi: "Viết về em", image: img("writing"),
        /* tap the words that need a capital letter: the answers of Lesson Six, Exercise 3 */
        capitals: ["Jenny is ten. She’s from Brazil.", "I’m from Spain.", "Alex is from Brazil.", "Is Kim from Thailand?", "It’s hot in Australia in December.", "He’s from Mexico.", "Her birthday is in June."],
        frame: [["I’m", "name"], ["I’m", "age"], ["I’m from", "country"], ["My favorite season is", "season"]],
        choices: { age: ["seven", "eight", "nine", "ten"], country: ["Vietnam", "Thailand", "Australia", "Brazil"], season: ["spring", "summer", "fall", "winter"] },
      },
    },
  ];

  /* ---------- questions ---------- */
  const questions = [];
  const mc = (lesson, prompt, answer, others, image, hint) => questions.push({ lesson, mode: "mc", prompt, answer, options: [answer, ...others], ...(image ? { image: img(image) } : {}), hint });
  const tf = (lesson, prompt, answer, image, hint) => questions.push({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False", ...(image ? { image: img(image) } : {}), hint });
  const blank = (lesson, prompt, answer, accept, image, hint) => questions.push({ lesson, mode: "blank", prompt, answer, accept: [answer, ...(accept || [])], ...(image ? { image: img(image) } : {}), hint });
  const scramble = (lesson, answer, hint) => questions.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), hint });

  /* 1 Countries */
  mc("1", "Which country is this flag?", "Australia", ["Brazil", "Spain"], "flag-australia", "Think of kangaroos.");
  mc("1", "Which country is this flag?", "Vietnam", ["Mexico", "Thailand"], "flag-vietnam", "A yellow star on red.");
  mc("1", "Which country is this flag?", "Brazil", ["Spain", "South Korea"], "flag-brazil", "Green, yellow and blue.");
  mc("1", "Which country is this flag?", "South Korea", ["Thailand", "Mexico"], "flag-south-korea", "A circle in the middle.");
  mc("1", "Where are Amy and Leo from in our story?", "Australia", ["Mexico", "Spain"], "amy-leo", "Read the story at the airport.");
  mc("1", "Complete: ___! I’m Holly.", "Hi", ["Really", "Goodbye"], "holly", "We say it first.");
  mc("1", "What do you say when you meet a new friend?", "Nice to meet you!", ["I’m from Spain.", "He’s nine."], "story-2", "It is polite.");
  tf("1", "This is the flag of Mexico.", true, "flag-mexico", "Green, white and red.");
  tf("1", "This is the flag of Spain.", false, "flag-thailand", "Look at the stripes.");
  tf("1", "Holly meets her cousins at the airport.", true, "story-1", "Look at the story.");
  blank("1", "He’s from the ___ (nước Mỹ).", "U.S.A.", ["USA", "U S A"], "flag-usa", "Three letters.");
  blank("1", "Write the country: ___ (Thái Lan).", "Thailand", [], "flag-thailand", "It starts with T.");
  scramble("1", "This is my friend.", "Start with This.");

  /* 2 Pronouns and be */
  mc("2", "I ___ from South Korea.", "’m", ["’s", "’re"], "pronoun-i", "I goes with ’m.");
  mc("2", "He ___ from Brazil.", "’s", ["’m", "’re"], "pronoun-he", "One boy: ’s.");
  mc("2", "They ___ from Mexico.", "’re", ["’m", "’s"], "pronoun-they", "They: ’re.");
  mc("2", "We ___ friends.", "’re", ["’s", "’m"], "pronoun-we", "We: ’re.");
  mc("2", "Amy is a girl. Say:", "She’s", ["He’s", "They’re"], "amy", "A girl.");
  mc("2", "Amy and Leo are two people. Say:", "They’re", ["She’s", "I’m"], "amy-leo", "Two people.");
  mc("2", "___ are you from?", "Where", ["How old", "Who"], "pronoun-you", "Ask about a place.");
  mc("2", "A kangaroo: ___ from Australia.", "It’s", ["He’s", "They’re"], "pronoun-it", "An animal.");
  tf("2", "“I’m” is short for “I am”.", true, "pronoun-i", "Think of the apostrophe.");
  tf("2", "“They’s from Spain.” is correct.", false, "pronoun-they", "They goes with are.");
  blank("2", "Where ___ he from?", "is", [], "pronoun-he", "One boy.");
  blank("2", "Where ___ they from?", "are", [], "pronoun-they", "Two people.");
  scramble("2", "She’s from South Korea.", "Start with She’s.");
  scramble("2", "Where are they from?", "A question: start with Where.");

  /* 3 Friends and ages */
  mc("3", "How ___ are you?", "old", ["from", "many"], "birthday", "Ask about age.");
  mc("3", "Where is Ji-Young from?", "South Korea", ["Mexico", "Brazil"], "kid-ji-young", "Look at her profile.");
  mc("3", "Where is Carlos from?", "Mexico", ["Spain", "Australia"], "kid-carlos", "Look at his profile.");
  mc("3", "How old is Jack?", "nine", ["eight", "ten"], "kid-jack", "Look at his profile.");
  mc("3", "___ is my friend.", "This", ["He’s", "They"], "friend", "Point to your friend.");
  mc("3", "Where is she from? — ___ from Australia.", "She’s", ["He’s", "They’re"], "kid-ellie", "A girl.");
  mc("3", "Ji-Young and Eun-Hee are from South Korea. ___ from South Korea.", "They’re", ["She’s", "He’s"], "kid-eun-hee", "Two girls.");
  tf("3", "Zoe is from the U.S.A.", true, "kid-zoe", "Look at her profile.");
  tf("3", "Ellie is from Vietnam.", false, "kid-ellie", "Look at her profile.");
  blank("3", "How old are you? — I’m ___ . (8)", "eight", ["8"], "cake-8", "A number word.");
  blank("3", "Nice to ___ you!", "meet", [], "friend", "We say it to new friends.");
  scramble("3", "Where is she from?", "A question: start with Where.");
  scramble("3", "This is my friend.", "Start with This.");

  /* 4 Phonics */
  mc("4", "Which word starts with br?", "brush", ["crayon", "drink"], "brush", "b + r.");
  mc("4", "Which word starts with sp?", "spoon", ["snake", "play"], "spoon", "s + p.");
  mc("4", "Which word starts with sn?", "snake", ["spoon", "drink"], "snake", "s + n.");
  mc("4", "Which word starts with cr?", "crayon", ["brush", "play"], "crayon", "c + r.");
  mc("4", "___ink", "dr", ["br", "sp"], "drink", "A cup of juice.");
  mc("4", "___ay", "pl", ["sn", "cr"], "play", "Let’s …!");
  mc("4", "___oon", "sp", ["dr", "pl"], "spoon", "You eat soup with it.");
  tf("4", "“snake” starts with sn.", true, "snake", "Listen: sn.");
  tf("4", "“drink” starts with br.", false, "drink", "Listen: dr.");
  blank("4", "___ush (br, cr)", "br", [], "brush", "For your teeth or the floor.");
  blank("4", "___ayon", "cr", [], "crayon", "You draw with it.");
  scramble("4", "Let’s play with crayons.", "Start with Let’s.");

  /* 5 Seasons and the bear */
  mc("5", "It’s hot in ___ .", "summer", ["winter", "fall"], "season-summer", "Sun and beach.");
  mc("5", "It’s cold in ___ .", "winter", ["summer", "spring"], "season-winter", "Snow.");
  mc("5", "Which season is this?", "spring", ["fall", "winter"], "season-spring", "Flowers.");
  mc("5", "Which season is this?", "fall", ["summer", "spring"], "season-fall", "Orange leaves.");
  mc("5", "How is Bruno in the spring?", "lazy", ["busy", "hungry"], "bear-1", "He sleeps all day.");
  mc("5", "Who gives Bruno food?", "the birds", ["the fish", "Max"], "bear-5", "Read part five.");
  mc("5", "When is Bruno hungry and alone?", "in winter", ["in spring", "in summer"], "bear-4", "It is cold.");
  tf("5", "Bruno is busy in summer.", false, "bear-2", "He is asleep.");
  tf("5", "Bruno works in the garden at the end.", true, "bear-6", "Read part six.");
  blank("5", "A year has four ___ .", "seasons", [], "seasons", "Spring is one of them.");
  blank("5", "The ___ is green.", "garden", [], "garden", "Flowers grow here.");
  scramble("5", "It’s cold in winter.", "Start with It’s.");
  scramble("5", "Bruno is asleep under a tree.", "Start with Bruno.");

  /* 6 About me */
  mc("6", "___ is your favorite season?", "What", ["How old", "Where"], "seasons", "Ask about a thing.");
  mc("6", "“i’m from spain.” Which letters need to be capitals?", "I and S", ["m and p", "f and S"], "flag-spain", "Capital I and capital S.");
  mc("6", "“her birthday is in june.” Which words need a capital letter?", "her and june", ["birthday and is", "in and june"], "month-june", "The first word and the month.");
  mc("6", "Which word needs a capital letter?", "december", ["cold", "season"], "month-december", "It is a month.");
  mc("6", "Katie: When is your birthday?", "In March.", ["I’m eight.", "I’m from the U.S.A."], "katie", "Listen: a month.");
  mc("6", "What’s your favorite season? — ___", "Summer.", ["Eight.", "Brazil."], "seasons", "A season.");
  tf("6", "“alex” needs a capital A.", true, "writing", "It is a name.");
  tf("6", "“season” always needs a capital S.", false, "seasons", "It is not a name.");
  blank("6", "Is Kim from ___ ? (Thái Lan)", "Thailand", [], "flag-thailand", "Start with a capital.");
  blank("6", "My birthday is in ___ . (tháng Ba)", "March", [], "month-march", "Start with a capital.");
  scramble("6", "Is Kim from Thailand?", "A question: start with Is.");
  scramble("6", "He’s from Mexico.", "Start with He’s.");

  window.PEA_UNIT = {
    meta: { id: "ff3-unit1-passport-gates", title: "Passport Gates", titleWords: ["Passport", "Gates"], course: "Family and Friends 3, Unit 1",
      home: "../../Family-and-Friends.html#book-3" },
    design: {
      concept: "an airport departure hall: the child holds a passport and flies from gate to gate, one gate per lesson",
      navigation: "a departure board at the top: one row per gate with a status that changes from Boarding to Stamped",
      signature: "a passport that collects a stamp for every gate; word cards as luggage tags with flags; grammar on boarding passes",
      fonts: ["Overpass", "Signika"],
      palette: ["#14532d", "#ffd23f", "#a92339", "#7fd1c4", "#2456c9", "#f4f1ea"],
      motifs: ["departure board", "boarding passes", "luggage tags", "passport stamps"],
    },
    theme: { colors: { deep: "#14532d", accent1: "#ffd23f", accent2: "#a92339", accent3: "#7fd1c4", accent4: "#2456c9", paper: "#f4f1ea", ink: "#10202e" } },
    hero: { image: img("hero"), alt: "Holly and Max at a busy airport, waving to Amy and Leo who walk off a plane", line: "Fly around the world and collect your stamps.",
      lineVi: "Bay vòng quanh thế giới và thu thập con dấu.", start: "Go to Gate 1", focus: "50% 45%" },
    guide: { name: "Holly", image: img("holly"), face: img("holly-face"), alt: "Holly holding a passport", hello: "Hi! I’m Holly. Come to my gate!" },
    lessons,
    final: {
      intro: "Say what you know, then answer the final flight questions.", introVi: "Nói những gì em biết, rồi trả lời câu hỏi chuyến bay cuối.",
      summary: [
        { lesson: "Countries", lessonVi: "Các nước", cue: "Where are you from?", cueVi: "Bạn đến từ đâu?", reply: "I’m from Vietnam.", replyVi: "Mình đến từ Việt Nam.", key: "from + country", keyVi: "from + tên nước" },
        { lesson: "I’m, he’s, they’re", lessonVi: "Đại từ", cue: "Where are they from?", cueVi: "Họ đến từ đâu?", reply: "They’re from Mexico.", replyVi: "Họ đến từ Mê-hi-cô.", key: "I’m · he’s · they’re", keyVi: "dạng ngắn của be" },
        { lesson: "Friends and ages", lessonVi: "Bạn bè và tuổi", cue: "How old are you?", cueVi: "Bạn mấy tuổi?", reply: "I’m eight.", replyVi: "Mình tám tuổi.", key: "How old …?", keyVi: "hỏi tuổi" },
        { lesson: "Phonics", lessonVi: "Phát âm", cue: "cr, br, sp, sn, dr, pl", cueVi: "âm ghép", reply: "crayon, brush, spoon", replyVi: "bút sáp, bàn chải, thìa", key: "two letters", keyVi: "hai chữ đọc liền" },
        { lesson: "Seasons", lessonVi: "Bốn mùa", cue: "It’s hot in summer.", cueVi: "Mùa hè trời nóng.", reply: "It’s cold in winter.", replyVi: "Mùa đông trời lạnh.", key: "It’s + weather", keyVi: "nói thời tiết" },
        { lesson: "About me", lessonVi: "Về bản thân", cue: "What’s your favorite season?", cueVi: "Bạn thích mùa nào nhất?", reply: "Summer!", replyVi: "Mùa hè!", key: "capital letters", keyVi: "viết hoa tên riêng" },
      ],
      stories: [],
    },
    collect: {
      lock: "stamps",
      items: [["South Korea", "Hàn Quốc", "flag-south-korea"], ["Vietnam", "Việt Nam", "flag-vietnam"], ["Mexico", "Mê-hi-cô", "flag-mexico"], ["Spain", "Tây Ban Nha", "flag-spain"],
        ["Thailand", "Thái Lan", "flag-thailand"], ["Australia", "Úc", "flag-australia"], ["the U.S.A.", "Mỹ", "flag-usa"], ["Brazil", "Bra-xin", "flag-brazil"]]
        .map(([word, vi, pic]) => ({ word, vi, image: img(pic) })),
      board: "Stamps: {n} of {total}", boardVi: "Con dấu: {n}/{total}",
      got: "Stamped! {word}.", gotVi: "Đóng dấu rồi! {vi}.",
      all: "Every stamp! You flew around the world.", allVi: "Đủ con dấu! Em đã bay vòng quanh thế giới.",
      some: "Good flight. Fly again for more stamps.", someVi: "Chuyến bay tốt. Bay lại để thêm dấu.",
      again: "Fly again", againVi: "Bay lại", how: "Answer a question to stamp a country.", finish: "Finish", cheerAll: "World traveler!", cheerSome: "Nice flying!",
    },
    questions,
  };
})();
