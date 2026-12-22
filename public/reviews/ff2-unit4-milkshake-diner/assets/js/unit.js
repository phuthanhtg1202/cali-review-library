/* Rosy’s Milkshake Diner, Family and Friends 2 Unit 4 “Do you have a milkshake?” (Cali Book 2).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/diner.js.
   Content comes from the Student Book unit (pages 32-37): food words and the picnic story, Do you have…? / Does he have…?,
   numbers 10-100 and the counting song, the blends gr br fr, the pizza caption story, and fruit at the market.
   The pictures in assets/img/ are the finished artwork: ART-PROMPTS.md has the prompt behind each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const fix = (from, to, vi, en) => [from, to, vi, en, "fix"];
  const chg = (from, to, vi, en) => [from, to, vi, en, "change"];

  /* ---------- lesson 2 builder: who × food × yes/no ---------- */
  const WHO = [
    { label: "you", image: img("ask-you"), q: "[be:Do] [who:you]", yes: "[plain:Yes,] [who:I] [be:do].", no: "[plain:No,] [who:I] [be:don|be:’t].", qv: "Bạn có", yv: "Có, mình có.", nv: "Không, mình không có." },
    { label: "Tim (he)", image: img("tim"), q: "[be:Does] [who:he]", yes: "[plain:Yes,] [who:he] [be:does].", no: "[plain:No,] [who:he] [be:doesn|be:’t].", qv: "Bạn ấy (nam) có", yv: "Có, bạn ấy có.", nv: "Không, bạn ấy không có." },
    { label: "Rosy (she)", image: img("rosy-face"), q: "[be:Does] [who:she]", yes: "[plain:Yes,] [who:she] [be:does].", no: "[plain:No,] [who:she] [be:doesn|be:’t].", qv: "Bạn ấy (nữ) có", yv: "Có, bạn ấy có.", nv: "Không, bạn ấy không có." },
  ];
  const FOOD = [
    { label: "a milkshake", image: img("milkshake"), vi: "sữa lắc" }, { label: "a pizza", image: img("pizza"), vi: "bánh pizza" },
    { label: "salad", image: img("salad"), vi: "rau trộn" }, { label: "fries", image: img("fries"), vi: "khoai tây chiên" },
  ];
  const rows2 = [];
  WHO.forEach((w, i) => FOOD.forEach((f, j) => [0, 1].forEach((k) => rows2.push({
    pick: [i, j, k], q: `${w.q} [key:have] [plain:${f.label}]?`, a: k ? w.no : w.yes,
    qVi: `${w.qv} ${f.vi} không?`, aVi: k ? w.nv : w.yv, image: f.image,
  }))));

  /* ---------- lesson 6 builder: fruit × yes/no ---------- */
  const FRUIT = [["apples", "táo"], ["pears", "lê"], ["figs", "quả sung"], ["oranges", "cam"], ["pineapples", "dứa"]];
  const rows6 = [];
  FRUIT.forEach(([f, v], i) => [0, 1].forEach((k) => rows6.push({
    pick: [i, k], q: `[be:Do] [who:you] [key:have] [plain:${f}]?`, a: k ? "[plain:No,] [who:we] [be:don|be:’t]." : "[plain:Yes,] [who:we] [be:do].",
    qVi: `Cô có ${v} không ạ?`, aVi: k ? "Không, chúng tôi không có." : "Có, chúng tôi có.", image: img(f),
  })));

  /* ---------- questions ---------- */
  const Q = [];
  const mc = (lesson, prompt, answer, options, extra = {}) => Q.push({ id: `q${Q.length + 1}`, lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (lesson, prompt, answer, extra = {}) => Q.push({ id: `q${Q.length + 1}`, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...extra });
  const bl = (lesson, prompt, answer, accept, extra = {}) => Q.push({ id: `q${Q.length + 1}`, lesson, mode: "blank", prompt, answer, accept, ...extra });
  const sc = (lesson, answer, extra = {}) => Q.push({ id: `q${Q.length + 1}`, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  // Lesson 1: food and the picnic story
  [["salad", ["salad", "fries", "chicken"]], ["fries", ["fries", "pizza", "salad"]], ["pizza", ["pizza", "milkshake", "chicken"]],
   ["milkshake", ["milkshake", "salad", "fries"]], ["cheese sandwich", ["cheese sandwich", "pizza", "chicken"]], ["chicken", ["chicken", "cheese sandwich", "milkshake"]]]
    .forEach(([w, o]) => mc("1", "What’s this?", w, o, { image: img(w.replace(" ", "-")) }));
  tf("1", "Rosy has a milkshake.", "True");
  tf("1", "Billy is behind the tree.", "True");
  tf("1", "Billy has his sandwich at the end.", "False", { hint: "The birds have it." });
  tf("1", "The birds like the food.", "True");
  mc("1", "Where’s Billy?", "He’s behind the tree.", ["He’s behind the tree.", "He’s under the table.", "He’s in the car."]);
  mc("1", "Mom says: “Here you are, Billy.” Billy says: …", "Thank you.", ["Thank you.", "Bad birds!", "Yes, I do."]);
  mc("1", "Who has Billy’s salad?", "the birds", ["the birds", "Rosy", "Mom"]);
  bl("1", "It’s OK. We have more ___.", "food", ["food"]);
  bl("1", "Do you have a ___, Rosy? (a drink)", "milkshake", ["milkshake"], { image: img("milkshake") });
  sc("1", "Here you are, Billy.");

  // Lesson 2: Do you have…? Does he have…?
  mc("2", "___ you have a milkshake?", "Do", ["Do", "Does", "Is"]);
  mc("2", "___ he have a sandwich?", "Does", ["Does", "Do", "Are"]);
  mc("2", "___ she have a pizza?", "Does", ["Does", "Do", "Has"]);
  mc("2", "Do you have fries? No, I ___.", "don’t", ["don’t", "doesn’t", "not"]);
  mc("2", "Does he have salad? Yes, he ___.", "does", ["does", "do", "is"]);
  mc("2", "Does she have chicken? No, she ___.", "doesn’t", ["doesn’t", "don’t", "isn’t"]);
  mc("2", "Which one is right?", "Does he have a pizza?", ["Does he have a pizza?", "Does he has a pizza?", "Do he have a pizza?"], { hint: "After does, say have." });
  tf("2", "“Do you have a milkshake?” “Yes, I do.”", "True");
  tf("2", "“Does she have salad?” “Yes, she do.”", "False", { hint: "She → does." });
  tf("2", "doesn’t = does not", "True");
  bl("2", "Do you have a sandwich? Yes, I ___.", "do", ["do"]);
  bl("2", "Does he have fries? No, he ___.", "doesn’t", ["doesn’t", "doesn't", "does not"]);
  sc("2", "Do you have a milkshake?");
  sc("2", "Does she have a pizza?");
  sc("2", "No, he doesn’t.");

  // Lesson 3: numbers 10 to 100 and the song
  [["20", "twenty", ["twelve", "twenty", "thirty"]], ["40", "forty", ["forty", "fourty", "fourteen"]], ["60", "sixty", ["sixteen", "sixty", "seventy"]],
   ["80", "eighty", ["eighty", "eighteen", "ninety"]], ["100", "one hundred", ["one hundred", "ten", "ninety"]], ["50", "fifty", ["fifteen", "fifty", "five"]]]
    .forEach(([n, w, o]) => mc("3", `How do you say ${n}?`, w, o, { image: img(`num-${n}`) }));
  mc("3", "10, 20, 30, ___", "40", ["40", "31", "50"]);
  mc("3", "70, 80, ___, 100", "90", ["90", "19", "85"]);
  tf("3", "seventy = 70", "True");
  tf("3", "thirty = 13", "False", { hint: "thirty = 30, thirteen = 13." });
  bl("3", "Let’s count to one ___.", "hundred", ["hundred"]);
  bl("3", "ten, twenty, ___, forty", "thirty", ["thirty", "30"]);
  sc("3", "Let’s count to one hundred.");
  mc("3", "Counting is ___!", "fun", ["fun", "high", "late"]);

  // Lesson 4: gr br fr
  [["grass", "gr", ["gr", "br", "fr"]], ["bread", "br", ["br", "gr", "fr"]], ["frog", "fr", ["fr", "br", "gr"]],
   ["grapes", "gr", ["gr", "fr", "br"]], ["brush", "br", ["br", "fr", "gr"]], ["frisbee", "fr", ["fr", "gr", "br"]]]
    .forEach(([w, s, o]) => mc("4", `Which sound starts “${w}”?`, s, o, { image: img(w), speak: w }));
  mc("4", "Which word starts with gr?", "green", ["green", "brown", "frog"]);
  mc("4", "Which word starts with br?", "brown", ["brown", "grass", "frisbee"]);
  tf("4", "“frog” starts with fr.", "True");
  tf("4", "“bread” starts with gr.", "False", { hint: "bread → br." });
  bl("4", "___ush (you brush your hair)", "br", ["br"], { image: img("brush") });
  bl("4", "___isbee (a flying toy)", "fr", ["fr"], { image: img("frisbee") });
  bl("4", "___een (the colour of grass)", "gr", ["gr"]);
  sc("4", "Play with a frisbee.");

  // Lesson 5: the pizza story
  const PIZZA = "One pizza and one banana milkshake, please. Sorry, it’s late. We don’t have much food now. Do you have tomatoes? No, sorry. Do you have chicken? No, we don’t have chicken. Do you have bananas? Yes, we have lots of bananas.";
  tf("5", "They have tomatoes.", "False", { passage: PIZZA });
  tf("5", "They have chicken.", "False", { passage: PIZZA });
  tf("5", "They have lots of bananas.", "True", { passage: PIZZA });
  tf("5", "It’s late.", "True", { passage: PIZZA });
  mc("5", "What pizza does the boy get?", "a banana pizza", ["a banana pizza", "a chicken pizza", "a tomato pizza"]);
  mc("5", "What milkshake does he want?", "a banana milkshake", ["a banana milkshake", "a chocolate milkshake", "a strawberry milkshake"]);
  mc("5", "The cook says: “A banana pizza?! Are you sure?” The boy says: …", "Yes, please.", ["Yes, please.", "No, I don’t.", "Thank you, Mom."]);
  mc("5", "“It’s my new ___!”", "favorite", ["favorite", "food", "late"]);
  bl("5", "We have lots ___ bananas.", "of", ["of"]);
  bl("5", "One pizza and one banana milkshake, ___.", "please", ["please"]);
  sc("5", "Do you have tomatoes?");
  sc("5", "We have lots of bananas.");
  mc("5", "What’s this?", "tomatoes", ["tomatoes", "bananas", "grapes"], { image: img("tomatoes") });
  mc("5", "What’s this?", "bananas", ["bananas", "pears", "oranges"], { image: img("bananas") });

  // Lesson 6: fruit, ask and answer, ? and .
  [["apples", ["apples", "oranges", "figs"]], ["pears", ["pears", "apples", "grapes"]], ["figs", ["figs", "pears", "bananas"]],
   ["oranges", ["oranges", "pineapples", "apples"]], ["pineapples", ["pineapples", "bananas", "pears"]]]
    .forEach(([w, o]) => mc("6", "What are these?", w, o, { image: img(w) }));
  mc("6", "Do you have apples? Yes, we ___.", "do", ["do", "does", "have"]);
  mc("6", "Do you have pineapples? No, we ___.", "don’t", ["don’t", "doesn’t", "not"]);
  mc("6", "Which one needs a question mark?", "Do you like figs", ["Do you like figs", "We like fruit", "She has an orange"]);
  mc("6", "Which one needs a period?", "I can’t ride a horse", ["I can’t ride a horse", "Can you ride a bike", "Does he have an apple"]);
  tf("6", "“Does he have an apple” needs a question mark (?).", "True");
  tf("6", "“We like fruit” needs a question mark (?).", "False", { hint: "It tells you something: use a period (.)." });
  bl("6", "Do you have a sandwich___ (? or .)", "?", ["?"]);
  bl("6", "Yes, we do___ (? or .)", ".", ["."]);
  sc("6", "Do you have oranges?");
  sc("6", "Yes, we do.");

  // mixed
  mc("mix", "Do you have pizza? Yes, I ___.", "do", ["do", "does", "am"]);
  mc("mix", "___ she have grapes?", "Does", ["Does", "Do", "Is"]);
  mc("mix", "Which number is the biggest?", "one hundred", ["one hundred", "ninety", "sixty"]);
  mc("mix", "Which food starts with br?", "bread", ["bread", "grapes", "fries"]);
  tf("mix", "Billy’s birds and the banana pizza are both in this unit.", "True");
  sc("mix", "Does he have a sandwich?");

  window.PEA_UNIT = {
    meta: {
      id: "ff2-unit4-milkshake-diner", title: "Rosy’s Milkshake Diner", titleWords: ["Rosy’s", "Milkshake", "Diner"],
      course: "Family and Friends 2 · Unit 4", home: "../../Family-and-Friends.html#book-2",
    },
    design: {
      concept: "Rosy’s family runs a little retro milkshake diner by the sea: the diner fills the first screen, then a sea-teal and cherry counter with a checkerboard floor, where every lesson is one song on the jukebox",
      navigation: "a chrome jukebox selector strip: one song key per lesson (A1 to F6) with its picture on the record label, the key you are on pressed in; then the sundae glass (big review), the order pad (questions) and the arcade (games)",
      signature: "round paper coasters for words that get a cherry stamp when heard; grammar spelled out on a black felt letter board; a tall sundae glass that fills one scoop per right answer in the big review",
      fonts: ["Lobster", "Baloo 2"],
      palette: ["#0b3b40", "#a8ecd9", "#b8323f", "#ffb3cf", "#ffcf5a", "#fff4e6"],
      motifs: ["checkerboard floor", "jukebox chrome", "paper coasters", "felt letter board", "striped straws"],
    },
    theme: {
      colors: { deep: "#0b3b40", accent1: "#a8ecd9", accent2: "#b8323f", accent3: "#ffb3cf", accent4: "#5b4bb7", paper: "#fff4e6", ink: "#2a1016" },
    },
    hero: {
      image: img("hero"), alt: "A little retro milkshake diner by the harbor at sunset, with Rosy, Tim, Billy and Mom at the counter",
      line: "Order food, count to one hundred and help Rosy at the diner.", lineVi: "Gọi món, đếm đến một trăm và giúp Rosy ở quán.",
      start: "Pick a song", focus: "60% 50%",
    },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy holding a tall pink milkshake", hello: "Hi, I’m Rosy! Do you have a milkshake? Come in!" },

    lessons: [
      {
        id: "1", title: "Picnic food", titleVi: "Đồ ăn dã ngoại", sub: "Food words and Billy’s picnic", subVi: "Từ về đồ ăn và buổi dã ngoại của Billy",
        stop: img("milkshake"),
        words: [
          { word: "salad", vi: "rau trộn", image: img("salad"), model: "Do you have salad?", modelVi: "Bạn có rau trộn không?" },
          { word: "fries", vi: "khoai tây chiên", image: img("fries"), model: "I have fries.", modelVi: "Mình có khoai tây chiên." },
          { word: "pizza", vi: "bánh pizza", image: img("pizza"), model: "Do you have a pizza?", modelVi: "Bạn có bánh pizza không?" },
          { word: "milkshake", vi: "sữa lắc", image: img("milkshake"), model: "Do you have a milkshake, Rosy?", modelVi: "Rosy có sữa lắc không?" },
          { word: "cheese sandwich", vi: "bánh mì kẹp phô mai", image: img("cheese-sandwich"), model: "Billy has a cheese sandwich.", modelVi: "Billy có bánh mì kẹp phô mai." },
          { word: "chicken", vi: "thịt gà", image: img("chicken"), model: "Tim has chicken.", modelVi: "Tim có thịt gà." },
        ],
        grammar: { kind: "talk", title: "At the picnic", titleVi: "Ở buổi dã ngoại", steps: [
          { step: "Step 1 · Ask · Hỏi", title: "Ask about food", titleVi: "Hỏi về đồ ăn", formula: "Do you have + food? → Yes, I do.",
            arrows: [chg("You have a milkshake.", "Do you have a milkshake?", "Muốn hỏi → đặt Do lên đầu.", "To ask, put Do first."),
              chg("Do you have …?", "Yes, I do.", "Trả lời ngắn: Yes, I do.", "A short answer: Yes, I do.")],
            en: "Put Do first to ask.", vi: "Đặt Do ở đầu câu để hỏi.", image: img("story-1"),
            examples: [["Do you have a milkshake, Rosy?", "Rosy có sữa lắc không?"], ["Yes, I do.", "Có, mình có."]] },
          { step: "Step 2 · Where · Ở đâu", title: "Where is he?", titleVi: "Bạn ấy ở đâu?", formula: "Where’s + person? → He’s + place.",
            arrows: [chg("Where is", "Where’s", "Where is viết ngắn là Where’s.", "Where is → Where’s, the short form."),
              fix("He behind the tree.", "He’s behind the tree.", "Phải có ’s (is) sau He.", "Say He’s, not just He.")],
            en: "Answer with He’s or She’s and a place.", vi: "Trả lời bằng He’s / She’s và nơi chốn.", image: img("story-2"),
            examples: [["Where’s Billy?", "Billy đâu rồi?"], ["He’s behind the tree.", "Em ấy ở sau cái cây."]] },
          { step: "Step 3 · Give · Đưa", title: "Give and thank", titleVi: "Đưa và cảm ơn", formula: "Here you are. → Thank you.",
            arrows: [chg("Here you are.", "Thank you.", "Được đưa đồ → nói cảm ơn.", "When you get something, say thank you."),
              chg("Sorry, Mom.", "It’s OK.", "Ai xin lỗi → trả lời: Không sao.", "When someone says sorry, say It’s OK.")],
            en: "Say Here you are when you give something.", vi: "Nói Here you are khi đưa đồ cho ai.", image: img("story-3"),
            examples: [["Here you are, Billy.", "Của con đây, Billy."], ["Thank you.", "Con cảm ơn."], ["It’s OK. We have more food.", "Không sao. Nhà mình còn đồ ăn."]] },
        ], slides: [
          { step: 1, image: img("story-1"), top: "Ask", build: [["[be:Do]", "có… không"], ["[who:you]", "bạn"], ["[key:have]", "có"], ["[plain:a milkshake]?", "sữa lắc"]], vi: "Bạn có sữa lắc không?" },
          { step: 1, image: img("milkshake"), line: "[plain:Yes,] [who:I] [be:do].", vi: "Có, mình có." },
          { step: 2, image: img("story-2"), top: "Where?", build: [["[ask:Where]", "ở đâu"], ["[be:’s]", "là"], ["[who:Billy]?", "Billy"]], vi: "Billy đâu rồi?" },
          { step: 2, image: img("story-2"), build: [["[who:He|be:’s]", "em ấy ở"], ["[key:behind]", "phía sau"], ["[plain:the tree].", "cái cây"]], vi: "Em ấy ở sau cái cây." },
          { step: 2, bad: "He behind the tree.", line: "[who:He|be:’s] [key:behind] [plain:the tree].", vi: "Nhớ có ’s." },
          { step: 3, image: img("story-3"), top: "Give", line: "[plain:Here you are, Billy.]", line2: "[plain:Thank you.]", vi: "Của con đây. – Con cảm ơn." },
          { step: 3, image: img("story-6"), top: "Sorry", line: "[plain:Sorry, Mom.]", line2: "[plain:It’s OK. We have more food.]", vi: "Con xin lỗi mẹ. – Không sao." },
          { step: 1, image: img("fries"), ask: { q: "[be:Do] [who:you] [key:have] [plain:fries]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có khoai tây chiên không?", aVi: "Có, mình có." },
        ] },
        story: {
          title: "Billy’s picnic", titleVi: "Buổi dã ngoại của Billy", right: ["Rosy", "Tim", "Billy"],
          panels: [
            { image: img("story-1"), alt: "Mom gives Rosy a milkshake at the picnic", lines: [["Mom", "Do you have a milkshake, Rosy?", "Rosy có sữa lắc chưa?"], ["Rosy", "Yes, I do.", "Có rồi ạ."]] },
            { image: img("story-2"), alt: "Mom looks for Billy and Tim points at the tree", lines: [["Mom", "Where’s Billy?", "Billy đâu rồi?"], ["Tim", "He’s behind the tree.", "Em ấy ở sau cái cây."]] },
            { image: img("story-3"), alt: "Mom gives Billy a plate of food", lines: [["Mom", "Here you are, Billy.", "Của con đây, Billy."], ["Billy", "Thank you.", "Con cảm ơn."]] },
            { image: img("story-4"), alt: "Billy holds an empty plate", lines: [["Tim", "Does he have a sandwich?", "Em ấy có bánh mì kẹp không?"], ["Rosy", "No, he doesn’t. And he doesn’t have his salad.", "Không. Em ấy cũng không có rau trộn."]] },
            { image: img("story-5"), alt: "Billy grins and points behind him", lines: [["Mom", "Billy. Do you like the food?", "Billy, con thích đồ ăn không?"], ["Billy", "Well… they like the food.", "À… tụi nó thích đồ ăn."], ["Mom", "They?", "Tụi nó?"]] },
            { image: img("story-6"), alt: "Birds eat Billy's sandwich behind the tree", lines: [["Rosy", "Bad birds!", "Lũ chim hư quá!"], ["Billy", "Sorry, Mom.", "Con xin lỗi mẹ."], ["Mom", "It’s OK. We have more food.", "Không sao. Nhà mình còn đồ ăn."]] },
          ],
        },
        oops: { right: "Here you are. → Thank you.", rightVi: "Của bạn đây. → Cảm ơn.", tip: "Be polite at the table.", tipVi: "Lịch sự khi ăn cùng mọi người." },
      },
      {
        id: "2", title: "Do you have…?", titleVi: "Bạn có… không?", sub: "Ask and answer about food", subVi: "Hỏi và trả lời về đồ ăn",
        stop: img("ask-you"),
        words: [
          { word: "Do you have…?", vi: "Bạn có… không?", image: img("ask-you"), say: "Do you have a milkshake?", model: "Do you have a milkshake?", modelVi: "Bạn có sữa lắc không?" },
          { word: "Yes, I do.", vi: "Có, mình có.", image: img("yes-i-do") },
          { word: "No, I don’t.", vi: "Không, mình không có.", image: img("no-i-dont") },
          { word: "Does he have…?", vi: "Bạn ấy (nam) có… không?", image: img("ask-he"), say: "Does he have a sandwich?", model: "Does he have a sandwich?", modelVi: "Bạn ấy có bánh mì kẹp không?" },
          { word: "Yes, he does.", vi: "Có, bạn ấy có.", image: img("yes-he-does") },
          { word: "No, she doesn’t.", vi: "Không, bạn ấy không có.", image: img("no-she-doesnt") },
        ],
        grammar: { title: "Do you have…? Does he have…?", titleVi: "Hỏi ai đó có gì", steps: [
          { step: "Step 1 · You · Bạn", title: "Ask a friend", titleVi: "Hỏi bạn", formula: "Do + you + have + food?\nYes, I do.\nNo, I don’t.",
            arrows: [chg("You have fries.", "Do you have fries?", "Câu hỏi → Do lên đầu, cuối câu có dấu ?", "A question: Do goes first and a ? at the end."),
              fix("Yes, I have.", "Yes, I do.", "Trả lời ngắn dùng do, không dùng have.", "In a short answer say do, not have."),
              chg("do not", "don’t", "don’t là cách viết ngắn của do not.", "don’t is the short form of do not.")],
            en: "Ask with Do. Answer with do or don’t.", vi: "Hỏi bằng Do. Trả lời bằng do hoặc don’t.", images: [img("yes-i-do"), img("no-i-dont")],
            examples: [["Do you have a milkshake?", "Bạn có sữa lắc không?"], ["Yes, I do.", "Có, mình có."], ["Do you have fries?", "Bạn có khoai tây chiên không?"], ["No, I don’t.", "Không, mình không có."]] },
          { step: "Step 2 · He / She · Bạn ấy", title: "Ask about a boy or a girl", titleVi: "Hỏi về bạn nam, bạn nữ", formula: "Does + he / she + have + food?\nYes, he / she does.\nNo, he / she doesn’t.",
            arrows: [chg("Do you have …?", "Does he have …?", "Hỏi về he / she → dùng Does.", "For he or she, use Does."),
              fix("Does he has a sandwich?", "Does he have a sandwich?", "Sau Does luôn là have.", "After Does, always say have."),
              fix("Yes, she do.", "Yes, she does.", "She → does.", "She goes with does.")],
            en: "For he or she, ask with Does.", vi: "Hỏi về he / she thì dùng Does.", images: [img("yes-he-does"), img("no-she-doesnt")],
            examples: [["Does he have a sandwich?", "Bạn ấy có bánh mì kẹp không?"], ["Yes, he does.", "Có, bạn ấy có."], ["Does she have a pizza?", "Bạn ấy có bánh pizza không?"], ["No, she doesn’t.", "Không, bạn ấy không có."]] },
          { step: "Step 3 · Short · Viết ngắn", title: "don’t and doesn’t", titleVi: "don’t và doesn’t", formula: "do + not → don’t\ndoes + not → doesn’t",
            arrows: [chg("do not", "don’t", "do not → don’t", "do not → don’t"), chg("does not", "doesn’t", "does not → doesn’t", "does not → doesn’t"),
              fix("No, he don’t.", "No, he doesn’t.", "He / she → doesn’t.", "He or she goes with doesn’t.")],
            en: "I and you use don’t. He and she use doesn’t.", vi: "I, you dùng don’t. He, she dùng doesn’t.", image: img("table-he-she"),
            examples: [["No, I don’t.", "Không, mình không có."], ["No, he doesn’t.", "Không, bạn ấy không có."]] },
        ], slides: [
          { step: 1, image: img("ask-you"), top: "Ask a friend", build: [["[be:Do]", "có… không"], ["[who:you]", "bạn"], ["[key:have]", "có"], ["[plain:a milkshake]?", "sữa lắc"]], vi: "Bạn có sữa lắc không?" },
          { step: 1, image: img("yes-i-do"), top: "Yes", line: "[plain:Yes,] [who:I] [be:do].", vi: "Có, mình có." },
          { step: 1, image: img("no-i-dont"), top: "No", line: "[plain:No,] [who:I] [be:don|be:’t].", vi: "Không, mình không có." },
          { step: 1, bad: "Yes, I have.", line: "[plain:Yes,] [who:I] [be:do].", vi: "Trả lời ngắn dùng do." },
          { step: 2, image: img("ask-he"), top: "A boy", build: [["[be:Does]", "có… không"], ["[who:he]", "bạn ấy"], ["[key:have]", "có"], ["[plain:a sandwich]?", "bánh mì kẹp"]], vi: "Bạn ấy có bánh mì kẹp không?" },
          { step: 2, image: img("yes-he-does"), line: "[plain:Yes,] [who:he] [be:does].", vi: "Có, bạn ấy có." },
          { step: 2, image: img("no-she-doesnt"), top: "A girl", build: [["[be:Does]", "có… không"], ["[who:she]", "bạn ấy"], ["[key:have]", "có"], ["[plain:a pizza]?", "bánh pizza"]], vi: "Bạn ấy có bánh pizza không?" },
          { step: 2, bad: "Does he has a sandwich?", line: "[be:Does] [who:he] [key:have] [plain:a sandwich]?", vi: "Sau Does là have." },
          { step: 3, pair: ["don’t", "do not"], vi: "don’t = do not", say: "don’t. do not." },
          { step: 3, pair: ["doesn’t", "does not"], vi: "doesn’t = does not", say: "doesn’t. does not." },
          { step: 3, image: img("table-he-she"), ask: { q: "[be:Does] [who:he] [key:have] [plain:salad]?", a: "[plain:Yes,] [who:he] [be:does]." }, vi: "Bạn ấy có rau trộn không?", aVi: "Có, bạn ấy có." },
          { step: 3, image: img("table-he-she"), ask: { q: "[be:Does] [who:she] [key:have] [plain:chicken]?", a: "[plain:No,] [who:she] [be:doesn|be:’t]." }, vi: "Bạn ấy có thịt gà không?", aVi: "Không, bạn ấy không có." },
        ] },
        builder: {
          how: "Pick a person, a food and Yes or No. Then tap the order to hear it.", howVi: "Chọn người, món ăn và Có hoặc Không. Rồi chạm vào câu để nghe.",
          pickers: [
            { label: "Who?", labelVi: "Ai?", options: WHO.map((w) => ({ label: w.label, image: w.image })) },
            { label: "What food?", labelVi: "Món gì?", options: FOOD.map((f) => ({ label: f.label, image: f.image })) },
            { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
          ],
          rows: rows2,
          legend: [["be", "do / does"], ["who", "who"], ["key", "have"], ["plain", "the food"]],
          askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
        },
        oops: { wrong: "Does she has a pizza?", right: "Does she have a pizza?", tip: "After Does, say have.", tipVi: "Sau Does luôn dùng have." },
      },
      {
        id: "3", title: "Count to one hundred", titleVi: "Đếm đến một trăm", sub: "Numbers 10 to 100 and the counting song", subVi: "Số từ 10 đến 100 và bài hát đếm số",
        stop: img("num-100"), cols: 5,
        words: [
          ["10", "ten", "mười"], ["20", "twenty", "hai mươi"], ["30", "thirty", "ba mươi"], ["40", "forty", "bốn mươi"], ["50", "fifty", "năm mươi"],
          ["60", "sixty", "sáu mươi"], ["70", "seventy", "bảy mươi"], ["80", "eighty", "tám mươi"], ["90", "ninety", "chín mươi"], ["100", "one hundred", "một trăm"],
        ].map(([n, w, v]) => ({ word: w, vi: `${n} · ${v}`, image: img(`num-${n}`), fit: true })),
        grammar: { title: "Big numbers", titleVi: "Số lớn", steps: [
          { step: "Step 1 · Tens · Hàng chục", title: "Numbers with -ty", titleVi: "Số có đuôi -ty", formula: "number + ty",
            arrows: [chg("six", "sixty", "Thêm -ty → hàng chục.", "Add -ty to make tens."), chg("seven", "seventy", "7 → 70", "7 → 70"),
              fix("fourty", "forty", "40 viết là forty, không có u.", "Forty has no u.")],
            en: "Tens end in -ty.", vi: "Số hàng chục có đuôi -ty.", images: [img("num-60"), img("num-70"), img("num-40")],
            examples: [["sixty", "sáu mươi"], ["seventy", "bảy mươi"], ["forty", "bốn mươi"]] },
          { step: "Step 2 · -teen or -ty · -teen hay -ty", title: "Thirteen or thirty?", titleVi: "Mười ba hay ba mươi?", formula: "number + teen (13–19)\nnumber + ty (20–90)",
            arrows: [chg("thirteen", "thirty", "13 → 30: đổi -teen thành -ty.", "13 → 30: -teen becomes -ty."), fix("fifteen (50)", "fifty (50)", "50 là fifty.", "50 is fifty.")],
            en: "-teen is small. -ty is big.", vi: "-teen là số nhỏ, -ty là số lớn.", images: [img("num-30"), img("num-50")],
            examples: [["thirty", "ba mươi"], ["fifty", "năm mươi"]] },
          { step: "Step 3 · Let’s · Mình cùng", title: "Let’s count!", titleVi: "Mình cùng đếm!", formula: "Let’s + verb",
            arrows: [chg("Let us count.", "Let’s count.", "Let’s = Let us: rủ mọi người cùng làm.", "Let’s = Let us: we all do it."),
              chg("10, 20, 30", "Let’s count to one hundred!", "Đếm theo chục đến 100.", "Count in tens to 100.")],
            en: "Say Let’s to do it together.", vi: "Nói Let’s để rủ cả nhóm cùng làm.", image: img("song"),
            examples: [["Let’s count to one hundred.", "Mình cùng đếm đến một trăm."], ["Counting is fun!", "Đếm số thật vui!"]] },
        ], slides: [
          { step: 1, images: [img("num-60")], top: "Tens", build: [["[plain:six]", "sáu"], ["[key:ty]", "mươi"]], vi: "sixty = 60", say: "six. sixty." },
          { step: 1, images: [img("num-70")], build: [["[plain:seven]", "bảy"], ["[key:ty]", "mươi"]], vi: "seventy = 70", say: "seven. seventy." },
          { step: 1, bad: "fourty", line: "[plain:for|key:ty]", vi: "40 = forty", say: "forty" },
          { step: 2, images: [img("num-30")], top: "-teen or -ty?", line: "[plain:thir|be:teen] = 13", line2: "[plain:thir|key:ty] = 30", vi: "13 và 30", say: "thirteen. thirty." },
          { step: 2, images: [img("num-50")], line: "[plain:fif|be:teen] = 15", line2: "[plain:fif|key:ty] = 50", vi: "15 và 50", say: "fifteen. fifty." },
          { step: 3, image: img("song"), top: "Let’s count!", build: [["[who:Let’s]", "mình cùng"], ["[key:count]", "đếm"], ["[plain:to one hundred].", "đến một trăm"]], vi: "Mình cùng đếm đến một trăm." },
          { step: 3, pair: ["Let’s", "Let us"], vi: "Let’s = Let us", say: "Let’s. Let us." },
          { step: 3, images: [img("num-80")], ask: { q: "[plain:70, ?, 90]", a: "[key:eighty]" }, vi: "Số nào còn thiếu?", aVi: "tám mươi", say: "seventy, what, ninety?" },
          { step: 1, images: [img("num-90")], ask: { q: "[plain:How do you say 90?]", a: "[plain:nine|key:ty]" }, vi: "90 đọc là gì?", aVi: "chín mươi" },
        ] },
        song: {
          title: "Let’s count to one hundred!", titleVi: "Mình cùng đếm đến một trăm!", image: img("song"),
          verses: [
            ["Let’s count to one hundred.", "It’s time to start.", "10, 20, 30 …", "Yes, good start!"],
            ["Let’s count to one hundred.", "It’s easy to do.", "40, 50, 60 …", "Yes, clever you!"],
            ["Let’s count to one hundred.", "It’s easy if you try.", "70, 80 …", "The numbers are high."],
            ["Let’s count to one hundred.", "Counting is fun!", "90, 100.", "Now we are done."],
          ],
        },
        oops: { wrong: "fourty", right: "forty", tip: "40 has no u.", tipVi: "Số 40 viết không có chữ u." },
      },
      {
        id: "4", title: "gr br fr", titleVi: "Âm gr br fr", sub: "Two sounds together", subVi: "Hai âm đi liền nhau",
        stop: img("frog"),
        words: [
          { word: "grass", vi: "bãi cỏ", image: img("grass"), zoom: [28, 52, 2.2], model: "In the green, green grass.", modelVi: "Trên bãi cỏ xanh xanh." },
          { word: "grapes", vi: "quả nho", image: img("grapes"), zoom: [52, 55, 2.4], model: "There are grapes and bread.", modelVi: "Có nho và bánh mì." },
          { word: "brush", vi: "cái lược chải", image: img("brush"), zoom: [78, 28, 2.4] },
          { word: "bread", vi: "bánh mì", image: img("bread"), zoom: [35, 55, 2.2], model: "There are grapes and bread.", modelVi: "Có nho và bánh mì." },
          { word: "frog", vi: "con ếch", image: img("frog"), zoom: [55, 22, 2.6] },
          { word: "frisbee", vi: "đĩa ném", image: img("frisbee"), zoom: [25, 55, 2.2], model: "Play with a frisbee.", modelVi: "Chơi ném đĩa." },
        ],
        grammar: { title: "Two letters, one start", titleVi: "Hai chữ cái ở đầu từ", steps: [
          { step: "Step 1 · gr", title: "g + r = gr", titleVi: "g + r = gr", formula: "g + r → gr + word",
            arrows: [chg("g … r", "gr", "Đọc g và r liền nhau.", "Say g and r together."), chg("gr + ass", "grass", "gr + ass → grass", "gr + ass → grass")],
            en: "Say g and r fast together.", vi: "Đọc nhanh g và r liền nhau.", images: [img("grass"), img("grapes")],
            examples: [["grass", "bãi cỏ"], ["grapes", "quả nho"], ["green", "màu xanh lá"]] },
          { step: "Step 2 · br", title: "b + r = br", titleVi: "b + r = br", formula: "b + r → br + word",
            arrows: [chg("b … r", "br", "Đọc b và r liền nhau.", "Say b and r together."), chg("br + ead", "bread", "br + ead → bread", "br + ead → bread")],
            en: "Say b and r fast together.", vi: "Đọc nhanh b và r liền nhau.", images: [img("brush"), img("bread")],
            examples: [["brush", "cái lược chải"], ["bread", "bánh mì"], ["brown", "màu nâu"]] },
          { step: "Step 3 · fr", title: "f + r = fr", titleVi: "f + r = fr", formula: "f + r → fr + word",
            arrows: [chg("f … r", "fr", "Đọc f và r liền nhau.", "Say f and r together."), fix("fog (a green animal)", "frog", "Đừng quên âm r.", "Don’t forget the r.")],
            en: "Say f and r fast together.", vi: "Đọc nhanh f và r liền nhau.", images: [img("frog"), img("frisbee")],
            examples: [["frog", "con ếch"], ["frisbee", "đĩa ném"], ["friends", "bạn bè"]] },
        ], slides: [
          { step: 1, image: img("grass"), top: "gr", build: [["[key:gr]", "gr"], ["[plain:ass]", "ass"]], vi: "grass: bãi cỏ", say: "gr. grass." },
          { step: 1, image: img("grapes"), line: "[key:gr|plain:apes]", vi: "grapes: quả nho", say: "grapes" },
          { step: 2, image: img("brush"), top: "br", build: [["[key:br]", "br"], ["[plain:ush]", "ush"]], vi: "brush: cái lược chải", say: "br. brush." },
          { step: 2, image: img("bread"), line: "[key:br|plain:ead]", vi: "bread: bánh mì", say: "bread" },
          { step: 3, image: img("frog"), top: "fr", build: [["[key:fr]", "fr"], ["[plain:og]", "og"]], vi: "frog: con ếch", say: "fr. frog." },
          { step: 3, bad: "fog", line: "[key:fr|plain:og]", vi: "Nhớ có âm r.", say: "frog" },
          { step: 3, image: img("frisbee"), line: "[key:fr|plain:isbee]", vi: "frisbee: đĩa ném", say: "frisbee" },
          { step: 1, image: img("chant"), top: "The chant", line: "[plain:There are] [key:gr|plain:apes] [plain:and] [key:br|plain:ead].", vi: "Có nho và bánh mì." },
          { step: 2, image: img("bread"), ask: { q: "[plain:? + ead]", a: "[key:br|plain:ead]" }, vi: "Âm đầu là gì?", aVi: "bread: bánh mì", say: "Which sound? bread" },
        ] },
        chant: {
          title: "Friends together", titleVi: "Bạn bè bên nhau", image: img("chant"),
          lines: ["There are grapes and bread,", "And juice in a glass.", "Friends together,", "In the green, green grass.", "Play with a frisbee,", "Play with a ball.", "The friends have fun", "With the big, brown ball."],
        },
        oops: { wrong: "fog (a green animal)", right: "frog", tip: "Two sounds: f and r.", tipVi: "Hai âm: f và r." },
      },
      {
        id: "5", title: "A banana pizza?!", titleVi: "Pizza chuối?!", sub: "Read the pizza shop story", subVi: "Đọc truyện ở tiệm pizza",
        stop: img("banana-pizza"),
        words: [
          { word: "tomatoes", vi: "cà chua", image: img("tomatoes"), model: "Do you have tomatoes?", modelVi: "Cô có cà chua không ạ?" },
          { word: "bananas", vi: "chuối", image: img("bananas"), model: "We have lots of bananas.", modelVi: "Chúng tôi có rất nhiều chuối." },
          { word: "banana milkshake", vi: "sữa lắc chuối", image: img("banana-milkshake"), model: "One banana milkshake, please.", modelVi: "Cho cháu một ly sữa lắc chuối." },
          { word: "banana pizza", vi: "pizza chuối", image: img("banana-pizza"), model: "A banana pizza?! Are you sure?", modelVi: "Pizza chuối á?! Cháu chắc không?" },
          { word: "late", vi: "muộn", image: img("late"), model: "Sorry, it’s late.", modelVi: "Xin lỗi, muộn rồi." },
          { word: "favorite", vi: "món yêu thích", image: img("favorite"), model: "It’s my new favorite!", modelVi: "Đây là món yêu thích mới của cháu!" },
        ],
        grammar: { title: "At the pizza shop", titleVi: "Ở tiệm pizza", steps: [
          { step: "Step 1 · Order · Gọi món", title: "Order with please", titleVi: "Gọi món với please", formula: "One + food + and + one + food, + please.",
            arrows: [chg("One pizza.", "One pizza, please.", "Thêm please cho lịch sự.", "Add please to be polite."),
              chg("one pizza + one milkshake", "One pizza and one milkshake, please.", "Nối hai món bằng and.", "Join two things with and.")],
            en: "Say please when you order.", vi: "Nói please khi gọi món.", image: img("pizza-1"),
            examples: [["One pizza and one banana milkshake, please.", "Cho cháu một bánh pizza và một ly sữa lắc chuối."]] },
          { step: "Step 2 · We · Chúng tôi", title: "We have, we don’t have", titleVi: "Chúng tôi có / không có", formula: "We + have + food.\nWe + don’t have + food.",
            arrows: [chg("We have tomatoes.", "We don’t have tomatoes.", "Không có → thêm don’t.", "Not there: add don’t."),
              chg("bananas", "lots of bananas", "Rất nhiều → lots of.", "Very many: lots of."),
              fix("We doesn’t have chicken.", "We don’t have chicken.", "We → don’t.", "We goes with don’t.")],
            en: "We have = the shop has it. We don’t have = it has none.", vi: "We have = tiệm có. We don’t have = tiệm không có.", images: [img("bananas"), img("tomatoes")],
            examples: [["We have lots of bananas.", "Chúng tôi có rất nhiều chuối."], ["We don’t have chicken.", "Chúng tôi không có thịt gà."]] },
          { step: "Step 3 · Ask the shop · Hỏi tiệm", title: "Do you have …?", titleVi: "Cô có… không?", formula: "Do + you + have + food? → Yes, we do.\nDo + you + have + food? → No, sorry.",
            arrows: [chg("Do you have tomatoes?", "No, sorry.", "Không có → No, sorry.", "None: No, sorry."), chg("Do you have bananas?", "Yes, we have lots of bananas.", "Có nhiều → lots of.", "Lots: Yes, we have lots of bananas.")],
            en: "Ask the shop with Do you have…?", vi: "Hỏi tiệm bằng Do you have…?", images: [img("pizza-2"), img("pizza-4")],
            examples: [["Do you have tomatoes?", "Cô có cà chua không ạ?"], ["No, sorry. We don’t have tomatoes now.", "Không, xin lỗi. Giờ tiệm hết cà chua rồi."]] },
        ], slides: [
          { step: 1, image: img("pizza-1"), top: "Order", build: [["[plain:One pizza]", "một bánh pizza"], ["[key:and]", "và"], ["[plain:one banana milkshake],", "một ly sữa lắc chuối"], ["[be:please].", "nhé"]], vi: "Cho cháu một pizza và một sữa lắc chuối." },
          { step: 2, image: img("bananas"), top: "We have", build: [["[who:We]", "chúng tôi"], ["[key:have]", "có"], ["[plain:lots of bananas].", "rất nhiều chuối"]], vi: "Chúng tôi có rất nhiều chuối." },
          { step: 2, image: img("pizza-3"), top: "We don’t have", line: "[who:We] [be:don|be:’t] [key:have] [plain:chicken].", vi: "Chúng tôi không có thịt gà." },
          { step: 2, bad: "We doesn’t have chicken.", line: "[who:We] [be:don|be:’t] [key:have] [plain:chicken].", vi: "We đi với don’t." },
          { step: 3, image: img("pizza-2"), top: "Ask the shop", line: "[be:Do] [who:you] [key:have] [plain:tomatoes]?", line2: "[plain:No, sorry.]", vi: "Cô có cà chua không ạ? – Không, xin lỗi." },
          { step: 3, image: img("pizza-6"), top: "My favorite", line: "[plain:It’s my new favorite!]", vi: "Đây là món yêu thích mới của cháu!" },
          { step: 3, image: img("bananas"), ask: { q: "[be:Do] [who:you] [key:have] [plain:bananas]?", a: "[plain:Yes, we have lots of bananas.]" }, vi: "Cô có chuối không ạ?", aVi: "Có, chúng tôi có rất nhiều chuối." },
        ] },
        story: {
          title: "A banana pizza?!", titleVi: "Pizza chuối?!", right: ["Cook"],
          panels: [
            { image: img("pizza-1"), alt: "A boy orders at the pizza shop counter late in the evening", lines: [["Boy", "One pizza and one banana milkshake, please.", "Cho cháu một pizza và một sữa lắc chuối ạ."], ["Cook", "Sorry, it’s late. We don’t have much food now.", "Xin lỗi, muộn rồi. Giờ tiệm không còn nhiều đồ ăn."]] },
            { image: img("pizza-2"), alt: "The cook shows an empty tomato box", lines: [["Boy", "Do you have tomatoes?", "Cô có cà chua không ạ?"], ["Cook", "No, sorry. We don’t have tomatoes now.", "Không, xin lỗi. Giờ tiệm hết cà chua rồi."]] },
            { image: img("pizza-3"), alt: "The cook points at an empty tray", lines: [["Boy", "Do you have chicken?", "Cô có thịt gà không ạ?"], ["Cook", "No, we don’t have chicken. You’re too late.", "Không, tiệm hết thịt gà rồi. Cháu đến muộn quá."]] },
            { image: img("pizza-4"), alt: "The cook holds up a big bunch of bananas", lines: [["Boy", "Oh no! And my milkshake? Do you have bananas?", "Ôi không! Còn sữa lắc của cháu? Cô có chuối không ạ?"], ["Cook", "Yes, we have lots of bananas.", "Có, tiệm có rất nhiều chuối."]] },
            { image: img("pizza-5"), alt: "The cook looks surprised and the boy nods", lines: [["Boy", "Oh good! One banana milkshake and one banana pizza, please!", "Tốt quá! Cho cháu một sữa lắc chuối và một pizza chuối ạ!"], ["Cook", "A banana pizza?! Are you sure?", "Pizza chuối á?! Cháu chắc chứ?"], ["Boy", "Yes, please.", "Vâng ạ."]] },
            { image: img("pizza-6"), alt: "The boy happily eats a banana pizza", lines: [["Boy", "Look! I have a banana pizza! It’s my new favorite!", "Nhìn này! Cháu có pizza chuối! Đây là món yêu thích mới của cháu!"]] },
          ],
        },
        oops: { wrong: "We doesn’t have tomatoes.", right: "We don’t have tomatoes.", tip: "We goes with don’t.", tipVi: "We đi với don’t." },
      },
      {
        id: "6", title: "At the fruit stall", titleVi: "Ở sạp trái cây", sub: "Listen, ask and write", subVi: "Nghe, hỏi và viết",
        stop: img("fruit-stall"), cols: 4,
        words: [
          { word: "apples", vi: "táo", image: img("apples"), model: "Do you have apples?", modelVi: "Cô có táo không ạ?" },
          { word: "pears", vi: "lê", image: img("pears") },
          { word: "figs", vi: "quả sung", image: img("figs"), model: "Do you like figs?", modelVi: "Bạn có thích quả sung không?" },
          { word: "oranges", vi: "cam", image: img("oranges"), model: "She has an orange.", modelVi: "Bạn ấy có một quả cam." },
          { word: "pineapples", vi: "dứa", image: img("pineapples"), model: "Do you have pineapples?", modelVi: "Cô có dứa không ạ?" },
          { word: "fruit stall", vi: "sạp trái cây", image: img("fruit-stall") },
          { word: "question mark", vi: "dấu chấm hỏi (?)", image: img("question-mark"), say: "question mark" },
          { word: "period", vi: "dấu chấm (.)", image: img("period"), say: "period" },
        ],
        grammar: { title: "Ask, answer and write", titleVi: "Hỏi, đáp và viết", steps: [
          { step: "Step 1 · We · Chúng tôi", title: "Yes, we do. No, we don’t.", titleVi: "Có / Không, chúng tôi…", formula: "Do + you + have + fruit?\nYes, we do.\nNo, we don’t.",
            arrows: [chg("Yes, I do.", "Yes, we do.", "Người bán trả lời cho cả tiệm → we.", "The seller answers for the shop: we."),
              fix("No, we doesn’t.", "No, we don’t.", "We → don’t.", "We goes with don’t.")],
            en: "A shop answers with we.", vi: "Tiệm trả lời bằng we.", image: img("fruit-stall"),
            examples: [["Do you have apples?", "Cô có táo không ạ?"], ["Yes, we do.", "Có, chúng tôi có."], ["Do you have pineapples?", "Cô có dứa không ạ?"], ["No, we don’t.", "Không, chúng tôi không có."]] },
          { step: "Step 2 · ? or . · Dấu ? hay .", title: "Question mark or period?", titleVi: "Dấu chấm hỏi hay dấu chấm?", formula: "question + ?\nsentence + .",
            arrows: [fix("Do you like figs.", "Do you like figs?", "Câu hỏi → dấu ?", "A question ends with ?"),
              fix("We like fruit?", "We like fruit.", "Câu kể → dấu .", "A telling sentence ends with ."),
              chg("Do you have a sandwich?", "Yes, we do.", "Hỏi có ?, trả lời có .", "Ask with ?, answer with .")],
            en: "Questions end with ?. Other sentences end with .", vi: "Câu hỏi kết thúc bằng dấu ?. Câu kể kết thúc bằng dấu chấm.", images: [img("question-mark"), img("period")],
            examples: [["Do you like figs?", "Bạn có thích quả sung không?"], ["We like fruit.", "Chúng mình thích trái cây."]] },
        ], slides: [
          { step: 1, image: img("fruit-stall"), top: "At the stall", build: [["[be:Do]", "có… không"], ["[who:you]", "cô"], ["[key:have]", "có"], ["[plain:apples]?", "táo"]], vi: "Cô có táo không ạ?" },
          { step: 1, image: img("apples"), line: "[plain:Yes,] [who:we] [be:do].", vi: "Có, chúng tôi có." },
          { step: 1, image: img("pineapples"), line: "[plain:No,] [who:we] [be:don|be:’t].", vi: "Không, chúng tôi không có." },
          { step: 1, bad: "No, we doesn’t.", line: "[plain:No,] [who:we] [be:don|be:’t].", vi: "We đi với don’t." },
          { step: 2, image: img("question-mark"), top: "A question", line: "[be:Do] [who:you] [key:like] [plain:figs]?", vi: "Câu hỏi: dấu ?" },
          { step: 2, image: img("period"), top: "A sentence", line: "[who:We] [key:like] [plain:fruit].", vi: "Câu kể: dấu ." },
          { step: 2, ask: { q: "[plain:Can you ride a bike _]", a: "[plain:Can you ride a bike?]" }, vi: "Dấu ? hay dấu .?", aVi: "Câu hỏi → dấu ?", say: "Can you ride a bike? Question mark or period?" },
          { step: 2, ask: { q: "[plain:She has an orange _]", a: "[plain:She has an orange.]" }, vi: "Dấu ? hay dấu .?", aVi: "Câu kể → dấu chấm", say: "She has an orange. Question mark or period?" },
        ] },
        builder: {
          how: "Pick a fruit and Yes or No. Then tap the lines to hear them.", howVi: "Chọn trái cây và Có hoặc Không. Rồi chạm vào câu để nghe.",
          pickers: [
            { label: "What fruit?", labelVi: "Trái cây gì?", options: FRUIT.map(([f]) => ({ label: f, image: img(f) })) },
            { label: "Yes or no?", labelVi: "Có hay không?", options: [{ label: "Yes" }, { label: "No" }] },
          ],
          rows: rows6,
          legend: [["be", "do / don’t"], ["who", "who"], ["key", "have"], ["plain", "the fruit"]],
          askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
        },
        oops: { wrong: "Do you like figs.", right: "Do you like figs?", tip: "A question ends with a question mark.", tipVi: "Câu hỏi kết thúc bằng dấu chấm hỏi." },
      },
    ],

    final: {
      intro: "Help Rosy make the biggest sundae in the diner: every right answer adds a scoop.", introVi: "Giúp Rosy làm ly kem to nhất quán: mỗi câu đúng thêm một viên kem.",
      summary: [
        { lesson: "Picnic food", lessonVi: "Đồ ăn dã ngoại", cue: "Where’s Billy?", cueVi: "Billy đâu rồi?", reply: "He’s behind the tree.", replyVi: "Em ấy ở sau cái cây.", key: "Here you are. → Thank you.", keyVi: "Của bạn đây. → Cảm ơn." },
        { lesson: "Do you have…?", lessonVi: "Bạn có… không?", cue: "Does he have a sandwich?", cueVi: "Bạn ấy có bánh mì kẹp không?", reply: "No, he doesn’t.", replyVi: "Không, bạn ấy không có.", key: "you → Do · he / she → Does", keyVi: "you → Do · he / she → Does" },
        { lesson: "Count to one hundred", lessonVi: "Đếm đến một trăm", cue: "Let’s count to one hundred.", cueVi: "Mình cùng đếm đến một trăm.", reply: "10, 20, 30 … 100!", replyVi: "10, 20, 30 … 100!", key: "number + ty", keyVi: "số + ty" },
        { lesson: "gr br fr", lessonVi: "Âm gr br fr", cue: "grapes, bread, frog", cueVi: "nho, bánh mì, ếch", reply: "gr, br, fr!", replyVi: "gr, br, fr!", key: "Say the two sounds together.", keyVi: "Đọc hai âm liền nhau." },
        { lesson: "A banana pizza?!", lessonVi: "Pizza chuối?!", cue: "Do you have tomatoes?", cueVi: "Cô có cà chua không ạ?", reply: "No, sorry. We don’t have tomatoes now.", replyVi: "Không, xin lỗi. Giờ tiệm hết cà chua rồi.", key: "Say please when you order.", keyVi: "Nói please khi gọi món." },
        { lesson: "At the fruit stall", lessonVi: "Ở sạp trái cây", cue: "Do you have apples?", cueVi: "Cô có táo không ạ?", reply: "Yes, we do.", replyVi: "Có, chúng tôi có.", key: "question + ? · sentence + .", keyVi: "câu hỏi + ? · câu kể + ." },
      ],
      stories: [],
      stop: img("sundae"),
    },
    collect: {
      lock: "glass",
      items: [
        { word: "milkshake", vi: "sữa lắc", image: img("milkshake") }, { word: "pizza", vi: "bánh pizza", image: img("pizza") },
        { word: "fries", vi: "khoai tây chiên", image: img("fries") }, { word: "salad", vi: "rau trộn", image: img("salad") },
        { word: "cheese sandwich", vi: "bánh mì kẹp phô mai", image: img("cheese-sandwich") }, { word: "chicken", vi: "thịt gà", image: img("chicken") },
        { word: "grapes", vi: "quả nho", image: img("grapes") }, { word: "bread", vi: "bánh mì", image: img("bread") },
        { word: "bananas", vi: "chuối", image: img("bananas") }, { word: "tomatoes", vi: "cà chua", image: img("tomatoes") },
        { word: "apples", vi: "táo", image: img("apples") }, { word: "pineapples", vi: "dứa", image: img("pineapples") },
      ],
      board: "{n} of {total} scoops", boardVi: "{n}/{total} viên kem",
      got: "Yum! A {word} scoop for the sundae.", gotVi: "Ngon! Thêm một viên kem {vi}.",
      all: "The sundae is full! Rosy says thank you.", allVi: "Ly kem đầy rồi! Rosy cảm ơn em.",
      some: "Good work! Try again for a full sundae.", someVi: "Giỏi lắm! Thử lại để ly kem đầy nhé.",
      again: "Make a new sundae", againVi: "Làm ly kem mới",
      how: "Answer a question to add a scoop.", finish: "Serve the sundae", cheerAll: "Super sundae!", cheerSome: "Nice try!",
    },

    questions: Q,
  };
})();
