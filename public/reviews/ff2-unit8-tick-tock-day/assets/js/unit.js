/* Tick-Tock Day, Family and Friends 2 Unit 8 "What time is it?" (Student Book pages 64-71).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/ticktock.js.
   The words, sounds and grammar follow the book. The story, the reading, the chant, the listening and the science
   text are written for this review (the book's own texts and recordings are not copied); the song is only named.
   The pictures in assets/img/ are blank placeholders until the real ones are made: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const SO = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
  /* a word card: word, meaning, picture, model sentence, its meaning, and the hour its little clock shows */
  const w = (word, vi, image, model, modelVi, hour) => ({ word, vi, image: img(image), model, modelVi, ...(hour ? { hour } : {}) });

  /* the six things in a day: base form, he/she form, meaning, the hour, the two pictures */
  const DAY = [
    ["get up", "gets up", "thức dậy", 6, "max-up", "amy-up"],
    ["have breakfast", "has breakfast", "ăn sáng", 7, "max-breakfast", "amy-breakfast"],
    ["go to school", "goes to school", "đi học", 8, "max-school", "amy-school"],
    ["go home", "goes home", "về nhà", 3, "max-home", "amy-home"],
    ["have dinner", "has dinner", "ăn tối", 7, "max-dinner", "amy-dinner"],
    ["go to bed", "goes to bed", "đi ngủ", 9, "max-bed", "amy-bed"],
  ];

  /* lesson 2 builder: who does what, and at what time */
  const WHO = [["he", "He", "bạn trai", 4], ["she", "She", "bạn gái", 5]];
  const rows = [];
  WHO.forEach(([low, Who, viWho, at], p) => DAY.forEach((d, i) => rows.push({
    pick: [p, i], hour: d[3], image: img(d[at]),
    q: `[ask:What time] [be:does] [who:${low}] [key:${d[0]}]?`,
    a: `[who:${Who}] [key:${d[1]}] [plain:at ${NUM[d[3]]} o’clock].`,
    qVi: `${viWho === "bạn trai" ? "Bạn ấy (trai)" : "Bạn ấy (gái)"} ${d[2]} lúc mấy giờ?`,
    aVi: `${viWho === "bạn trai" ? "Bạn ấy (trai)" : "Bạn ấy (gái)"} ${d[2]} lúc ${SO[d[3]]} giờ.`,
  })));

  let n = 0;
  const Q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${String(++n).padStart(3, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => Q(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => Q(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, more) => Q(l, "blank", prompt, answer, { accept: [answer], ...more });
  const order = (l, answer, words, more) => Q(l, "scramble", "Put the words in order.", answer, { words, ...more });
  const pic = (name, more = {}) => ({ image: img(name), ...more });

  const lessons = [
    /* ---------------- 1: words and a story (p. 64) ---------------- */
    {
      id: "1", title: "Tick-tock, my day", titleVi: "Một ngày của mình", sub: "Words and a story", subVi: "Từ vựng và truyện", page: "64", cols: 3, sky: 6, stop: img("max-up"),
      words: [
        w("get up", "thức dậy", "max-up", "I get up at six o’clock.", "Mình thức dậy lúc sáu giờ.", 6),
        w("have breakfast", "ăn sáng", "max-breakfast", "I have breakfast at seven o’clock.", "Mình ăn sáng lúc bảy giờ.", 7),
        w("go to school", "đi học", "max-school", "I go to school at eight o’clock.", "Mình đi học lúc tám giờ.", 8),
        w("go home", "về nhà", "max-home", "I go home at three o’clock.", "Mình về nhà lúc ba giờ.", 3),
        w("have dinner", "ăn tối", "max-dinner", "I have dinner at seven o’clock.", "Mình ăn tối lúc bảy giờ.", 7),
        w("go to bed", "đi ngủ", "max-bed", "I go to bed at nine o’clock.", "Mình đi ngủ lúc chín giờ.", 9),
      ],
      story: { title: "Shh! Dad’s asleep", titleVi: "Suỵt! Bố đang ngủ", right: ["Bella"], source: "Retold for this review from the story on Student Book page 64. The names are ours.", sourceVi: "Truyện kể lại theo trang 64. Tên nhân vật do trang ôn tập đặt.", panels: [
        { image: img("story-1"), alt: "Amy and Bella with a music player", lines: [["Bella", "Let’s listen to music.", "Mình nghe nhạc đi."], ["Amy", "Sorry, we can’t. My dad’s asleep.", "Tiếc quá, không được. Bố mình đang ngủ."]] },
        { image: img("story-2"), alt: "Bella looks surprised; it is bright daytime outside", lines: [["Bella", "Asleep? It’s day!", "Ngủ á? Đang ban ngày mà!"], ["Amy", "He’s a doctor. He works at night.", "Bố mình là bác sĩ. Bố làm việc ban đêm."]] },
        { image: img("story-3"), alt: "Amy’s dad in bed with the curtains closed", lines: [["Amy", "He goes to bed at eleven o’clock in the morning.", "Bố đi ngủ lúc mười một giờ sáng."], ["Amy", "He gets up at seven o’clock in the evening.", "Bố dậy lúc bảy giờ tối."]] },
        { image: img("story-4"), alt: "The girls ask Amy’s mom", lines: [["Amy", "Mom, what time is it?", "Mẹ ơi, mấy giờ rồi ạ?"], ["Mom", "It’s seven o’clock.", "Bảy giờ rồi."]] },
        { image: img("story-5"), alt: "Amy’s little brother eats dinner", lines: [["Bella", "Can we listen to music now?", "Bây giờ bọn cháu nghe nhạc được chưa ạ?"], ["Mom", "Not loudly. Leo has dinner at seven. Then he goes to bed.", "Đừng mở to nhé. Leo ăn tối lúc bảy giờ rồi đi ngủ."]] },
        { image: img("story-6"), alt: "Mom gives the girls two pairs of headphones", lines: [["Mom", "You can listen with these headphones.", "Các con nghe bằng tai nghe này nhé."], ["Amy", "Thanks, Mom!", "Con cảm ơn mẹ!"]] },
      ] },
      grammar: { kind: "talk", title: "Talk like the story", titleVi: "Nói như trong truyện", steps: [
        { step: "Step 1 · My day · Ngày của mình", title: "Say what you do", titleVi: "Nói việc mình làm", formula: "I + action",
          arrows: [["get up", "I get up.", "Thêm I phía trước: mình làm việc đó."], ["have breakfast", "I have breakfast.", "Sau I, động từ giữ nguyên."], ["I go to bed.", "I go to bed at nine o’clock.", "Muốn nói giờ thì thêm at + giờ ở cuối."]],
          en: "Start with I, then the action.", vi: "Bắt đầu bằng I, rồi đến việc làm.", image: img("max-up"), examples: [["I get up.", "Mình thức dậy."], ["I go to school.", "Mình đi học."]] },
        { step: "Step 2 · Ask · Xin phép", title: "Ask if you can", titleVi: "Hỏi xem có được không", formula: "Can we + action?",
          arrows: [["We can listen to music.", "Can we listen to music?", "Câu hỏi: đưa Can lên đầu."], ["Can we listen to music?", "Can we listen to music now?", "Thêm now: bây giờ."]],
          en: "Put Can first to ask.", vi: "Đưa Can lên đầu để hỏi.", image: img("story-1"), examples: [["Can we listen to music?", "Chúng mình nghe nhạc được không?"], ["Can we play now?", "Bây giờ chúng mình chơi được không?"]] },
        { step: "Step 3 · No · Không được", title: "Say no and say why", titleVi: "Từ chối và nói lý do", formula: "Sorry, we can’t. + who + ’s asleep.",
          arrows: [["No.", "Sorry, we can’t.", "Nói Sorry cho lịch sự."], ["my dad is asleep", "My dad’s asleep.", "dad is viết ngắn thành dad’s."]],
          en: "Say sorry, then say why.", vi: "Xin lỗi, rồi nói lý do.", image: img("story-3"), examples: [["Sorry, we can’t. My dad’s asleep.", "Tiếc quá, không được. Bố mình đang ngủ."], ["Sorry, we can’t. The baby’s asleep.", "Tiếc quá, không được. Em bé đang ngủ."]] },
      ], slides: [
        { step: 1, image: img("max-up"), top: "My day", build: [["[who:I]", "mình"], ["[key:get up].", "thức dậy"]], vi: "Mình thức dậy." },
        { step: 1, image: img("max-breakfast"), line: "[who:I] [key:have breakfast].", vi: "Mình ăn sáng." },
        { step: 1, image: img("max-bed"), build: [["[who:I]", "mình"], ["[key:go to bed]", "đi ngủ"], ["[plain:at nine o’clock].", "lúc chín giờ"]], vi: "Mình đi ngủ lúc chín giờ." },
        { step: 1, image: img("max-school"), ask: { q: "[ask:What] [be:do] [who:you] [key:do] [plain:at eight o’clock]?", a: "[who:I] [key:go to school]." }, vi: "Lúc tám giờ em làm gì?", aVi: "Mình đi học." },
        { step: 2, image: img("story-1"), top: "Ask", build: [["[be:Can]", "được không"], ["[who:we]", "chúng mình"], ["[key:listen to music]?", "nghe nhạc"]], vi: "Chúng mình nghe nhạc được không?" },
        { step: 2, image: img("story-6"), line: "[be:Can] [who:we] [key:listen to music] [plain:now]?", vi: "Bây giờ chúng mình nghe nhạc được không?" },
        { step: 3, image: img("story-3"), top: "Shh!", build: [["[plain:Sorry,]", "xin lỗi"], ["[who:we] [be:can’t].", "chúng ta không được"]], vi: "Tiếc quá, không được." },
        { step: 3, image: img("story-3"), pair: ["dad is", "dad’s"], vi: "dad’s là cách viết ngắn của dad is.", say: "dad is. dad’s." },
        { step: 3, image: img("story-3"), build: [["[who:My dad]", "bố mình"], ["[be:’s]", "đang"], ["[key:asleep].", "ngủ"]], vi: "Bố mình đang ngủ." },
        { step: 3, image: img("story-2"), ask: { q: "[be:Can] [who:we] [key:play]?", a: "[plain:Sorry,] [who:we] [be:can’t]. [who:My dad|be:’s] [key:asleep]." }, vi: "Chúng mình chơi được không?", aVi: "Tiếc quá, không được. Bố mình đang ngủ." },
      ] },
      oops: { wrong: "Can we to listen to music?", right: "Can we listen to music?", tip: "After Can we, no to.", tipVi: "Sau Can we không thêm to." },
    },

    /* ---------------- 2: telling the time (p. 65) ---------------- */
    {
      id: "2", title: "What time is it?", titleVi: "Mấy giờ rồi?", sub: "Clocks and times", subVi: "Đồng hồ và giờ giấc", page: "65", cols: 3, sky: 8, stop: img("amy-school"), clock: true,
      words: DAY.map((d) => w(d[1], d[2], d[5], `She ${d[1]} at ${NUM[d[3]]} o’clock.`, `Bạn ấy ${d[2]} lúc ${SO[d[3]]} giờ.`, d[3])),
      grammar: { steps: [
        { step: "Step 1 · The time · Giờ", title: "What time is it?", titleVi: "Mấy giờ rồi?", formula: "What time is it?\nIt’s + number + o’clock.",
          arrows: [["7", "seven", "Số trên đồng hồ → đọc thành chữ."], ["seven", "seven o’clock", "Giờ đúng → thêm o’clock."], ["seven o’clock", "It’s seven o’clock.", "Trả lời: bắt đầu bằng It’s."]],
          en: "Say It’s, the number, then o’clock.", vi: "Nói It’s, rồi số, rồi o’clock.", image: img("amy-dinner"),
          examples: [["What time is it? It’s seven o’clock.", "Mấy giờ rồi? Bảy giờ."], ["What time is it? It’s nine o’clock.", "Mấy giờ rồi? Chín giờ."]] },
        { step: "Step 2 · He, She · Bạn ấy", title: "He gets up at six o’clock", titleVi: "Bạn ấy dậy lúc sáu giờ", formula: "He / She + verb + s + at + time",
          arrows: [["I get up.", "He gets up.", "He, She → động từ thêm s."], ["He gets up.", "He gets up at six o’clock.", "Trước giờ dùng at."]],
          en: "After he or she, add s. Put at before the time.", vi: "Sau he, she thêm s. Trước giờ dùng at.", images: [img("max-up"), img("amy-up")],
          examples: [["He gets up at six o’clock.", "Bạn ấy (trai) dậy lúc sáu giờ."], ["She has dinner at seven o’clock.", "Bạn ấy (gái) ăn tối lúc bảy giờ."]] },
        { step: "Step 3 · Special · Đặc biệt", title: "goes and has", titleVi: "goes và has", formula: "go → goes\nhave → has",
          arrows: [["go", "goes", "go thêm es, không chỉ thêm s."], ["have", "has", "have đổi hẳn thành has."]],
          en: "Go and have change in a special way.", vi: "go và have đổi theo cách riêng.", images: [img("amy-school"), img("amy-breakfast")],
          examples: [["She goes to bed at nine o’clock.", "Bạn ấy đi ngủ lúc chín giờ."], ["He has breakfast at seven o’clock.", "Bạn ấy ăn sáng lúc bảy giờ."]] },
        { step: "Step 4 · You · Bạn", title: "What time do you get up?", titleVi: "Bạn dậy lúc mấy giờ?", formula: "What time do you + action?\nI + action + at + time.",
          arrows: [["What time is it?", "What time do you get up?", "Hỏi giờ làm một việc: thêm do you + việc."], ["you", "I", "Người ta hỏi you, mình trả lời I."], ["gets up", "get up", "Với I và you, động từ không thêm s."]],
          en: "With I and you, no s.", vi: "Với I và you, không thêm s.", image: img("max-up"),
          examples: [["What time do you get up? I get up at six o’clock.", "Bạn dậy lúc mấy giờ? Mình dậy lúc sáu giờ."]] },
      ], slides: [
        { step: 1, image: img("amy-dinner"), top: "Ask", build: [["[ask:What time]", "mấy giờ"], ["[be:is]", "là"], ["[who:it]?", "nó"]], vi: "Mấy giờ rồi?" },
        { step: 1, image: img("amy-dinner"), pair: ["it is", "it’s"], vi: "it’s là cách viết ngắn của it is.", say: "it is. it’s." },
        { step: 1, image: img("amy-dinner"), build: [["[who:It|be:’s]", "bây giờ là"], ["[key:seven]", "bảy"], ["[plain:o’clock].", "giờ"]], vi: "Bảy giờ rồi." },
        { step: 1, image: img("amy-bed"), ask: { q: "[ask:What time] [be:is] [who:it]?", a: "[who:It|be:’s] [key:nine] [plain:o’clock]." }, vi: "Mấy giờ rồi?", aVi: "Chín giờ rồi." },
        { step: 2, image: img("max-up"), top: "He", build: [["[who:He]", "bạn ấy (trai)"], ["[key:gets up]", "thức dậy"], ["[plain:at six o’clock].", "lúc sáu giờ"]], vi: "Bạn ấy dậy lúc sáu giờ." },
        { step: 2, image: img("amy-dinner"), top: "She", build: [["[who:She]", "bạn ấy (gái)"], ["[key:has dinner]", "ăn tối"], ["[plain:at seven o’clock].", "lúc bảy giờ"]], vi: "Bạn ấy ăn tối lúc bảy giờ." },
        { step: 2, image: img("max-up"), bad: "He get up at six o’clock.", line: "[who:He] [key:gets up] [plain:at six o’clock].", vi: "He, She: nhớ thêm s." },
        { step: 3, image: img("amy-school"), pair: ["go", "goes"], mark: "→", vi: "I go. She goes.", say: "go. goes." },
        { step: 3, image: img("amy-breakfast"), pair: ["have", "has"], mark: "→", vi: "I have. He has.", say: "have. has." },
        { step: 3, image: img("amy-bed"), ask: { q: "[ask:What time] [be:does] [who:she] [key:go to bed]?", a: "[who:She] [key:goes to bed] [plain:at nine o’clock]." }, vi: "Bạn ấy đi ngủ lúc mấy giờ?", aVi: "Bạn ấy đi ngủ lúc chín giờ." },
        { step: 4, image: img("max-up"), top: "You", build: [["[ask:What time]", "mấy giờ"], ["[be:do]", "(từ để hỏi)"], ["[who:you]", "bạn"], ["[key:get up]?", "thức dậy"]], vi: "Bạn dậy lúc mấy giờ?" },
        { step: 4, image: img("max-up"), line: "[who:I] [key:get up] [plain:at six o’clock].", vi: "Mình dậy lúc sáu giờ." },
        { step: 4, image: img("max-bed"), ask: { q: "[ask:What time] [be:do] [who:you] [key:go to bed]?", a: "[who:I] [key:go to bed] [plain:at nine o’clock]." }, vi: "Bạn đi ngủ lúc mấy giờ?", aVi: "Mình đi ngủ lúc chín giờ." },
      ] },
      builder: {
        how: "Pick a child and a thing. Look at the clock, then tap a coloured line to hear it.", howVi: "Chọn một bạn và một việc. Nhìn đồng hồ rồi chạm vào câu màu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "He", image: img("max-up") }, { label: "She", image: img("amy-up") }] },
          { label: "What?", labelVi: "Việc gì?", options: DAY.map((d) => ({ label: d[0] })) },
        ],
        rows,
        legend: [["ask", "question"], ["be", "does"], ["who", "who"], ["key", "the thing"], ["plain", "the time"]],
      },
      oops: { wrong: "She go to school at eight o’clock.", right: "She goes to school at eight o’clock.", tip: "He or she: goes, has, gets.", tipVi: "Với he, she: goes, has, gets." },
    },

    /* ---------------- 3: times of the day and the song (p. 66) ---------------- */
    {
      id: "3", title: "Morning, night and in between", titleVi: "Sáng, chiều, tối, đêm", sub: "Times of the day and a song", subVi: "Các buổi trong ngày và bài hát", page: "66", cols: 3, sky: 12, stop: img("morning"),
      words: [
        w("in the morning", "vào buổi sáng", "morning", "I get up in the morning.", "Mình thức dậy vào buổi sáng.", 7),
        w("in the afternoon", "vào buổi chiều", "afternoon", "I go home in the afternoon.", "Mình về nhà vào buổi chiều.", 3),
        w("in the evening", "vào buổi tối", "evening", "I have dinner in the evening.", "Mình ăn tối vào buổi tối.", 7),
        w("at night", "vào ban đêm", "night", "I go to bed at night.", "Mình đi ngủ vào ban đêm.", 9),
        w("have lunch", "ăn trưa", "lunch", "I have lunch at twelve o’clock.", "Mình ăn trưa lúc mười hai giờ.", 12),
        w("brush my teeth", "đánh răng", "teeth", "I brush my teeth at night.", "Mình đánh răng vào buổi đêm.", 8),
      ],
      song: { title: "What do you do?", titleVi: "Bạn làm gì?", page: "66", note: "Listen to the song from the book. Put your hand up when you hear one of these words.", noteVi: "Nghe bài hát trong sách. Giơ tay khi nghe thấy một trong các từ này.",
        listenFor: ["get up", "breakfast", "school", "lunch", "home", "homework", "dinner", "bed"] },
      grammar: { steps: [
        { step: "Step 1 · Ask · Hỏi", title: "What do you do in the morning?", titleVi: "Buổi sáng bạn làm gì?", formula: "What do you do + in the morning?\nI + action.",
          arrows: [["What do you do?", "What do you do in the morning?", "Thêm buổi ở cuối câu hỏi."], ["you", "I", "Người ta hỏi you, mình trả lời I."]],
          en: "Ask with What do you do. Answer with I.", vi: "Hỏi bằng What do you do. Trả lời bằng I.", image: img("morning"),
          examples: [["What do you do in the morning? I get up.", "Buổi sáng bạn làm gì? Mình thức dậy."], ["What do you do in the evening? I have dinner.", "Buổi tối bạn làm gì? Mình ăn tối."]] },
        { step: "Step 2 · in, at · Buổi", title: "in the morning, at night", titleVi: "in hay at?", formula: "in the + morning / afternoon / evening\nat + night",
          arrows: [["the morning", "in the morning", "Sáng, chiều, tối → in the."], ["night", "at night", "Riêng night → at, không có the."]],
          en: "Say in the morning, but at night.", vi: "Nói in the morning, nhưng at night.", images: [img("morning"), img("night")],
          examples: [["I go to school in the morning.", "Mình đi học vào buổi sáng."], ["I go to bed at night.", "Mình đi ngủ vào ban đêm."]] },
        { step: "Step 3 · Time and day · Giờ và buổi", title: "Ten o’clock at night", titleVi: "Mười giờ đêm", formula: "It’s + number + o’clock + time of day",
          arrows: [["It’s ten o’clock.", "It’s ten o’clock at night.", "Thêm buổi để biết sáng hay đêm."], ["It’s ten o’clock.", "It’s ten o’clock in the morning.", "Cùng số giờ, buổi khác nhau."]],
          en: "Add the time of day after o’clock.", vi: "Thêm buổi sau o’clock.", images: [img("morning"), img("night")],
          examples: [["It’s ten o’clock at night.", "Mười giờ đêm."], ["It’s ten o’clock in the morning.", "Mười giờ sáng."]] },
      ], slides: [
        { step: 1, image: img("morning"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:do]", "(từ để hỏi)"], ["[who:you]", "bạn"], ["[key:do]", "làm"], ["[plain:in the morning]?", "vào buổi sáng"]], vi: "Buổi sáng bạn làm gì?" },
        { step: 1, image: img("max-up"), line: "[who:I] [key:get up].", vi: "Mình thức dậy." },
        { step: 1, image: img("evening"), ask: { q: "[ask:What] [be:do] [who:you] [key:do] [plain:in the evening]?", a: "[who:I] [key:have dinner]." }, vi: "Buổi tối bạn làm gì?", aVi: "Mình ăn tối." },
        { step: 2, image: img("afternoon"), build: [["[plain:in the]", "vào buổi"], ["[key:afternoon]", "chiều"]], vi: "vào buổi chiều" },
        { step: 2, image: img("night"), build: [["[plain:at]", "vào"], ["[key:night]", "ban đêm"]], vi: "vào ban đêm" },
        { step: 2, image: img("night"), bad: "in the night", line: "[plain:at] [key:night]", vi: "Với night, dùng at." },
        { step: 2, image: img("teeth"), ask: { q: "[ask:When] [be:do] [who:you] [key:brush your teeth]?", a: "[who:I] [key:brush my teeth] [plain:at night]." }, vi: "Bạn đánh răng khi nào?", aVi: "Mình đánh răng vào buổi đêm." },
        { step: 3, image: img("night"), build: [["[who:It|be:’s]", "bây giờ là"], ["[key:ten o’clock]", "mười giờ"], ["[plain:at night].", "đêm"]], vi: "Mười giờ đêm." },
        { step: 3, image: img("lunch"), ask: { q: "[ask:What] [be:do] [who:you] [key:do] [plain:at twelve o’clock]?", a: "[who:I] [key:have lunch]." }, vi: "Mười hai giờ bạn làm gì?", aVi: "Mình ăn trưa." },
      ] },
      oops: { wrong: "I go to bed in night.", right: "I go to bed at night.", tip: "at night: no the, no in.", tipVi: "at night: không dùng in, không có the." },
    },

    /* ---------------- 4: phonics sm sn st sk (p. 67) ---------------- */
    {
      id: "4", title: "sm, sn, st, sk", titleVi: "Hai âm đi liền", sub: "Two sounds together", subVi: "Ghép hai âm", page: "67", cols: 4, sky: 15, stop: img("snake"),
      words: [
        w("smile", "nụ cười", "smile", "She has a big smile.", "Bạn ấy có nụ cười thật tươi."),
        w("small", "nhỏ", "small", "The mouse is small.", "Con chuột thì nhỏ."),
        w("snow", "tuyết", "snow", "Look at the snow.", "Nhìn tuyết kìa."),
        w("snake", "con rắn", "snake", "The snake is in the snow.", "Con rắn ở trong tuyết."),
        w("stairs", "cầu thang", "stairs", "I go up the stairs.", "Mình đi lên cầu thang."),
        w("star", "ngôi sao", "star", "I can see a star.", "Mình thấy một ngôi sao."),
        w("sky", "bầu trời", "sky", "The sky is blue.", "Bầu trời màu xanh."),
        w("skates", "giày trượt", "skates", "These are my new skates.", "Đây là đôi giày trượt mới của mình."),
      ],
      chant: { title: "Small snake in the snow", titleVi: "Rắn nhỏ trong tuyết", image: img("chant-snake"), source: "A chant written for this review. The book’s chant is on page 67.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài vè trong sách ở trang 67.", lines: [
        ["A small snake with a big smile.", "Một chú rắn nhỏ cười thật tươi.", "chant-snake"],
        ["It skips up the stairs in the snow.", "Chú nhảy lên cầu thang đầy tuyết.", "stairs"],
        ["It stops to see a star in the sky.", "Chú dừng lại ngắm sao trên trời.", "star"],
        ["Snap on your skates and go, go, go!", "Xỏ giày trượt vào rồi đi thôi!", "skates"],
      ] },
      grammar: { title: "Sounds", titleVi: "Ghép âm", steps: [
        { step: "Step 1 · sm", title: "s and m say sm", titleVi: "s và m đọc liền thành sm", formula: "s + m → sm",
          arrows: [["s … m", "sm", "Đọc s rồi khép môi đọc m ngay."], ["sm + ile", "smile", "Ghép với phần sau thành từ."], ["sm + all", "small", "Cùng âm đầu sm."]],
          en: "Say s and m with no stop.", vi: "Đọc s và m liền nhau.", images: [img("smile"), img("small")], examples: [["sm, sm, smile.", "sm, sm, nụ cười."], ["sm, sm, small.", "sm, sm, nhỏ."]] },
        { step: "Step 2 · sn", title: "s and n say sn", titleVi: "s và n đọc liền thành sn", formula: "s + n → sn",
          arrows: [["s … n", "sn", "Đọc s rồi đặt lưỡi đọc n ngay."], ["sn + ow", "snow", "Ghép thành snow."], ["sn + ake", "snake", "Ghép thành snake."]],
          en: "Say s and n with no stop.", vi: "Đọc s và n liền nhau.", images: [img("snow"), img("snake")], examples: [["sn, sn, snow.", "sn, sn, tuyết."], ["sn, sn, snake.", "sn, sn, con rắn."]] },
        { step: "Step 3 · st", title: "s and t say st", titleVi: "s và t đọc liền thành st", formula: "s + t → st",
          arrows: [["s … t", "st", "Đọc s rồi bật t ngay."], ["st + airs", "stairs", "Ghép thành stairs."], ["st + ar", "star", "Ghép thành star."]],
          en: "Say s and t with no stop.", vi: "Đọc s và t liền nhau.", images: [img("stairs"), img("star")], examples: [["st, st, stairs.", "st, st, cầu thang."], ["st, st, star.", "st, st, ngôi sao."]] },
        { step: "Step 4 · sk", title: "s and k say sk", titleVi: "s và k đọc liền thành sk", formula: "s + k → sk",
          arrows: [["s … k", "sk", "Đọc s rồi bật k ngay."], ["sk + y", "sky", "Ghép thành sky."], ["sk + ates", "skates", "Ghép thành skates."]],
          en: "Say s and k with no stop.", vi: "Đọc s và k liền nhau.", images: [img("sky"), img("skates")], examples: [["sk, sk, sky.", "sk, sk, bầu trời."], ["sk, sk, skates.", "sk, sk, giày trượt."]] },
      ], slides: [
        { step: 1, image: img("smile"), pair: ["s + m", "sm"], mark: "→", vi: "Hai âm đọc liền.", say: "s. m. sm." },
        { step: 1, image: img("smile"), top: "Build", build: [["[who:sm]", "hai âm đầu"], ["[key:ile]", "phần còn lại"]], vi: "sm + ile = smile" },
        { step: 1, image: img("smile"), pair: ["sm + ile", "smile"], mark: "→", vi: "nụ cười", say: "sm. smile." },
        { step: 1, image: img("small"), pair: ["sm + all", "small"], mark: "→", vi: "nhỏ", say: "sm. small." },
        { step: 2, image: img("snow"), pair: ["sn + ow", "snow"], mark: "→", vi: "tuyết", say: "sn. snow." },
        { step: 2, image: img("snake"), pair: ["sn + ake", "snake"], mark: "→", vi: "con rắn", say: "sn. snake." },
        { step: 3, image: img("stairs"), pair: ["st + airs", "stairs"], mark: "→", vi: "cầu thang", say: "st. stairs." },
        { step: 3, image: img("star"), pair: ["st + ar", "star"], mark: "→", vi: "ngôi sao", say: "st. star." },
        { step: 4, image: img("sky"), pair: ["sk + y", "sky"], mark: "→", vi: "bầu trời", say: "sk. sky." },
        { step: 4, image: img("skates"), pair: ["sk + ates", "skates"], mark: "→", vi: "giày trượt", say: "sk. skates." },
        { step: 4, image: img("sky"), ask: { q: "[ask:What] [be:is] [plain:in the sky]?", a: "[who:It|be:’s] [plain:a] [key:star]." }, vi: "Trên trời có gì?", aVi: "Đó là một ngôi sao." },
      ] },
      oops: { wrong: "nake", right: "snake", tip: "Do not lose the s.", tipVi: "Đừng nuốt mất âm s ở đầu." },
    },

    /* ---------------- 5: reading (p. 68) ---------------- */
    {
      id: "5", title: "Sadie’s day", titleVi: "Một ngày của Sadie", sub: "Read and understand", subVi: "Đọc hiểu", page: "68", cols: 3, sky: 17, stop: img("bus"),
      words: [
        w("get dressed", "mặc quần áo", "dressed", "I get dressed in the morning.", "Mình mặc quần áo vào buổi sáng.", 7),
        w("cereal", "ngũ cốc", "cereal", "I have cereal for breakfast.", "Mình ăn ngũ cốc vào bữa sáng."),
        w("by bus", "bằng xe buýt", "bus", "I go to school by bus.", "Mình đi học bằng xe buýt.", 8),
        w("school bag", "cặp sách", "bag", "I take my school bag.", "Mình mang theo cặp sách."),
        w("doctor", "bác sĩ", "doctor", "My mom is a doctor.", "Mẹ mình là bác sĩ.", 6),
        w("cook dinner", "nấu bữa tối", "cook", "She cooks dinner.", "Mẹ nấu bữa tối.", 5),
      ],
      reading: { title: "Sadie’s day", titleVi: "Một ngày của Sadie", source: "Retold for this review from Student Book page 68.", sourceVi: "Bài đọc kể lại theo trang 68.",
        topic: "What does Sadie do in the morning?", topicVi: "Buổi sáng Sadie làm gì?",
        paras: [
          { en: "I’m Sadie. I get up at seven o’clock. Then I get dressed.", vi: "Mình là Sadie. Mình dậy lúc bảy giờ. Rồi mình mặc quần áo.", image: img("sadie-up"), hour: 7 },
          { en: "For breakfast I have cereal, bread and milk.", vi: "Bữa sáng mình ăn ngũ cốc, bánh mì và uống sữa.", image: img("cereal") },
          { en: "I go to school at eight o’clock. I go by bus. The bus is blue.", vi: "Tám giờ mình đi học bằng xe buýt. Xe màu xanh dương.", image: img("bus"), hour: 8 },
          { en: "I take my coat, my school bag and my lunchbox.", vi: "Mình mang áo khoác, cặp sách và hộp cơm trưa.", image: img("bag") },
          { en: "My mom is a doctor. She starts work at six o’clock, so I don’t see her in the morning.", vi: "Mẹ mình là bác sĩ. Mẹ làm việc từ sáu giờ, nên buổi sáng mình không gặp mẹ.", image: img("doctor"), hour: 6 },
          { en: "She goes home at two o’clock and cooks dinner. I see her in the afternoon and the evening.", vi: "Hai giờ mẹ về nhà và nấu bữa tối. Buổi chiều và tối mình được ở bên mẹ.", image: img("cook"), hour: 2 },
        ],
        ideas: [["get up", img("sadie-up")], ["go by bus", img("bus")], ["have cereal", img("cereal")], ["swim", img("float")], ["play in the snow", img("snow")], ["see mom at night", img("cook")]] },
      grammar: { steps: [
        { step: "Step 1 · by · Đi bằng gì", title: "I go to school by bus", titleVi: "Mình đi học bằng xe buýt", formula: "I go to school + by + bus.",
          arrows: [["I go to school.", "I go to school by bus.", "Nói đi bằng gì: thêm by + xe."], ["a bus", "by bus", "Sau by không có a."]],
          en: "Use by and no a.", vi: "Dùng by và không có a.", image: img("bus"), examples: [["I go to school by bus.", "Mình đi học bằng xe buýt."], ["I go to school by bike.", "Mình đi học bằng xe đạp."]] },
        { step: "Step 2 · She · Mẹ", title: "She starts work", titleVi: "Mẹ bắt đầu làm việc", formula: "She / He + verb + s",
          arrows: [["I start work.", "She starts work.", "She → động từ thêm s."], ["I cook dinner.", "She cooks dinner.", "cook → cooks."], ["I go home.", "She goes home.", "go → goes."]],
          en: "After she or he, add s.", vi: "Sau she, he thêm s.", images: [img("doctor"), img("cook")], examples: [["She starts work at six o’clock.", "Mẹ bắt đầu làm việc lúc sáu giờ."], ["She cooks dinner.", "Mẹ nấu bữa tối."]] },
        { step: "Step 3 · don’t · Không", title: "I don’t see her", titleVi: "Mình không gặp mẹ", formula: "I + don’t + verb",
          arrows: [["I see my mom.", "I don’t see my mom.", "Câu phủ định: thêm don’t trước động từ."], ["do not", "don’t", "Viết ngắn thành don’t."]],
          en: "Put don’t before the verb.", vi: "Đặt don’t trước động từ.", image: img("sadie-up"), examples: [["I don’t see her in the morning.", "Buổi sáng mình không gặp mẹ."]] },
      ], slides: [
        { step: 1, image: img("bus"), top: "How?", build: [["[who:I]", "mình"], ["[key:go to school]", "đi học"], ["[plain:by bus].", "bằng xe buýt"]], vi: "Mình đi học bằng xe buýt." },
        { step: 1, image: img("bus"), bad: "I go to school by a bus.", line: "[who:I] [key:go to school] [plain:by bus].", vi: "Sau by không có a." },
        { step: 1, image: img("bus"), ask: { q: "[ask:How] [be:do] [who:you] [key:go to school]?", a: "[who:I] [key:go to school] [plain:by bus]." }, vi: "Bạn đi học bằng gì?", aVi: "Mình đi học bằng xe buýt." },
        { step: 2, image: img("doctor"), build: [["[who:She]", "mẹ"], ["[key:starts work]", "bắt đầu làm việc"], ["[plain:at six o’clock].", "lúc sáu giờ"]], vi: "Mẹ làm việc từ sáu giờ." },
        { step: 2, image: img("cook"), line: "[who:She] [key:goes home] [plain:at two o’clock].", line2: "[who:She] [key:cooks dinner].", vi: "Hai giờ mẹ về và nấu bữa tối." },
        { step: 2, image: img("doctor"), ask: { q: "[ask:What time] [be:does] [who:she] [key:start work]?", a: "[who:She] [key:starts work] [plain:at six o’clock]." }, vi: "Mẹ làm việc lúc mấy giờ?", aVi: "Mẹ làm việc từ sáu giờ." },
        { step: 3, image: img("sadie-up"), pair: ["do not", "don’t"], vi: "don’t là cách viết ngắn của do not.", say: "do not. don’t." },
        { step: 3, image: img("sadie-up"), build: [["[who:I]", "mình"], ["[be:don’t]", "không"], ["[key:see her]", "gặp mẹ"], ["[plain:in the morning].", "buổi sáng"]], vi: "Buổi sáng mình không gặp mẹ." },
      ] },
      oops: { wrong: "My mom cook dinner.", right: "My mom cooks dinner.", tip: "My mom is one she: add s.", tipVi: "Mẹ = she, nên thêm s." },
    },

    /* ---------------- 6: listening, speaking, writing (p. 69) ---------------- */
    {
      id: "6", title: "My dad works at night", titleVi: "Bố mình làm ca đêm", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "69", cols: 3, sky: 19, stop: img("work"),
      words: [
        w("go to work", "đi làm", "work", "He goes to work at night.", "Bố đi làm vào ban đêm.", 10),
        w("asleep", "đang ngủ", "asleep", "The baby is asleep.", "Em bé đang ngủ."),
        w("awake", "đang thức", "awake", "Dad is awake at night.", "Ban đêm bố còn thức."),
        w("bedroom", "phòng ngủ", "bedroom", "He is in his bedroom.", "Bạn ấy ở trong phòng ngủ."),
        w("chair", "cái ghế", "chair", "My bag is under the chair.", "Cặp của mình ở dưới ghế."),
        w("calendar", "tờ lịch", "calendar", "Look at the calendar.", "Nhìn tờ lịch kìa."),
      ],
      listening: { title: "Dad’s night", titleVi: "Một đêm của bố", source: "Written for this review. The book’s recording is for page 69.", sourceVi: "Viết riêng cho trang ôn tập. Bài nghe trong sách ở trang 69.", items: [
        { say: "My dad gets up at eight o’clock at night.", vi: "Bố mình dậy lúc tám giờ tối.", hour: 8, image: img("awake") },
        { say: "He goes to work at ten o’clock at night.", vi: "Bố đi làm lúc mười giờ đêm.", hour: 10, image: img("work") },
        { say: "He has lunch at one o’clock. It’s dark!", vi: "Bố ăn bữa trưa lúc một giờ. Trời tối om!", hour: 1, image: img("night") },
        { say: "He goes to bed at nine o’clock in the morning.", vi: "Bố đi ngủ lúc chín giờ sáng.", hour: 9, image: img("asleep") },
      ] },
      writing: { title: "Write about your day", titleVi: "Viết về một ngày của em", how: "Choose a word for each line, then read your writing aloud.", howVi: "Chọn từ cho mỗi dòng rồi đọc to bài viết của em.", lines: [
        { en: "I get up at ___.", options: ["six o’clock", "seven o’clock"] },
        { en: "In the morning, I ___.", options: ["go to school", "have breakfast"] },
        { en: "In the evening, I ___.", options: ["have dinner", "do my homework"] },
        { en: "I go to bed at ___.", options: ["eight o’clock", "nine o’clock"] },
      ] },
      grammar: { title: "What, When, Where", titleVi: "Cái gì, khi nào, ở đâu", steps: [
        { step: "Step 1 · What · Cái gì", title: "What asks about a thing", titleVi: "What: hỏi cái gì, làm gì", formula: "What + do you do + at night?",
          arrows: [["I go to bed.", "What do you do?", "Hỏi việc làm → What."], ["What do you do?", "What do you do at night?", "Thêm buổi vào cuối."]],
          en: "What asks about a thing or an action.", vi: "What hỏi về vật hoặc việc.", image: img("asleep"), examples: [["What do you do at night? I go to bed.", "Ban đêm bạn làm gì? Mình đi ngủ."]] },
        { step: "Step 2 · When · Khi nào", title: "When asks about time", titleVi: "When: hỏi khi nào", formula: "When + do you + action?",
          arrows: [["at six o’clock", "When do you have dinner?", "Câu trả lời là giờ → hỏi bằng When."], ["on Tuesday", "When do we have math?", "Câu trả lời là ngày → cũng hỏi When."]],
          en: "When asks for a time or a day.", vi: "When hỏi giờ hoặc ngày.", image: img("calendar"), examples: [["When do you have dinner? At six o’clock.", "Bạn ăn tối khi nào? Lúc sáu giờ."], ["When do we have math? On Tuesday.", "Khi nào mình học toán? Thứ Ba."]] },
        { step: "Step 3 · Where · Ở đâu", title: "Where asks about a place", titleVi: "Where: hỏi ở đâu", formula: "Where’s + thing?\nIt’s + in / on / under + place.",
          arrows: [["Where is", "Where’s", "Viết ngắn thành Where’s."], ["the chair", "under the chair", "Trả lời nơi chốn: in, on, under + chỗ."]],
          en: "Where asks for a place.", vi: "Where hỏi nơi chốn.", images: [img("chair"), img("bedroom")], examples: [["Where’s my school bag? It’s under the chair.", "Cặp của mình đâu? Ở dưới ghế."], ["Where’s your brother? He’s in his bedroom.", "Em trai bạn đâu? Em ấy ở phòng ngủ."]] },
      ], slides: [
        { step: 1, image: img("asleep"), top: "What?", build: [["[ask:What]", "cái gì"], ["[be:do]", "(từ để hỏi)"], ["[who:you]", "bạn"], ["[key:do]", "làm"], ["[plain:at night]?", "ban đêm"]], vi: "Ban đêm bạn làm gì?" },
        { step: 1, image: img("asleep"), line: "[who:I] [key:go to bed].", vi: "Mình đi ngủ." },
        { step: 2, image: img("calendar"), top: "When?", build: [["[ask:When]", "khi nào"], ["[be:do]", "(từ để hỏi)"], ["[who:we]", "chúng mình"], ["[key:have math]?", "học toán"]], vi: "Khi nào mình học toán?" },
        { step: 2, image: img("calendar"), line: "[who:We] [key:have math] [plain:on Tuesday].", vi: "Mình học toán vào thứ Ba." },
        { step: 2, image: img("max-dinner"), ask: { q: "[ask:When] [be:do] [who:you] [key:have dinner]?", a: "[who:I] [key:have dinner] [plain:at seven o’clock]." }, vi: "Bạn ăn tối khi nào?", aVi: "Mình ăn tối lúc bảy giờ." },
        { step: 3, image: img("chair"), top: "Where?", build: [["[ask:Where|be:’s]", "ở đâu"], ["[who:my school bag]?", "cặp của mình"]], vi: "Cặp của mình đâu?" },
        { step: 3, image: img("chair"), line: "[who:It|be:’s] [plain:under the chair].", vi: "Nó ở dưới ghế." },
        { step: 3, image: img("bedroom"), ask: { q: "[ask:Where|be:’s] [who:your brother]?", a: "[who:He|be:’s] [plain:in his bedroom]." }, vi: "Em trai bạn ở đâu?", aVi: "Em ấy ở trong phòng ngủ." },
      ] },
      oops: { wrong: "When is my school bag?", right: "Where’s my school bag?", tip: "A place: use Where.", tipVi: "Hỏi chỗ thì dùng Where." },
    },

    /* ---------------- 7: Science Time! materials (p. 70-71) ---------------- */
    {
      id: "7", title: "Float or sink?", titleVi: "Nổi hay chìm?", sub: "Science Time!", subVi: "Khoa học: thử nghiệm với nước", page: "70–71", cols: 4, sky: 21, stop: img("float"),
      words: [
        w("float", "nổi", "float", "The boat can float.", "Chiếc thuyền nổi được."),
        w("sink", "chìm", "sink", "The stone can sink.", "Hòn đá chìm xuống."),
        w("light", "nhẹ", "light", "The leaf is light.", "Chiếc lá thì nhẹ."),
        w("heavy", "nặng", "heavy", "The rock is heavy.", "Tảng đá thì nặng."),
        w("air", "không khí", "air", "There is air in the ball.", "Trong quả bóng có không khí."),
        w("stone", "hòn đá", "stone", "I can see a stone.", "Mình thấy một hòn đá."),
        w("toy duck", "vịt đồ chơi", "duck", "My toy duck can float.", "Vịt đồ chơi của mình nổi được."),
        w("paper clip", "cái kẹp giấy", "clip", "A paper clip is small.", "Cái kẹp giấy thì nhỏ."),
      ],
      reading: { title: "In the water", titleVi: "Ở trong nước", source: "Written for this review from the topic on Student Book page 70.", sourceVi: "Viết theo chủ đề trang 70.",
        paras: [
          { en: "Look at a lake. You can see boats on the water. You can see stones under the water.", vi: "Nhìn một cái hồ. Em thấy thuyền trên mặt nước và đá ở dưới nước.", image: img("lake") },
          { en: "Put things in water. Some float on the top. Some sink to the bottom.", vi: "Thả đồ vật vào nước. Có thứ nổi lên trên, có thứ chìm xuống đáy.", image: img("float") },
          { en: "A toy duck has air inside. Air is lighter than water, so the duck floats.", vi: "Vịt đồ chơi có không khí bên trong. Không khí nhẹ hơn nước nên vịt nổi.", image: img("duck") },
          { en: "A stone is heavier than water, so it sinks to the bottom.", vi: "Hòn đá nặng hơn nước nên chìm xuống đáy.", image: img("sink") },
        ] },
      /* the experiment: guess, then look (true = it floats) */
      test: [["stone", "stone", false], ["toy duck", "duck", true], ["paper clip", "clip", false], ["ball", "ball", true], ["pencil", "pencil", true], ["coin", "coin", false], ["empty bottle with its cap on", "bottle", true]],
      grammar: { title: "Does it float or sink?", titleVi: "Nổi hay chìm?", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Does it float or sink?", titleVi: "Nó nổi hay chìm?", formula: "Does it float or sink?\nIt + floats / sinks.",
          arrows: [["It floats.", "Does it float?", "Câu hỏi: Does + it, động từ bỏ s."], ["float", "It floats.", "Trả lời với It: thêm s."]],
          en: "Ask with Does it. Answer with It and s.", vi: "Hỏi bằng Does it. Trả lời It + động từ thêm s.", images: [img("duck"), img("stone")], examples: [["Does it float or sink? It floats.", "Nó nổi hay chìm? Nó nổi."], ["Does it float or sink? It sinks.", "Nó nổi hay chìm? Nó chìm."]] },
        { step: "Step 2 · Heavy · Nặng nhẹ", title: "It’s light. It’s heavy.", titleVi: "Nó nhẹ. Nó nặng.", formula: "It’s + light / heavy.",
          arrows: [["It is", "It’s", "Viết ngắn thành It’s."], ["light", "It’s light.", "Đặt từ tả sau It’s."], ["heavy", "It’s heavy.", "Trái nghĩa với light."]],
          en: "Say It’s, then light or heavy.", vi: "Nói It’s, rồi light hoặc heavy.", images: [img("light"), img("heavy")], examples: [["It’s light.", "Nó nhẹ."], ["It’s heavy.", "Nó nặng."]] },
        { step: "Step 3 · Why · Tại sao", title: "Why does it float?", titleVi: "Sao nó nổi?", formula: "It floats. There is air inside.",
          arrows: [["Why does it float?", "There is air inside.", "Trả lời lý do: bên trong có không khí."], ["heavier than water", "It sinks.", "Nặng hơn nước thì chìm."]],
          en: "Air inside helps a thing float.", vi: "Có không khí bên trong giúp vật nổi.", images: [img("air"), img("duck")], examples: [["Why does it float? There is air inside.", "Sao nó nổi? Vì bên trong có không khí."], ["Why does it sink? It is heavier than water.", "Sao nó chìm? Vì nó nặng hơn nước."]] },
      ], slides: [
        { step: 1, image: img("duck"), top: "Ask", build: [["[be:Does]", "(từ để hỏi)"], ["[who:it]", "nó"], ["[key:float or sink]?", "nổi hay chìm"]], vi: "Nó nổi hay chìm?" },
        { step: 1, image: img("duck"), line: "[who:It] [key:floats].", vi: "Nó nổi." },
        { step: 1, image: img("stone"), line: "[who:It] [key:sinks].", vi: "Nó chìm." },
        { step: 1, image: img("clip"), ask: { q: "[be:Does] [who:it] [key:float or sink]?", a: "[who:It] [key:sinks]." }, vi: "Nó nổi hay chìm?", aVi: "Nó chìm." },
        { step: 2, image: img("light"), build: [["[who:It|be:’s]", "nó"], ["[key:light].", "nhẹ"]], vi: "Nó nhẹ." },
        { step: 2, image: img("heavy"), build: [["[who:It|be:’s]", "nó"], ["[key:heavy].", "nặng"]], vi: "Nó nặng." },
        { step: 3, image: img("air"), top: "Why?", line: "[who:There] [be:is] [key:air] [plain:inside].", vi: "Bên trong có không khí." },
        { step: 3, image: img("sink"), line: "[who:It] [be:is] [key:heavier] [plain:than water].", vi: "Nó nặng hơn nước." },
        { step: 3, image: img("duck"), ask: { q: "[ask:Why] [be:does] [who:the duck] [key:float]?", a: "[who:There] [be:is] [key:air] [plain:inside]." }, vi: "Sao con vịt nổi?", aVi: "Vì bên trong có không khí." },
      ] },
      oops: { wrong: "It float.", right: "It floats.", tip: "It is one thing: add s.", tipVi: "It là một vật: động từ thêm s." },
    },
  ];

  const questions = [
    /* lesson 1 */
    mc("1", "What is this?", "get up", ["get up", "go to bed", "go home"], pic("max-up")),
    mc("1", "What is this?", "have breakfast", ["have breakfast", "go to school", "get up"], pic("max-breakfast")),
    mc("1", "What is this?", "go to school", ["go to school", "have dinner", "go to bed"], pic("max-school")),
    mc("1", "What is this?", "go home", ["go home", "have breakfast", "get up"], pic("max-home")),
    mc("1", "What is this?", "have dinner", ["have dinner", "go to school", "go home"], pic("max-dinner")),
    mc("1", "What is this?", "go to bed", ["go to bed", "get up", "have breakfast"], pic("max-bed")),
    mc("1", "Why can’t the girls listen to music?", "Dad is asleep.", ["Dad is asleep.", "Dad is at school.", "Mom is asleep."], pic("story-1")),
    mc("1", "What does Amy’s dad do?", "He’s a doctor.", ["He’s a doctor.", "He’s a teacher.", "He’s a cook."], pic("story-2")),
    tf("1", "Amy’s dad works at night.", true, pic("story-2")),
    tf("1", "The girls listen with headphones at the end.", true, pic("story-6")),
    blank("1", "I ___ up at six o’clock.", "get", pic("max-up")),
    blank("1", "Can we listen ___ music now?", "to", pic("story-5")),
    order("1", "Can we listen to music?", ["Can", "we", "listen", "to", "music?"], pic("story-1")),
    order("1", "My dad is asleep.", ["My", "dad", "is", "asleep."], pic("story-3")),
    /* lesson 2 */
    mc("2", "What time is it? 7:00", "It’s seven o’clock.", ["It’s seven o’clock.", "It’s nine o’clock.", "It’s one o’clock."], { hour: 7 }),
    mc("2", "What time is it? 3:00", "It’s three o’clock.", ["It’s three o’clock.", "It’s eight o’clock.", "It’s twelve o’clock."], { hour: 3 }),
    mc("2", "He ___ up at six o’clock.", "gets", ["gets", "get", "getting"], pic("max-up")),
    mc("2", "She ___ to school at eight o’clock.", "goes", ["goes", "go", "gos"], pic("amy-school")),
    mc("2", "He ___ breakfast at seven o’clock.", "has", ["has", "have", "haves"], pic("max-breakfast")),
    mc("2", "She has dinner ___ seven o’clock.", "at", ["at", "in", "on"], pic("amy-dinner")),
    mc("2", "What time ___ you get up?", "do", ["do", "does", "is"], pic("max-up")),
    tf("2", "“She gets up at six o’clock.” is correct.", true, pic("amy-up")),
    tf("2", "“He go to bed at nine o’clock.” is correct.", false, pic("max-bed", { hint: "he → goes" })),
    tf("2", "For 5:00 we say “It’s five o’clock.”", true, { hour: 5 }),
    blank("2", "What time is it? 9:00. It’s nine ___.", "o’clock", { hour: 9, accept: ["o’clock", "o'clock", "oclock"] }),
    blank("2", "She goes to bed ___ nine o’clock.", "at", pic("amy-bed")),
    order("2", "What time is it?", ["What", "time", "is", "it?"], pic("amy-home", { hour: 3 })),
    order("2", "He has dinner at seven o’clock.", ["He", "has", "dinner", "at", "seven", "o’clock."], pic("max-dinner")),
    /* lesson 3 */
    mc("3", "The sun comes up. It’s ___.", "morning", ["morning", "night", "evening"], pic("morning")),
    mc("3", "I go to bed at ___.", "night", ["night", "the night", "nights"], pic("night")),
    mc("3", "I have lunch ___ twelve o’clock.", "at", ["at", "in", "on"], pic("lunch")),
    mc("3", "I go to school ___ the morning.", "in", ["in", "at", "on"], pic("morning")),
    mc("3", "What is this?", "brush my teeth", ["brush my teeth", "have lunch", "go to bed"], pic("teeth")),
    mc("3", "What do you do in the evening?", "I have dinner.", ["I have dinner.", "I has dinner.", "Yes, I do."], pic("evening")),
    mc("3", "What is this?", "have lunch", ["have lunch", "brush my teeth", "get up"], pic("lunch")),
    tf("3", "We say “at night”.", true, pic("night")),
    tf("3", "We say “at the afternoon”.", false, pic("afternoon", { hint: "in the afternoon" })),
    tf("3", "“It’s ten o’clock at night.” means it is dark.", true, pic("night")),
    blank("3", "I have dinner in the ___.", "evening", pic("evening", { hint: "after the afternoon" })),
    blank("3", "What do you ___ in the morning?", "do", pic("morning")),
    order("3", "I go to bed at night.", ["I", "go", "to", "bed", "at", "night."], pic("night")),
    order("3", "What do you do in the morning?", ["What", "do", "you", "do", "in", "the", "morning?"], pic("morning")),
    /* lesson 4 */
    mc("4", "What is this?", "snake", ["snake", "star", "skates"], pic("snake")),
    mc("4", "What is this?", "stairs", ["stairs", "smile", "snow"], pic("stairs")),
    mc("4", "What is this?", "skates", ["skates", "small", "snake"], pic("skates")),
    mc("4", "Which word starts with sm?", "smile", ["smile", "snow", "sky"], pic("smile")),
    mc("4", "Which word starts with sn?", "snow", ["snow", "star", "small"], pic("snow")),
    mc("4", "Which word starts with st?", "star", ["star", "snake", "skates"], pic("star")),
    mc("4", "Which word starts with sk?", "sky", ["sky", "smile", "stairs"], pic("sky")),
    mc("4", "The mouse is ___.", "small", ["small", "smile", "snow"], pic("small")),
    tf("4", "“Snake” starts with sn.", true, pic("snake")),
    tf("4", "“Star” starts with sk.", false, pic("star", { hint: "s + t" })),
    blank("4", "s + m + all = ___", "small", pic("small")),
    blank("4", "The ___ is blue.", "sky", pic("sky", { hint: "sk…" })),
    order("4", "I can see a star.", ["I", "can", "see", "a", "star."], pic("star")),
    order("4", "These are my new skates.", ["These", "are", "my", "new", "skates."], pic("skates")),
    /* lesson 5 */
    mc("5", "What time does Sadie get up?", "at seven o’clock", ["at seven o’clock", "at eight o’clock", "at six o’clock"], pic("sadie-up")),
    mc("5", "How does Sadie go to school?", "by bus", ["by bus", "by bike", "by car"], pic("bus")),
    mc("5", "What color is the bus?", "blue", ["blue", "yellow", "red"], pic("bus")),
    mc("5", "What is Sadie’s mom?", "a doctor", ["a doctor", "a teacher", "a cook"], pic("doctor")),
    mc("5", "What time does Mom start work?", "at six o’clock", ["at six o’clock", "at two o’clock", "at nine o’clock"], pic("doctor")),
    mc("5", "What time does Mom go home?", "at two o’clock", ["at two o’clock", "at five o’clock", "at seven o’clock"], pic("cook")),
    mc("5", "She ___ dinner.", "cooks", ["cooks", "cook", "cooking"], pic("cook")),
    mc("5", "I go to school ___ bus.", "by", ["by", "in the", "at"], pic("bus")),
    tf("5", "Sadie has cereal for breakfast.", true, pic("cereal")),
    tf("5", "Sadie goes to school in the evening.", false, pic("bus", { hint: "She goes at eight o’clock." })),
    tf("5", "Sadie sees her mom in the afternoon.", true, pic("cook")),
    blank("5", "I don’t see her in the ___.", "morning", pic("sadie-up", { hint: "Mom starts work at six." })),
    order("5", "I go to school by bus.", ["I", "go", "to", "school", "by", "bus."], pic("bus")),
    order("5", "My mom is a doctor.", ["My", "mom", "is", "a", "doctor."], pic("doctor")),
    /* lesson 6 */
    mc("6", "What is this?", "bedroom", ["bedroom", "calendar", "chair"], pic("bedroom")),
    mc("6", "What is this?", "calendar", ["calendar", "chair", "bedroom"], pic("calendar")),
    mc("6", "The baby is ___. Shh!", "asleep", ["asleep", "awake", "heavy"], pic("asleep")),
    mc("6", "___ do you do at night? I go to bed.", "What", ["What", "Where", "When"], pic("asleep")),
    mc("6", "___ do we have math? On Tuesday.", "When", ["When", "Where", "What"], pic("calendar")),
    mc("6", "___ is my school bag? It’s under the chair.", "Where", ["Where", "When", "What"], pic("chair")),
    mc("6", "He ___ to work at night.", "goes", ["goes", "go", "going"], pic("work")),
    tf("6", "“Where” asks about a place.", true, pic("chair")),
    tf("6", "“When” asks about a thing.", false, pic("calendar", { hint: "When = khi nào" })),
    tf("6", "A man who works at night can sleep in the day.", true, pic("asleep")),
    blank("6", "Where’s your brother? He’s ___ his bedroom.", "in", pic("bedroom")),
    blank("6", "When do we have math? ___ Tuesday.", "On", pic("calendar")),
    order("6", "Where is my school bag?", ["Where", "is", "my", "school", "bag?"], pic("chair")),
    order("6", "What do you do at night?", ["What", "do", "you", "do", "at", "night?"], pic("night")),
    /* lesson 7 */
    mc("7", "A toy duck ___.", "floats", ["floats", "float", "floating"], pic("duck")),
    mc("7", "A stone ___ to the bottom.", "sinks", ["sinks", "sink", "sinking"], pic("sink")),
    mc("7", "A leaf is ___.", "light", ["light", "heavy", "sink"], pic("light")),
    mc("7", "A big rock is ___.", "heavy", ["heavy", "light", "air"], pic("heavy")),
    mc("7", "Why does the toy duck float?", "There is air inside.", ["There is air inside.", "There is a stone inside.", "It is heavier than water."], pic("duck")),
    mc("7", "Does a paper clip float or sink when you drop it in?", "It sinks.", ["It sinks.", "It floats.", "Yes, it does."], pic("clip")),
    mc("7", "What is this?", "stone", ["stone", "clip", "duck"], pic("stone")),
    tf("7", "A stone is heavier than water.", true, pic("stone")),
    tf("7", "There is air inside a ball.", true, pic("air")),
    tf("7", "All things sink in water.", false, pic("float", { hint: "Think of a boat." })),
    blank("7", "Air is ___ than water.", "lighter", pic("air", { hint: "not heavier" })),
    blank("7", "Does it ___ or sink?", "float", pic("float")),
    order("7", "There is air inside.", ["There", "is", "air", "inside."], pic("air")),
    order("7", "Does it float or sink?", ["Does", "it", "float", "or", "sink?"], pic("float")),
    /* mixed */
    mc("mix", "What time is it? 12:00", "It’s twelve o’clock.", ["It’s twelve o’clock.", "It’s two o’clock.", "It’s ten o’clock."], { hour: 12 }),
    mc("mix", "He ___ home at three o’clock.", "goes", ["goes", "go", "has"], pic("max-home")),
    mc("mix", "I brush my teeth ___ night.", "at", ["at", "in", "on"], pic("teeth")),
    order("mix", "She gets up at six o’clock.", ["She", "gets", "up", "at", "six", "o’clock."], pic("amy-up")),
    order("mix", "Sorry, we can’t.", ["Sorry,", "we", "can’t."], pic("story-1")),
    tf("mix", "“Snow” and “snake” start with the same two sounds.", true, pic("snow")),
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  const at = (id, name, hour, when, line) => { const x = L(id).words.find((y) => y.word === name); return { word: x.word, vi: x.vi, image: x.image, hour, when, line }; };

  window.PEA_UNIT = {
    meta: { id: "ff2-unit8-tick-tock-day", title: "Tick-Tock Day", titleWords: ["Tick-Tock", "Day"], course: "Family and Friends 2 · Unit 8", home: "../../Family-and-Friends.html#book-2" },
    design: {
      concept: "one whole day seen from a bedside: the sky behind the page moves from sunrise to moonlight as the lessons go by, and twin-bell alarm clocks tell what happens at each hour",
      navigation: "a row of bedside alarm clocks with two bells, each lesson’s hands set to a different time of the day, ringing gold when that lesson’s cards have all been listened to; three signs at the end lead to the goodnight round, the question drawer and play",
      signature: "set the clock: tap an hour, the hands swing there and the voice says It’s seven o’clock; the big review drops twelve hour cards onto a day strip until the moon comes out",
      fonts: ["Phudu", "M PLUS Rounded 1c"],
      palette: ["#8f1a98", "#ffd166", "#2563a8", "#ff9a76", "#2f7d3a", "#fff8ee"],
      motifs: ["twin-bell alarm clocks", "a sky that turns from day to night", "paper-cut sun and moon", "pyjama stripes", "little stars"],
    },
    theme: { colors: { deep: "#8f1a98", accent1: "#ffd166", accent2: "#2563a8", accent3: "#ff9a76", accent4: "#2f7d3a", sky: "#bfe6f5", paper: "#fff8ee", ink: "#241c2e" } },
    hero: { image: img("hero"), alt: "A child’s bedroom window where the sun rises on one side and the moon shines on the other", line: "From get up to goodnight: what time is it?", lineVi: "Từ lúc thức dậy đến lúc đi ngủ: mấy giờ rồi?", start: "Wake up!", focus: "50% 40%" },
    guide: { name: "Ollie", image: img("owl"), alt: "Ollie, a small owl with a striped night cap", hello: "I’m Ollie. I’m awake at night! Let’s fill the day with hours.", helloVi: "Mình là cú Ollie. Ban đêm mình thức! Cùng lấp đầy một ngày bằng các giờ nhé." },
    lessons,
    final: {
      intro: "Go through the whole day again, then answer to fill the day with hours.", introVi: "Đi lại cả một ngày, rồi trả lời để lấp đầy các giờ.",
      stop: img("night"),
      summary: [
        { lesson: "Tick-tock, my day", lessonVi: "Một ngày của mình", cue: "Can we listen to music?", cueVi: "Chúng mình nghe nhạc được không?", reply: "Sorry, we can’t. My dad’s asleep.", replyVi: "Tiếc quá, bố mình đang ngủ.", key: "Can we + action?", keyVi: "Hỏi xin phép" },
        { lesson: "What time is it?", lessonVi: "Mấy giờ rồi?", cue: "What time is it?", cueVi: "Mấy giờ rồi?", reply: "It’s seven o’clock.", replyVi: "Bảy giờ rồi.", key: "He / She + verb + s + at + time", keyVi: "He, She thêm s; trước giờ có at" },
        { lesson: "Morning and night", lessonVi: "Sáng và đêm", cue: "What do you do at night?", cueVi: "Ban đêm bạn làm gì?", reply: "I go to bed.", replyVi: "Mình đi ngủ.", key: "in the morning · at night", keyVi: "in the + buổi, riêng at night" },
        { lesson: "sm, sn, st, sk", lessonVi: "Hai âm đi liền", cue: "Smile, snake, star, sky.", cueVi: "Nụ cười, rắn, sao, trời.", reply: "sm, sn, st, sk.", replyVi: "Bốn cặp âm đi liền.", key: "s + m, n, t, k", keyVi: "Đọc liền hai âm" },
        { lesson: "Sadie’s day", lessonVi: "Một ngày của Sadie", cue: "How do you go to school?", cueVi: "Bạn đi học bằng gì?", reply: "I go to school by bus.", replyVi: "Mình đi học bằng xe buýt.", key: "by + bus / bike / car", keyVi: "Đi bằng gì" },
        { lesson: "My dad works at night", lessonVi: "Bố làm ca đêm", cue: "Where’s my school bag?", cueVi: "Cặp của mình đâu?", reply: "It’s under the chair.", replyVi: "Ở dưới ghế.", key: "What · When · Where", keyVi: "Cái gì · khi nào · ở đâu" },
        { lesson: "Float or sink?", lessonVi: "Nổi hay chìm?", cue: "Does it float or sink?", cueVi: "Nó nổi hay chìm?", reply: "It floats.", replyVi: "Nó nổi.", key: "Lighter than water: it floats.", keyVi: "Nhẹ hơn nước thì nổi" },
      ],
      stories: [{ title: L("1").story.title, titleVi: L("1").story.titleVi, right: L("1").story.right, lines: L("1").story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "fog",
      /* one day in order: the hour, and the sentence for that time */
      items: [
        at("1", "get up", 6, "in the morning", "I get up."), at("1", "have breakfast", 7, "in the morning", "I have breakfast."), at("1", "go to school", 8, "in the morning", "I go to school."),
        at("3", "have lunch", 12, "in the afternoon", "I have lunch."), at("1", "go home", 3, "in the afternoon", "I go home."), at("5", "cook dinner", 5, "in the afternoon", "Mom cooks dinner."),
        at("1", "have dinner", 7, "in the evening", "I have dinner."), at("3", "brush my teeth", 8, "in the evening", "I brush my teeth."), at("1", "go to bed", 9, "at night", "I go to bed."),
        at("6", "go to work", 10, "at night", "Dad goes to work."), at("4", "star", 11, "at night", "I can see a star."), at("6", "asleep", 12, "at night", "I’m asleep."),
      ],
      board: "Hours filled: {n} of {total}", boardVi: "Đã lấp {n}/{total} giờ",
      got: "Tick! You added “{word}” to the day.", gotVi: "Đúng rồi! Em đã thêm “{vi}” vào một ngày.",
      all: "The day is full. Goodnight!", allVi: "Một ngày đã đầy. Chúc ngủ ngon!",
      some: "Keep going!", someVi: "Tiếp tục nào!", again: "Start a new day", againVi: "Bắt đầu ngày mới",
      how: "Answer to put one more thing into the day.", finish: "Goodnight", cheerAll: "Wonderful day!", cheerSome: "Good try!",
    },
    questions,
  };
})();
