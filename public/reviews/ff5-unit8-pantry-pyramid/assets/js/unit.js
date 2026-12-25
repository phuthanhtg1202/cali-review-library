/* The Pantry Pyramid, Family and Friends 5 Unit 8 “Let’s eat healthily”.
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/pantry.js.
   Source: the lesson outline in public/Lesson-Guide.csv (Student Book pages 78–85): the word list, the grammar points and
   the topics of the story, reading, listening, writing and song. The Student Book's own texts could not be read, so the
   story, the pyramid reading, the four cooking clips and the pizza account are our own, written for this page;
   the song is named only (its words are in the Student Book and on the class audio).
   Every picture in assets/img/ is a blank placeholder: ART-PROMPTS.md has a prompt for each. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  const W = (word, vi, pic, model, modelVi, extra = {}) => ({ word, vi, image: img(pic), model, modelVi, ...extra });

  /* ---------- questions: small makers ---------- */
  const Q = [];
  const mc = (lesson, prompt, answer, options, more = {}) => Q.push({ lesson, mode: "mc", prompt, answer, options, ...more });
  const tf = (lesson, prompt, answer, more = {}) => Q.push({ lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...more });
  const blank = (lesson, prompt, answer, accept, more = {}) => Q.push({ lesson, mode: "blank", prompt, answer, accept, ...more });
  const scr = (lesson, answer, more = {}) => Q.push({ lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...more });

  /* Lesson 1: the story */
  mc("1", "Why can’t Jim play soccer?", "He has a broken leg.", ["He has a broken leg.", "He has a cold.", "He is on vacation."], { image: img("story-4"), hint: "Look at Jim’s leg." });
  mc("1", "What does Ed want to buy for Jim first?", "chips and candy", ["chips and candy", "fruit and milk", "a get-well card"], { image: img("story-1") });
  mc("1", "What does Libby read on the packet?", "the ingredients", ["the ingredients", "a story", "a shopping list"], { image: img("story-2") });
  mc("1", "What do the children make for Jim?", "a fruit salad and sandwiches", ["a fruit salad and sandwiches", "a big cake", "pizza and fries"], { image: img("story-3") });
  mc("1", "Who says: “If you rest, your leg will get better”?", "the nurse", ["the nurse", "Jim", "Ed"], { image: img("story-5") });
  tf("1", "The chips are full of sugar and additives.", "True", { image: img("story-2") });
  tf("1", "The children buy lots of junk food for Jim.", "False", { image: img("story-3"), hint: "They make something homemade." });
  tf("1", "Jim can play in the soccer final on Saturday.", "False", { image: img("story-4"), hint: "His leg is broken." });
  mc("1", "Kate: “___ buy him some food.”", "Let’s", ["Let’s", "Let", "Lets to"], { hint: "Let’s + verb" });
  mc("1", "Fin: “Why don’t we ___ something homemade?”", "make", ["make", "making", "to make"]);
  blank("1", "Jim: “I ___ play on Saturday.” (can + not, short)", "can’t", ["can't", "can’t", "cannot"], { image: img("broken-leg") });
  scr("1", "Let’s make a fruit salad.", { image: img("fruit-salad") });

  /* Lesson 2: food words and get */
  mc("2", "Milk, cheese and yogurt are ___.", "dairy products", ["dairy products", "junk food", "additives"], { image: img("dairy-products") });
  mc("2", "Chips, candy and soda are ___.", "junk food", ["junk food", "health food", "homemade"], { image: img("junk-food") });
  mc("2", "Food that you make at home is ___.", "homemade", ["homemade", "prepared food", "sugar"], { image: img("homemade") });
  mc("2", "Flour, eggs and butter are the ___ for a cake.", "ingredients", ["ingredients", "additives", "dairy products"], { image: img("ingredients") });
  mc("2", "Food from a packet that you only heat up is ___.", "prepared food", ["prepared food", "homemade", "health food"], { image: img("prepared-food") });
  mc("2", "Colors and flavors that factories put in food are ___.", "additives", ["additives", "ingredients", "dairy products"], { image: img("additives") });
  tf("2", "Sugar is good for your teeth.", "False", { image: img("sugar") });
  tf("2", "Nuts, seeds and brown rice are health food.", "True", { image: img("health-food") });
  mc("2", "I ___ at seven o’clock every morning.", "get up", ["get up", "get off", "get on"], { image: img("get-up") });
  mc("2", "We ___ the bus at the hospital.", "got off", ["got off", "got up", "got along"], { image: img("get-off") });
  mc("2", "Kate and Libby are good friends. They get along ___ each other.", "with", ["with", "on", "off"], { image: img("get-along") });
  blank("2", "Quick! Get ___ the train. It’s leaving!", "on", ["on"], { image: img("get-on") });
  scr("2", "I get along with my sister.", { image: img("get-along") });

  /* Lesson 3: if + simple present, will + verb */
  mc("3", "If you eat lots of candy, you ___ a toothache.", "will get", ["will get", "get", "got"], { image: img("toothache") });
  mc("3", "If Jim ___ to bed late, he’ll feel tired.", "goes", ["goes", "will go", "go"], { image: img("tired") });
  mc("3", "If we eat a good breakfast, we ___ lots of energy.", "’ll have", ["’ll have", "having", "has"], { image: img("energy") });
  mc("3", "If you drink milk, your bones will ___ strong.", "grow", ["grow", "grows", "growing"], { image: img("strong") });
  mc("3", "Which sentence is right?", "If I eat too much cake, I’ll feel sick.", ["If I eat too much cake, I’ll feel sick.", "If I will eat too much cake, I feel sick.", "If I eat too much cake, I feeling sick."], { image: img("feel-sick") });
  tf("3", "In “If it rains, we’ll stay home”, the if part uses will.", "False", { hint: "If + simple present: If it rains." });
  tf("3", "“You’ll sleep well if you turn off the TV early.” is a right sentence.", "True", { image: img("sleep-well") });
  blank("3", "If she ___ (eat) breakfast, she’ll have lots of energy.", "eats", ["eats"], { image: img("energy") });
  blank("3", "If you go to bed early, you ___ (sleep) well.", "will sleep", ["will sleep", "’ll sleep", "'ll sleep"], { image: img("sleep-well") });
  scr("3", "If you eat lots of candy, you’ll get a toothache.", { image: img("toothache") });
  scr("3", "If Jim rests, his leg will get better.", { image: img("story-5") });

  /* Lesson 4: first conditional questions */
  mc("4", "What ___ you do if it rains tomorrow?", "will", ["will", "do", "are"], { image: img("stay-home") });
  mc("4", "“Will you have a picnic if it’s sunny?” “Yes, I ___.”", "will", ["will", "do", "am"], { image: img("picnic") });
  mc("4", "“Will you eat out if you’re tired?” “No, I ___.”", "won’t", ["won’t", "don’t", "willn’t"], { image: img("eat-out") });
  mc("4", "What will she do if she ___ hungry?", "gets", ["gets", "will get", "get"], { image: img("smoothie") });
  mc("4", "If we have some flour and eggs, we ___ a cake.", "’ll bake", ["’ll bake", "baking", "bakes"], { image: img("bake-cake") });
  tf("4", "“Will you go shopping if the store is open?” is a right question.", "True", { image: img("go-shopping") });
  tf("4", "The short answer “No, I willn’t.” is right.", "False", { hint: "will + not = won’t" });
  blank("4", "What ___ you make if you find some bananas?", "will", ["will"], { image: img("smoothie") });
  blank("4", "“Will they have a picnic if it’s sunny?” “Yes, they ___.”", "will", ["will"], { image: img("picnic") });
  scr("4", "What will you do if it rains?", { image: img("stay-home") });
  scr("4", "Will you bake a cake if you have eggs?", { image: img("bake-cake") });

  /* Lesson 5: the healthy eating pyramid (our own text) */
  const PYR = "The healthy eating pyramid has four levels.";
  mc("5", "Which food is at the bottom of the pyramid?", "vegetables and fruit", ["vegetables and fruit", "fats and sugar", "fish and meat"], { image: img("pyramid"), passage: PYR, hint: "The biggest level is at the bottom." });
  mc("5", "Which level gives you energy for school and sport?", "grains", ["grains", "salt", "water"], { image: img("grains") });
  mc("5", "Fish, eggs and beans are ___.", "protein", ["protein", "grains", "fats and oils"], { image: img("protein") });
  mc("5", "What is in the small level at the top?", "fats, oils and sugar", ["fats, oils and sugar", "bread and rice", "carrots and apples"], { image: img("fats-oils") });
  mc("5", "What does the label next to the pyramid say to drink?", "water", ["water", "soda", "juice with sugar"], { image: img("water") });
  tf("5", "You should eat lots of food from the top of the pyramid.", "False", { image: img("pyramid"), hint: "Only a little from the top." });
  tf("5", "The pyramid says exercise every day.", "True", { image: img("exercise") });
  mc("5", "Eat ___ vegetables every day.", "lots of", ["lots of", "a little", "a few"], { image: img("vegetables") });
  mc("5", "Only put ___ salt on your food.", "a little", ["a little", "a few", "many"], { image: img("salt") });
  mc("5", "Have ___ cookies, not the whole packet.", "a few", ["a few", "a little", "much"], { image: img("sugar") });
  blank("5", "Eat ___ protein every day: some fish, eggs or beans.", "some", ["some"], { image: img("protein") });
  scr("5", "Eat lots of vegetables and fruit.", { image: img("vegetables") });

  /* Lesson 6: cooking mistakes (our own clips) and talking about meals */
  mc("6", "Clip 1: What did Ben forget in his cake?", "the sugar", ["the sugar", "the eggs", "the flour"], { image: img("mistake-cake") });
  mc("6", "Clip 2: What happened to Mia’s toast?", "It was burnt.", ["It was burnt.", "It was raw.", "It was salty."], { image: img("burnt") });
  mc("6", "Clip 3: Why was Grandpa’s soup horrible?", "He put in too much salt.", ["He put in too much salt.", "He forgot the water.", "It was cold."], { image: img("salty") });
  mc("6", "Clip 4: Why was Leo’s pasta hard?", "He didn’t cook it long enough.", ["He didn’t cook it long enough.", "He cooked it in the oven.", "He forgot the sauce."], { image: img("raw") });
  mc("6", "You bake bread in an ___.", "oven", ["oven", "saucepan", "recipe"], { image: img("oven") });
  mc("6", "The instructions for making a dish are a ___.", "recipe", ["recipe", "snack", "frying pan"], { image: img("recipe") });
  tf("6", "Raw food is not cooked.", "True", { image: img("raw") });
  mc("6", "“What do you usually have for breakfast?” “I usually ___ eggs and toast.”", "have", ["have", "having", "has"], { image: img("snack") });
  mc("6", "“How often do you eat snacks?” “___ a day.”", "Twice", ["Twice", "Two", "Second"]);
  mc("6", "Ben forgot the sugar, ___ the cake tasted horrible.", "so", ["so", "because", "but"], { image: img("mistake-cake") });
  blank("6", "How ___ do you eat fruit? Every day!", "often", ["often"], { image: img("fruit-salad") });
  scr("6", "She burnt the toast, so she made some more.", { image: img("burnt") });

  /* Lesson 7: Pizza problems (our own account) */
  const PIZZA = "Last Saturday I made a pizza for my family. I forgot to set the timer, and the smoke alarm went off!";
  mc("7", "What did the writer make?", "a pizza", ["a pizza", "a cake", "a salad"], { image: img("pizza-making"), passage: PIZZA });
  mc("7", "Why did the smoke alarm go off?", "The pizza was burning.", ["The pizza was burning.", "The dog barked.", "Mom opened the window."], { image: img("pizza-smoke") });
  mc("7", "What will the writer do next time?", "set the timer", ["set the timer", "buy a pizza", "turn off the oven"], { image: img("timer") });
  tf("7", "The family was angry about the pizza.", "False", { image: img("pizza-family"), hint: "Everybody laughed." });
  mc("7", "You make the base of a pizza from ___.", "dough", ["dough", "toppings", "a slice"], { image: img("dough") });
  mc("7", "Cheese, mushrooms and peppers are pizza ___.", "toppings", ["toppings", "timers", "ovens"], { image: img("toppings") });
  mc("7", "Which sentence is a reaction?", "I felt so embarrassed!", ["I felt so embarrassed!", "First, I made the dough.", "Then I added the sauce."]);
  mc("7", "Which sentence is a reflection?", "Next time I’ll set the timer.", ["Next time I’ll set the timer.", "The oven was hot.", "After that, I put on the cheese."]);
  mc("7", "Which word comes first in the steps?", "First", ["First", "Then", "Finally"]);
  blank("7", "What a ___! There was smoke everywhere. (m _ _ _)", "mess", ["mess"], { image: img("pizza-smoke") });
  scr("7", "Next time I’ll set the timer.", { image: img("timer") });

  /* Lesson 8: review and song */
  mc("8", "If you ___ water, you’ll feel great.", "drink", ["drink", "will drink", "drinking"], { image: img("drink-water") });
  mc("8", "Let’s start ___ healthily!", "eating", ["eating", "eat", "eats"], { image: img("fruit-snack") });
  mc("8", "If we cut down on sugar, our teeth ___ healthy.", "will stay", ["will stay", "stays", "stayed"], { image: img("less-sugar") });
  mc("8", "“Will you cook at home this weekend?” “Yes, we ___.”", "will", ["will", "do", "are"], { image: img("cook-home") });
  tf("8", "“Start + verb-ing” means to begin a new habit.", "True");
  tf("8", "An apple is a junk food snack.", "False", { image: img("fruit-snack") });
  mc("8", "Which one is homemade?", "bread you bake in your kitchen", ["bread you bake in your kitchen", "a packet of chips", "a microwave meal"], { image: img("cook-home") });
  blank("8", "I’m going to start ___ (walk) to school.", "walking", ["walking"], { image: img("exercise-8") });
  scr("8", "If you eat breakfast, you’ll have energy.", { image: img("breakfast") });
  scr("8", "Let’s start eating healthily.", { image: img("fruit-snack") });

  /* mixed */
  mc("mix", "If Jim ___ well, his leg will get better.", "rests", ["rests", "will rest", "rest"], { image: img("story-5") });
  mc("mix", "Which word is the odd one out?", "homemade", ["homemade", "chips", "candy", "soda"], { hint: "Three of them are junk food." });
  mc("mix", "What will you do if you ___ hungry after school?", "get", ["get", "will get", "got"], { image: img("fruit-snack") });
  tf("mix", "Dairy products are in the protein and dairy level of the pyramid.", "True", { image: img("dairy-products") });
  mc("mix", "Get ___ the bus at the next stop.", "off", ["off", "up", "along"], { image: img("get-off") });

  window.PEA_UNIT = {
    meta: { id: "ff5-unit8-pantry-pyramid", title: "The Pantry Pyramid", titleWords: ["Pantry", "Pyramid"],
      course: "Family and Friends 5 · Unit 8", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "Libby's homemade pantry in linocut style: the gang cooks healthy homemade food for their friend Jim in hospital, and every lesson is a preserve jar on pantry shelves stacked as a food pyramid",
      navigation: "pantry shelves stacked as a pyramid at the side of the lesson, eight preserve jars in rows of 1, 3 and 4, one jar per lesson; jam rises in a jar as its labels sound; kraft labels under the shelves open Jim's meal, the quiz tin and the games",
      signature: "jar-label word cards with an ingredients line, an if-and-will recipe card whose result half turns over, a pyramid poster the child taps level by level, and Jim's hospital tray that fills with twelve healthy foods",
      fonts: ["Bevan", "Be Vietnam Pro", "Amatic SC"],
      palette: ["#2e1f47", "#ffcf8b", "#2f7a5b", "#f7a0b5", "#b8452b", "#f7f1e6"],
      motifs: ["linocut ink grain", "preserve jars with kraft labels", "twine", "carved-print leaves and fruit"],
    },
    theme: {
      colors: { deep: "#2e1f47", accent1: "#ffcf8b", accent2: "#2f7a5b", accent3: "#f7a0b5", accent4: "#b8452b",
        paper: "#f7f1e6", ink: "#22172f", kraft: "#d8b98a", jam: "#c2410c" },
    },
    hero: { image: img("hero"), alt: "Libby’s kitchen pantry: wooden shelves of preserve jars stacked like a pyramid, and the club packing healthy homemade food into a basket for Jim",
      line: "Cook healthy food for Jim and fill the pantry jars, one lesson at a time.",
      lineVi: "Nấu món ăn lành mạnh cho Jim và lấp đầy các hũ trong tủ bếp, từng bài một.",
      start: "Open the pantry", focus: "50% 55%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby in a linen apron holding a bowl of fruit salad",
      hello: "Hi, I’m Libby! Jim is in hospital. Answer a question and I’ll put one healthy food on his tray!",
      helloVi: "Chào, mình là Libby! Jim đang nằm viện. Trả lời một câu hỏi và mình sẽ đặt một món lành mạnh lên khay của bạn ấy nhé!" },

    lessons: [
      /* ---------- Lesson 1: the story ---------- */
      {
        id: "1", title: "Food for Jim", titleVi: "Đồ ăn cho Jim", page: 78,
        sub: "Follow the shopping trip and the hospital visit.", subVi: "Theo chân các bạn đi chợ và vào bệnh viện thăm Jim.",
        stop: img("story-4"),
        words: [
          W("hospital", "bệnh viện", "hospital", "Jim is in the hospital.", "Jim đang ở bệnh viện.", { zoom: [50, 42, 1.8] }),
          W("nurse", "y tá", "nurse", "The nurse helps Jim.", "Cô y tá giúp Jim."),
          W("broken leg", "chân bị gãy", "broken-leg", "Jim has a broken leg.", "Jim bị gãy chân."),
          W("shopping list", "danh sách đi chợ", "shopping-list", "Kate has a shopping list.", "Kate có một danh sách đi chợ."),
          W("fruit salad", "món salad trái cây", "fruit-salad", "Let’s make a fruit salad.", "Mình làm món salad trái cây đi."),
          W("get-well card", "thiệp chúc mau khỏe", "get-well-card", "We wrote a get-well card.", "Chúng mình viết một tấm thiệp chúc mau khỏe."),
        ],
        story: {
          title: "A visit to Jim", titleVi: "Đi thăm Jim", right: ["Ed", "Jim"],
          source: "Our own short story about the unit's topic (the Student Book story could not be read here).",
          panels: [
            { image: img("story-1"), alt: "Kate, Ed and Libby with a shopping cart in the supermarket; Ed holds a big bag of chips and some candy",
              lines: [["Kate", "Jim is in the hospital. Let’s buy him some food.", "Jim đang nằm viện. Mình mua ít đồ ăn cho bạn ấy đi."],
                ["Ed", "Let’s get chips and candy. He loves junk food!", "Mua khoai tây chiên với kẹo đi. Bạn ấy mê đồ ăn vặt lắm!"]] },
            { image: img("story-2"), alt: "Libby reads the back of the chips packet while Ed looks surprised",
              lines: [["Libby", "Look at the ingredients. It’s full of sugar and additives.", "Nhìn thành phần này. Toàn là đường với chất phụ gia."],
                ["Ed", "Oh no! That isn’t healthy.", "Ôi không! Vậy là không tốt cho sức khỏe rồi."]] },
            { image: img("story-3"), alt: "In Libby’s kitchen the friends and Fin make a fruit salad and sandwiches",
              lines: [["Fin", "Why don’t we make something homemade?", "Sao mình không tự làm món gì ở nhà nhỉ?"],
                ["Libby", "Good idea! Let’s make a fruit salad and sandwiches.", "Ý hay đó! Mình làm salad trái cây và bánh mì kẹp nhé."]] },
            { image: img("story-4"), alt: "Jim in a hospital bed with his leg in a cast; the friends give him a basket of homemade food",
              lines: [["Jim", "Thanks! This looks delicious.", "Cảm ơn nhé! Trông ngon quá."],
                ["Kate", "How’s your leg, Jim?", "Chân cậu sao rồi, Jim?"],
                ["Jim", "It’s broken. I can’t play in the soccer final on Saturday.", "Gãy rồi. Thứ Bảy này mình không đá trận chung kết được."]] },
            { image: img("story-5"), alt: "A smiling nurse talks to Jim; Jim holds up a big bowl of fruit salad hopefully",
              lines: [["Nurse", "If you eat well and rest, your leg will get better.", "Nếu cháu ăn uống đầy đủ và nghỉ ngơi, chân cháu sẽ khỏe lại."],
                ["Jim", "If I eat all this fruit, will I play on Saturday?", "Nếu cháu ăn hết chỗ trái cây này, thứ Bảy cháu được đá không ạ?"],
                ["Nurse", "No, Jim! But you’ll play next month.", "Không đâu Jim! Nhưng tháng sau cháu sẽ được đá."]] },
          ],
        },
        grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
          { step: "Step 1 · Let’s · Rủ cùng làm", title: "Make a plan", titleVi: "Rủ nhau làm", formula: "Let’s + verb + …",
            arrows: [["We buy him some food.", "Let’s buy him some food.", "Rủ cùng làm → thêm Let’s ở đầu câu."], ["Let’s to buy", "Let’s buy", "Sau Let’s, động từ không có to."]],
            en: "Use Let’s + verb to make a plan with friends.", vi: "Dùng Let’s + động từ để rủ bạn cùng làm.", image: img("story-1"),
            examples: [["Let’s buy him some food.", "Mình mua ít đồ ăn cho bạn ấy đi."], ["Let’s make a fruit salad.", "Mình làm salad trái cây đi."]] },
          { step: "Step 2 · Why don’t we? · Gợi ý", title: "Give an idea", titleVi: "Đưa ra ý tưởng", formula: "Why don’t we + verb + …?",
            arrows: [["We make something.", "Why don’t we make something?", "Gợi ý lịch sự → Why don’t we + động từ?"], ["Why don’t we make …?", "Good idea!", "Đồng ý → Good idea!"]],
            en: "Ask Why don’t we …? to give an idea.", vi: "Hỏi Why don’t we …? để gợi ý một việc.", image: img("story-3"),
            examples: [["Why don’t we make something homemade?", "Sao mình không tự làm món gì ở nhà nhỉ?"], ["Good idea!", "Ý hay đó!"]] },
          { step: "Step 3 · Full of · Đầy", title: "Say what is in it", titleVi: "Nói bên trong có gì", formula: "It’s full of + noun",
            arrows: [["sugar", "It’s full of sugar.", "Có rất nhiều → It’s full of + danh từ."], ["It is", "It’s", "It is viết tắt là It’s."]],
            en: "Say It’s full of … when there is a lot of something.", vi: "Nói It’s full of … khi có rất nhiều thứ gì đó.", image: img("story-2"),
            examples: [["It’s full of sugar and additives.", "Toàn là đường với chất phụ gia."]] },
          { step: "Step 4 · Can’t · Không thể", title: "Say what you can’t do", titleVi: "Nói việc không làm được", formula: "I + can’t + verb",
            arrows: [["I can play.", "I can’t play.", "Không làm được → can’t + động từ."], ["can not", "can’t", "can + not viết tắt là can’t."]],
            en: "Use can’t + verb for something you are not able to do.", vi: "Dùng can’t + động từ cho việc mình không làm được.", image: img("story-4"),
            examples: [["I can’t play in the soccer final.", "Mình không đá trận chung kết được."]] },
        ], slides: [
          { step: 1, image: img("story-1"), top: "Make a plan", build: [["[who:Let’s]", "mình cùng"], ["[key:buy]", "mua"], ["[plain:him some food].", "cho bạn ấy ít đồ ăn"]], vi: "Mình mua ít đồ ăn cho bạn ấy đi." },
          { step: 1, bad: "Let’s to make a fruit salad.", line: "[who:Let’s] [key:make] [plain:a fruit salad].", vi: "Sau Let’s không có to." },
          { step: 2, image: img("story-3"), top: "Give an idea", build: [["[ask:Why don’t]", "sao không"], ["[who:we]", "chúng mình"], ["[key:make]", "làm"], ["[plain:something homemade]?", "món gì đó tự làm"]], vi: "Sao mình không tự làm món gì ở nhà nhỉ?" },
          { step: 3, image: img("story-2"), top: "Full of", pair: ["It’s full of sugar.", "There is a lot of sugar."], vi: "full of = có rất nhiều", say: "It’s full of sugar. There is a lot of sugar." },
          { step: 4, image: img("broken-leg"), top: "Not able", build: [["[who:I]", "mình"], ["[be:can’t]", "không thể"], ["[key:play]", "chơi"], ["[plain:on Saturday].", "vào thứ Bảy"]], vi: "Mình không chơi được vào thứ Bảy." },
          { step: 4, image: img("fruit-salad"), ask: { q: "[ask:Why don’t] [who:we] [key:make] [plain:a fruit salad]?", a: "[plain:Good idea!] [who:Let’s] [key:make] [plain:it]." }, vi: "Sao mình không làm salad trái cây nhỉ?", aVi: "Ý hay đó! Mình làm đi." },
        ] },
        oops: { wrong: "Let’s to buy some candy.", right: "Let’s buy some fruit.", tip: "After Let’s, use the verb with no to.", tipVi: "Sau Let’s dùng động từ nguyên mẫu, không có to." },
      },

      /* ---------- Lesson 2: food words, then get ---------- */
      {
        id: "2", title: "What’s in our food?", titleVi: "Trong đồ ăn có gì?", page: 79, cols: 4,
        sub: "Name eight food words and use get up, get on, get off and get along with.", subVi: "Gọi tên tám từ về đồ ăn và dùng get up, get on, get off, get along with.",
        stop: img("ingredients"),
        words: [
          W("additives", "chất phụ gia", "additives", "This candy is full of additives.", "Kẹo này đầy chất phụ gia.", { zoom: [50, 50, 2] }),
          W("dairy products", "sản phẩm từ sữa", "dairy-products", "Milk and cheese are dairy products.", "Sữa và phô mai là sản phẩm từ sữa."),
          W("health food", "thực phẩm tốt cho sức khỏe", "health-food", "Mom buys health food at the market.", "Mẹ mua thực phẩm tốt cho sức khỏe ở chợ."),
          W("homemade", "tự làm ở nhà", "homemade", "This bread is homemade.", "Bánh mì này được làm ở nhà."),
          W("ingredients", "nguyên liệu, thành phần", "ingredients", "We need four ingredients for this cake.", "Chúng ta cần bốn nguyên liệu cho chiếc bánh này."),
          W("junk food", "đồ ăn vặt không tốt", "junk-food", "Too much junk food is bad for you.", "Ăn quá nhiều đồ ăn vặt không tốt cho em."),
          W("prepared food", "thực phẩm chế biến sẵn", "prepared-food", "Prepared food is quick, but it often has lots of salt.", "Thực phẩm chế biến sẵn tiện nhưng thường nhiều muối."),
          W("sugar", "đường", "sugar", "Soda has lots of sugar.", "Nước ngọt có rất nhiều đường.", { zoom: [50, 55, 1.8] }),
        ],
        grammar: { title: "Word study: get", titleVi: "Học từ: get", steps: [
          { step: "Step 1 · Get up · Thức dậy", title: "Get out of bed", titleVi: "Ra khỏi giường", formula: "I + get up + at + time",
            arrows: [["get up", "I get up at seven.", "Thức dậy → get up, thêm giờ sau at."], ["I get up", "She gets up", "She / he → get thêm s."]],
            en: "Get up means get out of bed.", vi: "Get up nghĩa là thức dậy, ra khỏi giường.", image: img("get-up"),
            examples: [["I get up at seven o’clock.", "Tôi dậy lúc bảy giờ."], ["Jim gets up late on Sundays.", "Jim dậy muộn vào Chủ nhật."]] },
          { step: "Step 2 · On and off · Lên và xuống", title: "Buses and trains", titleVi: "Xe buýt và tàu", formula: "get on + the bus\nget off + the bus",
            arrows: [["go into the bus", "get on the bus", "Lên xe buýt, tàu → get on."], ["go out of the bus", "get off the bus", "Xuống xe → get off."], ["get off", "got off", "Quá khứ của get → got."]],
            en: "Get on a bus to go in. Get off to go out.", vi: "Get on là lên xe, get off là xuống xe.", images: [img("get-on"), img("get-off")],
            examples: [["We get on the bus at school.", "Chúng tôi lên xe buýt ở trường."], ["We got off at the hospital.", "Chúng tôi xuống xe ở bệnh viện."]] },
          { step: "Step 3 · Get along with · Hòa thuận", title: "Good friends", titleVi: "Bạn tốt", formula: "get along with + person",
            arrows: [["We are friendly.", "We get along with each other.", "Hòa thuận với ai → get along with + người."], ["get along Kate", "get along with Kate", "Nhớ có with trước người."]],
            en: "Get along with someone means you are good friends.", vi: "Get along with ai đó là hòa thuận, thân với người đó.", image: img("get-along"),
            examples: [["I get along with my sister.", "Tôi hòa thuận với chị gái."], ["Kate and Libby get along with each other.", "Kate và Libby rất hợp nhau."]] },
        ], slides: [
          { step: 1, image: img("get-up"), top: "Get up", build: [["[who:I]", "tôi"], ["[key:get up]", "thức dậy"], ["[plain:at seven].", "lúc bảy giờ"]], vi: "Tôi dậy lúc bảy giờ." },
          { step: 1, pair: ["I get up.", "She gets up."], mark: "→", vi: "She / he → gets", say: "I get up. She gets up." },
          { step: 2, images: [img("get-on"), img("get-off")], top: "On or off?", line: "[key:get on] [plain:the bus]", line2: "[key:get off] [plain:the bus]", vi: "Lên xe → get on. Xuống xe → get off." },
          { step: 2, image: img("get-off"), top: "Yesterday", build: [["[who:We]", "chúng tôi"], ["[key:got off]", "đã xuống xe"], ["[plain:at the hospital].", "ở bệnh viện"]], vi: "Chúng tôi đã xuống xe ở bệnh viện." },
          { step: 3, image: img("get-along"), top: "Good friends", build: [["[who:Kate]", "Kate"], ["[key:gets along]", "hòa thuận"], ["[plain:with]", "với"], ["[plain:Libby].", "Libby"]], vi: "Kate rất hợp với Libby." },
          { step: 3, bad: "I get along my brother.", line: "[who:I] [key:get along] [plain:with my brother].", vi: "Nhớ có with." },
          { step: 3, image: img("get-on"), ask: { q: "[plain:The bus is here!] [ask:What] [be:do] [who:we] [key:do]?", a: "[who:We] [key:get on] [plain:the bus]." }, vi: "Xe buýt tới rồi! Mình làm gì?", aVi: "Chúng mình lên xe buýt." },
        ] },
        oops: { wrong: "I get along my friends.", right: "I get along with my friends.", tip: "Say with before the person.", tipVi: "Nhớ nói with trước người." },
      },

      /* ---------- Lesson 3: if + simple present, will + verb ---------- */
      {
        id: "3", title: "If you eat it…", titleVi: "Nếu em ăn nó…", page: 80, cols: 3,
        sub: "Say what will happen: If you eat lots of candy, you’ll get a toothache.", subVi: "Nói điều sẽ xảy ra: Nếu ăn nhiều kẹo, em sẽ bị đau răng.",
        stop: img("toothache"),
        words: [
          W("get a toothache", "bị đau răng", "toothache", "If you eat lots of candy, you’ll get a toothache.", "Nếu ăn nhiều kẹo, em sẽ bị đau răng."),
          W("feel tired", "cảm thấy mệt", "tired", "If you go to bed late, you’ll feel tired.", "Nếu đi ngủ muộn, em sẽ thấy mệt."),
          W("have lots of energy", "có nhiều năng lượng", "energy", "If you eat a good breakfast, you’ll have lots of energy.", "Nếu ăn sáng đầy đủ, em sẽ có nhiều năng lượng."),
          W("grow strong", "lớn lên khỏe mạnh", "strong", "If you drink milk, you’ll grow strong.", "Nếu uống sữa, em sẽ lớn lên khỏe mạnh."),
          W("feel sick", "cảm thấy buồn nôn, khó chịu", "feel-sick", "If you eat too much cake, you’ll feel sick.", "Nếu ăn quá nhiều bánh, em sẽ thấy khó chịu."),
          W("sleep well", "ngủ ngon", "sleep-well", "If you turn off the TV early, you’ll sleep well.", "Nếu tắt TV sớm, em sẽ ngủ ngon."),
        ],
        grammar: { title: "If … will", titleVi: "Câu điều kiện loại 1", steps: [
          { step: "Step 1 · If part · Vế if", title: "Say the condition", titleVi: "Nói điều kiện", formula: "If + you + verb (present)",
            arrows: [["You eat candy.", "If you eat lots of candy, …", "Điều kiện → If + thì hiện tại đơn."], ["If you will eat", "If you eat", "Vế if không dùng will."]],
            en: "The if part uses the simple present.", vi: "Vế if dùng thì hiện tại đơn.", image: img("toothache"),
            examples: [["If you eat lots of candy, …", "Nếu em ăn nhiều kẹo, …"]] },
          { step: "Step 2 · Will part · Vế will", title: "Say the result", titleVi: "Nói kết quả", formula: "If + present, + you + will + verb",
            arrows: [["you get a toothache", "you will get a toothache", "Kết quả trong tương lai → will + động từ."], ["you will", "you’ll", "you will viết tắt là you’ll."]],
            en: "The result uses will + verb.", vi: "Vế kết quả dùng will + động từ nguyên mẫu.", images: [img("toothache"), img("energy")],
            examples: [["If you eat lots of candy, you’ll get a toothache.", "Nếu ăn nhiều kẹo, em sẽ bị đau răng."], ["If we eat a good breakfast, we’ll have lots of energy.", "Nếu ăn sáng đầy đủ, chúng ta sẽ có nhiều năng lượng."]] },
          { step: "Step 3 · He and she · Anh ấy, cô ấy", title: "One person", titleVi: "Một người", formula: "If + he / she + verb + s, + he’ll / she’ll + verb",
            arrows: [["If Jim go", "If Jim goes", "Một người ở vế if → động từ thêm s / es."], ["he will", "he’ll", "he will viết tắt là he’ll."]],
            en: "With he, she or a name, the if verb takes s.", vi: "Với he, she hoặc tên một người, động từ ở vế if thêm s.", image: img("tired"),
            examples: [["If Jim goes to bed late, he’ll feel tired.", "Nếu Jim đi ngủ muộn, bạn ấy sẽ thấy mệt."]] },
          { step: "Step 4 · Swap · Đổi chỗ", title: "Result first", titleVi: "Kết quả đứng trước", formula: "you’ll + verb + if + you + verb",
            arrows: [["If you drink milk, you’ll grow strong.", "You’ll grow strong if you drink milk.", "Đổi chỗ hai vế → nghĩa không đổi."], ["If …, you’ll", "You’ll … if", "If đứng giữa câu → không cần dấu phẩy."]],
            en: "You can put the result first. Then there is no comma.", vi: "Có thể đặt kết quả lên trước. Khi đó không cần dấu phẩy.", image: img("strong"),
            examples: [["You’ll grow strong if you drink milk.", "Em sẽ lớn lên khỏe mạnh nếu uống sữa."]] },
        ], slides: [
          { step: 1, image: img("toothache"), top: "The condition", build: [["[ask:If]", "nếu"], ["[who:you]", "em"], ["[key:eat]", "ăn"], ["[plain:lots of candy], …", "nhiều kẹo"]], vi: "Nếu em ăn nhiều kẹo, …" },
          { step: 1, bad: "If you will eat lots of candy, …", line: "[ask:If] [who:you] [key:eat] [plain:lots of candy], …", vi: "Vế if không có will." },
          { step: 2, image: img("toothache"), top: "The result", line: "[ask:If] [who:you] [key:eat] [plain:lots of candy],", build: [["[who:you|be:’ll]", "em sẽ"], ["[plain:get]", "bị"], ["[plain:a toothache].", "đau răng"]], vi: "Nếu ăn nhiều kẹo, em sẽ bị đau răng." },
          { step: 2, pair: ["you will", "you’ll"], vi: "you’ll là cách viết ngắn của you will", say: "you will. you’ll." },
          { step: 3, image: img("tired"), top: "One person", build: [["[ask:If]", "nếu"], ["[who:Jim]", "Jim"], ["[key:goes]", "đi"], ["[plain:to bed late],", "ngủ muộn"], ["[who:he|be:’ll]", "bạn ấy sẽ"], ["[plain:feel tired].", "thấy mệt"]], vi: "Nếu Jim đi ngủ muộn, bạn ấy sẽ thấy mệt." },
          { step: 4, image: img("strong"), top: "Result first", pair: ["If you drink milk, you’ll grow strong.", "You’ll grow strong if you drink milk."], vi: "Đổi chỗ hai vế: nghĩa như nhau, không cần dấu phẩy.", say: "If you drink milk, you’ll grow strong. You’ll grow strong if you drink milk." },
          { step: 4, image: img("energy"), ask: { q: "[ask:If] [who:you] [key:eat] [plain:a good breakfast], …", a: "[who:you|be:’ll] [plain:have lots of energy]." }, vi: "Nếu em ăn sáng đầy đủ, …", aVi: "em sẽ có nhiều năng lượng." },
          { step: 4, image: img("sleep-well"), ask: { q: "[ask:If] [who:she] [key:turns off] [plain:the TV early], …", a: "[who:she|be:’ll] [plain:sleep well]." }, vi: "Nếu bạn ấy tắt TV sớm, …", aVi: "bạn ấy sẽ ngủ ngon." },
        ] },
        builder: {
          how: "Pick a person and a habit. The recipe card shows what will happen. Tap the card to hear it.",
          howVi: "Chọn một người và một thói quen. Thẻ công thức cho biết điều gì sẽ xảy ra. Chạm vào thẻ để nghe.",
          pickers: [
            { label: "Who?", labelVi: "Ai?", options: [{ label: "I" }, { label: "you" }, { label: "Jim" }] },
            { label: "Pick a habit", labelVi: "Chọn một thói quen", options: [
              { label: "eat lots of candy", image: img("toothache") }, { label: "go to bed late", image: img("tired") },
              { label: "eat a good breakfast", image: img("energy") }, { label: "drink milk", image: img("strong") },
              { label: "eat too much cake", image: img("feel-sick") }, { label: "turn off the TV early", image: img("sleep-well") }] },
          ],
          rows: (() => {
            const habits = [
              ["eat lots of candy", "eats lots of candy", "get a toothache", "ăn nhiều kẹo", "bị đau răng", "toothache"],
              ["go to bed late", "goes to bed late", "feel tired", "đi ngủ muộn", "thấy mệt", "tired"],
              ["eat a good breakfast", "eats a good breakfast", "have lots of energy", "ăn sáng đầy đủ", "có nhiều năng lượng", "energy"],
              ["drink milk", "drinks milk", "grow strong", "uống sữa", "lớn lên khỏe mạnh", "strong"],
              ["eat too much cake", "eats too much cake", "feel sick", "ăn quá nhiều bánh", "thấy khó chịu", "feel-sick"],
              ["turn off the TV early", "turns off the TV early", "sleep well", "tắt TV sớm", "ngủ ngon", "sleep-well"],
            ];
            const people = [["I", "I", "tôi", "tôi"], ["you", "you", "bạn", "bạn"], ["Jim", "he", "Jim", "bạn ấy"]];
            const rows = [];
            people.forEach(([who, pro, whoVi, proVi], i) => habits.forEach(([v, v3, res, hVi, rVi, pic], j) => {
              const [verb, ...rest] = (i === 2 ? v3 : v).split(" ");
              const cap = pro === "I" ? "I" : pro;
              rows.push({ pick: [i, j], image: img(pic),
                q: `[ask:If] [who:${who}] [key:${verb}] [plain:${rest.join(" ")}],`,
                a: `[who:${cap}|be:’ll] [plain:${res}].`,
                qVi: `Nếu ${whoVi} ${hVi}, …`, aVi: `${proVi} sẽ ${rVi}.` });
            }));
            return rows;
          })(),
          legend: [["ask", "if"], ["who", "who"], ["key", "verb (present)"], ["be", "will / ’ll"], ["plain", "the rest"]],
          askLabel: "If …", askLabelVi: "Nếu …", answerLabel: "… will", answerLabelVi: "… sẽ",
        },
        oops: { wrong: "If you will eat lots of candy, you get a toothache.", right: "If you eat lots of candy, you’ll get a toothache.", tip: "No will in the if part. Will goes in the result.", tipVi: "Vế if không có will; will nằm ở vế kết quả." },
      },

      /* ---------- Lesson 4: first conditional questions ---------- */
      {
        id: "4", title: "What will you do if…?", titleVi: "Em sẽ làm gì nếu…?", page: 81, cols: 3,
        sub: "Ask and answer: What will you do if it rains? Will you bake a cake if you have eggs?", subVi: "Hỏi và trả lời: Em sẽ làm gì nếu trời mưa? Em sẽ làm bánh nếu có trứng chứ?",
        stop: img("picnic"),
        words: [
          W("have a picnic", "đi dã ngoại", "picnic", "If it’s sunny, we’ll have a picnic.", "Nếu trời nắng, chúng mình sẽ đi dã ngoại."),
          W("make a smoothie", "làm sinh tố", "smoothie", "If I find some bananas, I’ll make a smoothie.", "Nếu tìm thấy chuối, mình sẽ làm sinh tố."),
          W("bake a cake", "nướng bánh", "bake-cake", "If we have some eggs, we’ll bake a cake.", "Nếu có trứng, chúng mình sẽ nướng bánh."),
          W("eat out", "ăn ở ngoài", "eat-out", "If Mom is tired, we’ll eat out.", "Nếu mẹ mệt, cả nhà sẽ ăn ở ngoài."),
          W("go shopping", "đi mua sắm", "go-shopping", "If the fridge is empty, we’ll go shopping.", "Nếu tủ lạnh trống, chúng mình sẽ đi chợ."),
          W("stay at home", "ở nhà", "stay-home", "If it rains, I’ll stay at home.", "Nếu trời mưa, mình sẽ ở nhà."),
        ],
        grammar: { title: "Questions with if", titleVi: "Câu hỏi với if", steps: [
          { step: "Step 1 · What will…? · Sẽ làm gì?", title: "Ask what", titleVi: "Hỏi làm gì", formula: "What + will + you + do + if + present?",
            arrows: [["You will do something.", "What will you do?", "Hỏi việc gì → What will + you + do?"], ["What will you do?", "What will you do if it rains?", "Thêm điều kiện → if + hiện tại đơn."]],
            en: "Ask What will you do if …? about a possible plan.", vi: "Hỏi What will you do if …? về việc có thể làm.", image: img("stay-home"),
            examples: [["What will you do if it rains?", "Em sẽ làm gì nếu trời mưa?"], ["If it rains, I’ll stay at home.", "Nếu trời mưa, em sẽ ở nhà."]] },
          { step: "Step 2 · Will you…? · Có… không?", title: "Yes or no", titleVi: "Có hay không", formula: "Will + you + verb + if …? → Yes, I will. / No, I won’t.",
            arrows: [["You will bake a cake.", "Will you bake a cake if you have eggs?", "Câu hỏi có/không → Will lên đầu câu."], ["No, I will not.", "No, I won’t.", "will + not viết tắt là won’t."]],
            en: "Put Will first for a yes or no question.", vi: "Đặt Will lên đầu để hỏi có hay không.", images: [img("bake-cake"), img("picnic")],
            examples: [["Will you bake a cake if you have eggs?", "Em sẽ nướng bánh nếu có trứng chứ?"], ["Yes, I will.", "Có, em sẽ làm."], ["No, I won’t.", "Không, em sẽ không làm."]] },
          { step: "Step 3 · He and she · Anh ấy, cô ấy", title: "Ask about a friend", titleVi: "Hỏi về một bạn", formula: "What + will + she + do + if + she + verb + s?",
            arrows: [["What will you do?", "What will Libby do?", "Hỏi về người khác → đổi you thành tên / she."], ["if she get hungry", "if she gets hungry", "Vế if với she → động từ thêm s."]],
            en: "Ask about a friend. The if verb takes s.", vi: "Hỏi về một bạn. Động từ ở vế if thêm s.", image: img("smoothie"),
            examples: [["What will Libby do if she gets hungry?", "Libby sẽ làm gì nếu bạn ấy đói?"], ["She’ll make a smoothie.", "Bạn ấy sẽ làm sinh tố."]] },
        ], slides: [
          { step: 1, image: img("stay-home"), top: "Ask what", build: [["[ask:What]", "cái gì"], ["[be:will]", "sẽ"], ["[who:you]", "em"], ["[key:do]", "làm"], ["[plain:if it rains]?", "nếu trời mưa"]], vi: "Em sẽ làm gì nếu trời mưa?" },
          { step: 1, image: img("stay-home"), top: "Answer", build: [["[plain:If it rains,]", "nếu trời mưa"], ["[who:I|be:’ll]", "em sẽ"], ["[key:stay]", "ở"], ["[plain:at home].", "nhà"]], vi: "Nếu trời mưa, em sẽ ở nhà." },
          { step: 2, image: img("bake-cake"), top: "Yes or no?", build: [["[be:Will]", "sẽ… chứ"], ["[who:you]", "em"], ["[key:bake]", "nướng"], ["[plain:a cake]", "bánh"], ["[plain:if you have eggs]?", "nếu có trứng"]], vi: "Em sẽ nướng bánh nếu có trứng chứ?" },
          { step: 2, pair: ["will not", "won’t"], vi: "won’t là cách viết ngắn của will not", say: "will not. won’t." },
          { step: 2, image: img("picnic"), top: "Short answers", line: "[plain:Yes,] [who:I] [be:will].", line2: "[plain:No,] [who:I] [be:won’t].", vi: "Có, em sẽ. / Không, em sẽ không." },
          { step: 3, image: img("smoothie"), top: "A friend", build: [["[ask:What]", "cái gì"], ["[be:will]", "sẽ"], ["[who:Libby]", "Libby"], ["[key:do]", "làm"], ["[plain:if she gets hungry]?", "nếu bạn ấy đói"]], vi: "Libby sẽ làm gì nếu bạn ấy đói?" },
          { step: 3, bad: "No, I willn’t.", line: "[plain:No,] [who:I] [be:won’t].", vi: "will + not → won’t" },
          { step: 3, image: img("eat-out"), ask: { q: "[be:Will] [who:you] [key:eat out] [plain:if Mom is tired]?", a: "[plain:Yes,] [who:we] [be:will]." }, vi: "Cả nhà sẽ ăn ngoài nếu mẹ mệt chứ?", aVi: "Có, cả nhà sẽ ăn ngoài." },
          { step: 3, image: img("go-shopping"), ask: { q: "[ask:What] [be:will] [who:you] [key:do] [plain:if the fridge is empty]?", a: "[who:We|be:’ll] [key:go shopping]." }, vi: "Em sẽ làm gì nếu tủ lạnh trống?", aVi: "Chúng em sẽ đi chợ." },
        ] },
        oops: { wrong: "What will you do if it will rain?", right: "What will you do if it rains?", tip: "The if part stays in the simple present, also in questions.", tipVi: "Vế if vẫn dùng hiện tại đơn, kể cả trong câu hỏi." },
      },

      /* ---------- Lesson 5: the healthy eating pyramid (reading) ---------- */
      {
        id: "5", title: "The healthy eating pyramid", titleVi: "Tháp dinh dưỡng", page: 82, cols: 4,
        sub: "Read the pyramid poster: its levels and its labels.", subVi: "Đọc tấm áp phích tháp dinh dưỡng: các tầng và các nhãn.",
        stop: img("pyramid"),
        words: [
          W("vegetables", "rau củ", "vegetables", "Eat lots of vegetables every day.", "Ăn thật nhiều rau mỗi ngày."),
          W("grains", "ngũ cốc", "grains", "Bread, rice and pasta are grains.", "Bánh mì, cơm và mì ống là ngũ cốc."),
          W("protein", "chất đạm", "protein", "Fish, eggs and beans have lots of protein.", "Cá, trứng và đậu có nhiều chất đạm."),
          W("fats and oils", "chất béo và dầu ăn", "fats-oils", "Eat only a little fat and oil.", "Chỉ ăn một chút chất béo và dầu."),
          W("salt", "muối", "salt", "Don’t put too much salt on your food.", "Đừng cho quá nhiều muối vào đồ ăn."),
          W("water", "nước", "water", "Drink water when you are thirsty.", "Uống nước khi em khát."),
          W("exercise", "tập thể dục", "exercise", "Exercise for an hour every day.", "Tập thể dục một tiếng mỗi ngày.", { zoom: [50, 45, 1.7] }),
        ],
        reading: {
          title: "The healthy eating pyramid", titleVi: "Tháp dinh dưỡng lành mạnh",
          source: "Our own poster text about the healthy eating pyramid (the Student Book text could not be read here).",
          sourceVi: "Bài đọc do chúng mình tự viết về tháp dinh dưỡng (không đọc được bài trong Sách học sinh).",
          paras: [
            { level: "Top", levelVi: "Đỉnh", image: img("fats-oils"), en: "At the top: fats, oils and sugar. This is the smallest level. Eat only a little from it.", vi: "Trên đỉnh: chất béo, dầu và đường. Đây là tầng nhỏ nhất. Chỉ ăn một chút thôi." },
            { level: "Level 3", levelVi: "Tầng 3", image: img("protein"), en: "Level 3: protein and dairy. Fish, eggs, beans, milk and cheese help you grow strong. Eat some every day.", vi: "Tầng 3: chất đạm và sữa. Cá, trứng, đậu, sữa và phô mai giúp em lớn khỏe. Ăn một ít mỗi ngày." },
            { level: "Level 2", levelVi: "Tầng 2", image: img("grains"), en: "Level 2: grains. Bread, rice and pasta give you energy for school and sport.", vi: "Tầng 2: ngũ cốc. Bánh mì, cơm và mì ống cho em năng lượng để học và chơi thể thao." },
            { level: "Bottom", levelVi: "Đáy", image: img("vegetables"), en: "At the bottom: vegetables and fruit. This is the biggest level. Eat lots of them every day.", vi: "Dưới đáy: rau và trái cây. Đây là tầng lớn nhất. Hãy ăn thật nhiều mỗi ngày." },
            { level: "Labels", levelVi: "Nhãn bên cạnh", image: img("water"), en: "Next to the pyramid there are two labels: Drink water. Exercise every day.", vi: "Bên cạnh tháp có hai nhãn: Uống nước. Tập thể dục mỗi ngày." },
          ],
        },
        grammar: { title: "How much?", titleVi: "Bao nhiêu?", steps: [
          { step: "Step 1 · Lots of · Rất nhiều", title: "A big amount", titleVi: "Số lượng lớn", formula: "Eat + lots of + noun",
            arrows: [["vegetables", "lots of vegetables", "Rất nhiều → lots of + danh từ."], ["lots of", "lots of water", "Dùng được cho cả danh từ đếm được và không đếm được."]],
            en: "Lots of means a big amount.", vi: "Lots of nghĩa là rất nhiều.", image: img("vegetables"),
            examples: [["Eat lots of vegetables and fruit.", "Ăn thật nhiều rau và trái cây."], ["Drink lots of water.", "Uống thật nhiều nước."]] },
          { step: "Step 2 · Some · Một ít", title: "Not a lot, not a little", titleVi: "Vừa phải", formula: "Eat + some + noun + every day",
            arrows: [["protein", "some protein", "Một lượng vừa phải → some + danh từ."], ["some fish", "some eggs", "some dùng cho cả hai loại danh từ."]],
            en: "Some means a middle amount.", vi: "Some nghĩa là một ít, vừa phải.", image: img("protein"),
            examples: [["Eat some protein every day.", "Ăn một ít chất đạm mỗi ngày."]] },
          { step: "Step 3 · A little, a few · Một chút", title: "A small amount", titleVi: "Số lượng nhỏ", formula: "a little + salt / sugar\na few + cookies",
            arrows: [["salt (you can’t count it)", "a little salt", "Không đếm được → a little."], ["cookies (you can count them)", "a few cookies", "Đếm được, số nhiều → a few."]],
            en: "A little for things you can’t count. A few for things you can count.", vi: "A little cho danh từ không đếm được, a few cho danh từ đếm được.", images: [img("salt"), img("sugar")],
            examples: [["Eat only a little salt.", "Chỉ ăn một chút muối."], ["Have a few cookies, not the whole packet.", "Ăn vài cái bánh quy thôi, đừng ăn cả gói."]] },
        ], slides: [
          { step: 1, image: img("vegetables"), top: "Lots of", build: [["[key:Eat]", "ăn"], ["[be:lots of]", "thật nhiều"], ["[plain:vegetables].", "rau"]], vi: "Ăn thật nhiều rau." },
          { step: 2, image: img("protein"), top: "Some", build: [["[key:Eat]", "ăn"], ["[be:some]", "một ít"], ["[plain:protein]", "chất đạm"], ["[plain:every day].", "mỗi ngày"]], vi: "Ăn một ít chất đạm mỗi ngày." },
          { step: 3, images: [img("salt"), img("sugar")], top: "Can you count it?", line: "[plain:only] [be:a little] [plain:salt]", line2: "[plain:only] [be:a few] [plain:cookies]", vi: "Không đếm được → a little. Đếm được → a few." },
          { step: 3, bad: "Eat only a few salt.", line: "[key:Eat] [plain:only] [be:a little] [plain:salt].", vi: "Muối không đếm được → a little." },
          { step: 3, image: img("fats-oils"), ask: { q: "[ask:How much] [plain:oil] [be:should] [who:we] [key:eat]?", a: "[plain:Only] [be:a little]." }, vi: "Chúng ta nên ăn bao nhiêu dầu?", aVi: "Chỉ một chút thôi." },
          { step: 3, image: img("grains"), ask: { q: "[ask:What] [be:gives] [who:you] [key:energy]?", a: "[plain:Grains], [plain:like bread, rice and pasta]." }, vi: "Cái gì cho em năng lượng?", aVi: "Ngũ cốc, như bánh mì, cơm và mì ống." },
        ] },
        oops: { wrong: "Eat a few sugar.", right: "Eat only a little sugar.", tip: "Sugar can’t be counted: a little sugar.", tipVi: "Đường không đếm được → a little sugar." },
      },

      /* ---------- Lesson 6: cooking mistakes (listening) and talking about meals ---------- */
      {
        id: "6", title: "Kitchen disasters", titleVi: "Thảm họa nhà bếp", page: 83, cols: 4,
        sub: "Listen for four cooking mistakes, then ask about meals and snacks.", subVi: "Nghe bốn lỗi nấu ăn, rồi hỏi về bữa ăn và đồ ăn nhẹ.",
        stop: img("burnt"),
        words: [
          W("recipe", "công thức nấu ăn", "recipe", "Read the recipe before you start.", "Đọc công thức trước khi bắt đầu."),
          W("oven", "lò nướng", "oven", "The cake is in the oven.", "Chiếc bánh đang ở trong lò nướng."),
          W("frying pan", "chảo rán", "frying-pan", "Dad cooks eggs in a frying pan.", "Bố rán trứng trong chảo."),
          W("saucepan", "nồi có tay cầm", "saucepan", "The soup is in the saucepan.", "Món súp ở trong nồi."),
          W("burnt", "bị cháy", "burnt", "Oh no! The toast is burnt.", "Ôi không! Bánh mì nướng bị cháy rồi.", { zoom: [50, 55, 1.8] }),
          W("salty", "mặn", "salty", "This soup is too salty.", "Món súp này mặn quá."),
          W("raw", "sống, chưa nấu chín", "raw", "The pasta is still raw.", "Mì ống vẫn còn sống."),
          W("snack", "đồ ăn nhẹ", "snack", "An apple is a healthy snack.", "Một quả táo là món ăn nhẹ lành mạnh."),
        ],
        listening: {
          title: "Four kitchen disasters", titleVi: "Bốn thảm họa nhà bếp",
          source: "Our own four short clips for the listening topic (the class audio is in the Student Book pack).",
          sourceVi: "Bốn đoạn nghe ngắn chúng mình tự viết theo chủ đề bài nghe.",
          clips: [
            { who: "Ben", image: img("mistake-cake"), en: "I made a cake for my mom’s birthday, but I forgot the sugar. It tasted horrible!",
              vi: "Mình làm bánh sinh nhật mẹ nhưng quên cho đường. Bánh dở tệ!", mistake: "He forgot the sugar.", mistakeVi: "Bạn ấy quên cho đường.",
              options: ["He forgot the sugar.", "He burnt the cake.", "He put in too much salt."], sum: "Ben forgot the sugar, so the cake tasted horrible.", sumVi: "Ben quên cho đường nên bánh rất dở." },
            { who: "Mia", image: img("burnt"), en: "I was watching TV, and I didn’t hear the toaster. My toast was black!",
              vi: "Mình đang xem TV và không nghe thấy máy nướng bánh. Bánh mì cháy đen!", mistake: "She burnt the toast.", mistakeVi: "Bạn ấy làm cháy bánh mì.",
              options: ["She burnt the toast.", "She forgot the eggs.", "The toast was raw."], sum: "Mia was watching TV, so she burnt the toast.", sumVi: "Mia đang xem TV nên làm cháy bánh mì." },
            { who: "Grandpa", image: img("salty"), en: "I made vegetable soup. I put in a spoon of salt, and then another, and another. Nobody could eat it!",
              vi: "Ông nấu súp rau. Ông cho một thìa muối, rồi thêm thìa nữa, thêm thìa nữa. Không ai ăn được!", mistake: "He put in too much salt.", mistakeVi: "Ông cho quá nhiều muối.",
              options: ["He put in too much salt.", "He forgot the water.", "He burnt the soup."], sum: "Grandpa put in too much salt, so nobody could eat the soup.", sumVi: "Ông cho quá nhiều muối nên không ai ăn được súp." },
            { who: "Leo", image: img("raw"), en: "I was hungry, so I cooked the pasta for only two minutes. It was still hard and raw!",
              vi: "Mình đói quá nên chỉ nấu mì có hai phút. Mì vẫn cứng và sống!", mistake: "He didn’t cook it long enough.", mistakeVi: "Bạn ấy nấu chưa đủ lâu.",
              options: ["He didn’t cook it long enough.", "He put it in the oven.", "He forgot the sauce."], sum: "Leo didn’t cook the pasta long enough, so it was raw.", sumVi: "Leo nấu mì chưa đủ lâu nên mì còn sống." },
          ],
        },
        grammar: { title: "Talking about food", titleVi: "Nói về đồ ăn", steps: [
          { step: "Step 1 · Usually · Thường", title: "Meals", titleVi: "Bữa ăn", formula: "What + do + you + usually + have + for + meal?",
            arrows: [["breakfast", "What do you usually have for breakfast?", "Hỏi bữa ăn → have for + tên bữa."], ["I have eggs.", "I usually have eggs and toast.", "Trả lời → I usually have + món."]],
            en: "Ask what someone usually eats for a meal.", vi: "Hỏi bạn thường ăn gì trong một bữa.", image: img("snack"),
            examples: [["What do you usually have for breakfast?", "Bạn thường ăn gì vào bữa sáng?"], ["I usually have eggs and toast.", "Mình thường ăn trứng và bánh mì nướng."]] },
          { step: "Step 2 · How often · Bao lâu một lần", title: "Habits", titleVi: "Thói quen", formula: "How often + do + you + verb? → once / twice + a day",
            arrows: [["Do you eat snacks?", "How often do you eat snacks?", "Hỏi mức độ thường xuyên → How often …?"], ["two times", "twice", "Hai lần → twice; một lần → once."]],
            en: "Ask How often …? Answer once a day, twice a week or never.", vi: "Hỏi How often …? Trả lời once a day, twice a week hoặc never.", image: img("fruit-salad"),
            examples: [["How often do you eat snacks?", "Bạn ăn vặt bao lâu một lần?"], ["Twice a day.", "Hai lần một ngày."]] },
          { step: "Step 3 · So · Nên", title: "Say what happened", titleVi: "Kể lại chuyện", formula: "mistake + , so + result",
            arrows: [["He forgot the sugar. The cake tasted horrible.", "He forgot the sugar, so the cake tasted horrible.", "Nối nguyên nhân và kết quả → , so."], ["forget", "forgot", "Kể chuyện đã qua → động từ quá khứ."]],
            en: "Use so to join the mistake and what happened.", vi: "Dùng so để nối lỗi sai với kết quả.", image: img("mistake-cake"),
            examples: [["Ben forgot the sugar, so the cake tasted horrible.", "Ben quên cho đường nên bánh rất dở."]] },
        ], slides: [
          { step: 1, image: img("snack"), top: "Meals", build: [["[ask:What]", "cái gì"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[plain:usually]", "thường"], ["[key:have]", "ăn"], ["[plain:for breakfast]?", "vào bữa sáng"]], vi: "Bạn thường ăn gì vào bữa sáng?" },
          { step: 2, image: img("fruit-salad"), top: "How often?", build: [["[ask:How often]", "bao lâu một lần"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:eat]", "ăn"], ["[plain:fruit]?", "trái cây"]], vi: "Bạn ăn trái cây bao lâu một lần?" },
          { step: 2, pair: ["two times", "twice"], vi: "hai lần = twice; một lần = once", say: "two times. twice." },
          { step: 3, image: img("mistake-cake"), top: "What happened?", line: "[who:Ben] [key:forgot] [plain:the sugar],", build: [["[be:so]", "nên"], ["[plain:the cake tasted horrible].", "bánh rất dở"]], vi: "Ben quên cho đường nên bánh rất dở." },
          { step: 3, bad: "She burn the toast, so she made more.", line: "[who:She] [key:burnt] [plain:the toast], [be:so] [plain:she made more].", vi: "Kể chuyện đã qua → burnt." },
          { step: 3, image: img("raw"), ask: { q: "[ask:Why] [be:was] [who:Leo’s pasta] [key:hard]?", a: "[who:He] [key:didn’t cook] [plain:it long enough]." }, vi: "Sao mì của Leo bị cứng?", aVi: "Bạn ấy nấu chưa đủ lâu." },
        ] },
        oops: { wrong: "How often you eat snacks?", right: "How often do you eat snacks?", tip: "Put do after How often.", tipVi: "Có do sau How often." },
      },

      /* ---------- Lesson 7: Pizza problems (writing) ---------- */
      {
        id: "7", title: "Pizza problems", titleVi: "Rắc rối với bánh pizza", page: 84, cols: 3,
        sub: "Read a cooking story, then finish your own with a reaction or a reflection.", subVi: "Đọc một câu chuyện nấu ăn, rồi viết kết bài của em bằng cảm xúc hoặc suy nghĩ.",
        stop: img("pizza-smoke"),
        words: [
          W("dough", "bột nhào", "dough", "Make the dough with flour and water.", "Làm bột nhào bằng bột mì và nước."),
          W("tomato sauce", "sốt cà chua", "tomato-sauce", "Put tomato sauce on the dough.", "Phết sốt cà chua lên bột."),
          W("toppings", "phần topping phủ lên", "toppings", "My favorite toppings are cheese and mushrooms.", "Topping mình thích nhất là phô mai và nấm."),
          W("slice", "miếng, lát", "slice", "Can I have a slice of pizza?", "Cho mình một miếng pizza nhé?"),
          W("smoke alarm", "chuông báo khói", "smoke-alarm", "The smoke alarm went off!", "Chuông báo khói kêu inh ỏi!", { zoom: [50, 40, 1.8] }),
          W("timer", "đồng hồ hẹn giờ", "timer", "Set the timer for fifteen minutes.", "Hẹn giờ mười lăm phút."),
        ],
        writing: {
          title: "Pizza problems", titleVi: "Rắc rối với bánh pizza",
          source: "Our own personal account for the writing lesson (the Student Book text could not be read here).",
          sourceVi: "Bài kể chuyện do chúng mình tự viết cho bài viết.",
          paras: [
            { image: img("pizza-making"), en: "Last Saturday I made a pizza for my family. First, I made the dough. Then I put on tomato sauce, cheese and mushrooms.", vi: "Thứ Bảy tuần trước mình làm pizza cho cả nhà. Đầu tiên mình làm bột. Sau đó mình phết sốt cà chua, rắc phô mai và nấm." },
            { image: img("pizza-smoke"), en: "After that, I put it in the oven, but I forgot to set the timer. Finally, the smoke alarm went off! The pizza was black.", vi: "Sau đó mình cho bánh vào lò nhưng quên hẹn giờ. Cuối cùng chuông báo khói kêu! Bánh cháy đen." },
            { image: img("pizza-family"), en: "Everybody laughed, and we ate sandwiches.", vi: "Cả nhà phá lên cười, và chúng mình ăn bánh mì kẹp." },
          ],
          reactions: [["I felt so embarrassed!", "Mình thấy xấu hổ quá!"], ["What a disaster!", "Đúng là thảm họa!"], ["It was really funny.", "Chuyện đó thật buồn cười."]],
          reflections: [["Next time I’ll set the timer.", "Lần sau mình sẽ hẹn giờ."], ["Next time I’ll stay in the kitchen.", "Lần sau mình sẽ ở lại trong bếp."], ["Next time I’ll ask Dad to help.", "Lần sau mình sẽ nhờ bố giúp."]],
        },
        grammar: { title: "Writing a story", titleVi: "Viết một câu chuyện", steps: [
          { step: "Step 1 · Steps · Các bước", title: "Put the steps in order", titleVi: "Sắp xếp các bước", formula: "First, + step 1 → Then, + step 2 → Finally, + the end",
            arrows: [["I made the dough.", "First, I made the dough.", "Bước đầu tiên → First,"], ["I put it in the oven.", "After that, I put it in the oven.", "Bước sau → Then, / After that,"], ["The alarm went off.", "Finally, the alarm went off.", "Bước cuối → Finally,"]],
            en: "Sequence words tell the reader the order.", vi: "Từ chỉ trình tự cho người đọc biết thứ tự.", image: img("pizza-making"),
            examples: [["First, I made the dough.", "Đầu tiên, mình làm bột."], ["Finally, the smoke alarm went off!", "Cuối cùng, chuông báo khói kêu!"]] },
          { step: "Step 2 · Reaction · Cảm xúc", title: "Say how you felt", titleVi: "Nói cảm xúc", formula: "I felt + adjective!\nWhat a + noun!",
            arrows: [["embarrassed", "I felt so embarrassed!", "Cảm xúc → I felt + tính từ."], ["a disaster", "What a disaster!", "Cảm thán → What a + danh từ!"]],
            en: "A reaction says how you felt.", vi: "Câu cảm xúc nói em đã thấy thế nào.", image: img("pizza-smoke"),
            examples: [["I felt so embarrassed!", "Mình thấy xấu hổ quá!"], ["What a mess!", "Bừa bộn quá!"]] },
          { step: "Step 3 · Reflection · Suy nghĩ", title: "Say what you learned", titleVi: "Nói điều rút ra", formula: "Next time + I’ll + verb",
            arrows: [["I will set the timer.", "Next time I’ll set the timer.", "Lần sau sẽ làm khác → Next time I’ll + động từ."], ["I will", "I’ll", "I will viết tắt là I’ll."]],
            en: "A reflection says what you will do next time.", vi: "Câu suy nghĩ nói lần sau em sẽ làm gì.", image: img("timer"),
            examples: [["Next time I’ll set the timer.", "Lần sau mình sẽ hẹn giờ."]] },
        ], slides: [
          { step: 1, image: img("pizza-making"), top: "In order", build: [["[ask:First,]", "đầu tiên"], ["[who:I]", "mình"], ["[key:made]", "làm"], ["[plain:the dough].", "bột"]], vi: "Đầu tiên, mình làm bột." },
          { step: 1, image: img("pizza-smoke"), top: "The end", build: [["[ask:Finally,]", "cuối cùng"], ["[who:the smoke alarm]", "chuông báo khói"], ["[key:went off]!", "kêu"]], vi: "Cuối cùng, chuông báo khói kêu!" },
          { step: 2, image: img("pizza-smoke"), top: "Feelings", line: "[who:I] [key:felt] [plain:embarrassed]!", line2: "[ask:What a] [plain:disaster]!", vi: "Mình thấy xấu hổ quá! Đúng là thảm họa!" },
          { step: 3, image: img("timer"), top: "Next time", build: [["[ask:Next time]", "lần sau"], ["[who:I|be:’ll]", "mình sẽ"], ["[key:set]", "hẹn"], ["[plain:the timer].", "giờ"]], vi: "Lần sau mình sẽ hẹn giờ." },
          { step: 3, bad: "Next time I set the timer.", line: "[ask:Next time] [who:I|be:’ll] [key:set] [plain:the timer].", vi: "Lần sau → I’ll + động từ." },
          { step: 3, image: img("pizza-family"), ask: { q: "[plain:Next time I’ll stay in the kitchen.] [ask:Reaction or reflection]?", a: "[plain:A reflection]." }, vi: "Cảm xúc hay suy nghĩ?", aVi: "Câu suy nghĩ (nói lần sau sẽ làm gì)." },
        ] },
        oops: { wrong: "Next time I will to set the timer.", right: "Next time I’ll set the timer.", tip: "After will, the verb has no to.", tipVi: "Sau will, động từ không có to." },
      },

      /* ---------- Lesson 8: review and song ---------- */
      {
        id: "8", title: "Start eating healthily", titleVi: "Bắt đầu ăn uống lành mạnh", page: 85, cols: 3,
        sub: "Check the unit’s food words and if sentences, and sing the song.", subVi: "Ôn từ về đồ ăn và câu if của cả bài, rồi hát bài hát.",
        stop: img("fruit-snack"),
        words: [
          W("drink water", "uống nước", "drink-water", "If you drink water, you’ll feel great.", "Nếu uống nước, em sẽ thấy khỏe khoắn."),
          W("eat breakfast", "ăn sáng", "breakfast", "If you eat breakfast, you’ll have energy.", "Nếu ăn sáng, em sẽ có năng lượng."),
          W("cut down on sugar", "giảm ăn đường", "less-sugar", "If we cut down on sugar, our teeth will stay healthy.", "Nếu giảm đường, răng chúng ta sẽ khỏe."),
          W("cook at home", "nấu ăn ở nhà", "cook-home", "Let’s cook at home this weekend.", "Cuối tuần này mình nấu ăn ở nhà nhé."),
          W("choose fruit snacks", "chọn trái cây làm đồ ăn nhẹ", "fruit-snack", "I choose fruit snacks after school.", "Sau giờ học mình chọn ăn trái cây."),
          W("walk to school", "đi bộ đến trường", "exercise-8", "I’m going to start walking to school.", "Mình sẽ bắt đầu đi bộ đến trường."),
        ],
        song: { title: "Start eating healthily", titleVi: "Bắt đầu ăn uống lành mạnh", page: 85,
          note: "Play the song with the class audio and the Student Book. Tap each habit when you hear it, then sing along.",
          noteVi: "Mở bài hát bằng file nghe của lớp và Sách học sinh. Chạm vào mỗi thói quen khi nghe thấy, rồi hát theo.",
          listenFor: ["start", "eat", "healthily"] },
        grammar: { title: "The whole unit", titleVi: "Cả bài", steps: [
          { step: "Step 1 · If … will · Điều kiện", title: "Say what will happen", titleVi: "Nói điều sẽ xảy ra", formula: "If + present, + will + verb",
            arrows: [["You drink water.", "If you drink water, you’ll feel great.", "Điều kiện → hiện tại; kết quả → will."], ["If you will drink", "If you drink", "Vế if không có will."]],
            en: "If + simple present, then will + verb.", vi: "If + hiện tại đơn, rồi will + động từ.", image: img("drink-water"),
            examples: [["If you drink water, you’ll feel great.", "Nếu uống nước, em sẽ thấy khỏe khoắn."]] },
          { step: "Step 2 · Will you…? · Có… không?", title: "Ask a friend", titleVi: "Hỏi bạn", formula: "Will + you + verb + if …? → Yes, I will. / No, I won’t.",
            arrows: [["You will cook.", "Will you cook at home?", "Hỏi có/không → Will lên đầu."], ["No, I will not.", "No, I won’t.", "will not → won’t."]],
            en: "Ask with Will you …? and answer short.", vi: "Hỏi Will you …? và trả lời ngắn.", image: img("cook-home"),
            examples: [["Will you cook at home if it rains?", "Em sẽ nấu ở nhà nếu trời mưa chứ?"], ["Yes, I will.", "Có, em sẽ nấu."]] },
          { step: "Step 3 · Start + -ing · Bắt đầu", title: "A new habit", titleVi: "Thói quen mới", formula: "start + verb-ing",
            arrows: [["eat", "start eating", "Bắt đầu làm → start + động từ thêm -ing."], ["walk", "start walking", "walk → walking."]],
            en: "Start + verb-ing means begin a new habit.", vi: "Start + động từ -ing nghĩa là bắt đầu một thói quen mới.", image: img("fruit-snack"),
            examples: [["Let’s start eating healthily!", "Mình bắt đầu ăn uống lành mạnh nào!"], ["I’m going to start walking to school.", "Mình sẽ bắt đầu đi bộ đến trường."]] },
        ], slides: [
          { step: 1, image: img("drink-water"), top: "Water", build: [["[ask:If]", "nếu"], ["[who:you]", "em"], ["[key:drink]", "uống"], ["[plain:water],", "nước"], ["[who:you|be:’ll]", "em sẽ"], ["[plain:feel great].", "thấy khỏe khoắn"]], vi: "Nếu uống nước, em sẽ thấy khỏe khoắn." },
          { step: 2, image: img("cook-home"), top: "Ask", line: "[be:Will] [who:you] [key:cook] [plain:at home]?", line2: "[plain:Yes,] [who:I] [be:will].", vi: "Em sẽ nấu ở nhà chứ? Có, em sẽ nấu." },
          { step: 3, image: img("fruit-snack"), top: "A new habit", build: [["[who:Let’s]", "mình cùng"], ["[key:start]", "bắt đầu"], ["[be:eating]", "ăn"], ["[plain:healthily]!", "lành mạnh"]], vi: "Mình bắt đầu ăn uống lành mạnh nào!" },
          { step: 3, pair: ["walk", "start walking"], mark: "→", vi: "start + động từ -ing", say: "walk. start walking." },
          { step: 3, bad: "Let’s start eat healthily.", line: "[who:Let’s] [key:start] [be:eating] [plain:healthily].", vi: "Sau start → động từ -ing." },
          { step: 3, image: img("less-sugar"), ask: { q: "[ask:If] [who:we] [key:cut down] [plain:on sugar], …", a: "[plain:our teeth] [be:will] [plain:stay healthy]." }, vi: "Nếu chúng ta giảm đường, …", aVi: "răng chúng ta sẽ khỏe." },
        ] },
        oops: { wrong: "Let’s start eat healthily.", right: "Let’s start eating healthily.", tip: "After start, add -ing to the verb.", tipVi: "Sau start, động từ thêm -ing." },
      },
    ],

    final: {
      intro: "Jim’s hospital tray is empty. Answer a question to put one healthy food on it, and fill the tray before the nurse comes back.",
      introVi: "Khay ăn của Jim ở bệnh viện đang trống. Trả lời đúng để đặt một món lành mạnh lên khay, và lấp đầy khay trước khi cô y tá quay lại.",
      stop: img("tray-full"),
      summary: [
        { lesson: "Food for Jim", lessonVi: "Đồ ăn cho Jim", cue: "Why don’t we make something homemade?", cueVi: "Sao mình không tự làm món gì ở nhà nhỉ?", reply: "Good idea! Let’s make a fruit salad.", replyVi: "Ý hay đó! Mình làm salad trái cây đi.", key: "Let’s + verb · Why don’t we + verb?", keyVi: "Let’s + động từ · Why don’t we + động từ? (rủ, gợi ý)" },
        { lesson: "What’s in our food?", lessonVi: "Trong đồ ăn có gì?", cue: "What are milk and cheese?", cueVi: "Sữa và phô mai là gì?", reply: "They’re dairy products.", replyVi: "Chúng là sản phẩm từ sữa.", key: "get up · get on · get off · get along with", keyVi: "thức dậy · lên xe · xuống xe · hòa thuận với" },
        { lesson: "If you eat it…", lessonVi: "Nếu em ăn nó…", cue: "If you eat lots of candy, …", cueVi: "Nếu em ăn nhiều kẹo, …", reply: "you’ll get a toothache.", replyVi: "em sẽ bị đau răng.", key: "If + present, + will + verb", keyVi: "If + hiện tại đơn, will + động từ" },
        { lesson: "What will you do if…?", lessonVi: "Em sẽ làm gì nếu…?", cue: "What will you do if it rains?", cueVi: "Em sẽ làm gì nếu trời mưa?", reply: "If it rains, I’ll stay at home.", replyVi: "Nếu trời mưa, em sẽ ở nhà.", key: "Will you …? · Yes, I will. / No, I won’t.", keyVi: "Câu hỏi: Will lên đầu; trả lời ngắn will / won’t" },
        { lesson: "The healthy eating pyramid", lessonVi: "Tháp dinh dưỡng", cue: "What’s at the bottom of the pyramid?", cueVi: "Dưới đáy tháp là gì?", reply: "Vegetables and fruit. Eat lots of them!", replyVi: "Rau và trái cây. Hãy ăn thật nhiều!", key: "lots of · some · a little · a few", keyVi: "rất nhiều · một ít · một chút (không đếm được) · vài (đếm được)" },
        { lesson: "Kitchen disasters", lessonVi: "Thảm họa nhà bếp", cue: "How often do you eat snacks?", cueVi: "Bạn ăn vặt bao lâu một lần?", reply: "Twice a day.", replyVi: "Hai lần một ngày.", key: "mistake, so result", keyVi: "lỗi sai, so + kết quả" },
        { lesson: "Pizza problems", lessonVi: "Rắc rối với bánh pizza", cue: "How did you feel?", cueVi: "Em đã thấy thế nào?", reply: "I felt so embarrassed! Next time I’ll set the timer.", replyVi: "Mình thấy xấu hổ quá! Lần sau mình sẽ hẹn giờ.", key: "First, Then, Finally · Next time I’ll …", keyVi: "từ chỉ trình tự · Lần sau mình sẽ …" },
        { lesson: "Start eating healthily", lessonVi: "Bắt đầu ăn uống lành mạnh", cue: "What new habit will you start?", cueVi: "Em sẽ bắt đầu thói quen mới nào?", reply: "I’m going to start walking to school.", replyVi: "Mình sẽ bắt đầu đi bộ đến trường.", key: "start + verb-ing", keyVi: "start + động từ -ing" },
      ],
    },
    collect: {
      lock: "tray",
      items: [
        { word: "fruit salad", vi: "salad trái cây", image: img("fruit-salad") },
        { word: "dairy products", vi: "sản phẩm từ sữa", image: img("dairy-products") },
        { word: "homemade bread", vi: "bánh mì tự làm", image: img("homemade") },
        { word: "health food", vi: "thực phẩm tốt cho sức khỏe", image: img("health-food") },
        { word: "vegetables", vi: "rau củ", image: img("vegetables") },
        { word: "grains", vi: "ngũ cốc", image: img("grains") },
        { word: "protein", vi: "chất đạm", image: img("protein") },
        { word: "water", vi: "nước", image: img("water") },
        { word: "a healthy snack", vi: "đồ ăn nhẹ lành mạnh", image: img("snack") },
        { word: "a smoothie", vi: "sinh tố", image: img("smoothie") },
        { word: "breakfast", vi: "bữa sáng", image: img("breakfast") },
        { word: "a get-well card", vi: "thiệp chúc mau khỏe", image: img("get-well-card") },
      ],
      board: "{n} of {total} healthy things on Jim’s tray", boardVi: "Đã đặt {n}/{total} món lành mạnh lên khay của Jim",
      got: "On the tray: {word}!", gotVi: "Đã lên khay: {vi}!",
      all: "Jim’s tray is full! He says thank you, and he’ll get better soon.", allVi: "Khay của Jim đầy rồi! Bạn ấy cảm ơn và sẽ mau khỏe.",
      some: "Keep going: Jim’s tray still has empty spaces.", someVi: "Tiếp tục nào: khay của Jim vẫn còn chỗ trống.",
      again: "Fill the tray again", againVi: "Xếp lại khay từ đầu",
      how: "Answer the question. A right answer puts the next food on Jim’s tray.",
      finish: "A healthy tray for a happy Jim!", cheerAll: "Super cook!", cheerSome: "Nice cooking!",
    },

    questions: Q.map((q, i) => ({ id: `q${String(i + 1).padStart(2, "0")}`, ...q })),
  };
})();
