/* Hooray Sports Day, Family and Friends 2 Unit 15 “Good job!” (Student Book pages 120–125).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/sports.js.
   Words and patterns follow the book and the class Reminder sheets; the two stories and the chants are original.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word bib: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the bib's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#6e2113", accent1: "#ffd23f", accent2: "#2f7d12", accent3: "#63c5ea", accent4: "#1d5fd6", paper: "#fbf7ec", ink: "#14213a" };

  /* ---------- the two original stories ---------- */
  const sportsStory = {
    title: "It’s sports day!", titleVi: "Ngày hội thể thao!", right: ["Rosy", "Grace"],
    panels: [
      { image: img("story-1"), alt: "Rosy, Billy, Grace and Tim arrive at a sunny school sports field", lines: [
        ["Tim", "Look! It’s sports day!", "Nhìn kìa! Hôm nay là ngày hội thể thao!"],
        ["Rosy", "What a big field!", "Sân rộng thật!"]] },
      { image: img("story-2"), alt: "Billy points at a man with a flag and two women", lines: [
        ["Billy", "Who’s that man?", "Chú kia là ai vậy?"],
        ["Rosy", "He’s my dad. And those two women are our teachers.", "Bố tớ đấy. Còn hai cô kia là cô giáo của chúng mình."]] },
      { image: img("story-3"), alt: "Grace and Tim watch many children warming up", lines: [
        ["Grace", "Look at the children!", "Nhìn các bạn nhỏ kìa!"],
        ["Tim", "Wow! There are lots of children!", "Ôi! Nhiều bạn quá!"]] },
      { image: img("story-4"), alt: "Miss Lee calls everyone to the start line and they cheer", lines: [
        ["Miss Lee", "Men, women and children, are you ready?", "Các ông, các bà và các bé, đã sẵn sàng chưa?"],
        ["Grace", "Yes, we are! Hooray!", "Rồi ạ! Hoan hô!"]] },
    ],
  };
  const tale = {
    title: "Clover the carousel horse", titleVi: "Clover, chú ngựa gỗ quay vòng", right: ["Clover"],
    panels: [
      { image: img("tale-1"), alt: "A wooden horse called Clover goes round on a carousel full of children", lines: [
        ["Narrator", "Clover was a wooden horse on a carousel. There were lots of children.", "Clover là chú ngựa gỗ trên vòng quay. Có rất nhiều bạn nhỏ."]] },
      { image: img("tale-2"), alt: "At night the sad wooden horse looks at a green field", lines: [
        ["Narrator", "At night, there weren’t any children. Clover was sad.", "Ban đêm không còn bạn nhỏ nào. Clover buồn."],
        ["Clover", "I go round and round. I want to run!", "Mình cứ quay vòng vòng. Mình muốn chạy!"]] },
      { image: img("tale-3"), alt: "Clover closes his eyes and makes a wish under a bright star", lines: [
        ["Clover", "I wish I were a real horse!", "Ước gì mình là một chú ngựa thật!"]] },
      { image: img("tale-4"), alt: "In the morning Clover is a real horse standing on the grass", lines: [
        ["Narrator", "In the morning, Clover wasn’t a wooden horse. He was real!", "Sáng ra, Clover không còn là ngựa gỗ. Chú là ngựa thật!"]] },
      { image: img("tale-5"), alt: "Clover runs across the field while the children cheer", lines: [
        ["Children", "What a fast horse!", "Chú ngựa chạy nhanh quá!"],
        ["Clover", "I’m happy! Hooray!", "Mình vui quá! Hoan hô!"]] },
    ],
  };

  /* ---------- builder helpers ---------- */
  const groups = [
    { label: "teachers", vi: "cô giáo", image: img("some-teachers") },
    { label: "men", vi: "người đàn ông", image: img("men") },
    { label: "women", vi: "người phụ nữ", image: img("women") },
    { label: "children", vi: "bạn nhỏ", image: img("children") },
  ];
  const things = [["a ring", "ring", "cái nhẫn"], ["a king", "king", "nhà vua"], ["a swing", "swing", "cái xích đu"], ["a bank", "bank", "ngân hàng"], ["a sink", "sink", "bồn rửa"], ["a drink", "drink", "đồ uống"]];
  const places = [["first", "Rosy", "She", "nhất"], ["second", "Billy", "He", "nhì"], ["third", "Grace", "She", "ba"], ["fourth", "Tim", "He", "tư"]];
  const actions = [["running", "chạy"], ["jumping", "nhảy"], ["clapping", "vỗ tay"], ["drinking", "uống nước"]];

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 120) ---------- */
    {
      id: "1", title: "Meet the crowd", titleVi: "Làm quen khán giả", sub: "A man, two men. Who came to sports day?", subVi: "Một chú, hai chú. Ai đến ngày hội thể thao?",
      stop: img("children"), page: 120, cols: 3,
      story: sportsStory,
      words: [
        w("man", "người đàn ông", "man", "This is a man.", "Đây là một người đàn ông.", { tag: "one" }),
        w("men", "những người đàn ông", "men", "They’re men.", "Họ là những người đàn ông.", { tag: "many" }),
        w("woman", "người phụ nữ", "woman", "This is a woman.", "Đây là một người phụ nữ.", { tag: "one" }),
        w("women", "những người phụ nữ", "women", "There are two women.", "Có hai người phụ nữ.", { tag: "many" }),
        w("child", "đứa trẻ", "child", "This is a child.", "Đây là một đứa trẻ.", { tag: "one" }),
        w("children", "những đứa trẻ", "children", "They’re children.", "Họ là những đứa trẻ.", { tag: "many" }),
      ],
      grammar: { title: "One and many", titleVi: "Một và nhiều", steps: [
        { step: "Step 1 · man · đàn ông", title: "One man, two men", titleVi: "Một chú, hai chú", formula: "a + man → two + men",
          arrows: [["man", "men", "Nhiều người → a đổi thành e."], ["a man", "two men", "Từ này đổi chữ, không thêm s."]],
          en: "Change man to men for two or more.", vi: "Từ hai người trở lên, đổi man thành men.", images: [img("man"), img("men")],
          examples: [["This is a man.", "Đây là một người đàn ông."], ["These are two men.", "Đây là hai người đàn ông."]] },
        { step: "Step 2 · woman · phụ nữ", title: "One woman, two women", titleVi: "Một cô, hai cô", formula: "a + woman → two + women",
          arrows: [["woman", "women", "Nhiều người → a đổi thành e."], ["/ˈwʊmən/", "/ˈwɪmɪn/", "Chữ o cũng đọc khác: “uy-min”."]],
          en: "Change woman to women. It sounds different, too.", vi: "Đổi woman thành women. Cách đọc cũng đổi.", images: [img("woman"), img("women")],
          examples: [["This is a woman.", "Đây là một người phụ nữ."], ["These are two women.", "Đây là hai người phụ nữ."]] },
        { step: "Step 3 · child · trẻ em", title: "One child, three children", titleVi: "Một bé, ba bé", formula: "a + child → three + children",
          arrows: [["child", "children", "Nhiều bé → thêm ren."], ["a child", "three children", "Không nói childs."]],
          en: "Change child to children.", vi: "Đổi child thành children.", images: [img("child"), img("children")],
          examples: [["This is a child.", "Đây là một đứa trẻ."], ["These are three children.", "Đây là ba đứa trẻ."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Ask about a group", titleVi: "Hỏi về một nhóm người", formula: "What are these? → They’re + men / women / children",
          arrows: [["What’s this?", "What are these?", "Hỏi nhiều → dùng are these."], ["It’s a man.", "They’re men.", "Trả lời nhiều → They’re, bỏ a."]],
          en: "Answer with They’re and the word for many.", vi: "Trả lời bằng They’re cùng từ số nhiều.", image: img("men"),
          examples: [["What are these? They’re men.", "Đây là gì? Họ là những người đàn ông."]] },
      ], slides: [
        { step: 1, image: img("man"), top: "One", line: "[who:This] [be:is] [plain:a] [key:man]." , vi: "Đây là một người đàn ông." },
        { step: 1, image: img("men"), top: "Two", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:two]", "hai"], ["[key:men].", "người đàn ông"]], vi: "Đây là hai người đàn ông." },
        { step: 1, pair: ["man", "men"], vi: "a đổi thành e", say: "man. men." },
        { step: 2, image: img("women"), top: "Two women", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:two]", "hai"], ["[key:women].", "người phụ nữ"]], vi: "Đây là hai người phụ nữ." },
        { step: 2, pair: ["woman", "women"], vi: "một cô → nhiều cô", say: "woman. women." },
        { step: 3, image: img("children"), top: "Three children", build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[plain:three]", "ba"], ["[key:children].", "đứa trẻ"]], vi: "Đây là ba đứa trẻ." },
        { step: 3, image: img("children"), bad: "three childs", line: "[plain:three] [key:children]", vi: "Không thêm s vào child." },
        { step: 4, image: img("women"), top: "Ask", line: "[ask:What] [be:are] [who:these]?", line2: "[who:They|be:’re] [key:women].", vi: "Đây là gì? Họ là những người phụ nữ." },
        { step: 4, image: img("men"), ask: { q: "[ask:What] [be:are] [who:these]?", a: "[who:They|be:’re] [key:men]." }, vi: "Đây là gì?", aVi: "Họ là những người đàn ông." },
        { step: 3, image: img("child"), ask: { q: "[plain:one child, two] …?", a: "[plain:two] [key:children]" }, vi: "Một bé, hai …?", aVi: "hai đứa trẻ" },
      ] },
      oops: { wrong: "There are two mans.", right: "There are two men.", tip: "The word changes. Don’t add s.", tipVi: "Từ tự đổi dạng, không thêm s." },
    },

    /* ---------- Lesson 2 · Grammar (page 121) ---------- */
    {
      id: "2", title: "Who was there?", titleVi: "Ai đã ở đó?", sub: "There were some … and there weren’t any …", subVi: "Đã có vài … và đã không có … nào",
      stop: img("some-teachers"), page: 121, cols: 4,
      words: [
        w("some teachers", "vài cô giáo", "some-teachers", "There were some teachers.", "Đã có vài cô giáo.", { tag: "yes" }),
        w("some women", "vài người phụ nữ", "women", "There were some women.", "Đã có vài người phụ nữ.", { tag: "yes" }),
        w("two men", "hai người đàn ông", "men", "There were two men.", "Đã có hai người đàn ông.", { tag: "yes" }),
        w("not any children", "không có đứa trẻ nào", "empty-yard", "There weren’t any children.", "Đã không có đứa trẻ nào.", { tag: "no", say: "There weren’t any children." }),
      ],
      grammar: { title: "There were some …", titleVi: "Đã có vài …", steps: [
        { step: "Step 1 · Yes · Có", title: "There were some …", titleVi: "Đã có vài …", formula: "There were + some + teachers",
          arrows: [["There are", "There were", "Chuyện đã qua → are đổi thành were."], ["a teacher", "some teachers", "Vài người → some + từ số nhiều."]],
          en: "Use There were some for things you saw in the past.", vi: "Dùng There were some để nói đã có vài người.", image: img("some-teachers"),
          examples: [["There were some teachers.", "Đã có vài cô giáo."], ["There were some women.", "Đã có vài người phụ nữ."]] },
        { step: "Step 2 · No · Không", title: "There weren’t any …", titleVi: "Đã không có … nào", formula: "There weren’t + any + children",
          arrows: [["were", "weren’t", "Nói “không” → thêm n’t."], ["some", "any", "Câu phủ định → some đổi thành any."]],
          en: "Use weren’t any to say no people.", vi: "Dùng weren’t any để nói không có ai.", image: img("empty-yard"),
          examples: [["There weren’t any children.", "Đã không có đứa trẻ nào."], ["There weren’t any men.", "Đã không có người đàn ông nào."]] },
        { step: "Step 3 · How many? · Bao nhiêu?", title: "Ask how many", titleVi: "Hỏi số lượng", formula: "How many + men + were there? → There were + two + men",
          arrows: [["There were two men.", "How many men were there?", "Hỏi số lượng → How many đứng đầu."], ["some", "two", "Trả lời bằng con số."]],
          en: "Ask How many … were there? Answer with a number.", vi: "Hỏi How many … were there? rồi trả lời bằng số.", image: img("men"),
          examples: [["How many men were there?", "Đã có bao nhiêu người đàn ông?"], ["There were two men.", "Đã có hai người đàn ông."]] },
        { step: "Step 4 · Were there any? · Có ai không?", title: "Ask yes or no", titleVi: "Hỏi có hay không", formula: "Were there any + children? → No, there weren’t.",
          arrows: [["There were", "Were there", "Câu hỏi → đảo were lên trước."], ["Yes, there were.", "No, there weren’t.", "Có → were. Không → weren’t."]],
          en: "Ask Were there any …? Answer yes or no.", vi: "Hỏi Were there any …? rồi trả lời có hoặc không.", image: img("empty-yard"),
          examples: [["Were there any children? No, there weren’t.", "Có đứa trẻ nào không? Không có."], ["Were there any women? Yes, there were.", "Có người phụ nữ nào không? Có."]] },
      ], slides: [
        { step: 1, image: img("some-teachers"), top: "There were", build: [["[be:There were]", "đã có"], ["[plain:some]", "vài"], ["[key:teachers].", "cô giáo"]], vi: "Đã có vài cô giáo." },
        { step: 1, pair: ["There are", "There were"], vi: "bây giờ → đã qua", say: "There are. There were." },
        { step: 2, image: img("empty-yard"), top: "Not any", build: [["[be:There weren’t]", "đã không có"], ["[plain:any]", "bất kỳ"], ["[key:children].", "đứa trẻ"]], vi: "Đã không có đứa trẻ nào." },
        { step: 2, image: img("empty-yard"), bad: "There weren’t some children.", line: "[be:There weren’t] [plain:any] [key:children].", vi: "Sau weren’t dùng any." },
        { step: 3, image: img("men"), top: "How many?", build: [["[ask:How many]", "bao nhiêu"], ["[key:men]", "người đàn ông"], ["[be:were there]?", "đã có"]], vi: "Đã có bao nhiêu người đàn ông?" },
        { step: 3, image: img("men"), top: "Answer", line: "[be:There were] [plain:two] [key:men].", vi: "Đã có hai người đàn ông." },
        { step: 4, image: img("children"), top: "Yes", line: "[be:Were there] [plain:any] [key:children]?", line2: "[plain:Yes,] [be:there were].", vi: "Có đứa trẻ nào không? Có." },
        { step: 4, image: img("empty-yard"), top: "No", line: "[be:Were there] [plain:any] [key:children]?", line2: "[plain:No,] [be:there weren’t].", vi: "Có đứa trẻ nào không? Không." },
        { step: 1, image: img("women"), ask: { q: "[ask:How many] [key:women] [be:were there]?", a: "[be:There were] [plain:two] [key:women]." }, vi: "Đã có bao nhiêu người phụ nữ?", aVi: "Đã có hai người phụ nữ." },
        { step: 2, image: img("empty-yard"), ask: { q: "[be:Were there] [plain:any] [key:teachers]?", a: "[plain:No,] [be:there weren’t]." }, vi: "Có cô giáo nào không?", aVi: "Không có." },
      ] },
      builder: {
        how: "Pick a group and Yes or No. Then tap a sentence to hear it.", howVi: "Chọn một nhóm người và Có hoặc Không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: groups.map((g) => ({ label: g.label, image: g.image })) },
          { label: "Were they there?", labelVi: "Họ có ở đó không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: groups.flatMap((g, i) => [
          { pick: [i, 0], q: `[be:Were there] [plain:any] [key:${g.label}]?`, a: `[plain:Yes,] [be:there were]. [be:There were] [plain:some] [key:${g.label}].`, qVi: `Có ${g.vi} nào không?`, aVi: `Có. Đã có vài ${g.vi}.`, image: g.image },
          { pick: [i, 1], q: `[be:Were there] [plain:any] [key:${g.label}]?`, a: `[plain:No,] [be:there weren’t]. [be:There weren’t] [plain:any] [key:${g.label}].`, qVi: `Có ${g.vi} nào không?`, aVi: `Không. Đã không có ${g.vi} nào.`, image: img("empty-yard") },
        ]),
        legend: [["be", "there were / weren’t"], ["plain", "some / any"], ["key", "the people"]],
      },
      oops: { wrong: "There weren’t some men.", right: "There weren’t any men.", tip: "some for yes, any for no.", tipVi: "Câu có dùng some, câu không dùng any." },
    },

    /* ---------- Lesson 3 · The race (page 122) ---------- */
    {
      id: "3", title: "The big race", titleVi: "Cuộc đua lớn", sub: "Who was first? Who was fourth?", subVi: "Ai về nhất? Ai về tư?",
      stop: img("finish-line"), page: 122, cols: 3,
      words: [
        w("finish line", "vạch đích", "finish-line", "They run to the finish line.", "Các bạn chạy tới vạch đích.", { tag: "place" }),
        w("first", "thứ nhất (1st)", "first", "Rosy was first.", "Rosy về nhất.", { tag: "gold" }),
        w("second", "thứ hai (2nd)", "second", "Billy was second.", "Billy về nhì.", { tag: "silver" }),
        w("third", "thứ ba (3rd)", "third", "Grace was third.", "Grace về ba.", { tag: "bronze" }),
        w("fourth", "thứ tư (4th)", "fourth", "Tim was fourth.", "Tim về tư.", { tag: "place" }),
      ],
      song: {
        title: "The race chant", titleVi: "Bài đồng dao cuộc đua", how: "Choose the word for each line, then chant it.", howVi: "Chọn từ đúng cho mỗi dòng rồi đọc theo nhịp.",
        lines: [
          { line: "Run, run, run to the finish ___!", answer: "line", options: ["line", "bank", "ring"], image: img("finish-line") },
          { line: "Rosy was ___. Hooray! Hooray!", answer: "first", options: ["first", "third", "fourth"], image: img("first") },
          { line: "Billy was ___. Clap today!", answer: "second", options: ["second", "first", "fourth"], image: img("second") },
          { line: "Grace was ___. Jump and play!", answer: "third", options: ["third", "second", "first"], image: img("third") },
          { line: "Tim was ___. Good job! Okay!", answer: "fourth", options: ["fourth", "first", "third"], image: img("fourth") },
        ],
      },
      grammar: { title: "Who was first?", titleVi: "Ai về nhất?", steps: [
        { step: "Step 1 · Order · Thứ tự", title: "1st, 2nd, 3rd, 4th", titleVi: "Nhất, nhì, ba, tư", formula: "one → first (1st)",
          arrows: [["one", "first", "Số thứ tự: thứ nhất."], ["two", "second", "thứ hai"], ["three", "third", "thứ ba"], ["four", "fourth", "Thêm th: thứ tư."]],
          en: "Use first, second, third, fourth for order.", vi: "Dùng first, second, third, fourth để nói thứ tự.", images: [img("first"), img("second"), img("third")],
          examples: [["first, second, third, fourth", "thứ nhất, thứ hai, thứ ba, thứ tư"]] },
        { step: "Step 2 · was · đã", title: "Say who was first", titleVi: "Nói ai về nhất", formula: "name + was + first",
          arrows: [["Rosy is first.", "Rosy was first.", "Cuộc đua đã xong → is đổi thành was."], ["1st", "first", "Đọc và viết bằng chữ."]],
          en: "Use was after the race is over.", vi: "Đua xong rồi thì dùng was.", image: img("first"),
          examples: [["Rosy was first.", "Rosy về nhất."], ["Grace was third.", "Grace về ba."]] },
        { step: "Step 3 · Who? · Ai?", title: "Ask who was first", titleVi: "Hỏi ai về nhất", formula: "Who was + first? → Rosy was first.",
          arrows: [["Rosy was first.", "Who was first?", "Hỏi về người → thay tên bằng Who."], ["Who", "Rosy", "Trả lời bằng tên bạn đó."]],
          en: "Ask Who was …? Answer with a name.", vi: "Hỏi Who was …? rồi trả lời bằng tên.", image: img("finish-line"),
          examples: [["Who was first? Rosy was first.", "Ai về nhất? Rosy về nhất."], ["Who was second? Billy was second.", "Ai về nhì? Billy về nhì."]] },
        { step: "Step 4 · Yes or no · Đúng sai", title: "Was he first?", titleVi: "Bạn ấy có về nhất không?", formula: "Was + Billy + first? → No, he wasn’t.",
          arrows: [["Billy was second.", "Was Billy first?", "Câu hỏi → đảo was lên trước."], ["was", "wasn’t", "Không đúng → thêm n’t."]],
          en: "Say No, he wasn’t. Then give the right answer.", vi: "Trả lời No, he wasn’t rồi nói đáp án đúng.", image: img("second"),
          examples: [["Was Billy first? No, he wasn’t. He was second.", "Billy có về nhất không? Không. Bạn ấy về nhì."]] },
      ], slides: [
        { step: 1, images: [img("first"), img("second")], top: "Order", line: "[key:first] [plain:(1st)]", line2: "[key:second] [plain:(2nd)]", vi: "thứ nhất, thứ hai" },
        { step: 1, images: [img("third"), img("fourth")], line: "[key:third] [plain:(3rd)]", line2: "[key:fourth] [plain:(4th)]", vi: "thứ ba, thứ tư" },
        { step: 2, image: img("first"), top: "Rosy", build: [["[who:Rosy]", "Rosy"], ["[be:was]", "đã"], ["[key:first].", "về nhất"]], vi: "Rosy về nhất." },
        { step: 3, image: img("finish-line"), top: "Who?", build: [["[ask:Who]", "ai"], ["[be:was]", "đã"], ["[key:first]?", "về nhất"]], vi: "Ai về nhất?" },
        { step: 3, image: img("third"), top: "Answer", line: "[who:Grace] [be:was] [key:third].", vi: "Grace về ba." },
        { step: 4, image: img("second"), top: "No, he wasn’t", line: "[be:Was] [who:Billy] [key:first]?", line2: "[plain:No,] [who:he] [be:wasn’t].", vi: "Billy có về nhất không? Không." },
        { step: 4, image: img("second"), line: "[who:He] [be:was] [key:second].", vi: "Bạn ấy về nhì." },
        { step: 2, image: img("fourth"), ask: { q: "[who:Tim] [be:was] [plain:…?]", a: "[who:Tim] [be:was] [key:fourth]." }, vi: "Tim về thứ mấy?", aVi: "Tim về tư." },
        { step: 3, image: img("first"), ask: { q: "[ask:Who] [be:was] [key:first]?", a: "[who:Rosy] [be:was] [key:first]." }, vi: "Ai về nhất?", aVi: "Rosy về nhất." },
      ] },
      builder: {
        how: "Pick a place in the race, then tap a sentence to hear it.", howVi: "Chọn một thứ hạng rồi chạm vào câu để nghe.",
        pickers: [{ label: "Pick a place", labelVi: "Chọn thứ hạng", options: places.map(([p]) => ({ label: p, image: img(p) })) }],
        rows: places.map(([p, who, , v], i) => ({ pick: [i], q: `[ask:Who] [be:was] [key:${p}]?`, a: `[who:${who}] [be:was] [key:${p}].`, qVi: `Ai về ${v}?`, aVi: `${who} về ${v}.` })),
        legend: [["ask", "Who"], ["be", "was"], ["who", "the runner"], ["key", "the place"]],
      },
      oops: { wrong: "Billy was two.", right: "Billy was second.", tip: "For order, say second, not two.", tipVi: "Nói thứ hạng thì dùng second, không dùng two." },
    },

    /* ---------- Lesson 4 · Phonics ng and nk (page 123) ---------- */
    {
      id: "4", title: "Sound relay", titleVi: "Tiếp sức âm ng và nk", sub: "ring, king, swing and bank, sink, pink, drink", subVi: "Hai âm cuối: ng và nk",
      stop: img("king"), page: 123, cols: 4,
      words: [
        w("ring", "cái nhẫn", "ring", "It’s a gold ring.", "Đó là một chiếc nhẫn vàng.", { tag: "ng" }),
        w("king", "nhà vua", "king", "The king has a ring.", "Nhà vua có một chiếc nhẫn.", { tag: "ng" }),
        w("swing", "cái xích đu", "swing", "The child is on the swing.", "Bạn nhỏ đang ngồi xích đu.", { tag: "ng" }),
        w("bank", "ngân hàng", "bank", "The bank is big.", "Ngân hàng thì to.", { tag: "nk" }),
        w("sink", "bồn rửa", "sink", "Wash your hands in the sink.", "Rửa tay ở bồn rửa nhé.", { tag: "nk" }),
        w("pink", "màu hồng", "pink", "The balloon is pink.", "Quả bóng bay màu hồng.", { tag: "nk" }),
        w("drink", "đồ uống; uống", "drink", "I want a drink.", "Mình muốn một đồ uống.", { tag: "nk" }),
      ],
      sort: { title: "Relay lanes", titleVi: "Chia làn âm", how: "Which lane? Tap ng or nk for each runner word.", howVi: "Từ này chạy làn nào? Chạm ng hoặc nk." },
      grammar: { title: "Sounds: ng and nk", titleVi: "Âm ng và âm nk", steps: [
        { step: "Step 1 · ng · âm ng", title: "The ng sound", titleVi: "Âm ng", formula: "r + ing → ring",
          arrows: [["r + ing", "ring", "Đọc liền, lưỡi nâng ở cuối: ng."], ["k + ing", "king", "Cùng đuôi ing."], ["sw + ing", "swing", "sw đọc liền rồi đến ing."]],
          en: "ng makes one soft sound at the end.", vi: "ng là một âm mềm ở cuối từ.", images: [img("ring"), img("king"), img("swing")],
          examples: [["ring, king, swing", "nhẫn, vua, xích đu"]] },
        { step: "Step 2 · nk · âm nk", title: "The nk sound", titleVi: "Âm nk", formula: "ba + nk → bank",
          arrows: [["ba + nk", "bank", "Đọc ng rồi bật thêm k."], ["si + nk", "sink", "Cùng âm cuối nk."], ["pi + nk", "pink", "pink: màu hồng."], ["dri + nk", "drink", "dr đọc liền rồi đến ink."]],
          en: "nk is the ng sound, then k.", vi: "nk là âm ng rồi thêm k.", images: [img("bank"), img("sink"), img("pink")],
          examples: [["bank, sink, pink, drink", "ngân hàng, bồn rửa, hồng, đồ uống"]] },
        { step: "Step 3 · Guess · Đoán", title: "Is it a …?", titleVi: "Đó có phải là …?", formula: "Is it + a + king? → No, it isn’t. It’s + a + ring.",
          arrows: [["It’s a ring.", "Is it a ring?", "Câu hỏi → đảo Is lên trước."], ["Yes, it is.", "No, it isn’t.", "Đúng hay sai."]],
          en: "Guess the thing. Answer yes or no.", vi: "Đoán đồ vật rồi trả lời đúng hay sai.", image: img("ring"),
          examples: [["Is it a ring? No, it’s a king.", "Đó là cái nhẫn à? Không, là nhà vua."]] },
      ], slides: [
        { step: 1, image: img("ring"), top: "ng", build: [["[plain:r]", "r"], ["[key:ing]", "ing"]], vi: "ring: cái nhẫn" },
        { step: 1, images: [img("king"), img("swing")], line: "[plain:k|key:ing]", line2: "[plain:sw|key:ing]", vi: "king, swing", say: "king. swing." },
        { step: 2, image: img("bank"), top: "nk", build: [["[plain:ba]", "ba"], ["[key:nk]", "nk"]], vi: "bank: ngân hàng" },
        { step: 2, images: [img("sink"), img("drink")], line: "[plain:si|key:nk]", line2: "[plain:dri|key:nk]", vi: "sink, drink", say: "sink. drink." },
        { step: 2, pair: ["pig", "pink"], vi: "Thêm n và đổi g thành k thì ra màu hồng.", say: "pig. pink." },
        { step: 3, image: img("king"), top: "Guess", line: "[be:Is] [who:it] [plain:a] [key:ring]?", line2: "[plain:No,] [who:it|be:’s] [plain:a] [key:king].", vi: "Đó là cái nhẫn à? Không, là nhà vua." },
        { step: 1, image: img("swing"), ask: { q: "[key:ng] [plain:or] [key:nk]? [plain:swing]", a: "[plain:swi|key:ng]" }, vi: "swing có âm cuối nào?", aVi: "âm ng" },
        { step: 2, image: img("drink"), ask: { q: "[be:Is] [who:it] [plain:a] [key:sink]?", a: "[plain:No,] [who:it|be:’s] [plain:a] [key:drink]." }, vi: "Đó là bồn rửa à?", aVi: "Không, là đồ uống." },
      ] },
      builder: {
        how: "Pick a picture and a guess. Then tap a sentence to hear it.", howVi: "Chọn hình và đoán đúng hay sai, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a picture", labelVi: "Chọn hình", options: things.map(([, id]) => ({ label: id, image: img(id) })) },
          { label: "Your guess", labelVi: "Lời đoán", options: [{ label: "right" }, { label: "wrong" }] },
        ],
        rows: things.flatMap(([a, , v], i) => {
          const [other, , ov] = things[(i + 1) % things.length];
          return [
            { pick: [i, 0], q: `[be:Is] [who:it] [key:${a}]?`, a: "[plain:Yes,] [who:it] [be:is].", qVi: `Đó là ${v} à?`, aVi: "Đúng rồi." },
            { pick: [i, 1], q: `[be:Is] [who:it] [key:${other}]?`, a: `[plain:No,] [who:it|be:’s] [key:${a}].`, qVi: `Đó là ${ov} à?`, aVi: `Không, là ${v}.` },
          ];
        }),
        legend: [["be", "is / ’s"], ["who", "it"], ["key", "the thing"]],
      },
      oops: { wrong: "The kin has a rin.", right: "The king has a ring.", tip: "king and ring end with ng, not n.", tipVi: "king và ring kết thúc bằng ng, không phải n." },
    },

    /* ---------- Lesson 5 · Reading (page 124) ---------- */
    {
      id: "5", title: "The wooden horse", titleVi: "Chú ngựa gỗ", sub: "A carousel horse wants to be real", subVi: "Một chú ngựa gỗ muốn thành ngựa thật",
      stop: img("tale-1"), page: 124, cols: 3,
      story: tale,
      words: [
        w("a carousel", "vòng quay ngựa gỗ", "tale-1", "Clover was on a carousel.", "Clover ở trên vòng quay.", { scene: true, tag: "place", say: "a carousel" }),
        w("sad", "buồn", "tale-2", "Clover was sad.", "Clover buồn.", { scene: true, tag: "no" }),
        w("a wish", "điều ước", "tale-3", "Clover made a wish.", "Clover đã ước một điều.", { scene: true, tag: "gold" }),
        w("real", "thật", "tale-4", "He was a real horse.", "Chú là một con ngựa thật.", { scene: true, tag: "yes" }),
        w("happy", "vui", "tale-5", "Clover was happy.", "Clover vui.", { scene: true, tag: "yes" }),
      ],
      reading: {
        title: "A big race", titleVi: "Một cuộc đua lớn", image: img("big-race"),
        lines: [
          ["It was a big race on Saturday.", "Hôm thứ Bảy có một cuộc đua lớn."],
          ["There were some men and some women in the race.", "Trong cuộc đua có vài người đàn ông và vài người phụ nữ."],
          ["There weren’t any children in the race.", "Trong cuộc đua không có đứa trẻ nào."],
          ["A woman was first. She was fast.", "Một cô về nhất. Cô ấy chạy nhanh."],
          ["A man was second.", "Một chú về nhì."],
          ["At the finish line, the men, women and children were happy.", "Ở vạch đích, các chú, các cô và các bé đều vui."],
        ],
        check: [["Were there any children in the race?", "No, there weren’t."], ["Who was first?", "A woman was first."], ["Who was second?", "A man was second."]],
      },
      grammar: { title: "Tell the story", titleVi: "Kể lại câu chuyện", steps: [
        { step: "Step 1 · was · đã", title: "was and wasn’t", titleVi: "was và wasn’t", formula: "Clover + was / wasn’t + sad",
          arrows: [["is", "was", "Kể chuyện đã qua → is đổi thành was."], ["was", "wasn’t", "Nói “không” → thêm n’t."]],
          en: "Use was and wasn’t to tell a story.", vi: "Dùng was và wasn’t để kể chuyện đã qua.", image: img("tale-2"),
          examples: [["Clover was sad.", "Clover buồn."], ["He wasn’t real.", "Chú không phải ngựa thật."]] },
        { step: "Step 2 · were · đã có", title: "Children on the carousel", titleVi: "Các bạn nhỏ trên vòng quay", formula: "There were / weren’t + children",
          arrows: [["day", "There were lots of children.", "Ban ngày → có nhiều bạn."], ["night", "There weren’t any children.", "Ban đêm → không có bạn nào."]],
          en: "Say who was there and who wasn’t.", vi: "Nói ai đã ở đó và ai không.", image: img("tale-1"),
          examples: [["There were lots of children.", "Đã có rất nhiều bạn nhỏ."], ["There weren’t any children.", "Đã không có bạn nhỏ nào."]] },
        { step: "Step 3 · want · muốn", title: "I want to …", titleVi: "Mình muốn …", formula: "I want to + run / be real",
          arrows: [["I run.", "I want to run!", "Muốn làm gì → want to + động từ."], ["I’m real.", "I want to be real.", "Sau to, am đổi thành be."]],
          en: "Say what you want with I want to.", vi: "Nói điều mình muốn bằng I want to.", image: img("tale-3"),
          examples: [["I want to run!", "Mình muốn chạy!"], ["I want to be real.", "Mình muốn được thành ngựa thật."]] },
        { step: "Step 4 · What a …! · Thật là …!", title: "What a fast horse!", titleVi: "Ngựa nhanh quá!", formula: "What a + fast + horse!",
          arrows: [["The horse is fast.", "What a fast horse!", "Khen, trầm trồ → What a đứng đầu."], ["adjective", "noun", "Tính từ đứng trước danh từ."]],
          en: "Use What a …! when you are surprised.", vi: "Dùng What a …! khi ngạc nhiên, trầm trồ.", image: img("tale-5"),
          examples: [["What a fast horse!", "Chú ngựa chạy nhanh quá!"], ["What a big field!", "Cái sân to quá!"]] },
      ], slides: [
        { step: 1, image: img("tale-2"), top: "was", build: [["[who:Clover]", "Clover"], ["[be:was]", "đã"], ["[key:sad].", "buồn"]], vi: "Clover buồn." },
        { step: 1, image: img("tale-4"), top: "wasn’t", line: "[who:He] [be:wasn’t] [plain:a wooden horse].", vi: "Chú không còn là ngựa gỗ." },
        { step: 2, image: img("tale-1"), top: "Day", line: "[be:There were] [plain:lots of] [key:children].", vi: "Đã có rất nhiều bạn nhỏ." },
        { step: 2, image: img("tale-2"), top: "Night", line: "[be:There weren’t] [plain:any] [key:children].", vi: "Đã không có bạn nhỏ nào." },
        { step: 3, image: img("tale-3"), top: "I want", build: [["[who:I]", "mình"], ["[key:want to]", "muốn"], ["[plain:run]!", "chạy"]], vi: "Mình muốn chạy!" },
        { step: 4, image: img("tale-5"), top: "Wow!", build: [["[ask:What a]", "thật là"], ["[key:fast]", "nhanh"], ["[plain:horse]!", "chú ngựa"]], vi: "Chú ngựa chạy nhanh quá!" },
        { step: 1, image: img("tale-4"), ask: { q: "[be:Was] [who:Clover] [key:real] [plain:in the morning]?", a: "[plain:Yes,] [who:he] [be:was]." }, vi: "Buổi sáng Clover có thành ngựa thật không?", aVi: "Có." },
        { step: 2, image: img("tale-2"), ask: { q: "[be:Were there] [plain:any] [key:children] [plain:at night]?", a: "[plain:No,] [be:there weren’t]." }, vi: "Ban đêm có bạn nhỏ nào không?", aVi: "Không có." },
      ] },
      oops: { wrong: "Clover were sad.", right: "Clover was sad.", tip: "One horse → was.", tipVi: "Một chú ngựa thì dùng was." },
    },

    /* ---------- Lesson 6 · Listen, speak and write (page 125) ---------- */
    {
      id: "6", title: "Hooray, Suzy!", titleVi: "Hoan hô Suzy!", sub: "What’s Suzy doing? How does she feel?", subVi: "Suzy đang làm gì? Bạn ấy cảm thấy thế nào?",
      stop: img("suzy-happy"), page: 125, cols: 4,
      words: [
        w("running", "đang chạy", "suzy-running", "She’s running.", "Bạn ấy đang chạy.", { tag: "do" }),
        w("jumping", "đang nhảy", "suzy-jumping", "She’s jumping.", "Bạn ấy đang nhảy.", { tag: "do" }),
        w("clapping", "đang vỗ tay", "suzy-clapping", "She’s clapping.", "Bạn ấy đang vỗ tay.", { tag: "do" }),
        w("drinking", "đang uống", "suzy-drinking", "She’s drinking water.", "Bạn ấy đang uống nước.", { tag: "do" }),
        w("happy", "vui", "suzy-happy", "She’s happy.", "Bạn ấy vui.", { tag: "feel" }),
        w("sad", "buồn", "suzy-sad", "She isn’t sad.", "Bạn ấy không buồn.", { tag: "feel" }),
        w("tired", "mệt", "suzy-tired", "She’s tired.", "Bạn ấy mệt.", { tag: "feel" }),
      ],
      writing: {
        title: "Our school open day", titleVi: "Ngày hội mở cửa của trường", how: "Finish the writing. Choose a word for each line.", howVi: "Hoàn thành bài viết: chọn từ cho mỗi dòng.",
        lines: [
          { line: "At our open day, there were some ___.", answer: "women", options: ["women", "woman", "womans"], image: img("women") },
          { line: "There were two ___ with flags.", answer: "men", options: ["men", "man", "mans"], image: img("men") },
          { line: "There were lots of ___ in the race.", answer: "children", options: ["children", "child", "childs"], image: img("children") },
          { line: "A girl was ___. Good job!", answer: "first", options: ["first", "one", "fist"], image: img("first") },
          { line: "We were very ___.", answer: "happy", options: ["happy", "sink", "king"], image: img("suzy-happy") },
        ],
      },
      grammar: { title: "Doing and feeling", titleVi: "Đang làm gì và cảm thấy thế nào", steps: [
        { step: "Step 1 · Doing · Đang làm", title: "What’s Suzy doing?", titleVi: "Suzy đang làm gì?", formula: "What’s + Suzy + doing? → She’s + verb + ing",
          arrows: [["run", "running", "Đang làm → động từ thêm ing (run gấp đôi n)."], ["Suzy", "She", "Nhắc lại bạn gái → dùng She."]],
          en: "Ask What’s she doing? Answer with verb + ing.", vi: "Hỏi đang làm gì, trả lời bằng động từ thêm ing.", image: img("suzy-running"),
          examples: [["What’s Suzy doing? She’s running.", "Suzy đang làm gì? Bạn ấy đang chạy."], ["She’s clapping.", "Bạn ấy đang vỗ tay."]] },
        { step: "Step 2 · Feeling · Cảm xúc", title: "Is she sad?", titleVi: "Bạn ấy có buồn không?", formula: "Is she + sad? → No, she isn’t. She’s + happy.",
          arrows: [["She’s happy.", "Is she happy?", "Câu hỏi → đảo Is lên trước."], ["is", "isn’t", "Không đúng → thêm n’t, rồi nói đáp án đúng."]],
          en: "Say No, she isn’t. Then say how she feels.", vi: "Trả lời No, she isn’t rồi nói cảm xúc đúng.", images: [img("suzy-sad"), img("suzy-happy")],
          examples: [["Is she sad? No, she isn’t. She’s happy.", "Bạn ấy buồn à? Không. Bạn ấy vui."]] },
        { step: "Step 3 · Cheer · Cổ vũ", title: "Fantastic! Hooray!", titleVi: "Tuyệt vời! Hoan hô!", formula: "Hooray! + What a + fast + runner!",
          arrows: [["run", "runner", "Người chạy → thêm ner."], ["The runner is fast.", "What a fast runner!", "Khen → What a đứng đầu."]],
          en: "Cheer for a friend with Fantastic! and Hooray!", vi: "Cổ vũ bạn bằng Fantastic! và Hooray!", image: img("suzy-jumping"),
          examples: [["Fantastic! What a fast runner!", "Tuyệt vời! Bạn chạy nhanh quá!"], ["Hooray! Good job!", "Hoan hô! Giỏi lắm!"]] },
        { step: "Step 4 · Write · Viết", title: "Write the plurals", titleVi: "Viết số nhiều", formula: "man → men · woman → women · child → children",
          arrows: [["man", "men", "Đổi a thành e."], ["woman", "women", "Đổi a thành e."], ["child", "children", "Thêm ren."]],
          en: "Check these three words when you write.", vi: "Khi viết, nhớ kiểm tra ba từ này.", images: [img("men"), img("women"), img("children")],
          examples: [["There were some men, women and children.", "Đã có vài người đàn ông, phụ nữ và trẻ em."]] },
      ], slides: [
        { step: 1, image: img("suzy-running"), top: "Doing", build: [["[ask:What|be:’s]", "gì"], ["[who:Suzy]", "Suzy"], ["[key:doing]?", "đang làm"]], vi: "Suzy đang làm gì?" },
        { step: 1, image: img("suzy-running"), line: "[who:She|be:’s] [key:running].", vi: "Bạn ấy đang chạy." },
        { step: 2, image: img("suzy-happy"), top: "No!", line: "[be:Is] [who:she] [key:sad]?", line2: "[plain:No,] [who:she] [be:isn’t].", vi: "Bạn ấy buồn à? Không." },
        { step: 2, image: img("suzy-happy"), line: "[who:She|be:’s] [key:happy].", vi: "Bạn ấy vui." },
        { step: 3, image: img("suzy-jumping"), top: "Cheer", build: [["[ask:What a]", "thật là"], ["[key:fast]", "nhanh"], ["[plain:runner]!", "người chạy"]], vi: "Bạn chạy nhanh quá!" },
        { step: 4, images: [img("men"), img("women"), img("children")], line: "[key:men] [key:women] [key:children]", vi: "Ba từ số nhiều đặc biệt.", say: "men. women. children." },
        { step: 1, image: img("suzy-drinking"), ask: { q: "[ask:What|be:’s] [who:she] [key:doing]?", a: "[who:She|be:’s] [key:drinking]." }, vi: "Bạn ấy đang làm gì?", aVi: "Đang uống nước." },
        { step: 2, image: img("suzy-tired"), ask: { q: "[be:Is] [who:she] [key:happy]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [key:tired]." }, vi: "Bạn ấy vui à?", aVi: "Không. Bạn ấy mệt." },
      ] },
      builder: {
        how: "Pick what Suzy is doing, then tap a sentence to hear it.", howVi: "Chọn việc Suzy đang làm rồi chạm vào câu để nghe.",
        pickers: [{ label: "What’s Suzy doing?", labelVi: "Suzy đang làm gì?", options: actions.map(([a]) => ({ label: a, image: img(`suzy-${a}`) })) }],
        rows: actions.map(([a, v], i) => ({ pick: [i], q: "[ask:What|be:’s] [who:Suzy] [key:doing]?", a: `[who:She|be:’s] [key:${a}].`, qVi: "Suzy đang làm gì?", aVi: `Bạn ấy đang ${v}.` })),
        legend: [["ask", "What"], ["be", "is / ’s"], ["who", "Suzy / she"], ["key", "verb + ing"]],
      },
      oops: { wrong: "She happy.", right: "She’s happy.", tip: "Don’t forget is: She’s = She is.", tipVi: "Đừng quên is: She’s = She is." },
    },
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "Look! This is a ___.", answer: "man", options: ["man", "men", "woman"], hint: "One person, a dad.", image: "assets/img/man.webp" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "These are two ___.", answer: "men", options: ["men", "man", "mans"], hint: "a changes to e.", image: "assets/img/men.webp" },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "This is a ___.", answer: "woman", options: ["woman", "women", "man"], hint: "One mom.", image: "assets/img/woman.webp" },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "These are two ___.", answer: "women", options: ["women", "woman", "womans"], hint: "More than one.", image: "assets/img/women.webp" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "This is a ___.", answer: "child", options: ["child", "children", "man"], hint: "One kid.", image: "assets/img/child.webp" },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "These are three ___.", answer: "children", options: ["children", "child", "childs"], image: "assets/img/children.webp" },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What are these? ___ men.", answer: "They’re", options: ["They’re", "It’s", "He’s"], hint: "Many people.", image: "assets/img/men.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Which word means many?", answer: "children", options: ["children", "child", "woman"], hint: "More than one kid." },
    { id: "l1-09", lesson: "1", mode: "tf", prompt: "True or False: These are women.", answer: "True", hint: "Count: more than one.", image: "assets/img/women.webp" },
    { id: "l1-10", lesson: "1", mode: "tf", prompt: "True or False: This is a man.", answer: "False", hint: "Look again. Is it a child?", image: "assets/img/child.webp" },
    { id: "l1-11", lesson: "1", mode: "mc", prompt: "one man, two ___", answer: "men", options: ["men", "mans", "mens"], image: "assets/img/men.webp" },
    { id: "l1-12", lesson: "1", mode: "blank", prompt: "one woman, two ___", answer: "women", image: "assets/img/women.webp", accept: ["women"] },
    { id: "l1-13", lesson: "1", mode: "blank", prompt: "one child, two ___", answer: "children", accept: ["children", "children"], hint: "Add ren.", image: "assets/img/children.webp" },
    { id: "l1-14", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "These are three children.", words: ["These", "are", "three", "children."], hint: "Start with These.", image: "assets/img/children.webp" },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "There ___ some teachers.", answer: "were", options: ["were", "was", "weren’t any"], hint: "Many, in the past.", image: "assets/img/some-teachers.webp" },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "There weren’t ___ children.", answer: "any", options: ["any", "some", "a"], hint: "After weren’t.", image: "assets/img/empty-yard.webp" },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "There were ___ women.", answer: "some", options: ["some", "any", "a"], hint: "Yes, in the past.", image: "assets/img/women.webp" },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "___ men were there?", answer: "How many", options: ["How many", "How old", "Who"], hint: "You want a number.", image: "assets/img/men.webp" },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "How many men were there? There ___ two men.", answer: "were", options: ["were", "was", "is"], hint: "Two is many.", image: "assets/img/men.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Were there any children? No, there ___.", answer: "weren’t", options: ["weren’t", "wasn’t", "were"], hint: "The answer is no.", image: "assets/img/empty-yard.webp" },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "Were there any women? Yes, there ___.", answer: "were", options: ["were", "weren’t", "are"], hint: "The answer is yes.", image: "assets/img/women.webp" },
    { id: "l2-08", lesson: "2", mode: "tf", prompt: "True or False: There were some children.", answer: "False", hint: "Look: is anyone there?", image: "assets/img/empty-yard.webp" },
    { id: "l2-09", lesson: "2", mode: "tf", prompt: "True or False: There were some teachers.", answer: "True", hint: "Look at the picture.", image: "assets/img/some-teachers.webp" },
    { id: "l2-10", lesson: "2", mode: "mc", prompt: "There weren’t ___ men.", answer: "any", options: ["any", "some", "a"], image: "assets/img/empty-yard.webp" },
    { id: "l2-11", lesson: "2", mode: "blank", prompt: "Look! There aren’t any children now, and yesterday there ___ any children.", answer: "weren’t", hint: "were + n’t", image: "assets/img/empty-yard.webp", accept: ["weren’t", "weren't"] },
    { id: "l2-12", lesson: "2", mode: "blank", prompt: "There were ___ teachers. (a few)", answer: "some", accept: ["some", "some"], hint: "s _ _ _", image: "assets/img/some-teachers.webp" },
    { id: "l2-13", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "There weren’t any children.", words: ["There", "weren’t", "any", "children."], hint: "Start with There.", image: "assets/img/empty-yard.webp" },
    { id: "l2-14", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "How many women were there?", words: ["How", "many", "women", "were", "there?"], hint: "Start with How.", image: "assets/img/women.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "She was ___.", answer: "first", options: ["first", "second", "fourth"], image: "assets/img/first.webp" },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "He was ___.", answer: "second", options: ["second", "first", "third"], image: "assets/img/second.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "She was ___.", answer: "third", options: ["third", "second", "first"], image: "assets/img/third.webp" },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "He was ___.", answer: "fourth", options: ["fourth", "first", "second"], image: "assets/img/fourth.webp" },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "The race ends at the ___.", answer: "finish line", options: ["finish line", "swing", "sink"], hint: "Run to it.", image: "assets/img/finish-line.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Who was first?", passage: "Rosy was first, Billy was second, Grace was third and Tim was fourth.", answer: "Rosy", options: ["Rosy", "Billy", "Grace"], hint: "Find the word first." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "Was Billy first? No, he ___.", answer: "wasn’t", options: ["wasn’t", "weren’t", "isn’t any"], hint: "One boy, past.", image: "assets/img/second.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "2nd is ___.", answer: "second", options: ["second", "two", "third"], hint: "Order word." },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "first, second, third, ___", answer: "fourth", options: ["fourth", "four", "fifth"] },
    { id: "l3-10", lesson: "3", mode: "mc", prompt: "Grace was third and Tim was fourth. Who was faster?", answer: "Grace", options: ["Grace", "Tim"], hint: "Third comes before fourth." },
    { id: "l3-11", lesson: "3", mode: "blank", prompt: "first, second, ___, fourth", answer: "third", accept: ["third", "third"], hint: "3rd" },
    { id: "l3-12", lesson: "3", mode: "blank", prompt: "Who was first? Rosy ___ first.", answer: "was", accept: ["was", "was"], hint: "The race is over.", image: "assets/img/first.webp" },
    { id: "l3-13", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Who was first?", words: ["Who", "was", "first?"], hint: "Start with Who.", image: "assets/img/finish-line.webp" },
    { id: "l3-14", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Grace was third.", words: ["Grace", "was", "third."], hint: "Start with the name.", image: "assets/img/third.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "What is it?", answer: "ring", options: ["ring", "rink", "rin"], hint: "It ends with ng.", image: "assets/img/ring.webp" },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "What is it?", answer: "king", options: ["king", "kink", "kin"], hint: "A crown!", image: "assets/img/king.webp" },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "What is it?", answer: "swing", options: ["swing", "swink", "sing"], hint: "Children play on it.", image: "assets/img/swing.webp" },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "What is it?", answer: "bank", options: ["bank", "bang", "back"], hint: "It ends with nk.", image: "assets/img/bank.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "What is it?", answer: "sink", options: ["sink", "sing", "sick"], hint: "Wash your hands.", image: "assets/img/sink.webp" },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "What color is it?", answer: "pink", options: ["pink", "ping", "pick"], hint: "Like a flower.", image: "assets/img/pink.webp" },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Which word ends with ng?", answer: "king", options: ["king", "bank", "pink"], hint: "Say each word." },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which word ends with nk?", answer: "drink", options: ["drink", "ring", "swing"], hint: "Listen for k." },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which two words end with the same sound?", answer: "ring and king", options: ["ring and king", "ring and bank", "king and pink"], hint: "-ng" },
    { id: "l4-10", lesson: "4", mode: "mc", prompt: "Which word ends with nk?", answer: "bank", options: ["bank", "swing", "king"] },
    { id: "l4-11", lesson: "4", mode: "tf", prompt: "True or False: This is a king.", answer: "False", hint: "Look at the picture.", image: "assets/img/ring.webp" },
    { id: "l4-12", lesson: "4", mode: "blank", prompt: "He has a gold hat and a ring. He is the ___. (nhà vua)", answer: "king", image: "assets/img/king.webp", accept: ["king"] },
    { id: "l4-13", lesson: "4", mode: "blank", prompt: "I’m thirsty. I want a ___. (đồ uống)", answer: "drink", image: "assets/img/drink.webp", accept: ["drink"] },
    { id: "l4-14", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "The king has a ring.", words: ["The", "king", "has", "a", "ring."], hint: "Start with The.", image: "assets/img/king.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "What was Clover?", passage: "Clover was a wooden horse on a carousel. There were lots of children.", answer: "a wooden horse", options: ["a wooden horse", "a real sheep", "a pink horse"], hint: "Read the first sentence." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Why was Clover sad?", passage: "At night, there weren’t any children. Clover was sad. Clover: I go round and round. I want to run!", answer: "There weren’t any children.", options: ["There weren’t any children.", "He was tired.", "He was second."], hint: "Read the first two sentences." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "What did Clover want?", passage: "At night, there weren’t any children. Clover was sad. Clover: I go round and round. I want to run!", answer: "to run", options: ["to run", "to swim", "to sleep"], hint: "I want to …" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What was Clover in the morning?", passage: "In the morning, Clover wasn’t a wooden horse. He was real!", answer: "a real horse", options: ["a real horse", "a wooden horse", "a child"], hint: "Read the last sentence." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What do the children say?", passage: "Children: What a fast horse! Clover: I’m happy! Hooray!", answer: "What a fast horse!", options: ["What a fast horse!", "What a sad horse!", "What a slow horse!"], hint: "Read the first sentence." },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Clover went round and round. There ___ lots of children.", passage: "Clover was a wooden horse on a carousel. There were lots of children.", answer: "were", options: ["were", "was", "is"], image: "assets/img/tale-1.webp" },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "In the big race, who was first?", passage: "It was a big race on Saturday. A woman was first. She was fast. A man was second.", answer: "a woman", options: ["a woman", "a child", "a man"], hint: "Read “A big race”." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Who was NOT in the race?", passage: "There were some men and some women in the race. There weren’t any children in the race.", answer: "children", options: ["children", "men", "women"], hint: "There weren’t any …" },
    { id: "l5-09", lesson: "5", mode: "tf", prompt: "True or False: There weren’t any children at night.", passage: "At night, there weren’t any children. Clover was sad. Clover: I go round and round. I want to run!", answer: "True", hint: "Think of the story.", image: "assets/img/tale-2.webp" },
    { id: "l5-10", lesson: "5", mode: "tf", prompt: "True or False: Clover is happy at the end.", passage: "Children: What a fast horse! Clover: I’m happy! Hooray!", answer: "True", hint: "Read what Clover says." },
    { id: "l5-11", lesson: "5", mode: "tf", prompt: "True or False: A man was second in the big race.", passage: "A woman was first. She was fast. A man was second.", answer: "True", hint: "Read again." },
    { id: "l5-12", lesson: "5", mode: "blank", prompt: "Clover ___ sad. (past of is)", answer: "was", accept: ["was", "was"], hint: "one horse", image: "assets/img/tale-2.webp" },
    { id: "l5-13", lesson: "5", mode: "blank", prompt: "I want ___ run!", answer: "to", accept: ["to", "to"], hint: "want + ?", image: "assets/img/tale-3.webp" },
    { id: "l5-14", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "What a fast horse!", words: ["What", "a", "fast", "horse!"], hint: "Start with What.", image: "assets/img/tale-5.webp" },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "What’s Suzy doing? She’s ___.", answer: "running", options: ["running", "jumping", "drinking"], hint: "Look at her legs.", image: "assets/img/suzy-running.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What’s Suzy doing? She’s ___.", answer: "jumping", options: ["jumping", "clapping", "running"], hint: "Up in the air.", image: "assets/img/suzy-jumping.webp" },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "What’s Suzy doing? She’s ___.", answer: "clapping", options: ["clapping", "drinking", "jumping"], hint: "Look at her hands.", image: "assets/img/suzy-clapping.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "What’s Suzy doing? She’s ___.", answer: "drinking", options: ["drinking", "running", "clapping"], hint: "She has water.", image: "assets/img/suzy-drinking.webp" },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "Is she sad? No, she isn’t. She’s ___.", answer: "happy", options: ["happy", "sad", "tired"], hint: "A big smile.", image: "assets/img/suzy-happy.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "How does she feel? She’s ___.", answer: "tired", options: ["tired", "happy", "first"], hint: "She needs to rest.", image: "assets/img/suzy-tired.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Suzy is first! ___! What a fast runner!", answer: "Hooray", options: ["Hooray", "Sorry", "Goodbye"], image: "assets/img/suzy-running.webp" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "one woman, two ___", answer: "women", options: ["women", "womans", "womens"], image: "assets/img/women.webp" },
    { id: "l6-09", lesson: "6", mode: "tf", prompt: "True or False: She’s sad.", answer: "True", hint: "Look at her face.", image: "assets/img/suzy-sad.webp" },
    { id: "l6-10", lesson: "6", mode: "tf", prompt: "True or False: She’s clapping.", answer: "False", hint: "Look at her feet.", image: "assets/img/suzy-running.webp" },
    { id: "l6-11", lesson: "6", mode: "blank", prompt: "Is she sad? No, she ___.", answer: "isn’t", accept: ["isn’t", "isn't"], hint: "is + n’t", image: "assets/img/suzy-happy.webp" },
    { id: "l6-12", lesson: "6", mode: "blank", prompt: "She’s ___ (run).", answer: "running", accept: ["running", "running"], hint: "Double n, add ing.", image: "assets/img/suzy-running.webp" },
    { id: "l6-13", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What’s Suzy doing?", words: ["What’s", "Suzy", "doing?"], hint: "Start with What’s.", image: "assets/img/suzy-clapping.webp" },
    { id: "l6-14", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What a fast runner!", words: ["What", "a", "fast", "runner!"], hint: "Start with What.", image: "assets/img/suzy-running.webp" },
    /* mixed */
    { id: "lmix-01", lesson: "mix", mode: "mc", prompt: "There were some ___ and some children.", answer: "women", options: ["women", "woman", "womans"], hint: "More than one.", image: "assets/img/women.webp" },
    { id: "lmix-02", lesson: "mix", mode: "mc", prompt: "A woman was fast. She was ___ in the race.", passage: "It was a big race on Saturday. A woman was first. She was fast.", answer: "first", options: ["first", "one", "king"], image: "assets/img/first.webp" },
    { id: "lmix-03", lesson: "mix", mode: "mc", prompt: "Which word is for one person?", answer: "child", options: ["child", "men", "women"] },
    { id: "lmix-04", lesson: "mix", mode: "blank", prompt: "There was one child. Now there are three ___.", answer: "children", image: "assets/img/children.webp", accept: ["children"] },
  ];

  window.PEA_UNIT = {
    meta: {
      id: "ff2-unit15-sports-day", title: "Hooray Sports Day", titleWords: ["Hooray", "Sports Day"],
      course: "Family and Friends 2, Unit 15", home: "../../Family-and-Friends.html#book-2",
    },
    design: {
      concept: "A school sports day on a sunny red running track: every lesson is one event, from the start line to the medal podium",
      navigation: "a painted running track of numbered stations; a little runner stands at the lesson you are on",
      signature: "runner bib word cards, a flip scoreboard for grammar, relay lanes for the sounds, a medal podium that fills in",
      fonts: ["Paytone One", "Nunito"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["running track lanes", "runner bibs with safety pins", "checkered finish flags", "bunting", "flip scoreboard tiles", "medals"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Children race on a sunny school running track while men and women cheer", line: "Run, cheer and say who was first!", lineVi: "Chạy đua, cổ vũ và nói ai về nhất!", start: "On your marks!", focus: "60% 55%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy in her running shirt", hello: "Good job! Win all twelve medals.", helloVi: "Giỏi lắm! Giành đủ mười hai huy chương nhé." },
    lessons,
    questions: QUESTIONS,
    final: {
      intro: "Answer to win medals. Fill the board, then stand on the podium!", introVi: "Trả lời đúng để giành huy chương. Đủ huy chương thì lên bục vinh quang!",
      stop: img("podium"),
      summary: [
        { lesson: "Meet the crowd", lessonVi: "Làm quen khán giả", cue: "What are these?", cueVi: "Đây là gì?", reply: "They’re children.", replyVi: "Họ là những đứa trẻ.", key: "man → men, child → children", keyVi: "số nhiều đặc biệt" },
        { lesson: "Who was there?", lessonVi: "Ai đã ở đó?", cue: "Were there any children?", cueVi: "Có đứa trẻ nào không?", reply: "No, there weren’t.", replyVi: "Không có.", key: "were some / weren’t any", keyVi: "có vài / không có" },
        { lesson: "The big race", lessonVi: "Cuộc đua lớn", cue: "Who was first?", cueVi: "Ai về nhất?", reply: "Rosy was first.", replyVi: "Rosy về nhất.", key: "first, second, third, fourth", keyVi: "thứ tự" },
        { lesson: "Sound relay", lessonVi: "Tiếp sức âm", cue: "Is it a ring?", cueVi: "Đó là cái nhẫn à?", reply: "No, it’s a king.", replyVi: "Không, là nhà vua.", key: "ng and nk", keyVi: "hai âm cuối" },
        { lesson: "The wooden horse", lessonVi: "Chú ngựa gỗ", cue: "Was Clover sad?", cueVi: "Clover có buồn không?", reply: "Yes, he was.", replyVi: "Có.", key: "was / wasn’t", keyVi: "kể chuyện đã qua" },
        { lesson: "Hooray, Suzy!", lessonVi: "Hoan hô Suzy!", cue: "What’s Suzy doing?", cueVi: "Suzy đang làm gì?", reply: "She’s running.", replyVi: "Bạn ấy đang chạy.", key: "What a fast runner!", keyVi: "lời khen" },
      ],
      stories: [sportsStory, tale],
    },
    collect: {
      lock: "podium",
      items: [
        ["man", "người đàn ông", "man", "yes"], ["women", "những người phụ nữ", "women", "yes"], ["children", "những đứa trẻ", "children", "yes"], ["some teachers", "vài cô giáo", "some-teachers", "yes"],
        ["finish line", "vạch đích", "finish-line", "place"], ["first", "thứ nhất", "first", "gold"], ["third", "thứ ba", "third", "bronze"], ["king", "nhà vua", "king", "ng"],
        ["pink", "màu hồng", "pink", "nk"], ["a carousel", "vòng quay ngựa gỗ", "tale-1", "place"], ["running", "đang chạy", "suzy-running", "do"], ["happy", "vui", "suzy-happy", "feel"],
      ].map(([word, vi, image, tag]) => ({ word, vi, image: img(image), tag })),
      board: "Medals: {n} of {total}", boardVi: "Huy chương: {n}/{total}",
      got: "A medal for “{word}”!", gotVi: "Em được huy chương: {vi}!",
      all: "Hooray! All twelve medals. Good job!", allVi: "Hoan hô! Đủ mười hai huy chương. Giỏi lắm!",
      some: "Keep running!", someVi: "Chạy tiếp nào!",
      again: "Race again", againVi: "Đua lại",
      how: "Answer a question to win the next medal.", finish: "To the podium", cheerAll: "Champion!", cheerSome: "Nice running!",
    },
  };
})();
