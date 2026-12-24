/* Farm Show, Family and Friends 2 Unit 13 "Look at all the animals!" (Student Book pages 104-111).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/farm.js.
   The words, sounds and grammar follow the book and the class reminder sheets for this unit. The stories, the chant,
   the letter and the listening are written for this review (the book's own texts and recordings are not copied);
   the song is only named. "What a big cow!" is the reminder sheets' extension pattern, not the book's.
   The pictures in assets/img/ are blank placeholders until the real ones are made: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* a word card: word, meaning, picture, model sentence, its meaning */
  const w = (word, vi, image, model, modelVi, more = {}) => ({ word, vi, image: img(image), model, modelVi, ...more });

  /* the six animals: name, meaning, size (bigger number = bigger animal), the feeling in lesson 6 */
  const ZOO = {
    cow: ["con bò", 5], goat: ["con dê", 2], horse: ["con ngựa", 6], sheep: ["con cừu", 3], donkey: ["con lừa", 4], goose: ["con ngỗng", 1],
  };
  const ANIMALS = Object.keys(ZOO);

  /* lesson 1 builder: which animal, one or two */
  const countRows = [];
  ANIMALS.forEach((a, i) => {
    const vn = ZOO[a][0], many = a === "sheep" ? "sheep" : a === "goose" ? "geese" : `${a}s`;
    countRows.push({ pick: [i, 0], image: img(a), count: 1, q: "[ask:What|be:’s] [who:this]?", a: `[who:It|be:’s] [key:a ${a}].`, qVi: "Đây là con gì?", aVi: `Đó là ${vn}.` });
    countRows.push({ pick: [i, 1], image: img(a), count: 2, q: "[ask:What] [be:are] [who:these]?", a: `[who:They|be:’re] [key:two ${many}].`, qVi: "Đây là những con gì?", aVi: `Đó là hai ${vn}.` });
  });

  /* lesson 2 builder: the seesaw. Two animals, then bigger or smaller */
  const PAIRS = [["sheep", "cow"], ["horse", "goat"], ["goose", "cow"], ["donkey", "goose"], ["sheep", "horse"], ["cow", "goat"]];
  const seesawRows = [];
  PAIRS.forEach(([a, b], p) => ["bigger", "smaller"].forEach((word, k) => {
    const yes = word === "bigger" ? ZOO[a][1] > ZOO[b][1] : ZOO[a][1] < ZOO[b][1];
    const other = word === "bigger" ? "smaller" : "bigger";
    const viWord = word === "bigger" ? "to hơn" : "nhỏ hơn", viOther = word === "bigger" ? "nhỏ hơn" : "to hơn";
    seesawRows.push({
      pick: [p, k], image: img(a), pair: [a, b],
      q: `[be:Is] [who:the ${a}] [key:${word}] [plain:than the ${b}]?`,
      a: yes ? "[plain:Yes,] [who:it] [be:is]." : `[plain:No,] [who:it] [be:isn’t]. [who:It|be:’s] [key:${other}].`,
      qVi: `${ZOO[a][0]} có ${viWord} ${ZOO[b][0]} không?`,
      aVi: yes ? "Đúng vậy." : `Không. Nó ${viOther}.`,
    });
  }));

  /* lesson 6 builder: a feeling, then which animal */
  const FEEL = [
    ["hungry", "đói", "goat"], ["thirsty", "khát", "cow"], ["hot", "nóng", "donkey"],
    ["happy", "vui", "goose"], ["scared", "sợ", "sheep"], ["nervous", "lo lắng", "horse"],
  ];
  const clueRows = FEEL.map(([feel, vn, animal], i) => ({
    pick: [i], image: img(`feel-${feel}`),
    q: `[who:It|be:’s] [key:${feel}]. [ask:What] [be:is] [who:it]?`,
    a: `[who:It|be:’s] [plain:the ${animal}].`,
    qVi: `Nó đang ${vn}. Nó là con gì?`, aVi: `Đó là ${ZOO[animal][0]}.`,
  }));

  let n = 0;
  const Q = (lesson, mode, prompt, answer, more = {}) => ({ id: `q${String(++n).padStart(3, "0")}`, lesson, mode, prompt, answer, ...more });
  const mc = (l, prompt, answer, options, more) => Q(l, "mc", prompt, answer, { options, ...more });
  const tf = (l, prompt, answer, more) => Q(l, "tf", `True or False: ${prompt}`, answer ? "True" : "False", more);
  const blank = (l, prompt, answer, more) => Q(l, "blank", prompt, answer, { accept: [answer], ...more });
  const order = (l, answer, words, more) => Q(l, "scramble", "Put the words in order.", answer, { words, ...more });
  const pic = (name, more = {}) => ({ image: img(name), ...more });

  const lessons = [
    /* ---------------- 1: farm animals and a story (p. 104) ---------------- */
    {
      id: "1", title: "Look at all the animals!", titleVi: "Nhìn các con vật kìa!", sub: "Farm animals and a story", subVi: "Con vật nông trại và truyện", page: "104", cols: 3, stop: img("cow"),
      words: [
        w("cow", "con bò", "cow", "This is a cow.", "Đây là một con bò."),
        w("goat", "con dê", "goat", "This is a goat.", "Đây là một con dê."),
        w("horse", "con ngựa", "horse", "This is a horse.", "Đây là một con ngựa."),
        w("sheep", "con cừu", "sheep", "These are two sheep.", "Đây là hai con cừu."),
        w("donkey", "con lừa", "donkey", "This is a donkey.", "Đây là một con lừa."),
        w("goose", "con ngỗng", "goose", "This is a goose.", "Đây là một con ngỗng."),
      ],
      story: { title: "Where’s the goose?", titleVi: "Ngỗng đâu rồi?", right: ["Grace"], source: "A story written for this review. The book’s story is on page 104.", sourceVi: "Truyện viết riêng cho trang ôn tập. Truyện trong sách ở trang 104.", panels: [
        { image: img("story-1"), alt: "Billy and Grace arrive at the farm gate", lines: [["Grace", "Look at all the animals!", "Nhìn các con vật kìa!"], ["Billy", "Wow! What’s this?", "Ôi! Đây là con gì?"], ["Farmer May", "It’s a cow.", "Đó là một con bò."]] },
        { image: img("story-2"), alt: "A goat takes Billy’s hat", lines: [["Grace", "Is this a goat?", "Đây có phải con dê không ạ?"], ["Farmer May", "Yes, it is. Look at your hat!", "Đúng rồi. Coi chừng cái mũ kìa!"]] },
        { image: img("story-3"), alt: "Two sheep sleeping by the fence", lines: [["Billy", "These are two sheep.", "Đây là hai con cừu."], ["Grace", "Shh! They’re very quiet.", "Suỵt! Chúng yên lặng lắm."]] },
        { image: img("story-4"), alt: "A horse and a donkey in the field", lines: [["Grace", "Look! A horse and a donkey.", "Nhìn kìa! Một con ngựa và một con lừa."], ["Billy", "The horse is big!", "Con ngựa to quá!"]] },
        { image: img("story-5"), alt: "Farmer May looks for the goose", lines: [["Farmer May", "Oh no! Where’s my goose?", "Ôi không! Ngỗng của cô đâu rồi?"], ["Billy", "I can’t find it.", "Cháu tìm không thấy."]] },
        { image: img("story-6"), alt: "The goose honks right behind Billy", lines: [["Grace", "Billy! It’s behind you!", "Billy! Nó ở sau lưng bạn kìa!"], ["Billy", "Here it is! It’s very loud!", "Nó đây rồi! Nó kêu to quá!"]] },
      ] },
      grammar: { steps: [
        { step: "Step 1 · One · Một con", title: "What’s this?", titleVi: "Đây là con gì?", formula: "What’s this?\nIt’s a + animal.",
          arrows: [["goat", "a goat", "Một con → thêm a phía trước."], ["It is a goat.", "It’s a goat.", "It is viết ngắn thành It’s."]],
          en: "Use a for one animal.", vi: "Một con vật thì dùng a.", image: img("goat"),
          examples: [["What’s this? It’s a goat.", "Đây là con gì? Đó là con dê."], ["What’s this? It’s a donkey.", "Đây là con gì? Đó là con lừa."]] },
        { step: "Step 2 · Two · Hai con", title: "These are two cows", titleVi: "Đây là hai con bò", formula: "These are + number + animals.",
          arrows: [["This is", "These are", "Từ hai con trở lên: these are."], ["one cow", "two cows", "Thêm s vào tên con vật."]],
          en: "For two or more, say These are and add s.", vi: "Hai con trở lên: These are, rồi thêm s.", image: img("cow"),
          examples: [["These are two cows.", "Đây là hai con bò."], ["These are three horses.", "Đây là ba con ngựa."]] },
        { step: "Step 3 · Special · Đặc biệt", title: "one sheep, two sheep", titleVi: "cừu không thêm s", formula: "one sheep → two sheep",
          arrows: [["one sheep", "two sheep", "sheep giữ nguyên, không thêm s."], ["one goose", "two geese", "goose đổi hẳn thành geese."]],
          en: "Sheep does not take s.", vi: "sheep không bao giờ thêm s.", image: img("sheep"),
          examples: [["This is a sheep.", "Đây là một con cừu."], ["These are two sheep.", "Đây là hai con cừu."]] },
      ], slides: [
        { step: 1, image: img("goat"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:is]", "là"], ["[who:this]?", "đây"]], vi: "Đây là con gì?" },
        { step: 1, image: img("goat"), build: [["[who:It|be:’s]", "nó là"], ["[key:a goat].", "một con dê"]], vi: "Đó là một con dê." },
        { step: 1, image: img("donkey"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [key:a donkey]." }, vi: "Đây là con gì?", aVi: "Đó là một con lừa." },
        { step: 2, image: img("cow"), pair: ["cow", "cows"], mark: "→", vi: "Hai con trở lên thì thêm s.", say: "cow. cows." },
        { step: 2, image: img("story-4"), build: [["[who:These]", "đây"], ["[be:are]", "là"], ["[key:two cows].", "hai con bò"]], vi: "Đây là hai con bò." },
        { step: 3, image: img("story-3"), pair: ["one sheep", "two sheep"], mark: "→", vi: "Cừu không thêm s.", say: "one sheep. two sheep." },
        { step: 3, image: img("story-3"), bad: "These are two sheeps.", line: "[who:These] [be:are] [key:two sheep].", vi: "Không có chữ sheeps." },
        { step: 3, image: img("goose"), ask: { q: "[ask:What|be:’s] [who:this]?", a: "[who:It|be:’s] [key:a goose]." }, vi: "Đây là con gì?", aVi: "Đó là một con ngỗng." },
      ] },
      builder: {
        how: "Pick an animal and how many. Tap a coloured line to hear it.", howVi: "Chọn con vật và số lượng. Chạm vào câu màu để nghe.",
        pickers: [
          { label: "Which animal?", labelVi: "Con gì?", options: ANIMALS.map((a) => ({ label: a, image: img(a) })) },
          { label: "How many?", labelVi: "Mấy con?", options: [{ label: "one" }, { label: "two" }] },
        ],
        rows: countRows,
        legend: [["ask", "question"], ["be", "is / are"], ["who", "it / they"], ["key", "the animal"]],
      },
      oops: { wrong: "These are two sheeps.", right: "These are two sheep.", tip: "One sheep, two sheep.", tipVi: "Cừu: một hay hai đều là sheep." },
    },

    /* ---------------- 2: bigger than (p. 105) ---------------- */
    {
      id: "2", title: "Bigger than me!", titleVi: "To hơn mình!", sub: "Compare two", subVi: "So sánh hai bạn", page: "105", cols: 4, stop: img("bigger"),
      words: [
        w("bigger", "to hơn", "bigger", "The cow is bigger than the sheep.", "Con bò to hơn con cừu."),
        w("smaller", "nhỏ hơn", "smaller", "The goose is smaller than the donkey.", "Con ngỗng nhỏ hơn con lừa."),
        w("taller", "cao hơn", "taller", "Billy is taller than Tim.", "Billy cao hơn Tim."),
        w("shorter", "thấp hơn", "shorter", "Tim is shorter than Billy.", "Tim thấp hơn Billy."),
      ],
      grammar: { steps: [
        { step: "Step 1 · Add er · Thêm er", title: "big, bigger", titleVi: "to, to hơn", formula: "adjective + er",
          arrows: [["small", "smaller", "Thêm er vào sau tính từ."], ["tall", "taller", "tall: cao. taller: cao hơn."], ["big", "bigger", "big: gấp đôi g rồi mới thêm er."]],
          en: "Add er. Big has two g’s: bigger.", vi: "Thêm er. big viết hai chữ g: bigger.", images: [img("smaller"), img("bigger")],
          examples: [["small, smaller", "nhỏ, nhỏ hơn"], ["big, bigger", "to, to hơn"]] },
        { step: "Step 2 · Compare · So sánh", title: "bigger than …", titleVi: "to hơn …", formula: "A + is + adjective-er + than + B",
          arrows: [["The cow is big.", "The cow is bigger.", "Muốn so sánh thì dùng bigger."], ["The cow is bigger.", "The cow is bigger than the sheep.", "than + con đem ra so."]],
          en: "Say than before the second one.", vi: "Trước con thứ hai dùng than.", images: [img("cow"), img("sheep")],
          examples: [["This cow is bigger than that cow.", "Con bò này to hơn con bò kia."], ["The sheep is smaller than the cow.", "Con cừu nhỏ hơn con bò."]] },
        { step: "Step 3 · People · Người", title: "taller and shorter", titleVi: "cao hơn và thấp hơn", formula: "who + is + taller / shorter + than + who",
          arrows: [["Billy is taller than Tim.", "Tim is shorter than Billy.", "Đổi chỗ hai bạn → đổi taller thành shorter."], ["bigger", "taller", "Người và cây: cao hơn là taller."]],
          en: "Turn it round: taller, shorter.", vi: "Đổi chỗ hai bạn thì đổi từ.", images: [img("taller"), img("shorter")],
          examples: [["Billy is taller than Tim.", "Billy cao hơn Tim."], ["Tim is shorter than Billy.", "Tim thấp hơn Billy."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Is it bigger?", titleVi: "Nó có to hơn không?", formula: "Is + A + adjective-er + than + B?\nYes, it is. / No, it isn’t.",
          arrows: [["The horse is bigger.", "Is the horse bigger?", "Câu hỏi: đưa Is lên đầu."], ["Is the horse bigger?", "Yes, it is.", "Đúng: Yes, it is."], ["Is the goose bigger?", "No, it isn’t.", "Sai: No, it isn’t."]],
          en: "Put Is first to ask.", vi: "Đưa Is lên đầu để hỏi.", images: [img("horse"), img("goat")],
          examples: [["Is the horse bigger than the goat? Yes, it is.", "Con ngựa to hơn con dê à? Đúng vậy."], ["Is the goose bigger than the cow? No, it isn’t.", "Con ngỗng to hơn con bò à? Không."]] },
      ], slides: [
        { step: 1, image: img("smaller"), pair: ["small", "smaller"], mark: "→", vi: "nhỏ → nhỏ hơn", say: "small. smaller." },
        { step: 1, image: img("taller"), pair: ["tall", "taller"], mark: "→", vi: "cao → cao hơn", say: "tall. taller." },
        { step: 1, image: img("bigger"), pair: ["big", "bigger"], mark: "→", vi: "big: nhớ hai chữ g", say: "big. bigger." },
        { step: 2, image: img("bigger"), top: "Compare", build: [["[who:The cow]", "con bò"], ["[be:is]", "thì"], ["[key:bigger]", "to hơn"], ["[plain:than the sheep].", "con cừu"]], vi: "Con bò to hơn con cừu." },
        { step: 2, image: img("smaller"), build: [["[who:The goose]", "con ngỗng"], ["[be:is]", "thì"], ["[key:smaller]", "nhỏ hơn"], ["[plain:than the donkey].", "con lừa"]], vi: "Con ngỗng nhỏ hơn con lừa." },
        { step: 2, image: img("bigger"), bad: "The cow is big than the sheep.", line: "[who:The cow] [be:is] [key:bigger] [plain:than the sheep].", vi: "Có than thì phải dùng bigger." },
        { step: 3, image: img("taller"), build: [["[who:Billy]", "Billy"], ["[be:is]", "thì"], ["[key:taller]", "cao hơn"], ["[plain:than Tim].", "Tim"]], vi: "Billy cao hơn Tim." },
        { step: 3, image: img("shorter"), line: "[who:Tim] [be:is] [key:shorter] [plain:than Billy].", vi: "Tim thấp hơn Billy." },
        { step: 4, image: img("horse"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:the horse]", "con ngựa"], ["[key:bigger]", "to hơn"], ["[plain:than the goat]?", "con dê"]], vi: "Con ngựa có to hơn con dê không?" },
        { step: 4, image: img("horse"), line: "[plain:Yes,] [who:it] [be:is].", vi: "Đúng vậy." },
        { step: 4, image: img("goose"), ask: { q: "[be:Is] [who:the goose] [key:bigger] [plain:than the cow]?", a: "[plain:No,] [who:it] [be:isn’t]." }, vi: "Con ngỗng to hơn con bò à?", aVi: "Không." },
      ] },
      builder: {
        how: "Put two animals on the seesaw. The big one goes down. Then tap a line to hear it.", howVi: "Đặt hai con lên bập bênh. Con to hơn sẽ xuống thấp. Chạm vào câu để nghe.",
        pickers: [
          { label: "Which two?", labelVi: "Hai con nào?", options: PAIRS.map(([a, b]) => ({ label: `${a} and ${b}` })) },
          { label: "Ask about", labelVi: "Hỏi về", options: [{ label: "bigger" }, { label: "smaller" }] },
        ],
        rows: seesawRows,
        legend: [["be", "is"], ["who", "the first animal"], ["key", "bigger / smaller"], ["plain", "than …"]],
      },
      oops: { wrong: "The horse is big than the goat.", right: "The horse is bigger than the goat.", tip: "With than, add er.", tipVi: "Có than thì thêm er." },
    },

    /* ---------------- 3: loud, quiet, fast, slow and the song (p. 106) ---------------- */
    {
      id: "3", title: "On the farm", titleVi: "Ở nông trại", sub: "Loud, quiet, fast, slow and a song", subVi: "Ồn, yên, nhanh, chậm và bài hát", page: "106", cols: 4, stop: img("loud"),
      words: [
        w("loud", "ồn ào, to tiếng", "loud", "The goose is loud.", "Con ngỗng ồn ào."),
        w("quiet", "yên lặng", "quiet", "The sheep is quiet.", "Con cừu yên lặng."),
        w("fast", "nhanh", "fast", "The horse is fast.", "Con ngựa nhanh."),
        w("slow", "chậm", "slow", "The cow is slow.", "Con bò chậm."),
      ],
      song: { title: "On the farm", titleVi: "Ở nông trại", page: "106", note: "Listen to the song from the book. Put your hand up when you hear one of these words.", noteVi: "Nghe bài hát trong sách. Giơ tay khi nghe thấy một trong các từ này.",
        listenFor: ["loud", "quiet", "fast", "slow", "cow", "goose", "horse", "sheep"] },
      grammar: { steps: [
        { step: "Step 1 · Say · Miêu tả", title: "The goose is loud", titleVi: "Con ngỗng ồn ào", formula: "The + animal + is + word.",
          arrows: [["a loud goose", "The goose is loud.", "Đưa từ miêu tả ra sau is."], ["The goose is loud.", "It’s loud.", "Nói lại lần sau: It’s."]],
          en: "Put the word after is.", vi: "Từ miêu tả đứng sau is.", image: img("loud"),
          examples: [["The goose is loud.", "Con ngỗng ồn ào."], ["The cow is slow.", "Con bò chậm."]] },
        { step: "Step 2 · Opposites · Trái nghĩa", title: "loud or quiet? fast or slow?", titleVi: "ồn hay yên? nhanh hay chậm?", formula: "Is + the animal + word?\nNo, it isn’t. It’s + opposite.",
          arrows: [["loud", "quiet", "Ồn ↔ yên lặng."], ["fast", "slow", "Nhanh ↔ chậm."], ["Is the cow fast?", "No, it isn’t. It’s slow.", "Không đúng thì nói từ trái nghĩa."]],
          en: "Say no, then the opposite word.", vi: "Nói No, rồi từ trái nghĩa.", images: [img("fast"), img("slow")],
          examples: [["Is the cow fast? No, it isn’t. It’s slow.", "Con bò nhanh à? Không. Nó chậm."], ["Is the sheep loud? No, it isn’t. It’s quiet.", "Con cừu ồn à? Không. Nó yên lặng."]] },
        { step: "Step 3 · More · Hơn", title: "louder than, faster than", titleVi: "ồn hơn, nhanh hơn", formula: "A + is + word-er + than + B",
          arrows: [["loud", "louder", "Thêm er: ồn hơn."], ["fast", "faster", "Thêm er: nhanh hơn."], ["The horse is faster.", "The horse is faster than the cow.", "than + con đem ra so."]],
          en: "Add er and than, just like bigger.", vi: "Thêm er và than, giống bigger.", images: [img("loud"), img("quiet")],
          examples: [["The goose is louder than the sheep.", "Con ngỗng ồn hơn con cừu."], ["The horse is faster than the cow.", "Con ngựa nhanh hơn con bò."]] },
      ], slides: [
        { step: 1, image: img("loud"), top: "Loud", build: [["[who:The goose]", "con ngỗng"], ["[be:is]", "thì"], ["[key:loud].", "ồn ào"]], vi: "Con ngỗng ồn ào." },
        { step: 1, image: img("quiet"), build: [["[who:The sheep]", "con cừu"], ["[be:is]", "thì"], ["[key:quiet].", "yên lặng"]], vi: "Con cừu yên lặng." },
        { step: 1, image: img("fast"), line: "[who:The horse] [be:is] [key:fast].", vi: "Con ngựa nhanh." },
        { step: 1, image: img("slow"), ask: { q: "[be:Is] [who:the cow] [key:slow]?", a: "[plain:Yes,] [who:it] [be:is]." }, vi: "Con bò có chậm không?", aVi: "Có." },
        { step: 2, image: img("loud"), pair: ["loud", "quiet"], mark: "↔", vi: "ồn ↔ yên lặng", say: "loud. quiet." },
        { step: 2, image: img("fast"), pair: ["fast", "slow"], mark: "↔", vi: "nhanh ↔ chậm", say: "fast. slow." },
        { step: 2, image: img("slow"), ask: { q: "[be:Is] [who:the cow] [key:fast]?", a: "[plain:No,] [who:it] [be:isn’t]. [who:It|be:’s] [key:slow]." }, vi: "Con bò nhanh à?", aVi: "Không. Nó chậm." },
        { step: 3, image: img("loud"), build: [["[who:The goose]", "con ngỗng"], ["[be:is]", "thì"], ["[key:louder]", "ồn hơn"], ["[plain:than the sheep].", "con cừu"]], vi: "Con ngỗng ồn hơn con cừu." },
        { step: 3, image: img("fast"), line: "[who:The horse] [be:is] [key:faster] [plain:than the cow].", vi: "Con ngựa nhanh hơn con bò." },
      ] },
      oops: { wrong: "The goose is louder the sheep.", right: "The goose is louder than the sheep.", tip: "Don’t forget than.", tipVi: "Đừng quên than." },
    },

    /* ---------------- 4: phonics ee (p. 107) ---------------- */
    {
      id: "4", title: "ee says eee", titleVi: "Âm ee dài", sub: "Two letters, one long sound", subVi: "Hai chữ, một âm dài", page: "107", cols: 3, stop: img("tree"),
      words: [
        w("tree", "cái cây", "tree", "The sheep is under the tree.", "Con cừu ở dưới cái cây."),
        w("green", "màu xanh lá", "green", "The grass is green.", "Cỏ màu xanh lá."),
        w("three", "số ba", "three", "These are three trees.", "Đây là ba cái cây."),
        w("cheese", "phô mai", "cheese", "I like cheese.", "Mình thích phô mai."),
        w("feet", "bàn chân", "feet", "My feet are in the grass.", "Chân mình ở trong cỏ."),
        w("sheep", "con cừu", "sheep", "The sheep has four feet.", "Con cừu có bốn chân."),
      ],
      chant: { title: "Three sheep by the tree", titleVi: "Ba chú cừu bên cây", image: img("chant"), source: "A chant written for this review. The book’s chant is on page 107.", sourceVi: "Bài vè viết riêng cho trang ôn tập. Bài vè trong sách ở trang 107.", lines: [
        ["One, two, three, three green trees.", "Một, hai, ba, ba cái cây xanh.", "three"],
        ["Three sheep sleep by the tree.", "Ba chú cừu ngủ bên gốc cây.", "chant"],
        ["Cheese for you and cheese for me.", "Phô mai cho bạn, phô mai cho mình.", "cheese"],
        ["Green, green grass under my feet.", "Cỏ xanh, cỏ xanh dưới chân mình.", "feet"],
      ] },
      grammar: { title: "Sounds", titleVi: "Ghép âm", steps: [
        { step: "Step 1 · ee · Âm ee", title: "e and e say eee", titleVi: "hai chữ e đọc là i dài", formula: "e + e → ee",
          arrows: [["e … e", "ee", "Hai chữ e đứng cạnh nhau: đọc i kéo dài."], ["tr + ee", "tree", "Ghép âm đầu tr với ee."], ["f + ee + t", "feet", "ee nằm ở giữa từ."]],
          en: "Two e’s make one long sound.", vi: "Hai chữ e làm một âm dài.", images: [img("tree"), img("feet")],
          examples: [["ee, ee, tree.", "ee, ee, cái cây."], ["ee, ee, feet.", "ee, ee, bàn chân."]] },
        { step: "Step 2 · Start · Âm đầu", title: "tr, thr, gr", titleVi: "âm đầu + ee", formula: "start sound + ee",
          arrows: [["tr + ee", "tree", "tr + ee."], ["thr + ee", "three", "thr: đặt lưỡi giữa răng."], ["gr + ee + n", "green", "gr + ee + n."]],
          en: "Say the first sound, then ee.", vi: "Đọc âm đầu rồi đến ee.", images: [img("three"), img("green")],
          examples: [["three green trees", "ba cái cây xanh"], ["green grass", "cỏ xanh"]] },
        { step: "Step 3 · ch, sh · Âm xì", title: "cheese and sheep", titleVi: "phô mai và cừu", formula: "ch / sh + ee",
          arrows: [["ch + ee + se", "cheese", "ch như trong chair."], ["sh + ee + p", "sheep", "sh như trong shoes."]],
          en: "Ch and sh join ee too.", vi: "ch và sh cũng ghép với ee.", images: [img("cheese"), img("sheep")],
          examples: [["The sheep likes cheese.", "Con cừu thích phô mai."]] },
      ], slides: [
        { step: 1, image: img("tree"), pair: ["e e", "ee"], mark: "→", vi: "Hai chữ e: một âm i dài.", say: "ee. ee. tree." },
        { step: 1, image: img("tree"), build: [["[plain:tr]", "trờ"], ["[key:ee]", "i dài"]], vi: "tree: cái cây" },
        { step: 1, image: img("feet"), build: [["[plain:f]", "phờ"], ["[key:ee]", "i dài"], ["[plain:t]", "tờ"]], vi: "feet: bàn chân" },
        { step: 2, image: img("three"), build: [["[plain:thr]", "th + r"], ["[key:ee]", "i dài"]], vi: "three: số ba" },
        { step: 2, image: img("green"), build: [["[plain:gr]", "grờ"], ["[key:ee]", "i dài"], ["[plain:n]", "nờ"]], vi: "green: màu xanh lá" },
        { step: 3, image: img("cheese"), build: [["[plain:ch]", "chờ"], ["[key:ee]", "i dài"], ["[plain:se]", "dờ"]], vi: "cheese: phô mai" },
        { step: 3, image: img("sheep"), build: [["[plain:sh]", "sờ"], ["[key:ee]", "i dài"], ["[plain:p]", "pờ"]], vi: "sheep: con cừu" },
        { step: 3, image: img("green"), ask: { q: "[ask:Which] [plain:letters] [be:say] [who:eee]?", a: "[key:ee]" }, vi: "Chữ nào đọc là i dài?", aVi: "ee" },
      ] },
      oops: { wrong: "gren", right: "green", tip: "The long sound needs two e’s.", tipVi: "Âm dài cần hai chữ e." },
    },

    /* ---------------- 5: a letter about a farm trip (p. 108) ---------------- */
    {
      id: "5", title: "A trip to the farm", titleVi: "Chuyến đi nông trại", sub: "Read a letter", subVi: "Đọc một bức thư", page: "108", cols: 3, stop: img("bus"),
      words: [
        w("farm", "nông trại", "farm", "We go to the farm.", "Chúng mình đến nông trại."),
        w("bus", "xe buýt", "bus", "We go by bus.", "Chúng mình đi bằng xe buýt."),
        w("farmer", "bác nông dân", "farmer", "The farmer is happy.", "Bác nông dân rất vui."),
        w("boots", "đôi ủng", "boots", "Bring your boots.", "Hãy mang theo ủng."),
        w("hat", "cái mũ", "hat", "Bring your hat.", "Hãy mang theo mũ."),
        w("lunch", "bữa trưa", "lunch", "We eat lunch under a tree.", "Chúng mình ăn trưa dưới gốc cây."),
      ],
      reading: { title: "Dear Parents", titleVi: "Kính gửi phụ huynh", source: "A letter written for this review. The book’s letter is on page 108.", sourceVi: "Bức thư viết riêng cho trang ôn tập. Thư trong sách ở trang 108.",
        before: { q: "What can we do on a farm trip?", vi: "Đi nông trại thì làm được gì?", ideas: [["feed the goats", "feed", true], ["eat lunch", "picnic", true], ["draw the animals", "draw", true], ["go to bed", "quiet", false]] },
        paras: [
          { image: img("letter"), en: "Dear Parents, on Friday our class has a trip to a farm.", vi: "Kính gửi phụ huynh, thứ Sáu lớp chúng ta đi tham quan một nông trại." },
          { image: img("bus"), en: "We go by bus. The bus goes at nine o’clock. Please be at school at eight o’clock.", vi: "Chúng ta đi bằng xe buýt. Xe chạy lúc chín giờ. Xin cho các em đến trường lúc tám giờ." },
          { image: img("feed"), en: "At the farm we see cows, horses, goats and sheep. We feed the goats and draw the animals.", vi: "Ở nông trại, các em xem bò, ngựa, dê và cừu. Các em cho dê ăn và vẽ các con vật." },
          { image: img("picnic"), en: "We eat lunch under a big tree. Please bring a hat, boots and your lunch.", vi: "Các em ăn trưa dưới một gốc cây to. Xin mang theo mũ, ủng và đồ ăn trưa." },
          { image: img("farmer"), en: "We go home at three o’clock. Thank you! Ms. Lee", vi: "Ba giờ chiều các em về. Xin cảm ơn! Cô Lee" },
        ],
        checks: [
          { s: "The class goes on Friday.", vi: "Lớp đi vào thứ Sáu.", yes: true, proof: "on Friday our class has a trip to a farm" },
          { s: "They go to the farm by car.", vi: "Các bạn đi bằng ô tô.", yes: false, proof: "We go by bus." },
          { s: "The children feed the goats.", vi: "Các bạn cho dê ăn.", yes: true, proof: "We feed the goats" },
          { s: "They eat lunch in the bus.", vi: "Các bạn ăn trưa trên xe buýt.", yes: false, proof: "We eat lunch under a big tree." },
          { s: "They need a hat and boots.", vi: "Các bạn cần mũ và ủng.", yes: true, proof: "Please bring a hat, boots and your lunch." },
        ] },
      grammar: { steps: [
        { step: "Step 1 · How · Đi bằng gì", title: "We go by bus", titleVi: "Đi bằng xe buýt", formula: "We go + by + bus / car / bike",
          arrows: [["We go to the farm.", "We go to the farm by bus.", "by + phương tiện: đi bằng gì."], ["by a bus", "by bus", "Sau by không thêm a."]],
          en: "Say by bus. No a.", vi: "Nói by bus, không thêm a.", image: img("bus"),
          examples: [["We go to the farm by bus.", "Chúng mình đến nông trại bằng xe buýt."], ["I go to school by bike.", "Mình đi học bằng xe đạp."]] },
        { step: "Step 2 · When · Mấy giờ", title: "at nine o’clock", titleVi: "lúc chín giờ", formula: "thing + verb + at + number + o’clock",
          arrows: [["The bus goes.", "The bus goes at nine o’clock.", "Thêm at + giờ."], ["go", "goes", "Một chiếc xe → goes."]],
          en: "Put at before the time.", vi: "Trước giờ dùng at.", image: img("bus"),
          examples: [["The bus goes at nine o’clock.", "Xe buýt chạy lúc chín giờ."], ["We go home at three o’clock.", "Chúng mình về lúc ba giờ."]] },
        { step: "Step 3 · What · Thấy gì", title: "cows, horses and goats", titleVi: "bò, ngựa và dê", formula: "We see + animals, animals and animals.",
          arrows: [["cows. horses.", "cows, horses", "Giữa các con dùng dấu phẩy."], ["horses, goats", "horses and goats", "Trước con cuối dùng and."]],
          en: "Use commas, then and before the last one.", vi: "Dùng dấu phẩy, trước từ cuối dùng and.", images: [img("cow"), img("horse"), img("goat")],
          examples: [["We see cows, horses and goats.", "Chúng mình thấy bò, ngựa và dê."]] },
      ], slides: [
        { step: 1, image: img("bus"), top: "How", build: [["[who:We]", "chúng mình"], ["[key:go]", "đi"], ["[plain:to the farm]", "đến nông trại"], ["[plain:by bus].", "bằng xe buýt"]], vi: "Chúng mình đến nông trại bằng xe buýt." },
        { step: 1, image: img("bus"), bad: "We go by a bus.", line: "[who:We] [key:go] [plain:by bus].", vi: "Sau by không có a." },
        { step: 2, image: img("bus"), build: [["[who:The bus]", "xe buýt"], ["[key:goes]", "chạy"], ["[plain:at nine o’clock].", "lúc chín giờ"]], vi: "Xe buýt chạy lúc chín giờ." },
        { step: 2, image: img("farmer"), ask: { q: "[ask:What time] [be:do] [who:you] [key:go home]?", a: "[who:We] [key:go home] [plain:at three o’clock]." }, vi: "Mấy giờ các bạn về?", aVi: "Chúng mình về lúc ba giờ." },
        { step: 3, image: img("farm"), build: [["[who:We]", "chúng mình"], ["[key:see]", "thấy"], ["[plain:cows,]", "bò"], ["[plain:horses]", "ngựa"], ["[plain:and goats].", "và dê"]], vi: "Chúng mình thấy bò, ngựa và dê." },
        { step: 3, image: img("farm"), ask: { q: "[ask:What] [be:do] [who:you] [key:see] [plain:on the farm]?", a: "[who:I] [key:see] [plain:a big cow]." }, vi: "Bạn thấy gì ở nông trại?", aVi: "Mình thấy một con bò to." },
      ] },
      oops: { wrong: "We go to the farm by the bus.", right: "We go to the farm by bus.", tip: "by bus, by car, by bike.", tipVi: "by + phương tiện, không có a, the." },
    },

    /* ---------------- 6: how does it feel? listen, speak, write (p. 109) ---------------- */
    {
      id: "6", title: "How does it feel?", titleVi: "Nó thấy thế nào?", sub: "Listen, speak and write", subVi: "Nghe, nói và viết", page: "109", cols: 3, stop: img("feel-nervous"),
      words: [
        w("hungry", "đói", "feel-hungry", "The goat is hungry.", "Con dê đang đói."),
        w("thirsty", "khát", "feel-thirsty", "The cow is thirsty.", "Con bò đang khát."),
        w("hot", "nóng", "feel-hot", "The donkey is hot.", "Con lừa đang nóng."),
        w("happy", "vui", "feel-happy", "The goose is happy.", "Con ngỗng đang vui."),
        w("scared", "sợ", "feel-scared", "The sheep is scared.", "Con cừu đang sợ."),
        w("nervous", "lo lắng", "feel-nervous", "The horse is nervous.", "Con ngựa đang lo lắng."),
      ],
      listening: { title: "Who is it?", titleVi: "Con nào đây?", source: "Written for this review. The book’s recording is for page 109.", sourceVi: "Viết riêng cho trang ôn tập. Bài nghe trong sách ở trang 109.", items: [
        { say: "This animal is very big. It is thirsty. It drinks and drinks.", vi: "Con này rất to. Nó khát. Nó uống mãi.", answer: "cow", options: ["goose", "cow", "goat"] },
        { say: "This animal is small and loud. It is happy today.", vi: "Con này nhỏ và ồn. Hôm nay nó vui.", answer: "goose", options: ["horse", "sheep", "goose"] },
        { say: "This animal is very fast. It is nervous.", vi: "Con này rất nhanh. Nó đang lo lắng.", answer: "horse", options: ["horse", "cow", "donkey"] },
        { say: "This animal is quiet. It is scared. It hides behind the tree.", vi: "Con này yên lặng. Nó đang sợ. Nó trốn sau cây.", answer: "sheep", options: ["goat", "sheep", "goose"] },
        { say: "This animal is hungry. It eats my hat!", vi: "Con này đang đói. Nó ăn mũ của tớ!", answer: "goat", options: ["donkey", "cow", "goat"] },
        { say: "This animal is smaller than the horse. It is hot.", vi: "Con này nhỏ hơn con ngựa. Nó đang nóng.", answer: "donkey", options: ["donkey", "horse", "goose"] },
      ] },
      writing: { title: "A farm visit", titleVi: "Một lần đi nông trại", lines: [
        { en: "I go to the farm by ___.", options: ["bus", "car", "bike"] },
        { en: "I see a cow and a ___.", options: ["goose", "goat", "horse"] },
        { en: "The cow is big and ___.", options: ["slow", "quiet", "hungry"] },
        { en: "I am ___ and happy.", options: ["hot", "thirsty", "hungry"] },
      ] },
      grammar: { steps: [
        { step: "Step 1 · Feel · Cảm xúc", title: "The goat is hungry", titleVi: "Con dê đang đói", formula: "The + animal + is + feeling.",
          arrows: [["The goat is hungry.", "It’s hungry.", "Đã biết con gì thì nói It’s."], ["hungry", "not hungry", "Không đói: It isn’t hungry."]],
          en: "Say the animal, is, then the feeling.", vi: "Con vật, is, rồi cảm xúc.", image: img("feel-hungry"),
          examples: [["The goat is hungry.", "Con dê đang đói."], ["It’s thirsty.", "Nó đang khát."]] },
        { step: "Step 2 · Guess · Đoán", title: "What is it?", titleVi: "Nó là con gì?", formula: "It’s + feeling. What is it?\nIt’s the + animal.",
          arrows: [["It’s nervous.", "What is it?", "Nói gợi ý trước, rồi hỏi bạn."], ["What is it?", "It’s the horse.", "Trả lời: It’s the + con vật."]],
          en: "Give a clue. Your friend guesses.", vi: "Cho gợi ý, bạn đoán.", image: img("feel-nervous"),
          examples: [["It’s nervous. What is it? It’s the horse.", "Nó đang lo lắng. Nó là con gì? Con ngựa."]] },
        { step: "Step 3 · and · Nối câu", title: "big and slow", titleVi: "to và chậm", formula: "The + animal + is + word + and + word.",
          arrows: [["The cow is big. The cow is slow.", "The cow is big and slow.", "Hai câu cùng nói về một con → nối bằng and."], ["is big and is slow", "is big and slow", "Không cần lặp lại is."]],
          en: "Use and to join two sentences.", vi: "Dùng and để nối hai câu.", image: img("cow"),
          examples: [["The cow is big and slow.", "Con bò to và chậm."], ["The goose is small and loud.", "Con ngỗng nhỏ và ồn."]] },
        { step: "Step 4 · What a …! · Cảm thán", title: "What a big cow!", titleVi: "Con bò to quá!", formula: "What a + word + animal!",
          arrows: [["The cow is big.", "What a big cow!", "Khen hoặc ngạc nhiên: What a …!"], ["cow big", "big cow", "Từ miêu tả đứng trước con vật."]],
          en: "Say What a, the word, then the animal.", vi: "What a, rồi từ miêu tả, rồi con vật.", images: [img("cow"), img("loud")],
          examples: [["What a big cow!", "Con bò to quá!"], ["What a loud goose!", "Con ngỗng ồn quá!"]] },
      ], slides: [
        { step: 1, image: img("feel-hungry"), top: "Feel", build: [["[who:The goat]", "con dê"], ["[be:is]", "đang"], ["[key:hungry].", "đói"]], vi: "Con dê đang đói." },
        { step: 1, image: img("feel-thirsty"), line: "[who:It|be:’s] [key:thirsty].", vi: "Nó đang khát." },
        { step: 2, image: img("feel-nervous"), top: "Guess", build: [["[who:It|be:’s]", "nó đang"], ["[key:nervous].", "lo lắng"], ["[ask:What] [be:is] [who:it]?", "nó là con gì"]], vi: "Nó đang lo lắng. Nó là con gì?" },
        { step: 2, image: img("feel-nervous"), line: "[who:It|be:’s] [plain:the horse].", vi: "Đó là con ngựa." },
        { step: 2, image: img("feel-hot"), ask: { q: "[who:It|be:’s] [key:hot]. [ask:What] [be:is] [who:it]?", a: "[who:It|be:’s] [plain:the donkey]." }, vi: "Nó đang nóng. Nó là con gì?", aVi: "Con lừa." },
        { step: 3, image: img("cow"), build: [["[who:The cow]", "con bò"], ["[be:is]", "thì"], ["[key:big]", "to"], ["[plain:and]", "và"], ["[key:slow].", "chậm"]], vi: "Con bò to và chậm." },
        { step: 3, image: img("goose"), line: "[who:The goose] [be:is] [key:small] [plain:and] [key:loud].", vi: "Con ngỗng nhỏ và ồn." },
        { step: 4, image: img("cow"), top: "Wow!", build: [["[ask:What a]", "thật là"], ["[key:big]", "to"], ["[who:cow]!", "con bò"]], vi: "Con bò to quá!" },
        { step: 4, image: img("loud"), ask: { q: "[be:The] [who:goose] [be:is] [key:loud].", a: "[ask:What a] [key:loud] [who:goose]!" }, vi: "Đổi thành câu cảm thán.", aVi: "Con ngỗng ồn quá!" },
      ] },
      builder: {
        how: "Pick a feeling. Guess the animal, then tap the line to hear it.", howVi: "Chọn một cảm xúc. Đoán con vật rồi chạm vào câu để nghe.",
        pickers: [{ label: "The clue", labelVi: "Gợi ý", options: FEEL.map(([feel]) => ({ label: feel })) }],
        rows: clueRows,
        legend: [["ask", "question"], ["be", "is"], ["who", "it"], ["key", "the feeling"], ["plain", "the animal"]],
      },
      oops: { wrong: "What big cow!", right: "What a big cow!", tip: "One animal needs a.", tipVi: "Một con thì phải có a." },
    },

    /* ---------------- 7: Fluency Time: at a party, make a present (p. 110-111) ---------------- */
    {
      id: "7", title: "At a party", titleVi: "Ở bữa tiệc", sub: "Fluency Time and a present to make", subVi: "Giao tiếp và làm một món quà", page: "110–111", cols: 3, stop: img("party-3"),
      words: [
        w("Welcome to the party.", "Chào mừng đến bữa tiệc.", "party-1", "Welcome to the party.", "Chào mừng đến bữa tiệc."),
        w("Thank you for having me.", "Cảm ơn đã mời mình.", "party-2", "Thank you for having me.", "Cảm ơn đã mời mình."),
        w("This is for you.", "Cái này tặng bạn.", "party-3", "This is for you.", "Cái này tặng bạn."),
        w("Thank you.", "Cảm ơn.", "party-4", "Thank you. I like it.", "Cảm ơn. Mình thích lắm."),
        w("You’re welcome.", "Không có gì.", "party-5", "You’re welcome.", "Không có gì."),
        w("See you soon.", "Hẹn sớm gặp lại.", "party-6", "Bye! See you soon.", "Tạm biệt! Hẹn gặp lại."),
      ],
      story: { title: "Rosy’s party", titleVi: "Bữa tiệc của Rosy", right: ["Tim"], source: "A dialogue written for this review. The book’s dialogue is on page 110.", sourceVi: "Hội thoại viết riêng cho trang ôn tập. Hội thoại trong sách ở trang 110.", panels: [
        { image: img("party-1"), alt: "Rosy opens the door to Tim", lines: [["Rosy", "Hello, Tim! Welcome to the party.", "Chào Tim! Chào mừng đến bữa tiệc."], ["Tim", "Thank you for having me.", "Cảm ơn bạn đã mời mình."]] },
        { image: img("party-3"), alt: "Tim gives Rosy a present", lines: [["Tim", "This is for you.", "Cái này tặng bạn."], ["Rosy", "Thank you! What is it?", "Cảm ơn! Cái gì thế?"]] },
        { image: img("party-4"), alt: "Rosy holds up a clay goose she unwrapped", lines: [["Rosy", "A goose! Thank you.", "Một chú ngỗng! Cảm ơn nhé."], ["Tim", "You’re welcome.", "Không có gì."]] },
        { image: img("party-6"), alt: "Tim waves goodbye at the door", lines: [["Tim", "Goodbye, Rosy!", "Tạm biệt Rosy!"], ["Rosy", "Bye, Tim. See you soon.", "Chào Tim. Hẹn sớm gặp lại."]] },
      ] },
      grammar: { kind: "talk", title: "Party talk", titleVi: "Nói ở bữa tiệc", steps: [
        { step: "Step 1 · Come in · Mời vào", title: "Welcome!", titleVi: "Chào mừng!", formula: "Welcome to the + place.\nThank you for having me.",
          arrows: [["Hello.", "Welcome to the party.", "Chủ nhà chào khách bằng Welcome."], ["Welcome to the party.", "Thank you for having me.", "Khách cảm ơn vì được mời."]],
          en: "Say welcome, then say thank you.", vi: "Chủ nhà chào mừng, khách cảm ơn.", images: [img("party-1"), img("party-2")],
          examples: [["Welcome to the party.", "Chào mừng đến bữa tiệc."], ["Thank you for having me.", "Cảm ơn đã mời mình."]] },
        { step: "Step 2 · Present · Tặng quà", title: "This is for you", titleVi: "Cái này tặng bạn", formula: "This is for you.\nThank you. → You’re welcome.",
          arrows: [["This is for you.", "Thank you.", "Nhận quà thì nói Thank you."], ["Thank you.", "You’re welcome.", "Được cảm ơn thì đáp You’re welcome."]],
          en: "Give, thank, and answer.", vi: "Tặng, cảm ơn, rồi đáp lại.", images: [img("party-3"), img("party-4")],
          examples: [["This is for you. Thank you. You’re welcome.", "Tặng bạn. Cảm ơn. Không có gì."]] },
        { step: "Step 3 · Goodbye · Chào về", title: "See you soon", titleVi: "Hẹn gặp lại", formula: "Goodbye. See you soon.",
          arrows: [["Goodbye.", "Goodbye. See you soon.", "Thêm See you soon: hẹn sớm gặp lại."]],
          en: "Say goodbye and see you soon.", vi: "Chào tạm biệt và hẹn gặp lại.", image: img("party-6"),
          examples: [["Bye! See you soon.", "Tạm biệt! Hẹn sớm gặp lại."]] },
        { step: "Step 4 · Make · Làm quà", title: "Make a present", titleVi: "Làm một món quà", formula: "action + the + thing",
          arrows: [["fold", "Fold the paper.", "Gấp đôi tờ giấy."], ["draw", "Draw an animal.", "Vẽ một con vật."], ["give", "Give it to a friend.", "Tặng cho bạn: This is for you."]],
          en: "Start with the action word.", vi: "Bắt đầu bằng từ chỉ việc làm.", image: img("make-present"),
          examples: [["Fold the paper.", "Gấp tờ giấy lại."], ["Draw a goose and color it.", "Vẽ một con ngỗng rồi tô màu."]] },
      ], slides: [
        { step: 1, image: img("party-1"), top: "Welcome", build: [["[key:Welcome]", "chào mừng"], ["[plain:to the party].", "đến bữa tiệc"]], vi: "Chào mừng đến bữa tiệc." },
        { step: 1, image: img("party-2"), build: [["[key:Thank you]", "cảm ơn"], ["[plain:for having me].", "vì đã mời mình"]], vi: "Cảm ơn đã mời mình." },
        { step: 1, image: img("party-1"), ask: { q: "[key:Welcome] [plain:to the party].", a: "[key:Thank you] [plain:for having me]." }, vi: "Chủ nhà chào. Em đáp thế nào?", aVi: "Cảm ơn đã mời mình." },
        { step: 2, image: img("party-3"), top: "For you", build: [["[who:This]", "cái này"], ["[be:is]", "là"], ["[key:for you].", "cho bạn"]], vi: "Cái này tặng bạn." },
        { step: 2, image: img("party-4"), line: "[key:Thank you].", vi: "Cảm ơn." },
        { step: 2, image: img("party-5"), pair: ["you are", "you’re"], vi: "you’re là cách viết ngắn của you are.", say: "you are. you’re welcome." },
        { step: 2, image: img("party-4"), ask: { q: "[key:Thank you].", a: "[who:You|be:’re] [key:welcome]." }, vi: "Bạn nói cảm ơn. Em đáp thế nào?", aVi: "Không có gì." },
        { step: 3, image: img("party-6"), build: [["[plain:Goodbye.]", "tạm biệt"], ["[key:See you soon].", "hẹn sớm gặp lại"]], vi: "Tạm biệt. Hẹn gặp lại." },
        { step: 4, image: img("make-present"), build: [["[key:Draw]", "vẽ"], ["[plain:an animal]", "một con vật"], ["[plain:and color it].", "rồi tô màu"]], vi: "Vẽ một con vật rồi tô màu." },
        { step: 4, image: img("make-present"), ask: { q: "[ask:What] [be:do] [who:you] [key:say]?", a: "[who:This] [be:is] [key:for you]." }, vi: "Đưa quà thì em nói gì?", aVi: "Cái này tặng bạn." },
      ] },
      oops: { wrong: "This for you.", right: "This is for you.", tip: "Don’t forget is.", tipVi: "Đừng quên is." },
    },
  ];

  const questions = [
    /* 1 farm animals */
    mc("1", "What’s this?", "a cow", ["a cow", "a horse", "a goose"], pic("cow")),
    mc("1", "What’s this?", "a goat", ["a sheep", "a goat", "a donkey"], pic("goat")),
    mc("1", "What’s this?", "a donkey", ["a donkey", "a cow", "a goat"], pic("donkey")),
    mc("1", "Which animal says “Honk!”?", "the goose", ["the goose", "the sheep", "the cow"]),
    mc("1", "Choose the right one for two animals.", "two sheep", ["two sheep", "two sheeps", "two a sheep"], pic("story-3")),
    mc("1", "___ is a horse.", "This", ["This", "These", "They"], pic("horse")),
    mc("1", "___ are two cows.", "These", ["This", "These", "It"]),
    tf("1", "This is a goose.", true, pic("goose")),
    tf("1", "This is a horse.", false, pic("cow")),
    tf("1", "In the story, the goat takes Billy’s hat.", true, pic("story-2")),
    blank("1", "Write the word. g _ _ t", "goat", pic("goat", { hint: "con dê" })),
    blank("1", "Write the word: con ngựa", "horse", pic("horse")),
    order("1", "These are two sheep.", ["These", "are", "two", "sheep."], pic("story-3")),
    order("1", "What’s this?", ["What’s", "this?"]),
    /* 2 comparatives */
    mc("2", "The cow is ___ than the sheep.", "bigger", ["bigger", "big", "smaller"], pic("bigger")),
    mc("2", "The goose is ___ than the donkey.", "smaller", ["smaller", "small", "bigger"], pic("smaller")),
    mc("2", "Billy is ___ than Tim.", "taller", ["taller", "tall", "shorter"], pic("taller")),
    mc("2", "Tim is ___ than Billy.", "shorter", ["shorter", "short", "taller"], pic("shorter")),
    mc("2", "Which word is right?", "bigger", ["bigger", "biger", "biggger"]),
    mc("2", "The horse is bigger ___ the goat.", "than", ["than", "then", "and"]),
    mc("2", "Is the horse bigger than the goat?", "Yes, it is.", ["Yes, it is.", "No, it isn’t."], pic("horse")),
    mc("2", "Is the goose bigger than the cow?", "No, it isn’t.", ["Yes, it is.", "No, it isn’t."], pic("goose")),
    tf("2", "A sheep is smaller than a cow.", true),
    tf("2", "A goose is bigger than a horse.", false),
    blank("2", "big → ___", "bigger", { hint: "Two g’s." }),
    blank("2", "small → ___", "smaller"),
    order("2", "The cow is bigger than the sheep.", ["The", "cow", "is", "bigger", "than", "the", "sheep."]),
    order("2", "Is the horse bigger than the goat?", ["Is", "the", "horse", "bigger", "than", "the", "goat?"]),
    /* 3 loud quiet fast slow */
    mc("3", "The goose is ___.", "loud", ["loud", "quiet", "slow"], pic("loud")),
    mc("3", "The sheep is ___.", "quiet", ["loud", "quiet", "fast"], pic("quiet")),
    mc("3", "The horse is ___.", "fast", ["slow", "fast", "quiet"], pic("fast")),
    mc("3", "The cow is ___.", "slow", ["fast", "loud", "slow"], pic("slow")),
    mc("3", "What is the opposite of loud?", "quiet", ["quiet", "fast", "slow"]),
    mc("3", "What is the opposite of fast?", "slow", ["loud", "slow", "big"]),
    mc("3", "The goose is ___ than the sheep.", "louder", ["loud", "louder", "quiet"], pic("loud")),
    mc("3", "The horse is faster ___ the cow.", "than", ["than", "is", "a"], pic("fast")),
    tf("3", "A horse is fast.", true, pic("fast")),
    tf("3", "This animal is loud.", false, pic("quiet")),
    blank("3", "Write the word: yên lặng", "quiet", pic("quiet")),
    blank("3", "Write the word: chậm", "slow", pic("slow")),
    order("3", "The goose is louder than the sheep.", ["The", "goose", "is", "louder", "than", "the", "sheep."]),
    order("3", "No, it isn’t. It’s slow.", ["No,", "it", "isn’t.", "It’s", "slow."]),
    /* 4 ee */
    mc("4", "Which letters say the long sound in tree?", "ee", ["ee", "tr", "er"], pic("tree")),
    mc("4", "Which word has ee?", "green", ["green", "goat", "grass"]),
    mc("4", "Which word has ee?", "feet", ["farm", "feet", "fast"]),
    mc("4", "What’s this?", "cheese", ["cheese", "chair", "green"], pic("cheese")),
    mc("4", "How many trees?", "three", ["tree", "three", "green"], pic("three")),
    mc("4", "The grass is ___.", "green", ["green", "three", "cheese"], pic("green")),
    tf("4", "Sheep has the ee sound.", true, pic("sheep")),
    tf("4", "Cow has the ee sound.", false, pic("cow")),
    blank("4", "Write the word. tr _ _", "tree", pic("tree")),
    blank("4", "Write the word. ch _ _ se", "cheese", pic("cheese")),
    blank("4", "Write the word. f _ _ t", "feet", pic("feet")),
    blank("4", "Write the word. gr _ _ n", "green", pic("green")),
    order("4", "These are three trees.", ["These", "are", "three", "trees."]),
    /* 5 a farm trip */
    mc("5", "What’s this?", "a bus", ["a bus", "a farm", "a hat"], pic("bus")),
    mc("5", "What are these?", "boots", ["boots", "a hat", "lunch"], pic("boots")),
    mc("5", "How does the class go to the farm?", "by bus", ["by bus", "by car", "by bike"], { passage: "We go by bus. The bus goes at nine o’clock." }),
    mc("5", "What time does the bus go?", "at nine o’clock", ["at eight o’clock", "at nine o’clock", "at three o’clock"], { passage: "The bus goes at nine o’clock. Please be at school at eight o’clock." }),
    mc("5", "Where do they eat lunch?", "under a big tree", ["under a big tree", "in the bus", "at school"], { passage: "We eat lunch under a big tree." }),
    mc("5", "What time do they go home?", "at three o’clock", ["at nine o’clock", "at three o’clock", "at six o’clock"], { passage: "We go home at three o’clock." }),
    tf("5", "The class trip is on Friday.", true, { passage: "On Friday our class has a trip to a farm." }),
    tf("5", "The children feed the horses.", false, { passage: "We feed the goats and draw the animals." }),
    mc("5", "Which is right?", "cows, horses and goats", ["cows, horses and goats", "cows and horses goats", "cows horses, and, goats"]),
    blank("5", "We go to the farm ___ bus.", "by"),
    blank("5", "Write the word: nông trại", "farm", pic("farm")),
    order("5", "We go to the farm by bus.", ["We", "go", "to", "the", "farm", "by", "bus."]),
    order("5", "The bus goes at nine o’clock.", ["The", "bus", "goes", "at", "nine", "o’clock."]),
    /* 6 feelings */
    mc("6", "The goat is ___.", "hungry", ["hungry", "thirsty", "scared"], pic("feel-hungry")),
    mc("6", "The cow is ___.", "thirsty", ["happy", "thirsty", "hungry"], pic("feel-thirsty")),
    mc("6", "The donkey is ___.", "hot", ["hot", "scared", "happy"], pic("feel-hot")),
    mc("6", "The sheep is ___.", "scared", ["happy", "hot", "scared"], pic("feel-scared")),
    mc("6", "It’s nervous. What is it?", "It’s the horse.", ["It’s the horse.", "It’s the goose.", "It’s the goat."], pic("feel-nervous")),
    mc("6", "The cow is big ___ slow.", "and", ["and", "than", "a"], pic("cow")),
    mc("6", "Which is right?", "What a big cow!", ["What a big cow!", "What big a cow!", "What a cow big!"], pic("cow")),
    mc("6", "Join them: The goose is small. The goose is loud.", "The goose is small and loud.", ["The goose is small and loud.", "The goose is small than loud.", "The goose and small is loud."], pic("goose")),
    tf("6", "This animal is happy.", true, pic("feel-happy")),
    tf("6", "This animal is scared.", false, pic("feel-happy")),
    blank("6", "Write the word: đói", "hungry", pic("feel-hungry")),
    blank("6", "What a ___ goose! (ồn)", "loud", pic("loud")),
    order("6", "The cow is big and slow.", ["The", "cow", "is", "big", "and", "slow."]),
    order("6", "What a loud goose!", ["What", "a", "loud", "goose!"]),
    /* 7 at a party */
    mc("7", "A friend comes to your party. You say:", "Welcome to the party.", ["Welcome to the party.", "See you soon.", "You’re welcome."], pic("party-1")),
    mc("7", "You give a present. You say:", "This is for you.", ["This is for you.", "Thank you for having me.", "Goodbye."], pic("party-3")),
    mc("7", "A friend gives you a present. You say:", "Thank you.", ["You’re welcome.", "Thank you.", "Welcome to the party."], pic("party-4")),
    mc("7", "A friend says “Thank you.” You say:", "You’re welcome.", ["You’re welcome.", "Thank you for having me.", "This is for you."], pic("party-5")),
    mc("7", "Your friend goes home. You say:", "See you soon.", ["See you soon.", "Welcome to the party.", "This is for you."], pic("party-6")),
    mc("7", "“Welcome to the party.” — “Thank you for ___ me.”", "having", ["having", "have", "has"]),
    tf("7", "You’re welcome is short for You are welcome.", true),
    tf("7", "Say “See you soon” when you come in.", false),
    blank("7", "This is ___ you.", "for"),
    blank("7", "See you ___.", "soon"),
    order("7", "This is for you.", ["This", "is", "for", "you."], pic("party-3")),
    order("7", "Thank you for having me.", ["Thank", "you", "for", "having", "me."], pic("party-2")),
    order("7", "Welcome to the party.", ["Welcome", "to", "the", "party."], pic("party-1")),
  ];

  window.PEA_UNIT = {
    meta: { id: "ff2-unit13-farm-show", title: "Farm Show", titleWords: ["Farm", "Show"], course: "Family and Friends 2, Unit 13" },
    design: {
      concept: "a village farm show modelled in plasticine: show pens on the grass, a wooden seesaw where the class judges which animal is bigger, and prize rosettes",
      navigation: "a fence rail of prize rosettes, one per lesson; a finished lesson’s rosette turns gold in the middle",
      signature: "a farm seesaw that tips to the bigger animal and builds the sentence; a judge’s clipboard for grammar; a rosette pinned on every winner at the end",
      fonts: ["Cherry Bomb One", "Andika"],
      palette: ["#9b1c10", "#ffd23a", "#557a00", "#ffc9a3", "#14679f", "#d9f0ff"],
      motifs: ["prize rosettes", "split-rail fence", "rolling clay hills", "judge’s clipboard", "wooden seesaw"],
    },
    theme: { colors: { deep: "#9b1c10", accent1: "#ffd23a", accent2: "#557a00", accent3: "#ffc9a3", accent4: "#14679f", sky: "#d9f0ff", paper: "#ffffff", ink: "#2a1a12" } },
    hero: { image: img("hero"), alt: "A clay farm show with a red barn, green hills and six farm animals", line: "Judge the farm animals. Who is bigger?", lineVi: "Làm giám khảo hội chợ nông trại. Con nào to hơn?", start: "Open the gate", focus: "70% 50%" },
    /* the six animals by size (bigger number = bigger), for the seesaw */
    sizes: Object.fromEntries(ANIMALS.map((a) => [a, ZOO[a][1]])),
    lessons,
    final: {
      intro: "The show is nearly over. Look at every pen one more time.", introVi: "Hội chợ sắp kết thúc. Xem lại từng chuồng nhé.",
      summary: [
        { lesson: "Animals", lessonVi: "Con vật", cue: "What’s this?", cueVi: "Đây là con gì?", reply: "It’s a cow.", replyVi: "Đó là con bò." },
        { lesson: "Compare", lessonVi: "So sánh", cue: "Is the horse bigger than the goat?", cueVi: "Ngựa to hơn dê à?", reply: "Yes, it is.", replyVi: "Đúng vậy." },
        { lesson: "Loud and quiet", lessonVi: "Ồn và yên", cue: "Is the cow fast?", cueVi: "Con bò nhanh à?", reply: "No, it isn’t. It’s slow.", replyVi: "Không. Nó chậm." },
        { lesson: "ee", lessonVi: "Âm ee", cue: "Say ee.", cueVi: "Đọc âm ee.", reply: "three green trees", replyVi: "ba cái cây xanh" },
        { lesson: "Farm trip", lessonVi: "Đi nông trại", cue: "How do you go?", cueVi: "Đi bằng gì?", reply: "We go by bus.", replyVi: "Bằng xe buýt." },
        { lesson: "Feelings", lessonVi: "Cảm xúc", cue: "It’s nervous. What is it?", cueVi: "Nó lo lắng. Con gì?", reply: "It’s the horse.", replyVi: "Con ngựa." },
        { lesson: "Party", lessonVi: "Bữa tiệc", cue: "This is for you.", cueVi: "Tặng bạn này.", reply: "Thank you.", replyVi: "Cảm ơn." },
      ],
      stories: [
        { title: "A day at the show", titleVi: "Một ngày ở hội chợ", right: ["Grace"], lines: [
          ["Billy", "Look at all the animals!", "Nhìn các con vật kìa!"],
          ["Grace", "The horse is bigger than the goat.", "Ngựa to hơn dê."],
          ["Billy", "What a loud goose!", "Con ngỗng ồn quá!"],
          ["Grace", "It’s hungry. Look, it eats cheese!", "Nó đói đấy. Nhìn kìa, nó ăn phô mai!"],
          ["Billy", "Bye, animals! See you soon.", "Tạm biệt nhé! Hẹn gặp lại."],
        ] },
      ],
      skip: [],
      stop: img("cover-big"),
    },
    collect: {
      lock: "rosette",
      items: [["cow", "con bò"], ["goat", "con dê"], ["horse", "con ngựa"], ["sheep", "con cừu"], ["donkey", "con lừa"], ["goose", "con ngỗng"], ["tree", "cái cây"], ["cheese", "phô mai"], ["bus", "xe buýt"], ["farmer", "bác nông dân"]]
        .map(([word, vi]) => ({ word, vi, image: img(word) })),
      board: "{n} of {total} rosettes pinned", boardVi: "Đã gắn {n} / {total} nơ",
      got: "A rosette for the {word}!", gotVi: "Một chiếc nơ cho {vi}!",
      all: "Every winner has a rosette. Best judge ever!", allVi: "Con nào cũng có nơ. Giám khảo xuất sắc!",
      some: "{n} rosettes so far. Keep judging!", someVi: "Đã có {n} chiếc nơ. Chấm tiếp nhé!",
      again: "Judge again", againVi: "Chấm lại",
      how: "Answer right to pin a rosette.", howVi: "Trả lời đúng để gắn một chiếc nơ.",
      finish: "Close the show", cheerAll: "What a show!", cheerSome: "Good judging!",
    },
    questions,
  };
})();
