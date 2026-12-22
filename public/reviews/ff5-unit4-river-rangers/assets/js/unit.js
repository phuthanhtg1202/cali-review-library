/* River Rangers, Family and Friends 5 Unit 4 “Our planet” (Student Book pages 38–45).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/rangers.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   The Student Book copy we had was a poor scan: the story on page 38 and the eco-home text on page 42 are retold here in
   short sentences from what could be read, and the song on page 45 is named but its words are not copied. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one park sign: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the sign's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3a2618", accent1: "#9ad94f", accent2: "#1b6fa8", accent3: "#f4a259", accent4: "#2e7d4f", paper: "#f3ead8", ink: "#1f1a14", bark: "#8b5e34" };

  const story = {
    title: "A trip to the wildlife park", titleVi: "Chuyến đi đến công viên động vật hoang dã", right: ["Ranger", "Reporter"],
    panels: [
      { image: img("story-1"), alt: "Fin and the DSD Club walk through the gate of a green wildlife park by a river", lines: [
        ["Fin", "Today we’re going to our local wildlife park.", "Hôm nay chúng ta đi công viên động vật hoang dã ở địa phương."],
        ["Libby", "Great! We can see the birds and the fish!", "Tuyệt! Chúng mình sẽ được xem chim và cá!"]] },
      { image: img("story-2"), alt: "A worried park ranger stands next to a pile of bags and bottles on the grass", lines: [
        ["Ranger", "We were checking the park this morning when we found all this litter.", "Sáng nay chúng tôi đang kiểm tra công viên thì phát hiện chỗ rác này."]] },
      { image: img("story-3"), alt: "The ranger points at a river full of bottles, cans and plastic bags; Kate covers her mouth", lines: [
        ["Ranger", "We don’t know who did it, but they’ve dumped lots of garbage in the river.", "Chúng tôi không biết ai làm, nhưng họ đã đổ rất nhiều rác xuống sông."],
        ["Kate", "That’s awful! The poor fish and birds!", "Thật kinh khủng! Tội nghiệp cá và chim!"]] },
      { image: img("story-4"), alt: "Ed and Libby talk to the ranger by the dirty river", lines: [
        ["Ed", "Pollution can damage the wildlife.", "Ô nhiễm có thể gây hại cho động vật hoang dã."],
        ["Libby", "Can we help?", "Chúng cháu giúp được không ạ?"],
        ["Ranger", "Yes, please!", "Có chứ, cảm ơn các cháu!"]] },
      { image: img("story-5"), alt: "A TV reporter with a microphone and a camera crew arrive; Ed waves at the camera", lines: [
        ["Reporter", "We’re making a TV program about the park. Can we film you?", "Chúng tôi đang làm chương trình truyền hình về công viên. Cho chúng tôi quay các bạn nhé?"],
        ["Ed", "On TV? Cool!", "Lên TV á? Hay quá!"]] },
      { image: img("story-6"), alt: "Fin holds up a clean-up day poster with a picture of the river; the club cheers", lines: [
        ["Fin", "Let’s come back next weekend and clean up the park!", "Cuối tuần sau chúng ta quay lại dọn sạch công viên nhé!"],
        ["Kate", "Yes! Let’s do it!", "Đồng ý! Làm thôi!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 38) ---------- */
    {
      id: "1", title: "Trouble at the river", titleVi: "Rắc rối ở dòng sông", sub: "The club visits the wildlife park and finds litter everywhere", subVi: "Câu lạc bộ đến công viên động vật hoang dã và thấy rác khắp nơi",
      stop: img("story-3"), page: 38,
      words: [
        w("our local wildlife park", "công viên động vật hoang dã ở địa phương", "story-1", "Today we’re going to our local wildlife park.", "Hôm nay chúng ta đi công viên động vật hoang dã ở địa phương.", { scene: true, tag: "park" }),
        w("We found all this litter.", "Chúng tôi phát hiện chỗ rác này.", "story-2", "We were checking the park when we found all this litter.", "Chúng tôi đang kiểm tra công viên thì phát hiện chỗ rác này.", { scene: true, tag: "litter" }),
        w("garbage in the river", "rác dưới sông", "story-3", "They’ve dumped lots of garbage in the river.", "Họ đã đổ rất nhiều rác xuống sông.", { scene: true, tag: "river" }),
        w("Can we help?", "Chúng cháu giúp được không?", "story-4", "Can we help? Yes, please!", "Chúng cháu giúp được không? Có chứ!", { scene: true, tag: "act" }),
        w("a TV crew", "đoàn quay phim truyền hình", "story-5", "A TV crew is making a program about the park.", "Một đoàn truyền hình đang làm chương trình về công viên.", { scene: true, tag: "park" }),
        w("Let’s clean up!", "Cùng dọn sạch nào!", "story-6", "Let’s come back next weekend and clean up the park!", "Cuối tuần sau quay lại dọn sạch công viên nhé!", { scene: true, tag: "act" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Was doing · Đang làm thì…", title: "Say what happened", titleVi: "Kể chuyện đã xảy ra", formula: "We were + verb-ing + when + we + found …",
          arrows: [["check", "We were checking", "Việc đang làm → were + -ing."], ["We find litter.", "when we found litter", "Chuyện xảy ra → when + quá khứ đơn."]],
          en: "Say what you were doing, then what happened.", vi: "Nói mình đang làm gì, rồi chuyện gì xảy ra.", image: img("story-2"),
          examples: [["We were checking the park when we found all this litter.", "Chúng tôi đang kiểm tra công viên thì phát hiện chỗ rác này."]] },
        { step: "Step 2 · Feelings · Cảm xúc", title: "Say how you feel", titleVi: "Nói cảm xúc", formula: "That’s + awful!",
          arrows: [["It is very bad.", "That’s awful!", "Chuyện rất tệ → nói That’s awful!"], ["That is", "That’s", "That is viết tắt là That’s."]],
          en: "Say That’s awful! when something is very bad.", vi: "Nói That’s awful! khi điều gì đó rất tệ.", image: img("story-3"),
          examples: [["That’s awful! The poor fish and birds!", "Thật kinh khủng! Tội nghiệp cá và chim!"]] },
        { step: "Step 3 · Offer · Đề nghị giúp", title: "Offer to help", titleVi: "Đề nghị giúp đỡ", formula: "Can + we + help? → Yes, please!",
          arrows: [["We can help.", "Can we help?", "Câu hỏi → đưa Can lên trước we."], ["Can we help?", "Yes, please!", "Đồng ý nhận giúp → Yes, please!"]],
          en: "Ask Can we help? to offer help.", vi: "Hỏi Can we help? để đề nghị giúp.", image: img("story-4"),
          examples: [["Can we help?", "Chúng cháu giúp được không?"], ["Yes, please!", "Có chứ, cảm ơn!"]] },
        { step: "Step 4 · Let’s · Cùng làm", title: "Make a plan", titleVi: "Rủ nhau làm", formula: "Let’s + clean up + the park!",
          arrows: [["We clean up the park.", "Let’s clean up the park!", "Rủ cùng làm → thêm Let’s ở đầu."], ["Let’s to clean", "Let’s clean", "Sau Let’s, động từ không có to."]],
          en: "Use Let’s + verb to make a plan together.", vi: "Dùng Let’s + động từ để rủ cùng làm.", image: img("story-6"),
          examples: [["Let’s come back next weekend and clean up the park!", "Cuối tuần sau quay lại dọn sạch công viên nhé!"]] },
      ], slides: [
        { step: 1, image: img("story-2"), top: "What happened?", build: [["[who:We]", "chúng tôi"], ["[be:were checking]", "đang kiểm tra"], ["[plain:the park]", "công viên"], ["[ask:when]", "thì"], ["[who:we] [key:found] [plain:all this litter].", "phát hiện chỗ rác này"]], vi: "Chúng tôi đang kiểm tra công viên thì phát hiện chỗ rác này." },
        { step: 1, image: img("story-3"), top: "Someone did it", line: "[who:They|be:’ve] [key:dumped] [plain:garbage] [plain:in the river].", vi: "Họ đã đổ rác xuống sông." },
        { step: 2, image: img("story-3"), top: "So bad!", build: [["[who:That|be:’s]", "thật là"], ["[key:awful]!", "kinh khủng"]], vi: "Thật kinh khủng!" },
        { step: 3, image: img("story-4"), top: "Offer help", build: [["[be:Can]", "có thể"], ["[who:we]", "chúng cháu"], ["[key:help]?", "giúp"]], vi: "Chúng cháu giúp được không?" },
        { step: 3, image: img("story-4"), top: "Say yes", line: "[plain:Yes,] [key:please]!", vi: "Có chứ, cảm ơn!" },
        { step: 4, image: img("story-6"), top: "A plan", build: [["[who:Let’s]", "chúng ta hãy"], ["[key:clean up]", "dọn sạch"], ["[plain:the park]!", "công viên"]], vi: "Cùng dọn sạch công viên nào!" },
        { step: 4, bad: "Let’s to clean up the park!", line: "[who:Let’s] [key:clean up] [plain:the park]!", vi: "Sau Let’s là động từ nguyên mẫu, không có to." },
        { step: 1, image: img("story-2"), ask: { q: "[ask:What] [be:were] [who:they] [key:doing]?", a: "[who:They] [be:were] [key:checking] [plain:the park]." }, vi: "Họ đang làm gì?", aVi: "Họ đang kiểm tra công viên." },
        { step: 4, image: img("story-6"), ask: { q: "[ask:What] [be:will] [who:the club] [key:do] [plain:next weekend]?", a: "[who:They|be:’ll] [key:clean up] [plain:the park]!" }, vi: "Cuối tuần sau câu lạc bộ sẽ làm gì?", aVi: "Họ sẽ dọn sạch công viên!" },
      ] },
      story,
      oops: { wrong: "Let’s to clean up the park!", right: "Let’s clean up the park!", tip: "After Let’s, use the verb with no to.", tipVi: "Sau Let’s dùng động từ nguyên mẫu, không có to." },
    },

    /* ---------- Lesson 2 · Words (page 39) ---------- */
    {
      id: "2", title: "Words for our planet", titleVi: "Từ vựng về hành tinh", sub: "Seven words about the world around us", subVi: "Bảy từ về thế giới quanh ta",
      stop: img("planet"), page: 39, cols: 4,
      words: [
        w("damage", "làm hại, gây hư hại", "damage", "Pollution can damage the environment.", "Ô nhiễm có thể gây hại cho môi trường.", { tag: "litter", def: "to hurt something or do something bad to it" }),
        w("environment", "môi trường", "environment", "We must keep our environment clean.", "Chúng ta phải giữ môi trường sạch sẽ.", { tag: "park", def: "the world around us" }),
        w("garbage dump", "bãi rác", "garbage-dump", "The garbage dump is full of old bags and bottles.", "Bãi rác đầy túi và chai cũ.", { tag: "litter", def: "a place for people to leave garbage" }),
        w("litter", "rác vứt bừa bãi", "litter", "Don’t drop litter in the park. Put it in the garbage can.", "Đừng xả rác trong công viên. Hãy bỏ vào thùng rác.", { tag: "litter", def: "paper and other garbage on the ground" }),
        w("planet", "hành tinh", "planet", "Earth is our planet. Let’s look after it.", "Trái Đất là hành tinh của chúng ta. Hãy bảo vệ nó.", { tag: "sky", def: "a large round object in space that goes around the sun, for example Earth or Mars" }),
        w("pollution", "sự ô nhiễm", "pollution", "The river is full of pollution.", "Dòng sông đầy ô nhiễm.", { tag: "river", def: "something that makes water, air or land dirty" }),
        w("wildlife", "động vật hoang dã", "wildlife", "We saw some amazing wildlife at the wildlife park.", "Chúng mình thấy những loài động vật hoang dã tuyệt vời ở công viên.", { tag: "park", def: "the animals and birds living in a place" }),
      ],
      grammar: { title: "Talking about our planet", titleVi: "Nói về hành tinh của chúng ta", steps: [
        { step: "Step 1 · No a · Không dùng a", title: "Some words have no a", titleVi: "Một số từ không đi với a", formula: "There + is + a lot of + litter",
          arrows: [["a litter", "litter", "litter là danh từ không đếm được → không dùng a."], ["pollutions", "pollution", "pollution không thêm s."], ["There are litter", "There is litter", "Danh từ không đếm được → dùng is."]],
          en: "litter, pollution and wildlife have no a and no s.", vi: "litter, pollution, wildlife không có a và không thêm s.", image: img("litter"),
          examples: [["There is a lot of litter in the park.", "Có rất nhiều rác trong công viên."], ["The river is full of pollution.", "Dòng sông đầy ô nhiễm."]] },
        { step: "Step 2 · Can damage · Có thể gây hại", title: "What can hurt the planet?", titleVi: "Điều gì có thể gây hại hành tinh?", formula: "Pollution + can + damage + the environment",
          arrows: [["damage", "can damage", "Có thể xảy ra → thêm can phía trước."], ["can damages", "can damage", "Sau can, động từ giữ nguyên."]],
          en: "Use can + verb to say what is possible.", vi: "Dùng can + động từ để nói điều có thể xảy ra.", image: img("damage"),
          examples: [["Pollution can damage the environment.", "Ô nhiễm có thể gây hại cho môi trường."], ["Litter can hurt the wildlife.", "Rác có thể làm hại động vật hoang dã."]] },
        { step: "Step 3 · What is it? · Định nghĩa", title: "Say what a word means", titleVi: "Giải thích nghĩa của từ", formula: "A garbage dump + is + a place + for garbage",
          arrows: [["garbage dump", "A garbage dump is …", "Bắt đầu bằng từ cần giải thích."], ["a place", "a place for people to leave garbage", "Nói nó là gì, rồi nói thêm."]],
          en: "Say what it is: a place, a thing or an animal.", vi: "Nói nó là gì: một nơi, một vật hay một con vật.", image: img("garbage-dump"),
          examples: [["A garbage dump is a place for people to leave garbage.", "Bãi rác là nơi người ta bỏ rác."], ["A planet is a large round object in space.", "Hành tinh là một vật thể tròn lớn trong vũ trụ."]] },
      ], slides: [
        { step: 1, image: img("litter"), top: "No a!", build: [["[who:There]", "có"], ["[be:is]", "là"], ["[plain:a lot of]", "rất nhiều"], ["[key:litter].", "rác"]], vi: "Có rất nhiều rác." },
        { step: 1, bad: "There are a lot of litters.", line: "[who:There] [be:is] [plain:a lot of] [key:litter].", vi: "litter không thêm s, dùng is." },
        { step: 1, image: img("pollution"), top: "Full of …", line: "[who:The river] [be:is] [plain:full of] [key:pollution].", vi: "Dòng sông đầy ô nhiễm." },
        { step: 2, image: img("damage"), top: "Can hurt", build: [["[who:Pollution]", "ô nhiễm"], ["[be:can]", "có thể"], ["[key:damage]", "gây hại"], ["[plain:the environment].", "môi trường"]], vi: "Ô nhiễm có thể gây hại cho môi trường." },
        { step: 2, pair: ["can damages", "can damage"], vi: "Sau can, động từ giữ nguyên.", say: "can damage" },
        { step: 2, image: img("wildlife"), line: "[who:Litter] [be:can] [key:hurt] [plain:the wildlife].", vi: "Rác có thể làm hại động vật hoang dã." },
        { step: 3, image: img("garbage-dump"), top: "What is it?", build: [["[who:A garbage dump]", "bãi rác"], ["[be:is]", "là"], ["[key:a place]", "một nơi"], ["[plain:for garbage].", "để bỏ rác"]], vi: "Bãi rác là nơi để bỏ rác." },
        { step: 3, image: img("planet"), line: "[who:Earth] [be:is] [plain:a] [key:planet].", vi: "Trái Đất là một hành tinh." },
        { step: 3, image: img("environment"), ask: { q: "[ask:What] [be:is] [who:the environment]?", a: "[who:It|be:’s] [key:the world around us]." }, vi: "Môi trường là gì?", aVi: "Là thế giới quanh chúng ta." },
        { step: 2, image: img("pollution"), ask: { q: "[ask:What] [be:can] [who:pollution] [key:do]?", a: "[who:It] [be:can] [key:damage] [plain:the environment]." }, vi: "Ô nhiễm có thể làm gì?", aVi: "Nó có thể gây hại cho môi trường." },
      ] },
      builder: {
        how: "Pick a word, then tap the sentence to hear what it means.", howVi: "Chọn một từ, rồi chạm vào câu để nghe nghĩa của nó.",
        pickers: [
          { label: "Pick a word", labelVi: "Chọn một từ", options: [
            { label: "litter", image: img("litter") }, { label: "pollution", image: img("pollution") },
            { label: "wildlife", image: img("wildlife") }, { label: "garbage dump", image: img("garbage-dump") }] },
        ],
        rows: [
          { pick: [0], q: "[ask:What] [be:is] [key:litter]?", a: "[who:It|be:’s] [plain:paper and other garbage on the ground].", qVi: "Litter là gì?", aVi: "Là giấy và rác khác vứt trên mặt đất." },
          { pick: [1], q: "[ask:What] [be:is] [key:pollution]?", a: "[who:It|be:’s] [plain:something that makes water, air or land dirty].", qVi: "Pollution là gì?", aVi: "Là thứ làm nước, không khí hoặc đất bị bẩn." },
          { pick: [2], q: "[ask:What] [be:is] [key:wildlife]?", a: "[who:It|be:’s] [plain:the animals and birds living in a place].", qVi: "Wildlife là gì?", aVi: "Là các loài vật và chim sống ở một nơi." },
          { pick: [3], q: "[ask:What] [be:is] [plain:a] [key:garbage dump]?", a: "[who:It|be:’s] [plain:a place for people to leave garbage].", qVi: "Garbage dump là gì?", aVi: "Là nơi người ta bỏ rác." },
        ],
        legend: [["ask", "What"], ["be", "is / ’s"], ["who", "it"], ["key", "the word"]],
      },
      oops: { wrong: "There are a lot of litters in the park.", right: "There is a lot of litter in the park.", tip: "litter has no s, and it takes is.", tipVi: "litter không thêm s và đi với is." },
    },

    /* ---------- Lesson 3 · Past progressive and simple past (page 40) ---------- */
    {
      id: "3", title: "When it happened", titleVi: "Khi chuyện xảy ra", sub: "Past progressive and simple past: an action that was stopped", subVi: "Quá khứ tiếp diễn và quá khứ đơn: một việc đang làm thì bị cắt ngang",
      stop: img("baseball-rain"), page: 40, cols: 4,
      words: [
        w("watch TV", "xem TV", "watch-tv", "We were watching TV when Dad came home.", "Chúng mình đang xem TV thì bố về.", { tag: "act" }),
        w("paint a fence", "sơn hàng rào", "paint-fence", "Steve was painting a fence when his friend came.", "Steve đang sơn hàng rào thì bạn cậu ấy đến.", { tag: "act" }),
        w("sleep", "ngủ", "sleep-doorbell", "I was sleeping when the doorbell rang.", "Mình đang ngủ thì chuông cửa reo.", { tag: "act" }),
        w("play baseball", "chơi bóng chày", "baseball-rain", "The children were playing baseball when it started to rain.", "Bọn trẻ đang chơi bóng chày thì trời bắt đầu mưa.", { tag: "act" }),
        w("climb a tree", "trèo cây", "climb-tree", "He was climbing a tree when he saw a bird’s nest.", "Cậu ấy đang trèo cây thì thấy một tổ chim.", { tag: "park" }),
        w("pick up litter", "nhặt rác", "pick-up-litter", "We were picking up litter when the TV crew arrived.", "Chúng mình đang nhặt rác thì đoàn truyền hình đến.", { tag: "litter" }),
        w("take a photo", "chụp ảnh", "take-photo", "She was taking a photo when a duck swam past.", "Cô ấy đang chụp ảnh thì một con vịt bơi ngang qua.", { tag: "river" }),
        w("buy ice cream", "mua kem", "buy-ice-cream", "They were buying ice cream when it started to rain.", "Họ đang mua kem thì trời bắt đầu mưa.", { tag: "park" }),
      ],
      grammar: { title: "Past progressive and simple past", titleVi: "Quá khứ tiếp diễn và quá khứ đơn", steps: [
        { step: "Step 1 · Was doing · Đang làm", title: "An action in the past", titleVi: "Việc đang diễn ra trong quá khứ", formula: "I / he / she + was + verb-ing\nwe / you / they + were + verb-ing",
          arrows: [["play", "was playing", "I, he, she, it → was + đuôi -ing."], ["play", "were playing", "we, you, they → were + đuôi -ing."], ["watch", "was watching", "Động từ thêm -ing."]],
          en: "Use was or were + -ing for an action in the past.", vi: "Dùng was / were + -ing cho việc đang diễn ra trong quá khứ.", image: img("watch-tv"),
          examples: [["I was sleeping.", "Mình đang ngủ."], ["The children were playing baseball.", "Bọn trẻ đang chơi bóng chày."]] },
        { step: "Step 2 · Then … · Thì…", title: "Something stopped it", titleVi: "Có chuyện cắt ngang", formula: "was / were + verb-ing + when + simple past",
          arrows: [["We were watching TV.", "We were watching TV when …", "Việc đang làm → thêm when."], ["Dad comes home.", "when Dad came home", "Việc cắt ngang → quá khứ đơn."]],
          en: "The long action uses -ing. The short action that stops it uses the simple past.", vi: "Việc dài dùng -ing. Việc ngắn cắt ngang dùng quá khứ đơn.", images: [img("watch-tv"), img("sleep-doorbell")],
          examples: [["We were watching TV when Dad came home.", "Chúng mình đang xem TV thì bố về."], ["I was sleeping when the doorbell rang.", "Mình đang ngủ thì chuông cửa reo."]] },
        { step: "Step 3 · Short action · Việc ngắn", title: "The simple past", titleVi: "Quá khứ đơn", formula: "come → came\nring → rang\nsee → saw\nstart → started",
          arrows: [["come", "came", "Động từ bất quy tắc: học thuộc."], ["start", "started", "Động từ có quy tắc: thêm -ed."]],
          en: "Many verbs change in the simple past. Some just add -ed.", vi: "Nhiều động từ đổi dạng ở quá khứ đơn. Một số chỉ thêm -ed.", image: img("baseball-rain"),
          examples: [["The children were playing baseball when it started to rain.", "Bọn trẻ đang chơi bóng chày thì trời bắt đầu mưa."], ["Emma was walking in the park when she saw some boys drop some litter.", "Emma đang đi dạo trong công viên thì thấy mấy cậu bé xả rác."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Ask what someone was doing", titleVi: "Hỏi ai đó đang làm gì", formula: "What + were + you + doing + when …?",
          arrows: [["you were doing", "were you doing?", "Câu hỏi → đưa were lên trước you."], ["What …?", "I was + verb-ing.", "Trả lời bằng was / were + -ing."]],
          en: "Put was or were before the person to ask.", vi: "Đưa was / were lên trước chủ ngữ để hỏi.", image: img("take-photo"),
          examples: [["What were you doing when it started to rain?", "Bạn đang làm gì thì trời bắt đầu mưa?"], ["I was taking a photo.", "Mình đang chụp ảnh."]] },
      ], slides: [
        { step: 1, image: img("sleep-doorbell"), top: "One person", build: [["[who:I]", "mình"], ["[be:was]", "đang"], ["[key:sleep|plain:ing].", "ngủ"]], vi: "Mình đang ngủ." },
        { step: 1, image: img("baseball-rain"), top: "Many people", build: [["[who:The children]", "bọn trẻ"], ["[be:were]", "đang"], ["[key:play|plain:ing]", "chơi"], ["[plain:baseball].", "bóng chày"]], vi: "Bọn trẻ đang chơi bóng chày." },
        { step: 1, pair: ["play", "was playing / were playing"], vi: "I, he, she → was · we, you, they → were", say: "was playing. were playing." },
        { step: 2, images: [img("watch-tv"), img("sleep-doorbell")], top: "Long, then short", build: [["[who:We] [be:were] [key:watching] [plain:TV]", "chúng mình đang xem TV"], ["[ask:when]", "thì"], ["[who:Dad] [key:came] [plain:home].", "bố về"]], vi: "Chúng mình đang xem TV thì bố về." },
        { step: 2, image: img("sleep-doorbell"), line: "[who:I] [be:was] [key:sleeping] [ask:when] [who:the doorbell] [key:rang].", vi: "Mình đang ngủ thì chuông cửa reo." },
        { step: 2, bad: "I slept when the doorbell was ringing.", line: "[who:I] [be:was] [key:sleeping] [ask:when] [who:the doorbell] [key:rang].", vi: "Việc dài (ngủ) dùng -ing, việc ngắn (chuông reo) dùng quá khứ đơn." },
        { step: 3, pair: ["come", "came"], vi: "đến → đã đến", say: "come. came." },
        { step: 3, pair: ["ring", "rang"], vi: "reo → đã reo", say: "ring. rang." },
        { step: 3, image: img("baseball-rain"), line: "[ask:when] [who:it] [key:started] [plain:to rain]", vi: "thì trời bắt đầu mưa (start → started)" },
        { step: 4, image: img("take-photo"), top: "Ask", build: [["[ask:What]", "gì"], ["[be:were]", "đang"], ["[who:you]", "bạn"], ["[key:doing]", "làm"], ["[ask:when] [plain:it started to rain]?", "thì trời bắt đầu mưa"]], vi: "Bạn đang làm gì thì trời bắt đầu mưa?" },
        { step: 4, image: img("take-photo"), ask: { q: "[ask:What] [be:were] [who:you] [key:doing]?", a: "[who:I] [be:was] [key:taking] [plain:a photo]." }, vi: "Bạn đang làm gì?", aVi: "Mình đang chụp ảnh." },
        { step: 2, image: img("pick-up-litter"), ask: { q: "[who:We] [be:were] [key:picking up] [plain:litter] [ask:when] [plain:the TV crew] …", a: "[plain:the TV crew] [key:arrived]." }, vi: "Chúng mình đang nhặt rác thì đoàn truyền hình…", aVi: "…đến (arrive → arrived)." },
      ] },
      builder: {
        how: "Pick a person and an action, then tap a sentence to hear it. It started to rain!", howVi: "Chọn người và việc đang làm, rồi chạm vào câu để nghe. Trời bắt đầu mưa!",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "I" }, { label: "We" }] },
          { label: "What were you doing?", labelVi: "Bạn đang làm gì?", options: [
            { label: "climb a tree", image: img("climb-tree") }, { label: "take a photo", image: img("take-photo") },
            { label: "buy ice cream", image: img("buy-ice-cream") }, { label: "pick up litter", image: img("pick-up-litter") }] },
        ],
        rows: [
          ["climbing a tree", "trèo cây", "climb-tree"], ["taking a photo", "chụp ảnh", "take-photo"],
          ["buying ice cream", "mua kem", "buy-ice-cream"], ["picking up litter", "nhặt rác", "pick-up-litter"],
        ].flatMap(([act, av, pic], j) => [
          { pick: [0, j], image: img(pic), q: "[ask:What] [be:were] [who:you] [key:doing] [ask:when] [plain:it started to rain]?", a: `[who:I] [be:was] [key:${act}].`, qVi: "Bạn đang làm gì thì trời bắt đầu mưa?", aVi: `Mình đang ${av}.` },
          { pick: [1, j], image: img(pic), q: "[ask:What] [be:were] [who:you] [key:doing] [ask:when] [plain:it started to rain]?", a: `[who:We] [be:were] [key:${act}].`, qVi: "Các bạn đang làm gì thì trời bắt đầu mưa?", aVi: `Chúng mình đang ${av}.` },
        ]),
        legend: [["ask", "What / when"], ["be", "was / were"], ["who", "the person"], ["key", "verb + ing"]],
      },
      oops: { wrong: "We were watch TV when Dad came home.", right: "We were watching TV when Dad came home.", tip: "After was or were, the verb ends in -ing.", tipVi: "Sau was / were, động từ thêm -ing." },
    },

    /* ---------- Lesson 4 · used to (page 41) ---------- */
    {
      id: "4", title: "Then and now", titleVi: "Ngày xưa và bây giờ", sub: "used to: how things were before, and how they are now", subVi: "used to: mọi thứ ngày trước thế nào, và bây giờ ra sao",
      stop: img("park-now"), page: 41, cols: 4,
      words: [
        w("horrible", "kinh khủng, tệ hại", "park-then", "The park used to look horrible.", "Công viên trước đây trông thật tệ.", { tag: "litter" }),
        w("clean and beautiful", "sạch và đẹp", "park-now", "Now the park is clean and beautiful.", "Bây giờ công viên sạch và đẹp.", { tag: "park" }),
        w("the local people", "người dân địa phương", "local-people", "The local people worked together on the weekend.", "Người dân địa phương đã cùng nhau làm việc vào cuối tuần.", { tag: "act" }),
        w("a nice place", "một nơi tốt đẹp", "nice-place", "Now the local children have a nice place to play.", "Bây giờ trẻ em địa phương có một nơi tốt để chơi.", { tag: "park" }),
        w("watch cartoons", "xem phim hoạt hình", "cartoons", "She used to watch cartoons.", "Cô ấy từng hay xem phim hoạt hình.", { tag: "act" }),
        w("read books", "đọc sách", "books", "She used to read books with lots of pictures.", "Cô ấy từng hay đọc sách nhiều tranh.", { tag: "act" }),
        w("apples", "quả táo", "apples", "She used to like apples.", "Cô ấy từng thích táo.", { tag: "sky" }),
        w("bananas", "quả chuối", "bananas", "Now she likes bananas.", "Bây giờ cô ấy thích chuối.", { tag: "sky" }),
      ],
      grammar: { title: "used to", titleVi: "used to (đã từng)", steps: [
        { step: "Step 1 · There used to be · Đã từng có", title: "How a place was before", titleVi: "Một nơi ngày trước thế nào", formula: "There + used to be + lots of litter + here",
          arrows: [["There is litter here.", "There used to be litter here.", "Trước đây có, bây giờ không còn → used to be."], ["looks horrible", "used to look horrible", "used to + động từ nguyên mẫu."]],
          en: "Use used to for things that were true before, but not now.", vi: "Dùng used to cho điều đúng trước đây nhưng bây giờ không còn.", image: img("park-then"),
          examples: [["There used to be lots of litter here.", "Trước đây ở đây có rất nhiều rác."], ["The park used to look horrible.", "Công viên trước đây trông thật tệ."]] },
        { step: "Step 2 · Habits · Thói quen cũ", title: "What someone did before", titleVi: "Việc ai đó hay làm trước đây", formula: "She + used to + watch + cartoons",
          arrows: [["She watches cartoons.", "She used to watch cartoons.", "Thói quen cũ → used to."], ["watches", "used to watch", "Sau used to, bỏ s, giữ nguyên động từ."]],
          en: "used to + verb is the same for every person.", vi: "used to + động từ giống nhau cho mọi ngôi.", image: img("cartoons"),
          examples: [["She used to watch cartoons.", "Cô ấy từng hay xem phim hoạt hình."], ["She used to read books with lots of pictures.", "Cô ấy từng hay đọc sách nhiều tranh."]] },
        { step: "Step 3 · Then and now · Xưa và nay", title: "Then … now …", titleVi: "Ngày xưa… bây giờ…", formula: "She + used to + like apples.\nNow + she + likes + bananas.",
          arrows: [["then", "used to like", "Ngày xưa → used to + động từ."], ["now", "likes", "Bây giờ → hiện tại đơn (thêm s với she)."]],
          en: "Then: used to. Now: the simple present.", vi: "Xưa: used to. Nay: thì hiện tại đơn.", images: [img("apples"), img("bananas")],
          examples: [["She used to like apples. Now she likes bananas.", "Cô ấy từng thích táo. Bây giờ cô ấy thích chuối."], ["The park used to look horrible. Now it’s clean and beautiful.", "Công viên từng trông thật tệ. Bây giờ nó sạch và đẹp."]] },
      ], slides: [
        { step: 1, image: img("park-then"), top: "Before", build: [["[who:There]", "đã"], ["[be:used to be]", "từng có"], ["[plain:lots of]", "rất nhiều"], ["[key:litter]", "rác"], ["[plain:here].", "ở đây"]], vi: "Trước đây ở đây có rất nhiều rác." },
        { step: 1, image: img("park-then"), line: "[who:The park] [be:used to] [key:look] [plain:horrible].", vi: "Công viên trước đây trông thật tệ." },
        { step: 1, bad: "The park used to looked horrible.", line: "[who:The park] [be:used to] [key:look] [plain:horrible].", vi: "Sau used to là động từ nguyên mẫu." },
        { step: 2, image: img("cartoons"), top: "Old habit", build: [["[who:She]", "cô ấy"], ["[be:used to]", "từng hay"], ["[key:watch]", "xem"], ["[plain:cartoons].", "phim hoạt hình"]], vi: "Cô ấy từng hay xem phim hoạt hình." },
        { step: 2, pair: ["watches", "used to watch"], vi: "bây giờ → ngày xưa", say: "watches. used to watch." },
        { step: 2, image: img("books"), line: "[who:She] [be:used to] [key:read] [plain:books].", vi: "Cô ấy từng hay đọc sách." },
        { step: 3, images: [img("apples"), img("bananas")], line: "[who:She] [be:used to] [key:like] [plain:apples].", line2: "[plain:Now] [who:she] [key:like|plain:s] [plain:bananas].", vi: "Xưa thích táo, nay thích chuối." },
        { step: 3, images: [img("park-then"), img("park-now")], line: "[plain:Now] [who:it|be:’s] [key:clean and beautiful].", vi: "Bây giờ nó sạch và đẹp." },
        { step: 1, image: img("park-then"), ask: { q: "[ask:What] [be:did] [who:the park] [key:use to look like]?", a: "[who:It] [be:used to] [key:look] [plain:horrible]." }, vi: "Trước đây công viên trông thế nào?", aVi: "Nó từng trông thật tệ." },
        { step: 3, image: img("bananas"), ask: { q: "[ask:What] [be:does] [who:she] [key:like] [plain:now]?", a: "[plain:Now] [who:she] [key:likes] [plain:bananas]." }, vi: "Bây giờ cô ấy thích gì?", aVi: "Bây giờ cô ấy thích chuối." },
      ] },
      /* the signature of this lesson: a then-and-now switch on the same place or person */
      thenNow: [
        { then: img("park-then"), now: img("park-now"), was: "The park used to look horrible.", wasVi: "Công viên từng trông thật tệ.", is: "Now it’s clean and beautiful.", isVi: "Bây giờ nó sạch và đẹp." },
        { then: img("park-then"), now: img("nice-place"), was: "There used to be lots of litter here.", wasVi: "Trước đây ở đây có rất nhiều rác.", is: "Now the children have a nice place to play.", isVi: "Bây giờ bọn trẻ có nơi tốt để chơi." },
        { then: img("apples"), now: img("bananas"), was: "She used to like apples.", wasVi: "Cô ấy từng thích táo.", is: "Now she likes bananas.", isVi: "Bây giờ cô ấy thích chuối." },
        { then: img("cartoons"), now: img("books"), was: "She used to watch cartoons.", wasVi: "Cô ấy từng hay xem phim hoạt hình.", is: "Now she reads books.", isVi: "Bây giờ cô ấy đọc sách." },
      ],
      oops: { wrong: "There use to be lots of litter here.", right: "There used to be lots of litter here.", tip: "Write used to, with d, for the past.", tipVi: "Viết used to (có d) khi nói về quá khứ." },
    },

    /* ---------- Lesson 5 · Reading: an eco home (page 42) ---------- */
    {
      id: "5", title: "An amazing eco home", titleVi: "Ngôi nhà sinh thái tuyệt vời", sub: "Glenn and Kathy live in a house that helps the planet", subVi: "Glenn và Kathy sống trong một ngôi nhà giúp ích cho hành tinh",
      stop: img("eco-home"), page: 42, cols: 3,
      words: [
        w("an eco home", "ngôi nhà sinh thái", "eco-home", "Glenn and Kathy live in an eco home.", "Glenn và Kathy sống trong một ngôi nhà sinh thái.", { tag: "park" }),
        w("harm the environment", "gây hại cho môi trường", "harm", "Eco homes don’t harm the environment.", "Nhà sinh thái không gây hại cho môi trường.", { tag: "litter" }),
        w("coal and oil", "than đá và dầu", "coal-oil", "They don’t use coal or oil.", "Họ không dùng than đá hay dầu.", { tag: "litter" }),
        w("underground", "dưới mặt đất", "underground", "Most of the house is underground.", "Phần lớn ngôi nhà nằm dưới mặt đất.", { tag: "park" }),
        w("recycled materials", "vật liệu tái chế", "recycled", "He used recycled materials to build it.", "Anh ấy dùng vật liệu tái chế để xây nó.", { tag: "act" }),
        w("grow vegetables", "trồng rau", "vegetables-roof", "They grow vegetables on top of the house.", "Họ trồng rau trên nóc nhà.", { tag: "park" }),
      ],
      reading: {
        title: "Glenn and Kathy’s eco home", titleVi: "Ngôi nhà sinh thái của Glenn và Kathy",
        source: "Retold in short sentences from Student Book page 42.",
        paras: [
          { image: img("eco-home"), en: "Glenn and his wife, Kathy, live in an eco home in California, USA. Eco homes don’t harm the environment.", vi: "Glenn và vợ là Kathy sống trong một ngôi nhà sinh thái ở California, Mỹ. Nhà sinh thái không gây hại cho môi trường." },
          { image: img("coal-oil"), en: "They use alternative energy. They don’t use fossil fuels like coal or oil, so they don’t make dangerous gases.", vi: "Họ dùng năng lượng thay thế. Họ không dùng nhiên liệu hóa thạch như than hay dầu, nên không thải ra khí độc hại." },
          { image: img("underground"), en: "The house looks like a house from a movie. Most of it is underground, and it was very cheap to build.", vi: "Ngôi nhà trông như nhà trong phim. Phần lớn nằm dưới mặt đất, và xây rất rẻ." },
          { image: img("vegetables-roof"), en: "They get water from a well, and they grow vegetables in the soil on top of the house.", vi: "Họ lấy nước từ giếng và trồng rau trong lớp đất trên nóc nhà." },
          { image: img("recycled"), en: "Glenn was reading a book about underground homes when he decided to build his own. He used recycled materials.", vi: "Glenn đang đọc một cuốn sách về nhà dưới đất thì quyết định tự xây nhà. Anh ấy dùng vật liệu tái chế." },
        ],
      },
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Don’t · Không", title: "What eco homes don’t do", titleVi: "Nhà sinh thái không làm gì", formula: "Eco homes + don’t + harm + the environment",
          arrows: [["Eco homes harm", "Eco homes don’t harm", "Phủ định → thêm don’t trước động từ."], ["don’t harms", "don’t harm", "Sau don’t, động từ giữ nguyên."]],
          en: "Use don’t + verb to say no.", vi: "Dùng don’t + động từ để phủ định.", image: img("harm"),
          examples: [["Eco homes don’t harm the environment.", "Nhà sinh thái không gây hại cho môi trường."], ["They don’t use coal or oil.", "Họ không dùng than hay dầu."]] },
        { step: "Step 2 · Looks like · Trông giống", title: "Say what it looks like", titleVi: "Nói nó trông giống gì", formula: "It + looks like + a house from a movie",
          arrows: [["It is like a movie house.", "It looks like a house from a movie.", "Trông giống → looks like + một vật."], ["look like", "looks like", "Với it → looks thêm s."]],
          en: "Use looks like + a thing.", vi: "Dùng looks like + một vật.", image: img("underground"),
          examples: [["It looks like a house from a movie.", "Nó trông giống ngôi nhà trong phim."]] },
        { step: "Step 3 · So · Nên", title: "Say the result", titleVi: "Nói kết quả", formula: "They don’t use oil, + so + they don’t make dangerous gases",
          arrows: [["They don’t use oil. They don’t make gases.", "They don’t use oil, so they don’t make gases.", "Hai câu → nối bằng so."], ["They don’t make gases.", "so they don’t make gases", "so đứng trước phần kết quả."]],
          en: "so tells you what happens next.", vi: "so cho biết kết quả.", image: img("coal-oil"),
          examples: [["They don’t use oil, so they don’t make dangerous gases.", "Họ không dùng dầu nên không thải khí độc hại."]] },
      ], slides: [
        { step: 1, image: img("harm"), top: "Not bad for the planet", build: [["[who:Eco homes]", "nhà sinh thái"], ["[be:don’t]", "không"], ["[key:harm]", "gây hại"], ["[plain:the environment].", "môi trường"]], vi: "Nhà sinh thái không gây hại cho môi trường." },
        { step: 1, image: img("coal-oil"), line: "[who:They] [be:don’t] [key:use] [plain:coal or oil].", vi: "Họ không dùng than hay dầu." },
        { step: 2, image: img("underground"), top: "Like a movie", build: [["[who:It]", "nó"], ["[be:looks like]", "trông giống"], ["[key:a house from a movie].", "ngôi nhà trong phim"]], vi: "Nó trông giống ngôi nhà trong phim." },
        { step: 3, image: img("coal-oil"), line: "[who:They] [be:don’t] [key:use] [plain:oil],", line2: "[ask:so] [key:no] [plain:dangerous gases].", vi: "Họ không dùng dầu nên không thải khí độc hại." },
        { step: 1, image: img("vegetables-roof"), ask: { q: "[ask:Where] [be:do] [who:they] [key:grow] [plain:vegetables]?", a: "[key:On top of the house]!" }, vi: "Họ trồng rau ở đâu?", aVi: "Trên nóc nhà!" },
        { step: 2, image: img("eco-home"), ask: { q: "[ask:What] [be:does] [who:the house] [key:look like]?", a: "[who:It] [be:looks like] [key:a house from a movie]." }, vi: "Ngôi nhà trông giống gì?", aVi: "Nó trông giống ngôi nhà trong phim." },
      ] },
      oops: { wrong: "Eco homes doesn’t harm the environment.", right: "Eco homes don’t harm the environment.", tip: "Many things: use don’t.", tipVi: "Chủ ngữ số nhiều: dùng don’t." },
    },

    /* ---------- Lesson 6 · Words from the text, listening and speaking (page 43) ---------- */
    {
      id: "6", title: "Saving energy", titleVi: "Tiết kiệm năng lượng", sub: "Words from the eco-home text, then: how do you help the planet?", subVi: "Từ trong bài đọc, rồi: em giúp hành tinh thế nào?",
      stop: img("skylight"), page: 43, cols: 4,
      words: [
        w("fossil fuels", "nhiên liệu hóa thạch", "fossil-fuels", "Coal and oil are fossil fuels.", "Than đá và dầu là nhiên liệu hóa thạch.", { tag: "litter", def: "materials we can burn to make electricity, for example coal or oil" }),
        w("alternative energy", "năng lượng thay thế", "alternative-energy", "Wind and sun power are alternative energy.", "Năng lượng gió và mặt trời là năng lượng thay thế.", { tag: "sky", def: "a way of making electricity from wind, sun or water power" }),
        w("beam", "xà nhà", "beam", "The roof sits on big wooden beams.", "Mái nhà đặt trên những thanh xà gỗ lớn.", { tag: "act", def: "a long, thick piece of wood you use to hold up a roof" }),
        w("skylight", "cửa sổ trên mái", "skylight", "The skylight lets light into the house.", "Cửa sổ trên mái cho ánh sáng vào nhà.", { tag: "sky", def: "a window in the roof to let light in" }),
        w("mud", "bùn", "mud", "They used wood and mud to build the walls.", "Họ dùng gỗ và bùn để xây tường.", { tag: "park", def: "soft, wet earth" }),
        w("well", "cái giếng", "well", "They get fresh water from a well.", "Họ lấy nước sạch từ giếng.", { tag: "river", def: "a hole in the ground where you can get fresh water" }),
        w("save water", "tiết kiệm nước", "save-water", "I save water. I turn off the faucet.", "Mình tiết kiệm nước. Mình khóa vòi nước.", { tag: "river" }),
        w("save electricity", "tiết kiệm điện", "save-electricity", "I save electricity. I turn off the lights.", "Mình tiết kiệm điện. Mình tắt đèn.", { tag: "sky" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Ask about good habits", titleVi: "Hỏi về thói quen tốt", formula: "Do + you + save water?",
          arrows: [["You save water.", "Do you save water?", "Câu hỏi → thêm Do ở đầu."], ["Do you saves", "Do you save", "Sau Do, động từ giữ nguyên."]],
          en: "Ask Do you …? about things you do.", vi: "Hỏi Do you …? về việc bạn thường làm.", image: img("save-water"),
          examples: [["Do you save water?", "Bạn có tiết kiệm nước không?"], ["Do you travel by bus?", "Bạn có đi xe buýt không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "Yes, I do. / No, I don’t.", titleVi: "Có. / Không.", formula: "Yes, + I + do.\nNo, + I + don’t.",
          arrows: [["Do you save water?", "Yes, I do.", "Có → Yes, I do."], ["Do you travel by bus?", "No, I don’t.", "Không → No, I don’t."]],
          en: "Answer with do or don’t. Then say more.", vi: "Trả lời bằng do hoặc don’t, rồi nói thêm.", image: img("save-electricity"),
          examples: [["Yes, I do. I turn off the lights.", "Có. Mình tắt đèn."], ["No, I don’t. I go by car.", "Không. Mình đi ô tô."]] },
        { step: "Step 3 · What is it? · Định nghĩa", title: "Explain a word", titleVi: "Giải thích một từ", formula: "A well + is + a hole in the ground + where + you can get fresh water",
          arrows: [["a well", "A well is a hole in the ground", "Bắt đầu bằng từ cần giải thích."], ["You can get water there.", "where you can get water", "Nói về nơi chốn → dùng where."]],
          en: "Use where for a place.", vi: "Dùng where khi nói về một nơi.", image: img("well"),
          examples: [["A well is a hole in the ground where you can get fresh water.", "Giếng là một cái hố dưới đất, nơi bạn lấy được nước sạch."], ["A skylight is a window in the roof.", "Cửa sổ mái là cửa sổ trên mái nhà."]] },
      ], slides: [
        { step: 1, image: img("save-water"), top: "Ask", build: [["[be:Do]", "có… không"], ["[who:you]", "bạn"], ["[key:save water]?", "tiết kiệm nước"]], vi: "Bạn có tiết kiệm nước không?" },
        { step: 2, image: img("save-electricity"), top: "Yes!", build: [["[plain:Yes,] [who:I] [be:do].", "có"], ["[who:I] [key:turn off] [plain:the lights].", "mình tắt đèn"]], vi: "Có. Mình tắt đèn." },
        { step: 2, image: img("travel-bus"), top: "No", line: "[plain:No,] [who:I] [be:don’t].", vi: "Không." },
        { step: 3, image: img("well"), top: "A place", build: [["[who:A well]", "giếng"], ["[be:is]", "là"], ["[key:a hole in the ground]", "một cái hố dưới đất"], ["[ask:where] [plain:you can get fresh water].", "nơi bạn lấy nước sạch"]], vi: "Giếng là cái hố dưới đất, nơi lấy nước sạch." },
        { step: 3, image: img("skylight"), line: "[who:A skylight] [be:is] [key:a window] [plain:in the roof].", vi: "Cửa sổ mái là cửa sổ trên mái nhà." },
        { step: 1, image: img("pick-up-litter"), ask: { q: "[be:Do] [who:you] [key:pick up] [plain:litter]?", a: "[plain:Yes,] [who:I] [be:do]." }, vi: "Bạn có nhặt rác không?", aVi: "Có." },
        { step: 3, image: img("mud"), ask: { q: "[ask:What] [be:is] [key:mud]?", a: "[who:It|be:’s] [key:soft, wet earth]." }, vi: "Bùn là gì?", aVi: "Là đất mềm và ướt." },
      ] },
      builder: {
        how: "Pick a good habit and yes or no, then tap a line to hear it.", howVi: "Chọn một thói quen tốt và có hay không, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Good for the planet", labelVi: "Tốt cho hành tinh", options: [
            { label: "save water", image: img("save-water") }, { label: "save electricity", image: img("save-electricity") },
            { label: "travel by bus", image: img("travel-bus") }, { label: "pick up litter", image: img("pick-up-litter") }] },
          { label: "Do you?", labelVi: "Bạn có không?", options: [{ label: "Yes" }, { label: "No" }] },
        ],
        rows: [
          ["save water", "tiết kiệm nước", "I turn off the faucet.", "Mình khóa vòi nước.", "I take long showers.", "Mình tắm rất lâu."],
          ["save electricity", "tiết kiệm điện", "I turn off the lights.", "Mình tắt đèn.", "I leave the lights on.", "Mình để đèn sáng."],
          ["travel by bus", "đi xe buýt", "I go to school by bus.", "Mình đi học bằng xe buýt.", "I go by car.", "Mình đi ô tô."],
          ["pick up litter", "nhặt rác", "I pick it up in the park.", "Mình nhặt rác trong công viên.", "But I put my litter in the garbage can.", "Nhưng mình bỏ rác vào thùng."],
        ].flatMap(([act, av, yes, yv, no, nv], i) => [
          { pick: [i, 0], q: `[be:Do] [who:you] [key:${act}]?`, a: `[plain:Yes,] [who:I] [be:do]. [plain:${yes}]`, qVi: `Bạn có ${av} không?`, aVi: `Có. ${yv}` },
          { pick: [i, 1], q: `[be:Do] [who:you] [key:${act}]?`, a: `[plain:No,] [who:I] [be:don’t]. [plain:${no}]`, qVi: `Bạn có ${av} không?`, aVi: `Không. ${nv}` },
        ]),
        legend: [["be", "do / don’t"], ["who", "you / I"], ["key", "the good habit"]],
      },
      oops: { wrong: "Do you save water? Yes, I save.", right: "Do you save water? Yes, I do.", tip: "Answer a Do you …? question with do or don’t.", tipVi: "Trả lời câu Do you …? bằng do hoặc don’t." },
    },

    /* ---------- Lesson 7 · Writing: compound sentences (page 44) ---------- */
    {
      id: "7", title: "Eco cabins", titleVi: "Những căn nhà gỗ sinh thái", sub: "An advert for eco cabins: join two sentences with and, or, so and because", subVi: "Quảng cáo nhà gỗ sinh thái: nối hai câu bằng and, or, so và because",
      stop: img("cabin"), page: 44, cols: 4,
      words: [
        w("a cabin", "căn nhà gỗ nhỏ", "cabin", "The cabins are beautiful buildings.", "Những căn nhà gỗ rất đẹp.", { tag: "park" }),
        w("the mountains", "núi non", "mountains", "You can walk in the mountains near the cabin.", "Bạn có thể đi bộ trên núi gần căn nhà gỗ.", { tag: "park" }),
        w("a boat trip", "chuyến đi thuyền", "boat-trip", "Enjoy a boat trip on the lake.", "Hãy tận hưởng chuyến đi thuyền trên hồ.", { tag: "river" }),
        w("a waterfall", "thác nước", "waterfall", "You can see the amazing waterfalls.", "Bạn có thể ngắm những thác nước tuyệt đẹp.", { tag: "river" }),
        w("a cave", "hang động", "cave", "Years ago, people used to live in the caves.", "Nhiều năm trước, người ta từng sống trong hang.", { tag: "act" }),
        w("a vacation", "kỳ nghỉ", "vacation", "You can have a great vacation and enjoy nature.", "Bạn có thể có một kỳ nghỉ tuyệt vời và tận hưởng thiên nhiên.", { tag: "sky" }),
        w("chemicals", "hóa chất", "chemicals", "We don’t use chemicals to clean the rooms.", "Chúng tôi không dùng hóa chất để lau dọn phòng.", { tag: "litter" }),
        w("pollute", "làm ô nhiễm", "cars-pollute", "Cars pollute the environment.", "Xe ô tô làm ô nhiễm môi trường.", { tag: "litter" }),
      ],
      grammar: { title: "Compound sentences", titleVi: "Câu ghép", steps: [
        { step: "Step 1 · and · và", title: "Add another idea", titleVi: "Thêm một ý nữa", formula: "sentence 1 + and + sentence 2",
          arrows: [["You can walk in the mountains.", "You can walk in the mountains and …", "Thêm ý → dùng and."], ["You can see wildlife.", "… and see lots of wildlife.", "Hai ý thành một câu."]],
          en: "and adds one more idea.", vi: "and thêm một ý nữa.", image: img("mountains"),
          examples: [["You can walk in the mountains and see lots of wildlife.", "Bạn có thể đi bộ trên núi và ngắm nhiều động vật hoang dã."]] },
        { step: "Step 2 · or · hoặc", title: "Give a choice", titleVi: "Đưa ra lựa chọn", formula: "sentence 1 + or + sentence 2",
          arrows: [["Enjoy a boat trip.", "Enjoy a boat trip or …", "Hai lựa chọn → dùng or."], ["Visit the caves.", "… or visit the beautiful caves.", "Chọn một trong hai."]],
          en: "or gives a choice.", vi: "or đưa ra lựa chọn.", images: [img("boat-trip"), img("cave")],
          examples: [["Enjoy a boat trip on the lake or visit the beautiful caves.", "Hãy đi thuyền trên hồ hoặc thăm những hang động đẹp."]] },
        { step: "Step 3 · so · nên", title: "Say the result", titleVi: "Nói kết quả", formula: "reason + , so + result",
          arrows: [["There are skylights in the roof.", "There are skylights in the roof, so …", "Nguyên nhân trước, so sau."], ["We save electricity.", "… so we save electricity.", "Phần sau là kết quả."]],
          en: "so tells you the result.", vi: "so cho biết kết quả.", image: img("skylight"),
          examples: [["There are skylights in the roof, so we save electricity.", "Trên mái có cửa sổ nên chúng tôi tiết kiệm được điện."]] },
        { step: "Step 4 · because · vì", title: "Say the reason", titleVi: "Nói lý do", formula: "result + because + reason",
          arrows: [["We don’t use chemicals.", "We don’t use chemicals because …", "Kết quả trước, because sau."], ["We don’t want to pollute the lake.", "… because we don’t want to pollute the lake.", "Phần sau là lý do."]],
          en: "because tells you why.", vi: "because cho biết lý do.", image: img("chemicals"),
          examples: [["We don’t use chemicals because we don’t want to pollute the lake.", "Chúng tôi không dùng hóa chất vì không muốn làm ô nhiễm hồ."], ["He rides his bike to work because it doesn’t damage the environment.", "Anh ấy đạp xe đi làm vì việc đó không gây hại môi trường."]] },
      ], slides: [
        { step: 1, image: img("mountains"), top: "and", build: [["[who:You] [be:can] [key:walk] [plain:in the mountains]", "bạn có thể đi bộ trên núi"], ["[ask:and]", "và"], ["[key:see] [plain:lots of wildlife].", "ngắm nhiều động vật hoang dã"]], vi: "Bạn có thể đi bộ trên núi và ngắm nhiều động vật." },
        { step: 2, images: [img("boat-trip"), img("cave")], top: "or", build: [["[key:Enjoy] [plain:a boat trip]", "hãy đi thuyền"], ["[ask:or]", "hoặc"], ["[key:visit] [plain:the caves].", "thăm hang động"]], vi: "Hãy đi thuyền hoặc thăm hang động." },
        { step: 3, image: img("skylight"), top: "so", build: [["[who:There] [be:are] [plain:skylights in the roof],", "trên mái có cửa sổ"], ["[ask:so]", "nên"], ["[who:we] [key:save] [plain:electricity].", "chúng tôi tiết kiệm điện"]], vi: "Trên mái có cửa sổ nên chúng tôi tiết kiệm điện." },
        { step: 4, image: img("chemicals"), top: "because", build: [["[who:We] [be:don’t] [key:use] [plain:chemicals]", "chúng tôi không dùng hóa chất"], ["[ask:because]", "vì"], ["[who:we] [be:don’t] [key:want] [plain:to pollute the lake].", "không muốn làm ô nhiễm hồ"]], vi: "Chúng tôi không dùng hóa chất vì không muốn làm ô nhiễm hồ." },
        { step: 3, pair: ["so = result", "because = reason"], vi: "so → kết quả · because → lý do", say: "so. because." },
        { step: 4, bad: "We grow vegetables so it’s healthy and cheap.", line: "[who:We] [key:grow] [plain:vegetables] [ask:because] [who:it|be:’s] [plain:healthy and cheap].", vi: "Phần sau là lý do → dùng because." },
        { step: 3, image: img("litter"), ask: { q: "[plain:There was a lot of litter in the park,] [ask:___] [plain:we picked it up.]", a: "[ask:so]" }, vi: "Điền and, or, so hay because?", aVi: "so (kết quả)" },
        { step: 4, image: img("cars-pollute"), ask: { q: "[plain:I ride my bike] [ask:___] [plain:cars pollute the environment.]", a: "[ask:because]" }, vi: "Điền and, or, so hay because?", aVi: "because (lý do)" },
      ] },
      /* match the two halves (from the matching task on page 44, adapted) */
      join: [
        { a: "There was a lot of litter in the park,", word: "so", b: "we decided to pick it up.", vi: "Công viên có nhiều rác nên chúng mình quyết định nhặt." },
        { a: "He rides his bike to work", word: "because", b: "it doesn’t damage the environment.", vi: "Anh ấy đạp xe đi làm vì việc đó không gây hại môi trường." },
        { a: "We grow our own vegetables", word: "because", b: "it’s healthy and cheap.", vi: "Chúng mình tự trồng rau vì vừa tốt cho sức khỏe vừa rẻ." },
        { a: "There is a skylight in the roof,", word: "so", b: "the house is very bright in the daytime.", vi: "Trên mái có cửa sổ nên ban ngày nhà rất sáng." },
        { a: "You can walk in the mountains", word: "and", b: "see lots of local wildlife.", vi: "Bạn có thể đi bộ trên núi và ngắm nhiều động vật hoang dã." },
        { a: "Enjoy a boat trip on the lake", word: "or", b: "visit the beautiful caves.", vi: "Hãy đi thuyền trên hồ hoặc thăm những hang động đẹp." },
      ],
      oops: { wrong: "We grow vegetables so it’s healthy and cheap.", right: "We grow vegetables because it’s healthy and cheap.", tip: "because gives the reason; so gives the result.", tipVi: "because nêu lý do; so nêu kết quả." },
    },

    /* ---------- Lesson 8 · Song and review (page 45) ---------- */
    {
      id: "8", title: "We can save our planet", titleVi: "Chúng ta có thể cứu hành tinh", sub: "The unit song, and our promises for the planet", subVi: "Bài hát của bài học, và lời hứa bảo vệ hành tinh",
      stop: img("save-planet"), page: 45, cols: 4,
      words: [
        w("the sun", "mặt trời", "sun", "The sun shines every day.", "Mặt trời chiếu sáng mỗi ngày.", { tag: "sky" }),
        w("heat and light", "hơi ấm và ánh sáng", "heat-light", "The sun gives us heat and light.", "Mặt trời cho chúng ta hơi ấm và ánh sáng.", { tag: "sky" }),
        w("a spring", "con suối, mạch nước", "spring", "A spring is a place where fresh water comes out of the ground.", "Mạch nước là nơi nước sạch chảy ra từ lòng đất.", { tag: "river" }),
        w("walk to school", "đi bộ đến trường", "walk-school", "I walk to school. I don’t go by car.", "Mình đi bộ đến trường. Mình không đi ô tô.", { tag: "act" }),
        w("turn off the lights", "tắt đèn", "lights-off", "Turn off the lights when you leave the room.", "Hãy tắt đèn khi ra khỏi phòng.", { tag: "act" }),
        w("recycle", "tái chế", "recycle", "We recycle bottles and cans.", "Chúng mình tái chế chai và lon.", { tag: "litter" }),
        w("plant a tree", "trồng cây", "plant-tree", "Let’s plant a tree in the park.", "Hãy trồng một cái cây trong công viên.", { tag: "park" }),
        w("save our planet", "cứu hành tinh của chúng ta", "save-planet", "We can save our planet!", "Chúng ta có thể cứu hành tinh!", { tag: "park" }),
      ],
      song: { title: "We can save our planet", titleVi: "Chúng ta có thể cứu hành tinh", page: 45,
        note: "Listen to the song with the class audio and the Student Book. Then make your planet promises below.",
        noteVi: "Nghe bài hát bằng file nghe của lớp và Sách học sinh. Rồi chọn lời hứa bảo vệ hành tinh bên dưới." },
      /* planet promises: the child ticks the ones they will keep (saved) */
      pledges: [
        ["I will save water.", "Mình sẽ tiết kiệm nước.", "save-water"],
        ["I will turn off the lights.", "Mình sẽ tắt đèn.", "lights-off"],
        ["I will walk to school.", "Mình sẽ đi bộ đến trường.", "walk-school"],
        ["I will pick up litter.", "Mình sẽ nhặt rác.", "pick-up-litter"],
        ["I will recycle bottles and cans.", "Mình sẽ tái chế chai và lon.", "recycle"],
        ["I will plant a tree.", "Mình sẽ trồng cây.", "plant-tree"],
      ],
      grammar: { title: "Unit review", titleVi: "Ôn tập cả bài", steps: [
        { step: "Step 1 · can · có thể", title: "What we can do", titleVi: "Điều chúng ta có thể làm", formula: "We + can + save + our planet",
          arrows: [["save", "can save", "Có khả năng → can + động từ."], ["We can saves", "We can save", "Sau can, động từ giữ nguyên."]],
          en: "can + verb: what we are able to do.", vi: "can + động từ: điều chúng ta có thể làm.", image: img("save-planet"),
          examples: [["We can save our planet!", "Chúng ta có thể cứu hành tinh!"], ["We can plant a tree.", "Chúng ta có thể trồng cây."]] },
        { step: "Step 2 · was doing · đang làm", title: "Past progressive again", titleVi: "Ôn quá khứ tiếp diễn", formula: "was / were + verb-ing + when + simple past",
          arrows: [["walk", "was walking", "Việc dài → was + -ing."], ["start", "started", "Việc ngắn → quá khứ đơn."]],
          en: "The long action uses -ing; the short action uses the simple past.", vi: "Việc dài dùng -ing; việc ngắn dùng quá khứ đơn.", image: img("walk-school"),
          examples: [["I was walking to school when it started to rain.", "Mình đang đi bộ đến trường thì trời bắt đầu mưa."]] },
        { step: "Step 3 · used to · đã từng", title: "used to again", titleVi: "Ôn used to", formula: "We + used to + go by car.\nNow + we + walk.",
          arrows: [["go by car (then)", "used to go by car", "Ngày xưa → used to."], ["walk (now)", "walk", "Bây giờ → hiện tại đơn."]],
          en: "Then: used to. Now: the simple present.", vi: "Xưa: used to. Nay: hiện tại đơn.", images: [img("cars-pollute"), img("walk-school")],
          examples: [["We used to go to school by car. Now we walk.", "Chúng mình từng đi học bằng ô tô. Bây giờ chúng mình đi bộ."]] },
      ], slides: [
        { step: 1, image: img("save-planet"), top: "We can!", build: [["[who:We]", "chúng ta"], ["[be:can]", "có thể"], ["[key:save]", "cứu"], ["[plain:our planet]!", "hành tinh của chúng ta"]], vi: "Chúng ta có thể cứu hành tinh!" },
        { step: 1, image: img("plant-tree"), line: "[who:We] [be:can] [key:plant] [plain:a tree].", vi: "Chúng ta có thể trồng cây." },
        { step: 2, image: img("walk-school"), top: "Was doing", build: [["[who:I] [be:was] [key:walking] [plain:to school]", "mình đang đi bộ đến trường"], ["[ask:when]", "thì"], ["[who:it] [key:started] [plain:to rain].", "trời bắt đầu mưa"]], vi: "Mình đang đi bộ đến trường thì trời bắt đầu mưa." },
        { step: 3, images: [img("cars-pollute"), img("walk-school")], line: "[who:We] [be:used to] [key:go] [plain:by car].", line2: "[plain:Now] [who:we] [key:walk].", vi: "Xưa đi ô tô, nay đi bộ." },
        { step: 1, bad: "We can saves our planet.", line: "[who:We] [be:can] [key:save] [plain:our planet].", vi: "Sau can, động từ giữ nguyên." },
        { step: 1, image: img("recycle"), ask: { q: "[ask:What] [be:can] [who:you] [key:do] [plain:for the planet]?", a: "[who:I] [be:can] [key:recycle] [plain:bottles and cans]." }, vi: "Em có thể làm gì cho hành tinh?", aVi: "Mình có thể tái chế chai và lon." },
        { step: 3, image: img("walk-school"), ask: { q: "[ask:How] [be:did] [who:they] [key:use to go] [plain:to school]?", a: "[who:They] [be:used to] [key:go] [plain:by car]." }, vi: "Trước đây họ đi học bằng gì?", aVi: "Họ từng đi bằng ô tô." },
      ] },
      quiz: { title: "Planet quiz", titleVi: "Câu đố hành tinh", items: [
        ["What is a garbage dump?", "A place for people to leave garbage."],
        ["Finish it: We were watching TV when Dad …", "came home."],
        ["Say it with used to: There was a lot of litter here (but not now).", "There used to be a lot of litter here."],
        ["Name two fossil fuels.", "Coal and oil."],
        ["Where do Glenn and Kathy get their water?", "From a well."],
        ["Join them: There is a skylight in the roof. The house is bright.", "There is a skylight in the roof, so the house is bright."],
      ] },
      oops: { wrong: "There use to be a lot of litter here.", right: "There used to be a lot of litter here.", tip: "used to has a d at the end.", tipVi: "used to có chữ d ở cuối." },
    },
  ];

  /* ---------- questions: 9 or 10 per lesson plus a mixed set ---------- */
  const Q = [];
  const mc = (id, lesson, prompt, answer, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer, options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept, extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: accept || [answer], ...extra });
  const scr = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  /* 1 · story */
  mc("l1-01", "1", "Where does the DSD Club go?", "to the wildlife park", ["to the wildlife park", "to the beach", "to the museum"], { image: img("story-1"), hint: "Fin says: our local … park." });
  mc("l1-02", "1", "What did the ranger find this morning?", "a lot of litter", ["a lot of litter", "a lost dog", "a new bird"], { image: img("story-2"), hint: "bags and bottles on the grass" });
  mc("l1-03", "1", "Where did someone dump garbage?", "in the river", ["in the river", "in the school", "on the bus"], { image: img("story-3") });
  tf("l1-04", "1", "The park looks pretty today.", false, { image: img("story-3"), hint: "There is garbage everywhere." });
  tf("l1-05", "1", "The river is full of pollution.", true, { image: img("story-3") });
  tf("l1-06", "1", "The children don’t want to help.", false, { image: img("story-4"), hint: "Libby asks: Can we help?" });
  tf("l1-07", "1", "A TV crew is making a program about the park.", true, { image: img("story-5") });
  mc("l1-08", "1", "Kate sees the river and says: “That’s ___!”", "awful", ["awful", "delicious", "easy"], { image: img("story-3"), hint: "Something very bad." });
  mc("l1-09", "1", "Fin says: “___ come back next weekend and clean up the park!”", "Let’s", ["Let’s", "Let’s to", "Lets’"], { image: img("story-6") });
  scr("l1-10", "1", "Can we help?", { image: img("story-4") });

  /* 2 · words */
  mc("l2-01", "2", "Paper and other garbage on the ground is ___.", "litter", ["litter", "wildlife", "planet"], { image: img("litter") });
  mc("l2-02", "2", "Earth and Mars are ___.", "planets", ["planets", "garbage dumps", "pollutions"], { image: img("planet") });
  mc("l2-03", "2", "The animals and birds living in a place are the ___.", "wildlife", ["wildlife", "environment", "litter"], { image: img("wildlife") });
  mc("l2-04", "2", "A place for people to leave garbage is a ___.", "garbage dump", ["garbage dump", "planet", "wildlife park"], { image: img("garbage-dump") });
  mc("l2-05", "2", "Something that makes water, air or land dirty is ___.", "pollution", ["pollution", "environment", "damage"], { image: img("pollution") });
  tf("l2-06", "2", "The environment is the world around us.", true, { image: img("environment") });
  mc("l2-07", "2", "Pollution can ___ the environment.", "damage", ["damage", "damages", "damaging"], { image: img("damage"), hint: "After can, the verb stays the same." });
  mc("l2-08", "2", "There ___ a lot of litter in the park.", "is", ["is", "are", "am"], { image: img("litter"), hint: "litter has no s." });
  blank("l2-09", "2", "Don’t drop ___ in the park. Put it in the garbage can.", "litter", ["litter"], { image: img("litter") });
  blank("l2-10", "2", "We saw some amazing ___ at the wildlife park.", "wildlife", ["wildlife"], { image: img("wildlife") });

  /* 3 · past progressive and simple past */
  mc("l3-01", "3", "We ___ TV when Dad came home.", "were watching", ["were watching", "was watching", "watched"], { image: img("watch-tv"), hint: "we → were + -ing" });
  mc("l3-02", "3", "I was sleeping when the doorbell ___.", "rang", ["rang", "was ringing", "ring"], { image: img("sleep-doorbell"), hint: "The short action: simple past." });
  mc("l3-03", "3", "Steve ___ a fence when his friend came.", "was painting", ["was painting", "were painting", "painting"], { image: img("paint-fence") });
  mc("l3-04", "3", "The children were playing baseball when it ___ to rain.", "started", ["started", "starts", "was starting"], { image: img("baseball-rain") });
  mc("l3-05", "3", "What ___ you doing when it started to rain?", "were", ["were", "was", "did"], { image: img("take-photo") });
  tf("l3-06", "3", "“She was taking a photo when a duck swam past.” The duck came while she was taking the photo.", true, { image: img("take-photo") });
  mc("l3-07", "3", "Emma was walking in the park when she ___ some boys drop some litter.", "saw", ["saw", "see", "was seeing"], { image: img("pick-up-litter") });
  tf("l3-08", "3", "“We was picking up litter” is right.", false, { image: img("pick-up-litter"), hint: "we → were" });
  blank("l3-09", "3", "He was ___ (climb) a tree when he saw a bird’s nest.", "climbing", ["climbing"], { image: img("climb-tree") });
  scr("l3-10", "3", "They were buying ice cream when it started to rain.", { image: img("buy-ice-cream") });

  /* 4 · used to */
  mc("l4-01", "4", "There ___ lots of litter here, but it’s all gone now.", "used to be", ["used to be", "use to be", "used to is"], { image: img("park-then") });
  mc("l4-02", "4", "The park used to ___ horrible.", "look", ["look", "looked", "looks"], { image: img("park-then"), hint: "used to + verb" });
  mc("l4-03", "4", "She used to like apples. Now she ___ bananas.", "likes", ["likes", "used to like", "like"], { image: img("bananas") });
  tf("l4-04", "4", "“She used to watch cartoons” means she watched cartoons before, but not now.", true, { image: img("cartoons") });
  mc("l4-05", "4", "Who made the park clean and beautiful?", "the local people", ["the local people", "a TV crew", "the wildlife"], { image: img("local-people") });
  tf("l4-06", "4", "The park has always looked great.", false, { image: img("park-then"), hint: "It used to look horrible." });
  mc("l4-07", "4", "Now the local children have a nice place to ___.", "play", ["play", "plays", "played"], { image: img("nice-place") });
  blank("l4-08", "4", "She ___ to read books with lots of pictures.", "used", ["used"], { image: img("books") });
  blank("l4-09", "4", "There used to be a lot of litter here. Now it’s ___ and beautiful.", "clean", ["clean"], { image: img("park-now") });
  scr("l4-10", "4", "The park used to look horrible.", { image: img("park-then") });

  /* 5 · eco home */
  mc("l5-01", "5", "Where is Glenn and Kathy’s eco home?", "in California, USA", ["in California, USA", "in London, UK", "in Hanoi"], { image: img("eco-home") });
  tf("l5-02", "5", "Eco homes don’t harm the environment.", true, { image: img("harm") });
  tf("l5-03", "5", "Glenn and Kathy use coal and oil.", false, { image: img("coal-oil"), hint: "They use alternative energy." });
  tf("l5-04", "5", "The house was expensive to build.", false, { image: img("underground"), hint: "It was very cheap." });
  mc("l5-05", "5", "Most of the house is ___.", "underground", ["underground", "on a boat", "in a tree"], { image: img("underground") });
  mc("l5-06", "5", "They get water from a ___.", "well", ["well", "garbage dump", "skylight"], { image: img("well") });
  mc("l5-07", "5", "What do they grow on top of the house?", "vegetables", ["vegetables", "flowers", "trees"], { image: img("vegetables-roof") });
  mc("l5-08", "5", "Glenn was reading a book when he ___ to build his own home.", "decided", ["decided", "was deciding", "decides"], { image: img("recycled") });
  tf("l5-09", "5", "Glenn used recycled materials to build the house.", true, { image: img("recycled") });

  /* 6 · energy words and speaking */
  mc("l6-01", "6", "Coal and oil are ___.", "fossil fuels", ["fossil fuels", "alternative energy", "beams"], { image: img("fossil-fuels") });
  mc("l6-02", "6", "Making electricity from the wind or the sun is ___.", "alternative energy", ["alternative energy", "fossil fuels", "pollution"], { image: img("alternative-energy") });
  mc("l6-03", "6", "A window in the roof is a ___.", "skylight", ["skylight", "beam", "well"], { image: img("skylight") });
  mc("l6-04", "6", "Soft, wet earth is ___.", "mud", ["mud", "litter", "coal"], { image: img("mud") });
  mc("l6-05", "6", "A long, thick piece of wood that holds up a roof is a ___.", "beam", ["beam", "skylight", "cabin"], { image: img("beam") });
  mc("l6-06", "6", "Do you save water? Yes, I ___.", "do", ["do", "save", "am"], { image: img("save-water") });
  tf("l6-07", "6", "Turning off the lights saves electricity.", true, { image: img("save-electricity") });
  blank("l6-08", "6", "A ___ is a hole in the ground where you can get fresh water.", "well", ["well"], { image: img("well") });
  scr("l6-09", "6", "Do you travel by bus?", { image: img("travel-bus") });

  /* 7 · compound sentences */
  mc("l7-01", "7", "There are skylights in the roof, ___ we save electricity.", "so", ["so", "because", "or"], { image: img("skylight"), hint: "The second part is the result." });
  mc("l7-02", "7", "We don’t use chemicals ___ we don’t want to pollute the lake.", "because", ["because", "so", "or"], { image: img("chemicals"), hint: "The second part is the reason." });
  mc("l7-03", "7", "Enjoy a boat trip on the lake ___ visit the beautiful caves.", "or", ["or", "so", "because"], { image: img("boat-trip"), hint: "a choice" });
  mc("l7-04", "7", "You can walk in the mountains ___ see lots of wildlife.", "and", ["and", "because", "so"], { image: img("mountains") });
  mc("l7-05", "7", "He rides his bike to work ___ it doesn’t damage the environment.", "because", ["because", "so", "or"], { image: img("cars-pollute") });
  tf("l7-06", "7", "Years ago, people used to live in the caves.", true, { image: img("cave") });
  mc("l7-07", "7", "Cars ___ the environment.", "pollute", ["pollute", "pollution", "polluting"], { image: img("cars-pollute") });
  blank("l7-08", "7", "There was a lot of litter in the park, ___ we picked it up.", "so", ["so"], { image: img("litter") });
  blank("l7-09", "7", "We grow our own vegetables ___ it’s healthy and cheap.", "because", ["because"], { image: img("vegetables-roof") });

  /* 8 · song and review */
  mc("l8-01", "8", "The sun gives us heat and ___.", "light", ["light", "litter", "mud"], { image: img("heat-light") });
  mc("l8-02", "8", "A place where fresh water comes out of the ground is a ___.", "spring", ["spring", "garbage dump", "cave"], { image: img("spring") });
  mc("l8-03", "8", "We can ___ our planet!", "save", ["save", "saves", "saving"], { image: img("save-planet") });
  mc("l8-04", "8", "Turn off the ___ to save electricity.", "lights", ["lights", "water", "trees"], { image: img("lights-off") });
  tf("l8-05", "8", "Walking to school is good for the planet.", true, { image: img("walk-school") });
  mc("l8-06", "8", "I was walking to school when it ___ to rain.", "started", ["started", "starts", "starting"], { image: img("walk-school") });
  mc("l8-07", "8", "We ___ go to school by car. Now we walk.", "used to", ["used to", "use", "using"], { image: img("cars-pollute") });
  blank("l8-08", "8", "We ___ bottles and cans.", "recycle", ["recycle"], { image: img("recycle") });
  scr("l8-09", "8", "Let’s plant a tree in the park.", { image: img("plant-tree") });

  /* mixed */
  mc("mx-01", "mix", "Litter can hurt the ___.", "wildlife", ["wildlife", "beams", "skylights"], { image: img("wildlife") });
  mc("mx-02", "mix", "We were picking up litter when the TV crew ___.", "arrived", ["arrived", "arrives", "was arriving"], { image: img("pick-up-litter") });
  mc("mx-03", "mix", "There used to be a garbage dump here. Now there ___ a park.", "is", ["is", "used to be", "was"], { image: img("park-now") });
  tf("mx-04", "mix", "Eco homes use a lot of fossil fuels.", false, { image: img("eco-home") });
  mc("mx-05", "mix", "I walk to school ___ cars pollute the environment.", "because", ["because", "so", "or"], { image: img("walk-school") });
  blank("mx-06", "mix", "The river is full of ___.", "pollution", ["pollution"], { image: img("pollution") });

  const L = (id) => lessons.find((x) => x.id === id);
  /* the twelve pieces of river litter: each one cleared shows one of these words on the bank */
  const collectIds = [["2", 6], ["2", 4], ["2", 1], ["3", 5], ["4", 1], ["5", 0], ["6", 1], ["6", 5], ["7", 3], ["7", 2], ["8", 6], ["8", 7]];

  window.PEA_UNIT = {
    meta: { id: "ff5-unit4-river-rangers", title: "River Rangers", titleWords: ["River", "Rangers"], course: "Family and Friends 5 · Unit 4", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "a junior ranger patrol at the riverside wildlife park from the story: carved trail posts on a wooden boardwalk, and a murky river to clean up",
      navigation: "a boardwalk of carved wooden trail posts along a strip of river, one post per lesson, whose leaf badge turns green as the lesson's words are heard; then the river clean-up, the ranger hut quiz and the games",
      signature: "words on carved park signs; the story as a TV news broadcast from the park; a then-and-now switch for used to; the big review fishes twelve pieces of litter out of a murky river until the water runs clear",
      fonts: ["Paytone One", "Signika", "Itim"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["carved wooden signs", "boardwalk planks", "ranger clipboard", "river ripples", "leaf badges"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A riverside wildlife park in the morning: a wooden boardwalk runs along a river with ducks and reeds, and the DSD Club in ranger vests carry litter pickers and bags",
      line: "Join the river rangers: clean up the park in eight stops and bring the wildlife back.", lineVi: "Cùng đội kiểm lâm nhí: dọn sạch công viên qua tám chặng và đưa động vật hoang dã trở lại.", start: "Start the patrol", focus: "50% 55%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby in a green ranger vest holding a litter picker",
      hello: "Hi, I’m Libby! Someone dumped garbage in our river. Answer a question and I’ll pick up one piece of litter!", helloVi: "Chào, mình là Libby! Ai đó đã đổ rác xuống sông. Trả lời một câu hỏi và mình sẽ nhặt một mẩu rác nhé!" },
    lessons,
    final: {
      intro: "Twelve pieces of litter are floating in the river. Answer a question to pick up each one, and watch the river come clean.",
      introVi: "Mười hai mẩu rác đang trôi trên sông. Trả lời đúng để nhặt từng mẩu, và xem dòng sông sạch trở lại.",
      summary: [
        { lesson: "Trouble at the river", lessonVi: "Rắc rối ở dòng sông", cue: "Can we help?", cueVi: "Chúng cháu giúp được không?", reply: "Yes, please!", replyVi: "Có chứ, cảm ơn!", key: "Let’s + verb", keyVi: "Let’s + động từ (rủ cùng làm)" },
        { lesson: "Words for our planet", lessonVi: "Từ vựng về hành tinh", cue: "What can pollution do?", cueVi: "Ô nhiễm có thể làm gì?", reply: "It can damage the environment.", replyVi: "Nó có thể gây hại cho môi trường.", key: "litter · pollution: no a, no s", keyVi: "litter, pollution: không a, không s" },
        { lesson: "When it happened", lessonVi: "Khi chuyện xảy ra", cue: "What were you doing when it started to rain?", cueVi: "Bạn đang làm gì thì trời bắt đầu mưa?", reply: "I was taking a photo.", replyVi: "Mình đang chụp ảnh.", key: "was / were + -ing + when + past", keyVi: "was / were + -ing + when + quá khứ đơn" },
        { lesson: "Then and now", lessonVi: "Ngày xưa và bây giờ", cue: "What did the park use to look like?", cueVi: "Trước đây công viên trông thế nào?", reply: "It used to look horrible. Now it’s beautiful.", replyVi: "Nó từng trông thật tệ. Bây giờ nó rất đẹp.", key: "used to + verb", keyVi: "used to + động từ nguyên mẫu" },
        { lesson: "An amazing eco home", lessonVi: "Ngôi nhà sinh thái tuyệt vời", cue: "Do eco homes harm the environment?", cueVi: "Nhà sinh thái có gây hại môi trường không?", reply: "No, they don’t. They use alternative energy.", replyVi: "Không. Chúng dùng năng lượng thay thế.", key: "don’t + verb", keyVi: "don’t + động từ" },
        { lesson: "Saving energy", lessonVi: "Tiết kiệm năng lượng", cue: "Do you save electricity?", cueVi: "Bạn có tiết kiệm điện không?", reply: "Yes, I do. I turn off the lights.", replyVi: "Có. Mình tắt đèn.", key: "Do you …? Yes, I do. / No, I don’t.", keyVi: "Do you …? Yes, I do. / No, I don’t." },
        { lesson: "Eco cabins", lessonVi: "Những căn nhà gỗ sinh thái", cue: "Why don’t you use chemicals?", cueVi: "Vì sao bạn không dùng hóa chất?", reply: "Because we don’t want to pollute the lake.", replyVi: "Vì chúng tôi không muốn làm ô nhiễm hồ.", key: "and · or · so · because", keyVi: "and (và) · or (hoặc) · so (nên) · because (vì)" },
        { lesson: "We can save our planet", lessonVi: "Chúng ta có thể cứu hành tinh", cue: "What can you do for the planet?", cueVi: "Em có thể làm gì cho hành tinh?", reply: "I can recycle bottles and cans.", replyVi: "Mình có thể tái chế chai và lon.", key: "can + verb", keyVi: "can + động từ" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "litter",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} pieces of litter picked up", boardVi: "Đã nhặt {n}/{total} mẩu rác",
      got: "Litter out! You found: {word}!", gotVi: "Đã vớt rác! Em tìm thấy: {vi}!",
      all: "The river is clean! The wildlife is back!", allVi: "Dòng sông đã sạch! Động vật hoang dã đã trở lại!",
      some: "Keep going: there is more litter in the river.", someVi: "Tiếp tục nào: trên sông vẫn còn rác.",
      again: "Clean the river again", againVi: "Dọn sông lại từ đầu",
      how: "Answer the question. A right answer picks up the next piece of litter.",
      finish: "Clean water, happy wildlife!", cheerAll: "Super ranger!", cheerSome: "Good work, ranger!",
    },
    questions: Q,
  };
})();
