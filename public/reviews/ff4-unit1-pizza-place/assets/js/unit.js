/* The Pizza Place: Family and Friends 4 (Cali Book 4), Unit 1 “The food here is great!” (Student Book pages 8–13).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/pizzeria.js.
   Words, grammar points, the song title, the phonics words, the reading topic and the speaking questions follow the
   book's six lessons. The story, the phonics rhyme, the reading, the listening and the song practice are our own short
   versions for this review: the book's own texts and song words are not copied.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one dish on the menu: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#0e1604", accent1: "#ffd84a", accent2: "#b5302a", accent3: "#f5a05a", accent4: "#8a4b1c", basil: "#3f8a3a", paper: "#fdf4e3", ink: "#1d1410" };

  const OURS = "Our own short version for this review. The book has its own text.";
  const OURS_VI = "Bài do giáo viên soạn lại để ôn tập, không phải nguyên văn trong sách.";

  const story = {
    title: "The restaurant", titleVi: "Nhà hàng", right: ["Server", "Dad"], source: OURS, sourceVi: OURS_VI,
    panels: [
      { image: img("story-1"), alt: "Max, Holly and Dad walk to their favorite restaurant; it has a new red sign today", lines: [
        ["Max", "We always come to this restaurant. The food here is great!", "Nhà mình luôn đến nhà hàng này. Đồ ăn ở đây tuyệt lắm!"],
        ["Holly", "Look, Max! The servers are wearing green today.", "Nhìn kìa Max! Hôm nay các anh chị phục vụ mặc đồ xanh lá."]] },
      { image: img("story-2"), alt: "Holly points at a server in a green uniform; Max looks at a new menu", lines: [
        ["Holly", "They usually wear blue uniforms.", "Họ thường mặc đồng phục màu xanh dương."],
        ["Max", "And the menu is different, too!", "Thực đơn cũng khác nữa!"]] },
      { image: img("story-3"), alt: "Dad orders from a smiling server with a notepad", lines: [
        ["Dad", "Can I have a bowl of soup and some salad, please?", "Cho tôi một bát súp và một ít salad nhé."],
        ["Server", "Sorry, we don’t have any soup. But we have lots of pizzas!", "Xin lỗi, chúng tôi không có súp. Nhưng có rất nhiều pizza!"]] },
      { image: img("story-4"), alt: "Holly looks surprised; the server laughs and opens her arms", lines: [
        ["Holly", "That’s strange! You usually have soup.", "Lạ thật! Ở đây thường có súp mà."],
        ["Server", "Usually? But you’re our first customers!", "Thường có ư? Nhưng các bạn là những khách hàng đầu tiên của chúng tôi mà!"]] },
      { image: img("story-5"), alt: "The family eats pizza under the new sign of the Pizza Place", lines: [
        ["Max", "Isn’t this Ken’s Café?", "Đây không phải quán Ken’s Café à?"],
        ["Server", "No, it’s The Pizza Place. It’s new today!", "Không, đây là The Pizza Place. Hôm nay mới khai trương!"],
        ["Dad", "So that’s why it’s different! Let’s try it.", "Thì ra vì vậy mà khác! Mình ăn thử nhé."]] },
    ],
  };

  /* Lesson 2 builder: who, and usually or today */
  const habits = [
    { who: "The servers", he: "They", be: "are", viWho: "Các anh chị phục vụ",
      usual: "[who:They] [ask:usually] [key:wear] [plain:blue uniforms].", usualVi: "Họ thường mặc đồng phục màu xanh dương.", usualImg: img("wear-uniform"),
      now: "[who:They|be:’re] [key:wearing] [plain:green uniforms] [ask:today].", nowVi: "Hôm nay họ đang mặc đồng phục màu xanh lá.", nowImg: img("story-2") },
    { who: "Dad", he: "He", be: "is", viWho: "Bố",
      usual: "[who:He] [ask:usually] [key:has] [plain:soup].", usualVi: "Bố thường ăn súp.", usualImg: img("have-soup"),
      now: "[who:He|be:’s] [key:eating] [plain:pizza] [ask:today].", nowVi: "Hôm nay bố đang ăn pizza.", nowImg: img("eat-pizza") },
    { who: "Holly", he: "She", be: "is", viWho: "Holly",
      usual: "[who:She] [ask:usually] [key:sits] [plain:by the window].", usualVi: "Holly thường ngồi cạnh cửa sổ.", usualImg: img("sit-window"),
      now: "[who:She|be:’s] [key:sitting] [plain:by the door] [ask:today].", nowVi: "Hôm nay Holly đang ngồi cạnh cửa ra vào.", nowImg: img("sit-door") },
  ];
  const habitRows = [];
  habits.forEach((h, i) => {
    habitRows.push({ pick: [i, 0], q: h.usual, qVi: h.usualVi, image: h.usualImg, tag: "usually" });
    habitRows.push({ pick: [i, 1], q: h.now, qVi: h.nowVi, image: h.nowImg, tag: "today" });
  });

  /* Lesson 3: the book's speaking game, "Think of a girl" (the girls' food is our own) */
  const girls = [
    { name: "Karen", image: img("girl-karen"), usual: "sometimes", now: "now", has: "has a plate of salad", having: "having a bowl of soup",
      vi: "Karen thỉnh thoảng ăn một đĩa salad. Bây giờ bạn ấy đang ăn một bát súp." },
    { name: "Amy", image: img("girl-amy"), usual: "usually", now: "right now", has: "has noodles", having: "eating a sandwich",
      vi: "Amy thường ăn mì. Ngay bây giờ bạn ấy đang ăn bánh mì kẹp." },
    { name: "Kai", image: img("girl-kai"), usual: "sometimes", now: "today", has: "has an egg", having: "having pancakes",
      vi: "Kai thỉnh thoảng ăn một quả trứng. Hôm nay bạn ấy đang ăn bánh kếp." },
    { name: "Sarah", image: img("girl-sarah"), usual: "always", now: "today", has: "has a glass of milk", having: "drinking orange juice",
      vi: "Sarah luôn uống một cốc sữa. Hôm nay bạn ấy đang uống nước cam." },
  ].map((g) => ({ ...g, en: `She ${g.usual} ${g.has}. She’s ${g.having} ${g.now}.` }));

  const song = {
    title: "At my friend’s house", titleVi: "Ở nhà bạn mình", page: 10, track: "06",
    note: "Sing the song with the book’s audio. Tap a word card each time you hear it.", noteVi: "Hát theo bài trong sách. Nghe thấy từ nào thì chạm vào thẻ từ đó.",
    listenFor: ["rarely", "usually", "right now", "today", "love"],
    /* after singing: our own sentences, in the song's pattern (not the song's words) */
    pairs: [
      ["I rarely eat carrots.", "But I’m eating them right now.", "Mình hiếm khi ăn cà rốt.", "Nhưng ngay bây giờ mình đang ăn."],
      ["I usually drink water.", "But I’m drinking juice today.", "Mình thường uống nước lọc.", "Nhưng hôm nay mình đang uống nước ép."],
      ["I never eat fish.", "But I’m eating it at the moment.", "Mình không bao giờ ăn cá.", "Nhưng lúc này mình đang ăn."],
    ],
  };

  /* Lesson 4: our own little rhyme with the long a and long e words */
  const rhyme = {
    title: "On the train", titleVi: "Trên tàu hỏa", source: OURS, sourceVi: OURS_VI,
    lines: [
      ["I’m on a train. I can see the rain.", "Mình đang ở trên tàu. Mình thấy trời mưa."],
      ["There’s a cake on a tray. Let’s play!", "Có cái bánh trên khay. Cùng chơi nào!"],
      ["I can see a tree with green leaves,", "Mình thấy một cái cây lá xanh,"],
      ["and the blue sea. But where’s my key?", "và biển xanh. Nhưng chìa khóa của mình đâu rồi?"],
    ],
  };

  /* Lesson 5: a magazine page about breakfast around the world (our own text; the children and their food follow the book) */
  const reading = {
    title: "What do you like for breakfast?", titleVi: "Bạn thích ăn gì vào bữa sáng?", source: OURS, sourceVi: OURS_VI,
    parts: [
      { who: "Abd Allah", from: "Egypt", letter: "E", fromVi: "Ai Cập", image: img("kid-abd-allah"),
        en: "Hi! I’m Abd Allah and I’m from Egypt. I usually have fuul for breakfast. Fuul is beans, and it’s great with olive oil and flat bread. Sometimes I have an egg, too.",
        vi: "Chào! Mình là Abd Allah, mình đến từ Ai Cập. Bữa sáng mình thường ăn fuul. Fuul là món đậu, ăn với dầu ô liu và bánh mì dẹt thì ngon lắm. Thỉnh thoảng mình ăn thêm một quả trứng." },
      { who: "Pete", from: "the U.S.A.", letter: "U", fromVi: "Mỹ", image: img("kid-pete"),
        en: "My name’s Pete and I’m from the U.S.A. I usually have a bowl of cereal with milk, and then toast with butter. I don’t eat a big breakfast because I have lunch early at school.",
        vi: "Mình tên là Pete, mình đến từ Mỹ. Mình thường ăn một bát ngũ cốc với sữa, rồi bánh mì nướng phết bơ. Mình không ăn sáng nhiều vì ở trường mình ăn trưa sớm." },
      { who: "Huong", from: "Vietnam", letter: "V", fromVi: "Việt Nam", image: img("kid-huong"),
        en: "Hi, I’m Huong and I’m from Vietnam. I usually have noodle soup. My grandma makes it every morning. Sometimes I have xoi: sticky rice with beans in a coconut leaf. Yummy!",
        vi: "Chào các bạn, mình là Hương, mình đến từ Việt Nam. Mình thường ăn phở hoặc bún. Sáng nào bà cũng nấu cho mình. Thỉnh thoảng mình ăn xôi: gạo nếp với đậu gói trong lá dừa. Ngon lắm!" },
      { who: "Mariana", from: "Mexico", letter: "M", fromVi: "Mê-hi-cô", image: img("kid-mariana"),
        en: "I’m Mariana and I’m from Mexico. My favorite breakfast is huevos rancheros: eggs with a tomato and chili sauce on a corn pancake. I always eat a big breakfast because we don’t have lunch at school.",
        vi: "Mình là Mariana, mình đến từ Mê-hi-cô. Bữa sáng mình thích nhất là huevos rancheros: trứng với sốt cà chua và ớt, đặt trên một chiếc bánh kếp ngô. Mình luôn ăn sáng thật no vì ở trường không có bữa trưa." },
    ],
    /* write M, U, V or E: which child is it about? (our own sentences, the book's exercise in other words) */
    who: [
      { line: "People eat soup for breakfast here.", vi: "Ở đây người ta ăn súp vào bữa sáng.", answer: "V", proof: "I usually have noodle soup" },
      { line: "Breakfast is cereal with milk.", vi: "Bữa sáng là ngũ cốc với sữa.", answer: "U", proof: "a bowl of cereal with milk" },
      { line: "Breakfast is eggs on a corn pancake.", vi: "Bữa sáng là trứng trên bánh kếp ngô.", answer: "M", proof: "eggs with a tomato and chili sauce on a corn pancake" },
      { line: "People eat beans with bread.", vi: "Người ta ăn đậu với bánh mì.", answer: "E", proof: "Fuul is beans" },
      { line: "This child eats a big breakfast.", vi: "Bạn này ăn sáng rất no.", answer: "M", proof: "I always eat a big breakfast" },
      { line: "Some people have rice with beans.", vi: "Có người ăn cơm nếp với đậu.", answer: "V", proof: "sticky rice with beans" },
    ],
    letters: [["M", "Mexico"], ["U", "the U.S.A."], ["V", "Vietnam"], ["E", "Egypt"]],
  };

  /* Lesson 6: three children talk about their meals (our own recording script; the answers follow the book's exercise) */
  const listening = {
    title: "Our meals", titleVi: "Bữa ăn của chúng mình", source: OURS, sourceVi: OURS_VI,
    talks: [
      { pic: "c", speaker: "Ben", en: "I have lunch at school with my friends. I usually have a sandwich and an apple.", vi: "Mình ăn trưa ở trường với các bạn. Mình thường ăn bánh mì kẹp và một quả táo.", choices: ["dinner", "lunch"], answer: "lunch" },
      { pic: "b", speaker: "Leo", en: "On Saturdays, my dad cooks pancakes for breakfast. I love Saturdays!", vi: "Vào thứ Bảy, bố mình làm bánh kếp cho bữa sáng. Mình thích thứ Bảy lắm!", choices: ["Saturdays", "Sundays"], answer: "Saturdays" },
      { pic: "a", speaker: "Lily", en: "My mom and I sometimes eat dinner at a restaurant. I always have chicken.", vi: "Mẹ và mình thỉnh thoảng ăn tối ở nhà hàng. Mình luôn ăn gà.", choices: ["chicken", "salad"], answer: "chicken" },
    ],
    pictures: [
      { id: "a", image: img("listen-a"), alt: "A girl and her mom eat chicken at a restaurant table in the evening" },
      { id: "b", image: img("listen-b"), alt: "A boy eats pancakes in the kitchen while his dad cooks" },
      { id: "c", image: img("listen-c"), alt: "Children eat lunch together at a long school table" },
    ],
    /* the book's speaking questions */
    speaking: [
      ["What do you usually eat for breakfast?", "Bạn thường ăn gì vào bữa sáng?", "I usually have a bowl of cereal.", "Mình thường ăn một bát ngũ cốc."],
      ["What is your favorite meal?", "Bữa ăn yêu thích của bạn là gì?", "My favorite meal is dinner.", "Bữa ăn mình thích nhất là bữa tối."],
      ["Do you go to restaurants with your family?", "Bạn có đi nhà hàng với gia đình không?", "Yes, I do. We sometimes go on Sundays.", "Có. Thỉnh thoảng nhà mình đi vào Chủ nhật."],
      ["Where do you eat your lunch?", "Bạn ăn trưa ở đâu?", "I eat my lunch at school.", "Mình ăn trưa ở trường."],
      ["What time do you eat dinner?", "Bạn ăn tối lúc mấy giờ?", "I eat dinner at seven o’clock.", "Mình ăn tối lúc bảy giờ."],
      ["What’s your favorite drink?", "Đồ uống yêu thích của bạn là gì?", "My favorite drink is milk.", "Đồ uống mình thích nhất là sữa."],
      ["Who cooks in your family?", "Ai nấu ăn trong nhà bạn?", "My mom and my grandma cook.", "Mẹ và bà mình nấu ăn."],
      ["What can you cook?", "Bạn nấu được món gì?", "I can cook eggs.", "Mình nấu được món trứng."],
    ],
  };

  /* clap and count: the book's eight words */
  const syllables = [["dinner", "din-ner", 2], ["sit", "sit", 1], ["server", "ser-ver", 2], ["coconut", "co-co-nut", 3],
    ["avocado", "a-vo-ca-do", 4], ["corn", "corn", 1], ["restaurant", "res-tau-rant", 3], ["tomato", "to-ma-to", 3]];

  const writing = {
    title: "My meals", titleVi: "Các bữa ăn của mình",
    note: "Choose words to build your paragraph. Then copy it into your notebook.", noteVi: "Chọn từ để ghép đoạn văn, rồi chép vào vở.",
    frames: [
      { before: "For breakfast, I usually have", after: ".", options: ["a bowl of cereal", "noodle soup", "toast"] },
      { before: "I always drink", after: ".", options: ["a glass of milk", "a bottle of water", "juice"] },
      { before: "I have lunch", after: ".", options: ["at school", "at home"] },
      { before: "We sometimes go to", after: ".", options: ["a restaurant", "Grandma’s house"] },
      { before: "Today I’m having", after: " for dinner.", options: ["chicken", "pizza", "fish"] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 8) ---------- */
    {
      id: "1", title: "The restaurant", titleVi: "Nhà hàng", sub: "Restaurant words, and a story about a new place", subVi: "Từ vựng về nhà hàng và câu chuyện về một quán mới",
      stop: img("story-1"), page: 8, cols: 3, table: "Table 1",
      words: [
        w("server", "người phục vụ", "server", "The server has a notepad.", "Người phục vụ cầm cuốn sổ ghi món.", { zoom: [50, 35, 2.2] }),
        w("uniform", "đồng phục", "uniform", "The servers wear green uniforms.", "Các anh chị phục vụ mặc đồng phục xanh lá.", { zoom: [50, 50, 2.2] }),
        w("menu", "thực đơn", "menu", "Can I see the menu, please?", "Cho tôi xem thực đơn nhé.", { zoom: [50, 45, 2.2] }),
        w("customer", "khách hàng", "customer", "We are the first customers!", "Chúng mình là những khách hàng đầu tiên!", { zoom: [45, 40, 2.2] }),
        w("bottle of water", "chai nước", "bottle-of-water", "Can I have a bottle of water, please?", "Cho tôi một chai nước nhé.", { zoom: [50, 40, 2.4] }),
        w("cup of coffee", "tách cà phê", "cup-of-coffee", "Dad has a cup of coffee.", "Bố uống một tách cà phê.", { zoom: [50, 50, 2.4] }),
        w("glass of milk", "cốc sữa", "glass-of-milk", "I drink a glass of milk every day.", "Mỗi ngày mình uống một cốc sữa.", { zoom: [50, 45, 2.4] }),
        w("bowl of soup", "bát súp", "bowl-of-soup", "Can I have a bowl of soup, please?", "Cho tôi một bát súp nhé.", { zoom: [50, 55, 2.4] }),
        w("plate of salad", "đĩa salad", "plate-of-salad", "Holly has a plate of salad.", "Holly ăn một đĩa salad.", { zoom: [50, 55, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Order · Gọi món", title: "Ask for food nicely", titleVi: "Gọi món lịch sự", formula: "Can I have + a bowl of soup + , please?",
          arrows: [["a bowl of soup", "Can I have a bowl of soup, please?", "Gọi món lịch sự: Can I have … , please?"],
            ["salad", "Can I have some salad, please?", "Không nói số lượng: dùng some."]],
          en: "Say please when you order.", vi: "Nói please khi gọi món.", image: img("story-3"),
          examples: [["Can I have a bowl of soup, please?", "Cho tôi một bát súp nhé."], ["Can I have a glass of milk, please?", "Cho tôi một cốc sữa nhé."]] },
        { step: "Step 2 · How much · Bao nhiêu", title: "a bowl of, a glass of …", titleVi: "một bát, một cốc …", formula: "a + bowl / glass / cup + of + food or drink",
          arrows: [["soup", "a bowl of soup", "Súp đựng trong bát: a bowl of."], ["milk", "a glass of milk", "Sữa trong cốc thủy tinh: a glass of."],
            ["coffee", "a cup of coffee", "Cà phê trong tách: a cup of."]],
          en: "Name the thing it comes in.", vi: "Gọi tên vật đựng món ăn, đồ uống.", images: [img("bowl-of-soup"), img("glass-of-milk"), img("cup-of-coffee")],
          examples: [["a bottle of water", "một chai nước"], ["a plate of salad", "một đĩa salad"]] },
        { step: "Step 3 · Great! · Tuyệt!", title: "Say the food is great", titleVi: "Khen món ăn", formula: "The food here + is + great!",
          arrows: [["The food is good.", "The food here is great!", "Khen nhiệt tình: great!"], ["We come here.", "We always come here.", "Việc lúc nào cũng làm: always."]],
          en: "Here means in this place.", vi: "here nghĩa là ở chỗ này.", image: img("story-1"),
          examples: [["We always come to this restaurant.", "Nhà mình luôn đến nhà hàng này."], ["The food here is great!", "Đồ ăn ở đây tuyệt lắm!"]] },
      ], slides: [
        { step: 1, image: img("story-3"), top: "Order", build: [["[be:Can]", "có thể"], ["[who:I]", "tôi"], ["[key:have]", "dùng, ăn"], ["[plain:a bowl of soup],", "một bát súp"], ["[ask:please]?", "nhé, làm ơn"]], vi: "Cho tôi một bát súp nhé." },
        { step: 1, image: img("plate-of-salad"), top: "Some", line: "[be:Can] [who:I] [key:have] [plain:some salad], [ask:please]?", vi: "Cho tôi một ít salad nhé." },
        { step: 2, image: img("bowl-of-soup"), top: "a bowl of", build: [["[plain:a]", "một"], ["[key:bowl]", "bát"], ["[plain:of soup]", "súp"]], vi: "một bát súp" },
        { step: 2, images: [img("glass-of-milk"), img("cup-of-coffee")], line: "[plain:a] [key:glass] [plain:of milk]", line2: "[plain:a] [key:cup] [plain:of coffee]", vi: "một cốc sữa · một tách cà phê" },
        { step: 2, image: img("bottle-of-water"), bad: "a bowl of water", line: "[plain:a] [key:bottle] [plain:of water]", vi: "Nước đựng trong chai: a bottle of water." },
        { step: 3, image: img("story-1"), top: "Great!", build: [["[who:The food]", "đồ ăn"], ["[plain:here]", "ở đây"], ["[be:is]", "thì"], ["[key:great]!", "tuyệt vời"]], vi: "Đồ ăn ở đây tuyệt lắm!" },
        { step: 1, image: img("glass-of-milk"), ask: { q: "[ask:What] [be:do] [who:you] [key:say]?", a: "[be:Can] [who:I] [key:have] [plain:a glass of milk], [ask:please]?" }, vi: "Em muốn gọi một cốc sữa. Em nói gì?", aVi: "Cho tôi một cốc sữa nhé." },
        { step: 2, image: img("cup-of-coffee"), ask: { q: "[plain:a] [key:___] [plain:of coffee]", a: "[plain:a] [key:cup] [plain:of coffee]" }, vi: "Cà phê đựng trong gì?", aVi: "một tách cà phê" },
      ] },
      story,
      oops: { wrong: "Can I have a soup, please?", right: "Can I have a bowl of soup, please?", tip: "Say how it comes: a bowl of soup.", tipVi: "Nói kèm vật đựng: a bowl of soup." },
    },

    /* ---------- Lesson 2 · Grammar 1 (page 9) ---------- */
    {
      id: "2", title: "Usually or today?", titleVi: "Thường ngày hay hôm nay?", sub: "What we do every time, and what we are doing now", subVi: "Việc ta thường làm và việc ta đang làm bây giờ",
      stop: img("wear-uniform"), page: 9, cols: 4, table: "Table 2",
      words: [
        w("wear a uniform", "mặc đồng phục", "wear-uniform", "They usually wear blue uniforms.", "Họ thường mặc đồng phục xanh dương.", { zoom: [50, 50, 2.2] }),
        w("have soup", "ăn súp", "have-soup", "We usually have soup.", "Nhà mình thường ăn súp.", { zoom: [50, 55, 2.2] }),
        w("eat pizza", "ăn pizza", "eat-pizza", "We’re eating pizza now.", "Bây giờ nhà mình đang ăn pizza.", { zoom: [50, 50, 2.2] }),
        w("drink water", "uống nước", "drink-water", "She’s drinking a glass of water now.", "Bây giờ bạn ấy đang uống một cốc nước.", { zoom: [50, 45, 2.2] }),
        w("sit by the window", "ngồi cạnh cửa sổ", "sit-window", "They usually sit by the window.", "Họ thường ngồi cạnh cửa sổ.", { zoom: [40, 45, 2.2] }),
        w("sit by the door", "ngồi cạnh cửa ra vào", "sit-door", "The family is sitting by the door today.", "Hôm nay gia đình đang ngồi cạnh cửa ra vào.", { zoom: [55, 45, 2.2] }),
        w("share cookies", "chia bánh quy", "share-cookies", "Alex sometimes shares her cookies.", "Thỉnh thoảng Alex chia bánh quy của bạn ấy.", { zoom: [50, 55, 2.2] }),
        w("play with friends", "chơi với bạn", "play-friends", "At recess, I usually play with my friends.", "Giờ ra chơi, mình thường chơi với các bạn.", { zoom: [50, 45, 2.2] }),
      ],
      grammar: { title: "Simple present and present progressive", titleVi: "Hiện tại đơn và hiện tại tiếp diễn", steps: [
        { step: "Step 1 · Every time · Thường ngày", title: "What we usually do", titleVi: "Việc ta thường làm", formula: "They + usually + verb\nHe / She + usually + verb + s",
          arrows: [["They wear blue.", "They usually wear blue uniforms.", "Việc lặp đi lặp lại: dùng hiện tại đơn."],
            ["he have", "he has", "He / She: have đổi thành has."], ["she sit", "she sits", "He / She: động từ thêm s."]],
          en: "Use the simple present for things you do again and again.", vi: "Dùng hiện tại đơn cho việc làm nhiều lần, thường xuyên.", image: img("wear-uniform"),
          examples: [["They usually wear blue uniforms.", "Họ thường mặc đồng phục xanh dương."], ["He never has soup for dinner.", "Bố không bao giờ ăn súp vào bữa tối."]] },
        { step: "Step 2 · Now · Bây giờ", title: "What we are doing now", titleVi: "Việc ta đang làm", formula: "I + am + verb + ing\nHe / She + is + verb + ing\nWe / They + are + verb + ing",
          arrows: [["wear", "wearing", "Đang diễn ra: động từ thêm ing."], ["They wearing.", "They’re wearing.", "Trước V-ing phải có am / is / are."],
            ["sit", "sitting", "sit, swim: gấp đôi phụ âm cuối rồi thêm ing."]],
          en: "Use the present progressive for things you are doing now.", vi: "Dùng hiện tại tiếp diễn cho việc đang làm lúc nói.", image: img("story-2"),
          examples: [["They’re wearing green today.", "Hôm nay họ đang mặc đồ xanh lá."], ["She’s drinking a glass of water now.", "Bây giờ bạn ấy đang uống một cốc nước."]] },
        { step: "Step 3 · But · Nhưng", title: "Usually … but now …", titleVi: "Thường … nhưng bây giờ …", formula: "We + usually + verb + , but + we’re + verb + ing + now",
          arrows: [["We usually have soup.", "We usually have soup, but we’re having pizza now.", "Hai việc khác nhau: nối bằng but."],
            ["usually", "now / today", "usually đi với hiện tại đơn; now, today đi với V-ing."]],
          en: "Join the two with but.", vi: "Nối hai ý bằng but.", images: [img("have-soup"), img("eat-pizza")],
          examples: [["We usually have soup, but we’re having pizza now.", "Nhà mình thường ăn súp, nhưng bây giờ đang ăn pizza."]] },
      ], slides: [
        { step: 1, image: img("wear-uniform"), top: "Usually", build: [["[who:They]", "họ"], ["[ask:usually]", "thường"], ["[key:wear]", "mặc"], ["[plain:blue uniforms].", "đồng phục xanh dương"]], vi: "Họ thường mặc đồng phục xanh dương." },
        { step: 1, pair: ["he have", "he has"], mark: "→", vi: "He / She: have đổi thành has", say: "he have. he has." },
        { step: 1, image: img("sit-window"), line: "[who:She] [ask:usually] [key:sit|be:s] [plain:by the window].", vi: "Bạn ấy thường ngồi cạnh cửa sổ." },
        { step: 2, pair: ["wear", "wearing"], mark: "→", vi: "Đang làm: thêm ing", say: "wear. wearing." },
        { step: 2, image: img("story-2"), top: "Today", build: [["[who:They|be:’re]", "họ đang"], ["[key:wearing]", "mặc"], ["[plain:green]", "màu xanh lá"], ["[ask:today].", "hôm nay"]], vi: "Hôm nay họ đang mặc đồ xanh lá." },
        { step: 2, image: img("drink-water"), bad: "She drinking water now.", line: "[who:She|be:’s] [key:drinking] [plain:water] [ask:now].", vi: "Phải có is trước drinking." },
        { step: 2, pair: ["sit", "sitting"], mark: "→", vi: "Gấp đôi t rồi thêm ing", say: "sit. sitting." },
        { step: 3, images: [img("have-soup"), img("eat-pizza")], top: "But now", line: "[who:We] [ask:usually] [key:have] [plain:soup],", build: [["[plain:but]", "nhưng"], ["[who:we|be:’re]", "chúng mình đang"], ["[key:having]", "ăn"], ["[plain:pizza]", "pizza"], ["[ask:now].", "bây giờ"]], vi: "Nhà mình thường ăn súp, nhưng bây giờ đang ăn pizza." },
        { step: 1, image: img("play-friends"), ask: { q: "[who:I] [ask:usually] [key:___] [plain:with my friends]. [plain:(play)]", a: "[who:I] [ask:usually] [key:play] [plain:with my friends]." }, vi: "Giờ ra chơi mình thường chơi với các bạn.", aVi: "Mình thường chơi với các bạn." },
        { step: 2, image: img("eat-pizza"), ask: { q: "[who:He] [key:___] [plain:pizza] [ask:now]. [plain:(eat)]", a: "[who:He|be:’s] [key:eating] [plain:pizza] [ask:now]." }, vi: "Bây giờ bố đang làm gì?", aVi: "Bây giờ bố đang ăn pizza." },
      ] },
      builder: {
        how: "Pick a person, then pick usually or today. Hear the two sentences.", howVi: "Chọn một người, rồi chọn thường ngày hay hôm nay. Nghe hai câu.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: habits.map((h) => ({ label: h.who, image: h.usualImg })) },
          { label: "When?", labelVi: "Khi nào?", options: [{ label: "usually" }, { label: "today" }] },
        ],
        rows: habitRows,
        legend: [["who", "who"], ["ask", "usually / today"], ["key", "the verb"], ["plain", "the rest"]],
      },
      oops: { wrong: "They’re usually wearing blue.", right: "They usually wear blue.", tip: "usually goes with the simple present.", tipVi: "usually đi với thì hiện tại đơn." },
    },

    /* ---------- Lesson 3 · Grammar 2 and song (page 10) ---------- */
    {
      id: "3", title: "How often?", titleVi: "Bao lâu một lần?", sub: "always, usually, sometimes, rarely, never, and now", subVi: "Luôn luôn, thường, thỉnh thoảng, hiếm khi, không bao giờ, và bây giờ",
      stop: img("girl-sarah"), page: 10, cols: 3, table: "Table 3",
      words: [
        w("always", "luôn luôn", "always", "I always drink milk for breakfast.", "Mình luôn uống sữa vào bữa sáng.", { now: false }),
        w("usually", "thường thường", "usually", "He usually has noodles.", "Bạn ấy thường ăn mì.", { now: false }),
        w("sometimes", "thỉnh thoảng", "sometimes", "She sometimes has an egg.", "Thỉnh thoảng bạn ấy ăn một quả trứng.", { now: false }),
        w("rarely", "hiếm khi", "rarely", "I rarely eat carrots.", "Mình hiếm khi ăn cà rốt.", { now: false }),
        w("never", "không bao giờ", "never", "He never has soup for dinner.", "Bạn ấy không bao giờ ăn súp vào bữa tối.", { now: false }),
        w("now", "bây giờ", "now", "He’s eating pizza now.", "Bây giờ bạn ấy đang ăn pizza.", { now: true }),
        w("right now", "ngay bây giờ", "right-now", "I’m eating carrots right now.", "Ngay bây giờ mình đang ăn cà rốt.", { now: true }),
        w("at the moment", "lúc này", "at-the-moment", "Dad is cooking at the moment.", "Lúc này bố đang nấu ăn.", { now: true }),
        w("today", "hôm nay", "today", "I’m drinking juice today.", "Hôm nay mình đang uống nước ép.", { now: true }),
      ],
      grammar: { title: "Time markers", titleVi: "Từ chỉ thời gian", steps: [
        { step: "Step 1 · Before the verb · Trước động từ", title: "How often: before the verb", titleVi: "Bao lâu một lần: đứng trước động từ", formula: "He + usually + has + noodles",
          arrows: [["He has noodles.", "He usually has noodles.", "always, usually, sometimes, rarely, never đứng trước động từ thường."],
            ["I eat carrots.", "I rarely eat carrots.", "rarely: hiếm khi."]],
          en: "These words go before the verb.", vi: "Các từ này đứng trước động từ thường.", image: img("usually"),
          examples: [["He usually has noodles.", "Bạn ấy thường ăn mì."], ["I rarely eat carrots.", "Mình hiếm khi ăn cà rốt."]] },
        { step: "Step 2 · After be · Sau to be", title: "How often: after am, is, are", titleVi: "Bao lâu một lần: đứng sau am, is, are", formula: "She + is + always + hungry",
          arrows: [["She is hungry.", "She is always hungry.", "Có am / is / are: từ chỉ tần suất đứng sau."], ["They are late.", "They are never late.", "never đứng sau are."]],
          en: "But they go after the verb to be.", vi: "Nhưng chúng đứng sau động từ to be.", image: img("always"),
          examples: [["Max is always hungry!", "Max lúc nào cũng đói!"], ["The servers are never late.", "Các anh chị phục vụ không bao giờ đi muộn."]] },
        { step: "Step 3 · Now words · Từ chỉ bây giờ", title: "now, right now, today, at the moment", titleVi: "bây giờ, ngay bây giờ, hôm nay, lúc này", formula: "I + ’m + verb + ing + right now",
          arrows: [["I eat carrots.", "I’m eating carrots right now.", "now, right now, today, at the moment: dùng V-ing."],
            ["usually … ,", "but … now", "Hai việc trái nhau: usually …, but … now."]],
          en: "Now words go with the present progressive, at the end.", vi: "Từ chỉ bây giờ đi với V-ing và thường đứng cuối câu.", image: img("right-now"),
          examples: [["I’m eating carrots right now.", "Ngay bây giờ mình đang ăn cà rốt."], ["He usually has noodles, but he’s eating pizza now.", "Bạn ấy thường ăn mì, nhưng bây giờ đang ăn pizza."]] },
      ], slides: [
        { step: 1, image: img("usually"), top: "Before the verb", build: [["[who:He]", "bạn ấy"], ["[ask:usually]", "thường"], ["[key:has]", "ăn"], ["[plain:noodles].", "mì"]], vi: "Bạn ấy thường ăn mì." },
        { step: 1, image: img("rarely"), line: "[who:I] [ask:rarely] [key:eat] [plain:carrots].", vi: "Mình hiếm khi ăn cà rốt." },
        { step: 1, image: img("never"), bad: "He has never soup.", line: "[who:He] [ask:never] [key:has] [plain:soup].", vi: "never đứng trước động từ has." },
        { step: 2, image: img("always"), top: "After be", build: [["[who:Max]", "Max"], ["[be:is]", "thì"], ["[ask:always]", "luôn luôn"], ["[key:hungry]!", "đói"]], vi: "Max lúc nào cũng đói!" },
        { step: 2, pair: ["is always", "always is"], mark: "≠", vi: "Đúng: is always. Sai: always is.", say: "is always." },
        { step: 3, image: img("right-now"), top: "Right now", build: [["[who:I|be:’m]", "mình đang"], ["[key:eating]", "ăn"], ["[plain:carrots]", "cà rốt"], ["[ask:right now].", "ngay bây giờ"]], vi: "Ngay bây giờ mình đang ăn cà rốt." },
        { step: 3, image: img("at-the-moment"), line: "[who:Dad|be:’s] [key:cooking] [ask:at the moment].", vi: "Lúc này bố đang nấu ăn." },
        { step: 3, images: [img("usually"), img("now")], line: "[who:He] [ask:usually] [key:has] [plain:noodles],", line2: "[plain:but] [who:he|be:’s] [key:eating] [plain:pizza] [ask:now].", vi: "Bạn ấy thường ăn mì, nhưng bây giờ đang ăn pizza." },
        { step: 1, image: img("sometimes"), ask: { q: "[who:She] [key:has] [plain:an egg]. [plain:(sometimes)]", a: "[who:She] [ask:sometimes] [key:has] [plain:an egg]." }, vi: "Đặt sometimes vào câu.", aVi: "Thỉnh thoảng bạn ấy ăn một quả trứng." },
        { step: 3, image: img("today"), ask: { q: "[who:I] [key:___] [plain:juice] [ask:today]. [plain:(drink)]", a: "[who:I|be:’m] [key:drinking] [plain:juice] [ask:today]." }, vi: "Hôm nay mình đang uống nước ép.", aVi: "Hôm nay mình đang uống nước ép." },
      ] },
      girls,
      song,
      oops: { wrong: "I eat rarely carrots.", right: "I rarely eat carrots.", tip: "rarely goes before the verb.", tipVi: "rarely đứng trước động từ." },
    },

    /* ---------- Lesson 4 · Phonics (page 11) ---------- */
    {
      id: "4", title: "Train and tree", titleVi: "Âm a dài và e dài", sub: "Long a: ai, ay, a_e. Long e: ee, ea, ey.", subVi: "a dài: ai, ay, a_e. e dài: ee, ea, ey.",
      stop: img("train"), page: 11, cols: 4, table: "Table 4",
      words: [
        w("train", "tàu hỏa", "train", "I’m sitting on a train.", "Mình đang ngồi trên tàu hỏa.", { sound: "ai", long: "a" }),
        w("rain", "mưa", "rain", "I can see the rain.", "Mình nhìn thấy mưa.", { sound: "ai", long: "a" }),
        w("tray", "cái khay", "tray", "There’s a cake on a tray.", "Có một cái bánh trên khay.", { sound: "ay", long: "a" }),
        w("cake", "bánh ngọt", "cake", "Look! There’s a big cake.", "Nhìn kìa! Có một cái bánh to.", { sound: "a_e", long: "a" }),
        w("tree", "cái cây", "tree", "I can see a big tree.", "Mình thấy một cái cây to.", { sound: "ee", long: "e" }),
        w("leaves", "lá cây", "leaves", "The tree has orange leaves.", "Cái cây có lá màu cam.", { sound: "ea", long: "e" }),
        w("sea", "biển", "sea", "The sea is blue.", "Biển màu xanh.", { sound: "ea", long: "e" }),
        w("key", "chìa khóa", "key", "I can’t find my key.", "Mình không tìm thấy chìa khóa.", { sound: "ey", long: "e" }),
      ],
      grammar: { title: "Long a and long e", titleVi: "Âm a dài và âm e dài", steps: [
        { step: "Step 1 · Long a · a dài", title: "ai, ay and a_e say /eɪ/", titleVi: "ai, ay và a_e đọc là /eɪ/", formula: "ai / ay / a_e → /eɪ/",
          arrows: [["tr + ai + n", "train", "ai thường đứng giữa từ."], ["tr + ay", "tray", "ay thường đứng cuối từ."], ["c + a + k + e", "cake", "a_e: chữ e cuối không đọc."]],
          en: "Three spellings, one sound.", vi: "Ba cách viết, một âm.", images: [img("train"), img("tray"), img("cake")],
          examples: [["train, rain", "tàu hỏa, mưa"], ["tray, play", "cái khay, chơi"], ["cake, lake", "bánh ngọt, cái hồ"]] },
        { step: "Step 2 · Long e · e dài", title: "ee, ea and ey say /iː/", titleVi: "ee, ea và ey đọc là /iː/", formula: "ee / ea / ey → /iː/",
          arrows: [["tr + ee", "tree", "ee: hai chữ e đọc là /iː/."], ["l + ea + ves", "leaves", "ea cũng đọc là /iː/."], ["k + ey", "key", "ey ở cuối từ key đọc là /iː/."]],
          en: "Three spellings, one sound.", vi: "Ba cách viết, một âm.", images: [img("tree"), img("leaves"), img("key")],
          examples: [["tree, green", "cái cây, màu xanh lá"], ["leaves, sea", "lá cây, biển"], ["key", "chìa khóa"]] },
        { step: "Step 3 · Odd one out · Âm khác", title: "Find the different sound", titleVi: "Tìm từ có âm khác", formula: "train + tray + tree + play → tree",
          arrows: [["train, tray, play", "/eɪ/", "Ba từ này có âm a dài."], ["tree", "/iː/", "tree có âm e dài: đó là từ khác."]],
          en: "Say each word. Which one sounds different?", vi: "Đọc từng từ. Từ nào có âm khác?", images: [img("train"), img("tree")],
          examples: [["train, tray, tree, play", "tree khác âm"], ["sea, lake, race, case", "sea khác âm"]] },
      ], slides: [
        { step: 1, image: img("train"), top: "ai", build: [["[plain:tr]", "t + r"], ["[key:ai]", "/eɪ/"], ["[plain:n]", "/n/"]], vi: "train: tàu hỏa" },
        { step: 1, image: img("tray"), top: "ay", line: "[plain:tr|key:ay]", vi: "tray: cái khay" },
        { step: 1, image: img("cake"), top: "a_e", build: [["[plain:c]", "/k/"], ["[key:a]", "/eɪ/"], ["[plain:k]", "/k/"], ["[key:e]", "không đọc"]], vi: "cake: bánh ngọt" },
        { step: 2, image: img("tree"), top: "ee", build: [["[plain:tr]", "t + r"], ["[key:ee]", "/iː/"]], vi: "tree: cái cây" },
        { step: 2, images: [img("leaves"), img("sea")], top: "ea", line: "[plain:l|key:ea|plain:ves]", line2: "[plain:s|key:ea]", vi: "lá cây · biển" },
        { step: 2, image: img("key"), top: "ey", line: "[plain:k|key:ey]", vi: "key: chìa khóa" },
        { step: 3, images: [img("train"), img("tree")], pair: ["train", "tree"], mark: "≠", vi: "a dài và e dài: hai âm khác nhau", say: "train. tree." },
        { step: 1, image: img("rain"), ask: { q: "[plain:r|key:__|plain:n]", a: "[plain:r|key:ai|plain:n]" }, vi: "mưa: ai, ay hay a_e?", aVi: "ai" },
        { step: 2, image: img("key"), ask: { q: "[plain:k|key:__]", a: "[plain:k|key:ey]" }, vi: "chìa khóa: ee, ea hay ey?", aVi: "ey" },
        { step: 3, ask: { q: "[plain:feet · tray · space · Spain]", a: "[key:feet]" }, vi: "Từ nào có âm khác?", aVi: "feet có âm e dài." },
      ] },
      chant: rhyme,
      odd: [
        { words: ["train", "tray", "tree", "play"], answer: "tree" },
        { words: ["cake", "peas", "day", "rain"], answer: "peas" },
        { words: ["leaves", "key", "queen", "same"], answer: "same" },
        { words: ["feet", "tray", "space", "Spain"], answer: "feet" },
        { words: ["case", "race", "sea", "lake"], answer: "sea" },
        { words: ["plane", "week", "mean", "sea"], answer: "plane" },
      ],
      oops: { wrong: "trai, kee", right: "tray, key", tip: "At the end of a word: ay and ey.", tipVi: "Ở cuối từ thường viết ay và ey." },
    },

    /* ---------- Lesson 5 · Reading (page 12) ---------- */
    {
      id: "5", title: "Breakfast around the world", titleVi: "Bữa sáng khắp thế giới", sub: "A magazine page: four children and their breakfast", subVi: "Một trang tạp chí: bốn bạn nhỏ kể về bữa sáng",
      stop: img("kid-huong"), page: 12, cols: 4, table: "Table 5",
      words: [
        w("beans", "hạt đậu", "beans", "Fuul is mashed beans.", "Fuul là món đậu nghiền."),
        w("olive oil", "dầu ô liu", "olive-oil", "It’s great with olive oil.", "Ăn với dầu ô liu thì ngon lắm."),
        w("toast", "bánh mì nướng", "toast", "I have toast with butter.", "Mình ăn bánh mì nướng phết bơ."),
        w("noodles", "mì, phở, bún", "noodles", "I usually have noodle soup.", "Mình thường ăn phở hoặc bún."),
        w("coconut", "quả dừa", "coconut", "Xoi comes in a coconut leaf.", "Xôi được gói trong lá dừa."),
        w("chili", "quả ớt", "chili", "The sauce has tomato and chili.", "Nước sốt có cà chua và ớt."),
        w("corn", "ngô, bắp", "corn", "The pancake is made of corn.", "Chiếc bánh kếp làm từ ngô."),
        w("pancake", "bánh kếp", "pancake", "Under the eggs is a corn pancake.", "Bên dưới trứng là một chiếc bánh kếp ngô."),
      ],
      grammar: { title: "Talk about breakfast", titleVi: "Nói về bữa sáng", steps: [
        { step: "Step 1 · Breakfast · Bữa sáng", title: "Say what you usually have", titleVi: "Nói em thường ăn gì", formula: "For breakfast + , + I + usually + have + food",
          arrows: [["I have cereal.", "For breakfast, I usually have cereal.", "Nói bữa nào: For breakfast đứng đầu câu."], ["have", "has", "He / She thì dùng has."]],
          en: "Start with the meal.", vi: "Bắt đầu bằng tên bữa ăn.", image: img("kid-pete"),
          examples: [["For breakfast, I usually have a bowl of cereal.", "Bữa sáng mình thường ăn một bát ngũ cốc."], ["Huong usually has noodle soup.", "Hương thường ăn phở."]] },
        { step: "Step 2 · With · Ăn kèm", title: "Say what goes with it", titleVi: "Nói món ăn kèm", formula: "It’s great + with + olive oil",
          arrows: [["toast and butter", "toast with butter", "Ăn kèm: dùng with."], ["It’s good.", "It’s great with olive oil.", "Khen: It’s great with …"]],
          en: "Use with for the thing on the side.", vi: "Dùng with cho món ăn kèm.", image: img("olive-oil"),
          examples: [["I have toast with butter.", "Mình ăn bánh mì nướng phết bơ."], ["It’s great with olive oil.", "Ăn với dầu ô liu thì ngon lắm."]] },
        { step: "Step 3 · From · Đến từ", title: "Say where you are from", titleVi: "Nói em đến từ đâu", formula: "I’m from + country",
          arrows: [["Mexico", "I’m from Mexico.", "Nói quê hương: I’m from + tên nước."], ["Mariana is from Mexico.", "She’s from Mexico.", "Nói về bạn khác: She’s / He’s from …"]],
          en: "Countries start with a capital letter.", vi: "Tên nước viết hoa chữ cái đầu.", image: img("kid-mariana"),
          examples: [["I’m from Vietnam.", "Mình đến từ Việt Nam."], ["Pete is from the U.S.A.", "Pete đến từ Mỹ."]] },
      ], slides: [
        { step: 1, image: img("kid-pete"), top: "Breakfast", build: [["[plain:For breakfast],", "bữa sáng"], ["[who:I]", "mình"], ["[ask:usually]", "thường"], ["[key:have]", "ăn"], ["[plain:cereal].", "ngũ cốc"]], vi: "Bữa sáng mình thường ăn ngũ cốc." },
        { step: 1, image: img("kid-huong"), line: "[who:Huong] [ask:usually] [key:has] [plain:noodle soup].", vi: "Hương thường ăn phở." },
        { step: 2, image: img("toast"), top: "With", build: [["[plain:toast]", "bánh mì nướng"], ["[key:with]", "với"], ["[plain:butter]", "bơ"]], vi: "bánh mì nướng phết bơ" },
        { step: 2, image: img("olive-oil"), line: "[who:It|be:’s] [key:great] [plain:with olive oil].", vi: "Ăn với dầu ô liu thì ngon lắm." },
        { step: 3, image: img("kid-mariana"), top: "From", build: [["[who:I|be:’m]", "mình"], ["[key:from]", "đến từ"], ["[plain:Mexico].", "Mê-hi-cô"]], vi: "Mình đến từ Mê-hi-cô." },
        { step: 3, image: img("kid-abd-allah"), bad: "He’s from egypt.", line: "[who:He|be:’s] [key:from] [plain:Egypt].", vi: "Tên nước viết hoa: Egypt." },
        { step: 1, image: img("noodles"), ask: { q: "[ask:What] [be:does] [who:Huong] [ask:usually] [key:have]?", a: "[who:She] [ask:usually] [key:has] [plain:noodle soup]." }, vi: "Hương thường ăn gì?", aVi: "Bạn ấy thường ăn phở." },
        { step: 3, image: img("kid-pete"), ask: { q: "[ask:Where] [be:is] [who:Pete] [key:from]?", a: "[who:He|be:’s] [key:from] [plain:the U.S.A.]" }, vi: "Pete đến từ đâu?", aVi: "Bạn ấy đến từ Mỹ." },
      ] },
      reading,
      oops: { wrong: "For breakfast, I usually having toast.", right: "For breakfast, I usually have toast.", tip: "usually + the simple present.", tipVi: "usually + hiện tại đơn." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 13) ---------- */
    {
      id: "6", title: "Our meals", titleVi: "Bữa ăn của chúng mình", sub: "Listen, ask about meals, clap the syllables", subVi: "Nghe, hỏi về bữa ăn, vỗ tay đếm âm tiết",
      stop: img("listen-a"), page: 13, cols: 4, table: "Table 6",
      words: [
        w("breakfast", "bữa sáng", "breakfast", "What do you usually eat for breakfast?", "Bạn thường ăn gì vào bữa sáng?"),
        w("lunch", "bữa trưa", "lunch", "I have lunch at school.", "Mình ăn trưa ở trường."),
        w("dinner", "bữa tối", "dinner", "What time do you eat dinner?", "Bạn ăn tối lúc mấy giờ?"),
        w("chicken", "thịt gà", "chicken", "I always have chicken.", "Mình luôn ăn thịt gà."),
        w("avocado", "quả bơ", "avocado", "I like avocado with toast.", "Mình thích bơ với bánh mì nướng."),
        w("tomato", "quả cà chua", "tomato", "There’s a tomato in the salad.", "Có một quả cà chua trong salad."),
        w("restaurant", "nhà hàng", "restaurant", "Do you go to restaurants with your family?", "Bạn có đi nhà hàng với gia đình không?"),
        w("cook", "nấu ăn", "cook", "Who cooks in your family?", "Ai nấu ăn trong nhà bạn?"),
      ],
      grammar: { title: "Ask and answer about meals", titleVi: "Hỏi và trả lời về bữa ăn", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask about every day", titleVi: "Hỏi về thói quen", formula: "What + do you + usually + eat + for breakfast?",
          arrows: [["You eat toast.", "What do you usually eat?", "Câu hỏi thói quen: What do you usually + động từ?"], ["for", "for breakfast / lunch / dinner", "Hỏi bữa nào: for + tên bữa ăn."]],
          en: "Put do before you.", vi: "Đặt do trước you.", image: img("breakfast"),
          examples: [["What do you usually eat for breakfast?", "Bạn thường ăn gì vào bữa sáng?"], ["Who cooks in your family?", "Ai nấu ăn trong nhà bạn?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Answer with usually", titleVi: "Trả lời với usually", formula: "I + usually + have + a bowl of cereal",
          arrows: [["What do you usually eat?", "I usually have a bowl of cereal.", "Trả lời: I usually have + món ăn."], ["Do you go to restaurants?", "Yes, I do. / No, I don’t.", "Câu hỏi Do you …? trả lời Yes, I do / No, I don’t."]],
          en: "Answer with the same verb.", vi: "Trả lời bằng chính động từ trong câu hỏi.", image: img("listen-c"),
          examples: [["I usually have a bowl of cereal.", "Mình thường ăn một bát ngũ cốc."], ["Yes, I do. We sometimes go on Sundays.", "Có. Thỉnh thoảng nhà mình đi vào Chủ nhật."]] },
        { step: "Step 3 · Syllables · Âm tiết", title: "Clap and count", titleVi: "Vỗ tay đếm âm tiết", formula: "sa + lad → 2 claps",
          arrows: [["salad", "sa-lad", "Mỗi âm tiết vỗ tay một lần: 2."], ["dinner", "din-ner", "din-ner: 2 âm tiết."], ["avocado", "a-vo-ca-do", "a-vo-ca-do: 4 âm tiết."]],
          en: "Each small sound is one clap.", vi: "Mỗi âm tiết là một tiếng vỗ tay.", images: [img("avocado"), img("tomato")],
          examples: [["co-co-nut: 3", "quả dừa: 3 âm tiết"], ["corn: 1", "ngô: 1 âm tiết"]] },
      ], slides: [
        { step: 1, image: img("breakfast"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:do]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[ask:usually]", "thường"], ["[key:eat]", "ăn"], ["[plain:for breakfast]?", "vào bữa sáng"]], vi: "Bạn thường ăn gì vào bữa sáng?" },
        { step: 1, image: img("cook"), line: "[ask:Who] [key:cooks] [plain:in your family]?", vi: "Ai nấu ăn trong nhà bạn?" },
        { step: 2, image: img("breakfast"), top: "Answer", build: [["[who:I]", "mình"], ["[ask:usually]", "thường"], ["[key:have]", "ăn"], ["[plain:a bowl of cereal].", "một bát ngũ cốc"]], vi: "Mình thường ăn một bát ngũ cốc." },
        { step: 2, image: img("restaurant"), line: "[be:Do] [who:you] [key:go] [plain:to restaurants]?", line2: "[plain:Yes,] [who:I] [be:do].", vi: "Bạn có đi nhà hàng không? Có." },
        { step: 3, image: img("avocado"), top: "Clap!", build: [["[key:a]", "1"], ["[key:vo]", "2"], ["[key:ca]", "3"], ["[key:do]", "4"]], vi: "avocado: 4 âm tiết", say: "a. vo. ca. do. avocado." },
        { step: 3, image: img("tomato"), line: "[key:to|plain:ma|key:to]", vi: "tomato: 3 âm tiết", say: "to. ma. to. tomato." },
        { step: 2, image: img("dinner"), ask: { q: "[ask:What time] [be:do] [who:you] [key:eat] [plain:dinner]?", a: "[who:I] [key:eat] [plain:dinner at seven o’clock]." }, vi: "Bạn ăn tối lúc mấy giờ?", aVi: "Mình ăn tối lúc bảy giờ." },
        { step: 3, image: img("restaurant"), ask: { q: "[plain:restaurant] → ?", a: "[key:res|plain:tau|key:rant] = 3" }, vi: "restaurant có mấy âm tiết?", aVi: "3 âm tiết" },
      ] },
      listening,
      syllables,
      writing,
      oops: { wrong: "What you usually eat for lunch?", right: "What do you usually eat for lunch?", tip: "Questions need do: What do you …?", tipVi: "Câu hỏi cần do: What do you …?" },
    },
  ];

  /* ---------- the dinner rush: ten dishes to carry out, one per right answer ---------- */
  const dish = (word, vi, image) => ({ word, vi, image: img(image) });
  const dishes = [
    dish("bowl of soup", "bát súp", "bowl-of-soup"), dish("plate of salad", "đĩa salad", "plate-of-salad"), dish("glass of milk", "cốc sữa", "glass-of-milk"),
    dish("bottle of water", "chai nước", "bottle-of-water"), dish("cup of coffee", "tách cà phê", "cup-of-coffee"), dish("noodles", "mì, phở, bún", "noodles"),
    dish("pancake", "bánh kếp", "pancake"), dish("toast", "bánh mì nướng", "toast"), dish("chicken", "thịt gà", "chicken"), dish("cake", "bánh ngọt", "cake"),
  ];

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "q1", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "server", options: ["server", "customer", "menu", "uniform"], image: "assets/img/server.webp" },
    { id: "q2", lesson: "1", mode: "mc", prompt: "Which word is this?", answer: "menu", options: ["menu", "uniform", "server", "customer"], image: "assets/img/menu.webp" },
    { id: "q3", lesson: "1", mode: "mc", prompt: "A person who comes to a restaurant to eat is a ___.", answer: "customer", options: ["customer", "server", "menu", "uniform"] },
    { id: "q4", lesson: "1", mode: "mc", prompt: "The servers all wear the same clothes. They wear a ___.", answer: "uniform", options: ["uniform", "menu", "customer", "tray"] },
    { id: "q5", lesson: "1", mode: "mc", prompt: "Can I have a ___ of soup, please?", answer: "bowl", options: ["bowl", "glass", "bottle", "cup"], image: "assets/img/bowl-of-soup.webp" },
    { id: "q6", lesson: "1", mode: "mc", prompt: "Dad has a ___ of coffee.", answer: "cup", options: ["cup", "plate", "bowl", "bottle"], image: "assets/img/cup-of-coffee.webp" },
    { id: "q7", lesson: "1", mode: "mc", prompt: "I’d like a ___ of milk.", answer: "glass", options: ["glass", "plate", "bowl", "tray"], image: "assets/img/glass-of-milk.webp" },
    { id: "q8", lesson: "1", mode: "mc", prompt: "Holly has a ___ of salad.", answer: "plate", options: ["plate", "bottle", "glass", "cup"], image: "assets/img/plate-of-salad.webp" },
    { id: "q9", lesson: "1", mode: "mc", prompt: "___ I have a bottle of water, please?", answer: "Can", options: ["Can", "Do", "Am", "Is"], image: "assets/img/bottle-of-water.webp" },
    { id: "q10", lesson: "1", mode: "tf", prompt: "True or False: The servers are wearing green today.", passage: "Max: We always come to this restaurant. The food here is great! Holly: Look, Max! The servers are wearing green today.", answer: "True", image: "assets/img/story-2.webp" },
    { id: "q11", lesson: "1", mode: "tf", prompt: "True or False: The restaurant has lots of pizzas.", passage: "Dad: Can I have a bowl of soup and some salad, please? Server: Sorry, we don’t have any soup. But we have lots of pizzas!", answer: "True", hint: "Read what the server says." },
    { id: "q12", lesson: "1", mode: "mc", prompt: "Who are the first customers?", passage: "Holly: That’s strange! You usually have soup. Server: Usually? But you’re our first customers!", answer: "Max, Holly and Dad", options: ["Max, Holly and Dad", "Ken and his friends", "Amy and Leo", "the servers"], hint: "“You’re our first customers!”" },
    { id: "q13", lesson: "1", mode: "mc", prompt: "What is the new restaurant called?", passage: "Max: Isn’t this Ken’s Café? Server: No, it’s The Pizza Place. It’s new today! Dad: So that’s why it’s different! Let’s try it.", answer: "The Pizza Place", options: ["The Pizza Place", "Ken’s Café", "The Soup Shop", "The Green Café"], hint: "Read what the server says." },
    { id: "q14", lesson: "1", mode: "blank", prompt: "The food here is ___! (very good)", answer: "great", image: "assets/img/story-1.webp" },
    { id: "q15", lesson: "1", mode: "blank", prompt: "Can I have a bowl of soup, ___? (lịch sự)", answer: "please", image: "assets/img/bowl-of-soup.webp" },
    { id: "q16", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "The food here is great!", words: ["The", "food", "here", "is", "great!"] },
    { id: "q17", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Can I have a glass of milk, please?", words: ["Can", "I", "have", "a", "glass", "of", "milk,", "please?"] },
    /* lesson 2 */
    { id: "q18", lesson: "2", mode: "mc", prompt: "They usually ___ blue uniforms.", answer: "wear", options: ["wear", "wears", "wearing", "are wear"], image: "assets/img/wear-uniform.webp" },
    { id: "q19", lesson: "2", mode: "mc", prompt: "They’re ___ green uniforms today.", answer: "wearing", options: ["wearing", "wear", "wears", "to wear"], image: "assets/img/story-2.webp" },
    { id: "q20", lesson: "2", mode: "mc", prompt: "She’s ___ a glass of water now.", answer: "drinking", options: ["drinking", "drink", "drinks", "drinked"], image: "assets/img/drink-water.webp" },
    { id: "q21", lesson: "2", mode: "mc", prompt: "The family are ___ by the door today.", answer: "sitting", options: ["sitting", "sit", "sits", "siting"], image: "assets/img/sit-door.webp" },
    { id: "q22", lesson: "2", mode: "mc", prompt: "They usually ___ by the window.", answer: "sit", options: ["sit", "sitting", "sits", "are sit"], image: "assets/img/sit-window.webp" },
    { id: "q23", lesson: "2", mode: "mc", prompt: "He never ___ soup for dinner.", answer: "has", options: ["has", "have", "having", "is have"], image: "assets/img/have-soup.webp" },
    { id: "q24", lesson: "2", mode: "mc", prompt: "We usually have soup, but we’re ___ pizza now.", answer: "having", options: ["having", "have", "has", "had"], image: "assets/img/eat-pizza.webp" },
    { id: "q25", lesson: "2", mode: "mc", prompt: "Alex sometimes ___ her cookies with us.", answer: "shares", options: ["shares", "share", "sharing", "is share"], image: "assets/img/share-cookies.webp" },
    { id: "q26", lesson: "2", mode: "mc", prompt: "Which one is about now?", answer: "They’re wearing green today.", options: ["They’re wearing green today.", "They usually wear blue.", "They wear blue every day.", "They never wear red."], hint: "wearing = now" },
    { id: "q27", lesson: "2", mode: "mc", prompt: "Which one is right?", answer: "She’s drinking water now.", options: ["She’s drinking water now.", "She drinking water now.", "She’s drink water now.", "She drinks water now."], hint: "’s + -ing", image: "assets/img/drink-water.webp" },
    { id: "q28", lesson: "2", mode: "mc", prompt: "Which one is about every day?", answer: "I eat lunch at school.", options: ["I eat lunch at school.", "I’m eating lunch now.", "I’m having soup today.", "I’m drinking milk right now."] },
    { id: "q29", lesson: "2", mode: "blank", prompt: "At recess, I usually ___ with my friends. (play)", answer: "play", image: "assets/img/play-friends.webp" },
    { id: "q30", lesson: "2", mode: "blank", prompt: "Dad is ___ pizza now. (eat)", answer: "eating", image: "assets/img/eat-pizza.webp" },
    { id: "q31", lesson: "2", mode: "blank", prompt: "She usually ___ salad. (have)", answer: "has" },
    { id: "q32", lesson: "2", mode: "blank", prompt: "He’s ___ by the door. (sit)", answer: "sitting", hint: "sit → double the t" },
    { id: "q33", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "They usually wear blue uniforms.", words: ["They", "usually", "wear", "blue", "uniforms."] },
    { id: "q34", lesson: "2", mode: "scramble", prompt: "Put the words in order.", answer: "We’re having pizza now.", words: ["We’re", "having", "pizza", "now."] },
    /* lesson 3 */
    { id: "q35", lesson: "3", mode: "mc", prompt: "He ___ has noodles.", answer: "usually", options: ["usually", "now", "today", "at the moment"], image: "assets/img/usually.webp" },
    { id: "q36", lesson: "3", mode: "mc", prompt: "I’m eating carrots ___.", answer: "right now", options: ["right now", "always", "rarely", "usually"], image: "assets/img/right-now.webp" },
    { id: "q37", lesson: "3", mode: "mc", prompt: "I don’t like fish very much. I eat it only one time a year. I ___ eat fish.", answer: "rarely", options: ["rarely", "always", "usually", "now"], image: "assets/img/rarely.webp" },
    { id: "q38", lesson: "3", mode: "mc", prompt: "I don’t like milk. I ___ drink it.", answer: "never", options: ["never", "always", "usually", "today"], image: "assets/img/never.webp" },
    { id: "q39", lesson: "3", mode: "mc", prompt: "Which sentence is correct?", answer: "I rarely eat carrots.", options: ["I rarely eat carrots.", "I eat rarely carrots.", "I eat carrots rarely now.", "Rarely I am eat carrots."] },
    { id: "q40", lesson: "3", mode: "mc", prompt: "Which sentence is correct?", answer: "Max is always hungry.", options: ["Max is always hungry.", "Max always is hungry.", "Max is hungry always now.", "Always Max hungry."] },
    { id: "q41", lesson: "3", mode: "mc", prompt: "Dad is cooking ___.", answer: "at the moment", options: ["at the moment", "always", "usually", "never"], image: "assets/img/at-the-moment.webp" },
    { id: "q42", lesson: "3", mode: "mc", prompt: "Today, what is the child drinking?", passage: "I usually drink water. But I’m drinking juice today.", answer: "juice", options: ["juice", "water", "milk", "coffee"], hint: "Find the word today." },
    { id: "q43", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "I always eat breakfast.", options: ["I always eat breakfast.", "I eat always breakfast.", "Always I breakfast eat.", "I eat breakfast never."], hint: "always + eat" },
    { id: "q44", lesson: "3", mode: "mc", prompt: "Which word goes with “I’m eating”?", answer: "now", options: ["now", "always", "usually", "never"] },
    { id: "q45", lesson: "3", mode: "mc", prompt: "What is Sarah drinking today?", passage: "Sarah always has a glass of milk. She’s drinking orange juice today.", answer: "orange juice", options: ["orange juice", "milk", "water", "coffee"], hint: "Find the word today." },
    { id: "q46", lesson: "3", mode: "mc", prompt: "What is Amy eating right now?", passage: "Amy usually has noodles. She’s eating a sandwich right now.", answer: "a sandwich", options: ["a sandwich", "noodles", "an egg", "pancakes"], hint: "Find “right now”." },
    { id: "q47", lesson: "3", mode: "blank", prompt: "I’m drinking juice ___. (hôm nay)", answer: "today", image: "assets/img/today.webp" },
    { id: "q48", lesson: "3", mode: "blank", prompt: "She ___ has an egg. (thỉnh thoảng)", answer: "sometimes", image: "assets/img/sometimes.webp" },
    { id: "q49", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "He usually has noodles.", words: ["He", "usually", "has", "noodles."] },
    { id: "q50", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "I’m eating carrots right now.", words: ["I’m", "eating", "carrots", "right", "now."] },
    /* lesson 4 */
    { id: "q51", lesson: "4", mode: "mc", prompt: "Which word has long a?", answer: "train", options: ["train", "tree", "key", "leaves"], image: "assets/img/train.webp" },
    { id: "q52", lesson: "4", mode: "mc", prompt: "Which word has long e?", answer: "tree", options: ["tree", "tray", "cake", "rain"], image: "assets/img/tree.webp" },
    { id: "q53", lesson: "4", mode: "mc", prompt: "Which word has a different sound? train, tray, tree, play", answer: "tree", options: ["tree", "train", "tray", "play"] },
    { id: "q54", lesson: "4", mode: "mc", prompt: "Which word has a different sound? cake, peas, day, rain", answer: "peas", options: ["peas", "cake", "day", "rain"] },
    { id: "q55", lesson: "4", mode: "mc", prompt: "Which word has a different sound? leaves, key, queen, same", answer: "same", options: ["same", "leaves", "key", "queen"] },
    { id: "q56", lesson: "4", mode: "mc", prompt: "Which word has a different sound? case, race, sea, lake", answer: "sea", options: ["sea", "case", "race", "lake"] },
    { id: "q57", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "tray", options: ["tray", "train", "tree", "rain"], image: "assets/img/tray.webp" },
    { id: "q58", lesson: "4", mode: "mc", prompt: "Which word is this?", answer: "leaves", options: ["leaves", "key", "tree", "sea"], image: "assets/img/leaves.webp" },
    { id: "q59", lesson: "4", mode: "mc", prompt: "Which word has the same sound as “cake”?", answer: "rain", options: ["rain", "cat", "key", "leaves"], hint: "long a" },
    { id: "q60", lesson: "4", mode: "mc", prompt: "Which word has the same sound as “key”?", answer: "sea", options: ["sea", "tray", "cake", "rain"], hint: "long e", image: "assets/img/key.webp" },
    { id: "q61", lesson: "4", mode: "mc", prompt: "Which letter is quiet in “cake”?", answer: "e", options: ["e", "c", "a", "k"], image: "assets/img/cake.webp", hint: "We don’t say it." },
    { id: "q62", lesson: "4", mode: "blank", prompt: "Write the word: I can’t find my k _ _ .", answer: "key", image: "assets/img/key.webp" },
    { id: "q63", lesson: "4", mode: "blank", prompt: "Write the word: I’m sitting on a tr _ _ n.", answer: "train", image: "assets/img/train.webp" },
    { id: "q64", lesson: "4", mode: "blank", prompt: "Write the word: the s _ _ is blue.", answer: "sea", image: "assets/img/sea.webp" },
    { id: "q65", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "There is a cake on a tray.", words: ["There", "is", "a", "cake", "on", "a", "tray."] },
    /* lesson 5 */
    { id: "q66", lesson: "5", mode: "mc", prompt: "What does Huong usually have for breakfast?", passage: "Huong: Hi, I’m Huong and I’m from Vietnam. I usually have noodle soup. My grandma makes it every morning. Sometimes I have xoi: sticky rice with beans in a coconut leaf. Yummy!", answer: "noodle soup", options: ["noodle soup", "cereal", "eggs", "beans"], hint: "I usually have …" },
    { id: "q67", lesson: "5", mode: "mc", prompt: "What does Pete have with his cereal?", passage: "Pete: My name’s Pete and I’m from the U.S.A. I usually have a bowl of cereal with milk, and then toast with butter. I don’t eat a big breakfast because I have lunch early at school.", answer: "milk", options: ["milk", "beans", "butter", "olive oil"], hint: "Read the second sentence." },
    { id: "q68", lesson: "5", mode: "mc", prompt: "What is fuul?", passage: "Abd Allah: Hi! I’m Abd Allah and I’m from Egypt. I usually have fuul for breakfast. Fuul is beans, and it’s great with olive oil and flat bread. Sometimes I have an egg, too.", answer: "beans", options: ["beans", "noodles", "corn", "toast"] },
    { id: "q69", lesson: "5", mode: "mc", prompt: "What does Pete have with his toast?", passage: "Pete: My name’s Pete and I’m from the U.S.A. I usually have a bowl of cereal with milk, and then toast with butter. I don’t eat a big breakfast because I have lunch early at school.", answer: "butter", options: ["butter", "olive oil", "chili", "beans"] },
    { id: "q70", lesson: "5", mode: "mc", prompt: "Who makes Huong’s noodle soup?", passage: "Huong: Hi, I’m Huong and I’m from Vietnam. I usually have noodle soup. My grandma makes it every morning. Sometimes I have xoi: sticky rice with beans in a coconut leaf. Yummy!", answer: "her grandma", options: ["her grandma", "her mom", "her dad", "a server"] },
    { id: "q71", lesson: "5", mode: "mc", prompt: "Under Mariana’s eggs there is a ___ pancake.", passage: "Mariana: I’m Mariana and I’m from Mexico. My favorite breakfast is huevos rancheros: eggs with a tomato and chili sauce on a corn pancake. I always eat a big breakfast because we don’t have lunch at school.", answer: "corn", options: ["corn", "coconut", "chili", "toast"] },
    { id: "q72", lesson: "5", mode: "mc", prompt: "Which word is this?", answer: "coconut", options: ["coconut", "corn", "chili", "beans"], image: "assets/img/coconut.webp" },
    { id: "q73", lesson: "5", mode: "mc", prompt: "Which word is this?", answer: "chili", options: ["chili", "corn", "toast", "olive oil"], image: "assets/img/chili.webp" },
    { id: "q74", lesson: "5", mode: "mc", prompt: "It’s bread. It’s hot and brown. I put butter on it. What is it?", answer: "toast", options: ["toast", "pancake", "noodles", "corn"] },
    { id: "q75", lesson: "5", mode: "mc", prompt: "Why doesn’t Pete eat a big breakfast?", passage: "Pete: My name’s Pete and I’m from the U.S.A. I usually have a bowl of cereal with milk, and then toast with butter. I don’t eat a big breakfast because I have lunch early at school.", answer: "He has lunch early at school.", options: ["He has lunch early at school.", "He doesn’t like bread.", "He gets up late.", "He isn’t hungry."], hint: "Find the word because." },
    { id: "q76", lesson: "5", mode: "tf", prompt: "True or False: Mariana doesn’t have lunch at school.", passage: "Mariana: I’m Mariana and I’m from Mexico. My favorite breakfast is huevos rancheros: eggs with a tomato and chili sauce on a corn pancake. I always eat a big breakfast because we don’t have lunch at school.", answer: "True" },
    { id: "q77", lesson: "5", mode: "tf", prompt: "True or False: Xoi is sticky rice with beans.", passage: "Huong: Hi, I’m Huong and I’m from Vietnam. I usually have noodle soup. My grandma makes it every morning. Sometimes I have xoi: sticky rice with beans in a coconut leaf. Yummy!", answer: "True" },
    { id: "q78", lesson: "5", mode: "tf", prompt: "True or False: Abd Allah sometimes has an egg.", passage: "Abd Allah: Hi! I’m Abd Allah and I’m from Egypt. I usually have fuul for breakfast. Fuul is beans, and it’s great with olive oil and flat bread. Sometimes I have an egg, too.", answer: "True" },
    { id: "q79", lesson: "5", mode: "blank", prompt: "I’m ___ Mexico. (đến từ)", answer: "from", image: "assets/img/kid-mariana.webp" },
    { id: "q80", lesson: "5", mode: "blank", prompt: "Fuul is great ___ olive oil.", answer: "with", image: "assets/img/olive-oil.webp" },
    { id: "q81", lesson: "5", mode: "scramble", prompt: "Put the words in order.", answer: "I usually have noodle soup.", words: ["I", "usually", "have", "noodle", "soup."] },
    /* lesson 6 */
    { id: "q82", lesson: "6", mode: "mc", prompt: "Ben has ___ at school.", passage: "Ben: I have lunch at school with my friends. I usually have a sandwich and an apple.", answer: "lunch", options: ["lunch", "dinner", "breakfast", "coffee"] },
    { id: "q83", lesson: "6", mode: "mc", prompt: "Leo’s dad cooks pancakes on ___.", passage: "Leo: On Saturdays, my dad cooks pancakes for breakfast. I love Saturdays!", answer: "Saturdays", options: ["Saturdays", "Sundays", "Mondays", "Fridays"] },
    { id: "q84", lesson: "6", mode: "mc", prompt: "At the restaurant, Lily always has ___.", passage: "Lily: My mom and I sometimes eat dinner at a restaurant. I always have chicken.", answer: "chicken", options: ["chicken", "salad", "soup", "pizza"] },
    { id: "q85", lesson: "6", mode: "mc", prompt: "What ___ you usually eat for breakfast?", answer: "do", options: ["do", "are", "does", "is"], image: "assets/img/breakfast.webp" },
    { id: "q86", lesson: "6", mode: "mc", prompt: "How many syllables are in “avocado”?", answer: "4", options: ["4", "2", "3", "5"], image: "assets/img/avocado.webp" },
    { id: "q87", lesson: "6", mode: "mc", prompt: "How many syllables are in “corn”?", answer: "1", options: ["1", "2", "3", "4"], image: "assets/img/corn.webp" },
    { id: "q88", lesson: "6", mode: "mc", prompt: "How many syllables are in “restaurant”?", answer: "3", options: ["3", "1", "2", "4"], image: "assets/img/restaurant.webp" },
    { id: "q89", lesson: "6", mode: "mc", prompt: "Which word is this?", answer: "tomato", options: ["tomato", "avocado", "chicken", "coconut"], image: "assets/img/tomato.webp" },
    { id: "q90", lesson: "6", mode: "mc", prompt: "Which meal do you eat in the evening?", answer: "dinner", options: ["dinner", "breakfast", "lunch", "toast"], image: "assets/img/dinner.webp" },
    { id: "q91", lesson: "6", mode: "mc", prompt: "Which word has three syllables?", answer: "coconut", options: ["coconut", "dinner", "lunch", "chicken"], hint: "Clap: co-co-nut" },
    { id: "q92", lesson: "6", mode: "mc", prompt: "Which word has two syllables?", answer: "dinner", options: ["dinner", "lunch", "avocado", "corn"], hint: "Clap: din-ner" },
    { id: "q93", lesson: "6", mode: "mc", prompt: "Do you go to restaurants with your family?", answer: "Yes, I do.", options: ["Yes, I do.", "Yes, I am.", "Yes, I can.", "Yes, I does."], image: "assets/img/restaurant.webp", hint: "Do …? → do" },
    { id: "q94", lesson: "6", mode: "blank", prompt: "Who ___ in your family? (cook)", answer: "cooks", image: "assets/img/cook.webp" },
    { id: "q95", lesson: "6", mode: "blank", prompt: "I eat my ___ at school. (bữa trưa)", answer: "lunch", image: "assets/img/lunch.webp" },
    { id: "q96", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What do you usually eat for breakfast?", words: ["What", "do", "you", "usually", "eat", "for", "breakfast?"] },
    { id: "q97", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I usually have a bowl of cereal.", words: ["I", "usually", "have", "a", "bowl", "of", "cereal."] },
    /* mixed */
    { id: "q98", lesson: "mix", mode: "mc", prompt: "Can I have a ___ of water, please?", answer: "bottle", options: ["bottle", "bowl", "plate", "tray"], image: "assets/img/bottle-of-water.webp" },
    { id: "q99", lesson: "mix", mode: "mc", prompt: "We usually have soup, but we’re ___ pizza today.", answer: "eating", options: ["eating", "eat", "eats", "ate"], image: "assets/img/eat-pizza.webp" },
    { id: "q100", lesson: "mix", mode: "mc", prompt: "She ___ drinks milk. (every day)", answer: "always", options: ["always", "now", "today", "right now"], image: "assets/img/always.webp" },
    { id: "q101", lesson: "mix", mode: "mc", prompt: "Which word has long e?", answer: "leaves", options: ["leaves", "cake", "tray", "train"], image: "assets/img/leaves.webp" },
    { id: "q102", lesson: "mix", mode: "tf", prompt: "True or False: Huong is from Vietnam.", passage: "Huong: Hi, I’m Huong and I’m from Vietnam. I usually have noodle soup. My grandma makes it every morning. Sometimes I have xoi: sticky rice with beans in a coconut leaf. Yummy!", answer: "True", hint: "Read the first sentence." },
    { id: "q103", lesson: "mix", mode: "mc", prompt: "Which word has two syllables?", answer: "server", options: ["server", "bowl", "uniform", "avocado"], image: "assets/img/server.webp", hint: "Clap: ser-ver" },
    { id: "q104", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "They’re wearing green today.", words: ["They’re", "wearing", "green", "today."] },
    { id: "q105", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "I rarely eat carrots.", words: ["I", "rarely", "eat", "carrots."] },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff4-unit1-pizza-place", title: "The Pizza Place", titleWords: ["The Pizza", "Place"], course: "Family and Friends 4, Unit 1", home: "../../Family-and-Friends.html#book-4" },
    design: {
      concept: "opening day at The Pizza Place, a new restaurant on the corner: the child is the newest server, takes six orders and carries every dish out in the dinner rush",
      navigation: "a kitchen pass: six torn-edge order slips clipped to a steel bar, Table 1 to Table 6, each slip stamped SERVED in red ink after the class has listened to all its dishes; three more slips lead to the dinner rush, the order pad and the break room",
      signature: "word cards as dishes on a menu board, the grammar slides on a chalk specials board, and a dinner rush where each right answer carries one dish out to the big table",
      fonts: ["Bungee", "Archivo", "Sriracha"],
      palette: ["#0e1604", "#ffd84a", "#b5302a", "#f5a05a", "#8a4b1c", "#3f8a3a", "#fdf4e3"],
      motifs: ["paper order tickets on a steel rail", "rubber stamps", "chalkboard specials", "red-and-cream floor tiles", "basil leaves"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Opening day at The Pizza Place: Max, Holly and Dad at a window table while a server in a green uniform brings a big pizza",
      line: "It’s opening day! Be the new server: take six orders and serve every dish.", lineVi: "Hôm nay khai trương! Em là người phục vụ mới: nhận sáu đơn gọi món và mang món ra cho khách.", start: "Start my shift", startVi: "Bắt đầu ca làm", focus: "55% 45%" },
    guide: { name: "Holly", image: img("holly"), alt: "Holly holding a menu", hello: "The food here is great!" },
    lessons,
    final: {
      intro: "It’s the dinner rush! Answer to carry one dish out to the big table.", introVi: "Giờ cao điểm bữa tối! Trả lời đúng để mang từng món ra bàn lớn.",
      summary: [
        { lesson: "The restaurant", lessonVi: "Nhà hàng", cue: "Can I have a bowl of soup, please?", cueVi: "Cho tôi một bát súp nhé.", reply: "The food here is great!", replyVi: "Đồ ăn ở đây tuyệt lắm!" },
        { lesson: "Usually or today?", lessonVi: "Thường ngày hay hôm nay?", cue: "They usually wear blue uniforms.", cueVi: "Họ thường mặc đồng phục xanh dương.", reply: "They’re wearing green today.", replyVi: "Hôm nay họ đang mặc đồ xanh lá." },
        { lesson: "How often?", lessonVi: "Bao lâu một lần?", cue: "I rarely eat carrots.", cueVi: "Mình hiếm khi ăn cà rốt.", reply: "But I’m eating them right now.", replyVi: "Nhưng ngay bây giờ mình đang ăn." },
        { lesson: "Long a and long e", lessonVi: "a dài và e dài", cue: "train, tray, cake", cueVi: "ai, ay, a_e", reply: "tree, leaves, key", replyVi: "ee, ea, ey" },
        { lesson: "Breakfast around the world", lessonVi: "Bữa sáng khắp thế giới", cue: "What do you like for breakfast?", cueVi: "Bạn thích ăn gì vào bữa sáng?", reply: "I usually have noodle soup.", replyVi: "Mình thường ăn phở." },
        { lesson: "Our meals", lessonVi: "Bữa ăn của chúng mình", cue: "What do you usually eat for breakfast?", cueVi: "Bạn thường ăn gì vào bữa sáng?", reply: "I usually have a bowl of cereal.", replyVi: "Mình thường ăn một bát ngũ cốc." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("rush"),
    },
    collect: {
      lock: "kitchen", items: dishes,
      board: "{n} of {total} dishes served", boardVi: "Đã mang ra {n} / {total} món",
      got: "You served the {word}.", gotVi: "Em đã mang ra {vi}.",
      all: "Every dish is on the table. The customers love it!", allVi: "Món nào cũng đã lên bàn. Khách rất thích!",
      some: "Some dishes are still in the kitchen.", someVi: "Vẫn còn vài món trong bếp.",
      again: "New shift", againVi: "Ca làm mới", how: "Each right answer carries one dish out to the table.", finish: "The dinner rush is over.",
      cheerAll: "Everything is served. The food here is great!", cheerSome: "Keep going, the customers are waiting!",
    },
    questions: QUESTIONS,
  };
})();
