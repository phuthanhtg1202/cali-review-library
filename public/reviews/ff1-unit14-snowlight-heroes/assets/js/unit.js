/* Snowlight Heroes, Family and Friends 1 (Cali Book 1) Unit 14 “Action Boy can run!” (Student Book pages 112–117).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/comic.js.
   The pictures under assets/img/ start as blank placeholders: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the panel colour) */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3c1642", accent1: "#ffd23f", accent2: "#ef476f", accent3: "#b5f2ff", accent4: "#0f7db0", paper: "#f4f9ff", ink: "#0e1a2e" };

  const story = {
    title: "Action Boy can run!", titleVi: "Action Boy chạy được!", right: ["Dad", "Tim", "Rosy"],
    panels: [
      { image: img("story-1"), alt: "Billy shows his Action Boy toy to Dad on the sofa; the toy is running", lines: [
        ["Billy", "Look at my toy. His name’s Action Boy.", "Bố nhìn đồ chơi của con này. Tên bạn ấy là Action Boy."],
        ["Dad", "Hello. Nice to meet you.", "Chào cháu. Rất vui được gặp cháu."],
        ["Billy", "Look! He can run.", "Bố nhìn kìa! Bạn ấy chạy được."]] },
      { image: img("story-2"), alt: "In the garden Action Boy flies past Tim, who is kicking a soccer ball", lines: [
        ["Billy", "Look, Tim. Action Boy can fly.", "Anh Tim nhìn kìa. Action Boy bay được."],
        ["Tim", "Great! Can he play soccer?", "Tuyệt! Bạn ấy chơi bóng đá được không?"],
        ["Billy", "Yes, he can.", "Có, bạn ấy chơi được."]] },
      { image: img("story-3"), alt: "In the kitchen Billy makes Action Boy walk across the table while Rosy draws", lines: [
        ["Billy", "Look, Rosy. Action Boy can walk. He can run and he can fly.", "Chị Rosy nhìn này. Action Boy đi bộ được. Bạn ấy chạy được và bay được."],
        ["Rosy", "You are smart, Action Boy!", "Action Boy giỏi quá!"]] },
      { image: img("story-4"), alt: "Rosy asks Action Boy a question and Billy laughs", lines: [
        ["Rosy", "How old are you, Action Boy?", "Action Boy ơi, bạn mấy tuổi?"],
        ["Billy", "He can’t talk, Rosy! He’s a toy.", "Bạn ấy không nói được đâu chị Rosy! Bạn ấy là đồ chơi mà."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 112) ---------- */
    {
      id: "1", title: "Action words", titleVi: "Từ chỉ hành động", sub: "Billy’s toy, Action Boy, can run and fly!", subVi: "Đồ chơi của Billy, Action Boy, chạy và bay được!",
      stop: img("run"), page: 112, cols: 3,
      words: [
        w("run", "chạy", "run", "Look! He can run.", "Nhìn kìa! Bạn ấy chạy được.", { tag: "red" }),
        w("fly", "bay", "fly", "Action Boy can fly.", "Action Boy bay được.", { tag: "blue" }),
        w("walk", "đi bộ", "walk", "Action Boy can walk.", "Action Boy đi bộ được.", { tag: "yellow" }),
        w("talk", "nói chuyện", "talk", "He can’t talk. He’s a toy.", "Bạn ấy không nói được. Bạn ấy là đồ chơi.", { tag: "red" }),
        w("swim", "bơi", "swim", "I can swim.", "Mình bơi được.", { tag: "blue" }),
        w("climb", "leo, trèo", "climb", "I can climb.", "Mình leo được.", { tag: "yellow" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Meet · Làm quen", title: "Say hello to a new friend", titleVi: "Chào một người bạn mới", formula: "His name’s + name. → Nice to meet you.",
          arrows: [["Action Boy", "His name’s Action Boy.", "Giới thiệu bạn nam → His name’s.", "Name a boy: His name’s …", "change"], ["Hello.", "Hello. Nice to meet you.", "Gặp bạn mới → Nice to meet you.", "Meet someone new: Nice to meet you.", "change"]],
          en: "Tell people a name, then say hello.", vi: "Giới thiệu tên, rồi chào hỏi.", image: img("story-1"),
          examples: [["Look at my toy. His name’s Action Boy.", "Nhìn đồ chơi của mình này. Tên bạn ấy là Action Boy."], ["Hello. Nice to meet you.", "Xin chào. Rất vui được gặp bạn."]] },
        { step: "Step 2 · Show · Khoe", title: "Show what he can do", titleVi: "Khoe bạn ấy làm được gì", formula: "Look! + He can + action.",
          arrows: [["run", "He can run.", "Làm được → can + hành động.", "Able to: can + action.", "change"], ["He can run. He can fly.", "He can run and he can fly.", "Nối hai câu bằng and.", "Join two sentences with and.", "change"]],
          en: "Say Look! then what he can do.", vi: "Nói Look! rồi nói bạn ấy làm được gì.", image: img("story-3"),
          examples: [["Look! He can run.", "Nhìn kìa! Bạn ấy chạy được."], ["He can run and he can fly.", "Bạn ấy chạy được và bay được."]] },
        { step: "Step 3 · Praise · Khen", title: "Say something nice", titleVi: "Nói lời khen", formula: "You are + smart!",
          arrows: [["smart", "You are smart!", "Khen ai đó → You are + tính từ.", "Praise someone: You are + word.", "change"]],
          en: "Tell a friend they are smart.", vi: "Khen bạn giỏi.", image: img("smart"),
          examples: [["You are smart, Action Boy!", "Action Boy giỏi quá!"], ["Great!", "Tuyệt!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Meet Action Boy", build: [["[plain:Look at my toy].", "nhìn đồ chơi của mình"], ["[who:His name] [be:’s] [key:Action Boy].", "tên bạn ấy là Action Boy"]], vi: "Nhìn đồ chơi của mình. Tên bạn ấy là Action Boy." },
        { step: 1, image: img("story-1"), top: "Say hello", line: "[plain:Hello]. [key:Nice to meet you].", vi: "Xin chào. Rất vui được gặp bạn." },
        { step: 2, image: img("run"), top: "Look!", build: [["[plain:Look]!", "nhìn kìa"], ["[who:He] [be:can]", "bạn ấy có thể"], ["[key:run].", "chạy"]], vi: "Nhìn kìa! Bạn ấy chạy được." },
        { step: 2, images: [img("run"), img("fly")], top: "Two things", line: "[who:He] [be:can] [key:run] [plain:and] [who:he] [be:can] [key:fly].", vi: "Bạn ấy chạy được và bay được." },
        { step: 3, image: img("smart"), top: "Well done!", line: "[who:You] [be:are] [key:smart]!", vi: "Bạn giỏi quá!" },
        { step: 2, image: img("walk"), ask: { q: "[plain:Look]! [ask:What] [be:can] [who:he] [key:do]?", a: "[who:He] [be:can] [key:walk]." }, vi: "Nhìn kìa! Bạn ấy làm được gì?", aVi: "Bạn ấy đi bộ được." },
      ] },
      story,
      oops: { wrong: "He can runs.", right: "He can run.", tip: "After can, the action word stays the same.", tipVi: "Sau can, động từ giữ nguyên, không thêm s." },
    },

    /* ---------- Lesson 2 · Grammar (page 113) ---------- */
    {
      id: "2", title: "Can he fly?", titleVi: "Bạn ấy bay được không?", sub: "can, can’t, and asking with Can …?", subVi: "can, can’t và câu hỏi Can …?",
      stop: img("learn-fly"), page: 113, cols: 4,
      words: [
        w("toy", "đồ chơi", "toy", "He’s a toy.", "Bạn ấy là đồ chơi.", { tag: "blue", zoom: [50, 40, 2] }),
        w("doll", "búp bê", "doll", "This doll can’t talk.", "Con búp bê này không nói được.", { tag: "red", zoom: [50, 38, 2.2] }),
        w("play soccer", "chơi bóng đá", "play-soccer", "Can he play soccer? Yes, he can.", "Bạn ấy chơi bóng đá được không? Có.", { tag: "yellow", zoom: [50, 72, 2.2] }),
        w("smart", "giỏi, thông minh", "smart", "You are smart, Action Boy!", "Action Boy giỏi quá!", { tag: "blue", zoom: [45, 45, 1.8] }),
      ],
      grammar: { title: "can and can’t", titleVi: "can và can’t", steps: [
        { step: "Step 1 · can · làm được", title: "He can fly.", titleVi: "Bạn ấy bay được.", formula: "He / She + can + action.",
          arrows: [["fly", "He can fly.", "Làm được → can + hành động.", "Able to do it: can + action.", "change"], ["He can flies.", "He can fly.", "Sau can, động từ giữ nguyên.", "After can, the action stays the same.", "fix"]],
          en: "can = you are able to do it.", vi: "can = làm được việc đó.", image: img("learn-fly"),
          examples: [["He can fly.", "Bạn ấy bay được."], ["She can run.", "Bạn ấy chạy được."]] },
        { step: "Step 2 · can’t · không làm được", title: "He can’t talk.", titleVi: "Bạn ấy không nói được.", formula: "He / She + can’t + action.",
          arrows: [["can", "can’t", "Không làm được → can’t.", "Not able to: can’t.", "change"], ["can’t", "cannot", "can’t là dạng viết ngắn của cannot.", "can’t is short for cannot.", "change"], ["He don’t can talk.", "He can’t talk.", "Phủ định của can là can’t.", "Say can’t, not don’t can.", "fix"]],
          en: "can’t = you are not able to do it.", vi: "can’t = không làm được.", image: img("learn-talk"),
          examples: [["He can’t talk.", "Bạn ấy không nói được."], ["This doll can’t talk.", "Con búp bê này không nói được."]] },
        { step: "Step 3 · Can …? · Hỏi", title: "Can he play soccer?", titleVi: "Bạn ấy chơi bóng đá được không?", formula: "Can + he / she + action? → Yes, he can. / No, he can’t.",
          arrows: [["He can play soccer.", "Can he play soccer?", "Đưa can lên đầu câu để hỏi.", "Put can first to ask.", "change"], ["Yes", "Yes, he can.", "Đúng → Yes, he can.", "Yes: Yes, he can.", "change"], ["No", "No, he can’t.", "Không → No, he can’t.", "No: No, he can’t.", "change"]],
          en: "Put can first to ask. Answer with can or can’t.", vi: "Đưa can lên đầu để hỏi. Trả lời bằng can hoặc can’t.", images: [img("learn-soccer"), img("learn-ask")],
          examples: [["Can he play soccer? Yes, he can.", "Bạn ấy chơi bóng đá được không? Có."], ["Can he talk? No, he can’t.", "Bạn ấy nói được không? Không."]] },
      ], slides: [
        { step: 1, image: img("learn-fly"), top: "can", build: [["[who:He]", "bạn ấy"], ["[be:can]", "có thể"], ["[key:fly].", "bay"]], vi: "Bạn ấy bay được." },
        { step: 1, bad: "He can flies.", line: "[who:He] [be:can] [key:fly].", vi: "Sau can không thêm s." },
        { step: 2, image: img("learn-talk"), top: "can’t", build: [["[who:He]", "bạn ấy"], ["[be:can’t]", "không thể"], ["[key:talk].", "nói chuyện"]], vi: "Bạn ấy không nói được." },
        { step: 2, pair: ["can’t", "cannot"], vi: "can’t là cách viết ngắn của cannot.", say: "can’t. cannot." },
        { step: 3, image: img("learn-soccer"), top: "Ask", build: [["[be:Can]", "có thể"], ["[who:he]", "bạn ấy"], ["[key:play soccer]?", "chơi bóng đá"]], vi: "Bạn ấy chơi bóng đá được không?" },
        { step: 3, image: img("learn-soccer"), top: "Yes", line: "[plain:Yes], [who:he] [be:can].", vi: "Có, bạn ấy chơi được." },
        { step: 3, image: img("learn-ask"), top: "No", line: "[be:Can] [who:he] [key:talk]?", line2: "[plain:No], [who:he] [be:can’t].", vi: "Bạn ấy nói được không? Không." },
        { step: 3, image: img("doll-swim"), ask: { q: "[be:Can] [who:she] [key:swim]?", a: "[plain:Yes], [who:she] [be:can]." }, vi: "Búp bê bơi được không?", aVi: "Có, bạn ấy bơi được." },
        { step: 3, image: img("doll-fly"), ask: { q: "[be:Can] [who:she] [key:fly]?", a: "[plain:No], [who:she] [be:can’t]." }, vi: "Búp bê bay được không?", aVi: "Không, bạn ấy không bay được." },
      ] },
      builder: {
        how: "Pick what the doll does, then tap a coloured block to hear it.", howVi: "Chọn việc búp bê làm, rồi chạm vào khối màu để nghe.",
        pickers: [{ label: "Pick an action", labelVi: "Chọn một hành động", options: [
          { label: "talk", image: img("doll-talk") }, { label: "run", image: img("doll-run") }, { label: "climb", image: img("doll-climb") },
          { label: "walk", image: img("doll-walk") }, { label: "swim", image: img("doll-swim") }, { label: "fly", image: img("doll-fly") }] }],
        rows: [
          { pick: [0], q: "[be:Can] [who:she] [key:talk]?", a: "[plain:No], [who:she] [be:can’t].", qVi: "Búp bê nói được không?", aVi: "Không, bạn ấy không nói được.", tag: "✗" },
          { pick: [1], q: "[be:Can] [who:she] [key:run]?", a: "[plain:Yes], [who:she] [be:can].", qVi: "Búp bê chạy được không?", aVi: "Có, bạn ấy chạy được.", tag: "✓" },
          { pick: [2], q: "[be:Can] [who:she] [key:climb]?", a: "[plain:No], [who:she] [be:can’t].", qVi: "Búp bê leo được không?", aVi: "Không, bạn ấy không leo được.", tag: "✗" },
          { pick: [3], q: "[be:Can] [who:she] [key:walk]?", a: "[plain:Yes], [who:she] [be:can].", qVi: "Búp bê đi bộ được không?", aVi: "Có, bạn ấy đi bộ được.", tag: "✓" },
          { pick: [4], q: "[be:Can] [who:she] [key:swim]?", a: "[plain:Yes], [who:she] [be:can].", qVi: "Búp bê bơi được không?", aVi: "Có, bạn ấy bơi được.", tag: "✓" },
          { pick: [5], q: "[be:Can] [who:she] [key:fly]?", a: "[plain:No], [who:she] [be:can’t].", qVi: "Búp bê bay được không?", aVi: "Không, bạn ấy không bay được.", tag: "✗" },
        ],
        legend: [["be", "can / can’t"], ["who", "he / she"], ["key", "the action"], ["plain", "yes / no"]],
      },
      oops: { wrong: "He don’t can talk.", right: "He can’t talk.", tip: "The opposite of can is can’t (cannot).", tipVi: "Phủ định của can là can’t (cannot)." },
    },

    /* ---------- Lesson 3 · Song (page 114) ---------- */
    {
      id: "3", title: "I can do anything!", titleVi: "Mình làm được mọi thứ!", sub: "More action words and a song", subVi: "Thêm từ chỉ hành động và một bài hát",
      stop: img("song"), page: 114, cols: 4,
      words: [
        w("write", "viết", "write", "I can write my alphabet.", "Mình viết được bảng chữ cái.", { tag: "blue" }),
        w("draw", "vẽ", "draw", "I can draw an elephant.", "Mình vẽ được con voi.", { tag: "red" }),
        w("sing", "hát", "sing", "I can sing this song to you.", "Mình hát được bài này cho bạn nghe.", { tag: "yellow" }),
        w("cook", "nấu ăn", "cook", "I can cook.", "Mình nấu ăn được.", { tag: "red" }),
      ],
      grammar: { title: "I can …", titleVi: "Mình có thể …", steps: [
        { step: "Step 1 · I can · Mình làm được", title: "Say what you can do", titleVi: "Nói điều mình làm được", formula: "I + can + action + thing.",
          arrows: [["write", "I can write.", "Nói về mình → I can + hành động.", "About you: I can + action.", "change"], ["I can write.", "I can write my alphabet.", "Thêm đồ vật sau hành động.", "Add the thing after the action.", "change"]],
          en: "I can + the action, then the thing.", vi: "I can + hành động, rồi đến đồ vật.", image: img("write"),
          examples: [["I can write my alphabet.", "Mình viết được bảng chữ cái."], ["I can draw an elephant.", "Mình vẽ được con voi."]] },
        { step: "Step 2 · if I try · nếu mình cố", title: "Try and you can!", titleVi: "Cố gắng là làm được!", formula: "I can do anything, + if I try.",
          arrows: [["I can do anything.", "I can do anything, if I try.", "Thêm if I try = nếu mình cố gắng.", "Add if I try.", "change"]],
          en: "Try hard and you can do it.", vi: "Cố gắng thì sẽ làm được.", image: img("song"),
          examples: [["I can do anything, if I try.", "Mình làm được mọi thứ, nếu mình cố gắng."]] },
      ], slides: [
        { step: 1, image: img("write"), top: "I can", build: [["[who:I]", "mình"], ["[be:can]", "có thể"], ["[key:write]", "viết"], ["[plain:my alphabet].", "bảng chữ cái của mình"]], vi: "Mình viết được bảng chữ cái." },
        { step: 1, image: img("draw"), top: "Draw", line: "[who:I] [be:can] [key:draw] [plain:an elephant].", vi: "Mình vẽ được con voi." },
        { step: 1, image: img("cook"), top: "Cook", line: "[who:I] [be:can] [key:cook].", vi: "Mình nấu ăn được." },
        { step: 2, image: img("song"), top: "Try!", build: [["[who:I] [be:can] [key:do anything],", "mình làm được mọi thứ"], ["[plain:if I try].", "nếu mình cố gắng"]], vi: "Mình làm được mọi thứ, nếu mình cố gắng." },
        { step: 1, image: img("sing"), ask: { q: "[ask:What] [be:can] [who:you] [key:do]?", a: "[who:I] [be:can] [key:sing]." }, vi: "Em làm được gì?", aVi: "Mình hát được." },
      ] },
      song: {
        title: "I can do anything!", titleVi: "Mình làm được mọi thứ!", source: "Student Book page 114, track 159",
        lines: [
          { line: "I can ___ my alphabet, from A to Z.", answer: "write", image: img("write") },
          { line: "I can ___ an elephant, with two big ears.", answer: "draw", image: img("draw") },
          { line: "I can ___ this song to you, and make you smile.", answer: "sing", image: img("sing") },
          { line: "I can do anything, if I ___.", answer: "try", image: img("song") },
        ],
      },
      oops: { wrong: "I can to draw.", right: "I can draw.", tip: "No to after can.", tipVi: "Sau can không dùng to." },
    },

    /* ---------- Lesson 4 · Phonics: short o (page 115) ---------- */
    {
      id: "4", title: "pot, fox, hop", titleVi: "Âm o ngắn", sub: "The o in the middle of the word", subVi: "Chữ o ở giữa từ",
      stop: img("fox"), page: 115, cols: 4,
      words: [
        w("pot", "cái nồi", "pot", "Hop over the pot.", "Nhảy qua cái nồi.", { tag: "red" }),
        w("fox", "con cáo", "fox", "Look at the fox.", "Nhìn con cáo kìa.", { tag: "yellow" }),
        w("hop", "nhảy lò cò", "hop", "Hop into the box.", "Nhảy vào cái hộp.", { tag: "blue" }),
        w("box", "cái hộp", "box", "The fox is in the box.", "Con cáo ở trong hộp.", { tag: "red" }),
      ],
      grammar: { kind: "talk", title: "Sounds and rhymes", titleVi: "Âm và vần", steps: [
        { step: "Step 1 · short o · âm o ngắn", title: "o in the middle", titleVi: "Chữ o ở giữa", formula: "letter + o + letter",
          arrows: [["p _ t", "pot", "Chữ o ở giữa đọc là o ngắn.", "o in the middle makes a short o.", "change"], ["f _ x", "fox", "Ghép âm: f - o - x.", "Blend: f - o - x.", "change"]],
          en: "Say each sound, then blend them.", vi: "Đọc từng âm rồi ghép lại.", images: [img("pot"), img("fox"), img("hop")],
          examples: [["pot, fox, hop, box", "cái nồi, con cáo, nhảy, cái hộp"]] },
        { step: "Step 2 · rhyme · vần", title: "Words that rhyme", titleVi: "Những từ cùng vần", formula: "same ending → rhyme",
          arrows: [["box", "fox", "Cùng đuôi -ox → cùng vần.", "Same ending -ox: they rhyme.", "change"], ["bed", "red", "Cùng đuôi -ed.", "Same ending -ed.", "change"], ["van", "man", "Cùng đuôi -an.", "Same ending -an.", "change"]],
          en: "Rhyming words end with the same sound.", vi: "Các từ cùng vần có phần cuối giống nhau.", images: [img("box"), img("fox")],
          examples: [["box, fox", "cái hộp, con cáo"], ["fig, big", "quả sung, to"]] },
      ], slides: [
        { step: 1, image: img("pot"), top: "p - o - t", line: "[plain:p] [key:o] [plain:t]", vi: "Ghép âm: p - o - t → pot.", say: "p. o. t. pot." },
        { step: 1, image: img("fox"), top: "f - o - x", line: "[plain:f] [key:o] [plain:x]", vi: "Ghép âm: f - o - x → fox.", say: "f. o. x. fox." },
        { step: 1, image: img("hop"), top: "h - o - p", line: "[plain:h] [key:o] [plain:p]", vi: "Ghép âm: h - o - p → hop.", say: "h. o. p. hop." },
        { step: 2, images: [img("box"), img("fox")], top: "They rhyme", pair: ["box", "fox"], vi: "box và fox cùng vần -ox.", say: "box. fox." },
        { step: 2, images: [img("bed"), img("red")], top: "They rhyme", pair: ["bed", "red"], vi: "bed và red cùng vần -ed.", say: "bed. red." },
        { step: 2, image: img("chant"), top: "The chant", build: [["[plain:Look at the] [key:fox].", "nhìn con cáo kìa"], ["[key:Hop]", "nhảy"], ["[plain:over the] [key:pot].", "qua cái nồi"]], vi: "Nhìn con cáo kìa. Nhảy qua cái nồi." },
        { step: 2, image: img("van"), ask: { q: "[key:van] [plain:rhymes with] …", a: "[key:man]" }, vi: "van cùng vần với từ nào?", aVi: "man (người đàn ông)." },
      ] },
      reading: {
        title: "The fox chant", titleVi: "Bài vè con cáo", source: "Student Book page 115, track 161",
        how: "Tap a line to hear it. Find the o in the middle of the words.", howVi: "Chạm vào từng dòng để nghe. Tìm chữ o ở giữa các từ.",
        images: [img("chant"), img("box")],
        paras: [
          ["Look at the fox. Hop over the pot.", "Nhìn con cáo kìa. Nhảy qua cái nồi."],
          ["Look at the fox. Hop into the box.", "Nhìn con cáo kìa. Nhảy vào cái hộp."],
        ],
      },
      quiz: [{
        title: "Match the words that rhyme", titleVi: "Nối các từ cùng vần",
        items: [["bed rhymes with …", "red", img("bed")], ["van rhymes with …", "man", img("van")], ["box rhymes with …", "fox", img("box")], ["fig rhymes with …", "big", img("fig")]],
      }],
      oops: { right: "pot · fox · hop · box", rightVi: "o ở giữa từ đọc là o ngắn", tip: "o in the middle of a short word says o, like in fox.", tipVi: "Chữ o ở giữa một từ ngắn đọc là o ngắn, như trong fox." },
    },

    /* ---------- Lesson 5 · Reading (page 116) ---------- */
    {
      id: "5", title: "Beautiful animals", titleVi: "Những con vật đẹp", sub: "Read about a tiger and a parrot", subVi: "Đọc về con hổ và con vẹt",
      stop: img("tiger"), page: 116, cols: 4,
      words: [
        w("tiger", "con hổ", "tiger", "It is a tiger.", "Đó là con hổ.", { tag: "yellow" }),
        w("parrot", "con vẹt", "parrot", "It is a parrot.", "Đó là con vẹt.", { tag: "red" }),
        w("stripes", "sọc vằn", "stripes", "It has orange and black stripes.", "Nó có sọc màu cam và đen.", { tag: "yellow" }),
        w("jump", "nhảy", "jump", "It can jump.", "Nó nhảy được.", { tag: "blue" }),
        w("meat", "thịt", "meat", "This animal likes meat.", "Con vật này thích ăn thịt.", { tag: "red" }),
        w("fruit and nuts", "trái cây và các loại hạt", "fruit-nuts", "This animal likes fruit and nuts.", "Con vật này thích trái cây và các loại hạt.", { tag: "yellow" }),
        w("pet", "thú cưng", "pet", "It can be a pet in a house.", "Nó có thể là thú cưng trong nhà.", { tag: "blue" }),
      ],
      grammar: { title: "Describe an animal", titleVi: "Tả một con vật", steps: [
        { step: "Step 1 · It can · Nó làm được", title: "What can it do?", titleVi: "Nó làm được gì?", formula: "It + can / can’t + action.",
          arrows: [["swim", "It can swim.", "Con vật → dùng It.", "An animal: It.", "change"], ["read, write", "It can’t read or write.", "Hai việc không làm được → can’t … or …", "Two things it can’t do: can’t … or …", "change"]],
          en: "Use It for an animal.", vi: "Dùng It để nói về con vật.", image: img("parrot"),
          examples: [["It can fly and it can sing.", "Nó bay được và hót được."], ["It can’t read or write.", "Nó không đọc hay viết được."]] },
        { step: "Step 2 · It has / It is · Nó có / Nó là", title: "What does it look like?", titleVi: "Nó trông thế nào?", formula: "It has + body parts. · It is + colors.",
          arrows: [["stripes", "It has stripes.", "Bộ phận cơ thể → It has.", "Body parts: It has.", "change"], ["blue, green", "It is blue and green.", "Màu sắc → It is.", "Colors: It is.", "change"], ["It have stripes.", "It has stripes.", "It đi với has.", "It goes with has.", "fix"]],
          en: "has for parts, is for colors.", vi: "has cho bộ phận, is cho màu sắc.", image: img("stripes"),
          examples: [["It has orange and black stripes.", "Nó có sọc màu cam và đen."], ["It is blue, green, red, and yellow.", "Nó màu xanh dương, xanh lá, đỏ và vàng."]] },
        { step: "Step 3 · What is it? · Nó là con gì?", title: "Guess the animal", titleVi: "Đoán con vật", formula: "What is it? → It is + a + animal.",
          arrows: [["tiger", "It is a tiger.", "Một con vật → a + tên con vật.", "One animal: a + animal.", "change"], ["It is tiger.", "It is a tiger.", "Nhớ có a.", "Don’t forget a.", "fix"]],
          en: "Answer with It is a …", vi: "Trả lời bằng It is a …", image: img("tiger"),
          examples: [["What is it? It is a tiger.", "Nó là con gì? Đó là con hổ."], ["What is it? It is a parrot.", "Nó là con gì? Đó là con vẹt."]] },
      ], slides: [
        { step: 1, image: img("tiger"), top: "It can", build: [["[who:It]", "nó"], ["[be:can]", "có thể"], ["[key:swim].", "bơi"]], vi: "Nó bơi được." },
        { step: 1, image: img("parrot"), top: "It can’t", line: "[who:It] [be:can’t] [key:read] [plain:or] [key:write].", vi: "Nó không đọc hay viết được." },
        { step: 2, image: img("stripes"), top: "It has", build: [["[who:It] [be:has]", "nó có"], ["[key:orange and black stripes].", "sọc màu cam và đen"]], vi: "Nó có sọc màu cam và đen." },
        { step: 2, bad: "It have stripes.", line: "[who:It] [be:has] [key:stripes].", vi: "It đi với has." },
        { step: 2, image: img("parrot"), top: "It is", line: "[who:It] [be:is] [key:blue, green, red, and yellow].", vi: "Nó màu xanh dương, xanh lá, đỏ và vàng." },
        { step: 3, image: img("tiger"), top: "What is it?", line: "[ask:What] [be:is] [who:it]?", line2: "[who:It] [be:is] [key:a tiger].", vi: "Nó là con gì? Đó là con hổ." },
        { step: 3, image: img("parrot"), ask: { q: "[plain:It can talk]! [ask:What] [be:is] [who:it]?", a: "[who:It] [be:is] [key:a parrot]." }, vi: "Nó nói được! Nó là con gì?", aVi: "Đó là con vẹt." },
      ] },
      builder: {
        how: "Pick an animal and an action, then tap a coloured block to hear it.", howVi: "Chọn một con vật và một hành động, rồi chạm vào khối màu để nghe.",
        pickers: [
          { label: "Pick an animal", labelVi: "Chọn con vật", options: [{ label: "the tiger", image: img("tiger") }, { label: "the parrot", image: img("parrot") }] },
          { label: "Pick an action", labelVi: "Chọn hành động", options: [{ label: "fly" }, { label: "talk" }, { label: "sing" }] },
        ],
        rows: [
          { pick: [0, 0], q: "[be:Can] [who:the tiger] [key:fly]?", a: "[plain:No], [who:it] [be:can’t].", qVi: "Con hổ bay được không?", aVi: "Không, nó không bay được.", tag: "✗" },
          { pick: [0, 1], q: "[be:Can] [who:the tiger] [key:talk]?", a: "[plain:No], [who:it] [be:can’t].", qVi: "Con hổ nói được không?", aVi: "Không, nó không nói được.", tag: "✗" },
          { pick: [0, 2], q: "[be:Can] [who:the tiger] [key:sing]?", a: "[plain:No], [who:it] [be:can’t].", qVi: "Con hổ hót được không?", aVi: "Không, nó không hót được.", tag: "✗" },
          { pick: [1, 0], q: "[be:Can] [who:the parrot] [key:fly]?", a: "[plain:Yes], [who:it] [be:can].", qVi: "Con vẹt bay được không?", aVi: "Có, nó bay được.", tag: "✓" },
          { pick: [1, 1], q: "[be:Can] [who:the parrot] [key:talk]?", a: "[plain:Yes], [who:it] [be:can].", qVi: "Con vẹt nói được không?", aVi: "Có, nó nói được.", tag: "✓" },
          { pick: [1, 2], q: "[be:Can] [who:the parrot] [key:sing]?", a: "[plain:Yes], [who:it] [be:can].", qVi: "Con vẹt hót được không?", aVi: "Có, nó hót được.", tag: "✓" },
        ],
        legend: [["be", "can / can’t"], ["who", "the animal / it"], ["key", "the action"], ["plain", "yes / no"]],
      },
      reading: {
        title: "Beautiful Animals", titleVi: "Những con vật đẹp", source: "Student Book page 116, track 162",
        how: "Two animals, two parts. Tap a part to hear it.", howVi: "Hai con vật, hai đoạn. Chạm vào từng đoạn để nghe.",
        images: [img("tiger"), img("parrot")],
        paras: [
          ["This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.",
           "Đây là một con mèo rất to. Nó có sọc màu cam và đen. Nó bơi được. Nó nhảy được. Và nó chạy rất nhanh. Con vật này thích ăn thịt. Em có thể thấy nó ở sở thú. Nó là con gì? Đó là con hổ."],
          ["This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house. What is it? It is a parrot.",
           "Đây là một con chim. Nó màu xanh dương, xanh lá, đỏ và vàng. Nó bay được và hót được. Nó không đọc hay viết được. Nhưng nó nói được! Con vật này thích trái cây và các loại hạt. Nó có thể là thú cưng trong nhà. Nó là con gì? Đó là con vẹt."],
        ],
      },
      chart: {
        title: "Read again and check", titleVi: "Đọc lại và đánh dấu",
        festivals: [["tiger", "con hổ", "tiger"], ["parrot", "con vẹt", "parrot"]],
        rows: [
          ["It can fly.", "Nó bay được.", ["✗", "✓"]],
          ["It can swim.", "Nó bơi được.", ["✓", "—"]],
          ["It’s a big cat.", "Nó là một con mèo to.", ["✓", "✗"]],
          ["It can talk.", "Nó nói được.", ["✗", "✓"]],
          ["It’s a bird.", "Nó là một con chim.", ["✗", "✓"]],
          ["It can sing.", "Nó hót được.", ["—", "✓"]],
        ],
      },
      oops: { wrong: "It is tiger.", right: "It is a tiger.", tip: "One animal: put a before it.", tipVi: "Một con vật: thêm a phía trước." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 117) ---------- */
    {
      id: "6", title: "Guess the animal", titleVi: "Đoán con vật", sub: "Listen, describe and guess; can’t = cannot", subVi: "Nghe, tả và đoán; can’t = cannot",
      stop: img("lion"), page: 117, cols: 3,
      words: [
        w("giraffe", "con hươu cao cổ", "giraffe", "It has a long neck.", "Nó có cái cổ dài.", { tag: "yellow" }),
        w("monkey", "con khỉ", "monkey", "It can climb.", "Nó leo trèo được.", { tag: "blue" }),
        w("snake", "con rắn", "snake", "It is green. It can’t walk.", "Nó màu xanh lá. Nó không đi bộ được.", { tag: "red" }),
        w("duck", "con vịt", "duck", "It is yellow. It can swim.", "Nó màu vàng. Nó bơi được.", { tag: "yellow" }),
        w("lion", "con sư tử", "lion", "It has four legs. It can run.", "Nó có bốn chân. Nó chạy được.", { tag: "red" }),
        w("seal", "con hải cẩu", "seal", "A seal can’t fly.", "Hải cẩu không bay được.", { tag: "blue" }),
      ],
      grammar: { title: "Guess and write", titleVi: "Đoán và viết", steps: [
        { step: "Step 1 · Guess · Đoán", title: "Is it a lion?", titleVi: "Có phải con sư tử không?", formula: "It has … It can … It’s … → Is it + a + animal? → Yes, it is.",
          arrows: [["four legs, run, brown", "It has four legs. It can run. It’s brown and big.", "Tả bằng has, can, is.", "Describe with has, can and is.", "change"], ["lion", "Is it a lion?", "Đoán: đưa Is lên đầu câu.", "Guess: put Is first.", "change"], ["Yes", "Yes, it is.", "Đúng → Yes, it is.", "Right: Yes, it is.", "change"]],
          en: "Describe an animal; your friend guesses.", vi: "Tả một con vật, bạn đoán xem là con gì.", image: img("lion"),
          examples: [["It has four legs. It can run. It’s brown and big.", "Nó có bốn chân. Nó chạy được. Nó màu nâu và to."], ["Is it a lion? Yes, it is.", "Có phải con sư tử không? Đúng rồi."]] },
        { step: "Step 2 · can’t = cannot · viết dài", title: "Long and short", titleVi: "Dạng ngắn và dạng dài", formula: "can’t = cannot",
          arrows: [["It can’t read.", "It cannot read.", "can’t viết dài là cannot.", "The long form of can’t is cannot.", "change"], ["n’t", "not", "Dấu ’ thay cho chữ o bị mất.", "The ’ stands for the missing o.", "change"], ["It can not read.", "It cannot read.", "cannot viết liền một từ.", "cannot is one word.", "fix"]],
          en: "can’t and cannot mean the same.", vi: "can’t và cannot cùng nghĩa.", image: img("seal"),
          examples: [["A seal can’t fly. A seal cannot fly.", "Hải cẩu không bay được."], ["I can’t swim. I cannot swim.", "Mình không bơi được."]] },
      ], slides: [
        { step: 1, image: img("lion"), top: "Describe", build: [["[who:It] [be:has] [key:four legs].", "nó có bốn chân"], ["[who:It] [be:can] [key:run].", "nó chạy được"], ["[who:It] [be:’s] [key:brown and big].", "nó màu nâu và to"]], vi: "Nó có bốn chân. Nó chạy được. Nó màu nâu và to." },
        { step: 1, image: img("lion"), top: "Guess", line: "[be:Is] [who:it] [key:a lion]?", line2: "[plain:Yes], [who:it] [be:is].", vi: "Có phải con sư tử không? Đúng rồi." },
        { step: 2, pair: ["can’t", "cannot"], vi: "can’t = cannot", say: "can’t. cannot." },
        { step: 2, image: img("seal"), top: "Long form", line: "[who:A seal] [be:can’t] [key:fly].", line2: "[who:A seal] [be:cannot] [key:fly].", vi: "Hải cẩu không bay được." },
        { step: 2, bad: "It can not read.", line: "[who:It] [be:cannot] [key:read].", vi: "cannot viết liền một từ." },
        { step: 1, image: img("duck"), ask: { q: "[who:It] [be:can] [key:swim]. [be:Is] [who:it] [plain:a duck]?", a: "[plain:Yes], [who:it] [be:is]." }, vi: "Nó bơi được. Có phải con vịt không?", aVi: "Đúng rồi." },
      ] },
      builder: {
        how: "Pick an animal. Listen to the clue and the guess.", howVi: "Chọn một con vật. Nghe gợi ý và câu đoán.",
        pickers: [{ label: "Pick an animal", labelVi: "Chọn con vật", options: [
          { label: "giraffe", image: img("giraffe") }, { label: "monkey", image: img("monkey") }, { label: "snake", image: img("snake") },
          { label: "duck", image: img("duck") }, { label: "lion", image: img("lion") }] }],
        rows: [
          { pick: [0], q: "[who:It] [be:has] [key:a long neck]. [be:Is] [who:it] [plain:a giraffe]?", a: "[plain:Yes], [who:it] [be:is].", qVi: "Nó có cái cổ dài. Có phải con hươu cao cổ không?", aVi: "Đúng rồi." },
          { pick: [1], q: "[who:It] [be:can] [key:climb]. [be:Is] [who:it] [plain:a monkey]?", a: "[plain:Yes], [who:it] [be:is].", qVi: "Nó leo trèo được. Có phải con khỉ không?", aVi: "Đúng rồi." },
          { pick: [2], q: "[who:It] [be:can’t] [key:walk]. [be:Is] [who:it] [plain:a snake]?", a: "[plain:Yes], [who:it] [be:is].", qVi: "Nó không đi bộ được. Có phải con rắn không?", aVi: "Đúng rồi." },
          { pick: [3], q: "[who:It] [be:can] [key:swim]. [be:Is] [who:it] [plain:a duck]?", a: "[plain:Yes], [who:it] [be:is].", qVi: "Nó bơi được. Có phải con vịt không?", aVi: "Đúng rồi." },
          { pick: [4], q: "[who:It] [be:has] [key:four legs]. [be:Is] [who:it] [plain:a lion]?", a: "[plain:Yes], [who:it] [be:is].", qVi: "Nó có bốn chân. Có phải con sư tử không?", aVi: "Đúng rồi." },
        ],
        legend: [["be", "has / can / is"], ["who", "it"], ["key", "the clue"], ["plain", "the animal"]],
      },
      listening: {
        title: "Two friends and an animal book", titleVi: "Hai bạn và cuốn sách về con vật", image: img("animal-book"),
        facts: [["Book", "Animals", "Sách", "Các con vật"], ["Animals", "giraffe, monkey, snake, duck, lion", "Con vật", "hươu cao cổ, khỉ, rắn, vịt, sư tử"], ["Number 1", "the giraffe", "Số 1", "con hươu cao cổ"]],
        listen: "Play track 163 from the book. Listen and number the animals. The giraffe is number 1.", listenVi: "Mở bài nghe 163 trong sách. Nghe và đánh số các con vật. Con hươu cao cổ là số 1.",
        source: "Student Book page 117, track 163 (the audio is in the book, not on this page)",
      },
      quiz: [
        { title: "Who am I?", titleVi: "Mình là con gì?",
          items: [["I have a very long neck. I am yellow and brown. Who am I?", "It’s a giraffe.", img("giraffe")], ["I can climb. I like bananas. Who am I?", "It’s a monkey.", img("monkey")],
            ["I am long and green. I can’t walk. Who am I?", "It’s a snake.", img("snake")], ["I am small and yellow. I can swim. Who am I?", "It’s a duck.", img("duck")],
            ["I have four legs. I can run. I’m brown and big. Who am I?", "It’s a lion.", img("lion")]] },
        { title: "Circle n’t and match", titleVi: "Khoanh n’t và nối",
          items: [["It can’t read.", "It cannot read."], ["A seal can’t fly.", "A seal cannot fly.", img("seal")], ["Action Boy can’t talk.", "Action Boy cannot talk."], ["I can’t swim.", "I cannot swim."]] },
      ],
      oops: { wrong: "It can not read.", right: "It cannot read.", tip: "cannot is one word.", tipVi: "cannot viết liền thành một từ." },
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve hero badges for the big review: [lesson, word index] */
  const collectIds = [["1", 0], ["1", 1], ["1", 2], ["1", 3], ["1", 4], ["1", 5], ["3", 0], ["3", 1], ["3", 2], ["3", 3], ["5", 3], ["6", 1]];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What can he do?", answer: "run", options: ["run", "swim", "talk"], image: "assets/img/run.webp", hint: "His legs move fast." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What can it do?", answer: "fly", options: ["fly", "walk", "climb"], image: "assets/img/fly.webp", hint: "It is in the sky." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What can she do?", answer: "walk", options: ["walk", "fly", "swim"], image: "assets/img/walk.webp", hint: "Slow steps on the ground." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "They can ___.", answer: "talk", options: ["talk", "fly", "climb"], image: "assets/img/talk.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "What can he do?", answer: "swim", options: ["swim", "fly", "walk"], image: "assets/img/swim.webp", hint: "He is in the water." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "What can he do?", answer: "climb", options: ["climb", "run", "talk"], image: "assets/img/climb.webp", hint: "He goes up the net." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What is the toy’s name?", passage: "Billy: Look at my toy. His name’s Action Boy. Dad: Hello. Nice to meet you. Billy: Look! He can run.", answer: "Action Boy", options: ["Action Boy", "Billy", "Tim"], hint: "Read panel 1." },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Who thinks Action Boy is smart?", passage: "Billy: Look, Rosy. Action Boy can walk. He can run and he can fly. Rosy: You are smart, Action Boy!", answer: "Rosy", options: ["Rosy", "Tim", "Dad"], hint: "Read the last sentence." },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: Action Boy can fly.", passage: "Billy: Look, Tim. Action Boy can fly. Tim: Great! Can he play soccer? Billy: Yes, he can.", answer: "True", options: ["True", "False"], image: "assets/img/story-2.webp", hint: "Billy says, “Action Boy can fly.”" },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: Action Boy can talk.", passage: "Rosy: How old are you, Action Boy? Billy: He can’t talk, Rosy! He’s a toy.", answer: "False", options: ["True", "False"], image: "assets/img/story-4.webp", hint: "He can’t talk. He’s a toy." },
    { id: "l1-11", lesson: "1", mode: "tf", prompt: "True or False: Action Boy can play soccer.", passage: "Billy: Look, Tim. Action Boy can fly. Tim: Great! Can he play soccer? Billy: Yes, he can.", answer: "True", image: "assets/img/story-2.webp", hint: "Yes, he …" },
    { id: "l1-12", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Look! He can run.", words: ["Look!", "He", "can", "run."] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "He’s a toy. He can’t ___.", passage: "Rosy asks Action Boy, “How old are you?” But he can’t speak!", answer: "talk", hint: "to speak with a friend", accept: ["talk"] },
    /* lesson 2 */
    { id: "l2-14", lesson: "2", mode: "mc", prompt: "This doll ___ talk.", answer: "can’t", options: ["can’t", "can", "is"], image: "assets/img/doll-talk.webp", hint: "Look: ✗." },
    { id: "l2-15", lesson: "2", mode: "mc", prompt: "She ___ run.", answer: "can", options: ["can", "can’t", "has"], image: "assets/img/doll-run.webp", hint: "Look: ✓." },
    { id: "l2-16", lesson: "2", mode: "mc", prompt: "She ___ climb.", answer: "can’t", options: ["can’t", "can", "is"], image: "assets/img/doll-climb.webp", hint: "Look: ✗." },
    { id: "l2-17", lesson: "2", mode: "mc", prompt: "She ___ walk.", answer: "can", options: ["can", "can’t", "does"], image: "assets/img/doll-walk.webp", hint: "Look: ✓." },
    { id: "l2-18", lesson: "2", mode: "mc", prompt: "She ___ swim.", answer: "can", options: ["can", "can’t", "is"], image: "assets/img/doll-swim.webp", hint: "Look: ✓." },
    { id: "l2-19", lesson: "2", mode: "mc", prompt: "She ___ fly.", answer: "can’t", options: ["can’t", "can", "has"], image: "assets/img/doll-fly.webp", hint: "Look: ✗." },
    { id: "l2-20", lesson: "2", mode: "mc", prompt: "Can he play soccer? — Yes, he ___.", answer: "can", options: ["can", "can’t", "is"], image: "assets/img/learn-soccer.webp" },
    { id: "l2-21", lesson: "2", mode: "mc", prompt: "Can he talk? — No, he ___.", answer: "can’t", options: ["can’t", "can", "isn’t"], image: "assets/img/learn-talk.webp" },
    { id: "l2-22", lesson: "2", mode: "mc", prompt: "Which is right?", answer: "He can fly.", options: ["He can fly.", "He can flies.", "He can to fly."] },
    { id: "l2-23", lesson: "2", mode: "mc", prompt: "A toy can’t eat. It’s the same as: A toy ___ eat.", answer: "cannot", options: ["cannot", "can", "is not"] },
    { id: "l2-24", lesson: "2", mode: "mc", prompt: "Which is a question?", answer: "Can she swim?", options: ["Can she swim?", "She can swim.", "She can’t swim."], image: "assets/img/doll-swim.webp" },
    { id: "l2-25", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "Can he play soccer?", words: ["Can", "he", "play", "soccer?"] },
    { id: "l2-26", lesson: "2", mode: "blank", prompt: "Can she talk? — No, she ___.", answer: "can’t", accept: ["can’t", "can't", "cannot"], image: "assets/img/doll-talk.webp" },
    /* lesson 3 */
    { id: "l3-27", lesson: "3", mode: "mc", prompt: "What can she do?", answer: "draw", options: ["draw", "cook", "write"], image: "assets/img/draw.webp" },
    { id: "l3-28", lesson: "3", mode: "mc", prompt: "What can he do?", answer: "write", options: ["write", "sing", "draw"], image: "assets/img/write.webp" },
    { id: "l3-29", lesson: "3", mode: "mc", prompt: "What can he do?", answer: "sing", options: ["sing", "cook", "write"], image: "assets/img/sing.webp" },
    { id: "l3-30", lesson: "3", mode: "mc", prompt: "What can she do?", answer: "cook", options: ["cook", "draw", "sing"], image: "assets/img/cook.webp" },
    { id: "l3-31", lesson: "3", mode: "mc", prompt: "A, B, C, D … This is the ___.", passage: "I can write my alphabet, from A to Z.", answer: "alphabet", options: ["alphabet", "elephant", "song"], hint: "26 letters" },
    { id: "l3-32", lesson: "3", mode: "mc", prompt: "I can draw an ___ with two big ears.", passage: "I can draw an elephant, with two big ears.", answer: "elephant", options: ["elephant", "alphabet", "apple"] },
    { id: "l3-33", lesson: "3", mode: "mc", prompt: "You can do anything, if you ___.", passage: "I can do anything, if I try.", answer: "try", options: ["try", "can’t", "talk"], image: "assets/img/song.webp", hint: "Read the last word." },
    { id: "l3-34", lesson: "3", mode: "tf", prompt: "True or False: “I can sing.” The boy can sing.", answer: "True", image: "assets/img/sing.webp" },
    { id: "l3-35", lesson: "3", mode: "tf", prompt: "True or False: The elephant in the song has small ears.", passage: "I can draw an elephant, with two big ears.", answer: "False", hint: "with two … ears" },
    { id: "l3-36", lesson: "3", mode: "blank", prompt: "I can ___ an elephant.", answer: "draw", accept: ["draw"], image: "assets/img/draw.webp" },
    { id: "l3-37", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I can write my alphabet.", words: ["I", "can", "write", "my", "alphabet."] },
    { id: "l3-38", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I can do anything.", words: ["I", "can", "do", "anything."] },
    /* lesson 4 */
    { id: "l4-39", lesson: "4", mode: "mc", prompt: "Which word is it?", answer: "pot", options: ["pot", "pet", "pit"], image: "assets/img/pot.webp" },
    { id: "l4-40", lesson: "4", mode: "mc", prompt: "Which word is it?", answer: "fox", options: ["fox", "fix", "fax"], image: "assets/img/fox.webp" },
    { id: "l4-41", lesson: "4", mode: "mc", prompt: "Which word is it?", answer: "hop", options: ["hop", "hip", "hat"], image: "assets/img/hop.webp" },
    { id: "l4-42", lesson: "4", mode: "mc", prompt: "Which word is it?", answer: "box", options: ["box", "bag", "bus"], image: "assets/img/box.webp" },
    { id: "l4-43", lesson: "4", mode: "mc", prompt: "Which word has o in the middle?", answer: "fox", options: ["fox", "van", "bed"] },
    { id: "l4-44", lesson: "4", mode: "mc", prompt: "bed rhymes with …", answer: "red", options: ["red", "van", "big"], image: "assets/img/bed.webp" },
    { id: "l4-45", lesson: "4", mode: "mc", prompt: "van rhymes with …", answer: "man", options: ["man", "box", "fig"], image: "assets/img/van.webp" },
    { id: "l4-46", lesson: "4", mode: "mc", prompt: "fig rhymes with …", answer: "big", options: ["big", "fox", "red"], image: "assets/img/fig.webp" },
    { id: "l4-47", lesson: "4", mode: "mc", prompt: "box rhymes with …", answer: "fox", options: ["fox", "bed", "man"], image: "assets/img/box.webp" },
    { id: "l4-48", lesson: "4", mode: "mc", prompt: "Which two words have o in the middle?", answer: "pot and fox", options: ["pot and fox", "pot and van", "fox and bed"], hint: "p-o-t" },
    { id: "l4-49", lesson: "4", mode: "mc", prompt: "Which word does NOT rhyme with bed?", answer: "big", options: ["big", "red", "Ted"], image: "assets/img/bed.webp" },
    { id: "l4-50", lesson: "4", mode: "blank", prompt: "You cook soup in a ___.", answer: "pot", accept: ["pot"], hint: "It has o in the middle." },
    { id: "l4-51", lesson: "4", mode: "mc", prompt: "Where does the fox go?", passage: "Look at the fox. Hop into the box.", answer: "into the box", options: ["into the box", "into the pot", "into the bed"], hint: "Hop into …" },
    /* lesson 5 */
    { id: "l5-52", lesson: "5", mode: "mc", prompt: "It is a very big cat. It has orange and black stripes. What is it?", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo.", answer: "a tiger", options: ["a tiger", "a parrot", "a lion"] },
    { id: "l5-53", lesson: "5", mode: "mc", prompt: "It is a bird. It can fly and it can talk! What is it?", passage: "This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house.", answer: "a parrot", options: ["a parrot", "a tiger", "a duck"] },
    { id: "l5-54", lesson: "5", mode: "mc", prompt: "What does the tiger eat?", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.", answer: "meat", options: ["meat", "fruit", "nuts"], image: "assets/img/stripes.webp", hint: "Find the word likes." },
    { id: "l5-55", lesson: "5", mode: "mc", prompt: "What does the tiger like?", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.", answer: "meat", options: ["meat", "fruit and nuts", "fish"] },
    { id: "l5-56", lesson: "5", mode: "mc", prompt: "What does the parrot like?", passage: "This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house. What is it? It is a parrot.", answer: "fruit and nuts", options: ["fruit and nuts", "meat", "cake"] },
    { id: "l5-57", lesson: "5", mode: "mc", prompt: "Where can you see the tiger?", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.", answer: "at the zoo", options: ["at the zoo", "in a house", "at school"] },
    { id: "l5-58", lesson: "5", mode: "mc", prompt: "Where can the parrot live?", passage: "This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house. What is it? It is a parrot.", answer: "in a house", options: ["in a house", "in the ocean", "in a pot"], hint: "It can be a pet …" },
    { id: "l5-59", lesson: "5", mode: "tf", prompt: "True or False: The tiger can run very fast.", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.", answer: "True", image: "assets/img/tiger.webp", hint: "Read what it can do." },
    { id: "l5-60", lesson: "5", mode: "tf", prompt: "True or False: The parrot can talk.", passage: "This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house. What is it? It is a parrot.", answer: "True", options: ["True", "False"], image: "assets/img/parrot.webp" },
    { id: "l5-61", lesson: "5", mode: "tf", prompt: "True or False: The tiger can swim.", passage: "This is a very big cat. It has orange and black stripes. It can swim. It can jump. And it can run very fast. This animal likes meat. You can see it at the zoo. What is it? It is a tiger.", answer: "True", options: ["True", "False"] },
    { id: "l5-62", lesson: "5", mode: "tf", prompt: "True or False: The parrot can read and write.", passage: "This is a bird. It is blue, green, red, and yellow. It can fly and it can sing. It can’t read or write. But it can talk! This animal likes fruit and nuts. It can be a pet in a house. What is it? It is a parrot.", answer: "False", options: ["True", "False"], hint: "It can’t read or write." },
    { id: "l5-63", lesson: "5", mode: "blank", prompt: "A tiger ___ orange and black stripes.", answer: "has", hint: "a tiger → it", accept: ["has"], image: "assets/img/tiger.webp" },
    { id: "l5-64", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "It is a parrot.", words: ["It", "is", "a", "parrot."] },
    /* lesson 6 */
    { id: "l6-65", lesson: "6", mode: "mc", prompt: "Which animal is it?", answer: "giraffe", options: ["giraffe", "lion", "monkey"], image: "assets/img/giraffe.webp" },
    { id: "l6-66", lesson: "6", mode: "mc", prompt: "Which animal is it?", answer: "monkey", options: ["monkey", "snake", "duck"], image: "assets/img/monkey.webp" },
    { id: "l6-67", lesson: "6", mode: "mc", prompt: "Which animal is it?", answer: "snake", options: ["snake", "giraffe", "lion"], image: "assets/img/snake.webp" },
    { id: "l6-68", lesson: "6", mode: "mc", prompt: "Which animal is it?", answer: "duck", options: ["duck", "parrot", "monkey"], image: "assets/img/duck.webp" },
    { id: "l6-69", lesson: "6", mode: "mc", prompt: "I have four legs. I can run. I’m brown and big. Who am I?", answer: "a lion", options: ["a lion", "a snake", "a duck"] },
    { id: "l6-70", lesson: "6", mode: "mc", prompt: "A seal can’t fly. It’s the same as: A seal ___ fly.", answer: "cannot", options: ["cannot", "can", "is not"], image: "assets/img/seal.webp" },
    { id: "l6-71", lesson: "6", mode: "mc", prompt: "What letter is missing? n’t = n _ t", answer: "o", options: ["o", "a", "u"], hint: "not" },
    { id: "l6-72", lesson: "6", mode: "mc", prompt: "Which one is the same as “It can’t read”?", answer: "It cannot read.", options: ["It cannot read.", "It can read.", "It is not read."] },
    { id: "l6-73", lesson: "6", mode: "mc", prompt: "I can’t swim. It’s the same as: I ___ swim.", answer: "cannot", options: ["cannot", "can", "am not"] },
    { id: "l6-74", lesson: "6", mode: "tf", prompt: "True or False: A snake can walk.", answer: "False", options: ["True", "False"], image: "assets/img/snake.webp", hint: "It has no legs." },
    { id: "l6-75", lesson: "6", mode: "blank", prompt: "A snake can swim, but it ___ walk.", answer: "can’t", accept: ["can’t", "can't", "cannot"], hint: "It has no legs.", image: "assets/img/snake.webp" },
    { id: "l6-76", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "Is it a lion?", words: ["Is", "it", "a", "lion?"] },
    { id: "l6-77", lesson: "6", mode: "mc", prompt: "I am small and yellow. I can swim. Who am I?", answer: "a duck", options: ["a duck", "a lion", "a monkey"], hint: "Quack!" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff1-unit14-snowlight-heroes", title: "Snowlight Heroes", titleWords: ["Snowlight", "Heroes"], course: "Family and Friends 1, Unit 14" },
    design: {
      concept: "a comic book about Action Boy at a snowy hero camp: Billy’s toy, Rosy and Tim train on a winter evening, and every lesson is one issue of the comic",
      navigation: "a comic spinner rack: six issue covers numbered #1 to #6, each with a snowflake meter that fills as the words are listened to, then the hero course, the comic shop counter and a games rack",
      signature: "word cards are comic panels that get a POW! burst once heard; can and can’t shown with a ✓ or ✗ power badge; the big review is a snowy hero course where each right answer lights one of twelve hero badges on Action Boy’s cape",
      fonts: ["Bangers", "Lexend"],
      palette: ["#3c1642", "#ffd23f", "#ef476f", "#b5f2ff", "#0f7db0", "#f4f9ff"],
      motifs: ["comic panels and halftone dots", "speech bubbles", "POW! bursts", "snowflakes", "hero badges"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Action Boy flies over a snowy town at dusk while Billy, Rosy and Tim cheer below", line: "Open the comic and train with Action Boy: run, fly, swim and climb!", lineVi: "Mở truyện tranh và tập luyện cùng Action Boy: chạy, bay, bơi và leo trèo!", start: "Open issue #1", focus: "55% 40%" },
    guide: { name: "Action Boy", image: img("action-boy"), alt: "Action Boy, Billy’s toy hero, waving", hello: "Hi, I’m Action Boy! I can run and fly. Can you help me win all my hero badges?", helloVi: "Chào, mình là Action Boy! Mình chạy và bay được. Bạn giúp mình giành đủ huy hiệu anh hùng nhé?" },
    lessons,
    final: {
      intro: "Action Boy’s hero course is dark and snowy. Answer a question to light each hero badge.",
      introVi: "Đường tập anh hùng của Action Boy còn tối và đầy tuyết. Trả lời đúng để thắp sáng từng huy hiệu.",
      summary: [
        { lesson: "Action words", lessonVi: "Từ chỉ hành động", cue: "Look at my toy. His name’s Action Boy.", cueVi: "Nhìn đồ chơi của mình. Tên bạn ấy là Action Boy.", reply: "Look! He can run.", replyVi: "Nhìn kìa! Bạn ấy chạy được.", key: "He can + action", keyVi: "He can + hành động" },
        { lesson: "Can he fly?", lessonVi: "Bạn ấy bay được không?", cue: "Can he play soccer?", cueVi: "Bạn ấy chơi bóng đá được không?", reply: "Yes, he can. No, he can’t.", replyVi: "Có. Không.", key: "can · can’t · Can …?", keyVi: "can · can’t · Can …?" },
        { lesson: "I can do anything!", lessonVi: "Mình làm được mọi thứ!", cue: "What can you do?", cueVi: "Em làm được gì?", reply: "I can draw an elephant.", replyVi: "Mình vẽ được con voi.", key: "I can + action + thing", keyVi: "I can + hành động + đồ vật" },
        { lesson: "pot, fox, hop", lessonVi: "Âm o ngắn", cue: "Look at the fox.", cueVi: "Nhìn con cáo kìa.", reply: "Hop into the box.", replyVi: "Nhảy vào cái hộp.", key: "o in the middle: pot, fox, hop, box", keyVi: "o ở giữa: pot, fox, hop, box" },
        { lesson: "Beautiful animals", lessonVi: "Những con vật đẹp", cue: "It can fly. It can talk. What is it?", cueVi: "Nó bay được. Nó nói được. Nó là con gì?", reply: "It is a parrot.", replyVi: "Đó là con vẹt.", key: "It has … · It is … · It can …", keyVi: "It has … · It is … · It can …" },
        { lesson: "Guess the animal", lessonVi: "Đoán con vật", cue: "It has four legs. It can run. Is it a lion?", cueVi: "Nó có bốn chân. Nó chạy được. Có phải con sư tử không?", reply: "Yes, it is.", replyVi: "Đúng rồi.", key: "can’t = cannot", keyVi: "can’t = cannot" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero-course"),
    },
    collect: {
      lock: "badges",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} hero badges", boardVi: "Đã có {n}/{total} huy hiệu",
      got: "New hero badge: {word}!", gotVi: "Huy hiệu mới: {vi}!",
      all: "All twelve badges are lit. Action Boy is a Snowlight Hero!", allVi: "Cả mười hai huy hiệu đã sáng. Action Boy là Anh hùng Ánh Tuyết!",
      some: "Keep going: more badges to light.", someVi: "Tiếp tục nào: còn huy hiệu chưa sáng.",
      again: "Run the hero course again", againVi: "Chạy lại đường tập",
      how: "Answer the question. A right answer lights the next badge.",
      finish: "Hero training done!", cheerAll: "Super hero!", cheerSome: "Good work!",
    },
    questions: QUESTIONS,
  };
})();
