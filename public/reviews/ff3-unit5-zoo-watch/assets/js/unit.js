/* Zoo Watch: Family and Friends 3, Unit 5 “A funny monkey!” Content only; the design lives in watch.js / watch.css.
   Word lists, grammar points, phonics sets and the lesson order follow the Teacher’s Book 3 lesson guide (Student Book
   pages 40–45). The story, the retelling of “The Lion and the Mouse”, the song, the chant and the listening clues are
   our own practice texts, written for this page: they are not the book’s own wording or recordings. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const colors = { deep: "#4a1f14", accent1: "#ffc83d", accent2: "#1c7a46", accent3: "#ff8f5e", accent4: "#0f6e86", paper: "#fff4dc", ink: "#2a150e" };
  const W = (word, vi, model, modelVi, name = word) => ({ word, vi, model, modelVi, image: img(name.replace(/ /g, "-")) });

  /* ---------- grammar slide helpers ---------- */
  const ask = (step, q, a, vi, aVi, image) => ({ step, ask: { q, a }, vi, aVi, ...(image ? { image: img(image) } : {}) });

  /* ================= Lesson 1: words and story ================= */
  const L1 = {
    id: "1", title: "Meet the animals", titleVi: "Làm quen các con vật", sub: "Zoo words and a story", subVi: "Từ vựng sở thú và truyện", page: "40", cols: 4, stop: img("monkey"),
    words: [
      W("penguin", "chim cánh cụt", "It’s a penguin.", "Đó là một con chim cánh cụt."),
      W("zebra", "ngựa vằn", "It’s a zebra.", "Đó là một con ngựa vằn."),
      W("monkey", "con khỉ", "It’s a funny monkey.", "Đó là một con khỉ ngộ nghĩnh."),
      W("kangaroo", "chuột túi", "It’s a kangaroo.", "Đó là một con chuột túi."),
      W("camel", "lạc đà", "It’s a camel.", "Đó là một con lạc đà."),
      W("lizard", "thằn lằn", "It’s a lizard.", "Đó là một con thằn lằn."),
      W("flamingo", "chim hồng hạc", "It’s a pink flamingo.", "Đó là một con hồng hạc màu hồng."),
      W("crocodile", "cá sấu", "It’s a big crocodile.", "Đó là một con cá sấu to."),
    ],
    story: {
      title: "A funny monkey", titleVi: "Chú khỉ ngộ nghĩnh", right: ["Bin", "Keeper Tam"],
      source: "Our own practice story, not the book’s text.", sourceVi: "Truyện luyện tập tự viết, không phải bài trong sách.",
      panels: [
        { image: img("story-1"), alt: "Mai and Bin look at penguins swimming", lines: [["Mai", "Look, Bin! Penguins!", "Nhìn kìa Bin! Chim cánh cụt!"], ["Bin", "They’re swimming!", "Chúng đang bơi!"]] },
        { image: img("story-2"), alt: "Mai and Bin watch a camel eating hay", lines: [["Bin", "What’s that?", "Kia là con gì?"], ["Mai", "It’s a camel. It’s eating.", "Đó là lạc đà. Nó đang ăn."]] },
        { image: img("story-3"), alt: "Keeper Tam points up at a monkey in a tree", lines: [["Mai", "Where’s the monkey?", "Con khỉ đâu rồi?"], ["Keeper Tam", "Look up!", "Nhìn lên trên kìa!"]] },
        { image: img("story-4"), alt: "The monkey takes Bin’s cap from a branch", lines: [["Bin", "Oh no! My cap!", "Ôi không! Mũ của mình!"], ["Mai", "The monkey has got it!", "Con khỉ lấy mất rồi!"]] },
        { image: img("story-5"), alt: "The monkey sits in the tree wearing the orange cap", lines: [["Mai", "What’s it doing?", "Nó đang làm gì vậy?"], ["Bin", "It’s wearing my cap!", "Nó đang đội mũ của mình!"]] },
        { image: img("story-6"), alt: "Keeper Tam gives Bin the cap back and everyone laughs", lines: [["Keeper Tam", "Here you are.", "Của cháu đây."], ["Bin", "Thank you! What a funny monkey!", "Cháu cảm ơn! Con khỉ ngộ quá!"]] },
      ],
    },
    grammar: {
      title: "One animal, many animals", titleVi: "Một con vật, nhiều con vật",
      steps: [
        { step: "Step 1 · One · Một con", title: "It’s a …", titleVi: "Đó là một …", formula: "It’s + a + animal",
          arrows: [["zebra", "a zebra", "Một con vật → thêm a phía trước."], ["It is", "It’s", "It is viết ngắn là It’s."]],
          en: "For one animal, say It’s a …", vi: "Nói về một con vật: It’s a …", image: img("zebra"),
          examples: [["It’s a zebra.", "Đó là một con ngựa vằn."], ["It’s a camel.", "Đó là một con lạc đà."]] },
        { step: "Step 2 · Many · Nhiều con", title: "They’re …s", titleVi: "Đó là những …", formula: "They’re + animals",
          arrows: [["penguin", "penguins", "Nhiều con → thêm s."], ["It’s a", "They’re", "Nhiều con → dùng They’re, bỏ a."]],
          en: "For two or more animals, say They’re … and add s.", vi: "Từ hai con trở lên: They’re + tên con vật thêm s.", image: img("story-1"),
          examples: [["They’re penguins.", "Đó là những con chim cánh cụt."], ["They’re flamingos.", "Đó là những con hồng hạc."]] },
      ],
      slides: [
        { step: 1, image: img("zebra"), top: "One animal", build: [["[who:It’s]", "Đó là"], ["[plain:a]", "một"], ["[key:zebra].", "ngựa vằn"]], vi: "Đó là một con ngựa vằn." },
        { step: 1, pair: ["It is", "It’s"], vi: "It’s là cách viết ngắn của It is.", say: "It is. It’s." },
        ask(1, "[plain:What’s this? (camel)]", "[who:It’s] [plain:a] [key:camel].", "Đây là con gì?", "Đó là một con lạc đà.", "camel"),
        { step: 2, image: img("story-1"), top: "Two or more", build: [["[who:They’re]", "Chúng là"], ["[key:penguins].", "chim cánh cụt"]], vi: "Chúng là những con chim cánh cụt." },
        { step: 2, mark: "→", pair: ["one penguin", "two penguins"], vi: "Nhiều con thì thêm s.", say: "one penguin. two penguins." },
        { step: 2, bad: "They’re a penguins.", line: "[who:They’re] [key:penguins].", vi: "Nhiều con thì không dùng a." },
        ask(2, "[plain:What are these? (flamingos)]", "[who:They’re] [key:flamingos].", "Đây là những con gì?", "Chúng là những con hồng hạc.", "flamingo"),
      ],
    },
    oops: { right: "Watch quietly. Don’t give animals food.", rightVi: "Xem nhẹ nhàng. Không cho thú ăn.", tip: "Be kind to animals.", tipVi: "Hãy đối xử tốt với động vật.", image: img("story-6") },
  };

  /* ================= Lesson 2: Is it …? Are they …? ================= */
  const WINDOWS = [
    { label: "monkey", image: img("eating"), they: false, verb: "eating", vi: "Con khỉ" },
    { label: "lizard", image: img("sleeping"), they: false, verb: "sleeping", vi: "Con thằn lằn" },
    { label: "kangaroo", image: img("jumping"), they: false, verb: "jumping", vi: "Con chuột túi" },
    { label: "penguins", image: img("swimming"), they: true, verb: "swimming", vi: "Đàn chim cánh cụt" },
  ];
  const GUESSES = [["eating", "ăn"], ["sleeping", "ngủ"], ["jumping", "nhảy"], ["swimming", "bơi"]];
  const rows2 = WINDOWS.flatMap((w, i) => GUESSES.map(([g, gv], j) => {
    const yes = g === w.verb;
    return {
      pick: [i, j], image: w.image,
      q: `[be:${w.they ? "Are" : "Is"}] [who:${w.they ? "they" : "it"}] [key:${g}]?`,
      a: yes ? `[plain:Yes,] [who:${w.they ? "they" : "it"}] [be:${w.they ? "are" : "is"}].` : `[plain:No,] [who:${w.they ? "they" : "it"}] [be:${w.they ? "aren’t" : "isn’t"}].`,
      qVi: `${w.they ? "Chúng" : "Nó"} có đang ${gv} không?`,
      aVi: yes ? (w.they ? "Có, chúng đang như vậy." : "Có, đúng vậy.") : (w.they ? "Không, chúng không." : "Không, nó không."),
    };
  }));
  const L2 = {
    id: "2", title: "Is it eating?", titleVi: "Nó đang ăn phải không?", sub: "Ask about one or many, and answer yes or no", subVi: "Hỏi về một hay nhiều con, trả lời có hoặc không", page: "41", cols: 3, stop: img("eating"),
    words: [
      W("eating", "đang ăn", "Is it eating? Yes, it is.", "Nó đang ăn phải không? Phải."),
      W("drinking", "đang uống", "Is it drinking? Yes, it is.", "Nó đang uống phải không? Phải."),
      W("sleeping", "đang ngủ", "Is it sleeping? Yes, it is.", "Nó đang ngủ phải không? Phải."),
      W("jumping", "đang nhảy", "Is it jumping? Yes, it is.", "Nó đang nhảy phải không? Phải."),
      W("climbing", "đang leo trèo", "Is it climbing? Yes, it is.", "Nó đang leo trèo phải không? Phải."),
      W("swimming", "đang bơi", "Are they swimming? Yes, they are.", "Chúng đang bơi phải không? Phải."),
    ],
    grammar: {
      title: "Is it …? Are they …?", titleVi: "Câu hỏi đang làm gì",
      steps: [
        { step: "Step 1 · One · Một con", title: "Is it + verb + ing?", titleVi: "Hỏi về một con", formula: "Is + it + verb-ing?",
          arrows: [["It is eating.", "Is it eating?", "Đưa Is lên đầu để thành câu hỏi."], ["eat", "eating", "Đang làm → động từ thêm ing."], ["swim", "swimming", "Gấp đôi chữ m rồi thêm ing."]],
          en: "Put Is first to ask about one animal.", vi: "Đưa Is lên đầu để hỏi về một con vật.", image: img("eating"),
          examples: [["Is it eating?", "Nó đang ăn phải không?"], ["Is it sleeping?", "Nó đang ngủ phải không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, it is. No, it isn’t.", titleVi: "Trả lời ngắn về một con", formula: "Yes, it is. → No, it isn’t.",
          arrows: [["is it?", "it is.", "Trả lời thì đổi lại: it đứng trước is."], ["is not", "isn’t", "is not viết ngắn là isn’t."]],
          en: "Answer with it is or it isn’t.", vi: "Trả lời bằng it is hoặc it isn’t.", images: [img("eating"), img("sleeping")],
          examples: [["Yes, it is.", "Đúng vậy."], ["No, it isn’t.", "Không phải."]] },
        { step: "Step 3 · Many · Nhiều con", title: "Are they + verb + ing?", titleVi: "Hỏi về nhiều con", formula: "Are + they + verb-ing?",
          arrows: [["it", "they", "Nhiều con → dùng they."], ["Is", "Are", "they đi với Are."]],
          en: "Use Are they for two or more.", vi: "Từ hai con trở lên dùng Are they.", image: img("swimming"),
          examples: [["Are they swimming?", "Chúng đang bơi phải không?"], ["Are they jumping?", "Chúng đang nhảy phải không?"]] },
        { step: "Step 4 · Answer · Trả lời", title: "Yes, they are. No, they aren’t.", titleVi: "Trả lời ngắn về nhiều con", formula: "Yes, they are. → No, they aren’t.",
          arrows: [["are they?", "they are.", "Trả lời thì they đứng trước are."], ["are not", "aren’t", "are not viết ngắn là aren’t."]],
          en: "Answer with they are or they aren’t.", vi: "Trả lời bằng they are hoặc they aren’t.", images: [img("swimming"), img("climbing")],
          examples: [["Yes, they are.", "Đúng vậy."], ["No, they aren’t.", "Không phải."]] },
      ],
      slides: [
        { step: 1, image: img("eating"), top: "One animal", build: [["[be:Is]", "có phải"], ["[who:it]", "nó"], ["[key:eating]?", "đang ăn"]], vi: "Nó đang ăn phải không?" },
        { step: 1, mark: "→", pair: ["swim", "swimming"], vi: "Gấp đôi chữ m rồi thêm ing.", say: "swim. swimming." },
        ask(1, "[be:Is] [who:it] [key:sleeping]?", "[plain:Yes,] [who:it] [be:is].", "Nó đang ngủ phải không?", "Đúng vậy.", "sleeping"),
        { step: 2, image: img("eating"), top: "Yes or no", build: [["[plain:No,]", "không"], ["[who:it]", "nó"], ["[be:isn’t].", "không phải"]], vi: "Không, nó không (đang làm)." },
        { step: 2, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        ask(2, "[be:Is] [who:it] [key:jumping]? [plain:(a sleeping lizard)]", "[plain:No,] [who:it] [be:isn’t].", "Con thằn lằn đang nhảy phải không?", "Không, nó không.", "sleeping"),
        { step: 3, image: img("swimming"), top: "Two or more", build: [["[be:Are]", "có phải"], ["[who:they]", "chúng"], ["[key:swimming]?", "đang bơi"]], vi: "Chúng đang bơi phải không?" },
        { step: 3, bad: "Is they swimming?", line: "[be:Are] [who:they] [key:swimming]?", vi: "they đi với Are." },
        ask(3, "[be:Are] [who:they] [key:swimming]?", "[plain:Yes,] [who:they] [be:are].", "Chúng đang bơi phải không?", "Đúng vậy.", "swimming"),
        { step: 4, image: img("swimming"), top: "Yes or no", build: [["[plain:No,]", "không"], ["[who:they]", "chúng"], ["[be:aren’t].", "không phải"]], vi: "Không, chúng không." },
        ask(4, "[be:Are] [who:they] [key:sleeping]? [plain:(penguins in the pool)]", "[plain:No,] [who:they] [be:aren’t].", "Chim cánh cụt đang ngủ phải không?", "Không, chúng không.", "swimming"),
      ],
    },
    builder: {
      how: "Pick a window, guess what’s behind it, ask, then open the shutters.", howVi: "Chọn một ô cửa, đoán, đặt câu hỏi rồi mở cửa ra xem.",
      pickers: [
        { label: "Pick a window", labelVi: "Chọn ô cửa", options: WINDOWS.map((w) => ({ label: w.label })) },
        { label: "Your guess", labelVi: "Em đoán là", options: GUESSES.map(([g]) => ({ label: g })) },
      ],
      rows: rows2,
      legend: [["be", "is / are"], ["who", "it / they"], ["key", "verb + ing"], ["plain", "Yes / No"]],
    },
    oops: { wrong: "Is they jumping?", right: "Are they jumping?", tip: "they goes with Are.", tipVi: "they đi với Are." },
  };

  /* ================= Lesson 3: What’s it doing? ================= */
  const L3 = {
    id: "3", title: "What’s it doing?", titleVi: "Nó đang làm gì?", sub: "Ask what animals are doing and check your guess", subVi: "Hỏi con vật đang làm gì và kiểm tra lời đoán", page: "42", cols: 3, stop: img("running"),
    words: [
      W("running", "đang chạy", "The zebras are running.", "Những con ngựa vằn đang chạy."),
      W("standing", "đang đứng", "The flamingo is standing.", "Con hồng hạc đang đứng."),
      W("walking", "đang đi bộ", "The crocodile is walking.", "Con cá sấu đang đi bộ."),
      W("sitting", "đang ngồi", "The monkey is sitting.", "Con khỉ đang ngồi."),
      W("flying", "đang bay", "The flamingos are flying.", "Những con hồng hạc đang bay."),
      W("playing", "đang chơi", "The penguins are playing.", "Những con chim cánh cụt đang chơi."),
    ],
    grammar: {
      title: "What’s it doing? What are they doing?", titleVi: "Hỏi đang làm gì",
      steps: [
        { step: "Step 1 · One · Một con", title: "What’s it doing?", titleVi: "Nó đang làm gì?", formula: "What’s + it + doing? → It’s + verb-ing.",
          arrows: [["What is", "What’s", "What is viết ngắn là What’s."], ["stand", "standing", "Đang làm → thêm ing."], ["It is", "It’s", "It is viết ngắn là It’s."]],
          en: "Ask What’s it doing? Answer It’s + verb-ing.", vi: "Hỏi What’s it doing? Trả lời It’s + động từ-ing.", image: img("standing"),
          examples: [["What’s it doing? It’s standing.", "Nó đang làm gì? Nó đang đứng."], ["What’s it doing? It’s walking.", "Nó đang làm gì? Nó đang đi bộ."]] },
        { step: "Step 2 · Many · Nhiều con", title: "What are they doing?", titleVi: "Chúng đang làm gì?", formula: "What are + they + doing? → They’re + verb-ing.",
          arrows: [["What’s it", "What are they", "Nhiều con → are they."], ["It’s", "They’re", "they are viết ngắn là They’re."], ["run", "running", "Gấp đôi chữ n rồi thêm ing."]],
          en: "Ask What are they doing? Answer They’re + verb-ing.", vi: "Hỏi What are they doing? Trả lời They’re + động từ-ing.", image: img("running"),
          examples: [["What are they doing? They’re running.", "Chúng đang làm gì? Chúng đang chạy."], ["What are they doing? They’re flying.", "Chúng đang làm gì? Chúng đang bay."]] },
        { step: "Step 3 · Check · Kiểm tra lời đoán", title: "No, it isn’t. It’s …", titleVi: "Đoán sai thì nói lại cho đúng", formula: "No, it isn’t. + It’s + verb-ing.",
          arrows: [["Is it playing?", "No, it isn’t.", "Đoán sai → trả lời No."], ["No, it isn’t.", "It’s sitting.", "Nói thêm điều nó thật sự đang làm."]],
          en: "If the guess is wrong, say what it is really doing.", vi: "Đoán sai thì nói nó thật sự đang làm gì.", images: [img("playing"), img("sitting")],
          examples: [["No, it isn’t. It’s sitting.", "Không phải. Nó đang ngồi."], ["No, they aren’t. They’re playing.", "Không phải. Chúng đang chơi."]] },
      ],
      slides: [
        { step: 1, image: img("standing"), top: "Ask", build: [["[ask:What’s]", "gì"], ["[who:it]", "nó"], ["[key:doing]?", "đang làm"]], vi: "Nó đang làm gì?" },
        { step: 1, image: img("standing"), top: "Answer", build: [["[who:It’s]", "Nó"], ["[key:standing].", "đang đứng"]], vi: "Nó đang đứng." },
        ask(1, "[ask:What’s] [who:it] [key:doing]?", "[who:It’s] [key:walking].", "Nó đang làm gì?", "Nó đang đi bộ.", "walking"),
        { step: 2, image: img("running"), top: "Many", build: [["[ask:What]", "gì"], ["[be:are]", "đang"], ["[who:they]", "chúng"], ["[key:doing]?", "đang làm"]], vi: "Chúng đang làm gì?" },
        { step: 2, image: img("running"), top: "Answer", build: [["[who:They’re]", "Chúng"], ["[key:running].", "đang chạy"]], vi: "Chúng đang chạy." },
        { step: 2, bad: "What they are doing?", line: "[ask:What] [be:are] [who:they] [key:doing]?", vi: "are đứng trước they trong câu hỏi." },
        ask(2, "[ask:What] [be:are] [who:they] [key:doing]?", "[who:They’re] [key:flying].", "Chúng đang làm gì?", "Chúng đang bay.", "flying"),
        { step: 3, image: img("sitting"), top: "Check it", build: [["[plain:No,]", "không"], ["[who:it] [be:isn’t].", "nó không"], ["[who:It’s] [key:sitting].", "nó đang ngồi"]], vi: "Không phải. Nó đang ngồi." },
        ask(3, "[be:Is] [who:it] [key:flying]? [plain:(a sitting monkey)]", "[plain:No,] [who:it] [be:isn’t]. [who:It’s] [key:sitting].", "Nó đang bay phải không?", "Không. Nó đang ngồi.", "sitting"),
      ],
    },
    song: {
      title: "Look at the zoo!", titleVi: "Nhìn sở thú kìa!", page: "42",
      note: "Sing it slowly. Choose the missing word in each line.", noteVi: "Hát chậm. Chọn từ còn thiếu ở mỗi dòng.",
      source: "Our own practice song, not the book’s song. Sing the book’s song with its own audio.", sourceVi: "Bài hát luyện tập tự viết, không phải bài hát trong sách.",
      listenFor: ["climbing", "playing", "sleeping", "jumping"],
      lines: [
        { line: "What’s it doing? It’s ___ the tree.", answer: "climbing", vi: "Nó đang làm gì? Nó đang trèo cây.", image: img("climbing") },
        { line: "What’s it doing? It’s ___ with me.", answer: "playing", vi: "Nó đang làm gì? Nó đang chơi với tớ.", image: img("playing") },
        { line: "What are they doing? They’re ___ in the sun.", answer: "sleeping", vi: "Chúng đang làm gì? Chúng đang ngủ dưới nắng.", image: img("sleeping") },
        { line: "What are they doing? They’re ___. What fun!", answer: "jumping", vi: "Chúng đang làm gì? Chúng đang nhảy. Vui quá!", image: img("jumping") },
      ],
    },
    oops: { wrong: "What they are doing?", right: "What are they doing?", tip: "In a question, are comes before they.", tipVi: "Trong câu hỏi, are đứng trước they." },
  };

  /* ================= Lesson 4: or and aw ================= */
  const L4 = {
    id: "4", title: "or and aw", titleVi: "Âm or và aw", sub: "Two spellings, one long sound", subVi: "Hai cách viết, một âm dài", page: "43", cols: 3, stop: img("horse"),
    words: [
      W("fork", "cái nĩa", "I’ve got a fork.", "Tớ có một cái nĩa."),
      W("horse", "con ngựa", "The horse is eating.", "Con ngựa đang ăn."),
      W("corn", "bắp ngô", "It likes corn.", "Nó thích ăn ngô."),
      W("straw", "rơm", "The horse is on the straw.", "Con ngựa đứng trên rơm."),
      W("paw", "bàn chân thú", "Look at its paw.", "Nhìn bàn chân của nó kìa."),
      W("yawn", "ngáp", "The lion is yawning.", "Con sư tử đang ngáp."),
    ],
    sounds: [
      { key: "or", say: "or", vi: "chữ or", words: ["fork", "horse", "corn"] },
      { key: "aw", say: "aw", vi: "chữ aw", words: ["straw", "paw", "yawn"] },
    ],
    grammar: {
      title: "The sound in fork and paw", titleVi: "Âm trong fork và paw",
      steps: [
        { step: "Step 1 · or · Chữ or", title: "or", titleVi: "fork, horse, corn", formula: "f + or + k",
          arrows: [["f · or · k", "fork", "Ghép ba phần lại thành một từ."], ["c · or · n", "corn", "or nằm ở giữa từ."], ["h · or · se", "horse", "or đọc là âm o dài."]],
          en: "The letters or make one long sound.", vi: "Hai chữ or đọc thành một âm o dài.", images: [img("fork"), img("horse"), img("corn")],
          examples: [["a fork", "một cái nĩa"], ["a horse", "một con ngựa"], ["some corn", "một ít ngô"]] },
        { step: "Step 2 · aw · Chữ aw", title: "aw", titleVi: "straw, paw, yawn", formula: "p + aw",
          arrows: [["p · aw", "paw", "aw nằm ở cuối từ."], ["s · t · r · aw", "straw", "Ba chữ đầu đọc liền nhau."], ["y · aw · n", "yawn", "aw đọc giống or."]],
          en: "The letters aw make the same sound.", vi: "Hai chữ aw cũng đọc như vậy.", images: [img("straw"), img("paw"), img("yawn")],
          examples: [["a paw", "một bàn chân thú"], ["some straw", "một ít rơm"], ["a big yawn", "một cái ngáp to"]] },
      ],
      slides: [
        { step: 1, image: img("fork"), top: "Listen: or", build: [["[plain:f]", "f"], ["[key:or]", "âm o dài"], ["[plain:k]", "k"]], vi: "fork: cái nĩa", say: "f, or, k. fork." },
        { step: 1, image: img("corn"), top: "Listen: or", build: [["[plain:c]", "c"], ["[key:or]", "âm o dài"], ["[plain:n]", "n"]], vi: "corn: bắp ngô", say: "c, or, n. corn." },
        ask(1, "[plain:h] [key:__] [plain:se]", "[plain:h] [key:or] [plain:se]", "Chữ nào còn thiếu trong con ngựa?", "horse: con ngựa", "horse"),
        { step: 2, image: img("paw"), top: "Listen: aw", build: [["[plain:p]", "p"], ["[key:aw]", "âm o dài"]], vi: "paw: bàn chân thú", say: "p, aw. paw." },
        { step: 2, image: img("yawn"), top: "Listen: aw", build: [["[plain:y]", "y"], ["[key:aw]", "âm o dài"], ["[plain:n]", "n"]], vi: "yawn: ngáp", say: "y, aw, n. yawn." },
        { step: 2, bad: "strow", line: "[plain:str][key:aw]", vi: "Rơm viết là straw." },
        ask(2, "[plain:str] [key:__]", "[plain:str] [key:aw]", "Chữ nào còn thiếu trong rơm?", "straw: rơm", "straw"),
      ],
    },
    chant: {
      title: "The horse chant", titleVi: "Bài đọc nhịp chú ngựa", page: "43",
      source: "Our own practice chant, not the book’s.", sourceVi: "Bài đọc nhịp tự viết, không phải bài trong sách.",
      lines: [["A horse, a horse, with a fork and corn.", "Một con ngựa, một con ngựa, với nĩa và ngô."],
        ["Or, or, or! Corn in the morn.", "Or, or, or! Ngô buổi sáng."],
        ["A paw, a paw, on the yellow straw.", "Một bàn chân, một bàn chân, trên rơm vàng."],
        ["Aw, aw, aw! A yawn and a paw.", "Aw, aw, aw! Một cái ngáp và một bàn chân."]],
    },
    oops: { wrong: "strow", right: "straw", tip: "straw is spelled with aw.", tipVi: "straw viết với aw." },
  };

  /* ================= Lesson 5: The Lion and the Mouse ================= */
  const L5 = {
    id: "5", title: "The Lion and the Mouse", titleVi: "Sư tử và chuột nhắt", sub: "Read an old fable and name the feelings", subVi: "Đọc truyện ngụ ngôn và gọi tên cảm xúc", page: "44", cols: 3, stop: img("read-6"),
    words: [
      W("angry", "tức giận", "The lion is angry.", "Con sư tử đang tức giận."),
      W("scared", "sợ hãi", "The mouse is scared.", "Con chuột đang sợ."),
      W("free", "được tự do", "Now the lion is free.", "Giờ sư tử được tự do."),
      W("sorry", "xin lỗi", "I’m sorry.", "Tớ xin lỗi."),
      W("funny", "buồn cười", "You’re funny!", "Bạn buồn cười quá!"),
      W("kind", "tốt bụng", "You’re very kind.", "Bạn thật tốt bụng."),
    ],
    reading: {
      title: "The Lion and the Mouse", titleVi: "Sư tử và chuột nhắt", topic: "Can a small mouse help a big lion?", topicVi: "Chuột nhỏ có giúp được sư tử to không?",
      source: "An old Aesop fable, told again in our own words for this page. Not the book’s text.", sourceVi: "Truyện ngụ ngôn Aesop, kể lại bằng lời của trang này. Không phải bản trong sách.",
      paras: [
        { image: img("read-1"), en: "A big lion is sleeping. A little mouse is running on his nose.", vi: "Một con sư tử to đang ngủ. Một chú chuột nhỏ đang chạy trên mũi nó." },
        { image: img("read-2"), en: "The lion wakes up. He is angry. “What are you doing?” he says.", vi: "Sư tử thức dậy. Nó tức giận. “Ngươi đang làm gì vậy?” nó nói." },
        { image: img("read-3"), en: "The mouse is scared. “I’m sorry!” she says. “Let me go. I can help you one day.”", vi: "Chuột sợ hãi. “Cháu xin lỗi!” chuột nói. “Thả cháu đi. Một ngày nào đó cháu sẽ giúp bác.”" },
        { image: img("read-4"), en: "The lion laughs. “You’re funny!” he says. Now the mouse is free.", vi: "Sư tử cười. “Ngươi buồn cười quá!” nó nói. Giờ chuột được tự do." },
        { image: img("read-5"), en: "One day, the lion is in a net. He can’t get out. He is scared.", vi: "Một ngày nọ, sư tử mắc lưới. Nó không ra được. Nó sợ." },
        { image: img("read-6"), en: "The mouse bites the net. The lion is free! “You’re very kind,” he says.", vi: "Chuột cắn đứt lưới. Sư tử được tự do! “Cháu thật tốt bụng,” nó nói." },
      ],
      who: [
        { line: "I’m angry.", vi: "Tớ đang giận.", answer: "the lion", proof: "He is angry.", part: 2 },
        { line: "I’m scared. I’m very small.", vi: "Tớ sợ. Tớ nhỏ xíu.", answer: "the mouse", proof: "The mouse is scared.", part: 3 },
        { line: "I’m in a net. I can’t get out.", vi: "Tớ mắc lưới. Tớ không ra được.", answer: "the lion", proof: "the lion is in a net", part: 5 },
        { line: "I’m kind. I bite the net.", vi: "Tớ tốt bụng. Tớ cắn lưới.", answer: "the mouse", proof: "The mouse bites the net.", part: 6 },
      ],
    },
    grammar: {
      title: "How does he feel?", titleVi: "Bạn ấy cảm thấy thế nào?",
      steps: [
        { step: "Step 1 · Say · Nói cảm xúc", title: "He’s angry. She’s scared.", titleVi: "Bạn ấy đang …", formula: "He’s / She’s + feeling",
          arrows: [["lion", "He’s", "Sư tử trong truyện → he."], ["mouse", "She’s", "Chuột trong truyện → she."], ["He is", "He’s", "He is viết ngắn là He’s."]],
          en: "Use He’s or She’s and a feeling word.", vi: "Dùng He’s hoặc She’s và một từ chỉ cảm xúc.", images: [img("angry"), img("scared")],
          examples: [["He’s angry.", "Bạn ấy đang giận."], ["She’s scared.", "Bạn ấy đang sợ."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Is he scared?", titleVi: "Bạn ấy có sợ không?", formula: "Is + he / she + feeling?",
          arrows: [["He is scared.", "Is he scared?", "Đưa Is lên đầu để hỏi."], ["Is he scared?", "Yes, he is.", "Trả lời ngắn: he đứng trước is."]],
          en: "Put Is first to ask about a feeling.", vi: "Đưa Is lên đầu để hỏi về cảm xúc.", image: img("read-5"),
          examples: [["Is he scared? Yes, he is.", "Nó có sợ không? Có."], ["Is she angry? No, she isn’t.", "Nó có giận không? Không."]] },
      ],
      slides: [
        { step: 1, image: img("read-2"), top: "The lion", build: [["[who:He’s]", "Nó"], ["[key:angry].", "tức giận"]], vi: "Nó đang tức giận." },
        { step: 1, image: img("read-3"), top: "The mouse", build: [["[who:She’s]", "Nó"], ["[key:scared].", "sợ hãi"]], vi: "Nó đang sợ." },
        ask(1, "[plain:The lion is laughing.] [who:He’s] [key:…]", "[who:He’s] [key:happy].", "Sư tử đang cười. Nó thế nào?", "Nó đang vui.", "read-4"),
        { step: 2, image: img("read-5"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "nó"], ["[key:scared]?", "đang sợ"]], vi: "Nó có sợ không?" },
        ask(2, "[be:Is] [who:he] [key:scared]? [plain:(the lion in the net)]", "[plain:Yes,] [who:he] [be:is].", "Sư tử mắc lưới có sợ không?", "Có.", "read-5"),
        ask(2, "[be:Is] [who:she] [key:angry]? [plain:(the kind mouse)]", "[plain:No,] [who:she] [be:isn’t].", "Chuột có giận không?", "Không.", "read-6"),
      ],
    },
    oops: { right: "Small friends can be big helpers.", rightVi: "Bạn nhỏ cũng giúp được việc lớn.", tip: "Be kind to everyone.", tipVi: "Hãy tử tế với mọi người.", image: img("read-6") },
  };

  /* ================= Lesson 6: listen, speak and write ================= */
  const L6 = {
    id: "6", title: "Listen, say and write", titleVi: "Nghe, nói và viết", sub: "Find the picture, then write an animal card", subVi: "Tìm đúng tranh rồi viết thẻ con vật", page: "45", cols: 3, stop: img("frame-1"),
    words: [
      W("banana", "quả chuối", "It’s eating a banana.", "Nó đang ăn chuối."),
      W("tree", "cái cây", "It’s sitting in a tree.", "Nó đang ngồi trên cây."),
      W("rock", "tảng đá", "They’re sleeping on a rock.", "Chúng đang ngủ trên tảng đá."),
      W("water", "nước", "It’s drinking water.", "Nó đang uống nước."),
      W("grass", "bãi cỏ", "They’re running on the grass.", "Chúng đang chạy trên cỏ."),
      W("leaves", "lá cây", "It’s eating leaves.", "Nó đang ăn lá."),
    ],
    listening: {
      title: "Which picture?", titleVi: "Bức tranh nào?",
      note: "Listen, then tap the picture that matches.", noteVi: "Nghe rồi chạm vào bức tranh đúng.",
      source: "Our own listening clues, read aloud by the browser. Not the book’s recording.", sourceVi: "Câu gợi ý tự viết, trình duyệt đọc. Không phải băng của sách.",
      frames: [
        { image: img("frame-1"), en: "The monkey is sitting in the tree. It’s eating a banana.", vi: "Con khỉ đang ngồi trên cây. Nó đang ăn chuối." },
        { image: img("frame-2"), en: "The camel is drinking water.", vi: "Con lạc đà đang uống nước." },
        { image: img("frame-3"), en: "The lizards are sleeping on a rock.", vi: "Những con thằn lằn đang ngủ trên đá." },
        { image: img("frame-4"), en: "The penguins are jumping into the water.", vi: "Chim cánh cụt đang nhảy xuống nước." },
        { image: img("frame-5"), en: "The zebras are running on the grass.", vi: "Ngựa vằn đang chạy trên cỏ." },
        { image: img("frame-6"), en: "The kangaroo is eating leaves.", vi: "Chuột túi đang ăn lá." },
      ],
    },
    writing: {
      title: "My animal fact card", titleVi: "Thẻ con vật của em", page: "46",
      note: "Choose, then copy your card into your notebook.", noteVi: "Chọn xong thì chép thẻ vào vở.",
      image: img("fact-card"),
      slots: [
        { frame: "This is a ___.", vi: "Đây là một …", choices: ["monkey", "penguin", "camel", "zebra"] },
        { frame: "It’s ___.", vi: "Nó đang …", choices: ["eating", "sleeping", "running", "swimming"] },
        { frame: "It likes ___.", vi: "Nó thích …", choices: ["bananas", "fish", "leaves", "grass"] },
      ],
    },
    grammar: {
      title: "Speech marks", titleVi: "Dấu ngoặc kép",
      steps: [
        { step: "Step 1 · Marks · Dấu lời nói", title: "“Help!”", titleVi: "Ngoặc kép bao lời nói", formula: "“ + words + ”",
          arrows: [["Help!", "“Help!”", "Lời nói ra → đặt trong dấu ngoặc kép."], ["I’m sorry.", "“I’m sorry.”", "Dấu chấm nằm bên trong."]],
          en: "Speech marks go around the words someone says.", vi: "Dấu ngoặc kép bao quanh lời nhân vật nói.", image: img("read-3"),
          examples: [["“Help!”", "“Cứu với!”"], ["“I’m sorry.”", "“Tớ xin lỗi.”"]] },
        { step: "Step 2 · Who · Ai nói", title: "“Help!” says the lion.", titleVi: "Ghi thêm ai nói", formula: "“ words ” + says + who",
          arrows: [["“Help!”", "“Help!” says the lion.", "Thêm says và tên người nói phía sau."], ["“Run.”", "“Run,” says Mai.", "Dấu chấm đổi thành dấu phẩy khi còn viết tiếp."]],
          en: "Then write who says it.", vi: "Sau đó viết ai là người nói.", image: img("read-5"),
          examples: [["“Help!” says the lion.", "“Cứu với!” sư tử nói."], ["“I can help,” says the mouse.", "“Cháu giúp được,” chuột nói."]] },
      ],
      slides: [
        { step: 1, image: img("read-5"), top: "Words someone says", build: [["[key:“]", "mở ngoặc"], ["[plain:Help!]", "Cứu với!"], ["[key:”]", "đóng ngoặc"]], vi: "Lời nói đặt giữa hai dấu ngoặc kép." },
        ask(1, "[plain:I’m scared.]", "[key:“][plain:I’m scared.][key:”]", "Đặt dấu ngoặc kép cho câu này.", "“Tớ sợ.”", "scared"),
        { step: 2, image: img("read-5"), top: "Who says it?", build: [["[plain:“Help!”]", "“Cứu với!”"], ["[be:says]", "nói"], ["[who:the lion].", "sư tử"]], vi: "“Cứu với!” sư tử nói." },
        { step: 2, bad: "Help says the lion.", line: "[plain:“Help!”] [be:says] [who:the lion].", vi: "Lời nói phải nằm trong ngoặc kép." },
        ask(2, "[plain:I can help.] [who:(the mouse)]", "[plain:“I can help,”] [be:says] [who:the mouse].", "Viết câu có ngoặc kép và người nói.", "“Cháu giúp được,” chuột nói.", "kind"),
      ],
    },
    oops: { wrong: "Help says the lion.", right: "“Help!” says the lion.", tip: "Put speech marks around the words said.", tipVi: "Đặt dấu ngoặc kép quanh lời nói." },
  };

  const lessons = [L1, L2, L3, L4, L5, L6];

  /* ---------- the big review ---------- */
  const collectWords = [
    ["penguin", "chim cánh cụt"], ["zebra", "ngựa vằn"], ["monkey", "con khỉ"], ["kangaroo", "chuột túi"], ["camel", "lạc đà"], ["lizard", "thằn lằn"],
    ["flamingo", "chim hồng hạc"], ["crocodile", "cá sấu"], ["jumping", "đang nhảy"], ["climbing", "đang leo trèo"], ["horse", "con ngựa"], ["kind", "tốt bụng"],
  ].map(([word, vi]) => ({ word, vi, image: img(word) }));

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What animal is it?", answer: "a penguin", options: ["a penguin", "a camel", "a lizard"], image: "assets/img/penguin.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What animal is it?", answer: "a zebra", options: ["a zebra", "a kangaroo", "a flamingo"], image: "assets/img/zebra.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What animal is it?", answer: "a kangaroo", options: ["a kangaroo", "a monkey", "a crocodile"], image: "assets/img/kangaroo.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "What animal is it?", answer: "a camel", options: ["a camel", "a penguin", "a zebra"], image: "assets/img/camel.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "It’s pink and it stands on one leg. What is it?", answer: "a flamingo", options: ["a flamingo", "a penguin", "a lizard"] },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "It’s long and green. It has a very big mouth. What is it?", answer: "a crocodile", options: ["a crocodile", "a camel", "a monkey"] },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "They’re ___. (two)", answer: "lizards", options: ["lizards", "lizard", "a lizard"], image: "assets/img/lizard.webp" },
    { id: "l1-08", lesson: "1", mode: "tf", prompt: "True or False: It’s a monkey.", answer: "True", image: "assets/img/monkey.webp" },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: It’s a crocodile.", answer: "True", image: "assets/img/crocodile.webp" },
    { id: "l1-10", lesson: "1", mode: "mc", prompt: "What does the monkey have?", passage: "Bin: Oh no! My cap! Mai: The monkey has got it! Mai: What’s it doing? Bin: It’s wearing my cap!", answer: "Bin’s cap", options: ["Bin’s cap", "a banana", "Mai’s bag"], hint: "Oh no! My …!" },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "What are the penguins doing?", passage: "Mai: Look, Bin! Penguins! Bin: They’re swimming!", answer: "They’re swimming.", options: ["They’re swimming.", "They’re eating.", "They’re sleeping."], hint: "Read what Bin says." },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "It has a long tail and it likes bananas. It’s a ___. (con khỉ)", answer: "monkey", image: "assets/img/monkey.webp", accept: ["monkey"] },
    { id: "l1-13", lesson: "1", mode: "scramble", prompt: "Make a sentence.", answer: "It’s a funny monkey.", words: ["It’s", "a", "funny", "monkey."], image: "assets/img/monkey.webp" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "___ it eating a banana?", answer: "Is", options: ["Is", "Are", "Am"], image: "assets/img/eating.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "___ they swimming?", answer: "Are", options: ["Are", "Is", "Am"], image: "assets/img/swimming.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "Is it sleeping? Yes, ___.", answer: "it is", options: ["it is", "it isn’t", "they are"], image: "assets/img/sleeping.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "Is it eating? No, ___. It’s drinking.", answer: "it isn’t", options: ["it isn’t", "it is", "they aren’t"], image: "assets/img/drinking.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "Are they swimming? Yes, ___.", answer: "they are", options: ["they are", "they aren’t", "it is"], image: "assets/img/swimming.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "What is the monkey doing?", answer: "It’s climbing.", options: ["It’s climbing.", "It’s swimming.", "It’s sleeping."], image: "assets/img/climbing.webp" },
    { id: "l2-07", lesson: "2", mode: "tf", prompt: "True or False: The kangaroo is jumping.", answer: "True", image: "assets/img/jumping.webp" },
    { id: "l2-08", lesson: "2", mode: "tf", prompt: "True or False: The lizard is jumping.", answer: "False", image: "assets/img/sleeping.webp" },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "swim → ___", answer: "swimming", accept: ["swimming"], image: "assets/img/swimming.webp", hint: "Double the m." },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "Are ___ jumping? Yes, they are.", answer: "they", accept: ["they"], image: "assets/img/jumping.webp", hint: "Two or more animals." },
    { id: "l2-11", lesson: "2", mode: "scramble", prompt: "Make a sentence.", answer: "Is it drinking?", words: ["Is", "it", "drinking?"], image: "assets/img/drinking.webp" },
    { id: "l2-12", lesson: "2", mode: "scramble", prompt: "Make a sentence.", answer: "No, they aren’t.", words: ["No,", "they", "aren’t."], image: "assets/img/swimming.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "What’s it doing?", answer: "It’s standing.", options: ["It’s standing.", "It’s flying.", "It’s sleeping."], image: "assets/img/standing.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "What are they doing?", answer: "They’re running.", options: ["They’re running.", "They’re swimming.", "They’re sleeping."], image: "assets/img/running.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "What are they doing?", answer: "They’re flying.", options: ["They’re flying.", "They’re sitting.", "They’re eating."], image: "assets/img/flying.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "What’s it doing?", answer: "It’s walking.", options: ["It’s walking.", "It’s flying.", "It’s jumping."], image: "assets/img/walking.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "___ are they doing?", answer: "What", options: ["What", "Is", "Are"], image: "assets/img/playing.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "What ___ it doing?", answer: "is", options: ["is", "are", "am"], image: "assets/img/sitting.webp" },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Is it flying? No, it isn’t. ___ sitting.", answer: "It’s", options: ["It’s", "They’re", "Its"], image: "assets/img/sitting.webp" },
    { id: "l3-08", lesson: "3", mode: "tf", prompt: "True or False: The monkey is sitting.", answer: "True", image: "assets/img/sitting.webp" },
    { id: "l3-09", lesson: "3", mode: "tf", prompt: "True or False: The penguins are flying.", answer: "False", image: "assets/img/playing.webp" },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "run → ___", answer: "running", accept: ["running"], image: "assets/img/running.webp", hint: "Double the n." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "They’re = they ___", answer: "are", accept: ["are"], image: "assets/img/flying.webp" },
    { id: "l3-12", lesson: "3", mode: "scramble", prompt: "Make a sentence.", answer: "What are they doing?", words: ["What", "are", "they", "doing?"], image: "assets/img/running.webp" },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Make a sentence.", answer: "It’s standing on one leg.", words: ["It’s", "standing", "on", "one", "leg."], image: "assets/img/standing.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "Which word has or?", answer: "corn", options: ["corn", "paw", "yawn"], image: "assets/img/corn.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "Which word has or?", answer: "horse", options: ["horse", "straw", "paw"], image: "assets/img/horse.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "Which word has aw?", answer: "straw", options: ["straw", "fork", "corn"], image: "assets/img/straw.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Which word has aw?", answer: "yawn", options: ["yawn", "horse", "fork"], image: "assets/img/yawn.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "Choose the letters: f__k", answer: "or", options: ["or", "aw", "oa"], image: "assets/img/fork.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Choose the letters: p__", answer: "aw", options: ["aw", "or", "ow"], image: "assets/img/paw.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word has the same sound as paw?", answer: "yawn", options: ["yawn", "fork", "corn"], image: "assets/img/paw.webp", hint: "aw" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which letters are in the word? str _ _", answer: "aw", options: ["aw", "or", "ow"], image: "assets/img/straw.webp" },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "The horse eats ___. It’s yellow. (ngô)", answer: "corn", image: "assets/img/corn.webp", accept: ["corn"] },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "horse", accept: ["horse"], image: "assets/img/horse.webp", hint: "It can run fast. It has or." },
    { id: "l4-11", lesson: "4", mode: "blank", prompt: "Write the word.", answer: "fork", accept: ["fork"], image: "assets/img/fork.webp", hint: "You eat with it. It has or." },
    { id: "l4-12", lesson: "4", mode: "scramble", prompt: "Make a sentence.", answer: "Look at its paw.", words: ["Look", "at", "its", "paw."], image: "assets/img/paw.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "The lion wakes up. How does he feel?", passage: "A big lion is sleeping. A little mouse is running on his nose. The lion wakes up. He is angry. “What are you doing?” he says.", answer: "angry", options: ["angry", "scared", "happy"], hint: "Read: He is …" },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "The lion is angry. How does the mouse feel?", passage: "The mouse is scared. “I’m sorry!” she says. “Let me go. I can help you one day.”", answer: "scared", options: ["scared", "funny", "angry"], hint: "Read the first sentence." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Who is in the net?", passage: "One day, the lion is in a net. He can’t get out. He is scared.", answer: "the lion", options: ["the lion", "the mouse", "the monkey"] },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Who bites the net?", passage: "The mouse bites the net. The lion is free! “You’re very kind,” he says.", answer: "the mouse", options: ["the mouse", "the lion", "the camel"] },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What does the mouse say to the lion?", passage: "The mouse is scared. “I’m sorry!” she says. “Let me go. I can help you one day.”", answer: "I’m sorry!", options: ["I’m sorry!", "I’m angry!", "You’re funny!"], hint: "Look for “ ”." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Why does the lion laugh?", passage: "The mouse is scared. “I’m sorry!” she says. “Let me go. I can help you one day.” The lion laughs. “You’re funny!” he says. Now the mouse is free.", answer: "He thinks the mouse is funny.", options: ["He thinks the mouse is funny.", "He is in a net.", "He is sorry."], hint: "Read what the lion says." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What happens after the mouse bites the net?", passage: "The mouse bites the net. The lion is free! “You’re very kind,” he says.", answer: "The lion is free.", options: ["The lion is free.", "The lion is angry.", "The mouse is in the net."], hint: "Read the second sentence." },
    { id: "l5-08", lesson: "5", mode: "tf", prompt: "True or False: A little mouse is running on the lion’s nose.", passage: "A big lion is sleeping. A little mouse is running on his nose.", answer: "True", image: "assets/img/read-1.webp" },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: The lion bites the net.", passage: "The mouse bites the net. The lion is free! “You’re very kind,” he says.", answer: "False", image: "assets/img/read-6.webp" },
    { id: "l5-10", lesson: "5", mode: "mc", prompt: "Who is kind at the end?", passage: "The mouse bites the net. The lion is free! “You’re very kind,” he says.", answer: "the mouse", options: ["the mouse", "the lion", "the monkey"], hint: "The lion says, “You’re …”" },
    { id: "l5-11", lesson: "5", mode: "blank", prompt: "The mouse helps the lion. She is very ___. (tốt bụng)", answer: "kind", image: "assets/img/kind.webp", accept: ["kind"] },
    { id: "l5-12", lesson: "5", mode: "scramble", prompt: "Make a sentence.", answer: "The mouse is scared.", words: ["The", "mouse", "is", "scared."], image: "assets/img/scared.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What is it doing?", answer: "It’s drinking water.", options: ["It’s drinking water.", "It’s eating leaves.", "It’s sleeping."], image: "assets/img/frame-2.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "Which sentence matches?", answer: "The monkey is eating a banana.", options: ["The monkey is eating a banana.", "The monkey is drinking water.", "The monkey is swimming."], image: "assets/img/frame-1.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Which sentence matches?", answer: "The zebras are running.", options: ["The zebras are running.", "The zebras are sleeping.", "The zebras are flying."], image: "assets/img/frame-5.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "“Help!” says the lion.", options: ["“Help!” says the lion.", "Help says the lion.", "“Help says” the lion."], hint: "“ ” go around the lion’s words." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Which words need “ ”? I can help, says the mouse.", answer: "I can help", options: ["I can help", "says", "the mouse"], hint: "What does the mouse say?" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "“I’m sorry,” says the mouse.", options: ["“I’m sorry,” says the mouse.", "I’m sorry, “says the mouse.”", "“I’m sorry, says the mouse.”"], hint: "“ ” go around the mouse’s words." },
    { id: "l6-07", lesson: "6", mode: "tf", prompt: "True or False: The lizards are swimming.", answer: "False", image: "assets/img/frame-3.webp" },
    { id: "l6-08", lesson: "6", mode: "blank", prompt: "“Run,” ___ Mai.", answer: "says", accept: ["says"], image: "assets/img/tree.webp" },
    { id: "l6-09", lesson: "6", mode: "blank", prompt: "The monkey is sitting in the ___.", answer: "tree", accept: ["tree"], image: "assets/img/tree.webp", hint: "It has leaves." },
    { id: "l6-10", lesson: "6", mode: "scramble", prompt: "Make a sentence.", answer: "The kangaroo is eating leaves.", words: ["The", "kangaroo", "is", "eating", "leaves."], image: "assets/img/frame-6.webp" },
    { id: "l6-11", lesson: "6", mode: "scramble", prompt: "Make a sentence.", answer: "The camel is drinking water.", words: ["The", "camel", "is", "drinking", "water."], image: "assets/img/frame-2.webp" },
    /* mixed */
    { id: "lm-01", lesson: "mix", mode: "mc", prompt: "___ the monkey eating a banana?", answer: "Is", options: ["Is", "Are", "Does"], image: "assets/img/eating.webp" },
    { id: "lm-02", lesson: "mix", mode: "mc", prompt: "What ___ the zebras doing?", answer: "are", options: ["are", "is", "am"], image: "assets/img/running.webp" },
    { id: "lm-03", lesson: "mix", mode: "mc", prompt: "Which animal likes water and has a long mouth?", answer: "crocodile", options: ["crocodile", "camel", "zebra"], image: "assets/img/crocodile.webp" },
    { id: "lm-04", lesson: "mix", mode: "tf", prompt: "True or False: A kangaroo can jump.", answer: "True", image: "assets/img/jumping.webp" },
    { id: "lm-05", lesson: "mix", mode: "mc", prompt: "Which word has aw?", answer: "paw", options: ["paw", "fork", "horse"], image: "assets/img/paw.webp" },
    { id: "lm-06", lesson: "mix", mode: "blank", prompt: "Are they sleeping? No, they ___.", answer: "aren’t", accept: ["aren't", "aren’t", "are not"], image: "assets/img/swimming.webp" },
    { id: "lm-07", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "What’s it doing?", image: "assets/img/climbing.webp", words: ["What’s", "it", "doing?"] },
    { id: "lm-08", lesson: "mix", mode: "scramble", prompt: "Make a sentence.", answer: "They’re penguins.", words: ["They’re", "penguins."], image: "assets/img/penguin.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff3-unit5-zoo-watch", title: "Zoo Watch", titleWords: ["Zoo", "Watch"], course: "Family and Friends 3, Unit 5" },
    design: {
      concept: "a tropical folk-painted zoo seen through wooden window shutters: the child is the junior zoo watcher, asks what each animal is doing and opens the shutters to check",
      navigation: "the keeper’s round: a painted timetable of six watch times down the side (a row on phones), then the window wall, the question basket and the games",
      signature: "wooden shutters that open: words can be hidden and guessed, the sentence maker checks a guess by opening them, and the big review opens a wall of twelve windows",
      fonts: ["Coiny", "Andika"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["wooden shutters", "keeper’s timetable", "folk-painted plants"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A tropical zoo painted in folk style, with a monkey in a tree, penguins in a pool and two children watching through an open wooden shutter",
      line: "Look through the windows. What are the animals doing?", lineVi: "Nhìn qua các ô cửa. Các con vật đang làm gì?", start: "Start the watch", focus: "50% 50%" },
    guide: { name: "Keeper Tam", image: img("keeper"), alt: "Keeper Tam, the zookeeper, waving", hello: "Open every window and tell me what you see!", helloVi: "Mở hết các ô cửa và kể cho chú nghe em thấy gì nhé!" },
    lessons,
    questions: QUESTIONS,
    final: {
      intro: "Open all twelve windows by answering questions from the whole unit.", introVi: "Trả lời câu hỏi cả bài để mở đủ mười hai ô cửa.",
      stop: img("hero"),
      summary: [
        { lesson: "Meet the animals", lessonVi: "Làm quen các con vật", cue: "What’s this?", cueVi: "Đây là con gì?", reply: "It’s a monkey.", replyVi: "Đó là con khỉ.", key: "One: It’s a … / Many: They’re …s", keyVi: "Một con: It’s a … / Nhiều con: They’re …s" },
        { lesson: "Is it eating?", lessonVi: "Nó đang ăn phải không?", cue: "Is it eating?", cueVi: "Nó đang ăn phải không?", reply: "Yes, it is.", replyVi: "Đúng vậy.", key: "Is it …? · Are they …?", keyVi: "Một con: Is it · Nhiều con: Are they" },
        { lesson: "What’s it doing?", lessonVi: "Nó đang làm gì?", cue: "What are they doing?", cueVi: "Chúng đang làm gì?", reply: "They’re running.", replyVi: "Chúng đang chạy.", key: "What’s it doing? · What are they doing?", keyVi: "Một con: What’s it · Nhiều con: What are they" },
        { lesson: "or and aw", lessonVi: "Âm or và aw", cue: "fork · horse · corn", cueVi: "nĩa · ngựa · ngô", reply: "straw · paw · yawn", replyVi: "rơm · bàn chân · ngáp", key: "or and aw make one long sound.", keyVi: "or và aw đọc thành một âm dài." },
        { lesson: "The Lion and the Mouse", lessonVi: "Sư tử và chuột nhắt", cue: "Is he scared?", cueVi: "Nó có sợ không?", reply: "Yes, he is.", replyVi: "Có.", key: "angry · scared · free · sorry · funny · kind", keyVi: "giận · sợ · tự do · xin lỗi · buồn cười · tốt bụng" },
        { lesson: "Listen, say and write", lessonVi: "Nghe, nói và viết", cue: "Where is the monkey?", cueVi: "Con khỉ ở đâu?", reply: "It’s sitting in the tree.", replyVi: "Nó đang ngồi trên cây.", key: "“Help!” says the lion.", keyVi: "Lời nói đặt trong dấu ngoặc kép." },
      ],
      stories: [
        { title: "A funny monkey", titleVi: "Chú khỉ ngộ nghĩnh", right: ["Bin", "Keeper Tam"], lines: L1.story.panels.flatMap((p) => p.lines) },
      ],
    },
    collect: {
      lock: "shutters", items: collectWords,
      board: "{n} of {total} windows open", boardVi: "Đã mở {n}/{total} ô cửa",
      got: "You opened the {word} window!", gotVi: "Em đã mở ô cửa {vi}!",
      all: "Every window is open. Great watching!", allVi: "Mở hết các ô cửa rồi. Quan sát giỏi lắm!",
      some: "Keep watching.", someVi: "Tiếp tục quan sát nhé.", again: "Close the windows and watch again", againVi: "Đóng cửa, chơi lại",
      how: "Answer to open the next window.", howVi: "Trả lời để mở ô cửa tiếp theo.", finish: "Watch finished", cheerAll: "Top zoo watcher!", cheerSome: "Good watching!",
    },
  };
})();
