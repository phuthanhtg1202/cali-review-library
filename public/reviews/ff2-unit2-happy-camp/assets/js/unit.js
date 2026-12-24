/* Happy Camp, Family and Friends 2 Unit 2 "They're happy now!".
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/camp.js and present.js.
   Pictures: made from the prompts in ART-PROMPTS.md (same file names); the fraction pictures are drawn by code.
   The story, chants and poem are written for this review; they use the unit's words and patterns, not the book's text. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const w = (word, vi, image, model, modelVi, extra = {}) => Object.assign({ word, vi, image: img(image), model, modelVi }, extra);

  /* the six words of lesson 1: [word, Vietnamese, the opposite or other feeling used to answer "No"] */
  const SIX = [["hot", "nóng", "cold"], ["cold", "lạnh", "hot"], ["hungry", "đói", "thirsty"], ["thirsty", "khát", "hungry"], ["happy", "vui", "sad"], ["sad", "buồn", "happy"]];
  const VI = Object.assign({ tired: "mệt", angry: "tức giận", scared: "sợ", brave: "dũng cảm", nervous: "hồi hộp" }, Object.fromEntries(SIX.map(([en, v]) => [en, v])));

  /* ---------- lesson 2: ask about the twins ---------- */
  const askRows = [];
  SIX.forEach(([feel, meaning, other], i) => [0, 1].forEach((no) => {
    askRows.push({
      pick: [i, no], image: img(`twins-${no ? other : feel}`), feel: no ? other : feel,
      q: `[be:Are] [who:they] [key:${feel}]?`, qVi: `Hai bé có ${meaning} không?`,
      a: no ? `[plain:No,] [who:they] [be:aren’t]. [who:They’re] [key:${other}].` : `[plain:Yes,] [who:they] [be:are].`,
      aVi: no ? `Không. Hai bé ${VI[other]}.` : "Có ạ.",
    });
  }));

  /* ---------- lesson 6: who is it? ---------- */
  const KIDS = [["tired", "he", "Ben"], ["cold", "she", "Mia"], ["nervous", "he", "Ben"], ["thirsty", "she", "Mia"], ["scared", "he", "Ben"], ["happy", "she", "Mia"]];
  const WRONG = { tired: "sad", cold: "hot", nervous: "happy", thirsty: "hungry", scared: "brave", happy: "angry" };
  const guessRows = [];
  KIDS.forEach(([feel, he, name], i) => [0, 1].forEach((no) => {
    const He = he === "he" ? "He" : "She", ask = no ? WRONG[feel] : feel, ban = he === "he" ? "Bạn ấy (nam)" : "Bạn ấy (nữ)";
    guessRows.push({
      pick: [i, no], image: img(feel), feel, he, name,
      q: `[be:Is] [who:${he}] [key:${ask}]?`, qVi: `${ban} có ${VI[ask]} không?`,
      a: no ? `[plain:No,] [who:${he}] [be:isn’t]. [who:${He}’s] [key:${feel}].` : `[plain:Yes,] [who:${he}] [be:is].`,
      aVi: no ? `Không. ${ban} ${VI[feel]}.` : "Đúng vậy.",
    });
  }));

  /* ---------- lesson 7: cut a shape ---------- */
  const SHAPES = [["circle", "hình tròn"], ["square", "hình vuông"], ["rectangle", "hình chữ nhật"]];
  const PARTS = [[2, "two", "halves", "a half", "hai", "một nửa"], [3, "three", "thirds", "a third", "ba", "một phần ba"], [4, "four", "quarters", "a quarter", "bốn", "một phần tư"]];
  const cutRows = [];
  SHAPES.forEach(([shape, meaning], i) => PARTS.forEach(([n, count, many, one, viCount, viOne], j) => {
    cutRows.push({
      pick: [i, j], image: img(`shape-${shape}-${n}`), n, shape,
      q: `[ask:How many] [plain:parts] [be:are] [plain:there]?`, qVi: "Có mấy phần bằng nhau?",
      a: `[plain:There] [be:are] [key:${count} ${many}].`, aVi: `Có ${viCount} phần. Mỗi phần là ${viOne}.`,
    });
  }));

  /* ---------- lessons ---------- */
  const lessons = [
    {
      id: "1", title: "How do you feel?", titleVi: "Bạn thấy thế nào?", sub: "Feeling words and a story", subVi: "Từ chỉ cảm giác và truyện", page: "16", cols: 3, stop: img("happy"),
      words: [
        w("hot", "nóng", "hot", "I’m hot in the sun.", "Mình nóng vì nắng.", { tag: "body" }),
        w("cold", "lạnh", "cold", "It’s night and I’m cold.", "Trời tối rồi, mình lạnh.", { tag: "body" }),
        w("hungry", "đói", "hungry", "I’m hungry. Can I have some bread?", "Mình đói. Cho mình ít bánh mì được không?", { tag: "body" }),
        w("thirsty", "khát", "thirsty", "I’m thirsty. Water, please!", "Mình khát. Cho mình xin nước!", { tag: "body" }),
        w("happy", "vui", "happy", "I’m happy at camp.", "Mình vui khi đi cắm trại.", { tag: "heart" }),
        w("sad", "buồn", "sad", "I’m sad. My kite is broken.", "Mình buồn. Diều của mình bị rách.", { tag: "heart" }),
      ],
      grammar: { kind: "talk", title: "Say how you feel", titleVi: "Nói mình cảm thấy thế nào", steps: [
        { title: "About me", titleVi: "Nói về mình", formula: "I’m + feeling", en: "Use I’m for yourself.", vi: "Nói về mình thì dùng I’m.", image: img("happy"),
          examples: [["I’m happy.", "Mình vui."], ["I’m hot.", "Mình nóng."]] },
        { title: "About a friend", titleVi: "Nói về bạn", formula: "He’s / She’s + feeling", en: "He’s for a boy, she’s for a girl.", vi: "Bạn nam dùng He’s, bạn nữ dùng She’s.", images: [img("hot"), img("cold")],
          examples: [["He’s hot.", "Bạn ấy (nam) nóng."], ["She’s cold.", "Bạn ấy (nữ) lạnh."]] },
        { title: "Ask a friend", titleVi: "Hỏi bạn", formula: "Are you + feeling? → Yes, I am. / No, I’m not.", en: "Ask with Are you …?", vi: "Hỏi bạn bằng Are you …?", image: img("thirsty"),
          examples: [["Are you thirsty? Yes, I am.", "Bạn khát à? Ừ."], ["Are you sad? No, I’m not.", "Bạn buồn à? Không."]] },
      ], slides: [
        { step: 1, image: img("happy"), top: "Me", build: [["[who:I’m]", "mình"], ["[key:happy].", "vui"]], vi: "Mình vui." },
        { step: 1, image: img("hot"), ask: { q: "[ask:How] [be:are] [who:you]?", a: "[who:I’m] [key:hot]." }, vi: "Bạn thấy thế nào?", aVi: "Mình nóng." },
        { step: 2, image: img("hot"), top: "A boy", build: [["[who:He’s]", "bạn ấy (nam)"], ["[key:hot].", "nóng"]], vi: "Bạn ấy nóng." },
        { step: 2, image: img("cold"), top: "A girl", build: [["[who:She’s]", "bạn ấy (nữ)"], ["[key:cold].", "lạnh"]], vi: "Bạn ấy lạnh." },
        { step: 3, image: img("thirsty"), ask: { q: "[be:Are] [who:you] [key:thirsty]?", a: "[plain:Yes,] [who:I] [be:am]." }, vi: "Bạn khát à?", aVi: "Ừ, mình khát." },
        { step: 3, image: img("happy"), ask: { q: "[be:Are] [who:you] [key:sad]?", a: "[plain:No,] [who:I’m] [be:not]." }, vi: "Bạn buồn à?", aVi: "Không, mình không buồn." },
      ] },
      story: { title: "The twins at camp", titleVi: "Hai bé sinh đôi đi cắm trại", right: ["Ben"], panels: [
        { image: img("story-1"), alt: "Mia and Ben arrive at a sunny campsite with the little twins", lines: [["Mia", "This is our camp! These are the twins, Tia and Teo.", "Đây là trại của bọn mình! Đây là hai bé sinh đôi, Tia và Teo."], ["Ben", "Hello, twins!", "Chào hai em!"]] },
        { image: img("story-2"), alt: "The twins are crying in the hot sun", lines: [["Mia", "Oh no! They’re sad. Are they cold?", "Ôi không! Hai bé buồn. Hai bé có lạnh không?"], ["Ben", "No, they aren’t. Look! They’re hot.", "Không. Nhìn kìa! Hai bé nóng."]] },
        { image: img("story-3"), alt: "Ben gives the twins water in the shade", lines: [["Mia", "Are they thirsty?", "Hai bé có khát không?"], ["Ben", "Yes, they are. Here’s some water.", "Có. Nước đây nè."]] },
        { image: img("story-4"), alt: "The twins hold up their empty plates", lines: [["Ben", "Now are they hungry?", "Giờ hai bé có đói không?"], ["Mia", "Yes, they are. Here’s some watermelon!", "Có. Dưa hấu đây!"]] },
        { image: img("story-5"), alt: "Everyone is smiling and eating watermelon by the tent", lines: [["Ben", "Look! They’re happy now.", "Nhìn kìa! Giờ hai bé vui rồi."], ["Mia", "Yay! We’re happy, too!", "Hoan hô! Bọn mình cũng vui!"]] },
      ] },
      oops: { wrong: "I hungry.", right: "I’m hungry.", tip: "Don’t forget ’m.", tipVi: "Đừng quên ’m (am) sau I." },
    },
    {
      id: "2", title: "We’re and they’re", titleVi: "Chúng mình và các bạn ấy", sub: "Ask about two or more", subVi: "Hỏi về hai người trở lên", page: "17", cols: 3, stop: img("twins-happy"),
      words: [
        w("We’re happy.", "Chúng mình vui.", "we-happy", "We’re happy at camp.", "Chúng mình vui ở trại.", { tag: "we", fit: false }),
        w("They’re hot.", "Các bạn ấy nóng.", "twins-hot", "They’re hot in the sun.", "Các bạn ấy nóng vì nắng.", { tag: "they" }),
        w("They’re cold.", "Các bạn ấy lạnh.", "twins-cold", "They’re cold at night.", "Ban đêm các bạn ấy lạnh.", { tag: "they" }),
        w("They’re hungry.", "Các bạn ấy đói.", "twins-hungry", "They’re hungry. Look at their plates!", "Các bạn ấy đói. Nhìn đĩa kìa!", { tag: "they" }),
        w("They’re thirsty.", "Các bạn ấy khát.", "twins-thirsty", "They’re thirsty now.", "Bây giờ các bạn ấy khát.", { tag: "they" }),
        w("They’re sad.", "Các bạn ấy buồn.", "twins-sad", "Oh no! They’re sad.", "Ôi không! Các bạn ấy buồn.", { tag: "they" }),
      ],
      grammar: { title: "We’re …, They’re …, Are they …?", titleVi: "We’re, They’re và câu hỏi Are they", steps: [
        { title: "Me and my friends", titleVi: "Mình và bạn mình", formula: "We’re + feeling", en: "We means me and other people.", vi: "We là mình và người khác.", image: img("we-happy"),
          arrows: [["I’m happy.", "We’re happy.", "Từ hai người, có mình → We."], ["We are", "We’re", "Viết gọn: bỏ a, thêm dấu ’."]],
          examples: [["We’re happy.", "Chúng mình vui."], ["We’re hungry.", "Chúng mình đói."]] },
        { title: "Other people", titleVi: "Những người khác", formula: "They’re + feeling", en: "They means other people.", vi: "They là những người khác.", image: img("twins-hot"),
          arrows: [["He’s hot.", "They’re hot.", "Từ hai người khác → They."], ["They are", "They’re", "Viết gọn: bỏ a, thêm dấu ’."]],
          examples: [["They’re hot.", "Các bạn ấy nóng."], ["They’re thirsty.", "Các bạn ấy khát."]] },
        { title: "Ask about them", titleVi: "Hỏi về các bạn ấy", formula: "Are they + feeling? → Yes, they are. / No, they aren’t.", en: "Put Are before they.", vi: "Đưa Are lên trước they.", image: img("twins-cold"),
          arrows: [["They are cold.", "Are they cold?", "Câu hỏi: Are lên đầu."], ["Yes", "Yes, they are.", "Trả lời đủ: they are."], ["No", "No, they aren’t.", "aren’t = are not."]],
          examples: [["Are they cold? Yes, they are.", "Các bạn ấy lạnh à? Đúng."], ["Are they hot? No, they aren’t.", "Các bạn ấy nóng à? Không."]] },
        { title: "Ask your friends", titleVi: "Hỏi các bạn của mình", formula: "Are you + feeling? → Yes, we are. / No, we aren’t.", en: "Ask you, answer we.", vi: "Hỏi you thì trả lời we.", image: img("we-happy"),
          arrows: [["Are they happy?", "Are you happy?", "Hỏi thẳng người nghe → you."], ["you", "we", "Nhiều người trả lời → we."]],
          examples: [["Are you happy? Yes, we are.", "Các bạn vui không? Có."], ["Are you sad? No, we aren’t.", "Các bạn buồn à? Không."]] },
      ], slides: [
        { step: 1, image: img("we-happy"), top: "We", build: [["[who:We’re]", "chúng mình"], ["[key:happy].", "vui"]], vi: "Chúng mình vui." },
        { step: 1, pair: ["We are", "We’re"], vi: "We’re là viết gọn của We are.", say: "We are. We’re." },
        { step: 2, image: img("twins-hot"), top: "They", build: [["[who:They’re]", "các bạn ấy"], ["[key:hot].", "nóng"]], vi: "Các bạn ấy nóng." },
        { step: 2, image: img("twins-thirsty"), bad: "They’s thirsty.", line: "[who:They’re] [key:thirsty].", vi: "They đi với are: They’re." },
        { step: 3, image: img("twins-cold"), top: "Ask", build: [["[be:Are]", "có phải"], ["[who:they]", "các bạn ấy"], ["[key:cold]?", "lạnh"]], vi: "Các bạn ấy lạnh à?" },
        { step: 3, image: img("twins-hungry"), ask: { q: "[be:Are] [who:they] [key:hungry]?", a: "[plain:Yes,] [who:they] [be:are]." }, vi: "Các bạn ấy đói à?", aVi: "Đúng vậy." },
        { step: 3, image: img("twins-sad"), ask: { q: "[be:Are] [who:they] [key:happy]?", a: "[plain:No,] [who:they] [be:aren’t]." }, vi: "Các bạn ấy vui à?", aVi: "Không." },
        { step: 4, image: img("we-happy"), ask: { q: "[be:Are] [who:you] [key:happy]?", a: "[plain:Yes,] [who:we] [be:are]." }, vi: "Các bạn vui không?", aVi: "Có, chúng mình vui." },
      ] },
      builder: {
        title: "Ask about the twins", titleVi: "Hỏi về hai bé",
        how: "Pick a question and yes or no. Then tap a line to hear it.", howVi: "Chọn câu hỏi và chọn yes hay no. Rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Ask about", labelVi: "Hỏi điều gì", options: SIX.map(([feel]) => ({ label: feel, image: img(feel) })) },
          { label: "Answer", labelVi: "Trả lời", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: askRows,
        legend: [["be", "are / aren’t"], ["who", "they"], ["key", "the feeling"], ["plain", "yes / no"]],
      },
      oops: { wrong: "Yes, they’re.", right: "Yes, they are.", tip: "A short Yes answer keeps are whole.", tipVi: "Trả lời Yes thì không viết gọn: Yes, they are." },
    },
    {
      id: "3", title: "The feelings song", titleVi: "Bài hát cảm xúc", sub: "Five more feelings", subVi: "Thêm năm cảm xúc", page: "18", cols: 3, stop: img("brave"),
      words: [
        w("tired", "mệt", "tired", "I’m tired. Good night!", "Mình mệt. Chúc ngủ ngon!", { tag: "body" }),
        w("angry", "tức giận", "angry", "I’m angry. Stamp, stamp!", "Mình tức. Dậm, dậm!", { tag: "heart" }),
        w("scared", "sợ", "scared", "I’m scared of the dark.", "Mình sợ bóng tối.", { tag: "heart" }),
        w("brave", "dũng cảm", "brave", "I’m brave. I can!", "Mình dũng cảm. Mình làm được!", { tag: "heart" }),
        w("nervous", "lo lắng, hồi hộp", "nervous", "I’m nervous on the little bridge.", "Mình hồi hộp khi đi qua cây cầu nhỏ.", { tag: "heart" }),
      ],
      grammar: { kind: "talk", title: "If you’re …, do this!", titleVi: "Nếu bạn …, hãy làm thế này!", steps: [
        { title: "Angry", titleVi: "Tức giận", formula: "If you’re angry, + stamp your feet!", en: "If means when that is true.", vi: "If nghĩa là nếu.", image: img("angry"),
          examples: [["If you’re angry, stamp your feet!", "Nếu bạn tức, hãy dậm chân!"]] },
        { title: "Scared", titleVi: "Sợ", formula: "If you’re scared, + hug yourself!", en: "Say the feeling, then the action.", vi: "Nói cảm xúc trước, hành động sau.", image: img("scared"),
          examples: [["If you’re scared, hug yourself!", "Nếu bạn sợ, hãy tự ôm mình!"]] },
        { title: "Brave", titleVi: "Dũng cảm", formula: "If you’re brave, + say “I can!”", en: "Brave friends say I can.", vi: "Người dũng cảm nói I can.", image: img("brave"),
          examples: [["If you’re brave, say “I can!”", "Nếu bạn dũng cảm, hãy nói “Mình làm được!”"], ["Are you scared? No, I’m brave!", "Bạn sợ à? Không, mình dũng cảm!"]] },
      ], slides: [
        { step: 1, image: img("angry"), top: "Angry", build: [["[plain:If you’re]", "nếu bạn"], ["[key:angry],", "tức"], ["[be:stamp] [plain:your feet]!", "dậm chân"]], vi: "Nếu bạn tức, hãy dậm chân!" },
        { step: 2, image: img("scared"), top: "Scared", build: [["[plain:If you’re]", "nếu bạn"], ["[key:scared],", "sợ"], ["[be:hug] [plain:yourself]!", "tự ôm mình"]], vi: "Nếu bạn sợ, hãy tự ôm mình!" },
        { step: 3, image: img("brave"), top: "Brave", build: [["[plain:If you’re]", "nếu bạn"], ["[key:brave],", "dũng cảm"], ["[be:say] [plain:“I can!”]", "nói Mình làm được"]], vi: "Nếu bạn dũng cảm, hãy nói I can!" },
        { step: 3, image: img("brave"), ask: { q: "[be:Are] [who:you] [key:scared]?", a: "[plain:No,] [who:I’m] [key:brave]!" }, vi: "Bạn sợ à?", aVi: "Không, mình dũng cảm!" },
      ] },
      song: { title: "If you’re angry and you know it…", titleVi: "Nếu bạn đang tức và bạn biết…", page: "18", note: "Play the book’s song.", noteVi: "Mở bài hát trong sách.",
        listenFor: ["angry", "stamp", "scared", "hug", "brave", "I can"] },
      chant: { title: "Camp feelings chant", titleVi: "Bài vè cảm xúc ở trại", image: img("cover-3"), source: "A chant written for this review.", lines: [
        ["If you’re angry, stamp, stamp, stamp!", "Nếu bạn tức, dậm, dậm, dậm!", "angry"],
        ["If you’re scared, then hug up tight!", "Nếu bạn sợ, hãy ôm thật chặt!", "scared"],
        ["If you’re brave, say “I can! I can!”", "Nếu bạn dũng cảm, hãy nói “Mình làm được!”", "brave"],
        ["If you’re nervous, count to three.", "Nếu bạn hồi hộp, đếm đến ba.", "nervous"],
        ["If you’re tired, say good night!", "Nếu bạn mệt, chúc ngủ ngon!", "tired"],
      ] },
      oops: { wrong: "If you angry, stamp your feet!", right: "If you’re angry, stamp your feet!", tip: "you’re = you are.", tipVi: "you’re là viết gọn của you are." },
    },
    {
      id: "4", title: "ch, sh, th", titleVi: "Ba âm ch, sh, th", sub: "Two letters, one sound", subVi: "Hai chữ, một âm", page: "19", cols: 3, stop: img("fish"),
      words: [
        w("chair", "cái ghế", "chair", "The teacher is on a chair.", "Cô giáo ngồi trên ghế.", { tag: "ch" }),
        w("teacher", "giáo viên", "teacher", "Our teacher is Ms. Chen.", "Cô giáo của chúng mình là cô Chen.", { tag: "ch" }),
        w("shoes", "đôi giày", "shoes", "Her shoes are by the tent.", "Giày của cô ở cạnh lều.", { tag: "sh" }),
        w("fish", "con cá", "fish", "Look! A little fish.", "Nhìn kìa! Một con cá nhỏ.", { tag: "sh" }),
        w("thumb", "ngón tay cái", "thumb", "Thumbs up!", "Giơ ngón cái lên nào!", { tag: "th" }),
        w("bath", "bồn tắm", "bath", "The bath is full of bubbles.", "Bồn tắm đầy bọt xà phòng.", { tag: "th" }),
      ],
      sounds: { title: "Three backpacks", titleVi: "Ba chiếc ba lô", list: [["ch", "chair", "chair"], ["ch", "teacher", "teacher"], ["sh", "shoes", "shoes"], ["sh", "fish", "fish"], ["th", "thumb", "thumb"], ["th", "bath", "bath"]] },
      grammar: { kind: "talk", title: "What’s this? Where’s the …?", titleVi: "Đây là gì? … ở đâu?", steps: [
        { title: "What’s this?", titleVi: "Đây là gì?", formula: "What’s this? → It’s a + thing.", en: "Name one thing with It’s a.", vi: "Gọi tên một vật bằng It’s a.", image: img("chair"),
          examples: [["What’s this? It’s a chair.", "Đây là gì? Đó là cái ghế."]] },
        { title: "Where is it?", titleVi: "Nó ở đâu?", formula: "Where’s the + thing? → It’s in the + place.", en: "In the: say where it is.", vi: "Dùng in the để nói nó ở trong đâu.", image: img("fish-bath"),
          examples: [["Where’s the fish? It’s in the bath.", "Con cá ở đâu? Nó ở trong bồn."]] },
      ], slides: [
        { step: 1, image: img("chair"), top: "What", build: [["[ask:What’s]", "là gì"], ["[key:this]?", "đây"]], vi: "Đây là gì?" },
        { step: 1, image: img("chair"), ask: { q: "[ask:What’s] [key:this]?", a: "[be:It’s] [plain:a chair]." }, vi: "Đây là gì?", aVi: "Đó là cái ghế." },
        { step: 2, image: img("fish-bath"), top: "Where", build: [["[be:It’s]", "nó ở"], ["[key:in]", "trong"], ["[plain:the bath].", "bồn tắm"]], vi: "Nó ở trong bồn tắm." },
        { step: 2, image: img("fish-bath"), ask: { q: "[ask:Where’s] [plain:the fish]?", a: "[be:It’s] [key:in] [plain:the bath]." }, vi: "Con cá ở đâu?", aVi: "Nó ở trong bồn tắm." },
      ] },
      chant: { title: "Chairs, shoes and thumbs", titleVi: "Ghế, giày và ngón cái", image: img("cover-4"), source: "A chant written for this review.", lines: [
        ["My teacher sits on a little chair.", "Cô giáo ngồi trên chiếc ghế nhỏ.", "teacher"],
        ["A shiny fish and two red shoes.", "Một con cá óng ánh và đôi giày đỏ.", "fish"],
        ["Thumbs up, thumbs up, it’s time for a bath!", "Giơ ngón cái, đến giờ tắm rồi!", "bath"],
      ] },
      oops: { wrong: "fis", right: "fish", tip: "s and h make one sound: sh.", tipVi: "s và h đi cùng nhau đọc là sh." },
    },
    {
      id: "5", title: "My feelings", titleVi: "Cảm xúc của mình", sub: "A poem and what we do", subVi: "Bài thơ và việc mình làm", page: "20", cols: 4, stop: img("act-play"),
      words: [
        w("smile", "mỉm cười", "act-smile", "When I’m happy, I smile.", "Khi vui, mình mỉm cười."),
        w("laugh", "cười to", "act-laugh", "We laugh with our friends.", "Chúng mình cười cùng bạn bè."),
        w("play", "chơi", "act-play", "I play in the sun.", "Mình chơi dưới nắng."),
        w("cry", "khóc", "act-cry", "When I’m sad, I cry.", "Khi buồn, mình khóc."),
      ],
      reading: { title: "My day of feelings", titleVi: "Một ngày nhiều cảm xúc", source: "A poem written for this review.", paras: [
        { image: img("act-play"), en: "When I am happy, I jump and I play. I laugh with my friends on a sunny day.", vi: "Khi vui, mình nhảy và chơi. Mình cười với bạn trong ngày nắng." },
        { image: img("act-cry"), en: "When I am sad, I cry by a tree. I tell my dad, and he hugs me.", vi: "Khi buồn, mình khóc bên gốc cây. Mình kể với bố, và bố ôm mình." },
        { image: img("brave"), en: "When I am nervous, I count one, two, three. I say, “I can do it!” Be brave, little me!", vi: "Khi hồi hộp, mình đếm một, hai, ba. Mình nói “Mình làm được!” Dũng cảm lên nào!" },
        { image: img("act-smile"), en: "Happy or sad, all feelings are OK. I smile at tomorrow, a brand new day.", vi: "Vui hay buồn, cảm xúc nào cũng được. Mình mỉm cười chờ một ngày mới." },
      ] },
      grammar: { kind: "talk", title: "When I’m …, I …", titleVi: "Khi mình …, mình …", steps: [
        { title: "Happy", titleVi: "Khi vui", formula: "When I’m + feeling, + I + action.", en: "Say the feeling, then what you do.", vi: "Nói cảm xúc rồi nói việc mình làm.", image: img("act-play"),
          examples: [["When I’m happy, I play.", "Khi vui, mình chơi."]] },
        { title: "Sad", titleVi: "Khi buồn", formula: "When I’m sad, + I tell my + person.", en: "Tell someone you love.", vi: "Hãy kể cho người mình yêu.", image: img("act-cry"),
          examples: [["When I’m sad, I tell my mom.", "Khi buồn, mình kể với mẹ."]] },
        { title: "Nervous", titleVi: "Khi hồi hộp", formula: "When I’m nervous, + I say “I can do it!”", en: "Be brave and carry on.", vi: "Dũng cảm lên và làm tiếp.", image: img("brave"),
          examples: [["When I’m nervous, I say “I can do it!”", "Khi hồi hộp, mình nói “Mình làm được!”"]] },
      ], slides: [
        { step: 1, image: img("act-play"), top: "Happy", build: [["[ask:When] [who:I’m] [key:happy],", "khi mình vui,"], ["[who:I] [be:play].", "mình chơi"]], vi: "Khi vui, mình chơi." },
        { step: 2, image: img("act-cry"), top: "Sad", build: [["[ask:When] [who:I’m] [key:sad],", "khi mình buồn,"], ["[who:I] [be:tell] [plain:my mom].", "mình kể với mẹ"]], vi: "Khi buồn, mình kể với mẹ." },
        { step: 3, image: img("brave"), top: "Nervous", build: [["[ask:When] [who:I’m] [key:nervous],", "khi mình hồi hộp,"], ["[who:I] [be:say] [plain:“I can do it!”]", "mình nói Mình làm được"]], vi: "Khi hồi hộp, mình tự động viên." },
        { step: 1, image: img("act-smile"), ask: { q: "[ask:What] [be:do] [who:you] [be:do] [ask:when] [who:you’re] [key:happy]?", a: "[who:I] [be:smile]." }, vi: "Khi vui bạn làm gì?", aVi: "Mình mỉm cười." },
      ] },
      oops: { wrong: "When I happy, I play.", right: "When I’m happy, I play.", tip: "I’m, then the feeling.", tipVi: "Trước từ cảm xúc phải có ’m." },
    },
    {
      id: "6", title: "Is he sad?", titleVi: "Bạn ấy buồn à?", sub: "Listen, ask and write", subVi: "Nghe, hỏi và viết", page: "21", cols: 3, stop: img("nervous"),
      words: [
        w("He’s tired.", "Bạn ấy (nam) mệt.", "tired", "Is he tired? Yes, he is.", "Bạn ấy mệt à? Đúng vậy.", { tag: "he" }),
        w("She’s cold.", "Bạn ấy (nữ) lạnh.", "cold", "Is she cold? Yes, she is.", "Bạn ấy lạnh à? Đúng vậy.", { tag: "she" }),
        w("He’s nervous.", "Bạn ấy (nam) hồi hộp.", "nervous", "Is he sad? No, he isn’t. He’s nervous.", "Bạn ấy buồn à? Không. Bạn ấy hồi hộp.", { tag: "he" }),
        w("She’s thirsty.", "Bạn ấy (nữ) khát.", "thirsty", "Is she hungry? No, she isn’t.", "Bạn ấy đói à? Không.", { tag: "she" }),
        w("He’s scared.", "Bạn ấy (nam) sợ.", "scared", "He’s scared of the dark.", "Bạn ấy sợ bóng tối.", { tag: "he" }),
        w("She’s happy.", "Bạn ấy (nữ) vui.", "happy", "Look! She’s happy now.", "Nhìn kìa! Giờ bạn ấy vui rồi.", { tag: "she" }),
      ],
      grammar: { title: "Is he …? Is she …?", titleVi: "Hỏi về một người", steps: [
        { title: "Ask about one friend", titleVi: "Hỏi về một bạn", formula: "Is he / she + feeling?", en: "One person: start with Is.", vi: "Một người thì bắt đầu bằng Is.", image: img("tired"),
          arrows: [["He is tired.", "Is he tired?", "Câu hỏi: Is lên đầu."], ["he", "she", "Bạn nữ → dùng she."]],
          examples: [["Is he tired?", "Bạn ấy mệt à?"], ["Is she cold?", "Bạn ấy lạnh à?"]] },
        { title: "Answer yes or no", titleVi: "Trả lời có hay không", formula: "Yes, he is. / No, he isn’t. He’s + feeling.", en: "Say No, then tell the right feeling.", vi: "Nói No rồi nói cảm xúc đúng.", image: img("nervous"),
          arrows: [["Is he sad?", "No, he isn’t.", "isn’t = is not."], ["No, he isn’t.", "He’s nervous.", "Nói thêm cảm xúc đúng."]],
          examples: [["Is he sad? No, he isn’t. He’s nervous.", "Bạn ấy buồn à? Không. Bạn ấy hồi hộp."]] },
        { title: "Long and short", titleVi: "Dạng đầy đủ và viết gọn", formula: "I am → I’m\nHe is → He’s\nThey are → They’re", en: "The ’ takes the place of a letter.", vi: "Dấu ’ thay cho chữ cái bị bỏ.", image: img("twins-happy"),
          arrows: [["She is", "She’s", "Bỏ i, thêm ’."], ["We are", "We’re", "Bỏ a, thêm ’."], ["You are", "You’re", "Bỏ a, thêm ’."]],
          examples: [["She is cold. She’s cold.", "Bạn ấy lạnh."], ["You are brave. You’re brave.", "Bạn dũng cảm."]] },
      ], slides: [
        { step: 1, image: img("tired"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "bạn ấy"], ["[key:tired]?", "mệt"]], vi: "Bạn ấy mệt à?" },
        { step: 1, image: img("cold"), ask: { q: "[be:Is] [who:she] [key:cold]?", a: "[plain:Yes,] [who:she] [be:is]." }, vi: "Bạn ấy lạnh à?", aVi: "Đúng vậy." },
        { step: 2, image: img("nervous"), ask: { q: "[be:Is] [who:he] [key:sad]?", a: "[plain:No,] [who:he] [be:isn’t]. [who:He’s] [key:nervous]." }, vi: "Bạn ấy buồn à?", aVi: "Không. Bạn ấy hồi hộp." },
        { step: 2, image: img("thirsty"), bad: "No, she not.", line: "[plain:No,] [who:she] [be:isn’t].", vi: "Phải nói isn’t." },
        { step: 3, pair: ["I am", "I’m"], vi: "Bỏ a, thêm dấu ’.", say: "I am. I’m." },
        { step: 3, pair: ["He is", "He’s"], vi: "Bỏ i, thêm dấu ’.", say: "He is. He’s." },
        { step: 3, pair: ["They are", "They’re"], vi: "Bỏ a, thêm dấu ’.", say: "They are. They’re." },
      ] },
      builder: {
        title: "Is that right?", titleVi: "Đoán có đúng không?",
        how: "Pick a picture and ask. Is the guess right?", howVi: "Chọn một bức tranh rồi hỏi. Đoán đúng hay sai?",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: KIDS.map(([feel, , name], i) => ({ label: `${name} ${i + 1}`, image: img(feel) })) },
          { label: "The guess", labelVi: "Câu đoán", options: [{ label: "right" }, { label: "wrong" }] },
        ],
        rows: guessRows,
        legend: [["be", "is / isn’t"], ["who", "he / she"], ["key", "the feeling"], ["plain", "yes / no"]],
      },
      listening: { title: "Who is it?", titleVi: "Là bức nào?", lines: [
        { en: "He’s tired. He wants to sleep.", vi: "Bạn ấy mệt. Bạn ấy muốn ngủ.", answer: "tired", choices: ["sad", "tired", "scared"] },
        { en: "She’s cold. Brrr!", vi: "Bạn ấy lạnh. Run quá!", answer: "cold", choices: ["cold", "thirsty", "happy"] },
        { en: "He isn’t sad. He’s nervous.", vi: "Bạn ấy không buồn. Bạn ấy hồi hộp.", answer: "nervous", choices: ["sad", "nervous", "hot"] },
        { en: "She’s thirsty. Water, please!", vi: "Bạn ấy khát. Cho xin nước!", answer: "thirsty", choices: ["hungry", "angry", "thirsty"] },
        { en: "He’s hungry. Look at his plate.", vi: "Bạn ấy đói. Nhìn cái đĩa kìa.", answer: "hungry", choices: ["hungry", "hot", "tired"] },
      ] },
      writing: { title: "My feelings page", titleVi: "Trang cảm xúc của mình", how: "Tap a word in each line. Then copy your page into your notebook.", howVi: "Chọn một từ ở mỗi dòng. Rồi chép vào vở.", lines: [
        { en: "Today I’m ___.", vi: "Hôm nay mình …", options: ["happy", "tired", "brave", "hungry"] },
        { en: "I’m ___ at night.", vi: "Ban đêm mình …", options: ["tired", "cold", "scared", "happy"] },
        { en: "When I’m sad, I ___.", vi: "Khi buồn, mình …", options: ["cry", "tell my mom", "hug my teddy", "play"] },
      ] },
      oops: { wrong: "Is he sad? No, he aren’t.", right: "No, he isn’t.", tip: "One person: isn’t. Two or more: aren’t.", tipVi: "Một người: isn’t. Nhiều người: aren’t." },
    },
    {
      id: "7", title: "Halves and quarters", titleVi: "Chia nửa, chia tư", sub: "Math time: share the picnic", subVi: "Giờ Toán: chia đồ ăn", page: "22", cols: 3, stop: img("frac-quarter"),
      words: [
        w("a whole", "cả cái, nguyên", "frac-whole", "This watermelon is whole.", "Miếng dưa này còn nguyên.", { fit: true }),
        w("a half", "một nửa", "frac-half", "I have a half.", "Mình có một nửa.", { fit: true }),
        w("a third", "một phần ba", "frac-third", "A third for you!", "Một phần ba cho bạn!", { fit: true }),
        w("a quarter", "một phần tư", "frac-quarter", "A quarter for Teo.", "Một phần tư cho Teo.", { fit: true }),
        w("three quarters", "ba phần tư", "frac-three", "Three quarters are left.", "Còn lại ba phần tư.", { fit: true }),
      ],
      grammar: { title: "Let’s divide it", titleVi: "Cùng chia nào", steps: [
        { title: "Two equal parts", titleVi: "Hai phần bằng nhau", formula: "two equal parts → two halves", en: "Each part is a half.", vi: "Mỗi phần là một nửa.", image: img("shape-circle-2"), fit: true,
          arrows: [["a whole", "two parts", "Cắt một đường ở giữa."], ["one half", "two halves", "Hai nửa: half → halves."]],
          examples: [["Each part is a half.", "Mỗi phần là một nửa."], ["There are two halves in one whole.", "Một cái nguyên có hai nửa."]] },
        { title: "Three equal parts", titleVi: "Ba phần bằng nhau", formula: "three equal parts → three thirds", en: "Each part is a third.", vi: "Mỗi phần là một phần ba.", image: img("shape-rectangle-3"), fit: true,
          arrows: [["a whole", "three parts", "Cắt thành ba phần bằng nhau."], ["one third", "three thirds", "Ba phần → thêm s."]],
          examples: [["Each part is a third.", "Mỗi phần là một phần ba."]] },
        { title: "Four equal parts", titleVi: "Bốn phần bằng nhau", formula: "four equal parts → four quarters", en: "Each part is a quarter.", vi: "Mỗi phần là một phần tư.", image: img("shape-square-4"), fit: true,
          arrows: [["two halves", "four quarters", "Cắt mỗi nửa làm đôi."], ["one quarter", "three quarters", "Ba phần → three quarters."]],
          examples: [["Each part is a quarter.", "Mỗi phần là một phần tư."], ["Cut the cake into quarters!", "Cắt bánh làm bốn phần!"]] },
      ], slides: [
        { step: 1, image: img("shape-circle-2"), top: "Halves", build: [["[plain:Each part]", "mỗi phần"], ["[be:is]", "là"], ["[key:a half].", "một nửa"]], vi: "Mỗi phần là một nửa." },
        { step: 1, image: img("shape-square-2"), ask: { q: "[ask:How many] [plain:parts] [be:are] [plain:there]?", a: "[plain:There] [be:are] [key:two halves]." }, vi: "Có mấy phần?", aVi: "Có hai nửa." },
        { step: 2, image: img("shape-rectangle-3"), top: "Thirds", build: [["[plain:Each part]", "mỗi phần"], ["[be:is]", "là"], ["[key:a third].", "một phần ba"]], vi: "Mỗi phần là một phần ba." },
        { step: 3, image: img("shape-square-4"), top: "Quarters", build: [["[be:Cut]", "cắt"], ["[plain:the cake]", "cái bánh"], ["[key:into quarters]!", "làm bốn"]], vi: "Cắt bánh làm bốn phần!" },
        { step: 3, image: img("shape-circle-4"), ask: { q: "[ask:How many] [plain:parts] [be:are] [plain:there]?", a: "[plain:There] [be:are] [key:four quarters]." }, vi: "Có mấy phần?", aVi: "Có bốn phần tư." },
      ] },
      builder: {
        title: "Cut and say", titleVi: "Cắt rồi nói",
        how: "Pick a shape and cut it. Tap a line to hear it.", howVi: "Chọn hình rồi cắt. Chạm vào câu để nghe.",
        pickers: [
          { label: "Shape", labelVi: "Hình", options: SHAPES.map(([s]) => ({ label: s, image: img(`shape-${s}-2`) })) },
          { label: "Cut it into", labelVi: "Cắt thành", options: [{ label: "halves" }, { label: "thirds" }, { label: "quarters" }] },
        ],
        rows: cutRows,
        legend: [["ask", "how many"], ["be", "are"], ["key", "the parts"], ["plain", "parts, there"]],
      },
      oops: { wrong: "two halfs", right: "two halves", tip: "half → halves.", tipVi: "half số nhiều là halves." },
    },
  ];

  /* ---------- questions ---------- */
  const questions = [];
  const mc = (lesson, prompt, answer, options, image, hint) => questions.push(Object.assign({ lesson, mode: "mc", prompt, answer, options }, image ? { image: img(image) } : {}, hint ? { hint } : {}));
  const tf = (lesson, prompt, ok, image) => questions.push(Object.assign({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: ok ? "True" : "False" }, image ? { image: img(image) } : {}));
  const blank = (lesson, prompt, answer, accept, image) => questions.push(Object.assign({ lesson, mode: "blank", prompt, answer }, accept ? { accept: [...new Set([answer, ...accept])] } : {}, image ? { image: img(image) } : {}));
  const sc = (lesson, answer) => questions.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" ") });

  /* 1 */
  [["hot", "cold", "happy"], ["cold", "hot", "hungry"], ["hungry", "thirsty", "happy"], ["thirsty", "cold", "sad"], ["happy", "sad", "hungry"], ["sad", "happy", "hot"]]
    .forEach(([a, b, c], i) => mc("1", "How does this child feel?", a, [[a, b, c], [b, a, c], [c, b, a]][i % 3], a));
  tf("1", "The boy is hot.", true, "hot"); tf("1", "The girl is hot.", false, "cold"); tf("1", "The girl is happy.", true, "happy"); tf("1", "The boy is happy.", false, "sad");
  mc("1", "Are you thirsty? Yes, I ___.", "am", ["is", "am", "are"]);
  mc("1", "___ hungry. Can I have some bread?", "I’m", ["I’m", "He", "Are"]);
  mc("1", "In the story, why are the twins sad at first?", "They’re hot.", ["They’re cold.", "They’re hot.", "They’re tired."], "story-2");
  tf("1", "In the story, the twins eat watermelon.", true, "story-4");
  blank("1", "I want water. I’m t _ _ _ _ _ y.", "thirsty", null, "thirsty");
  blank("1", "I want food. I’m h _ _ _ _ y.", "hungry", null, "hungry");
  sc("1", "Are you happy?"); sc("1", "They’re happy now.");
  /* 2 */
  mc("2", "___ happy. (my friend and I)", "We’re", ["We’re", "They’s", "I’m"], "we-happy");
  mc("2", "Look at the twins. ___ cold.", "They’re", ["He’s", "They’re", "I’m"], "twins-cold");
  mc("2", "Are they hot?", "Yes, they are.", ["Yes, they are.", "Yes, they’re.", "Yes, he is."], "twins-hot");
  mc("2", "Are they hungry?", "No, they aren’t.", ["No, they isn’t.", "No, they aren’t.", "No, he aren’t."], "twins-thirsty");
  mc("2", "Are you happy, boys and girls?", "Yes, we are.", ["Yes, we are.", "Yes, I is.", "Yes, they am."], "we-happy");
  mc("2", "___ they sad?", "Are", ["Is", "Am", "Are"], "twins-sad");
  tf("2", "They’re hungry.", true, "twins-hungry"); tf("2", "They’re hot.", false, "twins-cold"); tf("2", "They’re sad.", true, "twins-sad"); tf("2", "“We’re” means “We are”.", true); tf("2", "“They’re” means “They is”.", false);
  blank("2", "Are they cold? No, they _____.", "aren’t", ["aren't", "aren’t", "are not"], "twins-hot");
  blank("2", "Write the short form: We are = _____", "We’re", ["we're", "we’re"]);
  sc("2", "Are they thirsty?"); sc("2", "No, we aren’t."); sc("2", "They’re hungry now.");
  /* 3 */
  [["tired", "angry", "brave"], ["angry", "scared", "tired"], ["scared", "brave", "angry"], ["brave", "nervous", "scared"], ["nervous", "tired", "angry"]]
    .forEach(([a, b, c], i) => mc("3", "How does this child feel?", a, [[a, b, c], [b, a, c], [c, b, a]][i % 3], a));
  mc("3", "If you’re angry, ___", "stamp your feet!", ["stamp your feet!", "go to sleep!", "eat a fish!"], "angry");
  mc("3", "If you’re scared, ___", "hug yourself!", ["kick a ball!", "hug yourself!", "take a bath!"], "scared");
  mc("3", "If you’re brave, say ___", "“I can!”", ["“Good night!”", "“Help!”", "“I can!”"], "brave");
  mc("3", "Are you scared? No, I’m ___!", "brave", ["brave", "scared", "tired"], "brave");
  tf("3", "The girl is angry.", true, "angry"); tf("3", "The boy is brave.", false, "scared"); tf("3", "The boy is tired.", true, "tired");
  blank("3", "I want to sleep. I’m t _ _ _ d.", "tired", null, "tired");
  blank("3", "I can do it! I’m b _ _ _ e.", "brave", null, "brave");
  sc("3", "If you’re angry, stamp your feet!"); sc("3", "No, I’m brave!");
  /* 4 */
  [["chair", "shoes", "bath"], ["teacher", "fish", "thumb"], ["shoes", "chair", "teacher"], ["fish", "bath", "chair"], ["thumb", "fish", "shoes"], ["bath", "thumb", "fish"]]
    .forEach(([a, b, c], i) => mc("4", "What’s this?", a, [[a, b, c], [b, a, c], [c, b, a]][i % 3], a));
  mc("4", "Which word starts with ch?", "chair", ["shoes", "chair", "thumb"]);
  mc("4", "Which word starts with sh?", "shoes", ["shoes", "teacher", "thumb"]);
  mc("4", "Which word starts with th?", "thumb", ["fish", "chair", "thumb"]);
  mc("4", "Which word ends with sh?", "fish", ["bath", "fish", "teacher"]);
  mc("4", "Which word ends with th?", "bath", ["bath", "fish", "chair"]);
  tf("4", "“teacher” has the sound ch.", true, "teacher"); tf("4", "“fish” has the sound th.", false, "fish"); tf("4", "“bath” ends with th.", true, "bath");
  blank("4", "Write the two letters: _ _ air", "ch", null, "chair");
  blank("4", "Write the two letters: fi _ _", "sh", null, "fish");
  blank("4", "Write the two letters: ba _ _", "th", null, "bath");
  sc("4", "The fish is in the bath.");
  /* 5 */
  mc("5", "What is the child doing?", "playing", ["playing", "crying", "sleeping"], "act-play");
  mc("5", "What is the child doing?", "crying", ["laughing", "crying", "playing"], "act-cry");
  mc("5", "What is the child doing?", "laughing", ["crying", "sleeping", "laughing"], "act-laugh");
  mc("5", "When I’m happy, I ___.", "laugh", ["laugh", "cry", "am sad"], "act-laugh");
  mc("5", "In the poem, when I am sad, I tell my ___.", "dad", ["dog", "dad", "teddy"], "act-cry");
  mc("5", "In the poem, when I am nervous, I say ___", "“I can do it!”", ["“Good night!”", "“I’m hungry!”", "“I can do it!”"], "brave");
  mc("5", "Which one is a happy thing?", "smile", ["smile", "cry", "stamp"]);
  tf("5", "In the poem, happy children jump and play.", true, "act-play");
  tf("5", "In the poem, a nervous child counts one, two, three.", true, "brave");
  tf("5", "In the poem, a sad child laughs.", false, "act-cry");
  tf("5", "In the poem, all feelings are OK.", true);
  blank("5", "When I’m sad, I c _ _.", "cry", null, "act-cry");
  blank("5", "I’m happy. I s _ _ _ e.", "smile", null, "act-smile");
  sc("5", "I can do it!"); sc("5", "When I’m happy, I play.");
  /* 6 */
  mc("6", "Is he tired?", "Yes, he is.", ["Yes, he is.", "Yes, she is.", "No, he isn’t."], "tired");
  mc("6", "Is she hot?", "No, she isn’t.", ["Yes, she is.", "No, she isn’t.", "No, she aren’t."], "cold");
  mc("6", "Is he sad? No, he isn’t. He’s ___.", "nervous", ["sad", "happy", "nervous"], "nervous");
  mc("6", "___ she thirsty?", "Is", ["Is", "Are", "Am"], "thirsty");
  mc("6", "___ scared. (a boy)", "He’s", ["She’s", "He’s", "They’re"], "scared");
  mc("6", "___ happy. (a girl)", "She’s", ["He’s", "We’re", "She’s"], "happy");
  mc("6", "She is = ___", "She’s", ["She’s", "Shes’", "She’re"]);
  mc("6", "You are = ___", "You’re", ["You’s", "You’re", "Your’e"]);
  tf("6", "She’s cold.", true, "cold"); tf("6", "He’s happy.", false, "scared"); tf("6", "“I’m” means “I am”.", true); tf("6", "“He’s” means “He are”.", false);
  blank("6", "Write the long form: They’re = They _____", "are", null, "twins-happy");
  blank("6", "Is he angry? No, he _____.", "isn’t", ["isn't", "isn’t", "is not"], "tired");
  sc("6", "Is she sad?"); sc("6", "No, he isn’t.");
  /* 7 */
  [["frac-whole", "a whole", "a half", "a third"], ["frac-half", "a half", "a quarter", "a whole"], ["frac-third", "a third", "a half", "a quarter"], ["frac-quarter", "a quarter", "a third", "a half"], ["frac-three", "three quarters", "a quarter", "a half"]]
    .forEach(([pic, a, b, c], i) => mc("7", "How much is there?", a, [[a, b, c], [b, a, c], [c, b, a]][i % 3], pic));
  mc("7", "How many halves are in a whole?", "two", ["two", "three", "four"], "shape-circle-2");
  mc("7", "How many quarters are in a whole?", "four", ["two", "three", "four"], "shape-circle-4");
  mc("7", "Three equal parts. Each part is ___.", "a third", ["a half", "a third", "a quarter"], "shape-rectangle-3");
  mc("7", "One cake, four children. Cut it into ___.", "quarters", ["halves", "thirds", "quarters"], "shape-square-4");
  tf("7", "This circle is in two halves.", true, "shape-circle-2"); tf("7", "This square is in thirds.", false, "shape-square-4"); tf("7", "This rectangle is in thirds.", true, "shape-rectangle-3"); tf("7", "A quarter is bigger than a half.", false);
  blank("7", "two equal parts = two h _ _ _ _ s", "halves", null, "shape-square-2");
  blank("7", "four equal parts = four q _ _ _ _ _ _ s", "quarters", null, "shape-circle-4");
  sc("7", "Each part is a half."); sc("7", "Cut the cake into quarters.");

  /* ---------- the big review: build the campfire ---------- */
  const item = (word, vi, pic) => ({ word, vi, image: img(pic || word) });
  const items = [item("hot", "nóng"), item("cold", "lạnh"), item("hungry", "đói"), item("thirsty", "khát"), item("happy", "vui"), item("sad", "buồn"),
    item("tired", "mệt"), item("angry", "tức giận"), item("scared", "sợ"), item("brave", "dũng cảm"), item("nervous", "hồi hộp"), item("chair", "cái ghế")];

  const colors = {
    deep: "#75297a", accent1: "#ffb83d", accent2: "#2f6b4f", accent3: "#e6c3e8", accent4: "#6e4526",
    paper: "#f7f0e0", ink: "#2a1a2e",
  };

  window.PEA_UNIT = {
    meta: { id: "ff2-unit2-happy-camp", title: "Happy Camp", titleWords: ["Happy", "Camp"], course: "Family and Friends 2, Unit 2" },
    design: {
      concept: "a single camping day in a pine forest, sunrise to campfire night, looking after four-year-old twins whose feelings change with the heat, hunger and the dark",
      navigation: "a campground of seven small ridge tents pitched side by side; finishing a tent’s vocabulary ties back its flaps and raises a pennant; campfire, quiz and games stand at the end of the row",
      signature: "help the twins: see how they feel, pick the thing that helps (water, blanket, torch…) and hear They’re happy now; word pictures sit in split-log frames; the big review builds a campfire one log per right answer",
      fonts: ["Tilt Warp", "Andika"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["ridge tents", "split-log frames", "pine trees", "pennant flags", "a campfire"],
    },
    theme: { colors },
    hero: {
      image: img("hero"), alt: "Mia and Ben set up a tent with the little twins in a sunny pine-forest campsite",
      line: "Help the twins feel happy at camp!", lineVi: "Giúp hai bé sinh đôi vui vẻ ở trại nhé!",
      start: "Unzip the tent", focus: "60% 50%",
    },
    guide: { name: "Mia", image: img("mia-guide"), alt: "Mia, a girl with a red bandana, waving", hello: "Hi! I’m Mia. I’m happy you’re here!", helloVi: "Chào! Mình là Mia. Mình vui vì bạn đến!" },
    /* the helping game: how do they feel, and what helps? */
    help: {
      things: [["fan", "a fan", "cái quạt"], ["blanket", "a blanket", "cái chăn"], ["watermelon", "watermelon", "dưa hấu"], ["water", "water", "nước"], ["teddy", "a teddy bear", "gấu bông"], ["torch", "a torch", "đèn pin"], ["sleeping-bag", "a sleeping bag", "túi ngủ"]],
      rounds: [
        { lesson: "1", image: img("twins-hot"), line: "They’re hot.", vi: "Hai bé nóng.", thing: "fan", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
        { lesson: "1", image: img("twins-cold"), line: "They’re cold.", vi: "Hai bé lạnh.", thing: "blanket", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
        { lesson: "1", image: img("twins-hungry"), line: "They’re hungry.", vi: "Hai bé đói.", thing: "watermelon", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
        { lesson: "1", image: img("twins-thirsty"), line: "They’re thirsty.", vi: "Hai bé khát.", thing: "water", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
        { lesson: "1", image: img("twins-sad"), line: "They’re sad.", vi: "Hai bé buồn.", thing: "teddy", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
        { lesson: "3", image: img("twins-scared"), line: "They’re scared.", vi: "Hai bé sợ.", thing: "torch", after: "They’re brave now.", afterVi: "Giờ hai bé dũng cảm rồi." },
        { lesson: "3", image: img("twins-tired"), line: "They’re tired.", vi: "Hai bé mệt.", thing: "sleeping-bag", after: "They’re happy now.", afterVi: "Giờ hai bé vui rồi." },
      ],
    },
    lessons,
    final: {
      intro: "Every right answer puts one log on the campfire.", introVi: "Mỗi câu đúng thêm một khúc củi vào lửa trại.",
      stop: img("cover-big"),
      summary: [
        { lesson: "How do you feel?", lessonVi: "Bạn thấy thế nào?", cue: "Are you thirsty?", cueVi: "Bạn khát à?", reply: "Yes, I am.", replyVi: "Ừ.", key: "I’m, he’s, she’s", keyVi: "Một người" },
        { lesson: "We’re and they’re", lessonVi: "Chúng mình và các bạn ấy", cue: "Are they hot?", cueVi: "Các bạn ấy nóng à?", reply: "No, they aren’t.", replyVi: "Không.", key: "We’re, they’re", keyVi: "Hai người trở lên" },
        { lesson: "The feelings song", lessonVi: "Bài hát cảm xúc", cue: "Are you scared?", cueVi: "Bạn sợ à?", reply: "No, I’m brave!", replyVi: "Không, mình dũng cảm!", key: "If you’re …, …!", keyVi: "Nếu bạn …" },
        { lesson: "ch, sh, th", lessonVi: "Ba âm", cue: "Where’s the fish?", cueVi: "Con cá ở đâu?", reply: "It’s in the bath.", replyVi: "Trong bồn tắm.", key: "ch, sh, th", keyVi: "Hai chữ, một âm" },
        { lesson: "My feelings", lessonVi: "Cảm xúc của mình", cue: "What do you do when you’re happy?", cueVi: "Khi vui bạn làm gì?", reply: "I smile and play.", replyVi: "Mình cười và chơi.", key: "When I’m …, I …", keyVi: "Khi mình …" },
        { lesson: "Is he sad?", lessonVi: "Bạn ấy buồn à?", cue: "Is he sad?", cueVi: "Bạn ấy buồn à?", reply: "No, he isn’t. He’s nervous.", replyVi: "Không. Bạn ấy hồi hộp.", key: "Is he / she …?", keyVi: "Hỏi một người" },
        { lesson: "Halves and quarters", lessonVi: "Chia nửa, chia tư", cue: "How many quarters in a whole?", cueVi: "Một cái nguyên có mấy phần tư?", reply: "Four.", replyVi: "Bốn.", key: "half, third, quarter", keyVi: "Nửa, ba, tư" },
      ],
      stories: [{ title: "Happy now!", titleVi: "Giờ thì vui rồi!", right: ["Ben"], lines: [
        ["Mia", "Are they hungry?", "Hai bé đói à?"], ["Ben", "No, they aren’t. They’re tired.", "Không. Hai bé mệt."], ["Mia", "Good night, twins!", "Chúc hai em ngủ ngon!"], ["Ben", "We’re happy at camp.", "Bọn mình vui ở trại."]] }],
    },
    collect: {
      lock: "campfire", items,
      board: "{n} of {total} logs", boardVi: "{n} trên {total} khúc củi",
      got: "A log for the fire: {word}!", gotVi: "Thêm một khúc củi: {vi}!",
      all: "The campfire is ready. We’re all happy!", allVi: "Lửa trại cháy rồi. Ai cũng vui!",
      some: "Keep adding logs.", someVi: "Thêm củi nữa nào.",
      again: "Build it again", againVi: "Xếp lại",
      how: "Answer right to add a log.", howVi: "Trả lời đúng để thêm một khúc củi.",
      finish: "Light the fire", cheerAll: "Hooray!", cheerSome: "Good work!",
    },
    questions,
  };
})();
